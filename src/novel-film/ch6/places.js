// 从 door-80-app src/film/ch6/places.js 同步，不要在这里改。《第八十扇门》保留所有权利，不在本站 CC BY 4.0 之内。
import { ease, lerp, mix, seeded } from '../math.js';

const SKIN_OLD = '#e7b48c';

// 第六章的布景：家里的客厅、后巷、厨房的柜子、铁罐和香菇、空地、店里那扇没关好的门、照片
/** 客厅：左边阿嬷的照片和香，右边阿嬷房间的门，门口立着姑姑的行李箱 */
export function home(k, now, { incense = 1, smoke = 1, door = 0, case: suit = 1, pillow = 0, night = 0 } = {}) {
  const { g, box, line, dot, glow, shape } = k;
  box(-60, -60, 560, 760, '#2f6670'); for (let x = -40; x < 460; x += 44) line([[x, 380], [x, 700]], '#3b7680', 2);
  box(-60, 700, 560, 260, '#7c4f38'); for (let x = -40; x < 460; x += 70) line([[x, 700], [x - 50, 860]], '#6b4230', 2);
  // 照片、香炉
  box(28, 540, 120, 14, '#6b4b3a', 3); box(40, 554, 8, 146, '#5a3c2e'); box(128, 554, 8, 146, '#5a3c2e');
  k.at(0, -56, () => { box(52, 450, 72, 88, '#3a2a22', 4); box(58, 456, 60, 76, '#d9cbb6', 2); dot(88, 484, 13, SKIN_OLD); shape(() => { g.moveTo(74, 482); g.quadraticCurveTo(76, 466, 88, 466); g.quadraticCurveTo(102, 466, 103, 480); g.quadraticCurveTo(94, 472, 82, 476); g.closePath(); }, '#cfcbd6'); dot(73, 476, 6, '#bdb8c8'); box(72, 500, 32, 32, '#b55a7a', 6); });
  box(76, 530, 24, 12, '#a33e3a', 3);
  if (incense) for (const i of [-1, 0, 1]) { const x = 88 + i * 6, top = 498 + 22 * (1 - incense); line([[x, 530], [x + i * 2, top]], '#c2936a', 2); dot(x + i * 2, top, 2.4, '#ff7a3c'); glow(x + i * 2, top, 10, 0.8, '255,120,60');
    if (smoke) for (let j = 0; j < 3; j++) { const q = (now * 0.3 + j / 3 + i * 0.13) % 1; k.fade(Math.sin(q * Math.PI) * 0.4 * smoke, () => shape(() => { const y = top - q * 90; g.moveTo(x + i * 2, y); g.quadraticCurveTo(x + 8 + Math.sin(now + j) * 6, y - 14, x, y - 28); }, null, '#e9e4f5', 2.4)); } }
  // 阿嬷房间的门
  box(232, 450, 124, 252, '#4a3328', 3); box(238, 456, 112, 246, '#2a1a14');
  if (door < 1) k.at(238, 456, () => { g.scale(1 - 0.85 * ease(door), 1); box(0, 0, 112, 246, '#8f6348'); box(12, 16, 88, 90, '#a8785a', 3); box(12, 126, 88, 104, '#a8785a', 3); dot(98, 126, 4, '#e8b04a'); });
  if (door > 0) glow(294, 600, 160, 0.3 * door, '255,226,170');
  if (suit) { box(186, 612, 46, 90, '#a33e3a', 6); box(196, 602, 26, 12, '#3a2a22', 4); line([[209, 618], [209, 696]], '#7d2a28', 3); line([[209, 618], [209, 632]], '#f2ead9', 2); for (const a of [192, 226]) dot(a, 704, 4, '#20242c'); }
  if (pillow) { box(150, 682, 34, 20, '#f2ead9', 6); box(146, 694, 40, 8, '#d9cbb6', 3); }
  if (night) box(-60, -60, 560, 1000, `rgba(16,14,36,${night})`);
}
/** 后巷：一丛香茅，后门在左边 */
export function lane(k, now, { dusk = 1, wet = 0 } = {}) {
  const { g, box, line, shape } = k;
  k.sky(mix('#7fa6c9', '#2a2c50', dusk), mix('#e9c9a0', '#8a5a70', dusk), mix('#f3dcae', '#e0956a', dusk), 560);
  box(-60, 380, 560, 300, '#9c8f86'); for (let y = 400; y < 680; y += 28) line([[-60, y], [460, y]], '#8e817a', 2);
  box(-60, 680, 560, 260, '#6f6a66'); box(-60, 690, 560, 10, '#55504d');
  box(10, 470, 70, 210, '#3a2a22', 3); box(16, 476, 58, 204, '#5a3c2e'); k.glow(45, 580, 80, 0.25);
  const r = seeded(9);
  for (let i = 0; i < 34; i++) { const x = 250 + (r() - 0.5) * 70, l = 70 + r() * 110, a = (r() - 0.5) * 1.3 + Math.sin(now * 1.2 + i) * 0.03; shape(() => { g.moveTo(x - 4, 700); g.quadraticCurveTo(x + Math.sin(a) * l * 0.4, 700 - l * 0.6, x + Math.sin(a) * l, 700 - l * Math.cos(a)); g.lineTo(x + 4, 700); g.closePath(); }, ['#6e9a4a', '#80ab55', '#5d8a40'][i % 3]); }
  if (wet) shape(() => g.ellipse(250, 704, 52 * wet, 8 * wet, 0, 0, 7), 'rgba(40,30,30,.35)');
}

