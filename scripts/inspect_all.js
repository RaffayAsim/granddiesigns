import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const biDir = path.join(rootDir, 'Portfolio', 'Brand Identity');
const smDir = path.join(rootDir, 'Portfolio', 'Social Media');

function getSortedFiles(dir) {
  return fs.readdirSync(dir).filter(f => f.endsWith('.webp')).sort((a, b) => {
    const hashA = a.split('.')[1] || a;
    const hashB = b.split('.')[1] || b;
    return hashA.localeCompare(hashB);
  });
}

const biFiles = getSortedFiles(biDir);
const smFiles = getSortedFiles(smDir);

let html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Portfolio Preview</title>
  <style>
    body { background: #0c1524; color: #fff; font-family: -apple-system, sans-serif; padding: 40px; }
    h1 { color: #00b4d8; font-size: 28px; margin-top: 40px; }
    .card { background: #162438; border: 1px solid #233b5c; border-radius: 8px; padding: 20px; margin-bottom: 30px; max-width: 1200px; }
    .card h3 { margin: 0 0 12px 0; color: #94a3b8; font-size: 16px; }
    img { width: 100%; border-radius: 6px; box-shadow: 0 4px 20px rgba(0,0,0,0.5); }
  </style>
</head>
<body>
  <h1>Brand Identity (${biFiles.length} slides)</h1>
`;

biFiles.forEach((f, i) => {
  const p = path.join(biDir, f);
  const data = fs.readFileSync(p).toString('base64');
  html += `
  <div class="card" id="bi-${i+1}">
    <h3>Slide ${i+1} of ${biFiles.length}: ${f}</h3>
    <img src="data:image/webp;base64,${data}" />
  </div>`;
});

html += `<h1>Social Media (${smFiles.length} slides)</h1>`;

smFiles.forEach((f, i) => {
  const p = path.join(smDir, f);
  const data = fs.readFileSync(p).toString('base64');
  html += `
  <div class="card" id="sm-${i+1}">
    <h3>Slide ${i+1} of ${smFiles.length}: ${f}</h3>
    <img src="data:image/webp;base64,${data}" />
  </div>`;
});

html += `</body></html>`;

fs.writeFileSync(path.join(rootDir, 'Portfolio', 'preview_all.html'), html);
console.log('Saved preview_all.html successfully with all slides embedded.');
