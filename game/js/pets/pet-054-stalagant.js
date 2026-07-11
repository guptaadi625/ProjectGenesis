// 054 · Stalagant — Earth · Tier 1
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/stalagant/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:54, slug:'stalagant', name:'Stalagant',
  element:'Earth', el:'🪨', tier:'Tier 1',
  desc:'Ant armored in cave dripstone.',
  passive:{name:'Seismic Sense', text:'warns of rock cave-ins'},
  combat:{name:'Rock Clamp', text:'melee pin'},
  utility:{name:'Miner', text:'mines iron veins'},
  biomes:[BIOME.CRYST],
  temperament:'placid', nocturnal:false,
  feed:1, weight:1, size:0.9,
  body:'bug', cols:['#8a8292','#cac7ce','#4c4850'],
  flags:['spikesBack'],
});
