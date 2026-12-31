// Records are local to this browser. Keep campaign unlocks and v1.1 stars independent.
const key='moo-competition-1';
export const stats={cows:0,wins:0,losses:0,runs:0,longest:0,chain:0,herd:0,clean:0,high:{}};
try{Object.assign(stats,JSON.parse(localStorage.getItem(key)))}catch{}
const medals=[
 ['First contact','Catch your first cow',()=>stats.cows>0],
 ['Chain reaction','Reach a 5× combo',()=>stats.chain>=5],
 ['Silent flight','Clear a level without a hit',()=>stats.clean>0],
 ['Centurion','Catch 100 cows in total',()=>stats.cows>=100],
 ['Night shift','Survive for 60 seconds in one run',()=>stats.longest>=60],
 ['Herd mentality','Catch 25 cows in one Survival run',()=>stats.herd>=25]
];
export function save(){
 try{localStorage.setItem(key,JSON.stringify(stats))}catch{}
}
export const earned=()=>medals.filter(m=>m[2]()).map(m=>m[0]);
export function openStats(){
 const dlg=document.getElementById('stats');
 const totals=document.getElementById('totals');
 totals.replaceChildren();
 function section(title,rows,note){
  const heading=document.createElement('h3'),dl=document.createElement('dl');
  heading.textContent=title;
  for(const [label,value] of rows){
   const pair=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd');
   dt.textContent=label;dd.textContent=value.toLocaleString('en-US');pair.append(dt,dd);dl.append(pair);
  }
  totals.append(heading,dl);
  if(note){const p=document.createElement('p');p.textContent=note;totals.append(p)}
 }
 const attempts=stats.wins+stats.losses;
 section('Career',[['Cows captured',stats.cows],['Best combo',stats.chain?stats.chain+'×':'—']],'Practice and cancelled attempts never count.');
 section('Campaign',[['Wins',stats.wins],['Losses',stats.losses],['Win rate',attempts?Math.round(100*stats.wins/attempts)+'%':'—'],['Wins without a hit',stats.clean]],'Replays count. Win rate is the share of finished attempts you won.');
 const seconds=Math.floor(stats.longest);
 section('Survival',[['Completed runs',stats.runs],['Best score',(stats.high.survival||0).toLocaleString('en-US')+' pts'],['Longest flight',seconds>=60?Math.floor(seconds/60)+' min '+seconds%60+' sec':stats.longest.toFixed(1)+' sec'],['Most cows in one run',stats.herd]]);
 const list=document.getElementById('medals');
 list.replaceChildren();
 for(const [title,detail,unlocked] of medals){
  const row=document.createElement('div');
  row.className=unlocked()?'earned':'locked';
  const b=document.createElement('b');b.textContent=(unlocked()?'★ ':'☆ ')+title;
  row.append(b,document.createElement('br'),unlocked()?'Earned · '+detail:'Locked · '+detail);list.append(row);
 }
 document.getElementById('tally').textContent=earned().length+' / '+medals.length;
 dlg.showModal();dlg.scrollTop=0;
}
