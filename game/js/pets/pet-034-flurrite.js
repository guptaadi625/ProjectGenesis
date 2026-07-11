// 034 · Flurrite — Ice · Tier 1
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/flurrite/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:34, slug:'flurrite', name:'Flurrite',
  element:'Ice', el:'❄️', tier:'Tier 1',
  desc:'Snowball lemming with icicle whiskers.',
  passive:{name:'Snow Step', text:'no footsteps left behind'},
  combat:{name:'Snow Roll', text:'impact hit'},
  utility:{name:'Snow Digger', text:'finds buried items'},
  biomes:[BIOME.TUNDRA],
  temperament:'skittish', nocturnal:false,
  feed:1, weight:1, size:1,
  body:'blob', cols:['#eef7fd','#f7fbfe','#83888b'],
  flags:['whiskers'],
  custom:'flurrite',
});
