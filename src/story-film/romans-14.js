// 《罗马书》第 14 章的画面：什么都吃的和只吃菜的坐同一张桌子；或活或死都是属主的；审判台前；把绊脚的石头搬开。
// 光色照第 9 章：众人 蓝白，被接纳、站住的 暖金，主 金光。审判台上只有光，不画人。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { BRONZE, CLAY, DOTS, FAIR, INK, LEAF, POTS, TILE, WARM, romanProps, scatter } from './romans-9.js';

export const BEATS = [
  { at: '你们要接纳', set: 'take', dur: 7.5, p: {} },
  { at: '有人信什么都可以吃', set: 'market', dur: 7.5, p: {} },
  { at: '吃的人不可看不起', set: 'one', dur: 8, p: {} },
  { at: '竟论断别人的家仆', set: 'stand', dur: 7.5, p: {} },
  { at: '有人看这一天比那一天重要', set: 'days', dur: 8, p: {} },
  { at: '看重日子的人，是为主看重', set: 'thanks', dur: 7, p: {} },
  { at: '没有一个人是为自己活', set: 'belong', dur: 8, p: {} },
  { at: '基督死了又活了', set: 'both', dur: 8, p: {} },
  { at: '你又为什么看不起你的弟兄', set: 'seat', dur: 7.5, p: {} },
  { at: '人人的膝都要向我跪下', set: 'bow', dur: 7, p: {} },
  { at: '为自己的事作出交代', set: 'account', dur: 7.5, p: {} },
  { at: '不给弟兄放下绊脚石', set: 'clear', dur: 7.5, p: {} },
  { at: '没有一样东西本身是不洁净的', set: 'clean', dur: 7.5, p: {} },
  { at: '因为食物而忧愁', set: 'hurt', dur: 7.5, p: {} },
  { at: '上帝的国不在于吃喝', set: 'kingdom', dur: 7.5, p: {} },
  { at: '彼此造就的事', set: 'raise', dur: 7.5, p: {} },
  { at: '不要为了食物毁掉', set: 'wall', dur: 7.5, p: {} },
  { at: '不吃肉，不喝酒', set: 'without', dur: 7.5, p: {} },
  { at: '你有的信，你自己', set: 'quiet', dur: 7, p: {} },
  { at: '心里疑惑的人如果吃了', set: 'doubt', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));

const FAR = scatter(18, L, R, 234, 262, 97, 30).filter(([x]) => x < -10 || x > 410);
const ALL = scatter(46, -210, 610, 196, 262, 59, 25);

