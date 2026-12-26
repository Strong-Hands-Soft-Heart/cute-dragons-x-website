import type { ImageMetadata } from 'astro';

const all = import.meta.glob<{ default: ImageMetadata }>('../assets/{dragons,animals,film}/*.{webp,jpg}', { eager: true });

/** `picture('dragons', 'rosa')`. Stops the build when it is missing, so nobody ever sees an empty frame. */
export function picture(folder: 'dragons' | 'animals' | 'film', id: string): ImageMetadata {
  const found = all[`../assets/${folder}/${id}.webp`] ?? all[`../assets/${folder}/${id}.jpg`];
  if (!found) throw new Error(`No picture for ${folder}/${id}`);
  return found.default;
}
