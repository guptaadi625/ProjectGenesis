// 105 · Chronofly — Cosmic · Tier 2
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/chronofly/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:105, slug:'chronofly', name:'Chronofly',
  element:'Cosmic', el:'🌌', tier:'Tier 2',
  desc:'Dragonfly shifting back in time.',
  passive:{name:'Dodge', text:'grabs a 10% chance to dodge attacks'},
  combat:{name:'Time Loop', text:'resets target buffs'},
  utility:{name:'Rewind', text:'repairs objects temporarily'},
  biomes:[BIOME.SAVAN,BIOME.FOREST],
  temperament:'curious', nocturnal:false,
  feed:2, weight:0.4, size:0.85,
  body:'bug', cols:['#9ae8d8','#d2f5ed','#558077'],
  flags:['wings','glowEyes'],
});
