const gifts = [
  { e: '🌹', t: 'Bir gül', c: 'sevgi' },
  { e: '💋', t: 'Bir öpücük', c: 'sevgi' },
  { e: '🍫', t: 'Çikolata', c: 'tatli' },
  { e: '☕', t: 'Sıcak kakao', c: 'tatli' },
  { e: '🎵', t: 'Bizim şarkımız', c: 'deneyim' },
  { e: '⭐', t: 'Bir dilek', c: 'sevgi' },
  { e: '💌', t: 'Aşk mektubu', c: 'sevgi' },
  { e: '🌸', t: 'Çiçek buketi', c: 'sevgi' },
  { e: '🕯️', t: 'Mum ışığında akşam', c: 'deneyim' },
  { e: '🎬', t: 'Film gecesi', c: 'deneyim' },
  { e: '🍪', t: 'Ev yapımı kurabiye', c: 'tatli' },
  { e: '📖', t: 'Birlikte kitap', c: 'deneyim' },
  { e: '💆', t: 'Masaj', c: 'deneyim' },
  { e: '🫖', t: 'Çay saati', c: 'tatli' },
  { e: '🌙', t: 'Ay ışığında yürüyüş', c: 'deneyim' },
  { e: '🧸', t: 'Peluş ayıcık', c: 'hediye' },
  { e: '💐', t: 'Renkli çiçekler', c: 'sevgi' },
  { e: '🍽️', t: 'Akşam yemeği', c: 'deneyim' },
  { e: '🤗', t: 'Sımsıkı kucak', c: 'sevgi' },
  { e: '🎂', t: 'Pasta', c: 'tatli' },
  { e: '❄️', t: 'Karda yürüyüş', c: 'deneyim' },
  { e: '💎', t: 'Sürpriz', c: 'hediye' },
  { e: '🎁', t: 'Sarmalanmış hediye', c: 'hediye' },
  { e: '❤️', t: 'Seni seviyorum', c: 'sevgi' }
];

const STORAGE_KEY = 'advent-ask-opened';

function getOpened() {
  try { return new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')); }
  catch (e) { return new Set(); }
}
function markOpened(n) {
  const s = getOpened();
  s.add(n);
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify([...s])); } catch (e) {}
}

const calendar = document.getElementById('calendar');
const opened = getOpened();

const popSound = new Audio('bloom.wav');
function playPop() {
  try {
    popSound.currentTime = 0;
    popSound.play().catch(() => {});
  } catch (e) {}
}

const cylinder = document.getElementById('cylinder');
const FACE_COUNT = 6;
const DOORS_PER_FACE = 4;

gifts.forEach((g, i) => {
  const n = i + 1;
  const faceIdx = Math.floor(i / DOORS_PER_FACE);
  let face = cylinder.children[faceIdx];
  if (!face) {
    face = document.createElement('div');
    face.className = 'face3d';
    face.style.transform = 'rotateY(' + (faceIdx * 360 / FACE_COUNT) + 'deg) translateZ(var(--cyl-r))';
    cylinder.appendChild(face);
  }
  const door = document.createElement('button');
  door.className = 'door';
  door.dataset.cat = g.c;
  door.style.setProperty('--d', (500 + i * 55) + 'ms');
  door.setAttribute('aria-label', n + '. gün kapısı');
  door.innerHTML =
    '<div class="door-inner">' +
      '<div class="door-tilt">' +
        '<div class="face front"><span class="num">' + n + '</span><span class="lock">🔒</span></div>' +
        '<div class="face back"><span class="gift">' + g.e + '</span><span class="label">' + g.t + '</span></div>' +
      '</div>' +
    '</div>';
  if (opened.has(n)) door.classList.add('open');
  door.addEventListener('click', () => {
    if (door.classList.contains('open')) return;
    door.classList.add('open');
    markOpened(n);
    playPop();
    updateOpenedStat();
    checkFinal();
    const r = door.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2);
  });
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const tilt = door.querySelector('.door-tilt');
    door.addEventListener('pointermove', (e) => {
      if (door.classList.contains('open')) return;
      const r = door.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      tilt.style.setProperty('--ry', (nx * 16) + 'deg');
      tilt.style.setProperty('--rx', (-ny * 16) + 'deg');
      tilt.style.setProperty('--rs', '1.05');
    });
    door.addEventListener('pointerleave', () => {
      tilt.style.setProperty('--ry', '0deg');
      tilt.style.setProperty('--rx', '0deg');
      tilt.style.setProperty('--rs', '1');
    });
  }
  face.appendChild(door);
});

const burstEmojis = ['🎉', '✨', '🎁', '⭐', '💛'];
function burst(x, y) {
  for (let i = 0; i < 14; i++) {
    const c = document.createElement('span');
    c.className = 'confetti';
    c.textContent = burstEmojis[Math.floor(Math.random() * burstEmojis.length)];
    c.style.left = x + 'px';
    c.style.top = y + 'px';
    c.style.fontSize = (12 + Math.random() * 16) + 'px';
    const ang = Math.random() * Math.PI * 2;
    const dist = 60 + Math.random() * 110;
    c.style.setProperty('--bx', Math.cos(ang) * dist + 'px');
    c.style.setProperty('--by', (Math.sin(ang) * dist - 60) + 'px');
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 1000);
  }
}

