// 079 · Chimewing — Crystal · Tier 2
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/chimewing/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:79, slug:'chimewing', name:'Chimewing',
  element:'Crystal', el:'🔮', tier:'Tier 2',
  desc:'Silica butterfly with ringing wingbeats.',
  passive:{name:'Warning', text:'detects avalanches'},
  combat:{name:'Chime Shatter', text:'sonic blast debuffs defense'},
  utility:{name:'Research Tutor', text:'speeds up technology station'},
  biomes:[BIOME.CRYST],
  temperament:'placid', nocturnal:false,
  feed:2, weight:0.4, size:1,
  body:'bug', cols:['#e8d8ff','#f5edff','#80778c'],
  flags:['wings'],
});
