// 063 · Voltfly — Lightning · Tier 1
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/voltfly/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:63, slug:'voltfly', name:'Voltfly',
  element:'Lightning', el:'⚡', tier:'Tier 1',
  desc:'Glowing lightning bug.',
  passive:{name:'Grid Net', text:'shows power connections'},
  combat:{name:'Zzz Spark', text:'distracts target'},
  utility:{name:'Light Bulb', text:'illuminates base wires'},
  biomes:[BIOME.SAVAN,BIOME.CRYST],
  temperament:'bold', nocturnal:true,
  feed:1, weight:1, size:0.7,
  body:'bug', cols:['#fff2ae','#fff9db','#8c8560'],
  flags:['wings','glowEyes'],
});
