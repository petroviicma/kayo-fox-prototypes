// Desktop journey fixes (15 Dec): match-specific Match Centre, filters, video links, non-selectable tabs,
// Show results / Home A/B / article light mode on desktop. Loaded after all screens.
(function () {
  const W = window, stage = () => document.getElementById('stage');
  const tapfx = el => { el.classList.remove('tapfx'); void el.offsetWidth; el.classList.add('tapfx'); setTimeout(() => el.classList.remove('tapfx'), 200); };
  const stop = e => { e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); };
  const scrollTop = () => { const vp = document.getElementById('vp'); if (vp) vp.scrollTop = 0; W.scrollTo(0, 0); };

  // ---------- Motorsport as a sport (for "More Motorsport videos") ----------
  SPORT_ICON.Motorsport = 'motor';
  SPORTS.Motorsport = { comps: ['Formula 1', 'MotoGP', 'Supercars'], img: ['vd_9', 'vd_10', 'vd_11', 'vd_12', 'sp_28', 'sp_29', 'sp_30', 'sp_32'],
    vid: ['vd_9', 'vd_10', 'vd_11', 'vd_12', 'sp_28'],
    h: ['Last-lap drama at the Monaco Grand Prix', 'Best overtakes from an epic MotoGP race', 'Rally highlights: Flat out on gravel', 'Inside the pits: A race against time', 'Norris takes pole with a stunning final lap', 'Verstappen: “We have to find more pace”', 'Supercars: Brown wins thriller at The Bend', 'MotoGP title race goes down to the wire', 'Ferrari confirm upgrade package for next round', 'Bagnaia crashes out from the lead', 'Five things we learned from the Grand Prix', 'Rookie impresses on Supercars debut'] };

  // ---------- D11: Match Centre opens the match that was tapped ----------
  const COL = { 'Brighton & Hove Albion': '#0057B8', Chelsea: '#034694', Liverpool: '#C8102E', 'Manchester City': '#4A90C8', 'Leicester City': '#003090', 'Aston Villa': '#670E36',
    'Newcastle United': '#3A3A3A', Everton: '#003399', Arsenal: '#C4040F', 'Manchester United': '#C21A12', Sunderland: '#C8101F', 'Coventry City': '#3C8DC5', 'Ipswich Town': '#0044A9',
    'Hull City': '#C76D00', 'Leeds United': '#1D428A', 'Boston Celtics': '#007A33', 'Los Angeles Lakers': '#552583', 'Denver Nuggets': '#0E2240', 'Miami Heat': '#98002E',
    'Golden State Wariors': '#1D428A', 'Milwaukee Bucks': '#00471B', 'Sydney Sixers': '#C20063', 'Melbourne Stars': '#00843D', 'Adelaide Strikers': '#0081B8', 'Hobart Hurricanes': '#674398',
    'Penrith Panthers': '#2B2B2B', 'Brisbane Broncos': '#760135', 'Melbourne Storm': '#632390', 'Sydney Roosters': '#002B5C', 'Parramatta Eels': '#006EB5', 'Canterbury Bulldogs': '#00539F',
    Warriors: '#1B3D6D', Bulldogs: '#00539F', 'Brisbane Lions': '#A30046', 'Geelong Cats': '#1C3C63', 'Real Madrid': '#00529F', France: '#002395', Germany: '#3A3A3A', England: '#CF081F', Australia: '#00843D' };
  const AB = { 'Real Madrid': 'RMA', 'Brisbane Lions': 'BRI', 'Geelong Cats': 'GEE' };
  const CLOCK = { Cricket: '17.3 ov', Basketball: 'Q3 08:12', 'Aussie Rules': 'Q3 18:42', 'Rugby League': '54:10', Football: '62’' };
  function fromCard(card) {
    if (!card) return null;
    const rows = [...card.querySelectorAll('.srow')].map(r => { const im = r.querySelector('.sn img'); return im && { n: r.querySelector('.sn .trim').textContent.trim(), s: r.querySelector('.ss').textContent.trim(), logo: im.getAttribute('src') }; });
    if (rows.length !== 2 || !rows[0] || !rows[1]) return null; // no logos: open the familiar Match Centre
    const meta = [...card.querySelectorAll('.smeta .ml .trim')].filter(x => !x.classList.contains('livep')).map(x => x.textContent.trim());
    const grp = card.closest('.sgrp'), sport = grp ? grp.querySelector('.sgt b').textContent.trim() : '', comp = grp ? grp.querySelector('.sgt > span.trim').textContent.trim() : meta[0];
    const st = card.querySelector('.ftpill') ? 'final' : card.querySelector('.livep') ? 'live' : 'pre';
    const team = t => { const m = /tm_([a-z]{3})\.png/.exec(t.logo); return { n: t.n, ab: AB[t.n] || (m ? m[1].toUpperCase() : t.n.replace(/[^A-Za-z]/g, '').slice(0, 3).toUpperCase()), rec: '', logo: t.logo, col: COL[t.n] || '#3D4549' }; };
    const venue = meta[meta.length - 1], when = meta.slice(1, -1).join(' ');
    const d = new Date(when), date = isNaN(d) ? (when ? [when.split(' ')[0], when.split(' ').slice(1).join(' ')] : null) : [d.toLocaleDateString('en-AU', { weekday: 'short' }), when];
    return { st, meta: [comp, venue], a: team(rows[0]), b: team(rows[1]), sa: rows[0].s, sb: rows[1].s, chip: 'Live', clock: CLOCK[sport] || 'Live', date: date && date[1] ? date : null, countdown: 5459 };
  }
  // Hero crests, records and colours from the designed set (mobile TEAMX); teams without a crest open the familiar Match Centre.
  const TX = { 'Geelong Cats': ['GEE', 'ml_gee', '15-5', '#1c3c63'], 'Brisbane Lions': ['BRI', 'ml_bri', '14-6', '#a30046'], Collingwood: ['COL', 'ml_col', '12-8', '#5b5b5b'], 'Port Adelaide': ['PTA', 'ml_port', '13-7', '#008aab'],
    'Tottenham Hotspur': ['SPU', 'ml_tot', '6-3-2', '#132257'], Arsenal: ['ARS', 'ml_ars', '8-2-1', '#ef0107'], 'Manchester City': ['MCI', 'ml_mci', '7-2-2', '#6cabdd'], 'Aston Villa': ['AVL', 'ml_avl', '5-3-3', '#670e36'],
    'Sydney Roosters': ['SYD', 'ml_roo', '14-6', '#e2231a'], Cowboys: ['NQL', 'ml_cow', '11-9', '#002b5c'], 'Miami Heat': ['MIA', 'ml_mia', '8-14', '#98002e'], 'Brooklyn Nets': ['BKN', 'ml_bkn', '7-15', '#3d4549'],
    'Real Madrid': ['RMA', 'ml_rma', '9-1-1', '#ffffff'], 'Bayern Munich': ['BAY', 'ml_bay', '10-0-1', '#ed0038'], Napoli: ['NAP', 'ml_nap', '6-3-2', '#12a0d7'], 'GWS Giants': ['GWS', 'ml_gws', '13-7', '#f15c22'], 'Sydney Swans': ['SYD', 'mb_swans', '14-6', '#e2231a'] };
  const CMETA = { 'AFL Premiership': ['AFL', 'Round 10'], 'UEFA Champions League': ['Champions League', 'League Phase'], 'English Premier League': ['Premier League', 'Round 10'], NBA: ['NBA', 'Week 12'], BBL: ['BBL', 'Match 14'], NRL: ['NRL', 'Round 18'], 'FIFA World Cup · Group A': ['FIFA World Cup', 'Group A'] };
  // Every match with crests opens its own Match Centre: the hero crest file where one exists (ml_*), else the team's crest from the score card (tm_*),
  // drawn at the same optical size. Flags and crest-less teams open the familiar Match Centre.
  const ML = { Arsenal: 'ml_ars', 'Aston Villa': 'ml_avl', 'Bayern Munich': 'ml_bay', 'Brooklyn Nets': 'ml_bkn', 'Brisbane Lions': 'ml_bri', Collingwood: 'ml_col', Cowboys: 'ml_cow', 'Gold Coast Suns': 'ml_gcs', 'Geelong Cats': 'ml_gee', 'GWS Giants': 'ml_gws', 'Manchester City': 'ml_mci', 'Miami Heat': 'ml_mia', Napoli: 'ml_nap', 'Port Adelaide': 'ml_port', 'Real Madrid': 'ml_rma', 'Tottenham Hotspur': 'ml_tot', 'Sydney Swans': 'mb_swans' };
  const REC = n => { let h = 0; for (const c of n) h = (h * 31 + c.charCodeAt(0)) >>> 0; return `${8 + h % 9}-${2 + (h >>> 4) % 8}`; };
  const LIVEC = { Cricket: ['Live', '17.3 ov'], Basketball: ['Live Q3', '08:12'], Football: ['Live 2H', '62:14'], 'Aussie Rules': ['Live Q3', '18:42'], 'Rugby League': ['Live 2H', '54:10'] };
  document.head.insertAdjacentHTML('beforeend', '<style>.sx.d .sxl[src*="/tm_"]{padding:9px;box-sizing:border-box}/* Pre-game per Figma 40001227:130088: row 149px, 100px logo wrappers, 21px gaps, 323px centre */.sx.d .sxr.pre{height:149px;gap:21px}.sx.d .sxr.pre .sxl{width:100px;height:100px;padding:6px;box-sizing:border-box}.sx.d .sxr.pre .sxl[src*="/tm_"]{padding:18px}.sx.d .sxr.pre .sxp{width:323px;flex:none}</style>');
  function fromCard2(card) {
    if (!card) return null;
    const rows = [...card.querySelectorAll('.srow')].map(r => { const im = r.querySelector('.sn img'), n = r.querySelector('.sn .trim').textContent.trim(), src = im ? im.getAttribute('src') : '';
      const logo = ML[n] ? `img/${ML[n]}.png` : /\/tm_/.test(src) ? src : ''; return { n, s: r.querySelector('.ss').textContent.trim(), logo }; });
    if (rows.length !== 2 || !rows[0].logo || !rows[1].logo) return null;
    const meta = [...card.querySelectorAll('.smeta .ml .trim')].filter(x => !x.classList.contains('livep')).map(x => x.textContent.trim());
    const grp = card.closest('.sgrp'), comp = grp ? grp.querySelector('.sgt > span.trim').textContent.trim() : meta[0], cm = CMETA[comp] || [comp, 'Round 10'];
    const st = card.querySelector('.ftpill') ? 'final' : card.querySelector('.livep') ? 'live' : 'pre';
    const team = r => { const x = TX[r.n], m = /tm_([a-z]{3})\.png/.exec(r.logo); return { n: r.n, ab: x ? x[0] : m ? m[1].toUpperCase() : r.n.replace(/[^A-Za-z]/g, '').slice(0, 3).toUpperCase(), rec: x ? x[2] : REC(r.n), logo: r.logo, col: x ? x[3] : COL[r.n] || '#3d4549' }; };
    return { st, meta: [cm[0], cm[1], meta[meta.length - 1]], a: team(rows[0]), b: team(rows[1]), sa: rows[0].s, sb: rows[1].s, chip: (LIVEC[grp ? grp.querySelector('.sgt b').textContent.trim() : ''] || ['Live Q3'])[0], clock: (LIVEC[grp ? grp.querySelector('.sgt b').textContent.trim() : ''] || [0, '18:42'])[1], date: st === 'live' ? null : ['Fri 17 Oct', st === 'pre' ? '21:00' : '19:50'], countdown: 5459 };
  }
  // Ticker cards: open the Match Centre for that match (crested teams only, else the designed match)
  const TKN = { GEE: 'Geelong Cats', BRI: 'Brisbane Lions', COL: 'Collingwood', ARS: 'Arsenal', MIA: 'Miami Heat', BKN: 'Brooklyn Nets', NAP: 'Napoli', GWS: 'GWS Giants' };
  const tickKey = tk => [...tk.querySelectorAll('.tn .trim')].map(x => x.textContent.trim()).join('-');
  function fromTick(tk) {
    const r = [...tk.querySelectorAll('.tr')].map(x => ({ ab: x.querySelector('.tn .trim').textContent.trim(), s: x.querySelector('.sv').textContent.trim() }));
    if (r.length !== 2) return null; const n = r.map(x => TKN[x.ab]);
    if (!n[0] || !n[1] || (n[0] === 'Brisbane Lions' && n[1] === 'Geelong Cats')) return null;
    let g = tk.closest('.grp'); while (g && !(g.querySelector('.gl') || {}).textContent) g = g.previousElementSibling;
    const comp = g ? g.querySelector('.gl').textContent.trim() : '';
    const st = tk.querySelector('.livep') ? 'live' : tk.querySelector('.won') ? 'final' : 'pre';
    const tx = q => { const e = tk.querySelector(q); return e ? e.textContent.trim() : ''; };
    const team = nm => { const x = TX[nm]; return { n: nm, ab: x[0], rec: x[2], logo: `img/${x[1]}.png`, col: x[3] }; };
    return { st, meta: comp ? [comp] : [], a: team(n[0]), b: team(n[1]), sa: r[0].s, sb: r[1].s, chip: 'Live', clock: tx('.tm') || 'Live', date: st === 'live' ? null : [tx('.st') || 'Today', tx('.tm') || tx('.won')], countdown: 5459 };
  }
  W.CUR_MC = null; W.CUR_TICK = null;
  const _hero = scoreHero;
  scoreHero = function (o) { return _hero(W.__mcRender && W.CUR_MC && o.size !== 'm' ? Object.assign({}, o, W.CUR_MC) : o); }; // eslint-disable-line no-global-assign
  const _mc = SCREENS['match-centre'];
  SCREENS['match-centre'] = () => { W.__mcRender = true; try { return _mc(); } finally { W.__mcRender = false; } };

  // ---------- D13: Season and Round pickers ----------
  let SEASON = '2026';
  const STAGES = ['Group Stage', 'Round of 32', 'Round of 16', 'Quarter-finals'];
  function seriesList(label) {
    if (/^Round \d+/.test(label)) return Array.from({ length: 20 }, (_, i) => [`Round ${i + 1}`, `Round ${i + 1}`]);
    if (/MD\d+/.test(label)) return Array.from({ length: 8 }, (_, i) => [`League Phase · MD${i + 1}`, `Matchday ${i + 1}`]);
    if (STAGES.includes(label)) return STAGES.map(s => [s, s]);
    return null;
  }
  function patchFilters(st) {
    const sp = st.querySelector('.ddp.season');
    if (sp) { const w = sp.closest('.fpw'), lb = w.querySelector('.fpill .trim'); if (lb) lb.textContent = SEASON; sp.querySelectorAll('.ddi').forEach(i => { i.classList.toggle('on', i.textContent.trim() === SEASON); i.setAttribute('role', 'button'); }); }
    const rp = st.querySelector('.ddp.series');
    if (rp) { const w = rp.closest('.fpw'), cur = w.querySelector('.dinput .trim').textContent.trim(), L = seriesList(cur);
      if (L) rp.querySelector('.ddb').innerHTML = L.map(([v, t]) => `<span class="ddi r${v === cur ? ' on' : ''}" role="button" data-round="${v}"><span class="trim">${t}</span></span>`).join(''); }
  }
  const shut = w => { if (!w) return; w.classList.add('shut'); w.addEventListener('mouseleave', () => w.classList.remove('shut'), { once: true }); };
  function goRound(target) {
    for (let n = 0; n < 40; n++) {
      const st = stage(), lab = st.querySelector('.dpick .dinput .trim'); if (!lab) return;
      const cur = lab.textContent.trim(); if (cur === target) break;
      const L = (seriesList(cur) || []).map(x => x[0]), ci = L.indexOf(cur), ti = L.indexOf(target); if (ci < 0 || ti < 0) break;
      const btn = st.querySelector(`.dpick [data-day="${ti > ci ? 1 : -1}"]`); if (!btn) break; btn.click();
    }
    const rp = stage().querySelector('.ddp.series'); shut(rp && rp.closest('.fpw'));
  }

  // ---------- Show results (desktop) ----------
  const applySpoil = () => document.documentElement.classList.toggle('nores', typeof MOB !== 'undefined' && MOB.getPref ? !MOB.getPref('spoil') : false);

  // ---------- Home A/B (desktop): Mon to Wed puts Today's News right under the hero ----------
  const NEWS = [['nm_top_lg', 'NRL', 'Inside fiery NRL meeting as clubs turn on Storm over Lomax plot', '1h ago'], ['nm_c2_lg', 'Premier League', 'Madueke strikes late as Arsenal edge Forest', '2h ago'],
    ['nm_s5', 'Football', 'Derby demolition: Brighton smash Palace 5-0 as Gómez scores stunner', '3h ago', 'derby'], ['nm_top_m1', 'NBA', '‘Actions speak louder’: Angry All-Star breaks silence on bombshell', '3h ago'],
    ['nm_c1_lg', 'AFL', 'Viney opens up on Demons exit after Eagles switch', '4h ago'], ['nm_s1', 'NBA', 'Nuggets injury blow: Jokic faces six-week wait after knee sprain', '5h ago'],
    ['nm_s2', 'AFLW', 'One-point thriller: Giants stun Hawks to leave finals hopes on edge', '6h ago'], ['nm_top_m2', 'AFL', '12-club bidding war; contender set to be raided', '7h ago']];
  const art = x => x[4] ? `data-go="article" data-art="${x[4]}"` : 'data-go="article"';
  function homeNews(mode) {
    if (mode === 'rail') return `<section class="rail hnr" data-scope><div class="rh"><h2>Today’s News</h2><div class="rn"><button class="more hna" data-go="news">All news${ICON.rightSmall}</button><button class="nb sm" disabled aria-label="Previous" data-scroll="-1">${ICON.chevLeftSm}</button><button class="nb sm" aria-label="Next" data-scroll="1">${ICON.chevRightSm}</button></div></div>
      <div class="track" data-track>${NEWS.map(x => `<div class="tile hnt" ${art(x)}><div class="ti" style="background-image:url('img/${x[0]}.jpg')"></div><div class="tt"><span class="t2 trim ell">${x[1]}</span><span class="t1 hnh">${x[2]}</span><span class="t2 trim ell">${x[3]}</span></div></div>`).join('')}</div></section>`;
    const [a, ...r] = NEWS;
    return `<section class="hng"><div class="col sh"><div><h2>Today’s News</h2></div><button class="more" data-go="news">All news${ICON.rightSmall}</button></div>
      <div class="col"><div class="prim cl2">${lgCard({ img: a[0], cat: a[1], t: a[2], d: 'Melbourne Storm have come under heavy fire from rival clubs over their pursuit of Zac Lomax.', meta: k(a[3], '3m read') })}
      <div class="mcards">${r.slice(0, 3).map(x => mCard({ img: x[0], cat: x[1], t: x[2], meta: `<span class="meta trim">${x[3]}</span>` })).join('')}</div></div>
      <div class="sgrid" style="margin-top:24px">${r.slice(3, 6).map(x => sCard({ img: x[0], cat: x[1], t: x[2], meta: k(x[3], '2m read') })).join('')}</div></div></section>`;
  }
  const _home = SCREENS.home;
  SCREENS.home = () => { const h = _home(), day = typeof MOB !== 'undefined' && MOB.getPref ? MOB.getPref('day') : 'game'; if (day === 'game') return h;
    const i = h.indexOf('<div class="rails"'); return i < 0 ? h : h.slice(0, i) + homeNews(day) + h.slice(i); };

  // ---------- Article light mode (desktop), shared with mobile ----------
  const SUN = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="4.2" stroke="currentColor" stroke-width="1.8"/><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
  const MOON = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const light = () => !!(typeof MOB !== 'undefined' && MOB.getPref && MOB.getPref('light'));
  const _art = SCREENS.article;
  SCREENS.article = () => _art().replace('<div class="ah">', `<div class="ah"><button class="asun" data-light aria-label="Light mode" aria-pressed="${light()}">${light() ? MOON : SUN}</button>`);

  // ---------- after every render ----------
  function after() {
    const st = stage(); if (!st) return;
    st.dataset.r = (location.hash || '#home').split('?')[0];
    st.classList.toggle('lt', st.dataset.r === '#article' && light());
    patchFilters(st);
    st.querySelectorAll('.ticker .tick').forEach(tk => { tk.dataset.go = 'match-centre'; tk.setAttribute('role', 'button'); tk.tabIndex = 0; tk.setAttribute('aria-label', `Open Match Centre: ${tickKey(tk).replace('-', ' vs ')}`);
      if (st.dataset.r === '#match-centre' && W.CUR_TICK) tk.classList.toggle('sel', tickKey(tk) === W.CUR_TICK); });
    if (W.__tickNav) { W.__tickNav = false; st.querySelectorAll('.sx, .mtabs').forEach(x => x.classList.add('mcin')); }
    st.querySelectorAll('.mtabs').forEach(b => { if (b.querySelector('.mtind')) return; b.classList.add('ind'); const i = document.createElement('i'); i.className = 'mtind still'; b.appendChild(i); moveInd(b); requestAnimationFrame(() => requestAnimationFrame(() => i.classList.remove('still'))); });
  }
  function moveInd(bar) { const i = bar.querySelector('.mtind'), on = bar.querySelector('.mtab.on'); if (!i || !on) return; i.style.width = on.offsetWidth + 'px'; i.style.transform = `translateX(${on.offsetLeft}px)`; }
  new MutationObserver(after).observe(stage() || document.body, { childList: true });

  // ---------- clicks (window capture runs before the screens' own handlers) ----------
  W.addEventListener('click', e => {
    const t = e.target; if (!t.closest) return;
    // Match Center buttons on score cards
    const tk = t.closest('#stage .ticker .tick');
    if (tk) { W.CUR_TICK = tickKey(tk); W.CUR_MC = fromTick(tk); W.__tickNav = true; tapfx(tk); return; }
    const mc = t.closest('[data-go="match-centre"]');
    if (mc) { W.CUR_TICK = null; W.CUR_MC = fromCard2(mc.closest('.scard2')); return; }
    // D3: tabs that lead nowhere: interactive, not selectable
    const pill = t.closest('[data-pill]');
    if (pill && ((pill.dataset.pill === 'f' && pill.dataset.v === 'Standings') || (pill.dataset.pill === 'sport' && !SPORT_ICON[pill.dataset.v]))) { stop(e); tapfx(pill); return; }
    // D5: related competition pills
    const ql = t.closest('.rel .ql');
    if (ql) { const n = ql.textContent.trim(), map = { AFL: 'AFL Premiership', AFLW: 'AFLW', VFL: 'VFL' };
      if (map[n]) { stop(e); Object.assign(NAV, { sport: 'AFL', comp: map[n], f: null }); go('competition'); scrollTop(); return; }
      if (n === 'SANFL' || n === 'WAFL') { stop(e); tapfx(ql); return; } }
    // D16: "More … videos"
    const vm = t.closest('.vmore');
    if (vm) { const m = /^More (.+) videos$/.exec(vm.textContent.trim()); stop(e); if (!m) { tapfx(vm); return; } const x = m[1];
      if (x === 'Football' || SPORTS[x]) Object.assign(NAV, { sport: x, comp: null, f: 'Video' });
      else if (VRAIL[x]) Object.assign(NAV, { sport: 'Football', comp: x === 'Premier League' ? null : x, f: 'Video' });
      else if (NAV.sport && SPORTS[NAV.sport] && SPORTS[NAV.sport].comps.includes(x)) Object.assign(NAV, { comp: x, f: 'Video' });
      else { tapfx(vm); return; }
      go('video'); scrollTop(); return; }
    // D17: Match Centre tabs: selectable, content unchanged
    const tab = t.closest('.mtab');
    if (tab) { stop(e); tab.parentElement.querySelectorAll('.mtab').forEach(x => { x.classList.toggle('on', x === tab); x.setAttribute('aria-selected', x === tab); }); moveInd(tab.parentElement); return; }
    // D13: season and round items
    const si = t.closest('.ddp.season .ddi');
    if (si) { stop(e); SEASON = si.textContent.trim(); patchFilters(stage()); shut(si.closest('.fpw')); return; }
    const ri = t.closest('.ddp.series .ddi[data-round]');
    if (ri) { stop(e); goRound(ri.dataset.round); return; }
    // Article light mode
    const lb = t.closest('[data-light]');
    if (lb) { stop(e); const v = !light(); MOB.setPref('light', v); stage().classList.toggle('lt', v); lb.setAttribute('aria-pressed', v); lb.innerHTML = v ? MOON : SUN; toast(v ? 'Light mode on' : 'Dark mode on'); return; }
    // M4 (mobile): Full Ladder is interactive but does nothing
    const fl = t.closest('#mapp [data-a="soon"]');
    if (fl && /Full Ladder/.test(fl.textContent)) { stop(e); tapfx(fl); return; }
    // Show results toggle in Options
    if (t.closest('#spoil')) setTimeout(() => { applySpoil(); }, 0);
  }, true);
  document.addEventListener('change', e => {
    if (e.target.id === 'screen') { W.CUR_MC = null; W.CUR_TICK = null; }
    if (e.target.id === 'day' && typeof MODE !== 'undefined' && MODE === 'd' && (location.hash || '#home') === '#home') route();
  });
  document.addEventListener('keydown', e => { const tk = e.target.closest && e.target.closest('#stage .ticker .tick'); if (tk && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); tk.click(); } });
  applySpoil(); after();
})();
