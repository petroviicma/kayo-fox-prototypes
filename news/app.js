// Prototype shell: router, resolution switcher, shared KAYO components.
if (/raw/.test(location.search)) document.documentElement.classList.add('raw');
const ROUTES = [
  { id: 'home', label: 'Home' },
  { id: 'news', label: 'News' },
  { id: 'sport', label: 'Sports page' },
  { id: 'competition', label: 'Competition' },
  { id: 'scores', label: 'Score Centre' },
  { id: 'scores-football', label: 'Score Centre / Football' },
  { id: 'article', label: 'Article' },
  { id: 'video', label: 'Videos' },
  { id: 'watch', label: 'Video player' },
  { id: 'latest', label: 'Football / Latest' },
  { id: 'opinion', label: 'Football / Opinion' },
  { id: 'match-centre', label: 'Match Centre' }
];
const SCREENS = {}; // filled by screens-*.js
const WIDTHS = [1280, 1366, 1440, 1920];
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const img = k => `img/${k}`;
const bg = k => `style="background-image:url('img/${k}.jpg')"`;

// ---------- shared components ----------
const NEWS_SECTION = { news: 'News', scores: 'Score Centre', video: 'Video' };
const QUICK = [['Test Cricket Men', 'test'], ['Formula 1', 'f1'], ['NRL', 'nrl'], ['AFL', 'afl'], ['AFLW', 'aflw'], ['NBA', 'nba']];
const ALLSPORTS = [['Australian Rules', 'aus-rules'], ['Rugby League', 'rugby-league'], ['Cricket', 'cricket'], ['Motor', 'motor'], ['American Football', 'am-football'], ['Athletics', 'athletics'], ['Baseball', 'baseball'], ['Basketball', 'basketball'], ['Boxing', 'boxing'], ['Cycling', 'cycling'], ['Darts', 'darts'], ['Extreme Sports', 'extreme'], ['Football', 'football'], ['Golf', 'golf'], ['Horse Racing', 'horse-racing'], ['Ice Hockey', 'ice-hockey'], ['Lawn Bowls', 'lawn-bowls'], ['Mixed Martial Arts', 'mma'], ['Netball', 'netball'], ['Sailing', 'sailing'], ['Surfing', 'surfing'], ['Triathlon', 'triathlon'], ['Wrestling', 'wrestling']];
function allSportsMenu() {
  return `<div class="asm"><div class="asp">
    <div class="asc q"><div class="ash">Quick links</div>${QUICK.map(([t, k]) => `<span class="asi"><img class="qlg" src="img/ql_${k}.png" alt=""><span>${t}</span></span>`).join('')}</div>
    <div class="asv"></div>
    <div class="asc"><div class="ash">All Sports</div><div class="asg">${ALLSPORTS.map(([t, k]) => `<span class="asi"><i class="asic" style="--m:url('img/as_${k}.png')"></i><span>${t}</span></span>`).join('')}</div></div>
  </div></div>`;
}
function header(active, overlay, label) {
  const l = (id, t) => `<button class="lnk${active === id ? ' on' : ''}" ${id ? `data-go="${id}"` : 'data-soon="1"'}>${t}</button>`;
  const nl = label || NEWS_SECTION[active] || 'News';
  return `<header class="hdr${overlay ? ' overlay' : ''}">
    <div class="l"><button class="logo" data-go="home" aria-label="Kayo home">${ICON.kayo}</button>
      <nav>${l('home', 'Home')}<div class="asw"><button class="lnk" aria-haspopup="true">All sports${ICON.chevDownXs}</button>${allSportsMenu()}</div>${l('', 'Live TV')}${l('', 'Schedule')}
        <span class="nw"><button class="lnk${NEWS_SECTION[active] ? ' on' : ''}" ${NEWS_SECTION[active] && active !== 'news' ? 'aria-haspopup="true"' : 'data-go="news"'}>${nl}${ICON.chevDownXs}</button>
          <div class="dd">${[['news', 'News'], ['scores', 'Score Centre'], ['video', 'Video']].map(([id, t]) => `<button data-go="${id}"${t === NEWS_SECTION[active] ? ' class="on"' : ''}><span class="trim">${t}</span></button>`).join('')}</div></span></nav></div>
    <div class="r"><button class="ib" aria-label="Search" data-soon="1">${ICON.search}</button>
      <div class="follow"><div class="st"><span class="av"><img src="img/hdr_f1.png" alt=""></span><span class="av"><img src="img/hdr_f2.png" alt=""></span><span class="av"><img src="img/hdr_f3.png" alt=""></span><span class="av">+4</span></div>${ICON.chevDownXs}</div>
      <img class="me" src="img/hdr_avatar.png" alt="Profile"></div></header>`;
}
function footer() {
  return `<footer class="ftr"><div class="row1"><div>${ICON.globe}<span><b>Home country:</b> United States</span></div><span class="vl"></span>
    <div>${ICON.location}<span><b>Current location:</b> United States </span>${ICON.chevUpXs}</div><span class="vl"></span><div><span>English</span>${ICON.chevUpXs}</div></div>
    <div class="row2">${['Help', 'Terms &amp; Conditions', 'Privacy policy and cookie notice', 'Imprint', 'DAZN group', 'News', 'Gift cards', 'Redeem', 'About us', 'DAZN™'].map(t => `<span>${t}</span>`).join('')}</div></footer>`;
}
const meta = (src, right) => `<div class="meta"><span class="s">${src}</span><span class="d">${right}</span></div>`;
const kayoSrc = extra => `${ICON.dazn}<span>Kayo</span>${extra ? `<span class="dot3"></span><b>${extra}</b>` : ''}`;
const dateRead = (d, r) => r ? `<span>${d}</span><span class="dot3"></span><span>${r}</span>` : `<span>${d}</span>`;

