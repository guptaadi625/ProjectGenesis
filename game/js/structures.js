// Project Genesis — landmarks: atmosphere generators, guardian, campfires
'use strict';

// Fixed landmarks anchored around the world origin (the crash site).
const spawnP=findTile(BIOME.FOREST,0,0);
const GENS=[
  {name:'Forest Generator',  at:findTile(BIOME.FOREST,-45,-45),
   cost:{wood:20,stone:10}, done:false},
  {name:'Savannah Generator',at:findTile(BIOME.SAVAN, 45,-45),
   cost:{wood:20,stone:20,crystal:5}, done:false},
  {name:'Highland Generator',at:findTile(BIOME.CRYST,-45, 45),
   cost:{stone:30,crystal:15,spore:10}, done:false},
  {name:'Caldera Generator', at:findTile(BIOME.VOLC,  45, 45),
   cost:{wood:25,stone:25,crystal:20,core:1}, done:false},
];
// keep landmark tiles free of decor so labels stay readable
for(const g of GENS)for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)
  harvested.set(dKey(Math.floor(g.at.x)+dx,Math.floor(g.at.y)+dy),Infinity);

const guardianHome=findTile(BIOME.VOLC,GENS[3].at.x+8,GENS[3].at.y-8);
const guardian={x:guardianHome.x,y:guardianHome.y,r:1.1,hp:600,maxhp:600,active:false,
  atkT:0,hitT:0,alive:true};

let campfires=[];   // {x,y}
let projectiles=[]; // {x,y,vx,vy,life}

function costStr(c){const ic={wood:'🪵',stone:'🪨',crystal:'💎',spore:'✨',core:'🔮'};
  return Object.entries(c).map(([k,v])=>v+ic[k]).join(' ');}

function tryRepair(g){
  for(const[k,v]of Object.entries(g.cost))if((state.inv[k]||0)<v){
    msg(g.name+' needs '+costStr(g.cost)+(g.cost.core?' — the core is held by the Guardian of Flames!':''),3800);return;}
  for(const[k,v]of Object.entries(g.cost))state.inv[k]-=v;
  g.done=true;state.genesis+=25;recomputePal();save();
  msg('⚡ '+g.name+' RESTORED — Genesis Index '+state.genesis+'%! The world grows brighter…',4200);
  if(state.genesis>=100){setTimeout(()=>{document.getElementById('winOv').style.display='flex';},1200);}
}

function killGuardian(){guardian.alive=false;state.guardianDead=true;state.inv.core=1;
  msg('🔮 Guardian defeated! You claim the GUARDIAN CORE — the Caldera Generator awaits.',5000);save();}

function structuresUpdate(dt){
  // guardian AI
  if(guardian.alive){guardian.hitT=Math.max(0,(guardian.hitT||0)-dt);
    const d=dist(guardian,player);
    if(!guardian.active&&d<9){guardian.active=true;msg('⚠️ PYRAXIS, GUARDIAN OF FLAMES, AWAKENS',3500);}
    if(guardian.active){
      if(d>14){guardian.active=false;guardian.hp=Math.min(guardian.maxhp,guardian.hp+60);}
      else{
        if(d>2)moveEntity(guardian,(player.x-guardian.x)/d*1.6,(player.y-guardian.y)/d*1.6,dt);
        else if(player.hurtCd<=0){player.hurtCd=.6;player.hp-=16;
          addFloat(player.x,player.y,32,'-16','#ff9f9f');}
        guardian.atkT-=dt;
        if(guardian.atkT<=0){guardian.atkT=2.1;
          projectiles.push({x:guardian.x,y:guardian.y,vx:(player.x-guardian.x)/d*6.5,
            vy:(player.y-guardian.y)/d*6.5,life:2.6});}}}}
  // projectiles
  for(let i=projectiles.length-1;i>=0;i--){const p=projectiles[i];
    p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt;
    if(dist(p,player)<.55&&player.hurtCd<=0){player.hurtCd=.4;player.hp-=12;p.life=0;
      addFloat(player.x,player.y,32,'-12','#ff9f9f');
      burst(player.x,player.y,18,['#ff7b2d','#ffd166'],8,1);}
    if(p.life<=0)projectiles.splice(i,1);}
  // campfire embers
  for(const fc of campfires)if(Math.random()<dt*5&&dist(fc,player)<26)
    particles.push({x:fc.x,y:fc.y,z:12,vx:(Math.random()-.5)*.12,vy:(Math.random()-.5)*.12,
      vz:26+Math.random()*22,g:-14,life:.9,max:.9,col:Math.random()<.5?'#ffb14d':'#ff7b2d',r:1.6});
}
const nearCampfire=(p,rad)=>campfires.some(f=>dist(p,f)<rad);
