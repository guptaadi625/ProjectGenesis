// 091 · Nocthowl — Shadow · Tier 3
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/nocthowl/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:91, slug:'nocthowl', name:'Nocthowl',
  element:'Shadow', el:'🌑', tier:'Tier 3',
  desc:'Owl made of floating shadow masks.',
  passive:{name:'Sonar Sight', text:'gives night vision in caves'},
  combat:{name:'Mask Strike', text:'dazes target'},
  utility:{name:'Cave Mapper', text:'maps caverns'},
  biomes:[BIOME.SWAMP],
  temperament:'skittish', nocturnal:true,
  feed:3, weight:0.15, size:1.25,
  body:'bird', cols:['#3a3450','#a6a4b0','#201d2c'],
  flags:['mask','wings','glowEyes'],
});
