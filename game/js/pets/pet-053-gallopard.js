// 053 · Gallopard — Earth · Tier 2
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/gallopard/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:53, slug:'gallopard', name:'Gallopard',
  element:'Earth', el:'🪨', tier:'Tier 2',
  desc:'Horse-cat hybrid built for cargo haul.',
  passive:{name:'Draft Horse', text:'mount stamina +30%'},
  combat:{name:'Trample', text:'charges over enemies'},
  utility:{name:'Towing Mount', text:'pulls heavy mining carts'},
  biomes:[BIOME.SAVAN],
  temperament:'placid', nocturnal:false,
  feed:2, weight:0.4, size:1.25,
  body:'quad', cols:['#c9a05e','#e7d4b7','#6f5834'],
  flags:['earLong'],
});
