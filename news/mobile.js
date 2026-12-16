// iOS native app prototype (Figma page "iOS Mobile [Native]", section "Core Pages" + "User Journeys")
const MOB = (function () {
  const S = (w, h, b) => `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none" aria-hidden="true">${b}</svg>`;
  const I = {
    eyeOff: S(16, 16, '<path d="M2 2l12 12M6.6 3.4A6.9 6.9 0 0 1 8 3.25c3.4 0 5.7 2.9 6.4 4.75-.3.8-.9 1.8-1.7 2.7M4.2 4.6C2.9 5.5 2 6.8 1.6 8c.7 1.85 3 4.75 6.4 4.75 1 0 1.9-.25 2.7-.65M6.6 6.6a2 2 0 0 0 2.8 2.8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>'),
    sun: S(24, 24, '<circle cx="12" cy="12" r="4.2" stroke="currentColor" stroke-width="1.8"/><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'),
    moon: S(24, 24, '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>'),
    home: S(24, 24, '<path fill-rule="evenodd" clip-rule="evenodd" d="M11.3753 1.71913C11.7405 1.42696 12.2595 1.42696 12.6247 1.71913L22.6247 9.71913C22.8619 9.9089 23 10.1962 23 10.5V21.5C23 22.0523 22.5523 22.5 22 22.5H16C15.4477 22.5 15 22.0523 15 21.5V14.5H9V21.5C9 22.0523 8.55228 22.5 8 22.5H2C1.73478 22.5 1.48043 22.3946 1.29289 22.2071C1.10536 22.0196 1 21.7652 1 21.5V10.5C1 10.1962 1.13809 9.9089 1.3753 9.71913L11.3753 1.71913ZM3 10.9806V20.5H7V13.5C7 12.9477 7.44772 12.5 8 12.5H16C16.5523 12.5 17 12.9477 17 13.5V20.5H21V10.9806L12 3.78062L3 10.9806Z" fill="currentColor"/>'),
    fixtures: S(24, 24, '<path d="M8 3.02V6.01M16 3.02V5.95" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M19.22 6.09H4.78C3.8 6.09 3 6.89 3 7.87V18.21C3 19.2 3.8 19.99 4.78 19.99H19.22C20.2 19.99 21 19.2 21 18.21V7.87C21 6.89 20.2 6.09 19.22 6.09Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M4 10.04H20" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><rect x="6" y="13" width="4" height="4" rx=".75" fill="currentColor"/>'),
    moments: S(24, 24, '<path d="M22.41 6.18C21.95 5.72 21.34 5.47 20.69 5.47H6.87C6.23 5.47 5.61 5.73 5.15 6.18C4.69 6.63 4.44 7.25 4.44 7.9C4.44 8.45 4.89 8.9 5.44 8.9C5.99 8.9 6.44 8.45 6.44 7.9C6.44 7.79 6.49 7.68 6.57 7.6C6.65 7.52 6.76 7.47 6.87 7.47H20.69C20.8 7.47 20.91 7.52 20.99 7.6C21.07 7.68 21.12 7.79 21.12 7.9V20.05C21.12 20.16 21.07 20.27 20.99 20.35C20.91 20.43 20.8 20.48 20.69 20.48H10.97C10.42 20.48 9.97 20.93 9.97 21.48C9.97 22.03 10.42 22.48 10.97 22.48H20.69C21.33 22.48 21.95 22.22 22.41 21.77C22.87 21.31 23.12 20.7 23.12 20.05V7.9C23.12 7.26 22.86 6.64 22.41 6.18ZM20.1 1.47H6.56C6.01 1.47 5.56 1.92 5.56 2.47C5.56 3.02 6.01 3.47 6.56 3.47H20.1C20.65 3.47 21.1 3.02 21.1 2.47C21.1 1.92 20.65 1.47 20.1 1.47Z" fill="currentColor"/><path d="M5.54 11.6C5.88 13.15 6.98 14.4 8.44 14.93L9.87 15.58C11.48 15.85 11.48 18.15 9.87 18.43C8.53 18.66 7.4 19.6 7.02 21.16L6.99 21.3C6.65 22.84 4.46 22.84 4.11 21.31L4.07 21.15C3.71 19.6 2.54 18.67 1.21 18.43C-.4 18.15-.4 15.84 1.21 15.56C2.54 15.33 3.71 14.39 4.07 12.85L4.11 12.69C4.46 11.16 6.65 11.17 6.99 12.71Z" fill="currentColor"/>'),
    news: S(24, 24, '<path d="M5 17.85V6.15C5 4.41 6.41 3 8.15 3H10.83C11.33 3 11.73 3.41 11.73 3.9C11.73 4.4 11.33 4.8 10.83 4.8H8.15C7.41 4.8 6.8 5.41 6.8 6.15V17.85C6.8 18.59 7.41 19.2 8.15 19.2H15.85C16.59 19.2 17.2 18.59 17.2 17.85V11.84C17.2 11.34 17.6 10.94 18.1 10.94C18.59 10.94 19 11.34 19 11.84V17.85C19 19.59 17.59 21 15.85 21H8.15C6.41 21 5 19.59 5 17.85ZM14.5 14.92C14.99 14.92 15.4 15.33 15.4 15.82C15.4 16.32 14.99 16.72 14.5 16.72H9.5C9 16.72 8.6 16.32 8.6 15.82C8.6 15.33 9 14.92 9.5 14.92ZM14.5 11.1C14.99 11.1 15.4 11.5 15.4 12C15.4 12.5 14.99 12.9 14.5 12.9H9.5C9 12.9 8.6 12.5 8.6 12C8.6 11.5 9 11.1 9.5 11.1ZM10.6 7.28C11.1 7.28 11.5 7.68 11.5 8.18C11.5 8.67 11.1 9.08 10.6 9.08H9.5C9 9.08 8.6 8.67 8.6 8.18C8.6 7.68 9 7.28 9.5 7.28ZM16.54 8.59C18.26 8.59 19.66 7.19 19.66 5.46C19.66 3.74 18.26 2.34 16.54 2.34C14.81 2.34 13.41 3.74 13.41 5.46C13.41 7.19 14.81 8.59 16.54 8.59Z" fill="currentColor"/>'),
    search: S(24, 24, '<path fill-rule="evenodd" clip-rule="evenodd" d="M10.99 3C15.4 3 18.97 6.58 18.97 10.99L18.96 11.4C18.87 13.09 18.26 14.64 17.29 15.89L20.26 18.85C20.65 19.24 20.65 19.88 20.26 20.27C19.87 20.66 19.23 20.66 18.84 20.27L15.88 17.3C14.63 18.27 13.08 18.88 11.4 18.96L10.99 18.97C6.71 18.97 3.23 15.62 3.01 11.4L3 10.99C3 6.72 6.36 3.23 10.58 3.02L10.99 3ZM10.99 5C7.68 5 5 7.68 5 10.99C5 14.29 7.68 16.97 10.99 16.97C14.29 16.97 16.97 14.29 16.97 10.99C16.97 7.68 14.29 5 10.99 5Z" fill="#F9FAFA"/>'),
    cast: S(24, 24, '<path d="M2.39 7C2.39 5.34 3.73 4 5.39 4L19.28 4C20.93 4 22.28 5.34 22.28 7L22.34 17C22.34 18.66 21 20 19.34 20H15.36C14.8 20 14.36 19.56 14.36 19C14.36 18.45 14.8 18 15.36 18H19.34C19.89 18 20.34 17.56 20.34 17.01L20.28 7.01C20.28 6.45 19.84 6 19.28 6L5.39 6C4.84 6 4.39 6.45 4.39 7C4.39 7.55 3.95 8 3.39 8C2.84 8 2.39 7.55 2.39 7Z" fill="#F9FAFA"/><path d="M3.44 10.11C5.69 10.35 7.8 11.35 9.4 12.95C10.9 14.45 11.87 16.4 12.19 18.49L12.24 18.91C12.25 19.46 11.9 19.85 11.44 19.9C10.98 19.95 10.56 19.64 10.46 19.19L10.41 18.75C10.15 17.04 9.35 15.45 8.12 14.23C6.81 12.92 5.09 12.09 3.25 11.9C2.76 11.85 2.4 11.4 2.45 10.91C2.5 10.41 2.95 10.06 3.44 10.11ZM3.42 14.11L3.73 14.16C4.82 14.41 5.81 14.96 6.6 15.75C7.45 16.59 8.01 17.67 8.23 18.84C8.32 19.33 8 19.8 7.51 19.89C7.02 19.98 6.56 19.66 6.46 19.17C6.3 18.31 5.89 17.53 5.33 17.02C4.72 16.41 3.95 16.02 3.18 15.89C2.69 15.79 2.37 15.32 2.46 14.84C2.55 14.38 2.96 14.07 3.42 14.11ZM3.36 18.1C3.86 18.1 4.26 18.51 4.26 19C4.26 19.5 3.86 19.9 3.36 19.9C2.85 19.9 2.45 19.5 2.45 19C2.45 18.51 2.85 18.1 3.36 18.1Z" fill="#F9FAFA"/>'),
    chev: S(24, 24, '<path d="M8.26 4.99C8.62 4.63 9.17 4.58 9.58 4.85L9.74 4.99L15.74 10.99C16.15 11.4 16.15 12.06 15.74 12.47L9.74 18.47C9.33 18.88 8.67 18.88 8.26 18.47C7.85 18.06 7.85 17.4 8.26 16.99L13.51 11.73L8.26 6.47L8.12 6.31C7.85 5.9 7.9 5.34 8.26 4.99Z" fill="#F9FAFA"/>'),
    chevD: S(20, 20, '<path d="M15.62 6.66C15.92 6.95 15.96 7.42 15.73 7.76L15.62 7.89L10.62 12.89C10.28 13.23 9.72 13.23 9.38 12.89L4.38 7.89C4.04 7.55 4.04 7 4.38 6.66C4.72 6.31 5.28 6.31 5.62 6.66L10 11.04L14.38 6.66L14.52 6.54C14.86 6.32 15.32 6.36 15.62 6.66Z" fill="#F9FAFA"/>'),
    close: S(20, 20, '<path d="M14.42 4.46C14.73 4.15 15.23 4.15 15.55 4.46C15.86 4.77 15.86 5.28 15.55 5.59L11.14 10L15.55 14.41C15.86 14.72 15.86 15.23 15.55 15.54C15.23 15.85 14.73 15.85 14.42 15.54L10.01 11.13L5.6 15.54C5.28 15.85 4.78 15.85 4.47 15.54C4.15 15.23 4.15 14.72 4.47 14.41L8.87 10L4.47 5.59C4.15 5.28 4.15 4.77 4.47 4.46C4.78 4.15 5.28 4.15 5.6 4.46L10.01 8.87Z" fill="#F9FAFA"/>'),
    help: S(20, 20, '<circle cx="10" cy="10" r="7.56" stroke="#F9FAFA" stroke-width="1.6"/><path d="M7.8 7.32C8.18 6.24 9.27 5.64 10.33 5.83C11.47 6.03 12.21 7.02 12.21 8.07C12.21 9.58 9.94 10.34 9.94 10.34V11.46M10 14.07H10.01" stroke="#F9FAFA" stroke-width="1.4" stroke-linecap="round"/>'),
    pause: S(32, 32, '<rect x="4.89" y="1.92" width="8" height="28.16" rx=".9" fill="#F9FAFA"/><rect x="19.11" y="1.92" width="8" height="28.16" rx=".9" fill="#F9FAFA"/>'),
    play: S(32, 32, '<path d="M7 3.5C7 2.7 7.88 2.22 8.55 2.66L28.1 15.16C28.72 15.55 28.72 16.45 28.1 16.84L8.55 29.34C7.88 29.78 7 29.3 7 28.5Z" fill="#F9FAFA"/>'),
    playS: S(16, 16, '<path d="M4 2.6C4 2.06 4.58 1.73 5.04 2L13.13 6.94C13.57 7.21 13.57 7.84 13.13 8.11L5.04 13.05C4.58 13.33 4 12.99 4 12.46Z" fill="#F9FAFA"/>'),
    skip: S(32, 32, '<path d="M16 5C22.08 5 27 9.92 27 16C27 22.08 22.08 27 16 27C9.92 27 5 22.08 5 16" stroke="#F9FAFA" stroke-width="2" stroke-linecap="round"/><path d="M16 1.5L11.5 5L16 8.5Z" fill="#F9FAFA"/>'),
    full: S(20, 20, '<path d="M3 7V3H7M13 3H17V7M17 13V17H13M7 17H3V13" stroke="#F9FAFA" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>'),
    multi: S(20, 20, '<rect x="2.5" y="6.5" width="11" height="9" rx="1.5" stroke="#F9FAFA" stroke-width="1.6"/><path d="M6.5 3.5H16C16.83 3.5 17.5 4.17 17.5 5V12.5" stroke="#F9FAFA" stroke-width="1.6" stroke-linecap="round"/>'),
    check: S(20, 20, '<path d="M4.5 10.5L8.2 14L15.5 6.5" stroke="#40F87F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'),
    plus: S(28, 28, '<circle cx="14" cy="14" r="14" fill="#242D33"/><path d="M14 9V19M9 14H19" stroke="#F9FAFA" stroke-width="1.6" stroke-linecap="round"/>'),
    following: S(28, 28, '<circle cx="14" cy="14" r="14" fill="#242D33"/><path d="M12.15 18.33L8.2 14.41L9.24 13.35L12.15 16.26L18.76 9.67L19.8 10.7Z" fill="#40F87F"/>'),
    bell: S(16, 16, '<path d="M8 1.6C5.68 1.6 3.9 3.42 3.9 5.7V9.1L2.6 11.2H13.4L12.1 9.1V5.7C12.1 3.42 10.32 1.6 8 1.6ZM6.3 12.5C6.5 13.38 7.17 14 8 14C8.83 14 9.5 13.38 9.7 12.5Z" fill="#080E12"/>'),
    cal: S(20, 20, '<rect x="2.5" y="4" width="15" height="13" rx="2" stroke="#F9FAFA" stroke-width="1.6"/><path d="M2.5 8H17.5M6.5 2.5V5M13.5 2.5V5" stroke="#F9FAFA" stroke-width="1.6" stroke-linecap="round"/>'),
    heart: S(16, 16, '<path d="M8 13.6L2.7 8.4C1.4 7.1 1.4 5 2.7 3.7C4 2.4 6.1 2.4 7.4 3.7L8 4.3L8.6 3.7C9.9 2.4 12 2.4 13.3 3.7C14.6 5 14.6 7.1 13.3 8.4Z" stroke="#F9FAFA" stroke-width="1.4" stroke-linejoin="round"/>'),
    grid: S(16, 16, '<rect x="2" y="2" width="5" height="5" rx="1" stroke="#40F87F" stroke-width="1.4"/><rect x="9" y="2" width="5" height="5" rx="1" stroke="#40F87F" stroke-width="1.4"/><rect x="2" y="9" width="5" height="5" rx="1" stroke="#40F87F" stroke-width="1.4"/><rect x="9" y="9" width="5" height="5" rx="1" stroke="#40F87F" stroke-width="1.4"/>'),
    like: S(20, 20, '<path d="M10 16.5L3.9 10.6C2.4 9.1 2.4 6.7 3.9 5.2C5.4 3.7 7.8 3.7 9.3 5.2L10 5.9L10.7 5.2C12.2 3.7 14.6 3.7 16.1 5.2C17.6 6.7 17.6 9.1 16.1 10.6Z" stroke="#C5C7CA" stroke-width="1.5" stroke-linejoin="round"/>'),
    share: S(20, 20, '<path d="M10 2.5V12.5M10 2.5L6.5 6M10 2.5L13.5 6M4 10V16C4 16.83 4.67 17.5 5.5 17.5H14.5C15.33 17.5 16 16.83 16 16V10" stroke="#C5C7CA" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>'),
    dl: S(20, 20, '<path d="M10 2.5V12.5M10 12.5L6.5 9M10 12.5L13.5 9M3.5 17H16.5" stroke="#C5C7CA" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>'),
    alert: S(20, 20, '<path d="M10 2.5C7.1 2.5 5 4.75 5 7.6V11.5L3.5 14H16.5L15 11.5V7.6C15 4.75 12.9 2.5 10 2.5ZM8 16C8.3 17 9.05 17.6 10 17.6C10.95 17.6 11.7 17 12 16" stroke="#C5C7CA" stroke-width="1.5" stroke-linejoin="round"/>'),
    follow: S(20, 20, '<path d="M10 4V16M4 10H16" stroke="#C5C7CA" stroke-width="1.5" stroke-linecap="round"/>'),
    globe: S(16, 16, '<circle cx="8" cy="8" r="6.2" stroke="#B3B9BB" stroke-width="1.2"/><path d="M1.8 8H14.2M8 1.8C9.7 3.5 10.5 5.7 10.5 8C10.5 10.3 9.7 12.5 8 14.2C6.3 12.5 5.5 10.3 5.5 8C5.5 5.7 6.3 3.5 8 1.8Z" stroke="#B3B9BB" stroke-width="1.2"/>'),
    arrowUR: S(16, 16, '<path d="M5.1 4.19H11.85V10.85H10.79V6.01L4.72 12.07L3.97 11.32L10.03 5.25H5.1Z" fill="#F9FAFA"/>'),
    dot: '<i style="width:3px;height:3px;border-radius:50%;background:currentColor;display:inline-block;opacity:.8"></i>'
  };
  const STAT = `<span>9:41</span><span class="ic"><svg width="18" height="12" viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1" fill="#f9fafa"/><rect x="5" y="5.5" width="3" height="6.5" rx="1" fill="#f9fafa"/><rect x="10" y="3" width="3" height="9" rx="1" fill="#f9fafa"/><rect x="15" y="0" width="3" height="12" rx="1" fill="#f9fafa"/></svg><svg width="16" height="12" viewBox="0 0 16 12"><path d="M8 2.2C10.3 2.2 12.4 3.1 13.9 4.6L15.2 3.3C13.3 1.4 10.8.3 8 .3S2.7 1.4.8 3.3L2.1 4.6C3.6 3.1 5.7 2.2 8 2.2ZM8 6C9.3 6 10.5 6.5 11.4 7.4L12.7 6.1C11.5 4.9 9.8 4.1 8 4.1S4.5 4.9 3.3 6.1L4.6 7.4C5.5 6.5 6.7 6 8 6ZM8 9.6L10.1 7.5C9.6 7 8.8 6.7 8 6.7S6.4 7 5.9 7.5Z" fill="#f9fafa"/></svg><svg width="27" height="13" viewBox="0 0 27 13"><rect x=".5" y=".5" width="23" height="12" rx="3.5" stroke="#9ea2a4"/><rect x="2" y="2" width="20" height="9" rx="2" fill="#f9fafa"/><path d="M25 4.5V8.5C25.8 8.2 26.3 7.4 26.3 6.5S25.8 4.8 25 4.5Z" fill="#9ea2a4"/></svg></span>`;
  const img = k => k.includes('.') ? `img/${k}` : `img/${k}.jpg`;
  const bgi = (k, pos) => `style="background-image:url('${img(k)}')${pos ? ';background-position:' + pos : ''}"`;
  const A = (a, attrs = '') => `class="tap" data-a="${a}" ${attrs}`;
  const kayo = () => (typeof ICON !== 'undefined' ? (ICON.kayoWhite || ICON.kayo) : '');
  const SPI = { 'Australian Rules': 'aus-rules', Football: 'football', NRL: 'rugby-league', 'Rugby League': 'rugby-league', AFL: 'aus-rules', 'Australian football': 'aus-rules', Motorsport: 'motor', Motorsports: 'motor', Cricket: 'cricket', Basketball: 'basketball', Boxing: 'boxing', MMA: 'mma', Golf: 'golf', Tennis: 'athletics', Rugby: 'rugby-league', NBA: 'basketball' };
  const PSVG = { 'Rugby League': 'ps_rugby', 'Australian Rules': 'ps_rugby', NRL: 'ps_rugby', AFL: 'ps_rugby', Rugby: 'ps_rugby', 'Australian football': 'ps_rugby', Football: 'ps_football', Motorsport: 'ps_motorsport', Motorsports: 'ps_motorsport' };
  const si = s => `<i class="si" style="--m:url('img/${PSVG[s] ? PSVG[s] + '.svg' : 'as_' + (SPI[s] || 'football') + '.png'}')"></i>`;
  const SRC = `<span class="s">${typeof ICON !== 'undefined' ? ICON.dazn : ''}<span>Kayo</span></span>`;
  const U = { sub: true };
  const LS = (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } };
  const LSW = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const PREF = { spoil: LS('kn_spoil', '1') === '1', day: LS('kn_day', 'game'), light: LS('kn_light', '0') === '1', nav: LS('kn_nav', 'a') === 'b' ? 'b' : 'a' };
  const SPOILRE = /\b\d{1,3}\s?[–-]\s?\d{1,3}\b|\b(beat|beats|defeat|defeats|thrash|thrashes|dominate|dominates|edge|edges|hold off|holds off|stun|stuns|clinch|clinches|seal|seals|win over|perfect at home|winner)\b/i;

  // ---------- data ----------
  const MATCH = {
    gee: { sp: 'AFL', t: 'Geelong vs. Brisbane Lions', sh: 'Geelong vs. Brisbane', a: ['Geelong Cats', 'GEE', 'ml_gee.png'], b: ['Brisbane Lions', 'BRI', 'ml_bri.png'], comp: 'AFL', rnd: 'Round 10', venue: 'GMHBA Stadium', rights: 1, live: [27, 32, 'Live Q2', '10:54'], ft: [92, 78], pre: 'Fri 19:50' },
    col: { sp: 'AFL', t: 'Collingwood vs. Port Adelaide', sh: 'Collingwood vs. Port', a: ['Collingwood', 'COL', 'ml_col.png'], b: ['Port Adelaide', 'PTA', 'ml_port.png'], comp: 'AFL', rnd: 'Round 10', venue: 'MCG', rights: 1, live: [41, 38, 'Live Q3', '04:12'], ft: [84, 91], pre: 'Sat 16:35' },
    spu: { sp: 'Football', t: 'Spurs vs. Arsenal', sh: 'Spurs vs. Arsenal', a: ['Tottenham Hotspur', 'SPU', 'ml_tot.png'], b: ['Arsenal', 'ARS', 'ml_ars.png'], comp: 'Premier League', rnd: 'Round 10', venue: 'Tottenham Hotspur Stadium', rights: 0, live: [0, 0, 'Live', "09:21"], ft: [1, 2], pre: '21:00' },
    mci: { sp: 'Football', t: 'Man City vs. Aston Villa', sh: 'Man City vs. Villa', a: ['Manchester City', 'MCI', 'ml_mci.png'], b: ['Aston Villa', 'AVL', 'ml_avl.png'], comp: 'Premier League', rnd: 'Round 10', venue: 'Etihad Stadium', rights: 0, live: [2, 1, 'Live', "63:40"], ft: [3, 1], pre: '23:30' },
    brn: { sp: 'NRL', t: 'Broncos vs. Panthers', sh: 'Broncos vs. Panthers', a: ['Brisbane Broncos', 'BRI', 'tm_bri.png'], b: ['Penrith Panthers', 'PEN', 'tm_pen.png'], comp: 'NRL', rnd: 'Round 20', venue: 'Suncorp Stadium', rights: 1, live: [12, 6, 'Live 1H', '28:40'], ft: [24, 12], pre: '19:55' },
    roo: { sp: 'NRL', t: 'Roosters vs. Cowboys', sh: 'Roosters vs. Cowboys', a: ['Sydney Roosters', 'SYD', 'ml_roo.png'], b: ['Cowboys', 'NQL', 'ml_cow.png'], comp: 'NRL', rnd: 'Round 20', venue: 'Allianz Stadium', rights: 1, live: [12, 6, 'Live 1H', '28:40'], ft: [26, 18], pre: '19:55' },
    mia: { sp: 'NBA', t: 'Miami Heat vs. Brooklyn Nets', sh: 'Heat vs. Nets', a: ['Miami Heat', 'MIA', 'ml_mia.png'], b: ['Brooklyn Nets', 'BKN', 'ml_bkn.png'], comp: 'NBA', rnd: 'Week 12', venue: 'Kaseya Center', rights: 1, live: [54, 49, 'Live Q3', '07:12'], ft: [112, 104], pre: '00:00' },
    rma: { sp: 'Football', t: 'Real Madrid vs. Bayern Munich', sh: 'Real Madrid vs. Bayern', a: ['Real Madrid', 'RMA', 'ml_rma.png'], b: ['Bayern Munich', 'BAY', 'ml_bay.png'], comp: 'Champions League', rnd: 'Quarter-final', venue: 'Santiago Bernabéu', rights: 0, ft: [2, 1], pre: '21:00' },
    nap: { sp: 'Football', t: 'Spurs vs. Napoli', sh: 'Spurs vs. Napoli', a: ['Tottenham Hotspur', 'SPU', 'ml_tot.png'], b: ['Napoli', 'NAP', 'ml_nap.png'], comp: 'Champions League', rnd: 'Quarter-final', venue: 'Tottenham Hotspur Stadium', rights: 0, ft: [1, 1], pre: '21:15' },
    bri: { sp: 'AFL', t: 'Brisbane vs. Collingwood', sh: 'Brisbane vs. Collingwood', a: ['Brisbane Lions', 'BRI', 'ml_bri.png'], b: ['Collingwood', 'COL', 'ml_col.png'], comp: 'AFL', rnd: 'Round 11', venue: 'The Gabba', rights: 1, ft: [88, 80], pre: '21:00', avail: 'Available on Kayo Sports' },
    sws: { sp: 'AFL', t: 'Sydney vs. GWS Giants', sh: 'Sydney vs. Giants', a: ['Sydney Swans', 'SYD', 'mb_swans.png'], b: ['GWS Giants', 'GWS', 'ml_gws.png'], comp: 'AFL', rnd: 'Round 11', venue: 'SCG', rights: 1, ft: [77, 70], pre: '21:00', avail: 'Available Live on Kayo Sports' }
  };
  const WD = ['Fri', 'Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu']; const TODAY = 7;
  const DAYS = Array.from({ length: 22 }, (_, i) => [i === TODAY ? 'Today' : WD[i % 7], 9 + i]);
  const FIX = {
    live: [['AFL', ['gee', 'col']], ['Football', ['spu', 'mci']], ['Rugby League', ['roo']], ['NBA', ['mia']]],
    ft: [['AFL', ['gee', 'col']], ['Football', ['rma', 'spu']], ['Rugby League', ['roo']]],
    pre: [['Football', ['rma', 'nap']], ['AFL', ['bri', 'sws']], ['NBA', ['mia']]]
  };
  const ART = {
    barca: { eb: 'Champions League', sb: 'Paris Saint-Germain vs Barcelona', t: 'Barcelona face crucial PSG clash in the Champions League', h: 'mi_hero', pos: 'center 20%', by: 'Kayo Staff', l: 'Hansi Flick’s side travel to Paris on 20 October looking to extend their perfect start to the Champions League.',
      p: ['Barcelona have won all three of their European fixtures so far, scoring eleven goals and conceding just twice. A result at the Parc des Princes would all but secure a top-eight finish in the league phase.', 'Flick has a near fully fit squad to choose from, with Raphinha back in training after a minor hamstring complaint. The Brazilian has been directly involved in nine goals this season.'],
      h2: 'Luis Enrique’s reunion', p2: ['For PSG boss Luis Enrique it is another meeting with the club he led to a treble in 2015. His side have been inconsistent at home and sit 14th in the league phase table.', '“It is never a normal game for me,” Enrique said. “But we need the points more than the memories.”'], i2: 'mi_art1', c2: 'The league phase draw set up a rematch of last season’s quarter-final.' },
    ucl: { eb: 'Champions League', sb: 'Quarter-final draw', t: 'Champions League quarter-final draw: Real Madrid face Bayern again', h: 'mi_art1', by: 'Mike Stencil', l: 'Real Madrid and Bayern Munich will meet in the quarter-finals for the third time in five seasons after Friday’s draw in Nyon.',
      p: ['The first leg will be played at the Santiago Bernabéu on 16 October, with the return fixture at the Allianz Arena a week later.', 'Holders Manchester City were drawn against Inter in a repeat of the 2023 final, while Tottenham face Napoli.'],
      h2: 'City the side to avoid', p2: ['Pep Guardiola’s side remain unbeaten in Europe this season and have scored in every knockout game since 2022.', '“Every team left is dangerous,” Guardiola said. “You have to be at your best for 180 minutes.”'], i2: 'mi_art2', c2: 'Manchester City celebrate their last Champions League title.' },
    lomax: { eb: 'NRL', sb: 'McLaren as top favorite', t: 'Inside fiery NRL meeting as clubs turn on Storm over Lomax plot: Crawls', h: 'ar_0', by: 'Mike Stencil', l: 'Melbourne Storm have come under heavy fire from rival clubs over their pursuit of Zac Lomax.',
      p: ['One club boss even declared at Wednesday’s chief executives’ conference that Lomax’s decision to quit Parramatta was no different to when Sonny Bill Williams walked out on the Bulldogs.', 'It came to a head when Storm chief executive Justin Rodski faced significant backlash as he tried to make a case why Lomax should be allowed to join his third club in as many years.'],
      h2: 'The decision was made', p2: ['I’m told rival club bosses in attendance were unanimous that the NRL must back the Eels and not allow Lomax to join the Storm in 2026 unless it is done with Parramatta’s full blessing.', 'Let’s remember Sonny Bill was out of the game for five years before he returned with the Roosters in 2013.'], i2: 'ar_3', c2: 'Zac Lomax’s future is up in the air.' }
  };

  // ---------- shared pieces ----------
  const top = (o = {}) => `<div class="mtop${o.over ? ' over' : ''}${o.pills && !o.over && !o.back ? ' hp' : ''}">${o.back ? `<div class="mhd back"><button class="mib tap" data-a="back" aria-label="Back">${I.chev}</button><h1>${o.back}</h1></div>`
    : `<div class="mhd"><span class="lg">${kayo()}</span><div class="r">${PREF.nav === 'b' ? '' : `<button ${A('go', 'data-s="browse"')} aria-label="Search"><span class="mib">${I.search}</span></button>`}<button ${A('soon')} aria-label="Cast"><span class="mib">${I.cast}</span></button><button class="mav tap" data-a="prefs" aria-label="Profile settings"><img src="img/hdr_avatar.png" alt=""></button></div></div>`}${o.pills || ''}</div>`;
  const h2 = (t, o = {}) => `<h2 class="mh2${o.x ? ' x' : ''}${o.g ? ' g' : ''}">${o.ic ? `<span class="ti"><span class="lg">${o.ic}</span>${t}</span>` : t}${o.more ? `<span ${A(o.more[0], o.more[1])}><span class="sa">${o.more[2] || 'Show all'}${I.chev}</span></span>` : ''}</h2>`;
  const lg = o => `<div class="mlg" ${A('go', `data-s="art" data-art="${o.art || 'ucl'}"`)}><div class="mimg" ${bgi(o.img)}></div><h3>${o.t}</h3>${o.d ? `<p>${o.d}</p>` : ''}<div class="mmeta"><b>${o.c}</b><span>${o.ago || '1m ago'}</span></div></div>`;
  const li = o => `<div class="mli" ${A('go', `data-s="art" data-art="${o.art || 'ucl'}"`)}><div class="tx"><div><div class="c">${o.c}</div><h4>${o.t}</h4></div>${o.live ? '<span class="mlive"><i></i>Live blog</span>' : `<div class="mmeta">${o.src ? SRC : ''}<span>${o.ago || '1m ago'}</span></div>`}</div><div class="mimg" ${bgi(o.img)}></div></div>`;
  const LATEST = { Football: ['Real Madrid demand resignation of Javier Tebas over comparison', 'Late goal seals derby win as home fans erupt', 'Premier League Power Rankings: Brighton impress, City on top', 'Will Liverpool ever see the best version of Florian Wirtz?'],
    'Rugby League': ['Panthers dominate Broncos to stay perfect at home', 'Eels confirm stance on Lomax release', 'Souths star cleared to play after judiciary scare', 'Five things we learned from Round 18'],
    'Australian Rules': ['AFL trade deadline: Seven deals in frantic final 15 minutes', 'Cats hold off Lions in Super Saturday thriller', 'Will Brodie retires as Port Adelaide delists two forwards', 'Roos roar clear: Garner stars in 52-point win'],
    Basketball: ['Nuggets injury blow: Jokic faces six-week wait', 'Celtics outlast Lakers in TD Garden classic', 'Heat edge Nets as Butler takes over late', 'Power rankings: Thunder still the team to beat'] };
  const latest = (items, art) => `<div class="mlatest"><h4>Latest News</h4><ul>${items.map((t, i) => `<li ${A('go', i === 0 ? `data-s="art" data-art="${art}"` : 'data-s="art"')}>${t}</li>`).join('')}</ul></div>`; // D8: every headline opens its story (content-articles.js resolves the rest by headline)
  const g2 = items => `<div class="mg2">${items.map(([img, c, t, ago]) => `<div ${A('go', 'data-s="art" data-art="ucl"')}><div class="mimg" ${bgi(img)}></div><div class="c">${c}</div><h4>${t}</h4><div class="t">${ago || '2h ago'}</div></div>`).join('')}</div>`;
  const vc = (k, d, h = 210, w) => `<div class="mimg mvc" ${bgi(k)} style="height:${h}px${w ? ';width:' + w + 'px' : ''}"><span class="vpl">${typeof ICON !== 'undefined' ? ICON.daznPlay : ''}</span><span class="vdu">${d}</span></div>`;
  const T10ALL = [['mi_v1', 'Cricket', 'Beardman gets Smith!'], ['mi_v2', 'Tennis', 'AO Wrap: Prestons first grand slam win'], ['t10_3', 'Cricket', 'Young Aussie star makes history!'], ['t10_4', 'Football', 'Bicycle-kick stunner lights up the derby'], ['t10_5', 'Motorsport', 'Lap one chaos: Verstappen charges through the pack'], ['t10_6', 'AFL', 'Lachie Neale tipped for major move at end of 2026'], ['t10_7', 'NRL', 'Roosters run in a length-of-the-field try'], ['t10_8', 'Basketball', 'The Last Dance: Jordan and Pippen’s best plays'], ['t10_9', 'Rugby', 'O’Mahony’s emotional farewell at the Aviva'], ['t10_10', 'Football', 'Late winner sends Madrid’s women into the final']];
  const trending = (t = 'Trending Videos', items) => `${h2(t)}<div class="mrail">${(items || [['mi_st1', 'Smith falls for 49'], ['mi_st2', 'Cameron’s classy finish'], ['mi_st3', 'Origin III: The best tries'], ['sp_19', 'Kane’s hat-trick'], ['t10_7', 'Roosters’ length-of-the-field try'], ['t10_5', 'Lap one chaos in Abu Dhabi']]).map(([k, t]) => `<div class="mstory tap" data-a="story" data-ti="${t}" data-tg="Trending"><div class="mimg" ${bgi(k)}><span>${t}</span></div></div>`).join('')}</div>`;
  const top10 = items => `<div class="mrail t10r">${items.map(([k, c, t], i) => `<div class="mv10 tap${i === 9 ? ' w10' : ''}" data-a="story" data-ti="${t}" data-tg="${c}"><span class="n"><span>${i + 1}</span></span><div class="c"><div class="mimg cv" ${bgi(k)}><span class="pl">${typeof ICON !== 'undefined' ? ICON.daznPlay : ''}</span><span class="du">${['0:55', '08.15', '02:14', '01:40'][i % 4]}</span></div><div class="tx"><div class="tg">${c}</div><div class="tt">${t}</div></div></div></div>`).join('')}</div>`;
  const t10h = t => `<h2 class="mh2 t10h"><span class="ti"><span class="sq">${typeof ICON !== 'undefined' ? ICON.icoPlay : ''}</span>${t}</span><span class="tap" data-a="go" data-s="video">${I.chev}</span></h2>`;
  const vrows = items => items.map(([k, c, t, ago]) => `<div class="mvrow tap" data-a="go" data-s="play" data-m="vod" data-ti="${t}">${vc(k, '08.15', 98, 173)}<div><div class="c">${c}</div><h4>${t}</h4><div class="t">${ago || '1m ago'}</div></div></div>`).join('');
  const chips = list => `<div class="mchips">${list.map(([n, k]) => `<span class="mchip tap" data-a="soon"><img src="img/${k}.png" alt="">${n}</span>`).join('')}</div>`;
  const tile = o => `<div class="mtile" ${A(o.a || 'soon', o.at || '')}><div class="mimg" ${bgi(o.img)}>${o.lv ? `<span class="lv${o.lvw ? ' w' : ''}">${o.lv}</span>` : ''}${o.left ? `<span class="lf">${I.playS}${o.left}</span>` : ''}${o.du ? `<span class="du">${o.du}</span>` : ''}</div><div class="t1">${o.t}</div><div class="t2">${o.d}</div></div>`;
  const upc = m => fxCard(m, 'pre', { rail: 1 });
  const upcOld = m => { const M = MATCH[m]; return `<div class="mup"><div class="mt"><span>${M.comp} ${I.dot} ${M.rnd}</span></div><div class="tm" ${A('go', `data-s="mc" data-m="${m}" data-st="pre"`)}><div><img src="img/${M.a[2]}" alt=""><b>${M.a[1]}</b></div><span>${M.pre}<br>Tomorrow</span><div><img src="img/${M.b[2]}" alt=""><b>${M.b[1]}</b></div></div><button class="bt tap" data-a="go" data-s="mc" data-m="${m}" data-st="pre">Match Centre</button></div>`; };

  // ---------- pills (Secondary navigation, alternative = explore pattern) ----------
  // Pill navigation, same approach as desktop. Sport level: Figma 22554:616002 (none selected) / 22556:604075 (selected).
  // Competition / team level: Figma "Pill navigation" 22346:446258 (selected pill with close, separator, filter pills).
  const NEWS_PILLS = ['NRL', 'AFL', 'Football', 'Motorsport', 'Cricket', 'Basketball', 'Boxing', 'MMA', 'Golf'];
  const PILL_SP = { NRL: 'Rugby League', AFL: 'Australian Rules' };
  const PFILTERS = ['Latest', 'Scores', 'Standings', 'Video', 'Opinion'];
  const PSEP = '<svg class="psep" width="16" height="28" viewBox="0 0 16 28" fill="none" aria-hidden="true"><path d="M7.3335 4H8.66683V24H7.3335V4Z" fill="#4D5457"/></svg>';
  function pills(ctx) {
    if (ctx && ctx.flow === 'x') return pillsX(ctx);
    if (ctx && ctx.sp && !ctx.se && !ctx.tm) {
      const short = Object.keys(PILL_SP).find(k => PILL_SP[k] === ctx.sp) || ctx.sp, comps = (SERIES[ctx.sp] || []).map(x => x[0]).filter(n => !/^All /.test(n));
      return `<div class="mpills pnav"><button class="mpill mpx tap" data-a="clear" data-sp="${short}" data-flow="news" aria-pressed="true" aria-label="${short}, selected. Tap to clear">${I.close}<span>${short}</span></button>${PSEP}<span class="pfl">${comps.map(c => `<button class="mpill mpf tap" data-a="pickse" data-sp="${ctx.sp}" data-se="${c}">${c}</button>`).join('')}${PFILTERS.map(f => `<button class="mpill mpf tap" data-a="pf" data-v="${f}">${f}</button>`).join('')}</span></div>`;
    }
    if (!ctx || !ctx.sp || (!ctx.se && !ctx.tm)) {
      const cur = ctx && ctx.sp;
      return `<div class="mpills cat">${NEWS_PILLS.map(p => { const sp = PILL_SP[p] || p, on = sp === cur;
        return `<button class="mpill mcat tap${on ? ' on' : ''}" data-a="${on ? 'clear' : 'pick'}" data-sp="${p}" data-flow="news"${on ? ` aria-pressed="true" aria-label="${p}, selected. Tap to clear"` : ''}>${si(sp)}${p}</button>`; }).join('')}</div>`;
    }
    const lab = ctx.tm || ctx.se, up = ctx.tm ? 'team' : 'comp', short = Object.keys(PILL_SP).find(k => PILL_SP[k] === ctx.sp) || ctx.sp;
    // Same as desktop: sport square (back to sport) + selected crumb in Kayo green, separator, filters
    return `<div class="mpills pnav"><button class="mpsq tap" data-a="pick" data-sp="${short}" aria-label="Back to ${short}">${si(ctx.sp)}</button><button class="mpill mpx tap" data-a="pclear" data-up="${up}" data-sp="${ctx.sp}" data-se="${ctx.se || ''}" aria-label="Clear ${lab}">${I.close}<span>${lab}</span></button>${PSEP}<span class="pfl">${PFILTERS.map(f => `<button class="mpill mpf tap" data-a="pf" data-v="${f}">${f}</button>`).join('')}</span></div>`;
  }
  // Explore pattern (flow x, from Search) keeps its own segmented dropdown pills
  function pillsX(ctx) {
    const flow = ctx.flow || 'news', sp = ctx.sp, se = ctx.se || (ctx.tm ? SER_DEF[sp] || '' : '');
    const seLogo = ((SERIES[sp] || []).find(r => r[0] === se) || [])[1] || 'ms_nba.png';
    const b = (cls, a, inner) => `<button class="pseg ${cls} tap" ${a} data-flow="${flow}" data-sp="${sp}">${inner}</button>`;
    const dd = (s, x = '') => `data-a="sheet" data-s="${s}" data-se="${se}"${x}`;
    const segs = [];
    if (!ctx.se && !ctx.tm) {
      segs.push(b('g l1', dd('sports'), `${si(sp)}${sp}${I.chevD}`), b('', dd('series'), `Series${I.chevD}`));
      if (TEAMS[sp]) segs.push(b('', dd('teams'), `Teams${I.chevD}`));
    } else {
      segs.push(b('ic', `data-a="pickse" data-se="" aria-label="${sp}"`, si(sp)));
      if (ctx.tm) segs.push(b('ic lg', `data-a="pickse" data-se="${se}" aria-label="${se}"`, `<img src="img/${seLogo}" alt="">`), b('g', dd('teams', ` data-tm="${ctx.tm}"`), `${ctx.tm}${I.chevD}`));
      else { segs.push(b('g', dd('series'), `${se}${I.chevD}`)); if (TEAMS[sp]) segs.push(b('', dd('teams'), `Teams${I.chevD}`)); }
    }
    return `<div class="mpills"><button class="mx tap" data-a="clear" data-flow="${flow}" aria-label="Clear">${I.close}</button><span class="pst">${segs.join('')}</span></div>`;
  }

  // ---------- screens ----------
  const SC = {};
  const NEWSX = [['mi_hero', 'Champions League', 'Barcelona face crucial PSG clash in the Champions League', 'barca'], ['ar_0', 'NRL', 'Inside fiery NRL meeting as clubs turn on Storm over Lomax plot', 'lomax'], ['nm_c1_lg', 'AFL', 'AFL trade deadline: Seven deals in frantic final 15 minutes', 'ucl'], ['mi_art1', 'Champions League', 'Quarter-final draw: Real Madrid face Bayern again', 'ucl'], ['sp_25', 'Premier League', 'Postecoglou backs his side after derby defeat', 'ucl'], ['mi_lakers', 'NBA', 'Cavaliers beat Wolves in OT despite Edwards’ 47 points', 'ucl']];
  function homeNews(mode) {
    const card = ([k, c, t, a], cls) => `<div class="${cls} tap" data-a="go" data-s="art" data-art="${a}"><div class="mimg" ${bgi(k)}></div><div class="c">${c}</div><h3>${t}</h3><div class="mmeta">${SRC}<span>1h ago</span></div></div>`;
    const more = `<button class="mhn-all tap" data-a="tab" data-s="news">All news${I.chev}</button>`;
    if (mode === 'rail') return `${h2('Today’s News', { more: ['tab', 'data-s="news"', 'Show all'] })}<div class="mrail mhn-rail">${NEWSX.map(x => card(x, 'mhn-rc')).join('')}</div>`;
    return `${h2('Today’s News', { more: ['tab', 'data-s="news"', 'Show all'] })}<div class="mhn-grid">${card(NEWSX[0], 'mhn-lead')}${NEWSX.slice(1, 5).map(x => card(x, 'mhn-gc')).join('')}</div>${more}`;
  }
  SC.home = () => ({ tab: 'home', over: 1, html: `${top({ over: 1 })}
    <div class="mhero"><div class="trk" data-car>
      <div class="mslide" ${bgi('mi_hero', 'center top')}><span class="mtag">Breaking</span><h2>Barcelona face crucial PSG clash in the Champions League</h2><p>Hansi Flick’s side travel to Paris on 20 October looking to extend their perfect start to the Champions League</p><button class="mbtn w tap" data-a="go" data-s="art" data-art="barca">Read full story ${I.chev}</button></div>
      <div class="mslide" ${bgi('mi_afl360', 'center top')}><span class="mtag">Live</span><h2>AFL 360</h2><p>Monday: It’s Coaches Night, with Gerard and Garry joined by Bulldogs premiership coach Luke Beveridge at the desk, and Adam Kingsley from GWS Giants</p><div class="mbtns"><button class="mbtn b tap" data-a="watch" data-m="gee">${I.playS}Join live</button><button class="mbtn d tap" data-a="watch" data-m="gee" data-from="start">↺ From start</button></div></div>
      <div class="mslide" ${bgi('mi_feat', 'center top')}><span class="mtag">Live</span><h2>AFL Top Plays</h2><p>All the Top Plays from Round 23 of the 2025 AFL regular season.</p><button class="mbtn g tap" data-a="go" data-s="play" data-m="vod" data-ti="AFL Top Plays: Round 23">${I.playS}Watch now</button></div>
    </div><div class="mdots" data-dots><i class="on"></i><i></i><i></i></div></div>
    ${PREF.day !== 'game' ? homeNews(PREF.day) : ''}
    ${h2('Live & Upcoming')}
    <div class="mrail">${tile({ img: 'mi_bs1', lv: 'live', t: 'Geelong vs. Brisbane Lions', d: 'AFL · Round 10', left: 'Q2 10:54', a: 'watch', at: 'data-m="gee"' })}${tile({ img: 'mi_tile1', lv: 'live tv', left: '1 hr 21 min left', t: 'Get Up', d: 'Get Up Show on Kayo' })}${tile({ img: 'mi_tile2', lv: 'Today 4:45pm', lvw: 1, t: 'Brave v Invincibles', d: 'The Hundred Women' })}</div>
    ${h2('Latest Highlights')}
    <div class="mtog"><button class="tap on" data-a="hl" data-v="mini">Mini 20m</button><button class="tap" data-a="hl" data-v="bite">Bite 5m</button></div>
    <div class="mrail" data-hl>${hlTiles('mini')}</div>
    ${h2('Live Channels', { more: ['soon', '', 'Show all'] })}
    <div class="mrail">${tile({ img: 'mi_tile6', lv: 'live tv', left: '1 hr 21 min left', t: 'Abierto de Inglaterra, SESSION 3', d: 'Eurosport 1' })}${tile({ img: 'mi_tile4', lv: 'live tv', left: '42 min left', t: 'First Take', d: 'ESPN' })}${tile({ img: 'mi_nbatile', lv: 'live tv', left: '2 hr left', t: 'SportsCenter', d: 'ESPN' })}</div>
    ${h2('Replays')}
    <div class="mrail">${tile({ img: 'mi_tile5', du: '05:28', t: 'Austria Grand Prix Mini', d: 'MotoGP', a: 'go', at: 'data-s="play" data-m="vod" data-ti="Austria Grand Prix Mini"' })}${tile({ img: 'mi_tile8', du: '02:54:10', t: 'Sydney vs. Geelong: Full Replay', d: 'AFL', a: 'go', at: 'data-s="play" data-m="vod" data-ti="Sydney vs. Geelong: Full Replay"' })}${tile({ img: 'mi_tile7', du: '01:12:35', t: 'Supercars: The Bend', d: 'Supercars' })}</div>
    ${PREF.day !== 'game' ? '' : `${h2('Top Stories', { more: ['tab', 'data-s="news"', 'Show all'] })}
    `}${PREF.day !== 'game' ? '' : `${li({ img: 'mi_sq1', c: 'NBA', t: 'Cavaliers beat Wolves in OT despite Edwards’ 47 points', src: 1, ago: '0m ago · 0m read', art: 'ucl' })}${li({ img: 'mi_sq2', c: 'Football', t: 'Transfer watch: The players and positions on clubs’ radar', src: 1, ago: '0m ago · 0m read', art: 'barca' })}${li({ img: 'mi_sq3', c: 'Football', t: 'Harry Kane wins 2026 Ballon d’Or in Paris', live: 1, art: 'ucl' })}`}
    ${h2('See more of what you love')}<p class="msub">Pick your favourites to personalise your Kayo</p>
    <div style="padding:0 16px">${[['mf_chiefs.png', 'NFL', 'Kansas City Chiefs', 1], ['mb_afl.png', 'Australian Rules', 'AFL Premiership', 1], ['mf_ucl.png', 'Football', 'Champions League', 0], ['mf_wrc.png', 'Motorsport', 'WRC Rally', 0], ['mb_f1.png', 'Motorsport', 'Formula 1', 0]].map(([k, c, n, on]) => `<div class="mrow" style="height:60px;font-weight:700;justify-content:flex-start;gap:12px"><img src="img/${k}" alt="" style="width:40px;height:40px;border-radius:4px;object-fit:contain;background:#1b2326"><span style="flex:1"><small style="display:block;font-size:12px;color:#b3b9bb;font-weight:400">${c}</small>${n}</span><button class="mfol${on ? ' on' : ''}" data-a="follow" aria-pressed="${!!on}"><span class="a">Follow</span><span class="b">Following</span></button></div>`).join('')}
    <div style="text-align:right;padding:16px 0 0;font-size:12px;font-weight:700;color:#b3b9bb">Manage Favourites ›</div></div>
    <div class="mhero" style="height:480px;margin-top:24px"><div class="trk"><div class="mslide" ${bgi('mi_feat', 'center top')}><span class="mtag">Live</span><h2>AFL Top Plays</h2><p>All the Top Plays from Round 23 of the 2025 AFL regular season.</p><button class="mbtn g tap" data-a="go" data-s="play" data-m="vod" data-ti="AFL Top Plays: Round 23">${I.playS}Watch now</button></div></div></div>
    ${h2('Recent shows')}
    <div class="mrail">${tile({ img: 'mi_search', t: 'AFL 360', d: 'Fox Footy' })}${tile({ img: 'mi_tile3', t: 'Baseball Tonight', d: 'ESPN' })}${tile({ img: 'mi_tile4', t: 'First Take', d: 'ESPN' })}</div>` });
  function hlTiles(v) {
    return v === 'mini' ? tile({ img: 'mi_tile5', du: '20:12', t: 'Originals v Superchargers', d: 'The Hundred', a: 'go', at: 'data-s="play" data-m="vod" data-ti="Originals v Superchargers: Mini"' }) + tile({ img: 'mi_tile8', du: '19:40', t: 'Sydney vs. Geelong Mini', d: 'AFL', a: 'go', at: 'data-s="play" data-m="vod" data-ti="Sydney vs. Geelong: Mini"' }) + tile({ img: 'mi_bs2', du: '18:05', t: 'Canelo vs. Munguia Mini', d: 'Boxing', a: 'go', at: 'data-s="play" data-m="vod" data-ti="Canelo vs. Munguia: Mini"' })
      : tile({ img: 'mi_prev', du: '05:02', t: 'Lions’ best goals, grabs and big hits', d: 'AFL', a: 'go', at: 'data-s="play" data-m="vod" data-ti="Lions’ best goals: Bite"' }) + tile({ img: 'mi_tile7', du: '04:48', t: 'The Bend: Race 2 Bite', d: 'Supercars', a: 'go', at: 'data-s="play" data-m="vod" data-ti="The Bend: Race 2 Bite"' }) + tile({ img: 'mi_tile2', du: '05:00', t: 'Brave v Invincibles Bite', d: 'The Hundred Women', a: 'go', at: 'data-s="play" data-m="vod" data-ti="Brave v Invincibles: Bite"' });
  }

  // Score ticker (Figma 23149:253299): live + upcoming, grouped by sport, on the News main pages
  const TKSP = { 'Australian Rules': 'AFL', AFL: 'AFL', 'Rugby League': 'Rugby League', NRL: 'Rugby League', Basketball: 'NBA', NBA: 'NBA', Football: 'Football' };
  function ticker(sp) {
    const want = sp ? TKSP[sp] || sp : null; const groups = {};
    [['live', FIX.live], ['pre', FIX.pre]].forEach(([st, list]) => list.forEach(([g, ms]) => { if (want && g !== want) return; (groups[g] = groups[g] || []).push(...ms.map(m => [m, st])); }));
    const keys = Object.keys(groups); if (!keys.length) return '';
    const card = ([m, st]) => { const M = MATCH[m], live = st === 'live';
      const per = live ? ((M.live[2] || '').replace(/^Live\s*/i, '') || `${parseInt(M.live[3], 10)}’`) : (M.pre || '').replace(/^\w+ /, '');
      const left = live ? '<span class="lvp">Live</span>' : `<span class="dt">${/^Fri/.test(M.pre || '') ? 'Today' : 'Tomorrow'}</span>`;
      const sc = v => live ? `<span class="s${PREF.spoil ? '' : ' hid'}">${PREF.spoil ? v : '-'}</span>` : '';
      return `<div class="tkc tap" data-a="go" data-s="mc" data-m="${m}" data-st="${st}"><div class="mt">${left}<span class="tm">${per}</span></div>${[[M.a, M.live && M.live[0]], [M.b, M.live && M.live[1]]].map(([t, v]) => `<div class="r"><img src="img/${t[2]}" alt=""><b>${t[1]}</b>${sc(v)}</div>`).join('')}</div>`; };
    return `<div class="mtk">${keys.map(g => `<div class="tkg"><div class="lb">${g === 'Rugby League' ? 'NRL' : g}</div><div class="tkr">${groups[g].map(card).join('')}</div></div>`).join('')}</div>`;
  }
  SC.news = () => ({ tab: 'news', html: `${top({ pills: pills() })}${ticker()}
    ${h2('Top Stories', { x: 1, g: 1 })}<p class="msub">Wednesday, 16 April</p>
    ${lg({ img: 'nm_top_lg', t: 'Inside fiery NRL meeting as clubs turn on Storm over Lomax plot: Crawls', d: 'Melbourne Storm have come under heavy fire from rival clubs over their pursuit of Zac Lomax.', c: 'NRL', art: 'lomax' })}
    <div style="margin-top:8px">${li({ img: 'sp_17', c: 'La Liga', t: 'Barcelona’s next chapter: The key questions facing the club', art: 'barca' })}${li({ img: 'mi_sq2', c: 'Football', t: 'Transfer watch: The players and positions on clubs’ radar', art: 'barca' })}${li({ img: 'mi_sq3', c: 'Football', t: 'Harry Kane wins 2026 Ballon d’Or in Paris', live: 1 })}</div>
    ${latest(['Champions League draw: Real Madrid and Bayern meet again', 'Late goal seals derby win as home fans erupt', 'Young Aussie star makes history at Under-19 World Cup', 'Late winner sends Madrid top', 'Nuggets injury blow: Jokic faces six-week wait'], 'ucl')}
    <div class="mrule"></div>
    ${g2([['mi_n43a', 'AFL', '“Strange situation”: Sydney star’s injury puzzle ahead of finals'], ['mi_n43b', 'Formula 1', 'Hamilton and Russell: “Ferrari move was the right call”'], ['nm_s1', 'NBA', 'Nuggets injury blow: Jokic faces six-week wait'], ['nm_s4', 'NBA', 'Countdown is on: NBA locks in tip-off for new season']])}
    ${upcoming(['rma', 'nap'])}
    ${t10h('Top 10 Videos')}
    ${top10(T10ALL)}
    <div class="mrule"></div>
    ${lg({ img: 'nm_b_lg', t: 'McLaren as top favorite: DAZN and Queensberry Promotions confirm landmark exclusive global agreement', d: 'The sports streamer and the Frank Warren-led promotion will team up from next year.', c: 'Boxing', art: 'ucl' })}
    <div style="margin-top:8px">${li({ img: 'nm_b_m1', c: 'NBA', t: '‘Actions speak louder’: Angry All-Star breaks silence on bombshell' })}${li({ img: 'nm_b_m2', c: 'AFL', t: '12-club bidding war: contender set to be raided, 61 off-contract' })}</div>
    ${vAd()}
    ${trending()}
    ${h2('Aussie Rules', { ic: `<img src="img/as_aus-rules.png" alt="">`, more: ['pick', 'data-sp="Australian Rules"', 'More'] })}
    ${lg({ img: 'nm_c1_lg', t: 'Viney opens up on Demons exit after Eagles switch', d: 'Jack Viney admits his Melbourne exit came as a surprise as the premiership midfielder begins a new chapter at West Coast.', c: 'AFL', ago: '16 Oct' })}
    <div style="margin-top:16px">${g2([['nm_c1_s1', 'AFL', 'Finals push: Dockers edge Saints to break into top eight'], ['nm_c1_s2', 'AFLW', 'Roos roar clear: Garner stars in 52-point win']])}</div>
    <div style="margin-top:8px">${li({ img: 'nm_c1_m1', c: 'AFL', t: 'AFL trade deadline: Seven deals in frantic final 15 minutes', ago: '14 Oct' })}${li({ img: 'nm_c1_m3', c: 'AFL', t: 'Will Brodie retires as Port Adelaide delists two forwards', live: 1 })}</div>
    <section class="mrcn"><div class="hd"><h2>Related competition news</h2><button class="tap" data-a="pick" data-sp="Australian Rules">More${I.chev}</button></div><div class="rl">${[['AFL', 'rc_afl', 'data-a="go" data-s="comp" data-sp="Australian Rules" data-se="AFL"'], ['Adelaide Crows', 'rc_ade', 'data-a="go" data-s="team" data-sp="Australian Rules" data-se="AFL" data-tm="Adelaide Crows" data-logo="rc_ade"'], ['Gold Coast Suns', 'rc_gcs', 'data-a="go" data-s="team" data-sp="Australian Rules" data-se="AFL" data-tm="Gold Coast Suns" data-logo="ml_gcs"'], ['AFLW Premiership', 'rq_aflw', 'data-a="go" data-s="comp" data-sp="Australian Rules" data-se="AFLW"'], ['VFL', 'rq_vfl', 'data-a="go" data-s="comp" data-sp="Australian Rules" data-se="VFL"'], ['SANFL', 'rq_sanfl', 'data-a="soon"']].map(([t, k, a]) => `<button class="tap" ${a}><img src="img/${k}.png" alt="">${t}</button>`).join('')}</div></section>
    ${h2('Motorsports', { ic: `<img src="img/as_motor.png" alt="">`, more: ['pick', 'data-sp="Motorsport"', 'More'] })}
    ${lg({ img: 'vd_9', t: 'Door “slammed shut” for one attractive Carlos Sainz option', d: 'The league president insists he won’t stand idly by while football is threatened by wanton spending and financial mismanagement', c: 'Formula 1', ago: '1m ago' })}
    <div style="margin-top:16px">${g2([['t10_5', 'Formula 1', 'Verstappen Secures Dominant Pole Position Ahead of Monaco Grand Prix'], ['vd_10', 'Motorsport', 'Verstappen Secures Dominant Pole Position Ahead of Monaco Grand Prix']])}</div>
    <div style="margin-top:8px">${li({ img: 'vd_11', c: 'Formula 1', t: 'AlphaTauri to take "everything allowed by regulations from Red Bull" in 2024', ago: '1m ago' })}${li({ img: 'mi_n43b', c: 'Formula 1', t: 'Mercedes ‘confrontation’ predicted, lost Lewis Hamilton replacement', ago: '10m ago' })}${li({ img: 'vd_12', c: 'Formula 1', t: 'Door “slammed shut” for one attractive Carlos Sainz option', live: 1 })}${li({ img: 'vd_11', c: 'Formula 1', t: 'AlphaTauri to take "everything allowed by regulations from Red Bull" in 2024', live: 1 })}</div>
    <section class="mrcn"><div class="hd"><h2>Related competition news</h2><button class="tap" data-a="pick" data-sp="Australian Rules">More${I.chev}</button></div><div class="rl">${[['AFL', 'rc_afl', 'data-a="go" data-s="comp" data-sp="Australian Rules" data-se="AFL"'], ['Adelaide Crows', 'rc_ade', 'data-a="go" data-s="team" data-sp="Australian Rules" data-se="AFL" data-tm="Adelaide Crows" data-logo="rc_ade"'], ['Gold Coast Suns', 'rc_gcs', 'data-a="go" data-s="team" data-sp="Australian Rules" data-se="AFL" data-tm="Gold Coast Suns" data-logo="ml_gcs"'], ['AFLW Premiership', 'rq_aflw', 'data-a="go" data-s="comp" data-sp="Australian Rules" data-se="AFLW"'], ['VFL', 'rq_vfl', 'data-a="go" data-s="comp" data-sp="Australian Rules" data-se="VFL"'], ['SANFL', 'rq_sanfl', 'data-a="soon"']].map(([t, k, a]) => `<button class="tap" ${a}><img src="img/${k}.png" alt="">${t}</button>`).join('')}</div></section>
    ${h2('More latest news')}
    <div class="mmore">${[['mi_lakers', 'Formula 1', 'AlphaTauri to take "everything allowed by regulations from Red Bull" in 2024'], ['sp_19', 'Formula 1', 'Mercedes ‘confrontation’ predicted, lost Lewis Hamilton replacement'], ['mi_n43b', 'Formula 1', 'Door “slammed shut” for one attractive Carlos Sainz option'], ['vd_11', 'Category', 'AlphaTauri to take "everything allowed by regulations from Red Bull" in 2024'], ['mi_lakers', 'Formula 1', 'AlphaTauri to take "everything allowed by regulations from Red Bull" in 2024'], ['sp_19', 'Formula 1', 'Mercedes ‘confrontation’ predicted, lost Lewis Hamilton replacement'], ['mi_n43b', 'Formula 1', 'Door “slammed shut” for one attractive Carlos Sainz option']].map(([img, c, t]) => li({ img, c, t, ago: '10m ago' })).join('')}</div>` });

  const FB_TOP = { lg: ['sp_15', 'Real Madrid’s tactical blueprint: Inside Ancelotti’s approach', 'How Real Madrid balance midfield control with attacking freedom under Carlo Ancelotti.'], li: [['sp_17', 'La Liga', 'Barcelona’s next chapter: The key questions facing the club', 'barca'], ['sp_1', 'Football', 'Transfer watch: The players and positions on clubs’ radar'], ['sp_3', 'Football', 'Jürgen Klopp announces decision to step down', 0, 1]] };
  SC.sport = p => { const ctx = { sp: p.sp || 'Football' }; const fb = ctx.sp === 'Football';
    const C0 = COMP[SER_DEF[ctx.sp]];
    const d = fb ? FB_TOP : C0 ? { lg: [C0.img[0], C0.t[0], 'Reaction, analysis and the biggest storylines.'], li: [[C0.img[1], SER_DEF[ctx.sp], C0.t[1]], [C0.img[2], SER_DEF[ctx.sp], C0.t[2]], [C0.img[3], SER_DEF[ctx.sp], C0.t[3], 0, 1]] } : { lg: ['nm_c1_lg', `${ctx.sp}: Everything you need to know this week`, 'Reaction, analysis and the biggest storylines.'], li: [['nm_c1_m1', ctx.sp, 'Trade deadline: Seven deals in frantic final 15 minutes'], ['nm_c1_m2', ctx.sp, 'Star leads race for delisted ruck'], ['nm_c1_m3', ctx.sp, 'Veteran retires as club delists two forwards', 0, 1]] };
    const G = fb || !C0 ? [['sp_4', ctx.sp, 'PSG delivers a harsh reality check to City'], ['sp_5', ctx.sp, 'No place like Rome: Mourinho gets last laugh'], ['sp_6', ctx.sp, 'Inter’s defensive woes mount after 4-3 collapse'], ['sp_7', ctx.sp, 'Liverpool’s front four gets a little more fab']] : [4, 5, 6, 7].map(i => [C0.img[i], SER_DEF[ctx.sp], C0.t[i]]);
    const T10 = fb || !C0 ? [['mi_sv1', ctx.sp, 'Kane’s hat-trick in Munich'], ['mi_sv2', ctx.sp, 'Bellingham’s late winner'], ['mi_v4', ctx.sp, 'Madueke strikes late'], ['sp_11', ctx.sp, 'Neale steps down as co-captain']] : [0, 4, 5, 6].map(i => [C0.img[i], SER_DEF[ctx.sp], C0.t[i]]);
    return { tab: 'news', html: `${top({ pills: pills(ctx) })}${ticker(ctx.sp)}
    ${h2(`${ctx.sp} Top Stories`, { x: 1, g: 1, ic: `<img src="img/as_${SPI[ctx.sp] || 'football'}.png" alt="">` })}
    ${lg({ img: d.lg[0], t: d.lg[1], d: d.lg[2], c: ctx.sp, art: 'ucl' })}
    <div style="margin-top:8px">${d.li.map(([img, c, t, art, live]) => li({ img, c, t, art: art || 'ucl', live })).join('')}</div>
    ${latest(LATEST[ctx.sp] || (C0 ? C0.t.slice(4) : LATEST.Football), 'ucl')}
    <div class="mrule"></div>${g2(G)}
    ${t10h(`Top 10 ${ctx.sp} Videos`)}${top10([...T10, ...T10ALL].slice(0, 10))}
    ${ctx.sp === 'Cricket' ? `${h2('Videos', { more: ['go', 'data-s="video"', 'More'] })}<div class="mlg tap" data-a="go" data-s="play" data-m="vod" data-ti="Day two highlights: England fight back">${vc('vd_3', '12:40', 193)}<h3 style="font-size:18px">Day two highlights: England fight back as Head falls for 152</h3><div class="mmeta"><b>Cricket</b><span>12m ago</span></div></div><div style="height:16px"></div>${vrows([['vd_2', 'Cricket', 'Test cricket: talking points'], ['mi_v1', 'Cricket', 'Inside the dressing room'], ['nm_t10_3', 'Cricket', 'Best catches of the summer']])}` : `${h2('Videos', { more: ['go', 'data-s="video"', 'More'] })}<div class="mlg tap" data-a="go" data-s="play" data-m="vod" data-ti="Arsenal held by 10-man Chelsea">${vc('sp_10', '12:40', 193)}<h3 style="font-size:18px">Arsenal held by 10-man Chelsea, Isak ends drought to fire for Liverpool</h3><div class="mmeta"><b>${ctx.sp}</b><span>12m ago</span></div></div><div style="height:16px"></div>${vrows([['sp_12', ctx.sp, 'Premier League: talking points'], ['sp_13', ctx.sp, 'Inside the dressing room'], ['sp_14', ctx.sp, 'Best saves of the round']])}`}
    ${fb ? `${h2('La Liga', { ic: '<img src="img/rq_laliga.png" alt="">', more: ['sheet', 'data-s="series" data-flow="news" data-sp="Football"', 'More'] })}${lg({ img: 'sp_15', t: 'Real Madrid’s tactical blueprint: Inside Ancelotti’s approach', c: 'La Liga' })}<div style="margin-top:8px">${li({ img: 'sp_16', c: 'La Liga', t: 'La Liga transfer watch: How clubs build for the future' })}${li({ img: 'sp_18', c: 'La Liga', t: 'La Liga tactics: Why the wide players matter', live: 1 })}</div>
    ${vAd()}
    ${h2('Premier League', { ic: '<img src="img/rq_pl.png" alt="">', more: ['pickse', 'data-sp="Football" data-se="Premier League"', 'More'] })}${g2([['sp_25', 'Premier League', 'Jürgen Klopp announces decision to step down'], ['sp_26', 'Premier League', 'Liverpool after Klopp: The challenge of following a club great'], ['sp_27', 'Premier League', 'Premier League title race: Why squad depth matters'], ['sp_28', 'Premier League', 'Transfers: How clubs plan their next move']])}` : ''}` };
  };
  const COMP = {
    'FIFA World Cup': { logo: null, img: ['cp_0', 'cp_1', 'cp_2', 'cp_3', 'cp_4', 'cp_5', 'cp_6', 'cp_7'], t: ['World Cup 2026: The ultimate guide to the 48-team tournament', 'Pochettino names provisional USA squad', 'Mbappé: “This is the one trophy that matters”', 'Socceroos book their place with win in Jeddah', 'Group of death: The draw’s toughest groups', 'Host cities ready for record crowds', 'Five breakout stars to watch', 'Messi confirms he will play'] },
    'Champions League': { logo: 'rq_ucl', img: ['mi_art1', 'sp_4', 'sp_5', 'sp_6', 'mi_art2', 'sp_7', 'cp_14', 'cp_15'], t: ['Quarter-final draw: Real Madrid face Bayern again', 'PSG deliver harsh reality check to City', 'No place like Rome: Mourinho gets last laugh', 'Inter’s defensive woes mount after 4-3 collapse', 'City the side to avoid in the last eight', 'Liverpool held by PSG in Anfield thriller', 'Vinícius stars as Madrid edge City', 'Late winner sends Madrid top'] },
    'Premier League': { logo: 'rq_pl', img: ['sp_25', 'sp_26', 'sp_27', 'sp_28', 'sp_8', 'sp_9', 'sp_29', 'sp_30'], t: ['Premier League Power Rankings: Brighton impress, City on top', 'Klopp: The challenge of following a club great', 'Title race: Why squad depth matters', 'Transfers: How clubs plan their next move', 'Derby demolition: Brighton smash Palace 5-0', 'United denied: Calvert-Lewin rescues Leeds', 'Arsenal’s new No.9 explained', 'Spurs plot January move'] },
    LaLiga: { logo: 'rq_laliga', img: ['sp_15', 'sp_16', 'sp_17', 'sp_18', 'sp_25', 'sp_26', 'cp_14', 'cp_21'], t: ['Real Madrid edge Barcelona in El Clásico', 'La Liga transfer watch', 'Yamal: “We will come back stronger”', 'Clásico ratings: Vinícius and Bellingham shine', 'Barcelona midfield reshuffle', 'Real Madrid consider bold return', 'Carvajal leads Madrid celebrations', 'Bellingham fit for Atlético clash'] },
    NRL: { logo: 'mb_nrl.png', img: ['nm_top_lg', 'ar_0', 'ar_2', 'ar_3', 'sp_14', 'vd_4', 'ar_2', 'ar_0'], t: ['Inside fiery NRL meeting as clubs turn on Storm over Lomax plot', 'Panthers dominate Broncos to stay perfect at home', 'Eels confirm stance on Lomax release', 'Raiders youngster seals win with late field goal', 'Souths star cleared to play after judiciary scare', 'Five things we learned from Round 18', 'Storm move to lock in key forward until 2029', 'Broncos lock in Reynolds for finals push'] },
    NRLW: { logo: 'mb_nrl.png', img: ['ar_2', 'nm_top_lg', 'ar_3', 'sp_14', 'ar_0', 'vd_4', 'ar_0', 'ar_3'], t: ['NRLW: Knights march on with dominant win', 'Broncos edge Roosters in NRLW thriller', 'Titans star named Dally M frontrunner', 'NRLW expansion: Two new clubs confirmed', 'Grand final venue locked in', 'Five takeaways from the weekend', 'Cowboys sign Jillaroos playmaker', 'NRLW Team of the Week'] },
    'State of Origin': { logo: 'mb_nrl.png', img: ['ar_0', 'nm_top_lg', 'ar_2', 'ar_3', 'sp_14', 'vd_4', 'ar_2', 'ar_3'], t: ['Blues name bolter for Game I', 'Maroons coach backs veterans for decider', 'Origin I: Five things to watch', 'Cleary cleared for Origin camp', 'Suncorp sells out in record time', 'Origin ratings: Who stood up', 'Queensland injury update', 'Fittler: “We need to be braver”'] },
    AFL: { logo: 'mb_afl.png', img: ['nm_c1_lg', 'nm_c1_m1', 'nm_c1_m2', 'nm_c1_m3', 'mc_hl1', 'mc_hl2', 'mc_hl3', 'mi_feat'], t: ['Viney opens up on Demons exit after Eagles switch', 'AFL trade deadline: Seven deals in frantic final 15 minutes', 'North leads race for delisted Tigers ruck', 'Will Brodie retires as Port Adelaide delists two forwards', 'Cats hold off Lions in Super Saturday thriller', 'Cameron kicks five as Geelong go top', 'Dangerfield: “This group is ready”', 'Lions roar: Bailey stars at the Gabba'] },
    AFLW: { logo: 'rq_aflw.png', img: ['nm_c1_s2', 'nm_c1_s1', 'nm_c1_s3', 'mc_hl4', 'nm_c1_m2', 'mc_hl1', 'nm_c1_m1', 'mi_prev'], t: ['Roos roar clear: Garner stars in 52-point win', 'Finals push: Dockers edge Saints', 'Lions’ AFLW stars sign extensions', 'Crows confirm AFLW captain for 2027', 'AFLW Team of the Week', 'Swans clinch first AFLW final', 'Best goals of the AFLW round', 'Bombers rookie wins Rising Star nod'] },
    VFL: { logo: 'rq_vfl.png', img: ['mc_hl2', 'nm_c1_m3', 'mc_hl3', 'nm_c1_m1', 'mc_hl4', 'nm_c1_s3', 'mc_hl1', 'nm_c1_m2'], t: ['VFL grand final preview', 'Young Cat earns AFL debut call-up', 'Box Hill seal top spot', 'VFL Team of the Year named', 'Werribee star wins Liston Trophy', 'Five VFL players set for the draft', 'Casey hold off Footscray', 'Coach of the Year announced'] },
    'Test Cricket': { logo: 'ql_test.png', img: ['mi_st1', 'sp_13', 'vd_2', 'mi_v3', 'vd_3', 'mi_sc2', 'mi_v1', 'sp_12'], t: ['Beardman gets Smith as England fight back on day two', 'Head smashes century as Australia take control', 'Cummins confirms fitness for Boxing Day Test', 'Selectors name uncapped quick for ODI series', 'Young Aussie star makes history at Under-19 World Cup', 'England coach backs top order despite collapse', 'Five takeaways from the first Test', 'Spinner ruled out of tour with finger injury'] },
    NBA: { logo: 'ms_nba.png', img: ['nm_s1', 'nm_s4', 'mi_sq1', 'mi_sq4', 'nm_b_m1', 'sc_cv_3', 'sc_cv_4', 'nm_s1'], t: ['Nuggets injury blow: Jokic faces six-week wait', 'Countdown is on: NBA locks in tip-off', 'Cavaliers beat Wolves in OT', 'Bronny James’ breakout night', '‘Actions speak louder’: All-Star breaks silence', 'Celtics outlast Lakers in classic', 'Heat edge Nuggets late', 'Power rankings: Thunder still on top'] }
  };
  SC.comp = p => { const c = COMP[p.se] || COMP['FIFA World Cup']; const ctx = { sp: p.sp || 'Football', se: p.se, seLogo: c.logo };
    return { tab: 'news', html: `${top({ pills: pills(ctx) })}${ticker(ctx.sp)}
    ${h2(`${p.se} Stories`, { x: 1, g: 1, ic: c.logo ? `<img src="img/${c.logo.includes('.') ? c.logo : c.logo + '.png'}" alt="">` : `<img src="img/as_${SPI[ctx.sp] || 'football'}.png" alt="">` })}
    ${lg({ img: c.img[0], t: c.t[0], d: 'Everything you need to know ahead of the next round.', c: p.se, art: 'ucl' })}
    <div style="margin-top:8px">${[1, 2, 3].map(i => li({ img: c.img[i], c: p.se, t: c.t[i], live: i === 3 })).join('')}</div>
    ${latest([c.t[4], c.t[5], c.t[6], c.t[7], c.t[2]], 'ucl')}
    ${p.se === 'Champions League' || p.se === 'FIFA World Cup' ? upcoming(['rma', 'nap']) : p.se === 'AFL' ? upcoming(['bri', 'sws']) : ''}
    <div class="mrule"></div>${g2([4, 5, 6, 7].map(i => [c.img[i], p.se, c.t[i]]))}
    ${h2('Videos', { more: ['go', 'data-s="video"', 'More'] })}${vrows([[c.img[1], p.se, c.t[1] + ': Highlights'], [c.img[2], p.se, c.t[2]]])}` };
  };
  // Team page video rail (Kayo app "Latest Replays / Minis / Bites / Shows")
  const tmRail = (title, items, sub, noMenu) => `${h2(title, { more: ['go', 'data-s="video"', 'More'] })}<div class="mrail tmrp">${items.map(([k, d, t]) => `<div class="rpc tap" data-a="go" data-s="play" data-m="vod" data-ti="${t}"><div class="mimg" ${bgi(k)}>${d ? `<span class="dt">${d}</span>` : ''}</div><div class="tx"><div><b>${t}</b>${sub ? `<span>${sub}</span>` : ''}</div>${noMenu ? '' : '<i>•••</i>'}</div></div>`).join('')}</div>`;
  const TSH = t => (t || '').split(' ').slice(-1)[0];
  SC.team = p => { const sp = p.sp || 'Football'; const BRO = p.tm === 'Brisbane Broncos'; const ctx = { sp, se: p.se || SER_DEF[sp], tm: p.tm, seLogo: p.logo };
    const ti = TEAMINFO[p.tm] || [SPORT_HERO[sp] || 'sp_15', `${p.tm}: Everything you need to know this week`, `The latest news, results and analysis on ${p.tm}.`, null];
    const mk = ti[3] && MATCH[ti[3]] ? ti[3] : null;
    return { tab: 'news', html: `<div class="mtop tmbar">${pills(ctx)}</div><div class="mhero" style="height:564px"><div class="trk" data-car><div class="mslide" ${bgi(ti[0], 'center top')}><h2>${ti[1]}</h2><p>${ti[2]}</p><button class="mbtn g tap" data-a="go" data-s="play" data-m="vod" data-ti="${ti[1]}" data-img="${ti[0]}">${I.playS}Watch Now</button></div><div class="mslide" ${bgi(BRO ? 'br_p1' : SPORT_HERO[sp] || 'sp_15', 'center top')}><h2>${p.tm}: Season so far</h2><p>Every goal, every big moment and the story of ${p.tm}’s season.</p><button class="mbtn g tap" data-a="go" data-s="play" data-m="vod" data-ti="${p.tm}: Season so far">${I.playS}Watch Now</button></div></div><div class="mdots" data-dots><i class="on"></i><i></i></div></div>
    ${mk ? upcoming([mk]) : ''}
    ${h2(`${p.tm} Top Stories`, { x: 1, g: 1, ic: `<img src="img/${p.logo ? (/\./.test(p.logo) ? p.logo : p.logo + '.png') : 'as_football.png'}" alt="">` })}
    ${lg({ img: BRO ? 'br_l1' : ti[0], t: ti[1], d: ti[2], c: p.tm, ago: '1h ago' })}
    <div style="margin-top:8px">${li({ img: BRO ? 'br_l2' : SPORT_HERO[sp] || 'sp_15', c: p.tm, t: `Coach confirms team changes for ${p.tm} this weekend`, art: 'ucl' })}${li({ img: 'nm_c1_m2', c: p.tm, t: `Injury update: ${p.tm} star cleared to play`, art: 'ucl', live: 1 })}</div>
    ${tmRail('Latest Replays', [[BRO ? 'br_rp1' : 'nm_top_lg', BRO ? '' : 'SEP 3', `Bulldogs v ${TSH(p.tm)}`], ['ar_3', 'AUG 27', `${TSH(p.tm)} v Storm`], ['ar_0', 'AUG 20', `Roosters v ${TSH(p.tm)}`]], `${p.se || SER_DEF[sp] || sp} 2026`)}
    ${latest([`${p.tm} name unchanged side for this weekend`, `Coach: “${p.tm} have to be better at the contest”`, `${p.tm} confirm two re-signings ahead of next season`, `Injury update: ${p.tm} star cleared to play`, `Five things we learned from ${p.tm}’s last game`], 'ucl')}
    ${tmRail('Latest Minis', [[BRO ? 'br_mini1' : 'ar_2', '', `Bulldogs v ${TSH(p.tm)}`], ['sp_14', '', `${TSH(p.tm)} v Storm`]], `${p.se || SER_DEF[sp] || sp} 2026 | Highlights`)}
    ${h2(`More ${TSH(p.tm)} News`)}<div style="margin-top:4px">${g2([[BRO ? 'br_l2' : 'ar_2', p.tm, `${TSH(p.tm)} lock in key forward until 2029`], [BRO ? 'br_l1' : 'nm_c1_m3', p.tm, `Five takeaways from ${TSH(p.tm)}’s win`], ['sp_14', p.tm, `Fans react to ${TSH(p.tm)}’s new jersey`], ['nm_c1_m1', p.tm, `Who replaces the injured captain?`]])}</div>
    ${tmRail('Latest Bites', [[BRO ? 'br_bite1' : 'ar_0', '', `Bulldogs v ${TSH(p.tm)}`], ['ar_3', '', `${TSH(p.tm)} v Storm`]], 'Bites')}
    ${trending(`${TSH(p.tm)} Trending`, BRO ? [['br_p2', 'Walsh’s match-winning try'], ['br_p3', 'Carrigan fires up the crowd'], ['br_p1', 'Reynolds’ best plays of 2026'], ['mi_st3', 'Origin III: The best tries']] : undefined)}
    ${h2(`${TSH(p.tm)} Analysis`)}<div style="margin-top:8px">${li({ img: 'ar_2', c: 'Analysis', t: `Why ${TSH(p.tm)}’s new attack is working`, art: 'ucl' })}${li({ img: 'ar_3', c: 'Analysis', t: `Ratings: how every ${TSH(p.tm)} player performed`, art: 'ucl' })}${li({ img: 'nm_c1_m1', c: 'Opinion', t: `The finals case for ${TSH(p.tm)}`, art: 'ucl' })}</div>
    ${tmRail('Shows', [[BRO ? 'br_show1' : 'mi_feat', '', 'Road to the Grand Final'], ['nm_top_lg', '', `${sp === 'Rugby League' ? 'NRL' : sp} Top Plays`]], '', 1)}
    ${h2('Press Conferences', { more: ['go', 'data-s="video"', 'More'] })}${vrows([[ti[0], p.tm, `${p.tm}: Best moments`], [SPORT_HERO[sp] || 'sp_15', p.tm, `Inside ${p.tm} training`], ['ar_0', p.tm, `Coach’s press conference: “We’re building something”`]])}` };


  };

  // Video page (Figma 22424:412443)
  const vRow = ([k, c, t, d, ago]) => `<div class="vrw tap" data-a="go" data-s="play" data-m="vod" data-ti="${t}"><div class="mimg cv" ${bgi(k)}><span class="pa">${typeof ICON !== 'undefined' ? ICON.daznPlay : ''}</span><span class="du">${d || '08.15'}</span></div><div class="tx"><div><div class="tg">${c}</div><h4>${t}</h4></div><div class="ag">${ago || '1m ago'}</div></div></div>`;
  const vSec = (title, rows) => `<section class="vsec"><div class="vsh"><h2>${title}</h2><span class="vch">${I.chev}</span></div><div class="vls">${rows.map(vRow).join('')}</div></section>`;
  const mcAd = () => `<div class="mcad"><div class="im mimg" ${bgi('ad_binge_w')}></div><div class="mcbar"><span>Watch now on Binge</span><button class="tap" data-a="soon">Watch now${I.arrowUR}</button></div></div>`;
  const vAd = () => `<div class="vad"><small>Advertisement</small><div class="mimg tap" data-a="soon" ${bgi('ad_binge_w')}></div></div>`;
  SC.video = () => ({ tab: 'news', html: `${top({ back: 'Video' })}
    <div class="mpills cat vpills">${['NRL', 'AFL', 'Football', 'Motorsport', 'Cricket', 'Basketball', 'Boxing'].map(s => `<span class="mpill mcat">${si(s === 'NRL' ? 'Rugby League' : s === 'AFL' ? 'Australian Rules' : s)}${s}</span>`).join('')}</div>
    <div class="vpg">
      <section class="vmw"><div class="vmh"><span class="sq">${typeof ICON !== 'undefined' ? ICON.icoPlay : ''}</span><h2>Must Watch Videos</h2></div>
        <div class="vmain tap" data-a="go" data-s="play" data-m="vod" data-ti="Arsenal held by 10-man Chelsea"><div class="mimg im" ${bgi('vd_0')}><span class="pb">${typeof ICON !== 'undefined' ? ICON.daznPlay : ''}</span></div><div class="tx"><div><div class="tg">Football</div><h3>Arsenal held by 10-man Chelsea; Isak ends drought to fire Liverpool</h3></div><div class="ag">1m ago</div></div></div>
        <div class="vline"></div>
        <div class="vls">${[['vd_1', 'Football', 'Premier League talking points: The moments that matter', '08.15'], ['vd_2', 'Football', 'Postecoglou: “We need to be braver” after derby defeat', '04.32'], ['vd_3', 'Football', 'Every goal from a wild weekend of football', '11.06'], ['mi_v4', 'Football', 'Madueke strikes late to rescue a point', '02.48']].map(vRow).join('')}</div>
      </section>
      <section class="vt10">${t10h('Top 10 Videos')}${top10(T10ALL)}</section>
      ${vAd()}
      ${vSec('Football', [['vd_5', 'Champions League', 'Bayern Munich stun PSG with late winner in Group A thriller', '03.08', '2m ago'], ['vd_6', 'Premier League', 'Arsenal maintain top spot after intense 2-1 victory over City', '11.43', '15m ago'], ['vd_7', 'La Liga', 'Barcelona edge Real Madrid in El Clásico with dramatic late goal', '05.26', '45m ago'], ['vd_8', 'Serie A', 'Inter Milan claim Derby della Madonnina bragging rights over AC Milan', '02.22', '1h ago']])}
      ${vSec('Aussie Rules', [['mc_hl1', 'AFL', 'On the mark: the set shots that decided the grand final', '02.01', '2m ago'], ['mc_hl2', 'Aussie Rules', 'Premiership football: what it takes to lift the cup', '07.17', '15m ago'], ['mc_hl3', 'Aussie Rules', 'How contested marks and clean handballs win tight games', '11.35', '45m ago'], ['mc_hl4', 'AFL', 'From training drills to game day: building a footy champion', '08.40', '1h ago']])}
      ${vSec('Boxing', [['vd_13', 'Heavyweight', 'Inside the ring: power punches and heavyweight glory', '00.07', '2m ago'], ['vd_14', 'Boxing', 'Championship boxing: what it takes to win the belt', '10.13', '15m ago'], ['vd_15', 'Boxing', 'How footwork and timing turn close rounds into wins', '01.57', '45m ago'], ['vd_16', 'MMA', 'From sparring to fight night: building a boxing champion', '07.27', '1h ago']])}
      ${vSec('Motorsport', [['vd_9', 'Formula 1', 'Inside the paddock: pit strategy and tyre battles', '11.41', '2m ago'], ['vd_10', 'Formula 1', 'Championship Formula 1: what it takes to lift the title', '05.06', '15m ago'], ['vd_11', 'Formula 1', 'How tyre management and strategy turn close races into wins', '03.03', '45m ago'], ['vd_12', 'Formula 1', 'From testing to race day: building a Formula 1 champion', '05.29', '1h ago']])}
      ${vAd()}
    </div>` });

  // ---------- fixtures ----------
  let DAY = TODAY, LIVEONLY = false, FSP = null; const BELL = {}; const FMAP = { 'Australian Rules': 'AFL', AFL: 'AFL', 'Australian football': 'AFL', NRL: 'Rugby League', Rugby: 'Rugby League', Football: 'Football', Basketball: 'NBA', NBA: 'NBA', NFL: 'NFL' };
  SC.fixtures = () => { const st = DAY < TODAY ? 'ft' : DAY > TODAY ? 'pre' : 'live';
    return { tab: 'fixtures', html: `<div class="mtop">${`<div class="mpills" style="padding-top:8px"><button class="mpill pdd ${FSP ? 'gr' : 'go'} tap" data-a="sheet" data-s="sports" data-flow="fix">${I.grid.replace(/#40F87F/g, FSP ? '#B3B9BB' : '#40F87F')}${FSP && !['AFL', 'NFL', 'Rugby League'].includes(FSP) ? FSP : 'All sports'}${I.chevD}</button><button class="mpill gr tap" data-a="soon" aria-label="Favourites">${I.heart}</button>${[['AFL', 'mb_afl', 'AFL'], ['NFL', 'mb_nfl', 'NFL'], ['NRL', 'mb_nrl', 'Rugby League']].map(([t, k, v]) => `<button class="mpill ${FSP === v ? 'go' : 'gr'} tap" data-a="fsp" data-v="${v}"><img src="img/${k}.png" alt="">${t}</button>`).join('')}</div>`}
      <div class="mdates"><button class="lvx tap${LIVEONLY ? ' on' : ''}" data-a="liveonly">LIVE</button><div class="dl"><span class="dsel"></span>${DAYS.map(([d, n], i) => `<button class="mday tap${i === DAY ? ' on' : ''}" data-a="day" data-i="${i}">${d}<small>${n} Oct</small></button>`).join('')}</div><button class="cal tap" data-a="soon" aria-label="Calendar">${I.cal}</button></div></div>
      <div class="fxl">${fxList(st)}</div>` };
  };
  function fxList(st) { return `${(L => L.length ? L : [['', []]])(FIX[st].filter(([sp]) => !FSP || sp === FSP)).map(([sp, ms]) => !sp ? `<div style="padding:48px 16px;text-align:center;color:#b3b9bb;font-size:14px">No ${FSP} fixtures on this day</div>` : [sp, ms]).map(x => typeof x === 'string' ? x : x).filter(x => typeof x === 'string').join('')}${FIX[st].filter(([sp, ms]) => (!LIVEONLY || st === 'live') && (!FSP || sp === FSP)).map(([sp, ms]) => `<div class="msport" data-a="sect">${sp}${I.chevD}</div><div class="mfx-wrap"><div class="mfx-list">${ms.map(m => fxCard(m, st)).join('')}</div></div>`).join('')}`; }
  const FDATE = () => `${DAYS[DAY][0] === 'Today' ? 'Fri' : DAYS[DAY][0]} ${DAYS[DAY][1]} Oct`;
  // Match tile (Figma 23177:25607, states from component set 22751:292810): logos either side, names stacked in the middle
  function fxCard(m, st, o = {}) {
    const M = MATCH[m], live = st === 'live', ft = st === 'ft', pre = !live && !ft;
    const t = (M.pre || '').replace(/^\w+ /, '');
    const right = live ? '<span class="lvl">Live</span>' : `<span class="tr">${ft ? FDATE() + ', ' + t : t}</span>`;
    const mc = `<button class="tap" data-a="go" data-s="mc" data-m="${m}" data-st="${st}">Match Centre</button>`;
    const full = M.sp === 'AFL' || M.sp === 'NRL' ? 150 : 120;
    let cta = '';
    if (live) cta = `<div class="bs">${M.rights ? `<button class="g tap" data-a="watch" data-m="${m}" data-st="live">${I.playS}Watch now</button>` : ''}${mc}</div>`;
    else if (ft) cta = `<div class="bs">${mc}</div>${M.rights ? `<div class="pbc">${(b => `<div class="h">${b[0]}${b[1]}</div>${b[2]}`)([['Bite', '5m'], ['Mini', '20m'], ['Full replay', full + 'm']].map(([n, d], k) => `<button class="tap${k === 2 ? ' w' : ''}" data-a="go" data-s="play" data-m="${m}" data-st="ft" data-v="${n === 'Full replay' ? 'Full Replay' : n}"><b>${n}</b><span>${d}</span></button>`))}</div>` : ''}`;
    const card = `<div class="mt2${pre ? ' tap' : ''}" ${pre ? `data-a="go" data-s="mc" data-m="${m}" data-st="pre"` : ''}><div class="hd"><span class="l">${M.sp === 'AFL' ? 'AFL' : M.comp}<i></i><span>${M.rnd}</span></span>${right}</div><div class="dv"></div><div class="tm"><img src="img/${M.a[2]}" alt=""><b>${M.a[0]} vs. ${M.b[0]}</b><img src="img/${M.b[2]}" alt=""></div>${cta}</div>`;
    return `<div class="mfx2">${card}${pre && M.avail ? `<div class="avb"><span>${M.avail}</span><button class="tap${BELL[m] ? ' on' : ''}" data-a="bell" data-m="${m}" aria-label="Remind me">${I.bell}</button></div>` : ''}</div>`;
  }
  // Upcoming matches (Figma 22684:290648): stacked tiles with "Available on Kayo Sports" bar + See more games
  function upcoming(keys, title = 'Upcoming matches') {
    const card = m => { const M = MATCH[m], t = (M.pre || '').replace(/^\w+ /, '');
      return `<div class="mup2"><div class="tp tap" data-a="go" data-s="mc" data-m="${m}" data-st="pre"><div class="hd"><span class="l">${M.sp === 'AFL' ? 'AFL' : M.sp}<i></i><span>${M.rnd}</span></span><span class="tr">${t}</span></div><div class="dv"></div><div class="tm"><img src="img/${M.a[2]}" alt=""><b>${M.a[0]} vs. ${M.b[0]}</b><img src="img/${M.b[2]}" alt=""></div></div><div class="av"><span>Available on Kayo Sports</span><button class="tap" data-a="watch" data-m="${m}" data-st="pre">Watch Now${I.arrowUR}</button></div></div>`; };
    return `<section class="mups">${h2(title, { more: ['tab', 'data-s="fixtures"', ' '] })}<div class="lst">${keys.map(card).join('')}</div><button class="more tap" data-a="tab" data-s="fixtures">See more games${I.chev}</button></section>`;
  }




  // ---------- match centre ----------
  const TEAMX = { GEE: ['15-5', '#1c3c63'], BRI: ['14-6', '#a30046'], COL: ['12-8', '#5b5b5b'], PTA: ['13-7', '#008aab'], SPU: ['6-3-2', '#132257'], ARS: ['8-2-1', '#ef0107'], MCI: ['7-2-2', '#6cabdd'], AVL: ['5-3-3', '#670e36'], SYD: ['14-6', '#e2231a'], NQL: ['11-9', '#002b5c'], MIA: ['8-14', '#98002e'], BKN: ['7-15', '#3d4549'], RMA: ['9-1-1', '#ffffff'], BAY: ['10-0-1', '#ed0038'], NAP: ['6-3-2', '#12a0d7'], GWS: ['13-7', '#f15c22'], PEN: ['16-3', '#2b2b2b'] };
  const LONGD = { live: 0, ft: 1 };
  function scoreHero(m, st, compact) {
    const M = MATCH[m], tx = ab => TEAMX[ab] || ['0-0', '#3d4549'];
    const t = x => ({ n: x[0], ab: x[1], logo: 'img/' + x[2], rec: tx(x[1])[0], col: tx(x[1])[1] });
    const S2 = st === 'live' ? 'live' : st === 'ft' ? 'final' : 'pre';
    let cta = null;
    if (!compact && M.rights && st !== 'pre') cta = !U.sub ? { label: `Subscribe to watch ${st === 'live' ? 'live' : 'replay'}`, attrs: `data-a="paywall" data-m="${m}"` } : { label: st === 'live' ? 'Watch live' : 'Watch replay', attrs: `data-a="watch" data-m="${m}" data-st="${st}"` };
    return window.scoreHero({ size: 'm', st: S2, meta: [M.comp, M.rnd, M.venue], date: ['Fri 17 Oct', M.pre], a: t(M.a), b: t(M.b), sa: st === 'live' ? M.live[0] : M.ft[0], sb: st === 'live' ? M.live[1] : M.ft[1], chip: st === 'live' ? M.live[2] : '', clock: st === 'live' ? M.live[3] : '', countdown: 5459, cta, hide: false }); // inside a Match Centre the result is always shown, regardless of Show results
  }
  const FACES = [['J', 'Cameron', 'Geelong', 'pf_1'], ['E', 'Hipwood', 'Brisbane', 'pf_3'], ['M', 'Holmes', 'Geelong', 'pf_2'], ['P', 'Dangerfield', 'Geelong', 'pf_4'], ['C', 'Rayner', 'Brisbane', 'pf_5'], ['W', 'Ashcroft', 'Brisbane', 'pf_3']];
  const SPW = (html, st) => false ? `<div class="spw">${html}<button class="spo tap" data-a="reveal">${I.eyeOff}<span>Results hidden</span><b>Tap to reveal</b></button></div>` : html;
  function mcBody(m, st, tab) {
    const M = MATCH[m], afl = M.sp === 'AFL', A_ = M.a[1], B_ = M.b[1];
    const s = st === 'ft' ? M.ft : st === 'live' ? M.live : [0, 0];
    const summary = `<div class="mcd"><h3>Summary</h3><table class="msum"><tr><th></th>${afl ? '<th>Q1</th><th>Q2</th><th>' + (st === 'ft' ? 'FT' : 'Q3') + '</th>' : '<th>HT</th><th>' + (st === 'ft' ? 'FT' : 'Now') + '</th>'}</tr>
      ${[[M.a, s[0]], [M.b, s[1]]].map(([t, v], i) => `<tr><td><span class="tn"><img src="img/${t[2]}" alt="">${t[1]}</span></td>${afl ? `<td>${['2.3', '1.6'][i]}</td><td>${['5.6', '5.6'][i]}</td><td>${['11.9', '18.14'][i]} (${v})</td>` : `<td>${Math.min(v, 1)}</td><td>${v}</td>`}</tr>`).join('')}</table></div>`;
    const players = `<div class="mcd mtp"><h3>Top Players<span class="pbx tap" data-a="tab" data-s="Player Stats">Player Stats${I.chev}</span></h3>${afl ? [['Goals', [0, 1, 2], [5, 4, 5]], ['Disposals', [3, 4, 5], [30, 26, 21]], ['Marks', [3, 4, 5], [9, 4, 3]]].map(([g, ix, v]) => `<div class="gt">${g}</div>${ix.map((x, j) => { const f = FACES[x]; return `<div class="pr"><img src="img/${f[3]}.jpg" alt=""><span class="n"><span>${f[0]}</span> ${f[1]}<small>${f[2]}</small></span><span class="v">${v[j]}</span></div>`; }).join('')}`).join('')
      : [['Goals', [[M.a, 'Son', 1], [M.b, 'Saka', 1]]], ['Shots on target', [[M.b, 'Ødegaard', 3], [M.a, 'Maddison', 2]]]].map(([g, rows]) => `<div class="gt">${g}</div>${rows.map(([t, n, v]) => `<div class="pr"><img src="img/${t[2]}" alt="" style="object-fit:contain;background:#f9fafa14;padding:6px;box-sizing:border-box"><span class="n">${n}<small>${t[0]}</small></span><span class="v">${v}</span></div>`).join('')}`).join('')}</div>`;
    const h2h = (afl ? [['Disposals', 336, 376], ['Inside 50s', 60, 47], ['Clearances', 38, 37], ['Marks', 11, 3], ['Free Kicks', 35, 10]] : [['Possession %', 46, 54], ['Shots', 9, 13], ['On target', 3, 5], ['Corners', 4, 7], ['Fouls', 11, 8]]);
    const team = `<div class="mcd mh2h"><h3>Head-to-Head<span class="pbx tap" data-a="tab" data-s="Team Stats">Team Stats${I.chev}</span></h3><div class="v" style="color:#b3b9bb;margin-bottom:16px"><span>${A_}</span><span>${B_}</span></div>${h2h.map(([l, a, b]) => `<div class="r"><div class="v"><span>${a}</span>${l}<span>${b}</span></div><div class="b"><i style="width:calc((100% - 6px) * ${(a / (a + b)).toFixed(3)});background:#2f6fe8"></i><i style="width:calc((100% - 6px) * ${(b / (a + b)).toFixed(3)});background:#e8317a"></i></div></div>`).join('')}</div>`;
    const tl = `<div class="mcd"><h3>Timeline</h3>${(afl ? [['Q2', '29:30', 'End of Second Quarter', 'With both teams scoring 5.6 (36), it is the first time this season that scores have been tied at half-time.'], ['Q2', '27:10', 'GOAL', 'Patrick Dangerfield'], ['Q2', '22:45', 'GOAL', 'Will Ashcroft'], ['Q2', '18:02', 'Max Laughton', 'Another two quick goals to Geelong has the Lions on the ropes.'], ['Q1', '12:30', 'GOAL', 'Jeremy Cameron']] : [['2H', '63\'', 'GOAL', 'Bukayo Saka'], ['2H', '51\'', 'Yellow card', 'Cristian Romero'], ['1H', '38\'', 'GOAL', 'Son Heung-min'], ['1H', '12\'', 'Chance', 'Ødegaard hits the post']]).map(([q, t, h, d]) => `<div class="mtl"><div class="q"><b>${q}</b>${t}</div><div><b class="h">${h}</b><div class="d">${d}</div></div></div>`).join('')}</div>`;
    const ladder = afl ? `<div class="mcd mlad"><h3>Live Ladder<span class="pbx tap" data-a="soon">Full Ladder${I.chev}</span></h3><div class="h"><span></span><span>Pos</span><span></span><span>Team</span><span>P</span><span>Pts</span><span>%</span></div>${[['#2f6fe8', 4, M.b, 23, 68, '190.5'], ['#f26b0f', 6, M.a, 23, 48, '121.4']].map(([c, p, t, a, b, d]) => `<div class="r"><i style="background:${c}"></i><b>${p}</b><img src="img/${t[2]}" alt=""><em>${t[0]}</em><span>${a}</span><span>${b}</span><span>${d}</span></div>`).join('')}</div>` : '';
    const summary0 = summary;
    if (tab === 'Team Stats') return `<div style="height:16px"></div>${SPW(team, st)}<div style="height:16px"></div>${SPW(ladder, st)}`;
    if (tab === 'Player Stats') return `<div style="height:16px"></div>${SPW(players, st)}`;
    if (tab === 'Timeline') return `<div style="height:16px"></div>${SPW(tl, st)}`;
    if (tab === 'Live updates') return `<div style="height:16px"></div>${SPW(tl, st)}`;
    if (tab === 'Lineups') return `<div style="height:16px"></div><div class="mcd"><h3>Line-ups</h3>${[M.a, M.b].map(t => `<div class="mrow" style="font-weight:700;gap:10px;justify-content:flex-start"><img src="img/${t[2]}" alt="" style="width:24px;height:24px;object-fit:contain">${t[0]}</div>`).join('')}<p style="font-size:14px;color:#b3b9bb;margin:12px 0 0">Teams are confirmed 60 minutes before the first bounce.</p></div>`;
    // Single column per Figma 22549:524391: Summary, Highlights, Top Players, Timeline, Head to head, Ladder, Binge, sport highlights.
    // Widgets work in place; nothing inside the Match Centre body navigates away (see feat-mc.js).
    const X = window.MCX, xo = X && X.fromMob(M, st);
    const h2x = xo ? X.h2h(xo) : team, binge = X ? X.binge(1) : mcAd();
    const lad = xo ? X.ladder(xo) : ladder;
    const rail2 = xo ? `${h2(`${xo.S.label === 'Football' ? M.comp : xo.S.label} Highlights`, { ic: `<img src="img/as_${SPI[M.sp] || 'football'}.png" alt="">` })}<div class="mrail">${X.rail2Items(xo).map(([t, c, k, d]) => `<div class="mshow tap" style="width:240px">${vc(k, d, 135, 240)}<div class="t1" style="font-size:16px;margin-top:12px">${t}</div><div style="font-size:14px;color:#b3b9bb;margin-top:4px">${c}</div></div>`).join('')}</div>` : '';
    if (st === 'pre') return `<div style="height:16px"></div><div class="mcd"><h3>Match preview</h3><p style="margin:0;font-size:14px;line-height:1.5;color:#c5c7ca">${M.t} at ${M.venue}. Kick-off ${M.pre}. Line-ups, live stats and the win probability will appear here once the game starts.</p></div><div class="mx-m">${h2x}${lad}${binge}</div>${rail2}<div style="height:16px"></div>`;
    return `<div style="height:16px"></div>${SPW(summary, st)}
      ${h2('Highlights', { more: ['soon', '', ' '] })}<div class="mrail">${[['mi_prev', 'Lions’ best goals, grabs and big hits', 'AFL'], ['mi_prev2', 'Cameron’s five-goal haul', 'AFL'], ['mi_tile8', 'Dangerfield’s 30 touches', 'AFL']].map(([k, t, c], i) => afl ? [k, t, c] : xo ? [X.IMG[xo.sport][i], `${M[i % 2 ? 'b' : 'a'][0]} highlights`, M.comp] : [k, t, c]).map(([k, t, c]) => `<div class="mshow tap" style="width:300px">${vc(k, '08.15', 169, 300)}<div class="t1" style="font-size:16px;margin-top:12px">${t}</div><div style="font-size:14px;color:#b3b9bb;margin-top:4px">${c}</div></div>`).join('')}</div>
      <div style="height:16px"></div>${SPW(players, st)}
      <div style="height:16px"></div>${SPW(tl, st)}
      <div class="mx-m">${SPW(h2x, st)}${lad}${binge}</div>
      ${rail2}<div style="height:16px"></div>`;
  }
  const MCTABS = ['Summary', 'Team Stats', 'Player Stats', 'Timeline', 'Lineups', 'Live updates'];
  SC.mc = p => { const m = p.m || 'gee', st = p.st || 'live'; const M = MATCH[m];
    return { tab: 'fixtures', notab: 1, html: `${top({ back: M.sh })}${scoreHero(m, st)}<div style="height:16px" data-mcsp></div><div class="mtb" data-tabs>${MCTABS.map((t, i) => `<button class="tap${i ? '' : ' on'}" data-a="mctab" data-t="${t}" data-m="${m}" data-st="${st}">${t}</button>`).join('')}<i class="ink"></i></div><div data-mcb class="fade-in">${mcBody(m, st, 'Summary')}</div>` };
  };

  // ---------- player ----------
  SC.play = p => { const fromMC = p.mc === '1' || (stack.length && stack[stack.length - 1].s === 'mc'); if (fromMC) p.mc = '1'; const vod = p.m === 'vod' || p.st === 'ft'; const m = p.m === 'vod' ? 'gee' : (p.m || 'gee'); const M = MATCH[m];
    const title = p.ti || (vod ? `${M.t}: ${p.v || 'Full Replay'}` : `${M.t}: Full Event`);
    const showStats = p.m !== 'vod';
    return { notab: 1, html: `<div class="mpcol" data-pcol><button class="tap" data-a="back" aria-label="Close">${I.close}</button><h1>${M.t}</h1><span class="r"><button class="tap" data-a="soon" aria-label="Cast">${I.cast.replace(/24/g, '20')}</button><button class="tap" data-a="soon" aria-label="Help">${I.help}</button></span></div><div class="mplayer${fromMC ? ' noap' : ''}" data-player ${fromMC ? 'data-noap="1"' : ''} ${bgi(p.img || (vod ? 'mi_bs1' : 'mi_vid'))}><div class="pc"><div class="tl"><button class="tap" data-a="back" aria-label="Close">${I.close}</button></div><div class="tr"><button class="tap" data-a="soon">${I.cast.replace(/24/g, '20')}</button><button class="tap" data-a="soon">${I.help}</button></div>
      <div class="ctr"><button class="sk tap" data-a="skip" data-d="-10">${I.skip}<span>10</span></button><button class="tap" data-a="pp">${fromMC ? I.play : I.pause}</button><button class="sk tap" data-a="skip" data-d="10" style="transform:scaleX(-1)">${I.skip}<span style="transform:scaleX(-1)">10</span></button></div>
      <div class="bl">${vod ? '' : '<span class="mbadge">Live</span>'}<span>${vod ? '' : 'Key moments ›'}</span></div><div class="br"><span>${vod ? '' : '+7'}</span>${I.multi}${I.full}</div>${vod ? `<span class="tt" data-tt>12:04 / 1:58:20</span>` : ''}</div>
      <div class="prog"><i data-pg style="width:${vod ? 10 : 100}%"></i><b data-pk style="left:${vod ? 10 : 100}%"></b></div></div>
      <div class="mpinfo"><h1>${title}</h1><div class="s">${M.comp}</div><div class="bd">${I.globe}<span>English +4</span><span>4K</span><span>5.1</span><span class="hdrb">HDR</span></div><div class="ds"><span>Catch all the build-up as we get ready for the upcoming clash between ${M.a[0]} and ${M.b[0]}.</span><b class="tap" data-a="soon">Read more</b></div></div>
      ${showStats ? `<div class="mtb sm ptabs" data-tabs style="margin-top:8px">${MCTABS.map((t, i) => `<button class="tap${i ? '' : ' on'}" data-a="ptab" data-t="${t}" data-m="${m}" data-st="${vod ? 'ft' : 'live'}">${t}</button>`).join('')}<i class="ink"></i></div>
      <div data-pb class="fade-in">${playerTab('Summary', m, vod ? 'ft' : 'live')}</div>` : `${h2('Related')}<div data-pb>${playerTab('Related', m, 'ft')}</div>`}` };
  };
  const REL = [['mi_play', 'Unbeaten: 24/7 Global Sports Channel', 'Live channel', 1], ['mi_bs2', 'Punches vs. Punch Lines: AJ Spars with Comedian Tom Davis', 'Joshua vs. Dubois', 1], ['mi_tile3', '49ers @ Cardinals', 'NFL Game Pass', 1], ['mi_afl360', 'AFL 360: Coaches Night', 'Fox Footy', 0], ['mi_tile8', 'Sydney vs. Geelong: Full Replay', 'AFL', 0], ['mi_nbatile', 'SportsCenter', 'ESPN', 1]];
  function playerTab(t, m, st) {
    const M = MATCH[m];
    if (MCTABS.includes(t)) { const body = mcBody(m, st, t).replace(/<div class="mlivebar">[\s\S]*?<\/button><\/div>/, ''); return t === 'Summary' ? `<div style="height:16px"></div>${scoreHero(m, st, 1).replace('margin: 12px', 'margin: 0')}${body}` : body; }
    if (t === 'Related') return [...REL, ...REL.slice(0, 4)].map(([k, h, s, lv]) => `<div class="mrel tap" data-a="go" data-s="play" data-m="vod" data-ti="${h}" data-img="${k}"><div class="mimg" ${bgi(k)}>${lv ? '<span class="lv">live</span>' : ''}</div><div><h4>${h}</h4><span>${s}</span></div></div>`).join('');
    if (t === 'Related_') return [['mi_play', 'Unbeaten: 24/7 Global Sports Channel', 'Live channel', 1], ['mi_bs2', 'Punches vs. Punch Lines: AJ Spars with Comedian Tom Davis', 'Joshua vs. Dubois', 1], ['mi_tile3', '49ers @ Cardinals', 'NFL Game Pass', 1], ['mi_afl360', 'AFL 360: Coaches Night', 'Fox Footy', 0], ['mi_tile8', 'Sydney vs. Geelong: Full Replay', 'AFL', 0]].map(([k, h, s, lv]) => `<div class="mrel tap" data-a="go" data-s="play" data-m="vod" data-ti="${h}" data-img="${k}"><div class="mimg" ${bgi(k)}>${lv ? '<span class="lv">live</span>' : ''}</div><div><h4>${h}</h4><span>${s}</span></div></div>`).join('');
    if (t === 'Stats') return `${scoreHero(m, st, 1)}<div style="height:16px"></div><div class="mtb" data-tabs>${MCTABS.map((x, i) => `<button class="tap${i ? '' : ' on'}" data-a="pstat" data-t="${x}" data-m="${m}" data-st="${st}">${x}</button>`).join('')}<i class="ink"></i></div><div data-psb class="fade-in">${mcBody(m, st, 'Summary').replace(/<div class="mlivebar">[\s\S]*?<\/button><\/div>/, '')}</div>`;
    if (t === 'Betting') return `<div style="padding:16px"><div class="mcd" style="margin:0"><h3 style="font-size:16px">Head to Head</h3>${[M.a, M.b].map((x, i) => `<div class="mrow" style="justify-content:space-between"><span style="display:flex;gap:10px;align-items:center"><img src="img/${x[2]}" alt="" style="width:24px;height:24px;object-fit:contain">${x[0]}</span><span>$${['1.85', '1.95'][i]}</span></div>`).join('')}</div></div>`;
    return `<div style="padding:24px 16px;color:#b3b9bb;font-size:14px">${t} will be available once team sheets are confirmed.</div>`;
  }

  // ---------- article ----------
  const EBMAP = { 'Champions League': ['Football', 'Champions League'], 'Premier League': ['Football', 'Premier League'], NRL: ['Rugby League', 'NRL'], AFL: ['Australian Rules', 'AFL'], NBA: ['Basketball', 'NBA'] };
  function crumbs(a, p) {
    let prev = stack[stack.length - 1] || {};
    if (prev === stack[stack.length - 1] && prev.p === p) prev = stack[stack.length - 2] || {};
    if (p.csp) prev = { s: p.cs0, p: { sp: p.csp, se: p.cse || '', tm: p.ctm || '', logo: p.clg || '' } };
    else if (['sport', 'comp', 'team'].includes(prev.s) && prev.p && prev.p.sp) Object.assign(p, { cs0: prev.s, csp: prev.p.sp, cse: prev.p.se || '', ctm: prev.p.tm || '', clg: prev.p.logo || '' });
    const pp = prev.p || {}; const c = [['News', { s: 'news' }]];
    // only shown when the user drilled down 3 levels: News > Sport > Competition / Team
    if (!(['comp', 'team'].includes(prev.s) && pp.sp && (pp.se || pp.tm))) return '';
    if (pp.sp) { c.push([pp.sp, { s: 'sport', sp: pp.sp }]); if (pp.se) c.push([pp.se, { s: 'comp', sp: pp.sp, se: pp.se }]); if (pp.tm) c.push([pp.tm, { s: 'team', sp: pp.sp, se: pp.se || '', tm: pp.tm, logo: pp.logo || '' }]); }
    return `<nav class="mcrumb" aria-label="Breadcrumb">${c.map(([t, q], i) => `${i ? '<span class="sep">/</span>' : ''}<button class="tap${q.s === 'team' ? ' tmc' : ''}" data-a="crumb" ${Object.entries(q).map(([k, v]) => `data-${k === 's' ? 'cs' : k}="${v}"`).join(' ')}>${t}</button>`).join('')}</nav>`;
  }
  SC.art = p => { const a = ART[p.art] || ART.ucl;
    return { tab: null, cls: PREF.light ? 'lt' : '', html: `<div class="mtop"><div class="mhd back"><button class="mib tap" data-a="back" aria-label="Back">${I.chev}</button><h1></h1><button class="mib tap msun" data-a="light" aria-label="Light mode" aria-pressed="${PREF.light}">${PREF.light ? I.moon : I.sun}</button></div></div>${crumbs(a, p)}<article class="mart"><div class="eb">${a.eb}</div><div class="sb">${a.sb}</div><h1>${a.t}</h1><div class="by"><span><b>${a.by}</b> from <b>Kayo Sports</b></span><span>5m ago · 4m read</span></div>
      <div class="mimg hero" ${bgi(a.h, a.pos || 'center')}></div>
      <div class="mshr"><span>Share</span>${typeof ICON !== 'undefined' ? `<button class="tap" data-a="soon">${ICON.link}</button><button class="tap" data-a="soon">${ICON.facebook}</button><button class="tap" data-a="soon">${ICON.x}</button>` : ''}</div>
      <div class="mart"><div class="kb"><span><b>Live now on Kayo Sports.</b> No ad breaks.</span><button class="tap" data-a="watch" data-m="gee" data-st="live">Watch Live</button></div></div>
      <div class="bd"><p class="l">${a.l}</p>${a.p.map(x => `<p>${x}</p>`).join('')}<div class="adv">Advertisement<div class="mimg" ${bgi('mi_artad')}></div></div><h2>${a.h2}</h2>${a.p2.map(x => `<p>${x}</p>`).join('')}<div class="mimg" ${bgi(a.i2)}></div><div class="cap">${a.c2}</div>
      <p>Follow every match live and ad-free on Kayo, with highlights, minis and full replays available straight after the final whistle.</p></div>
      ${trending()}
      ${h2('Related news').replace('padding:', 'padding:')}</article>${li({ img: 'sp_25', c: 'Football', t: 'Jürgen Klopp announces decision to step down as Liverpool manager', src: 1 })}${li({ img: 'sp_26', c: 'Football', t: 'Real Madrid consider bold Casemiro and Raphael Varane return', src: 1 })}${li({ img: 'nm_c2_m3', c: 'Champions League', t: 'PSG vs Barcelona: European heavyweights collide', src: 1, art: 'barca' })}` };
  };

  // ---------- browse / explore ----------
  SC.browse = () => ({ tab: null, html: `<div class="msearch"><div class="in">${I.search.replace(/#F9FAFA/g, '#8D9295')}Search news, teams &amp; more</div><button class="mx tap" data-a="back" aria-label="Close">${I.close}</button></div>
    ${h2('Favourites')}<div class="mfav">${[['mb_swans.png', 'Sydney'], ['mb_afl.png', 'AFL'], ['mb_f1.png', 'Formula 1']].map(([k, n]) => `<div class="tap" data-a="soon"><span class="bx"><img src="img/${k}" alt=""></span>${n}</div>`).join('')}<div class="tap" data-a="soon"><span class="bx add">+</span>&nbsp;</div></div>
    ${h2('Browse Sports')}<div style="display:flex;justify-content:space-between;align-items:center;padding:0 16px 12px;margin-top:-52px;position:relative"><span></span><button class="mbtnol tap" data-a="sheet" data-s="sports" data-flow="x">All Sports${I.chev}</button></div>
    <div class="mpills" style="padding:0 16px 16px"><button class="mpill go tap">Trending and popular</button><button class="mpill gr tap" data-a="soon">Sports</button><button class="mpill gr tap" data-a="soon">Women’s</button><button class="mpill gr tap" data-a="soon">Australian</button></div>
    <div class="mbs">${[['mb_afl.png', 'AFL'], ['mb_nrl.png', 'NRL'], ['mb_f1.png', 'Formula 1'], ['mb_nba.png', 'NBA', 1], ['mb_mlb.png', 'MLB'], ['mb_nfl.png', 'NFL'], ['mb_pga.png', 'PGA Tour'], ['mb_bbl.png', 'Big Bash']].map(([k, n, on]) => `<div class="tap" data-a="${on ? 'go' : 'soon'}" ${on ? 'data-s="xseries" data-se="NBA"' : ''}><span class="bx"><img src="img/${k}" alt=""></span>${n}</div>`).join('')}</div>
    ${h2('Browse Shows', { more: ['soon', '', 'All Shows'] })}<div class="mrail">${[['mi_search', 'AFL 360'], ['mi_afl360', 'NRL 360'], ['mi_tile4', 'First Take']].map(([k, t]) => `<div class="mshow tap" data-a="soon"><div class="mimg" ${bgi(k, 'center top')}></div><div class="t1">${t}</div></div>`).join('')}</div>` });
  const XH = { NBA: ['mi_lakers', 'Final: Lakers vs. Spurs', 'The Western Conference final tips off as LeBron and the Lakers host the Spurs in game one.'], 'NBL ONE': ['mi_nbl', 'Final: Geraldton v Warwick', 'The men’s NBL1 West Championship Game tips off between the Geraldton Buccaneers & Warwick Senators.'], 'Chicago Bulls': ['mi_bulls', 'Watch The Last Dance', 'The story of Michael Jordan and the 1990s Chicago Bulls, told through never-before-seen footage.'] };
  function xpage(ctx, key) { const h = XH[key];
    return `<div class="mtop over xo">${pills(ctx)}</div><div class="mhero" style="height:564px"><div class="trk"><div class="mslide" ${bgi(h[0], 'center top')}><h2>${h[1]}</h2><p>${h[2]}</p><button class="mbtn g tap" data-a="go" data-s="play" data-m="vod" data-ti="${h[1]}" data-img="${h[0]}">${I.playS}Watch Now</button></div></div><div class="mdots"><i class="on"></i><i></i><i></i></div></div>
    ${h2('Live & Upcoming')}<div class="mrail">${tile({ img: 'mi_tile1', lv: 'live tv', left: '1 hr 21 min left', t: 'Get Up', d: 'Get Up Show on Kayo' })}${tile({ img: 'mi_nbatile', lv: 'live', t: 'NBA Today', d: 'ESPN' })}</div>
    ${h2('Top Stories')}${li({ img: 'nm_s1', c: 'NBA', t: 'Nuggets injury blow: Jokic faces six-week wait after knee sprain' })}${li({ img: 'mi_sq1', c: 'NBA', t: 'Cavaliers beat Wolves in OT despite Edwards’ 47 points' })}${li({ img: 'mi_sq4', c: 'NBA', t: 'Bronny James’ breakout night in Los Angeles' })}`; }
  SC.xseries = p => ({ tab: null, html: xpage({ sp: 'Basketball', se: p.se, flow: 'x' }, p.se) });
  SC.xteam = p => ({ tab: null, html: xpage({ sp: 'Basketball', se: 'NBA', tm: p.tm, flow: 'x', seLogo: 'ms_nba.png' }, 'Chicago Bulls') });

  // ---------- sheets ----------
  const SPORTS_LIST = ['Australian Rules', 'Rugby League', 'Football', 'Basketball', 'Cricket', 'Tennis', 'Boxing', 'MMA', 'Golf', 'Motorsports'];
  const SERIES = { Football: [['All Football', 'as_football.png'], ['Premier League', 'rq_pl.png'], ['Champions League', 'rq_ucl.png'], ['LaLiga', 'rq_laliga.png'], ['FIFA World Cup', 'as_football.png']], Basketball: [['All Basketball', 'as_basketball.png'], ['NBA', 'ms_nba.png'], ['WNBA', 'ms_wnba.png'], ['NBL', 'as_basketball.png'], ['WNBL', 'as_basketball.png'], ['NBL ONE', 'as_basketball.png']], 'Australian Rules': [['All Australian Rules', 'as_aus-rules.png'], ['AFL', 'mb_afl.png'], ['AFLW', 'rq_aflw.png'], ['VFL', 'rq_vfl.png']], 'Rugby League': [['All Rugby League', 'as_rugby-league.png'], ['NRL', 'mb_nrl.png'], ['NRLW', 'mb_nrl.png'], ['State of Origin', 'mb_nrl.png']] };
  const TEAMS = { Basketball: [['Atlanta Hawks', 'mt_hawks'], ['Boston Celtics', 'mt_celtics'], ['Brooklyn Nets', 'ml_bkn'], ['Charlotte Hornets', 'mt_hornets'], ['Chicago Bulls', 'mt_bulls'], ['Cleveland Cavaliers', 'mt_cavs'], ['Dallas Mavericks', 'mt_mavs'], ['Denver Nuggets', 'mt_nuggets'], ['Detroit Pistons', 'mt_pistons'], ['Golden State Warriors', 'mt_warriors'], ['Houston Rockets', 'mt_rockets'], ['Miami Heat', 'ml_mia'], ['Orlando Magic', 'ml_orl'], ['Utah Jazz', 'ml_uta']],
    Football: [['Arsenal', 'ml_ars'], ['Aston Villa', 'ml_avl'], ['Bayern Munich', 'ml_bay'], ['Manchester City', 'ml_mci'], ['Napoli', 'ml_nap'], ['Real Madrid', 'ml_rma'], ['Tottenham Hotspur', 'ml_tot']],
    'Australian Rules': [['Brisbane Lions', 'ml_bri'], ['Collingwood', 'ml_col'], ['Geelong Cats', 'ml_gee'], ['Gold Coast Suns', 'ml_gcs'], ['GWS Giants', 'ml_gws'], ['Port Adelaide', 'ml_port'], ['Sydney Swans', 'mb_swans']],
    'Rugby League': [['Brisbane Broncos', 'tm_bri'], ['Canterbury Bulldogs', 'tm_can'], ['Melbourne Storm', 'tm_mel'], ['North Queensland Cowboys', 'ml_cow'], ['Parramatta Eels', 'tm_par'], ['Penrith Panthers', 'tm_pen'], ['Sydney Roosters', 'ml_roo'], ['Warriors', 'tm_war']] };
  TEAMS.NBA = TEAMS.Basketball;
  const SER_DEF = { Cricket: 'Test Cricket', Basketball: 'NBA', NBA: 'NBA', Football: 'Premier League', 'Australian Rules': 'AFL', 'Rugby League': 'NRL' };
  // Hero + story per team (images from the KAYO News Figma files)
  const TEAMINFO = {
    'Geelong Cats': ['mi_st2', 'Cats eye top spot after statement win', 'Jeremy Cameron kicked five as Geelong ran away from the Swans in the final quarter.', 'gee'],
    'Brisbane Lions': ['mi_feat', 'Lions roar: Bailey stars in Gabba thriller', 'Zac Bailey’s three last-quarter goals sealed a gutsy win as Brisbane stay in the hunt for a top-two finish.', 'gee'],
    Collingwood: ['mi_vid', 'Magpies hold off Port in MCG classic', 'Collingwood survived a late Port Adelaide surge to win by seven points in front of 78,000 fans.', 'col'],
    'Port Adelaide': ['mi_vid', 'Power look to bounce back at the MCG', 'Ken Hinkley’s side head east looking to lock in a top-four finish.', 'col'],
    'Sydney Swans': ['mi_tile8', 'Swans set for derby against the Giants', 'Isaac Heeney returns as Sydney chase a sixth straight win at the SCG.', 'sws'],
    'GWS Giants': ['mi_bs1', 'Giants confident ahead of Sydney derby', 'Toby Greene says GWS are “playing our best footy” heading into the SCG clash.', 'sws'],
    Arsenal: ['mi_v4', 'Arsenal edge Forest as Madueke strikes late', 'Noni Madueke struck in the 80th minute as Arsenal beat Nottingham Forest 1–0 away from home.', 'spu'],
    'Real Madrid': ['mi_sv2', 'Madrid ready for Bayern in quarter-final rematch', 'Carlo Ancelotti’s side host Bayern Munich at the Bernabéu on Tuesday.', 'rma'],
    'Bayern Munich': ['mi_sv1', 'Kane: “We go to Madrid to win”', 'Harry Kane has 14 goals in eight Champions League games this season.', 'rma'],
    'Manchester City': ['mi_art2', 'City the side to avoid in the last eight', 'Pep Guardiola’s side remain unbeaten in Europe this season.', 'mci'],
    'Tottenham Hotspur': ['sp_8', 'Spurs plot north London derby response', 'Ange Postecoglou wants a reaction after the defeat to Arsenal.', 'spu'],
    'Chicago Bulls': ['mi_bulls', 'Watch The Last Dance', 'The story of Michael Jordan and the 1990s Chicago Bulls, told through never-before-seen footage.', 'mia'],
    'Miami Heat': ['nm_s1', 'Heat edge Nets as Butler takes over late', 'Jimmy Butler scored 14 of his 31 points in the fourth quarter at Kaseya Center.', 'mia'],
    'Brisbane Broncos': ['br_p3', 'Broncos lock in Reynolds for finals push', 'Adam Reynolds has re-signed until the end of 2027 as Brisbane chase a top-four finish.', 'brn'],
    'Penrith Panthers': ['ar_3', 'Panthers stay perfect at home with win over Broncos', 'Nathan Cleary steered Penrith to a 24–12 win at BlueBet Stadium.', 'brn'],
    'Sydney Roosters': ['nm_top_lg', 'Roosters chase top-four spot against the Cowboys', 'Trent Robinson’s side host North Queensland at Allianz Stadium on Friday night.', 'roo']
  };
  const SPORT_HERO = { 'Australian Rules': 'mi_feat', 'Rugby League': 'nm_top_lg', Football: 'sp_15', Basketball: 'mi_lakers', NBA: 'mi_lakers' };
  function sheetHTML(name, p) {
    const flow = p.flow || 'news';
    if (name === 'sports') return { full: 1, html: `<div class="mfullhd">Select a Sport<button class="cx tap" data-a="x">${I.close}</button></div><div class="mlist">${SPORTS_LIST.map(s => `<button class="mrow tap" data-a="pick" data-sp="${s}" data-flow="${flow}">${si(s)}${s}</button>`).join('')}</div>` };
    if (name === 'series') { const sp = p.sp || (flow === 'x' ? 'Basketball' : 'Football'); const L = SERIES[sp] || SERIES.Football;
      return { full: 1, html: `<div class="mfullhd">Select a Series<button class="cx tap" data-a="x">${I.close}</button></div><div class="mlist">${L.map(([n, k], i) => `<button class="mrow tap" data-a="pickse" data-sp="${sp}" data-se="${i ? n : ''}" data-flow="${flow}"><img src="img/${k}" alt="">${n}${(i === 0 && !p.se) || n === p.se ? `<span class="ck">${I.check}</span>` : ''}</button>`).join('')}</div>` }; }
    if (name === 'teams') { const sp = p.sp || 'Basketball'; const L = TEAMS[sp] || TEAMS.Football;
      return { full: 1, html: `<div class="mfullhd">Select a Team<button class="cx tap" data-a="x">${I.close}</button></div><div class="mlist"><button class="mrow tap" ${p.tm ? `data-a="pickse" data-sp="${sp}" data-se="${p.se || ''}" data-flow="${flow}"` : 'data-a="x"'}><span style="width:28px;display:grid;place-items:center">${I.grid.replace(/#40F87F/g, '#F9FAFA')}</span>All teams${p.tm ? '' : `<span class="ck">${I.check}</span>`}</button><div class="gl">${p.se || SER_DEF[sp] || sp}</div>${L.map(([n, k]) => `<button class="mrow tap" data-a="pickte" data-sp="${sp}" data-se="${p.se || ''}" data-tm="${n}" data-logo="${k}.png" data-flow="${flow}"><img src="img/${k}.png" alt="">${n}${n === p.tm ? `<span class="ck">${I.check}</span>` : ''}</button>`).join('')}</div>` }; }
    if (name === 'prefs') { const sw = (k, t, d) => `<button class="mrow prw tap" data-a="pref" data-k="${k}" role="switch" aria-checked="${!!PREF[k]}"><span><b>${t}</b><small>${d}</small></span><i class="sw${PREF[k] ? ' on' : ''}"></i></button>`;
      return { html: `<div class="hdl"></div><button class="cx tap" data-a="x">${I.close}</button><h3>Profile settings</h3>${sw('spoil', 'Show results', 'When off, scores, results and result headlines are hidden across Kayo, including News.')}${sw('light', 'Light mode for articles', 'Read news articles on a light background. The rest of Kayo stays dark.')}
        <div class="prh">Home layout <small>A/B test</small></div><div class="prseg">${[['game', 'Game day', 'Thu to Sun'], ['grid', 'News grid', 'Mon to Wed'], ['rail', 'News rail', 'Mon to Wed']].map(([v, t, d]) => `<button class="tap${PREF.day === v ? ' on' : ''}" data-a="pref" data-k="day" data-v="${v}"><b>${t}</b><small>${d}</small></button>`).join('')}</div>` }; }
    if (name === 'live') { const M = MATCH[p.m]; return { html: `<div class="hdl"></div><button class="cx tap" data-a="x">${I.close}</button><h3 class="c">${M.t}</h3><button class="mbtn g tap" data-a="go" data-s="play" data-m="${p.m}" data-st="live" data-x="1">${I.playS}Join live</button><div style="height:8px"></div><button class="mbtn d tap" data-a="go" data-s="play" data-m="${p.m}" data-st="live" data-from="start" data-x="1">Watch from start</button>` }; }
    if (name === 'vod') { const M = MATCH[p.m]; return { html: `<div class="hdl"></div><button class="cx tap" data-a="x">${I.close}</button><h3>${M.a[0]} vs. ${M.b[0]}</h3><div class="mimg tp1" ${bgi('mi_bs1')}></div><div class="msel"><span>Select what to watch</span><button class="tap" data-a="soon">文A English${I.chevD}</button></div>${[['Bite (5m)', 'Bite'], ['Mini (20m)', 'Mini'], ['Full Replay', 'Full Replay']].map(([l, v]) => `<button class="mrow tap" data-a="go" data-s="play" data-m="${p.m}" data-st="ft" data-v="${v}" data-x="1">${l}${I.playS}</button>`).join('')}` }; }
    if (name === 'paywall') { const M = MATCH[p.m || 'gee']; return { full: 1, html: `<div class="mpay"><div class="mimg" ${bgi('mi_bs1')}><button class="cx tap" data-a="x" aria-label="Close">${I.close}</button></div><div class="bd"><span class="mbadge" style="display:inline-flex">Live</span><h2>${M.t.replace('.', '')}</h2><div class="s">${M.comp}: ${M.sp === 'AFL' ? 'Australian Rules' : M.sp}</div><hr><h4>How to watch this and more?</h4><p>Pick a plan on kayosports.com.au - we’ll bring you right back here when you’re done.</p><button class="go tap" data-a="soon">Go to <b>kayosports.com.au/start</b></button></div></div>` }; }
    return { html: '' };
  }

  // ---------- engine ----------
  let root, views, nav, sheet, stack = [], curTab = 'home';
  const TABS = [['home', 'Home'], ['fixtures', 'Fixtures'], ['moments', 'Moments'], ['news', 'News']];
  // Navbar A/B test: A = 4 items (search in the top bar), B = 5 items with Search as the 5th tab (no search in the top bar)
  const SEARCH_IC = (typeof ICON !== 'undefined' && ICON.search ? ICON.search : I.search).replace(/#F9FAFA/gi, 'currentColor');
  const navHTML = () => (PREF.nav === 'b' ? [...TABS, ['search', 'Search']] : TABS).map(([k, t]) => `<button class="tap" data-a="tab" data-s="${k}">${k === 'search' ? SEARCH_IC : I[k]}${t}</button>`).join('');
  function mount() {
    if (root) return;
    root = document.getElementById('mapp');
    root.innerHTML = `<div class="mstat">${STAT}</div><div class="mviews"></div><nav class="mnav" data-v="${PREF.nav}">${navHTML()}</nav><div class="msheet"><div class="bk" data-a="x"></div><div class="spn"></div></div><div class="mstories" aria-hidden="true"></div><div class="mtoast"></div><div class="mhome"></div>`;
    views = root.querySelector('.mviews'); nav = root.querySelector('.mnav'); sheet = root.querySelector('.msheet'); sheetDrag();
    root.addEventListener('click', onClick);
    root.addEventListener('scroll', onScroll, true);
    dragScroll(root);
  }
  function build(entry) {
    const r = SC[entry.s](entry.p || {});
    const v = document.createElement('div'); v.className = 'mview v-' + entry.s + (r.notab ? ' notab' : '') + (r.cls ? ' ' + r.cls : '');
    v.innerHTML = `<div class="msc">${r.html}</div>`; v._r = r; v._e = entry;
    if (r.tab) curTab = r.tab;
    return v;
  }
  function chrome(v) { if (v.classList && v.classList.contains('v-mc')) requestAnimationFrame(() => mcFit(v)); const dl0 = v.querySelector && v.querySelector('.mdates .dl'); if (dl0) requestAnimationFrame(() => { centerDay(dl0, false); placeSel(dl0, false); });
    const r = v._r; nav.classList.toggle('gone', !!r.notab);
    if (nav.dataset.v !== PREF.nav) { nav.dataset.v = PREF.nav; nav.innerHTML = navHTML(); }
    const act = PREF.nav === 'b' && v._e && v._e.s === 'browse' ? 'search' : (r.tab || curTab);
    nav.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.s === act));
    v.querySelectorAll('.mpills .mcat.on').forEach(b => { const pr = b.parentElement; if (b.offsetLeft + b.offsetWidth > pr.clientWidth) pr.scrollLeft = b.offsetLeft - 16; });
    root.querySelector('.mstat').style.opacity = r.notab ? '1' : '1';
    v.querySelectorAll('[data-tabs]').forEach(inkTo);
    root.classList.toggle('lt', v.classList.contains('lt')); root.classList.toggle('nospoil', !PREF.spoil);

    const pl = v.querySelector('[data-player]'); if (pl) startPlayer(pl);
  }
  function syncHash() { const e = stack[stack.length - 1]; const q = new URLSearchParams(e.p || {}).toString(); const h = '#m/' + e.s + (q ? '?' + q : ''); if (location.hash !== h) history.replaceState(null, '', h); MOB.last = h.slice(3); }
  function push(s, p = {}) {
    const old = views.lastElementChild; const v = build({ s, p }); stack.push({ s, p }); views.appendChild(v);
    if (old) { const up = s === 'play'; v.classList.add(up ? 'push-up' : 'push-in'); old.classList.add(up ? 'push-stay' : 'push-under'); setTimeout(() => { old.classList.remove('push-under', 'push-stay'); old.classList.add('hide'); v.classList.remove('push-in', 'push-up'); }, 430); }
    chrome(v); syncHash();
  }
  function rerenderAll() {
    [...views.children].forEach((old, i) => { const e = stack[i]; if (!e) return; const v = build(e); v.className = old.className.replace(/\b(push-in|push-under|push-up|push-stay|fade-in|filt)\b/g, '').replace(/\blt\b/g, '') + (v._r.cls ? ' ' + v._r.cls : ''); const sc = old.querySelector('.msc'), y = sc ? sc.scrollTop : 0; old.replaceWith(v); const ns = v.querySelector('.msc'); if (ns) ns.scrollTop = y; if (i === stack.length - 1) chrome(v); });
  }
  function setPref(k, v) { PREF[k] = v; LSW('kn_' + k, typeof v === 'boolean' ? (v ? '1' : '0') : v); rerenderAll(); const s = document.getElementById('spoil'), d = document.getElementById('day'), n = document.getElementById('mnavab'); if (s) s.setAttribute('aria-pressed', PREF.spoil); if (d) d.value = PREF.day; if (n) n.value = PREF.nav; }
  function pop() {
    if (stack.length < 2) return; const cur = views.lastElementChild, prev = cur.previousElementSibling;
    const down = stack[stack.length - 1] && stack[stack.length - 1].s === 'play'; stack.pop();
    prev.classList.remove('hide'); prev.classList.add(down ? 'pop-reveal' : 'pop-under'); cur.classList.add(down ? 'pop-down' : 'pop-out');
    curTab = prev._r.tab || curTab; chrome(prev);
    setTimeout(() => { cur.remove(); prev.classList.remove('pop-under', 'pop-reveal'); }, down ? 340 : 300); syncHash();
  }
  function reset(s, p = {}, anim = 'fade-in') {
    views.innerHTML = ''; stack = [{ s, p }]; const v = build({ s, p }); if (anim) v.classList.add(anim); views.appendChild(v); chrome(v); syncHash();
  }
  function filterTo(s, p) { const cur = views.lastElementChild; const v = build({ s, p }); v.classList.add('filt'); stack[stack.length - 1] = { s, p };
    const cp = cur.querySelector('.mpills'), np = v.querySelector('.mpills'); cur.replaceWith(v); if (cp && np) np.scrollLeft = 0; chrome(v); syncHash(); setTimeout(() => v.classList.remove('filt'), 450); }
  function replaceTop(s, p) { const cur = views.lastElementChild; const v = build({ s, p }); v.classList.add('fade-in'); stack[stack.length - 1] = { s, p }; cur.replaceWith(v); chrome(v); syncHash(); }
  // ---------- Stories player (Figma xSZtyt9OlMJsLCsuoARvC2 19062:2527) ----------
  const VOL = muted => S(24, 24, muted ? '<path d="M11 4.5L6.5 8.5H3v7h3.5l4.5 4V4.5z" fill="none" stroke="#F9FAFA" stroke-width="1.8" stroke-linejoin="round"/><path d="M15.5 9.5l5 5m0-5l-5 5" stroke="#F9FAFA" stroke-width="1.8" stroke-linecap="round"/>' : '<path d="M11 4.5L6.5 8.5H3v7h3.5l4.5 4V4.5z" fill="none" stroke="#F9FAFA" stroke-width="1.8" stroke-linejoin="round"/><path d="M15 9a4 4 0 010 6M17.5 6.5a7.5 7.5 0 010 11" fill="none" stroke="#F9FAFA" stroke-width="1.8" stroke-linecap="round"/>');
  const ST = { list: [], i: 0, t: 0, muted: false, dur: 5000, paused: false };
  function openStories(el) {
    const items = [...el.parentElement.querySelectorAll('[data-a="story"]')];
    ST.list = items.map(it => ({ bg: (it.querySelector('.mimg') || it).style.backgroundImage, t: it.dataset.ti, tg: it.dataset.tg }));
    ST.i = items.indexOf(el); const ov = root.querySelector('.mstories');
    ov.style.top = root.querySelector('.mstat').offsetHeight + 'px';
    ov.innerHTML = `<div class="stv"></div><div class="stc"><div class="stt"><div class="stb">${ST.list.map(() => '<i><b></b></i>').join('')}</div><div class="str"><div class="stl"><span class="sti"></span><span class="sta">1h</span></div><div class="stk"><button class="tap" data-a="stx" aria-label="Close">${I.close}</button><button class="tap stv2" data-a="stm" aria-label="Volume">${VOL(ST.muted)}</button></div></div></div>
      <div class="stz"><button data-a="stp" aria-label="Previous"></button><button data-a="stn" aria-label="Next"></button></div>
      <div class="stbt"><span class="stup">${I.chevD}</span><button class="stw tap" data-a="stw">Watch Now</button></div></div>`;
    ov.classList.add('open'); ov.setAttribute('aria-hidden', 'false'); showStory();
  }
  function showStory() {
    const ov = root.querySelector('.mstories'), s = ST.list[ST.i]; if (!s) return closeStories();
    const v = ov.querySelector('.stv'); v.style.backgroundImage = s.bg; v.classList.remove('in'); void v.offsetWidth; v.classList.add('in');
    ov.querySelector('.sti').textContent = s.t;
    ov.querySelectorAll('.stb b').forEach((b, k) => { b.style.transition = 'none'; b.style.width = k < ST.i ? '100%' : '0%'; });
    const cur = ov.querySelectorAll('.stb b')[ST.i]; void cur.offsetWidth; cur.style.transition = `width ${ST.dur}ms linear`; cur.style.width = '100%';
    clearTimeout(ST.t); ST.t = setTimeout(() => { ST.i++; showStory(); }, ST.dur);
  }
  function closeStories() { clearTimeout(ST.t); const ov = root.querySelector('.mstories'); ov.classList.remove('open'); ov.setAttribute('aria-hidden', 'true'); setTimeout(() => { if (!ov.classList.contains('open')) ov.innerHTML = ''; }, 320); }
  function openSheet(name, p) {
    const r = sheetHTML(name, p); sheet.classList.toggle('full', !!r.full); sheet.querySelector('.spn').innerHTML = r.html; sheet.querySelector('.spn').scrollTop = 0;
    requestAnimationFrame(() => sheet.classList.add('open'));
  }
  function closeSheet() { sheet.classList.remove('open'); const s = sheet.querySelector('.spn'); s.style.transform = ''; s.style.transition = ''; sheet.querySelector('.bk').style.opacity = ''; }
  function sheetDrag() {
    const spn = sheet.querySelector('.spn'), bk = sheet.querySelector('.bk'); let y0 = null, dy = 0, t0 = 0, drag = false, lastY = 0, lastT = 0, vy = 0;
    const scale = () => parseFloat(getComputedStyle(document.getElementById('phone') || document.body).zoom) || 1;
    const start = y => { if (!sheet.classList.contains('open') || sheet.classList.contains('full')) return; y0 = y; dy = 0; drag = false; t0 = lastT = performance.now(); lastY = y; vy = 0; };
    const move = (y, e) => { if (y0 === null) return; const d = (y - y0) / scale(); if (!drag) { if (d > 6 && spn.scrollTop <= 0) { drag = true; spn.style.transition = 'none'; bk.style.transition = 'none'; } else if (Math.abs(d) > 6) { y0 = null; return; } else return; }
      if (e && e.cancelable) e.preventDefault(); dy = d > 0 ? d : d / 4; const now = performance.now(); vy = (y - lastY) / Math.max(1, now - lastT); lastY = y; lastT = now;
      spn.style.transform = `translateY(${dy}px)`; bk.style.opacity = String(Math.max(0, 1 - dy / (spn.offsetHeight * 1.2))); };
    const end = () => { if (y0 === null) return; y0 = null; if (!drag) return; drag = false; spn.style.transition = ''; bk.style.transition = '';
      if (dy > spn.offsetHeight * 0.3 || vy > 0.5) { spn.style.transition = 'transform .28s cubic-bezier(.3,.7,.4,1)'; spn.style.transform = 'translateY(100%)'; setTimeout(closeSheet, 260); }
      else { spn.style.transform = ''; bk.style.opacity = ''; }
      const stop = ev => { ev.stopPropagation(); ev.preventDefault(); }; spn.addEventListener('click', stop, { capture: true, once: true }); setTimeout(() => spn.removeEventListener('click', stop, true), 60); };
    spn.addEventListener('touchstart', e => start(e.touches[0].clientY), { passive: true });
    spn.addEventListener('touchmove', e => move(e.touches[0].clientY, e), { passive: false });
    spn.addEventListener('touchend', end); spn.addEventListener('touchcancel', end);
    spn.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') start(e.clientY); });
    window.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') move(e.clientY, e); });
    window.addEventListener('pointerup', e => { if (e.pointerType === 'mouse') end(); });
  }
  let tt; function toastM(m) { const t = root.querySelector('.mtoast'); t.textContent = m; t.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 1700); }
  function inkTo(tabs) { const on = tabs.querySelector('button.on'), ink = tabs.querySelector('.ink'); if (on && ink) { ink.style.left = on.offsetLeft + 'px'; ink.style.width = on.offsetWidth + 'px'; } }
  function setTab(btn) { const tabs = btn.closest('[data-tabs]'); tabs.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === btn)); inkTo(tabs); btn.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' }); }
  // Match Centre: the page must always be able to scroll far enough to stick the tabs and hide the score hero
  function mcStick(v) { const sp = v.querySelector('[data-mcsp]'), top = v.querySelector('.mtop'); return sp ? Math.max(0, sp.offsetTop + sp.offsetHeight - (top ? top.offsetHeight : 0)) : 0; }
  function mcFit(v) { const sc = v.querySelector('.msc'), body = v.querySelector('[data-mcb]'), tb = v.querySelector('.v-mc .mtb, .mtb'), top = v.querySelector('.mtop'); if (!sc || !body || !tb) return;
    body.style.minHeight = Math.max(0, sc.clientHeight - (top ? top.offsetHeight : 0) - tb.offsetHeight) + 'px'; }
  function swap(el, html) { el.classList.remove('fade-in'); void el.offsetWidth; el.innerHTML = html; el.classList.add('fade-in'); el.querySelectorAll('[data-tabs]').forEach(inkTo); }
  function watch(m, st) {
    const M = MATCH[m]; if (!M.rights) return toastM('No streaming rights for this match in your region');
    if (!U.sub) return openSheet('paywall', { m });
    openSheet(st === 'ft' ? 'vod' : 'live', { m });
  }
  function newsCtx(flow, s, p) { if (flow === 'x') return s; return s; }
  function onClick(e) {
    const el = e.target.closest('[data-a]');
    if (!el) { if (!e.target.closest('[data-player]')) flashM(); return; }
    const a = el.dataset.a, p = Object.assign({}, el.dataset); delete p.a;
    switch (a) {
      case 'story': openStories(el); break;
      case 'stx': closeStories(); break;
      case 'stn': ST.i++; showStory(); break;
      case 'stp': ST.i = Math.max(0, ST.i - 1); showStory(); break;
      case 'stm': ST.muted = !ST.muted; el.innerHTML = VOL(ST.muted); break;
      case 'stw': { const s = ST.list[ST.i]; closeStories(); push('play', { m: 'vod', ti: s.t }); break; }
      case 'reveal': { const v = el.closest('.mview'); v.classList.add('rev'); toastM('Results revealed for this page'); break; }
      case 'light': { setPref('light', !PREF.light); toastM(PREF.light ? 'Light mode on' : 'Dark mode on'); break; }
      case 'prefs': openSheet('prefs', {}); break;
      case 'pref': { const k = p.k; const v = p.v === undefined ? !PREF[k] : p.v; setPref(k, v); if (sheet.classList.contains('open')) openSheet('prefs', {}); if (k === 'spoil') toastM(v ? 'Show results: On' : 'Show results: Off'); break; }
      case 'crumb': { const q = { ...p }; const s = q.cs; delete q.cs; delete q.a; const prev = stack[stack.length - 2];
        if (prev && prev.s === s && ['sp', 'se', 'tm'].every(k => (prev.p[k] || '') === (q[k] || ''))) { pop(); break; }
        if (s === 'news') { reset('news'); break; } push(s, q); break; }
      case 'go': { if (p.x) { delete p.x; closeSheet(); } const s = p.s; delete p.s; if (s === 'play' && !U.sub && p.m !== 'vod') return openSheet('paywall', { m: p.m }); push(s, p); break; }
      case 'back': pop(); break;
      case 'tab': if (el.closest('.mnav')) { if (p.s === 'moments') return toastM('Moments isn’t part of this prototype'); if (p.s === 'search') { if (stack[stack.length - 1].s !== 'browse') push('browse'); return; } reset(p.s); } else { const t = views.lastElementChild.querySelector(`[data-tabs] button[data-t="${p.s}"]`); if (t) t.click(); else reset(p.s); } break;
      case 'soon': toastM('Not part of this prototype flow'); break;
      case 'x': closeSheet(); break;
      case 'sheet': openSheet(p.s, p); break;
      case 'paywall': openSheet('paywall', p); break;
      case 'watch': watch(p.m, p.st || 'live'); break;
      case 'pick': { closeSheet(); const sp = { 'Australian football': 'Australian Rules', AFL: 'Australian Rules', Motorsports: 'Motorsport', Rugby: 'Rugby League', NRL: 'Rugby League', NBA: 'Basketball' }[p.sp] || p.sp;
        if (p.flow === 'fix') { FSP = FMAP[p.sp] || p.sp; rerenderFix(); return; }
        if (p.flow === 'x') { if (sp === 'Basketball') push('xseries', { se: 'NBA' }); else toastM('Basketball is the explore example in this prototype'); return; }
        if (!['Football', 'Australian Rules', 'Rugby League', 'Cricket', 'Basketball', 'Boxing', 'MMA', 'Motorsport', 'Golf'].includes(sp)) return toastM('Not part of this prototype flow');
        const top = stack[stack.length - 1].s; if (['news', 'sport', 'comp', 'team'].includes(top)) filterTo('sport', { sp }); else push('sport', { sp }); break; }
      case 'pickse': closeSheet(); if (p.flow === 'x') { if (p.se === 'NBL ONE' || p.se === 'NBA') replaceTop('xseries', { se: p.se }); else if (!p.se) pop(); else toastM('NBA and NBL ONE are the explore examples'); return; }
        if (!p.se) filterTo('sport', { sp: p.sp }); else if (COMP[p.se]) filterTo('comp', { sp: p.sp, se: p.se }); else toastM('Not part of this prototype flow'); break;
      case 'pickte': closeSheet(); if (p.flow === 'x') { if (p.tm === 'Chicago Bulls') replaceTop('xteam', { tm: p.tm }); else toastM('Chicago Bulls is the explore example'); return; }
        filterTo('team', { sp: p.sp, se: p.se || SER_DEF[p.sp] || '', tm: p.tm, logo: p.logo }); break;
      case 'pclear': if (p.up === 'team' && COMP[p.se]) filterTo('comp', { sp: p.sp, se: p.se }); else filterTo('sport', { sp: p.sp }); break;
      case 'pf': if (p.v === 'Video') push('video'); else if (p.v === 'Scores') reset('fixtures'); else toastM(`${p.v} isn’t part of this prototype flow`); break;
      case 'clear': if (p.flow === 'x') { while (stack.length > 1 && stack[stack.length - 1].s.startsWith('x')) { stack.pop(); views.lastElementChild.remove(); } const prev = views.lastElementChild; prev.classList.remove('hide'); prev.classList.add('fade-in'); chrome(prev); syncHash(); } else if (stack.length === 1) filterTo('news', {}); else reset('news'); break;
      case 'mctab': { setTab(el); const v = views.lastElementChild, sc = v.querySelector('.msc'), body = v.querySelector('[data-mcb]'), stick = mcStick(v), y0 = sc.scrollTop;
        mcFit(v); swap(body, mcBody(p.m, p.st, p.t)); mcFit(v);
        // keep the tab bar where it is: if it was stuck, show the new tab from its top with the bar still stuck; otherwise don't move
        sc.scrollTop = y0 >= stick - 1 ? stick : y0; sc.dispatchEvent(new Event('scroll')); break; }
      case 'ptab': setTab(el); swap(views.lastElementChild.querySelector('[data-pb]'), playerTab(p.t, p.m, p.st)); break;
      case 'pstat': setTab(el); swap(views.lastElementChild.querySelector('[data-psb]'), mcBody(p.m, p.st, p.t).replace(/<div class="mlivebar">[\s\S]*?<\/button><\/div>/, '')); break;
      case 'fsp': FSP = FSP === p.v ? null : p.v; rerenderFix(); break;
      case 'day': pickDay(el, +p.i); break;
      case 'liveonly': LIVEONLY = !LIVEONLY; if (LIVEONLY) DAY = TODAY; rerenderFix(); break;
      case 'sect': el.classList.toggle('shut'); break;
      case 'bell': BELL[p.m] = !BELL[p.m]; el.classList.toggle('on', BELL[p.m]); toastM(BELL[p.m] ? 'We’ll remind you before kick-off' : 'Reminder removed'); break;
      case 'follow': { const on = el.getAttribute('aria-pressed') !== 'true';
        if (!el.classList.contains('mfol')) { el.setAttribute('aria-pressed', on); el.innerHTML = on ? I.following : I.plus; break; }
        const w0 = el.offsetWidth; el.style.width = w0 + 'px'; el.classList.toggle('on', on); el.setAttribute('aria-pressed', on);
        const w1 = el.querySelector(on ? '.b' : '.a').offsetWidth + 24; void el.offsetWidth; el.style.width = w1 + 'px';
        el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); if (navigator.vibrate) navigator.vibrate(8);
        clearTimeout(el._t); el._t = setTimeout(() => { el.style.width = ''; el.classList.remove('pop'); }, 450);
        toastM(on ? `Following ${el.closest('.mrow').querySelector('span').lastChild.textContent}` : 'Removed from favourites'); break; }
      case 'hl': el.parentElement.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === el)); { const r = views.lastElementChild.querySelector('[data-hl]'); swap(r, hlTiles(p.v)); r.scrollLeft = 0; } break;
      case 'pp': { const pl = el.closest('[data-player]'); pl._paused = !pl._paused; pl.classList.toggle('paused', pl._paused); el.innerHTML = pl._paused ? I.play : I.pause; wake(pl); break; }
      case 'skip': { const pl = el.closest('[data-player]'); pl._t = Math.max(0, (pl._t || 0) + (+p.d) * 6); wake(pl); toastM(+p.d > 0 ? '+10 seconds' : '−10 seconds'); break; }
      case 'act': el.classList.toggle('on'); break;
    }
  }
  function placeSel(dl, smooth) { const on = dl.querySelector('.mday.on'), s = dl.querySelector('.dsel'); if (!on || !s) return; s.style.transition = smooth ? '' : 'none'; s.style.transform = `translateX(${on.offsetLeft}px)`; s.style.width = on.offsetWidth + 'px'; if (!smooth) { void s.offsetWidth; s.style.transition = ''; } }
  function centerDay(dl, smooth) { const on = dl.querySelector('.mday.on'); if (!on) return; dl.scrollTo({ left: on.offsetLeft - (dl.clientWidth - on.offsetWidth) / 2, behavior: smooth ? 'smooth' : 'auto' }); }
  function pickDay(btn, i) {
    if (i === DAY && !LIVEONLY) return centerDay(btn.parentElement, true);
    const dir = i > DAY ? 1 : -1; DAY = i; LIVEONLY = false; const v = views.lastElementChild, dl = btn.parentElement;
    dl.querySelectorAll('.mday').forEach(b => b.classList.toggle('on', b === btn)); v.querySelector('.mdates .lvx').classList.remove('on');
    placeSel(dl, true); centerDay(dl, true);
    const box = v.querySelector('.fxl'), st = DAY < TODAY ? 'ft' : DAY > TODAY ? 'pre' : 'live';
    box.classList.remove('dl-in', 'dl-l', 'dl-r'); box.classList.add('dl-out', dir > 0 ? 'dl-l' : 'dl-r');
    setTimeout(() => { box.innerHTML = fxList(st); box.classList.remove('dl-out', 'dl-l', 'dl-r'); box.style.setProperty('--dx', (dir * 24) + 'px'); void box.offsetWidth; box.classList.add('dl-in'); }, 140);
  }
  function rerenderFix() { const v = views.lastElementChild; const sc = v.querySelector('.msc'); const y = sc.scrollTop; const pl0 = sc.querySelector('.mpills'); const px = pl0 ? pl0.scrollLeft : 0; const r = SC.fixtures(); sc.innerHTML = r.html; sc.scrollTop = Math.min(y, 0); const dl = sc.querySelector('.dl'); if (dl) { centerDay(dl, false); placeSel(dl, false); }
    const pl = sc.querySelector('.mpills'); if (pl) { pl.scrollLeft = px; const on = pl.querySelector('.mpill.go[data-a="fsp"]'); if (on) { const l = on.offsetLeft - 16, r = on.offsetLeft + on.offsetWidth + 16 - pl.clientWidth; const to = on.offsetLeft + on.offsetWidth + 16 > px + pl.clientWidth ? r : on.offsetLeft - 16 < px ? l : px; if (to !== px) requestAnimationFrame(() => pl.scrollTo({ left: to, behavior: 'smooth' })); } } }
  function flashM() { document.documentElement.classList.remove('mflash'); void root.offsetWidth; document.documentElement.classList.add('mflash'); clearTimeout(flashM.t); flashM.t = setTimeout(() => document.documentElement.classList.remove('mflash'), 1500); }
  function onScroll(e) {
    const t = e.target;
    if (t.matches && t.matches('[data-car]')) { const i = Math.round(t.scrollLeft / t.clientWidth); t.parentElement.querySelectorAll('[data-dots] i').forEach((d, j) => d.classList.toggle('on', i === j)); }
    if (t.classList && t.classList.contains('msc')) { const pc = t.querySelector('[data-pcol]'); if (pc) { const pl = t.querySelector('[data-player]'); pc.classList.toggle('on', t.scrollTop > pl.offsetTop + pl.offsetHeight - 52); } const o = t.querySelector('.mtop.over'); if (o) o.classList.toggle('solid', t.scrollTop > 380);
      const sh = t.querySelector(':scope > .shm, :scope > * > .shm'); if (sh && !sh.closest('[data-pb]')) { const h = sh.offsetHeight || 154, y = Math.max(0, t.scrollTop), k = Math.min(1, y / (h + 12));
        sh.style.transform = `translateY(${(y * 0.35).toFixed(1)}px) scale(${(1 - k * 0.06).toFixed(4)})`; sh.style.opacity = (1 - Math.pow(k, 1.8) * 0.9).toFixed(3); sh.style.filter = k > 0.02 ? `blur(${(k * 1.5).toFixed(2)}px)` : ''; }
      const hp = t.querySelector(':scope > .mtop.hp, :scope > * > .mtop.hp') || t.querySelector('.mtop.hp'); if (hp) { const y = t.scrollTop, last = t._ly ?? y; const d = y - last; t._ly = y;
        if (y < 64) { hp.classList.remove('pk'); t._acc = 0; } else { t._acc = (Math.sign(d) === Math.sign(t._acc || 0) ? (t._acc || 0) : 0) + d; if (t._acc > 12) hp.classList.add('pk'); else if (t._acc < -12) hp.classList.remove('pk'); } } }
  }
  // player: auto-hide controls, live progress
  function wake(pl) { pl.classList.remove('idle'); clearTimeout(pl._idle); pl._idle = setTimeout(() => pl.classList.add('idle'), 3200); }
  function startPlayer(pl) {
    if (pl.dataset.noap) { pl._paused = true; pl.classList.add('paused'); }
    wake(pl); pl.addEventListener('click', e => { if (!e.target.closest('[data-a]')) { if (pl.classList.contains('idle')) wake(pl); else pl.classList.add('idle'); } });
    const pg = pl.querySelector('[data-pg]'), pk = pl.querySelector('[data-pk]'), tt = pl.querySelector('[data-tt]'); if (!tt) return;
    pl._t = 724; const tot = 7100; const fmt = s => `${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(Math.floor(s) % 60).padStart(2, '0')}`;
    const iv = setInterval(() => { if (!document.body.contains(pl)) return clearInterval(iv); if (!pl._paused) pl._t += 1; const f = Math.min(100, pl._t / tot * 100); pg.style.width = f + '%'; pk.style.left = f + '%'; tt.textContent = `${fmt(pl._t).replace(/^0:/, '')} / 1:58:20`; }, 1000);
  }
  // desktop: drag horizontal rails with the mouse, like touch
  function dragScroll(r) {
    let el = null, x0 = 0, s0 = 0, moved = false;
    r.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; el = e.target.closest('.mrail,.mpills,.trk,.dl,.mtabs,.mchips,.mfav,.mspills'); if (!el) return; x0 = e.clientX; s0 = el.scrollLeft; moved = false; el.style.scrollSnapType = 'none'; });
    window.addEventListener('pointermove', e => { if (!el) return; const dx = e.clientX - x0; if (Math.abs(dx) > 4) moved = true; el.scrollLeft = s0 - dx / (parseFloat(getComputedStyle(document.getElementById('phone')).zoom) || 1); });
    window.addEventListener('pointerup', () => { if (!el) return; const t = el; el = null; t.style.scrollSnapType = ''; if (moved) { const stop = ev => { ev.stopPropagation(); ev.preventDefault(); }; t.addEventListener('click', stop, { capture: true, once: true }); setTimeout(() => t.removeEventListener('click', stop, true), 50); } });
  }
  function route() {
    mount(); MOB.setSub(U.sub);
    const h = location.hash.slice(3); const [s, q] = h.split('?'); const p = Object.fromEntries(new URLSearchParams(q || ''));
    const top = stack[stack.length - 1];
    if (top && top.s === s && JSON.stringify(top.p || {}) === JSON.stringify(p)) return;
    if (!SC[s]) return reset('home');
    const tabs = ['home', 'fixtures', 'news'];
    if (tabs.includes(s)) reset(s, p, 'fade-in'); else { reset(SC[s](p).tab || 'home', {}, null); push(s, p); }
  }
  // Prototype options: Mobile navbar A/B select (index.html #mnavab)
  document.addEventListener('change', e => { if (e.target && e.target.id === 'mnavab') { const v = e.target.value === 'b' ? 'b' : 'a'; if (root) setPref('nav', v); else { PREF.nav = v; LSW('kn_nav', v); } } });
  { const n = document.getElementById('mnavab'); if (n) n.value = PREF.nav; }
  return {
    route, last: 'home',
    open(s) { location.hash = '#m/' + s; },
    setSub(v) { U.sub = v; },
    setPref(k, v) { if (root) setPref(k, v); else { PREF[k] = v; LSW('kn_' + k, typeof v === 'boolean' ? (v ? '1' : '0') : v); } },
    getPref(k) { return PREF[k]; },
    SCREENS: [['home', 'Home'], ['news', 'News'], ['sport?sp=Football', 'Sports page (Football)'], ['comp?sp=Football&se=FIFA World Cup', 'Competition (FIFA World Cup)'], ['comp?sp=Basketball&se=NBA', 'Competition (NBA)'], ['video', 'Video page'], ['fixtures', 'Fixtures'], ['mc?m=spu&st=live', 'Match Centre (no rights)'], ['play?m=gee&st=live', 'Match Centre (with rights, player)'], ['mc?m=gee&st=ft', 'Match Centre (finished, VOD)'], ['mc?m=rma&st=pre', 'Match Centre (pre-game)'], ['art?art=barca', 'Article'], ['browse', 'Search / Explore']]
  };
})();
