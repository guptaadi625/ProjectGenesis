// 011 · Mossback — Nature · Tier 2
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/mossback/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:11, slug:'mossback', name:'Mossback',
  element:'Nature', el:'🌿', tier:'Tier 2',
  desc:'Flat-backed turtle with mossy stone plates.',
  passive:{name:'Hard Shell', text:'reduces player damage taken by 10%'},
  combat:{name:'Earth Shell', text:'spins in shell to deflect attacks'},
  utility:{name:'Heavy Carrier', text:'adds +20 inventory slots'},
  biomes:[BIOME.FOREST],
  temperament:'curious', nocturnal:false,
  feed:2, weight:0.4, size:1.1,
  body:'turtle', cols:['#6f8f5a','#becdb5','#3d4f32'],
  flags:['shell'],
});
