import { getCollection, type CollectionEntry } from 'astro:content';

export type Environment = CollectionEntry<'environments'>;

/** Every environment that isn't hidden, in order. */
export async function getEnvironments(): Promise<Environment[]> {
  const all = await getCollection('environments', (e) => !e.data.hidden);
  return all.sort((a, b) => a.data.order - b.data.order);
}

export const environmentUrl = (e: Environment) => `/environments/${e.id}/`;

/** Base path of a clip in public/; add ".mp4", "-sm.mp4", ".webp" or "-sm.webp". */
export const mediaBase = (e: Environment, name: string) => `/media/environments/${e.id}/${name}`;
