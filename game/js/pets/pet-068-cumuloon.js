// 068 · Cumuloon — Wind · Tier 2
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/cumuloon/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:68, slug:'cumuloon', name:'Cumuloon',
  element:'Wind', el:'🌀', tier:'Tier 2',
  desc:'Cloud-sheep that rains when sheared.',
  passive:{name:'Float Step', text:'reduces fall speed'},
  combat:{name:'Cloud Blast', text:'pushes back targets'},
  utility:{name:'Crop Rain', text:'waters adjacent plots'},
  biomes:[BIOME.SAVAN,BIOME.SAND],
  temperament:'skittish', nocturnal:false,
  feed:2, weight:0.4, size:1.2,
  body:'blob', cols:['#e8ecf4','#f5f6fa','#808286'],
  flags:['fly'],
});
