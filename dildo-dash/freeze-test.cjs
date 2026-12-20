'use strict';
// CHROMIUM=... node freeze-test.cjs [target.html]. Set AUDIT=1 for diagnostics on earlier builds.
// Set CAPTURE to a scratch directory to retain labelled screenshots.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
const file=path.resolve(process.argv[2]||path.join(__dirname,'Dildo-Dash.html'));
const sha256=require('node:crypto').createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const spacing='*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}p{margin-bottom:2em!important}';
// Drive the UI's real swap handler. Replay the exact same turns through the
// engine alone at every step to catch presentation consuming gameplay RNG.
async function cues(p){
 await p.addInitScript(()=>{window.motor=[];Object.defineProperty(navigator,'vibrate',{value:n=>{motor.push(n);return true}})});
 await p.reload();
 await p.tap('#mixer');await p.tap('#fxOn');await p.tap('#buzz');await p.tap('#mixDone');
 await p.waitForFunction(()=>audio?.state==='running');
 return p.evaluate(async()=>{
  const counts={},frames={},pulses={},started={},runs=[];
  const old=feedback,animate=animateStep,start=AudioBufferSourceNode.prototype.start;
  AudioBufferSourceNode.prototype.start=function(...args){
   const key=[...fxBuffers].find(([,buffer])=>buffer===this.buffer)?.[0];
   const r=start.apply(this,args);started[key]=(started[key]||0)+1;return r;
  };
  let actual,requested;
  feedback=(key,ms=0,...rest)=>{
   counts[key]=(counts[key]||0)+1;
   if(ms)pulses[key]=ms;
   requested?.push(key);
   old(key,ms,...rest);
  };
  animateStep=(f,...rest)=>{
   frames[f.type]=(frames[f.type]||0)+1;
   actual?.push(f.type);
   if(getComputedStyle($('sparks')).pointerEvents!=='none')throw Error('overlay receives taps');
   return animate(f,...rest);
  };
  function same(ref){
   if(JSON.stringify(E.snapshot(st))!==JSON.stringify(E.snapshot(ref))||locked||!$('sparks').hidden)
    throw Error('engine mismatch or live effect after settle');
  }
  for(const [l,n,forced] of [[1,3251015,[[12,20],[22,30],[20,21],[27,35],[27,35]]],[200,0,null]]){
   save.attempts[l]=n;begin(l);const ref=E.create(l,n);
   if(l===1){
    const choices=E.moves(st.board,st.blockers);
    const i=st.cfg.shape.slots.find(i=>i%8<7&&!choices.some(([a,b])=>a===i&&b===i+1));
    await new Promise(r=>setTimeout(r,80));
    await doSwap(i,i+1);same(ref);
    if(!counts.miss)throw Error('missing invalid feedback');
   }
   while(!ref.ended){
    const m=forced?forced[ref.turn]:E.moves(ref.board,ref.blockers)[0];
    const result=E.play(ref,...m);
    actual=[];requested=[];
    await doSwap(...m);same(ref);
    const expected=result.frames.map(f=>f.type);
    if(result.won)expected.push('win');
    if(String(actual)!==String(expected)||!requested.includes('swap'))throw Error('frame sequence');
    if(result.won!==requested.includes('win')||result.lost!==requested.includes('loss'))throw Error('false result');
    if(result.combo==='disco-laser'&&!requested.includes('pair'))throw Error('missing pair');
   }
   runs.push([l,ref.turn,ref.score,E.status(ref).won]);
  }
  feedback=old;animateStep=animate;AudioBufferSourceNode.prototype.start=start;
  return {counts,frames,pulses,started,runs,motor:motor.filter(Boolean)};
 });
}

(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--no-sandbox']});
 try{
  const p=await b.newPage({offline:true,isMobile:true,hasTouch:true,reducedMotion:'reduce'});
  const errors=[],failures={},snaps=[];let checks=0;
  p.on('pageerror',e=>errors.push(String(e)));
  p.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())});
  await p.goto(pathToFileURL(file).href);
  if(process.env.CUES==='1'){
   await p.setViewportSize({width:390,height:844});
   const data=await cues(p);
   console.log(JSON.stringify({sha256,...data,errors}));
   assert.deepEqual(errors,[]);
   assert.deepEqual(data.runs.map(r=>r[3]),[true,false]);
   for(const k of ['miss','pop','craft','pair','chain','win','loss'])assert(data.counts[k],k);
   for(const k of ['miss','pair','win','loss'])assert(data.started[k],k+' source');
   assert.deepEqual(data.pulses,{craft:9,jet:14,pair:22,win:24});
   assert(data.motor.length>0);return;
  }
  await p.evaluate(()=>{save.unlocked=200;save.duetSeen=true;showMap()});
  for(const [width,height] of [[195,640],[220,520],[260,610],[300,568],[320,568],[360,740],[390,844],[568,320]]){
   await p.setViewportSize({width,height});
   for(const [mode,css] of [['normal',''],['spacing',spacing],['large','html{font-size:200%!important}'],['both',spacing+'html{font-size:200%!important}']]){
    const style=await p.addStyleTag({content:css||'html{}'});
    const result=await p.evaluate(()=>{
     const result=[];
     for(world=0;world<10;world++){
      renderMap();
      const seen=new Set();
      for(const el of document.querySelectorAll('header,.brand,.settings,.settings button,#destination,#notice,#passport,#localStars,#continue,#backup,#world,#progress,#practice,.level,.legend')){
       if(!el.getClientRects().length)continue;
       const r=el.getBoundingClientRect();
       if(el.scrollWidth>el.clientWidth+1||el.scrollHeight>el.clientHeight+1||r.left<-.5||r.right>innerWidth+.5)
        seen.add(el.id||el.classList[0]||el.tagName);
       if(el.matches('button')&&(r.width<43.99||r.height<43.99))seen.add('target');
      }
      if(document.documentElement.scrollWidth>innerWidth+1)seen.add('page');
      result.push([...seen]);
     }
     world=7;renderMap();return result;
    });
    for(const [i,issues] of result.entries()){
     checks++;for(const issue of issues)(failures[issue]??=[]).push([width,mode,i+1]);
    }
    if(process.env.CAPTURE&&((width===195||width===260)&&mode==='spacing'||width===390&&mode==='normal')){
     const dest=path.join(process.env.CAPTURE,sha256+'-'+width+'.png');
     await p.screenshot({path:dest,fullPage:true});snaps.push(dest);
    }
    await style.evaluate(el=>el.remove());
   }
  }
  console.log(JSON.stringify({sha256,checks,failures:Object.fromEntries(Object.entries(failures).map(([k,v])=>[k,[v.length,v[0]]])),snaps,errors}));
  assert.deepEqual(errors,[]);
  if(process.env.AUDIT!=='1')assert.equal(Object.keys(failures).length,0,'map reflow');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
