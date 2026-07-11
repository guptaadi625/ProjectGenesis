# 13 — Visual Style & Audio

## Art Direction

**One line:** *a hand-painted storybook frontier — bright, saturated, soft-edged — hiding a precise, ancient geometry underneath.*

- **Stylized, not realistic:** low-to-mid poly with hand-painted texture feel; strong silhouettes over surface detail (also the mobile-performance-correct choice).
- **Color script per biome:** each biome owns a dominant hue pair (Emerald Forests: jade/gold; Bioluminescent Swamps: teal/magenta; Volcanic Wastelands: charcoal/ember orange; Frozen Tundra: white/aurora green). Adjacent biomes are color-complementary so borders read from a distance.
- **Two visual languages:** the living world is organic, asymmetric, saturated; Architect artifacts are white ceramic, gold seams, perfect geometry. The contrast *is* the story told visually — and it sharpens as ruins wake up.
- **Terraforming color arc:** the world's saturation and sky palette literally warm as the Genesis Index climbs; pre-Stage-1 Aurelia is beautiful but pale, end-game Aurelia glows. Players feel progress peripherally.

## Creatures

- **Cute but powerful:** rounded shapes and big eyes on small stages; evolutions gain mass, posture, and gravitas without losing the face — final stages are majestic, not grotesque.
- Readability rules: element always visible in silhouette or glow accent; rarity expressed by material richness (common = matte, legendary = subtle animated materials), never by particle spam.
- Every creature has idle-life animations (grooming, napping, playing) — the base is a place to *watch*.

## Sky, Light, Weather

- **Day/night (48 min):** full dynamic skydome; golden-hour tuned to be screenshot bait twice per cycle.
- **Auroras:** tundra/mountain nights and post-Stage-4 planet-wide harmony events; vertex-animated ribbons (cheap, gorgeous).
- **The twin moons** drive tides and Shadow/Light evolution events; moon phases are real schedule data players learn.
- **Weather as spectacle:** visible weather fronts crossing the map; rain with per-biome color grading; ash-snow; grass-fire glows on the horizon. All particle systems have Low-tier fallbacks (shader-based, not particle-count-based).

## UI

Diegetic where possible: the Genesis Index is the player's wrist device; the map is a drone projection; research is a physical desk at the station. Menus use the Architect visual language — the player's tools are literally inherited.

## Music

- **Palette:** warm acoustic core (guitar, kalimba, strings, woodwind) + soft synth pads; Architect moments add glass harmonics and choir.
- **Biome themes** with day/night variants; layers add/remove dynamically with activity (exploration → taming → combat are arrangements of the same theme, not track swaps).
- **The terraforming motif:** a single 8-note theme seeded in the main menu grows richer orchestration at each Genesis stage; at the colony-ship ending it is finally played *complete*. The soundtrack itself terraforms.
- Guardian battles: each guardian's theme quotes its biome theme at half-speed — they are the land's music, made monumental.

## Sound Design

- Creature voices: pitched instrument-hybrids (no stock animal sounds) — each element family shares a timbre (Fire = brass flutter, Ice = glass, Cosmic = reversed bells) so players identify elements by ear.
- Survival information through audio: temperature (muffling/crackle), oxygen (breath layer), night predators (positional). Full subtitle + visual-cue coverage for all audio information (accessibility).
- Haptics (where supported): soft pulse vocabulary for taming rhythm game, mining strikes, guardian roars.
