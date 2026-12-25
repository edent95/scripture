// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《创世记》第 21 章故事版的画面：以撒出生、撒拉的笑声、断奶的筵席、夏甲和孩子被打发走、旷野里的皮袋和井、和亚比米勒为一口井起誓。
// 光的说法照第 17、20 章：上帝 = 没有轮廓的金光；亚伯拉罕 金带两道光圈，撒拉 淡粉，以撒 蓝白带两道光圈，夏甲 大一点的橙、以实玛利 小一点的橙，亚比米勒 紫加一条窄金额带，他的人 蓝白。
// 方向：埃及在左边（西南），非利士人的地也在左边（西），所以亚比米勒从左边来、往左边回。
// 第 22、23 章也用的布景在 wild(K)：旷野、石头砌口的井、皮袋、小树丛、柽柳、拿矛的人。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, seeded } from '../kit.js';
import { LEAF, WOODC } from '../genesis-kit.js';
import { CLAY } from './genesis-2.js';
import { house12 } from './genesis-12.js';
import { FOLKC, HAGAR, ISAAC, KING, SARAH } from './genesis-17.js';
import { plain } from './genesis-18.js';

const EGYPT = '96,190,206', CHIEF = '214,206,250';
const RND = (() => { const q = seeded(2121); return Array.from({ length: 700 }, q); })();
/** 旷野上散着的石头和干草 [x, 远近 0–1, 大小, 是不是草] */
const GRIT = (() => { const q = seeded(2107), out = []; for (let n = 0; n < 900 && out.length < 90; n++) { const x = L + q() * (R - L), u = q(); if (out.some((o) => Math.hypot(o[0] - x, (o[1] - u) * 160) < 20 + u * 12)) continue; out.push([x, u, 0.5 + q() * 0.7, q() > 0.62]); } return out.sort((a, b) => a[1] - b[1]); })();
/** 柽柳：几根主枝，每根上披着许多羽毛一样的细枝 */
const TAMARISK = (() => { const q = seeded(3321), limbs = [], plumes = []; for (let n = 0; n < 9; n++) { const t = -Math.PI / 2 + (n - 4) * 0.27, r = 0.62 + q() * 0.18 - Math.abs(n - 4) * 0.02, x = Math.cos(t) * r * 0.86, y = -0.2 + Math.sin(t) * r; limbs.push([x, y]); for (let m = 0; m < 17; m++) { const u = 0.3 + 0.74 * (m / 16), e = m % 2 ? 1 : -1; plumes.push([x * u, -0.2 + (y + 0.2) * u, e * (0.07 + q() * 0.13) + x * 0.16, 0.02 + q() * 0.17 - (1 - u) * 0.02, q(), n]); } } return { limbs, plumes }; })();

