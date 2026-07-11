// 085 · Prism-drake — Crystal · Tier 3
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/prism-drake/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:85, slug:'prism-drake', name:'Prism-drake',
  element:'Crystal', el:'🔮', tier:'Tier 3',
  desc:'Crystalline dragon.',
  passive:{name:'Refractor', text:'splits incoming lasers'},
  combat:{name:'Prism Breath', text:'rainbow laser beam'},
  utility:{name:'Elite Mount', text:'durable flyer'},
  biomes:[BIOME.CRYST],
  temperament:'placid', nocturnal:false,
  feed:3, weight:0.15, size:1.4,
  body:'serpent', cols:['#cbb2f2','#e8dcf9','#706285'],
  flags:['wings','spikesBack','glowEyes'],
});
