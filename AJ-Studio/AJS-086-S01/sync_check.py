from pathlib import Path
import hashlib, json, shutil, subprocess, sys, tempfile
root=Path(__file__).resolve().parent
def sha(p):
    return hashlib.sha256(p.read_bytes()).hexdigest()
def require(ok, label):
    if not ok:
        raise SystemExit('STOP '+label)
data=json.loads((root/'checkpoint.json').read_text())
for name,digest in data['files'].items():
    p=root/name
    require(p.is_file() and sha(p)==digest,name)
app=data['source']
digest=sha(root/app)
require(digest==data['sha256'] and data['version'] in (root/app).read_text(), 'source')
print(data['version'],data['checkpoint'],app,digest,flush=True)
if sys.argv[1:]==['--qa']:
    out=Path(tempfile.mkdtemp(prefix='AJStudio-QA-'))
    print(out,flush=True)
    for name in data['files']:
        if not name.endswith('.json'):
            shutil.copy2(root/name,out/name)
    for t in ['upgrade','AudioQA-integrity-test','transport','verify','regression','extra','stress','rendercheck']:
        subprocess.run([sys.executable,t+'.py'],cwd=out,check=True,timeout=300)
        require(sha(out/app)==digest,'rebuild mismatch')
    def report(name):
        return json.loads((out/(name+'.json')).read_text())
    v=report('verification')
    require(v['sha256']==digest and len(v['passed'])>=37 and not v['errors'],'core')
    require(len(report('stress'))>=12 and all(report('stress').values()),'stress')
    require(report('AudioQA-integrity-results')['passed']==48,'fixtures')
    require(report('extra')['all one-shot decodes']==66,'decodes')
    require(len(report('regression'))==24,'comparison')
    print('QA passed',out)
