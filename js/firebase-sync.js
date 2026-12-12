/* ==========================================================================
   NOR KULTURSENTER HARSTAD — REAL-TIME FIREBASE FIRESTORE SYNC (v10.5)
   Project: norkultursenter-harstad (isolated from any other Firebase project)
   - Instant real-time updates across all phones & computers via onSnapshot
   - Sharded collections (nks_public/meta, nks_news/*, nks_gallery/*) to avoid
     Firestore's 1 MB per-document limit even with watermarked photos & PDFs
   - GDPR-Safe: Private member registry (fnr/phone/address) is NEVER synced
     to public collections.
   ========================================================================== */
(function () {
  const FIREBASE_CONFIG = {
    apiKey: "AIzaSyCygQfP8CHEzBMBT9EfvMomL2dFu_SzpBg",
    authDomain: "norkultursenter-harstad.firebaseapp.com",
    projectId: "norkultursenter-harstad",
    storageBucket: "norkultursenter-harstad.firebasestorage.app",
    messagingSenderId: "938274048954",
    appId: "1:938274048954:web:62fb077369da73eda62b83"
  };

  const CLIENT_ID = "cli_" + Math.random().toString(36).slice(2, 10);
  const COL_META = "nks_public";
  const DOC_META = "meta";
  const COL_NEWS = "nks_news";
  const COL_GALLERY = "nks_gallery";

  let db = null;
  let ready = false;
  let pushing = false;
  let pushTimer = null;
  let lastCloudMeta = null;
  let cloudNewsMap = {};
  let cloudGalleryMap = {};
  let hasCloudMeta = false;
  let lastStatus = "connecting"; // connecting | synced | pushing | empty | error
  let lastErrorMsg = "";
  let lastSyncClock = "";
  let activeSyncToast = null;

  function ensureToastContainer() {
    let c = document.getElementById("nks-toast-container");
    if (!c) {
      c = document.createElement("div");
      c.id = "nks-toast-container";
      c.className = "nks-toast-container";
      c.setAttribute("aria-live", "polite");
      document.body.appendChild(c);
    }
    return c;
  }

  function showToast(message, type, durationMs, replaceEl) {
    const container = ensureToastContainer();
    const el = replaceEl && replaceEl.parentNode ? replaceEl : document.createElement("div");
    el.className = "nks-toast toast-" + (type || "info");
    el.innerHTML = `<span></span><button type="button" class="nks-toast-close" aria-label="Close">&times;</button>`;
    el.querySelector("span").textContent = message;
    el.querySelector(".nks-toast-close").addEventListener("click", () => {
      if (el.parentNode) el.parentNode.removeChild(el);
    });
    if (!el.parentNode) container.appendChild(el);
    if (el._hideTimer) clearTimeout(el._hideTimer);
    if (durationMs && durationMs > 0) {
      el._hideTimer = setTimeout(() => {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, durationMs);
    }
    return el;
  }

  window.NKS_TOAST = showToast;

  function getLang() {
    return (window.NKS_UTILS && window.NKS_UTILS.getLang()) || localStorage.getItem("nks_lang") || "nb";
  }

  function updateStatusBadge(state, detail) {
    lastStatus = state;
    if (detail !== undefined) lastErrorMsg = detail;
    const badge = document.getElementById("firebase-sync-badge");
    if (!badge) return;
    const isAr = getLang() === "ar";
    const timeSuffix = lastSyncClock ? ` • ${lastSyncClock}` : "";
    const styles = {
      connecting: { bg: "#e8f1f8", fg: "#0b2239", txt: isAr ? "⏳ جارٍ الاتصال بـ Firebase..." : "⏳ Kobler til Firebase..." },
      synced:     { bg: "#d1fae5", fg: "#065f46", txt: (isAr ? "🟢 متزامن مع Firebase" : "🟢 Synkronisert med Firebase") + timeSuffix },
      pushing:    { bg: "#fef3c7", fg: "#92400e", txt: isAr ? "🔄 جارٍ النشر لجميع الأجهزة..." : "🔄 Synkroniserer til alle enheter..." },
      empty:      { bg: "#e0f2fe", fg: "#075985", txt: isAr ? "☁️ Firebase جاهز — اضغط «مزامنة الكل» للنشر الأول" : "☁️ Firebase klar — klikk Synkroniser alle" },
      error:      { bg: "#fee2e2", fg: "#991b1b", txt: (isAr ? "⚠️ خطأ Firebase: " : "⚠️ Firebase-feil: ") + (detail || "") }
    };
    const st = styles[state] || styles.connecting;
    badge.style.background = st.bg;
    badge.style.color = st.fg;
    badge.textContent = st.txt;
  }

  function sanitizeId(id) {
    return String(id || ("item_" + Date.now())).replace(/[\/.#$\[\]]/g, "_");
  }

  function applyCloudStateToStore() {
    if (!window.NKS_STORE || typeof window.NKS_STORE.applyCloudUpdate !== "function") return;
    if (!hasCloudMeta) return;

    const meta = lastCloudMeta || {};
    const patch = {
      _cloudUpdatedAt: meta.updatedAt || new Date().toISOString()
    };

    if (Array.isArray(meta.ticker)) patch.ticker = meta.ticker;
    if (Array.isArray(meta.customWisdom)) patch.customWisdom = meta.customWisdom;
    if (meta.quranSchool) patch.quranSchool = meta.quranSchool;
    if (Array.isArray(meta.board)) patch.board = meta.board;
    if (meta.settings) patch.settings = meta.settings;
    if (meta.communitySection) patch.communitySection = meta.communitySection;
    if (meta.visibility) patch.visibility = meta.visibility;
    if (meta.staticPages) patch.staticPages = meta.staticPages;
    if (Array.isArray(meta.greetings)) patch.greetings = meta.greetings;

    // Reconstruct ordered news list from sharded nks_news docs
    const newsOrder = Array.isArray(meta.newsOrder) ? meta.newsOrder : [];
    const newsList = [];
    const seenNews = new Set();
    newsOrder.forEach(id => {
      if (cloudNewsMap[id]) {
        newsList.push(cloudNewsMap[id]);
        seenNews.add(id);
      }
    });
    Object.keys(cloudNewsMap).forEach(id => {
      if (!seenNews.has(id)) newsList.push(cloudNewsMap[id]);
    });
    if (newsList.length || newsOrder.length === 0 && meta.hasNewsCollection) {
      patch.news = newsList;
    }

    // Reconstruct ordered gallery photos & videos from sharded nks_gallery docs
    const photoOrder = Array.isArray(meta.photoOrder) ? meta.photoOrder : [];
    const videoOrder = Array.isArray(meta.videoOrder) ? meta.videoOrder : [];
    const photos = [], videos = [];
    const seenGal = new Set();

    photoOrder.forEach(id => {
      const key = "p_" + sanitizeId(id);
      if (cloudGalleryMap[key]) { photos.push(cloudGalleryMap[key]); seenGal.add(key); }
    });
    videoOrder.forEach(id => {
      const key = "v_" + sanitizeId(id);
      if (cloudGalleryMap[key]) { videos.push(cloudGalleryMap[key]); seenGal.add(key); }
    });
    Object.keys(cloudGalleryMap).forEach(k => {
      if (seenGal.has(k)) return;
      const item = cloudGalleryMap[k];
      if (item._kind === "video") videos.push(item);
      else photos.push(item);
    });

    if (meta.hasGalleryCollection) {
      patch.gallery = {
        photos: photos.map(({ _kind, ...rest }) => rest),
        videos: videos.map(({ _kind, ...rest }) => rest)
      };
    }

    window.NKS_STORE.applyCloudUpdate(patch);
  }

  function startListeners() {
    if (!db) return;

    // 1. Listen to meta document (settings, ticker, dhikr, board, communitySection, visibility, quranSchool, staticPages)
    db.collection(COL_META).doc(DOC_META).onSnapshot(
      (doc) => {
        if (doc.exists) {
          hasCloudMeta = true;
          lastCloudMeta = doc.data();
          if (!pushing) {
            applyCloudStateToStore();
            updateStatusBadge("synced");
          }
        } else {
          hasCloudMeta = false;
          updateStatusBadge("empty");
        }
      },
      (err) => {
        console.warn("Firebase meta listener error:", err);
        updateStatusBadge("error", err && err.code ? err.code : "Firestore");
      }
    );

    // 2. Listen to sharded news collection
    db.collection(COL_NEWS).onSnapshot(
      (snap) => {
        const nextMap = {};
        snap.forEach((doc) => {
          const d = doc.data();
          if (d && d.id) nextMap[d.id] = d;
        });
        cloudNewsMap = nextMap;
        if (!pushing && hasCloudMeta) {
          applyCloudStateToStore();
        }
      },
      (err) => {
        console.warn("Firebase news listener error:", err);
      }
    );

    // 3. Listen to sharded gallery collection
    db.collection(COL_GALLERY).onSnapshot(
      (snap) => {
        const nextMap = {};
        snap.forEach((doc) => {
          nextMap[doc.id] = doc.data();
        });
        cloudGalleryMap = nextMap;
        if (!pushing && hasCloudMeta) {
          applyCloudStateToStore();
        }
      },
      (err) => {
        console.warn("Firebase gallery listener error:", err);
      }
    );
  }

  // Push full public store to Firestore (sharded cleanly, GDPR-safe: NEVER pushes members)
  async function pushAllToCloud(showAlertOnSuccess) {
    if (!db || !ready || !window.NKS_STORE) return false;
    const store = window.NKS_STORE.get();
    if (!store) return false;

    pushing = true;
    updateStatusBadge("pushing");
    const isArNow = getLang() === "ar";
    activeSyncToast = showToast(
      isArNow ? "🔄 جارٍ حفظ ومزامنة التعديلات مع السحابة (Firebase)..." : "🔄 Lagrer og synkroniserer til Firebase...",
      "info",
      0,
      activeSyncToast
    );

    try {
      const nowIso = new Date().toISOString();
      const newsArr = Array.isArray(store.news) ? store.news : [];
      const photosArr = (store.gallery && Array.isArray(store.gallery.photos)) ? store.gallery.photos : [];
      const videosArr = (store.gallery && Array.isArray(store.gallery.videos)) ? store.gallery.videos : [];

      // 1. Sync News documents (create/update + delete removed)
      const desiredNewsDocIds = new Set();
      for (const item of newsArr) {
        const docId = sanitizeId(item.id);
        desiredNewsDocIds.add(docId);
        const cleanItem = JSON.parse(JSON.stringify(item));
        const byteLen = new Blob([JSON.stringify(cleanItem)]).size;
        if (byteLen > 950000) {
          // Safeguard: strip oversized PDF/inline if > 950KB so write succeeds and notify user
          const isAr = getLang() === "ar";
          alert(isAr
            ? `تنبيه: حجم الخبر «${(item.title && item.title.ar) || item.id}» يتجاوز 950 كيلوبايت (بسبب صورة أو ملف PDF كبير). يُنصح بتصغير حجم الملف ثم إعادة الحفظ.`
            : `Merk: Innlegget «${(item.title && item.title.nb) || item.id}» overstiger 950 KB (stor PDF/bilde). Reduser filstørrelsen og lagre på nytt.`);
          continue;
        }
        await db.collection(COL_NEWS).doc(docId).set(cleanItem);
        cloudNewsMap[item.id] = cleanItem;
      }

      // Delete news docs removed by admin
      const existingNewsSnap = await db.collection(COL_NEWS).get();
      for (const d of existingNewsSnap.docs) {
        if (!desiredNewsDocIds.has(d.id)) {
          await db.collection(COL_NEWS).doc(d.id).delete();
        }
      }

      // 2. Sync Gallery documents (photos & videos)
      const desiredGalDocIds = new Set();
      for (const p of photosArr) {
        const docId = "p_" + sanitizeId(p.id);
        desiredGalDocIds.add(docId);
        const cleanP = { ...JSON.parse(JSON.stringify(p)), _kind: "photo" };
        if (new Blob([JSON.stringify(cleanP)]).size <= 950000) {
          await db.collection(COL_GALLERY).doc(docId).set(cleanP);
          cloudGalleryMap[docId] = cleanP;
        }
      }
      for (const v of videosArr) {
        const docId = "v_" + sanitizeId(v.id);
        desiredGalDocIds.add(docId);
        const cleanV = { ...JSON.parse(JSON.stringify(v)), _kind: "video" };
        await db.collection(COL_GALLERY).doc(docId).set(cleanV);
        cloudGalleryMap[docId] = cleanV;
      }

      const existingGalSnap = await db.collection(COL_GALLERY).get();
      for (const d of existingGalSnap.docs) {
        if (!desiredGalDocIds.has(d.id)) {
          await db.collection(COL_GALLERY).doc(d.id).delete();
        }
      }

      // 3. Write Meta document (everything else + exact ordering arrays)
      const metaPayload = JSON.parse(JSON.stringify({
        updatedAt: nowIso,
        updatedBy: CLIENT_ID,
        hasNewsCollection: true,
        hasGalleryCollection: true,
        newsOrder: newsArr.map(n => n.id),
        photoOrder: photosArr.map(p => p.id),
        videoOrder: videosArr.map(v => v.id),
        ticker: store.ticker || [],
        customWisdom: store.customWisdom || [],
        quranSchool: store.quranSchool || {},
        board: store.board || [],
        settings: store.settings || {},
        communitySection: store.communitySection || null,
        visibility: store.visibility || null,
        staticPages: store.staticPages || {},
        greetings: store.greetings || []
      }));

      await db.collection(COL_META).doc(DOC_META).set(metaPayload);
      hasCloudMeta = true;
      lastCloudMeta = metaPayload;

      pushing = false;
      const nowTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
      lastSyncClock = nowTime.slice(0, 5);
      updateStatusBadge("synced");
      const isAr = getLang() === "ar";
      activeSyncToast = showToast(
        isAr
          ? `✅ تم النشر والمزامنة بنجاح (${nowTime}) — التحديث ظاهر الآن على الهاتف وجميع الأجهزة.`
          : `✅ Publisert og synkronisert (${nowTime}) — oppdatert på alle mobiler og enheter.`,
        "success",
        6500,
        activeSyncToast
      );
      return true;
    } catch (err) {
      pushing = false;
      console.error("Firebase push error:", err);
      const code = (err && err.code) || (err && err.message) || "error";
      updateStatusBadge("error", code);
      const isArErr = getLang() === "ar";
      activeSyncToast = showToast(
        isArErr
          ? `⚠️ تعذّرت المزامنة مع Firebase (${code}). تحقق من اتصال الإنترنت أو قواعد Firestore Rules.`
          : `⚠️ Synkronisering feilet (${code}). Kontroller internett eller Firestore Rules.`,
        "error",
        10000,
        activeSyncToast
      );
      return false;
    }
  }

  function schedulePush() {
    if (!ready) return;
    if (pushTimer) clearTimeout(pushTimer);
    updateStatusBadge("pushing");
    pushTimer = setTimeout(() => {
      pushAllToCloud(false);
    }, 450);
  }

  function initFirebase() {
    if (typeof window.firebase === "undefined") {
      updateStatusBadge("error", "SDK offline");
      return;
    }
    try {
      const app = window.firebase.apps && window.firebase.apps.length
        ? window.firebase.app()
        : window.firebase.initializeApp(FIREBASE_CONFIG);
      db = window.firebase.firestore(app);
      ready = true;
      updateStatusBadge("connecting");
      startListeners();
    } catch (e) {
      console.error("Firebase init failed:", e);
      updateStatusBadge("error", e.message || "init");
    }
  }

  window.NKS_FIREBASE = {
    isReady: () => ready,
    schedulePush,
    pushAll: (showAlert) => pushAllToCloud(!!showAlert),
    refreshBadge: () => updateStatusBadge(lastStatus, lastErrorMsg)
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initFirebase);
  } else {
    initFirebase();
  }
})();
