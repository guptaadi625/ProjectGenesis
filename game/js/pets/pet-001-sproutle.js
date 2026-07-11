// 001 · Sproutle — Nature · Starter Tier 1
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/sproutle/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:1, slug:'sproutle', name:'Sproutle',
  element:'Nature', el:'🌿', tier:'Starter Tier 1',
  desc:'Small seedling wearing a leaf umbrella.',
  passive:{name:'Herbivore', text:'increases nearby berry growth speed'},
  combat:{name:'Seed Shot', text:'ranged seed projectile'},
  utility:{name:'Watering', text:'irrigates a single plot'},
  biomes:[BIOME.FOREST],
  temperament:'curious', nocturnal:false,
  feed:1, weight:1, size:0.9,
  body:'blob', cols:['#74c25c','#c0e4b6','#406b33'],
  flags:['leafTop'],
});
