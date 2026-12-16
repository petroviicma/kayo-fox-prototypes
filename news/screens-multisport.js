// Other sports in the Secondary navigation (same drill-down logic as Football) + the "Late goal" article
const SPORTS = {
  AFL: { comps: ['AFL Premiership', 'AFLW', 'VFL'], img: ['mc_hl2', 'nm_c1_lg', 'nm_c1_m1', 'nm_c1_m3', 'nm_c1_s1', 'nm_s3', 'nm_s2', 'mi_prev', 'mi_pf4', 'nm_c1_m2', 'mc_v1', 'mc_hl3'],
    vid: ['mc_v1', 'mc_v2', 'mc_v3', 'mc_v4', 'mc_hl2'],
    h: ['Cats hold off Lions in Super Saturday thriller at GMHBA', 'Viney opens up on Demons exit after Eagles switch', 'AFL trade deadline: Seven deals in frantic final 15 minutes', 'Will Brodie retires as Port Adelaide delists two forwards', 'Finals push: Dockers edge Saints to break into top eight', 'Roos run riot: Riddell stars in 52-point demolition of Bombers', 'One-point thriller: Giants stun Hawks to leave finals hopes on edge', 'Lachie Neale steps down as Brisbane co-captain', 'Dangerfield: "This group is ready for another flag tilt"', 'North Melbourne leads race for delisted Tigers ruck', 'Rayner signs long-term extension with the Lions', 'Cameron kicks five as Geelong go top of the ladder'] },
  NRL: { comps: ['NRL Premiership', 'State of Origin', 'NRLW'], img: ['nm_top_lg', 'br_l2', 'ar_2', 'ar_3', 'sp_14', 'br_show1', 'ar_0', 'br_p2', 'br_l1', 'br_bite1', 'sc_cv_5', 'br_p3'],
    vid: ['br_l1', 'ar_2', 'br_l2', 'vd_4', 'br_p1'],
    h: ['Inside fiery NRL meeting as clubs turn on Storm over Lomax plot', 'Panthers dominate Broncos to stay perfect at home', 'Raiders youngster seals win with late field goal', 'Eels confirm stance on Lomax release', 'Souths star cleared to play after judiciary scare', 'State of Origin: Blues name bolter for Game I', 'NRL CEO\'s clash with clubs over rules change', 'Storm move to lock in key forward until 2029', 'Five things we learned from Round 18', 'Bulldogs rookie earns rave reviews after debut', 'Warriors coach backs halfback after tough night', 'NRLW: Knights march on with dominant win'] },
  Cricket: { comps: ['Test Cricket', 'BBL', 'ODI'], img: ['mi_st1', 'mi_v3', 'sp_13', 'vd_2', 'vd_3', 'mi_sc2', 'mi_st1', 'mi_v1', 'sp_12', 'nm_t10_1', 'vd_3', 'nm_t10_3'],
    vid: ['mi_st1', 'nm_t10_3', 'sp_13', 'vd_3', 'mi_v1'],
    h: ['Beardman gets Smith as England fight back on day two', 'Young Aussie star makes history at Under-19 World Cup', 'Thunder skipper leads from the front in BBL opener', 'Cummins confirms fitness for Boxing Day Test', 'Sixers chase down 190 in last-over thriller', 'Selectors name uncapped quick for ODI series', 'Head smashes century as Australia take control', 'Stars and Heat set for top-of-the-table clash', 'England coach backs top order despite collapse', 'Five takeaways from the first Test', 'Sydney Sixers sign overseas star for finals', 'Spinner ruled out of tour with finger injury'] },
  Basketball: { comps: ['NBA', 'NBL', 'WNBA'], img: ['nm_s1', 'nm_s4', 'mi_lakers', 'mi_nbl', 'nm_s1', 'mi_sq1', 'mi_sq4', 'mi_play', 'mi_bulls', 'mi_nbl', 'mi_sq4', 'mi_lakers'],
    vid: ['nm_s1', 'mi_sq1', 'nm_s4', 'mi_sq4', 'mi_lakers'],
    h: ['Nuggets injury blow: Jokic faces six-week wait after knee sprain', 'Countdown is on: NBA locks in October 20 tip-off for new season', 'Celtics outlast Lakers in TD Garden classic', 'NBL: Kings hold off 36ers in overtime', 'Heat edge Nuggets as Butler takes over late', 'Warriors confirm Curry return date', 'WNBA: Aces secure top seed for playoffs', 'Five rookies to watch this season', 'Bucks complete trade for veteran guard', 'Breakers sign NBA veteran for NBL season', 'Power rankings: Thunder still the team to beat', 'Lakers star fined after post-game comments'] },
  NBA: { comps: ['Eastern Conference', 'Western Conference', 'NBA Cup'], img: ['mi_sq1', 'mi_lakers', 'nm_s1', 'nm_s4', 'nm_s1', 'mi_sq4', 'mi_play', 'mi_bulls', 'mi_sq4', 'mi_sq1', 'mi_lakers', 'mi_play'],
    vid: ['mi_sq1', 'nm_s1', 'mi_lakers', 'nm_s4', 'mi_sq4'],
    h: ['‘Actions speak louder’: Angry All-Star breaks silence on bombshell', 'Celtics outlast Lakers in TD Garden classic', 'Nuggets injury blow: Jokic faces six-week wait after knee sprain', 'Countdown is on: NBA locks in October 20 tip-off for new season', 'Heat edge Nuggets as Butler takes over late', 'NBA Cup: Group stage draw revealed', 'Thunder extend winning streak to nine', 'Bucks complete trade for veteran guard', 'Power rankings: Thunder still the team to beat', 'Five rookies to watch this season', 'Knicks star out for a month with hamstring', 'Lakers star fined after post-game comments'] },
  Boxing: { comps: ['Heavyweight', 'Riyadh Season', 'PBC'], img: ['nm_b_lg', 'vd_13', 'vd_14', 'vd_15', 'vd_16', 'sp_36', 'sp_35', 'vd_13'],
    vid: ['vd_13', 'vd_14', 'vd_15', 'vd_16', 'nm_b_lg'],
    h: ['Tyson Fury as top favorite: DAZN and Queensberry confirm landmark deal', 'Anthony Joshua vs. Francis Ngannou: Trainer sends warning', 'Final-round drama: A fight to remember', 'Figueroa and Kameda make weight in Las Vegas', 'Unbeaten champion defends titles in Riyadh', 'Best knockouts of the year so far', 'Joshua sets date for comeback fight', 'Women\'s undisputed champion signs new deal', 'Usyk: "I am ready for anyone"', 'Rising star stops veteran in three rounds', 'Promoters confirm December super-card', 'Ringside ratings: who impressed on fight night'] },
  UFC: { comps: ['UFC 320', 'Fight Night', 'PFL'], img: ['sp_35', 'vd_14', 'vd_13', 'sp_36', 'vd_16', 'sp_35', 'vd_14', 'vd_13'],
    vid: ['sp_35', 'vd_14', 'vd_13', 'vd_16', 'sp_36'],
    h: ['What are Renan Ferreira\'s chances against Francis Ngannou?', 'UFC 320 main event confirmed for Sydney', 'Ngannou: "I came back to finish what I started"', 'Fight Night: Five things we learned', 'Aussie contender earns title shot with knockout win', 'PFL champion calls out UFC star', 'Weigh-in drama as co-main event in doubt', 'Rankings shake-up after stunning upset', 'Former champion announces retirement', 'Bonus winners from Saturday\'s card', 'Rising prospect signs multi-fight deal', 'Who\'s next for the new light heavyweight king?'] }
};
const SP = () => SPORTS[NAV.sport];
const spIcon = sp => `<i class="asic" style="--m:url('img/as_${SPORT_ICON[sp]}.png');width:24px;height:24px;opacity:1"></i>`;
const hl = (s, i) => s.h[i % s.h.length];
const im = (s, i) => s.img[i % s.img.length];
const AGO = ['1m ago', '3 hours ago', '5h ago', '1h ago', '2h ago', '6h ago'];

