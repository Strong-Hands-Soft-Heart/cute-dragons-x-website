// Takes the picture that shared links show (public/share.jpg, 1200 x 630) from the front page.
// Needs Playwright, which is not one of the site's packages, and the site running: `pnpm preview`, then `pnpm share`.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce' });
await page.goto(process.argv[2] ?? 'http://localhost:4321/');
await page.addStyleTag({ content: 'header, .go, [data-still], [data-music] { display: none !important } .hero .name { padding-top: 60px !important; --logo: 200px !important }' });
await page.waitForTimeout(800);
await page.screenshot({ path: 'public/share.jpg', type: 'jpeg', quality: 86 });
await browser.close();
