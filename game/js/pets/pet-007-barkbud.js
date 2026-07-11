// 007 · Barkbud — Nature · Tier 1
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/barkbud/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:7, slug:'barkbud', name:'Barkbud',
  element:'Nature', el:'🌿', tier:'Tier 1',
  desc:'Small deer calf with wood plates and moss freckles.',
  passive:{name:'Camouflage', text:'reduced aggro in forests'},
  combat:{name:'Headbutt', text:'melee dash'},
  utility:{name:'Herb Hunter', text:'finds rare healing flowers'},
  biomes:[BIOME.FOREST],
  temperament:'curious', nocturnal:false,
  feed:1, weight:1, size:0.9,
  body:'quad', cols:['#8a9a5e','#cad2b7','#4c5534'],
  flags:['earLong'],
});
