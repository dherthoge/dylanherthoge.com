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
const FACE = { left: 290, top: 270, width: 1400, height: 1400 };    // header avatar: head and a little collar
const PROFILE = { left: 40, top: 60, width: 1900, height: 1900 }; // profile photos: head and shoulders

const out = 'public/img';
mkdirSync(out, { recursive: true });
const face = () => sharp(src).extract(FACE);
for (const px of [36, 72, 108]) {
	await face().resize(px, px).avif({ quality: 60 }).toFile(`${out}/dylan-herthoge-${px}.avif`);
	await face().resize(px, px).webp({ quality: 80 }).toFile(`${out}/dylan-herthoge-${px}.webp`);
	await face().resize(px, px).jpeg({ quality: 82, mozjpeg: true }).toFile(`${out}/dylan-herthoge-${px}.jpg`);
}
// Square copy for the JSON-LD Person image.
await sharp(src).extract(PROFILE).resize(800, 800).jpeg({ quality: 85, mozjpeg: true }).toFile(`${out}/dylan-herthoge-800.jpg`);
// Whole photo, uncropped, for the share card (630 tall at 2x).
await sharp(src).resize(1008, 1260).jpeg({ quality: 88, mozjpeg: true }).toFile(`${out}/dylan-herthoge-portrait.jpg`);

if (profileDir) {
	for (const px of [800, 400]) {
		await sharp(src).extract(PROFILE).resize(px, px).jpeg({ quality: 92, mozjpeg: true }).toFile(path.join(profileDir, `profile-${px}.jpg`));
	}
}
console.log('done');
