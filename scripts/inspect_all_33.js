import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const dirs = ['Logoport', 'Brand Identity', 'Social Media'];
let html = `<!DOCTYPE html><html><head><style>
  body { background: #111; color: #fff; font-family: sans-serif; padding: 20px; }
  .grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; }
  .item { border: 1px solid #444; padding: 10px; background: #222; }
  img { width: 100%; display: block; margin-top: 10px; }
  h3 { margin: 0; color: #00b4d8; }
</style></head><body>`;

dirs.forEach(d => {
  html += `<h1>${d}</h1><div class="grid">`;
  const files = fs.readdirSync(path.join(rootDir, 'Portfolio', d)).filter(f => f.endsWith('.webp'));
  files.forEach((f, idx) => {
    const p = path.join(rootDir, 'Portfolio', d, f);
    const data = fs.readFileSync(p).toString('base64');
    html += `
    <div class="item">
      <h3>${d} - [${idx + 1}] ${f}</h3>
      <img src="data:image/webp;base64,${data}">
    </div>`;
  });
  html += `</div>`;
});

html += `</body></html>`;
fs.writeFileSync(path.join(rootDir, 'Portfolio', 'inspect_all_33.html'), html);
console.log('inspect_all_33.html written.');
