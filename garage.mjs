export const paints=[
 ['Crimson',0xc21a3c,0x44426a,0x43ffd7,0],
 ['Aurora',0x00c99d,0x112c58,0xdefaff,180],
 ['Solar',0xffb11b,0x881a3c,0xfffacc,320],
 ['Nebula',0x9140ff,0x28144e,0xff7ac1,450],
 ['Eclipse',0x192136,0x060913,0x49f9ff,600]
];
export const parts=[
 ['Engine','+6% cruising speed',[120,220,360]],
 ['Tractor beam','+12% lift rate',[100,200,340]],
 ['Beam radius','+10% reach',[140,260,390]],
 ['Boost cell','−0.4s recharge',[120,240,360]],
 ['Shield','Block one hit penalty per run',[450]]
];
export const walletKey='moo-garage-v1';
export function restore(raw){
 const w={copies:{},coins:0,skin:0,owned:[0],levels:parts.map(()=>0),classic:true};
 try{
  const data=JSON.parse(raw);
  if(data?.activity?.daily&&data.activity.weekly&&Number.isInteger(data.activity.rank))w.activity=data.activity;
  if(Number.isSafeInteger(data.coins)&&data.coins>=0)w.coins=data.coins;
  w.owned=paints.map((_,i)=>i).filter(i=>!i||data.owned?.includes(i));
  for(const id of w.owned){
   const count=data.copies?.[id];
   if(id>=caseStart&&Number.isSafeInteger(count)&&count>1)w.copies[id]=count;
  }
  if(w.owned.includes(data.skin))w.skin=data.skin;
  w.levels=parts.map((part,i)=>{
   const n=data.levels?.[i];
   return Number.isInteger(n)&&n>=0&&n<=part[2].length?n:0;
  });
  w.classic=data.classic!==false;
 }catch{}
 return w;
}
export function buy(w,type,i){
 if(type==='skin'&&w.owned.includes(i)){w.skin=i;return true}
 const cost=type==='skin'?paints[i]?.[4]:type==='part'?parts[i]?.[2][w.levels[i]]:undefined;
 if(cost==null||w.coins<cost)return false;
 w.coins-=cost;
 if(type==='skin'){w.owned.push(i);w.skin=i}
 else{w.levels[i]++;w.classic=false}
 return true;
}
export function loadout(w){
 const [motor,beam,radius,cell,shield]=w.classic?[0,0,0,0,0]:w.levels;
 return {speed:9*(1+.06*motor),lift:1.5*(1+.12*beam),reach:1.55*(1+.10*radius),recharge:5-.4*cell,shield};
}
export function bonus(left,hits,level){
 return 14+2*level+(hits===0?5:0)+(left>10?3:0)+(level===9?8:0);
}

export const casePrice=150;
export const drops=[
 ['Mint Chip',0x81ffbb,0x193641,0xfffaf0,null,50,'Common'],
 ['Blue Comet',0x168aff,0x181968,0x88ffff,null,30,'Rare'],
 ['Dragonfruit',0xff2879,0x470c55,0xbaff32,null,15,'Epic'],
 ['Supernova',0xff5421,0x311048,0xffffaf,null,4,'Legendary'],
 ['Holy Cow',0xffc430,0x170d2b,0xfff9e7,null,1,'Iconic']
];
export const caseStart=paints.length;
paints.push(...drops);
export const complete=(w,pack=cases[0])=>pack.items.every((_,i)=>w.owned.includes(pack.offset+i));
export function drawSkin(random=Math.random,pack=cases[0]){
 let roll=Math.floor(random()*100);
 const index=pack.items.findIndex(item=>(roll-=item[5])<0);
 return pack.offset+index;
}
export function openCase(w,random=Math.random,pack=cases[0]){
 if(w.coins<casePrice||complete(w,pack))return null;
 const id=drawSkin(random,pack),duplicate=w.owned.includes(id);
 w.coins-=casePrice;
 if(duplicate)w.copies[id]=(w.copies[id]||1)+1;
 else w.owned.push(id);
 return {id,duplicate};
}
// Append after the original five case drops to preserve all saved skin IDs.
export const exclusive=paints.length;
paints.push(['Tidal',0x24e6ff,0x38229b,0xff76ac,null,null,'Win 3 different daily flights'],
 ['Sunburst',0xff783b,0x391045,0xfff493,null,null,'Reach pilot level 10']);

export const cases=[{name:'Cosmic',offset:caseStart,items:drops}];
for(const [name,list] of [
 ['Volcanic',[['Ashfall',0x888498,0x191826,0xeaffff],['Cinder',0xed4419,0x331b29,0xffda59],['Pyrite',0xcaa54f,0x29302b,0xc4ffff],['Magma',0x25101c,0xfb3914,0xff9e00],['Solar Flare',0xffef94,0xe63706,0xfff3ef]]],
 ['Abyssal',[['Sea Glass',0x83bbbc,0x316d70,0xb0ffdb],['Reef',0xff8677,0x005168,0xffd759],['Manta',0x293669,0x07062d,0x27f3eb],['Siren',0x18708b,0x3c0359,0xfd96ff],['Leviathan',0x090128,0x1ae2fc,0x99fe77]]]
]){
 const items=list.map((item,i)=>[...item,...drops[i].slice(4)]);
 cases.push({name,offset:paints.length,items});paints.push(...items);
}
export const sourceCase=id=>cases.find(c=>id>=c.offset&&id<c.offset+c.items.length);
