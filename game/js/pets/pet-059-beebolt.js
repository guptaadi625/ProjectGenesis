// 059 · Beebolt — Lightning · Tier 1
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/beebolt/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:59, slug:'beebolt', name:'Beebolt',
  element:'Lightning', el:'⚡', tier:'Tier 1',
  desc:'Spark plug honeybee.',
  passive:{name:'Volt Fence', text:'electrifies basic wood fences'},
  combat:{name:'Zap Sting', text:'shocks enemies'},
  utility:{name:'Pollinator', text:'doubles crop quality'},
  biomes:[BIOME.SAVAN,BIOME.CRYST],
  temperament:'bold', nocturnal:false,
  feed:1, weight:1, size:0.75,
  body:'bug', cols:['#f2d15c','#f9eab6','#857333'],
  flags:['wings'],
});
