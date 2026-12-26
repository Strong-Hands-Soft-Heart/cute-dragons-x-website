// Runs after every build. Stops it when a page would let a visitor or a search engine down.
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = 'dist';
const files = readdirSync(root, { recursive: true }).map(String);
const pages = files.filter((file) => file.endsWith('.html'));
const bad = [];
const titles = new Map();
/** What must not be public: a price, and the names in PRIVATE_NAMES (small letters, no accents, spaces between). */
const price = /\$\s?\d/;
const names = new Set((process.env.PRIVATE_NAMES ?? '').split(' ').filter(Boolean));

const there = (path) => {
  const at = join(root, decodeURIComponent(path));
  return path === '/' || [at, `${at}.html`].some((one) => existsSync(one) && statSync(one).isFile());
};

for (const page of pages) {
  const html = readFileSync(join(root, page), 'utf8');
  const say = (what) => bad.push(`${page}: ${what}`);
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '';
  const line = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '';
  if (!title) say('no title');
  if (titles.has(title)) say(`same title as ${titles.get(title)}`);
  titles.set(title, page);
  if (line.length < 40 || line.length > 175) say(`description has ${line.length} letters`);
  if ((html.match(/<h1[\s>]/g) ?? []).length !== 1) say('needs one h1');
  if (/<img(?![^>]*\salt)[^>]*>/.test(html)) say('a picture without alt');
  for (const [, block] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(block);
  for (const [, , path] of html.matchAll(/\s(href|src|poster)="(\/[^"#?]*)/g)) if (!there(path)) say(`goes nowhere: ${path}`);
  const words = html.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ');
  if (price.test(words)) say('says a price');
  const plain = words.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
  if ([...new Set(plain.match(/[a-z]+/g))].some((word) => names.has(word))) say('says a private name');
}
for (const file of ['robots.txt', 'sitemap-index.xml', 'news.xml', 'llms.txt', 'share.jpg']) if (!files.includes(file)) bad.push(`no ${file}`);
const heavy = files.filter((file) => /\.(mp4|webm)$/.test(file) && statSync(join(root, file)).size > 6e6);
for (const file of heavy) bad.push(`${file} is over 6 MB`);

if (bad.length) {
  console.error([...new Set(bad)].join('\n'));
  process.exit(1);
}
console.log(`${pages.length} pages are good.`);
