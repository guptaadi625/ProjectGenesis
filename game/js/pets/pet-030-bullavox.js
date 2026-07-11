// 030 · Bullavox — Water · Tier 2
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/bullavox/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:30, slug:'bullavox', name:'Bullavox',
  element:'Water', el:'💧', tier:'Tier 2',
  desc:'Giant frog with a bass throat.',
  passive:{name:'Reverberate', text:'scares away small wild wisps'},
  combat:{name:'Bass Blast', text:'soundwave shock'},
  utility:{name:'Mud Sifter', text:'finds pearls in silt'},
  biomes:[BIOME.SAND,BIOME.SWAMP],
  temperament:'curious', nocturnal:false,
  feed:2, weight:0.4, size:1.2,
  body:'biped', cols:['#5d8f6a','#b6cdbc','#334f3a'],
  flags:[],
});
