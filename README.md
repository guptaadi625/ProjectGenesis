# Project Genesis

**An open-world survival creature-collecting game for Android.**

> *"Exploring a beautiful alien world, befriending incredible creatures, and slowly transforming dead planets into thriving homes for humanity."*

You are a pioneer of the Genesis Initiative — humanity's mission to terraform distant worlds. Alone on a vibrant alien planet, you will explore ten wild biomes, befriend 108 bio-engineered pets, build automated settlements, defeat six ancient tower guardians, and terraform the planet for the colony ships that follow.

## Playable Prototype

[`prototype/index.html`](prototype/index.html) is a self-contained, zero-dependency HTML5 prototype of the core loops — open it in any browser (works great on an Android phone; add to home screen for fullscreen play).

It implements: a procedurally generated 2.5D isometric world with 8 biomes, bespoke character sprites and animations (run cycles, chopping, particles), touch joystick + buttons (and keyboard), resource gathering, hunger/HP survival, creature befriending with a 3-slot party that fights beside you, hostile creatures and night wisps, campfire building, a day/night cycle with dynamic lighting, the Pyraxis guardian boss, the four atmosphere generators, a Genesis Index that visibly re-saturates the world as it climbs, autosave (localStorage), and the colony-fleet ending.

**Ship it as an app:** the prototype is an installable PWA (manifest + service worker + icons included), and [`packaging/`](packaging) holds ready-to-build wrappers — [`android-capacitor/`](packaging/android-capacitor) for Google Play and [`desktop-electron/`](packaging/desktop-electron) for Windows/macOS/Linux. See [docs/15-publishing-guide.md](docs/15-publishing-guide.md).

## Design Documentation

| # | Document | Contents |
|---|----------|----------|
| 01 | [Game Overview](docs/01-game-overview.md) | Core concept, pillars, gameplay loops, player fantasy |
| 02 | [World & Biomes](docs/02-world-and-biomes.md) | Aurelia (Planet One): 10 biomes, resources, hazards, dungeons, mini-bosses |
| 03 | [Creature Compendium](docs/03-creature-compendium.md) | All 108 pets — 10 element groups, tiers, and abilities |
| 04 | [Taming & Bonds](docs/04-taming-and-bonds.md) | Befriending, capture, eggs, loyalty, personalities, evolution |
| 05 | [Base Building & Automation](docs/05-base-building-and-automation.md) | Settlements, farms, factories, research, creature work assignments |
| 06 | [Survival Systems](docs/06-survival-systems.md) | Hunger, temperature, oxygen, weather, day/night, crafting |
| 07 | [Terraforming](docs/07-terraforming.md) | The five stages, world-state changes, the Genesis Index |
| 08 | [Tower Guardians](docs/08-tower-guardians.md) | Six planetary guardians — arenas, phases, rewards |
| 09 | [Story & Lore](docs/09-story-and-lore.md) | The Architects mystery, act structure, endgame |
| 10 | [Planet Two: Mycora](docs/10-planet-two.md) | The second world — new biomes, elements, mechanics, guardians |
| 11 | [Multiplayer](docs/11-multiplayer.md) | Co-op, trading, shared settlements, planet events, raid bosses |
| 12 | [Android Technical Spec](docs/12-android-technical-spec.md) | Performance targets, graphics tiers, controls, offline mode |
| 13 | [Visual Style & Audio](docs/13-visual-style-and-audio.md) | Art direction, weather, skies, music, sound design |
| 14 | [Progression & Economy](docs/14-progression-and-economy.md) | Player levels, tech tree, currencies, difficulty curve |
| 15 | [Publishing Guide](docs/15-publishing-guide.md) | PWA, Google Play (Capacitor/TWA), and desktop (Electron) shipping routes |

## The Elevator Pitch

**Genre:** Open-world survival + creature collection + base automation
**Platform:** Android (mid-range and up), optional controller support, offline single-player
**Session length:** Designed for 5-minute check-ins *and* 2-hour deep dives
**Tone:** Bright, hopeful, mysterious — a cozy frontier with an ancient secret underneath

## The Twist (Spoilers)

The creatures are not native wildlife. They are living terraforming machines — bio-engineered by the Architects, a civilization that vanished a million years ago. The player's mission and the creatures' original purpose are the same. Discovering why the Architects disappeared is the story of the game.
