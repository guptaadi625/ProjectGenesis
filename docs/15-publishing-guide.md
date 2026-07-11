# 15 — Publishing Guide (Prototype)

Three routes to ship the prototype in `prototype/`, from zero-effort to store-ready. The game is a single self-contained HTML file with a manifest and service worker, so all three wrap the same build.

## Route 1 — PWA (instant, free)

The prototype is already an installable Progressive Web App: `manifest.webmanifest`, `sw.js` (offline cache), and icons ship next to `index.html`.

1. Host `prototype/` on any HTTPS static host. Easiest: enable **GitHub Pages** on this repo (Settings → Pages → deploy from branch, folder `/prototype` via a `docs/`-style setup or an Actions workflow).
2. Open the URL on an Android phone → Chrome offers **Add to Home Screen** → the game installs with its icon, launches fullscreen landscape, and works offline after first load.
3. Desktop Chrome/Edge show an install icon in the address bar the same way.

No store account, no signing, updates ship by pushing to the branch.

## Route 2 — Google Play (Android app)

Two options, both in `packaging/android-capacitor/README.md`:

- **Capacitor** (native WebView project): full control, add native plugins later (haptics, ads, IAP). `npm run add-android` → `npm run bundle-release` → upload AAB.
- **Bubblewrap / TWA**: if you host the PWA (Route 1), this generates a Play-ready wrapper around your URL with ~zero code. Best when the game stays pure web.

Play Console needs: a $25 one-time developer account, signed AAB, listing copy, screenshots (use the ones in this repo's PR/chat or capture fresh), content rating, and a privacy policy (trivial: all data stored locally on device).

## Route 3 — Desktop (Windows / macOS / Linux, Steam-capable)

`packaging/desktop-electron/` wraps the game in Electron:

- `npm start` — play as a desktop app immediately.
- `npm run dist:win|mac|linux` — NSIS installer / DMG / AppImage via electron-builder.
- Steam accepts Electron builds; add the Steamworks SDK only if you want achievements/overlay.

Signing notes: Windows benefits from a code-signing cert (SmartScreen); macOS requires Developer ID + notarization.

## Shared checklist before any store

- [ ] Bump a visible version string (start overlay is a good spot).
- [ ] Test on a real low-end Android phone (thermals, touch targets).
- [ ] Icons: 512px master lives at `prototype/icon-512.png` (regenerate at higher fidelity for stores if desired).
- [ ] Screenshots: capture at 16:9 landscape, day + night + guardian shots demo well.
- [ ] Privacy policy: one paragraph — no accounts, no analytics, saves in localStorage on device.
- [ ] Keep `prototype/index.html` the single source of truth; both packagers copy it via their `sync.js`.
