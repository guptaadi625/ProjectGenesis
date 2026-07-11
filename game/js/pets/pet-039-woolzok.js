// 039 · Woolzok — Ice · Tier 1
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/woolzok/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:39, slug:'woolzok', name:'Woolzok',
  element:'Ice', el:'❄️', tier:'Tier 1',
  desc:'Fluffy yak calf.',
  passive:{name:'Insulated Fleece', text:'reduces cold damage'},
  combat:{name:'Headbutt', text:'deflects projectiles'},
  utility:{name:'Wool Producer', text:'sheared for wool'},
  biomes:[BIOME.TUNDRA],
  temperament:'skittish', nocturnal:false,
  feed:1, weight:1, size:1.05,
  body:'quad', cols:['#dcd2c2','#efebe4','#79746b'],
  flags:['hornS'],
});
