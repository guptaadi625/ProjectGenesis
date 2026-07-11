// 010 · Thistlehog — Nature · Tier 1
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/thistlehog/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:10, slug:'thistlehog', name:'Thistlehog',
  element:'Nature', el:'🌿', tier:'Tier 1',
  desc:'Grumpy boar covered in prickly burrs.',
  passive:{name:'Unstoppable', text:'prevents knockback'},
  combat:{name:'Burr Spin', text:'rolls like a wheel into targets'},
  utility:{name:'Clear Brush', text:'tramples grass to clear building sites'},
  biomes:[BIOME.FOREST],
  temperament:'curious', nocturnal:false,
  feed:1, weight:1, size:1,
  body:'quad', cols:['#8a9a4e','#cad2af','#4c552b'],
  flags:['spikesBack'],
  custom:'thistlehog',
});