function mustWatchX(s, cat, nolink) {
  const g = nolink ? '' : ' data-go="video"';
  return `${secHead('Must Watch Videos', { icon: ICON.icoPlay, more: 'More videos', go: 'video' })}
  <div class="col mw">
    <div class="mwb"${g}><div class="img" ${bg(s.vid[0])}><span class="pbig">${ICON.icoPlay}</span></div>
      <div class="tx"><span class="cat">${cat}</span><h3>${hl(s, 2)}: Extended highlights</h3><span class="m">12m ago</span></div></div>
    <div class="mwl">${s.vid.slice(1).map((k, i) => `<div class="mwi"${g}><div class="img vcov" ${bg(k)}><span class="vpl">${ICON.daznPlay}</span><span class="vdu">0${i + 3}.${15 + i * 7}</span></div>
      <div class="tx"><div><span class="cat">${cat}</span><h4 class="clamp2">${hl(s, i + 4)}</h4></div><span class="m">${i + 1}h ago</span></div></div>`).join('')}</div>
  </div>`;
}
function topBlock(s, cat, o) {
  return `<div class="col top" style="height:458px">
    <div class="lgcard" data-go="article" style="width:362px;flex:none"><div class="img" ${bg(im(s, o))}></div><div class="tx"><div class="top6"><h3 class="hl">${hl(s, o)}</h3><p class="dsc">The latest from ${cat}: reaction, analysis and everything you need to know.</p></div>
      ${catAgo(cat, '1m ago')}</div></div>
    <div class="mcards" style="width:315px;flex:none">${[1, 2, 3].map(i => mCard({ img: im(s, o + i), cat, t: hl(s, o + i), meta: i < 3 ? `<span class="meta trim">${AGO[i - 1]}</span>` : LIVE })).join('')}</div>
    <div class="latest"><h3>Latest News</h3><ul>${[4, 5, 6, 7, 8, 9, 10].map(i => `<li data-go="article">${hl(s, o + i)}</li>`).join('')}</ul></div>
  </div>`;
}
const gridX = (s, cat, o) => `<div class="col" style="padding:20px 0;display:flex;flex-direction:column;gap:24px"><div class="sgrid">${[0, 1, 2, 3, 4, 5].map(i => sCard({ img: im(s, o + i + 4), cat, t: hl(s, o + i + 4), meta: k(['16 Oct', '18 Oct', '18 Oct', 'Latest', 'Latest', 'Latest'][i], i % 2 ? '3m read' : '2m read') })).join('')}</div><div class="rule t"></div></div>`;
const headX = (title, sp) => `<div class="col sh"><div class="shx" style="padding:0"><div class="t">${lgBox(spIcon(sp))}<h2 class="hl g">${title}</h2></div></div></div>`;

