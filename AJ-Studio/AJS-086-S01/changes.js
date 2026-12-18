function finishTransport(){
 running=false;preparing=false;clearInterval(timer);timer=null
 document.querySelectorAll('.playing').forEach(e=>e.classList.remove('playing'))
 say('Finished · tap Stop to silence remaining voices')
}
function renderPlan(count,bpm){
 const dt=stepInterval(bpm),duration=count*dt
 // Allow delay repeats until the wet gain drops below -72 dB, plus decay margin.
 const wet=fx[2]/250,fb=fx[2]/180
 const repeats=wet>.00025?1+Math.ceil(Math.log(.00025/wet)/Math.log(fb)):0
 const tail=Math.max(3,1.5+repeats*45/bpm)
 const seconds=duration+tail,frames=Math.ceil(seconds*44100)
 return {dt,duration,tail,seconds,frames,estimate:Math.ceil(26+frames*41/1e6)}
}
function currentPlan(song){
 return renderPlan(song?16*Math.max(0,...clips.map(c=>c.s+c.n-1)):steps[0].length,Math.min(300,Math.max(40,Math.round(+$('#bpm').value||174))))
}
let rendering=false
async function streamSteps(context,song,count,dt,progress){
 // One pending suspension. Schedule ahead so a 128-frame quantum can't miss an event.
 let index=0,blocks=0
 function feed(until){
  while(index<count&&index*dt<until){
   dispatch(song,index,index*dt);index++
   if(activeNodes.size>18000)throw Error('Too many simultaneous voices. Reduce the number of layers.')
  }
  blocks++
  progress(index,count,blocks)
 }
 feed(.55)
 let boundary=.5,done=false
 let pause=index<count?context.suspend(boundary):null
 const complete=context.startRendering()
 try{
  while(pause){
   await Promise.race([pause,complete.then(()=>{done=true})])
   if(done)throw Error('Render ended before the final scheduled step.')
   feed(boundary+.55)
   boundary+=.5
   pause=index<count?context.suspend(boundary):null
   await context.resume()
  }
  return await complete
 }catch(e){complete.catch(()=>{});throw e}
}
