// 从 door-80-app src/film/props.js 同步，不要在这里改。《第八十扇门》保留所有权利，不在本站 CC BY 4.0 之内。
import { cl, ease, lerp, mix, ramp, seeded } from './math.js';
import { draw as courtDraw, fresh } from './ch1/court.js';
import { SKIN } from './kit.js';

// 第 2、3 章共用的布景和道具。都用 kit 的画笔，坐标是 390×780 的画板，背景画到 -60…460 以外
/** 死神家门前。o 盖掉 court.js 的状态 */
export const court = (k, c, now, o = {}, over) => courtDraw(k, c, { ...fresh(), wx: 148, sit: 1, lamps: 3, night: 0.9, zoom: 0.8, px: -34, lit: 10, warm: 1, spin: -0.9, ...o }, now, over);
/** 坐着的死神：只画上半身，袍子铺在台阶上 */
export function deathSit(k, c, x, y, o = {}) {
  const { g, shape, line } = k;
  g.save(); shape(() => g.rect(x - 90, y - 260, 180, 250)); g.clip(); c.death(x, y + 56, 0.82, o); g.restore();
  shape(() => { g.moveTo(x - 24, y - 14); g.lineTo(x + 24, y - 14); g.quadraticCurveTo(x + 40, y - 2, x + 38, y + 24); g.lineTo(x - 38, y + 24); g.quadraticCurveTo(x - 40, y - 2, x - 24, y - 14); g.closePath(); }, '#5b1830'); line([[x, y - 8], [x, y + 22]], '#42102a', 3);
}
export function elephant(k, x, y, z, p) {
  const { g, shape, line, dot, at, box } = k, c = '#6c6488', d = '#565074', sw = (i) => Math.sin(p * 2.4 + i) * 7;
  at(x, y, () => {
    [[-52, 0], [38, 2]].forEach(([a, i]) => line([[a, -60], [a + sw(i), -8]], d, 24)); [[-34, 3], [54, 5]].forEach(([a, i]) => line([[a, -60], [a + sw(i), -8]], c, 25));
    shape(() => { g.moveTo(-76, -70); g.quadraticCurveTo(-82, -142, 0, -144); g.quadraticCurveTo(76, -142, 74, -66); g.quadraticCurveTo(0, -40, -76, -70); g.closePath(); }, c);
    dot(-84, -112, 38, c); shape(() => { g.moveTo(-66, -136); g.quadraticCurveTo(-28, -146, -36, -98); g.quadraticCurveTo(-48, -72, -66, -90); g.closePath(); }, d);
    shape(() => { g.moveTo(-108, -104); g.quadraticCurveTo(-130, -66, -116 + sw(1), -28); }, null, c, 17); line([[-98, -86], [-122, -74]], '#f4ecd8', 6); line([[74, -104], [86, -70]], d, 4);
    box(-40, -150, 76, 34, '#a33e3a', 6); box(-40, -126, 76, 8, '#e8b04a');
    shape(() => { g.moveTo(-34, -148); g.quadraticCurveTo(-2, -206, 32, -148); g.closePath(); }, '#e8b04a'); for (const [a, b] of [[-14, -158], [2, -172], [16, -158], [0, -154]]) dot(a, b, 6, '#ffd792');
  }, z);
}
export function horse(k, x, y, z, p, col = '#8a5a44') {
  const { g, shape, line, at } = k;
  at(x, y, () => {
    [-30, -20, 24, 34].forEach((a, i) => line([[a, -42], [a + Math.sin(p * 4 + i * 1.6) * 9, -2]], mix(col, '#2a1a20', 0.25), 8));
    shape(() => { g.moveTo(-36, -44); g.quadraticCurveTo(-40, -74, 0, -70); g.quadraticCurveTo(38, -74, 40, -48); g.quadraticCurveTo(0, -32, -36, -44); g.closePath(); }, col);
    line([[-32, -62], [-52, -92]], col, 17); line([[-52, -94], [-68, -84]], col, 12); line([[-38, -74], [-50, -104]], '#2a1a20', 6); line([[40, -60], [52, -34]], '#2a1a20', 6);
  }, z);
}
/** 夜里的平地，左边露出台阶的一角 */
export function plain(k, now, { fog = 0, warm = 0 } = {}) {
  const { g, shape, dot, box } = k, r = seeded(11);
  k.sky('#100b26', mix('#2c2150', '#5a3560', warm), mix('#4a3564', '#c98a5a', warm), 600);
  for (let i = 0; i < 40; i++) dot(r() * 620 - 100, r() * 330, 0.7 + r() * 1.2, 'rgba(255,255,255,.7)');
  shape(() => { g.moveTo(-300, 560); g.quadraticCurveTo(120, 510, 900, 560); g.lineTo(900, 900); g.lineTo(-300, 900); g.closePath(); }, '#3a2b55'); box(-300, 690, 1200, 300, '#2b2045');
  if (fog) for (let i = 0; i < 7; i++) { const x = ((i * 137 + now * 9) % 760) - 160, y = 560 + (i % 3) * 46; k.fade(fog * 0.5, () => k.glow(x, y, 150, 0.5, '214,204,236')); }
}
/** 下午五点的厨房。blank 0–1：记得的东西以外，是空白的纸 */
export function stove(k, now, { blank = 0, light = 1 } = {}) {
  const { g, box, line, shape, glow, dot } = k;
  box(-60, -60, 560, 720, '#3f7f7c'); for (let y = 380; y < 620; y += 34) line([[-60, y], [500, y]], '#4b8c88', 2); for (let x = -40; x < 500; x += 42) line([[x, 380], [x, 620]], '#4b8c88', 2);
  box(-60, 620, 560, 300, '#b56f4c'); for (let x = -60; x < 520; x += 60) line([[x, 620], [x - 70, 800]], '#a2603f', 3); for (const y of [662, 716]) line([[-60, y], [500, y]], '#a2603f', 3);
  box(50, 300, 92, 92, '#ffe3a6'); line([[96, 300], [96, 392]], '#e9dccb', 5); line([[50, 346], [142, 346]], '#e9dccb', 5);
  k.fade(0.5 * light, () => shape(() => { g.moveTo(60, 640); g.lineTo(168, 640); g.lineTo(250, 780); g.lineTo(110, 780); g.closePath(); }, '#ffd792')); glow(96, 346, 260, 0.45 * light);
  box(228, 528, 280, 110, '#8d6a52'); box(220, 516, 300, 16, '#d9cbb6', 3); box(250, 548, 56, 78, '#7b5a45', 3); box(318, 548, 56, 78, '#7b5a45', 3);
  box(236, 506, 76, 10, '#2a2d38', 3); for (let i = 0; i < 5; i++) k.flame(250 + i * 12, 508, 9, now + i, '#6fb7ff');
  shape(() => g.ellipse(274, 496, 42, 9, 0, 0, 7), '#23242c'); shape(() => g.ellipse(274, 493, 34, 6, 0, 0, 7), '#f3c75a'); line([[314, 494], [358, 486]], '#23242c', 7);
  for (let i = 0; i < 3; i++) { const q = (now * 0.4 + i / 3) % 1; k.fade(Math.sin(q * Math.PI) * 0.45, () => shape(() => { const x = 262 + i * 13, y = 484 - q * 70; g.moveTo(x, y); g.quadraticCurveTo(x + 10, y - 12, x, y - 24); }, null, '#ffffff', 4)); }
  box(338, 474, 66, 42, '#a33e3a', 5); dot(356, 495, 11, '#3a2026'); line([[374, 486], [394, 486]], '#ffd792', 3); line([[374, 496], [394, 496]], '#ffd792', 3);
  if (blank) { // 记得的东西画到这里为止，四边是没写过字的纸
    const r = seeded(4), e = ramp(blank, 0, 1) * 60; k.fade(blank, () => { box(-200, -100, 900, 400 + e * 0.8, '#f7f3ea'); box(-200, 100, 140 + e * 0.6, 800, '#f7f3ea'); box(426 - e * 0.5, 100, 300, 800, '#f7f3ea'); for (let i = 0; i < 46; i++) { const side = i % 3, q = r(); dot(side === 0 ? -50 + e * 0.6 + r() * 16 : side === 1 ? 416 - e * 0.5 + r() * 14 : q * 420, side === 2 ? 294 + e * 0.8 + r() * 16 : 300 + q * 460, 5 + r() * 11, '#f7f3ea'); } });
  }
}
/** 爸爸的白色校车（面向左）。原点在前轮下 */
export function van(k, c, x, y, { z = 1, roll = 0, lights = 0, door = 0, old = 0, rider = 1, driver = 1, girl = 0, blink = 0, wipe = null, basket = 1, belt = 0 } = {}) {
  const { g, shape, box, dot, line, at, glow } = k, body = mix('#f2efe6', '#a9a29a', old), dark = mix('#c9c4b8', '#7d766f', old);
  at(x, y, () => {
    if (lights) { glow(-66, -46, 120, 0.6 * lights); }
    shape(() => { g.moveTo(-62, -18); g.lineTo(-62, -62); g.quadraticCurveTo(-58, -74, -40, -80); g.lineTo(-14, -132); g.quadraticCurveTo(-8, -140, 4, -140); g.lineTo(206, -140); g.quadraticCurveTo(218, -140, 218, -128); g.lineTo(218, -18); g.closePath(); }, body);
    shape(() => { g.moveTo(-30, -82); g.lineTo(-6, -128); g.lineTo(56, -128); g.lineTo(56, -82); g.closePath(); }, mix('#9fc9d8', '#5b6a78', old));
    g.save(); shape(() => { g.moveTo(-30, -82); g.lineTo(-6, -128); g.lineTo(56, -128); g.lineTo(56, -82); g.closePath(); }); g.clip();
    if (driver) { box(-2, -92, 26, 30, '#5f86a8', 8); dot(10, -104, 11, '#d49c74'); shape(() => { g.moveTo(-2, -106); g.quadraticCurveTo(0, -120, 12, -118); g.quadraticCurveTo(24, -116, 22, -98); g.lineTo(16, -108); g.closePath(); }, '#221a1c'); line([[-8, -80], [-12, -94]], '#20242c', 4); }
    k.fade(rider, () => { box(30, -92, 22, 30, '#b55a7a', 8); dot(40, -100, 10, SKIN); shape(() => { g.moveTo(30, -100); g.quadraticCurveTo(30, -114, 42, -113); g.quadraticCurveTo(52, -112, 51, -98); g.lineTo(45, -105); g.closePath(); }, '#cfcbd6'); dot(52, -108, 6, '#bdb8c8'); if (basket) box(26, -88, 18, 8, '#a8785a', 2); });
    if (girl) { box(30, -92, 22, 30, '#f6bd3b', 8); dot(40, -101, 11, SKIN); shape(() => { g.moveTo(29, -90); g.quadraticCurveTo(26, -117, 41, -116); g.quadraticCurveTo(55, -116, 54, -90); g.lineTo(48, -92); g.lineTo(46, -107); g.closePath(); }, '#1c1730'); if (belt) line([[51, -92], [51 - 20 * belt, -92 + 18 * belt]], '#20242c', 4); }
    if (wipe !== null) line([[-28, -84], [-18 + Math.sin(wipe) * 12, -112]], '#20242c', 3);
    g.restore();
    for (const a of [68, 118, 168]) box(a, -128, 42, 42, mix('#9fc9d8', '#5b6a78', old), 4);
    if (door) box(66, -130, 44 * door + 2, 112, '#2a2d38', 3);
    box(-62, -50, 280, 10, mix('#f0a93a', '#8f7d60', old)); line([[60, -78], [60, -20]], dark, 2); box(-66, -24, 288, 10, dark, 3); box(-64, -62, 9, 14, lights ? '#fff3c4' : '#d8c98a', 3); if (blink > 0.5) { dot(-58, -40, 6, '#ff9a3c'); glow(-58, -40, 44, 0.8, '255,160,60'); }
    for (const a of [0, 168]) { dot(a, -14, 22, '#20242c'); dot(a, -14, 10, dark); for (const q of [0, 1, 2]) { const t = roll + q * 2.1; line([[a, -14], [a + Math.cos(t) * 9, -14 + Math.sin(t) * 9]], '#8a857c', 2); } }
    if (old > 0.3) for (const [a, b, q] of [[130, -34, 9], [190, -70, 7], [96, -28, 6]]) k.fade(old, () => dot(a, b, q, '#a8694a'));
  }, z);
}
/** 老街的一小段（白天 / 晚上 / 下雨） */
export function road(k, now, { day = 0, rain = 0, cam = 0, temple = null } = {}) {
  const { g, box, line, arch, shape, glow, dot } = k;
  k.sky(mix('#0b1122', '#8fc3dc', day), mix('#1a2644', '#c6dfe0', day), mix('#33415c', '#f6e2bd', day), 600);
  g.save(); g.translate(-(cam % 190), 0);
  for (let i = -1; i < 5; i++) { const x = i * 190 - 60, col = mix(['#2a3550', '#1d2942', '#22304c'][(i + 3) % 3], ['#e2a77a', '#9cc0a8', '#e5c98f'][(i + 3) % 3], day), trim = mix('#46506b', '#fbf5ea', day); box(x, 380, 186, 330, col); box(x - 3, 368, 192, 14, trim); for (const a of [0, 1, 2]) arch(x + 18 + a * 54, 410, 38, 74, mix('#0b1220', '#5a7f8c', day)); arch(x + 14, 560, 158, 150, mix('#080d18', '#7a5a48', day)); if (!day && i % 2) { box(x + 22, 420, 30, 40, '#ffc977'); glow(x + 37, 440, 70, 0.4); } }
  g.restore();
  if (temple !== null) { const x = temple; box(x - 70, 560, 140, 150, '#a33e3a'); shape(() => { g.moveTo(x - 100, 562); g.quadraticCurveTo(x - 60, 548, x - 44, 506); g.lineTo(x + 44, 506); g.quadraticCurveTo(x + 60, 548, x + 100, 562); g.quadraticCurveTo(x, 544, x - 100, 562); }, '#6a78a8'); arch(x - 20, 610, 40, 100, '#ffd792'); for (const a of [-50, 50]) { line([[x + a, 566], [x + a, 582]], '#e8b04a', 2); dot(x + a, 594, 12, '#ff6a4a'); } }
  box(-60, 706, 620, 240, mix('#0c1322', '#8d8a86', day)); for (let i = 0; i < 8; i++) line([[-40 + i * 80 - (cam % 80), 752], [0 + i * 80 - (cam % 80), 752]], mix('#24324e', '#e9e4d8', day), 4);
  if (rain) k.rain(now, 0.4 * rain);
}
/** 阿嬷的日历。left：每一格剩多少字（下标 = 日子 - 1） */
export function calendar(k, left, { x = 60, y = 380, z = 1, flake = -1, f = 0 } = {}) {
  const { box, line, at, dot, fade } = k;
  at(x, y, () => {
    box(4, 6, 276, 300, 'rgba(0,0,0,.2)', 6); box(0, 0, 276, 300, '#fbf5ea', 6); box(0, 0, 276, 44, '#c23b2e', 6); dot(138, 10, 5, '#7c1f18'); line([[96, 26], [180, 26]], '#ffffff', 6);
    for (let i = 0; i < 30; i++) {
      const cx = 10 + (i % 6) * 43, cy = 54 + Math.floor(i / 6) * 48, a = left(i), q = seeded(i + 3); box(cx, cy, 39, 44, a > 0.02 ? '#efe7d6' : '#ffffff', 3); box(cx + 4, cy + 4, 7, 6, '#c23b2e', 1);
      fade(a, () => { for (let j = 0; j < 3; j++) { const l = 14 + q() * 14, yy = cy + 18 + j * 9; line([[cx + 5, yy], [cx + 5 + l * 0.5, yy - 2 + q() * 4], [cx + 5 + l, yy]], '#3b56a0', 2.6); } });
      if (i === flake) { const r = seeded(i + 60); for (let j = 0; j < 22; j++) { const t = cl(f * 1.8 - r() * 0.8); fade(t ? (1 - t) : 0, () => dot(cx + 6 + r() * 28 + t * (20 + r() * 50), cy + 16 + r() * 22 - t * (20 + r() * 60), 1.2 + r() * 1.4, '#3b56a0')); } }
    }
  }, z);
}
/** 柜台上的一张纸 */
export function sheet(k, { gray = 0 } = {}) {
  const { g, box, line, at } = k;
  box(-60, -60, 560, 960, '#6b4632'); for (let y = -40; y < 840; y += 78) line([[-60, y], [500, y + 12]], '#5d3b2a', 3); k.glow(195, 330, 360, 0.3);
  at(195, 400, () => { g.rotate(-0.035); box(-142, -110, 292, 230, 'rgba(0,0,0,.22)', 4); box(-146, -118, 292, 230, '#fbf7ee', 4);
    if (gray) { const r = seeded(8), n = Math.floor(gray * 46); for (let i = 0; i < n; i++) { const yy = -84 + (i % 23) * 7.4 + r() * 3, half = i < 23; line([[half ? -126 : -10, yy], [half ? 8 + r() * 10 : 126, yy - 5 + r() * 4]], i % 2 ? '#757983' : '#6f737d', 9); } } });
}
export const pencil = (k, x, y, tilt = 0.55) => k.at(x, y, () => { const { g, line, dot } = k; g.rotate(tilt); line([[0, 0], [0, -14]], '#e7c9a0', 8); dot(0, 0, 2.5, '#2a2a30'); line([[0, -16], [0, -126]], '#e0a32e', 13); line([[3, -18], [3, -124]], '#c4871c', 3); line([[0, -130], [0, -140]], '#d98080', 13); });
/** 抽屉正面拉开。fill：里面有多少纸 */
export function drawer(k, open, fill, { low = false, paper = 0 } = {}) {
  const { g, box, line, at, shape } = k;
  box(-60, -60, 560, 960, '#3a271f'); box(-60, 400, 560, 460, '#7c5440'); box(-60, 384, 560, 20, '#a8785a', 3);
  for (let i = 0; i < 3; i++) { box(60, 420 + i * 90, 270, 78, '#8f6348', 5); box(172, 452 + i * 90, 46, 10, '#e8b04a', 5); }
  const y = low ? 600 : 420, o = ease(open) * 70;
  shape(() => { g.moveTo(60, y); g.lineTo(330, y); g.lineTo(330 + o * 0.3, y + o); g.lineTo(60 - o * 0.3, y + o); g.closePath(); }, '#2a1a14');
  const r = seeded(13); g.save(); shape(() => { g.moveTo(62, y - 40); g.lineTo(328, y - 40); g.lineTo(328 + o * 0.3, y + o); g.lineTo(62 - o * 0.3, y + o); g.closePath(); }); g.clip();
  if (open > 0.05) for (let i = 0; i < fill; i++) at(80 + r() * 230, y + o * (0.5 + r() * 0.5), () => { g.rotate(r() * 0.8 - 0.4); box(-34, -26, 68, 50, i % 3 ? '#f2ead9' : '#fbf7ee', 2); line([[-22, -12], [16, -12]], '#8c8a92', 2); line([[-22, -2], [6, -2]], '#8c8a92', 2); });
  if (paper) at(195, lerp(y - 120, y + o * 0.7, ease(paper)), () => { g.rotate(-0.06); box(-44, -32, 88, 62, '#ffffff', 2); line([[-28, -4], [26, -4]], '#5a5a66', 4); });
  g.restore();
  box(60 - o * 0.3, y + o, 270 + o * 0.6, 80, '#9a6c4f', 5); box(168, y + o + 32, 54, 11, '#e8b04a', 5);
}
const LAMPS = [[52, 46, 'tall'], [104, 22, 'flat'], [152, 34, 'clay'], [204, 54, 'tall'], [256, 24, 'flat'], [304, 36, 'wind'], [350, 48, 'tall']];
/** 一排形状不同的灯，从第一盏点起。n：点到第几盏 */
export function lampRow(k, now, n, y = 640) {
  const { g, poly, box, glow, shape, line, dot } = k;
  box(-60, -60, 560, 960, '#100b22'); for (const [a, b] of [[y, '#4b3f70'], [y + 34, '#3f3561'], [y + 70, '#342b53']]) box(-60, a, 560, 120, b);
  LAMPS.forEach(([x, h, kind], i) => {
    const on = cl(n - i), col = ['#c08a5a', '#b8863a', '#a8643f'][i % 3];
    if (kind === 'flat') shape(() => { g.moveTo(x - 24, y - 14); g.lineTo(x + 24, y - 14); g.quadraticCurveTo(x + 14, y, x, y); g.quadraticCurveTo(x - 14, y, x - 24, y - 14); }, col); else { poly([[x - 13, y - h], [x + 13, y - h], [x + 5, y - h + 12], [x - 5, y - h + 12]], col); box(x - 3, y - h + 10, 6, h - 12, col); box(x - 12, y - 6, 24, 6, col, 2); }
    if (!on) return;
    const top = kind === 'flat' ? y - 14 : y - h, tall = kind === 'tall' ? 44 : kind === 'flat' ? 24 : 32, wide = kind === 'tall' ? 8 : kind === 'flat' ? 17 : 12, lean = kind === 'wind' ? 16 + Math.sin(now * 7) * 4 : Math.sin(now * 5 + i) * 2;
    glow(x, top - 14, 92, 0.55 * on); for (const [q, f] of [[1, '#ff9f43'], [0.58, '#ffe9b8']]) shape(() => { g.moveTo(x + lean, top - tall * on * q); g.quadraticCurveTo(x + wide * q * 1.5 + lean * 0.4, top - tall * 0.3 * q, x, top); g.quadraticCurveTo(x - wide * q * 1.5 + lean * 0.4, top - tall * 0.3 * q, x + lean, top - tall * on * q); }, f);
  });
  const i = Math.floor(n), q = n - i; if (i > 0 && i < LAMPS.length && q > 0 && q < 0.98) { const a = LAMPS[i - 1], b = LAMPS[i], x = lerp(a[0], b[0], ease(q)), yy = y - 70 - Math.sin(q * Math.PI) * 26; line([[x, yy], [x - 16, yy - 30]], '#d9c39a', 4); k.flame(x, yy + 4, 14, now); dot(x, yy, 2, '#fff'); }
}
/** 树林的早上 */
export function grove(k, now, { dim = 0, leaf = 0 } = {}) {
  const { g, box, line, shape, glow, dot, at } = k;
  k.sky('#7fae8f', '#bcd9a4', '#f3ecc0', 600); glow(300, 250, 320, 0.7, '255,244,190');
  for (const [x, w, col] of [[-30, 26, '#6f9a78'], [70, 20, '#7aa581'], [170, 18, '#86b08b'], [262, 22, '#7aa581'], [400, 26, '#6f9a78'], [470, 20, '#7aa581']]) box(x, 160, w, 440, col);
  shape(() => { g.moveTo(-200, 590); g.quadraticCurveTo(180, 560, 600, 594); g.lineTo(600, 900); g.lineTo(-200, 900); g.closePath(); }, '#6c9a55'); shape(() => { g.moveTo(-200, 660); g.quadraticCurveTo(200, 636, 600, 664); g.lineTo(600, 900); g.lineTo(-200, 900); g.closePath(); }, '#5d8a4b');
  box(306, 180, 44, 440, '#5a4130'); line([[328, 330], [250, 250]], '#5a4130', 16); line([[330, 300], [412, 226]], '#5a4130', 16); const r = seeded(21); for (let i = 0; i < 26; i++) dot(170 + r() * 320, 130 + r() * 150 + Math.sin(now * 0.8 + i) * 2, 30 + r() * 26, ['#3f6f46', '#4b7d4e', '#578a56'][i % 3]);
  for (let i = 0; i < 16; i++) { const x = r() * 520 - 60, y = 620 + r() * 120, q = 0.5 + 0.5 * Math.sin(now * 0.9 + i * 1.7); shape(() => g.ellipse(x, y, 20 + r() * 18, 5 + r() * 4, 0, 0, 7), `rgba(255,246,190,${(0.12 + q * 0.28).toFixed(3)})`); }
  for (let i = 0; i < leaf; i++) { const q = (now * 0.12 + i / leaf) % 1; at(120 + i * 60 + Math.sin(now + i) * 22, 280 + q * 400, () => { g.rotate(now + i); shape(() => g.ellipse(0, 0, 7, 3.4, 0, 0, 7), '#d9c25a'); }); }
  if (dim) box(-300, -100, 1000, 1100, `rgba(18,20,40,${dim})`);
}
export function deer(k, x, y, z, up = 0, flip = 1) {
  const { g, shape, line, dot, at } = k, c = '#b07a4a';
  at(x, y, () => { for (const a of [-20, -13, 14, 21]) line([[a, -34], [a, 0]], '#8f6038', 5); shape(() => g.ellipse(0, -42, 30, 15, 0, 0, 7), c); for (const [a, b] of [[-12, -46], [0, -50], [10, -44]]) dot(a, b, 2.4, '#f2e2c0'); const hx = lerp(40, 38, up), hy = lerp(-14, -84, up); line([[24, -46], [hx - 4, hy + 4]], c, 9); line([[hx - 4, hy], [hx + 11, hy + 5]], c, 10); line([[hx - 6, hy - 4], [hx - 12, hy - 14]], c, 5); line([[-29, -46], [-35, -38]], '#f2e2c0', 5); }, z * flip, z);
}
/** 坐着的比丘：土黄色的衣服。back：背对我们（佛陀只画背影） */
export function monk(k, x, y, { z = 1, back = false, ease: loose = 0, nod = 0, old = 0 } = {}) {
  const { g, shape, dot, box, line, at } = k, sk = old ? '#8f5f3f' : '#a06a45', robe = back ? '#dda83f' : '#cf9838';
  at(x, y, () => {
    shape(() => { g.moveTo(-44, 0); g.quadraticCurveTo(-46, -20, -20, -24); g.lineTo(20, -24); g.quadraticCurveTo(46, -20, 44, 0); g.closePath(); }, mix(robe, '#5a3414', 0.22));
    const sh = lerp(-76, -71, loose); shape(() => { g.moveTo(-24, sh); g.quadraticCurveTo(0, sh - 9, 24, sh); g.lineTo(28, -12); g.lineTo(-28, -12); g.closePath(); }, robe);
    if (!back) { shape(() => { g.moveTo(8, sh - 3); g.lineTo(24, sh); g.lineTo(26, sh + 24); g.closePath(); }, sk); line([[-22, sh + 6], [-28, -34], [-4, -20]], robe, 11); line([[23, sh + 6], [28, -34], [5, -20]], sk, 9); } else line([[-20, sh + 4], [22, -22]], mix(robe, '#5a3414', 0.3), 3);
    g.translate(0, sh - 20 + nod * 4); box(-5, 9, 10, 12, sk); dot(0, 0, 16, sk); if (old) line([[-7, 10], [7, 10]], '#d8d2c6', 3); if (back) { dot(-16, 2, 3, sk); dot(16, 2, 3, sk); }
  }, z);
}
/** 树下那个人：只有背影和光 */
export function teacher(k, now, x = 250, y = 722, z = 1.25) { k.glow(x, y - 70 * z, 150 * z, 0.5 + 0.06 * Math.sin(now), '255,240,170'); monk(k, x, y, { z, back: true }); }
/** 林未坐在草地上（坐着没有台阶） */
export function weiFloor(k, c, x, y, o = {}) { c.wei(x, y + 20, { sit: 1, floor: 1, ...o }); }
export { cl, ease, lerp, mix, ramp, seeded };
