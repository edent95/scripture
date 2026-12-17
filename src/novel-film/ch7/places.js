// 从 door-80-app src/film/ch7/places.js 同步，不要在这里改。《第八十扇门》保留所有权利，不在本站 CC BY 4.0 之内。
import { cl, lerp, mix, seeded } from '../math.js';

// 第七章的布景：街口的杂货店和空地上的旧车、厨房、红门、门后面坐满人的地方、故事里那间旧房子和牛车、路口的红绿灯、走廊、数学簿上的路线。
// 坐标是 390×780 的画板，背景画到 -300…700，拉远不露边。

/** 一辆旧车（侧面，车头朝左）。paper：车窗上贴的纸 */
export function oldCar(k, x, y, col, paper = 1) {
  const { g, box, shape, dot } = k;
  shape(() => { g.moveTo(x - 46, y - 44); g.lineTo(x - 30, y - 72); g.lineTo(x + 32, y - 72); g.lineTo(x + 50, y - 44); g.closePath(); }, mix(col, '#000000', 0.12));
  box(x - 26, y - 68, 26, 22, '#b9cfd6', 2); box(x + 4, y - 68, 26, 22, '#b9cfd6', 2);
  if (paper) box(x + 8, y - 64, 16, 13, '#fbf7ee', 1);
  box(x - 74, y - 46, 148, 32, col, 9); box(x - 74, y - 30, 148, 4, mix(col, '#000000', 0.2));
  for (const a of [-44, 44]) { dot(x + a, y - 13, 13, '#20242c'); dot(x + a, y - 13, 5, '#8a857c'); }
}
/** 车窗上的硬纸板：粗的两道（不写字），下面一排小的是号码。a 显出来，num 号码 */
export function cardboard(k, x, y, a = 1, num = 1) {
  k.fade(a, () => k.at(x, y, () => {
    const { g, box, line } = k; g.rotate(-0.05);
    box(-22, -18, 44, 36, '#c9a46c', 2);
    line([[-14, -9], [-2, -9]], '#2c3a7a', 4); line([[3, -10], [15, -8]], '#2c3a7a', 4);
    k.fade(num, () => { for (let i = 0; i < 6; i++) line([[-15 + i * 5.4, 7], [-12 + i * 5.4, 9]], '#2c3a7a', 2); });
  }));
}
/** 街口：左边杂货店，右边空地停着一排旧车。cam 往右看多少；over 在同一个坐标里画（车、人） */
export function lot(k, now, cam = 0, over) {
  const { g, box, line, shape, dot } = k;
  k.sky('#8fc3dc', '#c6dfe0', '#f6e2bd', 600);
  box(-300, 706, 1200, 300, '#8d8a86');
  g.save(); g.translate(-cam, 0);
  // 杂货店
  box(-260, 410, 420, 300, '#e5c98f'); box(-266, 398, 432, 14, '#fbf5ea');
  for (let i = 0; i < 12; i++) shape(() => { const x = -250 + i * 34; g.moveTo(x, 470); g.lineTo(x + 34, 470); g.lineTo(x + 40, 506); g.lineTo(x + 6, 506); g.closePath(); }, i % 2 ? '#fbf5ea' : '#c23b2e');
  box(-230, 520, 370, 186, '#5a3c2e');
  for (const y of [560, 610, 660]) { box(-222, y, 354, 6, '#8f6348'); const r = seeded(y); for (let i = 0; i < 14; i++) box(-216 + i * 25, y - 18 - r() * 10, 16, 18 + r() * 10, ['#d7483c', '#3b56a0', '#e8b04a', '#5d8a40'][i % 4], 2); }
  // 空地
  box(160, 520, 1100, 190, '#9cb38c'); const r = seeded(3); for (let i = 0; i < 40; i++) dot(170 + r() * 1080, 520 + r() * 20, 18 + r() * 20, ['#6f9a5a', '#7aa565', '#86b070'][i % 3]);
  box(160, 600, 1100, 110, '#b9a46a'); for (let i = 0; i < 50; i++) { const x = 170 + r() * 1080, y = 610 + r() * 90; line([[x, y], [x - 3, y - 8]], '#8f8a4a', 2); line([[x + 4, y], [x + 6, y - 7]], '#8f8a4a', 2); }
  over?.();
  g.restore();
  for (let i = 0; i < 12; i++) { const x = -260 + i * 90 - (cam % 90); line([[x, 752], [x + 44, 752]], '#e9e4d8', 4); }
}

