// Other sports in the Secondary navigation (same drill-down logic as Football) + the "Late goal" article
const SPORTS = {
  AFL: { comps: ['AFL Premiership', 'AFLW', 'VFL'], img: ['nm_c1_lg', 'nm_c1_m1', 'nm_c1_m2', 'nm_c1_m3', 'nm_c1_s1', 'nm_c1_s2', 'nm_c1_s3', 'nm_s2', 'nm_s3', 'mc_hl1', 'mc_hl2', 'mc_hl3', 'mc_hl4', 'sp_11'],
    vid: ['mc_v1', 'mc_v2', 'mc_v3', 'mc_v4', 'mc_hl2'],
    h: ['Cats hold off Lions in Super Saturday thriller at GMHBA', 'Viney opens up on Demons exit after Eagles switch', 'AFL trade deadline: Seven deals in frantic final 15 minutes', 'Will Brodie retires as Port Adelaide delists two forwards', 'Finals push: Dockers edge Saints to break into top eight', 'Roos roar clear: Garner stars in 52-point win over Bombers', 'One-point thriller: Giants deal Hawks a finals blow', 'Lachie Neale steps down as Brisbane co-captain', 'Dangerfield: "This group is ready for another flag tilt"', 'North Melbourne leads race for delisted Tigers ruck', 'Rayner signs long-term extension with the Lions', 'Cameron kicks five as Geelong go top of the ladder'] },
  NRL: { comps: ['NRL Premiership', 'State of Origin', 'NRLW'], img: ['nm_top_lg', 'ar_0', 'ar_2', 'ar_3', 'sp_14', 'vd_4', 'ar_0', 'ar_2'],
    vid: ['ar_2', 'sp_14', 'ar_3', 'vd_4', 'nm_top_lg'],
    h: ['Inside fiery NRL meeting as clubs turn on Storm over Lomax plot', 'Panthers dominate Broncos to stay perfect at home', 'Raiders youngster seals win with late field goal', 'Eels confirm stance on Lomax release', 'Souths star cleared to play after judiciary scare', 'State of Origin: Blues name bolter for Game I', 'NRL CEO\'s clash with clubs over rules change', 'Storm move to lock in key forward until 2029', 'Five things we learned from Round 18', 'Bulldogs rookie earns rave reviews after debut', 'Warriors coach backs halfback after tough night', 'NRLW: Knights march on with dominant win'] },
  Cricket: { comps: ['Test Cricket', 'BBL', 'ODI'], img: ['nm_t10_1', 'sp_12', 'sp_13', 'vd_2', 'vd_3', 'nm_t10_3', 'sp_12', 'sp_13'],
    vid: ['nm_t10_1', 'nm_t10_3', 'sp_13', 'vd_3', 'sp_12'],
    h: ['Beardman gets Smith as England fight back on day two', 'Young Aussie star makes history on Test debut', 'Thunder skipper leads from the front in BBL opener', 'Cummins confirms fitness for Boxing Day Test', 'Sixers chase down 190 in last-over thriller', 'Selectors name uncapped quick for ODI series', 'Head smashes century as Australia take control', 'Stars and Heat set for top-of-the-table clash', 'England coach backs top order despite collapse', 'Five takeaways from the first Test', 'Sydney Sixers sign overseas star for finals', 'Spinner ruled out of tour with finger injury'] },
  Basketball: { comps: ['NBA', 'NBL', 'WNBA'], img: ['nm_s1', 'nm_s4', 'sc_cv_3', 'sc_cv_4', 'nm_s1', 'nm_s4', 'sc_cv_3', 'sc_cv_4'],
    vid: ['nm_s1', 'sc_cv_3', 'nm_s4', 'sc_cv_4', 'nm_s1'],
    h: ['Nuggets injury blow: Jokic faces six-week wait after knee sprain', 'Countdown is on: NBA locks in October 20 tip-off', 'Celtics outlast Lakers in TD Garden classic', 'NBL: Kings hold off 36ers in overtime', 'Heat edge Nuggets as Butler takes over late', 'Warriors confirm Curry return date', 'WNBA: Aces secure top seed for playoffs', 'Five rookies to watch this season', 'Bucks complete trade for veteran guard', 'Breakers sign NBA veteran for NBL season', 'Power rankings: Thunder still the team to beat', 'Lakers star fined after post-game comments'] },
  NBA: { comps: ['Eastern Conference', 'Western Conference', 'NBA Cup'], img: ['nm_s4', 'nm_s1', 'sc_cv_4', 'sc_cv_3', 'nm_s4', 'nm_s1', 'sc_cv_4', 'sc_cv_3'],
    vid: ['sc_cv_3', 'nm_s1', 'sc_cv_4', 'nm_s4', 'sc_cv_3'],
    h: ['‘Actions speak louder’: Angry All-Star breaks silence on bombshell', 'Celtics outlast Lakers in TD Garden classic', 'Nuggets injury blow: Jokic faces six-week wait', 'NBA Cup: Group stage draw revealed', 'Heat edge Nuggets as Butler takes over late', 'Warriors confirm Curry return date', 'Thunder extend winning streak to nine', 'Bucks complete trade for veteran guard', 'Power rankings: Thunder still the team to beat', 'Five rookies to watch this season', 'Knicks star out for a month with hamstring', 'Lakers star fined after post-game comments'] },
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

// ---------- Article: "Late goal seals derby win as home fans erupt" ----------
SCREENS.article = () => window.CUR_ART !== 'derby' ? FB.article() : `${header('news')}
  <article class="art">
    <div class="ah"><span class="eb">Premier League</span><span class="sb">Brighton 1-0 Crystal Palace</span>
      <h1>Late goal seals derby win as home fans erupt</h1>
      <div class="by"><span><b>Kayo Staff</b> from <b>Kayo Sports</b></span><span class="d">12m ago<i class="dot3"></i>3m read</span></div></div>
    <div class="img hero" ${bg('sp_8')}></div>
    <div class="ashr"><span>Share</span><button aria-label="Copy link" data-soon="1">${ICON.link}</button><button aria-label="Share on Facebook" data-soon="1">${ICON.facebook}</button><button aria-label="Share on X" data-soon="1">${ICON.x}</button></div>
    <div class="lvb"><span><b>Live now on Kayo Sports.</b> No ad breaks siren to siren.</span><button class="wl" data-go="match-centre">Watch Live${ICON.arrowUpRight}</button></div>
    <div class="body">
      <p class="lead">A stoppage-time winner sent the Amex into raptures as Brighton edged Crystal Palace 1-0 in a tense M23 derby.</p>
      <p>For 90 minutes the derby had been a battle of nerves. Palace defended deep and compact, Brighton probed without reward, and both goalkeepers were rarely tested in a first half short on clear chances.</p>
      <p>The breakthrough finally came in the 93rd minute. A recycled corner was swung back into the box and the substitute rose highest at the back post, sending a looping header over the goalkeeper and into the far corner.</p>
      <h2>The Amex erupts</h2>
      <p>The stadium shook. Players piled into the corner in front of the North Stand, and the bench emptied onto the touchline as the home fans celebrated a first derby win of the season.</p>
      <figure class="cap"><div class="img" ${bg('sp_1')}><span class="src">Source: Supplied</span></div><figcaption>Brighton players celebrate the late winner in front of the home fans.</figcaption></figure>
      <p>"You dream of moments like that in a derby," the matchwinner said afterwards. "The fans pushed us all night and in the end they got what they deserved."</p>
      <h2>Palace left to rue missed chances</h2>
      <p>Palace will feel hard done by. Their best spell came early in the second half, when a curling effort from the edge of the area clipped the crossbar and a goalmouth scramble was cleared off the line.</p>
      <p>The result lifts Brighton into the top six, while Palace remain in mid-table with a home clash against Everton up next.</p>
      <div class="bet"><div class="bt">Next derby</div><div class="bc">
        <div class="smeta small"><div class="ml"><span>EPL</span><span class="sdot"></span><span>27 Dec 2026</span><span class="sdot"></span><span>Selhurst Park</span></div>${PBBTN}</div>
        <div class="bts">${[['tk1_b', 'Crystal Palace', '$3.10'], ['tm_bha', 'Brighton & Hove Albion', '$2.25']].map(([l, n, o]) => `<div class="btr"><span class="sn"><img src="img/${l}.png" alt="">${n}</span><span>${o}</span></div>`).join('')}</div>
        <button class="sbtn" data-go="scores-football">Match Center</button></div></div>
      <div class="aad"><span>Advertisement</span><a class="img" style="height:315px;background-image:url('img/ad_binge_w.jpg')" data-soon="1" aria-label="Advertisement"></a></div>
      <p>Brighton's head coach praised his side's patience. "We knew Palace would make it difficult. We kept our structure, we kept believing, and the substitutes made the difference."</p>
    </div>
  </article>
  ${footer()}`;
