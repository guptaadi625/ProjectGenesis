// 089 · Wispurr — Shadow · Tier 1
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/wispurr/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:89, slug:'wispurr', name:'Wispurr',
  element:'Shadow', el:'🌑', tier:'Tier 1',
  desc:'Shadow kitten with glowing purple eyes.',
  passive:{name:'Shadow Tread', text:'undetected by wild wisps'},
  combat:{name:'Scratch', text:'quick claw slash'},
  utility:{name:'Lockpicker', text:'opens chests without keys'},
  biomes:[BIOME.SWAMP],
  temperament:'skittish', nocturnal:true,
  feed:1, weight:1, size:1,
  body:'quad', cols:['#6a5a92','#bcb5ce','#3a3250'],
  flags:['glowEyes'],
  custom:'wispurr',
});
