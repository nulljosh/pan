// The app icon, alive: graph paper, one thick white curve, orange balls that roll on it. Drawn twice, in the hero
// (type an equation) and in the footer (drag the sliders). Tap either to drop a ball.
import { compile } from './expr.js';

const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const MAX = 24;

function scene(canvas, { base, reach }) {
  const ctx = canvas.getContext('2d');
  let W = 0, H = 0, unit = 60, R = 30, T = 20, dpr = 1;
  let from = () => 0, to = () => 0, mix = 1, ys = [], balls = [], seen = false, raf = 0, last = 0;
  const STEP = 4;

  function height(x) { // curve height in pixels from the top; clamped so 1/x and x^3 stay in the picture
    const u = (x - W / 2) / unit, k = mix * mix * (3 - 2 * mix);
    const at = (f) => { const v = f(u); return Number.isFinite(v) ? Math.max(-reach * 1.3, Math.min(reach, v)) : 0; };
    return H * base - (k < 1 ? at(from) * (1 - k) + at(to) * k : at(to)) * unit;
  }
  function trace() { ys = []; for (let x = -80; x <= W + 80 + STEP; x += STEP) ys.push(height(x)); }
  const yAt = (x) => { const p = Math.max(0, Math.min(ys.length - 2, (x + 80) / STEP)), i = Math.floor(p); return ys[i] + (ys[i + 1] - ys[i]) * (p - i); };

  function size() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || (w === W && h === H)) return;
    dpr = Math.min(devicePixelRatio || 1, 2); const s = W ? w / W : 1; W = w; H = h;
    canvas.width = W * dpr; canvas.height = H * dpr;
    unit = Math.max(38, Math.min(84, W / 15)); T = unit * 0.36; R = unit * 0.52;
    balls.forEach((b) => { b.x *= s; b.r = R * b.k; });
    trace();
  }
  function drop(x, y, k = 1, vx = 0) {
    if (balls.length >= MAX) balls.shift();
    balls.push({ x, y, vx, vy: 0, a: 0, k, r: R * k });
  }

  // The curve is solid ground. Find the nearest bit of it, push the ball out, keep the speed along it.
  function collide(b) {
    const need = b.r + T / 2;
    let best = 1e9, bx = 0, by = 0;
    const lo = Math.max(0, Math.floor((b.x - need + 80) / STEP)), hi = Math.min(ys.length - 2, Math.ceil((b.x + need + 80) / STEP));
    for (let i = lo; i <= hi; i++) {
      const ax = i * STEP - 80, ay = ys[i], dx = STEP, dy = ys[i + 1] - ay;
      const t = Math.max(0, Math.min(1, ((b.x - ax) * dx + (b.y - ay) * dy) / (dx * dx + dy * dy)));
      const px = ax + dx * t, py = ay + dy * t, d = Math.hypot(b.x - px, b.y - py);
      if (d < best) { best = d; bx = px; by = py; }
    }
    if (best === 1e9) return;
    const under = b.y > yAt(b.x);
    if (best >= need && !under) return;
    let nx = (b.x - bx) / (best || 1), ny = (b.y - by) / (best || 1);
    if (under) { nx = -nx; ny = -ny; }
    if (best < 0.01) { nx = 0; ny = -1; }
    const push = Math.min(under ? need + best : need - best, R);
    b.x += nx * push; b.y += ny * push;
    const vn = b.vx * nx + b.vy * ny;
    if (vn < 0) { const bounce = vn < -60 ? 1.35 : 1; b.vx -= bounce * vn * nx; b.vy -= bounce * vn * ny; }
    b.a += (b.vx * -ny + b.vy * nx) / b.r / 480; // roll
  }
  function step(dt) {
    for (const b of balls) { b.vy += 1500 * dt; b.vx *= 0.9994; b.x += b.vx * dt; b.y += b.vy * dt; collide(b); }
    for (let i = 0; i < balls.length; i++) for (let j = i + 1; j < balls.length; j++) {
      const p = balls[i], q = balls[j], dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy) || 1, over = p.r + q.r - d;
      if (over <= 0) continue;
      const nx = dx / d, ny = dy / d, v = (q.vx - p.vx) * nx + (q.vy - p.vy) * ny;
      p.x -= nx * over / 2; p.y -= ny * over / 2; q.x += nx * over / 2; q.y += ny * over / 2;
      if (v < 0) { const k = v * 0.9; p.vx += k * nx; p.vy += k * ny; q.vx -= k * nx; q.vy -= k * ny; }
    }
    balls = balls.filter((b) => b.x > -120 && b.x < W + 120 && b.y < H + 200);
  }

  function draw() {
    const css = getComputedStyle(canvas), v = (n) => css.getPropertyValue(n).trim();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = v('--grid');
    for (let x = (W / 2) % unit; x < W; x += unit) ctx.fillRect(Math.round(x), 0, 1, H);
    for (let y = (H * base) % unit; y < H; y += unit) ctx.fillRect(0, Math.round(y), W, 1);
    ctx.fillStyle = v('--axis');
    ctx.fillRect(Math.round(W / 2) - 1, 0, 3, H); ctx.fillRect(0, Math.round(H * base) - 1, W, 3);

    const line = new Path2D(); ys.forEach((y, i) => (i ? line.lineTo(i * STEP - 80, y) : line.moveTo(-80, y)));
    const under = new Path2D(line); under.lineTo(W + 90, H + 90); under.lineTo(-90, H + 90); under.closePath();
    ctx.fillStyle = v('--under'); ctx.fill(under);
    ctx.lineWidth = T; ctx.lineJoin = ctx.lineCap = 'round'; ctx.strokeStyle = '#fff';
    ctx.save(); ctx.shadowColor = 'rgba(2,48,79,.45)'; ctx.shadowBlur = T * dpr; ctx.shadowOffsetY = T * 0.4 * dpr; ctx.stroke(line); ctx.restore();

    for (const b of balls) {
      const gap = Math.max(0, yAt(b.x) - b.y - b.r - T / 2), near = Math.max(0, 1 - gap / (b.r * 3));
      if (near) { // contact shadow, on the curve only
        const cy = yAt(b.x), sh = ctx.createRadialGradient(b.x, cy - T / 2, 0, b.x, cy - T / 2, b.r);
        sh.addColorStop(0, `rgba(2,48,79,${near * 0.45})`); sh.addColorStop(1, 'rgba(2,48,79,0)');
        ctx.strokeStyle = sh; ctx.stroke(line);
      }
      const g = ctx.createRadialGradient(b.x - b.r * 0.28, b.y - b.r * 0.4, 0, b.x - b.r * 0.28, b.y - b.r * 0.4, b.r * 1.5);
      g.addColorStop(0, '#ffe9a8'); g.addColorStop(0.35, '#ffb020'); g.addColorStop(1, '#e05a00');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, 7); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.beginPath(); ctx.ellipse(b.x - b.r * 0.35, b.y - b.r * 0.42, b.r * 0.3, b.r * 0.2, -0.5, 0, 7); ctx.fill();
    }
  }
  function frame(now) {
    raf = 0; if (!seen) return;
    const dt = Math.min(0.033, (now - last) / 1000 || 0.016); last = now;
    if (mix < 1) { mix = Math.min(1, mix + dt / 0.7); trace(); }
    for (let i = 0; i < 8; i++) step(dt / 8);
    onframe(balls); draw(); raf = requestAnimationFrame(frame);
  }
  let onframe = () => {};
  // Reduced motion: run the physics unseen, then show where everything came to rest.
  function settle() { mix = 1; trace(); for (let i = 0; i < 2400; i++) step(1 / 480); draw(); }
  function wake() { if (still) settle(); else if (!raf && seen) { last = performance.now(); raf = requestAnimationFrame(frame); } }

  size();
  new ResizeObserver(() => { size(); draw(); }).observe(canvas);
  new IntersectionObserver((e) => { seen = e[e.length - 1].isIntersecting; wake(); }).observe(canvas);
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', draw);
  canvas.addEventListener('click', (e) => { const r = canvas.getBoundingClientRect(); drop(e.clientX - r.left, e.clientY - r.top, 0.6 + Math.random() * 0.5, (Math.random() - 0.5) * 80); wake(); });

  return {
    plot(f, now) { if (now || still) { from = to = f; mix = 1; } else { const a = from, b = to, k = mix * mix * (3 - 2 * mix); from = k < 1 ? (x) => a(x) * (1 - k) + b(x) * k : b; to = f; mix = 0; } trace(); wake(); if (!seen) draw(); },
    drop(u, k, vx) { drop(W / 2 + u * unit, -R, k, vx); wake(); },
    place(u, k) { const x = W / 2 + u * unit; drop(x, yAt(x) - T / 2 - R * k, k); wake(); },
    each(f) { onframe = f; },
    get width() { return W / unit; }
  };
}

