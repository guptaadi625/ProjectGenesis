// 035 · Blizzhare — Ice · Tier 2
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/blizzhare/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:35, slug:'blizzhare', name:'Blizzhare',
  element:'Ice', el:'❄️', tier:'Tier 2',
  desc:'Arctic hare running over powder snow.',
  passive:{name:'Light Foot', text:'never sinks in snow'},
  combat:{name:'Freeze Kick', text:'chills targets, slowing move speed'},
  utility:{name:'Ice Courier', text:'fastest tundra ground travel'},
  biomes:[BIOME.TUNDRA],
  temperament:'skittish', nocturnal:false,
  feed:2, weight:0.4, size:1,
  body:'biped', cols:['#e8f4fb','#f5fafd','#80868a'],
  flags:['earLong'],
});
