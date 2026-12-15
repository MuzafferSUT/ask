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

function bloom() {
  if (document.body.classList.contains('bloomed')) return;
  document.body.classList.add('bloomed');
}
document.addEventListener('click', bloom);
document.addEventListener('touchstart', bloom, { passive: true });
