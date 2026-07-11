// 074 · Aeroflora — Wind · Tier 2
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/aeroflora/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:74, slug:'aeroflora', name:'Aeroflora',
  element:'Wind', el:'🌀', tier:'Tier 2',
  desc:'Floating garden medusa.',
  passive:{name:'Pollen Breath', text:'heals party slowly'},
  combat:{name:'Vinery Whip', text:'AOE vine swing'},
  utility:{name:'Seed Sower', text:'auto-replants forests'},
  biomes:[BIOME.SAVAN,BIOME.SAND],
  temperament:'skittish', nocturnal:false,
  feed:2, weight:0.4, size:1.1,
  body:'ghost', cols:['#a8d89a','#d8edd2','#5c7755'],
  flags:['fly','leafTop'],
});
