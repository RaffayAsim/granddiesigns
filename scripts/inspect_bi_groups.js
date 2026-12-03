import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const biDir = path.join(rootDir, 'Portfolio', 'Brand Identity');
const files = fs.readdirSync(biDir).filter(f => f.endsWith('.webp')).sort((a, b) => {
  const hashA = a.split('.')[1] || a;
  const hashB = b.split('.')[1] || b;
  return hashA.localeCompare(hashB);
});

files.forEach((f, i) => {
  console.log(`Slide ${i+1}: ${f}`);
});
