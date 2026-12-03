import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const targetImages = [
  { folder: 'Brand Identity', file: '1ce8d6254452757.6a843e6aa75d2.webp', name: 'bi_1ce8d6' },
  { folder: 'Brand Identity', file: 'dcbf1b254452757.6a843e6aa37db.webp', name: 'bi_dcbf1b' },
  { folder: 'Brand Identity', file: 'fbc2df254452757.6a843e6aaa1da.webp', name: 'bi_fbc2df' },
  { folder: 'Brand Identity', file: '3fc6f2254452757.6a843e6aaba5e.webp', name: 'bi_3fc6f2' },
  { folder: 'Logoport', file: '1b38c6254452757.6a843e6aacc13.webp', name: 'logo_1b38c6' },
  { folder: 'Social Media', file: '17408d254452757.6a843e6aad9a7.webp', name: 'sm_17408d' }
];

for (const item of targetImages) {
  const imgPath = path.join(rootDir, 'Portfolio', item.folder, item.file);
  const outPng = path.join(rootDir, 'Portfolio', `${item.name}.png`);
  const htmlPath = path.join(rootDir, 'Portfolio', `${item.name}.html`);
  const data = fs.readFileSync(imgPath).toString('base64');
  
  const html = `<!DOCTYPE html><html><body style="margin:0;background:#000;display:flex;align-items:center;justify-content:center;height:100vh;"><img src="data:image/webp;base64,${data}" style="max-width:100%;max-height:100%;object-fit:contain;"></body></html>`;
  fs.writeFileSync(htmlPath, html);

  const cmd = `"${edge}" --headless --disable-gpu --window-size=1200,675 --screenshot="${outPng}" "file:///${htmlPath.replace(/\\/g, '/')}"`;
  try {
    execSync(cmd);
    console.log(`Rendered ${item.name}.png (${fs.statSync(outPng).size} bytes)`);
  } catch (e) {
    console.error(`Failed ${item.name}:`, e.message);
  }
  fs.unlinkSync(htmlPath);
}
