// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《创世记》第 22 章故事版的画面：上帝的吩咐、三天的路、父子两个人一同走上山、坛、被叫住、灌木里的公羊、星和沙、拿鹤家的消息。
// 光的说法照第 17、21 章：上帝和使者 = 没有轮廓的金光；亚伯拉罕 金带两道光圈，以撒 蓝白带两道光圈，仆人 小的蓝白；利百加 淡粉。
// 克制：不画捆绑，也不画举刀。坛上只有石头、柴和一点安静的光；刀只有一道光，停在旁边半空，再放回地上。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, seeded } from '../kit.js';
import { LEAF, WOODC } from '../genesis-kit.js';
import { CLAY } from './genesis-2.js';
import { house12 } from './genesis-12.js';
import { FOLKC, HAGAR, ISAAC, SARAH } from './genesis-17.js';
import { wild } from './genesis-21.js';

const NAHOR = '236,190,130', MILCAH = '206,190,240', REUMAH = '170,216,190', ROCK = '206,196,190';
const RND = (() => { const q = seeded(2222); return Array.from({ length: 900 }, q); })();
const STARRY = (() => { const q = seeded(2217); return Array.from({ length: 420 }, () => [L + q() * (R - L), -60 + q() * 206, 0.5 + q() * 1.3, q(), q() * 9]); })();
const SAND = (() => { const q = seeded(2218); return Array.from({ length: 1100 }, () => [L + q() * (R - L), q(), q(), q()]); })();
const PLACES = (() => { const q = seeded(2224), out = []; for (let n = 0; n < 1200 && out.length < 52; n++) { const u = q(), x = L + q() * (R - L), y = 150 + u * 124; if (out.some((o) => Math.hypot(o[0] - x, (o[1] - y) * 1.9) < 40 + u * 16) || Math.hypot(x - 200, (y - 222) * 1.6) < 58) continue; out.push([x, y, 0.42 + u * 0.42, q()]); } return out.sort((a, b) => a[1] - b[1]); })();

export const BEATS = [
  ['上帝试验亚伯拉罕', 'call', 6.5], ['你独一的儿子，你所爱的以撒', 'only', 7], ['在我要指给你的一座山上', 'point', 7.5],
  ['劈好了燔祭用的柴', 'split', 7], ['带上两个仆人和儿子以撒', 'days', 8], ['远远地看见了那地方', 'afar', 6.5],
  ['你们和驴留在这里', 'stay', 7], ['自己手里拿着火和刀', 'load', 7.5],
  ['以撒叫他', 'climb', 6.5, { u: 0.24, hail: 1 }], ['作燔祭的羊羔在哪里呢', 'climb', 7, { u: 0.42, hail: 0, lamb: 1 }], ['上帝自己会预备作燔祭的羊羔', 'climb', 7, { u: 0.6, lamb: 0, reply: 1 }],
  ['两个人一同走。', 'together', 8],
  ['在那里筑了坛', 'altar', 8, { build: 1 }], ['放在坛上的柴上面', 'altar', 7, { build: 1, laid: 1, dark: 0.45 }], ['伸手拿起刀', 'altar', 6.5, { build: 1, laid: 1, dark: 1, knife: 1 }],
  ['从天上呼唤他', 'altar', 6.5, { build: 1, laid: 1, dark: 0.35, knife: 1, voice: 1 }], ['不要对这孩子下手', 'altar', 7, { build: 1, laid: 1, knife: 0, voice: 0.7, zoom: 1.6, zx: 180, zy: 210 }], ['你是敬畏上帝的了', 'altar', 7, { build: 1, laid: 0, voice: 0.7, safe: 1 }],
  ['两只角被灌木丛缠住了', 'ram', 7], ['代替他的儿子', 'offer', 8], ['在耶和华的山上会预备好', 'mount', 7.5],
  ['第二次从天上呼唤', 'swear', 7], ['像海边的沙', 'sand', 8], ['仇敌的城门', 'gate', 7.5], ['地上所有的国', 'nations', 7.5], ['亚伯拉罕回到仆人那里', 'back', 8],
  ['他的兄弟拿鹤也有了儿子', 'news', 7.5], ['拿鹤的妻子密迦生了八个', 'twelve', 7.5], ['彼土利生了利百加', 'rebekah', 7],
].map(([at, set, dur, p]) => ({ at, set, dur, p: p ?? { on: 1 } }));
// 镜头：平常看全景（zoom 1）；一刻里写了 zoom、zx、zy 就推近到那一点
const FULL = { zoom: 1, zx: 200, zy: 145 };
const START = Object.fromEntries([...new Set(BEATS.map((b) => b.set))].map((k) => [k, { on: 0 }]));
START.climb = { u: 0.06, hail: 0, lamb: 0, reply: 0 }; START.altar = { build: 0, laid: 0, dark: 0, knife: 0, voice: 0, safe: 0, ...FULL };

