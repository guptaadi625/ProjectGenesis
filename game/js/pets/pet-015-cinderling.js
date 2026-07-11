// 015 · Cinderling — Fire · Tier 1
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/cinderling/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:15, slug:'cinderling', name:'Cinderling',
  element:'Fire', el:'🔥', tier:'Tier 1',
  desc:'Ash imp with coal eyes.',
  passive:{name:'Soot Veil', text:'reduces visibility in smoke'},
  combat:{name:'Coal Pitch', text:'throws hot coals'},
  utility:{name:'Stoker', text:'keeps ovens fueled'},
  biomes:[BIOME.VOLC],
  temperament:'bold', nocturnal:false,
  feed:1, weight:1, size:0.85,
  body:'biped', cols:['#5c5450','#b6b2b0','#332e2c'],
  flags:['glowEyes'],
});
