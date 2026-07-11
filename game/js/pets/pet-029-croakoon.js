// 029 · Croakoon — Water · Tier 1
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/croakoon/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:29, slug:'croakoon', name:'Croakoon',
  element:'Water', el:'💧', tier:'Tier 1',
  desc:'Raccoon frog that washes food.',
  passive:{name:'Clean Food', text:'eating heals more HP'},
  combat:{name:'Tongue Snap', text:'pulls target close'},
  utility:{name:'Scavenger', text:'dives for metal junk'},
  biomes:[BIOME.SAND,BIOME.SWAMP],
  temperament:'curious', nocturnal:false,
  feed:1, weight:1, size:0.95,
  body:'biped', cols:['#7cae8a','#c4dbca','#44604c'],
  flags:['mask'],
});
