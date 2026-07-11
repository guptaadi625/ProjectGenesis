// 090 · Umbrelynx — Shadow · Tier 2
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/umbrelynx/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:90, slug:'umbrelynx', name:'Umbrelynx',
  element:'Shadow', el:'🌑', tier:'Tier 2',
  desc:'Panther split down the middle with stars.',
  passive:{name:'Dark Cover', text:'player invisible at night'},
  combat:{name:'Shadow Lunge', text:'dash from shadow'},
  utility:{name:'Mount', text:'fastest night mount'},
  biomes:[BIOME.SWAMP],
  temperament:'skittish', nocturnal:true,
  feed:2, weight:0.4, size:1.2,
  body:'quad', cols:['#454065','#aba9ba','#262338'],
  flags:['glowEyes','tailPuff'],
});
