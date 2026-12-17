#!/usr/bin/env python3
"""Builds استوری‌ساز from src/ and static/:
  site/                 the app for Cloudflare Pages (python3 build.py [--out DIR])
  dist/StoryMaker.html  the whole app in one offline file
Needs `npm ci` first (fonts for the offline file, the onnx runtime for background removal)."""
import re, sys, pathlib, base64, json, hashlib, shutil

ROOT = pathlib.Path(__file__).resolve().parent
OUT = pathlib.Path(sys.argv[sys.argv.index("--out") + 1]).resolve() if "--out" in sys.argv else ROOT / "site"
SRC, SITE, STATIC = ROOT / "src", OUT, ROOT / "static"
NM = ROOT / "node_modules"
# a clean output: the static files first, the built ones on top
if SITE.exists(): shutil.rmtree(SITE)
shutil.copytree(STATIC, SITE, ignore=shutil.ignore_patterns("ai"))
AR = "U+0600-06FF,U+0750-077F,U+200C-200E,U+2010-2011,U+FB50-FDFF,U+FE70-FE74,U+FE76-FEFC"
LA = "U+0000-00FF,U+0131,U+0152-0153,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2212,U+FEFF"

vendor = (SRC / "vendor/mp4-muxer.min.js").read_text(encoding="utf-8").strip() + "\n" + (ROOT / "node_modules/qrcode-generator/dist/qrcode.js").read_text(encoding="utf-8").strip()
js = "'use strict';\n" + "\n".join((SRC / f).read_text(encoding="utf-8").replace("'use strict';", "", 1)
                                   for f in ["core.js", "proc.js", "styles1.js", "styles2.js", "styles3.js", "video.js", "music.js", "anim.js", "qr.js", "ui.js"])
assert "/*@JS@*/" not in js
css = (SRC / "app.css").read_text(encoding="utf-8")
tpl = (SRC / "index.tpl.html").read_text(encoding="utf-8")
assert tpl.count("<!--@HEAD@-->") == 1 and tpl.count("/*@JS@*/") == 1 and tpl.count("<!--@TAIL@-->") == 1

def face(fam, wt, src, rng=None):
    r = f"@font-face{{font-family:'{fam}';font-style:normal;font-weight:{wt};font-display:block;src:{src} format('woff2');"
    return r + (f"unicode-range:{rng};" if rng else "") + "}"

# ---------- 1) single offline file: full fonts inlined ----------
full = [("Vazirmatn", 300, NM / "vazirmatn/fonts/webfonts/Vazirmatn-Light.woff2", None),
        ("Vazirmatn", 400, NM / "vazirmatn/fonts/webfonts/Vazirmatn-Regular.woff2", None),
        ("Vazirmatn", 700, NM / "vazirmatn/fonts/webfonts/Vazirmatn-Bold.woff2", None),
        ("Vazirmatn", 900, NM / "vazirmatn/fonts/webfonts/Vazirmatn-Black.woff2", None),
        ("Lalezar", 400, NM / "@fontsource/lalezar/files/lalezar-arabic-400-normal.woff2", AR),
        ("Lalezar", 400, NM / "@fontsource/lalezar/files/lalezar-latin-400-normal.woff2", LA),
        ("Markazi Text", 600, NM / "@fontsource/markazi-text/files/markazi-text-arabic-600-normal.woff2", AR)]
fcss = "\n".join(face(f, w, f"url(data:font/woff2;base64,{base64.b64encode(p.read_bytes()).decode()})", r) for f, w, p, r in full)
single = tpl.replace("<!--@HEAD@-->", f"<style>\n{fcss}\n{css}</style>").replace("<script>\n/*@JS@*/\n</script>", f"<script>\n{vendor}\n</script>\n<script>\n{js}\n</script>").replace("<!--@TAIL@-->", "")
assert "/*@JS@*/" not in single
(ROOT / "dist").mkdir(exist_ok=True)
(ROOT / "dist" / "StoryMaker.html").write_text(single, encoding="utf-8")

# ---------- 2) PWA for Cloudflare Pages ----------
SAR, SLA = "U+0600-06FF,U+200C-200F", "U+0020-007E,U+00A0,U+00AB,U+00BB,U+2010-2027"
sub = [("Vazirmatn", 300, "Vazirmatn-Light.woff2", None), ("Vazirmatn", 400, "Vazirmatn-Regular.woff2", None),
       ("Vazirmatn", 700, "Vazirmatn-Bold.woff2", None), ("Vazirmatn", 900, "Vazirmatn-Black.woff2", None),
       ("Lalezar", 400, "Lalezar-ar.woff2", SAR), ("Lalezar", 400, "Lalezar-la.woff2", SLA), ("Markazi Text", 600, "Markazi-600.woff2", SAR)]
