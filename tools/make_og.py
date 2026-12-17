#!/usr/bin/env python3
"""The intro page's link-preview picture (static/intro/media/og.jpg), drawn from tools/og/og.html with the site's fonts.
Run after `python3 build.py` and tools/make_intro_media.py."""
import asyncio, os, pathlib, shutil, socket, subprocess, sys, time
from playwright.async_api import async_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent
async def main():
    shutil.copy(ROOT / "tools/og/og.html", ROOT / "site/_og.html")
    s = socket.socket(); s.bind(("127.0.0.1", 0)); port = s.getsockname()[1]; s.close()
    srv = subprocess.Popen([sys.executable, "-m", "http.server", str(port), "--bind", "127.0.0.1", "--directory", str(ROOT / "site")], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(.8)
    try:
        async with async_playwright() as p:
            b = await p.chromium.launch(executable_path=os.environ.get("CHROME", "/usr/bin/google-chrome"), args=["--no-sandbox"])
            pg = await b.new_page(viewport={"width": 1200, "height": 630})
            await pg.goto(f"http://127.0.0.1:{port}/_og.html"); await pg.evaluate("document.fonts.ready"); await pg.wait_for_timeout(500)
            await pg.screenshot(path=str(ROOT / "static/intro/media/og.jpg"), type="jpeg", quality=88)
            await b.close()
    finally:
        srv.terminate(); (ROOT / "site/_og.html").unlink(missing_ok=True)
asyncio.run(main())