/** 厨房：左边窗，右边阿嬷房间的门（crack 0–1 开着的缝，里面亮着）。night 晚上 */
export function kitchen(k, now, { night = 0, crack = 0, dawn = 0 } = {}) {
  const { g, box, line, arch } = k;
  box(-300, -100, 1000, 820, '#3f7f7c'); for (let y = 400; y < 700; y += 34) line([[-300, y], [700, y]], '#4b8c88', 2);
  box(-300, 700, 1000, 300, '#b56f4c'); for (let x = -260; x < 700; x += 70) line([[x, 700], [x - 50, 900]], '#a2603f', 2);
  arch(-20, 400, 120, 160, night ? '#0d1830' : mix('#bfe0ee', '#f3d6a8', dawn)); line([[40, 400], [40, 560]], '#e9dccb', 4); line([[-20, 480], [100, 480]], '#e9dccb', 4); box(-30, 558, 140, 10, '#e9dccb', 3);
  // 阿嬷房间的门
  box(296, 446, 132, 258, '#4a3328', 3); box(302, 452, 120, 248, '#ffe2a8');
  const leaf = 120 * (1 - 0.5 * crack);
  k.at(302, 452, () => { box(0, 0, leaf, 248, '#8f6348'); box(12, 16, leaf - 24, 92, '#a8785a', 3); box(12, 126, leaf - 24, 104, '#a8785a', 3); });
  if (crack > 0) k.glow(302 + leaf + 6, 600, 120, 0.4 * cl(crack * 3), '255,226,170');
  line([[195, -100], [195, 300]], '#20333a', 3); k.shape(() => { g.moveTo(165, 326); g.quadraticCurveTo(195, 284, 225, 326); g.closePath(); }, '#d7483c'); k.glow(195, 380, 300, 0.3, '255,214,140');
  if (night) box(-300, -100, 1000, 1100, `rgba(20,14,40,${night})`);
}
/** 饭桌（侧面），中间 x，脚在 y */
export function table(k, x = 195, y = 760) {
  const { box } = k; box(x - 84, y - 106, 168, 12, '#8f6348', 4); box(x - 74, y - 94, 10, 94, '#7b5a45'); box(x + 64, y - 94, 10, 94, '#7b5a45');
}
/** 椅子（侧面）。back：靠背在哪一边（-1 左） */
export function chair(k, x, y, seat, back = -1) {
  const { box } = k; box(x - 26, seat, 52, 9, '#a8785a', 3); for (const a of [-22, 16]) box(x + a, seat + 9, 7, y - seat - 9, '#8f6348'); box(x + back * 24 - 4, seat - 70, 8, 72, '#8f6348');
}
/** 咖啡乌：hot 冒烟（用 now） */
export function coffee(k, x, y, hot = 0, now = 0) {
  const { g, box, shape } = k;
  box(x - 11, y - 20, 22, 20, '#fbf5ea', 4); shape(() => g.ellipse(x, y - 20, 11, 3.5, 0, 0, 7), '#3a2018'); shape(() => g.arc(x + 12, y - 11, 5, -1.4, 1.4), null, '#fbf5ea', 3);
  if (hot) for (let i = 0; i < 2; i++) { const q = (now * 0.5 + i / 2) % 1; k.fade(Math.sin(q * Math.PI) * 0.5 * hot, () => shape(() => { const sx = x - 3 + i * 6, sy = y - 26 - q * 34; g.moveTo(sx, sy); g.quadraticCurveTo(sx + 6, sy - 8, sx, sy - 16); }, null, '#ffffff', 2.4)); }
}

/** A 字梯：脚在 y，顶在 top */
export function ladder(k, x, y = 722, top = 600) {
  const { line, box } = k, h = y - top;
  line([[x - 36, y], [x - 6, top]], '#c9b48e', 7); line([[x + 36, y], [x + 6, top]], '#b39a72', 7);
  for (let i = 1; i < 4; i++) { const yy = y - (h * i) / 4, w = 36 - (30 * i) / 4; line([[x - w, yy], [x + w, yy]], '#c9b48e', 5); }
  box(x - 14, top - 6, 28, 8, '#a8916a', 2);
}

