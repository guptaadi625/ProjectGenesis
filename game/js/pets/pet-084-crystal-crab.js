// 084 · Crystal Crab — Crystal · Tier 2
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/crystal-crab/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:84, slug:'crystal-crab', name:'Crystal Crab',
  element:'Crystal', el:'🔮', tier:'Tier 2',
  desc:'Giant crab with geode shell.',
  passive:{name:'Gem Harvester', text:'doubles crystal node yield'},
  combat:{name:'Claw Crush', text:'crushes rock defenses'},
  utility:{name:'Geode Carver', text:'cracks open geode loot'},
  biomes:[BIOME.CRYST],
  temperament:'placid', nocturnal:false,
  feed:2, weight:0.4, size:1.15,
  body:'bug', cols:['#b89ae8','#dfd2f5','#655580'],
  flags:['shell','spikesBack'],
});
