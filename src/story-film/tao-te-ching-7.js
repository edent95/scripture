// 《道德经》第 7 章的画面：一直在转的天、一直在那里的地、换了一代又一代的草木房子；走在最后却到了最前的人，把自己放到外面却被护住的人，不绕回自己的心。没有情节，只画经文说的关系。
// 和第 1 到 6、8、11 章同一套说法：看得见的东西 = 蓝白线；圣人（照着道做事的人）是金光，别人是蓝白光。
// 这一章自己的说法：给出去的 = 从自己往外走的金线；私心 = 绕一圈又回到自己的线。天的长久 = 星星绕着一点转出来的弧线，地的长久 = 一层压一层的土。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';

export const BEATS = [
  { at: '天和地一直都在', set: 'world', dur: 8, p: { stand: 1 } },
  { at: '不为自己而活', set: 'world', dur: 8, p: { stand: 1, give: 1 } },
  { at: '所以能长久地活着', set: 'ages', dur: 8, p: { long: 1 } },
  { at: '把自己放在后面', set: 'road', dur: 7, p: { back: 1 } },
  { at: '反而站到了前面', set: 'road', dur: 8, p: { back: 1, lead: 1 } },
  { at: '置之度外', set: 'wall', dur: 7.5, p: { out: 1 } },
  { at: '反而得以保全', set: 'wall', dur: 8, p: { out: 1, safe: 1 } },
  { at: '没有私心', set: 'heart', dur: 7.5, p: { open: 1 } },
  { at: '所以能成就他自己', set: 'heart', dur: 8, p: { open: 1, full: 1 } },
];
// 起始样子：road 一开始他走在最前面；wall 一开始他和大家都在墙里；heart 一开始每根线都绕回自己。演的是这些变了
const START = { world: { stand: 0, give: 0 }, ages: { long: 0 }, road: { back: 0, lead: 0 }, wall: { out: 0, safe: 0 }, heart: { open: 0, full: 0 } };

const SOIL = '206,172,132', BODY = '#4a3b3d', LAND = '#111a33', THATCH = '#5a4a30', LEAF = '150,206,186';

// 绕着一点转的星：[离那一点多远, 角度, 大小, 弧线长一点还是短一点]
const POLE = [214, 34];
const TURN = (() => { const q = seeded(709); return Array.from({ length: 190 }, () => [12 + 640 * q() ** 0.8, q() * TAU, 0.5 + q() * 0.9, 0.6 + q() * 0.7]); })();
// 地上的东西：[哪一种, x, 大小, 现在活到哪了]
const THINGS = [['tree', 44, 1.25, 0.3], ['house', 112, 1.15, 0.42], ['tree', 182, 1.4, 0.62], ['grass', 226, 1, 0.3], ['house', 288, 1.2, 0.84], ['tree', 362, 1.3, 0.16], ['grass', 78, 0.9, 0.5], ['grass', 330, 1, 0.4],
  ['house', -36, 1.1, 0.3], ['tree', -112, 1.35, 0.5], ['grass', -160, 1, 0.3], ['house', -222, 1.15, 0.74], ['tree', -300, 1.3, 0.2], ['house', -378, 1.1, 0.4], ['house', 444, 1.15, 0.34], ['tree', 520, 1.35, 0.55], ['grass', 566, 1, 0.3], ['house', 630, 1.1, 0.8], ['tree', 706, 1.3, 0.25], ['house', 782, 1.1, 0.45]];
