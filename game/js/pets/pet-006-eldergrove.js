// 006 · Eldergrove — Nature · Tier 3
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/eldergrove/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:6, slug:'eldergrove', name:'Eldergrove',
  element:'Nature', el:'🌿', tier:'Tier 3',
  desc:'Tall, slow treant with a bird nest in its leafy crown.',
  passive:{name:'Grove Bond', text:'increases max HP of wood structures'},
  combat:{name:'Log Hammer', text:'heavy ground smash'},
  utility:{name:'Lumberjack', text:'doubles wood chopped'},
  biomes:[BIOME.FOREST],
  temperament:'curious', nocturnal:false,
  feed:3, weight:0.15, size:1.4,
  body:'golem', cols:['#4e7d42','#afc5aa','#2b4524'],
  flags:['leafTop'],
});
