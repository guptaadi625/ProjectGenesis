// 104 · Heliohawk — Cosmic · Tier 2
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/heliohawk/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:104, slug:'heliohawk', name:'Heliohawk',
  element:'Cosmic', el:'🌌', tier:'Tier 2',
  desc:'Mirror-wing hawk.',
  passive:{name:'Scout Sight', text:'increases visible map area'},
  combat:{name:'Reflect Beam', text:'reflects ranged attacks'},
  utility:{name:'Photographer', text:'scouts dungeon ruins'},
  biomes:[BIOME.SAVAN,BIOME.FOREST],
  temperament:'curious', nocturnal:false,
  feed:2, weight:0.4, size:1.1,
  body:'bird', cols:['#e8d8a8','#f5edd8','#80775c'],
  flags:['wings'],
});
