// Project Genesis — hand-crafted vector sprites for signature pets.
// A pet file opts in with `custom:'<key>'`; everything else uses paramDraw.
'use strict';

const customSprites={
leafling(c,t){
  ctx.strokeStyle='#3f7d38';ctx.lineWidth=2;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(6,-8);ctx.quadraticCurveTo(11,-10,12,-15);ctx.stroke();
  E(12.5,-16,3,2,'#67b552');
  E(-4,-1.5,3,2,'#4e9440');E(4,-1.5,3,2,'#4e9440');
  ctx.fillStyle=RG(0,-11,11,[[0,'#a8e08a'],[.6,'#74c25c'],[1,'#3f7d38']]);
  ctx.beginPath();ctx.moveTo(0,-22);
  ctx.quadraticCurveTo(9.5,-19,9,-9);ctx.quadraticCurveTo(8.5,-2,0,-2);
  ctx.quadraticCurveTo(-8.5,-2,-9,-9);ctx.quadraticCurveTo(-9.5,-19,0,-22);ctx.fill();
  ctx.strokeStyle='rgba(25,60,25,.4)';ctx.lineWidth=1.3;ctx.stroke();
  E(0,-7.5,5,5.5,'rgba(220,245,190,.75)');
  const sw=Math.sin(t*2+c.ph)*2;
  ctx.strokeStyle='#3f7d38';ctx.lineWidth=2;
  ctx.beginPath();ctx.moveTo(0,-21);ctx.quadraticCurveTo(1+sw*.3,-26,sw,-28);ctx.stroke();
  ctx.fillStyle=LG(sw-8,-34,sw+8,-26,[[0,'#8fdf6f'],[1,'#4e9440']]);
  ctx.beginPath();ctx.moveTo(sw,-28);
  ctx.quadraticCurveTo(sw+9,-33,sw+1,-40);ctx.quadraticCurveTo(sw-7,-34,sw,-28);ctx.fill();
  EYES(0,-14,2.1,3.6);
  ctx.strokeStyle='#2e5c2a';ctx.lineWidth=1.2;
  ctx.beginPath();ctx.arc(0,-10.5,2.2,.3,Math.PI-.3);ctx.stroke();
},
sunlop(c,t){
  const tw=Math.sin(t*3+c.ph)*.12;
  E(-8,-9,3.5,3.5,'#fff3d6');
  E(-4,-1.5,4.5,2.2,'#e8c56a');E(4.5,-1.5,4.5,2.2,'#e8c56a');
  ctx.fillStyle=RG(0,-10,10,[[0,'#fff6dd'],[.55,'#f6d98c'],[1,'#c9a04e']]);
  ctx.beginPath();ctx.ellipse(0,-9.5,8,8.5,0,0,7);ctx.fill();
  ctx.strokeStyle='rgba(120,85,30,.35)';ctx.lineWidth=1.3;ctx.stroke();
  const ear=(dx,rot)=>{ctx.save();ctx.translate(dx,-25);ctx.rotate(rot+tw*(dx>0?1:-1));
    ctx.fillStyle=LG(0,-14,0,0,[[0,'#ffe9ae'],[1,'#e2bd66']]);
    ctx.beginPath();ctx.ellipse(0,-7,2.8,8,0,0,7);ctx.fill();
    ctx.fillStyle='#ff9e5e';ctx.beginPath();ctx.ellipse(0,-6.5,1.3,5.5,0,0,7);ctx.fill();
    ctx.restore();};
  ear(-3.5,-.28);ear(3.5,.28);
  ctx.fillStyle=RG(0,-21,8,[[0,'#fff8e6'],[.6,'#f8dfa0'],[1,'#cfa855']]);
  ctx.beginPath();ctx.arc(0,-20,7,0,7);ctx.fill();
  ctx.strokeStyle='rgba(120,85,30,.35)';ctx.stroke();
  ctx.fillStyle='#ffb937';ctx.beginPath();ctx.arc(0,-24.5,1.8,0,7);ctx.fill();
  ctx.strokeStyle='#ffb937';ctx.lineWidth=1;
  for(let i=0;i<4;i++){const a=i*Math.PI/2+Math.PI/4;
    ctx.beginPath();ctx.moveTo(Math.cos(a)*2.6,-24.5+Math.sin(a)*2.6);
    ctx.lineTo(Math.cos(a)*4.2,-24.5+Math.sin(a)*4.2);ctx.stroke();}
  EYES(0,-20,1.9,3.4);
  E(-5,-17.5,1.5,1,'rgba(255,140,90,.5)');E(5,-17.5,1.5,1,'rgba(255,140,90,.5)');
  E(0,-17.2,1,.8,'#c97a4a');
},
glowpole(c,t){
  const pu=2.6+Math.sin(t*4+c.ph)*.7, gsw=Math.sin(t*3+c.ph)*.3;
  ctx.strokeStyle='#3fae9e';ctx.lineWidth=3;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(6,-6);ctx.quadraticCurveTo(14,-6,16,-12);ctx.stroke();
  const bg=ctx.createRadialGradient(17,-14,.5,17,-14,pu+4);
  bg.addColorStop(0,'#fdffc9');bg.addColorStop(.5,'#8ef2d9');bg.addColorStop(1,'rgba(90,240,215,0)');
  ctx.fillStyle=bg;ctx.beginPath();ctx.arc(17,-14,pu+4,0,7);ctx.fill();
  ctx.fillStyle='#e9fff2';ctx.beginPath();ctx.arc(17,-14,pu*.55,0,7);ctx.fill();
  const frond=(dx,dy,rot)=>{ctx.save();ctx.translate(dx,dy);ctx.rotate(rot+gsw*(dx>0?1:-1));
    ctx.fillStyle='#ff8f9e';ctx.beginPath();ctx.ellipse(0,0,4.5,1.7,0,0,7);ctx.fill();ctx.restore();};
  frond(-9,-17,-.5);frond(-10,-13,-.15);frond(-9,-9,.25);
  frond(9,-17,.5);frond(10,-13,.15);frond(9,-9,-.25);
  ctx.fillStyle=RG(0,-12,12,[[0,'#b8f4e6'],[.55,'#59c9c0'],[1,'#2a8a86']]);
  ctx.beginPath();ctx.ellipse(0,-12,10,9.5,0,0,7);ctx.fill();
  ctx.strokeStyle='rgba(20,80,80,.4)';ctx.lineWidth=1.3;ctx.stroke();
  E(0,-7,6,4,'rgba(230,255,248,.65)');
  EYES(0,-14,2.2,5);
  ctx.strokeStyle='#1d6663';ctx.lineWidth=1.4;
  ctx.beginPath();ctx.arc(0,-11,3.4,.25,Math.PI-.25);ctx.stroke();
},
flurrite(c,t){
  E(-4,-22,2,2.4,'#dcecf7');E(4,-22,2,2.4,'#dcecf7');
  ctx.fillStyle=RG(0,-11,12,[[0,'#ffffff'],[.65,'#eef7fd'],[1,'#b5d3e8']]);
  ctx.beginPath();
  ctx.arc(0,-11,9,0,7);
  ctx.arc(-7,-8,5,0,7);ctx.arc(7,-8,5,0,7);
  ctx.arc(-5,-16,5,0,7);ctx.arc(5,-16,5,0,7);ctx.arc(0,-19,5,0,7);
  ctx.fill();
  ctx.fillStyle='#bfe6f7';
  const wh=(dx,dy,ln)=>{ctx.beginPath();ctx.moveTo(dx,dy);ctx.lineTo(dx+(dx>0?ln:-ln),dy+1.5);
    ctx.lineTo(dx,dy+2.6);ctx.closePath();ctx.fill();};
  wh(7,-11,6);wh(7,-8.5,5);wh(-7,-11,6);wh(-7,-8.5,5);
  ctx.strokeStyle='#8fd0ee';ctx.lineWidth=1;
  for(let i=0;i<3;i++){const a=i*Math.PI/3;
    ctx.beginPath();ctx.moveTo(-Math.cos(a)*2.6,-18-Math.sin(a)*2.4);
    ctx.lineTo(Math.cos(a)*2.6,-18+Math.sin(a)*2.4);ctx.stroke();}
  EYES(0,-12,1.9,3.4);
  E(0,-9.4,1.2,.9,'#e88aa0');
  E(-3.5,-1,2.6,1.6,'#cfe3f2');E(3.5,-1,2.6,1.6,'#cfe3f2');
},
shardling(c,t){
  E(-4,-1.5,3,2.2,'#6f6a80');E(4,-1.5,3,2.2,'#6f6a80');
  const shard=(x,y,w,h,rot)=>{ctx.save();ctx.translate(x,y);ctx.rotate(rot);
    ctx.fillStyle=LG(0,-h,0,0,[[0,'#e9dcff'],[1,'#8f6ad8']]);
    ctx.beginPath();ctx.moveTo(0,-h);ctx.lineTo(w,0);ctx.lineTo(-w,0);ctx.closePath();ctx.fill();
    ctx.restore();};
  shard(-5,-19,3,9,-.5);shard(5,-19,3,7,.5);shard(0,-21,3.5,11,0);
  ctx.fillStyle=RG(0,-11,12,[[0,'#cfc9de'],[.55,'#9c92b8'],[1,'#5d5474']]);
  ctx.beginPath();
  ctx.moveTo(0,-22);ctx.lineTo(8,-18);ctx.lineTo(10,-8);ctx.lineTo(5,-2);
  ctx.lineTo(-5,-2);ctx.lineTo(-10,-8);ctx.lineTo(-8,-18);ctx.closePath();ctx.fill();
  ctx.strokeStyle='rgba(40,35,60,.45)';ctx.lineWidth=1.3;ctx.stroke();
  ctx.strokeStyle='rgba(40,35,60,.35)';ctx.lineWidth=1;
  ctx.beginPath();ctx.moveTo(-6,-6);ctx.lineTo(-3,-9);ctx.moveTo(5,-5);ctx.lineTo(7,-9);ctx.stroke();
  E(0,-13,4.6,5,'#f4f2fb');
  const ig=ctx.createRadialGradient(-1,-14,.5,0,-13,3.4);
  ig.addColorStop(0,'#d7c6ff');ig.addColorStop(.7,'#7e5ac8');ig.addColorStop(1,'#4a3380');
  ctx.fillStyle=ig;ctx.beginPath();ctx.arc(0,-13,3.2,0,7);ctx.fill();
  ctx.fillStyle='#20222e';ctx.beginPath();ctx.arc(0,-13,1.4,0,7);ctx.fill();
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(-1.1,-14.2,1,0,7);ctx.fill();
},
cindcub(c,t){
  const fl=Math.sin(t*7+c.ph);
  ctx.strokeStyle='#d96a2b';ctx.lineWidth=3.5;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(-7,-7);ctx.quadraticCurveTo(-13,-9,-14,-15);ctx.stroke();
  const fg=ctx.createRadialGradient(-14,-19,.5,-14,-18,7+fl);
  fg.addColorStop(0,'#fff3b0');fg.addColorStop(.5,'#ffb14d');fg.addColorStop(1,'rgba(255,100,20,0)');
  ctx.fillStyle=fg;
  ctx.beginPath();ctx.moveTo(-14,-25-fl*1.5);ctx.quadraticCurveTo(-10.5,-19,-14,-15);
  ctx.quadraticCurveTo(-17.5,-19,-14,-25-fl*1.5);ctx.fill();
  E(-5,-6,4.5,4,'#e07a30');
  E(-6,-1.5,3,1.8,'#c96525');E(5,-1.5,3,1.8,'#c96525');
  ctx.fillStyle=RG(1,-8,10,[[0,'#ffb469'],[.6,'#e8823a'],[1,'#a84e1d']]);
  ctx.beginPath();ctx.ellipse(0,-8,8.5,6.8,0,0,7);ctx.fill();
  ctx.strokeStyle='rgba(90,40,10,.4)';ctx.lineWidth=1.3;ctx.stroke();
  E(4,-6.5,3.4,3,'#ffe9c9');
  const ear=(dx)=>{ctx.fillStyle='#ef8f45';
    ctx.beginPath();ctx.moveTo(4+dx-3,-22);ctx.lineTo(4+dx,-29);ctx.lineTo(4+dx+3,-22);ctx.closePath();ctx.fill();
    ctx.fillStyle='#7a3c14';
    ctx.beginPath();ctx.moveTo(4+dx-1.4,-24.5);ctx.lineTo(4+dx,-28);ctx.lineTo(4+dx+1.4,-24.5);ctx.closePath();ctx.fill();};
  ear(-4);ear(4);
  ctx.fillStyle=RG(5,-18,8,[[0,'#ffc084'],[.6,'#ef8f45'],[1,'#b25a22']]);
  ctx.beginPath();ctx.arc(4,-17,7,0,7);ctx.fill();
  ctx.strokeStyle='rgba(90,40,10,.4)';ctx.stroke();
  E(6,-14.5,3.8,2.8,'#ffe9c9');
  E(6.5,-16,1.2,1,'#5c2e10');
  EYES(3,-18,1.7,3.2);
  ctx.fillStyle='#ffd166';
  ctx.beginPath();ctx.arc(-2,-11,.9,0,7);ctx.arc(-5,-12.5,.7,0,7);ctx.fill();
},
ashimp(c,t){
  const tsw=Math.sin(t*4+c.ph)*3;
  ctx.strokeStyle='#6e3a2e';ctx.lineWidth=2.2;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(-6,-6);ctx.quadraticCurveTo(-12,-4,-14+tsw*.3,-10);ctx.stroke();
  ctx.fillStyle='#6e3a2e';
  ctx.beginPath();ctx.moveTo(-14+tsw*.3,-13);ctx.lineTo(-11.6+tsw*.3,-9);ctx.lineTo(-16.4+tsw*.3,-9);ctx.closePath();ctx.fill();
  E(-4,-1.5,3,2,'#71392c');E(4,-1.5,3,2,'#71392c');
  ctx.fillStyle=RG(0,-10,11,[[0,'#b3604a'],[.6,'#8a4a3a'],[1,'#4e241c']]);
  ctx.beginPath();ctx.ellipse(0,-10,8.5,8.8,0,0,7);ctx.fill();
  ctx.strokeStyle='rgba(30,10,8,.5)';ctx.lineWidth=1.3;ctx.stroke();
  E(0,-6.5,4.5,3.6,'#c98d68');
  const horn=(s)=>{ctx.fillStyle=LG(0,-30,0,-18,[[0,'#f2e3c9'],[1,'#bf9d72']]);
    ctx.beginPath();ctx.moveTo(s*3,-17);
    ctx.quadraticCurveTo(s*9,-21,s*7.5,-28);
    ctx.quadraticCurveTo(s*6,-22,s*1.5,-19.5);ctx.closePath();ctx.fill();};
  horn(1);horn(-1);
  GLOWEYES(0,-13,3.4,'#ff8c2e');
  ctx.strokeStyle='#2e1008';ctx.lineWidth=1.6;
  ctx.beginPath();ctx.moveTo(-5.5,-16.5);ctx.lineTo(-1.5,-14.8);ctx.moveTo(5.5,-16.5);ctx.lineTo(1.5,-14.8);ctx.stroke();
  ctx.strokeStyle='#2e1008';ctx.lineWidth=1.2;
  ctx.beginPath();ctx.moveTo(-4,-9.5);
  for(let i=0;i<4;i++)ctx.lineTo(-4+2*(i+1),i%2?-9.5:-8.3);
  ctx.stroke();
},
puddlet(c,t){
  const bb=Math.sin(t*3+c.ph)*.6;
  ctx.fillStyle='#5da3c9';
  ctx.beginPath();ctx.moveTo(-7,-6);ctx.quadraticCurveTo(-13,-8,-12,-3);ctx.quadraticCurveTo(-10,-2,-7,-3);ctx.closePath();ctx.fill();
  E(-3.5,-1.2,2.8,1.7,'#5da3c9');E(3.5,-1.2,2.8,1.7,'#5da3c9');
  ctx.fillStyle=RG(0,-10,11,[[0,'#b8e2f6'],[.55,'#7cc4e8'],[1,'#3f7fa8']]);
  ctx.beginPath();ctx.ellipse(0,-10,8.5,9,0,0,7);ctx.fill();
  ctx.strokeStyle='rgba(25,60,90,.4)';ctx.lineWidth=1.3;ctx.stroke();
  E(0,-7,5,5.5,'#f3e9d4');
  E(-5,-18,1.8,1.8,'#7cc4e8');E(5,-18,1.8,1.8,'#7cc4e8');
  EYES(0,-14,1.9,3.4);
  E(0,-11.6,1.4,1,'#39536b');
  ctx.strokeStyle='rgba(40,70,100,.5)';ctx.lineWidth=.9;
  ctx.beginPath();ctx.moveTo(3,-11.5);ctx.lineTo(8,-12.5);ctx.moveTo(3,-10.8);ctx.lineTo(8,-10.5);
  ctx.moveTo(-3,-11.5);ctx.lineTo(-8,-12.5);ctx.moveTo(-3,-10.8);ctx.lineTo(-8,-10.5);ctx.stroke();
  const bub=ctx.createRadialGradient(-1,-4+bb,.5,0,-3.5+bb,4.5);
  bub.addColorStop(0,'rgba(230,250,255,.95)');bub.addColorStop(.6,'rgba(140,210,245,.6)');bub.addColorStop(1,'rgba(90,170,220,.35)');
  ctx.fillStyle=bub;ctx.beginPath();ctx.arc(0,-3.5+bb,4.5,0,7);ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.85)';ctx.beginPath();ctx.arc(-1.6,-5+bb,1.1,0,7);ctx.fill();
  E(-3,-5.5+bb,1.6,1.2,'#7cc4e8');E(3,-5.5+bb,1.6,1.2,'#7cc4e8');
},
thistlehog(c,t){
  ctx.fillStyle='#6f7d3a';
  for(let i=0;i<8;i++){const a=Math.PI+(i/7)*Math.PI;
    const bx=Math.cos(a)*8.5, by=-9+Math.sin(a)*8.5;
    const ex=Math.cos(a)*13, ey=-9+Math.sin(a)*13;
    const qx=Math.cos(a+.35)*8, qy=-9+Math.sin(a+.35)*8;
    ctx.beginPath();ctx.moveTo(bx,by);ctx.lineTo(ex,ey);ctx.lineTo(qx,qy);ctx.closePath();ctx.fill();}
  E(-4,-1.2,2.8,1.8,'#7a6a3e');E(4,-1.2,2.8,1.8,'#7a6a3e');
  ctx.fillStyle=RG(0,-9,10,[[0,'#b9c26e'],[.55,'#8a9a4e'],[1,'#55622c']]);
  ctx.beginPath();ctx.ellipse(0,-9,9,7.5,0,0,7);ctx.fill();
  ctx.strokeStyle='rgba(40,50,20,.45)';ctx.lineWidth=1.3;ctx.stroke();
  E(6,-8,3.6,2.8,'#d9a3a0');
  E(5.2,-8,.7,.9,'#8a5a58');E(6.9,-8,.7,.9,'#8a5a58');
  ctx.fillStyle='#f2e8cf';
  ctx.beginPath();ctx.moveTo(3.5,-6);ctx.lineTo(4.8,-3.6);ctx.lineTo(5.8,-6);ctx.closePath();ctx.fill();
  ctx.fillStyle='#8a9a4e';
  ctx.beginPath();ctx.moveTo(-2,-15);ctx.lineTo(0,-19.5);ctx.lineTo(2.5,-15.5);ctx.closePath();ctx.fill();
  ctx.beginPath();ctx.moveTo(-6.5,-14);ctx.lineTo(-5.5,-18.5);ctx.lineTo(-3,-15);ctx.closePath();ctx.fill();
  EYES(1,-11.5,1.6,3.2);
  ctx.strokeStyle='#3c451e';ctx.lineWidth=1.4;
  ctx.beginPath();ctx.moveTo(-3.4,-13.8);ctx.lineTo(-.6,-13);ctx.moveTo(5.4,-13.8);ctx.lineTo(2.6,-13);ctx.stroke();
},
staticub(c,t){
  ctx.fillStyle='#e8cf5a';
  for(let i=0;i<7;i++){const a=Math.PI+(i/6)*Math.PI;
    const bx=Math.cos(a)*8.2, by=-11+Math.sin(a)*8.2;
    const ex=Math.cos(a)*12.5+(i%2?1.5:-1.5), ey=-11+Math.sin(a)*12.5;
    const qx=Math.cos(a+.3)*7.8, qy=-11+Math.sin(a+.3)*7.8;
    ctx.beginPath();ctx.moveTo(bx,by);ctx.lineTo(ex,ey);ctx.lineTo(qx,qy);ctx.closePath();ctx.fill();}
  E(-4,-1.3,3,2,'#c9a83e');E(4,-1.3,3,2,'#c9a83e');
  ctx.fillStyle=RG(0,-10,11,[[0,'#fff2ae'],[.55,'#f2df7a'],[1,'#b8943a']]);
  ctx.beginPath();ctx.ellipse(0,-10,8.6,8.8,0,0,7);ctx.fill();
  ctx.strokeStyle='rgba(90,70,20,.4)';ctx.lineWidth=1.3;ctx.stroke();
  E(-5.5,-17.5,2.6,2.6,'#f2df7a');E(5.5,-17.5,2.6,2.6,'#f2df7a');
  E(-5.5,-17.5,1.2,1.2,'#c98a2e');E(5.5,-17.5,1.2,1.2,'#c98a2e');
  E(0,-8.5,3.4,2.6,'#fff4cf');
  E(0,-9.6,1.2,.9,'#7a5a1e');
  EYES(0,-12.5,1.8,3.4);
  ctx.strokeStyle='#3fa7e8';ctx.lineWidth=1.4;
  ctx.beginPath();ctx.moveTo(-7.5,-11.5);ctx.lineTo(-6,-10.7);ctx.lineTo(-7.2,-9.8);
  ctx.moveTo(7.5,-11.5);ctx.lineTo(6,-10.7);ctx.lineTo(7.2,-9.8);ctx.stroke();
  if(Math.sin(t*6+c.ph)>.6){ctx.strokeStyle='rgba(140,220,255,.85)';ctx.lineWidth=1.2;
    ctx.beginPath();ctx.moveTo(-10,-14);ctx.lineTo(-12,-16);ctx.lineTo(-10.5,-17.5);
    ctx.moveTo(10,-13);ctx.lineTo(12,-15);ctx.lineTo(10.5,-16.5);ctx.stroke();}
  ctx.fillStyle='#ffd94f';
  ctx.beginPath();ctx.moveTo(-8,-8);ctx.lineTo(-12,-10);ctx.lineTo(-10.5,-7.5);ctx.lineTo(-14,-9);ctx.lineTo(-11,-5.5);ctx.lineTo(-9,-6.5);ctx.closePath();ctx.fill();
},
wispurr(c,t){
  const g2=Math.sin(t*4+c.ph)*.5+.5;
  const og=ctx.createRadialGradient(0,-11,2,0,-11,17);
  og.addColorStop(0,'rgba(150,110,255,'+(0.18+g2*.12).toFixed(2)+')');og.addColorStop(1,'rgba(150,110,255,0)');
  ctx.fillStyle=og;ctx.beginPath();ctx.arc(0,-11,17,0,7);ctx.fill();
  ctx.strokeStyle='#5a4a85';ctx.lineWidth=2.6;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(7,-6);ctx.quadraticCurveTo(13,-8,13,-14);ctx.quadraticCurveTo(13,-17,10.5,-17);ctx.stroke();
  ctx.fillStyle='rgba(190,160,255,.9)';ctx.beginPath();ctx.arc(10.3,-17.2,2,0,7);ctx.fill();
  ctx.fillStyle=RG(0,-10,11,[[0,'#7a6aa8'],[.55,'#544a7d'],[1,'#2c2748']]);
  ctx.beginPath();ctx.moveTo(0,-19);
  ctx.quadraticCurveTo(8,-15,7.5,-6);ctx.quadraticCurveTo(7,-1.5,0,-1.5);
  ctx.quadraticCurveTo(-7,-1.5,-7.5,-6);ctx.quadraticCurveTo(-8,-15,0,-19);ctx.fill();
  ctx.beginPath();ctx.arc(0,-17,6.4,0,7);ctx.fill();
  const earW=(dx)=>{ctx.fillStyle='#544a7d';
    ctx.beginPath();ctx.moveTo(dx-2.6,-20.5);ctx.lineTo(dx,-27-g2*1.5);ctx.lineTo(dx+2.6,-20.8);ctx.closePath();ctx.fill();
    ctx.fillStyle='rgba(190,160,255,.8)';
    ctx.beginPath();ctx.arc(dx,-26.5-g2*1.5,1.2,0,7);ctx.fill();};
  earW(-4);earW(4);
  GLOWEYES(0,-17.5,2.8,'#a97ef2');
  E(-3,-1.2,1.8,1.1,'rgba(190,160,255,.55)');E(3,-1.2,1.8,1.1,'rgba(190,160,255,.55)');
},
nightwisp(c,t){
  const wv=Math.sin(t*3+c.ph)*1.5;
  const og=ctx.createRadialGradient(0,-12,2,0,-12,22);
  og.addColorStop(0,'rgba(150,130,255,.32)');og.addColorStop(1,'rgba(150,130,255,0)');
  ctx.fillStyle=og;ctx.beginPath();ctx.arc(0,-12,22,0,7);ctx.fill();
  ctx.fillStyle=RG(0,-14,13,[[0,'#8a80c2'],[.55,'#575088'],[1,'#2c2850']]);
  ctx.beginPath();ctx.moveTo(0,-24);
  ctx.quadraticCurveTo(10,-22,10,-11);
  ctx.quadraticCurveTo(10.5,-6,8,-2+wv*.4);
  ctx.quadraticCurveTo(6,-6,4,-2-wv*.5);
  ctx.quadraticCurveTo(2,-6,0,-2+wv*.5);
  ctx.quadraticCurveTo(-2,-6,-4,-2-wv*.4);
  ctx.quadraticCurveTo(-6,-6,-8,-2+wv*.3);
  ctx.quadraticCurveTo(-10.5,-6,-10,-11);
  ctx.quadraticCurveTo(-10,-22,0,-24);ctx.fill();
  const cg2=ctx.createRadialGradient(0,-13,.5,0,-13,4.5);
  cg2.addColorStop(0,'#efeaff');cg2.addColorStop(1,'rgba(160,140,255,0)');
  ctx.fillStyle=cg2;ctx.beginPath();ctx.arc(0,-13,4.5,0,7);ctx.fill();
  ctx.fillStyle='#d9d2ff';
  ctx.save();ctx.translate(-3.6,-16);ctx.rotate(-.35);ctx.beginPath();ctx.ellipse(0,0,2.4,1.3,0,0,7);ctx.fill();ctx.restore();
  ctx.save();ctx.translate(3.6,-16);ctx.rotate(.35);ctx.beginPath();ctx.ellipse(0,0,2.4,1.3,0,0,7);ctx.fill();ctx.restore();
}
};
