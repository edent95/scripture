// 从 door-80-app src/film/ch9/places.js 同步，不要在这里改。《第八十扇门》保留所有权利，不在本站 CC BY 4.0 之内。
import { SKIN } from '../kit.js';
import { ease, lerp, mix, seeded } from '../math.js';
import { horse } from '../props.js';
import { figure } from './people.js';

// 第九章的布景和道具。坐标是 390×780 的画板，背景画到 -60…450 以外。路线图只用线、圈和小记号，不写字。
const DAD_SKIN = '#d49c74';

/** 铁盒子（开着）。items 0–1 三样东西摆到盒子前面；dig 手在里面翻（用 now） */
export function ironBox(k, x, y, { items = 0, dig = 0 } = {}) {
  const { box, line, dot, shape, g, at } = k;
  box(-60, -60, 560, 1000, '#3f6f6c'); box(-60, y + 30, 560, 600, '#8d6a52'); for (let i = 0; i < 6; i++) line([[-60, y + 60 + i * 34], [500, y + 60 + i * 34]], '#7f5e48', 2); k.glow(x, y - 40, 260, 0.35);
  at(x, y, () => {
    shape(() => { g.moveTo(-104, -60); g.lineTo(-118, -132); g.lineTo(118, -132); g.lineTo(104, -60); g.closePath(); }, '#6b7873'); shape(() => { g.moveTo(-94, -64); g.lineTo(-106, -124); g.lineTo(106, -124); g.lineTo(94, -64); g.closePath(); }, '#57635f'); // 打开的盖子
    box(-110, -62, 220, 48, '#2f3634', 4);
    box(-110, -20, 220, 72, '#5e6b66', 6); line([[-104, -12], [104, -12]], '#77847f', 3); for (const a of [-80, 80]) dot(a, 20, 4, '#4a5551');
    if (dig) for (const s of [-1, 1]) { const hx = s * 40 + Math.sin(dig * 5 + s) * 14, hy = -42 + Math.cos(dig * 4 + s) * 6; line([[s * 120, 220], [s * 70, 60], [hx, hy + 14]], '#5f86a8', 20); dot(hx, hy, 11, DAD_SKIN); } // 爸爸的两只手在里面翻
  });
  const put = (i) => ease((items - i * 0.3) / 0.35);
  // 过期的巴士月票
  let t = put(0); if (t > 0) at(lerp(x, x - 120, t), lerp(y - 40, y + 92, t), () => { g.rotate(-0.12 * t); box(-32, -20, 64, 40, '#cfe1ea', 4); box(-32, -20, 64, 10, '#3b56a0', 3); box(-26, -4, 14, 16, '#9fb3c4', 2); line([[-6, 2], [24, 2]], '#8aa0b4', 3); line([[-6, 10], [16, 10]], '#8aa0b4', 3); });
  // 老花眼镜
  t = put(1); if (t > 0) at(lerp(x, x, t), lerp(y - 40, y + 100, t), () => { for (const s of [-1, 1]) shape(() => g.arc(s * 17, 0, 14, 0, 7), 'rgba(220,235,240,.35)', '#3a3030', 3.5); line([[-4, -2], [4, -2]], '#3a3030', 3); line([[-31, -4], [-44, -10]], '#3a3030', 3); line([[31, -4], [44, -10]], '#3a3030', 3); });
  // 没开过的白花油
  t = put(2); if (t > 0) at(lerp(x, x + 118, t), lerp(y - 40, y + 96, t), () => { box(-12, -30, 24, 42, 'rgba(230,240,225,.9)', 5); box(-12, -14, 24, 16, '#3f8a4a', 2); box(-6, -42, 12, 12, '#f4f1ea', 3); dot(0, -6, 4, '#f4f1ea'); });
}

