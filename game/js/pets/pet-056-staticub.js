// 056 · Staticub — Lightning · Tier 1
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/staticub/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:56, slug:'staticub', name:'Staticub',
  element:'Lightning', el:'⚡', tier:'Tier 1',
  desc:'Spark bear cub with static fur.',
  passive:{name:'Static Charge', text:'recharges player batteries'},
  combat:{name:'Spark Swipe', text:'melee stun'},
  utility:{name:'Generator', text:'powers small grids'},
  biomes:[BIOME.SAVAN,BIOME.CRYST],
  temperament:'bold', nocturnal:false,
  feed:1, weight:1, size:1,
  body:'biped', cols:['#f2df7a','#f9f1c3','#857b43'],
  flags:['earRound','tailBolt'],
  custom:'staticub',
});
