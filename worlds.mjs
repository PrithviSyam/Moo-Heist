import {frontier,weather,bosses} from './frontier.mjs';
import * as T from 'three';
export const maps=[
 ['Sunny Farm','Fly through the gold ring for 3 extra seconds',0x89bc4d,0xffbb99],
 ['Harvest Road','Avoid the tractor crossing the dirt road',0xa0b749,0x89caff],
 ['Pine Hollow','Mist rolls in and out between the pines',0x447954,0x9eced0],
 ['Dust Basin','Sand gusts push you east',0xe8aa5c,0xffb573],
 ['Frost Peak','Ice reduces braking · Release the controls early',0xb6e0f2,0xc3d8ff],
 ['Beacon Bay','Watch for reversing coastal winds',0xefd48d,0x76d2ef],
 ['Radar Ridge','Sweeping searchlights drain your boost',0x637666,0xa2a2b4],
 ['Ironworks','Dodge the two freight shuttles',0x686074,0xe68a70],
 ['Night Watch','Stay in the light · Fog hides distant patrols',0x293d60,0x243157],
 ['Area 51','Leave the red circle before the strike · One hit ends the run',0x403657,0x59285a]
];
maps.push(...frontier);
const positions=[[6,-6],[-8,-4],[-5,9],[10,8]];
const layouts=[[0,0],[1,1],[-2,0],[0,2],[-1,-2],[2,0],[1,-1],[-2,1],[0,-2],[2,2]];
export function towers(id){
 const [a,b]=layouts[id%10];
 return positions.map(([x,z],i)=>[x+(i%2?a:-a),z+(i<2?b:-b)]);
}
export function climate(id,t){
 const wave=(1-Math.cos(t*1.12))/2;
 return {grip:id===4?4:11,wind:id===3?wave**3*3.1:id===5?2.2*Math.sin(t*.95):0,
 fog:id===2?.026+.022*wave:id===3?.021+.021*wave**3:id===8?.039+.008*wave:.021};
}
export function landscapes({scene,group,box,ball,shape,cone,reduced}){
 const cache=new Map(),white=0xfff4d8,dark=0x28283f,steel=0x606780,gold=0xffb638,teal=0x34efde;
 const point=new T.ConeGeometry(1,1,8),circle=new T.TorusGeometry(1,.055,6,40);
 function build(id){
  const root=group(),fixed=group(root),vehicles=[],lights=[];
  const [, ,floor]=maps[id];
  const block=(...args)=>box(fixed,...args);
  const peak=(x,y,z,w,h,c)=>shape(fixed,point,c,x,y,z,w,h,w);
  if(id>1){
   block(id===5?0x229cc8:floor,0,-.36,0,125,.6,125);
   block(floor,0,-.14,0,36,.28,36);
   for(let s of [-1,1]){
    block(gold,0,.025,s*17.6,35,.04,.14);block(gold,s*17.6,.025,0,.14,.04,35);
   }
   for(let n=0;n<60;n++){
    const a=n*2.4,r=27+9*Math.sin(n*43)**2;
    const x=r*Math.cos(a),z=r*Math.sin(a),h=5+Math.sin(n*3.4)*3;
    if(id>=10){
     const glow=maps[id][4],family=(id-10)%5;
     if(family===0){
      peak(x,h*.65,z,4,h*1.6,dark);peak(x,h*1.35,z,1,h*.4,glow);
      if(id===15)ball(fixed,glow,x,h*1.55,z,3,1,3);
     }else if(family===1){
      ball(fixed,steel,x,h/2,z,3,h*.65,3);
      shape(fixed,circle,glow,x,h*.65,z,3.1,3.1,3.1).rotation.x=Math.PI/2;
      if(id===11)for(let k=0;k<3;k++)ball(fixed,glow,x+k*.6,h+k,z,.24,.24,.24);
     }else if(family===2){
      block(id===17?0xcaefff:dark,x,h,z,3,h*2,3);
      for(let j=1;j<=3;j++)block(glow,x,j*h/2,z,3.1,.2,3.1);
     }else if(family===3){
      shape(fixed,cone,id===13?0x944634:steel,x,h/2,z,4,h,4);
      block(glow,x,h,z,3,.3,3);
     }else{
      peak(x,h,z,3,h*2,steel);block(glow,x,h*2,z,.23,4,.23);
     }
    }else if(id===3){
     shape(fixed,cone,0xb25d3d,x,h*.5,z,4,h,4);
     shape(fixed,cone,0xffc87c,x,h,z,2.15,.48,2.15);
    }else if(id===4||id===2){
     peak(x,h/2,z,7,h*2,0x566885);peak(x,h*1.14,z,3,h*.82,white);
    }else if(id===5){
     block(0x91e3ef,x,.02,z,2.7,.05,.2);
    }else{
     block(dark,x,h*.5,z,4,h,4);
     for(let j=1;j<h;j+=1.5)block(id===9?0xe958ff:gold,x,j,z+2.02,3,.24,.06);
    }
   }
   for(let n=0;n<64;n++){
    const s=n%2?1:-1,v=n%16*2.5-19;
    const x=n%4<2?v:21*s,z=n%4<2?21*s:v;
    if(id===2||id===4){
     block(0x6a4530,x,1,z,.6,2,.6);
     peak(x,2,z,1.9,3,0x175949);peak(x,3.4,z,1.5,3,id===4?white:0x30805a);
    }else if(id===3){
     block(0x448258,x,1.4,z,.58,2.8,.58);block(0x448258,x+.5,1,z,1,.4,.4);
     block(0x448258,x+1,1.45,z,.36,1.2,.36);
    }else if(id>=6){
     block(steel,x,1,z,.3,2,.3);block(id===9?0xff50ec:gold,x,2,z,.5,.25,.5);
    }
   }
   for(let n=0;n<110;n++){
    const x=16.8*Math.sin(n*64),z=16.8*Math.cos(n*31.2);
    if(id<6)block(id===4?white:id===2?0x72a752:0xffe19f,x,.016,z,id===2?.3:1.2,.025,.13);
   }
   if(id>=10){
    for(const sign of [-1,1]){
     if(id===12)block(maps[id][4],sign*7,.035,0,3,.03,35);
     if(id===17)block(maps[id][4],0,.035,sign*6,35,.03,.16);
    }
    if(id===15)for(let r=1;r<5;r++)shape(fixed,circle,maps[id][4],0,.07,0,r,r,r).rotation.x=Math.PI/2;
    for(let j=0;j<42;j++)block(maps[id][4],16*Math.sin(j*41),.04,16*Math.cos(j*17),.5,.03,.12);
   }
   if(id>=6)for(let i=-16;i<=16;i+=4){
    const c=id>=10?maps[id][4]:id===9?0x99509e:0x8391a2;
    block(c,i,.009,0,.046,.015,35);block(c,0,.009,i,35,.015,.046);
   }
   if(id===8){
    ball(fixed,0xffefc9,8,10,-24,3,3,3);
    for(let j=-3;j<=3;j++){
     block(0x1f2948,j*5,2,-20,4,4,4);
     peak(j*5,5,-20,3,2,0x4655a3);
     for(let k=-1;k<=1;k++)block(0x88cfff,j*5+k*1.15,2.4,-17.94,.55,1,.2);
    }
   }
   if(id===5){
    for(let s of [-1,1])for(let i=0;i<20;i++){
     block(0xaa673d,s*9,.12,s*(18+i*.56),3,.2,.5);
    }
    for(let i=0;i<6;i++)shape(fixed,cone,i%2?white:0xe24649,-10,i*1.55+.75,-20,2-i*.16,1.6,2-i*.16);
    ball(fixed,gold,-10,9.8,-20,1,1,1);
   }
   for(const [x,z] of towers(id)){
    if(id===2||id===4){
     block(0x664235,x,1.3,z,.9,2.6,.9);
     for(let i=0;i<3;i++)peak(x,2+i*1.2,z,2.1-i*.4,2.6,id===4&&i?white:0x165740);
    }else if(id===3){
     for(let i=0;i<3;i++)shape(fixed,cone,[0xbb5834,0xffc174,0xd67344][i],x,i*1.25+.63,z,1.9-i*.38,1.38,1.9-i*.38);
    }else if(id===5){
     block(0x915638,x,2,z,.6,4,.6);
     for(let i=0;i<7;i++){
      const a=i*6.28/7;
      const leaf=block(i%2?0x488949:0x69aa45,x+Math.cos(a),4,z+Math.sin(a),2.5,.32,.77);leaf.rotation.y=-a;
     }
    }else{
     block(dark,x,1.6,z,2.5,3.2,2.5);
     block(id===9?0xff63bd:gold,x,2.8,z,2.6,.35,2.6);
     if(id===8){
      block(0x90d8ff,x,3.9,z,2.2,1.4,2.2);
      peak(x,5.4,z,2.2,1.7,0x454785);
     }else if(id===7)for(let s of [-1,1])block(steel,x+s*.64,4,z,.8,2,.8);
     else{block(steel,x,4,z,.28,2,.28);ball(fixed,id===9?0xff43cf:teal,x,5,z,.52,.52,.52)}
    }
    shape(fixed,circle,0xff643d,x,.065,z,2.26,2.26,2.26).rotation.x=Math.PI/2;
   }
  }
  if(id===1||id===7)for(const z of id===1?[-1]:[-7,6]){
   block(id===1?0xb38251:dark,0,.03,z,35,.04,3);
   for(let i=-16;i<=16;i+=2)block(gold,i,.06,z,1,.03,.11);
   const v=group(root,0,0,z);vehicles.push(v);
   box(v,id===1?0xe44437:gold,0,1,0,3.2,1.2,1.65);
   box(v,0x84d3de,-.55,2,0,1.4,1.3,1.45);box(v,dark,-.55,2.72,0,1.7,.17,1.8);
   for(let a of [-1,1])for(let b of [-1,1])ball(v,dark,a,.62,b*.82,.66,.66,.36);
  }
  if(id===6||id===8)for(let j=0;j<2;j++){
   const lamp=group(root);lights.push(lamp);
   shape(lamp,cone,0xffeb8e,0,2.6,0,3.5,5,3.5,.13);
   shape(lamp,circle,0xffe668,0,.12,0,3.5,3.5,3.5).rotation.x=Math.PI/2;
  }
  const ring=group(root,5,1.65,3);ring.visible=id===0;
  shape(ring,circle,gold,0,0,0,1.6,1.6,1.6);
  let boss,zone;const echoes=[];
  if(bosses[id]||id===10||id===16){
   boss=group(root,0,5,-15);
   boss.visible=!!bosses[id];
   ball(boss,dark,0,0,0,3.5,.95,3.5);ball(boss,maps[id][4]??(id===4?0x67d9ff:0xda49ab),0,.72,0,1.6,1.25,1.6);
   for(let n=0;n<12;n++)ball(boss,gold,3.25*Math.cos(n*.524),0,3.25*Math.sin(n*.524),.24,.24,.24);
   zone=group(root);zone.visible=false;
   shape(zone,circle,id===10?0xff9424:0xff3838,0,.14,0,2.85,2.85,2.85).rotation.x=Math.PI/2;
   ball(zone,0xff2222,0,.11,0,2.8,.05,2.8,.42);
   shape(zone,cone,0xff3333,0,4,0,2.8,8,2.8,.48);
  }
  if(id===14||id===16||id===19){
   for(let i=0;i<(id===19?4:2);i++){
    const echo=zone.clone();root.add(echo);echoes.push(echo);
   }
  }
  // Batch static decoration by geometry and material.
  fixed.updateMatrixWorld(true);
  const sets=new Map();
  fixed.traverse(o=>{if(o.isMesh){
   const key=o.geometry.id+'-'+o.material.id;
   if(!sets.has(key))sets.set(key,[]);sets.get(key).push(o);
  }});
  for(const list of sets.values()){
   const inst=new T.InstancedMesh(list[0].geometry,list[0].material,list.length);
   list.forEach((o,i)=>inst.setMatrixAt(i,o.matrixWorld));root.add(inst);
  }
  root.remove(fixed);
  return {root,vehicles,lights,ring,boss,zone,echoes};
 }
 const dust=new T.BufferGeometry(),coords=new Float32Array(360*3);
 dust.setAttribute('position',new T.BufferAttribute(coords,3));
 const particles=new T.Points(dust,new T.PointsMaterial({size:.1,transparent:true,opacity:.7,depthWrite:false}));
 particles.frustumCulled=false;scene.add(particles);
 let id,w,next,fire,spent,endlessRun;
 function enter(index,endless=false){
  if(w)w.root.visible=false;
  id=index;endlessRun=endless;
  if(!cache.has(id)){
   if(cache.size>=4){
    const oldest=cache.keys().next().value,old=cache.get(oldest);
    scene.remove(old.root);old.root.traverse(o=>{if(o.isInstancedMesh)o.dispose()});cache.delete(oldest);
   }
   cache.set(id,build(id));
  }
  w=cache.get(id);w.root.visible=true;w.ring.visible=id===0&&!endless;
  if(w.zone)w.zone.visible=false;for(const e of w.echoes)e.visible=false;
  next=3;fire=Infinity;spent=false;
  particles.visible=!reduced&&[2,3,4,5,8,10,11,13,14,16,17,19].includes(id);
  particles.material.color.setHex(id>=10?maps[id][4]:id===3?gold:id===2?0xbcff84:white);
  tick(0,{x:0,z:0});
 }
 function tick(t,p,progress=0){
  const state=climate(id,t);scene.fog.density=state.fog;
  const near=(a,r)=>Math.hypot(p.x-a.position.x,p.z-a.position.z)<r;
  if(particles.visible){
   for(let i=0;i<360;i++){
    coords[i*3]=((i*17.32+t*(id===13?9:id===3?7:1))%38)-19;
    coords[i*3+1]=10-((i*1.39+t*(id===16?14:id===14?10:id===8?8:1.8))%10);
    coords[i*3+2]=(i*5.779%38)-19;
   }
   dust.attributes.position.needsUpdate=true;
  }
  w.ring.rotation.y=t*1.35;
  if(w.ring.visible&&near(w.ring,1.8)){state.bonus=3;w.ring.visible=false}
  w.vehicles.forEach((v,j)=>{
   v.position.x=15*Math.cos(t*(id===1?.39:.52)+j*Math.PI);
   if(near(v,2.1))state.obstacle=v.position;
  });
  let lit=false;
  w.lights.forEach((l,j)=>{
   l.position.set(Math.sin(t*.58+j*Math.PI)*13,0,Math.cos(t*.75+j*Math.PI)*9);
   if(near(l,3.5))lit=true;
  });
  if(id===6&&lit)state.drain=true;
  if(id===8&&lit)state.fog=.014;
  if(w.zone&&bosses[id]){w.boss.visible=progress<.75;if(!w.boss.visible){w.zone.visible=false;for(const e of w.echoes)e.visible=false}}
  if(w.zone&&(!bosses[id]||progress<.75)){
   w.boss.position.x=Math.sin(t*.45)*11;w.boss.rotation.y=t;
   if(t>=next){
    w.zone.position.set(p.x,0,p.z);
    const axis=Math.floor(t)%2?0:Math.PI/2;
    for(const [i,e] of w.echoes.entries()){
     const a=axis+i*Math.PI+(i>1?Math.PI/2:0)+(id===16?t:0);
     e.position.set(p.x+6*Math.cos(a),0,p.z+6*Math.sin(a));
     e.userData.armed=i<2||progress>=.4||endlessRun;
    }
    fire=t+({4:2.2,9:1.65,10:1.85,14:1.45,16:1.3,19:1.15}[id]);
    next=t+({4:8,9:5.5,10:5,14:4,16:3.7,19:3.25}[id]);spent=false;
   }
   w.zone.visible=Number.isFinite(fire)&&t<fire+.28;
   w.zone.children[2].visible=t>=fire;
   for(const e of w.echoes){
    e.visible=w.zone.visible&&e.userData.armed;
    e.children[2].visible=t>=fire;
   }
   if(w.zone.visible&&t<fire)state.warning=true;
   if(t>=fire&&!spent){state.strike=near(w.zone,2.8)||w.echoes.some(e=>e.userData.armed&&near(e,2.8));spent=true}
  }
  return weather(id,t,p,state);
 }
 return {enter,tick};
}
