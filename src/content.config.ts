import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { ORIENTATIONS, PLATFORMS, STATUSES } from './lib/game-fields';

/** Empty strings from the CMS become undefined so `?.` / defaults work naturally. */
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

    // Images live next to index.md; sizes and counts follow docs/ASSET_STANDARD.md
    icon: z.string(), // square
    cover: z.string(), // 16:9
    poster: z.string(), // 2:3, game cards and home hero
    logo: optionalString, // transparent title logo, replaces the text title on the game page
    screenshots: z.array(z.string()).nullable().default([]).transform((v) => v ?? []),

    trailerYouTubeId: optionalString,
    hoverClip: optionalString, // R2 media path, e.g. <slug>/hover.mp4 (uploaded via /admin/files)

    // WebGL: build in R2 at games/<webglBuild>/ (index.html at its root). The publish pipeline sets
    // webglBuild to "<slug>/<version>" so each release has its own folder; manual uploads use "<slug>".
    webgl: z.boolean().default(false),
    webglBuild: optionalString,
    webglOrientation: z.enum(ORIENTATIONS).default('landscape'),
    controls: optionalString,

    // Android APK uploaded to R2 at apks/<slug>/<file>.apk
    apkFile: optionalString,
    apkVersion: optionalString,
    apkSizeMB: z.number().optional().nullable(),
    minAndroid: optionalString,
    changelog: optionalString,

    links: links.nullish().transform((v) => v ?? links.parse({})),
    // Set by the publish pipeline. The ID owns the slug: it survives renames and transfers; the name is informational.
    sourceRepo: optionalString,
    sourceRepoId: z.number().int().optional().nullable(),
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
