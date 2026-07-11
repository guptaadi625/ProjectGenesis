#!/usr/bin/env node
// Generates game/js/pets/pet-NNN-slug.js (one file per pet) from
// docs/03-creature-compendium.md + the gameplay table below.
// Re-run after editing the compendium: node tools/gen-pets.js
// Generated files are committed and safe to hand-edit afterwards
// (re-running overwrites them — put lasting tweaks in this table).
'use strict';
const fs=require('fs'), path=require('path');

const DOC=path.join(__dirname,'..','docs','03-creature-compendium.md');
const OUT=path.join(__dirname,'..','game','js','pets');

// ---------- per-element defaults ----------
const ELEMENT_EMOJI={Nature:'🌿',Fire:'🔥',Water:'💧',Ice:'❄️',Earth:'🪨',
  Lightning:'⚡',Wind:'🌀',Crystal:'🔮',Shadow:'🌑',Cosmic:'🌌'};
const ELEMENT_BIOMES={Nature:['FOREST'],Fire:['VOLC'],Water:['SAND','SWAMP'],
  Ice:['TUNDRA'],Earth:['CRYST'],Lightning:['SAVAN','CRYST'],Wind:['SAVAN','SAND'],
  Crystal:['CRYST'],Shadow:['SWAMP'],Cosmic:['SAVAN','FOREST']};
const ELEMENT_TEMP={Nature:'curious',Fire:'bold',Water:'curious',Ice:'skittish',
  Earth:'placid',Lightning:'bold',Wind:'skittish',Crystal:'placid',
  Shadow:'skittish',Cosmic:'curious'};
const ELEMENT_NOCT={Shadow:true};