/** 漆成红色的门。hot：门把在发烫（用 now） */
export function redDoor(k, x, y, { w = 104, h = 210, hot = 0, now = 0 } = {}) {
  const { box, line, dot, g, shape } = k;
  box(x - 8, y - h - 8, w + 16, h + 8, '#241712', 3); box(x, y - h, w, h, '#b8433a');
  box(x + 12, y - h + 14, w - 24, h * 0.4, '#a3372f', 3); box(x + 12, y - h * 0.5, w - 24, h * 0.42, '#a3372f', 3);
  box(x + w / 2 - 22, y - h - 36, 44, 22, '#c2936a', 2); line([[x + w / 2 - 14, y - h - 28], [x + w / 2 + 14, y - h - 28]], '#4a2f1f', 3); line([[x + w / 2 - 14, y - h - 20], [x + w / 2 + 8, y - h - 20]], '#4a2f1f', 3);
  const hx = x + 14, hy = y - 40;
  if (hot) { k.glow(hx, hy, 30, 0.5 * hot, '255,150,80'); for (let i = 0; i < 3; i++) { const q = (now * 0.7 + i / 3) % 1; k.fade(Math.sin(q * Math.PI) * 0.6 * hot, () => shape(() => { const sx = hx - 4 + i * 4, sy = hy - 8 - q * 30; g.moveTo(sx, sy); g.quadraticCurveTo(sx + 4, sy - 5, sx, sy - 10); }, null, '#ffd0a0', 1.6)); } }
  dot(hx, hy, 6, mix('#e8b04a', '#ff8a4a', hot));
}
/** 门把近景：整面红门，一个铜门把。hot 发烫 */
export function knob(k, now, hot = 1) {
  const { g, box, dot, shape, line } = k;
  box(-300, -100, 1000, 1100, '#b8433a'); box(40, 200, 140, 260, '#a3372f', 6); box(40, 560, 140, 280, '#a3372f', 6); line([[-300, 500], [700, 500]], '#9a2f28', 3);
  box(248, -100, 30, 1100, '#241712');
  const x = 195, y = 540; k.glow(x, y, 120, 0.55 * hot, '255,140,70');
  box(x - 18, y - 46, 36, 92, '#b88a3a', 8); dot(x, y, 26, mix('#e8b04a', '#ff9a5a', hot)); dot(x - 8, y - 8, 7, 'rgba(255,255,255,.4)');
  for (let i = 0; i < 5; i++) { const q = (now * 0.6 + i / 5) % 1; k.fade(Math.sin(q * Math.PI) * 0.55 * hot, () => shape(() => { const sx = x - 30 + i * 15, sy = y - 34 - q * 120; g.moveTo(sx, sy); g.quadraticCurveTo(sx + 9, sy - 12, sx, sy - 24); g.quadraticCurveTo(sx - 9, sy - 36, sx, sy - 48); }, null, '#ffd7b0', 2.4)); }
}

/** 门后面：坐满人的地方。story 0–1 头上那块淡光（故事的影子在那里演） */
export function grounds(k, now, { story = 0 } = {}) {
  const { g, box, shape, glow } = k;
  k.sky('#3d3560', '#8a6a7a', '#d9a873', 520);
  box(-300, 500, 1000, 600, '#8a6a4c'); box(-300, 500, 1000, 40, '#9a7a58');
  glow(195, 370, 260, 0.4 * story, '255,240,214');
  if (story > 0) k.fade(story, () => shape(() => g.ellipse(195, 446, 175, 5, 0, 0, 7), 'rgba(64,40,32,.16)'));
}

