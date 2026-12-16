// Secondary-nav filter destinations: competitions (Champions League, Serie A, LaLiga), Football > Video / Opinion / Latest
const COMP = {
  'Champions League': { sub: 'Champions League', ic: 'rq_ucl', lg: ['sp_4', 'Champions League Vibe Check: Barcelona excel; Man United in trouble', "Matchday 3's action is headlined by Barcelona's clash with Paris Saint-Germain and Arsenal's trip to Bayern Munich."],
    m: [['sp_5', 'No place like Rome: Mourinho gets last laugh as Real Madrid beat Roma', '1h ago'], ['sp_6', "Inter's defensive woes mount after 4-3 Champions League collapse", '3h ago'], ['sp_0', 'Barcelona vs PSG: Yamal and Koundé ready for European heavyweights', 0]],
    g: [['cp_14', 'Vinícius stars as Real Madrid edge past Manchester City'], ['cp_15', 'Late winner sends Real Madrid top of the league phase'], ['sp_7', 'Liverpool held by PSG in Anfield thriller'], ['sp_17', 'Yamal becomes youngest player to reach 20 Champions League games'], ['nm_c2_m3', 'PSG vs Barcelona: European heavyweights collide'], ['sp_9', 'United face anxious wait after costly Champions League slip']] },
  'Serie A': { sub: 'Serie A', ic: null, lg: ['sp_6', 'Lautaro double settles Derby della Madonnina as Inter go top', 'Inter captain Lautaro Martínez struck twice as the Nerazzurri beat AC Milan 2-1 at San Siro to move clear at the summit.'],
    m: [['sp_24', 'Juventus and Roma share the spoils in tense Turin stalemate', '1h ago'], ['sp_5', 'Mourinho keeps Roma calm amid early-season pressure', '3h ago'], ['vd_8', 'Inter vs Milan: Lautaro leads the derby celebrations', 0]],
    g: [['sp_16', 'Spectacular overhead kick lights up Juventus win'], ['sp_6', 'Inter defence questioned despite derby victory'], ['sp_5', 'Roma eye January reinforcements in midfield'], ['vd_8', 'Lautaro: "This club deserves another Scudetto"'], ['sp_24', 'Serie A Team of the Week: Inter dominate'], ['sp_16', 'Napoli and Atalanta set for top-four showdown']] },
  'LaLiga': { sub: 'LaLiga', ic: 'rq_laliga', lg: ['sp_15', 'Real Madrid edge Barcelona in El Clásico to reclaim top spot', 'A late strike at the Santiago Bernabéu settled a fiery Clásico as Real Madrid moved two points clear at the top of LaLiga.'],
    m: [['sp_17', 'Yamal reacts to Clásico defeat: "We will come back stronger"', '1h ago'], ['sp_18', 'Clásico ratings: Vinícius and Bellingham shine', '3h ago'], ['cp_14', 'Real Madrid vs Barcelona: Live reaction', 0]],
    g: [['cp_15', 'Carvajal and Valverde lead Madrid celebrations'], ['sp_26', 'Real Madrid consider bold return for former defender'], ['sp_27', 'Xavi: "Barcelona must learn from the Bernabéu"'], ['sp_25', 'Barcelona midfield reshuffle ahead of busy run'], ['cp_21', 'Bellingham fit for Atlético clash after scare'], ['cp_22', 'Athletic Club stun Real Sociedad in Basque derby']] }
};
const compIcon = c => c.ic ? `<img src="img/${c.ic}.png" alt="" style="width:24px;height:24px">` : ICON.sportFootball;
function compPage(name) {
  const c = COMP[name];
  return `${header('news', false, 'Football News')}
  ${pillNav()}
  ${ticker()}
  <div class="col sh"><div class="shx" style="padding:0"><div class="t">${lgBox(compIcon(c))}<h2 class="hl g">${name} ${NAV.f || 'Stories'}</h2></div></div></div>
  <div class="col cluster" style="padding-bottom:0"><div class="prim cl2">${lgCard({ img: c.lg[0], cat: '', sub: c.sub, t: c.lg[1], d: c.lg[2], meta: catAgo('Football', '1h ago') })}
    <div class="mcards">${c.m.map(([img, t, a]) => mCard({ img, cat: c.sub, t, meta: a ? `<span class="meta trim">${a}</span>` : LIVE })).join('')}</div></div></div>
  <div class="col rule" style="margin-top:24px;margin-bottom:20px"></div>
  <div class="col" style="padding:20px 0;display:flex;flex-direction:column;gap:24px"><div class="sgrid">${c.g.map(([img, t], i) => sCard({ img, cat: c.sub, t, meta: k(['16 Oct', '18 Oct', '18 Oct', 'Latest', 'Latest', 'Latest'][i], i % 2 ? '3m read' : '2m read') })).join('')}</div><div class="rule t"></div></div>
  ${mustWatch(['sp_10', 'sp_11', 'sp_12', 'sp_13', 'sp_14'])}
  <div style="height:40px"></div>
  ${footer()}`;
}
SCREENS.competition = () => {
  Object.assign(NAV, { sport: 'Football', comp: NAV.comp || 'FIFA World Cup' });
  return COMP[NAV.comp] ? compPage(NAV.comp) : wcPage();
};

