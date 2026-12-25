// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《出埃及记》第 24 章故事版的画面：用血立约、脚下像蓝宝石的地面、摩西进到云里四十天。
// 摩西 金加一根杖，亚伦 橙，拿答与亚比户 浅橙，长老 稍大的蓝白加一圈，约书亚 天蓝，户珥 藤紫，百姓 蓝白。上帝没有样子：只有光、云、火和脚下那片蓝。
// 血只画成盆里的暗红和一道红光，先到坛、再到人。石版是两块没有花样的石头板，第 31、32、34 章要同一个样子：covenantProps(K).tablet(x, y, k, lit)。
// covenantProps(K) 还给出：西奈山零件全部、书卷 scroll、十二支派的石头 stone、蓝宝石的地面 sapphire。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { AARON, CORE, SAND, STRAW, WOOD } from './exodus-1.js';
import { HUR, JOSHUA } from './exodus-17.js';
import { passProps } from './exodus-12.js';
import { sinaiProps } from './exodus-19.js';
import { props as stock } from '../genesis-kit.js';

const RND = (() => { const r = seeded(2417); return Array.from({ length: 1000 }, () => r()); })();
const SONS = '250,190,136', BLOOD = '196,64,62', BLUE = '96,150,240';

export function covenantProps(K) {
  const { g, at, ell, fill, ink, path, seg } = K, P = { ...sinaiProps(K), ...passProps(K) }, { glow, quad, shape } = P;
  /** 一块石版：平的石头板，上面一行行刻痕（看不出是什么字）。底边中间在 (x, y)，约 44 宽 60 高。lit 刻痕亮起来几成 */
  const tablet = (x, y, k, lit = 1, rot = 0) => at(x, y, rot, () => { g.scale(k, k); if (lit > 0.02) glow(0, -30, 70, 0.4 * lit, CORE); quad([[22, 0], [27, -4], [25, -58], [20, -60]], '#3c3a50', PALE, 0.8, 1); quad([[-22, 1], [-23, -57], [-18, -61], [19, -60], [21, -56], [22, 0], [0, 2]], '#666480', '222,226,244', 1, 1.5); for (let r = 0; r < 6; r++) { let u = -16; for (let n = 0; u < 13; n++) { const w = 2 + RND[r * 9 + n] * 3.4, y0 = -50 + r * 8.4, m = Math.floor(RND[r * 9 + n + 60] * 3); if (m === 0) seg(u, y0, u + w * 0.6, y0 + 4.4, '255,236,190', 0.3 + 0.7 * lit, 1); else if (m === 1) path([[u, y0 + 4], [u + w * 0.5, y0], [u + w, y0 + 3]]), ink('255,236,190', 0.3 + 0.7 * lit, 1); else seg(u, y0, u, y0 + 4.6, '255,236,190', 0.3 + 0.7 * lit, 1), seg(u, y0 + 2, u + w * 0.7, y0 + 1.4, '255,236,190', 0.3 + 0.7 * lit, 1); u += w + 2; } } });
  /** 摊开的皮卷：两头还卷着，中间在 (x, y)，约 150 宽 70 高。done 写了几成 */
  const scroll = (x, y, k, done = 1, a = 0) => at(x, y, a, () => { g.scale(k, k); const w = 66; shape([[-w, -32], [0, -36, w, -32], [w + 3, 0, w, 32], [0, 28, -w, 32], [-w - 3, 0, -w, -32]]); g.closePath(); fill('#c9ae82'); ink('250,232,196', 1, 1.4); const N = 7 * 15; for (let n = 0; n < N * cl(done); n++) { const r = Math.floor(n / 15), c = n % 15, px = 56 - c * 8 - RND[n] * 2, py = -23 + r * 7.4 + Math.abs(px) * -0.02, m = Math.floor(RND[n + 120] * 3); if (RND[n + 240] < 0.12) continue; if (m === 0) seg(px, py - 2, px - 3, py + 2.4, '58,36,28', 0.95, 1.1); else if (m === 1) path([[px, py + 2], [px - 2, py - 2], [px - 4, py + 1.6]]), ink('58,36,28', 0.95, 1.1); else seg(px, py - 2.4, px - 0.6, py + 2.6, '58,36,28', 0.95, 1.1), seg(px, py - 1.6, px - 4, py - 1.8, '58,36,28', 0.95, 1.1); } for (const e of [-1, 1]) { const D = () => { shape([[e * w - 7, -32], [e * w - 8, 0, e * w - 7, 32], [e * w, 36, e * w + 7, 32], [e * w + 8.6, 0, e * w + 7, -32], [e * w, -37, e * w - 7, -32]]); g.closePath(); }; D(); fill('#c0a176'); ink('250,232,196', 1, 1.3); for (const q of [-3.4, 0, 3.4]) seg(e * w + q, -31, e * w + q * 1.1, 32, '96,70,46', 0.4, 0.8); g.beginPath(); for (let q = 0; q < 9; q += 0.4) g.lineTo(e * w + Math.cos(q) * (6 - q * 0.6), 32.6 + Math.sin(q) * (3 - q * 0.3)); ink('250,232,196', 0.95, 0.9); } });
  /** 十二支派的一根石头：没凿过，立着，有棱角、底宽顶斜（圆头会看成墓碑）。底在 (x, y) */
  const stone = (x, y, w, h, n = 0, a = 1) => P.fade(a, () => at(x, y, (RND[n + 300] - 0.5) * 0.1, () => { const e = RND[n + 380] > 0.5 ? 1 : -1, W = w * (1.12 + RND[n + 340] * 0.4) * e, H = h * (0.72 + RND[n + 360] * 0.5), J = (m) => (RND[n * 5 + m + 320] - 0.5) * 0.16; path([[-0.6, 0], [-0.52, -0.42 + J(0)], [-0.44, -0.92 + J(1)], [-0.26 + J(3), -1], [0.36, -0.66 + J(2)], [0.44, -0.36], [0.6, 0]].map(([u, v]) => [u * W, v * H])); g.closePath(); fill(['#6a5c62', '#5e5464', '#74645e'][n % 3]); ink(SAND, 1, 1.2); path([[(-0.26 + J(3)) * W, -H], [-0.12 * W, -0.56 * H], [-0.2 * W, 0]]); ink(SAND, 0.45, 0.9); seg(0.36 * W, (-0.66 + J(2)) * H, 0.2 * W, -0.2 * H, SAND, 0.35, 0.8); }));
  /** 脚下的地面：一片明净的蓝，近大远小地铺开；远边在 y0，近边在 y1，中间 x。里面映着星星 */
  const sapphire = (x, y0, y1, w0, w1, now, a = 1) => { if (a <= 0.01) return; const was = g.globalAlpha; g.globalAlpha = was * a; const D = () => { path([[x - w0, y0], [x + w0, y0], [x + w1, y1], [x - w1, y1]]); g.closePath(); }; D(); const q = g.createLinearGradient(0, y0, 0, y1); q.addColorStop(0, '#cfe4ff'); q.addColorStop(0.3, '#5f96ee'); q.addColorStop(1, '#1d3f94'); g.fillStyle = q; g.fill(); g.save(); D(); g.clip(); const V = (r, c) => { const v = cl((r + (r % 5 ? (RND[(r * 17 + c + 8) % 300 + 420] - 0.5) * 0.7 : 0)) / 5) ** 1.5; return [x + ((c + (RND[(r * 17 + c + 60) % 300 + 420] - 0.5) * 0.75) / 5) * lerp(w0, w1, v), lerp(y0, y1, v)]; }; for (let r = 0; r < 5; r++) for (let c = -6; c <= 6; c++) quad([V(r, c), V(r, c + 1), V(r + 1, c + 1), V(r + 1, c)], `rgba(${(r + c) % 2 ? '200,226,255' : '24,54,140'},${0.03 + 0.1 * RND[(r * 13 + c + 6) % 300 + 540]})`, '226,240,255', 0.26, 0.8); for (let n = 0; n < 60; n++) { const v = RND[n + 660], px = x + (RND[n + 730] * 2 - 1) * lerp(w0, w1, v), qy = lerp(y0, y1, v), t = 0.5 + 0.5 * Math.sin(now * 1.4 + n * 2); ell(px, qy, 1.2 + v, 0.7 + v * 0.5); fill(`rgba(246,250,255,${0.4 + 0.6 * t})`); } g.restore(); D(); ink('226,240,255', 1, 1.6); g.globalAlpha = was; };
  /** 一道光带：沿 Q(u) 画到 t，外面淡、里面亮。w 最宽多少 */
  const band = (Q, t, w, a = 1, c = BLOOD) => { if (t <= 0.02) return; for (const [z, o, col] of [[1, 0.16, c], [0.6, 0.24, c], [0.3, 0.4, c], [0.09, 0.9, '255,176,150']]) { g.beginPath(); for (let q = 0; q <= 1.001; q += 0.025) { const [x, y] = Q(q * t); q ? g.lineTo(x, y) : g.moveTo(x, y); } ink(col, o * a, w * z); } };
  return { ...P, band, sapphire, scroll, stone, tablet };
}

