#!/usr/bin/env python3
"""iPhone launch screens (static/splash/), drawn in Chrome. Needs `npm ci` for the font."""
import asyncio, base64, os, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
from playwright.async_api import async_playwright
SPLASH = [(320,568,2),(375,667,2),(414,736,3),(375,812,3),(414,896,2),(414,896,3),(390,844,3),(428,926,3),(393,852,3),(430,932,3),(402,874,3),(420,912,3),(440,956,3)]
icon = base64.b64encode((ROOT / 'static/icons/icon-512.png').read_bytes()).decode()
font = base64.b64encode((ROOT / 'node_modules/vazirmatn/fonts/webfonts/Vazirmatn-Black.woff2').read_bytes()).decode()
fontR = base64.b64encode((ROOT / 'node_modules/vazirmatn/fonts/webfonts/Vazirmatn-Regular.woff2').read_bytes()).decode()
HTML = f"""<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8"><style>
@font-face{{font-family:V;font-weight:900;src:url(data:font/woff2;base64,{font})}}
@font-face{{font-family:V;font-weight:400;src:url(data:font/woff2;base64,{fontR})}}
html,body{{margin:0;height:100%;background:#0b0b0f}}
body{{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0;font-family:V;
 background:radial-gradient(70vw 45vh at 88% -6%,rgba(216,180,138,.16),transparent 62%),radial-gradient(60vw 40vh at -10% 45%,rgba(120,100,255,.07),transparent 60%),#0b0b0f}}
img{{width:26vw;height:26vw;border-radius:6.2vw;box-shadow:0 3vw 8vw rgba(216,180,138,.28)}}
b{{margin-top:5.5vw;font-size:8.2vw;font-weight:900;background:linear-gradient(180deg,#f6e2c2,#e6c69b 55%,#c99a62);-webkit-background-clip:text;color:transparent}}
small{{margin-top:1.6vw;font-size:3.5vw;color:#9a96a6;font-weight:400}}
</style></head><body><img src="data:image/png;base64,{icon}"><b>استوری‌ساز</b><small>طرح‌های حرفه‌ای از یک عکس</small></body></html>"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get("CHROME", "/usr/bin/google-chrome"), args=["--no-sandbox"])
        for w, h, d in SPLASH:
            pg = await b.new_page(viewport={"width": w, "height": h}, device_scale_factor=d)
            await pg.set_content(HTML); await pg.evaluate("document.fonts.ready")
            await pg.screenshot(path=str(ROOT / f"static/splash/{w}x{h}@{d}.png")); await pg.close()
        await b.close()
asyncio.run(main())
