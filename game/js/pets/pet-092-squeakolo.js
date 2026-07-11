// 092 · Squeakolo — Shadow · Tier 1
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/squeakolo/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:92, slug:'squeakolo', name:'Squeakolo',
  element:'Shadow', el:'🌑', tier:'Tier 1',
  desc:'Big-eared shadow bat.',
  passive:{name:'Treasure Ping', text:'detects iron veins through walls'},
  combat:{name:'Echo Screech', text:'dazes target'},
  utility:{name:'Hollow Finder', text:'detects secret passages'},
  biomes:[BIOME.SWAMP],
  temperament:'skittish', nocturnal:true,
  feed:1, weight:1, size:0.8,
  body:'bird', cols:['#55496e','#b3adbe','#2f283d'],
  flags:['wings','earLong'],
});
