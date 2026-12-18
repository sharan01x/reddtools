#!/usr/bin/env node
/**
 * Build-time guard for the wallpaper collection.
 * Runs before `astro build` (npm `prebuild` hook) and fails the build when any
 * slug in src/data/wallpapers.ts lacks its full-size JPG or 640px WebP thumb.
 *
 * Usage: node scripts/wallpaper-assets-check.mjs
 */
import { readFileSync, existsSync } from 'node:fs';

const src = readFileSync(new URL('../src/data/wallpapers.ts', import.meta.url), 'utf8');
const slugs = [...src.matchAll(/^\s*slug:\s*['"]([^'"]+)['"]/gm)].map((m) => m[1]);

if (slugs.length === 0) {
  console.error('wallpaper-assets-check: no slugs found in src/data/wallpapers.ts — regex is stale');
  process.exit(1);
}

const missing = [];
for (const slug of slugs) {
  for (const rel of [`public/wallpapers/${slug}.jpg`, `public/wallpapers/thumbs/${slug}.webp`]) {
    if (!existsSync(new URL(`../${rel}`, import.meta.url))) missing.push(rel);
  }
}

if (missing.length) {
  for (const rel of missing) console.error(`wallpaper-assets-check: missing ${rel}`);
  console.error(`wallpaper-assets-check: ${missing.length} file(s) missing for ${slugs.length} wallpapers`);
  process.exit(1);
}
console.log(`wallpaper-assets-check: OK — ${slugs.length} wallpapers have JPG + thumb`);
