// Desktop Home: news clusters, as on mobile Home (Figma 22346:236626 "Top Stories" between the rails).
// Loaded last: wraps SCREENS.home after desk.js (which adds Today's News under the hero on Mon to Wed).
// Game day: Top Stories cluster after Replays. All layouts: Aussie Rules and Football clusters between rails.
// News rail layout: the sport clusters are rails too, built from the Today's News rail tiles.
(function () {
  const W = window;
  const day = () => (typeof MOB !== 'undefined' && MOB.getPref ? MOB.getPref('day') : 'game');
  const artAttr = a => a ? ` data-art="${a}"` : '';
  const withArt = (html, a) => a ? html.replace(/(<article class="[^"]*" data-go="article")/, `$1${artAttr(a)}`) : html;

  // ---------- Top Stories (game day), desktop News card components ----------
  const TOP = {
    lg: { img: 'nm_top_lg', cat: 'NRL', t: 'Inside fiery NRL meeting as clubs turn on Storm over Lomax plot', d: 'Melbourne Storm have come under heavy fire from rival clubs over their pursuit of Zac Lomax.', meta: k('1h ago', '3m read', 'NRL'), art: 'lomax' },
    m: [
      { img: 'mi_sq1', cat: 'NBA', t: 'Cavaliers beat Wolves in OT despite Edwards’ 47 points', ago: '1h ago' },
      { img: 'mi_sq2', cat: 'Football', t: 'Transfer watch: The players and positions on clubs’ radar', ago: '2h ago' },
      { img: 'mi_sq3', cat: 'Football', t: 'Harry Kane wins 2026 Ballon d’Or in Paris', live: 1 },
      { img: 'nm_s5', cat: 'Premier League', t: 'Derby demolition: Brighton smash Palace 5-0 as Gómez scores stunner', ago: '3h ago', art: 'derby' },
      { img: 'nm_c1_lg', cat: 'AFL', t: 'Viney opens up on Demons exit after Eagles switch', ago: '4h ago' },
      { img: 'nm_s1', cat: 'NBA', t: 'Nuggets injury blow: Jokic faces six-week wait after knee sprain', ago: '5h ago' }
    ]
  };
  const mMeta = x => x.live ? '<span class="livetag"><i></i><span class="trim">Live blog</span></span>' : k(x.ago);
  function topStories() {
    const col = list => `<div class="mcards">${list.map(x => withArt(mCard({ img: x.img, cat: x.cat, t: x.t, meta: mMeta(x) }), x.art)).join('')}</div>`;
    return `<section class="fh fht" aria-label="Top Stories"><div class="fhh"><h2>Top Stories</h2><button class="more" data-go="news">All news${ICON.rightSmall}</button></div>
      <div class="fhb">${withArt(lgCard(TOP.lg), TOP.lg.art)}${col(TOP.m.slice(0, 3))}${col(TOP.m.slice(3))}</div></section>`;
  }

  // ---------- Sport clusters (as the News page clusters: sport icon, title, More news) ----------
  const CL = {
    afl: { sp: 'AFL', icon: ICON.sportAfl, title: 'Aussie Rules', items: [
      ['nm_c1_s1', 'AFL', 'Finals push: Dockers edge Saints to break into top eight', '2h ago', '2m read'],
      ['nm_s3', 'AFLW', 'Roos roar clear: Garner stars in 52-point win over Bombers', '3h ago', '3m read'],
      ['nm_c1_m3', 'AFL', 'Giants lock in Toby Greene with two-year contract extension', '5h ago', '2m read'],
      ['nm_c1_m1', 'AFL', 'AFL trade deadline: Seven deals in frantic final 15 minutes', '6h ago', '4m read'],
      ['nm_c1_s2', 'AFLW', 'Swans star kicks four as the AFLW finals race tightens', '8h ago', '2m read'],
      ['nm_s2', 'AFLW', 'Swans and Magpies set for a finals showdown at the SCG', '9h ago', '2m read'],
      ['nm_c1_m2', 'AFLW', 'North Melbourne leads race for delisted Tigers ruck Samson Ryan', '7h ago', '2m read']] },
    fb: { sp: 'Football', icon: ICON.sportFootball, title: 'Football', items: [
      ['nm_c2_s1', 'Champions League', 'Real Madrid beat Roma 4-3 in a seven-goal encounter', '1h ago', '2m read'],
      ['nm_c2_s2', 'Premier League', 'Isak seals Liverpool fightback as Reds turn the match around', '2h ago', '3m read'],
      ['nm_c2_m3', 'Champions League', 'PSG vs Barcelona: European heavyweights collide', '4h ago', '3m read'],
      ['nm_c2_s3', 'Champions League', 'Bayern vs Arsenal: Munich awaits the upcoming showdown', '5h ago', '2m read'],
      ['nm_s6', 'Premier League', 'United denied: Calvert-Lewin rescues Leeds in 1-1 draw', '6h ago', '2m read'],
      ['nm_c2_m2', 'Premier League', 'Everton boss backs his strikers to fire after a slow start', '7h ago', '2m read']] }
  };
  const head = c => `<div class="fht2"><span class="fhi">${c.icon}</span><h2>${c.title}</h2></div>`;
  const moreBtn = c => `<button class="more" data-go="sport" data-fhsp="${c.sp}" aria-label="More ${c.title} news">More news${ICON.rightSmall}</button>`;
  function sportCluster(key, mode) {
    const c = CL[key];
    if (mode === 'rail') {
      const tile = x => `<div class="tile hnt" data-go="article"${artAttr(x[5])}><div class="ti" style="background-image:url('img/${x[0]}.jpg')"></div><div class="tt"><span class="t2 trim ell">${x[1]}</span><span class="t1 hnh">${x[2]}</span><span class="t2 trim ell">${x[3]}</span></div></div>`;
      return `<section class="rail hnr fh fhr" data-scope aria-label="${c.title} news"><div class="rh">${head(c)}<div class="rn">${moreBtn(c).replace('class="more"', 'class="more hna"')}<button class="nb sm" disabled aria-label="Previous" data-scroll="-1">${ICON.chevLeftSm}</button><button class="nb sm" aria-label="Next" data-scroll="1">${ICON.chevRightSm}</button></div></div>
        <div class="track" data-track>${c.items.map(tile).join('')}</div></section>`;
    }
    return `<section class="fh fhs" aria-label="${c.title} news"><div class="fhh">${head(c)}${moreBtn(c)}</div>
      <div class="sgrid fhg">${c.items.slice(0, 4).map(x => withArt(sCard({ img: x[0], cat: x[1], t: x[2], meta: k(x[3], x[4]) }), x[5])).join('')}</div></section>`;
  }

  // ---------- placement: before a named rail, so the rails keep their order and rhythm ----------
  function before(h, title, html) {
    const j = h.indexOf(`<h2>${title}</h2>`); if (j < 0) return h;
    const i = h.lastIndexOf('<section class="rail"', j); return i < 0 ? h : h.slice(0, i) + html + h.slice(i);
  }
  // ---------- Home news layout variants (Options > Home news layout). Desktop 1440 only. ----------
  const NV = ['v7', 'v1', 'v2', 'v3', 'v4', 'v5', 'v6'];
  const nv = () => { try { const v = localStorage.getItem('kn_hnews'); return NV.includes(v) ? v : 'v7'; } catch (e) { return 'v7'; } };
  const ago = x => x.live ? '<span class="livetag"><i></i><span class="trim">Live blog</span></span>' : `<span class="hnv-t">${x.ago}</span>`;
  const st = (x, cls, inner) => `<article class="${cls}" data-go="article"${artAttr(x.art)}>${inner}</article>`;
  const L = TOP.lg, M = TOP.m;
  const hdr = (t, extra) => `<div class="fhh"><h2>${t}</h2>${extra || ''}<button class="more" data-go="news">All news${ICON.rightSmall}</button></div>`;
  // Text-only stories (no image), used by the list-led layouts
  const TXT = [
    { cat: 'NRL', t: 'Panthers name unchanged 17 for Friday night decider', ago: '35m ago' },
    { cat: 'AFL', t: 'Finals push: Dockers edge Saints to break into top eight', ago: '2h ago' },
    { cat: 'Champions League', t: 'Real Madrid beat Roma 4-3 in a seven-goal encounter', ago: '1h ago' },
    { cat: 'NRL', t: 'Bunker under fire after late try call in Broncos win', ago: '3h ago' },
    { cat: 'AFL', t: 'Giants lock in Toby Greene with two-year contract extension', ago: '5h ago' },
    { cat: 'Premier League', t: 'Isak seals Liverpool fightback as Reds turn the match around', ago: '2h ago' }
  ];
  // v2 Hero band: one story owns a full-width image band, three headlines sit on its edge
  const v2 = () => `<section class="fh hnv hnv2" aria-label="Top Stories">${hdr('Top Stories')}
    <div class="b2" style="background-image:url('img/${L.img}.jpg')">
      ${st(L, 'b2l', `<span class="catd">${L.cat}</span><h3>${L.t}</h3><p>${L.d}</p><span class="hnv-t">1h ago · 3m read</span>`)}
      <div class="b2r">${M.slice(0, 3).map(x => st(x, 'b2s', `<span class="cat">${x.cat}</span><span class="ttl clamp2">${x.t}</span>${ago(x)}`)).join('')}</div>
    </div></section>`;
  // v3 Bento: asymmetric mosaic, text on image, one lead
  const tileO = (x, cls) => st(x, 'b3t ' + cls, `<div class="im" style="background-image:url('img/${x.img}.jpg')"></div><div class="ov"><span class="cat">${x.cat}</span><span class="ttl clamp3">${x.t}</span>${ago(x)}</div>`);
  const v3 = () => `<section class="fh hnv hnv3" aria-label="Top Stories">${hdr('Top Stories')}
    <div class="b3">${tileO({ ...L, ago: '1h ago' }, 'lead')}${tileO(M[3], 'wide')}${tileO(M[0], '')}${tileO(M[4], '')}</div></section>`;
  // v4 Briefing: lead + Latest timeline + Most read, text-first to break the image rhythm
  const v4 = () => `<section class="fh hnv hnv4" aria-label="Top Stories">${hdr('Top Stories')}
    <div class="b4">${withArt(lgCard(L), L.art)}
      <div class="b4c"><h4><i class="dotlive"></i>Latest</h4><ol class="tl">${TXT.slice(0, 5).map(x => st(x, 'tli', `<span class="hnv-t">${x.ago}</span><span class="cat">${x.cat}</span><span class="ttl clamp2">${x.t}</span>`)).join('')}</ol></div>
      <div class="b4c"><h4>Most read</h4><ol class="mr">${M.slice(0, 5).map((x, i) => st(x, 'mri', `<b class="n">${i + 1}</b><span><span class="cat">${x.cat}</span><span class="ttl clamp2">${x.t}</span></span>`)).join('')}</ol></div>
    </div></section>`;
  // v5 Sport tabs: one cluster, filtered by sport; lead split + headline list
  const TABS = {
    All: { lead: L, list: [M[0], M[3], TXT[0]] },
    NRL: { lead: L, list: [TXT[0], TXT[3], { cat: 'NRL', t: 'Origin bolter: the uncapped forward pushing for a Blues jersey', ago: '6h ago' }] },
    AFL: { lead: { img: 'nm_c1_lg', cat: 'AFL', t: 'Viney opens up on Demons exit after Eagles switch', d: 'The midfielder explains why he chose a fresh start in the west after nine seasons at Melbourne.', meta: k('4h ago', '3m read', 'AFL') }, list: [TXT[1], TXT[4], { cat: 'AFLW', t: 'Roos roar clear: Garner stars in 52-point win over Bombers', ago: '3h ago' }] },
    Football: { lead: { img: 'nm_s5', cat: 'Premier League', t: 'Derby demolition: Brighton smash Palace 5-0 as Gómez scores stunner', d: 'A first-half hat-trick of assists set up Brighton’s biggest derby win in a decade.', meta: k('3h ago', '4m read', 'Premier League'), art: 'derby' }, list: [M[2], TXT[2], TXT[5]] },
    NBA: { lead: { img: 'nm_s1', cat: 'NBA', t: 'Nuggets injury blow: Jokic faces six-week wait after knee sprain', d: 'Denver will be without their three-time MVP through the toughest stretch of the schedule.', meta: k('5h ago', '2m read', 'NBA') }, list: [M[0], { cat: 'NBA', t: 'Bronny James’ breakout night in Los Angeles', ago: '7h ago' }] }
  };
  let tab = 'All';
  const v5body = () => { const T = TABS[tab]; return `<div class="b5">${withArt(`<article class="b5l" data-go="article"><div class="im" style="background-image:url('img/${T.lead.img}.jpg')"></div><div class="tx"><span class="catd">${T.lead.cat}</span><h3 class="hl">${T.lead.t}</h3><p class="dsc">${T.lead.d}</p>${T.lead.meta}</div></article>`, T.lead.art)}
      <div class="b5r">${T.list.map(x => st(x, 'b5s', `<span class="cat">${x.cat}</span><span class="ttl clamp2">${x.t}</span>${ago(x)}`)).join('')}</div></div>`; };
  const v5 = () => `<section class="fh hnv hnv5" aria-label="Top Stories">${hdr('Top Stories', `<div class="b5tabs" role="tablist">${Object.keys(TABS).map(t => `<button role="tab" data-hnt="${t}" aria-selected="${t === tab}">${t}</button>`).join('')}</div>`)}
    <div data-hnb>${v5body()}</div></section>`;
  // v6 Headline strip: a light, text-only band that never competes with the rails
  const v6 = () => `<section class="fh hnv hnv6" aria-label="Latest news"><div class="b6"><div class="b6h"><span class="dotlive"></span><b>Latest news</b><button class="more" data-go="news">All news${ICON.rightSmall}</button></div>
    <div class="b6l">${[TXT[0], M[2], M[3], TXT[2]].map(x => st(x, 'b6s', `<span class="cat">${x.cat}${x.ago ? ` · <span class="hnv-t">${x.ago}</span>` : ''}</span><span class="ttl clamp2">${x.t}</span>${x.live ? ago(x) : ''}`)).join('')}</div></div></section>`;
  // Picked (Figma 23747:278579): lead image 860x456 with text on a bottom gradient, three medium cards at 420
  const v7 = () => `<section class="fh hnv hnv7" aria-label="Top Stories"><div class="fhh"><h2>Top Stories News</h2><button class="more" data-go="news">More news${ICON.rightSmall}</button></div>
    <div class="b7">${st(L, 'b7l', `<div class="im" style="background-image:url('img/${L.img}.jpg')"></div><div class="b7tx"><div class="b7top"><span class="cat">${L.cat}</span><h3>${L.t}</h3><p>${L.d}</p></div><div class="b7mt"><span>1h ago</span><span>5m read</span></div></div>`)}
      <div class="mcards">${M.slice(0, 3).map(x => withArt(mCard({ img: x.img, cat: x.cat, t: x.t, meta: ago(x) }), x.art)).join('')}</div></div></section>`;
  const VARIANT = { v7, v1: topStories, v2, v3, v4, v5, v6 };
  W.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('#stage [data-hnt]'); if (!b) return;
    e.stopPropagation(); tab = b.dataset.hnt; const s = b.closest('.hnv5');
    s.querySelectorAll('[data-hnt]').forEach(x => x.setAttribute('aria-selected', x === b)); s.querySelector('[data-hnb]').innerHTML = v5body();
  }, true);
  // Options select (index.html #hnews)
  document.addEventListener('change', e => {
    if (!e.target || e.target.id !== 'hnews') return;
    try { localStorage.setItem('kn_hnews', e.target.value); } catch (x) {}
    tab = 'All';
    if (day() !== 'game' && typeof MOB !== 'undefined') MOB.setPref('day', 'game');
    if (typeof MODE !== 'undefined' && MODE === 'd' && (location.hash || '#home') === '#home' && typeof route === 'function') route();
  });
  const sel = document.getElementById('hnews'); if (sel) sel.value = nv();

  const _home = SCREENS.home;
  SCREENS.home = () => {
    let h = _home(); const m = day();
    if (m === 'game') h = before(h, 'Shows', VARIANT[nv()]());
    h = before(h, 'Minis', sportCluster('afl', m));
    h = before(h, 'Kayo Pay-Per-View', sportCluster('fb', m));
    return h;
  };

  // "More news" opens that sport's News page (same drill-down as the News pills)
  W.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('#stage [data-fhsp]'); if (!b || typeof NAV === 'undefined') return;
    Object.assign(NAV, { sport: b.dataset.fhsp, comp: null, f: null });
  }, true);
})();
