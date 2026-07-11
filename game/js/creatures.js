// Project Genesis — creature manager: spawning, per-pet AI, taming, party
'use strict';

// The corrupted Night Wisp is not one of the 108 pets — it is Blight residue.
const NIGHTWISP={num:0,slug:'nightwisp',name:'Night Wisp',element:'Blight',el:'🌑',
  tier:'Corrupted',desc:'Blight residue that hunts warmth at night.',
  biomes:[],temperament:'aggressive',nocturnal:true,night:true,
  hostile:true,dmg:7,hp:35,feed:0,weight:0,size:1,
  body:'ghost',cols:['#575088','#8a80c2','#2c2850'],flags:[],custom:'nightwisp'};

let creatures=[];
const party=()=>creatures.filter(c=>c.party);

function spawnCreature(sp,x,y,inParty){
  const c={sp,x,y,hp:sp.hp||70,maxhp:sp.hp||70,vx:0,vy:0,
    state:'wander',stateT:1+Math.random()*3,fed:0,
    party:!!inParty,atkT:0,hitT:0,petT:0,face:1,ph:Math.random()*7,
    dx0:x,dy0:y};
  creatures.push(c);return c;}

// weighted biome spawn pools, built once from the registry
let biomePools=null;
function buildPools(){biomePools={};
  for(const slug in PETS){const p=PETS[slug];
    if(!p.weight)continue;
    for(const b of p.biomes){(biomePools[b]||(biomePools[b]=[])).push(p);}}}

function pickFromPool(b,night){
  const pool=biomePools[b]||[];
  if(!pool.length)return null;
  let tot=0;for(const p of pool)tot+=p.weight;
  let r=Math.random()*tot;
  for(const p of pool){r-=p.weight;if(r<=0)return p;}
  return pool[pool.length-1];
}

const weakened=c=>c.sp.hostile&&!c.party&&c.hp<=c.maxhp*.4;

let spawnT=0;
function creaturesUpdate(dt){
  if(!biomePools)buildPools();
  const pt=party();
  for(let i=creatures.length-1;i>=0;i--){const c=creatures[i];
    c.atkT=Math.max(0,c.atkT-dt);c.hitT=Math.max(0,(c.hitT||0)-dt);
    c.petT=Math.max(0,(c.petT||0)-dt);
    const sp=c.sp, d=dist(c,player);

    if(c.party){ // ---- follow + fight ----
      const slotA=Math.PI*.75+(pt.indexOf(c))*.7;
      const tgt={x:player.x+Math.cos(slotA)*1.3,y:player.y+Math.sin(slotA)*1.3};
      let foe=null,fd=6;
      for(const o of creatures)if(o.sp.hostile&&!o.party&&!weakened(o)){
        const dd=dist(c,o);if(dd<fd){fd=dd;foe=o;}}
      if(guardian.alive&&guardian.active&&dist(c,guardian)<7&&(!foe||dist(c,guardian)<fd))foe=guardian;
      const go=foe||tgt, gd=dist(c,go);
      if(c.petT>0){/* enjoying pets — stay put */}
      else if(gd>(foe?((foe.r||.35)+.5):.4)){const s=foe?3.8:Math.min(5.5,gd*2.2);
        moveEntity(c,(go.x-c.x)/gd*s,(go.y-c.y)/gd*s,dt);}
      else if(foe&&c.atkT<=0){c.atkT=.8;foe.hp-=12;foe.hitT=.15;
        addFloat(foe.x,foe.y,26,'-12','#9fd8ff');
        if(foe===guardian){if(foe.hp<=0)killGuardian();}
        else if(foe.hp<=0){const ix=creatures.indexOf(foe);if(ix>=0)creatures.splice(ix,1);}}
      continue;}

    if(sp.hostile){ // ---- hostile / weakened ----
      if(sp.night&&!isNight()){creatures.splice(i,1);continue;}
      if(weakened(c)){c.state='weakened'; // trembles, tameable via USE
        if(Math.random()<dt*1.5)burst(c.x,c.y,10,['#c9c9e8'],2,.4);
        continue;}
      if(d<9&&!(sp.night&&nearCampfire(player,5))){
        if(d>.75)moveEntity(c,(player.x-c.x)/d*2.9,(player.y-c.y)/d*2.9,dt);
        else if(c.atkT<=0&&player.hurtCd<=0){c.atkT=.9;player.hurtCd=.35;
          player.hp-=sp.dmg||8;
          addFloat(player.x,player.y,32,'-'+(sp.dmg||8),'#ff9f9f');}
        continue;}}

    // ---- wild pet AI: sleep / flee / curious / eat / wander ----
    c.stateT-=dt;
    const wantsSleep=sp.nocturnal?!isNight():(isNight()&&(c.ph%1)<.5);
    if(c.state==='sleep'){
      if(d<2.2||!wantsSleep){c.state='wander';c.stateT=.5;}
      else{if(Math.random()<dt*.5)addFloat(c.x,c.y,30,'💤');continue;}}
    else if(wantsSleep&&d>7){c.state='sleep';continue;}

    if(sp.temperament==='skittish'&&d<3.5&&!c.fed){
      c.state='flee';const s=3.4;
      moveEntity(c,(c.x-player.x)/d*s,(c.y-player.y)/d*s,dt);continue;}

    if(sp.temperament==='curious'&&d<6.5){
      if(d>2.6){moveEntity(c,(player.x-c.x)/d*1.6,(player.y-c.y)/d*1.6,dt);}
      c.state='watch';continue;}

    if(c.state==='eat'){
      if(c.stateT<=0){c.state='wander';c.stateT=1.5+Math.random()*2.5;}
      else{if(Math.random()<dt*3)burst(c.x+.3,c.y,8,['#9fce70','#e8465a'],1,.3);continue;}}

    if(c.stateT<=0){
      if(Math.random()<.3){c.state='eat';c.stateT=2.4;}
      else{c.state='wander';c.stateT=1.5+Math.random()*2.5;
        const a=Math.random()*Math.PI*2;
        c.vx=Math.cos(a)*1.1;c.vy=Math.sin(a)*1.1;
        if(Math.random()<.35){c.vx=0;c.vy=0;}}}
    if(c.state==='wander')moveEntity(c,c.vx,c.vy,dt);
    if(d>48)creatures.splice(i,1);
  }

  // ---- spawning ----
  spawnT-=dt;
  if(spawnT<=0){spawnT=2.2;
    const wild=creatures.filter(c=>!c.party).length;
    if(wild<16){
      const a=Math.random()*Math.PI*2,r2=11+Math.random()*9;
      const x=player.x+Math.cos(a)*r2, y=player.y+Math.sin(a)*r2;
      const tx=Math.floor(x),ty=Math.floor(y);
      if(walkable(tx,ty)){
        if(isNight()&&Math.random()<.35)spawnCreature(NIGHTWISP,x,y,false);
        else{const p=pickFromPool(bAt(tx,ty),isNight());
          if(p&&!(p.nocturnal&&!isNight()&&Math.random()<.7))spawnCreature(p,x,y,false);}}}}

  // Aurelion, the World Heart, appears once the planet is healed
  if(state.genesis>=100&&!state.aurelionSeen){state.aurelionSeen=true;
    const p=PETS['aurelion'];
    if(p){spawnCreature(p,player.x+3,player.y-3,false);
      msg('🌅 AURELION, the World Heart, walks beside you…',6000);}}
}
