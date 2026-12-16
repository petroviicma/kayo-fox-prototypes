// News Main (Figma 22270:51345) and shared news building blocks
const PILLS = ['NRL', 'AFL', 'Football', 'Cricket', 'UFC', 'Basketball', 'Boxing', 'Tennis', 'NBA', 'Golf', 'Rugby', 'Motorsport', 'AFLW', 'A-League', 'Netball', 'Horse Racing', 'Surfing', 'Swimming', 'Cycling', 'Athletics', 'NFL', 'Darts'];
// Secondary navigation (Figma 22662:330395): News > Sport > Competition > Filter drill-down.
const NAV = { sport: null, comp: null, f: null };
const FB_COMPS = ['FIFA World Cup', 'Champions League', 'Serie A', 'LaLiga'];
const FILTERS = ['Latest', 'Scores', 'Standings', 'Video', 'Opinion'];
const NAV_DIV = '<svg class="pdiv" width="16" height="24" viewBox="0 0 16 24" fill="none" aria-hidden="true"><path d="M7.3335 2.99951H8.66683V20.9995H7.3335V2.99951Z" fill="#4D5457"/></svg>';
const NAV_SQ = `<button class="psq" data-pill="sport" data-v="Football" aria-label="Back to Football">${ICON.sportFootball}</button>`;
function pillNav() {
  const b = (t, act, v, cls = '') => `<button class="pill${cls}" data-pill="${act}" data-v="${v || t}">${t}</button>`;
  let row;
  if (!NAV.sport) row = PILLS.map(p => b(p, 'sport')).join('');
  else if (!NAV.comp && !NAV.f) row = `<button class="pill on x" data-pill="clear">${ICON.close}<span>${NAV.sport}</span></button>${NAV_DIV}${sportComps(NAV.sport).map(c => b(c, 'comp')).join('')}${FILTERS.map(f => b(f, 'f')).join('')}`;
  else {
    const crumb = NAV.comp || NAV.sport;
    row = navSq() + (NAV.f ? b(crumb, 'unf', '', ' grey') : b(crumb, NAV.comp ? 'uncomp' : 'unf', '', ' on')) + NAV_DIV + FILTERS.map(f => f === NAV.f ? b(f, 'unf', '', ' on') : b(f, 'f')).join('');
  }
  return `<div class="col pills" data-scope><div class="pl" data-track>${row}</div>
    <div class="fade-l"><button class="cb" aria-label="Back" data-scroll="-1" disabled>${ICON.pillChev}</button></div><div class="fade-r"><button class="cb" aria-label="More" data-scroll="1">${ICON.pillChev}</button></div></div>`;
}
const SPORT_ICON = { Football: 'football', NRL: 'rugby-league', AFL: 'aus-rules', Cricket: 'cricket', UFC: 'mma', Basketball: 'basketball', NBA: 'basketball', Boxing: 'boxing' };
const sportComps = sp => sp === 'Football' ? FB_COMPS : ((typeof SPORTS !== 'undefined' && SPORTS[sp]) ? SPORTS[sp].comps : []);
const navSq = () => NAV.sport === 'Football' ? NAV_SQ : `<button class="psq" data-pill="sport" data-v="${NAV.sport}" aria-label="Back to ${NAV.sport}"><i class="asic" style="--m:url('img/as_${SPORT_ICON[NAV.sport]}.png');width:20px;height:20px"></i></button>`;
function navTarget() { return !NAV.sport ? 'news' : ({ Scores: 'scores-football', Video: 'video', Opinion: 'opinion', Latest: 'latest' })[NAV.f] || (NAV.comp ? 'competition' : 'sport'); }
document.addEventListener('click', e => {
  const p = e.target.closest('[data-pill]'); if (!p) return;
  e.stopPropagation();
  const a = p.dataset.pill, v = p.dataset.v;
  const here = (location.hash || '#home').slice(1);
  if (a === 'sport') { if (!SPORT_ICON[v]) { toast(`${v} isn't part of this prototype yet`); return; } Object.assign(NAV, { sport: v, comp: null, f: /^scores/.test(here) ? 'Scores' : here === 'video' ? 'Video' : null }); }
  else if (a === 'clear') Object.assign(NAV, { sport: null, comp: null, f: null });
  else if (a === 'comp') Object.assign(NAV, { comp: v, f: null });
  else if (a === 'uncomp') Object.assign(NAV, { comp: null, f: null });
  else if (a === 'f') NAV.f = v;
  else if (a === 'unf') NAV.f = null;
  go(navTarget());
}, true);