/** 车里，从司机和前座后面往前看。out 挡风玻璃外面（画板坐标）；reach 右手伸向钥匙；key 0–1 钥匙转过去；run 0–1 发动了；wei 0–1 林未走进来坐下；up 坐直；dim 暗一点 */
export function cab(k, now, { out, reach = 0, key = 0, run = 0, wei = 0, up = 0, dim = 0, still = 0 } = {}) {
  const { g, box, line, dot, shape, glow, at } = k, j = run ? Math.sin(now * 47) * 0.9 * run : 0;
  g.save(); shape(() => { g.moveTo(-20, 290); g.lineTo(410, 290); g.lineTo(450, 560); g.lineTo(-60, 560); g.closePath(); }); g.clip(); out?.(); g.restore();
  at(0, j, () => {
    box(-100, -100, 600, 392, '#1d1f27'); shape(() => { g.moveTo(-100, 290); g.lineTo(-20, 290); g.lineTo(-60, 560); g.lineTo(-100, 560); g.closePath(); }, '#1d1f27'); shape(() => { g.moveTo(500, 290); g.lineTo(410, 290); g.lineTo(450, 560); g.lineTo(500, 560); g.closePath(); }, '#1d1f27');
    box(168, 296, 56, 18, '#2a2d38', 5); box(172, 300, 48, 10, '#4a5060', 3); // 后视镜
    box(-100, 548, 600, 90, '#2c2e38'); line([[-100, 550], [500, 550]], '#3d404e', 4); box(-100, 636, 600, 300, '#17181f');
    if (run) for (const [a, c] of [[250, '127,224,160'], [268, '255,190,90']]) { dot(a, 572, 3.4, `rgb(${c})`); glow(a, 572, 16, 0.7 * run, c); }
    shape(() => g.ellipse(130, 540, 70, 58, 0, 0, 7), null, '#121318', 12); // 方向盘
    // 钥匙孔和钥匙
    box(212, 588, 26, 24, '#3a3d4a', 4);
    at(225, 600, () => { g.rotate(key * 1.2); box(-7, -16, 14, 12, '#c9c4b8', 4); line([[0, -6], [0, 4]], '#c9c4b8', 4); });
    const sw = Math.sin(now * (run ? 9 : 1.6)) * (run ? 0.5 : 0.18);
    at(225, 606, () => { g.rotate(sw); shape(() => g.arc(0, 10, 7, 0, 7), null, '#b8b2a6', 2.5); box(-6, 18, 12, 16, '#d7483c', 3); });
    // 爸爸，从后面看
    box(60, 604, 140, 220, '#3b4052', 20);
    shape(() => { g.moveTo(74, 648); g.quadraticCurveTo(76, 578, 130, 574); g.quadraticCurveTo(184, 578, 186, 648); g.closePath(); }, '#5f86a8');
    const rh = [lerp(200, 216, reach), lerp(540, 588, reach)];
    line([[92, 588], [72, 566], [62, 542]], '#5f86a8', 15); dot(62, 540, 9, DAD_SKIN);
    line([[168, 588], [lerp(190, 206, reach), lerp(566, 594, reach)], rh], '#5f86a8', 15); dot(rh[0], rh[1], 9, DAD_SKIN);
    box(121, 534, 18, 20, DAD_SKIN, 4); dot(130, 516 + still, 24, '#221a1c');
    // 前座：阿嬷的位子
    box(250, 614, 124, 210, '#3b4052', 20);
    if (wei > 0) {
      const t = ease(wei), wx = lerp(440, 312, t), hy = lerp(548, 584, ease((wei - 0.6) / 0.4)) - up * 20;
      shape(() => { g.moveTo(wx - 34, hy + 80); g.quadraticCurveTo(wx - 32, hy + 30, wx, hy + 28); g.quadraticCurveTo(wx + 32, hy + 30, wx + 34, hy + 80); g.closePath(); }, '#f6bd3b');
      box(wx - 6, hy + 12, 12, 16, SKIN, 3); dot(wx, hy, 18, '#1c1730');
    }
  });
  if (dim) box(-100, -100, 600, 1100, `rgba(14,12,30,${dim})`);
}
/** 挡风玻璃外面：后巷（night 1 半夜 → 0 天快亮）。巷子尽头只是暗的 */
export function laneAhead(k, now, { night = 1 } = {}) {
  const { box, shape, g, glow, line } = k, d = (a, b) => mix(a, b, 1 - night);
  k.sky(d('#0d1226', '#5a6a94'), d('#18203a', '#8a8fb0'), d('#232a44', '#c9a4a0'), 560);
  shape(() => { g.moveTo(-100, 250); g.lineTo(160, 420); g.lineTo(160, 480); g.lineTo(-100, 620); g.closePath(); }, d('#262839', '#6d6a7a'));
  shape(() => { g.moveTo(500, 250); g.lineTo(240, 420); g.lineTo(240, 480); g.lineTo(500, 620); g.closePath(); }, d('#2c2e40', '#77738a'));
  shape(() => { g.moveTo(-100, 620); g.lineTo(160, 480); g.lineTo(240, 480); g.lineTo(500, 620); g.closePath(); }, d('#16171f', '#4a4a56'));
  for (const [x, y] of [[60, 380], [320, 372]]) { box(x, y, 26, 22, d('#ffcf7a', '#e9d6b0'), 2); glow(x + 13, y + 11, 50, 0.4 * night); }
  line([[160, 420], [160, 480]], d('#1a1b26', '#5a5868'), 2);
}
/** 挡风玻璃外面：黄昏的老街。wall 1 街尾那面墙；roll 车往前走 */
export function streetAhead(k, now, { wall = 0, roll = 0 } = {}) {
  const { box, shape, g, glow, dot } = k;
  k.sky('#3a2c5a', '#b0607a', '#f0a070', 470);
  const vx = 195, vy = 450;
  for (const side of [-1, 1]) for (let i = 0; i < 6; i++) {
    const q = ((i + (roll % 1)) / 6), n = 1 - q; // 0 远 → 1 近
    const x0 = vx + side * lerp(40, 330, q * q), x1 = vx + side * lerp(60, 480, Math.min(1, (q + 0.17) ** 2)), top = lerp(vy - 50, 120, q * q), bot = lerp(vy + 34, 700, q * q);
    shape(() => { g.moveTo(x0, top); g.lineTo(x1, lerp(vy - 50, 120, Math.min(1, (q + 0.17) ** 2))); g.lineTo(x1, lerp(vy + 34, 700, Math.min(1, (q + 0.17) ** 2))); g.lineTo(x0, bot); g.closePath(); }, mix(['#5a4a6a', '#6a4a5a', '#4e4a6e'][i % 3], '#2a2238', n * 0.5));
    if (i % 2) dot((x0 + x1) / 2, lerp(top, bot, 0.3), lerp(2, 9, q), '#ffcf7a');
  }
  shape(() => { g.moveTo(vx - 40, vy + 34); g.lineTo(vx + 40, vy + 34); g.lineTo(560, 900); g.lineTo(-170, 900); g.closePath(); }, '#3a3644');
  if (wall > 0) k.fade(wall, () => { box(vx - 52, vy - 56, 104, 92, '#c2ad94'); for (let y = vy - 44; y < vy + 36; y += 14) k.line([[vx - 52, y], [vx + 52, y]], '#b29c84', 1.5); glow(vx, vy + 10, 90, 0.5, '255,236,190'); });
  else glow(vx, vy, 60, 0.35, '255,190,140');
}

