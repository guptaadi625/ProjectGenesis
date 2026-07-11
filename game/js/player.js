// Project Genesis — player: movement, survival, actions (attack/use/eat/build)
'use strict';

const player={x:spawnP.x,y:spawnP.y,r:.38,hp:100,maxhp:100,hunger:100,fx:1,fy:0,
  atkCd:0,swing:0,hurtCd:0,speed:4.3,mv:0,chopT:0};
let respawnPt={x:spawnP.x,y:spawnP.y};

function moveEntity(e,vx,vy,dt){
  const nx=e.x+vx*dt, ny=e.y+vy*dt, r=e.r||.35;
  if(walkable(Math.floor(nx-r),Math.floor(e.y))&&walkable(Math.floor(nx+r),Math.floor(e.y)))e.x=nx;
  if(walkable(Math.floor(e.x),Math.floor(ny-r))&&walkable(Math.floor(e.x),Math.floor(ny+r)))e.y=ny;
}

// ---------- actions ----------
function doAttack(){if(player.atkCd>0)return;player.atkCd=.45;player.swing=.18;
  const targets=creatures.filter(c=>c.sp.hostile&&!c.party&&!weakened(c));
  if(guardian.alive)targets.push(guardian);
  for(const t of targets){
    const dx=t.x-player.x,dy=t.y-player.y,d=Math.hypot(dx,dy);
    if(d<1.9+(t.r||.4)){const dot=(dx*player.fx+dy*player.fy)/(d||1);
      if(dot>-.2){t.hp-=25;t.hitT=.15;
        burst(t.x,t.y,16,['#ffffff','#ffd166'],6,.9);addFloat(t.x,t.y,30,'-25','#ffd166');
        if(t===guardian){if(!guardian.active){guardian.active=true;msg('⚠️ PYRAXIS, GUARDIAN OF FLAMES, AWAKENS');}
          if(t.hp<=0)killGuardian();}
        else if(t.hp<=0){if(!weakened(t)){creatures.splice(creatures.indexOf(t),1);
          if(Math.random()<.4){state.inv.berry+=1;msg('It dropped a berry 🍓');}}}}}}}

let pendingGather=null; // {tx,ty,d,timer}

function doUse(){
  // 1) generator
  for(const g of GENS){if(!g.done&&dist(player,g.at)<2.4){tryRepair(g);return;}}
  // 2) feed nearby wild pet (weakened hostiles can be tamed too)
  let best=null,bd=1.9;
  for(const c of creatures){if(!c.party&&(!c.sp.hostile||weakened(c))){
    const d=dist(c,player);if(d<bd){bd=d;best=c;}}}
  if(best){
    if(party().length>=3){msg('Your party is full (3 pets).');return;}
    if(state.inv.berry<2){msg('You need 2 berries 🍓 to feed '+best.sp.name+'.');return;}
    state.inv.berry-=2;
    best.fed+=best.state==='sleep'?2:1; // sleeping pets tame faster
    if(best.fed>=best.sp.feed){best.party=true;best.hp=best.maxhp=90;best.state='wander';
      msg('💚 '+best.sp.name+' ('+best.sp.el+' '+best.sp.element+') trusts you and joins your party!');save();}
    else msg(best.sp.name+' eats happily… it’s starting to trust you.');
    return;}
  // 3) gather — starts a chop animation; resources granted when it lands
  if(!pendingGather){
    const tx=Math.round(player.x+player.fx*.9-.5),ty=Math.round(player.y+player.fy*.9-.5);
    const spots=[[tx,ty],[Math.floor(player.x),Math.floor(player.y)],
      [Math.floor(player.x)-1,Math.floor(player.y)],[Math.floor(player.x)+1,Math.floor(player.y)],
      [Math.floor(player.x),Math.floor(player.y)-1],[Math.floor(player.x),Math.floor(player.y)+1]];
    for(const[gx,gy]of spots){const d=decorAt(gx,gy);
      if(d!==DEC.NONE&&!harvested.has(dKey(gx,gy))){
        pendingGather={tx:gx,ty:gy,d,timer:.55};
        player.chopT=.55;
        shakes.set(dKey(gx,gy),state.time+.6);
        return;}}}
  // 4) pet a party member 💗
  let pb=null,pd=1.9;
  for(const c of party()){const d=dist(player,c);if(d<pd){pd=d;pb=c;}}
  if(pb){pb.petT=1.4;
    burst(pb.x,pb.y,26,['#ff9fc0','#ffd1e0'],8,.8);
    addFloat(pb.x,pb.y,34,'💗');
    msg(pb.sp.name+' loves the attention!');return;}
  msg('Nothing to use here. Find trees, rocks, crystals, pets or generators.');
}

