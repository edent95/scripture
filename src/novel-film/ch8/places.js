// 从 door-80-app src/film/ch8/places.js 同步，不要在这里改。《第八十扇门》保留所有权利，不在本站 CC BY 4.0 之内。
import { cl, ease, lerp, mix, seeded } from '../math.js';
import { photo } from '../ch6/places.js';

const hx = (a, b, t) => { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), x = p(a), y = p(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * cl(t)).toString(16).padStart(2, '0')).join(''); };
// 第八章的布景：爸爸的路线图、晚饭的桌子、枕头、橘子纸袋、很矮的门、干的黄色山路、小城、大麦田、照片和空木牌

/** 路线图上的路：前四段会变白，林未照压痕描回去 */
const ROUTE = [[78, 604], [78, 540], [146, 540], [146, 474], [238, 474], [238, 530], [312, 530], [312, 452]];
export const ROUTE_END = (n) => { const i = Math.min(ROUTE.length - 2, Math.floor(n)), q = cl(n - i); return [lerp(ROUTE[i][0], ROUTE[i + 1][0], q), lerp(ROUTE[i][1], ROUTE[i + 1][1], q)]; };
/** 摊在桌上的路线图（从上往下看）。white 0–1 前半段一段一段变白；trace 0–4 描回去几段；cat 0–1 画猫 */
export function routeMap(k, { white = 0, trace = 0, cat = 0 } = {}) {
  const { g, box, line, shape } = k;
  box(-60, -60, 560, 960, '#3b2a22'); for (let y = -40; y < 900; y += 70) line([[-60, y], [500, y + 10]], '#33241d', 3); k.glow(230, 420, 330, 0.32);
  box(48, 416, 304, 232, 'rgba(0,0,0,.25)', 4); box(43, 410, 304, 232, '#f7f1e3', 4);
  const INK = '#2f4f8f', DENT = '#e4dccb', PEN = '#6b6f78';
  const gone = (i) => (i < 4 ? cl(white * 4 - i) : 0), drawn = (i) => cl(trace - i);
  for (let i = 0; i < ROUTE.length - 1; i++) {
    const a = ROUTE[i], b = ROUTE[i + 1];
    line([a, b], DENT, 4);
    k.fade(1 - gone(i), () => line([a, b], INK, 5));
    const q = drawn(i); if (q > 0) line([a, [lerp(a[0], b[0], q), lerp(a[1], b[1], q)]], PEN, 4);
  }
  // 地标：家、后巷的香茅、杂货店；和路一起变白、一起被描回去
  const mark = (i, f) => { k.fade(1 - gone(i), () => f(INK)); if (trace >= i + 0.6) f(PEN); };
  const house = (c) => { box(62, 606, 32, 22, c, 2); shape(() => { g.moveTo(58, 608); g.lineTo(78, 592); g.lineTo(98, 608); g.closePath(); }, c); };
  const grass = (c) => { for (const a of [-8, -3, 2, 7]) line([[96, 548], [96 + a * 1.6, 528]], c, 3); };
  const shop = (c) => { box(222, 444, 32, 22, c, 2); box(218, 440, 40, 6, c, 2); };
  for (const [i, f] of [[0, house], [1, grass], [3, shop]]) { k.fade(0.35, () => f(DENT)); mark(i, f); }
  box(300, 436, 24, 16, INK, 2); // 学校
  if (cat > 0) k.fade(cl(cat * 1.5), () => { // 画得像一个枕头的猫
    const x = 270, y = 470; box(x - 18, y - 9, 36 * cl(cat * 1.2), 18, PEN, 8);
    if (cat > 0.7) { shape(() => { g.moveTo(x - 16, y - 6); g.lineTo(x - 12, y - 16); g.lineTo(x - 7, y - 8); g.closePath(); }, PEN); shape(() => { g.moveTo(x - 4, y - 8); g.lineTo(x + 1, y - 16); g.lineTo(x + 4, y - 7); g.closePath(); }, PEN); }
    if (cat > 0.9) line([[x + 17, y + 2], [x + 26, y - 6]], PEN, 3);
  });
}

