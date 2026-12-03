import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const checkList = [
  { name: 'slide_16', file: '4d78f0254452757.6a843e6aa9b6a.webp' },
  { name: 'slide_21', file: '3fc6f2254452757.6a843e6aaba5e.webp' },
  { name: 'slide_23', file: 'dfe826254452757.6a843e6aac5b5.webp' },
  { name: 'slide_11', file: '1ce8d6254452757.6a843e6aa75d2.webp' }
];

checkList.forEach(item => {
  const p = path.join(rootDir, 'Portfolio', 'Brand Identity', item.file);
  const out = path.join(rootDir, 'Portfolio', `check_${item.name}.png`);
  const data = fs.readFileSync(p).toString('base64');
  const html = `<!DOCTYPE html><html><body style="margin:0;background:#000;"><img src="data:image/webp;base64,${data}" style="width:1200px;height:675px;object-fit:contain;"></body></html>`;
  const tempHtml = path.join(rootDir, 'Portfolio', `temp_${item.name}.html`);
  fs.writeFileSync(tempHtml, html);
  execSync(`"${edge}" --headless --disable-gpu --window-size=1200,675 --screenshot="${out}" "file:///${tempHtml.replace(/\\/g, '/')}"`);
  fs.unlinkSync(tempHtml);
  console.log(`Rendered check_${item.name}.png from ${item.file}`);
});
