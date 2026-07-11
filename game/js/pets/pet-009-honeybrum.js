// 009 · Honeybrum — Nature · Tier 2
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/honeybrum/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:9, slug:'honeybrum', name:'Honeybrum',
  element:'Nature', el:'🌿', tier:'Tier 2',
  desc:'Round bear with a honeycomb grow-frame on its back.',
  passive:{name:'Sweet Tooth', text:'food spoils 50% slower'},
  combat:{name:'Bee Swarm', text:'sends bees to sting target'},
  utility:{name:'Honey Maker', text:'yields sweet honey daily'},
  biomes:[BIOME.FOREST],
  temperament:'curious', nocturnal:false,
  feed:2, weight:0.4, size:1.25,
  body:'biped', cols:['#b98a3e','#e0caa8','#664c22'],
  flags:['shell'],
});
