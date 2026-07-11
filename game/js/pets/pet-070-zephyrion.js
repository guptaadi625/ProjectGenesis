// 070 · Zephyrion — Wind · Tier 3
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/zephyrion/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:70, slug:'zephyrion', name:'Zephyrion',
  element:'Wind', el:'🌀', tier:'Tier 3',
  desc:'Transparent sky-serpent.',
  passive:{name:'Thermals', text:'creates updrafts for gliders'},
  combat:{name:'Wind Lance', text:'piercing wind shot'},
  utility:{name:'Elite Mount', text:'fastest air flyer'},
  biomes:[BIOME.SAVAN,BIOME.SAND],
  temperament:'skittish', nocturnal:false,
  feed:3, weight:0.15, size:1.35,
  body:'serpent', cols:['#cfe4f4','#e9f3fa','#727d86'],
  flags:['fly','wings'],
});
