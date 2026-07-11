// 065 · Stormhorn — Lightning · Tier 3
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/stormhorn/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:65, slug:'stormhorn', name:'Stormhorn',
  element:'Lightning', el:'⚡', tier:'Tier 3',
  desc:'Bull with horns that act as lightning towers.',
  passive:{name:'Battery Core', text:'unlimited power grid connection'},
  combat:{name:'Chain Lightning', text:'strikes multiple targets'},
  utility:{name:'Tractor', text:'moves structures quickly'},
  biomes:[BIOME.SAVAN,BIOME.CRYST],
  temperament:'bold', nocturnal:false,
  feed:3, weight:0.15, size:1.4,
  body:'quad', cols:['#7a6ab8','#c3bcdf','#433a65'],
  flags:['hornCurved','tailBolt'],
});
