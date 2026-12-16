// 从 door-80-app src/film/ch4/props.js 同步，不要在这里改。《第八十扇门》保留所有权利，不在本站 CC BY 4.0 之内。
import { SKIN } from '../kit.js';
import { cl, ease, lerp, mix, ramp, seeded } from '../math.js';
import { room } from '../ch1/kitchen.js';
import { inside } from '../ch1/street.js';
import { monk, road, van } from '../props.js';

// 第四章自己的布景和道具。坐标是 390×780 的画板；人物平涂、没有五官

/** 晚上的厨房，前面一张饭桌 */
export function supper(k, now) {
  room(k, now, { off: true, night: 0.3, noCal: true }); k.glow(195, 420, 320, 0.42, '255,206,120');
  k.box(30, 640, 330, 14, '#8f6348', 4); for (const x of [44, 336]) k.box(x, 654, 10, 90, '#7b5a45');
}
/** 红色老电话，放在窗台上。ring：在响（用 now），off：话筒拿起来了 */
export function phone(k, x, y, { ring = 0, off = 0 } = {}) {
  const { box, dot, g, shape } = k, j = ring ? Math.sin(ring * 42) * 2 : 0;
  k.at(x + j, y, () => { box(-26, -22, 52, 22, '#b8343a', 6); dot(0, -11, 8, '#e9dccb'); for (let i = 0; i < 6; i++) dot(Math.cos(i) * 5, -11 + Math.sin(i) * 5, 1.3, '#8a2a2e'); if (!off) { box(-32, -33, 64, 12, '#c4404a', 6); dot(-26, -27, 7, '#c4404a'); dot(26, -27, 7, '#c4404a'); } });
  if (ring) for (const i of [0, 1]) { const q = (ring * 1.6 + i / 2) % 1; k.fade(1 - q, () => { shape(() => g.arc(x, y - 22, 18 + q * 34, -2.7, -0.45), null, '#fff3c4', 3); }); }
}
/** 话筒，cx/cy 是中间；cord 连回电话 */
export function receiver(k, cx, cy, from, rot = -1.2) {
  const { g, line } = k; line([from, [lerp(from[0], cx, 0.5), Math.max(from[1], cy) + 16], [cx, cy + 6]], '#7a2a30', 2.5);
  k.at(cx, cy, () => { g.rotate(rot); k.box(-22, -5, 44, 10, '#c4404a', 5); k.dot(-22, 0, 8, '#c4404a'); k.dot(22, 0, 8, '#c4404a'); });
}
/** 话筒里漏出来的声音：一圈一圈越来越小 */
export function echo(k, x, y, now, a = 1) { for (const i of [0, 1, 2]) { const q = (now * 0.8 + i / 3) % 1; k.fade(a * (1 - q) * 0.8, () => k.shape(() => k.g.arc(x, y, 6 + (1 - q) * 22, -0.9, 0.9), null, '#cfe3ff', 2)); } }

