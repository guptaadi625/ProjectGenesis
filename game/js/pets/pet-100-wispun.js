// 100 · Wispun — Cosmic · Tier 1
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/wispun/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:100, slug:'wispun', name:'Wispun',
  element:'Cosmic', el:'🌌', tier:'Tier 1',
  desc:'Gold light moth.',
  passive:{name:'Beacon', text:'player is surrounded by a light halo at night'},
  combat:{name:'Flash Bulb', text:'blinds targets'},
  utility:{name:'Lantern', text:'hands-free light source'},
  biomes:[BIOME.SAVAN,BIOME.FOREST],
  temperament:'curious', nocturnal:true,
  feed:1, weight:1, size:0.8,
  body:'bug', cols:['#ffe9a8','#fff5d8','#8c805c'],
  flags:['wings','glowEyes'],
});