/** 晚饭的桌子（侧面）：人画在 people() 里，桌面和桌脚盖在前面。clock 时针 0–1（1 = 十二点）；map 桌上摊着路线图；lamp 灯 */
export function table(k, now, people, { clock = -1, map = 0, bowls = 0, soy = 0, night = 0 } = {}) {
  const { g, box, line, dot, shape, glow } = k;
  box(-60, -60, 560, 760, mix('#2f6670', '#1d2c48', night)); for (let x = -40; x < 460; x += 44) line([[x, 380], [x, 660]], mix('#3b7680', '#24365a', night), 2);
  line([[195, -60], [195, 420]], '#1a1a22', 2); shape(() => { g.moveTo(165, 440); g.quadraticCurveTo(195, 400, 225, 440); g.closePath(); }, '#e8b04a'); glow(195, 470, 260, 0.45 + 0.1 * night);
  if (clock >= 0) { dot(330, 470, 26, '#f4efe4'); dot(330, 470, 3, '#2a2a30'); const h = lerp(-Math.PI / 3, 0, cl(clock)); line([[330, 470], [330 + Math.sin(h) * 13, 470 - Math.cos(h) * 13]], '#2a2a30', 4); const m = Math.PI * 4 * cl(clock); line([[330, 470], [330 + Math.sin(m) * 19, 470 - Math.cos(m) * 19]], '#2a2a30', 2.5); }
  people();
  box(-60, 656, 560, 20, '#8f6348', 3); box(-60, 676, 560, 300, '#6b4632'); for (let x = -40; x < 460; x += 90) line([[x, 680], [x - 30, 900]], '#5d3b2a', 2);
  if (map) { shape(() => { g.moveTo(130, 656); g.lineTo(260, 656); g.lineTo(250, 648); g.lineTo(140, 648); g.closePath(); }, '#f7f1e3'); line([[150, 652], [200, 652], [230, 650]], '#2f4f8f', 1.6); }
  if (bowls) for (const x of [96, 196, 300]) { shape(() => g.ellipse(x, 652, 22, 7, 0, 0, 7), '#fbf5ea'); shape(() => { g.moveTo(x - 22, 652); g.quadraticCurveTo(x, 674, x + 22, 652); g.closePath(); }, '#e9e1d2'); shape(() => g.ellipse(x, 650, 16, 4, 0, 0, 7), '#ffffff'); }
  if (soy) { const x = 246; box(x - 9, 618, 18, 38, '#3a2018', 4); box(x - 5, 604, 10, 16, '#3a2018', 2); box(x - 9, 632, 18, 12, '#d7483c', 2); }
}

/** 晚上的床：枕头、被子，窗外有月光。slide 0–1 照片推到枕头底下 */
export function bed(k, slide = 1) {
  const { g, box, shape, glow } = k;
  box(-60, -60, 560, 960, '#1f2442'); box(250, 380, 110, 120, '#33406a', 4); box(256, 386, 98, 108, '#4b5d8f'); glow(305, 440, 140, 0.25, '200,214,255');
  box(-60, 560, 560, 400, '#2a2340');
  box(10, 540, 380, 140, '#c9b8d8', 10); box(10, 600, 380, 90, '#6d7fb8', 10);
  photo(k, lerp(300, 170, ease(slide)), 572, 0, 0.32);
  shape(() => { g.moveTo(40, 586); g.quadraticCurveTo(38, 540, 80, 536); g.lineTo(220, 536); g.quadraticCurveTo(262, 540, 258, 586); g.quadraticCurveTo(150, 596, 40, 586); g.closePath(); }, '#f4efe4');
}