/** 厨房的窗口（晚上，从屋里看出去）。outside 窗外（画板坐标，已经裁好）；mosq 0–1 蚊子在窗口排队 */
export function kitchenWindow(k, now, { mosq = 0, outside } = {}) {
  const { g, box, line, dot, shape, glow } = k;
  box(-60, -60, 560, 1000, '#2b5654'); for (let y = 640; y < 730; y += 30) line([[-60, y], [500, y]], '#336260', 2);
  box(-60, 730, 560, 300, '#6e4532');
  g.save(); shape(() => g.rect(100, 420, 190, 210)); g.clip();
  box(100, 420, 190, 210, '#121a30'); box(100, 520, 190, 110, '#232536'); box(100, 600, 190, 30, '#16171f');
  dot(250, 450, 2, '#c9d4f0'); dot(130, 440, 1.5, '#c9d4f0');
  outside?.(); g.restore();
  for (const [x, y, w, h] of [[92, 412, 206, 10], [92, 412, 10, 224], [288, 412, 10, 224], [191, 412, 8, 220]]) box(x, y, w, h, '#e9dccb');
  box(84, 626, 222, 14, '#e9dccb', 3); glow(195, 520, 160, 0.12, '255,226,170');
  if (mosq > 0) for (let i = 0; i < 9; i++) { const q = ((now * 0.06 + i / 9) % 1), x = lerp(112, 280, q) + Math.sin(now * 9 + i) * 2, y = 500 - Math.sin(q * Math.PI) * 30 + Math.cos(now * 11 + i) * 2; k.fade(mosq, () => { dot(x, y, 3, '#c9cfdc'); line([[x - 6, y - 4], [x, y - 1], [x + 6, y - 4]], 'rgba(230,236,246,.85)', 1.6); line([[x - 3, y + 2], [x - 6, y + 6]], '#c9cfdc', 1); line([[x + 3, y + 2], [x + 6, y + 6]], '#c9cfdc', 1); }); }
}

