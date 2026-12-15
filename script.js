const lovePhrases = [
  "Seni seviyorum", "I love you", "Te amo", "Je t'aime", "Ich liebe dich",
  "Ti amo", "Eu te amo", "Я люблю тебя", "Я кохаю тебе", "Kocham cię",
  "Ik hou van je", "Jag älskar dig", "Jeg elsker deg", "Rakastan sinua",
  "Σ' αγαπώ", "Miluji tě", "Ľúbim ťa", "Szeretlek", "Te iubesc",
  "Обичам те", "Volim te", "Ljubim te", "Aš myliu tave", "Es tevi mīlu",
  "Ma armastan sind", "Ég elska þig", "Eg elski teg", "Tá mé i ngrá leat",
  "Rwy'n dy garu di", "Tha gaol agam ort", "Maite zaitut", "T'estimo",
  "Quérote", "أحبك", "אני אוהב אותך", "دوستت دارم", "Main tumse pyar karta hoon",
  "میں تم سے پیار کرتا ہوں", "Ami tomay bhalobashi", "நான் உன்னை நேசிக்கிறேன்",
  "Nenu ninnu premistunnanu", "Naanu ninnu preethi", "Njan ninne snedigikkunnu",
  "Me tujhyavar prem karto", "Hoon tame prem karu chhu", "Main tainu pyar karda haan",
  "Ma timlai maya garchu", "Mam oyata adarei", "ฉันรักเธอ", "Anh yêu em",
  "Aku cinta kamu", "Mahal kita", "ខ្ញុំស្រឡាញ់អ្នក", "Khoy hak jao", "Naing ko chit tl",
  "Bi chamd hairtai", "Men seni jaqsy koremin", "Seni sevaman", "Seni sevirəm",
  "Shen migmaqvarxar", "Es kez sirum em", "Të dua", "Те сакам", "Inħobbok",
  "Ech hunn dech gär", "Ek het jou lief", "Nakupenda", "Ngiyakuthanda",
  "Ndiyakuthanda", "Ina son ka", "Mo nifẹ ẹ", "A hụrụ m gị n'anya",
  "愛してる", "사랑해", "我爱你", "Ngo oi nei", "Wa ai li", "Nga khyed rang la dga' ba",
  "Aloha wau ia 'oe", "Kei te aroha ahau ki a koe", "Ou te alofa ia oe", "Au lomani kemuni",
  "Ofa atu au kiate koe", "Mi amas vin", "Te quiero", "T'aimi", "Te voglio bene",
  "At voeul bein", "Te vol ben", "Me 'gar ac'hanout", "My 'th kar", "Ta mee graihagh",
  "Я кахаю цябе", "Люблю тя", "Ich hab dich lieb", "Ti vogghiu bonu", "T'amo",
  "Te quier", "Quero-te", "Ti amu", "Ik hâld fan dy", "Ikh hob dikh lib",
  "A luve ye", "Mwen renmen ou", "Moi tomak bhal pau", "Muve tomku bhala paichi",
  "Aku tresna kowe", "Gihigugma tika", "Ay-ayatenka", "Gin higugma ka",
  "Tiako ianao", "Ke u rata", "Ke a go rata", "Ndinokuda", "Ndimakukonda",
  "Ndagukunda", "Ndakukunda", "Nkwagala", "Ine wedejeshalehu", "Waan ku hayaa",
  "Ez ji te hez dikem", "Man turo dust medoram", "Men seni süyöm"
];

window.addEventListener('load', () => {
  setTimeout(() => document.body.classList.add('loaded'), 500);
});

const starsContainer = document.getElementById('stars');
for (let i = 0; i < 90; i++) {
  const star = document.createElement('div');
  star.className = 'star';
  const size = Math.random() * 2.4 + 1;
  star.style.width = size + 'px';
  star.style.height = size + 'px';
  star.style.left = Math.random() * 100 + '%';
  star.style.top = Math.random() * 100 + '%';
  star.style.setProperty('--tw', (Math.random() * 3 + 2) + 's');
  star.style.animationDelay = (Math.random() * 4) + 's';
  starsContainer.appendChild(star);
}

const petalShapes = [
  'M0 0 C -8 -10, -6 -26, 0 -34 C 6 -26, 8 -10, 0 0 Z',
  'M0 0 C -10 -6, -22 -8, -30 0 C -22 8, -10 6, 0 0 Z',
  'M0 0 C -7 -9, -5 -22, 0 -30 C 5 -22, 7 -9, 0 0 Z'
];
const petalColors = ['#5d7ff0', '#7aa7ff', '#4a6fe3', '#8fb3ff'];

