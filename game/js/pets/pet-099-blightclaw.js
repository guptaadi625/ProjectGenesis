// 099 · Blightclaw — Shadow · Tier 2
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/blightclaw/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:99, slug:'blightclaw', name:'Blightclaw',
  element:'Shadow', el:'🌑', tier:'Tier 2',
  desc:'Lizard with skeletal bones and poison tail.',
  passive:{name:'Corrosion', text:'degrades enemy armor on hit'},
  combat:{name:'Tail Stinger', text:'decent poison damage'},
  utility:{name:'Digger', text:'digs toxic mud'},
  biomes:[BIOME.SWAMP],
  temperament:'skittish', nocturnal:true,
  hostile:true, dmg:8, hp:55,
  feed:2, weight:0.4, size:1.1,
  body:'quad', cols:['#7a8a52','#c3cab1','#434c2d'],
  flags:['spikesBack','glowEyes'],
});
