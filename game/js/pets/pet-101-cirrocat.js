// 101 · Cirrocat — Cosmic · Tier 2
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/cirrocat/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:101, slug:'cirrocat', name:'Cirrocat',
  element:'Cosmic', el:'🌌', tier:'Tier 2',
  desc:'Cloud cat leaving vapor trails.',
  passive:{name:'Contrail', text:'faster player sprints'},
  combat:{name:'Contrail Dash', text:'wind slash'},
  utility:{name:'Skywriter', text:'pings coordinates on map'},
  biomes:[BIOME.SAVAN,BIOME.FOREST],
  temperament:'curious', nocturnal:false,
  feed:2, weight:0.4, size:1,
  body:'quad', cols:['#e8ecf4','#f5f6fa','#808286'],
  flags:['tailPuff','fly'],
});
