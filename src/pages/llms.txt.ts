import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE, DRAGONS } from '../data/site';

export const GET: APIRoute = async ({ site }) => {
  const at = (path: string) => new URL(path, site).href;
  const places = (await getCollection('places')).sort((a, b) => a.data.order - b.data.order);
  const play = (await getCollection('play')).sort((a, b) => a.data.order - b.data.order);
  return new Response(`# ${SITE.name}

> ${SITE.description}

Not for sale yet. Made by a grown-up and a 6-year-old with AI agents; published by ${SITE.maker}.

## Pages

- [Dragons](${at('/dragons')}): all ${DRAGONS.length} dragons
- [Places](${at('/places')}): all ${places.length} places
- [Play](${at('/play')}): what you can do
- [Grown-ups](${at('/grown-ups')}): questions and answers for parents
- [News](${at('/news')}): what is new

## Things to do

${play.map((one) => `- ${one.data.word} ${one.data.line}`).join('\n')}

## Places

${places.map((one) => `- [${one.data.name}](${at(`/places/${one.id}`)}): ${one.data.line}`).join('\n')}

## Dragons

${DRAGONS.map((one) => `- [${one.name}](${at(`/dragons/${one.id}`)})`).join('\n')}
`);
};
