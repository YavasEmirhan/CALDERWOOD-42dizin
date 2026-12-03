import http.server, threading, functools, os, json, sys, re
from playwright.sync_api import sync_playwright

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'dist'))
handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=ROOT)
http.server.SimpleHTTPRequestHandler.log_message = lambda *a: None
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 8765), handler)
threading.Thread(target=srv.serve_forever, daemon=True).start()
BASE = 'http://127.0.0.1:8765/'

pages = sorted(os.path.relpath(os.path.join(d, f), ROOT) for d, _, fs in os.walk(ROOT) for f in fs if f.endswith('.html'))
shots = set(sys.argv[1:])
os.makedirs('qa/shots', exist_ok=True)
report = []
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    for w, h in [(1440, 900), (390, 844)]:
        ctx = b.new_context(viewport={'width': w, 'height': h}, reduced_motion='reduce')
        for path in pages:
            if path == 'auto-insurance-mundelein.html':
                continue
            pg = ctx.new_page(); errs = []
            pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' and 'fonts.g' not in m.text else None)
            pg.on('pageerror', lambda e: errs.append(str(e)))
            pg.goto(BASE + path, wait_until='load')
            r = pg.evaluate('''() => {
              const out = {};
              out.overflow = document.documentElement.scrollWidth - innerWidth;
              out.h1 = document.querySelectorAll('h1').length;
              out.title = document.title.length;
              out.desc = (document.querySelector('meta[name=description]')||{}).content?.length||0;
              out.noAlt = [...document.querySelectorAll('img')].filter(i=>!i.hasAttribute('alt')).length;
              const heads=[...document.querySelectorAll('main h1,main h2,main h3,main h4')].map(h=>+h.tagName[1]); let skip=0; for(let i=1;i<heads.length;i++) if(heads[i]-heads[i-1]>1) skip++; out.headSkip=skip;
              const small=[]; for (const a of document.querySelectorAll('a,button,input,select,summary')) { if (a.closest('p,li,dd,.prose,.crumbs,.legal,.flinks,.drop,.sources')) continue; const r=a.getBoundingClientRect(); if(!r.width||!r.height) continue; const cs=getComputedStyle(a); if(cs.visibility==='hidden'||a.closest('.sheet:not(.open)')||a.closest('.drop')) continue; if(r.height<40 && a.type!=='checkbox') small.push((a.textContent||a.name||'').trim().slice(0,30)+':'+Math.round(r.height)); }
              out.small=small.slice(0,6);
              out.badLinks=[...document.querySelectorAll('a[href]')].map(a=>a.getAttribute('href')).filter(h=>!h || h==='#').length;
              out.words=(document.querySelector('main').innerText.match(/\\S+/g)||[]).length;
              return out; }''')
            r['errs'] = errs
            key = f'{w}:{path}'
            flags = []
            if r['overflow'] > 0: flags.append(f"overflow {r['overflow']}")
            if r['h1'] != 1: flags.append(f"h1={r['h1']}")
            if r['title'] > 60 and w == 1440: flags.append(f"title {r['title']}")
            if not (110 <= r['desc'] <= 165) and w == 1440: flags.append(f"desc {r['desc']}")
            if r['headSkip']: flags.append('heading skip')
            if r['small'] and w == 390: flags.append('small:' + ','.join(r['small']))
            if r['badLinks']: flags.append('bad links')
            if errs: flags.append('errors:' + '|'.join(errs)[:200])
            report.append((key, r['words'], flags))
            name = path.replace('/', '_').replace('.html', '')
            if name in shots or '*' in shots:
                pg.screenshot(path=f'qa/shots/{name}-{w}.png', full_page=True)
            pg.close()
        ctx.close()

    # interactions
    ctx = b.new_context(viewport={'width': 390, 'height': 844})
    pg = ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(BASE + 'index.html')
    pg.click('.nav__toggle'); open_ = pg.is_visible('#sheet'); pg.keyboard.press('Escape'); closed = not pg.is_visible('#sheet')
    pg.check('form[data-quote-starter] input[value=home]', force=True); pg.fill('#qs-zip', '60060'); pg.click('form[data-quote-starter] button[type=submit]')
    pg.wait_for_load_state('load')
    url = pg.url; pre = pg.is_checked('form[data-quote-form] input[value=home]'); zipv = pg.input_value('#f-zip')
    pg.uncheck('form[data-quote-form] input[value=home]', force=True)
    pg.click('form[data-quote-form] button[type=submit]'); status1 = pg.inner_text('[data-form-status]')
    pg.check('form[data-quote-form] input[value=auto]', force=True); pg.fill('#f-name', 'Test Person'); pg.fill('#f-phone', '2245550100'); pg.fill('#f-email', 'test@example.com')
    pg.click('form[data-quote-form] button[type=submit]'); status2 = pg.inner_text('[data-form-status]')
    print('INTERACTIONS', json.dumps({'menuOpen': open_, 'escCloses': closed, 'url': url.split('/')[-1], 'prefilled': pre, 'zip': zipv, 'emptySubmit': status1, 'validSubmit': status2, 'errs': errs}, ensure_ascii=False))
    ctx2 = b.new_context(viewport={'width': 1440, 'height': 900}); pg2 = ctx2.new_page(); pg2.goto(BASE + 'index.html')
    pg2.click('.has-drop button'); print('DROPDOWN visible:', pg2.is_visible('.drop'))
    b.close()
srv.shutdown()
bad = [r for r in report if r[2]]
print(f'checked {len(report)} page-views, {len(bad)} with flags')
for k, words, f in bad: print(k, words, f)
print('WORDS', {k.split(':',1)[1]: wds for k, wds, _ in report if k.startswith('1440')})
