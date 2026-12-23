import {brain,think,steer,disengage} from './enemies.mjs';
import {stats,save,earned,openStats} from './competition.js';
import {audioStart,cue,mix} from './sound.js';
import * as T from 'three';
const $=id=>document.getElementById(id), scene=new T.Scene(), camera=new T.PerspectiveCamera(49,1,.1,150);
const renderer=new T.WebGLRenderer({antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));
document.body.append(renderer.domElement);
function resize(){
 camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();
 renderer.setSize(innerWidth,innerHeight);
}
onresize=resize;resize();
scene.background=new T.Color(0xffbb99);
scene.fog=new T.FogExp2(0xffbc9c,.026);
scene.add(new T.HemisphereLight(0xfff3ec,0xe6b2ed,1.65));
const sun=new T.DirectionalLight(0xffecbf,2.1);
sun.position.set(-7,10,4);scene.add(sun);
const group=(parent=scene,x=0,y=0,z=0)=>{
 const g=new T.Group();parent.add(g);g.position.set(x,y,z);return g;
};
const cube=new T.BoxGeometry(),sphere=new T.SphereGeometry(1,20,14),cone=new T.CylinderGeometry(.5,1,1,16);
const mats=new Map();
function shape(parent,geo,color,x,y,z,w,h,d,alpha=1){
 const key=color+'-'+alpha;
 if(!mats.has(key))mats.set(key,new T.MeshStandardMaterial({color,flatShading:true,transparent:alpha<1,opacity:alpha,depthWrite:alpha===1}));
 const obj=new T.Mesh(geo,mats.get(key));obj.position.set(x,y,z);obj.scale.set(w,h,d);parent.add(obj);return obj;
}
const box=(p,...a)=>shape(p,cube,...a), ball=(p,...a)=>shape(p,sphere,...a);
const white=0xfff6dd,ink=0x292037,pink=0xff8295,red=0xe54339,blue=0x44426a,mint=0x43ffd7;
const shadow=(p,x,z,r)=>ball(p,0x392035,x,.025,z,r,.02,r*.78,.24);
let seed=547;
const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
const field=group();
box(field,0x87be51,0,-.2,0,150,.4,150);
for(let i=0;i<80;i++){
 const a=i*2.4,r=34+rand()*17;
 ball(field,[0x669658,0x548779,0x837199][i%3],Math.cos(a)*r,-2,Math.sin(a)*r,8,5+rand()*10,9);
}
for(let i=0;i<105;i++){
 const x=rand()*58-29,z=rand()*58-29;
 if(Math.max(Math.abs(x),Math.abs(z))<18)continue;
 const h=1+rand()*1.7;
 box(field,0x854833,x,1,z,.38,2,.38);
 ball(field,i%2?0x368254:0x5aa046,x,h,z,h*.58,h,h*.58);
}
for(let i=0;i<380;i++){
 const x=rand()*36-18,z=rand()*36-18;
 box(field,i%3?0xb4d953:0x679d41,x,.04,z,.18,.08,.09);
 if(i%7===0)ball(field,i%2?white:0xffc525,x,.14,z,.12,.12,.12);
}
for(let side=0;side<4;side++){
 const fence=group(field);fence.rotation.y=side*Math.PI/2;
 box(fence,0xffcb84,0,.58,17.8,36,.17,.14);
 for(let i=-18;i<=18;i+=2)box(fence,0xb8744f,i,.48,17.8,.24,1,.24);
}
const barn=group(field,-9,0,-19);
box(barn,red,0,2,0,7,4,5);
box(barn,0xbf3932,0,3.95,0,4.8,4.8,4.95).rotation.z=Math.PI/4;
for(const s of [-1,1]){
 box(barn,blue,s*1.9,4.9,0,5.5,.28,5.8).rotation.z=-s*.76;
 box(barn,white,s*1.52,1.6,2.57,.23,3.2,.17);
 box(barn,white,0,1.5,2.75,.15,4,.13).rotation.z=s*.8;
}
box(barn,0x932f42,0,1.5,2.54,2.9,3,.1);
box(barn,white,0,3.1,2.6,3.3,.2,.2);
// Batch repeated scenery into instanced draw calls.
field.updateMatrixWorld(true);
const batches=new Map();
field.traverse(o=>{
 if(!o.isMesh)return;
 const key=o.geometry.id+'-'+o.material.id;
 if(!batches.has(key))batches.set(key,[]);
 batches.get(key).push(o);
});
for(const objects of batches.values()){
 const first=objects[0],batch=new T.InstancedMesh(first.geometry,first.material,objects.length);
 objects.forEach((o,i)=>batch.setMatrixAt(i,o.matrixWorld));scene.add(batch);
}
scene.remove(field);
const mills=[];
for(const [x,z] of [[6,-6],[-8,-4],[-5,9],[10,8]]){
 const m=group(scene,x,0,z);shadow(m,0,0,1.65);
 shape(m,cone,white,0,2,0,1.15,4,1.15);
 shape(m,new T.ConeGeometry(1.12,1.4,12),red,0,4.7,0,1,1,1);
 const rotor=group(m,0,3.5,1);
 for(let i=0;i<4;i++){
  const arm=group(rotor);arm.rotation.z=i*Math.PI/2;
  box(arm,blue,0,1.4,0,.13,2.8,.12);
  box(arm,white,.2,1.95,.02,.48,1.8,.09);
  box(arm,red,.2,2.7,.03,.5,.28,.12);
 }
 ball(rotor,0xffba35,0,0,.13,.33,.33,.3);mills.push({x,z,rotor});
}
const ship=group(),saucer=group(ship,0,3.6);
shadow(ship,0,0,1.42);
ball(saucer,blue,0,0,0,1.67,.47,1.67);
ball(saucer,0x9871ff,0,.14,0,1.55,.43,1.55);
ball(saucer,0x84f8ff,0,.58,0,.9,.92,.9,.32);
ball(saucer,0x74f866,0,.78,.1,.57,.55,.53);
for(let s of [-1,1])ball(saucer,ink,s*.23,.86,.56,.105,.17,.09);
for(let i=0;i<12;i++)ball(saucer,i%2?mint:0xffda3e,1.52*Math.cos(i*Math.PI/6),0,1.52*Math.sin(i*Math.PI/6),.135,.105,.135);
const beam=shape(ship,cone,mint,0,1.7,0,1.5,3.4,1.5,.22);
shape(ship,new T.TorusGeometry(1.45,.055,6,48),mint,0,.08,0,1,1,1).rotation.x=Math.PI/2;
const cows=[];
for(const [x,z] of [[0,.3],[-3,3],[4,2],[-4,-7],[11,-11],[-12,6],[1,11],[-12,-12],[13,4],[6,14],[-1,-13],[10,-2],[-13,13],[3,-4]]){
 const root=group(scene,x,0,z),body=group(root),legs=[];
 shadow(root,0,0,.8);
 box(body,white,0,.73,0,1,.8,1.44);
 box(body,ink,.04,.77,-.23,1.02,.75,.44);
 box(body,white,0,1,.78,.94,.84,.72);
 box(body,pink,0,.83,1.15,.86,.39,.28);
 for(const s of [-1,1]){
  box(body,ink,s*.26,1.21,1.16,.11,.14,.06);
  box(body,ink,s*.19,.86,1.3,.08,.08,.04);
  box(body,ink,s*.56,1.31,.78,.32,.18,.22);
  box(body,0xffc445,s*.34,1.5,.77,.15,.21,.16);
  for(const k of [-1,1])legs.push(box(body,ink,s*.33,.23,k*.46,.21,.46,.21));
 }
 cows.push({root,body,legs,x,z,angle:rand()*6,lift:0});
}
let mode='intro',time=60,score=0,vx=0,vz=0,stun=0,drag=null,dx=0,dz=0,t=0;
const keys=new Set(),clamp=(v,r=16.5)=>Math.max(-r,Math.min(r,v));
const touch=navigator.maxTouchPoints>0||matchMedia('(pointer: coarse)').matches;
document.body.classList.toggle('touch',touch);
const pad=$('pad'),knob=$('knob'),boost=$('boost'),full=$('full');
let cooldown=0;
const recharge=5,duration=.8;
function buzz(ms){
 if(touch && navigator.vibrate) navigator.vibrate(ms);
}
function paintBoost(){
 const active=cooldown>recharge-duration;
 boost.classList.toggle('active',active);
 boost.style.setProperty('--fill',(active?100:(1-cooldown/recharge)*100)+'%');
 $('charge').textContent=active?'GO!':cooldown>0?Math.ceil(cooldown)+'s':'BOOST';
}
function sprint(){
 if(mode!=='play'||stun>0||cooldown>0)return;
 cue("boost");cooldown=recharge;paintBoost();
}
boost.onpointerdown=e=>{e.preventDefault();sprint()};
boost.onclick=e=>{if(!e.detail)sprint()};
function releaseStick(){
 drag=null;dx=dz=0;knob.style.transform='';
}
function clearInput(){keys.clear();releaseStick()}
const root=document.documentElement;
full.hidden=!document.fullscreenEnabled;
full.onclick=async()=>{
 try{
  if(document.fullscreenElement)await document.exitFullscreen();
  else await root.requestFullscreen();
 }catch{full.hidden=true}
};
document.addEventListener('fullscreenchange',()=>{
 full.textContent=document.fullscreenElement?'×':'⛶';
 full.setAttribute('aria-label',document.fullscreenElement?'Exit fullscreen':'Enter fullscreen');
});
document.addEventListener('visibilitychange',()=>{
 if(document.hidden&&(mode==='play'||mode==='count'))stop('paused');
});
window.addEventListener('resize',releaseStick);
const stages=[
 // Name, herd target, seconds, sky, speed, patrol count, hit cost
 ['First Flight',6,48,0xffbb99,1,0,2],
 ['Green Acres',8,46,0x8fdcfe,1.08,1,2],
 ['Barn Patrol',9,44,0xff997a,1.15,2,2],
 ['Violet Valley',11,43,0xb496f3,1.22,2,2],
 ['Midnight Raid',12,42,0x393767,1.3,3,2],
 ['Crossfire',12,40,0xee7892,1.36,4,3],
 ['Rush Hour',13,40,0x56b7b3,1.42,4,3],
 ['Red Alert',13,38,0xe9684a,1.48,5,4],
 ['Blackout',14,37,0x262651,1.54,5,5],
 ['Zero Margin',14,26,0x941841,1.6,6,Infinity]
].map(([name,goal,seconds,sky,speed,drones,cost])=>({name,goal,seconds,sky,speed,drones,cost}));
const lanes=[-8,6,-2,-11,4,12];
// Late patrols take independent legs across the field. Ease into each new heading.
function nextLeg(drone){
 const route=drone.userData,p=drone.position;
 let x,z;
 do{
  x=Math.random()*30-15;z=Math.random()*30-15;
 }while(Math.hypot(x-p.x,z-p.z)<9);
 Object.assign(route,{x,z,speed:4.3+(level-7)*.75+Math.random()*3.4});
}
const colors={Hunter:0xff405c,Interceptor:0xab71ff,Guardian:0x00e8ce,Patrol:0xffa530};
function rankNow(){return survival?Math.min(10,3+wave):level+1}
function assignRole(drone,i){
 drone.brain=brain(rankNow(),i);
 drone.signal.material.color.setHex(colors[drone.brain.role]);
 drone.signal.scale.setScalar(.22);
 drone.rotation.z=0;
}
function launchDrone(drone,i){
 assignRole(drone,i);
 if(level<7){positionDrone(drone,i,0);return}
 const p=drone.position;
 // Each drone gets its own sector, with a clear central launch area.
 const angle=2*Math.PI*(i+.12+.76*Math.random())/stage.drones;
 const radius=11+4*Math.random();
 p.set(radius*Math.cos(angle),0,radius*Math.sin(angle));
 Object.assign(drone.userData,{vx:0,vz:0});
 nextLeg(drone);
}
function positionDrone(drone,i,dt){
 if(level>=7){
  const r=drone.userData,p=drone.position;
  if(Math.hypot(r.x-p.x,r.z-p.z)<1.6)nextLeg(drone);
  const heading=Math.atan2(r.z-p.z,r.x-p.x);
  const gain=1-Math.exp(-6*dt);
  r.vx+=(Math.cos(heading)*r.speed-r.vx)*gain;
  r.vz+=(Math.sin(heading)*r.speed-r.vz)*gain;
  p.x+=r.vx*dt;p.z+=r.vz*dt;
  return;
 }
 const along=13*Math.sin(elapsed*(.48+i*.08)+i*2+1);
 drone.position.set(i<3?along:lanes[i],0,i<3?lanes[i]:along);
}
const patrols=lanes.map(z=>{
 const drone=group(scene,0,0,z);
 shadow(drone,0,0,1.1);
 ball(drone,red,0,3.45,0,1,.48,.8);
 box(drone,ink,0,3.5,.65,1.1,.33,.2);
 for(const side of [-1,1]){
  box(drone,0xffda42,side*.28,3.5,.77,.29,.14,.09);
  box(drone,ink,side*.96,3.6,0,.72,.13,.17);
  ball(drone,blue,side*1.2,3.78,0,.5,.055,.5);
 }
 shape(drone,cone,red,0,1.6,0,1.55,3.2,1.55,.28);
 const lamp=new T.Mesh(new T.OctahedronGeometry(1),new T.MeshBasicMaterial());
 lamp.position.y=4.23;drone.add(lamp);drone.signal=lamp;
 return drone;
});
function directTeam(dt){
 const team=patrols.slice(0,stage.drones),rank=rankNow();
 const world={player:ship.position,vx,vz,rank,team,herd:cows,elapsed,mills};
 const alerts=[];
 for(const [i,d] of team.entries()){
  const b=d.brain;
  if(b.role==='Patrol'){positionDrone(d,i,dt);continue}
  let goal=think(d,world,dt);
  if(!goal){
   if(level>=7){
    const route=d.userData;
    if(Math.hypot(route.x-d.position.x,route.z-d.position.z)<1.6)nextLeg(d);
    goal=route;
   }else{
    const along=13*Math.sin(elapsed*(.48+i*.08)+i*2+1);
    goal={x:i<3?along:lanes[i],z:i<3?lanes[i]:along,speed:5.6};
   }
  }
  steer(d,goal,world,dt);
  const warn=b.state==='alert',chase=b.state==='pursue';
  d.signal.material.color.setHex(warn?0xffed59:chase?0xffffff:colors[b.role]);
  d.signal.scale.setScalar(warn?.42:chase?.32:.22);
  d.rotation.z=-b.dx*.035;
  if(warn||chase)alerts.push(b.role+(warn?' spotted you':' closing in'));
 }
 const tag=$('danger');
 tag.hidden=!alerts.length;
 if(alerts.length)tag.textContent=alerts.length===2?'Two drones closing in':alerts[0];
}
const saveKey='moo-heist-campaign-v1';
let cleared=0,level=0,stage,elapsed=0;
try{cleared=Number(localStorage.getItem(saveKey))||0}catch{}
if(!Number.isInteger(cleared)||cleared<0||cleared>stages.length)cleared=0;
function hazards(){
 if(level>=3)return ['Hunter · Break away when its beacon turns yellow','Purple interceptors aim ahead · Change direction','Teal guardians defend nearby cows','Drones can flank you in pairs','Random routes · Watch for paired pursuits','Five drones · Hits cost 5s','Six drones · One hit ends the run'][level-3];
 return stage.drones+' patrol'+(stage.drones===1?'':'s')+(level>=7?' on random routes':stage.drones>3?' on crossing routes':'')+' · '+(stage.cost===Infinity?'One hit ends the run':'Hits cost '+stage.cost+'s');
}
// Reuse meshes so repeated captures and boosts never grow the scene.
const flecks=new T.InstancedMesh(new T.OctahedronGeometry(1),new T.MeshBasicMaterial(),128);
flecks.frustumCulled=false;flecks.count=0;scene.add(flecks);
const sparks=Array.from({length:128},()=>({life:0}));
const matrix=new T.Matrix4(),tint=new T.Color();
let cursor=0,shake=0,hits=0,countdown=0;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
function emit(x,y,z,life,color,size,up){
 const f=sparks[cursor++%sparks.length];
 Object.assign(f,{x,y,z,life,max:life,color,size,up});
}
function hit(){
 combo=chainTime=0;pointDisplay();hits++;cue('hit');if(!reduced)shake=.21;
}
function animateFX(dt){
 let progress=0;
 for(const c of cows){
  if(!c.root.visible||!c.lift)continue;
  progress=Math.max(progress,c.lift);
  if(!reduced){
   const a=elapsed*24;
   emit(ship.position.x+Math.cos(a)*.84,.2+Math.random()*1.5,ship.position.z+Math.sin(a)*.84,.42,0xaaffef,.105,4);
  }
 }
 $('meter').hidden=progress===0;
 $('fill').style.transform='scaleX('+progress+')';
 if(!reduced&&cooldown>recharge-duration){
  const a=Math.atan2(vz,vx);
  for(const side of [-1,1])emit(ship.position.x-Math.cos(a)-side*Math.sin(a)*.62,3.56,ship.position.z-Math.sin(a)+side*Math.cos(a)*.62,.36,side===1?0x48ffef:0xffdc52,.22,-.6);
 }
 let n=0;
 for(const f of sparks){
  if(f.life<=0)continue;
  f.y+=f.up*dt;f.life=Math.max(0,f.life-dt);
  const r=f.size*f.life/f.max;
  flecks.setMatrixAt(n,matrix.makeScale(r,r,r).setPosition(f.x,f.y,f.z));
  flecks.setColorAt(n++,tint.setHex(f.color));
 }
 flecks.count=n;flecks.instanceMatrix.needsUpdate=true;
 if(n)flecks.instanceColor.needsUpdate=true;
}
function record(win=false){
 const key='moo-record-v1-'+level;
 let best={stars:0,seconds:Infinity};
 try{const saved=JSON.parse(localStorage.getItem(key));if(saved?.seconds>0&&saved.stars>=1&&saved.stars<=3)best=saved}catch{}
 const stars=1+Number(!hits)+Number(time>=stage.seconds*.2);
 if(win){
  best={stars:Math.max(best.stars,stars),seconds:Math.min(best.seconds,elapsed)};
  try{localStorage.setItem(key,JSON.stringify(best))}catch{}
 }
 const rating=n=>'★'.repeat(n)+'☆'.repeat(3-n);
 $('record').textContent=win?rating(stars)+'  ·  '+elapsed.toFixed(2)+'s  ·  Best '+best.seconds.toFixed(2)+'s':
 best.stars?rating(best.stars)+'  ·  Best '+best.seconds.toFixed(2)+'s':'Finish · No hits · 20% time left';
}
function advanceCount(dt){
 const prior=Math.ceil(countdown);
 countdown=Math.max(0,countdown-dt);
 if(Math.ceil(countdown)!==prior){
  $('count').textContent=Math.ceil(countdown)||'GO!';
  cue(countdown?'tick':'go');
 }
 if(!countdown)mode='play';
}

