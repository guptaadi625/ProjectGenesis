// 031 · Drakeel — Water · Tier 2
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/drakeel/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:31, slug:'drakeel', name:'Drakeel',
  element:'Water', el:'💧', tier:'Tier 2',
  desc:'Electric eel dragon.',
  passive:{name:'Insulated', text:'immune to electric shocks'},
  combat:{name:'Spark Coil', text:'shocks water'},
  utility:{name:'Battery', text:'links power grids'},
  biomes:[BIOME.SAND,BIOME.SWAMP],
  temperament:'curious', nocturnal:false,
  feed:2, weight:0.4, size:1.15,
  body:'serpent', cols:['#3fc9c9','#a9e7e7','#236f6f'],
  flags:['tailBolt','glowEyes'],
});
