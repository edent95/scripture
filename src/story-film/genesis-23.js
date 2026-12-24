// 《创世记》第 23 章故事版的画面：撒拉的一生、哀悼、向赫人求坟地、麦比拉洞和洞前的田、城门口讲价、称银子、安葬。
// 光的说法照第 17、21、22 章：亚伯拉罕 金带两道光圈，以撒 蓝白带两道光圈，撒拉 淡粉；她死了以后，光只剩淡粉的一圈。赫人 蓝白，以弗仑 浅绿带光圈。
// 银子画成剪碎的块、条和圈：那时没有钱币，放在天平上，用石头砝码称。城门是泥砖的，门边有石凳，长老坐着办事。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, seeded } from './kit.js';
import { LEAF, WOODC } from './genesis-kit.js';
import { CLAY } from './genesis-2.js';
import { house12 } from './genesis-12.js';
import { FOLKC, ISAAC, SARAH } from './genesis-17.js';
import { wild } from './genesis-21.js';

const EPHRON = '186,224,140', ROCK = '206,196,190', SILVER = '226,234,248';
const RND = (() => { const q = seeded(2323); return Array.from({ length: 1700 }, q); })();
/** 银堆：四百块，底下宽上面窄 */
const HEAP = (() => { const q = seeded(400), out = []; for (let n = 0; n < 400; n++) { const u = n / 400, w = 86 * (1 - u) ** 0.6 + 3; out.push([(q() + q() - 1) * w, -50 * u ** 1.1 - q() * 3, q() * Math.PI, q()]); } return out; })();
/** 田的边界：绕过田，也绕过尽头的山洞 */
const EDGE = [[26, 212], [130, 206], [236, 200], [286, 158], [336, 146], [380, 164], [386, 222], [330, 268], [170, 274], [4, 276], [26, 212]];