const sets = (K) => {
  const zoomIn = (p) => { K.g.save(); K.g.translate(200, 145); K.g.scale(p.zoom, p.zoom); K.g.translate(-p.zx, -p.zy); };
  const { g, at, dawn, ell, fill, hills, ink, light, moon, path, ring, seg, sky } = K;
  const W = wild(K), H = house12(K);
  const { abe, air, bowl, bush, flint, folk, garden, glory, ground, haze, house, isaac, longTent, oak, ribbon, see, shape, sheep, slope, speak, sun, tamarisk, tent, tread, veil, well, who } = W, { altar, donkey, pot, smoke, tongue } = H;
  /** 圆顶的石头山：一层层岩石的横纹 */
  const peak = (x, y, w, h, c = '#3a4148', line = ROCK, a = 0.8) => { const M = [[x - w / 2, y + 2], [x - w * 0.3, y - h * 0.5, x - w * 0.2, y - h * 0.72], [x - w * 0.09, y - h * 1.03, x + w * 0.02, y - h], [x + w * 0.13, y - h * 0.98, x + w * 0.22, y - h * 0.66], [x + w * 0.34, y - h * 0.42, x + w / 2, y + 2]]; shape(M); g.closePath(); fill(c); g.save(); shape(M); g.closePath(); g.clip(); for (let n = 1; n < 8; n++) { const q = y - h + (h * n) / 7.4; shape([[x - w / 2, q + 8], [x - w * 0.12, q - 5, x, q + 1], [x + w * 0.16, q + 7, x + w / 2, q - 1]]); ink(line, 0.26 * a, 0.8); } g.restore(); shape(M); ink(line, a, 1.3); };
  /** 一根根劈好的柴叠成一捆，两道绳子捆着；x、y 是中间 */
  const bundle = (x, y, z, rot = 0) => at(x, y, rot, () => { g.scale(z, z); for (const [a, b] of [[-3, 8], [3, 8.4], [0, 3], [-4, -2], [3, -2.4], [0, -7]]) { path([[-31 + a, b], [31 + a, b - 0.6]]); ink(WOODC, 1, 6.4); path([[-31 + a, b], [31 + a, b - 0.6]]); ink('96,68,44', 1, 4.2); seg(-24 + a, b - 0.8, 4 + a, b - 1, WOODC, 0.5, 0.7); ell(32 + a, b - 0.6, 2.4, 3); fill('#c99a62'); ink(WOODC, 1, 0.8); } for (const q of [-15, 15]) { shape([[q, -11], [q + 4, 0, q, 12]]); ink('232,214,170', 1, 2.2); } });
  /** 坛上摆好的柴：一层横一层竖。k 摆了几成；底边中间在 (x, y) */
  const pyre = (x, y, z, k) => at(x, y, 0, () => { g.scale(z, z); for (let r = 0; r < 4; r++) { const e = ease(cl(k * 4 - r)); if (e <= 0.01) continue; const b = -3 - r * 5.6 - (1 - e) * 26; see(cl(e * 2), () => { if (r % 2) { path([[-27 + r, b], [27 - r, b]]); ink(WOODC, 1, 6); path([[-27 + r, b], [27 - r, b]]); ink('96,68,44', 1, 4); seg(-20, b - 0.6, 14, b - 0.8, WOODC, 0.5, 0.7); } else for (let m = -3; m <= 3; m++) { ell(m * 7.4 + (r ? 1 : 0), b, 3.3, 3); fill('#c99a62'); ink(WOODC, 1, 1); ell(m * 7.4 + (r ? 1 : 0), b, 1.3, 1.2); ink('120,84,52', 0.9, 0.7); } }); } });
  /** 装火炭的陶盆 */
  const embers = (x, y, w, now) => { haze(x, y - w * 0.5, w * 2.2, w * 1.7, 1.2, '255,160,86'); bowl(x, y, w, '#c8502c'); for (let n = 0; n < 7; n++) { const t = (n / 7) * TAU; ell(x + Math.cos(t) * w * 0.27, y - w * 0.46 + Math.sin(t) * w * 0.07, w * 0.1, w * 0.08); fill(n % 2 ? '#ffb45c' : '#ff8a44'); } for (let n = 0; n < 4; n++) { const t = (now * 0.4 + n / 4) % 1; ell(x + Math.sin(n * 2 + now) * w * 0.2, y - w * 0.5 - t * w * 0.9, 1.3, 1.3); fill(`rgba(255,200,120,${1 - t})`); } };
  /** 刀：火石的刀身，刃上一道光 */
  const blade = (x, y, k, rot, now, a = 1) => { flint(x, y, k, rot); if (a > 0.01) { const bx = x + Math.cos(rot) * 46 * k, by = y + Math.sin(rot) * 46 * k - 5 * k, q = 13 * k * (0.85 + 0.15 * Math.sin(now * 2)); haze(bx, by, 34 * k, 26 * k, a, '232,240,255'); seg(bx - q, by, bx + q, by, '255,255,255', a, 1.4); seg(bx, by - q, bx, by + q, '255,255,255', a, 1.4); } };
  /** 公绵羊：比羊羔大，两只往后卷的角。头朝右 */
  const ram = (x, y, k, t) => { sheep(x, y, k, t, 0); at(x, y, 0, () => { g.scale(k, k); shape([[12, -34], [24, -39, 31, -29], [35, -22, 29, -20], [20, -18, 13, -22], [9, -28, 12, -34]]); g.closePath(); fill('#6a7cae'); ink('240,245,255', 1, 1.2); ell(23, -30, 1.4, 1.4); fill('#0a1022'); ell(30.5, -23, 1, 0.8); fill('#0a1022'); for (const [ox, oy, c, w] of [[-3, -1, '150,112,66', 3.4], [2, 1, '222,178,110', 4]]) { const P = (q, d = 0) => { const r = 8 - q * 1.12 + d, b = -0.5 - q; return [9 + ox + Math.cos(b) * r, -34 + oy + Math.sin(b) * r]; }, S = Array.from({ length: 27 }, (_, n) => P(n * 0.2)); path(S); ink('74,52,34', 1, w + 1.4); path(S); ink(c, 1, w); for (let q = 0.3; q < 4.6; q += 0.55) seg(...P(q, -1.6), ...P(q, 1.6), '94,66,40', 0.9, 0.8); } }); };
  /** 山顶的底子：近处的石头地，两边远远的低山 */
  const summit = (now, day, dark = 0) => { air(day, 220); for (const [x, w, h] of [[-250, 380, 34], [60, 300, 26], [330, 340, 32], [640, 420, 40]]) peak(x, 214, w, h, '#232c48', PALE, 0.5); const S = (x) => Math.min(268, 212 + ((x - 200) / 60) ** 2 * 1.5) + Math.sin(x * 0.03) * 2; slope(S, '#454146'); for (let n = 0; n < 46; n++) { const x = L + RND[n] * (R - L), y = S(x) + 12 + RND[n + 60] * 50, z = 0.6 + RND[n + 120]; if (x > 90 && x < 320) continue; shape([[x - 8 * z, y], [x - 6 * z, y - 7 * z, x, y - 6 * z], [x + 8 * z, y - 6 * z, x + 8 * z, y]]); g.closePath(); fill('#5a5460'); ink(ROCK, 0.6, 0.9); } if (dark > 0) veil('4,6,16', 0.5 * dark); };
  const two = (x, y, now) => { folk(x, y, now, 1, 5.8); folk(x + 18, y + 6, now, 1, 5.8); };

  return {
    call({ now, p }) {
      // 夜里，长帐门口的一点金光；上面的光叫他，声音落下来，他走出来，声音往上回去
      const k = p.on, x = lerp(176, 236, ease(k)); sky(1); hills(166, L, R, 0.8); ground(166, '#2b2a34', 0.5); for (const [a, b, z] of [[-110, 206, 1.2], [-250, 194, 1], [500, 208, 1.2], [640, 194, 1]]) tent(a, b, z); longTent(140, 216, 216, { door: 0.3, lit: 0.8 }); glory(236, 6, 1, now, 82); speak(236, 30, now, '255,232,176', 1, Math.PI / 2, 150, 0.32); tread([[180, 260], [236, 260]], ease(k), GOLD); abe(x, lerp(214, 242, ease(k)), now, 1, 8); speak(x, 238, now, GOLD, ease(cl(k * 3 - 2)), -Math.PI / 2, 44, 0.4);
    },
    only({ now, p }) {
      // 帐篷前只剩一个儿子：右边一串橙色的脚印早就走远了；以撒的光走到父亲身边，越来越亮
      const k = ease(p.on); sky(1); hills(166, L, R, 0.8); ground(166, '#2b2a34', 0.5); glory(150, 4, 0.8, now, 66); longTent(96, 208, 176, { door: 0.1 }); tread([[250, 252], [300, 236], [344, 212], [376, 190], [392, 176]], 1, HAGAR, 0.42); for (const [a, b, z] of [[-110, 206, 1.2], [520, 208, 1.2]]) tent(a, b, z); abe(150, 242, now, 1, 8.4); const x = lerp(262, 188, k); haze(x, 244, 90 * k, 56 * k, 1.2 * k, ISAAC); if (k > 0.6) { shape([[158, 244], [170, 252, 180, 246]]); ink('255,240,204', (k - 0.6) * 2.4, 2.4); } isaac(x, 244, now, 1, lerp(5, 7.4, k));
    },
    point({ now, p }) {
      // 天边一排山，上面的光挨个照过去，停在其中一座；山顶上现出一座石坛，上面堆着还没点的柴
      const k = p.on, M = [[-150, 200, 60], [-10, 170, 52], [110, 180, 66], [252, 210, 96], [392, 170, 60], [540, 210, 68]], q = ease(cl(k * 1.5)), gx = lerp(-10, 254, q), b = ease(cl(k * 2.6 - 1.5)); sky(1); hills(180, L, R, 0.5); for (const [x, w, h] of M) peak(x, 190, w, h, x === 252 ? '#3c4450' : '#29324a', x === 252 ? '255,226,176' : PALE, x === 252 ? 0.5 + 0.5 * b : 0.55); ground(190, '#2b2c36', 0.5); glory(gx, 8, 0.85, now, 50); for (let n = 0; n < 7; n++) seg(gx - 9 + n * 3, 40 + (n % 3) * 6, gx - 27 + n * 9, 98, '255,240,204', 0.34 * (1 - 0.7 * b), 1.1); if (b > 0.01) see(b, () => { haze(256, 86, 60, 36, 1, '255,226,176'); altar(256, 100, 0.72, 1, now, 0); pyre(256, 71, 0.78, 1); }); abe(120, 248, now, 1, 8.2); isaac(160, 252, now, 1, 5.6);
    },
    split({ now, p }) {
      // 天刚亮：一段圆木裂开成两半，劈好的柴一根根摞高；驴站在旁边，背上搭着鞍垫
      const k = p.on, c = (k * 3) % 1, open = k < 0.98 ? ease(cl(c * 1.8)) : 1; air(0.5, 200); haze(60, 164, 260, 60, 1, '255,176,110'); hills(164, L, R, 0.8); ground(164, '#403b3a', 0.5); longTent(60, 204, 156, { door: -0.1, lit: 0.6 }); donkey(326, 246, 1.05, 0, 1, -1); abe(196, 200, now, 1, 8); isaac(244, 224, now, 1, 5.2);
      for (let r = 0, n = 0; r < 5; r++) for (let m = 0; m < 6 - r; m++, n++) { if (n > k * 22) continue; const x = 38 + r * 7.5 + m * 15, y = 268 - r * 12; path([[x - 7, y], [x - 6, y - 8], [x + 1, y - 11], [x + 7, y - 6], [x + 7, y]]); g.closePath(); fill('#c99a62'); ink(WOODC, 1, 1.2); g.beginPath(); g.arc(x - 1, y - 1, 5, Math.PI * 1.05, Math.PI * 1.9); ink('120,84,52', 0.8, 0.8); }
      ell(192, 266, 48, 12); fill('#4e3826'); ink(WOODC, 1, 1.4); ell(192, 263, 40, 9); fill('#a87c4c'); ink(WOODC, 1, 1); ell(192, 263, 24, 5.4); ink('120,84,52', 0.8, 0.8); for (const e of [-1, 1]) at(192 + e * (7 + 20 * open), 262, e * 0.95 * open, () => { path([[-e * 7, 0], [-e * 7, -40], [e * 7, -40], [e * 7, 0]]); g.closePath(); fill(e < 0 ? '#7a5636' : '#8a6340'); ink(WOODC, 1, 1.4); ell(0, -40, 7, 3); fill('#c99a62'); ink(WOODC, 1, 1); for (const q of [-3, 1]) seg(q, -34, q + 1, -6, '232,196,140', 0.5, 0.8); }); at(192, 262 - 34 * (1 - open), 0.5, () => { seg(0, -8, 0, -66, WOODC, 1, 4.4); seg(0, -8, 0, -66, '120,86,54', 1, 2.4); shape([[-3, -4], [-12, -8, -17, 1], [0, 12, 17, 1], [12, -8, 3, -4]]); g.closePath(); fill('#a8733e'); ink('246,206,140', 1, 1.3); for (const d of [-9, -13]) seg(-4, d, 4, d + 1, '232,214,170', 1, 1.5); });
      if (open < 0.98) for (let n = 0; n < 6; n++) { const t = cl(c * 1.4 + n * 0.04), s = (n % 2 ? 1 : -1) * (10 + n * 8); seg(192 + s * t, 228 - Math.sin(Math.PI * t) * 30 + t * 30, 197 + s * t, 226 - Math.sin(Math.PI * t) * 30 + t * 30, WOODC, 1 - t, 2); }
    },
    days({ now, p }) {
      // 一头驴、一金一蓝白、两个仆人一路走；天上日头过去、月亮过去，两回；走过的地方留下两堆熄了的火
      const k = p.on, u = ease(k), done = k > 0.99, go = k < 0.98 ? now * 5 : 0, cyc = (k * 2) % 1, N = done ? 0.25 : cyc < 0.45 ? 0 : cyc < 0.6 ? ease((cyc - 0.45) / 0.15) : cyc > 0.92 ? 1 - ease((cyc - 0.92) / 0.08) : 1; air(0.62 * (1 - N) + 0.06, 200); if (N > 0.4) see(cl((N - 0.4) * 1.7), () => sky(1));
      const f = (t) => [lerp(-20, 420, t), 120 - Math.sin(Math.PI * t) * 84], sunT = done ? 0.14 : cyc < 0.5 ? cyc * 2 : -1; if (sunT >= 0) sun(...f(sunT), 13, now, 1); else moon(...f(cyc * 2 - 1), 1); g.save(); g.translate(-u * 70, 0); for (const [x, w, h] of [[-330, 260, 44], [-120, 280, 58], [90, 250, 46], [300, 290, 64], [540, 280, 50], [780, 300, 60], [960, 260, 50]]) peak(x, 176, w, h, '#2c3548', PALE, 0.55); g.restore(); ground(174, '#4a4238', 0.5);
      const sh = u * 330; for (let n = 0; n < 34; n++) { const x = L + ((((n * 43 + RND[n] * 20 - sh) % 1300) + 1300) % 1300), y = 186 + RND[n + 50] * 88; if (y > 214 && y < 262) continue; if (n % 3) { shape([[x - 7, y], [x, y - 9, x + 8, y]]); g.closePath(); fill('#645648'); ink(CLAY, 0.6, 0.8); } else W.plant('grass', x, y, 0.8, now, n); } shape([[L, 238], [100, 232, 260, 242], [520, 250, R, 238]]); ink('136,112,84', 0.4, 28);
      for (const q of [0.3, 0.78]) { const x = 250 - (u - ease(q)) * 330, a = cl((k - q + 0.12) * 12); if (a > 0.01) see(a, () => { const lit = cl(1 - Math.abs(k - q) * 8); if (lit > 0.02) for (const e of [-5, 0, 5]) tongue(x + e, 271, (22 - Math.abs(e)) * lit, 8, now * 4 + e, lit); else smoke(x, 266, 34, now, 0.7, 5); for (let n = 0; n < 7; n++) { const t = (n / 7) * TAU; ell(x + Math.cos(t) * 15, 272 + Math.sin(t) * 5, 5, 3.6); fill('#5a5460'); ink(ROCK, 0.8, 0.9); } }); }
      donkey(150, 254, 0.82, go, 1, 1); abe(268, 234, now, 1, 8); isaac(228, 240, now, 1, 5.6); two(66, 238, now);
    },
    afar({ now, p }) {
      // 他们停在一道坡上；很远的地方一座山，山顶一点点亮出来；一串细小的光点从他望过去
      const k = p.on, b = ease(cl(k * 1.6)); air(0.45, 200); haze(300, 158, 300, 50, 0.9, '255,190,130'); for (const [x, w, h] of [[-280, 300, 40], [-60, 260, 34], [120, 220, 30], [420, 240, 36], [620, 320, 44]]) peak(x, 176, w, h, '#2a3350', PALE, 0.5); haze(294, 116, 120 * b, 60 * b, 1.2 * b, '255,232,176'); peak(292, 176, 170, 60, '#3a4256', '255,226,176', 0.5 + 0.5 * b); ground(174, '#3c4038', 0.5); garden(176, 60, 1, now, (x, u) => u > 0.5, 0.5); slope((x) => 232 + Math.min(60, Math.max(0, x - 150) * 0.24) + Math.sin(x * 0.03) * 3, '#3a3634'); for (let n = 1; n < 15; n++) { const t = n / 15; if (t > k * 1.4) break; ell(lerp(160, 288, t), lerp(210, 122, t) - Math.sin(Math.PI * t) * 12, 1.5, 1.5); fill(`rgba(255,232,176,${0.85 - t * 0.35})`); } donkey(lerp(20, 48, ease(cl(k * 3))), 246, 0.8, k < 0.3 ? now * 5 : 0, 1, 1); two(-40, 230, now); abe(148, 220, now, 1, 8.6); isaac(112, 226, now, 1, 5.8);
    },
    stay({ now, p }) {
      // 树下留下驴和两个仆人；一金一蓝白往山上走去，两串脚印并排
      const k = ease(p.on), F = (t) => [lerp(128, 290, t), 250 - 70 * t ** 1.2]; air(0.46, 200); peak(318, 190, 260, 126, '#3a4148'); for (const [x, w, h] of [[-250, 300, 44], [10, 260, 40], [560, 320, 56]]) peak(x, 190, w, h, '#2a3350', PALE, 0.5); ground(188, '#3d3c3a', 0.5); slope((x) => 262 - cl((x - 110) / 220) ** 1.2 * 74 + Math.min(60, Math.max(0, x - 330) * 0.3), '#464440'); oak(40, 246, 116, now, 2); donkey(66, 264, 0.84, 0, 1, 1); two(106, 250, now); const P = (o) => Array.from({ length: 12 }, (_, n) => { const [x, y] = F(n / 11); return [x + o, y + 14 + o * 0.2]; }); tread(P(0), k, GOLD, 0.8); tread(P(22), k, ISAAC, 0.8); const [x, y] = F(k), z = lerp(1, 0.72, k); abe(x + 4, y - 4, now, 1, 8 * z); isaac(x + 36 * z, y - 12 * z, now, 1, 5.8 * z);
    },
    load({ now, p }) {
      // 近处：一捆柴慢慢落到以撒的光上面，他的光沉下去一点；父亲这边是一盆火炭和一把刀
      const k = p.on, d = ease(cl(k * 1.2)); air(0.36, 210); peak(330, 200, 300, 120, '#343b46'); peak(-140, 200, 340, 70, '#2a3350', PALE, 0.5); peak(560, 200, 300, 80, '#2a3350', PALE, 0.5); ground(200, '#46433f', 0.5); const y = lerp(224, 238, d); haze(268, y, 100, 60, 0.8, ISAAC); isaac(268, y, now, 1, 10); bundle(268, lerp(130, y - 29, d), 1.35, -0.05); const f = ease(cl(k * 2 - 0.5)); abe(118, 196, now, 1, 11); embers(76, lerp(278, 264, f), 46, now); blade(140, lerp(272, 256, f), 0.92, -0.08, now, 0.9 * f);
    },
    climb({ now, p }) {
      // 上山的坡。孩子背着柴在前半步，父亲拿着火和刀；孩子叫他、他答应；孩子问羊羔，前面空处现出一只只有虚线的羊羔；父亲的话往山顶上去
      const u = p.u, F = (x) => Math.max(60, 262 - Math.max(0, x - 20) * 0.27 + Math.sin(x * 0.03) * 2), x = lerp(60, 250, u); air(0.34, 210); peak(420, 210, 420, 190, '#333a46'); for (const [a, w, h] of [[-280, 320, 50], [-20, 280, 40], [140, 200, 28]]) peak(a, 206, w, h, '#2a3350', PALE, 0.5); ground(206, '#38393c', 0.5); slope(F, '#4a4644'); for (let n = 0; n < 26; n++) { const q = L + RND[n + 200] * (R - L), y = F(q) + 24 + RND[n + 230] * 60; shape([[q - 7, y], [q, y - 9, q + 8, y]]); g.closePath(); fill('#5a5460'); ink(ROCK, 0.6, 0.9); } haze(346, 70, 130, 90, 0.35 + 0.8 * p.reply, '255,240,204'); glory(352, 40, 0.75 * p.reply, now, 44);
      tread(Array.from({ length: 24 }, (_, n) => { const q = 10 + ((x - 24) * n) / 23; return [q, F(q) + 10]; }), 1, GOLD, 0.6); const ix = x + 56, ay = F(x) - 9, iy = F(ix) - 6, go = Math.abs(Math.sin(now * 2.6)) * 1.4; embers(x - 26, F(x - 26) + 3, 21, now); flint(x + 2, F(x) + 8, 0.36, -0.26); who(GOLD, x, ay - go, now, 1, 8.2, 2); isaac(ix, iy - go, now, 1, 6.4); bundle(ix, iy - 20 - go, 0.72, -0.24);
      speak(ix, iy, now, ISAAC, p.hail, Math.PI - 0.1, 26, 0.5); speak(x, ay, now, GOLD, p.hail, -0.5, 24, 0.4); const lb = p.lamb; if (lb > 0.02) { const lx = ix + 88; at(lx, F(lx) - 2, -0.2, () => { g.scale(1.75, 1.75); g.setLineDash([3.4, 3.4]); shape([[-20, -18], [-24, -34, -6, -34], [10, -36, 16, -30], [20, -38, 28, -32], [36, -26, 28, -23], [22, -20, 18, -16], [10, -11, -10, -12], [-20, -12, -20, -18]]); ink(LAMP, 0.95 * lb, 1.5); for (const q of [-13, -7, 8, 13]) seg(q, -12, q, 0, LAMP, 0.95 * lb, 1.4); g.setLineDash([]); }); } if (p.reply > 0.02) for (let n = 0; n < 6; n++) { const t = (now * 0.2 + n / 6) % 1; ell(lerp(x, 346, t), lerp(ay - 14, 62, t) - Math.sin(Math.PI * t) * 26, 2.3, 2.3); fill(`rgba(255,232,176,${p.reply * Math.sin(Math.PI * t)})`); }
    },
    together({ now, p }) {
      // 从远处看整座山：一条弯弯的小路，一大一小两点光挨着，慢慢往上，后面两行脚印
      const k = ease(p.on), P = [[20, 262], [110, 246], [190, 236], [262, 216], [236, 194], [184, 176], [166, 154], [206, 134], [232, 112]], F = H.along(P); sky(0.8); veil('38,56,96', 0.3); for (const [x, w, h] of [[-280, 340, 60], [-30, 280, 46], [470, 300, 60], [700, 340, 70]]) peak(x, 214, w, h, '#222b46', PALE, 0.5); g.fillStyle = '#252a38'; g.fillRect(L - 300, 214, R - L + 600, 60); peak(214, 264, 430, 178, '#363d48', ROCK, 0.9); ground(262, '#302f36', 0.4); path(Array.from({ length: 60 }, (_, n) => F(n / 59))); ink('150,128,104', 0.5, 6); for (const [x, y, z] of [[96, 222, 0.3], [150, 210, 0.26], [312, 214, 0.32], [280, 168, 0.22], [136, 184, 0.2]]) bush(x, y, z, now, x); const n = 34, E = 0.1 + k * 0.76; for (let m = 0; m < n; m++) { if (m / n > E - 0.03) break; const [x, y] = F(m / n); ell(x - 2, y - 1, 1.5, 1); fill(`rgba(${GOLD},0.85)`); ell(x + 4, y + 2, 1.2, 0.9); fill(`rgba(${ISAAC},0.85)`); } const [x, y] = F(E), z = lerp(1.1, 0.75, k); haze(x, y - 4, 50, 34, 0.8); abe(x, y - 7 * z, now, 1, 7 * z); isaac(x + 20 * z, y - 7 * z, now, 1, 5 * z);
    },
    altar({ now, p }) {
      // 山顶。石头一块块垒起来，柴一层层摆好；以撒那点光到了柴上，天暗下去；刀只有一道光，停在坛外的半空；上面的光照下来，刀放回地上，以撒回到父亲身边
      zoomIn(p);
      const b = p.build, l = ease(p.laid), d = p.dark, kn = ease(p.knife), v = ease(p.voice), s = ease(p.safe); summit(now, lerp(0.34, 0.5, v), d); if (v > 0.01) { glory(214, 6, v, now, 88); for (let n = 0; n < 11; n++) seg(174 + n * 8, 58 + (n % 3) * 8, 134 + n * 16, 210, '255,240,204', 0.3 * v, 1.2); speak(214, 30, now, '255,232,176', v * kn, Math.PI / 2, 110, 0.4); } ell(232, 254, 92, 12); fill('rgba(8,10,20,0.45)'); altar(232, 252, 1.36, cl(b * 1.4), now, 0); pyre(232, 197, 1.42, cl(b * 2.6 - 1.6));
      if (b < 0.98) abe(lerp(120, 154, Math.abs(Math.sin(now * 2.4))), 238, now, 1, 8.4); else abe(lerp(130, 114, s), lerp(236, 230, kn), now, 1 - 0.32 * d * (1 - v), 8.6);
      const ix = lerp(lerp(74, 232, l), 156, s), iy = lerp(246, 184, l) - Math.sin(Math.PI * l) * 16; haze(ix, iy, 70, 50, 0.9 * Math.max(l, s), ISAAC); if (s > 0.4) haze(136, 239, 96, 50, (s - 0.4) * 1.7, '255,240,204');
      isaac(ix, iy, now, 1, lerp(6, 7.6, Math.max(l, s))); embers(40, 274, 30, now); blade(lerp(140, 104, kn) - Math.sin(Math.PI * kn) * 62, lerp(281, 186, kn), lerp(0.62, 0.72, kn), lerp(-3.1, -2.25, kn), now, kn);
      g.restore();
    },
    ram({ now, p }) {
      // 灌木丛里一只公绵羊，两只卷角套在枝条中间，挣了几下，枝条晃动；他从左边望过来
      const k = p.on, j = Math.sin(now * 5) * 2.4 * (k < 0.98 ? 1 : 0.3); summit(now, 0.5); glory(110, -8, 0.7, now, 56); bush(336, 262, 2, now, 2); ell(210, 268, 80, 10); fill('rgba(8,10,20,0.45)'); haze(240, 190, 120 * k, 80 * k, k, '255,232,176'); ram(196 + j, 266, 2.5, 0);
      for (const [x0, y0, x1, y1, x2, y2] of [[334, 262, 306, 150, 206, 168], [340, 262, 296, 124, 214, 150], [330, 262, 300, 176, 226, 190]]) { const wx = j * 0.8, C = () => shape([[x0, y0], [x1 + wx, y1, x2 + wx, y2]]); C(); ink('74,52,34', 1, 5); C(); ink(WOODC, 1, 3); for (let n = 2; n < 6; n++) { const t = n / 8, X = (1 - t) ** 2 * x0 + 2 * t * (1 - t) * (x1 + wx) + t * t * (x2 + wx), Y = (1 - t) ** 2 * y0 + 2 * t * (1 - t) * y1 + t * t * y2; ell(X + (n % 2 ? 6 : -6), Y - 4, 8, 4, n % 2 ? 0.7 : -0.7); fill('#3c6a58'); ink(LEAF, 0.9, 0.9); } }
      const x = lerp(10, 66, ease(k)); abe(x, 236, now, 1, 9); for (let n = 1; n < 8; n++) if (n / 8 < k * 1.3) { ell(lerp(x + 14, 150, n / 8), lerp(230, 204, n / 8), 1.8, 1.8); fill('rgba(255,232,176,0.8)'); }
    },
    offer({ now, p }) {
      // 他牵着公绵羊走到坛那里；然后坛上点起火，烟直直往上；父子两点光挨着站在旁边
      const k = p.on, w = ease(cl(k * 1.6)), f = ease(cl(k * 2.8 - 1.8)); summit(now, lerp(0.46, 0.3, f)); glory(238, 2, 0.5 + 0.4 * f, now, 70); smoke(238, 150, 170 * f, now, f, 14); haze(238, 170, 170 * f, 120 * f, f, '255,170,90'); ell(238, 254, 92, 12); fill('rgba(8,10,20,0.45)'); altar(238, 252, 1.36, 1, now, 0); pyre(238, 197, 1.42, 1); if (f > 0.01) for (const [e, h] of [[-26, 30], [-14, 46], [0, 58], [14, 46], [26, 30], [-7, 34], [8, 34]]) tongue(238 + e, 190, h * f, 13, now * 4 + e, f); see(1 - cl(k * 3.2 - 1.9), () => { const x = lerp(-10, 118, w); ram(x, 262, 1.25, k < 0.6 ? now * 6 : 0); shape([[x + 30, 226], [x + 46, 236, x + 62, 236]]); ink('232,214,170', 1, 1.7); }); abe(lerp(lerp(56, 184, w), 106, f), 234, now, 1, 8.6); isaac(lerp(338, 144, f), 246 + Math.sin(Math.PI * f) * 26, now, 1, 6.4);
    },
    mount({ now, p }) {
      // 这座山，山顶一直有一团光。山脚下的帐篷和泥砖房一代代多起来，每一处的人都朝着山说同一句话
      const k = p.on; sky(1); for (const [x, w, h] of [[-280, 340, 60], [-20, 260, 44], [430, 280, 54], [660, 340, 66]]) peak(x, 204, w, h, '#222b46', PALE, 0.5); haze(204, 72, 190, 90, 1); glory(204, 60, 0.9, now, 44); peak(200, 206, 330, 128, '#3a414c', '255,226,176', 0.95); altar(206, 84, 0.5, 1, now, 0); ground(204, '#2d2d36', 0.5); [[60, 226, 0], [340, 228, 0], [200, 236, 0], [120, 250, 1], [280, 252, 1], [-30, 244, 1], [420, 246, 1], [30, 268, 2], [204, 272, 2], [372, 272, 2], [-120, 260, 2], [500, 264, 2], [-240, 246, 1], [620, 248, 1]].forEach(([x, y, r], n) => { const a = ease(cl(k * 2.2 - r * 0.6)), z = 0.6 + (y - 220) * 0.009; if (a <= 0.01) return; if (n % 2) tent(x, y, z, a); else see(a, () => { house(x - 11 * z, y - 2, 26 * z, 19 * z, 0.8); house(x + 15 * z, y, 22 * z, 15 * z, 0.8); }); for (const e of [-1, 1]) folk(x + e * 22 * z, y + 7 * z, now, a, 2.6 * z + 0.8, '255,232,196'); for (let m = 0; m < 4; m++) { const t = (now * 0.14 + m / 4 + n * 0.13) % 1; ell(lerp(x, 204, t * 0.7), lerp(y - 14 * z, 90, t * 0.7), 1.7, 1.7); fill(`rgba(255,226,158,${0.9 * a * Math.sin(Math.PI * t)})`); } });
    },
    swear({ now, p }) {
      // 上面的光第二次叫他：一条宽宽的光带落下来，铺到父子两点光脚下；旁边的坛上只剩一缕烟
      const k = p.on, o = ease(cl(k * 2 - 0.9)); summit(now, 0.3); glory(160, 0, 1, now, 96); altar(306, 248, 0.96, 1, now, 0); smoke(306, 206, 120, now, 0.9, 10); for (const e of [-14, 0, 14]) { ell(306 + e, 206, 7, 2.4); fill('#24222a'); } ribbon([[160, 34], [124, 96], [196, 150], [160, 206], [112, 262], [236, 268]], ease(cl(k * 1.4)), 24, now, 1); haze(162, 236, 130 * o, 66 * o, o); abe(144, 236, now, 1, 9); isaac(182, 242, now, 1, 6.6);
    },
    sand({ now, p }) {
      // 海边的夜：天上的星越来越密，脚下的沙一粒粒亮起来；父子两点光站在中间
      const e = ease(cl(p.on * 1.15)); sky(1); for (const [x, y, r, q, t] of STARRY) { const a = ease(cl(e * 1.7 - q)); if (a > 0.01) { ell(x, y, r * 1.2, r * 1.2); fill(`rgba(255,244,214,${a * (0.75 + 0.25 * Math.sin(now * 1.6 + t))})`); } } g.fillStyle = '#1d4478'; g.fillRect(L - 300, 152, R - L + 600, 90); seg(L, 152, R, 152, LAMP, 0.9, 1.1); for (let n = 0; n < 26; n++) { const y = 157 + (n % 6) * 8, x = L + RND[n + 300] * (R - L) + Math.sin(now * 0.6 + n) * 5; seg(x, y, x + 34, y, LAMP, 0.4, 0.9); } const S = (x) => 204 + Math.sin(x * 0.016) * 7 + Math.sin(now * 0.7) * 1.5, pts = []; for (let x = L; x <= R; x += 8) pts.push([x, S(x)]); path(pts); g.lineTo(R + 300, 800); g.lineTo(L - 300, 800); g.closePath(); fill('#6e5a44'); path(pts); ink('236,244,255', 0.95, 2.2); path(pts.map(([x, y]) => [x, y + 5])); ink('236,244,255', 0.4, 1); for (const [x, u, q, r] of SAND) { const a = ease(cl(e * 1.8 - q * 0.8)); ell(x, S(x) + 9 + u * 76, 0.9 + r * 1.1, 0.7 + r * 0.7); fill(a > 0.02 ? `rgba(255,232,176,${0.3 + 0.7 * a})` : 'rgba(206,168,124,0.3)'); } haze(200, 240, 90, 40, 0.8); abe(184, 238, now, 1, 8.6); isaac(222, 243, now, 1, 6.2);
    },
    gate({ now, p }) {
      // 一座泥砖城的城门：两座方的门楼、厚木门。门从关着到打开，一群金色的光走进去
      const k = p.on, o = ease(cl(k * 1.4)), y = 236, brick = '#574538'; air(0.34, 210); hills(150, L, R, 0.7); ground(196, '#443b38', 0.5); g.fillStyle = '#4c3b30'; g.fillRect(L - 300, 138, R - L + 600, y - 138); seg(L, 138, R, 138, CLAY, 1, 1.6); for (let r = 0; r < 12; r++) { seg(L, 146 + r * 8, R, 146 + r * 8, CLAY, 0.24, 0.7); for (let x = L + (r % 2) * 11; x < R; x += 22) seg(x, 138 + r * 8, x, 146 + r * 8, CLAY, 0.2, 0.6); } for (const x of [-250, -80, 30, 370, 480, 650]) { g.beginPath(); g.rect(x - 24, 124, 48, y - 124); fill(brick); ink(CLAY, 1, 1.4); for (let q = 132; q < y; q += 8) seg(x - 23, q, x + 23, q, CLAY, 0.28, 0.7); } seg(L, y, R, y, CLAY, 0.8, 1.3);
      g.beginPath(); g.rect(162, 136, 76, y - 136); fill('#0c0f1c'); haze(200, 200, 60 * o, 60 * o, o, '255,190,110'); for (const e of [-1, 1]) { const w = lerp(37, 9, o), x0 = 200 + e * 38; path([[x0, 138], [x0 - e * w, 138 + 5 * o], [x0 - e * w, y + 6 * o], [x0, y]]); g.closePath(); fill('#5a4028'); ink(WOODC, 1, 1.5); for (let n = 1; n < 5; n++) seg(x0 - (e * w * n) / 5, 140, x0 - (e * w * n) / 5, y, WOODC, 0.5, 0.8); for (const q of [156, 188, 220]) seg(x0, q, x0 - e * w, q + 2 * o, WOODC, 0.8, 2.6); const x = 200 + e * 66; g.beginPath(); g.rect(x - 28, 106, 56, y - 106); fill('#5e4a3a'); ink(CLAY, 1, 1.8); for (let q = 114; q < y; q += 9) seg(x - 27, q, x + 27, q, CLAY, 0.28, 0.7); g.beginPath(); g.rect(x - 31, 100, 62, 7); fill('#6b5442'); ink(CLAY, 1, 1.3); for (const q of [-18, 0, 18]) { ell(x + q, 118, 2.6, 2.4); fill('#2c2018'); ink(WOODC, 0.9, 0.8); } g.beginPath(); g.rect(x - 4, 130, 8, 14); fill('#120d14'); ink(CLAY, 1, 1); } g.beginPath(); g.rect(160, 126, 80, 11); fill('#4a3422'); ink(WOODC, 1, 1.5);
      for (let n = 0; n < 18; n++) { const t = cl(k * 1.9 - 0.55 - n * 0.05), x = lerp(200 + (RND[n] - 0.5) * 260, 200 + ((n % 3) - 1) * 12, ease(t)), Y = lerp(256 + (n % 3) * 9, 226, ease(t)); light(x, Y, lerp(5, 3.4, t), n % 4 ? '255,226,158' : ISAAC, 1); }
    },
    nations({ now, p }) {
      // 从父子这两点光开始，暖光一圈圈漫过大地，远远近近、颜色不同的人家一处处亮起来
      const k = p.on, f = ease(k) * 470; sky(1); hills(142, L, R, 0.9); ground(142, '#282d38', 0.5); haze(200, 222, 60 + f * 0.7, 26 + f * 0.24, 0.9); for (let n = 0; n < 4; n++) { const q = f - n * 44; if (q > 12) { ell(200, 222, q, q * 0.34); ink(GOLD, 0.5 * (1 - q / 520), 1.4); } } for (const [x, y, z, q] of PLACES) { const m = ease(cl((f - Math.hypot(x - 200, (y - 222) * 2.7)) / 46)), c = ['150,214,190', '222,178,236', '236,150,120', FOLKC][Math.floor(q * 40) % 4]; haze(x, y - 6, 40 * z, 26 * z, m, '255,206,132'); if (q > 0.55) tent(x, y, z * 1.1, 1, m > 0.5); else { house(x - 9 * z, y - 3, 22 * z, 17 * z, 0.05 + 0.85 * m); house(x + 14 * z, y, 20 * z, 14 * z, 0.05 + 0.85 * m); } for (let n = 0; n < 3; n++) folk(x + (n - 1) * 11 * z, y + 8 * z, now, 0.2 + 0.8 * m, 2.7 * z + 0.8, c); } abe(186, 222, now, 1, 8.6); isaac(220, 226, now, 1, 6);
    },
    back({ now, p }) {
      // 他下了山，回到驴和两个仆人那里；然后一起往左走，走到别是巴的井和柽柳那里
      const k = p.on, a = ease(cl(k * 2.6)), b = ease(cl(k * 1.7 - 0.7)), go = b > 0.02 && b < 0.98 ? now * 5 : 0; air(0.4, 200); haze(40, 162, 260, 50, 0.9, '255,190,130'); peak(392, 180, 250, 112, '#363e4a', ROCK, 0.7); peak(620, 180, 300, 70, '#2a3350', PALE, 0.5); peak(180, 180, 260, 34, '#2a3350', PALE, 0.45); peak(-240, 180, 300, 30, '#2a3350', PALE, 0.45); ground(178, '#4a4036', 0.5); tamarisk(14, 226, 100, 1, now); well(52, 250, 0.86, now, 1); tent(-120, 214, 1.2); const s = lerp(0, -120, b); tread([[340, 264], [130, 264]], b, GOLD, 0.8); donkey(286 + s, 256, 0.8, go, 1, -1); two(318 + s, 240, now); const x = lerp(388, 238, a) + s, y = lerp(176, 238, a); abe(x, y, now, 1, lerp(5.6, 8.4, a));
    },
    news({ now, p }) {
      // 右上远处一条大河边的泥砖村子；一个报信的人骑着驴沿路走来，走到左边亚伯拉罕的帐篷前
      const k = ease(p.on), F = H.along([[330, 180], [286, 194], [308, 214], [230, 232], [164, 246]]), go = p.on < 0.97 ? now * 5 : 0; sky(0.8); dawn(0.4); hills(150, L, R, 0.9); ground(150, '#3f3a38', 0.5); H.river(H.bend([[250, 151, 2], [290, 158, 4], [380, 164, 7], [470, 186, 14], [560, 226, 24], [600, 320, 34]], 20), now); H.village(344, 178, 0.95, 6, 60, 1); H.village(430, 158, 0.7, 4, 30, 1); H.trail(F, 1, CLAY, 0.6, 40, 1.4); const [x, y] = F(k), z = lerp(0.4, 1, k); donkey(x, y + 12 * z, 0.8 * z, go, 1, -1); light(x + 1, y - 37 * z, 5.6 * z, NAHOR, 1); longTent(50, 220, 150, { door: 0.2 }); abe(84, 242, now, 1, 8.2); speak(x, y - 37 * z, now, NAHOR, cl(k * 5 - 4), Math.PI - 0.3, 34);
    },
    twelve({ now, p }) {
      // 拿鹤家的院子：密迦身边八点光一个个亮起来，流玛身边四点
      const k = p.on; air(0.36, 200); hills(150, L, R, 0.8); ground(168, '#463c38', 0.5); for (const [x, w, h] of [[-190, 90, 50], [-80, 80, 44], [500, 90, 52], [610, 80, 44]]) house(x, 196, w, h, 0.6); house(84, 196, 124, 62, 0.8); house(206, 194, 92, 48, 0.7); house(320, 196, 112, 56, 0.8); pot(156, 206, 20); pot(262, 206, 18); who(NAHOR, 214, 214, now, 1, 7.4, 1); const row = (cx, N, c, k0, w) => { for (let n = 0; n < N; n++) { const a = ease(cl(k * 2.4 - k0 - n * 0.16)), t = Math.PI * (0.04 + (0.92 * (N - 1 - n)) / (N - 1)), x = cx + Math.cos(t) * w, y = 226 + Math.sin(t) * 40; if (a > 0.01) { ring(x, y, 5 + 5 * a, c, 0.6 * a, 1); light(x, y, 5 * a, '255,226,176', a); } } }; who(MILCAH, 118, 228, now, 1, 7.6, 1); row(118, 8, MILCAH, 0, 84); who(REUMAH, 308, 228, now, 1, 7, 1); row(308, 4, REUMAH, 1, 48);
    },
    rebekah({ now, p }) {
      // 八个里最后一个（彼土利）走到前面，身边亮出一点淡粉的小光；左边天边，很远的地方，有一点蓝白光
      const k = p.on, a = ease(cl(k * 1.6)), b = ease(cl(k * 2 - 0.8)); sky(1); hills(158, L, R, 0.8); ground(164, '#37323a', 0.5); see(0.4 + 0.6 * b, () => { tent(40, 180, 0.7, 1); isaac(72, 178, now, 1, 4); }); for (const [x, w, h] of [[500, 90, 52], [610, 80, 44]]) house(x, 200, w, h, 0.6); house(330, 198, 128, 66, 0.85); house(226, 194, 78, 46, 0.7); pot(276, 208, 22); for (let n = 0; n < 7; n++) folk(196 + n * 25, 214 + (n % 2) * 4, now, 0.7, 4, '255,226,176'); const x = lerp(371, 220, a), y = lerp(216, 250, a); haze(x - 30, y, 90 * b, 56 * b, 1.2 * b, SARAH); who(NAHOR, x, y, now, 1, lerp(4, 7.6, a), 1); if (b > 0.01) who(SARAH, x - 30 * b, y + 8, now, b, 4.6 * b, 2);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
