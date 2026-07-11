// 061 · Eelspark — Lightning · Tier 1
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/eelspark/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:61, slug:'eelspark', name:'Eelspark',
  element:'Lightning', el:'⚡', tier:'Tier 1',
  desc:'Ribbon eel with neon glow.',
  passive:{name:'Energy Conduit', text:'sends power through water'},
  combat:{name:'Shock Discharge', text:'shocks wet targets'},
  utility:{name:'Cable', text:'acts as power cord'},
  biomes:[BIOME.SAND],
  temperament:'bold', nocturnal:false,
  feed:1, weight:1, size:0.95,
  body:'serpent', cols:['#7ae8d8','#c3f5ed','#438077'],
  flags:['tailBolt'],
});
