# 06 — Survival Systems

## Design Stance

Survival creates **texture and planning**, not punishment. Every survival pressure has three answers: gear, creatures, or infrastructure — and the creature answer is always the most charming one.

## Core Meters

| Meter | Drains from | Consequences | Answers |
|---|---|---|---|
| Hunger | time, sprinting, cold | stamina cap shrinks, then health drain | cooking, farms, creature foragers |
| Stamina | sprint, climb, swim, heavy tools | actions blocked when empty | food quality, rest, mount instead of run |
| Temperature | biome + weather + altitude | heatstroke / hypothermia debuffs, then damage | gear, warmth/cooling creatures (Cindcub/Frostfinch), shelters, campfires |
| Oxygen | early-game atmosphere (pre-Stage 1), altitude, underwater, gas pockets | fade-to-faint (never death by suffocation alone) | recycler suit, creatures (Tidalyn, Ibexalt), Stage 1 terraforming *removes ambient drain entirely* |
| Infection | swamp spores, venom | stat debuffs, visual fuzz | Frostbloom antidotes, Fungle passive, filtration mask |

**Oxygen is the flagship survival arc:** at the start, the player is a visitor in a suit; completing Terraform Stage 1 makes the open air breathable — the moment the helmet comes off is a scripted, sunrise-lit set piece and the game's first act break.

## Death & Recovery

- On knockout: wake at your bed/waystone; backpack remains where you fell (marked on map, protected 24h).
- Party creatures are never lost — they carry *you* back if any are conscious (special animations per mount type).
- **Cozy preset:** keep inventory on death. **Frontier preset:** backpack recovery, hazard damage +25%.

## Weather

Biome-owned weather tables with fronts that move visibly across the world map:

- **Rain/storms:** crops watered free, lightning charges batteries (and Stormanther), rivers rise (new swim routes, flooded caves).
- **Ash storms / blizzards / sandstorms:** visibility crush, navigation by landmarks/creature senses, unique spawns (Ashling only appears in ash storms).
- **Aurora nights:** research bonus, Ice/Light evolutions, Aurorix events.
- Terraforming stages rewrite weather tables per biome (see doc 07).

## Day/Night

48-minute cycle. Night is not a horror switch — it's a *different game*: nocturnal creatures, bioluminescence, stealth taming (sleeping creatures), star navigation, and the swamp at its most beautiful. Dangerous, but lucrative.

## Cooking & Crafting

- **Cooking:** ingredient-pair system (protein + produce + seasoning) with discoverable recipes; meals give buffs (cold resist stew, climbing honey-bars). Creature favorites are cooked dishes, not raw drops — cooking is the taming economy.
- **Crafting:** tools, weapons, gear with biome-material identities (Obsidian blades, Zephyr Silk glider, Mammoth Wool coat). No durability-breakage grind: gear *dulls* (−20% effectiveness) and is sharpened free at a workbench.

## Tools of Traversal

Glider (Levikeel), climbing picks, zipline anchors, boats (Current Compass), and — superseding all of them — mounts. The intended power curve: tools get you somewhere once; a bonded creature makes it your neighborhood.