/** 店里一面墙：柜台、两盏灯、墙上的钟（min 长针的角度，弧度；null 不画） */
export function shopWall(k, now, { min = null, glare = -1, door = null } = {}) {
  const { g, box, line, shape, glow, at } = k;
  box(-60, -60, 560, 1000, '#3a271f'); for (let x = -40; x < 480; x += 64) line([[x, -60], [x, 700]], '#33221b', 3);
  box(-60, 700, 560, 300, '#6a4836'); for (let x = -40; x < 520; x += 90) line([[x, 700], [x - 60, 880]], '#593b2c', 2);
  for (const x of [70, 330]) { line([[x, -60], [x, 40]], '#1f1511', 3); shape(() => { g.moveTo(x - 24, 56); g.quadraticCurveTo(x, 22, x + 24, 56); g.closePath(); }, '#e8b04a'); glow(x, 96, 260, 0.32); }
  box(-60, 610, 150, 18, '#a8785a', 3); box(-50, 628, 130, 72, '#7c5440'); at(20, 604, () => { g.rotate(-0.05); box(-24, -5, 48, 8, '#fbf7ee', 1); });
  if (min !== null) clockFace(k, 306, 496, 30, min, glare);
  if (door) wheelDoor(k, door.x, 700, door.open ?? 0, now);
}
/** 钟面。r 半径；min 长针角度；glare 0–1 布擦过的亮光位置（<0 不画） */
export function clockFace(k, x, y, r, min, glare = -1) {
  const { dot, line, g, shape } = k;
  dot(x, y, r * 1.18, '#5c4030'); dot(x, y, r, '#fbf5ea');
  for (let i = 0; i < 60; i++) { const a = (i / 60) * 6.283, l = i % 5 ? 0.08 : 0.16; line([[x + Math.cos(a) * r * (0.92 - l), y + Math.sin(a) * r * (0.92 - l)], [x + Math.cos(a) * r * 0.92, y + Math.sin(a) * r * 0.92]], '#5a4a40', i % 5 ? r * 0.025 : r * 0.06); }
  const h = -1.571 + 2.6; line([[x, y], [x + Math.cos(h) * r * 0.5, y + Math.sin(h) * r * 0.5]], '#2d2230', r * 0.1);
  line([[x, y], [x + Math.cos(min) * r * 0.78, y + Math.sin(min) * r * 0.78]], '#2d2230', r * 0.06); dot(x, y, r * 0.07, '#c23b2e');
  if (glare >= 0 && glare <= 1) k.fade(Math.sin(glare * Math.PI) * 0.8, () => { g.save(); shape(() => g.arc(x, y, r, 0, 7)); g.clip(); const gx = lerp(x - r * 1.4, x + r * 1.4, glare); shape(() => { g.moveTo(gx - r * 0.2, y - r * 1.2); g.lineTo(gx + r * 0.15, y - r * 1.2); g.lineTo(gx - r * 0.25, y + r * 1.2); g.lineTo(gx - r * 0.6, y + r * 1.2); g.closePath(); }, 'rgba(255,255,255,.75)'); g.restore(); });
}
/** 很重的门，钉着一个铜轮子（比林未的脸大）。open 0–1：往里推开（左边是铰链），门后的光透出来 */
export function wheelDoor(k, x, y, open = 0, now = 0) {
  const { g, box, line, dot, glow, at, shape } = k, w = 130, h = 270;
  box(x - 10, y - h - 10, w + 20, h + 10, '#1c120e', 3); box(x, y - h, w, h, '#fff2c8'); glow(x + w / 2, y - h / 2, 200 + Math.sin(now * 2) * 6, 0.75 * open, '255,238,190');
  at(x, y - h, () => {
    g.scale(Math.max(0.12, 1 - 0.86 * ease(open)), 1);
    box(0, 0, w, h, '#4a3022'); for (let i = 1; i < 4; i++) line([[(w / 4) * i, 6], [(w / 4) * i, h - 6]], '#3d271b', 3);
    for (const yy of [24, h - 24]) for (let i = 0; i < 6; i++) dot(14 + i * 20, yy, 3.4, '#2a1a12');
    const cx = w / 2, cy = h * 0.42, r = 30; // 铜轮子
    shape(() => g.arc(cx, cy, r, 0, 7), null, '#c08a3e', 6); shape(() => g.arc(cx, cy, r - 8, 0, 7), null, '#a8742e', 2);
    for (let i = 0; i < 8; i++) { const a = (i / 8) * 6.283; line([[cx, cy], [cx + Math.cos(a) * (r - 2), cy + Math.sin(a) * (r - 2)]], '#b8813a', 3.5); }
    dot(cx, cy, 7, '#d9a24e'); dot(w - 16, h * 0.56, 5, '#c08a3e');
  });
  box(x + w / 2 - 30, y - h - 40, 60, 24, '#c2936a', 2); line([[x + w / 2 - 20, y - h - 31], [x + w / 2 + 20, y - h - 31]], '#4a2f1f', 3); line([[x + w / 2 - 20, y - h - 23], [x + w / 2 + 8, y - h - 23]], '#4a2f1f', 3);
}

