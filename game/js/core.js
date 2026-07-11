// Project Genesis — core: constants, math, noise, global state
'use strict';

// isometric tile diamond (2:1)
const TW=68,TH=34,TW2=TW/2,TH2=TH/2;

const BIOME={WATER:0,SAND:1,FOREST:2,SAVAN:3,SWAMP:4,TUNDRA:5,VOLC:6,CRYST:7};
const BNAME=['Sea','Shore','Emerald Forest','Golden Savannah','Glowing Swamp','Frozen Tundra','Volcanic Wastes','Crystal Highlands'];

function hash2(x,y){let h=(x*374761393+y*668265263)^0x5bf03635;h=(h^(h>>>13))*1274126177;
  return ((h^(h>>>16))>>>0);}
const clamp=(v,a,b)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t;
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);

// hash-based value noise: infinite domain, fully deterministic
function vn(x,y){const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi;
  const sx=xf*xf*(3-2*xf),sy=yf*yf*(3-2*yf);
  const g=(a,b)=>hash2(a,b)/4294967296;
  return lerp(lerp(g(xi,yi),g(xi+1,yi),sx),lerp(g(xi,yi+1),g(xi+1,yi+1),sx),sy);}
function fbm(x,y,f,oct){let v=0,amp=.5,tot=0;
  for(let o=0;o<oct;o++){v+=vn(x*f,y*f)*amp;tot+=amp;amp*=.5;f*=2;}return v/tot;}

const isoX=(wx,wy)=>(wx-wy)*TW2, isoY=(wx,wy)=>(wx+wy)*TH2;

// ---- global game state ----
const DAY=150, NIGHT_START=100;
const state={
  time:0, clock:35,
  genesis:0,
  inv:{wood:0,stone:0,crystal:0,spore:0,berry:5,core:0},
  guardianDead:false,
  aurelionSeen:false,
};
const isNight=()=>state.clock>=NIGHT_START;
let gDt=.016;

// messages
let _msgT=null;
function msg(t,ms){const el=document.getElementById('msg');
  el.textContent=t;el.style.opacity=1;clearTimeout(_msgT);
  _msgT=setTimeout(()=>el.style.opacity=0,ms||2600);}
