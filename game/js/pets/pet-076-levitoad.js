// 076 · Levitoad — Wind · Tier 2
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/levitoad/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:76, slug:'levitoad', name:'Levitoad',
  element:'Wind', el:'🌀', tier:'Tier 2',
  desc:'Hovering boulder-toad.',
  passive:{name:'Lighten pack', text:'increases carrying capacity by 15%'},
  combat:{name:'Grav Slam', text:'slams ground with force'},
  utility:{name:'Hover Carriage', text:'slow hovering mount'},
  biomes:[BIOME.SAVAN,BIOME.SAND],
  temperament:'skittish', nocturnal:false,
  feed:2, weight:0.4, size:1.15,
  body:'biped', cols:['#8a9a6e','#cad2be','#4c553d'],
  flags:['fly'],
});