export function wild(K) {
  const A = plain(K), { g, at, ell, fill, hills, ink, light, path, seg, sky } = K, { air, ground, haze, see, shape } = A;
  /** 旷野：干的地、碎石、一丛丛干草 */
  const waste = (now, { day = 0.5, y = 160, soil = '#54443a', night = 0, skip, grit = 1 } = {}) => {
    if (night) sky(1); else air(day, y + 40); hills(y, L, R, 0.8); ground(y, soil, 0.5);
    for (const [x, u, z, grass] of GRIT) { const Y = y + 6 + u * (286 - y), k = z * (0.5 + 0.8 * u); if (skip?.(x, Y)) continue; if (grass) for (let n = -2; n <= 2; n++) { shape([[x + n * 1.4 * k, Y], [x + n * 2 * k, Y - 6 * k, x + n * 4.4 * k, Y - (11 - Math.abs(n) * 2) * k]]); ink('176,170,112', 0.7 * grit, 1); } else { shape([[x - 7 * k, Y], [x - 6 * k, Y - 5 * k, x, Y - 5.4 * k], [x + 7 * k, Y - 5 * k, x + 7.6 * k, Y]]); g.closePath(); fill('#6b584a'); ink(CLAY, 0.6 * grit, 0.8); } }
  };
  /** 石头砌口的井：一圈没凿过的石头，中间看得见水。lit 水有多亮 */
  const well = (x, y, z, now, lit = 1, a = 1) => see(a, () => at(x, y, 0, () => { g.scale(z, z); ell(0, 4, 50, 17); fill('rgba(8,12,24,0.45)'); if (lit > 0.01) haze(0, -10, 80, 46, 0.7 * lit, '150,200,255');
    const S = []; for (let n = 0; n < 14; n++) { const t = (n / 14) * TAU + 0.2; S.push([Math.cos(t) * 36, Math.sin(t) * 12, n]); } S.sort((p, q) => p[1] - q[1]); const stone = ([a, b, n]) => { const w = 9 + (n % 3) * 1.2, h = 13 + (n % 2) * 2; shape([[a - w, b + 1], [a - w * 1.05, b - h * 0.8, a - w * 0.5, b - h], [a + w * 0.3, b - h * 1.12, a + w * 0.8, b - h * 0.86], [a + w * 1.15, b - h * 0.4, a + w, b + 1], [a, b + 4, a - w, b + 1]]); g.closePath(); fill(['#5d5160', '#665966', '#534859'][n % 3]); ink('206,196,190', 0.95, 1.2); };
    S.filter((q) => q[1] < 0).forEach(stone); ell(0, -7, 29, 9); fill('#070b16'); if (lit > 0.01) { ell(0, -5.4, 24, 6.4); fill(`rgba(52,112,190,${lit})`); for (let n = 0; n < 2; n++) { const t = (now * 0.3 + n / 2) % 1; ell(0, -5.4, 22 * t, 5.8 * t); ink(LAMP, (1 - t) * lit, 1); } seg(-12, -7, 3, -7.4, '232,240,255', 0.8 * lit, 1.3); } S.filter((q) => q[1] >= 0).forEach(stone);
  }));
  /** 羊皮做的水袋：full 装了几成水。(x, y) 是底 */
  const skin = (x, y, z, full = 1, strap = 1) => at(x, y, 0, () => { g.scale(z, z); const f = lerp(0.3, 1, full), h = 46 * f, w = lerp(24, 27, full); if (strap) { shape([[-w * 0.8, -h * 0.6], [-10, -h - 46 * f, 7, -h - 12]]); ink(WOODC, 1, 2); }
    for (const [e, v] of [[-1, 0.18], [1, 0.18], [-1, 0.72], [1, 0.66]]) { shape([[e * w * 0.72, -h * v], [e * (w + 6), -h * v - 1, e * (w + 9), -h * v + 4]]); ink(CLAY, 1, 6); shape([[e * w * 0.72, -h * v], [e * (w + 6), -h * v - 1, e * (w + 9), -h * v + 4]]); ink('106,74,52', 1, 3.6); seg(e * (w + 4), -h * v - 3, e * (w + 5), -h * v + 5, '244,226,190', 1, 1.3); }
    shape([[-5, -h - 7], [-8, -h, -w * 0.8, -h * 0.82], [-w * 1.14, -h * 0.4, -w * 0.72, -2], [0, 4, w * 0.72, -2], [w * 1.14, -h * 0.4, w * 0.8, -h * 0.82], [8, -h, 5, -h - 7]]); g.closePath(); fill('#6a4a34'); ink('232,190,140', 1, 1.8); shape([[-5, -h - 7], [-9, -h - 13, -7, -h - 16], [0, -h - 13, 7, -h - 16], [9, -h - 13, 5, -h - 7]]); g.closePath(); fill('#7d5a40'); ink('232,190,140', 1, 1.4); for (const d of [-6, -8.4]) seg(-6, -h + d, 6, -h + d, '244,226,190', 1, 1.4);
    for (let n = 0; n < 9; n++) { const a = -w * 0.6 + ((n * 17) % 30), b = -h * (0.2 + ((n * 7) % 10) * 0.06); seg(a, b, a + 4, b + 2.4 * f, CLAY, 0.5, 0.8); } if (full < 0.6) for (let n = 0; n < 4; n++) { shape([[-15 + n * 8, -h * 0.82], [-11 + n * 8, -h * 0.5, -17 + n * 9, -h * 0.16]]); ink('244,210,164', 0.8 * (1 - full), 1.2); } else { shape([[w * 0.56, -h * 0.7], [w * 0.86, -h * 0.4, w * 0.56, -h * 0.14]]); ink('250,226,184', 0.8, 1.6); } });
  /** 旷野里的一丛小树：几根弯枝，叶子稀 */
  const bush = (x, y, z, now, s = 0) => at(x, y, 0, () => { g.scale(z, z); for (let n = 0; n < 11; n++) { const t = -Math.PI / 2 + (n - 5) * 0.235, r = 56 - Math.abs(n - 5) * 3 + ((n * 7 + s) % 5) * 3, w = Math.sin(now * 0.9 + n) * 1.2, ex = Math.cos(t) * r * 1.15 + w, ey = Math.sin(t) * r * 0.95, mx = Math.cos(t) * r * 0.36, my = Math.sin(t) * r * 0.66; shape([[(n - 5) * 1.3, 0], [mx, my, ex, ey]]); ink(WOODC, 0.95, 2.1); for (let m = 4; m < 10; m++) { const u = m / 9, px = 2 * u * (1 - u) * mx + u * u * ex, py = 2 * u * (1 - u) * my + u * u * ey, e = (m + n) % 2 ? 1 : -1; ell(px + e * 4, py - 2, 4.4, 2.3, e * 0.7); fill(m % 3 ? '#3c6a58' : '#54826a'); ink(LEAF, 0.8, 0.7); } } });
  /** 柽柳：k 长到几成，h 长成以后多高 */
  const tamarisk = (x, y, h, k, now) => { if (k <= 0.02) return; at(x, y, 0, () => { const s = h * lerp(0.16, 1, k); g.scale(s, s); for (const [a, b] of TAMARISK.limbs) for (const [c, w] of [[WOODC, 0.036], ['74,52,40', 0.022]]) { shape([[a * 0.05, 0.01], [a * 0.12, -0.24, a * lerp(0.6, 1, k), -0.2 + (b + 0.2) * lerp(0.6, 1, k)]]); ink(c, 1, w); } shape([[-0.075, 0.015], [-0.035, -0.08, -0.04, -0.2], [0.04, -0.2], [0.035, -0.08, 0.08, 0.015]]); g.closePath(); fill('#5a4030'); ink(WOODC, 1, 0.012);
    for (const [px, py, dx, dy, q, n] of TAMARISK.plumes) { if (q > k * 1.3) continue; const w = Math.sin(now * 0.9 + n + q * 6) * 0.012, m = lerp(0.5, 1, k); shape([[px, py], [px + dx * 0.6 * m, py - 0.05 * m, px + dx * m + w, py + dy * m]]); ink(q > 0.84 ? '222,182,190' : '150,190,162', 0.55 + 0.4 * q, 0.017); shape([[px, py], [px + dx * 0.5 * m, py - 0.09 * m, px + dx * 1.3 * m + w, py + (dy - 0.07) * m]]); ink(q > 0.72 ? '222,190,198' : '150,190,162', 0.7, 0.009); } }); };
  /** 拿矛的人：一点光，旁边立着矛 */
  const guard = (x, y, now, r = 4, a = 1, c = FOLKC) => see(a, () => { seg(x + r * 2, y + r * 1.6, x + r * 2, y - r * 5.6, WOODC, 1, 1.7); path([[x + r * 1.3, y - r * 5.6], [x + r * 2, y - r * 8], [x + r * 2.7, y - r * 5.6]]); g.closePath(); fill('#c9864e'); ink('250,206,150', 1, 0.9); light(x, y, r, c, 1); });
  const hagar = (x, y, now, a = 1, r = 7.2) => A.who(HAGAR, x, y, now, a, r, 1);
  /** 一串脚印，沿折线 P 走到 k */
  const tread = (P, k, c = GOLD, a = 0.85) => { const st = []; for (let n = 1; n < P.length; n++) { const [x0, y0] = P[n - 1], [x1, y1] = P[n], d = Math.hypot(x1 - x0, y1 - y0), N = Math.max(1, Math.round(d / 11)); for (let m = 0; m < N; m++) st.push([lerp(x0, x1, m / N), lerp(y0, y1, m / N)]); } if (k > 0.01) A.steps(st, k, c, a); };
  /** 说话：往 dir 方向散开的几道短弧 */
  const speak = (x, y, now, c, a, dir, reach = 60, wide = 0.42) => { if (a <= 0.01) return; for (let n = 0; n < 4; n++) { const t = (now * 0.27 + n / 4) % 1; g.beginPath(); g.arc(x, y, 15 + t * reach, dir - wide, dir + wide); ink(c, a * 1.15 * Math.sin(Math.PI * Math.min(1, t + 0.2)), 1.7); } };
  return { ...A, bush, guard, hagar, skin, speak, tamarisk, tread, waste, well };
}

