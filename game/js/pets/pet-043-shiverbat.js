// 043 · Shiverbat — Ice · Tier 1
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/shiverbat/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:43, slug:'shiverbat', name:'Shiverbat',
  element:'Ice', el:'❄️', tier:'Tier 1',
  desc:'frosted glass bat.',
  passive:{name:'Sonar Echo', text:'pings crevasses'},
  combat:{name:'Sonic Chill', text:'screech slows enemies'},
  utility:{name:'Cavern Map', text:'reveals ice tunnels'},
  biomes:[BIOME.TUNDRA],
  temperament:'skittish', nocturnal:true,
  feed:1, weight:1, size:0.85,
  body:'bird', cols:['#bcd8ee','#e1edf7','#677783'],
  flags:['wings','glowEyes'],
});
