'use strict';
// Run with node transfer-test.cjs. All data, tabs and clipboards are disposable.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const testOrigin=require('./test-origin.cjs');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--no-sandbox']});
 const origin=await testOrigin(),errors=[],main='dildoDash.v1',bak=main+'.bak';
 const raw={unlocked:200,stars:{},best:{},attempts:{},sound:true,duetSeen:false,idleHints:true};
 for(let i=1;i<=200;i++){raw.stars[i]=1+i%3;raw.best[i]=10000+i;raw.attempts[i]=i}
 const small={unlocked:2,stars:{1:3},best:{1:81000},attempts:{1:99},sound:false,duetSeen:true,idleHints:false};
 const fixture=JSON.stringify(small);
 let p;
 const open=async(data={},mode='normal')=>{
   const context=await browser.newContext({hasTouch:true,isMobile:true,viewport:{width:320,height:568}});
   p=await context.newPage();p.on('pageerror',e=>errors.push(String(e)));
   await p.addInitScript(({data,mode})=>{
    if(location.hash==='#fixture')for(const [k,v] of Object.entries(data))localStorage.setItem(k,v);
    if(mode==='blocked')Object.defineProperty(window,'localStorage',{get(){throw Error('disabled')}});
    Object.defineProperty(navigator,'clipboard',{value:{writeText:async s=>{
      if(mode==='blocked')throw Error('denied');window.mockClipboard=s;
    }}});
   },{data,mode});
   if(mode==='blocked'){
    await context.setOffline(true);
    await p.goto(pathToFileURL(__dirname+'/Dildo-Dash.html').href);
   }else{
    await p.goto(origin.url+'#fixture');
    await p.evaluate(()=>history.replaceState(null,'',location.pathname));
   }
   await p.tap('#backup');
 };
 const read=k=>p.evaluate(k=>localStorage.getItem(k),k);
 const status=()=>p.innerText('#codeStatus'),code=()=>p.inputValue('#code');
 const fill=s=>p.fill('#code',s),act=()=>p.tap('#codeAction');
 const fit=async()=>{
  for(const [width,height] of [[568,320],[320,568]]){
   await p.setViewportSize({width,height});
   assert(await p.locator('#transfer').evaluate(el=>el.clientHeight>=el.scrollHeight&&el.clientWidth>=el.scrollWidth&&
    [...el.querySelectorAll('button')].every(b=>b.offsetHeight>=44)),'dialog fit '+width);
  }
 };
 try{
  await open({[main]:JSON.stringify(raw)});
  const full=await code();
  assert(full.startsWith('DD1.')&&full.length<8192);
  await fit();await act();assert.equal(await p.evaluate(()=>window.mockClipboard),full);
  await p.keyboard.press('Escape');assert.equal(await p.locator('#transfer').isVisible(),false);
  await open({[main]:fixture,[bak]:'occupied'});
  const smallCode=await code();
  await p.tap('#codeMode');
  const malformed=await p.evaluate(()=>['4_0_1','0_1_2','3_-1_2','3_0_01','3_1_'+Number.MAX_SAFE_INTEGER.toString(36),
    '3_1_2_3','3_'+(Number.MAX_SAFE_INTEGER+1).toString(36)+'_2',Array(201).fill('1_1_1').join('.')].map(row=>{
      const body='DD1.'+row;return body+'.'+checkDigits(body);
    }));
  const cases=['',full+'0',full+'A',full+'_',full+'-1',full+'.3_2_1',full.slice(0,-1)+'…',
    full.slice(0,12)+'>'+full.slice(12),full.replace(/^DD1/,'DD0'),full+'x',full.slice(0,-6),'x'.repeat(8193),...malformed];
  for(const input of cases){
   await fill(input);await act();
   assert.match(await status(),/too long|Unknown save|Damaged/);
   assert.equal(await read(main),fixture);assert.equal(await read(bak+'.1'),null);
  }
  await fill(' '+full+' ');await act();await fit();
  assert.match(await status(),/2 → 200/);assert.equal(await read(main),fixture);
  await fill(smallCode);await act();assert.match(await status(),/up to date/);
  await fill(full);await act();assert.equal(await read(main),fixture);await act();
  assert.match(await status(),/Merged and saved/);
  const expected=structuredClone(raw);
  for(const k of ['stars','best','attempts'])expected[k][1]=small[k][1];
  for(const k of ['sound','idleHints','duetSeen'])expected[k]=small[k];
  assert.deepEqual(JSON.parse(await read(main)),expected);
  assert.equal(await read(bak),'occupied');assert.equal(await read(bak+'.1'),fixture);
  await p.tap('#codeClose');assert.match(await p.innerText('#progress'),/200 \/ 200/);
  await p.reload();assert.deepEqual(await p.evaluate(()=>save),expected);
  await p.tap('#backup');await p.tap('#codeMode');await fill(full);await act();
  assert.match(await status(),/up to date/);assert.equal(await read(bak+'.2'),null);
  await open({[main]:fixture});await p.tap('#codeMode');await fill(full);await act();
  const other=await p.context().newPage();
  await other.goto(origin.url);await other.tap('#sound');
  const newer=await read(main);assert.notEqual(newer,fixture);
  await act();assert.match(await status(),/stopped/);assert.equal(await read(main),newer);
  assert.equal(await p.evaluate(()=>save.unlocked),2);assert.equal(await read(bak),null);
  await open({[main]:fixture});await p.tap('#codeMode');
  const variants=[full.slice(0,55)+'\n'+full.slice(55),full.slice(0,15)+' '+full.slice(15),full+'.',
    '“'+full+'”','Code: '+full,full.slice(0,7)+'\u200b'+full.slice(7),'Here you go '+full+' cheers',
    full+'. Saved 3 Dec.',full+' (note)',full+' - note',full+' 3 December',
    full.match(/.{1,60}/g).join('\n> '),full.match(/.{1,60}/g).join('\u00ad'),full+'…',full+'...',
    '>> '+full.match(/.{1,48}/g).join('\r\n>> '),full.match(/.{1,59}/g).join('\n>')+' · Level 200'];
  // Verify exact round trips including wrapping of the header and checksum.
  assert(await p.evaluate(({variants,full})=>variants.every(v=>progressCode(decodeProgress(v))===full),{variants,full}));
  assert(await p.evaluate(()=>{
   const max=Number.MAX_SAFE_INTEGER;
   const data={unlocked:200,stars:{},best:{},attempts:{}};
   for(let i=1;i<=200;i++){data.stars[i]=3;data.best[i]=max;data.attempts[i]=max-1}
   const code=progressCode(data);
   return code.length<8192&&progressCode(decodeProgress(code.match(/.{1,48}/g).join('\n> ')))===code;
  }));
  for(const v of variants){
   await fill(v);await act();assert.match(await status(),/2 → 200/);assert.equal(await read(main),fixture);
  }
  await fill(full+'\n> D D 1.'+smallCode.slice(4));await act();assert.match(await status(),/just one/);
  await fill(full+' '+smallCode);await act();assert.match(await status(),/just one/);
  const cleared=await p.evaluate(()=>progressCode({unlocked:2,stars:{2:2},best:{},attempts:{}}));
  await fill(cleared);await act();assert.match(await status(),/2 → 3/);await act();assert.equal(JSON.parse(await read(main)).unlocked,3);
  // Complete a real round in the engine, then import higher results through the dialog each time.
  await open({[main]:fixture});
  for(let n=1;n<=12;n++){
   await p.tap('#codeClose');
   const incoming=await p.evaluate(n=>{
    begin(1);
    let r;while(!st.ended)r=E.play(st,...E.hint(st)[0]);
    recordResult(r);showMap();
    return progressCode({unlocked:2,stars:{},best:{1:1000000+n},attempts:{}});
   },n);
   const before=await read(main);
   assert.equal(JSON.parse(before).attempts[1],99+n);
   await p.tap('#backup');await p.tap('#codeMode');await fill(incoming);await act();await act();
   assert.match(await status(),/Merged and saved/);
   assert.equal(await read(n>8?main+'.merge.latest':bak+(n>1?'.'+(n-1):'')),before);
   assert.equal(JSON.parse(await read(main)).best[1],1000000+n);
  }
  const lastMerge=await read(main+'.merge.latest');
  await p.evaluate(k=>localStorage.setItem(k,'{broken'),main);
  await p.reload();await p.tap('#sound');
  assert.equal(await read(main+'.repair.latest'),'{broken');assert.equal(await read(main+'.merge.latest'),lastMerge);
  assert.equal(JSON.parse(await read(main)).unlocked,1);
  for(const fault of ['full','quota','silent']){
   await open({[main]:fixture});await p.tap('#codeMode');await fill(full);await act();
   await p.evaluate(({fault,bak,main})=>{
    if(fault==='full')for(let i=0;i<8;i++)localStorage.setItem(bak+(i?'.'+i:''),'occupied');
    {
     const set=Storage.prototype.setItem;
     Storage.prototype.setItem=function(k,v){if(fault==='silent'&&k===main)return;
      if(k===(fault==='full'?main+'.merge.latest':main))throw Error('quota');set.call(this,k,v)};
    }
   },{fault,bak,main});
   await act();assert.match(await status(),/stopped/);
   assert.equal(await read(main),fixture);assert.equal(await p.evaluate(()=>save.unlocked),2);
   assert.equal(await read(bak),fault==='full'?'occupied':fixture);
  }
  // Highest accepted attempt count must remain safe after another round and reload.
  await open();
  const edge=await p.evaluate(()=>progressCode({unlocked:1,stars:{},best:{},attempts:{1:Number.MAX_SAFE_INTEGER-1}}));
  await p.tap('#codeMode');await fill(edge);await act();await act();await p.tap('#codeClose');
  await p.tap('#continue');await p.evaluate(()=>recordResult({lost:true}));
  await p.reload();assert.deepEqual(await p.evaluate(()=>[save.attempts[1],damaged]),[Number.MAX_SAFE_INTEGER-1,false]);
  await open({},'blocked');await p.tap('#codeMode');await fill(full);await act();
  assert.match(await status(),/Memory only/);await act();assert.match(await status(),/memory only/);
  assert.equal(await code(),full);await act();assert.match(await status(),/manually/);
  assert.deepEqual(await p.locator('#code').evaluate(c=>[c.selectionStart,c.selectionEnd]),[0,full.length]);
  await p.tap('#codeClose');await p.tap('#continue');assert.equal(await p.evaluate(()=>st.cfg.l),200);
  assert.deepEqual(errors,[]);
  console.log({levels:200,chars:full.length,rejected:cases.length,mergeReload:true,staleTab:true,merges:12,repair:true,pasteVariants:variants.length,
   quota:true,offlineFileMemory:true,clipboardMock:true,fit:true,errors});
 }finally{await browser.close();await origin.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