/** 阿嬷年轻时的照片，左边那根柱子缺了一角（画在 ch6 的照片上） */
export function chipPhoto(k, x, y, flip = 0, z = 1, { glint = 0 } = {}) {
  photo(k, x, y, flip, z);
  if (flip > 0.5) return;
  const sx = Math.max(0.02, Math.abs(Math.cos(Math.PI * Math.min(1, flip))));
  k.at(x, y, () => { k.g.scale(sx, 1); k.poly([[-54, -8], [-63, 4], [-54, 14]], '#c9b48e'); if (glint > 0) k.glow(-56, 3, 26, 0.7 * glint, '255,240,200'); }, z);
}

/** 柜台上的橘子纸袋（皱的牛皮纸）。gray 0–1 涂上铅笔；at 中心；z 大小 */
export function sack(k, { gray = 0, x = 195, y = 400, z = 1, bg = true, rot = -0.035 } = {}) {
  const { g, box, line, shape, at } = k;
  if (bg) { box(-60, -60, 560, 960, '#6b4632'); for (let yy = -40; yy < 840; yy += 78) line([[-60, yy], [500, yy + 12]], '#5d3b2a', 3); k.glow(195, 330, 360, 0.3); }
  at(x, y, () => {
    g.rotate(rot);
    box(-140, -106, 292, 230, 'rgba(0,0,0,.22)', 4);
    shape(() => { g.moveTo(-146, -110); for (let i = 1; i <= 12; i++) g.lineTo(-146 + i * 24.3, -118 + (i % 2) * 8); g.lineTo(146, 112); g.lineTo(-146, 112); g.closePath(); }, '#c8995e');
    box(-146, 84, 292, 28, '#b98a52');
    const r = seeded(23); for (let i = 0; i < 9; i++) { const a = -130 + r() * 250, b = -100 + r() * 180; line([[a, b], [a + 20 + r() * 40, b + (r() - 0.5) * 40], [a + 40 + r() * 40, b + (r() - 0.5) * 30]], i % 2 ? '#b58650' : '#d4a96f', 3); }
    if (gray) { const q = seeded(8), n = Math.floor(gray * 46); for (let i = 0; i < n; i++) { const yy = -84 + (i % 23) * 7.4 + q() * 3, half = i < 23; line([[half ? -126 : -10, yy], [half ? 8 + q() * 10 : 126, yy - 5 + q() * 4]], i % 2 ? '#6d6a66' : '#67645f', 9); } }
  }, z);
}
/** 柜台上的小纸袋（远看） */
export const bagSmall = (k, x, y, rot = 0) => k.at(x, y, () => { k.g.rotate(rot); k.box(-20, -14, 40, 28, '#c8995e', 3); k.box(-20, 8, 40, 6, '#b98a52', 2); k.line([[-12, -4], [8, 2]], '#b58650', 2); });

/** 很矮的门：木头粗，缝里卡着麦秆。open 0–1 门往里开，后面是很亮的路 */
export function lowDoor(k, now, { open = 0 } = {}) {
  const { box, line, dot, glow } = k, x = 104, w = 92, top = 612, base = 720;
  box(-60, -60, 560, 960, '#3a271f'); for (let a = -40; a < 480; a += 58) line([[a, -60], [a, base]], '#33221b', 3);
  box(-60, base, 560, 300, '#6a4836'); for (let a = -40; a < 520; a += 90) line([[a, base], [a - 60, 960]], '#593b2c', 2);
  k.glow(300, 380, 260, 0.25);
  box(x - 10, top - 10, w + 20, base - top + 10, '#241712', 3); box(x, top, w, base - top, '#fff0c4');
  if (open > 0) glow(x + w / 2, top + 50, 120 * open + 20, 0.6 * open, '255,236,180');
  const shut = w * (1 - 0.82 * ease(open));
  box(x, top, shut, base - top, '#5e4128'); for (let i = 1; i < 4; i++) line([[x + (shut / 4) * i, top + 3], [x + (shut / 4) * i, base - 3]], '#43301e', 4);
  if (open < 0.6) k.fade(1 - open * 1.6, () => { for (const [a, b] of [[x + 20, top + 30], [x + 58, top + 62]]) { dot(a, b, 3.4, '#43301e'); } });
  for (const [a, b, l, t] of [[x + w * 0.25, top + 24, 18, -0.5], [x + w * 0.5, top + 70, 22, 0.6], [x + w * 0.75, top + 44, 16, -0.3], [x - 6, top + 50, 20, 0.4]]) {
    const ax = a > x + shut && a < x + w ? x + shut : a; line([[ax, b], [ax + Math.sin(t) * l, b - Math.cos(t) * l]], '#d9b45a', 2.4); dot(ax + Math.sin(t) * l, b - Math.cos(t) * l, 2.6, '#e8c86a');
  }
  box(x + w / 2 - 22, top - 34, 44, 20, '#c2936a', 2); line([[x + w / 2 - 14, top - 27], [x + w / 2 + 14, top - 27]], '#4a2f1f', 3); line([[x + w / 2 - 14, top - 20], [x + w / 2 + 6, top - 20]], '#4a2f1f', 3);
  return { x, w, top, base };
}

