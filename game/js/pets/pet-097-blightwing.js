// 097 · Blightwing — Shadow · Tier 2
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/blightwing/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:97, slug:'blightwing', name:'Blightwing',
  element:'Shadow', el:'🌑', tier:'Tier 2',
  desc:'Crow wreathed in green gas.',
  passive:{name:'Blight Shield', text:'reduces swamp gas damage'},
  combat:{name:'Gas Cloud', text:'AoE poison cloud'},
  utility:{name:'Scout', text:'scouts blighted wastes'},
  biomes:[BIOME.SWAMP],
  temperament:'skittish', nocturnal:true,
  hostile:true, dmg:8, hp:55,
  feed:2, weight:0.4, size:1,
  body:'bird', cols:['#4e5c42','#afb6aa','#2b3324'],
  flags:['wings','glowEyes'],
});
