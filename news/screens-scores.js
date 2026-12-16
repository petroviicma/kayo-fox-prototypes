// Score Centre (Figma 22297:49749), Scores > Football (22304:64190), filter dropdowns (22270:12613)
(function () {
  const dot = '<span class="sdot"></span>';
  // card: { meta:[..], small, right:'ft'|'pb'|'pb2', live, a:[name, score, logo], b:[...], cover, pillTxt, replay }
  function card(c) {
    const right = c.right === 'ft' ? '<span class="ftpill trim">Full Time</span>' : c.right === 'pb' || c.right === 'pb2' ? PBBTN : '';
    const meta = c.meta.map(t => `<span class="trim">${t}</span>`).join(dot) + (c.live ? '<span class="livep sm trim">Live</span>' : '');
    const row = ([n, s, lg]) => `<div class="srow"><span class="sn">${(lg => !lg ? `<i class="crest">${esc(n).split(' ').map(w => w[0]).join('').slice(0, 3)}</i>` : `<img src="img/${/^(rq_|tk)/.test(lg) ? lg : 'tm_' + lg}.png" alt="">`)(lg)}<span class="trim">${esc(n)}</span></span><span class="ss${s === '-' ? ' dash' : ''}">${s}</span></div>`;
    const cover = c.cover ? `<div class="scv" ${bg(typeof c.cover === 'string' ? c.cover : 'sc_cv_' + c.cover)}><span class="mini">${ICON.daznPlay}<span class="trim">${c.pillTxt || 'Mini'}</span></span></div>` : '';
    const btns = c.replay ? `<button class="sbtn on" data-go="match-centre"><span class="trim">Match Center</span></button><button class="sbtn" data-go="video"><span class="trim">Full Replay</span>${ICON.arrowUpRight}</button>`
      : `<button class="sbtn on" data-go="match-centre"><span class="trim">Match Center</span></button>`;
    return `<div class="scard2"><div class="smeta${c.small ? ' small' : ''}"><div class="ml">${meta}</div>${right}</div>
      <div class="sbody"><div class="steams">${row(c.a)}${row(c.b)}</div>${cover}</div><div class="sbtns">${btns}</div></div>`;
  }
  const group = (sport, comp, cards, rowGap) => `<section class="sgrp col"><div class="sgt"><b class="trim">${sport}</b><span class="sdot g"></span><span class="trim">${comp}</span></div>
    <div class="sgrid2" style="row-gap:${rowGap || 16}px">${cards.map(card).join('')}</div></section>`;
  const filterRow = (pills, date) => `<div class="col frow">
      <div class="fpills">${pills.map(p => `<div class="fpw${p.click ? ' click' : ''}"><button class="fpill">${p.icon || ''}<span class="trim">${p.t}</span>${ICON.chevDown}</button>${p.k ? PANEL[p.k]() : ''}</div>`).join('')}</div>
      <div class="dpick"><button aria-label="Previous" data-day="-1">${ICON.icoChevLeft}</button><div class="fpw r"><button class="dinput"><span class="trim">${date}</span>${ICON.calendar}</button>${/^Round|Group|League/.test(date) ? PANEL.series() : ''}</div><button aria-label="Next" data-day="1">${ICON.icoChevRight}</button></div></div>`;
  const top = (title) => `${header('scores')}${pillNav()}${ticker('Top Events')}
    <div class="col sct"><h2 class="hl g">${title}</h2></div>`;
  const ft = (meta, a, b, cover) => ({ meta, right: 'ft', a, b, cover, replay: 1 });
  const up = (meta, a, b, pb) => ({ meta, small: 1, right: pb || 'pb', a, b });
  const EPL = [
    ft(['Sport', '27 Dec 2026', 'Amex Stadium'], ['Brighton & Hove Albion', '2', 'bha'], ['Chelsea', '1', 'che'], 1),
    ft(['Sport', '27 Dec 2026', 'Anfield'], ['Liverpool', '2', 'liv'], ['Manchester City', '2', 'mci'], 2),
    up(['EPL', 'Tomorrow', '2.30PM', 'King Power Stadium'], ['Leicester City', '-', 'lei'], ['Aston Villa', '-', 'avl']),
    up(['EPL', 'Tomorrow', '2.30PM', 'St James’ Park'], ['Newcastle United', '-', 'new'], ['Everton', '-', 'eve'])
  ];
  let OFF = 0;
  const dLabel = o => o === 0 ? 'Today' : o === -1 ? 'Yesterday' : o === 1 ? 'Tomorrow' : new Date(2026, 10, 2 + o).toLocaleDateString('en-AU', { weekday: 'short', day: 'numeric', month: 'short' });
  const GEN = { Football: n => String(n % 4), Basketball: n => String(92 + n % 31), Cricket: n => `${138 + n % 57}/${n % 9 + 1}`, 'Rugby League': n => String(6 + (n % 14) * 2), 'Aussie Rules': n => String(58 + n % 47), Boxing: n => n % 2 ? 'W' : 'L', MMA: n => n % 2 ? 'W' : 'L' };
  // Same structure, different day: rotate opponents, results for past days, fixtures for future days
  const vary = (sport, cards, o, label) => o === 0 ? cards : cards.map((c, i) => {
    const b = cards[(i + Math.abs(o)) % cards.length].b, seed = (i + 3) * 17 + o * 31 + 101, venue = c.meta[c.meta.length - 1], tag = c.meta[0];
    const g = GEN[sport] || GEN.Football;
    return o < 0 ? { meta: [tag, label, venue], right: 'ft', a: [c.a[0], g(seed), c.a[2]], b: [b[0], g(seed * 7 + 3), b[2]], cover: (i + Math.abs(o)) % 5 + 1, replay: 1 }
      : { meta: [tag, label, ['2.30PM', '5.00PM', '7.30PM', '8.00PM'][(i + o) % 4], venue], small: 1, right: 'pb', a: [c.a[0], '-', c.a[2]], b: [b[0], '-', b[2]] };
  });
  const ALLG = () => [['Football', 'English Premier League', EPL],
    ['Basketball', 'NBA', [ft(['Sport', '27 Dec 2026', 'TD Garden'], ['Boston Celtics', '118', 'bos'], ['Los Angeles Lakers', '111', 'lal'], 3),
      ft(['Sport', '27 Dec 2026', 'Ball Arena'], ['Denver Nuggets', '104', 'den'], ['Miami Heat', '99', 'mia'], 4),
      { meta: ['NBA', 'Tomorrow', '2.30PM', 'Chase Center'], small: 1, right: 'pb', a: ['Golden State Wariors', '-', 'gsw'], b: ['Milwaukee Bucks', '-', 'mil'] }]],
    ['Cricket', 'BBL', [{ meta: ['BBL', 'Sydney Cricket Ground'], live: 1, a: ['Sydney Sixers', '165/7', 'syd'], b: ['Melbourne Stars', '141/6', 'mst'], cover: 5, pillTxt: 'Live' },
      { meta: ['BBL', 'Adelaide Oval'], live: 1, a: ['Adelaide Strikers', '178/5', 'ade'], b: ['Hobart Hurricanes', '152/8', 'hob'] }]],
    'ad',
    ['Rugby League', 'NRL', [up(['Sport', '2.30PM', 'ANZ Stadium'], ['Penrith Panthers', '-', 'pen'], ['Brisbane Broncos', '-', 'bri'], 'pb2'),
      up(['Sport', '2.30PM', 'ANZ Stadium'], ['Melbourne Storm', '-', 'mel'], ['Sydney Roosters', '-', 'syr'], 'pb2'),
      up(['Sport', '2.30PM', 'ANZ Stadium'], ['Parramatta Eels', '-', 'par'], ['Canterbury Bulldogs', '-', 'can'], 'pb2')], 32]];
  const AD = `<div class="col adlb"><div class="adl trim">Advertisement</div><div class="adimg" ${bg('ad_binge_w')} data-soon="1"></div></div>`;
  const render = (gs, o) => gs.map(g => g === 'ad' ? AD : group(g[0], g[1], vary(g[0], g[2], o, dLabel(o)), g[3])).join('');
  // Per-sport fixtures for Secondary nav > Scores on other sports
  const SPORT_FIX = {
    AFL: [['Aussie Rules', 'AFL Premiership', [{ meta: ['AFL', 'GMHBA Stadium'], live: 1, a: ['Brisbane Lions', '36', 'lions'], b: ['Geelong Cats', '29', 'gee'], cover: 'mc_hl1', pillTxt: 'Live' },
      up(['AFL', 'Tomorrow', '7.40PM', 'MCG'], ['Collingwood', '-', null], ['Carlton', '-', null], 'pb2'), up(['AFL', 'Tomorrow', '4.35PM', 'SCG'], ['Sydney Swans', '-', null], ['GWS Giants', '-', null], 'pb2'),
      ft(['AFL', '1 Nov 2026', 'Optus Stadium'], ['West Coast Eagles', '71', null], ['Fremantle', '88', null], 2)]]],
    NRL: [['Rugby League', 'NRL', [ft(['NRL', '1 Nov 2026', 'BlueBet Stadium'], ['Penrith Panthers', '24', 'pen'], ['Brisbane Broncos', '12', 'bri'], 1),
      up(['Sport', '2.30PM', 'AAMI Park'], ['Melbourne Storm', '-', 'mel'], ['Sydney Roosters', '-', 'syr'], 'pb2'), up(['Sport', '5.00PM', 'CommBank Stadium'], ['Parramatta Eels', '-', 'par'], ['Canterbury Bulldogs', '-', 'can'], 'pb2'),
      up(['Sport', '7.30PM', 'Go Media Stadium'], ['Warriors', '-', 'war'], ['Bulldogs', '-', 'bul'], 'pb2')]]],
    Cricket: [['Cricket', 'BBL', ALLG()[2][2].concat([up(['BBL', 'Tomorrow', '7.15PM', 'MCG'], ['Melbourne Stars', '-', 'mst'], ['Sydney Sixers', '-', 'syd'], 'pb2')])]],
    Basketball: [['Basketball', 'NBA', ALLG()[1][2]]], NBA: [['Basketball', 'NBA', ALLG()[1][2]]],
    Boxing: [['Boxing', 'Riyadh Season', [up(['Boxing', 'Sat 28 Dec', '6.00AM', 'Kingdom Arena'], ['Tyson Fury', '-', null], ['Oleksandr Usyk', '-', null], 'pb2'), up(['Boxing', 'Sat 28 Dec', '5.00AM', 'Kingdom Arena'], ['Anthony Joshua', '-', null], ['Francis Ngannou', '-', null], 'pb2'),
      ft(['Boxing', '18 Oct 2026', 'T-Mobile Arena'], ['Brandon Figueroa', 'W', null], ['Mark Magsayo', 'L', null], 3)]]],
    UFC: [['MMA', 'UFC', [up(['UFC 320', 'Sun 8 Nov', '1.00PM', 'Qudos Bank Arena'], ['Alex Volkanovski', '-', null], ['Diego Lopes', '-', null], 'pb2'), up(['UFC 320', 'Sun 8 Nov', '12.30PM', 'Qudos Bank Arena'], ['Jack Della Maddalena', '-', null], ['Belal Muhammad', '-', null], 'pb2'),
      ft(['PFL', '19 Oct 2026', 'Riyadh'], ['Renan Ferreira', 'W', null], ['Francis Ngannou', 'L', null], 4)]]]
  };
  const dateNav = (label) => `<div class="dpick"><button aria-label="Previous day" data-day="-1">${ICON.icoChevLeft}</button><div class="fpw r"><button class="dinput"><span class="trim">${label}</span>${ICON.calendar}</button></div><button aria-label="Next day" data-day="1">${ICON.icoChevRight}</button></div>`;
  SCREENS.scores = () => { Object.assign(NAV, { sport: null, comp: null, f: null }); return `${top('Score Centre')}
    ${filterRow([{ t: 'All Sports', icon: ICON.grid, k: 'sport', click: 1 }], dLabel(OFF))}
    <div style="padding-top:24px">${render(ALLG(), OFF)}</div><div style="height:48px"></div>${footer()}`; };

  const s = (m, a, b) => up(['Sport', '27 Dec 2026', '2.30PM', m], a, b, 'pb2');
  let TEAM = null;
  const EPL_ALL = () => [...EPL,
      s('Emirates Stadium', ['Arsenal', '-', 'ars'], ['Chelsea', '-', 'che']), s('Anfield', ['Liverpool', '-', 'liv'], ['Everton', '-', 'eve']),
      s('Etihad Stadium', ['Manchester City', '-', 'mci'], ['Manchester United', '-', 'mun']), s('St James’ Park', ['Newcastle United', '-', 'new'], ['Sunderland', '-', 'sun']),
      s('Villa Park', ['Aston Villa', '-', 'avl'], ['Brighton & Hove Albion', '-', 'bha']), s('CBS Arena', ['Coventry City', '-', 'cov'], ['Ipswich Town', '-', 'ips']),
      s('MKM Stadium', ['Hull City', '-', 'hul'], ['Leeds United', '-', 'lee'])];
  const groupsFor = C => C ? FIX[C] : [['English Premier League', EPL_ALL()]];
  const teamsFor = C => { const m = new Map(); groupsFor(C).forEach(([, cards]) => cards.forEach(c => [c.a, c.b].forEach(([n, , lg]) => m.set(n, lg)))); return [...m].sort((x, y) => x[0].localeCompare(y[0])); };
  SCREENS['scores-football'] = () => { if (NAV.f !== 'Scores' || !NAV.sport) Object.assign(NAV, { sport: 'Football', comp: null, f: 'Scores' });
    if (NAV.sport !== 'Football' && SPORT_FIX[NAV.sport]) return `${top('Score Centre')}
      ${filterRow([{ t: NAV.sport, k: 'sport', icon: `<i class="asic" style="--m:url('img/as_${SPORT_ICON[NAV.sport]}.png');width:16px;height:16px;opacity:1"></i>` }], dLabel(OFF))}
      <div style="padding-top:24px">${render(SPORT_FIX[NAV.sport], OFF)}</div><div style="height:48px"></div>${footer()}`;
    const C = NAV.comp; if (TEAM && !teamsFor(C).some(([n]) => n === TEAM)) TEAM = null;
    const gs = groupsFor(C).map(([comp, cards]) => { cards = vary('Football', cards, OFF, OFF < 0 ? '27 Dec 2026' : 'Tomorrow'); return [comp, TEAM ? cards.filter(c => c.a[0] === TEAM || c.b[0] === TEAM) : cards]; });
    const rl = (C === 'FIFA World Cup' ? ['Group Stage', 'Round of 32', 'Round of 16', 'Quarter-finals'] : null);
    return `${top('Score Centre')}
    ${filterRow([{ t: 'Football', k: 'sport', icon: '<img src="img/ic_football16.png" alt="" width="16" height="16">' }, { t: C || 'Premier League', k: 'comp' }, { t: '2026', k: 'season' }, { t: TEAM || 'Team', k: 'team' }], rl ? rl[Math.max(0, Math.min(3, OFF))] : C === 'Champions League' ? `League Phase · MD${Math.max(1, 3 + OFF)}` : `Round ${Math.max(1, 10 + OFF)}`)}
    <div style="padding-top:24px">${gs.map(([comp, cards]) => group('Football', comp, cards)).join('')}</div><div style="height:48px"></div>${footer()}`; };

  // ---------- fixtures per competition (Secondary nav > Scores) ----------
  const FIX = {
    'FIFA World Cup': [['FIFA World Cup · Group A', [ft(['Group A', '14 Jun 2026', 'MetLife Stadium'], ['France', '2', 'tk3_a'], ['Germany', '1', 'tk3_b'], 1),
      ft(['Group A', '14 Jun 2026', 'SoFi Stadium'], ['England', '1', 'tk5_a'], ['Australia', '1', 'tk5_b'], 2),
      up(['Group A', 'Tomorrow', '8.00PM', 'AT&T Stadium'], ['France', '-', 'tk3_a'], ['England', '-', 'tk5_a'], 'pb2'), up(['Group A', 'Tomorrow', '11.00PM', 'Levi’s Stadium'], ['Germany', '-', 'tk3_b'], ['Australia', '-', 'tk5_b'], 'pb2')]]],
    'Champions League': [['UEFA Champions League', [ft(['UCL', '22 Oct 2026', 'Santiago Bernabéu'], ['Real Madrid', '3', 'rq_realmadrid'], ['Manchester City', '2', 'mci'], 3),
      ft(['UCL', '22 Oct 2026', 'Anfield'], ['Liverpool', '1', 'liv'], ['Paris Saint-Germain', '1', null], 4),
      up(['UCL', 'Tomorrow', '8.00PM', 'Emirates Stadium'], ['Arsenal', '-', 'ars'], ['Bayern Munich', '-', null], 'pb2'), up(['UCL', 'Tomorrow', '8.00PM', 'San Siro'], ['Inter', '-', null], ['Chelsea', '-', 'che'], 'pb2')]]],
    'Serie A': [['Serie A', [ft(['Serie A', '26 Oct 2026', 'San Siro'], ['Inter', '2', null], ['AC Milan', '1', null], 1),
      ft(['Serie A', '26 Oct 2026', 'Allianz Stadium'], ['Juventus', '0', null], ['Roma', '0', null], 2),
      up(['Serie A', 'Tomorrow', '7.45PM', 'Diego Armando Maradona'], ['Napoli', '-', null], ['Lazio', '-', null], 'pb2'), up(['Serie A', 'Tomorrow', '7.45PM', 'Gewiss Stadium'], ['Atalanta', '-', null], ['Fiorentina', '-', null], 'pb2')]]],
    'LaLiga': [['LaLiga', [ft(['LaLiga', '26 Oct 2026', 'Santiago Bernabéu'], ['Real Madrid', '2', 'rq_realmadrid'], ['Barcelona', '1', null], 3),
      ft(['LaLiga', '26 Oct 2026', 'Metropolitano'], ['Atlético Madrid', '1', null], ['Sevilla', '0', null], 4),
      up(['LaLiga', 'Tomorrow', '9.00PM', 'San Mamés'], ['Athletic Club', '-', null], ['Real Sociedad', '-', null], 'pb2'), up(['LaLiga', 'Tomorrow', '9.00PM', 'Mestalla'], ['Valencia', '-', null], ['Villarreal', '-', null], 'pb2')]]],
    'Bundesliga': [['Bundesliga', [ft(['Bundesliga', '25 Oct 2026', 'Allianz Arena'], ['Bayern Munich', '3', null], ['Borussia Dortmund', '1', null], 1),
      ft(['Bundesliga', '25 Oct 2026', 'BayArena'], ['Bayer Leverkusen', '2', null], ['RB Leipzig', '2', null], 2),
      up(['Bundesliga', 'Tomorrow', '7.30PM', 'Deutsche Bank Park'], ['Eintracht Frankfurt', '-', null], ['VfB Stuttgart', '-', null], 'pb2'), up(['Bundesliga', 'Tomorrow', '7.30PM', 'Volkswagen Arena'], ['VfL Wolfsburg', '-', null], ['SC Freiburg', '-', null], 'pb2')]]]
  };
  // ---------- dropdown panels (Figma 22270:12613), open on hover ----------
  const TREND = [['AFL', 'lg_afl'], ['NRL Premiership', 'lg_nrl'], ['Formula 1', 'lg_f1'], ['NBA', 'lg_nba'], ['NFL', 'lg_nfl'], ['MLB', 'lg_mlb'], ['NHL', 'lg_nhl'], ['BBL', 'lg_bbl']];
  const ALL = [['Aussie Rules', 'sp_aussie'], ['Athletics', 'sp_athletics'], ['Baseball', 'sp_baseball'], ['Basketball', 'sp_basketball'], ['Rugby League', 'sp_rugby'], ['Cricket', 'sp_cricket'], ['Darts', 'sp_darts'], ['Diving', 'sp_diving'], ['Extreme', 'sp_extreme'], ['E-sport', 'sp_esport'], ['Equestrian', 'sp_equestrian'], ['Field Hockey', 'sp_hockey'], ['Fitness', 'sp_fitness'], ['Football', 'sp_football'], ['Golf', 'sp_golf']];
  const COMPS = [['Premier League', 'rq_pl'], ['Champions League', 'rq_ucl'], ['LaLiga', 'rq_laliga'], ['Bundesliga', 'rq_bundesliga'], ['Serie A', null], ['FIFA World Cup', null]];
  const TEAMS = [['Arsenal', 'ars'], ['Aston Villa', 'avl'], ['Brighton & Hove Albion', 'bha'], ['Chelsea', 'che'], ['Everton', 'eve'], ['Leeds United', 'lee'], ['Liverpool', 'liv'], ['Manchester City', 'mci'], ['Manchester United', 'mun'], ['Newcastle United', 'new'], ['Sunderland', 'sun']];
  const item = ([t, k], cur, sel) => `<${sel ? `button data-sel="${sel}" data-v="${esc(t)}"` : 'span'} class="ddi${t === cur ? ' on' : ''}">${k ? `<img src="img/${k}.png" alt="">` : `<i class="crest">${esc(t).split(' ').map(w => w[0]).join('').slice(0, 3)}</i>`}<span class="trim">${t}</span></${sel ? 'button' : 'span'}>`;
  const panel = (cls, title, body) => `<div class="ddp ${cls}"><div class="ddh"><span>${title}</span><button data-close aria-label="Close">${ICON.xClose}</button></div><div class="ddb">${body}</div></div>`;
  const PANEL = {
    sport: () => panel('sport', 'Select a sport', `<div class="ddt">Trending and Popular</div>${TREND.map(x => item(x, '', 'sport')).join('')}<div class="ddt">All Sports</div>${ALL.map(x => item(x, location.hash === '#scores' ? '' : 'Football', 'sport')).join('')}`),
    comp: () => panel('comp', 'Select a competition', `<div class="ddt">Popular</div>${COMPS.map(x => item(x, NAV.comp || 'Premier League', 'comp')).join('')}`),
    season: () => panel('season', 'Select a season', ['2026', '2025/26', '2024/25', '2023/24', '2022/23'].map(t => `<span class="ddi r${t === '2026' ? ' on' : ''}"><span class="trim">${t}</span></span>`).join('')),
    team: () => panel('sport', 'Select a team', `${TEAM ? `<button class="ddi" data-sel="team" data-v=""><span class="trim">All teams</span></button>` : ''}<div class="ddt">${NAV.comp || 'Premier League'} teams</div>${teamsFor(NAV.comp).map(([t, lg]) => item([t, lg ? (/^(rq_|tk)/.test(lg) ? lg : 'tm_' + lg) : null], TEAM, 'team')).join('')}`),
    series: () => panel('series', 'Select a series', Array.from({ length: 10 }, (_, i) => `<span class="ddi r${i === 9 ? ' on' : ''}"><span class="trim">Round ${i + 1}</span></span>`).join(''))
  };
  document.addEventListener('click', e => {
    const d = e.target.closest('[data-day]'); if (d) { OFF += +d.dataset.day; route(); return; }
    const cp = e.target.closest('.fpw.click > .fpill'); document.querySelectorAll('.fpw.click.open').forEach(w => { if (!cp || w !== cp.parentElement) w.classList.remove('open'); });
    if (cp) { cp.parentElement.classList.toggle('open'); return; }
  });
  window.addEventListener('hashchange', () => { OFF = 0; }, true);
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-sel]'); if (!b) return; const v = b.dataset.v;
    if (b.dataset.sel === 'comp') { Object.assign(NAV, { sport: 'Football', f: 'Scores', comp: v === 'Premier League' ? null : v }); TEAM = null; go('scores-football'); }
    if (b.dataset.sel === 'team') { TEAM = v || null; go('scores-football'); }
    if (b.dataset.sel === 'sport') { TEAM = null; const m = { Football: 'Football', 'Aussie Rules': 'AFL', AFL: 'AFL', 'Rugby League': 'NRL', 'NRL Premiership': 'NRL', Cricket: 'Cricket', BBL: 'Cricket', Basketball: 'Basketball', NBA: 'NBA' }[v]; if (m) { Object.assign(NAV, { sport: m, comp: null, f: 'Scores' }); go('scores-football'); } else { Object.assign(NAV, { sport: null, comp: null, f: null }); go('scores'); } }
  });
  document.addEventListener('click', e => { const c = e.target.closest('[data-close]'); if (c) { const w = c.closest('.fpw'); w.classList.add('shut'); w.addEventListener('mouseleave', () => w.classList.remove('shut'), { once: true }); } });
})();