/** 门后的平地。sun [x,y] 太阳在哪里；far 两边人群的浓淡；pan 往左右挪 */
export function kuru(k, now, { sun = [150, 430], pan = 0, armies = 1 } = {}) {
  const { g, box, shape, dot, glow, line } = k;
  k.sky('#e9c98c', '#f4dfb4', '#f0d39a', 560);
  glow(sun[0], sun[1], 240, 0.75, '255,240,200'); dot(sun[0], sun[1], 34, '#fff4d8');
  shape(() => { g.moveTo(-400, 548); g.quadraticCurveTo(0, 500, 200, 530); g.quadraticCurveTo(420, 500, 800, 548); g.closePath(); }, '#d6b98a');
  box(-400, 540, 1200, 500, '#c9a66c'); const r = seeded(19); for (let i = 0; i < 30; i++) box(r() * 520 - 60, 600 + r() * 260, 10 + r() * 18, 3, '#b8925c', 2);
  shape(() => { g.moveTo(170 + pan, 540); g.lineTo(225 + pan, 540); g.lineTo(560, 1000); g.lineTo(-170, 1000); g.closePath(); }, '#d8bb85'); // 中间空着的一条
  if (armies <= 0) return;
  k.fade(armies, () => {
    const q = seeded(23);
    for (const [row, y, z, col] of [[0, 546, 0.3, '#9a8a8e'], [1, 558, 0.36, '#8a7a82'], [2, 574, 0.44, '#7a6a76']]) {
      for (let i = 0; i < 46; i++) {
        const side = i % 2 ? 1 : -1, n = Math.floor(i / 2), x = side < 0 ? 150 + pan - 14 - n * (22 + row * 4) - q() * 8 : 245 + pan + 14 + n * (22 + row * 4) + q() * 8;
        if (x < -440 || x > 840) continue;
        if (n % 3 === 1) line([[x + 8, y - 4], [x + 8, y - 70 * z - 40]], col, 1.6); // 竖着的长杆
        figure(k, x, y, z, { col, flag: n % 5 === 2 ? ['#a0503c', '#c08a3e', '#5a6a8a'][(n + row) % 3] : null });
      }
    }
  });
}
/** 远处一排举起号角的人。up 0–1；now 声音一圈圈出去 */
export function horns(k, now, up) {
  for (let i = 0; i < 9; i++) {
    const x = -30 + i * 54, y = 572 + (i % 2) * 10, z = 0.62 + (i % 3) * 0.05, u = ease(up * 1.6 - i * 0.07);
    figure(k, x, y, z, { col: '#6f5e70', horn: u });
    if (u > 0.9) for (let j = 0; j < 2; j++) { const q = (now * 0.7 + j / 2 + i * 0.13) % 1; k.fade((1 - q) * 0.7, () => k.shape(() => k.g.arc(x + 30 * z, y - 84 * z, 8 + q * 40, -1.2, 0.6), null, '#fff6dc', 3)); }
  }
}
/** 对面站着的人：老的、白头发的、跟他差不多的、很年轻的。从近到远三排 */
export function kin(k, now, { pan = 0, a = 1 } = {}) {
  const r = seeded(41);
  k.fade(a, () => {
    for (const [y, z, col] of [[600, 0.62, '#8a7682'], [640, 0.8, '#7a6874'], [690, 1, '#6a5866']]) for (let i = 0; i < 9; i++) {
      const x = -40 + i * 58 + (y === 640 ? 28 : 0) + pan, h = 0.78 + r() * 0.34, white = r() < 0.35;
      figure(k, x, y, z * h, { col, white: white ? 1 : 0, flag: y === 600 && i % 3 === 1 ? '#a0503c' : null });
    }
  });
}
/** 四匹白马。x,y 车的前面、地上 */
export function whiteHorses(k, x, y, now) {
  for (const [dx, dy, z, col, p] of [[-130, -14, 1.05, '#e4ddd0', 0.2], [-216, -14, 1.05, '#e4ddd0', 1.4], [-110, 0, 1.15, '#f7f3ea', 0.7], [-196, 0, 1.15, '#f7f3ea', 2.1]]) horse(k, x + dx, y + dy, z, p + Math.sin(now * 0.5) * 0.02, col);
}
/** 车：车板、车栏、很高的车轮。people 画站在车上的人（画在车栏后面）。floor 车板的高度 */
export const FLOOR = 130;
export function chariot(k, x, y, people) {
  const { g, box, line, dot, shape } = k, fy = y - FLOOR;
  line([[x - 86, fy + 8], [x - 150, y - 70]], '#6a4a34', 8);
  line([[x + 92, fy - 30], [x + 92, fy - 230]], '#6a4a34', 4); shape(() => { g.moveTo(x + 92, fy - 230); g.lineTo(x + 140, fy - 218); g.lineTo(x + 92, fy - 202); g.closePath(); }, '#d0803a');
  people?.();
  box(x - 90, fy, 190, 16, '#6a4a34', 3);
  shape(() => { g.moveTo(x - 98, fy + 12); g.quadraticCurveTo(x - 104, fy - 34, x - 76, fy - 40); g.lineTo(x + 98, fy - 40); g.lineTo(x + 98, fy + 12); g.closePath(); }, '#a0673c');
  line([[x - 80, fy - 38], [x + 96, fy - 38]], '#e8b04a', 4);
  const cx = x + 40, cy = y - 80, r = 80;
  shape(() => g.arc(cx, cy, r, 0, 7), null, '#6a4428', 12); shape(() => g.arc(cx, cy, r - 9, 0, 7), null, '#8a5a36', 4);
  for (let i = 0; i < 10; i++) { const a = (i / 10) * 6.283; line([[cx, cy], [cx + Math.cos(a) * (r - 6), cy + Math.sin(a) * (r - 6)]], '#7a5232', 5); }
  dot(cx, cy, 13, '#5a3a24'); dot(cx, cy, 5, '#c08a3e');
}

