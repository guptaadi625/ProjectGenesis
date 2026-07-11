// 069 · Nimbusk — Wind · Tier 3
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/nimbusk/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:69, slug:'nimbusk', name:'Nimbusk',
  element:'Wind', el:'🌀', tier:'Tier 3',
  desc:'Bison storm cloud flyer.',
  passive:{name:'Cyclone Wall', text:'prevents gale wind slides'},
  combat:{name:'Microburst', text:'crushes target with high pressure'},
  utility:{name:'Flying Mount', text:'heavy air transport'},
  biomes:[BIOME.SAVAN,BIOME.SAND],
  temperament:'skittish', nocturnal:false,
  feed:3, weight:0.15, size:1.4,
  body:'quad', cols:['#d8dce8','#edeff5','#777980'],
  flags:['fly','hornS'],
});
