// 050 · Termyte — Earth · Tier 1
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/termyte/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:50, slug:'termyte', name:'Termyte',
  element:'Earth', el:'🪨', tier:'Tier 1',
  desc:'Insect carrying a clay pot.',
  passive:{name:'Repair Mason', text:'auto-heals buildings'},
  combat:{name:'Pincer Pinch', text:'melee bite'},
  utility:{name:'Constructor', text:'builds campfires'},
  biomes:[BIOME.CRYST],
  temperament:'placid', nocturnal:false,
  feed:1, weight:1, size:0.8,
  body:'bug', cols:['#b3906a','#ddcdbc','#624f3a'],
  flags:[],
});
