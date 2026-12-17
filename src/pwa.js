/* ============ Site only: NotifyCenter, updates, welcome & tour, install, persistent storage ============
   © 2026 Hemin Chawroka Yekshava. Built after Svenska Flyt's modules (18-install, 19-updates, 20-welcome,
   21-tour, 24-notify). The single offline file does not include this part. */
const APP_VER = '@APP_VER@', BUILD_ID = '@BUILD_ID@';
const LS = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } };
const LSJ = k => { try { const o = JSON.parse(localStorage.getItem(k) || '{}'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } };
const isStandalone = () => !!((window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true);
const UA = navigator.userAgent;
const IOS = /iphone|ipad|ipod/i.test(UA) || (/Macintosh/.test(UA) && navigator.maxTouchPoints > 1);
// in-app browsers (Instagram, Facebook, Telegram, …): no installing and no offline use there
const IN_APP = /Instagram|FBAN|FBAV|FB_IAB|Line\/|Telegram|WhatsApp|Snapchat|TikTok|musical_ly|BytedanceWebview|; wv\)/i.test(UA);
const DEVICE = IOS ? 'ios' : /Android/i.test(UA) ? 'android' : 'desktop';
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const DAY = 864e5;
const freshFor = (k, max, gap) => { const s = LSJ(k); return (s.n || 0) < max && Date.now() - (s.t || 0) >= gap; };
const countShow = k => { const s = LSJ(k); LS(k, JSON.stringify({ n: (s.n || 0) + 1, t: Date.now() })); };
const anyOverlay = () => !!document.querySelector('.sheet.show,.pwasheet.show,.welcome.show,.tour.show,.viewer.show,.busy.show,.maskEd.show');

/* ---------- 1) NotifyCenter ---------- */
const NC_URL = 'https://nc.dignitydash.com', NC_KEY = 'pk_iLLtUuE87YtO9xWpsCfE9SJp', NC_HOSTS = ['storysaz.pages.dev'];
let nc = null;
// Who this phone is: an anonymous ID ("anon-…": messages to everyone, statistics by a daily hash) until notifications
// are turned on, then a lasting ID ("ss-…") that reminders can reach — only while the server accepts IDs without
// a signature (NotifyCenter panel → this app → signed users off). Both are random and stay on this phone.
const rhex = n => { const a = new Uint8Array(n); try { crypto.getRandomValues(a); } catch (e) { for (let i = 0; i < n; i++) a[i] = Math.random() * 256 | 0; } return Array.from(a, b => b.toString(16).padStart(2, '0')).join(''); };
function ncId(kind) {
  const k = kind === 'anon' ? 'storymaker.ncAnon' : 'storymaker.ncUser', pre = kind === 'anon' ? 'anon-' : 'ss-';
  let id = LS(k); if (!id || !new RegExp('^' + pre + '[0-9a-f]{24}$').test(id)) { id = pre + rhex(12); LS(k, id); }
  return id;
}
const signedBlocked = () => Date.now() - (+LS('storymaker.signedAt') || 0) < 3 * DAY;  // the server asked for signatures lately
const lastingOn = () => LS('storymaker.notify') === '1' && !signedBlocked();
const ncUser = () => ncId(lastingOn() ? 'ss' : 'anon');
// tags for messages to some users: device, installed or in the browser, both together, and "active" after a save
function ncTags() {
  const mode = isStandalone() ? 'installed' : 'browser', t = [DEVICE, mode, DEVICE + '-' + mode];
  if (LS('storymaker.active') === '1') t.push('active');
  return t;
}
// the moment's context, sent with every event; the same (without the version) is this phone's profile for segments
function ncContext() {
  const mq = q => { try { return matchMedia(q).matches; } catch (e) { return false; } };
  return { device: DEVICE, installed: isStandalone(), format: S.fmt, in_app: IN_APP, appearance: mq('(prefers-color-scheme: light)') ? 'light' : 'dark', version: APP_VER };
}
let profileSent = '';
function ncProfile() {
  if (!nc || typeof nc.identify !== 'function') return;
  const { version, ...p } = ncContext(), j = JSON.stringify(p);
  if (j === profileSent) return; profileSent = j;
  try { Promise.resolve(nc.identify(p)).catch(() => { profileSent = ''; }); } catch (e) { profileSent = ''; }
}
// one action: its name and details, never the user's text, names or photos
function ncEvent(name, extra, value) {
  if (!nc) return;
  const p = ncContext();
  for (const [k, v] of Object.entries(extra || {})) if (['string', 'number', 'boolean'].includes(typeof v)) p[k] = v;
  try { nc.event(name, p, typeof value === 'number' ? value : undefined); } catch (e) {}
  ncProfile();
}
const ncScreen = path => { if (nc) try { nc.pageview(path); } catch (e) {} };
function ncRetag() { if (nc) try { nc.setTags(ncTags()); } catch (e) {} }
function ncSwitchUser(kind) { if (nc) try { nc.setUser(ncId(kind)); } catch (e) {} }
function startNC() {
  if (nc || !(NC_HOSTS.includes(location.hostname) || LS('storymaker.ncTest') === '1')) return;
  const go = () => {
    if (nc || !window.NotifyCenter) return;
    try {
      nc = NotifyCenter.init({ key: NC_KEY, server: NC_URL, user: ncUser(), locale: 'fa', platform: 'web', version: APP_VER,
        serviceWorker: 'serviceWorker' in navigator ? '/sw.js' : undefined, bell: false, pushButton: false, telegram: false,
        bannerContainer: '#ncBanner', toastPosition: 'top-center', theme: 'dark', accent: '#d8b48a',
        font: 'Vazirmatn, Tahoma, sans-serif', zIndex: 45, tags: ncTags() });
      // the server wants signed IDs: back to the anonymous ID, and no lasting ID for a few days
      nc.on('error', e => { if (e && e.code === 'invalid_user_hash' && LS('storymaker.notify') === '1') { LS('storymaker.signedAt', String(Date.now())); ncSwitchUser('anon'); } });
      ncProfile(); updPushUI();
    } catch (e) { nc = null; }
  };
  const s = document.createElement('script'); s.src = '/nc/notifycenter.js'; s.async = true; s.onload = go;
  document.head.appendChild(s);
}

/* Push: the switch in «برند», and one offer after the first save. Permission is asked as the very first thing in the
   tap (iPhone shows its dialog only for a request made directly in a tap, before anything is awaited). */
async function pushState() { try { return nc ? await nc.pushState() : 'unsupported'; } catch (e) { return 'unsupported'; } }
async function updPushUI() {
  const box = $('#pushBox'); if (!box) return;
  const st = await pushState(), sw = $('#pushSw'), sub = $('#pushSub');
  // turned off outside the app (blocked in settings, subscription gone): anonymous again
  if (st !== 'on' && LS('storymaker.notify') === '1') { LS('storymaker.notify', '0'); ncSwitchUser('anon'); }
  const iosTab = IOS && !isStandalone();
  if (st === 'unsupported' && !iosTab) { box.hidden = true; return; }
  box.hidden = false; sw.checked = st === 'on'; sw.disabled = st === 'unsupported' || st === 'denied';
  sub.textContent = st === 'unsupported' ? 'در آیفون، اول استوری‌ساز را به صفحهٔ اصلی اضافه کنید'
    : st === 'denied' ? 'اعلان‌ها در تنظیمات گوشی برای این اپ خاموش است' : 'وقتی طرح یا امکان تازه‌ای اضافه شد خبرتان می‌کنیم';
}
function enablePush(from) {
  let ask;
  try { const N = window.Notification; ask = !N ? Promise.resolve('denied') : N.permission !== 'default' ? Promise.resolve(N.permission) : Promise.resolve(N.requestPermission()).then(p => p || N.permission); }
  catch (e) { ask = Promise.resolve('default'); }
  return ask.then(async p => {
    let on = false, why = '';
    if (p === 'granted' && nc) {
      // iPhone can take a moment to show the new permission to the page; the SDK checks it again, so wait for it
      for (let k = 0; k < 30 && window.Notification.permission !== 'granted'; k++) await new Promise(r => setTimeout(r, 100));
      const sub = async () => {
        try { return await nc.subscribePush(); }
        catch (e) {
          if (e && e.code === 'invalid_user_hash') {   // signed IDs required: register this phone anonymously instead
            LS('storymaker.signedAt', String(Date.now())); LS('storymaker.notify', '0'); ncSwitchUser('anon');
            return await nc.subscribePush();
          }
          throw e;
        }
      };
      if (!signedBlocked()) { LS('storymaker.notify', '1'); ncSwitchUser('ss'); }
      for (let k = 0; k < 2 && !on; k++) {   // one more try, a little later, if the first one did not take
        try { on = await sub(); if (!on) why = 'not_granted'; }
        catch (e) { why = (e && (e.code || e.name)) || 'error'; }
        if (!on && !k) await new Promise(r => setTimeout(r, 700));
      }
      if (!on) { try { await nc.unsubscribePush(); } catch (x) {} LS('storymaker.notify', '0'); ncSwitchUser('anon'); }
    }
    toast(on ? 'اعلان‌ها روشن شد'
      : p === 'granted' ? 'روشن کردن اعلان‌ها ممکن نشد؛ از بخش «برند» دوباره امتحان کنید'
      : 'اجازهٔ اعلان داده نشد');
    ncEvent('notify', { notify: on ? 'on' : 'off', from, why: on ? undefined : (why || p) }); updPushUI();
  });
}
function disablePush() {
  Promise.resolve(nc && nc.unsubscribePush()).catch(() => {}).then(() => {
    LS('storymaker.notify', '0'); ncSwitchUser('anon'); toast('اعلان‌ها خاموش شد'); ncEvent('notify', { notify: 'off', from: 'settings' }); updPushUI();
  });
}
$('#pushSw').addEventListener('click', e => { if (!nc) { e.preventDefault(); return; } if (e.target.checked) enablePush('settings'); else disablePush(); });
document.addEventListener('visibilitychange', () => { if (!document.hidden && nc) updPushUI(); });

/* ---------- 7) persistent storage: so the phone does not clear the brand, logo and texts ---------- */
let persistAsked = false;
function maybePersist() {
  if (persistAsked || !(isStandalone() || LS('storymaker.active') === '1')) return;
  persistAsked = true;
  try { if (navigator.storage && navigator.storage.persisted && navigator.storage.persist) navigator.storage.persisted().then(d => { if (!d) return navigator.storage.persist(); }).catch(() => {}); } catch (e) {}
}

/* ---------- 4) install: iPhone guide, Android/desktop install sheet, in-app browser guide ---------- */
let deferredInstall = null;
const pwaSheet = el('div', 'pwasheet'), pwaCard = el('div', 'card'); pwaSheet.appendChild(pwaCard); document.body.appendChild(pwaSheet);
let pwaAfter = null;
function openPwaSheet(html, after) { pwaCard.innerHTML = html; pwaAfter = after || null; pwaSheet.classList.add('show'); }
function closePwaSheet() { pwaSheet.classList.remove('show'); const f = pwaAfter; pwaAfter = null; if (f) setTimeout(f, 300); }
pwaSheet.addEventListener('click', e => { if (e.target === pwaSheet || e.target.closest('[data-close]')) closePwaSheet(); });
const SHARE_ICO = '<span class="ico"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v13M7 8l5-5 5 5"/><path d="M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"/></svg></span>';
const PLUS_ICO = '<span class="ico"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8v8M8 12h8"/></svg></span>';
const WHY = '<p class="why">مثل یک اپ از صفحهٔ اصلی باز می‌شود، بدون اینترنت کار می‌کند و اطلاعات برند و لوگویتان پاک نمی‌شود.</p>';
function installKind() { if (isStandalone()) return ''; if (IN_APP) return 'inapp'; if (IOS) return 'ios'; if (deferredInstall) return 'prompt'; return ''; }
function showInstall(force, after) {
  const kind = installKind();
  if (!kind) { if (after) after(); return false; }
  const key = 'storymaker.tip.' + kind;
  if (!force && (!freshFor(key, 3, 14 * DAY) || anyOverlay())) { if (after) after(); return false; }
  if (!force) countShow(key);
  const ver = parseInt((UA.match(/OS (\d+)_/) || [])[1] || '0', 10);
  if (kind === 'ios') openPwaSheet(`<h3>استوری‌ساز را روی آیفون نصب کنید</h3>${WHY}
    <ol class="steps"><li>${ver >= 26 ? 'در Safari دکمهٔ <b>•••</b> و بعد ' : 'در Safari دکمهٔ '}<b>اشتراک‌گذاری</b> ${SHARE_ICO} را بزنید.</li>
    <li><b>Add to Home Screen</b> (افزودن به صفحهٔ اصلی) ${PLUS_ICO} را انتخاب کنید.</li><li>بالای صفحه <b>Add</b> را بزنید.</li></ol>
    <div class="btnrow"><button class="btn gold" data-close>متوجه شدم</button></div>`, after);
  else if (kind === 'inapp') openPwaSheet(`<h3>استوری‌ساز را در مرورگر باز کنید</h3>
    <p class="why">این صفحه داخل ${/Instagram/i.test(UA) ? 'اینستاگرام' : /Telegram/i.test(UA) ? 'تلگرام' : 'یک اپ دیگر'} باز شده و اینجا نصب و کار بدون اینترنت ممکن نیست.</p>
    <ol class="steps"><li>دکمهٔ <b>•••</b> بالای صفحه را بزنید.</li><li><b>Open in browser</b> یا «باز کردن در مرورگر» را انتخاب کنید.</li>
    <li>اگر این گزینه نبود، لینک را کپی کنید و در ${IOS ? 'Safari' : 'Chrome'} باز کنید.</li></ol>
    <div class="btnrow"><button class="btn" data-close>بعداً</button><button class="btn gold" id="pwaCopy" style="flex:2">کپی لینک</button></div>`, after);
  else openPwaSheet(`<h3>استوری‌ساز را نصب کنید</h3>${WHY}
    <div class="btnrow"><button class="btn" data-close>بعداً</button><button class="btn gold" id="pwaInstall" style="flex:2">نصب</button></div>`, after);
  const cp = $('#pwaCopy'); if (cp) cp.onclick = () => { const u = location.origin + '/'; (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(() => toast('لینک کپی شد'), () => toast(u)); closePwaSheet(); };
  const ib = $('#pwaInstall'); if (ib) ib.onclick = () => installApp('sheet');
  ncEvent('install_tip', { kind, from: force ? 'settings' : 'auto' });
  return true;
}
// the browser's own question (only from a tap); the answer is counted
function installApp(from) {
  const ev = deferredInstall; closePwaSheet(); if (!ev) return;
  deferredInstall = null; updAppBox();
  let asked; try { asked = Promise.resolve(ev.prompt()).then(() => ev.userChoice); } catch (e) { asked = Promise.reject(e); }
  asked.then(c => (c && c.outcome) || '', () => '').then(o => { if (o) ncEvent('install', { outcome: o, from }); });
}
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredInstall = e; updAppBox(); });
window.addEventListener('appinstalled', () => { deferredInstall = null; updAppBox(); ncRetag(); });

