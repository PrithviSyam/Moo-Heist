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
 document.getElementById('totals').textContent=[
  stats.cows+' cows',stats.chain+'× best combo',stats.wins+' campaign wins',stats.losses+' failed raids',
  stats.runs+' survival runs',stats.longest.toFixed(1)+'s longest survival',
  (stats.high.survival||0)+' survival points',stats.herd+' best survival herd'
 ].join('   ·   ');
 const list=document.getElementById('medals');
 list.replaceChildren();
 for(const [title,detail,unlocked] of medals){
  const row=document.createElement('div');
  row.className=unlocked()?'earned':'locked';
  const b=document.createElement('b');b.textContent=(unlocked()?'★ ':'☆ ')+title;
  row.append(b,document.createElement('br'),detail);list.append(row);
 }
 document.getElementById('tally').textContent=earned().length+' / '+medals.length;
 dlg.showModal();
}
