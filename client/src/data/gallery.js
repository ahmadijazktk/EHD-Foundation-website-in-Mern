// Gallery photo list, ported from the gallery template (same order, duplicates removed).
import { media, thumb, remote } from './media.js';

const F = '2026/02/';
const T = '2026/10/';
const W = (n) => `${F}WhatsApp-Image-2026-02-21-at-11.34.41-AM-${n}.jpeg`;
const J = (n) => `${T}${n}.JPG-scaled.jpeg`;

const A = '3-scaled.jpg,3-1.jpg,2-scaled.jpg,3-2.jpg,8.jpg,7.jpg,Picture1.jpg,Picture2.jpg,9.jpg,7-1-scaled.jpg,8-1-scaled.jpg,imgi_1_425972602_3292857184347761_3226907829307282366_n.webp,6.jpg,1.jpg,4-scaled.jpg,9-1.jpg,10.jpg,11.jpg,12.jpg,5.jpg,6-1.jpg,7-2.jpg,9-2.jpg,11-1.jpg,12-1.jpg,1-1.jpg,4-1-scaled.jpg,6-2.jpg,7-3-scaled.jpg,8-3-scaled.jpg,9-3-scaled.jpg,10-1-scaled.jpg,4-2.jpg,7-4.jpg,8-4.jpg,1-3-scaled.jpg,2-2.jpg,3-4.jpg,4-3-scaled.jpg,5-1-scaled.jpg,6-4.jpg,5-2-scaled.jpg,6-5-scaled.jpg,8-5-scaled.jpg,9-4-scaled.jpg,11-2.jpg,12-2-scaled.jpg,4-4-scaled.jpg,10-2-scaled.jpg,1-4-scaled.jpg,3-5-scaled.jpg,4-5-scaled.jpg,7-5.jpg,11-3.jpg,12-3.jpg,2-3-scaled.jpg,3-6-scaled.jpg,4-6-scaled.jpg,5-3-scaled.jpg,7-6.jpg,9-5.jpg'
  .split(',').map((n) => F + n);

const B = '1-5-scaled.jpg,DSC_7406-scaled.jpg,DSC_9191-scaled.jpg,DSC_9669-scaled.jpg,DSC03927-scaled.jpg,IMG_20250908_122404-scaled.jpg,IMG-20220423-WA0043.jpg,DSC_1174-scaled.jpg,DSCN0461-scaled.jpg,DSC08654.jpg,KOD_2918-scaled.jpg,KOD_3284-scaled.jpg,DSC05121.jpg,KOD_3255-scaled.jpg,DSC_0757-scaled.jpg,KOD_2094-scaled.jpg,IMG-20200521-WA0022.jpg,0a2f88db-f9d0-469e-95f9-69eceee2e446.jpg,21-1.jpg,1234.jpg,DSCN0570-scaled.jpg,DSC_1806-scaled.jpg'
  .split(',').map((n) => F + n);

const O = [
  J('KOD_3689'), `${T}1.jpg-scaled.jpeg`, `${T}IMG-20220430-WA0001.jpg.jpeg`, `${T}IMG_20260319_142442.jpg-scaled.jpeg`, `${T}DSCN8340.jpg-scaled.jpeg`,
  ...'DSC04729,DSC_8433,DSC_8428,DSC_8317,DSC_5617,DSC_5590,DSC_1333,DJI_0975'.split(',').map(J),
  `${T}484851380_9430635390363302_3181124112755037153_n.jpg.jpeg`, `${T}3.jpg-1.jpeg`, `${T}2.jpg-1-scaled.jpeg`, `${T}1.jpg-1-scaled.jpeg`, `${F}P-476-scaled.jpg`,
];

const L = [...A, W(7), B[0], W(2), W(4), W(9), ...B.slice(1), ...O];

// Each photo: `thumb` for the grid / thumbnail strip, `src` (full size) for the viewer.
// Same photo uploaded more than once under different names (found by comparing the
// image content). The first copy in the list is kept; these later copies are dropped.
const DUPLICATES = new Set([
  `${F}3-4.jpg`, `${F}DSC_9191-scaled.jpg`, `${F}7-4.jpg`, `${F}9-2.jpg`, `${F}7-3-scaled.jpg`,
  J('DSC_8428'), `${F}8-3-scaled.jpg`, J('DSC_8433'), `${F}6-1.jpg`, `${F}DSC_0757-scaled.jpg`,
  `${F}KOD_2094-scaled.jpg`, `${F}KOD_3284-scaled.jpg`, `${F}DSCN0461-scaled.jpg`, J('DJI_0975'),
  J('DSC_1333'), `${F}DSC_9669-scaled.jpg`, `${F}9-5.jpg`, `${T}1.jpg-1-scaled.jpeg`,
]);

export const GALLERY_PATHS = [...new Set(L)].filter((p) => !DUPLICATES.has(p));
export const GALLERY_PHOTOS = GALLERY_PATHS.map((p) => ({ src: media(p), thumb: thumb(p) }));

export const HERO_TILES = [
  { cls: 'a', src: media(`${F}12-2-scaled.jpg`), alt: 'Children with ration packs' },
  { cls: 'b', src: media(`${F}DSC_2481-scaled.jpg`), alt: 'Students gathered in front of a building' },
  { cls: 'c', src: media(`${F}3-scaled.jpg`), alt: 'EHD Foundation community' },
  { cls: 'd', src: media(`${F}2-scaled.jpg`), alt: 'EHD Foundation activity' },
  { cls: 'e', src: media(`${F}8-1-scaled.jpg`), alt: 'EHD Foundation relief work' },
];

export const STORIES = [
  { title: 'EHD Story 1', src: remote(`${F}AQMkl0gZVWwKIyW0l2NDxwYOlzJS4Eotap9BxUjBWBB9rzB_GlCjn3Op6NiSk6-44b_qwVQimjduKFfkeLgp55aLkLJdr01QNdmaWMTx5toUmw.mp4`) },
  { title: 'EHD Story 2', src: remote(`${F}AQP4xDMSaADKUm0t9O8hwYCuVyTlqlbnVQirKExwfyMIrBX8oIjqnu0OF3_IFeeld7j_Qzz8URSGtSuCFxdLXXzEwYlKrmVRc2KDkw3lUWX7mQ.mp4`) },
];