/* ---------- 3) welcome (three pages) and tour (notes pointing at the screen) ---------- */
const PAGES = [
  ['g1.jpg', 'عکس محصول را بدهید', 'پس‌زمینه با هوش مصنوعی و روی همین گوشی حذف می‌شود؛ نور و رنگ عکس هم خودکار درست می‌شود.'],
  ['g2.jpg', 'طرح‌های آماده می‌گیرید', 'برای استوری، پست یا مربع. نام، قیمت و برندتان یک بار نوشته می‌شود و در همهٔ طرح‌ها می‌نشیند.'],
  ['g3.jpg', 'ذخیره، ویدیو یا سری ۳تایی', 'روی هر طرح بزنید تا بزرگ شود؛ آنجا عکس با کیفیت کامل، ویدیوی ۶ ثانیه‌ای یا سه اسلاید پشت‌سرهم برای استوری می‌گیرید.']];
const wel = el('div', 'welcome'); document.body.appendChild(wel);
let welPage = 0, welAfter = null;
function paintWelcome() {
  const [img, h, p] = PAGES[welPage], last = welPage === PAGES.length - 1;
  wel.innerHTML = `<button class="skip" data-skip>رد کردن</button>
    <div class="pic"><img src="/guide/${img}" alt=""></div><h2>${h}</h2><p>${p}</p>
    <div class="dots">${PAGES.map((x, i) => `<i class="${i === welPage ? 'on' : ''}"></i>`).join('')}</div>
    <button class="btn gold next">${last ? 'شروع کنید' : 'بعدی'}</button>`;
  wel.querySelector('.next').onclick = () => last ? endWelcome() : (welPage++, paintWelcome());
  wel.querySelector('[data-skip]').onclick = endWelcome;
}
function openWelcome(after) { welPage = 0; welAfter = after || null; paintWelcome(); wel.classList.add('show'); ncScreen('/welcome'); }
function endWelcome() { wel.classList.remove('show'); LS('storymaker.welcome', '1'); const f = welAfter; welAfter = null; if (f) setTimeout(f, 250); }
{ let x0 = null; wel.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  wel.addEventListener('touchend', e => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) < 50) return;                                     // right-to-left: the next page comes from the left
    if (dx > 0 && welPage < PAGES.length - 1) { welPage++; paintWelcome(); } else if (dx < 0 && welPage > 0) { welPage--; paintWelcome(); } }, { passive: true }); }

