import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const files = fs.readdirSync(path.join(rootDir, 'Portfolio', 'Logoport')).filter(f => f.endsWith('.webp'));
console.log('Logoport files:', files.length);

files.forEach((f, i) => {
  const p = path.join(rootDir, 'Portfolio', 'Logoport', f);
  const out = path.join(rootDir, 'Portfolio', `logo_slide_${i+1}.png`);
  const data = fs.readFileSync(p).toString('base64');
  const html = `<!DOCTYPE html><html><body style="margin:0;background:#000;"><img src="data:image/webp;base64,${data}" style="width:1200px;height:675px;object-fit:contain;"></body></html>`;
  const tempHtml = path.join(rootDir, 'Portfolio', `temp_logo_${i+1}.html`);
  fs.writeFileSync(tempHtml, html);
  execSync(`"${edge}" --headless --disable-gpu --window-size=1200,675 --screenshot="${out}" "file:///${tempHtml.replace(/\\/g, '/')}"`);
  fs.unlinkSync(tempHtml);
  console.log(`Rendered logo_slide_${i+1}.png from ${f}`);
});
