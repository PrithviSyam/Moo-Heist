// Audio starts from a player gesture. A shared clock keeps the bass and lead in sync.
let ctx,engine,volume,beat=0,next=0;
const buses={};
export function audioStart(){
 try{
  if(!ctx){
   ctx=new AudioContext();
   for(const id of ['music','effects']){
    const bus=ctx.createGain();bus.connect(ctx.destination);buses[id]=bus;
    bus.gain.value=document.getElementById(id).checked?1:0;
   }
   engine=ctx.createOscillator();volume=ctx.createGain();volume.gain.value=0;
   engine.type='triangle';engine.connect(volume).connect(buses.effects);engine.start();
  }
  if(ctx.state==='suspended')ctx.resume().catch(()=>{});
 }catch{ctx=null}
}
for(const id of ['music','effects']){
 const toggle=document.getElementById(id);
 try{toggle.checked=localStorage.getItem('moo-'+id)!=='off'}catch{}
 toggle.onchange=()=>{
  try{localStorage.setItem('moo-'+id,toggle.checked?'on':'off')}catch{}
  audioStart();
  if(ctx)buses[id].gain.setTargetAtTime(toggle.checked?1:0,ctx.currentTime,.01);
 };
}
function tone(hz,end,len,amp,delay=0,type='sine',bus='effects'){
 if(!ctx||!buses[bus].gain.value)return;
 const at=ctx.currentTime+delay,o=ctx.createOscillator(),g=ctx.createGain();
 o.type=type;o.frequency.setValueAtTime(hz,at);o.frequency.exponentialRampToValueAtTime(end,at+len);
 g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(amp,at+.012);
 g.gain.exponentialRampToValueAtTime(.0001,at+len);
 o.connect(g).connect(buses[bus]);o.start(at);o.stop(at+len+.02);
}
export function cue(name){
 if(name==='lift')tone(180,960,.65,.09,0,'triangle');
 if(name==='catch'){tone(660,880,.19,.11);tone(990,1320,.2,.08,.08)}
 if(name==='hit'){tone(160,30,.36,.23,0,'sawtooth');tone(95,36,.48,.2)}
 if(name==='boost')tone(88,480,.42,.09,0,'triangle');
 if(name==='tick')tone(392,392,.15,.12);
 if(name==='go')tone(784,1046,.32,.13);
 if(name==='win'||name==='loss'){
  const notes=name==='win'?[392,494,587,784,988,1175]:[330,294,247,165];
  notes.forEach((n,i)=>tone(n,n,.51,.15,.11*i,'triangle'));
 }
}
const lead=[0,7,12,0,10,7,3,5,0,7,15,12,10,0,7,5];
export function mix(playing,speed,urgent){
 if(!ctx)return;
 const now=ctx.currentTime;
 volume.gain.setTargetAtTime(playing?.035:0,now,.04);
 if(!playing){next=0;beat=0;return}
 engine.frequency.setTargetAtTime(74+speed*5,now,.06);
 if(next<now)next=now;
 while(next<now+.12){
  const root=[130.81,110,146.83,98][Math.floor(beat/8)%4];
  const n=root*2**(1+lead[beat%16]/12);
  if(beat%2===0)tone(root,root,.39,.084,next-now,'triangle','music');
  if(beat%4!==3)tone(n,n,.27,.043,next-now,'sine','music');
  if(beat%4===0)tone(124,43,.19,.09,next-now,'sine','music');
  next+=urgent?.176:.234;beat++;
 }
}
