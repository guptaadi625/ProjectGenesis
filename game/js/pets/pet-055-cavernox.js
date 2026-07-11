// 055 · Cavernox — Earth · Tier 2
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/cavernox/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:55, slug:'cavernox', name:'Cavernox',
  element:'Earth', el:'🪨', tier:'Tier 2',
  desc:'Dripstone mountain lion.',
  passive:{name:'Ambush Eye', text:'reveals hidden wisps'},
  combat:{name:'Pounce', text:'jumps down from walls'},
  utility:{name:'Base Sentry', text:'guards building radius'},
  biomes:[BIOME.CRYST],
  temperament:'placid', nocturnal:true,
  feed:2, weight:0.4, size:1.2,
  body:'quad', cols:['#6f6880','#bebbc6','#3d3946'],
  flags:['spikesBack','glowEyes'],
});
