const gifts = [
  { e: '🌹', t: 'Bir gül' },
  { e: '💋', t: 'Bir öpücük' },
  { e: '🍫', t: 'Çikolata' },
  { e: '☕', t: 'Sıcak kakao' },
  { e: '🎵', t: 'Bizim şarkımız' },
  { e: '⭐', t: 'Bir dilek' },
  { e: '💌', t: 'Aşk mektubu' },
  { e: '🌸', t: 'Çiçek buketi' },
  { e: '🕯️', t: 'Mum ışığında akşam' },
  { e: '🎬', t: 'Film gecesi' },
  { e: '🍪', t: 'Ev yapımı kurabiye' },
  { e: '📖', t: 'Birlikte kitap' },
  { e: '💆', t: 'Masaj' },
  { e: '🫖', t: 'Çay saati' },
  { e: '🌙', t: 'Ay ışığında yürüyüş' },
  { e: '🧸', t: 'Peluş ayıcık' },
  { e: '💐', t: 'Renkli çiçekler' },
  { e: '🍽️', t: 'Akşam yemeği' },
  { e: '🤗', t: 'Sımsıkı kucak' },
  { e: '🎂', t: 'Pasta' },
  { e: '❄️', t: 'Karda yürüyüş' },
  { e: '💎', t: 'Sürpriz' },
  { e: '❤️', t: 'Seni seviyorum' }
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

gifts.forEach((g, i) => {
  const n = i + 1;
  const door = document.createElement('button');
  door.className = 'door';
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
  calendar.appendChild(door);
});

const popSound = new Audio('bloom.wav');
function playPop() {
  try {
    popSound.currentTime = 0;
    popSound.play().catch(() => {});
  } catch (e) {}
}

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

window.addEventListener('load', () => {
  setTimeout(() => document.body.classList.add('loaded'), 400);
});
