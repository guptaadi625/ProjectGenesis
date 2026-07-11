// 026 · Glowpole — Water · Tier 1
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/glowpole/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:26, slug:'glowpole', name:'Glowpole',
  element:'Water', el:'💧', tier:'Tier 1',
  desc:'Bioluminescent tadpole.',
  passive:{name:'Deep Light', text:'illuminates deep water'},
  combat:{name:'Tail Slap', text:'melee swing'},
  utility:{name:'Underwater Torch', text:'marks paths'},
  biomes:[BIOME.SAND,BIOME.SWAMP],
  temperament:'curious', nocturnal:false,
  feed:1, weight:1, size:1,
  body:'blob', cols:['#59c9c0','#b4e7e3','#316f6a'],
  flags:['earFin'],
  custom:'glowpole',
});
