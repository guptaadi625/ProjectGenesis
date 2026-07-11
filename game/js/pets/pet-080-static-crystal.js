// 080 · Static Crystal — Crystal · Tier 1
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/static-crystal/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:80, slug:'static-crystal', name:'Static Crystal',
  element:'Crystal', el:'🔮', tier:'Tier 1',
  desc:'Hedgehog made of quartz needles.',
  passive:{name:'Spike Guard', text:'returns damage to attackers'},
  combat:{name:'Needle Throw', text:'fires glass needles'},
  utility:{name:'Transceiver', text:'increases battery reach'},
  biomes:[BIOME.CRYST],
  temperament:'placid', nocturnal:false,
  feed:1, weight:1, size:0.9,
  body:'golem', cols:['#d8c2ff','#ede4ff','#776b8c'],
  flags:['spikesBack'],
});
