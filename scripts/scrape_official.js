const fs = require('fs');

async function scrapeTab(url) {
  const res = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      'Accept-Language': 'en-US,en;q=0.9,bn;q=0.8'
    }
  });
  const html = await res.text();
  const jsonMatch = html.match(/var ytInitialData = (\{.*?\});<\/script>/s) || html.match(/ytInitialData = (\{.*?\});/s);
  if (!jsonMatch) return [];
  const data = JSON.parse(jsonMatch[1]);
  const videos = [];
  
  function recurse(obj) {
    if (!obj || typeof obj !== 'object') return;
    
    // Check lockupViewModel
    if (obj.lockupViewModel) {
      const lvm = obj.lockupViewModel;
      const contentId = lvm.contentId;
      const title = lvm.metadata?.lockupMetadataViewModel?.title?.content;
      const subtitle = lvm.metadata?.lockupMetadataViewModel?.metadata?.contentMetadataViewModel?.metadataRows?.[0]?.metadataParts?.map(p => p.text?.content).join(' • ');
      const thumb = lvm.contentImage?.thumbnailViewModel?.image?.sources?.pop()?.url;
      const duration = lvm.contentImage?.thumbnailViewModel?.overlays?.[0]?.thumbnailBottomOverlayViewModel?.badges?.[0]?.thumbnailBadgeViewModel?.text;
      if (contentId && title) {
        videos.push({
          id: contentId,
          title,
          subtitle,
          duration,
          thumb: `https://img.youtube.com/vi/${contentId}/maxresdefault.jpg`,
          hqThumb: `https://img.youtube.com/vi/${contentId}/hqdefault.jpg`,
          url: `https://www.youtube.com/watch?v=${contentId}`
        });
      }
    }
    
    // Check videoRenderer
    if (obj.videoRenderer) {
      const vr = obj.videoRenderer;
      const id = vr.videoId;
      const title = vr.title?.runs?.[0]?.text || vr.title?.simpleText;
      if (id && title) {
        videos.push({
          id,
          title,
          thumb: `https://img.youtube.com/vi/${id}/maxresdefault.jpg`,
          hqThumb: `https://img.youtube.com/vi/${id}/hqdefault.jpg`,
          url: `https://www.youtube.com/watch?v=${id}`
        });
      }
    }

    for (const key of Object.keys(obj)) {
      recurse(obj[key]);
    }
  }

  recurse(data);
  return videos;
}

async function main() {
  const videoList = await scrapeTab('https://www.youtube.com/@Diplomahunters/videos');
  const liveList = await scrapeTab('https://www.youtube.com/@Diplomahunters/streams');
  const popularList = await scrapeTab('https://www.youtube.com/@Diplomahunters/videos?view=0&sort=p&flow=grid');

  const all = [...videoList, ...liveList, ...popularList];
  const unique = [];
  const seen = new Set();
  for (const v of all) {
    if (!seen.has(v.id)) {
      seen.add(v.id);
      unique.push(v);
    }
  }

  console.log(`Total unique official videos scraped: ${unique.length}`);
  fs.writeFileSync('scripts/official_videos.json', JSON.stringify(unique, null, 2));
  console.log(JSON.stringify(unique.slice(0, 25), null, 2));
}

main();
