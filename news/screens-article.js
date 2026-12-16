// Article page (Figma 22304:73054)
const paras = a => a.map(t => `<p>${t}</p>`).join('');
const share = () => `<div class="ashr"><span>Share</span><button aria-label="Copy link" data-soon="1">${ICON.link}</button><button aria-label="Share on Facebook" data-soon="1">${ICON.facebook}</button><button aria-label="Share on X" data-soon="1">${ICON.x}</button></div>`;
const adBlock = (k, h) => `<div class="aad"><span>Advertisement</span><a class="img" style="height:${h}px;background-image:url('img/${k}.jpg')" data-soon="1" aria-label="Advertisement"></a></div>`;
const TAIL = ['If what Tindall says is true, it suggests this was either masterminded by Lomax _ or his agent _ who approached R360, knowing Lomax still had three years to run on his existing Parramatta deal.', 'Taking that into account, I can’t believe the game is even considering letting him back in 2026.', 'Surely Lomax needs to take accountability for his actions, or he should take it up with his agent Clinton Schifcofske. But the NRL cannot possibly abandon Parramatta and their fans, while giving a rival club as powerful as the Storm a leg-up. And it wouldn’t matter if it was the Storm, the Tigers or the Broncos.'];
const END = ['Surely a contract must stand for something in our game.', 'The NRL is hoping the Storm and the Eels can come to a resolution and work out a deal that is acceptable for both clubs. But if that doesn’t happen, Lomax should not be allowed back any time soon.', 'Even though R360 is on the backburner for now, there is every chance it could remerge following the Rugby World Cup at the end of 2027. The NRL has talked tough with its threat of 10-year bans.', 'The time has come to walk the walk.'];

const lomaxPage = (h1) => `${header('news')}
  <article class="art">
    <div class="ah"><span class="eb">NRL</span><span class="sb">McLaren as top favorite</span>
      <h1>${h1 || 'Inside fiery NRL meeting as clubs turn on Storm over Lomax plot: Crawls'}</h1>
      <div class="by"><span><b>Mike Stencil</b> from <b>Fox Sports</b></span><span class="d">5m ago<i class="dot3"></i>5m read</span></div></div>
    <div class="img hero" ${bg('ar_0')}></div>
    ${share()}
    <div class="lvb"><span><b>Live now on Kayo Sports.</b> No ad breaks siren to siren.</span><button class="wl" data-go="match-centre">Watch Live${ICON.arrowUpRight}</button></div>
    <div class="body">
      <p class="lead">Melbourne Storm have come under heavy fire from rival clubs over their pursuit of Zac Lomax.</p>
      ${paras(['One club boss even declared at Wednesday’s chief executives’ conference that Lomax’s decision to quit Parramatta was no different to when Sonny Bill Williams walked out on the Bulldogs.', 'It came to a head when Storm chief executive Justin Rodski faced significant backlash as he tried to make a case why Lomax should be allowed to join his third club in as many years.'])}
      <a class="img bnr" style="background-image:url('img/ad_binge_w.jpg')" data-soon="1" aria-label="Advertisement: Every game live on Kayo"></a>
      <h2>The decision was made</h2>
      ${paras(['I’m told rival club bosses in attendance were unanimous that the NRL must back the Eels and not allow Lomax to join the Storm in 2026 unless it is done with Parramatta’s full blessing.', 'South Sydney’s Blake Solly made a particularly good point when he likened Lomax’s decision to quit Parramatta with three years remaining on his contract to when SBW controversially exited Canterbury in 2008.', 'Let’s remember Sonny Bill was out of the game for five years before he <a href="#article" data-soon="1">returned with the Roosters in 2013</a>.'])}
      <figure class="vid" data-go="video"><div class="img" ${bg('ar_2')}><span class="pbig">${ICON.icoPlay}</span></div><figcaption>NRL CEO's Clash with rules change</figcaption></figure>
      ${paras(['Gorden Tallis was another player who had to sit out a season during the Super League War when he left St George for the Broncos.', 'But now there are calls to let Lomax back immediately, regardless of if the Eels oppose it, just because the rebel rugby comp R360 fell over.', 'It absolutely stinks.', 'No one is saying Lomax should not be allowed to go off and have a crack at rugby either in Australia or overseas if that is his desire.', 'But if the NRL surrender on this then they may as well rip up every contract and make it a free-for-all for any player (or their agent) who want to wiggle out of an existing deal down the track if the grass looks greener elsewhere.'])}
      <figure class="cap"><div class="img" ${bg('ar_3')}><span class="src">Source: Supplied</span></div><figcaption>Zac Lomax’s future is up in the air.</figcaption></figure>
      <h2>What happen’s next?</h2>
      ${paras(['It would also infuriate fans across the game to see Lomax turn up at a top club like the Storm this year on a reduced salary.', 'And while Rodski argued during Wednesday’s meeting that the Storm wouldn’t have an issue if another club wanted to sign Ryan Papenhuyzen, the big difference is the Storm didn’t put any conditions in Papenhuyzen’s release.', 'Parramatta did.'])}
      <div class="bet"><div class="bt">Round 18</div><div class="bc">
        <div class="smeta small"><div class="ml"><span>Sport</span><span class="sdot"></span><span>2.30PM</span><span class="sdot"></span><span>ANZ Stadium</span></div>${PBBTN}</div>
        <div class="bts">${[['tm_pen', 'Penrith Panthers'], ['tm_bri', 'Brisbane Broncos']].map(([l, n]) => `<div class="btr"><span class="sn"><img src="img/${l}.png" alt="">${n}</span><span>$5.00</span></div>`).join('')}</div>
        <button class="sbtn" data-go="match-centre">Match Center</button></div></div>
      ${paras(['The condition stipulated was that Lomax could not play for another NRL club until 2029 unless the Eels grant him permission to do so.', 'The mail is the Eels might be willing to release Lomax provided they get the right deal in return. Jack Howarth’s name has been mentioned as part of a potential swap, while the suggestion is the Eels would also want some money on top of that.'])}
      ${adBlock('ad_binge_w', 315)}
      ${paras(['Otherwise, it could end up in legal stoush some want to suggest could be a restraint of trade.', 'This is where the clubs want the NRL to back Parra to the hilt if that eventuates.', 'What also makes the case against letting Lomax back immediately even stronger was comments from R360 boss Mike Tindall this week.', 'Tindall was quoted in The Australian saying R360 “didn’t target anyone”.'])}
      <h2>Who else has spoken about this international future?</h2>
      ${paras([...TAIL, ...END])}
      ${adBlock('ad_binge_w', 315)}
      ${paras(['In addition to Formula 1, DAZN\'s offer also includes LALIGA EA SPORTS (5 matches over 35 days), MotoGP, Premier League and much more. Discover all our rights <a href="#article" data-soon="1">here</a>!'])}
      ${paras(TAIL)}
      <div class="nl"><h3>Your Home of Sport</h3><p class="nls">Subscribe to the Fox Sports Sportsmail Newsletters - get the highlights</p>
        <input type="email" placeholder="Email" aria-label="Email"><p class="nld">By registering you are agree to our <u>Terms</u>, <u>Privacy Policy</u> and <u>Collection Statement</u>.</p>
        <button class="nlb" data-soon="1">Subscribe</button></div>
      ${paras(END)}
    </div>
    ${share()}
    ${relatedX('lomax')}
  </article>
  ${footer()}`;


