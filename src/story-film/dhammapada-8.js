// 《法句经》第 8 章（千品）十六首偈的画面。没有情节：每一首都在比「一千」和「一」、「一百年」和「一天」，画面也这样演：先是一大片，再是那一个。
// 光的说法和第 1 章一样：一点光 = 一颗心，未定蓝白，恶 红，修好了自己 金；天神 白。「一百年」= 天上一百个小月亮，「一天」= 一个太阳走过去。
// dhp() 是第 8–13 章共用的小件，写在这里（牛、树、屋子、灯从《吉祥经》《创世记》的共用件里来）。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { props } from './genesis-kit.js';
import { brushes } from './mangala-sutta-kit.js';

export const RED = '226,104,80', ORA = '244,164,96', LEAF = '142,200,170', WHITE = '246,248,255', WALL = '#17233f', LAND = '#111a33', VIO = '176,150,226';
export const mod = (a, m) => ((a % m) + m) % m;
export const RND = (() => { const r = seeded(811); return Array.from({ length: 420 }, () => [r(), r(), r(), r()]); })();
/** 布景的起始样子：这一章每个布景用到的 p 都从 0 起 */
export const startOf = (beats) => { const o = {}; for (const b of beats) { o[b.set] ??= {}; for (const k of Object.keys(b.p)) o[b.set][k] = 0; } return o; };
/** 撒开来的一群点：[x, y, 随机, 随机]，按远近排好 */
export const scatter = (seed, n, x0, x1, y0, y1, gap) => { const r = seeded(seed), out = []; for (let t = 0; t < 9000 && out.length < n; t++) { const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0); if (out.every(([a, b]) => Math.hypot(a - x, (b - y) * 1.6) > gap)) out.push([x, y, r(), r()]); } return out.sort((a, b) => a[1] - b[1]); };

export function dhp(K) {
  const B = brushes(K), G = props(K), { g, at, ell, fill, ink, light, path, ring, seg, moon } = K, { shape, glow } = B;
  /** 一颗心：蓝白打底，red 有多红，gold 有多金 */
  const mind = (x, y, r, now, { red = 0, gold = 0, a = 1 } = {}) => { const q = r * (1 + 0.05 * Math.sin(now * 2.2 + x)); light(x, y, q, LAMP, a * (1 - Math.max(red, gold))); light(x, y, q, RED, a * red); light(x, y, q, GOLD, a * gold); };
  /** 往外放的光芒 */
  const rays = (x, y, r0, r1, now, a, c = GOLD, n = 18) => { if (a <= 0.01) return; for (let m = 0; m < n; m++) { const t = (m / n) * TAU + now * 0.05, q = r1 * (m % 2 ? 0.78 : 1); seg(x + Math.cos(t) * r0, y + Math.sin(t) * r0, x + Math.cos(t) * q, y + Math.sin(t) * q, c, 0.75 * a, 1); } };
  /** 一条一条往外散的暖光，从 (x, y) */
  const waves = (x, y, r0, far, now, a, c = GOLD, n = 4) => { if (a <= 0.01) return; for (let m = 0; m < n; m++) { const q = mod(now * 0.13 + m / n, 1); ring(x, y, r0 + q * far, c, 0.6 * Math.sin(Math.PI * q) * a, 1.1); } };
  /** 怒气、恶意：一圈往外窜的火舌 */
  const flares = (x, y, r, len, a, now, c = RED, n = 14) => { if (a <= 0.01) return; for (let m = 0; m < n; m++) { const t = (m / n) * TAU, k = len * (0.6 + 0.4 * Math.sin(now * 4 + m * 2.3)), b = 0.17; shape([[x + Math.cos(t - b) * r, y + Math.sin(t - b) * r], [x + Math.cos(t - 0.05) * (r + k * 0.6), y + Math.sin(t - 0.05) * (r + k * 0.6), x + Math.cos(t + 0.12) * (r + k), y + Math.sin(t + 0.12) * (r + k)], [x + Math.cos(t + 0.16) * (r + k * 0.4), y + Math.sin(t + 0.16) * (r + k * 0.4), x + Math.cos(t + b) * r, y + Math.sin(t + b) * r]]); fill(`rgba(${c},${0.28 * a})`); ink(c, 0.9 * a, 1.1); } };
  /** 话：一串长短不一的短线，从 x0 到 x1，不写字 */
  const line = (x0, x1, y, now, c, a, w = 1.6, seed = 0, wob = 2) => { if (a <= 0.01) return; let q = x0, m = 0; while (q < x1) { const d = 6 + RND[(seed * 17 + m) % 400][0] * 16, e = Math.min(x1, q + d); seg(q, y + Math.sin(q * 0.03 + now * 1.1 + seed) * wob, e, y + Math.sin(e * 0.03 + now * 1.1 + seed) * wob, c, a, w); q += d + 6; m++; } };
  const stick = (x, y, h, a = 1, tilt = 0) => at(x, y, tilt, () => { seg(0, 0, 0, -h, ORA, a, 2.2); ell(0, -h, 2.4, 2.4); fill(`rgba(${ORA},${a})`); });
  /** 银钱：那时候是打上几个印记的银片，边不太圆 */
  const coin = (x, y, r, rot = 0, a = 1) => at(x, y, rot, () => { ell(0, 0, r * 1.15, r); fill(`rgba(190,178,140,${a})`); ink('255,246,214', a, 1); for (const [q, w] of [[-0.4, -0.2], [0.35, -0.35], [0.1, 0.45]]) { ell(r * q, r * w, r * 0.17, r * 0.17); fill(`rgba(84,76,60,${a})`); } });
  /** 砖砌的火坛，底边中点在 (x, y) */
  const altar = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); for (const [w, y0, h] of [[96, 0, 14], [74, -14, 14], [54, -28, 12]]) { g.beginPath(); g.rect(-w / 2, y0 - h, w, h); fill('#3a2a30'); ink(ORA, 0.85, 1.1); seg(-w / 2, y0 - h / 2, w / 2, y0 - h / 2, ORA, 0.4, 0.7); for (let q = -w / 2 + 9, m = 0; q < w / 2; q += 9, m++) seg(q, y0 - (m % 2 ? h : h / 2), q, y0 - (m % 2 ? h / 2 : 0), ORA, 0.4, 0.7); } });
  /** 草顶土墙的小屋，只有一个门洞，底边中点在 (x, y) */
  const hut = (x, y, w, h, lit, now, n = 0) => at(x, y, 0, () => { const e = h * 0.5; g.beginPath(); g.rect(-w * 0.42, -e, w * 0.84, e); fill(WALL); ink(PALE, 0.8, 1.1); shape([[-w * 0.6, -e + 4], [-w * 0.3, -h * 0.92, 0, -h], [w * 0.3, -h * 0.92, w * 0.6, -e + 4]]); g.closePath(); fill('#2b2f3f'); ink('214,190,140', 0.85, 1.2); for (let m = -7; m <= 7; m++) seg(m * w * 0.025, -h * 0.97, m * w * 0.083, -e + 3 + (m % 2 ? 4 : 0), '214,190,140', 0.45, 0.8); g.beginPath(); g.rect(-w * 0.1, -e * 0.78, w * 0.2, e * 0.78); fill('#0a1022'); g.beginPath(); g.rect(-w * 0.1, -e * 0.78, w * 0.2, e * 0.78); fill(`rgba(255,190,110,${lit * (0.75 + 0.1 * Math.sin(now * 1.7 + n))})`); if (lit > 0.02) glow(0, -e * 0.3, w * 0.7, e, ORA, 0.25 * lit); });
  const wood = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); for (const [px, py] of [[-10, 0], [0, 0], [10, 0], [-5, -8], [5, -8], [0, -16]]) { ell(px, py - 4.5, 5, 4.6); fill('#4a332c'); ink('218,166,128', 0.95, 1); ell(px, py - 4.5, 2, 1.8); ink('218,166,128', 0.6, 0.7); } });
  /** 灰白的云团，中心在 (x, y)，宽 w */
  const cloud = (x, y, w, a = 1, c = '#1c2948') => { if (a <= 0.01) return; B.dim(a, () => { for (const [dx, dy, k] of [[-0.62, 0.1, 0.4], [0.6, 0.12, 0.38], [-0.24, -0.1, 0.46], [0.24, -0.06, 0.46], [0, 0.12, 0.5]]) { ell(x + dx * w, y + dy * w, w * k, w * k * 0.56); fill(c); for (let n = 0; n < 4; n++) { ell(x + dx * w, y + dy * w + n * 1.6, w * k * (1 - n * 0.17), w * k * 0.56 * (1 - n * 0.17), 0, Math.PI + 0.25, TAU - 0.25); ink(PALE, n ? 0.28 : 0.7, n ? 0.6 : 1); } } }); };
  /** 天上来来去去的月亮：times 走几趟，k 从 0 到 1；停住时停在半空 */
  const months = (k, times = 5, y = 44) => { const q = k * times, u = q - Math.floor(Math.min(q, times - 0.001)); moon(lerp(-60, 460, k >= 1 ? 0.72 : u * (q > times - 1 ? 0.72 : 1)), y + 26 * (2 * (k >= 1 ? 0.72 : u) - 1) ** 2, 1); };
  return { ...B, hut, ox: G.ox, eagle: G.eagle, sun: G.sun, snake: G.snake, altar, cloud, coin, flares, line, mind, months, rays, stick, waves, wood };
}

