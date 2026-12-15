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
  "At voj ben", "Te vol ben", "Me 'gar ac'hanout", "My 'th kar", "Ta mee graihagh",
  "Я кахаю цябе", "Люблю тя", "Ich hab dich lieb", "Ti vogghiu bonu", "T'amo",
  "Te quier", "Quero-te", "Ti amu", "Ik hâld fan dy", "Ikh hob dikh lib",
  "A luve ye", "Mwen renmen ou", "Moi tomak bhal pau", "Muve tomku bhala paichi",
  "Aku tresna kowe", "Gihigugma tika", "Ay-ayatenka", "Gin higugma ka",
  "Tiako ianao", "Ke u rata", "Ke a go rata", "Ndinokuda", "Ndimakukonda",
  "Ndagukunda", "Ndakukunda", "Nkwagala", "Ine wedejeshalehu", "Waan ku hayaa",
  "Ez ji te hez dikem", "Man turo dust medoram", "Men seni süyöm"
];

const loveRing = document.getElementById('loveRing');
const ringCount = lovePhrases.length;
lovePhrases.forEach((phrase, i) => {
  const el = document.createElement('span');
  el.className = 'love-item';
  el.textContent = phrase;
  el.style.transform =
    'rotateY(' + (i * 360 / ringCount) + 'deg) translateZ(clamp(230px, 46vmin, 350px)) translate(-50%, -50%)';
  loveRing.appendChild(el);
});

const mainFlower = document.querySelector('.f-main .flower');
document.querySelector('.f-left').appendChild(mainFlower.cloneNode(true));
document.querySelector('.f-right').appendChild(mainFlower.cloneNode(true));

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

function spawnShootingStar() {
  const s = document.createElement('div');
  s.className = 'shooting-star';
  s.style.left = (30 + Math.random() * 60) + '%';
  s.style.top = (5 + Math.random() * 30) + '%';
  document.body.appendChild(s);
  setTimeout(() => s.remove(), 1400);
}
setInterval(spawnShootingStar, 6000);

function bloom() {
  if (document.body.classList.contains('bloomed')) return;
  document.body.classList.add('bloomed');
  playBloomSound();
  setTimeout(typeMessages, 2400);
}
document.addEventListener('click', (e) => {
  if (!document.body.classList.contains('loaded')) return;
  if (!document.body.classList.contains('bloomed')) bloom();
  else spawnHearts(e.clientX, e.clientY);
});
document.addEventListener('touchstart', (e) => {
  if (!document.body.classList.contains('loaded')) return;
  if (!document.body.classList.contains('bloomed')) bloom();
  else if (e.touches[0]) spawnHearts(e.touches[0].clientX, e.touches[0].clientY);
}, { passive: true });
