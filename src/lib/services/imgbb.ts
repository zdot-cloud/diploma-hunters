import { prisma } from '@/lib/db';
import fs from 'fs/promises';
import path from 'path';

export interface ImgBBUploadResult {
  success: boolean;
  url: string;
  displayUrl?: string;
  deleteUrl?: string;
  provider: 'imgbb' | 'local';
  message: string;
}

/**
 * Retrieves the configured ImgBB API key.
 * Checks database SiteSetting first, then fallback to environment variable.
 */
export async function getImgBBApiKey(): Promise<string | null> {
  try {
    const setting = await prisma.siteSetting.findUnique({
      where: { key: 'imgbb_api_key' },
    });
    if (setting?.value && setting.value.trim().length > 0) {
      return setting.value.trim();
    }
  } catch (err) {
    console.error('Failed to read imgbb_api_key from database:', err);
  }

  if (process.env.IMGBB_API_KEY && process.env.IMGBB_API_KEY.trim().length > 0) {
    return process.env.IMGBB_API_KEY.trim();
  }

  return null;
}

/**
 * Uploads an image Buffer or Base64 string to ImgBB.
 * If no key is set or if ImgBB upload fails, falls back gracefully to saving locally in public/uploads.
 */
export async function uploadImageToImgBB(
  buffer: Buffer,
  originalFilename = 'image.jpg',
  mimeType = 'image/jpeg'
): Promise<ImgBBUploadResult> {
  const apiKey = await getImgBBApiKey();

  // Try ImgBB if API key is configured
  if (apiKey) {
    try {
      const base64Image = buffer.toString('base64');
      const formData = new URLSearchParams();
      formData.append('key', apiKey);
      formData.append('image', base64Image);
      if (originalFilename) {
        formData.append('name', path.parse(originalFilename).name);
      }

      const res = await fetch('https://api.imgbb.com/1/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();

      if (res.ok && data?.success && data?.data?.url) {
        return {
          success: true,
          url: data.data.url,
          displayUrl: data.data.display_url || data.data.url,
          deleteUrl: data.data.delete_url,
          provider: 'imgbb',
          message: 'ছবিটি ImgBB ক্লাউড স্টোরেজে সফলভাবে সেভ হয়েছে!',
        };
      }

      console.warn('ImgBB API returned non-success response:', data);
    } catch (apiErr: any) {
      console.error('ImgBB API network/call error:', apiErr);
    }
  }

  // Graceful Local Fallback to public/uploads
  try {
    const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
    await fs.mkdir(uploadsDir, { recursive: true });

    // Sanitize filename
    const ext = path.extname(originalFilename) || (mimeType.includes('png') ? '.png' : '.jpg');
    const safeName = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}${ext}`;
    const filePath = path.join(uploadsDir, safeName);

    await fs.writeFile(filePath, buffer);

    const localUrl = `/uploads/${safeName}`;

    return {
      success: true,
      url: localUrl,
      displayUrl: localUrl,
      provider: 'local',
      message: apiKey
        ? 'ImgBB সংযোগ বিঘ্নিত হওয়ায় ছবিটি লোকাল সার্ভারে ব্যাকআপ হিসেবে সংরক্ষিত হয়েছে।'
        : 'ছবিটি লোকাল সার্ভারে সেভ হয়েছে। ক্লাউড সিডিএন ব্যবহারের জন্য অ্যাডমিন সেটিংস থেকে আপনার ফ্রি ImgBB API Key যুক্ত করুন।',
    };
  } catch (fsErr: any) {
    console.error('Local file write error:', fsErr);
    throw new Error('ছবি সংরক্ষণ করা সম্ভব হয়নি: ' + (fsErr.message || 'Unknown error'));
  }
}