export const BEATS = [
  { at: '就算说上一千句话', set: 'words', dur: 6.5, p: { din: 1 } },
  { at: '也不如一句有用的话', set: 'words', dur: 6.5, p: { din: 1, one: 1 } },
  { at: '就算念上一千首', set: 'verse', dur: 7, p: { many: 1 } },
  { at: '也不如一句佛法', set: 'verse', dur: 6.5, p: { many: 1, one: 1 } },
  { at: '一千个人的一千倍', set: 'war', dur: 7, p: {} },
  { at: '只战胜自己一个', set: 'self', dur: 7.5, p: {} },
  { at: '都没法把这种人的胜利', set: 'gods', dur: 7, p: {} },
  { at: '每个月花上一千', set: 'altar', dur: 7.5, p: {} },
  { at: '只是片刻供养', set: 'offer', dur: 7, p: {} },
  { at: '在森林里侍奉圣火', set: 'woods', dur: 7.5, p: {} },
  { at: '向正直的人礼敬', set: 'scale', dur: 7.5, p: {} },
  { at: '有四样东西会增长', set: 'elder', dur: 7.5, p: {} },
  { at: '就算活一百年', set: 'drift', dur: 7, p: {} },
  { at: '也不如守戒又禅修', set: 'still', dur: 7, p: {} },
  { at: '也不如有智慧又禅修', set: 'wise', dur: 7.5, p: {} },
  { at: '坚定发奋精进', set: 'climb', dur: 7.5, p: {} },
  { at: '看得见生起和消逝', set: 'rise', dur: 7.5, p: {} },
  { at: '看不见不死的境界', set: 'shore', dur: 7.5, p: {} },
  { at: '看不见最高的法', set: 'peak', dur: 7.5, p: {} },
];
const START = startOf(BEATS);

const FIELD = scatter(61, 190, L, R, 128, 262, 17), LIVES = scatter(67, 70, L, 236, 150, 250, 22);
/** 战场上倒在地上的矛 */
const SPEARS = scatter(71, 60, L, R, 190, 262, 30);

