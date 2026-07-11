// 042 · Emperorca — Ice · Tier 2
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/emperorca/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:42, slug:'emperorca', name:'Emperorca',
  element:'Ice', el:'❄️', tier:'Tier 2',
  desc:'Penguin-orca hybrid.',
  passive:{name:'Polar Swim', text:'swim speed +30% in freezing water'},
  combat:{name:'Ice Spear', text:'melee charge'},
  utility:{name:'Deep Diver', text:'hunts deep fish'},
  biomes:[BIOME.TUNDRA],
  temperament:'skittish', nocturnal:false,
  feed:2, weight:0.4, size:1.2,
  body:'bird', cols:['#2e3a52','#a1a6b1','#19202d'],
  flags:['wings','crest'],
});
