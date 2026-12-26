import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../data/site';

export async function GET(context: APIContext) {
  const all = (await getCollection('news')).sort((a, b) => +b.data.date - +a.data.date);
  return rss({
    title: `${SITE.name} news`, description: SITE.description, site: context.site!, trailingSlash: false,
    items: all.map((one) => ({ title: one.data.title, description: one.data.line, pubDate: one.data.date, link: `/news/${one.id}` })),
  });
}
