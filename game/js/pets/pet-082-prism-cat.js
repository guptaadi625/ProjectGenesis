// 082 · Prism-cat — Crystal · Tier 1
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/prism-cat/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:82, slug:'prism-cat', name:'Prism-cat',
  element:'Crystal', el:'🔮', tier:'Tier 1',
  desc:'Clear glass kitten.',
  passive:{name:'Aurora Reflection', text:'light circles are wider at night'},
  combat:{name:'Mirror Strike', text:'creates double images'},
  utility:{name:'Focus Lens', text:'speeds research'},
  biomes:[BIOME.CRYST],
  temperament:'placid', nocturnal:false,
  feed:1, weight:1, size:0.9,
  body:'quad', cols:['#eee8ff','#f7f5ff','#83808c'],
  flags:['tailPuff','glowEyes'],
});