scss = "\n".join(face(f, w, f"url(/fonts/{fn})", r) for f, w, fn, r in sub)

NC_URL="https://nc.dignitydash.com"; APP_VER="1.9.0"
SPLASH = [(320,568,2),(375,667,2),(414,736,3),(375,812,3),(414,896,2),(414,896,3),(390,844,3),(428,926,3),(393,852,3),(430,932,3),(402,874,3),(420,912,3),(440,956,3)]
splash_links = "\n".join(f'<link rel="apple-touch-startup-image" media="(device-width: {w}px) and (device-height: {h}px) and (-webkit-device-pixel-ratio: {d}) and (orientation: portrait)" href="/splash/{w}x{h}@{d}.png">'
                         for w, h, d in SPLASH if (SITE / "splash" / f"{w}x{h}@{d}.png").exists())
head = """<link rel="manifest" href="/manifest.webmanifest">
<link rel="icon" type="image/png" href="/icons/favicon-48.png">
<link rel="apple-touch-icon" href="/icons/apple-touch-icon.png">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<script>if(navigator.standalone===true)document.documentElement.classList.add('ios-app');</script>
<meta name="apple-mobile-web-app-title" content="استوری‌ساز">
<meta name="mobile-web-app-capable" content="yes">
<meta name="description" content="از یک عکس محصول، طرح‌های حرفه‌ای استوری و پست بسازید؛ حتی بدون اینترنت.">
<link rel="stylesheet" href="/app.css">
""" + splash_links
tail = ""   # the site-only code is in src/pwa.js
AIDIR = SITE / "ai" / "v1"; AIDIR.mkdir(parents=True, exist_ok=True)
ORT = NM / "onnxruntime-web/dist"
for f in ["ort.wasm.min.js", "ort-wasm-simd-threaded.mjs", "ort-wasm-simd-threaded.wasm"]:
    shutil.copyfile(ORT / f, AIDIR / f)
for p in (STATIC / "ai").iterdir(): shutil.copyfile(p, AIDIR / p.name)
# the precise model's worker: its name carries its content, so a cached old copy is never used
_w = (SRC / "ai-worker.js").read_text(encoding="utf-8"); WORKER = f"pro-worker.{hashlib.sha256(_w.encode()).hexdigest()[:8]}.js"
(AIDIR / WORKER).write_text(_w, encoding="utf-8")
(SITE / "nc").mkdir(exist_ok=True)
ncjs = (ROOT / "vendor/notifycenter/nc.js").read_text(encoding="utf-8")
# keep toasts clear of the notch and home indicator when the app runs full screen
_n = len(re.findall(r"\.toasts\.(?:top|bottom)-(?:start|center|end)\{(?:top|bottom):16px", ncjs))
ncjs = re.sub(r"(\.toasts\.top-(?:start|center|end)\{)top:16px", r"\1top:calc(16px + env(safe-area-inset-top, 0px))", ncjs)
ncjs = re.sub(r"(\.toasts\.bottom-(?:start|center|end)\{)bottom:16px", r"\1bottom:calc(16px + env(safe-area-inset-bottom, 0px))", ncjs)
print("nc toast rules patched:", _n)
(SITE / "nc" / "notifycenter.js").write_text(ncjs, encoding="utf-8")
NC_SW = (ROOT / "vendor/notifycenter/nc-sw.js").read_text(encoding="utf-8")
pwa_js = (SRC / "pwa.js").read_text(encoding="utf-8"); pwa_css = (SRC / "pwa.css").read_text(encoding="utf-8")
BUILD_ID = hashlib.sha256((js + pwa_js + css + pwa_css + tpl + head + vendor + ncjs + APP_VER).encode()).hexdigest()[:10]
site_js = js.replace("'pro-worker.js'", f"'{WORKER}'") + "\n" + pwa_js.replace("@APP_VER@", APP_VER).replace("@BUILD_ID@", BUILD_ID)
(SITE / "app.css").write_text(scss + "\n" + css + "\n" + pwa_css, encoding="utf-8")
(SITE / "app.js").write_text(site_js, encoding="utf-8")
(SITE / "version.json").write_text(json.dumps({"version": APP_VER, "build": BUILD_ID}), encoding="utf-8")
(SITE / "vendor.js").write_text(vendor + "\n", encoding="utf-8")
site_html = tpl.replace("<!--@HEAD@-->", head).replace("<script>\n/*@JS@*/\n</script>", '<script src="/vendor.js"></script>\n<script src="/app.js"></script>').replace("<!--@TAIL@-->", tail)
assert '<script src="/app.js"></script>' in site_html
(SITE / "index.html").write_text(site_html, encoding="utf-8")
manifest = {"name": "استوری‌ساز محصول", "short_name": "استوری‌ساز", "description": "از یک عکس محصول، طرح‌های حرفه‌ای استوری و پست بسازید؛ حتی بدون اینترنت.",
            "lang": "fa", "dir": "rtl", "start_url": "/", "scope": "/", "display": "standalone", "orientation": "portrait",
            "background_color": "#0b0b0f", "theme_color": "#0b0b0f",
            "icons": [{"src": "/icons/icon-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any"},
                      {"src": "/icons/icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any"},
                      {"src": "/icons/icon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"}]}
