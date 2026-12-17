#!/usr/bin/env python3
"""Checks the designs, before anything is published.

  python3 tests/stills.py HEAD_SITE [BASE_SITE]

1. With BASE_SITE (the build of the version before): every design x variant x format, with a cut-out product
   and with a full photo + logo, must come out pixel for pixel as it did before. A change made on purpose is
   allowed with ALLOW_DESIGN_CHANGE=1.
2. Videos: every part of every design must be in a layer of its own, and the last frame of each video must be
   the still design. Also with the editor's changes (moved, resized, hidden parts).
Chrome: set CHROME to its path (default /usr/bin/google-chrome)."""
import asyncio, os, socket, subprocess, sys, time, pathlib
from playwright.async_api import async_playwright

ROOT = pathlib.Path(__file__).resolve().parent
CHROME = os.environ.get("CHROME", "/usr/bin/google-chrome")
FIELDS = {'title': 'قهوه دمی کلمبیا', 'tagline': 'برشته‌کاری تازه، عطر قوی', 'price': '320000', 'oldPrice': '400000',
          'brand': 'کافه نو', 'contact': '@cafe.no', 'label': ''}
PHOTO = """async()=>{const cv=mk(S.prod.w,S.prod.h),x=g2d(cv);x.fillStyle='#7a9a6a';x.fillRect(0,0,cv.width,cv.height);x.drawImage(S.prod.img,0,0);
  S.prod={...S.prod,img:cv,cut:false};const im=new Image();im.src='/icons/icon-512.png';await im.decode();S.logo=im;}"""
HASH = """([i,v,fmt])=>{S.variants[i]=v;const cv=drawTo(i,1,getData(),{fmt});const a=g2d(cv,true).getImageData(0,0,cv.width,cv.height).data;
  let h1=2166136261>>>0,h2=0;for(let k=0;k<a.length;k++){h1=Math.imul(h1^a[k],16777619)>>>0;h2=(h2+a[k]*(k%251+1))>>>0;}return h1+':'+h2;}"""
# the layers at the end of the video against the still design; and nothing drawn outside the layers
LAYERS = """([i,v,fmt,e])=>{S.variants[i]=v;if(e)S.edit[i]=e;const F=FORMATS[fmt],cap=captureLayers(i,getData(),fmt,S.edit[i]);
  const bx=g2d(cap.base,true).getImageData(0,0,cap.base.width,cap.base.height).data;let out=0;for(let k=3;k<bx.length;k+=4)out+=bx[k]>0;
  const st=g2d(drawTo(i,1,getData(),{fmt}),true).getImageData(0,0,F.ow,F.oh).data,mo=motionOf(i),draw=animFrames(cap,i,F,mo.dur);draw(1.3);
  const a=g2d(draw(mo.dur),true).getImageData(0,0,F.ow,F.oh).data;let s=0,big=0;
  for(let k=0;k<a.length;k+=4){const d=Math.abs(a[k]-st[k])+Math.abs(a[k+1]-st[k+1])+Math.abs(a[k+2]-st[k+2]);s+=d;if(d>24)big++;}
  S.edit[i]={dx:0,dy:0,s:1,ts:1,hide:{}};return{out,diff:s/(a.length/4*3),big:big/(a.length/4)};}"""
EDITS = [{"dx": 60, "dy": -40, "s": 1.25, "ts": 1.15, "hide": {}},
         {"dx": -30, "dy": 20, "s": .8, "ts": .9, "hide": {"title": True, "tagline": True, "price": True, "badge": True}}]

def serve(d):
    s = socket.socket(); s.bind(("127.0.0.1", 0)); port = s.getsockname()[1]; s.close()
    p = subprocess.Popen([sys.executable, "-m", "http.server", str(port), "--bind", "127.0.0.1", "--directory", d],
                         stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(.8); return p, port

async def open_app(p, port):
    b = await p.chromium.launch(executable_path=CHROME, args=["--no-sandbox"])
    c = await b.new_context(viewport={"width": 390, "height": 800})
    await c.add_init_script("for(const k of ['welcome','tour1','tour2','pushAsked'])localStorage.setItem('storymaker.'+k,'1')")
    pg = await c.new_page(); errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    await pg.goto(f"http://127.0.0.1:{port}/")
    await pg.evaluate("f=>{for(const[k,v] of Object.entries(f)){const el=document.getElementById(k);el.value=v;el.dispatchEvent(new Event('input'));}}", FIELDS)
    await pg.set_input_files("#file", str(ROOT / "fixtures/coffee.png"))
    await pg.wait_for_function("()=>S.prod&&document.querySelectorAll('.tile.ok').length===STYLES.length", timeout=300000)
    return b, pg, errs

async def stills(p, port):
    b, pg, errs = await open_app(p, port); out = {}
    n = await pg.evaluate("()=>STYLES.length")
    for mode in ["cut", "photo"]:
        if mode == "photo": await pg.evaluate(PHOTO)
        for i in range(n):
            for v in range(3):
                for fmt in ["story", "post", "square"]:
                    out[(mode, i, v, fmt)] = await pg.evaluate(HASH, [i, v, fmt])
    await b.close(); return out, errs

async def layers(p, port):
    b, pg, errs = await open_app(p, port); bad = []
    n = await pg.evaluate("()=>STYLES.length")
    for mode in ["cut", "photo"]:
        if mode == "photo": await pg.evaluate(PHOTO)
        for i in range(n):
            for v in range(3):
                for fmt, e in [("story", None), ("square", None), ("post", EDITS[v % 2])]:
                    r = await pg.evaluate(LAYERS, [i, v, fmt, e])
                    # glows drawn into a layer lose a little precision: a small, spread-out difference is fine
                    if r["out"] or r["diff"] > 1.5 or r["big"] > .01: bad.append(((mode, i, v, fmt, bool(e)), r))
    await b.close(); return bad, errs

async def main():
    head = sys.argv[1]; base = sys.argv[2] if len(sys.argv) > 2 else None; ok = True
    srv = [serve(head)] + ([serve(base)] if base else [])
    try:
        async with async_playwright() as p:
            bad, e1 = await layers(p, srv[0][1])
            print(f"videos: {len(bad)} problems")
            for k, r in bad[:20]: print("  ", k, r)
            ok &= not bad and not e1
            if base:
                new, e2 = await stills(p, srv[0][1]); old, e3 = await stills(p, srv[1][1])
                # a design the base does not have yet is new, not changed
                changed = [k for k in new if k in old and new[k] != old[k]]; added = sum(k not in old for k in new)
                print(f"stills: {len(new) - added} compared, {len(changed)} changed" + (f", {added} new" if added else ""))
                for k in changed[:30]: print("   changed", k)
                if changed and os.environ.get("ALLOW_DESIGN_CHANGE") == "1": print("   (allowed: ALLOW_DESIGN_CHANGE=1)")
                else: ok &= not changed
                ok &= not e2
                e1 += e2
            if e1: print("page errors:", e1[:5])
    finally:
        for s, _ in srv: s.terminate()
    print("OK" if ok else "FAILED"); sys.exit(0 if ok else 1)

asyncio.run(main())
