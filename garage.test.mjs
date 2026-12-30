import assert from 'node:assert/strict';
import {buy,restore,loadout,bonus,parts} from './garage.mjs';
const w=restore(null);
assert.equal(buy(w,'part',0),false);
w.coins=10000;
assert.ok(buy(w,'skin',1));assert.equal(w.coins,9820);
buy(w,'skin',0);buy(w,'skin',1);assert.equal(w.coins,9820);
for(const [i,part] of parts.entries()){
 for(const cost of part[2]){
  const start=w.coins;assert.ok(buy(w,'part',i));assert.equal(w.coins,start-cost);
 }
 assert.equal(buy(w,'part',i),false);
}
assert.deepEqual(restore(JSON.stringify(w)),w);
assert.equal(loadout(w).shield,1);
assert.equal(loadout(w).recharge,3.8);
w.classic=true;assert.deepEqual(loadout(w),loadout(restore('{}')));
assert.equal(bonus(11,0,9),48);assert.equal(bonus(10,1,0),14);
console.log('Garage pricing, ownership, caps, persistence, bonuses and Classic mode passed');
import {openCase,caseStart,casePrice,drops} from './garage.mjs';
const counts=drops.map(()=>0);
for(let n=0;n<100;n++){
 const player=restore(null);
 player.coins=casePrice-1;
 assert.equal(openCase(player),null);
 player.coins=casePrice*2;
 const roll=()=>(n+.5)/100;
 const {id}=openCase(player,roll);
 counts[id-caseStart]++;
 assert.equal(player.coins,casePrice);
 assert.ok(openCase(player,roll).duplicate);
 assert.equal(player.coins,0);assert.equal(restore(JSON.stringify(player)).copies[id],2);
 assert.ok(buy(restore(JSON.stringify(player)),'skin',id));
 assert.equal(buy(w,'skin',id),false);
}
assert.deepEqual(counts,[50,30,15,4,1]);
const full=restore(null);
full.coins=2000;
for(const n of [0,.5,.8,.95,.99])openCase(full,()=>n);
assert.equal(openCase(full),null);
assert.equal(full.coins,2000-5*casePrice);
console.log('All 100 case outcomes, duplicate inventory, unlocks and full collection passed');

assert.equal(bonus(11,0,0),22);assert.equal(bonus(10,0,8),35);
import {cases,sourceCase} from './garage.mjs';
for(const pack of cases){
 const tally=[0,0,0,0,0];
 for(let i=0;i<100;i++){
  const player=restore(null);player.coins=150;
  const {id}=openCase(player,()=>(i+.5)/100,pack);
  assert.equal(sourceCase(id),pack);tally[id-pack.offset]++;
  assert.ok(restore(JSON.stringify(player)).owned.includes(id));
 }
 assert.deepEqual(tally,[50,30,15,4,1]);
}
assert.equal(sourceCase(10),undefined);assert.equal(sourceCase(11),undefined);
console.log('Three case pools and old skin IDs passed');
