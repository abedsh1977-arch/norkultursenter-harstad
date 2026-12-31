#!/usr/bin/env node
/* ==========================================================================
   NOR KULTURSENTER HARSTAD — FULL-REPO IMAGE & ASSET HYGIENE AUDITOR (v12.77)
   Zero-dependency Node.js CLI scanner for the full GitHub repository:
   1. Detects unreferenced / orphaned image files in images/ (dynamic-pattern aware)
   2. Detects legacy .jpg / .png (> 45 KB) missing responsive WebP variants in MEDIA_MAP
   3. Flags oversized images (> 150 KB) for WebP compression
   Usage:
     node scripts/audit-repo-assets.mjs
     node scripts/audit-repo-assets.mjs --json
   ========================================================================== */
import fs from 'fs';
import path from 'path';

const ROOT = process.cwd();
const IMG_DIR = path.join(ROOT, 'images');
const AS_JSON = process.argv.includes('--json');

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.name === '.git' || ent.name === 'node_modules') continue;
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

const codeFiles = walk(ROOT).filter((p) => /\.(?:html|css|js|mjs|json)$/i.test(p) && !p.includes(path.sep + 'scripts' + path.sep));
const corpus = codeFiles.map((p) => fs.readFileSync(p, 'utf8')).join('\n');

const DYNAMIC_RE = [
  /^callig-(?:ramadan|eid|newyear|17mai|hijri|isra|shaban|mawlid|ashura|nordlys)-[a-z]{2}\.webp$/i,
  /^wordmark-(?:ar|ur|fa|ps|latin)\.webp$/i,
  /^card-(?:ramadan|eid|newyear|17mai|hijri|isra|shaban|mawlid|ashura|nordlys)-/i,
  /^banner-(?:cap|trim)-/i,
  /^orn-(?:17mai|newyear|hijri|isra|shaban|mawlid|adha|ashura|nordlys)-/i,
  /^eid-ornament-\d+\.webp$/i,
  /^ramadan-(?:icon|lantern-gold)-\d+\.webp$/i,
  /^icon-(?:17mai|newyear|hijri|isra|shaban|mawlid|adha|ashura|nordlys|wx|ui|adm)-/i,
  /^moon-phase-\d+\.webp$/i,
  /^apple-touch-icon-\d+\.png$/i
];

let mediaMapKeys = new Set();
const rmPath = path.join(ROOT, 'js', 'responsive-media.js');
if (fs.existsSync(rmPath)) {
  const m = fs.readFileSync(rmPath, 'utf8').match(/const\s+MEDIA_MAP\s*=\s*(\{[\s\S]*?\});/);
  if (m) {
    try { mediaMapKeys = new Set(Object.keys(JSON.parse(m[1]))); } catch {}
  }
}

const imgFiles = walk(IMG_DIR).filter((p) => /\.(?:webp|png|jpe?g|svg|ico)$/i.test(p));
const orphaned = [];
const missingResponsive = [];
const oversized = [];
let totalBytes = 0;

for (const abs of imgFiles) {
  const rel = path.relative(ROOT, abs).replace(/\\/g, '/');
  const base = path.basename(abs);
  const size = fs.statSync(abs).size;
  totalBytes += size;

  const isDynamic = DYNAMIC_RE.some((rx) => rx.test(base));
  const isReferenced = corpus.includes(rel) || corpus.includes(base) || isDynamic;
  if (!isReferenced) orphaned.push({ file: rel, bytes: size });

  if (/^images\/[^/]+\.(?:jpe?g|png)$/i.test(rel) && size > 45 * 1024 && !/^(?:icon-|logo-|apple-touch-icon|watermark-)/i.test(base)) {
    if (!mediaMapKeys.has(rel)) missingResponsive.push({ file: rel, bytes: size });
  }
  if (size > 150 * 1024) oversized.push({ file: rel, bytes: size });
}

orphaned.sort((a, b) => b.bytes - a.bytes);
missingResponsive.sort((a, b) => b.bytes - a.bytes);
oversized.sort((a, b) => b.bytes - a.bytes);

const report = {
  version: '12.77',
  totalImages: imgFiles.length,
  totalMB: Number((totalBytes / (1024 * 1024)).toFixed(2)),
  orphanedCount: orphaned.length,
  orphanedReclaimableKB: Math.round(orphaned.reduce((s, x) => s + x.bytes, 0) / 1024),
  missingResponsiveCount: missingResponsive.length,
  oversizedCount: oversized.length,
  orphaned,
  missingResponsive,
  oversized
};

if (AS_JSON) {
  console.log(JSON.stringify(report, null, 2));
} else {
  console.log(`NKS Repo Asset Audit (v12.77): ${report.totalImages} images (${report.totalMB} MB)`);
  console.log(`  Orphaned / unreferenced : ${report.orphanedCount} (${report.orphanedReclaimableKB} KB reclaimable)`);
  console.log(`  Legacy >45KB non-WebP   : ${report.missingResponsiveCount} (run: node scripts/optimize-legacy-images.mjs)`);
  console.log(`  Oversized >150KB        : ${report.oversizedCount}`);
  if (orphaned.length) {
    console.log('\nTop orphaned candidates:');
    orphaned.slice(0, 20).forEach((x) => console.log(`  - ${x.file} (${(x.bytes / 1024).toFixed(1)} KB)`));
  }
  if (missingResponsive.length) {
    console.log('\nLegacy images missing responsive WebP variants:');
    missingResponsive.slice(0, 20).forEach((x) => console.log(`  - ${x.file} (${(x.bytes / 1024).toFixed(1)} KB)`));
  }
}
