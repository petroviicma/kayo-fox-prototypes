// Match Centre (Figma 22316:40377)
(function () {
  // Ticker on the Match Centre: real fixtures with their own crests (every card opens that match's Match Centre)
  const MC_TICKS = window.MC_TICKS = [
    { g: 'AFL', cards: [{ st: 'Today', tm: '19:40', a: ['COL', '-', 'ml_col'], b: ['PTA', '-', 'ml_port'], pre: 1 }] },
    { g: '', cards: [{ live: 1, tm: 'Q2', a: ['GWS', '41', 'ml_gws'], b: ['SYD', '38', 'mb_swans'] }] },
    { g: '', cards: [{ st: 'Tomorrow', tm: '16:35', a: ['GCS', '-', 'ml_gcs'], b: ['ADE', '-', 'rc_ade'], pre: 1 }, { live: 1, tm: 'Q3', a: ['BRI', '36', 'tm_lions', 1], b: ['GEE', '29', 'tm_gee', 1], sel: 1 }] },
    { g: 'Football', cards: [{ live: 1, tm: '‘62', a: ['ARS', '1', 'ml_ars'], b: ['MCI', '0', 'ml_mci'] }, { st: 'Today', tm: '20:00', a: ['TOT', '-', 'ml_tot'], b: ['AVL', '-', 'ml_avl'], pre: 1 }, { st: '08 Jul', won: 'RMA WON', a: ['RMA', '2', 'ml_rma', 1], b: ['BAY', '1', 'ml_bay', 0, 1] }] }
  ];
  const btn = (t, go, ico = ICON.chevRightMd) => `<button class="pbtn" ${go ? `data-go="${go}"` : 'data-soon="1"'}><span class="trim">${t}</span>${ico}</button>`;
  const TABS = ['Summary', 'Team Stats', 'Player Stats', 'Timeline', 'Line-ups'];
  // Placeholder player headshots: silhouette in club guernsey until real photos are supplied
  const avatar = (team, n) => { const g = team === 'Geelong', bgc = g ? '#002b5c' : '#7a1035', skin = ['#e0b08c', '#c98f6a', '#f0c7a4', '#b9805c'][n.length % 4], hair = ['#3b2a20', '#1f1712', '#6b4a2b', '#2c2c2c'][n.length % 4];
    const body = g ? `<path d="M6 40c1-8 7-12 14-12s13 4 14 12z" fill="#0b2a5e"/><path d="M7.5 35h25M9 31.5h22" stroke="#fff" stroke-width="2.2"/>` : `<path d="M6 40c1-8 7-12 14-12s13 4 14 12z" fill="#7d1a3d"/><path d="M14 28.6 20 36l6-7.4" fill="none" stroke="#f2b51b" stroke-width="2.4"/><path d="M8.5 33.5 13 30M31.5 33.5 27 30" stroke="#1b3f8f" stroke-width="2.2"/>`;
    return `<svg class="pav" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="20" fill="${bgc}"/><clipPath id="c${n}${g}"><circle cx="20" cy="20" r="20"/></clipPath><g clip-path="url(#c${n}${g})">${body}<rect x="17" y="21" width="6" height="7" rx="2" fill="${skin}"/><ellipse cx="20" cy="16" rx="6.6" ry="7.6" fill="${skin}"/><path d="M13.3 15c-.4-5 2.6-7.8 6.7-7.8s7.3 2.6 6.8 7.6c-1-2.6-3.4-3.8-6.8-3.8s-5.8 1.4-6.7 4z" fill="${hair}"/></g></svg>`; };
  // Player headshots supplied by design (Geelong: 1,2,4 · Brisbane: 3,5); mapped in order of appearance
  const FACE = { Cameron: 1, Holmes: 2, Dangerfield: 4, Hipwood: 3, Rayner: 5, Ashcroft: 3 };
  const face = n => `<img class="pav" src="img/pf_${FACE[n]}.jpg" alt="">`;
  const players = (title, rows) => `<div class="pcol"><div class="pct">${title}</div>${rows.map(([i, n, t, v]) => `
    <div class="prow">${face(n)}<span class="pn"><span><span style="font-weight:400">${i}</span> ${n}</span><span class="pt">${t}</span></span><span class="pv">${v}</span></div>`).join('')}</div>`;
  const tl = (q, t, h, d) => `<div class="tle"><div class="tlq"><b>${q}</b><span>${t}</span></div><img src="img/av_max.png" alt=""><div class="tlt"><b>${h}</b><span>${d}</span></div></div>`;
  const h2h = (a, l, b) => { const tot = a + b; return `<div class="h2r"><div class="h2v"><span>${a}</span><b>${l}</b><span>${b}</span></div><div class="h2b"><i class="l" style="width:calc((100% - 8px) * ${(a / tot).toFixed(4)})"></i><i class="r" style="width:calc((100% - 8px) * ${(b / tot).toFixed(4)})"></i></div></div>`; };
  const recent = (a, b, cv) => `<div class="scard2"><div class="smeta"><div class="ml"><span class="trim">Sport</span><span class="sdot"></span><span class="trim">ANZ Stadium</span></div><span class="ftpill trim">Full Time</span></div>
    <div class="sbody"><div class="steams">${[a, b].map(([n, s, lg]) => `<div class="srow"><span class="sn"><img src="img/${lg}.png" alt=""><span class="trim">${n}</span></span><span class="ss">${s}</span></div>`).join('')}</div>
      <div class="scv" ${bg('sc_cv_' + cv)}><span class="mini g">${ICON.daznPlay.replace('fill="white"', 'fill="#080E12"')}<span class="trim">Mini</span></span></div></div>
    <div class="sbtns"><button class="sbtn on" data-go="match-centre"><span class="trim">Match Center</span></button><button class="sbtn g" data-go="video"><span class="trim">Full Replay</span>${ICON.arrowUpRight.replace('#FAFAFA', '#080E12')}</button></div></div>`;
  SCREENS['match-centre'] = () => `${header('video')}
    ${ticker('AFL', MC_TICKS)}
    <div class="col" style="margin-top:16px">${scoreHero({ size: 'd', st: 'live', meta: ['AFL', 'Round 10', 'GMHBA Stadium'], a: { n: 'Geelong Cats', ab: 'GEE', rec: '15-5', logo: 'img/ml_gee.png', col: '#1c3c63' }, b: { n: 'Brisbane Lions', ab: 'BRI', rec: '14-6', logo: 'img/ml_bri.png', col: '#a30046' }, sa: 29, sb: 36, chip: 'Live Q3', clock: '18:42' })}</div>
    <div class="mtabs" role="tablist">${TABS.map((t, i) => `<button role="tab" aria-selected="${i === 0}" class="mtab${i === 0 ? ' on' : ''}">${t}</button>`).join('')}</div>
    <div class="col" style="padding:20px 0"><div class="sumc">
      <div class="sl"><b class="trim" style="height:32px;display:flex;align-items:center">Summary</b>
        <div class="st2"><span><img src="img/tm_gee.png" alt="">Geelong Cats</span><span><img src="img/tm_lions.png" alt="">Brisbane Lions</span></div></div>
      ${[['Q1', '2.3 ', '15', '1.6 ', '12'], ['Q2', '5.6 ', '36', '4.5 ', '29'], ['Q3', '5.6 ', '36', '4.5 ', '29']].map(([q, a, ap, b, bp]) => `<div class="sq"><span class="qh">${q}</span><span>${a}<b>(${ap})</b></span><span>${b}<b>(${bp})</b></span></div>`).join('')}
      <i class="win"></i></div></div>
    <section class="col rail mcr" data-scope style="padding:20px 0"><div class="rh"><h2>Highlights</h2><div class="rn"><button class="nb" disabled aria-label="Previous" data-scroll="-1">${ICON.chevLeftMd}</button><button class="nb" aria-label="Next" data-scroll="1">${ICON.chevRightMd}</button></div></div>
      <div class="track" data-track>${[['Bailey Goal', 1, '00:42'], ['Blicavs Goal', 2, '00:38'], ['Rayner Mark', 3, '00:21'], ['Bailey Goal', 4, '00:45'], ['Cameron Goal', 3, '00:33'], ['Hipwood Mark', 2, '00:19'], ['Holmes Goal', 4, '00:40'], ['Ashcroft Goal', 1, '00:36']].map(([t, i, d]) => `<div class="tile" data-go="video"><div class="ti vcov" ${bg('mc_hl' + i)}><span class="vpl">${ICON.daznPlay}</span><span class="vdu">${d}</span></div><div class="tt"><span class="t1 trim ell">${t}</span><span class="t2 trim ell">Brisbane</span></div></div>`).join('')}</div></section>
    <div class="col" style="padding:20px 0"><img src="img/mc_wp.jpg" alt="Win probability chart: Geelong Cats 95%" style="width:100%;height:auto"></div>
    <div class="col" style="padding:20px 0"><div class="wcard" style="padding:20px 16px 16px">
      <div class="wh"><h3>Top Players</h3>${btn('Player Stats')}</div>
      <div class="pgrid">${players('Goals', [['J', 'Cameron', 'Geelong', 5], ['E', 'Hipwood', 'Brisbane', 4], ['M', 'Holmes', 'Geelong', 5]])}${players('Disposals', [['P', 'Dangerfield', 'Geelong', 30], ['C', 'Rayner', 'Brisbane', 26], ['W', 'Ashcroft', 'Brisbane', 21]])}${players('Marks', [['P', 'Dangerfield', 'Geelong', 9], ['C', 'Rayner', 'Brisbane', 4], ['W', 'Ashcroft', 'Brisbane', 3]])}</div></div></div>
    <div class="col two" style="padding:20px 0">
      <div class="wcard"><div class="wh"><h3>Super Saturday Live</h3>${btn('AFC Live Blog', 'article')}</div>
        <div class="blog"><img src="img/av_max.png" alt=""><div><div class="bb"><b>Max Laughton</b><span>Welcome to Super Saturday live on Fox. We’ve got a blockbuster schedule today: We’re following Collingwood and Carlton at the ‘G, while the Cats and Lions are getting ready to go head to head at GMHBA.</span></div><span class="ago">1 min ago</span></div></div></div>
      <div class="adk"><div class="img" ${bg('mc_ad')}></div><div class="lk"><b>Live now on Kayo Sports.</b><button class="wl" data-soon="1"><span class="trim">Watch Live</span>${ICON.arrowUpRight}</button></div></div>
    </div>
    <div class="col two" style="padding:20px 0;align-items:start">
      <div class="wcard tlc"><div class="wh"><h3>Timeline</h3>${btn('Full Timeline')}</div>
        ${tl('Q2', '29:30', 'End of Second Quarter', 'With both teams scoring 5.6 (36), it is the first time this season, in 216 matches, that scores have been tied at half-time.')}
        ${tl('Q2', '29:30', 'GOAL', 'Patrick Dangerfield')}${tl('Q2', '29:30', 'GOAL', 'Will Ashcroft')}
        ${tl('Q2', '29:30', 'Max Laughton', 'Another two quick goals to Geelong has the lines on the ropes. Can they steady the ship?')}
        ${tl('Q2', '29:30', 'GOAL', 'Jeremy Cameron')}${tl('Q2', '29:30', 'GOAL', 'Max Holmes')}${tl('Q2', '29:30', 'GOAL', 'Max Holmes')}</div>
      <div style="display:flex;flex-direction:column;gap:24px">
        <div class="wcard"><div class="wh"><h3>Head-to-Head</h3>${btn('Team Stats')}</div>
          <div class="h2"><div class="h2t"><span>GEEL</span><span>BRIS</span></div>${h2h(336, 'Disposals', 376)}${h2h(60, 'Inside 50s', 47)}${h2h(38, 'Clearances', 37)}${h2h(11, 'Marks', 3)}${h2h(35, 'Free Kicks', 10)}</div></div>
        <div class="wcard" style="padding-bottom:16px"><div class="wh"><h3>Live Ladder</h3>${btn('Full Ladder')}</div>
          <div class="lad"><div class="lh"><span>Pos</span><span>Team</span><span>P</span><span>Pts</span><span>%</span></div>
            <div class="lr"><i style="background:#2f6fe8"></i><b>4</b><img src="img/tm_lions.png" alt=""><span class="dk">Brisbane <em class="dn">${ICON.chevDown}</em></span><span class="dk">23</span><span class="dk">68</span><span class="dk">190.5</span></div>
            <div class="lr"><i style="background:#f26b0f"></i><b>6</b><img src="img/tm_gee.png" alt=""><span class="dk">Geelong <em class="up">${ICON.chevDown}</em></span><span class="dk">23</span><span class="dk">48</span><span class="dk">121.4</span></div></div></div>
      </div>
    </div>
    <div class="col" style="padding:20px 0"><div class="wh" style="padding:0 0 16px"><h3>Recent matches</h3>${btn('Full Timeline')}</div>
      <div class="sgrid2">${recent(['Penrith Panthers', '68', 'tm_pen2'], ['Brisbane Broncos', '141', 'tm_bri2'], 1)}${recent(['Warriors', '70', 'tm_war'], ['Bulldogs', '98', 'tm_bul'], 2)}</div></div>
    <div class="col" style="padding:8px 0"><div class="livebar"><span><b>Live now on Kayo Sports.</b> No ad breaks siren to siren.</span><button class="wl" data-soon="1"><span class="trim">Watch Live</span>${ICON.arrowUpRight}</button></div></div>
    <section class="col rail mcr" data-scope style="padding:0 0 16px"><div class="rh" style="height:64px;align-items:center"><h2>Aussie Rules</h2><div class="rn"><button class="nb" disabled aria-label="Previous" data-scroll="-1">${ICON.chevLeftMd}</button><button class="nb" aria-label="Next" data-scroll="1">${ICON.chevRightMd}</button></div></div>
      <div class="track" data-track style="gap:11px">${[['Best marks from Round 1', '12.10'], ['Top tackles from the weekend', '01.20'], ['Goal of the round contenders', '10.07'], ['Best goals from the weekend', '05.30'], ['Round 2 preview: Cats v Lions', '04.45'], ['Inside the Lions rooms', '07.12'], ['Dangerfield on the big win', '03.30'], ['Classic finals moments', '09.05']].map(([t, d], i) => `<div class="tile" data-go="video"><div class="ti vcov" ${bg('mc_v' + (i % 4 + 1))}><span class="vpl">${ICON.daznPlay}</span><span class="vdu">${d}</span></div><div class="tt"><span class="t1 trim ell">${t}</span><span class="t2 trim ell">AFL</span></div></div>`).join('')}</div></section>
    ${cluster(Object.assign({}, AFL_CLUSTER, { bare: 1, rel: null }))}
    <div class="col adlb"><div class="adl trim">Advertisement</div><div class="adimg" ${bg('ad_binge_w')} data-soon="1"></div></div>
    ${footer()}`;
  document.addEventListener('click', e => {
    const t = e.target.closest('.mtab'); if (!t) return;
    t.parentElement.querySelectorAll('.mtab').forEach(x => { x.classList.toggle('on', x === t); x.setAttribute('aria-selected', x === t); });
    if (t.textContent !== 'Summary') toast(`${t.textContent} view is not designed yet`);
  });
})();