export const BEATS = [
  { at: '到了上帝说过的那个时候', set: 'born', dur: 7, p: { on: 1 } },
  { at: '给这个儿子起名叫以撒', set: 'name', dur: 6.5, p: { on: 1 } },
  { at: '以撒生下来第八天', set: 'eighth', dur: 7.5, p: { on: 1 } },
  { at: '上帝让我有了笑声', set: 'laugh', dur: 7, p: { on: 1 } },
  { at: '撒拉还会给孩子喂奶', set: 'nurse', dur: 7, p: { on: 1 } },
  { at: '亚伯拉罕摆了盛大的筵席', set: 'feast', dur: 7.5, p: { on: 1 } },
  { at: '儿子在嬉笑', set: 'yard', dur: 6.5, p: { play: 1 } },
  { at: '赶出去', set: 'yard', dur: 7, p: { play: 0, out: 1 } },
  { at: '亚伯拉罕非常难受', set: 'torn', dur: 7, p: { on: 1 } },
  { at: '你都听她的', set: 'line', dur: 7.5, p: { on: 1 } },
  { at: '我也要使他成为一国', set: 'nation', dur: 7, p: { on: 1 } },
  { at: '拿了饼和一皮袋水', set: 'send', dur: 7.5, p: { on: 1 } },
  { at: '旷野里迷了路', set: 'lost', dur: 8, p: { on: 1 } },
  { at: '皮袋里的水喝完了', set: 'dry', dur: 7.5, p: { on: 1 } },
  { at: '离了大约一箭远', set: 'apart', dur: 7, p: { away: 1 } },
  { at: '夏甲，你怎么了', set: 'apart', dur: 7, p: { away: 1, call: 1 } },
  { at: '用手拉住他', set: 'apart', dur: 6.5, p: { away: 0, call: 0.45, hold: 1 } },
  { at: '她就看见一口水井', set: 'see', dur: 7, p: { on: 1 } },
  { at: '她去把皮袋装满了水', set: 'drink', dur: 7.5, p: { on: 1 } },
  { at: '成了弓箭手', set: 'archer', dur: 6.5, p: { on: 1 } },
  { at: '从埃及地给他娶来', set: 'wife', dur: 7.5, p: { on: 1 } },
  { at: '军队统帅非各来对亚伯拉罕说', set: 'visit', dur: 7, p: { on: 1 } },
  { at: '指着上帝起誓', set: 'oath', dur: 7.5, p: { on: 1 } },
  { at: '仆人强占了', set: 'seized', dur: 7.5, p: { on: 1 } },
  { at: '拿了羊和牛给亚比米勒', set: 'gift', dur: 7.5, p: { on: 1 } },
  { at: '七只母羊羔单独放在一边', set: 'seven', dur: 7, p: { on: 1 } },
  { at: '这口井是我挖的', set: 'dug', dur: 8, p: { on: 1 } },
  { at: '他们两个人在那里起了誓', set: 'sworn', dur: 7.5, p: { on: 1 } },
  { at: '栽了一棵柽柳', set: 'tree', dur: 8, p: { on: 1 } },
];
const START = Object.fromEntries([...new Set(BEATS.map((b) => b.set))].map((k) => [k, { on: 0 }]));
START.yard = { play: 0, out: 0 }; START.apart = { away: 0, call: 0, hold: 0 };

