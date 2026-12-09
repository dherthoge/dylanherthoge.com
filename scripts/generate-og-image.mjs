// Render the 1200x630 share image to public/img/dylan-herthoge-share.jpg: the whole studio photo (scaled, never
// cropped) beside the name and title, in option A's colours and self-hosted fonts.
// Needs the dev server running, because it borrows the page's own font setup. Run from the repo root after images:headshot.
//   npm run dev, then: npm run images:share -- http://localhost:4321/
import { chromium } from 'playwright';
import sharp from 'sharp';
import { readFileSync } from 'node:fs';

const base = process.argv[2] || 'http://localhost:4321/';
const photo = 'data:image/jpeg;base64,' + readFileSync('public/img/dylan-herthoge-portrait.jpg').toString('base64');

const card = `
<style>
	html, body { margin: 0; width: 1200px; height: 630px; overflow: hidden; background: #121412; }
	.card { display: flex; width: 1200px; height: 630px; }
	.card img { width: 504px; height: 630px; display: block; flex: none; }
	.text { flex: 1; display: flex; flex-direction: column; justify-content: center; padding: 0 64px 0 64px; color: #e9e6de; }
	.name { font-family: var(--font-display); font-weight: 500; font-size: 92px; line-height: 1; letter-spacing: -0.015em; margin: 0; }
	.rule { width: 72px; height: 3px; background: #8cc4a3; border: 0; margin: 36px 0 30px; }
	.title { font-family: var(--font-body); font-size: 31px; line-height: 1.35; color: #bdb9ae; margin: 0; }
	.site { position: absolute; bottom: 44px; left: 568px; font-family: var(--font-body); font-size: 22px; letter-spacing: 0.04em; color: #9a978d; }
</style>
<div class="card">
	<img src="${photo}" alt="" />
	<div class="text">
		<p class="name">Dylan<br>Herthoge</p>
		<hr class="rule" />
		<p class="title">Senior IT Software Engineer<br>at Tire Rack</p>
	</div>
	<div class="site">dylanherthoge.com</div>
</div>`;

const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.goto(base, { waitUntil: 'networkidle' });
await page.evaluate((html) => {
	document.querySelectorAll('body > *').forEach((n) => n.remove());
	document.body.innerHTML = html;
	document.documentElement.setAttribute('data-theme', 'dark');
}, card);
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(300);
const png = await page.screenshot({ type: 'png' });
await browser.close();
await sharp(png).jpeg({ quality: 88, mozjpeg: true }).toFile('public/img/dylan-herthoge-share.jpg');
console.log('wrote public/img/dylan-herthoge-share.jpg');
