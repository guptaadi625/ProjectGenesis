// 081 · Shardhorn — Crystal · Tier 2
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/shardhorn/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:81, slug:'shardhorn', name:'Shardhorn',
  element:'Crystal', el:'🔮', tier:'Tier 2',
  desc:'Ram with diamond head plates.',
  passive:{name:'Armor Up', text:'increases player armor defense'},
  combat:{name:'Crystal Ram', text:'breaks boss shields'},
  utility:{name:'Breaker', text:'demolishes base rocks'},
  biomes:[BIOME.CRYST],
  temperament:'placid', nocturnal:false,
  feed:2, weight:0.4, size:1.2,
  body:'quad', cols:['#cfc2e8','#e9e4f5','#726b80'],
  flags:['hornCurved','shell'],
});
