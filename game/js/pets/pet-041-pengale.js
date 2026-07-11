// 041 · Pengale — Ice · Tier 1
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/pengale/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:41, slug:'pengale', name:'Pengale',
  element:'Ice', el:'❄️', tier:'Tier 1',
  desc:'Penguin that slides on its belly.',
  passive:{name:'Fisherman', text:'detects fish schools under ice'},
  combat:{name:'Toboggan', text:'slams forward'},
  utility:{name:'Ice Fisher', text:'gathers fish'},
  biomes:[BIOME.TUNDRA],
  temperament:'skittish', nocturnal:false,
  feed:1, weight:1, size:0.95,
  body:'bird', cols:['#3e465c','#a8acb6','#222733'],
  flags:['wings'],
});
