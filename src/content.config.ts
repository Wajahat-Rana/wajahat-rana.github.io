import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Empty strings from the CMS become undefined so `?.` / defaults work naturally. */
const optionalString = z
  .string()
  .optional()
  .nullable()
  .transform((v) => (v && v.trim() !== '' ? v.trim() : undefined));

export const PLATFORMS = ['web', 'android', 'ios', 'windows', 'mac', 'linux'] as const;
export const STATUSES = ['released', 'early-access', 'in-development', 'prototype', 'game-jam'] as const;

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
    tagline: z.string().default(''),
    genres: z.array(z.string()).default([]),
    platforms: z.array(z.enum(PLATFORMS)).default([]),
    status: z.enum(STATUSES).default('released'),
    releaseDate: z.coerce.date().optional().nullable(),
    engine: z.string().default('Unity'),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false), // hidden on the live site (still shown in local dev)
    order: z.number().default(100),
    accent: optionalString, // hex colour used for glows on the game page

    // Images live next to index.md; resolved by src/lib/images.ts
    cover: z.string(),
    poster: optionalString, // portrait 4:5 art for game cards (falls back to cover)
    icon: optionalString, // square app icon (falls back to cover)
    logo: optionalString,
    screenshots: z.array(z.string()).nullable().default([]).transform((v) => v ?? []),

    trailerYouTubeId: optionalString,
    hoverClip: optionalString, // e.g. /m/<slug>/hover.mp4 (uploaded via /admin/files)
    heroVideo: optionalString, // wide muted loop for the home hero slide, e.g. /m/<slug>/reel.mp4

    // WebGL: build uploaded to R2 at games/<slug>/ (index.html at the root)
    webgl: z.boolean().default(false),
    webglOrientation: z.enum(['landscape', 'portrait']).default('landscape'),
    controls: optionalString,

    // Android APK uploaded to R2 at apks/<slug>/<file>.apk
    apkFile: optionalString,
    apkVersion: optionalString,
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
