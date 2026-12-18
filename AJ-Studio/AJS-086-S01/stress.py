from pathlib import Path
from playwright.sync_api import sync_playwright
import os,json,time
out={}
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv('CHROME','/tmp/chromium'),args=['--no-sandbox'])
 p=b.new_page(viewport=dict(width=800,height=360),has_touch=True,is_mobile=True)
 p.on('dialog',lambda d:d.accept())
 p.goto(Path('AJS0.8.6.html').resolve().as_uri());p.tap('#bassWelcome')
 ev=p.evaluate
 def check(k,v):
  print(k,v);assert v,k;out[k]=v
 for _ in range(15):p.tap('#plusBar')
 p.locator('.rack button').nth(15).tap()
 check('bar 16 last step',ev('steps[0][255]&&rackBar===15&&!document.querySelector("#plusBar")'))
 p.tap('#project')
 for i in range(1,4):
  p.fill('#titleBox','Saved '+str(i));p.tap('#save'+str(i))
 p.tap('#fresh')
 check('new blank',ev("steps[0].length===16&&title==='Session 01'"))
 for i in range(1,4):
  p.tap('#project');p.tap('#load'+str(i))
  check('load slot '+str(i),ev('steps[0][255]&&title==="Saved '+str(i)+'"'))
 check('0.8.4 mix migration',ev("()=>{const a=JSON.parse(snapshot());delete a.mix;return validate(JSON.stringify(a)).mix.every(m=>m.pan===0&&m.gain===100)}"))
 check('reject malformed notes',ev("()=>{let a=JSON.parse(snapshot());a.draft.notes=['49-256'];try{validate(JSON.stringify(a));return false}catch{return true}}"))
 p.tap('#project');p.tap('#fresh')
 ev("$('#bpm').value=300;loop=true")
 p.tap('[aria-label=Play]')
 p.wait_for_timeout(2050)
 check('loop continues after two boundaries',ev('running&&stepIndex<16'))
 p.tap('[aria-label=Stop]')
 check('loop clean stop',ev('!running&&!visualTimers.size&&!activeNodes.size'))
 ev("localStorage.setItem(auto,'different tab');title='Changed';dirty();flush()")
 check('multi-tab conflict preserved',ev("localStorage.getItem(auto)==='different tab'&&$('#checkpoint').classList.contains('warn')"))
 check('choke cancels open hat',ev("()=>{let t=ac.currentTime+.01;voice('Open hat',36,t);let n=openHats.size;voice('Hat',36,t+.05);stop();return n===1&&openHats.size===0}"))
 p.reload();p.tap('#bassWelcome')
 check('corrupt storage warning',ev("$('#checkpoint').classList.contains('warn')"))
 Path('stress.json').write_text(json.dumps(out,indent=2))