/** 回头那条路：从脚下往左边的山里退回去（x, y, 远近） */
const BACK = [[150, 722, 1], [60, 714, 0.85], [-6, 676, 0.58], [36, 630, 0.36], [92, 598, 0.2], [128, 582, 0.1], [150, 576, 0.04]];
export function backAt(t) {
  const n = BACK.length - 1, i = Math.min(n - 1, Math.floor(cl(t) * n)), q = cl(t) * n - i, a = BACK[i], b = BACK[i + 1];
  return [lerp(a[0], b[0], q), lerp(a[1], b[1], q), lerp(a[2], b[2], q)];
}
/** 回去的那条路：越远越窄 */
function path(k) {
  const pts = Array.from({ length: 31 }, (_, i) => backAt(i / 30)), side = (i, d) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, w = (2 + 22 * pts[i][2]) * d;
    return [pts[i][0] - (dy / l) * w, pts[i][1] + (dx / l) * w * 0.6];
  };
  k.shape(() => { const { g } = k; pts.forEach((_, i) => { const [x, y] = side(i, 1); if (i) g.lineTo(x, y); else g.moveTo(x, y); }); for (let i = pts.length - 1; i >= 0; i--) g.lineTo(...side(i, -1)); g.closePath(); }, '#efdcae');
}
/** 很干、很亮的路，两边是黄色的山。cam 往右走多远；back 画出回去的那条路 */
export function hills(k, now, { cam = 0, back = 1, dust = 0 } = {}) {
  const { g, box, shape } = k;
  k.sky('#f6ecc8', '#f8efcf', '#f3dea2', 580);
  const ridge = (y, h, col, par, seed) => { const r = seeded(seed), off = -((cam * par) % 300); shape(() => { g.moveTo(-400, 900); for (let x = -400; x <= 1000; x += 50) { const xx = x + off; g.lineTo(xx, y - h * (0.5 + 0.5 * Math.sin((x + 0.5 * seed * 37) / 90)) - r() * 6); } g.lineTo(1000, 900); g.closePath(); }, col); };
  ridge(560, 60, '#ead08a', 0.15, 3); ridge(600, 70, '#ddb867', 0.3, 7);
  if (back) path(k);
  ridge(690, 46, '#cf9f4c', 0.6, 11);
  box(-60, 700, 560, 300, '#e3c78c'); box(-60, 704, 560, 44, '#efdcae');
  const r = seeded(4); for (let i = 0; i < 20; i++) { const x = ((r() * 600 - cam) % 600 + 600) % 600 - 80; box(x, 754 + r() * 120, 6 + r() * 10, 3, '#cfae6e', 2); }
  if (dust) for (let i = 0; i < 6; i++) { const q = (now * 0.5 + i / 6) % 1; k.fade((1 - q) * 0.35 * dust, () => k.dot(60 + i * 50 - q * 30, 716 - q * 14, 8 + q * 16, '#f1e2b8')); }
}