let survival=false,points=0,combo=0,chainTime=0,wave=1,previousLevel=0;
let before=[],noticeTime=0;
const boardKey=()=>survival?'survival':String(level+1);
function announce(text){
 $('notice').textContent=text;noticeTime=2.2;$('notice').hidden=false;
}
function track(){
 const newly=earned().filter(name=>!before.includes(name));
 if(newly.length){announce('★ '+newly.join(' · '));before=earned()}
 save();
}
function pointDisplay(){
 $('points').textContent=points.toLocaleString('en-US')+' pts'+(combo?'  ·  ×'+combo:'');
 $('chain').style.transform='scaleX('+chainTime/4+')';
}
function addCapture(){
 combo=chainTime>0?Math.min(5,combo+1):1;chainTime=4;
 points+=100*combo;
 stats.cows++;stats.chain=Math.max(stats.chain,combo);
 if(survival){
  time=Math.min(45,time+Math.max(1,3-.25*(wave-1)));
  stats.herd=Math.max(stats.herd,score);
  if(score%5===0){
   wave++;patrols.slice(0,stage.drones).forEach(assignRole);stage.speed=Math.min(1.95,1+.1*wave);
   if(stage.drones<patrols.length){
    const i=stage.drones++,d=patrols[i];d.visible=true;
    launchDrone(d,i);
    if(d.position.distanceTo(ship.position)<7)d.position.multiplyScalar(-1);
   }
   announce('Wave '+wave+' · '+stage.drones+' drones');
  }
 }
 pointDisplay();track();
}
function replenish(c){
 // Pick an open patch away from the ship, towers and the rest of the herd.
 for(let attempt=0;attempt<40;attempt++){
  const x=30*Math.random()-15,z=30*Math.random()-15;
  if(Math.hypot(x-ship.position.x,z-ship.position.z)<9)continue;
  if(mills.some(m=>Math.hypot(x-m.x,z-m.z)<3.6))continue;
  if(cows.some(o=>o.root.visible&&Math.hypot(x-o.root.position.x,z-o.root.position.z)<2.4))continue;
  c.root.position.set(x,0,z);c.lift=0;c.body.position.y=0;c.body.rotation.z=0;
  c.body.scale.setScalar(1);c.root.visible=true;break;
 }
}
function settle(win){
 const id=boardKey(),prior=stats.high[id]||0;
 if(survival){
  stats.runs++;stats.longest=Math.max(stats.longest,elapsed);
 }else if(win){
  stats.wins++;if(!hits)stats.clean++;
  points+=Math.floor(time)*10+(hits?0:250);
 }else stats.losses++;
 if(survival||win)stats.high[id]=Math.max(prior,points);
 const fresh=earned().filter(name=>!before.includes(name));
 track();
 $('result').textContent=points+' pts · '+(points>prior&&(survival||win)?'New best!':'Best '+(stats.high[id]||0))+(fresh.length?' · ★ '+fresh.join(', '):'');
}
$('profile').onclick=openStats;
$('switchMode').onclick=()=>choose(survival?previousLevel:7,!survival);