// D24: data-driven article page (same layout as the Lomax article). Stories live in content-articles.js (KART).
function relatedX(id) {
  const a = window.KART && KART.get(id); if (!a) return '';
  return `<section class="relx"><h2>Related news</h2>${KART.related(a, 5).map(r => `
      <div class="rx" data-go="article" data-art="${r.id}"><div class="tx"><div><span class="cat">${r.eb}</span><h4>${r.t}</h4></div><div class="meta"><span class="s">${ICON.dazn}<span>Kayo</span></span><span class="d">${r.ago || '1h ago'}</span></div></div><div class="img" ${bg(r.img)}></div></div>`).join('')}</section>`;
}
function nextFixture(n) {
  return `<div class="bet"><div class="bt">${n.t}</div><div class="bc">
        <div class="smeta small"><div class="ml">${n.meta.map(m => `<span>${m}</span>`).join('<span class="sdot"></span>')}</div>${PBBTN}</div>
        <div class="bts">${n.teams.map(([l, nm, o]) => `<div class="btr"><span class="sn"><img src="img/${l}.png" alt="">${nm}</span><span>${o}</span></div>`).join('')}</div>
        <button class="sbtn" data-go="${n.go || 'match-centre'}">Match Center</button></div></div>`;
}
function storyPage(a) {
  const pos = a.pos ? `;background-position:${a.pos}` : '';
  return `${header('news')}
  <article class="art" data-kart="${a.id}">
    <div class="ah"><span class="eb">${a.eb}</span>${a.sb ? `<span class="sb">${a.sb}</span>` : ''}
      <h1>${a.t}</h1>
      <div class="by"><span><b>${a.by}</b> from <b>Kayo Sports</b></span><span class="d">${a.ago}<i class="dot3"></i>${a.read}</span></div></div>
    <div class="img hero" style="background-image:url('img/${a.img}.jpg')${pos}"></div>
    ${share()}
    <div class="lvb"><span><b>Live now on Kayo Sports.</b> No ad breaks siren to siren.</span><button class="wl" data-go="match-centre">Watch Live${ICON.arrowUpRight}</button></div>
    <div class="body">
      <p class="lead">${a.lead}</p>
      ${paras(a.p1)}
      <a class="img bnr" style="background-image:url('img/ad_binge_w.jpg')" data-soon="1" aria-label="Advertisement: Every game live on Kayo"></a>
      <h2>${a.h2a}</h2>
      ${paras(a.p2)}
      ${a.fig ? `<figure class="cap"><div class="img" ${bg(a.fig[0])}><span class="src">Source: Supplied</span></div><figcaption>${a.fig[1]}</figcaption></figure>` : ''}
      ${paras(a.p3)}
      ${a.next ? nextFixture(a.next) : ''}
      ${adBlock('ad_binge_w', 315)}
      ${a.h2b ? `<h2>${a.h2b}</h2>` : ''}
      ${paras(a.p4 || [])}
    </div>
    ${share()}
    ${relatedX(a.id)}
  </article>
  ${footer()}`;
}
SCREENS.article = () => {
  const a = window.KART && KART.get(window.CUR_ART);
  if (!a || a.native) return lomaxPage(a && a.t);
  return storyPage(a);
};
