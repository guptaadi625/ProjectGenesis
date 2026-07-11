// 005 · Canopine — Nature · Tier 2
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/canopine/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:5, slug:'canopine', name:'Canopine',
  element:'Nature', el:'🌿', tier:'Tier 2',
  desc:'Porcupine whose quills are tiny green saplings.',
  passive:{name:'Spiky Shell', text:'deals damage to attackers'},
  combat:{name:'Quill Spray', text:'multi-directional needle shot'},
  utility:{name:'Planter', text:'plants seed rows'},
  biomes:[BIOME.FOREST],
  temperament:'curious', nocturnal:false,
  feed:2, weight:0.4, size:0.9,
  body:'quad', cols:['#5da84c','#b6d8ae','#335c2a'],
  flags:['spikesBack'],
});
