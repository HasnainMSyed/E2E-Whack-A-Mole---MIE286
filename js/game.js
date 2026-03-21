// ── GAME CONSTANTS ─────────────────────────────────────────────────────
const TARGET_SIZE       = 75;   // px  — roughly thumb size, square
const TARGET_VISIBLE_MS = 1000; // ms  — how long a target stays if not clicked
const HIT_DISPLAY_MS    = 350;  // ms  — how long the hit/fail sprite shows before disappearing
const OVERLAP_GAP       = 8;    // px  — minimum gap between two targets

// ── GAME STATE ─────────────────────────────────────────────────────────
let activeTargets   = [];   // { el, x, y, type, clicked, autoRemoveId, spawnTime }
let pendingTimeouts = [];   // IDs for all scheduled spawns
let bgMusic         = null;
let runData         = null;
let gameActive      = false;

// ── ENTRY POINT ────────────────────────────────────────────────────────
// experimentNumber is passed in for Default theme runs; null for test runs.
function startGame(theme, beatMode, experimentNumber) {
  activeTargets   = [];
  pendingTimeouts = [];
  gameActive      = false;

  runData = {
    id:               Date.now(),   // unique run identifier
    theme,
    beatMode,
    experimentNumber: experimentNumber ?? null,
    isTest:           theme !== 'default',
    score:            0,
    molesHit:        [],  // { gameX, gameY, centerX, centerY, tapX, tapY, distance, reactionMs }
    molesMissed:     [],  // { gameX, gameY, centerX, centerY }
    bombsTriggered:  [],  // { gameX, gameY, centerX, centerY, tapX, tapY, distance, reactionMs }
    bombsDodged:     [],  // { gameX, gameY, centerX, centerY }
  };

  const gameArea = document.getElementById('game-area');
  gameArea.innerHTML = '';
  gameArea.style.backgroundImage = `url('${ASSETS[theme].bgImage}')`;
  updateScoreDisplay();

  startCountdown(() => {
    gameActive = true;
    launchMusic(theme, beatMode);
  });
}

// ── COUNTDOWN  3 … 2 … 1 … GO! ────────────────────────────────────────
function startCountdown(onDone) {
  const overlay = document.getElementById('countdown-overlay');
  overlay.removeAttribute('hidden');
  overlay.style.display = 'flex';

  let count = 3;
  overlay.textContent = count;

  const tick = setInterval(() => {
    count--;
    if (count === 0) {
      overlay.textContent = 'GO!';
    } else if (count < 0) {
      clearInterval(tick);
      overlay.setAttribute('hidden', '');
      overlay.style.display = 'none';
      onDone();
    } else {
      overlay.textContent = count;
    }
  }, 1000);
}

// ── MUSIC + SPAWN SCHEDULING ───────────────────────────────────────────
function launchMusic(theme, beatMode) {
  bgMusic = new Audio(ASSETS[theme].bgMusic);
  bgMusic.addEventListener('ended', endGame);
  bgMusic.play().catch(err => console.warn('[game] Audio play failed:', err));

  const { moleTimes, bombTimes } = getTimestamps(theme, beatMode);

  moleTimes.forEach(t => {
    const id = setTimeout(() => { if (gameActive) spawnTarget('mole', theme); }, t * 1000);
    pendingTimeouts.push(id);
  });

  bombTimes.forEach(t => {
    const id = setTimeout(() => { if (gameActive) spawnTarget('bomb', theme); }, t * 1000);
    pendingTimeouts.push(id);
  });
}

// ── POSITION: random, non-overlapping ─────────────────────────────────
function getRandomNonOverlappingPos() {
  const gameArea = document.getElementById('game-area');
  const PADDING  = 10;
  const maxX     = gameArea.clientWidth  - TARGET_SIZE - PADDING;
  const maxY     = gameArea.clientHeight - TARGET_SIZE - PADDING;

  for (let attempt = 0; attempt < 60; attempt++) {
    const x = PADDING + Math.random() * (maxX - PADDING);
    const y = PADDING + Math.random() * (maxY - PADDING);

    const overlaps = activeTargets.some(t =>
      x < t.x + TARGET_SIZE + OVERLAP_GAP &&
      x + TARGET_SIZE + OVERLAP_GAP > t.x &&
      y < t.y + TARGET_SIZE + OVERLAP_GAP &&
      y + TARGET_SIZE + OVERLAP_GAP > t.y
    );

    if (!overlaps) return { x, y };
  }

  // Fallback — just place it (60 attempts should be enough in practice)
  return {
    x: PADDING + Math.random() * (maxX - PADDING),
    y: PADDING + Math.random() * (maxY - PADDING),
  };
}

