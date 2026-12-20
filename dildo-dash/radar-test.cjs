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
for(const offset of [2400,2500,3000,4100,5100,5200,6000,7100]){
 const attempts=offset<3000?5:20;
 const row={offset,games:attempts*7,off:0,hearts:0,full:0,pair:0,setup:0,landed:0};
 for(let l=61;l<=181;l+=20)for(let n=offset;n<offset+attempts;n++)for(const policy of ['off','hearts','full']){
  const s=E.create(l,n);
  while(!s.ended){
   const cue=E.radarSignal(E.radar(s),policy);
   if(policy==='off')assert.equal(cue,null);
   if(policy==='hearts'&&cue)assert.equal(cue.reason,'pair');
   const move=cue?cue.move:obvious(s),before=s.progress;
   const result=E.play(s,...move);assert(result.valid);
   if(cue){
    if(policy==='full')row[cue.reason]++;
    if(cue.reason==='pair')assert.equal(s.progress,before+1);
    else if(E.radar(s)?.reason==='pair')row.landed++;
   }
  }
  if(E.status(s).won)row[policy]++;
 }
 assert(row.hearts>=10*attempts/5&&row.full>=row.hearts);results.push(row);
}
assert.equal(E.radarMode({}),'hearts');
assert.equal(E.radarMode({radarOn:true}),'full');
assert.equal(E.radarMode({radarOn:false}),'off');
console.table(results);
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--no-sandbox']});
 const origin=await originFor(),errors=[];
 try{
  const p=await browser.newPage({viewport:{width:320,height:568},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
  p.on('pageerror',e=>errors.push(String(e)));await p.goto(origin.url);
  await p.evaluate(()=>{save.unlocked=45;save.sound=false;save.duetSeen=true;save.idleHints=false;persist();showMap()});
  // A return target must be operable and in view, not just present in the DOM.
  const focused=async selector=>{
   const focus=await p.evaluate(()=>{
    const el=document.activeElement,r=el.getBoundingClientRect();
    return {name:el.id||el.dataset.i||el.tagName,
     visible:!el.matches(':disabled')&&!el.closest('[inert]')&&r.width>0&&r.height>0&&
      r.left>=0&&r.top>=0&&r.right<=innerWidth+.1&&r.bottom<=innerHeight+.1};
   });
   assert.deepEqual(focus,{name:selector,visible:true});
  };
  const persisted=()=>p.evaluate(()=>[JSON.stringify(save),localStorage.getItem(SAVE_KEY)]);
  const before=await persisted();
  for(const [width,height] of [[320,568],[280,653],[568,320]]){
   const reduced=width!==280;
   await p.emulateMedia({reducedMotion:reduced?'reduce':'no-preference'});
   await p.setViewportSize({width,height});await p.tap('#practice');
   for(const expected of [[6,10],[6,7],[]]){
    assert(await p.locator('#school').evaluate(d=>d.scrollHeight<=d.clientHeight&&d.scrollWidth<=d.clientWidth));
    assert.deepEqual(await p.evaluate(()=>Array.from($('demo').children).flatMap((b,i)=>b.disabled?[]:[i])),expected);
    for(const i of expected)await p.locator('#demo button').nth(i).tap();
   }
   assert.match(await p.innerText('#schoolText'),/One pair/);
   assert.equal(await p.locator('#demo.paired').count(),1);
   const name=await p.locator('#demo button').nth(6).evaluate(el=>getComputedStyle(el).animationName);
   assert.equal(name,reduced?'none':'pairPop');
   await p.tap('#schoolClose');await focused('practice');
   await p.keyboard.press('Enter');await p.keyboard.press('Escape');
   await focused('practice');assert.deepEqual(await persisted(),before);
  }
  await p.evaluate(()=>begin(81));
  assert.equal(await p.locator('.radar-pair').count(),2);
  assert.match(await p.locator('.radar-pair').first().getAttribute('aria-label'),/swap this pair/);
  const control=p.locator('#radarToggle');
  assert.equal(await control.inputValue(),'hearts');
  for(const mode of ['off','full','hearts']){
   await control.selectOption(mode);
   await p.reload();await p.evaluate(()=>begin(81));
   assert.equal(await control.inputValue(),mode);
   assert.equal(await p.locator('.radar-pair').count(),mode==='off'?0:2);
   await p.evaluate(()=>begin(101));
   assert.equal(await p.locator('.radar-setup').count(),mode==='full'?2:0);
   await p.tap('#duetHelp');await p.tap('#duetStart');
   assert.equal(await p.locator('.cell.hint').count(),mode==='off'?0:2);
   await p.tap('#hint');assert.equal(await p.locator('.hint').count(),2);
   assert.equal(await p.locator('[class*="radar-"]').count(),0);
   assert.equal(await p.evaluate(()=>st.turn),0);
  }
  const sizes=[[280,653],[320,568],[360,640],[393,873],[568,320],[640,340],[640,360],[873,393]];
  for(const [width,height] of sizes){
   await p.setViewportSize({width,height});
   await p.evaluate(()=>{
    for(let l=61;l<=181;l+=20)for(const mode of ['off','hearts','full']){
     begin(l);
     const select=$('radarToggle');select.value=mode;select.onchange();
     for(const el of [select,$('duetHelp'),$('board')]){
      const r=el.getBoundingClientRect();
      if(r.left<0||r.right>innerWidth||r.top<0||r.bottom>innerHeight||
         Math.min(r.width,r.height)<44)throw Error('control fit '+l+' '+mode+' '+innerWidth);
     }
     if($('radarText').scrollWidth>$('radarText').clientWidth)throw Error('radar text');
    }
   });
  }
  await p.evaluate(()=>begin(81));assert.equal(await p.evaluate(()=>st.turn),0);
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
  assert(await p.evaluate(()=>craftPending(st)&&!cue&&!st.ended));
  assert.match(await p.innerText('#radarText'),/Craft/);
  assert.equal(await p.locator('.radar-pair,.radar-setup').count(),0);
  await p.evaluate(async()=>{
   begin(61);st.movesLeft=1;
   await doSwap(...E.moves(st.board,st.blockers).find(([a,b])=>!st.board[a].s&&!st.board[b].s));
  });
  assert.match(await p.innerText('#recap'),/Move 1.*Row/);
  assert.equal(await p.locator('#recap svg').count(),2);
  await p.tap('#modalMain');await focused('0');assert.equal(await p.evaluate(()=>st.turn),0);
  // Real turns. Ignore ready pairs, prefer setups and otherwise take the first ordinary swap.
  const missed=await p.evaluate(async()=>{
   delete save.attempts[121];begin(121);
   while(!st.ended){
    const m=cue?.reason==='setup'?cue.move:E.moves(st.board,st.blockers).find(([a,b])=>!st.board[a].s&&!st.board[b].s);
    if(!m)throw Error('fixture needs a non-pair swap');
    await doSwap(...m);
   }
   return [st.turn,st.missed.turn];
  });
  assert(missed[0]-missed[1]>=5);
  assert.match(await p.innerText('#recap'),/Earlier.*move .*Row/);
  const cdp=await p.context().newCDPSession(p);
  const {nodes}=await cdp.send('Accessibility.getFullAXTree');
  const dialog=nodes.find(n=>n.role?.value==='dialog'&&!n.ignored);
  assert.match(dialog?.description?.value||'',/Earlier.*move .*Row.*Swap (right|down).*one pair/);
  await cdp.detach();
  assert(await p.evaluate(()=>$('app').inert));
  await p.keyboard.press('Tab');assert.equal(await p.evaluate(()=>document.activeElement.id),'modalAlt');
  await p.keyboard.press('Tab');assert.equal(await p.evaluate(()=>document.activeElement.id),'modalMain');
  await p.keyboard.press('Shift+Tab');assert.equal(await p.evaluate(()=>document.activeElement.id),'modalAlt');
  for(const [width,height] of sizes){
   await p.setViewportSize({width,height});
   await p.evaluate(()=>{
    for(const title of messages.lose){
     $('modalTitle').textContent=title;
     const card=$('modal').firstElementChild;
     if(card.scrollHeight>card.clientHeight||card.scrollWidth>card.clientWidth)throw Error('recap fit '+innerWidth+' '+title);
     for(const el of [$('recap'),$('modalMain'),$('modalAlt')]){
      const r=el.getBoundingClientRect();
      if(r.left<0||r.right>innerWidth||r.top<0||r.bottom>innerHeight||
         Math.min(r.width,r.height)<44)throw Error('loss target '+innerWidth);
     }
    }
   });
  }
  await p.tap('#modalMain');
  assert(!await p.evaluate(()=>$('app').inert));
  await p.evaluate(()=>{begin(1);end({won:true,stars:1})});
  assert.equal(await p.innerText('#recap'),'');
  assert.equal(await p.locator('#recap').isVisible(),false);
  await p.evaluate(()=>begin(42));assert.equal(await p.locator('[class*="radar-"]').count(),0);
  // Exercise the real map and modal handlers. Use one remaining turn to
  // produce the same missed opportunity with all three radar preferences.
  for(const [width,height] of [[320,568],[568,320]]){
   await p.setViewportSize({width,height});
   await p.evaluate(()=>{
    save.unlocked=61;save.duetSeen=false;$('lessonOn').checked=false;
    save.idleHints=false;showMap();
   });
   await focused('continue');
   await p.keyboard.press('Enter');assert(await p.isVisible('#duetGuide'));
   assert.match(await p.innerText('#lessonOption'),/Even with Radar off/i);
   if(width===320)await p.keyboard.press('Escape');else await p.tap('#duetStart');
   await focused('0');
   await p.tap('#duetHelp');await p.tap('#duetStart');await focused('duetHelp');
   await p.keyboard.press('Enter');await p.keyboard.press('Escape');await focused('duetHelp');
   await p.tap('#mapBtn');await p.tap('#stay');await focused('mapBtn');
   await p.tap('#mapBtn');await p.tap('#quit');await focused('continue');
   for(const [mode,exit] of [['hearts','Escape'],['full','Enter'],['off','tap']]){
    await p.tap('#continue');await focused('0');
    await control.selectOption(mode);
    await p.evaluate(async()=>{
     if(cue?.reason!=='pair')throw Error('expected teaching pair');
     st.movesLeft=1;
     await doSwap(...E.moves(st.board,st.blockers).find(([a,b])=>!st.board[a].s&&!st.board[b].s));
    });
    await focused('modalMain');
    assert.equal(await p.isVisible('#recap'),mode!=='off');
    if(mode==='off'){
     assert.equal(await p.innerText('#recap'),'');
     assert.equal(await p.evaluate(()=>!!st.missed),false);
    }
    if(exit==='tap')await p.tap('#modalAlt');
    else{
     if(exit==='Enter'){await p.keyboard.press('Tab');await focused('modalAlt')}
     await p.keyboard.press(exit);
    }
    await focused('continue');
    assert(await p.evaluate(()=>view==='map'&&!$('leave').open&&!$('app').inert));
   }
   await p.tap('#continue');await control.selectOption('hearts');
   await p.evaluate(async()=>{
    await doSwap(...E.moves(st.board,st.blockers).find(([a,b])=>!st.board[a].s&&!st.board[b].s));
   });
   assert(await p.evaluate(()=>!!st.missed));
   await control.selectOption('off');await control.selectOption('full');
   assert.equal(await p.evaluate(()=>!!st.missed),false);
   await p.evaluate(()=>end({won:true,stars:1}));
   await p.keyboard.press('Enter');await focused('0');
   assert.equal(await p.evaluate(()=>st.cfg.l),62);
  }
  assert.deepEqual(errors,[]);console.log('PASS practice, radar choices, guide, focus return, early and recent losses, retry, next level and Off suppression');
 }finally{await browser.close();await origin.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
