#!/usr/bin/env node
// Generates docs/16-pet-art-prompts.md — one image-generation prompt per pet,
// built from the pet definition files. Re-run after changing pets:
//   node tools/gen-art-prompts.js
'use strict';
const fs=require('fs'), path=require('path');

// load the pet definitions by evaluating the generated files
global.BIOME={WATER:0,SAND:1,FOREST:2,SAVAN:3,SWAMP:4,TUNDRA:5,VOLC:6,CRYST:7};
const BN=['sea','shorelines','emerald forests','golden savannah','glowing swamps',
  'frozen tundra','volcanic wastes','crystal highlands'];
const defs=[];
global.definePet=d=>defs.push(d);
const dir=path.join(__dirname,'..','game','js','pets');
for(const f of fs.readdirSync(dir).filter(f=>f.startsWith('pet-')).sort())
  eval(fs.readFileSync(path.join(dir,f),'utf8'));
defs.sort((a,b)=>a.num-b.num);

const BODY={blob:'small round-bodied creature',quad:'small four-legged creature',
  biped:'small two-legged creature',bird:'small bird-like creature',
  serpent:'serpentine creature',golem:'rocky golem creature',bug:'insectoid creature',
  fish:'fish-like creature',ghost:'ghostly floating creature',
  slug:'slug-like creature with eye stalks',turtle:'turtle-like creature'};
const FLAG={leafTop:'a sprouting leaf on its head',tailFlame:'a flame-tipped tail',
  tailBolt:'a lightning-bolt shaped tail',tailPuff:'a fluffy round tail',
  wings:'small wings',spikesBack:'spikes along its back',hornS:'small horns',
  hornCurved:'curved horns',antlers:'branching antlers',earLong:'long upright ears',
  earRound:'round ears',earFin:'a fin crest on its head',crest:'a head crest',
  crown:'a small ancient stone crown',mask:'a masked face marking',
  whiskers:'whiskers',bubble:'cradling a water bubble in its paws',
  glowEyes:'softly glowing eyes',shell:'a shell on its back',
  fly:'hovering slightly above the ground'};

let out=`# 16 — Pet Art Generation Prompts (108 Pets)

One image-generation prompt per pet, derived from the compendium and each pet's
palette. Workflow:

1. Pick a pet below and copy its **prompt**.
2. Generate the **actions** you want by appending one action phrase (table below).
   Keep the same seed/character across a pet's frames so they match.
3. Export transparent PNGs (256×256, creature ~80% of height, feet at
   bottom-center, side view facing RIGHT).
4. Drop the frames into \`game/assets/pets/<slug>/\` named \`<action>_<n>.png\`
   and register them in \`game/assets/pets/manifest.json\`.
   Full spec: \`game/assets/pets/README.md\`.

## Shared style (already baked into every prompt)

> Cute chibi game creature, stylized Pokémon / Palworld-inspired look, single
> character, full body, SIDE VIEW facing right, feet at the bottom edge,
> centered, transparent background, soft lighting from upper-left, no text,
> no watermark, 256x256.

## Action phrases (append one per generation)

| action | phrase | frames |
|--------|--------|--------|
| idle  | "standing still in a relaxed pose, subtle breathing" | 2 |
| walk  | "mid-stride walking pose, one leg forward" / "walking pose, opposite leg forward" | 4 |
| run   | "sprinting at full speed, leaning forward, legs stretched" | 4 |
| eat   | "eating a small red berry, cheeks puffed, happy" | 3 |
| pet   | "being petted, eyes closed, blissful smile, slight lean" | 3 |
| sleep | "curled up asleep, eyes closed, zzz" | 2 |

---
`;

let lastEl=null;
for(const p of defs){
  if(p.element!==lastEl){lastEl=p.element;
    out+=`\n## ${p.el} ${p.element} Element\n\n`;}
  const feats=(p.flags||[]).map(f=>FLAG[f]).filter(Boolean);
  const featStr=feats.length?` It has ${feats.join(', ')}.`:'';
  const homes=p.biomes.map(b=>BN[b]).join(' and ');
  out+=`### ${String(p.num).padStart(3,'0')} · ${p.name} — ${p.tier}\n`;
  out+=`*folder:* \`assets/pets/${p.slug}/\`\n\n`;
  out+=`> Cute chibi game creature sprite of **${p.name}**: ${p.desc} `;
  out+=`A ${BODY[p.body]||'small creature'} in ${p.element.toLowerCase()}-element style, `;
  out+=`main color ${p.cols[0]} with ${p.cols[1]} accents.${featStr} `;
  out+=`Native to the ${homes}. `;
  out+=`Stylized Pokémon / Palworld-inspired look, single character, full body, `;
  out+=`SIDE VIEW facing right, feet at the bottom edge, centered, transparent `;
  out+=`background, soft lighting from upper-left, no text, no watermark.\n\n`;
}
const OUT=path.join(__dirname,'..','docs','16-pet-art-prompts.md');
fs.writeFileSync(OUT,out);
console.log('Wrote '+defs.length+' prompts -> '+OUT);
