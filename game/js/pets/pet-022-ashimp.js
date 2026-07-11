// 022 · Ashimp — Fire · Tier 1
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/ashimp/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:22, slug:'ashimp', name:'Ashimp',
  element:'Fire', el:'🔥', tier:'Tier 1',
  desc:'Mischievous horn-imp wreathed in smoke.',
  passive:{name:'Smokescreen', text:'boosts dodge rate in dust'},
  combat:{name:'Slam', text:'melee sweep'},
  utility:{name:'Sulfur Harvester', text:'finds sulfur in ash'},
  biomes:[BIOME.VOLC],
  temperament:'bold', nocturnal:false,
  hostile:true, dmg:8, hp:55,
  feed:1, weight:1, size:1,
  body:'biped', cols:['#8a4a3a','#caaea6','#4c2920'],
  flags:['hornCurved'],
  custom:'ashimp',
});
