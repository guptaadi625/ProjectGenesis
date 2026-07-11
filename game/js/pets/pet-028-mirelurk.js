// 028 · Mirelurk — Water · Tier 3
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/mirelurk/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:28, slug:'mirelurk', name:'Mirelurk',
  element:'Water', el:'💧', tier:'Tier 3',
  desc:'Colossal salamander wearing an ancient stone crown.',
  passive:{name:'Purification', text:'cleans swamp poison'},
  combat:{name:'Swamp Chomp', text:'huge single-target bite'},
  utility:{name:'Dredger', text:'harvests clay and mud'},
  biomes:[BIOME.SWAMP],
  temperament:'curious', nocturnal:false,
  feed:3, weight:0.15, size:1.5,
  body:'quad', cols:['#4e7a60','#afc3b7','#2b4335'],
  flags:['crown'],
});
