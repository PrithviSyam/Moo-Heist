// Calendar days, independent of daylight saving changes.
export function dayKey(d=new Date()){
 return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000;
}
export const gifts=[2,3,4,5,6,7,10];
export function board(w,day=dayKey()){
 const b=w.activity??={last:-1,streak:0,clears:0,rank:1};
 const week=Math.floor((day+3)/7);
 if(b.week!==week){b.week=week;b.weekly={}}
 if(b.day!==day){b.day=day;b.daily={}}
 return b;
}
export function checkIn(w,day=dayKey()){
 const b=board(w,day);
 if(b.last>=day)return 0;
 b.streak=b.last===day-1?b.streak+1:1;
 b.last=day;
 const n=gifts[(b.streak-1)%7];w.coins+=n;return n;
}
function pick(seed,items){
 let n=Math.imul(seed^0x6537,0x45d9f3b);
 n=Math.imul(n^(n>>>16),0x45d9f3b);
 return items[((n^(n>>>16))>>>0)%items.length];
}
export function route(day=dayKey()){
 return {day,map:pick(day,[0,1,2,3,4,5,6,7,8,9]),goal:pick(day+172,[6,7,8]),seconds:pick(day+261,[32,35,38])};
}
export function tasks(b){
 return [
  [b.daily,...pick(b.day,[['cows','Capture 12 cows',12],['points','Score 2,500 points',2500]]),3],
  [b.daily,...pick(b.day+23,[['wins','Clear two raids',2],['clean','Clear a raid without a hit',1]]),4],
  [b.daily,...pick(b.day+47,[['herd','Capture 10 in Survival',10],['seconds','Fly 45 seconds in Survival',45]]),5],
  [b.weekly,'cows','Capture 120 cows',120,15],
  [b.weekly,'wins','Clear 10 campaign raids',10,15],
  [b.weekly,'special','Win three different daily flights',3,20]
 ];
}
export function finish(w,run,rank,day=dayKey()){
 const b=board(w,day),notes=[];
 let coins=0;
 const unlock=(id,name)=>{
  if(!w.owned.includes(id)){w.owned.push(id);notes.push(name+' unlocked')}
 };
 const first=run.special===day&&run.win&&!b.daily.special;
 if(first){
  b.daily.special=1;b.clears++;coins+=8;notes.push('Daily flight +8');
  if(b.clears>=3)unlock(10,'Tidal');
 }
 const campaign=run.special==null&&!run.survival&&run.win;
 const gains={wins:+campaign,clean:+(campaign&&!run.hits),herd:run.survival?run.cows:0,seconds:run.survival?Math.floor(run.elapsed):0,cows:run.cows,points:run.points,special:+first};
 for(const [period,key,label,goal,reward] of tasks(b)){
  const prior=period[key]||0;
  period[key]=Math.min(goal,prior+gains[key]);
  if(prior<goal&&period[key]===goal){coins+=reward;notes.push(label+' +'+reward)}
 }
 if(rank>b.rank){
  const n=3*(rank-b.rank);b.rank=rank;coins+=n;notes.push('Level '+rank+' · +'+n);
 }
 if(rank>=10)unlock(11,'Sunburst');
 w.coins+=coins;return {coins,notes};
}