const tour = el('div', 'tour'), ring = el('div', 'ring'), note = el('div', 'tnote'); tour.append(ring, note); document.body.appendChild(tour);
let tSteps = [], tI = 0, tDone = null;
const TOUR1 = [['.fab', 'عکس محصول را از اینجا انتخاب کنید.'],
  ['.tab[data-t="text"]', 'نام، قیمت و متن دکمه را اینجا بنویسید؛ همهٔ طرح‌ها خودکار عوض می‌شوند.'],
  ['.tab[data-t="brand"]', 'نام فروشگاه، آیدی پیج و لوگو را یک بار وارد کنید؛ روی همین گوشی می‌ماند.']];
const TOUR2 = [['#fmtSeg', 'فرمت را انتخاب کنید: استوری، پست یا مربع.'],
  ['#grid .tile', 'روی هر طرح بزنید تا بزرگ شود؛ آنجا ذخیره، ویدیو، سری ۳تایی و ویرایش دارید.'],
  ['#selBtn', 'با «انتخاب» چند طرح را یک‌جا ذخیره کنید.']];
function placeTour() {
  const [sel, text] = tSteps[tI], t = document.querySelector(sel);
  if (!t || !t.getClientRects().length) { nextTour(); return; }
  t.scrollIntoView({ block: 'nearest' });
  const r = t.getBoundingClientRect(), pad = 8, vw = innerWidth, vh = innerHeight;
  Object.assign(ring.style, { left: r.left - pad + 'px', top: r.top - pad + 'px', width: r.width + 2 * pad + 'px', height: r.height + 2 * pad + 'px' });
  note.innerHTML = `<p>${text}</p><div class="row"><span class="cnt">${fa(tI + 1)} از ${fa(tSteps.length)}</span>
    <button class="lnk" data-end>رد کردن</button><button class="btn gold">${tI === tSteps.length - 1 ? 'باشه' : 'بعدی'}</button></div>`;
  note.querySelector('.btn').onclick = nextTour; note.querySelector('[data-end]').onclick = endTour;
  const nw = Math.min(320, vw - 24); note.style.width = nw + 'px';
  const nh = note.offsetHeight, below = r.bottom + pad + 12, above = r.top - pad - 12 - nh;
  note.style.top = (below + nh < vh - 8 || above < 8 ? Math.min(below, vh - nh - 8) : above) + 'px';
  note.style.left = Math.max(12, Math.min(vw - nw - 12, r.left + r.width / 2 - nw / 2)) + 'px';
}
const fa = n => String(n).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]);
function openTour(steps, done) { tSteps = steps; tI = 0; tDone = done || null; tour.classList.add('show'); placeTour(); }
function nextTour() { if (++tI >= tSteps.length) endTour(); else placeTour(); }
function endTour() { tour.classList.remove('show'); const f = tDone; tDone = null; if (f) f(); }
addEventListener('resize', () => { if (tour.classList.contains('show')) placeTour(); });

