// 《路加福音》第 5 章故事版的画面：一网鱼、脸伏在地上的人、从屋顶缒下来的小床、利未家的宴席、新酒和旧皮袋。
// 光的说法（全书一致）：耶稣 金，西门彼得 橙，别的门徒 稍大的蓝白，众人、税吏（利未也是） 蓝白，法利赛人与文士 淡紫，祭司 米白。
// 得了病的人和第 4 章一样：灰的光，带着斑；好了就变成蓝白。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { props } from './genesis-kit.js';
import { HOLY, JOHN, PHAR, PRIEST, RND, STONE, WOOD, lukeProps } from './luke-3.js';

const SICK = '150,150,166', NET = '226,206,160', WINE = '196,84,110';

export const BEATS = [
  { at: '人群挤着他', set: 'shore', dur: 6, p: { crowd: 1 } },
  { at: '正在洗网', set: 'wash', dur: 6, p: {} },
  { at: '从船上教导人群', set: 'preach', dur: 7, p: {} },
  { at: '把船开到水深的地方', set: 'deep', dur: 6.5, p: { go: 1 } },
  { at: '什么也没打到', set: 'night', dur: 7, p: {} },
  { at: '我就下网', set: 'deep', dur: 6.5, p: { go: 1, net: 1 } },
  { at: '网都快要裂开了', set: 'deep', dur: 7, p: { go: 1, net: 1, fish: 1 } },
  { at: '船都快要沉了', set: 'sink', dur: 7.5, p: {} },
  { at: '跪倒在耶稣膝前', set: 'kneel', dur: 6.5, p: {} },
  { at: '你要捕的是人了', set: 'people', dur: 7.5, p: {} },
  { at: '他们把船靠了岸', set: 'behind', dur: 7, p: {} },
  { at: '脸伏在地上求他', set: 'leper', dur: 6.5, p: { bow: 1 } },
  { at: '耶稣伸手摸他', set: 'leper', dur: 6, p: { bow: 1, touch: 1 } },
  { at: '麻风立刻离开了他', set: 'leper', dur: 6.5, p: { bow: 0, touch: 0, well: 1 } },
  { at: '照摩西规定的献上祭物', set: 'offer', dur: 7, p: {} },
  { at: '大批的人聚拢来', set: 'flock', dur: 6.5, p: {} },
  { at: '退到没有人的地方去祷告', set: 'alone', dur: 7, p: {} },
  { at: '从犹太和耶路撒冷来的', set: 'inside', dur: 6.5, p: {} },
  { at: '找不到路抬进去', set: 'outside', dur: 6.5, p: {} },
  { at: '正落在人群当中', set: 'inside', dur: 8, p: { open: 1, low: 1 } },
  { at: '看见他们的信心', set: 'inside', dur: 6, p: { open: 1, low: 1, free: 1, bed: 1 } },
  { at: '说亵渎话的是谁', set: 'inside', dur: 6, p: { open: 1, low: 1, free: 1, mutter: 1, foe: 1 } },
  { at: '哪一样更容易', set: 'inside', dur: 6.5, p: { open: 1, low: 1, free: 1, mutter: 1, know: 1 } },
  { at: '我吩咐你：起来', set: 'inside', dur: 6, p: { open: 1, low: 1, free: 1, rise: 1 } },
  { at: '拿起他躺过的东西', set: 'walk', dur: 7, p: {} },
  { at: '不可思议的事', set: 'awe', dur: 6.5, p: {} },
  { at: '坐在收税的地方', set: 'booth', dur: 6, p: { come: 1 } },
  { at: '跟从我', set: 'booth', dur: 5, p: { come: 1, call: 1, z: 1 } },
  { at: '利未就撇下一切', set: 'booth', dur: 6.5, p: { come: 1, call: 1, go: 1 } },
  { at: '摆了盛大的宴席', set: 'feast', dur: 6.5, p: {} },
  { at: '和税吏、罪人一起吃喝', set: 'feast', dur: 6, p: { grum: 1 } },
  { at: '健康的人用不着医生', set: 'doctor', dur: 7.5, p: {} },
  { at: '约翰的门徒常常禁食', set: 'fast', dur: 6.5, p: {} },
  { at: '新郎还和宾客在一起', set: 'wedding', dur: 6.5, p: {} },
  { at: '新郎要从他们那里被带走', set: 'wedding', dur: 7, p: { gone: 1 } },
  { at: '从新衣服上撕下一块布', set: 'patch', dur: 7.5, p: {} },
  { at: '装进旧皮袋里', set: 'burst', dur: 7.5, p: {} },
  { at: '新酒必须装在新皮袋里', set: 'skins', dur: 6.5, p: {} },
  { at: '没有人喝了陈酒', set: 'old', dur: 7, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { shore: { crowd: 0 }, deep: { go: 0, net: 0, fish: 0 }, leper: { bow: 0, touch: 0, well: 0 }, inside: { bed: 0, foe: 0, open: 0, low: 0, free: 0, mutter: 0, know: 0, rise: 0 }, booth: { z: 0, come: 0, call: 0, go: 0 }, feast: { grum: 0 }, wedding: { gone: 0 } });

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, jar, path, ring, seg, sky } = K;
  const { box, coin, curve, day, descend, fade, far, fire, folk, ground, haze, house, lamp, loaf, mat, olive, one, prints, quad, reeds, rings, road, room, say, shape, stone, stones, stream, temple, tufts, village, wild } = lukeProps(K);
  const { slim } = props(K);
  /** 有病的人：灰的光，上面有斑。well 好了几成 */
  const ill = (x, y, r, now, well = 0) => { if (well > 0.02) one(x, y, LAMP, r, well, now); if (well < 0.98) fade(1 - well, () => { haze(x, y, r * 3.4, r * 3.4, 0.4, SICK); ell(x, y, r, r); fill('#8c8c9c'); ink('200,200,214', 0.8, 0.8); for (const [a, b] of [[-0.4, -0.3], [0.35, 0.1], [-0.1, 0.5]]) { ell(x + a * r, y + b * r, r * 0.24, r * 0.2); fill('#4c3f4e'); } }); };
  /** 加利利湖上的打鱼船：吃水线中间在 (x, y)。load 装了多少鱼，dry 靠在岸上 */
  const boat = (x, y, k, now, { load = 0, oar = 1, dry = 0 } = {}) => at(x, y, dry ? 0.03 : Math.sin(now * 0.9 + x * 0.01) * 0.015, () => {
    g.scale(k, k); seg(-4, -8, -4, -80, WOOD, 1, 3); seg(-42, -70, 36, -74, WOOD, 1, 2.6); shape([[-40, -69], [-20, -63, 0, -66], [20, -65, 34, -72], [16, -74, 0, -73], [-24, -73, -40, -69]]); g.closePath(); fill('#8d8a86'); ink(STONE, 0.9, 1); for (const e of [-24, -2, 20]) seg(e, -73, e + 2, -64, WOOD, 1, 1.6); seg(-4, -80, -58, -20, STONE, 0.5, 0.8); seg(-4, -80, 58, -22, STONE, 0.5, 0.8); // 收起来的帆
    if (load > 0.02) for (let m = 0; m < 3; m++) for (let n = 0; n < 11 - m * 3; n++) slim(-40 + m * 12 + n * 8, -13 - m * 6 * load + (1 - load) * 12 - (n % 2) * 2, 0.42, 0.6 + n, n % 3 ? LAMP : GOLD);
    shape([[-68, -24], [-60, 8, -34, 14], [34, 14], [58, 8, 68, -28], [54, -12, 0, -11], [-52, -10, -68, -24]]); g.closePath(); fill('#3a2c26'); ink(WOOD, 1, 1.7); for (let n = 0; n < 3; n++) { shape([[-62 + n * 5, -13 + n * 7], [0, 1 + n * 6, 62 - n * 5, -15 + n * 7]]); ink(WOOD, 0.55, 0.9); } for (let n = -5; n <= 5; n++) seg(n * 10, -10 - n * n * 0.12, n * 9.4, 9 - n * n * 0.05, WOOD, 0.3, 0.8); seg(-68, -24, -71, -29, WOOD, 1, 3); seg(68, -28, 71, -33, WOOD, 1, 3);
    if (oar) for (const e of [-26, 26]) { seg(e, -10, e + 16, 22, WOOD, 0.95, 2); seg(e + 13, 16, e + 18, 26, WOOD, 1, 4.4); }
  });
  /** 渔网兜成的袋子：上口在 top，w 半宽，h 深 */
  const net = (cx, top, w, h, now, n1 = 9) => {
    const P = (u, v) => [cx + u * w * Math.sqrt(Math.max(0, 1 - v * v * 0.92)) + Math.sin(now * 0.9 + v * 3) * 2 * v, top + v * h * (1 - 0.12 * u * u)];
    for (let i = 0; i <= n1 * 2; i++) for (const d of [-1, 1]) { const pts = []; for (let v = 0; v <= 1.001; v += 0.1) { const u = -1 + i / n1 + d * v * 0.7; if (Math.abs(u) <= 1.001) pts.push(P(u, v)); } if (pts.length > 1) { path(pts); ink(NET, 0.62, 0.9); } }
    path(Array.from({ length: 21 }, (_, n) => P(-1 + n / 10, 0))); ink(NET, 1, 1.6); for (const u of [-1, 1]) { path(Array.from({ length: 21 }, (_, n) => P(u, n / 20))); ink(NET, 1, 1.5); } for (let u = -0.8; u <= 0.81; u += 0.4) { const [x, y] = P(u, 0.99); ell(x, y, 2.4, 2.4); fill('#6a7080'); ink(STONE, 1, 0.8); } // 网脚的坠子
  };
  /** 摊在地上的网 */
  const pile = (x, y, w, a = 1) => fade(a, () => { const S = () => { shape([[x - w, y], [x - w * 0.8, y - w * 0.4, x - w * 0.1, y - w * 0.34], [x + w * 0.7, y - w * 0.42, x + w, y]]); g.closePath(); }; S(); fill('#3a3444'); ink(NET, 1, 1.1); g.save(); S(); g.clip(); for (let n = -8; n < 18; n++) { seg(x - w + n * 7, y, x - w + n * 7 + w * 0.5, y - w * 0.5, NET, 0.6, 0.8); seg(x - w + n * 7, y, x - w + n * 7 - w * 0.5, y - w * 0.5, NET, 0.6, 0.8); } g.restore(); });
  /** 从旁边剖开看的湖：水面在 y，底下越深越暗 */
  const lake = (y, now, night = 0) => { const q = g.createLinearGradient(0, y, 0, y + 200); q.addColorStop(0, night ? '#152c52' : '#255087'); q.addColorStop(1, '#0a1428'); g.fillStyle = q; g.fillRect(L, y, R - L, 600); for (let n = 0; n < 4; n++) { const pts = []; for (let x = L; x <= R; x += 8) pts.push([x, y + n * 5 + Math.sin(x * 0.045 + now * 1.1 + n * 1.6) * 1.6]); path(pts); ink(LAMP, n ? 0.28 - n * 0.06 : 0.95, n ? 0.7 : 1.4); } };
  /** 装酒的皮口袋：整张羊皮扎成，脖子朝上。full 鼓着几成，old 旧的 */
  const skin = (x, y, k, full, old) => at(x, y, 0, () => { g.scale(k, k); const w = lerp(20, 34, full); for (const [a, b] of [[-w * 0.82, -10], [w * 0.82, -10], [-w * 0.72, -48], [w * 0.72, -48]]) { shape([[a * 0.8, b - 5], [a * 1.3, b - 3, a * 1.42, b + (b < -20 ? -9 : 8)], [a * 1.2, b + 7, a * 0.7, b + 6]]); g.closePath(); fill(old ? '#4c3a32' : '#8a5c38'); ink(old ? '170,150,130' : '244,206,150', 1, 1.2); seg(a * 1.22, b - 5, a * 1.16, b + 6, GOLD, 0.9, 1.4); } shape([[-w * 0.6, -2], [-w * 1.12, -10, -w, -34], [-w * 0.8, -62, -8, -66], [-7, -78], [7, -78], [8, -66], [w * 0.8, -62, w, -34], [w * 1.12, -10, w * 0.6, -2], [0, 4, -w * 0.6, -2]]); g.closePath(); fill(old ? '#5a463c' : '#9c6a40'); ink(old ? '190,170,150' : '255,220,166', 1, 1.8); seg(-8, -69, 8, -69, GOLD, 1, 2.6); if (old) for (const [a, b, c, d] of [[-18, -44, -8, -34], [-8, -34, -14, -22], [10, -50, 16, -38], [16, -38, 8, -28], [-2, -16, 8, -12]]) seg(a, b, c, d, '30,22,22', 0.9, 1.2); else for (let n = 0; n < 3; n++) { shape([[-w * 0.6 + n * 5, -52 + n * 6], [-w * 0.86 + n * 5, -34, -w * 0.62 + n * 5, -14]]); ink('255,232,190', 0.55, 1); } });
  /** 本地的素陶罐 */
  const crock = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); shape([[-9, 0], [-27, -14, -25, -36], [-22, -54, -9, -60], [-11, -70], [11, -70], [9, -60], [22, -54, 25, -36], [27, -14, 9, 0], [0, 2, -9, 0]]); g.closePath(); fill('#8a5a40'); ink('240,196,156', 1, 1.6); for (const y0 of [-44, -40]) { shape([[-24, y0], [0, y0 + 5, 24, y0]]); ink('240,196,156', 0.4, 0.9); } ell(0, -70, 11, 3); fill('#3a2620'); ink('240,196,156', 1, 1.4); });
  const cup = (x, y, k, c = WINE) => at(x, y, 0, () => { g.scale(k, k); shape([[-12, -14], [-11, 0, 0, 0], [11, 0, 12, -14]]); g.closePath(); fill('#6a4a36'); ink(WOOD, 1, 1.4); ell(0, -14, 12, 3.4); fill(`rgb(${c})`); ink(WOOD, 1, 1.3); });
  /** 铺在地上的大席面，摆着饼、果子、酒罐 */
  const spread = (x, y, w, h) => { ell(x, y + 4, w, h); fill('#1a1826'); ell(x, y, w, h); fill('#4a3830'); ink(WOOD, 1, 1.8); ell(x, y, w * 0.9, h * 0.84); ink(WOOD, 0.5, 0.8); for (let n = 0; n < 9; n++) { const t = (n / 9) * TAU + 0.3; loaf(x + Math.cos(t) * w * 0.66, y + Math.sin(t) * h * 0.56, w * 0.085); } for (const [a, b] of [[-0.3, -0.1], [0.32, 0.12]]) { ell(x + a * w, y + b * h, w * 0.13, h * 0.2); fill('#6a4a36'); ink(WOOD, 1, 1.1); for (let n = 0; n < 6; n++) { ell(x + a * w - 6 + (n % 3) * 6, y + b * h - 2 - Math.floor(n / 3) * 4, 3, 3); fill(n % 2 ? '#8a5a86' : '#c9743e'); } } jar(x, y + 2, 26, 1); cup(x - w * 0.1, y + h * 0.5, 0.5); cup(x + w * 0.14, y - h * 0.3, 0.5); };
  const shoreline = (y0) => { g.fillStyle = '#1f2945'; g.fillRect(L, y0, R - L, 600); seg(L, y0, R, y0, STONE, 0.75, 1.1); };
  /** 收税的棚子：布篷、桌子、钱、记账的陶片 */
  const stall = () => { for (const x of [206, 382]) seg(x, 222, x, 92, WOOD, 1, 4); shape([[192, 90], [294, 84], [396, 90], [399, 100], [346, 105, 294, 100], [240, 107, 189, 100]]); g.closePath(); fill('#5c4a42'); ink('226,196,160', 1, 1.3); for (let n = 1; n < 11; n++) seg(190 + n * 19, 89 - Math.sin((n / 11) * Math.PI) * 4, 190 + n * 19, 101, '226,196,160', 0.4, 0.9); box(218, 206, 154, 9, '#6a4e34', WOOD, 1, 1.4); for (const x of [226, 356]) box(x, 215, 7, 34, '#5a422c', WOOD, 1, 1); for (let m = 0; m < 3; m++) for (let n = 0; n < 4 - m; n++) coin(306 + n * 14 + m * 7, 203 - m * 5, 6.4); for (let n = 0; n < 3; n++) { const x = 230 + n * 20; quad([[x + 2, 205], [x, 196], [x + 10, 193], [x + 18, 197], [x + 17, 205]], '#8a5c44', '236,196,160', 1, 1); for (let m = 0; m < 2; m++) seg(x + 4, 198 + m * 3, x + 14, 198 + m * 3, '40,26,24', 0.9, 1); } };

  /** 推近：k 从 0 到 1，把 (x, y) 推到画面的 (X, Y)，放大到 z 倍（paint 收尾时会还原） */
  const near = (k, x, y, z, X = 200, Y = 165) => { const m = lerp(1, z, k); g.translate(lerp(x, X, k), lerp(y, Y, k)); g.scale(m, m); g.translate(-x, -y); };
  return {
    shore({ s, now }) {
      day(0.6); far(118, 0.9); stream(124, 190, now); shoreline(190); for (let n = 0; n < 5; n++) stone(-20 + n * 110, 196, 0.6, n + 20); boat(286, 186, 0.62, now, { oar: 0, dry: 1 }); boat(382, 192, 0.66, now, { oar: 0, dry: 1 });
      const gx = 116, gy = 204; one(gx, gy, GOLD, 8, 1, now); rings(gx, gy, 0.9, GOLD, 3, 13, now); for (let n = 0; n < 38; n++) { const [a, b, c] = RND[n + 12], t = Math.PI * (0.02 + (n / 37) * 0.96), q = lerp(2 + c, 1, ramp(s, 0, 3.6)), r = 1 + (n % 3) * 0.36; folk(gx + Math.cos(t) * (34 + a * 6) * r * q * 1.25, gy + 4 + Math.sin(t) * (18 + b * 4) * r * q, 1, 3.3); }
      // 打鱼的人在船边
      pile(292, 236, 34); pile(372, 242, 34); [[272, 226, JOHN], [312, 240, LAMP], [356, 228, LAMP], [388, 246, LAMP]].forEach(([x, y, c]) => one(x, y - 6, c, 5, 0.8, now));
    },
    wash({ s, now }) {
      day(0.6); far(70, 0.8); stream(76, 236, now); boat(104, 150, 1.25, now, { oar: 0 }); boat(300, 144, 1.15, now, { oar: 0 }); shoreline(214); for (let n = 0; n < 9; n++) stone(-150 + n * 88, 226 + (n % 3) * 14, 0.9, n + 20);
      // 两个人拉着一张网，在水里一上一下地涮
      const u = Math.sin(now * 1.7), N = (x0, x1, y, c0) => { const P = (a, b) => [lerp(x0, x1, a) + Math.sin(b * 4 + now * 2) * 2 * b, y + Math.sin(a * Math.PI) * 26 + b * 34 + u * 5]; for (let i = -6; i <= 18; i++) for (const d of [-1, 1]) { const pts = []; for (let b = 0; b <= 1.001; b += 0.2) { const a = i / 12 + d * b * 0.36; if (a >= -0.001 && a <= 1.001) pts.push(P(a, b)); } if (pts.length > 1) { path(pts); ink(NET, 0.75, 1); } } for (const b of [0, 1]) { path(Array.from({ length: 13 }, (_, n) => P(n / 12, b))); ink(NET, 1, 1.7); } for (let n = 0; n < 16; n++) { const q = (now * 0.8 + n / 16) % 1, [x, yy] = P(RND[n][0], 1); ell(x, yy + q * 24, 1.6, 2.5); fill(`rgba(${LAMP},${1 - q})`); } one(x0 - 6, y - 4 + u * 5, c0, 6.6, 1, now); one(x1 + 6, y - 4 + u * 5, LAMP, 6.6, 1, now); };
      const k = ramp(s, 0, 1.4); fade(k, () => { N(52, 172, 178, JOHN); N(238, 352, 184, LAMP); });
    },
    preach({ s, now }) {
      day(0.6); far(104, 0.9); stream(110, 240, now); const t = ramp(s, 0.2, 3), x = lerp(190, 196, t), y = lerp(200, 164, t); boat(372, 196, 0.6, now, { oar: 0 }); boat(x, y, 1, now); one(x + 20, y - 26, GOLD, 8, 1, now); rings(x + 20, y - 26, 0.8, GOLD, 2, 13, now); one(x - 38, y - 24, JOHN, 5.8, 1, now);
      const B0 = [[L, 226], [40, 206, 200, 218], [360, 230, R, 212]]; shape([...B0, [R, 700], [L, 700]]); g.closePath(); fill('#1f2945'); shape(B0); ink(STONE, 0.9, 1.3); for (let n = 0; n < 46; n++) { const [a, b] = RND[n + 50]; folk(n < 30 ? 20 + (n / 30) * 360 + a * 10 : L + (n - 30) * 78 + a * 30, 232 + b * 30, 1, 3.3); }
      for (let n = 0; n < 4; n++) { const q = (now * 0.24 + n / 4) % 1; g.beginPath(); g.arc(x + 20, y - 26, 14 + q * 96, Math.PI * 0.14, Math.PI * 0.86); ink(GOLD, 0.85 * Math.sin(Math.PI * q) * ramp(s, 2.6, 4), 1.4); }
    },
    deep({ now, p, B }) {
      day(0.6); far(92, 0.8); const S = 116, f = p.fish, x = lerp(34, 236, p.go); lake(S, now); // 湖底：岸边浅，往右边深下去
      const bed = [[L, 118], [-120, 122], [-10, 150], [70, 196], [150, 246], [240, 270], [420, 280], [R, 286]]; path(bed); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#2a2a3c'); path(bed); ink(STONE, 0.8, 1.4); for (let n = 0; n < 12; n++) stone(120 + n * 58, 262 + (n % 3) * 6 + n * 1.4, 0.8, n); for (let n = 0; n < 8; n++) reeds(84 + n * 7, 210 + n * 5, 0.6, now);
      for (let n = 0; n < 58; n++) { const [a, b, c] = RND[n + 60], hx = 170 + ((a * 460 + now * 10 * (0.5 + c)) % 460), hy = 160 + b * 88, t = f * cl(1.25 - c * 0.25), u = (a * 2 - 1) * 0.78, v = 0.16 + b * 0.72, nx = x + 4 + u * 70 * Math.sqrt(1 - v * v * 0.9) + Math.sin(now * 3 + n) * 2, ny = 128 + v * 116 + Math.cos(now * 2.6 + n) * 2; if (f < 0.02 && n % 6) continue; slim(lerp(hx, nx, t), lerp(hy, ny, t), 0.5 + c * 0.2, now + n, n % 4 ? LAMP : GOLD); }
      if (p.net > 0.02) { const w = lerp(56, 78, f), h = lerp(6, lerp(104, 124, f), p.net); for (const e of [-1, 1]) seg(x + e * 34, S - 14, x + 4 + e * w, S + 10, NET, 0.9, 1.3); net(x + 4, S + 10, w, h, now); if (f > 0.6) for (const [a, b, r] of [[-64, 62, 0.4], [58, 78, -0.5], [-20, 116, 0.1], [40, 34, -0.2]]) at(x + 4 + a, S + 8 + b, r, () => { ell(0, 0, 9 * f, 4.6 * f); fill('#16305a'); for (const e of [-1, 1]) for (let m = -1; m <= 1; m++) seg(m * 6, e * 3, m * 8 + 2, e * 9, NET, 1, 1.4); }); } // 快裂开的地方
      boat(26, S + 4, 0.5, now, { oar: 0 }); boat(x, S, 0.9, now, { oar: B.p.net ? 0 : 1 }); one(x + 22, S - 22, GOLD, 7.6, 1, now); rings(x + 22, S - 22, 0.7, GOLD, 2, 12, now); one(x - 28, S - 22, JOHN, 5.6, 1, now); one(x - 8, S - 20, LAMP, 4.6, 1, now); if (!B.p.net) say(x + 22, S - 22, -0.35, now, GOLD, 1, 30, 11, 0.5);
    },
    night({ s, now }) {
      const nn = ramp(s, 0, 7); sky(1); K.moon(lerp(60, 340, nn), 62 - Math.sin(nn * Math.PI) * 26, 0.9); hills(118, L, R, 0.6); lake(124, now, 1); const lift = Math.pow(Math.sin(cl(s / 7) * Math.PI * 2.5), 2); // 一整夜：网放下去，拉上来，都是空的
      const x = 200, h = lerp(112, 58, lift); for (const e of [-1, 1]) seg(x + e * 36, 108, x + e * 58, 134, NET, 0.9, 1.3); net(x, 134, 58, h, now); for (let n = 0; n < 16; n++) { const q = (now * 0.4 + n / 16) % 1; ell(x - 50 + (n * 37) % 100, 136 + q * h * 0.9, 1.1, 1.7); fill(`rgba(${LAMP},${0.7 * (1 - q)})`); } boat(x, 124, 0.95, now); one(x - 30, 102, JOHN, 5.4, lerp(1, 0.6, nn), now); one(x + 6, 102, LAMP, 4.6, lerp(1, 0.55, nn), now); seg(x + 44, 106, x + 44, 84, WOOD, 1, 2); haze(x + 44, 76, 40, 34, 0.8); fire(x + 44, 82, 4, 16, now); shape([[x + 37, 80], [x + 39, 87, x + 44, 87], [x + 49, 87, x + 51, 80]]); g.closePath(); fill('#6a4632'); ink(WOOD, 1, 1.2);
    },
    sink({ s, now }) {
      day(0.6); far(118, 0.9); const S = 166, t = ramp(s, 0, 2.8), k = ramp(s, 1.6, 6), d = k * 9, bx = lerp(470, 286, t); boat(122, S + d, 1.02, now, { load: k, oar: 0 }); boat(bx, S + d * 0.9 + 2, 1.02, now + 2, { load: ramp(s, 3, 6.4), oar: t < 0.98 ? 1 : 0 });
      one(150, S - 32 + d, GOLD, 7.6, 1, now); rings(150, S - 32 + d, 0.6, GOLD, 2, 12, now); one(84, S - 30 + d, JOHN, 5.8, 1, now); one(102, S - 34 + d, LAMP, 4.8, 1, now); one(bx - 34, S - 32 + d, LAMP, 5, 1, now); one(bx + 34, S - 33 + d, LAMP, 5, 1, now); if (t < 0.9) say(84, S - 30, -0.3, now, JOHN, 1, 70, 9, 0.5);
      // 水面盖到船舷边上
      const q = g.createLinearGradient(0, S, 0, S + 130); q.addColorStop(0, '#255087'); q.addColorStop(1, '#0c1830'); g.fillStyle = q; g.fillRect(L, S + 2, R - L, 500); for (let n = 0; n < 9; n++) { const pts = []; for (let x = L; x <= R; x += 8) pts.push([x, S + 2 + n * (7 + n) + Math.sin(x * 0.045 + now * 1.1 + n * 1.6) * 1.8]); path(pts); ink(LAMP, n ? 0.32 - n * 0.025 : 1, n ? 0.8 : 1.6); } for (let n = 0; n < 12; n++) slim(20 + n * 32 + Math.sin(now + n) * 5, 192 + (n * 29) % 62, 0.5, now + n, n % 3 ? LAMP : GOLD);
      for (const x of [122, bx]) for (let n = 0; n < 2; n++) { const u = (now * 0.4 + n / 2) % 1; ell(x, S + 4, 60 + u * 34, 4 + u * 6); ink(LAMP, 0.7 * (1 - u) * k, 1.1); }
    },
    kneel({ s, now }) {
      day(0.55); far(96, 0.8); stream(102, 200, now); boat(330, 142, 0.6, now, { load: 1, oar: 0 }); // 近看船里：船舷、一堆鱼
      const E = [[L, 172], [-100, 196, 200, 190], [500, 196, R, 160]]; shape([...E, [R, 700], [L, 700]]); g.closePath(); fill('#33272a'); shape(E); ink(WOOD, 1, 5); for (let n = 1; n < 6; n++) { shape([[L, 172 + n * 20], [-100, 196 + n * 17, 200, 190 + n * 17], [500, 196 + n * 17, R, 160 + n * 20]]); ink(WOOD, 0.35, 1); }
      for (const x of [-100, 40, 330, 470]) quad([[x, 188], [x + 12, 188], [x + 16, 300], [x - 4, 300]], '#4a352c', WOOD, 0.8, 1.2); for (let m = 0; m < 3; m++) for (let n = 0; n < 24; n++) { const [a, b] = RND[m * 24 + n], x = -160 + n * 32 + a * 18 + m * 7, y = 240 + m * 12 + b * 6; if (Math.abs(x - 190) < 88 - m * 6 && y < 262) continue; slim(x, y, 0.86, 0.5 + n + Math.sin(now * 0.8 + n) * 0.1, n % 4 ? LAMP : GOLD); }
      const k = ramp(s, 0.6, 3), gx = 222, gy = 176, x = lerp(120, 178, k), y = lerp(180, 226, k); haze(gx, gy, 130, 90, 0.8); one(gx, gy, GOLD, 10.5, 1, now); rings(gx, gy, 1, GOLD, 4, 17, now); ell(x, y + 10, 18, 4); fill('rgba(6,8,18,0.6)'); one(x, y, JOHN, 7.4, lerp(1, 0.8, k), now); for (let n = 0; n < 2; n++) { const q = 1 - ((now * 0.24 + n / 2) % 1); ring(x, y, 9 + q * 18, JOHN, 0.7 * (1 - q) * k, 1.1); } for (const [a, b] of [[60, 178], [88, 186], [312, 126], [340, 125]]) one(a, b, LAMP, 5.2, 1, now);
    },
    people({ s, now }) {
      day(0.5); far(120, 0.8); stream(126, 176, now); shoreline(176); village(50, 172, 0.3, 0.8, now, 2); village(350, 172, 0.34, 0.8, now, 5); const k = ramp(s, 0.8, 6.4), gx = 200, gy = 146; boat(gx - 4, 170, 0.8, now, { oar: 0 }); one(gx + 14, gy, GOLD, 8, 1, now); one(gx - 24, gy + 2, JOHN, 6.6, 1, now); for (const e of [-40, 34]) one(gx + e, gy + 5, LAMP, 4.8, 1, now);
      // 不是绳子的网：金色的光织成的，往岸上铺开，把人聚拢来
      const W = lerp(30, 176, k), H = lerp(14, 84, k), P = (u, v) => [200 + u * W * (0.32 + 0.68 * v) + Math.sin(now + v * 4 + u) * 1.6, 174 + v * H - u * u * 12 * v]; for (let i = -9; i <= 9; i++) for (const d of [-1, 1]) { const pts = []; for (let v = 0; v <= 1.001; v += 0.1) { const u = i / 9 + d * v * 0.5; if (Math.abs(u) <= 1.001) pts.push(P(u, v)); } if (pts.length > 1) { path(pts); ink(GOLD, 0.62 * k, 1); } } for (const u of [-1, 1]) { path([0, 0.25, 0.5, 0.75, 1].map((v) => P(u, v))); ink(GOLD, k, 1.6); } path(Array.from({ length: 21 }, (_, n) => P(-1 + n / 10, 1))); ink(GOLD, k, 1.6);
      for (let n = 0; n < 34; n++) { const [a, b, c] = RND[n + 90], [nx, ny] = P((a * 2 - 1) * 0.78, 0.36 + b * 0.5), q = ramp(s, 1.6 + c * 2.4, 4.4 + c * 2.4), x = lerp(200 + (a * 2 - 1) * 330, nx, q), y = lerp(196 + b * 74, ny, q); folk(x, y, lerp(0.6, 1, q), 3.6); if (q > 0.7) ring(x, y, 7, GOLD, 0.7 * q, 1); }
    },
    behind({ s, now }) {
      day(0.65); far(112, 0.9); stream(118, 176, now); shoreline(176); boat(188, 172, 0.7, now, { load: 1, oar: 0, dry: 1 }); boat(84, 178, 0.86, now, { load: 1, oar: 0, dry: 1 }); pile(66, 226, 42); pile(150, 214, 30); for (let n = 0; n < 9; n++) slim(30 + n * 15, 238 + (n % 3) * 5, 0.6, 0.6 + n, n % 3 ? LAMP : GOLD); // 船、网、鱼都留下了
      const P = curve([150, 236], [220, 268], [270, 236], [410, 176]), t = ramp(s, 0.4, 6.4); road((q) => { const [x, y] = P(q); return [x, y + 4]; }, 22, 9, 0.8); [[0.86, GOLD, 8], [0.66, JOHN, 6.6], [0.52, LAMP, 5.6], [0.4, LAMP, 5.6]].forEach(([q, c, r], n) => { const u = q * (0.16 + 0.84 * t), [x, y] = P(u); prints((v) => { const [a, b] = P(v); return [a, b + (n % 2) * 4]; }, u, c, 0.95, 0.05); one(x, y - 5, c, r, 1, now); if (!n) rings(x, y - 5, 0.8, GOLD, 2, 13, now); });
    },
    leper({ s, now, p, B }) {
      day(0.45); far(130, 0.8); ground(136, '#1f2945'); village(96, 160, 0.44, 0.8, now, 3); village(330, 154, 0.34, 0.7, now, 6); for (let n = 0; n < 16; n++) { const [a, b] = RND[n + 110]; folk(n % 2 ? 6 + a * 60 : 344 + a * 56, 178 + b * 70, 0.9, 3.3); } // 别人都离得远远的
      const gx = lerp(150, 174, p.touch), gy = 200, x = 232, y = lerp(202, 228, p.bow), w = B.p.well ? ramp(s, 0.2, 2.6) : 0; stones(170, 80, 70, 10, 0.6); haze(x, y, 110 * w, 80 * w, w); if (p.bow > 0.05) { ell(x, y + 9, 24, 5); fill('rgba(6,8,18,0.6)'); }
      ill(x, y, 9, now, w); if (B.p.well) for (let n = 0; n < 22; n++) { const [a, , c] = RND[n + 5], q = cl(ramp(s, 0.3 + c, 3.6 + c)), t = a * TAU; if (q < 0.98) { ell(x + Math.cos(t) * (6 + q * 74), y + Math.sin(t) * (6 + q * 46) - q * 20, 2.6 * (1 - q * 0.6), 2 * (1 - q * 0.6), t); fill(`rgba(120,104,122,${1 - q})`); } } if (w > 0.6) rings(x, y, w, LAMP, 3, 15, now);
      one(gx, gy, GOLD, 9.4, 1, now); rings(gx, gy, 0.8, GOLD, 3, 16, now); if (p.touch > 0.02) { for (let m = 0; m < 9; m++) { const q = (now * 0.4 + m / 9) % 1; ell(lerp(gx + 10, x - 8, q), lerp(gy + 2, y - 3, q) + Math.sin(m * 2.1) * 3, 2.4, 2.4); fill(`rgba(${'255,240,200'},${(p.touch) * Math.sin(Math.PI * q)})`); } haze(x, y, 44, 34, 0.9 * p.touch); } if (B.p.bow && !B.p.touch) say(x, y, Math.PI + 0.4, now, SICK, p.bow, 46, 12, 0.5);
    },
    offer({ s, now }) {
      day(0.5); far(150, 0.7); temple(200, 192, 0.72, now, { glow: 0.8, smoke: 0.7 }); g.fillStyle = '#262c48'; g.fillRect(L, 191, R - L, 500); for (let n = 0; n < 8; n++) seg(L, 192 + n * (6 + n), R, 192 + n * (6 + n), STONE, n ? 0.18 : 0.9, n ? 0.7 : 1.2);
      const t = ramp(s, 0, 3), x = lerp(20, 132, t), y = 226; prints((q) => [lerp(20, 132, q), 238], t, LAMP, 1.1, 0.09); one(x, y, LAMP, 7, 1, now); one(268, 220, PRIEST, 7.4, 1, now); rings(268, 220, 0.6, PRIEST, 2, 13, now); if (t > 0.9) say(268, 220, Math.PI - 0.1, now, PRIEST, ramp(s, 3, 4), 60, 14, 0.4);
      // 献的祭物：两只鸟，装在枝条编的篮子里（《利未记》14 章的规矩）
      at(lerp(x + 28, 200, ramp(s, 2.4, 4.4)), 254, 0, () => { g.scale(1.35, 1.35); for (const e of [-1, 1]) at(e * 13, -13, 0, () => { g.scale(e, 1); shape([[-11, 2], [-6, -9, 3, -9], [5, -17, 11, -15], [16, -12, 13, -7], [11, 3, 2, 6], [-6, 6, -18, 1], [-11, 2]]); g.closePath(); fill('#a7b0c8'); ink('244,248,255', 1, 1.2); shape([[-9, 0], [-3, -7, 5, -3], [0, 3, -9, 0]]); ink('90,104,140', 0.9, 1); ell(11, -11, 1, 1); fill('#1a2442'); path([[14, -11], [19, -9.5], [14, -9]]); g.closePath(); fill('#d9a05a'); }); shape([[-32, -8], [-26, 8, 0, 8], [26, 8, 32, -8]]); g.closePath(); fill('#5a4430'); ink(WOOD, 1, 1.4); for (let n = -5; n <= 5; n++) seg(n * 5.6, -7, n * 4.4, 6, WOOD, 0.6, 1); seg(-28, -1, 28, -1, WOOD, 0.6, 1); });
    },
    flock({ s, now }) {
      day(0.5); far(112, 0.9); ground(118, '#1f2945'); tufts(130, 130, now, 40); const cx = 200, cy = 198; for (const [x, y, k] of [[40, 146, 0.34], [200, 134, 0.26], [356, 148, 0.34], [-90, 190, 0.4], [500, 190, 0.4], [640, 220, 0.4]]) village(x, y, k, 0.8, now, 3); one(cx, cy, GOLD, 8, 1, now); rings(cx, cy, 0.9, GOLD, 4, 13, now);
      const W = [[40, 156], [200, 142], [356, 158], [6, 262], [394, 262], [200, 296]]; for (let n = 0; n < 78; n++) { const [a, b, c] = RND[n + 20], [sx, sy] = W[n % 6], t = ramp(s, c * 2.4, 3.4 + c * 2.6), th = a * TAU, r = 0.45 + b * 0.62, tx = cx + Math.cos(th) * 142 * r, ty = cy + 6 + Math.sin(th) * 56 * r, x = lerp(sx, tx, t), y = lerp(sy, ty, t); if (Math.hypot(tx - cx, (ty - cy) * 2) < 44) continue; if (n % 5 === 0) ill(x, y, 4, now, 0); else folk(x, y, 1, 3.2); }
    },
    alone({ s, now }) {
      sky(1); K.moon(318, 52, 0.9); wild(188, '#182040'); stones(200, 80, 44, 24); for (const x of [36, -60]) village(x, 177, 0.24, 0.8, now, 3); const P = curve([24, 196], [70, 280], [130, 204], [206, 214]), t = ramp(s, 0, 4.4), [x, y] = P(t), k = ramp(s, 3.6, 6.6); prints(P, t, GOLD, 1); olive(276, 226, 1.3, now); stone(232, 232, 1.8, 3); descend(x, y - 4, k * 0.85, now, HOLY, -140, 90); one(x, y - 6, GOLD, 8, 1, now); rings(x, y - 6, 0.7 + 0.3 * k, GOLD, 3, 14, now);
    },
    inside({ now, p, B }) {
      { const k = p.bed + p.foe; if (k > 0) { const mix = (a, b) => (p.bed * a + p.foe * b) / k; near(k, mix(204, 316), mix(150, 202), mix(1.42, 1.9), 200, mix(116, 165)); } } // 说信心时要看得到屋顶那四个人和小床，议论时看文士那一边
      day(0.35); hills(60, L, R, 0.7); const X = 206, RY = 62, o = p.open; g.fillStyle = '#1a2342'; g.fillRect(L, RY, R - L, 600); for (let y = RY + 14, m = 0; y < 206; y += 15, m++) { seg(L, y, R, y, STONE, 0.13, 0.6); for (let x = L + (m % 2) * 20; x < R; x += 40) seg(x, y, x, Math.min(206, y + 15), STONE, 0.1, 0.6); } g.fillStyle = '#2a2a40'; g.fillRect(L, 206, R - L, 500); seg(L, 206, R, 206, STONE, 0.9, 1.2); for (let n = 1; n < 7; n++) seg(L, 206 + n * (6 + n), R, 206 + n * (6 + n), STONE, 0.15, 0.7);
      // 屋顶：木梁、泥和瓦片，中间被揭开一块
      const w = 34 * o; for (const e of [-1, 1]) { const a = X + e * w, z = e < 0 ? L : R; box(Math.min(a, z), RY - 12, Math.abs(z - a), 14, '#4a3c38', STONE, 1, 1.2); for (let x = a + e * 9; x > L && x < R; x += e * 17) box(x - 8, RY - 17, 16, 5, '#7a5444', '226,176,140', 1, 0.8); for (let x = a + e * 14; x > L && x < R; x += e * 36) box(x - 5, RY + 2, 10, 8, '#4a3826', WOOD, 0.9, 1); }
      if (o > 0.3) { for (const [x, r] of [[X - w - 96, -0.4], [X + w + 96, 0.35], [X + w + 118, 0.1]]) at(x, RY - 23, r, () => box(-8, -3, 16, 5, '#7a5444', '226,176,140', 1, 0.8)); const q = g.createLinearGradient(0, RY, 0, 200); q.addColorStop(0, `rgba(190,206,246,${0.3 * o})`); q.addColorStop(1, 'rgba(190,206,246,0)'); path([[X - w, RY], [X + w, RY], [X + w + 18, 200], [X - w - 18, 200]]); g.closePath(); fill(q); }
      box(30, 98, 22, 30, '#0c1226', STONE, 0.9, 1.6); lamp(322, 104, now, 1, 1.1); box(310, 110, 26, 4, '#5a4430', WOOD, 1, 1);
      // 听的人挤满一屋，法利赛人和律法教师坐在右边
      for (let n = 0; n < 34; n++) { const [a, b] = RND[n + 130], x = n % 5 === 4 ? 262 + a * 26 : -6 + (n / 34) * 138 + a * 10; folk(x, 190 + b * 66, 1, 3.4); } for (let n = 0; n < 16; n++) { const [a, b] = RND[n + 30]; folk(n % 2 ? -20 - a * 380 : 430 + a * 380, 190 + b * 66, 1, 3.4); } box(296, 214, 124, 10, '#39425f', STONE, 0.9, 1.1); box(296, 238, 124, 10, '#39425f', STONE, 0.9, 1.1); const m = p.mutter * (1 - p.rise); [[306, 206], [330, 206], [354, 206], [378, 206], [318, 230], [344, 230], [370, 230]].forEach(([x, y], n) => one(x + Math.sin(now * 2 + n) * m * 1.5, y, PHAR, 5, 1, now));
      if (m > 0.02) { for (const [a, b, d] of [[318, 206, 0], [366, 206, Math.PI], [330, 230, 0], [358, 230, Math.PI]]) say(a, b, d, now + a, PHAR, m, 16, 6, 0.7); for (let n = 0; n < 4; n++) { const x = 306 + n * 24, pts = []; for (let q = 0; q <= 1.001; q += 0.04) pts.push([x + Math.sin(q * 15 + n) * 8 * q, 190 - q * 40]); path(pts); ink(p.know > 0.5 ? HOLY : PHAR, 0.85 * m, 1.3); } } // 心里绕来绕去的念头；后来被看见了
      const gx = 158, gy = 196, r = p.rise, f = p.free; if (p.know > 0.02) { haze(342, 172, 90 * p.know, 44 * p.know, 0.9 * m); say(gx, gy, -0.05, now, GOLD, p.know * (1 - r), 128, 14, 0.3); }
      // 小床：四个角四根绳子
      const by = lerp(RY - 24, 226, p.low); if (o > 0.05) { for (const e of [-1, 1]) { one(X + e * 50, RY - 26, LAMP, 5.4, 1, now); one(X + e * 72, RY - 24, LAMP, 5.4, 1, now); if (r < 0.5) { seg(X + e * 46, RY - 24, X + e * 27, by - 1, NET, 1 - r * 2, 1.4); seg(X + e * 40, RY - 22, X + e * 21, by + 5, NET, 1 - r * 2, 1.2); } }
        quad([[X - 30, by], [X - 24, by - 9], [X + 30, by - 9], [X + 25, by]], '#6a5238', '236,206,160', 1, 1.4); for (let n = 1; n < 8; n++) seg(X - 30 + n * 7, by, X - 24 + n * 6.8, by - 9, '236,206,160', 0.5, 0.8); seg(X - 30, by, X + 25, by, WOOD, 1, 2.4); const my = lerp(by - 7, by - 34, r), z = Math.max(f * 0.7, r); haze(X, my, 50 * Math.max(f, r), 40 * Math.max(f, r), 0.9 * z); one(X, my, LAMP, lerp(5, 7.4, r), lerp(0.55, 1, z), now); if (f > 0.05) ring(X, my, 10, GOLD, 0.8 * f, 1.3); if (r > 0.3) rings(X, my, r, LAMP, 3, 14, now); }
      one(gx, gy, GOLD, 8.6, 1, now); rings(gx, gy, 0.8, GOLD, 3, 14, now); if (B.p.free && !B.p.mutter && !B.p.rise) say(gx, gy, 0.35, now, GOLD, f, 34, 13, 0.5); if (B.p.rise) say(gx, gy, 0.1, now, GOLD, r, 34, 13, 0.6);
    },
    outside({ s, now }) {
      day(0.45); far(140, 0.8); ground(146, '#1f2945'); house(250, 206, 1.9, now); // 门口堵得满满的
      for (let n = 0; n < 54; n++) { const [, b, c] = RND[n + 160], t = Math.PI * (n / 53), r = 0.3 + b * 0.8; folk(250 + Math.cos(t) * 108 * r, 208 + Math.sin(t) * 44 * r + c * 5, 1, 3.4); } for (let n = 0; n < 7; n++) folk(241 + (n % 3) * 9, 176 + n * 5, 1, 3);
      const t = ramp(s, 0, 3), x = lerp(-60, 70, t) + Math.sin(now * 1.4) * 3 * ramp(s, 3, 4), y = 230; prints((q) => [lerp(-60, 70, q) - 34, 252], t, LAMP, 1, 0.08); for (const a of [-30, 30]) one(x + a, y - 6, LAMP, 5.6, 1, now); quad([[x - 28, y + 4], [x - 22, y - 6], [x + 30, y - 6], [x + 26, y + 4]], '#6a5238', '236,206,160', 1, 1.4); one(x + 2, y - 4, LAMP, 4.6, 0.5, now); for (const a of [-26, 34]) one(x + a, y + 10, LAMP, 5.6, 1, now); // 四个人抬着一张小床
      g.setLineDash([3, 4]); path([[x + 44, y - 8], [94, 206], [148, 108], [176, 104]]); ink(GOLD, 0.85 * ramp(s, 4.2, 5.8), 1.4); g.setLineDash([]); // 屋外的石阶通到屋顶
    },
    walk({ s, now }) {
      day(0.65); far(120, 0.9); ground(126, '#222b4a'); tufts(140, 120, now, 50); house(42, 184, 1, now); village(352, 150, 0.36, 0.9, now, 5); const P = curve([66, 206], [140, 270], [236, 250], [340, 160]), t = ramp(s, 0, 6.6) * 0.72 + 0.03, [x, y] = P(t); road(P, 26, 8); prints(P, t, LAMP, 1.2); haze(x, y - 8, 80, 60, 0.8); one(x, y - 8, LAMP, 8, 1, now); at(x + 1, y - 21, -0.12, () => { g.beginPath(); g.roundRect(-20, -5, 40, 10, 5); fill('#7a5e40'); ink('236,206,160', 1, 1.4); ell(20, 0, 3, 5); fill('#a5835a'); ink('90,66,40', 1, 1); for (const e of [-10, 8]) seg(e, -5, e, 5, GOLD, 1, 1.8); }); // 卷起来扛着的铺盖
      for (let n = 0; n < 16; n++) { const q = (now * 0.2 + n / 16) % 1, a = -Math.PI * (0.12 + ((n * 0.618) % 1) * 0.76); ell(x + Math.cos(a) * (16 + q * 70), y - 22 + Math.sin(a) * (12 + q * 84), 1.7, 1.7); fill(`rgba(${GOLD},${0.95 * Math.sin(Math.PI * q)})`); } for (let n = 0; n < 9; n++) folk(14 + n * 10, 206 + (n % 3) * 8, 1, 3);
    },
    awe({ s, now }) {
      sky(0.85); ground(214, '#1c2440'); const k = ramp(s, 0.6, 4.6); haze(200, -30, 330, 190, k); for (let n = 0; n < 46; n++) { const [a, b, c] = RND[n + 210], x = 14 + (n / 46) * 372 + a * 8, y = 222 + b * 36, h = (60 + c * 96) * k, q = g.createLinearGradient(0, y, 0, y - h - 7); q.addColorStop(0, `rgba(${GOLD},0.75)`); q.addColorStop(1, `rgba(${GOLD},0)`); path([[x, y - 6], [x + Math.sin(now * 0.8 + n) * 5, y - 6 - h]]); g.strokeStyle = q; g.lineWidth = 1.5; g.stroke(); one(x, y - Math.abs(Math.sin(now * 2.4 + n)) * 4 * k, n % 9 === 8 ? PHAR : LAMP, 3.9, 1, now); } for (let n = 0; n < 22; n++) folk(n % 2 ? -14 - RND[n][0] * 390 : 408 + RND[n][0] * 390, 222 + RND[n][1] * 36, 1, 3.8); for (let n = 0; n < 4; n++) { const q = (now * 0.16 + n / 4) % 1; g.beginPath(); g.arc(200, 236, 40 + q * 190, Math.PI * 1.12, Math.PI * 1.88); ink(HOLY, 0.7 * Math.sin(Math.PI * q) * k, 1.3); }
    },
    booth({ now, p, B }) {
      near(p.z, 230, 204, 1.7);
      day(0.45); far(138, 0.8); ground(144, '#1f2541'); village(80, 154, 0.3, 0.8, now, 2); const P = curve([-30, 236], [60, 262], [110, 224], [160, 216]); road((q) => [lerp(L, R, q), 250 + Math.sin(q * 12) * 4], 26, 26, 0.7); stall(); const c = lerp(0.2, 1, p.come), go = p.go, [gx0, gy0] = P(c), gx = lerp(gx0, 40, go), gy = lerp(gy0, 240, go);
      if (!B.p.go) prints(P, c, GOLD, 1); else prints((q) => [lerp(294, 104, q), 246 + Math.sin(q * 5) * 3], go, LAMP, 1.1, 0.05); one(lerp(294, 92, go), lerp(182, 232, Math.min(1, go * 2)), LAMP, 7, 1, now); one(gx, gy - 4, GOLD, 8.4, 1, now); rings(gx, gy - 4, 0.8, GOLD, 3, 14, now); if (B.p.call && !B.p.go) say(gx, gy - 4, -0.2, now, GOLD, p.call, 100, 14, 0.35);
      if (go > 0.3) for (const [x, y] of [[258, 240], [276, 252], [240, 254]]) coin(x, y, 5.6, 0.42, go); for (let n = 0; n < 4; n++) folk([20, 360, 384, 398][n], [186, 252, 244, 258][n], 0.9, 3.3);
    },
    feast({ s, now, p, B }) {
      near(p.grum, 272, 186, 1.6);
      room(now, { door: 356, open: 0.5 }); for (const x of [70, 286]) { lamp(x, 102, now, 1, 1.2); box(x - 14, 109, 28, 4, '#5a4430', WOOD, 1, 1); } box(166, 84, 24, 32, '#0c1226', STONE, 0.9, 1.6); haze(180, 200, 220, 90, 0.8); const cx = 178, cy = 214; spread(cx, cy, 104, 27);
      // 围着席面侧躺着吃：一人一个靠枕
      const N = 17; for (let n = 0; n < N; n++) { const t = (n / N) * TAU - Math.PI / 2, x = cx + Math.cos(t) * 134, y = cy + Math.sin(t) * 42, k = ramp(s, 0.1 + n * 0.1, 1.6 + n * 0.1); ell(x + Math.cos(t) * 7, y + 5, 12, 5); fill(['#6e4a5e', '#4a5a7e', '#7a5a3e'][n % 3]); ink(STONE, 0.7, 0.9); if (n === 0) { one(x, y - 3, GOLD, 8.6, 1, now); rings(x, y - 3, 0.9, GOLD, 3, 14, now); } else one(x, y - 3, n === 2 ? JOHN : LAMP, n === 1 ? 6.4 : [2, 3, 15, 16].includes(n) ? 5.6 : 4.2, B.p.grum ? 1 : k, now); }
      const u = p.grum; if (u > 0.02) { [[344, 170], [362, 164], [376, 178], [352, 188]].forEach(([x, y]) => one(lerp(x + 40, x, u), y, PHAR, 5.8, u, now)); for (let n = 0; n < 2; n++) say(344, 176 + n * 10, Math.PI + 0.2, now + n, PHAR, u, 50, 12, 0.45); }
    },
    doctor({ s, now }) {
      day(0.45); far(146, 0.7); ground(152, '#1e2541'); const gx = 146, gy = 192; haze(gx, gy, 130, 80, 0.7); one(gx, gy, GOLD, 9, 1, now); rings(gx, gy, 1, GOLD, 4, 15, now);
      for (let n = 0; n < 8; n++) { const t = (n / 8) * TAU + 0.2, x = gx + Math.cos(t) * 100, y = gy + 10 + Math.sin(t) * 46, k = ramp(s, 1.4 + n * 0.5, 2.8 + n * 0.5); mat(x, y + 7, 24); ill(x - 8 * (1 - k), y - 6 * k, 7.4, now, k); if (k > 0.5) ring(x, y - 6 * k, 12, GOLD, 0.7 * k, 1.1); }
      // 觉得自己健康的人，站在另一边
      house(338, 188, 0.86, now); for (const [x, y] of [[312, 206], [334, 200], [356, 206], [324, 222], [348, 224], [374, 218]]) one(x, y, PHAR, 5.4, 1, now); jar(132, 222, 18, 1); ell(152, 220, 10, 3.4); fill('#6a4a36'); ink(WOOD, 1, 1.1); g.beginPath(); g.roundRect(164, 214, 22, 8, 4); fill('#c9c2b0'); ink('255,246,226', 1, 1); for (const e of [170, 178]) seg(e, 214, e, 222, '150,132,108', 0.9, 1); // 油罐、盘子、裹伤的布
    },
    fast({ s, now }) {
      sky(0.8); far(150, 0.7); ground(156, '#1c2340'); const bowl = (x, y) => { shape([[x - 9, y - 4], [x - 7, y + 4, x, y + 4], [x + 7, y + 4, x + 9, y - 4]]); g.closePath(); fill('#4a3826'); ink(WOOD, 0.95, 1.1); ell(x, y - 4, 9, 2.4); fill('#14101a'); ink(WOOD, 1, 1); };
      // 左边：约翰的门徒和法利赛人的门徒，碗是空的，在祷告
      for (let n = 0; n < 9; n++) { const x = 28 + (n % 5) * 33 + (n > 4 ? 16 : 0), y = 196 + (n > 4 ? 32 : 0), c = n % 2 ? PHAR : LAMP; one(x, y, c, 5, 0.85, now); bowl(x, y + 17); for (let m = 0; m < 3; m++) { const q = (now * 0.13 + m / 3 + n * 0.17) % 1; ell(x + Math.sin(q * 6 + n) * 4, y - 10 - q * 96, 1.4, 2); fill(`rgba(${c},${0.85 * Math.sin(Math.PI * q) * ramp(s, 0.6, 2.4)})`); } }
      const k = ramp(s, 1.4, 3.4); haze(304, 206, 110, 60, 0.8 * k); spread(304, 214, 62, 18); for (let n = 0; n < 11; n++) { const t = (n / 11) * TAU + 0.28, x = 304 + Math.cos(t) * 80, y = 214 + Math.sin(t) * 31; one(x, y - Math.abs(Math.sin(now * 2.6 + n)) * 2.5, n === 8 ? GOLD : n === 7 ? JOHN : LAMP, n === 8 ? 7.6 : 5.6, 1, now); }
    },
    wedding({ now, p, B }) {
      const o = p.gone; sky(0.9); far(150, 0.7); ground(156, '#1f2340'); house(302, 182, 1.2, now, { lit: 1 - o * 0.5, up: 1 }); for (const x of [36, 116, 366]) { seg(x, 244, x, 176, WOOD, 1, 3); fire(x, 178, 7, 24 * (1 - o * 0.6), now, 1 - o * 0.35); }
      const cx = 190, cy = 222; spread(cx, cy + 4, 60, 16); for (let n = 0; n < 18; n++) { const t = (n / 18) * TAU + now * 0.3 * (1 - o), h = Math.abs(Math.sin(now * 3 + n)) * 7 * (1 - o); one(cx + Math.cos(t) * 104, cy + Math.sin(t) * 36 - h, LAMP, 4.6, lerp(1, 0.55, o), now); }
      const x = lerp(cx, 372, o), y = lerp(188, 152, o); if (o > 0.02) prints((q) => [lerp(cx, 372, q), lerp(200, 164, q)], o, GOLD, 1.1, 0.06); haze(x, y, lerp(110, 40, o), lerp(70, 30, o), 0.9); one(x, y, GOLD, lerp(9, 5.4, o), 1, now); if (o < 0.9) rings(x, y, 1 - o, GOLD, 3, 15, now); if (!B.p.gone) for (let n = 0; n < 14; n++) { const q = (now * 0.3 + n / 14) % 1, a = -Math.PI * ((n * 0.618) % 1); ell(cx + Math.cos(a) * (20 + q * 66), 188 + Math.sin(a) * (14 + q * 60), 1.8, 1.8); fill(`rgba(${n % 2 ? GOLD : '236,170,190'},${Math.sin(Math.PI * q)})`); }
      if (o > 0.4) for (let n = 0; n < 3; n++) { const q = 1 - ((now * 0.18 + n / 3) % 1); ell(cx, cy, 60 + q * 60, 18 + q * 22); ink(PALE, 0.5 * (1 - q) * o, 1); }
    },
    patch({ s, now }) {
      day(0.3); far(196, 0.6); ground(202, '#1c2440'); for (const x of [30, 170, 230, 370]) seg(x, 50, x, 214, WOOD, 1, 3.6); haze(100, 118, 90, 90, 0.5);
      const cloth = (x, c, line, old) => { shape([[x - 50, 52], [x + 50, 52], [x + 54, 120, x + 48, 188], [x, 196, x - 48, 188], [x - 54, 120, x - 50, 52]]); g.closePath(); fill(c); ink(line, 1, 1.8); for (const [y, w] of [[66, 2], [72, 5], [172, 5], [179, 2]]) { shape([[x - 50, y], [x, y + 4, x + 50, y]]); ink(line, 0.95, w); } for (const e of [-34, -14, 16, 36]) { g.beginPath(); g.moveTo(x + e, 66); g.quadraticCurveTo(x + e + 4, 120, x + e, 184); ink(line, 0.28, 0.9); } for (let n = -8; n <= 8; n++) if (!old || n % 3) seg(x + n * 5.7, 191 - Math.abs(n) * 0.3, x + n * 5.7, 199 - Math.abs(n) * 0.3, line, 0.95, 1.2); };
      cloth(100, '#7a2f48', '248,206,190', 0); cloth(300, '#4e4a4a', '176,168,158', 1); seg(24, 50, 176, 50, WOOD, 1, 3.6); seg(224, 50, 376, 50, WOOD, 1, 3.6); for (const [x, y] of [[270, 78], [326, 164], [280, 168], [338, 96]]) { ell(x, y, 3.6, 2.4, x); fill('#15182a'); ink('176,168,158', 0.8, 0.8); }
      const J = [[-20, -17], [-9, -21], [2, -16], [14, -20], [20, -9], [16, 2], [21, 13], [9, 18], [-3, 15], [-13, 20], [-21, 10], [-17, -2]], t = ramp(s, 0.8, 3.6), v = ramp(s, 4.2, 6.6), piece = (x, y, c, a, r = 0) => at(x, y, r, () => { path(J); g.closePath(); fill(c); ink(a, 1, 1.5); });
      piece(300, 122, '#15182a', '176,168,158'); if (t > 0.02) piece(100, 122, '#15182a', '248,206,190');
      piece(lerp(100, 300, t), 122 - Math.sin(t * Math.PI) * 34, '#7a2f48', '248,206,190', Math.sin(t * Math.PI) * 0.5); if (t > 0.98) for (const [a, b] of J) seg(300 + a * 0.86, 122 + b * 0.86, 300 + a * 1.2, 122 + b * 1.2, '240,232,214', 1, 1.6);
      if (v > 0) for (const [a, b, c, d, e, f] of [[-22, -16, -32, -26, -30, -40], [21, -10, 34, -14, 40, -26], [20, 16, 31, 24, 30, 40], [-20, 14, -33, 20, -38, 34]]) { path([[300 + a, 122 + b], [300 + lerp(a, c, v), 122 + lerp(b, d, v)], [300 + lerp(a, e, v), 122 + lerp(b, f, v)]]); ink('16,18,32', 1, 4.4 * v + 0.4); } // 不相配：旁边又裂开
      one(70, 232, LAMP, 5.6, 1, now); one(330, 232, LAMP, 5.6, lerp(1, 0.6, v), now);
    },
    burst({ s, now }) {
      sky(0.8); far(176, 0.6); ground(182, '#241f32'); const f = ramp(s, 0.4, 3.2), b = ramp(s, 3.6, 4.6), X = 206, Y = 232, sw = b < 0.05 && s > 2.8 ? Math.sin(now * 22) * 1.2 : 0; haze(X, Y - 40, 120, 90, 0.4 + b * 0.4, WINE);
      if (b < 0.5) { skin(X + sw, Y, 1.75, 0.35 + f * 0.85, 1); for (let n = 0; n < 16; n++) { const q = (now * 0.7 + n / 16) % 1; ring(X - 40 + RND[n][0] * 80, Y - 14 - q * 80, 1.6 + (n % 3), '244,190,200', 0.85 * f * (1 - q), 1.1); } if (f < 0.98) { at(X + 76, Y - 176, -1.15, () => crock(0, 34, 1)); const pts = []; for (let q = 0; q <= 1.001; q += 0.1) pts.push([X + 36 - q * 36, Y - 178 + q * q * 48]); path(pts); ink(WINE, 1, 7); path(pts); ink('250,180,196', 0.8, 1.6); } } else for (const e of [-1, 1]) at(X + e * 22, Y, e * 0.32, () => { g.scale(1.7 * e, 1.7); shape([[0, 0], [20, 4, 26, -12], [24, -34, 8, -44], [12, -34], [3, -28], [10, -18], [1, -10], [0, 0]]); g.closePath(); fill('#5a463c'); ink('190,170,150', 1, 1.6); for (const [a, c, d, h] of [[16, -30, 20, -18], [20, -18, 14, -8]]) seg(a, c, d, h, '30,22,22', 0.9, 1.2); }); // 破了：两半瘪下去的皮
      if (b > 0) { const w = ramp(s, 3.8, 7.2); shape([[X - 104 * w, Y + 14], [X - 80 * w, Y - 8, X - 10, Y - 2], [X + 70 * w, Y - 12, X + 120 * w, Y + 10], [X + 90 * w, Y + 34 * w, X, Y + 30 * w], [X - 90 * w, Y + 34 * w, X - 104 * w, Y + 14]]); g.closePath(); fill('#8a3048'); ink('244,150,170', 1, 1.4); for (let n = 0; n < 30; n++) { const [a, c, d] = RND[n + 9], t = cl((s - 3.7 - d * 0.5) / 1.5), an = -Math.PI * (0.08 + a * 0.84), v = 60 + c * 80; if (t > 0 && t < 1) { ell(X + Math.cos(an) * v * t, Y - 50 + Math.sin(an) * v * t + 130 * t * t, 3.2, 3.8); fill('#c9506e'); } } for (let n = 0; n < 3; n++) seg(X - 50 * w + n * 40, Y + 8 + n * 4, X - 20 * w + n * 40, Y + 7 + n * 4, '250,190,204', 0.7 * w, 1.1); }
    },
    skins({ s, now }) {
      day(0.4); far(180, 0.6); ground(186, '#241f32'); haze(200, 170, 210, 100, 0.8); seg(L, 62, R, 62, WOOD, 1, 5); [[96, 0.4], [200, 1.4], [304, 2.4]].forEach(([x, t0], n) => { const f = ramp(s, t0, t0 + 2.4); seg(x, 64, x, 118, STONE, 0.9, 1.6); skin(x, 226, 1.45, 0.1 + f * 0.62 + Math.sin(now * 1.4 + n) * 0.02, 0); for (let m = 0; m < 9; m++) { const q = (now * 0.4 + m / 9) % 1; ring(x - 24 + RND[m + n * 9][0] * 48, 212 - q * 64, 1.4 + (m % 3) * 0.8, '255,214,190', 0.7 * f * Math.sin(Math.PI * q), 1); } }); for (const x of [-60, -170, 470, 580, 700]) { seg(x, 64, x, 118, STONE, 0.9, 1.6); skin(x, 226, 1.45, 0.72, 0); }
      for (const x of [148, 252]) one(x, 238, LAMP, 5.6, 1, now);
    },
    old({ s, now }) {
      room(now, { FY: 196 }); haze(200, 180, 230, 100, 0.6); lamp(200, 88, now, 1, 1.3); box(184, 96, 34, 4, '#5a4430', WOOD, 1, 1); box(34, 206, 332, 10, '#6a4e34', WOOD, 1, 1.6); for (const x of [50, 342]) box(x, 216, 9, 44, '#5a422c', WOOD, 1, 1.1);
      // 左边是存了多年的陈酒，罐口封着泥，积了灰；右边是新酒
      crock(94, 206, 1.15); shape([[80, 128], [84, 114, 94, 113], [104, 114, 108, 128]]); g.closePath(); fill('#b8a888'); ink(STONE, 1, 1.4); for (const [a, b] of [[60, 206], [128, 206]]) { path([[a, b - 30], [a + 8, b - 18], [a + 4, b - 8]]); ink(STONE, 0.45, 0.8); } const dim = ramp(s, 2.4, 4.6); fade(1 - dim * 0.62, () => { skin(312, 206, 0.95, 0.95, 0); cup(244, 206, 1.5, '226,110,140'); }); const t = ramp(s, 0.4, 2.6); cup(160, 206, 1.5, '150,52,78'); for (let n = 0; n < 5; n++) { const q = (now * 0.5 + n / 5) % 1; ring(238 + n * 3, 182 - q * 14, 1.5, '255,214,226', 0.8 * (1 - q) * (1 - dim), 0.9); }
      const x = lerp(200, 160, t), y = lerp(172, 156, t); haze(x, y, 60, 44, 0.7 * t); one(x, y, LAMP, 8, 1, now); rings(x, y, t, WINE, 3, 14, now); for (let n = 0; n < 5; n++) { const pts = []; for (let q = 0; q <= 1.001; q += 0.1) pts.push([148 + n * 6 + Math.sin(q * 5 + now * 1.4 + n) * 3, 180 - q * 20 * t]); path(pts); ink('236,170,190', 0.7 * t, 1.1); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
