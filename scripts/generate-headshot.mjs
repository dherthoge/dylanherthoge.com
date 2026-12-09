// Crops and resizes the studio headshot into the site's copies. Crop and resize only: no filters or retouching.
// sharp drops EXIF, GPS, and every other metadata block unless asked to keep it, so the outputs carry none.
// Run from the repo root. The source is the 2000x2500 studio photo, kept outside the repo.
//   npm run images:headshot -- <headshot.jpeg> [<profile-out-dir>]
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';
import path from 'node:path';

const [src, profileDir] = process.argv.slice(2);
if (!src) { console.error('usage: generate-headshot.mjs <headshot.jpeg> [<profile-out-dir>]'); process.exit(2); }
const meta = await sharp(src).metadata();
if (meta.width !== 2000 || meta.height !== 2500) throw new Error(`crop boxes are set for 2000x2500, got ${meta.width}x${meta.height}`);

// Boxes in source pixels, centred on the face (eyes near y 1030, hair top near 390, chin near 1500).
const PROFILE = { left: 40, top: 60, width: 1900, height: 1900 }; // profile photos: head and shoulders

const out = 'public/img';
mkdirSync(out, { recursive: true });
// Intro portrait: the whole photo in its original 4:5 shape, resized only. 160 and 240 CSS px wide at 1x to 3x.
for (const w of [160, 240, 320, 480, 720]) {
	const h = w * 5 / 4;
	await sharp(src).resize(w, h).avif({ quality: 60 }).toFile(`${out}/dylan-herthoge-4x5-${w}.avif`);
	await sharp(src).resize(w, h).webp({ quality: 80 }).toFile(`${out}/dylan-herthoge-4x5-${w}.webp`);
	await sharp(src).resize(w, h).jpeg({ quality: 82, mozjpeg: true }).toFile(`${out}/dylan-herthoge-4x5-${w}.jpg`);
}
// The square JSON-LD Person image (public/img/dylan-herthoge-800.jpg) is no longer made here. It is the tighter crop
// Dylan picked on 8 Dec 2026 (photo-tight-1208/tight.jpg), copied in as is, so a rerun of this script leaves it alone.
// Whole photo, uncropped, for the share card (630 tall at 2x).
await sharp(src).resize(1008, 1260).jpeg({ quality: 88, mozjpeg: true }).toFile(`${out}/dylan-herthoge-portrait.jpg`);

// The profile copies below still use the older, looser PROFILE box. The LinkedIn photo is now photo-tight-1208/tight.jpg.
if (profileDir) {
	for (const px of [800, 400]) {
		await sharp(src).extract(PROFILE).resize(px, px).jpeg({ quality: 92, mozjpeg: true }).toFile(path.join(profileDir, `profile-${px}.jpg`));
	}
}
console.log('done');
