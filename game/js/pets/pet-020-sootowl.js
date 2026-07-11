// 020 · Sootowl — Fire · Tier 2
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/sootowl/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:20, slug:'sootowl', name:'Sootowl',
  element:'Fire', el:'🔥', tier:'Tier 2',
  desc:'Charcoal owl with ember eyes.',
  passive:{name:'Thermal Glide', text:'flies endlessly over hot biomes'},
  combat:{name:'Soot Flash', text:'blinds targets'},
  utility:{name:'Fly', text:'scouts volcano regions'},
  biomes:[BIOME.VOLC],
  temperament:'bold', nocturnal:false,
  feed:2, weight:0.4, size:1,
  body:'bird', cols:['#4a423e','#aeaaa8','#292422'],
  flags:['wings','glowEyes'],
});
