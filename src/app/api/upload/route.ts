import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { uploadImageToImgBB, getImgBBApiKey } from '@/lib/services/imgbb';

export const dynamic = 'force-dynamic';

// GET: Check ImgBB configuration status
export async function GET() {
  try {
    const apiKey = await getImgBBApiKey();
    return NextResponse.json({
      configured: Boolean(apiKey),
      provider: apiKey ? 'imgbb' : 'local',
      hasCustomKey: Boolean(apiKey),
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

// POST: Upload an image file to ImgBB (or fallback)
export async function POST(req: Request) {
  try {
    // Authenticate user (any logged-in student or admin can upload)
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { error: 'ছবি আপলোড করতে অনুগ্রহ করে প্রথমে লগইন করুন।' },
        { status: 401 }
      );
    }

    const formData = await req.formData();
    const file = (formData.get('file') || formData.get('image')) as File | null;

    if (!file) {
      return NextResponse.json(
        { error: 'কোনো ইমেজ ফাইল পাওয়া যায়নি।' },
        { status: 400 }
      );
    }

    // Validate mime type
    const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml'];
    if (!validTypes.includes(file.type)) {
      return NextResponse.json(
        { error: 'শুধুমাত্র JPG, PNG, WEBP, GIF অথবা SVG ফাইল আপলোড করা যাবে।' },
        { status: 400 }
      );
    }

    // Limit size to 16MB
    const MAX_SIZE = 16 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      return NextResponse.json(
        { error: 'ছবির সাইজ সর্বোচ্চ ১৬ মেগাবাইট (16MB) হতে পারে।' },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const result = await uploadImageToImgBB(buffer, file.name, file.type);

    return NextResponse.json({
      success: true,
      url: result.url,
      displayUrl: result.displayUrl || result.url,
      provider: result.provider,
      message: result.message,
    });
  } catch (err: any) {
    console.error('Image upload endpoint error:', err);
    return NextResponse.json(
      { error: err.message || 'ছবি আপলোড প্রক্রিয়ায় ত্রুটি ঘটেছে।' },
      { status: 500 }
    );
  }
}
