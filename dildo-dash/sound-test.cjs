'use strict';
// CHROMIUM=... node sound-test.cjs [target.html]. Offline Chromium, isolated storage.
// Vibration is instrumented, not a physical motor measurement.
const assert=require('node:assert/strict'),{chromium}=require('playwright'),{pathToFileURL}=require('node:url');
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const target=path.resolve(process.argv[2]||path.join(__dirname,'Dildo-Dash.html'));
const sha256=crypto.createHash('sha256').update(fs.readFileSync(target)).digest('hex');
const url=pathToFileURL(target).href;
if(process.env.EXPECT_SHA256)assert.equal(sha256,process.env.EXPECT_SHA256,'Unexpected sound test target');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--no-sandbox']});
 const network=[],errors=[],report={target:path.basename(target),sha256};
 async function page(mode){
   const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:320,height:568}});
   p.on('pageerror',e=>errors.push(String(e)));
   p.on('request',r=>{if(/^https?:/.test(r.url()))network.push(r.url())});
   await p.context().setOffline(true);
   await p.addInitScript(mode=>{
     window.pulses=[];
     Object.defineProperty(navigator,'vibrate',{value:mode==='missing'?undefined:n=>{
       if(mode==='denied')throw Error('disabled');
       pulses.push(n);return true;
     }});
     if(mode==='missing')for(const name of ['AudioContext','webkitAudioContext'])
       Object.defineProperty(window,name,{value:undefined});
     if(mode==='denied')window.AudioContext=class{
       state='suspended';
       createGain(){return {connect(){},gain:{}}}
       resume(){return Promise.reject(Error('blocked'))}
     };
   },mode);
   await p.goto(url);assert.equal(p.url(),url);return p;
 }
 try{
   const p=await page('normal');
   async function checkLabel(expected){
     const button=p.locator('#sound');
     assert.equal(await button.innerText(),expected);
     assert((await button.getAttribute('aria-label')).startsWith(expected));
     assert.equal(await p.getByRole('button',{name:new RegExp('^'+expected)}).count(),1);
   }
   await checkLabel('FX OFF');
   assert.deepEqual(await p.evaluate(()=>[save.sound,!!save.buzz,volume(),audio]),[false,false,65,null]);
   await p.tap('#mixer');await p.tap('#tryFx');
   assert.deepEqual(await p.evaluate(()=>[audio,pulses]),[null,[]]);
   await p.tap('#fxOn');await p.waitForFunction(()=>audio?.state==='running');
   await p.tap('#buzz');await p.tap('#tryFx');
   await p.locator('#volume').press('Home');await p.locator('#volume').press('ArrowRight');
   assert.deepEqual(await p.evaluate(()=>[volume(),pulses,master.gain.value.toFixed(5)]),[5,[14],(.05**1.5).toFixed(5)]);
   await p.locator('#volume').press('End');
   report.layouts=[];
   for(const [width,height] of [[320,568],[568,320],[390,844]]){
     await p.setViewportSize({width,height});
     const box=await p.evaluate(()=>{
       const m=$('mix'),r=m.getBoundingClientRect();
       return [r.left>=0&&r.top>=0&&r.right<=innerWidth+.01&&r.bottom<=innerHeight+.01,
         m.scrollWidth-m.clientWidth,m.scrollHeight-m.clientHeight];
     });
     assert(box[0]&&box[1]<=1);report.layouts.push([width,height,...box]);
   }
   await p.tap('#mixDone');await p.reload();await checkLabel('FX ON');
   assert.deepEqual(await p.evaluate(()=>[save.sound,save.volume,save.buzz,audio]),[true,100,true,null]);
   await p.tap('#continue');await p.waitForFunction(()=>audio?.state==='running');
   await p.tap('#mixer');await p.keyboard.press('Escape');
   await p.waitForFunction(()=>!$('mix').open&&document.activeElement.id==='mixer'&&!$('leave').open);
   report.effects=await p.evaluate(async()=>{
     const offline=new OfflineAudioContext(1,24000,24000);
     const seen=new Set(),details=[];
     for(const key of Object.keys(recipes)){
       const buf=makeEffect(offline,key),data=buf.getChannelData(0);
       let peak=0,power=0,hash=1;
       for(const y of data){peak=Math.max(peak,Math.abs(y));power+=y*y;hash=(Math.imul(hash,31)+Math.round(y*32767))|0}
       if(!(peak<.291&&power>.01&&buf.duration<=.311)||seen.has(hash))throw Error(key);
       seen.add(hash);details.push([key,buf.length,Math.round(1000*peak)]);
       if(['win','blast','pair'].includes(key)){
         const src=offline.createBufferSource();src.buffer=buf;src.connect(offline.destination);src.start();
       }
     }
     const sum=(await offline.startRendering()).getChannelData(0);
     return {details,peak3:Math.max(...sum.map(Math.abs))};
   });
   assert.equal(report.effects.details.length,14);assert(report.effects.peak3<.88&&report.effects.peak3>.02);
   report.burst=await p.evaluate(()=>{
     hush();gain();quietBuzz();pulses.length=0;
     for(let i=0;i<40;i++)feedback('pair',22);
     const out=[voices.size,pulses.slice(),fxBuffers.get('pair')===Array.from(voices)[0].buffer,master.gain.value];
     const newest=Array.from(voices).at(-1);feedback('tap');return [...out,Array.from(voices).at(-1)!==newest];
   });
   assert.deepEqual(report.burst,[3,[22],true,1,false]);
   await p.tap('#sound');assert.deepEqual(await p.evaluate(()=>[save.sound,voices.size,master.gain.value]),[false,0,0]);
   await p.reload();assert.equal(await p.evaluate(()=>save.sound),false);
   await p.tap('#continue');await p.tap('#sound');
   await p.waitForFunction(()=>audio?.state==='running');
   report.events=await p.evaluate(async()=>{
     const fired=[],old=feedback;feedback=(k,...args)=>{fired.push(k);old(k,...args)};
     const t=E.create(1);t.board[27]=E.tile(-1,'rainbow');t.board[28]=E.tile(2,'row');
     const r=E.play(t,27,28);clearSound(r.frames[1],r.combo);
     await doSwap(...E.hint(st)[0]);feedback=old;return fired;
   });
   assert(report.events.includes('pair')&&report.events.includes('swap')&&report.events.includes('fall'));
   await p.evaluate(()=>{Object.defineProperty(document,'hidden',{value:true,configurable:true});
     document.dispatchEvent(new Event('visibilitychange'));feedback('win',24)});
   await p.waitForFunction(()=>audio.state==='suspended');
   assert.deepEqual(await p.evaluate(()=>[voices.size,master.gain.value,pulses.at(-1)]),[0,0,0]);
   await p.evaluate(()=>{delete document.hidden;document.dispatchEvent(new Event('visibilitychange'))});
   await p.tap('#mixer');await p.waitForFunction(()=>audio.state==='running'&&master.gain.value===1);
   await p.tap('#buzz');await p.locator('#volume').press('Home');await p.tap('#tryFx');
   assert.deepEqual(await p.evaluate(()=>[master.gain.value,!!save.buzz]),[0,false]);
   await p.reload();await checkLabel('FX 0%');assert.deepEqual(await p.evaluate(()=>[volume(),!!save.buzz]),[0,false]);
   await p.emulateMedia({reducedMotion:'reduce'});
   await p.tap('#continue');await p.waitForFunction(()=>audio?.state==='running');
   report.results=await p.evaluate(async()=>{
     const got=[],old=feedback;
     const imported=mergeProgress(decodeProgress(progressCode(save)));
     if(imported.volume!==0||!imported.sound||imported.buzz)throw Error('DD1 changed preferences');
     feedback=(k,...args)=>{if(['win','loss'].includes(k))got.push(k);old(k,...args)};
     // Play real first attempts without boosters or a synthetic win threshold.
     for(const l of [1,200]){
       begin(l);
       while(!st.ended)await doSwap(...(l===1?E.hint(st)[0]:E.moves(st.board,st.blockers)[0]));
       if(voices.size||pulses.length||locked)throw Error('zero volume or lock');
     }
     feedback=old;return got;
   });
   assert.deepEqual(report.results,['win','loss']);
   for(const mode of ['missing','denied']){
     const q=await page(mode);await q.tap('#mixer');await q.tap('#fxOn');
     assert.equal(await q.isDisabled('#buzz'),mode==='missing');
     if(mode==='denied')await q.tap('#buzz');
     await q.tap('#tryFx');await q.waitForFunction(()=>mutedByBrowser);await q.tap('#mixDone');
     await q.tap('#continue');await q.evaluate(()=>doSwap(...E.hint(st)[0]));
     assert.deepEqual(await q.evaluate(()=>[st.turn,locked,voices.size]),[1,false,0]);
     report[mode]=true;
   }
   assert.deepEqual(errors,[]);assert.deepEqual(network,[]);console.log(JSON.stringify({...report,errors,network}));
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
