# 11 — Multiplayer

## Principles

- **Offline single-player is first-class:** the entire game completes offline. Multiplayer is additive, never required; no feature is fun-gated behind other humans.
- **Small-scale and cozy:** sessions of 2–4, not MMO servers. The fantasy is *pen pals on the frontier*, not competition.

## Cooperative Play (2–4 players)

- **Drop-in co-op:** friends join the host's Aurelia as visiting Pioneers; guests keep creatures, gear, levels, and *personal* story flags; world-state (terraforming, guardians) belongs to the host.
- Shared objectives scale mildly (+30% boss HP per extra player; rescue events spawn paired).
- Guardian fights gain co-op mechanics (Voltarion's climb becomes a leapfrog-anchor climb with two players).
- **Cross-progression courtesy:** co-op guardian kills grant guests their Echo quest and ability at home once they reach that guardian themselves (halved requirements).

## Trading

- **Creature trading** via the Waystation (a special base building): direct trades between friends, plus an async gift-post system (send an egg with a letter).
- Trades transfer the creature's memory: personality, wish history, and a "raised by" tag — traded creatures start at Loyalty 2 with the **Homesick** trait (cured by fulfilling one wish), making trades a relationship, not a transaction.
- No player-to-player currency market; barter only (creatures, resources, blueprints, cosmetics). This is an anti-economy-exploitation stance for a mobile title.

## Shared Settlements

- A host can deed a settlement plot to the group: **Company Outposts** where all members build, stock, and assign their own creatures.
- Visiting a friend's world with your builder-creatures assigned there generates a care-package when they play offline ("Your Mounditect helped Ryn's colony: +materials, +friendship XP").
- **Visit mode:** tour any friend's Aurelia read-only at any time — because terraforming choices diverge (doc 07), worlds are postcards of their owners.

## Planet Events (live, optional, offline-safe)

Weekly rotating world-states pushed as data (no download): aurora festivals (Ice/Light spawn boost), migration weeks (rare herds cross the Savannah), meteor showers (Cosmic material windfall). Events also occur offline on a local schedule — online just synchronizes them with friends.

## Raid Bosses (endgame co-op)

- **Corrupted Colossus raids:** 2–4 player fights against Blight-corrupted mega-creatures at rotating world locations; mechanics require creature *utility* diversity (one player's Gravlin lifts the armor plate, another's Terravore undermines the leg).
- Rewards: cosmetics, rare eggs, Architect gear — never exclusive power. A solo "expedition mode" variant exists with an AI Custodian companion, honoring the offline-first rule.

## Technical Notes

- Session co-op over relay servers; host-authoritative with rollback-tolerant design (creature AI is deterministic from seeds).
- All multiplayer features degrade gracefully to async (gift post, care packages) on poor connections — designed for mobile network reality.
