'use strict';
// Run with optional path to the exact R14 HTML. No shared browser data.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--no-sandbox']});
  try{
    const p=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
    const errors=[],network=[],sizes={};let checks=0,holes=0,seams=0,swipes=0;
    p.on('pageerror',e=>errors.push(String(e)));
    p.on('request',req=>{if(/^https?:/.test(req.url()))network.push(req.url())});
    await p.context().setOffline(true);
    const open=async path=>p.goto(pathToFileURL(path).href);
    const measure=async (tag,l)=>{
      sizes[tag]=await p.evaluate(l=>{
        begin(l);
        const cells=[...document.querySelectorAll('.cell:not([hidden])')];
        const widths=cells.filter(c=>!c.querySelector('.special')).map(c=>c.querySelector('use').getBoundingClientRect().width);
        return {count:cells.length,cell:cells[0].getBoundingClientRect().width,
          min:Math.min(...widths),max:Math.max(...widths)};
      },l);
      if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/'+tag+'.png'});
    };
    let original;
    if(process.argv[2]){
      await open(process.argv[2]);await measure('parent',1);
      original=await p.evaluate(()=>{
        const data={...save,unlocked:200,stars:{1:3,2:2,199:1},best:{1:7100,2:4230,199:4985},attempts:{1:2,2:1,199:3},radarOn:false,idleHints:false};
        return {code:progressCode(data),data};
      });
    }
    await open(__dirname+'/Dildo-Dash.html');
    if(original){
      assert.equal(await p.evaluate(code=>progressCode(decodeProgress(code)),original.code),original.code);
      await p.evaluate(data=>localStorage.setItem('dildoDash.v1',JSON.stringify(data)),original.data);
      await p.reload();
      assert(await p.evaluate(old=>save.unlocked===200&&save.best[1]===7100&&save.stars[2]===2&&save.attempts[199]===3&&
        save.radarOn===false&&save.idleHints===false&&progressCode(save)===old.code,original));
      await p.evaluate(()=>localStorage.removeItem('dildoDash.v1'));await p.reload();
    }
    for(const l of [1,2,3,4,6,26])await measure('L'+l,l);
    assert(sizes.L1.min/sizes.L1.cell>.64);
    if(original)assert(sizes.L1.min>sizes.parent.max*1.35);
    const client=await p.context().newCDPSession(p);
    const swipe=async(a,b)=>{
      for(const [type,points] of [['touchStart',[a]],['touchMove',[b]],['touchEnd',[]]])
        await client.send('Input.dispatchTouchEvent',{type,touchPoints:points});
    };
    for(const [width,height] of [[320,568],[390,844],[568,320],[873,393]]){
      await p.setViewportSize({width,height});
      for(const level of [2,3,4,6]){
        const test=await p.evaluate(l=>{
          begin(l);
          const {shape}=st.cfg,root=$('board'),rect=root.getBoundingClientRect();
          const cells=[...root.children],{slots,open,side}=shape;
          const fail=msg=>{throw Error(l+' '+innerWidth+' '+msg)};
          if(rect.bottom>innerHeight+.1||document.documentElement.scrollWidth>innerWidth)fail('overflow');
          if(document.activeElement!==cells[slots[0]]||cells.filter(c=>c.tabIndex===0).length!==1)fail('focus');
          const boxes=cells.map(c=>c.getBoundingClientRect());
          const mid=(a,b)=>(a+b)/2;
          const cx=x=>{const r=boxes[slots.find(i=>i%8===x)];return mid(r.left,r.right)};
          const cy=y=>{const r=boxes[slots.find(i=>(i>>3)===y)];return mid(r.top,r.bottom)};
          const at=i=>({x:cx(i%8),y:cy(i>>3)});
          const probe=(x,y)=>boardHit({clientX:x,clientY:y,target:document.elementFromPoint(x,y)});
          let holes=0,seams=0,voidTap,edge;
          for(let i=0;i<64;i++){
            const c=cells[i],r=boxes[i];
            if(c.hidden!==!open[i]||c.disabled!==!open[i])fail('flags '+i);
            if(!open[i]){
              c.focus();if(document.activeElement===c||r.width||c.tabIndex!==-1)fail('void focus');
            }else if(Math.min(r.width,r.height)<24||Math.abs(r.width-r.height)>1)fail('size');
            if(i%8>=side||(i>>3)>=side)continue;
            const {x,y}=at(i);
            if(probe(x,y)!==(open[i]?i:-1))fail('hit '+i);
            if(!open[i]){voidTap=at(i);holes++}
            for(const j of [i+1,i+8]){
              if(!E.adjacent(i,j)||j%8>=side||(j>>3)>=side)continue;
              const b=at(j),id=probe(mid(x,b.x),mid(y,b.y));
              if(![open[i]?i:-1,open[j]?j:-1].includes(id))fail('seam '+i+' '+j+' '+id);
              if(open[i]!==open[j])edge=open[i]?[at(i),at(j)]:[at(j),at(i)];
              seams++;
            }
          }
          return {first:slots[0],last:slots.at(-1),holes,seams,voidTap,edge,move:E.moves(st.board)[0].map(at)};
        },level);
        checks++;holes+=test.holes;seams+=test.seams;
        await p.keyboard.press('Control+End');
        assert.equal(await p.evaluate(()=>boardIndex),test.last);
        await p.keyboard.press('Control+Home');
        assert.equal(await p.evaluate(()=>boardIndex),test.first);
        if(level===3){
          await p.keyboard.press('ArrowDown');await p.keyboard.press('ArrowDown');
          assert.equal(await p.evaluate(()=>boardIndex),40);
          await p.keyboard.press('ArrowUp');assert.equal(await p.evaluate(()=>boardIndex),8);
        }
        await p.touchscreen.tap(test.voidTap.x,test.voidTap.y);
        assert(await p.evaluate(()=>selected===-1&&st.turn===0));
        await swipe(...test.edge);
        assert(await p.evaluate(()=>!locked&&st.turn===0&&selected===-1));
        await swipe(...test.move);await p.waitForFunction(()=>!locked&&st.turn===1);swipes++;
        await p.evaluate(l=>begin(l),level);
        for(const pt of test.move)await p.touchscreen.tap(pt.x,pt.y);
        await p.waitForFunction(()=>!locked&&st.turn===1);
      }
    }
    assert.deepEqual(network,[]);assert.deepEqual(errors,[]);
    console.log(JSON.stringify({sizes,checks,holes,seams,swipes,oldSaveAndDD1:!!original,network,errors}));
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