const sets = (K) => {
  const { g, at, ell, fill, ink, light, moon, path, ring, seg, sky } = K;
  const W = wild(K), H = house12(K), { pot } = H;
  const { abe, air, bowl, bush, cake, camp, chuckle, cradle, flint, folk, glory, ground, guard, hagar, haze, isaac, ishmael, king, longTent, oak, ox, ribbon, sarah, see, shape, sheep, skin, slab, speak, sun, tamarisk, tent, tread, waste, well, who } = W;
  /** 帐篷里面：毛织的墙、立柱、铺地 */
  const inside = (warm = 1) => { g.fillStyle = '#21171d'; g.fillRect(L - 300, -500, R - L + 600, 1300); for (let x = L; x < R; x += 13) { shape([[x, -200], [x + Math.sin(x) * 5, 60, x + Math.sin(x * 2) * 3, 208]]); ink(CLAY, 0.17, 1); } shape([[L, 26], [30, 56, 200, 22], [350, 56, R, 26]]); ink(CLAY, 0.8, 2.4); ground(206, '#3a2a26', 0.4); for (const x of [-150, 40, 360, 550]) seg(x, -200, x, 214, WOODC, 1, 4.6); haze(200, 214, 260, 130, 0.8 * warm, '255,190,120'); };
  /** 铺在地上的织毯 */
  const rug = (x, y, w, h) => { path([[x - w, y - h], [x + w, y - h], [x + w * 1.14, y + h], [x - w * 1.14, y + h]]); g.closePath(); fill('#6a3630'); ink('226,186,136', 1, 1.4); for (let n = 1; n < 6; n++) { const u = n / 6, m = lerp(w, w * 1.14, u); seg(x - m, lerp(y - h, y + h, u), x + m, lerp(y - h, y + h, u), n % 2 ? '214,120,90' : GOLD, 0.55, 1.3); } };
  /** 油灯：一只浅陶碟，边上一小朵火 */
  const lamp = (x, y, now) => { haze(x + 7, y - 9, 44, 36, 1, '255,196,120'); shape([[x - 10, y - 4], [x - 7, y + 3, x, y + 3], [x + 7, y + 3, x + 11, y - 5]]); g.closePath(); fill('#7a5238'); ink(CLAY, 1, 1.1); const w = Math.sin(now * 5) * 0.8; shape([[x + 7, y - 5], [x + 5, y - 10, x + 9 + w, y - 16], [x + 13, y - 10, x + 11, y - 5]]); g.closePath(); fill('#ffd890'); };
  /** 一群牲口 [x, y, 大小, 是不是牛]；dir 头朝哪边 */
  const flock = (list, dir, now, go = 0) => list.forEach(([x, y, z, o]) => at(x, y, 0, () => { g.scale(dir, 1); if (o) ox(0, 0, z, go ? now * 4 + x : 0); else sheep(0, 0, z, go ? now * 5 + x : x, 0); }));
  const lamb = (x, y, z, t) => at(x, y, 0, () => { g.scale(-1, 1); sheep(0, 0, z, t, 0); });
  /** 别是巴一带的营地：旷野加远处的小帐 */
  const beer = (now, o = {}) => { waste(now, { y: 158, soil: '#4f4438', ...o }); for (const [x, y, z] of [[-110, 204, 1.2], [-260, 192, 1], [520, 206, 1.2], [660, 194, 1]]) tent(x, y, z); };

  return {
    born({ now, p }) {
      // 夜里的帐篷里面：织毯上一点淡粉的光，从她里面分出一点小小的蓝白光；亚伯拉罕从门帘那边走近来
      const k = p.on, b = ease(cl(k * 1.7 - 0.25)); inside(); lamp(318, 212, now); pot(338, 254, 40); shape([[62, 44], [52, 130, 40, 208]]); g.lineTo(84, 208); g.quadraticCurveTo(76, 130, 62, 44); g.closePath(); fill('#141f3e'); for (const [x, y] of [[60, 92], [66, 134], [56, 160], [70, 176]]) { ell(x, y, 1.2, 1.2); fill('#dfe7fb'); } for (const e of [-1, 1]) for (let n = 0; n < 4; n++) { shape([[62, 44], [62 + e * (12 + n * 8), 130, 62 + e * (24 + n * 11), 208]]); ink(CLAY, 0.95 - n * 0.2, 1.6 - n * 0.2); } haze(220, -6, 190, 90, 0.8 * b, '255,240,204'); rug(218, 252, 92, 14);
      sarah(210, 236, now, 1, 8.4); if (b > 0.01) { haze(256, 242, 60 * b, 44 * b, b, ISAAC); isaac(lerp(210, 256, b), lerp(236, 243, b), now, cl(b * 2), lerp(2, 5.4, b)); } abe(lerp(66, 150, ease(k)), 236, now, 1, 7.4);
    },
    name({ now, p }) {
      // 亚伯拉罕把孩子举到高处，孩子一颤一颤地笑；父母两边也在笑
      const k = p.on, u = ease(cl(k * 1.6)), h = ease(cl(k * 2.4 - 1.2)), y = lerp(246, 190, u) - Math.abs(Math.sin(now * 3)) * 3 * h; camp(now, { night: 1, y: 170, soil: '#2b2c36', bright: 0.35 }); longTent(200, 214, 264, { door: 0 }); haze(200, y, 110 * u, 80 * u, 1.1 * u, ISAAC); for (const e of [-1, 1]) { shape([[200 + e * 10, 246], [200 + e * 24, lerp(246, 204, u), 200 + e * 10, y + 6]]); ink('255,226,158', 0.8 * u, 1.8); } isaac(200, y, now, 1, lerp(5, 8, u)); chuckle(200, y, now, h, ISAAC); abe(200, 250, now, 1, 7.6); sarah(262, 250, now, 1, 6.8); chuckle(262, 246, now, h * 0.9, SARAH);
    },
    eighth({ now, p }) {
      // 八个太阳排过去；石头上放着火石刀，光带从上面下来在孩子身上绕一圈
      const k = p.on, o = ease(cl(k * 2 - 0.9)); camp(now, { day: 0.36, y: 164, soil: '#31343a' }); glory(140, 6, 0.8, now, 60); for (let n = 0; n < 8; n++) { const m = ease(cl(k * 3 - n * 0.16)), x = 236 + n * 21, y = 52 + (n % 2) * 3; ring(x, y, 7, PALE, 0.4, 0.8); if (m > 0.01) { if (n === 7) sun(x, y, 8.4 * m, now, 1); else { ell(x, y, 7 * m, 7 * m); fill('rgba(214,170,96,0.85)'); } } }
      slab(276, 264, 1.35); flint(262, 250, 1.15, -0.05); ribbon([[140, 40], [120, 90], [156, 142], [142, 196]], ease(cl(k * 1.8)), 12, now, 1); isaac(142, 214, now, 1, 6); haze(142, 216, 80 * o, 50 * o, 0.8 * o, '150,190,255'); abe(84, 222, now, 1, 7.8);
    },
    laugh({ now, p }) {
      // 撒拉的笑从帐门口一圈圈传出去，传到谁那里，谁的光也一颤一颤
      const k = p.on, f = 20 + ease(k) * 300; camp(now, { day: 0.44, y: 158, soil: '#34383a' }); longTent(200, 200, 210, { door: 0 }); haze(200, 224, 150 * k, 60 * k, 1, SARAH); for (let n = 0; n < 5; n++) { const q = ((now * 0.16 + n / 5) % 1) * f; for (const e of [0, Math.PI]) { ell(200, 226, q + 14, (q + 14) * 0.32, 0, e - 0.7, e + 0.7); ink(SARAH, 1.1 * (1 - q / 330), 1.6); } }
      [[96, 212], [60, 244], [120, 256], [292, 212], [338, 240], [276, 258], [30, 214], [372, 214], [-60, 236], [-140, 250], [460, 238], [560, 252], [200, 274]].forEach(([x, y], n) => { const m = cl((f - Math.hypot(x - 200, (y - 226) * 2)) / 40); folk(x, y - Math.abs(Math.sin(now * 6.5 + n)) * 5 * m, now, 1, 4.4 + m * 1.4, m > 0.5 ? '255,232,196' : FOLKC); if (m > 0.3) chuckle(x, y, now + n, 0.62 * m, '255,232,196'); }); isaac(224, 240, now, 1, 4.2); sarah(196, 226, now, 1, 8.6); chuckle(196, 226, now, 1, SARAH);
    },
    nurse({ now, p }) {
      // 帐篷里的近景：她的光抱着孩子的光，奶白色的小点一粒粒流过去，孩子亮起来
      const k = p.on, a = ease(k); inside(0.7); lamp(66, 214, now); cradle(322, 262, 1.15, 0); rug(200, 266, 104, 12); haze(190, 200, 150, 100, 1.2, SARAH); for (let n = 0; n < 3; n++) { ell(196, 206, 58 + n * 9, 44 + n * 7, 0, 0.25, Math.PI - 0.25); ink(SARAH, 0.95 - n * 0.28, 2.4 - n * 0.5); } sarah(176, 184, now, 1, 15); for (let n = 0; n < 9; n++) { const t = (now * 0.3 + n / 9) % 1; ell(lerp(188, 220, t), lerp(190, 214, t) + Math.sin(t * Math.PI) * 5, 2, 2); fill(`rgba(255,250,240,${Math.sin(Math.PI * t)})`); } haze(224, 216, 70 * a, 50 * a, a, ISAAC); isaac(224, 217, now, 1, lerp(5, 9.5, a)); abe(300, 210, now, 0.95, 7.2);
    },
    feast({ now, p }) {
      // 帐篷前铺开长长的席子，饼、奶、肉、罐子一样样摆上来，人围坐两边；孩子自己摇摇晃晃走向父亲
      const k = p.on, q = (n) => ease(cl(k * 3.2 - n * 0.24)); camp(now, { day: 0.42, y: 156, soil: '#383a36', far: 1 }); longTent(110, 192, 170, { door: 0.1 }); oak(332, 188, 100, now, 1); path([[24, 212], [376, 212], [406, 254], [-6, 254]]); g.closePath(); fill('#6a3630'); ink('226,186,136', 1, 1.5); for (let n = 1; n < 6; n++) { const u = n / 6; seg(lerp(24, -6, u), lerp(212, 254, u), lerp(376, 406, u), lerp(212, 254, u), n % 2 ? '214,120,90' : GOLD, 0.5, 1.2); }
      [[98, 2], [200, 1], [300, 0], [52, 0], [146, 3], [252, 1], [344, 2]].forEach(([x, m], n) => see(q(n), () => { const y = (n < 3 ? 226 : 246) - (1 - q(n)) * 14; if (m === 0) bowl(x, y, 34, '#f3f1e6'); else if (m === 1) for (let e = 0; e < 5; e++) cake(x, y - 2 - e * 4, 15); else if (m === 2) { pot(x, y + 1, 26); bowl(x + 24, y, 18, '#f8f8f4'); } else { ell(x, y - 3, 30, 9); fill('#7a5238'); ink(CLAY, 1, 1.2); for (const [a, b, r] of [[-13, -8, 9], [3, -11, 11], [16, -7, 8]]) { ell(x + a, y + b, r, r * 0.6); fill('#8a4a30'); ink('240,180,130', 1, 1.1); } } })); for (let n = 0; n < 13; n++) folk(6 + n * 32 + (RND[n + 5] - 0.5) * 18, 199 + RND[n + 25] * 10, now, 1, 3.6 + RND[n + 45] * 1.4, n % 3 ? FOLKC : '255,232,196');
      const u = ease(k), x = lerp(150, 244, u); tread([[150, 276], [246, 276]], u, ISAAC); sarah(132, 268, now, 1, 7); isaac(x + Math.sin(u * 22) * 2, 269 - Math.abs(Math.sin(u * 18)) * 4, now, 1, 5); abe(272, 266, now, 1, 7.8);
    },
    yard({ now, p }) {
      // 筵席旁：大一点的橙光蹦来蹦去地笑，小的蓝白光看着他；撒拉在帐门口。然后她插到中间，把夏甲母子推往暗处，自己护住以撒
      const h = p.play, o = ease(p.out); camp(now, { day: lerp(0.4, 0.22, o), y: 160, soil: '#33353a', far: 0 }); for (const [x, y, z] of [[-100, 206, 1.2], [-240, 192, 1], [600, 200, 1]]) tent(x, y, z); const [dx] = longTent(104, 206, 188, { door: 0.1 }); flock([[-20, 236, 0.7], [16, 268, 0.8], [-70, 262, 0.9]], 1, now); if (o > 0.01) { const q = g.createLinearGradient(262, 0, 420, 0); q.addColorStop(0, 'rgba(5,8,18,0)'); q.addColorStop(1, `rgba(5,8,18,${0.72 * o})`); g.fillStyle = q; g.fillRect(262, -400, 1000, 1200); }
      const jx = lerp(236 + Math.sin(now * 2.2) * 24 * h, 318, o), jy = lerp(236 - Math.abs(Math.sin(now * 4.4)) * 18 * h, 244, o); if (o > 0.01) { tread([[226, 262], [330, 262]], o, HAGAR); speak(214, 238, now, SARAH, o, 0, 74, 0.5); } hagar(lerp(312, 352, o), lerp(222, 240, o), now, 1, 7); ishmael(jx, jy, now, 1, 6); chuckle(jx, jy, now, h * (1 - o), HAGAR); isaac(lerp(176, 152, o), 248, now, 1, 4.6); sarah(lerp(dx + 8, 200, o), lerp(210, 238, o), now, 1, 7.6); if (o > 0.01) for (let n = 0; n < 2; n++) { ell(152, 248, 18 + n * 7, 14 + n * 5, 0, 0.5, 5.6); ink(SARAH, (0.9 - n * 0.3) * o, 1.5); } abe(lerp(60, 78, o), 244, now, 1, 6.8);
    },
    torn({ now, p }) {
      // 夜里，两边各一个儿子，两条光线都连在他身上，被拉得又细又紧；他的光暗下去
      const k = ease(p.on), a = 1 - 0.42 * k; sky(1); K.hills(166, L, R, 0.8); ground(166, '#262832', 0.5); longTent(52, 212, 128, { door: 0.2, lit: 0.8 }); tent(356, 206, 1.05, 1, 1); for (const [x, y, z] of [[-110, 204, 1.1], [500, 212, 1.2], [640, 196, 1]]) tent(x, y, z); const lx = lerp(150, 70, k), rx = lerp(250, 330, k); for (const [x, c] of [[lx, ISAAC], [rx, HAGAR]]) { shape([[200, 236], [(200 + x) / 2, lerp(262, 240, k), x, 238]]); ink(c, 0.95, lerp(3.4, 1.2, k)); } isaac(lx, 238, now, 1, 5.4); ishmael(rx, 238, now, 1, 6.2); who(GOLD, 200, lerp(232, 238, k), now, a, lerp(8, 6.6, k), 2);
    },
    line({ now, p }) {
      // 上面的光对他说话；以撒的光后面，一点接一点的小光排成一条长路，通到天边
      const k = p.on; sky(1); K.hills(150, L, R, 0.8); ground(150, '#272a34', 0.5); longTent(60, 200, 128, { door: 0.2 }); glory(150, 14, 1, now, 74); speak(150, 40, now, '255,232,176', 1, Math.PI / 2, 130, 0.3); const F = (u) => [186 + 196 * u + Math.sin(u * 5) * 22, 250 - 92 * u ** 0.8]; for (let n = 26; n >= 0; n--) { const u = n / 26, a = ease(cl(k * 2 - u * 1.1 - 0.1)), [x, y] = F(u), z = lerp(1, 0.34, u); if (n && a > 0.01) { haze(x, y, 20 * z, 14 * z, 0.8 * a, ISAAC); light(x + (n % 2 ? 5 : -5) * z, y, 4.4 * z, ISAAC, a); } } isaac(186, 250, now, 1, 6.4); sarah(92, 246, now, 1, 6.6); abe(136, 240, now, 1, 7.6);
    },
    nation({ now, p }) {
      // 旷野上以实玛利一点橙光，四面的沙丘上一处处亮起橙色的灯火和帐篷，越来越多
      const k = p.on; sky(1); K.hills(140, L, R, 0.8); for (const [y, c, f] of [[142, '#3a3032', 0.013], [176, '#443734', 0.017], [214, '#4e3f38', 0.012]]) { const pts = []; for (let x = L; x <= R; x += 8) pts.push([x, y + Math.sin(x * f + y) * 8]); path(pts); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill(c); path(pts); ink(CLAY, 0.8, 1.1); } glory(200, 8, 0.75, now, 64); for (let n = 0; n < 64; n++) { const x = L + 20 + RND[n] * (R - L - 40), u = RND[n + 80], y = 158 + u * 116, d = Math.hypot(x - 200, (y - 236) * 2.2); if (d < 44) continue; const a = ease(cl(k * 2.3 - d / 330)), z = 0.4 + u * 0.55; if (a <= 0.01) continue; if (n % 3 === 0) tent(x, y, z * 0.9, a); light(x + 20 * z, y + 4, 1.8 + 1.8 * z, HAGAR, a); if (n % 2) light(x + 32 * z, y + 1, 1.4 + 1.5 * z, HAGAR, a); } haze(200, 236, 130 * k, 50 * k, 1, HAGAR); ishmael(200, 238, now, 1, 8.6);
    },
    send({ now, p }) {
      // 天刚亮，近处一只鼓鼓的水袋和一摞饼，从亚伯拉罕这边递到夏甲那边
      const k = ease(p.on), x = lerp(160, 256, k), y = lerp(250, 236, ease(cl(p.on * 1.5))); camp(now, { day: 0.55, y: 164, soil: '#3f3c3a', far: 0 }); haze(330, 164, 260, 60, 1.1, '255,176,110'); longTent(30, 206, 150, { door: 0.4, lit: 0.7 }); ell(x - 10, y + 24, 60, 8); fill('rgba(8,12,24,0.4)'); for (let n = 0; n < 4; n++) cake(x - 44, y + 12 - n * 5.4, 18); shape([[x - 66, y + 8], [x - 58, y + 24, x - 44, y + 24], [x - 30, y + 24, x - 22, y + 8]]); g.closePath(); fill('#7a6a52'); ink('232,214,170', 1, 1.2); if (k > 0.3) { shape([[x + 14, y - 40], [x + 30, y - 46, 300, 208]]); ink(WOODC, k, 2.2); } skin(x + 6, y + 22, 0.92, 1); abe(110, 214, now, 1, 8.6); hagar(306, 212, now, 1, 8.8); ishmael(340, 236, now, 1, 6.2);
    },
    lost({ now, p }) {
      // 从高处看旷野：脚印绕来绕去，绕回自己走过的地方；太阳很毒，前面什么也没有
      const k = ease(p.on), P = [[-30, 262], [70, 250], [150, 264], [240, 246], [300, 214], [262, 184], [184, 190], [150, 222], [204, 250], [286, 258], [344, 226], [330, 186], [276, 172]]; waste(now, { day: 0.75, y: 138, soil: '#6b5340', skip: (x, y) => x > 60 && x < 380 && y < 200 && y > 160 }); sun(120, 50, 17, now); haze(200, 150, 420, 30, 0.7, '255,220,160'); tread(P, k, '250,206,160', 0.95); const F = H.along(P), [x, y] = F(k), [a, b] = F(Math.max(0, k - 0.055)); ishmael(a, b - 9, now, 1, 4.8); hagar(x, y - 11, now, 1, 6);
    },
    dry({ now, p }) {
      // 近处：水袋一点点瘪下去，最后一滴掉下来，地上干裂；后面小树丛底下，孩子的光暗了
      const k = p.on, e = ease(cl(k * 1.1 - 0.06)); waste(now, { day: 0.62, y: 146, soil: '#6b5340', skip: (x, y) => x > 20 && x < 390 && y > 180 }); for (let n = 0; n < 15; n++) { const x = L + 20 + n * 84, y = 212 + (n % 3) * 24; path([[x, y], [x + 22, y + 6], [x + 34, y - 4], [x + 60, y + 5]]); ink('40,26,20', 0.8, 1.4); path([[x + 22, y + 6], [x + 16, y + 18]]); ink('40,26,20', 0.8, 1.2); } sun(66, 40, 15, now); ell(286, 236, 66, 11); fill('rgba(10,12,22,0.5)'); bush(286, 238, 1.55, now); haze(316, 228, 50, 30, 0.9, HAGAR); ishmael(316, 230, now, 1 - 0.25 * e, 7 - e); skin(112, 266, 1.5, 1 - e, 1); const t = (now * 0.42) % 1; if (e < 0.95) { ell(152, 246 + t * 22, 2.2, 3.2); fill(`rgba(150,206,255,${1 - e})`); } ell(152, 270, 15 * (1 - e) + 3, 3); fill(`rgba(70,120,180,${0.7 * (1 - e)})`); hagar(200, 238, now, 1, 7.6);
    },
    apart({ now, p }) {
      // 小树丛底下的孩子在左边，她隔得远远地坐在右边哭。光从上面来，声音从孩子那里升上去、落到她这里；然后她走回来，拉住他
      const w = ease(p.away), c = ease(p.call), h = ease(p.hold); waste(now, { day: lerp(0.5, 0.4, c), y: 150, soil: '#5e4a3c', skip: (x, y) => x > 20 && x < 390 && y > 190 }); glory(200, 4, c, now, 78); ell(74, 248, 58, 10); fill('rgba(10,12,22,0.5)'); bush(66, 246, 1.3, now); const x = lerp(122, 334, w); tread([[112, 262], [330, 262]], Math.max(w, h), '250,206,160', 0.9); if (h > 0.01) tread([[326, 250], [116, 250]], h, HAGAR, 0.95); if (c > 0.01) { speak(84, 226, now, HAGAR, c * (1 - h), -0.95, 130, 0.22); speak(214, 34, now, '255,232,176', c * (1 - h), 1.03, 190, 0.2); }
      const cry = w * (1 - 0.6 * c); for (let n = 0; n < 8; n++) { const t = (now * 0.36 + n / 8) % 1, e = n % 2 ? 1 : -1; ell(x + e * (8 + t * 12), 238 - Math.sin(Math.PI * Math.min(1, t * 1.2)) * 9 + t * 22, 1.7, 2.7); fill(`rgba(190,220,255,${cry * (1 - t)})`); } if (h > 0.4) { haze(100, 236, 80 * h, 48 * h, h, HAGAR); ell(104, 236, 35, 21); ink(HAGAR, (h - 0.4) * 1.6, 2); } ishmael(88, 238, now, lerp(0.75, 1, Math.max(c * 0.4, h)), lerp(5.4, 6.4, h)); hagar(x, 236, now, 1, 7.8);
    },
    see({ now, p }) {
      // 本来只有一片昏暗的荒地；暗影像帘子一样往两边让开，中间露出一口井，水亮着
      const k = p.on, o = ease(cl(k * 1.4 - 0.1)); waste(now, { day: 0.42, y: 152, soil: '#5e4a3c', skip: (x, y) => x > 130 && x < 370 && y > 190 }); well(244, 240, 1.35, now, 0.35 + 0.65 * o); for (let n = 0; n < 8; n++) { const x = 172 + n * 21; if (x > 196 && x < 296) continue; W.plant('grass', x, 252 + (n % 2) * 8, 0.9 * o, now, n); } const m = 252 * o; for (const e of [-1, 1]) { const x0 = 244 + e * m, q = g.createLinearGradient(x0 - e * 46, 0, x0 + e * 30, 0); q.addColorStop(0, 'rgba(8,9,18,0)'); q.addColorStop(1, `rgba(8,9,18,${0.86 * (1 - 0.72 * o)})`); g.fillStyle = q; if (e > 0) g.fillRect(x0 - 46, -400, 1400, 1100); else g.fillRect(x0 - 1354, -400, 1400, 1100); } glory(244, 8, 0.4 + 0.6 * o, now, 66); if (o > 0.1) for (let n = 0; n < 7; n++) seg(226 + n * 6, 64 + (n % 3) * 9, 214 + n * 10, 214, '255,240,204', 0.3 * o, 1.2); hagar(118, 240, now, 1, 8); ishmael(88, 248, now, 0.8, 5.6);
    },
    drink({ now, p }) {
      // 井边：水袋从井里提上来，装满了；水倒进碗里给孩子，孩子的光亮起来
      const k = p.on, u = ease(cl(k * 1.8)), d = ease(cl(k * 2.2 - 1.1)); waste(now, { day: 0.5, y: 150, soil: '#5e4a3c', skip: (x, y) => y > 180 && x > 10 && x < 390 }); well(116, 246, 1.5, now, 1); const y = lerp(238, 178, u), x = lerp(116, 206, d); if (d < 0.5) { shape([[116, y - 58], [118, y - 84, 168, 150]]); ink(WOODC, 1 - d * 2, 2.2); } at(x, lerp(y, 214, d), lerp(0, 1.02, d), () => skin(0, 0, 0.95, lerp(0.35, 1, u), 0)); for (let n = 0; n < 5; n++) { const t = (now * 0.7 + n / 5) % 1; ell(108 + n * 4, y + 4 + t * 40, 1.4, 2.4); fill(`rgba(150,206,255,${(1 - t) * u * (1 - d)})`); } if (d > 0.7) { shape([[262, 182], [274, 190, 276, 232]]); ink('120,180,236', (d - 0.7) * 3.4, 4.6); shape([[262, 182], [274, 190, 276, 232]]); ink('232,240,255', (d - 0.7) * 3, 1.3); } bowl(278, 262, 58, '#3f78b8', 0.3 + 0.7 * d); haze(332, 238, 80 * d, 60 * d, d, HAGAR); ishmael(332, 238, now, lerp(0.55, 1, d), lerp(5.4, 8.4, d)); hagar(lerp(170, 212, d), lerp(150, 158, d), now, 1, 8);
    },
    archer({ now, p }) {
      // 旷野里长大了的橙光，一张大弓拉开，箭飞出去，插在远处的沙坡上；上面有光同在
      const k = p.on, pull = k < 0.42 ? ease(k / 0.42) : 0, f = ease(cl((k - 0.42) * 2.4)); waste(now, { day: 0.46, y: 166, soil: '#5e4a3c', skip: (x, y) => x > 40 && x < 170 && y > 180 }); W.slope((x) => 246 - Math.min(90, Math.max(0, x - 236) * 0.32) + Math.sin(x * 0.02) * 3, '#4e3d34'); glory(96, 0, 0.7, now, 60); at(112, 200, -0.16, () => { g.scale(1.5, 1.5); const B = () => shape([[-4, -42], [22, 0, -4, 42]]); B(); ink('255,226,158', 1, 6); B(); ink('122,78,44', 1, 3.6); path([[-4, -42], [-4 - pull * 24, 0], [-4, 42]]); ink(LAMP, 1, 1.2); });
      const arrow = (x, y, t, stuck = 0) => at(x, y, t, () => { seg(-56, 0, 0, 0, WOODC, 1, 2.2); if (!stuck) { path([[0, -4.4], [13, 0], [0, 4.4]]); g.closePath(); fill('#c9864e'); ink('250,206,150', 1, 1); } for (const e of [-1, 1]) { path([[-56, 0], [-62, e * 5], [-50, e * 5], [-44, 0]]); g.closePath(); fill('#dfe7fb'); } }); const ax = lerp(150 - pull * 34, 318, f), ay = lerp(194 + pull * 6, 220, f) - Math.sin(Math.PI * f) * 66; arrow(ax, ay, lerp(-0.16, 0.6, f), f > 0.97); ishmael(74, 214, now, 1, 10);
    },
    wife({ now, p }) {
      // 左边天边是埃及的金字塔；夏甲从那边带来一点青色的光，走到右边以实玛利的帐篷前
      const k = ease(p.on), P = [[52, 178], [112, 196], [196, 232], [268, 246]], F = H.along(P); waste(now, { day: 0.5, y: 152, soil: '#5e4a3c', skip: (x, y) => x > 220 && x < 390 && y > 190 }); H.pyramid(24, 152, 0.36); H.pyramid(62, 152, 0.24); K.palm(98, 156, 20, 0.8); K.palm(-60, 158, 24, 0.8); for (const [x, w, h] of [[300, 90, 50], [372, 110, 66], [470, 130, 58]]) { path([[x - w, 154], [x - w * 0.42, 154 - h * 0.7], [x - w * 0.2, 154 - h * 0.62], [x, 154 - h], [x + w * 0.34, 154 - h * 0.66], [x + w, 154]]); g.closePath(); fill('#3a2f3e'); ink(CLAY, 0.8, 1.1); } longTent(318, 222, 150, { door: -0.1 }); tread(P, k, HAGAR, 0.9); const [x, y] = F(k), [a, b] = F(Math.max(0, k - 0.13)), z = lerp(0.5, 1, k); hagar(a, b - 6, now, 1, 7 * z); who(EGYPT, x, y - 4, now, 1, 6.4 * z, 1); ishmael(306, 246, now, 1, 8.4); haze(287, 268, 96, 30, 2.6 * cl(k - 0.8), '255,226,158');
    },
    visit({ now, p }) {
      // 王从左边来，后面跟着统帅和一排拿矛的人；亚伯拉罕在帐篷前，四周是他的羊群，上面有光
      const k = ease(p.on), x = lerp(-90, 138, k); beer(now, { day: 0.5 }); glory(296, 0, 0.8, now, 64); longTent(320, 204, 150, { door: -0.1 }); flock([[366, 246, 0.6], [338, 268, 0.72], [390, 272, 0.76], [450, 250, 0.7]], -1, now); for (let n = 0; n < 7; n++) guard(x - 62 - n * 20, 238 + (n % 2) * 13, now, 3.8); guard(x - 34, 242, now, 5.4, 1, CHIEF); king(x, 236, now, 1, 8); abe(238, 236, now, 1, 8); speak(x, 234, now, KING, cl(k * 5 - 4), 0, 56);
    },
    oath({ now, p }) {
      // 王身后一大两小三点紫光（他、儿子、孙子）；亚伯拉罕的光带升到上面的光里，再落到他们那边
      const k = p.on; beer(now, { night: 1, soil: '#373238' }); glory(200, 6, 1, now, 74); ribbon([[288, 232], [300, 150], [262, 62], [200, 34], [132, 66], [92, 150], [98, 218]], ease(k), 12, now, 1); king(98, 240, now, 1, 8.4); king(62, 246, now, ease(cl(k * 2)), 6.2); king(34, 252, now, ease(cl(k * 2 - 0.5)), 4.6); abe(288, 240, now, 1, 8.6); longTent(364, 202, 110, { door: -0.3 });
    },
    seized({ now, p }) {
      // 井口被一圈拿棍子的人围住，羊渴着挤在外面过不来；亚伯拉罕对王指着这口井
      const k = ease(p.on), q = lerp(1.9, 1, k); beer(now, { day: 0.44, skip: (x, y) => x > 130 && x < 390 && y > 180 }); well(238, 232, 1.05, now, 0.7); flock([[334, 226, 0.72], [368, 250, 0.82], [330, 270, 0.86], [396, 224, 0.7], [450, 256, 0.8]].map(([x, y, z]) => [x - (1 - k) * 20, y, z]), -1, now, k < 0.95 ? 1 : 0); for (let n = 0; n < 9; n++) { const t = (n / 9) * TAU + 0.3, x = 238 + Math.cos(t) * 62 * q, y = 230 + Math.sin(t) * 26 * q, a = cl(k * 3); seg(x + 7, y + 7, x + 9, y - 19, WOODC, a, 2.2); light(x, y, 5.4, '176,176,236', a); } king(58, 224, now, 1, 7.8); abe(112, 252, now, 1, 7.8); speak(112, 252, now, GOLD, k, Math.PI + 0.45, 38);
    },
    gift({ now, p }) {
      // 羊和牛一只只从亚伯拉罕这边走到王那边；两个人中间一条光带接起来
      const k = ease(p.on), d = (1 - k) * 190, go = k < 0.97; beer(now, { day: 0.5 }); longTent(364, 200, 120, { door: -0.2 }); ribbon([[92, 190], [146, 154], [214, 150], [286, 190]], ease(cl(p.on * 2 - 0.9)), 11, now, 1); king(82, 200, now, 1, 8); guard(48, 206, now, 5, 1, CHIEF); abe(298, 200, now, 1, 8.2); flock([[70 + d, 236, 0.72, 1], [146 + d, 232, 0.72, 1], [-40 + d, 262, 0.7, 1], [24 + d, 268, 0.7], [66 + d, 274, 0.74], [108 + d, 266, 0.7], [150 + d, 274, 0.74], [192 + d, 266, 0.7]], -1, now, go);
    },
    seven({ now, p }) {
      // 一大群羊里，七只小母羊羔走出来，另站成一排，身上有光；王在旁边问
      const k = ease(p.on), go = k < 0.97; beer(now, { day: 0.46, skip: (x, y) => y > 200 }); flock([[318, 194, 0.62], [352, 206, 0.68], [290, 210, 0.66], [388, 198, 0.64], [334, 226, 0.74], [376, 232, 0.76], [440, 214, 0.7], [500, 230, 0.74]], -1, now); haze(176, 254, 170 * k, 34 * k, 1.1 * k, '255,232,176'); for (let n = 0; n < 7; n++) lamb(lerp(300 + (n % 4) * 16, 74 + n * 34, k), lerp(218 + (n % 3) * 8, 268, k), 0.56, go ? now * 6 + n : n); king(56, 208, now, 1, 8); speak(56, 206, now, KING, k, 0.2, 60); guard(22, 214, now, 5, 1, CHIEF); abe(206, 210, now, 1, 8.2);
    },
    dug({ now, p }) {
      // 把地切开来看：井一尺一尺往下挖，挖到底下的水；七只羊羔在王那边，作见证
      const k = p.on, d = ease(cl(k * 1.5)), G = 168; air(0.5, G); K.hills(G, L, R, 0.8); g.fillStyle = '#5e4a3c'; g.fillRect(L - 300, G, R - L + 600, 700); seg(L, G, R, G, CLAY, 1, 1.6); for (const [y, c] of [[196, '#523f36'], [228, '#463632'], [258, '#3a2e30']]) { const pts = []; for (let x = L; x <= R; x += 8) pts.push([x, y + Math.sin(x * 0.03 + y) * 3]); path(pts); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill(c); path(pts); ink(CLAY, 0.5, 1); } for (let n = 0; n < 60; n++) { const x = L + RND[n] * (R - L), y = 178 + RND[n + 70] * 78; if (Math.abs(x - 222) < 34) continue; ell(x, y, 3 + RND[n + 140] * 4, 2 + RND[n + 140] * 2); fill('#75604e'); ink(CLAY, 0.5, 0.7); }
      g.fillStyle = '#24508c'; g.fillRect(L - 300, 274, R - L + 600, 60); seg(L, 274, R, 274, LAMP, 0.7, 1.2); const b = lerp(G + 6, 284, d); path([[202, G], [202, b], [242, b], [242, G]]); g.closePath(); fill('#0a0e1a'); for (const x of [202, 242]) for (let y = G + 8; y < b; y += 11) { ell(x, y, 5, 5); fill('#665966'); ink('206,196,190', 0.95, 1); } const w = ease(cl(k * 3 - 2)); if (w > 0.01) { const y = lerp(282, 252, w); g.fillStyle = '#3f78b8'; g.fillRect(207, y, 30, 290 - y); seg(207, y, 237, y, '232,240,255', 1, 1.6); haze(222, y, 50, 34, w, '150,200,255'); }
      shape([[252, G], [264, G - 8, 278, G - 14 * d], [304, G - 12 * d, 332, G]]); g.closePath(); fill('#75604e'); ink(CLAY, 1, 1); if (d < 0.98) { abe(222, b - 12 - Math.abs(Math.sin(now * 4)) * 5, now, 1, 6); for (let n = 0; n < 5; n++) { const t = (now * 0.8 + n / 5) % 1; ell(228 + n * 7 + t * 12, G - 4 - Math.sin(Math.PI * t) * 26, 2.4, 1.8); fill('#8a7058'); } } else abe(222, G - 14, now, 1, 8);
      for (let n = 0; n < 7; n++) lamb(182 - n * 23, G + 1, 0.5, n); king(14, G - 14, now, 1, 7.6);
    },
    sworn({ now, p }) {
      // 井在中间，两点光在两边，一圈光绕着井合上：起誓。然后王和他的人往左边远处走了，圈还亮着
      const k = p.on, o = ease(cl(k * 2)), a = ease(cl(k * 2 - 1)); waste(now, { night: 1, y: 156, soil: '#3a3238', skip: (x, y) => x > 90 && x < 320 && y > 190 }); tent(470, 210, 1.2); tent(620, 196, 1); longTent(344, 200, 128, { door: -0.2 }); for (let n = 0; n < 7; n++) lamb(lerp(120 + n * 9, 66 - n * 20, a), lerp(196, 188, a) + (n % 2) * 4, lerp(0.42, 0.34, a), a > 0 && a < 1 ? now * 6 + n : n); haze(206, 240, 160 * o, 60 * o, o); well(206, 246, 1.25, now, 1); if (o > 0.01) for (const d of [0, 7]) { ell(206, 240, 84 + d, 34 + d * 0.6, 0, -Math.PI / 2, -Math.PI / 2 + TAU * o); ink('255,226,158', d ? 0.5 : 1, d ? 1 : 2.6); } tread([[104, 236], [30, 206], [-30, 190]], a, KING, 0.9); const x = lerp(108, 22, a), y = lerp(238, 194, a), z = lerp(1, 0.6, a); guard(x - 26 * z, y + 2, now, 4.6 * z, 1, CHIEF); king(x, y, now, 1, 8 * z); abe(304, 240, now, 1, 8.4);
    },
    tree({ now, p }) {
      // 井边栽下一棵小柽柳，慢慢长成一棵枝叶像羽毛的树；他在树下，声音往上去；月亮走过天上
      const k = p.on, a = ease(cl(k * 1.15)); beer(now, { night: 1, soil: '#3a3438', skip: (x, y) => x > 60 && x < 340 && y > 180 }); moon(lerp(60, 334, ease(k)), 54 - Math.sin(Math.PI * k) * 14, 1); longTent(332, 212, 128, { door: -0.2 }); well(84, 246, 0.95, now, 1); ell(196, 254, 24 + 60 * a, 5 + 7 * a); fill('rgba(8,12,24,0.42)'); tamarisk(196, 254, 186, a, now); for (let n = 0; n < 7; n++) { ell(180 + n * 5.4, 256 + (n % 2) * 2, 4, 2.4); fill('#75604e'); } abe(250, 246, now, 1, 8.2); speak(250, 242, now, GOLD, 1, -Math.PI / 2, 90, 0.36);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
