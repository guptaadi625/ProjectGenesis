// Project Genesis — world-space particles & floating text
'use strict';

let particles=[]; // {x,y(tiles), z(px), vx,vy(tiles/s), vz(px/s), g, life,max, col, r}
let floats=[];    // {x,y,z,txt,col,life}

function burst(wx,wy,z,cols,n,spread){spread=spread||1;
  for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,s2=(.25+Math.random()*.4)*spread;
    particles.push({x:wx,y:wy,z:z+Math.random()*8,vx:Math.cos(a)*s2,vy:Math.sin(a)*s2,
      vz:40+Math.random()*50,g:180,life:.55+Math.random()*.3,max:.85,
      col:cols[(Math.random()*cols.length)|0],r:1.6+Math.random()*1.6});}}
function addFloat(wx,wy,z,txt,col){floats.push({x:wx,y:wy,z,txt,col:col||'#fff',life:1.2});}

function particlesUpdate(dt){
  for(let i=particles.length-1;i>=0;i--){const p=particles[i];
    p.life-=dt;if(p.life<=0){particles.splice(i,1);continue;}
    p.x+=p.vx*dt;p.y+=p.vy*dt;
    p.vz-=(p.g??170)*dt;p.z+=p.vz*dt;
    if(p.z<0){p.z=0;p.vz*=-.35;p.vx*=.6;p.vy*=.6;}}
  for(let i=floats.length-1;i>=0;i--){const fl=floats[i];
    fl.life-=dt;fl.z+=34*dt;if(fl.life<=0)floats.splice(i,1);}
}