// first start: welcome → install guide (when due) → tour; after the first designs: the second tour
let firstRunOn = LS('storymaker.welcome') !== '1';   // welcome → install guide → tour: nothing else shows in between
function firstRun() {
  firstRunOn = true;
  openWelcome(() => showInstall(false, () => openTour(TOUR1, () => { LS('storymaker.tour1', '1'); firstRunOn = false; })));
}
function maybeTour2() {
  if (LS('storymaker.tour2') === '1' || LS('storymaker.tour1') !== '1' || anyOverlay()) return;
  if (!document.querySelector('#s-designs.on')) return;
  setTimeout(() => { if (!anyOverlay()) openTour(TOUR2, () => LS('storymaker.tour2', '1')); }, 700);
}

/* ---------- 2) updates: the new version installs first, then the app reloads ---------- */
const updatesOn = 'serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost');
let updateReady = false, updating = false, lastCheck = 0;
const ubar = el('div', 'ubar', '<span>نسخهٔ تازهٔ استوری‌ساز آماده است.<small>عکس فعلی باید دوباره انتخاب شود؛ اول طرح‌هایتان را ذخیره کنید.</small></span><button class="btn gold">به‌روزرسانی</button><button class="x" aria-label="بستن">×</button>');
ubar.querySelector('.btn').onclick = () => applyUpdate();
ubar.querySelector('.x').onclick = () => ubar.classList.remove('show');
$('#app').appendChild(ubar);
function updMsg(t, kind) { const m = $('#updMsg'); if (m) { m.textContent = t; m.className = 'note upmsg ' + (kind || ''); m.hidden = !t; } }
function checkUpdate(manual) {
  if (!updatesOn || updating) return Promise.resolve(false);
  lastCheck = Date.now();
  const btn = $('#updBtn'); if (manual) { btn.disabled = true; updMsg('در حال بررسی…'); }
  return fetch('/version.json', { cache: 'no-store' }).then(r => r.ok ? r.json() : Promise.reject(new Error('HTTP ' + r.status)))
    .then(v => {
      if (!v || !v.build || v.build === BUILD_ID) { if (manual) updMsg('آخرین نسخه را دارید.', 'good'); return false; }
      if (manual) updMsg('در حال دریافت نسخهٔ تازه…');
      return installNewWorker().then(() => { updateReady = true; if (manual || !S.base) applyUpdate(); else ubar.classList.add('show'); return true; });
    })
    .catch(() => { if (manual) updMsg('بررسی ممکن نشد؛ اتصال اینترنت را بررسی کنید.', 'bad'); return false; })
    .finally(() => { if (btn) btn.disabled = false; });
}
function installNewWorker() {
  return navigator.serviceWorker.getRegistration().then(reg => {
    if (!reg) return;
    return reg.update().catch(() => {}).then(() => new Promise(done => { const t0 = Date.now(); (function w() { if (!reg.installing || Date.now() - t0 > 20000) done(); else setTimeout(w, 200); })(); }));
  }).catch(() => {});
}
// a message that waits until no welcome, tour or sheet is open
function quietToast(t, tries = 0) { if ((anyOverlay() || firstRunOn) && tries < 60) setTimeout(() => quietToast(t, tries + 1), 1500); else toast(t); }
function applyUpdate() { if (updating) return; updating = true; ubar.classList.remove('show'); location.reload(); }
if (updatesOn) {
  addEventListener('load', () => navigator.serviceWorker.register('/sw.js').then(reg => {
    reg.addEventListener('updatefound', () => { const w = reg.installing;
      if (w) w.addEventListener('statechange', () => { if (w.state === 'activated' && !updating && !LS('storymaker.offlineReady')) { LS('storymaker.offlineReady', '1'); quietToast('استوری‌ساز حالا بدون اینترنت هم کار می‌کند'); } }); });
  }).catch(() => {}));
  setTimeout(() => checkUpdate(false), 3000);
  setInterval(() => { if (!document.hidden) checkUpdate(false); }, 60 * 60 * 1000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - lastCheck > 5 * 60 * 1000) checkUpdate(false); });
}

