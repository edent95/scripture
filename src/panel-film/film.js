// 「一图看懂」的一整幕：一条夜里的路，几个重点各是一站。光沿着路走，走到哪一站，那一站就从黑里亮开、演自己的动作（motifs.js）。
// 宽屏：镜头先跟着光一站站推近，走完拉远，全部一起看；手机：一次看一站。画板高 310，地面在 y = 222，路在 y = 280。
import { GOLD, L, LAMP, PALE, R, cl, ease, lerp, makeFilm } from '../story-film/kit.js';
import { props } from '../cover-film/props.js';
import { motifs } from './motifs.js';
const GY = 222, ROAD = 281, WALK = 1.1, STAY = 3.3; // 走一段路几秒、在一站停几秒

export function panelFilm(g, icons, { still = false } = {}) {
  const n = icons.length, step = n === 2 ? 290 : n === 3 ? 262 : 206, X = icons.map((_, i) => (i - (n - 1) / 2) * step);
  const seen = icons.map(() => (still ? 9 : -1)); // 每一站亮了几秒；-1 = 光还没到
  let cur = 0, from = X[0] - step * 0.9, walk = still ? 1 : 0, auto = !still, over = still, cam = null, idle = 0, clock = still ? 6 : 0, narrow = false;
  const lightAt = () => lerp(from, X[cur], ease(walk));
  const roadY = (x) => ROAD + Math.sin(x * 0.021) * 4;
  const film = makeFilm(g, { beats: [{ set: 'road', dur: 9999, p: {} }], start: { road: {} }, sets: (kit) => {
    const more = props(kit);
    // 大的光只要光晕，不要中间那颗实心的圆
    const glow = (x, y, r, c, a) => { if (a <= 0.01) return; const q = g.createRadialGradient(x, y, 0, x, y, r * 5); q.addColorStop(0, `rgba(${c},${0.5 * a})`); q.addColorStop(0.35, `rgba(${c},${0.16 * a})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - r * 5, y - r * 5, r * 10, r * 10); };
    const draw = motifs({ ...kit, ...more, light: (x, y, r, c, a) => (r >= 14 ? glow : kit.light)(x, y, r, c, a) });
    const { sky, hills, ground, light, ring, ell, fill, ink, path, at } = { ...kit, ...more };
    return { road: ({ half }) => {
      const now = clock, z = cam.z, x = cam.x, wide = half / z + 130;
      more.tick(now); sky(1);
      g.save(); g.translate(200, 250); g.scale(z, z); g.translate(-200, -250);
      g.save(); g.translate(-x * 0.3, 0); hills(GY, L - 200, R + 200, 0.75); g.restore(); ground(GY);
      g.translate(200 - x, 0);
      // 路：走过的是实的金线，前面的是一点一点
      const lx = lightAt(), a = X[0] - step, b = X[n - 1] + step;
      for (let q = Math.max(a, x - wide); q < Math.min(b, x + wide); q += 9) if (q > lx) { ell(q, roadY(q), 1.5, 1.1); fill(`rgba(${GOLD},0.6)`); }
      { const p = []; for (let q = a; q <= lx; q += 6) p.push([q, roadY(q)]); if (p.length > 1) { path(p); ink('255,226,158', 0.3, 5); path(p); ink(GOLD, 1, 1.9); } }
      icons.forEach((name, i) => {
        if (Math.abs(X[i] - x) > wide) return;
        const t = seen[i], on = t < 0 ? 0 : ease(t / 0.9);
        if (on > 0) { g.save(); if (on < 1) { g.beginPath(); g.arc(X[i], 200, 8 + on * 215, 0, 7); g.clip(); } glow(X[i], 140, 30, GOLD, 0.3 * on); at(X[i], GY, 0, () => draw[name](t, now)); g.restore(); if (on < 1) ring(X[i], 200, 8 + on * 215, GOLD, 1 - on, 2); }
        // 站牌：第几站就有几点
        const y = roadY(X[i]), r = 11; path([[X[i] - r, y], [X[i], y - r], [X[i] + r, y], [X[i], y + r]]); g.closePath(); fill('#0a1226'); ink(on ? GOLD : PALE, on ? 1 : 0.6, 1.6); for (let q = 0; q <= i; q++) { ell(X[i] + (q - i / 2) * 4.4, y, 1.6, 1.6); fill(`rgba(${on ? '255,226,158' : PALE},1)`); }
      });
      if (!over || walk < 1) { light(lx, roadY(lx) - 13, 5.4, GOLD, 1); for (let q = 1; q < 6; q++) light(lx - q * 6 * Math.sign(X[cur] - from || 1) * (walk < 1 ? 1 : 0), roadY(lx) - 13, 3, LAMP, walk < 1 ? 0.36 - q * 0.06 : 0); }
      g.restore();
    } };
  } }, { fit: [100, 310] });
  film.go(0);
  // 镜头要去哪：宽屏走完看全景；手机跟着这一站
  const goal = (W, H) => { const units = (W / H) * 310, all = (n - 1) * step + 190; narrow = units < 460; return over && !narrow ? { x: 0, z: Math.min(1, units / all) } : { x: walk < 1 ? lerp(from, X[cur], ease(walk)) : X[cur], z: narrow ? 1 : Math.min(1.22, units / 420) }; };
  return {
    get at() { return over && !narrow ? -1 : cur; },
    get busy() { return !over || walk < 1 || idle < 18; }, // 演完以后，火和水再动一会儿就停
    /** 点了第 i 条说明：光走过去；宽屏上重演那一站 */
    go(i) { if (!narrow) seen.forEach((t, k) => { if (t < 0) seen[k] = 0; }); from = lightAt(); cur = i; walk = still || Math.abs(from - X[i]) < 2 ? 1 : 0; auto = false; over = !narrow; idle = 0; if (!still) seen[i] = walk < 1 ? -1 : 0; if (still && cam) cam = null; },
    step(dt, W, H) {
      if (!still) {
        clock += dt; walk = Math.min(1, walk + dt / WALK); for (let i = 0; i < n; i++) if (seen[i] >= 0) seen[i] += dt;
        if (walk >= 1 && seen[cur] < 0) seen[cur] = 0;
        if (auto && seen[cur] > STAY) { if (cur < n - 1) { from = X[cur]; cur++; walk = 0; } else { auto = false; over = true; } }
        if (over && walk >= 1) idle += dt;
      }
      const to = goal(W, H), k = cam && !still ? 1 - Math.exp(-dt * 2.6) : 1; cam = cam ? { x: lerp(cam.x, to.x, k), z: lerp(cam.z, to.z, k) } : to;
    },
    paint(W, H) { if (!cam) this.step(0, W, H); film.paint(W, H); },
  };
}
