// 045 · Shardling — Earth · Tier 1
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/shardling/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:45, slug:'shardling', name:'Shardling',
  element:'Earth', el:'🪨', tier:'Tier 1',
  desc:'Small rock golem with quartz eyes.',
  passive:{name:'Ore Picker', text:'picks up metal scrap'},
  combat:{name:'Pebble Toss', text:'ranged throw'},
  utility:{name:'Sorter', text:'organizes base chests'},
  biomes:[BIOME.CRYST],
  temperament:'placid', nocturnal:false,
  feed:1, weight:1, size:1,
  body:'golem', cols:['#9c92b8','#d2cedf','#565065'],
  flags:['spikesBack'],
  custom:'shardling',
});
