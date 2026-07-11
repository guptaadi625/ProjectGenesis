// 107 · Voidara — Cosmic · Tier 2
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/voidara/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:107, slug:'voidara', name:'Voidara',
  element:'Cosmic', el:'🌌', tier:'Tier 2',
  desc:'Antlered star-wraith.',
  passive:{name:'Float Aura', text:'negates fall damage entirely'},
  combat:{name:'Event Horizon', text:'draws in and damages targets'},
  utility:{name:'Zero-G', text:'enables flight building'},
  biomes:[BIOME.SAVAN,BIOME.FOREST],
  temperament:'curious', nocturnal:true,
  feed:2, weight:0.4, size:1.25,
  body:'quad', cols:['#4a4570','#aeabbf','#29263e'],
  flags:['antlers','glowEyes','fly'],
});
