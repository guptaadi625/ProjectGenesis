// 038 · Glacierne — Ice · Tier 3
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/glacierne/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:38, slug:'glacierne', name:'Glacierne',
  element:'Ice', el:'❄️', tier:'Tier 3',
  desc:'Whale leviathan swimming through glaciers.',
  passive:{name:'Solid Ice', text:'prevents ice sheets from cracking'},
  combat:{name:'Glacier Slam', text:'huge freeze wave'},
  utility:{name:'Icebreaker', text:'carves tundra roads'},
  biomes:[BIOME.TUNDRA],
  temperament:'skittish', nocturnal:false,
  feed:3, weight:0.15, size:1.5,
  body:'fish', cols:['#9fc8e8','#d4e6f5','#576e80'],
  flags:[],
});
