// 098 · Mirecat — Shadow · Tier 1
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/mirecat/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:98, slug:'mirecat', name:'Mirecat',
  element:'Shadow', el:'🌑', tier:'Tier 1',
  desc:'Swamp kitten leaving bio-moss trails.',
  passive:{name:'Mud Step', text:'ignores quick-mud slow'},
  combat:{name:'Moss Swipe', text:'entangles target'},
  utility:{name:'Lichen Gatherer', text:'finds swamp herbs'},
  biomes:[BIOME.SWAMP],
  temperament:'skittish', nocturnal:true,
  feed:1, weight:1, size:0.9,
  body:'quad', cols:['#5e7a62','#b7c3b8','#344336'],
  flags:['whiskers'],
});
