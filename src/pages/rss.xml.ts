import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import studio from '../data/studio.json';
import { getPosts } from '../lib/games';

export async function GET(context: APIContext) {
  const posts = await getPosts();
  return rss({
    title: `${studio.name} ${studio.suffix} — Devlog`,
    description: studio.description,
    site: context.site!,
    items: posts.map((p) => ({
      title: p.data.title,
      pubDate: p.data.date,
      description: p.data.excerpt,
      link: `/devlog/${p.id}/`,
    })),
  });
}
