// 094 · Voidmaw — Shadow · Tier 2
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/voidmaw/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:94, slug:'voidmaw', name:'Voidmaw',
  element:'Shadow', el:'🌑', tier:'Tier 2',
  desc:'Shadow box with legs.',
  passive:{name:'Pocket Void', text:'adds +10 player inventory slots'},
  combat:{name:'Mouth Bite', text:'melee hit'},
  utility:{name:'Trash Eater', text:'eats unwanted items'},
  biomes:[BIOME.SWAMP],
  temperament:'skittish', nocturnal:true,
  feed:2, weight:0.4, size:1,
  body:'golem', cols:['#2c2840','#a09ea9','#181623'],
  flags:['glowEyes'],
});