function doEat(){if(state.inv.berry<1){msg('No berries. Gather from red-dotted bushes.');return;}
  if(player.hunger>=99&&player.hp>=player.maxhp){msg('You’re full and healthy.');return;}
  state.inv.berry--;player.hunger=Math.min(100,player.hunger+22);player.hp=Math.min(player.maxhp,player.hp+8);
  msg('🍓 Tasty. Hunger restored.');}

function doBuild(){if(state.inv.wood<5||state.inv.stone<3){msg('Campfire needs 5🪵 + 3🪨.');return;}
  state.inv.wood-=5;state.inv.stone-=3;campfires.push({x:player.x,y:player.y});
  respawnPt={x:player.x,y:player.y};save();
  msg('🔥 Campfire built. Night wisps keep away, and you’ll wake here if you fall.');}

// ---------- per-frame ----------
let dustT=0;
function playerUpdate(dt){
  // movement (screen intent -> iso world direction)
  const ix=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)+joy.dx;
  const iy=(keys.KeyS||keys.ArrowDown?1:0)-(keys.KeyW||keys.ArrowUp?1:0)+joy.dy;
  let mx=ix*.5+iy, my=iy-ix*.5;
  const im=Math.min(1,Math.hypot(ix,iy)), wm=Math.hypot(mx,my);
  if(wm>0){mx=mx/wm*im;my=my/wm*im;}
  player.mv=im;
  if(im>.1){const n=Math.hypot(mx,my)||1;player.fx=mx/n;player.fy=my/n;}
  moveEntity(player,mx*player.speed,my*player.speed,dt);
  player.atkCd=Math.max(0,player.atkCd-dt);player.swing=Math.max(0,player.swing-dt);
  player.hurtCd=Math.max(0,player.hurtCd-dt);
  player.chopT=Math.max(0,player.chopT-dt);
  // survival
  player.hunger=Math.max(0,player.hunger-dt*(im>.1?.5:.28));
  if(player.hunger<=0)player.hp-=dt*2.5;
  else if(player.hunger>60)player.hp=Math.min(player.maxhp,player.hp+dt*1.2);
  if(nearCampfire(player,3))player.hp=Math.min(player.maxhp,player.hp+dt*3);
  if(player.hp<=0){player.hp=60;player.hunger=50;player.x=respawnPt.x;player.y=respawnPt.y;
    msg('💫 You black out… your pets drag you back to safety.',3500);}
  // gather completion (chop lands)
  if(pendingGather){pendingGather.timer-=dt;
    if(pendingGather.timer<=0){const pg=pendingGather;pendingGather=null;
      harvested.set(dKey(pg.tx,pg.ty),state.time+75);
      const cx=pg.tx+.5, cy=pg.ty+.5;
      if(pg.d===DEC.TREE){state.inv.wood+=3;addFloat(cx,cy,32,'+3 🪵');
        burst(cx,cy,22,['#6fbf5c','#3f8541','#8a5a2e'],14,1.5);}
      else if(pg.d===DEC.BERRY){state.inv.berry+=3;addFloat(cx,cy,16,'+3 🍓');
        burst(cx,cy,10,['#e8465a','#7fae5a'],10,1.1);}
      else if(pg.d===DEC.ROCK){state.inv.stone+=3;addFloat(cx,cy,14,'+3 🪨');
        burst(cx,cy,10,['#8d8d95','#6f6f78','#a2a2ae'],12,1.4);}
      else if(pg.d===DEC.CRYSTAL){state.inv.crystal+=2;addFloat(cx,cy,20,'+2 💎');
        burst(cx,cy,14,['#c9a6ff','#8f6ad8','#ffffff'],12,1.4);}
      else if(pg.d===DEC.SHROOM){state.inv.spore+=2;addFloat(cx,cy,14,'+2 ✨');
        burst(cx,cy,12,['#49e0c8','#9ff2e2'],10,1.1);}}}
  // run dust
  dustT-=dt;
  if(player.mv>.5&&dustT<=0){dustT=.16;
    particles.push({x:player.x,y:player.y,z:2,vx:(Math.random()-.5)*.3,vy:(Math.random()-.5)*.3,
      vz:22+Math.random()*16,g:60,life:.45,max:.45,col:'rgba(180,170,150,.55)',r:2.2});}
}
