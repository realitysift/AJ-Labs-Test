'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const testOrigin=require('./test-origin.cjs');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--no-sandbox']});
 const origin=await testOrigin(),errors=[],checks=[];
 try{
  const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:568,height:320},reducedMotion:'reduce'});
  p.on('pageerror',e=>errors.push(String(e)));
  await p.goto(origin.url);
  assert(!await p.evaluate(()=>document.querySelector('style').textContent.includes(':has(')));
  await p.evaluate(()=>{save.sound=false;save.duetSeen=true});
  for(const [width,height] of [[568,320],[360,640]]){
   await p.setViewportSize({width,height});
   await p.evaluate(()=>begin(1));
   assert.equal(await p.getByRole('group',{name:'Match three board'}).count(),1);
   const report=await p.evaluate(()=>{
    const root=$('board'),r=root.getBoundingClientRect();
    const cells=[...root.children].map(c=>c.getBoundingClientRect());
    const centre=(a,b)=>(a+b)/2;
    const x=cells.slice(0,8).map(c=>centre(c.left,c.right));
    const y=cells.filter((_,i)=>!(i%8)).map(c=>centre(c.top,c.bottom));
    const gx=x.slice(1).map((_,i)=>centre(cells[i].right,cells[i+1].left));
    const gy=y.slice(1).map((_,i)=>centre(cells[8*i].bottom,cells[8*i+8].top));
    let sampled=0,gaps=0,seams=0;
    for(let cy=Math.ceil(r.top)+10;cy<r.bottom-10;cy+=2){
     for(let cx=Math.ceil(r.left)+10;cx<r.right-10;cx+=2){
      const target=document.elementFromPoint(cx,cy);
      const hit=boardHit({target,clientX:cx,clientY:cy});
      sampled++;
      if(!target.closest('.cell'))gaps++;
      if(!Number.isInteger(hit)||hit<0||hit>63)throw Error('missed point '+cx+','+cy);
     }
    }
    function tap(cx,cy,cols,rows){
     const target=document.elementFromPoint(cx,cy);
     const send=kind=>target.dispatchEvent(new PointerEvent(kind,{bubbles:true,isPrimary:true,pointerId:100,clientX:cx,clientY:cy}));
     send('pointerdown');
     if(selected!==-1)throw Error('selected before release');
     send('pointerup');
     if(!cols.includes(selected%8)||!rows.includes(Math.floor(selected/8)))throw Error('wrong cell '+selected+' at '+cx+','+cy);
     seams++;select(selected);
    }
    for(let j=0;j<8;j++)for(let i=0;i<7;i++){
     tap(gx[i],y[j],[i,i+1],[j]);
     tap(x[j],gy[i],[j],[i,i+1]);
     if(j<7)tap(gx[i],gy[j],[i,i+1],[j,j+1]);
    }
    for(let i=0;i<8;i++){
     tap(r.left+4,y[i],[0],[i]);tap(r.right-4,y[i],[7],[i]);
     tap(x[i],r.top+4,[i],[0]);tap(x[i],r.bottom-4,[i],[7]);
    }
    return {sampled,gaps,seams,points:[[gx[2],y[2]],[x[3],gy[4]],[gx[3],gy[3]],[r.left+5,y[5]]]};
   });
   assert.equal(report.seams,193);assert(report.gaps>0);
   for(const [x,y] of report.points){
    await p.touchscreen.tap(x,y);
    const chosen=await p.evaluate(()=>selected);assert(chosen>=0,'real tap missed');
    await p.locator('.cell').nth(chosen).tap();
    assert.deepEqual(await p.evaluate(()=>[selected,st.turn]),[-1,0]);
   }
   checks.push({width,height,sampled:report.sampled,gaps:report.gaps,seams:report.seams,touchTaps:report.points.length});
   const client=await p.context().newCDPSession(p);
   const [x,y]=report.points[0];
   await client.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
   await client.send('Input.dispatchTouchEvent',{type:'touchCancel',touchPoints:[]});
   assert.deepEqual(await p.evaluate(()=>[gesture,selected,st.turn]),[null,-1,0]);
   await client.detach();
   await p.evaluate(()=>begin(1));
   const first=p.locator('.cell').first(),bonk=p.locator('#hammer');
   for(const expected of ['true','false']){
    await bonk.tap();assert.equal(await bonk.getAttribute('aria-pressed'),expected);
   }
   await first.tap();
   await first.evaluate(b=>b.click()); // zero-detail echo from the same tap
   assert.equal(await p.evaluate(()=>selected),0);
   await first.press('Space'); // actual keyboard activation must still work
   assert.equal(await p.evaluate(()=>selected),-1);
   await first.tap();
   await p.waitForTimeout(450);await first.evaluate(b=>b.click());
   assert.equal(await p.evaluate(()=>selected),-1);
   const focus=()=>p.evaluate(()=>Number(document.activeElement.dataset.i));
   await p.locator('#mapBtn').focus();await p.keyboard.press('Tab');assert.equal(await focus(),0);
   await p.keyboard.press('ArrowLeft');assert.equal(await focus(),0);
   await p.keyboard.press('End');await p.keyboard.press('ArrowRight');assert.equal(await focus(),7);
   await p.keyboard.press('ArrowDown');assert.equal(await focus(),15);
   await p.keyboard.press('Home');assert.equal(await focus(),8);
   await p.keyboard.press('Control+End');assert.equal(await focus(),63);
   await p.keyboard.press('Tab');assert.equal(await p.evaluate(()=>document.activeElement.id),'hint');
   await p.keyboard.press('Shift+Tab');assert.equal(await focus(),63);
   const [a,b]=await p.evaluate(()=>E.moves(st.board,st.blockers)[0]);
   await p.locator('.cell').nth(a).focus();await p.keyboard.press('Space');
   assert.equal(await p.locator('.cell').nth(a).getAttribute('aria-pressed'),'true');
   await p.keyboard.press(b===a+1?'ArrowRight':'ArrowDown');assert.equal(await focus(),b);
   await p.keyboard.press('Enter');await p.waitForFunction(()=>!locked);
   assert.equal(await p.evaluate(()=>st.turn),1);
   assert.equal(await p.locator('.cell[tabindex="0"]').count(),1);
   await p.locator('#mapBtn').tap();await p.locator('#quit').tap();
   assert.equal(await p.locator('.app.playing').count(),0);
  }
  await p.setViewportSize({width:568,height:320});
  for(const l of [1,2,61,81,101,198]){
   await p.evaluate(l=>begin(l),l);
   assert(await p.evaluate(()=>document.documentElement.scrollHeight<=innerHeight),'overflow '+l);
  }
  await p.evaluate(()=>{
   for(let l=21;l<=40;l++){
    begin(l);
    const special=st.board.flatMap((t,i)=>t.s?[i]:[]);
    const starter=l<=30||st.cfg.mode==='score'||st.cfg.mode==='sign',copy=$('message').textContent;
    if(special.length!==Number(starter)||starter&&(st.blockers[special[0]]||st.board[special[0]].s!==(l%2?'col':'row')))throw Error('starter '+l);
    if(!starter&&/freebie|rocket/i.test(copy))throw Error('phantom starter '+l);
    if(l===21&&!/Make 3 specials.*freebie/.test(copy))throw Error(copy);
    if(st.cfg.mode==='unwrap'&&!copy.includes('stripes'))throw Error(copy);
    if($('message').scrollHeight>$('message').clientHeight)throw Error('clipped '+l);
   }
  });
  assert.deepEqual(errors,[]);
  console.log(JSON.stringify({checks,keyboard:true,starterChecks:20,shortLayouts:6,errors}));
 }finally{await browser.close();await origin.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
