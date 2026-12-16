// Home (Figma 22270:35148)
(function () {
  const T = (t = 'Title', d = 'Description') => ({ t, d });
  // Real titles per tile image (restored 16 Dec). sp = sport, used by the video player to pick a poster.
  const HT = {
    r1_1: ['Get Up', 'ESPN, Weekdays'], r1_2: ['Fan Zone', 'Kayo Originals'], r1_3: ['Tigers vs Astros', 'MLB, Game 3', 'MLB'], r1_4: ['First Take', 'ESPN, Weekdays'], r1_5: ['Swans vs Cats', 'AFL, Round 10', 'AFL'],
    r2_1: ['Ireland vs Wales', 'Six Nations', 'Rugby'], r2_2: ['Las Palmas vs Celta Vigo', 'LaLiga, Matchday 14', 'Football'], r2_3: ['Melbourne Summer Series', 'Tennis, Day 2', 'Tennis'], r2_4: ['Lakers vs Pistons', 'NBA, Regular Season', 'NBA'], r2_5: ['Hurricanes vs Blue Jackets', 'NHL, Regular Season', 'NHL'],
    r3_1: ['World Snooker Championship', 'Snooker, Round 1', 'Snooker'], r3_2: ['UCI Europe Tour', 'Cycling, Stage 4', 'Cycling'], r3_3: ['Giants vs Cowboys', 'NFL, Week 12', 'NFL'], r3_4: ['Real Betis vs Real Sociedad', 'LaLiga, Matchday 14', 'Football'], r3_5: ['Atlético Madrid vs Real Madrid', 'Liga F, Matchday 9', 'Football'],
    r4_1: ['NRL Tonight', 'Fox League', 'NRL'], r4_2: ['First Crack', 'Fox Footy', 'AFL'], r4_3: ['Footy Shorts', 'AFL, Kayo Shorts', 'AFL'], r4_4: ['Sea Eagles vs Knights', 'NRL, Round 9', 'NRL'], r4_5: ['Bears vs Vikings', 'NFL, Week 12', 'NFL'],
    r5_1: ['The Paper', 'Episodes 1 and 2'], r5_2: ['The Fan', 'Fox Footy', 'AFL'], r5_3: ['NRL 360', 'Fox League', 'NRL'], r5_4: ['Get ’Em Onside', 'Sportsbet, Weekly'], r5_5: ['Saving Kalannie', 'Documentary'],
    r6_1: ['The Formation Lap', 'Supercars, The Bend', 'Supercars'], r6_2: ['Supercars Features', 'The Bend history in SA', 'Supercars'], r6_3: ['Dark Horse', 'Trailer'], r6_4: ['First Crack', 'Fox Footy', 'AFL'], r6_5: ['AFL Tonight', 'Fox Footy', 'AFL'],
    r7_1: ['In The Back Pocket', 'AFL, Sportsbet', 'AFL'], r7_2: ['Kayo Mini: Supercars', 'Supercars, Race 2', 'Supercars'], r7_3: ['Swans vs Cats', 'AFL, Round 10', 'AFL'], r7_4: ['NRLW on Fox', 'Fox League', 'NRL'], r7_5: ['Tigers vs Astros', 'MLB, Game 3', 'MLB'],
    r8_1: ['Finals Footy on Fox League', 'NRL Finals', 'NRL'], r8_2: ['Josh Giddey: Year One', 'ESPN on Kayo', 'NBA'], r8_3: ['Top Plays: AFL Finals Week 1', 'AFL, 2025', 'AFL'], r8_4: ['Dark Horse', 'Trailer'], r8_5: ['Fletch and Hindy', 'Lunch with the Montoyas']
  };
  ['1', '2', '3', '4', '5'].forEach(j => { HT['r9_' + j] = HT['r1_' + j]; });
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
    const h = HT[im.slice(5)], it = (r.items && r.items[j]) || (h ? T(h[0], h[1]) : T()), sp = h && h[2] ? ` data-sp="${h[2]}"` : ' data-sp=""';
    let over = '';
    if (r.kind === 'live') over = `<span class="lbl live tl trim">live</span>`;
    if (r.kind === 'dur') over = `<span class="lbl dur br trim">${r.labels[j]}</span>`;
    if (r.kind === 'date') over = `<span class="lbl date tl trim">${r.labels[j]}</span>`;
    if (r.kind === 'livetv') over = `<span class="shade"></span><span class="lbl live tl trim">live tv</span><span class="left">${ICON.playMobile}<span class="trim">1 hr 21 min left</span></span><span class="prog"><i></i></span>`;
    const act = r.go && i === 0 ? `data-go="${r.go}"` : 'data-soon="1"';
    return `<div class="tile" ${act}${sp}><div class="ti" style="background-image:url('img/${im}.jpg')">${over}</div>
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
