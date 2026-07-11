// 024 · Streamurr — Water · Starter Tier 2
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/streamurr/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:24, slug:'streamurr', name:'Streamurr',
  element:'Water', el:'💧', tier:'Starter Tier 2',
  desc:'Sleek fin-tailed otter.',
  passive:{name:'Swim Assist', text:'increases swim speed'},
  combat:{name:'Riptide', text:'spinning splash'},
  utility:{name:'Sprinkler', text:'irrigates multiple plots'},
  biomes:[BIOME.SAND,BIOME.SWAMP],
  temperament:'curious', nocturnal:false,
  feed:2, weight:0.4, size:1.1,
  body:'quad', cols:['#6fb8d8','#bedfed','#3d6577'],
  flags:['earFin','whiskers'],
});