function spawnPetal() {
  const p = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  p.setAttribute('viewBox', '-32 -36 64 40');
  p.classList.add('petal-float');
  const w = 18 + Math.random() * 16;
  p.style.width = w + 'px';
  p.style.height = w * 0.7 + 'px';
  p.style.left = (8 + Math.random() * 84) + '%';
  p.style.setProperty('--drift', (Math.random() * 160 - 80) + 'px');
  p.style.animationDuration = (7 + Math.random() * 6) + 's';
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', petalShapes[Math.floor(Math.random() * petalShapes.length)]);
  path.setAttribute('fill', petalColors[Math.floor(Math.random() * petalColors.length)]);
  path.setAttribute('opacity', '0.85');
  p.appendChild(path);
  document.body.appendChild(p);
  setTimeout(() => p.remove(), 14000);
}
setInterval(spawnPetal, 2200);
spawnPetal();
spawnPetal();

function spawnShootingStar() {
  const s = document.createElement('div');
  s.className = 'shooting-star';
  s.style.left = (30 + Math.random() * 60) + '%';
  s.style.top = (5 + Math.random() * 30) + '%';
  document.body.appendChild(s);
  setTimeout(() => s.remove(), 1400);
}
setInterval(spawnShootingStar, 6000);

const heartEmojis = ['💙', '🌸', '💗', '✨'];
function spawnHearts(x, y) {
  for (let i = 0; i < 6; i++) {
    const h = document.createElement('span');
    h.className = 'heart';
    h.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    h.style.left = (x + (Math.random() * 60 - 30)) + 'px';
    h.style.top = (y + (Math.random() * 20 - 10)) + 'px';
    h.style.setProperty('--dx', (Math.random() * 120 - 60) + 'px');
    h.style.setProperty('--s', (16 + Math.random() * 18) + 'px');
    h.style.animationDelay = (Math.random() * 0.25) + 's';
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 2200);
  }
}

const bloomSound = new Audio('bloom.wav');

function playBloomSound() {
  try {
    bloomSound.currentTime = 0;
    bloomSound.play().catch(() => playBloomChime());
  } catch (e) {
    playBloomChime();
  }
}

let audioCtx;
function playBloomChime() {
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const now = audioCtx.currentTime;
    [523.25, 659.25, 783.99].forEach((freq, i) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const t = now + i * 0.15;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.12, t + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.2);
      osc.connect(gain).connect(audioCtx.destination);
      osc.start(t);
      osc.stop(t + 1.3);
    });
  } catch (e) {}
}

function typeMessages() {
  const els = document.querySelectorAll('.message [data-text]');
  let idx = 0;
  function typeNext() {
    if (idx >= els.length) return;
    const el = els[idx++];
    const chars = [...el.dataset.text];
    let i = 0;
    const iv = setInterval(() => {
      el.textContent += chars[i++];
      if (i >= chars.length) {
        clearInterval(iv);
        setTimeout(typeNext, 350);
      }
    }, 55);
  }
  typeNext();
}