// Score ticker cards: [status, time, a, aScore, b, bScore, opts]
const TICKS = [
  { g: 'AFL', cards: [{ live: 1, tm: 'Q3', a: ['BRI', '36', 'tm_lions', 1], b: ['GEE', '29', 'tm_gee', 1], go: 1 }] },
  { g: 'Football', cards: [{ st: 'Today', tm: '20:00', a: ['MUTD', '-', 'tk1_a'], b: ['CRY', '-', 'tk1_b'], pre: 1 }] },
  { g: '', cards: [{ live: 1, tm: '‘26', a: ['ARS', '1', 'tk2_a'], b: ['BHA', '0', 'tk2_b'] }] },
  { g: '', cards: [{ st: 'Qualifiers', tm: '20:00', a: ['FRA', '-', 'tk3_a'], b: ['GER', '-', 'tk3_b'], pre: 1 }, { st: '5 jun', won: 'ARS WON', a: ['ARS', '2', 'tk4_a', 1], b: ['WHA', '0', 'tk4_b', 0, 1] }] },
  { g: 'Cricket', cards: [{ live: 1, tm: 'Q3', a: ['ENG', '1', 'tk5_a'], b: ['AUS', '0', 'tk5_b'] }, { st: 'Today', tm: '20:00', a: ['TEN', '-', 'tk6_a'], b: ['WAS', '-', 'tk6_b'], pre: 1 }, { st: '08 jul', won: 'SF WON', a: ['SF', '187/5', 'tk7_a', 1], b: ['SEA', '121/9', 'tk7_b', 0, 1] }] }
];
function tickCard(c) {
  const row = ([n, s, lg, bold, lose]) => `<div class="tr"><span class="tn${lose ? ' mut' : ''}">${lg ? `<img src="img/${lg}.png" alt="">` : '<i class="nolg"></i>'}<span class="trim">${n}</span></span><span class="sv trim${c.pre || lose ? ' mut' : ''}"${bold ? ' style="font-weight:700"' : ''}>${s}</span></div>`;
  const left = c.live ? `<span class="livep trim">live</span>` : `<span class="st trim">${c.st}</span>`;
  const right = c.won ? `<span class="won trim">${c.won}</span>` : `<span class="tm trim${c.live ? ' b' : ''}">${c.tm}</span>`;
  return `<div class="tick${c.sel ? ' sel' : ''}"${c.sel || c.go ? ' data-go="match-centre"' : ''}><div class="mt">${left}${right}</div><div>${row(c.a)}${row(c.b)}</div></div>`;
}
function ticker(label, groups = TICKS) {
  return `<div class="col ticker" data-scope>
    <div class="sc" data-track><div class="dropdown"><button class="btndd" aria-label="Filter"><span class="trim">Filter</span>${ICON.filter}</button></div>${groups.map(g => `<div class="grp"><div class="gl">${g.g}</div><div class="cards">${g.cards.map(tickCard).join('')}</div></div>`).join('')}</div>
    <div class="fade-l"><button class="cb" aria-label="Previous scores" data-scroll="-1" disabled>${ICON.pillChev}</button></div><div class="fade-r"><button class="cb" aria-label="More scores" data-scroll="1">${ICON.pillChev}</button></div></div>`;
}
function lgCard(o) {
  return `<article class="lgcard" data-go="article" style="${o.style || ''}"><div class="img" ${bg(o.img)}></div><div class="tx"><div class="top6">
    ${o.cat ? `<span class="catd trim">${o.cat}</span>` : ''}<div>${o.sub ? `<div class="sub2">${o.sub}</div>` : ''}<h3 class="hl">${o.t}</h3></div><p class="dsc">${o.d}</p></div>
    ${o.meta}</div></article>`;
}
function mCard(o, rev) {
  const im = `<div class="img" ${bg(o.img)}></div>`;
  const tx = `<div class="tx"><div class="tl"><span class="cat trim">${o.cat}</span><span class="ttl clamp3">${o.t}</span></div>${o.meta}</div>`;
  return `<article class="mcard${rev ? ' rev' : ''}" data-go="article">${rev ? tx + im : im + tx}</article>`;
}
function sCard(o) {
  return `<article class="scard" data-go="article"><div class="img" ${bg(o.img)}></div><div class="tx">${o.cat ? `<span class="cat trim">${o.cat}</span>` : ''}<span class="ttl clamp3">${o.t}</span>${o.meta}</div></article>`;
}
function related(list) {
  return `<div class="rel"><h4>Related competition news</h4><div class="qs">${list.map(([n, k]) => `<button class="ql" data-go="competition"><img src="img/${k}.png" alt=""><span class="trim">${n}</span></button>`).join('')}</div></div>`;
}
function cluster(o) {
  return `<section class="cluster" style="padding-bottom:${o.bare ? 24 : 40}px">${o.bare ? '' : `<div class="col ch"><div style="display:flex;justify-content:space-between;align-items:center">
      <div class="t"><span class="lg">${o.icon}</span><h2 class="hl" style="font-size:28px;line-height:36px;letter-spacing:.28px">${o.title}</h2></div>
      <button class="more" data-go="competition">More news${ICON.rightSmall}</button></div></div>`}
    <div class="col" style="display:flex;flex-direction:column;gap:24px">
      <div class="prim">${lgCard(o.lg)}<div class="mcards">${o.m.map(m => mCard(m, true)).join('')}</div></div>
      <div class="rule"></div>
      <div class="sgrid">${o.s.map(sCard).join('')}</div>
      <div class="rule"></div>
      ${o.rel ? related(o.rel) : ''}
    </div></section>`;
}
function top10() { return `
  <div class="col">
    <div class="t10" data-scope>
      <div style="display:flex;justify-content:space-between;align-items:center;height:40px;margin-bottom:24px"><h2 class="hl" style="font-size:28px;line-height:36px;letter-spacing:.28px">Top 10 Videos</h2><button class="more" data-go="video">More news${ICON.rightSmall}</button></div>
      <div class="rl" data-track>${[['Cricket', 'Beardman gets Smith!'], ['Tennis', 'AO Wrap: Prestons first grand slam win'], ['Cricket', 'Young Aussie star makes history!'], ['Football', 'Madueke strikes late as Arsenal edge Forest'], ...Array(6).fill(['Football', 'Lachie Neale tipped for major move at end of 2026'])].map(([tg, t], i) => `
        <div class="t10i${i === 9 ? ' w' : ''}" data-go="video"><div class="n"><span>${i + 1}</span></div><div class="c">
          <div class="cv img" style="background-image:url('img/nm_t10_${Math.min(i + 1, 5)}.jpg')"><span class="pa">${ICON.daznPlay}</span><span class="du">08.15</span></div>
          <div><div class="tg">${tg}</div><div class="vt trim">${t}</div></div></div></div>`).join('')}</div>
      <div class="fade-r"><button class="cb lg" aria-label="Next videos" data-scroll="1">${ICON.pillChev}</button></div>
    </div>
    <div class="rule t" style="margin-top:12px"></div>
  </div>
`; }
const k = (d, r, x) => meta(kayoSrc(x), dateRead(d, r));

