// 021 · Pyrelisk — Fire · Tier 2
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/pyrelisk/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:21, slug:'pyrelisk', name:'Pyrelisk',
  element:'Fire', el:'🔥', tier:'Tier 2',
  desc:'Magma beetle with furnace abdomen.',
  passive:{name:'Heat Sink', text:'absorbs fire attacks'},
  combat:{name:'Furnace Beam', text:'shoots a hot laser'},
  utility:{name:'Kiln', text:'cooks ceramics'},
  biomes:[BIOME.VOLC],
  temperament:'bold', nocturnal:false,
  feed:2, weight:0.4, size:1,
  body:'bug', cols:['#b3502a','#ddb09f','#622c17'],
  flags:['shell','glowEyes'],
});