export const BEATS = [
  ['活了一百二十七岁', 'years', 7.5], ['她死在希伯仑', 'dies', 8], ['进去为撒拉哀悼', 'mourn', 7],
  ['去对赫人说话', 'rise', 7], ['我在你们中间是外来的人', 'stranger', 7.5], ['在我们最好的坟地里埋葬', 'tombs', 7.5],
  ['向那地的人下拜', 'bow', 6.5], ['洞在他那块田的尽头', 'cave', 8], ['照足价把洞卖给我', 'price', 7],
  ['以弗仑正坐在赫人中间', 'seat', 7], ['那块田我给你', 'give', 7.5], ['我付这块田的价银', 'offer', 7], ['一块值四百舍客勒银子的地', 'named', 7.5],
  ['把银子称给他', 'weigh', 8], ['是商人之间通用的银子', 'silver', 8],
  ['连同四围边界以内所有的树', 'border', 8], ['在所有进城门的人面前', 'witness', 7.5], ['葬在麦比拉那块田的洞里', 'bury', 8.5], ['就这样成了亚伯拉罕的坟地', 'rest', 8],
].map(([at, set, dur]) => ({ at, set, dur, p: { on: 1 } }));
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, dawn, ell, fill, hills, ink, light, moon, path, ring, seg, sky } = K;
  const W = wild(K), H = house12(K);
  const { abe, air, bowed, folk, garden, ground, guard, haze, house, isaac, longTent, oak, sarah, see, shape, speak, sun, tent, tread, veil, waste, who } = W, { donkey, pot } = H;
  /** 死了的人：光灭了，只剩一圈 */
  const gone = (x, y, now, r = 9, a = 1) => { haze(x, y, r * 5, r * 3.6, 0.5 * a, SARAH); ring(x, y, r * (1 + 0.03 * Math.sin(now)), SARAH, 0.95 * a, 1.9); ring(x, y, r * 1.55, SARAH, 0.4 * a, 1); };
  /** 帐篷里面 */
  const inside = (now, lit = 1) => { g.fillStyle = '#1d151b'; g.fillRect(L - 300, -500, R - L + 600, 1300); for (let x = L; x < R; x += 13) { shape([[x, -200], [x + Math.sin(x) * 5, 60, x + Math.sin(x * 2) * 3, 208]]); ink(CLAY, 0.16, 1); } shape([[L, 26], [30, 56, 200, 22], [350, 56, R, 26]]); ink(CLAY, 0.8, 2.4); ground(206, '#33262a', 0.4); for (const x of [-150, 40, 360, 550]) seg(x, -200, x, 214, WOODC, 1, 4.6); haze(312, 204, 220, 130, 0.9 * lit, '255,190,120'); };
  const lamp = (x, y, now, f = 1) => { if (f > 0.01) haze(x + 7, y - 9, 44, 36, f, '255,196,120'); shape([[x - 10, y - 4], [x - 7, y + 3, x, y + 3], [x + 7, y + 3, x + 11, y - 5]]); g.closePath(); fill('#7a5238'); ink(CLAY, 1, 1.1); if (f <= 0.01) return; const w = Math.sin(now * 5) * 0.8; g.save(); g.translate(x + 9, y - 5); g.scale(f, f); g.translate(-x - 9, 5 - y); shape([[x + 7, y - 5], [x + 5, y - 10, x + 9 + w, y - 16], [x + 13, y - 10, x + 11, y - 5]]); g.closePath(); fill('#ffd890'); g.restore(); };
  /** 撒拉常坐的席子，空着：平平的一张编席 */
  const mat = (x, y, w) => { const P = (u, v) => [x + (u * 2 - 1) * w * lerp(0.86, 1.08, v), lerp(y - 17, y + 17, v)]; path([P(0, 0), P(1, 0), P(1, 1), P(0, 1)]); g.closePath(); fill('#5a4438'); for (let n = 1; n < 16; n++) seg(...P(n / 16, 0), ...P(n / 16, 1), CLAY, 0.34, 0.7); for (let n = 1; n < 5; n++) seg(...P(0, n / 5), ...P(1, n / 5), CLAY, 0.3, 0.7); path([P(0, 0), P(1, 0), P(1, 1), P(0, 1)]); g.closePath(); ink(CLAY, 1, 1.4); };
  /** 叠得平平的一块布：方方的几层，很薄 */
  const folded = (x, y) => { for (let n = 0; n < 3; n++) { const b = y - n * 3; path([[x - 19, b - 8], [x + 17, b - 8], [x + 21, b + 3], [x - 22, b + 3]]); g.closePath(); fill(n === 2 ? '#c9a8a6' : '#a88688'); ink('250,222,220', 0.95, 1); } seg(x - 19, y - 9, x + 18.5, y - 9, '250,222,220', 0.5, 0.8); };
  /** 希伯仑的城门：泥砖墙、两座方门楼、开着的木门，墙根一条石凳。gx 门的中间，y 墙脚 */
  const gateway = (now, day = 0.4, gx = 292, y = 212) => {
    air(day, y); hills(132, L, R, 0.7); for (let n = 0; n < 9; n++) house(L + 40 + n * 145, 128, 56 + RND[n] * 30, 18 + RND[n + 9] * 12, 0.5); g.fillStyle = '#4c3b30'; g.fillRect(L - 300, 126, R - L + 600, y - 126); seg(L, 126, R, 126, CLAY, 1, 1.6); for (let r = 0; r < 10; r++) { seg(L, 134 + r * 8, R, 134 + r * 8, CLAY, 0.24, 0.7); for (let x = L + (r % 2) * 11; x < R; x += 22) if (134 + r * 8 <= y) seg(x, 126 + r * 8, x, 134 + r * 8, CLAY, 0.2, 0.6); } ground(y, '#4a3f3a', 0.7);
    g.beginPath(); g.rect(gx - 30, 124, 60, y - 124); fill('#141828'); haze(gx, y - 30, 40, 44, 1, '255,190,110'); for (const e of [-1, 1]) { path([[gx + e * 30, 126], [gx + e * 20, 130], [gx + e * 20, y + 5], [gx + e * 30, y]]); g.closePath(); fill('#5a4028'); ink(WOODC, 1, 1.4); const x = gx + e * 54; g.beginPath(); g.rect(x - 24, 98, 48, y - 98); fill('#5e4a3a'); ink(CLAY, 1, 1.7); for (let q = 106; q < y; q += 9) seg(x - 23, q, x + 23, q, CLAY, 0.28, 0.7); g.beginPath(); g.rect(x - 24, 92, 48, 7); fill('#6b5442'); ink(CLAY, 1, 1.3); g.beginPath(); g.rect(x - 4, 118, 8, 13); fill('#120d14'); ink(CLAY, 1, 1); } g.beginPath(); g.rect(gx - 32, 114, 64, 10); fill('#4a3422'); ink(WOODC, 1, 1.4);
    for (const [a, b] of [[gx - 270, gx - 88], [gx + 88, gx + 320]]) { g.beginPath(); g.rect(a, y - 6, b - a, 12); fill('#5d5560'); ink(ROCK, 0.95, 1.2); for (let x = a + 26; x < b; x += 28) seg(x, y - 6, x, y + 6, ROCK, 0.5, 0.8); }
  };
  /** 坐在石凳上的赫人；e 以弗仑亮出来几成 */
  const elders = (now, e = 0, gx = 292, y = 200) => { [0, 1, 2, 3, 4, 5].forEach((n) => { const x = gx - 250 + n * 29; if (n === 3) { folk(x, y, now, 1 - e, 5); if (e > 0.01) who(EPHRON, x, y, now, e, 7, 1); } else folk(x, y, now, 1, 5); }); for (let n = 0; n < 6; n++) folk(gx + 104 + n * 32, y + (n % 2) * 2, now, 1, 4.8); };
  /** 剪碎的银子：块、条、圈 */
  const bit = (x, y, r, q, z = 1) => at(x, y, r, () => { g.scale(z, z); if (q > 0.86) { ell(0, 0, 4.2, 3.4); ink('90,102,130', 1, 3); ell(0, 0, 4.2, 3.4); ink(SILVER, 1, 1.7); return; } const w = q > 0.55 ? 6 : 4; path([[-w, -1.6], [w * 0.7, -2.4], [w, 1.2], [-w * 0.6, 2.2]]); g.closePath(); fill(q > 0.3 ? '#c4cfe4' : '#9fadc9'); ink('246,250,255', 1, 0.7); });
  const heap = (x, y, k, z = 1) => at(x, y, 0, () => { g.scale(z, z); if (k > 0) haze(0, -16, 110 * k, 50 * k, 0.7 * k, '214,226,250'); HEAP.slice(0, Math.round(400 * cl(k))).forEach(([a, b, r, q]) => bit(a, b, r, q)); });
  /** 摊在地上的布 */
  const cloth = (x, y, w) => { path([[x - w, y - 8], [x + w, y - 9], [x + w * 1.1, y + 9], [x - w * 1.08, y + 10]]); g.closePath(); fill('#5a3a34'); ink('226,186,136', 1, 1.3); };
  /** 天平：木头横杆挂在三根木棍的架子上，两只铜盘。t 往左沉多少；画左盘、右盘里的东西交给 L1、R1 */
  const balance = (x, y, z, t, L1, R1) => at(x, y, 0, () => { g.scale(z, z); for (const [a, b] of [[-46, 0], [46, 0], [8, -8]]) { seg(0, -150, a, b, WOODC, 1, 4.4); seg(0, -150, a, b, '96,68,44', 1, 2.4); } for (const d of [0, 3]) seg(-6, -146 + d, 6, -145 + d, '232,214,170', 1, 1.5); seg(0, -147, 0, -132, '232,214,170', 1, 1.5); const W2 = 78, dx = Math.cos(t) * W2, dy = Math.sin(t) * W2; seg(-dx, -132 + dy, dx, -132 - dy, WOODC, 1, 5.4); seg(-dx, -132 + dy, dx, -132 - dy, '120,86,54', 1, 3); ell(0, -132, 3.6, 3.6); fill(`rgb(${GOLD})`); for (const [e, f] of [[-1, L1], [1, R1]]) { const px = e * dx, py = -132 - e * dy, by = py + 74; for (const q of [-25, 0, 25]) seg(px, py, px + q, by, '232,214,170', 0.9, 1); shape([[px - 28, by], [px - 20, by + 13, px, by + 13], [px + 20, by + 13, px + 28, by]]); g.closePath(); fill('#8a5a34'); ink('246,196,130', 1, 1.6); f(px, by); ell(px, by, 28, 4.6, 0, 0, Math.PI); ink('246,196,130', 1, 1.6); } });
  /** 石头砝码：磨光的圆顶石 */
  const weight = (x, y, w) => { shape([[x - w, y], [x - w * 1.1, y - w * 1.35, x, y - w * 1.4], [x + w * 1.1, y - w * 1.35, x + w, y]]); g.closePath(); fill('#5a5468'); ink(ROCK, 1, 1.3); shape([[x - w * 0.5, y - w * 0.9], [x - w * 0.3, y - w * 1.15, x, y - w * 1.17]]); ink('255,255,255', 0.6, 1); };
  /** 山边岩石里的洞口。lit 里面的光 */
  const cavern = (x, y, w, lit = 0, c = '255,226,176') => { const C = () => shape([[x - w * 0.52, y], [x - w * 0.6, y - w * 0.5, x - w * 0.36, y - w * 0.78], [x - w * 0.1, y - w * 1.02, x + w * 0.2, y - w * 0.86], [x + w * 0.56, y - w * 0.66, x + w * 0.5, y]]); C(); g.closePath(); fill('#080a14'); if (lit > 0.01) { g.save(); C(); g.closePath(); g.clip(); haze(x, y - w * 0.3, w * 0.8, w * 0.8, 1.7 * lit, c); g.restore(); } C(); ink(ROCK, 1, 2); };
  const TREES = [[48, 215, 34, 0], [100, 211, 37, 1], [160, 208, 34, 2], [214, 205, 32, 0], [18, 270, 50, 1], [70, 276, 46, 2], [252, 277, 40, 0], [300, 274, 38, 1]];
  /** 麦比拉：左边一块田，一行行的垄和麦子，边上有树；右边尽头是石头山，山脚一个洞 */
  const machpelah = (now, { day = 0.45, night = 0, edge = 0, c = GOLD, treesLit = 0, lit = 0, tint = 0, tone = GOLD, cave = SARAH } = {}) => {
    if (night) sky(1); else air(day, 200); hills(166, L, R, 0.8); ground(166, night ? '#2a2c30' : '#3c4038', 0.5); garden(168, 40, 1, now, (x) => x > 0 && x < 410, 0.45); for (const [x, y, h, v] of [[-150, 200, 90, 0], [-240, 214, 104, 1], [-60, 196, 80, 2]]) oak(x, y, h, now, v); tent(-110, 216, 1.1); tent(-200, 236, 1.2);
    shape([[222, 206], [256, 150, 292, 128], [330, 100, 372, 106], [440, 92, 520, 124], [620, 150, 700, 214], [560, 250, 400, 240], [330, 236, 222, 206]]); g.closePath(); fill(night ? '#343642' : '#474650'); ink(ROCK, 0.95, 1.5); for (const P of [[[262, 176], [310, 150, 372, 154], [440, 150, 520, 170]], [[290, 140], [330, 124, 384, 130], [440, 122, 500, 142]], [[380, 200], [450, 190, 600, 206]], [[250, 200], [270, 188, 290, 190]]]) { shape(P); ink(ROCK, 0.34, 0.9); }
    const F = [[26, 212], [130, 206], [240, 200], [318, 234], [330, 268], [170, 274], [4, 276]]; path(F); g.closePath(); fill(night ? '#3e3a30' : '#5b5136'); if (tint > 0.01) { g.save(); path(F); g.closePath(); g.clip(); haze(170, 240, 220, 70, tint, tone); g.restore(); } path(F); g.closePath(); ink('176,150,110', 0.7, 1); for (let r = 0; r < 7; r++) { const u = r / 7, y = lerp(214, 268, u ** 1.2), a = lerp(28, 12, u), b = lerp(244, 318, u); seg(a, y, b, y - 4 * (1 - u), '150,126,84', 0.6, 0.9); for (let x = a + 8 + (r % 2) * 7; x < b - 6; x += 17 + r * 2.4) W.plant('wheat', x, y + 1, 0.34 + r * 0.05, now, x); }
    cavern(334, 226, 52, lit, cave); TREES.forEach(([x, y, h, v], n) => { const a = ease(cl(treesLit * 2.2 - n * 0.15)); if (a > 0.01) haze(x, y - h * 0.62, h * 0.95, h * 0.72, 1.3 * a, tone); oak(x, y, h, now, v); });
    if (edge > 0.01) { const P = H.along(EDGE), pts = Array.from({ length: 91 }, (_, n) => P((n / 90) * edge)); path(pts); ink(c, 0.35, 8); path(pts); ink(c, 1, 2.6); const [x, y] = P(edge); if (edge < 0.99) light(x, y, 4, c, 1); }
  };

  return {
    years({ now, p }) {
      // 帐篷里，灯下一点淡粉的光；地上数岁数的小石子一颗颗摆出来，一百二十七颗，她的光慢慢弱了
      const k = p.on, n = Math.round(127 * cl(k * 1.15)); inside(now); lamp(312, 212, now); pot(338, 256, 34); for (let m = 0; m < n; m++) { const r = Math.floor(m / 22), x = 78 + (m % 22) * 11.4 + (RND[m] - 0.5) * 4, y = 236 + r * 8.4 + (RND[m + 130] - 0.5) * 3; ell(x, y, 3.3, 2.5, RND[m + 260] * 3); fill(m % 5 ? 'rgba(250,206,218,0.92)' : 'rgba(255,236,226,0.95)'); } haze(200, 200, 130, 80, 1.1, SARAH); who(SARAH, 200, 200, now, lerp(1, 0.72, k), lerp(13, 9, ease(k)), 2); abe(104, 204, now, 0.95, 7.4);
    },
    dies({ now, p }) {
      // 幔利的橡树、长帐，太阳往山后落。帐里她那点光一点点灭下去，只剩淡粉的一圈
      const k = p.on, d = ease(cl(k * 1.4)), y = lerp(80, 172, ease(k)); air(lerp(0.5, 0.16, k), 200); haze(332, 150, 300, 90, 1.1 * (1 - 0.4 * k), '240,140,96'); sun(332, y, 15, now, 1); hills(164, L, R, 1); ground(164, '#2f3134', 0.5); garden(164, 126, 1, now, (x, u) => u > 0.12 && x > -10 && x < 410, 0.45); for (const [a, b, z] of [[-100, 206, 1.2], [-250, 192, 1], [510, 208, 1.2], [650, 196, 1]]) tent(a, b, z); oak(60, 226, 178, now, 0); const [dx] = longTent(222, 230, 236, { door: 0, lit: lerp(1, 0.55, d) }); gone(dx, 216, now, 9, d); if (d < 0.99) who(SARAH, dx, 216, now, 1 - d, 8, 1); abe(dx - 58, 252, now, 1, 7.8); isaac(dx + 58, 254, now, 1, 6);
    },
    mourn({ now, p }) {
      // 帐篷里面：撒拉常坐的席子空着，席上只有一块叠好的布和她的小陶碗；旁边的灯灭了，升起一缕细烟。他走进来，光在席边低下来、暗下去，落一两滴泪
      const k = p.on, w = ease(cl(k * 1.5)), b = ease(cl(k * 2 - 1)), f = 1 - ease(cl(k * 2.6 - 0.5)); inside(now, 0.35 + 0.5 * f); shape([[52, 44], [44, 130, 32, 208]]); g.lineTo(76, 208); g.quadraticCurveTo(66, 130, 52, 44); g.closePath(); fill('#141f3e'); for (const e of [-1, 1]) for (let n = 0; n < 4; n++) { shape([[52, 44], [52 + e * (12 + n * 8), 130, 52 + e * (24 + n * 11), 208]]); ink(CLAY, 0.95 - n * 0.2, 1.6 - n * 0.2); } mat(226, 250, 74); folded(208, 250); W.bowl(256, 256, 20); lamp(322, 252, now, f); if (f < 0.6) H.smoke(331, 246, 84, now, 0.75 * (1 - f), 4); const x = lerp(58, 122, w), y = lerp(222, 242, w) + 12 * b; abe(x, y, now, 1 - 0.45 * b, lerp(8.6, 7.6, b)); for (let n = 0; n < 2; n++) { const t = (now * 0.2 + n / 2) % 1; ell(x + (n ? 5 : -4), y + 9 + t * 16, 1.6, 2.7); fill(`rgba(255,232,176,${b * (1 - t)})`); }
    },
    rise({ now, p }) {
      // 他从帐篷里出来，沿着路往城门走；身后帐篷里那一圈淡粉还在，城门口坐着赫人
      const k = ease(p.on); air(0.42, 200); hills(160, L, R, 0.9); ground(166, '#44403a', 0.5); garden(166, 40, 1, now, (x) => x > 40 && x < 420, 0.4); const [dx] = longTent(66, 222, 150, { door: 0.1, lit: 0.5 }); gone(dx, 214, now, 6); W.town(326, 176, 0.52, now, { lit: 0.8 }); for (const [x, y] of [[270, 212], [286, 206], [302, 214], [350, 208], [366, 214]]) folk(x, y, now, 1, 4); const P = [[92, 256], [160, 260], [214, 246], [246, 232]], [x, y] = H.along(P)(k); tread(P, k, GOLD, 0.85); abe(x, y - 11, now, 1, 8.4); speak(x, y - 11, now, GOLD, cl(k * 5 - 4), -0.5, 40);
    },
    stranger({ now, p }) {
      // 从高处看：满地都是一块块有主的田，每一块里亮着主人的灯；他只有一条路和一顶帐篷，走到哪里都不是自己的
      const k = p.on, G = [], row = 5; air(0.3, 160); hills(140, L, R, 0.9); ground(140, '#30353a', 0.5); for (let r = 0; r < row; r++) { const y0 = 146 + r * r * 3.4 + r * 13, y1 = y0 + 12 + r * 6, w = 62 + r * 13; for (let n = -7; n < 8; n++) G.push([200 + (n - 0.5) * w + (r % 2) * w * 0.5, y0, w * 0.88, y1, r * 15 + n + 7]); }
      for (const [x, y0, w, y1, n] of G) { const road = Math.abs(x + w / 2 - (200 + Math.sin(y0 * 0.05) * 18)) < 30; if (road) continue; const a = ease(cl(k * 2.2 - RND[n] * 0.9)); path([[x + 2, y0], [x + w - 2, y0], [x + w + 1, y1], [x - 1, y1]]); g.closePath(); fill(['#3f4a34', '#4d4a32', '#38453a'][n % 3]); ink(FOLKC, 0.2 + 0.75 * a, 1.2); for (let m = 1; m < 4; m++) seg(x + 3, lerp(y0, y1, m / 4), x + w - 3, lerp(y0, y1, m / 4), '176,166,110', 0.35, 0.7); if (a > 0.01) light(x + w / 2, (y0 + y1) / 2, (2 + (y0 - 140) * 0.02) * a, FOLKC, a); }
      const F = (u) => [200 + Math.sin((150 + u * 104) * 0.05) * 18, 150 + u * 104]; tread(Array.from({ length: 14 }, (_, n) => F((n / 13) * 0.9)), ease(k), GOLD, 0.9); const [x, y] = F(0.9 * ease(k)); if (k > 0.7) tent(x + 40, 262, 0.95 * cl((k - 0.7) * 4)); abe(x, y - 6, now, 1, lerp(5, 8.4, ease(k)));
    },
    tombs({ now, p }) {
      // 山边一排岩石里的洞，一个接一个亮起来：赫人站在各自的洞前，都让给他用
      const k = p.on; air(0.38, 200); hills(120, L, R, 0.7); shape([[L - 60, 236], [L, 150, -140, 128], [60, 92, 200, 104], [340, 90, 480, 122], [700, 130, R + 60, 236]]); g.closePath(); fill('#454550'); ink(ROCK, 0.95, 1.5); for (const P of [[[-260, 158], [60, 116, 200, 126], [380, 114, 660, 160]], [[-340, 200], [-100, 176, -40, 184]], [[450, 180], [560, 170, 740, 200]]]) { shape(P); ink(ROCK, 0.32, 0.9); } ground(228, '#3d3b38', 0.5); [[-150, 54], [-40, 50], [62, 58], [154, 50], [246, 60], [338, 52], [450, 56], [560, 50]].forEach(([x, w], n) => { const a = ease(cl(k * 2 - Math.abs(n - 3.5) * 0.24)); cavern(x, 226 - (n % 2) * 8, w, a); const y = 240 - (n % 2) * 6; folk(x - 12, y, now, 1, 5); folk(x + 10, y + 5, now, 1, 4.4); }); abe(200, 268, now, 1, 8.4);
    },
    bow({ now, p }) {
      // 城门口，坐着的赫人面前，他站着，然后伏到地上
      const k = p.on, b = ease(cl(k * 2.2 - 1.1)); gateway(now, 0.42); elders(now); const x = lerp(40, 150, ease(cl(k * 2))); tread([[30, 262], [150, 262]], ease(cl(k * 2)), GOLD, 0.7); if (b > 0.01) bowed(x, lerp(238, 250, b), now, b, GOLD, 9); else abe(x, 238, now, 1, 9);
    },
    cave({ now, p }) {
      // 希伯仑外的一块田：麦子、树，田的尽头是石头山，山脚的洞口一点点亮出来；他在田边望着
      const k = p.on, a = ease(cl(k * 1.4)); machpelah(now, { day: 0.5, lit: a, cave: '255,226,176' }); haze(334, 214, 110 * a, 40 * a, a, '255,226,176'); const x = lerp(120, 178, ease(k)); for (let n = 1; n < 10; n++) if (n / 10 < k * 1.2) { ell(lerp(x + 14, 302, n / 10), lerp(236, 214, n / 10), 2, 2); fill('rgba(255,232,176,0.9)'); } abe(x, 240, now, 1, 8.6);
    },
    price({ now, p }) {
      // 他在众人面前把皮口袋解开，碎银倒在布上：要照足价买
      const k = p.on, o = ease(cl(k * 1.4)); gateway(now, 0.42); elders(now); cloth(172, 264, 54); heap(172, 268, 0.42 * o, 0.62); at(lerp(92, 116, o), lerp(258, 240, o), lerp(0, 1.15, o), () => { shape([[-6, -24], [-20, -16, -16, 2], [0, 8, 16, 2], [20, -16, 6, -24]]); g.closePath(); fill('#6a4a34'); ink('232,190,140', 1, 1.6); shape([[-8, -24], [-13, -30, -10, -33], [0, -29, 10, -33], [13, -30, 8, -24]]); g.closePath(); fill('#7d5a40'); ink('232,190,140', 1, 1.3); seg(-8, -24, 8, -24, '244,226,190', 1, 1.6); }); if (o > 0.2 && o < 0.98) for (let n = 0; n < 7; n++) { const t = (now * 1.1 + n / 7) % 1; bit(lerp(142, 168, t), lerp(232, 260, t), n, RND[n]); } abe(72, 240, now, 1, 8.8);
    },
    seat({ now, p }) {
      // 城门口人来人往；石凳上坐着的一排人里，有一点亮出浅绿的光：以弗仑就在这里
      const k = p.on, e = ease(cl(k * 1.6 - 0.2)); gateway(now, 0.46); haze(129, 198, 70 * e, 46 * e, 1.2 * e, EPHRON); elders(now, e); for (let n = 0; n < 9; n++) { const t = (now * 0.07 + n / 9) % 1, out = n % 2, u = out ? t : 1 - t, x = lerp(292, 330 + (n % 3) * 50, u), y = lerp(208, 274, u); folk(x, y, now, Math.sin(Math.PI * t), lerp(3, 5, u)); } donkey(238, 262, 0.62, 0, 1, 1); abe(84, 244, now, 1, 8.6); for (let n = 0; n < 3; n++) folk(26 + n * 18, 258 + (n % 2) * 8, now, 1, 4.6);
    },
    give({ now, p }) {
      // 以弗仑一开口，浅绿的光从他那里漫过整块田，一直漫到尽头的洞，都推到亚伯拉罕面前
      const k = p.on, a = ease(k); machpelah(now, { day: 0.44, tint: 1.6 * a, tone: EPHRON, lit: a, cave: EPHRON, treesLit: a }); for (let n = 0; n < 7; n++) folk(16 + n * 21, 190 + (n % 2) * 4, now, 0.95, 3.8); who(EPHRON, 122, 238, now, 1, 9, 1); speak(122, 236, now, EPHRON, 1, 0, 90, 0.5); abe(232, 236, now, 1, 8.8);
    },
    offer({ now, p }) {
      // 他又伏在众人面前，把那一堆银子往以弗仑那边推过去
      const k = p.on, b = ease(cl(k * 2.4)), m = ease(cl(k * 1.6 - 0.5)), x = lerp(196, 142, m); gateway(now, 0.42); elders(now, 1); tread([[250, 272], [186, 272]], m, SILVER, 0.6); cloth(x, 258, 44); heap(x, 262, 0.42, 0.56); bowed(lerp(258, 212, m), lerp(240, 252, b), now, b, GOLD, 9);
    },
    named({ now, p }) {
      // 以弗仑说出价钱：他的话落到地上铺开的四块布上，变成四堆碎银，每堆一百块
      const k = p.on; gateway(now, 0.18); veil('5,8,19', 0.35); for (let q = 0; q < 4; q++) { const x = 50 + q * 100, m = Math.round(100 * cl(k * 4.6 - q)); cloth(x, 262, 42); if (m) haze(x, 256, 60, 34, 0.6 * (m / 100), '214,226,250'); at(x, 266, 0, () => { g.scale(0.44, 0.62); for (let n = 0; n < m; n++) { const [a, b, t, v] = HEAP[n * 4 + q]; bit(a, b, t, v, 1.35); } }); } haze(129, 200, 70, 44, 1, EPHRON); elders(now, 1); for (let n = 0; n < 6; n++) { const t = (now * 0.3 + n / 6) % 1; ell(lerp(129, 50 + (n % 4) * 100, t), lerp(206, 240, t), 1.8, 1.8); fill(`rgba(${EPHRON},${Math.sin(Math.PI * t)})`); } abe(222, 224, now, 1, 8.8);
    },
    weigh({ now, p }) {
      // 近处一架天平：左边铜盘里三块石头砝码，右边一块块放碎银，横杆从斜的慢慢变平
      const k = p.on, n = Math.round(34 * cl(k * 1.15)), t = lerp(0.24, 0, ease(cl(k * 1.15))) + (k < 0.98 ? Math.sin(now * 3) * 0.012 : 0); air(0.3, 210); hills(176, L, R, 0.6); ground(212, '#463c38', 0.6); for (const [x, w, h] of [[-250, 90, 60], [-120, 84, 52], [520, 90, 60], [650, 84, 52]]) house(x, 214, w, h, 0.6); haze(200, 150, 190, 100, 0.8, '255,214,150'); for (let m = 0; m < 9; m++) { folk(22 + m * 11, 208 + (m % 3) * 3, now, 0.75, 3.6); folk(290 + m * 11, 208 + ((m + 1) % 3) * 3, now, 0.75, 3.6); } balance(200, 270, 1.15, t, (x, y) => { weight(x - 13, y + 1, 9); weight(x + 9, y + 1, 11); weight(x - 1, y - 12, 7); }, (x, y) => { for (let m = 0; m < n; m++) { const u = m / 34; bit(x + (RND[m + 40] + RND[m + 80] - 1) * 22 * (1 - u * 0.6), y - 2 - u * 15, RND[m] * 3, RND[m + 120]); } }); who(EPHRON, 40, 242, now, 1, 9, 1); abe(360, 242, now, 1, 9.4); if (k < 0.95) for (let m = 0; m < 3; m++) { const u = (now * 0.6 + m / 3) % 1; bit(lerp(352, 292, u), lerp(226, 184, u) - Math.sin(Math.PI * u) * 30, u * 5, RND[m + 9]); }
    },
    silver({ now, p }) {
      // 称好的碎银在布上越堆越高，四百舍客勒；后面是商人的驴和货包，旁边小小一架天平已经平了
      const k = p.on; gateway(now, 0.36); donkey(52, 240, 0.8, 0, 1, 1); K.bale(94, 240, 26, 20, 1); K.bale(112, 243, 22, 16, 1); folk(24, 262, now, 1, 6, '236,190,130'); balance(338, 250, 0.52, 0, (x, y) => { weight(x - 8, y + 1, 9); weight(x + 9, y + 1, 9); }, (x, y) => { for (let m = 0; m < 16; m++) bit(x + (RND[m + 40] + RND[m + 80] - 1) * 20, y - 2 - m * 0.6, RND[m] * 3, RND[m + 120], 1.2); }); cloth(200, 268, 100); heap(200, 272, k * 1.05, 1); who(EPHRON, 128, 216, now, 1, 8.4, 1); abe(254, 214, now, 1, 8.4);
    },
    border({ now, p }) {
      // 一条金线绕着田走一圈，把田、洞和里面的树都圈进去；线到哪里，哪里的树就亮起来
      const k = p.on; machpelah(now, { day: 0.36, edge: ease(cl(k * 1.1)), treesLit: k, tint: 0.9 * k, lit: ease(cl(k * 2 - 0.6)), cave: '255,226,176' }); abe(176, 240, now, 1, 8.6);
    },
    witness({ now, p }) {
      // 赫人沿着田边站成一长排，看着：田上的光从以弗仑的浅绿，变成亚伯拉罕的金色；后面城门开着
      const k = p.on, a = ease(cl(k * 1.4 - 0.2)); machpelah(now, { day: 0.44, edge: 1, c: a > 0.5 ? GOLD : EPHRON, tint: 1.5 * Math.abs(a - 0.5) * 2, tone: a > 0.5 ? GOLD : EPHRON, treesLit: Math.abs(a - 0.5) * 2, lit: 0.8, cave: a > 0.5 ? '255,226,176' : EPHRON }); W.town(60, 158, 0.34, now, { lit: 0.9 }); for (let n = 0; n < 15; n++) folk(14 + n * 16 + (RND[n] - 0.5) * 7, 194 - n * 0.7 + RND[n + 20] * 6, now, 1, 4.2); for (let n = 0; n < 9; n++) folk(-30 - n * 17, 206 + n * 7 + RND[n + 40] * 6, now, 1, 4.4); who(EPHRON, lerp(170, 96, a), lerp(240, 200, a), now, 1, 8, 1); abe(lerp(270, 176, a), lerp(236, 242, a), now, 1, 8.8);
    },
    bury({ now, p }) {
      // 傍晚。几点光抬着那一圈淡粉，穿过田，走到尽头的洞；那一圈进了洞，洞口有柔和的光，父子站在外面
      const k = p.on, m = ease(cl(k * 1.2)), i = ease(cl(k * 3 - 2)), P = [[110, 236], [180, 240], [240, 240], [296, 234]], F = H.along(P), [x, y] = F(m); machpelah(now, { day: 0.16, lit: i, cave: SARAH }); haze(40, 160, 300, 60, 0.9, '240,140,96'); tread([[40, 262], [150, 268], [250, 264], [290, 254]], m, SARAH, 0.7); const gx = lerp(x, 334, i), gy = lerp(y - 12, 210, i); if (i < 0.5) { for (const e of [-1, 1]) seg(gx - 34, gy + 15 + e * 4, gx + 34, gy + 15 + e * 4, WOODC, 1 - i * 2, 3); for (const [a, b] of [[-40, 11], [40, 11], [-40, 23], [40, 23]]) folk(gx + a, gy + b, now, 1 - i * 2, 4.2); } gone(gx, gy, now, lerp(10, 8, i)); abe(lerp(x - 84, 256, i), lerp(242, 250, i), now, 1, 8.6); isaac(lerp(x - 116, 224, i), lerp(250, 256, i), now, 1, 6.2);
    },
    rest({ now, p }) {
      // 夜里，把山切开来看：洞里一间石室，石台上先是淡粉的一圈，后来又一圈一圈多起来，一共六圈；外面是田和树
      const k = p.on, q = (n) => ease(cl(k * 2.3 - 0.2 - n * 0.3)); sky(1); moon(64, 46, 1); hills(150, L, R, 0.7); ground(170, '#2a2c30', 0.5); for (const [x, y, h, v] of [[-200, 216, 110, 1], [-90, 224, 116, 0], [28, 214, 92, 2], [84, 206, 66, 1]]) oak(x, y, h, now, v); for (let r = 0; r < 4; r++) for (let n = 0; n < 34; n++) { const x = L + n * 15 + r * 6; if (x < 108) W.plant('wheat', x, 236 + r * 13, 0.46 + r * 0.06, now, n); }
      shape([[96, 300], [112, 190, 164, 140], [220, 76, 300, 82], [400, 66, 500, 106], [640, 140, 760, 300]]); g.lineTo(760, 800); g.lineTo(96, 800); g.closePath(); fill('#3c3d49'); ink(ROCK, 0.95, 1.7); for (const Q of [[[150, 164], [230, 110, 310, 118], [430, 100, 560, 146]], [[420, 180], [520, 170, 690, 214]], [[420, 240], [540, 230, 730, 260]]]) { shape(Q); ink(ROCK, 0.28, 0.9); } const C = () => shape([[104, 262], [112, 226, 142, 224], [166, 222, 172, 206], [178, 160, 230, 154], [300, 146, 356, 160], [392, 172, 390, 214], [394, 250, 380, 264], [240, 272, 104, 262]]); C(); g.closePath(); fill('#0f111c'); g.save(); C(); g.closePath(); g.clip(); haze(280, 214, 170, 90, 0.6 + 0.5 * k, '250,214,196'); g.restore(); C(); ink(ROCK, 1, 1.8); for (const [x, y, w] of [[218, 208, 62], [288, 206, 62], [356, 210, 54], [216, 250, 66], [290, 252, 66], [358, 250, 52]]) { shape([[x - w / 2, y + 3], [x - w * 0.3, y - 3, x, y], [x + w * 0.3, y - 2, x + w / 2, y + 2], [x + w * 0.54, y + 9, x + w * 0.4, y + 12], [x, y + 9, x - w * 0.42, y + 12], [x - w * 0.55, y + 9, x - w / 2, y + 3]]); g.closePath(); fill('#565664'); ink(ROCK, 0.9, 1.1); }
      [[218, 194, SARAH], [288, 192, GOLD], [356, 196, ISAAC], [216, 236, SARAH], [290, 238, GOLD], [358, 236, '206,190,240']].forEach(([x, y, c], n) => { const a = n ? q(n) : 1; if (a <= 0.01) return; haze(x, y, 34, 24, 0.8 * a, c); ring(x, y, 8.4, c, a, 1.9); ring(x, y, 12.4, c, 0.4 * a, 1); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
