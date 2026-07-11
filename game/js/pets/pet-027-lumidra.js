// 027 · Lumidra — Water · Tier 2
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/lumidra/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:27, slug:'lumidra', name:'Lumidra',
  element:'Water', el:'💧', tier:'Tier 2',
  desc:'Axolotl dragon strung with glowing light organs.',
  passive:{name:'Murky Eyes', text:'clear vision under dark seas'},
  combat:{name:'Dazzle Swirl', text:'stuns nearby ocean enemies'},
  utility:{name:'Water Mount', text:'fastest ocean mount'},
  biomes:[BIOME.SAND,BIOME.SWAMP],
  temperament:'curious', nocturnal:false,
  feed:2, weight:0.4, size:1.2,
  body:'serpent', cols:['#59c9c0','#b4e7e3','#316f6a'],
  flags:['glowEyes','earFin'],
});
