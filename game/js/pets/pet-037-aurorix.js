// 037 · Aurorix — Ice · Tier 2
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/aurorix/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:37, slug:'aurorix', name:'Aurorix',
  element:'Ice', el:'❄️', tier:'Tier 2',
  desc:'Nine-tailed aurora fox.',
  passive:{name:'Aurora Sync', text:'doubles research speed at night'},
  combat:{name:'Prismatic Flash', text:'causes confusion'},
  utility:{name:'Rally Light', text:'projects map beacon'},
  biomes:[BIOME.TUNDRA],
  temperament:'skittish', nocturnal:false,
  feed:2, weight:0.4, size:1.15,
  body:'quad', cols:['#d8e8ff','#edf5ff','#77808c'],
  flags:['tailPuff','glowEyes'],
});