function gSport() {
  const s = SP(), sp = NAV.sport;
  return `${header('news')}${pillNav()}${ticker()}${headX(`${sp} Top Stories`, sp)}${topBlock(s, sp, 0)}
  <div class="col rule" style="margin-top:24px;margin-bottom:20px"></div>${gridX(s, sp, 0)}${mustWatchX(s, sp)}<div style="height:40px"></div>${footer()}`;
}
function gComp() {
  const s = SP(), c = NAV.comp, o = SP().comps.indexOf(c) * 3 + 1;
  return `${header('news', false, `${NAV.sport} News`)}${pillNav()}${ticker()}${headX(`${c} ${NAV.f || 'Stories'}`, NAV.sport)}
  <div class="col cluster" style="padding-bottom:0"><div class="prim cl2">${lgCard({ img: im(s, o), cat: '', sub: c, t: hl(s, o), d: `Everything you need to know from ${c} this week.`, meta: catAgo(NAV.sport, '1h ago') })}
    <div class="mcards">${[1, 2, 3].map(i => mCard({ img: im(s, o + i), cat: c, t: hl(s, o + i), meta: i < 3 ? `<span class="meta trim">${AGO[i]}</span>` : LIVE })).join('')}</div></div></div>
  <div class="col rule" style="margin-top:24px;margin-bottom:20px"></div>${gridX(s, c, o)}${mustWatchX(s, NAV.sport)}<div style="height:40px"></div>${footer()}`;
}
function gVideo() {
  const s = SP(), names = NAV.comp ? [NAV.comp, ...s.comps.filter(c => c !== NAV.comp)] : s.comps;
  return `${header('video')}${pillNav()}${ticker()}${mustWatchX(s, NAV.sport, 1)}
  <div class="col" style="padding-bottom:48px">${names.map((n, r) => `<section class="vrow"><h2>${n}</h2><div class="vgrid">${[0, 1, 2, 3].map(i => `<div class="vc"><div class="img vcov" ${bg(s.vid[(r + i) % s.vid.length])}><span class="vpl">${ICON.daznPlay}</span><span class="vdu">0${(r + i) % 9 + 1}:${10 + i * 11}</span></div><div class="vtx"><h4 class="trim">${hl(s, r * 4 + i)}</h4><span class="c trim">${n}</span></div></div>`).join('')}</div><button class="vmore" data-soon="1">More ${n} videos</button></section>`).join('')}</div>${footer()}`;
}
function gList(kind) {
  const s = SP(), ctx = NAV.comp || NAV.sport, lab = NAV.comp ? `${NAV.sport} News` : '';
  if (kind === 'Opinion') return `${header('news', false, lab)}${pillNav()}${ticker()}${secHead(`${ctx} Opinion`, { icon: spIcon(NAV.sport), green: 1 })}
  <div class="col"><div class="sgrid" style="padding-bottom:48px">${[0, 1, 2, 3, 4, 5].map(i => sCard({ img: im(s, i + 2), cat: 'Opinion', t: `Opinion: ${hl(s, i + 2)}`, meta: k(['Mike Stencil', 'Max Laughton', 'Kayo Staff'][i % 3], `${i + 3}m read`) })).join('')}</div></div>${footer()}`;
  return `${header('news', false, lab)}${pillNav()}${ticker()}${secHead(`Latest ${ctx} news`, { icon: spIcon(NAV.sport), green: 1 })}
  <div class="col"><div class="sgrid" style="padding-bottom:48px">${s.h.map((t, i) => sCard({ img: im(s, i), cat: ctx, t, meta: k(`${i * 7 + 5}m ago`, '2m read') })).join('')}</div></div>${footer()}`;
}
const FB = { sport: SCREENS.sport, competition: SCREENS.competition, video: SCREENS.video, opinion: SCREENS.opinion, latest: SCREENS.latest, article: SCREENS.article };
const other = () => NAV.sport && NAV.sport !== 'Football' && SPORTS[NAV.sport];
SCREENS.sport = () => other() ? (NAV.comp = null, gSport()) : FB.sport();
SCREENS.competition = () => other() && NAV.comp ? gComp() : FB.competition();
SCREENS.video = () => other() && NAV.f === 'Video' ? gVideo() : FB.video();
SCREENS.opinion = () => other() ? gList('Opinion') : FB.opinion();
SCREENS.latest = () => other() ? gList('Latest') : FB.latest();

