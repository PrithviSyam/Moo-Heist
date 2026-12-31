import {frontier,bosses,specialist,powers} from './frontier.mjs';
import {dayKey,board,tasks,checkIn,finish,route,gifts} from './missions.mjs';
import {cases as packs,sourceCase,exclusive,openCase,casePrice,drawSkin,caseStart,complete,walletKey,restore,buy,loadout,bonus,parts,paints} from './garage.mjs';
import {pacer,batchActors,batchFarm,resolution} from './rendering.mjs';
import {maps,towers,landscapes} from './worlds.mjs';
import {brain,think,steer,disengage} from './enemies.mjs';
import {stats,save,earned,openStats} from './competition.js';
import {audioStart,cue,mix} from './sound.js';
import * as T from 'three';
const $=id=>document.getElementById(id), scene=new T.Scene(), camera=new T.PerspectiveCamera(49,1,.1,150);
import {pilot,settings,season,themes} from './pilot.mjs';
const configKey='moo-pilot-16';
let rawConfig;
try{rawConfig=localStorage.getItem(configKey)}catch{}
const config=settings(rawConfig,matchMedia('(prefers-reduced-motion: reduce)').matches);
const options=config.saver?{...config,quality:'Low',fps:'30',particles:'Off',shadows:false}:config;
const style=season(config.theme);
const [grass,horizon,details,light]=themes[style];
const renderer=new T.WebGLRenderer({antialias:options.quality!=='Low'});
scene.matrixWorldAutoUpdate=false;
const quality=resolution(renderer,options);
document.body.append(renderer.domElement);
function resize(){
 camera.aspect=document.documentElement.clientWidth/document.documentElement.clientHeight;camera.updateProjectionMatrix();
 quality.resize();
}
onresize=resize;resize();
scene.background=new T.Color(0xffbb99);
scene.fog=new T.FogExp2(0xffbc9c,.026);
scene.add(new T.HemisphereLight(0xfff3ec,0xe6b2ed,1.65));
const sun=new T.DirectionalLight(light,2.1);
sun.position.set(-7,10,4);scene.add(sun);
const group=(parent=scene,x=0,y=0,z=0)=>{
 const g=new T.Group();parent.add(g);g.position.set(x,y,z);return g;
};
const cube=new T.BoxGeometry(),sphere=new T.SphereGeometry(1,12,8),smallBall=new T.SphereGeometry(1,6,4),smoothBall=new T.SphereGeometry(1,24,14),cone=new T.CylinderGeometry(.5,1,1,16);
const mats=new Map();
function shape(parent,geo,color,x,y,z,w,h,d,alpha=1){
 const key=color+'-'+alpha;
 if(!mats.has(key))mats.set(key,new T.MeshLambertMaterial({color,flatShading:true,transparent:alpha<1,opacity:alpha,depthWrite:alpha===1}));
 const obj=new T.Mesh(geo,mats.get(key));obj.position.set(x,y,z);obj.scale.set(w,h,d);parent.add(obj);return obj;
}
const box=(p,...a)=>shape(p,cube,...a), ball=(p,...a)=>shape(p,a[4]<.35||p===field?smallBall:a[4]>1.4?smoothBall:sphere,...a);
const white=0xfff6dd,ink=0x292037,pink=0xff8295,red=0xe54339,blue=0x44426a,mint=0x43ffd7;
const disc=new T.CircleGeometry(1,16);
function shadow(p,x,z,r){
 if(!options.shadows)return;
 const mesh=shape(p,disc,0x392035,x,.025,z,r,r*.78,1,.24);
 mesh.rotation.x=-Math.PI/2;
}
let seed=547;
const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
const field=group();
box(field,grass,0,-.2,0,150,.4,150);
for(let i=0;i<80;i++){
 const a=i*2.4,r=34+rand()*17;
 ball(field,[0x91a7c9,0xacbdd9,0x8996b6][i%3],Math.cos(a)*r,-2,Math.sin(a)*r,8,5+rand()*10,9);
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
 box(field,i%3?details:grass,x,.04,z,.18,.08,.09);
 if(i%7===0)ball(field,i%2?details:grass,x,.14,z,.12,.12,.12);
}
for(let side=0;side<4;side++){
 const fence=group(field);fence.rotation.y=side*Math.PI/2;
 box(fence,0xffcb84,0,.58,17.8,36,.17,.14);
 for(let i=-18;i<=18;i+=2)box(fence,0xb8744f,i,.48,17.8,.24,1,.24);
}
const barn=group(field,-8.8,0,-22.5);barn.scale.setScalar(1.42);
box(barn,red,0,2,0,7,4,5);
box(barn,0xbf3932,0,3.95,0,4.8,4.8,4.95).rotation.z=Math.PI/4;
for(const s of [-1,1]){
 box(barn,blue,s*1.9,5.4,0,5.5,.28,5.8).rotation.z=-s*Math.PI/4;
 box(barn,white,s*1.52,1.6,2.57,.23,3.2,.17);
 box(barn,white,0,1.5,2.75,.15,4,.13).rotation.z=s*.8;
}
box(barn,0x932f42,0,1.5,2.54,2.9,3,.1);
box(barn,white,0,3.1,2.6,3.3,.2,.2);
if(style==='Halloween'){
 for(const x of [-14,-10,-5,4,11,15]){
  ball(field,0xff821c,x,.52,-17,.75,.55,.66);
  box(field,0x365531,x,1.11,-17,.17,.34,.17);
  for(const dir of [-1,1])box(field,ink,x+dir*.26,.62,-16.4,.14,.16,.1);
  box(field,ink,x,.36,-16.4,.39,.09,.12);
 }
}
if(style==='Cyberpunk'||style==='Midnight'){
 const neon=style==='Cyberpunk'?0xff50d7:0xbde7ff;
 for(const dir of [-1,1]){
  box(barn,neon,dir*1.9,5.38,2.94,5.5,.16,.1).rotation.z=-dir*Math.PI/4;
  for(let x=-17;x<=17;x+=2)ball(field,neon,x,1.04,17.8*dir,.13,.13,.13);
 }
}
// Batch repeated scenery into instanced draw calls.
const farm=group(),syncFarm=batchFarm(field,farm);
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
 ball(rotor,0xffba35,0,0,.13,.33,.33,.3);mills.push({x,z,rotor,model:m});
}
const ship=group(),saucer=group(ship,0,3.6);
shadow(ship,0,0,1.42);
const rim=ball(saucer,blue,0,0,0,1.67,.47,1.67);
const hull=ball(saucer,0xc21a3c,0,.14,0,1.55,.43,1.55);
ball(saucer,0x84f8ff,0,.58,0,.9,.92,.9,.32);
ball(saucer,0x74f866,0,.78,.1,.57,.55,.53);
for(let s of [-1,1])ball(saucer,ink,s*.23,.86,.56,.105,.17,.09);
const lamps=[];
for(let i=0;i<12;i++)lamps.push(ball(saucer,i%2?mint:0xffda3e,1.52*Math.cos(i*Math.PI/6),0,1.52*Math.sin(i*Math.PI/6),.135,.105,.135));
for(const part of [rim,hull,...lamps])part.material=part.material.clone();
const halo=new T.Mesh(new T.TorusGeometry(1.85,.045,6,56),new T.MeshBasicMaterial({color:0xffdf69}));
halo.rotation.x=Math.PI/2;halo.visible=false;saucer.add(halo);
const shield=ball(ship,0x49efed,0,3.9,0,2,2,2,.14);shield.visible=false;
const beam=shape(ship,cone,mint,0,1.7,0,1.5,3.4,1.5,.22);
const ring=shape(ship,new T.TorusGeometry(1.45,.055,6,48),mint,0,.08,0,1,1,1);ring.rotation.x=Math.PI/2;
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
 const coat=[body.children[0],body.children[2]];
 coat.forEach(o=>o.material=o.material.clone());
 cows.push({coat,root,body,legs,x,z,angle:rand()*6,lift:0});
}
let mode='intro',time=60,score=0,vx=0,vz=0,stun=0,drag=null,dx=0,dz=0,t=0;
const keys=new Set(),clamp=(v,r=16.5)=>Math.max(-r,Math.min(r,v));
const touch=navigator.maxTouchPoints>0||matchMedia('(pointer: coarse)').matches;
document.body.classList.toggle('touch',touch);
const pad=$('pad'),knob=$('knob'),boost=$('boost'),full=$('full');
let cooldown=0;
let recharge=5;const duration=.8;
function buzz(ms){
 if(touch && navigator.vibrate) navigator.vibrate(ms);
}
function textIfChanged(el,value){
 if(el.textContent!==value)el.textContent=value;
}
let lastBoost=-1;
function paintBoost(){
 if(lastBoost===cooldown)return;
 lastBoost=cooldown;
 const active=cooldown>recharge-duration;
 boost.classList.toggle('active',active);
 boost.style.setProperty('--fill',(active?100:(1-cooldown/recharge)*100)+'%');
 textIfChanged($('charge'),active?'GO!':cooldown>0?Math.ceil(cooldown)+'s':'BOOST');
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
 ['Sunny Farm',6,48,0xffbb99,1,0,2],
 ['Harvest Road',8,46,0x8fdcfe,1.08,1,2],
 ['Pine Hollow',9,44,0xff997a,1.15,2,2],
 ['Dust Basin',11,43,0xb496f3,1.22,2,2],
 ['Frost Peak',12,42,0x393767,1.3,3,2],
 ['Beacon Bay',12,40,0xee7892,1.36,4,3],
 ['Radar Ridge',13,40,0x56b7b3,1.42,4,3],
 ['Ironworks',13,38,0xe9684a,1.48,5,4],
 ['Night Watch',14,37,0x262651,1.54,5,5],
 ['Area 51',14,26,0x941841,1.6,6,Infinity],
 ...frontier.map(([name,,,sky,,goal,seconds,n,cost],i)=>[name,goal,seconds,sky,1.24+i*.034,n,cost])
].map(([name,goal,seconds,sky,speed,drones,cost])=>({name,goal,seconds,sky,speed,drones,cost}));
const lanes=[-8,6,-2,-11,4,12];
// Late patrols take independent legs across the field. Ease into each new heading.
function nextLeg(drone){
 const route=drone.userData,p=drone.position;
 let x,z;
 do{
  x=Math.random()*30-15;z=Math.random()*30-15;
 }while(Math.hypot(x-p.x,z-p.z)<9);
 Object.assign(route,{x,z,speed:4.3+(Math.min(level,9)-7)*.75+Math.random()*3.4});
}
let arena=0,enemyClock=0;
const effects=[0,0,0,0],powerColors=[0x8b61ff,0x24dafa,0xff53ca,0x74ff72];
const pickups=powers.map((name,i)=>{
 const item=group(),color=powerColors[i];
 const core=new T.Mesh(new T.OctahedronGeometry(.6),new T.MeshBasicMaterial({color}));
 item.add(core);core.position.y=1.35;
 shape(item,new T.TorusGeometry(.95,.075,5,20),color,0,.12,0,1,1,1).rotation.x=Math.PI/2;
 return item;
});
function resetField(){
 effects.fill(0);enemyClock=0;
 pickups.forEach((o,i)=>{
  o.visible=arena>=10&&!special&&(i===arena%4||i===(arena+1)%4);
  o.position.set(i%2?10:-10,0,i<2?-11:11);
 });
 for(const [i,c] of cows.entries()){
  c.rare=arena>=10&&!special&&i===arena%14?1+arena%3:0;
  c.coat.forEach(o=>o.material.color.setHex([white,0xffbf15,0x8eff23,0xbc50ff][c.rare]));
 }
}
function tickPowers(dt,p){
 for(let i=0;i<4;i++){
  effects[i]=Math.max(0,effects[i]-dt);
  const o=pickups[i];if(!o.visible)continue;
  o.rotation.y=elapsed*2;
  if(Math.hypot(o.position.x-p.x,o.position.z-p.z)<1.55){
   effects[i]=[5,4,7,5][i];o.visible=false;announce(powers[i]+' active');buzz(25);
  }
 }
 shield.visible=!!shieldLeft||effects[3]>0;
 const reach=gear.reach*(effects[2]?1.75:1);
 ring.scale.setScalar(reach/1.55);beam.scale.x=beam.scale.z=1.5*reach/1.55;
 return reach;
}
const colors={Sniper:0xff275e,Blink:0xaf73ff,EMP:0x27ffff,Swarm:0xffa011,Hunter:0xff405c,Interceptor:0xab71ff,Guardian:0x00e8ce,Patrol:0xffa530};
function rankNow(){return survival?Math.min(10,3+wave):Math.min(10,level+1)}
function assignRole(drone,i){
 drone.brain=brain(rankNow(),i);
 const role=specialist(arena,i);
 if(role)Object.assign(drone.brain,{role,next:enemyClock+3+i,until:0});
 drone.marker.visible=false;
 drone.wings.visible=role==='Swarm';
 drone.shell.material.color.setHex(role?colors[role]:red);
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
 drone.shell=ball(drone,red,0,3.45,0,1,.48,.8);
 drone.shell.material=drone.shell.material.clone();
 drone.marker=shape(scene,new T.TorusGeometry(1.85,.09,6,30),0xff315e,0,.18,0,1,1,1);
 drone.marker.rotation.x=Math.PI/2;drone.marker.visible=false;
 drone.wings=group(drone);
 for(const s of [-1,1])ball(drone.wings,0xffab19,s*1.75,3.45,0,.49,.3,.5);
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
function directTeam(dt,paint=true){
 const team=stage.drones===patrols.length?patrols:patrols.slice(0,stage.drones),rank=rankNow();
 const world={player:ship.position,vx,vz,rank,team,herd:cows,elapsed,mills};
 const alerts=[];
 for(const [i,d] of team.entries()){
  const b=d.brain;
  if(specialist(arena,i)){
   const p=ship.position,r=d.position,m=d.marker;
   positionDrone(d,i,dt);
   const range=Math.hypot(r.x-p.x,r.z-p.z);
   if(b.role==='Swarm'){
    d.wings.rotation.y=enemyClock*2;
    if(!effects[0]&&range<10){r.x+=(p.x-r.x)*dt*.44;r.z+=(p.z-r.z)*dt*.44}
   }
   if(enemyClock>=b.next&&!effects[0]&&b.role!=='Swarm'){
    b.next=enemyClock+6;b.until=enemyClock+1.35;
    const blink=b.role==='Blink';
    m.position.set(clamp(p.x+(blink?Math.sign(vx||1)*4:0)),.18,clamp(p.z+(blink?Math.sign(vz||1)*3:0)));
    if(b.role==='EMP')m.position.set(r.x,.18,r.z);
    m.scale.setScalar(b.role==='EMP'?2.5:1);m.visible=true;
   }
   if(m.visible){
    alerts.push(b.role+' lock');
    if(enemyClock>=b.until){
     m.visible=false;
     const dist=Math.hypot(p.x-m.position.x,p.z-m.position.z);
     if(b.role==='Blink')r.set(m.position.x,0,m.position.z);
     if(b.role==='EMP'&&dist<4.63&&!effects[3]){cooldown=recharge;announce('EMP · Boost offline')}
     if(b.role==='Sniper'&&dist<1.85&&!stun&&!effects[3]&&!effects[0]){hit();chargeHit();stun=.5}
    }
   }
   continue;
  }
  if(effects[0]){positionDrone(d,i,dt);continue}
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
 if(!paint)return;
 const tag=$('danger');
 tag.hidden=!alerts.length;
 if(alerts.length)textIfChanged(tag,alerts.length===2?'Two drones closing in':alerts[0]);
}
let rawWallet;
try{rawWallet=localStorage.getItem(walletKey)}catch{}
const wallet=restore(rawWallet);
let drill=null;
let pending=0,runChain=0;
let gear=loadout(wallet),earnedCoins=0,shieldLeft=0,blocked=false;
function balance(){
 $('bank').textContent=wallet.coins;
 $('funds').textContent=wallet.coins+' coins';
 $('loot').textContent=drill?' · Practice':'  ·  +'+earnedCoins+' coins'+(pending?' · '+pending+' pending':'')+(shieldLeft?'  ·  Shield':'');
}
function storeWallet(){
 balance();
 try{localStorage.setItem(walletKey,JSON.stringify(wallet))}catch{
  $('storage').hidden=false;
 }
}
function reward(value){
 value+=pending;pending=0;earnedCoins+=value;balance();
}
function configure(){
 gear=loadout(wallet);recharge=gear.recharge;shieldLeft=gear.shield;
 halo.visible=wallet.skin===caseStart+4;
 const paint=paints[wallet.skin];
 hull.material.color.setHex(paint[1]);rim.material.color.setHex(paint[2]);
 lamps.forEach((lamp,i)=>lamp.material.color.setHex(i%2?paint[3]:0xffda3e));
 const scale=gear.reach/1.55;
 ring.scale.set(scale,scale,scale);
 beam.scale.x=beam.scale.z=1.5*scale;
 shield.visible=!!shieldLeft;
 balance();
}
function chargeHit(){
 if(drill==="assist"){announce("Practice · No time lost");return}
 if(shieldLeft){
  shieldLeft=0;shield.visible=false;blocked=true;balance();announce('Shield used · No time lost');
 }else{blocked=false;time=Math.max(0,time-stage.cost)}
}
let prize=null,pack=packs[0];
const crateSelect=$('crateSelect');
packs.forEach((c,i)=>crateSelect.add(new Option(c.name+' Case',i)));
crateSelect.onchange=()=>{
 pack=packs[crateSelect.selectedIndex];prize=null;buildStrip();shopRows();
};
function shopRows(){
 const cases=$('caseTab').getAttribute('aria-pressed')==='true';
 $('crate').hidden=!cases;
 if(cases){
  if(!$("strip").children.length)buildStrip();
  const full=complete(wallet,pack);
  $('openCase').disabled=full||wallet.coins<casePrice;
  $('openCase').textContent=full?'Collection complete':'Open case · '+casePrice+' coins';
  $('prize').textContent=prize?paints[prize.id][6]+' · '+paints[prize.id][0]+(prize.duplicate?' · Duplicate ×'+wallet.copies[prize.id]:' unlocked'):pack.items[4][0]+' · 1% chance';
  $('wear').hidden=!prize||wallet.skin===prize.id;
  $('need').textContent=!full&&wallet.coins<casePrice?'Earn '+(casePrice-wallet.coins)+' more coins':'';
 }
 const panel=$('catalog');
 panel.replaceChildren();
 const skins=cases||$('paintTab').getAttribute('aria-pressed')==='true';
 $('classic').checked=wallet.classic;
 $('shopHint').textContent=cases?'One skin per case. Fixed odds on every opening. Duplicates stack in your collection. No refunds.':skins?'Paint changes the hull, rim and lights. No speed advantage.':'Each purchase activates Upgraded mode. Classic keeps your purchases stored.';
 (skins?paints:parts).forEach((item,i)=>{
  if(cases?sourceCase(i)!==pack:skins&&i>=exclusive&&!sourceCase(i))return;
  const row=document.createElement('div'),desc=document.createElement('div'),name=document.createElement('b'),detail=document.createElement('small'),button=document.createElement('button');
  const owned=skins&&wallet.owned.includes(i),tier=wallet.levels[i];
  const cost=skins?item[4]:item[2][tier];
  name.textContent=item[0];
  detail.textContent=skins&&i>=caseStart?(cases?'':sourceCase(i).name+' · ')+item[6]+' · '+item[5]+'%'+(owned?' · Owned ×'+(wallet.copies[i]||1):''):skins?(owned?'Owned':'Paint scheme'):item[1]+' · '+tier+'/'+item[2].length;
  desc.append(name,detail);
  if(skins){
   const swatch=document.createElement('i');
   item.slice(1,4).forEach((v,j)=>swatch.style.setProperty('--c'+j,'#'+v.toString(16).padStart(6,'0')));
   row.append(swatch);
  }
  button.textContent=owned?(wallet.skin===i?'Equipped':'Equip'):cost==null?(skins?'Case only':'Max'):(skins?'Buy ':'Upgrade ')+cost;
  button.disabled=owned?wallet.skin===i:cost==null||wallet.coins<cost;
  button.onclick=()=>{
   if(!buy(wallet,skins?'skin':'part',i))return;
   storeWallet();configure();shopRows();
  };
  row.append(desc);
  if(!cases)row.append(button);panel.append(row);
 });
}
for(const id of ['paintTab','partTab','caseTab'])$(id).onclick=()=>{
 for(const k of ['paintTab','partTab','caseTab'])$(k).setAttribute('aria-pressed',id===k);
 shopRows();
};
const tiers=['#79d6ba','#579aff','#bd77ff','#ff5774','#ffcc43'];
let spin=null;
function buildStrip(result){
 const strip=$('strip');
 strip.replaceChildren();
 const hex=n=>'#'+n.toString(16).padStart(6,'0');
 for(let i=0;i<(result?42:9);i++){
  const id=result?(i===37?result.id:drawSkin(Math.random,pack)):pack.offset+i%5;
  const [name,hull,rim,light]=paints[id];
  const card=document.createElement('article');
  card.style.setProperty('--tier',tiers[id-pack.offset]);
  card.innerHTML=`<svg viewBox="0 0 100 62">
   <ellipse cx="50" cy="41" rx="42" ry="15" fill="${hex(rim)}"/>
   <ellipse cx="50" cy="36" rx="41" ry="13" fill="${hex(hull)}"/>
   <path d="M29 32a21 21 0 0 1 42 0Q50 41 29 32" fill="#82eaf3" stroke="#dcffff"/>
   <ellipse cx="50" cy="26" rx="10" ry="9" fill="#92db58"/>
   <path d="M45 25v3m10-3v3" stroke="#132439" stroke-width="3"/>
   <path d="M17 40l1 1m14 4h1m16 2h1m16-2h1m14-4h1" stroke="${hex(light)}" stroke-width="5" stroke-linecap="round"/>
   ${id===caseStart+4?'<ellipse cx="50" cy="9" rx="23" ry="5" stroke="#ffdf69" stroke-width="3" fill="none"/>':''}
   </svg>${name}`;
  strip.append(card);
 }
 strip.style.transform='translateX(-459px)';
}
$('openCase').onclick=()=>{
 if(spin)return;
 const result=openCase(wallet,Math.random,pack);
 if(!result)return;
 storeWallet();
 crateSelect.disabled=true;buildStrip(result);
 const strip=$('strip'),winner=strip.children[37];
 const end='translateX(-'+(winner.offsetLeft+winner.offsetWidth/2)+ 'px)';
 $('wear').hidden=$('openCase').hidden=true;
 $('skipRoll').hidden=false;
 $('prize').textContent='Opening…';
 for(const tab of $('garage').querySelectorAll('nav button'))tab.disabled=true;
 const reduced=config.motion;
 spin=strip.animate([{transform:strip.style.transform},{transform:end}],{duration:reduced?0:4300,easing:'cubic-bezier(.12,.64,.18,1)',fill:'forwards'});
 spin.onfinish=()=>{
  strip.style.transform=end;spin.cancel();spin=null;crateSelect.disabled=false;
  winner.classList.add('winner');
  if(!reduced){
   $('reel').animate([{boxShadow:'0 0 28px '+tiers[result.id-pack.offset]},{boxShadow:'0 0 0 transparent'}],{duration:900});
   winner.animate([{transform:'scale(.88)'},{transform:'scale(1.06)'},{transform:'scale(1)'}],{duration:380});
  }
  prize=result;
  $('openCase').hidden=false;$('skipRoll').hidden=true;
  for(const tab of $('garage').querySelectorAll('nav button'))tab.disabled=false;
  shopRows();
 };
};
$('skipRoll').onclick=()=>spin?.finish();
$('wear').onclick=()=>{
 if(prize&&buy(wallet,'skin',prize.id)){storeWallet();configure();shopRows()}
};
$('classic').onchange=()=>{
 wallet.classic=$('classic').checked;storeWallet();configure();
};
$('garageBtn').onclick=()=>{shopRows();$('garage').showModal()};
$('garage').onclose=()=>{spin?.finish();choose(level,survival,special)};
const tokens=[];
const coinMesh=new T.CylinderGeometry(.43,.43,.14,14);
for(let j=0;j<5;j++){
 const token=group(scene);
 shape(token,coinMesh,0xffae13,0,0,0,1,1,1).rotation.x=Math.PI/2;
 box(token,white,0,0,0,.11,.48,.19);
 tokens.push(token);
}
function placeToken(token,j){
 const spots=[[4,4],[-4,-6],[10,-12],[-13,8],[1,13]];
 const [x,z]=spots[j];
 token.position.set(x,1,z);token.visible=true;
}
function collect(){
 for(const [i,token] of tokens.entries()){
  if(!token.visible)continue;
  token.rotation.y=elapsed*2.8+i;token.position.y=1+.16*Math.sin(elapsed*3+i);
  if(Math.hypot(token.position.x-ship.position.x,token.position.z-ship.position.z)<1.32){
   token.visible=false;pending+=2;balance();announce(survival?'+2 · Complete this wave':'+2 · Bank on victory');
  }
 }
}

const displayShip=saucer.clone(true);
displayShip.traverse(m=>{if(m.isMesh)m.material=m.material.clone()});
const syncActors=batchActors(scene,[ship,...cows.map(c=>c.root),...mills.map(m=>m.model),...patrols]);
const saveKey='moo-heist-campaign-v1';
let cleared=0,level=0,stage,elapsed=0;
try{cleared=Number(localStorage.getItem(saveKey))||0}catch{}
if(!Number.isInteger(cleared)||cleared<0||cleared>stages.length)cleared=0;
// Reuse meshes so repeated captures and boosts never grow the scene.
const flecks=new T.InstancedMesh(new T.OctahedronGeometry(1),new T.MeshBasicMaterial(),128);
flecks.frustumCulled=false;flecks.count=0;scene.add(flecks);
const sparks=Array.from({length:128},()=>({life:0}));
const matrix=new T.Matrix4(),tint=new T.Color();
let cursor=0,shake=0,hits=0,countdown=0;
const reduced=config.motion;
function emit(x,y,z,life,color,size,up){
 if(options.particles==="Off"||options.particles==="Light"&&Math.random()<.5)return;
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
 flecks.count=n;
 if(n){flecks.instanceMatrix.needsUpdate=true;flecks.instanceColor.needsUpdate=true}
}
function record(win=false){
 const key=(wallet.classic?'moo-record-v1-':'moo-gear-v1-')+level;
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

let special=null;
let survival=false,points=0,combo=0,chainTime=0,wave=1,previousLevel=0;
let before=[],noticeTime=0;
const selectionKey='moo-survival-map-v1';
let survivalMap=0;
try{
 const saved=Number(localStorage.getItem(selectionKey));
 if(Number.isInteger(saved)&&saved>=0&&saved<maps.length)survivalMap=saved;
}catch{}
const mapLabel=i=>maps[i][0];
const boardKey=()=> (wallet.classic?'':'gear-')+(survival?'map-'+survivalMap:String(level+1));
const picker=$('mapSelect');
maps.forEach((_,i)=>picker.add(new Option((i+1)+' / '+maps.length+' · '+mapLabel(i),String(i))));
function selectMap(i){
 if(!survival||!['intro','end'].includes(mode))return;
 survivalMap=(i+maps.length)%maps.length;
 try{localStorage.setItem(selectionKey,String(survivalMap))}catch{}
 choose(7,true);
}
picker.onchange=()=>selectMap(picker.selectedIndex);
$('prevMap').onclick=()=>selectMap(survivalMap-1);
$('nextMap').onclick=()=>selectMap(survivalMap+1);
function announce(text){
 $('notice').textContent=text;noticeTime=2.2;$('notice').hidden=false;
}
function track(){
 const newly=earned().filter(name=>!before.includes(name));
 if(newly.length){announce('★ '+newly.join(' · '));before=earned()}
 save();
}
let shownPoints=-1,shownCombo=-1;
const formatPoints=new Intl.NumberFormat('en-US');
function pointDisplay(){
 if(shownPoints===points&&shownCombo===combo){
  if(combo)$('chain').style.transform='scaleX('+chainTime/4+')';
  return;
 }
 shownPoints=points;shownCombo=combo;
 $('points').textContent=formatPoints.format(points)+' pts'+(combo?'  ·  ×'+combo:'');
 $('chain').style.transform='scaleX('+chainTime/4+')';
}
function addCapture(){
 combo=chainTime>0?Math.min(5,combo+1):1;chainTime=4;
 points+=100*combo;
 runChain=Math.max(runChain,combo);
 if(survival&&!special){
  time=Math.min(45,time+Math.max(1,3-.25*(wave-1)));

  if(score%5===0){
   reward(8);
   wave++;patrols.slice(0,stage.drones).forEach(assignRole);stage.speed=Math.min(1.95,1+.1*wave);
   if(stage.drones<patrols.length){
    const i=stage.drones++,d=patrols[i];d.visible=true;
    launchDrone(d,i);
    if(d.position.distanceTo(ship.position)<7)d.position.multiplyScalar(-1);
   }
   announce('Wave '+wave+' · '+stage.drones+' drones');
  }
 }
 pointDisplay();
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
 if(!win)pending=0;
 const id=boardKey(),prior=stats.high[id]||0;
 if(survival){
  stats.high.survival=Math.max(stats.high.survival||0,points);
  stats.runs++;stats.longest=Math.max(stats.longest,elapsed);
 }else if(win){
  reward(bonus(time,hits,level));stats.wins++;if(!hits)stats.clean++;
  points+=Math.floor(time)*10+(hits?0:250);
 }else stats.losses++;
 if(survival||win)stats.high[id]=Math.max(prior,points);
 const fresh=earned().filter(name=>!before.includes(name));
 track();
 $('result').textContent=points+' pts · '+(points>prior&&(survival||win)?'New best!':'Best '+(stats.high[id]||0))+(fresh.length?' · ★ '+fresh.join(', '):'');
}
$('profile').onclick=openStats;
$('switchMode').onclick=()=>choose(survival?previousLevel:7,!survival);

const worldMap=landscapes({scene,group,box,ball,shape,cone,light:options.particles==="Light",reduced:reduced||options.particles==="Off"});
let bearing=null;
const training=$('training'),drillMap=$('drillMap'),rules=$('drillRules');
const canTrain=i=>Number.isInteger(i)&&i>=0&&i<stages.length&&(!bosses[i]||i<=cleared);
function refreshDrills(){
 drillMap.replaceChildren();
 stages.forEach((stage,i)=>{
  const label=(i+1)+' · '+maps[i][0];
  const option=new Option(label+(canTrain(i)?(bosses[i]?' / '+bosses[i]:''):' · Locked until level '+i+' is cleared'),i);
  option.disabled=!canTrain(i);drillMap.add(option);
 });
}
function briefing(){
 const i=drillMap.selectedIndex,stage=stages[i];
 $('brief').textContent=stage.goal+' cows in '+stage.seconds*(rules.selectedIndex?1:2)+'s · '+maps[i][1];
}
drillMap.onchange=rules.onchange=briefing;
$('train').onclick=()=>{
 refreshDrills();drillMap.selectedIndex=canTrain(arena)?arena:previousLevel;
 $('report').hidden=true;briefing();training.showModal();
};
$('launchDrill').onclick=()=>{
 if(!canTrain(drillMap.selectedIndex))return;
 training.close();choose(drillMap.selectedIndex,false,null,rules.selectedIndex?'standard':'assist');play();
};
function choose(i,endless=false,flight=null,practice=null){
 if(practice&&!canTrain(i))return;
 drill=practice;
 special=flight;
 $('missionBtn').hidden=false;
 $('payout').hidden=true;
 survival=endless;level=i;
 runChain=earnedCoins=pending=0;blocked=false;configure();tokens.forEach(placeToken);
 refreshPilot();$('modeName').textContent=special?'Daily flight':survival?'Survival':'Campaign';
 for(const k of ['garageBtn','locker','prefs'])$(k).hidden=false;
 $('loadout').textContent=wallet.classic?'Classic':'Upgraded';
 if(!survival&&!drill)previousLevel=i;
 points=combo=chainTime=noticeTime=0;wave=1;before=earned();pointDisplay();
 $('notice').hidden=true;$('danger').hidden=true;
 $('levels').hidden=survival;
 $('mapPicker').hidden=!!special||!survival;picker.selectedIndex=survivalMap;
 $('switchMode').textContent=survival?'Campaign':'Endless Survival';
 $('result').textContent=survival?'Map best · '+(stats.high[boardKey()]||0):'Best score · '+(stats.high[boardKey()]||0);
 bearing=null;$('target').style.opacity='0';
 level=i;stage=survival?{name:'Survival',seconds:30,goal:Infinity,speed:1.1,sky:0x78cadb,drones:2,cost:4}:stages[i];mode='intro';
 if(special){
  stage.goal=special.goal;stage.seconds=special.seconds;
  tokens.forEach(t=>t.visible=false);
 }
 if(drill){
  tokens.forEach(t=>t.visible=false);
  if(drill==='assist')stage={...stage,seconds:stage.seconds*2,cost:0};
 }
 hits=shake=countdown=0;record();
 for(const f of sparks)f.life=0;
 flecks.count=0;$('meter').hidden=true;$('score').classList.remove('urgent');
 textIfChanged($('score'),'LV '+(i+1)+' · 0 / '+stage.goal+' · '+stage.seconds+'s');
 const map=special?special.map:survival?survivalMap:i;
 arena=map;resetField();
 farm.visible=map<2;
 towers(map).forEach(([x,z],j)=>{
  const m=mills[j];m.x=x;m.z=z;m.model.position.set(x,0,z);m.model.visible=map<2;
 });
 worldMap.enter(map,survival);$('weather').hidden=true;
 const sky=map<2?horizon:maps[map][3];scene.background.set(sky);scene.fog.color.set(sky);
 sun.intensity=[2.1,2.3,1.9,1.45,.95,1.8,2.2,1.65,.92,1.25][map]??1.85;
 ship.position.set(0,0,0);saucer.rotation.set(0,0,0);
 beam.material.opacity=.22;
 cooldown=0;paintBoost();elapsed=0;time=stage.seconds;score=vx=vz=stun=0;
 patrols.forEach((d,j)=>{d.visible=j<stage.drones;launchDrone(d,j)});
 const placed=[];
 for(const c of cows){
  c.root.visible=true;c.root.position.set(c.x,0,c.z);
  if(i>=5&&c===cows[0]){
   const [x,z]=[[7,4],[-7,2],[5,-11],[-5,-12],[12,12]][i%5];
   c.root.position.set(x,0,z);
  }
  if(survival||i>0){
   const q=c.root.position;
   const safe=(x,z)=>Math.abs(x)<16.5&&Math.abs(z)<16.5&&
    (i<5||Math.hypot(x,z)>4.1)&&mills.every(m=>Math.hypot(x-m.x,z-m.z)>3.15)&&
    placed.every(o=>Math.hypot(x-o.x,z-o.z)>2);
   if(!safe(q.x,q.z)){
    for(let n=1;n<400;n++){
     const x=q.x+.55*Math.sqrt(n)*Math.cos(n*2.4),z=q.z+.55*Math.sqrt(n)*Math.sin(n*2.4);
     if(safe(x,z)){q.set(x,0,z);break}
    }
   }
   placed.push(q);
  }
  c.lift=0;c.body.rotation.z=0;
  c.angle=c.x*.9;c.body.rotation.y=0;c.body.position.y=0;c.body.scale.setScalar(1);
 }
 $('title').innerHTML='MOO <span>HEIST</span>';
 $('info').textContent=(i+1)+' · '+maps[i][0]+'  —  '+stage.goal+' cows in '+stage.seconds+'s';
 $('tips').textContent=i===0?(touch?'Drag the stick · Tap BOOST · Hover over cows':'Arrow keys or WASD · Space to boost · Hover over cows'):maps[i][1];
 $('go').textContent='START LEVEL '+(i+1);
 if(survival){
  $('record').textContent='Longest flight · '+stats.longest.toFixed(1)+'s';
  textIfChanged($('score'),'Wave 1 · 0 cows · 30s');
  $('info').textContent='Survival · 30s · Hits cost 4s';
  $('tips').textContent=map===0?'Catches add time · Next wave every 5 cows':map===9?'Dodge the red strike zone · A hit costs 4s':maps[map][1];
  $('go').textContent='START SURVIVAL';
 }
 if(special){
  $('record').textContent='Daily flight · '+mapLabel(map);
  $('info').textContent=stage.goal+' cows in '+stage.seconds+'s';
  $('result').textContent='Fixed timer · Two drones · Hits cost 4s';
  $('go').textContent='FLY DAILY';
 }
 if(!survival&&i>=10)$('tips').textContent=maps[i][1]+' · '+specialist(i,0);
 if(!survival&&bosses[i])$('modeName').textContent='Boss · '+bosses[i];
 $('go').onclick=play;
 showLevels();
}
function showLevels(){
 $('levels').replaceChildren();
 stages.forEach((item,i)=>{
  const b=document.createElement('button');
  b.disabled=i>cleared;b.textContent=(i<cleared?'✓':'')+(i+1);
  b.classList.toggle('bossLevel',!!bosses[i]);
  b.title=maps[i][0]+(b.disabled?' (locked)':'');
  b.setAttribute('aria-pressed',i===level);
  b.onclick=()=>choose(i);$('levels').append(b);
 });
 const grid=$('levels'),focus=grid.children[level];
 if(focus&&!grid.hidden)grid.scrollTop=focus.offsetTop-grid.children[0].offsetTop-16;
}
function play(){
 if($('breakMenu').open)$('breakMenu').close();
 audioStart();
 if(mode!=='paused'){countdown=3;cue('tick')}
 $('count').hidden=!countdown;$('count').textContent=Math.ceil(countdown);
 clearInput();last=performance.now();mode=countdown?'count':'play';$('menu').hidden=true;$('hud').hidden=false;
}
function cancelRun(restart){
 if(mode!=='paused')return;
 $('breakMenu').close();
 if(restart){
  choose(level,survival,special,drill);
  play();
 }else {choose(previousLevel);$('menu').hidden=false;}
}
$('resumeRun').onclick=play;
$('restartRun').onclick=()=>cancelRun(true);
$('homeRun').onclick=()=>cancelRun(false);
$('breakMenu').oncancel=e=>{e.preventDefault();play()};
function stop(state){
 if(mode!=='play'&&mode!=='count')return;
 clearInput();mode=state;$('hud').hidden=true;
 mix(false,0,false);
 if(state==='paused'){
  $('pauseMap').textContent=(drill?'Practice · ':'')+(special?'Daily flight':survival?'Survival · Wave '+wave:'Level '+(level+1))+' · '+mapLabel(arena);
  $('pauseProgress').textContent=score+' cows · '+points+' pts · '+Math.ceil(time)+'s left';
  $('breakMenu').showModal();
  return;
 }
 $('menu').hidden=false;
 const win=score>=stage.goal,final=level===stages.length-1;
 if(drill){
  const summary=(win?'Clear':'Time up')+' · '+score+'/'+stage.goal+' cows · '+hits+' hits · '+elapsed.toFixed(1)+'s flown';
  choose(previousLevel);
  $('report').textContent=summary;$('report').hidden=false;
  briefing();training.showModal();return;
 }
 // Only a natural finish can transfer provisional captures and coins to the save.
 stats.cows+=score;stats.chain=Math.max(stats.chain,runChain);
 if(survival&&!special)stats.herd=Math.max(stats.herd,score);
 cue(win?'win':'loss');if(!survival)record(win);
 if(!special)settle(win);
 else{$('result').textContent=points+' pts';track()}
 wallet.coins+=earnedCoins;
 const payout=finish(wallet,{win,hits,cows:score,elapsed,points,survival:survival&&!special,special:special?.day},pilot(stats,earned().length).level);
 earnedCoins+=payout.coins;storeWallet();
 flash(payout.notes);
 refreshPilot();
 $('result').textContent+=' · +'+earnedCoins+' coins';
 if(special){
  $('title').textContent=win?'FLIGHT CLEAR':'TIME’S UP';
  $('info').textContent=score+' / '+stage.goal+' cows · '+mapLabel(special.map);
  $('record').textContent='Daily flight';
  $('tips').textContent='First clear each day earns 8 coins';
  $('go').textContent='FLY AGAIN';
  $('go').onclick=startFlight;
  return;
 }
 if(survival){
  $('mapPicker').hidden=false;
  $('title').textContent='TIME’S UP';
  $('info').textContent=mapLabel(survivalMap)+' · Wave '+wave+' · '+score+' cows · '+elapsed.toFixed(1)+'s flown';
  $('record').textContent='Longest flight · '+stats.longest.toFixed(1)+'s';
  $('tips').textContent='Catch another cow within 4s to build your combo';
  $('go').textContent='TRY AGAIN';
  $('go').onclick=()=>{choose(7,true);play()};
  return;
 }
 if(win){
  cleared=Math.max(cleared,level+1);
  try{localStorage.setItem(saveKey,cleared)}catch{}
 }
 showLevels();
 $('title').textContent=win?(final?'HERD LEGEND!':'LEVEL CLEAR'):stage.cost===Infinity&&stun?'HIT!':'TIME’S UP';
 $('info').textContent=maps[level][0]+' · '+score+' / '+stage.goal+' cows · '+Math.ceil(time)+'s left';
 $('tips').textContent=win?(final?'All twenty worlds cleared. Replay any level.':'Next · '+maps[level+1][0]+' · '+maps[level+1][1]):'Follow the yellow arrow and brake over a cow.';
 $('go').textContent=win&&!final?'NEXT LEVEL':win?'REPLAY FINAL':'TRY AGAIN';
 $('go').onclick=()=>{choose(win&&!final?level+1:level);play()};
}
choose(Math.min(cleared,stages.length-1));
$('pause').onclick=()=>stop('paused');
onblur=()=>{if(mode==='play'||mode==='count')stop('paused')};
const keyName=e=>e.key?.startsWith('Arrow')?e.key:e.code;
onkeydown=e=>{
 if(document.querySelector('dialog[open]'))return;
 if(mode==='play'&&e.code==='Space'){
  e.preventDefault();if(!e.repeat)sprint();return;
 }
 if(mode==='play' && keyName(e)?.startsWith('Arrow'))e.preventDefault();
 if(e.code==='Escape'&&!e.repeat){
  if(mode==='play'||mode==='count'){e.preventDefault();stop('paused');return}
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
  const radius=drag.radius;
  const length=Math.hypot(x,y),scale=Math.max(radius*100/config.sensitivity,length);
  dx=x/scale;dz=y/scale;
  knob.style.transform='translate('+dx*radius+'px,'+dz*radius+'px)';
  if(length<radius*.09)dx=dz=0;
 }
 surface.onpointerdown=e=>{
  if(mode!=='play'||drag)return;
  if(e.pointerType==='touch')document.body.classList.add('touch');
  surface.setPointerCapture(e.pointerId);
  const rect=pad.getBoundingClientRect();
  drag={id:e.pointerId,radius:rect.width*.29||48,x:surface===pad?rect.left+rect.width/2:e.clientX,
   y:surface===pad?rect.top+rect.height/2:e.clientY};
  steer(e);
 };
 surface.onpointermove=steer;
 surface.onlostpointercapture=surface.onpointerup=surface.onpointercancel=e=>{
  if(drag?.id===e.pointerId)releaseStick();
 };
}
const pressed=(a,b)=>Number(keys.has(a)||keys.has(b));
function update(dt,paint=true){
 chainTime=Math.max(0,chainTime-dt);
 if(!chainTime)combo=0;
 if(noticeTime>0){noticeTime-=dt;if(noticeTime<=0)$('notice').hidden=true}
 if(survival)for(const c of cows)if(!c.root.visible)replenish(c);
 time=Math.max(0,time-dt);stun=Math.max(0,stun-dt);
 const x=dx+pressed('KeyD','ArrowRight')-pressed('KeyA','ArrowLeft');
 const z=dz+pressed('KeyS','ArrowDown')-pressed('KeyW','ArrowUp');
 if(cooldown>0)cooldown=Math.max(0,cooldown-dt);
 const speed=(cooldown>recharge-duration?15:gear.speed)/Math.max(1,Math.hypot(x,z));
 const p=ship.position;
 const reach=tickPowers(dt,p);
 if(!effects[1])enemyClock+=dt;
 const env=worldMap.tick(enemyClock,p,survival?0:score/stage.goal,paint);
 const safe=effects[3]>0;
 if(!survival&&env.bonus){time+=env.bonus;announce('Gold ring · +3s')}
 if(env.drain)cooldown=Math.max(cooldown,2);
 if(paint){
  const active=[];
  for(let i=0;i<effects.length;i++)if(effects[i])active.push(powers[i]+' '+Math.ceil(effects[i])+'s');
  if(bosses[arena]&&!survival)active.unshift(bosses[arena]+' · '+(score/stage.goal>=.75?'Disabled':Math.ceil(stage.goal*.75-score)+' captures to disable'));
  const label=env.warning?'STRIKE · Leave the red circle':env.drain?'Radar · Boost offline':Math.abs(env.wind)>1?(env.wind>0?'Wind →':'← Wind'):'';
  if(label)active.push(label);
  $('weather').hidden=!active.length;textIfChanged($('weather'),active.join(' · '));
 }
 if(env.strike&&!safe){
  hit();buzz(85);stun=.45;chargeHit();
  if(time<=0){stop('end');return}
 }
 if(!safe&&stun<=0&&env.obstacle){
  const a=p.x-env.obstacle.x,b=p.z-env.obstacle.z,d=Math.hypot(a,b)||1;
  hit();buzz(85);stun=.55;vx=8*a/d;vz=8*b/d;chargeHit();
 }
 if(stun<=0){
  vx+=(speed*x+env.wind-vx)*(1-Math.exp(-env.grip*dt));vz+=(speed*z+(env.current||0)-vz)*(1-Math.exp(-env.grip*dt));
 }
 p.x=clamp(p.x+vx*dt);p.z=clamp(p.z+vz*dt);
 for(const m of mills){
  const a=p.x-m.x,b=p.z-m.z,d=Math.hypot(a,b);
  if(!safe&&d<2.3&&stun<=0){
   hit();buzz(85);stun=.45;vx=8*a/(d||1);vz=8*b/(d||1);chargeHit();
  }
 }
 saucer.rotation.z=-vx*.032;saucer.rotation.x=vz*.032;
 let nearest=null,distance=Infinity;
 elapsed+=dt;collect(dt);
 if(!effects[1])directTeam(dt,paint);
 for(let i=0;i<stage.drones;i++){
  const drone=patrols[i];

  const a=p.x-drone.position.x,b=p.z-drone.position.z,d=Math.hypot(a,b);
  if(!safe&&!effects[0]&&stun<=0&&d<(drone.brain.role==='Swarm'?2.8:2.05)){
   disengage(drone.brain);hit();buzz(85);stun=.52;vx=8*a/(d||1);vz=8*b/(d||1);chargeHit();
  }
 }
 if(time<=0){stop('end');return}
 for(const c of cows){
  if(!c.root.visible)continue;
  const q=c.root.position,a=q.x-p.x,b=q.z-p.z,d=Math.hypot(a,b);
  if(d<distance){nearest=q;distance=d}
  if(d<reach&&stun<=0){
   if(!c.lift)cue("lift");c.lift+=dt*gear.lift;q.x-=a*dt*6;q.z-=b*dt*6;c.body.rotation.y+=dt*7;
   if(c.lift>=1){cue("catch");buzz(25);score++;addCapture();
    if(!survival&&bosses[arena]&&score===Math.ceil(stage.goal*.75))announce(bosses[arena]+' disabled');
    if(c.rare){
     const rare=c.rare;c.rare=0;c.coat.forEach(o=>o.material.color.setHex(white));
     if(rare===1){points+=500;announce('Golden cow · +500 pts')}
     if(rare===2){effects[1]=4;announce('Radioactive cow · Freeze')}
     if(rare===3){time+=3;announce('Alien cow · +3s')}
    }
    c.root.visible=false;continue}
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
  if(!paint)continue;
  c.body.rotation.z=.44*Math.sin(c.lift*Math.PI);
  c.body.position.y=c.lift*c.lift*(3-2*c.lift)*3.35+.045*Math.abs(Math.sin(t*7));
  c.body.scale.setScalar(1-c.lift*.72);
  const stride=Math.sin(t*9)*.4;
  c.legs[0].rotation.x=c.legs[3].rotation.x=stride;
  c.legs[1].rotation.x=c.legs[2].rotation.x=-stride;
 }
 if(!paint&&score<stage.goal&&time>0)return;
 beam.material.opacity=distance<reach?.5:.22;
 textIfChanged($('score'),drill?'Practice · '+score+'/'+stage.goal+' · '+Math.ceil(time)+'s':special?'Daily · '+score+'/'+stage.goal+' · '+Math.ceil(time)+'s':survival?'W'+wave+' · '+score+' cows · '+Math.ceil(time)+'s':'LV '+(level+1)+'   •   '+score+' / '+stage.goal+'  •  '+Math.ceil(time)+'s'+(stun&&blocked?' · BLOCKED':stage.cost===Infinity?(shieldLeft?'':' · NO HITS'):stun?'  −'+stage.cost+'s':''));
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
const due=pacer(Number(options.fps));
let idleDeadline=0;
function frame(now){
 requestAnimationFrame(frame);
 const idle=mode!=='play'&&mode!=='count';
 if(document.hidden||!due(now)||(idle&&now+1<idleDeadline))return;
 idleDeadline=idle?now+(mode==='intro'&&!document.querySelector('dialog[open]')?1000/30:100):0;
 quality.sample(now,mode==='play');
 const dt=Math.max(0,Math.min(.1,(now-last)/1000));last=now;
 if(mode==='count')advanceCount(dt);
 else if(mode==='play'){
  if(elapsed>.23&&!$('count').hidden)$('count').hidden=true;
  const steps=Math.max(1,Math.ceil(dt*60-.04));
  for(let step=0;step<steps&&mode==='play';step++)update(dt/steps,step===steps-1);
  paintBoost();animateFX(dt);pointDisplay();
  $('score').classList.toggle('urgent',time<=10);
  mix(mode==='play',Math.hypot(vx,vz),time<=10);
 }
 if(mode==='play'||mode==='intro'){
  t+=dt;saucer.position.y=3.6+(reduced?0:.13*Math.sin(t*3));
  for(const m of mills)m.rotor.rotation.z+=dt*.9;
 }
 const p=ship.position;
 if(mode==='intro'){
  camera.position.set(farm.visible?0:2.4,5.7,camera.aspect<.85?17:13.5);
  camera.lookAt(0,3.45,0);
  camera.setViewOffset(innerWidth,innerHeight,camera.aspect>1?innerWidth*.25:0,camera.aspect<=1?innerHeight*.17:0,innerWidth,innerHeight);
 }else{
  if(camera.view?.enabled)camera.clearViewOffset();
  const zoom=Math.min(1.6,Math.max(1,.85/camera.aspect));camera.position.set(p.x,13*zoom,p.z+10*zoom);camera.lookAt(p.x,.5,p.z);
 }
 if(shake>0&&mode==='play'){
  camera.position.x+=shake*.44*Math.sin(now*.09);
  camera.position.y+=shake*.24*Math.sin(now*.13);
  shake=Math.max(0,shake-dt);
 }
 scene.updateMatrixWorld();syncActors(camera,true);syncFarm(camera);worldMap.sync(camera);renderer.render(scene,camera);
}
requestAnimationFrame(frame);

// Derive XP from career totals, including saves made before the pilot system.
function refreshPilot(){
 const p=pilot(stats,earned().length);
 $('missionBtn').classList.toggle('ready',board(wallet).last<dayKey());
 $('pilotBtn').textContent='Lv '+p.level+' · '+config.name;
 $('rank').textContent=p.rank+' · Lv '+p.level;
 $('xpBar').value=p.progress;
 $('xp').textContent=p.xp+' XP · '+(p.level===50?'Max rank':(200-p.progress)+' XP to next level');
 $('quests').replaceChildren();
 for(const [title,n,goal] of [['Capture cows',stats.cows,100],['Win raids',stats.wins,10],['Survive in one run',Math.floor(stats.longest),60],['Unlock medals',earned().length,6]]){
  const row=document.createElement('div');row.className='line';
  row.textContent=title+' · '+Math.min(n,goal)+' / '+goal+(title.startsWith('Survive')?' s':'')+(n>=goal?' · Complete':'');
  $('quests').append(row);
 }
}
function writeConfig(next){
 try{localStorage.setItem(configKey,JSON.stringify(next));return true}catch{return false}
}
for(const b of document.querySelectorAll('[data-close]'))b.onclick=()=>b.closest('dialog').close();
$('pilotBtn').onclick=()=>{refreshPilot();$('callsign').value=config.name;$('pilotSheet').showModal()};
$('pilotSheet').onclose=()=>{
 config.name=$('callsign').value.trim().slice(0,16)||'Pilot';
 writeConfig(config);refreshPilot();
};
$('sensitivity').oninput=()=>$('gain').textContent=$('sensitivity').value+'%';
$('prefs').onclick=()=>{
 for(const [k,v] of Object.entries(config))if(k!=='name')$(k)[typeof v==='boolean'?'checked':'value']=v;
 $('sensitivity').oninput();$('settings').showModal();
};
$('apply').onclick=()=>{
 const next={...config};
 for(const [k,v] of Object.entries(config))if(k!=='name')next[k]=$(k)[typeof v==='boolean'?'checked':'value'];
 if(writeConfig(next))location.reload();
 else $('saved').textContent='Storage unavailable';
};
const showroom=new T.Scene(),lens=new T.PerspectiveCamera(38,2,.1,30);
const keyLight=new T.DirectionalLight(0xffe6bd,2.1);keyLight.position.set(-3,4,5);
showroom.add(displayShip,new T.HemisphereLight(0xffffff,0xabcaff,1.7),keyLight);
displayShip.position.set(0,-.5,0);
let viewer,selected=0,angle=0,startX;
function drawModel(){
 if(!viewer)viewer=new T.WebGLRenderer({canvas:$('model'),alpha:true,antialias:true});
 const box=$('model').getBoundingClientRect();
 if(!box.height)return;
 const width=Math.round(box.width*1.5),height=Math.round(box.height*1.5);
 if(viewer.domElement.width!==width||viewer.domElement.height!==height)viewer.setSize(width,height,false);
 lens.aspect=box.width/box.height;lens.position.set(0,1.6,Math.max(5.5,6.5/lens.aspect));lens.lookAt(0,0,0);lens.updateProjectionMatrix();
 displayShip.rotation.y=angle;
 viewer.render(showroom,lens);
}
function inspectSkin(i){
 selected=i;
 const paint=paints[i],has=wallet.owned.includes(i);
 const part=m=>displayShip.children[saucer.children.indexOf(m)];
 part(hull).material.color.setHex(paint[1]);part(rim).material.color.setHex(paint[2]);
 lamps.forEach((lamp,j)=>part(lamp).material.color.setHex(j%2?paint[3]:0xffda3e));
 part(halo).visible=i===caseStart+4;
 $('model').classList.toggle('mask',!has);
 $('skinName').textContent=paint[0]+' · '+(paint[6]||'Standard');
 $('skinInfo').textContent=has?'Owned ×'+(wallet.copies[i]||1)+' · Drag the ship to rotate':sourceCase(i)?sourceCase(i).name+' Case · '+paint[5]+'% chance':i>=exclusive?paint[6]:'Paint shop · '+paint[4]+' coins';
 $('equip').textContent=!has?'Locked':wallet.skin===i?(i?'Unequip':'Equipped'):'Equip';
 $('equip').disabled=!has||(!i&&!wallet.skin);
 Array.from($('fleet').children).forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
 drawModel();
}
$('equip').onclick=()=>{
 if(buy(wallet,'skin',selected===wallet.skin?0:selected)){
  storeWallet();configure();inspectSkin(wallet.skin);
 }
};
$('locker').onclick=()=>{
 $('owned').textContent=wallet.owned.length+' / '+paints.length+' · '+Math.round(100*wallet.owned.length/paints.length)+'%';
 $('fleet').replaceChildren();
 paints.forEach(([name,color,trim],i)=>{
  const b=document.createElement('button'),chip=document.createElement('i');
  const hex=n=>'#'+n.toString(16).padStart(6,'0');
  b.style.setProperty('--paint',hex(color));b.style.setProperty('--trim',hex(trim));
  b.style.setProperty('--rarity',sourceCase(i)?tiers[i-sourceCase(i).offset]:'#849fb7');
  b.classList.toggle('locked',!wallet.owned.includes(i));
  b.append(chip,name+(wallet.copies[i]?' ×'+wallet.copies[i]:''));
  b.onclick=()=>inspectSkin(i);$('fleet').append(b);
 });
 $('inventory').showModal();angle=0;inspectSkin(wallet.skin);
};
$('model').onpointerdown=e=>{startX=e.clientX;$('model').setPointerCapture(e.pointerId)};
$('model').onpointermove=e=>{
 if(!$('model').hasPointerCapture(e.pointerId))return;
 angle+=(e.clientX-startX)*.018;startX=e.clientX;drawModel();
};
window.addEventListener('resize',()=>{if($('inventory').open)drawModel()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)onblur()});

function flash(notes,target=$('payout')){
 target.hidden=!notes.length;
 target.textContent=notes.join(' · ');
 if(notes.length&&!reduced)target.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:380});
}
function startFlight(){
 $('missions').close();choose(7,true,route());play();
}
function renderBoard(){
 const b=board(wallet),today=b.day,flight=route(today);
 const claimed=b.last>=today;
 const count=b.last>=today-1?b.streak:0;
 const pos=(count+(claimed?6:0))%7;
 $('streak').textContent=count+' day streak';
 $('claim').disabled=claimed;
 $('claim').textContent=claimed?'Checked in':'Claim '+gifts[pos]+' coins';
 $('weekStrip').replaceChildren();
 gifts.forEach((n,i)=>{
  const tile=document.createElement('div'),label=document.createElement('small');
  label.textContent='Day '+(i+1);tile.append(label,'+'+n);
  tile.className=i===pos?'today':i<pos?'past':'';
  $('weekStrip').append(tile);
 });
 $('destination').textContent=mapLabel(flight.map);
 $('conditions').textContent=flight.goal+' cows in '+flight.seconds+'s · 2 drones · −4s per hit';
 $('routePay').textContent=b.daily.special?'Cleared · Practice':'First clear +8 coins';
 $('tidal').textContent='Tidal skin · '+Math.min(3,b.clears)+'/3 daily flights';
 const jobs=$('jobs');jobs.replaceChildren();
 tasks(b).forEach(([period,key,label,goal,coins],i)=>{
  if(i%3===0){
   const title=document.createElement('h3');title.textContent=i?'This week':'Today';jobs.append(title);
  }
  const row=document.createElement('div'),pay=document.createElement('span'),meter=document.createElement('progress');
  row.className='line';meter.max=goal;meter.value=period[key]||0;
  meter.setAttribute('aria-label',label);
  pay.textContent=meter.value===goal?'Paid':meter.value+'/'+goal+' · +'+coins;
  row.append(label,pay);jobs.append(row,meter);
 });
}
$('missionBtn').onclick=()=>{renderBoard();flash([],$('claimed'));$('missions').showModal()};
$('claim').onclick=()=>{
 const n=checkIn(wallet);storeWallet();renderBoard();refreshPilot();
 if(n)flash(['+'+n+' coins · Balance '+wallet.coins],$('claimed'));
};
$('launch').onclick=startFlight;
$('cabinet').onclick=openStats;
setInterval(()=>{
 if(wallet.activity.day!==dayKey()){
  refreshPilot();
  if($('missions').open){renderBoard();flash([],$('claimed'))}
 }
},15000);
