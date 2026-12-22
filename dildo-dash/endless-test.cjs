'use strict';
const assert=require('node:assert/strict'),crypto=require('node:crypto');
const {greedy}=require('./balance-test.cjs'),{obvious,plan}=require('./profiles-test.cjs'),E=DashEngine;
const hash=crypto.createHash('sha256'),counts={},times=[],shapes={},goals={};
function route(s){
 const path=[];
 while(!s.ended){const m=E.hint(s)[0];assert(E.play(s,...m).valid);path.push(m)}
 assert(E.status(s).won&&s.turn>=9);return path
}
function check(s){
 assert(!E.runs(s.board).length&&E.moves(s.board).length>=3);
 s.board.forEach((t,i)=>{if(!s.cfg.shape.open[i])assert(t.c===-2&&!s.blockers[i]);else assert(t.c>=0&&t.c<s.cfg.colors)})
}
if(!process.env.BOTS){
 for(let n=201;n<=10200;n++){
  const [l,reserve]=E.templateV1(n);
  check(E.create(l,500000+n));
  if(!counts[l])route(E.create(l,reserve));
  counts[l]=(counts[l]||0)+1;
 }
 let fallback=0;
 for(const n of [...Array.from({length:1000},(_,i)=>201+i),10000,100000,4294967497,E.maxStage]){
  const t=performance.now(),s=E.endless(n);times.push(performance.now()-t);check(s);
  const {cfg}=s;fallback+=+cfg.fallback;
  for(const [o,k] of [[shapes,cfg.shape.name],[goals,cfg.mode]])o[k]=(o[k]||0)+1;
  hash.update(JSON.stringify([cfg,s.board]));
  const path=route(s);
  if(process.env.TRACE)console.log(JSON.stringify([n,cfg.template,cfg.variant,path]));
 }
 times.sort((a,b)=>a-b);
 console.log({digest:hash.digest('hex'),templates:Object.keys(counts).length,shapes,goals,fallback,ms:[times[502],times[954],times.at(-1)]});
}else{
 const policies=['random','beginner','greedy','casual','planner','hint'];
 for(const name of policies){
  let wins=0,short=0,instant=0,turns=[],blocks=Array(10).fill(0);
  for(let index=0;index<100;index++){
   const n=process.env.LIVE?201+index:201+index%10+Math.floor(index/10)*50;
   const [l]=E.templateV1(n);
   for(let i=0;i<(process.env.LIVE?1:32);i++){
    const s=process.env.LIVE?E.endless(n):E.create(l,7500000+n*32+i),r=E.rng(800000+n*32+i);
    while(!s.ended){
     const ms=E.moves(s.board),seed=Math.floor(r()*4294967296);
     const m=name==='random'?ms[Math.floor(seed*ms.length/4294967296)]:name==='beginner'?obvious(s,ms):name==='greedy'?greedy(s,ms):name==='hint'?E.hint(s)[0]:plan(s,ms,seed,name==='planner');
     assert(E.play(s,...m).valid)
    }
    if(E.status(s).won){wins++;blocks[Math.floor(index/10)]++;turns.push(s.turn);short+=+(s.turn<=5);instant+=+(s.turn===1)}
   }
  }
  console.log(name,wins,short,instant,turns.sort((a,b)=>a-b)[wins>>1],blocks.join('/'));
 }
}
if(process.env.MOBILE)(async()=>{
 const browser=await require('playwright').chromium.launch({executablePath:process.env.CHROMIUM,args:['--no-sandbox']});
 const origin=await require('./test-origin.cjs')(),errors=[];
 try{
  const p=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
  p.on('pageerror',e=>errors.push(String(e)));await p.goto(origin.url);
  await p.evaluate(()=>localStorage.setItem(SAVE_KEY,JSON.stringify({...save,unlocked:200,stars:{199:2}})));
  await p.reload();assert(await p.isHidden('#afterHours'));
  await p.evaluate(()=>{save.stars[200]=1;persist()});await p.reload();
  await p.tap('#afterPlay');await p.context().setOffline(true);
  const initial=await p.evaluate(()=>JSON.stringify(st.board));
  await p.evaluate(()=>{st.movesLeft=1;showOutcome(E.play(st,...E.hint(st)[0]))});
  await p.waitForSelector('#modal.open');await p.tap('#modalMain');
  assert.equal(await p.evaluate(()=>JSON.stringify(st.board)),initial);
  for(let i=0;i<40&&!await p.evaluate(()=>st.ended);i++){
   for(const k of await p.evaluate(()=>E.hint(st)[0]))await p.locator('.cell').nth(k).tap();
   await p.waitForFunction(()=>!locked);
  }
  await p.waitForSelector('#modal.open');await p.tap('#modalMain');
  assert.equal(await p.evaluate(()=>st.cfg.l),202);
  await p.context().setOffline(false);await p.reload();
  assert.equal(await p.evaluate(()=>decodeProgress(progressCode(save)).afterHours.next),202);
  const total=await p.evaluate(()=>{
   let turns=0;
   for(let n=202;n<=300;n++){
    st=E.endless(n);let res;
    while(!st.ended){res=E.play(st,...E.hint(st)[0]);turns++}
    recordResult(res);recordResult(res);if(frontier()!==n+1)throw Error('advance '+n);
   }return turns
  });
  await p.reload();assert.equal(await p.evaluate(()=>frontier()),301);
  for(const width of [320,390,568]){
   await p.setViewportSize({width,height:width===568?320:700});
   await p.evaluate(()=>{save.afterHours={v:1,next:100000,recent:'12321'};showMap()});
   await p.tap('#afterPlay');
   assert(await p.evaluate(()=>st.cfg.l===100000&&document.documentElement.scrollWidth<=innerWidth));
  }
  assert.deepEqual(errors,[]);console.log('Mobile PASS',total);
 }finally{await browser.close();await origin.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
if(process.env.BASELINE){
 const ctx={};
 require('node:vm').runInNewContext(require('node:fs').readFileSync(process.env.BASELINE,'utf8').split('<script id="engine">')[1].split('</script>')[0],ctx);
 function digest(engine){
  const h=crypto.createHash('sha256');
  for(let l=1;l<=200;l++){
   const s=engine.create(l);
   h.update(JSON.stringify([s.cfg,engine.snapshot(s)]));
   while(!s.ended){
    const m=engine.hint(s)[0];assert(engine.play(s,...m).valid);
    h.update(JSON.stringify([m,engine.snapshot(s)]));
   }
  }
  return h.digest('hex')
 }
 const original=digest(ctx.DashEngine);assert.equal(digest(E),original);
 console.log('Campaign config, initial board and hint trace PASS',original)
}
