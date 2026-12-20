'use strict';
// Screen for repeated luminance excursions in the actual 318ms burst painter.
// This is an overlay proxy, not a WCAG conformance test or a device measurement.
const assert=require('node:assert/strict'),{chromium}=require('playwright'),{pathToFileURL}=require('node:url');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--no-sandbox']});
 try{
   const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844},reducedMotion:'reduce'});
   const errors=[];p.on('pageerror',e=>errors.push(String(e)));
   await p.context().setOffline(true);
   await p.goto(pathToFileURL(process.argv[2]||__dirname+'/Dildo-Dash.html').href);
   const report=await p.evaluate(async()=>{
     save.sound=false;
     const canvas=document.createElement('canvas'),s=192,n=s*s;
     canvas.width=canvas.height=s;
     const g=canvas.getContext('2d',{willReadFrequently:true});
     const linear=Array.from({length:256},(_,i)=>i<=10?i/3294.6:((i/255+.055)/1.055)**2.4);
     const details=[];
     // Count 4+ pairs of opposing changes anywhere in the sequence. Each pair
     // may span several frames. Overcount saturated red by ignoring delta-UV.
     function scan(kind,attempt,hz){
       const state=E.create(1,attempt);
       state.board[27]=E.tile(-1,'rainbow');state.board[28]=E.tile(kind==='row'?2:-1,kind);
       const r=E.play(state,27,28),f=r.frames[1],prev=r.frames[0];
       const painter=burstPainter(g,f,prev,r,[27,28],[],r.combo,8);
       const high=new Float32Array(n),low=new Float32Array(n),dir=new Int8Array(n),
         edges=new Uint8Array(n),red=new Uint8Array(n),redEdges=new Uint8Array(n);
       let peak=0;
       const steps=Math.ceil(.318*hz);
       for(let j=-1;j<=steps;j++){
         g.resetTransform();g.globalAlpha=1;g.fillStyle='#303765';g.fillRect(0,0,s,s);
         if(j>=0&&j<steps){g.setTransform(s/8,0,0,s/8,s/16,s/16);painter(j/(hz*.318))}
         const d=g.getImageData(0,0,s,s).data;
         for(let i=0;i<n;i++){
           const a=linear[d[4*i]],b=linear[d[4*i+1]],c=linear[d[4*i+2]];
           const y=.2126*a+.7152*b+.0722*c,sat=+(a>=.8*(a+b+c)&&a>0);
           if(j<0)high[i]=low[i]=y;
           if(red[i]!==sat){redEdges[i]++;red[i]=sat}
           high[i]=Math.max(y,high[i]);low[i]=Math.min(y,low[i]);
           if(dir[i]<=0&&y-low[i]>=.1&&low[i]<.8){dir[i]=1;high[i]=y;edges[i]++}
           else if(dir[i]>=0&&high[i]-y>=.1&&y<.8){dir[i]=-1;low[i]=y;edges[i]++}
           peak=Math.max(peak,edges[i]);
         }
       }
       // Upper bound across all pixels, and densest 48 x 48 patch via integral image.
       const sums=new Int32Array((s+1)**2),w=s+1,p=s/4;
       let worst=0,redRisk=0;
       for(let y=1;y<=s;y++)for(let x=1;x<=s;x++){
         const k=y*w+x,i=(y-1)*s+x-1;
         if(redEdges[i]>=8)redRisk++;
         sums[k]=+(edges[i]>=8||redEdges[i]>=8)+sums[k-1]+sums[k-w]-sums[k-w-1];
         if(x>=p&&y>=p)worst=Math.max(worst,sums[k]-sums[k-p]-sums[k-w*p]+sums[k-p-w*p]);
       }
       return {combo:r.combo,hz,attempt,peakEdges:peak,redRisk,pixels:sums.at(-1),patchPct:+(100*worst/(p*p)).toFixed(3)};
     }
     let paints=0;
     const original=burstPainter;
     for(const kind of ['rainbow','row']){
       for(const hz of [60,120])for(const a of [0,23,71])details.push(scan(kind,a,hz));
       burstPainter=(...args)=>{paints++;return original(...args)};
       begin(1);st.board[27]=E.tile(-1,'rainbow');st.board[28]=E.tile(kind==='row'?2:-1,kind);
       render();await doSwap(27,28);
       if(locked||st.turn!==1||!$('sparks').hidden)throw Error('reduced mode');
       burstPainter=original;
     }
     return {details,paints};
   });
   console.log(JSON.stringify(report));assert.deepEqual(errors,[]);assert.equal(report.paints,0);
   assert.equal(new Set(report.details.map(s=>s.combo)).size,2);
   // Internal regression guard on proxy area only. Patch width isn't a visual angle.
   if(!process.argv[2])assert(report.details.every(v=>v.patchPct<5));
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
