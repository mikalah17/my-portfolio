// ---------- PROJECTS: add new ones here ----------
// link: paste your project's URL (GitHub repo or live site). Check the repo names below match yours.
const projects = [
  { title: 'PharmaFind',     date: '2026', desc: 'Web-based medicine search and pharmacy locator.',        tags: ['Python', 'Flask', 'JS', 'MySQL'],           link: 'https://github.com/mikalah17/pharmafind', img: 'media/pharmafind.png' },
  { title: 'Bakery Ordering System', date: '2026', desc: 'Online ordering site for a breads and pastry shop.', tags: ['Python', 'Flask', 'MySQL'],                link: 'BLANK', img: 'media/anna%20banana.png' },
  { title: 'inBENTAry',      date: '2026', desc: 'Inventory management system.',                           tags: ['Python', 'Flask', 'Oracle'],                link: 'https://github.com/mikalah17/inbentaryIM', img: 'media/inbentary.png' },
  { title: 'CPU Scheduler',  date: '2026', desc: 'Visual simulation of CPU scheduling algorithms.',        tags: ['HTML', 'CSS', 'JS', 'SVG'],                 link: 'https://github.com/mikalah17/OS101---CPU-SCHEDULER', img: 'media/cpu%20os%20scheduler.png' },
  { title: 'Lyrico', date: '2026', desc: 'Floating always-on-top synced Spotify lyrics widget.',   tags: ['Python', 'Tkinter', 'Spotipy', 'Desktop'],  link: 'BLANK', img: 'media/lyrico.png' },
];

// ---------- HIGHLIGHTS: edit these! ----------
// Organizations, milestones, awards, certificates: anything you're proud of.
// Add more slides by copying a line. Keep titles short (they show big on the slide).
// If you want a year on the first slide, change 'Member' to e.g. '2025 – Present'.
const achievements = [
  { title: 'JPCS – QCU',   date: 'Member',  desc: 'Junior Philippine Computer Society, QCU Chapter. Serving as Deputy Director of the Associate Secretary Department.', tags: ['Organization'] },
  { title: '5+ Projects',  date: '2026',    desc: 'Built across web and desktop.',                                                                                     tags: ['Milestone'] },
  { title: 'Full-Stack',   date: '2026',    desc: 'Built web apps end to end, from the screen you see to the database behind it.',                                      tags: ['Web', 'Databases'] },
];

// ONE shared palette for the project folders AND the highlight slides.
// These are the site's own colors (ink, lime, blue, coral), not separate ones.
const palette = [
  { bg: '#1b2250', fg: '#f3f6ff' },   // ink
  { bg: '#d6ee7a', fg: '#1b2250' },   // lime
  { bg: '#ffffff', fg: '#1b2250' },   // white
  { bg: '#5b7cff', fg: '#ffffff' },   // blue
  { bg: '#ff8f73', fg: '#1b2250' },   // coral
];

// ---------- PROJECTS: file cabinet ----------
const tabsEl = document.getElementById('tabs');
const folderEl = document.getElementById('folder');

function show(i, animate = true) {
  const p = projects[i];
  const c = palette[i % palette.length];

  folderEl.style.setProperty('--bg', c.bg);
  folderEl.style.setProperty('--fg', c.fg);
  folderEl.innerHTML = `
    <div>
      <div class="date">${p.date}</div>
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
      <div class="tags">${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
      <a class="view" href="${p.link || '#'}" target="_blank" rel="noopener noreferrer">View project ↗</a>
    </div>
    <div class="shot ${p.img ? 'has-img' : ''}">
      ${p.img ? `<img src="${p.img}" alt="${p.title} screenshot">` : 'screenshot here'}
    </div>`;

  tabsEl.querySelectorAll('.tabbtn').forEach((b, n) =>
    b.setAttribute('aria-selected', n === i ? 'true' : 'false'));

  if (animate) {
    folderEl.animate(
      [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }],
      { duration: 250, easing: 'ease' }
    );
  }
}

projects.forEach((p, i) => {
  const c = palette[i % palette.length];
  const b = document.createElement('button');
  b.className = 'tabbtn';
  b.setAttribute('role', 'tab');
  b.style.setProperty('--bg', c.bg);
  b.style.setProperty('--fg', c.fg);
  b.textContent = `${String(i + 1).padStart(2, '0')} ${p.title}`;
  b.addEventListener('click', () => show(i));
  tabsEl.appendChild(b);
});
show(0, false);

// ---------- HIGHLIGHTS: scroll-driven slide deck ----------
const reel = document.getElementById('reel');
const reelWrap = reel.querySelector('.wrap');
const stage = document.getElementById('stage');
const pin = reel.querySelector('.pin');

