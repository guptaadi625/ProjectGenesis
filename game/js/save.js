// Project Genesis — persistence (localStorage)
'use strict';
const SAVE_KEY='project-genesis-v2';

function save(){try{localStorage.setItem(SAVE_KEY,JSON.stringify({
  clock:state.clock,genesis:state.genesis,inv:state.inv,
  guardianDead:state.guardianDead,aurelionSeen:state.aurelionSeen,
  px:player.x,py:player.y,hp:player.hp,hunger:player.hunger,
  gens:GENS.map(g=>g.done),camps:campfires,
  party:party().map(c=>c.sp.slug),respawn:respawnPt}));}catch(e){}}

function load(){try{const d=JSON.parse(localStorage.getItem(SAVE_KEY));if(!d)return false;
  state.clock=d.clock;state.genesis=d.genesis;Object.assign(state.inv,d.inv);
  state.guardianDead=d.guardianDead;state.aurelionSeen=!!d.aurelionSeen;
  player.x=d.px;player.y=d.py;player.hp=d.hp;player.hunger=d.hunger;
  GENS.forEach((g,i)=>g.done=!!d.gens[i]);campfires=d.camps||[];respawnPt=d.respawn||respawnPt;
  if(state.guardianDead){guardian.alive=false;guardian.hp=0;}
  (d.party||[]).forEach((slug,i)=>{const sp=petBySlug(slug);
    if(sp)spawnCreature(sp,player.x+1+i*.5,player.y+1,true);});
  recomputePal();
  return true;}catch(e){return false;}}

const hasSave=()=>{try{return !!localStorage.getItem(SAVE_KEY)}catch(e){return false}};