const PBBTN = ''; // PointsBet removed (Jenn, 23 Nov)
// ---------- shell ----------
const state = { w: 1440, fit: true, hs: false };
try { const s = JSON.parse(localStorage.getItem('kayo-proto') || '{}'); Object.assign(state, s); } catch (e) {}
const save = () => { try { localStorage.setItem('kayo-proto', JSON.stringify(state)); } catch (e) {} };

function buildBar() {
  $('#brandMark').innerHTML = ICON.kayo;
  $('#screen').innerHTML = ROUTES.filter(r => !r.hidden).map(r => `<option value="${r.id}">${r.label}</option>`).join('');
  $('#res').innerHTML = WIDTHS.map(w => `<option value="${w}">${w} px</option>`).join('');
}
function applyWidth() {
  if (MODE === 'm') { const mw = $('#mwrap'), ph = $('#phone'); const ah = mw.clientHeight - 16 - 24, aw = mw.clientWidth - 32 - 24; const z = state.fit ? Math.min(1.25, ah / 874, aw / 402) : 1; ph.style.zoom = REAL ? 1 : z; $('#zoom').textContent = `iPhone 17 Pro · 402 × 874 · ${Math.round(z * 100)}%`; $('#fit').setAttribute('aria-pressed', state.fit); return; }
  const win = $('#pwin'), fa = $('#farea'), W = state.w, H = Math.round(W * 9 / 16), SFB = 52;
  win.style.width = W + 'px'; win.style.height = (H + SFB) + 'px';
  $('#stage').style.width = W + 'px'; $('#stage').style.zoom = '';
  const cs = getComputedStyle(fa), aw = fa.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight), ah = fa.clientHeight - parseFloat(cs.paddingBottom);
  const z = state.fit ? Math.min(window.innerWidth * 0.7 / W, ah / (H + SFB)) : 1; // frame = 70% of browser width (15% side margins), capped to fit height
  win.style.zoom = z;
  fa.classList.toggle('free', !state.fit && (W > aw || H + SFB > ah));
  $('#zoom').textContent = `${W} × ${H} · ${Math.round(z * 100)}%`;
  $('#res').value = W;
  $('#fit').setAttribute('aria-pressed', state.fit);
}
const REAL = matchMedia('(max-width: 600px) and (pointer: coarse)').matches;
if (REAL) document.documentElement.classList.add('mreal');
let MODE = null;
function setMode(m) {
  if (MODE === m) return; MODE = m;
  document.documentElement.classList.toggle('mmode', m === 'm'); document.documentElement.classList.toggle('dmode', m === 'd');
  document.querySelectorAll('#mode button').forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === m));
  $('#screen').innerHTML = m === 'm' ? MOB.SCREENS.map(([v, l]) => `<option value="${v}">${l}</option>`).join('') : ROUTES.filter(r => !r.hidden).map(r => `<option value="${r.id}">${r.label}</option>`).join('');
  applyWidth();
  if (window.MOB && MOB.getPref) { { const s = $('#spoil'), on = MOB.getPref('spoil'); s.setAttribute('aria-pressed', on); } $('#day').value = MOB.getPref('day'); }
}
function route() {
  if (REAL && !(location.hash || '').startsWith('#m/')) { history.replaceState(null, '', '#m/home'); }
  if ((location.hash || '').startsWith('#m/')) { setMode('m'); MOB.route(); const v = location.hash.slice(3); $('#screen').value = [...$('#screen').options].some(o => o.value === v) ? v : $('#screen').value; return; }
  setMode('d'); state.lastD = location.hash || '#home';
  const id = (location.hash || '#home').slice(1);
  const r = ROUTES.find(x => x.id === id) ? id : 'home';
  const fn = SCREENS[r];
  $('#stage').innerHTML = fn ? fn() : `${header('news')}<div class="soon"><div><h2>${ROUTES.find(x => x.id === r).label}</h2><p>This screen is being built from the Figma frame.</p></div></div>${footer()}`;
  $('#screen').value = r;
  $('#vp').scrollTop = 0;
  document.title = 'KAYO News Prototype';
}
let toastT;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 1800); }
function go(id) { if (location.hash === '#' + id) route(); else location.hash = id; }

