// 095 · Mushmite — Shadow · Tier 1
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/mushmite/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:95, slug:'mushmite', name:'Mushmite',
  element:'Shadow', el:'🌑', tier:'Tier 1',
  desc:'Tiny bug herding small mushrooms.',
  passive:{name:'Mushroom Boost', text:'mushroom yields +25%'},
  combat:{name:'Spore Spit', text:'poison DoT'},
  utility:{name:'Fungus Farmer', text:'tends mushroom beds'},
  biomes:[BIOME.SWAMP],
  temperament:'skittish', nocturnal:true,
  feed:1, weight:1, size:0.75,
  body:'bug', cols:['#7a6a8a','#c3bcca','#433a4c'],
  flags:['leafTop'],
});
