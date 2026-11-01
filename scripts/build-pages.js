const http = require('http');
const fs = require('fs');
const path = require('path');

const ROUTES = [
  '/',
  '/about',
  '/courses',
  '/ebooks',
  '/exams',
  '/products',
  '/cgpa-calculator',
  '/notices',
  '/syllabus',
  '/board-result',
  '/testimonials',
  '/instructors',
  '/contact',
  '/login',
  '/register',
  '/faq',
  '/privacy',
  '/terms',
  '/courses/diploma-1st-sem-math-1',
  '/courses/diploma-1st-sem-physics-1',
  '/courses/polytechnic-admission-2026',
  '/courses/polytechnic-academic-career-guideline',
  '/courses/structured-programming-c',
  '/courses/basic-electricity',
  '/verify-certificate/DH-BGJ77EFD'
];

const TARGET_DIR = path.join(__dirname, '..', 'pages_dist');

function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function copyDir(src, dest) {
  if (!fs.existsSync(src)) return;
  ensureDir(dest);
  for (const item of fs.readdirSync(src)) {
    const s = path.join(src, item);
    const d = path.join(dest, item);
    if (fs.statSync(s).isDirectory()) {
      copyDir(s, d);
    } else {
      fs.copyFileSync(s, d);
    }
  }
}

function fetchRoute(route) {
  return new Promise((resolve, reject) => {
    http.get(`http://localhost:3001${route}`, (res) => {
      const chunks = [];
      res.on('data', chunk => chunks.push(chunk));
      res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 400) {
          const buffer = Buffer.concat(chunks);
          resolve(buffer.toString('utf8'));
        } else {
          reject(new Error(`Failed ${route}: ${res.statusCode}`));
        }
      });
    }).on('error', reject);
  });
}

async function main() {
  console.log('Generating production static snapshot for GitLab Pages...');
  ensureDir(TARGET_DIR);

  let hasCorruption = false;
  const deployVersion = Date.now();

  // 1. Fetch each route
  for (const r of ROUTES) {
    try {
      let html = await fetchRoute(r);
      if (html.includes('\ufffd')) {
        console.error(`[FATAL] UTF-8 character corruption detected in ${r}!`);
        hasCorruption = true;
      }

      // Add cachebuster to all static assets to prevent Cloudflare stale 404 cache
      html = html.replace(/(\/_next\/static\/[^"' \)]+)/g, (match) => {
        if (match.includes('?')) return match;
        return `${match}?v=${deployVersion}`;
      });

      const filePath = r === '/' 
        ? path.join(TARGET_DIR, 'index.html') 
        : path.join(TARGET_DIR, r.replace(/^\//, ''), 'index.html');
      
      ensureDir(path.dirname(filePath));
      fs.writeFileSync(filePath, html, 'utf8');
      console.log(`[OK] ${r} -> ${filePath}`);
    } catch (err) {
      console.error(`[ERROR] ${r}:`, err.message);
    }
  }

  if (hasCorruption) {
    console.error('CRITICAL: Corrupted characters found in generated HTML. Stopping export.');
    process.exit(1);
  }

  // 2. Clean up any leftover webpack dev files in pages_dist/_next
  const targetNextDir = path.join(TARGET_DIR, '_next');
  if (fs.existsSync(targetNextDir)) {
    fs.rmSync(targetNextDir, { recursive: true, force: true });
  }

  // 3. Copy production static files from .next/static
  const nextStaticSrc = path.join(__dirname, '..', '.next', 'static');
  const nextStaticDest = path.join(TARGET_DIR, '_next', 'static');
  if (fs.existsSync(nextStaticSrc)) {
    console.log('Copying production .next/static chunks...');
    copyDir(nextStaticSrc, nextStaticDest);
  }

  // 4. Copy public directory assets
  const publicSrc = path.join(__dirname, '..', 'public');
  if (fs.existsSync(publicSrc)) {
    console.log('Copying public assets...');
    copyDir(publicSrc, TARGET_DIR);
  }

  // 5. Create 404.html fallback
  const indexPath = path.join(TARGET_DIR, 'index.html');
  const notFoundPath = path.join(TARGET_DIR, '404.html');
  if (fs.existsSync(indexPath)) {
    fs.copyFileSync(indexPath, notFoundPath);
  }

  console.log('Production static export complete in:', TARGET_DIR);
}

main().catch(console.error);
