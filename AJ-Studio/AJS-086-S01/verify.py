from playwright.sync_api import sync_playwright
from pathlib import Path
import json,wave,os,time,hashlib,runpy,numpy as np
inspect=runpy.run_path('AudioQA-integrity.py')['inspect_pcm']
file=Path('AJS0.8.6.html')
report={'sha256':hashlib.sha256(file.read_bytes()).hexdigest(),'passed':[],'audio':{},'errors':[]}
def test(name,x):
 assert x,name
 report['passed'].append(name);print('PASS',name,flush=True)
def analyse(path,name):
 with wave.open(str(path)) as w:
  sr=w.getframerate();assert w.getnchannels()==2 and sr==44100 and w.getsampwidth()==2
  data=np.frombuffer(w.readframes(w.getnframes()),'<i2').reshape(-1,2)/32768.
 result=inspect(data,sr)
 result['first_ms']=round(np.flatnonzero(np.max(abs(data),axis=1)>.0001)[0]*1000/sr,3)
 report['audio'][name]=result
 test(name+' Integrity',result['status']=='pass')
 return data
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv('CHROME','/tmp/chromium'),args=['--no-sandbox'])
 p=b.new_page(viewport=dict(width=844,height=390),has_touch=True,is_mobile=True)
 p.set_default_timeout(4000)
 p.on('pageerror',lambda e:(print('ERROR',str(e)[:200]),report['errors'].append(str(e)[:200])))
 p.on('dialog',lambda d:d.accept())
 p.goto(file.resolve().as_uri());tap=p.tap;ev=p.evaluate
 def text(s): (p.locator('nav') if s in ['Rack','Mixer','Piano','Song','Synth','FX'] else p).get_by_text(s,exact=True).first.tap()
 def menu():tap('#project')
 def close():text('Close')
 def export(song,name):
  menu();t=time.perf_counter()
  tap('#songWav' if song else '#patternWav')
  p.wait_for_function("!document.querySelector('#dialog').inert",timeout=45000)
  print(p.inner_text('#fileStatus'))
  report[name+'Seconds']=round(time.perf_counter()-t,3)
  with p.expect_download() as dl:tap('#out a')
  close()
  return analyse(dl.value.path(),name)
 tap('#bassWelcome')
 test('blank editor',ev('!clips.length&&!steps.flat().some(Boolean)'))
 tap('#plusBar');tap('#bar');tap('#bar')
 test('bar 2 touch',ev('rackBar===1'))
 tap('.rack button')
 test('isolated second bar input',ev('steps[0][16]&&!steps[0][0]'))
 text('Save pattern');test('matching placement duration',p.input_value('#length')=='2')
 tap('#dialog .primary')
 test('playlist saved',ev('clips.length===1&&patterns[0].steps[0][16]'))
 menu();p.fill('#titleBox','QA test');tap('#save1')
 with p.expect_download() as down:tap('#jsonSave')
 payload=down.value.path().read_text()
 test('JSON download',json.loads(payload)['title']=='QA test')
 close();p.reload();tap('#bassWelcome')
 test('autosave survives reload',ev('snapshot()')==payload)
 text('Piano');tap('.piano button')
 test('second piano bar',ev("notes.has('0-16')"))
 menu();tap('#load1');test('manual restore',ev('snapshot()')==payload)
 menu()
 for raw in ['{bad','{"schema":12}',payload.replace('"pid":1','"pid":99999')]:
  p.set_input_files('#importFile',dict(name='invalid.json',mimeType='application/json',buffer=raw.encode()))
  p.wait_for_timeout(90)
  test('reject '+raw[:13]+' without mutation',ev('snapshot()')==payload and bool(p.inner_text('#fileStatus')))
 close();text('New');menu()
 p.set_input_files('#importFile',dict(name='valid.json',mimeType='application/json',buffer=payload.encode()))
 p.wait_for_selector('#overlay',state='hidden');test('JSON reopens',ev('snapshot()')==payload)
 a=export(False,'pattern');c=export(True,'song')
 test('WAV scheduling and duration',a.shape==c.shape and abs(len(a)/44100-(480/174+3))<.0001 and all(0<=d['first_ms']-240000/174<25 for d in report['audio'].values()))
 test('pattern/song peak agreement within 10%',abs(np.max(abs(a))/np.max(abs(c))-1)<.1)
 tap('#playMode');tap('[aria-label=Play]');p.wait_for_timeout(220)
 report['audioContext']=ev('({state:ac.state,baseLatency:ac.baseLatency,rate:ac.sampleRate,heap:performance.memory?.usedJSHeapSize})')
 test('running transport',ev('running&&stepIndex>0'))
 tap('[aria-label=Stop]');test('stop cleans up',ev('!running&&!activeNodes.size&&!visualTimers.size'))
 test('cancel preload',ev('async()=>{let task=play();stop();await task;return !running&&!preparing}'))
 ev("selected.add(clips[0].id);copy()")
 test('copy clip',ev('clips.length===2&&clips[1].s===3'));ev('undo()');test('undo',ev('clips.length===1'));ev('redo()');test('redo',ev('clips.length===2'))
 for tab,key in [('Mixer','levels'),('Synth','knobs'),('FX','fx')]:
  text(tab);p.locator('#workspace input').first.fill('42');test(tab,ev(key+'[0]===42'))
 text('Rack');text('New');menu();tap('#patternWav');p.wait_for_function("!document.querySelector('#dialog').inert")
 test('silent export rejected','Silent' in p.inner_text('#fileStatus'));close()
 for width,height in [(667,320),(844,390),(915,412),(390,844)]:
  text('New');p.set_viewport_size(dict(width=width,height=height));tap('#plusBar');tap('#bar');tap('#bar')
  test('reachable controls '+str(width),ev("document.documentElement.scrollWidth<=innerWidth&&document.querySelector('#workspace').clientHeight>70"))
  text('Piano');p.locator('.piano button').last.tap();test('last piano cell '+str(width),ev("notes.has('48-'+(rackBar*16+15))"))
  text('Rack')
 ev("Storage.prototype.setItem=()=>{throw new DOMException('quota','QuotaExceededError')};steps[0][0]=true;dirty();flush()")
 test('quota warning',p.inner_text('#checkpoint')=='Save JSON now')
 test('no page errors',not report['errors'])
 Path('verification.json').write_text(json.dumps(report,indent=2))
