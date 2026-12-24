// 《法句经》第 4 章（花品）十六首偈的画面。说法照前三章：一点光 = 一颗心，未定蓝白，贪 红，清净 金；魔与死神只画成红黑的影；佛陀不画。
// 整品借花说话：挑花、采花、蜜蜂、没有香气的花、花环、逆着风的香、垃圾堆里的莲花。器物用第 2 章的 shelf。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { LAND, LEAF, ORA, PINK, RED, RND, STRAW, curve, mod, part, shelf, spread } from './dhammapada-2.js';

export const BEATS = [
  { at: '谁能看透这片大地', set: 'realms', dur: 6.5, p: {} },
  { at: '谁能把善说的法句挑出来', set: 'pick', dur: 6.5, p: {} },
  { at: '正在修学的人（已经走对了路', set: 'realms', dur: 6.5, p: { through: 1 } },
  { at: '正在修学的人能把善说的法句', set: 'pick', dur: 6.5, p: { take: 1 } },
  { at: '知道这身体像泡沫', set: 'foamy', dur: 7, p: {} },
  { at: '明白它像海市蜃楼', set: 'mirage', dur: 7, p: {} },
  { at: '就能折断魔的花箭', set: 'shot', dur: 7.5, p: {} },
  { at: '一个人只顾着采花', set: 'gather', dur: 7, p: {} },
  { at: '就像大洪水冲走睡着的村庄', set: 'flood', dur: 7, p: {} },
  { at: '对欲乐永远不满足', set: 'more', dur: 7, p: {} },
  { at: '就像蜜蜂采花', set: 'bees', dur: 7.5, p: {} },
  { at: '在村子里行走也应当这样', set: 'alms', dur: 7.5, p: {} },
  { at: '不要看别人的过错', set: 'look', dur: 6, p: {} },
  { at: '只看自己', set: 'look', dur: 6.5, p: { own: 1 } },
  { at: '颜色鲜艳却没有香气', set: 'words', dur: 7, p: {} },
  { at: '颜色鲜艳又有香气', set: 'words', dur: 7, p: { scent: 1 } },
  { at: '可以编出许多花环', set: 'garland', dur: 7.5, p: {} },
  { at: '也应当做许多善事', set: 'deeds', dur: 8, p: {} },
  { at: '花的香气不能逆风飘送', set: 'breeze', dur: 6.5, p: {} },
  { at: '好人的香气能逆风飘送', set: 'breeze', dur: 7, p: { good: 1 } },
  { at: '在这些香当中', set: 'aroma', dur: 7, p: {} },
  { at: '却飘到天神那里', set: 'aroma', dur: 7, p: { up: 1 } },
  { at: '魔找不到他们的去路', set: 'lost', dur: 7.5, p: {} },
  { at: '也会长出一朵莲花', set: 'heap', dur: 7.5, p: {} },
  { at: '在像垃圾一样', set: 'heap', dur: 7.5, p: { shine: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { realms: { through: 0 }, pick: { take: 0 }, look: { own: 0 }, words: { scent: 0 }, breeze: { good: 0 }, aroma: { up: 0 }, heap: { shine: 0 } });

const COLS = [PINK, ORA, '206,222,255', '196,160,232'];
const FIELD = spread(67, 46, L, R, 206, 268, 26, (x, y) => Math.abs(x - 236) < 30 && y > 196);
const DEAD = spread(71, 26, L, R, 216, 268, 34);
const BLIND = spread(73, 34, L, R, 196, 262, 34, (x) => Math.abs(x - 200) < 62);
const HEAP = Array.from({ length: 70 }, (_, n) => { const [q, w, e, t] = RND[n + 150], x = 200 + (q - 0.5) * 190; return [x, 236 - w * 44 * (1 - Math.abs(x - 200) / 100), e, t * TAU, n % 5]; }).sort((a, b) => a[1] - b[1]);

const sets = (K) => {
  const { g, at, dawn, ell, fill, hills, ink, light, moon, path, ring, seg, sky, water } = K;
  const S = shelf(K), { arrow, bee, bowl, calm, cloud, dim, flame, flower, glow, ground, gust, hall, hut, lamp, lotus, mara, mind, night, pad, pond, pot, prints, rope, shape, smoke, stem, talk, tree, tuft, tufts, woods } = S;
  /** 竹篮，底边中点 (x, y) */
  const basket = (x, y, w, full, seed = 0) => at(x, y, 0, () => { const h = w * 0.52; for (let n = 0; n < Math.round(full * 11); n++) { const r = Math.floor(n / 5); flower((n % 5 - 2 + (r % 2) * 0.5) * w * 0.17, -h - r * w * 0.13, w * 0.13, COLS[(n + seed) % 4], 5, n); } path([[-w * 0.5, -h], [w * 0.5, -h], [w * 0.36, 0], [-w * 0.36, 0]]); g.closePath(); fill('#4b3a22'); ink(STRAW, 1, 1.4); for (let r = 1; r < 4; r++) seg(-w * (0.5 - r * 0.035), -h + (r * h) / 4, w * (0.5 - r * 0.035), -h + (r * h) / 4, STRAW, 0.7, 1); for (let n = -3; n <= 3; n++) seg(n * w * 0.14, -h, n * w * 0.105, 0, STRAW, 0.6, 1); });
  /** 香气：从 (x, y) 飘出去的几缕，朝 (dx, dy)，长 len */
  const scent = (x, y, dx, dy, len, now, a = 1, c = GOLD, m = 3) => { if (a <= 0.01) return; for (let n = 0; n < m; n++) { const pts = [], o = (n - (m - 1) / 2) * 7; for (let q = 0; q <= 1.001; q += 0.05) { const w = Math.sin(q * 9 - now * 2.2 + n * 1.7) * (2 + q * 6) + o * (0.5 + q); pts.push([x + dx * len * q - dy * w, y + dy * len * q + dx * w]); } for (let k = 1; k < pts.length; k++) seg(...pts[k - 1], ...pts[k], c, a * (1 - k / pts.length) * 0.95 + 0.05, 1.5); } };
  /** 一行念出来的话：长短不一的短线 */
  const verse = (x, y, w, c, a) => { for (let q = -w, n = 0; q < w; n++) { const d = 5 + RND[n + 33][0] * 12; seg(x + q, y, x + Math.min(w, q + d), y, c, a, 1.7); q += d + 5; } };
  const noose = (x, y, r, a = 1) => { ell(x, y, r, r * 0.42); ink('120,40,44', a, 5); ell(x, y, r, r * 0.42); ink('30,8,14', a, 2); ell(x + r, y, 3.4, 4.4); fill(`rgba(120,40,44,${a})`); };

  return {
    // 三层：天上、地上、死后的世界。先是黑着看不透，后来一层一层亮起来
    realms({ s, now, p }) {
      sky(1); const t = p.through, sh = t > 0.01 ? 1 : ramp(s, 1.6, 5.8); // 起初只看得见地上，天上和地底是慢慢现出来的
      g.fillStyle = LAND; g.fillRect(L, 160, R - L, 40); g.fillStyle = '#0a0d1c'; g.fillRect(L, 190, R - L, 400); hills(160, L, R, 0.7); seg(L, 160, R, 160, PALE, 0.9, 1.3);
      { const pts = []; for (let x = L; x <= R; x += 14) pts.push([x, 186 + Math.sin(x * 0.06) * 4 + (RND[mod(x, 390) | 0][0] - 0.5) * 7]); path(pts); g.lineTo(R, 160); g.lineTo(L, 160); g.closePath(); fill('#1b2645'); path(pts); ink(PALE, 0.7, 1.1); }
      glow(200, 60, 420, 74, GOLD, 0.45 * ramp(t, 0.5, 1)); glow(200, 164, 420, 46, GOLD, 0.45 * ramp(t, 0, 0.4)); glow(200, 244, 420, 60, GOLD, 0.35 * ramp(t, 0.25, 0.75));
      dim(0.06 + 0.94 * sh, () => { for (const [x, w] of [[-330, 150], [-180, 130], [-40, 150], [90, 140], [200, 170], [318, 140], [450, 150], [600, 140], [750, 150]]) cloud(x + Math.sin(now * 0.2 + x) * 3, 74, w, 0.9); hall(200, 66, 74, 26, 1, { lit: 0.3 + 0.7 * t, now }); for (const x of [-230, -120, -20, 60, 116, 284, 340, 420, 520, 640]) light(x, 58 - (x % 3) * 3, 5, '240,244,255', 0.55 + 0.45 * t); });
      for (const [x, k] of [[60, 0.55], [330, 0.6], [-80, 0.6], [470, 0.55], [-230, 0.6], [640, 0.6]]) hut(x, 162, k, now, 0.7); for (const [x, k] of [[112, 0.42], [286, 0.4], [-150, 0.45], [560, 0.45]]) tree(x, 162, k, now);
      // 死后的世界：地底下一条黑河，熄了的光一圈一圈站着
      for (let n = 0; n < 5; n++) { const pts = []; for (let x = L; x <= R; x += 10) pts.push([x, 256 + n * 7 + Math.sin(x * 0.03 + now * 0.7 + n) * 3]); path(pts); ink('120,130,170', 0.5 - n * 0.08, 1); } for (let n = 0; n < 24; n++) { const x = L + 24 + n * 52 + RND[n][0] * 18, y = 222 + RND[n][1] * 22; ring(x, y, 5.4, lerp(0, 1, t) > 0.5 ? GOLD : '150,158,190', (0.55 + 0.4 * t) * sh, 1.4); if (sh > 0.3) smoke(x, y - 5, 16, now + n, sh * 0.5 * (1 - t)); }
      const x = t > 0.01 ? lerp(232, 200, t) : lerp(70, 232, ramp(s, 0.2, 5.4)); mind(x, 148, 9, now, { gold: t }); if (t < 0.5) for (const [a, o] of [[-Math.PI / 2, 0], [Math.PI / 2, 14]]) for (let n = 0; n < 3; n++) { g.beginPath(); g.arc(x, 148 + o, 17 + n * 8, a - 0.5, a + 0.5); ink(LAMP, (0.7 - n * 0.2) * (1 - t * 2), 1.2); } else { seg(x, 134, x, 84, GOLD, (t - 0.5) * 1.6, 1.8); seg(x, 166, x, 246, GOLD, (t - 0.5) * 1.6, 1.8); }
    },
    // 一片花地，要挑的是那一朵；挑出来以后，花里亮出一行一行的话
    pick({ s, now, p }) {
      night(196, { clear: 0.95 }); woods(198, L, R, 0.32, now); const t = p.take, F = [236, 168], X = lerp(F[0], 200, t), Y = lerp(F[1], 118, t); FIELD.forEach(([x, y, r, q], n) => { const h = 22 + (y - 200) * 0.3; stem(x, y, h, 8 + (y - 200) * 0.06, COLS[n % 4], now, q * 9, 5 + (n % 3)); });
      glow(X, Y, 50 + 80 * t, 50 + 60 * t, GOLD, 0.35 + 0.35 * t); g.beginPath(); g.moveTo(236, 256); g.quadraticCurveTo(230, 216, X, Y + 6); if (t < 0.25) { ink(LEAF, 0.95, 1.8); ell(243, 214, 9, 3.4, -0.5); fill('#2c5a54'); ink(LEAF, 0.9, 0.9); } else { seg(X, Y + 8, X + 3, Y + 58, LEAF, 1, 1.9); ell(X + 10, Y + 36, 9, 3.4, -0.5); fill('#2c5a54'); ink(LEAF, 0.9, 0.9); } flower(X, Y, lerp(15, 27, t), '255,226,158', 8, now * 0.05);
      for (const [n, dx, dy, w] of [[0, -92, -26, 38], [1, 92, -26, 38], [2, -98, -8, 44], [3, 98, -8, 44], [4, -88, 10, 34], [5, 88, 10, 34]]) verse(200 + dx, Y + dy, w, GOLD, ramp(t, 0.55 + n * 0.05, 0.75 + n * 0.05));
      const q = s * 0.62, a = t > 0.01 ? 0 : 1, x = lerp(200, 200 + Math.sin(q * 2.1) * 130, a), y = lerp(214, 176 + Math.cos(q * 3.3) * 16, a); if (a) { const pts = []; for (let k = 0; k <= 1; k += 0.05) { const u = q - 0.9 * (1 - k); pts.push([200 + Math.sin(u * 2.1) * 130, 176 + Math.cos(u * 3.3) * 16]); } path(pts); g.save(); g.setLineDash([3, 5]); ink(LAMP, 0.6, 1.2); g.restore(); } mind(lerp(x, 206, t), lerp(y, 190, t), 9, now, { gold: t });
    },
    // 河里一团泡沫，光在里面，泡一个一个破
    foamy({ s, now }) {
      sky(0.9); moon(328, 48, 0.9); hills(160, L, R, 0.7); pond(162, now, '#14284c', 0.7); for (const [x, y, w] of [[40, 246, 46], [364, 236, 40], [-80, 220, 40], [500, 250, 56], [-250, 246, 60], [660, 226, 46]]) { shape([[x - w, y + 14], [x - w * 0.8, y - w * 0.4, x - w * 0.1, y - w * 0.42], [x + w * 0.7, y - w * 0.36, x + w, y + 14]]); g.closePath(); fill('#33426b'); ink(LAMP, 0.95, 1.4); }
      for (let n = 0; n < 6; n++) { const pts = []; for (let x = L; x <= R; x += 10) pts.push([x, 184 + n * 14 + Math.sin(x * 0.024 - now * 1.6 + n * 1.3) * 4]); path(pts); ink(LAMP, 0.32, 1); }
      const X = 200 + Math.sin(now * 0.5) * 6, k = ramp(s, 1.4, 6.6); glow(X, 192, 110, 70, LAMP, 0.35); mind(X, 196, 9, now);
      for (let n = 0; n < 40; n++) { const [q, w, e] = RND[n + 40], a = q * TAU, d = Math.sqrt(w), x = X + Math.cos(a) * d * 84, y = 196 + Math.sin(a) * d * 30 - (1 - d) * 24, r = 7 + e * 10, pop = ramp(k * 1.12, n / 40, n / 40 + 0.03); if (pop < 1) { ell(x, y, r, r * 0.92); fill('rgba(190,212,250,0.12)'); ink('226,236,255', 0.9, 1.2); g.beginPath(); g.arc(x - r * 0.2, y - r * 0.2, r * 0.6, 3.3, 4.6); ink('255,255,255', 0.8, 1); } else if (k * 1.12 < n / 40 + 0.14) for (let m = 0; m < 6; m++) { const t = (m / 6) * TAU; seg(x + Math.cos(t) * r, y + Math.sin(t) * r, x + Math.cos(t) * (r + 6), y + Math.sin(t) * (r + 6), LAMP, 0.9, 1.1); } }
    },
    // 大热天的荒地，远处像有水、水里还有树影；走近了，只是干裂的地
    mirage({ s, now }) {
      sky(0.1); dawn(0.8); S.orb(320, 50, 15); hills(168, L, R, 0.8); g.fillStyle = '#4a3a38'; g.fillRect(L, 168, R - L, 500); seg(L, 168, R, 168, STRAW, 0.8, 1.2); const k = ramp(s, 0.4, 6), v = 1 - ramp(s, 2.6, 5.8), x = lerp(48, 212, k);
      for (let n = 0; n < 40; n++) { const [q, w, e] = RND[n + 10], cx = L + q * (R - L), y = 186 + w * 80, r = 8 + e * 12; path([[cx, y], [cx + r, y + 4], [cx + r * 1.7, y + 1]]); ink('24,18,24', 0.8, 1.5); path([[cx + r, y + 4], [cx + r * 0.8, y + 11]]); ink('24,18,24', 0.8, 1.3); }
      dim(v, () => { const q = g.createLinearGradient(0, 168, 0, 212); q.addColorStop(0, 'rgba(120,170,226,0.95)'); q.addColorStop(1, 'rgba(120,170,226,0)'); g.fillStyle = q; g.beginPath(); g.ellipse(290, 172, 190, 34, 0, 0, Math.PI); g.fill(); for (const [a, c] of [[250, 0.5], [304, 0.62], [356, 0.5]]) { const w = Math.sin(now * 3 + a) * 2; tree(a + w, 170, c, now); at(a - w, 170, 0, () => { g.scale(1, -0.55); dim(0.55, () => tree(0, 0, c, now)); }); } for (let n = 0; n < 9; n++) { const y = 176 + n * 3.6, w = 130 - n * 9; seg(290 - w + Math.sin(now * 3 + n) * 9, y, 290 + w + Math.sin(now * 3 + n * 2) * 9, y, '226,240,255', 0.55, 1.1); } });
      for (let n = 0; n < 7; n++) { const pts = []; for (let q = 0; q <= 1; q += 0.1) pts.push([232 + n * 24 + Math.sin(q * 8 - now * 3 + n) * 3, 172 - q * 36]); path(pts); ink('255,226,180', 0.32 * v + 0.08, 1.1); }
      prints(Array.from({ length: 12 }, (_, n) => [x - 18 - n * 17, 240]), '24,18,24', 0.85, 0.8); mind(x, 222, 9.5, now, { gold: k * 0.7 });
    },
    // 魔用花做箭头的箭射过来，到跟前就断；他转过山脊，死神再也看不见
    shot({ s, now }) {
      sky(0.9); hills(190, L, R, 0.7); ground(192); const cut = ramp(s, 0.8, 3.2), go = ramp(s, 3.4, 7); glow(20, 170, 240, 110, GOLD, 0.2 + 0.35 * go); mara(356, 152, 46, now, 1); mara(480, 140, 56, now + 5, 0.9); mara(620, 150, 56, now + 9, 0.9);
      const x = lerp(186, 40, go), y = 206 - Math.sin(Math.PI * go) * 16; prints(Array.from({ length: 8 }, (_, n) => [x + 18 + n * 18, 226]).filter(([a]) => a < 196), GOLD, 0.75, 0.8); glow(x, y, 80, 60, GOLD, 0.5); mind(x, y, 9.5, now, { gold: 1 });
      const petal = (a, b, r, rot) => flower(a, b, r, PINK, 5, rot);
      for (let n = 0; n < 5; n++) { const f = cl((s - 0.2 - n * 0.6) / 0.9), py = 184 + n * 9; if (f <= 0) continue; if (f < 1) { const ax = lerp(330, 222, f), ay = lerp(150, py, f); arrow(ax, ay, Math.PI - 0.25, 46, PINK, 1); petal(ax, ay, 10, n); } else { const d = ramp(s - 1.1 - n * 0.6, 0, 0.7), gy = 234 + (n % 3) * 9; at(lerp(222, 232 + n * 22, d), lerp(py, gy, d * d), Math.PI - 0.25 - d * 0.5, () => { seg(0, 0, -20, 0, PINK, 1, 2); petal(0, 0, 9, n); }); at(lerp(246, 262 + n * 22, d), lerp(py - 6, gy + 5, d * d), Math.PI + d * 0.7, () => { seg(0, 0, -20, 0, PINK, 1, 2); for (const e of [-1, 1]) seg(-20, 0, -26, e * 5, LAMP, 0.9, 1.1); }); } }
      // 山脊挡在中间
      { const m = ramp(s, 3.8, 6.2), pts = [[62, 262], [78, 222], [96, 182], [112, 158], [126, 132], [148, 122], [166, 140], [182, 166], [204, 196], [222, 226], [236, 262]]; dim(m, () => { path(pts); g.closePath(); fill('#22304f'); ink(LAMP, 1, 1.5); for (let n = 0; n < 16; n++) { const [q, w] = RND[n], yy = 150 + w * 100, xx = 146 + (q - 0.5) * (yy - 110) * 0.55; seg(xx, yy, xx + 9, yy + 7, PALE, 0.4, 0.9); } }); void cut; }
      if (go > 0.7) for (let n = 0; n < 3; n++) { const q = mod(now * 0.4 + n / 3, 1), a = Math.PI + Math.sin(now * 0.9) * 0.5; g.beginPath(); g.arc(330, 150, 30 + q * 90, a - 0.3, a + 0.3); ink(RED, 0.8 * (1 - q) * (go - 0.7) * 3, 1.4); }
    },
    // 只顾着采花：花藤顺着缠上来，把他缠住了
    gather({ s, now }) {
      night(192, { clear: 0.8 }); const k = ramp(s, 1.6, 6.4), x = lerp(118, 208, ramp(s, 0, 2.6)), y = 196; FIELD.forEach(([a, b, , q], n) => { if (Math.abs(a - 220) < 40 && b > 236) return; stem(a, b, 26 + (b - 200) * 0.3, 9, COLS[n % 4], now, q * 9, 6); });
      basket(x + 44, 246, 58, ramp(s, 0.2, 5), 0); glow(x, y, 80, 60, RED, 0.2 + 0.35 * k); mind(x, y, 10, now, { red: 0.25 + 0.5 * k });
      for (let n = 0; n < 6; n++) { const e = n % 2 ? 1 : -1, x0 = 208 + e * (60 + n * 15), q = cl(k * 1.5 - n * 0.09), pts = []; for (let u = 0; u <= 1.001; u += 0.03) { const f = ease(cl(u * 1.6)), w = cl((u - 0.5) * 2) * 4.6 * e + n; pts.push([lerp(x0, x + Math.cos(w) * (18 + n * 2.4), f), lerp(262, y + 2 + Math.sin(w) * (11 + n * 2), f) - Math.sin(Math.PI * cl(u * 1.6)) * 20]); } const c = part(pts, q); if (q > 0.02) { path(c); ink('90,150,120', 1, 3); path(c); ink(LEAF, 0.8, 1); for (let m = 4; m < c.length; m += 6) { ell(c[m][0], c[m][1] - 3, 5, 2.2, m); fill('#2c5a54'); ink(LEAF, 0.9, 0.7); } flower(...c.at(-1), 6, PINK, 5, n); } }
    },
    // 夜里一村人睡着，大水从左边整片压过来
    flood({ s, now }) {
      sky(0.7); moon(334, 46, 0.8); hills(196, L, R, 0.7); ground(198); const fx = lerp(-90, 262, ramp(s, 0.4, 6.4));
      for (const [n, x] of [-330, -240, -150, -60, 40, 116, 190, 262, 336, 420, 510, 610, 710].entries()) { const y = 214 + (n % 3) * 14, hit = ramp(fx, x - 6, x + 90); if (hit > 0.98) continue; at(x + hit * 46, y - hit * 34 + Math.sin(now * 2 + n) * 4 * hit, hit * 0.75, () => hut(0, 0, 0.92, now, 0.28 * (1 - hit))); if (hit < 0.05) for (let m = 0; m < 2; m++) { const q = mod(now * 0.3 + m / 2 + n * 0.2, 1); ring(x + 20 + q * 10, y - 46 - q * 18, 1.5 + q * 2.6, PALE, 0.7 * Math.sin(Math.PI * q), 1); } }
      const top = (x) => { const d = fx - x; return d < 0 ? 262 - 124 * Math.exp(d / 30) : 150 + Math.sin(x * 0.03 + now * 2) * 7 + 16 * Math.exp(-d / 60) * -1 + 20 * (1 - Math.exp(-d / 220)); }, pts = []; for (let x = L; x <= Math.min(R, fx + 124); x += 6) pts.push([x, top(x)]); path(pts); g.lineTo(fx + 124, 700); g.lineTo(L, 700); g.closePath(); fill('rgba(26,52,98,0.93)'); path(pts); ink('226,240,255', 1, 2); for (let n = 1; n < 8; n++) { path(pts.map(([x, y]) => [x, y + n * 13 + Math.sin(x * 0.04 + now * 2.4 + n) * 3])); ink(LAMP, 0.5 - n * 0.045, 1); }
      for (let n = 0; n < 24; n++) { const [q, w] = RND[n], t = mod(now * 0.8 + q, 1); ell(fx - 6 + w * 34 + t * 16, 158 - Math.sin(Math.PI * t) * 28 + t * 46, 2.6, 2.6); fill(`rgba(232,242,255,${0.9 * (1 - t)})`); } for (let n = 0; n < 4; n++) { g.beginPath(); g.arc(fx - n * 15, 150 + n * 3, 13 - n * 2, Math.PI * 1.02, Math.PI * 1.95); ink('232,242,255', 0.9 - n * 0.18, 1.6); }
      for (let n = 0; n < 6; n++) { const x = fx - 60 - n * 62, y = top(x) + 12 + Math.sin(now * 2 + n) * 4; if (x < L) continue; at(x, y, Math.sin(now + n) * 0.3, () => { if (n % 2) { seg(-22, 0, 22, 0, '150,112,84', 1, 5); seg(-22, 0, 22, 0, ORA, 0.6, 0.8); } else { shape([[-26, 8], [-14, -14, 0, -15], [14, -14, 26, 8]]); g.closePath(); fill('#1f2c4d'); ink(PALE, 0.95, 1.2); } }); }
    },
    // 花堆成了山还在往上摘；死神的绳圈从上面落下来
    more({ s, now }) {
      night(216, { clear: 0.7 }); const k = ramp(s, 0, 4.6), n0 = Math.round(18 + k * 74), H = [...Array(92).keys()].map((n) => { const r = [0, 14, 27, 39, 50, 60, 69, 76, 82, 87, 90, 92].findIndex((q) => n < q) - 1, a = [0, 14, 27, 39, 50, 60, 69, 76, 82, 87, 90, 92], m = a[r + 1] - a[r]; return [200 + (n - a[r] - (m - 1) / 2) * 13.6 + (RND[n][0] - 0.5) * 5, 246 - r * 11 + (RND[n][1] - 0.5) * 4]; });
      H.slice(0, n0).forEach(([x, y], n) => flower(x, y, 9.5, COLS[(n * 7) % 4], 6, n)); const top = H[n0 - 1][1] - 18, x = 200 + Math.sin(now * 1.6) * (1 - ramp(s, 4.6, 6.6)) * 14; glow(x, top, 80, 60, RED, 0.5); mind(x, top, 10, now, { red: 0.8 }); for (const e of [-1, 1]) { const q = mod(now * 0.6 + (e > 0 ? 0.5 : 0), 1); flower(x + e * lerp(110, 16, q), lerp(216, top, q) - Math.sin(Math.PI * q) * 20, 7, COLS[e + 1], 5, now * 2); }
      mara(318, 38, 50, now); mara(420, 60, 56, now + 4, 0.9); mara(80, 24, 44, now + 8, 0.7); const f = ramp(s, 3.6, 6.8), ny = lerp(20, top + 3, f), nr = lerp(40, 23, ramp(f, 0.7, 1)); path(curve(318, 40, 290, lerp(10, 60, f), x + nr, ny)); ink('120,40,44', 1, 5); path(curve(318, 40, 290, lerp(10, 60, f), x + nr, ny)); ink('30,8,14', 1, 2); noose(x, ny, nr);
    },
    // 蜜蜂停一下，带走一点蜜；花还是原来的样子
    bees({ s, now }) {
      sky(1); moon(60, 48, 0.8); hills(222, L, R, 0.7); ground(224); for (const [a, h, r, n] of [[60, 74, 18, 1], [110, 50, 13, 0], [318, 60, 15, 3], [366, 84, 18, 0], [-30, 70, 17, 3], [-120, 60, 15, 1], [450, 66, 16, 1], [560, 74, 18, 0], [680, 60, 15, 3], [-240, 70, 17, 0], [-340, 60, 14, 1]]) stem(a, 252, h, r, COLS[n], now, a, 7);
      const w = Math.sin(now * 0.9) * 3; g.beginPath(); g.moveTo(204, 262); g.quadraticCurveTo(196, 216, 200 + w, 168); ink(LEAF, 1, 3); for (const e of [-1, 1]) { ell(201 + e * 17, 224, 18, 6, -e * 0.5); fill('#2c5a54'); ink(LEAF, 0.95, 1.1); } flower(200 + w, 152, 48, PINK, 8, 0.2);
      const a = ramp(s, 0, 2.2), b = ramp(s, 3.6, 7), sip = s > 2.2 && s < 3.6, bx = b > 0 ? lerp(200, 316, b) : lerp(60, 200, a), by = b > 0 ? lerp(136, 84, b) - Math.sin(Math.PI * b) * 18 : lerp(66, 136, a) + Math.sin(a * 9) * 9; const tr = b > 0 ? Array.from({ length: 15 }, (_, n) => { const q = (n / 14) * b; return [lerp(200, 316, q), lerp(136, 84, q) - Math.sin(Math.PI * q) * 18]; }) : Array.from({ length: 15 }, (_, n) => { const q = (n / 14) * a; return [lerp(60, 200, q), lerp(66, 136, q) + Math.sin(q * 9) * 9]; }); path(tr); g.save(); g.setLineDash([2, 6]); ink(STRAW, 0.8, 1.4); g.restore();
      const hv = Math.sin(now * 5) * 2; if (sip) glow(200, 150, 40, 40, GOLD, 0.7); bee(bx, by + hv, 2, now); if (s > 3) light(bx - 6, by + 15 + hv, 4.6, GOLD, 1); scent(200, 104, 0, -1, 60, now, 0.7, PINK);
    },
    // 修行人托着钵一家一家走，每家放一点饭；走过以后村子还是原样
    alms({ s, now }) {
      night(188, { clear: 1 }); moon(48, 46, 0.8); const X = [36, 126, 216, 306], k = ramp(s, 0.3, 7), x = lerp(-6, 342, k); for (const a of [-54, -150, -250, -350, 400, 500, 600, 700]) hut(a, 196, 1, now, 0.8); for (const a of X) { hut(a, 196, 1.12, now, 0.9); stem(a + 34, 202, 26, 7, PINK, now, a, 6); } tree(262, 190, 0.5, now);
      g.fillStyle = 'rgba(74,66,56,0.5)'; g.fillRect(L, 226, R - L, 30); seg(L, 226, R, 226, STRAW, 0.6, 1); seg(L, 256, R, 256, STRAW, 0.6, 1); let got = 0;
      for (const a of X) { const q = ramp(x, a - 12, a + 26); got += ramp(x, a + 10, a + 26) / 4; light(a + 8, 208, 6, LAMP, 0.95); if (q > 0.02 && q < 0.98) { const u = ease(q); ell(lerp(a + 10, x + 20, u), lerp(204, 226, u) - Math.sin(Math.PI * u) * 12, 4, 3.4); fill('#f0e2b6'); } }
      prints(Array.from({ length: 14 }, (_, n) => [x - 14 - n * 16, 247]), GOLD, 0.75, 0.75); glow(x, 220, 70, 50, GOLD, 0.5); mind(x, 218, 9.5, now, { gold: 1 }); for (let n = 0; n < 7; n++) if (n / 7 < got) { ell(x + 14 + (n % 4) * 4.4, 228 - Math.floor(n / 4) * 4, 3.4, 2.8); fill('#f0e2b6'); } bowl(x + 21, 240, 25);
    },
    // 眼睛先盯着别人打翻的、没做完的；再转回来，看自己的脚印和自己没做完的活
    look({ s, now, p }) {
      night(196, { clear: 0.9 }); woods(198, L, R, 0.32, now); const o = p.own, x = 176;
      // 右边是别人：罐子打翻了，墙砌了一半
      dim(1 - o * 0.55, () => { light(300, 216, 7, LAMP, 0.95); const f = o > 0.01 ? 1 : ramp(s, 1.6, 2.6), wt = o > 0.01 ? 1 : ramp(s, 2.4, 5.4); at(lerp(330, 322, f), lerp(256, 250, f), 1.5 * f, () => pot(0, 0, 38)); ell(352, 254, 26 * wt, 5 * wt); fill('rgba(90,130,190,0.75)'); ink(LAMP, 0.8 * wt, 1); light(372, 178, 6, LAMP, 0.9); for (let r = 0; r < 3; r++) for (let n = 0; n < 4 - r * 1.4; n++) { g.beginPath(); g.rect(326 + n * 17 + (r % 2) * 7, 203 - r * 9, 16, 8); fill('#4a3a3a'); ink(ORA, 0.9, 1); } });
      // 左边是自己：走过的脚印，地里种了一半的苗
      dim(0.35 + 0.65 * o, () => { prints(Array.from({ length: 9 }, (_, n) => [x - 20 - n * 17, 246]), GOLD, 0.95, 1); for (let n = 0; n < 9; n++) { const a = 18 + (n % 5) * 27, b = 208 + Math.floor(n / 5) * 15; ell(a, b, 8, 3); fill('#3a2c26'); ink(STRAW, 0.7, 0.9); if (n < 5) tuft(a, b, 1); } });
      const e = lerp(1, -1, ease(o)), c = o > 0.5 ? GOLD : RED; for (let n = 0; n < 5; n++) { const q = mod(now * 0.45 + n / 5, 1); g.beginPath(); const a0 = lerp(0, Math.PI, ease(o)); g.arc(x, 214, 16 + q * 92, a0 - 0.32, a0 + 0.32); ink(c, 0.85 * (1 - q), 1.7); } void e; glow(x, 214, 70, 60, c, 0.4); mind(x, 214, 10, now, { gold: o, red: 0.35 * (1 - o) });
    },
    // 说出来的话开成一朵花。没有香气，蜂飞走，树上空空；有了香气，蜂来了，树上结果
    words({ s, now, p }) {
      night(214, { clear: 0.9 }); const c = p.scent, t = c > 0.01 ? 1 : ramp(s, 0.2, 2.4); mind(56, 200, 10, now, { gold: c }); if (c > 0.05) glow(56, 200, 80, 60, GOLD, 0.4 * c); talk(56, 200, -0.25, now, c > 0.5 ? GOLD : LAMP, 1, 46);
      const w = Math.sin(now * 0.8) * 3; g.beginPath(); g.moveTo(186, 250); g.quadraticCurveTo(178, 200, 184 + w, lerp(240, 146, t)); ink(LEAF, 1, 2.8); for (const e of [-1, 1]) { ell(184 + e * 15, 218, 16 * t, 5.4 * t, -e * 0.5); fill('#2c5a54'); ink(LEAF, 0.95, 1.1); } flower(184 + w, lerp(236, 134, t), 6 + 34 * t, PINK, 9, 0.1); flower(184 + w, lerp(236, 134, t), 3 + 18 * t, ORA, 7, 0.4);
      if (c > 0.02) { scent(170, 92, -0.3, -0.95, 74, now, c); scent(214, 100, 0.55, -0.83, 80, now + 1, c); glow(184, 130, 110, 90, GOLD, 0.35 * c); }
      for (let n = 0; n < 3; n++) { const f = now * 0.9 + n * 2.1, ax = 184 + Math.cos(f) * (60 + n * 7), ay = 128 + Math.sin(f * 1.3) * 26, out = c > 0.01 ? 0 : ramp(s, 3 + n * 0.4, 5.4 + n * 0.4), bx = lerp(ax, 250 + n * 46, out), by = lerp(ay, 40 + n * 14, out); if (c > 0.01 || s > 1.4) dim(c > 0.01 ? 1 : ramp(s, 1.4, 2.2), () => bee(lerp(bx, ax, c), lerp(by, ay, c), 1.15, now, out > 0.05 || Math.sin(f) < 0 ? 1 : -1)); }
      // 右边那棵树：结果没有
      tree(322, 226, 0.98, now, { bare: 1 }); if (c > 0.02) { dim(c, () => tree(322, 226, 0.98, now)); for (const [n, x, y] of [[0, 284, 160], [1, 306, 148], [2, 330, 158], [3, 352, 146], [4, 366, 164], [5, 318, 132], [6, 340, 128], [7, 296, 172], [8, 346, 172]]) { const r = 6.6 * ramp(c, 0.4 + n * 0.05, 0.6 + n * 0.05); ell(x, y, r, r * 1.1); fill('#d8883c'); ink('255,226,158', 0.95, 1); } }
    },
    // 一大堆花，一串一串穿成花环挂起来
    garland({ s, now }) {
      night(224, { clear: 0.9 }); for (const x of [24, 200, 376, -170, 570]) { g.beginPath(); g.rect(x - 3.4, 60, 6.8, 166); fill('#2a3658'); ink(PALE, 0.9, 1.1); } g.beginPath(); g.rect(L, 60, R - L, 6); fill('#2a3658'); ink(STRAW, 0.9, 1.1); const k = ramp(s, 0.4, 6.6) * 6;
      const hang = (x0, x1, d, q, n) => { const pts = curve(x0, 66, (x0 + x1) / 2, 66 + d * 2, x1, 66, 30), c = part(pts, q); path(c); ink(STRAW, 0.8, 1); c.forEach(([x, y], m) => { if (m % 2 === 0) flower(x, y, 7.4, COLS[(n + (m >> 1)) % 4], 6, m); }); return c.at(-1); }; let tip = null; for (const [n, a, b, d] of [[0, 30, 110, 46], [1, 110, 196, 62], [2, 204, 290, 46], [3, 290, 370, 62], [4, 30, 196, 104], [5, 204, 370, 104]]) { const q = cl(k - n); if (q > 0.01) { const e = hang(a, b, d, q, n); if (q < 1) tip = e; } } for (const [n, a, b, d] of [[1, -164, -70, 60], [2, -70, 18, 60], [0, 382, 474, 60], [3, 474, 564, 60], [2, -340, -176, 80], [1, 576, 740, 80]]) hang(a, b, d, 1, n);
      const left = 1 - k / 9; for (let n = 0; n < 60 * left; n++) { const r = Math.floor(n / 13), m = 13; flower(200 + ((n % 13) - (m - 1) / 2) * (13 - r) + (RND[n][0] - 0.5) * 6, 252 - r * 10, 9, COLS[(n * 5) % 4], 6, n); } const [x, y] = tip ?? [200, 188]; glow(x, y + (tip ? 0 : 0), 60, 50, GOLD, 0.5); mind(x, y, 8.5, now, { gold: 1 });
    },
    // 一路走一路做好事：给口渴的人水，给走夜路的人点灯，给饿的人饭，种一棵树
    deeds({ s, now }) {
      night(186, { clear: 0.95 }); const x = lerp(-10, 356, ramp(s, 0.3, 7.4)); g.fillStyle = 'rgba(74,66,56,0.5)'; g.fillRect(L, 236, R - L, 26); seg(L, 236, R, 236, STRAW, 0.6, 1); seg(L, 262, R, 262, STRAW, 0.6, 1); for (const a of [-60, -170, -290, 450, 560, 680]) hut(a, 192, 0.8, now, 0.6);
      const on = (a) => ramp(x, a, a + 30), D = [48, 130, 214, 296]; for (const a of D) { glow(a, 206, 46, 40, GOLD, 0.4 * on(a)); }
      dim(0.25 + 0.75 * on(48), () => pot(38, 226, 40)); light(64, 214, 6, on(48) > 0.5 ? '255,236,190' : LAMP, 0.95); if (on(48) > 0.5) for (let n = 0; n < 3; n++) { const q = mod(now * 0.8 + n / 3, 1); seg(48 + q * 9, 192 + q * 12, 49 + q * 9, 198 + q * 12, LAMP, 0.9, 1.8); }
      for (const [a, b] of [[114, 219], [131, 219], [122, 208], [122, 197]]) { g.beginPath(); g.rect(a, b, 17, 11); fill('#4a3028'); ink(ORA, 0.9, 1.1); } lamp(130, 193, 1.3, now, on(130)); bowl(206, 228, 32); for (let n = 0; n < 6; n++) if (on(214) > n / 6) { ell(196 + n * 4.4 - (n > 3 ? 9 : 0), 213 - (n > 3 ? 5 : 0), 4.4, 3.6); fill('#f0e2b6'); } light(232, 214, 6, on(214) > 0.5 ? '255,236,190' : LAMP, 0.95);
      if (on(296) > 0.02) tree(298, 228, 0.75 * on(296), now); { ell(298, 229, 20, 5); fill('#3a2c26'); ink(STRAW, 0.8, 1); }
      // 做过的事像花一样串在一根线上
      const line = curve(20, 160, 180, 196, 340, 140, 40), q = ramp(x, 30, 340), c = part(line, q); if (q > 0.02) { path(c); ink(STRAW, 0.8, 1); c.forEach(([a, b], n) => { if (n % 5 === 2) flower(a, b, 9, COLS[(n / 5 | 0) % 4], 6, n); }); }
      prints(Array.from({ length: 20 }, (_, n) => [x - 16 - n * 18, 251]), GOLD, 0.7, 0.75); glow(x, 230, 70, 50, GOLD, 0.5); mind(x, 230, 9.5, now, { gold: 1 });
    },
    // 风从右边吹来，花香、檀香全被吹到左边；好人的香气迎着风也过得去
    breeze({ s, now, p }) {
      night(214, { clear: 0.8 }); gust(now, 0.85, { dir: -1, y0: 10, y1: 204, m: 30 }); const c = p.good, a = 1 - c * 0.75;
      for (let n = 0; n < 24; n++) { const [q, w] = RND[n + 5], x = L + ((n + q) / 24) * (R - L), y = 222 + w * 40; for (const e of [0, 3, 6]) { g.beginPath(); g.moveTo(x + e, y); g.quadraticCurveTo(x + e - 5, y - 9, x + e - 17, y - 11); ink(LEAF, 0.7, 1); } }
      dim(1 - c * 0.35, () => { stem(150, 250, 84, 22, PINK, now, 0, 8); stem(196, 256, 58, 15, '240,244,255', now, 1, 5); stem(214, 250, 74, 13, '240,244,255', now, 2, 5); at(262, 244, 0, () => { for (const [x, y] of [[-24, 0], [6, 0], [-9, -13]]) { g.beginPath(); g.rect(x - 14, y - 13, 32, 12); fill('#6b4630'); ink(ORA, 1, 1.2); seg(x - 10, y - 9, x + 14, y - 9, ORA, 0.5, 0.8); ell(x + 18, y - 7, 3.4, 6); fill('#c98f5a'); ink(ORA, 1, 1); } }); });
      for (const [x, y, t] of [[136, 160, PINK], [186, 194, '240,244,255'], [206, 172, '240,244,255'], [240, 220, ORA]]) scent(x, y, -1, -0.04, 150 * ramp(s + (c > 0.01 ? 9 : 0), 0.4, 6), now, 0.95 * a, t);
      if (c > 0.01) { const X = 200, Y = 128; glow(X, Y, 150 * c, 110 * c, GOLD, 0.5); for (let n = 0; n < 12; n++) { const t = (n / 12) * TAU + 0.13; scent(X + Math.cos(t) * 18, Y + Math.sin(t) * 18, Math.cos(t), Math.sin(t) * 0.75, 170 * c, now + n, c, GOLD, 2); } mind(X, Y, 11, now, { gold: 1, a: c }); }
    },
    // 檀香、多伽罗香、青莲、茉莉各冒一缕香；最高的那缕，是守戒的人
    aroma({ s, now, p }) {
      const u = p.up, dy = 44 * u; sky(1); at(0, dy, 0, () => { hills(208, L, R, 0.7); ground(210); });
      if (u > 0.02) { dim(ramp(u, 0.3, 1), () => { glow(200, 58, 240, 70, GOLD, 0.4); for (const [x, w] of [[-330, 150], [-180, 150], [-40, 150], [80, 140], [320, 140], [450, 150], [600, 150], [750, 140], [200, 190]]) cloud(x + Math.sin(now * 0.2 + x) * 3, 84, w); for (const [n, x] of [-300, -210, -120, -40, 40, 92, 140, 260, 308, 360, 440, 530, 620, 710].entries()) light(x, 66 - (n % 2) * 8, 5.4, '240,244,255', 0.95); }); }
      at(0, dy, 0, () => { const G0 = [[52, 'wood'], [124, 'root'], [276, 'blue'], [348, 'white']], k = ramp(s + (u > 0.01 ? 9 : 0), 0.2, 3); for (const [x, kind] of G0) { path([[x - 27, 238], [x - 21, 226], [x + 21, 226], [x + 27, 238]]); g.closePath(); fill('#22304f'); ink(PALE, 0.9, 1.2);
          if (kind === 'wood') { for (const [a, b] of [[-9, 0], [9, 0], [0, -10]]) { ell(x + a, 220 + b, 9, 5.6); fill('#8a5a38'); ink(ORA, 1, 1.2); ell(x + a, 220 + b, 4, 2.4); ink(ORA, 0.8, 0.8); } } if (kind === 'root') { for (const e of [-2, -1, 0, 1, 2]) { path(curve(x, 206, x + e * 4, 216, x + e * 9, 226)); ink('190,140,96', 1, 2.6); } for (const e of [-1, 0, 1]) { ell(x + e * 9, 196 - (e ? 0 : 5), 5, 10, e * 0.6); fill('#2c5a54'); ink(LEAF, 1, 1); } } if (kind === 'blue') lotus(x, 226, 1.05, { c: '150,190,255', body: '#2c4a8c' }); if (kind === 'white') { for (const [a, b] of [[-13, 218], [1, 210], [14, 219], [-5, 222], [8, 224]]) flower(x + a, b, 8.6, '240,244,255', 5, a); }
          scent(x, 192, 0, -1, 44 * k, now + x, 0.9, { wood: ORA, root: STRAW, blue: '150,190,255', white: '240,244,255' }[kind]); }
        glow(200, 206, 80, 60, GOLD, 0.5); scent(200, 192, 0, -1, lerp(100, 150, u) * k, now, 1, GOLD, 5); mind(200, 210, 11, now, { gold: 1 }); for (const r of [17, 25]) ring(200, 210, r, GOLD, 0.6, 1); });
    },
    // 魔顺着脚印追过来，脚印到半路就没了；那点光早已在远处的亮光里
    lost({ s, now }) {
      sky(1); hills(172, L, R, 0.7); ground(174, '#1d2036'); glow(360, 120, 170, 120, GOLD, 0.55); const k = ramp(s, 0.4, 6.2), wipe = lerp(20, 330, ramp(s, 0.2, 5)); for (let n = 0; n < 30; n++) { const [q, w] = RND[n]; const x = L + q * (R - L), y = 184 + w * 80; seg(x, y, x + 20 + w * 14, y, STRAW, 0.25, 0.8); }
      const P = (u) => [lerp(-30, 356, u), lerp(256, 180, ease(u))]; for (let n = 0; n < 26; n++) { const [x, y] = P(n / 26), a = x < 96 ? 0.85 : ramp(x, wipe - 26, wipe + 4) * 0.95; if (a > 0.02) { ell(x, y + (n % 2 ? 4 : -4), 5.4 - n * 0.1, 2.5); fill(`rgba(${GOLD},${a})`); } }
      const [x, y] = [lerp(300, 366, k), lerp(176, 118, k)]; mind(x, y, lerp(9, 6.5, k), now, { gold: 1 }); for (let n = 0; n < 3; n++) { const q = mod(now * 0.14 + n / 3, 1); ring(x, y, 12 + q * 46, GOLD, 0.6 * Math.sin(Math.PI * q), 1.1); }
      const m = lerp(-60, 110, ramp(s, 0.6, 4.4)) + Math.sin(now * 1.1) * 14 * ramp(s, 4.4, 5); mara(m, 206, 42, now); noose(m + 44, 214 + Math.sin(now * 2) * 4, 15); path(curve(m + 14, 200, m + 30, 190, m + 29, 214)); ink('120,40,44', 1, 3.4); if (s > 4.4) for (const e of [-1, 1]) for (let n = 0; n < 3; n++) { g.beginPath(); g.arc(m, 206, 56 + n * 9, (e > 0 ? 0 : Math.PI) - 0.35 - 0.3, (e > 0 ? 0 : Math.PI) + 0.35 - 0.3); ink(RED, 0.7 - n * 0.2, 1.4); }
    },
    // 大路边的垃圾堆：破罐、烂布、瓜皮；一朵莲花从里面长出来。再看一群看不见路的人里，有一个大放光明
    heap({ s, now, p }) {
      const h = p.shine; night(188, { clear: 0.8 }); woods(190, L, R, 0.32, now); g.fillStyle = 'rgba(74,66,56,0.5)'; g.fillRect(L, 246, R - L, 40); seg(L, 246, R, 246, STRAW, 0.6, 1);
      dim(1 - h, () => { path([[96, 240], [130, 216], [166, 198], [200, 190], [236, 200], [272, 218], [306, 240]]); g.closePath(); fill('#241f2c'); ink('120,104,104', 0.8, 1.2); for (const [x, y, e, t, kind] of HEAP) at(x, y, t, () => { g.scale(1.25 + e * 0.5, 1.25 + e * 0.5); if (kind === 0) { path([[-8, 0], [-5, -8], [3, -7], [9, 1], [2, 5]]); g.closePath(); fill('#5a3d2c'); ink(ORA, 0.8, 1); } if (kind === 1) { path([[-11, 3], [-4, -4], [4, 2], [12, -3], [9, 6], [-7, 8]]); g.closePath(); fill('#4a3b50'); ink(PALE, 0.6, 0.9); } if (kind === 2) { g.beginPath(); g.arc(0, 0, 7, 0, Math.PI); g.closePath(); fill('#5f5a34'); ink(STRAW, 0.8, 1); } if (kind === 3) { seg(-10, 0, 9, 3, '150,120,96', 0.9, 2.2); } if (kind === 4) { ell(0, 0, 7, 3); fill('#4b4030'); ink('150,130,100', 0.8, 0.9); } }); at(128, 238, -1.2, () => pot(0, 0, 44, 1, '#3a2a28')); at(276, 236, 1.9, () => { path([[-20, 0], [-17, -20], [-8, -13], [-2, -24], [6, -14], [15, -21], [20, 0], [10, 14], [-10, 14]]); g.closePath(); fill('#4a3428'); ink(ORA, 1, 1.2); }); });
      const k = h > 0.01 ? 1 : ramp(s, 1, 5.4); if (h < 0.98) dim(1 - h, () => { const y = lerp(206, 112, k); glow(200, y - 14, 110 * k, 90 * k, PINK, 0.5); path(curve(200, 208, 192, 170, 200, y, 20)); ink(LEAF, 1, 3); if (k > 0.5) { pad(228, 186, 26 * ramp(k, 0.5, 1)); path(curve(200, 200, 214, 196, 226, 187)); ink(LEAF, 1, 1.6); } lotus(200, y + 2, 1 + k * 1.1, { open: 0.1 + 0.9 * ramp(k, 0.45, 1) }); scent(200, y - 62 * k, 0, -1, 40 * k, now, k, PINK); });
      if (h > 0.01) dim(h, () => { glow(200, 194, 260, 130, GOLD, 0.6); BLIND.forEach(([x, y, r, q], n) => { const a = now * (0.4 + q * 0.5) + n, X = x + Math.cos(a) * 9, Y = y + Math.sin(a * 1.3) * 4; light(X, Y, r * 1.5, '110,120,156', 0.75); g.beginPath(); g.arc(X, Y, r * 1.5 + 4, a, a + 1.2); ink('150,158,190', 0.6, 1); }); calm(200, 194, now, h, 230, 0.42); glow(200, 194, 90, 90, GOLD, 0.6); for (const r of [22, 32]) ring(200, 194, r, GOLD, 0.7, 1.1); mind(200, 194, 14, now, { gold: 1 }); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