const SH = 'rgba(64,40,32,.58)';
/** 故事里那座又大又旧的房子（影子戏）：柱子烂了、墙在掉、草屋顶、只有一扇门（左边）。fire 0–1 四面起火；z 放大；a 浓淡；door 门亮一下 */
export function oldHouse(k, now, x, y, { fire = 0, z = 1, a = 1, door = 0 } = {}) {
  const { g, box, shape, line, at } = k;
  k.fade(a, () => at(x, y, () => {
    box(-96, -96, 192, 96, 'rgba(64,40,32,.22)'); // 墙里面
    for (const [px, lean] of [[-92, 0.06], [-30, -0.04], [30, 0.05], [86, -0.07]]) shape(() => { g.moveTo(px - 5, 0); g.lineTo(px + 5, 0); g.lineTo(px + 5 + lean * 96, -96); g.lineTo(px - 5 + lean * 96, -96); g.closePath(); }, SH);
    shape(() => { g.moveTo(-58, -96); g.lineTo(-30, -96); g.lineTo(-30, -60); g.lineTo(-44, -66); g.lineTo(-58, -50); g.closePath(); }, SH); // 掉了一半的墙
    shape(() => { g.moveTo(30, -96); g.lineTo(86, -96); g.lineTo(86, -20); g.lineTo(70, -34); g.lineTo(52, -28); g.lineTo(30, -52); g.closePath(); }, SH);
    box(-92, -44, 24, 44, SH); box(-48, -30, 18, 30, SH); // 门左右的墙脚
    box(-68, -58, 20, 58, `rgba(255,214,150,${(0.25 + 0.5 * door).toFixed(3)})`); // 那一扇门
    shape(() => { g.moveTo(-120, -92); g.quadraticCurveTo(-60, -130, 0, -158); g.quadraticCurveTo(60, -130, 120, -92); g.lineTo(104, -86); g.lineTo(-104, -86); g.closePath(); }, SH);
    for (let i = 0; i < 9; i++) line([[-96 + i * 24, -88], [-70 + i * 18, -140 + Math.abs(i - 4) * 10]], 'rgba(40,24,18,.35)', 2); // 草
    if (fire > 0) {
      const r = seeded(12), spots = [[-110, -90], [-70, -122], [-30, -146], [10, -154], [50, -132], [96, -100], [-96, -40], [92, -50], [-96, -6], [90, -6], [0, -96], [60, -60]];
      spots.forEach(([fx, fy], i) => { const q = cl(fire * 1.6 - r() * 0.6); if (q > 0) { k.glow(fx, fy - 10, 46 * q, 0.5 * q, '255,140,60'); k.flame(fx, fy, 34 * q, now + i, '#ff8a3c'); k.flame(fx, fy, 20 * q, now + i + 3, '#ffd27a'); } });
    }
  }, z));
}
/** 一辆大牛车（影子戏的颜色淡一点）：很白的牛拉着，车朝左跑。run 风的线 */
export function oxCart(k, x, y, z, { run = 0, now = 0, col = '#c0503a' } = {}) {
  const { g, shape, box, line, dot, at } = k;
  at(x, y, () => {
    box(4, -50, 76, 30, col, 6); box(4, -54, 76, 8, '#e8b04a', 3); line([[4, -34], [-26, -34]], '#6b4a32', 4);
    for (const a of [24, 62]) { dot(a, -14, 14, '#5a3c2e'); dot(a, -14, 5, '#e8b04a'); }
    const sw = run ? Math.sin(now * 12) * 6 : 0;
    for (const [a, i] of [[-62, 0], [-54, 1], [-36, 2], [-28, 3]]) line([[a, -30], [a + (i % 2 ? sw : -sw), 0]], '#d9d2c4', 6);
    shape(() => g.ellipse(-46, -40, 26, 14, 0, 0, 7), '#f4f1ea'); dot(-74, -46, 10, '#f4f1ea'); line([[-78, -54], [-86, -62]], '#d9c39a', 3); line([[-70, -55], [-66, -64]], '#d9c39a', 3);
    if (run) for (let i = 0; i < 3; i++) k.fade(run * 0.6, () => line([[90 + i * 6, -44 + i * 12], [120 + i * 10 + ((now * 120) % 20), -44 + i * 12]], 'rgba(255,248,226,.8)', 2.4));
  }, z);
}

