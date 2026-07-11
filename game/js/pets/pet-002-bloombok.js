// 002 · Bloombok — Nature · Starter Tier 2
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/bloombok/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:2, slug:'bloombok', name:'Bloombok',
  element:'Nature', el:'🌿', tier:'Starter Tier 2',
  desc:'Antelope with flowers blooming in its footprints.',
  passive:{name:'Flora Step', text:'increases player movement speed on grass'},
  combat:{name:'Petal Storm', text:'creates a leaf tornado around the player'},
  utility:{name:'Fertilize', text:'speeds crop growth by 50%'},
  biomes:[BIOME.FOREST],
  temperament:'curious', nocturnal:false,
  feed:2, weight:0.4, size:1.1,
  body:'quad', cols:['#7fc95e','#c5e7b7','#466f34'],
  flags:['leafTop','crest'],
});
