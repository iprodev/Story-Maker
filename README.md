# استوری‌ساز

از یک عکس محصول، طرح‌های آمادهٔ استوری، پست و ویدیو برای اینستاگرام. همه‌چیز روی گوشی خود کاربر انجام می‌شود و عکس‌ها به هیچ سروری فرستاده نمی‌شوند.

- برنامه: https://storysaz.pages.dev
- صفحهٔ معرفی: https://storysaz.pages.dev/intro/

## ساختار

| پوشه | چیست |
|---|---|
| `src/` | کد برنامه: طرح‌ها (`styles1.js`، `styles2.js`، `styles3.js`)، ویدیو (`anim.js`، `video.js`، `music.js`)، حذف پس‌زمینه (`proc.js`، `ai-worker.js`)، کد QR (`qr.js`)، رابط (`ui.js`، `index.tpl.html`، `app.css`) و بخش‌های مخصوص نسخهٔ وب (`pwa.js`، `pwa.css`) |
| `static/` | فایل‌هایی که همان‌طور منتشر می‌شوند: فونت‌ها، آیکن‌ها، تصویرهای راهنما و صفحهٔ شروع آیفون، مدل‌های حذف پس‌زمینه، قطعه‌های موسیقی (`static/music/`)، صفحهٔ معرفی (`static/intro/`) |
| `vendor/` | SDK سرویس اعلان NotifyCenter |
| `tests/` | آزمایش‌ها و عکس‌های نمونه |
| `tools/` | ساخت قطعه‌های موسیقی (`tools/music/`)، ساخت تصویرها و ویدیوهای صفحهٔ معرفی، تصویر پیش‌نمایش لینک، صفحه‌های شروع آیفون، و انتشار دستی |

## ساخت

```sh
npm ci                 # فونت‌ها و موتور هوش مصنوعی
python3 build.py       # site/ (برای انتشار) و dist/StoryMaker.html (کل برنامه در یک فایل)
```

قطعه‌های موسیقی آماده در مخزن هستند. برای ساختن دوبارهٔ آن‌ها (نت‌ها در `tools/music/tracks.py`):

```sh
apt install fluidsynth fluid-soundfont-gm && pip install mido pyloudnorm soundfile scipy
python3 tools/music/render.py static/music/v1        # هر قطعه برای ۶، ۸، ۱۲ و ۱۵ ثانیه
```

## آزمایش

به Chrome نیاز دارد (مسیرش در `CHROME`، پیش‌فرض `/usr/bin/google-chrome`) و `pip install playwright`.

```sh
python3 tests/stills.py site [نسخهٔ-قبلی/site]   # همهٔ طرح‌ها × رنگ‌ها × اندازه‌ها، پیکسل‌به‌پیکسل؛ و درستی ویدیوها
python3 tests/flows.py site                       # برنامه همان‌طور که کاربر کار می‌کند
```

اگر طرحی را عمداً تغییر داده‌اید، در درخواست ادغام برچسب `design-change` بگذارید یا در پیام کامیت `[design]` بنویسید.

## انتشار

هر تغییری که به `main` برسد، بعد از گذشتن آزمایش‌ها خودکار در Cloudflare Pages (پروژهٔ `storysaz`) منتشر می‌شود. برای این کار دو secret در تنظیمات مخزن لازم است:

- `CLOUDFLARE_API_TOKEN`: توکنی با دسترسی «Cloudflare Pages: Edit»
- `CLOUDFLARE_ACCOUNT_ID`: شناسهٔ حساب Cloudflare

بعد از تغییر طرح‌ها، تصویرهای صفحهٔ معرفی را دوباره بسازید:

```sh
python3 build.py && python3 tools/make_intro_media.py && python3 tools/make_og.py
```

## منابع

کتابخانه‌ها، فونت‌ها و مدل‌هایی که در برنامه استفاده شده‌اند، با مجوزشان، در [THIRD_PARTY.md](THIRD_PARTY.md) آمده‌اند.

© ۲۰۲۶ Hemin Chawroka Yekshava
