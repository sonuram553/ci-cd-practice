import { readdirSync, readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';

const limitKb = 5;

const files = readdirSync('dist/assets').filter((name) => name.endsWith('.js'));
const bytes = files.reduce(
  (sum, name) => sum + gzipSync(readFileSync(`dist/assets/${name}`)).length,
  0,
);
const kb = bytes / 1000;

console.log(`JavaScript: ${kb.toFixed(1)} kB gzipped, limit ${limitKb} kB`);
if (kb > limitKb) {
  console.error('The bundle is over its limit.');
  process.exit(1);
}
