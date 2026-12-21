// 「一图看懂」的一整幕：一条夜里的路，几个重点各是一站。光沿着路走，走到哪一站，那一站就从黑里亮开、演自己的动作（motifs.js）。
// 宽屏：镜头先跟着光一站站推近，走完拉远，全部一起看；手机：一次看一站。画板高 310，地面在 y = 222，路在 y = 280。
import { GOLD, L, LAMP, PALE, R, cl, ease, lerp, makeFilm } from '../story-film/kit.js';
import { props } from '../cover-film/props.js';
import { more } from './more.js';
import { motifs } from './motifs.js';
const GY = 222, ROAD = 281, WALK = 1.1, STAY = 3.3; // 走一段路几秒、在一站停几秒

/** 母题的画笔：大的光只要光晕，不要中间那颗实心的圆 */
function brush(g, kit, extra) {
  const glow = (x, y, r, c, a) => { if (a <= 0.01) return; const q = g.createRadialGradient(x, y, 0, x, y, r * 5); q.addColorStop(0, `rgba(${c},${0.5 * a})`); q.addColorStop(0.35, `rgba(${c},${0.16 * a})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - r * 5, y - r * 5, r * 10, r * 10); };
  const k = { ...kit, ...extra, light: (x, y, r, c, a) => (r >= 14 ? glow : kit.light)(x, y, r, c, a) };
  return { glow, draw: { ...motifs(k), ...more(k) } };
}
export function panelFilm(g, icons, { still = false } = {}) {
  const n = icons.length, step = n === 2 ? 290 : n === 3 ? 262 : 206, X = icons.map((_, i) => (i - (n - 1) / 2) * step);
  const seen = icons.map(() => (still ? 9 : -1)); // 每一站亮了几秒；-1 = 光还没到
  let cur = 0, from = X[0] - step * 0.9, walk = still ? 1 : 0, auto = !still, over = still, cam = null, idle = 0, clock = still ? 6 : 0, narrow = false;
  const lightAt = () => lerp(from, X[cur], ease(walk));
  const roadY = (x) => ROAD + Math.sin(x * 0.021) * 4;
  const film = makeFilm(g, { beats: [{ set: 'road', dur: 9999, p: {} }], start: { road: {} }, sets: (kit) => {
    const extra = props(kit);
    const { glow, draw } = brush(g, kit, extra);
    const { sky, hills, ground, light, ring, ell, fill, ink, path, at } = { ...kit, ...extra };
    return { road: ({ half }) => {
      const now = clock, z = cam.z, x = cam.x, wide = half / z + 130;
      extra.tick(now); sky(1);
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

// 有些画面底下，天会跟着变色：火与灾发红，乐园与雨发绿，天亮发暖
const MOOD = { fire: '120,34,20', quake: '96,40,26', starfall: '84,34,44', skysplit: '96,60,40', hosts: '84,34,30', pillars: '64,40,40', garden: '30,96,70', rain: '26,70,96', cup: '104,72,30', palm: '40,92,60', ark: '10,30,70', sea: '14,44,90', sunrise: '150,96,54', scatter: '78,48,40' };

/**
 * 边读边看：一章是一条长长的夜路，每几节经文一站。stops 是每一站的母题（'fire' 或并排两个 'fire+garden'）。
 * 往下读一站，光就走过去；往回读就走回来；跳着读先暗一下再到。字永远不等画面。
 */
export function roadFilm(g, stops, { still = false } = {}) {
  const STEP = 330, X = (i) => i * STEP, seen = new Map();
  let cur = -1, from = 0, walk = 1, cut = 1, cam = 0, clock = still ? 6 : 0, mood = [0, 0, 0, 0];
  const lightAt = () => lerp(from, X(cur), ease(walk));
  const roadY = (x) => ROAD + Math.sin(x * 0.021) * 4;
  const film = makeFilm(g, { beats: [{ set: 'road', dur: 9999, p: {} }], start: { road: {} }, sets: (kit) => {
    const extra = props(kit), { glow, draw } = brush(g, kit, extra), { sky, hills, ground, light, ring, ell, fill, ink, path, at } = { ...kit, ...extra };
    const show = (stop, t) => { const list = stop.split('+'); list.forEach((name, n) => at(list.length > 1 ? (n ? 92 : -92) : 0, 0, 0, () => { if (list.length > 1) g.scale(0.86, 0.86); draw[name](t - n * 0.7, clock); })); };
    return { road: ({ half }) => {
      extra.tick(clock); sky(1);
      if (mood[3] > 0.01) { const q = g.createLinearGradient(0, -60, 0, GY); q.addColorStop(0, `rgba(${mood.slice(0, 3).map(Math.round)},0)`); q.addColorStop(1, `rgba(${mood.slice(0, 3).map(Math.round)},${0.62 * mood[3]})`); g.fillStyle = q; g.fillRect(L, -100, R - L, 100 + GY); }
      // 远山走得慢，看得出在往前走；山重复着铺，走多远都有
      g.save(); const off = (cam * 0.22) % 700; for (const d of [-1, 0, 1]) { g.save(); g.translate(d * 700 - off, 0); hills(GY, -150, 550, 0.75); g.restore(); } g.restore(); ground(GY);
      g.save(); g.translate(200 - cam, 0); const lx = lightAt(), a = Math.max(X(0) - 200, cam - half - 20), b = Math.min(X(stops.length - 1) + 200, cam + half + 20);
      for (let q = Math.ceil(a / 9) * 9; q < b; q += 9) if (q > lx) { ell(q, roadY(q), 1.5, 1.1); fill(`rgba(${GOLD},0.6)`); }
      { const p = []; for (let q = a; q <= Math.min(lx, b); q += 6) p.push([q, roadY(q)]); if (p.length > 1) { path(p); ink('255,226,158', 0.3, 5); path(p); ink(GOLD, 1, 1.9); } }
      for (let i = Math.max(0, cur - 2); i <= Math.min(stops.length - 1, cur + 2); i++) {
        if (Math.abs(X(i) - cam) > half + 190) continue;
        const t = seen.get(i) ?? -1, on = t < 0 ? 0 : ease(t / 0.9), y = roadY(X(i));
        if (on > 0) { g.save(); if (on < 1) { g.beginPath(); g.arc(X(i), 200, 8 + on * 260, 0, 7); g.clip(); } glow(X(i), 140, 30, GOLD, 0.3 * on); at(X(i), GY, 0, () => show(stops[i], t)); g.restore(); if (on < 1) ring(X(i), 200, 8 + on * 260, GOLD, 1 - on, 2); }
        path([[X(i) - 7, y], [X(i), y - 7], [X(i) + 7, y], [X(i), y + 7]]); g.closePath(); fill(on ? '#e7bf6a' : '#0a1226'); ink(on ? GOLD : PALE, on ? 1 : 0.6, 1.5);
      }
      const dir = Math.sign(X(cur) - from) || 1; light(lx, roadY(lx) - 13, 5.4, GOLD, 1); if (walk < 1) for (let q = 1; q < 6; q++) light(lx - q * 7 * dir, roadY(lx) - 13, 3, LAMP, 0.36 - q * 0.06);
      g.restore();
    } };
  } }, { fit: [100, 345] });
  film.go(0);
  return {
    get index() { return cur; },
    get held() { return walk >= 1 && (seen.get(cur) ?? 0) > 4.5; },
    go(i) {
      if (i === cur) return;
      const near = cur >= 0 && Math.abs(i - cur) === 1 && !still;
      from = near ? lightAt() : X(i) - (still ? 0 : 60); if (!near) { cam = X(i); cut = still || cur < 0 ? 1 : 0; for (const k of seen.keys()) if (Math.abs(k - i) > 1) seen.delete(k); }
      cur = i; walk = still ? 1 : 0; if (still) seen.set(i, 9);
    },
    step(dt) {
      if (cur < 0) return;
      const want = MOOD[stops[cur].split('+')[0]]?.split(',').map(Number), k = still ? 1 : 1 - Math.exp(-dt * 1.8); mood = want ? mood.map((v, n) => lerp(v, n < 3 ? want[n] : 1, mood[3] < 0.05 && n < 3 ? 1 : k)) : [...mood.slice(0, 3), lerp(mood[3], 0, k)];
      if (still) { cam = X(cur); return; }
      clock += dt; cut = Math.min(1, cut + dt / 0.45); walk = Math.min(1, walk + dt / WALK); for (const [q, v] of seen) seen.set(q, v + dt);
      if (walk >= 0.82 && !seen.has(cur)) seen.set(cur, 0); // 快到的时候就开始亮
      cam = lerp(cam, X(cur), 1 - Math.exp(-dt * 3.4));
    },
    paint(W, H) { if (cur < 0) return; film.paint(W, H); if (cut < 1) { g.fillStyle = `rgba(4,14,17,${1 - ease(cut)})`; g.fillRect(0, 0, W, H); } },
  };
}
export const STOP_NAMES = Object.keys({ ...motifs({}), ...more({}) });
