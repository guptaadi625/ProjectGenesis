// Project Genesis — endless chunked world (Minecraft-style infinite terrain)
'use strict';

const CH=32, CHUNK_CAP=300;
const chunks=new Map(); let chunkClock=0;

function genChunk(cx,cy){
  const b=new Uint8Array(CH*CH), h=new Float32Array(CH*CH);
  for(let y=0;y<CH;y++)for(let x=0;x<CH;x++){
    const tx=cx*CH+x, ty=cy*CH+y;
    const e=fbm(tx,ty,.022,4), t=fbm(tx+777,ty+101,.014,3), m=fbm(tx+3333,ty+909,.02,3);
    let bb;
    if(e<.34)bb=BIOME.WATER; else if(e<.375)bb=BIOME.SAND;
    else if(e>.72)bb=BIOME.CRYST;
    else if(t<.36)bb=BIOME.TUNDRA;
    else if(t>.64&&m<.52)bb=BIOME.VOLC;
    else if(m>.62)bb=BIOME.SWAMP;
    else if(t>.55)bb=BIOME.SAVAN;
    else bb=BIOME.FOREST;
    b[y*CH+x]=bb;
    h[y*CH+x]=e<.34?-8:Math.round(Math.pow(e-.34,1.1)*68/7)*7; // terraced plateaus
  }
  return {b,h,use:0};
}
function getChunk(cx,cy){const k=cx+','+cy;let c=chunks.get(k);
  if(!c){c=genChunk(cx,cy);chunks.set(k,c);
    if(chunks.size>CHUNK_CAP){let ok=null,ot=Infinity;
      for(const[kk,cc]of chunks)if(cc.use<ot){ot=cc.use;ok=kk;}
      chunks.delete(ok);}}
  c.use=++chunkClock;return c;}

function bAt(tx,ty){const cx=Math.floor(tx/CH),cy=Math.floor(ty/CH);
  return getChunk(cx,cy).b[(ty-cy*CH)*CH+(tx-cx*CH)];}
function hAt(tx,ty){const cx=Math.floor(tx/CH),cy=Math.floor(ty/CH);
  return getChunk(cx,cy).h[(ty-cy*CH)*CH+(tx-cx*CH)];}
function ghW(wx,wy){ // bilinear ground height at world point
  const u=wx-.5,v=wy-.5,x0=Math.floor(u),y0=Math.floor(v),fx=u-x0,fy=v-y0;
  return lerp(lerp(hAt(x0,y0),hAt(x0+1,y0),fx),lerp(hAt(x0,y0+1),hAt(x0+1,y0+1),fx),fy);}
const walkable=(tx,ty)=>bAt(tx,ty)!==BIOME.WATER;

function findTile(biome,cx,cy){cx=Math.floor(cx);cy=Math.floor(cy);
  for(let r=0;r<200;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){
    if(Math.max(Math.abs(dx),Math.abs(dy))!==r)continue;
    const x=cx+dx,y=cy+dy;
    if(bAt(x,y)===biome&&walkable(x,y))return{x:x+.5,y:y+.5};
  }
  for(let r=0;r<200;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){
    const x=cx+dx,y=cy+dy;if(walkable(x,y))return{x:x+.5,y:y+.5};}
  return{x:cx+.5,y:cy+.5};
}

// decorations (deterministic per tile, endless)
const DEC={NONE:0,TREE:1,BERRY:2,ROCK:3,CRYSTAL:4,SHROOM:5};
function decorAt(tx,ty){const b=bAt(tx,ty),h=hash2(tx^7,ty^13)%100;
  switch(b){
    case BIOME.FOREST: return h<9?DEC.TREE:h<15?DEC.BERRY:DEC.NONE;
    case BIOME.SAVAN:  return h<4?DEC.TREE:h<9?DEC.BERRY:DEC.NONE;
    case BIOME.SWAMP:  return h<9?DEC.SHROOM:h<12?DEC.BERRY:DEC.NONE;
    case BIOME.TUNDRA: return h<6?DEC.ROCK:h<9?DEC.BERRY:DEC.NONE;
    case BIOME.VOLC:   return h<12?DEC.ROCK:DEC.NONE;
    case BIOME.CRYST:  return h<9?DEC.CRYSTAL:h<15?DEC.ROCK:DEC.NONE;
  } return DEC.NONE;}

const harvested=new Map(); // "tx,ty" -> respawn time (Infinity = never spawns)
const shakes=new Map();    // "tx,ty" -> shake until (state.time)
const dKey=(tx,ty)=>tx+','+ty;
