from pathlib import Path
from playwright.sync_api import sync_playwright
import os,psutil,time,json,threading,math
out={}
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv('CHROME','/tmp/chromium'),args=['--no-sandbox'])
 def page(v):
  p=b.new_page(viewport=dict(width=844,height=390),has_touch=True,is_mobile=True)
  p.goto(Path('AJS0.8.'+v+'.html').resolve().as_uri());p.tap('#bassWelcome')
  return p
 for v in '56':
  stats=[]
  for live in (True,False):
   p=page(v)
   stats.append(p.evaluate("""async live=>{
    let seed=31;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
    steps[0][0]=true;let buf;
    if(live){
     let c=new OfflineAudioContext(2,44100,44100);initAudio(c);nextTime=.06;running=true;stepIndex=0;schedule();buf=await c.startRendering()
    }else buf=await renderPCM(snapshot(),false)
    let max=0,sum=0;for(let x of buf.getChannelData(0)){max=Math.max(max,Math.abs(x));sum+=x*x}
    return {max,sum}
   }""",live));p.close()
  delta=10*math.log10(stats[1]['sum']/stats[0]['sum'])
  out[v+'gain']=[stats,delta];print('gain delta',v,delta,flush=True);assert v=='5' or abs(delta)<.1
 p=page('6');ev=p.evaluate
 ev("""()=>{steps[0][0]=true;savePattern();$('#length').value=62;place();$('#project').click()}""")
 p.tap('#songWav');p.wait_for_function("document.querySelector('progress')?.value>0")
 p.tap('#cancelRender');p.wait_for_timeout(300)
 out['cancel']=ev("!rendering&&!document.querySelector('iframe')&&!$('#dialog').inert&&!$('#out a')&&$('#fileStatus').textContent.includes('Cancelled')")
 print(out,flush=True);assert out['cancel']
 p.tap('#patternWav');p.wait_for_function("!!document.querySelector('#out a')")
 out['retry']=True
 out['wav']=ev('''async()=>{const a=await(await fetch($('#out a').href)).arrayBuffer(),v=new Int16Array(a,44);let energy=0,first=-1;for(let i=0;i<v.length;i+=2){energy+=(v[i]/32767)**2;if(first<0&&Math.abs(v[i])>3)first=i/2}return {firstMs:first/44.1,energy}}''')
 out['wavDeltaDB']=10*math.log10(out['wav']['energy']/out['6gain'][0][0]['sum'])
 assert abs(out['wavDeltaDB'])<.1 and 0<out['wav']['firstMs']<25
 print(out['wav'],out['wavDeltaDB'])
 p.close()
 p=page('6');ev=p.evaluate
 ev("""()=>{steps[0][0]=true;$('#bpm').value=160;savePattern();$('#length').value=58;place();fileMenu()}""")
 def mem():
  total=0
  for proc in psutil.Process().children(recursive=True):
   try:
    if 'chrom' in proc.name():total+=proc.memory_info().rss
   except psutil.Error:pass
  return total/1e6
 values=[mem()];done=threading.Event()
 def monitor():
  while not done.wait(.025):values.append(mem())
 t=threading.Thread(target=monitor,daemon=True);t.start()
 plan=ev('currentPlan(true)');assert plan['seconds']==90
 start=time.monotonic();p.tap('#songWav');p.wait_for_function("!!document.querySelector('#out a')", timeout=30000)
 done.set();t.join()
 out['memory']={'plan':plan,'rssInitialMB':values[0],'rssPeakMB':max(values),'rssIncreaseMB':max(values)-values[0],'samples':len(values),'wallSeconds':time.monotonic()-start}
 print(out['memory'],flush=True)
 p.close()
 p=page('6');ev=p.evaluate
 out['effectTail']=ev("""async()=>{
   $('#bpm').value=70;fx[2]=100;fx[3]=100;steps[0][15]=true;
   let plan=currentPlan(false),b=await renderPCM(snapshot(),false),d=b.getChannelData(0),last=0,peak=0;
   for(let i=0;i<d.length;i++){if(Math.abs(d[i])>.0001)last=i;if(i>d.length-4410)peak=Math.max(peak,Math.abs(d[i]))}
   return {plan,last:last/44100,peak}
 }""")
 print(out['effectTail']);assert out['effectTail']['peak']<.001
 Path('rendercheck.json').write_text(json.dumps(out,indent=2))
