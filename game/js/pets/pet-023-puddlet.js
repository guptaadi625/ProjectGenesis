// 023 · Puddlet — Water · Starter Tier 1
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/puddlet/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:23, slug:'puddlet', name:'Puddlet',
  element:'Water', el:'💧', tier:'Starter Tier 1',
  desc:'River-otter holding a water bubble.',
  passive:{name:'Compass Well', text:'marks water sources'},
  combat:{name:'Water Jet', text:'pushes back targets'},
  utility:{name:'Crop Waterer', text:'waters 1 field'},
  biomes:[BIOME.SAND,BIOME.SWAMP],
  temperament:'curious', nocturnal:false,
  feed:1, weight:1, size:1,
  body:'quad', cols:['#7cc4e8','#c4e4f5','#446c80'],
  flags:['whiskers','bubble'],
  custom:'puddlet',
});
