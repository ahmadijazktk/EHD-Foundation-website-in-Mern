// Downloads every image the site uses (see src/data/media.js) from the WordPress
// uploads folder once, and writes optimised WebP copies to public/media/.
//
//   npm run media            fetch + optimise anything missing
//   npm run media -- --force re-encode everything from the local cache
//
// Originals are cached in .media-cache/ so re-runs never hit the slow server again.
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

// Importing the data modules registers every image path they use.
import '../src/data/site.js';
import '../src/data/projects.js';
import '../src/data/gallery.js';
import '../src/data/pages.js';
import { usedMedia, REMOTE_UPLOADS } from '../src/data/media.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'public', 'media');
const CACHE = path.join(ROOT, '.media-cache');
const FULL = 1920;   // longest side, full-size images
const THUMB = 720;   // longest side, thumbnails
const FORCE = process.argv.includes('--force');
const CONCURRENCY = Number(process.env.MEDIA_CONCURRENCY) || 3; // the WordPress server drops connections under heavier load

const toWebp = (p) => p.replace(/\.(jpe?g|png|webp)$/i, '.webp');
const exists = (f) => fs.access(f).then(() => true, () => false);

async function download(rel) {
  const file = path.join(CACHE, rel);
  if (await exists(file)) return file;
  const url = REMOTE_UPLOADS + rel.split('/').map(encodeURIComponent).join('/');
  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(300_000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      await fs.mkdir(path.dirname(file), { recursive: true });
      await fs.writeFile(file, buf);
      return file;
    } catch (e) {
      if (attempt === 4) throw new Error(`${e.message} (${url})`);
    }
  }
}

// Fully decode the file; throws if it is truncated or corrupt.
const validate = (file) => sharp(file, { failOn: 'truncated' }).raw().toBuffer();

async function encode(src, dest, size, quality) {
  if (!FORCE && (await exists(dest))) return false;
  await fs.mkdir(path.dirname(dest), { recursive: true });
  await sharp(src, { failOn: 'truncated' })
    .rotate() // respect EXIF orientation
    .resize({ width: size, height: size, fit: 'inside', withoutEnlargement: true })
    .webp({ quality, effort: 5 })
    .toFile(dest);
  return true;
}

async function processItem({ path: rel, thumb }) {
  let src = await download(rel);
  if (!/\.svg$/i.test(rel)) {
    try { await validate(src); } catch {
      // broken cached original (e.g. an interrupted download): drop it and its outputs, then refetch
      await fs.rm(src, { force: true });
      await fs.rm(path.join(OUT, toWebp(rel)), { force: true });
      await fs.rm(path.join(OUT, 'thumb', toWebp(rel)), { force: true });
      src = await download(rel);
      await validate(src);
    }
  }
  if (/\.svg$/i.test(rel)) {
    const dest = path.join(OUT, rel);
    await fs.mkdir(path.dirname(dest), { recursive: true });
    await fs.copyFile(src, dest);
    return;
  }
  await encode(src, path.join(OUT, toWebp(rel)), FULL, 76);
  if (thumb) await encode(src, path.join(OUT, 'thumb', toWebp(rel)), THUMB, 72);
}

const items = usedMedia();
console.log(`${items.length} images in use`);
let done = 0;
const failed = [];
const queue = [...items];
await Promise.all(Array.from({ length: CONCURRENCY }, async () => {
  for (let it; (it = queue.shift());) {
    try { await processItem(it); } catch (e) { failed.push(`${it.path}: ${e.message}`); }
    done++;
    if (done % 10 === 0 || done === items.length) console.log(`  ${done}/${items.length}`);
  }
}));

// favicon from the logo
const logo = path.join(CACHE, '2025/06/Untitled-design.png');
if (await exists(logo)) {
  await sharp(logo).resize(64, 64, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile(path.join(ROOT, 'public', 'favicon.png'));
}

if (failed.length) {
  console.error(`\n${failed.length} failed:\n  ${failed.join('\n  ')}`);
  process.exitCode = 1;
} else {
  console.log('All images ready in public/media');
}
