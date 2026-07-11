// Project Genesis — 2.5D isometric renderer, HUD, minimap, day/night lighting
'use strict';

const ctx=cv.getContext('2d');
const lightCv=document.createElement('canvas'), lctx=lightCv.getContext('2d');
let vw=0,vh=0,dpr=1;
function resize(){dpr=Math.min(devicePixelRatio||1,2);vw=innerWidth;vh=innerHeight;
  cv.width=vw*dpr;cv.height=vh*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);}
addEventListener('resize',resize);resize();

// terraform palette: pale -> vivid as the Genesis Index climbs
const PAL_DEF=[
  [[109,143,156],[52,158,196]],  // water
  [[205,193,155],[236,217,139]], // sand
  [[136,158,107],[97,177,78]],   // forest
  [[190,174,120],[219,184,74]],  // savannah
  [[111,127,102],[76,148,110]],  // swamp
  [[205,212,214],[229,242,247]], // tundra
  [[102,89,84],[112,72,62]],     // volcanic
  [[157,157,177],[182,163,224]], // crystal
];
let pal=[];
function recomputePal(){const v=clamp(state.genesis/100,0,1);pal=PAL_DEF.map(p=>{
  const c=[0,1,2].map(i=>lerp(p[0][i],p[1][i],v));
  const mk=s=>`rgb(${c.map(ch=>clamp(Math.round(ch*s),0,255)).join(',')})`;
  return {t:[.93,1,1.07].map(mk), r:mk(.66), l:mk(.5)};});}
recomputePal();

// dynamic minimap (follows the player across the endless world)
const MMS=96, mmCv=document.createElement('canvas');mmCv.width=MMS;mmCv.height=MMS;
const mmCtx=mmCv.getContext('2d');let mmNext=-1;
const MP=['#3a6c80','#cfc39b','#4d7c3f','#c8a94e','#4e7a60','#dfe8ec','#5c4a44','#9a86c8'];
function refreshMinimap(){
  const px0=Math.floor(player.x)-MMS, py0=Math.floor(player.y)-MMS;
  for(let py=0;py<MMS;py++)for(let px=0;px<MMS;px++){
    mmCtx.fillStyle=MP[bAt(px0+px*2,py0+py*2)];mmCtx.fillRect(px,py,1,1);}}

