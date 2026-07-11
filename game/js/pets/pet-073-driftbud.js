// 073 · Driftbud — Wind · Tier 1
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/driftbud/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:73, slug:'driftbud', name:'Driftbud',
  element:'Wind', el:'🌀', tier:'Tier 1',
  desc:'Dandelion jellyfish floating in air.',
  passive:{name:'Vane', text:'points out wind currents'},
  combat:{name:'Seed Blow', text:'distracts targets'},
  utility:{name:'Courier', text:'carries letters/blueprints'},
  biomes:[BIOME.SAVAN,BIOME.SAND],
  temperament:'skittish', nocturnal:false,
  feed:1, weight:1, size:0.85,
  body:'ghost', cols:['#f0f4e8','#f8faf5','#848680'],
  flags:['fly'],
});