/* ---------- the «برند» tab: guide, install, version ---------- */
function updAppBox() {
  const box = $('#appBox'); if (!box) return;
  box.hidden = false;
  $('#instRow').hidden = !installKind();
  $('#verTxt').textContent = 'نسخهٔ ' + fa(APP_VER).replace(/\./g, '٫');
  $('#updBtn').hidden = !updatesOn;
}
$('#guideBtn').onclick = () => { LS('storymaker.tour2', '0'); tab('designs'); openWelcome(() => openTour(TOUR1, () => LS('storymaker.tour1', '1'))); };
$('#instBtn').onclick = () => showInstall(true);
$('#updBtn').onclick = () => checkUpdate(true);
updAppBox();

/* ---------- what the app reports (ui.js → SM_HOOK) ---------- */
window.SM_HOOK = (name, p) => {
  if (name === 'tab') { ncScreen('/' + p); if (p === 'brand') { updPushUI(); updAppBox(); } }
  else if (name === 'viewer') ncScreen('/viewer');
  else if (name === 'designs') maybeTour2();
  else if (name === 'photo' || name === 'save' || name === 'video' || name === 'series') ncEvent(name, p, name === 'save' ? p.count : undefined);
  else if (name === 'delivered') afterSave();
};
// after a real save: "active", persistent storage, and once the offer of notifications (else, when due, installing)
async function afterSave() {
  if (LS('storymaker.active') !== '1') { LS('storymaker.active', '1'); ncRetag(); }
  maybePersist();
  if (LS('storymaker.pushAsked') !== '1' && await pushState() === 'off') {
    LS('storymaker.pushAsked', '1');
    setTimeout(() => { $('#toast').classList.remove('show'); sheet('از طرح‌های تازه باخبر شوید', 'وقتی طرح یا امکان جدیدی به استوری‌ساز اضافه شد، با یک اعلان خبرتان می‌کنیم.', () => enablePush('after_save'), 'روشن کردن اعلان‌ها'); }, 1400);
    return;
  }
  setTimeout(() => { $('#toast').classList.remove('show'); showInstall(false); }, 1600);
}

/* ---------- start ---------- */
maybePersist();
setTimeout(startNC, 1200);
if (LS('storymaker.welcome') !== '1') setTimeout(firstRun, 500);
else setTimeout(() => showInstall(false), 4000);
