// 058 · Stormanther — Lightning · Tier 3
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/stormanther/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:58, slug:'stormanther', name:'Stormanther',
  element:'Lightning', el:'⚡', tier:'Tier 3',
  desc:'Panther wreathed in purple lightning.',
  passive:{name:'Lightning Rod', text:'absorbs storms to charge base'},
  combat:{name:'Thunderstrike', text:'lightning projectile'},
  utility:{name:'Powerhouse', text:'runs all base machines'},
  biomes:[BIOME.SAVAN,BIOME.CRYST],
  temperament:'bold', nocturnal:false,
  feed:3, weight:0.15, size:1.3,
  body:'quad', cols:['#6a5ab8','#bcb5df','#3a3265'],
  flags:['tailBolt','glowEyes'],
});
