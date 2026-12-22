#!/usr/bin/env node
/**
 * Nor Kultursenter Harstad — Isolated FX Rates Sync (Secret-Key Ready)
 * Updates `data/fx-rates.json` safely without exposing any API key to browsers.
 *
 * Priority:
 *  1) Custom API via GitHub Actions Secrets:
 *       - FX_API_URL (e.g. https://api.example.com/latest?base=NOK)
 *       - FX_API_KEY (optional secret token)
 *       - FX_API_HEADER (optional header name, default: "Authorization")
 *       - FX_API_HEADER_PREFIX (optional prefix, default: "Bearer ")
 *  2) Default Free Official Source: Norges Bank SDMX-JSON API (no key needed)
 *  3) Fallback: Frankfurter (European Central Bank)
 */
import fs from 'node:fs';
import path from 'node:path';

const OUT_PATH = path.resolve('data/fx-rates.json');
const DRY_RUN = String(process.env.FX_DRY_RUN || 'false').toLowerCase() === 'true';

function isValidRate(v) {
  return typeof v === 'number' && Number.isFinite(v) && v > 1 && v < 50;
}

function parseNorgesBank(json) {
  const root = (json && json.data) || json;
  if (!root || !root.dataSets || !root.dataSets[0] || !root.structure) return null;
  const seriesMap = root.dataSets[0].series || {};
  const dims = root.structure.dimensions || {};
  const seriesDims = Array.isArray(dims.series) ? dims.series : [];
  const obsDims = Array.isArray(dims.observation) ? dims.observation : [];
  const baseIdx = seriesDims.findIndex(d => d && d.id === 'BASE_CUR');
  if (baseIdx < 0) return null;
  const baseVals = seriesDims[baseIdx].values || [];
  const seriesAttrs = (root.structure.attributes && Array.isArray(root.structure.attributes.series)) ? root.structure.attributes.series : [];
  const unitMultIdx = seriesAttrs.findIndex(a => a && a.id === 'UNIT_MULT');
  const unitMultVals = unitMultIdx >= 0 ? (seriesAttrs[unitMultIdx].values || []) : [];
  const timeDim = obsDims.find(d => d && d.id === 'TIME_PERIOD') || obsDims[0];
  const timeVals = (timeDim && Array.isArray(timeDim.values)) ? timeDim.values : [];

  const out = { USD: null, EUR: null, date: '' };
  for (const [seriesKey, sObj] of Object.entries(seriesMap)) {
    const curObj = baseVals[Number(seriesKey.split(':')[baseIdx])];
    const curCode = curObj && curObj.id;
    if (curCode !== 'USD' && curCode !== 'EUR') continue;
    const obs = (sObj && sObj.observations) || {};
    const obsKeys = Object.keys(obs);
    if (!obsKeys.length) continue;
    const lastKey = obsKeys[obsKeys.length - 1];
    const rawVal = Array.isArray(obs[lastKey]) ? Number(obs[lastKey][0]) : Number(obs[lastKey]);
    if (!Number.isFinite(rawVal) || rawVal <= 0) continue;
    let divisor = 1;
    if (unitMultIdx >= 0 && Array.isArray(sObj.attributes)) {
      const multObj = unitMultVals[Number(sObj.attributes[unitMultIdx])];
      const exp = multObj && Number(multObj.id);
      if (Number.isFinite(exp) && exp > 0) divisor = Math.pow(10, exp);
    }
    out[curCode] = Math.round((rawVal / divisor) * 100) / 100;
    const tObj = timeVals[Number(lastKey)];
    if (tObj && tObj.id && (!out.date || tObj.id > out.date)) out.date = tObj.id;
  }
  return (isValidRate(out.USD) && isValidRate(out.EUR)) ? out : null;
}

