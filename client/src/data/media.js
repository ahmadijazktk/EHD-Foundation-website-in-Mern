// All images are self-hosted in /public/media as optimised WebP copies of the
// original WordPress uploads (the WordPress server is far too slow to hot-link).
// Pass the path *inside* wp-content/uploads, e.g. media('2026/02/P-476-scaled.jpg').
//
// To add a new image: use media()/thumb() with its uploads path, then run
//   npm run media
// which downloads and optimises anything missing (see scripts/build-media.mjs).

const registry = new Map(); // uploads path -> { thumb: boolean }

const toWebp = (p) => p.replace(/\.(jpe?g|png|webp)$/i, '.webp');

export const REMOTE_UPLOADS = 'https://ehd.org.pk/wp-content/uploads/';

/** Full-size optimised image (max 1600px; SVGs are copied as-is). */
export function media(path) {
  if (!registry.has(path)) registry.set(path, { thumb: false });
  return `/media/${toWebp(path)}`;
}

/** Small thumbnail (max 640px) for grids and thumbnail strips. */
export function thumb(path) {
  registry.set(path, { thumb: true });
  return `/media/thumb/${toWebp(path)}`;
}

/** Videos are still streamed from the original site. */
export const remote = (path) => REMOTE_UPLOADS + path;

/** Used by the build-media script to know which files to fetch. */
export const usedMedia = () => [...registry.entries()].map(([path, o]) => ({ path, ...o }));
