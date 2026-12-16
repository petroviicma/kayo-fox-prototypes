// Desktop Video player page (#watch) with the collapsible Matchday panel.
// Page: Figma XJUAhj4ulNggeSjauFIXOH 23584:254805 (expanded) / 23584:258284 (collapsed).
// Player: Figma 2bN0vw4pT4RmUZql0qUviW 23067:236419 (VOD playing, shown on hover) + 23067:236540 (volume hover).
// Matchday panel widgets: NRL Match Centre (Figma 22549:524391, inside 22346:236655), sized for the 375px side panel.
// Also wires every desktop video tile / play affordance to the player (D1, D7, D15, D20) and makes active pill tabs green.
(function () {
  const W = window;
  const stage = () => document.getElementById('stage');
  const stop = e => { e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); };
  const isWatch = () => (location.hash || '').split('?')[0] === '#watch';

  // ---------- icons (drawn to the Figma player icon set; Figma asset URLs are not reachable from the build) ----------
  const sv = (w, h, b, vb) => `<svg width="${w}" height="${h}" viewBox="${vb || `0 0 ${w} ${h}`}" fill="none" aria-hidden="true">${b}</svg>`;
  const C = '#F9FAFA';
  const I = {
    pause: sv(24, 24, `<rect x="5" y="3.5" width="4.5" height="17" rx="1" fill="${C}"/><rect x="14.5" y="3.5" width="4.5" height="17" rx="1" fill="${C}"/>`),
    play: sv(24, 24, `<path d="M6.5 4.3c0-.8.87-1.28 1.54-.85l12.1 7.7c.62.4.62 1.3 0 1.7l-12.1 7.7c-.67.43-1.54-.05-1.54-.85z" fill="${C}"/>`),
    back10: sv(24, 24, `<path d="M4.6 9.2A8 8 0 1 1 4 12.9" stroke="${C}" stroke-width="1.6" stroke-linecap="round"/><path d="M3.4 5.2v4.6H8" stroke="${C}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><text x="12.2" y="15.3" text-anchor="middle" font-family="DAZN Oscine, sans-serif" font-weight="700" font-size="7.4" fill="${C}">10</text>`),
    fwd10: sv(24, 24, `<path d="M19.4 9.2A8 8 0 1 0 20 12.9" stroke="${C}" stroke-width="1.6" stroke-linecap="round"/><path d="M20.6 5.2v4.6H16" stroke="${C}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><text x="11.8" y="15.3" text-anchor="middle" font-family="DAZN Oscine, sans-serif" font-weight="700" font-size="7.4" fill="${C}">10</text>`),
    vol: sv(24, 24, `<path d="M3.5 9.2h3.3l4.6-3.9c.5-.4 1.2-.05 1.2.6v12.2c0 .65-.7 1-1.2.6l-4.6-3.9H3.5a.8.8 0 0 1-.8-.8V10a.8.8 0 0 1 .8-.8z" stroke="${C}" stroke-width="1.6" stroke-linejoin="round"/><path d="M15.6 9.1a4.2 4.2 0 0 1 0 5.8M18.2 6.6a7.8 7.8 0 0 1 0 10.8" stroke="${C}" stroke-width="1.6" stroke-linecap="round"/>`),
    mute: sv(24, 24, `<path d="M3.5 9.2h3.3l4.6-3.9c.5-.4 1.2-.05 1.2.6v12.2c0 .65-.7 1-1.2.6l-4.6-3.9H3.5a.8.8 0 0 1-.8-.8V10a.8.8 0 0 1 .8-.8z" stroke="${C}" stroke-width="1.6" stroke-linejoin="round"/><path d="m16 9.5 5 5m0-5-5 5" stroke="${C}" stroke-width="1.6" stroke-linecap="round"/>`),
    cc: sv(24, 24, `<path d="M4.4 3.3h15.2c.9 0 1.6.7 1.6 1.6v10.4c0 .9-.7 1.6-1.6 1.6H9.4l-4.3 3.6c-.4.3-.9 0-.9-.4V17H4.4c-.9 0-1.6-.7-1.6-1.6V4.9c0-.9.7-1.6 1.6-1.6z" stroke="${C}" stroke-width="1.6" stroke-linejoin="round"/><path d="M7 8.4h10M7 11.8h6.5" stroke="${C}" stroke-width="1.6" stroke-linecap="round"/>`),
    full: sv(24, 24, `<path d="M3.5 9V4.3c0-.45.35-.8.8-.8H9M15 3.5h4.7c.45 0 .8.35.8.8V9M20.5 15v4.7c0 .45-.35.8-.8.8H15M9 20.5H4.3a.8.8 0 0 1-.8-.8V15" stroke="${C}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`),
    chevXs: sv(14, 18, `<path d="m5 5 4 4-4 4" stroke="${C}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`),
    chevR16: sv(16, 16, `<path d="m6 3.5 4.5 4.5L6 12.5" stroke="${C}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`),
    chevDown: sv(24, 24, `<path d="m6.5 9.5 5.5 5.5 5.5-5.5" stroke="${C}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`),
    chevDown16: sv(16, 16, `<path d="m4.5 6.3 3.5 3.5 3.5-3.5" stroke="#B3B9BB" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>`),
    // expand-panel (Figma 23584:252019): 16px rounded square, divider at x 15, small chevron
    panel: dir => sv(24, 24, `<rect x="4.9" y="4.9" width="14.2" height="14.2" rx="1.6" stroke="#9EA2A4" stroke-width="1.8"/><path d="M15 4v16" stroke="#9EA2A4" stroke-width="1.8"/>${dir === 'l' ? '<path d="M10.8 9.2 8.2 12l2.6 2.8" stroke="#9EA2A4" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>' : '<path d="M8.4 9.2 11 12l-2.6 2.8" stroke="#9EA2A4" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>'}`),
    share: sv(20, 20, `<path d="M11.2 4.2 17 9.6l-5.8 5.4v-3.2c-4.4-.1-7 1.1-8.6 4 .4-4.9 2.9-7.9 8.6-8.4z" stroke="${C}" stroke-width="1.5" stroke-linejoin="round"/>`),
    bell: sv(20, 20, `<path d="M10 2.8c-2.9 0-5 2.2-5 5v3.3l-1.4 2.3c-.2.35.05.8.45.8h11.9c.4 0 .65-.45.45-.8L15 11.1V7.8c0-2.8-2.1-5-5-5z" stroke="${C}" stroke-width="1.5" stroke-linejoin="round"/><path d="M8 16.4c.3.9 1.05 1.5 2 1.5s1.7-.6 2-1.5" stroke="${C}" stroke-width="1.5" stroke-linecap="round"/>`),
    bellOn: sv(20, 20, `<path d="M10 2.8c-2.9 0-5 2.2-5 5v3.3l-1.4 2.3c-.2.35.05.8.45.8h11.9c.4 0 .65-.45.45-.8L15 11.1V7.8c0-2.8-2.1-5-5-5z" fill="#40F87F" stroke="#40F87F" stroke-width="1.5" stroke-linejoin="round"/><path d="M8 16.4c.3.9 1.05 1.5 2 1.5s1.7-.6 2-1.5" stroke="#40F87F" stroke-width="1.5" stroke-linecap="round"/>`),
    heart: on => sv(24, 24, `<path d="M12 19.6 4.9 12.7a4.4 4.4 0 0 1 0-6.3 4.6 4.6 0 0 1 6.4 0l.7.7.7-.7a4.6 4.6 0 0 1 6.4 0 4.4 4.4 0 0 1 0 6.3z" ${on ? 'fill="#F5245A" stroke="#F5245A"' : `stroke="${C}"`} stroke-width="1.6" stroke-linejoin="round"/>`),
    multi: sv(20, 20, `<rect x="2.6" y="2.6" width="6.4" height="6.4" rx="1" stroke="${C}" stroke-width="1.5"/><rect x="11" y="2.6" width="6.4" height="6.4" rx="1" stroke="${C}" stroke-width="1.5"/><rect x="2.6" y="11" width="6.4" height="6.4" rx="1" stroke="${C}" stroke-width="1.5"/><rect x="11" y="11" width="6.4" height="6.4" rx="1" stroke="${C}" stroke-width="1.5"/>`),
    dots: sv(20, 20, `<circle cx="4.5" cy="10" r="1.5" fill="#B3B9BB"/><circle cx="10" cy="10" r="1.5" fill="#B3B9BB"/><circle cx="15.5" cy="10" r="1.5" fill="#B3B9BB"/>`),
    likeS: sv(24, 24, `<path d="M8.2 10.4 11 4.6c.3-.6 1-.9 1.6-.6 1 .5 1.5 1.6 1.2 2.7l-.6 2.3h4.6c1.2 0 2.1 1.1 1.8 2.3l-1.4 6.1c-.2.9-1 1.5-1.9 1.5H8.2M8.2 10.4v8.5M8.2 10.4H5.3c-.5 0-.8.4-.8.8v6.9c0 .5.4.8.8.8h2.9" stroke="${C}" stroke-width="1.5" stroke-linejoin="round"/>`),
    // reactions (Figma "reactions units"): like, happy, angry
    rHeart: sv(24, 24, `<path d="M12 20.2 4.2 12.6a4.7 4.7 0 0 1 0-6.8 5 5 0 0 1 6.9 0l.9.9.9-.9a5 5 0 0 1 6.9 0 4.7 4.7 0 0 1 0 6.8z" fill="#F5245A"/>`),
    rHappy: sv(24, 24, `<circle cx="12" cy="12.4" r="9.6" fill="#FFC21A"/><path d="M7.4 13.3c.8 2.4 2.5 3.7 4.6 3.7s3.8-1.3 4.6-3.7z" fill="#5A2D0C"/><path d="M7.6 10.4c.5-1.1 1.9-1.1 2.4 0M14 10.4c.5-1.1 1.9-1.1 2.4 0" stroke="#5A2D0C" stroke-width="1.4" stroke-linecap="round"/>`),
    rAngry: sv(24, 24, `<circle cx="12" cy="12" r="9.2" fill="#FF6A2B"/><path d="M7.6 9.2l3 1.4M16.4 9.2l-3 1.4" stroke="#4A1405" stroke-width="1.5" stroke-linecap="round"/><path d="M8.8 16.4c1.8-1.6 4.6-1.6 6.4 0" stroke="#4A1405" stroke-width="1.5" stroke-linecap="round"/>`)
  };

  // ---------- content ----------
  const NRL_DEFAULT = { t: 'Broncos vs Bulldogs', cat: 'NRL', img: 'br_l1', dur: '08:15' };
  const isNRL = c => /\b(NRL|NRLW|Rugby League|State of Origin|Broncos|Bulldogs|Panthers|Storm|Roosters|Eels|Warriors|Cowboys)\b/i.test(`${c.cat} ${c.t}`);
  const RELATED = [['br_l2', 'Mariner celebrates record-breaking run', '02:14'], ['br_rp1', 'Bulldogs vs Broncos: Full replay', '1:34:10'], ['br_bite1', 'Kayo Bite: Bulldogs vs Broncos', '03:05'], ['br_mini1', 'Kayo Mini: Bulldogs vs Broncos', '24:30'],
    ['br_show1', 'Road to the Grand Final', '45:00'], ['sc_cv_5', 'Warriors vs Panthers: Highlights', '08:40'], ['ar_0', 'Brown on the Eels’ road ahead', '05:12'], ['ar_3', 'Eels: Inside the sheds after full time', '06:48']];
  const COMMENTS = [['GoalMachine88', '1 m', 'Unbelievable game tonight! The energy at Suncorp is electric.', 'img/hdr_avatar.png'], ['TryTime_Bris', '46 m', 'Mariner is a freak. That run in the first half was something else', 'B'],
    ['Mateo', '3 h', 'Games like this are why we love the footy', 'M'], ['Jordan', '4 h', 'Bulldogs never gave up, the Kiraz try was quality', 'J'], ['RedHillRay', '5 h', 'Reynolds kicking game controlled the whole second half', 'R'], ['GoalMachine88', '3 d', 'Can’t wait for the rematch!', 'G']];

  const COMMENTS_GEN = [['GoalMachine88', '1 m', 'Unbelievable scenes! The energy is electric.', 'img/hdr_avatar.png'], ['SofaCoach', '46 m', 'Watched this three times already, still not over it', 'S'],
    ['Mateo', '3 h', 'Moments like this are why we love sport', 'M'], ['Jordan', '4 h', 'Both sides left everything out there', 'J'], ['RedHillRay', '5 h', 'Best thing I have seen all week', 'R'], ['GoalMachine88', '3 d', 'Can’t wait for the next one!', 'G']];
  // ---------- context ----------
  const bgUrl = el => { if (!el) return ''; const m = /url\(["']?(?:img\/)?([^"')]+?)\.(?:jpe?g|png)["']?\)/.exec(el.getAttribute('style') || ''); return m ? m[1] : ''; };
  const txt = (root, sel) => { const e = root.querySelector(sel); return e ? e.textContent.trim() : ''; };
  function ctxFrom(el) {
    const imgEl = el.querySelector('.img, .ti, .cv, .scv') || (el.matches('.img, .ti, .cv, .scv') ? el : null);
    let t = txt(el, 'h3') || txt(el, 'h4') || txt(el, '.vt') || txt(el, '.t1');
    let cat = txt(el, '.cat') || txt(el, '.vtx .c') || txt(el, '.tg') || '';
    if (!t || t === 'Title') { const r = el.closest('.rail, .vrow, section'); t = r ? txt(r, 'h2') : ''; }
    const img = bgUrl(imgEl);
    const dur = txt(el, '.vdu') || txt(el, '.du') || txt(el, '.lbl.dur');
    const spEl = el.closest('[data-sp]'); if (spEl) { const d = txt(el, '.t2'); return { t: t || NRL_DEFAULT.t, cat: spEl.dataset.sp || d, sp: spEl.dataset.sp || 'none', img: '', dur: /\d/.test(dur) ? dur.replace('.', ':') : '08:15' }; }
    return { t: t || NRL_DEFAULT.t, cat: cat || (isNRL({ t, cat }) ? 'NRL' : ''), img: img || NRL_DEFAULT.img, dur: /\d/.test(dur) ? dur.replace('.', ':') : '08:15' };
  }
  const getCtx = () => { if (W.CUR_VID) return W.CUR_VID; try { const s = JSON.parse(sessionStorage.getItem('kn_vid') || 'null'); if (s) return s; } catch (e) {} return NRL_DEFAULT; };
  function openWatch(c) {
    W.CUR_VID = c; try { sessionStorage.setItem('kn_vid', JSON.stringify(c)); } catch (e) {}
    if (location.hash === '#watch') route(); else location.hash = 'watch';
    const vp = document.getElementById('vp'); if (vp) vp.scrollTop = 0; W.scrollTo(0, 0);
  }

  // Player posters per sport (images supplied by Marko, 16 Dec). Broncos/Bulldogs keep their own match image.
  const SPV = { NRL: 'vp_nrl', AFL: 'vp_afl', NBA: 'vp_nba', Football: 'vp_football', Rugby: 'vp_rugby', Cricket: 'vp_cricket' };
  // Home tiles carry data-sp: use the matching supplied image, otherwise the dark grey placeholder (no image)
  const poster = c => { if (c.sp) return SPV[c.sp] || ''; const x = `${c.cat || ''} ${c.t || ''}`;
    if (/Broncos|Bulldogs/i.test(x)) return c.img;
    if (/Origin|NRL|Rugby League/i.test(x)) return 'vp_nrl';
    if (/AFL|Aussie/i.test(x)) return 'vp_afl';
    if (/NBA|Basketball/i.test(x)) return 'vp_nba';
    if (/Cricket|Test|BBL|T20|ODI/i.test(x)) return 'vp_cricket';
    if (/Rugby|Wallabies|Super Rugby/i.test(x)) return 'vp_rugby';
    if (/Football|Premier|EPL|LaLiga|Bundesliga|Champions|UCL|Serie A|A-League|Soccer|City|United|Arsenal|Liverpool|Chelsea|Madrid/i.test(x)) return 'vp_football';
    return c.img; };
  // ---------- player (fixture-16:9-video + fixture-backdrop + fs-dsk-footer) ----------
  const secs = d => { const p = String(d).split(':').map(Number); return p.reduce((a, b) => a * 60 + b, 0) || 495; };
  const fmt = (s, long) => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, x = s % 60; return (h || long ? String(h).padStart(2, '0') + ':' : '') + String(m).padStart(2, '0') + ':' + String(x).padStart(2, '0'); };
  function player(c) {
    const tot = secs(c.dur), long = tot >= 3600, at = Math.round(tot * 0.14);
    return `<div class="vpx" data-vp data-tot="${tot}" data-t="${at}" ${poster(c) ? `style="background-image:url('img/${poster(c)}.jpg')"` : 'data-ko'} role="region" aria-label="Video player: ${esc(c.t)}">
      <div class="vpbk"></div>
      <div class="vpf">
        <div class="vptop"><button class="vpk" data-vpa="moments"><span class="trim">Key moments</span>${I.chevXs}</button></div>
        <div class="vps" data-vpa="seek"><i class="tr"></i><i class="pg" style="width:${(at / tot * 100).toFixed(2)}%"></i><b class="kn" style="left:${(at / tot * 100).toFixed(2)}%"></b></div>
        <div class="vpb">
          <div class="vpl3"><div class="vpg">
            <button class="vib" data-vpa="pp" aria-label="Pause">${I.pause}</button>
            <button class="vib" data-vpa="back" aria-label="Back 10 seconds">${I.back10}</button>
            <button class="vib" data-vpa="fwd" aria-label="Forward 10 seconds">${I.fwd10}</button>
            <button class="vvol" data-vpa="mute" aria-label="Mute">${I.vol}<span class="vbar"><i></i><b></b></span></button></div>
            <div class="vts"><span class="trim" data-cur>${fmt(at, long)}</span><span class="trim s">/ ${fmt(tot, long)}</span></div></div>
          <div class="vpg"><button class="vib" data-vpa="cc" aria-label="Subtitles">${I.cc}</button><button class="vib" data-vpa="full" aria-label="Full screen">${I.full}</button></div>
        </div>
      </div>
    </div>`;
  }
  // ---------- Fixture master component/default ----------
  function fixture(c) {
    const nrl = isNRL(c), afl = /\b(AFL|AFLW|Aussie Rules)\b/i.test(`${c.cat}`);
    const badge = nrl ? `<span class="fxb"><img src="img/lg_nrl.png" alt=""></span>` : afl ? `<span class="fxb"><img src="img/lg_afl.png" alt="" style="filter:none"></span>` : `<span class="fxb k">${ICON.daznPlay}</span>`;
    const comp = nrl ? 'NRL Telstra Premiership' : (c.cat || 'Kayo Sports');
    return `<div class="fxm"><h1 class="fxt">${esc(c.t)}</h1>
      <div class="fxr"><div class="wfl">${badge}<span class="fxc">${esc(comp)}</span><button class="fxf" data-vpa="follow"><span class="trim">Follow</span></button></div>
        <div class="fxa"><button class="fxi" data-vpa="share" aria-label="Share">${I.share}</button><button class="fxi" data-vpa="bell" aria-label="Remind me">${I.bell}</button>
          <div class="fxre"><button class="s" data-vpa="like" aria-label="Like">${I.heart(false)}</button><i class="dv"></i><button class="v" data-vpa="reactions"><span class="wrl">${I.rHeart}${I.rHappy}${I.rAngry}</span><span class="trim">2.1K</span>${I.chevDown}</button></div>
          <button class="fxmv" data-vpa="multi">${I.multi}<span class="trim">Multiview</span></button></div></div></div>`;
  }
  const av = (a, i) => a.startsWith('img/') ? `<span class="cav"><img src="${a}" alt=""></span>` : `<span class="cav l" style="--c:${['#1a6fc4', '#7a1035', '#3d4549', '#0b6b3a', '#5a2d82'][i % 5]}"><b>${a}</b></span>`;
  const comments = (L = isNRL(getCtx()) ? COMMENTS : COMMENTS_GEN) => `<div class="cfld"><span class="cav"><img src="img/hdr_avatar.png" alt=""></span><label class="cin"><input type="text" placeholder="Add a comment" aria-label="Add a comment"></label></div>
    <div class="clist">${L.map(([n, ago, t, a], i) => `<div class="cmt">${av(a, i)}<div class="cb2"><div class="wch"><div class="wcx"><div class="cm"><b class="trim">${n}</b><span class="trim">·</span><span class="trim">${ago}</span></div><p>${t}</p></div><button class="cdot" data-vpa="soon" aria-label="More">${I.dots}</button></div>
      <div class="crb"><button class="s" data-vpa="clike" aria-label="Like">${I.likeS}</button><i class="dv"></i><span class="v"><span class="wrl">${I.rHeart}${I.rHappy}${I.rAngry}</span><span class="trim">${[2.1, 1.4, 864, 312, 97, 45][i]}${i < 2 ? 'K' : ''}</span></span>${I.chevDown16}</div></div></div>`).join('')}</div>`;
  const related = () => `<div class="vgrid wrg">${RELATED.map(([k, t, d]) => `<div class="vc"><div class="img vcov" ${bg(k)}><span class="vpl">${ICON.daznPlay}</span><span class="vdu">${d}</span></div><div class="vtx"><h4 class="trim">${t}</h4><span class="c trim">NRL</span></div></div>`).join('')}</div>`;
  const info = c => `<div class="winfo"><p>${isNRL(c) ? 'The Broncos ran in six tries to beat the Bulldogs 36-12 at Suncorp Stadium, with Deine Mariner’s record-breaking run and Adam Reynolds’ kicking game the difference in Round 11.' : `${esc(c.t)}. Watch now on Kayo, with no ad breaks during play.`}</p>
    <dl>${(isNRL(c) ? [['Competition', 'NRL Telstra Premiership'], ['Round', 'Round 11'], ['Venue', 'Suncorp Stadium, Brisbane'], ['Duration', c.dur]] : [['Sport', c.cat || 'Kayo Sports'], ['Duration', c.dur]]).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></div>`;
  const BTABS = [['Comments (134)', 'comments'], ['Related', 'related'], ['More info', 'info']];

  // ---------- Matchday panel (side panel 23584:260317 + FZ tab navigation 23584:260318) ----------
  const BRI = { n: 'Broncos', logo: 'img/tm_bri2.png' }, BUL = { n: 'Bulldogs', logo: 'img/tm_bul.png' };
  const crest = t => `<img class="mdcr" src="${t.logo}" alt="">`;
  const mbtn = t => `<button class="pbtn" data-vpa="soon"><span class="trim">${t}</span>${ICON.chevRightMd}</button>`;
  const prow = ([n, tm, v]) => `<div class="prow">${crest(tm)}<span class="pn"><span>${n}</span><span class="pt">${tm.n}</span></span><span class="pv">${v}</span></div>`;
  const bar = (a, l, b, pct) => { const tot = (parseFloat(a) + parseFloat(b)) || 1, fa = parseFloat(a) / tot, fb = parseFloat(b) / tot; return `<div class="h2r"><div class="h2v"><span>${a}${pct ? '%' : ''}</span><b>${l}</b><span>${b}${pct ? '%' : ''}</span></div><div class="h2b"><i class="l" style="width:calc((100% - 8px) * ${fa.toFixed(4)})"></i><i class="r" style="width:calc((100% - 8px) * ${fb.toFixed(4)})"></i></div></div>`; };
  const STATS = {
    Scoring: [[6, 'Tries', 2], [5, 'Conversions', 2], [1, 'Penalty goals', 0], [0, 'Drop goals', 0], [1, 'Missed conversions', 0], [86, 'Kick success', 100, 1]],
    Attack: [[1782, 'Run metres', 1406], [8, 'Line breaks', 4], [44, 'Tackle breaks', 29], [12, 'Offloads', 9], [612, 'Post contact metres', 498]],
    Defence: [[312, 'Tackles', 368], [21, 'Missed tackles', 44], [91, 'Tackle efficiency', 89, 1], [2, 'Errors', 9]],
    Kicking: [[684, 'Kicking metres', 541], [3, '40/20s', 0], [2, 'Forced drop outs', 1], [4, 'Kicks defused', 2]]
  };
  const PTABS = ['Summary', 'Team Stats', 'Timeline', 'Line-ups', 'Ladder'];
  const ev = (q, t, h, d, tm) => `<div class="tle">${'<div class="tlq"><b>' + q + '</b><span>' + t + '</span></div>'}${tm ? crest(tm) : '<span class="mdwh"></span>'}<div class="tlt"><b>${h}</b><span>${d}</span></div></div>`;
  function pbody(tab) {
    if (tab === 'Team Stats') return `<div class="wcard"><div class="mdst" role="tablist">${Object.keys(STATS).map((k, i) => `<button class="mdsb${i ? '' : ' on'}" data-vpa="stat" data-k="${k}">${k}</button>`).join('')}</div>
      <div class="h2"><div class="h2t"><span>${crest(BRI)}BRI</span><span>BUL${crest(BUL)}</span></div><div data-stats>${STATS.Scoring.map(r => bar(...r)).join('')}</div></div></div>`;
    if (tab === 'Timeline') return `<div class="wcard"><div class="wh"><h3>Timeline</h3>${mbtn('Full Timeline')}</div>
      ${ev('FT', '80:00', 'Full time', 'Broncos 36, Bulldogs 12. Six tries to two at Suncorp Stadium.')}${ev('2H', '74:12', 'TRY', 'Kotoni Staggs, converted by Adam Reynolds', BRI)}${ev('2H', '66:40', 'TRY', 'Jacob Kiraz, converted by Matt Burton', BUL)}
      ${ev('2H', '58:05', 'TRY', 'Deine Mariner, converted by Adam Reynolds', BRI)}${ev('2H', '43:30', 'PENALTY GOAL', 'Adam Reynolds', BRI)}${ev('HT', '40:00', 'Half time', 'Broncos 22, Bulldogs 6.')}
      ${ev('1H', '35:48', 'TRY', 'Selwyn Cobbo, converted by Adam Reynolds', BRI)}${ev('1H', '24:10', 'TRY', 'Viliame Kikau, converted by Matt Burton', BUL)}${ev('1H', '17:22', 'TRY', 'Gehamat Shibasaki', BRI)}</div>`;
    if (tab === 'Line-ups') { const L = (tm, xs) => `<div class="mdlu"><div class="mdlh">${crest(tm)}<b>${tm.n}</b></div>${xs.map((n, i) => `<div class="mdlr"><span>${i + 1}</span><b>${n}</b></div>`).join('')}</div>`;
      return `<div class="wcard"><div class="wh"><h3>Line-ups</h3></div><div class="mdl2">${L(BRI, ['R Walsh', 'J Arthars', 'K Staggs', 'G Shibasaki', 'S Cobbo', 'E Mam', 'A Reynolds', 'P Haas', 'B Walters', 'C Jensen', 'J Riki', 'B Te Kura', 'P Carrigan'])}${L(BUL, ['C Tracey', 'J Kiraz', 'B Xerri', 'S Crichton', 'E Tuala', 'M Burton', 'T Sexton', 'M King', 'R Mahoney', 'S Hughes', 'J Preston', 'V Kikau', 'K Mann'])}</div></div>`; }
    if (tab === 'Ladder') { const R = [[1, 'Storm', '', '#632390', 24, 40, 188], [2, 'Raiders', '', '#69be28', 24, 38, 131], [3, 'Bulldogs', 'tm_bul', '#00539f', 24, 38, 120], [4, 'Broncos', 'tm_bri2', '#760135', 24, 36, 172], [5, 'Panthers', 'tm_pen2', '#2b2b2b', 24, 34, 165], [6, 'Sharks', '', '#00a9d8', 24, 32, 98]];
      return `<div class="wcard"><div class="wh"><h3>Ladder</h3>${mbtn('Full Ladder')}</div><div class="lad mdlad"><div class="lh"><span>Pos</span><span>Team</span><span>P</span><span>Pts</span><span>Diff.</span></div>
        ${R.map(([p, n, lg, col, P, pts, d]) => `<div class="lr${/Broncos|Bulldogs/.test(n) ? ' hl' : ''}"><i style="background:${/Broncos|Bulldogs/.test(n) ? col : 'transparent'}"></i><b>${p}</b>${lg ? `<img src="img/${lg}.png" alt="">` : '<em class="mdwh s"></em>'}<span class="dk">${n}</span><span class="dk">${P}</span><span class="dk">${pts}</span><span class="dk">${d}</span></div>`).join('')}</div></div>`; }
    // Summary
    return `<div class="wcard mdsum"><div class="mdmeta"><span>NRL</span><i></i><span>Round 11</span><i></i><span>Suncorp Stadium</span></div>
      <div class="mdtab"><div class="mdth"><b>Summary</b><span>H1</span><span>H2</span><span>FT</span></div>
        <div class="mdtr w"><span>${crest(BRI)}Broncos</span><span>22</span><span>14</span><b>36</b></div><div class="mdtr"><span>${crest(BUL)}Bulldogs</span><span>6</span><span>6</span><b>12</b></div></div></div>
      <div class="wcard"><div class="wh"><h3>Top Players</h3>${mbtn('Player Stats')}</div>
        <div class="pcol"><div class="pct">Tries</div>${[['K Staggs', BRI, 2], ['D Mariner', BRI, 1], ['J Kiraz', BUL, 1]].map(prow).join('')}</div>
        <div class="pcol"><div class="pct">Tackles</div>${[['P Carrigan', BRI, 41], ['V Kikau', BUL, 34], ['P Haas', BRI, 32]].map(prow).join('')}</div>
        <div class="pcol"><div class="pct">Run Metres</div>${[['P Haas', BRI, 186], ['V Kikau', BUL, 152], ['M Burton', BUL, 128]].map(prow).join('')}</div></div>
      <div class="wcard"><div class="wh"><h3>Head-to-Head</h3>${mbtn('Team Stats')}</div><div class="h2"><div class="h2t"><span>${crest(BRI)}BRI</span><span>BUL${crest(BUL)}</span></div>${bar(56, 'Possession', 44, 1)}${bar(1782, 'Run metres', 1406)}${bar(8, 'Line breaks', 4)}${bar(91, 'Tackle efficiency', 89, 1)}</div></div>`;
  }
  const panel = (tab = 'Summary') => `<aside class="mdp" aria-label="Matchday panel" data-mdp>
    <div class="fzn"><div class="fzl"><button class="fzx" data-vpa="collapse" aria-label="Collapse Matchday panel" title="Collapse">${I.panel('r')}</button></div>
      <div class="fzs" data-fzs role="tablist">${PTABS.map(t => `<button role="tab" class="fzt${t === tab ? ' on' : ''}" aria-selected="${t === tab}" data-vpa="ptab" data-t="${t}"><span class="trim">${t}</span></button>`).join('')}<span class="fzpad"></span></div>
      <div class="fzr"><button class="fzc" data-vpa="pscroll" aria-label="More tabs">${I.chevR16}</button></div></div>
    <div class="mdb" data-mdb>${pbody(tab)}</div></aside>`;

  // ---------- page ----------
  const collapsedPref = c => { try { const v = localStorage.getItem('kn_mdp'); if (v === '1' || v === '0') return v === '1'; } catch (e) {} return !isNRL(c); };
  SCREENS.watch = () => {
    const c = getCtx(), col = collapsedPref(c);
    return `${header('video')}
    <div class="wp${col ? ' mdc' : ''}" data-wp>
      <div class="wpm">
        ${player(c)}
        ${fixture(c)}
        <div class="wtabs" role="tablist">${BTABS.map(([t, k], i) => `<button role="tab" class="wtab${i ? '' : ' on'}" aria-selected="${!i}" data-vpa="btab" data-k="${k}"><span class="trim">${t}</span></button>`).join('')}</div>
        <div class="wtb" data-wtb>${comments()}</div>
      </div>
      ${panel()}
      <button class="mdo" data-vpa="expand" aria-label="Show Matchday panel" title="Show Matchday panel"><svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M19 9l-7 7 7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
    </div>
    ${footer()}`;
  };

  // ---------- player runtime ----------
  let tick = null;
  function sync(vp) {
    const tot = +vp.dataset.tot, t = Math.min(tot, Math.max(0, +vp.dataset.t)), f = (t / tot * 100).toFixed(2) + '%';
    vp.querySelector('.pg').style.width = f; vp.querySelector('.kn').style.left = f; vp.querySelector('[data-cur]').textContent = fmt(t, tot >= 3600);
  }
  function initWatch() {
    const st = stage(), vp = st && st.querySelector('[data-vp]'); if (!vp) return;
    const v = document.getElementById('vp'), ph = v ? v.clientHeight - 64 - 8 - 16 : 732;
    st.querySelector('[data-wp]').style.setProperty('--ph', Math.max(420, ph) + 'px');
    clearInterval(tick);
    tick = setInterval(() => { if (!document.body.contains(vp)) return clearInterval(tick); if (vp.classList.contains('paused')) return; vp.dataset.t = Math.min(+vp.dataset.tot, +vp.dataset.t + 1); sync(vp); }, 1000);
    fzEdge(st.querySelector('[data-fzs]'));
  }
  const fzEdge = s => { if (!s) return; const r = s.parentElement.querySelector('.fzr'); r.classList.toggle('off', s.scrollLeft + s.clientWidth >= s.scrollWidth - 2); };
  document.addEventListener('scroll', e => { if (e.target.matches && e.target.matches('[data-fzs]')) fzEdge(e.target); }, true);

  // ---------- after render: D7 label, watch init ----------
  function after() {
    const st = stage(); if (!st || (typeof MODE !== 'undefined' && MODE !== 'd')) return;
    st.querySelectorAll('.t10 .more[data-go="video"]').forEach(b => { if (b.dataset.fv) return; b.dataset.fv = 1; b.firstChild && b.firstChild.nodeType === 3 && (b.firstChild.textContent = 'More videos'); });
    if (isWatch()) initWatch();
  }
  new MutationObserver(after).observe(stage() || document.body, { childList: true });

  // ---------- which clicks open the player ----------
  const PLAYMARK = '.vpl, .pa, .pbig, .vdu, .du, .mini';
  function videoTarget(t) {
    const st = stage(); if (!st || !st.contains(t) || (typeof MODE !== 'undefined' && MODE !== 'd')) return null;
    if (t.closest('[data-vp], .mdp, .vmore, .more, .rn, .nb, [data-scroll], [data-mcx]')) return null; // Match Centre widgets never open the player
    const h = (location.hash || '#home').split('?')[0];
    // D20: Match Centre Watch Live CTAs; D12: Full Replay buttons
    const wl = t.closest('.wl'); if (wl) return { el: wl, c: h === '#match-centre' ? { t: 'Geelong Cats vs Brisbane Lions', cat: 'AFL', img: 'mc_hl1', dur: '2:45:00' } : NRL_DEFAULT };
    const sb = t.closest('.sbtn'); if (sb && /Full Replay/.test(sb.textContent)) { const card = sb.closest('.scard2'); const names = card ? [...card.querySelectorAll('.sn .trim')].map(x => x.textContent.trim()) : []; const cv = card && card.querySelector('.scv');
      return { el: sb, c: { t: names.length === 2 ? `${names[0]} vs ${names[1]}: Full replay` : 'Full replay', cat: card && /Broncos|Bulldogs|Panthers|Warriors|Storm|Roosters|Eels/.test(names.join()) ? 'NRL' : '', img: bgUrl(cv) || NRL_DEFAULT.img, dur: '1:34:10' } }; }
    const scv = t.closest('.scard2 .scv'); if (scv) return { el: scv, c: { t: 'Kayo Mini', cat: '', img: bgUrl(scv) || NRL_DEFAULT.img, dur: '24:30' } };
    // D1: Home hero, feature and rail tiles (the first Live & Upcoming tile keeps opening its Match Centre)
    if (h === '#home') {
      const cta = t.closest('.hero .cta, .feat .cta'); if (cta) { const box = cta.closest('.hero, .feat'); return { el: cta, c: { t: txt(box, 'h1') || txt(box, 'h2') || 'Watch on Kayo', cat: /AFL|Footy/i.test(txt(box, 'h1') + txt(box, 'h2') + txt(box, 'p')) ? 'AFL' : '', img: bgUrl(box.querySelector('.img')) || 'home_hero', dur: '47:20' } }; }
      const ht = t.closest('.rails .rail .tile'); if (ht && !ht.dataset.go) return { el: ht, c: ctxFrom(ht) };
    }
    // D7, D15, D20 and every other video tile: Top 10, Must Watch, video rows, highlights, related
    const tile = t.closest('.t10i, .mwb, .mwi, .vc, .tile, .vtile, .mvt');
    if (tile && tile.querySelector(PLAYMARK)) return { el: tile, c: ctxFrom(tile) };
    return null;
  }

  // ---------- clicks (window capture, ahead of the screens' own handlers) ----------
  const tapfx = el => { el.classList.remove('tapfx'); void el.offsetWidth; el.classList.add('tapfx'); };
  W.addEventListener('click', e => {
    const t = e.target; if (!t.closest) return;
    const vt = videoTarget(t);
    if (vt) { stop(e); tapfx(vt.el); openWatch(vt.c); return; }
    if (!isWatch() || !stage().contains(t)) return;
    const a = t.closest('[data-vpa]'), vp = t.closest('[data-vp]'), wp = stage().querySelector('[data-wp]');
    if (!a) { if (vp) { stop(e); toggle(vp); } return; }
    stop(e);
    const k = a.dataset.vpa;
    switch (k) {
      case 'pp': toggle(vp); break;
      case 'back': case 'fwd': vp.dataset.t = Math.min(+vp.dataset.tot, Math.max(0, +vp.dataset.t + (k === 'fwd' ? 10 : -10))); sync(vp); break;
      case 'seek': { const r = a.getBoundingClientRect(), f = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)); vp.dataset.t = Math.round(f * +vp.dataset.tot); sync(vp); break; }
      case 'mute': { const m = !vp.classList.contains('muted'); vp.classList.toggle('muted', m); a.firstElementChild.outerHTML = m ? I.mute : I.vol; a.setAttribute('aria-label', m ? 'Unmute' : 'Mute'); break; }
      case 'cc': { const on = !a.classList.contains('on'); a.classList.toggle('on', on); toast(on ? 'Subtitles on: English' : 'Subtitles off'); break; }
      case 'full': toast('Full screen is not part of this prototype'); break;
      case 'moments': toast('Key moments: tries, conversions and big plays'); break;
      case 'follow': { const on = !a.classList.contains('on'); a.classList.toggle('on', on); a.querySelector('.trim').textContent = on ? 'Following' : 'Follow'; toast(on ? 'Following, we’ll keep you posted' : 'Unfollowed'); break; }
      case 'share': toast('Link copied'); break;
      case 'bell': { const on = !a.classList.contains('on'); a.classList.toggle('on', on); a.innerHTML = on ? I.bellOn : I.bell; toast(on ? 'Reminder set' : 'Reminder removed'); break; }
      case 'like': { const on = !a.classList.contains('on'); a.classList.toggle('on', on); a.innerHTML = I.heart(on); break; }
      case 'clike': { const on = !a.classList.contains('on'); a.classList.toggle('on', on); break; }
      case 'reactions': toast('Reactions: 1.6K likes, 412 happy, 88 angry'); break;
      case 'multi': toast('Multiview is not part of this prototype'); break;
      case 'btab': { a.parentElement.querySelectorAll('.wtab').forEach(x => { x.classList.toggle('on', x === a); x.setAttribute('aria-selected', x === a); }); const b = stage().querySelector('[data-wtb]'), c = getCtx();
        b.innerHTML = a.dataset.k === 'related' ? related() : a.dataset.k === 'info' ? info(c) : comments(); b.classList.remove('wfi'); void b.offsetWidth; b.classList.add('wfi'); break; }
      case 'ptab': { a.parentElement.querySelectorAll('.fzt').forEach(x => { x.classList.toggle('on', x === a); x.setAttribute('aria-selected', x === a); }); const b = stage().querySelector('[data-mdb]'); b.innerHTML = pbody(a.dataset.t); b.scrollTop = 0; b.classList.remove('wfi'); void b.offsetWidth; b.classList.add('wfi');
        const s = a.parentElement, l = a.offsetLeft - 48, r = a.offsetLeft + a.offsetWidth - s.clientWidth + 64; if (s.scrollLeft > l) s.scrollTo({ left: l, behavior: 'smooth' }); else if (s.scrollLeft < r) s.scrollTo({ left: r, behavior: 'smooth' }); break; }
      case 'pscroll': { const s = stage().querySelector('[data-fzs]'); s.scrollBy({ left: 160, behavior: 'smooth' }); break; }
      case 'stat': { a.parentElement.querySelectorAll('.mdsb').forEach(x => x.classList.toggle('on', x === a)); const d = stage().querySelector('[data-stats]'); d.innerHTML = STATS[a.dataset.k].map(r => bar(...r)).join(''); break; }
      case 'collapse': case 'expand': { const col = k === 'collapse'; wp.classList.add('anim'); wp.classList.toggle('mdc', col); try { localStorage.setItem('kn_mdp', col ? '1' : '0'); } catch (x) {} setTimeout(() => wp.classList.remove('anim'), 450); if (!col) fzEdge(stage().querySelector('[data-fzs]')); break; }
      default: toast('Not part of this prototype flow');
    }
  }, true);
  function toggle(vp) { const p = !vp.classList.contains('paused'); vp.classList.toggle('paused', p); const b = vp.querySelector('[data-vpa="pp"]'); b.innerHTML = p ? I.play : I.pause; b.setAttribute('aria-label', p ? 'Play' : 'Pause'); }
  document.addEventListener('keydown', e => { if (!isWatch() || e.target.closest && e.target.closest('input, select, textarea')) return; const vp = stage() && stage().querySelector('[data-vp]'); if (vp && e.key === ' ' && document.activeElement === document.body) { e.preventDefault(); toggle(vp); } });
  document.addEventListener('change', e => { if (e.target.id === 'screen' && e.target.value === 'watch') { W.CUR_VID = NRL_DEFAULT; try { sessionStorage.removeItem('kn_vid'); } catch (x) {} } });
  if (isWatch()) setTimeout(after, 0);
})();
