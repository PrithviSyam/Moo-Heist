import assert from 'node:assert/strict';
import {settings,pilot,season} from './pilot.mjs';
for(const [n,rank] of [[1,'Rookie Pilot'],[6,'Cow Catcher'],[11,'Farm Raider'],[21,'Galactic Thief'],[31,'Cosmic Outlaw'],[41,'Interstellar Warlord'],[50,'Supreme Abductor'],[90,'Supreme Abductor']]){
 const p=pilot({cows:40*(n-1),wins:0,clean:0},0);
 assert.equal(p.rank,rank);assert.equal(p.level,Math.min(n,50));
}
assert.equal(pilot({cows:1,wins:1,clean:1},1).xp,100);
assert.equal(settings('oops',true).motion,true);
assert.equal(settings('{"theme":"bad"}').theme,'Classic');
assert.equal(season('Auto',11),'Classic');assert.equal(season('Auto',9),'Halloween');assert.equal(season('Auto',1),'Classic');
console.log('Pilot ranks, XP, settings recovery and seasons passed');
