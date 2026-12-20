'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
const originFor=require('./test-origin.cjs');
require('./balance-test.cjs');
const E=globalThis.DashEngine;
// Same rule as profiles-test beginner. Only change the choice when radar is visible.
function obvious(s){
 let best=-1,choice;
 for(const m of E.moves(s.board,s.blockers)){
  const [a,b]=m,t=s.board.slice();[t[a],t[b]]=[t[b],t[a]];
  const n=E.runs(t).reduce((sum,r)=>sum+r.ids.length,0);
  if(n>best){best=n;choice=m}
 }
 return choice;
}
const results=[];
for(const offset of [2400,2500,3000,4100]){
 const attempts=offset<3000?5:20;
 const row={offset,games:attempts*7,unaided:0,radar:0,pair:0,setup:0,landed:0};
 for(let l=61;l<=181;l+=20)for(let n=offset;n<offset+attempts;n++)for(const policy of ['unaided','radar']){
  const s=E.create(l,n);
  while(!s.ended){
   const cue=policy==='radar'?E.radar(s):null;
   const move=cue?cue.move:obvious(s),before=s.progress;
   const result=E.play(s,...move);assert(result.valid);
   if(cue){
    row[cue.reason]++;
    if(cue.reason==='pair')assert.equal(s.progress,before+1);
    else if(E.radar(s)?.reason==='pair')row.landed++;
   }
  }
  if(E.status(s).won)row[policy]++;
 }
 assert(row.radar>=10*attempts/5);results.push(row);
}
console.log(results);
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--no-sandbox']});
 const origin=await originFor(),errors=[];
 try{
  const p=await browser.newPage({viewport:{width:320,height:568},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
  p.on('pageerror',e=>errors.push(String(e)));await p.goto(origin.url);
  await p.evaluate(()=>{save.unlocked=45;save.sound=false;save.duetSeen=true;save.idleHints=false;persist();showMap()});
  const persisted=()=>p.evaluate(()=>[JSON.stringify(save),localStorage.getItem(SAVE_KEY)]);
  const before=await persisted();
  for(const [width,height] of [[320,568],[568,320]]){
   await p.setViewportSize({width,height});await p.tap('#practice');
   for(const expected of [[6,10],[6,7],[]]){
    assert(await p.locator('#school').evaluate(d=>d.scrollHeight<=d.clientHeight&&d.scrollWidth<=d.clientWidth));
    assert.deepEqual(await p.evaluate(()=>Array.from($('demo').children).flatMap((b,i)=>b.disabled?[]:[i])),expected);
    for(const i of expected)await p.locator('#demo button').nth(i).tap();
   }
   assert.match(await p.innerText('#schoolText'),/One pair/);
   await p.tap('#schoolClose');assert.deepEqual(await persisted(),before);
  }
  await p.evaluate(()=>begin(81));
  assert.equal(await p.locator('.radar-pair').count(),2);
  assert.match(await p.locator('.radar-pair').first().getAttribute('aria-label'),/swap this pair/);
  await p.tap('#radarToggle');assert.equal(await p.locator('.radar-pair').count(),0);
  assert.equal(await p.locator('#radarToggle').getAttribute('aria-pressed'),'false');
  await p.reload();await p.evaluate(()=>begin(81));
  assert.equal(await p.locator('.radar-pair').count(),0);
  await p.tap('#radarToggle');assert.equal(await p.locator('.radar-pair').count(),2);
  assert.equal(await p.evaluate(()=>st.turn),0);
  const swap=async()=>{
   const ids=await p.evaluate(()=>cue.move.slice());
   for(const i of ids)await p.locator('.cell').nth(i).tap();
   await p.waitForFunction(()=>!locked);
  };
  await swap();assert.equal(await p.evaluate(()=>st.progress),1);
  assert.equal(await p.evaluate(()=>cue),null); // No immediate follow-up on this L81 seed.
  await p.evaluate(()=>begin(121));await swap();
  assert.equal(await p.locator('.radar-setup').count(),2);
  await swap();assert.equal(await p.locator('.radar-pair').count(),2);
  await swap();assert.equal(await p.evaluate(()=>st.progress),2);
  await p.evaluate(async()=>{
   begin(61);st.movesLeft=1;
   await doSwap(...E.moves(st.board,st.blockers).find(([a,b])=>!st.board[a].s&&!st.board[b].s));
  });
  assert.match(await p.innerText('#recap'),/Move 1.*Row/);
  assert.equal(await p.locator('#recap svg').count(),2);
  await p.tap('#modalMain');assert.equal(await p.evaluate(()=>st.turn),0);
  await p.evaluate(()=>begin(42));assert.equal(await p.locator('[class*="radar-"]').count(),0);
  assert.deepEqual(errors,[]);console.log('PASS isolated practice, pair, setup, loss recap, retry and non-Duet reset');
 }finally{await browser.close();await origin.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
