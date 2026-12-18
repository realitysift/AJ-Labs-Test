from pathlib import Path
import hashlib
s=Path('AJS0.8.5.html').read_text()
assert hashlib.sha256(s.encode()).hexdigest()=='4e14a8f15a80e921c159ab6773dfd6014b1dcf4648eaef8f2a6a81e6db61db78'
s=s.replace('0.8.5','0.8.6')
def rep(a,b):
 global s
 assert s.count(a)==1,(a[:65],s.count(a))
 s=s.replace(a,b)
def section(a,b,repl):
 global s
 i=s.index(a);j=s.index(b,i);s=s[:i]+repl+s[j:]
rep('visualTimers.delete(h);stop()},Math.max(0,(nextTime','visualTimers.delete(h);finishTransport()},Math.max(0,(nextTime')
rep("initAudio();let n=library[c][i];if(c==='Breaks'){await preloadBreaks();","initAudio();let n=library[c][i],generation=transportGeneration;if(c==='Breaks'){await preloadBreaks();if(generation!==transportGeneration)return;")
rep('await loadSample(n);if(sampleBank[n])voice','await loadSample(n);if(generation!==transportGeneration)return;if(sampleBank[n])voice')
rep('async function renderPCM(raw,song){',Path('changes.js').read_text()+'\nasync function renderPCM(raw,song,progress=()=>{}){')
rep('const dt=stepInterval(p.bpm),seconds=count*dt+3','const {dt,seconds,frames}=renderPlan(count,p.bpm)')
rep('new OfflineAudioContext(2,Math.ceil(seconds*44100),44100)','new OfflineAudioContext(2,frames,44100)')
section(' for(let i=0;i<count;i++){\n  dispatch(song','function wav(buffer){',' return streamSteps(context,song,count,dt,progress)\n}\n')
rep("if(secs+3>360)alerts.push('Song exceeds the six-minute WAV limit including the three-second tail.')","if(currentPlan(true).seconds>360)alerts.push('Song exceeds six minutes with effect tails. Shorten the arrangement.');else if(currentPlan(true).seconds>120)alerts.push('Long export. Save a project copy first to protect against low memory.')")
rep('async function bounce(song){\n stop();flush()',"""async function bounce(song){
 if(rendering)return
 const plan=currentPlan(song)
 if(plan.seconds>360)return message('Over the six-minute render budget including effects. Shorten the arrangement.')
 if(plan.seconds>120&&!confirm('Long render · rough memory estimate '+plan.estimate+' MB, possibly higher. A phone may close the tab. Download a project backup first. Continue?'))return
 rendering=true;stop();flush()
 let clock,rejectCancel
 const cancelled=new Promise((resolve,reject)=>{rejectCancel=reject})
 const panel=document.createElement('div')
 panel.id='renderPanel'
 panel.style.cssText='position:fixed;inset:0;background:#10170ff5;color:#cfe8aa;display:grid;align-content:center;justify-items:center;gap:12px;z-index:9999'
 panel.innerHTML='<strong>AJ STUDIO · WAV</strong><span id="renderStage">Preparing audio…</span><progress max="100" value="0" style="width:min(75vw,380px);accent-color:#bcda82"></progress><small></small><button id="cancelRender" style="padding:12px 30px">Cancel render</button>'
 document.body.append(panel)
 panel.querySelector('small').textContent=plan.seconds.toFixed(1)+' s · includes '+plan.tail.toFixed(1)+' s for effects'
 $('#cancelRender').onclick=()=>rejectCancel(Error('Cancelled. Your session is unchanged.'))
 const progress=(i,n,blocks)=>{
  panel.querySelector('progress').value=100*i/n
  $('#renderStage').textContent=i===n?'Finishing audio…':'Scheduling · '+Math.floor(100*i/n)+'%'
 }""")
rep("const clock=setTimeout(()=>reject(Error('Renderer","clock=setTimeout(()=>reject(Error('Renderer")
rep("document.body.append(frame);await ready\n  const result=wav(await frame.contentWindow.renderPCM(raw,song))","""document.body.append(frame);await Promise.race([ready,cancelled])
  const pcm=await Promise.race([frame.contentWindow.renderPCM(raw,song,progress),cancelled])
  $('#renderStage').textContent='Encoding WAV…'
  await Promise.race([new Promise(resolve=>setTimeout(resolve,20)),cancelled])
  const result=wav(pcm)""")
rep("finally{frame.remove();$('#dialog').inert=false}", "finally{clearTimeout(clock);frame.remove();panel.remove();rendering=false;$('#dialog').inert=false}")
Path('AJS0.8.6.html').write_text(s)
# Use the same graph lead-in as play(), then omit the lead-in from the file.
rep('dispatch(song,index,index*dt)','dispatch(song,index,index*dt+.06)')
rep('new OfflineAudioContext(2,frames,44100)','new OfflineAudioContext(2,frames+2646,44100)')
rep('const n=buffer.length,sr=buffer.sampleRate,L=buffer.getChannelData(0),R=buffer.getChannelData(1)','const sr=buffer.sampleRate,skip=Math.round(sr*.06),n=buffer.length-skip,L=buffer.getChannelData(0).subarray(skip),R=buffer.getChannelData(1).subarray(skip)')
Path('AJS0.8.6.html').write_text(s)