/** 红绿灯，green 0 红 → 1 绿 */
export function signal(k, x, y, green = 0) {
  const { box, dot } = k;
  box(x - 4, y, 8, 706 - y, '#3a3d48'); box(x - 15, y - 70, 30, 72, '#20242c', 5);
  dot(x, y - 56, 8, mix('#ff4a3c', '#4a2420', green)); dot(x, y - 36, 8, '#4a3a20'); dot(x, y - 16, 8, mix('#1f3a26', '#4ade80', green));
  if (green > 0.5) k.glow(x, y - 16, 40, 0.6, '120,240,150'); else k.glow(x, y - 56, 40, 0.6, '255,90,70');
}

/** 走廊（回忆）：左边阿嬷房间的门，右边厕所的门，墙前面一张小桌子 */
export function corridor(k) {
  const { box, line } = k;
  box(-300, -100, 1000, 800, '#c9bba0'); for (let y = 420; y < 700; y += 40) line([[-300, y], [700, y]], '#bcae92', 2);
  box(-300, 700, 1000, 300, '#8d6a52');
  box(-20, 450, 90, 252, '#5a3c2e'); box(-14, 456, 78, 246, '#8f6348');
  box(330, 470, 80, 232, '#5a3c2e'); box(336, 476, 68, 226, '#a8b4b8');
}

/** 数学簿上的路线（俯看）。t 画到哪（0–1：先画线，到学校路口停一下，再画圈）；fade 最先画的那段变白 */
const ROUTE = [[86, 640], [86, 580], [150, 580], [150, 520], [232, 520], [232, 440], [300, 440], [300, 372]];
const OLD = 3; // 家、后巷、杂货店：前三段
export function route(k, t, fade = 0) {
  const { g, box, line, dot, shape, at } = k;
  box(-300, -100, 1000, 1100, '#8d6a52'); for (let y = -60; y < 900; y += 80) line([[-300, y], [700, y + 14]], '#7d5d47', 3);
  at(195, 500, () => { g.rotate(-0.025); box(-150, -200, 304, 384, 'rgba(0,0,0,.22)', 4); box(-156, -206, 304, 384, '#fbf7ee', 4); for (let y = -186; y < 170; y += 22) line([[-146, y], [140, y]], '#dbe4ef', 1.4); line([[-118, -206], [-118, 178]], '#f0b8b8', 1.6); });
  const ink = '#3a3d48', old = fade < 0.5 ? mix(ink, '#b8bcc4', fade * 2) : mix('#b8bcc4', '#fbf7ee', fade * 2 - 1);
  const segs = ROUTE.slice(1).map((p, i) => [ROUTE[i], p, Math.hypot(p[0] - ROUTE[i][0], p[1] - ROUTE[i][1])]), total = segs.reduce((a, s) => a + s[2], 0);
  let left = cl(t / 0.8) * total, tip = ROUTE[0];
  const mark = (x, y, c) => { line([[x, y], [x + 10, y - 2]], c, 2); line([[x + 2, y + 5], [x + 8, y + 5]], c, 2); }; // 转弯旁边写的一个字：只画两笔
  // 家、杂货店：小方块
  if (t > 0.02) shape(() => { g.moveTo(74, 652); g.lineTo(98, 652); g.lineTo(98, 664); g.lineTo(74, 664); g.closePath(); g.moveTo(72, 652); g.lineTo(86, 642); g.lineTo(100, 652); }, null, old, 2);
  segs.forEach(([a, b, len], i) => {
    if (left <= 0) return; const q = Math.min(1, left / len); left -= len;
    const e = [lerp(a[0], b[0], q), lerp(a[1], b[1], q)]; line([a, e], i < OLD ? old : ink, 3); tip = e;
    if (q === 1 && i === 2) shape(() => g.rect(140, 506, 20, 14), null, old, 2);
    if (q === 1 && i >= 3 && i < 6) mark(b[0] + 10, b[1] - 12, ink);
  });
  dot(ROUTE[0][0], ROUTE[0][1], 3, old);
  const ring = cl((t - 0.9) / 0.1); if (ring > 0) shape(() => g.arc(300, 372, 16, -Math.PI / 2, -Math.PI / 2 + ring * Math.PI * 2), null, ink, 2.6);
  return t < 0.9 ? tip : [300 + 16 * Math.cos(-Math.PI / 2 + ring * Math.PI * 2), 372 + 16 * Math.sin(-Math.PI / 2 + ring * Math.PI * 2)];
}
