// 008 · Verdantler — Nature · Tier 2
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/verdantler/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:8, slug:'verdantler', name:'Verdantler',
  element:'Nature', el:'🌿', tier:'Tier 2',
  desc:'Luminous stag whose path leaves glowing green grass.',
  passive:{name:'Aura of Growth', text:'terraforms paths slowly'},
  combat:{name:'Sunlight Beam', text:'piercing beam'},
  utility:{name:'Mount', text:'rideable ground steed'},
  biomes:[BIOME.FOREST],
  temperament:'curious', nocturnal:false,
  feed:2, weight:0.4, size:1.2,
  body:'quad', cols:['#7fd88a','#c5edca','#46774c'],
  flags:['antlers','glowEyes'],
});
