// 066 · Sparkle-pup — Lightning · Tier 1
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/sparkle-pup/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:66, slug:'sparkle-pup', name:'Sparkle-pup',
  element:'Lightning', el:'⚡', tier:'Tier 1',
  desc:'Dog with a lightning tail.',
  passive:{name:'Alert', text:'reveals stealth traps'},
  combat:{name:'Spark Bark', text:'sonic shock'},
  utility:{name:'Retriever', text:'grabs metal drops'},
  biomes:[BIOME.SAVAN,BIOME.CRYST],
  temperament:'bold', nocturnal:false,
  feed:1, weight:1, size:0.95,
  body:'quad', cols:['#f2df7a','#f9f1c3','#857b43'],
  flags:['tailBolt'],
});