/** 晚上厨房的桌子（从上面看）：数学簿、一张纸（背面朝上）、一碗花生。route 0–1 路画到哪；marks 记号；fold 0–1 纸折起来收进书包 */
export const ROUTE = [[236, 560], [236, 500], [244, 488], [300, 470], [326, 446], [312, 424], [292, 410], [292, 396]];
export function tableTop(k, now, { route = 0, mosque = 0, palm = 0, sick = 0, sea = 0, fold = 0, pen = null } = {}) {
  const { g, box, line, dot, shape, at, glow } = k;
  box(-60, -60, 560, 1000, '#7a5a44'); for (let y = 330; y < 860; y += 52) line([[-60, y], [500, y]], '#6c4e3a', 3); glow(195, 480, 300, 0.4, '255,214,150');
  // 数学簿：打开，上面是家到学校的路
  box(26, 372, 156, 200, '#3b56a0', 5); box(32, 378, 72, 188, '#f4efe4', 2); box(106, 378, 72, 188, '#f6f2e8', 2);
  for (let i = 0; i < 9; i++) { line([[38, 398 + i * 19], [98, 398 + i * 19]], '#d6dce8', 1.5); line([[112, 398 + i * 19], [172, 398 + i * 19]], '#d6dce8', 1.5); }
  line([[130, 548], [130, 500], [160, 486], [160, 420], [140, 404]], '#6a6a76', 3); for (const [a, b] of [[130, 500], [160, 420]]) shape(() => g.arc(a, b, 7, 0, 7), null, '#6a6a76', 2); box(124, 548, 12, 10, '#6a6a76', 1);
  // 一碗花生
  shape(() => g.ellipse(196, 646, 52, 18, 0, 0, 7), '#e9dccb'); shape(() => g.ellipse(196, 642, 42, 12, 0, 0, 7), '#b98a52');
  const r = seeded(6); for (let i = 0; i < 12; i++) { const x = 168 + r() * 56, y = 636 + r() * 10; dot(x, y, 4, '#d9a55a'); dot(x + 5, y - 1, 3.6, '#d9a55a'); }
  // 纸，背面朝上（透出一点反过来的字迹）
  const f = ease(fold);
  at(lerp(280, 330, f), lerp(476, 690, f), () => {
    g.rotate(0.04 - f * 0.2); g.scale(1 - f * 0.55, 1 - f * 0.75);
    box(-76, -104, 152, 208, '#fbf7ee', 3); for (let i = 0; i < 2; i++) line([[60 - i * 6, -6 + i * 26], [-30 + i * 10, -6 + i * 26]], '#f1ece2', 4);
    g.translate(-280, -476);
    const n = route * (ROUTE.length - 1), i = Math.floor(n), p = ROUTE.slice(0, i + 1);
    if (i < ROUTE.length - 1) p.push([lerp(ROUTE[i][0], ROUTE[i + 1][0], n - i), lerp(ROUTE[i][1], ROUTE[i + 1][1], n - i)]);
    if (route > 0) { box(228, 556, 16, 14, '#5a5a66', 2); line(p, '#5a5a66', 3.5); }
    if (mosque > 0) k.fade(mosque, () => { box(256, 486, 18, 12, '#f4f6f8', 1); shape(() => g.arc(265, 486, 9, 3.14, 6.28), '#f4f6f8'); shape(() => g.arc(265, 486, 9, 3.14, 6.28), null, '#5a5a66', 1.6); line([[256, 498], [274, 498], [274, 486]], '#5a5a66', 1.6); line([[278, 500], [278, 478]], '#5a5a66', 1.6); dot(278, 476, 2, '#5a5a66'); });
    if (palm > 0) k.fade(palm, () => { line([[346, 470], [342, 440]], '#5a5a66', 2.4); for (const a of [-2.6, -1.9, -1.2, -0.5]) line([[342, 440], [342 + Math.cos(a) * 14, 440 + Math.sin(a) * 9 + 4]], '#5a5a66', 2.4); dot(344, 444, 2.6, '#5a5a66'); });
    if (sick > 0) k.fade(sick, () => { shape(() => { g.moveTo(330, 424); for (let t = 0; t < 12; t++) { const a = t * 0.9, q = 1 + t * 0.7; g.lineTo(340 + Math.cos(a) * q, 412 + Math.sin(a) * q); } }, null, '#5a5a66', 1.6); for (const yy of [446, 452]) line([[300, yy], [312, yy]], '#5a5a66', 1.6); });
    if (sea > 0) k.fade(sea, () => { for (const yy of [390, 398]) shape(() => { g.moveTo(258, yy); for (let t = 0; t < 4; t++) g.quadraticCurveTo(264 + t * 16, yy - 6, 272 + t * 16, yy); }, null, '#3b6fb0', 2.4); });
  });
  if (fold > 0) { box(300, 700, 90, 70, '#c23b2e', 8); box(312, 690, 66, 18, '#a33030', 6); }
  if (pen) { const [x, y] = pen; at(x, y, () => { g.rotate(0.5); line([[0, 0], [0, -10]], '#e7c9a0', 5); line([[0, -12], [0, -90]], '#e0a32e', 8); }); }
}

