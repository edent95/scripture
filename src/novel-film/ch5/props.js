// 从 door-80-app src/film/ch5/props.js 同步，不要在这里改。《第八十扇门》保留所有权利，不在本站 CC BY 4.0 之内。
import { cl, lerp, mix, seeded } from '../math.js';
import { SKIN } from '../kit.js';

// 第五章自己的布景和人。都没有五官；古代的人穿长衣、头上一个髻。坐标是 390×780 的画板
const HAIR = '#221a1c';

/** 一个站着（或弯腰）的大人。robe：古代长衣；white：白头发；bow 0–1 上身往前弯；sob 头一点一点 */
export function person(k, x, y, { z = 1, flip = 1, body = '#6a7a9a', legs = '#39405a', hair = HAIR, skin = '#d49c74', robe = 0, bow = 0, walk = 0, arm = 0, sob = 0, knot = 0, fold = 0 } = {}) {
  const { g, shape, box, dot, line } = k;
  k.at(x, y, () => {
    const sw = walk ? Math.sin(walk * 7) * 10 : 0;
    if (robe) {
      for (const s of [-1, 1]) box(s * 9 - 8 + (walk ? sw * s * 0.5 : 0), -6, 18, 6, '#2a2026', 3);
      shape(() => { g.moveTo(-20, -70); g.lineTo(20, -70); g.lineTo(26 + sw * 0.3, -4); g.lineTo(-26 - sw * 0.3, -4); g.closePath(); }, mix(body, '#000000', 0.12));
    } else for (const s of [-1, 1]) { line([[s * 8, -72], [s * 8 + sw * s, -6]], legs, 15); box(s * 8 + sw * s - 8, -7, 18, 6, '#2a2026', 3); }
    g.save(); g.translate(0, -68); g.rotate(bow * 0.95); g.translate(0, 68);
    shape(() => { g.moveTo(-24, -140); g.quadraticCurveTo(0, -150, 24, -140); g.lineTo(21, -66); g.lineTo(-21, -66); g.closePath(); }, body);
    if (fold) { line([[-22, -132], [-26, -104], [16, -100]], body, 12); line([[22, -132], [26, -108], [-14, -104]], mix(body, '#000000', 0.15), 12); }
    else { line([[-22, -134], [-28 - arm * 6, -100 - arm * 30], [-22 - arm * 10, -76 - arm * 60]], body, 12); line([[22, -134], [28 + arm * 22, -102 - arm * 18], [20 + arm * 46, -78 - arm * 34]], body, 12); dot(20 + arm * 46, -76 - arm * 34, 6, skin); }
    g.translate(0, -158 + Math.abs(Math.sin(sob * 9)) * 3 * (sob ? 1 : 0)); box(-5, 8, 10, 12, skin); dot(0, 0, 16, skin);
    shape(() => { g.moveTo(-17, 4); g.quadraticCurveTo(-19, -19, 0, -19); g.quadraticCurveTo(19, -19, 17, 4); g.quadraticCurveTo(8, -8, 0, -8); g.quadraticCurveTo(-8, -8, -17, 4); }, hair);
    if (knot) dot(0, -20, 7, hair);
    g.restore();
  }, z * flip, z);
}
/** 坐着的大人（椅子上、凳子上） */
export function seated(k, x, y, { z = 1, body = '#6a7a9a', hair = HAIR, skin = '#d49c74', cup = 0, lean = 0, flip = 1 } = {}) {
  const { g, shape, box, dot, line } = k;
  k.at(x, y, () => {
    for (const s of [-1, 1]) { line([[s * 8, -44], [s * 8 + 20, -44], [s * 8 + 20, -4]], '#39405a', 13); box(s * 8 + 12, -6, 18, 6, '#2a2026', 3); }
    g.save(); g.translate(0, -44); g.rotate(lean * 0.4); g.translate(0, 44);
    shape(() => { g.moveTo(-20, -112); g.quadraticCurveTo(0, -120, 20, -112); g.lineTo(18, -42); g.lineTo(-18, -42); g.closePath(); }, body);
    line([[18, -106], [28, -78], [36, -66 - cup * 30]], body, 11); if (cup) box(30, -80 - cup * 30, 14, 14, '#fbf5ea', 3);
    g.translate(0, -128); box(-5, 8, 10, 10, skin); dot(0, 0, 14, skin);
    shape(() => { g.moveTo(-15, 3); g.quadraticCurveTo(-17, -17, 0, -17); g.quadraticCurveTo(17, -17, 15, 3); g.quadraticCurveTo(6, -7, -15, 3); }, hair);
    g.restore();
  }, z * flip, z);
}
/** 伏在地上哭的老人：白头发，一只手拍地。pat 秒数 */
export function prostrate(k, x, y, { z = 1, pat = 0, body = '#c9c0ad', still = 0 } = {}) {
  const { g, shape, dot, line } = k, up = still ? 0 : Math.max(0, Math.sin(pat * 4)) * 26;
  k.at(x, y, () => {
    shape(() => { g.moveTo(-58, 0); g.quadraticCurveTo(-56, -52, 0, -50); g.quadraticCurveTo(30, -48, 40, -14); g.lineTo(40, 0); g.closePath(); }, body);
    dot(54, -12, 15, '#e8e4dc'); dot(56, -6, 12, '#c98f68');
    line([[28, -34], [64 + up * 0.3, -10 - up], [80, -4 - up]], body, 11); dot(82, -4 - up, 6, '#c98f68');
  }, z);
}
/** 席子和上面盖着布的人（老聃）。只看得到布的形状 */
export function mat(k, x, y, z = 1) {
  const { g, shape, box, line } = k;
  k.at(x, y, () => {
    box(-110, -16, 220, 30, '#b59a62', 4); for (let i = -100; i < 110; i += 14) line([[i, -14], [i, 12]], '#9c824e', 2);
    shape(() => { g.moveTo(-96, -10); g.quadraticCurveTo(-96, -34, -72, -34); g.quadraticCurveTo(-50, -26, -30, -30); g.quadraticCurveTo(10, -24, 40, -28); g.quadraticCurveTo(70, -36, 88, -26); g.quadraticCurveTo(100, -16, 96, -8); g.closePath(); }, '#ece6da');
  }, z);
}
/** 黄昏的院子：一间屋，门开着，里面点着灯。dark 0–1 天再暗一点；out 0–1 院门口那一段（镜头往左） */
export function yard(k, now, { dark = 0 } = {}) {
  const { g, box, shape, line, glow, dot } = k;
  k.sky(mix('#2a2240', '#140f22', dark), mix('#6a4a5a', '#3a2a40', dark), mix('#c98a5a', '#6a4a4a', dark), 600);
  for (let i = 0; i < 10 * dark; i++) { const r = seeded(i + 4); dot(r() * 420 - 20, r() * 260, 1.2, 'rgba(255,255,255,.6)'); }
  shape(() => { g.moveTo(90, 430); g.lineTo(300, 340); g.lineTo(520, 430); g.closePath(); }, mix('#3b2d40', '#271d2c', dark));
  box(110, 426, 420, 280, mix('#5a4652', '#3a2c36', dark)); box(190, 520, 130, 186, '#120d16'); glow(255, 640, 170, 0.5 - 0.15 * dark);
  box(-60, 420, 150, 16, mix('#6a5560', '#43363e', dark), 3); box(-60, 436, 150, 270, mix('#5e4a54', '#3a2e36', dark)); box(28, 520, 64, 186, '#1a1218');
  box(-60, 704, 620, 220, mix('#7a6050', '#4a3a34', dark)); for (let i = 0; i < 9; i++) line([[-40 + i * 60, 740 + (i % 3) * 12], [-10 + i * 60, 740 + (i % 3) * 12]], mix('#6a5244', '#3e302a', dark), 3);
  box(186, 700, 138, 8, '#2a2026', 2);
}
/** 屋里：席子、哭的人。pat 秒数 */
export function hall(k, now, { pat = 0, young = 1 } = {}) {
  const { box, glow, line } = k;
  box(-60, -60, 560, 960, '#3a2c32'); box(-60, 640, 560, 300, '#5a4538'); for (let x = -40; x < 480; x += 64) line([[x, 640], [x - 40, 900]], '#4e3c31', 2);
  for (const x of [60, 330]) { box(x - 3, 470, 6, 60, '#2a1e1e'); k.flame(x, 470, 20, now + x); glow(x, 462, 120, 0.5); }
  mat(k, 250, 640, 1.05);
  prostrate(k, 80, 716, { pat });
  if (young) person(k, 330, 760, { z: 0.86, body: '#8f8a7a', robe: 1, knot: 1, bow: 0.2, sob: now, fold: 1 });
}
/** 秦失：灰扑扑的长衣、白头发 */
export const qin = (k, x, y, o = {}) => person(k, x, y, { body: '#8a8478', hair: '#e8e4dc', robe: 1, knot: 1, skin: '#c98f68', ...o });
/** 学生：年轻、眼睛肿（只能靠低头看出来） */
export const student = (k, x, y, o = {}) => person(k, x, y, { body: '#a08a6a', robe: 1, knot: 1, z: 0.92, skin: '#c98f68', ...o });
/** 哭一声：从人头上散开一圈 */
export function cry(k, x, y, q) { if (q <= 0 || q >= 1) return; k.fade(1 - q, () => k.shape(() => k.g.ellipse(x, y, 14 + q * 70, 6 + q * 28, 0, 0, 7), null, '#f3e6c8', 3)); }
/** 家里客厅：阿嬷的照片、香、桌子、杯子 */
export function home(k, now, { smoke = 1, cups = 16, bowls = 3 } = {}) {
  const { g, box, line, shape, glow, dot } = k;
  box(-60, -60, 560, 760, '#c9b59a'); for (let x = -40; x < 480; x += 52) line([[x, -60], [x, 700]], '#bda789', 2);
  box(-60, 700, 560, 240, '#8a5a40'); for (let x = -40; x < 480; x += 70) line([[x, 700], [x - 40, 900]], '#7a4c34', 2);
  box(140, 300, 110, 140, '#4a3428', 4); box(150, 310, 90, 120, '#e8dcc4', 2); dot(195, 352, 22, '#cfcbd6'); box(170, 370, 50, 56, '#b55a7a', 10);
  box(110, 446, 170, 70, '#7a2e2a', 4); box(178, 430, 34, 20, '#b8862a', 4);
  for (const a of [-8, 0, 8]) { line([[195 + a, 430], [195 + a, 400]], '#8a3a2a', 2); dot(195 + a, 400, 2.5, '#ff7a3c'); }
  if (smoke) for (let i = 0; i < 4; i++) { const q = (now * 0.25 + i / 4) % 1; k.fade(Math.sin(q * Math.PI) * 0.4 * smoke, () => shape(() => { const x = 195 + Math.sin(q * 6 + i) * 14, yy = 396 - q * 150; g.moveTo(x, yy); g.quadraticCurveTo(x + 12, yy - 16, x, yy - 30); }, null, '#ffffff', 3)); }
  glow(195, 400, 140, 0.25);
  box(-20, 640, 430, 16, '#6b4b3a', 3); for (const x of [0, 380]) box(x, 656, 12, 50, '#5a3e30');
  for (let i = 0; i < Math.min(cups, 10); i++) box(10 + i * 38, 622, 16, 18, '#fbf5ea', 3);
  for (let i = 0; i < bowls; i++) k.shape(() => k.g.ellipse(330 + i * 22, 630, 12, 8, 0, 0, 7), '#e9e4f5');
}
/** 一排柴，火从一根传到下一根。n：烧到第几根（小数） */
export function fireRow(k, now, n) {
  const { box, glow, at, g } = k;
  box(-60, -60, 560, 960, '#160f18'); box(-60, 640, 560, 300, '#241a20');
  const xs = [40, 102, 164, 226, 288, 350];
  xs.forEach((x, i) => {
    const burnt = cl(n - i - 1), lit = cl(n - i) * (1 - burnt);
    at(x, 650, () => { g.rotate(i % 2 ? -0.12 : 0.1); box(-26, -6, 52, 12, mix('#6a4a32', '#2a1f1c', burnt), 4); });
    if (burnt > 0.2) k.fade(burnt, () => { for (let j = 0; j < 4; j++) k.dot(x - 14 + j * 9, 652, 2.5, '#ff7a3c'); });
    if (lit > 0.02) { glow(x, 620, 110, 0.6 * lit); k.flame(x, 646, 46 * lit, now + i, '#ff9f43'); k.flame(x, 646, 26 * lit, now + i + 1, '#ffe9b8'); }
  });
}
/** 后巷：后门、香茅。dusk 0–1；wet 土湿了多少；bucket 有没有桶 */
export function alley(k, now, { dusk = 0, wet = 0, bucket = 0, sky = null } = {}) {
  const { g, box, line, shape, glow } = k;
  k.sky(sky?.[0] ?? mix('#e5a86a', '#3a3050', dusk), sky?.[1] ?? mix('#f0c890', '#7a5a6a', dusk), mix('#f6e2bd', '#c98a5a', dusk), 600);
  box(-60, 330, 250, 380, mix('#a89a8a', '#5a5058', dusk)); box(40, 470, 92, 236, mix('#4a3a30', '#2a2026', dusk)); glow(86, 560, 140, 0.25 * dusk);
  box(190, 380, 300, 330, mix('#988a7c', '#4e4650', dusk)); for (let y = 400; y < 700; y += 40) line([[190, y], [490, y]], mix('#8a7c70', '#463e48', dusk), 2);
  box(-60, 700, 620, 220, mix('#7a6a5a', '#3e3438', dusk));
  shape(() => g.ellipse(270, 712, 80, 16, 0, 0, 7), mix('#6a4a32', '#3a2618', cl(wet)));
  for (let i = 0; i < 22; i++) { const x = 210 + (i * 37) % 120, h = 120 + (i * 53) % 90, sway = Math.sin(now * 1.3 + i) * 6; shape(() => { g.moveTo(x, 712); g.quadraticCurveTo(x + sway * 0.5 + (i % 2 ? 10 : -10), 712 - h * 0.6, x + sway + (i % 2 ? 26 : -26), 712 - h); }, null, i % 3 ? '#6f9a4a' : '#8ab05a', 5); }
  if (bucket) { box(130, 662, 46, 48, '#3f7aa8', 6); box(126, 656, 54, 8, '#2f6a98', 3); box(134, 664, 38, 8, '#a9d8f5', 3); }
}
/** 水瓢倒水：从 (x,y) 流到土上。a 0–1 */
export function pour(k, x, y, a, now) {
  const { g, box, line } = k;
  k.at(x, y, () => { g.rotate(-0.4 - a * 0.6); box(-18, -10, 36, 20, '#e0a32e', 8); line([[16, 0], [52, 0]], '#c4871c', 6); });
  if (a > 0.3) for (let i = 0; i < 6; i++) { const q = (now * 2.2 + i / 6) % 1; k.dot(x - 14 + Math.sin(i) * 3, y + 10 + q * (712 - y - 10), 3, 'rgba(169,216,245,.8)'); }
}
/** 行李箱 */
export const suitcase = (k, x, y) => { k.box(x, y - 70, 50, 70, '#5a6a8a', 6); k.box(x + 18, y - 82, 14, 14, '#3a4a6a', 3); k.dot(x + 8, y + 2, 5, '#20242c'); k.dot(x + 42, y + 2, 5, '#20242c'); };
export { cl, lerp, SKIN };
