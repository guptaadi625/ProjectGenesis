// 025 · Tidalyn — Water · Starter Tier 3
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/tidalyn/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:25, slug:'tidalyn', name:'Tidalyn',
  element:'Water', el:'💧', tier:'Starter Tier 3',
  desc:'otter-dragon riding a rain cloud.',
  passive:{name:'Gill Aura', text:'increases oxygen meter length'},
  combat:{name:'Tidal Wave', text:'clears groups of enemies'},
  utility:{name:'Rainmaker', text:'rideable water glider'},
  biomes:[BIOME.SAND,BIOME.SWAMP],
  temperament:'curious', nocturnal:false,
  feed:3, weight:0.15, size:1.3,
  body:'serpent', cols:['#5aa8d8','#b5d8ed','#325c77'],
  flags:['earFin','fly'],
});
