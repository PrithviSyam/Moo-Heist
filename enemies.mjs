// Coordinates are on the farm's XZ plane. All durations are simulation seconds.
const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const edge=v=>Math.max(-16,Math.min(16,v));
export function roleFor(rank,i){
 if(rank<4)return 'Patrol';
 if(i===0)return 'Hunter';
 if(rank>=5&&i===1)return 'Interceptor';
 if(rank>=6&&i===2)return 'Guardian';
 if(rank>=8&&i===3)return 'Hunter';
 if(rank>=9&&i===4)return 'Interceptor';
 return 'Patrol';
}
export function brain(rank,i){
 return {role:roleFor(rank,i),state:'watch',timer:0,dx:0,dz:0,guard:null};
}
export function disengage(b){
 b.state='recover';b.timer=2.8;b.guard=null;
}
export function intercept(p,vx,vz,d){
 const lead=Math.min(.72,d/11);
 return {x:edge(p.x+vx*lead),z:edge(p.z+vz*lead)};
}
const busy=b=>b.state==='alert'||b.state==='pursue';
export function think(unit,world,dt){
 const b=unit.brain,p=unit.position;
 const {player,vx,vz,rank,team,herd,elapsed}=world;
 const d=distance(p,player);
 const radius=6+Math.min(4,(rank-4)*.65);
 b.timer=Math.max(0,b.timer-dt);
 if(b.state==='recover'&&!b.timer)b.state='watch';
 let guard=b.guard;
 if(b.role==='Guardian'&&(!guard?.root.visible||distance(p,guard.root.position)>10)){
  guard=null;
  for(const c of herd)if(c.root.visible&&(!guard||distance(p,c.root.position)<distance(p,guard.root.position)))guard=c;
  b.guard=guard;
 }
 const cow=guard?.root.position;
 const threat=cow&&distance(player,cow)<(guard.lift>0?7:4.6);
 const partner=team.find(other=>other!==unit&&busy(other.brain));
 const linked=rank>=7&&partner;
 const room=!partner||(linked&&team.filter(o=>busy(o.brain)).length<2);
 if(b.state==='watch'&&elapsed>1.6&&room&&d<radius+(linked?2:0)&&(b.role!=='Guardian'||threat)){
  b.state='alert';b.timer=.62;
 }else if(b.state==='alert'&&!b.timer){
  b.state='pursue';b.timer=1.5+.12*(rank-4);
 }else if(b.state==='pursue'&&(!b.timer||d>radius+4)){
  disengage(b);
 }
 if(b.state==='alert')return {x:p.x,z:p.z,speed:0};
 if(b.state==='pursue'){
  let target=b.role==='Interceptor'?intercept(player,vx,vz,d):{...player};
  // One partner cuts off the escape lane while the leader closes in.
  if(linked&&team.indexOf(unit)>team.indexOf(partner)&&d>3){
   const heading=Math.hypot(vx,vz)>1?Math.atan2(vz,vx):
    Math.atan2(player.z-partner.position.z,player.x-partner.position.x);
   const side=Math.sin(heading)*(p.x-player.x)-Math.cos(heading)*(p.z-player.z)>0?-1:1;
   target={x:edge(player.x+2*Math.cos(heading)-side*2.3*Math.sin(heading)),
    z:edge(player.z+2*Math.sin(heading)+side*2.3*Math.cos(heading))};
  }
  return {...target,speed:5.1+.39*(rank-4)};
 }
 if(b.state==='recover'){
  const a=Math.atan2(p.z-player.z,p.x-player.x);
  return {x:edge(p.x+5*Math.cos(a)),z:edge(p.z+5*Math.sin(a)),speed:4};
 }
 if(cow)return {x:edge(cow.x+4*Math.cos(elapsed)),z:edge(cow.z+4*Math.sin(elapsed)),speed:3.8};
 return null;
}
export function steer(unit,goal,world,dt){
 const p=unit.position,b=unit.brain;
 const d=Math.max(1,distance(p,goal));
 let x=(goal.x-p.x)/d,z=(goal.z-p.z)/d;
 function avoid(o,r){
  const gap=distance(p,o);
  if(gap>=r)return;
  const pressure=(r-gap)*1.5/Math.max(.01,gap);
  x+=(p.x-o.x)*pressure;z+=(p.z-o.z)*pressure;
 }
 for(const m of world.mills)avoid(m,3.4);
 for(const other of world.team)if(other!==unit)avoid(other.position,2.6);
 const speed=goal.speed/Math.max(1,Math.hypot(x,z));
 const gain=1-Math.exp(-dt*7);
 b.dx+=(x*speed-b.dx)*gain;b.dz+=(z*speed-b.dz)*gain;
 p.x=edge(p.x+b.dx*dt);p.z=edge(p.z+b.dz*dt);
}
