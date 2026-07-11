// 057 · Voltrix — Lightning · Tier 2
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/voltrix/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:57, slug:'voltrix', name:'Voltrix',
  element:'Lightning', el:'⚡', tier:'Tier 2',
  desc:'Lynx that blinks forward in electricity arcs.',
  passive:{name:'Storm Runner', text:'speed +15% in rain'},
  combat:{name:'Arc Blink', text:'teleports behind target'},
  utility:{name:'Speed Booster', text:'speeds up assembly lines'},
  biomes:[BIOME.SAVAN,BIOME.CRYST],
  temperament:'bold', nocturnal:false,
  feed:2, weight:0.4, size:1.1,
  body:'quad', cols:['#e8d85e','#f5edb7','#807734'],
  flags:['tailBolt','glowEyes'],
});
