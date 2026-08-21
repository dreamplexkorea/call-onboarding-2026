import fs from 'fs';
import path from 'path';

const root = path.resolve('docs/source');
const dataDir = path.resolve('src/data');

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((ent) => {
    const p = path.join(dir, ent.name);
    return ent.isDirectory() ? walk(p) : [p];
  });
}

const sources = fs.readdirSync(root).filter((f) => f.endsWith('.md'));
const dataFiles = walk(dataDir).filter((f) => f.endsWith('.ts'));
const dataText = dataFiles.map((f) => fs.readFileSync(f, 'utf8')).join('\n');

const required = [
  'Q-01-01',
  'Q-10-06',
  '480,000',
  '280,000',
  'Card 01',
  'Card 12',
  'cheatsheet',
  'golden-rules',
];

const missing = required.filter((k) => !dataText.includes(k));
const mdLeak = [];
if (dataText.includes('```mermaid') || dataText.includes('](./')) {
  mdLeak.push('mermaid or .md link remains in data ts');
}

console.log('source md count', sources.length);
console.log('missing tokens', missing);
console.log('md leak', mdLeak);
if (sources.length !== 14 || missing.length || mdLeak.length) {
  process.exit(1);
}
console.log('coverage ok');