/** 厨房：最上面的柜子 open 0–1 */
export function cupboard(k, open = 0) {
  const { box, line, glow } = k;
  box(-60, -60, 560, 760, '#3f7f7c'); for (let y = 520; y < 700; y += 34) line([[-60, y], [500, y]], '#4b8c88', 2);
  box(-60, 700, 560, 260, '#b56f4c');
  box(100, 330, 240, 150, '#5a3c2e', 4); box(108, 338, 224, 134, '#2a1a14');
  k.at(108, 338, () => { k.g.scale(1 - 0.9 * ease(open), 1); box(0, 0, 112, 134, '#a8785a', 3); box(10, 12, 92, 110, '#b88a68', 3); });
  k.at(332, 338, () => { k.g.scale(1 - 0.9 * ease(open), 1); box(-112, 0, 112, 134, '#a8785a', 3); box(-102, 12, 92, 110, '#b88a68', 3); });
  if (open > 0.3) glow(220, 410, 110, 0.18 * open);
  box(264, 520, 200, 16, '#d9cbb6', 3); box(272, 536, 184, 164, '#8d6a52');
}
/** 椅子：左边 x */
export const chair = (k, x, y = 700) => { k.box(x, y - 74, 64, 10, '#a8785a', 3); for (const a of [x + 4, x + 52]) k.box(a, y - 64, 8, 64, '#8f6348'); k.box(x + 52, y - 140, 8, 70, '#8f6348'); };

/** 一袋香菇：小透明袋、橡皮筋、夹一张写了日期的小纸条（字不画出来，只画蓝色的笔迹） */
export function bag(k, x, y, rot = 0, z = 1) {
  const { g, box, dot, line, at } = k;
  at(x, y, () => { g.rotate(rot); box(-15, -10, 30, 20, 'rgba(235,240,245,.55)', 5); for (const [a, b] of [[-7, -2], [3, 2], [8, -4], [-2, 5]]) { dot(a, b, 4.5, '#6b4a32'); dot(a, b - 1.5, 2, '#8a6648'); } line([[-15, -6], [15, -6]], '#d7483c', 2); box(4, -16, 14, 10, '#fbf7ee', 1); line([[6, -12], [15, -12]], '#3b56a0', 1.4); }, z);
}
/** 饼干铁罐。lid 0 盖着 → 1 打开 */
export function tin(k, x, y, lid = 0, z = 1) {
  const { g, shape, box, dot, at } = k;
  at(x, y, () => {
    box(-60, -40, 120, 60, '#3b56a0', 10); box(-60, -12, 120, 6, '#e8b04a'); for (const a of [-36, 0, 36]) dot(a, 6, 5, '#e8b04a');
    if (lid < 0.5) shape(() => g.ellipse(0, -40, 60, 14, 0, 0, 7), '#4a68b5');
    else { shape(() => g.ellipse(0, -40, 60, 14, 0, 0, 7), '#22305c'); bag(k, -24, -44, -0.2); bag(k, 6, -48, 0.1); bag(k, 30, -42, 0.3); }
    if (lid > 0) at(lerp(0, 74, ease(lid)), lerp(-40, -96, ease(lid)), () => { g.rotate(0.6 * ease(lid)); shape(() => g.ellipse(0, 0, 62, 15, 0, 0, 7), '#4a68b5'); shape(() => g.ellipse(0, -3, 48, 10, 0, 0, 7), '#e8b04a'); });
  }, z);
}

/** 空地：白天，人很多。story 0–1 上面那块淡光（故事的影子在那里演） */
export function field(k, now, { story = 1 } = {}) {
  const { g, box, shape, glow } = k;
  k.sky('#f1d7a3', '#f6e4bd', '#e9cf9a', 560);
  for (const [x, w] of [[-40, 120], [300, 150]]) shape(() => { g.moveTo(x, 540); g.quadraticCurveTo(x + w / 2, 470, x + w, 540); g.closePath(); }, '#d9b98a');
  box(-60, 540, 560, 400, '#c9a46c'); const r = seeded(14); for (let i = 0; i < 26; i++) box(r() * 460 - 40, 560 + r() * 200, 10 + r() * 16, 3, '#b8925c', 2);
  glow(195, 380, 250, 0.45 * story, '255,248,226');
  if (story > 0) k.fade(story, () => shape(() => g.ellipse(195, 478, 170, 5, 0, 0, 7), 'rgba(64,40,32,.16)')); // 影子戏的地面
}
/** 坐在中间的人面前的吃的 */
export const food = (k) => { for (const [x, y] of [[150, 690], [214, 700], [262, 688]]) { k.shape(() => k.g.ellipse(x, y, 20, 6, 0, 0, 7), '#8a6a4a'); k.shape(() => k.g.ellipse(x, y - 5, 11, 6, 0, 0, 7), '#d9a55a'); } };

