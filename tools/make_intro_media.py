#!/usr/bin/env python3
"""Makes the intro page's pictures and videos with the app itself (from a fresh build in site/):
   static/intro/media/<product>-<design>.jpg   designs in story format
   static/intro/media/v-<design>.mp4           short silent videos for the page
   static/intro/media/photo-coffee.jpg         the plain photo they came from
Run after `python3 build.py`. Needs Chrome (CHROME) and ffmpeg."""
import asyncio, base64, os, pathlib, socket, subprocess, sys, time
from playwright.async_api import async_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "static/intro/media"; OUT.mkdir(parents=True, exist_ok=True)
CHROME = os.environ.get("CHROME", "/usr/bin/google-chrome")
PRODUCTS = {
    "coffee": ("coffee.png", {'title': 'قهوه دمی کلمبیا', 'tagline': 'برشته‌کاری تازه، عطر قوی', 'price': '320000', 'oldPrice': '400000', 'brand': 'کافه نو', 'contact': '@yourshop', 'qr': ''},
               ["luxe", "sale", "neon", "persian", "editorial", "pop", "halo", "polaroid", "spot", "card", "paper", "ticker", "yalda", "menu", "retro", "coupon"]),
    "perfume": ("perfume.jpg", {'title': 'عطر عنبر شب', 'tagline': 'رایحهٔ گرم و ماندگار', 'price': '1450000', 'oldPrice': '1800000', 'brand': 'عطرکده', 'contact': '@yourshop', 'qr': ''},
                ["luxe", "aurora", "swiss", "classic", "organic", "holo"]),
    "jar": ("jar.jpg", {'title': 'کرم مرطوب‌کننده', 'tagline': 'آبرسانی عمیق برای پوست خشک', 'price': '380000', 'oldPrice': '450000', 'brand': 'پوست نو', 'contact': '@yourshop', 'qr': ''},
            ["bento", "diag", "tech", "card", "organic", "paper"]),
}
VIDEOS = [("coffee", "sale"), ("coffee", "neon"), ("coffee", "persian"), ("coffee", "luxe")]

def serve():
    s = socket.socket(); s.bind(("127.0.0.1", 0)); port = s.getsockname()[1]; s.close()
    return subprocess.Popen([sys.executable, "-m", "http.server", str(port), "--bind", "127.0.0.1", "--directory", str(ROOT / "site")],
                            stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL), port

async def main():
    srv, port = serve(); time.sleep(.8)
    try:
        async with async_playwright() as p:
            b = await p.chromium.launch(executable_path=CHROME, args=["--no-sandbox"])
            for name, (photo, fields, designs) in PRODUCTS.items():
                c = await b.new_context(viewport={"width": 390, "height": 800})
                await c.add_init_script("for(const k of ['welcome','tour1','tour2','pushAsked'])localStorage.setItem('storymaker.'+k,'1')")
                pg = await c.new_page()
                await pg.goto(f"http://127.0.0.1:{port}/")
                await pg.evaluate("f=>{for(const[k,v] of Object.entries(f)){const el=document.getElementById(k);el.value=v;el.dispatchEvent(new Event('input'));}}", fields)
                await pg.set_input_files("#file", str(ROOT / "tests/fixtures" / photo))
                await pg.wait_for_function("()=>S.prod&&S.prod.cut&&document.querySelectorAll('.tile.ok').length===STYLES.length", timeout=300000)
                for d in designs:
                    data = await pg.evaluate("""id=>{const i=STYLES.findIndex(s=>s.id===id),cv=drawTo(i,.5,getData(),{fmt:'story'});return cv.toDataURL('image/jpeg',.84);}""", d)
                    (OUT / f"{name}-{d}.jpg").write_bytes(base64.b64decode(data.split(",")[1]))
                for vp, vd in VIDEOS:
                    if vp != name: continue
                    data = await pg.evaluate("""async id=>{const i=STYLES.findIndex(s=>s.id===id),F=FORMATS.story,dur=motionOf(i).dur,cap=captureLayers(i,getData(),'story',S.edit[i]);
                      const blob=await encodeVideo(animFrames(cap,i,F,dur),F,dur,30,null,null);const u=new Uint8Array(await blob.arrayBuffer());let s='';
                      for(let k=0;k<u.length;k+=32768)s+=String.fromCharCode.apply(null,u.subarray(k,k+32768));return btoa(s);}""", vd)
                    raw = OUT / f"_raw-{vd}.mp4"; raw.write_bytes(base64.b64decode(data))
                    tmp = OUT / f"_tmp-{vd}.mp4"
                    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(raw), "-vf", "scale=540:960:flags=lanczos,format=yuv420p", "-c:v", "libx264", "-preset", "veryfast",
                                    "-crf", "27", "-movflags", "+faststart", "-an", str(tmp)], check=True)
                    tmp.rename(OUT / f"v-{vd}.mp4"); raw.unlink()
                await c.close()
            await b.close()
    finally:
        srv.terminate()
    # the plain photo, as it was taken
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(ROOT / "tests/fixtures/coffee.png"), "-q:v", "4", str(OUT / "photo-coffee.jpg")], check=True)
    print(sorted(p.name for p in OUT.iterdir()))

asyncio.run(main())
