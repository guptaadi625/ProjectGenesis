// 072 · Falcorrent — Wind · Tier 2
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/falcorrent/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:72, slug:'falcorrent', name:'Falcorrent',
  element:'Wind', el:'🌀', tier:'Tier 2',
  desc:'Falcon surfing slipstreams.',
  passive:{name:'Slipstream', text:'party runs 10% faster'},
  combat:{name:'Wind Slice', text:'ranged cutting projectile'},
  utility:{name:'Light Flyer', text:'first flying mount'},
  biomes:[BIOME.SAVAN,BIOME.SAND],
  temperament:'skittish', nocturnal:false,
  feed:2, weight:0.4, size:1.05,
  body:'bird', cols:['#6fa8d8','#bed8ed','#3d5c77'],
  flags:['wings','crest'],
});