/** 数学簿那一页，近看：家到学校的路，爸爸画的圈圈。press 0–1 手指按住那个圈 */
export function mapPage(k, now, press = 0) {
  const { g, box, line, dot, shape, glow } = k;
  box(-60, -60, 560, 1000, '#3a2c36'); glow(195, 520, 260, 0.3); box(30, 390, 330, 260, '#3b56a0', 6); box(38, 396, 314, 248, '#f4efe4', 3);
  for (let i = 0; i < 12; i++) line([[46, 414 + i * 19], [344, 414 + i * 19]], '#d6dce8', 1.5);
  const p = [[90, 620], [90, 560], [150, 540], [150, 470], [226, 470], [226, 430], [300, 420]];
  line(p, '#5a5a66', 5); box(80, 614, 20, 16, '#5a5a66', 2);
  for (const [a, b] of [[90, 560], [150, 540]]) shape(() => g.arc(a, b, 9, 0, 7), null, '#5a5a66', 2.4);
  shape(() => g.arc(226, 470, 22, 0, 7), null, '#3a3a46', 4); // 学校前面那个路口：爸爸画的圈
  box(292, 400, 30, 24, '#5a5a66', 2);
  if (press > 0) {
    const t = ease(press), x = lerp(380, 232, t), y = lerp(760, 482, t);
    line([[x + 120, y + 260], [x + 6, y + 14]], '#f6bd3b', 30); line([[x + 4, y + 30], [x, y]], SKIN, 16); dot(x, y, 9, SKIN);
    if (press > 0.95) { const q = (now * 0.8) % 1; k.fade(1 - q, () => shape(() => g.arc(226, 470, 22 + q * 26, 0, 7), null, '#e0a32e', 3)); }
  }
}

