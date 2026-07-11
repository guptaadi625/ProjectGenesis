// 018 · Cindershell — Fire · Tier 2
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/cindershell/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:18, slug:'cindershell', name:'Cindershell',
  element:'Fire', el:'🔥', tier:'Tier 2',
  desc:'Tortoise carrying a hot lava pool on its shell.',
  passive:{name:'Cookhouse', text:'enables portable cooking anywhere'},
  combat:{name:'Lava Spit', text:'slow pools on ground'},
  utility:{name:'Smelting', text:'smelts glass/brick'},
  biomes:[BIOME.VOLC],
  temperament:'bold', nocturnal:false,
  feed:2, weight:0.4, size:1.2,
  body:'turtle', cols:['#a84e1d','#d8af99','#5c2b10'],
  flags:['shell'],
});
