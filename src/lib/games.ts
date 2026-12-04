import { getCollection, type CollectionEntry } from 'astro:content';

export type Game = CollectionEntry<'games'>;
export type Post = CollectionEntry<'devlog'>;

/** Published games. Drafts (Hidden in the CMS) only appear in local dev. */
export async function getGames(): Promise<Game[]> {
  const games = await getCollection('games', (g) => import.meta.env.DEV || !g.data.draft);
  return games.sort((a, b) => {
    if (a.data.featured !== b.data.featured) return a.data.featured ? -1 : 1;
    if (a.data.order !== b.data.order) return a.data.order - b.data.order;
    const ad = a.data.releaseDate?.getTime() ?? 0;
    const bd = b.data.releaseDate?.getTime() ?? 0;
    return bd - ad;
  });
}

export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('devlog', (p) => import.meta.env.DEV || !p.data.draft);
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export const PLATFORM_LABELS: Record<string, string> = {
  web: 'Web',
  android: 'Android',
  ios: 'iOS',
  windows: 'Windows',
  mac: 'macOS',
  linux: 'Linux',
};

export const STATUS_LABELS: Record<string, string> = {
  released: 'Released',
  'early-access': 'Early Access',
  'in-development': 'In Development',
  prototype: 'Prototype',
  'game-jam': 'Game Jam',
};

/** Released within the last 120 days (relative to build time). */
export function isNew(g: Game) {
  const d = g.data.releaseDate;
  if (!d || g.data.status !== 'released') return false;
  const age = Date.now() - d.getTime();
  return age >= 0 && age < 120 * 86400_000;
}

export const playUrl = (g: Game) => `/play/${g.id}`;
/** The WebGL build's page, served from R2 by src/pages/g. */
export const webglUrl = (g: Game) => `/g/${g.data.webglBuild ?? g.id}/index.html`;
export const apkUrl = (g: Game) =>
  g.data.apkFile ? `/dl/${g.data.apkFile.replace(/^\/?(dl\/|apks\/)/, '')}` : undefined;
/** Accepts "slug/file.mp4", "/m/slug/file.mp4" or "media/slug/file.mp4", as pasted from the file manager. */
export const mediaUrl = (path: string | undefined) =>
  path ? `/m/${path.replace(/^\/?(m\/|media\/)/, '')}` : undefined;

export function formatDate(d: Date | null | undefined, opts: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'short', day: 'numeric' }) {
  return d ? d.toLocaleDateString('en-US', { timeZone: 'UTC', ...opts }) : '';
}

/** Headline numbers for the home/about pages (fun fallbacks before any games are published). */
export function studioStats(games: Game[], founded: string) {
  const years = Math.max(1, new Date().getFullYear() - Number(founded || new Date().getFullYear()));
  if (games.length === 0) {
    return [
      { label: 'Years making games', value: `${years}+` },
      { label: 'Indie', value: '100%' },
      { label: 'Ideas in the oven', value: '∞' },
      { label: 'Studio mascot', value: 1 },
    ];
  }
  return [
    { label: 'Games made', value: games.length },
    { label: 'Play in browser', value: games.filter((g) => g.data.webgl).length },
    { label: 'On Android', value: games.filter((g) => g.data.apkFile || g.data.platforms.includes('android')).length },
    { label: 'Years of fun', value: `${years}+` },
  ];
}

export function readingTime(text: string) {
  return Math.max(1, Math.round(text.split(/\s+/).length / 220));
}
