// ── FIREBASE CONFIGURATION ─────────────────────────────────────────────
//
// SETUP (takes ~3 minutes):
//   1. Go to https://console.firebase.google.com
//   2. Click "Add project" → give it a name → Continue (disable Analytics is fine)
//   3. In the project, click the </> (Web) icon to add a web app
//   4. Register the app (any nickname) — copy the firebaseConfig object shown
//   5. Replace the placeholder values below with your real values
//   6. Back in the Firebase console: Build → Firestore Database → Create database
//      → Start in "test mode" → choose a region → Enable
//
// Once the config is filled in, rankings are shared across all devices in real time.
// Until then, the app falls back to localStorage (device-only rankings).

// const firebaseConfig = {

//   apiKey: "AIzaSyBSOFOqyczHOcybQ7VBADd7Qq3FHhiTRJ0",

//   authDomain: "mie286.firebaseapp.com",

//   projectId: "mie286",

//   storageBucket: "mie286.firebasestorage.app",

//   messagingSenderId: "690854606228",

//   appId: "1:690854606228:web:f6d52c845391534d260b81",

//   measurementId: "G-ZRTF1759MQ"

// };


const FIREBASE_CONFIG = {
  apiKey:            'AIzaSyBSOFOqyczHOcybQ7VBADd7Qq3FHhiTRJ0',
  authDomain:        'mie286.firebaseapp.com',
  projectId:         'mie286',
  storageBucket:     'mie286.firebasestorage.app',
  messagingSenderId: '690854606228',
  appId:             '1:690854606228:web:f6d52c845391534d260b81',
  measurementId:     'G-ZRTF1759MQ',
};

// ── INITIALISE ─────────────────────────────────────────────────────────
// Automatically detects whether the config has been filled in.
let db = null;
const FIREBASE_READY =
  typeof firebase !== 'undefined' &&
  FIREBASE_CONFIG.apiKey !== 'YOUR_API_KEY';

if (FIREBASE_READY) {
  firebase.initializeApp(FIREBASE_CONFIG);
  db = firebase.firestore();
  console.log('[firebase] Firestore connected ✓');
} else {
  console.info('[firebase] Config not set — using localStorage fallback.');
}