// ── SPAWN A TARGET ─────────────────────────────────────────────────────
function spawnTarget(type, theme) {
  const assets   = ASSETS[theme];
  const { x, y } = getRandomNonOverlappingPos();

  const el = document.createElement('img');
  el.className   = 'target';
  el.draggable   = false;
  el.style.cssText = `left:${x}px; top:${y}px; width:${TARGET_SIZE}px; height:${TARGET_SIZE}px;`;
  el.src = (type === 'mole') ? randomChoice(assets.moleSprites) : assets.bombSprite;

  const spawnTime = Date.now();
  const targetObj = { el, x, y, type, clicked: false, autoRemoveId: null, spawnTime };

  // Auto-remove after the theme's display time (falls back to global constant)
  const visibleMs = ASSETS[theme].targetDisplayMs ?? TARGET_VISIBLE_MS;
  targetObj.autoRemoveId = setTimeout(() => {
    removeTarget(targetObj);
    const rec = makePositionRecord(x, y);
    if (type === 'mole') runData.molesMissed.push(rec);
    else                 runData.bombsDodged.push(rec);
  }, visibleMs);

  el.addEventListener('click', e => handleClick(e, targetObj, theme));

  activeTargets.push(targetObj);
  document.getElementById('game-area').appendChild(el);
}

// ── CLICK HANDLER ──────────────────────────────────────────────────────
function handleClick(e, targetObj, theme) {
  if (!gameActive || targetObj.clicked) return;
  targetObj.clicked = true;
  clearTimeout(targetObj.autoRemoveId);

  const { type, x, y, el, spawnTime } = targetObj;
  const assets = ASSETS[theme];

  // Viewport-relative center of the target element
  const rect    = el.getBoundingClientRect();
  const centerX = rect.left + rect.width  / 2;
  const centerY = rect.top  + rect.height / 2;

  const tapX       = e.clientX;
  const tapY       = e.clientY;
  const distance   = Math.hypot(tapX - centerX, tapY - centerY);
  const reactionMs = Date.now() - spawnTime;

  // ── Score + data recording ──────────────────────────────────────────
  if (type === 'mole') {
    runData.score += 3;
    runData.molesHit.push({
      ...makePositionRecord(x, y), centerX, centerY, tapX, tapY, distance, reactionMs,
    });
  } else {
    runData.score -= 5;
    runData.bombsTriggered.push({
      ...makePositionRecord(x, y), centerX, centerY, tapX, tapY, distance, reactionMs,
    });
  }

  updateScoreDisplay();

  // ── Visual + audio feedback ─────────────────────────────────────────
  if (theme === 'default') {
    // Assets0 has no success/failure sprites — play sound then shrink out
    playSound(type === 'mole' ? assets.successSounds[0] : assets.failureSound);
    el.classList.add('shrink-out');
    setTimeout(() => removeTarget(targetObj), 300);
  } else if (type === 'mole') {
    el.src = randomChoice(assets.moleSuccessSprites);
    playSound(randomChoice(assets.successSounds));
    setTimeout(() => removeTarget(targetObj), HIT_DISPLAY_MS);
  } else {
    el.src = assets.bombFailureSprite;
    playSound(assets.failureSound);
    setTimeout(() => removeTarget(targetObj), HIT_DISPLAY_MS);
  }
}

// ── HELPERS ────────────────────────────────────────────────────────────
function makePositionRecord(x, y) {
  return {
    gameX:       x,
    gameY:       y,
    centerGameX: x + TARGET_SIZE / 2,
    centerGameY: y + TARGET_SIZE / 2,
  };
}

function playSound(src) {
  const a = new Audio(src);
  a.play().catch(() => {});
}

function removeTarget(targetObj) {
  if (targetObj.el.parentNode) targetObj.el.remove();
  activeTargets = activeTargets.filter(t => t !== targetObj);
}

function updateScoreDisplay() {
  document.getElementById('score-display').textContent =
    `Score: ${runData ? runData.score : 0}`;
}

// ── END GAME ───────────────────────────────────────────────────────────
async function endGame() {
  if (!gameActive) return;
  gameActive = false;

  pendingTimeouts.forEach(clearTimeout);
  pendingTimeouts = [];

  activeTargets.forEach(t => {
    clearTimeout(t.autoRemoveId);
    if (t.el.parentNode) t.el.remove();
  });
  activeTargets = [];

  if (bgMusic) {
    bgMusic.pause();
    bgMusic = null;
  }

  // Show the ranking screen immediately (displays a loading indicator),
  // then save and populate — awaiting saveRun ensures the Firestore write
  // completes before getRankedDefaultRuns() reads it back.
  showScreen('ranking-screen');
  await saveRun(runData);
  displayRankingScreen(runData);
}
