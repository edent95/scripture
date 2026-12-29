// 《约伯记》第 27 章的画面：约伯起誓，到死不放弃自己的纯全；然后是恶人分到的：留不住的银子和衣服、蛾子的茧、守庄稼的棚子、东风。
// 谁是哪种光见 job-kit.js：约伯 = 金；恶人 = 红；正直的人和众人 = 蓝白；死了的 = 只剩一圈；上帝 = 上面来的暖白光。右边是东。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { FRIENDS, HOLY, RED } from './job-kit.js';
import { CLINE, GRAIN, LEAF, RN, SILVER, WOOD, earth, mod } from './job-24.js';

export const BEATS = [
  { at: '他夺走了我的公道', set: 'oath', dur: 7, p: {} },
  { at: '只要我里面还有气息', set: 'breath', dur: 7.5, p: {} },
  { at: '我绝不说你们有理', set: 'whole', dur: 8, p: {} },
  { at: '我抓紧我的正直', set: 'grip', dur: 7.5, p: {} },
  { at: '到上帝取走他性命的时候', set: 'gain', dur: 8, p: {} },
  { at: '灾难临到他的时候', set: 'call', dur: 7.5, p: {} },
  { at: '为什么还尽说空话呢', set: 'empty', dur: 7, p: {} },
  { at: '也都要死在刀剑下', set: 'swords', dur: 7.5, p: {} },
  { at: '由死亡来埋葬', set: 'grave', dur: 7.5, p: {} },
  { at: '堆起银子像尘土一样多', set: 'store', dur: 7, p: { up: 1, out: 0 } },
  { at: '穿上的却是正直的人', set: 'store', dur: 8, p: { up: 1, out: 1 } },
  { at: '他盖的房子像蛾子的茧', set: 'cocoon', dur: 8, p: {} },
  { at: '像看守庄稼的人搭的棚子', set: 'hut', dur: 8, p: {} },
  { at: '他躺下的时候是个富人', set: 'bed', dur: 7.5, p: {} },
  { at: '恐怖像大水一样追上他', set: 'flood', dur: 7.5, p: {} },
  { at: '东风把他卷起来', set: 'east', dur: 8, p: {} },
  { at: '人们向他拍手', set: 'jeer', dur: 7.5, p: {} },
];
const START = { ...Object.fromEntries(BEATS.map((b) => [b.set, {}])), store: { up: 0, out: 0 } };

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, path, ring, seg, shout, sky, moon } = K;
  const { above, bad, below, bez, along, circle, dim, glow, gone, ground, heap, house, lampOf, plane, poor, rock, shape, soul, stage, stalk, tree, wail } = earth(K);
  /** 叠好的一摞衣服，底边中点 (x, y)，n 件 */
  const COL = ['#8c4a5a', '#4f6694', '#a8864a', '#3f7a74', '#7a5f94', '#b9a27a'];
  const folded = (x, y, n, w = 26) => { for (let m = 0; m < n; m++) { const v = y - m * 6.4, d = (RN[m + Math.abs(Math.round(x))] - 0.5) * 4; g.beginPath(); g.roundRect(x - w / 2 + d, v - 6, w, 6, 2.6); fill(COL[(m + Math.abs(Math.round(x))) % 6]); ink('240,226,206', 0.85, 0.9); seg(x - w / 2 + d + 3, v - 3, x + w / 2 + d - 5, v - 3, '240,226,206', 0.4, 0.6); } };
  /** 一堆切成小块的银子（那时候没有铸币，银子论重量），底边中点 (x, y)，半宽 w */
  const silver = (x, y, w, k = 1) => { if (k <= 0.03) return; const N = Math.round(w * 2.2); glow(x, y - w * 0.35 * k, w * 1.6, w, SILVER, 0.35 * k); for (let n = 0; n < N; n++) { const v = (n / N) ** 0.8, u = (RN[(n * 3 + 7) % 500] - 0.5) * 2 * (1 - v * 0.9), px = x + u * w, py = y - v * w * 0.78 * k; at(px, py, RN[(n * 5) % 500] * 3, () => { path([[-4.6, -2.4], [3.6, -3.2], [4.8, 1.8], [-3.6, 3]]); g.closePath(); fill(n % 3 ? '#8a9ab8' : '#b4c2da'); ink('240,246,255', 0.95, 0.8); }); } };
  const gust = (now, a, { y0 = 40, y1 = 240, v = 0.8, dir = -1, c = '236,196,140', n = 16 } = {}) => { if (a <= 0.01) return; for (let m = 0; m < n; m++) { const t = mod(now * v * (0.6 + RN[m] * 0.6) + RN[m + 40], 1), y = lerp(y0, y1, (m + 0.5) / n) + RN[m + 80] * 9, x = dir < 0 ? lerp(R, L, t) : lerp(L, R, t), l = 70 + RN[m + 120] * 90; shape([[x, y], [x + l * 0.3, y - 7, x + l * 0.55, y], [x + l * 0.8, y + 6, x + l, y - 2]]); ink(m % 3 ? c : GOLD, a * (0.5 + 0.4 * RN[m + 160]), 1 + RN[m + 200]); } for (let m = 0; m < 60; m++) { const t = mod(now * v * 1.2 + RN[m + 240], 1), x = dir < 0 ? lerp(R, L, t) : lerp(L, R, t); ell(x, lerp(y0, y1 + 20, RN[m + 310]), 1.5, 0.9); fill(`rgba(${c},${0.7 * a})`); } };

  return {
    // 光照在灰堆旁边，偏偏绕开了他；他还是朝着上面说话
    oath({ s, now }) {
      sky(1); hills(210, L, R, 0.7); const k = ramp(s, 0.4, 4); above(0.8, lerp(200, 312, k), 226); circle(now, { who: 1, near: 0.85, talk: ramp(s, 0.6, 2) });
    },

    // 近看：他里面有一口气一进一出，说出来的话是一条直的线
    breath({ s, now }) {
      const F = 236, k = ramp(s, 1.4, 6), b = Math.sin(now * 1.5); sky(0.7); hills(F, L, R, 0.6); ground(F); above(0.35, 128, F + 6); const x = 128, y = 142; glow(x, y, 120 + b * 10, 120 + b * 10, GOLD, 0.6); light(x, y, 25 + b * 1.8, GOLD, 1);
      for (let n = 0; n < 34; n++) { const u = mod(now * 0.16 + RN[n], 1), q = n % 2 ? u : 1 - u, w = 14 + q * 26; ell(x + (RN[n + 40] - 0.5) * 2 * w, lerp(y - 28, y - 190, q), 1.3 + RN[n + 80], 1.3 + RN[n + 80]); fill(`rgba(${HOLY},${0.9 * Math.sin(Math.PI * u)})`); }
      seg(x + 74, y, lerp(x + 74, R, k), y, GOLD, 1, 2.6); if (k < 0.98) light(lerp(x + 74, R, k), y, 4, GOLD, 1); for (const e of [-1, 1]) { const P = []; for (let u = 0; u < 1; u += 0.02) P.push([lerp(210, 420, u), y + e * 48 + Math.sin(u * 26 + now * 2) * 11 * (1 - u * 0.3)]); path(P); ink(RED, 0.7 * (1 - k), 1.4); }
    },

    // 三个朋友的话一齐冲过来，碰到他外面那一圈就断了；那一圈没有缺口
    whole({ s, now }) {
      const F = 222, k = ramp(s, 0.4, 2.6); stage(now, F); heap(270, F - 30, 86, 32); const x = 270, y = F - 62, r = 46; glow(x, y, 100, 90, GOLD, 0.5); soul(x, y, 11, GOLD, now); ring(x, y, r, GOLD, 1, 3); ring(x, y, r - 5, GOLD, 0.45, 1);
      FRIENDS.forEach((c, n) => { const sx = 30 + n * 22, sy = F - 6 + (n % 2) * 14, a = Math.PI * (0.92 + n * 0.15), ex = x + Math.cos(a) * (r + 2), ey = y + Math.sin(a) * (r + 2), P = bez(sx, sy - 4, lerp(sx, ex, 0.45), sy - 60 - n * 42, ex, ey, 40), q = Math.round(41 * k); for (let m = -1; m <= 1; m++) { path(P.slice(0, Math.max(2, q)).map(([u, v], i) => [u, v + m * 5 + Math.sin(i * 0.6 - now * 5 + m) * 2.2])); ink(c, 0.85, 1.6); } soul(sx, sy, 7.5, c, now); if (k > 0.95) for (let m = 0; m < 5; m++) { const t = mod(now * 0.8 + m / 5, 1), d = a + (m - 2) * 0.34; light(ex + Math.cos(d) * t * 26, ey + Math.sin(d) * t * 26 + t * t * 14, 1.7, c, 1 - t); } });
    },

    // 大风把草和树都压弯了；从上到下一根绷直的绳，他抓着它，一动不动
    grip({ s, now }) {
      const F = 218, k = ramp(s, 0.4, 2.4), w = Math.sin(now * 4) * 0.05 * k; sky(0.75); hills(F - 4, L, R, 0.8); ground(F); gust(now, 0.8 * k, { v: 0.8, c: PALE, y0: 20, y1: 212, n: 20 }); heap(200, F - 16, 84, 22);
      for (const [x, z] of [[72, 1.7], [326, 1.6], [-90, 1.8], [-240, 1.5], [490, 1.8], [640, 1.5]]) { g.save(); g.transform(1, 0, 0.62 * k + w, 1, -(0.62 * k + w) * (F + 6), 0); tree(x, F + 6, z, now * 3); g.restore(); }
      seg(200, -400, 200, F - 8, WOOD, 1, 6); seg(200, -400, 200, F - 8, '110,78,54', 1, 3); for (let y = -90; y < F - 12; y += 9) seg(197.6, y + 4, 202.4, y, '236,210,170', 0.8, 1); const y = 138; soul(200, y, 13, GOLD, now); for (const e of [-1, 1]) for (let n = 0; n < 3; n++) { const v = y + e * (19 + n * 6); shape([[193, v], [200, v + 3.4, 207, v]]); ink(GOLD, 1, 3); }
      for (const u of [30, 126, 280, 376, -60, 470]) for (let m = -2; m <= 2; m++) { shape([[u + m * 3, F + 8], [u + m * 4 - 8 * k, F - 4, u + m * 4 - 24 * k + w * 40, F - 5]]); ink(LEAF, 0.8, 1.1); }
    },

    // 红光坐在银子堆上；光从上面来把他取走，银子还在，一块也没少
    gain({ s, now }) {
      const F = 222, k = ramp(s, 2.4, 6.4); stage(now, F); house(200, F + 2, 330, 150, { lit: 0, door: null, win: null, a: 0.55 }); above(0.25 + 0.65 * ramp(s, 1.6, 3), 200, F); silver(200, F + 14, 92, 1); folded(330, F + 14, 7); folded(72, F + 14, 5);
      const y = lerp(F - 70, 22, k); gone(200, F - 70, 12, k, RED); bad(200, y, lerp(12, 5, k), now, 1 - 0.55 * k); for (let n = 1; n < 6; n++) light(200 + Math.sin(n * 2 + now) * 3, y + n * 9 * k, 3 - n * 0.4, RED, 0.6 * k * (1 - n / 6));
    },

    // 水涨到身边他才喊；喊声往上去，一截一截淡下去，没有回音
    call({ s, now }) {
      const k = ramp(s, 0.4, 5), F = 200; sky(0.75); hills(F, L, R, 0.8); ground(F); house(320, F + 6, 78, 56, { lit: 0.25 }); rock(196, F + 26, 46, 42); bad(196, F - 26, 9.5, now);
      wail(196, F - 38, now, 170, RED, 1);
      const top = lerp(290, F + 10, k); for (let r = 0; r < 6; r++) { const P = []; for (let x = L; x <= R; x += 8) P.push([x, top + r * 12 + Math.sin(x * 0.04 + now * 1.5 + r * 1.4) * (4.5 - r * 0.4)]); path(P); if (!r) { g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); g.globalAlpha = 0.93; fill('#1d3a63'); g.globalAlpha = 1; path(P); } ink(LAMP, r ? 0.36 : 1, r ? 0.8 : 1.7); }
    },

    // 三个朋友说出来的话，像冷天里呵出的白气，升起来就散了，什么也没留下
    empty({ s, now }) {
      const F = 216, k = ramp(s, 0.2, 1.6); stage(now, F); heap(302, F - 26, 66, 28); soul(302, F - 36, 7, GOLD, now);
      FRIENDS.forEach((c, n) => { const x = 44 + n * 62, y = F - 2 + (n % 2) * 14; for (let m = 0; m < 7; m++) { const t = mod(now * 0.13 + m / 7 + n * 0.21, 1), px = x + Math.sin(t * 5 + m + n) * 13 * t + 10, py = y - 12 - t * 130, r = 5 + t * 19; const q = k * (1 - t) ** 1.3 * Math.min(1, t * 8); glow(px, py, r * 2.1, r * 1.5, c, 0.75 * q); glow(px - r * 0.7, py + 3, r * 1.4, r, '226,232,246', 0.7 * q); glow(px + r * 0.6, py - 3, r * 1.3, r, '226,232,246', 0.6 * q); } soul(x, y, 8, c, now); });
    },

    // 屋前一长排孩子的光；一排刀影从上面落下来，一点一点只剩了圈；旁边的碗都是空的
    swords({ s, now }) {
      const F = 206, k = ramp(s, 1.4, 5.6); sky(0.7); hills(F - 4, L, R, 0.8); ground(F); house(200, F + 2, 150, 88, { lit: 0.7 * (1 - k), door: -0.1, win: 0.5 }); bad(200, F + 12, 9.5, now);
      const N = 9; for (let n = 0; n < N; n++) { const x = 40 + n * 40, y = 240 + (n % 2) * 12, q = cl(k * 1.5 - Math.abs(n - 4) * 0.0 - n * 0.055), hit = cl(q * 2 - 0.7); if (n === 4) continue; light(x, y, 6.4, '246,190,170', 1 - hit); gone(x, y, 7, hit, '246,190,170'); const by = lerp(-90, y - 17, ease(cl(q * 1.7))); path([[x - 4, by - 48], [x + 4, by - 48], [x + 5, by - 14], [x, by], [x - 5, by - 14]]); g.closePath(); fill('#9a8f7c'); ink('255,236,190', 1, 1.2); seg(x, by - 46, x, by - 8, '120,96,66', 0.8, 0.8); seg(x - 10, by - 49, x + 10, by - 49, WOOD, 1, 3); seg(x, by - 50, x, by - 62, WOOD, 1, 4.4); }
    },

    // 地上几处家门暗了，光往地底下沉；留在上面的两三点光一动不动，没有声音
    grave({ s, now }) {
      const F = 150, k = ramp(s, 0.6, 5.4); sky(0.8); hills(F, L, R, 0.8); house(68, F, 72, 50, { lit: 0.5 * (1 - k) }); house(330, F, 80, 58, { lit: 0.5 * (1 - k), door: 0.3, win: -0.4 }); below(F, now, 1, 20); g.fillStyle = '#2f2630'; g.fillRect(L, F, R - L, 20); seg(L, F, R, F, CLINE, 0.9, 1.5); for (let n = 0; n < 70; n++) { ell(L + n * 18, F + 5 + RN[n] * 12, 2.6, 1.5); fill('rgba(150,120,112,.5)'); }
      for (const [n, [x, y]] of [[142, 214], [186, 236], [232, 206], [272, 244], [108, 246]].entries()) { const q = ease(cl(k * 1.6 - n * 0.14)), v = lerp(F - 8, y, q); g.fillStyle = '#04060e'; g.fillRect(x - 9, F - 0.5, 18, 21); seg(x - 9, F, x - 9, F + 20, CLINE, 0.8, 1); seg(x + 9, F, x + 9, F + 20, CLINE, 0.8, 1); light(x, v, 6.6, '246,190,170', 1 - q); gone(x, v, 7, q, '246,190,170'); }
      for (const [x, r] of [[20, 6.5], [386, 6]]) light(x, F - 7, r, LAMP, 0.95); light(262, F - 7, 6.2, LAMP, 0.95);
    },

    // 银子一块块堆成小山，衣服一摞摞叠高；后来银子和衣服一样样到了别人手里，他那里空了
    store({ s, now, p }) {
      const F = 176, o = p.out; stage(now, F, 0.8); house(200, F + 4, 250, 118, { lit: 0, door: null, win: null, a: 0.75 }); g.fillStyle = '#1c1420'; g.fillRect(98, F - 84, 204, 88); for (const x of [98, 302]) seg(x, F - 84, x, F + 4, CLINE, 1, 1.6); seg(88, F - 86, 312, F - 86, WOOD, 1, 5); lampOf(200, F - 62, 0.8, now, 1); g.fillStyle = LANDC; g.fillRect(98, F + 3, 204, 3);
      silver(152, F + 8, 44 * (0.35 + 0.65 * p.up), p.up * (1 - ease(cl(o * 1.25)))); const n = Math.round(lerp(2, 11, p.up) * (1 - ease(cl(o * 1.3)))); if (n > 0) { folded(224, F + 8, n); folded(256, F + 8, Math.max(0, n - 2)); folded(284, F + 8, Math.max(0, n - 4), 22); } bad(198, F - 6, 9.5, now, lerp(1, 0.6, o));
      if (o > 0.01) for (const [m, x] of [24, 96, 170, 236, 306, 374].entries()) { const q = ease(cl(o * 1.7 - m * 0.11)), y = 236 + (m % 2) * 14; light(x, y - 4, 7.5, LAMP, cl(o * 5)); const cx = lerp(m % 2 ? 250 : 152, x + 19, q), cy = lerp(F, y + 6, q) - Math.sin(Math.PI * q) * 26; if (q > 0.02) { if (m % 2) folded(cx + 4, cy, 2, 22); else silver(cx, cy, 9, 1); } }
    },

    // 一根细枝上吐丝结成的茧，薄得透光；蛾子出去，茧就空了、破了
    cocoon({ s, now }) {
      sky(0.7); hills(262, L, R, 0.6); glow(200, 150, 220, 160, GOLD, 0.16); const k = ramp(s, 0.2, 3.4), out = ramp(s, 4, 7), sw = Math.sin(now * 1.1) * 0.035; shape([[L, 64], [40, 76, 190, 66], [330, 54, R, 82]]); ink(WOOD, 1, 7); shape([[L, 64], [40, 76, 190, 66], [330, 54, R, 82]]); ink('110,78,54', 1, 3.4); for (const [x, y, a] of [[62, 72, 0.7], [118, 70, -0.8], [292, 62, 0.9], [346, 64, -0.6], [-60, 72, 0.6], [470, 70, 0.7], [600, 74, -0.7]]) at(x, y, a, () => { shape([[0, 0], [12, -12, 32, -4], [16, 10, 0, 0]]); g.closePath(); fill('#1f4048'); ink(LEAF, 1, 1.2); seg(2, 0, 26, -3, LEAF, 0.6, 0.7); });
      at(200, 66, sw, () => { for (const d of [-7, 0, 7]) seg(d, 0, d * 0.4, 22, SILVER, 0.9, 1); const B = () => shape([[0, 16], [34, 26, 32, 74], [30, 120, 0, 138], [-30, 120, -32, 74], [-34, 26, 0, 16]]); B(); g.closePath(); fill('rgba(226,218,196,.16)'); glow(0, 78, 30, 54, GOLD, 0.5 * (1 - out)); g.save(); B(); g.closePath(); g.clip(); const M = Math.round(46 * k); for (let n = 0; n < M; n++) { const y = 18 + (n * 37) % 120; shape([[-36, y + (RN[n] - 0.5) * 26], [(RN[n + 50] - 0.5) * 30, y + (RN[n + 100] - 0.5) * 34, 36, y + (RN[n + 150] - 0.5) * 26]]); ink('240,232,208', 0.42, 0.8); } if (out > 0.05) { path([[-9, 92], [-2, 88], [5, 91], [10, 87], [15, 96], [13, 106], [16, 115], [9, 124], [3, 121], [-3, 127], [-9, 119], [-7, 110], [-12, 102]]); g.closePath(); fill('#0a1022'); ink('240,232,208', out, 1.4); } g.restore(); B(); ink('240,232,208', 0.9 * k, 1.5); });
      const mx = lerp(206, 292, out), my = lerp(172, 142, out) + Math.sin(now * 2) * 4 * out, f = 0.72 + 0.28 * Math.sin(now * 9); if (out > 0.02) dim(out, () => at(mx, my, 0.24, () => { for (const e of [-1, 1]) { shape([[0, -7], [e * 20 * f, -30, e * 40 * f, -24], [e * 42 * f, -8, e * 28 * f, 3], [e * 12 * f, 6, 0, 4]]); g.closePath(); fill('#6f6352'); ink('244,226,190', 1, 1.3); shape([[0, 2], [e * 20 * f, 6, e * 27 * f, 14], [e * 20 * f, 29, e * 10 * f, 25], [e * 3 * f, 16, 0, 9]]); g.closePath(); fill('#574c42'); ink('244,226,190', 1, 1.2); for (const q of [0.4, 0.75]) seg(e * 3, -4, e * 38 * f * q + e * 5, -21 * q - 2, '244,226,190', 0.45, 0.7); shape([[e * 1.5, -11], [e * 6, -20, e * 12, -23]]); ink('244,226,190', 1, 1); } ell(0, 1, 3.6, 12); fill('#d8c49a'); ink('244,226,190', 1, 1); }));
    },

    // 瓜田里四根杆子搭的棚，顶上盖着枝叶；庄稼收完，人走了，灯灭了，棚子歪下来
    hut({ s, now }) {
      const F = 198, k = ramp(s, 2, 6.4); sky(0.95); moon(74, 48, 0.8); hills(F, L, R, 0.8); ground(F); for (let r = 0; r < 4; r++) for (let n = 0; n < 32; n++) { const x = L + n * 40 + (r % 2) * 20 + RN[n + r] * 8, y = F + 14 + r * 20; if (r < 2 && Math.abs(x - 210) < 62) continue; const q = cl(k * 2.2 - RN[n + r * 32]); if (q < 1) dim(1 - q, () => stalk(x, y + 4, 25 + r * 3, now)); if (q > 0.5) { seg(x, y + 4, x + 1, y - 4, GRAIN, 0.7 * q, 1.2); seg(x + 4, y + 5, x + 4, y - 1, GRAIN, 0.6 * q, 1.1); } }
      const t = 0.17 * k, Y = F + 18; g.save(); g.transform(1, 0, -t, 1, t * Y, 0); for (const [x, y0] of [[160, 74], [262, 68], [178, 62], [244, 60]]) { seg(x, Y, x + 1, y0, WOOD, 1, 4.4); seg(x, Y, x + 1, y0, '110,78,54', 1, 1.8); } path([[150, 122], [270, 122], [262, 114], [160, 114]]); g.closePath(); fill('#5a4034'); ink(WOOD, 1, 1.4); for (let n = 0; n < 9; n++) seg(162 + n * 12, 114, 160 + n * 13, 122, WOOD, 0.5, 0.8); for (let n = 0; n < 5; n++) seg(130 + n * 3, Y - 6 - n * 17, 142 + n * 3, Y - 6 - n * 17, WOOD, 1, 2); seg(127, Y + 2, 146, 116, WOOD, 1, 2.4); seg(140, Y + 2, 158, 116, WOOD, 1, 2.4);
      for (let n = 0; n < 34; n++) { const u = RN[n], q = cl(k * 1.3 - RN[n + 40] * 0.9) * (n % 3 ? 1 : 0), x = 146 + u * 130, y = 66 - Math.sin(u * Math.PI) * 10 + (RN[n + 80] - 0.5) * 14; at(lerp(x, x - 30 + RN[n + 9] * 40, q), lerp(y, Y + 6, q * q), (RN[n + 120] - 0.5) * 1.2, () => { shape([[-17, 0], [0, -8, 18, 1], [0, 6, -17, 0]]); g.closePath(); fill(k > 0.5 ? '#4a4030' : '#1f4048'); ink(k > 0.5 ? GRAIN : LEAF, 0.95, 1.1); }); } dim(1 - k, () => lampOf(236, 104, 0.8, now)); g.restore();
      const w = ramp(s, 2.6, 6.6); poor(lerp(208, 372, w), lerp(106, 232, ease(cl(w * 2.4))), 8, now, 1 - 0.55 * w);
    },

    // 富人的屋里：软垫、衣服、银子都还在，旁边那点红光一睁眼就没了
    bed({ s, now }) {
      const F = 212, k = ramp(s, 3, 3.9); sky(0.3); g.fillStyle = '#241c2e'; g.fillRect(L, -400, R - L, 400 + F); for (let q = 30, m = 0; q < F; q += 14, m++) { seg(L, q, R, q, CLINE, 0.1, 0.7); for (let x = L + (m % 2) * 13; x < R; x += 26) seg(x, q, x, q + 14, CLINE, 0.09, 0.7); } glow(74, 118, 200, 160, '244,176,104', 0.5); g.fillStyle = '#1b1626'; g.fillRect(L, F, R - L, 400); seg(L, F, R, F, CLINE, 0.9, 1.4);
      g.beginPath(); g.rect(296, 52, 40, 54); fill('#0b1228'); ink(CLINE, 1, 1.6); for (const [x, y] of [[306, 66], [324, 80], [312, 94]]) light(x, y, 1.3, LAMP, 0.9); seg(290, 52, 342, 52, WOOD, 1, 4); lampOf(74, 112, 1.3, now, 1); g.beginPath(); g.rect(54, 126, 38, 6); fill('#4b3c3e'); ink(CLINE, 1, 1);
      path([[108, F - 14], [280, F - 14], [296, F + 8], [92, F + 8]]); g.closePath(); fill('#7a3f52'); ink('246,206,170', 1, 1.6); path([[92, F + 8], [296, F + 8], [296, F + 20], [92, F + 20]]); g.closePath(); fill('#5a2f42'); ink('246,206,170', 1, 1.3); for (let n = 1; n < 8; n++) seg(lerp(108, 280, n / 8), F - 14, lerp(92, 296, n / 8), F + 8, '246,206,170', 0.4, 0.9); g.beginPath(); g.roundRect(114, F - 25, 34, 13, 5); fill('#c9a66a'); ink('255,236,190', 1, 1.2);
      silver(346, F + 26, 38, 1); folded(40, F + 28, 8, 34); const p = 1 - k; bad(214, F - 34, 10, now, p); gone(214, F - 34, 11, k * 0.6, RED); if (k > 0 && k < 1) ring(214, F - 34, 11 + k * 40, RED, 1 - k, 1.6);
    },

    // 夜里，一道大水从左边追过来，红光在前头跑，浪头已经在它上面
    flood({ s, now }) {
      const F = 218, k = ramp(s, 0.4, 5.6); sky(0.2); hills(F, L, R, 0.7); ground(F); K.clouds(1); house(356, F + 2, 60, 42, { lit: 0.2 }); const X = lerp(-120, 214, k), rx = lerp(150, 262, k);
      const W = [[L, 126], [X - 260, 118], [X - 130, 104], [X - 60, 82], [X - 6, 66], [X + 34, 74], [X + 54, 94], [X + 48, 112]]; const crest = () => { g.beginPath(); g.moveTo(L, 128); g.bezierCurveTo(X - 260, 122, X - 120, 92, X - 50, 70); g.bezierCurveTo(X - 6, 54, X + 42, 66, X + 56, 104); g.bezierCurveTo(X + 34, 86, X + 6, 96, X + 4, 130); g.bezierCurveTo(X + 4, 170, X + 20, 204, X + 58, F + 6); }; crest(); g.lineTo(L, F + 6); g.closePath(); fill('#17305a'); crest(); ink(LAMP, 1, 2.2);
      for (let n = 1; n < 8; n++) { g.beginPath(); g.moveTo(L, 128 + n * 11); g.bezierCurveTo(X - 260, 122 + n * 11, X - 120 - n * 4, 92 + n * 12, X - 50 - n * 5, 74 + n * 13); g.bezierCurveTo(X - 24 - n * 4, 70 + n * 13, X - 8 - n * 3, 90 + n * 12, X - 2 - n * 2, 128 + n * 9); ink(LAMP, 0.5 - n * 0.045, 1); } for (let n = 0; n < 22; n++) { const t = mod(now * 0.7 + RN[n], 1); ell(X + 30 + RN[n + 30] * 44 + t * 12, 72 + RN[n + 60] * 28 + t * 40, 1.8, 1.8); fill(`rgba(${LAMP},${1 - t})`); }
      g.fillStyle = '#1d3a63'; g.fillRect(L, F + 5, lerp(0, X + 60 - L, 1), 400); seg(L, F + 5, X + 60, F + 5, LAMP, 0.7, 1.2); for (let n = 1; n < 5; n++) line2(L, F + 5 + n * 11, X + 58 - n * 9, now + n); for (let n = 1; n < 6; n++) light(rx - n * 11, F - 10 + Math.sin(now * 9 - n) * 2, 5 - n * 0.7, RED, 0.45 - n * 0.07); bad(rx, F - 12, 9.5, now); gust(now, 0.6, { dir: 1, c: PALE, y0: 10, y1: 90, n: 8, v: 0.9 });
    },

    // 东风从右边来：帐篷的布、草、沙子，连他一起卷离了原来的地方
    east({ s, now }) {
      const F = 214, k = ramp(s, 0.4, 2), v = ramp(s, 1.6, 6.6); sky(0.4); g.fillStyle = `rgba(150,104,66,${0.34 * k})`; g.fillRect(L, -400, R - L, 1000); hills(F, L, R, 0.7); ground(F); g.fillStyle = 'rgba(150,104,66,.2)'; g.fillRect(L, F, R - L, 300);
      // 他原来的地方：右边一圈石头和一间掀了顶的屋
      house(318, F + 6, 92, 58, { lit: 0.12, door: -0.3, win: 0.4 }); for (const [n, x] of [286, 316, 346].entries()) { const q = ease(cl(v * 1.5 - n * 0.16)); at(lerp(x, 60 + n * 58, q), F - 58 - Math.sin(q * Math.PI * 0.8) * (74 + n * 20) - q * 14, q * (3 + n), () => { seg(-20, 0, 20, 0, WOOD, 1, 3.4); for (let m = -3; m <= 3; m++) seg(m * 5, 0, m * 5 + 3, -7, GRAIN, 0.9, 1); }); }
      gust(now, k, { v: 1.1, n: 22, y0: 20, y1: 226 }); const S = (u) => [lerp(262, 96, u) + Math.cos(u * 15) * 30 * u, lerp(F - 8, 92, u) + Math.sin(u * 15) * 15 * u], [x, y] = S(v); { const P = []; for (let u = Math.max(0, v - 0.55); u <= v; u += 0.012) P.push(S(u)); if (P.length > 2) { path(P); ink(RED, 0.55, 1.6); } } for (let n = 0; n < 4; n++) { ell(x, y + 12 + n * 9, 34 - n * 7, 7 - n, 0, now * 4 + n, now * 4 + n + 4.6); ink('236,196,140', 0.9 * v, 1.4); } ring(262, F + 8, 11, RED, 0.6 * v, 1.3); bad(x + Math.sin(now * 6) * 2 * v, y, 10, now);
    },

    // 城门口站满了人，声音一圈圈赶着他；他沿着路往外走，越来越小
    jeer({ s, now }) {
      const H = 104, k = ramp(s, 0.8, 6.4); sky(0.9); hills(H + 2, L, R, 0.9); plane(H); const F = 214; path([[338, 238], [290, 222], [180, 214], [84, 176], [46, 130], [34, H + 4], [26, H + 4], [30, 136], [54, 190], [150, 244], [300, 254]]); g.closePath(); fill('#3b4568'); path([[290, 222], [180, 214], [84, 176], [46, 130], [34, H + 4]]); ink(PALE, 0.7, 1.2); path([[338, 246], [300, 254], [150, 244], [54, 190], [30, 136], [26, H + 4]]); ink(PALE, 0.7, 1.2);
      g.beginPath(); g.rect(262, 96, 600, F - 72); fill('#4b3c3e'); ink(CLINE, 1, 1.6); for (let q = 108, m = 0; q < F + 20; q += 10, m++) { seg(262, q, R, q, CLINE, 0.2, 0.6); for (let x = 262 + (m % 2) * 10; x < R; x += 20) seg(x, q, x, q + 10, CLINE, 0.17, 0.6); } for (const x of [262, 342]) { g.beginPath(); g.rect(x - 4, 70, 32, F - 46); fill('#5a4846'); ink(CLINE, 1, 1.6); for (let q = 82; q < F + 20; q += 11) seg(x - 3, q, x + 27, q, CLINE, 0.22, 0.6); } g.beginPath(); g.rect(290, 122, 48, F - 98); fill('#0c1020'); seg(286, 121, 342, 121, WOOD, 1, 6);
      for (const [n, [x, y]] of [[300, 226], [324, 232], [268, 238], [292, 246], [236, 246], [322, 256], [262, 260], [212, 258], [352, 246], [384, 252]].entries()) { const j = Math.abs(Math.sin(now * 5 + n * 1.7)) * 3; light(x, y - j, 6.6, LAMP, 1); if (n < 8) for (const e of [0, 1]) { const t = mod(now * 0.9 + n * 0.17 + e * 0.5, 1); g.beginPath(); g.arc(x, y - j, 10 + t * 26, Math.PI * 0.94, Math.PI * 1.24); ink(LAMP, 0.85 * (1 - t), 1.4); } }
      const P = bez(226, 232, 44, 214, 32, 112, 40), [x, y] = along(P, 0.08 + 0.72 * k), z = lerp(1, 0.55, k); for (let n = 1; n < 9; n++) { const u = 0.08 + 0.72 * k - n * 0.07; if (u > 0) { const [a, b] = along(P, u); ell(a, b + 5, 2.2, 1.3); fill(`rgba(${RED},.6)`); } } bad(x, y, 9.5 * z, now);
    },
  };
  function line2(x0, y, x1, t) { const P = []; for (let x = x0; x <= x1; x += 9) P.push([x, y + Math.sin(x * 0.05 + t) * 2]); if (P.length > 1) { path(P); ink(LAMP, 0.34, 0.8); } }
};
const LANDC = '#111a33';

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
