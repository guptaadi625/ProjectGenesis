// Project Genesis — pet registry + procedural fallback renderer
// Every pet lives in its own file under js/pets/ and registers itself here
// via definePet(). Until PNG art exists for a pet (see sprites.js), it is
// drawn procedurally from its body type, palette, and feature flags.
'use strict';

const PETS={};            // slug -> definition
function definePet(def){
  def.flags=def.flags||[];
  def.size=def.size||1;
  PETS[def.slug]=def;
}
const petBySlug=s=>PETS[s];

// ---------- tiny draw helpers (shared with custom sprites) ----------
function E(x,y,rx,ry,f){ctx.fillStyle=f;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,7);ctx.fill();}
function RG(x,y,r,stops){const g=ctx.createRadialGradient(x-r*.4,y-r*.5,r*.15,x,y,r);
  for(const[o,c]of stops)g.addColorStop(o,c);return g;}
function LG(x0,y0,x1,y1,stops){const g=ctx.createLinearGradient(x0,y0,x1,y1);
  for(const[o,c]of stops)g.addColorStop(o,c);return g;}
function EYES(x,y,r,sep){ctx.fillStyle='#20222e';
  ctx.beginPath();ctx.ellipse(x-sep,y,r,r*1.25,0,0,7);ctx.ellipse(x+sep,y,r,r*1.25,0,0,7);ctx.fill();
  ctx.fillStyle='#fff';
  ctx.beginPath();ctx.arc(x-sep-r*.3,y-r*.4,r*.32,0,7);ctx.arc(x+sep-r*.3,y-r*.4,r*.32,0,7);ctx.fill();}
function GLOWEYES(x,y,sep,col){const one=dx=>{const g=ctx.createRadialGradient(dx,y,.3,dx,y,2.4);
  g.addColorStop(0,'#fff');g.addColorStop(.55,col);g.addColorStop(1,'rgba(0,0,0,0)');
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(dx,y,2.4,0,7);ctx.fill();};one(x-sep);one(x+sep);}

