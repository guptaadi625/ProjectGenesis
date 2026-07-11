// 040 · Mammorast — Ice · Tier 2
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/mammorast/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:40, slug:'mammorast', name:'Mammorast',
  element:'Ice', el:'❄️', tier:'Tier 2',
  desc:'Mammoth with blue ice tusks.',
  passive:{name:'Blizzard Shield', text:'negates blizzard movement penalty'},
  combat:{name:'Tundra Stamp', text:'stuns groups of enemies'},
  utility:{name:'Plow', text:'clears snow from build zones'},
  biomes:[BIOME.TUNDRA],
  temperament:'skittish', nocturnal:false,
  feed:2, weight:0.4, size:1.4,
  body:'quad', cols:['#cfc2b2','#e9e4dc','#726b62'],
  flags:['hornCurved'],
});
