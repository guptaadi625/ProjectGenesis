# Pet Art Drop-In Guide

Generate images for any pet and the game uses them automatically instead of
the procedural vector art. **No code changes needed** — just files + one
manifest entry.

## File layout

```
assets/pets/
  manifest.json            <- register which pets have art
  cindcub/                 <- one folder per pet, named by its slug
    idle_1.png idle_2.png
    walk_1.png ... walk_4.png
    run_1.png  ... run_4.png
    eat_1.png  ... eat_3.png
    pet_1.png  ... pet_3.png     (being petted)
    sleep_1.png sleep_2.png
```

The slug for each pet is in its file in `js/pets/` (e.g. `pet-012-cindcub.js`
→ slug `cindcub`, folder `assets/pets/cindcub/`).

## Image spec

- **Transparent PNG**, square, **256×256 recommended** (any size works).
- **Side view, facing RIGHT.** The game mirrors the image when the pet moves
  left — so you only need one direction.
- The creature should fill ~80% of the canvas height, **feet touching the
  bottom edge, horizontally centered** (that point is the ground anchor).
- Consistent lighting (soft key light from upper-left matches the world).
- Keep every frame of one pet the same scale/position so animation doesn't jitter.

## Actions & frame counts (all optional)

| action | plays when | suggested frames |
|--------|------------|------------------|
| idle   | standing   | 2 |
| walk   | wandering  | 4 |
| run    | chasing / fleeing | 4 |
| eat    | grazing    | 3 |
| pet    | being petted by the player | 3 |
| sleep  | napping (day for nocturnal pets, night for diurnal) | 2 |

Missing actions fall back gracefully (run→walk→idle, eat/pet/sleep→idle).
A pet with just `idle_1.png` already works.

## Register in manifest.json

```json
{
  "cindcub": { "px": 48, "fps": 8, "actions": { "idle": 2, "walk": 4, "run": 4, "eat": 3, "pet": 3, "sleep": 2 } },
  "sproutle": { "px": 40, "actions": { "idle": 1 } }
}
```

- `px` — on-screen height in pixels at size 1 (default 44; bigger pets scale by their `size`).
- `fps` — animation speed (default 8).
- `actions` — action name → frame count (files must be `action_1.png` … `action_N.png`).

Note: image loading uses `fetch`, so run the game from a web server
(`node tools/serve.js`) or a packaged app — not directly from file://.
