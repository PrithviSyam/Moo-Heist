import * as T from 'three';

// Keep a steady deadline on 60/90/120/144 Hz displays, allowing small
// timestamp jitter without skipping a whole refresh. Never replay a backlog.
export function pacer(fps){
 const period=1000/fps;
 let next=0;
 return now=>{
  if(now+1.5<next)return false;
  next=now-next>period?now+period:next+period;
  return true;
 };
}
function upload(batch,n){
 batch.count=n;batch.visible=n>0;
 if(!n)return;
 for(const attr of [batch.instanceMatrix,batch.instanceColor]){
  if(!attr)continue;
  attr.clearUpdateRanges();attr.addUpdateRange(0,n*attr.itemSize);attr.needsUpdate=true;
 }
}
const sceneryMaterial=new T.MeshLambertMaterial({flatShading:true});

// Keep separate scene nodes for animation and collision. Render opaque parts in
// one instanced draw per geometry. Exclude hidden parents and offscreen parts.
export function batchActors(scene,roots){
 const groups=new Map(),projection=new T.Matrix4(),frustum=new T.Frustum();
 const bounds=new T.Sphere(),material=new T.MeshLambertMaterial({flatShading:true});
 for(const root of roots)root.traverse(mesh=>{
  if(!mesh.isMesh||mesh.material.transparent||mesh.material.isMeshBasicMaterial)return;
  const geo=mesh.geometry;
  if(!geo.boundingSphere)geo.computeBoundingSphere();
  if(!groups.has(geo))groups.set(geo,[]);
  groups.get(geo).push(mesh);
  mesh.layers.disable(0);
 });
 const batches=[];
 for(const [geo,parts] of groups){
  const inst=new T.InstancedMesh(geo,material,parts.length);
  inst.instanceMatrix.setUsage(T.DynamicDrawUsage);
  inst.frustumCulled=false;
  scene.add(inst);batches.push({inst,parts});
 }
 return (camera,updated=false)=>{
  camera.updateMatrixWorld();
  projection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
  frustum.setFromProjectionMatrix(projection);
  if(!updated)for(const root of roots)if(root.visible)root.updateMatrixWorld(true);
  for(const {inst,parts} of batches){
   let n=0;
   outer:for(const mesh of parts){
    for(let parent=mesh;parent;parent=parent.parent)if(!parent.visible)continue outer;
    bounds.copy(mesh.geometry.boundingSphere).applyMatrix4(mesh.matrixWorld);
    if(!frustum.intersectsSphere(bounds))continue;
    inst.setColorAt(n,mesh.material.color);
    inst.setMatrixAt(n++,mesh.matrixWorld);
   }
   upload(inst,n);
  }
 };
}

// Limit fill cost on high-DPI screens. Sustained slow frames trigger a single
// downward step at a time. Ignore loading, tab switches and isolated hiccups.
export function resolution(renderer,cfg={}){
 const mobile=matchMedia('(pointer: coarse)').matches;
 const factor=({Low:.65,Medium:.85,High:1,Ultra:1.25})[cfg.quality]||1;
 let scale=1,last=0,frames=0,slow=0;
 function resize(){
  const w=document.documentElement.clientWidth,h=document.documentElement.clientHeight;
  const ratio=Math.min(devicePixelRatio,mobile?1.25:1.5,Math.sqrt((mobile?1150000:2073600)/(w*h)));
  renderer.setDrawingBufferSize(w,h,Math.min(devicePixelRatio,ratio*scale*factor));
  renderer.domElement.style.cssText="position:fixed;inset:0;width:100%;height:100%;display:block";
 }
 function sample(now,playing){
  const delta=now-last;last=now;
  if(!playing||delta<=0||delta>250){frames=slow=0;return}
  if(cfg.adaptive===false||scale<=.7)return;
  if(delta>(cfg.fps==="30"?42:22))slow++;
  if(++frames===45){
   if(slow>=25){scale=Math.max(.7,scale-.15);resize()}
   frames=slow=0;
  }
 }
 return {resize,sample};
}

// Pack fixed scenery by geometry. Partition the field into tiles, then upload
// visible matrices only when the camera crosses a tile visibility boundary.
export function batchFarm(source,farm){
 source.updateMatrixWorld(true);
 const sets=new Map(),projection=new T.Matrix4(),view=new T.Frustum();
 const plain=sceneryMaterial;
 source.traverse(mesh=>{
  if(!mesh.isMesh)return;
  const mat=mesh.material.isMeshBasicMaterial?mesh.material:plain;
  const key=mesh.geometry.id+'-'+mat.id;
  if(!sets.has(key))sets.set(key,{geo:mesh.geometry,mat,tiles:new Map(),count:0});
  const set=sets.get(key),e=mesh.matrixWorld.elements;
  const id=Math.floor(e[12]/6)+','+Math.floor(e[14]/6);
  if(!set.tiles.has(id))set.tiles.set(id,{box:new T.Box3(),items:[],shown:false});
  const tile=set.tiles.get(id);
  if(!mesh.geometry.boundingBox)mesh.geometry.computeBoundingBox();
  tile.box.union(mesh.geometry.boundingBox.clone().applyMatrix4(mesh.matrixWorld));
  tile.items.push({matrixWorld:mesh.matrixWorld,material:mesh.material});set.count++;
 });
 for(const set of sets.values()){
  set.batch=new T.InstancedMesh(set.geo,set.mat,set.count);
  set.batch.instanceMatrix.setUsage(T.DynamicDrawUsage);
  set.batch.frustumCulled=false;set.batch.visible=false;set.batch.count=0;farm.add(set.batch);
 }
 return camera=>{
  if(!farm.visible)return;
  view.setFromProjectionMatrix(projection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
  for(const {tiles,batch,mat} of sets.values()){
   let changed=false;
   for(const tile of tiles.values()){
    const next=view.intersectsBox(tile.box);
    if(tile.shown!==next){changed=true;tile.shown=next}
   }
   if(!changed)continue;
   let n=0;
   for(const tile of tiles.values())if(tile.shown)for(const mesh of tile.items){
    if(mat===plain)batch.setColorAt(n,mesh.material.color);
    batch.setMatrixAt(n++,mesh.matrixWorld);
   }
   upload(batch,n);
  }
 };
}
