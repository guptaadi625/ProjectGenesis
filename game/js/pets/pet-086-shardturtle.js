// 086 · Shardturtle — Crystal · Tier 1
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/shardturtle/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:86, slug:'shardturtle', name:'Shardturtle',
  element:'Crystal', el:'🔮', tier:'Tier 1',
  desc:'Turtle with sapphire plates.',
  passive:{name:'Mana Link', text:'recharges pet powers'},
  combat:{name:'Crystal Spikes', text:'AoE shell throw'},
  utility:{name:'Shield', text:'increases base security'},
  biomes:[BIOME.CRYST],
  temperament:'placid', nocturnal:false,
  feed:1, weight:1, size:1,
  body:'turtle', cols:['#9ab2e8','#d2dcf5','#556280'],
  flags:['shell'],
});
