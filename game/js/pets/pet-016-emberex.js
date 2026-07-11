// 016 · Emberex — Fire · Tier 2
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/emberex/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:16, slug:'emberex', name:'Emberex',
  element:'Fire', el:'🔥', tier:'Tier 2',
  desc:'Raptor wreathed in ash and sparks.',
  passive:{name:'Adrenaline', text:'speeds attack rate when low HP'},
  combat:{name:'Magma Kick', text:'stomp creates heat waves'},
  utility:{name:'Mount', text:'fast land mount'},
  biomes:[BIOME.VOLC],
  temperament:'bold', nocturnal:false,
  feed:2, weight:0.4, size:1.2,
  body:'biped', cols:['#d96a2b','#eebca0','#773a18'],
  flags:['crest','tailFlame'],
});
