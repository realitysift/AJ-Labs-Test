const {chromium}=require('playwright'); const assert=require('node:assert/strict');const testOrigin=require('./test-origin.cjs');
(async()=>{let browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,headless:true,args:['--no-sandbox']});
const origin=await testOrigin();try{
const page=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:2,reducedMotion:process.env.PACED==='1'?'no-preference':'reduce'});let errors=[];page.on('pageerror',e=>errors.push(String(e)));await page.goto(origin.url);
assert.equal(await page.locator('.level').count(),20);assert.equal(await page.locator('.level:disabled').count(),19);
await page.locator('#sound').tap();await page.locator('#continue').tap();assert.equal(await page.locator('.cell').count(),64);
const rect=await page.locator('#board').boundingBox();assert(rect.x>=0&&rect.x+rect.width<=393&&rect.y+rect.height<=873);
const shortScreens=[[568,320],[640,340],[640,360]];
const checkScreen=async()=>{
  const sizes=await page.evaluate(()=>{
    const rects=q=>Array.from(document.querySelectorAll(q),e=>e.getBoundingClientRect()).filter(r=>r.width>0);
    const buttons=rects('header button,.boost,#duetHelp'),cells=rects('.cell');
    const fits=r=>r.left>=0&&r.top>=0&&r.right<=innerWidth+.1&&r.bottom<=innerHeight+.1;
    return {visible:[...buttons,...cells,...rects('#board,.hud,#message')].every(fits),
      targets:buttons.length>=5&&buttons.every(r=>Math.min(r.width,r.height)>=44),
      tiles:cells.length===64&&cells.every(r=>Math.min(r.width,r.height)>=24),
      scrolled:scrollY!==0||scrollX!==0,clip:$('message').scrollHeight>$('message').clientHeight};
  });
  assert.deepEqual(sizes,{visible:true,targets:true,tiles:true,scrolled:false,clip:false},JSON.stringify([page.viewportSize(),sizes]));
};
const state=()=>page.evaluate(()=>({l:st.cfg.l,m:st.movesLeft,board:JSON.stringify(st.board),score:st.score,locked}));
let before=await state();const invalid=await page.evaluate(()=>{for(let i=0;i<64;i++){for(let j of [i+1,i+8])if(DashEngine.adjacent(i,j)&&!DashEngine.legalMove(st.board,i,j))return [i,j]}});
await page.locator('.cell').nth(invalid[0]).tap();await page.locator('.cell').nth(invalid[1]).tap();assert.deepEqual(await state(),before);
const invalidText=await page.locator('#message').innerText();
await page.locator('.cell').nth(32).tap();
assert.notEqual(await page.locator('#message').innerText(),invalidText);
assert.equal(await page.locator('.cell').nth(32).getAttribute('aria-pressed'),'true');
await page.locator('.cell').nth(32).tap();
assert.deepEqual(await state(),before);
const valid=await page.evaluate(()=>DashEngine.moves(st.board)[0]);await page.locator('.cell').nth(valid[0]).tap();await page.locator('.cell').nth(valid[1]).tap();await page.waitForFunction(()=>!locked);assert.equal((await state()).m,before.m-1);
const valid2=await page.evaluate(()=>DashEngine.moves(st.board)[0]);const a=await page.locator('.cell').nth(valid2[0]).boundingBox(),b=await page.locator('.cell').nth(valid2[1]).boundingBox(); // CDP touch gestures via Playwright
await page.evaluate(()=>{window.hintClicks=0;$('hint').addEventListener('click',()=>window.hintClicks++)});
const client=await page.context().newCDPSession(page);await client.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:a.x+a.width/2,y:a.y+a.height/2}]});for(let k=1;k<=8;k++){const f=k/8;await client.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:a.x+a.width/2+(b.x+b.width/2-a.x-a.width/2)*f,y:a.y+a.height/2+(b.y+b.height/2-a.y-a.height/2)*f}]});await new Promise(r=>setTimeout(r,Number(process.env.SWIPE_GAP||16)))}await client.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await page.waitForFunction(()=>!locked);assert.equal((await state()).m,before.m-2);
await page.locator('#hint').tap();assert.equal(await page.locator('.cell.hint').count(),2);
assert.equal(await page.evaluate(()=>window.hintClicks),1);
const booster=await page.locator('#hammer').boundingBox();
const finger={x:booster.x+booster.width/2,y:booster.y+booster.height/2};
for(const cancel of [true,false]){
  await client.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[finger]});
  if(!cancel)await client.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:finger.x+24,y:finger.y}]});
  await client.send('Input.dispatchTouchEvent',{type:cancel?'touchCancel':'touchEnd',touchPoints:[]});
  assert.equal(await page.evaluate(()=>hammerMode),false);
}
await page.locator('#hint').focus();await page.keyboard.press('Enter');
assert.equal(await page.evaluate(()=>window.hintClicks),2);
await page.locator('#hammer').tap();await page.locator('.cell').nth(0).tap();await page.waitForFunction(()=>!locked);assert.equal(await page.locator('#hammerCount').innerText(),'0');
if(!await page.locator('#modal').evaluate(x=>x.classList.contains('open'))){await page.locator('#shuffle').tap();await page.waitForFunction(()=>!locked);assert.equal(await page.locator('#shuffleCount').innerText(),'0')}
for(let n=0;n<24;n++){if(await page.locator('#modal').evaluate(x=>x.classList.contains('open')))break;const pair=await page.evaluate(()=>DashEngine.moves(st.board)[0]);await page.locator('.cell').nth(pair[0]).tap();await page.locator('.cell').nth(pair[1]).tap();await page.waitForFunction(()=>!locked)}
assert(await page.locator('#modal').evaluate(x=>x.classList.contains('open')));const completed=await page.evaluate(()=>save.unlocked);assert.equal(completed,2);await page.locator('#modalAlt').tap();assert.equal(await page.locator('.level:disabled').count(),18);await page.reload();assert.equal(await page.locator('.level:disabled').count(),18);assert.equal(await page.locator('#continue').innerText(),'Continue • Level 2');await page.locator('#continue').tap();assert.equal((await state()).l,2);await page.screenshot({path:'/tmp/dildo-dash-mobile.png'});
await page.setViewportSize({width:873,height:393});const landscape=await page.locator('#board').boundingBox();assert(landscape.x+landscape.width<=873&&landscape.y+landscape.height<=393);
const foot=await page.locator('.foot').boundingBox();assert(foot.y+foot.height<=393,'landscape boosters visible');await page.setViewportSize({width:1280,height:720});const desktopFoot=await page.locator('.foot').boundingBox();assert(desktopFoot.y+desktopFoot.height<=720,'desktop landscape boosters visible');// Inject examples only after testing the ordinary user flow.
await page.evaluate(()=>{
  begin(1);for(let i=0;i<24;i++)st.board[i]=E.tile(i%6,['row','col','bomb',''][Math.floor(i/6)]);
  st.board[24]=E.tile(-1,'rainbow');render()
});
for(const [width,height] of [...shortScreens,[320,568],[360,640],[393,873],[412,915],[873,393],[1280,720]]){
  await page.setViewportSize({width,height});
  const result=await page.evaluate(()=>{
    const marks=[...document.querySelectorAll('.special-mark')];
    const fits=marks.every(m=>{
      const a=m.getBoundingClientRect(),b=m.parentNode.getBoundingClientRect();
      return a.width<=b.width*.36&&a.height<=b.height*.4&&a.right<=b.right&&a.bottom<=b.bottom&&getComputedStyle(m).whiteSpace==='nowrap';
    });
    const vector=[...document.querySelectorAll('.toy use')].every(u=>u.getBBox().width>0);
    return {fits,vector,count:marks.length,boosters:document.querySelector('.foot').getBoundingClientRect().bottom<=innerHeight,scroll:document.documentElement.scrollWidth>innerWidth};
  });
  assert.deepEqual(result,{fits:true,vector:true,count:19,boosters:true,scroll:false},width+'px '+JSON.stringify(result))
}
await page.setViewportSize({width:320,height:568});
await page.evaluate(()=>begin(42));assert.match(await page.locator('#craftLabel').innerText(),/craft 0\/2/i);
for(const l of [42,43,44]){
  await page.evaluate(async l=>{begin(l);st.progress=st.cfg.target;st.made=1;await showOutcome({frames:[]})},l);
  assert.equal(await page.locator('#goal').innerText(),'Craft 1/2');
  assert.match(await page.locator('#message').innerText(),/Craft 1 more/);
  assert.deepEqual(await page.evaluate(()=>[$('bar').style.width,$('craftBar').style.width]),['100%','50%']);
}
for(const [width,height] of shortScreens){
  await page.setViewportSize({width,height});
  await page.evaluate(()=>begin(198));
  await checkScreen();
  const turn=await state();
  const move=await page.evaluate(()=>E.moves(st.board,st.blockers)[0]);
  for(const i of move)await page.locator('.cell').nth(i).tap();
  await page.waitForFunction(()=>!locked);
  assert.equal((await state()).m,turn.m-1);
  await checkScreen();
}
await page.evaluate(()=>begin(61));
assert(await page.locator('#duetGuide').isVisible());
assert.equal(await page.evaluate(()=>st.turn),0);
for(const [width,height] of [...shortScreens,[320,568],[667,375],[873,393],[393,873]]){
  await page.setViewportSize({width,height});
  assert(await page.locator('#duetGuide').evaluate(x=>x.scrollHeight<=x.clientHeight&&x.scrollWidth<=x.clientWidth),'guide fit '+width);
}
await page.locator('#duetStart').tap();
assert.match(await page.locator('#message').innerText(),/gold-framed/);
for(const [width,height] of [...shortScreens,[320,568],[667,375],[873,393],[393,873]]){
  await page.setViewportSize({width,height});
  await checkScreen();
  if(width===568)assert(await page.evaluate(()=>document.documentElement.scrollHeight<=innerHeight));
  const help=await page.locator('#duetHelp').boundingBox(),foot=await page.locator('.foot').boundingBox();
  assert(help.height>=44&&help.width>=44&&help.x>=0&&help.x+help.width<=width);
  assert(foot.y+foot.height<=height,'Duet boosters fit '+width);
}
assert.equal(await page.locator('.cell.hint').count(),2);
assert.equal(await page.evaluate(()=>st.turn),0);
await page.locator('#duetHelp').tap();assert(await page.locator('#duetGuide').isVisible());
await page.keyboard.press('Escape');
assert(!await page.locator('#leave').isVisible());assert(!await page.locator('#duetGuide').isVisible());
const untouched=await state();
await page.locator('#mapBtn').tap();assert(await page.locator('#leave').isVisible());
await page.locator('#stay').tap();assert.deepEqual(await state(),untouched);
await page.keyboard.press('Escape');assert(await page.locator('#leave').isVisible());
await page.locator('#quit').tap();assert.equal(await page.evaluate(()=>view),'map');
assert.equal(await page.evaluate(()=>save.attempts[61]||0),0);
await page.evaluate(()=>begin(61));assert(!await page.locator('#duetGuide').isVisible());assert.equal(await page.locator('#goal').innerText(),'2 pairs');
assert.deepEqual(await state(),untouched);
await page.locator('#hint').tap();
const duet=await page.evaluate(()=>hints.every(i=>st.board[i].s)?hints:[]);
assert.equal(duet.length,2);
for(const i of duet)await page.locator('.cell').nth(i).tap();
await page.waitForFunction(()=>!locked);assert.equal(await page.evaluate(()=>st.progress),1);
assert(await page.evaluate(()=>[...document.querySelectorAll('.cell')].every((cell,i)=>{
  const t=st.board[i],icon=({row:'rocket',col:'rocket',bomb:'bomb',rainbow:'disco'})[t.s]||'shape'+t.c;
  return cell.querySelector('use').getAttribute('href')==='#'+icon&&cell.querySelector('use').getAttribute('fill')==='url(#gel'+(t.c<0?6:t.c)+')';
})));
assert.equal(await page.locator('.reserve').count(),2);
assert.match(await page.locator('#message').innerText(),/below.*dashed pair above/);
assert.equal(await page.locator('#goal').innerText(),'1 pair');
for(const i of await page.evaluate(()=>hints.slice()))await page.locator('.cell').nth(i).tap();
await page.waitForFunction(()=>!locked);
assert(await page.evaluate(()=>hints.length===2&&hints.every(i=>st.board[i].s)));
for(const i of await page.evaluate(()=>hints.slice()))await page.locator('.cell').nth(i).tap();
await page.waitForFunction(()=>!locked);
assert.equal(await page.evaluate(()=>st.progress),2);
assert(await page.evaluate(()=>!st.ended&&st.cfg.required===3&&craftPending(st)&&!cue));
assert.match(await page.innerText('#goal'),/^Craft/);
assert.equal(await page.getAttribute('#craftTrack','aria-hidden'),'true');
// L81 has the second teaching pair. Wait for a real timer, without spending a move.
await page.evaluate(()=>begin(81));
const initial81=await state();
assert.equal(await page.locator('.cell.hint').count(),0);
await page.waitForFunction(()=>hints.length===2,null,{timeout:9000});
assert.deepEqual(await state(),initial81);
assert(await page.evaluate(()=>hints.every(i=>st.board[i].s)));
await page.locator('#duetHelp').tap();await page.locator('#lessonOn').uncheck();
await page.locator('#duetStart').tap();
await page.reload();
assert.equal(await page.locator('#lessonOn').isChecked(),false);
await page.evaluate(()=>begin(81));
assert(await page.evaluate(()=>!canTeach()&&!lessonTimer&&!hints.length));
await page.locator('#hint').tap();assert.equal(await page.locator('.cell.hint').count(),2);
const hintText=await page.locator('#message').innerText();
await page.locator('.cell').first().tap();
assert.equal(await page.locator('.cell.hint').count(),0);
assert.notEqual(await page.locator('#message').innerText(),hintText);
await page.locator('#duetHelp').tap();await page.locator('#lessonOn').check();
await page.locator('#duetStart').tap();await page.reload();
assert.equal(await page.locator('#lessonOn').isChecked(),true);
await page.evaluate(()=>begin(81));
await page.locator('.cell').first().tap();
assert(await page.evaluate(()=>selected===0&&!lessonTimer));
await page.locator('.cell').first().tap();
assert(await page.evaluate(()=>!!lessonTimer));
await page.locator('#hammer').tap();
assert(await page.evaluate(()=>hammerMode&&!lessonTimer));
await page.evaluate(()=>begin(81));await page.locator('#mapBtn').tap();
assert(await page.evaluate(()=>!canTeach()));
await page.locator('#quit').tap();
assert(await page.evaluate(()=>!lessonTimer&&!st));
await page.evaluate(()=>begin(101));assert(await page.evaluate(()=>!lessonTimer));
await page.locator('#duetHelp').tap();
assert(!await page.locator('#lessonOption').isVisible());
await page.locator('#duetStart').tap();
await page.emulateMedia({reducedMotion:'no-preference'});
await page.evaluate(()=>{begin(1);doSwap(...E.moves(st.board)[0])});
await page.locator('#mapBtn').tap();await page.locator('#quit').tap();
await page.evaluate(()=>begin(1));const restarted=await state();
await page.waitForTimeout(650);assert.deepEqual(await state(),restarted);
assert.equal(await page.evaluate(()=>save.attempts[1]),1);
// Interrupt an actual multi-clear winning animation. Only the near-win starting progress and completed Craft quota are injected.
const fast=await page.evaluate(()=>{
  save.unlocked=5;persist();begin(5);st.progress=st.cfg.target-1;st.made=st.cfg.required;
  const m=E.moves(st.board).find(m=>{const test=E.create(5);test.progress=st.progress;test.made=st.made;
    const r=E.play(test,...m);return r.won&&r.chain>1});
  if(!m)throw Error('missing cascade fixture');
  doSwap(...m);const disk=JSON.parse(localStorage.getItem('dildoDash.v1'));
  return [locked,st.ended,disk.unlocked,disk.attempts[5],disk.stars[5],disk.best[5]===st.score];
});
assert.deepEqual(fast,[true,true,6,1,3,true]);
await page.reload();assert.deepEqual(await page.evaluate(()=>[save.unlocked,save.attempts[5],save.stars[5],save.duetSeen]),[6,1,3,true]);
await page.evaluate(()=>{Storage.prototype.setItem=()=>{throw new DOMException('full','QuotaExceededError')};persist()});
assert(await page.locator('#saveWarning').isVisible());
await page.evaluate(()=>localStorage.removeItem('dildoDash.v1'));await page.reload();
let campaign;
if(process.env.CAMPAIGN==='1'){
  // Fast forward only the presentation. All wins, losses and refills are real.
  campaign=await page.evaluate(()=>{
    let turns=0,losses=0,worst=0;
    for(let l=1;l<=200;l++){
      if(save.unlocked!==l)throw Error('unlock '+l);
      for(let retry=0;retry<100;retry++){
        st=E.create(l,save.attempts[l]||0);st.attempt=retry;
        let result;
        while(!st.ended){result=E.play(st,...E.hint(st)[0]);turns++}
        recordResult(result);recordResult(result);
        if(save.attempts[l]!==retry+1)throw Error('attempt '+l);
        if(result.won){worst=Math.max(worst,retry);break}
        losses++;
      }
      if(!save.stars[l])throw Error('no victory '+l);
    }
    return {turns,losses,worst};
  });
  await page.reload();
  assert.deepEqual(await page.evaluate(()=>[save.unlocked,Object.keys(save.stars).length,Object.keys(save.best).length,world]),[200,200,200,9]);
  assert.equal(await page.locator('.level:disabled').count(),0);
}
// The deliverable is one HTML file. Exercise it separately with no HTTP access.
const offline=await browser.newPage({viewport:{width:568,height:320},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
offline.on('pageerror',e=>errors.push(String(e)));
const requests=[];
offline.on('request',req=>{if(/^https?:/.test(req.url()))requests.push(req.url())});
await offline.context().setOffline(true);
await offline.goto(require('node:url').pathToFileURL(__dirname+'/Dildo-Dash.html').href);
await offline.locator('#continue').tap();
const swap=await offline.evaluate(()=>E.moves(st.board,st.blockers)[0]);
for(const i of swap)await offline.locator('.cell').nth(i).tap();
await offline.waitForFunction(()=>!locked&&st.turn===1);
assert.deepEqual(requests,[]);
assert(await offline.evaluate(()=>scrollY===0&&$('board').getBoundingClientRect().bottom<=innerHeight&&document.querySelector('.foot').getBoundingClientRect().bottom<=innerHeight));
let landscapeOpenings=0;
if(process.env.MATRIX==='1'){
  // Exercise the standalone HTML, without waiting through 600 guide dialogs.
  await offline.evaluate(()=>{save.sound=false;save.duetSeen=true});
  for(const [width,height] of shortScreens){
    await offline.setViewportSize({width,height});
    landscapeOpenings+=await offline.evaluate(()=>{
      const visible=r=>r.left>=0&&r.top>=0&&r.right<=innerWidth+.1&&r.bottom<=innerHeight+.1;
      for(let l=1;l<=200;l++){
        begin(l);showHint();
        const controls=[...document.querySelectorAll('header button,.boost,#duetHelp')]
          .map(e=>e.getBoundingClientRect()).filter(r=>r.width);
        const tile=document.querySelector('.cell:not([hidden])').getBoundingClientRect();
        const message=$('message');
        if(!visible($('board').getBoundingClientRect())||Math.min(tile.width,tile.height)<24||
           controls.length<5||controls.some(r=>!visible(r)||Math.min(r.width,r.height)<44)||
           message.scrollHeight>message.clientHeight||message.scrollWidth>message.clientWidth)
          throw Error('Landscape failure '+innerWidth+'x'+innerHeight+' level '+l);
      }
      return 200;
    });
  }
}
assert.deepEqual(requests,[]);
await offline.close();
assert.equal(errors.length,0);console.log(JSON.stringify({campaign,landscapeOpenings,offlineFileSwap:true,idleLesson:true,duetHelp44:true,duetGuide:true,midCascadeReload:true,quotaWarning:true,cancelAndKeyboard:true,leaveAndReplay:true,svgState:true,viewportsChecked:9,idleOptOutReload:true,narrowTouch:true,duet:true,craft:true,touchViewport:'393x873',tapValid:true,tapInvalidRollback:true,swipeValid:true,hint:true,bonk:true,shuffle:true,levelWinUnlockAndReload:true,landscape:'873x393 board and boosters fit; 1280x720 boosters fit',pageErrors:errors},null,2))}finally{await browser.close();await origin.close()}})().catch(e=>{console.error(e);process.exit(1)});
