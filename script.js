// ===== ПЕРЕКЛЮЧАТЕЛЬ ПК / ТЕЛЕФОН =====
const btnPc = document.getElementById('btn-pc');
const btnMobile = document.getElementById('btn-mobile');

function setView(mode) {
  if (mode === 'mobile') {
    document.body.classList.add('mobile-view');
    btnMobile.classList.add('active');
    btnPc.classList.remove('active');
  } else {
    document.body.classList.remove('mobile-view');
    btnPc.classList.add('active');
    btnMobile.classList.remove('active');
  }
  resize();
}

btnPc.addEventListener('click', () => setView('pc'));
btnMobile.addEventListener('click', () => setView('mobile'));

// ===== ИНТЕРАКТИВНЫЙ ФОН =====
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let W, H, particles = [];
const mouse = { x: -9999, y: -9999, active: false };

function resize() {
  W = window.innerWidth;
  H = window.innerHeight;
  canvas.width = W * window.devicePixelRatio;
  canvas.height = H * window.devicePixelRatio;
  canvas.style.width = W + 'px';
  canvas.style.height = H + 'px';
  ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
  initParticles();
}

function initParticles() {
  const count = Math.min(220, Math.floor((W * H) / 7000));
  particles = [];
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 1.6 + 0.6
    });
  }
}

function draw() {
  ctx.clearRect(0, 0, W, H);

  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;

    if (mouse.active) {
      const dx = p.x - mouse.x, dy = p.y - mouse.y;
      const dist = Math.hypot(dx, dy);
      const radius = 180;
      if (dist < radius && dist > 0.01) {
        const force = (radius - dist) / radius;
        p.x += (dx / dist) * force * 2.2;
        p.y += (dy / dist) * force * 2.2;
      }
    }

    if (p.x < 0) p.x = W;
    if (p.x > W) p.x = 0;
    if (p.y < 0) p.y = H;
    if (p.y > H) p.y = 0;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.38)';
    ctx.fill();
  }

  const linkDist = 150;
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const a = particles[i], b = particles[j];
      const dx = a.x - b.x, dy = a.y - b.y;
      const dist = Math.hypot(dx, dy);
      if (dist < linkDist) {
        const alpha = (1 - dist / linkDist) * 0.20;
        ctx.strokeStyle = `rgba(255,255,255,${alpha})`;
        ctx.lineWidth = 0.65;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }
  }

  if (mouse.active) {
    const cursorRadius = 220;
    for (const p of particles) {
      const dx = p.x - mouse.x, dy = p.y - mouse.y;
      const dist = Math.hypot(dx, dy);
      if (dist < cursorRadius) {
        const alpha = (1 - dist / cursorRadius) * 0.45;
        ctx.strokeStyle = `rgba(255,255,255,${alpha})`;
        ctx.lineWidth = 0.85;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.stroke();
      }
    }
  }

  requestAnimationFrame(draw);
}

window.addEventListener('resize', resize);
resize();
draw();

// ===== СВЕЧЕНИЕ КУРСОРА =====
const glow = document.getElementById('cursor-glow');
window.addEventListener('mousemove', (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
  mouse.active = true;
  glow.style.opacity = '1';
  glow.style.left = e.clientX + 'px';
  glow.style.top = e.clientY + 'px';
});
window.addEventListener('mouseleave', () => {
  mouse.active = false;
  glow.style.opacity = '0';
});
window.addEventListener('touchmove', (e) => {
  const t = e.touches[0];
  mouse.x = t.clientX;
  mouse.y = t.clientY;
  mouse.active = true;
  glow.style.opacity = '1';
  glow.style.left = t.clientX + 'px';
  glow.style.top = t.clientY + 'px';
}, { passive: true });
window.addEventListener('touchend', () => {
  mouse.active = false;
  glow.style.opacity = '0';
});

// ===== ВОЛНА ПРИ КЛИКЕ =====
window.addEventListener('click', (e) => {
  const ripple = document.createElement('div');
  ripple.className = 'click-ripple';
  ripple.style.left = e.clientX + 'px';
  ripple.style.top = e.clientY + 'px';
  document.body.appendChild(ripple);
  setTimeout(() => ripple.remove(), 900);
});