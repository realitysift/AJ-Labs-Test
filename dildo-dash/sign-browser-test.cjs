'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--no-sandbox']});
  try{
    const p=await browser.newPage({viewport:{width:320,height:568},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
    const errors=[],network=[],turns=[];let checks=0;
    p.on('pageerror',e=>errors.push(String(e)));
    p.on('request',r=>{if(/^https?:/.test(r.url()))network.push(r.url())});
    await p.context().setOffline(true);
    await p.goto(pathToFileURL(__dirname+'/Dildo-Dash.html').href);
    await p.tap('#continue');
    const read=()=>p.evaluate(()=>[$('goal').innerText,$('craftLabel').innerText,$('message').innerText]);
    assert.deepEqual((await read()).slice(0,2),['0/64 lit','Craft 0/1']);
    for(const i of [26,34])await p.tap('[data-i="'+i+'"]');
    await p.waitForFunction(()=>!locked&&st.turn===1);
    const result=await read();
    assert.deepEqual(result.slice(0,2),['7/64 lit','Craft 1/1 ✓']);
    assert.match(result[2],/^\+7 bulbs/);
    assert(await p.evaluate(()=>st.score===4370&&!st.ended));
    for(const [width,height] of [[320,568],[360,640],[390,844],[568,320],[640,340],[873,393]]){
      await p.setViewportSize({width,height});
      checks+=await p.evaluate(()=>{
        let count=0;
        for(let l=1;l<=200;l++){
          if(E.levelConfig(l).mode!=='sign')continue;
          begin(l);
          for(const state of ['start','hint','full','pending']){
            if(state==='hint')showHint();
            if(state==='full'){st.progress=st.cfg.target-1;st.made=st.cfg.required;render()}
            if(state==='pending'){st.progress=st.cfg.target;st.made=0;render()}
            const ids=['levelLabel','goal','mainLabel','craftLabel','message','board','hint','shuffle'];
            for(const id of ids){
              const e=$(id),r=e.getBoundingClientRect();
              if(!r.width||r.left<-.1||r.right>innerWidth+.1||r.bottom>innerHeight+.1||
                e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1)
                throw Error([id,l,state,innerWidth,r.bottom,e.scrollWidth,e.clientWidth,e.scrollHeight,e.clientHeight].join(' '));
            }
            if(state==='pending'&&(!$('goal').textContent.startsWith('Craft')||!$('mainLabel').textContent.includes('✓')))throw Error('pending');
            count++;
          }
        }
        begin(4);
        if($('meters').classList.contains('sign')||$('goal').textContent.includes('lit'))throw Error('stale sign');
        return count;
      });
    }
    await p.setViewportSize({width:390,height:844});await p.reload();
    await p.tap('#continue');
    for(let l=1;l<=3;l++){
      let i=0;
      while(!await p.evaluate(()=>st.ended)){
        const pair=await p.evaluate(()=>E.hint(st)[0]);
        for(const cell of pair)await p.tap('[data-i="'+cell+'"]');
        await p.waitForFunction(()=>!locked);
        assert(++i<=20);
      }
      assert(await p.evaluate(l=>save.unlocked===l+1&&save.stars[l]>0,l));
      turns.push(i);await p.tap('#modalMain');
    }
    await p.reload();assert.equal(await p.evaluate(()=>save.unlocked),4);
    assert.deepEqual(errors,[]);assert.deepEqual(network,[]);
    console.log(JSON.stringify({checks,turns,result,errors,network}));
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
