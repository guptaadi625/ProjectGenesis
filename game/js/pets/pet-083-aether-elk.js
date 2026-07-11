// 083 · Aether-elk — Crystal · Tier 2
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/aether-elk/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:83, slug:'aether-elk', name:'Aether-elk',
  element:'Crystal', el:'🔮', tier:'Tier 2',
  desc:'Majestic crystal stag.',
  passive:{name:'Gem Shield', text:'protects party from crystal decay'},
  combat:{name:'Laser Antlers', text:'heavy crystal shot'},
  utility:{name:'Prism mount', text:'creates rainbow walkways'},
  biomes:[BIOME.CRYST],
  temperament:'placid', nocturnal:false,
  feed:2, weight:0.4, size:1.3,
  body:'quad', cols:['#d8caff','#ede7ff','#776f8c'],
  flags:['antlers','glowEyes'],
});