function render(){
  const pgh=ghW(player.x,player.y);
  const camX=isoX(player.x,player.y)-vw/2, camY=isoY(player.x,player.y)-pgh-vh/2;
  const PX=(wx,wy)=>isoX(wx,wy)-camX, PYg=(wx,wy)=>isoY(wx,wy)-camY;

  const bg=ctx.createLinearGradient(0,0,0,vh);
  bg.addColorStop(0,'#0c1a2e');bg.addColorStop(1,'#0a2438');
  ctx.fillStyle=bg;ctx.fillRect(0,0,vw,vh);

  const inv=(sx,sy)=>{const ax=sx+camX,ay=sy+camY;
    return [(ax/TW2+ay/TH2)/2,(ay/TH2-ax/TW2)/2];};
  const cs=[inv(0,-60),inv(vw,-60),inv(0,vh+70),inv(vw,vh+70)];
  const x0=Math.floor(Math.min(cs[0][0],cs[1][0],cs[2][0],cs[3][0]))-1;
  const x1=Math.ceil (Math.max(cs[0][0],cs[1][0],cs[2][0],cs[3][0]))+1;
  const y0=Math.floor(Math.min(cs[0][1],cs[1][1],cs[2][1],cs[3][1]))-1;
  const y1=Math.ceil (Math.max(cs[0][1],cs[1][1],cs[2][1],cs[3][1]))+1;
  const smin=x0+y0, smax=x1+y1;

  const buckets=new Array(smax-smin+1);
  const addSprite=(d,fn)=>{const s=clamp(Math.floor(d)-smin,0,buckets.length-1);
    (buckets[s]||(buckets[s]=[])).push({d,fn});};
  const shadow=(sx,sy,rx)=>{ctx.fillStyle='rgba(8,14,30,.30)';
    ctx.beginPath();ctx.ellipse(sx,sy,rx,rx*.45,0,0,7);ctx.fill();};

  function drawTile(tx,ty){
    const b=bAt(tx,ty),h=hAt(tx,ty),P=pal[b];
    const xT=PX(tx,ty),   yT=PYg(tx,ty)-h;
    const xR=PX(tx+1,ty), yR=PYg(tx+1,ty)-h;
    const xB=PX(tx+1,ty+1),yB=PYg(tx+1,ty+1)-h;
    const xL=PX(tx,ty+1), yL=PYg(tx,ty+1)-h;
    ctx.fillStyle=P.t[(b===BIOME.WATER||b===BIOME.SAND)?1:hash2(tx,ty)%3];
    ctx.beginPath();ctx.moveTo(xT,yT);ctx.lineTo(xR,yR);ctx.lineTo(xB,yB);ctx.lineTo(xL,yL);ctx.closePath();ctx.fill();
    if(b===BIOME.WATER){
      const tw=Math.sin(state.time*1.7+(hash2(tx,ty)%628)/100);
      if(tw>0){ctx.globalAlpha=tw*.10;ctx.fillStyle='#cdeeff';ctx.fill();ctx.globalAlpha=1;}
      return;}
    const d=h+8;
    if(d>0){
      ctx.fillStyle=P.r;
      ctx.beginPath();ctx.moveTo(xR,yR);ctx.lineTo(xB,yB);ctx.lineTo(xB,yB+d);ctx.lineTo(xR,yR+d);ctx.closePath();ctx.fill();
      ctx.fillStyle=P.l;
      ctx.beginPath();ctx.moveTo(xL,yL);ctx.lineTo(xB,yB);ctx.lineTo(xB,yB+d);ctx.lineTo(xL,yL+d);ctx.closePath();ctx.fill();
    }
  }

  function drawDecor(tx,ty,d){
    const wx=tx+.5,wy=ty+.5,g=hAt(tx,ty);
    const shk=shakes.get(dKey(tx,ty));
    const sx=PX(wx,wy)+(shk>state.time?Math.sin(state.time*46)*2.2:0), sy=PYg(wx,wy)-g;
    const b=bAt(tx,ty);
    if(d===DEC.TREE){
      const sway=Math.sin(state.time*1.3+tx*1.7+ty)*1.4;
      if(b===BIOME.SAVAN){
        shadow(sx,sy+2,17);
        ctx.strokeStyle='#7a5636';ctx.lineWidth=3.2;ctx.lineCap='round';
        ctx.beginPath();ctx.moveTo(sx,sy);ctx.quadraticCurveTo(sx-2,sy-12,sx-7,sy-21);
        ctx.moveTo(sx,sy-8);ctx.quadraticCurveTo(sx+3,sy-14,sx+8,sy-20);ctx.stroke();
        ctx.fillStyle='rgba(60,80,30,.4)';
        ctx.beginPath();ctx.ellipse(sx+sway*.5,sy-23.5,22,5,0,0,7);ctx.fill();
        const cg=ctx.createLinearGradient(sx,sy-36,sx,sy-22);
        cg.addColorStop(0,'#c9d06b');cg.addColorStop(1,'#6f8438');
        ctx.fillStyle=cg;
        ctx.beginPath();ctx.ellipse(sx+sway*.5,sy-27,24,7.5,0,0,7);ctx.fill();
        ctx.beginPath();ctx.ellipse(sx+6+sway*.5,sy-32,14,5,0,0,7);ctx.fill();
      }else if(hash2(tx,ty)%2&&b===BIOME.FOREST){
        shadow(sx,sy+2,15);
        ctx.strokeStyle='#6b4a2e';ctx.lineWidth=4;ctx.lineCap='round';
        ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(sx+sway*.3,sy-14);ctx.stroke();
        const blob=(bx,by,r,c1,c2)=>{const g3=ctx.createRadialGradient(bx-r*.4,by-r*.5,r*.2,bx,by,r);
          g3.addColorStop(0,c1);g3.addColorStop(1,c2);
          ctx.fillStyle=g3;ctx.beginPath();ctx.arc(bx,by,r,0,7);ctx.fill();};
        blob(sx-8+sway,sy-19,9,'#5da84c','#26562b');
        blob(sx+8+sway,sy-19,9,'#6fbf5c','#2c6330');
        blob(sx+sway,sy-24,13,'#7fcf68','#2e6b33');
        blob(sx+sway-3,sy-29,7,'#a8e88f','#4f9448');
      }else{
        shadow(sx,sy+2,14);
        ctx.fillStyle='#6b4a2e';ctx.fillRect(sx-2.5,sy-9,5,11);
        const tier=(w,yb,yt,c1,c2)=>{const g3=ctx.createLinearGradient(sx,sy+yt,sx,sy+yb);
          g3.addColorStop(0,c1);g3.addColorStop(1,c2);ctx.fillStyle=g3;
          ctx.beginPath();ctx.moveTo(sx+sway,sy+yt);
          ctx.quadraticCurveTo(sx+w*.55+sway*.5,sy+yb-4,sx+w,sy+yb);
          ctx.lineTo(sx-w,sy+yb);
          ctx.quadraticCurveTo(sx-w*.55+sway*.5,sy+yb-4,sx+sway,sy+yt);
          ctx.closePath();ctx.fill();};
        tier(16,-6,-24,'#5fae52','#28522b');
        tier(13,-18,-35,'#74c563','#2f6b34');
        tier(9,-29,-46,'#8fd878','#3f8541');
        if(b===BIOME.TUNDRA){ctx.fillStyle='rgba(240,250,255,.85)';
          ctx.beginPath();ctx.moveTo(sx+sway,sy-46);ctx.lineTo(sx+6,sy-33);ctx.lineTo(sx-6,sy-33);ctx.closePath();ctx.fill();
          ctx.beginPath();ctx.ellipse(sx,sy-24,11,3,0,0,7);ctx.fill();}
      }
    }else if(d===DEC.BERRY){
      shadow(sx,sy+1,10);
      const cg=ctx.createRadialGradient(sx-4,sy-10,1,sx,sy-6,12);
      cg.addColorStop(0,'#7fae5a');cg.addColorStop(1,'#3f6b36');
      ctx.fillStyle=cg;ctx.beginPath();ctx.ellipse(sx,sy-5,11,8,0,0,7);ctx.fill();
      ctx.fillStyle='#e8465a';
      ctx.beginPath();ctx.arc(sx-4,sy-8,2.2,0,7);ctx.arc(sx+4,sy-5,2.2,0,7);ctx.arc(sx,sy-2,2.2,0,7);ctx.fill();
      ctx.fillStyle='rgba(255,255,255,.5)';
      ctx.beginPath();ctx.arc(sx-4.7,sy-8.7,.8,0,7);ctx.arc(sx+3.3,sy-5.7,.8,0,7);ctx.fill();
    }else if(d===DEC.ROCK){
      shadow(sx,sy+1,11);
      ctx.fillStyle=b===BIOME.VOLC?'#4c4038':'#7e7e88';
      ctx.beginPath();ctx.moveTo(sx-10,sy);ctx.lineTo(sx-5,sy-12);ctx.lineTo(sx+5,sy-10);ctx.lineTo(sx+10,sy);ctx.closePath();ctx.fill();
      ctx.fillStyle=b===BIOME.VOLC?'#6b5a4e':'#a2a2ae';
      ctx.beginPath();ctx.moveTo(sx-5,sy-12);ctx.lineTo(sx+5,sy-10);ctx.lineTo(sx+1,sy-4);ctx.lineTo(sx-7,sy-6);ctx.closePath();ctx.fill();
      if(b===BIOME.TUNDRA){ctx.fillStyle='rgba(240,250,255,.85)';
        ctx.beginPath();ctx.moveTo(sx-5,sy-12);ctx.lineTo(sx+5,sy-10);ctx.lineTo(sx+2,sy-7);ctx.lineTo(sx-6,sy-8);ctx.closePath();ctx.fill();}
    }else if(d===DEC.CRYSTAL){
      const gl=ctx.createRadialGradient(sx,sy-6,2,sx,sy-6,20);
      gl.addColorStop(0,'rgba(190,150,255,.30)');gl.addColorStop(1,'rgba(190,150,255,0)');
      ctx.fillStyle=gl;ctx.beginPath();ctx.arc(sx,sy-6,20,0,7);ctx.fill();
      shadow(sx,sy+1,10);
      const shard=(ox,hh,w2,cA,cB)=>{const g2=ctx.createLinearGradient(sx+ox,sy-hh,sx+ox,sy);
        g2.addColorStop(0,cA);g2.addColorStop(1,cB);ctx.fillStyle=g2;
        ctx.beginPath();ctx.moveTo(sx+ox,sy-hh);ctx.lineTo(sx+ox+w2,sy);ctx.lineTo(sx+ox-w2,sy);ctx.closePath();ctx.fill();};
      shard(-6,16,5,'#e6d5ff','#8f6ad8');shard(5,22,6,'#f2eaff','#a07ae8');shard(0,12,4,'#d9c2ff','#7e5ac8');
    }else if(d===DEC.SHROOM){
      const gl=ctx.createRadialGradient(sx,sy-8,2,sx,sy-8,18);
      gl.addColorStop(0,'rgba(90,240,215,.35)');gl.addColorStop(1,'rgba(90,240,215,0)');
      ctx.fillStyle=gl;ctx.beginPath();ctx.arc(sx,sy-8,18,0,7);ctx.fill();
      shadow(sx,sy+1,8);
      ctx.fillStyle='#e8fcf7';ctx.fillRect(sx-2,sy-8,4,9);
      const cg=ctx.createRadialGradient(sx-3,sy-12,1,sx,sy-9,10);
      cg.addColorStop(0,'#9ff2e2');cg.addColorStop(1,'#2fbfa4');
      ctx.fillStyle=cg;ctx.beginPath();ctx.ellipse(sx,sy-9,9,6.5,0,Math.PI,Math.PI*2);ctx.fill();
      ctx.fillStyle='rgba(255,255,255,.55)';
      ctx.beginPath();ctx.arc(sx-3,sy-12,1.3,0,7);ctx.arc(sx+3,sy-11,1.1,0,7);ctx.fill();
    }
  }

  function drawCreature(c){
    const g=ghW(c.x,c.y), sx=PX(c.x,c.y), syG=PYg(c.x,c.y)-g;
    const sp=c.sp, t=state.time, bob=Math.sin(t*5+c.ph)*1.5;
    const vdx=c.x-(c.dx0??c.x), vdy=c.y-(c.dy0??c.y);
    c.dx0=c.x;c.dy0=c.y;
    const vsx=vdx-vdy;
    if(Math.abs(vsx)>.004)c.face=vsx>0?1:-1;
    const spd=Math.min(Math.hypot(vdx,vdy)/gDt,6), run=Math.min(spd/4,1);
    const action=c.petT>0?'pet':c.state==='sleep'?'sleep':c.state==='eat'?'eat':
      spd>2.4?'run':spd>.3?'walk':'idle';
    const fly=sp.flags.includes('fly');
    const hover=fly?-6+Math.sin(t*3+c.ph)*2:0;
    const hop=(run>.1&&!fly)?Math.abs(Math.sin(t*11+c.ph))*3.4*run:0;
    if(run>.5&&!fly&&sp.slug!=='nightwisp'&&Math.random()<.22)
      particles.push({x:c.x,y:c.y,z:1,vx:(Math.random()-.5)*.25,vy:(Math.random()-.5)*.25,
        vz:18+Math.random()*14,g:60,life:.4,max:.4,col:'rgba(180,170,150,.5)',r:1.8});
    shadow(sx,syG+1,(10*sp.size)-(fly?3:0));
    const baseY=syG+bob*.4-hop+hover;
    if(!drawPetArt(c,sx,baseY,action)){
      ctx.save();ctx.translate(sx,baseY);
      if(c.face<0)ctx.scale(-1,1);
      if(run>.1&&!fly){ctx.rotate(.13*run);
        ctx.scale(1,1-.09*Math.abs(Math.sin(t*11+c.ph))*run);}
      if(c.state==='sleep')ctx.scale(1,.85);
      ctx.lineCap='butt';
      const fn=sp.custom&&customSprites[sp.custom];
      if(fn)fn(c,t);else paramDraw(c,t,sp);
      if(c.hitT>0){ctx.globalAlpha=.55;ctx.fillStyle='#fff';
        ctx.beginPath();ctx.arc(0,-13*sp.size,14*sp.size,0,7);ctx.fill();ctx.globalAlpha=1;}
      ctx.restore();}
    // labels
    const ly=syG-30*sp.size-10;
    if(c.party){ctx.fillStyle='#7be0a3';ctx.font='11px sans-serif';ctx.textAlign='center';
      ctx.fillText('♥',sx,ly);ctx.textAlign='left';}
    else if(weakened(c)){ctx.fillStyle='#ffd166';ctx.font='10px sans-serif';ctx.textAlign='center';
      ctx.shadowColor='rgba(0,0,0,.8)';ctx.shadowBlur=3;
      ctx.fillText(sp.name+' is weakened — USE 🍓 to tame!',sx,ly);ctx.shadowBlur=0;ctx.textAlign='left';}
    else if(!sp.hostile&&dist(c,player)<3){ctx.fillStyle='#fff';ctx.font='10px sans-serif';ctx.textAlign='center';
      ctx.shadowColor='rgba(0,0,0,.8)';ctx.shadowBlur=3;
      ctx.fillText(sp.name+' '+sp.el+' — USE to feed 🍓',sx,ly);ctx.shadowBlur=0;ctx.textAlign='left';}
  }

  function drawPlayer(){
    const sx=vw/2, t=state.time;
    const moving=player.mv>.1;
    const bob=moving?Math.abs(Math.sin(t*9))*2:0;
    const step=moving?Math.sin(t*11):0;
    shadow(sx,vh/2+1,11);
    if(player.swing>0){const a=Math.atan2((player.fx+player.fy)*TH2,(player.fx-player.fy)*TW2);
      ctx.save();ctx.translate(sx,vh/2);ctx.scale(1,.55);
      ctx.strokeStyle='rgba(255,255,255,.9)';ctx.lineWidth=4;ctx.lineCap='round';
      ctx.beginPath();ctx.arc(0,0,30,a-.75,a+.75);ctx.stroke();ctx.restore();}
    ctx.save();ctx.translate(sx,vh/2-bob);
    const fsx=(player.fx-player.fy), fsy=(player.fx+player.fy)*.5;
    const fl2=Math.hypot(fsx,fsy)||1, ux=fsx/fl2, uy=fsy/fl2;
    ctx.fillStyle='#3e465c';
    ctx.beginPath();ctx.ellipse(-3.5+step*2,-1.5,3,2,0,0,7);ctx.ellipse(3.5-step*2,-1.5,3,2,0,0,7);ctx.fill();
    ctx.fillStyle='#c9772f';
    ctx.beginPath();ctx.ellipse(-ux*7,-12-uy*4,5,7,0,0,7);ctx.fill();
    ctx.fillStyle='#a85e22';ctx.fillRect(-ux*7-4,-14-uy*4,8,2.5);
    ctx.strokeStyle='#8b929f';ctx.lineWidth=1.4;
    ctx.beginPath();ctx.moveTo(-ux*8,-18-uy*4);ctx.lineTo(-ux*10,-27);ctx.stroke();
    ctx.fillStyle=Math.sin(t*5)>0?'#ff5f45':'#7c3b30';
    ctx.beginPath();ctx.arc(-ux*10,-28,1.5,0,7);ctx.fill();
    const tg=ctx.createRadialGradient(-3,-13,2,0,-11,10);
    tg.addColorStop(0,'#ffffff');tg.addColorStop(.65,player.hurtCd>.2?'#ffb3a8':'#e6ebf4');tg.addColorStop(1,'#a9b4cb');
    ctx.fillStyle=tg;
    ctx.beginPath();ctx.ellipse(0,-10,6.8,8,0,0,7);ctx.fill();
    ctx.strokeStyle='rgba(25,35,60,.4)';ctx.lineWidth=1.3;ctx.stroke();
    ctx.fillStyle='#e46a2e';ctx.fillRect(-4,-12,8,3);
    ctx.fillStyle='#3ddc84';ctx.fillRect(-3,-11.3,2,1.6);
    if(player.chopT>0){const prog=1-player.chopT/.55, ang=Math.sin(prog*Math.PI*4)*.9;
      ctx.save();ctx.translate(ux*8,-11);ctx.rotate((ang+.4)*(ux>=0?1:-1));
      ctx.strokeStyle='#8a5a2e';ctx.lineWidth=2.5;ctx.lineCap='round';
      ctx.beginPath();ctx.moveTo(0,2);ctx.lineTo(0,-10);ctx.stroke();
      ctx.fillStyle='#cdd6e4';
      ctx.beginPath();ctx.moveTo(-.5,-10);ctx.quadraticCurveTo(-7,-9,-6.5,-3.5);ctx.lineTo(-.5,-7);ctx.closePath();ctx.fill();
      ctx.restore();}
    const hg=ctx.createRadialGradient(-3,-24,1.5,0,-22,8);
    hg.addColorStop(0,'#ffffff');hg.addColorStop(.7,'#eef1f7');hg.addColorStop(1,'#b3bdd2');
    ctx.fillStyle=hg;ctx.beginPath();ctx.arc(0,-22,7.2,0,7);ctx.fill();
    ctx.strokeStyle='rgba(25,35,60,.4)';ctx.stroke();
    const vx2=ux*3.2, vy2=-22+uy*2;
    const vg=ctx.createRadialGradient(vx2-2,vy2-2,.5,vx2,vy2,6);
    vg.addColorStop(0,'#cfeeff');vg.addColorStop(.55,'#3fa7e8');vg.addColorStop(1,'#155d9c');
    ctx.fillStyle=vg;ctx.beginPath();ctx.ellipse(vx2,vy2,5.4,4.4,0,0,7);ctx.fill();
    ctx.strokeStyle='rgba(20,50,90,.5)';ctx.lineWidth=1;ctx.stroke();
    ctx.fillStyle='rgba(255,255,255,.8)';ctx.beginPath();ctx.arc(vx2-1.8,vy2-1.6,1.3,0,7);ctx.fill();
    ctx.restore();
  }

  function drawGuardian(){
    const g=ghW(guardian.x,guardian.y), sx=PX(guardian.x,guardian.y), syG=PYg(guardian.x,guardian.y)-g;
    const sy=syG-30;
    if(guardian.active){const gl=ctx.createRadialGradient(sx,sy,10,sx,sy,70);
      gl.addColorStop(0,'rgba(255,120,40,.35)');gl.addColorStop(1,'rgba(255,120,40,0)');
      ctx.fillStyle=gl;ctx.beginPath();ctx.arc(sx,sy,70,0,7);ctx.fill();}
    shadow(sx,syG+2,34);
    const bg3=ctx.createRadialGradient(sx-12,sy-16,4,sx,sy,44);
    bg3.addColorStop(0,guardian.hitT>0?'#ffffff':'#ff9a5c');
    bg3.addColorStop(.6,guardian.hitT>0?'#ffd9c9':'#d84c2a');bg3.addColorStop(1,'#7c1f0a');
    ctx.fillStyle=bg3;ctx.beginPath();ctx.arc(sx,sy,36,0,7);ctx.fill();
    ctx.strokeStyle='rgba(60,10,0,.5)';ctx.lineWidth=2;ctx.stroke();
    ctx.strokeStyle='rgba(255,190,80,.65)';ctx.lineWidth=2;
    ctx.beginPath();ctx.moveTo(sx-24,sy+8);ctx.lineTo(sx-14,sy+2);ctx.lineTo(sx-16,sy-8);
    ctx.moveTo(sx+20,sy+12);ctx.lineTo(sx+12,sy+4);ctx.lineTo(sx+16,sy-6);ctx.stroke();
    ctx.fillStyle='#ffe9c9';
    ctx.beginPath();ctx.moveTo(sx-9,sy+12);ctx.lineTo(sx-6,sy+19);ctx.lineTo(sx-3,sy+12);
    ctx.moveTo(sx+9,sy+12);ctx.lineTo(sx+6,sy+19);ctx.lineTo(sx+3,sy+12);ctx.closePath();ctx.fill();
    ctx.strokeStyle='rgba(60,10,0,.55)';ctx.lineWidth=1.5;
    ctx.beginPath();ctx.moveTo(sx-9,sy+12);ctx.lineTo(sx+9,sy+12);ctx.stroke();
    const cg=ctx.createLinearGradient(sx,sy-56,sx,sy-18);
    cg.addColorStop(0,'#ffe08a');cg.addColorStop(1,'#e8891f');
    ctx.fillStyle=cg;
    ctx.beginPath();ctx.moveTo(sx-28,sy-20);ctx.lineTo(sx-15,sy-50);ctx.lineTo(sx-7,sy-26);
    ctx.lineTo(sx,sy-56);ctx.lineTo(sx+7,sy-26);ctx.lineTo(sx+15,sy-50);ctx.lineTo(sx+28,sy-20);ctx.closePath();ctx.fill();
    ctx.fillStyle='#2b0c04';ctx.beginPath();ctx.arc(sx-12,sy-4,5,0,7);ctx.arc(sx+12,sy-4,5,0,7);ctx.fill();
    ctx.fillStyle='#ffd166';ctx.beginPath();ctx.arc(sx-13,sy-5.5,1.7,0,7);ctx.arc(sx+11,sy-5.5,1.7,0,7);ctx.fill();
    if(guardian.active){ctx.fillStyle='rgba(0,0,0,.5)';ctx.fillRect(sx-42,sy-72,84,9);
      ctx.fillStyle='#ff5f45';ctx.fillRect(sx-41,sy-71,82*guardian.hp/guardian.maxhp,7);
      ctx.fillStyle='#fff';ctx.font='11px sans-serif';ctx.textAlign='center';
      ctx.fillText('PYRAXIS · Guardian of Flames',sx,sy-78);ctx.textAlign='left';}
  }

  function drawGenerator(gen){
    const wx=gen.at.x, wy=gen.at.y, g=ghW(wx,wy);
    const sx=PX(wx,wy), syG=PYg(wx,wy)-g;
    shadow(sx,syG+2,20);
    const a=14, b2=a/2, hgt=46, hb=syG, ht=syG-hgt;
    ctx.fillStyle=gen.done?'#8fa3c0':'#4c5260';
    ctx.beginPath();ctx.moveTo(sx-a,ht);ctx.lineTo(sx,ht+b2);ctx.lineTo(sx,hb+b2);ctx.lineTo(sx-a,hb);ctx.closePath();ctx.fill();
    ctx.fillStyle=gen.done?'#c3d2e6':'#666e80';
    ctx.beginPath();ctx.moveTo(sx+a,ht);ctx.lineTo(sx,ht+b2);ctx.lineTo(sx,hb+b2);ctx.lineTo(sx+a,hb);ctx.closePath();ctx.fill();
    ctx.fillStyle=gen.done?'#e6f0fc':'#7c8494';
    ctx.beginPath();ctx.moveTo(sx,ht-b2);ctx.lineTo(sx+a,ht);ctx.lineTo(sx,ht+b2);ctx.lineTo(sx-a,ht);ctx.closePath();ctx.fill();
    const oy=ht-b2-10;
    const og=ctx.createRadialGradient(sx-2,oy-2,1,sx,oy,10);
    if(gen.done){og.addColorStop(0,'#d9ffe9');og.addColorStop(.6,'#3ddc84');og.addColorStop(1,'#1a7a4a');}
    else{og.addColorStop(0,'#8a93a5');og.addColorStop(1,'#3f4552');}
    ctx.fillStyle=og;ctx.beginPath();ctx.arc(sx,oy,9,0,7);ctx.fill();
    if(gen.done){ctx.strokeStyle='rgba(61,220,132,.55)';ctx.lineWidth=2;
      ctx.beginPath();ctx.arc(sx,oy,13+Math.sin(state.time*3)*2.5,0,7);ctx.stroke();
      const gl=ctx.createRadialGradient(sx,oy,4,sx,oy,34);
      gl.addColorStop(0,'rgba(61,220,132,.30)');gl.addColorStop(1,'rgba(61,220,132,0)');
      ctx.fillStyle=gl;ctx.beginPath();ctx.arc(sx,oy,34,0,7);ctx.fill();}
    ctx.fillStyle='#fff';ctx.font='11px sans-serif';ctx.textAlign='center';
    ctx.shadowColor='rgba(0,0,0,.8)';ctx.shadowBlur=3;
    ctx.fillText(gen.done?gen.name+' ✓':gen.name,sx,syG+18);
    if(!gen.done)ctx.fillText(costStr(gen.cost),sx,syG+31);
    ctx.shadowBlur=0;ctx.textAlign='left';
  }

  function drawCampfire(f){
    const g=ghW(f.x,f.y), sx=PX(f.x,f.y), sy=PYg(f.x,f.y)-g;
    ctx.save();ctx.globalCompositeOperation='lighter';
    const gl=ctx.createRadialGradient(sx,sy-6,3,sx,sy-6,52);
    gl.addColorStop(0,'rgba(255,160,60,.40)');gl.addColorStop(1,'rgba(255,120,30,0)');
    ctx.fillStyle=gl;ctx.beginPath();ctx.arc(sx,sy-6,52,0,7);ctx.fill();ctx.restore();
    shadow(sx,sy+1,10);
    ctx.fillStyle='#6d6d78';
    for(let i=0;i<6;i++){const a=i/6*Math.PI*2;
      ctx.beginPath();ctx.ellipse(sx+Math.cos(a)*10,sy+Math.sin(a)*5,3,2.2,0,0,7);ctx.fill();}
    ctx.strokeStyle='#7a5230';ctx.lineWidth=3.5;ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(sx-6,sy+2);ctx.lineTo(sx+6,sy-2);ctx.moveTo(sx-6,sy-2);ctx.lineTo(sx+6,sy+2);ctx.stroke();
    const fh=4+Math.sin(state.time*9+f.x)*2;
    const fg=ctx.createLinearGradient(sx,sy-16-fh,sx,sy);
    fg.addColorStop(0,'rgba(255,220,120,.95)');fg.addColorStop(.6,'#ff9c3a');fg.addColorStop(1,'#e8611f');
    ctx.fillStyle=fg;
    ctx.beginPath();ctx.moveTo(sx,sy-14-fh);ctx.quadraticCurveTo(sx+7,sy-6,sx+4.5,sy);ctx.lineTo(sx-4.5,sy);
    ctx.quadraticCurveTo(sx-7,sy-6,sx,sy-14-fh);ctx.fill();
    ctx.fillStyle='#ffe9a8';
    ctx.beginPath();ctx.moveTo(sx,sy-6-fh*.5);ctx.quadraticCurveTo(sx+3,sy-2,sx,sy);
    ctx.quadraticCurveTo(sx-3,sy-2,sx,sy-6-fh*.5);ctx.fill();
  }

  function drawProj(p){
    const g=ghW(p.x,p.y), sx=PX(p.x,p.y), sy=PYg(p.x,p.y)-g-12;
    shadow(sx,sy+12,5);
    const pg=ctx.createRadialGradient(sx-1,sy-1,1,sx,sy,8);
    pg.addColorStop(0,'#fff3b0');pg.addColorStop(.5,'#ffb14d');pg.addColorStop(1,'rgba(255,90,20,.15)');
    ctx.fillStyle=pg;ctx.beginPath();ctx.arc(sx,sy,8,0,7);ctx.fill();
  }

  // collect sprites (no world bounds — the world is endless)
  for(let ty=y0;ty<=y1;ty++)for(let tx=x0;tx<=x1;tx++){
    const d=decorAt(tx,ty);
    if(d!==DEC.NONE&&!harvested.has(dKey(tx,ty)))
      addSprite(tx+ty+1,((a,b,c)=>()=>drawDecor(a,b,c))(tx,ty,d));
  }
  for(const c of creatures)if(c.x>x0&&c.x<x1&&c.y>y0&&c.y<y1)
    addSprite(c.x+c.y,(cc=>()=>drawCreature(cc))(c));
  for(const gen of GENS)if(gen.at.x>x0&&gen.at.x<x1&&gen.at.y>y0&&gen.at.y<y1)
    addSprite(gen.at.x+gen.at.y,(gg=>()=>drawGenerator(gg))(gen));
  for(const f of campfires)if(f.x>x0&&f.x<x1&&f.y>y0&&f.y<y1)
    addSprite(f.x+f.y,(ff=>()=>drawCampfire(ff))(f));
  if(guardian.alive&&guardian.x>x0&&guardian.x<x1&&guardian.y>y0&&guardian.y<y1)
    addSprite(guardian.x+guardian.y,()=>drawGuardian());
  for(const p of projectiles)if(p.x>x0&&p.x<x1&&p.y>y0&&p.y<y1)
    addSprite(p.x+p.y,(pp=>()=>drawProj(pp))(p));
  for(const p of particles)if(p.x>x0&&p.x<x1&&p.y>y0&&p.y<y1)
    addSprite(p.x+p.y,(pp=>()=>{const sxp=PX(pp.x,pp.y),syp=PYg(pp.x,pp.y)-ghW(pp.x,pp.y)-pp.z;
      ctx.globalAlpha=Math.max(0,pp.life/pp.max);ctx.fillStyle=pp.col;
      ctx.beginPath();ctx.arc(sxp,syp,pp.r,0,7);ctx.fill();ctx.globalAlpha=1;})(p));
  addSprite(player.x+player.y,drawPlayer);

  // paint terrain + sprites in depth order
  for(let s=smin;s<=smax;s++){
    for(let tx=x0;tx<=x1;tx++){const ty=s-tx;if(ty<y0||ty>y1)continue;drawTile(tx,ty);}
    const arr=buckets[s-smin];
    if(arr){arr.sort((p,q)=>p.d-q.d);for(const it of arr)it.fn();}
  }

  // floating pickup/damage text
  if(floats.length){ctx.font='bold 12px sans-serif';ctx.textAlign='center';
    ctx.shadowColor='rgba(0,0,0,.7)';ctx.shadowBlur=3;
    for(const fl of floats){ctx.globalAlpha=clamp(fl.life/1.2,0,1);ctx.fillStyle=fl.col;
      ctx.fillText(fl.txt,PX(fl.x,fl.y),PYg(fl.x,fl.y)-ghW(fl.x,fl.y)-fl.z);}
    ctx.globalAlpha=1;ctx.shadowBlur=0;ctx.textAlign='left';}

  // compass to next objective
  {let tgt=null;
   const undone=GENS.filter(g2=>!g2.done);
   if(undone.length===1&&undone[0].cost.core&&!state.inv.core&&guardian.alive)tgt=guardian;
   else if(undone.length)tgt=undone.reduce((a2,g2)=>dist(player,g2.at)<dist(player,a2.at)?g2:a2,undone[0]).at;
   if(tgt&&dist(player,tgt)>6){
     const dx=tgt.x-player.x,dy=tgt.y-player.y;
     const a=Math.atan2((dx+dy)*TH2,(dx-dy)*TW2);
     const sx=vw/2+Math.cos(a)*56, sy=vh/2-14+Math.sin(a)*34;
     ctx.save();ctx.translate(sx,sy);ctx.rotate(a);
     ctx.fillStyle='rgba(255,255,255,.9)';
     ctx.beginPath();ctx.moveTo(10,0);ctx.lineTo(-6,-7);ctx.lineTo(-3,0);ctx.lineTo(-6,7);ctx.closePath();ctx.fill();
     ctx.restore();}}

  // night darkness with light holes (offscreen so holes don't erase the scene)
  const nightAmt=isNight()?Math.min(1,(state.clock-NIGHT_START)/8,Math.max(0,(DAY-state.clock)/8)):0;
  if(nightAmt>0){
    if(lightCv.width!==vw||lightCv.height!==vh){lightCv.width=vw;lightCv.height=vh;}
    lctx.setTransform(1,0,0,1,0,0);
    lctx.globalCompositeOperation='source-over';
    lctx.clearRect(0,0,vw,vh);
    lctx.fillStyle=`rgba(7,9,32,${.6*nightAmt})`;
    lctx.fillRect(0,0,vw,vh);
    lctx.globalCompositeOperation='destination-out';
    const hole=(hx,hy,r)=>{const g2=lctx.createRadialGradient(hx,hy,r*.25,hx,hy,r);
      g2.addColorStop(0,'rgba(0,0,0,.92)');g2.addColorStop(1,'rgba(0,0,0,0)');
      lctx.fillStyle=g2;lctx.beginPath();lctx.arc(hx,hy,r,0,7);lctx.fill();};
    hole(vw/2,vh/2-10,170);
    for(const f of campfires)hole(PX(f.x,f.y),PYg(f.x,f.y)-ghW(f.x,f.y)-8,190);
    for(const g2 of GENS)if(g2.done)hole(PX(g2.at.x,g2.at.y),PYg(g2.at.x,g2.at.y)-ghW(g2.at.x,g2.at.y)-58,130);
    lctx.globalCompositeOperation='source-over';
    ctx.drawImage(lightCv,0,0);}

  // ---------------- HUD ----------------
  ctx.textAlign='left';
  const bar=(x,y,w,v,max,col,label)=>{ctx.fillStyle='rgba(0,0,0,.45)';ctx.fillRect(x,y,w,13);
    ctx.fillStyle=col;ctx.fillRect(x+1,y+1,(w-2)*clamp(v/max,0,1),11);
    ctx.fillStyle='#fff';ctx.font='10px sans-serif';ctx.fillText(label,x+4,y+10);};
  bar(12,12,150,player.hp,player.maxhp,'#e0554d','HP '+Math.ceil(player.hp));
  bar(12,29,150,player.hunger,100,'#e8a13a','FOOD '+Math.ceil(player.hunger));
  bar(12,46,150,state.genesis,100,'#3ddc84','GENESIS INDEX '+state.genesis+'%');
  ctx.font='13px sans-serif';ctx.fillStyle='#fff';
  ctx.shadowColor='rgba(0,0,0,.8)';ctx.shadowBlur=3;
  const inv2=state.inv;
  ctx.fillText(`🪵${inv2.wood}  🪨${inv2.stone}  💎${inv2.crystal}  ✨${inv2.spore}  🍓${inv2.berry}`+(inv2.core?'  🔮1':''),12,76);
  const pt=party();
  ctx.fillText('Party: '+(pt.length?pt.map(c=>c.sp.el+c.sp.name).join('  '):'— befriend pets with 🍓'),12,96);
  ctx.textAlign='right';
  ctx.fillText(isNight()?'🌙 Night':'☀️ Day',vw-14,vh-14);
  ctx.shadowBlur=0;
  // minimap (dynamic, follows the player)
  if(state.time>mmNext){mmNext=state.time+3;refreshMinimap();}
  const mx2=vw-MMS-12,my2=12;
  ctx.globalAlpha=.9;ctx.drawImage(mmCv,mx2,my2);ctx.globalAlpha=1;
  ctx.strokeStyle='rgba(255,255,255,.6)';ctx.strokeRect(mx2-.5,my2-.5,MMS+1,MMS+1);
  const mmDot=(wx,wy,col)=>{const px=clamp(mx2+(wx-(Math.floor(player.x)-MMS))/2,mx2+1,mx2+MMS-2);
    const py=clamp(my2+(wy-(Math.floor(player.y)-MMS))/2,my2+1,my2+MMS-2);
    ctx.fillStyle=col;ctx.fillRect(px-2,py-2,4,4);};
  for(const g2 of GENS)mmDot(g2.at.x,g2.at.y,g2.done?'#3ddc84':'#ff5f45');
  if(guardian.alive)mmDot(guardian.x,guardian.y,'#ffb14d');
  ctx.fillStyle='#fff';ctx.fillRect(mx2+MMS/2-1.5,my2+MMS/2-1.5,3,3);
  ctx.font='11px sans-serif';ctx.fillStyle='rgba(255,255,255,.85)';
  ctx.textAlign='right';
  ctx.fillText(BNAME[bAt(Math.floor(player.x),Math.floor(player.y))],mx2+MMS,my2+MMS+14);
  ctx.textAlign='left';
}
