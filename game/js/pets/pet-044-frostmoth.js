// 044 · Frostmoth — Ice · Tier 2
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/frostmoth/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:44, slug:'frostmoth', name:'Frostmoth',
  element:'Ice', el:'❄️', tier:'Tier 2',
  desc:'Snow-patterned moth.',
  passive:{name:'Freezer', text:'stops food spoilage'},
  combat:{name:'Frost Dust', text:'freezes targets'},
  utility:{name:'Cold Store', text:'preserves crop seeds'},
  biomes:[BIOME.TUNDRA],
  temperament:'skittish', nocturnal:false,
  feed:2, weight:0.4, size:0.9,
  body:'bug', cols:['#e8f0f8','#f5f8fc','#808488'],
  flags:['wings'],
});
