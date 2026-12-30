// Campaign order also defines persistent map IDs. Append new entries only.
export const frontier=[
 ['Cinder Rift','Volcanic vents erupt inside orange rings',0x552c3a,0xfa7749,0xff722b,11,44,4,3],
 ['Kelp Station','Underwater currents pull north and south',0x15777a,0x44bfcd,0x79ffbd,12,43,4,3],
 ['Prism City','Pink transit lanes jam boost',0x29254d,0x805fb9,0xff50cf,12,42,5,3],
 ['Dust Meridian','Sandstorms reduce visibility and push west',0xb47c49,0xffc782,0xffdc75,13,42,5,3],
 ['Tempest Spire','Storm Queen · Dodge lightning locks',0x324972,0x7079b9,0x88efff,13,41,5,4],
 ['Spore Moon','Gravity pulls you toward the central well',0x534577,0x9d80eb,0xbaff58,13,40,5,4],
 ['Orbit Yard','Meteor showers target your flight path',0x433444,0x352c56,0xff956f,14,40,5,4],
 ['Glacier Nine','A frozen belt cuts braking across the centre',0x7ab1d6,0xabcff3,0x56faff,14,39,6,4],
 ['Flux Harbor','Alternating crosswinds and EMP tides',0x205876,0x566ba5,0xff89ca,14,38,6,5],
 ['Eclipse Core','The Overseer · Break its shield by capturing the herd',0x281d42,0x512453,0xff356c,14,35,6,6]
];
export const bosses={4:'Ice Warden',9:'Area 51',14:'Storm Queen',19:'Overseer'};
export function weather(id,t,p,state){
 const wave=Math.sin(t*1.3);
 if(id===11)state.current=wave*3.3;
 if(id===12&&Math.abs(Math.abs(p.x)-7)<1.5)state.drain=true;
 if(id===13){const gust=Math.max(0,wave);state.wind=-4*gust;state.fog+=.034*gust}
 if(id===15){state.wind=-p.x*.17;state.current=-p.z*.17}
 if(id===17&&Math.abs(p.z)<6)state.grip=2.3;
 if(id===18){state.wind=wave*3;state.drain=t%9>7}
 if(id===19)state.current=2*Math.cos(t);
 return state;
}
export const powers=['Cloak','Time freeze','Magnet','Shield'];
export const foes=['Sniper','Blink','EMP','Swarm'];
export function specialist(id,index){
 if(id<10)return '';
 if(index===0)return foes[(id-10)%4];
 if(index===1&&id>=14)return foes[(id-9)%4];
 if(index===2&&id===19)return 'Sniper';
 return '';
}