// Eased horizontal scroll that lands on whole tiles
function glide(el, dir) {
  const k = el.children, uniform = k.length > 2 && Math.abs(k[1].offsetWidth - k[2].offsetWidth) < 2;
  let dx = el.clientWidth * 0.8;
  if (uniform) { const step = k[2].offsetLeft - k[1].offsetLeft; dx = Math.max(1, Math.floor((el.clientWidth + step - k[1].offsetWidth + 1) / step)) * step; }
  const s = el.scrollLeft, to = Math.max(0, Math.min(el.scrollWidth - el.clientWidth, s + dir * dx)), t0 = performance.now(), dur = 650;
  const ease = t => 1 - Math.pow(1 - t, 4);
  el.style.scrollBehavior = 'auto';
  (function f(now) { const p = Math.min(1, (now - t0) / dur); el.scrollLeft = s + (to - s) * ease(p); if (p < 1) requestAnimationFrame(f); else el.style.scrollBehavior = ''; })(t0);
}
const HOT = '[data-go],[data-pill],[data-scroll],[data-sel],[data-soon],[data-close],a,button,select,input,.asw,.fpw,.ddp';
function flash() { const st = $('#stage'); st.classList.remove('hsflash'); void st.offsetWidth; st.classList.add('hsflash'); clearTimeout(flash.t); flash.t = setTimeout(() => st.classList.remove('hsflash'), 1500); }
document.addEventListener('click', e => {
  const md = e.target.closest('#mode button'); if (md) { if (md.dataset.mode === 'm') location.hash = '#m/' + (MOB.last || 'home'); else location.hash = state.lastD || '#home'; return; }
  if (e.target.closest('#fit')) { state.fit = !state.fit; save(); applyWidth(); return; }
  const scr = e.target.closest('[data-scroll]');
  if (scr) { glide(scr.closest('[data-scope]').querySelector('[data-track]'), +scr.dataset.scroll); return; }
  const g = e.target.closest('[data-go]');
  if (g) { e.preventDefault(); window.CUR_ART = g.dataset.art || (g.dataset.go === 'article' ? 'lomax' : window.CUR_ART); if (g.closest('.hdr') && typeof NAV !== 'undefined') Object.assign(NAV, { sport: null, comp: null, f: null }); go(g.dataset.go); return; }
  if (e.target.closest('[data-soon]')) { toast('Not part of this prototype flow'); return; }
  if (e.target.closest('#stage') && !e.target.closest(HOT)) flash();
});
document.addEventListener('change', e => { if (e.target.id === 'day') { MOB.setPref('day', e.target.value); return; } if (e.target.id === 'user') { MOB.setSub(e.target.value === '1'); return; } if (e.target.id === 'screen' && MODE === 'm') { location.hash = '#m/' + e.target.value; return; } if (e.target.id === 'screen') { if (typeof NAV !== 'undefined') Object.assign(NAV, { sport: null, comp: null, f: null }); go(e.target.value); } if (e.target.id === 'res') { state.w = +e.target.value; save(); applyWidth(); } });
document.addEventListener('keydown', e => {
  if (e.target.tagName === 'SELECT') return;
  const i = ROUTES.findIndex(r => '#' + r.id === (location.hash || '#home'));
  if (e.key === 'ArrowRight' && e.altKey) go(ROUTES[Math.min(i + 1, ROUTES.length - 1)].id);
  if (e.key === 'ArrowLeft' && e.altKey) go(ROUTES[Math.max(i - 1, 0)].id);
});
window.addEventListener('hashchange', route);
window.addEventListener('resize', applyWidth);
// rail arrows: enable/disable from scroll position
function railState(t) { const sc = t.closest('[data-scope]'); if (!sc) return; sc.querySelectorAll('[data-scroll]').forEach(b => { b.disabled = +b.dataset.scroll < 0 ? t.scrollLeft <= 2 : t.scrollLeft + t.clientWidth >= t.scrollWidth - 2; }); }
document.addEventListener('scroll', e => { if (e.target.matches && e.target.matches('[data-track]')) railState(e.target); }, true);
new MutationObserver(() => document.querySelectorAll('#stage [data-track]').forEach(railState)).observe(document.getElementById('stage') || document.body, { childList: true });
document.addEventListener('scroll', e => { if (e.target.id === 'vp') { const h = document.querySelector('.hdr.overlay'); if (h) h.classList.toggle('solid', e.target.scrollTop > 8); } }, true);
window.addEventListener('DOMContentLoaded', () => { buildBar(); route(); applyWidth(); });
document.addEventListener('keydown', e => { if (MODE === 'm' && e.key === 'Escape') document.querySelector('.msheet.open') && document.querySelector('.msheet.open .bk').click(); });

