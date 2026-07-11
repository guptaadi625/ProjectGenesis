// 077 · Galehawk — Wind · Tier 2
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/galehawk/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:77, slug:'galehawk', name:'Galehawk',
  element:'Wind', el:'🌀', tier:'Tier 2',
  desc:'Silver hawk creating draft currents.',
  passive:{name:'Eye of Wind', text:'reveals distant dungeon doors'},
  combat:{name:'Gale Swoop', text:'blows away targets'},
  utility:{name:'Map Sketcher', text:'draws maps automatically'},
  biomes:[BIOME.SAVAN,BIOME.SAND],
  temperament:'skittish', nocturnal:false,
  feed:2, weight:0.4, size:1.1,
  body:'bird', cols:['#c8ccd8','#e6e8ed','#6e7077'],
  flags:['wings'],
});
