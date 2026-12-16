// Match Centre, single column (Figma XJUAhj4ulNggeSjauFIXOH 22549:524391, "NRL / Post / Summary / Desktop").
// Every Match Centre (default, score cards, every ticker card) renders this layout with that match's teams, crests,
// score and state. Widgets are interactive in place (tabs, stat tabs, rails) but nothing inside the page navigates away.
// The score hero is the UI kit component (OWR6 40001215:9546 / 40001227:130088) via scoreHero(): only info, crests and colours change.
(function () {
  const W = window;
  const hash = s => { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
  const rnd = (seed, lo, hi) => lo + hash(seed) % (hi - lo + 1);
  const num = v => { const m = /\d+/.exec(String(v)); return m ? +m[0] : null; };

  // ---------- teams on the score tickers (abbreviation -> name, crest, colour, sport) ----------
  const T = {
    BRI: ['Brisbane Lions', 'ml_bri', '#a30046', 'AFL'], GEE: ['Geelong Cats', 'ml_gee', '#1c3c63', 'AFL'], COL: ['Collingwood', 'ml_col', '#5b5b5b', 'AFL'],
    PTA: ['Port Adelaide', 'ml_port', '#008aab', 'AFL'], GWS: ['GWS Giants', 'ml_gws', '#f15c22', 'AFL'], SYD: ['Sydney Swans', 'mb_swans', '#e2231a', 'AFL'],
    GCS: ['Gold Coast Suns', 'ml_gcs', '#d93e39', 'AFL'], ADE: ['Adelaide Crows', 'rc_ade', '#002b5c', 'AFL'],
    ARS: ['Arsenal', 'ml_ars', '#ef0107', 'Football'], MCI: ['Manchester City', 'ml_mci', '#6cabdd', 'Football'], TOT: ['Tottenham Hotspur', 'ml_tot', '#132257', 'Football'],
    AVL: ['Aston Villa', 'ml_avl', '#670e36', 'Football'], RMA: ['Real Madrid', 'ml_rma', '#ffffff', 'Football'], BAY: ['Bayern Munich', 'ml_bay', '#ed0038', 'Football'],
    MUTD: ['Manchester United', 'tm_mun', '#c21a12', 'Football'], CRY: ['Crystal Palace', 'tk1_b', '#1b458f', 'Football'], BHA: ['Brighton & Hove Albion', 'tm_bha', '#0057b8', 'Football'],
    WHA: ['West Ham United', 'tk4_b', '#7a263a', 'Football'], FRA: ['France', 'tk3_a', '#002395', 'Football'], GER: ['Germany', 'tk3_b', '#3a3a3a', 'Football'],
    ENG: ['England', 'tk5_a', '#cf081f', 'Cricket'], AUS: ['Australia', 'tk5_b', '#00843d', 'Cricket'], SIX: ['Sydney Sixers', 'tm_syd', '#c20063', 'Cricket'],
    STA: ['Melbourne Stars', 'tm_mst', '#00843d', 'Cricket'], STR: ['Adelaide Strikers', 'tm_ade', '#0081b8', 'Cricket'], HUR: ['Hobart Hurricanes', 'tm_hob', '#674398', 'Cricket']
  };
  const VENUE = { GEE: 'GMHBA Stadium', BRI: 'The Gabba', COL: 'MCG', GWS: 'ENGIE Stadium', GCS: 'People First Stadium', ARS: 'Emirates Stadium', TOT: 'Tottenham Hotspur Stadium',
    RMA: 'Santiago Bernabéu', MUTD: 'Old Trafford', FRA: 'Stade de France', ENG: 'Lord’s', SIX: 'SCG', STR: 'Adelaide Oval' };
  const REC = n => { const h = hash(n); return `${8 + h % 9}-${2 + (h >>> 4) % 8}`; };

  // ---------- sports ----------
  const SP = {
    AFL: { label: 'AFL', rnd: 'Round 10', per: ['Q1', 'Q2', 'Q3', 'Q4'], top: [['Goals', 1, 6], ['Disposals', 18, 34], ['Marks', 3, 11]], score: 'Goals',
      tabs: { Scoring: [['Goals', 'g'], ['Behinds', 'b'], ['Scoring shots', 'ss'], ['Goal accuracy (%)', 'acc']], Attack: [['Inside 50s', 42, 64], ['Marks inside 50', 8, 18], ['Contested possessions', 120, 160], ['Disposals', 320, 390]],
        Defence: [['Tackles', 48, 72], ['Rebound 50s', 25, 42], ['Intercepts', 55, 80], ['Spoils', 20, 38]], Kicking: [['Kicks', 180, 230], ['Handballs', 130, 175], ['Kick efficiency (%)', 58, 74], ['Clangers', 30, 52]] },
      lad: ['P', 'Pts', '%'], ladv: [[10, 10], [28, 44], [95, 140]], ev: ['GOAL', 'Behind', 'Mark', 'GOAL'], evd: ['kicks truly from 40 metres out', 'misses to the left from a tight angle', 'takes a strong contested mark inside 50', 'snaps a goal on the run'], unit: 'Quarter' },
    NRL: { label: 'NRL', rnd: 'Round 18', per: ['H1', 'H2'], top: [['Tries', 1, 3], ['Tackles', 18, 42], ['Run Metres', 110, 210]], score: 'Tries',
      tabs: { Scoring: [['Tries', 't'], ['Conversions', 'c'], ['Penalty goals', 'pg'], ['Drop goals', 'dg'], ['Unsuccessful conversions', 'uc'], ['Penalties missed', 0, 2], ['Successful kicks (%)', 'sk']],
        Attack: [['Run metres', 1350, 1900], ['Line breaks', 2, 9], ['Offloads', 6, 16], ['Tackle busts', 20, 42]], Defence: [['Tackles', 280, 360], ['Missed tackles', 18, 40], ['Ineffective tackles', 10, 28], ['Errors', 6, 14]],
        Kicking: [['Kick metres', 420, 680], ['40/20s', 0, 2], ['Forced drop-outs', 0, 4], ['Kicks', 14, 24]] },
      lad: ['P', 'Pts', 'Diff.'], ladv: [[18, 18], [20, 36], [-40, 180]], ev: ['TRY', 'Conversion', 'Penalty goal', 'TRY'], evd: ['crashes over from close range', 'adds the extras from in front', 'slots the penalty from 30 metres', 'finishes off a long-range raid'], unit: 'Half' },
    Football: { label: 'Football', rnd: 'Round 10', per: ['1H', '2H'], top: [['Goals', 0, 2], ['Shots', 1, 6], ['Passes', 35, 90]], score: 'Goals',
      tabs: { Scoring: [['Goals', 'g'], ['Shots', 6, 18], ['Shots on target', 2, 8], ['Expected goals (xG)', 1, 3]], Attack: [['Possession (%)', 38, 62], ['Corners', 2, 9], ['Big chances', 1, 5], ['Touches in box', 14, 36]],
        Defence: [['Tackles won', 10, 22], ['Interceptions', 6, 14], ['Clearances', 12, 30], ['Saves', 1, 6]], Discipline: [['Fouls', 7, 16], ['Yellow cards', 0, 4], ['Offsides', 0, 4], ['Free kicks', 8, 16]] },
      lad: ['P', 'Pts', 'GD'], ladv: [[11, 11], [14, 27], [-4, 18]], ev: ['GOAL', 'Yellow card', 'Chance', 'GOAL'], evd: ['finds the bottom corner from the edge of the box', 'is booked for a late challenge', 'forces a fine save from the keeper', 'heads home from a corner'], unit: 'Half' },
    NBA: { label: 'NBA', rnd: 'Week 12', per: ['Q1', 'Q2', 'Q3', 'Q4'], top: [['Points', 14, 38], ['Rebounds', 5, 15], ['Assists', 3, 12]], score: 'Points',
      tabs: { Scoring: [['Points', 'p'], ['Field goals made', 34, 48], ['3-pointers made', 9, 19], ['Free throws made', 10, 24], ['Field goal (%)', 41, 56]], Rebounding: [['Total rebounds', 36, 54], ['Offensive rebounds', 6, 15], ['Defensive rebounds', 28, 40], ['Second-chance points', 8, 20]],
        Defence: [['Steals', 4, 12], ['Blocks', 2, 9], ['Points off turnovers', 10, 24], ['Fouls', 14, 24]], Playmaking: [['Assists', 20, 32], ['Turnovers', 9, 17], ['Fast break points', 6, 20], ['Points in the paint', 36, 60]] },
      lad: ['W', 'L', 'Pct'], ladv: [[30, 30], [0, 0], [0, 0]], ev: ['3-pointer', 'Dunk', 'Timeout', 'Layup'], evd: ['drains it from the corner', 'throws down a big slam in transition', 'calls a timeout to stop the run', 'finishes strong at the rim'], unit: 'Quarter' },
    Cricket: { label: 'Cricket', rnd: 'Match 14', per: null, top: [['Runs', 12, 88], ['Wickets', 1, 4], ['Strike Rate', 110, 190]], score: 'Runs',
      tabs: { Batting: [['Runs', 'r'], ['Fours', 8, 22], ['Sixes', 2, 11], ['Run rate', 6, 10]], Bowling: [['Wickets', 'w'], ['Dot balls', 30, 52], ['Maidens', 0, 2], ['Economy', 6, 10]],
        Fielding: [['Catches', 2, 7], ['Run outs', 0, 2], ['Dropped catches', 0, 3], ['Stumpings', 0, 1]], Extras: [['Wides', 2, 11], ['No balls', 0, 4], ['Byes', 0, 4], ['Leg byes', 0, 6]] },
      lad: ['P', 'Pts', 'NRR'], ladv: [[8, 8], [6, 12], [-1, 1]], ev: ['WICKET', 'SIX', 'FOUR', 'FIFTY'], evd: ['is caught at deep midwicket', 'clears the rope over long-on', 'drives through the covers', 'brings up a fifty off 31 balls'], unit: 'Over' }
  };
  const sportOf = o => {
    if (o.sport && SP[o.sport]) return o.sport;
    const c = (o.meta && o.meta[0] || ''), n = o.a.n + ' ' + o.b.n;
    if (/AFL|Aussie/i.test(c)) return 'AFL';
    if (/NRL|Origin|Rugby/i.test(c)) return 'NRL';
    if (/NBA|NBL|Basket/i.test(c)) return 'NBA';
    if (/BBL|Test|ODI|Cricket|T20/i.test(c)) return 'Cricket';
    if (/Celtics|Lakers|Nuggets|Heat|Wariors|Bucks|Nets/.test(n)) return 'NBA';
    if (/Broncos|Bulldogs|Panthers|Roosters|Storm|Eels|Cowboys/.test(n)) return 'NRL';
    if (/Sixers|Stars|Strikers|Hurricanes/.test(n)) return 'Cricket';
    return 'Football';
  };
  // Images per sport for the rails (no NBA rail images needed: NBA cards open with Football-style widgets only if they appear)
  const IMG = { NBA: ['nm_s1', 'mi_sq1', 'nm_s4', 'mi_lakers', 'mi_sq4', 'mi_play', 'mi_bulls', 'nm_s1'], AFL: ['mc_hl1', 'mc_hl2', 'mc_hl3', 'mc_hl4', 'mc_v1', 'mc_v2', 'mc_v3', 'mc_v4'], NRL: ['br_l1', 'ar_2', 'br_l2', 'vd_4', 'br_p1', 'ar_3', 'sp_14', 'br_p2'],
    Football: ['sp_10', 'vd_0', 'sp_9', 'vd_5', 'sp_7', 'vd_7', 'sp_1', 'sp_33'], Cricket: ['mi_st1', 'nm_t10_3', 'sp_13', 'vd_3', 'mi_v1', 'vd_2', 'sp_12', 'mi_v3'] };
  const RAIL2 = { AFL: ['Best marks from Round 10', 'Top tackles from the weekend', 'Goal of the round contenders', 'Best goals from the weekend', 'Round 11 preview', 'Inside the rooms', 'Coaches’ press conferences', 'Classic finals moments'],
    NRL: ['Round 18 News Wrap', 'Gold Coast to host potential decider', 'Signings Tracker: Chester extends with Cowboys', 'Round 18 Daily M rankings', 'Try of the round contenders', 'Best hits from the weekend', 'Coaches’ press conferences', 'Origin bolters to watch'],
    Football: ['Goals of the round', 'Best saves of the weekend', 'Matchday highlights', 'Title race: the run home', 'Top five assists', 'Press conference reaction', 'Tactics explained', 'Classic derby moments'],
    NBA: ['Top 10 plays of the night', 'Best dunks of the week', 'Game recap', 'Clutch shots: the final minute', 'Top assists', 'Postgame press conference', 'Rookie watch', 'Classic finishes'],
    Cricket: ['Best catches of the round', 'Biggest sixes of the season', 'Match highlights', 'Bowling masterclass', 'Top five knocks', 'Captains’ reaction', 'Inside the dressing room', 'Classic finishes'] };
  const RAILSUB = { NBA: 'Basketball', AFL: 'AFL', NRL: 'Rugby League', Football: 'Football', Cricket: 'Cricket' };

  // ---------- players (headshots supplied for Geelong and Brisbane Lions; other teams show their crest) ----------
  const ROSTER = { 'Geelong Cats': [['J', 'Cameron', 'pf_1'], ['M', 'Holmes', 'pf_2'], ['P', 'Dangerfield', 'pf_4'], ['T', 'Stewart'], ['B', 'Smith']],
    'Brisbane Lions': [['E', 'Hipwood', 'pf_3'], ['C', 'Rayner', 'pf_5'], ['W', 'Ashcroft'], ['L', 'Neale'], ['H', 'McCluggage']],
    'Brisbane Broncos': [['K', 'Staggs'], ['A', 'Reynolds'], ['P', 'Carrigan'], ['P', 'Haas'], ['R', 'Walsh']], 'Canterbury Bulldogs': [['J', 'Kiraz'], ['V', 'Kikau'], ['M', 'Burton'], ['S', 'Crichton'], ['T', 'Tracey']] };
  ROSTER.Bulldogs = ROSTER['Canterbury Bulldogs']; ROSTER.Broncos = ROSTER['Brisbane Broncos'];
  const POOL = [['J', 'Walker'], ['T', 'Mitchell'], ['L', 'Harris'], ['S', 'Cooper'], ['D', 'Bennett'], ['R', 'Clarke'], ['M', 'Hughes'], ['A', 'Turner'], ['C', 'Wright'], ['K', 'Murphy'], ['B', 'Kelly'], ['N', 'Ryan'], ['O', 'Fletcher'], ['H', 'Brooks'], ['E', 'Dawson'], ['G', 'Lawson']];
  const roster = t => ROSTER[t.n] || Array.from({ length: 5 }, (_, i) => POOL[(hash(t.n) + i * 5) % POOL.length]);
  const SHORT = { 'Port Adelaide': 'Port Adelaide', 'Tottenham Hotspur': 'Spurs', 'Manchester City': 'Man City', 'Manchester United': 'Man United', 'Real Madrid': 'Real Madrid', 'Bayern Munich': 'Bayern', 'Aston Villa': 'Villa', 'West Ham United': 'West Ham', 'Crystal Palace': 'Palace', 'Brighton & Hove Albion': 'Brighton', 'Adelaide Crows': 'Crows', 'Gold Coast Suns': 'Suns', 'Melbourne Stars': 'Stars', 'Melbourne Storm': 'Storm', 'Sydney Sixers': 'Sixers', 'Adelaide Strikers': 'Strikers', 'Hobart Hurricanes': 'Hurricanes' };
  const short = n => SHORT[n] || n.replace(/^(Brisbane|Geelong|Sydney|Canterbury|Miami|Brooklyn|North Queensland)\s/, '') || n;

  // ---------- the match being shown ----------
  const DEF = { st: 'live', meta: ['AFL', 'Round 10', 'GMHBA Stadium'], a: { n: 'Geelong Cats', ab: 'GEE', rec: '15-5', logo: 'img/ml_gee.png', col: '#1c3c63' }, b: { n: 'Brisbane Lions', ab: 'BRI', rec: '14-6', logo: 'img/ml_bri.png', col: '#a30046' }, sa: 29, sb: 36, chip: 'Live Q3', clock: '18:42' };
  function ctx() {
    const o = Object.assign({}, DEF, W.CUR_MC || {}); o.sport = W.CUR_MC ? sportOf(o) : 'AFL'; o.S = SP[o.sport];
    o.seed = o.a.n + '|' + o.b.n; return o;
  }

  // ---------- widgets ----------
  const chev = ICON.chevRightXl;
  const pbtn = t => `<button class="mx-pb" type="button"><span>${t}</span>${chev}</button>`;
  const crest = (t, cls = '') => `<img class="mx-cr${cls}" src="${t.logo}" alt="">`;

  function summary(o) {
    const S = o.S, pre = o.st === 'pre', fin = o.st === 'final';
    let cols;
    if (!S.per) { // cricket: runs, wickets, overs
      const sc = s => { const m = /(\d+)(?:\/(\d+))?/.exec(String(s)) || []; return m[1] ? [m[1], m[2] != null ? m[2] : '10'] : ['-', '-']; };
      const A = sc(o.sa), B = sc(o.sb);
      cols = [['Runs', A[0], B[0], 1], ['Wkts', A[1], B[1]], ['Overs', pre ? '-' : '20.0', pre ? '-' : (fin ? '18.4' : '17.3')]];
    } else {
      const a = num(o.sa), b = num(o.sb);
      const n = fin || pre ? S.per.length : Math.max(1, Math.min(S.per.length, (/(\d)/.exec(o.chip + o.clock) || [0, S.per.length])[1] | 0) || S.per.length);
      const split = (tot, k) => { if (tot == null || pre) return S.per.slice(0, k).map(() => '-'); const w = Array.from({ length: k }, (_, i) => 2 + rnd(o.seed + k + i + tot, 0, 6)), sw = w.reduce((x, y) => x + y, 0); const r = w.map(x => Math.floor(tot * x / sw)); r[k - 1] += tot - r.reduce((x, y) => x + y, 0); return r; };
      const pa = split(a, n), pb = split(b, n);
      cols = S.per.slice(0, n).map((p, i) => [p, pa[i], pb[i]]);
      cols.push([fin ? 'FT' : pre ? 'FT' : 'Total', pre ? '-' : a, pre ? '-' : b, 1]);
    }
    const lead = pre ? '' : (num(o.sa) > num(o.sb) ? 'a' : num(o.sb) > num(o.sa) ? 'b' : '');
    return `<div class="mx-sum"><div class="l"><div class="h"><b>Summary</b></div><div class="tms">${[o.a, o.b].map(t => `<div>${crest(t)}<b>${t.n}</b></div>`).join('')}</div></div>
      <div class="sc">${cols.map(([h, x, y, bold]) => `<div class="q${bold ? ' bd' : ''}"><div class="qh">${h}</div><div class="qv"><span>${x}</span><span>${y}</span></div></div>`).join('')}</div>${lead ? `<i class="win ${lead}"></i>` : ''}</div>`;
  }
  const rail = (title, tiles) => `<section class="rail mcr mx-rail" data-scope><div class="rh"><h2>${title}</h2><div class="rn"><button class="nb" disabled aria-label="Previous" data-scroll="-1">${ICON.chevLeftMd}</button><button class="nb" aria-label="Next" data-scroll="1">${ICON.chevRightMd}</button></div></div>
    <div class="track" data-track>${tiles.map(([t, s, k, d]) => `<div class="tile" tabindex="0"><div class="ti vcov" ${bg(k)}><span class="vpl">${ICON.daznPlay}</span><span class="vdu">${d}</span></div><div class="tt"><span class="t1 trim">${t}</span><span class="t2 trim ell">${s}</span></div></div>`).join('')}</div></section>`;
  function highlights(o) {
    const im = IMG[o.sport], R = [...roster(o.a).slice(0, 4).map(p => [p, o.a]), ...roster(o.b).slice(0, 4).map(p => [p, o.b])];
    const verb = { NBA: ['Dunk', '3-pointer'], AFL: ['Goal', 'Mark'], NRL: ['Try', 'Run'], Football: ['Goal', 'Chance'], Cricket: ['Six', 'Wicket'] }[o.sport];
    const order = [0, 4, 1, 5, 2, 6, 3, 7];
    if (o.st === 'pre') return rail('Highlights', order.map((j, i) => [[`Preview: ${o.a.n} vs ${o.b.n}`, `${short(R[j][1].n)} in focus`, `Last time: ${short(o.a.n)} v ${short(o.b.n)}`, 'Team news and injuries', `${short(R[j][1].n)} press conference`, 'Key match-ups', 'Form guide', 'Classic encounters'][i], short(R[j][1].n), im[i % im.length], `0${1 + i % 4}:${10 + i * 7}`]));
    return rail('Highlights', order.map((j, i) => [`${R[j][0][1]} ${verb[i % 2]}`, short(R[j][1].n), im[i % im.length], `00:${String(19 + (i * 7) % 30).padStart(2, '0')}`]));
  }
  function topPlayers(o) {
    const pick = [[0, 1, 2], [3, 1, 4], [2, 3, 1]], side = [['a', 'b', 'a'], ['a', 'b', 'b'], ['a', 'b', 'b']];
    const av = (p, t) => p[2] ? `<span class="av" style="background:${t.col}"><img src="img/${p[2]}.jpg" alt=""></span>` : `<span class="av c" style="background:${t.col}"><img src="${t.logo}" alt=""></span>`;
    const cols = o.S.top.map(([lab, lo, hi], c) => {
      const vals = [0, 1, 2].map(i => o.st === 'pre' ? '-' : rnd(o.seed + lab + i, lo, hi)).sort((x, y) => (y === '-' ? 0 : y) - (x === '-' ? 0 : x));
      return `<div class="pc"><div class="ph">${lab}</div><div class="pl">${[0, 1, 2].map(i => { const t = side[c][i] === 'a' ? o.a : o.b, p = roster(t)[pick[c][i] % roster(t).length];
        return `<div class="pr">${av(p, t)}<div class="pn"><div class="nm"><span>${p[0]}</span><b>${p[1]}</b></div><span class="tm">${short(t.n)}</span></div><b class="pv">${vals[i]}</b></div>`; }).join('')}</div></div>`; }).join('');
    return `<div class="mx-card mx-tp"><div class="wh"><h3>${o.st === 'pre' ? 'Season Leaders' : 'Top Players'}</h3>${pbtn('Player Stats')}</div><div class="pg">${cols}</div></div>`;
  }
  function timeline(o) {
    const S = o.S, R = { a: roster(o.a), b: roster(o.b) };
    let ev;
    if (o.st === 'pre') ev = [['Pre', 'Today', 'Teams confirmed', `Final teams are named 60 minutes before the start. ${o.a.n} and ${o.b.n} are both expected to be unchanged.`, o.a],
      ['Pre', 'Today', 'Weather', 'Fine and mild conditions are forecast at the venue.', o.b], ['Pre', 'Thu', 'Injury update', `${R.b[1][0]} ${R.b[1][1]} has been cleared to play after a fitness test.`, o.b], ['Pre', 'Wed', 'Team news', `${R.a[0][0]} ${R.a[0][1]} returns from a one-match break.`, o.a]];
    else {
      let cur = o.st === 'final' ? (S.per ? S.per[S.per.length - 1] : '20') : ((/Q\d|[12]H|H\d/.exec(o.chip + ' ' + o.clock) || [S.per ? S.per[Math.min(2, S.per.length - 1)] : '17'])[0]);
      const alt = c => c.replace(/^([12])H$/, 'H$1').replace(/^H([12])$/, '$1H');
      if (S.per && !S.per.includes(cur) && S.per.includes(alt(cur))) cur = alt(cur);
      ev = Array.from({ length: 8 }, (_, i) => { const k = (i + hash(o.seed)) % 4, side = (hash(o.seed + i) % 2) ? 'a' : 'b', t = o[side], p = R[side][i % R[side].length];
        const per = S.per ? (i < 4 ? cur : S.per[Math.max(0, S.per.indexOf(cur) - 1)] || cur) : String(Math.max(1, 19 - i * 2)) + '.' + (i % 6);
        const clock = o.sport === 'Football' ? `${Math.max(2, 88 - i * 9)}’` : o.sport === 'NBA' ? `${String(Math.max(0, 11 - i)).padStart(2, '0')}:${String((i * 23) % 60).padStart(2, '0')}` : o.sport === 'Cricket' ? 'ov' : `${String(Math.max(1, 28 - i * 3)).padStart(2, '0')}:${String((i * 17) % 60).padStart(2, '0')}`;
        return [per, clock, S.ev[k], `${p[0]} ${p[1]} ${S.evd[k]}`, t]; });
      if (o.st === 'final') ev.unshift([cur, 'FT', 'Full Time', `${num(o.sa) >= num(o.sb) ? o.a.n : o.b.n} ${num(o.sa) === num(o.sb) ? 'and ' + o.b.n + ' share the points' : 'win ' + (num(o.sa) >= num(o.sb) ? o.sa + ' to ' + o.sb : o.sb + ' to ' + o.sa)}.`, num(o.sa) >= num(o.sb) ? o.a : o.b]), ev.pop();
    }
    return `<div class="mx-card mx-tl"><div class="wh"><h3>Timeline</h3>${pbtn('Full Timeline')}</div>${ev.map(([q, t, h, d, tm]) => `<div class="ev"><div class="ct"><div class="ts"><b>${q}</b><span>${t}</span></div><span class="lg">${crest(tm)}</span><div class="tx"><b>${h}</b><span>${d}</span></div></div><i class="dv"></i></div>`).join('')}</div>`;
  }
  function h2hRows(o, tab) {
    const rows = o.S.tabs[tab], pre = o.st === 'pre';
    const DFLT = { g: o.sport === 'AFL' ? [8, 16] : [0, 3], b: [6, 14], ss: [16, 30], acc: [40, 65], t: [2, 6], c: [1, 5], pg: [0, 2], dg: [0, 1], uc: [0, 2], sk: [60, 90], p: [98, 124], r: [140, 210], w: [4, 10] };
    // scoring rows add up to the score: AFL goals x6 + behinds, NRL tries x4 + conversions x2 + penalty goals x2 + field goals
    const parts = sc => { const p = num(sc) || 0;
      if (o.sport === 'AFL') { const g = Math.floor(p / 7), b = p - 6 * g; return { g, b, ss: g + b, acc: g + b ? Math.round(g / (g + b) * 100) : 0 }; }
      const t = Math.floor(p / 6), rest = p - 4 * t, c = Math.min(t, Math.floor(rest / 2)), pg = Math.floor((rest - 2 * c) / 2), dg = rest - 2 * c - 2 * pg;
      return { g: p, p, r: p, t, c, pg, dg, uc: t - c, sk: t + pg ? Math.round((c + pg) / (t + pg) * 100) : 0 }; };
    const val = (r, side) => {
      const k = typeof r[1] === 'string' ? r[1] : null, sc = side === 'a' ? o.sa : o.sb;
      if (pre || (k && num(sc) == null)) { const [lo, hi] = k ? DFLT[k] : [r[1], r[2]]; return rnd(o.seed + tab + r[0] + side, lo, hi); } // pre-game: season averages
      if (k === 'w') { const m = /\/(\d+)/.exec(String(side === 'a' ? o.sb : o.sa)); return m ? +m[1] : 10; }
      if (k) return parts(sc)[k];
      return rnd(o.seed + tab + r[0] + side, r[1], r[2]);
    };
    const fmt = (r, v) => /\(%\)/.test(r[0]) ? `${v}.0%` : /xG/.test(r[0]) ? (v + (hash(r[0] + v) % 9) / 10).toFixed(1) : v;
    return rows.map(r => { const a = val(r, 'a'), b = val(r, 'b'), tot = a + b || 1;
      return `<div class="sr"><div class="sv"><span>${fmt(r, a)}</span><b>${r[0]}</b><span>${fmt(r, b)}</span></div><div class="bars"><i class="xa"><i style="width:${(a / tot * 100).toFixed(2)}%"></i></i><i class="xb"><i style="width:${(b / tot * 100).toFixed(2)}%"></i></i></div></div>`; }).join('');
  }
  const REG = {};
  function h2h(o) {
    const tabs = Object.keys(o.S.tabs), id = 'x' + hash(o.seed + o.st + o.sa + o.sb); REG[id] = o;
    return `<div class="mx-card mx-h2" data-mxh2="${id}"><div class="tb" role="tablist">${tabs.map((t, i) => `<button type="button" role="tab" class="t${i ? '' : ' on'}" aria-selected="${!i}" data-mxtab="${t}">${t}</button>`).join('')}</div><div class="rows" data-mxrows>${h2hRows(o, tabs[0])}</div></div>`;
  }
  function ladder(o) {
    const S = o.S, pa = rnd(o.seed + 'pa', 1, 8), pb = (pa + rnd(o.seed + 'pb', 1, 6)) % 10 + 1;
    const row = (t, p) => { const [g, pts, d] = S.ladv, played = g[0], k = (p - 1) / 9; // 1st..10th
      const v = [played, Math.round(pts[1] - (pts[1] - pts[0]) * k), Math.round(d[1] - (d[1] - d[0]) * k)];
      if (o.sport === 'NBA') { const w = Math.round(22 - 12 * k) - (hash(t.n) % 2), l = 30 - w; v[0] = w; v[1] = l; v[2] = (w / 30).toFixed(3).replace(/^0/, ''); }
      if (o.sport === 'Cricket') v[2] = ((1.1 - 1.9 * k)).toFixed(3).replace(/^(\d)/, '+$1');
      if (o.sport === 'AFL') v[2] = (140 - 45 * k + (hash(t.n) % 10) / 10).toFixed(1);
      return { p, t, v }; };
    const rows = [row(o.a, pa), row(o.b, pb === pa ? pa + 1 : pb)].sort((x, y) => x.p - y.p);
    return `<div class="mx-lad"><div class="hd"><h3>Ladder</h3>${pbtn(o.sport === 'Football' ? 'Full Table' : 'Full Ladder')}</div>
      <div class="rs"><div class="lh"><div class="ps"><span>Pos</span><span>Team</span></div><div class="dt"><span>${S.lad[0]}</span><span>${S.lad[1]}</span><span>${S.lad[2]}</span></div></div>
      ${rows.map(r => `<div class="lr"><i class="q"></i><div class="ps"><b class="n">${r.p}</b><span class="tn">${crest(r.t)}<b>${short(r.t.n)}</b></span></div><div class="dt"><span>${r.v[0]}</span><b>${r.v[1]}</b><span>${r.v[2]}</span></div></div>`).join('')}</div></div>`;
  }
  const binge = m => `<div class="mx-binge${m ? ' m' : ''}"><div class="mx-ad" ${bg('ad_binge_w')} role="img" aria-label="Stream the biggest hits on Binge"></div><div class="bar"><span>Watch now without ads on Binge</span><button type="button" class="mx-wl"><span>Watch Live</span>${ICON.arrowUpRight.replace(/#FAFAFA|#F9FAFA/gi, '#080E12')}</button></div></div>`;
  const rail2Items = o => { const im = IMG[o.sport], lab = o.sport === 'Football' ? (o.meta[0] || 'Football') : o.S.label;
    return RAIL2[o.sport].map((t, i) => [t, i % 2 ? RAILSUB[o.sport] : lab, im[(i + 3) % im.length], `${String(2 + (i * 3) % 9).padStart(2, '0')}.${String(10 + i * 7).padStart(2, '0')}`]); };
  const rail2 = o => rail(`${o.sport === 'Football' ? (o.meta[0] || 'Football') : o.S.label} Highlights`, rail2Items(o));
  // mobile Match Centre (mobile.js MATCH entries) uses the same widgets
  const MCOL = { SPU: '#132257', PEN: '#2b2b2b', NQL: '#002b5c', MIA: '#98002e', BKN: '#3d4549', NAP: '#12a0d7', SYD: '#e2231a' };
  function fromMob(M, st) {
    const sport = { AFL: 'AFL', NRL: 'NRL', NBA: 'NBA', Football: 'Football', Cricket: 'Cricket' }[M.sp] || 'Football';
    const tm = x => ({ n: x[0], ab: x[1], rec: '', logo: 'img/' + x[2], col: (T[x[1]] && T[x[1]][0] === x[0] ? T[x[1]][2] : MCOL[x[1]]) || '#3d4549' });
    const sc = st === 'live' ? M.live : st === 'ft' ? M.ft : ['-', '-'];
    const o = { sport, S: SP[sport], st: st === 'ft' ? 'final' : st, meta: [M.comp, M.rnd, M.venue], a: tm(M.a), b: tm(M.b), sa: sc[0], sb: sc[1], chip: M.live ? M.live[2] : '', clock: M.live ? M.live[3] : '' };
    o.seed = o.a.n + '|' + o.b.n; return o;
  }

  // ---------- page ----------
  // the ticker card of the match on screen is the selected one (none when the match is not on this ticker)
  const ticks = o => (W.MC_TICKS || []).map(g => Object.assign({}, g, { cards: g.cards.map(c => Object.assign({}, c, { sel: [c.a[0], c.b[0]].sort().join() === [o.a.ab, o.b.ab].sort().join() ? 1 : 0 })) }));
  const TABS = ['Summary', 'Team Stats', 'Player Stats', 'Timeline', 'Line-ups'];
  function page() {
    const o = ctx();
    const hero = (() => { W.__mcRender = true; try { return scoreHero(Object.assign({ size: 'd' }, o)); } finally { W.__mcRender = false; } })();
    return `${header('video')}
    ${ticker('AFL', ticks(o))}
    <div class="col mx-hero">${hero}</div>
    <div class="col mx-tabs"><div class="mtabs" role="tablist">${TABS.map((t, i) => `<button role="tab" aria-selected="${i === 0}" class="mtab${i === 0 ? ' on' : ''}">${t}</button>`).join('')}</div></div>
    <div class="col mcx" data-mcx>
      ${summary(o)}
      ${highlights(o)}
      ${topPlayers(o)}
      <div class="mx-stats">${timeline(o)}${h2h(o)}${ladder(o)}</div>
      ${binge()}
      ${rail2(o)}
    </div>
    ${footer()}`;
  }
  SCREENS['match-centre'] = page;
  W.MCX = { ctx, sportOf, T, IMG, fromMob, h2h, ladder, binge, rail2Items };

  // ---------- ticker cards: every card opens its own Match Centre ----------
  function fromTick(tk) {
    const r = [...tk.querySelectorAll('.tr')].map(x => { const im = x.querySelector('.tn img'); return { ab: x.querySelector('.tn .trim').textContent.trim(), s: x.querySelector('.sv').textContent.trim(), logo: im ? im.getAttribute('src') : '' }; });
    if (r.length !== 2) return null;
    const ab = r.map(x => x.ab).sort().join('-'); if (ab === 'BRI-GEE') return null; // the designed match
    let g = tk.closest('.grp'); while (g && !(g.querySelector('.gl') || {}).textContent) g = g.previousElementSibling;
    const grp = g ? g.querySelector('.gl').textContent.trim() : '';
    const team = x => { const d = T[x.ab]; const n = d ? d[0] : x.ab; return { n, ab: x.ab.slice(0, 3), rec: REC(n), logo: d ? `img/${d[1]}.png` : x.logo, col: d ? d[2] : '#3d4549', sp: d ? d[3] : '' }; };
    const a = team(r[0]), b = team(r[1]);
    const sport = a.sp || b.sp || (/Cricket/.test(grp) ? 'Cricket' : /AFL/.test(grp) ? 'AFL' : 'Football');
    const st = tk.querySelector('.livep') ? 'live' : tk.querySelector('.won') ? 'final' : 'pre';
    const tx = q => { const e = tk.querySelector(q); return e ? e.textContent.trim() : ''; };
    const comp = sport === 'AFL' ? 'AFL' : sport === 'Cricket' ? (/ENG|AUS/.test(r[0].ab + r[1].ab) ? 'Test Cricket' : 'BBL') : (/FRA|GER/.test(r[0].ab) ? 'FIFA World Cup' : /RMA|BAY/.test(r[0].ab) ? 'Champions League' : 'Premier League');
    const rd = sport === 'AFL' ? 'Round 10' : comp === 'Test Cricket' ? 'Day 2' : comp === 'BBL' ? 'Match 14' : comp === 'FIFA World Cup' ? 'Qualifiers' : comp === 'Champions League' ? 'League Phase' : 'Round 10';
    const per = tx('.tm'), chip = sport === 'Cricket' ? 'Live' : `Live ${/^Q\d|^[12]H/.test(per) ? per : sport === 'Football' ? '2H' : 'Q3'}`;
    const clock = sport === 'Cricket' ? '17.3 ov' : sport === 'Football' ? (/\d/.test(per) && !/^Q/.test(per) ? per.replace(/[‘’']/g, '') + ':00' : '62:14') : (sport === 'AFL' ? '18:42' : '54:10');
    delete a.sp; delete b.sp;
    return { sport, st, meta: [comp, rd, VENUE[r[0].ab] || VENUE[r[1].ab] || ''].filter(Boolean), a, b, sa: r[0].s, sb: r[1].s, chip, clock, date: st === 'live' ? null : [/Today|Tomorrow|\d/.test(tx('.st')) ? tx('.st') : 'Today', st === 'pre' ? (per || '20:00') : 'Full Time'], countdown: 5459 };
  }
  W.addEventListener('click', e => {
    const t = e.target; if (!t.closest) return;
    const tk = t.closest('#stage .ticker .tick');
    if (tk) { W.CUR_MC = fromTick(tk); return; } // desk.js marks it data-go="match-centre" and handles selection state
  }, true);

  // ---------- inside the Match Centre: interactive, never navigates ----------
  const tapfx = el => { el.classList.remove('tapfx'); void el.offsetWidth; el.classList.add('tapfx'); setTimeout(() => el.classList.remove('tapfx'), 220); };
  W.addEventListener('click', e => {
    const t = e.target; if (!t.closest) return;
    const box = t.closest('#stage [data-mcx], [data-mcb]'); if (!box) return;
    const tab = t.closest('[data-mxtab]');
    if (tab) { e.preventDefault(); e.stopImmediatePropagation(); const w = tab.closest('[data-mxh2]'); if (tab.classList.contains('on')) return;
      w.querySelectorAll('[data-mxtab]').forEach(x => { x.classList.toggle('on', x === tab); x.setAttribute('aria-selected', x === tab); });
      const rows = w.querySelector('[data-mxrows]'); rows.innerHTML = h2hRows(REG[w.dataset.mxh2] || ctx(), tab.dataset.mxtab); rows.classList.remove('mx-in'); void rows.offsetWidth; rows.classList.add('mx-in'); return; }
    if (t.closest('[data-scroll], [data-a="reveal"]')) return; // rail arrows scroll in place, hidden results reveal in place
    const hit = t.closest('button, .tile, .mx-ad, .mshow, .tap, a, [data-go], [data-a]');
    e.preventDefault(); e.stopImmediatePropagation();
    if (hit) tapfx(hit);
    if (hit && box.matches('[data-mcb]') && typeof MOB !== 'undefined') hit.classList.add('mxp'), setTimeout(() => hit.classList.remove('mxp'), 160);
  }, true);
  document.addEventListener('keydown', e => { const t = e.target; if (!t.closest || !t.closest('#stage [data-mcx]')) return; if ((e.key === 'Enter' || e.key === ' ') && t.matches('.tile')) { e.preventDefault(); tapfx(t); } });
})();
