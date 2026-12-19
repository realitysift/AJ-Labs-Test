const {chromium}=require('playwright'); const assert=require('node:assert/strict');const path=require('node:path');
(async()=>{let browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,headless:true,args:['--no-sandbox']});
const page=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:2,reducedMotion:'reduce'});let errors=[];page.on('pageerror',e=>errors.push(String(e)));await page.goto('file://'+path.join(__dirname,'Dildo-Dash.html'));
assert.equal(await page.locator('.level').count(),20);assert.equal(await page.locator('.level:disabled').count(),19);
await page.locator('#sound').tap();await page.locator('#continue').tap();assert.equal(await page.locator('.cell').count(),64);
const rect=await page.locator('#board').boundingBox();assert(rect.x>=0&&rect.x+rect.width<=393&&rect.y+rect.height<=873);
const state=()=>page.evaluate(()=>({l:st.cfg.l,m:st.movesLeft,board:JSON.stringify(st.board),score:st.score,locked}));
let before=await state();const invalid=await page.evaluate(()=>{for(let i=0;i<64;i++){for(let j of [i+1,i+8])if(DashEngine.adjacent(i,j)&&!DashEngine.legalMove(st.board,i,j))return [i,j]}});
await page.locator('.cell').nth(invalid[0]).tap();await page.locator('.cell').nth(invalid[1]).tap();assert.deepEqual(await state(),before);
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
  for(let i=0;i<24;i++)st.board[i]=E.tile(i%6,['row','col','bomb',''][Math.floor(i/6)]);
  st.board[24]=E.tile(-1,'rainbow');render()
});
for(const [width,height] of [[320,568],[360,640],[393,873],[412,915],[873,393],[1280,720]]){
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
await page.evaluate(()=>begin(61));
const untouched=await state();
await page.locator('#mapBtn').tap();assert(await page.locator('#leave').isVisible());
await page.locator('#stay').tap();assert.deepEqual(await state(),untouched);
await page.keyboard.press('Escape');assert(await page.locator('#leave').isVisible());
await page.locator('#quit').tap();assert.equal(await page.evaluate(()=>view),'map');
assert.equal(await page.evaluate(()=>save.attempts[61]||0),0);
await page.evaluate(()=>begin(61));assert.equal(await page.locator('#goal').innerText(),'2 pairs');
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
await page.emulateMedia({reducedMotion:'no-preference'});
await page.evaluate(()=>{begin(1);doSwap(...E.moves(st.board)[0])});
await page.locator('#mapBtn').tap();await page.locator('#quit').tap();
await page.evaluate(()=>begin(1));const restarted=await state();
await page.waitForTimeout(650);assert.deepEqual(await state(),restarted);
assert.equal(await page.evaluate(()=>save.attempts[1]),1);
assert.equal(errors.length,0);await browser.close();console.log(JSON.stringify({cancelAndKeyboard:true,leaveAndReplay:true,svgState:true,viewportsChecked:6,duet:true,craft:true,touchViewport:'393x873',tapValid:true,tapInvalidRollback:true,swipeValid:true,hint:true,bonk:true,shuffle:true,levelWinUnlockAndReload:true,landscape:'873x393 board and boosters fit; 1280x720 boosters fit',pageErrors:errors},null,2))})().catch(e=>{console.error(e);process.exit(1)});
