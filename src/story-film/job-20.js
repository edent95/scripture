// 《约伯记》第 20 章的画面：琐法说恶人的下场。恶人从头到尾是同一点红光；死了只剩一圈暗的光。
// 财富画成碎银和金块（那时没有铸的钱币）。共用的画法在 job-19.js 的 jobMore。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { ASH, ELIPHAZ, HOLY, RED } from './job-kit.js';
import { BRICK, CLAYLINE, DARK, LEAF, RND, jobMore, mod } from './job-19.js';

export const BEATS = [
  { at: '我的心思催我回答', set: 'talk', dur: 5, p: {} },
  { at: '快乐只有一眨眼', set: 'blink', dur: 6.5, p: {} },
  { at: '头碰到云', set: 'high', dur: 8, p: {} },
  { at: '像梦一样飞走', set: 'dream', dur: 7, p: {} },
  { at: '把他的财产还回去', set: 'giveback', dur: 7, p: {} },
  { at: '青春的力气', set: 'dust', dur: 7, p: {} },
  { at: '藏在舌头底下', set: 'jar', dur: 6, p: { sweet: 1 } },
  { at: '成了眼镜蛇的毒汁', set: 'jar', dur: 7, p: { sweet: 1, turn: 1 } },
  { at: '又要吐出来', set: 'spew', dur: 8, p: {} },
  { at: '毒蛇的舌头', set: 'cobra', dur: 6.5, p: {} },
  { at: '流着蜂蜜和奶油的江河', set: 'rivers', dur: 6.5, p: {} },
  { at: '他抢了房子', set: 'seize', dur: 7, p: {} },
  { at: '从来不知道满足', set: 'greed', dur: 7, p: {} },
  { at: '所有受苦的人都要伸手', set: 'straits', dur: 7, p: {} },
  { at: '像下雨一样降在他身上', set: 'rain', dur: 7, p: {} },
  { at: '铜弓又把他射穿', set: 'bow', dur: 6.5, p: { hit: 1 } },
  { at: '他把箭一拔', set: 'bow', dur: 6, p: { hit: 1, out: 1 } },
  { at: '没有人吹的火', set: 'fire', dur: 7.5, p: {} },
  { at: '天要揭露他的罪孽', set: 'witness', dur: 7.5, p: {} },
  { at: '像水一样流光', set: 'flood', dur: 7, p: {} },
  { at: '从上帝那里得到的份', set: 'portion', dur: 6.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { jar: { sweet: 0, turn: 0 }, bow: { hit: 0, out: 0 } }[b.set] ?? {}]));
const VENOM = '150,214,120';

