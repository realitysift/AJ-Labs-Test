'use strict';
// Each case uses disposable Chromium local storage. No access to player profiles.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const testOrigin=require('./test-origin.cjs');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--no-sandbox']});
  const origin=await testOrigin();
  try{
    let p,context;
    const errors=[];

    const main='dildoDash.v1',bak=main+'.bak',broken='{"unlocked":7,';
    const read=k=>p.evaluate(k=>localStorage.getItem(k),k);
    const warning=()=>p.locator('#saveWarning').innerText();
    const write=()=>p.locator('#sound').tap();
    const seed=async(raw,extras={})=>{
      if(context)await context.close();
      context=await browser.newContext({viewport:{width:360,height:740},isMobile:true,hasTouch:true});
      p=await context.newPage();
      p.on('pageerror',e=>errors.push(String(e)));
      const entries={[main]:raw,...extras};
      // Seed synchronously before game startup. Never repair missing storage on reload.
      await p.addInitScript(data=>{
        if(location.hash!=='#fixture')return;
        for(const [k,v] of Object.entries(data))localStorage.setItem(k,v);
      },entries);
      await p.goto(origin.url+'#fixture');
      await p.evaluate(()=>history.replaceState(null,'',location.href.split('#')[0]));
      assert.deepEqual(await p.evaluate(()=>({...localStorage})),entries,'initial fixture');
    };
    const reloadAndCompare=async()=>{
      const snapshot=()=>p.evaluate(()=>({...localStorage}));
      const expected=await snapshot();
      await p.reload();
      assert.equal(p.url(),origin.url);
      assert.deepEqual(await snapshot(),expected,'exact storage after reload');
    };
    for(const raw of [broken,'{"unlocked":201}','{"unlocked":0}','{"unlocked":"2"}','null','']){
      await seed(raw);
      assert.match(await warning(),/damaged.*fresh/);
      assert.equal(await read(main),raw);assert.equal(await read(bak),null);
      await write();
      assert.equal(await read(bak),raw);
      assert.equal(JSON.parse(await read(main)).unlocked,1);
      assert.match(await warning(),/backed up/);
      await reloadAndCompare();assert(!await p.locator('#saveWarning').isVisible());
      await write();assert.equal(await read(bak),raw);assert.equal(await read(bak+'.1'),null);
    }
    const partial=JSON.stringify({unlocked:7,stars:{1:2,2:4,9:1},best:{1:1400,2:-2},attempts:{7:1},sound:1});
    await seed(partial,{[bak]:'earlier'});
    assert.match(await warning(),/Valid progress was recovered/);await write();
    assert.equal(await read(bak),'earlier');assert.equal(await read(bak+'.1'),partial);
    const clean=JSON.parse(await read(main));
    assert.deepEqual([clean.unlocked,clean.stars,clean.attempts,clean.best],[7,{1:2},{7:1},{1:1400}]);
    await reloadAndCompare();assert.deepEqual(await p.evaluate(()=>save),clean);
    await seed(broken,Object.fromEntries(Array.from({length:8},(_,i)=>[bak+(i?'.'+i:''),'keep'+i])));
    await write();assert.equal(await read(main+'.repair.latest'),broken);
    assert.equal(JSON.parse(await read(main)).unlocked,1);assert.match(await warning(),/backed up/);
    await reloadAndCompare();
    for(let i=0;i<8;i++)assert.equal(await read(bak+(i?'.'+i:'')),'keep'+i);
    for(const failKey of [bak,main]){
      await seed(broken);
      await p.evaluate(k=>{
        const set=Storage.prototype.setItem;
        Storage.prototype.setItem=function(key,value){
          if(key===k)throw new DOMException('quota','QuotaExceededError');
          return set.call(this,key,value);
        };
        window.retry=()=>{Storage.prototype.setItem=set};
      },failKey);
      await write();assert.match(await warning(),/untouched/);assert.equal(await read(main),broken);
      await p.evaluate(()=>window.retry());await write();
      assert.equal(await read(bak),broken);assert.equal(await read(bak+'.1'),null);
      assert.equal(JSON.parse(await read(main)).unlocked,1);
    }
    await seed(broken);
    await p.evaluate(()=>{Storage.prototype.setItem=()=>{}});
    await write();assert.match(await warning(),/untouched/);assert.equal(await read(main),broken);
    await seed(broken);
    const newer='{"unlocked":88}';
    await p.evaluate(([k,v])=>localStorage.setItem(k,v),[main,newer]);
    await write();assert.match(await warning(),/Another save/);assert.equal(await read(main),newer);
    await seed(newer);
    await p.addInitScript(()=>{
      const get=Storage.prototype.getItem;
      Storage.prototype.getItem=()=>{throw new DOMException('blocked','SecurityError')};
      window.allowRead=()=>{Storage.prototype.getItem=get};
    });
    await p.reload();assert.match(await warning(),/Storage is blocked/);
    await p.evaluate(()=>window.allowRead());await write();
    assert.equal(await read(main),newer);
    assert.deepEqual(errors,[]);
    console.log('PASS invalid roots (6), partial recovery, backup collision and exhaustion, both quota faults and retry, backup readback, changed save, blocked read');
  }finally{await browser.close();await origin.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