async function fetchCustomSecretApi() {
  const url = (process.env.FX_API_URL || '').trim();
  if (!url) return null;
  const apiKey = (process.env.FX_API_KEY || '').trim();
  const hdrName = (process.env.FX_API_HEADER || 'Authorization').trim();
  const hdrPrefix = process.env.FX_API_HEADER_PREFIX !== undefined ? process.env.FX_API_HEADER_PREFIX : 'Bearer ';
  const headers = { Accept: 'application/json' };
  if (apiKey && hdrName) headers[hdrName] = `${hdrPrefix}${apiKey}`;
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`FX_API_URL HTTP ${res.status}`);
  const j = await res.json();
  const rates = j.rates || j.conversion_rates || j.data || {};
  let usd = Number(rates.USD);
  let eur = Number(rates.EUR);
  // If API returns foreign-per-1-NOK (values < 1), invert to NOK-per-1-foreign
  if (usd > 0 && usd < 1) usd = 1 / usd;
  if (eur > 0 && eur < 1) eur = 1 / eur;
  usd = Math.round(usd * 100) / 100;
  eur = Math.round(eur * 100) / 100;
  if (!isValidRate(usd) || !isValidRate(eur)) throw new Error('Custom FX API returned out-of-range rates');
  return {
    USD: usd,
    EUR: eur,
    date: String(j.date || new Date().toISOString().slice(0, 10)).slice(0, 10),
    source: String(process.env.FX_SOURCE_LABEL || j.source || 'Configured FX Feed')
  };
}

async function main() {
  let result = null;
  try {
    result = await fetchCustomSecretApi();
  } catch (e) {
    console.warn('Custom FX secret API skipped/failed:', e.message);
  }

  if (!result) {
    try {
      const nbRes = await fetch('https://data.norges-bank.no/api/data/EXR/B.USD+EUR.NOK.SP?format=sdmx-json&lastNObservations=1&locale=en', { headers: { Accept: 'application/json' } });
      if (nbRes.ok) {
        const parsed = parseNorgesBank(await nbRes.json());
        if (parsed) result = { ...parsed, source: 'Norges Bank' };
      }
    } catch (e) {
      console.warn('Norges Bank fetch failed:', e.message);
    }
  }

  if (!result) {
    const ecbRes = await fetch('https://api.frankfurter.app/latest?from=NOK&to=USD,EUR', { headers: { Accept: 'application/json' } });
    if (ecbRes.ok) {
      const j = await ecbRes.json();
      if (j && j.rates && j.rates.USD && j.rates.EUR) {
        result = {
          USD: Math.round((1 / j.rates.USD) * 100) / 100,
          EUR: Math.round((1 / j.rates.EUR) * 100) / 100,
          date: String(j.date || new Date().toISOString().slice(0, 10)).slice(0, 10),
          source: 'Frankfurter (ECB)'
        };
      }
    }
  }

  if (!result || !isValidRate(result.USD) || !isValidRate(result.EUR)) {
    throw new Error('Could not obtain valid USD/EUR rates from any source');
  }

  let prev = null;
  if (fs.existsSync(OUT_PATH)) {
    try { prev = JSON.parse(fs.readFileSync(OUT_PATH, 'utf8')); } catch {}
  }
  const unchanged = prev && prev.rates && prev.rates.USD === result.USD && prev.rates.EUR === result.EUR && prev.date === result.date;
  if (unchanged) {
    console.log(`FX rates unchanged (${result.date}): USD=${result.USD}, EUR=${result.EUR}`);
    return;
  }

  const nextPayload = {
    base: 'NOK',
    date: result.date,
    updatedAt: new Date().toISOString(),
    source: result.source,
    advisory: true,
    rates: {
      USD: result.USD,
      EUR: result.EUR
    }
  };

  if (DRY_RUN) {
    console.log('[DRY RUN] Would write data/fx-rates.json:', JSON.stringify(nextPayload, null, 2));
    return;
  }

  fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
  fs.writeFileSync(OUT_PATH, JSON.stringify(nextPayload, null, 2) + '\n', 'utf8');
  console.log(`Updated data/fx-rates.json (${result.source} • ${result.date}): USD=${result.USD}, EUR=${result.EUR}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
