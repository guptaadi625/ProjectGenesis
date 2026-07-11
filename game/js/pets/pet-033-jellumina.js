// 033 · Jellumina — Water · Tier 2
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/jellumina/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:33, slug:'jellumina', name:'Jellumina',
  element:'Water', el:'💧', tier:'Tier 2',
  desc:'Floating jellyfish with hanging lantern tentacles.',
  passive:{name:'Oxygen Bubble', text:'adds 30s dive breath'},
  combat:{name:'Sting Lash', text:'DoT shock'},
  utility:{name:'Submersible Lamp', text:'lights ocean floor'},
  biomes:[BIOME.SAND,BIOME.SWAMP],
  temperament:'curious', nocturnal:false,
  feed:2, weight:0.4, size:1,
  body:'ghost', cols:['#9fd8e8','#d4edf5','#577780'],
  flags:['glowEyes','fly'],
});