const AFL_CLUSTER = { icon: ICON.sportAfl, title: 'Aussie Rules',
    lg: { img: 'nm_c1_lg', cat: 'AFL', sub: 'New chapter at West Coast', t: 'Viney opens up on Demons exit after Eagles switch', d: 'Jack Viney admits his Melbourne exit came as a surprise as the premiership midfielder begins a new chapter at West Coast.', meta: k('16 Oct', '3m read', 'Aussie Rules') },
    m: [{ img: 'nm_c1_m1', cat: 'AFL', t: 'AFL trade deadline: Seven deals in frantic final 15 minutes', meta: k('14 Oct') }, { img: 'nm_c1_m2', cat: 'AFLW', t: 'North Melbourne leads race for delisted Tigers ruck Samson Ryan', meta: k('16 Oct') }, { img: 'nm_c1_m3', cat: 'AFL', t: 'Will Brodie retires as Port Adelaide delists two forwards', meta: k('16 Oct') }],
    s: [{ img: 'nm_c1_s1', cat: 'AFL', t: 'Finals push: Dockers edge Saints to break into top eight', meta: k('18 Oct', '2m read') }, { img: 'nm_c1_s2', cat: 'AFLW', t: 'Roos roar clear: Garner stars in 52-point win over Bombers', meta: k('18 Oct', '3m read') }, { img: 'nm_c1_s3', cat: 'AFL', t: 'One-point thriller: Giants deal Hawks a finals blow', meta: k('18 Oct', '2m read') }],
    rel: [['AFL', 'rq_afl'], ['AFLW', 'rq_aflw'], ['VFL', 'rq_vfl'], ['SANFL', 'rq_sanfl'], ['WAFL', 'rq_wafl']] };

