// Sports page "Football selected" (22291:37722), Competition "FIFA World Cup" (22294:44255), Videos (22311:34922)
const ago = t => `<div class="meta"><span class="d"><span>${t}</span></span></div>`;
const catAgo = (c, t, left) => `<div class="meta" style="height:18px${left ? ';justify-content:flex-start;gap:12px' : ''}"><b class="cat trim" style="color:var(--text)">${c}</b><span class="trim">${t}</span></div>`;
const LIVE = '<span class="livetag"><i></i><span class="trim">Live blog</span></span>';
const lgBox = inner => `<span class="lg">${inner}</span>`;

function secHead(title, o = {}) {
  return `<div class="col shx"><div class="t">${o.icon ? lgBox(o.icon) : ''}<h2 class="hl${o.green ? ' g' : ''}">${title}</h2></div>${o.more ? `<button class="more" data-go="${o.go || 'competition'}">${o.more}${ICON.rightSmall}</button>` : ''}</div>`;
}
function mustWatch(imgs) {
  const big = imgs[0];
  return `${secHead('Must Watch Videos', { icon: ICON.icoPlay, more: 'More videos', go: 'video' })}
  <div class="col mw">
    <div class="mwb" data-go="video"><div class="img" ${bg(big)}><span class="pbig">${ICON.icoPlay}</span></div>
      <div class="tx"><span class="cat">Football</span><h3>Arsenal held by 10-man Chelsea, Isak end drought to fire for Liverpool</h3><span class="m">12m ago</span></div></div>
    <div class="mwl">${imgs.slice(1).map(k => `<div class="mwi" data-go="video"><div class="img vcov" ${bg(k)}><span class="vpl">${ICON.daznPlay}</span><span class="vdu">08.15</span></div>
      <div class="tx"><div><span class="cat">Football</span><h4>Lachie Neale steps down as co-captian</h4></div><span class="m">1m ago</span></div></div>`).join('')}</div>
  </div>`;
}
// Cluster with image-left medium cards, 2 small cards + ad (Sports/Competition variant)
function clusterB(o) {
  return `${secHead(o.title, { icon: o.icon, more: 'More news' })}
  <div class="col" style="display:flex;flex-direction:column;gap:24px;padding-bottom:40px">
    <div class="prim cl2">${lgCard(o.lg)}<div class="mcards">${o.m.map(m => mCard(m)).join('')}</div></div>
    <div class="rule"></div>
    <div class="sgrid">${o.s.map(sCard).join('')}${o.ad ? `<a class="ad sq" style="background-image:url('img/ad_binge_sq.jpg')" data-soon="1" aria-label="Advertisement"></a>` : ''}</div>
  </div>`;
}
const KLOPP = 'Jürgen Klopp announces decision to step down as Liverpool manager';
const KDESC = 'While Wolff is reluctant to make any bold predictions, the team boss has stressed the importance of maintaining a positive outlook regarding';
function laLiga(p, cat) {
  return clusterB({ title: 'La Liga', icon: `<img src="img/rq_laliga.png" alt="" style="width:24px;height:24px">`, ad: 1,
    lg: { img: `${p}_${p === 'sp' ? 15 : 10}`, sub: 'McLaren as top favorite', t: KLOPP, d: KDESC, meta: catAgo('Category', '1h ago', 1) },
    m: [[`${p}_${p === 'sp' ? 16 : 11}`, '3h ago'], [`${p}_${p === 'sp' ? 17 : 12}`, '2h ago'], [`${p}_${p === 'sp' ? 18 : 13}`]].map(([img, t]) => ({ img, cat: cat, t: KLOPP, meta: t ? `<span class="meta trim">${t}</span>` : LIVE })),
    s: [{ img: `${p}_${p === 'sp' ? 19 : 14}`, cat: 'Football', t: 'Barcelona considering contract offer for French midfielder ahead of cheap summer move', meta: ago('23, Jan 25') },
        { img: `${p}_${p === 'sp' ? 20 : 15}`, cat: 'Football', t: 'Real Madrid consider bold Casemiro and Raphael Varane return', meta: ago('23, Jan 25') }] });
}
const GRID6 = [['PSG delivers a harsh reality check to City in Champions League', '16 Oct', '2m read'], ['No place like Rome: Mourinho gets last laugh as Real Madrid beat Roma', '18 Oct', '2m read'], ["Inter's defensive woes mount after 4-3 Champions League collapse", '18 Oct', '3m read'], ["Liverpool's front four gets a little more fab, but remains a work in progress", '18 Oct', '2m read'], ['Derby demolition: Brighton smash Palace 5-0 as Gómez scores stunner', 'Latest', '3m read'], ['United denied: Calvert-Lewin rescues Leeds in 1-1 draw', 'Latest', '2m read']];
const grid6 = (p, from) => `<div class="col" style="padding:20px 0;display:flex;flex-direction:column;gap:24px"><div class="sgrid">${GRID6.map(([t, d, r], i) => sCard({ img: `${p}_${from + i}`, cat: 'Football', t, meta: k(d, r) })).join('')}</div><div class="rule t"></div></div>`;

