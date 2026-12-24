// 《庄子·逍遥游》故事版的画面。主角 = 金光（鹏的心、庄子、得道的人），风 = 蓝白的线，笑话它的小鸟 = 橙，
// 尧和君主 = 紫，许由与列子 = 青，惠子 = 蓝，神人 = 雪白。鹏一律往右飞：朝东看，右边是南。
// 全章讲「大」：先画大东西离开地面，再画小东西看不见它，最后大葫芦、大树都有了去处。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, ramp, seeded, makeFilm } from './kit.js';

const BLUE = '120,170,240', ORANGE = '240,150,90', JADE = '142,200,170', LORD = '176,140,210', SNOW = '236,242,255', ROSE = '236,172,190', RED = '226,110,86';
export const BEATS = [
  { at: '名字叫鲲', set: 'kun', dur: 6, p: { up: 0 } },
  { at: '名字叫鹏', set: 'kun', dur: 7, p: { up: 1 } },
  { at: '浪花溅起三千里', set: 'splash', dur: 6, p: { on: 1 } },
  { at: '盘旋直上九万里', set: 'whirl', dur: 7, p: { on: 1 } },
  { at: '天那么蓝', set: 'blue', dur: 6, p: { on: 1 } },
  { at: '倒一杯水', set: 'cup', dur: 7, p: { on: 1 } },
  { at: '厚厚的风都在身子下面', set: 'thick', dur: 7, p: { on: 1 } },
  { at: '碰到榆树、檀树就停下', set: 'laugh', dur: 6.5, p: { on: 1 } },
  { at: '花三个月攒粮食', set: 'trip', dur: 7, p: { on: 1 } },
  { at: '晚上就死的菌子', set: 'brief', dur: 7, p: { on: 1 } },
  { at: '八千年是它的一个春天', set: 'chun', dur: 7.5, p: { on: 1 } },
  { at: '不过几丈高就落下来', set: 'quail', dur: 6.5, p: { on: 1 } },
  { at: '全世界都夸他', set: 'praise', dur: 7, p: { on: 1 } },
  { at: '乘着风走', set: 'liezi', dur: 6, p: { on: 1 } },
  { at: '在无穷无尽里遨游', set: 'free', dur: 7, p: { on: 1 } },
  { at: '小火把还不熄', set: 'torch', dur: 6, p: { on: 1 } },
  { at: '就像客人跟着主人', set: 'guest', dur: 6, p: { on: 1 } },
  { at: '不过占一根树枝', set: 'branch', dur: 6.5, p: { on: 1 } },
  { at: '住着一位神人', set: 'gushe', dur: 7.5, p: { on: 1 } },
  { at: '心智也有聋和瞎', set: 'deaf', dur: 6.5, p: { on: 1 } },
  { at: '大水涨到天上也淹不死他', set: 'harm', dur: 7, p: { on: 1 } },
  { at: '带着礼帽到越国去卖', set: 'hats', dur: 6, p: { on: 1 } },
  { at: '忘了自己还有天下', set: 'forget', dur: 7, p: { on: 1 } },
  { at: '能装五石的大葫芦。', set: 'gourd', dur: 7.5, p: { on: 1 } },
  { at: '防止手冻裂的药', set: 'wash', dur: 6.5, p: { on: 1 } },
  { at: '在水上打仗', set: 'war', dur: 7, p: { on: 1 } },
  { at: '在江湖上漂游', set: 'float', dur: 6.5, p: { on: 1 } },
  { at: '弹不上墨线', set: 'chu', dur: 7, p: { on: 1 } },
  { at: '踩中机关', set: 'trap', dur: 6.5, p: { on: 1 } },
  { at: '空旷无边的原野上', set: 'wild', dur: 7.5, p: { on: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));
START.kun = { up: 0 };
const RND = (() => { const r = seeded(53); return Array.from({ length: 600 }, () => r()); })();

const sets = (K) => {
  const { g, at, bale, coil, dawn, ell, fill, hills: ridge, ink, jar, light, moon, path, ring, seg, ship, sky, water } = K;
  const W = R - L + 600, X = L - 300;
  const flood = (y, c) => { g.fillStyle = c; g.fillRect(X, y, W, 700); };
  const hills = (y, a) => { ridge(y, L, R, a); flood(y - 0.5, '#121c38'); };
  const ground = (y, c = '#101a35') => { flood(y, c); for (let n = 0; n < 9; n++) seg(X, y + n * (4 + n), R + 300, y + n * (4 + n), PALE, n ? 0.14 : 0.8, n ? 0.6 : 1.1); };
  const night = (c = '#0a1024') => { g.fillStyle = c; g.fillRect(L, -400, R - L, 1100); };
  const me = (x, y, a = 1, r = 6.5) => light(x, y, r, GOLD, a);
  const curve = (x1, y1, cx, cy, x2, y2, c, a, w) => { g.beginPath(); g.moveTo(x1, y1); g.quadraticCurveTo(cx, cy, x2, y2); ink(c, a, w); };
  const q2 = (a, b, c, t) => (1 - t) * (1 - t) * a + 2 * t * (1 - t) * b + t * t * c;
  const fade = (a, f) => { if (a <= 0.01) return; const was = g.globalAlpha; g.globalAlpha = was * cl(a); f(); g.globalAlpha = was; };

  /** 鹏，从背上看，头朝上（转 90° 就往右飞）。原点在背心；翅膀全张开时宽 250。open 张开多少 */
  const peng = (x, y, k, rot, now, { open = 1, beat = 1.6, amp = 0.14, a = 1 } = {}) => fade(a, () => at(x, y, rot, () => {
    g.scale(k, k);
    const f = open * (1 - amp + amp * Math.sin(now * beat)), w = Math.min(2.2, 1.1 / k ** 0.6);
    for (let n = -4; n <= 4; n++) at(0, 30, n * -0.13, () => { g.beginPath(); g.moveTo(-3, 0); g.quadraticCurveTo(-8, 34, 0, 50 - Math.abs(n) * 2); g.quadraticCurveTo(8, 34, 3, 0); g.closePath(); fill('#1b2a52'); ink(GOLD, 0.85, w * 0.7); });
    for (const e of [-1, 1]) {
      g.save(); g.scale(e * Math.max(0.08, f), 1);
      const P = (t) => [q2(5, 52, 116, t), q2(-14, -62, -16, t)];
      for (const [cnt, len, col, line] of [[17, 1, '#16244a', GOLD], [13, 0.62, '#20315f', PALE], [10, 0.34, '#2b3e72', GOLD]]) for (let n = cnt - 1; n >= 0; n--) {
        const t = (n + 0.6) / cnt, [px, py] = P(t), h = (38 + 34 * Math.sin(t * 2.5)) * len, th = -lerp(0.02, 1.02, t ** 1.7);
        at(px, py, th, () => { g.beginPath(); g.moveTo(-5, 0); g.quadraticCurveTo(-6.5, h * 0.7, 0, h); g.quadraticCurveTo(6.5, h * 0.7, 5, 0); g.closePath(); fill(col); ink(line, 0.8, w * 0.7); if (len === 1) seg(0, h * 0.45, 0, h * 0.95, PALE, 0.4, w * 0.45); });
      }
      g.beginPath(); for (let n = 0; n <= 20; n++) { const [px, py] = P(n / 20); n ? g.lineTo(px, py) : g.moveTo(px, py); } ink(GOLD, 1, w * 1.9);
      g.restore();
    }
    g.beginPath(); g.moveTo(0, -52); g.bezierCurveTo(7, -47, 6, -36, 7, -28); g.bezierCurveTo(17, -12, 13, 22, 0, 40); g.bezierCurveTo(-13, 22, -17, -12, -7, -28); g.bezierCurveTo(-6, -36, -7, -47, 0, -52); g.closePath(); fill('#26386a'); ink(GOLD, 1, w * 1.3);
    for (let r = 0; r < 6; r++) for (let n = -1; n <= 1; n++) { g.beginPath(); g.arc(n * 5 + (r % 2) * 2.5, -16 + r * 8, 3, 0.2, Math.PI - 0.2); ink(PALE, 0.45, w * 0.5); }
    path([[-2.4, -50], [0, -60], [2.4, -50]]); g.closePath(); fill(`rgba(${GOLD},1)`);
    light(0, -6, 4.4, GOLD, 0.95);
  }));

  /** 鲲：头朝右，原点在肚子中间，长 270 */
  const kun = (x, y, k, rot, now, a = 1) => fade(a, () => at(x, y, rot, () => {
    g.scale(k, k);
    const sw = Math.sin(now * 1.3) * 7;
    const body = () => { g.beginPath(); g.moveTo(134, 4); g.bezierCurveTo(108, -46, 30, -60, -40, -34); g.bezierCurveTo(-70, -22, -92, -10, -112, -5 + sw); g.lineTo(-112, 7 + sw); g.bezierCurveTo(-84, 18, -40, 48, 30, 48); g.bezierCurveTo(90, 46, 122, 26, 134, 4); g.closePath(); };
    g.beginPath(); g.moveTo(-104, 1 + sw); g.bezierCurveTo(-128, -10 + sw, -142, -34 + sw, -160, -44 + sw * 1.6); g.bezierCurveTo(-150, -16 + sw, -150, 14 + sw, -162, 42 + sw * 1.6); g.bezierCurveTo(-140, 32 + sw, -126, 14 + sw, -104, 1 + sw); g.closePath(); fill('#1b2a52'); ink(GOLD, 1, 1.4);
    for (let n = -3; n <= 3; n++) curve(-112, 1 + sw + n, -134, n * 7 + sw, -152, n * 11.5 + sw * 1.5, GOLD, 0.45, 0.8);
    g.beginPath(); g.moveTo(-34, -35); g.bezierCurveTo(-20, -66, 20, -76, 52, -66); g.quadraticCurveTo(44, -56, 50, -47); g.closePath(); fill('#1b2a52'); ink(GOLD, 0.95, 1.2); for (let n = 0; n < 8; n++) seg(-22 + n * 9, -38 - n * 1.1, -10 + n * 7.4, -58 - Math.sin(n * 0.5) * 9, GOLD, 0.45, 0.7);
    body(); fill('#182649'); g.save(); g.clip();
    for (let c = 0; c < 17; c++) for (let r = 0; r < 9; r++) { g.beginPath(); g.arc(-108 + c * 11.5, -50 + r * 12 + (c % 2) * 6, 7.4, -1.3, 1.3); ink(r < 4 ? GOLD : PALE, 0.42, 0.7); }
    for (let n = 0; n < 6; n++) curve(-90, 26 + n * 5, 30, 34 + n * 6, 120, 14 + n * 6, PALE, 0.3, 0.7);
    g.restore(); body(); ink(GOLD, 1, 1.8);
    for (let n = 0; n < 3; n++) { g.beginPath(); g.arc(70 - n * 5, 0, 38, -0.85, 0.85); ink(GOLD, 0.85 - n * 0.25, 1.1); }
    g.beginPath(); g.moveTo(66, 20); g.bezierCurveTo(48, 34, 26, 62 + sw, 2, 68 + sw); g.bezierCurveTo(14, 46, 26, 26, 44, 14); g.closePath(); fill('#26386a'); ink(GOLD, 1, 1.3); for (let n = 0; n < 5; n++) seg(50 + n * 3, 19 + n, 12 + n * 7, 60 + sw - n * 5, GOLD, 0.45, 0.7);
    light(24, -4, 6, GOLD, 0.9);
  }));

  /** 树叶一团 */
  const crown = (x, y, rx, ry, n, now, c = JADE, base = '#1c3a38', k = 1) => { for (let q = 0; q < n; q++) { const a = q * 2.4, r = Math.sqrt((q + 0.5) / n); at(x + Math.cos(a) * r * rx + Math.sin(now * 0.9 + q) * 0.9, y + Math.sin(a) * r * ry, a, () => { ell(0, 0, 5.4 * k, 2.8 * k); fill(base); ink(c, 0.75, 0.8); seg(-4 * k, 0, 4 * k, 0, c, 0.4, 0.5); }); } };
  const trunk = (x, y, h, w, c = '#2a2838') => { g.beginPath(); g.moveTo(x - w * 1.7, y); g.quadraticCurveTo(x - w * 0.8, y - h * 0.2, x - w * 0.7, y - h); g.lineTo(x + w * 0.7, y - h); g.quadraticCurveTo(x + w * 0.8, y - h * 0.2, x + w * 1.7, y); g.closePath(); fill(c); ink(PALE, 0.95, 1.3); for (let n = -2; n <= 2; n++) curve(x + n * w * 0.55, y, x + n * w * 0.28, y - h * 0.3, x + n * w * 0.25, y - h + 1, PALE, 0.3, 0.7); };
  /** 小鸟，侧面，头朝右；flap 0 收着翅膀 */
  const bird = (x, y, k, now, flap = 0, c = ORANGE, dir = 1) => at(x, y, 0, () => { g.scale(dir * k, k); path([[-9, -1], [-20, -4], [-19, 2], [-8, 4]]); g.closePath(); fill('#3a2a30'); ink(c, 1, 1.1); g.beginPath(); g.moveTo(13, -7); g.quadraticCurveTo(8, -13, 3, -8); g.quadraticCurveTo(-8, -7, -11, 1); g.quadraticCurveTo(-4, 9, 4, 6); g.quadraticCurveTo(10, 3, 10, -4); g.closePath(); fill('#4a3434'); ink(c, 1, 1.3); path([[12, -8], [17, -6], [11, -4]]); g.closePath(); fill(`rgba(${GOLD},1)`); if (flap) { const f = Math.sin(now * 13) * 13; g.beginPath(); g.moveTo(3, -3); g.quadraticCurveTo(-3, -9 - f, -13, -8 - f); g.quadraticCurveTo(-10, 0, -4, 3); g.closePath(); fill('#5a3c34'); ink(c, 1, 1.2); } else { g.beginPath(); g.moveTo(3, -3); g.quadraticCurveTo(-6, -5, -13, 1); g.quadraticCurveTo(-4, 6, 3, -3); fill('#5a3c34'); ink(c, 0.9, 1); seg(1, 6, 1, 11, c, 0.9, 1); seg(-3, 6, -3, 11, c, 0.9, 1); } light(2, 0, 2.2, c, 0.8); });
  /** 蝉，从背上看，头朝上 */
  const cicada = (x, y, k, rot, a = 1) => fade(a, () => at(x, y, rot, () => { g.scale(k, k); g.beginPath(); g.moveTo(-6, -9); g.quadraticCurveTo(-8, 8, 0, 18); g.quadraticCurveTo(8, 8, 6, -9); g.closePath(); fill('#3a2a30'); ink(ORANGE, 1, 1.2); for (let n = 0; n < 4; n++) seg(-5 + n, 2 + n * 4, 5 - n, 2 + n * 4, ORANGE, 0.7, 0.8); ell(0, -10, 8, 4.4); fill('#4a3434'); ink(ORANGE, 1, 1.2); for (const e of [-1, 1]) { g.beginPath(); g.moveTo(e * 5, -7); g.bezierCurveTo(e * 18, 0, e * 15, 22, e * 8, 28); g.quadraticCurveTo(e * 2, 12, e * 5, -7); g.closePath(); fill('rgba(120,140,190,0.35)'); ink(LAMP, 0.95, 1); seg(e * 6, -4, e * 9, 25, LAMP, 0.55, 0.6); seg(e * 8, 4, e * 13, 12, LAMP, 0.5, 0.6); } }));
  /** 一股风：从左往右的长线，尾巴卷一下 */
  const breeze = (y, now, a, n0 = 0, c = PALE, speed = 46) => { for (let n = 0; n < 9; n++) { const len = 90 + RND[n + n0] * 70, x = L + ((RND[n + n0 + 9] * 1400 + now * speed * (0.8 + RND[n + n0 + 3] * 0.5)) % 1400) - 80, yy = y + (RND[n + n0 + 20] - 0.5) * 16; g.beginPath(); for (let q = 0; q <= 12; q++) { const u = x + (q / 12) * len; q ? g.lineTo(u, yy + Math.sin(u * 0.03 + n) * 4) : g.moveTo(u, yy + Math.sin(u * 0.03 + n) * 4); } ink(c, a, 1.1); } };
  const cloud = (x, y, w, a = 1, c = PALE) => fade(a, () => { for (const [dx, dy, k] of [[-w * 0.8, 5, 0.55], [w * 0.8, 6, 0.5], [0, 0, 0.85]]) { ell(x + dx, y + dy, w * k, w * k * 0.42); fill('#141f42'); for (let n = 0; n < 3; n++) { ell(x + dx, y + dy + n * 1.6, w * k * (1 - n * 0.2), w * k * 0.42 * (1 - n * 0.2), 0, 0.1, Math.PI - 0.1 + Math.PI * (n ? 0 : 1)); ink(c, n ? 0.25 : 0.75, 1); } } });
  const sun = (x, y, r, a = 1) => fade(a, () => { light(x, y, r * 0.9, GOLD, 0.6); ell(x, y, r, r); fill('#f0cf86'); for (let n = 0; n < 16; n++) { const t = (n / 16) * TAU; seg(x + Math.cos(t) * (r + 4), y + Math.sin(t) * (r + 4), x + Math.cos(t) * (r + 11), y + Math.sin(t) * (r + 11), GOLD, 1, 1.3); } });
  /** 葫芦，底在原点，高 h */
  const gourdPath = (h) => { g.beginPath(); g.moveTo(-h * 0.03, -h); g.lineTo(h * 0.03, -h); g.bezierCurveTo(h * 0.05, -h * 0.93, h * 0.23, -h * 0.9, h * 0.22, -h * 0.74); g.bezierCurveTo(h * 0.21, -h * 0.62, h * 0.12, -h * 0.6, h * 0.14, -h * 0.54); g.bezierCurveTo(h * 0.42, -h * 0.5, h * 0.46, -h * 0.02, 0, 0); g.bezierCurveTo(-h * 0.46, -h * 0.02, -h * 0.42, -h * 0.5, -h * 0.14, -h * 0.54); g.bezierCurveTo(-h * 0.12, -h * 0.6, -h * 0.21, -h * 0.62, -h * 0.22, -h * 0.74); g.bezierCurveTo(-h * 0.23, -h * 0.9, -h * 0.05, -h * 0.93, -h * 0.03, -h); g.closePath(); };
  const gourd = (h, a = 1) => { gourdPath(h); fill('#5a4a2c'); g.save(); g.clip(); for (let n = -3; n <= 3; n++) { g.beginPath(); g.moveTo(0, -h); g.bezierCurveTo(n * h * 0.1, -h * 0.8, n * h * 0.01, -h * 0.6, n * h * 0.05, -h * 0.55); g.bezierCurveTo(n * h * 0.15, -h * 0.4, n * h * 0.14, -h * 0.1, 0, 0); ink(GOLD, 0.4 * a, 0.9); } g.restore(); gourdPath(h); ink(GOLD, a, 1.8); curve(0, -h, h * 0.02, -h * 1.05, h * 0.07, -h * 1.07, JADE, a, 2.4); };
  /** 礼帽：一片平板，下面是帽圈，两边垂带 */
  const cap = (x, y, k, a = 1) => at(x, y, 0, () => { g.scale(k, k); g.beginPath(); g.moveTo(-10, 0); g.lineTo(-9, -13); g.quadraticCurveTo(0, -17, 9, -13); g.lineTo(10, 0); g.quadraticCurveTo(0, 4, -10, 0); fill('#2a2348'); ink(GOLD, a, 1.2); path([[-15, -13], [-9, -19], [15, -19], [9, -13]]); g.closePath(); fill('#3a3060'); ink(GOLD, a, 1.3); for (const e of [-1, 1]) curve(e * 10, -2, e * 13, 6, e * 9, 12, ORANGE, a, 1.2); });
  const grass = (y, now, c = JADE, a = 0.8, h = 20, step = 9) => { for (let x = L; x < R; x += step) { const m = Math.abs(Math.round(x / step)) % 300, b = h * (0.55 + RND[m] * 0.9), w = Math.sin(now * 1.1 + x * 0.05) * 3; curve(x + RND[m + 7] * 6, y, x + w * 0.4, y - b * 0.6, x + w + (RND[m + 3] - 0.5) * 12, y - b, c, a, 1.1); } };

  return {
    kun({ s, now, p }) {
      sky(1); const u = p.up; moon(334, 40, 1 - ramp(u, 0, 0.4), 0);
      water(0, 1, 0.06, 86); g.fillStyle = 'rgba(10,18,40,0.55)'; g.fillRect(L, 100, R - L, 600);
      for (let n = 0; n < 34; n++) { const q = (now * 0.07 + RND[n]) % 1; ring(L + RND[n + 40] * (R - L), 280 - q * 170, 1.2 + RND[n + 80] * 2.4, LAMP, 0.55 * Math.sin(q * Math.PI), 0.8); }
      for (let n = 0; n < 7; n++) { g.beginPath(); for (let x = L; x <= R; x += 14) { const y = 124 + n * 24 + Math.sin(x * 0.02 + now * 0.5 + n) * 5; x === L ? g.moveTo(x, y) : g.lineTo(x, y); } ink(PALE, 0.16, 0.8); }
      const k1 = 1 - ramp(u, 0.35, 0.8), k2 = ramp(u, 0.15, 0.8);
      kun((u > 0 ? 200 : lerp(60, 206, ramp(s, 0, 5))) + Math.sin(now * 0.4) * 6 * k1, lerp(178, 120, u), lerp(1.12, 0.6, u), -u * 1.3, now, k1);
      if (k2 > 0.01) { peng(200, lerp(170, 128, k2), 1.42, 0, now, { open: k2, a: k2, beat: 1.3 }); for (let n = 0; n < 40; n++) { const q = (now * 0.4 + RND[n]) % 1; ell(200 + (RND[n + 20] - 0.5) * 300, 200 + q * 60, 1.2, 2.6); fill(`rgba(${LAMP},${0.8 * k2 * (1 - q)})`); } }
    },
    splash({ s, now }) {
      sky(1); const t = ramp(s, 0, 3.4), beat = 0.5 + 0.5 * Math.sin(now * 2.2);
      water(0, 5, 0.42, 196);
      // 翅膀拍下去，水柱从两边一排排溅起来
      for (let n = 0; n < 32; n++) { const e = n % 2 ? 1 : -1, d = 46 + (n >> 1) * 20, x = 200 + e * d, h = (100 - (n >> 1) * 2.2) * t * (0.72 + 0.28 * Math.sin(now * 2.2 - d * 0.03)); for (let m = 0; m < 3; m++) curve(x + m * 4 * e, 204, x + e * (6 + m * 7), 204 - h * 1.15, x + e * (20 + m * 9), 204 - h * (0.7 - m * 0.14), m ? PALE : LAMP, 0.85 - m * 0.2, 1.3); for (let m = 0; m < 3; m++) { const q = (now * 0.7 + RND[n * 3 + m]) % 1; ell(x + e * (10 + q * 26), 204 - h * Math.sin(q * Math.PI) * 1.1, 1.7, 1.7); fill(`rgba(${LAMP},${t * (1 - q)})`); } }
      peng(200, 106 + beat * 6, 1.05, 0, now, { beat: 2.2, amp: 0.24 });
    },
    whirl({ s, now }) {
      sky(1); water(3, 6, 0.2, 226); const t = ramp(s, 0, 5.4), top = lerp(226, 66, t);
      const rx = (y) => 16 + (258 - y) * 0.52;
      for (let n = 0; n < 26; n++) { const y = 258 - n * 8; if (y < top - 6) break; const r = rx(y), a = now * 2.2 + n * 0.7; for (const d of [0, 2.1, 4.2]) { ell(200 + Math.sin(n * 0.5 + now) * 4, y, r, r * 0.2, 0, a + d, a + d + 1.7); ink(n % 4 ? PALE : GOLD, 0.8, 1.2); } }
      const w = now * 0.8, r = rx(top) * 0.35; for (let n = 1; n < 16; n++) { const y = top + n * 6, a = w - n * 0.3; if (y < 250) { ell(200 + Math.cos(a) * rx(y), y + Math.sin(a) * rx(y) * 0.2, 1.8, 1.8); fill(`rgba(${GOLD},${0.9 - n * 0.05})`); } }
      peng(200 + Math.cos(w) * r, top + Math.sin(w) * 6, lerp(0.95, 0.72, t), Math.cos(w) * 0.25, now, { beat: 2 });
    },
    blue({ s, now }) {
      const q = g.createLinearGradient(0, -40, 0, 260); q.addColorStop(0, '#16356e'); q.addColorStop(0.55, '#2b5a9c'); q.addColorStop(1, '#1a3564'); g.fillStyle = q; g.fillRect(L, -400, R - L, 1100);
      const t = ramp(s, 0.2, 3.6);
      for (let n = 0; n < 15; n++) { const r = 26 + n * 30 + ((now * 6) % 30); ell(200, 124, r, r * 0.55); ink(SNOW, cl(0.42 - n * 0.026) * t, 1); } // 一层套一层，看不到尽头
      peng(200, 52, 0.56, 0.45, now);
      flood(238, '#132448'); for (let n = 0; n < 7; n++) seg(X, 238 + n * n * 1.7, R + 300, 238 + n * n * 1.7, PALE, n ? 0.2 : 0.9, 1);
      for (let n = 0; n < 13; n++) { const x = L + ((RND[n] * 1240 + now * 26) % 1240), y = 224 - RND[n + 5] * 24; g.beginPath(); for (let m = 0; m <= 16; m++) { const u = x + m * 5; m ? g.lineTo(u, y - Math.abs(Math.sin(m * 0.42 + now)) * 9) : g.moveTo(u, y); } ink(GOLD, 0.6, 1.1); } // 像野马一样奔腾的游气
      for (let n = 0; n < 40; n++) { ell(L + ((RND[n + 60] * 1240 + now * 14) % 1240), 232 - RND[n + 100] * 40, 1.1, 1.1); fill(`rgba(${GOLD},0.6)`); }
      light(200, 232, 6, BLUE, 1); for (let n = 0; n < 12; n++) { const m = (n / 12 + now * 0.1) % 1; ell(200, lerp(222, 70, m), 1.6, 1.6); fill(`rgba(${SNOW},${t * Math.sin(m * Math.PI)})`); }
    },
    cup({ s, now }) {
      sky(1); // 左：深水托着大船；右：屋里地上一洼水
      water(0, 6, 0.05, 146); at(92, 150 + Math.sin(now * 0.9) * 2, Math.sin(now * 0.7) * 0.02, () => { g.scale(1.12, 1.12); ship({ sail: 1 }); }); water(2, 6, 0.05, 146);
      g.fillStyle = '#1d1a2e'; g.fillRect(202, -400, 900, 1100); seg(202, -200, 202, 500, GOLD, 0.9, 2);
      for (let n = 0; n < 9; n++) seg(202, 20 + n * 22, R, 20 + n * 22, PALE, 0.07, 0.8);
      g.beginPath(); g.moveTo(202, 194); g.lineTo(230, 194); g.quadraticCurveTo(302, 226, 374, 194); g.lineTo(R + 200, 194); g.lineTo(R + 200, 700); g.lineTo(202, 700); g.closePath(); fill('#3a3040'); ink(GOLD, 1, 1.6);
      for (let r = 0; r < 4; r++) { seg(202, 224 + r * 18, R, 224 + r * 18, GOLD, 0.22, 0.8); for (let n = 0; n < 22; n++) seg(214 + n * 30 + (r % 2) * 15, 224 + r * 18, 214 + n * 30 + (r % 2) * 15, 242 + r * 18, GOLD, 0.2, 0.8); }
      const t = ramp(s, 0.3, 1.8); g.beginPath(); g.moveTo(lerp(290, 240, t), 198.5); for (let x = lerp(290, 240, t); x <= lerp(314, 364, t); x += 4) g.lineTo(x, 199 + Math.sin(x * 0.2 + now * 2) * 0.8); g.quadraticCurveTo(302, 221, lerp(290, 240, t), 199); fill('#3f6da8'); ink(LAMP, 1, 1.2);
      const gx = 264 + Math.sin(now * 0.7) * 6; at(gx, 197, Math.sin(now * 1.4) * 0.08, () => { g.beginPath(); g.moveTo(-15, -3); g.quadraticCurveTo(0, 5, 17, -6); g.quadraticCurveTo(0, 0, -15, -3); fill('#3c7a5a'); ink(JADE, 1, 1.4); });
      const d = ramp(s, 3, 4.6), po = 1 - ramp(s, 1.8, 2.8); if (po > 0.5) for (let n = 0; n < 3; n++) curve(295 + n * 2, 118, 290 + n * 2, 140, 290 + n * 2, 202, LAMP, 0.95, 1.8); at(322, lerp(136, 207, d), -1.35 * po + 0.2 * ramp(s, 4.4, 5.1), () => { g.beginPath(); g.moveTo(-23, -36); g.quadraticCurveTo(-21, -5, -9, 0); g.lineTo(9, 0); g.quadraticCurveTo(21, -5, 23, -36); g.closePath(); fill('#5b4334'); ink(GOLD, 1, 1.7); ell(0, -36, 23, 5); fill('#1a1220'); ink(GOLD, 1, 1.4); for (const y of [-26, -21]) curve(-21, y, 0, y + 7, 21, y, GOLD, 0.6, 0.9); });
    },
    thick({ s, now }) {
      sky(1); const t = ramp(s, 0, 5); flood(268, '#101a35'); ridge(268, L, R, 0.7);
      const top = lerp(236, 116, t); for (let n = 0; n < 17; n++) { const y = 262 - n * 10; if (y < top) break; g.beginPath(); for (let x = L; x <= R; x += 10) { const v = y + Math.sin(x * 0.018 + now * 1.3 + n * 0.8) * (3 + n * 0.14); x === L ? g.moveTo(x, v) : g.lineTo(x, v); } ink(n % 4 ? PALE : LAMP, 0.35 + n * 0.035, 1.2); }
      for (let n = 0; n < 9; n++) { const x = 72 + n * 32, q = (now * 0.35 + RND[n]) % 1, y = lerp(250, top + 16, q); path([[x - 4, y + 5], [x, y], [x + 4, y + 5]]); ink(GOLD, 0.9 * Math.sin(q * Math.PI) * t, 1.5); }
      peng(200, top - 26, 1.02, 0.3, now, { beat: 1.1 });
    },
    laugh({ s, now }) {
      sky(1); peng(96, 52, 0.44, 0.45, now); hills(198, 0.7); ground(222, '#14233a');
      for (const [a, b, c, d] of [[262, 142, 214, 112], [262, 142, 312, 108], [262, 124, 288, 84], [262, 124, 240, 80], [262, 168, 172, 150]]) for (const [k, w] of [[PALE, 6], ['42,40,56', 3.6]]) curve(a, b, (a + c) / 2, b - 4, c, d, k, 1, w); trunk(262, 226, 112, 11); crown(262, 88, 74, 44, 110, now); crown(170, 146, 15, 8, 9, now);
      cicada(259, 196, 0.95, 0.06);
      // 斑鸠往上飞，够着树枝就停；另一只飞不上去，掉回地上
      const t = ramp(s, 0.3, 2.2), f = ramp(s, 2.6, 5.4); bird(lerp(110, 200, t), lerp(214, 149, t) - Math.sin(t * Math.PI) * 14, 1.05, now, t < 1 ? 1 : 0);
      const hy = f < 0.5 ? lerp(212, 160, f * 2) : lerp(160, 212, (f - 0.5) * 2); bird(lerp(46, 108, f), hy, 1.05, now, f > 0 && f < 1 ? 1 : 0);
      for (let n = 0; n < 12; n++) { const m = n / 12; if (m < f) { ell(lerp(46, 108, m), 204 - Math.sin(m * Math.PI) * 50, 1.3, 1.3); fill(`rgba(${ORANGE},0.75)`); } }
      for (const [x, y] of [[214, 138], [276, 190]]) for (let n = 0; n < 3; n++) { const q = (now * 0.7 + n / 3) % 1; g.beginPath(); g.arc(x, y, 7 + q * 20, -1.1, 0.3); ink(ORANGE, 0.9 * (1 - q), 1.3); }
    },
    trip({ s, now }) {
      sky(1); hills(74, 0.8); flood(74, '#101a35');
      [[130, 102, 0], [230, 166, 1], [372, 238, 2]].forEach(([far, y, n]) => { // 三条路，越远备的粮越多
        const t = ramp(s, 0.2 + n * 1.3, 1.9 + n * 1.5), x0 = 78, x1 = lerp(x0, far, t);
        seg(L, y + 7, R, y + 7, PALE, 0.18, 0.8); seg(x0 + 28, y + 5, Math.max(x0 + 28, x1), y + 5, GOLD, 0.95, 2.2); for (let q = x0 + 36; q < x1; q += 9) seg(q, y + 2.6, q + 3, y + 2.6, GOLD, 0.45, 0.9);
        const cnt = [0, 1, 15][n]; fade(ramp(s, n * 1.3, 0.9 + n * 1.3), () => { g.save(); g.translate(n ? 18 : 6, 0);
          if (!n) for (let q = 0; q < 3; q++) at(36 + q * 19, y + 5, 0, () => { g.beginPath(); g.moveTo(-8, -9); g.quadraticCurveTo(-6, 0, 0, 0); g.quadraticCurveTo(6, 0, 8, -9); g.closePath(); fill('#5b4334'); ink(GOLD, 1, 1.2); g.beginPath(); g.arc(0, -9, 7, Math.PI, 0); fill('#e6dcc0'); ink(GOLD, 1, 0.9); });
          else if (n === 1) { g.beginPath(); g.moveTo(16, y - 15); g.quadraticCurveTo(20, y + 5, 26, y + 5); g.lineTo(38, y + 5); g.quadraticCurveTo(44, y + 5, 48, y - 15); g.closePath(); fill('#3a3040'); ink(GOLD, 1, 1.4); ell(32, y - 15, 16, 4); fill('#e6dcc0'); ink(GOLD, 1, 1); const b = Math.abs(Math.sin(now * 2.4)) * 10; seg(32, y - 14 - b, 32, y - 32 - b, PALE, 1, 4.4); bale(66, y + 5, 20, 16); }
          else for (let r = 0; r < 5; r++) for (let q = 0; q < 5 - r; q++) if (r * 5 + q < cnt + 10) bale(-2 + r * 9.5 + q * 19, y + 5 - r * 10, 17, 9.6); g.restore(); });
        light(x1, y - 2, 5.4, [ORANGE, BLUE, GOLD][n], 1); });
    },
    brief({ s, now }) {
      sky(0.5); ground(212, '#14233a'); seg(200, -200, 200, 212, GOLD, 0.55, 1.2);
      // 左：太阳走一趟，菌子就长出又倒下；上面月亮的一圈盈亏它看不到
      const t = cl(s / 6.4), a = Math.PI * (1 - t); for (let n = 0; n < 8; n++) { const x = 26 + n * 22; ell(x, 24, 7, 7); fill('rgba(200,210,238,0.3)'); ell(x + (n - 3.5) * 4, 24, 7, 7); if (n !== 3) { g.save(); ell(x, 24, 7.4, 7.4); g.clip(); ell(x + (n - 3.6) * 3.6, 24, 7.4, 7.4); fill('#0d1730'); g.restore(); } ring(x, 24, 7, PALE, 0.6, 0.9); }
      sun(100 + Math.cos(a) * 74, 172 - Math.sin(a) * 96, 9, 1 - ramp(t, 0.86, 1));
      const h = 62 * ramp(s, 0.2, 2.4), droop = ramp(s, 4, 6.2); for (const [mx, k] of [[96, 1], [70, 0.55], [124, 0.68]]) at(mx, 212, droop * 0.85 * (mx > 90 ? 1 : -1), () => { const H = h * k; g.beginPath(); g.moveTo(-6 * k, 0); g.lineTo(-4 * k, -H); g.lineTo(4 * k, -H); g.lineTo(6 * k, 0); g.closePath(); fill('#8a7a6c'); ink(GOLD, 1 - droop * 0.4, 1.2); g.beginPath(); g.moveTo(-26 * k, -H + 4); g.quadraticCurveTo(-20 * k, -H - 22 * k, 0, -H - 22 * k); g.quadraticCurveTo(20 * k, -H - 22 * k, 26 * k, -H + 4); g.quadraticCurveTo(0, -H + 11 * k, -26 * k, -H + 4); g.closePath(); fill(droop > 0.5 ? '#4a3a40' : '#8a4a48'); ink(GOLD, 1 - droop * 0.4, 1.4); for (let n = -3; n <= 3; n++) seg(n * 6 * k, -H + 6 * k, n * 2.6 * k, -H + 1, GOLD, 0.5, 0.7); });
      // 右：蝉只在夏天这一段里，春花和秋叶在它够不着的两头
      curve(212, 118, 300, 90, R, 100, PALE, 1, 5); for (let n = 0; n < 6; n++) at(222 + n * 9, 108 - (n % 2) * 12, n, () => { for (let m = 0; m < 5; m++) at(0, 0, (m / 5) * TAU, () => { ell(0, -4.4, 2.4, 4); fill(`rgba(${ROSE},0.45)`); ink(ROSE, 0.8, 0.8); }); }); crown(304, 82, 28, 16, 26, now);
      for (let n = 0; n < 9; n++) { const q = (now * 0.12 + RND[n]) % 1; at(352 + (n % 4) * 12 + Math.sin(q * 9) * 6, 100 + q * 106, q * 8, () => { ell(0, 0, 5, 2.6); fill('#7a4424'); ink(ORANGE, 0.9, 0.9); }); } crown(364, 86, 24, 12, 12, now, ORANGE, '#5a3420');
      const die = ramp(s, 4.2, 6.2); cicada(302, lerp(118, 201, die ** 2), 1.35, die * 2.6, 1); if (die < 0.2) for (let n = 0; n < 3; n++) { const q = (now * 0.7 + n / 3) % 1; ring(302, 122, 22 + q * 22, ORANGE, 0.8 * (1 - q), 1.2); }
    },
    chun({ s, now }) {
      sky(1); g.save(); g.translate(0, -16); ground(226, '#14233a'); const au = ramp(s, 3, 6.2);
      trunk(200, 232, 122, 24, '#33283a'); for (const [x, y] of [[96, 104], [140, 76], [262, 74], [310, 106]]) { curve(200, 142, (200 + x) / 2, y + 20, x, y, PALE, 1, 8); curve(200, 142, (200 + x) / 2, y + 20, x, y, '51,40,58', 1, 5.4); }
      const mix = (a, b) => a.split(',').map((v, i) => Math.round(lerp(+v, +b.split(',')[i], au))).join(','); crown(200, 72, 164, 58, 250, now, mix(JADE, ORANGE), `rgb(${mix('28,64,56', '94,54,34')})`, 1.25);
      if (au > 0.2) for (let n = 0; n < 16; n++) { const q = (now * 0.13 + RND[n]) % 1; at(60 + RND[n + 30] * 280 + Math.sin(q * 8) * 8, 110 + q * 116, q * 9, () => { ell(0, 0, 5, 2.6); fill('#6a3e24'); ink(ORANGE, au * (1 - q * 0.4), 0.9); }); }
      // 年岁用落叶说：树下一层压一层，数不清是多少年的；彭祖八百岁，身边只有薄薄几片
      const t = ramp(s, 0.6, 4.4); for (let n = 0; n < 230; n++) { const q = cl(t * 1.5 - (n / 230)), u = (RND[n] + RND[n + 230] - 1) * 200, d = Math.abs(u) / 200, y = 262 - (n / 230) * 34 * (1 - d) - d * 14 - RND[(n * 3) % 600] * 4; if (q > 0) at(186 + u, y, (RND[(n * 7) % 600] - 0.5) * 1.4, () => { ell(0, 0, 5 * q, 2.4 * q); fill(['#6a3e24', '#4c3826', '#3a4632'][n % 3]); ink([ORANGE, '190,140,90', JADE][n % 3], 0.8 * q, 0.8); }); } light(372, 246, 4.4, ORANGE, t); for (let n = 0; n < 6; n++) at(352 + n * 7, 260 - (n % 2) * 2.4, n * 0.7 - 1, () => { ell(0, 0, 4.4 * t, 2 * t); fill('#6a3e24'); ink(ORANGE, 0.9 * t, 0.8); }); g.restore();
    },
    quail({ s, now }) {
      sky(1); hills(206, 0.7); peng(214, 62, 0.8, 0.35, now, { beat: 1 }); breeze(74, now, 0.3, 60); flood(214, '#14233a');
      const t = cl(s / 5.6) * 2, k = t % 1, n0 = t >= 2 ? 1 : Math.floor(t), done = t >= 2, xs = [92, 196, 292], x = done ? 292 : lerp(xs[n0], xs[n0 + 1], k), y = done ? 208 : 208 - Math.sin(k * Math.PI) * 66;
      for (let m = 0; m < 2; m++) for (let n = 1; n < 18; n++) { const q = n / 18; if (m + q < t) { ell(lerp(xs[m], xs[m + 1], q), 208 - Math.sin(q * Math.PI) * 66, 1.4, 1.4); fill(`rgba(${ORANGE},0.8)`); } }
      grass(232, now, JADE, 0.6, 34, 8); bird(x, y, 1.5, now, done ? 0 : 1); grass(262, now + 2, JADE, 0.9, 38, 10);
      if (done) for (let n = 0; n < 3; n++) { const q = (now * 0.7 + n / 3) % 1; g.beginPath(); g.arc(316, 200, 8 + q * 22, -1, 0.4); ink(ORANGE, 0.9 * (1 - q), 1.4); }
    },
    praise({ s, now }) {
      night('#0b1126'); const sw = ramp(s, 3.2, 4.4); ground(236);
      // 左边全世界夸（金花雨），右边全世界骂（红刺），中间那圈里面一动不动
      for (let n = 0; n < 84; n++) { const e = n % 2 ? 1 : -1, x = 200 + e * (96 + RND[n] * 480), y = 222 + RND[n + 70] * 34; light(x, y, 3, e < 0 ? GOLD : RED, 0.9 * (e < 0 ? 1 : 0.35 + sw * 0.65)); }
      for (let n = 0; n < 26; n++) { const q = (now * 0.3 + RND[n + 9]) % 1, y0 = 214 - RND[n] * 150; if (n % 2) { const x = lerp(-40 + RND[n + 30] * 90, 138, q), y = lerp(y0, 146, q * 0.6) - Math.sin(q * Math.PI) * 18; for (let m = 0; m < 5; m++) at(x, y, (m / 5) * TAU + now, () => { ell(0, -4, 2, 3.6); fill(`rgba(${GOLD},${0.9 * Math.sin(q * Math.PI)})`); }); } else { const x = lerp(440 - RND[n + 30] * 90, 262, q), y = lerp(y0, 146, q * 0.6), al = Math.sin(q * Math.PI) * sw; path([[x + 18, y - 6], [x + 6, y + 2], [x + 10, y - 4], [x - 6, y + 4]]); ink(RED, al, 1.9); } }
      for (let n = 0; n < 4; n++) ring(200, 146, 52 + n * 3.4, n ? PALE : GOLD, 0.95 - n * 0.22, n ? 0.8 : 1.8); ell(200, 146, 51, 51); fill('#101a38'); me(200, 146, 1, 10); ring(200, 146, 24, GOLD, 0.4, 0.8);
    },
    liezi({ s, now }) {
      sky(1); moon(330, 76, 1, 0); hills(228, 0.9); for (let n = 0; n < 12; n++) curve(L, 252 + n * 5, 200, 246 + n * 6, R, 252 + n * 5, PALE, 0.12, 0.7);
      const y0 = 136 + Math.sin(now * 0.9) * 9, F = (x, n) => y0 + 12 + n * 7 + Math.sin(x * 0.02 - now * 1.6 + n * 0.25) * 13;
      for (let n = 0; n < 11; n++) { g.beginPath(); for (let x = L; x <= R; x += 8) x === L ? g.moveTo(x, F(x, n)) : g.lineTo(x, F(x, n)); ink(n % 3 ? PALE : LAMP, 0.95 - n * 0.07, 1.3); }
      const x = lerp(96, 214, ramp(s, 0, 5)), y = F(x, 0) - 9; for (let n = 1; n < 9; n++) curve(x - 6, y + n * 0.8 - 3, x - 34, y - 8 + n * 2.4 + Math.sin(now * 3 + n) * 4, x - 58 - n * 3, y - 6 + n * 3 + Math.sin(now * 2.4 + n) * 6, JADE, 0.85 - n * 0.07, 1.2); light(x, y, 9, JADE, 1);
      for (let n = 0; n < 15; n++) ring(60 + n * 20, 28, 4, GOLD, 0.6, 0.9), (n < ramp(s, 0.4, 5.4) * 15) && (ell(60 + n * 20, 28, 3, 3), fill(`rgba(${GOLD},0.95)`)); // 十五天
    },
    free({ s, now }) {
      sky(1); const t = ramp(s, 0, 2.6), C = [ORANGE, BLUE, PALE, JADE, LORD, GOLD]; // 六种气：六条颜色不同的长带子从它身边过去，一直飞出画面，不托着它（绕成椭圆会像原子）
      for (let n = 0; n < 6; n++) { const e = n - 2.5, P = (u) => { const x = lerp(L, R, u), d = (x - 200) / 100, fan = 13 + 9 * Math.min(4, Math.abs(d)); return [x, 142 + e * fan + Math.sign(e) * 22 * Math.exp(-d * d * 1.6) - d * 26 + 13 * Math.sin(d * 1.15 + n * 0.8 + now * 0.3)]; }; const pts = []; for (let u = 0; u <= t; u += 0.012) pts.push(P(u)); if (pts.length > 1) { path(pts); ink(C[n], 0.5, 1.2); } for (let h = 0; h < 4; h++) for (let m = 0; m < 16; m++) { const u = (now * 0.05 + h / 4 + n * 0.09) % 1 - m * 0.0055; if (u < 0 || u > t) continue; const [x, y] = P(u), r = 2.8 - m * 0.14; ell(x, y, r, r); fill(`rgba(${C[n]},${t * (1 - m * 0.055)})`); } }
      for (let n = 0; n < 46; n++) { const q = (now * 0.08 + RND[n]) % 1, a = n * 2.4; ell(200 + Math.cos(a) * q * 420, 142 + Math.sin(a) * q * 230, 1.4, 1.4); fill(`rgba(${GOLD},${t * 0.85 * (1 - q)})`); }
      me(200 + Math.sin(now * 0.6) * 12, 142 + Math.sin(now * 0.9) * 7, 1, 9);
    },
    torch({ s, now }) {
      sky(1); dawn(0.35); sun(62, 48, 15); moon(140, 48, 1, 0); hills(196, 0.8); ground(212, '#1c2436');
      const f = Math.sin(now * 9) * 2; path([[97, 226], [104, 226], [106, 172], [95, 172]]); g.closePath(); fill('#5a3a28'); ink(GOLD, 1, 1.2); for (let n = 0; n < 4; n++) seg(95, 175 + n * 4, 106, 173 + n * 4, GOLD, 0.8, 0.9); g.beginPath(); g.moveTo(94, 172); g.quadraticCurveTo(90, 160, 100 + f, 146); g.quadraticCurveTo(112, 160, 107, 172); g.closePath(); fill('#d88a48'); ink(GOLD, 1, 1.1); light(100, 162, 4, ORANGE, 0.6); // 日月底下的一支小火把
      cloud(300, 48, 58); cloud(364, 62, 40); for (let n = 0; n < 60; n++) { const q = (now * 0.9 + RND[n]) % 1, x = 236 + RND[n + 90] * 190; seg(x - q * 10, 74 + q * 140, x - 1.4 - q * 10, 84 + q * 140, LAMP, 0.7, 1.1); }
      for (let r = 0; r < 4; r++) for (let n = 0; n < 9; n++) { const x = 232 + n * 21 + r * 6, y = 222 + r * 14; for (const e of [-1, 0, 1]) curve(x, y, x + e * 3, y - 7, x + e * 6, y - 11, JADE, 0.95, 1.1); }
      const w = ramp(s, 1.6, 3); at(262, 196, 0.95 * w, () => jar(0, 14, 34, 1)); if (w > 0.9) for (let n = 0; n < 7; n++) { const q = (now * 1.1 + n / 7) % 1; ell(286 + q * 9, 198 + q * q * 26, 1.8, 2.6); fill(`rgba(${BLUE},1)`); } light(236, 206, 5, LORD, 1);
    },
    guest({ s, now }) {
      sky(1); hills(198, 0.8); ground(214); const t = ramp(s, 0, 5), x = lerp(176, 258, t), y = 186 - Math.abs(Math.sin(t * 9)) * 5;
      g.beginPath(); g.rect(306, 116, 78, 100); fill('#22304f'); ink(PALE, 1, 1.4); g.beginPath(); g.moveTo(290, 120); g.quadraticCurveTo(318, 112, 324, 88); g.lineTo(366, 88); g.quadraticCurveTo(372, 112, 400, 120); g.closePath(); fill('#3a3040'); ink(GOLD, 1, 1.6); for (let n = 0; n < 8; n++) seg(328 + n * 5, 90, 308 + n * 10.6, 117, GOLD, 0.45, 0.9); g.beginPath(); g.rect(322, 140, 46, 76); fill(`rgba(${GOLD},0.5)`); ink(GOLD, 1, 1.4); path([[322, 140], [308, 148], [308, 222], [322, 216]]); g.closePath(); fill('#5a3a28'); ink(GOLD, 1, 1.2); light(345, 180, 7, JADE, 1); // 前面实的是主人，后面空的那圈是客人（名声）：主人走一步它跟一步
      for (let n = 0; n < 12; n++) { const u = x - 20 - n * 13; ell(u, 222 + (n % 2) * 6, 4, 1.8); fill(`rgba(${GOLD},${0.7 - n * 0.05})`); }
      for (let n = 0; n < 14; n++) { const a = (n / 14) * TAU + now * 0.1; seg(x + Math.cos(a) * 27, y + Math.sin(a) * 27, x + Math.cos(a) * 35, y + Math.sin(a) * 35, GOLD, 0.7, 1.1); } ell(x, y, 22, 22); fill('#5a4524'); ink(GOLD, 1, 2); me(x, y, 1, 12);
      const gx = x - 92 + Math.sin(now * 1.2) * 3; for (let n = 0; n < 20; n++) { const a = (n / 20) * TAU + now * 0.2; ell(gx, y, 22, 22, 0, a, a + 0.18); ink(PALE, 0.95, 1.7); } light(gx, y, 5, PALE, 0.35); for (let n = 0; n < 5; n++) seg(gx + 28 + n * 7, y, gx + 31 + n * 7, y, PALE, 0.7, 1.2);
      
    },
    branch({ s, now }) {
      sky(0.7); for (let r = 0; r < 2; r++) { for (let n = 0; n < 15; n++) { const x = L + n * 88 + r * 40 + RND[n] * 30; fade(r ? 0.8 : 0.4, () => { trunk(x, 196, 230, r ? 9 : 6, r ? '#1c2444' : '#141c38'); crown(x, -4 + RND[n + 4] * 30, 48, 32, r ? 24 : 14, now); }); } } flood(194, '#14233a');
      curve(L, 58, 60, 66, 214, 104, PALE, 1, 7); curve(L, 58, 60, 66, 214, 104, '51,40,58', 1, 4.6); crown(208, 100, 24, 12, 14, now); crown(66, 62, 26, 9, 10, now);
      const t = ramp(s, 0.2, 2); fade(t, () => { g.beginPath(); g.moveTo(110, 66); g.quadraticCurveTo(114, 92, 138, 92); g.quadraticCurveTo(160, 92, 164, 74); g.closePath(); fill('#5a4028'); ink(GOLD, 1, 1.5); for (let n = 0; n < 9; n++) curve(112 + n * 2, 70 + n * 2, 138, 84 + (n % 3) * 5, 162 - n, 76 + n, GOLD, 0.6, 0.9); bird(138, 62 + Math.sin(now * 2) * 0.8, 1.05, now, 0, GOLD); });
      g.beginPath(); g.moveTo(L, 214); g.quadraticCurveTo(160, 206, 232, 224); g.quadraticCurveTo(280, 238, R, 232); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#1c3a5c'); ink(LAMP, 0.95, 1.4); for (let n = 1; n < 8; n++) { g.beginPath(); for (let x = L; x <= R; x += 12) { const y = 226 + n * 9 + (x > 200 ? 8 : 0) * cl((x - 200) / 60) + Math.sin(x * 0.05 + now * 1.2 + n) * 2; x === L ? g.moveTo(x, y) : g.lineTo(x, y); } ink(LAMP, 0.4 - n * 0.03, 0.9); }
      const d = ramp(s, 2.4, 3.8), nod = Math.sin(now * 3) * 1.2; at(lerp(372, 286, d), 220, 0, () => { curve(30, -4, 46, -2, 52, -12, GOLD, 1, 2); g.beginPath(); g.moveTo(-34, 8 + nod); g.quadraticCurveTo(-26, -12, -4, -20); g.quadraticCurveTo(26, -24, 32, 0); g.quadraticCurveTo(20, 9, -6, 8); g.quadraticCurveTo(-22, 12, -34, 8 + nod); g.closePath(); fill('#4a3a38'); ink(GOLD, 1, 1.5); ell(-15, -10, 4, 5); fill('#5a4640'); ink(GOLD, 1, 1.1); for (let n = 0; n < 8; n++) seg(-6 + n * 4.4, -15 + Math.abs(n - 3), -2 + n * 4.4, -9 + Math.abs(n - 3), GOLD, 0.5, 0.8); for (const lx of [-8, 20]) seg(lx, 7, lx - 3, 13, GOLD, 1, 2); light(8, -4, 3.6, GOLD, 0.9); }); if (d > 0.95) for (let n = 0; n < 3; n++) { const q = (now * 0.6 + n / 3) % 1; ell(250, 232, 5 + q * 26, 2 + q * 6); ink(LAMP, 1 - q, 1.1); }
    },
    gushe({ s, now }) {
      sky(1); const M = [[-20, 236], [62, 176], [92, 188], [142, 112], [164, 124], [204, 52], [238, 102], [252, 96], [300, 164], [326, 154], [420, 236]]; path(M); g.closePath(); fill('#223462'); ink(SNOW, 1, 1.6);
      for (let n = 1; n < M.length - 1; n++) { const [x, y] = M[n]; for (let m = 0; m < 6; m++) seg(x + m * 3.4, y + 5 + m * 6, x + m * 3.4 + 9, y + 26 + m * 10, PALE, 0.35, 0.8); } path([[204, 52], [178, 98], [190, 92], [200, 106], [212, 90], [224, 100], [234, 97]]); g.closePath(); fill('#dbe4f8'); ink(SNOW, 1, 1); path([[142, 112], [124, 138], [138, 134], [148, 142], [160, 122]]); g.closePath(); fill('#dbe4f8');
      // 四海之外飞的龙：身子一节节，只画角和须
      const D = (q) => [200 + Math.cos(now * 0.42 - q * 0.1) * 142, 92 + Math.sin(now * 0.84 - q * 0.2) * 34]; for (let n = 26; n >= 0; n--) { const [x, y] = D(n), [u, v] = D(n + 1), a = Math.atan2(y - v, x - u), r = 8.4 * Math.sin(Math.min(1, (28 - n) / 16) * 1.57); at(x, y, a, () => { ell(0, 0, 8.6, r); fill('#28508a'); ink(LAMP, 0.95, 1); path([[-2, -r], [-6, -r - 5], [3, -r]]); ink(GOLD, 1, 1.1); g.beginPath(); g.arc(-1, 0, r * 0.6, -1.2, 1.2); ink(LAMP, 0.5, 0.7); if (n === 7 || n === 16) for (const e of [-3, 3]) path([[e, r], [e - 5, r + 7], [e + 2, r + 10]]), ink(GOLD, 1, 1.4); if (!n) { g.beginPath(); g.moveTo(0, -8); g.quadraticCurveTo(14, -9, 23, -2); g.lineTo(21, 3); g.quadraticCurveTo(10, 9, 0, 8); g.closePath(); fill('#3464a4'); ink(LAMP, 1, 1.3); for (const e of [-6, -3]) path([[4, e], [-8, e - 9], [-17, e - 8]]), ink(GOLD, 1, 1.5); for (const e of [-1, 1]) curve(20, e * 3, 28, e * 14, 14, e * 17 + Math.sin(now * 3) * 3, GOLD, 0.95, 1.1); } }); }
      for (const [x, y, w] of [[86, 190, 44], [310, 186, 46], [200, 202, 52], [-60, 196, 60], [470, 194, 60], [-220, 200, 70], [620, 200, 70]]) cloud(x + Math.sin(now * 0.3 + x) * 6, y, w);
      for (let n = 0; n < 5; n++) ring(204, 44, 13 + n * 9 + Math.sin(now * 1.4) * 1.5, SNOW, 0.65 - n * 0.12, 1); light(204, 44, 8.6, SNOW, 1);
      flood(232, '#2a2a30'); const r = ramp(s, 2.6, 6.4); for (let q = 0; q < 3; q++) for (let x = L; x < R; x += 9) { const b = 238 + q * 14 + (x % 2), h = 7 + 17 * r, w = Math.sin(now * 1.2 + x * 0.04) * 3; curve(x, b + 6, x + w * 0.3, b - h * 0.5, x + w, b - h + 6, r > 0.5 ? GOLD : JADE, 0.9, 1.1); if (r > 0.4) for (let m = 0; m < 3; m++) { ell(x + w + (m - 1) * 1.4, b - h + 5 + m * 3, 1.7, 2.3); fill(`rgba(${GOLD},${r})`); } } // 庄稼熟了
    },
    deaf({ s, now }) {
      night('#0c1226'); g.beginPath(); g.rect(20, 48, 96, 146); fill('#241c38'); ink(ROSE, 1, 1.5); for (let n = 0; n < 17; n++) seg(22 + n * 5.8, 194, 22 + n * 5.8 + Math.sin(now * 1.3 + n) * 1.5, 205, ROSE, 0.9, 1.1); // 左边花纹，右边钟，中间那点光把自己关在两扇木门后面，两样都进不来
      for (let r = 0; r < 7; r++) for (let n = 0; n < 5; n++) { const x = 34 + n * 19, y = 62 + r * 20 - 1; const c = [ROSE, GOLD, BLUE, JADE, ORANGE][(n + r * 2) % 5]; if ((n + r) % 2) for (let m = 0; m < 6; m++) at(x, y, (m / 6) * TAU, () => { ell(0, -4.8, 2.3, 4.4); fill(`rgba(${c},0.75)`); }); else { g.beginPath(); for (let q = 0; q < 9; q += 0.3) g.lineTo(x + Math.cos(q) * (8.5 - q * 0.9), y + Math.sin(q) * (8.5 - q * 0.9)); ink(c, 1, 1.5); } } seg(18, 48, 118, 48, GOLD, 1, 3);
      seg(284, 48, 384, 48, GOLD, 1, 3); seg(334, 48, 334, 66, GOLD, 1, 1.6); at(334, 66, Math.sin(now * 2) * 0.05, () => { g.beginPath(); g.moveTo(-18, 0); g.lineTo(18, 0); g.lineTo(29, 92); g.quadraticCurveTo(0, 80, -29, 92); g.closePath(); fill('#4a4a38'); ink(GOLD, 1, 1.8); for (const y of [16, 32, 48, 66]) seg(-19 - y * 0.12, y, 19 + y * 0.12, y, GOLD, 0.7, 1); for (let r = 0; r < 2; r++) for (let n = -1; n <= 1; n++) { ell(n * 11, 24 + r * 16, 2.6, 2.6); ink(GOLD, 1, 1.1); } });
      const t = ramp(s, 1.2, 4); for (let n = 0; n < 6; n++) { const q = (now * 0.3 + n / 6) % 1; g.beginPath(); g.arc(334, 120, 34 + q * 56, Math.PI - 0.55, Math.PI + 0.55); ink(GOLD, 0.95 * (1 - q), 1.4); } for (let n = 0; n < 16; n++) { const q = (now * 0.3 + n / 16) % 1; ell(lerp(122, 152, q), 86 + (n * 37) % 90, 2, 2); fill(`rgba(${[ROSE, GOLD, BLUE, JADE][n % 4]},${1 - q})`); }
      light(202, 130, 7, ORANGE, lerp(1, 0.6, t)); { const w = 38 * t; for (const e of [-1, 1]) { const x = e < 0 ? 162 : 242 - w; g.beginPath(); g.rect(x, 70, w, 124); fill('#3a2c30'); ink(PALE, 0.9 * t, 1.2); for (let n = 1; n < 4; n++) seg(x + w * n / 4, 72, x + w * n / 4, 192, PALE, 0.3 * t, 0.8); for (const y of [92, 170]) seg(x + 1, y, x + w - 1, y, GOLD, 0.6 * t, 2.6); } g.beginPath(); g.rect(200, 72, 4, 120); fill(`rgba(${ORANGE},${0.5 * t})`); const b = ramp(s, 3.6, 4.6); g.beginPath(); g.rect(202 - 32 * b, 126, 64 * b, 8); fill('#5a4030'); ink(GOLD, b, 1.3); for (const x of [158, 246]) seg(x, 64, x, 198, PALE, 0.9, 5); seg(150, 64, 254, 64, PALE, 0.95, 6); } ground(236); light(202, 226, 8, BLUE, 1); for (let n = 0; n < 3; n++) { const q = (now * 0.5 + n / 3) % 1; ring(202, 226, 10 + q * 24, BLUE, 0.7 * (1 - q), 1.1); }
    },
    harm({ s, now }) {
      night('#141022'); const t = ramp(s, 0.2, 4); // 左边大水涨到天上，右边大旱石头烧化，中间那点白光一动不动
      g.fillStyle = '#3a1a1c'; g.fillRect(200, -400, 900, 1100); path([[200, 232], [226, 178], [250, 190], [288, 128], [318, 168], [350, 138], [400, 196], [470, 150], [560, 206], [R, 170], [R, 700], [200, 700]]); g.closePath(); fill('#5a2a20'); ink(ORANGE, 1, 1.6); sun(330, 52, 17); for (let n = 0; n < 26; n++) { const x = 214 + n * 24, y = 214 + RND[n] * 40; path([[x, y], [x + 9, y + 8], [x + 5, y + 17], [x + 15, y + 27]]); ink(ORANGE, 0.9 * t, 1.4); } for (let n = 0; n < 34; n++) { const q = (now * 0.4 + RND[n]) % 1, x = 220 + RND[n + 50] * 560; curve(x, 224 - q * 90, x + 6, 212 - q * 90, x + Math.sin(now * 3 + n) * 5, 200 - q * 90, n % 2 ? ORANGE : GOLD, Math.sin(q * Math.PI) * t, 2); }
      at(304, 196, 0.16 * t, () => { for (const [a, b] of [[-20, -29], [0, 0], [20, 29]]) { path([[a - 4, 10], [b - 3, 38], [b + 3, 38], [a + 4, 10]]); g.closePath(); fill('#8a5a24'); ink(GOLD, 1, 1.4); } g.beginPath(); g.moveTo(-34, -20); g.bezierCurveTo(-38, 28, 38, 28, 34, -20); g.closePath(); fill('#8a5a24'); ink(GOLD, 1, 1.8); for (const e of [-1, 1]) { g.beginPath(); g.arc(e * 25, -25, 7, Math.PI, 0); ink(GOLD, 1, 2.8); } ell(0, -20, 34, 6); fill('#e8a848'); ink(GOLD, 1, 1.6); curve(-34, -8, 0, 0, 34, -8, GOLD, 0.8, 1.1); });
      for (const [x, y, h] of [[276, 178, 52], [292, 184, 34], [322, 188, 44], [334, 186, 24]]) { seg(x, y, x, y + h * t, '255,214,130', t, 3.6); ell(x, y + h * t, 3, 4.6 * t); fill('#ffd682'); } ell(302, 237, 50 * t, 6 * t); fill('#e8a848'); ink(GOLD, t, 1.3); // 铜鼎烧化，铜水从口沿淌下来积成一摊
      const top = lerp(210, -20, t); g.save(); g.beginPath(); g.rect(L, -400, 200 - L, 1100); g.clip(); for (let n = 0; n < 15; n++) { const pts = []; for (let x = L; x <= 200; x += 8) pts.push([x, top + n * 21 + Math.sin(x * 0.032 + now * 1.5 + n) * 7]); path([...pts, [200, 700], [L, 700]]); g.closePath(); fill(`rgb(${20 + n},${46 + n * 2},${92 + n * 3})`); path(pts); ink(LAMP, 0.75, 1.3); path(pts.map(([x, y]) => [x, y + 6])); ink(PALE, 0.3, 0.8); } g.restore();
      ell(200, 142, 56, 56); fill('#101a38'); for (let n = 0; n < 5; n++) ring(200, 142, 56 - n * 7, SNOW, 0.95 - n * 0.17, n ? 0.9 : 2); light(200, 142, 11, SNOW, 1);
    },
    hats({ s, now }) {
      sky(1); hills(186, 0.8); ground(206, '#14233a'); const t = ramp(s, 0, 2.6), x = lerp(20, 98, t);
      at(x, 214, 0, () => { g.beginPath(); g.rect(-52, -36, 104, 9); fill('#5a3a28'); ink(GOLD, 1, 1.5); K.spokes(0, -12, 21, t * 5); path([[52, -32], [84, -40]]); ink(GOLD, 1, 2.6); for (let r = 0; r < 3; r++) for (let n = 0; n < 3 - r; n++) cap(-32 + r * 16 + n * 32, -39 - r * 27, 0.98); light(98, -14, 7, ORANGE, 1); });
      // 越国人：光点外面两圈波浪花纹（刺在身上的），顶上一排短头发；不要画成对称的两团，会像脸；帽子递过去，没有人要
      for (let n = 0; n < 6; n++) { const u = 244 + (n % 3) * 50 + (n > 2 ? 24 : 0) + 7 * ramp(s, 3.8, 5.6), v = n > 2 ? 230 : 186; for (let m = -4; m <= 4; m++) seg(u + m * 2.6, v - 12 + Math.abs(m) * 0.8, u + m * 3.2, v - 19 + Math.abs(m) * 1.4, SNOW, 1, 1.5); light(u, v, 6, JADE, 1); for (let r = 0; r < 2; r++) { g.beginPath(); for (let q = 0; q <= 72; q++) { const w = (q / 72) * TAU, d = 10.5 + r * 4 + Math.sin(w * 9 + r * 3.1) * 1.3; q ? g.lineTo(u + Math.cos(w) * d, v + Math.sin(w) * d) : g.moveTo(u + d, v); } g.closePath(); ink(r ? JADE : SNOW, 0.95, 1.2); } }
      const b = cl((s - 2.8) / 2.4), hx = lerp(196, 262, Math.sin(b * Math.PI)); if (b > 0 && b < 1) cap(hx, 146 - Math.sin(b * Math.PI) * 14, 1); if (b >= 1) cap(212, 240, 1);
    },
    forget({ s, now }) {
      sky(1); const t = ramp(s, 2, 6); // 左边是他的天下（城、田、路），慢慢淡掉；右边山上四点光
      path([[190, 232], [252, 150], [272, 160], [312, 92], [338, 134], [356, 126], [450, 232]]); g.closePath(); fill('#223462'); ink(SNOW, 1, 1.5); for (const [x, y] of [[252, 150], [312, 92], [356, 126]]) for (let m = 0; m < 6; m++) seg(x + m * 3, y + 7 + m * 6, x + m * 3 + 9, y + 26 + m * 9, PALE, 0.35, 0.8);
      [[284, 134], [306, 78], [332, 118], [362, 114]].forEach(([x, y], n) => { light(x, y, 5.6, SNOW, 1); ring(x, y, 12 + Math.sin(now * 1.3 + n) * 2, SNOW, 0.6, 1); });
      ground(228, '#101a35');
      const city = (al, dash) => fade(al, () => { for (const [x, w, h] of [[62, 92, 34], [62, 66, 60], [62, 40, 86]]) { g.beginPath(); g.rect(x - w / 2, 226 - h, w, dash ? 26 : 26); if (!dash) fill('#2a2450'); ink(LORD, 1, 1.4); g.beginPath(); g.moveTo(x - w / 2 - 13, 228 - h); g.quadraticCurveTo(x - w / 4, 223 - h, x - w / 4, 213 - h); g.lineTo(x + w / 4, 213 - h); g.quadraticCurveTo(x + w / 4, 223 - h, x + w / 2 + 13, 228 - h); g.closePath(); if (!dash) fill('#4a3560'); ink(GOLD, 1, 1.3); for (let n = -w / 2 + 8; n < w / 2; n += 11) seg(x + n, 230 - h, x + n, 250 - h, LORD, 0.8, 1.1); } for (const e of [-1, 1]) for (let n = 0; n < 5; n++) { g.beginPath(); g.rect(62 + e * (72 + n * 24) - 9, 208 - (n % 2) * 4, 18, 16); if (!dash) fill('#22304f'); ink(PALE, 1, 1); const hx = 62 + e * (72 + n * 24), hy = 208 - (n % 2) * 4; path([[hx - 13, hy], [hx, hy - 10], [hx + 13, hy]]); g.closePath(); if (!dash) fill('#3a3040'); ink(GOLD, 1, 1.1); } });
      if (t < 0.98) city(1 - t); city(0.2 * t, 1);
      const x = lerp(262, 150, ramp(s, 0, 2.4)); light(x, 216, 8, LORD, 1); for (let n = 0; n < 24; n++) { const q = (now * 0.12 + RND[n]) % 1; ell(16 + RND[n + 20] * 100, 220 - q * 130, 1.5, 1.5); fill(`rgba(${LORD},${t * Math.sin(q * Math.PI)})`); }
    },
    gourd({ s, now }) {
      sky(1); g.save(); g.translate(0, -14); hills(214, 0.6); ground(236, '#14233a'); const t = ramp(s, 0, 2.6), b = ramp(s, 4.4, 5.6), h = lerp(30, 176, t);
      light(56, 226, 7.5, BLUE, 1);
      if (b < 0.02) { at(206, 238, 0, () => { gourd(h); if (s > 2.8) { const q = ramp(s, 2.8, 4.2); g.save(); gourdPath(h); g.clip(); g.fillStyle = 'rgba(70,112,168,0.8)'; g.fillRect(-90, -h * 0.84 * q, 180, 200); for (let n = 0; n < 6; n++) curve(-90, -h * 0.84 * q + n * 16, 0, -h * 0.84 * q + 7 + n * 16, 90, -h * 0.84 * q + n * 16, LAMP, 0.6, 1); g.restore(); const c = ramp(s, 3.5, 4.3); path([[-20, -78], [-8, -60], [-22, -44], [-4, -26 * c - 10]].slice(0, 2 + Math.round(c * 2))); ink(SNOW, c, 2); } }); const vy = 236 - h * 1.07, V = (x) => vy + Math.sin((x - 206) * 0.035) * 9; g.beginPath(); for (let x = L; x <= R; x += 8) x === L ? g.moveTo(x, V(x)) : g.lineTo(x, V(x)); ink(JADE, 0.95, 1.8); for (let n = 0; n < 26; n++) at(L + n * 48 + 14, V(L + n * 48 + 14), n % 2 ? 0.5 : -1.9, () => { g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(16, -14, 24, 4, 8, 13); g.quadraticCurveTo(-2, 10, 0, 0); fill('#1c4038'); ink(JADE, 0.95, 1.1); }); }
      else { // 碎成一片片，原来的样子只剩虚线
        g.save(); g.translate(206, 238); g.setLineDash([4, 5]); gourdPath(176); ink(GOLD, 0.6 * b, 1.2); g.setLineDash([]); g.restore();
        for (let n = 0; n < 11; n++) { const x0 = 206 + (RND[n] - 0.5) * 90, y0 = 110 + RND[n + 11] * 110, x1 = 88 + n * 23.5, y1 = 232 + (n % 3) * 9, w = 13 + RND[n + 22] * 12; at(lerp(x0, x1, b), lerp(y0, y1, b * b) - Math.sin(b * Math.PI) * 26, RND[n + 33] * 1.2 - 0.6 + b * (n % 2 ? 0.5 : -0.5), () => { g.beginPath(); g.moveTo(-w, -3); g.lineTo(-w * 0.4, -w * 0.5); g.lineTo(w * 0.2, -w * 0.36); g.lineTo(w, -w * 0.6); g.quadraticCurveTo(w * 0.7, w * 0.5, 0, w * 0.55); g.quadraticCurveTo(-w * 0.7, w * 0.4, -w, -3); g.closePath(); fill('#5a4a2c'); ink(GOLD, 1, 1.4); curve(-w * 0.7, 1, 0, w * 0.3, w * 0.7, -2, GOLD, 0.55, 0.8); }); } }
      g.restore();
    },
    wash({ s, now }) {
      sky(1); g.save(); g.translate(0, -18); hills(120, 0.9); flood(132, '#1a3354'); for (let n = 0; n < 15; n++) { g.beginPath(); for (let x = L; x <= R; x += 12) { const y = 134 + n * 9 + Math.sin(x * 0.03 + now * 1.4 + n * 0.8) * 3; x === L ? g.moveTo(x, y) : g.lineTo(x, y); } ink(LAMP, n ? 0.3 : 0.9, 1); }
      for (let n = 0; n < 5; n++) { const x = 56 + n * 38, y = 150 + (n % 2) * 26; for (let m = 0; m < 7; m++) { g.beginPath(); for (let q = 0; q <= 10; q++) { const u = x + q * 7, v = y + m * 2.4 + Math.sin(q * 0.6 - now * 2.4 + m * 0.4 + n) * 5 * (q / 10); q ? g.lineTo(u, v) : g.moveTo(u, v); } ink(SNOW, 0.85, 1.1); } light(x - 5, y + 7, 5.6, GOLD, 1); } // 一家人在水里漂丝絮
      g.beginPath(); g.moveTo(L, 222); g.quadraticCurveTo(100, 212, 220, 222); g.bezierCurveTo(330, 230, 300, 176, 372, 162); g.quadraticCurveTo(470, 146, R, 146); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#14233a'); ink(PALE, 0.9, 1.3);
      seg(270, 168, 270, 232, GOLD, 1, 2.4); seg(348, 158, 348, 232, GOLD, 1, 2.4); seg(262, 172, 356, 160, GOLD, 1, 2.6); for (let n = 0; n < 6; n++) for (let m = 0; m < 5; m++) curve(276 + n * 12.5 + m * 2, 171 - n * 1.6, 274 + n * 12.5 + m * 2 + Math.sin(now * 1.4 + n) * 3, 186, 276 + n * 12.5 + m * 2 + Math.sin(now * 1.4 + n) * 5, 204 - n * 1.6 + (m % 2) * 4, SNOW, 0.95, 1.1); // 漂好的丝絮晾在竿上
      const t = ramp(s, 1.4, 3.4); jar(lerp(196, 316, t), 258 - Math.sin(t * Math.PI) * 20, 40, 1); light(364, 234, 7, ORANGE, 1); for (let n = 0; n < 3; n++) { ell(56 + n * 14, 252, 6, 3.2); fill('#8a6a30'); ink(GOLD, 1, 1.1); } // 原来几金，换来一大堆
      for (let r = 0; r < 6; r++) for (let n = 0; n < 7 - r; n++) if ((r * 7 + n) / 28 < ramp(s, 2.8, 5.6)) { ell(106 + n * 14 + r * 7, 254 - r * 6.4, 6.4, 3.4); fill('#a8843c'); ink(GOLD, 1, 1.1); }
      g.restore();
    },
    war({ s, now }) {
      sky(1); moon(200, 34, 1, 0); const t = ramp(s, 1.4, 5.6); water(0, 2, 0.16, 150);
      const boat = (x, y, k, c, tilt, wu) => at(x, y + Math.sin(now * 1.5 + x) * 2, tilt, () => { g.scale(k, k); g.beginPath(); g.moveTo(-44, -12); g.quadraticCurveTo(-30, 12, 0, 12); g.quadraticCurveTo(30, 12, 44, -12); g.quadraticCurveTo(0, -3, -44, -12); g.closePath(); fill(wu ? '#22345c' : '#4a2428'); ink(c, 1, 1.6); curve(-34, 0, 0, 8, 34, 0, c, 0.55, 0.9); for (let n = 0; n < 3; n++) { const lx = -21 + n * 21; light(lx, -14, 4.4, c, 1); const a = Math.sin(now * 3 + n) * 0.3; seg(lx + 4, -5, lx + (wu ? 1 : -1) * 15 + a * 12, 24, PALE, 0.95, 1.6); } seg(0, -6, 0, -48, PALE, 1, 1.8); const f = Math.sin(now * 4) * 3; g.beginPath(); g.moveTo(0, -48); g.quadraticCurveTo(wu ? 14 : -14, -52 + f, wu ? 28 : -28, -45 - f); g.lineTo(0, -31); g.closePath(); fill(wu ? '#2c4a86' : '#7a3030'); ink(c, 1, 1.2); });
      boat(lerp(64, 128, t), 166, 0.78, GOLD, 0, 1); boat(lerp(276, 318, t), 164, 0.78, RED, 0.16 * t); water(3, 4, 0.16, 146); boat(lerp(44, 104, t), 214, 1.12, GOLD, 0, 1); boat(lerp(288, 330, t), 212, 1.12, RED, 0.34 * t); water(6, 8, 0.12, 160);
      for (let n = 0; n < 9; n++) { const x = 18 + n * 47, y = 236 + (n % 3) * 9 + Math.sin(now + n) * 1.6; path([[x - 13, y], [x - 6, y - 7], [x + 7, y - 6], [x + 14, y + 1], [x + 3, y + 5]]); g.closePath(); fill('#c8d6f0'); ink(SNOW, 1, 1); } for (let n = 0; n < 70; n++) { const q = (now * 0.1 + RND[n]) % 1; ell(L + RND[n + 80] * (R - L) + Math.sin(q * 9 + n) * 8, -20 + q * 280, 1.4, 1.4); fill(`rgba(${SNOW},0.8)`); } // 冬天：浮冰和雪
    },
    float({ s, now }) {
      sky(1); moon(94, 42, 1, 150); hills(140, 0.8); water(0, 2, 0.05, 150); const x = lerp(140, 206, ramp(s, 0, 5.4)), y = 184 + Math.sin(now * 1.1) * 3;
      at(x, y, Math.sin(now * 0.8) * 0.05, () => { at(-88, -12, Math.PI / 2 - 0.06, () => gourd(176)); curve(6, -36, 16, -12, 8, 12, SNOW, 0.95, 2.4); curve(12, -36, 22, -12, 14, 12, SNOW, 0.95, 2.4); me(12, -48, 1, 10); ring(12, -48, 18 + Math.sin(now * 1.6) * 2, GOLD, 0.5, 1); });
      water(4, 9, 0.05, 154); for (let n = 0; n < 6; n++) { const q = (now * 0.18 + n / 6) % 1; ell(x - 6, 206, 60 + q * 110, 5 + q * 16, 0, 0.1, Math.PI - 0.1); ink(LAMP, 0.8 * (1 - q), 1.1); }
      for (let n = 0; n < 26; n++) { const e = n % 2, u = e ? 352 + RND[n] * 420 : 34 - RND[n] * 420, h = 46 + RND[n + 30] * 34, w = Math.sin(now * 0.9 + n) * 4; curve(u, 292, u + w * 0.3, 260 - h * 0.4, u + w, 262 - h, JADE, 0.95, 1.6); at(u + w, 258 - h, w * 0.03, () => { ell(0, 0, 2.6, 8); fill('#5a4030'); ink(GOLD, 0.9, 0.9); }); }
    },
    chu({ s, now }) {
      sky(1); hills(208, 0.7); ground(230, '#1c2436');
      const T = [[168, 236], [176, 206], [160, 186], [180, 164], [168, 142], [186, 118], [214, 118], [226, 140], [214, 160], [232, 184], [220, 206], [238, 236]]; g.beginPath(); g.moveTo(...T[0]); for (let n = 1; n < T.length; n++) { const [a, b] = T[n - 1], [c, d] = T[n]; g.quadraticCurveTo(a + (n < 6 ? -5 : 5), (b + d) / 2, c, d); } g.closePath(); fill('#33283a'); ink(PALE, 1, 1.7);
      for (const [x, y, r] of [[184, 196, 9], [208, 172, 11], [190, 146, 8], [214, 212, 8]]) for (let n = 0; n < 3; n++) { ell(x, y, r - n * 2.8, (r - n * 2.8) * 0.75, 0.3); ink(PALE, 0.75, 1); }
      for (const [x, y, e] of [[96, 78, -1], [128, 42, -1], [206, 34, 1], [280, 48, 1], [312, 88, 1]]) { const bx = 200 + e * 8; for (const [c, w] of [[PALE, 5.4], ['51,40,58', 3]]) { g.beginPath(); g.moveTo(bx, 124); g.bezierCurveTo(bx + e * 44, 128, x - e * 42, y + 44, x - e * 12, y + 22); g.bezierCurveTo(x + e * 18, y + 6, x - e * 16, y - 8, x, y); ink(c, 1, w); } crown(x, y - 4, 38, 22, 26, now); }
      // 墨线一拉，贴不上；圆规和角尺也对不上
      const t = ramp(s, 0.8, 2.6), u = 170; seg(u, 246, u, lerp(246, 104, t), SNOW, 1, 2); at(u, 248, 0, () => { g.beginPath(); g.roundRect(-11, -8, 22, 14, 3); fill('#5a3a28'); ink(GOLD, 1, 1.4); ell(5, -1, 4, 4); ink(GOLD, 1, 1.1); });
      const c = ramp(s, 2.6, 4.4); fade(c, () => { at(272, 168, Math.sin(now * 0.7) * 0.05, () => { path([[-14, 34], [0, -14], [14, 34]]); ink(GOLD, 1, 2.6); ell(0, -16, 4, 4); fill('#5a3a28'); ink(GOLD, 1, 1.3); g.beginPath(); g.arc(-14, 34, 28, -0.9, 0.35); ink(SNOW, 0.7, 1); }); path([[318, 206], [318, 154], [327, 154], [327, 197], [362, 197], [362, 206]]); g.closePath(); fill('#5a3a28'); ink(GOLD, 1, 1.6); for (let n = 0; n < 5; n++) seg(318, 162 + n * 8, 322, 162 + n * 8, GOLD, 0.8, 0.9); });
      for (let n = 0; n < 4; n++) { const m = (now * 0.07 + n / 4) % 1; light(L + m * (R - L), 256 + (n % 2) * 6, 5.4, [ORANGE, PALE, JADE, LORD][n], 1); } // 木匠从旁边走过，不停下
    },
    trap({ s, now }) {
      sky(1); hills(196, 0.8); ground(222, '#14233a'); const jump = cl(s / 3.6), hit = ramp(s, 3.6, 4.2), J = (m) => { const xs = [26, 74, 116, 154], ys = [214, 184, 210, 212], q = Math.min(2.999, m * 3), i = Math.floor(q), k = q - i; return [lerp(xs[i], xs[i + 1], k), lerp(ys[i], ys[i + 1], k) - Math.sin(k * Math.PI) * 28]; };
      g.beginPath(); g.moveTo(54, 222); g.quadraticCurveTo(60, 194, 78, 194); g.quadraticCurveTo(94, 196, 96, 222); g.closePath(); fill('#22304f'); ink(PALE, 1, 1.4); for (let n = 1; n < 20; n++) { const m = n / 20; if (m < jump) { const [x, y] = J(m); ell(x, y, 1.4, 1.4); fill(`rgba(${ORANGE},0.75)`); } }
      const [x, y] = J(jump), pr = jump < 1 ? Math.cos(jump * 3 * TAU / 2) * -0.4 : 0; at(x, y, pr, () => { curve(-20, 0, -38, -2, -46, -14, ORANGE, 1, 4.6); g.beginPath(); g.moveTo(30, -7); g.quadraticCurveTo(20, -16, 10, -9); g.quadraticCurveTo(-8, -15, -22, -4); g.quadraticCurveTo(-24, 5, -14, 5); g.lineTo(14, 4); g.quadraticCurveTo(22, 0, 30, -7); g.closePath(); fill('#5a3c34'); ink(ORANGE, 1, 1.5); path([[14, -11], [15, -17], [19, -13]]); ink(ORANGE, 1, 1.4); for (const [a, b] of [[-16, -19], [-11, -12], [9, 12], [14, 19]]) seg(a, 3, b, 11, ORANGE, 1, 2.4); light(0, -3, 3.4, ORANGE, 1); });
      const ny = lerp(70, 168, hit); g.save(); const N = (u, v) => [154 + (u - 0.5) * lerp(70, 116, v), ny + v * lerp(24, 56, hit) + Math.sin(u * Math.PI) * -12 * (1 - v)]; for (let n = 0; n <= 9; n++) { path(Array.from({ length: 7 }, (_, m) => N(n / 9, m / 6))); ink(GOLD, 0.95, 1.1); } for (let m = 0; m <= 6; m++) { path(Array.from({ length: 10 }, (_, n) => N(n / 9, m / 6))); ink(GOLD, 0.95, 1.1); } g.restore(); seg(154, -100, 154, ny - 12, GOLD, 0.8, 1.2);
      // 牦牛：像挂在天边的云，脚边一只小老鼠它抓不着
      at(312, 150, 0, () => { for (const lx of [-46, -30, 26, 42]) { g.beginPath(); g.rect(lx - 6, 30, 12, 42); fill('#2a2838'); ink(PALE, 1, 1.3); } g.beginPath(); g.moveTo(-62, 8); g.bezierCurveTo(-78, -36, -44, -58, -26, -48); g.bezierCurveTo(-10, -70, 30, -58, 40, -42); g.bezierCurveTo(74, -38, 76, 10, 64, 44); for (let n = 0; n < 9; n++) g.quadraticCurveTo(57 - n * 14, 60, 50 - n * 14, 46); g.closePath(); fill('#2f3350'); ink(PALE, 1, 1.8); for (let n = 0; n < 24; n++) { const hx = -58 + n * 5, w = Math.sin(now * 0.9 + n * 0.5) * 2; curve(hx, -14 - Math.sin(n * 0.14) * 22, hx - 5, 14, hx + w, 47, PALE, 0.42, 0.9); } g.beginPath(); g.moveTo(-54, -18); g.quadraticCurveTo(-88, -24, -94, 2); g.quadraticCurveTo(-96, 22, -82, 24); g.quadraticCurveTo(-64, 22, -56, 8); g.closePath(); fill('#3a3f60'); ink(PALE, 1, 1.6); for (const e of [0, 1]) { g.beginPath(); g.moveTo(-74 + e * 14, -17); g.bezierCurveTo(-92 + e * 40, -30, -90 + e * 38, -48, -78 + e * 22, -52); ink(GOLD, 1, 3); } curve(66, -12, 88, 4, 80, 40 + Math.sin(now * 1.3) * 4, PALE, 1, 3.4); light(0, -8, 5.4, PALE, 0.8); });
      const mx = 246 + ((now * 34) % 160); at(mx, 236, 0, () => { g.beginPath(); g.moveTo(11, 1); g.quadraticCurveTo(4, -9, -6, -5); g.quadraticCurveTo(-11, 2, -6, 3); g.closePath(); fill('#5a4a40'); ink(GOLD, 1, 1.2); ell(4, -6, 2.2, 2.2); ink(GOLD, 1, 1); curve(-8, 1, -18, 4, -22, -3, GOLD, 1, 1.2); });
    },
    wild({ s, now }) {
      sky(1); moon(364, 38, 1, 0); const t = ramp(s, 0, 3.4); flood(212, '#12203a'); for (let n = 0; n < 11; n++) seg(X, 212 + n * n * 0.9 + n * 2, R + 300, 212 + n * n * 0.9 + n * 2, PALE, n ? 0.18 : 0.75, 0.9); grass(218, now, JADE, 0.45, 7, 13); grass(246, now + 1, JADE, 0.55, 12, 15); // 什么也没有的地方：一条地平线到底
      g.beginPath(); g.moveTo(132, 234); g.bezierCurveTo(168, 214, 158, 190, 172, 172); g.bezierCurveTo(160, 150, 176, 138, 174, 118); g.lineTo(212, 118); g.bezierCurveTo(208, 140, 228, 152, 214, 174); g.bezierCurveTo(228, 192, 220, 216, 254, 234); g.closePath(); fill('#33283a'); ink(PALE, 1, 1.7); for (const [x, y, r] of [[186, 196, 8], [202, 166, 9], [190, 142, 7]]) for (let n = 0; n < 3; n++) { ell(x, y, r - n * 2.4, (r - n * 2.4) * 0.75, 0.3); ink(PALE, 0.7, 1); }
      for (const [x, y, e] of [[82, 92, -1], [120, 48, -1], [262, 46, 1], [304, 94, 1]]) for (const [c, w] of [[PALE, 7], ['51,40,58', 4.4]]) { g.beginPath(); g.moveTo(193 + e * 10, 126); g.bezierCurveTo(193 + e * 54, 128, x - e * 34, y + 40, x, y); ink(c, 1, w); }
      crown(193, 74, lerp(66, 122, t), lerp(34, 54, t), 170, now, JADE, '#1c4038', 1.2);
      const br = Math.sin(now * 1.1); me(272, 226 + br * 0.8, 0.82 + br * 0.12, 9); for (let n = 0; n < 3; n++) { const q = (now * 0.16 + n / 3) % 1; ring(272, 226, 14 + q * 46, GOLD, 0.6 * (1 - q), 1.1); } for (let n = 0; n < 16; n++) { const q = (now * 0.07 + RND[n]) % 1; light(70 + RND[n + 40] * 280, 210 - q * 90, 1.5, GOLD, 0.8 * Math.sin(q * Math.PI) * t); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
