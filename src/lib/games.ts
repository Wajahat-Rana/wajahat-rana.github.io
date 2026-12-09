import { getCollection, type CollectionEntry } from 'astro:content';
import studio from '../data/studio.json';

export type Game = CollectionEntry<'games'>;
export type Post = CollectionEntry<'devlog'>;

const HOME_PICKS = [studio.home.spotlight, ...studio.home.showcase];
const pickRank = (g: Game) => {
  const i = HOME_PICKS.indexOf(g.id);
  return i < 0 ? HOME_PICKS.length : i;
};

/** Every game: the home page picks first, then by order and newest release. */
export async function getGames(): Promise<Game[]> {
  const games = await getCollection('games');
  return games.sort((a, b) => {
    const rank = pickRank(a) - pickRank(b);
    if (rank !== 0) return rank;
    if (a.data.order !== b.data.order) return a.data.order - b.data.order;
    const ad = a.data.releaseDate?.getTime() ?? 0;
    const bd = b.data.releaseDate?.getTime() ?? 0;
    return bd - ad;
  });
}

/**
 * The games picked for the home page in studio.json. A slug that matches no game fails the build,
 * so a typo or a removed game can't silently empty a section.
 */
export function homePicks(games: Game[]) {
  const find = (slug: string) => {
    const game = games.find((g) => g.id === slug);
    if (!game) throw new Error(`studio.json home: no game "${slug}" in src/content/games/`);
    return game;
  };
  const spotlight = find(studio.home.spotlight);
  if (!spotlight.data.webgl) throw new Error(`studio.json home.spotlight: "${spotlight.id}" has no WebGL build to embed`);
  return { spotlight, showcase: studio.home.showcase.map(find) };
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

export const gameUrl = (g: Game) => `/games/${g.id}/`;
export const playUrl = (g: Game) => `/play/${g.id}/`;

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
    { label: 'On Android', value: games.filter((g) => g.data.apkUrl || g.data.platforms.includes('android')).length },
    { label: 'Years of fun', value: `${years}+` },
  ];
}

export function readingTime(text: string) {
  return Math.max(1, Math.round(text.split(/\s+/).length / 220));
}
