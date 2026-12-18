"""Run from the checkpoint folder. Exercise offline touch editing across rotation."""
import os, hashlib, json
from pathlib import Path
from playwright.sync_api import sync_playwright
meta=json.loads(Path('checkpoint.json').read_text())
src=Path(meta['source']).resolve()
assert hashlib.sha256(src.read_bytes()).hexdigest()==meta['sha256']
with sync_playwright() as w:
    b=w.chromium.launch(executable_path=os.environ.get('CHROME','/tmp/chromium'))
    for width,height in [(844,390),(915,412),(740,360)]:
        size=dict(width=width,height=height)
        c=b.new_context(viewport=size,has_touch=True,is_mobile=True,offline=True)
        errors=[]
        c.on('request',lambda r: errors.append(r.url[:80]) if r.url.startswith(('http:', 'https:')) else None)
        p=c.new_page()
        p.on('pageerror',lambda e: errors.append(str(e)))
        p.set_default_timeout(5000)
        p.goto(src.as_uri())
        p.tap('#bassWelcome')
        p.tap('#plusBar')
        p.tap('.rack button')
        assert p.evaluate('steps[0][16] && !steps[0][0]')
        before=p.evaluate('snapshot()')
        p.set_viewport_size(dict(width=height,height=width))
        p.wait_for_timeout(350)
        p.set_viewport_size(size)
        p.wait_for_timeout(500)
        assert p.evaluate('snapshot()')==before
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
        p.reload()
        p.tap('#bassWelcome')
        assert p.evaluate('snapshot()')==before
        assert not errors,errors
        print(width,height,'PASS offline edit, rotation, layout, reload')
        c.close()
    b.close()
