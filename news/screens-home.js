// Home (Figma 22270:35148)
(function () {
  const T = (t = 'Title', d = 'Description') => ({ t, d });
  const RAILS = [
    { title: 'Live & Upcoming', kind: 'live', go: 'match-centre' },
    { title: 'Sports Documentaries', kind: 'live' },
    { title: 'Live Channels', kind: 'livetv', items: [T('Abierto de Inglaterra, SESSION 3', 'Eurosport 1'), T('Tour de Eslovaquia – Etapa 1', 'Eurosport 2'), T('New York Giants at Dallas Cowboys', 'NFL Network: Live 24/7 Coverage'), T('Real Betis – Real Sociedad', 'DAZN LALIGA'), T('Drezen vs Biola', 'Woman La Liga')] },
    { title: 'Replays', kind: 'dur', labels: ['01:12:35', '53:20', '35:55', '02:54:10', '24:30'] },
    { title: 'Shows' },
    { title: 'Supercars The Bend Begins Tomorrow', kind: 'date', labels: ['12 SEP, 16:00', '12 SEP, 11:15', '12 SEP, 09:45', '12 SEP, 15:30', '12 SEP, 14:00'] },
    { title: 'Minis', kind: 'dur', labels: ['01:12:35', '53:20', '24:30', '02:54:10', '35:55'] },
    { title: 'Kayo Shorts' },
    { title: 'Kayo Pay-Per-View' }
  ];
  function tile(r, row, i) {
    const j = i % 5, im = `home_r${(row - 1 + Math.floor(i / 5) * 4) % 9 + 1}_${j + 1}`;
    const it = (r.items && r.items[j]) || T();
    let over = '';
    if (r.kind === 'live') over = `<span class="lbl live tl trim">live</span>`;
    if (r.kind === 'dur') over = `<span class="lbl dur br trim">${r.labels[j]}</span>`;
    if (r.kind === 'date') over = `<span class="lbl date tl trim">${r.labels[j]}</span>`;
    if (r.kind === 'livetv') over = `<span class="shade"></span><span class="lbl live tl trim">live tv</span><span class="left">${ICON.playMobile}<span class="trim">1 hr 21 min left</span></span><span class="prog"><i></i></span>`;
    const act = r.go && i === 0 ? `data-go="${r.go}"` : 'data-soon="1"';
    return `<div class="tile" ${act}><div class="ti" style="background-image:url('img/${im}.jpg')">${over}</div>
      <div class="tt"><span class="t1 trim ell">${esc(it.t)}</span><span class="t2 trim ell">${esc(it.d)}</span></div></div>`;
  }
  function rail(r, row) {
    return `<section class="rail" data-scope><div class="rh"><h2>${esc(r.title)}</h2><div class="rn"><button class="nb sm" disabled aria-label="Previous" data-scroll="-1">${ICON.chevLeftSm}</button><button class="nb sm" aria-label="Next" data-scroll="1">${ICON.chevRightSm}</button></div></div>
      <div class="track" data-track>${Array.from({ length: 10 }, (_, i) => tile(r, row, i)).join('')}</div></section>`;
  }
  SCREENS.home = () => `
    ${header('home', true)}
    <div class="hero">
      <div class="img" style="background-image:url('img/home_hero.jpg')"></div>
      <div class="ct">
        <div class="side"><button class="nb" aria-label="Previous">${ICON.chevLeftMd}</button></div>
        <div class="main"><div class="cw">
          <div class="stack"><div><h1>AFL 360</h1><p>Monday: It’s Coaches Night, with Gerard and Garry Joined by Bulldogs premiership coach Luke Bereridge at the desk, and Adam Kingsley from GWS Giants</p></div>
          <button class="cta" data-soon="1">${ICON.play}<span class="trim">Watch</span></button></div>
          <div class="dots"><i class="on"></i><i></i><i></i></div></div></div>
        <div class="side r"><button class="nb" aria-label="Next">${ICON.chevRightMd}</button></div>
      </div>
    </div>
    <div class="rails" style="margin-top:20px">
      ${RAILS.slice(0, 7).map((r, i) => rail(r, i + 1)).join('')}
      <div style="margin-top:33px"><div class="feat"><div class="img" style="background-image:url('img/home_feat.jpg')"><div class="cw">
        <div class="kv">${ICON.kayoWhite}</div>
        <div><h2>In The Back Pocket: Finals WK2 Preview</h2><p>The best punting analysis and footy opinions. Nathan Brown, Zach Tuohy, Kate McCarthy &amp; Felix Von Hofe preview the footy action ahead of the weekend.</p></div>
        <button class="cta" data-soon="1" style="margin-top:4px">${ICON.play}<span class="trim">Watch now</span></button>
        <div class="dots neutral" style="padding-left:12px"><i class="on"></i><i></i><i></i></div></div></div></div>
      ${rail(RAILS[7], 8)}</div>
      ${rail(RAILS[8], 9)}
    </div>
    ${footer()}`;
})();
