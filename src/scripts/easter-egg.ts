/**
 * A little secret for players: type the classic cheat code
 * ↑ ↑ ↓ ↓ ← → ← → B A anywhere on the site.
 */
const CODE = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let pos = 0;

addEventListener('keydown', (e) => {
  const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  pos = key === CODE[pos] ? pos + 1 : key === CODE[0] ? 1 : 0;
  if (pos === CODE.length) {
    pos = 0;
    celebrate();
  }
});

function celebrate() {
  const toast = document.createElement('div');
  toast.setAttribute('role', 'status');
  toast.textContent = '🎮 Cheat code accepted. +30 lives!';
  Object.assign(toast.style, {
    position: 'fixed',
    left: '50%',
    top: '84px',
    transform: 'translate(-50%, -20px)',
    zIndex: '100',
    background: '#0d0f14',
    color: '#fff',
    padding: '12px 20px',
    borderRadius: '999px',
    font: '700 14px/1.2 var(--font-sans)',
    boxShadow: '0 20px 40px -12px rgb(0 0 0 / .5)',
    opacity: '0',
    transition: 'all .4s cubic-bezier(.16,1,.3,1)',
  });
  document.body.appendChild(toast);
  requestAnimationFrame(() => Object.assign(toast.style, { opacity: '1', transform: 'translate(-50%, 0)' }));
  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 400);
  }, 2600);

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const canvas = document.createElement('canvas');
  Object.assign(canvas.style, { position: 'fixed', inset: '0', zIndex: '99', pointerEvents: 'none' });
  canvas.width = innerWidth;
  canvas.height = innerHeight;
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d')!;
  const colors = ['#1e9bf0', '#ff3d8b', '#a07ad8', '#5cc6ff', '#ffc24a', '#16a34a'];
  const bits = Array.from({ length: 160 }, () => ({
    x: innerWidth / 2,
    y: innerHeight / 3,
    vx: (Math.random() - 0.5) * 16,
    vy: Math.random() * -14 - 4,
    s: Math.random() * 8 + 4,
    r: Math.random() * Math.PI,
    vr: (Math.random() - 0.5) * 0.4,
    c: colors[(Math.random() * colors.length) | 0],
  }));
  const start = performance.now();
  const frame = (now: number) => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const b of bits) {
      b.vy += 0.4;
      b.vx *= 0.99;
      b.x += b.vx;
      b.y += b.vy;
      b.r += b.vr;
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.r);
      ctx.fillStyle = b.c;
      ctx.fillRect(-b.s / 2, -b.s / 4, b.s, b.s / 2);
      ctx.restore();
    }
    if (now - start < 3500) requestAnimationFrame(frame);
    else canvas.remove();
  };
  requestAnimationFrame(frame);
}