// ---------- parametric body builder ----------
// Draws a distinct little creature from def.body + def.cols + def.flags.
// Origin = feet, facing RIGHT (renderer mirrors for left).
function paramDraw(c,t,def){
  const [c1,c2,c3]=def.cols, F=def.flags, has=f=>F.includes(f);
  const S=def.size;
  ctx.save();ctx.scale(S,S);
  let head={x:0,y:-15,r:5.5}; // set per body below

  // --- PRE features (behind the body) ---
  if(has('tailPuff'))E(-9,-9,3.5,3.5,c2);
  if(has('tailFlame')){const fl=Math.sin(t*7+c.ph);
    ctx.strokeStyle=c3;ctx.lineWidth=3;ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(-7,-7);ctx.quadraticCurveTo(-12,-9,-13,-14);ctx.stroke();
    const fg=ctx.createRadialGradient(-13,-17,.5,-13,-16,6+fl);
    fg.addColorStop(0,'#fff3b0');fg.addColorStop(.5,'#ffb14d');fg.addColorStop(1,'rgba(255,100,20,0)');
    ctx.fillStyle=fg;ctx.beginPath();ctx.moveTo(-13,-22-fl);ctx.quadraticCurveTo(-10,-17,-13,-13);
    ctx.quadraticCurveTo(-16,-17,-13,-22-fl);ctx.fill();}
  if(has('tailBolt')){ctx.fillStyle='#ffd94f';
    ctx.beginPath();ctx.moveTo(-8,-8);ctx.lineTo(-12,-10);ctx.lineTo(-10.5,-7.5);
    ctx.lineTo(-14,-9);ctx.lineTo(-11,-5.5);ctx.lineTo(-9,-6.5);ctx.closePath();ctx.fill();}
  if(has('wings')){const fl=Math.sin(t*7+c.ph)*.35;
    ctx.fillStyle=c2;
    ctx.save();ctx.translate(-3,-13);ctx.rotate(-.6+fl);ctx.beginPath();ctx.ellipse(-5,0,7,3,0,0,7);ctx.fill();ctx.restore();}
  if(has('spikesBack')){ctx.fillStyle=c3;
    for(let i=0;i<6;i++){const a=Math.PI+((i+.5)/6)*Math.PI;
      const bx=Math.cos(a)*7.5, by=-10+Math.sin(a)*7.5;
      const ex=Math.cos(a)*11.5, ey=-10+Math.sin(a)*11.5;
      const qx=Math.cos(a+.4)*7, qy=-10+Math.sin(a+.4)*7;
      ctx.beginPath();ctx.moveTo(bx,by);ctx.lineTo(ex,ey);ctx.lineTo(qx,qy);ctx.closePath();ctx.fill();}}

  // --- body ---
  const grad=(x,y,r)=>RG(x,y,r,[[0,c2],[.55,c1],[1,shade(c1,.55)]]);
  const outline=()=>{ctx.strokeStyle='rgba(20,22,40,.4)';ctx.lineWidth=1.3;ctx.stroke();};
  switch(def.body){
    case 'blob':
      E(-4,-1.5,3,2,shade(c1,.8));E(4,-1.5,3,2,shade(c1,.8));
      ctx.fillStyle=grad(0,-11,11);
      ctx.beginPath();ctx.moveTo(0,-21);
      ctx.quadraticCurveTo(9,-18,8.5,-9);ctx.quadraticCurveTo(8,-2,0,-2);
      ctx.quadraticCurveTo(-8,-2,-8.5,-9);ctx.quadraticCurveTo(-9,-18,0,-21);ctx.fill();outline();
      E(0,-7,4.6,5,shade(c2,1.05));
      head={x:0,y:-14,r:5.5};break;
    case 'quad':
      E(-5,-6,4.5,4,shade(c1,.9));
      E(-5.5,-1.5,3,1.8,shade(c1,.75));E(4.5,-1.5,3,1.8,shade(c1,.75));
      ctx.fillStyle=grad(0,-8,10);
      ctx.beginPath();ctx.ellipse(0,-8,8.5,6.6,0,0,7);ctx.fill();outline();
      ctx.fillStyle=grad(4.5,-16,8);
      ctx.beginPath();ctx.arc(4.5,-16,6.4,0,7);ctx.fill();outline();
      E(6.8,-13.2,3.2,2.4,c2);E(7.4,-14.6,1.1,.9,shade(c1,.4));
      head={x:4.5,y:-17,r:5};break;
    case 'biped':
      E(-3.8,-1.4,3,2,shade(c1,.75));E(3.8,-1.4,3,2,shade(c1,.75));
      ctx.fillStyle=grad(0,-11,11);
      ctx.beginPath();ctx.ellipse(0,-11,7.6,9.4,0,0,7);ctx.fill();outline();
      E(0,-7.5,4.4,3.8,c2);
      E(-7.6,-10,2,3,shade(c1,.85));E(7.6,-10,2,3,shade(c1,.85));
      head={x:0,y:-16,r:5.5};break;
    case 'bird':
      ctx.strokeStyle=shade(c1,.5);ctx.lineWidth=1.6;
      ctx.beginPath();ctx.moveTo(-2.5,-3);ctx.lineTo(-2.5,0);ctx.moveTo(2.5,-3);ctx.lineTo(2.5,0);ctx.stroke();
      ctx.fillStyle=c3; // tail feathers
      ctx.beginPath();ctx.moveTo(-6,-10);ctx.lineTo(-13,-14);ctx.lineTo(-12,-8);ctx.closePath();ctx.fill();
      ctx.fillStyle=grad(0,-10,9);
      ctx.beginPath();ctx.ellipse(0,-10,7,8.4,0,0,7);ctx.fill();outline();
      E(-1,-8.5,4.4,3.6,c2); // breast
      ctx.save();ctx.translate(-1,-10);ctx.rotate(.25+Math.sin(t*7+c.ph)*.12);
      E(0,0,5.5,2.8,shade(c1,.8));ctx.restore(); // folded wing
      ctx.fillStyle=c3; // beak
      ctx.beginPath();ctx.moveTo(5.5,-14);ctx.lineTo(10,-12.6);ctx.lineTo(5.5,-11.4);ctx.closePath();ctx.fill();
      head={x:1.5,y:-14.5,r:4.6};break;
    case 'serpent':
      ctx.fillStyle=grad(0,-10,12);
      ctx.beginPath();
      ctx.arc(-8,-5,4.8,0,7);ctx.arc(-2,-8,5.4,0,7);ctx.arc(4,-12,5.8,0,7);ctx.arc(9,-16,5.8,0,7);
      ctx.fill();
      E(-1,-6.5,3.4,2.6,c2);
      head={x:9,y:-17,r:5.2};break;
    case 'golem':
      E(-4,-1.5,3,2.2,shade(c1,.7));E(4,-1.5,3,2.2,shade(c1,.7));
      ctx.fillStyle=grad(0,-11,12);
      ctx.beginPath();
      ctx.moveTo(0,-21);ctx.lineTo(7.5,-17.5);ctx.lineTo(9.5,-8);ctx.lineTo(5,-2);
      ctx.lineTo(-5,-2);ctx.lineTo(-9.5,-8);ctx.lineTo(-7.5,-17.5);ctx.closePath();ctx.fill();outline();
      ctx.strokeStyle='rgba(20,22,40,.3)';ctx.lineWidth=1;
      ctx.beginPath();ctx.moveTo(-5.5,-6);ctx.lineTo(-3,-9);ctx.moveTo(4.5,-5);ctx.lineTo(6.5,-9);ctx.stroke();
      head={x:0,y:-14,r:5};break;
    case 'bug':
      ctx.strokeStyle=shade(c1,.55);ctx.lineWidth=1.4;
      for(const lx of[-5,-1,3]){ctx.beginPath();ctx.moveTo(lx,-6);ctx.lineTo(lx-1.5,0);ctx.stroke();
        ctx.beginPath();ctx.moveTo(lx+1,-6);ctx.lineTo(lx+2.5,0);ctx.stroke();}
      ctx.fillStyle=grad(-3,-8,8);
      ctx.beginPath();ctx.ellipse(-3.5,-8,6,4.8,0,0,7);ctx.fill();outline();
      ctx.fillStyle=grad(3,-10,6);
      ctx.beginPath();ctx.ellipse(3.5,-9.5,4.6,4,0,0,7);ctx.fill();outline();
      ctx.fillStyle=grad(8,-11,5);
      ctx.beginPath();ctx.arc(8,-11,3.8,0,7);ctx.fill();
      ctx.strokeStyle=shade(c1,.55);ctx.lineWidth=1;
      ctx.beginPath();ctx.moveTo(9,-14);ctx.quadraticCurveTo(11,-17,10,-18.5);
      ctx.moveTo(7,-14.5);ctx.quadraticCurveTo(7.5,-18,6,-19);ctx.stroke();
      head={x:8,y:-11,r:3.4};break;
    case 'fish':
      ctx.fillStyle=c3; // tail fin
      ctx.beginPath();ctx.moveTo(-8,-12);ctx.lineTo(-14,-17);ctx.lineTo(-14,-7);ctx.closePath();ctx.fill();
      ctx.fillStyle=grad(0,-12,10);
      ctx.beginPath();ctx.ellipse(0,-12,9,6.2,0,0,7);ctx.fill();outline();
      E(-1,-10.5,4.5,2.8,c2);
      ctx.save();ctx.translate(0,-12);ctx.rotate(.5+Math.sin(t*6+c.ph)*.2);
      E(0,3,3.5,1.8,c3);ctx.restore(); // side fin
      head={x:4.5,y:-13,r:3.8};break;
    case 'ghost':{
      const wv=Math.sin(t*3+c.ph)*1.5;
      ctx.fillStyle=grad(0,-14,13);
      ctx.beginPath();ctx.moveTo(0,-23);
      ctx.quadraticCurveTo(9.5,-21,9.5,-11);
      ctx.quadraticCurveTo(10,-6,7.5,-2+wv*.4);
      ctx.quadraticCurveTo(5,-6,3,-2-wv*.5);
      ctx.quadraticCurveTo(1,-6,-1,-2+wv*.5);
      ctx.quadraticCurveTo(-3,-6,-5,-2-wv*.4);
      ctx.quadraticCurveTo(-8,-6,-9.5,-11);
      ctx.quadraticCurveTo(-9.5,-21,0,-23);ctx.fill();
      head={x:0,y:-16,r:6};break;}
    case 'slug':
      ctx.fillStyle=grad(0,-6,10);
      ctx.beginPath();ctx.moveTo(-9,-1);ctx.quadraticCurveTo(-9,-11,0,-11);
      ctx.quadraticCurveTo(8,-11,9.5,-1);ctx.closePath();ctx.fill();outline();
      ctx.strokeStyle=shade(c1,.7);ctx.lineWidth=1.4;
      ctx.beginPath();ctx.moveTo(4,-10);ctx.lineTo(5.5,-16);ctx.moveTo(7,-9);ctx.lineTo(9,-14.5);ctx.stroke();
      E(5.5,-16.5,1.5,1.5,c2);E(9,-15,1.5,1.5,c2);
      ctx.fillStyle='#20222e';
      ctx.beginPath();ctx.arc(5.8,-16.5,.7,0,7);ctx.arc(9.3,-15,.7,0,7);ctx.fill();
      head={x:7,y:-99,r:0};break; // face already on stalks
    case 'turtle':
      E(-5,-1.4,2.6,1.7,shade(c1,.8));E(4,-1.4,2.6,1.7,shade(c1,.8));
      ctx.fillStyle=RG(0,-10,10,[[0,shade(c3,1.25)],[.6,c3],[1,shade(c3,.55)]]);
      ctx.beginPath();ctx.ellipse(0,-9,9,6.8,0,0,7);ctx.fill();outline();
      ctx.strokeStyle='rgba(20,22,40,.25)';ctx.lineWidth=1;
      ctx.beginPath();ctx.moveTo(-4,-13);ctx.lineTo(-2,-8);ctx.moveTo(3,-14);ctx.lineTo(4,-8);ctx.stroke();
      ctx.fillStyle=grad(8,-8,5);
      ctx.beginPath();ctx.arc(8.5,-8,3.8,0,7);ctx.fill();
      head={x:8.5,y:-8.5,r:3.4};break;
  }

  // --- POST features (on/above the head) ---
  if(has('earLong')){ctx.fillStyle=c1;
    ctx.beginPath();ctx.ellipse(head.x-2.5,head.y-head.r-4,2,5.5,-.15,0,7);ctx.fill();
    ctx.beginPath();ctx.ellipse(head.x+2.5,head.y-head.r-4,2,5.5,.15,0,7);ctx.fill();
    ctx.fillStyle=c2;
    ctx.beginPath();ctx.ellipse(head.x-2.5,head.y-head.r-3.6,.9,3.6,-.15,0,7);ctx.fill();
    ctx.beginPath();ctx.ellipse(head.x+2.5,head.y-head.r-3.6,.9,3.6,.15,0,7);ctx.fill();}
  if(has('earRound')){E(head.x-head.r*.75,head.y-head.r,2.2,2.2,c1);
    E(head.x+head.r*.75,head.y-head.r,2.2,2.2,c1);}
  if(has('earFin')){ctx.fillStyle=c3;
    ctx.beginPath();ctx.moveTo(head.x,head.y-head.r*.7);
    ctx.lineTo(head.x+3,head.y-head.r-4.5);ctx.lineTo(head.x-3,head.y-head.r-4.5);ctx.closePath();ctx.fill();}
  if(has('hornS')){ctx.fillStyle=c3;
    for(const s of[-1,1]){ctx.beginPath();ctx.moveTo(head.x+s*3.5,head.y-head.r+1);
      ctx.lineTo(head.x+s*4.5,head.y-head.r-4);ctx.lineTo(head.x+s*1.5,head.y-head.r+.5);ctx.closePath();ctx.fill();}}
  if(has('hornCurved')){ctx.strokeStyle=c3;ctx.lineWidth=2.6;ctx.lineCap='round';
    for(const s of[-1,1]){ctx.beginPath();ctx.moveTo(head.x+s*2.5,head.y-head.r+1);
      ctx.quadraticCurveTo(head.x+s*7,head.y-head.r-3,head.x+s*5.5,head.y-head.r-7.5);ctx.stroke();}}
  if(has('antlers')){ctx.strokeStyle=c3;ctx.lineWidth=1.8;ctx.lineCap='round';
    for(const s of[-1,1]){ctx.beginPath();
      ctx.moveTo(head.x+s*2.5,head.y-head.r+1);ctx.lineTo(head.x+s*4.5,head.y-head.r-6);
      ctx.moveTo(head.x+s*3.4,head.y-head.r-2.8);ctx.lineTo(head.x+s*6.5,head.y-head.r-4.5);
      ctx.moveTo(head.x+s*4.5,head.y-head.r-6);ctx.lineTo(head.x+s*3.6,head.y-head.r-9);ctx.stroke();}}
  if(has('leafTop')){const sw=Math.sin(t*2+c.ph)*1.5;
    ctx.strokeStyle='#3f7d38';ctx.lineWidth=1.8;
    ctx.beginPath();ctx.moveTo(head.x,head.y-head.r);ctx.quadraticCurveTo(head.x+1,head.y-head.r-4,head.x+sw*.5,head.y-head.r-6);ctx.stroke();
    ctx.fillStyle=LG(head.x-6,head.y-head.r-12,head.x+6,head.y-head.r-5,[[0,'#8fdf6f'],[1,'#4e9440']]);
    ctx.beginPath();ctx.moveTo(head.x+sw*.5,head.y-head.r-6);
    ctx.quadraticCurveTo(head.x+7+sw*.5,head.y-head.r-10,head.x+1+sw*.5,head.y-head.r-15);
    ctx.quadraticCurveTo(head.x-5+sw*.5,head.y-head.r-10,head.x+sw*.5,head.y-head.r-6);ctx.fill();}
  if(has('crest')){ctx.fillStyle=c3;
    ctx.beginPath();ctx.moveTo(head.x-3,head.y-head.r+1);
    ctx.quadraticCurveTo(head.x,head.y-head.r-6,head.x+4,head.y-head.r+1);ctx.closePath();ctx.fill();}
  if(has('crown')){ctx.fillStyle='#ffd166';
    ctx.beginPath();ctx.moveTo(head.x-4,head.y-head.r);
    ctx.lineTo(head.x-3,head.y-head.r-4);ctx.lineTo(head.x-1.5,head.y-head.r-1.5);
    ctx.lineTo(head.x,head.y-head.r-4.5);ctx.lineTo(head.x+1.5,head.y-head.r-1.5);
    ctx.lineTo(head.x+3,head.y-head.r-4);ctx.lineTo(head.x+4,head.y-head.r);ctx.closePath();ctx.fill();}
  if(has('mask')){E(head.x,head.y-1,head.r*.95,head.r*.55,c2);}
  if(has('shell')&&def.body!=='turtle'){ctx.fillStyle=RG(-2,-13,8,[[0,shade(c3,1.2)],[1,shade(c3,.6)]]);
    ctx.beginPath();ctx.ellipse(-2,-11.5,6.5,4.5,-.25,Math.PI,Math.PI*2);ctx.fill();}
  if(has('bubble')){const bb=Math.sin(t*3+c.ph)*.6;
    const bub=ctx.createRadialGradient(-1,-4+bb,.5,0,-3.5+bb,4);
    bub.addColorStop(0,'rgba(230,250,255,.95)');bub.addColorStop(.6,'rgba(140,210,245,.6)');bub.addColorStop(1,'rgba(90,170,220,.35)');
    ctx.fillStyle=bub;ctx.beginPath();ctx.arc(0,-3.5+bb,4,0,7);ctx.fill();}

  // --- face ---
  if(def.body!=='slug'){
    if(has('glowEyes'))GLOWEYES(head.x,head.y,head.r*.5,c3);
    else EYES(head.x,head.y,Math.max(1.4,head.r*.3),head.r*.55);
    if(has('whiskers')){ctx.strokeStyle='rgba(30,40,60,.5)';ctx.lineWidth=.9;
      ctx.beginPath();
      ctx.moveTo(head.x+2,head.y+2);ctx.lineTo(head.x+7,head.y+1);
      ctx.moveTo(head.x-2,head.y+2);ctx.lineTo(head.x-7,head.y+1);ctx.stroke();}
  }
  ctx.restore();
}

function shade(hex,f){const n=parseInt(hex.slice(1),16);
  const r=clamp(Math.round((n>>16&255)*f),0,255),g=clamp(Math.round((n>>8&255)*f),0,255),b=clamp(Math.round((n&255)*f),0,255);
  return `rgb(${r},${g},${b})`;}
