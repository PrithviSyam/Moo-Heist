const ranks=['Rookie Pilot','Cow Catcher','Farm Raider','Galactic Thief','Cosmic Outlaw','Interstellar Warlord','Supreme Abductor'];
export function pilot({cows,wins,clean},medals){
 const xp=5*cows+30*wins+15*clean+50*medals;
 const level=Math.min(50,1+Math.floor(xp/200));
 return {xp,level,rank:ranks[[6,11,21,31,41,50,51].findIndex(n=>level<n)],progress:level===50?200:xp%200};
}
export function season(id,month=new Date().getMonth()){
 return id==='Auto'?(month===9?'Halloween':'Classic'):id;
}
export const themes={
 Classic:[0x80bd71,0x87d1ef,0x54873c,0xffecbf],
 Halloween:[0x704a71,0xf38b51,0xff9037,0xff914b],
 Cyberpunk:[0x343270,0x663699,0x44ffff,0xff69dc],
 Midnight:[0x2c516d,0x182852,0x77a4de,0x86bcff]
};
export function settings(raw,reduce=false){
 let cfg;
 try{cfg=JSON.parse(raw)}catch{}
 const out={name:'Pilot',theme:'Classic',quality:'High',fps:'60',particles:'Full',motion:reduce,adaptive:true,shadows:true,saver:false,sensitivity:'100'};
 for(const [k,v] of Object.entries(out))if(typeof cfg?.[k]===typeof v)out[k]=cfg[k];
 out.name=out.name.trim().slice(0,16)||'Pilot';
 if(!['Auto',...Object.keys(themes)].includes(out.theme))out.theme='Classic';
 if(!['Low','Medium','High','Ultra'].includes(out.quality))out.quality='High';
 if(!['Off','Light','Full'].includes(out.particles))out.particles='Full';
 if(out.fps!=='30')out.fps='60';
 out.sensitivity=String(Math.max(60,Math.min(150,Number(out.sensitivity)||100)));
 return out;
}
