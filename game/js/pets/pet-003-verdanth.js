// 003 · Verdanth — Nature · Starter Tier 3
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/verdanth/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:3, slug:'verdanth', name:'Verdanth',
  element:'Nature', el:'🌿', tier:'Starter Tier 3',
  desc:'Stag-treant with antlers made of apple branches.',
  passive:{name:'Nurture', text:'slowly heals the party over time'},
  combat:{name:'Root Bind', text:'immobilizes enemies'},
  utility:{name:'Orchard', text:'drops fresh apples daily'},
  biomes:[BIOME.FOREST],
  temperament:'curious', nocturnal:false,
  feed:3, weight:0.15, size:1.35,
  body:'quad', cols:['#4f9448','#b0cfad','#2b5128'],
  flags:['antlers','glowEyes'],
});
