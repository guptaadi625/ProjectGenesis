// Project Genesis — pet sprite-image pipeline
// Drop PNG animation frames into assets/pets/<slug>/ and register them in
// assets/pets/manifest.json; they replace the procedural art automatically.
// See assets/pets/README.md for the full art spec.
'use strict';

const petArt={}; // slug -> {px, fps, actions:{name:[Image,...]}}

function loadPetArt(){
  fetch('assets/pets/manifest.json').then(r=>r.json()).then(man=>{
    for(const slug in man){
      const spec=man[slug], entry={px:spec.px||44, fps:spec.fps||8, actions:{}};
      for(const action in (spec.actions||{})){
        const n=spec.actions[action], frames=[];
        for(let i=1;i<=n;i++){
          const img=new Image();
          img.src='assets/pets/'+slug+'/'+action+'_'+i+'.png';
          frames.push(img);
        }
        entry.actions[action]=frames;
      }
      petArt[slug]=entry;
    }
  }).catch(()=>{ /* no manifest (or file://) -> procedural art everywhere */ });
}

// Action fallback chain when an animation set isn't provided
const ACTION_FALLBACK={run:['run','walk','idle'],walk:['walk','run','idle'],
  eat:['eat','idle'],pet:['pet','idle'],sleep:['sleep','idle'],idle:['idle']};

// Returns true if image art was drawn (frames facing RIGHT; mirrored for left)
function drawPetArt(c,sx,syGround,action){
  const art=petArt[c.sp.slug];
  if(!art)return false;
  let frames=null;
  for(const a of (ACTION_FALLBACK[action]||['idle'])){
    if(art.actions[a]&&art.actions[a].length){frames=art.actions[a];break;}}
  if(!frames)return false;
  const img=frames[Math.floor(state.time*art.fps)%frames.length];
  if(!img.complete||!img.naturalWidth)return false;
  const hpx=art.px*(c.sp.size||1), wpx=hpx*(img.naturalWidth/img.naturalHeight);
  ctx.save();
  ctx.translate(sx,syGround);
  if(c.face<0)ctx.scale(-1,1);
  ctx.drawImage(img,-wpx/2,-hpx,wpx,hpx); // anchor: feet at bottom-center
  if(c.hitT>0){ctx.globalAlpha=.5;ctx.globalCompositeOperation='lighter';
    ctx.drawImage(img,-wpx/2,-hpx,wpx,hpx);ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;}
  ctx.restore();
  return true;
}