/** 面线：碗、筷子夹起来，lift 0–1，snap 0–1 断掉 */
export function noodles(k, lift, snap) {
  const { g, box, shape, line, dot } = k;
  box(-60, -60, 560, 960, '#6b4632'); for (let y = -40; y < 840; y += 70) line([[-60, y], [500, y + 10]], '#5d3b2a', 3); k.glow(195, 520, 320, 0.4);
  shape(() => g.ellipse(195, 600, 120, 30, 0, 0, 7), 'rgba(0,0,0,.25)');
  shape(() => { g.moveTo(80, 520); g.quadraticCurveTo(90, 610, 195, 612); g.quadraticCurveTo(300, 610, 310, 520); g.closePath(); }, '#f2ede2'); box(84, 548, 222, 8, '#3a6fb0');
  shape(() => g.ellipse(195, 520, 115, 26, 0, 0, 7), '#d8b56a'); const r = seeded(7); for (let i = 0; i < 14; i++) { const x = 100 + r() * 190; line([[x, 512 + r() * 16], [x + 20 + r() * 20, 516 + r() * 14]], '#f3dfa0', 3); }
  const top = lerp(512, 380, ease(lift)), cx = 210, drop = ramp(snap, 0, 1);
  for (const i of [0, 1, 2]) { const x = cx - 8 + i * 8; line([[x, top + 10], [x + 2, lerp(top + 70, top + 50, drop)]], '#f3dfa0', 3); k.fade(snap > 0 ? 1 : 0, () => line([[x + 2, lerp(top + 80, 516, drop)], [x - 4, 516]], '#f3dfa0', 3)); if (!snap) line([[x + 2, top + 70], [x - 4, 516]], '#f3dfa0', 3); }
  line([[cx - 30, top - 120], [cx - 6, top + 14]], '#a8723c', 6); line([[cx + 34, top - 120], [cx + 8, top + 14]], '#a8723c', 6);
  for (const i of [0, 1]) { const q = (lift * 2 + i * 0.5) % 1; k.fade((1 - q) * 0.5, () => line([[150 + i * 70, 500 - q * 60], [158 + i * 70, 470 - q * 60]], '#ffffff', 4)); }
  if (snap > 0 && snap < 0.6) dot(cx, lerp(top + 75, 520, drop), 3, '#fff3c4');
}

/** 隔壁安娣：绿花衣服、卷发；hold 端着一盘红龟粿 */
export function aunty(k, x, y, { hold = 1, look = -1, step = 0 } = {}) {
  const { g, shape, line, dot, box, at } = k;
  at(x, y, () => {
    for (const s of [-1, 1]) { line([[s * 9, -64], [s * 9 + Math.sin(step * 7) * 6 * s, -4]], '#c9926a', 11); box(s * 9 - 8, -5, 18, 6, '#6a3a2a', 3); }
    shape(() => { g.moveTo(-22, -128); g.quadraticCurveTo(0, -138, 22, -128); g.lineTo(28, -56); g.lineTo(-28, -56); g.closePath(); }, '#4f8a6a');
    for (const [a, b] of [[-10, -116], [8, -108], [-4, -90], [12, -78], [-14, -72], [4, -64]]) dot(a, b, 3.5, '#d8efe0');
    if (hold) { line([[-18, -120], [-30, -98], [-40 + look * 6, -96]], '#4f8a6a', 11); line([[18, -120], [10, -100], [-20 + look * 6, -96]], '#4f8a6a', 11); at(-30 + look * 6, -100, () => { shape(() => g.ellipse(0, 0, 30, 7, 0, 0, 7), '#f2ede2'); for (const i of [-1, 0, 1]) shape(() => g.ellipse(i * 15, -5, 8, 5, 0, 0, 7), '#d7483c'); }); }
    else { line([[-18, -120], [-28, -92], [-22, -66]], '#4f8a6a', 11); line([[18, -120], [28, -92], [22, -66]], '#4f8a6a', 11); }
    g.translate(look * 4, -150); box(-5, 8, 10, 12, '#c9926a'); dot(0, 0, 17, '#c9926a');
    for (const [a, b, r] of [[-12, -8, 9], [0, -14, 10], [12, -8, 9], [-15, 2, 7], [15, 2, 7]]) dot(a, b, r, '#2a2024');
  });
}

/** 五脚基：白天的老街，镜头停在林未家门口 */
export const fiveFoot = (k, now) => road(k, now, { day: 1, cam: 40 });

