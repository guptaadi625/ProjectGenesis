// 012 · Cindcub — Fire · Starter Tier 1
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/cindcub/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:12, slug:'cindcub', name:'Cindcub',
  element:'Fire', el:'🔥', tier:'Starter Tier 1',
  desc:'Fox cub with a burning tail.',
  passive:{name:'Warmth', text:'prevents freezing'},
  combat:{name:'Ember Dash', text:'fiery tackle'},
  utility:{name:'Campfire', text:'lights fireplaces'},
  biomes:[BIOME.VOLC],
  temperament:'bold', nocturnal:false,
  feed:1, weight:1, size:1,
  body:'quad', cols:['#e8823a','#f5c7a6','#804820'],
  flags:['tailFlame','earRound'],
  custom:'cindcub',
});
