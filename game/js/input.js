// Project Genesis — input: keyboard, touch joystick, action buttons
'use strict';

const keys={};
addEventListener('keydown',e=>{keys[e.code]=true;
  if(running){if(e.code==='Space')doAttack();if(e.code==='KeyE')doUse();
    if(e.code==='KeyQ')doEat();if(e.code==='KeyB')doBuild();}
  if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();});
addEventListener('keyup',e=>keys[e.code]=false);
addEventListener('contextmenu',e=>e.preventDefault());

const joy={id:null,ox:0,oy:0,dx:0,dy:0};
const cv=document.getElementById('game');
cv.addEventListener('pointerdown',e=>{if(e.clientX<innerWidth*.55&&joy.id===null){
  joy.id=e.pointerId;joy.ox=e.clientX;joy.oy=e.clientY;joy.dx=0;joy.dy=0;cv.setPointerCapture(e.pointerId);}});
cv.addEventListener('pointermove',e=>{if(e.pointerId===joy.id){
  let dx=e.clientX-joy.ox,dy=e.clientY-joy.oy;const m=Math.hypot(dx,dy);
  if(m>52){dx*=52/m;dy*=52/m;}joy.dx=dx/52;joy.dy=dy/52;}});
function joyEnd(e){if(e.pointerId===joy.id){joy.id=null;joy.dx=0;joy.dy=0;}}
cv.addEventListener('pointerup',joyEnd);cv.addEventListener('pointercancel',joyEnd);

function bindBtn(id,fn){const el=document.getElementById(id);
  el.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(running)fn();});}
bindBtn('bAtk',()=>doAttack());bindBtn('bUse',()=>doUse());
bindBtn('bEat',()=>doEat());bindBtn('bBld',()=>doBuild());