SCREENS.sport = () => {
  Object.assign(NAV, { sport: 'Football', comp: null });
  return `${header('news')}
  ${pillNav()}
  ${ticker()}
  <div class="col sh"><div class="shx" style="padding:0"><div class="t">${lgBox(ICON.sportFootball)}<h2 class="hl g">Football Top Stories</h2></div></div></div>
  <div class="col top" style="height:458px">
    <div class="lgcard" data-go="article" style="width:362px;flex:none"><div class="img" ${bg('sp_0')}></div><div class="tx"><div class="top6"><h3 class="hl">Champions League Vibe Check: Barcelona excel; Man United in trouble</h3><p class="dsc">Matchday 3's action is headlined by Barcelona's clash with Paris Saint-Germain and Arsenal's trip to Bayern Munich.</p></div>
      ${catAgo('Football', '1m ago')}</div></div>
    <div class="mcards" style="width:315px;flex:none">
      ${mCard({ img: 'sp_1', cat: 'Football', t: 'Premier League Power Rankings: Brighton impress, City on top', meta: '<span class="meta trim">1m ago</span>' })}
      ${mCard({ img: 'sp_2', cat: 'Football', t: 'Will Liverpool ever see the best version of Florian Wirtz?', meta: '<span class="meta trim">3 hours ago</span>' })}
      ${mCard({ img: 'sp_3', cat: 'Football', t: 'Real Madrid demand resignation of Javier Tebas over comparison', meta: LIVE })}
    </div>
    <div class="latest"><h3>Latest News</h3><ul>${['Teen wildcard stuns top seed to book a dream spot in first Grand Slam quarter-final', 'Late goal seals derby win as home fans erupt', 'Aussie surfer rides giant wave to claim breakthrough title', '‘We never gave up’: Captain hails stunning comeback after a dramatic extra-time finish', 'Injury blow forces star out on eve of season opener', 'From local club to world stage: Rising sprint star earns first call-up for national squad', 'Cricket fans brace for thriller as rivals name final squads'].map(t => t.startsWith('Late goal') ? `<li data-go="article" data-art="derby">${t}</li>` : `<li data-go="article">${t}</li>`).join('')}</ul></div>
  </div>
  <div class="col rule" style="margin-top:24px;margin-bottom:20px"></div>
  ${grid6('sp', 4)}
  ${mustWatch(['sp_10', 'sp_11', 'sp_12', 'sp_13', 'sp_14'])}
  ${laLiga('sp', 'Laliga')}
  ${clusterB({ title: 'UEFA Champions League', icon: `<img src="img/rq_ucl.png" alt="" style="width:24px;height:24px">`,
    lg: { img: 'sp_21', sub: 'Premier League', t: KLOPP, d: KDESC, meta: catAgo('Category', '1h ago') },
    m: [['sp_22', '3h ago'], ['sp_23', '2h ago'], ['sp_24']].map(([img, t]) => ({ img, cat: 'Laliga', t: KLOPP, meta: t ? `<span class="meta trim">${t}</span>` : LIVE })),
    s: [['sp_25', 'Football', 'Barcelona considering contract offer for French midfielder ahead of cheap summer move'], ['sp_26', 'Football', 'Real Madrid consider bold Casemiro and Raphael Varane return'], ['sp_27', 'Laliga', 'Door “slammed shut” for one attractive Carlos Sainz option']].map(([img, cat, t]) => ({ img, cat, t, meta: ago('23, Jan 25') })) })}
  <div class="col"><h2 class="hl h28" style="padding:24px 0">More latest news</h2>
    <div class="sgrid" style="padding-bottom:40px">${[['Formula 1', 'AlphaTauri to take "everything allowed by regulations from Red Bull" in 2024'], ['Formula 1', "Mercedes 'confrontation' predicted, lost Lewis Hamilton replacement"], ['MotoGP', 'Door “slammed shut” for one attractive Carlos Sainz option'], ['Priemer Leauge', 'Wild 2025 rider market is adding early pressure'], ['MotoGP', 'Wild 2025 rider market is adding early pressure'], ['La Liga', 'The latest team and injury news ahead of this weekends La Liga action'], ['Category', 'Six Nations 2024: Date, time, live stream, results, scores and how to watch for every game this year'], ['Boxing', "What are Renan Ferreira's chances against Francis Ngannou after knockout win?"], ['Boxing', 'Anthony Joshua vs. Francis Ngannou: Trainer Ben Davison sends warning to Joshua']].map(([cat, t], i) => sCard({ img: `sp_${28 + i}`, cat, t, meta: k('0m ago', '0m read') })).join('')}</div></div>
  ${footer()}`;
};

