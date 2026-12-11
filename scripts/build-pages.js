const http = require('http');
const fs = require('fs');
const path = require('path');

const ROUTES = [
  '/',
  '/about',
  '/courses',
  '/exams',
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
  '/dashboard',
  '/dashboard/enrolled',
  '/dashboard/profile',
  '/admin',
  '/admin/courses',
  '/admin/courses/new',
  '/admin/categories',
  '/admin/payments',
  '/admin/enrollments',
  '/admin/students',
  '/admin/coupons',
  '/admin/notices',
  '/admin/reviews',
  '/admin/faqs',
  '/admin/notifications',
  '/admin/settings',
  '/courses/diploma-1st-sem-math-1',
  '/courses/diploma-1st-sem-physics-1',
  '/courses/polytechnic-admission-2026',
  '/courses/polytechnic-academic-career-guideline',
  '/courses/structured-programming-c',
  '/courses/basic-electricity',
  '/learn/diploma-1st-sem-math-1',
  '/learn/diploma-1st-sem-physics-1',
  '/learn/polytechnic-admission-2026',
  '/learn/polytechnic-academic-career-guideline',
  '/learn/structured-programming-c',
  '/learn/basic-electricity',
  '/checkout/course-math-1',
  '/checkout/course-physics-1',
  '/checkout/course-admission',
  '/checkout/course-guideline',
  '/checkout/course-c-prog',
  '/checkout/course-electricity',
  '/verify-certificate/DH-BGJ77EFD',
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
    http
      .get(`http://localhost:3001${route}`, (res) => {
        const chunks = [];
        res.on('data', (chunk) => chunks.push(chunk));
        res.on('end', () => {
          if (res.statusCode >= 200 && res.statusCode < 400) {
            resolve(Buffer.concat(chunks).toString('utf8'));
          } else {
            reject(new Error(`Failed ${route}: ${res.statusCode}`));
          }
        });
      })
      .on('error', reject);
  });
}

async function main() {
  console.log('Generating production static snapshot for GitLab Pages...');
  if (fs.existsSync(TARGET_DIR)) {
    fs.rmSync(TARGET_DIR, { recursive: true, force: true });
  }
  ensureDir(TARGET_DIR);

  let hasCorruption = false;

  for (const r of ROUTES) {
    try {
      const html = await fetchRoute(r);
      if (html.includes('\ufffd')) {
        console.error(`[FATAL] UTF-8 character corruption detected in ${r}!`);
        hasCorruption = true;
      }

      const filePath =
        r === '/' ? path.join(TARGET_DIR, 'index.html') : path.join(TARGET_DIR, r.replace(/^\//, ''), 'index.html');

      ensureDir(path.dirname(filePath));
      fs.writeFileSync(filePath, html, 'utf8');
      console.log(`[OK] ${r}`);
    } catch (err) {
      console.error(`[ERROR] ${r}:`, err.message);
    }
  }

  if (hasCorruption) {
    console.error('CRITICAL: Corrupted characters found in generated HTML. Stopping export.');
    process.exit(1);
  }

  const nextStaticSrc = path.join(__dirname, '..', '.next', 'static');
  const nextStaticDest = path.join(TARGET_DIR, '_next', 'static');
  if (fs.existsSync(nextStaticSrc)) {
    copyDir(nextStaticSrc, nextStaticDest);
  }

  const publicSrc = path.join(__dirname, '..', 'public');
  if (fs.existsSync(publicSrc)) {
    copyDir(publicSrc, TARGET_DIR);
  }

  const indexPath = path.join(TARGET_DIR, 'index.html');
  const notFoundPath = path.join(TARGET_DIR, '404.html');
  if (fs.existsSync(indexPath)) {
    fs.copyFileSync(indexPath, notFoundPath);
  }

  const rootCname = path.join(__dirname, '..', 'CNAME');
  if (fs.existsSync(rootCname)) {
    fs.copyFileSync(rootCname, path.join(TARGET_DIR, 'CNAME'));
  }

  fs.writeFileSync(
    path.join(TARGET_DIR, '_headers'),
    `/*\n  X-Content-Type-Options: nosniff\n  X-Frame-Options: SAMEORIGIN\n  Referrer-Policy: strict-origin-when-cross-origin\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n  Access-Control-Allow-Origin: *\n`,
    'utf8'
  );

  console.log('Production static export complete in:', TARGET_DIR);
}

main().catch(console.error);
