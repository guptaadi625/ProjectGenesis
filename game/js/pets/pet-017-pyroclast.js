// 017 · Pyroclast — Fire · Tier 3
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/pyroclast/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:17, slug:'pyroclast', name:'Pyroclast',
  element:'Fire', el:'🔥', tier:'Tier 3',
  desc:'Magma-rock golem acting as a living volcano.',
  passive:{name:'Magma Core', text:'burns nearby enemies'},
  combat:{name:'Eruption', text:'fires lava balls'},
  utility:{name:'Master Smelter', text:'smelts tier-3 alloys'},
  biomes:[BIOME.VOLC],
  temperament:'bold', nocturnal:false,
  feed:3, weight:0.15, size:1.45,
  body:'golem', cols:['#b3502a','#ddb09f','#622c17'],
  flags:['glowEyes','spikesBack'],
});