const wcPage = () => {
  Object.assign(NAV, { sport: 'Football', comp: NAV.comp || 'FIFA World Cup' });
  return `${header('news', false, 'Football News')}
  ${pillNav()}
  ${ticker()}
  <div class="col sh"><div class="shx" style="padding:0"><div class="t">${lgBox(ICON.sportFootball)}<h2 class="hl g">FIFA World Cup ${NAV.f ? NAV.f : 'Stories'}</h2></div></div></div>
  <div class="col cluster" style="padding-bottom:0"><div class="prim cl2">${lgCard({ img: 'cp_0', cat: '', sub: 'Football', t: KLOPP, d: KDESC, meta: catAgo('Category', '1h ago') })}
    <div class="mcards">${[['cp_1', '3h ago'], ['cp_2', '2h ago'], ['cp_3']].map(([img, t]) => mCard({ img, cat: 'Football', t: KLOPP, meta: t ? `<span class="meta trim">${t}</span>` : LIVE })).join('')}</div></div></div>
  <div class="col rule" style="margin-top:24px;margin-bottom:20px"></div>
  ${grid6('cp', 4)}
  ${mustWatch(['sp_10', 'sp_11', 'sp_12', 'sp_13', 'sp_14'])}
  <div class="cluster">${laLiga('cp', 'Football')}</div>
  <div class="col"><h2 class="hl h28" style="padding:24px 0">More FIFA World Cup news</h2>
    <div class="sgrid" style="padding-bottom:40px">${[['AlphaTauri to take "everything allowed by regulations from Red Bull" in 2024', '5m ago'], ["Mercedes 'confrontation' predicted, lost Lewis Hamilton replacement", '12m ago'], ['Door “slammed shut” for one attractive Carlos Sainz option', '28m ago'], ['Wild 2025 rider market is adding early pressure', '1h ago'], ['Wild 2025 rider market is adding early pressure', '2h ago'], ['Lorem ipsum is placeholder text commonly used in the graphic, print, and publishing', '3h ago'], ['Six Nations 2024: Date, time, live stream, results, scores and how to watch for every game this year'], ["What are Renan Ferreira's chances against Francis Ngannou after knockout win?"], ['Anthony Joshua vs. Francis Ngannou: Trainer Ben Davison sends warning to Joshua']].map(([t, a], i) => sCard({ img: `cp_${16 + i}`, cat: 'Football', t, meta: a ? ago(a) : '' })).join('')}</div></div>
  ${footer()}`;
};

const VROWS = [
  ['Football', 5, [['Liverpool vs Arsenal: Best moments', '04:37'], ['Real Madrid vs Barça: All the goals', '06:52'], ['Bayern vs Dortmund: Match highlights', '03:24'], ['Inter vs Milan: Derby highlights', '07:09']]],
  ['Motorsport', 9, [['Last-lap drama at the Monaco Grand Prix', '12.10'], ['Best overtakes from an epic MotoGP race', '01.20'], ['Rally highlights: Flat out on gravel', '10.07'], ['Inside the pits: A race against time', '05.30']]],
  ['Boxing', 13, [['Final-round drama: A fight to remember', '12:45'], ['Best knockouts: Power meets precision', '08:30'], ['Fight highlights: Twelve rounds of action', '10:15'], ['Inside the corner: Preparing for fight night', '05:40']]]
];
const videoAll = () => {
  Object.assign(NAV, { sport: null, comp: null, f: null });
  return `${header('video')}
  ${pillNav()}
  ${ticker('Top Events')}
  ${mustWatch(['vd_0', 'vd_1', 'vd_2', 'vd_3', 'vd_4'])}
  ${top10()}
  <div class="col">${VROWS.map(([s, from, items]) => `<section class="vrow"><h2>${s}</h2>
    <div class="vgrid">${items.map(([t, d], i) => `<div class="vc" data-go="video"><div class="img vcov" ${bg(`vd_${from + i}`)}><span class="vpl">${ICON.daznPlay}</span><span class="vdu">${d}</span></div><div class="vtx"><h4 class="trim">${t}</h4><span class="c trim">${s}</span></div></div>`).join('')}</div>
    <button class="vmore" data-soon="1">More ${s} videos</button></section>`).join('')}
    <div class="adlb"><span class="adl trim" style="color:#4d5457;font-size:14px">Advertisement</span><a class="ad" style="width:958px;flex:none;height:315px;background-image:url('img/ad_binge_w.jpg')" data-soon="1" aria-label="Advertisement"></a></div>
  </div>
  ${footer()}`;
};
