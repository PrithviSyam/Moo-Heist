import * as T from 'three';
export function decorate({field,barn,group,box,ball,shape}){
 const ice=0xf5faff,berry=0xc31137,leaf=0x006143,gold=0xffb02e;
 const pine=new T.ConeGeometry(1,1,10),bulb=new T.OctahedronGeometry(1);
 const colors=[0xff354e,0xffe087,0x40ffc5,0xfff7d3];
 const bulbs=colors.map(color=>new T.MeshBasicMaterial({color}));
 function light(p,x,y,z,i,r=.1){
  const m=new T.Mesh(bulb,bulbs[i%4]);p.add(m);m.position.set(x,y,z);m.scale.setScalar(r);
 }
 function gift(x,z,size,c){
  box(field,c,x,size/2,z,size,size,size);
  box(field,gold,x,size/2,z,size*.18,size+.04,size+.05);
  box(field,gold,x,size/2,z,size+.05,size+.04,size*.18);
  for(const s of [-1,1])ball(field,berry,x+s*size*.15,size*1.08,z,size*.19,size*.1,size*.12);
 }
 function fir(x,z,h,festive){
  const tree=group(field,x,0,z);tree.scale.setScalar(h/7);
  box(tree,0x75402d,0,1,0,.68,2,.68);
  for(let i=0;i<3;i++){
   const r=2.6-i*.55,y=2.55+i*1.52;
   shape(tree,pine,i===1?0x007357:leaf,0,y,0,r,3.45,r);
   shape(tree,pine,ice,0,y+.46,0,r*.78,2.72,r*.78);
   if(festive)for(let j=0;j<17;j++){
    const a=j*2*Math.PI/17;
    light(tree,Math.cos(a)*r*.94,y-1.41+.14*Math.sin(4*a),Math.sin(a)*r*.94,j+i,.14);
   }
  }
  if(festive){
   const star=new T.Shape();
   for(let i=0;i<10;i++){
    const a=i*Math.PI/5,r=i%2?.32:.76;star[i?'lineTo':'moveTo'](Math.sin(a)*r,Math.cos(a)*r);
   }
   star.closePath();
   const topper=new T.Mesh(new T.ExtrudeGeometry(star,{depth:.16,bevelEnabled:false}),bulbs[1]);
   tree.add(topper);topper.position.y=7.6;
  }
 }
 // Window frames, roof snow, eaves and wall trim on all four sides.
 for(const s of [-1,1]){
  box(barn,ice,s*1.95,5.56,0,5.76,.32,6.18).rotation.z=-s*Math.PI/4;
  box(barn,ice,s*3.48,2,0,.18,4,5.18);
  for(const z of [-1.45,0,1.45]){
   box(barn,berry,s*3.61,1.8,z,.12,3.3,1.32);
   box(barn,0xffc250,s*3.7,1.9,z,.09,1.23,1);
   box(barn,ice,s*3.76,1.9,z,.1,1.38,.09);
   box(barn,ice,s*3.76,1.9,z,.1,.09,1.14);
  }
  for(const face of [-1,1]){
   const z=face*2.61;
   box(barn,leaf,s*2.46,2,z,1.3,1.75,.16);
   for(const a of [-1,1])for(const b of [-1,1])
    box(barn,0xffc154,s*2.46+a*.24,2+b*.33,z+face*.1,.39,.56,.14);
   box(barn,ice,s*2.46,1.16,z,1.55,.18,.52);
   for(let i=0;i<14;i++){
    const x=.28*i;
    light(barn,s*x,7.08-x,face*3.08,i,.115);
    ball(barn,leaf,s*x,3.97-.38*Math.sin(i*Math.PI/13),face*2.8,.22,.21,.17);
    if(i%2===0)light(barn,s*x,3.88-.38*Math.sin(i*Math.PI/13),face*2.99,i/2);
   }
  }
  for(let n=0;n<16;n++)light(barn,s*3.96,3.4-.14*Math.sin(n*.84),n*.39-2.94,n,.12);
 }
 for(let i=0;i<22;i++){
  const a=i*Math.PI/11;
  ball(barn,leaf,Math.sin(a)*.84,5.12+Math.cos(a)*.84,2.71,.27,.27,.21);
  if(i%2===0)light(barn,Math.sin(a)*.84,5.12+Math.cos(a)*.84,2.94,i%3?0:1,.115);
 }
 for(const s of [-1,1])ball(barn,berry,s*.29,4.24,3,.4,.26,.16);
 ball(barn,gold,0,4.24,3.15,.18,.18,.18);
 box(barn,0x862341,2.3,5.85,-1,.75,2.9,.8);
 box(barn,ice,2.3,7.25,-1,.97,.24,1);
 fir(9,-21,10.6,true);
 for(let n=0;n<38;n++){
  const a=n*2.4;fir(29*Math.cos(a),29*Math.sin(a),5+3*(1+Math.sin(n*31)),false);
 }
 for(let i=0;i<7;i++)gift(4+i,-18.5-(i%2),.87+.28*(i%3),[berry,leaf,0x536bc9][i%3]);
 for(let side=0;side<4;side++){
  const f=group(field);f.rotation.y=side*Math.PI/2;
  for(let j=0;j<72;j++){
   const x=j*.5-18,y=.98-.21*Math.sin(j*Math.PI/4)**2;
   box(f,leaf,x,y,17.8,.52,.13,.14);
   light(f,x,y-.08,17.7,j,.12);
  }
 }
 for(let s of [-1,1]){
  const man=group(field,s*15,0,-18.8);
  ball(man,ice,0,1,0,1,1,1);ball(man,ice,0,2.35,0,.75,.75,.75);
  box(man,berry,0,1.8,0,1.64,.24,1.53);
  box(man,0x29243b,0,3,0,1.68,.12,1.5);box(man,0x29243b,0,3.4,0,1,.8,1);
  for(let k of [-1,1])ball(man,0x29243b,k*.24,2.53,.68,.09,.09,.09);
  shape(man,pine,0xf87621,0,2.31,.95,.14,.77,.14).rotation.x=Math.PI/2;
 }
 return t=>bulbs.forEach((m,i)=>m.color.setHex(colors[i]).multiplyScalar(.86+.14*Math.sin(t*2+i)));
}
export function snow(scene){
 const geometry=new T.BufferGeometry(),coords=new Float32Array(260*3);
 geometry.setAttribute('position',new T.BufferAttribute(coords,3));
 const flakes=new T.Points(geometry,new T.PointsMaterial({size:.105,transparent:true,opacity:.87,depthWrite:false}));
 scene.add(flakes);flakes.frustumCulled=false;
 return (visible,t)=>{
  flakes.visible=visible;if(!visible)return;
  for(let i=0;i<260;i++){
   coords[i*3]=i*17.537%40-20+Math.sin(i+t*.74);
   coords[i*3+1]=13-(i*2.463+t*(1.1+(i%7)*.14))%13;
   coords[i*3+2]=i*6.893%40-20;
  }
  geometry.attributes.position.needsUpdate=true;
 };
}
