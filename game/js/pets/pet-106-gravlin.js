// 106 · Gravlin — Cosmic · Tier 1
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/gravlin/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:106, slug:'gravlin', name:'Gravlin',
  element:'Cosmic', el:'🌌', tier:'Tier 1',
  desc:'Gravity-defying rock imp.',
  passive:{name:'High Jump', text:'player jumps 30% higher'},
  combat:{name:'Grav Orb', text:'slows down targets'},
  utility:{name:'Crane', text:'lifts heavy buildings'},
  biomes:[BIOME.SAVAN,BIOME.FOREST],
  temperament:'curious', nocturnal:false,
  feed:1, weight:1, size:0.85,
  body:'biped', cols:['#8a7ab8','#cac3df','#4c4365'],
  flags:['hornS','fly'],
});
