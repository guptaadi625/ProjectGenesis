// 060 · Sparkwing — Lightning · Tier 2
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/sparkwing/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:60, slug:'sparkwing', name:'Sparkwing',
  element:'Lightning', el:'⚡', tier:'Tier 2',
  desc:'Falcon with copper feathers.',
  passive:{name:'Radar', text:'maps generator locations'},
  combat:{name:'Storm Dive', text:'aoe shockwave'},
  utility:{name:'Fly', text:'fast electrical courier'},
  biomes:[BIOME.SAVAN,BIOME.CRYST],
  temperament:'bold', nocturnal:false,
  feed:2, weight:0.4, size:1,
  body:'bird', cols:['#d8a04e','#edd4af','#77582b'],
  flags:['wings','tailBolt'],
});
