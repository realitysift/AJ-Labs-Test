'use strict';
// CHROMIUM=... node world-test.cjs. Isolated file contexts, no network or user saves.
const assert=require('node:assert/strict'),{chromium}=require('playwright'),{pathToFileURL}=require('node:url');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--no-sandbox']});
 const errors=[],results=[];
 try{
  for(const [width,height] of [[320,568],[390,844],[568,320],[873,393]]){
   const p=await b.newPage({viewport:{width,height},isMobile:true,hasTouch:true,reducedMotion:'reduce',offline:true});
   p.on('pageerror',err=>errors.push(String(err)));
   p.on('request',req=>{if(/^https?:/.test(req.url()))errors.push(req.url())});
   await p.goto(pathToFileURL(__dirname+'/Dildo-Dash.html').href);
   assert.equal(await p.locator('.level:disabled').count(),19);
   assert.equal(await p.getByRole('button',{name:/^Level 1, Light the sign, Square, 0 of 3 stars/}).count(),1);
   assert.equal(await p.locator('#localStars').textContent(),'★ 0 / 60');
   await p.evaluate(()=>{
    save.unlocked=200;save.duetSeen=true;
    for(let i=1;i<=200;i+=20)save.stars[i]=3;
    showMap();world=0;renderMap();
    window.measure=(pairs)=>{
     function luminance(css){
      const v=css.match(/\d+/g).slice(0,3).map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);
      return .2126*v[0]+.7152*v[1]+.0722*v[2]+.05;
     }
     return pairs.map(([fg,bg])=>{
      const a=luminance(getComputedStyle(document.querySelector(fg)).color);
      const c=luminance(bg==='ink'?(()=>{
       const el=document.createElement('span');el.style.color='var(--ink)';document.body.append(el);
       const rgb=getComputedStyle(el).color;el.remove();return rgb;
      })():getComputedStyle(document.querySelector(bg)).backgroundColor);
      return [fg,Math.max(a,c)/Math.min(a,c)];
     });
    };
   });
   const scenes=[],themes=[],greetings=[],ratios=[];
   for(let w=0;w<10;w++){
    if(w)await p.tap('#next');
    const card=await p.evaluate(w=>{
     const root=document.documentElement;
     const check=(ok,msg)=>{if(!ok)throw Error('World '+(w+1)+' '+msg)};
     check(root.scrollWidth<=innerWidth+1,'map overflow');
     check($('destination').scrollWidth<=$('destination').clientWidth+1,'heading overflow');
     check($('arrival').textContent.includes(places[w][0]),'status');
     check($('route').children.length===10&&$('route').children[w].classList.contains('here'),'route');
     check($('prev').disabled===(w===0)&&$('next').disabled===(w===9),'navigation limits');
     check($('world').textContent.endsWith('1/20')&&$('progress').textContent==='10 / 200 cleared','progress');
     check($('localStars').getAttribute('aria-label')==='3 of 60 stars earned here','stars');
     check($('levels').children.length===20,'level count');
     for(const [i,el] of [...$('levels').children].entries()){
      const n=w*20+i+1,c=E.levelConfig(n),r=el.getBoundingClientRect();
      check(r.width>=44&&r.height>=44&&el.scrollWidth<=el.clientWidth+1,'target '+n);
      const label=el.getAttribute('aria-label');
      check(label.startsWith('Level '+n+', ')&&label.includes(c.shape.name)&&!label.includes('undefined'),'name '+n);
      const rects=[...el.querySelectorAll('rect')],step=16/c.shape.side;
      const preview=rects.flatMap(rect=>Array.from({length:Math.round(rect.width.baseVal.value/step)},(_,x)=>
       8*Math.round(rect.y.baseVal.value/step)+Math.round(rect.x.baseVal.value/step)+x));
      check(String(preview)===String(c.shape.slots),'mask '+n);
     }
     const pairs=[...['#passport','#localStars','#notice','#destination'].map(s=>[s,'.hero']),
      ['#continue','#continue'],['.level .stars','.level'],['.level','.level'],['.brand','ink']];
     if(w===9)pairs.push(['.level.current','.level.current'],['.level.current .stars','.level.current']);
     return {scene:$('postmark').innerHTML,theme:places[w][2],name:places[w][0],text:$('notice').textContent,contrast:measure(pairs)};
    },w);
    assert.equal(await p.getByRole('heading',{name:card.name,exact:true}).count(),1);
    scenes.push(card.scene);themes.push(card.theme);greetings.push(card.text);
    await p.locator('.level').nth(4).tap();
    const game=await p.evaluate(w=>{
     const r=$('board').getBoundingClientRect();
     return {level:st.cfg.l,focus:document.activeElement===$('board').children[st.cfg.shape.slots[0]],
      fit:r.bottom<=innerHeight+1&&r.right<=innerWidth+1&&r.left>=0&&r.top>=0&&document.documentElement.scrollWidth<=innerWidth+1,
      badge:$('badge').innerHTML,contrast:measure([['.stat strong','.stat'],['.stat label','.stat'],['.message','ink'],['#edition','ink']])};
    },w);
    assert.equal(game.level,w*20+5);assert(game.focus&&game.fit,JSON.stringify([width,w,game.focus,game.fit]));
    assert.equal(game.badge,card.scene);
    assert.equal(await p.getByRole('note',{name:'World '+(w+1)+', '+card.name,exact:true}).count(),1);
    const pairs=[...card.contrast,...game.contrast];
    for(const [s,v] of pairs)assert(v>=4.5,[width,w+1,s,v].join(' '));
    ratios.push(+Math.min(...pairs.map(a=>a[1])).toFixed(2));
    // Exercise genuine end-of-world results without writing synthetic progress.
    // The full save and retry sequence runs separately in browser-test.cjs.
    const transition=await p.evaluate(w=>{
     const n=20*(w+1);let result;
     for(let retry=0;retry<30;retry++){
      begin(n);st=E.create(n,retry);
      while(!st.ended)result=E.play(st,...E.hint(st)[0]);
      if(result.won)break;
     }
     if(!result.won)throw Error('No win at '+n);
     end(result);
     return [$('modalTitle').textContent===places[w][7],
      $('modalCopy').textContent.includes(w<9?'Next stop · '+places[w+1][0]:'All 200 stages'),
      $('modalMain').textContent,document.activeElement===$('modalMain')];
    },w);
    assert.deepEqual(transition,[true,true,w<9?'Next level':'Try again',true]);
    if(w<9){
     await p.tap('#modalMain');
     assert.deepEqual(await p.evaluate(()=>[st.cfg.l,document.body.dataset.region]),[20*(w+1)+1,String(w+1)]);
    }else{
     await p.tap('#modalAlt');assert.equal(await p.locator('.level.current').getAttribute('aria-current'),'step');
    }
    await p.evaluate(w=>{showMap();world=w;renderMap()},w);
   }
   for(const a of [scenes,themes,greetings])assert.equal(new Set(a).size,10);
   results.push({width,height,ratios});await p.close();
  }
  assert.deepEqual(errors,[]);console.log(JSON.stringify(results));
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
