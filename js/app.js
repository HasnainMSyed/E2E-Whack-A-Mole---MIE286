// ── SCREEN MANAGEMENT ──────────────────────────────────────────────────
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

// ── APP STATE ──────────────────────────────────────────────────────────
// currentTheme is 'default' unless the test-themes checkbox is checked.
// beatMode is auto-determined from the last Default run (no manual toggle).
let currentTheme = 'default';

// ── HOME SCREEN: refresh displayed info ───────────────────────────────
async function refreshHome() {
  const isTest = currentTheme !== 'default';
  document.getElementById('experiment-info').style.display = isTest ? 'none' : '';

  if (!isTest) {
    // Show placeholder while waiting for Firestore count
    document.getElementById('exp-number').textContent = '…';
    document.getElementById('exp-mode').textContent   = '…';

    const expNum  = await getNextExperimentNumber();
    const expMode = beatModeForExperiment(expNum);
    document.getElementById('exp-number').textContent = `#${expNum}`;
    document.getElementById('exp-mode').textContent   =
      expMode === 'on-beat' ? 'On-Beat' : 'Off-Beat';
  }
}

// ── TEST-THEMES CHECKBOX ───────────────────────────────────────────────
const testCheckbox  = document.getElementById('test-themes-checkbox');
const testSection   = document.getElementById('test-section');
const testRadios    = document.querySelectorAll('input[name="test-theme"]');

testCheckbox.addEventListener('change', () => {
  const checked = testCheckbox.checked;
  testSection.classList.toggle('visible', checked);

  if (checked) {
    // Pick the currently selected radio
    const selected = document.querySelector('input[name="test-theme"]:checked');
    currentTheme = selected ? selected.value : 'duck';
  } else {
    currentTheme = 'default';
  }
  refreshHome();
});

testRadios.forEach(radio => {
  radio.addEventListener('change', () => {
    if (testCheckbox.checked) {
      currentTheme = radio.value;
      refreshHome();
    }
  });
});

// ── START BUTTON ───────────────────────────────────────────────────────
document.getElementById('start-btn').addEventListener('click', async () => {
  let beatMode       = 'on-beat';
  let experimentNumber = null;

  if (currentTheme === 'default') {
    experimentNumber = await getNextExperimentNumber();
    beatMode         = beatModeForExperiment(experimentNumber);
  }

  showScreen('game-screen');
  startGame(currentTheme, beatMode, experimentNumber);
});

// ── TEST AUDIO ─────────────────────────────────────────────────────────
// Always plays Assets0 success sound regardless of theme
document.getElementById('test-audio-btn').addEventListener('click', () => {
  playSound('Assets0/Sounds/success.mp3');
  document.getElementById('test-audio-text').classList.remove('hidden');
});

// ── BACK TO HOME FROM RANKING ──────────────────────────────────────────
document.getElementById('back-home-from-ranking').addEventListener('click', () => {
  // Reset to default theme; uncheck test-themes box
  currentTheme = 'default';
  testCheckbox.checked = false;
  testSection.classList.remove('visible');
  document.getElementById('test-audio-text').classList.add('hidden');
  refreshHome();
  showScreen('home-screen');
});

// ── RANKING SCREEN ─────────────────────────────────────────────────────
// Only Default-theme runs appear in the ranking.
// Called after saveRun() so the current run is already in Firestore.
async function displayRankingScreen(currentRun) {
  const list = document.getElementById('ranking-list');

  // Test run — show a note then bail (no Default ranking to show)
  if (currentRun.isTest) {
    list.innerHTML = '<p class="no-runs-text">Test run complete — not included in rankings.</p>';
    return;
  }

  // Show loading state while Firestore responds
  list.innerHTML = '<p class="no-runs-text loading-text">Loading rankings…</p>';

  const sorted = await getRankedDefaultRuns();
  list.innerHTML = '';

  if (sorted.length === 0) {
    list.innerHTML = '<p class="no-runs-text">No experiments recorded yet.</p>';
    return;
  }

  const myRank = sorted.findIndex(r => r.id === currentRun.id);

  sorted.slice(0, 5).forEach((run, i) => {
    list.appendChild(makeRankRow(i + 1, run, run.id === currentRun.id));
  });

  // Current run is outside top-5 — show ellipsis + its actual rank
  if (myRank >= 5) {
    const dots = document.createElement('div');
    dots.className   = 'ranking-row ellipsis';
    dots.textContent = '···';
    list.appendChild(dots);
    list.appendChild(makeRankRow(myRank + 1, currentRun, true));
  }
}

function makeRankRow(rank, run, isCurrent) {
  const row       = document.createElement('div');
  row.className   = 'ranking-row' + (isCurrent ? ' current-run' : '');

  const expLabel  = run.experimentNumber ? `Experiment #${run.experimentNumber}` : '—';
  const modeLabel = run.beatMode === 'on-beat' ? 'On-Beat' : 'Off-Beat';

  row.innerHTML = `
    <span class="rank">#${rank}</span>
    <span class="run-meta">${expLabel} &nbsp;·&nbsp; ${modeLabel}</span>
    <span class="score-text">${run.score} pts</span>`;
  return row;
}

// ── INIT ───────────────────────────────────────────────────────────────
refreshHome();