const sets = (K0) => {
  const K = romanProps(K0), { g, at, ell, fill, hills, ink, light, path, ring, seg, sky, water, haze, ground, scene, fade, poly, box, bowl, lamp, table, rays, flow, house, tileHouse, walk, turned, round, crowd, bundle, temple, jar, grapes, door } = K;
  const far = (now, a = 0.5) => crowd(FAR, now, { a, r: 4.2 });
  const turn = (x, y, q, r = 6.6, c = LAMP, to = WARM) => { if (q > 0) haze(x, y, r * 5.5, 0.8 * q); light(x, y, r, c, 1 - q); light(x, y, r * 1.08, to, q); };
  const print = (x0, y0, x1, y1, k, c = LAMP, a = 0.6) => { const n = Math.max(2, Math.round(Math.hypot(x1 - x0, y1 - y0) / 12)); for (let m = 0; m < n * k; m++) { ell(lerp(x0, x1, m / n), lerp(y0, y1, m / n) + (m % 2) * 4, 2.3, 1.2); fill(`rgba(${c},${a})`); } };
  const night = (H) => { g.fillStyle = '#17172a'; g.fillRect(L, -400, R - L, H + 400); ground(H, 0.5); };
  /** 盘里的烤肉：一整只烤羊腿，切下两片，盘底在 (x, y) */
  const meat = (x, y, z = 1, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(z, z); ell(0, -2, 27, 6); fill('#7a4a30'); ink(CLAY, 1, 1.3); seg(14, -14, 31, -20, FAIR, 1, 3.4); g.beginPath(); g.moveTo(20, -16); g.quadraticCurveTo(8, -26, -10, -21); g.quadraticCurveTo(-25, -15, -20, -5); g.quadraticCurveTo(-6, -1, 8, -6); g.quadraticCurveTo(16, -10, 20, -16); fill('#8a4a2c'); ink('240,170,110', 1, 1.2); for (const m of [-12, -4, 4, 11]) seg(m, -19, m + 3, -9, '60,30,20', 0.6, 1.2); for (const m of [10, 17]) { ell(m, -4, 5.5, 2.4, -0.2); fill('#a8604a'); ink('250,214,170', 0.8, 0.9); } }));
  /** 盘里的蔬菜：韭葱、菜叶、豆荚，盘底在 (x, y) */
  const greens = (x, y, z = 1, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(z, z); ell(0, -2, 27, 6); fill('#7a4a30'); ink(CLAY, 1, 1.3); for (let n = 0; n < 11; n++) { const t = -Math.PI * (0.12 + (n / 10) * 0.76); K.leaf(Math.cos(t) * 5, -5 + Math.sin(t) * 2, t, 1.7 + (n % 3) * 0.25, LEAF); } for (const [a1, r] of [[-14, -0.25], [-9, -0.1]]) at(a1, -6, r, () => { seg(-8, 0, 8, 0, '232,240,214', 1, 3.4); seg(8, 0, 18, -4, LEAF, 1, 2.6); seg(8, 0, 19, 1, LEAF, 1, 2.2); }); for (const [a1, b] of [[8, -5], [15, -6], [11, -9]]) { ell(a1, b, 3, 3); fill('#7fae62'); ink('200,226,160', 1, 0.8); } }));
  const cooks = (x, y, z = 1) => turned(x, y, 18 * z, POTS.cook, {});
  /** 审判台：几级石阶上一方石座 */
  const bema = (x, H, now, k) => { for (let n = 0; n < 4; n++) box(x - 92 + n * 14, H - (n + 1) * 13, 184 - n * 28, 13, '#26335a', PALE, 1, 1.4); box(x - 26, H - 86, 52, 34, '#33447a', LAMP, 1, 1.5); box(x - 32, H - 92, 64, 7, '#3d5190', LAMP, 1, 1.2); haze(x, H - 118, 130, 0.95 * k); light(x, H - 120, 15, GOLD, k); rays(x, H - 120, 24, 48, now, 0.9 * k); };
  return {
    take({ s, now }) {
      const H = 220, k = ramp(s, 0.8, 3.8), q = ramp(s, 3.6, 5.6); scene(H, 1, 0.4); K.room(242, H, 250, 142, { now, lit: 0.75 }); K.box(110, H - 80, 18, 80, 'rgba(250,196,110,0.85)', CLAY, 1, 1.6); haze(118, H - 30, 90, 0.75); table(252, H - 24, 100, 24); round(236, H - 27, 1); round(258, H - 27, 1); cooks(282, H - 27); const x = lerp(-10, 172, k), o = 1 - ramp(s, 3, 3.8); print(-30, 238, Math.min(x, 118), 238, 1); // 有个光很弱的人站在门外，里头的人出来接，把他带到桌边
      const y = 226 - walk(now, k < 1); haze(x, y, 40, 0.3); light(x, y, lerp(5, 6.8, q), LAMP, lerp(0.45, 1, q)); if (q > 0) haze(x, y, 40, 0.8 * q); const gx = lerp(204, x + 22, ramp(s, 0.2, 1.6)); light(k > 0 ? Math.max(gx, x + 20) : gx, y, 7.4, WARM, 1); [[232, 208], [274, 208], [312, 214], [338, 208]].forEach(([a, b]) => light(a, b, 6.4, WARM, 1)); far(now);
    },
    market({ s, now }) {
      const H = 210, k = ramp(s, 0.4, 3), q = ramp(s, 3, 6); scene(H, 1, 0.5); temple(64, 170, 130, 104); K.altar(64, 206, 46, 30, now, 0.7); for (const [x0, a, b] of [[150, 220, 0], [290, 354, 1]]) { box(x0 - 8, 154, 84, 8, '#5a4030', CLAY, 1, 1.3); for (const e of [0, 66]) { seg(x0 + e, 92, x0 + e, H + 6, CLAY, 1, 3); } poly([[x0 - 14, 104], [x0 - 4, 88], [x0 + 70, 88], [x0 + 82, 104]], b ? '#5a4c3a' : '#6a4238', CLAY, 1, 1.3); } // 庙里祭过的肉，搬到旁边的肉铺来卖；有人照吃，有人绕过肉铺，只买菜
      meat(lerp(80, 186, k), lerp(196, 152, k) - Math.sin(Math.PI * k) * 26, 0.95); meat(212, 152, 0.7); greens(306, 152, 0.95); greens(344, 152, 0.75); const a = lerp(110, 190, q); light(a, 226 - walk(now, q > 0 && q < 1), 7.4, WARM, 1); fade(ramp(s, 5.4, 6.4), () => meat(a + 26, 238, 0.7)); const t = ramp(s, 2.8, 6.4), b = lerp(130, 322, t), y = 230 + Math.sin(Math.PI * t) * 14; print(130, 244, b - 6, 246, t); light(b, y - walk(now + 1, t > 0 && t < 1), 7, LAMP, 1); fade(ramp(s, 5.8, 6.8), () => greens(b + 26, 240, 0.7)); far(now);
    },
    one({ s, now }) {
      const H = 214, k = ramp(s, 1.6, 4), q = ramp(s, 3.8, 6.8); night(H); haze(200, 110, 210, 0.35 + 0.55 * q); const d = lerp(58, 0, k); for (const e of [-1, 1]) { const x = 200 + e * (62 + d); box(x - 62, 158, 124, 9, '#5a4030', CLAY, 1, 1.5); for (const f of [-50, 50]) if (k < 0.95 || f === e * 50) seg(x + f, 167, x + f, H + 10, CLAY, 1, 4); } meat(200 - 66 - d, 157, 1.15); greens(200 + 66 + d, 157, 1.15); lamp(200, 156, 0.9 * k + 0.01, now, k); fade(q, () => { round(182, 157, 0.95); round(222, 157, 0.95); }); // 两张桌子拼成一张：这头是肉，那头是菜，中间是同一盏灯、同一个饼
      [[-134, 0], [-104, 26], [-66, 30], [66, 30], [104, 26], [134, 0]].forEach(([a, b], n) => { const x = 200 + a + Math.sign(a) * d; turn(x + (Math.abs(a) > 120 ? Math.sign(a) * 10 : 0), 196 + b, q, 7.4); }); flow((t) => [200 + Math.cos(Math.PI * t) * 130, 150 - Math.sin(Math.PI * t) * 52], now, { k: q, n: 14, sp: 0.16 });
    },
    stand({ s, now }) {
      const H = 218, k = ramp(s, 0.4, 2.2), q = ramp(s, 3, 5.4); scene(H, 1, 0.5); tileHouse(300, H, 120, 100, 0.4 + 0.5 * q); haze(200, -20, 180, 0.9 * q); flow((t) => [lerp(200, 188, t), lerp(-40, 200, t)], now, { k: q, n: 12, sp: 0.25 }); const w = Math.sin(s * 4) * 9 * k * (1 - q), x = 188 + w; jar(x + 18, 214 + Math.abs(w) * 0.6 * (1 - q), 30, 1); haze(x, 212, 50, 0.4 + 0.5 * q); turn(x, 216 - 8 * q, q, 8.4); // 别人家的仆人扛着东西晃了几下；旁人在议论，他却被扶住，站稳了
      [[64, 226], [88, 240], [112, 224]].forEach(([a, b], n) => light(lerp(a + 26 * k, a, q), b, 6.4, LAMP, 0.85)); K.stoa(20, H, 150, 90, 4, 0.7); far(now);
    },
    days({ s, now }) {
      const k = cl(s / 7), H = 212; sky(1); hills(H - 4, L, R, 0.6); ground(H, 0.4); // 七个日子从天上走过：左边这家只在第七天多点一盏灯，右边这家天天都点一样的灯
      for (let n = 0; n < 7; n++) { const t = (n + 0.5) / 7, x = lerp(30, 370, t), y = 96 - Math.sin(Math.PI * t) * 56, q = ramp(k, n / 7, n / 7 + 0.1), sp = n === 6; haze(x, y, sp ? 44 : 26, (sp ? 0.9 : 0.5) * q); ring(x, y, sp ? 12 : 8, sp ? GOLD : PALE, 0.7, 1.4); light(x, y, sp ? 11 : 7, sp ? GOLD : FAIR, q); } house(100, H, 110, 76, 0.2 + 0.7 * ramp(k, 0.86, 0.96)); tileHouse(300, H, 110, 66, 0.75); for (let n = 0; n < 7; n++) { const q = ramp(k, n / 7, n / 7 + 0.1); lamp(52 + n * 15, 240 + (n % 2) * 8, 0.42, now, n === 6 ? q : 0.03); lamp(252 + n * 15, 240 + (n % 2) * 8, 0.42, now, 0.75 * q); } haze(142, 236, 40, 0.8 * ramp(k, 0.88, 1)); light(38, 224, 6.6, WARM, 1); light(166, 222, 6.6, WARM, 1); light(236, 222, 6.6, WARM, 1); light(368, 224, 6.6, WARM, 1); far(now);
    },
    thanks({ s, now }) {
      const H = 210, k = ramp(s, 0.6, 5.4); scene(H, 1, 0.5); haze(200, 0, 190, 0.95 * k); light(200, 6, 11, GOLD, k); const V = [[70, 0], [200, 1], [330, 2]]; V.forEach(([x, n]) => { const q = ramp(s, 0.3 + n * 0.9, 2.2 + n * 0.9); box(x - 42, 196, 84, 8, '#5a4030', CLAY, 1, 1.4); for (const e of [-32, 32]) seg(x + e, 204, x + e, 224, CLAY, 1, 3); if (n === 0) { lamp(x - 18, 194, 0.85, now, 1); round(x + 20, 195, 0.9); round(x + 16, 189, 0.9); } else if (n === 1) meat(x, 195, 1.05); else greens(x, 195, 1.05); flow((t) => [lerp(x, 200, ease(t)), lerp(178, 12, t)], now, { k: q, n: 13, sp: 0.2, ph: n * 0.3 }); haze(x, 180, 60, 0.6 * q); turn(x - 26, 236, q, 6.8); turn(x + 26, 240, q, 6.8); }); far(now); // 守节的、吃肉的、吃菜的，谢恩的光都升到同一处
    },
    belong({ s, now }) {
      const k = ramp(s, 0.3, 6.6); sky(1); hills(196, L, R, 0.7); g.fillStyle = '#101a34'; g.fillRect(L, 198, R - L, 300); { const q = g.createLinearGradient(0, 120, 0, 270); q.addColorStop(0, 'rgba(255,206,130,0)'); q.addColorStop(0.5, `rgba(255,206,130,${0.42 * k})`); q.addColorStop(1, 'rgba(255,206,130,0)'); g.fillStyle = q; g.fillRect(L, 120, R - L, 150); } // 左边是过日子的家，右边是凿在石壁里的坟；一条金色的光从这头铺到那头，走着的人在里头，灯熄了的人也在里头
      tileHouse(24, 190, 84, 62, 0.8); poly([[262, 196], [270, 140], [304, 112], [352, 108], [396, 134], [420, 196]], '#22305a', PALE, 1, 1.6); g.beginPath(); g.moveTo(326, 192); g.lineTo(326, 162); g.quadraticCurveTo(341, 146, 356, 162); g.lineTo(356, 192); g.closePath(); fill('#070b18'); ink(PALE, 0.9, 1.4); haze(341, 180, 50, 0.7 * k); poly([[300, 194], [298, 176], [306, 164], [318, 164], [324, 176], [322, 194]], '#33416b', PALE, 1, 1.4); const Y = (x) => 212 + Math.sin(x * 0.012) * 10; for (let n = 0; n < 70; n++) { const x = lerp(L, R, (((n / 70 + now * 0.012) % 1) + 1) % 1); ell(x, Y(x) + (DOTS[n % 90][0] - 0.5) * 34, 1.8, 1.8); fill(`rgba(255,226,158,${0.75 * k})`); } for (let n = 0; n < 9; n++) { const x = -60 + n * 64, y = Y(x) - 4 + (n % 2) * 12, dead = n > 5; if (dead) { ring(x, y, 7, FAIR, 0.55 + 0.45 * k, 1.8); haze(x, y, 32, 0.7 * k); } else { haze(x, y, 32, 0.5 * k); light(x, y - Math.abs(Math.sin(now * 3 + n)) * 2, 7, LAMP, 1); } } const x = lerp(10, 250, k), y = Y(x) - 24, o = ramp(s, 5, 6.6); light(x, y, 8.6, WARM, 1 - o); ring(x, y, 8.4, FAIR, o, 2); haze(x, y, 50, 0.9);
    },
    both({ s, now }) {
      const H = 128, a = ramp(s, 0.2, 2.2), b = ramp(s, 3, 6.4); sky(1); hills(H, L, R, 0.7); K.cross(330, H, 62); g.fillStyle = '#0c1226'; g.fillRect(L, H, R - L, 400); seg(L, H, R, H, PALE, 0.7, 1.4); for (let n = 0; n < 40; n++) { const [u, v] = DOTS[n]; seg(lerp(-300, 700, u), H + 12 + v * 130, lerp(-300, 700, u) + 14, H + 13 + v * 130, PALE, 0.15, 1); } // 光沉到地底，那里都是熄了的灯；又从地底升起来，底下的圈也一个个亮了
      const y = b > 0 ? lerp(226, 66, b) : lerp(92, 226, a), v = a >= 1 && b <= 0 ? 0.35 : 1; haze(200, y, lerp(60, 150, b), 0.9 * v); if (b > 0) for (let n = 0; n < 12; n++) { ell(200 + Math.sin(n * 2.1) * 4, lerp(226, y, n / 12), 2, 2); fill(`rgba(255,226,158,${0.8 * (n / 12)})`); } [[60, 190], [104, 222], [146, 178], [256, 184], [300, 224], [344, 192], [-20, 214], [420, 214], [-80, 186], [476, 184]].forEach(([x, yy], n) => { const q = ramp(s, 3.8 + (n % 5) * 0.45, 5 + (n % 5) * 0.45); ring(x, yy, 7, PALE, 0.75 * (1 - q), 1.6); turn(x, yy, q, 6.8, LAMP, WARM); if (q <= 0) { ell(x, yy, 6, 6); fill('#0c1226'); } }); [[70, 118], [110, 120], [290, 120], [370, 118]].forEach(([x, yy]) => light(x, yy, 5.6, WARM, 0.4 + 0.6 * b)); light(200, y, 11, GOLD, v); rays(200, y, 18, 36, now, ramp(s, 5.6, 7));
    },
    seat({ s, now }) {
      const H = 200, k = ramp(s, 0.6, 5); scene(H, 1, 0.3); bema(200, H, now, ramp(s, 1.6, 4)); [[90, 232], [122, 244], [152, 230], [184, 246], [216, 232], [248, 246], [280, 230], [312, 242]].forEach(([x, y], n) => { const j = n === 1 || n === 2, X = j ? lerp(n === 1 ? 20 : 48, x, k) : lerp(x + (x < 200 ? -240 : 240), x, k); light(X, y - walk(now + n, k < 1), 6.8, LAMP, 1); haze(X, y, 30, 0.5 * k); }); print(20, 254, 330, 254, k); far(now); // 刚才还互相挑剔的，和众人一起，都站到同一个台前
    },
    bow({ s, now }) {
      const k = ramp(s, 0.8, 3.6), q = ramp(s, 3, 6); sky(1); hills(174, L, R, 0.5); ground(176, 0.4); haze(200, 60, 240, 0.95); light(200, 62, 17, GOLD, 1); rays(200, 62, 28, 64, now, 1); ALL.forEach(([x, y, t], n) => { const h = Math.abs(x - 200) / 420, b = ramp(k, h * 0.6, h * 0.6 + 0.4), Y = lerp(y - 28, y, b); light(x, Y, 6, LAMP, 1 - q * 0.8); light(x, Y, 6, WARM, q); if (q > 0 && n % 2 === 0) { const u = (((now * 0.2 + n * 0.37) % 1) + 1) % 1; ell(lerp(x, 200, u * u), lerp(Y - 8, 90, u), 1.8, 1.8); fill(`rgba(255,226,158,${q * (1 - u) * 0.95})`); } }); // 站着的一大片，从近到远都低了下去，赞美的光升起来
    },
    account({ s, now }) {
      const H = 214, X = [70, 156, 244, 330]; scene(H, 1, 0.3); haze(200, -10, 210, 0.75); X.forEach((x, n) => { const o = ramp(s, 0.4 + n * 0.9, 2.2 + n * 0.9); box(x - 36, H - 46, 72, 7, '#5a4030', CLAY, 1, 1.3); for (const e of [-28, 28]) seg(x + e, H - 39, x + e * 1.12, H + 4, CLAY, 1, 3); K.scroll(x, H - 74, 50, 40, 0.08 + 0.92 * o, 1); haze(x, H - 72, 44, 0.7 * o); flow((t) => [lerp(x, 200, 0.15 * t), lerp(-20, H - 100, t)], now, { k: o, n: 6, sp: 0.25, ph: n * 0.3, r: 1.8 }); turn(x, 238, o, 7.4); }); far(now); // 一人面前一卷，摊开的都是自己的，没有别人的
    },
    clear({ s, now }) {
      const H = 178, k = ramp(s, 0.6, 3.4), q = ramp(s, 3.6, 6.8); scene(H, 1, 0.6); K.road((t) => [lerp(L, R, t), 214 + Math.sin(t * 5) * 4], () => 20, { n: 40 }); const sx = lerp(220, 246, k), sy = lerp(218, 256, k); at(sx, sy, k * 1.6, () => { poly([[-22, 8], [-20, -8], [-6, -16], [14, -13], [24, 0], [18, 12], [-4, 15]], '#3a4774', LAMP, 1, 1.6); path([[-14, -4], [-2, -8], [6, 2]]); ink(PALE, 0.5, 1); }); [[170, 226, 0.5], [262, 206, 0.4]].forEach(([x, y, z], n) => { const t = ramp(s, 1 + n, 3 + n); at(lerp(x, x + 10, t), lerp(y, n ? 174 : 254, t), t, () => { g.scale(z, z); poly([[-22, 8], [-20, -8], [-6, -16], [14, -13], [24, 0], [18, 12], [-4, 15]], '#3a4774', LAMP, 1, 2); }); }); // 有人把路上的石头推到一边，后头光弱的那一个平平安安走过去
      haze(sx - 34, sy - 8, 46, 0.8); light(lerp(170, sx - 32, ramp(s, 0, 0.8)), lerp(206, sy - 8, k), 8, WARM, 1); const x = lerp(20, 352, q); print(-20, 220, x - 6, 220, 1); light(x, 208 - walk(now, q > 0 && q < 1), 5.6, LAMP, 0.7); haze(x, 208, 40, 0.8 * ramp(s, 6, 7)); tileHouse(420, H, 90, 62, 0.8); far(now, 0.3);
    },
    clean({ s, now }) {
      const H = 216, k = ramp(s, 0.4, 3), q = ramp(s, 3.4, 5.4); night(H); haze(200, -10, 240, 0.9 * k); table(200, 180, 340, 46); meat(84, 177, 1.15); greens(150, 177, 1.1); K.grapes(212, 160, 1.3); turned(262, 177, 42, POTS.jug, {}); round(318, 178, 1.2); for (const x of [84, 150, 212, 262, 318]) haze(x, 160, 44, 0.7 * k); // 光照下来，桌上样样都干净；只是右边那一个心里过不去，他眼前的那盘就蒙着一层灰
      for (const x of [84, 150, 212, 262, 318]) flow((t) => [lerp(200, x, t), lerp(-30, 140, t)], now, { k, n: 6, sp: 0.2, ph: x * 0.013, r: 1.9 }); [[70, 226], [140, 236], [210, 230]].forEach(([x, y]) => light(x, y, 7.2, WARM, 1)); light(344, 232, 7.2, LAMP, 1); for (let n = 0; n < 7; n++) { const [u, v] = DOTS[n + 12]; haze(318 + (u - 0.5) * 60 + Math.sin(now * 0.5 + n) * 6, 162 + (v - 0.5) * 34, 26, 0.75 * q, '58,62,84'); }
    },
    hurt({ s, now }) {
      const H = 214, k = ramp(s, 0.6, 3), q = ramp(s, 3.8, 6.4); scene(H, 0.9, 0.4); K.cross(338, 212, 110); haze(338, 130, 100, 0.75 * q); table(120, 186, 120, 40); const mx = 120; meat(mx, 184, 1.15, 1 - 0.75 * q); const x = lerp(168, 264, k); print(170, 238, x - 4, 238, k); haze(x, 226, 50, 0.85 * q); light(x, 226, lerp(7, 5, k) + 2 * q, LAMP, lerp(1, 0.4, k) + 0.6 * q); if (q < 1) for (let n = 0; n < 2; n++) { const t = (((now * 0.4 + n / 2) % 1) + 1) % 1; ell(x + n * 5 - 2, 234 + t * 14, 1.5, 2.4); fill(`rgba(176,206,250,${k * (1 - t) * (1 - q)})`); } const bx = lerp(66, 238, q); if (q > 0) { print(70, 246, bx, 246, q, '255,226,158'); } haze(bx, 226, 40, 0.6); light(bx, lerp(214, 226, q), 7.6, WARM, 1); // 看见桌上那盘肉，弟兄难过地走开了；这一个就把肉放下，追出去陪他。远处是基督为他死的十字架
      far(now);
    },
    kingdom({ s, now }) {
      const H = 218, k = ramp(s, 0.6, 3), q = ramp(s, 2.2, 6.4); scene(H, 1, 0.5); fade(1 - 0.72 * k, () => { bowl(70, 246, 18, '196,130,80', 1); round(108, 248, 1); turned(142, 250, 30, POTS.jug, {}); }); // 吃的喝的搁在一边；要紧的是这三样：摆平的秤、平静的水和水边的橄榄枝、跳动的光
      haze(200, 100, 230, 0.7 * q); const a = ramp(s, 1.8, 3.4), b = ramp(s, 3, 4.6), c = ramp(s, 4.2, 6); haze(74, 130, 70, 0.8 * a); const w = Math.sin(s * 3) * 0.28 * (1 - a); seg(74, 78, 74, 90, GOLD, 1, 2.4); at(74, 92, w, () => { seg(-46, 0, 46, 0, GOLD, 1, 3.4); for (const e of [-46, 46]) at(e, 0, -w, () => { for (const f of [-13, 13]) seg(0, 0, f, 36, GOLD, 0.9, 1.1); g.beginPath(); g.moveTo(-16, 36); g.quadraticCurveTo(0, 50, 16, 36); g.closePath(); fill('#8a6a3a'); ink(FAIR, 1, 1.3); }); });
      haze(200, 140, 70, 0.8 * b); for (let n = 0; n < 5; n++) { g.beginPath(); for (let x = -46; x <= 46; x += 4) { const y = 150 + n * 7 + Math.sin(x * 0.12 + n + now) * lerp(6, 0.8, b); x === -46 ? g.moveTo(200 + x * (1 - n * 0.09), y) : g.lineTo(200 + x * (1 - n * 0.09), y); } ink(LAMP, 0.5 + 0.4 * b, 1.4); } fade(0.3 + 0.7 * b, () => { path([[164, 140], [196, 122], [234, 112]]); ink(CLAY, 1, 2.2); for (let n = 0; n < 7; n++) { const t = n / 6, x = lerp(170, 234, t), y = lerp(137, 112, t); K.leaf(x, y, -0.3 - 0.9, 1.3, LEAF); K.leaf(x, y, -0.3 + 0.9, 1.3, LEAF); } });
      haze(326, 130, 70, 0.9 * c); [[326, 130, 11], [298, 152, 6], [354, 148, 6.6], [306, 108, 5.4], [350, 106, 5.8]].forEach(([x, y, r], n) => light(x, y - Math.abs(Math.sin(now * 2.6 + n * 1.3)) * 9 * c, r, n ? WARM : GOLD, 0.25 + 0.75 * c)); [[176, 236], [224, 238], [270, 232], [316, 240]].forEach(([x, y]) => turn(x, y, q, 6.6)); far(now);
    },
    raise({ s, now }) {
      const H = 218, k = cl(s / 6.8); scene(H, 1, 0.5); haze(200, 160, 170, 0.4 + 0.5 * k); const N = 22; for (let n = 0; n < N; n++) { const r = n < 6 ? 0 : n < 11 ? 1 : n < 17 ? 2 : 3, i = n - [0, 6, 11, 17][r], w = r % 2 ? 34 : 34, x = 98 + i * 35 + (r % 2 ? 17 : 0), t = ramp(k, n / N * 0.86, n / N * 0.86 + 0.13), side = n % 2 ? 1 : -1; if (t <= 0) continue; const X = lerp(200 + side * 170, x, t), Y = lerp(222, H - (r + 1) * 22, t) - Math.sin(Math.PI * t) * 36; box(X, Y, w, 21, '#33416b', LAMP, 1, 1.4); } // 你递一块，我垒一块，墙从两头一起长高
      for (const e of [-1, 1]) [[148, 236], [172, 248], [126, 250]].forEach(([d, y], n) => { const m = Math.abs(Math.sin(now * 2 + n + e)); haze(200 + e * d, y, 30, 0.6 * k); light(200 + e * (d - m * 8), y - m * 5, 6.8, n ? LAMP : WARM, 1); }); far(now);
    },
    wall({ s, now }) {
      const H = 218, k = ramp(s, 0.8, 2.6), q = ramp(s, 3.6, 6.4); scene(H, 1, 0.5); haze(230, 150, 150, 0.6 + 0.3 * q); for (let r = 0; r < 4; r++) for (let i = 0; i < (r % 2 ? 5 : 6); i++) { const x = 128 + i * 35 + (r % 2 ? 17 : 0), y = H - (r + 1) * 22, l = (r === 1 || r === 2) && i < 2 - (r === 2 ? 1 : 0); const o = l ? lerp(0, -46 - i * 4 - r * 6, k * (1 - q)) : 0, fd = l ? k * (1 - q) : 0, dr = r > 2 && i < 2 ? k * (1 - q) : 0; at(x + 17 + o, y + 10 + dr * 26 + fd * (r === 2 ? 46 : 26), dr * (i ? -0.2 : -0.45) + fd * (0.4 - i * 0.7), () => box(-17, -10, 34, 21, '#33416b', LAMP, 1, 1.4)); } // 为了一盘肉，从墙里抽掉一块，整面墙就歪了；他把那一块又推回去
      box(-10, 196, 62, 7, '#5a4030', CLAY, 1, 1.2); for (const e of [-2, 44]) seg(e, 203, e, 222, CLAY, 1, 2.8); meat(21, 195, 1); const x = lerp(112, 62, k * (1 - q)); light(x, 232, 7.6, WARM, 1); haze(x, 232, 40, 0.7 * q); [[200, 238], [250, 246], [300, 236]].forEach(([a, b], n) => light(a + Math.sin(s * 9 + n) * 2 * k * (1 - q), b, 6.4, LAMP, lerp(1, 0.5, k * (1 - q)))); far(now);
    },
    without({ s, now }) {
      const H = 212, k = ramp(s, 0.8, 3.2), q = ramp(s, 3.2, 6); night(H); haze(200, 130, 200, 0.4 + 0.5 * q); table(200, 176, 230, 48); lamp(200, 173, 0.9, now, 1); meat(lerp(140, 34, k), lerp(173, 246, k) - Math.sin(Math.PI * k) * 26, 1.1, 1 - 0.55 * k); at(lerp(172, 78, k), lerp(173, 250, k) - Math.sin(Math.PI * k) * 26, 0, () => fade(1 - 0.55 * k, () => turned(0, 0, 38, POTS.jug, {}))); greens(262, 173, 1.1); greens(140, 173, 1.1, q); round(230, 174, 1); // 他把肉和酒都端开，换上一样的菜，和那一位一起吃
      light(118, 208, 8, WARM, 1); haze(118, 208, 46, 0.6); const x = lerp(340, 284, q); turn(x, 208 - walk(now, q > 0 && q < 1), q, 7, LAMP, WARM); 
    },
    quiet({ s, now }) {
      const H = 214, k = ramp(s, 0.6, 5); sky(1); hills(H - 6, L, R, 0.8); ground(H, 0.4); haze(150, -10, 200, 0.85 * k); flow((t) => [150 + Math.sin(t * 6) * 6, lerp(200, -40, t)], now, { k, n: 12, sp: 0.14 }); poly([[104, 236], [110, 222], [146, 218], [186, 222], [194, 236]], '#26335a', PALE, 1, 1.4); haze(150, 206, lerp(30, 80, k), 0.9 * k); turn(150, 206, k, 9); tileHouse(330, H, 100, 70, 0.5); K.moon(300, 46, 0.8, 0); far(now, 0.35); // 夜里一个人坐在屋外的石头上，心里的光自己守着，不拿去跟人争
    },
    doubt({ s, now }) {
      const H = 212, k = ramp(s, 0.4, 5); night(H); box(128, 176, 168, 9, '#5a4030', CLAY, 1, 1.4); for (const e of [140, 284]) seg(e, 185, e, H + 8, CLAY, 1, 3.6); meat(212, 175, 1.3); const go = cl(s / 5), sw = Math.sin(s * 2.4) * 26 * (1 - ramp(s, 4, 5.4)), e = ramp(s, 4.2, 5.8), x = lerp(100 + sw, 150, e); haze(212, 160, 90, 0.4, '244,176,96'); // 他走近，又退回去，来来回回拿不定；勉强伸手的那一刻，自己的光先暗了
      for (let n = 0; n < 16; n++) { ell(76 + DOTS[n][0] * 56, 238 + DOTS[n][1] * 10, 2.3, 1.2); fill(`rgba(${LAMP},${0.55 * ramp(s, n * 0.25, n * 0.25 + 0.3)})`); } for (let n = 0; n < 8; n++) { const [u, v] = DOTS[n + 20]; haze(x + (u - 0.5) * 46 + Math.sin(now * 0.6 + n) * 5, 214 + (v - 0.5) * 30, 24, 0.6 * go, '70,72,96'); } light(x, 216, 8.6, LAMP, lerp(1, 0.3, e)); ring(x, 216, 9, PALE, 0.8 * e, 1.6); lamp(330, 206, 0.8, now, 1 - 0.8 * e); box(312, 206, 36, 20, '#2b3658', PALE, 0.8, 1.1); haze(330, 196, 60, 0.6 * (1 - 0.8 * e));
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
