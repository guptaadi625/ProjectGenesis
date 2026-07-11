// 067 · Puffling — Wind · Tier 1
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/puffling/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:67, slug:'puffling', name:'Puffling',
  element:'Wind', el:'🌀', tier:'Tier 1',
  desc:'Small cotton sheep lighter than air.',
  passive:{name:'Cushion', text:'reduces fall damage by 20%'},
  combat:{name:'Poof Tackle', text:'knocks back target'},
  utility:{name:'Silk Producer', text:'yields silk weekly'},
  biomes:[BIOME.SAVAN,BIOME.SAND],
  temperament:'skittish', nocturnal:false,
  feed:1, weight:1, size:0.9,
  body:'blob', cols:['#f4f4f8','#fafafc','#868688'],
  flags:['fly'],
});
