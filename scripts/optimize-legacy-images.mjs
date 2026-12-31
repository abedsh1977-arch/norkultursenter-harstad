#!/usr/bin/env node
/* ==========================================================================
   NOR KULTURSENTER — LEGACY RESPONSIVE WEBP OPTIMIZER (v12.60)
   Generates 480w & 960w WebP variants in images/responsive/ for legacy
   images/*.jpg and images/*.png (> 45 KB) and synchronizes MEDIA_MAP in
   js/responsive-media.js automatically.

   Usage (one-time or after adding new photos):
     npm install --no-save sharp
     node scripts/optimize-legacy-images.mjs
   ========================================================================== */
import fs from 'fs';
import path from 'path';

const ROOT = process.cwd();
const IMG_DIR = path.join(ROOT, 'images');
const OUT_DIR = path.join(IMG_DIR, 'responsive');
const MEDIA_JS = path.join(ROOT, 'js', 'responsive-media.js');
const MIN_BYTES = 45 * 1024;
const WIDTHS = [480, 960];

async function main() {
  let sharp;
  try {
    const mod = await import('sharp');
    sharp = mod.default || mod;
  } catch {
    console.error('Missing optional dependency "sharp". Run: npm install --no-save sharp');
    process.exit(1);
  }

  if (!fs.existsSync(IMG_DIR)) {
    console.error('images/ directory not found in current working directory.');
    process.exit(1);
  }
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const mediaSrc = fs.readFileSync(MEDIA_JS, 'utf8');
  const mapMatch = mediaSrc.match(/const\s+MEDIA_MAP\s*=\s*(\{[\s\S]*?\});/);
  if (!mapMatch) {
    console.error('Could not locate MEDIA_MAP in js/responsive-media.js');
    process.exit(1);
  }
  const mediaMap = JSON.parse(mapMatch[1]);

  const candidates = fs.readdirSync(IMG_DIR)
    .filter((fn) => /\.(?:jpe?g|png)$/i.test(fn))
    .filter((fn) => !/^(?:icon-|apple-touch-icon|logo-)/i.test(fn))
    .sort();

  let generated = 0;
  let savedBytes = 0;

  for (const fn of candidates) {
    const abs = path.join(IMG_DIR, fn);
    const stat = fs.statSync(abs);
    if (!stat.isFile() || stat.size < MIN_BYTES) continue;

    const key = `images/${fn}`;
    const stem = fn.replace(/\.[^.]+$/, '');
    const meta = await sharp(abs).metadata();
    if (!meta.width || !meta.height) continue;

    const variants = [];
    for (const targetW of WIDTHS) {
      const effW = Math.min(targetW, meta.width);
      const outName = `${stem}-${effW}w.webp`;
      const outAbs = path.join(OUT_DIR, outName);
      if (!fs.existsSync(outAbs)) {
        await sharp(abs)
          .resize({ width: effW, withoutEnlargement: true })
          .webp({ quality: 80, effort: 6 })
          .toFile(outAbs);
        generated++;
        const outSz = fs.statSync(outAbs).size;
        savedBytes += Math.max(0, stat.size - outSz);
      }
      if (!variants.some(([w]) => w === effW)) {
        variants.push([effW, `images/responsive/${outName}`]);
      }
    }
    variants.sort((a, b) => a[0] - b[0]);
    mediaMap[key] = { w: meta.width, h: meta.height, v: variants };
  }

  const updatedJs = mediaSrc.replace(
    /const\s+MEDIA_MAP\s*=\s*\{[\s\S]*?\};/,
    `const MEDIA_MAP = ${JSON.stringify(mediaMap)};`
  );
  fs.writeFileSync(MEDIA_JS, updatedJs, 'utf8');
  console.log(`✅ Responsive WebP optimization complete: ${generated} new variants generated (~${Math.round(savedBytes / 1024)} KB saved vs originals), MEDIA_MAP synced (${Object.keys(mediaMap).length} entries).`);
}

main().catch((err) => {
  console.error('❌ Optimization failed:', err);
  process.exit(1);
});
