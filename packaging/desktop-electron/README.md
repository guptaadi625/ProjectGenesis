# Project Genesis — Desktop Build (Electron)

Wraps `prototype/` in a desktop app for Windows, macOS, and Linux.

## Run locally

```bash
cd packaging/desktop-electron
npm install
npm start          # syncs the game into www/ and opens the app
```

## Build installers

```bash
npm run dist:win     # Windows .exe installer (build on Windows or with wine)
npm run dist:mac     # macOS .dmg (must build on macOS)
npm run dist:linux   # Linux AppImage
```

Output lands in `dist/`. Each platform's installer is best built on that
platform (electron-builder cross-compilation has caveats, especially for
macOS signing).

## Publishing checklist

- **Icons:** electron-builder converts `www/icon-512.png`; for best results
  provide `icon.icns` (mac) and `icon.ico` (win) in a `build/` folder.
- **Windows:** code-sign the installer (EV cert avoids SmartScreen warnings).
- **macOS:** requires Apple Developer ID signing + notarization
  (`electron-builder` supports both via env vars `CSC_LINK`/`APPLE_ID`).
- **Steam:** drop the unpacked build into a Steam depot; Electron games ship
  on Steam routinely. Add the Steamworks SDK later if you want achievements.
- Saves live in localStorage inside the app profile, per user.
