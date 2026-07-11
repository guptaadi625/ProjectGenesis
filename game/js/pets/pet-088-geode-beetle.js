// 088 · Geode Beetle — Crystal · Tier 1
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/geode-beetle/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:88, slug:'geode-beetle', name:'Geode Beetle',
  element:'Crystal', el:'🔮', tier:'Tier 1',
  desc:'Beetle with a split amethyst back.',
  passive:{name:'Stoneworker', text:'stone blocks weigh 50% less'},
  combat:{name:'Horn Ram', text:'dazes target'},
  utility:{name:'Ore Pulverizer', text:'crushes stone into sand'},
  biomes:[BIOME.CRYST],
  temperament:'placid', nocturnal:false,
  feed:1, weight:1, size:0.85,
  body:'bug', cols:['#a88ad8','#d8caed','#5c4c77'],
  flags:['shell'],
});
