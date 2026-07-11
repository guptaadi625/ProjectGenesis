// 013 · Vulpyre — Fire · Starter Tier 2
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/vulpyre/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:13, slug:'vulpyre', name:'Vulpyre',
  element:'Fire', el:'🔥', tier:'Starter Tier 2',
  desc:'Flame-fox with a glowing red mane.',
  passive:{name:'Fire Shield', text:'increases party fire resistance'},
  combat:{name:'Flame Strike', text:'claws deal fire damage'},
  utility:{name:'Portable Forge', text:'smelts iron ore slowly'},
  biomes:[BIOME.VOLC],
  temperament:'bold', nocturnal:false,
  feed:2, weight:0.4, size:1.15,
  body:'quad', cols:['#e86a2e','#f5bca1','#803a19'],
  flags:['tailFlame','crest'],
});
