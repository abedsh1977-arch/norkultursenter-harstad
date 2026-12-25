#!/usr/bin/env node
/**
 * Nor Kultursenter — Safe Cleanup Script for 10 Confirmed Unused Legacy Images (273.7 KB)
 * Run locally with: node scripts/cleanup-unused-images.mjs
 */
import fs from 'node:fs';
import path from 'node:path';

const UNUSED_IMAGES = [
  'images/eid-banner-emerald.webp',
  'images/eid-ornament-3d.webp',
  'images/prayer-bg-eid.webp',
  'images/prayer-bg-emerald.webp',
  'images/prayer-bg-navy.webp',
  'images/prayer-bg-pearl.webp',
  'images/ramadan-lanterns-3d.webp',
  'images/ramadan-site-emerald.webp',
  'images/ramadan-site-navy.webp',
  'images/ramadan-site-pearl.webp'
];

let removed = 0;
let freed = 0;
for (const rel of UNUSED_IMAGES) {
  const full = path.join(process.cwd(), rel);
  if (fs.existsSync(full)) {
    const sz = fs.statSync(full).size;
    fs.unlinkSync(full);
    removed += 1;
    freed += sz;
    console.log(`Removed ${rel} (${(sz / 1024).toFixed(1)} KB)`);
  }
}
console.log(`Done: removed ${removed} unused image(s), freed ${(freed / 1024).toFixed(1)} KB.`);
