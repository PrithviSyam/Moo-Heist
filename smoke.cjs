// Instrument a temporary build for browser automation only.
const fs=require('fs');
const source=fs.readFileSync('game.js','utf8')+`
window.testCampaign=()=>{
 const check=(value)=>{if(!value)throw Error('campaign check failed at '+level+' '+mode)};
 check($('levels').children[1].disabled);
 const prior=()=>JSON.stringify([stats,wallet,cleared,localStorage.getItem(walletKey),localStorage.getItem('moo-competition-1')]);
 $('train').click();
 for(const i of [4,9,14,19]){
  check(drillMap.options[i].disabled);
  drillMap.selectedIndex=i;$('launchDrill').click();check(training.open&&level===0&&!drill);
 }
 training.close();
 for(const preset of [0,1]){
  const priorSave=prior(),base=stages[8].seconds;
  $('train').click();drillMap.selectedIndex=8;rules.selectedIndex=preset;$('launchDrill').click();
  advanceCount(3);check(level===8&&time===base*(preset?1:2)&&tokens.every(t=>!t.visible));
  chargeHit();check(preset?time===base-stage.cost:time===base*2);
  stop('paused');$('restartRun').click();advanceCount(3);
  check(drill&&level===8);score=preset?0:stage.goal;stop('end');
  check(training.open&&priorSave===prior()&&level===0&&!drill&&stages[8].seconds===base);
  training.close();
 }
 for(const action of ['restartRun','homeRun']){
  for(const kind of ['campaign','survival','daily']){
   choose(0);
   if(kind==='daily')startFlight();
   else{if(kind==='survival')choose(7,true);play()}
   advanceCount(3);
   const initial=prior(),map=arena,flight=special;
   if(!special){ship.position.copy(tokens[0].position);collect()}
   for(let n=0;n<5;n++){score++;addCapture()}
   if(kind==='survival')check(earnedCoins===10);
   check(initial===prior());
   $('pause').click();check($('breakMenu').open);
   $('resumeRun').click();check(mode==='play'&&score===5);
   stop('paused');$(action).click();
   check(!score&&!earnedCoins&&!pending&&initial===prior());
   if(action==='restartRun'){
    check(mode==='count'&&arena===map&&special===flight&&time===stage.seconds);
    stop('paused');$('homeRun').click();
   }
   check(!$('menu').hidden&&mode==='intro'&&!survival&&!$('breakMenu').open);
  }
 }
 for(let i=0;i<20;i++){
  const attempts=[];
  for(let trial=0;trial<12;trial++){
   choose(i);
   const closest=Math.min(...cows.map(c=>c.root.position.length()));
   check(i<5?closest<1:closest>4);
   check(cows.every(c=>mills.every(m=>Math.hypot(c.root.position.x-m.x,c.root.position.z-m.z)>3.1)));
   const active=patrols.slice(0,stage.drones);
   if(i>=7)check(active.every(d=>d.position.length()>=10.99));
   const snapshot=()=>active.map(d=>[d.position.x,d.position.z,d.userData.speed]);
   const start=snapshot();
   for(let frame=0;frame<120;frame++){
    elapsed+=1/60;
    directTeam(1/60);
   }
   attempts.push(JSON.stringify([start,snapshot()]));
  }
  check(new Set(attempts).size===(i<7?1:12));
 }
 choose(7,true);
 for(let i=0;i<20;i++){
  selectMap(i);
  check(survivalMap===i&&picker.selectedIndex===i&&!$('mapPicker').hidden);
  check(stage.drones===2&&time===30&&cleared===0);
  check(cows.every(c=>mills.every(m=>Math.hypot(c.root.position.x-m.x,c.root.position.z-m.z)>3.1)));
 }
 $('nextMap').click();check(survivalMap===0);
 $('prevMap').click();check(survivalMap===19);
 choose(0);check($('mapPicker').hidden);
 play();check(countdown===3);advanceCount(3);time=.01;update(.02);check(mode==='end'&&cleared===0);
 $('go').click();advanceCount(3);
 for(let i=0;i<20;i++){
  refreshDrills();for(const j of [4,9,14,19])check(drillMap.options[j].disabled===(j>i));
  check(level===i&&mode==='play'&&score===0);
  if(stage.drones){
   pickups.forEach(o=>o.visible=false);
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
  if(i<19){$('go').click();advanceCount(3);}
 }
 choose(9);elapsed=2;
 patrols[0].position.set(6,0,0);directTeam(.01);
 check(patrols[0].brain.state==='alert'&&!$('danger').hidden);
 for(let i=0;i<42;i++)directTeam(1/60);
 check(patrols[0].brain.state==='pursue');
 check(stats.wins===20&&stats.losses===2);
 choose(7,true);play();advanceCount(3);
 for(let n=1;n<=25;n++){
  score++;addCapture();
  if(n===5)check(points===1500&&combo===5&&wave===2);
 }
 check(earnedCoins===40);
 check(stage.drones===6&&time===45&&wave===6);
 hit();check(combo===0&&chainTime===0);
 cows[0].root.visible=false;update(.01);check(cows[0].root.visible);
 stop('paused');play();check(points===11500&&mode==='play');
 time=.01;update(.02);
 check(stats.high[boardKey()]===11500&&stats.high.survival===11500&&stats.runs===1&&cleared===20);
 $('go').click();check(points===0&&score===0&&wave===1);
 choose(0);const startingBalance=wallet.coins;
 ship.position.copy(tokens[0].position);collect(.01);collect(.01);
 check(wallet.coins===startingBalance&&pending===2);
 choose(7,true);check(!pending);
 ship.position.copy(tokens[0].position);collect();collect();
 for(score=1;score<=4;score++)addCapture();
 check(wallet.coins===startingBalance&&pending===2);
 addCapture();check(wallet.coins===startingBalance&&earnedCoins===10&&!pending);
 ship.position.set(0,0,0);collect(90);check(!tokens[0].visible);
 choose(0);
 const savedWallet=JSON.stringify(wallet);
 wallet.coins=450;check(buy(wallet,'part',4));choose(9);
 check(shieldLeft===1&&boardKey()==='gear-10');
 chargeHit();check(time===26&&!shieldLeft);
 chargeHit();check(time===0);
 Object.assign(wallet,restore(savedWallet));storeWallet();choose(0);
 check(!shieldLeft&&boardKey()==='1');
 const priorRuns=stats.runs,priorWins=stats.wins;
 startFlight();advanceCount(3);
 check(special&&stage.goal===special.goal&&tokens.every(t=>!t.visible));
 const clock=time;
 for(score=1;score<=stage.goal;score++)addCapture();
 score=stage.goal;check(time===clock&&wave===1);
 stop('end');
 check(wallet.activity.clears===1&&stats.runs===priorRuns&&stats.wins===priorWins);
 startFlight();advanceCount(3);score=stage.goal;stop('end');
 check(wallet.activity.clears===1&&earnedCoins===0);
 choose(0);check(!special&&tokens.every(t=>t.visible));
 return localStorage.getItem(saveKey)
};`;
const js=require('esbuild').buildSync({stdin:{contents:source,resolveDir:process.cwd()},bundle:true,write:false}).outputFiles[0].text;
fs.writeFileSync('test.html',fs.readFileSync('shell.html','utf8').replace('/*GAME*/',()=>js));