SCREENS.news = () => { Object.assign(NAV, { sport: null, comp: null, f: null }); return `
  ${header('news')}
  ${pillNav()}
  ${ticker()}
  <div class="col sh"><div><h2 class="g">Top stories</h2><div class="sub">Wednesday, 16 July</div></div></div>
  <div class="col top">
    <div class="lgcard" data-go="article" style="width:362px;flex:none"><div class="img" ${bg('nm_top_lg')}></div><div class="tx"><div class="top6"><h3 class="hl">Inside fiery NRL meeting as clubs turn on Storm over Lomax plot: Crawls</h3><p class="dsc">Melbourne Storm have come under heavy fire from rival clubs over their pursuit of Zac Lomax.</p></div>
      <div class="meta" style="height:18px"><b class="cat trim" style="color:var(--text)">NRL</b><span class="trim">1m ago</span></div></div></div>
    <div class="mcards" style="width:315px;flex:none">
      ${mCard({ img: 'nm_top_m1', cat: 'NBA', t: '‘Actions speak louder’: Angry All-Star breaks silence on bombshell', meta: '<span class="meta trim">1m ago</span>' })}
      ${mCard({ img: 'nm_top_m2', cat: 'AFL', t: '12-club bidding war; contender set to be raided — 61 off-contract', meta: '<span class="meta trim">3 hours ago</span>' })}
      ${mCard({ img: 'nm_top_m3', cat: 'NRL', t: 'Jürgen Klopp announces decision to step down', meta: '<span class="livetag"><i></i><span class="trim">Live blog</span></span>' })}
    </div>
    <div class="latest"><h3>Latest News</h3><ul>${['Teen wildcard stuns top seed to book a dream spot in first Grand Slam quarter-final', 'Late goal seals derby win as home fans erupt', 'Aussie surfer rides giant wave to claim breakthrough title', '‘We never gave up’: Captain hails stunning comeback after a dramatic extra-time finish', 'Injury blow forces star out on eve of season opener', 'From local club to world stage: Rising sprint star earns first call-up for national squad', 'Cricket fans brace for thriller as rivals name final squads'].map(t => t.startsWith('Late goal') ? `<li data-go="article" data-art="derby">${t}</li>` : `<li data-go="article">${t}</li>`).join('')}</ul></div>
  </div>
  <div class="col rule" style="margin-top:24px;margin-bottom:20px"></div>
  <div class="col" style="padding:20px 0;display:flex;flex-direction:column;gap:24px">
    <div class="sgrid">
      ${sCard({ img: 'nm_s1', cat: 'NBA', t: 'Nuggets injury blow: Jokic faces six-week wait after knee sprain', meta: k('16 Oct', '2m read') })}
      ${sCard({ img: 'nm_s2', cat: 'AFLW', t: 'One-point thriller: Giants stun Hawks to leave finals hopes on edge', meta: k('18 Oct', '2m read') })}
      ${sCard({ img: 'nm_s3', cat: 'AFLW', t: 'Roos run riot: Riddell stars in 52-point demolition of Bombers', meta: k('18 Oct', '3m read') })}
      ${sCard({ img: 'nm_s4', cat: 'NBA', t: 'Countdown is on: NBA locks in October 20 tip-off for new season', meta: k('18 Oct', '2m read') })}
      ${sCard({ img: 'nm_s5', cat: 'Football', t: 'Derby demolition: Brighton smash Palace 5-0 as Gómez scores stunner', meta: k('Latest', '3m read') })}
      ${sCard({ img: 'nm_s6', cat: 'Football', t: 'United denied: Calvert-Lewin rescues Leeds in 1-1 draw', meta: k('Latest', '2m read') })}
    </div>
    <div class="rule t"></div>
  </div>
  <div class="col" style="padding:20px 0;display:flex;gap:24px">
    <div class="lgcard" data-go="article" style="flex:1;min-width:0"><div class="img" style="flex:none;height:204.548px;border-radius:7.029px;background-image:url('img/nm_b_lg.jpg')"></div><div class="tx"><div class="top6"><h3 class="hl">Tyson Fury as top favorite. DAZN and Queensberry Promotions confirm landmark exclusive global agreement</h3><p class="dsc">The sports streamer and the Frank Warren-led promotion will team from next year on some of the biggest fights in boxing.</p></div>
      <div class="meta" style="height:18px"><b class="cat trim" style="color:var(--text)">MMA</b><span class="trim">1m ago</span></div></div></div>
    <div class="mcards" style="flex:1;min-width:0;gap:24px">
      ${mCard({ img: 'nm_b_m1', cat: 'NBA', t: '‘Actions speak louder’: Angry All-Star breaks silence on bombshell', meta: '<span class="meta trim">1m ago</span>' })}
      ${mCard({ img: 'nm_b_m2', cat: 'AFL', t: '12-club bidding war; contender set to be raided — 61 off-contract', meta: '<span class="meta trim">3 hours ago</span>' })}
      ${mCard({ img: 'nm_b_m3', cat: 'NRL', t: 'Jürgen Klopp announces decision to step down', meta: '<span class="livetag"><i></i><span class="trim">Live blog</span></span>' })}
    </div>
    <a class="ad" style="background-image:url('img/ad_binge_p.jpg')" data-soon="1" aria-label="Advertisement: Kayo, watch live footy, not ads"></a>
  </div>
  ${cluster(AFL_CLUSTER)}
  ${cluster({ icon: ICON.sportFootball, title: 'Football',
    lg: { img: 'nm_c2_lg', cat: 'Premier League', sub: 'Madueke makes the difference', t: 'Madueke strikes late as Arsenal edge Forest', d: 'Noni Madueke struck in the 80th minute as Arsenal beat Nottingham Forest 1–0 away from home.', meta: k('18 Oct', '3m read', 'Premier League') },
    m: [{ img: 'nm_c2_m1', cat: 'Premier League', t: 'Derby demolition: Brighton hit Palace for five', meta: k('18 Oct') }, { img: 'nm_c2_m2', cat: 'Premier League', t: 'Calvert-Lewin cancels out Mbeumo in Leeds draw', meta: k('18 Oct') }, { img: 'nm_c2_m3', cat: 'Champions League', t: 'PSG vs Barcelona: European heavyweights collide', meta: k('18 Oct') }],
    s: [{ img: 'nm_c2_s1', t: 'Real Madrid beat Roma 4–3 in a seven-goal encounter', meta: k('14 Oct', '2m read') }, { img: 'nm_c2_s2', t: 'Isak seals Liverpool fightback as Reds turn the match around', meta: k('17 Oct', '3m read') }, { img: 'nm_c2_s3', t: 'Bayern vs Arsenal: Munich awaits the upcoming showdown', meta: k('18 Oct', '2m read') }],
    rel: [['Premier League', 'rq_pl'], ['Champions League', 'rq_ucl'], ['LaLiga', 'rq_laliga'], ['Bundesliga', 'rq_bundesliga'], ['Man City', 'rq_mancity'], ['Real Madrid', 'rq_realmadrid']] })}
  ${top10()}
  ${footer()}`; };