/** 故事里那间大屋（影子戏）：窗里有光，lights 0–1；music 音符往上飘 */
export function bigHouse(k, now, x, y, { lights = 1, music = 0 } = {}) {
  const { g, box, shape, line, dot, glow } = k, c = 'rgba(64,40,32,.55)';
  box(x, y - 70, 110, 70, c); shape(() => { g.moveTo(x - 10, y - 70); g.lineTo(x + 55, y - 104); g.lineTo(x + 120, y - 70); g.closePath(); }, c);
  for (const a of [x + 14, x + 76]) { box(a, y - 56, 20, 20, `rgba(255,214,140,${(0.8 * lights).toFixed(3)})`); glow(a + 10, y - 46, 30, 0.5 * lights); }
  box(x + 44, y - 40, 22, 40, `rgba(255,214,140,${(0.7 * lights).toFixed(3)})`);
  if (music) for (let i = 0; i < 3; i++) { const q = (now * 0.35 + i / 3) % 1, nx = x + 30 + i * 26 + Math.sin(now * 2 + i) * 6, ny = y - 110 - q * 70; k.fade(Math.sin(q * Math.PI) * music, () => { dot(nx, ny, 4, c); line([[nx + 3.5, ny], [nx + 3.5, ny - 16], [nx + 10, ny - 12]], c, 2); }); }
}

/** 店里那扇很旧的木门，留着一条缝，光漏出来。gap 0–1；plate 门上的牌子（不写字，只画两道） */
export function oldDoor(k, x, y, { gap = 0.3, w = 104, h = 210, now = 0 } = {}) {
  const { box, line, glow } = k;
  box(x - 8, y - h - 8, w + 16, h + 8, '#241712', 3); box(x, y - h, w, h, '#fff0c4');
  glow(x + w, y - h / 2, 120 + Math.sin(now * 1.3) * 6, 0.35 + 0.4 * gap, '255,236,180');
  const shut = w * (1 - 0.14 * gap); box(x, y - h, shut, h, '#6b4b34'); for (let i = 1; i < 5; i++) line([[x + (shut / 5) * i, y - h + 4], [x + (shut / 5) * i, y - 4]], '#5a3c2a', 3);
  for (const q of [0.2, 0.8]) { box(x - 4, y - h * q - 7, 22, 14, '#2d2a2a', 2); }
  box(x + w / 2 - 22, y - h - 36, 44, 22, '#c2936a', 2); line([[x + w / 2 - 14, y - h - 28], [x + w / 2 + 14, y - h - 28]], '#4a2f1f', 3); line([[x + w / 2 - 14, y - h - 20], [x + w / 2 + 6, y - h - 20]], '#4a2f1f', 3);
}

/** 阿嬷年轻时的照片。flip 0 正面 → 1 背面（白的） */
export function photo(k, x, y, flip = 0, z = 1) {
  const { g, box, line, dot, shape, at, arch } = k, sx = Math.cos(Math.PI * Math.min(1, flip));
  at(x, y, () => {
    g.scale(Math.max(0.02, Math.abs(sx)), 1);
    box(-112, -80, 230, 168, 'rgba(0,0,0,.25)', 4); box(-116, -86, 232, 172, '#f4efe4', 4);
    if (sx < 0) return; // 背面：什么都没有
    box(-104, -74, 208, 148, '#c9b48e');
    for (const a of [-104, 54]) { box(a, -74, 50, 148, '#b39a72'); arch(a + 8, -50, 34, 124, '#9e8662'); }
    box(-54, -74, 108, 20, '#a68e68'); // 店门上面空着，没有招牌
    box(-46, -40, 92, 114, '#7d6646'); line([[0, -40], [0, 74]], '#6b5638', 2);
    // 年轻的阿嬷，黑头发
    for (const s of [-1, 1]) line([[s * 6, 30], [s * 6, 66]], '#5a4630', 9);
    shape(() => { g.moveTo(-14, -14); g.quadraticCurveTo(0, -20, 14, -14); g.lineTo(18, 36); g.lineTo(-18, 36); g.closePath(); }, '#9a7a62');
    dot(0, -28, 12, '#d9b896'); shape(() => { g.moveTo(-13, -26); g.quadraticCurveTo(-14, -42, 0, -42); g.quadraticCurveTo(14, -42, 13, -26); g.quadraticCurveTo(4, -34, -13, -26); }, '#2a2018'); dot(-12, -36, 6, '#2a2018');
  }, z);
}