// Football (or competition) filtered pages
const ctxName = () => NAV.comp || NAV.sport || 'Football';
const ensure = f => { if (NAV.f !== f) Object.assign(NAV, { sport: 'Football', f }); };
const VRAIL = {
  'Premier League': [['vd_5', 'Liverpool vs Arsenal: Best moments', '04:37'], ['vd_6', 'Real Madrid vs Barça: All the goals', '06:52'], ['vd_7', 'Bayern vs Dortmund: Match highlights', '03:24'], ['vd_8', 'Inter vs Milan: Derby highlights', '07:09']],
  'Champions League': [['sp_4', 'PSG vs Man City: Extended highlights', '09:12'], ['cp_14', 'Vinícius: Every touch vs Man City', '04:05'], ['sp_0', 'Barcelona vs PSG: Preview', '03:48'], ['sp_7', 'Liverpool vs PSG: All the goals', '05:21']],
  'LaLiga': [['sp_15', 'El Clásico: Extended highlights', '10:02'], ['sp_17', 'Yamal: Best skills of the season', '06:14'], ['sp_18', 'Real Madrid vs Barcelona: All the goals', '05:33'], ['sp_27', 'Xavi press conference', '08:40']],
  'Serie A': [['vd_8', 'Inter vs Milan: Derby highlights', '07:09'], ['sp_16', 'Overhead kick: Every angle', '01:12'], ['sp_24', 'Juventus vs Roma: Highlights', '04:58'], ['sp_6', 'Lautaro: Both derby goals', '02:40']],
  'FIFA World Cup': [['cp_0', 'World Cup 2026: Group stage review', '11:20'], ['cp_16', 'England vs Australia: Highlights', '06:05'], ['cp_1', 'France vs Germany: All the goals', '05:44'], ['cp_10', 'Top 10 goals of the group stage', '09:30']]
};
const vRail = (name, items, more = 'videos') => `<section class="vrow"><h2>${name}</h2><div class="vgrid">${items.map(([img, t, d]) => `<div class="vc" data-go="${d ? 'video' : 'article'}"><div class="img${d ? ' vcov' : ''}" ${bg(img)}>${d ? `<span class="vpl">${ICON.daznPlay}</span><span class="vdu">${d}</span>` : ''}</div><div class="vtx"><h4 class="trim">${t}</h4><span class="c trim">${name}</span></div></div>`).join('')}</div><button class="vmore" data-soon="1">More ${name} ${more}</button></section>`;
const noVid = h => h.replace(/(class="(?:vc|mwb|mwi|t10i[^"]*)") data-go="video"/g, '$1');
SCREENS.video = () => {
  if (NAV.f !== 'Video' || !NAV.sport) return noVid(videoAll());
  const order = NAV.comp ? [NAV.comp, ...Object.keys(VRAIL).filter(x => x !== NAV.comp)] : Object.keys(VRAIL);
  return noVid(`${header('video')}
  ${pillNav()}
  ${ticker()}
  ${mustWatch(['sp_10', 'sp_11', 'sp_12', 'sp_13', 'sp_14'])}
  <div class="col" style="padding-bottom:48px">${order.map(n => vRail(n, VRAIL[n])).join('')}</div>
  ${footer()}`);
};
SCREENS.opinion = () => {
  ensure('Opinion');
  const art = (img, t) => [img, t];
  return `${header('news', false, NAV.comp ? 'Football News' : '')}
  ${pillNav()}
  ${ticker()}
  ${secHead(`${ctxName()} Opinion`, { icon: ICON.sportFootball, green: 1 })}
  <div class="col mw">
    <div class="mwb" data-go="article"><div class="img" ${bg('sp_15')}></div>
      <div class="tx"><span class="cat">Opinion</span><h3>Why Real Madrid's midfield reset could define the European season</h3><span class="m">Mike Stencil · 12m ago</span></div></div>
    <div class="mwl">${[['sp_17', 'Yamal is already the most important player in Spain'], ['sp_7', "Liverpool's new front four needs time, not panic"], ['sp_9', 'United are stuck between two eras'], ['sp_4', "PSG finally look like a team, not a collection of stars"]].map(([k, t]) => `<div class="mwi" data-go="article"><div class="img" ${bg(k)}></div>
      <div class="tx"><div><span class="cat">Opinion</span><h4>${t}</h4></div><span class="m">1h ago</span></div></div>`).join('')}</div>
  </div>
  <div class="col" style="padding-bottom:48px">
    ${vRail('Columnists', [art('sp_5', 'Mourinho still knows how to win the narrative'), art('sp_27', 'Xavi was right about the Bernabéu'), art('sp_26', 'The case for bringing Varane home'), art('sp_25', "Barcelona's midfield needs a new leader")], 'opinion')}
    ${vRail('Big Calls', [art('sp_0', 'Barcelona can win the Champions League'), art('sp_6', 'Inter are Serie A favourites again'), art('cp_14', 'Vinícius deserves the Ballon d’Or'), art('sp_8', 'Brighton are the best-run club in England')], 'opinion')}
  </div>
  ${footer()}`;
};
SCREENS.latest = () => {
  ensure('Latest');
  const L = [['sp_4', 'PSG delivers a harsh reality check to City in Champions League', '5m ago'], ['sp_5', 'No place like Rome: Mourinho gets last laugh as Real Madrid beat Roma', '12m ago'], ['sp_6', "Inter's defensive woes mount after 4-3 Champions League collapse", '28m ago'],
    ['sp_7', "Liverpool's front four gets a little more fab, but remains a work in progress", '1h ago'], ['sp_8', 'Derby demolition: Brighton smash Palace 5-0 as Gómez scores stunner', '1h ago'], ['sp_9', 'United denied: Calvert-Lewin rescues Leeds in 1-1 draw', '2h ago'],
    ['sp_25', 'Barcelona considering contract offer for French midfielder ahead of cheap summer move', '2h ago'], ['sp_26', 'Real Madrid consider bold Casemiro and Raphael Varane return', '3h ago'], ['sp_27', 'Xavi: "We must learn from the Bernabéu"', '3h ago'],
    ['cp_20', 'Howe backs Newcastle to recover from European exit', '4h ago'], ['cp_21', 'Bellingham fit for Atlético clash after scare', '5h ago'], ['cp_22', 'Athletic Club stun Real Sociedad in Basque derby', '6h ago']];
  return `${header('news', false, NAV.comp ? 'Football News' : '')}
  ${pillNav()}
  ${ticker()}
  ${secHead(`Latest ${ctxName()} news`, { icon: ICON.sportFootball, green: 1 })}
  <div class="col"><div class="sgrid" style="padding-bottom:48px">${L.map(([img, t, a]) => sCard({ img, cat: NAV.comp || 'Football', t, meta: k(a, '2m read') })).join('')}</div></div>
  ${footer()}`;
};