const slides = achievements.map((a, i) => {
  const c = palette[i % palette.length];
  const el = document.createElement('div');
  el.className = 'slide';
  el.style.setProperty('--bg', c.bg);
  el.style.setProperty('--fg', c.fg);
  el.innerHTML = `
    <div class="s-top mono"><span>0${i + 1}</span><span>${a.date}</span></div>
    <div class="s-title">${a.title}</div>
    <div class="s-bottom">
      <p class="s-desc">${a.desc}</p>
      <div class="tags">${a.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
    </div>`;
  stage.appendChild(el);
  return el;
});

// how long you stay pinned while the deck moves
reelWrap.style.height = `${achievements.length * 45 + 80}vh`;

function updateDeck() {
  const range = reelWrap.offsetHeight - pin.offsetHeight;
  const p = Math.min(1, Math.max(0, (100 - reelWrap.getBoundingClientRect().top) / range));
  const center = p * (slides.length - 1);

  slides.forEach((el, i) => {
    const t = i - center;
    const a = Math.abs(t);
    el.style.transform =
      `translate(-50%, -50%) translate3d(${Math.sin(t * 0.7) * 70}px, ${t * 130}px, ${-a * 80}px) ` +
      `rotateZ(${-t * 8}deg) rotateX(${-t * 4}deg) rotateY(${t * 6}deg)`;
    el.style.opacity = Math.max(0, 1 - Math.max(0, a - 1.6) * 0.55);
    el.style.zIndex = 100 - Math.round(a * 10);
  });
}

// ---------- ATMOSPHERE ENGINE ----------
const layers = [...document.querySelectorAll('[data-layer]')];
const skyEl = document.getElementById('sky');
const spaceEl = document.getElementById('space');
const auroraEl = document.getElementById('aurora');
const cloudsEl = document.getElementById('clouds');
const altEl = document.getElementById('alt');
const layerEl = document.getElementById('layer');
const gaugeEl = document.getElementById('gauge');

// one entry per section, in order:
// hero, personal info, education, skills, highlights, projects, goals, contact
const skyStops  = [['#000207', '#070b2a'], ['#0a0d33', '#2b1d73'], ['#0d1448', '#25308a'],
                   ['#101a5c', '#1f3a9c'], ['#1f3a9c', '#2f6fe0'], ['#4f9bf0', '#bfe3ff'],
                   ['#a9d4ff', '#e3f0ff'], ['#cfe9ff', '#ffdcb8']];
const starsVis  = [1, .95, .7, .4, 0, 0, 0, 0];
const auroraVis = [0, 1, .8, .4, 0, 0, 0, 0];
const cloudsVis = [0, 0, 0, 0, .2, 1, 1, .5];

const lerp = (a, b, t) => a + (b - a) * t;
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => {
  const x = hex(a), y = hex(b);
  return `rgb(${x.map((v, k) => Math.round(lerp(v, y[k], t))).join(',')})`;
};
const fmtAlt = a =>
  a >= 100 ? Math.round(a).toLocaleString('en-US') + ' km' :
  a >= 1   ? a.toFixed(a < 10 ? 1 : 0) + ' km' :
             Math.round(a * 1000) + ' m';

// stars
const cv = document.getElementById('stars');
const ctx = cv.getContext('2d');
let W, H, stars = [];
function initStars() {
  W = cv.width = innerWidth; H = cv.height = innerHeight;
  stars = Array.from({ length: Math.round(W * H / 5500) }, () => ({
    x: Math.random() * W, y: Math.random() * H,
    r: Math.random() * 1.4 + .3, z: Math.random() * .8 + .2, t: Math.random() * 6.28,
  }));
}
function drawStars(time) {
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = '#fff';
  for (const s of stars) {
    const y = ((s.y - scrollY * s.z * .35) % H + H) % H;
    ctx.globalAlpha = .35 + .65 * (.5 + .5 * Math.sin(time / 700 + s.t));
    ctx.beginPath(); ctx.arc(s.x, y, s.r, 0, 6.283); ctx.fill();
  }
}

// clouds
const clouds = Array.from({ length: 9 }, () => {
  const el = document.createElement('div');
  el.className = 'cloud';
  el.innerHTML = '<i></i><i></i><i></i>';
  cloudsEl.appendChild(el);
  return { el, x: Math.random(), base: Math.random(), speed: .35 + Math.random() * .9, s: .6 + Math.random() * 1.1 };
});
function moveClouds(y) {
  const cycle = innerHeight + 700;
  for (const c of clouds) {
    const cy = (((c.base * cycle - y * c.speed) % cycle) + cycle) % cycle - 350;
    const cx = c.x * (innerWidth + 200) - 200;
    c.el.style.transform = `translate3d(${cx}px, ${cy}px, 0) scale(${c.s})`;
  }
}