let bearing=null;
function choose(i,endless=false){
 survival=endless;
 if(!survival)previousLevel=i;
 points=combo=chainTime=noticeTime=0;wave=1;before=earned();pointDisplay();
 $('notice').hidden=true;$('danger').hidden=true;
 $('levels').hidden=survival;
 $('switchMode').textContent=survival?'Campaign':'Endless Survival';
 $('result').textContent='Best score · '+(stats.high[survival?'survival':i+1]||0);
 bearing=null;$('target').style.opacity='0';
 level=i;stage=survival?{name:'Survival',seconds:30,goal:Infinity,speed:1.1,sky:0x78cadb,drones:2,cost:4}:stages[i];mode='intro';
 hits=shake=countdown=0;record();
 for(const f of sparks)f.life=0;
 flecks.count=0;$('meter').hidden=true;$('score').classList.remove('urgent');
 $('score').textContent='LV '+(i+1)+' · 0 / '+stage.goal+' · '+stage.seconds+'s';
 scene.background.set(stage.sky);scene.fog.color.set(stage.sky);
 sun.intensity=[2.1,2.3,1.9,1.45,.95,1.8,2.2,1.65,.92,1.25][i];
 ship.position.set(0,0,0);saucer.rotation.set(0,0,0);
 beam.material.opacity=.22;
 cooldown=0;paintBoost();elapsed=0;time=stage.seconds;score=vx=vz=stun=0;
 patrols.forEach((d,j)=>{d.visible=j<stage.drones;launchDrone(d,j)});
 for(const c of cows){
  c.root.visible=true;c.root.position.set(c.x,0,c.z);
  if(i>=5&&c===cows[0]){
   const [x,z]=[[7,4],[-7,2],[5,-11],[-5,-12],[12,12]][i-5];
   c.root.position.set(x,0,z);
  }c.lift=0;c.body.rotation.z=0;
  c.angle=c.x*.9;c.body.rotation.y=0;c.body.position.y=0;c.body.scale.setScalar(1);
 }
 $('title').innerHTML='MOO <span>HEIST</span>';
 $('info').textContent=(i+1)+' · '+stage.name+'  —  '+stage.goal+' cows in '+stage.seconds+'s';
 $('tips').textContent=i===0?(touch?'Drag the stick · Tap BOOST · Hover over cows':'Arrow keys or WASD · Space to boost · Hover over cows'):hazards();
 $('go').textContent='START LEVEL '+(i+1);
 if(survival){
  $('record').textContent='Longest flight · '+stats.longest.toFixed(1)+'s';
  $('score').textContent='Wave 1 · 0 cows · 30s';
  $('info').textContent='Endless Survival · Start with 30s';
  $('tips').textContent='Catches add time · Hits cost 4s · Next wave every 5 cows';
  $('go').textContent='START SURVIVAL';
 }
 $('go').onclick=play;
 showLevels();
}
function showLevels(){
 $('levels').replaceChildren();
 stages.forEach((item,i)=>{
  const b=document.createElement('button');
  b.disabled=i>cleared;b.textContent=(i<cleared?'✓':'')+(i+1);
  b.title=item.name+(b.disabled?' (locked)':'');
  b.setAttribute('aria-pressed',i===level);
  b.onclick=()=>choose(i);$('levels').append(b);
 });
}
function play(){
 audioStart();
 if(mode!=='paused'){countdown=3;cue('tick')}
 $('count').hidden=!countdown;$('count').textContent=Math.ceil(countdown);
 clearInput();last=performance.now();mode=countdown?'count':'play';$('menu').hidden=true;$('hud').hidden=false;
}
function stop(state){
 clearInput();mode=state;$('menu').hidden=false;$('hud').hidden=true;
 const paused=state==='paused',win=score>=stage.goal,final=level===stages.length-1;
 mix(false,0,false);
 if(!paused){
  cue(win?'win':'loss');if(!survival)record(win);settle(win);
 }else $('result').textContent=points+' pts · Best '+(stats.high[boardKey()]||0);
 if(survival){
  $('title').textContent=paused?'PAUSED':'TIME’S UP';
  $('info').textContent='Wave '+wave+' · '+score+' cows · '+elapsed.toFixed(1)+'s flown';
  $('record').textContent='Longest flight · '+stats.longest.toFixed(1)+'s';
  $('tips').textContent=paused?'Switching modes ends this run':'Catch another cow within 4s to build your combo';
  $('go').textContent=paused?'RESUME':'TRY AGAIN';
  $('go').onclick=paused?play:()=>{choose(7,true);play()};
  return;
 }
 if(win){
  cleared=Math.max(cleared,level+1);
  try{localStorage.setItem(saveKey,cleared)}catch{}
 }
 showLevels();
 $('title').textContent=paused?'PAUSED':win?(final?'HERD LEGEND!':'LEVEL CLEAR'):stage.cost===Infinity&&stun?'HIT!':'TIME’S UP';
 $('info').textContent=stage.name+' · '+score+' / '+stage.goal+' cows · '+Math.ceil(time)+'s left';
 $('tips').textContent=paused?'Choosing a level restarts the round':win?(final?'All ten farms cleared. Replay any level.':'Up next · '+stages[level+1].name+' · '+stages[level+1].goal+' cows in '+stages[level+1].seconds+'s · '+(stages[level+1].cost===Infinity?'One hit ends the run':'Hits cost '+stages[level+1].cost+'s')):'Follow the yellow arrow and brake over a cow.';
 $('go').textContent=paused?'RESUME':win&&!final?'NEXT LEVEL':win?'REPLAY FINAL':'TRY AGAIN';
 $('go').onclick=paused?play:()=>{choose(win&&!final?level+1:level);play()};
}
choose(Math.min(cleared,stages.length-1));
$('pause').onclick=()=>stop('paused');
onblur=()=>{if(mode==='play'||mode==='count')stop('paused')};
const keyName=e=>e.key?.startsWith('Arrow')?e.key:e.code;
onkeydown=e=>{
 if($('stats').open)return;
 if(mode==='play'&&e.code==='Space'){
  e.preventDefault();if(!e.repeat)sprint();return;
 }
 if(mode==='play' && keyName(e)?.startsWith('Arrow'))e.preventDefault();
 if(e.code==='Escape'&&!e.repeat){
  if(mode==='play'||mode==='count')stop('paused');else if(mode==='paused')play();
 }
 keys.add(keyName(e));
};
onkeyup=e=>keys.delete(keyName(e));
const canvas=renderer.domElement;
// Only the steering pointer owns movement. A second thumb can boost.
for(const surface of [pad,canvas]){
 function steer(e){
  if(!drag||drag.id!==e.pointerId)return;
  const x=e.clientX-drag.x,y=e.clientY-drag.y;
  const radius=pad.clientWidth*.29||48;
  const length=Math.hypot(x,y),scale=Math.max(radius,length);
  dx=x/scale;dz=y/scale;
  knob.style.transform='translate('+dx*radius+'px,'+dz*radius+'px)';
  if(length<radius*.09)dx=dz=0;
 }
 surface.onpointerdown=e=>{
  if(mode!=='play'||drag)return;
  if(e.pointerType==='touch')document.body.classList.add('touch');
  surface.setPointerCapture(e.pointerId);
  const rect=pad.getBoundingClientRect();
  drag={id:e.pointerId,x:surface===pad?rect.left+rect.width/2:e.clientX,
   y:surface===pad?rect.top+rect.height/2:e.clientY};
  steer(e);
 };
 surface.onpointermove=steer;
 surface.onlostpointercapture=surface.onpointerup=surface.onpointercancel=e=>{
  if(drag?.id===e.pointerId)releaseStick();
 };
}
const pressed=(a,b)=>Number(keys.has(a)||keys.has(b));
function update(dt){
 chainTime=Math.max(0,chainTime-dt);
 if(!chainTime)combo=0;
 if(noticeTime>0){noticeTime-=dt;if(noticeTime<=0)$('notice').hidden=true}
 if(survival)for(const c of cows)if(!c.root.visible)replenish(c);
 time=Math.max(0,time-dt);stun=Math.max(0,stun-dt);
 const x=dx+pressed('KeyD','ArrowRight')-pressed('KeyA','ArrowLeft');
 const z=dz+pressed('KeyS','ArrowDown')-pressed('KeyW','ArrowUp');
 if(cooldown>0)cooldown=Math.max(0,cooldown-dt);
 const speed=(cooldown>recharge-duration?15:9)/Math.max(1,Math.hypot(x,z));
 const p=ship.position;
 if(stun<=0){
  vx+=(speed*x-vx)*(1-Math.exp(-11*dt));vz+=(speed*z-vz)*(1-Math.exp(-11*dt));
 }
 p.x=clamp(p.x+vx*dt);p.z=clamp(p.z+vz*dt);
 for(const m of mills){
  const a=p.x-m.x,b=p.z-m.z,d=Math.hypot(a,b);
  if(d<2.3&&stun<=0){
   hit();buzz(85);stun=.45;vx=8*a/(d||1);vz=8*b/(d||1);time=Math.max(0,time-stage.cost);
  }
 }
 saucer.rotation.z=-vx*.032;saucer.rotation.x=vz*.032;
 let nearest=null,distance=Infinity;
 elapsed+=dt;
 directTeam(dt);
 for(let i=0;i<stage.drones;i++){
  const drone=patrols[i];

  const a=p.x-drone.position.x,b=p.z-drone.position.z,d=Math.hypot(a,b);
  if(stun<=0&&d<2.05){
   disengage(drone.brain);hit();buzz(85);stun=.52;vx=8*a/(d||1);vz=8*b/(d||1);time=Math.max(0,time-stage.cost);
  }
 }
 if(time<=0){stop('end');return}
 for(const c of cows){
  if(!c.root.visible)continue;
  const q=c.root.position,a=q.x-p.x,b=q.z-p.z,d=Math.hypot(a,b);
  if(d<distance){nearest=q;distance=d}
  if(d<1.55&&stun<=0){
   if(!c.lift)cue("lift");c.lift+=dt*1.5;q.x-=a*dt*6;q.z-=b*dt*6;c.body.rotation.y+=dt*7;
   if(c.lift>=1){cue("catch");buzz(25);score++;addCapture();c.root.visible=false;continue}
  }else{
   c.lift=Math.max(0,c.lift-dt*2);
   c.angle+=Math.sin(elapsed+c.x)*dt;
   if(d<4)c.angle=Math.atan2(a,b);
   const v=(d<4?2.1:.75)*stage.speed;
   q.x=clamp(q.x+Math.sin(c.angle)*dt*v,16);
   q.z=clamp(q.z+Math.cos(c.angle)*dt*v,16);
   if(Math.abs(q.x)>=16||Math.abs(q.z)>=16)c.angle+=Math.PI;
   for(const m of mills){
    const u=q.x-m.x,w=q.z-m.z;
    if(Math.hypot(u,w)<3.1){
     c.angle=Math.atan2(u,w);q.x=m.x+3.12*Math.sin(c.angle);q.z=m.z+3.12*Math.cos(c.angle);
    }
   }
   c.body.rotation.y=c.angle;
  }
  c.body.rotation.z=.44*Math.sin(c.lift*Math.PI);
  c.body.position.y=c.lift*c.lift*(3-2*c.lift)*3.35+.045*Math.abs(Math.sin(t*7));
  c.body.scale.setScalar(1-c.lift*.72);
  c.legs.forEach((l,i)=>l.rotation.x=Math.sin(t*9)*(i===0||i===3?1:-1)*.4);
 }
 beam.material.opacity=distance<1.55?.5:.22;
 $('score').textContent=survival?'W'+wave+' · '+score+' cows · '+Math.ceil(time)+'s':'LV '+(level+1)+'   •   '+score+' / '+stage.goal+'  •  '+Math.ceil(time)+'s'+(stage.cost===Infinity?' · NO HITS':stun?'  −'+stage.cost+'s':'');
 const arrow=$('target');
 if(nearest&&distance>2.6){
  const aim=Math.atan2((nearest.z-p.z)*.78,nearest.x-p.x);
  if(bearing===null)bearing=aim;
  const delta=aim-bearing;
  bearing+=Math.atan2(Math.sin(delta),Math.cos(delta))*(1-Math.exp(-16*dt));
  const radius=Math.min(innerWidth*.31,innerHeight*.29,210);
  const x=Math.cos(bearing)*radius,y=Math.sin(bearing)*radius;
  arrow.style.transform='translate(-50%,-50%) translate('+x+'px,'+y+'px) rotate('+bearing+'rad)';
  arrow.style.opacity=Math.min(1,(distance-2.6)/.8);
 }else{
  arrow.style.opacity='0';bearing=null;
 }
 if(score>=stage.goal||time<=0)stop('end');
}
let last=performance.now();
function frame(now){
 const dt=Math.max(0,Math.min(.2,(now-last)/1000));last=now;
 if(mode==='count')advanceCount(dt);
 else if(mode==='play'){
  if(elapsed>.23)$('count').hidden=true;
  for(let left=dt;left>0&&mode==='play';left-=1/60)update(Math.min(left,1/60));
  paintBoost();animateFX(dt);pointDisplay();
  $('score').classList.toggle('urgent',time<=10);
  mix(mode==='play',Math.hypot(vx,vz),time<=10);
 }
 if(mode==='play'||mode==='intro'){
  t+=dt;saucer.position.y=3.6+.13*Math.sin(t*3);
  for(const m of mills)m.rotor.rotation.z+=dt*.9;
 }
 const p=ship.position;
 if(mode==='intro'){
  camera.position.set(2.4,5.7,camera.aspect<.85?13:10);
  camera.lookAt(0,2.35,0);
 }else{
  const zoom=Math.min(1.6,Math.max(1,.85/camera.aspect));camera.position.set(p.x,13*zoom,p.z+10*zoom);camera.lookAt(p.x,.5,p.z);
 }
 if(shake>0&&mode==='play'){
  camera.position.x+=shake*.44*Math.sin(now*.09);
  camera.position.y+=shake*.24*Math.sin(now*.13);
  shake=Math.max(0,shake-dt);
 }
 renderer.render(scene,camera);requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