// ---------- gameplay table: num -> [body, accentColor, tokens, size] ----------
// tokens: draw flags + specials — noct | aggr | temp:<x> | @BIOME1,BIOME2 | custom:<key>
const T={
  1:['blob','#74c25c','leafTop',.9],
  2:['quad','#7fc95e','leafTop crest',1.1],
  3:['quad','#4f9448','antlers glowEyes',1.35],
  4:['blob','#6bbf59','leafTop custom:leafling',1],
  5:['quad','#5da84c','spikesBack',.9],
  6:['golem','#4e7d42','leafTop',1.4],
  7:['quad','#8a9a5e','earLong',.9],
  8:['quad','#7fd88a','antlers glowEyes',1.2],
  9:['biped','#b98a3e','shell',1.25],
 10:['quad','#8a9a4e','spikesBack custom:thistlehog',1],
 11:['turtle','#6f8f5a','shell',1.1],
 12:['quad','#e8823a','tailFlame earRound custom:cindcub',1],
 13:['quad','#e86a2e','tailFlame crest',1.15],
 14:['quad','#ffb14d','tailFlame glowEyes',1.3],
 15:['biped','#5c5450','glowEyes',.85],
 16:['biped','#d96a2b','crest tailFlame',1.2],
 17:['golem','#b3502a','glowEyes spikesBack',1.45],
 18:['turtle','#a84e1d','shell',1.2],
 19:['slug','#ff7b2d','',.9],
 20:['bird','#4a423e','wings glowEyes',1],
 21:['bug','#b3502a','shell glowEyes',1],
 22:['biped','#8a4a3a','hornCurved aggr custom:ashimp',1],
 23:['quad','#7cc4e8','whiskers bubble temp:curious custom:puddlet',1],
 24:['quad','#6fb8d8','earFin whiskers',1.1],
 25:['serpent','#5aa8d8','earFin fly',1.3],
 26:['blob','#59c9c0','earFin custom:glowpole',1],
 27:['serpent','#59c9c0','glowEyes earFin',1.2],
 28:['quad','#4e7a60','crown @SWAMP',1.5],
 29:['biped','#7cae8a','mask',.95],
 30:['biped','#5d8f6a','',1.2],
 31:['serpent','#3fc9c9','tailBolt glowEyes',1.15],
 32:['serpent','#e88a8a','spikesBack',1.25],
 33:['ghost','#9fd8e8','glowEyes fly',1],
 34:['blob','#eef7fd','whiskers custom:flurrite',1],
 35:['biped','#e8f4fb','earLong',1],
 36:['quad','#dcecf7','tailPuff',.9],
 37:['quad','#d8e8ff','tailPuff glowEyes',1.15],
 38:['fish','#9fc8e8','',1.5],
 39:['quad','#dcd2c2','hornS',1.05],
 40:['quad','#cfc2b2','hornCurved',1.4],
 41:['bird','#3e465c','wings',.95],
 42:['bird','#2e3a52','wings crest',1.2],
 43:['bird','#bcd8ee','wings glowEyes noct',.85],
 44:['bug','#e8f0f8','wings',.9],
 45:['golem','#9c92b8','spikesBack custom:shardling',1],
 46:['quad','#8f86a8','shell spikesBack',1.1],
 47:['quad','#cfc2ee','antlers glowEyes',1.3],
 48:['quad','#9a9a9a','hornCurved',1],
 49:['quad','#b8b0c8','hornCurved',1.25],
 50:['bug','#b3906a','',.8],
 51:['bug','#c9a878','shell',1.1],
 52:['quad','#d8b878','earLong @SAVAN',.95],
 53:['quad','#c9a05e','earLong @SAVAN',1.25],
 54:['bug','#8a8292','spikesBack',.9],
 55:['quad','#6f6880','spikesBack glowEyes noct',1.2],
 56:['biped','#f2df7a','earRound tailBolt custom:staticub',1],
 57:['quad','#e8d85e','tailBolt glowEyes',1.1],
 58:['quad','#6a5ab8','tailBolt glowEyes',1.3],
 59:['bug','#f2d15c','wings',.75],
 60:['bird','#d8a04e','wings tailBolt',1],
 61:['serpent','#7ae8d8','tailBolt @SAND',.95],
 62:['quad','#8fb85e','shell tailBolt',1.1],
 63:['bug','#fff2ae','wings glowEyes noct',.7],
 64:['quad','#b88a5e','spikesBack',.9],
 65:['quad','#7a6ab8','hornCurved tailBolt',1.4],
 66:['quad','#f2df7a','tailBolt',.95],
 67:['blob','#f4f4f8','fly',.9],
 68:['blob','#e8ecf4','fly',1.2],
 69:['quad','#d8dce8','fly hornS',1.4],
 70:['serpent','#cfe4f4','fly wings',1.35],
 71:['bird','#8fc8e8','wings',.8],
 72:['bird','#6fa8d8','wings crest',1.05],
 73:['ghost','#f0f4e8','fly',.85],
 74:['ghost','#a8d89a','fly leafTop',1.1],
 75:['quad','#c98a5e','tailPuff',.9],
 76:['biped','#8a9a6e','fly',1.15],
 77:['bird','#c8ccd8','wings',1.1],
 78:['bug','#c9a6ff','shell',.85],
 79:['bug','#e8d8ff','wings',1],
 80:['golem','#d8c2ff','spikesBack',.9],
 81:['quad','#cfc2e8','hornCurved shell',1.2],
 82:['quad','#eee8ff','tailPuff glowEyes',.9],
 83:['quad','#d8caff','antlers glowEyes',1.3],
 84:['bug','#b89ae8','shell spikesBack',1.15],
 85:['serpent','#cbb2f2','wings spikesBack glowEyes',1.4],
 86:['turtle','#9ab2e8','shell',1],
 87:['bug','#f2e8ff','wings',.95],
 88:['bug','#a88ad8','shell',.85],
 89:['quad','#6a5a92','glowEyes noct custom:wispurr',1],
 90:['quad','#454065','glowEyes tailPuff noct',1.2],
 91:['bird','#3a3450','mask wings glowEyes noct',1.25],
 92:['bird','#55496e','wings earLong noct',.8],
 93:['bird','#6a5a8a','wings glowEyes noct',1],
 94:['golem','#2c2840','glowEyes noct',1],
 95:['bug','#7a6a8a','leafTop',.75],
 96:['biped','#6f8f5e','leafTop',.95],
 97:['bird','#4e5c42','wings glowEyes aggr noct',1],
 98:['quad','#5e7a62','whiskers',.9],
 99:['quad','#7a8a52','spikesBack glowEyes aggr',1.1],
100:['bug','#ffe9a8','wings glowEyes noct',.8],
101:['quad','#e8ecf4','tailPuff fly',1],
102:['biped','#f2d15c','earLong custom:sunlop',1],
103:['quad','#f2b23e','crest glowEyes',1.3],
104:['bird','#e8d8a8','wings',1.1],
105:['bug','#9ae8d8','wings glowEyes',.85],
106:['biped','#8a7ab8','hornS fly',.85],
107:['quad','#4a4570','antlers glowEyes fly noct',1.25],
108:['quad','#ffe9c9','antlers glowEyes fly',1.45],
};

// ---------- color helpers ----------
function mix(hex,target,f){const n=parseInt(hex.slice(1),16);
  const ch=i=>Math.round(lerp((n>>i&255),target,f));
  const lerp=(a,b,t)=>a+(b-a)*t;
  return '#'+[16,8,0].map(i=>{const v=Math.round((n>>i&255)+(target-(n>>i&255))*f);
    return v.toString(16).padStart(2,'0');}).join('');}
