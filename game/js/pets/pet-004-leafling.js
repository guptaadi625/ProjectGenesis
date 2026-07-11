// 004 · Leafling — Nature · Tier 1
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/leafling/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:4, slug:'leafling', name:'Leafling',
  element:'Nature', el:'🌿', tier:'Tier 1',
  desc:'Tiny sprite shaped like a folded leaf.',
  passive:{name:'Rustle', text:'chirps near hidden chests'},
  combat:{name:'Leaf Cut', text:'melee slash'},
  utility:{name:'Forage', text:'gathers loose berries'},
  biomes:[BIOME.FOREST],
  temperament:'curious', nocturnal:false,
  feed:1, weight:1, size:1,
  body:'blob', cols:['#6bbf59','#bce2b4','#3b6931'],
  flags:['leafTop'],
  custom:'leafling',
});
