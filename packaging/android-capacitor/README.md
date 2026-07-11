# Project Genesis — Android Build (Capacitor)

Wraps `prototype/` in a native Android WebView app you can install as an APK
or publish to Google Play as an AAB.

## Prerequisites

- Node.js 18+
- Android Studio (with SDK 34+) — or just the Android SDK + Gradle for CLI builds
- JDK 17

## First-time setup

```bash
cd packaging/android-capacitor
npm install
npm run add-android      # generates the android/ native project (one time)
```

Then two small native tweaks in `android/app/src/main/AndroidManifest.xml`:

1. Lock landscape: on the `<activity>` element add
   `android:screenOrientation="sensorLandscape"`.
2. Keep the screen on while playing (optional): add
   `android:keepScreenOn="true"` to the WebView activity layout, or use the
   `@capacitor-community/keep-awake` plugin.

## Build

```bash
npm run sync             # copy latest game + sync native project
npm run apk-debug        # debug APK -> android/app/build/outputs/apk/debug/
npm run open             # or open in Android Studio and press Run
```

Install the debug APK directly on any device to test (`adb install`).

## Publish to Google Play

1. Create a signing keystore:
   `keytool -genkey -v -keystore genesis.keystore -alias genesis -keyalg RSA -keysize 2048 -validity 10000`
2. Configure signing in `android/app/build.gradle` (`signingConfigs.release`).
3. `npm run bundle-release` → `android/app/build/outputs/bundle/release/app-release.aab`
4. Upload the AAB in the [Play Console](https://play.google.com/console):
   app listing, content rating questionnaire, privacy policy URL (the game
   stores data only locally, which makes this easy), screenshots
   (phone landscape + tablet), and the 512px icon (`www/icon-512.png`).

## Alternative: TWA (no native project)

Because the game is already a PWA (manifest + service worker), you can also
publish via [Bubblewrap](https://github.com/GoogleChromeLabs/bubblewrap):
host `prototype/` on HTTPS (e.g. GitHub Pages), then
`bubblewrap init --manifest https://<your-host>/manifest.webmanifest` and
`bubblewrap build` produces a Play-ready AAB with no WebView code to maintain.
