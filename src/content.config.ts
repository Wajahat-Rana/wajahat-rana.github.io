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

/** 3D environments, shown as film: a trailer, looping shots and stills. See docs/ENVIRONMENTS.md. */
const environments = defineCollection({
  loader: glob({
    pattern: '*/index.md',
    base: './src/content/environments',
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    lettering: z.enum(['script', 'capitals']), // how the title is set, matching the film
    background: z.string(), // dark page colour, taken from the scene
    accent: z.string(),
    order: z.number().default(100),
    hidden: z.boolean().default(false),
    cover: z.string(), // 16:9, link previews
    stills: z.array(z.string()).refine((s) => s.length === 4 || s.length === 6, 'Use 4 or 6 stills'),
    // Names of files in public/media/environments/<slug>/: <name>.mp4, <name>.webp, and for phones <name>-sm.mp4, <name>-sm.webp
    shots: z.array(z.object({ clip: z.string(), title: z.string(), caption: z.string() })).min(4).max(5),
    trailerLength: z.string(), // "1:11"
    facts: z.array(z.object({ label: z.string(), value: z.string() })),
  }),
});

export const collections = { games, devlog, environments };