const sets = (K) => {
  const { g, horse, moon, sky, spokes } = K, D = dhp(K);
  const { altar, at, bowl, buddha, cloud, coin, curve, deva, dim, ell, fill, flame, flares, flower, glow, grass, ground, hills, hut, ink, light, line, mind, months, ox, part, path, rays, ring, seat, seg, shape, smoke, stick, sun, tree, waves, wood } = D;
  /** 一百年：天上一百个小月亮，一个接一个亮起来（k），再一起暗下去（a） */
  const arc = (u) => [lerp(-70, 470, u), 62 - 40 * Math.sin(Math.PI * u)];
  const years = (k, a) => { if (a <= 0.01) return; for (let n = 0; n < 100; n++) { if (n / 100 > k) break; const u = (Math.floor(n / 5) + 0.5) / 20, [x, y] = arc(u), [q, w] = RND[n], cx = x + (n % 5) * 3 + (q - 0.5) * 15, cy = y + (n % 5) * 12 + (w - 0.5) * 9, r = 4.4; shape([[cx + r * 0.4, cy - r], [cx - r * 1.5, cy - r * 0.7, cx - r * 0.9, cy + r * 0.3], [cx - r * 0.2, cy + r * 1.3, cx + r, cy + r * 0.6], [cx - r * 0.5, cy + r * 0.4, cx + r * 0.4, cy - r]]); g.closePath(); fill(`rgba(233,215,166,${0.95 * a})`); } };
  /** 一天：一个太阳沿着同一条弧走过去 */
  const day = (k, now) => { if (k <= 0.01) return; const [x, y] = arc(lerp(0.12, 0.72, k)); K.dawn(0.4 * Math.min(1, k * 2.4)); sun(x, y + 8, 10, now, Math.min(1, k * 4)); };
  const vina = (x, y, k, now) => at(x, y, -0.2, () => { g.scale(k, k); shape([[-16, 8], [-18, -4, -4, -4], [10, -2, 12, 6], [4, 16, -8, 14], [-14, 13, -16, 8]]); g.closePath(); fill('#5a452a'); ink(GOLD, 1, 1.4); shape([[10, 6], [30, 2, 28, -28]]); ink(GOLD, 1, 2.4); for (let n = 0; n < 6; n++) seg(-9 + n * 3.6, 0, 27.5 - n * 0.2, -24 + n * 4, LAMP, 0.7 + 0.3 * Math.sin(now * 9 + n * 2), 0.8); });
  const bow = (x, y, k, a0) => at(x, y, a0, () => { g.scale(k, k); shape([[0, -22], [15, -13, 9, 0], [15, 13, 0, 22]]); ink(RED, 1, 2.4); path([[0, -22], [-13, 0], [0, 22]]); ink('255,190,170', 0.9, 0.7); seg(-13, 0, 17, 0, '255,190,170', 1, 1.3); path([[15, -3], [22, 0], [15, 3]]); ink('255,190,170', 1, 1); });
  const arrow = (x, y, a0, a = 1, c = RED) => at(x, y, a0, () => { seg(-16, 0, 0, 0, c, a, 1.6); path([[0, -3], [7, 0], [0, 3]]); g.closePath(); fill(`rgba(${c},${a})`); for (const e of [-1, 1]) { seg(-16, 0, -20, e * 3, c, a, 1); seg(-13, 0, -17, e * 3, c, a, 1); } });

  return {
    words({ s, now, p }) {
      sky(0.8); hills(222); ground(224);
      const X = 200, Y = 196, hush = p.one, din = p.din * (1 - ramp(hush, 0.1, 0.7));
      // 围着他说话的人：一张张嘴都没停
      const who = [[28, 206], [84, 214], [316, 214], [372, 206], [-60, 212], [460, 212], [-140, 206], [540, 206]];
      who.forEach(([x, y], n) => { if (n !== 3) { light(x, y, 4.6, LAMP, lerp(1, 0.45, hush)); } const a0 = x < X ? -0.5 : Math.PI + 0.5; for (let m = 0; m < 3; m++) { const q = mod(now * 0.9 + m / 3 + n * 0.17, 1); g.beginPath(); g.arc(x, y, 10 + q * 34, a0 - 0.55, a0 + 0.55); ink(LAMP, (1 - q) * din, 1.7); } });
      // 一千句：满天碎话，从两边涌过来压在他头上
      for (let n = 0; n < 150; n++) { const [q, w, e, z] = RND[n], on = cl(p.din * 1.5 - z * 0.5), dir = n % 2 ? 1 : -1, y0 = 18 + w * 150, x0 = L + mod(q * 1240 + dir * now * (30 + e * 40), R - L), d = 9 + e * 20, fall = ease(hush * 1.5 - z * 0.5), y = lerp(y0 + Math.sin(now * 1.4 + n) * 4, 236 + w * 34, fall); at(x0, y, (q - 0.5) * 0.5 * (1 - fall), () => { seg(-d / 2, 0, d / 2, 0, n % 5 ? PALE : LAMP, on * lerp(0.75, 0.3, fall), 1.6); if (n % 3 === 0) seg(d / 2 + 4, 0, d / 2 + 9, 0, PALE, on * lerp(0.6, 0.25, fall), 1.6); }); }
      const sh = (1 - hush) * p.din * 3;
      // 只有一句：一条金线从一个人那里过来，到了他这里
      if (hush > 0.01) { light(372, 206, 5.4, GOLD, hush); const c = curve(362, 200, 300, 120, X + 13, Y - 4); path(part(c, ramp(hush, 0.15, 0.85))); ink(GOLD, 1, 2.6); glow(X, Y, 130, 90, GOLD, 0.4 * ramp(hush, 0.7, 1)); waves(X, Y, 14, 90, now, ramp(hush, 0.8, 1)); }
      mind(X + Math.sin(now * 13) * sh, Y + Math.cos(now * 11) * sh, 7.5 + 1.5 * hush, now, { gold: ramp(hush, 0.7, 1) });
    },
    verse({ s, now, p }) {
      sky(0.9); hills(226); ground(228);
      const one = p.one, go = p.many * (one > 0 ? 1 : ramp(s, 0, 6.6)), gone = ramp(one, 0, 0.5);
      tree(38, 230, 1.25, now, 1); seat(74, 222, 24); hut(470, 230, 70, 60, 0.5, now); hut(-90, 230, 80, 66, 0.5, now, 2);
      // 一首一首从念的人那里过来，在听的人脚下越堆越高
      const X = 306, top = 26 * go;
      for (let n = 0; n < 26; n++) { const r = Math.floor(n / 2), y = 226 - r * 7.4, w = 92 - r * 6; if (n / 26 > go) break; line(X - w + (n % 2) * w, X - w + (n % 2) * w + w - 6, y, 0, PALE, lerp(0.75, 0.28, gone), 2, n, 0.8); }
      for (let n = 0; n < 11; n++) { const y0 = 92 + n * 11, q = mod(now * 0.16 + RND[n][0], 1); line(lerp(96, 210, q), lerp(96, 210, q) + 70 + RND[n][1] * 30, y0 + q * 30, now, LAMP, 0.85 * Math.sin(Math.PI * q) * (1 - gone) * cl(p.many * 2), 1.7, n); }
      const Y = 212 - 7.4 * 13 * (one > 0 ? 1 : go) - 8;
      mind(74, 206, 8, now, { gold: gone }); for (let m = 0; m < 3; m++) { const q = mod(now * 0.6 + m / 3, 1); g.beginPath(); g.arc(74, 206, 12 + q * 18, -0.7, 0.4); ink(gone > 0.5 ? GOLD : LAMP, 0.8 * (1 - q) * (1 - 0.7 * ramp(one, 0.6, 1)), 1.3); }
      if (one > 0.4) { const k = ramp(one, 0.4, 0.95), c = curve(86, 196, 190, 40, X - 10, Y); path(part(c, k)); ink(GOLD, 1, 2.8); glow(X, Y, 120, 90, GOLD, 0.5 * ramp(one, 0.85, 1)); rays(X, Y, 15, 34, now, ramp(one, 0.85, 1)); }
      mind(X, Y, 7 + 2 * one, now, { gold: ramp(one, 0.8, 1) });
    },
    war({ s, now }) {
      sky(0.6); hills(126); ground(128);
      const go = ramp(s, 0.2, 6.4), X = lerp(-70, 250, go), edge = X + 60;
      for (const [x, y, q, w] of FIELD) { const down = ramp(edge - x + (q - 0.5) * 46, 0, 40), k = lerp(0.6, 1.15, (y - 128) / 134); if (Math.abs(x - X - 20) < 78 && y > 186 && y < 246) continue;
        at(x + 6 * k, y + 7 * k, lerp(-0.05 + Math.sin(now * 2 + q * 9) * 0.05, 1.45 + w * 0.2, down), () => { seg(0, 0, 0, -26 * k, PALE, lerp(0.95, 0.4, down), 1.2); path([[-2 * k, -26 * k], [0, -33 * k], [2 * k, -26 * k]]); g.closePath(); fill(`rgba(${LAMP},${lerp(1, 0.4, down)})`); });
        light(x, y, 3.1 * k, RED, 0.95 * (1 - down)); ring(x, y + 5 * k * down, 3.3 * k, PALE, 0.55 * down, 0.9); }
      // 打赢的那一个：两匹马拉的战车冲过去
      const y = 238; glow(X + 20, y - 40, 130, 90, ORA, 0.35); horse(X + 74, y - 5, 0.86, now * 9, 0.7); horse(X + 66, y, 0.92, now * 9 + 1.4);
      shape([[X - 26, y - 20], [X - 30, y - 44, X - 24, y - 50], [X + 14, y - 40], [X + 20, y - 28, X + 18, y - 20]]); g.closePath(); fill('#3a2f2a'); ink(GOLD, 1, 1.5); seg(X + 16, y - 22, X + 60, y - 30, GOLD, 0.95, 2.4); spokes(X - 2, y - 14, 17, now * 5, GOLD, 1); light(X - 6, y - 60, 7.5, ORA, 1); seg(X + 6, y - 40, X + 34, y - 92, LAMP, 1, 1.6); path([[X + 31, y - 91], [X + 38, y - 101], [X + 37, y - 89]]); g.closePath(); fill(`rgba(${LAMP},1)`); seg(X - 24, y - 48, X - 28, y - 112, GOLD, 0.95, 1.5); shape([[X - 28, y - 112], [X - 44, y - 116 + Math.sin(now * 5) * 3, X - 62, y - 106 + Math.sin(now * 5 + 1) * 4], [X - 44, y - 102, X - 28, y - 98]]); g.closePath(); fill(`rgba(${ORA},0.55)`); ink(ORA, 1, 1.1);
    },
    self({ s, now }) {
      sky(1); hills(206); ground(208);
      // 战场空了，只剩他和他自己：一红一金，一样大，脚下是同一条影子
      const win = ramp(s, 2.8, 6.2), push = Math.sin(now * 2.2) * 9 * (1 - win), gx = lerp(168, 200, win) + push, gy = lerp(158, 122, win), rx = lerp(232, 262, win) + push, ry = lerp(158, 220, win), rr = lerp(13, 4.6, win);
      for (const [x, y, q, w] of SPEARS) { if (Math.abs(x - 200) < 90) continue; at(x, y, 1.2 + q * 0.8, () => { seg(0, 0, 0, -28, PALE, 0.4, 1.1); path([[-2, -28], [0, -35], [2, -28]]); ink(PALE, 0.4, 1); }); }
      glow(rx, ry, lerp(110, 30, win), lerp(100, 22, win), RED, lerp(0.6, 0.25, win)); flares(rx, ry, rr + 3, lerp(34, 3, win), 1 - win * 0.6, now); glow(gx, gy, lerp(90, 230, win), lerp(80, 150, win), GOLD, lerp(0.35, 0.5, win));
      for (const [x, y, c] of [[gx, gy, GOLD], [rx, ry, RED]]) { path(curve(x, y + 12, lerp(x, 200, 0.4), 205, 200, 226)); ink(c, 0.7 * (1 - win), 1.6); }
      for (let n = 0; n < 5; n++) seg(150 + n * 6, 228 + n * 4, 250 - n * 6, 228 + n * 4, PALE, 0.4, 1);
      if (win < 0.6) for (let n = 0; n < 5; n++) { const x = 200 + push, t = now * 7 + n * 1.3; seg(x + Math.sin(t) * 3, 128 + n * 13, x + Math.cos(t) * 7, 134 + n * 13, '255,236,200', 1 - win * 1.6, 1.8); }
      light(rx, ry, rr, RED, 1); mind(gx, gy, 13, now, { gold: 1 }); rays(gx, gy, 22, lerp(24, 58, win), now, win, GOLD, 24);
    },
    gods({ s, now }) {
      sky(1); hills(238); ground(240);
      const X = 200, Y = 204, hit = ramp(s, 0.4, 2.4), hold = ramp(s, 2, 4.5);
      // 四面都来推他：天神的光、乐神的琴声、魔的箭、梵天的大光；到了跟前都停住
      const dy = -90 * (1 - ramp(s, 0, 2)), from = [[62, 78 + dy], [148, 46 + dy], [252, 46 + dy], [322, 98 + dy]], edge = lerp(40, 74, hold), tip = ([x, y]) => { const a = Math.atan2(Y - y, X - x); return [X - Math.cos(a) * edge, Y - Math.sin(a) * edge, a]; };
      glow(X, Y, 120, 100, GOLD, 0.45); g.beginPath(); g.arc(X, Y, edge - 5, Math.PI, TAU); ink(GOLD, 0.85, 1.8);
      deva(...from[0], now, 1.15); at(0, dy, 0, () => { vina(148, 50, 1.05, now); glow(148, 50, 40, 34, GOLD, 0.25); light(124, 28, 4.4, WHITE, 1); deva(264, 44, now, 1.6); bow(324, 98, 1.7, 2.42); light(364, 60, 7, RED, 1); glow(356, 68, 70, 60, RED, 0.45); });
      from.forEach((f, n) => { const [ex, ey, a] = tip(f), x0 = f[0] + Math.cos(a) * 26, y0 = f[1] + Math.sin(a) * 26, c = [WHITE, GOLD, WHITE, RED][n];
        if (n === 3) for (let m = 0; m < 4; m++) { const q = Math.min(1, mod(now * 0.5 + m / 4, 1) * 1.5); arrow(lerp(x0, ex + 8, q), lerp(y0, ey - 8, q) + (m - 1.5) * 5, a, hit * (q >= 1 ? 0.5 : 1)); }
        else for (let m = 0; m < 5; m++) { const q = mod(now * 0.28 + m / 5, 1), w = n === 1 ? 0.3 : 0.5; g.beginPath(); g.arc(f[0], f[1], lerp(26, Math.hypot(ex - f[0], ey - f[1]), q), a - w * (1 - q * 0.4), a + w * (1 - q * 0.4)); ink(c, 0.85 * hit * Math.sin(Math.PI * cl(q + 0.1)), 1.5); }
        for (let m = -1; m <= 1; m++) seg(ex, ey, ex - Math.cos(a + m * 0.9) * 10, ey - Math.sin(a + m * 0.9) * 10, c, hold * 0.8, 1.2); });
      seat(X, 226, 34); mind(X, Y, 9.5, now, { gold: 1 });
    },
    altar({ s, now }) {
      sky(0.8); hills(228); ground(230); const k = ramp(s, 0, 7);
      months(k, 6); altar(236, 246, 1.35); for (let n = 0; n < 5; n++) flame(204 + n * 16, 196, 40 + (n % 3) * 18 + 10 * Math.sin(k * 30 + n), now, n); glow(236, 170, 130, 90, ORA, 0.4); for (let n = 0; n < 3; n++) smoke(216 + n * 20, 130, 1, now, n, 70);
      // 一堆一千，一堆又一千：钱一直往火里送
      for (let n = 0; n < 78; n++) { const [q, w] = RND[n], r = Math.floor(Math.sqrt(n * 1.6)); coin(30 + (q - 0.5) * (118 - w * 60), 250 - w * 46 * (1 - Math.abs(q - 0.5) * 1.5), 5, q * 5, n / 78 < 0.25 + 0.75 * k ? 1 : 0); }
      for (let n = 0; n < 9; n++) { const q = mod(now * 0.42 + n / 9, 1); coin(lerp(64, 226, q), lerp(214, 186, q) - Math.sin(Math.PI * q) * 62, 5, now * 3 + n, Math.min(1, (1 - q) * 5, q * 8)); }
      mind(112, 226, 7.5, now); stick(-40, 250, 0.01, 0); hut(-120, 232, 84, 70, 0.6, now); hut(430, 232, 84, 70, 0.6, now, 1);
    },
    offer({ s, now }) {
      sky(1); hills(226); ground(228); grass(236, 280, 70); tree(122, 232, 1.75, now, 1); seat(122, 226, 32);
      const walk = ramp(s, 0.2, 3), give = ramp(s, 3, 4.4), X = lerp(350, 196, walk), Y = 212 + 8 * ramp(s, 2.6, 3.4);
      buddha(122, 200, now, 0.95); for (let x = 350, n = 0; x > X + 10; x -= 15, n++) { ell(x, 240 + (n % 2) * 6, 3.4, 1.8); fill(`rgba(${LAMP},0.6)`); }
      bowl(lerp(X - 20, 160, give), lerp(Y + 6, 226, give), 1.15, 1); glow(X, Y, 130 * give, 90 * give, GOLD, 0.55 * give); waves((X + 122) / 2, 208, 20, 110, now, ramp(s, 4.4, 6)); mind(X, Y, 8, now, { gold: give });
    },
    woods({ s, now }) {
      sky(0.6); const k = ramp(s, 0, 5.6), more = ramp(s, 5, 7); months(k, 6, 36); hills(200, 0.6); ground(202);
      // 一百年：小树苗长成大林子，火一直没灭，他一直在添柴
      for (const [x, y, z, n] of [[18, 214, 1.5, 1], [78, 206, 1.1, 2], [330, 208, 1.2, 3], [388, 216, 1.55, 4], [-70, 212, 1.3, 5], [-150, 218, 1.6, 6], [470, 210, 1.2, 7], [556, 218, 1.6, 8]]) tree(x, y, z * lerp(0.28, 1, k), now, 0.8, n);
      altar(188, 236, 0.86); for (let n = 0; n < 3; n++) flame(174 + n * 14, 204, 44 + n % 2 * 18, now, n); glow(188, 186, 110, 80, ORA, 0.45); smoke(188, 140, 1, now, 0, 80); wood(116, 250, 1.1); wood(144, 256, 0.9);
      const t = Math.sin(k * 40) * 0.5 + 0.5, X = lerp(132, 152, t); mind(X, 226, 6.5, now, { a: 0.85 }); if (k < 1) seg(X + 6, 224, X + 20, 218, '218,166,128', 1, 3);
      // 边上：片刻的一碗饭，亮过这堆火
      glow(286, 236, 110, 70, GOLD, 0.7 * more); dim(more, () => { bowl(286, 246, 1.5, 1); light(312, 236, 6.5, GOLD, 1); light(260, 232, 8, GOLD, 1); rays(260, 232, 13, 24, now, 1); });
    },
    scale({ s, now }) {
      sky(0.9); hills(250); ground(252);
      // 一杆秤：左边是一整年的祭品，右边只是低头行的一个礼
      const heap = ramp(s, 0.1, 2.8), bow = ramp(s, 3, 6), tilt = lerp(-0.2 * heap, 0.24, bow), px = 200, py = 74, arm = 118;
      shape([[-40, 252], [-22, 120, -44, 4], [-20, 4], [40, 34, 200, 22], [330, 14, 430, 30], [330, 34, 200, 40], [40, 54, -8, 60], [-14, 160, 2, 252]]); g.closePath(); fill('#2b2a38'); ink(PALE, 0.8, 1.3); for (const [x, y] of [[60, 22], [110, 14], [300, 12], [352, 12], [400, 22], [250, 14], [150, 12]]) for (let m = 0; m < 4; m++) { ell(x + (m - 1.5) * 11, y + (m % 2) * 9 - 6, 9, 5, m); fill('#1c3340'); ink(LEAF, 0.85, 1); } seg(px, 34, px, py, PALE, 1, 2.4); ring(px, py - 5, 4, GOLD, 1, 1.6);
      at(px, py, tilt, () => { shape([[-arm - 6, 0], [0, -9, arm + 6, 0], [0, 6, -arm - 6, 0]]); g.closePath(); fill('#4a3a24'); ink(GOLD, 1, 1.5); });
      const end = (e) => [px + Math.cos(tilt) * arm * e, py + Math.sin(tilt) * arm * e], pan = (x, y) => { for (const d of [-32, 0, 32]) seg(x, y, x + d, y + 84, PALE, 0.75, 1); shape([[x - 36, y + 84], [x - 22, y + 100, x, y + 100], [x + 22, y + 100, x + 36, y + 84]]); g.closePath(); fill('#22304f'); ink(GOLD, 1, 1.4); };
      const [ax, ay] = end(-1), [bx, by] = end(1);
      dim(1, () => { const n0 = Math.floor(heap * 9); [[-20, 0, 'jar'], [18, 0, 'jar'], [-2, 0, 'grain'], [-26, -4, 'coin'], [26, -5, 'coin'], [-10, -24, 'jar'], [11, -24, 'jar'], [0, -46, 'jar'], [2, -20, 'coin']].forEach(([dx, dy, w], n) => { if (n >= n0) return; const x = ax + dx, y = ay + 84 + dy; if (w === 'jar') K.jar(x, y, 25, 1); else if (w === 'grain') { shape([[x - 16, y], [x, y - 24, x + 16, y]]); g.closePath(); fill('#8a6f3a'); ink('255,226,158', 1, 1); } else for (let m = 0; m < 3; m++) coin(x + (m - 1) * 6, y - 3 - (m % 2) * 5, 4.4, m, 1); }); });
      pan(ax, ay); pan(bx, by); const low = 14 * ramp(s, 3.2, 4.6); glow(bx, by + 60, 90, 80, GOLD, 0.5 * bow); light(bx + 20, by + 62, 8, GOLD, bow); rays(bx + 20, by + 62, 13, 22, now, bow); mind(bx - 14, by + 58 + low, 6.4, now, { gold: bow, a: ramp(s, 2.6, 3.4) });
    },
    elder({ s, now }) {
      sky(1); hills(214); ground(216); seat(48, 222, 32); glow(48, 192, 80, 70, WHITE, 0.3); light(48, 192, 10, WHITE, 1); stick(68, 224, 40, 1, 0.22);
      const bow = Math.sin(Math.PI * cl(s / 2.4)) * 16, X = 106, Y = 200; mind(X, Y + bow, 7.5, now, { gold: ramp(s, 1.4, 3.4) }); if (bow > 1) { g.beginPath(); g.arc(X, Y, 14, 0.4, 1.4); ink(LAMP, bow / 20, 1); }
      // 四样：越长越高的树、开起来的莲花、结满的果子、越长越粗的树干
      const k = (n) => ramp(s, 1.6 + n * 0.8, 4 + n * 0.8), row = [[152, 232], [206, 238], [264, 232], [334, 236]];
      row.forEach(([x, y], n) => { glow(x, y - 30 * k(n), 44, 60, GOLD, 0.3 * k(n)); ell(x, y, 17, 3.6); fill('#0c142a'); ink(PALE, 0.5, 0.8); });
      { const h = 8 + 112 * k(0); K.palm(152, 232, h, 1); }
      { const q = k(1), y = 238 - 44 * q; seg(206, 238, 206, y, LEAF, 1, 2); for (let n = -3; n <= 3; n++) at(206, y, n * 0.42 * q, () => { shape([[0, 0], [-7, -14, 0, -10 - 24 * q], [7, -14, 0, 0]]); g.closePath(); fill('#6b3b57'); ink('255,190,214', 1, 1.2); }); }
      { const q = k(2); at(264, 232, 0, () => { g.scale(0.25 + 0.6 * q, 0.25 + 0.6 * q); tree(0, 0, 1, now, 1, 1); for (const [fx, fy] of [[-34, -60], [-20, -52], [-10, -76], [8, -58], [22, -56], [36, -64], [14, -86], [-14, -96], [28, -84]]) { ell(fx, fy, 5.4 * q, 6.4 * q); fill('#d88a3c'); ink('255,226,158', 1, 1); } }); }
      { const q = k(3), w = 4 + 19 * q, h = 20 + 62 * q; shape([[334 - w * 1.5, 236], [334 - w * 0.8, 236 - h * 0.5, 334 - w * 0.9, 236 - h], [334 + w * 0.9, 236 - h], [334 + w * 0.8, 236 - h * 0.5, 334 + w * 1.5, 236]]); g.closePath(); fill('#4a3a34'); ink(ORA, 1, 1.5); for (let n = -3; n <= 3; n++) seg(334 + n * w * 0.24, 236 - h * 0.92, 334 + n * w * 0.36, 234, ORA, 0.5, 1); for (const [dx, dy, r] of [[-20, 6, 22], [20, 8, 22], [0, -6, 26]]) { ell(334 + dx * (0.4 + 0.6 * q), 236 - h - dy * q, r * (0.4 + 0.6 * q), r * 0.7 * (0.4 + 0.6 * q)); fill('#1c3340'); ink(LEAF, 0.95, 1.1); } }
    },

    drift({ s, now }) {
      sky(0.8); hills(200, 0.6); ground(202); const k = ramp(s, 0, 6.6); years(k, 1);
      // 一百年东跑西撞：红的在四周扯着他，走过的路乱成一团
      const at0 = (t) => [200 + Math.sin(t * 9.1) * 120 + Math.sin(t * 23) * 34, 196 + Math.cos(t * 12.7) * 30 + Math.sin(t * 31) * 12], pts = []; for (let t = 0; t <= k; t += 0.004) pts.push(at0(t));
      if (pts.length > 1) { path(pts); ink(PALE, 0.55, 1.3); } const [x, y] = at0(k); [[86, 154], [318, 158], [70, 240], [334, 240]].forEach(([ax, ay], n) => { glow(ax, ay, 40, 34, RED, 0.4); flares(ax, ay, 5, 9, 0.8, now + n, RED, 9); light(ax, ay, 4.6, RED, 0.9); path(curve(ax, ay, (ax + x) / 2, (ay + y) / 2 - 16, x, y)); ink(RED, 0.45 + 0.3 * Math.sin(now * 2 + n * 2), 1.2); });
      mind(x + Math.sin(now * 12) * 2, y + Math.cos(now * 10) * 2, 7.5, now, { red: 0.35 });
    },
    still({ s, now }) {
      sky(1); day(ramp(s, 0, 6.6), now); hills(214); ground(216); grass(226, 280, 60); tree(200, 222, 1.8, now, 1); seat(200, 218, 34); glow(200, 190, 130, 90, GOLD, 0.55); waves(200, 190, 24, 130, now, 1); mind(200, 190, 10, now, { gold: 1 }); rays(200, 190, 17, 28, now, 1);
    },
    wise({ s, now }) {
      const lit = ramp(s, 3.6, 5.6), k = ramp(s, 0, 3.2); sky(0.4 + 0.6 * lit); years(k, 1 - lit); day(ramp(s, 3.6, 7.4), now); hills(170); ground(172);
      // 同一条路：先是看不见，在坑和石头中间撞来撞去；亮了，路就在脚下
      let way; dim(0.12 + 0.88 * lit, () => { way = D.road(306, 173, 96, 300, 3, 34, { bend: 26, c: '#4a4238', edge: GOLD, a: 0.9 }); });
      dim(0.3 + 0.7 * lit, () => { for (const [x, y, w] of [[104, 208, 30], [296, 240, 36]]) { ell(x, y, w, w * 0.32); fill('#050912'); ink(LAMP, 0.9, 1.2); ell(x, y + 4, w * 0.8, w * 0.2); ink(PALE, 0.4, 0.7); } for (const [x, y, r] of [[222, 256, 13], [350, 206, 12], [44, 226, 11], [196, 190, 8]]) { path([[x - r, y], [x - r * 0.7, y - r], [x + r * 0.3, y - r * 1.2], [x + r, y - r * 0.4], [x + r * 0.9, y]]); g.closePath(); fill('#2a3658'); ink(LAMP, 0.9, 1.1); } tree(366, 190, 0.9, now, lit); tree(30, 190, 0.8, now, lit, 1); });
      const bx = 176 + Math.sin(k * 22) * 46, by = 226 + Math.sin(k * 31) * 13, w = ramp(s, 4.6, 7.2), [wx, wy] = way(lerp(0.66, 0.24, w)), x = lerp(bx, wx, lit), y = lerp(by, wy - 6, lit); glow(x, y, 260 * lit, 130 * lit, GOLD, 0.45 * lit); if (lit < 0.2) for (let m = 0; m < 3; m++) seg(x + 10, y - 6 + m * 5, x + 17, y - 9 + m * 8, LAMP, 0.7 * Math.abs(Math.sin(now * 3)), 1.2); mind(x, y, 7.5 + 2 * lit, now, { gold: lit, a: 0.8 + 0.2 * lit }); rays(x, y, 14, 28, now, lit);
    },
    climb({ s, now }) {
      const up = ramp(s, 3.4, 4.2), go = ramp(s, 3.8, 7.2), k = ramp(s, 0, 3.2); sky(0.5 + 0.5 * up); years(k, 1 - up); day(ramp(s, 3.6, 7.4), now); hills(236, 0.6); ground(238);
      const H = (x) => 238 - 132 * ease((x - 130) / 190), pts = []; for (let x = L; x <= R; x += 6) pts.push([x, H(x)]); path(pts); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#1a2645'); path(pts); ink(LAMP, 0.95, 1.6); for (let n = 1; n < 7; n++) { path(pts.map(([x, y]) => [x + n * 5, Math.min(238, y + n * n * 3 + 4)])); ink(PALE, 0.26, 0.7); }
      for (const [x, k] of [[398, 0.8], [470, 1.1], [540, 0.9]]) tree(x, H(x) + 3, k, now, 0.5 + 0.5 * up, x); for (const [x, r] of [[168, 7], [206, 9], [262, 8], [292, 6]]) { const y = H(x) + 14; path([[x - r, y], [x - r * 0.6, y - r], [x + r * 0.4, y - r * 1.2], [x + r, y]]); g.closePath(); fill('#2a3658'); ink(LAMP, 0.7, 1); }
      // 躺了一百年，草长得把他盖住了；另一个站起来，一步一步上去
      const lie = 1 - up; for (let n = 0; n < 26; n++) { const x = 44 + n * 2.9, h = (12 + RND[n][0] * 34) * lerp(0.25, 1, k), w = Math.sin(now + n) * 2; shape([[x, 246], [x + 2, 246 - h * 0.6, x + (RND[n][1] - 0.5) * 16 + w, 246 - h]]); ink(LEAF, 0.85, 1.3); }
      light(80, 236, 6.4, LAMP, lerp(0.75, 0.3, k) * lerp(1, 0.6, up)); ell(80, 244, 18, 3.4); fill('rgba(4,7,16,0.7)');
      if (up > 0.01) { const X = lerp(116, 300, go), Y = H(X) - 12; for (let x = 116, n = 0; x < X - 8; x += 13, n++) { ell(x, H(x) + 5 + (n % 2) * 4, 3.4, 1.9, -0.5); fill(`rgba(${GOLD},0.95)`); } glow(X, Y, 110, 90, GOLD, 0.5 * up); for (let m = 1; m < 4; m++) seg(X - m * 7 - 5, Y + m * 5 + 2, X - m * 7 - 11, Y + m * 5 + 6, GOLD, (1 - m * 0.2) * up * (go < 1 ? 1 : 0.4), 1.6); mind(X, Y, 8.5, now, { gold: 1, a: up }); }
    },
    rise({ s, now }) {
      const see = ramp(s, 3.4, 5), k = ramp(s, 0, 3); sky(0.6 + 0.4 * see); years(k, 1 - see); day(ramp(s, 3.6, 7.4), now); hills(178, 0.7); ground(180);
      // 花苞、盛开、垂下、散成种子，又是花苞：一直在来，一直在去
      dim(0.22 + 0.78 * see, () => { for (let n = -6; n < 15; n++) { const x = 18 + n * 52, t = mod(n * 0.2 + now * 0.07, 1), open = ramp(t, 0.12, 0.4), fade = ramp(t, 0.58, 0.8), out = ramp(t, 0.8, 0.98), h = 62 * ramp(t, 0, 0.3) * (1 - 0.45 * fade), y0 = 262 - (n % 2 ? 14 : 0), bend = fade * 20; shape([[x, y0], [x, y0 - h * 0.7, x + bend, y0 - h]]); ink(LEAF, 1 - out, 2); for (let m = 0; m < 9; m++) { const a = -Math.PI / 2 + (m - 4) * 0.36 * lerp(0.25, 1.05, open) + fade * 1.4; at(x + bend, y0 - h, a, () => { shape([[0, 0], [10, -5, 19 * ramp(t, 0.05, 0.4) + 3, 0], [10, 5, 0, 0]]); g.closePath(); fill(`rgba(150,84,110,${0.8 * (1 - fade * 0.6) * (1 - out)})`); ink(fade > 0.5 ? '190,150,120' : '255,190,214', 1 - out, 1); }); } if (fade > 0.05) for (let m = 0; m < 5; m++) { const q = mod(now * 0.2 + m * 0.2, 1); ell(x + bend + (RND[m + n + 9][0] - 0.5) * 34, y0 - h + 14 + q * h, 2.4, 1.6, m); fill(`rgba(255,200,214,${fade * (1 - q)})`); } } });
      // 每一处都看得见：视线一条条连过去
      const X = 200, Y = 152; glow(X, Y, 240 * see, 110 * see, GOLD, 0.4 * see); for (let n = -1; n < 8; n++) { const x = 18 + n * 52; g.save(); g.setLineDash([2, 5]); seg(X + (x - X) * 0.1, Y + 12, x, 204 - (n % 2 ? 14 : 0), GOLD, 0.7 * see, 1); g.restore(); }
      mind(X, Y, 8 + see, now, { gold: see, a: 0.7 + 0.3 * see }); rays(X, Y, 14, 26, now, see);
    },
    shore({ s, now }) {
      const see = ramp(s, 3.2, 5.4), k = ramp(s, 0, 3); sky(0.7); years(k, 1 - see); day(ramp(s, 3.4, 7.4) * 0.999, now);
      // 近处这一岸：灯一盏盏亮了又灭。对岸那一片光从来不灭
      hills(136, 0.7); g.fillStyle = '#0e1730'; g.fillRect(L, 138, R - L, 60); glow(290, 146, 330, 44, GOLD, 0.95 * see); seg(L, 138, R, 138, see > 0.3 ? GOLD : PALE, 0.4 + 0.6 * see, 1.6); for (let n = 0; n < 9; n++) { const w = 200 + n * 18; seg(290 - w + Math.sin(now + n) * 8, 146 + n * 5.4, 290 + w + Math.sin(now + n) * 8, 146 + n * 5.4, see > 0.3 ? GOLD : PALE, 0.16 + 0.4 * see * (1 - n * 0.08), 1); } glow(290, 122, 240, 46, '255,236,190', 0.5 * see);
      ground(196); for (const [x, y, q, w] of LIVES.concat(LIVES.map(([x, y, q, w]) => [x + 520, y, w, q]))) { if (y < 204 || Math.hypot(x - 200, y - 226) < 34) continue; const t = mod(now * 0.16 + q, 1), a = Math.sin(Math.PI * cl(t / 0.62)); light(x, y, 3.4, LAMP, a); ring(x, y, 4, PALE, 0.5 * (1 - a), 0.8); }
      const X = 200, Y = 226; if (see > 0) { path(part(curve(X, Y - 10, 230, 176, 290, 140), see)); ink(GOLD, 0.95, 2); } glow(X, Y, 120, 70, GOLD, 0.5 * see); mind(X, Y, 8, now, { gold: see, a: 0.75 + 0.25 * see });
    },
    peak({ s, now }) {
      const see = ramp(s, 3.2, 5.6), k = ramp(s, 0, 3); sky(0.7 + 0.3 * see); years(k, 1 - see); hills(236); ground(238);
      const M = [[-20, 238], [58, 186], [86, 176], [128, 118], [150, 108], [200, 34], [236, 88], [262, 98], [306, 158], [340, 176], [420, 238]];
      glow(200, 44, 210, 170, GOLD, 0.75 * see); path(M); g.closePath(); fill('#1d2947'); path(M); ink(see > 0.5 ? GOLD : LAMP, 0.95, 1.7); for (const f of [[[200, 34], [184, 100], [206, 160], [190, 238]], [[128, 118], [138, 166], [120, 238]], [[262, 98], [252, 160], [276, 238]], [[58, 186], [70, 238]], [[340, 176], [326, 238]]]) { path(f); ink(PALE, 0.7, 1.1); for (let n = 1; n < f.length; n++) for (let m = 0; m < 7; m++) { const q = m / 7, x = lerp(f[n - 1][0], f[n][0], q), y = lerp(f[n - 1][1], f[n][1], q); seg(x, y, x + 13, y + 9, PALE, 0.3, 0.7); } }
      light(200, 32, 10 * see + 0.1, GOLD, see); rays(200, 32, 18, 52, now, see, GOLD, 26); for (let n = 0; n < 7; n++) seg(200, 46, 200 + (n - 3) * 26, 46 + 150 * ramp(s, 4.4 + n * 0.1, 6.4), GOLD, 0.28 * see, 1.4);
      for (const [x, y, w] of [[96, 96, 74], [310, 100, 78], [170, 62, 78], [246, 74, 74], [200, 124, 88], [-60, 90, 90], [470, 84, 90]]) { const e = x < 200 ? -1 : 1; cloud(x + e * 210 * see + Math.sin(now * 0.3 + x) * 5, y, w, 1 - see * 0.35); }
      mind(96, 224, 7.5, now, { gold: ramp(s, 5, 6.6), a: 0.8 }); if (see > 0.5) { g.save(); g.setLineDash([3, 6]); seg(102, 214, 190, 46, GOLD, 0.8 * ramp(s, 5, 6.4), 1.2); g.restore(); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
