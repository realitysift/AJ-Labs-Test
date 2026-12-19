'use strict';
// Local rendering microbenchmark, not physical-device FPS.
const {chromium}=require('playwright'),{pathToFileURL}=require('node:url');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--no-sandbox']});
  try{
    const p=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
    await p.goto(pathToFileURL(process.argv[2]||__dirname+'/Dildo-Dash.html').href);
    const client=await p.context().newCDPSession(p);
    await client.send('Emulation.setCPUThrottlingRate',{rate:4});
    console.log(await p.evaluate(()=>{
      begin(1);
      const frames=[];
      while(!st.ended)frames.push(...E.play(st,...E.moves(st.board)[0]).frames);
      function bench(change){
        const times=[];let reused=0;
        for(let i=0;i<110;i++){
          const cell=$('board').children[0],node=cell.querySelector('use');
          selected=change?-1:i%64;
          const frame=change?frames[i%frames.length]:frames[0];
          const start=performance.now();render(frame);void document.body.offsetHeight;
          if(i>=10){times.push(performance.now()-start);if(node&&cell.querySelector('use')===node)reused++}
        }
        times.sort((a,b)=>a-b);return {median:times[49],p95:times[94],reused};
      }
      return {frames:frames.length,selection:bench(false),animation:bench(true)};
    }));
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
