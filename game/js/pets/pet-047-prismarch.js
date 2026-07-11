// 047 · Prismarch — Earth · Tier 3
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/prismarch/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:47, slug:'prismarch', name:'Prismarch',
  element:'Earth', el:'🪨', tier:'Tier 3',
  desc:'Crystal elk that forms rainbow bridges.',
  passive:{name:'Unbreakable', text:'reduces tool durability loss'},
  combat:{name:'Prism Laser', text:'splits light into a beam'},
  utility:{name:'Bridge Maker', text:'spans gaps'},
  biomes:[BIOME.CRYST],
  temperament:'placid', nocturnal:false,
  feed:3, weight:0.15, size:1.3,
  body:'quad', cols:['#cfc2ee','#e9e4f7','#726b83'],
  flags:['antlers','glowEyes'],
});
