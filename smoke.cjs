// Instrument a temporary build for browser automation only.
const fs=require('fs');
const source=fs.readFileSync('game.js','utf8')+`
window.testCampaign=()=>{
 const check=(value)=>{if(!value)throw Error('campaign check failed at '+level+' '+mode)};
 check($('levels').children[1].disabled);
 play();time=.01;update(.02);check(mode==='end'&&cleared===0);
 $('go').click();
 for(let i=0;i<10;i++){
  check(level===i&&mode==='play'&&score===0);
  if(stage.drones){
   ship.position.copy(patrols[0].position);update(.01);check(stun>0);
  }
  if(i===9){
   check(mode==='end'&&cleared===9);
   $('go').click();
   // Replay 250 ms directional inputs through the actual movement and collision logic.
   for(const direction of [8,8,6,5,5,6,8,8,6,4,5,4,5,6,2,3,1,2,1,2,2,0,3,2,2,1,2,1,1,9,9,1,8,9,9,9,1,0,0,1,9,6,6,7,7,9,7,6,6,6,6,4,3,4,5,4,3,2,9,9,0,9,9,7,7,8,8,6,2,0]){
    const angle=direction*Math.PI/5+.26;
    dx=direction===10?0:Math.cos(angle);
    dz=direction===10?0:Math.sin(angle);
    for(let f=0;f<15&&mode==='play';f++)update(1/60);
   }
  }
  // Move the UFO onto successive cows. Simulate beam, timer and collisions.
  for(let j=0;i<9&&j<800&&mode==='play';j++){
   const cow=cows.find(c=>c.root.visible);
   ship.position.copy(cow.root.position);
   update(1/30);
  }
  check(mode==='end'&&score>=stage.goal&&cleared===i+1);
  if(i<9)$('go').click();
 }
 return localStorage.getItem(saveKey)
};`;
const js=require('esbuild').buildSync({stdin:{contents:source,resolveDir:process.cwd()},bundle:true,write:false}).outputFiles[0].text;
fs.writeFileSync('test.html',fs.readFileSync('shell.html','utf8').replace('/*GAME*/',()=>js));