export const BEATS = [
  { at: '你们要远远地下拜', set: 'invite', dur: 7, p: { on: 1 } },
  { at: '只有摩西一个人可以走近', set: 'near', dur: 7.5, p: { on: 1 } },
  { at: '摩西先把耶和华的一切话都讲给', set: 'tell', dur: 7, p: { on: 1 } },
  { at: '摩西把耶和华的一切话都写了下来', set: 'write', dur: 8, p: { on: 1 } },
  { at: '立了十二根石柱', set: 'twelve', dur: 8, p: { on: 1 } },
  { at: '他派年轻人去献祭', set: 'offer', dur: 7, p: { on: 1 } },
  { at: '血分成两半', set: 'half', dur: 7, p: { on: 1 } },
  { at: '他又拿起约书', set: 'read', dur: 7, p: { on: 1 } },
  { at: '看，这是约的血', set: 'blood', dur: 7.5, p: { on: 1 } },
  { at: '都上山去了', set: 'climb', dur: 7, p: { on: 1 } },
  { at: '他脚下好像有蓝宝石铺成的地面', set: 'blue', dur: 8, p: { on: 1 } },
  { at: '又吃又喝', set: 'eat', dur: 7, p: { on: 1 } },
  { at: '他要把石版交给摩西', set: 'tablets', dur: 7.5, p: { on: 1 } },
  { at: '摩西和他的助手约书亚', set: 'joshua', dur: 7, p: { on: 1 } },
  { at: '你们在这里等我们', set: 'wait', dur: 7, p: { on: 1 } },
  { at: '云遮住山六天', set: 'six', dur: 8, p: { on: 1 } },
  { at: '耶和华从云里呼唤摩西', set: 'seventh', dur: 6.5, p: { on: 1 } },
  { at: '像山顶上吞噬一切的火', set: 'fire', dur: 7, p: { on: 1 } },
  { at: '摩西进到云里', set: 'enter', dur: 7.5, p: { on: 1 } },
  { at: '四十天四十夜', set: 'forty', dur: 8, p: { on: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, ell, fill, ink, light, moon, path, seg, sky } = K;
  const S = covenantProps(K), { altar, band, bread, camp, cloud, day, desert, earth, elder, fade, far, folk, glow, lamp, longTent, moses, one, phase, pot, prints, quad, rock, sapphire, scroll, shape, sinai, stone, sun, tablet, tongue, trail } = S, { bird, haze, ox } = stock(K);
  const people = (y0, y1, n, f = 1, r = 4, skip) => { for (let m = 0; m < n; m++) { const c = Math.floor(m / 6), x = -160 + ((c * 97.3) % 720) + (RND[m + 200] - 0.5) * 78, y = lerp(y0, y1, cl(RND[c + 340] * 0.7 + (RND[m + 380] - 0.2) * 0.5)); if (!skip?.(x, y)) folk(x, y, f, r); } };
  const land = (y, c = '#2f2737') => { far(y - 2, 0.6); earth(y, c, SAND, 0.6); };
  /** 一块宽而扁的平石：顶面中间在 (x, y)，宽 w */
  const flat = (x, y, w, c = '#5a5470') => { const h = w * 0.05, P = (a) => a.map(([u, v]) => [x + u * w, y + v * h]); quad(P([[-0.5, 0.7], [-0.27, 1.3], [0.12, 1], [0.38, 1.5], [0.5, 0.5], [0.53, 2], [0.36, 3], [-0.3, 3], [-0.53, 2.4]]), '#3a3650', PALE, 0.85, 1.1); quad(P([[-0.5, 0.7], [-0.39, -0.9], [-0.1, -1.3], [0.2, -1], [0.44, -1.2], [0.5, 0.5], [0.38, 1.5], [0.12, 1], [-0.27, 1.3]]), c, PALE, 0.9, 1.1); for (const q of [[[-0.27, 1.3], [-0.24, 2], [-0.27, 3]], [[0.12, 1], [0.14, 2.1], [0.1, 3]], [[0.2, -1], [0.14, -0.1], [0.17, 0.5]], [[-0.3, -0.5], [-0.22, 0.2]]]) { path(P(q)); ink(PALE, 0.45, 0.9); } };
  const smoke = (x, y, now, h = 120, a = 1) => { for (let n = 0; n < 16; n++) { const t = (now * 0.1 + n / 16) % 1, r = 5 + t * 15; ell(x + Math.sin(t * 6 + n) * 8 * t, y - t * h, r, r * 0.8); fill(`rgba(180,174,194,${0.3 * a * Math.sin(Math.PI * t)})`); } };
  /** 坛上烧着火 */
  const altarFire = (x, y, k, now, a = 1) => { glow(x, y - 50 * k, 150 * k, 0.55 * a); for (let n = 0; n < 6; n++) tongue(x + (n - 2.5) * 11 * k, y - 57 * k, (38 - Math.abs(n - 2.5) * 5) * k * a, 12 * k, now * 3 + n * 2, a); altar(x, y, k, 1); };
  /** 陶盆里的暗红：口中间在 (x, y) */
  const basin = (x, y, k, full, now) => { S.bowl(x, y, k, 0); if (full > 0.02) { ell(x, y + 2 * k, 43 * k * (0.5 + 0.5 * full), 9 * k * full); fill('#6e1f2a'); ink(BLOOD, 1, 1.2); ell(x + Math.sin(now) * 3, y + 2 * k, 20 * k, 3.6 * k * full); ink('236,130,116', 0.7, 0.9); } };

  return {
    invite({ s, now }) {
      // 山上的云里亮着；一小队人走到半山停住，伏低下来：摩西、亚伦、他两个儿子、长老们
      const k = ramp(s, 0, 4), b = ramp(s, 4.2, 5.8), Q = trail(220, 188, 280, 160); sky(1); far(186, 0.6); sinai(220, 188, 280, 160, now, { cloud: 0.9, fire: 0.3 }); glow(220, 44, 150, 0.4 + 0.3 * b, CORE); earth(188, '#26223a', SAND, 0.6); const P = (d) => Q(cl(0.44 * k - d, 0, 1)); const low = (x, y) => y + 5 * b; for (let n = 13; n >= 0; n--) { const [x, y] = P(0.07 + n * 0.028); if (0.44 * k - 0.07 - n * 0.028 > 0) elder(x + (n % 2) * 9, low(x, y), 1, lerp(4.6, 3.8, b)); else elder(40 + n * 9 - k * 6, 206 + (n % 3) * 7, 1, 4.6); } const [ax, ay] = P(0.05); one(ax + 14, low(ax, ay), AARON, lerp(6, 5, b), 1, now); one(ax + 27, low(ax, ay) + 6, SONS, 4.4, 1, now); one(ax + 38, low(ax, ay) + 2, SONS, 4.4, 1, now); const [mx, my] = P(0); moses(mx, low(mx, my), 1.3); people(224, 262, 46, 0.85);
    },
    near({ s, now }) {
      // 三层：百姓在山脚的界石外，长老停在半山，只有摩西一点金光走到云边
      const k = ramp(s, 0.4, 6.4), Q = trail(200, 206, 330, 180); sky(0.9); far(204, 0.6); sinai(200, 206, 330, 180, now, { cloud: 0.8, fire: 0.35 }); earth(206, '#2c2438', SAND, 0.6); S.bounds(200, 206, 250, 26, 1); [[84, 142], [102, 134], [122, 142], [142, 135], [162, 143], [96, 154], [118, 156], [140, 155], [160, 157]].forEach(([x, y]) => elder(x, y, 1, 5)); one(182, 136, AARON, 6, 1, now); one(196, 144, SONS, 5, 1, now); one(210, 137, SONS, 5, 1, now); const T = lerp(0.42, 0.86, k), [x, y] = Q(T); prints(Q, T, GOLD, 1.4, 0.024, 0.42); glow(x, y, 56, 0.7, GOLD); moses(x, y - 2, 1.6); people(240, 268, 54, 0.95, 4.2);
    },
    tell({ s, now }) {
      // 摩西站在石头上对着全体百姓讲；一点点金光散进人群，又一齐回上来
      const b = ramp(s, 3.4, 5.4); sky(0.7); K.dawn(0.3); land(146); flat(200, 176, 210); moses(166, 158, 2.2); glow(166, 158, 90, 0.4, GOLD); people(196, 264, 96, 1, lerp(3.8, 5, b), (x, y) => Math.abs(x - 200) < 50 && y < 206); for (let n = 0; n < 54; n++) { const q = (now * 0.2 + RND[n + 500]) % 1, e = (RND[n + 560] - 0.5) * 2, x = 166 + (e * 220 + 34) * q, y = 162 + q * (50 + RND[n + 620] * 50); ell(x, y, 2.4, 2.4); fill(`rgba(${GOLD},${(1 - b) * Math.sin(Math.PI * q)})`); const u = (now * 0.26 + RND[n + 500]) % 1; ell(200 + e * 260 * (1 - u * 0.7), lerp(222, 40, u), 2.4, 2.4); fill(`rgba(${LAMP},${b * Math.sin(Math.PI * u)})`); }
    },
    write({ s, now }) {
      // 夜里油灯下，一张皮卷铺在石头上，芦苇笔从右往左一行行写满
      const k = cl(s / 7.2); sky(1); land(156, '#241f33'); shape([[16, 262], [34, 196, 90, 186], [310, 182], [366, 194, 386, 262]]); g.closePath(); fill('#4a4058'); ink(SAND, 1, 1.5); glow(330, 150, 190, 0.45, GOLD); scroll(188, 214, 1.55, k); lamp(336, 186, 1.2, now); const n = k * 105, r = Math.floor(n / 15), c = n % 15, px = 188 + (56 - c * 8) * 1.55, py = 214 + (-23 + Math.min(6, r) * 7.4) * 1.55; at(px, py, 0.62 + Math.sin(now * 9) * 0.05 * (k < 1 ? 1 : 0), () => { quad([[0, 0], [-2.6, -9], [-2.6, -58], [2.6, -58], [2.6, -9]], '#a8864e', STRAW, 1, 1.2); seg(-2.6, -34, 2.6, -34, '90,64,44', 1, 1); }); one(px + 36, py - 52, GOLD, 9, 1, now); pot(62, 208, 26); 
    },
    twelve({ s, now }) {
      // 天亮了：山脚下先垒起一座石头坛，再一根一根立起十二块石头
      const k = ramp(s, 0, 2.6), d = ramp(s, 0, 5); sky(1 - 0.5 * d); K.dawn(0.8 * d); far(142, 0.7); sinai(210, 144, 270, 128, now, { cloud: 0.45, warm: 0.4 }); earth(144, '#3a303a', SAND, 0.6); altar(200, 214, 0.95, k); for (let n = 0; n < 12; n++) { const t = ramp(s, 2 + n * 0.42, 2.9 + n * 0.42), e = n - 5.5, x = 200 + e * 31, y = 252 - Math.abs(e) * Math.abs(e) * 1.75; if (t > 0) stone(x, y - (1 - t) * 20, 21, 50 + RND[n + 40] * 14, n, t); } moses(lerp(70, 330, ramp(s, 2, 7)), 262, 1.4);
    },
    offer({ s, now }) {
      // 几个年轻人牵着公牛走到坛前；坛上的火和烟升起来
      const k = ramp(s, 0, 4.6), f = ramp(s, 2.6, 5.4); sky(0.5); K.dawn(0.6); land(148, '#3a303a'); for (let n = 0; n < 12; n++) stone(-90 + n * 52 + RND[n + 20] * 16, 162 + RND[n + 33] * 8, 15 + RND[n] * 5, 30 + RND[n + 7] * 16, n); smoke(268, 118, now, 150, f); altarFire(268, 214, 1.15, now, f); const X = lerp(-20, 122, k), m = k < 0.98 ? s * 5 : 0; ox(X, 240, 1.05, m); ox(X - 128, 232, 0.95, m + 2); g.beginPath(); g.moveTo(X + 62, 190); g.quadraticCurveTo(X + 72, 210, X + 84, 216); ink(STRAW, 1, 1.7); one(X + 86, 214, LAMP, 8, 1, now); one(X - 50, 222, LAMP, 7, 1, now); one(334, 234, LAMP, 7.4, 1, now); one(354, 220, LAMP, 7, 1, now);
    },
    half({ s, now }) {
      // 两只盆里是暗红的一半；另一半化成一道红光，扫过石头坛
      const k = ramp(s, 0.2, 2.4), t = ramp(s, 2.4, 6); sky(0.7); K.dawn(0.35); land(142); altar(262, 214, 1.6, 1); glow(262, 160, 120, 0.4 * t, BLOOD); band((u) => [lerp(128, 334, u), 180 - Math.sin(u * Math.PI) * 44 + u * 6], t, 40); moses(112, 184, 2.1); basin(74, 238, 0.9, k, now); basin(172, 246, 0.8, k, now);
    },
    read({ s, now }) {
      // 摩西把书卷展开，一行行念出来；字从卷上飘到百姓那里，百姓亮起来
      const k = ramp(s, 0, 4), b = ramp(s, 3.6, 6.4); sky(0.7); K.dawn(0.4); land(140); glow(200, 120, 170, 0.45, GOLD); g.save(); g.beginPath(); const w = lerp(20, 130, k); g.rect(200 - w, 0, w * 2, 300); g.clip(); scroll(200, 116, 1.5, 1); g.restore(); if (k < 0.98) for (const e of [-1, 1]) { const o = 8 + 9 * (1 - k); shape([[200 + e * w - o, 68], [200 + e * w, 60, 200 + e * w + o, 68], [200 + e * w + o, 164], [200 + e * w, 172, 200 + e * w - o, 164]]); g.closePath(); fill('#c0a176'); ink('250,232,196', 1, 1.3); for (const q of [-0.4, 0.1, 0.5]) seg(200 + e * w + q * o, 66, 200 + e * w + q * o, 166, '96,70,46', 0.4, 0.9); } moses(200, 192, 1.9); glow(200, 240, 190, 0.35 * b, GOLD); people(lerp(224, 208, b), 266, 80, 1, lerp(3.4, 5.6, b), (x, y) => Math.abs(x - 200) < 34 && y < 224); for (let n = 0; n < 46; n++) { const q = (now * 0.2 + RND[n + 500]) % 1, x = 200 + (RND[n + 560] - 0.5) * (150 + q * 330), y = lerp(152, 236, q); seg(x, y, x - 4, y + 3, GOLD, k * Math.sin(Math.PI * q), 1.6); }
    },
    blood({ s, now }) {
      // 那道红光从坛上过来，扫过所有的人：坛和人连在同一道光里
      const t = ramp(s, 0.6, 5.6); sky(0.7); K.dawn(0.4); land(146); for (let n = 0; n < 12; n++) stone(-96 + n * 54 + RND[n + 20] * 16, 163 + RND[n + 33] * 8, 15 + RND[n] * 5, 30 + RND[n + 7] * 16, n); altar(84, 206, 1.1, 1); glow(84, 160, 70, 0.5, BLOOD); basin(150, 214, 0.62, 1 - 0.7 * t, now); moses(166, 188, 1.9); for (let m = 0; m < 88; m++) { const x = 190 + RND[m + 200] * 330, y = 206 + RND[m + 300] * 58, a = ramp(t * 1.25 - (x - 190) / 340, 0, 0.14); light(x, y, 4.6, LAMP, 1); if (a > 0) K.ring(x, y, 6.6, '236,110,96', 0.9 * a, 1.3); } haze(lerp(64, 330, t), 206, 60 + 220 * t, 64, 0.8, BLOOD); band((u) => [lerp(66, 560, u), 164 - Math.sin(Math.min(1, u * 1.6) * Math.PI) * 34 + ramp(u, 0.2, 0.6) * 70 + Math.sin(u * 8) * 3], t, 44);
    },
    climb({ s, now }) {
      // 一长列往山上走：摩西在前，亚伦和两个儿子，后面七十位长老
      const k = cl(s / 6.6), Q = trail(210, 236, 340, 200); sky(0.6); K.dawn(0.5); far(234, 0.6); sinai(210, 236, 340, 200, now, { cloud: 0.5, warm: 0.5 }); earth(236, '#2f2737', SAND, 0.6); const H = lerp(0.3, 0.84, k), pos = (d) => { const u = H - d; if (u >= 0) return Q(u); return [6 + u * 330, 232 - u * 20]; }; for (let n = 69; n >= 0; n--) { const [x, y] = pos(0.085 + n * 0.0088); elder(x + ((n % 3) - 1) * 7, y + (n % 2) * 6 - Math.abs(Math.sin(now * 3 + n)) * (k < 1 ? 1.2 : 0), 1, 3.3); } for (const [d, c, r] of [[0.066, SONS, 5], [0.05, SONS, 5], [0.03, AARON, 6]]) one(...pos(d), c, r, 1, now); const [x, y] = pos(0); moses(x, y, 1.6);
    },
    blue({ s, now }) {
      // 山顶上：一片明净的蓝在光底下铺开，像天一样；长老们站在下面往上看
      const k = ramp(s, 0, 5); sky(1); glow(200, 24, 330, 0.5 + 0.3 * k, '190,214,255'); glow(200, 36, 210, 0.9, CORE); glow(200, 30, 90, 1, '255,252,240'); sapphire(200, 74, lerp(84, 176, k), lerp(40, 112, k), lerp(70, 440, k), now, 0.35 + 0.65 * k); for (let n = 0; n < 12; n++) { const x = 200 + (n - 5.5) * 30, q = (now * 0.16 + RND[n]) % 1; seg(x, 78 + q * 60, x + (n - 5.5) * 3, 90 + q * 72, '240,248,255', 0.5 * k * Math.sin(Math.PI * q), 1.4); } shape([[L, 230], [-100, 214, 20, 222], [90, 206, 200, 214], [310, 206, 390, 222], [500, 214, R, 230], [R, 400], [L, 400]]); g.closePath(); fill('#2a2a4c'); ink('190,214,255', 1, 1.5); for (let n = 0; n < 24; n++) { const x = -60 + RND[n + 90] * 520, y = 232 + RND[n + 120] * 30; seg(x, y, x + 10, y + 5, PALE, 0.35, 0.8); } for (let n = 0; n < 34; n++) { const e = n % 2 ? 1 : -1, m = Math.floor(n / 2); elder(200 + e * (72 + (m % 9) * 22 + RND[n] * 6), 226 + Math.floor(m / 9) * 17 + RND[n + 40] * 7, 1, 5); } moses(200, 222, 1.8); one(234, 230, AARON, 7, 1, now); one(162, 232, SONS, 5.6, 1, now); one(146, 226, SONS, 5.6, 1, now);
    },
    eat({ s, now }) {
      // 长老们围着坐下，中间铺着毯子，有饼、有罐子和碗；上面还是那片蓝
      const k = ramp(s, 0.2, 4.6); sky(1); glow(200, 10, 260, 0.8, CORE); sapphire(200, 30, 104, 120, 330, now, 0.95); shape([[L, 136], [-60, 128, 60, 132], [200, 122, 340, 132], [500, 128, R, 138], [R, 400], [L, 400]]); g.closePath(); fill('#2a2a4c'); ink('190,214,255', 0.9, 1.4); quad([[116, 170], [284, 170], [318, 232], [82, 232]], '#4a3c3a', SAND, 0.9, 1.2); for (let n = 0; n < 60; n++) { const v = RND[n + 700], w = lerp(80, 114, v), x = 200 + (RND[n + 800] * 2 - 1) * w, y = 172 + v * 58; seg(x, y, x + 9, y + 0.6, SAND, 0.22, 0.8); } for (let n = 0; n < 25; n++) { const u = n / 24; seg(lerp(82, 318, u), 232, lerp(81, 319, u), 239 + (n % 3), SAND, 0.8, 1.1); } [[150, 184], [204, 182], [252, 188], [130, 212], [186, 214], [240, 216], [282, 210]].forEach(([x, y], n) => bread(x, y, 17, ramp(s, 1.4 + n * 0.55, 2.2 + n * 0.55), n * 9)); pot(222, 206, 30); pot(166, 202, 24); const T = Array.from({ length: 24 }, (_, n) => (n / 24) * TAU); T.forEach((t, n) => { const z = lerp(1.7, 1, k), x = 200 + Math.cos(t) * 158 * z, y = 204 + Math.sin(t) * 52 * z; if (n === 18) return; elder(x, y, 1, 5.4 + Math.sin(t) * 1); if (n % 2) at(x - Math.cos(t) * 17, y - Math.sin(t) * 13 + 5, 0, () => { shape([[-6, -3], [-5, 4, 0, 4], [5, 4, 6, -3]]); g.closePath(); fill('#5a3f38'); ink(SAND, 1, 1); ell(0, -3, 6, 2); fill('#8a3a50'); ink(SAND, 1, 0.8); }); }); moses(200, 150, 1.7); one(228, 152, AARON, 6.6, 1, now);
    },
    tablets({ s, now }) {
      // 云在山顶分开一道口，里面两块石头板，刻痕一行行亮起来
      const k = ramp(s, 0.2, 3), t = ramp(s, 2, 6.4); sky(1); far(238, 0.6); sinai(200, 240, 420, 120, now, { warm: 0.6 }); glow(200, 84, 230, 0.6 + 0.2 * t); for (const e of [-1, 1]) for (let n = 0; n < 3; n++) cloud(200 + e * lerp(40 + n * 60, 138 + n * 84, k), 88 + n * 8, 84, 40, now, 0.55 - n * 0.12, 1, 28, n * 60 + (e > 0 ? 200 : 0)); cloud(200, 20, 130, 26, now, 0.6, 1, 26, 420); glow(200, 86, 120, 0.9 * k, CORE); fade(k, () => { tablet(142, 148, 1.3, t, -0.13); tablet(256, 134, 1.3, ramp(t, 0.3, 1), 0.09); }); moses(200, lerp(232, 206, ramp(s, 0, 6)), 1.8); 
    },
    joshua({ s, now }) {
      // 摩西和约书亚两个人离开众人，往山上走；山顶盖着云
      const k = ramp(s, 0, 6.4), Q = trail(236, 200, 310, 176), T = lerp(0.03, 0.56, k); sky(0.8); K.dawn(0.2); far(198, 0.6); sinai(236, 200, 310, 176, now, { cloud: 0.9, fire: 0.4 }); earth(200, '#2f2737', SAND, 0.6); prints(Q, T, GOLD, 1.4, 0.03); const [jx, jy] = Q(Math.max(0, T - 0.1)); one(jx - 14, jy + 10, JOSHUA, 7, 1, now); const [x, y] = Q(T); moses(x, y, 1.7); for (let n = 0; n < 13; n++) elder(30 + n * 27 + RND[n] * 10, 226 + (n % 2) * 12, 1, 5); one(196, 250, AARON, 7, 1, now); one(226, 252, HUR, 7, 1, now);
    },
    wait({ s, now }) {
      // 长老们在山下坐着等，亚伦和户珥坐在中间；两个争一只羊的人走到他们跟前
      const k = ramp(s, 0.4, 5); sky(0.9); far(130, 0.6); sinai(320, 132, 190, 100, now, { cloud: 1, fire: 0.3 }); earth(132, '#2f2737', SAND, 0.6); for (const [x, y] of [[-70, 166], [40, 162], [440, 168]]) longTent(x, y, 0.8, 0.5); for (let n = 0; n < 12; n++) { const t = Math.PI * (1.02 + (n / 11) * 0.96); elder(200 + Math.cos(t) * 150, 208 + Math.sin(t) * 38, 1, 6); } flat(204, 186, 140); one(116, 192, AARON, 9, 1, now); one(292, 192, HUR, 9, 1, now); const y = lerp(304, 238, k); S.sheep(196, y + 10, 0.9, k < 0.98 ? s * 6 : 0, 0); one(lerp(110, 156, k), y, LAMP, 7.6, 1, now); one(lerp(300, 250, k), y, LAMP, 7.6, 1, now);
    },
    six({ s, now }) {
      // 云把整座山盖住。太阳落下又升起，一共六回；每过一天，天边留下一个淡淡的日头
      const d = cl(s / 7.4) * 6, i = Math.min(5, Math.floor(d)), f = d >= 6 ? 1 : d - i, up = Math.sin(Math.PI * cl(f / 0.7)) * (f < 0.7 ? 1 : 0); sky(1 - 0.5 * up); K.dawn(0.7 * up); far(176, 0.6); for (let n = 0; n < 6; n++) if (d > n + 0.7) { ell(44 + n * 62, 8 - Math.sin(((n + 0.5) / 6) * Math.PI) * 20, 8, 8); fill('rgba(236,190,110,0.9)'); ink('255,232,176', 1, 1.2); } if (f < 0.7) sun(lerp(-10, 410, f / 0.7), 150 - up * 96, 12, now); sinai(200, 178, 270, 116, now, { cloud: 1, fire: 0.25 }); for (const [x, y, w, sd] of [[110, 128, 84, 20], [200, 108, 110, 80], [292, 130, 84, 140], [60, 158, 60, 200], [344, 160, 60, 260], [200, 146, 90, 320]]) cloud(x, y, w, 24, now, 0.22, 0.96, 28, sd); earth(178, '#2f2737', SAND, 0.6); camp(0.35 + 0.35 * (1 - up), { dy: 26, k: 0.62, skip: (x, y) => y > 210 }); people(228, 262, 46, 0.9, 3.8);
    },
    seventh({ s, now }) {
      // 第七天，云中间亮开，光从里面朝下照到半山上的摩西；他起身往上
      const k = ramp(s, 0, 3.4), u = ramp(s, 3, 6.2), Q = trail(200, 246, 330, 196); sky(1); far(244, 0.5); sinai(200, 246, 330, 196, now, { warm: 0.4 * k }); for (const [x, y, w, sd] of [[50, 70, 96, 20], [350, 72, 96, 140], [120, 42, 90, 80], [280, 40, 90, 260], [-70, 84, 90, 320], [470, 84, 90, 400]]) cloud(x + (x < 200 ? -14 : 14) * k, y, w, 32, now, 0.3 + 0.35 * k, 1, 28, sd); glow(200, 60, 210, k, CORE); glow(200, 60, 80, k, '255,250,236'); for (let n = 0; n < 40; n++) { const q = (now * 0.24 + RND[n + 500]) % 1, a = Math.PI * (0.3 + RND[n + 560] * 0.5), r = 30 + q * 130; ell(200 + Math.cos(a) * r, 60 + Math.sin(a) * r, 2.4, 2.4); fill(`rgba(${CORE},${k * Math.sin(Math.PI * q)})`); } const [x, y] = Q(lerp(0.36, 0.56, u)); haze(x, y, 70, 60, k, GOLD); moses(x, y, 2); one(118, 218, JOSHUA, 7.4, 1, now);
    },
    fire({ s, now }) {
      // 从营地往上看：山顶整个是火，越烧越旺；所有的人都朝着那边
      const k = ramp(s, 0, 4.4); sky(0.7); glow(200, 70, 400, 0.3 + 0.35 * k); far(178, 0.6); sinai(200, 180, 280, 128, now, { cloud: 0.6 * k, fire: 0.35 + 0.65 * k }); for (let n = 0; n < 15; n++) { const u = (n - 7) / 7; tongue(200 + u * 116, 82 + Math.abs(u) * 44, (86 - Math.abs(u) * 40) * k * (0.9 + 0.1 * Math.sin(now * 3 + n)), 24, now * 3 + n * 2, k); } glow(200, 66, 90, 0.9 * k, CORE); earth(180, '#32242e', SAND, 0.6); for (const [x, y] of [[20, 212], [130, 206], [270, 206], [380, 212], [-90, 208], [490, 208]]) longTent(x, y, 0.72, 0.2); people(222, 264, 84, 1, 4.4);
    },
    enter({ s, now }) {
      // 近看：摩西走进云里，一团团云在他身后合上，最后只剩一点金光从里面透出来
      const k = ramp(s, 0, 4.8), c = ramp(s, 3, 7); sky(0.9); glow(250, 110, 280, 0.6); shape([[L, 262], [-60, 254, 40, 236], [130, 214, 210, 196], [300, 176, 380, 172], [560, 160, R, 150], [R, 400], [L, 400]]); g.closePath(); fill('#1a2446'); ink(PALE, 1, 1.6); for (let n = 0; n < 40; n++) { const x = L + RND[n + 60] * (R - L), y = 246 - (x > 40 ? (x - 40) * 0.17 : 0) + 14 + RND[n + 100] * 36; seg(x, y, x + 12, y + 6, PALE, 0.35, 0.8); } for (const [x, y, w, sd] of [[250, 60, 130, 0], [370, 110, 120, 70], [480, 80, 120, 140], [330, 30, 120, 210], [150, 20, 110, 280], [600, 120, 130, 350]]) cloud(x, y, w, 46, now, 0.5, 1, 32, sd); const x = lerp(36, 268, k), y = lerp(224, 160, k); prints((t) => [lerp(-40, 200, t), lerp(250, 206, t)], k * 0.95, GOLD, 1.6, 0.07); glow(x, y, 90, 0.8, GOLD); moses(x, y, 2.4); for (const [a, b, w, sd] of [[250, 168, 84, 420], [330, 176, 90, 480], [190, 142, 70, 540], [290, 128, 80, 600]]) cloud(lerp(a + 170, a, c), b, w, 34, now, 0.42, ramp(c, 0, 0.4), 28, sd); glow(268, 156, 74, 0.75 * c, GOLD);
    },
    forty({ s, now }) {
      // 山下的帐篷前，有人一天放一颗石子，放到四十颗；月亮圆了又缺，山上的云里一直有一点金光
      const n = Math.floor(cl(s / 7.4) * 40 + 0.001), d = cl(s / 7.4) * 40, ph = (d / 29.5 + 0.1) % 1; sky(1); phase(lerp(50, 350, cl(s / 7.4)), 20 - Math.sin(cl(s / 7.4) * Math.PI) * 24, 14, ph < 0.5 ? ph * 2 : (1 - ph) * 2, 1, ph < 0.5 ? 0 : 1); far(148, 0.6); sinai(200, 150, 230, 104, now, { cloud: 1, fire: 0.3 }); cloud(200, 74, 100, 34, now, 0.55, 1, 34, 500); glow(200, 76, 54, 0.8 + 0.15 * Math.sin(now * 2), GOLD); moses(196, 80, 1); earth(150, '#2a2436', SAND, 0.6); for (const [x, y] of [[36, 190], [364, 190], [-80, 194], [480, 194]]) longTent(x, y, 0.95, 0.6); for (let m = 0; m < 40; m++) { const r = Math.floor(m / 10), c = m % 10, x = 92 + c * 24 + (RND[m + 30] - 0.5) * 9 + r * 1.5, y = 208 + r * 15 + (RND[m + 80] - 0.5) * 5, a = cl(d - m); if (a <= 0) continue; at(x, y - (1 - a) * 12, (RND[m] - 0.5) * 0.7, () => { shape([[-6, 1], [-6.4, -4, -1, -4.6], [6.4, -5, 6.6, 0], [6, 4.4, 0, 4], [-6, 4, -6, 1]]); g.closePath(); fill(['#8a7c84', '#756c84', '#94847a'][m % 3]); ink('246,230,206', a, 1); }); } const m = Math.min(39, n), r = Math.floor(m / 10), c = m % 10; one(92 + c * 24 + 4, 196 + r * 15, LAMP, 6.4, 1, now); for (const x of [24, 50, 352, 380]) elder(x, 206 + (x % 3) * 5, 1, 5);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
