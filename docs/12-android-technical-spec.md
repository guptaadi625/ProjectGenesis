# 12 — Android Technical Spec

## Targets

| Tier | Reference hardware | Resolution | FPS | Settings |
|---|---|---|---|---|
| Baseline | 4 GB RAM, Snapdragon 680-class / Helio G88, Mali-G52 | 720p render, native UI | 30 stable | Low preset |
| Mid | 6–8 GB RAM, Snapdragon 7-series, Dimensity 8000 | 900–1080p | 30/60 toggle | Medium |
| High | 8 GB+, Snapdragon 8-series | 1080p+ | 60 (optional 90/120) | High |

- **Engine:** Unity (URP) — chosen for Android device-matrix maturity, ECS/DOTS for creature crowds, and Addressables for streaming.
- **Install size:** ≤ 1.8 GB base; biome texture packs stream on demand (Play Asset Delivery). Planet Two ships as on-demand module.
- **Thermals:** 30-minute sustained-play thermal budget per tier; dynamic resolution scaling (±25%) and creature-crowd LOD are the first two release valves. Battery saver mode caps 30 FPS + reduced effects, targeting ≤ 12%/hour drain on mid-tier.

## Graphics Settings (player-facing)

Presets (Low/Medium/High/Custom) plus granular toggles: render scale slider, shadow quality/distance, foliage density, creature crowd count, water reflections, weather particle density, bloom/aurora effects, frame cap (30/60/90/uncapped), battery saver master toggle. Preset auto-detected on first launch via device benchmark; re-prompt after major updates.

## Performance Architecture

- **World streaming:** 128 m cells, ring-buffered around the player; biome transitions pre-fetched along movement vector; hard budget 350 MB resident world memory on Baseline.
- **Creatures:** GPU-instanced crowds with 4 LOD tiers; full AI for ≤ 12 nearest creatures, behavior-LOD (schedule simulation, no pathfinding) beyond; base workers off-screen simulate as ledger math, animated only when observed.
- **Simulation while away:** base production is closed-form computed on return (no background service, no battery cost).
- **Draw call budget:** ≤ 350 on Baseline (URP SRP batcher + atlased biome materials).

## Controls

### Touch (primary)
- Left virtual stick (floating origin) + right-side context buttons; camera on right-half drag.
- **Context action system:** one large primary button that reads intent (gather/talk/pet/mount) — minimizes button count for phone play.
- Tap-to-move option (full alternative scheme) for one-handed/accessibility play.
- Building: tap-place ghost + handle-drag rotate + confirm; no precision gestures required. Pinch zoom to top-down blueprint view.
- Creature commands: radial menu on portrait hold; combat abilities as 4 large buttons with cooldown rings.
- All HUD elements repositionable/scalable; left-handed mirror mode.

### Controller (optional, full support)
- Bluetooth HID controllers (Xbox/PS/Backbone/generic); full bindings + remapping; instant hot-swap with touch; glyph sets per controller brand. UI fully navigable by controller (Play Console "controller supported" badge).

## Offline & Save Integrity

- **Full offline single-player:** all content through the Aurelia ending playable with zero connectivity, forever. Online adds multiplayer + event sync only.
- Saves: local, triple-slot with rolling autosave (3-deep ring buffer, journaled writes — process-death-safe); optional Play Games cloud sync with conflict resolution UI.
- No always-on requirement, no server-validated single-player state.

## Platform Compliance & Quality

- Min spec: Android 9 (API 28), arm64-v8a + armeabi-v7a; Vulkan preferred, GLES 3.1 fallback.
- 16 KB page-size compliance; Play Integrity for multiplayer only.
- Localization at launch: EN, ES, PT-BR, FR, DE, JA, KO, ZH-Hans, HI, ID.
- Accessibility: colorblind palettes (element icons are shape-coded, never color-only), text scaling, camera-shake and flash-effect toggles, hold-to-toggle alternatives.