/** 数学簿（一页）。rows 写了几行表，work 底下的算式，ruled 尺画的框，col 右边新加的一栏，gray 涂铅笔灰，shut 合起来 */
export const PAGE = [36, 280, 320, 330];
export const LIE_Y = 548;
export function book(k, { rows = 5, work = 0, ruled = 1, col = 0, colRows = 0, gray = 0, shut = 0, cases = 0, four = 0, glowRow = -1, bg = '#6b4632' } = {}) {
  const { g, box, line, at, dot, shape } = k;
  box(-60, -60, 560, 960, bg); for (let y = -40; y < 840; y += 78) line([[-60, y], [500, y + 12]], mix(bg, '#000000', 0.12), 3); k.glow(195, 430, 330, 0.3);
  if (shut) { at(195, 440, () => { g.rotate(-0.04); box(-126, -154, 260, 320, 'rgba(0,0,0,.25)', 6); box(-132, -160, 260, 320, '#3f6fa8', 6); box(-132, -160, 18, 320, '#2f5786', 4); box(-60, -110, 140, 40, '#f2ede2', 3); line([[-46, -90], [60, -90]], '#7a8090', 3); }); return; }
  at(195, 440, () => {
    g.rotate(-0.03); box(-150, -164, 310, 334, 'rgba(0,0,0,.22)', 4); box(-156, -170, 310, 334, '#fbf7ee', 4); box(-156, -170, 10, 334, '#e4dccc');
    for (let y = -150; y < 160; y += 22) line([[-140, y], [148, y]], '#dbe4ef', 1.4); line([[-112, -170], [-112, 164]], '#f0b8b8', 1.6);
    const r = seeded(17), rowY = (i) => -140 + i * 30;
    const w = ease(ruled); if (w > 0) { for (const y of [-152, -152 + 5 * 30]) line([[-104, y], [-104 + 240 * w, y]], '#4a4f66', 2); for (let i = 1; i < 5; i++) line([[-104, -152 + i * 30], [-104 + 240 * w, -152 + i * 30]], '#8c91a6', 1.4); line([[-30, -152], [-30, -152 + 150 * w]], '#4a4f66', 2); }
    for (let i = 0; i < 5; i++) {
      const a = cl(rows - i); if (a <= 0) continue; const y = rowY(i) + 4;
      if (i === glowRow) k.glow(0, y, 120, 0.4, '255,226,140');
      k.fade(a, () => { line([[-98, y], [-98 + 18 + r() * 40, y - 2]], '#2c3550', 3); const l = 40 + r() * 60; line([[-22, y], [-22 + l * 0.5, y - 3], [-22 + l, y + 1]], '#3b56a0', 2.6); });
    }
    if (col > 0) line([[92, -152], [92, -152 + 150 * ease(col)]], '#a33e3a', 2);
    for (let i = 0; i < 5; i++) { const a = cl(colRows - i); if (a > 0) k.fade(a, () => { const y = rowY(i) + 4, q = seeded(40 + i); line([[98, y], [98 + 16 + q() * 30, y - 2], [138 + q() * 8, y]], '#a33e3a', 2.4); }); }
    const wk = ease(work); if (wk > 0) {
      k.fade(wk, () => { line([[-98, 22], [-50, 22]], '#2c3550', 2.4); line([[-40, 18], [-24, 26]], '#2c3550', 2.4); line([[-12, 22], [30, 22]], '#2c3550', 2.4); });
      k.fade(ramp(work, 0.3, 0.7), () => { line([[-98, 50], [-34, 50]], '#2c3550', 2.4); line([[-102, 44], [-30, 56]], '#c23b2e', 2.4); line([[-20, 50], [40, 50]], '#2c3550', 2.4); });
      k.fade(ramp(work, 0.7, 1), () => { shape(() => g.ellipse(70, 80, 42, 18, 0, 0, 7), null, '#c23b2e', 2.6); line([[46, 80], [94, 80]], '#2c3550', 3); line([[60, 72], [70, 88]], '#2c3550', 2.4); });
    }
    if (cases) {
      const t = ease(cases), ends = four ? [[-110, -30], [-40, 10], [40, 10], [110, -30]] : [[-80, 10], [80, 10]], root = [0, 70];
      k.fade(t, () => dot(0, 70, 7, '#2c3550'));
      ends.forEach(([ex, ey], i) => { const q = ramp(cases, 0.1 + i * 0.12, 0.5 + i * 0.12); if (q <= 0) return; line([root, [lerp(0, ex, q), lerp(70, ey + 40, q)]], '#2c3550', 2.6); const ok = ramp(cases, 0.6 + i * 0.08, 0.85 + i * 0.08); if (ok > 0) line([[ex - 12, ey + 14], [ex - 2, ey + 24], [ex - 2 + 18 * ok, ey + 24 - 22 * ok]], '#3a8a4a', 4); });
      k.fade(ramp(cases, 0.9, 1), () => { shape(() => g.arc(0, 70, 22, 0, 7), null, '#c23b2e', 2); line([[-4, 62], [4, 78]], '#c23b2e', 2); line([[4, 62], [-4, 78]], '#c23b2e', 2); });
    }
    if (gray) { const q = seeded(8), n = Math.floor(gray * 30); for (let i = 0; i < n; i++) { const yy = LIE_Y - 440 - 30 + (i % 15) * 4.2 + q() * 3, half = i < 15; line([[half ? -136 : 0, yy], [half ? 6 + q() * 10 : 140, yy - 5 + q() * 4]], i % 2 ? '#757983' : '#6f737d', 9); } }
  });
}
/** 熨斗（尖头朝左） */
export function iron(k, x, y, hot = 1) {
  const { g, shape, box, line } = k;
  k.at(x, y, () => { shape(() => { g.moveTo(-46, 0); g.quadraticCurveTo(-30, -24, 10, -26); g.lineTo(42, -26); g.lineTo(42, 0); g.closePath(); }, '#c9ccd4'); box(-46, -4, 88, 6, '#7a7e8a', 2); line([[-6, -26], [-2, -46], [32, -46], [36, -26]], '#3a2e2a', 8); k.dot(26, -16, 3, hot ? '#ff6a4a' : '#5a5a5a'); });
}
/** 柜台近景：一本受潮的旧书，上面隔着布；t 熨斗走到哪里 */
export function ironing(k, now, t, { steam = 1, maths = 0 } = {}) {
  const { g, box, line, shape } = k;
  box(-60, -60, 560, 960, '#6b4632'); for (let y = -40; y < 840; y += 78) line([[-60, y], [500, y + 12]], '#5d3b2a', 3); k.glow(195, 460, 320, 0.3);
  box(50, 400, 290, 200, '#d8c9a4', 4); line([[195, 400], [195, 600]], '#b9a882', 3); for (let i = 0; i < 9; i++) { const y = 420 + i * 18; line([[66, y + Math.sin(i + t * 3) * 2], [180, y]], '#9c8c6c', 2); line([[210, y], [324, y + Math.sin(i) * 2 * (1 - t)]], '#9c8c6c', 2); }
  box(40, 430, 310, 120, 'rgba(240,236,228,.86)', 6);
  const x = lerp(290, 110, t); iron(k, x, 470);
  if (steam) for (const i of [0, 1, 2]) { const q = (now * 0.5 + i / 3) % 1; k.fade(Math.sin(q * Math.PI) * 0.55 * steam, () => shape(() => { const sx = x - 10 + i * 14, sy = 430 - q * 70; g.moveTo(sx, sy); g.quadraticCurveTo(sx + 10, sy - 12, sx, sy - 24); }, null, '#ffffff', 4)); }
  if (maths) k.at(lerp(520, 330, ease(maths)), 560, () => { g.rotate(0.06); box(-60, -70, 130, 150, '#fbf7ee', 3); for (let i = 0; i < 5; i++) line([[-46, -50 + i * 20], [44, -52 + i * 20]], '#3b56a0', 2.4); line([[-20, -60], [-20, 36]], '#4a4f66', 1.6); });
}