const sets = (K) => {
  const { g, at, ell, fill, ink, light, path, ring, seg, jar } = K;
  const { wild, box, wall, flat, sword, fire, beam, dashes, glow, bez, part, along, soul, circle, above, tent, below, bigtree, bowl, lump, hoard, sack, heap, dim } = jobMore(K);
  /** 立起来的眼镜蛇：盘着的身子在 (x, y)，高 h */
  const cobra = (x, y, h, now, { a = 1, lean = 0, c = VENOM } = {}) => at(x, y, 0, () => dim(a, () => { const k = h / 100; g.scale(k, k); for (let n = 0; n < 3; n++) { ell(4 - n * 3, -5 - n * 8, 40 - n * 8, 9.5 - n); fill('#33502f'); ink(c, 0.95, 1.4); for (let q = -4; q <= 4; q++) seg(4 - n * 3 + q * (8 - n * 1.6), -1 - n * 8, 6 - n * 3 + q * (8 - n * 1.6), 3 - n * 8 - Math.abs(q) * 0.6, c, 0.5, 0.8); } const s = Math.sin(now * 1.4) * 3 + lean; const X = (u) => Math.sin(u * 3) * 6 + s * u;
    g.beginPath(); g.moveTo(-9, -24); g.bezierCurveTo(-10, -44, -26 + s * 0.6, -58, -20 + s, -80); g.quadraticCurveTo(-14 + s, -94, X(1), -100); g.quadraticCurveTo(14 + s, -94, 20 + s, -80); g.bezierCurveTo(26 + s * 0.6, -58, 9, -44, 10, -24); g.closePath(); fill('#3a5a34'); ink(c, 1, 1.6); for (let n = 0; n < 9; n++) { const y = -30 - n * 6.6, w = n < 3 ? 6 : 5; g.beginPath(); g.moveTo(-w + s * n / 9, y); g.quadraticCurveTo(s * n / 9, y + 3, w + s * n / 9, y); ink(c, 0.65, 1); } ell(s + 1, -96, 9, 6.5); fill('#2c4629'); ink(c, 1, 1.4); const t = 5 + 5 * Math.abs(Math.sin(now * 3)); path([[s + 1, -90], [s + 1, -90 + t]]); ink(RED, 1, 1.3); path([[s - 2, -87 + t], [s + 1, -90 + t], [s + 4, -87 + t]]); ink(RED, 1, 1.1); }));
  /** 大陶罐的外形：底在原点，高 150 */
  const shape = (m = 0) => { g.beginPath(); g.moveTo(-24 + m, -150); g.lineTo(-20 + m, -122); g.bezierCurveTo(-78 + m, -104, -74 + m, -22, -26 + m, -m); g.lineTo(26 - m, -m); g.bezierCurveTo(74 - m, -22, 78 - m, -104, 20 - m, -122); g.lineTo(24 - m, -150); g.closePath(); };
  const bigjar = () => { shape(); fill('#6a4c38'); ink(CLAYLINE, 1, 2); shape(7); fill('#0c1122'); ink(CLAYLINE, 0.6, 1); };
  const people = (now, P, r = 5, c = LAMP, a = 1) => P.forEach(([x, y]) => soul(x, y, r, c, now, { a }));

  return {
    talk({ now }) { K.sky(0.9); K.hills(214, L, R, 0.7); circle(now, { who: 4 }); },
    blink({ s, now }) {
      const F = 206, up = ramp(s, 0.5, 1.4) * (1 - ramp(s, 2.2, 3.4)), gone = ramp(s, 2.4, 3.6); wild(F, { clear: 1 });
      // 欢呼一下子亮起来，一下子就没了；山和星星还是原来的样子
      glow(200, 190, 190 * up, 130 * up, RED, 0.75 * up); for (let n = 0; n < 22; n++) { const t = -Math.PI * (n + 0.5) / 22, r = 24 + up * (70 + (n % 3) * 18); if (up > 0.02) seg(200 + Math.cos(t) * 20, 196 + Math.sin(t) * 20, 200 + Math.cos(t) * r, 196 + Math.sin(t) * r, n % 2 ? RED : ELIPHAZ, up, 1.8); }
      soul(200, 200, 8, RED, now, { a: 1 - gone }); ring(200, 200, 7, ASH, 0.75 * gone, 1.3); for (const e of [-1, 1]) for (let n = 0; n < 2; n++) bowl(200 + e * (28 + n * 22), 217 + n * 5, 7, 0.7 * (1 - gone), '#e6d3a0', gone * e * 1.9); for (let n = 0; n < 4; n++) { const P = []; for (let u = 0; u < 1; u += 0.1) P.push([194 + n * 4 + Math.sin(u * 6 + now + n) * 4 * u, 190 - u * (30 + n * 9)]); path(P); ink(ASH, 0.45 * gone, 1.1); }
    },
    high({ s, now }) {
      const F = 214, k = ramp(s, 0.3, 3.2), gone = ramp(s, 4, 6); wild(F); K.clouds(0.95); const y = lerp(200, 46, k);
      dim(1 - gone, () => { const q = g.createLinearGradient(0, y, 0, F); q.addColorStop(0, `rgba(${RED},0.7)`); q.addColorStop(1, `rgba(${RED},0.08)`); path([[196, y], [204, y], [214, F], [186, F]]); g.closePath(); g.fillStyle = q; g.fill(); }); soul(200, y, 9.5, RED, now, { a: 1 - gone });
      if (gone > 0.02) { g.save(); g.setLineDash([3, 5]); ring(200, 46, 12, ASH, 0.8 * gone, 1.3); seg(200, 62, 200, F, ASH, 0.4 * gone, 1); g.setLineDash([]); g.restore(); for (let n = 0; n < 26; n++) { const [a, b, c] = RND[n + 30], u = cl(gone * 1.2 - b * 0.3); ell(200 + (a - 0.5) * (14 + u * 50), lerp(46 + b * 150, F + 8, u * 0.8 + 0.2 * b), 1 + c, 1); fill(`rgba(${ASH},${0.6 * gone})`); } }
      // 地上见过他的人四处找
      for (const [n, [x, q]] of [[92, 222], [134, 234], [262, 232], [306, 221], [40, 236], [358, 238]].entries()) { const d = Math.sin(now * 0.9 + n * 1.7) * 7 * gone; soul(x + d, q, 5, LAMP, now); if (gone > 0.3) { g.beginPath(); g.arc(x + d, q, 13, -Math.PI / 2 - 0.6 + Math.sin(now + n) * 0.7, -Math.PI / 2 + 0.6 + Math.sin(now + n) * 0.7); ink(LAMP, 0.8 * gone, 1.3); } }
    },
    dream({ s, now }) {
      const F = 208, k = ramp(s, 0.8, 5.6); wild(F); flat(118, F + 6, 108, 78, 1 - ramp(s, 2, 4)); for (const [x, w, h] of [[-40, 74, 52], [-170, 84, 60], [-310, 70, 50], [460, 80, 56], [590, 70, 48], [730, 86, 62]]) flat(x, F + 5, w, h, 0); jar(188, F + 10, 22);
      // 从门口飘出去，越飘越散，散进夜里
      const P = [...bez(128, 194, 178, 200, 210, 158, 18), ...bez(213, 152, 238, 96, 292, 104, 18), ...bez(298, 104, 340, 104, 334, 48, 18)]; for (let m = 0; m < 5; m++) { const Q = part(P, k).map(([x, y], n) => [x + Math.sin(n * 0.3 + now * 1.1 + m * 1.4) * n * 0.16, y + Math.cos(n * 0.27 + now + m) * n * 0.16]); path(Q); ink(m % 2 ? RED : '240,170,160', 0.55 - m * 0.07, 2 - m * 0.25); }
      const [x, y] = along(P, k); for (let n = 0; n < 16; n++) { const [a, b, c] = RND[n + 77]; ell(x + (a - 0.5) * 60 * k, y + (b - 0.5) * 46 * k, 1 + c, 1 + c); fill(`rgba(240,170,160,${0.6 * k})`); } soul(x, y, lerp(8, 5, k), RED, now, { a: 1 - 0.75 * k });
    },
    giveback({ s, now }) {
      const F = 200, k = ramp(s, 0.6, 5.8); wild(F); flat(66, F + 6, 104, 84, 0.8 * (1 - 0.6 * k)); for (const [x, y, w] of [[270, 206, 25], [336, 214, 28], [298, 246, 30], [470, 212, 28], [600, 220, 30], [730, 212, 28], [-80, 214, 24], [-210, 220, 28], [-350, 214, 26]]) tent(x, y, w, x > 200 ? k : 0.3);
      hoard(104, 240, 40, 1 - 0.8 * k); soul(48, 226, 7.5, RED, now, { a: lerp(1, 0.7, k) });
      for (const [n, [x, y]] of [[252, 212], [306, 220], [262, 250], [336, 252]].entries()) { const P = bez(112, 224, (112 + x) / 2, 130 + n * 14, x, y - 4, 26), q = cl(k * 1.6 - n * 0.2); dashes(P, q, GOLD, 0.4); for (let m = 0; m < 3; m++) { const u = cl(q - m * 0.12); if (u > 0.02) lump(...along(P, u), 4.2, n * 3 + m, m % 2 === 0); } soul(x + 13, y + 6, 5, LAMP, now); }
      // 他的儿女到穷人跟前低下来
      for (const [n, [x, y]] of [[226, 226], [232, 246]].entries()) soul(lerp(120, x, cl(k * 1.4)), lerp(222, y, cl(k * 1.4)) + Math.abs(Math.sin(now * 1.6 + n)) * 2.5, 4, RED, now);
    },
    dust({ s, now }) {
      const F = 150, k = ramp(s, 1.6, 5); K.sky(0.9); K.hills(F, L, R, 0.8); below(F, now, 1, 26); for (let n = 0; n < 110; n++) { const [a, b, c] = RND[n + 140]; ell(L + a * (R - L), F + 3 + b * b * 16, 1 + c, 0.8); fill(`rgba(${CLAYLINE},0.45)`); }
      const y = lerp(128, 214, k), v = 1 - k; glow(200, y, lerp(90, 40, k), lerp(80, 14, k), RED, lerp(0.7, 0.35, k)); for (let n = 0; n < 12; n++) { const t = n / 12 * TAU + now * 0.5 * v, r = 26 + 7 * Math.sin(now * 5 + n * 2) * v; if (v > 0.03) seg(200 + Math.cos(t) * 14, y + Math.sin(t) * 14, 200 + Math.cos(t) * r, y + Math.sin(t) * r, RED, v, 2); }
      soul(200, y, 9, RED, now, { a: v }); ring(200, y, 8, RED, 0.85 * k, 1.5); for (let n = 0; n < 22; n++) { const [a, b, c] = RND[n + 11], u = mod(now * 0.15 + b, 1); ell(172 + a * 56, lerp(F, y - 14, u), 1 + c, 1); fill(`rgba(${CLAYLINE},${0.7 * k * Math.sin(Math.PI * u)})`); }
    },
    jar({ now, p }) {
      const F = 216; wild(F); at(200, F + 6, 0, () => { g.scale(1.14, 1.14); bigjar(); g.save(); shape(7); g.clip();
        const t = p.turn, y = lerp(lerp(-190, -134, p.sweet), -36, cl(t * 2.4)), sweet = 1 - cl(t * 2.4 - 0.8); 
        if (t > 0.25) { const q = cl(t * 1.6 - 0.4), top = -4 - 34 * q; path([[-80, 2], [-80, top], ...Array.from({ length: 21 }, (_, n) => [-80 + n * 8, top + Math.sin(n * 0.9 + now * 2) * 1.6]), [80, 2]]); g.closePath(); fill(`rgba(70,120,60,0.9)`); path(Array.from({ length: 21 }, (_, n) => [-80 + n * 8, top + Math.sin(n * 0.9 + now * 2) * 1.6])); ink(VENOM, q, 1.6); glow(0, -40, 80, 60, VENOM, 0.6 * q); for (let n = 0; n < 7; n++) { const u = mod(now * 0.3 + n / 7, 1); ring(-34 + n * 11, lerp(-4, top, u), 2.4, VENOM, 0.8 * q * (1 - u * 0.5), 1); } cobra(0, -12, 88 * q, now, { a: q }); }
        g.restore(); if (sweet > 0.02) { glow(0, y, 52, 44, GOLD, 0.8 * sweet); dim(sweet, () => { g.beginPath(); g.moveTo(0, y - 15); g.quadraticCurveTo(13, y, 9, y + 8); g.quadraticCurveTo(0, y + 16, -9, y + 8); g.quadraticCurveTo(-13, y, 0, y - 15); fill('#e0a83c'); ink('255,236,180', 1, 1.6); g.beginPath(); g.arc(0, y + 2, 5.4, 2, 3.4); ink('255,248,220', 1, 1.6); }); }
      }); soul(92, F + 8, 7, RED, now); jar(318, F + 12, 34); jar(344, F + 14, 24);
    },
    spew({ s, now }) {
      const F = 214, inn = ramp(s, 0.2, 2.4), t = ramp(s, 2.8, 4.2), o = ramp(s, 4, 7); wild(F); above(0.85 * t, 130, 214);
      for (let n = 0; n < 24; n++) { const u = cl(inn * 1.7 - n * 0.03); if (u > 0 && u < 1 && o < 0.01) { const [a] = RND[n]; lump(130 + (a - 0.5) * 90 * (1 - u), lerp(20, 80, u * u), 5, n, n % 3 === 0); } }
      at(lerp(130, 112, t), F + 4, 1.12 * t, () => { bigjar(); g.save(); shape(7); g.clip(); const left = inn * (1 - o * 0.95); for (let n = 0; n < 40 * left; n++) { const [a] = RND[n + 50]; lump(-46 + (n % 9) * 11.6, -8 - Math.floor(n / 9) * 13 - a * 4, 6.6, n, n % 3 === 0); } g.restore(); });
      for (let n = 0; n < 34; n++) { const [a, b, c] = RND[n + 200], u = cl(o * 1.9 - n * 0.026), X = 262 + (a + b - 0.9) * 74, Y = F + 14 + c * 12 - Math.max(0, 16 - Math.abs(X - 272) * 0.4) * (n % 3) * 0.5; if (u > 0) { lump(lerp(244, X, u), lerp(154, Y, u * u) - Math.sin(Math.PI * u) * 20, 6, n, n % 3 === 0); } } soul(56, F + 14, 7, RED, now, { a: lerp(1, 0.6, o) });
    },
    cobra({ s, now }) {
      const F = 206, k = ramp(s, 0.5, 3), hit = ramp(s, 3.6, 5.4); wild(F, { clear: 0.75 }); glow(140, 130, 130, 110, VENOM, 0.3 * k); cobra(138, F + 16, 156 * k, now, { lean: hit * 14 });
      const X = 160 + hit * 6; for (let n = 0; n < 7; n++) { const u = mod(now * 0.45 + n / 7, 1); if (hit > 0.1) { const [x, y] = along(bez(X, 78, 210, 80, 262, 198, 20), u); g.beginPath(); g.moveTo(x, y - 5); g.quadraticCurveTo(x + 4, y + 2, x, y + 3.4); g.quadraticCurveTo(x - 4, y + 2, x, y - 5); fill(`rgba(${VENOM},${0.95 * hit})`); } }
      soul(266, 208, 8.5, RED, now, { a: 1 - 0.85 * hit }); ring(266, 208, 9, VENOM, 0.9 * hit, 1.5); glow(266, 208, 46, 34, VENOM, 0.5 * hit);
    },
    rivers({ s, now }) {
      const F = 128, k = ramp(s, 0.3, 4); wild(F, { n: 40 });
      // 右边两条河：蜂蜜的金、奶油的白；大石壁挡在他前面
      g.save(); g.beginPath(); g.rect(176, F, R, 400); g.clip(); g.fillStyle = '#1d3a40'; g.fillRect(176, F, R, 400);
      for (const [x0, c, l, dx] of [[282, '#c98f2e', '255,226,158', 0], [330, '#dccfae', '255,250,235', 62]]) { const A = [], B = []; for (let u = 0; u <= 1.001; u += 0.05) { const w = 4 + u * 27, x = x0 + Math.sin(u * 5 + dx) * 20 * u - u * 44 + dx * u; A.push([x - w, F + u * 170]); B.push([x + w, F + u * 170]); } const Q = part(A, k), W = part(B, k); path([...Q, ...W.reverse()]); g.closePath(); fill(c); path(Q); ink(l, 0.95, 1.4); path(part(B, k)); ink(l, 0.95, 1.4); for (let n = 0; n < 12; n++) { const u = mod(n / 12 + now * 0.05, 1); if (u < k) { const [a, y] = along(A, u), [b] = along(B, u); g.beginPath(); g.moveTo(lerp(a, b, 0.2), y); g.quadraticCurveTo((a + b) / 2, y + 5 * u + 1, lerp(a, b, 0.8), y); ink(l, 0.7, 1); } } }
      g.restore(); for (const [x, y, z] of [[356, 152, 0.42], [246, 146, 0.32], [520, 168, 0.6], [640, 156, 0.5], [760, 176, 0.65]]) bigtree(x, y, z, now, { a: k });
      path([[130, 250], [128, 176], [142, 112], [134, 70], [158, 40], [186, 52], [198, 92], [214, 128], [208, 178], [226, 300], [130, 300]]); g.closePath(); fill('#39415e'); ink(PALE, 0.95, 1.7); for (const P of [[[158, 40], [166, 96], [156, 150], [170, 250]], [[142, 112], [166, 96], [198, 92]], [[128, 176], [156, 150], [208, 178]]]) { path(P); ink(PALE, 0.4, 0.9); }
      soul(76, 206, 8, RED, now); dashes([[88, 202], [126, 190]], ramp(s, 2, 4), RED, 0.8); for (const [x, y] of [[40, 226], [100, 236], [20, 190]]) for (const e of [-1, 0, 1]) seg(x, y, x + e * 5, y - 11, CLAYLINE, 0.6, 1);
    },
    seize({ s, now }) {
      const F = 206, k = ramp(s, 0.6, 3), o = ramp(s, 1.4, 5.4); wild(F); glow(250, 170, 130, 90, RED, 0.4 * k); flat(250, F + 6, 150, 104, 1); if (k > 0.02) { g.globalAlpha = k; box(247, F - 56, 36, 62, 'rgba(226,104,80,0.75)', RED, 1, 1.4); g.globalAlpha = 1; } for (let n = 0; n < 9; n++) seg(330, F + 6 - n * 12, 344, F + 6 - n * 12, CLAYLINE, 0.9, 1.6); seg(330, F + 8, 330, F - 104, CLAYLINE, 0.9, 1.6); seg(344, F + 8, 344, F - 104, CLAYLINE, 0.9, 1.6);
      soul(lerp(380, 265, k), lerp(218, 190, k), 9, RED, now);
      for (const [n, [x, y]] of [[130, 214], [104, 230], [74, 218], [148, 240]].entries()) { soul(lerp(262 - n * 3, x, o), lerp(200, y, o), 5 - n * 0.4, LAMP, now, { a: lerp(1, 0.55, o) }); for (let m = 1; m < 6; m++) if (m / 6 < o) { ell(lerp(256, x, m / 6), lerp(210, y + 8, m / 6), 1.7, 0.9); fill(`rgba(${PALE},0.5)`); } }
      at(110, 250, 0.5 * o, () => dim(o, () => { sack(0, 0, 17); })); at(60, 246, 1.4 * o, () => dim(o, () => jar(0, 0, 18)));
    },
    greed({ s, now }) {
      const F = 190, k = ramp(s, 0.6, 5); wild(F); glow(200, 204, lerp(50, 96, k), lerp(40, 66, k), RED, 0.5);
      // 四周的东西一样样被吸进去，盘子全空了，他还是一个张开的口
      const T = [[70, 208], [112, 234], [152, 252], [250, 252], [292, 234], [332, 208], [96, 188], [306, 186], [-60, 220], [-150, 240], [-270, 214], [470, 220], [580, 240], [700, 214]];
      for (const [n, [x, y]] of T.entries()) { const u = cl(k * 1.9 - (n % 8) * 0.1); bowl(x, y + 5, 13, 0.9 * (1 - cl(u * 5)), ['#e6d3a0', '#c98f2e', '#b8604a'][n % 3], u > 0.5 ? ((n % 2) * 2 - 1) * (u - 0.5) * 2.6 : 0); if (n < 8 && u > 0 && u < 1) for (let m = 0; m < 4; m++) { const q = cl(u * 1.4 - m * 0.12); ell(lerp(x, 200, q), lerp(y - 8, 100, q) - Math.sin(q * 3.14) * 30, 3 * (1 - q * 0.5), 2.4 * (1 - q * 0.5)); fill(['#e6d3a0', '#c98f2e', '#b8604a'][n % 3]); } }
      // 中间一只没有底的罐子：倒进去多少漏掉多少
      at(200, 226, 0, () => { g.scale(0.82, 0.82); bigjar(); path([[-17, 3], [-20, -8], [-8, -5], [-2, -11], [7, -4], [19, -9], [17, 3]]); g.closePath(); fill('#111a33'); path([[-20, -7], [-8, -5], [-2, -11], [7, -4], [19, -8]]); ink(CLAYLINE, 1, 1.4); for (let n = 0; n < 16; n++) { const [a] = RND[n + 9], u = mod(now * 0.5 + n / 16, 1); if (s > 1.4) { ell((a - 0.5) * lerp(24, 22, u), lerp(-146, 12, u * u), 2.6, 2.2); fill(['#e6d3a0', '#c98f2e', '#b8604a'][n % 3]); } } }); soul(258, 170, 7, RED, now);
    },
    straits({ s, now }) {
      const F = 188, k = ramp(s, 0.6, 5); wild(F); hoard(200, 226, 56, 1); sack(142, 230, 30); sack(262, 231, 34); jar(284, 232, 30); soul(200, lerp(170, 176, k), lerp(9, 7, k), RED, now);
      for (let n = 0; n < 16; n++) { const t = (n / 16) * TAU + 0.2, [a] = RND[n + 5], far = [200 + Math.cos(t) * (230 + a * 60), 214 + Math.sin(t) * 74], near = [200 + Math.cos(t) * (100 + a * 10), 208 + Math.sin(t) * 40], x = lerp(far[0], near[0], k), y = Math.max(178, lerp(far[1], near[1], k)); beam(x, y, 200 + Math.cos(t) * 13, 176 + Math.sin(t) * 11, ramp(s, 3 + a, 5.6), LAMP, 0.85, 1.4); soul(x, y, 5.4, LAMP, now); }
    },
    rain({ s, now }) {
      const F = 206, k = ramp(s, 1.2, 3.4); wild(F, { clear: 0.6 }); above(0.6 * k, 200, 190); K.clouds(0.7 * k);
      box(108, 192, 184, 8, '#5a4434', CLAYLINE, 1, 1.2); for (const x of [120, 272]) box(x, 200, 8, 30, '#4a382e', CLAYLINE, 0.8, 1); for (const [n, x] of [128, 158, 240, 270].entries()) bowl(x, 192, 13, 1, ['#e6d3a0', '#b8604a', '#c98f2e', '#e6d3a0'][n]); jar(214, 192, 26); soul(188, 178, 8, RED, now);
      for (let n = 0; n < 110; n++) { const [a, b, c] = RND[n], x = L + a * (R - L) * (n < 50 ? 1 : 0) + (n >= 50 ? 30 + 340 * a - L : 0), u = mod(now * (0.55 + b * 0.3) + c, 1), y = lerp(-60, F + 10 + b * 30, u); if (n >= 50 || Math.abs(x - 200) > 170) { seg(x, y, x - 1.6, y - 17 - b * 9, c > 0.5 ? RED : ELIPHAZ, 0.9 * k, 1.9); light(x, y, 1.8, ELIPHAZ, 0.8 * k); } }
      for (const [n, x] of [128, 158, 240, 270].entries()) fire(x, 184, 14, 24 * ramp(s, 3 + n * 0.3, 5.4), now, 1); fire(188, 176, 18, 30 * ramp(s, 4, 6.4), now, 0.8);
    },
    bow({ s, now, p }) {
      const F = 206; wild(F, { clear: 0.75 }); const d = cl(p.hit * 1.7), h = cl(p.hit * 2.6 - 1.6), o = p.out; sword(lerp(70, 92, d), F + 12, 120, { rot: -0.5 + d * 0.16 }); const X = lerp(96, 182, d), Y = 190;
      dashes([[104, 196], [168, 192]], d, RED, 0.7);
      // 右边一张铜弓，弦松开，箭已经穿过去
      const pull = 1 - cl(h * 5); at(338, 150, -0.28, () => { g.beginPath(); g.moveTo(16, -62); g.quadraticCurveTo(4, -50, -8, -30); g.quadraticCurveTo(-22, 0, -8, 30); g.quadraticCurveTo(4, 50, 16, 62); ink('206,140,70', 1, 5); g.beginPath(); g.moveTo(16, -62); g.quadraticCurveTo(4, -50, -8, -30); g.quadraticCurveTo(-22, 0, -8, 30); g.quadraticCurveTo(4, 50, 16, 62); ink('255,214,150', 0.9, 1); path([[16, -62], [16 + 24 * pull, 0], [16, 62]]); ink(LAMP, 0.95, 1.1); });
      const arrow = (x, y, rot, a = 1) => at(x, y, rot, () => dim(a, () => { seg(0, 0, 84, 0, CLAYLINE, 1, 2.2); path([[-14, 0], [2, -5.5], [-1, 0], [2, 5.5]]); g.closePath(); fill('#c9ced8'); ink('255,250,235', 1, 1.1); for (let n = 0; n < 4; n++) for (const e of [-1, 1]) seg(70 + n * 4, 0, 75 + n * 4, e * 5, PALE, 0.95, 1.1); }));
      soul(X, Y, 8.5, RED, now, { a: 1 - 0.8 * o }); ring(X, Y, 9, ASH, o * 0.85, 1.4);
      const ax = lerp(300, X - 26, h), ay = lerp(163, Y + 7, h); arrow(lerp(ax, 214, o), lerp(ay, 238, o), lerp(-0.26, 0.05, o)); if (o > 0.3) { const q = 7 + 3 * Math.sin(now * 3); glow(201, 238, 30, 24, HOLY, 0.8 * o); seg(200 - q, 238, 200 + q, 238, HOLY, o, 1.3); seg(200, 238 - q, 200, 238 + q, HOLY, o, 1.3); }
      if (o > 0.01) for (let n = 0; n < 9; n++) { const t = (n / 9) * TAU + 0.3, r = lerp(260, 74 + (n % 3) * 12, o); glow(X + Math.cos(t) * r, Y - 10 + Math.sin(t) * r * 0.8, 56, 44, '2,4,10', 0.95 * o); }
    },
    fire({ s, now }) {
      const F = 206, k = ramp(s, 0.4, 3), f = ramp(s, 2.6, 6.8); wild(F, { clear: 0.6 }); for (const [n, [x, w, h]] of [[118, 34, 62], [160, 40, 92], [206, 44, 122], [250, 40, 96], [288, 34, 66]].entries()) fire(x, F + 10, w, h * cl(f * 1.8 - n * 0.16), now, 1); tent(200, F + 10, 84, 0.5); fire(172, 164, 16, 26 * f, now, 1); fire(232, 162, 18, 30 * f, now, 1); hoard(200, F + 26, 34, 1); for (const x of [146, 252]) sack(x, F + 28, 24); soul(262, 200, 7, RED, now, { a: 1 - 0.5 * f });
      // 黑暗从两边爬过来，围住他藏的东西；帐篷自己着了火，旁边一个人也没有
      for (const e of [-1, 1]) for (let n = 0; n < 7; n++) { const y = 96 + n * 24, x = 200 + e * lerp(420, 176 - (n % 3) * 16, k); glow(x, y, 86, 34, '1,2,7', 1); glow(x + e * 70, y, 110, 40, '1,2,7', 1); const P = Array.from({ length: 14 }, (_, m) => [x - e * 26 + e * m * 9, y + Math.sin(m * 0.7 + now + n) * 5]); path(P); ink(PALE, 0.16 * k, 1); }
    },
    witness({ s, now }) {
      const F = 172, k = ramp(s, 0.4, 3), up = ramp(s, 3, 6.6); K.sky(1); K.hills(F, L, R, 0.8); above(k, 118, 236); 
      const top = (x) => F - up * (52 * Math.exp(-(((x - 276) / 34) ** 2)) + 15 * Math.sin(x * 0.11) * Math.exp(-(((x - 276) / 80) ** 2))), P = []; for (let x = L; x <= R; x += 6) P.push([x, top(x)]); path(P); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#241f2e'); path(P); ink(CLAYLINE, 0.95, 1.6); for (let n = 1; n < 6; n++) { path(P.map(([x, y]) => [x, lerp(y, F, n * 0.16) + n * 13])); ink(CLAYLINE, 0.24, 0.8); } for (let n = 0; n < 60; n++) { const [a, b, c] = RND[n + 33]; ell(L + a * (R - L), F + 14 + b * 90, 2 + c * 2.4, 1.4 + c); ink(CLAYLINE, 0.35, 0.8); }
      // 左：地下藏着的赃物被天上的光照出来；右：地拱起来，把他顶翻
      path([[70, F], [82, 226], [154, 226], [166, F]]); g.closePath(); fill('#0a0d18'); ink(CLAYLINE, 0.9, 1.2); glow(118, 208, 70, 46, HOLY, 0.75 * k); g.globalAlpha = 0.35 + 0.65 * k; hoard(118, 224, 30, 1); g.globalAlpha = 1; box(66, F - 5, 104, 6, '#4a3a34', CLAYLINE, 1 - k, 1); if (k > 0.02) at(66, F - 2, -1.9 * k, () => box(0, -4, 104, 6, '#4a3a34', CLAYLINE, 1, 1));
      const X = lerp(276, 330, cl(up * 1.6 - 0.6)), Y = Math.min(top(X) - 10, 400); soul(X, Y, 8, RED, now); if (up > 0.2) for (let n = 0; n < 12; n++) { const [a, b] = RND[n + 80], u = mod(now * 0.6 + a, 1); ell(276 + (b - 0.5) * 110 * u, top(276) - Math.sin(u * 3.1) * 26 + u * 40, 2, 1.6); fill(`rgba(${CLAYLINE},${up * (1 - u)})`); }
    },
    flood({ s, now }) {
      const k = ramp(s, 0.3, 2.6), o = ramp(s, 1, 6.6); wild(196); above(0.45, 200, 200); flat(76, 204, 122, 92, 0); const base = lerp(262, 182, k); K.water(0, 1, 0.06, base);
      for (let n = 0; n < 15; n++) { const [a, b] = RND[n + 15], x = lerp(96, 150 + n * 44, o) + a * 24, y = K.sea(x, 1, 0.06, base) + 4 + b * 22, z = cl(o * 4 - n * 0.1); if (z > 0.02) at(x, y, Math.sin(now * 1.3 + n) * 0.28 + (n % 3 - 1) * 0.35, () => dim(z, () => { if (n % 3 === 0) jar(0, 7, 30, 1); else if (n % 3 === 1) sack(0, 8, 27); else { path([[-17, -7], [17, -7], [13, 7], [-13, 7]]); g.closePath(); fill('#7a5c30'); ink(GOLD, 1, 1.2); for (let q = -10; q <= 10; q += 5) seg(q * 1.2, -7, q, 7, GOLD, 0.6, 0.8); for (let q = 0; q < 8; q++) { ell(-13 + q * 3.7, -8 - (q % 2) * 2.4, 2.4, 1.8); fill('#e6c56a'); } } })); }
      K.water(3, 6, 0.06, base + 6); for (let n = 0; n < 26; n++) { const [a, b] = RND[n + 111], x = L + mod(a * 1240 + now * 70, 1240); seg(x, base + 22 + b * 60, x + 26, base + 22 + b * 60, LAMP, 0.5 * k, 1.1); } soul(76, 98, 7, RED, now);
    },
    portion({ s, now }) {
      const F = 176, k = ramp(s, 0.6, 4.4); wild(F, { n: 40 }); above(0.55 * k, 200, 236);
      // 上帝给他定下的产业：四块界石围着的一块地，地上只有灰和倒空的罐子
      const Q = [[118, 192], [282, 192], [330, 246], [70, 246]]; path(Q); g.closePath(); fill('#2a2430'); ink(CLAYLINE, 0.5 + 0.5 * k, 1.6); for (let n = 0; n < 60; n++) { const [a, b, c] = RND[n + 222], x = lerp(lerp(120, 74, b), lerp(280, 326, b), a); ell(x, 196 + b * 46, 1.5 + c * 2.4, 0.9 + c * 0.7); fill(`rgba(${ASH},0.5)`); }
      for (const [x, y] of Q) { path([[x - 9, y + 4], [x - 6.5, y - 17], [x + 2, y - 21], [x + 6, y - 15], [x + 9, y + 4]]); g.closePath(); fill('#454f70'); ink(PALE, 1, 1.4); path([[x + 2, y - 21], [x, y - 8], [x + 3, y + 3]]); ink(PALE, 0.45, 0.8); }
      at(152, 226, 1.5, () => jar(0, 0, 30, 0.9)); at(252, 214, -1.3, () => jar(0, 0, 22, 0.8)); bowl(238, 238, 11, 0, '#000', 2.6); ring(200, 212, 9, RED, lerp(0, 0.9, k), 1.6); soul(200, 212, 8.5, RED, now, { a: 1 - k }); for (const [x, c] of [[24, HOLY]]) soul(x, 226, 5, '196,164,236', now, { talk: 0.6 });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