const lighten=h=>mix(h,255,.55), darken=h=>mix(h,0,.45);

// ---------- parse the compendium ----------
const doc=fs.readFileSync(DOC,'utf8').split('\n');
let element=null; const pets=[];
const HEAD=/^## .*(Nature|Fire|Water|Ice|Earth|Lightning|Wind|Crystal|Shadow|Cosmic)/;
const ENTRY=/^\*\s+\*\*(\d+) · (.+?)\*\*\s+\((.+?)\)\s+-\s+(.+)$/;
const ABILITY=/^\s+\*\s+\*(Passive|Combat|Utility):\*\s+`(.+?)`\s+\((.+?)\)\.?\s*$/;
for(const line of doc){
  const h=line.match(HEAD); if(h){element=h[1];continue;}
  const e=line.match(ENTRY);
  if(e){pets.push({num:+e[1],name:e[2].trim(),tier:e[3].trim(),
    desc:e[4].trim(),element,abilities:{}});continue;}
  const a=line.match(ABILITY);
  if(a&&pets.length)pets[pets.length-1].abilities[a[1].toLowerCase()]={name:a[2],text:a[3]};
}
if(pets.length!==108){console.error('Expected 108 pets, parsed '+pets.length);process.exit(1);}

// ---------- emit ----------
fs.mkdirSync(OUT,{recursive:true});
const tags=[];
for(const p of pets){
  const row=T[p.num]||['quad','#a0a0a0','',1];
  const [body,col,tokenStr,size]=row;
  const tokens=tokenStr?tokenStr.split(/\s+/):[];
  const flags=[], out={};
  let biomes=ELEMENT_BIOMES[p.element], temp=ELEMENT_TEMP[p.element];
  let noct=!!ELEMENT_NOCT[p.element], aggr=false, custom=null;
  for(const tk of tokens){
    if(tk==='noct')noct=true;
    else if(tk==='aggr')aggr=true;
    else if(tk.startsWith('temp:'))temp=tk.slice(5);
    else if(tk.startsWith('custom:'))custom=tk.slice(7);
    else if(tk.startsWith('@'))biomes=tk.slice(1).split(',');
    else if(tk)flags.push(tk);
  }
  const slug=p.name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  const tierN=/Mythic/.test(p.tier)?4:/Tier 3/.test(p.tier)?3:/Tier 2/.test(p.tier)?2:1;
  const feed=tierN===4?3:tierN;
  const weight=[0,1,.4,.15,0][tierN];
  const ab=k=>p.abilities[k]||{name:'—',text:'—'};
  const esc=s=>s.replace(/\\/g,'\\\\').replace(/'/g,"\\'");
  const file=`// ${String(p.num).padStart(3,'0')} · ${p.name} — ${p.element} · ${p.tier}
// Auto-generated from docs/03-creature-compendium.md by tools/gen-pets.js.
// ✏️ Safe to hand-edit (re-running the generator overwrites; put lasting
// tweaks in the generator table). Drop PNG animation frames in
// assets/pets/${slug}/ to replace the procedural art (see assets/pets/README.md).
definePet({
  num:${p.num}, slug:'${slug}', name:'${esc(p.name)}',
  element:'${p.element}', el:'${ELEMENT_EMOJI[p.element]}', tier:'${esc(p.tier)}',
  desc:'${esc(p.desc)}',
  passive:{name:'${esc(ab('passive').name)}', text:'${esc(ab('passive').text)}'},
  combat:{name:'${esc(ab('combat').name)}', text:'${esc(ab('combat').text)}'},
  utility:{name:'${esc(ab('utility').name)}', text:'${esc(ab('utility').text)}'},
  biomes:[${biomes.map(b=>'BIOME.'+b).join(',')}],
  temperament:'${temp}', nocturnal:${noct},${aggr?`
  hostile:true, dmg:8, hp:55,`:''}
  feed:${feed}, weight:${weight}, size:${size},
  body:'${body}', cols:['${col}','${lighten(col)}','${darken(col)}'],
  flags:[${flags.map(f=>`'${f}'`).join(',')}],${custom?`
  custom:'${custom}',`:''}
});
`;
  const fname=`pet-${String(p.num).padStart(3,'0')}-${slug}.js`;
  fs.writeFileSync(path.join(OUT,fname),file);
  tags.push(`<script src="js/pets/${fname}"></script>`);
}
fs.writeFileSync(path.join(OUT,'_script-tags.html'),tags.join('\n')+'\n');
console.log('Generated '+pets.length+' pet files -> '+OUT);
