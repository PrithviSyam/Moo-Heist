import assert from 'node:assert/strict';
import * as T from 'three';
import {climate,towers,maps,landscapes} from './worlds.mjs';
const scene=new T.Scene();
scene.fog=new T.FogExp2();
function group(parent=scene,x=0,y=0,z=0){
 const g=new T.Group();parent.add(g);g.position.set(x,y,z);return g;
}
const shape=(p,geo,color,x,y,z)=>group(p,x,y,z);
const box=(p,c,x,y,z)=>group(p,x,y,z);
const world=landscapes({scene,group,shape,box,ball:box,reduced:false});
const at=(t,x=0,z=0)=>world.tick(t,{x,z});
assert.equal(maps.length,20);
for(let i=0;i<20;i++){
 world.enter(i);
 assert.ok(towers(i).every(([x,z])=>Math.hypot(x,z)>3));
 assert.ok(Number.isFinite(at(1).fog));
}
world.enter(0);assert.equal(at(1,5,3).bonus,3);assert.ok(!at(2,5,3).bonus);
world.enter(0,true);assert.ok(!at(2,5,3).bonus);
world.enter(1);assert.ok(at(0,15,-1).obstacle);
assert.ok(climate(2,3).fog>climate(2,0).fog);
assert.ok(climate(3,3).wind>2);
assert.ok(climate(4,1).grip<climate(1,1).grip);
assert.ok(climate(5,2).wind*climate(5,5).wind<0);
world.enter(6);assert.ok(at(0,0,9).drain);
world.enter(7);assert.ok(at(0,-15,6).obstacle);
world.enter(8);assert.ok(at(0,0,9).fog<at(0).fog);
world.enter(9);assert.ok(at(3).warning);assert.ok(!at(4.7,5,0).strike);
assert.ok(at(8.5).warning);assert.ok(at(10.2).strike);assert.ok(!at(10.3).strike);
console.log('All twenty world rules, Survival isolation and boss escapes passed');
import {frontier,specialist,bosses,weather} from './frontier.mjs';
assert.equal(frontier.length,10);
assert.deepEqual(Object.keys(bosses),['4','9','14','19']);
for(const id of [4,9,14,19]){
 world.enter(id);
 assert.ok(at(3).warning);
 assert.ok(!world.tick(3.1,{x:0,z:0},.8).warning);
}
world.enter(19);world.tick(3,{x:0,z:0},.5);
assert.ok(at(4.2,0,6).strike);
world.enter(14);at(3);assert.ok(!at(4.6,0,6).strike);
assert.equal(new Set(frontier.map((_,i)=>specialist(i+10,0))).size,4);
assert.equal(weather(12,1,{x:7,z:0},climate(12,1)).drain,true);
assert.equal(weather(17,1,{x:0,z:3},climate(17,1)).grip,2.3);
console.log('Boss disarm, crossfire, lanes and specialist allocation passed');