function animateStats() {
  const elS = document.getElementById('statSentences');
  const elL = document.getElementById('statLangs');
  const targetS = 22186, targetL = 117;
  const t0 = performance.now();
  const dur = 2400;
  function step(now) {
    const t = Math.min(1, (now - t0) / dur);
    const e = 1 - Math.pow(1 - t, 3);
    elS.textContent = Math.floor(targetS * e).toLocaleString('en-US');
    elL.textContent = Math.floor(targetL * e);
    if (t < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

const canvas = document.getElementById('particleFlower');
const ctx = canvas.getContext('2d');
let W = 0, H = 0;
function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  W = window.innerWidth;
  H = window.innerHeight;
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  canvas.style.width = W + 'px';
  canvas.style.height = H + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener('resize', resize);
resize();

const isSmall = W < 640;
const particles = [];

const spriteCache = new Map();
function getSprite(text, color, size) {
  const key = text + '|' + color + '|' + size;
  let spr = spriteCache.get(key);
  if (!spr) {
    const font = size + 'px "Segoe UI", sans-serif';
    const meas = document.createElement('canvas').getContext('2d');
    meas.font = font;
    const w = Math.ceil(meas.measureText(text).width) + 4;
    const h = Math.ceil(size * 1.5) + 4;
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const g = c.getContext('2d');
    g.font = font;
    g.fillStyle = color;
    g.textBaseline = 'middle';
    g.fillText(text, 2, h / 2);
    spr = c;
    spriteCache.set(key, spr);
  }
  return spr;
}
(function buildParticles() {
  const layers = [
    { petals: 9, len: 150, wid: 52, z: 26, colors: ['#ff4fa3', '#ff6fbf', '#e83e9a'] },
    { petals: 8, len: 112, wid: 44, z: 52, colors: ['#ff6fc0', '#ff8fd0', '#f45bb0'] },
    { petals: 6, len: 78, wid: 34, z: 74, colors: ['#ff9ad6', '#ffb3e2', '#ff85cb'] }
  ];
  const per = isSmall ? 55 : 110;
  layers.forEach((L, li) => {
    for (let p = 0; p < L.petals; p++) {
      const a = (p / L.petals) * Math.PI * 2 + li * 0.35;
      for (let i = 0; i < per; i++) {
        const t = Math.random();
        const wmax = L.wid * Math.sin(Math.PI * Math.min(1, t * 1.15));
        const off = (Math.random() * 2 - 1) * wmax;
        const x = Math.cos(a) * t * L.len - Math.sin(a) * off;
        const y = Math.sin(a) * t * L.len + Math.cos(a) * off;
        const z = L.z * Math.cos(Math.PI * t * 0.9) + (Math.random() - 0.5) * 10;
        particles.push({
          x, y, z,
          c: L.colors[(Math.random() * L.colors.length) | 0],
          s: 6 + ((Math.random() * 3) | 0),
          t: lovePhrases[(Math.random() * lovePhrases.length) | 0]
        });
      }
    }
  });
  for (let i = 0; i < 160; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = Math.pow(Math.random(), 0.5) * 20;
    particles.push({
      x: Math.cos(a) * r, y: Math.sin(a) * r, z: 82 + (Math.random() - 0.5) * 12,
      c: '#ffd75e', s: 6 + ((Math.random() * 3) | 0),
      t: lovePhrases[(Math.random() * lovePhrases.length) | 0]
    });
  }
  const stemN = isSmall ? 90 : 150;
  for (let i = 0; i < stemN; i++) {
    const t = i / stemN;
    particles.push({
      x: Math.sin(t * 3.2) * 10 + (Math.random() - 0.5) * 7,
      y: 30 + t * 250,
      z: (Math.random() - 0.5) * 12,
      c: Math.random() < 0.5 ? '#3fae5a' : '#57c46f',
      s: 6 + ((Math.random() * 3) | 0),
      t: lovePhrases[(Math.random() * lovePhrases.length) | 0]
    });
  }
  [[-1, 150], [1, 215]].forEach(([dir, yy]) => {
    const n = isSmall ? 40 : 70;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = Math.pow(Math.random(), 0.6) * 34;
      particles.push({
        x: dir * (20 + r * 0.9) + (Math.random() - 0.5) * 8,
        y: yy + Math.cos(a) * r * 0.45,
        z: (Math.random() - 0.5) * 10,
        c: '#3f9e58',
        s: 6 + ((Math.random() * 3) | 0),
        t: lovePhrases[(Math.random() * lovePhrases.length) | 0]
      });
    }
  });
})();

let bloomT = 0;
let bloomed = false;
function easeOut(t) { return 1 - Math.pow(1 - t, 3); }

let lastFrame = 0;
function drawFlower(ts) {
  requestAnimationFrame(drawFlower);
  if (ts - lastFrame < 40) return;
  lastFrame = ts;
  bloomT += ((bloomed ? 1 : 0) - bloomT) * 0.06;
  ctx.clearRect(0, 0, W, H);
  const ang = ts * 0.0001;
  const cos = Math.cos(ang), sin = Math.sin(ang);
  const cx = W / 2, cy = H * 0.34;
  const base = Math.min(W, H) / 640;
  const scale = base * (0.1 + 0.9 * easeOut(bloomT));
  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    const x1 = p.x * cos - p.z * sin;
    const z1 = p.x * sin + p.z * cos;
    const persp = 320 / (320 + z1 * 0.6);
    const sx = cx + x1 * persp * scale;
    const sy = cy + p.y * persp * scale;
    const depth = Math.max(0, Math.min(1, (z1 + 120) / 240));
    ctx.globalAlpha = 0.2 + 0.8 * depth;
    const spr = getSprite(p.t, p.c, p.s);
    ctx.drawImage(spr, sx - spr.width / 2, sy - spr.height / 2);
  }
  ctx.globalAlpha = 1;
}
requestAnimationFrame(drawFlower);

function bloom() {
  if (bloomed || !document.body.classList.contains('loaded')) return;
  bloomed = true;
  document.body.classList.add('bloomed');
  playBloomSound();
  animateStats();
  setTimeout(typeMessages, 2400);
}
document.addEventListener('click', (e) => {
  if (!document.body.classList.contains('loaded')) return;
  if (!bloomed) bloom();
  else spawnHearts(e.clientX, e.clientY);
});
document.addEventListener('touchstart', (e) => {
  if (!document.body.classList.contains('loaded')) return;
  if (!bloomed) bloom();
  else if (e.touches[0]) spawnHearts(e.touches[0].clientX, e.touches[0].clientY);
}, { passive: true });
