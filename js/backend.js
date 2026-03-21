// ── BACKEND ────────────────────────────────────────────────────────────
//
// Strategy:
//   • Default runs  → saved to Firestore (shared rankings) + localStorage (fallback)
//   • Test runs     → saved to localStorage only; never sent to server
//
// If FIREBASE_READY is false (config not set / offline), everything falls back
// to localStorage transparently — the rest of the app is unaffected.

const STORAGE_KEY = 'mie286_runs';

// ── SAVE ───────────────────────────────────────────────────────────────

// Returns a Promise. Await it in endGame() so ranking is populated correctly.
async function saveRun(runData) {
  // Always save locally (ensures experiment number / beat mode work offline
  // and gives an instant fallback if Firestore is unavailable)
  _localSave(runData);

  // Default (main experiment) runs also go to Firestore
  if (!runData.isTest && FIREBASE_READY && db) {
    try {
      await db.collection('runs').add(runData);
    } catch (e) {
      console.warn('[backend] Firestore save failed (local copy kept):', e);
    }
  }
}

// ── READ: async (Firestore → localStorage fallback) ───────────────────

// Returns all Default runs sorted by score desc.
// Used by the ranking screen — awaited after saveRun() so the just-saved
// run is already in Firestore when we read it back.
async function getRankedDefaultRuns() {
  if (FIREBASE_READY && db) {
    try {
      const snapshot = await db.collection('runs').get();
      return snapshot.docs
        .map(d => ({ ...d.data(), firestoreId: d.id }))
        .sort((a, b) => b.score - a.score);
    } catch (e) {
      console.warn('[backend] Firestore read failed, using localStorage:', e);
    }
  }
  // Fallback
  return getDefaultRuns().sort((a, b) => b.score - a.score);
}

// ── EXPERIMENT NUMBER + BEAT MODE ──────────────────────────────────────
// The experiment number is the global count across ALL devices (from Firestore),
// so the on-beat / off-beat alternation is consistent regardless of which
// device or person plays next.
//
// Odd  experiment number → on-beat
// Even experiment number → off-beat

async function getNextExperimentNumber() {
  if (FIREBASE_READY && db) {
    try {
      const snapshot = await db.collection('runs').get();
      return snapshot.size + 1;
    } catch (e) {
      console.warn('[backend] Could not read experiment count from Firestore:', e);
    }
  }
  // Fallback: count local default runs
  return _localGetAll().filter(r => r.theme === 'default').length + 1;
}

function beatModeForExperiment(expNum) {
  return expNum % 2 === 1 ? 'on-beat' : 'off-beat';
}

// Kept for any local-only reads (e.g. ranking fallback)
function getDefaultRuns() {
  return _localGetAll().filter(r => r.theme === 'default');
}

// ── LOCAL STORAGE HELPERS ──────────────────────────────────────────────

function _localSave(runData) {
  const runs = _localGetAll();
  runs.push(runData);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(runs));
  } catch (e) {
    console.warn('[backend] localStorage save failed:', e);
  }
}

function _localGetAll() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function resetAllRuns() {
  localStorage.removeItem(STORAGE_KEY);
}
