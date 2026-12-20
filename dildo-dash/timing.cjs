'use strict';
// Pass an HTML path and SOUND=1 to measure the same 30 moves with audio.
const {chromium,devices}=require('playwright'),{pathToFileURL}=require('node:url'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--no-sandbox']});
 try{
  const p=await b.newPage({...devices['Pixel 7'],reducedMotion:'no-preference'});
  const errors=[];p.on('pageerror',e=>errors.push(String(e)));
  await p.context().setOffline(true);await p.goto(pathToFileURL(process.argv[2]||__dirname+'/Dildo-Dash.html').href);
  const c=await p.context().newCDPSession(p);
  await c.send('Emulation.setCPUThrottlingRate',{rate:4});
  const sound=process.env.SOUND==='1';
  if(await p.evaluate(()=>save.sound)!==sound)await p.tap('#sound');
  const data=await p.evaluate(async()=>{
    const gaps=[],busy=[],slow=[],scores=[];let last,stage;
    function frame(t){
      if(locked&&last!=null){
        const d=t-last;gaps.push(d);if(d>34)slow.push([stage,st.turn,Math.round(d),typeof painted==='undefined'?'':painted.type]);
      }
      last=locked?t:null;requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    for(const l of [12,47,88,133,176]){
      stage=l;begin(l);await new Promise(r=>setTimeout(r,150));
      for(let i=0;i<6;i++){
        if(st.ended)begin(l);
        const m=E.hint(st)[0],start=performance.now();
        await doSwap(...m);busy.push(performance.now()-start);
        await new Promise(r=>requestAnimationFrame(r));
      }
      scores.push(st.score);
    }
    const metric=a=>{
      a.sort((a,b)=>a-b);
      return [a.length,...[.5,.95,1].map(q=>+a[Math.ceil(a.length*q)-1].toFixed(1))];
    };
    return {sound:save.sound,state:audio?.state,gaps:metric(gaps),over34:slow.length,over50:gaps.filter(v=>v>50).length,busy:metric(busy),scores,slow:slow.slice(0,20)};
  });
  assert.equal(data.busy[0],30);assert.equal(data.sound,sound);
  if(sound)assert.equal(data.state,'running');
  assert.deepEqual(errors,[]);console.log(JSON.stringify(data));
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