// ---------- Score hero (FOX SPORTS x DAZN UI kit, node 40001215:9546): desktop 958 / mobile 341, states pre / live / final ----------
function scoreHeroM(o) {
  // Mobile score hero: 1:1 with UI kit OWR6 40001227:130095 (Pre-game / Live / Final) + 40001230:10597 (with CTA)
  const fin = o.st === 'final', pre = o.st === 'pre', win = fin ? (+o.sa > +o.sb ? 'a' : 'b') : '';
  const meta = `<div class="shmm">${o.meta.map(t => `<span>${t}</span>`).join('<i></i>')}</div>`;
  const atom = t => `<div class="shma"><img src="${t.logo}" alt=""><b>${t.ab}</b>${t.rec ? `<span>${t.rec}</span>` : ''}</div>`;
  const sc = (v, s) => `<span class="shms${fin && win !== s && !o.hide ? ' lo' : ''}"><span class="rl">${v}</span><span class="mk">–</span></span>`;
  const ar = s => win === s && !o.hide ? '<i class="shmw"></i>' : '';
  let row;
  if (pre) row = `<div class="shmt a"><img class="pl" src="${o.a.logo}" alt=""></div><div class="shmp"><p>${o.a.n} <i>vs.</i><br>${o.b.n}</p><span class="cd" data-cd="${o.countdown || 5459}">Live in 01:30:59</span></div><div class="shmt b"><img class="pl" src="${o.b.logo}" alt=""></div>`;
  else row = `<div class="shmg a"><div class="shmt">${atom(o.a)}</div>${sc(o.sa, 'a')}${ar('a')}</div>${fin ? '<div class="shmf">Final</div>' : `<div class="shmc"><span class="shmk">${o.chip || 'Live'}</span><span class="clk">${o.clock || '00:00'}</span></div>`}<div class="shmg b">${ar('b')}${sc(o.sb, 'b')}<div class="shmt">${atom(o.b)}</div></div>`;
  const cta = o.cta ? `<button class="shmcta tap" ${o.cta.attrs || ''}><i>${typeof ICON !== 'undefined' ? ICON.daznPlay : ''}</i>${o.cta.label}</button>` : '';
  const rv = o.hide ? `<button class="shmrv tap" data-a="reveal" aria-label="Reveal score"><svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 2l12 12M6.6 3.4A6.9 6.9 0 0 1 8 3.25c3.4 0 5.7 2.9 6.4 4.75-.3.8-.9 1.8-1.7 2.7M4.2 4.6C2.9 5.5 2 6.8 1.6 8c.7 1.85 3 4.75 6.4 4.75 1 0 1.9-.25 2.7-.65M6.6 6.6a2 2 0 0 0 2.8 2.8" stroke="#f9fafa" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button>` : '';
  return `<div class="shm s-${o.st}${o.cta ? ' cta' : ''}${o.hide ? ' hide' : ''}" style="--ca:${o.a.col};--cb:${o.b.col}">${rv}${meta}<div class="shmr">${row}</div>${cta}</div>`;
}
function scoreHero(o) {
  if (o.size === 'm') return scoreHeroM(o);
  const m = o.size === 'm', fin = o.st === 'final', pre = o.st === 'pre';
  const dot = '<i class="sxd"></i>';
  const meta = `<div class="sxm${fin ? ' f' : ''}">${o.meta.map(t => `<span>${t}</span>`).join(dot)}${(pre || fin) && o.date && !m ? `${dot}<span class="dt">${o.date[0]}, <b>${o.date[1]}</b></span>` : ''}</div>`;
  const logo = t => `<img class="sxl" src="${t.logo}" alt="">`;
  const name = (t, side) => m ? `<div class="sxa">${logo(t)}<b>${t.ab}</b></div>` : `<div class="sxa ${side}"><div class="nm"><b>${t.n}</b><span>${t.rec}</span></div>${logo(t)}</div>`;
  const win = fin ? (+o.sa > +o.sb ? 'a' : 'b') : '';
  const sc = (v, w) => `<span class="sxs${fin && !w ? ' lo' : ''}">${v}</span>`;
  const bg = `style="--ca:${o.a.col};--cb:${o.b.col}"`;
  let mid;
  if (pre) mid = `<div class="sxr pre">${logo(o.a)}<div class="sxp"><h3>${o.a.n} <i>vs.</i><br>${o.b.n}</h3><span class="cd" data-cd="${o.countdown || 5459}">Live in 01:30:59</span></div>${logo(o.b)}</div>`;
  else {
    const status = fin ? `<div class="sxc fin">${win === 'a' ? '<i class="ar l"></i>' : ''}<b>Final</b>${win === 'b' ? '<i class="ar"></i>' : ''}</div>` : `<div class="sxc"><span class="chip">${o.chip || 'Live'}</span><span>${o.clock || '00:00'}</span></div>`;
    const st2 = fin ? `<div class="sxc fin"><b>Final</b></div>` : status, ar = s => win === s ? '<i class="sxw"></i>' : '';
    mid = m ? `<div class="sxr"><div class="sxg a">${name(o.a)}${sc(o.sa, win === 'a')}${ar('a')}</div>${st2}<div class="sxg b">${ar('b')}${sc(o.sb, win === 'b')}${name(o.b)}</div></div>`
      : `<div class="sxr"><div class="sxt r">${name(o.a, 'r')}${sc(o.sa, win === 'a')}</div>${status}<div class="sxt">${sc(o.sb, win === 'b')}${name(o.b, 'l')}</div></div>`;
  }
  const cta = o.cta ? `<button class="sxcta tap" ${o.cta.attrs || ''}><i>${typeof ICON !== 'undefined' ? ICON.daznPlay : ''}</i>${o.cta.label}</button>` : '';
  return `<div class="sx ${m ? 'm' : 'd'} ${o.st}${o.cta ? ' hascta' : ''}" ${bg}>${meta}${mid}${cta}</div>`;
}
// live countdown for pre-game heroes
setInterval(() => document.querySelectorAll('[data-cd]').forEach(e => { let s = +e.dataset.cd - 1; if (s < 0) s = 0; e.dataset.cd = s; e.textContent = `Live in ${String(Math.floor(s / 3600)).padStart(2, '0')}:${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; }), 1000);

document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('#spoil'); if (b) MOB.setPref('spoil', b.getAttribute('aria-pressed') !== 'true'); });

// Safari window chrome: back / forward / reload / address (history entries remember filter state)
(() => {
  const back = document.getElementById('sfBack'), fwd = document.getElementById('sfFwd'), url = document.getElementById('sfUrl'), rel = document.getElementById('sfRel');
  if (!back) return;
  let pos = 0, max = 0;
  const slug = s => String(s).toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const path = () => {
    const id = (location.hash || '#home').slice(1).split('?')[0], N = typeof NAV !== 'undefined' ? NAV : {};
    if (id.startsWith('m/')) return id.slice(2);
    const sp = slug(N.sport || 'football'), cp = N.comp ? '/' + slug(N.comp) : '';
    const P = { home: '', news: 'news', sport: `news/${sp}`, competition: `news/${sp}${cp}`, scores: 'scores', 'scores-football': `scores/${sp}${cp}`, article: 'news/article', video: N.f === 'Video' && N.sport ? `video/${sp}${cp}` : 'video', latest: `news/${sp}${cp}/latest`, opinion: `news/${sp}${cp}/opinion`, 'match-centre': 'match-centre' };
    return id in P ? P[id] : id;
  };
  const snap = () => ({ i: pos, nav: typeof NAV !== 'undefined' ? Object.assign({}, NAV) : null, art: window.CUR_ART || null, mc: window.CUR_MC || null });
  const sync = () => { back.disabled = pos <= 0; fwd.disabled = pos >= max; const p = path(); url.textContent = 'kayosports.com.au' + (p ? '/' + p : ''); };
  window.addEventListener('popstate', e => { const s = e.state; if (!s || s.i == null) return; if (s.nav && typeof NAV !== 'undefined') Object.assign(NAV, s.nav); window.CUR_ART = s.art || undefined; window.CUR_MC = s.mc || null; });
  window.addEventListener('hashchange', () => { const s = history.state; if (s && s.i != null) pos = s.i; else { pos++; max = pos; } history.replaceState(snap(), ''); sync(); });
  window.addEventListener('DOMContentLoaded', () => {
    const s = history.state; pos = s && s.i != null ? s.i : 0; max = pos;
    history.replaceState(snap(), ''); sync();
    new MutationObserver(() => { const s = history.state; if (s && s.i != null) { pos = s.i; history.replaceState(snap(), ''); } sync(); }).observe(document.getElementById('stage'), { childList: true });
  });
  back.addEventListener('click', () => { if (pos > 0) history.back(); });
  fwd.addEventListener('click', () => { if (pos < max) history.forward(); });
  rel.addEventListener('click', () => { route(); });
})();

// Settings side panel
(() => { const btn = document.getElementById('psetBtn'), pan = document.getElementById('pside'), x = document.getElementById('psideX');
  const set = o => { pan.classList.toggle('open', o); pan.setAttribute('aria-hidden', !o); btn.setAttribute('aria-expanded', o); try { localStorage.setItem('kn_pside', o ? '1' : '0'); } catch (e) {} };
  btn.addEventListener('click', e => { e.stopPropagation(); set(!pan.classList.contains('open')); });
  x.addEventListener('click', () => set(false));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && pan.classList.contains('open')) set(false); });
  document.addEventListener('pointerdown', e => { if (pan.classList.contains('open') && !pan.contains(e.target) && !btn.contains(e.target)) set(false); });
})();
