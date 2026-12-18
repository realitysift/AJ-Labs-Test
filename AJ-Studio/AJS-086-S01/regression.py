import os,json,hashlib,runpy,numpy as np,base64
from pathlib import Path
from playwright.sync_api import sync_playwright
inspect=runpy.run_path('AudioQA-integrity.py')['inspect_pcm']
out={}
def voiceSource(i):
 return next(v for v in Path('AJS0.8.'+i+'.html').read_text().splitlines() if v.startswith('function voice('))
assert voiceSource('3')==voiceSource('6')
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv('CHROME','/tmp/chromium'),args=['--no-sandbox'])
 for path in ['isolated','master']:
  for voice in ['Kick','Snare','Open hat','Ride','Reese','FM donk']:
   for sr in [44100,48000]:
    ref=None
    for version in ['3','6']:
     p=b.new_page()
     p.goto(Path('AJS0.8.'+version+'.html').resolve().as_uri())
     result=p.evaluate('''async ([name,sr,path])=>{
      let seed=734;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
      window.AudioContext=class extends OfflineAudioContext{constructor(){super(2,sr,sr)}resume(){return Promise.resolve()}}
      initAudio();master.gain.value=.55;if(path==='isolated'){master.disconnect();master=ac.createGain();master.connect(ac.destination)}voice(name,36,.04,1,.55)
      const buffer=await ac.startRendering()
      return [0,1].map(c=>{let b=new Uint8Array(buffer.getChannelData(c).buffer),s='';for(let i=0;i<b.length;i+=8192)s+=String.fromCharCode(...b.subarray(i,i+8192));return btoa(s)})
     }''',[voice,sr,path])
     p.close()
     data=np.stack([np.frombuffer(base64.b64decode(v),'<f4') for v in result],axis=1)
     if ref is None:ref=data;continue
     diff=float(np.abs(data-ref).max())
     info=inspect(data,sr)
     print(voice,sr,diff,info['status'],flush=True)
     assert info['status']=='pass'
     if path=='isolated' and voice in ['Kick','Snare','Reese','FM donk']:assert diff<.001 and np.sqrt(np.mean((data-ref)**2))<1/32768
     out[path+' '+voice+' '+str(sr)]={'maxAbsDiff':diff,'rmsDelta':float(np.sqrt(np.mean((data-ref)**2))),'integrity':info,'hash':hashlib.sha256(data.tobytes()).hexdigest()}
Path('regression.json').write_text(json.dumps(out,indent=2))
