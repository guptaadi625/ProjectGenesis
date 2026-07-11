// 096 · Fungle — Shadow · Tier 2
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/fungle/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:96, slug:'fungle', name:'Fungle',
  element:'Shadow', el:'🌑', tier:'Tier 2',
  desc:'Frog with toxic mushroom cap.',
  passive:{name:'Gas Filter', text:'immune to swamp poison gas'},
  combat:{name:'Toxic Spit', text:'poison spit'},
  utility:{name:'Chemist', text:'brews poison potions'},
  biomes:[BIOME.SWAMP],
  temperament:'skittish', nocturnal:true,
  feed:2, weight:0.4, size:0.95,
  body:'biped', cols:['#6f8f5e','#becdb7','#3d4f34'],
  flags:['leafTop'],
});