// Hero: plays through a few equations by itself until you type one.
const hero = document.getElementById('hero-scene'), eq = document.getElementById('eq');
if (hero && eq) {
  const s = scene(hero, { base: 0.74, reach: 2 });
  const SHOW = ['1.6sin(x)', 'x^2/9 - 1.5', '1.3cos(2x)', 'abs(x)/2 - 1.5', '4sin(2x)/(x^2+1)', '1.6tanh(2sin(x))'];
  const open = document.getElementById('eq-open'), say = document.getElementById('eq-say');
  let k = 0, timer = 0, mine = false;
  const link = () => { open.href = '/app/?q=' + encodeURIComponent('y = ' + eq.value.replace(/^\s*y\s*=\s*/i, '')); };
  s.plot(compile(SHOW[0]), true); s.place(1.7, 1); // on the crest, like the icon
  s.each((balls) => { if (!balls.length) s.drop((Math.random() - 0.5) * 3, 1, 0); });
  function next() {
    if (mine) return;
    k = (k + 1) % SHOW.length; const text = SHOW[k]; let i = 0;
    (function type() {
      if (mine) return;
      eq.value = text.slice(0, ++i);
      if (i < text.length) timer = setTimeout(type, 60);
      else { link(); s.plot(compile(text)); timer = setTimeout(next, 5000); }
    })();
  }
  if (!still) timer = setTimeout(next, 5000);
  eq.addEventListener('focus', () => { if (mine) return; mine = true; clearTimeout(timer); eq.select(); });
  eq.addEventListener('input', () => {
    mine = true; clearTimeout(timer);
    const f = compile(eq.value); say.textContent = f || !eq.value ? '' : 'Keep going'; if (f) { s.plot(f); link(); }
  });
  link();
}

// Footer: Pan's sliders. The curve follows them and the balls ride along.
const foot = document.getElementById('foot-scene'), form = document.getElementById('foot-play');
if (foot && form) {
  const s = scene(foot, { base: 0.62, reach: 2.6 }), out = document.getElementById('foot-eq');
  const set = (now) => {
    const a = +form.a.value, b = +form.b.value;
    out.textContent = `y = ${a.toFixed(1)} sin(${b.toFixed(1)}x)`;
    s.plot((x) => a * Math.sin(b * x), now);
  };
  form.addEventListener('input', () => set(true));
  form.addEventListener('submit', (e) => { e.preventDefault(); for (let i = 0; i < 6; i++) setTimeout(() => s.drop((Math.random() - 0.5) * s.width * 0.8, 0.5 + Math.random() * 0.6, (Math.random() - 0.5) * 120), still ? 0 : i * 90); });
  set(true); for (const [u, k] of [[-3.2, 1], [1.8, 0.8], [3.6, 0.65]]) s.place(u, k);
}
