// The stylesheet with Orimagi's fonts. Its URL is read from the README, so it exists once. The stylesheet and the font
// files are downloaded once into .cache and served from there.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const cache = path.join(here, '.cache');

export const fontsUrl = fs.readFileSync(path.join(here, '../../README.md'), 'utf8')
  .match(/https:\/\/fonts\.googleapis\.com\/css2\?\S+/)?.[0];
if (!fontsUrl) throw new Error('README.md has no Google Fonts URL under Add the font');

export const routeFonts = (context) => context.route(/^https:\/\/fonts\.(googleapis|gstatic)\.com\//, async (route) => {
  const url = route.request().url();
  const css = url.startsWith('https://fonts.googleapis.com/');
  const file = path.join(cache, 'font-' + crypto.createHash('sha1').update(url).digest('hex') + (css ? '.css' : '.woff2'));
  if (!fs.existsSync(file)) {
    const response = await route.fetch().catch(() => null);
    if (!response?.ok()) return route.abort();
    fs.mkdirSync(cache, { recursive: true });
    fs.writeFileSync(file, await response.body());
  }
  // Font files come from another origin, so they need the header
  return route.fulfill({ body: fs.readFileSync(file), contentType: css ? 'text/css' : 'font/woff2', headers: { 'access-control-allow-origin': '*' } });
});

// The families that a theme names and that didn't load
export const missingFonts = (page, theme) => page.evaluate(async (families) => {
  const missing = [];
  for (const family of families) {
    const faces = await document.fonts.load(`16px "${family}"`).catch(() => []);
    if (!faces.length) missing.push(family);
  }
  return missing;
}, [...new Set(Object.entries(theme).filter(([key]) => /^eu-(telop|mono|display|serif|wide|type|mincho)$/.test(key))
  .map(([, value]) => value.match(/'([^']+)'/)[1]))]);