// 远一点看时，地面上小小的一代代
const SMALL = (() => { const q = seeded(331), out = []; for (let x = L + 6, n = 0; x < R; x += 21 + q() * 13, n++) out.push([n % 3 === 1 ? 'house' : 'tree', x, 0.36 + q() * 0.16, q()]); return out; })();
const PEBBLES = (() => { const q = seeded(163); return Array.from({ length: 230 }, () => [L + q() * (R - L), q(), 1 + q() * 2.6, q() * 3]); })();
const TUFTS = (() => { const q = seeded(89); return Array.from({ length: 150 }, () => [L + q() * (R - L), q(), 3 + q() * 4]); })();
// 走路的人：[前后, 上下, 抖动的相位]；他从最前 → 最后 → 最前
const WALKERS = (() => { const q = seeded(57), out = []; for (let n = 0; n < 11; n++) out.push([(n - 5) * 17 + (q() - 0.5) * 9, (n % 2 ? 1 : -1) * (6 + q() * 10), q() * 9]); return out; })();
const ROADSIDE = (() => { const q = seeded(211), out = []; for (let x = 0; x < 1240; x += 46 + q() * 50) out.push([x, q() < 0.55 ? 'tree' : 'grass', 0.7 + q() * 0.5]); return out; })();
// 围墙里：房子、人
const YARD = [[-62, -10, 0.6], [-14, -20, 0.66], [40, -14, 0.6], [-40, 20, 0.7]];
const INSIDE = [[-88, 6], [-66, 24], [-34, 2], [-8, 30], [10, 8], [28, 26], [54, 12], [74, -6], [-12, -6], [-92, -10]];
const RAYS = 12;

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, path, ring, seg, sky } = K;
  const haze = (x, y, r, a, c = GOLD) => { if (a <= 0.01 || r <= 0.5) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c === GOLD ? '255,226,158' : c},${cl(0.9 * a)})`); q.addColorStop(0.35, `rgba(${c},${cl(0.42 * a)})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
  const oval = (x, y, r, a, sx, sy, c) => { g.save(); g.translate(x, y); g.scale(sx, sy); haze(0, 0, r, a, c); g.restore(); };
  const plain = (y, a = 0.8) => { g.fillStyle = LAND; g.fillRect(L, y, R - L, 600); seg(L, y, R, y, PALE, a, 1.2); };
  const tuft = (x, y, h, a) => { for (const d of [-0.5, 0, 0.5]) seg(x, y, x + d * h, y - h * (1 - Math.abs(d) * 0.5), PALE, a, 0.7); };
  const tufts = (y0, y1, half, a = 0.4, move = 0) => { for (const [x, v, h] of TUFTS) { const X = L + ((((x - L - move) % (R - L)) + (R - L)) % (R - L)); if (Math.abs(X - 200) < half + 10) tuft(X, lerp(y0, y1, v), h * (0.7 + 0.5 * v), a); } };

  /** 转着的天。len 弧线多长（弧度），gold 天光有多亮 */
  const heaven = (now, len, gold, half) => {
    const q = g.createLinearGradient(0, -100, 0, 220); q.addColorStop(0, '#070c1c'); q.addColorStop(1, '#1c2c50'); g.fillStyle = q; g.fillRect(L, -400, R - L, 1100);
    oval(POLE[0], POLE[1], 330, 0.34 * gold, 1.5, 0.8);
    for (const [r, a, w, k] of TURN) {
      if (r > half + 330) continue;
      const t = a - now * 0.035, c = gold > 0.02 && w > 0.95 ? GOLD : LAMP;
      g.beginPath(); g.arc(POLE[0], POLE[1], r, t, t + len * k); ink(c, 0.22 + 0.3 * w * (len > 0.5 ? 0.8 : 1), 0.5 + w * 0.5);
      const x = POLE[0] + Math.cos(t) * r, y = POLE[1] + Math.sin(t) * r; ell(x, y, w * 1.15, w * 1.15); fill(`rgba(232,240,255,${0.55 + 0.4 * w})`);
    }
    const [x, y] = POLE; ell(x, y, 2.2, 2.2); fill('rgba(255,240,206,1)'); seg(x - 9, y, x + 9, y, LAMP, 0.8, 0.7); seg(x, y - 9, x, y + 9, LAMP, 0.8, 0.7);
  };
  /** 一层压一层的地。deep 看得见多深（0 只有表面） */
  const earth = (y, deep, half) => {
    g.fillStyle = LAND; g.fillRect(L, y, R - L, 600);
    const N = 9, x0 = Math.max(L, 200 - half - 10), x1 = Math.min(R, 200 + half + 10);
    const wave = (x, n) => y + n * (9 + 6.5 * deep) + n * n * 0.5 + (n ? (Math.sin(x * 0.012 + n * 1.7) * 3 + Math.sin(x * 0.031 + n * 0.8) * 1.6) * (0.5 + deep) : 0);
    for (let n = 0; n < N; n++) {
      const pts = []; for (let x = x0; x <= x1 + 8; x += 8) pts.push([x, wave(x, n)]);
      path(pts); g.lineTo(x1 + 8, 700); g.lineTo(x0, 700); g.closePath(); fill(n % 2 ? '#151f3b' : '#10182f');
      path(pts); ink(n ? PALE : LAMP, n ? 0.55 - n * 0.035 : 0.95, n ? 0.8 : 1.5);
      if (n) { path(pts.map(([x, q]) => [x, q + 2.6])); ink(PALE, 0.2, 0.5); }
    }
    for (const [x, v, r, t] of PEBBLES) { if (x < x0 || x > x1) continue; const n = 1 + Math.floor(v * (N - 1)), q = wave(x, n) + 7; ell(x, q, r, r * 0.6, t * 0.3); ink(PALE, 0.34, 0.6); }
  };

  /** 一棵树的一生：t 0 发芽，0.3 长成，0.6 起掉叶，0.9 没了 */
  const tree = (x, y, z, t, now, glow = 0) => {
    const up = ramp(t, 0, 0.3), dry = ramp(t, 0.58, 0.8), k = ramp(t, 0, 0.05) * (1 - ramp(t, 0.9, 1)); if (k <= 0.02) return;
    at(x, y, 0, () => {
      g.scale(z, z); const h = 40 * (0.15 + 0.85 * up), sw = Math.sin(now * 0.8 + x) * 0.8;
      path([[-2.4 * up - 0.4, 0], [-1, -h * 0.6], [sw * 0.5, -h * 0.8], [1, -h * 0.6], [2.4 * up + 0.4, 0]]); fill('#24314f'); ink(LAMP, k * 0.9, 1);
      for (let n = 0; n < 7; n++) {
        const u = 0.42 + n * 0.085, e = n % 2 ? 1 : -1, len = (17 - n * 1.3) * up, by = -h * u, ex = e * len + sw, ey = by - len * lerp(0.75, 0.4, dry); if (n === 6) { seg(0, -h * 0.7, sw, -h * 1.06, LAMP, k * 0.8, 0.9); }
        seg(0, by, ex, ey, LAMP, k * 0.8, 0.9);
        for (let m = 0; m < 3; m++) { const f = ramp(t, 0.54 + ((n * 3 + m) % 7) * 0.022, 0.72 + ((n * 3 + m) % 7) * 0.022), px = lerp(0, ex, 0.55 + m * 0.24), py = lerp(by, ey, 0.55 + m * 0.24) - 2, r = 5 * up * (1 - 0.35 * f); for (let j = 0; j < 4; j++) { const q = n * 5.3 + m * 2.1 + j * 1.7; ell(px + Math.sin(f * 6 + n) * 5 * f + Math.cos(q) * r * 0.75, lerp(py, -1, f * f) + Math.sin(q) * r * lerp(0.75, 0.2, f), r * 0.72, r * 0.36, q % 3); fill(`rgba(${f > 0.05 ? '196,150,96' : LEAF},${k * lerp(glow > 0.02 ? 0.95 : 0.45 + 0.12 * j, 0.5, f)})`); } }
      }
      g.globalAlpha = 1;
    });
  };
  /** 一间茅屋的一生：先立柱，再盖顶，旧了歪下去，塌了，没了 */
  const house = (x, y, z, t) => {
    const up = ramp(t, 0, 0.14), roof = ramp(t, 0.12, 0.26), old = ramp(t, 0.55, 0.78), fall = ramp(t, 0.76, 0.9), k = ramp(t, 0, 0.04) * (1 - ramp(t, 0.93, 1)); if (k <= 0.02) return;
    at(x, y, 0, () => {
      g.scale(z, z); g.globalAlpha = k; const h = 20 * up * (1 - 0.62 * fall), lean = 5 * old + 7 * fall, w = 19, sag = 3 * old + 6 * fall;
      path([[-w, 0], [-w + lean, -h], [w + lean, -h * (1 - 0.35 * fall)], [w, 0]]); g.closePath(); fill(BODY); ink('226,182,140', 0.8, 1.1);
      for (let n = 1; n < 4; n++) seg(-w + lean * n * 0.25, -h * n * 0.25, w + lean * n * 0.25, -h * n * 0.25 * (1 - 0.35 * fall), PALE, 0.28, 0.5);
      if (h > 9) { path([[-5, 0], [-5 + lean * 0.6, -h * 0.66], [5 + lean * 0.6, -h * 0.66], [5, 0]]); g.closePath(); fill(old > 0.3 ? '#070b18' : `rgba(${GOLD},${0.75 * roof})`); ink(LAMP, 0.8, 0.8); }
      if (old > 0.3) path([[9, -1], [11, -h * 0.4], [8.5, -h * 0.7]]), ink(PALE, 0.7 * old, 0.8);
      if (roof > 0.02) {
        const a = [-w - 6 + lean, -h + 2 + fall * 3], b = [w + 6 + lean, -h * (1 - 0.35 * fall) + 2 + fall * 5], T = [lean, -h - 17 * roof * (1 - 0.6 * fall)];
        g.beginPath(); g.moveTo(...a); g.lineTo(T[0] - 5, T[1]); g.quadraticCurveTo(T[0], T[1] + sag, T[0] + 5, T[1] + sag * 0.4); g.lineTo(...b); g.closePath(); fill(THATCH); ink('222,190,120', 0.9, 1.1);
        for (let n = 0; n < 11; n++) { if (old > 0.4 && n % 4 === 2) continue; const u = n / 10; seg(lerp(T[0] - 4, T[0] + 4, u), T[1] + sag * 0.5 + 1, lerp(a[0], b[0], u), lerp(a[1], b[1], u) + (n % 2) * 2, '222,190,120', 0.5, 0.7); }
      }
      g.globalAlpha = 1;
    });
  };
  const grass = (x, y, z, t, now, glow = 0) => { const up = ramp(t, 0, 0.3) * (1 - 0.5 * ramp(t, 0.65, 0.95)), k = 1 - ramp(t, 0.9, 1); for (let n = -3; n <= 3; n++) { const h = (15 - Math.abs(n) * 2) * z * up; g.beginPath(); g.moveTo(x + n * 1.5, y); g.quadraticCurveTo(x + n * 2, y - h * 0.6, x + n * 4.4 + Math.sin(now + n + x) * 0.8, y - h); ink(glow > 0.02 ? LEAF : LAMP, 0.8 * k, 0.9); } };
  const thing = (kind, x, y, z, t, now, glow) => (kind === 'house' ? house(x, y, z, t) : kind === 'tree' ? tree(x, y, z, t, now, glow) : grass(x, y, z, t, now, glow));

  const me = (x, y, r, a, now) => { oval(x, y + r, r * 6, 0.3 * a, 1.5, 0.5); light(x, y, r * (1 + 0.05 * Math.sin(now * 2.2)), GOLD, a); };

  /** 往右走时身后拖着的一小段光，看得出朝哪边走 */
  const trail = (x, y, len, c, a) => { const v = g.createLinearGradient(x - len, 0, x, 0); v.addColorStop(0, `rgba(${c},0)`); v.addColorStop(1, `rgba(${c},${a})`); path([[x, y - 3], [x - len, y], [x, y + 3]]); g.closePath(); g.fillStyle = v; g.fill(); };

  // ── 围墙：斜着看下去的一圈夯土墙，右下方开一个门口 ──
  const WX = 146, WY = 142, WR = 122, WQ = 0.46, WH = 17, GATE = 0.62, GAP = 0.17;
  const wallPt = (t, up = 0, r = WR) => [WX + Math.cos(t) * r, WY + Math.sin(t) * r * WQ - up];
  const wallArc = (a, b) => {
    const top = [], low = [], inn = []; for (let n = 0; n <= 40; n++) { const t = lerp(a, b, n / 40); top.push(wallPt(t, WH)); low.push(wallPt(t)); inn.push(wallPt(t, WH, WR - 7)); }
    const back = Math.sin((a + b) / 2) < 0;
    path([...top, ...low.slice().reverse()]); g.closePath(); fill(back ? '#131d37' : '#1a2645');
    for (const u of [0.3, 0.55, 0.8]) { path(low.map(([x, y]) => [x, y - WH * u])); ink(PALE, 0.32, 0.6); }
    path(low); ink(LAMP, 0.75, 1); path([...top, ...inn.slice().reverse()]); g.closePath(); fill('#2a3859'); ink(LAMP, 0.95, 1.1);
  };

  return {
    // 天在转，地在下面；中间的草木房子长了又枯、盖了又塌。然后天光往下照、地里的金线往上长，都到了万物身上
    world({ now, p, half }) {
      const Y = 204, give = p.give, S = ease(p.stand); heaven(now, lerp(0.05, 0.3, S), 0.55 * give, half);
      hills(Y, L, R, 0.6);
      if (give > 0.01) for (const [kind, x, z] of THINGS) {
        if (kind === 'grass' || Math.abs(x - 200) > half + 60) continue; const w = 25 * z, y1 = lerp(-60, Y, ramp(give, 0, 0.55)); 
{ const v = g.createLinearGradient(0, -90, 0, y1); v.addColorStop(0, `rgba(${GOLD},0)`); v.addColorStop(1, `rgba(255,226,158,${0.085 * give})`); g.fillStyle = v; // 一束光叠六层，边上才是软的
          for (let m = 1; m < 7; m++) { const q = (m / 6) * w * 1.35, X = x + (POLE[0] - x) * 0.12; path([[X - q * 0.55, -100], [X + q * 0.55, -100], [x + q, y1], [x - q, y1]]); g.closePath(); g.fill(); } }
        for (let n = 0; n < 7; n++) { const f = (now * 0.13 + n * 0.382 + x * 0.013) % 1, q = Math.sin(n * 7.3 + x) * w * 0.7; ell(x + q + (POLE[0] - x) * 0.1 * (1 - f), lerp(-20, Y - 14, f), 1.3, 1.3); fill(`rgba(255,240,200,${give * 0.95 * Math.sin(Math.PI * f)})`); }
      }
      earth(Y, 0.25, half);
      for (const [kind, x, z, t] of THINGS) {
        if (Math.abs(x - 200) > half + 50) continue;
        if (give > 0.01 && kind === 'tree') for (let n = -3; n <= 3; n++) {
          const f = ramp(give, 0.3, 0.9), X = (u) => x + n * 2 * (1 - u) + n * 11 * u ** 1.3 + Math.sin(u * 6 + n) * 1.6, D = 62 - Math.abs(n) * 11, pts = [];
          for (let u = 1 - f; u <= 1.001; u += 0.1) pts.push([X(u), Y + u * D]); if (pts.length > 1) { path(pts); ink(GOLD, 0.85 * f, 1.2); }
          const u = 1 - ((now * 0.24 + n * 0.29 + 9) % 1); if (f > 0.9) { ell(X(u), Y + u * D, 1.5, 1.5); fill('rgba(255,244,210,0.95)'); }
        }
        if (give > 0.01) haze(x, Y - 16 * z, 38 * z, 0.45 * ramp(give, 0.4, 1));
        const age = (t + now * 0.05) % 1; // 得到光和土的时候，草木都长得正好
        thing(kind, x, Y, z, kind === 'house' ? age : lerp(age, 0.3 + 0.2 * t, ramp(give, 0.2, 0.8)), now, give);
      }
    },
    // 站远了看：星星转出一圈圈长弧，地一层压一层；中间那条线上，小小的草木房子换了一代又一代
    ages({ now, p, half }) {
      const k = ease(p.long), Y = lerp(190, 164, k); heaven(now, lerp(0.3, 1.5, k), 0.4 + 0.5 * k, half);
      earth(Y, k, half); oval(200, Y, 90, 0.5 * k, 7, 0.5);
      seg(L, Y, R, Y, '255,232,176', 0.9 * k, 1.8);
      for (const [kind, x, z, t] of SMALL) if (Math.abs(x - 200) < half + 20) thing(kind, x, Y, z * lerp(1.7, 1.5, k), (t + now * 0.11) % 1, now, 0);
    },
    // 一群人往右走。他先在最前面，让到路边，等大家过去，走在最后；然后大家往两边让开，他从中间到了最前
    road({ now, p, half }) {
      const Y = 138, C = 192, move = now * 13, b = ease(p.back), l = ease(p.lead); sky(1); hills(Y, L, R, 0.9); plain(Y);
      tufts(Y + 6, Y + 26, half, 0.4, move);
      for (const [x, kind, z] of ROADSIDE) { const X = L + ((((x - move) % 1240) + 1240) % 1240); if (Math.abs(X - 200) < half + 40) thing(kind, X, Y + 16, z * 0.95, 0.42, now, 0); }
      // 土路：土黄色、边上不齐，有两道车辙和石子，不然会看成河
      const edge = (e) => { const pts = []; for (let X = Math.max(L, 200 - half - 12); X <= Math.min(R, 200 + half + 20); X += 8) { const u = X + move; pts.push([X, C + e * 34 + Math.sin(u * 0.05 + e) * 1.8 + Math.sin(u * 0.13) * 1.3]); } return pts; }, up = edge(-1), low = edge(1);
      path([...up, ...low.slice().reverse()]); g.closePath(); fill('#3b3437'); for (const q of [up, low]) { path(q); ink(SOIL, 0.85, 1.2); }
      for (const e of [-0.42, 0.5]) for (const d of [0, 3]) { path(up.map(([X]) => [X, C + e * 34 + d + Math.sin((X + move) * 0.03) * 1.2])); ink(SOIL, 0.32, 0.8); }
      for (let n = 0; n < 62; n++) { const X = L + ((((n * 20 - move) % 1240) + 1240) % 1240); ell(X, C - 28 + ((n * 23) % 57), 1.2 + (n % 3) * 0.6, 0.9 + (n % 3) * 0.3); ink(SOIL, 0.5, 0.6); }
      tufts(C + 42, C + 86, half, 0.45, move);
      // 他：最前 → 沿着路边退到最后 → 从中间走到最前
      const x = lerp(lerp(308, 82, b), 306, ramp(p.lead, 0.4, 1)), y = C + Math.sin(Math.PI * b) * 24, part = ramp(p.lead, 0, 0.35) * 14;
      if (l > 0.02) { const v = g.createLinearGradient(x, 0, x + 130, 0); v.addColorStop(0, `rgba(${GOLD},${0.4 * l})`); v.addColorStop(1, `rgba(${GOLD},0)`); path([[x, C - 4], [x + 130, C - 30], [x + 130, C + 30], [x, C + 4]]); g.closePath(); g.fillStyle = v; g.fill(); }
      const shift = 22 * b - 30 * l;
      for (const [dx, dy, t] of WALKERS) {
        const X = 180 + dx + shift, q = C + dy + Math.sign(dy) * part * (1 - 0.35 * ramp(p.lead, 0.85, 1)) + Math.sin(now * 3 + t) * 1.2;
        if (l > 0.02) seg(X, q, x, y, GOLD, 0.34 * ramp(p.lead, 0.5, 1), 0.8);
        trail(X, q, 26, LAMP, 0.5); light(X, q, 4.4, LAMP, 0.95);
      }
      trail(x, y, 44, GOLD, 0.8); me(x, y + Math.sin(now * 3) * 1, lerp(5.6, 7, l), 1, now);
    },
    // 一圈围墙，里面是房子和人。他从门口走出去，自己在外面；然后大家出来，把他围在中间
    wall({ now, p, half }) {
      const Y = 66; sky(1); hills(Y, L, R, 0.9); plain(Y, 0.6); tufts(Y + 14, 296, half, 0.36);
      for (const [x, y, z] of [[-60, 104, 0.9], [-150, 180, 1.2], [-250, 120, 1], [-350, 200, 1.3], [330, 92, 0.75], [470, 130, 1], [560, 210, 1.3], [660, 120, 1], [760, 190, 1.2]]) tree(x, y, z, 0.42, now);
      const dim = 0.35 * ramp(p.safe, 0, 0.5);
      ell(WX, WY, WR - 4, (WR - 4) * WQ); fill('#1b2747'); oval(WX, WY, WR, 0.3 * (1 - dim), 1, WQ, '196,176,140');
      wallArc(Math.PI, TAU);
      for (const [dx, dy, z] of YARD) house(WX + dx, WY + dy, z, 0.4);
      const gate = wallPt(GATE), T = [284, 214], u = ramp(p.out, 0.1, 1), mid = [lerp(gate[0], T[0], 0.4), lerp(gate[1], T[1], 0.4)];
      const go = (a, to, k) => { const m = 0.45; return k < m ? [lerp(a[0], gate[0], k / m), lerp(a[1], gate[1], k / m)] : [lerp(gate[0], to[0], (k - m) / (1 - m)), lerp(gate[1], to[1], (k - m) / (1 - m))]; };
      const spots = INSIDE.map(([dx, dy], n) => { const t = GATE + Math.PI + (n + 0.5) * (TAU / INSIDE.length), k = ramp(p.safe, ((n * 7) % 10) * 0.055, 0.45 + ((n * 7) % 10) * 0.055); return { q: go([WX + dx, WY + dy], [T[0] + Math.cos(t) * 56, T[1] + Math.sin(t) * 29], k), k }; });
      const him = go([WX + 4, WY + 6], T, u), draw = (o) => light(o.q[0], o.q[1], 4.3, LAMP, 0.95), outside = (q) => q[0] > gate[0] - 2 && q[1] >= gate[1] - 2;
      for (const o of spots) if (!outside(o.q)) draw(o);
      wallArc(0, GATE - GAP); wallArc(GATE + GAP, Math.PI);
      for (const t of [GATE - GAP, GATE + GAP]) { const [x, y] = wallPt(t); g.beginPath(); g.rect(x - 4, y - WH - 6, 8, WH + 7); fill('#2a3859'); ink(LAMP, 1, 1.2); seg(x - 6, y - WH - 6, x + 6, y - WH - 6, LAMP, 1, 1.6); }
      // 围住他的一圈
      const c = ramp(p.safe, 0.6, 1); if (c > 0.01) { oval(T[0], T[1], 62, 0.5 * c, 1.15, 0.6); ell(...T, 56, 29, 0, -Math.PI / 2, -Math.PI / 2 + TAU * c); ink(GOLD, 0.8, 1.3); ell(...T, 63, 33, 0, -Math.PI / 2, -Math.PI / 2 + TAU * c); ink(LAMP, 0.45, 0.8); }
      // 他自己走出来的一行脚印，从屋前到门外
      const way = (k) => go([WX + 4, WY + 6], T, k); for (let k = 0.04, n = 0; k < u - 0.03; k += 0.045, n++) { const [x, y] = way(k), e = n % 2 ? 1.6 : -1.6; ell(x - e * 0.5, y + 3 + e, 1.7, 1); fill(`rgba(${GOLD},${0.75 * (1 - 0.6 * c)})`); }
      me(...him, lerp(5.8, 7.4, c), 1, now);
      for (const o of spots) if (outside(o.q)) draw(o);
    },
    // 从他那里出来的线：先是每一根都绕回自己（私心），然后松开，一根根朝别人去；别人亮了，连成一整圈，他在中间也圆满了
    heart({ now, p, half }) {
      const X = 200, Y = 156, RX = 124, RY = 74, o = ramp(p.open, 0.3, 1), f = ease(p.full); sky(1 - 0.2 * f); hills(58, L, R, 0.8); plain(58, 0.6); tufts(72, 296, half, 0.3);
      oval(X, Y, 128, 0.18 + 0.2 * o + 0.5 * f, 1.15, 0.7);
      // 光往外一圈圈传开，宽屏两边也看得见
      if (o > 0.01) { g.save(); g.beginPath(); g.rect(L, 59, R - L, 600); g.clip(); for (let n = 0; n < 4; n++) { const t = (now * 0.07 + n / 4) % 1, r = RX * (0.2 + t * 4); ell(X, Y, r, r * 0.6); ink(GOLD, 0.34 * o * (1 - t), 1); } g.restore(); }
      for (const [x, y] of [[-20, 120], [-70, 200], [-140, 110], [-190, 176], [-270, 130], [-330, 214], [-390, 120], [414, 114], [462, 196], [540, 124], [590, 206], [670, 130], [730, 190], [790, 118]]) { if (Math.abs(x - 200) > half + 10) continue; light(x, y, 4, LAMP, 0.85); if (o > 0.4) ring(x, y, 9, GOLD, 0.6 * (o - 0.4) / 0.6, 1); }
      for (let n = 0; n < RAYS; n++) {
        const a = (n / RAYS) * TAU + 0.26, tx = X + Math.cos(a) * RX, ty = Y + Math.sin(a) * RY, k = ramp(o, (n % 4) * 0.06, 0.8 + (n % 4) * 0.06);
        const P = (t) => { const r = Math.sin(Math.PI * t) ** 0.8 * 0.56, q = a + (t - 0.5) * 0.95, lx = X + Math.cos(q) * r * RX, ly = Y + Math.sin(q) * r * RY; return [lerp(lx, lerp(X, tx, t), k), lerp(ly, lerp(Y, ty, t), k)]; };
        const pts = []; for (let t = 0; t <= 1.001; t += 0.04) pts.push(P(Math.min(1, t))); path(pts); ink(GOLD, 0.9 - 0.72 * f, 1.4);
        for (let m = 0; m < 2; m++) { const t = (now * 0.2 + m / 2 + n * 0.17) % 1, [x, y] = P(t); ell(x, y, 1.7, 1.7); fill('rgba(255,244,210,0.95)'); }
        light(tx, ty, 4.4, LAMP, 0.95); if (k > 0.8) { const w = (k - 0.8) * 5; ring(tx, ty, 9, GOLD, 0.8 * w, 1.1); haze(tx, ty, 22, 0.4 * w); }
        // 各画一段弧，合成一整圈
        if (f > 0.01) { const w = (TAU / RAYS / 2) * ramp(p.full, 0.1, 0.75); ell(X, Y, RX, RY, 0, a - w, a + w); ink(GOLD, 0.3, 6); ell(X, Y, RX, RY, 0, a - w, a + w); ink('255,232,176', 1, 2); }
      }
      if (f > 0.01) for (let r = 1; r < 6; r++) { const q = 18 * r + 2 * Math.sin(now * 0.9 - r * 0.8); ell(X, Y, q, q * 0.6); ink(GOLD, f * (0.62 - r * 0.07), 1); }
      me(X, Y, lerp(6.4, 12, f), 1, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
