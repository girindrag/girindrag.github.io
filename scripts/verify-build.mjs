import fs from 'node:fs';
import path from 'node:path';

const requiredFiles = [
  'dist/index.html',
  'dist/resume.html',
  'dist/og-preview.png',
  'dist/robots.txt',
  'dist/sitemap.xml',
  'dist/Girindra_Mohan_Resume.pdf',
];

const missing = requiredFiles.filter((file) => !fs.existsSync(path.resolve(file)));
if (missing.length > 0) {
  console.error('Missing required build artifacts:', missing.join(', '));
  process.exit(1);
}

const indexHtml = fs.readFileSync(path.resolve('dist/index.html'), 'utf8');
for (const token of ['og:image', 'twitter:card', 'application/ld+json', 'portfolio_theme']) {
  if (!indexHtml.includes(token)) {
    console.error(`dist/index.html is missing expected marker: ${token}`);
    process.exit(1);
  }
}

console.log(`Build verification passed (${requiredFiles.length} required artifacts checked).`);
