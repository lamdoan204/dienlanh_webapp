import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { config } from 'dotenv';
import { buildSeoFiles, siteOrigin } from '../server/seoPages';

config({ quiet: true });

const dist = path.resolve('dist');
const template = readFileSync(path.join(dist, 'index.html'), 'utf8');
for (const [file, content] of Object.entries(buildSeoFiles(template, siteOrigin()))) {
  const target = path.join(dist, file);
  mkdirSync(path.dirname(target), { recursive: true });
  writeFileSync(target, content);
}
