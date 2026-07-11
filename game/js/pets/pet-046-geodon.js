// 046 · Geodon — Earth · Tier 2
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/geodon/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:46, slug:'geodon', name:'Geodon',
  element:'Earth', el:'🪨', tier:'Tier 2',
  desc:'Armadillo with a gemstone shell.',
  passive:{name:'Stonewall', text:'immune to fall rock damage'},
  combat:{name:'Roll Smash', text:'armored spin'},
  utility:{name:'Miner', text:'mines stone blocks'},
  biomes:[BIOME.CRYST],
  temperament:'placid', nocturnal:false,
  feed:2, weight:0.4, size:1.1,
  body:'quad', cols:['#8f86a8','#cdc9d8','#4f4a5c'],
  flags:['shell','spikesBack'],
});
