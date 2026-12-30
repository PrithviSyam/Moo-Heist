import * as T from 'three';
import assert from 'node:assert/strict';
import {batchFarm,batchActors} from './rendering.mjs';
const scene=new T.Scene(),farm=new T.Group(),src=new T.Group(),cow=new T.Group();
scene.add(farm,cow);
const camera=new T.PerspectiveCamera(60,1,.1,80);
const box=new T.Mesh(new T.BoxGeometry(),new T.MeshLambertMaterial());
box.position.z=-10;src.add(box);cow.add(box.clone());
const drawFarm=batchFarm(src,farm),drawActors=batchActors(scene,[cow]);
function check(f,a){
 drawActors(camera);drawFarm(camera);
 assert.equal(farm.children[0].count,f);
 assert.equal(scene.children.find(o=>o.isInstancedMesh).count,a);
}
check(1,1);cow.visible=false;check(1,0);
cow.visible=true;camera.rotation.y=Math.PI;check(0,0);
camera.rotation.y=0;check(1,1);
console.log('Camera reversals, hidden actors and scenery restoration passed');

import {pacer,resolution} from './rendering.mjs';
for(const hz of [60,90,120,144]){
 for(const fps of [30,60]){
  const due=pacer(fps);
  let frames=0;
  for(let i=0;i<hz*10;i++)if(due(i*1000/hz+(i%2)*.5))frames++;
  assert.ok(Math.abs(frames-fps*10)<=1,[hz,fps,frames].join(' '));
  assert.equal(due(12000),true);
  assert.equal(due(12001),false);
 }
}
globalThis.matchMedia=()=>({matches:true});
globalThis.devicePixelRatio=2;
globalThis.document={documentElement:{clientWidth:640,clientHeight:360}};
const ratios=[];
const res=resolution({setDrawingBufferSize:(w,h,r)=>ratios.push(r),domElement:{style:{}}});
res.resize();
for(let i=1;i<100;i++)res.sample(i*16.67,true);
assert.equal(ratios.length,1);
for(let i=1;i<=220;i++)res.sample(1700+i*33,true);
assert.equal(ratios.length,3);
assert.ok(ratios[2]<ratios[1]&&ratios[1]<ratios[0]);
console.log('Frame pacing at 60–144 Hz, stall recovery and adaptive resolution passed');