// section positions
let tops = [], docMax = 1;
function measure() {
  tops = layers.map(el => el.offsetTop);
  docMax = Math.max(1, document.documentElement.scrollHeight - innerHeight);
}

// Real atmosphere layers, by altitude in km (the HUD name follows the number)
const bands = [[700, 'Exosphere'], [85, 'Thermosphere'], [50, 'Mesosphere'],
               [12, 'Stratosphere'], [0.05, 'Troposphere']];
// landmarks that show up as you pass them
const landmarks = [[400, 'ISS orbit'], [100, 'Karman line'], [11, 'Airliner cruising'],
                   [8.8, 'Mt. Everest'], [3, 'Cloud level']];
function layerAt(a) {
  if (a < 0.05) return 'Ground level';
  const name = bands.find(b => a > b[0])[1];
  const near = landmarks.find(l => Math.abs(Math.log(a + 1) - Math.log(l[0] + 1)) < 0.12);
  return near ? `${name} · ${near[1]}` : name;
}

let lastLayer = '';
function frame(time) {
  const y = scrollY, c = y + innerHeight * .5;
  let i = 0;
  while (i < tops.length - 1 && c >= tops[i + 1]) i++;
  const j = Math.min(i + 1, tops.length - 1);
  const end = i < tops.length - 1 ? tops[i + 1] : tops[i] + layers[i].offsetHeight;
  const t = Math.min(1, Math.max(0, (c - tops[i]) / (end - tops[i])));
  const e = t * t * (3 - 2 * t);

  skyEl.style.setProperty('--top', mix(skyStops[i][0], skyStops[j][0], e));
  skyEl.style.setProperty('--bot', mix(skyStops[i][1], skyStops[j][1], e));

  const sOp = lerp(starsVis[i], starsVis[j], e);
  spaceEl.style.opacity = sOp;
  if (sOp > .01) drawStars(time);
  auroraEl.style.opacity = lerp(auroraVis[i], auroraVis[j], e);

  const cOp = lerp(cloudsVis[i], cloudsVis[j], e);
  cloudsEl.style.opacity = cOp;
  if (cOp > .01) moveClouds(y);

  // altitude HUD
  const a0 = +layers[i].dataset.alt, a1 = +layers[j].dataset.alt;
  const alt = Math.exp(lerp(Math.log(a0 + 1), Math.log(a1 + 1), t)) - 1;
  altEl.textContent = fmtAlt(alt);
  const name = layerAt(alt);
  if (name !== lastLayer) { layerEl.textContent = name; lastLayer = name; }
  gaugeEl.style.width = Math.min(100, y / docMax * 100) + '%';

  updateDeck();
  requestAnimationFrame(frame);
}

initStars(); measure();
addEventListener('resize', () => { initStars(); measure(); });
addEventListener('load', measure);
requestAnimationFrame(frame);

