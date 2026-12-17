#!/usr/bin/env python3
"""The app as a person uses it, in Chrome:  python3 tests/flows.py SITE
photo → designs; precise background removal; QR card on every design without covering any words;
the video panel → a 6-second MP4; no page errors."""
import asyncio, os, socket, subprocess, sys, time, pathlib, base64
from playwright.async_api import async_playwright

ROOT = pathlib.Path(__file__).resolve().parent
CHROME = os.environ.get("CHROME", "/usr/bin/google-chrome")
FIELDS = {'title': 'قهوه دمی کلمبیا', 'tagline': 'برشته‌کاری تازه، عطر قوی', 'price': '320000', 'oldPrice': '400000',
          'brand': 'کافه نو', 'contact': '@yourshop', 'qr': 'instagram.com/yourshop'}
fails = []
def check(ok, what):
    print(("  ok   " if ok else "  FAIL ") + what)
    if not ok: fails.append(what)

async def main(site):
    s = socket.socket(); s.bind(("127.0.0.1", 0)); port = s.getsockname()[1]; s.close()
    srv = subprocess.Popen([sys.executable, "-m", "http.server", str(port), "--bind", "127.0.0.1", "--directory", site], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(.8)
    try:
        async with async_playwright() as p:
            b = await p.chromium.launch(executable_path=CHROME, args=["--no-sandbox"])
            c = await b.new_context(viewport={"width": 390, "height": 800})
            await c.add_init_script("for(const k of ['welcome','tour1','tour2','pushAsked'])localStorage.setItem('storymaker.'+k,'1')")
            pg = await c.new_page(); errs = []
            pg.on("pageerror", lambda e: errs.append(str(e)))
            await pg.goto(f"http://127.0.0.1:{port}/")
            await pg.evaluate("f=>{for(const[k,v] of Object.entries(f)){const el=document.getElementById(k);el.value=v;el.dispatchEvent(new Event('input'));}}", FIELDS)
            await pg.set_input_files("#file", str(ROOT / "fixtures/coffee.png"))
            await pg.wait_for_function("()=>S.prod&&document.querySelectorAll('.tile.ok').length===STYLES.length", timeout=300000)
            check(await pg.evaluate("()=>S.prod.cut"), "photo → designs, background removed")
            # precise background removal
            await pg.evaluate("()=>{[...document.querySelectorAll('#bgSeg button')].find(b=>b.textContent==='دقیق').click();}")
            await pg.wait_for_selector("#sheet.show"); await pg.click("#shGo")
            await pg.wait_for_function("()=>/دقت بالا|انجام نشد/.test($('#bgStatus').textContent)&&document.querySelectorAll('.tile.ok').length===STYLES.length", timeout=400000)
            check(await pg.evaluate("()=>S.prod.cut&&$('#bgStatus').textContent.includes('دقت بالا')"), "precise background removal")
            # QR: on every design, in every format, covering no words (a score under 6 means no words under it)
            r = await pg.evaluate("""()=>{const out=[];for(const fmt of ['story','post','square'])for(let i=0;i<STYLES.length;i++){
              const s=qrSpot(i,getData(),fmt,S.edit[i]);out.push(s.sc);}return out;}""")
            check(all(x < 6 for x in r), f"QR placed without covering words ({sum(x >= 6 for x in r)} of {len(r)} do)")
            check(await pg.evaluate("()=>captureLayers(7,getData(),'story',S.edit[7]).layers.some(l=>l.id==='qr')"), "QR card moves in the video")
            # the AAC config the MP4 needs, from what Safari gives (an ES descriptor, WebKit bug 302253) and from a plain one
            r = await pg.evaluate("""()=>{const fb=new Uint8Array([9,9]),sa=[3,128,128,128,34,0,0,0,4,128,128,128,20,64,20,0,24,0,0,0,0,0,0,0,0,0,5,128,128,128,2,17,136,6,128,128,128,1,2];
              return [[...aacConfig(new Uint8Array(sa),fb)],[...aacConfig(new Uint8Array([0,0,0,0,...sa]).buffer,fb)],[...aacConfig(new Uint8Array([18,16]),fb)],[...aacConfig(undefined,fb)],[...aacConfig(new Uint8Array([1,2,3]),fb)]];}""")
            check(r == [[17, 136], [17, 136], [18, 16], [9, 9], [9, 9]], f"sound config for the MP4 is read right from every browser {r}")
            # the video panel → a 6-second video
            await pg.evaluate("()=>{window.__got=null;deliverFiles=async fs=>{window.__got=[fs[0].name,fs[0].size,fs[0].type];};openViewer(0);}")
            await pg.wait_for_timeout(800); await pg.click("#vVideo"); await pg.wait_for_selector("#vidSheet.show")
            await pg.evaluate("()=>{[...document.querySelectorAll('#vDur button')].find(b=>b.textContent.startsWith('۶')).click();}")
            await pg.evaluate("()=>{[...document.querySelectorAll('#vMus .chip')].find(b=>b.textContent==='شاد').click();}"); await pg.wait_for_timeout(700)
            check(await pg.evaluate("()=>!!preview&&!PA.paused&&PA.currentTime>0"), "music preview plays")
            await pg.click("#vGo")
            await pg.wait_for_function("()=>$('#sheet').classList.contains('show')&&$('#shT').textContent.includes('ویدیو')", timeout=300000)
            await pg.click("#shGo"); await pg.wait_for_function("()=>window.__got", timeout=30000)
            got = await pg.evaluate("()=>window.__got"); txt = await pg.inner_text("#shP")
            check(got[1] > 100000 and "mp4" in got[2] and "۶ ثانیه" in txt, f"video panel → {got[0]} ({got[1]} bytes): {txt}")
            check(await pg.evaluate("()=>!!document.querySelector('#shMedia video')"), "the finished video can be played in the result panel")
            check(not errs, f"no page errors {errs[:3]}")
            await b.close()
    finally:
        srv.terminate()

asyncio.run(main(sys.argv[1] if len(sys.argv) > 1 else "site"))
print("OK" if not fails else "FAILED"); sys.exit(1 if fails else 0)
