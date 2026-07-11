// 075 · Gustail — Wind · Tier 1
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/gustail/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:75, slug:'gustail', name:'Gustail',
  element:'Wind', el:'🌀', tier:'Tier 1',
  desc:'Squirrel glider with windsock tail.',
  passive:{name:'Glide', text:'glider distance +20%'},
  combat:{name:'Tail Twist', text:'mini-cyclone'},
  utility:{name:'Retriever', text:'grabs lost backpacks'},
  biomes:[BIOME.SAVAN,BIOME.SAND],
  temperament:'skittish', nocturnal:false,
  feed:1, weight:1, size:0.9,
  body:'quad', cols:['#c98a5e','#e7cab7','#6f4c34'],
  flags:['tailPuff'],
});
