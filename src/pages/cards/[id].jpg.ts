import type { APIRoute, GetStaticPaths } from 'astro';
import { join } from 'node:path';
import sharp from 'sharp';
import { DRAGONS, type Dragon } from '../../data/site';

/** The picture a shared link to a dragon shows, 1200 x 630: the dragon in front of its own colours. */
export const getStaticPaths = (() => DRAGONS.map((dragon) => ({ params: { id: dragon.id }, props: { dragon } }))) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const { id, skin, trim } = props.dragon as Dragon;
  const rays = Array.from({ length: 20 }, (_, i) => `<path fill="#fff" fill-opacity=".28" transform="rotate(${i * 18} 600 315)" d="M600 315 L540 -500 L660 -500Z"/>`).join('');
  const back = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="${skin}"/><stop offset="1" stop-color="${trim}"/></linearGradient></defs><rect width="1200" height="630" fill="url(#g)"/>${rays}<rect x="10" y="10" width="1180" height="610" rx="36" fill="none" stroke="#2e0f6b" stroke-width="20"/></svg>`;
  const dragon = await sharp(join(process.cwd(), 'src/assets/dragons', `${id}.webp`)).resize(1080, 560, { fit: 'inside' }).toBuffer();
  const jpg = await sharp(Buffer.from(back)).composite([{ input: dragon, gravity: 'centre' }]).jpeg({ quality: 84 }).toBuffer();
  return new Response(new Uint8Array(jpg), { headers: { 'Content-Type': 'image/jpeg' } });
};