(SITE / "manifest.webmanifest").write_text(json.dumps(manifest, ensure_ascii=False, indent=1), encoding="utf-8")
precache = ["/", "/app.css", "/app.js", "/vendor.js", "/manifest.webmanifest"] + \
           ["/icons/apple-touch-icon.png", "/icons/icon-192.png", "/icons/icon-512.png", "/icons/favicon-48.png", "/icons/badge-72.png", "/nc/notifycenter.js", "/guide/g1.jpg", "/guide/g2.jpg", "/guide/g3.jpg"]
h = hashlib.sha256()
for p in sorted(SITE.rglob("*")):
    if p.is_file() and p.name not in ("sw.js", "version.json") and "/ai/" not in str(p) and "/splash/" not in str(p):
        h.update(p.read_bytes())
ver = h.hexdigest()[:10]
(SITE / "sw.js").write_text(f"""/* استوری‌ساز — offline cache. © 2026 Hemin Chawroka Yekshava */
self.NC_SERVER='{NC_URL}';self.NC_ICON='/icons/icon-192.png';self.NC_BADGE='/icons/badge-72.png';
""" + NC_SW + f"""
const CACHE='storymaker-{ver}';
const ASSETS={json.dumps(precache)};
const STATIC={json.dumps([f"/fonts/{f[2]}" for f in sub])};
self.addEventListener('install',e=>{{e.waitUntil(Promise.all([caches.open(CACHE).then(c=>c.addAll(ASSETS)),caches.open('storymaker-static').then(c=>c.addAll(STATIC))]).then(()=>self.skipWaiting()));}});
self.addEventListener('activate',e=>{{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k!=='storymaker-static').map(k=>caches.delete(k)))).then(()=>self.clients.claim()));}});
self.addEventListener('fetch',e=>{{
  const req=e.request;if(req.method!=='GET')return;
  const url=new URL(req.url);if(url.origin!==self.location.origin||url.pathname==='/version.json')return;
  if(req.headers.has('range'))return;   // parts of a video: straight from the network (Safari cannot play them from the cache)
  const key=req.mode==='navigate'&&(url.pathname==='/'||url.pathname==='/index.html')?'/':req;   // other pages, such as /intro/, are themselves
  if(url.pathname.startsWith('/ai/')||url.pathname.startsWith('/fonts/')||url.pathname.startsWith('/music/')){{e.respondWith(caches.open('storymaker-static').then(async c=>{{const hit=await c.match(req);if(hit)return hit;
    const r=await fetch(req);if(r&&r.ok&&!r.redirected)await c.put(req,r.clone());return r;}}));return;}}
  e.respondWith(caches.open(CACHE).then(async c=>{{
    const hit=await c.match(key,{{ignoreSearch:true}});
    const net=fetch(req).then(r=>{{if(r&&r.status===200&&!r.redirected)c.put(key,r.clone()).catch(()=>{{}});return r;}}).catch(()=>null);
    if(hit){{e.waitUntil(net);return hit;}}
    const r=await net;return r||new Response('آفلاین',{{status:503,headers:{{'Content-Type':'text/plain; charset=utf-8'}}}});
  }}));
}});
""", encoding="utf-8")
print("single", round(len(single.encode()) / 1024), "KB; site:", {p.name: p.stat().st_size for p in SITE.glob("*.*")}, "ver", ver, "build", BUILD_ID)
