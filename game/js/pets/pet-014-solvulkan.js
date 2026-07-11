// 014 · Solvulkan — Fire · Starter Tier 3
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/solvulkan/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:14, slug:'solvulkan', name:'Solvulkan',
  element:'Fire', el:'🔥', tier:'Starter Tier 3',
  desc:'Nine-tailed sun fox.',
  passive:{name:'Solar Corona', text:'makes party immune to volcano heat'},
  combat:{name:'Firestorm', text:'rains fireballs'},
  utility:{name:'Living Kiln', text:'smelts stacks of ore'},
  biomes:[BIOME.VOLC],
  temperament:'bold', nocturnal:false,
  feed:3, weight:0.15, size:1.3,
  body:'quad', cols:['#ffb14d','#ffdcaf','#8c612a'],
  flags:['tailFlame','glowEyes'],
});
