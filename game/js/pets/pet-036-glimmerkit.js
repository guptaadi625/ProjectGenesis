// 036 · Glimmerkit — Ice · Tier 1
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/glimmerkit/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:36, slug:'glimmerkit', name:'Glimmerkit',
  element:'Ice', el:'❄️', tier:'Tier 1',
  desc:'White fox kit that scatters light.',
  passive:{name:'Coziness', text:'taming speed +10%'},
  combat:{name:'Frost Bite', text:'melee ice bite'},
  utility:{name:'Tundra Light', text:'lights icy caverns'},
  biomes:[BIOME.TUNDRA],
  temperament:'skittish', nocturnal:false,
  feed:1, weight:1, size:0.9,
  body:'quad', cols:['#dcecf7','#eff6fb','#798288'],
  flags:['tailPuff'],
});
