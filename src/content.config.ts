import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Films live in public/film/<name>.mp4 and .webm, with their first picture in src/assets/film/<name>.jpg. */
const film = z.string().optional();

/** Somewhere to go. One file here is one page and one tile. */
const places = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/places' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      /** A few easy words. */
      line: z.string().max(70),
      kind: z.enum(['island', 'people', 'sky', 'sea', 'hidden']),
      order: z.number(),
      picture: image(),
      alt: z.string(),
      film,
      /** The game's word for this place, when friends live here. */
      biome: z.string().optional(),
      colour: z.string(),
      /** In the strip of places on the front page. */
      star: z.boolean().default(false),
    }),
});

/** Something to do. One file here is one giant panel on the Play page. */
const play = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/play' }),
  schema: ({ image }) =>
    z.object({
      word: z.string().max(14),
      line: z.string().max(70),
      order: z.number(),
      picture: image(),
      alt: z.string(),
      film,
      colour: z.string(),
    }),
});

const news = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/news' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      line: z.string(),
      date: z.coerce.date(),
      picture: image(),
      alt: z.string(),
    }),
});

export const collections = { places, play, news };
