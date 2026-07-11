// 093 · Echolocus — Shadow · Tier 2
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/echolocus/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:93, slug:'echolocus', name:'Echolocus',
  element:'Shadow', el:'🌑', tier:'Tier 2',
  desc:'Bat with glowing sound rings on wings.',
  passive:{name:'Cave Compass', text:'minimap in caves works perfectly'},
  combat:{name:'Sonic Blast', text:'breaks enemy armor'},
  utility:{name:'Demolition', text:'breaks cracked walls'},
  biomes:[BIOME.SWAMP],
  temperament:'skittish', nocturnal:true,
  feed:2, weight:0.4, size:1,
  body:'bird', cols:['#6a5a8a','#bcb5ca','#3a324c'],
  flags:['wings','glowEyes'],
});
