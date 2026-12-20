'use strict';
// CHROMIUM=... [SHOTS=/tmp/existing-dir] node effects-test.cjs [prior.html]
// Common timing probe on both versions. Live drawing checks only on R17.
const assert=require('node:assert/strict'),{chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--no-sandbox']});
 try{
  const p=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true,reducedMotion:'no-preference'});
  const errors=[],network=[];
  p.on('pageerror',e=>errors.push(String(e)));
  p.on('console',e=>{if(e.type()==='warning'||e.type()==='error')errors.push(e.text())});
  p.on('request',r=>{if(/^https?:/.test(r.url()))network.push(r.url())});
  await p.context().setOffline(true);
  await p.goto(pathToFileURL(process.argv[2]||__dirname+'/Dildo-Dash.html').href);
  const vfx=await p.evaluate(()=>{
    save.sound=false;save.duetSeen=true;
    window.stats={gaps:[],next:[],busy:[],swaps:0};
    window.traces=[];
    const original=E.play;
    E.play=(s,a,b)=>{
      const r=original(s,a,b);
      if(r.valid&&s===st){window.played=r;stats.swaps++}
      return r;
    };
    let last;
    function tick(now){
      if(locked&&last!==undefined)stats.gaps.push(now-last);
      last=locked?now:undefined;
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
    $('board').addEventListener('pointerup',()=>{
      if(selected<0||locked)return;
      const start=performance.now();
      requestAnimationFrame(()=>stats.next.push(performance.now()-start));
      const poll=()=>locked?requestAnimationFrame(poll):stats.busy.push(performance.now()-start);
      requestAnimationFrame(poll);
    },true);
    if(typeof animateStep!=='function')return false;
    const run=animateStep;
    window.samples=[];
    animateStep=function(f,prev,r,pair){
      traces.push([f.type,f.chain||0,r.combo||'',f.link||null,r.stars||0]);
      const pending=run(f,prev,r,pair);
      if(!$('sparks').hidden){
        const c=$('sparks'),b=$('board').getBoundingClientRect(),r=c.getBoundingClientRect();
        samples.push([f.type,r.width,Math.abs(b.x-r.x)+Math.abs(b.y-r.y),getComputedStyle(c).pointerEvents]);
      }
      return pending;
    };
    return true;
  });
  assert(vfx||process.argv[2]);
  const settle=()=>p.waitForFunction(()=>!locked,null,{timeout:6000});
  const prime=async(a,b,l=1)=>p.evaluate(([a,b,l])=>{
    delete save.attempts[l];begin(l);traces.length=0;window.played=null;
    if(a){
      st.board[27]=E.tile(a==='rainbow'?-1:1,a);
      st.board[28]=E.tile(b==='rainbow'?-1:2,b);
      render();
    }
  },[a,b,l]);
  const tap=async m=>{for(const i of m)await p.tap('[data-i="'+i+'"]')};
  const pairs=[['row','col','crossfire'],['bomb','bomb','double-bonk'],['bomb','row','wide-wobble'],['rainbow','row','disco-laser'],['rainbow','bomb','disco-burst'],['rainbow','','disco-colour'],['rainbow','rainbow','disco-all']];
  const snap=async name=>{
    if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/'+name+'.png',scale:'css'});
  };
  for(const [a,b,name] of pairs){
    await prime(a,b);await tap([27,28]);
    assert.equal(await p.evaluate(()=>played.combo),name);
    if(vfx){
      await p.waitForFunction(()=>!$('sparks').hidden);
      assert(await p.evaluate(()=>{
        const c=$('sparks'),f=played.frames[1],hits=new Set(f.affected);
        if(!f.fired.every(t=>hits.has(t.i)&&t.spread.every(j=>hits.has(j))))return false;
        const sample=document.createElement('canvas');sample.width=sample.height=96;
        const ctx=sample.getContext('2d',{willReadFrequently:true});ctx.drawImage(c,0,0,96,96);
        const pixels=ctx.getImageData(0,0,96,96).data;
        return pixels.some((x,i)=>i%4===3&&x>80);
      }));
    }else await p.waitForTimeout(100);
    await snap(name);
    await settle();
    assert(await p.evaluate(()=>st.turn===1&&(!document.querySelector('#sparks')||$('sparks').hidden&&!$('board').classList.contains('inFlight'))));
  }
  for(const kind of ['','row','col','bomb','rainbow']){
    const m=await p.evaluate(kind=>{
      begin(1);traces.length=0;
      for(let n=0;n<200;n++){
        const s=E.create(1,n);
        for(const m of E.moves(s.board,s.blockers)){
          const t=E.create(1,n),r=E.play(t,...m),f=r.frames[1];
          if(kind?f.affected.some(i=>f.board[i]?.s===kind):f.affected.length===3&&r.chain===1){
            st=s;render();return m;
          }
        }
      }
    },kind);assert(m);
    await tap(m);await settle();
    if(vfx)assert(await p.evaluate(()=>traces.filter(([t])=>t==='clear').length===played.chain&&traces.filter(([t])=>t==='fall').length===played.chain));
  }
  const metrics=await p.evaluate(()=>{
    const summarize=xs=>{
      const sorted=xs.slice().sort((a,b)=>a-b),q=f=>+sorted[Math.ceil(xs.length*f)-1].toFixed(2);
      return {n:xs.length,median:q(.5),p95:q(.95),max:q(1),over34:xs.filter(x=>x>34).length};
    };
    return {swaps:stats.swaps,compoundBusy:summarize(stats.busy.slice(0,7)),ordinaryBusy:summarize(stats.busy.slice(7)),frames:summarize(stats.gaps),pointerToRaf:summarize(stats.next),busy:summarize(stats.busy)};
  });
  assert.equal(metrics.swaps,12);assert.equal(metrics.pointerToRaf.n,12);
  if(vfx){
    // All geometry transitions stay inside an inlet. Check every level with real holes.
    const paths=await p.evaluate(()=>{
      let count=0;
      for(let l=1;l<=200;l++){
        const s=E.create(l,176432),r=E.play(s,...E.hint(s)[0]);
        for(let k=1;k<r.frames.length;k++){
          const f=r.frames[k];if(f.type!=='clear')continue;
          for(const [to,from,fresh] of drops(f.board)){
            if(to<from||from%8!==to%8)throw Error('wrong axis');
            for(let i=from;i<=to;i+=8)if(!s.cfg.shape.open[i])throw Error('through void');
            if(fresh&&s.cfg.shape.open[from-8])throw Error('inlet');
            if(!fresh&&JSON.stringify(f.board[from])!==JSON.stringify(r.frames[k+1].board[to]))throw Error('survivor');
            count++;
          }
        }
      }
      return count;
    });
    metrics.paths=paths;
    await p.setViewportSize({width:568,height:320});
    await prime('rainbow','row',3);await tap([27,28]);
    await p.waitForFunction(()=>!$('sparks').hidden);
    await p.touchscreen.tap(390,151);await snap('waist');await settle();
    assert(await p.evaluate(()=>st.turn===1&&selected===-1&&!gesture&&played.frames[1].affected.every(i=>st.cfg.shape.open[i])));
    await p.setViewportSize({width:390,height:844});
    await prime(null,null,141);await tap(await p.evaluate(()=>E.hint(st)[0]));
    await p.waitForFunction(()=>!$('sparks').hidden);await snap('link');await settle();
    assert(await p.evaluate(()=>traces.some(t=>t[3])&&st.progress===1&&st.made>0));
    await prime();await tap([26,34]);await p.waitForFunction(()=>!$('sparks').hidden&&painted.chain===2);
    await snap('chain');await settle();assert(await p.evaluate(()=>st.progress===7&&played.chain===4&&st.score===4370));
    // Ordinary booster activation has no swap frame or combo origin.
    await prime('rainbow','bomb');
    await p.tap('#hammer');await tap([27]);
    await p.waitForFunction(()=>!$('sparks').hidden);
    assert(await p.evaluate(()=>painted.fired.some(x=>x.i===27&&x.kind==='rainbow'&&x.spread.length>0)));
    await settle();assert(await p.evaluate(()=>!st.hammer&&!st.turn&&!st.made));
    await p.tap('#shuffle');await settle();assert(await p.evaluate(()=>!st.shuffle&&!st.turn&&traces.at(-1)[0]==='shuffle'));
    await prime('bomb','bomb');await tap([27,28]);await p.waitForFunction(()=>!$('sparks').hidden);
    await p.evaluate(()=>{showMap();begin(2)});await p.waitForTimeout(480);
    assert(await p.evaluate(()=>!locked&&st.cfg.l===2&&!st.turn&&$('sparks').hidden));
    // Orientation change during a real turn must leave no stale canvas or cell positions.
    await prime('rainbow','row');await tap([27,28]);await p.waitForFunction(()=>!$('sparks').hidden);
    await p.setViewportSize({width:640,height:360});await settle();
    assert(await p.evaluate(()=>st.turn===1&&$('sparks').hidden&&!finishStep&&!$('board').classList.contains('inFlight')));
    await p.setViewportSize({width:390,height:844});
    // Switch motion preference mid-turn.
    await prime('rainbow','rainbow');await tap([27,28]);await p.waitForFunction(()=>!$('sparks').hidden);
    await p.emulateMedia({reducedMotion:'reduce'});await settle();
    assert(await p.evaluate(()=>$('sparks').hidden&&!$('board').getAnimations({subtree:true}).length));
    for(const reduced of [true,false]){
      await p.emulateMedia({reducedMotion:reduced?'reduce':'no-preference'});
      await prime();
      await p.evaluate(()=>{st.progress=st.cfg.target-1;st.made=st.cfg.required;window.sampleStart=samples.length});
      await tap(await p.evaluate(()=>E.moves(st.board)[0]));
      if(!reduced){await p.waitForFunction(()=>traces.at(-1)?.[0]==='win');await p.waitForTimeout(120);await snap('win')}
      await settle();
      assert(await p.evaluate(reduced=>played.won&&$('modal').classList.contains('open')&&$('modalStars').textContent.split('★').length===played.stars+1&&$('sparks').hidden&&
        (reduced?samples.length===sampleStart&&!document.querySelector('.confetti'):samples.at(-1)[0]==='win'),reduced));
    }
    await prime();await p.evaluate(()=>st.movesLeft=1);await tap(await p.evaluate(()=>E.moves(st.board)[0]));await settle();
    assert(await p.evaluate(()=>played.lost&&!traces.some(t=>t[0]==='win')&&!document.querySelector('.confetti')));
    assert(await p.evaluate(()=>samples.every(([,w,d,m])=>w>0&&d<1&&m==='none')));
    await prime();
    await p.evaluate(()=>{HTMLCanvasElement.prototype.getContext=()=>null;Element.prototype.animate=undefined});
    await tap([26,34]);await settle();
    assert(await p.evaluate(()=>st.turn===1&&st.score===4370&&!$('board').classList.contains('inFlight')));
  }
  assert.deepEqual(network,[]);assert.deepEqual(errors,[]);
  console.log(JSON.stringify({vfx,metrics,errors,network}));
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
