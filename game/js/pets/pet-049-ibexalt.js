// 049 · Ibexalt — Earth · Tier 2
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/ibexalt/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:49, slug:'ibexalt', name:'Ibexalt',
  element:'Earth', el:'🪨', tier:'Tier 2',
  desc:'Majestic ibex with horn crystals.',
  passive:{name:'Oxygen Reserve', text:'oxygen meter lasts +50%'},
  combat:{name:'Apex Leap', text:'falls on enemies'},
  utility:{name:'Climbing Mount', text:'fast vertical travel'},
  biomes:[BIOME.CRYST],
  temperament:'placid', nocturnal:false,
  feed:2, weight:0.4, size:1.25,
  body:'quad', cols:['#b8b0c8','#dfdbe6','#65616e'],
  flags:['hornCurved'],
});
