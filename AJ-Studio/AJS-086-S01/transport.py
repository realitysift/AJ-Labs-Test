import json,os
from pathlib import Path
from playwright.sync_api import sync_playwright
report={}
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv('CHROME','/tmp/chromium'),args=['--no-sandbox'])
 for ver in ('5','6'):
  path=Path('AJS0.8.'+ver+'.html')
  if not path.exists():continue
  p=b.new_page(has_touch=True,viewport={'width':844,'height':390})
  p.goto(path.resolve().as_uri());p.tap('#bassWelcome')
  ev=p.evaluate
  r=report[ver]={}
  r['lateAuditions']=ev("""async()=>{
    let count=0,release,realLoad=loadSample,realVoice=voice;
    voice=()=>count++;loadSample=()=>new Promise(resolve=>release=resolve);
    let n=Object.keys(sampleBank)[0],c=sampleBank[n].cat,task=audition(c,library[c].indexOf(n));
    stop();release();await task;voice=realVoice;loadSample=realLoad;return count
  }""")
  ev("""()=>{steps[0][15]=true;$('#bpm').value=300;window.dryEnds=[];let stopNode=AudioScheduledSourceNode.prototype.stop;AudioScheduledSourceNode.prototype.stop=function(...a){window.dryEnds.push(a.length?a[0]-ac.currentTime:-1);return stopNode.apply(this,a)};return play()}""")
  p.wait_for_function('!running')
  r['hardStopsAtEnd']=ev('dryEnds.filter(x=>x<0).length')
  r['ringing']=ev('activeNodes.size')
  p.wait_for_timeout(400)
  r['afterTail']=ev('[activeNodes.size,visualTimers.size,running]')
  ev('play()');p.wait_for_timeout(120);ev('stop()');r['manualStop']=ev('[activeNodes.size,visualTimers.size,running]')
  print(ver,r,flush=True)
  if ver=='6':
   assert r['hardStopsAtEnd']==r['lateAuditions']==0 and r['ringing']>0
   assert r['afterTail']==r['manualStop']==[0,0,False]
  p.close()
Path('transport.json').write_text(json.dumps(report,indent=2))
