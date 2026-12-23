// Instrument a temporary build for browser automation only.
const fs=require('fs');
const source=fs.readFileSync('game.js','utf8')+`
window.testCampaign=()=>{
 const check=(value)=>{if(!value)throw Error('campaign check failed at '+level+' '+mode)};
 check($('levels').children[1].disabled);
 for(let i=0;i<10;i++){
  const attempts=[];
  for(let trial=0;trial<12;trial++){
   choose(i);
   const closest=Math.min(...cows.map(c=>c.root.position.length()));
   check(i<5?closest<1:closest>4);
   const active=patrols.slice(0,stage.drones);
   if(i>=7)check(active.every(d=>d.position.length()>=10.99));
   const snapshot=()=>active.map(d=>[d.position.x,d.position.z,d.userData.speed]);
   const start=snapshot();
   for(let frame=0;frame<120;frame++){
    elapsed+=1/60;
    active.forEach((d,j)=>positionDrone(d,j,1/60));
   }
   attempts.push(JSON.stringify([start,snapshot()]));
  }
  check(new Set(attempts).size===(i<7?1:12));
 }
 choose(0);
 play();check(countdown===3);advanceCount(3);time=.01;update(.02);check(mode==='end'&&cleared===0);
 $('go').click();advanceCount(3);
 for(let i=0;i<10;i++){
  check(level===i&&mode==='play'&&score===0);
  if(stage.drones){
   ship.position.copy(patrols[0].position);update(.01);check(stun>0);
  }
  if(i===9){
   check(mode==='end'&&cleared===9);
   $('go').click();advanceCount(3);
  }
  // Isolate capture and progression from patrol collisions after testing hits.
  const savedCount=stage.drones;
  stage.drones=0;
  for(let j=0;j<800&&mode==='play';j++){
   const cow=cows.find(c=>c.root.visible);
   ship.position.copy(cow.root.position);
   update(1/30);
  }
  stage.drones=savedCount;
  check(JSON.parse(localStorage.getItem('moo-record-v1-'+i)).stars>=1);
  check(mode==='end'&&score>=stage.goal&&cleared===i+1);
  if(i<9){$('go').click();advanceCount(3);}
 }
 return localStorage.getItem(saveKey)
};`;
const js=require('esbuild').buildSync({stdin:{contents:source,resolveDir:process.cwd()},bundle:true,write:false}).outputFiles[0].text;
fs.writeFileSync('test.html',fs.readFileSync('shell.html','utf8').replace('/*GAME*/',()=>js));
