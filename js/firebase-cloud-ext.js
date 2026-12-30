/* ==========================================================================
   NOR KULTURSENTER — FIREBASE CLOUD STORAGE & PUB AUDIT EXTENSION (v11.17)
   Companion module loaded right after js/firebase-sync.js (preserves existing config):
     1) Firebase Cloud Storage uploads for heavy images (WebP) & PDFs (public CDN URLs)
     2) One-click connection test & Base64-to-Cloud migration helper
     3) Super-Admin-Only Publications Audit Archive cloud sync (Firestore: nks_pub_audit)
   ========================================================================== */
(function () {
  const PUB_AUDIT_COL = "nks_pub_audit";

  function getFbApp() {
    try {
      if (typeof firebase !== "undefined" && firebase.apps && firebase.apps.length) {
        return firebase.app();
      }
    } catch {}
    return null;
  }

  function getResolvedStorageBucket(customBucket) {
    const cleanCustom = String(customBucket || "").trim().replace(/^gs:\/\//i, "").replace(/\/+$/, "");
    if (cleanCustom) return cleanCustom;
    try {
      const st = window.NKS_STORE && typeof window.NKS_STORE.get === "function" ? window.NKS_STORE.get() : null;
      const saved = String((st && st.settings && st.settings.firebaseStorageBucket) || "").trim().replace(/^gs:\/\//i, "").replace(/\/+$/, "");
      if (saved) return saved;
    } catch {}
    const app = getFbApp();
    if (app && app.options) {
      if (app.options.storageBucket) return String(app.options.storageBucket).trim().replace(/^gs:\/\//i, "");
      if (app.options.projectId) return `${String(app.options.projectId).trim()}.firebasestorage.app`;
    }
    return "";
  }

  function getStorageInstance(customBucket) {
    const app = getFbApp();
    if (!app || typeof firebase.storage !== "function") return null;
    const bucket = getResolvedStorageBucket(customBucket);
    if (!bucket) return null;
    try {
      return app.storage("gs://" + bucket);
    } catch {
      try { return firebase.storage(); } catch { return null; }
    }
  }

  function isFirebaseUserSignedIn() {
    try {
      return !!(typeof firebase !== "undefined" && firebase.auth && firebase.auth().currentUser);
    } catch {
      return false;
    }
  }

  function dataUrlToBlob(dataUrl) {
    const str = String(dataUrl || "");
    const commaIdx = str.indexOf(",");
    if (commaIdx < 0) return null;
    const header = str.slice(0, commaIdx);
    const body = str.slice(commaIdx + 1);
    const m = header.match(/data:([^;]+);base64/i);
    if (!m) return null;
    const mime = m[1].toLowerCase();
    const bin = atob(body);
    const len = bin.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) bytes[i] = bin.charCodeAt(i);
    return { blob: new Blob([bytes], { type: mime }), mime };
  }

  function extFromMime(mime, fallbackName) {
    const m = String(mime || "").toLowerCase();
    if (m.includes("webp")) return "webp";
    if (m.includes("jpeg") || m.includes("jpg")) return "jpg";
    if (m.includes("png")) return "png";
    if (m.includes("pdf")) return "pdf";
    const nm = String(fallbackName || "").toLowerCase();
    const hit = nm.match(/\.([a-z0-9]{2,5})$/);
    return hit ? hit[1] : "bin";
  }

  const ALLOWED_UPLOAD_MIMES = new Set(["image/webp", "image/jpeg", "image/png", "application/pdf"]);
  const MAX_IMAGE_UPLOAD_BYTES = 3 * 1024 * 1024;
  const MAX_PDF_UPLOAD_BYTES = 8 * 1024 * 1024;

  async function uploadStorageFile(fileOrBlob, folderName, customBucket, fileNameHint, onProgress) {
    try {
      if (window.NKS_FIREBASE) window.NKS_FIREBASE.lastUploadError = "";
      if (!fileOrBlob || !isFirebaseUserSignedIn()) {
        if (window.NKS_FIREBASE) window.NKS_FIREBASE.lastUploadError = "auth_required";
        return null;
      }
      const stg = getStorageInstance(customBucket);
      if (!stg) {
        if (window.NKS_FIREBASE) window.NKS_FIREBASE.lastUploadError = "storage_disabled";
        return null;
      }
      const mime = String(fileOrBlob.type || "").toLowerCase().trim();
      if (!ALLOWED_UPLOAD_MIMES.has(mime)) {
        if (window.NKS_FIREBASE) window.NKS_FIREBASE.lastUploadError = "disallowed_mime:" + (mime || "unknown");
        return null;
      }
      const maxBytes = mime === "application/pdf" ? MAX_PDF_UPLOAD_BYTES : MAX_IMAGE_UPLOAD_BYTES;
      if (typeof fileOrBlob.size === "number" && fileOrBlob.size > maxBytes) {
        if (window.NKS_FIREBASE) window.NKS_FIREBASE.lastUploadError = "file_too_large";
        return null;
      }
      const safeFolder = String(folderName || "uploads").replace(/[^a-z0-9_-]/gi, "").toLowerCase() || "uploads";
      const ext = extFromMime(mime, fileNameHint || fileOrBlob.name);
      const fname = `${Date.now()}_${Math.random().toString(36).slice(2, 8)}.${ext}`;
      const path = `nks_uploads/${safeFolder}/${fname}`;
      const ref = stg.ref(path);
      const meta = { contentType: mime, cacheControl: "public, max-age=31536000" };
      const task = ref.put(fileOrBlob, meta);
      if (typeof onProgress === "function" && task && typeof task.on === "function") {
        await new Promise((resolve, reject) => {
          task.on(
            "state_changed",
            (snap) => {
              const tot = snap && snap.totalBytes ? snap.totalBytes : 0;
              const pct = tot > 0 ? Math.min(100, Math.round((snap.bytesTransferred / tot) * 100)) : 0;
              try { onProgress(pct); } catch {}
            },
            (err) => reject(err),
            () => { try { onProgress(100); } catch {} resolve(); }
          );
        });
      } else {
        await task;
      }
      const url = await ref.getDownloadURL();
      return (typeof url === "string" && /^https:\/\//i.test(url)) ? url : null;
    } catch (err) {
      if (window.NKS_FIREBASE) window.NKS_FIREBASE.lastUploadError = String((err && err.message) || err || "upload_failed");
      return null;
    }
  }

  async function uploadDataUrl(dataUrl, folderName, customBucket, fileNameHint, onProgress) {
    try {
      if (typeof dataUrl !== "string" || !dataUrl.startsWith("data:")) return null;
      if (!isFirebaseUserSignedIn()) return null;
      const parsed = dataUrlToBlob(dataUrl);
      if (!parsed || !parsed.blob) return null;
      return await uploadStorageFile(parsed.blob, folderName, customBucket, fileNameHint, onProgress);
    } catch {
      return null;
    }
  }

  async function deleteStorageUrl(httpsUrl, customBucket) {
    try {
      const s = String(httpsUrl || "").trim();
      if (!s || !/^https:\/\/firebasestorage\.googleapis\.com\//i.test(s) || !s.includes("nks_uploads")) {
        return false;
      }
      if (!isFirebaseUserSignedIn()) return false;
      const stg = getStorageInstance(customBucket);
      if (!stg || typeof stg.refFromURL !== "function") return false;
      const ref = stg.refFromURL(s);
      await ref.delete();
      return true;
    } catch {
      return false;
    }
  }

  async function testStorageConnection(customBucket) {
    const bucket = getResolvedStorageBucket(customBucket);
    if (!getFbApp() || typeof firebase.storage !== "function") {
      return { ok: false, bucket, reason: "sdk_missing" };
    }
    if (!isFirebaseUserSignedIn()) {
      return { ok: false, bucket, reason: "not_signed_in" };
    }
    if (!bucket) {
      return { ok: false, bucket: "", reason: "no_bucket" };
    }
    const stg = getStorageInstance(bucket);
    if (!stg) return { ok: false, bucket, reason: "init_failed" };
    const testPath = `nks_uploads/_health/ping_${Date.now()}.webp`;
    try {
      // Tiny valid 1x1 WebP binary (26 bytes) so MIME rule image/* passes cleanly
      const tinyWebp = new Uint8Array([
        82,73,70,70,26,0,0,0,87,69,66,80,86,80,56,32,
        14,0,0,0,48,1,0,157,1,42,1,0,1,0,2,0,52,37,164,0,3,112,0,254,251,253,80,0
      ]);
      const blob = new Blob([tinyWebp], { type: "image/webp" });
      const ref = stg.ref(testPath);
      await ref.put(blob, { contentType: "image/webp" });
      const dlUrl = await ref.getDownloadURL();
      try { await ref.delete(); } catch {}
      return { ok: true, bucket, url: dlUrl };
    } catch (err) {
      return { ok: false, bucket, reason: String((err && (err.code || err.message)) || "upload_denied") };
    }
  }

  // ---- SUPER-ADMIN PUBLICATIONS AUDIT ARCHIVE CLOUD SYNC (Firestore: nks_pub_audit) ----
  function getDb() {
    try {
      if (getFbApp() && typeof firebase.firestore === "function") return firebase.firestore();
    } catch {}
    return null;
  }

  async function pushPubAuditEntry(entry) {
    try {
      if (!entry || !isFirebaseUserSignedIn()) return false;
      const db = getDb();
      if (!db) return false;
      const docId = String(entry.id || ("pa_" + Date.now().toString(36)));
      const payload = {
        id: docId,
        ts: String(entry.ts || ""),
        createdAtMs: Number(entry.createdAtMs) || Date.now(),
        user: String(entry.user || "admin").slice(0, 80),
        username: String(entry.username || "admin").slice(0, 80),
        action: String(entry.action || "edit").slice(0, 24),
        section: String(entry.section || "news").slice(0, 32),
        title: String(entry.title || "").slice(0, 160),
        itemId: String(entry.itemId || "").slice(0, 80),
        detail: String(entry.detail || "").slice(0, 200)
      };
      await db.collection(PUB_AUDIT_COL).doc(docId).set(payload);
      return true;
    } catch {
      return false;
    }
  }

  async function fetchPubAuditCloud(maxItems) {
    try {
      if (!isFirebaseUserSignedIn()) return { ok: false, items: [], reason: "not_signed_in" };
      const db = getDb();
      if (!db) return { ok: false, items: [], reason: "no_db" };
      const snap = await db.collection(PUB_AUDIT_COL)
        .orderBy("createdAtMs", "desc")
        .limit(Math.min(500, Math.max(50, Number(maxItems) || 500)))
        .get();
      const items = [];
      snap.forEach(doc => {
        const d = doc.data();
        if (d && d.id) items.push(d);
      });
      return { ok: true, items };
    } catch (err) {
      return { ok: false, items: [], reason: String((err && (err.code || err.message)) || "read_denied") };
    }
  }

  async function clearPubAuditCloud() {
    try {
      if (!isFirebaseUserSignedIn()) return false;
      const db = getDb();
      if (!db) return false;
      const snap = await db.collection(PUB_AUDIT_COL).limit(450).get();
      if (snap.empty) return true;
      const batch = db.batch();
      snap.forEach(doc => batch.delete(doc.ref));
      await batch.commit();
      return true;
    } catch {
      return false;
    }
  }

  async function deletePubAuditByIdsCloud(idsArr) {
    try {
      if (!Array.isArray(idsArr) || !idsArr.length || !isFirebaseUserSignedIn()) return 0;
      const db = getDb();
      if (!db) return 0;
      const cleanIds = idsArr.map(x => String(x || "").trim()).filter(Boolean).slice(0, 450);
      if (!cleanIds.length) return 0;
      const batch = db.batch();
      cleanIds.forEach(id => batch.delete(db.collection(PUB_AUDIT_COL).doc(id)));
      await batch.commit();
      return cleanIds.length;
    } catch {
      return 0;
    }
  }

  const STATS_COL = "nks_stats";

  async function fetchVisitorStatsCloud() {
    try {
      if (!isFirebaseUserSignedIn()) return { ok: false, summary: null, months: [], reason: "not_signed_in" };
      const db = getDb();
      if (!db) return { ok: false, summary: null, months: [], reason: "no_db" };
      const snap = await db.collection(STATS_COL).get();
      let summary = null;
      let encTopics = null;
      let subSections = null;
      const months = [];
      const encMonths = {};
      const subMonths = {};
      snap.forEach((doc) => {
        const d = doc.data() || {};
        if (doc.id === "summary") {
          summary = d;
        } else if (doc.id === "enc_topics") {
          encTopics = d;
        } else if (doc.id === "sub_sections") {
          subSections = d;
        } else if (/^m_\d{4}-\d{2}$/.test(doc.id)) {
          months.push({ id: doc.id, month: doc.id.slice(2), data: d });
        } else if (/^et_\d{4}-\d{2}$/.test(doc.id)) {
          encMonths[doc.id.slice(3)] = d;
        } else if (/^ss_\d{4}-\d{2}$/.test(doc.id)) {
          subMonths[doc.id.slice(3)] = d;
        }
      });
      months.sort((a, b) => b.month.localeCompare(a.month));
      return { ok: true, summary: summary || {}, months, encTopics: encTopics || {}, encMonths, subSections: subSections || {}, subMonths };
    } catch (err) {
      return { ok: false, summary: null, months: [], reason: String((err && (err.code || err.message)) || "read_denied") };
    }
  }

  async function resetVisitorStatsCloud() {
    try {
      if (!isFirebaseUserSignedIn()) return false;
      const db = getDb();
      if (!db) return false;
      const snap = await db.collection(STATS_COL).limit(200).get();
      if (snap.empty) return true;
      const batch = db.batch();
      snap.forEach((doc) => batch.delete(doc.ref));
      await batch.commit();
      return true;
    } catch {
      return false;
    }
  }

  
  // Optional Firebase App Check (reCAPTCHA v3) Readiness Hook
  // Activates automatically when window.NKS_FIREBASE_APP_CHECK_KEY is defined and firebase.appCheck is loaded.
  function initAppCheck(siteKey) {
    try {
      const key = String(siteKey || (typeof window !== "undefined" && window.NKS_FIREBASE_APP_CHECK_KEY) || "").trim();
      if (!key) return false;
      const app = getFbApp();
      if (!app || typeof firebase === "undefined" || typeof firebase.appCheck !== "function") return false;
      if (window.__NKS_APP_CHECK_ACTIVATED) return true;
      firebase.appCheck(app).activate(key, true);
      window.__NKS_APP_CHECK_ACTIVATED = true;
      return true;
    } catch {
      return false;
    }
  }

  function attachExtensions() {
    window.NKS_FIREBASE = window.NKS_FIREBASE || {};
    window.NKS_FIREBASE.getResolvedStorageBucket = getResolvedStorageBucket;
    window.NKS_FIREBASE.uploadStorageFile = uploadStorageFile;
    window.NKS_FIREBASE.uploadDataUrl = uploadDataUrl;
    window.NKS_FIREBASE.deleteStorageUrl = deleteStorageUrl;
    window.NKS_FIREBASE.testStorageConnection = testStorageConnection;
    window.NKS_FIREBASE.pushPubAuditEntry = pushPubAuditEntry;
    window.NKS_FIREBASE.fetchPubAuditCloud = fetchPubAuditCloud;
    window.NKS_FIREBASE.clearPubAuditCloud = clearPubAuditCloud;
    window.NKS_FIREBASE.deletePubAuditByIdsCloud = deletePubAuditByIdsCloud;
    window.NKS_FIREBASE.isFirebaseSignedIn = isFirebaseUserSignedIn;
    window.NKS_FIREBASE.fetchVisitorStatsCloud = fetchVisitorStatsCloud;
    window.NKS_FIREBASE.resetVisitorStatsCloud = resetVisitorStatsCloud;
    window.NKS_FIREBASE.initAppCheck = initAppCheck;
    initAppCheck();
    window.NKS_FIREBASE.cloudExtVersion = "12.47";
  }

  attachExtensions();
  // Re-attach cleanly after DOMContentLoaded in case firebase-sync.js overwrote window.NKS_FIREBASE
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", attachExtensions);
  }
  setTimeout(attachExtensions, 400);
})();