const marquee = document.getElementById('marquee');
const marqueeTrack = marquee.querySelector('.marquee__track');
const marqueeGroup = marquee.querySelector('.marquee__group');
marqueeTrack.appendChild(marqueeGroup.cloneNode(true));
function setMarqueeDuration() {
  const w = marqueeGroup.getBoundingClientRect().width;
  if (w > 0) marqueeTrack.style.setProperty('--dur', (w / 55) + 's');
}
window.addEventListener('load', setMarqueeDuration);
window.addEventListener('resize', setMarqueeDuration);
setMarqueeDuration();

const chipRow = document.getElementById('chipRow');
const summary = document.getElementById('summary');
const summaryText = document.getElementById('summaryText');
const doors = [...document.querySelectorAll('.door')];

chipRow.addEventListener('click', (e) => {
  const chip = e.target.closest('.chip');
  if (!chip) return;
  chipRow.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', 'false'));
  chip.setAttribute('aria-pressed', 'true');
  const f = chip.dataset.filter;
  let visible = 0;
  doors.forEach((d) => {
    const show = f === 'all' || d.dataset.cat === f;
    d.classList.toggle('hidden', !show);
    if (show) visible++;
  });
  summaryText.textContent = visible + ' / ' + doors.length + ' kapı gösteriliyor';
  summary.classList.add('has');
});

const music = new Audio('music.wav');
music.loop = true;
const musicBtn = document.getElementById('musicBtn');
musicBtn.addEventListener('click', () => {
  if (music.paused) {
    music.play().then(() => { musicBtn.textContent = '🔊'; }).catch(() => {});
  } else {
    music.pause();
    musicBtn.textContent = '🔇';
  }
});

const finalOverlay = document.getElementById('final');
function checkFinal() {
  if (getOpened().size >= gifts.length) showFinal();
}
function showFinal() {
  finalOverlay.hidden = false;
  if (music.paused) {
    music.play().then(() => { musicBtn.textContent = '🔊'; }).catch(() => {});
  }
  let bursts = 0;
  const iv = setInterval(() => {
    for (let i = 0; i < 4; i++) {
      burst(Math.random() * window.innerWidth, -20 - Math.random() * 60);
    }
    if (++bursts > 40) clearInterval(iv);
  }, 120);
}
document.getElementById('finalClose').addEventListener('click', () => {
  finalOverlay.hidden = true;
});
checkFinal();

function resetCalendar() {
  if (confirm('Tüm kapılar kapanacak ve takvim baştan başlayacak. Emin misin?')) {
    try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
    document.getElementById('final').hidden = true;
    location.reload();
  }
}
document.getElementById('resetBtn').addEventListener('click', resetCalendar);
document.getElementById('finalReset').addEventListener('click', resetCalendar);

document.querySelectorAll('.rotator').forEach((r) => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const items = [...r.children];
  let i = Math.max(0, items.findIndex((s) => s.classList.contains('is-active')));
  setInterval(() => {
    const prev = items[i];
    prev.classList.replace('is-active', 'is-leaving');
    setTimeout(() => prev.classList.remove('is-leaving'), 400);
    i = (i + 1) % items.length;
    items[i].classList.add('is-active');
  }, +r.dataset.interval || 2000);
});

const openedCountEl = document.getElementById('openedCount');
let shownCount = 0;
function updateOpenedStat() {
  const target = getOpened().size;
  const t0 = performance.now();
  const dur = 600;
  function step(now) {
    const t = Math.min(1, (now - t0) / dur);
    const e = 1 - Math.pow(1 - t, 3);
    shownCount = Math.round(shownCount + (target - shownCount) * e);
    openedCountEl.textContent = shownCount;
    if (t < 1 && shownCount !== target) requestAnimationFrame(step);
    else openedCountEl.textContent = target;
  }
  requestAnimationFrame(step);
}
updateOpenedStat();

const stage = document.getElementById('stage');
let spinAngle = 0;
let dragging = false;
let lastX = 0;
stage.addEventListener('pointerdown', (e) => {
  dragging = true;
  lastX = e.clientX;
});
window.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  spinAngle += (e.clientX - lastX) * 0.35;
  lastX = e.clientX;
});
window.addEventListener('pointerup', () => { dragging = false; });
(function spin() {
  if (!dragging) spinAngle += 0.06;
  cylinder.style.setProperty('--spin', spinAngle + 'deg');
  requestAnimationFrame(spin);
})();

const snowContainer = document.getElementById('snow');
function spawnSnowflake() {
  const f = document.createElement('div');
  f.className = 'snowflake';
  const size = Math.random() * 4 + 2;
  f.style.width = size + 'px';
  f.style.height = size + 'px';
  f.style.left = Math.random() * 100 + '%';
  f.style.opacity = 0.4 + Math.random() * 0.6;
  f.style.setProperty('--dx', (Math.random() * 120 - 60) + 'px');
  f.style.animationDuration = (6 + Math.random() * 8) + 's';
  snowContainer.appendChild(f);
  setTimeout(() => f.remove(), 15000);
}
setInterval(spawnSnowflake, 350);
for (let i = 0; i < 30; i++) spawnSnowflake();

function markLoaded() {
  setTimeout(() => document.body.classList.add('loaded'), 400);
}
if (document.readyState === 'complete') markLoaded();
else window.addEventListener('load', markLoaded);
setTimeout(() => document.body.classList.add('loaded'), 1500);
