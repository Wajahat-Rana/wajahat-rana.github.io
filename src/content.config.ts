import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { ORIENTATIONS, PLATFORMS, STATUSES } from './lib/game-fields';

/** Empty strings become undefined so `?.` / defaults work naturally. */
const optionalString = z
  .string()
  .optional()
  .nullable()
  .transform((v) => (v && v.trim() !== '' ? v.trim() : undefined));

const links = z.object({
  playStore: optionalString,
  appStore: optionalString,
  itch: optionalString,
  steam: optionalString,
  github: optionalString,
});

const games = defineCollection({
  // One folder per game: src/content/games/<slug>/index.md (+ its images)
  loader: glob({
    pattern: '*/index.{md,mdoc}',
    base: './src/content/games',
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: z.object({
    title: z.string(),
    version: z.string(), // the published version, from the game's game.yml
    tagline: z.string().default(''),
    genres: z.array(z.string()).default([]),
    platforms: z.array(z.enum(PLATFORMS)).default([]),
    status: z.enum(STATUSES).default('released'),
    hidden: z.boolean().default(false), // true keeps the game in the repo but off the site
    releaseDate: z.coerce.date().optional().nullable(),
    engine: z.string().default('Unity'),
    featured: z.boolean().default(false),
    order: z.number().default(100),
    accent: optionalString, // hex colour used for glows on the game page

    // Images live next to index.md; sizes and counts follow docs/ASSET_STANDARD.md
    icon: z.string(), // square
    cover: z.string(), // 16:9
    poster: z.string(), // 2:3, game cards and home hero
    logo: optionalString, // transparent title logo, replaces the text title on the game page
    screenshots: z.array(z.string()).nullable().default([]).transform((v) => v ?? []),

    trailerYouTubeId: optionalString,
    // Written by scripts/publish. Site paths under public/builds/<slug>/, one folder per version so
    // a cached page never mixes two builds.
    hoverClip: optionalString, // e.g. /builds/<slug>/hover-1.0.0.mp4
    webgl: optionalString, // the build's index.html, e.g. /builds/<slug>/1.0.0/index.html
    webglOrientation: z.enum(ORIENTATIONS).default('landscape'),
    controls: optionalString,

    // Download URL of the APK, attached to a GitHub release of this repo
    apkUrl: optionalString,
    apkSizeMB: z.number().optional().nullable(),
    minAndroid: optionalString,
    changelog: optionalString,

    links: links.nullish().transform((v) => v ?? links.parse({})),
  }),
});

const devlog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdoc}', base: './src/content/devlog' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    excerpt: z.string().default(''),
    cover: optionalString,
    tags: z.array(z.string()).nullable().default([]).transform((v) => v ?? []),
    game: optionalString, // slug of a related game
    draft: z.boolean().default(false),
  }),
});

export const collections = { games, devlog };
