// Project Genesis — boot + main loop
'use strict';

let running=false,saveT=0;

function update(dt){
  state.time+=dt;state.clock=(state.clock+dt)%DAY;gDt=dt||.016;
  playerUpdate(dt);
  creaturesUpdate(dt);
  structuresUpdate(dt);
  particlesUpdate(dt);
  // decor respawn cleanup
  if((state.time|0)%5===0)for(const[k,t]of harvested)if(t<state.time)harvested.delete(k);
  // autosave
  saveT-=dt;if(saveT<=0){saveT=8;save();}
}

let last=0;
function loop(ts){requestAnimationFrame(loop);
  const dt=Math.min(.05,(ts-last)/1000||0);last=ts;
  if(!running)return;
  update(dt);
  render();}
requestAnimationFrame(loop);

// ---------- boot ----------
loadPetArt();
const startOv=document.getElementById('startOv');
const btnNew=document.getElementById('btnNew');
if(hasSave()){btnNew.style.display='inline-block';
  document.getElementById('btnStart').textContent='CONTINUE MISSION';}
document.getElementById('btnStart').addEventListener('click',()=>{
  if(hasSave())load();
  startOv.style.display='none';running=true;document.body.classList.add('playing');
  msg('Follow the white arrow to the first atmosphere generator. Gather 🪵 and 🪨 on the way!',5000);});
btnNew.addEventListener('click',()=>{try{localStorage.removeItem(SAVE_KEY)}catch(e){}
  location.reload();});
document.getElementById('btnKeep').addEventListener('click',()=>{
  document.getElementById('winOv').style.display='none';});
addEventListener('visibilitychange',()=>{if(document.hidden&&running)save();});

// installable PWA (https hosting)
if('serviceWorker' in navigator&&location.protocol==='https:'){
  try{navigator.serviceWorker.register('sw.js').catch(()=>{});}catch(e){}}

// debug/test hook
window.__pg={player,state,GENS,guardian,
  get creatures(){return creatures},get campfires(){return campfires},
  spawnCreature,PETS,petBySlug,doUse,doAttack,save,load};
