// 062 · Dynalizard — Lightning · Tier 2
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/dynalizard/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:62, slug:'dynalizard', name:'Dynalizard',
  element:'Lightning', el:'⚡', tier:'Tier 2',
  desc:'Monitor lizard with battery-plates.',
  passive:{name:'Overload', text:'temporarily boosts machine output'},
  combat:{name:'Plasma Spit', text:'burns target'},
  utility:{name:'Capacitor', text:'stores excess base energy'},
  biomes:[BIOME.SAVAN,BIOME.CRYST],
  temperament:'bold', nocturnal:false,
  feed:2, weight:0.4, size:1.1,
  body:'quad', cols:['#8fb85e','#cddfb7','#4f6534'],
  flags:['shell','tailBolt'],
});