/** 学校门口：校车停着，窗口里的头越来越多。n 0–1 */
export function schoolGate(k, now, n, van) {
  const { box, line, dot } = k;
  k.sky('#8fc3dc', '#cfe4e4', '#f3e6c4', 560);
  box(-60, 420, 560, 290, '#f0dcae'); for (let i = 0; i < 7; i++) box(-30 + i * 70, 450, 40, 46, '#7aa0b4', 3); box(-60, 410, 560, 14, '#c23b2e');
  for (let x = -60; x < 460; x += 18) line([[x, 640], [x, 706]], '#5a6a5a', 3); line([[-60, 650], [460, 650]], '#5a6a5a', 3);
  box(330, 600, 22, 106, '#d8cfc0'); box(-50, 706, 600, 240, '#8d8a86');
  van();
  const heads = Math.floor(n * 9), r = seeded(12);
  for (let i = 0; i < heads; i++) { const w = i % 3, x = 110 + 68 + w * 50 + 10 + r() * 20, y = 724 - 108 + Math.abs(Math.sin(now * 3 + i * 1.7)) * 4; dot(x, y, 9, ['#d49c74', '#8a5a40', '#e7b48c'][i % 3]); dot(x, y - 5, 8, '#1c1730'); }
}

/** 海边：很蓝的海。van 画校车 */
export function seaside(k, now, van) {
  const { g, box, line, shape, dot } = k;
  k.sky('#3f9ad8', '#8fd0f0', '#d8f1f8', 520);
  box(-100, 500, 700, 150, '#0f63b8'); for (let i = 0; i < 9; i++) { const y = 520 + i * 14, o = (now * 14 + i * 37) % 120; for (let x = -100 + o; x < 560; x += 120) line([[x, y], [x + 30, y]], '#3d8ae0', 3); }
  box(-100, 640, 700, 40, '#ead8a8'); box(-100, 680, 700, 300, '#8d8a86'); for (let i = 0; i < 8; i++) line([[-40 + i * 80, 728], [0 + i * 80, 728]], '#e9e4d8', 4);
  for (const x of [20, 370]) { shape(() => { g.moveTo(x, 690); g.quadraticCurveTo(x + 8, 600, x + 18, 520); g.lineTo(x + 26, 522); g.quadraticCurveTo(x + 16, 600, x + 10, 690); g.closePath(); }, '#8a6a4a'); for (const a of [-2.8, -2.2, -1.2, -0.4]) shape(() => { g.moveTo(x + 22, 520); g.quadraticCurveTo(x + 22 + Math.cos(a) * 40, 500 + Math.sin(a) * 30, x + 22 + Math.cos(a) * 66, 520 + Math.sin(a) * 20 + 22); g.quadraticCurveTo(x + 22 + Math.cos(a) * 30, 516 + Math.sin(a) * 16, x + 22, 520); }, '#3f7a46'); dot(x + 22, 524, 6, '#6a5a3a'); }
  van();
}
