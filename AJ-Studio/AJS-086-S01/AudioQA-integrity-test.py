import importlib.util, pathlib, json, hashlib
import numpy as np
p=pathlib.Path(__file__).parent
spec=importlib.util.spec_from_file_location('integrity',p/'AudioQA-integrity.py'); m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
results=[]
for sr in (44100,48000):
 t=np.arange(sr)/sr;s=.3*np.sin(2*np.pi*440*t); quiet=np.zeros(sr);quiet[100:110]=1e-4
 fixtures=[('clean sine',s,'pass',None),('silence',s*0,'fail','digital silence'),('quiet transient',quiet,'pass',None),('near silence',s*1e-6,'review','very quiet signal'),('clipped',np.clip(s*10,-1,1),'review','possible rail saturation'),('overrange',s*5,'review','above normalized full scale'),('antiphase',np.column_stack([s,-s]),'review','strong mono cancellation'),('dual mono',np.column_stack([s,s]),'pass',None),('DC',s+.2,'review','possible DC offset'),('intentional soft saturation',np.tanh(s*5),'pass',None),('single rail',np.r_[1.,s[1:]],'pass',None)]
 for pos in (0,sr//2,sr-1):
  for val in (np.nan,np.inf,-np.inf):
   a=s.copy();a[pos]=val;fixtures.append((f'nonfinite {pos} {val}',a,'fail','nonfinite PCM'))
 for name,a,status,flag in fixtures:
  r=m.inspect_pcm(a,sr);ok=r['status']==status and (flag is None or flag in r['warnings']+r['errors']);results.append(dict(name=name,sr=sr,passed=ok,result=r));assert ok,(name,r)
 for a,rate in [(np.array([]),sr),(np.zeros((2,2,2)),sr),(np.array([1,2]),sr),(s,0)]:
  try:m.inspect_pcm(a,rate)
  except ValueError:results.append(dict(name='invalid input',sr=sr,passed=True))
  else:raise AssertionError('invalid input accepted')
report=dict(tests=len(results),passed=sum(r['passed'] for r in results),build_sha256=hashlib.sha256((p/'AJS0.8.3.html').read_bytes()).hexdigest(),results=results,limitations='Synthetic fixtures only; no real-world sensitivity or specificity estimates; no true peak measurement; no musical classification.')
(p/'AudioQA-integrity-results.json').write_text(json.dumps(report,indent=2));print(report['tests'],report['passed'],report['build_sha256'])
