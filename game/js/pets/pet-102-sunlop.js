// 102 · Sunlop — Cosmic · Tier 1
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/sunlop/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:102, slug:'sunlop', name:'Sunlop',
  element:'Cosmic', el:'🌌', tier:'Tier 1',
  desc:'Rabbit with ears that track the sun.',
  passive:{name:'Solar Charge', text:'speeds up campfire fires'},
  combat:{name:'Sun Kick', text:'blind attack'},
  utility:{name:'Solar Panel', text:'charges batteries'},
  biomes:[BIOME.SAVAN,BIOME.FOREST],
  temperament:'curious', nocturnal:false,
  feed:1, weight:1, size:1,
  body:'biped', cols:['#f2d15c','#f9eab6','#857333'],
  flags:['earLong'],
  custom:'sunlop',
});