// ---------- scroll reveal ----------
const io = new IntersectionObserver(entries => {
  entries.forEach(e => e.isIntersecting && e.target.classList.add('show'));
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// ---------- AGE: calculated from the birthday, updates itself every year ----------
(function setAge() {
  const born = { y: 2005, m: 11, d: 17 };           // December 17, 2005 (months start at 0)
  const now = new Date();
  let age = now.getFullYear() - born.y;
  const hadBirthday = now.getMonth() > born.m || (now.getMonth() === born.m && now.getDate() >= born.d);
  if (!hadBirthday) age--;
  const el = document.getElementById('age');
  if (el) el.textContent = age;
})();

// ---------- INTRO LOADER ----------
(function intro() {
  const el = document.getElementById('intro');
  if (!el) return;

  const root = document.documentElement;
  root.classList.add('intro-lock');
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  scrollTo(0, 0);

  const bar = document.getElementById('introBar');
  const pctEl = document.getElementById('introPct');
  const statusEl = document.getElementById('introStatus');
  const statuses = [[0, 'Scanning orbit'], [30, 'Aligning trajectory'], [65, 'Entering atmosphere'], [95, 'Touchdown ready']];

  // rocket drawing (used by the flying rockets and the progress-bar rocket)
  const rocketSVG = `
    <svg viewBox="0 0 40 90" aria-hidden="true">
      <path class="flame" d="M14 60 Q20 94 26 60 Z" fill="#ff8f73"/>
      <path class="flame" d="M17 60 Q20 82 23 60 Z" fill="#d6ee7a"/>
      <path d="M12 44 L2 68 L14 60 Z M28 44 L38 68 L26 60 Z" fill="#ff8f73"/>
      <path d="M20 2 C30 14 30 40 28 60 H12 C10 40 10 14 20 2 Z" fill="#f3f6ff"/>
      <path d="M20 2 C26 10 28 20 28.5 32 H20 Z" fill="#dfe5f7"/>
      <circle cx="20" cy="30" r="5" fill="#5b7cff" stroke="#1b2250" stroke-width="2"/>
      <rect x="14" y="58" width="12" height="4" rx="1" fill="#a3acc7"/>
    </svg>`;
  document.querySelectorAll('#intro .rkt').forEach(r => (r.innerHTML = rocketSVG));
  const barRocket = document.getElementById('introBarRocket');

    // the stray rocket: flies along a curve (start point, bend point, end point)
  const stray = document.querySelector('#intro .stray');
  const FLY_DELAY = 600, FLY_TIME = 2600;   // ms

  // twinkling stars
  const cv = document.getElementById('introStars');
  const c = cv.getContext('2d');
  let w, h, dots = [];
  function size() {
    w = cv.width = innerWidth; h = cv.height = innerHeight;
    dots = Array.from({ length: Math.round(w * h / 5500) }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: Math.random() * 1.4 + .3, t: Math.random() * 6.28,
    }));
  }
  size();
  addEventListener('resize', size);

  const MIN = 2800;                 // shortest the intro will play (ms)
  const start = performance.now();
  let loaded = document.readyState === 'complete';
  if (!loaded) addEventListener('load', () => (loaded = true));
  let finished = false;

  function finish() {
    if (finished) return;
    finished = true;
    el.classList.add('done');
    root.classList.remove('intro-lock');
    setTimeout(() => el.remove(), 1700);
  }
  el.addEventListener('click', finish);
  setTimeout(finish, 8000);         // hard stop: the site always opens

  function tick() {
    if (!el.isConnected) return;
    try {
      const now = performance.now();

      // stars
      c.clearRect(0, 0, w, h);
      c.fillStyle = '#fff';
            for (const s of dots) {
        c.globalAlpha = .35 + .65 * (.5 + .5 * Math.sin(now / 700 + s.t));
        c.beginPath(); c.arc(s.x, s.y, s.r, 0, 6.283); c.fill();
      }

            // stray rocket on a curve
      if (stray) {
        const u = (now - start - FLY_DELAY) / FLY_TIME;
        if (u >= 0 && u <= 1) {
          const e = u * u * (3 - 2 * u);                       // ease in and out
          const p0 = [-0.06 * innerWidth, 0.98 * innerHeight]; // starts bottom-left
          const p1 = [0.18 * innerWidth, 0.05 * innerHeight];  // curve bends up here
          const p2 = [1.06 * innerWidth, 0.3 * innerHeight];   // exits right
          const x = (1 - e) ** 2 * p0[0] + 2 * (1 - e) * e * p1[0] + e ** 2 * p2[0];
          const y = (1 - e) ** 2 * p0[1] + 2 * (1 - e) * e * p1[1] + e ** 2 * p2[1];
          const dx = 2 * (1 - e) * (p1[0] - p0[0]) + 2 * e * (p2[0] - p1[0]);
          const dy = 2 * (1 - e) * (p1[1] - p0[1]) + 2 * e * (p2[1] - p1[1]);
          const ang = Math.atan2(dx, -dy) * 180 / Math.PI;     // nose follows the path
          stray.style.transform = `translate(${x}px, ${y}px) rotate(${ang}deg)`;
          stray.style.opacity = u < .1 ? u / .1 : u > .88 ? (1 - u) / .12 : 1;
        } else {
          stray.style.opacity = 0;
        }
      }




      // progress: holds at 92% until the page has really loaded
      if (!finished) {
        const p = Math.max(0, Math.min(1, (now - start) / MIN));
        const shown = loaded ? p * 100 : Math.min(p * 100, 92);
        bar.style.width = shown + '%';
                if (barRocket) barRocket.style.left = shown + '%';
        pctEl.textContent = Math.floor(shown);
        let label = statuses[0][1];
        for (const s of statuses) if (shown >= s[0]) label = s[1];
        statusEl.textContent = label;
        if (shown >= 100) setTimeout(finish, 350);
      }
    } catch (err) {
      console.error('intro error', err);
      finish();                     // never leave the site locked
      return;
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();