/** 小城：平顶的土房子，门洞是黑的。door 路得站的那扇门在 x=320 */
export function town(k, now, { cam = 0 } = {}) {
  const { g, box, shape, arch } = k;
  k.sky('#f4e6c0', '#f7ecd0', '#f1dca8', 560);
  shape(() => { g.moveTo(-300, 900); g.lineTo(-300, 520); g.quadraticCurveTo(100, 470, 300, 520); g.quadraticCurveTo(500, 560, 800, 510); g.lineTo(800, 900); g.closePath(); }, '#e6c985');
  g.save(); g.translate(-cam, 0);
  for (const [x, w, h, col] of [[-80, 120, 150, '#d9bb88'], [30, 90, 120, '#e3c896'], [112, 110, 170, '#d2b07c'], [214, 80, 130, '#dfc290'], [284, 120, 160, '#d6b682'], [396, 110, 140, '#e0c48e'], [500, 120, 150, '#d9bb88']]) {
    box(x, 700 - h, w, h, col); box(x - 4, 700 - h - 8, w + 8, 10, mix(col, '#8a6a44', 0.25), 2);
    box(x + w * 0.2, 700 - h + 24, 14, 14, '#7a5a3a', 2);
    if (x === 284) arch(x + 22, 610, 40, 90, '#5a4030'); else arch(x + w * 0.55, 700 - Math.min(80, h * 0.55), 30, Math.min(80, h * 0.55), '#6a4c34');
  }
  g.restore();
  box(-60, 700, 560, 300, '#e2c896'); const r = seeded(9); for (let i = 0; i < 18; i++) box(r() * 520 - 60, 712 + r() * 140, 8 + r() * 12, 3, '#cfb07a', 2);
}

/** 大麦田。gold 0–1 从绿变黄；cut 0–1 割掉了多少；dark 一天一天过去 */
export function barley(k, now, { gold = 0, cut = 0, dark = 0 } = {}, people) {
  const { g, box, line, dot, shape } = k;
  k.sky(mix('#f4e6c0', '#2a2c50', dark), mix('#f7ecd0', '#4a4468', dark), mix('#f1dca8', '#6a5a70', dark), 560);
  shape(() => { g.moveTo(-300, 900); g.lineTo(-300, 560); g.quadraticCurveTo(60, 520, 240, 556); g.quadraticCurveTo(420, 590, 800, 540); g.lineTo(800, 900); g.closePath(); }, mix('#d9bb80', '#4a4058', dark));
  for (const [x, w, h] of [[300, 60, 60], [370, 50, 46]]) box(x, 590 - h, w, h, mix('#d9bb88', '#4a4058', dark)); // 远处的小城
  box(-60, 600, 560, 400, mix(hx('#6f9a4a', '#c99a3a', gold), '#3a3448', dark * 0.8));
  const r = seeded(12);
  for (let i = 0; i < 150; i++) {
    const x = r() * 540 - 70, y = 610 + r() * 220, z = 0.5 + (y - 600) / 220, h = (30 + r() * 20) * z, left = x < lerp(-80, 480, cut) ? 0.12 : 1, sw = Math.sin(now * 1.3 + x * 0.05) * 3 * z;
    const col = mix(hx('#5d8a40', '#e0b04a', gold), '#3a3448', dark * 0.7);
    line([[x, y], [x + sw, y - h * left]], col, 2.4 * z);
    if (left > 0.5) dot(x + sw, y - h, 3.2 * z, mix(hx('#7fae52', '#f2c860', gold), '#3a3448', dark * 0.7));
  }
  if (cut > 0.2) { const q = seeded(5); for (let i = 0; i < Math.floor(cut * 6); i++) { const x = -20 + i * 60 + q() * 20, y = 700 + q() * 60; for (const a of [-6, 0, 6]) line([[x + a, y], [x + a * 1.6, y - 34]], '#d9a845', 4); box(x - 9, y - 18, 18, 5, '#a8783a', 2); } }
  people?.();
}
