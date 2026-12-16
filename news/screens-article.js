// Article page (Figma 22304:73054)
const paras = a => a.map(t => `<p>${t}</p>`).join('');
const share = () => `<div class="ashr"><span>Share</span><button aria-label="Copy link" data-soon="1">${ICON.link}</button><button aria-label="Share on Facebook" data-soon="1">${ICON.facebook}</button><button aria-label="Share on X" data-soon="1">${ICON.x}</button></div>`;
const adBlock = (k, h) => `<div class="aad"><span>Advertisement</span><a class="img" style="height:${h}px;background-image:url('img/${k}.jpg')" data-soon="1" aria-label="Advertisement"></a></div>`;
const TAIL = ['If what Tindall says is true, it suggests this was either masterminded by Lomax _ or his agent _ who approached R360, knowing Lomax still had three years to run on his existing Parramatta deal.', 'Taking that into account, I can’t believe the game is even considering letting him back in 2026.', 'Surely Lomax needs to take accountability for his actions, or he should take it up with his agent Clinton Schifcofske. But the NRL cannot possibly abandon Parramatta and their fans, while giving a rival club as powerful as the Storm a leg-up. And it wouldn’t matter if it was the Storm, the Tigers or the Broncos.'];
const END = ['Surely a contract must stand for something in our game.', 'The NRL is hoping the Storm and the Eels can come to a resolution and work out a deal that is acceptable for both clubs. But if that doesn’t happen, Lomax should not be allowed back any time soon.', 'Even though R360 is on the backburner for now, there is every chance it could remerge following the Rugby World Cup at the end of 2027. The NRL has talked tough with its threat of 10-year bans.', 'The time has come to walk the walk.'];

SCREENS.article = () => `${header('news')}
  <article class="art">
    <div class="ah"><span class="eb">NRL</span><span class="sb">McLaren as top favorite</span>
      <h1>Inside fiery NRL meeting as clubs turn on Storm over Lomax plot: Crawls</h1>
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
    <section class="relx"><h2>Related news</h2>${[['Formula 1', 'Charles Leclerc signs new Ferrari contract to remain with team beyond 2024 Formula 1 season', 'DAZN.com'], ['Motor sport', 'Wild 2025 rider market is adding early pressure', 'Motorsport'], ['Formula 1', 'Jürgen Klopp announces decision to step down as Liverpool manager', 'Motorsport'], ['Formula 1', 'Haas set date for 2024 reveal as car launch season edges closer', 'DAZN.com'], ['Formula 1', "Mercedes 'confrontation' predicted, lost Lewis Hamilton replacement", 'Motorsport']].map(([c, t, s], i) => `
      <div class="rx" data-go="article"><div class="tx"><div><span class="cat">${c}</span><h4>${t}</h4></div><div class="meta"><span class="s">${ICON.dazn}<span>${s}</span></span><span class="d">0m ago</span></div></div><div class="img" ${bg(`ar_${5 + i}`)}></div></div>`).join('')}</section>
  </article>
  ${footer()}`;