/** 书店里（借第一章的布景） */
export const shop = (k, c, now, o) => inside(k, c, { cam: 0, wx: 284, walk: 0, look: -1, dust: 0, klook: 0, sew: 0, point: 0, ...o }, now);
/** 站着的店主 */
export const keeperUp = (k, c, x, y, o = {}) => { k.box(x - 24, y - 62, 48, 50, '#3f5a70', 8); for (const a of [-11, 11]) { k.box(x + a - 6, y - 20, 12, 18, '#c98f68'); k.box(x + a - 8, y - 5, 18, 6, '#2d2230', 3); } c.keeper(x, y - 50, o); };
/** 很宽的对开木门。open 0–1 往里推开，后面是热的下午 */
export function wideDoor(k, x, y, open = 0) {
  const { box, line } = k, w = 150, h = 230;
  box(x - 8, y - h - 8, w + 16, h + 8, '#2a1a14', 3); box(x, y - h, w, h, mix('#5a3a24', '#f7d98a', ease(open))); k.glow(x + w / 2, y - h / 2, 200, 0.6 * open, '255,226,140');
  const half = (w / 2) * (1 - 0.8 * ease(open));
  for (const [sx, dir] of [[x, 1], [x + w, -1]]) { const x0 = dir > 0 ? sx : sx - half; box(x0, y - h, half, h, '#8a6440'); for (let i = 1; i < 4; i++) line([[x0 + (half / 4) * i, y - h + 4], [x0 + (half / 4) * i, y - 4]], '#6f4e30', 2); }
  box(x - 10, y - 6, w + 20, 10, '#3e2a1c', 2); box(x + w / 2 - 30, y - 4, 60, 6, '#2e1e14', 3);
  box(x + w / 2 - 28, y - h - 36, 56, 22, '#c2936a', 2); line([[x + w / 2 - 20, y - h - 25], [x + w / 2 + 20, y - h - 25]], '#4a2f1f', 3);
}

