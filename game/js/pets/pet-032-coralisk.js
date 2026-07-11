// 032 · Coralisk — Water · Tier 2
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/coralisk/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:32, slug:'coralisk', name:'Coralisk',
  element:'Water', el:'💧', tier:'Tier 2',
  desc:'Serpent covered in living coral reefs.',
  passive:{name:'Reef Guard', text:'regenerates HP in ocean'},
  combat:{name:'Spine Toss', text:'fires sharp coral'},
  utility:{name:'Coral Maker', text:'grows breakwaters'},
  biomes:[BIOME.SAND,BIOME.SWAMP],
  temperament:'curious', nocturnal:false,
  feed:2, weight:0.4, size:1.25,
  body:'serpent', cols:['#e88a8a','#f5caca','#804c4c'],
  flags:['spikesBack'],
});
