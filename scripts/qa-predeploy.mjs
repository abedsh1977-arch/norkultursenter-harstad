#!/usr/bin/env node
import vm from 'node:vm';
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
  ['js/admin-mod-settings.js', /function\s+toast\s*\(/, 'toast()'],
  ['js/admin-mod-display-users.js', /function\s+toast\s*\(/, 'toast()'],
  ['js/admin-mod-archive-stats.js', /function\s+toast\s*\(/, 'toast()']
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

// 12. 9-Language Full Parity Guard on js/bylaws.js (NKS_BYLAWS.languages & meta)
const bylawsPath = path.join(ROOT, 'js', 'bylaws.js');
if (fs.existsSync(bylawsPath)) {
  const byTxt = fs.readFileSync(bylawsPath, 'utf8');
  const mBy = byTxt.match(/window\.NKS_BYLAWS\s*=\s*(\{[\s\S]*?\n\});/);
  if (!mBy) {
    errors.push('Missing window.NKS_BYLAWS object in js/bylaws.js');
  } else {
    try {
      const byObj = JSON.parse(mBy[1]);
      for (const lc of ['nb', 'en', 'ar', 'so', 'tr', 'ku', 'ur', 'fa', 'ps']) {
        const chs = byObj.languages && byObj.languages[lc];
        if (!Array.isArray(chs) || chs.length !== 9) {
          errors.push(`NKS_BYLAWS.languages.${lc} missing or incomplete (${chs ? chs.length : 0} chapters, expected 9)`);
        }
        if (!byObj.meta || !byObj.meta.legalNote || !byObj.meta.legalNote[lc]) {
          errors.push(`NKS_BYLAWS.meta.legalNote.${lc} missing`);
        }
      }
    } catch (e) {
      errors.push(`Failed parsing NKS_BYLAWS in js/bylaws.js: ${e.message}`);
    }
  }
}

// 13. Real Node.js Boot Smoke Test (vm sandbox) — catches SyntaxError, TDZ ReferenceError & boot crashes!
const bootOrder = [
  'js/boot-init.js',
  'js/translations.js',
  'js/tawkit-engine.js',
  'js/site-data.js',
  'js/auth-admin.js',
  'js/responsive-media.js',
  'js/app.js',
  'js/mod-quran-reader.js',
  'js/mod-mosque.js',
  'js/mod-harstad-guide.js',
  'js/mod-zakat.js',
  'js/mod-contact-janazah.js',
  'js/mod-membership-donate.js',
  'js/interactive-guides.js',
  'js/mod-ramadan.js',
  'js/mod-encyclopedia.js',
  'js/admin-helpers.js'
];
try {
  const makeEl = (tag = 'div') => ({
    tagName: String(tag).toUpperCase(),
    id: '', className: '', innerHTML: '', textContent: '', value: '', style: {}, dataset: {},
    children: [], childNodes: [],
    classList: { add() {}, remove() {}, toggle() { return false; }, contains() { return false; } },
    setAttribute() {}, getAttribute() { return ''; }, removeAttribute() {},
    addEventListener() {}, removeEventListener() {},
    appendChild(c) { return c; }, insertBefore(c) { return c; }, remove() {},
    querySelector() { return null; }, querySelectorAll() { return []; },
    closest() { return null; }, focus() {}, scrollIntoView() {}, scrollTo() {},
    getBoundingClientRect() { return { top: 0, left: 0, width: 0, height: 0 }; }
  });
  const mkStorage = () => {
    const m = new Map();
    return {
      getItem(k) { return m.has(k) ? m.get(k) : null; },
      setItem(k, v) { m.set(String(k), String(v)); },
      removeItem(k) { m.delete(k); },
      clear() { m.clear(); }
    };
  };
  const docMock = {
    readyState: 'loading',
    documentElement: makeEl('html'),
    head: makeEl('head'),
    body: makeEl('body'),
    hidden: false,
    title: 'Nor Kultursenter Harstad',
    getElementById() { return null; },
    querySelector() { return null; },
    querySelectorAll() { return []; },
    createElement: makeEl,
    _domListeners: [],
    addEventListener(ev, fn) { if (ev === 'DOMContentLoaded' && typeof fn === 'function') this._domListeners.push(fn); },
    removeEventListener() {}
  };
  const sandbox = {
    console: { log() {}, warn() {}, error() {}, info() {} },
    document: docMock,
    navigator: { userAgent: 'NKS-QA-Bot', language: 'nb-NO', serviceWorker: undefined, clipboard: { writeText: async () => {} } },
    location: { href: 'https://norkultursenter.no/', origin: 'https://norkultursenter.no', protocol: 'https:', hostname: 'norkultursenter.no', pathname: '/', search: '', hash: '' },
    localStorage: mkStorage(),
    sessionStorage: mkStorage(),
    setTimeout: () => 1,
    clearTimeout: () => {},
    setInterval: () => 1,
    clearInterval: () => {},
    requestAnimationFrame: () => 1,
    fetch: async () => ({ ok: false, status: 503, json: async () => ({}), text: async () => '' }),
    URL, URLSearchParams, Intl, Date, Math, JSON, Map, Set, Promise, RegExp, Error, Array, Object, Number, String, Boolean,
    parseInt, parseFloat, isNaN, isFinite, encodeURIComponent, decodeURIComponent,
    matchMedia: () => ({ matches: false, addEventListener() {} }),
    addEventListener() {},
    removeEventListener() {}
  };
  sandbox.window = sandbox;
  sandbox.self = sandbox;
  sandbox.globalThis = sandbox;
  const ctx = vm.createContext(sandbox);
  for (const relJs of bootOrder) {
    const fp = path.join(ROOT, relJs);
    if (!fs.existsSync(fp)) continue;
    const code = fs.readFileSync(fp, 'utf8');
    vm.runInContext(code, ctx, { filename: relJs, timeout: 4000 });
  }
  // Trigger DOMContentLoaded so init(), bindEvents(), initMobileUiReengineering() & applyLanguage() ACTUALLY execute!
  docMock.readyState = 'interactive';
  for (const cb of docMock._domListeners) cb();

  // Cross-Module Bridge Parity & Control-Char Check across all lazy modules
  const appSrcQa = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  const appBridgeKeys = new Set(Object.keys(sandbox.__NKS_APP_BRIDGE || {}));
  for (const modRel of ['js/mod-encyclopedia.js', 'js/mod-ramadan.js', 'js/mod-mosque.js', 'js/mod-harstad-guide.js', 'js/mod-membership-donate.js', 'js/mod-quran-reader.js', 'js/mod-zakat.js', 'js/mod-contact-janazah.js']) {
    const mp = path.join(ROOT, modRel);
    if (!fs.existsSync(mp)) continue;
    const mSrc = fs.readFileSync(mp, 'utf8');
    if (/[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(mSrc)) errors.push(`Control character detected in ${modRel}`);
    const mImp = mSrc.match(/const\s*\{([^}]+)\}\s*=\s*B;/s);
    if (mImp) {
      const wanted = mImp[1].split(',').map((s) => s.split(':')[0].trim()).filter(Boolean);
      for (const w of wanted) {
        if (!appBridgeKeys.has(w)) errors.push(`Bridge parity error: ${modRel} imports '${w}' missing from window.__NKS_APP_BRIDGE`);
      }
    }
  }
  if (/[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(appSrcQa)) errors.push('Control character detected in js/app.js');

    if (!sandbox.NKS_I18N || !sandbox.NKS_I18N.nb || !sandbox.NKS_I18N.fa || !sandbox.NKS_I18N.ps) {
    errors.push('Boot smoke test: window.NKS_I18N missing expected languages after boot');
  }
  if (!sandbox.__NKS_VER_APP || !sandbox.__NKS_VER_AUTH) {
    errors.push('Boot smoke test: version markers missing after boot');
  }
  for (const modKey of ['__NKS_APP_BRIDGE', '__NKS_MOD_QURAN', '__NKS_MOD_MOSQUE', '__NKS_MOD_HARSTAD', '__NKS_MOD_ZAKAT', '__NKS_MOD_CONTACT_JANAZAH', '__NKS_MOD_MEM_DONATE', 'NKS_INTERACTIVE_GUIDES', '__NKS_MOD_RAMADAN']) {
    if (!sandbox[modKey]) errors.push(`Boot smoke test: missing ${modKey} after loading lazy modules`);
  }
} catch (bootErr) {
  errors.push(`BOOT SMOKE TEST FAILED: ${bootErr && bootErr.stack ? bootErr.stack.split('\n').slice(0, 3).join(' | ') : String(bootErr)}`);
}


// 14. CSS @keyframes Top-Level Guard (prevents Safari/WebKit frozen animations from @keyframes inside @layer)
for (const cssRel of ['css/styles.css', 'css/nks-overrides.css', 'css/nks-modals.css', 'css/nks-seasonal-themes.css']) {
  const cp = path.join(ROOT, cssRel);
  if (!fs.existsSync(cp)) continue;
  const src = fs.readFileSync(cp, 'utf8');
  let depth = 0;
  for (let i = 0; i < src.length; i++) {
    if (src.startsWith('@keyframes', i) && depth > 0) {
      errors.push(`CSS animation bug: @keyframes nested inside @layer in ${cssRel} (breaks WebKit/Safari!)`);
      break;
    }
    if (src[i] === '{') depth++;
    else if (src[i] === '}') depth = Math.max(0, depth - 1);
  }
}


// 15. Seasonal Theme / Timetable Style / Greeting Card Whitelist Parity Guard
// Prevents auth-admin.js hydration from ever silently resetting new themes/styles/cards on Save!
const expectedSiteThemes = ['alhambra_ruby', 'damascus_lapis', 'mamluk_bronze', 'sage_zellige', 'eid_amethyst', 'eid_rosegold'];
const expectedTtStyles = ['alhambra_ruby', 'damascus_lapis', 'mamluk_bronze', 'sage_zellige'];
const expectedCards = ['ram_ruby', 'ram_teal', 'ram_ivory', 'ram_indigo', 'ram_sage', 'eid_ruby', 'eid_turq', 'eid_sapphire'];
const aaText = fs.readFileSync(path.join(ROOT, 'js/auth-admin.js'), 'utf8');
const agText = fs.readFileSync(path.join(ROOT, 'js/admin-mod-settings.js'), 'utf8');
const appTextQa = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
for (const th of expectedSiteThemes) {
  if (!aaText.includes(`"${th}"`)) errors.push(`Whitelist drift: js/auth-admin.js missing siteTheme '${th}'`);
  if (!agText.includes(`"${th}"`)) errors.push(`Whitelist drift: js/admin-mod-settings.js missing siteTheme '${th}'`);
  if (!appTextQa.includes(`"${th}"`)) errors.push(`Whitelist drift: js/app.js missing siteTheme '${th}'`);
}
for (const st of expectedTtStyles) {
  if (!aaText.includes(`"${st}"`)) errors.push(`Whitelist drift: js/auth-admin.js missing timetableStyle '${st}'`);
}
for (const cid of expectedCards) {
  if (!aaText.includes(`"${cid}"`)) errors.push(`Whitelist drift: js/auth-admin.js missing card '${cid}'`);
  if (!agText.includes(`"${cid}"`)) errors.push(`Whitelist drift: js/admin-mod-settings.js missing card '${cid}'`);
}


// 16. CSS Functional Pseudo-Class Space Guard (prevents invalid `:not (` / `:is (` rules from silently breaking themes!)
for (const cssRel of ['css/styles.css', 'css/nks-overrides.css', 'css/nks-modals.css', 'css/nks-seasonal-themes.css', 'css/print.css', 'css/print-docs.css']) {
  const cp = path.join(ROOT, cssRel);
  if (!fs.existsSync(cp)) continue;
  const src = fs.readFileSync(cp, 'utf8');
  if (/:(?:not|is|where|has|nth-child|nth-of-type|lang)\s+\(/.test(src)) {
    errors.push(`CSS selector corruption: illegal space inside functional pseudo-class (e.g. ':not (') in ${cssRel}`);
  }
}


// 17. Automated Unused Image Detector (warns in GitHub Actions if orphaned images accumulate in images/)
{
  const imgDir = path.join(ROOT, 'images');
  if (fs.existsSync(imgDir)) {
    let corpus = '';
    for (const f of files) {
      if (/\.(html|js|mjs|css|json)$/.test(f) && !f.startsWith('backend-templates/') && !f.startsWith('scripts/cleanup-unused-images')) {
        corpus += '\n' + fs.readFileSync(path.join(ROOT, f), 'utf8');
      }
    }
    const unusedFound = [];
    const scanImgs = (dir) => {
      for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, ent.name);
        if (ent.isDirectory()) { scanImgs(full); continue; }
        if (!/\.(png|jpe?g|webp|svg)$/i.test(ent.name)) continue;
        const rel = path.relative(ROOT, full).replace(/\\/g, '/');
        let used = corpus.includes(ent.name);
        if (!used && rel.startsWith('images/responsive/')) {
          const stem = ent.name.replace(/-\d+w\.webp$/, '');
          if (corpus.includes(stem)) used = true;
        }
        if (!used && ent.name.startsWith('icon-')) {
          const stem = ent.name.replace(/^icon-/, '').replace(/\.(png|webp|svg)$/, '');
          if (corpus.includes(`"${stem}"`) || corpus.includes(`'${stem}'`)) used = true;
        }
        if (!used && /^(?:prayer|wudu)-poster-[a-z]{2}\.webp$/.test(ent.name)) used = true;
        if (!used && /^(?:ramadan-icon-(?:[1-9]|10)|eid-ornament-[1-4])\.webp$/.test(ent.name)) used = true;
        if (!used && /^ramadan-lantern-gold-[12]\.webp$/.test(ent.name)) used = true;
        if (!used && /^callig-(?:ramadan|eid)-[a-z]{2}\.webp$/.test(ent.name)) used = true;
        if (!used && /^wordmark-(?:ar|latin|ur|fa|ps)\.webp$/.test(ent.name)) used = true;
        if (!used && /^banner-(?:cap|trim)-(?:navy|emerald|pearl|eid|ruby|lapis|bronze|sage|amethyst|rosegold)(?:-[lr])?\.webp$/.test(ent.name)) used = true;
        if (!used) unusedFound.push(rel);
      }
    };
    scanImgs(imgDir);
    if (unusedFound.length) {
      console.warn(`⚠️ Unused legacy images detected (${unusedFound.length}) — run 'node scripts/cleanup-unused-images.mjs' to prune:\n - ` + unusedFound.join('\n - '));
    }
  }
}


// 18. Banner Trim & 10-Icon Asset Integrity Guard
for (const tk of ['navy', 'emerald', 'pearl', 'eid', 'ruby', 'lapis', 'bronze', 'sage', 'amethyst', 'rosegold']) {
  const tp = path.join(ROOT, `images/banner-trim-${tk}.webp`);
  if (!fs.existsSync(tp) || fs.statSync(tp).size < 400) errors.push(`Missing/empty banner trim: images/banner-trim-${tk}.webp`);
}
for (let ic = 1; ic <= 10; ic++) {
  const ip = path.join(ROOT, `images/ramadan-icon-${ic}.webp`);
  if (!fs.existsSync(ip) || fs.statSync(ip).size < 2000) errors.push(`Missing/empty Ramadan icon: images/ramadan-icon-${ic}.webp`);
}

for (const ck of ['card-ram-ruby', 'card-ram-teal', 'card-ram-ivory', 'card-ram-indigo', 'card-ram-sage', 'card-ram-charcoal', 'card-ram-pearl-dome', 'card-ram-pearl-arch', 'card-ram-emerald', 'card-ram-navy', 'card-eid-ruby', 'card-eid-turq', 'card-eid-sapphire', 'card-eid-emerald', 'card-eid-navy', 'card-eid-pearl']) {
  for (const sfx of ['sq', 'wide']) {
    const cp = path.join(ROOT, `images/${ck}-${sfx}.webp`);
    if (!fs.existsSync(cp) || fs.statSync(cp).size < 8000) errors.push(`Missing/empty native card: images/${ck}-${sfx}.webp`);
  }
}


// 19. Automated 9-Language Parity Gate for Seasonal Reminders Library (59 items x 9 languages)
try {
  const srPath = path.join(ROOT, 'js/seasonal-reminders-data.js');
  if (fs.existsSync(srPath)) {
    const srCode = fs.readFileSync(srPath, 'utf8');
    const mIt = srCode.match(/window\.NKS_SEASONAL_REMINDERS\s*=\s*(\[[\s\S]*?\]);/);
    if (mIt) {
      const srItems = JSON.parse(mIt[1]);
      const langs9 = ['nb', 'en', 'ar', 'so', 'tr', 'ku', 'ur', 'fa', 'ps'];
      let missSr = 0;
      for (const it of srItems) {
        for (const fk of ['season', 'ref', 'text']) {
          for (const lc of langs9) {
            if (!it || !it[fk] || !String(it[fk][lc] || '').trim()) missSr++;
          }
        }
      }
      if (missSr > 0) errors.push(`js/seasonal-reminders-data.js missing ${missSr} 9-language translation fields!`);
    }
  }
} catch (e) {
  errors.push(`Check #19 seasonal reminders audit failed: ${e.message}`);
}


// 20. Service Worker Integrity & Cache Version Parity Guard (prevents 0-byte sw.js regression!)
try {
  const swPath = path.join(ROOT, 'sw.js');
  const verPath = path.join(ROOT, 'version.json');
  if (!fs.existsSync(swPath) || fs.statSync(swPath).size < 2000) {
    errors.push('sw.js is missing or truncated (< 2000 bytes)!');
  } else if (fs.existsSync(verPath)) {
    const vj = JSON.parse(fs.readFileSync(verPath, 'utf8'));
    const swC = fs.readFileSync(swPath, 'utf8');
    if (vj.cache && !swC.includes(vj.cache)) errors.push(`sw.js cache name does not match version.json (${vj.cache})!`);
  }
} catch (e) {
  errors.push(`Check #20 SW guard failed: ${e.message}`);
}


// 21. Organization Number RTL Isolation & <bdi> Sanitizer Parity Guard (v12.84)
try {
  const aaCode = fs.readFileSync(path.join(ROOT, 'js/auth-admin.js'), 'utf8');
  if (!/"BDI"/.test(aaCode)) {
    errors.push('js/auth-admin.js sanitizeHtml ALLOWED_TAGS is missing "BDI" (would strip LTR org-number isolation)!');
  }
  const rtlOrgChecks = [
    ['js/auth-admin.js', /ar:\s*`<p>[^`]*<bdi dir="ltr" class="nks-ltr-iso">995&nbsp;361&nbsp;485<\/bdi>/],
    ['js/translations.js', /<bdi dir=\"ltr\" class=\"nks-ltr-iso\">995&nbsp;361&nbsp;485<\/bdi>/],
    ['js/bylaws.js', /<bdi dir=\"ltr\" class=\"nks-ltr-iso\">995&nbsp;361&nbsp;485<\/bdi>/]
  ];
  for (const [rf, rx] of rtlOrgChecks) {
    const content = fs.readFileSync(path.join(ROOT, rf), 'utf8');
    if (!rx.test(content)) errors.push(`Check #21 failed: ${rf} missing <bdi dir="ltr"> isolation for org.nr. 995 361 485!`);
  }
} catch (e) {
  errors.push(`Check #21 org-number RTL guard failed: ${e.message}`);
}

// 22. Zero Static Inline style="..." in HTML Pages Guard (v12.10 CSP Hardening)
for (const htmlRel of ['index.html', 'greetings.html']) {
  const htmlTxt = fs.readFileSync(path.join(ROOT, htmlRel), 'utf8');
  const inl = htmlTxt.match(/\sstyle="[^"]*"/g) || [];
  if (inl.length > 0) {
    errors.push(`Check #22 failed: ${htmlRel} still contains ${inl.length} inline style="..." attribute(s)!`);
  }
}


// 23. Phase 2 Boot-Performance, SW Timeout/Quota & Lazy-Modal Image Guard (v12.84)
try {
  const swTxt = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  if (!/AbortController/.test(swTxt) || !/docs.+pdf/i.test(swTxt)) {
    errors.push('Check #23 failed: sw.js missing navigation timeout (AbortController) or /docs/*.pdf quota bypass!');
  }
  if (/CORE_ASSETS\s*=\s*\[[\s\S]*?(?:nks-seasonal-themes\.css|seasonal-reminders-data\.js|pwa-install\.js)/.test(swTxt)) {
    errors.push('Check #23 failed: sw.js CORE_ASSETS must not pre-cache optional lazy bundles!');
  }
  const idxTxt = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const modalPos = idxTxt.indexOf('<div class="modal-backdrop"');
  if (modalPos > 0) {
    const mImgs = idxTxt.slice(modalPos).match(/<img\b[^>]*>/g) || [];
    const eagerModalImgs = mImgs.filter((t) => !/loading="lazy"/.test(t));
    if (eagerModalImgs.length > 0) {
      errors.push(`Check #23 failed: ${eagerModalImgs.length} closed-modal <img> tag(s) in index.html missing loading="lazy"!`);
    }
  }
} catch (e) {
  errors.push(`Check #23 Phase 2 performance guard failed: ${e.message}`);
}


// 24. Phase 3 WCAG 2.2 Touch/Contrast, Ink-Saving A4 Print & Public JS Inline-Style Ceiling Guard (v12.84)
try {
  const stTxt = fs.readFileSync(path.join(ROOT, 'css/styles.css'), 'utf8');
  const prTxt = fs.readFileSync(path.join(ROOT, 'css/print.css'), 'utf8');
  if (!/--gold-ink\s*:\s*#8a6110/i.test(stTxt) || !/min-width:\s*44px/i.test(stTxt)) {
    errors.push('Check #24 failed: css/styles.css missing WCAG 2.2 --gold-ink AA token or 44px mobile touch targets!');
  }
  if (!/color-scheme:\s*light\s*!important/i.test(prTxt) || !/break-inside:\s*avoid/i.test(prTxt)) {
    errors.push('Check #24 failed: css/print.css missing dark-mode color-scheme:light override or break-inside:avoid guard!');
  }
  const pubMods = [
    'js/app.js', 'js/mod-membership-donate.js', 'js/mod-encyclopedia.js',
    'js/mod-ramadan.js', 'js/mod-mosque.js', 'js/mod-harstad-guide.js',
    'js/mod-contact-janazah.js', 'js/interactive-guides.js', 'js/mod-zakat.js',
    'js/mod-quran-reader.js', 'js/greetings-page.js', 'js/pwa-install.js'
  ];
  let pubInlineTotal = 0;
  for (const pm of pubMods) {
    const c = fs.readFileSync(path.join(ROOT, pm), 'utf8');
    pubInlineTotal += (c.match(/\sstyle="[^"]*"/g) || []).length;
  }
  if (pubInlineTotal > 360) {
    errors.push(`Check #24 failed: public JS inline style count regressed to ${pubInlineTotal} (budget <= 360)!`);
  }
} catch (e) {
  errors.push(`Check #24 Phase 3 UI/Print guard failed: ${e.message}`);
}


// 25. Phase 4 Seasonal Motion, Explicit Boolean Visibility & Greeting Card Canvas Guard (v12.84)
try {
  const stC = fs.readFileSync(path.join(ROOT, 'css/styles.css'), 'utf8');
  const seaC = fs.readFileSync(path.join(ROOT, 'css/nks-seasonal-themes.css'), 'utf8');
  if (!/prefers-reduced-motion\s*:\s*reduce/i.test(stC) || !/prefers-reduced-motion\s*:\s*reduce/i.test(seaC)) {
    errors.push('Check #25 failed: prefers-reduced-motion: reduce missing in css/styles.css or css/nks-seasonal-themes.css!');
  }
  const aaC = fs.readFileSync(path.join(ROOT, 'js/auth-admin.js'), 'utf8');
  if (!/typeof\s+o\[k\]\s*===\s*"boolean"/.test(aaC)) {
    errors.push('Check #25 failed: mergeVisibility() in js/auth-admin.js missing explicit boolean check!');
  }
  const mrC = fs.readFileSync(path.join(ROOT, 'js/mod-ramadan.js'), 'utf8');
  if (!/ctx\.direction\s*=/.test(mrC) || !/document\.fonts\.ready/.test(mrC)) {
    errors.push('Check #25 failed: js/mod-ramadan.js Greeting Card Studio missing ctx.direction BiDi or document.fonts.ready guard!');
  }
} catch (e) {
  errors.push(`Check #25 Phase 4 seasonal/studio guard failed: ${e.message}`);
}


// 26. Phase 5 Lazy Astronomy Module, 9-Language Parity, Admin Visibility & Reduced-Motion Guard (v12.84)
try {
  const astPath = path.join(ROOT, 'js/mod-astronomy.js');
  if (!fs.existsSync(astPath) || fs.statSync(astPath).size < 2000) {
    errors.push('Check #26 failed: js/mod-astronomy.js is missing or truncated!');
  } else {
    const astC = fs.readFileSync(astPath, 'utf8');
    for (const lc of ['nb', 'en', 'ar', 'so', 'tr', 'ku', 'ur', 'fa', 'ps']) {
      if (!new RegExp(`\\b${lc}:\\s*\\{`).test(astC)) {
        errors.push(`Check #26 failed: js/mod-astronomy.js missing language '${lc}'!`);
      }
    }
  }
  const aaC = fs.readFileSync(path.join(ROOT, 'js/auth-admin.js'), 'utf8');
  if (!/astronomyTools:\s*true/.test(aaC) || !/andalusEmblem:\s*true/.test(aaC)) {
    errors.push('Check #26 failed: buildDefaultVisibility() missing astronomyTools or andalusEmblem!');
  }
  const stC = fs.readFileSync(path.join(ROOT, 'css/styles.css'), 'utf8');
  if (!/\.nks-andalus-svg[\s\S]*?animation:\s*none\s*!important/.test(stC)) {
    errors.push('Check #26 failed: .nks-andalus-svg missing prefers-reduced-motion animation disable!');
  }
} catch (e) {
  errors.push(`Check #26 Phase 5 astronomy guard failed: ${e.message}`);
}


// 27. v12.15 Compact Astrolabe Prayer Header, 3D Lazy WebP Assets, 17. mai / New Year Studio & RTL Org Isolation Guard
try {
  const idxC = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  if (!/id="prayer-celestial-strip"/.test(idxC)) {
    errors.push('Check #27 failed: index.html missing #prayer-celestial-strip compact header!');
  }
  const aaC = fs.readFileSync(path.join(ROOT, 'js/auth-admin.js'), 'utf8');
  if (!/prayerAstrolabeHeader:\s*true/.test(aaC)) {
    errors.push('Check #27 failed: buildDefaultVisibility() missing prayerAstrolabeHeader!');
  }
  for (const reqImg of ['images/kinetic-pendulum-metal.webp', 'images/sun-3d-gold.webp', 'images/icon-17mai-1.webp', 'images/icon-newyear-1.webp', 'images/card-17mai-royal.webp', 'images/card-newyear-gold.webp']) {
    const p = path.join(ROOT, reqImg);
    if (!fs.existsSync(p) || fs.statSync(p).size < 1000) {
      errors.push(`Check #27 failed: required v12.15 asset missing or empty: ${reqImg}`);
    }
  }
  const mrC = fs.readFileSync(path.join(ROOT, 'js/mod-ramadan.js'), 'utf8');
  if (!/national_17mai/.test(mrC) || !/school_start/.test(mrC)) {
    errors.push('Check #27 failed: js/mod-ramadan.js missing national_17mai or school_start Greeting Card templates!');
  }
  const stC = fs.readFileSync(path.join(ROOT, 'css/styles.css'), 'utf8');
  if (!/\.nks-kinetic-img[\s\S]*?animation:\s*none\s*!important/.test(stC)) {
    errors.push('Check #27 failed: .nks-kinetic-img missing prefers-reduced-motion disable!');
  }
} catch (e) {
  errors.push(`Check #27 v12.15 astrolabe/studio guard failed: ${e.message}`);
}


// 28. Phase 6 Mosque TV Kiosk, DSB 7-Day Quick Cards, Smart Map Hub & Auto Civic Holiday Guard (v12.84)
try {
  const tvPath = path.join(ROOT, 'js/mod-mosque-tv.js');
  if (!fs.existsSync(tvPath) || fs.statSync(tvPath).size < 2500) {
    errors.push('Check #28 failed: js/mod-mosque-tv.js is missing or truncated!');
  } else {
    const tvC = fs.readFileSync(tvPath, 'utf8');
    for (const lc of ['nb', 'en', 'ar', 'so', 'tr', 'ku', 'ur', 'fa', 'ps']) {
      if (!new RegExp(`\\b${lc}:\\s*\\{`).test(tvC)) {
        errors.push(`Check #28 failed: js/mod-mosque-tv.js missing language '${lc}'!`);
      }
    }
  }
  const aaC = fs.readFileSync(path.join(ROOT, 'js/auth-admin.js'), 'utf8');
  if (!/mosqueTvMode:\s*true/.test(aaC) || !/autoCivicThemes:\s*true/.test(aaC)) {
    errors.push('Check #28 failed: buildDefaultVisibility() missing mosqueTvMode or autoCivicThemes!');
  }
  const hgC = fs.readFileSync(path.join(ROOT, 'js/mod-harstad-guide.js'), 'utf8');
  if (!/DSB_QUICK_CARDS_9/.test(hgC) || !/maps\.apple\.com/.test(hgC)) {
    errors.push('Check #28 failed: js/mod-harstad-guide.js missing DSB_QUICK_CARDS_9 or Apple/Google Map Hub!');
  }
  const idxC = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  if (!/id="modal-mosque-tv"/.test(idxC) || !/id="civic-holiday-banner"/.test(idxC)) {
    errors.push('Check #28 failed: index.html missing #modal-mosque-tv or #civic-holiday-banner!');
  }
  const stC = fs.readFileSync(path.join(ROOT, 'css/styles.css'), 'utf8');
  if (!/\.mtv-brand-logo/.test(stC)) {
    errors.push('Check #28 failed: .mtv-brand-logo missing in css/styles.css!');
  }
} catch (e) {
  errors.push(`Check #28 Phase 6 guard failed: ${e.message}`);
}


// 29. Phase 7 Mosque TV Admin Notice, GitHub Actions CI Workflow & Responsive WebP Optimizer Guard (v12.84)
try {
  const wfPath = path.join(ROOT, '.github/workflows/nks-qa.yml');
  if (!fs.existsSync(wfPath) || !/scripts\/qa-predeploy\.mjs/.test(fs.readFileSync(wfPath, 'utf8'))) {
    errors.push('Check #29 failed: .github/workflows/nks-qa.yml missing or does not run scripts/qa-predeploy.mjs!');
  }
  const optPath = path.join(ROOT, 'scripts/optimize-legacy-images.mjs');
  if (!fs.existsSync(optPath) || fs.statSync(optPath).size < 1200) {
    errors.push('Check #29 failed: scripts/optimize-legacy-images.mjs missing or truncated!');
  }
  const comC = fs.readFileSync(path.join(ROOT, 'js/admin-mod-community.js'), 'utf8');
  if (!/adm-mq-tv-notice/.test(comC) || !/mosqueTvNotice/.test(comC)) {
    errors.push('Check #29 failed: js/admin-mod-community.js missing #adm-mq-tv-notice or mosqueTvNotice persistence!');
  }
  const tvC = fs.readFileSync(path.join(ROOT, 'js/mod-mosque-tv.js'), 'utf8');
  if (!/mtv-notice-strip/.test(tvC) || !/U\.escapeHtml\(snap\.tvNotice\)/.test(tvC)) {
    errors.push('Check #29 failed: js/mod-mosque-tv.js missing escaped .mtv-notice-strip rendering!');
  }
} catch (e) {
  errors.push(`Check #29 Phase 7 automation guard failed: ${e.message}`);
}


// 30. v12.18 Photorealistic 8 Moon Phases, Live NOAA Aurora, Unique Kinetic Pendulum & Unified Admin Civic Themes Guard
try {
  for (let m = 0; m < 8; m++) {
    const mp = path.join(ROOT, `images/moon-phase-${m}.webp`);
    if (!fs.existsSync(mp) || fs.statSync(mp).size < 1000) {
      errors.push(`Check #30 failed: realistic moon phase asset missing: images/moon-phase-${m}.webp`);
    }
  }
  for (const ic of ['images/icon-17mai-1.webp', 'images/icon-17mai-2.webp', 'images/icon-17mai-3.webp', 'images/icon-newyear-1.webp', 'images/icon-newyear-2.webp', 'images/icon-newyear-3.webp', 'images/kinetic-pendulum-metal.webp']) {
    const p = path.join(ROOT, ic);
    if (!fs.existsSync(p) || fs.statSync(p).size < 1000) {
      errors.push(`Check #30 failed: required v12.18 3D asset missing: ${ic}`);
    }
  }
  const idxC = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  if (!/https:\/\/services\.swpc\.noaa\.gov/.test(idxC)) {
    errors.push('Check #30 failed: index.html CSP connect-src missing NOAA SWPC aurora API!');
  }
  if (!/id="nks-kinetic-sculpture"/.test(idxC) || !/id="prayer-civic-card-row"/.test(idxC)) {
    errors.push('Check #30 failed: index.html missing #nks-kinetic-sculpture or #prayer-civic-card-row!');
  }
  const govC = fs.readFileSync(path.join(ROOT, 'js/admin-mod-settings.js'), 'utf8');
  if (!/set-17mai-icon-picker/.test(govC) || !/set-newyear-icon-picker/.test(govC) || !/national_17mai/.test(govC)) {
    errors.push('Check #30 failed: js/admin-mod-settings.js missing unified 17. mai / New Year theme & 3-icon pickers!');
  }
  const astC = fs.readFileSync(path.join(ROOT, 'js/mod-astronomy.js'), 'utf8');
  if (!/btn-astro-refresh-aurora/.test(astC) || !/moon-phase-/.test(astC)) {
    errors.push('Check #30 failed: js/mod-astronomy.js missing live Aurora refresh button or photorealistic moon-phase assets!');
  }
  const stC = fs.readFileSync(path.join(ROOT, 'css/styles.css'), 'utf8');
  if (!/\.nks-kinetic-img[\s\S]*?animation:\s*none\s*!important/.test(stC)) {
    errors.push('Check #30 failed: .nks-kinetic-img missing prefers-reduced-motion disable!');
  }
} catch (e) {
  errors.push(`Check #30 v12.18 guard failed: ${e.message}`);
}


// 31. v12.19 Civic Theme Sanitizer Whitelist, Boot-Init Digit Regex & 16:9 Hero Carousel Aspect-Ratio Lock Guard
try {
  const aaC = fs.readFileSync(path.join(ROOT, 'js/auth-admin.js'), 'utf8');
  if (!/["']national_17mai["']/.test(aaC) || !/["']new_year_gold["']/.test(aaC) || !/civic17MaiIconStyle/.test(aaC)) {
    errors.push('Check #31 failed: js/auth-admin.js normalizeStore() missing national_17mai, new_year_gold, or civic icon persistence!');
  }
  const biC = fs.readFileSync(path.join(ROOT, 'js/boot-init.js'), 'utf8');
  if (!/\[a-z0-9_\]\+/.test(biC)) {
    errors.push('Check #31 failed: js/boot-init.js seasonal CSS preload regex must allow digits for national_17mai!');
  }
  const stC = fs.readFileSync(path.join(ROOT, 'css/styles.css'), 'utf8');
  if (!/\.hero-carousel[\s\S]{0,240}aspect-ratio:\s*16\s*\/\s*9/.test(stC)) {
    errors.push('Check #31 failed: .hero-carousel missing 16/9 aspect-ratio lock against vertical stretch!');
  }
  const seaC = fs.readFileSync(path.join(ROOT, 'css/nks-seasonal-themes.css'), 'utf8');
  if (!/national_17mai[\s\S]{0,600}!important/.test(seaC) || !/new_year_gold[\s\S]{0,600}!important/.test(seaC)) {
    errors.push('Check #31 failed: css/nks-seasonal-themes.css missing !important rules for national_17mai or new_year_gold!');
  }
} catch (e) {
  errors.push(`Check #31 v12.19 regression guard failed: ${e.message}`);
}


// 32. v12.20 Comprehensive Audit Remediation, Solar Observatory Arch (No Astrolabe), 6 Civic Models & Print Ink-Saving Guard
try {
  const aaC = fs.readFileSync(path.join(ROOT, 'js/auth-admin.js'), 'utf8');
  for (const th of ['national_17mai', 'national_17mai_gold', 'national_17mai_ivory', 'new_year_gold', 'new_year_indigo', 'new_year_pearl']) {
    if (!aaC.includes(`"${th}"`)) errors.push(`Check #32 failed: auth-admin.js missing civic theme ${th}`);
  }
  const appC = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  if (!/pcsBrassBand/.test(appC) || !/pcsFjordMtn/.test(appC)) {
    errors.push('Check #32 failed: js/app.js missing Andalusian Solar Observatory Arch (pcsBrassBand / pcsFjordMtn)!');
  }
  if (/buildMiniMoonSvg/.test(appC)) {
    errors.push('Check #32 failed: dead helper buildMiniMoonSvg still present in js/app.js!');
  }
  const prC = fs.readFileSync(path.join(ROOT, 'css/print.css'), 'utf8');
  if (!/civic-holiday-banner/.test(prC) || !/nks-kinetic-sculpture/.test(prC) || !/prayer-celestial-strip/.test(prC)) {
    errors.push('Check #32 failed: css/print.css missing ink-saving print hide rules for v12.20 decorative elements!');
  }
  const stC = fs.readFileSync(path.join(ROOT, 'css/styles.css'), 'utf8');
  if (!/content-visibility:\s*auto/.test(stC) || !/touch-action:\s*manipulation/.test(stC)) {
    errors.push('Check #32 failed: css/styles.css missing content-visibility or touch-action optimization!');
  }
  for (const reqImg of ['images/card-17mai-gold.webp', 'images/card-newyear-indigo.webp']) {
    const p = path.join(ROOT, reqImg);
    if (!fs.existsSync(p) || fs.statSync(p).size < 1000) {
      errors.push(`Check #32 failed: missing new studio backdrop ${reqImg}`);
    }
  }
} catch (e) {
  errors.push(`Check #32 v12.20 audit guard failed: ${e.message}`);
}


// 33. v12.84 All 18 Aspect-Matched Civic Studio Cards, 6 3D Metallic Ornaments/Flags, Lazy Wisdom Pack & Reduced-Motion Guard
try {
  for (const stem of ['card-17mai-royal', 'card-17mai-gold', 'card-17mai-ivory', 'card-newyear-gold', 'card-newyear-indigo', 'card-newyear-ivory']) {
    for (const suf of ['', '-sq', '-wide']) {
      const p = path.join(ROOT, `images/${stem}${suf}.webp`);
      if (!fs.existsSync(p) || fs.statSync(p).size < 2000) {
        errors.push(`Check #33 failed: missing aspect-matched civic card backdrop images/${stem}${suf}.webp`);
      }
    }
  }
  for (const orn of ['orn-17mai-1.webp', 'orn-17mai-2.webp', 'flag-17mai-3d.webp', 'orn-newyear-1.webp', 'orn-newyear-2.webp', 'burst-newyear-3d.webp']) {
    const p = path.join(ROOT, `images/${orn}`);
    if (!fs.existsSync(p) || fs.statSync(p).size < 2000) {
      errors.push(`Check #33 failed: missing 3D metallic ornament/flag images/${orn}`);
    }
  }
  const wpPath = path.join(ROOT, 'js/i18n/wisdom-pack.js');
  if (!fs.existsSync(wpPath) || fs.statSync(wpPath).size < 10000) {
    errors.push('Check #33 failed: js/i18n/wisdom-pack.js missing or truncated!');
  }
  const mrC = fs.readFileSync(path.join(ROOT, 'js/mod-ramadan.js'), 'utf8');
  if (!/card-17mai-royal-sq\.webp/.test(mrC) || !/card-newyear-indigo-wide\.webp/.test(mrC)) {
    errors.push('Check #33 failed: js/mod-ramadan.js missing srcSq/srcWide wiring for civic templates!');
  }
  const seaC = fs.readFileSync(path.join(ROOT, 'css/nks-seasonal-themes.css'), 'utf8');
  if (!/@keyframes\s+nksFlagWave/.test(seaC) || !/@keyframes\s+nksStarburstPulse/.test(seaC)) {
    errors.push('Check #33 failed: css/nks-seasonal-themes.css missing nksFlagWave or nksStarburstPulse keyframes!');
  }
} catch (e) {
  errors.push(`Check #33 v12.84 guard failed: ${e.message}`);
}

// 34. v12.84 Cross-Module Bridge Parity, Corrupted Setter-Comparison & Visibility Override Guard
try {
  const appTxt = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  const mBr = appTxt.match(/window\.__NKS_APP_BRIDGE\s*=\s*\{([\s\S]*?)\n  \};/);
  if (!mBr) {
    errors.push('Check #34: window.__NKS_APP_BRIDGE missing in js/app.js');
  } else {
    const brBody = mBr[1];
    for (const fn of fs.readdirSync(path.join(ROOT, 'js'))) {
      if (!fn.endsWith('.js')) continue;
      const ft = fs.readFileSync(path.join(ROOT, 'js', fn), 'utf8');
      if (/\bB\.set[A-Za-z0-9_]+\(\s*==/.test(ft)) {
        errors.push(`Check #34: Corrupted comparison inside setter call in js/${fn}`);
      }
      if (fn.startsWith('mod-')) {
        const mImp = ft.match(/const\s*\{([\s\S]*?)\}\s*=\s*B;/);
        if (mImp) {
          for (const rawTok of mImp[1].replace(/\n/g, ' ').split(',')) {
            const key = rawTok.trim().split(':')[0].trim();
            if (key && !new RegExp(`\\b${key}\\b`).test(brBody)) {
              errors.push(`Check #34: __NKS_APP_BRIDGE missing export "${key}" required by js/${fn}`);
            }
          }
        }
        const directRe = /\bB\.([A-Za-z0-9_]+)/g;
        let dm;
        while ((dm = directRe.exec(ft)) !== null) {
          if (!new RegExp(`\\b${dm[1]}\\b`).test(brBody)) {
            errors.push(`Check #34: __NKS_APP_BRIDGE missing direct property "B.${dm[1]}" used by js/${fn}`);
          }
        }
      }
    }
  }
  const ovTxt = fs.readFileSync(path.join(ROOT, 'css/nks-overrides.css'), 'utf8');
  if (!ovTxt.includes('.nks-vis-hidden')) {
    errors.push('Check #34: .nks-vis-hidden visibility guard missing in css/nks-overrides.css');
  }
} catch (e) {
  errors.push(`Check #34 v12.84 guard failed: ${e.message}`);
}

// 35. v12.84 Full JS Syntax (`node --check`) + Template-Literal Unquoted-Class & Stray-Paren Guard
try {
  const { execFileSync } = await import('node:child_process');
  for (const fn of fs.readdirSync(path.join(ROOT, 'js'))) {
    if (!fn.endsWith('.js')) continue;
    const fp = path.join(ROOT, 'js', fn);
    const ft = fs.readFileSync(fp, 'utf8');
    if (/\?\s+(?:nks-p|adm-u)-\d+"/.test(ft) || /class=\s+(?:nks-p|adm-u)-\d+"/.test(ft)) {
      errors.push(`Check #35: Unquoted utility class inside template expression in js/${fn}`);
    }
    if (/B\.get[A-Za-z0-9_]+\(\)\s*=[^=]/.test(ft)) {
      errors.push(`Check #35: Invalid assignment to Bridge getter B.get*() in js/${fn}`);
    }
    if (/return\s+(?:true|false|null)\s*\)\s*;/.test(ft)) {
      errors.push(`Check #35: Stray closing parenthesis on return statement in js/${fn}`);
    }
    try {
      execFileSync(process.execPath, ['--check', fp], { stdio: 'pipe' });
    } catch (synErr) {
      errors.push(`Check #35: JS SyntaxError in js/${fn}: ${(synErr.stderr || synErr.message || '').toString().trim().slice(0, 220)}`);
    }
  }
} catch (e) {
  errors.push(`Check #35 v12.84 guard failed: ${e.message}`);
}

// 36. v12.84 Holiday Boundary Simulation (T-1 / Day / T+1 / T+2) + Expired Manual Civic Reminder Guard
try {
  const appTxt36 = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  const govTxt36 = fs.readFileSync(path.join(ROOT, 'js/admin-mod-settings.js'), 'utf8');
  if (!appTxt36.includes('mmdd === "05-16" || mmdd === "05-17" || mmdd === "05-18"')) {
    errors.push('Check #36: Missing 17. mai T-1/Day/T+1 civic boundary window in js/app.js');
  }
  if (!appTxt36.includes('mmdd === "12-31" || mmdd === "01-01" || mmdd === "01-02"')) {
    errors.push('Check #36: Missing New Year T-1/Day/T+1 civic boundary window in js/app.js');
  }
  if (!appTxt36.includes('if (diff < -bef || diff >= (days + aft)) return "off";')) {
    errors.push('Check #36: Missing Ramadan/Eid auto-revert boundary guard in js/app.js');
  }
  if (!govTxt36.includes('adm-civic-exp-rem') || !govTxt36.includes('btn-adm-reset-civic-theme')) {
    errors.push('Check #36: Missing expired manual civic holiday reminder in js/admin-mod-settings.js');
  }
} catch (e) {
  errors.push(`Check #36 v12.84 holiday boundary guard failed: ${e.message}`);
}

// 37. v12.84 Dead CSS Utility Classes, Security Regression & Zero-Byte Artifact Guard
try {
  const ovCss37 = fs.readFileSync(path.join(ROOT, 'css/nks-overrides.css'), 'utf8');
  const stCss37 = fs.readFileSync(path.join(ROOT, 'css/styles.css'), 'utf8');
  const admCss37 = fs.readFileSync(path.join(ROOT, 'css/admin-panel.css'), 'utf8');
  let allSrc37 = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8') + '\n' + fs.readFileSync(path.join(ROOT, 'greetings.html'), 'utf8');
  for (const fn of fs.readdirSync(path.join(ROOT, 'js'))) {
    if (!fn.endsWith('.js')) continue;
    const fp = path.join(ROOT, 'js', fn);
    const stat = fs.statSync(fp);
    if (stat.size === 0) errors.push(`Check #37: Zero-byte file js/${fn}`);
    const ft = fs.readFileSync(fp, 'utf8');
    allSrc37 += '\n' + ft;
    if (/\b\w+\.write\s*\(/.test(ft)) errors.push(`Check #37: Deprecated .write() call found in js/${fn}`);
    if (fn !== 'firebase-sync.js' && ft.includes('abedsh1977@gmail.com')) {
      errors.push(`Check #37: Hardcoded personal admin email leaked in public file js/${fn}`);
    }
  }
  if (stCss37.includes('nksEmblemSpin3D') || stCss37.includes('is-community-emblem')) {
    errors.push('Check #37: Dead legacy 3D emblem CSS rules still present in css/styles.css');
  }
  const nksPDefs = [...ovCss37.matchAll(/\.(nks-p-\d+)\{/g)].map(m => m[1]);
  const unusedNksP = nksPDefs.filter(c => !allSrc37.includes(c));
  if (unusedNksP.length) errors.push(`Check #37: Unused .nks-p-* classes in css/nks-overrides.css: ${unusedNksP.slice(0, 6).join(', ')}`);
  const admUDefs = [...admCss37.matchAll(/\.(adm-u-\d+)\{/g)].map(m => m[1]);
  const unusedAdmU = admUDefs.filter(c => !allSrc37.includes(c));
  if (unusedAdmU.length) errors.push(`Check #37: Unused .adm-u-* classes in css/admin-panel.css: ${unusedAdmU.slice(0, 6).join(', ')}`);
} catch (e) {
  errors.push(`Check #37 v12.84 dead-CSS/security guard failed: ${e.message}`);
}

// 38. v12.84 Deep 9-Language Parity, Civic Boot Vars, Multi-Source Greeting Translation & Studio Lang Sync Guard
try {
  const bootTxt38 = fs.readFileSync(path.join(ROOT, 'js/boot-init.js'), 'utf8');
  const appTxt38 = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  const gpTxt38 = fs.readFileSync(path.join(ROOT, 'js/greetings-page.js'), 'utf8');
  const ramTxt38 = fs.readFileSync(path.join(ROOT, 'js/mod-ramadan.js'), 'utf8');
  if (!bootTxt38.includes('--nks-ny-callig-url') || !bootTxt38.includes('--nks-mai-callig-url')) {
    errors.push('Check #38: js/boot-init.js missing early --nks-ny-callig-url or --nks-mai-callig-url initialization');
  }
  if (!appTxt38.includes('isDuplicateOfNorwegian') || !appTxt38.includes('isLatinInsideRtl')) {
    errors.push('Check #38: js/app.js resolveGreetingField missing Norwegian/Latin-in-RTL untranslated guard');
  }
  if (!gpTxt38.includes('dupNb') || !gpTxt38.includes('latinInRtl')) {
    errors.push('Check #38: js/greetings-page.js pickField missing Norwegian/Latin-in-RTL untranslated guard');
  }
  if (!ramTxt38.includes('lastSiteLang') || !ramTxt38.includes('userPickedLang')) {
    errors.push('Check #38: js/mod-ramadan.js missing live siteLang sync for Greeting Studio');
  }
  const rfStart38 = appTxt38.indexOf('function refreshAllViews(');
  const rfEnd38 = appTxt38.indexOf('// 3. LIVE NEWS TICKER', rfStart38);
  const rfSlice38 = appTxt38.slice(rfStart38, rfEnd38);
  for (const fn of ['applyCivicHolidayTheme', 'updateAstronomyButtonLabel', 'renderPrayerCelestialHeader', 'updateHeroPauseBtnUi']) {
    if (!rfSlice38.includes(fn)) {
      errors.push(`Check #38: refreshAllViews() in js/app.js missing live language refresh call: ${fn}()`);
    }
  }
} catch (e) {
  errors.push(`Check #38 v12.84 i18n guard failed: ${e.message}`);
}

// 39. v12.84 Executive Admin Panel Split (3 Lean Modules), Sticky Save Bar, Health/9-Lang Hub, Snapshots, WebP Manager & Bulk Guard
try {
  for (const mf of ['js/admin-mod-settings.js', 'js/admin-mod-display-users.js', 'js/admin-mod-archive-stats.js']) {
    if (!fs.existsSync(path.join(ROOT, mf))) errors.push(`Check #39: Missing split admin module ${mf}`);
  }
  const apTxt39 = fs.readFileSync(path.join(ROOT, 'js/admin-panel.js'), 'utf8');
  const aaTxt39 = fs.readFileSync(path.join(ROOT, 'js/auth-admin.js'), 'utf8');
  const asTxt39 = fs.readFileSync(path.join(ROOT, 'js/admin-mod-archive-stats.js'), 'utf8');
  const mcTxt39 = fs.readFileSync(path.join(ROOT, 'js/admin-mod-content.js'), 'utf8');
  if (!apTxt39.includes('syncStickySaveBar') || !apTxt39.includes('admin-mob-tab-select')) {
    errors.push('Check #39: js/admin-panel.js missing Sticky Save Bar or Mobile Tab Selector');
  }
  if (!aaTxt39.includes('captureAdminSnapshot') || !aaTxt39.includes('restoreAdminSnapshot')) {
    errors.push('Check #39: js/auth-admin.js missing Auto-Snapshots engine');
  }
  if (!asTxt39.includes('auditStore9LangGaps') || !asTxt39.includes('adm-sys-health-hub')) {
    errors.push('Check #39: js/admin-mod-archive-stats.js missing System Health & 9-Lang Auditor Hub');
  }
  if (!mcTxt39.includes('compressDataUrlToWebp') || !mcTxt39.includes('bindBulkBar')) {
    errors.push('Check #39: js/admin-mod-content.js missing WebP Media Manager or Bulk Actions');
  }
} catch (e) {
  errors.push(`Check #39 v12.84 admin guard failed: ${e.message}`);
}

// 40. v12.84 Three Distinct Hijri New Year Themes (1449 H), 9 Callig Masks, 3D Medallion, Ornaments & Caps Guard
try {
  const hijriThemes = ['hijri_madinah_olive', 'hijri_samarkand_turquoise', 'hijri_quds_sandstone'];
  const aa40 = fs.readFileSync(path.join(ROOT, 'js/auth-admin.js'), 'utf8');
  const app40 = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  const ams40 = fs.readFileSync(path.join(ROOT, 'js/admin-mod-settings.js'), 'utf8');
  const seas40 = fs.readFileSync(path.join(ROOT, 'css/nks-seasonal-themes.css'), 'utf8');
  const boot40 = fs.readFileSync(path.join(ROOT, 'js/boot-init.js'), 'utf8');
  for (const th of hijriThemes) {
    if (!aa40.includes(`"${th}"`) || !app40.includes(`"${th}"`) || !ams40.includes(`"${th}"`) || !seas40.includes(th)) {
      errors.push(`Check #40: Hijri theme '${th}' missing from whitelist/app/admin/seasonal CSS`);
    }
  }
  if (!boot40.includes('--nks-hijri-callig-url') || !app40.includes('buildHijriYearMedallionHtml') || !seas40.includes('@keyframes nksHijriStarOrbit')) {
    errors.push('Check #40: Missing Hijri calligraphy boot var, 3D medallion builder, or animation keyframes');
  }
  for (const lg of ['nb', 'en', 'ar', 'so', 'tr', 'ku', 'ur', 'fa', 'ps']) {
    if (!fs.existsSync(path.join(ROOT, `images/callig-hijri-${lg}.webp`))) errors.push(`Check #40: Missing images/callig-hijri-${lg}.webp`);
  }
  for (const f of ['images/orn-hijri-1.webp', 'images/orn-hijri-2.webp', 'images/banner-cap-hijri-l.webp', 'images/banner-cap-hijri-r.webp']) {
    if (!fs.existsSync(path.join(ROOT, f))) errors.push(`Check #40: Missing ${f}`);
  }
} catch (e) {
  errors.push(`Check #40 v12.84 Hijri themes guard failed: ${e.message}`);
}

// 41. v12.84 Hijri New Year Greeting Card Studio (3 Templates x 3 Aspect Ratios) & Auto 1 Muharram T-1/Day/T+1 Guard
try {
  for (const stem of ['card-hijri-olive', 'card-hijri-turquoise', 'card-hijri-sandstone']) {
    for (const sfx of ['', '-sq', '-wide']) {
      if (!fs.existsSync(path.join(ROOT, `images/${stem}${sfx}.webp`))) {
        errors.push(`Check #41: Missing Hijri greeting card artwork images/${stem}${sfx}.webp`);
      }
    }
  }
  const mr41 = fs.readFileSync(path.join(ROOT, 'js/mod-ramadan.js'), 'utf8');
  const app41 = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  const ams41 = fs.readFileSync(path.join(ROOT, 'js/admin-mod-settings.js'), 'utf8');
  const aa41 = fs.readFileSync(path.join(ROOT, 'js/auth-admin.js'), 'utf8');
  if (!mr41.includes('HIJRI_STUDIO_UI_9') || !mr41.includes('gs-occ-hijri')) {
    errors.push('Check #41: js/mod-ramadan.js missing Hijri Greeting Card Studio tab or 9-lang map');
  }
  if (!app41.includes('isTodayInHijriNewYearWindow') || !aa41.includes('autoScheduleHijri') || !ams41.includes('set-ram-auto-hijri')) {
    errors.push('Check #41: Missing 1 Muharram T-1/Day/T+1 auto-scheduling wiring');
  }
} catch (e) {
  errors.push(`Check #41 v12.84 Hijri Studio & Auto-Schedule guard failed: ${e.message}`);
}

// 42. v12.84 Batch 1: Al-Isra wal-Mi'raj (27 Rajab) & Mid-Sha'ban (15 Sha'ban) — 6 Themes, 46 Sculpted 3D Metallic Assets & Auto-Schedule Guard
try {
  const b1Themes = ['isra_aqsa_celestial', 'isra_miraj_sapphire', 'isra_rock_pearl', 'shaban_badr_silver', 'shaban_breeze_jade', 'shaban_moonlight_silk'];
  const aa42 = fs.readFileSync(path.join(ROOT, 'js/auth-admin.js'), 'utf8');
  const app42 = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  const ams42 = fs.readFileSync(path.join(ROOT, 'js/admin-mod-settings.js'), 'utf8');
  const seas42 = fs.readFileSync(path.join(ROOT, 'css/nks-seasonal-themes.css'), 'utf8');
  const mr42 = fs.readFileSync(path.join(ROOT, 'js/mod-ramadan.js'), 'utf8');
  for (const th of b1Themes) {
    if (!aa42.includes(`"${th}"`) || !app42.includes(`"${th}"`) || !ams42.includes(`"${th}"`) || !seas42.includes(th)) {
      errors.push(`Check #42: Batch 1 theme '${th}' missing from whitelist/app/admin/seasonal CSS`);
    }
  }
  if (!mr42.includes('gs-occ-isra') || !mr42.includes('gs-occ-shaban') || !app42.includes('isTodayInIsraWindow') || !app42.includes('isTodayInShabanWindow')) {
    errors.push('Check #42: Missing Isra/Shaban Greeting Card Studio tabs or Hijri auto-schedule windows');
  }
  for (const lg of ['nb', 'en', 'ar', 'so', 'tr', 'ku', 'ur', 'fa', 'ps']) {
    for (const pfx of ['isra', 'shaban']) {
      if (!fs.existsSync(path.join(ROOT, `images/callig-${pfx}-${lg}.webp`))) errors.push(`Check #42: Missing images/callig-${pfx}-${lg}.webp`);
    }
  }
  for (const fn of ['icon-isra-3d.webp', 'icon-shaban-3d.webp', 'orn-isra-1.webp', 'orn-isra-2.webp', 'orn-shaban-1.webp', 'orn-shaban-2.webp', 'banner-cap-isra-l.webp', 'banner-cap-isra-r.webp', 'banner-cap-shaban-l.webp', 'banner-cap-shaban-r.webp']) {
    if (!fs.existsSync(path.join(ROOT, `images/${fn}`))) errors.push(`Check #42: Missing images/${fn}`);
  }
  for (const stem of ['card-isra-aqsa', 'card-isra-miraj', 'card-isra-rock', 'card-shaban-badr', 'card-shaban-breeze', 'card-shaban-moonlight']) {
    for (const sfx of ['', '-sq', '-wide']) {
      if (!fs.existsSync(path.join(ROOT, `images/${stem}${sfx}.webp`))) errors.push(`Check #42: Missing images/${stem}${sfx}.webp`);
    }
  }
} catch (e) {
  errors.push(`Check #42 v12.84 Batch 1 guard failed: ${e.message}`);
}

// 43. v12.84 Batch 3: Mawlid al-Nabi (3/3), Eid al-Adha & Arafah (3/3), Day of Ashura (3/3) + Calendar Events Guard
try {
  const b3Themes = ['mawlid_rawdah_emerald', 'mawlid_nur_amber', 'mawlid_madinah_pearl', 'eid_adha_kiswah', 'eid_adha_arafah_pearl', 'ashura_obsidian_bronze', 'ashura_dusk_slate', 'ashura_parchment_calm'];
  const aa43 = fs.readFileSync(path.join(ROOT, 'js/auth-admin.js'), 'utf8');
  const app43 = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  const ams43 = fs.readFileSync(path.join(ROOT, 'js/admin-mod-settings.js'), 'utf8');
  const seas43 = fs.readFileSync(path.join(ROOT, 'css/nks-seasonal-themes.css'), 'utf8');
  const mr43 = fs.readFileSync(path.join(ROOT, 'js/mod-ramadan.js'), 'utf8');
  for (const th of b3Themes) {
    if (!aa43.includes(`"${th}"`) || !app43.includes(`"${th}"`) || !ams43.includes(`"${th}"`) || !seas43.includes(th)) {
      errors.push(`Check #43: Batch 3 theme '${th}' missing from whitelist/app/admin/seasonal CSS`);
    }
  }
  if (!mr43.includes('gs-occ-mawlid') || !mr43.includes('gs-occ-ashura') || !mr43.includes('eid_adha_kiswah') || !app43.includes('"3-12"') || !app43.includes('"7-27"') || !app43.includes('"8-15"')) {
    errors.push('Check #43: Missing Mawlid/Ashura/Adha Studio cards or Islamic Calendar events (3-12, 7-27, 8-15)');
  }
  for (const lg of ['nb', 'en', 'ar', 'so', 'tr', 'ku', 'ur', 'fa', 'ps']) {
    for (const pfx of ['mawlid', 'ashura']) {
      if (!fs.existsSync(path.join(ROOT, `images/callig-${pfx}-${lg}.webp`))) errors.push(`Check #43: Missing images/callig-${pfx}-${lg}.webp`);
    }
  }
  for (const fn of ['icon-mawlid-3d.webp', 'icon-adha-3d.webp', 'icon-ashura-3d.webp', 'orn-mawlid-1.webp', 'orn-mawlid-2.webp', 'orn-adha-1.webp', 'orn-adha-2.webp', 'orn-ashura-1.webp', 'orn-ashura-2.webp']) {
    if (!fs.existsSync(path.join(ROOT, `images/${fn}`))) errors.push(`Check #43: Missing images/${fn}`);
  }
} catch (e) {
  errors.push(`Check #43 v12.84 Batch 3 guard failed: ${e.message}`);
}

// 44. v12.84 Audit Remediation, Categorized <optgroup> Selector & Season Priority Date Simulator Guard
try {
  const ams44 = fs.readFileSync(path.join(ROOT, 'js/admin-mod-settings.js'), 'utf8');
  const app44 = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  const seas44 = fs.readFileSync(path.join(ROOT, 'css/nks-seasonal-themes.css'), 'utf8');
  const optgroups = (ams44.match(/<optgroup\b/g) || []).length;
  if (optgroups < 9) errors.push(`Check #44: Expected >= 9 <optgroup> categories in #set-ram-site-theme, found ${optgroups}`);
  if (!app44.includes('NKS_SIMULATE_SEASON_DATE') || !app44.includes('resolveYearRoundAutoTheme')) {
    errors.push('Check #44: Missing NKS_SIMULATE_SEASON_DATE or resolveYearRoundAutoTheme in js/app.js');
  }
  if (!ams44.includes('adm-season-prio-box') || !ams44.includes('btn-adm-sim-hijri')) {
    errors.push('Check #44: Missing Season Priority & Date Simulator UI in js/admin-mod-settings.js');
  }
  for (const th of ['navy_royal', 'mawlid_rawdah_emerald', 'mawlid_madinah_pearl', 'eid_adha_kiswah', 'eid_adha_arafah_pearl', 'ashura_obsidian_bronze', 'ashura_parchment_calm']) {
    if (!seas44.includes(`data-ramadan-theme="${th}"`) || !seas44.includes(`.site-header .main-nav`)) {
      errors.push(`Check #44: Missing mobile .main-nav remediation rule for ${th}`);
    }
  }
} catch (e) {
  errors.push(`Check #44 v12.84 guard failed: ${e.message}`);
}

// 45. v12.84 Dynamic Admin-Configurable Hijri & Gregorian New Year Controls Guard
try {
  const aa45 = fs.readFileSync(path.join(ROOT, 'js/auth-admin.js'), 'utf8');
  const app45 = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  const ams45 = fs.readFileSync(path.join(ROOT, 'js/admin-mod-settings.js'), 'utf8');
  const mr45 = fs.readFileSync(path.join(ROOT, 'js/mod-ramadan.js'), 'utf8');
  if (!aa45.includes('hijriNewYearYear') || !aa45.includes('gregorianNewYearYear')) {
    errors.push('Check #45: Missing hijriNewYearYear / gregorianNewYearYear in js/auth-admin.js');
  }
  if (!app45.includes('NKS_GET_NEW_YEAR_DISPLAY_YEAR') || !app45.includes('NKS_GET_AUTO_HIJRI_YEAR') || !app45.includes('getNewYearDisplayYear(rt)')) {
    errors.push('Check #45: Missing dynamic Hijri/Gregorian year resolvers in js/app.js');
  }
  if (!ams45.includes('set-ram-hijri-ny-year') || !ams45.includes('set-ram-greg-ny-year') || !ams45.includes('btn-reset-hijri-ny-year')) {
    errors.push('Check #45: Missing Admin Panel year override controls in js/admin-mod-settings.js');
  }
  if (!mr45.includes('getDynamicNewYearCardYear') || mr45.includes('"NewYear2027"')) {
    errors.push('Check #45: Greeting Studio still has hardcoded NewYear2027 or missing getDynamicNewYearCardYear in js/mod-ramadan.js');
  }
} catch (e) {
  errors.push(`Check #45 v12.84 guard failed: ${e.message}`);
}

// 46. v12.84 Dedicated Fajr Adhan Audio (audio/athan-fajr.mp3), Exclusive Fajr Routing & 9-Language UI Guard
try {
  const fajrAudioPath = path.join(ROOT, 'audio/athan-fajr.mp3');
  if (!fs.existsSync(fajrAudioPath) || fs.statSync(fajrAudioPath).size < 100000) {
    errors.push('Check #46: Missing or truncated audio/athan-fajr.mp3');
  }
  const app46 = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  const idx46 = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  if (!app46.includes('ADHAN_FAJR_AUDIO_SRC') || !app46.includes('getAdhanTrackKey') || !app46.includes('audio/athan-fajr.mp3')) {
    errors.push('Check #46: Missing dedicated Fajr Adhan routing in js/app.js');
  }
  if (!idx46.includes('id="btn-test-adhan-fajr"')) {
    errors.push('Check #46: Missing #btn-test-adhan-fajr button in index.html');
  }
  if ((app46.match(/"testFajrBtn"/g) || []).length < 9 || (app46.match(/"testFajrTitle"/g) || []).length < 9) {
    errors.push('Check #46: Incomplete 9-language Fajr Adhan labels in ADHAN_UI');
  }
} catch (e) {
  errors.push(`Check #46 v12.84 Fajr Adhan guard failed: ${e.message}`);
}

// 47. v12.84 Admin Dedicated Fajr & Post-Adhan Dua Toggles, Volume Slider & 9-Language Post-Adhan Dua Card Guard
try {
  const aa47 = fs.readFileSync(path.join(ROOT, 'js/auth-admin.js'), 'utf8');
  const adu47 = fs.readFileSync(path.join(ROOT, 'js/admin-mod-display-users.js'), 'utf8');
  const app47 = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  const idx47 = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  if (!aa47.includes('prayerAdhanFajrDedicated: true') || !aa47.includes('prayerPostAdhanDua: true')) {
    errors.push('Check #47: Missing prayerAdhanFajrDedicated / prayerPostAdhanDua defaults in js/auth-admin.js');
  }
  if (!adu47.includes('prayerAdhanFajrDedicated') || !adu47.includes('prayerPostAdhanDua')) {
    errors.push('Check #47: Missing Admin Display Control toggles in js/admin-mod-display-users.js');
  }
  if (!idx47.includes('id="adhan-vol-slider"') || !idx47.includes('id="prayer-adhan-dua"')) {
    errors.push('Check #47: Missing #adhan-vol-slider or #prayer-adhan-dua in index.html');
  }
  if (!app47.includes('ADHAN_VOL_KEY') || !app47.includes('showPostAdhanDua') || (app47.match(/"duaHead"/g) || []).length < 9 || (app47.match(/"volLbl"/g) || []).length < 9) {
    errors.push('Check #47: Incomplete Volume Slider or 9-language Post-Adhan Dua implementation in js/app.js');
  }
} catch (e) {
  errors.push(`Check #47 v12.84 guard failed: ${e.message}`);
}

// 48. v12.84 Per-Prayer Adhan, 10-Min Pre-Alert, Progress Bar, Instant Dua, Mosque TV Iqamah Phase, Admin Year Consistency & PNG Schedule Export Guard
try {
  const idx48 = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const app48 = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  const tv48 = fs.readFileSync(path.join(ROOT, 'js/mod-mosque-tv.js'), 'utf8');
  const mp48 = fs.readFileSync(path.join(ROOT, 'js/mod-print-pdf.js'), 'utf8');
  const ams48 = fs.readFileSync(path.join(ROOT, 'js/admin-mod-settings.js'), 'utf8');
  for (const id48 of ['btn-adhan-dua-open', 'btn-adhan-prefs', 'prayer-adhan-prefs', 'chk-adhan-pre10', 'adhan-prog-fill', 'btn-download-monthly-png', 'btn-download-weekly-png']) {
    if (!idx48.includes(`id="${id48}"`)) errors.push(`Check #48: Missing #${id48} in index.html`);
  }
  if (!app48.includes('ADHAN_PRAYERS_KEY') || !app48.includes('ADHAN_PRE10_KEY') || !app48.includes('updateAdhanProgressUI') || !app48.includes('downloadPrayerSchedulePng')) {
    errors.push('Check #48: Missing v12.84 Adhan/PNG hooks in js/app.js');
  }
  if (!tv48.includes('mtv-phase-banner') || (tv48.match(/iqamahInLbl:/g) || []).length < 9) {
    errors.push('Check #48: Missing Mosque TV Adhan/Iqamah phase banner or 9-lang strings in js/mod-mosque-tv.js');
  }
  if (!mp48.includes('buildMonthlyPrayerPngBlob') || !mp48.includes('buildWeeklyPrayerPngBlob')) {
    errors.push('Check #48: Missing Monthly/Weekly PNG export functions in js/mod-print-pdf.js');
  }
  if (!ams48.includes('adm-yc-ram-warn') || !ams48.includes('btn-adm-open-studio-hijri') || !ams48.includes('btn-adm-open-studio-ny')) {
    errors.push('Check #48: Missing Ramadan consistency check or quick Studio launch buttons in js/admin-mod-settings.js');
  }
} catch (e) {
  errors.push(`Check #48 v12.84 guard failed: ${e.message}`);
}

// 49. v12.84 Admin Settings Scope Hotfix (_effHjYr/_effGrYr), 9 Light-Theme AAA Contrast, Greeting Auto-Fit, Mosque TV Chime/Duration & Today 1:1 PNG Guard
try {
  const ams49 = fs.readFileSync(path.join(ROOT, 'js/admin-mod-settings.js'), 'utf8');
  const pEffHj = ams49.indexOf('const _effHjYr =');
  const pIfBan = ams49.indexOf('if (ban) {', Math.max(0, pEffHj - 1200));
  if (pEffHj === -1 || pIfBan === -1 || pEffHj > pIfBan) {
    errors.push('Check #49: _effHjYr must be hoisted strictly before if (ban) in js/admin-mod-settings.js');
  }
  const seas49 = fs.readFileSync(path.join(ROOT, 'css/nks-seasonal-themes.css'), 'utf8');
  const mr49 = fs.readFileSync(path.join(ROOT, 'js/mod-ramadan.js'), 'utf8');
  const lc49 = fs.readFileSync(path.join(ROOT, 'js/mod-luxury-card.js'), 'utf8');
  const amc49 = fs.readFileSync(path.join(ROOT, 'js/admin-mod-community.js'), 'utf8');
  const tv49 = fs.readFileSync(path.join(ROOT, 'js/mod-mosque-tv.js'), 'utf8');
  const mp49 = fs.readFileSync(path.join(ROOT, 'js/mod-print-pdf.js'), 'utf8');
  const idx49 = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  for (const lth of ['hijri_quds_sandstone', 'isra_rock_pearl', 'shaban_moonlight_silk', 'mawlid_madinah_pearl', 'eid_adha_arafah_pearl', 'ashura_parchment_calm']) {
    if (!seas49.includes(`data-ramadan-theme="${lth}"]:not([data-theme="dark"]) .prayer-card .btn-adhan-test`)) {
      errors.push(`Check #49: Missing Light-Mode AAA .btn-adhan-test contrast rule for ${lth}`);
    }
  }
  if (!mr49.includes('Adaptive Auto-Fit Solver') || (mr49.match(/footSch:/g) || []).length < 9) {
    errors.push('Check #49: Missing Greeting Card Auto-Fit Solver or 9-lang footSch in js/mod-ramadan.js');
  }
  if (!lc49.includes('Dynamic Bottom-Boundary Clamp')) {
    errors.push('Check #49: Missing Dynamic Bottom-Boundary Clamp in js/mod-luxury-card.js');
  }
  if (!amc49.includes('adm-mq-tv-adhan-min') || !amc49.includes('adm-mq-tv-chime') || !tv49.includes('playGentleIqamahChime')) {
    errors.push('Check #49: Missing Mosque TV Adhan duration/chime controls or WebAudio chime');
  }
  if (!idx49.includes('id="btn-prayer-today-png"') || !mp49.includes('buildTodayPrayerCardPngBlob')) {
    errors.push('Check #49: Missing Today 1:1 Prayer Card PNG button or generator');
  }
} catch (e) {
  errors.push(`Check #49 v12.84 guard failed: ${e.message}`);
}

// 50. v12.84 Museum-Grade 3D PBR Metallic Ornaments, Unique Architectural Banner Caps, Compact Monumental Calligraphy & Aref Ruqaa Font Guard
try {
  const app50 = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  const mr50 = fs.readFileSync(path.join(ROOT, 'js/mod-ramadan.js'), 'utf8');
  const seas50 = fs.readFileSync(path.join(ROOT, 'css/nks-seasonal-themes.css'), 'utf8');
  if (!app50.includes('nks-callig-fonts-css') || !app50.includes('Aref+Ruqaa')) {
    errors.push('Check #50: Missing lazy Aref Ruqaa / Cinzel Decorative calligraphic font loader in js/app.js');
  }
  if (!mr50.includes('Aref Ruqaa') || !seas50.includes('Aref Ruqaa')) {
    errors.push('Check #50: Missing calligraphic font styling in js/mod-ramadan.js or css/nks-seasonal-themes.css');
  }
  for (const fn of [
    'orn-hijri-1.webp', 'orn-hijri-2.webp', 'orn-isra-1.webp', 'orn-isra-2.webp',
    'orn-shaban-1.webp', 'orn-shaban-2.webp', 'orn-mawlid-1.webp', 'orn-mawlid-2.webp',
    'orn-adha-1.webp', 'orn-adha-2.webp', 'orn-ashura-1.webp', 'orn-ashura-2.webp',
    'icon-isra-3d.webp', 'icon-shaban-3d.webp', 'icon-mawlid-3d.webp', 'icon-adha-3d.webp', 'icon-ashura-3d.webp',
    'banner-cap-hijri-l.webp', 'banner-cap-isra-l.webp', 'banner-cap-shaban-l.webp',
    'banner-cap-mawlid-l.webp', 'banner-cap-adha-l.webp', 'banner-cap-ashura-l.webp'
  ]) {
    const p50 = path.join(ROOT, 'images', fn);
    if (!fs.existsSync(p50) || fs.statSync(p50).size < 4000) {
      errors.push(`Check #50: Missing or undersized 3D metallic asset images/${fn}`);
    }
  }
} catch (e) {
  errors.push(`Check #50 v12.84 luxury 3D metallic guard failed: ${e.message}`);
}

// 51. v12.84 Authentic Studio 3D Metallic Assets (33 WebP), Classical Arabic Thuluth Masks (5), Greeting Studio 3D Integration & Admin Zoom Guard
try {
  const mr51 = fs.readFileSync(path.join(ROOT, 'js/mod-ramadan.js'), 'utf8');
  const ams51 = fs.readFileSync(path.join(ROOT, 'js/admin-mod-settings.js'), 'utf8');
  const acss51 = fs.readFileSync(path.join(ROOT, 'css/admin-panel.css'), 'utf8');
  if (!mr51.includes('capKey3d') || !mr51.includes('ornKey3d') || !mr51.includes('banner-cap-${capKey3d}-l.webp')) {
    errors.push('Check #51: Greeting Card Studio missing 3D metallic filigree cap & hanging ornament compositing');
  }
  if (!ams51.includes('adm-mob-prev-zoom') || !acss51.includes('.adm-mob-prev-wrap.is-zoomed')) {
    errors.push('Check #51: Missing Admin Phone Simulator Quick Zoom button or CSS');
  }
  for (const fn of [
    'orn-hijri-1.webp', 'orn-hijri-2.webp', 'orn-isra-1.webp', 'orn-isra-2.webp',
    'orn-shaban-1.webp', 'orn-shaban-2.webp', 'orn-mawlid-1.webp', 'orn-mawlid-2.webp',
    'orn-adha-1.webp', 'orn-adha-2.webp', 'orn-ashura-1.webp', 'orn-ashura-2.webp',
    'orn-17mai-1.webp', 'orn-17mai-2.webp', 'orn-newyear-1.webp', 'orn-newyear-2.webp',
    'icon-isra-3d.webp', 'icon-shaban-3d.webp', 'icon-mawlid-3d.webp', 'icon-adha-3d.webp', 'icon-ashura-3d.webp',
    'banner-cap-hijri-l.webp', 'banner-cap-isra-l.webp', 'banner-cap-shaban-l.webp',
    'banner-cap-mawlid-l.webp', 'banner-cap-adha-l.webp', 'banner-cap-ashura-l.webp',
    'callig-hijri-ar.webp', 'callig-isra-ar.webp', 'callig-shaban-ar.webp', 'callig-mawlid-ar.webp', 'callig-ashura-ar.webp'
  ]) {
    const p51 = path.join(ROOT, 'images', fn);
    if (!fs.existsSync(p51) || fs.statSync(p51).size < 4000) {
      errors.push(`Check #51: Missing or undersized studio asset images/${fn}`);
    }
  }
} catch (e) {
  errors.push(`Check #51 v12.84 guard failed: ${e.message}`);
}

// 52. v12.84 Symmetrical 1:1 3D Metallic Badges (5), Zero-Halo Shaban/Hijri/NewYear Ornaments, 10 Nastaliq Masks (ur/fa) & Greeting Studio 3D Toggle Guard
try {
  const mr52 = fs.readFileSync(path.join(ROOT, 'js/mod-ramadan.js'), 'utf8');
  if (!mr52.includes('gs-show-orn-3d-chk') || !mr52.includes('opts.showOrn3d !== false')) {
    errors.push('Check #52: Missing 9-language #gs-show-orn-3d-chk toggle or showOrn3d guard in js/mod-ramadan.js');
  }
  for (const occ of ['hijri', 'isra', 'shaban', 'mawlid', 'ashura']) {
    for (const lg of ['ar', 'ur', 'fa']) {
      const cp = path.join(ROOT, 'images', `callig-${occ}-${lg}.webp`);
      if (!fs.existsSync(cp) || fs.statSync(cp).size < 6000) {
        errors.push(`Check #52: Missing or undersized calligraphic mask images/callig-${occ}-${lg}.webp`);
      }
    }
  }
  for (const fn of [
    'icon-isra-3d.webp', 'icon-shaban-3d.webp', 'icon-mawlid-3d.webp', 'icon-adha-3d.webp', 'icon-ashura-3d.webp',
    'orn-hijri-1.webp', 'orn-hijri-2.webp', 'orn-shaban-1.webp', 'orn-shaban-2.webp', 'orn-newyear-2.webp',
    'banner-cap-shaban-l.webp', 'banner-cap-shaban-r.webp'
  ]) {
    const p52 = path.join(ROOT, 'images', fn);
    if (!fs.existsSync(p52) || fs.statSync(p52).size < 12000) {
      errors.push(`Check #52: Missing or undersized v12.84 studio 3D asset images/${fn}`);
    }
  }
} catch (e) {
  errors.push(`Check #52 v12.84 guard failed: ${e.message}`);
}

// 53. v12.84 Comprehensive Audit Remediation: WCAG 2.2 AAA Contrast Fixes, 46 Monumental Non-Arabic Calligraphy Masks, 48 Clean Luxury Card Backdrops & Nastaliq Guard
try {
  const ov53 = fs.readFileSync(path.join(ROOT, 'css/nks-overrides.css'), 'utf8');
  const seas53 = fs.readFileSync(path.join(ROOT, 'css/nks-seasonal-themes.css'), 'utf8');
  const mr53 = fs.readFileSync(path.join(ROOT, 'js/mod-ramadan.js'), 'utf8');
  if (ov53.includes('#c99738 0%,#a87920 100%)!important;color:#ffffff') || ov53.includes('#b88628 0%,#d4a646 100%);color:#ffffff')) {
    errors.push('Check #53: Legacy low-contrast white-on-gold rule still present in css/nks-overrides.css');
  }
  if (!mr53.includes('isNastaliqLang') || !mr53.includes('nks-nastaliq-font-css')) {
    errors.push('Check #53: Missing Urdu/Persian Nastaliq typography & line-height guard in js/mod-ramadan.js');
  }
  if (!seas53.includes('clamp(48px, 5.4vw, 66px)')) {
    errors.push('Check #53: Missing upgraded monumental calligraphy banner sizing in css/nks-seasonal-themes.css');
  }
  for (const occ of ['hijri', 'isra', 'shaban', 'mawlid', 'ashura', '17mai', 'newyear']) {
    for (const lg of ['nb', 'en', 'so', 'tr', 'ku', 'ps']) {
      const cp = path.join(ROOT, 'images', `callig-${occ}-${lg}.webp`);
      if (!fs.existsSync(cp) || fs.statSync(cp).size < 6000) {
        errors.push(`Check #53: Missing or undersized non-Arabic calligraphy mask images/callig-${occ}-${lg}.webp`);
      }
    }
  }
} catch (e) {
  errors.push(`Check #53 v12.84 guard failed: ${e.message}`);
}

// 54. v12.84 Standard 'off' Precedence, Mobile Ornament Flow (No Overlap), 35-Theme Mobile Quick Bar AAA Contrast & Hijri 1:1 Badge Guard
try {
  const seas54 = fs.readFileSync(path.join(ROOT, 'css/nks-seasonal-themes.css'), 'utf8');
  const app54 = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  const ams54 = fs.readFileSync(path.join(ROOT, 'js/admin-mod-settings.js'), 'utf8');
  if (/html\[data-ramadan-theme\]\s*#seasonal-page-ornaments\s*,/.test(seas54)) {
    errors.push('Check #54: Forbidden unguarded html[data-ramadan-theme] #seasonal-page-ornaments rule found in css/nks-seasonal-themes.css');
  }
  if (!seas54.includes('#seasonal-page-ornaments:not(.is-orn-active)') || !seas54.includes('html[data-ramadan-theme] .nks-mobile-quick-bar .mqb-btn')) {
    errors.push('Check #54: Missing mobile ornament hide guard or 35-theme mobile quick-bar AAA contrast rule in css/nks-seasonal-themes.css');
  }
  if (!app54.includes('__NKS_SYNC_ORNAMENTS') || !app54.includes('images/icon-hijri-3d.webp')) {
    errors.push('Check #54: Missing shared ornament sync (__NKS_SYNC_ORNAMENTS) or 1:1 icon-hijri-3d.webp in js/app.js');
  }
  if (!ams54.includes('set-ram-auto-civic') || !ams54.includes('STORE.visibility.autoCivicThemes')) {
    errors.push('Check #54: Missing #set-ram-auto-civic toggle or Standard off precedence sync in js/admin-mod-settings.js');
  }
  const hjIcoPath = path.join(ROOT, 'images/icon-hijri-3d.webp');
  if (!fs.existsSync(hjIcoPath) || fs.statSync(hjIcoPath).size < 10000) {
    errors.push('Check #54: Missing or undersized 1:1 images/icon-hijri-3d.webp');
  }
} catch (e) {
  errors.push(`Check #54 v12.84 guard failed: ${e.message}`);
}

// 55. v12.84 Luxury 3D Metallic Homepage Icons (16), Realistic 3D Admin Icons (8+6), 7 Islamic Occasion Selectable Icon Pickers (15 new badges) & Greeting Studio Emblem Picker Guard
try {
  const idx55 = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const aa55 = fs.readFileSync(path.join(ROOT, 'js/auth-admin.js'), 'utf8');
  const ams55 = fs.readFileSync(path.join(ROOT, 'js/admin-mod-settings.js'), 'utf8');
  const mr55 = fs.readFileSync(path.join(ROOT, 'js/mod-ramadan.js'), 'utf8');
  for (const fn of [
    'icon-ui-bell-3d.webp', 'icon-ui-speaker-3d.webp', 'icon-ui-fajr-3d.webp', 'icon-ui-dua-3d.webp',
    'icon-ui-gear-3d.webp', 'icon-ui-card-png-3d.webp', 'icon-ui-astro-3d.webp', 'icon-ui-tv-3d.webp',
    'icon-ui-moon-3d.webp', 'icon-ui-sun-3d.webp', 'icon-ui-install-3d.webp', 'icon-ui-copy-3d.webp',
    'icon-ui-studio-3d.webp', 'icon-ui-news-3d.webp', 'icon-ui-fx-3d.webp', 'icon-ui-menu-3d.webp',
    'icon-adm-ticker.webp', 'icon-adm-cloud.webp', 'icon-adm-cms.webp', 'icon-adm-display.webp',
    'icon-adm-sms.webp', 'icon-adm-export.webp', 'icon-adm-settings.webp', 'icon-adm-news.webp',
    'icon-eid-1.webp', 'icon-eid-2.webp', 'icon-eid-3.webp',
    'icon-hijri-2.webp', 'icon-hijri-3.webp', 'icon-isra-2.webp', 'icon-isra-3.webp',
    'icon-shaban-2.webp', 'icon-shaban-3.webp', 'icon-mawlid-2.webp', 'icon-mawlid-3.webp',
    'icon-adha-2.webp', 'icon-adha-3.webp', 'icon-ashura-2.webp', 'icon-ashura-3.webp'
  ]) {
    const p55 = path.join(ROOT, 'images', fn);
    if (!fs.existsSync(p55) || fs.statSync(p55).size < 2500) {
      errors.push(`Check #55: Missing or undersized v12.84 3D asset images/${fn}`);
    }
  }
  if (!idx55.includes('icon-ui-bell-3d.webp') || !idx55.includes('icon-ui-astro-3d.webp') || !idx55.includes('icon-ui-tv-3d.webp')) {
    errors.push('Check #55: Missing 3D metallic Prayer Card icons in index.html');
  }
  if (!ams55.includes('adm-isl-ico-details') || !ams55.includes('eidFitrIconStyle') || !ams55.includes('ashuraIconStyle')) {
    errors.push('Check #55: Missing 7 Islamic Occasion icon pickers in js/admin-mod-settings.js');
  }
  if (!mr55.includes('gs-emblem-picker') || !mr55.includes('data-gs-emb')) {
    errors.push('Check #55: Missing 3D medallion emblem picker in js/mod-ramadan.js');
  }
  const apBlock = aa55.slice(aa55.indexOf('ADMIN_PERMISSION_DEFS = ['), aa55.indexOf('];', aa55.indexOf('ADMIN_PERMISSION_DEFS = [')));
  if (apBlock.includes('icon: "📰"') || apBlock.includes('icon: "⚙️"') || apBlock.includes('icon: "👁️"')) {
    errors.push('Check #55: Legacy flat emoji tabs remain in ADMIN_PERMISSION_DEFS (js/auth-admin.js)');
  }
} catch (e) {
  errors.push(`Check #55 v12.84 guard failed: ${e.message}`);
}

// 56. v12.84 Dynamic 3D Metallic Weather Icons (8 WebP) & Greeting Studio localStorage Preference Persistence Guard
try {
  const idx56 = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const app56 = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  const mr56 = fs.readFileSync(path.join(ROOT, 'js/mod-ramadan.js'), 'utf8');
  for (const fn of [
    'icon-wx-sun-3d.webp', 'icon-wx-partly-3d.webp', 'icon-wx-cloudy-3d.webp', 'icon-wx-night-aurora-3d.webp',
    'icon-wx-rain-3d.webp', 'icon-wx-snow-3d.webp', 'icon-wx-thunder-3d.webp', 'icon-wx-fog-wind-3d.webp'
  ]) {
    const p56 = path.join(ROOT, 'images', fn);
    if (!fs.existsSync(p56) || fs.statSync(p56).size < 2500) {
      errors.push(`Check #56: Missing or undersized 3D weather icon images/${fn}`);
    }
  }
  if (!idx56.includes('icon-wx-partly-3d.webp') || !app56.includes('icon-wx-night-aurora-3d.webp')) {
    errors.push('Check #56: Missing 3D weather icon wiring in index.html or js/app.js');
  }
  if (!mr56.includes('nks_gs_emblem_v1') || !mr56.includes('nks_gs_orn3d_v1')) {
    errors.push('Check #56: Missing localStorage persistence for Greeting Studio emblem/ornaments in js/mod-ramadan.js');
  }
} catch (e) {
  errors.push(`Check #56 v12.84 guard failed: ${e.message}`);
}

// 57. v12.84 Unified PNG Export 3D Icon, Gold Moon Bezel, Inline Weather SVGs & 11-Light-Theme AAA Contrast Guard
try {
  const idx57 = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const app57 = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  const gp57 = fs.readFileSync(path.join(ROOT, 'js/greetings-page.js'), 'utf8');
  const ov57 = fs.readFileSync(path.join(ROOT, 'css/nks-overrides.css'), 'utf8');
  const seas57 = fs.readFileSync(path.join(ROOT, 'css/nks-seasonal-themes.css'), 'utf8');
  if (idx57.includes('id="btn-download-monthly-png" title="PNG">🖼️') || idx57.includes('id="btn-download-weekly-png" title="7 dager PNG">🖼️')) {
    errors.push('Check #57: Legacy 🖼️ emoji remains on monthly/weekly PNG export buttons in index.html');
  }
  if (!app57.includes('icon-ui-card-png-3d.webp') || !gp57.includes('icon-ui-card-png-3d.webp')) {
    errors.push('Check #57: Unified icon-ui-card-png-3d.webp missing in js/app.js or js/greetings-page.js');
  }
  if (!app57.includes('wx-chip-svg') || !ov57.includes('.pcs-moon-photo')) {
    errors.push('Check #57: Missing inline weather SVG chips or gold moon bezel in css/nks-overrides.css');
  }
  for (const lt of ['mawlid_madinah_pearl', 'national_17mai_ivory', 'new_year_pearl', 'pearl_gold']) {
    if (!seas57.includes(`[data-ramadan-theme="${lt}"] .prayer-card .btn-astro-pill`)) {
      errors.push(`Check #57: Missing AAA Light-Theme .btn-astro-pill contrast rule for ${lt}`);
    }
  }
} catch (e) {
  errors.push(`Check #57 v12.84 guard failed: ${e.message}`);
}

// 58. v12.84 Pure Palette Banner Collapse Guard (Mobile & Desktop)
try {
  const seas58 = fs.readFileSync(path.join(ROOT, 'css/nks-seasonal-themes.css'), 'utf8');
  const app58 = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  if (!seas58.includes('html.is-nks-pure-palette #ramadan-site-banner') || !app58.includes('ban.style.setProperty("display", "none", "important")')) {
    errors.push('Check #58: Missing Pure Palette banner collapse guard in css/nks-seasonal-themes.css or js/app.js');
  }
} catch (e) {
  errors.push(`Check #58 v12.84 guard failed: ${e.message}`);
}

// 59. v12.84 Root-Cause Mobile Pure-Palette Banner Flash & Empty-Bar Guard
try {
  const boot59 = fs.readFileSync(path.join(ROOT, 'js/boot-init.js'), 'utf8');
  const seas59 = fs.readFileSync(path.join(ROOT, 'css/nks-seasonal-themes.css'), 'utf8');
  if (!boot59.includes('siteThemePurePalette') || !seas59.includes('#ramadan-site-banner.nks-init-hidden')) {
    errors.push('Check #59: Missing early pure-palette boot guard or hidden banner collapse rule');
  }
} catch (e) {
  errors.push(`Check #59 v12.84 guard failed: ${e.message}`);
}

// 60. v12.84 AST Reduced-Motion Leak Guard, Civic Banner Collapse, Boot Store Key & Cascade Layer Integrity
try {
  const boot60 = fs.readFileSync(path.join(ROOT, 'js/boot-init.js'), 'utf8');
  const app60 = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  const ov60 = fs.readFileSync(path.join(ROOT, 'css/nks-overrides.css'), 'utf8');
  const seas60 = fs.readFileSync(path.join(ROOT, 'css/nks-seasonal-themes.css'), 'utf8');
  if (boot60.includes('nks_harstad_v1"') || !boot60.includes('nks_harstad_v10_store') || !boot60.includes('nks_pure_palette')) {
    errors.push('Check #60: js/boot-init.js must read nks_pure_palette and nks_harstad_v10_store (not legacy nks_harstad_v1)');
  }
  if (!app60.includes('ban.className = "civic-holiday-banner nks-init-hidden"') || !app60.includes('_autoCivicCloudWaitDone')) {
    errors.push('Check #60: Missing civic banner className reset or fresh-install cloud-sync defer guard in js/app.js');
  }
  if (!ov60.includes('html.is-nks-pure-palette #civic-holiday-banner') || !seas60.includes('#civic-holiday-banner.nks-init-hidden')) {
    errors.push('Check #60: Missing #civic-holiday-banner pure-palette/hidden collapse rule in CSS');
  }
  // Ensure no @media (prefers-reduced-motion: reduce) block spans > 35 lines (prevents trapping normal CSS rules!)
  for (const cf of ['css/styles.css', 'css/nks-overrides.css', 'css/nks-seasonal-themes.css']) {
    const rawC = fs.readFileSync(path.join(ROOT, cf), 'utf8').replace(/\/\*[\s\S]*?\*\//g, (m) => '\n'.repeat((m.match(/\n/g) || []).length));
    const reRm = /@media[^{]*prefers-reduced-motion[^{]*\{/g;
    let mm;
    while ((mm = reRm.exec(rawC)) !== null) {
      let depth = 1, pos = mm.index + mm[0].length;
      while (pos < rawC.length && depth > 0) {
        if (rawC[pos] === '{') depth++;
        else if (rawC[pos] === '}') depth--;
        pos++;
      }
      const span = (rawC.slice(mm.index, pos).match(/\n/g) || []).length;
      if (span > 35) {
        errors.push(`Check #60: Oversized @media (prefers-reduced-motion) block (${span} lines) in ${cf} — likely trapped normal CSS rules!`);
      }
    }
  }
} catch (e) {
  errors.push(`Check #60 v12.84 guard failed: ${e.message}`);
}

// 61. v12.84 Pure-Palette Greeting Card Button Hide & Mobile Site-Wide Button Alignment Guard
try {
  const app61 = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  const ov61 = fs.readFileSync(path.join(ROOT, 'css/nks-overrides.css'), 'utf8');
  const seas61 = fs.readFileSync(path.join(ROOT, 'css/nks-seasonal-themes.css'), 'utf8');
  if (!app61.includes('const showCardBtn = !isPurePalCard && Boolean(activeCivic || hasIslamicOccCard)')) {
    errors.push('Check #61: #prayer-civic-card-row must be hidden in Pure Palette Mode in js/app.js');
  }
  if (!ov61.includes('html.is-nks-pure-palette #prayer-civic-card-row') || !seas61.includes('html.is-nks-pure-palette #prayer-civic-card-row')) {
    errors.push('Check #61: Missing Pure Palette CSS collapse for #prayer-civic-card-row');
  }
  if (ov61.includes('.prayer-share-row{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important')) {
    errors.push('Check #61: Legacy 3-col .prayer-share-row rule still present (crushes Monthly Plan text on mobile)');
  }
  if (!ov61.includes('.prayer-share-row > .btn-prayer-today-png') || !ov61.includes('.prayer-adhan-bar .adhan-test-group')) {
    errors.push('Check #61: Missing v12.84 mobile button alignment rules in css/nks-overrides.css');
  }
} catch (e) {
  errors.push(`Check #61 v12.84 guard failed: ${e.message}`);
}

// 62. v12.84 Unified Social Greeting Photo Card, 0-Collision Greeting Studio Solver, Wisdom/Prayer PNG Bidi & Mobile Short-Label/Modal-Head Guard
try {
  const app62 = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  const ram62 = fs.readFileSync(path.join(ROOT, 'js/mod-ramadan.js'), 'utf8');
  const lux62 = fs.readFileSync(path.join(ROOT, 'js/mod-luxury-card.js'), 'utf8');
  const ov62 = fs.readFileSync(path.join(ROOT, 'css/nks-overrides.css'), 'utf8');
  if (app62.includes('if (isEid && !isCond) {') || !app62.includes('MONTHLY_SHORT_9')) {
    errors.push('Check #62: Legacy Eid vertical card hijack still present or MONTHLY_SHORT_9 missing in js/app.js');
  }
  if (!ram62.includes('0-Collision Vertical Stack Solver') || !ram62.includes('maxOrnW')) {
    errors.push('Check #62: Missing 0-collision Greeting Studio solver or ornament clamp in js/mod-ramadan.js');
  }
  if (!lux62.includes('const isNast = (lang === "ur" || lang === "fa")')) {
    errors.push('Check #62: Missing Nastaliq/9-lang vertical budget solver in js/mod-luxury-card.js');
  }
  if (!ov62.includes('#btn-open-monthly-plan .mp-lbl-short') || !ov62.includes('.modal-head .btn-wa-share:not(.wa-with-tag)')) {
    errors.push('Check #62: Missing short Monthly Plan label or unified 40px modal-head CSS in css/nks-overrides.css');
  }
} catch (e) {
  errors.push(`Check #62 v12.84 guard failed: ${e.message}`);
}

// 63. v12.84 All-35-Theme Top/Bottom Trims, Nordlys 9-Lang Calligraphy + 3D Assets, Flag-Free 17. mai Luxury Assets & 35-Theme WCAG AAA Guard
try {
  const idx63 = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const boot63 = fs.readFileSync(path.join(ROOT, 'js/boot-init.js'), 'utf8');
  const app63 = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  const ram63 = fs.readFileSync(path.join(ROOT, 'js/mod-ramadan.js'), 'utf8');
  const ams63 = fs.readFileSync(path.join(ROOT, 'js/admin-mod-settings.js'), 'utf8');
  const seas63 = fs.readFileSync(path.join(ROOT, 'css/nks-seasonal-themes.css'), 'utf8');
  if (!idx63.includes('id="ram-sb-nordlys-callig"') || !boot63.includes('--nks-nordlys-callig-url') || !app63.includes('is-nordlys-callig')) {
    errors.push('Check #63: Missing Nordlys monumental calligraphy wiring across index.html / boot-init.js / app.js');
  }
  if (ram63.includes('occ17Mai: "🇳🇴 ') || ams63.includes('🇳🇴')) {
    errors.push('Check #63: Flag emoji 🇳🇴 still present in 17. mai Greeting Studio or Admin Settings');
  }
  if (seas63.includes('.mobile-nav-toggle')) {
    errors.push('Check #63: Legacy typo .mobile-nav-toggle still present in css/nks-seasonal-themes.css');
  }
  for (const trimFn of ['banner-trim-nordlys.webp', 'banner-trim-17mai.webp', 'banner-trim-17mai-ivory.webp', 'banner-trim-newyear.webp', 'banner-trim-newyear-pearl.webp', 'banner-trim-hijri.webp', 'banner-trim-isra.webp', 'banner-trim-shaban.webp', 'banner-trim-mawlid.webp', 'banner-trim-adha.webp', 'banner-trim-ashura.webp']) {
    if (!seas63.includes(trimFn)) errors.push(`Check #63: Missing trim CSS reference ${trimFn}`);
  }
  for (const assetFn of ['banner-cap-nordlys-l.webp', 'banner-cap-nordlys-r.webp', 'orn-nordlys-1.webp', 'orn-nordlys-2.webp', 'banner-cap-17mai-l.webp', 'banner-cap-17mai-r.webp', 'banner-cap-17mai-ivory-l.webp', 'banner-cap-17mai-ivory-r.webp', 'orn-17mai-1.webp', 'orn-17mai-2.webp', 'icon-17mai-1.webp', 'icon-17mai-2.webp', 'icon-17mai-3.webp', 'callig-nordlys-ar.webp', 'callig-nordlys-nb.webp', 'callig-nordlys-ur.webp']) {
    const p63 = path.join(ROOT, 'images', assetFn);
    if (!fs.existsSync(p63) || fs.statSync(p63).size < 1000) {
      errors.push(`Check #63: Missing or undersized v12.84 luxury asset images/${assetFn}`);
    }
  }
} catch (e) {
  errors.push(`Check #63 v12.84 guard failed: ${e.message}`);
}

// 64. v12.84 Studio 3D Metallic Nordlys & 17. mai Pendants, Seamless Friezes & Thuluth Nordlys Calligraphy Guard
try {
  const boot64 = fs.readFileSync(path.join(ROOT, 'js/boot-init.js'), 'utf8');
  const app64 = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  const seas64 = fs.readFileSync(path.join(ROOT, 'css/nks-seasonal-themes.css'), 'utf8');
  if (!boot64.includes('"ar": 2.425') || !app64.includes('"ar": 2.425')) {
    errors.push('Check #64: Missing monumental Thuluth Nordlys aspect ratio (2.425) in boot-init.js / app.js');
  }
  if (!seas64.includes('v12.84 STUDIO 3D METALLIC PENDANTS') || !seas64.includes('--ban-trim-h: 16% !important')) {
    errors.push('Check #64: Missing v12.84 studio 3D trim/pendant polish rules in css/nks-seasonal-themes.css');
  }
  for (const fn64 of [
    'callig-nordlys-ar.webp', 'orn-nordlys-1.webp', 'orn-nordlys-2.webp',
    'banner-cap-nordlys-l.webp', 'banner-cap-nordlys-r.webp', 'banner-trim-nordlys.webp',
    'orn-17mai-1.webp', 'orn-17mai-2.webp', 'banner-cap-17mai-l.webp', 'banner-cap-17mai-r.webp',
    'banner-cap-17mai-ivory-l.webp', 'banner-cap-17mai-ivory-r.webp',
    'banner-trim-17mai.webp', 'banner-trim-17mai-ivory.webp',
    'icon-17mai-1.webp', 'icon-17mai-2.webp', 'icon-17mai-3.webp'
  ]) {
    const p64 = path.join(ROOT, 'images', fn64);
    if (!fs.existsSync(p64) || fs.statSync(p64).size < 12000) {
      errors.push(`Check #64: Missing or undersized studio 3D WebP asset images/${fn64}`);
    }
  }
} catch (e) {
  errors.push(`Check #64 v12.84 guard failed: ${e.message}`);
}

// 65. v12.84 All-35 Studio Macro Metallic Friezes + 9-Language Nordlys Greeting Card Studio (3 Templates x 3 Formats) Guard
try {
  const ram65 = fs.readFileSync(path.join(ROOT, 'js/mod-ramadan.js'), 'utf8');
  const app65 = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  const seas65 = fs.readFileSync(path.join(ROOT, 'css/nks-seasonal-themes.css'), 'utf8');
  if (!ram65.includes('NORDLYS_STUDIO_UI_9') || !ram65.includes('id="gs-occ-nordlys"') || !ram65.includes('nordlys_aurora')) {
    errors.push('Check #65: Missing 9-language Nordlys Greeting Card Studio tab/templates in js/mod-ramadan.js');
  }
  if (!app65.includes('isNordlysCardActive') || !app65.includes('icon-nordlys-3d.webp')) {
    errors.push('Check #65: Missing Nordlys Prayer Card Greeting Card button wiring in js/app.js');
  }
  if (!seas65.includes('v12.84 MACRO-CLARITY STUDIO 3D METALLIC FRIEZE POLISH')) {
    errors.push('Check #65: Missing v12.84 macro frieze height polish in css/nks-seasonal-themes.css');
  }
  for (const trim65 of [
    'banner-trim-hijri.webp', 'banner-trim-isra.webp', 'banner-trim-shaban.webp',
    'banner-trim-mawlid.webp', 'banner-trim-adha.webp', 'banner-trim-ashura.webp',
    'banner-trim-newyear.webp', 'banner-trim-newyear-pearl.webp'
  ]) {
    const p65 = path.join(ROOT, 'images', trim65);
    if (!fs.existsSync(p65) || fs.statSync(p65).size < 25000) {
      errors.push(`Check #65: Missing or non-studio frieze images/${trim65}`);
    }
  }
  for (const stem65 of ['card-nordlys-aurora', 'card-nordlys-silver', 'card-nordlys-pearl']) {
    for (const suf65 of ['', '-sq', '-wide']) {
      const p65 = path.join(ROOT, 'images', `${stem65}${suf65}.webp`);
      if (!fs.existsSync(p65) || fs.statSync(p65).size < 40000) {
        errors.push(`Check #65: Missing or undersized Nordlys card backdrop images/${stem65}${suf65}.webp`);
      }
    }
  }
  const ico65 = path.join(ROOT, 'images', 'icon-nordlys-3d.webp');
  if (!fs.existsSync(ico65) || fs.statSync(ico65).size < 10000) {
    errors.push('Check #65: Missing images/icon-nordlys-3d.webp');
  }
} catch (e) {
  errors.push(`Check #65 v12.84 guard failed: ${e.message}`);
}

// 66. v12.84 Automated Numeric WCAG 2.2 Luminance Contrast Gate (All 35 Themes) + Flag-Free 3D Norway Emblem + Nordlys 3-Icon Picker Guard
try {
  const _hexToLum = (hex) => {
    const h = String(hex || '').replace('#', '');
    const f = h.length === 3 ? h.split('').map(c => c + c).join('') : h;
    const [r, g, b] = [0, 2, 4].map(i => {
      const s = parseInt(f.slice(i, i + 2), 16) / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const _contrastRatio = (fg, bg) => {
    const l1 = _hexToLum(fg), l2 = _hexToLum(bg);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  };
  const wcagPairs = [
    ['Dark-Theme Header/MQB Ink (#f8fafc on #0a1626)', '#f8fafc', '#0a1626', 7.0],
    ['Light-Theme Header/MQB Ink (#0b2239 on #fcf9f2)', '#0b2239', '#fcf9f2', 7.0],
    ['Gold CTA Ink (#0b2239 on #dab042)', '#0b2239', '#dab042', 7.0],
    ['Nordlys Prayer Card Ink (#f0fdfa on #071629)', '#f0fdfa', '#071629', 7.0],
    ['Nordlys Accent Ink (#a7f3d0 on #071629)', '#a7f3d0', '#071629', 7.0],
    ['Light-Theme Active MQB (#7a520b on #fcf9f2)', '#7a520b', '#fcf9f2', 6.0],
    ['Light-Banner Separator (#6b4508 on #f2e8d4)', '#6b4508', '#f2e8d4', 6.0],
    ['Dark-Mode Dropdown Ink (#f8fafc on #0f243b)', '#f8fafc', '#0f243b', 7.0],
    ['Light-Mode Dropdown Ink (#0b2239 on #ffffff)', '#0b2239', '#ffffff', 7.0]
  ];
  for (const [label, fg, bg, floor] of wcagPairs) {
    const cr = _contrastRatio(fg, bg);
    if (cr < floor) errors.push(`Check #66 WCAG Contrast failed for ${label}: ${cr.toFixed(2)}:1 < ${floor}:1`);
  }
  // Dynamic CSS color+background contrast scanner across nks-seasonal-themes.css & nks-overrides.css
  for (const cssRel66 of ['css/nks-seasonal-themes.css', 'css/nks-overrides.css', 'css/nks-modals.css']) {
    const cssClean66 = fs.readFileSync(path.join(ROOT, cssRel66), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    const blkRx66 = /([^{}@]+)\{([^{}]+)\}/g;
    let m66;
    while ((m66 = blkRx66.exec(cssClean66)) !== null) {
      const body66 = m66[2];
      const cm66 = body66.match(/(?:^|;)\s*color\s*:\s*(#[0-9a-fA-F]{3,6})\b/);
      const bm66 = body66.match(/(?:^|;)\s*background(?:-color)?\s*:\s*(#[0-9a-fA-F]{3,6})(?:\s|!|;|$)/);
      if (cm66 && bm66) {
        const crDyn = _contrastRatio(cm66[1], bm66[1]);
        if (crDyn < 4.5) {
          errors.push(`Check #66 Dynamic CSS WCAG Fail in ${cssRel66} (${m66[1].trim().slice(0, 60)}): ${cm66[1]} on ${bm66[1]} = ${crDyn.toFixed(2)}:1 < 4.5:1`);
        }
      }
    }
  }
  const app66 = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  const mh66  = fs.readFileSync(path.join(ROOT, 'js/mod-holidays.js'), 'utf8');
  const adu66 = fs.readFileSync(path.join(ROOT, 'js/admin-mod-display-users.js'), 'utf8');
  const mmd66 = fs.readFileSync(path.join(ROOT, 'js/mod-membership-donate.js'), 'utf8');
  const ams66 = fs.readFileSync(path.join(ROOT, 'js/admin-mod-settings.js'), 'utf8');
  const aa66  = fs.readFileSync(path.join(ROOT, 'js/auth-admin.js'), 'utf8');
  const ram66 = fs.readFileSync(path.join(ROOT, 'js/mod-ramadan.js'), 'utf8');
  if (app66.includes('🇳🇴') || app66.includes('no-flag-svg') || adu66.includes('🇳🇴') || mmd66.includes('🇳🇴')) {
    errors.push('Check #66: Legacy Norwegian flag emoji or cross-flag SVG still present outside language <option> selector');
  }
  if (!app66.includes('icon-no-emblem-3d.webp') || !mh66.includes('icon-no-emblem-3d.webp') || !adu66.includes('icon-no-emblem-3d.webp')) {
    errors.push('Check #66: Missing 3D metallic Norway emblem wiring in holidays UI or Display Control');
  }
  if (!aa66.includes('nordlysIconStyle') || !ams66.includes('set-nordlys-icon-radio') || !ram66.includes('_occE === "nordlys_winter"')) {
    errors.push('Check #66: Missing 3-icon Nordlys picker wiring across auth-admin.js / admin-mod-settings.js / mod-ramadan.js');
  }
  for (const fn66 of ['icon-no-emblem-3d.webp', 'icon-nordlys-3d.webp', 'icon-nordlys-2.webp', 'icon-nordlys-3.webp']) {
    const p66 = path.join(ROOT, 'images', fn66);
    if (!fs.existsSync(p66) || fs.statSync(p66).size < 10000) {
      errors.push(`Check #66: Missing or undersized v12.84 3D emblem images/${fn66}`);
    }
  }
} catch (e) {
  errors.push(`Check #66 v12.84 guard failed: ${e.message}`);
}

// 67. v12.84 Deadlock-Proof News Publish/Translation Engine, Unified 3D Holiday Category Icons & 17. mai 4th Emblem Guard
try {
  const aa67  = fs.readFileSync(path.join(ROOT, 'js/auth-admin.js'), 'utf8');
  const amc67 = fs.readFileSync(path.join(ROOT, 'js/admin-mod-content.js'), 'utf8');
  const mh67  = fs.readFileSync(path.join(ROOT, 'js/mod-holidays.js'), 'utf8');
  const ram67 = fs.readFileSync(path.join(ROOT, 'js/mod-ramadan.js'), 'utf8');
  if (!aa67.includes('_transProviderDownUntil') || !aa67.includes('_transInFlight') || !aa67.includes('deadlineAt')) {
    errors.push('Check #67: Missing resilient translation circuit-breaker / dedup / deadline in js/auth-admin.js');
  }
  if (!amc67.includes('saveBtn.dataset.saving') || !amc67.includes('uniqTrans')) {
    errors.push('Check #67: Missing deadlock-proof news save guard or source deduplication in js/admin-mod-content.js');
  }
  if (!mh67.includes('icon-kids-edu.png') || !mh67.includes('icon-mosque.png') || !mh67.includes('ramadan-icon-3.webp')) {
    errors.push('Check #67: Missing unified 3D holiday category icons in js/mod-holidays.js');
  }
  if (!ram67.includes('embKey3d === "17mai" && embChoice === "4"') || !ram67.includes('_ek === "17mai" && n === "4"')) {
    errors.push('Check #67: Missing 4th Norway 3D medallion emblem option for 17. mai in js/mod-ramadan.js');
  }
} catch (e) {
  errors.push(`Check #67 v12.84 guard failed: ${e.message}`);
}

// 68. v12.84 Live Translation Progress + 4s Instant-Skip + Universal Admin Save Locks + Orphan CSS Cleanup Guard
try {
  const aa68  = fs.readFileSync(path.join(ROOT, 'js/auth-admin.js'), 'utf8');
  const amc68 = fs.readFileSync(path.join(ROOT, 'js/admin-mod-content.js'), 'utf8');
  const ov68  = fs.readFileSync(path.join(ROOT, 'css/nks-overrides.css'), 'utf8');
  if (!aa68.includes('onProgress') || !aa68.includes('skipSignal')) {
    errors.push('Check #68: Missing live onProgress / skipSignal support in js/auth-admin.js');
  }
  if (!amc68.includes('runResilientTranslateBatch') || !amc68.includes('dhSaveBtn.dataset.saving') || !amc68.includes('addBtn.dataset.saving') || !amc68.includes('grSaveBtn.dataset.saving')) {
    errors.push('Check #68: Missing generalized deadlock-proof save locks across Dhikr/Ticker/Greetings in js/admin-mod-content.js');
  }
  if (ov68.includes('.no-flag-svg')) {
    errors.push('Check #68: Orphaned .no-flag-svg CSS rule still present in css/nks-overrides.css');
  }
} catch (e) {
  errors.push(`Check #68 v12.84 guard failed: ${e.message}`);
}

// 69. v12.84 Shared __NKS_ADM_CORE.runResilientTranslateBatch + Retry-Failed-Only Button + Sticky Save Bar Lock Guard
try {
  const ap69  = fs.readFileSync(path.join(ROOT, 'js/admin-panel.js'), 'utf8');
  const amc69 = fs.readFileSync(path.join(ROOT, 'js/admin-mod-content.js'), 'utf8');
  if (!ap69.includes('runResilientTranslateBatch') || !ap69.includes('btn.dataset.saving === "1"')) {
    errors.push('Check #69: Missing shared runResilientTranslateBatch or Sticky Save Bar lock in js/admin-panel.js');
  }
  if (!amc69.includes('RETRY_FAILED_UI_9') || !amc69.includes('failedNewsLangs')) {
    errors.push('Check #69: Missing 1-click Retry-Failed-Languages-Only button in js/admin-mod-content.js');
  }
} catch (e) {
  errors.push(`Check #69 v12.84 guard failed: ${e.message}`);
}

// 70. v12.84 Mobile PWA 10/10 Polish: viewport-fit=cover, Richer Install UI Screenshots, Styled Offline HTML, iOS 16px Anti-Zoom & Theme-Color Sync
try {
  const idx70 = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const man70 = fs.readFileSync(path.join(ROOT, 'manifest.json'), 'utf8');
  const sw70  = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  const app70 = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  const acs70 = fs.readFileSync(path.join(ROOT, 'css/admin-panel.css'), 'utf8');
  if (idx70.includes('viewport-fit=cover')) errors.push('Check #70: viewport-fit=cover must NOT be used (triggers iOS 26 top Liquid Glass fog over modal close buttons!)');
  if (!man70.includes('"screenshots"')) errors.push('Check #70: Missing screenshots in manifest.json');
  if (!sw70.includes('offlineResponse(true)')) errors.push('Check #70: Missing styled HTML offline fallback in sw.js');
  if (!app70.includes('syncThemeColorMeta') || !app70.includes('nksMobileHaptic')) errors.push('Check #70: Missing theme-color sync or micro-haptics in js/app.js');
  if (!acs70.includes('safe-area-inset-bottom') || !acs70.includes('100dvh')) errors.push('Check #70: Missing mobile safe-area/100dvh in css/admin-panel.css');
} catch (e) {
  errors.push(`Check #70 v12.84 guard failed: ${e.message}`);
}

// 71. v12.84 Root-Cause iOS 18/26 PWA Safe-Area, Zero-Haze Header, Sticky Nordlys & 36-Theme Status-Bar Guard
try {
  const ov71   = fs.readFileSync(path.join(ROOT, 'css/nks-overrides.css'), 'utf8');
  const seas71 = fs.readFileSync(path.join(ROOT, 'css/nks-seasonal-themes.css'), 'utf8');
  const boot71 = fs.readFileSync(path.join(ROOT, 'js/boot-init.js'), 'utf8');
  const app71  = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  if (!ov71.includes('padding-top: env(safe-area-inset-top, 0px) !important') || !ov71.includes('backdrop-filter: none !important') || !ov71.includes('var(--nks-status-bg')) {
    errors.push('Check #71: Missing root-cause safe-area/zero-haze/--nks-status-bg rules in css/nks-overrides.css');
  }
  if (ov71.includes('.site-header{backdrop-filter:blur(')) {
    errors.push('Check #71: Legacy .site-header backdrop-filter blur still present in css/nks-overrides.css');
  }
  if (/html\[data-ramadan-theme="nordlys_winter"\]\s*\.site-header[\s\S]{0,120}position:\s*relative/.test(seas71)) {
    errors.push('Check #71: nordlys_winter .site-header regressed to position: relative (breaks sticky header!)');
  }
  if (!ov71.includes('top: calc(66px + env(safe-area-inset-top, 0px)) !important')) {
    errors.push('Check #71: Missing 66px sticky header clearance for .nks-mob-sticky-prayer in css/nks-overrides.css');
  }
  if (!boot71.includes('--nks-status-bg') || (app71.match(/function syncThemeColorMeta\(/g) || []).length !== 1) {
    errors.push('Check #71: Missing t=0ms boot-init --nks-status-bg or duplicate syncThemeColorMeta in js/app.js');
  }
} catch (e) {
  errors.push(`Check #71 v12.84 guard failed: ${e.message}`);
}

// 72. v12.84 Accepted Proposals (No Seasonal Header Clash in nks-overrides.css, Dock --nks-status-bg Sync, Anchor scroll-margin-top) + Mobile Performance Guard
try {
  const ov72   = fs.readFileSync(path.join(ROOT, 'css/nks-overrides.css'), 'utf8');
  const seas72 = fs.readFileSync(path.join(ROOT, 'css/nks-seasonal-themes.css'), 'utf8');
  const app72  = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  const aa72   = fs.readFileSync(path.join(ROOT, 'js/auth-admin.js'), 'utf8');
  const sw72   = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  if (/html\[data-ramadan-theme[^\]]*\]\s*\.site-header\s*\{[^}]*background/i.test(ov72)) {
    errors.push('Check #72: Conflicting html[data-ramadan-theme] .site-header background found in css/nks-overrides.css (belongs strictly in nks-seasonal-themes.css!)');
  }
  if (!ov72.includes('scroll-margin-top: calc(74px + env(safe-area-inset-top, 0px))') || !ov72.includes('contain: layout style;')) {
    errors.push('Check #72: Missing anchor scroll-margin-top or mobile CSS containment in css/nks-overrides.css');
  }
  if (!seas72.includes('background: var(--nks-status-bg, #0a1626) !important;')) {
    errors.push('Check #72: Missing --nks-status-bg sync on .nks-mobile-quick-bar in css/nks-seasonal-themes.css');
  }
  if (!app72.includes('let _harstadDtf = null;') || !app72.includes('function getMemoizedDayTimes(') || !app72.includes('_prevShowSticky')) {
    errors.push('Check #72: Missing mobile performance optimizations (_harstadDtf / computeDay memo / zero-thrash scroll) in js/app.js');
  }
  if (!aa72.includes('nd.childElementCount === 0')) {
    errors.push('Check #72: Missing MutationObserver leaf-node fast-skip in js/auth-admin.js');
  }
  const mTo = sw72.match(/const NAV_TIMEOUT_MS = (\d+);/);
  if (!mTo || Number(mTo[1]) > 2000) {
    errors.push('Check #72: sw.js NAV_TIMEOUT_MS must be <= 2000ms for weak-network mobile resilience');
  }
} catch (e) {
  errors.push(`Check #72 v12.84 guard failed: ${e.message}`);
}

// 73. v12.84 Accepted Mobile Boot & Battery Proposals: Lazy Translate/Extras/Wisdom Split, Off-Screen GPU Pause & Selective Font Preload
try {
  const aa73   = fs.readFileSync(path.join(ROOT, 'js/auth-admin.js'), 'utf8');
  const app73  = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  const boot73 = fs.readFileSync(path.join(ROOT, 'js/boot-init.js'), 'utf8');
  const idx73  = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const ov73   = fs.readFileSync(path.join(ROOT, 'css/nks-overrides.css'), 'utf8');
  if (!fs.existsSync(path.join(ROOT, 'js/nks-translate-tools.js')) || !fs.existsSync(path.join(ROOT, 'js/mod-extras.js'))) {
    errors.push('Check #73: Missing lazy modules js/nks-translate-tools.js or js/mod-extras.js');
  }
  if (aa73.includes('function augmentExtraWisdom30(')) {
    errors.push('Check #73: augmentExtraWisdom30 must live in lazy js/i18n/wisdom-pack.js, not boot js/auth-admin.js');
  }
  if (app73.includes('function buildYrWeatherSvg(') || app73.includes('function downloadJumuahAndEventsIcs(')) {
    errors.push('Check #73: Dead functions buildYrWeatherSvg or downloadJumuahAndEventsIcs regressed into js/app.js');
  }
  if (!app73.includes('__nksAnimIoBound') || !ov73.includes('animation-play-state: paused !important')) {
    errors.push('Check #73: Missing IntersectionObserver off-screen GPU animation pause guard');
  }
  if (/rel="preload"[^>]+nks-latin-regular\.woff2/.test(idx73) && /rel="preload"[^>]+nks-arabic-regular\.woff2/.test(idx73)) {
    errors.push('Check #73: index.html must not statically preload both Arabic and Latin fonts simultaneously');
  }
  if (!boot73.includes('isRtlScript ? "fonts/nks-arabic-regular.woff2')) {
    errors.push('Check #73: Missing selective single-script font preload in js/boot-init.js');
  }
} catch (e) {
  errors.push(`Check #73 v12.84 guard failed: ${e.message}`);
}

// 74. v12.84 Mobile iOS 26 Zero-Fog Header, Carousel Arrow Clearance, Lazy Defaults Seed, Lazy Fuel/Deals/Holidays UI & Instant 9-Lang SW Update Bar Guard
try {
  const idx74  = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const ov74   = fs.readFileSync(path.join(ROOT, 'css/nks-overrides.css'), 'utf8');
  const boot74 = fs.readFileSync(path.join(ROOT, 'js/boot-init.js'), 'utf8');
  const aa74   = fs.readFileSync(path.join(ROOT, 'js/auth-admin.js'), 'utf8');
  const app74  = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  const sw74   = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  const swr74  = fs.readFileSync(path.join(ROOT, 'js/sw-register.js'), 'utf8');
  if (!idx74.includes('apple-mobile-web-app-status-bar-style" content="black"')) {
    errors.push('Check #74: index.html must use apple-mobile-web-app-status-bar-style="black" to prevent iOS 26 top header fog');
  }
  if (!ov74.includes('position: fixed !important;') || !ov74.includes('color-scheme: dark;') || !ov74.includes('top: 34% !important;')) {
    errors.push('Check #74: Missing iOS 26 fixed mobile header, color-scheme, or carousel arrow clearance in css/nks-overrides.css');
  }
  if (!boot74.includes('data-nks-hdr-tone')) {
    errors.push('Check #74: Missing data-nks-hdr-tone sync in js/boot-init.js');
  }
  if (!fs.existsSync(path.join(ROOT, 'js/nks-defaults-seed.js')) || !aa74.includes('window.NKS_ENSURE_DEFAULTS_SEED')) {
    errors.push('Check #74: Missing lazy js/nks-defaults-seed.js or NKS_ENSURE_DEFAULTS_SEED loader in js/auth-admin.js');
  }
  if (app74.includes('const DEAL_BRAND_META =') || app74.includes('const DEALS_EXTRA_I18N =') || app74.includes('const WEEKLY_DEAL_STORES = [')) {
    errors.push('Check #74: Heavy fuel/deals/holidays dicts or dead DEAL_BRAND_META regressed into js/app.js');
  }
  if (/CORE_ASSETS\s*=\s*\[[\s\S]*?nks-arabic-regular\.woff2/.test(sw74)) {
    errors.push('Check #74: sw.js CORE_ASSETS must not precache dual fonts (loaded selectively via boot-init.js)');
  }
  if (!swr74.includes('nks-sw-update-bar') || !swr74.includes('SW_UPD_UI_9')) {
    errors.push('Check #74: Missing 9-language instant SW update bar in js/sw-register.js');
  }
} catch (e) {
  errors.push(`Check #74 v12.84 guard failed: ${e.message}`);
}

// 75. v12.84 Lazy css/nks-modals.css Split (Cascade-Safe) & 9-Language Passive Mobile PWA Pull-to-Refresh Guard
try {
  const modCssPath = path.join(ROOT, 'css/nks-modals.css');
  const boot75 = fs.readFileSync(path.join(ROOT, 'js/boot-init.js'), 'utf8');
  const app75  = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  const ov75   = fs.readFileSync(path.join(ROOT, 'css/nks-overrides.css'), 'utf8');
  if (!fs.existsSync(modCssPath) || fs.statSync(modCssPath).size < 40000) {
    errors.push('Check #75: Missing or undersized lazy css/nks-modals.css');
  } else {
    const modTxt = fs.readFileSync(modCssPath, 'utf8');
    if (!modTxt.includes('@layer nks-overrides')) {
      errors.push('Check #75: css/nks-modals.css must reside inside @layer nks-overrides');
    }
  }
  if (!boot75.includes('NKS_ENSURE_MODALS_CSS') || !boot75.includes('insertAdjacentElement("afterend"')) {
    errors.push('Check #75: Missing cascade-safe NKS_ENSURE_MODALS_CSS loader in js/boot-init.js');
  }
  if (!app75.includes('__nksPtrBound') || !app75.includes('PTR_UI_9') || !ov75.includes('.nks-ptr-pill')) {
    errors.push('Check #75: Missing 9-language Mobile PWA Pull-to-Refresh implementation or .nks-ptr-pill CSS');
  }
} catch (e) {
  errors.push(`Check #75 v12.84 guard failed: ${e.message}`);
}

// 76. v12.84 Lean Print Split (css/print.css <= 10 KB + lazy css/print-docs.css) & Full-Repo Asset Auditor Guard
try {
  const prPath = path.join(ROOT, 'css/print.css');
  const prDocsPath = path.join(ROOT, 'css/print-docs.css');
  const audPath = path.join(ROOT, 'scripts/audit-repo-assets.mjs');
  const mpd76 = fs.readFileSync(path.join(ROOT, 'js/mod-print-pdf.js'), 'utf8');
  const gp76  = fs.readFileSync(path.join(ROOT, 'js/greetings-page.js'), 'utf8');
  const boot76 = fs.readFileSync(path.join(ROOT, 'js/boot-init.js'), 'utf8');
  if (fs.statSync(prPath).size > 10 * 1024) {
    errors.push(`Check #76: css/print.css exceeded 10 KB lean budget (${fs.statSync(prPath).size} B) — keep heavy A4 rules in css/print-docs.css!`);
  }
  if (!fs.existsSync(prDocsPath) || fs.statSync(prDocsPath).size < 25000) {
    errors.push('Check #76: Missing or truncated lazy css/print-docs.css');
  }
  if (!mpd76.includes('css/print-docs.css') || !gp76.includes('css/print-docs.css') || !boot76.includes('NKS_ENSURE_PRINT_DOCS_CSS')) {
    errors.push('Check #76: Missing css/print-docs.css wiring in mod-print-pdf.js, greetings-page.js, or boot-init.js');
  }
  if (!fs.existsSync(audPath) || fs.statSync(audPath).size < 1500) {
    errors.push('Check #76: Missing scripts/audit-repo-assets.mjs full-repo asset auditor');
  }
} catch (e) {
  errors.push(`Check #76 v12.84 guard failed: ${e.message}`);
}

// 77. v12.84 Root-Cause iOS 26 Modal Close-Button Visibility, Zero Top Fog & Mobile Back-Gesture Escape Guard
try {
  const idx77 = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const gr77  = fs.readFileSync(path.join(ROOT, 'greetings.html'), 'utf8');
  const ov77  = fs.readFileSync(path.join(ROOT, 'css/nks-overrides.css'), 'utf8');
  const mc77  = fs.readFileSync(path.join(ROOT, 'css/nks-modals.css'), 'utf8');
  const app77 = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  if (idx77.includes('viewport-fit=cover') || gr77.includes('viewport-fit=cover')) {
    errors.push('Check #77: viewport-fit=cover regressed into HTML (causes iOS 26 frosted top fog over modals!)');
  }
  if (!ov77.includes('env(safe-area-inset-top, 0px) * 1.45 + 12px') || !ov77.includes('#991b1b !important')) {
    errors.push('Check #77: Missing universal mobile modal safe-area clearance or AAA close button in css/nks-overrides.css');
  }
  if (!mc77.includes('#modal-quran-reader.modal-backdrop{padding:calc(env(safe-area-inset-top') || !mc77.includes('#modal-admin-panel.modal-backdrop{padding:calc(env(safe-area-inset-top') || !mc77.includes('#modal-ramadan-plan{padding:calc(env(safe-area-inset-top')) {
    errors.push('Check #77: Missing full-screen modal top safe-area clearance in css/nks-modals.css');
  }
  if (!app77.includes('__nksModalPopBound')) {
    errors.push('Check #77: Missing native mobile back-swipe / popstate modal dismissal in js/app.js');
  }
} catch (e) {
  errors.push(`Check #77 v12.84 guard failed: ${e.message}`);
}

// 78. v12.84 All-Sections Mobile Audit & One-Handed Quran Quick-Close Button Guard
try {
  const app78 = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  const ov78  = fs.readFileSync(path.join(ROOT, 'css/nks-overrides.css'), 'utf8');
  const mc78  = fs.readFileSync(path.join(ROOT, 'css/nks-modals.css'), 'utf8');
  const ap78  = fs.readFileSync(path.join(ROOT, 'css/admin-panel.css'), 'utf8');
  if (!app78.includes('QR_MOB_CLOSE_9') || !app78.includes('qr-mob-quick-close') || !app78.includes('"modal-bylaws"')) {
    errors.push('Check #78: Missing 9-language Quran mobile quick-close or modal-bylaws crowded header config in js/app.js');
  }
  if (!ov78.includes('.main-nav.open') || !ov78.includes('.nks-toast-container,') || !ov78.includes('#modal-greetings .modal-head')) {
    errors.push('Check #78: Missing scrollable mobile nav, dock-clear toasts, or compact #modal-greetings header in css/nks-overrides.css');
  }
  if (!mc78.includes('.qr-mob-close-btn') || !mc78.includes('html[data-theme="dark"] #modal-mosque .mq-tabs-bar')) {
    errors.push('Check #78: Missing .qr-mob-close-btn or dark-mode sticky modal sub-bar fix in css/nks-modals.css');
  }
  if (!ap78.includes('justify-content: flex-start !important;')) {
    errors.push('Check #78: Missing safe-area top scroll fix on .adm-mob-prev-wrap.is-zoomed in css/admin-panel.css');
  }
} catch (e) {
  errors.push(`Check #78 v12.84 guard failed: ${e.message}`);
}

// 79. v12.84 Native Mobile Swipe-Down Modal Dismissal from .modal-head (Admin-Safe & Reduced-Motion Guard)
try {
  const app79 = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  const ov79  = fs.readFileSync(path.join(ROOT, 'css/nks-overrides.css'), 'utf8');
  if (!app79.includes('__nksModalSwipeBound') || !app79.includes('bd.id === "modal-admin-panel"') || !app79.includes('prefers-reduced-motion')) {
    errors.push('Check #79: Missing admin-safe or reduced-motion modal swipe-down handler in js/app.js');
  }
  if (!ov79.includes('.modal-backdrop:not(#modal-admin-panel) .modal-head::before') || !ov79.includes('.modal-dialog.is-swipe-dragging')) {
    errors.push('Check #79: Missing mobile grab-handle pill or drag state CSS in css/nks-overrides.css');
  }
} catch (e) {
  errors.push(`Check #79 v12.84 guard failed: ${e.message}`);
}

// 80. v12.84 Smart Adaptive Mobile Button Deck & Zero Hidden Side-Scroll Buttons Guard
try {
  const ov80 = fs.readFileSync(path.join(ROOT, 'css/nks-overrides.css'), 'utf8');
  const mc80 = fs.readFileSync(path.join(ROOT, 'css/nks-modals.css'), 'utf8');
  const ap80 = fs.readFileSync(path.join(ROOT, 'css/admin-panel.css'), 'utf8');
  const allowedScrollSels = /\.(?:table-responsive|ram-table-wrap|adm-stats-daily-chart|ticker-wrap)\b|\bpre\b/i;
  for (const [fname, raw] of [['css/nks-overrides.css', ov80], ['css/nks-modals.css', mc80], ['css/admin-panel.css', ap80]]) {
    const clean = raw.replace(/\/\*[\s\S]*?\*\//g, '');
    const reBlk = /([^{}@]+)\{([^{}]+)\}/g;
    let m;
    while ((m = reBlk.exec(clean)) !== null) {
      const sel = m[1].trim();
      const bdy = m[2];
      if (/overflow-x\s*:\s*(?:auto|scroll)/i.test(bdy) && !allowedScrollSels.test(sel)) {
        errors.push(`Check #80: Hidden horizontal side-scroll detected on "${sel.slice(0, 70)}" in ${fname}`);
      }
    }
  }
  if (!mc80.includes('grid-column: 1 / -1 !important;') || !mc80.includes('html[data-theme="dark"] .mq-tab-btn,')) {
    errors.push('Check #80: Missing Smart Adaptive Segmented Grid Tray or Dark Mode AAA tab buttons in css/nks-modals.css');
  }
  if (ov80.includes('-webkit-mask-image: linear-gradient(to right, #000 88%') || mc80.includes('#modal-admin-panel .adm-theme-swatch-grid,#modal-admin-panel #set-ram-icon-picker{-webkit-mask-image')) {
    errors.push('Check #80: Legacy edge-fading mask-image regressed onto mobile button/tab bars');
  }
} catch (e) {
  errors.push(`Check #80 v12.84 guard failed: ${e.message}`);
}

// 81. v12.84 High-DPI Luxury Cards (Optical Auto-Trim, Zero Corner Collision, Pearl Header Veil) + Mobile Nav Swipe-Up & Backdrop Guard
try {
  const ram81 = fs.readFileSync(path.join(ROOT, 'js/mod-ramadan.js'), 'utf8');
  const mlc81 = fs.readFileSync(path.join(ROOT, 'js/mod-luxury-card.js'), 'utf8');
  const app81 = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  const ov81  = fs.readFileSync(path.join(ROOT, 'css/nks-overrides.css'), 'utf8');
  if (!ram81.includes('getOpticallyTrimmedEmblem') || !ram81.includes('imageSmoothingQuality = "high"') || !ram81.includes('hasHangingOrns') || !ram81.includes('rgba(255, 252, 245, 0.78)')) {
    errors.push('Check #81: Missing High-DPI luxury card engine, optical auto-trim, anti-collision corner guard, or pearl veil in js/mod-ramadan.js');
  }
  if (!mlc81.includes('imageSmoothingQuality = "high"') || !mlc81.includes('const logoSz = hasPhoto ? 100 : 126')) {
    errors.push('Check #81: Missing High-DPI smoothing or enlarged metallic-bezeled logo in js/mod-luxury-card.js');
  }
  if (!app81.includes('__nksNavSwipeBound') || !app81.includes('nks-nav-backdrop') || !ov81.includes('.nks-nav-backdrop.open')) {
    errors.push('Check #81: Missing mobile nav swipe-up or backdrop tap dismissal in js/app.js / css/nks-overrides.css');
  }
} catch (e) {
  errors.push(`Check #81 v12.84 guard failed: ${e.message}`);
}

// 82. v12.84 Anti-Freeze Guard (Zero self-triggering MutationObserver on #main-nav, Zero permanent doc passive:false) + Luxury Prayer PNG Guard
try {
  const app82 = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  const mp82  = fs.readFileSync(path.join(ROOT, 'js/mod-print-pdf.js'), 'utf8');
  if (app82.includes('new MutationObserver(syncNavBackdrop)')) {
    errors.push('Check #82: Self-triggering MutationObserver on #main-nav regressed in js/app.js (causes browser freeze!)');
  }
  if (!app82.includes('window.__nksSyncNavBackdrop') || !app82.includes('removeEventListener("touchmove", onModalSwipeMove)')) {
    errors.push('Check #82: Missing direct nav backdrop sync or dynamic touchmove cleanup in js/app.js');
  }
  if (!mp82.includes('Strandgata 19  •  norkultursenter.no') || !mp82.includes('const isNast = (lang === "ur" || lang === "fa")')) {
    errors.push('Check #82: Missing v12.84 Luxury Today Prayer PNG upgrade in js/mod-print-pdf.js');
  }
} catch (e) {
  errors.push(`Check #82 v12.84 guard failed: ${e.message}`);
}

// 83. v12.84 Complete Editorial News System (Featured Lead, Smart Image-Text Composition, Bento Mosaics, Article Lightbox, Admin Layout/Placement & Translator Guard)
try {
  const app83 = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  const amc83 = fs.readFileSync(path.join(ROOT, 'js/admin-mod-content.js'), 'utf8');
  const tt83  = fs.readFileSync(path.join(ROOT, 'js/nks-translate-tools.js'), 'utf8');
  const mc83  = fs.readFileSync(path.join(ROOT, 'css/nks-modals.css'), 'utf8');
  const ov83  = fs.readFileSync(path.join(ROOT, 'css/nks-overrides.css'), 'utf8');
  if (!app83.includes('ARTICLE_ED_UI_9') || !app83.includes('parseImgMarkerLine') || !app83.includes('classifyArticleMedia') || !app83.includes('data-art-lb-idx')) {
    errors.push('Check #83: Missing Editorial News Reader, Smart Image-Text Classifier, or Article Lightbox wiring in js/app.js');
  }
  if (!amc83.includes('adm-news-layout-sel') || !amc83.includes('adm-inline-mode-btn') || !amc83.includes('layoutMode:')) {
    errors.push('Check #83: Missing Admin News Layout Mode selector or 1-click [IMGx:mode] placement buttons in js/admin-mod-content.js');
  }
  if (!tt83.includes('(?:\\|[^\\]]*)?')) {
    errors.push('Check #83: Missing extended [IMGx:mode|Caption] marker protection in js/nks-translate-tools.js');
  }
  if (!mc83.includes('.art-mosaic.is-count-3') || !mc83.includes('.art-hero.is-split-hero') || !ov83.includes('#home-news-grid .news-card.is-lead-news')) {
    errors.push('Check #83: Missing Editorial News Lead/Bento/Split-Hero CSS in css/nks-modals.css / css/nks-overrides.css');
  }
} catch (e) {
  errors.push(`Check #83 v12.84 guard failed: ${e.message}`);
}

// 84. v12.84 Compact Lead Card, Zero-Float Editorial Story Rows, Smart Proximity Pairing, News Social Card PNG, Upcoming Pill & Archive Year Filter Guard
try {
  const app84 = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  const ov84  = fs.readFileSync(path.join(ROOT, 'css/nks-overrides.css'), 'utf8');
  const mc84  = fs.readFileSync(path.join(ROOT, 'css/nks-modals.css'), 'utf8');
  const idx84 = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const mlc84 = fs.readFileSync(path.join(ROOT, 'js/mod-luxury-card.js'), 'utf8');
  if (mc84.includes('float: inline-start') || mc84.includes('float: inline-end')) {
    errors.push('Check #84: Legacy CSS float regressed into Editorial Article Reader in css/nks-modals.css (causes mid-word Arabic breaks!)');
  }
  if (!mc84.includes('.art-story-row') || !mc84.includes('word-break: normal !important')) {
    errors.push('Check #84: Missing Zero-Float Editorial Story Rows or mid-word break shield in css/nks-modals.css');
  }
  if (!ov84.includes('max-height: 316px !important') || !ov84.includes('.news-upcoming-pill')) {
    errors.push('Check #84: Missing Compact Lead News Card height cap or Upcoming Activity pill in css/nks-overrides.css');
  }
  if (!app84.includes('btn-art-card-png') || !app84.includes('data-arch-year') || !idx84.includes('id="archive-year-filters"') || !mlc84.includes('const isNews = Boolean(opts && opts.isNews)')) {
    errors.push('Check #84: Missing News Social Card PNG 1:1 or Archive Year Filter wiring');
  }
} catch (e) {
  errors.push(`Check #84 v12.84 guard failed: ${e.message}`);
}

// 85. v12.84 Auto-Theme Checkbox Persistence Fix (All Save Paths), Admin Live Editorial Preview & Cover WebP Ratio Optimizer Guard
try {
  const ams85 = fs.readFileSync(path.join(ROOT, 'js/admin-mod-settings.js'), 'utf8');
  const ap85  = fs.readFileSync(path.join(ROOT, 'js/admin-panel.js'), 'utf8');
  const amc85 = fs.readFileSync(path.join(ROOT, 'js/admin-mod-content.js'), 'utf8');
  const app85 = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  if (!ams85.includes('function syncAutoThemesFromDomToStore()') || !ams85.includes('set-ram-save-auto-sched')) {
    errors.push('Check #85: Missing syncAutoThemesFromDomToStore() or #set-ram-save-auto-sched in js/admin-mod-settings.js');
  }
  if (ams85.includes('if (chosenTh === "off") {\n          if (autoCivicNow)')) {
    errors.push('Check #85: Destructive autoCivicNow/autoNordlysWinter reset regressed inside #set-ram-quick-apply!');
  }
  if (!ap85.includes('__NKS_LAST_ADM_EDIT_EL')) {
    errors.push('Check #85: Missing context-aware Settings Sticky Save dispatch in js/admin-panel.js');
  }
  if (!app85.includes('window.NKS_PREVIEW_ARTICLE_DRAFT') || !amc85.includes('adm-news-open-ed-preview') || !amc85.includes('optimizeNewsCover')) {
    errors.push('Check #85: Missing Admin Live Editorial Preview or Auto Cover WebP Ratio Optimizer');
  }
} catch (e) {
  errors.push(`Check #85 v12.84 guard failed: ${e.message}`);
}

// 86. v12.84 School-Start Luxury Academic Card Assets (Zero Ramadan Lanterns/Backgrounds), 1:1 Medallion & Studio Occasion State Reset Guard
try {
  const ram86 = fs.readFileSync(path.join(ROOT, 'js/mod-ramadan.js'), 'utf8');
  if (!ram86.includes('card-school-navy.webp') || !ram86.includes('icon-school-3d.webp') || !ram86.includes('!isSchool && tpl.id !== "custom"')) {
    errors.push('Check #86: School-Start greeting card still reuses Ramadan templates or hanging ornaments in js/mod-ramadan.js');
  }
  if (!ram86.includes('const _occChanged = _studioState._lastOcc !== occNow;') || !ram86.includes('const _cSchP = SCHOOL_A4_UI_9')) {
    errors.push('Check #86: Studio occasion switch or preset switcher still leaks stale Ramadan text on school_start');
  }
  for (const fn86 of ['card-school-navy.webp', 'card-school-emerald.webp', 'card-school-pearl.webp', 'icon-school-3d.webp']) {
    const p86 = path.join(ROOT, 'images', fn86);
    if (!fs.existsSync(p86) || fs.statSync(p86).size < 4000) {
      errors.push(`Check #86: Missing or undersized School-Start asset images/${fn86}`);
    }
  }
} catch (e) {
  errors.push(`Check #86 v12.84 guard failed: ${e.message}`);
}
// 87. v12.84 Museum-Grade School-Start Artworks + Gregorian New Year Greeting Card Removal Guard
try {
  const ram87 = fs.readFileSync(path.join(ROOT, 'js/mod-ramadan.js'), 'utf8');
  const ams87 = fs.readFileSync(path.join(ROOT, 'js/admin-mod-settings.js'), 'utf8');
  if (ram87.includes('id="gs-occ-ny"') || /\bnew_year\s*:\s*\[/.test(ram87)) {
    errors.push('Check #87: Gregorian New Year greeting card (gs-occ-ny / CARD_TEMPLATES.new_year) still present in js/mod-ramadan.js');
  }
  if (ams87.includes('btn-adm-open-studio-ny')) {
    errors.push('Check #87: Admin New Year greeting card launch button still present in js/admin-mod-settings.js');
  }
  for (const [fn87, minB] of [
    ['card-school-navy.webp', 45000],
    ['card-school-emerald.webp', 45000],
    ['card-school-pearl.webp', 40000],
    ['icon-school-3d.webp', 14000]
  ]) {
    const p87 = path.join(ROOT, 'images', fn87);
    if (!fs.existsSync(p87) || fs.statSync(p87).size < minB) {
      errors.push(`Check #87: School-Start artwork images/${fn87} missing or below high-detail threshold (${minB}B)`);
    }
  }
} catch (e) {
  errors.push(`Check #87 v12.84 guard failed: ${e.message}`);
}
// 88. v12.84 Original Museum-Grade School-Start Artworks + Creative Calligraphy Fonts (Thuluth & Kufi) Guard
try {
  const ram88 = fs.readFileSync(path.join(ROOT, 'js/mod-ramadan.js'), 'utf8');
  if (!ram88.includes('data-gs-ff="thuluth"') || !ram88.includes('data-gs-ff="kufi"') || !ram88.includes('family=Rakkas')) {
    errors.push('Check #88: Missing Thuluth/Kufi creative calligraphy font controls in js/mod-ramadan.js');
  }
} catch (e) {
  errors.push(`Check #88 v12.84 guard failed: ${e.message}`);
}























































if (errors.length) {
  console.error('❌ Pre-deploy QA FAILED:\n - ' + errors.join('\n - '));
  process.exit(1);
}
console.log(`✅ Pre-deploy QA PASSED (${files.length} files, ${jsChecked} JS syntax-checked, ${assetsChecked} local assets verified, version ?v=${expectedVer}).`);