/** 卡拉玛人那里：下午很热的树林 */
export function hotGrove(k, now, { dim = 0 } = {}) {
  const { g, box, shape, dot } = k;
  k.sky('#f2b866', '#f6d390', '#f7e3b8', 600); k.glow(320, 200, 300, 0.7, '255,240,190');
  for (const [x, w, col] of [[-40, 28, '#a77a4a'], [60, 22, '#b4885a'], [150, 18, '#bb9462'], [262, 22, '#b4885a'], [360, 26, '#a77a4a'], [440, 22, '#b4885a']]) box(x, 200, w, 420, col);
  const r = seeded(44); for (let i = 0; i < 30; i++) dot(-60 + r() * 520, 160 + r() * 130 + Math.sin(now * 0.6 + i) * 2, 34 + r() * 30, ['#7a8a3e', '#8a9a48', '#6d7c36'][i % 3]);
  shape(() => { g.moveTo(-200, 560); g.quadraticCurveTo(180, 540, 600, 566); g.lineTo(600, 900); g.lineTo(-200, 900); g.closePath(); }, '#c79a5a'); shape(() => { g.moveTo(-200, 680); g.quadraticCurveTo(200, 660, 600, 690); g.lineTo(600, 900); g.lineTo(-200, 900); g.closePath(); }, '#b88a4e');
  for (let i = 0; i < 4; i++) { const y = 470 + i * 50, q = Math.sin(now * 2 + i); k.fade(0.12, () => k.line([[-40, y + q * 3], [440, y - q * 3]], '#fff3d0', 6)); }
  if (dim) box(-300, -100, 1000, 1100, `rgba(40,24,10,${dim})`);
}
const CLOTH = ['#e5d3b0', '#c9714a', '#efe4cf', '#8a6a9a', '#d9a441', '#6f8fa0', '#b5563a'];
const SKINS = ['#a8683f', '#95572f', '#b8784a', '#8a5030'];
/** 一个坐着的卡拉玛人：没有五官 */
function sitter(k, x, y, z, i, bob = 0) {
  const { g, shape, dot } = k, cl2 = CLOTH[i % CLOTH.length], sk = SKINS[i % SKINS.length];
  k.at(x, y - bob, () => { shape(() => { g.moveTo(-30, 0); g.quadraticCurveTo(-30, -18, -16, -22); g.lineTo(-14, -62); g.quadraticCurveTo(0, -70, 14, -62); g.lineTo(16, -22); g.quadraticCurveTo(30, -18, 30, 0); g.closePath(); }, cl2); dot(0, -78, 13, sk); if (i % 3 === 0) dot(0, -88, 7, '#2a1a18'); else shape(() => g.arc(0, -80, 13.5, Math.PI, 6.28), '#2a1a18'); }, z);
}
/** 一大群人坐在树下，脸朝着我们。rows 后几排；laugh：有人笑（一抖一抖） */
export function crowd(k, now, { laugh = 0, lean = 0, up = 0 } = {}) {
  const r = seeded(9); let n = 0;
  for (const [y, z, cnt] of [[560, 0.42, 14], [590, 0.52, 12], [624, 0.64, 10], [662, 0.78, 8]]) for (let i = 0; i < cnt; i++) {
    const x = -40 + (i + (y % 2) * 0.5) * (470 / cnt) + r() * 10, j = n++; const b = laugh * Math.abs(Math.sin(now * 9 + j)) * (j % 3 === 0 ? 4 : 0) + up * (j % 4 === 1 ? 6 : 0);
    k.at(lean * (y - 560) * 0.1, 0, () => sitter(k, x, y, z, j, b));
  }
}
/** 白胡子老人，前排。turn：转过头；open：抱着的手放下来 */
export function elder(k, x, y, { turn = 0, open = 0, z = 0.95 } = {}) {
  const { g, shape, dot, line } = k, sk = '#9a5c34';
  k.at(x, y, () => {
    shape(() => { g.moveTo(-34, 0); g.quadraticCurveTo(-34, -20, -18, -24); g.lineTo(-16, -70); g.quadraticCurveTo(0, -78, 16, -70); g.lineTo(18, -24); g.quadraticCurveTo(34, -20, 34, 0); g.closePath(); }, '#efe8da');
    if (open < 0.5) { line([[-16, -62], [-2, -46], [16, -50]], '#efe8da', 10); line([[16, -62], [2, -44], [-14, -48]], '#e2d9c6', 10); }
    else { line([[-16, -62], [-24, -36], [-22, -12]], '#efe8da', 10); line([[16, -62], [24, -36], [22, -12]], '#efe8da', 10); dot(-22, -10, 5, sk); dot(22, -10, 5, sk); }
    g.translate(turn * 5, -88); dot(0, 0, 15, sk); shape(() => g.arc(0, -2, 15.5, Math.PI + 0.3, 6.0), '#f4f1ea'); shape(() => { g.moveTo(-11 + turn * 6, 6); g.quadraticCurveTo(turn * 6, 34, 11 + turn * 6, 6); g.closePath(); }, '#f4f1ea');
  }, z);
}
/** 老师的背影：土黄衣服、衣角有干掉的泥 */
export function teacherBack(k, now, x = 232, y = 736, z = 1.3, glow = 0.5) {
  k.glow(x, y - 70 * z, 150 * z, glow + 0.05 * Math.sin(now), '255,240,170'); monk(k, x, y, { z, back: true });
  for (const [a, b, r] of [[-30, -4, 5], [-20, -2, 3.5], [26, -3, 4.5], [34, -6, 3], [-38, -8, 3]]) k.dot(x + a * z, y + b * z, r * z * 0.8, '#7a5634');
}
/** 林未坐在老师后面的树根旁 */
export function rootSeat(k, c, now, o = {}) {
  const { g, shape } = k; shape(() => { g.moveTo(-30, 770); g.quadraticCurveTo(40, 730, 120, 760); g.lineTo(130, 790); g.lineTo(-30, 790); g.closePath(); }, '#7a5a3a');
  c.wei(72, 764, { sit: 1, floor: 1, look: 1, ...o });
}
/** 卡拉玛人那里的整个画面：后面一群人脸朝我们，老人坐前排，老师的背影在前面，林未在他后面 */
export function kalama(k, c, now, { wei = {}, elder: el = {}, laugh = 0, up = 0, dim = 0, glow = 0.5, noWei = 0 } = {}) {
  hotGrove(k, now); crowd(k, now, { laugh, up }); elder(k, 150, 700, el); teacherBack(k, now, 236, 742, 1.3, glow);
  if (!noWei) rootSeat(k, c, now, wei);
  if (dim) k.box(-300, -100, 1000, 1100, `rgba(40,24,10,${dim})`);
}
/** 进门：土路、矮房子，人往树林走 */
export function dirtRoad(k, c, now, s) {
  const { box, shape, g } = k;
  k.sky('#f2b866', '#f6d390', '#f7e3b8', 600);
  for (const [x, w, h, col] of [[-60, 140, 110, '#d9a46a'], [90, 110, 90, '#cf9a60'], [210, 130, 104, '#d9a46a'], [350, 120, 96, '#c88f58']]) { box(x, 600 - h, w, h, col); shape(() => { g.moveTo(x - 10, 600 - h); g.lineTo(x + w / 2, 600 - h - 40); g.lineTo(x + w + 10, 600 - h); g.closePath(); }, '#8a5a3a'); box(x + w / 2 - 14, 560, 28, 40, '#5a3a24', 2); }
  box(-60, 600, 560, 300, '#d1a46a'); shape(() => { g.moveTo(140, 600); g.lineTo(250, 600); g.lineTo(420, 800); g.lineTo(-20, 800); g.closePath(); }, '#e2b97e');
  for (let i = 0; i < 6; i++) { const x = 400 + ((i * 70 - s * 40) % 520) - 520 + 520, y = 650 + (i % 3) * 22; if (x < -40 || x > 430) continue; const b = Math.abs(Math.sin(s * 6 + i)) * 2; k.at(x, y - b, () => { k.box(-12, -60, 24, 56, CLOTH[i], 6); k.dot(0, -72, 11, SKINS[i % 4]); k.line([[-6, -4], [-8 + Math.sin(s * 6 + i) * 6, 6]], SKINS[i % 4], 6); k.line([[6, -4], [8 - Math.sin(s * 6 + i) * 6, 6]], SKINS[i % 4], 6); }, 0.8); }
  for (let i = 0; i < 4; i++) { const y = 480 + i * 60, q = Math.sin(now * 2 + i); k.fade(0.1, () => k.line([[-40, y + q * 3], [440, y - q * 3]], '#fff3d0', 6)); }
}
/** 两只手数手指：左手大拇指先弯，最后是右手小指。n 已经弯了几根；wiggle 小指抖；dark 背景 */
export function hands(k, now, n, { wiggle = 0 } = {}) {
  const { box, line, dot, shape, g } = k;
  hotGrove(k, now, { dim: 0.35 });
  const hand = (cx, flip, base) => {
    line([[cx, 780], [cx, 650]], '#f6bd3b', 46); shape(() => g.ellipse(cx, 610, 44, 50, 0, 0, 7), SKIN);
    for (let i = 0; i < 5; i++) {
      const fold = cl(n - base - i), thumb = i === 0, len = (thumb ? 46 : [0, 62, 70, 64, 50][i]) * lerp(1, 0.28, ease(fold));
      const bx = thumb ? cx + flip * 40 : cx + flip * (26 - (i - 1) * 17), by = thumb ? 618 : 572, ang = thumb ? -0.75 : -1.5 - flip * (i - 2.5) * 0.08;
      const w2 = i === 4 && base === 5 ? wiggle * Math.sin(now * 14) * 0.18 : 0;
      const a2 = thumb ? (flip > 0 ? -0.6 : -2.55) : ang + w2;
      line([[bx, by], [bx + Math.cos(a2) * len, by + Math.sin(a2) * len]], SKIN, thumb ? 20 : 17);
      if (fold > 0.5) dot(bx + Math.cos(a2) * len, by + Math.sin(a2) * len, 4, '#d29a70');
    }
  };
  hand(120, 1, 0); hand(272, -1, 5);
  box(-60, 760, 560, 40, 'rgba(0,0,0,0)');
}
/** 路分成两条：up 往天上那条走到哪里，flat 平地那条 */
export function fork(k, now, up, flat) {
  const { g, shape, line, dot, box } = k;
  box(-300, -100, 1000, 1100, '#2a1e18'); k.glow(195, 520, 340, 0.25, '255,220,160');
  shape(() => { g.moveTo(-60, 760); g.lineTo(450, 760); g.lineTo(450, 900); g.lineTo(-60, 900); g.closePath(); }, '#3a2a20');
  line([[195, 760], [195, 690]], '#e9c88a', 10);
  const path = (to, q, c2) => { if (q <= 0) return; const p = [[195, 690], [lerp(195, to[0], q * 0.5), lerp(690, (690 + to[1]) / 2 - 20, q)], [lerp(195, to[0], q), lerp(690, to[1], q)]]; line(p, c2, 10); const e = p[2]; k.glow(e[0], e[1], 30, 0.9); dot(e[0], e[1], 5, '#fff6dc'); };
  path([90, 470], up, '#f7d98a'); path([330, 690], flat, '#d9c08a');
  k.fade(ramp(up, 0.85, 1), () => { k.glow(80, 440, 90, 0.7, '255,244,210'); for (const [a, b, r] of [[60, 440, 22], [84, 430, 26], [108, 444, 20]]) dot(a, b, r, '#fbf2dc'); });
  k.fade(ramp(flat, 0.85, 1), () => { box(330, 650, 50, 40, '#8a5a3a', 2); shape(() => { g.moveTo(322, 650); g.lineTo(355, 626); g.lineTo(388, 650); g.closePath(); }, '#5a3a24'); box(346, 666, 14, 24, '#ffd792'); k.glow(353, 676, 50, 0.6); });
}
/** 校车洗了一半：前半白，后半灰。clean 洗到哪里（0–1，从车头起） */
export function halfVan(k, c, x, y, clean = 0.45, o = {}) {
  const { g } = k; van(k, c, x, y, { old: 1, driver: 0, rider: 0, ...o });
  g.save(); k.shape(() => g.rect(x - 80, y - 170, 80 + 300 * clean, 200)); g.clip(); van(k, c, x, y, { old: 0, driver: 0, rider: 0, ...o }); g.restore();
}
/** 水管喷出来的水：from 手里，to 车身 */
export function spray(k, now, from, to, a = 1) {
  if (a <= 0) return; const { dot } = k; const mid = [(from[0] + to[0]) / 2, Math.min(from[1], to[1]) - 30];
  k.fade(a, () => { for (let i = 0; i < 10; i++) { const q = (now * 2.2 + i / 10) % 1, x = (1 - q) * (1 - q) * from[0] + 2 * (1 - q) * q * mid[0] + q * q * to[0], y = (1 - q) * (1 - q) * from[1] + 2 * (1 - q) * q * mid[1] + q * q * to[1]; dot(x, y, 3.2, 'rgba(190,228,245,.9)'); } for (let i = 0; i < 5; i++) { const q = (now * 3 + i / 5) % 1; dot(to[0] + Math.cos(i * 1.3) * q * 26, to[1] + Math.sin(i * 1.3) * q * 20 - q * 10, 2.4, `rgba(220,240,255,${(1 - q).toFixed(2)})`); } });
}
/** 白天的街，洗车的地方 */
export const yard = (k, now) => road(k, now, { day: 1, cam: 120 });
/** 家门口的窗：里面黑，窗台上有电话 */
export function windowWall(k, inside2) {
  const { box } = k; inside2?.();
  box(-60, -60, 180, 960, '#e2a77a'); box(270, -60, 300, 960, '#e2a77a'); box(-60, -60, 560, 520, '#e2a77a'); box(-60, 612, 560, 400, '#e2a77a');
  box(112, 452, 166, 10, '#fbf5ea'); box(112, 606, 166, 12, '#fbf5ea'); box(112, 452, 8, 162, '#fbf5ea'); box(270, 452, 8, 162, '#fbf5ea'); box(-60, 706, 560, 240, '#8d8a86');
}
export { ease, lerp, mix, ramp, SKIN };
