// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

import cloudflare from '@astrojs/cloudflare';

// https://astro.build/config
export default defineConfig({
  site: 'https://dylanherthoge.com',
  integrations: [mdx(), sitemap()],

  // v1: lock the site to the home page. The blog/about/rss routes
  // are deleted from src/pages but redirects catch any old URLs.
  redirects: {
    '/about': '/',
    '/blog': '/',
    '/rss.xml': '/',
  },

  build: {
    // Inline all stylesheets into the HTML <head>. For a single-page site
    // this kills the extra round-trip PageSpeed flagged as render-blocking.
    inlineStylesheets: 'always',
  },

  // Self-host the fonts so they ship from our own origin — kills the
  // render-blocking Google Fonts CSS request that PageSpeed flagged.
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Newsreader',
      cssVariable: '--font-display',
      weights: [400, 500],
      styles: ['normal', 'italic'],
      subsets: ['latin'],
      fallbacks: ['Iowan Old Style', 'Georgia', 'serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'IBM Plex Sans',
      cssVariable: '--font-body',
      weights: [400, 500, 600],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['-apple-system', 'system-ui', 'sans-serif'],
    },
  ],

  devToolbar: { enabled: false },

  adapter: cloudflare(),
});