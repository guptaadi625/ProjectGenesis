// 103 · Solmane — Cosmic · Tier 2
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/solmane/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:103, slug:'solmane', name:'Solmane',
  element:'Cosmic', el:'🌌', tier:'Tier 2',
  desc:'Lion with corona mane.',
  passive:{name:'Sunlight Aura', text:'warms party, prevents cold'},
  combat:{name:'Corona Roar', text:'AoE blind and damage'},
  utility:{name:'Generator Mount', text:'provides solar power'},
  biomes:[BIOME.SAVAN,BIOME.FOREST],
  temperament:'curious', nocturnal:false,
  feed:2, weight:0.4, size:1.3,
  body:'quad', cols:['#f2b23e','#f9dca8','#856222'],
  flags:['crest','glowEyes'],
});
