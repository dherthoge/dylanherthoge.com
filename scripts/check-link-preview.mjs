#!/usr/bin/env node
// Link-preview standard: what a shared link shows in Messages, Slack, and social apps. Reads served or built HTML only,
// never runs scripts, as previewers do. No dependencies. A repo that enforces this in CI keeps a verbatim copy.
//   node link-preview.mjs <url> [<url>...] --site-name "Example Site" [--site-name "Example Shop"]
// Exit 0 clean, 1 findings, 2 usage.
import { realpathSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

// Facebook shows its large card only for an image about this size and shape, with the size declared.
export const MIN_WIDTH = 1200;
export const MIN_HEIGHT = 630;
const RATIO = { min: 1.86, max: 1.96 };
const PLACEHOLDER = /logo|favicon|placeholder|default|og[-_]|apple-touch|blank/i;
const SEPARATORS = /\s+[-–—|·]\s+|:\s+/;

const decode = (s) => s.replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const squash = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');

/** Meta tags in <head>, with comments and scripts removed. */
export function metaTags(html) {
  const bare = html.replace(/<!--[\s\S]*?-->|<script\b[\s\S]*?<\/script>/gi, '');
  const head = /<head[\s>][\s\S]*?<\/head>/i.exec(bare)?.[0] ?? bare;
  const out = {};
  for (const [tag] of head.matchAll(/<meta\b(?:"[^"]*"|'[^']*'|[^>"'])*>/gi)) {
    const attr = (n) => { const m = new RegExp(`\\s${n}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, 'i').exec(tag); return m ? decode(m[1] ?? m[2]) : undefined; };
    const key = attr('property') ?? attr('name');
    if (key && !(key in out)) out[key] = (attr('content') ?? '').trim();
  }
  return out;
}

/** { width, height } in pixels of a PNG, JPEG, or WebP buffer, or null. JPEG EXIF rotation is honored. */
export function imageSize(b) {
  const size = (width, height) => ({ width, height });
  if (b.length > 24 && b.readUInt32BE(0) === 0x89504e47) return size(b.readUInt32BE(16), b.readUInt32BE(20));
  if (b.length > 30 && b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP') {
    const kind = b.toString('ascii', 12, 16);
    if (kind === 'VP8 ') return size(b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff);
    if (kind === 'VP8L') return size((b.readUInt32LE(21) & 0x3fff) + 1, ((b.readUInt32LE(21) >>> 14) & 0x3fff) + 1);
    if (kind === 'VP8X') return size(b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1);
  }
  if (b[0] === 0xff && b[1] === 0xd8) {
    let rotated = false;
    for (let i = 2; i + 9 < b.length && b[i] === 0xff; i += 2 + b.readUInt16BE(i + 2)) {
      const m = b[i + 1];
      if (m === 0xe1 && b.toString('ascii', i + 4, i + 8) === 'Exif') {
        const t = i + 10, le = b[t] === 0x49;
        const u16 = (o) => (le ? b.readUInt16LE(o) : b.readUInt16BE(o));
        const ifd = t + (le ? b.readUInt32LE(t + 4) : b.readUInt32BE(t + 4));
        for (let n = 0; n < u16(ifd); n++) if (u16(ifd + 2 + n * 12) === 0x112) rotated = u16(ifd + 10 + n * 12) >= 5;
      }
      if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) {
        const h = b.readUInt16BE(i + 5), w = b.readUInt16BE(i + 7);
        return rotated ? size(h, w) : size(w, h);
      }
    }
  }
  return null;
}

/**
 * Findings for one page, as [{ code, message }].
 * pageUrl: the page's public address. siteNames: accepted og:title endings. loadImage(url) -> Buffer.
 */
export async function previewProblems({ html, pageUrl, siteNames = [], loadImage }) {
  const bad = [];
  const add = (code, message) => bad.push({ code, message });
  const m = metaTags(html);
  const page = new URL(pageUrl);
  for (const k of ['og:title', 'og:description', 'og:image', 'og:url', 'twitter:card']) if (!m[k]) add('missing', `no ${k}`);
  const title = m['og:title'];
  if (title) {
    if (title.length > 90) add('title', `og:title is ${title.length} characters, 90 at most`);
    const home = page.pathname === '/';
    if (siteNames.length && !siteNames.some((s) => title.endsWith(s) || (home && title.startsWith(s)))) add('title', `og:title "${title}" does not end with the site name (the home page may start with it)`);
    if (!home && siteNames.includes(title)) add('title', `og:title "${title}" names only the site, not this page`);
    // Apple's previewer drops a first or last part that spells the domain, whatever the separator. A last part is the wanted shape (the domain
    // shows under the card). A first part leaves a title the page did not choose; a comma keeps it.
    const domain = squash(page.hostname.split('.').slice(-2, -1)[0] ?? '');
    const parts = title.split(SEPARATORS);
    if (domain && parts.length > 1 && squash(parts[0]) === domain) add('title-cut', `Apple will cut "${title}": its first part spells the domain. Use a comma, or put the site name last`);
  }
  const d = m['og:description'];
  if (d && (d.length < 10 || d.length > 200 || /https?:\/\/|<\w/.test(d))) add('description', 'og:description must be 10 to 200 characters of plain words');
  if (m['twitter:card'] && m['twitter:card'] !== 'summary_large_image') add('card', 'twitter:card must be summary_large_image');
  if (m['og:url']) {
    if (!/^https:\/\//.test(m['og:url'])) add('url', 'og:url must be an absolute https address');
    else if (new URL(m['og:url']).pathname.replace(/\/$/, '') !== page.pathname.replace(/\/$/, '')) add('url', `og:url ${m['og:url']} is not this page (${page.pathname})`);
  }
  const img = m['og:image'];
  if (img) {
    if (!/^https:\/\//.test(img)) add('image-url', 'og:image must be an absolute https address');
    else {
      if (PLACEHOLDER.test(new URL(img).pathname.split('/').pop())) add('placeholder', `og:image ${img} is a logo, card, or placeholder, not a real photo`);
      try {
        const size = imageSize(await loadImage(img));
        if (size === null) add('image', `og:image ${img} is not a PNG, JPEG, or WebP`);
        else {
          const { width, height } = size;
          if (width < MIN_WIDTH || height < MIN_HEIGHT) add('small', `og:image ${img} is ${width}x${height}, ${MIN_WIDTH}x${MIN_HEIGHT} at least`);
          if (width / height < RATIO.min || width / height > RATIO.max) add('shape', `og:image ${img} is ${width}x${height}, about 1.91:1 needed (pad the whole photo, never crop it)`);
          if (Number(m['og:image:width']) !== width || Number(m['og:image:height']) !== height) add('dimensions', `og:image:width and og:image:height must be declared as ${width} and ${height}`);
        }
      } catch (err) {
        add('image', `og:image ${img} cannot be read (${err.message})`);
      }
    }
  }
  return bad;
}

/** Fetch as a previewer does: no cookies, no scripts. A sign-in redirect or wall shows up as missing tags. */
export async function fetchProblems(url, siteNames) {
  const get = async (u) => {
    const r = await fetch(u, { headers: { 'user-agent': 'facebookexternalhit/1.1 Twitterbot/1.0' }, signal: AbortSignal.timeout(20000) });
    if (!r.ok) throw new Error(`status ${r.status}`);
    return r;
  };
  const html = await (await get(url)).text();
  // An image on the production address is read from the host being checked, so dev and preview hosts test their own files.
  const here = new URL(url);
  const local = (u) => { const i = new URL(u); return here.hostname.endsWith(`.${i.hostname}`) ? new URL(i.pathname + i.search, here).href : u; };
  return previewProblems({ html, pageUrl: url, siteNames, loadImage: async (u) => Buffer.from(await (await get(local(u))).arrayBuffer()) });
}

if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href) {
  const urls = [], names = [];
  for (let i = 2; i < process.argv.length; i++) {
    if (process.argv[i] === '--site-name') names.push(process.argv[++i]);
    else urls.push(process.argv[i]);
  }
  if (!urls.length) { console.error('usage: link-preview.mjs <url>... --site-name "Name"'); process.exit(2); }
  let n = 0;
  for (const u of urls) {
    const bad = await fetchProblems(u, names).catch((e) => [{ code: 'fetch', message: e.message }]);
    n += bad.length;
    console.log(`${bad.length ? 'FAIL' : 'PASS'} ${u}`);
    for (const b of bad) console.log(`  ${b.code}: ${b.message}`);
  }
  process.exit(n ? 1 : 0);
}
