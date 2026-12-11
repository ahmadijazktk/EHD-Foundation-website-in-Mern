// Deletes files in public/media that no page uses any more.
import fs from 'node:fs/promises';
import path from 'node:path';
import '../src/data/site.js';
import '../src/data/projects.js';
import '../src/data/gallery.js';
import '../src/data/pages.js';
import { usedMedia } from '../src/data/media.js';

const OUT = path.resolve('public/media');
const toWebp = (p) => p.replace(/\.(jpe?g|png|webp)$/i, '.webp');
const keep = new Set();
for (const { path: p, thumb } of usedMedia()) {
  const f = /\.svg$/i.test(p) ? p : toWebp(p);
  keep.add(path.join(OUT, f));
  if (thumb) keep.add(path.join(OUT, 'thumb', f));
}
let removed = 0;
for (const f of await fs.readdir(OUT, { recursive: true, withFileTypes: true })) {
  if (!f.isFile()) continue;
  const full = path.join(f.parentPath ?? f.path, f.name);
  if (!keep.has(full)) { await fs.rm(full); removed++; }
}
console.log(`removed ${removed} unused files`);
