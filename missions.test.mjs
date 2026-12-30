import assert from 'node:assert/strict';
import {restore,buy} from './garage.mjs';
import {board,checkIn,finish,gifts,route,tasks} from './missions.mjs';
const w=restore(null);
for(let i=0;i<8;i++){
 assert.equal(checkIn(w,21000+i),gifts[i%7]);
 assert.equal(checkIn(w,21000+i),0);
}
assert.equal(checkIn(w,21010),2);
assert.equal(w.activity.streak,1);
const run={points:3000,cows:15,win:true,hits:0,elapsed:60,survival:false};
for(let d=21011;d<=21013;d++){
 const special={...run,special:d};
 assert.ok(finish(w,special,10,d).coins>=8);
 assert.equal(finish(w,special,10,d).coins,0);
}
assert.equal(w.activity.clears,3);
assert.ok(w.owned.includes(10)&&w.owned.includes(11));
assert.equal(buy(restore(JSON.stringify(w)),'skin',10),true);
assert.equal(buy(restore(null),'skin',11),false);
const v=restore(null);
const monday=20002-((20002+3)%7);
for(let i=0;i<10;i++)finish(v,run,1,monday);
assert.equal(board(v,monday+6).weekly.wins,10);
assert.deepEqual(board(v,monday+7).weekly,{});
assert.equal(tasks(v.activity).length,6);
assert.deepEqual(route(21001),route(21001));
console.log('Streaks, repeat rewards, Monday reset, rank and flight unlocks passed');
