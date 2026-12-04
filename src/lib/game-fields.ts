/**
 * Allowed values for game fields. A plain module (no Astro imports) so both the
 * content schema and the publish pipeline (scripts/publish) can use it.
 */
export const PLATFORMS = ['web', 'android', 'ios', 'windows', 'mac', 'linux'] as const;
export const STATUSES = ['released', 'early-access', 'in-development', 'prototype', 'game-jam'] as const;
/** 'both': the WebGL build fills any screen shape. */
export const ORIENTATIONS = ['landscape', 'portrait', 'both'] as const;
