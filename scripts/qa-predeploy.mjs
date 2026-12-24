#!/usr/bin/env node
/**
 * Nor Kultursenter Harstad — Automated Pre-Deploy Quality, Syntax, Asset & Security Gate
 * Blocks deployment if ANY JS syntax error, zero-byte file, missing local asset/link (404),
 * forbidden string, mixed-content URL, inline handler, mismatched ?v= tag, or JSON error exists.
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = process.cwd();
const IGNORE_DIRS = new Set(['.git', 'node_modules', '.github', 'backend-templates', 'scripts']);
const TEXT_EXTS = new Set(['.html', '.js', '.css', '.json']);
const errors = [];

function walk(dir) {
  const out = [];
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (IGNORE_DIRS.has(ent.name)) continue;
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}

function checkLocalAsset(ref, sourceRel) {
  if (!ref || ref === './' || ref === '/') return;
  if (/^(?:https?:|mailto:|tel:|data:|blob:|#)/i.test(ref)) return;
  const clean = ref.split('?')[0].split('#')[0].replace(/^\.\//, '');
  if (!clean) return;
  const target = path.join(ROOT, clean);
  if (!fs.existsSync(target)) {
    errors.push(`Broken local asset/link "${ref}" referenced in ${sourceRel}`);
  }
}

const versionFile = path.join(ROOT, 'version.json');
if (!fs.existsSync(versionFile)) {
  errors.push('Missing version.json in repository root');
}
const expectedVer = fs.existsSync(versionFile) ? JSON.parse(fs.readFileSync(versionFile, 'utf8')).version : '';

const files = walk(ROOT);
let jsChecked = 0;
let assetsChecked = 0;

for (const file of files) {
  const ext = path.extname(file).toLowerCase();
  const rel = path.relative(ROOT, file);
  if (fs.statSync(file).size === 0) {
    errors.push(`Zero-byte empty file detected: ${rel}`);
    continue;
  }
  if (!TEXT_EXTS.has(ext)) continue;
  const txt = fs.readFileSync(file, 'utf8');

  // 0. Real Node.js syntax check on EVERY JavaScript file
  if (ext === '.js') {
    try {
      execFileSync(process.execPath, ['--check', file], { stdio: 'pipe' });
      jsChecked += 1;
    } catch (e) {
      const stderr = (e && e.stderr ? e.stderr.toString('utf8') : String(e)).trim();
      errors.push(`JS SyntaxError in ${rel}: ${stderr.split('\n').slice(0, 4).join(' | ')}`);
    }
  }


  // 0B. Compile-test EVERY `new RegExp("...", flags)` literal to catch single-backslash crashes
  if (ext === '.js') {
    const jsUnescape = (s) => s.replace(/\\(.)/g, (_, ch) => {
      const mp = { n: '\n', r: '\r', t: '\t', b: '\b', f: '\f', v: '\v', '0': '\0', '\\': '\\', '"': '"', "'": "'" };
      return Object.prototype.hasOwnProperty.call(mp, ch) ? mp[ch] : ch;
    });
    for (const m of txt.matchAll(/new\s+RegExp\s*\(([^;\n]+)\)/g)) {
      const expr = m[1].trim();
      if (!expr.startsWith('"')) continue;
      const parts = [...expr.matchAll(/"((?:\\.|[^"\\])*)"/g)].map(x => x[1]);
      if (!parts.length) continue;
      const flags = (parts.length >= 2 && /^[gimsuy]+$/.test(parts[parts.length - 1])) ? parts.pop() : '';
      const pat = parts.map(jsUnescape).join('');
      try {
        new RegExp(pat, flags);
      } catch (e) {
        errors.push(`Runtime RegExp SyntaxError in ${rel}: new RegExp(${pat}) -> ${e.message}`);
      }
    }
  }

  // 1. Forbidden legacy building name
  if (/apoteker|أبوتيكر|ابوتيكر/i.test(txt)) {
    errors.push(`Forbidden legacy term "Apotekergården" found in ${rel}`);
  }

  // 2. Internal media@ admin email must never appear publicly
  if (/media@norkultursenter\.no/i.test(txt)) {
    errors.push(`Internal email leaked in ${rel}`);
  }

  // 3. No mixed-content http:// links (allow standard w3.org XML/SVG namespace)
  const httpMatches = txt.match(/http:\/\/[^\s"'<>)]+/g) || [];
  for (const url of httpMatches) {
    if (!url.startsWith('http://www.w3.org/')) {
      errors.push(`Insecure mixed-content URL (${url}) in ${rel}`);
    }
  }

  // 4. Version tag parity
  const vTags = txt.match(/\?v=[0-9]+\.[0-9]+/g) || [];
  for (const vt of vTags) {
    if (expectedVer && vt !== `?v=${expectedVer}`) {
      errors.push(`Stale asset version tag ${vt} (expected ?v=${expectedVer}) in ${rel}`);
    }
  }

  // 5. Strict HTML CSP, zero inline script/handlers, duplicate IDs, and local asset existence
  if (ext === '.html') {
    if (!/Content-Security-Policy/i.test(txt)) {
      errors.push(`Missing Content-Security-Policy meta tag in ${rel}`);
    }
    if (/<script(?![^>]*\bsrc=)[^>]*>/i.test(txt)) {
      errors.push(`Forbidden inline <script> tag detected in ${rel}`);
    }
    if (/\son[a-z]+\s*=/i.test(txt)) {
      errors.push(`Forbidden inline on* event handler detected in ${rel}`);
    }
    const idCounts = {};
    for (const m of txt.matchAll(/\bid="([^"]+)"/g)) {
      idCounts[m[1]] = (idCounts[m[1]] || 0) + 1;
    }
    for (const [id, cnt] of Object.entries(idCounts)) {
      if (cnt > 1) errors.push(`Duplicate DOM id="${id}" (${cnt}x) in ${rel}`);
    }
    for (const m of txt.matchAll(/(?:src|href)="([^"]+)"/g)) {
      assetsChecked += 1;
      checkLocalAsset(m[1], rel);
    }
  }

  // 6. Valid JSON files + manifest.json icon verification
  if (ext === '.json') {
    try {
      const parsed = JSON.parse(txt);
      if (rel === 'manifest.json' && Array.isArray(parsed.icons)) {
        for (const ic of parsed.icons) {
          if (ic && ic.src) {
            assetsChecked += 1;
            checkLocalAsset(ic.src, rel);
          }
        }
      }
    } catch (e) {
      errors.push(`Invalid JSON in ${rel}: ${e.message}`);
    }
  }

  // 7. Verify sw.js CORE_ASSETS exist
  if (rel === 'sw.js') {
    for (const m of txt.matchAll(/"(\.\/[^"]+)"/g)) {
      assetsChecked += 1;
      checkLocalAsset(m[1], rel);
    }
  }
}


// 8. Anti-Misplaced-Files Guard: reject stray JS/CSS/WebP/Rules files uploaded to repo root or images/
const ALLOWED_ROOT_FILES = new Set([
  'CNAME', 'README.md', 'index.html', 'greetings.html', 'manifest.json', 'robots.txt', 'sw.js', 'version.json'
]);
for (const ent of fs.readdirSync(ROOT, { withFileTypes: true })) {
  if (!ent.isFile()) continue;
  const n = ent.name;
  if (n.startsWith('.')) continue;
  if (!ALLOWED_ROOT_FILES.has(n) && (/\.(?:js|css|webp|rules)$/i.test(n) || /^UPDATE-NOTES-/i.test(n))) {
    errors.push(`Misplaced file in repository root "${n}" — move it into js/, css/, images/deals/, or backend-templates/`);
  }
}
const imgDir = path.join(ROOT, 'images');
if (fs.existsSync(imgDir)) {
  for (const ent of fs.readdirSync(imgDir, { withFileTypes: true })) {
    if (ent.isFile() && /^deal-.+\.webp$/i.test(ent.name)) {
      errors.push(`Misplaced deal image "images/${ent.name}" — must be placed inside images/deals/${ent.name}`);
    }
  }
}
const appJsPath = path.join(ROOT, 'js', 'app.js');
if (fs.existsSync(appJsPath)) {
  const appTxt = fs.readFileSync(appJsPath, 'utf8');
  for (const m of appTxt.matchAll(/images\/deals\/[a-z0-9_-]+\.webp/gi)) {
    assetsChecked += 1;
    checkLocalAsset(m[0], 'js/app.js');
  }
}

// 9. Critical Runtime Helper Guard (prevents undefined button handlers like openWhatsAppShare or toast)
const helperChecks = [
  ['js/app.js', /function\s+openWhatsAppShare\s*\(/, 'openWhatsAppShare()'],
  ['js/app.js', /function\s+copyTextResilient\s*\(/, 'copyTextResilient()'],
  ['js/app.js', /function\s+printOrMobilePdf\s*\(/, 'printOrMobilePdf()'],
  ['js/app.js', /function\s+buildPrintLayoutHtml\s*\(/, 'buildPrintLayoutHtml()'],
  ['js/app.js', /function\s+waitForPrintRootImages\s*\(/, 'waitForPrintRootImages()'],
  ['js/app.js', /function\s+escapeCssPrintStr\s*\(/, 'escapeCssPrintStr()'],
  ['js/app.js', /function\s+paginatePrintDocToA4Sheets\s*\(/, 'paginatePrintDocToA4Sheets()'],
  ['js/app.js', /function\s+fitQuranStageToViewport\s*\(/, 'fitQuranStageToViewport()'],
  ['js/app.js', /function\s+stopQuranAudio\s*\(/, 'stopQuranAudio()'],
  ['js/admin-panel.js', /function\s+toast\s*\(/, 'toast()'],
  ['js/admin-mod-governance.js', /function\s+toast\s*\(/, 'toast()']
];
for (const [relFile, rx, label] of helperChecks) {
  const fp = path.join(ROOT, relFile);
  if (fs.existsSync(fp)) {
    const content = fs.readFileSync(fp, 'utf8');
    if (!rx.test(content)) {
      errors.push(`Missing required helper ${label} in ${relFile}`);
    }
  }
}

// 10. 9-Language Parity Guard on NKS_I18N (fa/ps) and ADMIN_I18N
const authPath = path.join(ROOT, 'js', 'auth-admin.js');
if (fs.existsSync(authPath)) {
  const authTxt = fs.readFileSync(authPath, 'utf8');
  const mAdm = authTxt.match(/const\s+ADMIN_I18N\s*=\s*(\{[\s\S]*?\});/);
  if (mAdm) {
    try {
      const admObj = JSON.parse(mAdm[1]);
      const nbCnt = Object.keys(admObj.nb || {}).length;
      for (const lc of ['nb', 'en', 'ar', 'so', 'tr', 'ku', 'ur', 'fa', 'ps']) {
        const cnt = Object.keys(admObj[lc] || {}).length;
        if (cnt !== nbCnt) errors.push(`ADMIN_I18N.${lc} has ${cnt} keys (expected ${nbCnt})`);
      }
    } catch (e) {
      errors.push(`Failed parsing ADMIN_I18N in js/auth-admin.js: ${e.message}`);
    }
  }
}

// 10B. 9-Language Full Parity Guard directly in js/translations.js (nb..ps >= 181 keys each + NKS_PRIVACY_HTML + NKS_WISDOM_ITEMS)
const trPath = path.join(ROOT, 'js', 'translations.js');
if (fs.existsSync(trPath)) {
  const trTxt = fs.readFileSync(trPath, 'utf8');
  const mI18n = trTxt.match(/window\.NKS_I18N\s*=\s*(\{[\s\S]*?\n\});/);
  if (!mI18n) {
    errors.push('Missing window.NKS_I18N object in js/translations.js');
  } else {
    try {
      const iObj = JSON.parse(mI18n[1]);
      const nbCnt = Object.keys(iObj.nb || {}).length;
      for (const lc of ['nb', 'en', 'ar', 'so', 'tr', 'ku', 'ur', 'fa', 'ps']) {
        const cnt = Object.keys(iObj[lc] || {}).length;
        if (cnt !== nbCnt || cnt < 181) {
          errors.push(`NKS_I18N.${lc} in js/translations.js has ${cnt} keys (expected ${nbCnt})`);
        }
      }
    } catch (e) {
      errors.push(`Failed parsing NKS_I18N in js/translations.js: ${e.message}`);
    }
  }
}

// 11. Pre-Load Fallback Lint for Lazy Encyclopedia Modules in js/app.js
const appPath = path.join(ROOT, 'js', 'app.js');
if (fs.existsSync(appPath)) {
  const appTxt = fs.readFileSync(appPath, 'utf8');
  const mFb = appTxt.match(/const\s+ENC_MOD_FALLBACK_9\s*=\s*(\{.*?\});/);
  if (!mFb) {
    errors.push('Missing ENC_MOD_FALLBACK_9 dictionary in js/app.js (required for lazy module 9-lang labels)');
  } else {
    try {
      const fbObj = JSON.parse(mFb[1]);
      const nbKeys = Object.keys(fbObj.nb || {});
      for (const lc of ['nb', 'en', 'ar', 'so', 'tr', 'ku', 'ur', 'fa', 'ps']) {
        const lcObj = fbObj[lc] || {};
        for (const k of nbKeys) {
          if (!lcObj[k] || !String(lcObj[k]).trim()) {
            errors.push(`ENC_MOD_FALLBACK_9.${lc}.${k} is missing or empty`);
          }
        }
      }
    } catch (e) {
      errors.push(`Invalid JSON in ENC_MOD_FALLBACK_9: ${e.message}`);
    }
  }
  if (!appTxt.includes('..._encFb9') || !appTxt.includes('..._shFb9')) {
    errors.push('Lazy Encyclopedia UI renderers must merge ENC_MOD_FALLBACK_9 to prevent English fallback leaks');
  }
}

if (errors.length) {
  console.error('❌ Pre-deploy QA FAILED:\n - ' + errors.join('\n - '));
  process.exit(1);
}
console.log(`✅ Pre-deploy QA PASSED (${files.length} files, ${jsChecked} JS syntax-checked, ${assetsChecked} local assets verified, version ?v=${expectedVer}).`);
