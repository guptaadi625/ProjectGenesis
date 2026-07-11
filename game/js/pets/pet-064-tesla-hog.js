// 064 · Tesla-Hog — Lightning · Tier 2
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/tesla-hog/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:64, slug:'tesla-hog', name:'Tesla-Hog',
  element:'Lightning', el:'⚡', tier:'Tier 2',
  desc:'Hedgehog with copper coils.',
  passive:{name:'Electric Spikes', text:'deals shock damage when hit'},
  combat:{name:'Volt Roll', text:'spins like a saw blade'},
  utility:{name:'Welder', text:'speeds up metal builds'},
  biomes:[BIOME.SAVAN,BIOME.CRYST],
  temperament:'bold', nocturnal:false,
  feed:2, weight:0.4, size:0.9,
  body:'quad', cols:['#b88a5e','#dfcab7','#654c34'],
  flags:['spikesBack'],
});
