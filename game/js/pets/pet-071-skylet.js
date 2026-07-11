// 071 · Skylet — Wind · Tier 1
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/skylet/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:71, slug:'skylet', name:'Skylet',
  element:'Wind', el:'🌀', tier:'Tier 1',
  desc:'Tiny bird running on air.',
  passive:{name:'Jump Boost', text:'player jumps +1m'},
  combat:{name:'Plunge Peck', text:'quick dive strike'},
  utility:{name:'Item Fetcher', text:'grabs items from cliffs'},
  biomes:[BIOME.SAVAN,BIOME.SAND],
  temperament:'skittish', nocturnal:false,
  feed:1, weight:1, size:0.8,
  body:'bird', cols:['#8fc8e8','#cde6f5','#4f6e80'],
  flags:['wings'],
});