// Article screen is data-driven (screens-article.js + content-articles.js); the derby story moved into the data.

// ---------- Point 9: football competition pages (Premier League, Bundesliga, Man City, Real Madrid join UCL / LaLiga / Serie A) ----------
Object.assign(COMP, {
  'Premier League': { sub: 'Premier League', ic: 'rq_pl', lg: ['nm_c2_lg', 'Madueke strikes late as Arsenal edge Forest', 'Noni Madueke struck in the 80th minute as Arsenal beat Nottingham Forest 1-0 away from home.'],
    m: [['nm_s5', 'Derby demolition: Brighton smash Palace 5-0 as Gómez scores stunner', '1h ago'], ['nm_s6', 'United denied: Calvert-Lewin rescues Leeds in 1-1 draw', '3h ago'], ['vd_0', 'Late goal seals derby win as home fans erupt', 0]],
    g: [['cp_18', 'Jürgen Klopp announces decision to step down as Liverpool manager'], ['sp_1', 'Premier League Power Rankings: Brighton impress, City on top'], ['nm_c2_s2', 'Isak seals Liverpool fightback as Reds turn the match around'], ['sp_2', 'Will Liverpool ever see the best version of Florian Wirtz?'], ['cp_20', 'Howe backs Newcastle to recover from European exit'], ['cp_24', 'City rotate again as fixture pile-up bites']] },
  Bundesliga: { sub: 'Bundesliga', ic: 'rq_bundesliga', lg: ['vd_7', 'Kane hat-trick fires Bayern six points clear in Der Klassiker', 'Harry Kane scored a hat-trick as Bayern Munich beat Borussia Dortmund 4-1 to open up a six-point lead at the top.'],
    m: [['nm_c2_s3', 'Bayern vs Arsenal: Munich awaits the upcoming showdown', '1h ago'], ['mi_sq5', 'Dortmund regroup after Klassiker defeat', '3h ago'], ['mi_sv1', 'Kane closes in on his own Bundesliga record', 0]],
    g: [['mi_sq3', 'Harry Kane wins 2026 Ballon d’Or in Paris'], ['nm_c2_s3', 'Bayern extend winning run to 10 league games'], ['mi_sq5', 'Dortmund goalkeeper ruled out for a month'], ['vd_7', 'Der Klassiker ratings: Kane and Musiala star'], ['mi_sv1', 'Bundesliga Team of the Week: Bayern dominate'], ['nm_c2_s3', 'Leverkusen and Leipzig set for top-four clash']] },
  'Man City': { sub: 'Man City', ic: 'rq_mancity', lg: ['sp_4', 'PSG delivers a harsh reality check to City in Champions League', 'Paris Saint-Germain beat Manchester City 3-1 to leave Pep Guardiola’s side with work to do in the league phase.'],
    m: [['mi_art2', 'City the side to avoid in the last eight', '1h ago'], ['cp_24', 'City rotate again as fixture pile-up bites', '3h ago'], ['cp_14', 'Vinícius stars as Real Madrid edge past Manchester City', 0]],
    g: [['mi_art1', 'Champions League quarter-final draw: Real Madrid face Bayern again'], ['sp_1', 'Premier League Power Rankings: Brighton impress, City on top'], ['mi_art2', 'Inside City’s plan for a fifth European final'], ['cp_24', 'Guardiola’s squad depth put to the test'], ['sp_4', 'PSG vs Man City: Extended highlights'], ['cp_14', 'City defence under the spotlight after Madrid defeat']] },
  'Real Madrid': { sub: 'Real Madrid', ic: 'rq_realmadrid', lg: ['sp_15', 'Real Madrid edge Barcelona in El Clásico to reclaim top spot', 'A late strike at the Santiago Bernabéu settled a fiery Clásico as Real Madrid moved two points clear at the top of LaLiga.'],
    m: [['nm_c2_s1', 'Real Madrid beat Roma 4–3 in a seven-goal encounter', '1h ago'], ['mi_sv2', 'Champions League quarter-final draw: Real Madrid face Bayern again', '3h ago'], ['cp_15', 'Carvajal and Valverde lead Madrid celebrations', 0]],
    g: [['sp_18', 'Clásico ratings: Vinícius and Bellingham shine'], ['cp_14', 'Vinícius stars as Real Madrid edge past Manchester City'], ['sp_26', 'Real Madrid consider bold return for former defender'], ['cp_21', 'Bellingham fit for Atlético clash after scare'], ['sp_20', 'Late winner sends Real Madrid top of the league phase'], ['sp_19', 'Vinícius deserves the Ballon d’Or']] }
});
Object.assign(VRAIL, {
  Bundesliga: [['vd_7', 'Bayern vs Dortmund: Match highlights', '03:24'], ['nm_c2_s3', 'Bayern: Every goal from the Klassiker', '05:10'], ['mi_sq5', 'Dortmund: Best saves of the season', '04:02'], ['mi_sv1', 'Kane: All 21 league goals', '08:45']],
  'Man City': [['sp_4', 'PSG vs Man City: Extended highlights', '09:12'], ['mi_art2', 'City: The road to European glory', '12:30'], ['cp_24', 'Guardiola press conference', '07:15'], ['cp_14', 'Real Madrid vs Man City: All the goals', '05:02']],
  'Real Madrid': [['sp_15', 'El Clásico: Extended highlights', '10:02'], ['nm_c2_s1', 'Real Madrid vs Roma: All seven goals', '06:40'], ['cp_15', 'Madrid celebrate late winner', '02:18'], ['sp_18', 'Real Madrid vs Barcelona: All the goals', '05:33']]
});
// "Related competition news" pills and "More news" buttons open their own competition (not the World Cup)
const FB_PILL = { 'UEFA Champions League': 'Champions League', 'La Liga': 'LaLiga', Laliga: 'LaLiga' };
window.addEventListener('click', e => {
  const t = e.target; if (!t.closest) return;
  const b = t.closest('#stage .rel .ql, #stage .more[data-go="competition"]'); if (!b) return;
  let name = b.classList.contains('ql') ? b.textContent.trim() : ((b.parentElement.closest('.shx,.ch,.sh,div') || b.parentElement).querySelector('h2') || {}).textContent || '';
  name = FB_PILL[name.trim()] || name.trim();
  let to = null;
  if (COMP[name] || name === 'FIFA World Cup') { Object.assign(NAV, { sport: 'Football', comp: name, f: null }); to = 'competition'; }
  else if (name === 'Football') { Object.assign(NAV, { sport: 'Football', comp: null, f: null }); to = 'sport'; }
  else if (name === 'Aussie Rules' && b.classList.contains('more')) { Object.assign(NAV, { sport: 'AFL', comp: null, f: null }); to = 'sport'; }
  if (!to) return;
  e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
  go(to); const vp = document.getElementById('vp'); if (vp) vp.scrollTop = 0;
}, true);
