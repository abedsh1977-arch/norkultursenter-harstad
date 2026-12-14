import fs from 'node:fs';
import path from 'node:path';

const STATIONS = [
  { id: 'fs_unox_seljestad', name: 'Uno-X Seljestad' },
  { id: 'fs_circlek_harstad', name: 'Circle K Harstad' },
  { id: 'fs_yx_harstad', name: 'YX Harstad' },
  { id: 'fs_st1_bergseng', name: 'ST1 Bergseng' },
  { id: 'fs_st1_asby', name: 'ST1 Åsby' },
  { id: 'fs_circlek_kanebogen', name: 'Circle K Kanebogen' }
];

function isValidPrice(v) {
  return typeof v === 'number' && Number.isFinite(v) && v >= 12 && v <= 45;
}

async function signInWithEmailPassword(apiKey, email, password) {
  const url = `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${encodeURIComponent(apiKey)}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, returnSecureToken: true })
  });
  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`Firebase Auth failed (${res.status}): ${txt}`);
  }
  return res.json();
}

async function getFirestoreDoc(projectId, idToken, stationId) {
  const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/(default)/documents/nks_fuel/${encodeURIComponent(stationId)}`;
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${idToken}` }
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Firestore GET failed for ${stationId}: ${res.status}`);
  return res.json();
}

function parseFieldNum(fields, key) {
  const f = fields && fields[key];
  if (!f) return null;
  if (typeof f.doubleValue === 'number') return f.doubleValue;
  if (typeof f.integerValue === 'string') return Number(f.integerValue);
  return null;
}

async function patchFirestoreDoc(projectId, idToken, stationId, payload) {
  const mask = 'updateMask.fieldPath=diesel&updateMask.fieldPath=petrol95&updateMask.fieldPath=updatedAt&updateMask.fieldPath=updatedBy';
  const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/(default)/documents/nks_fuel/${encodeURIComponent(stationId)}?${mask}`;
  const body = {
    fields: {
      diesel: { doubleValue: payload.diesel },
      petrol95: { doubleValue: payload.petrol95 },
      updatedAt: { stringValue: payload.updatedAt },
      updatedBy: { stringValue: payload.updatedBy }
    }
  };
  const res = await fetch(url, {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${idToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(body)
  });
  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`Firestore PATCH failed for ${stationId} (${res.status}): ${txt}`);
  }
}

async function loadFeedOverrides() {
  const feedUrl = (process.env.FUEL_FEED_URL || '').trim();
  if (feedUrl) {
    const res = await fetch(feedUrl, { headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error(`FUEL_FEED_URL failed: ${res.status}`);
    const data = await res.json();
    return Array.isArray(data) ? data : (data.stations || []);
  }
  const localPath = path.resolve('scripts/fuel-feed.json');
  if (fs.existsSync(localPath)) {
    const raw = JSON.parse(fs.readFileSync(localPath, 'utf8'));
    return Array.isArray(raw) ? raw : (raw.stations || []);
  }
  return [];
}

async function main() {
  const projectId = (process.env.FIREBASE_PROJECT_ID || '').trim();
  const apiKey = (process.env.FIREBASE_WEB_API_KEY || '').trim();
  const email = (process.env.FUEL_ADMIN_EMAIL || '').trim();
  const password = (process.env.FUEL_ADMIN_PASSWORD || '').trim();
  const dryRun = String(process.env.FUEL_DRY_RUN || 'false').toLowerCase() === 'true';

  if (!projectId || !apiKey || !email || !password) {
    throw new Error('Missing required GitHub Secrets: FIREBASE_PROJECT_ID, FIREBASE_WEB_API_KEY, FUEL_ADMIN_EMAIL, FUEL_ADMIN_PASSWORD');
  }

  const feedRows = await loadFeedOverrides();
  const feedMap = new Map();
  for (const row of feedRows) {
    if (row && row.id) feedMap.set(String(row.id), row);
  }

  const auth = await signInWithEmailPassword(apiKey, email, password);
  const nowIso = new Date().toISOString();
  let updatedCount = 0;

  for (const st of STATIONS) {
    const override = feedMap.get(st.id);
    if (!override) {
      console.log(`Skip ${st.name}: no feed entry`);
      continue;
    }
    const diesel = Number(override.diesel);
    const petrol95 = Number(override.petrol95);
    if (!isValidPrice(diesel) || !isValidPrice(petrol95)) {
      console.warn(`Skip ${st.name}: out-of-range price`, { diesel, petrol95 });
      continue;
    }

    const existing = await getFirestoreDoc(projectId, auth.idToken, st.id);
    const prevDiesel = existing ? parseFieldNum(existing.fields, 'diesel') : null;
    const prevPetrol = existing ? parseFieldNum(existing.fields, 'petrol95') : null;

    if (prevDiesel === diesel && prevPetrol === petrol95) {
      console.log(`Unchanged ${st.name}: diesel=${diesel}, petrol95=${petrol95}`);
      continue;
    }

    if (dryRun) {
      console.log(`[DRY RUN] Would update ${st.name}: diesel=${diesel}, petrol95=${petrol95}`);
      continue;
    }

    await patchFirestoreDoc(projectId, auth.idToken, st.id, {
      diesel,
      petrol95,
      updatedAt: nowIso,
      updatedBy: 'GitHubActions'
    });
    updatedCount++;
    console.log(`Updated ${st.name}: diesel=${diesel}, petrol95=${petrol95}`);
  }

  console.log(`Done. Updated ${updatedCount} station(s).`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
