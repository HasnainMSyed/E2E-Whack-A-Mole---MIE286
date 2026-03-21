// ── ASSET DEFINITIONS ─────────────────────────────────────────────────
// default = Assets0 (main experiment)
// duck    = Assets2 (local test only)
// usa     = Assets1 (local test only)
const ASSETS = {
  default: {
    bgMusic:            'Assets0/Background Music.mp3',
    bgImage:            'Assets0/Game Background.png',
    moleSprites:        ['Assets0/Sprites/toClick.png'],
    bombSprite:         'Assets0/Sprites/notToClick.png',
    // No success/failure sprites — a shrink-out CSS animation is used instead
    moleSuccessSprites: [],
    bombFailureSprite:  null,
    successSounds:      ['Assets0/Sounds/success.mp3'],
    failureSound:       'Assets0/Sounds/failure.mp3',
    name: 'Default',
    targetDisplayMs:    750,  // how long a target stays if not clicked; tweak as needed
  },
  duck: {
    bgMusic:            'Assets2/Background Music.mp3',
    bgImage:            'Assets2/Game Background.png',
    moleSprites:        ['Assets2/Sprites/toClick.png'],
    bombSprite:         'Assets2/Sprites/notToClick.png',
    moleSuccessSprites: ['Assets2/Sprites/success.png'],
    bombFailureSprite:  'Assets2/Sprites/failure.png',
    successSounds:      ['Assets2/Sounds/success.mp3'],
    failureSound:       'Assets2/Sounds/failure.mp3',
    name: 'Duck',
  },
  usa: {
    bgMusic:            'Assets1/Background Music.mp3',
    bgImage:            'Assets1/Game Background.png',
    moleSprites:        ['Assets1/Sprites/toClick1.png',
                         'Assets1/Sprites/toClick2.png',
                         'Assets1/Sprites/toClick3.png'],
    bombSprite:         'Assets1/Sprites/notToClick.png',
    moleSuccessSprites: ['Assets1/Sprites/success1.png',
                         'Assets1/Sprites/success2.png',
                         'Assets1/Sprites/success3.png'],
    bombFailureSprite:  'Assets1/Sprites/failure.png',
    successSounds:      ['Assets1/Sounds/success1.mp3',
                         'Assets1/Sounds/success2.mp3',
                         'Assets1/Sounds/success3.mp3'],
    failureSound:       'Assets1/Sounds/failure.mp3',
    name: 'USA',
  },
};

// ── DEFAULT THEME TIMESTAMPS (seconds from track start) ───────────────
const DEFAULT_ONBEAT = [
  0, 1, 2, 3, 3.5, 4, 5, 6, 8, 9,
  10, 11, 11.5, 12, 13, 14, 16, 17, 18, 20,
  21, 22, 24, 25, 26, 27, 27.5, 28, 29, 29.5,
  30, 32, 33, 34, 35, 35.5, 36, 37, 38, 40,
  41, 42, 43, 43.5, 44, 45, 46, 48, 49, 50,
  52, 53, 54, 56, 57, 58, 59, 59.5, 60, 61,
  61.5, 62,
];

const DEFAULT_OFFBEAT = [
  0, 0.75, 2, 3.0, 3.75, 4, 4.5, 6.25, 8, 9.0,
  9.75, 11.0, 11.25, 11.75, 12.5, 14.25, 15.75, 16.5, 18, 19.75,
  20.5, 22.25, 23.75, 25.0, 25.75, 26.75, 27.75, 28.25, 29.0, 29.25,
  30.25, 32.25, 33.0, 34.25, 34.75, 35.5, 36.25, 36.5, 38.25, 39.75,
  40.5, 41.75, 42.5, 43.75, 44.25, 44.75, 45.75, 48.25, 48.5, 50.25,
  51.75, 52.5, 54.25, 55.75, 57.0, 58.25, 59.0, 59.5, 60.25, 60.75,
  61.5, 62,
];

// '1' = mole, '0' = bomb — one character per timestamp entry above
const DEFAULT_MOLES = '11111011110111011111101110111111111101111101111011001111010101';

// ── DUCK TIMESTAMPS ────────────────────────────────────────────────────
// Replace these with the real duck track timestamps when available.
const DUCK_MOLE_TIMESTAMPS = [
   3.1,  5.7,  7.1,  8.4,  8.8,  9.3, 12.8, 13.2, 14.3, 19.8,
  21.3, 21.6, 22.0, 29.7, 30.0, 30.4, 31.3, 31.8, 32.4, 33.2,
  37.0, 44.7, 45.0, 45.9, 49.7, 51.9, 52.7, 53.5, 55.0, 55.7,
  56.4, 58.2, 58.5, 58.8, 59.3, 63.0, 63.5, 63.8, 65.6, 66.5,
  69.3, 69.6, 70.2, 71.8, 72.2, 73.4, 76.5,
];
const DUCK_BOMB_TIMESTAMPS = [
  13.6, 16.3, 19.2, 25.4, 25.7, 26.2, 40.7, 41.1, 51.0,
  54.3, 54.6, 57.3, 59.7, 60.5, 65.2, 66.1,
];

// ── USA TIMESTAMPS ─────────────────────────────────────────────────────
const USA_MOLE_TIMESTAMPS = [...DUCK_MOLE_TIMESTAMPS]; // placeholder — same as duck for now
const USA_BOMB_TIMESTAMPS = [...DUCK_BOMB_TIMESTAMPS]; // placeholder — same as duck for now

// ── TIMESTAMP RESOLVER ────────────────────────────────────────────────
// Returns separate moleTimes / bombTimes arrays for a given theme + beatMode.
function getTimestamps(theme, beatMode) {
  if (theme === 'default') {
    const times = (beatMode === 'on-beat') ? [...DEFAULT_ONBEAT] : [...DEFAULT_OFFBEAT];
    const moleTimes = [];
    const bombTimes = [];
    times.forEach((t, i) => {
      if (DEFAULT_MOLES[i] === '1') moleTimes.push(t);
      else                           bombTimes.push(t);
    });
    return { moleTimes, bombTimes };
  }

  if (theme === 'usa') {
    return { moleTimes: [...USA_MOLE_TIMESTAMPS], bombTimes: [...USA_BOMB_TIMESTAMPS] };
  }

  // duck
  return { moleTimes: [...DUCK_MOLE_TIMESTAMPS], bombTimes: [...DUCK_BOMB_TIMESTAMPS] };
}

// ── UTILITIES ─────────────────────────────────────────────────────────
function randomChoice(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}
