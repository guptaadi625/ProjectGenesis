// 019 · Lavaslug — Fire · Tier 1
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/lavaslug/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:19, slug:'lavaslug', name:'Lavaslug',
  element:'Fire', el:'🔥', tier:'Tier 1',
  desc:'Magma slug leaving a molten trail.',
  passive:{name:'Melt', text:'destroys snow blocks'},
  combat:{name:'Hot Spit', text:'melee acid'},
  utility:{name:'Obsidian Maker', text:'cools into obsidian chunks'},
  biomes:[BIOME.VOLC],
  temperament:'bold', nocturnal:false,
  feed:1, weight:1, size:0.9,
  body:'slug', cols:['#ff7b2d','#ffc4a1','#8c4419'],
  flags:[],
});
