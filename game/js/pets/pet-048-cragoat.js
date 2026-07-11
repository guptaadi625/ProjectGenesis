// 048 · Cragoat — Earth · Tier 1
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/cragoat/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:48, slug:'cragoat', name:'Cragoat',
  element:'Earth', el:'🪨', tier:'Tier 1',
  desc:'Goat with stone hooves.',
  passive:{name:'Slope Foot', text:'no slip on cliff sides'},
  combat:{name:'Horn Bash', text:'melee charge'},
  utility:{name:'Climber', text:'mount climbs steep cliffs'},
  biomes:[BIOME.CRYST],
  temperament:'placid', nocturnal:false,
  feed:1, weight:1, size:1,
  body:'quad', cols:['#9a9a9a','#d2d2d2','#555555'],
  flags:['hornCurved'],
});
