// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《创世记》第 50 章（全书最后一章）故事版的画面：守丧、送葬的长队回迦南、麦比拉的洞、哥哥们怕报复、「上帝却打算把这事变成好事」、约瑟的棺材留在埃及。
// 光的说法照第 49 章：雅各去世了，光已经没有，只在洞里他的位置留一圈；约瑟 金加宰相的金链；犹大 橙，便雅悯 淡绿，别的兄弟 蓝白；埃及人 青；法老 紫加蓝冠；迦南人 陶橙；孩子 小的光点。
// 约瑟的家和他的座位用第 43、42 章同一座。方向：埃及在左（西），迦南在右（东）。去安葬往右走，回来往左走。棺材只是一口直角的长木箱，没有画像。
// 最后一刻和第 1 章的「要有光」同一个构图：地平线、水、水面上一团没有圆面的光，水里一道道倒影。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { RED, SAND, STRAW, WOOD } from './exodus-1.js';
import { CANAAN } from './genesis-12.js';
import { ISAAC } from './genesis-17.js';
import { EGYPT } from './genesis-39.js';
import { JACOB } from './genesis-42.js';
import { house43 } from './genesis-43.js';
import { ROUND, SONC, parting } from './genesis-49.js';

const RND = (() => { const r = seeded(5050); return Array.from({ length: 900 }, () => r()); })();
const BRO = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 11]; // 约瑟以外的十一个
const CHILD = '255,238,200';

export const BEATS = [
  { at: '约瑟扑在父亲脸上', set: 'weep', dur: 7, p: { on: 1 } },
  { at: '用足了四十天', set: 'embalm', dur: 7.5, p: { on: 1 } },
  { at: '为他哭了七十天', set: 'seventy', dur: 8, p: { on: 1 } },
  { at: '家里的人替他传话', set: 'court', dur: 7, p: { on: 1 } },
  { at: '照你父亲叫你起的誓安葬他', set: 'court', dur: 7, p: { on: 1, yes: 1 } },
  { at: '埃及地所有的长老', set: 'march', dur: 8, p: { on: 1 } },
  { at: '羊群和牛群留在歌珊地', set: 'goshen', dur: 7.5, p: { on: 1 } },
  { at: '还有战车和骑兵', set: 'host', dur: 8, p: { on: 1 } },
  { at: '约瑟为父亲守丧七天', set: 'floor', dur: 8, p: { on: 1 } },
  { at: '当地的迦南人看见了', set: 'watch', dur: 7, p: { on: 1 } },
  { at: '他们把他抬到迦南地', set: 'bring', dur: 8, p: { on: 1 } },
  { at: '葬在麦比拉的洞里', set: 'cave', dur: 7.5, p: { on: 1 } },
  { at: '回埃及去了', set: 'back', dur: 7.5, p: { on: 1 } },
  { at: '万一约瑟怀恨我们', set: 'fear', dur: 7.5, p: { on: 1 } },
  { at: '约瑟听了这些话，哭了', set: 'message', dur: 7.5, p: { on: 1 } },
  { at: '我们是你的奴仆', set: 'place', dur: 7, p: { bow: 1 } },
  { at: '难道我是在上帝的位置上吗', set: 'place', dur: 7.5, p: { bow: 1, step: 1 } },
  { at: '上帝却打算把这事变成好事', set: 'good', dur: 8, p: { on: 1 } },
  { at: '保全许多人的性命', set: 'alive', dur: 7.5, p: { on: 1 } },
  { at: '我会供养你们和你们的孩子', set: 'feast', dur: 7.5, p: { on: 1 } },
  { at: '以法莲的第三代子孙', set: 'knees', dur: 8, p: { on: 1 } },
  { at: '但上帝一定会眷顾你们', set: 'promise', dur: 8, p: { on: 1 } },
  { at: '把我的骸骨从这里带上去', set: 'promise', dur: 8, p: { on: 1, oath: 1, zoom: 1.45, zx: 258, zy: 195 } },
  { at: '把他放进棺材里', set: 'coffin', dur: 8, p: { on: 1 } },
  { at: '《创世记》到这里就完了', set: 'light', dur: 8, p: { on: 1 } },
];
// 镜头：平常看全景（zoom 1）；一刻里写了 zoom、zx、zy 就推近到那一点
const FULL = { zoom: 1, zx: 200, zy: 145 };
const START = Object.fromEntries([...new Set(BEATS.map((b) => b.set))].map((k) => [k, { on: 0 }]));
START.court = { on: 0, yes: 0 }; START.place = { bow: 0, step: 0 }; START.promise = { on: 0, oath: 0, ...FULL };

const sets = (K) => {
  const zoomIn = (p) => { K.g.save(); K.g.translate(200, 145); K.g.scale(p.zoom, p.zoom); K.g.translate(-p.zx, -p.zy); };
  const { g, at, ell, fill, hills, horse, ink, light, moon, palm, path, ring, seg, sky } = K;
  const T = parting(K), V = house43(K), { A, J, bed, bedroom, box, coffer, curve, earth, fade, far, field, glory, glow, hall, haze, lamp, loaves, lord, manor, nile, pot, prints, pylon, quad, rest, say, shape, sheep, son, stand, storeCity, straw, sun, throne, tomb } = T;
  const dot = (x, y, r = 2.6, c = LAMP, a = 1) => light(x, y, r, c, a);
  const elder = (x, y, r = 4.4, a = 1) => { dot(x, y, r, EGYPT, a); ring(x, y, r + 4, EGYPT, 0.6 * a, 1); };
  /** 眼泪：一滴一滴从光里落下 */
  const tears = (x, y, now, a = 1, h = 34) => { for (let n = 0; n < 4; n++) { const u = (now * 0.42 + n / 4) % 1, X = x + (n % 2 ? 7 : -7), Y = y + 7 + u * h; shape([[X, Y - 5], [X + 3.4, Y + 1, X, Y + 2.6], [X - 3.4, Y + 1, X, Y - 5]]); fill(`rgba(150,196,250,${0.95 * a * (1 - u * u)})`); } };
  /** 抬着走的长箱：两根杠，兄弟们分在前后两头。(x, y) 是地面 */
  const bier = (x, y, k, now, go = 1) => { const b = go ? Math.sin(now * 5) * 1.1 : 0; BRO.forEach((n, m) => { if (m % 2) son(n, x + (m < 6 ? -1 : 1) * (74 + (m % 4) * 8) * k, y - 17 * k + b, now, { k: k * 0.95 }); }); coffer(x, y - 16 * k + b, k, { poles: 1 }); BRO.forEach((n, m) => { if (!(m % 2)) son(n, x + (m < 5 ? -1 : 1) * (70 + (m % 3) * 11) * k, y - 2 * k - b, now, { k }); }); };
  /** 远处小小的长队：沿着 P 走，头走到 t */
  const train = (P, t, n, z, gap) => { for (let m = 0; m < n; m++) { const u = t - m * gap; if (u < 0 || u > 1) continue; const [x, y] = P(u); dot(x + Math.sin(m * 5) * 2 * z, y + Math.cos(m * 3) * 3 * z, (m === 0 ? 3.4 : 1.9) * z, m === 0 ? GOLD : m < 6 ? LAMP : EGYPT); } };

  return {
    weep({ s, now }) {
      // 约瑟从兄弟中间扑到父亲的床前，床空着，只有一点余温；眼泪往下落
      const k = ramp(s, 0.2, 3); bedroom(now, { warm: 0.35, lit: 0.7 }); ROUND.forEach(([x, y], n) => { if (n !== 10) son(n, x, y, now, { a: 0.75 }); }); glow(228, 192, 74, 0.32, JACOB); const x = lerp(180, 228, k), y = lerp(248, 184, k) - Math.sin(Math.PI * k) * 14; lord(x, y, now, 1.25); tears(x, y + 6, now, ramp(s, 2.6, 3.8), 26);
    },
    embalm({ s, now }) {
      // 医生们把要用的东西一样样摆上桌：一卷卷细麻布、香料、油壶；下面的小石子一颗颗数到四十
      manor(now, { warm: 0.6 }); for (const e of [-1, 1]) seg(200 + e * 106, 186, 200 + e * 106, 222, WOOD, 1, 5); quad([[76, 178], [324, 178], [324, 188], [76, 188]], '#5e4430', '214,166,108', 1, 1.4); const come = (n, f) => { const t = ramp(s, 0.2 + n * 0.42, 1.2 + n * 0.42); if (t > 0.01) fade(t, () => at(0, -12 * (1 - t), 0, f)); };
      const roll = (x, y) => { box(x - 8, y - 20, 16, 20, '#d8cfb6', '255,248,230', 1, 1.2); for (const v of [5, 10, 15]) seg(x - 8, y - v, x + 8, y - v - 1.6, '150,134,110', 0.8, 0.9); ell(x, y - 20, 8, 3); fill('#efe8d2'); ink('150,134,110', 1, 1); }; [[92, 178], [112, 178], [132, 178], [102, 156], [122, 156]].forEach(([x, y], n) => come([0, 2, 4, 7, 10][n], () => roll(x, y)));
      [[172, '#c8703a'], [204, '#8a9a4a'], [236, '#d8b060']].forEach(([x, c], n) => come(1 + n * 3, () => { shape([[x - 11, 169], [x - 5, 157, x, 156], [x + 5, 157, x + 11, 169]]); g.closePath(); fill(c); ink('255,232,176', 0.9, 1); shape([[x - 14, 168], [x - 11, 179, x, 178], [x + 11, 179, x + 14, 168]]); g.closePath(); fill('#7a4630'); ink('244,190,150', 1, 1.1); })); [[268, 26], [290, 32], [312, 24]].forEach(([x, h], n) => come(3 + n * 3, () => pot(x, 178, h)));
      for (const [x, h, c] of [[36, 40, '#5a3f38'], [58, 30, '#6a4a30'], [346, 38, '#5a3f38'], [370, 30, '#6a4a30']]) pot(x, 214, h, 1, c); stand(-30, 214, 1, now, 1); stand(430, 214, 1, now, 1); [[72, 140], [70, 212], [136, 212], [264, 212], [330, 212], [328, 142]].forEach(([x, y], n) => dot(x + Math.sin(now * 0.9 + n * 2) * 5, y, 5, EGYPT)); lord(200, 214, now, 1); A.tally(200, 246, 40, cl(s / 6.6), '244,226,180', 1.15);
    },
    seventy({ s, now }) {
      // 尼罗河边，埃及人低头站着；太阳一次次升起落下，小石子一行行摆到七十
      const u = cl(s / 7), c = u * 3.3 + 0.1, t = c % 1, up = t < 0.62 ? Math.sin((t / 0.62) * Math.PI) : 0; J.day(0.12 + 0.6 * up); if (up > 0) sun(200 - Math.cos((t / 0.62) * Math.PI) * 166, 122 - up * 78, 10, now, cl(up * 4)); far(134, 0.6); pylon(76, 152, 0.62); J.pyramid(330, 138, 0.42, 0.8); earth(148, '#33293a', SAND, 0.6); nile(160, 188, now); palm(150, 160, 56, 0.9); palm(262, 158, 48, 0.9); palm(-90, 160, 60, 0.9); palm(480, 160, 60, 0.9);
      for (let n = 0; n < 40; n++) { const x = -160 + n * 18.4 + RND[n] * 8, y = 200 + RND[n + 50] * 14; dot(x, y + 2 * Math.sin(now * 0.8 + n), 2.8 + RND[n + 90] * 1.4, EGYPT); if (n % 5 === 1) tears(x, y, now + n, 0.7, 12); } A.tally(200, 232, 70, u, '244,226,180', 1.15);
    },
    court({ s, now, p, B }) {
      // 王宫里：约瑟先对法老家里的人说，话一程一程传到法老那里；法老的话传回来，约瑟就往外走
      const y1 = p.yes; hall(now); throne(84, 214, 1.12); J.king(84, 150, 1.5); const X = lerp(292, 362, ramp(y1, 0.3, 1)); [[176, 206], [200, 224], [222, 204]].forEach(([x, y], n) => elder(lerp(x, 278 + n * 22, ramp(y1, 0.35, 1)), y, 5)); lord(X, 214, now, 1.4); if (!B.p.yes) { say(X - 14, 210, Math.PI, now, GOLD, 1 - ramp(s, 3.4, 4.4), 52, 10, 0.32); say(168, 200, Math.PI + 0.32, now, EGYPT, ramp(s, 2.6, 3.8), 60, 8, 0.36); } else { say(104, 154, 0.2, now, '190,152,244', 1, 210, 14, 0.24); prints((t) => [lerp(196, X, t), 240], ramp(y1, 0.3, 1), GOLD, 1.4, 0.08); glow(400, 190, 90, 0.4 * y1, GOLD); }
    },
    march({ s, now }) {
      // 塔门打开，长队往东（右）走：约瑟在前，兄弟们抬着长箱，后面是埃及的长老和臣仆
      const k = cl(s / 7.4), X = lerp(40, 226, k); sky(1); K.dawn(0.45); far(146, 0.7); earth(152, '#3a2f3a', SAND, 0.6); pylon(46, 176, 0.86, 2); palm(150, 160, 50, 0.9); palm(300, 158, 44, 0.8); palm(-130, 176, 66, 0.9); palm(480, 164, 56, 0.9);
      for (let n = 0; n < 34; n++) { const x = X - 128 - n * 11 - RND[n] * 8, y = 214 + RND[n + 40] * 34; n % 4 === 0 ? elder(x, y, 4) : dot(x, y, 2.8, EGYPT); } prints((t) => [lerp(-60, X + 118, t), 254], 1, LAMP, 1, 0.03); bier(X, 246, 0.92, now, s < 7.4); lord(X + 134, 222, now, 1.2);
    },
    goshen({ s, now }) {
      // 歌珊的草地上，留下的是小孩子和羊牛；远处长队沿着地平线越走越远
      const k = cl(s / 7); A.air(0.5, 190); hills(128, L, R, 0.9); earth(132, '#2c4236', '170,206,160', 0.55); train((t) => [lerp(60, 420, t), 138 - 6 * t], 0.25 + 0.6 * k, 30, 1, 0.012); nile(152, 170, now); for (const [x, y, z] of [[-40, 184, 1.2], [-120, 196, 1.2], [440, 186, 1.2], [530, 198, 1.2], [36, 186, 1.1], [360, 188, 1.1]]) A.tent(x, y, z);
      for (let n = 0; n < 40; n++) A.plant('grass', L + n * 31, 186 + RND[n] * 74, 0.8, now, n); [[96, 212, 1], [300, 206, 0.95], [246, 256, 1.1], [60, 254, 1.1], [-80, 240, 1.1], [470, 246, 1.1]].forEach(([x, y, z], n) => sheep(x, y, z, now * 0.7, n % 2)); J.ox(172, 222, 0.62, now * 0.5); J.ox(350, 250, 0.7, now * 0.5 + 1); J.ox(-190, 230, 0.7, now * 0.5);
      for (let n = 0; n < 16; n++) { const x = 104 + (n % 8) * 24 + RND[n] * 12, y = 228 + Math.floor(n / 8) * 16 + RND[n + 20] * 6; dot(x, y - Math.abs(Math.sin(now * 2.4 + n)) * 3, 2.6, CHILD); }
    },
    host({ s, now }) {
      // 战车和骑兵走在旁边；这一队人从天边一直排到跟前
      const k = cl(s / 7.4), m = s < 7.4 ? s * 6 : 0.8; sky(1); K.dawn(0.4); far(92, 0.9); earth(98, '#42363a', SAND, 0.6); const Q = [[-60, 102], [120, 104], [330, 108], [366, 120], [180, 132], [36, 146], [60, 166], [210, 174], [460, 178]], D = Q.slice(1).map((q, i) => Math.hypot(q[0] - Q[i][0], (q[1] - Q[i][1]) * 2)), all = D.reduce((a, b) => a + b, 0), P = (t) => { let u = cl(t) * all, i = 0; while (i < D.length - 1 && u > D[i]) u -= D[i++]; const f = u / D[i]; return [lerp(Q[i][0], Q[i + 1][0], f), lerp(Q[i][1], Q[i + 1][1], f)]; }, h = 0.4 + 0.52 * k;
      for (let n = 0; n < 190; n++) { const u = h - 0.02 - n * 0.0052; if (u < 0) continue; const [x, y] = P(u); if (Math.abs(u - h + 0.07) < 0.02) continue; dot(x, y + (n % 3) * 4 - 4, 1.2 + u * 1.7, n % 5 === 0 ? LAMP : EGYPT); } { const [x, y] = P(h); lord(x, y - 4, now, 0.8); const [a, b] = P(h - 0.07); coffer(a, b + 6, 0.34, { poles: 1 }); }
      const X = lerp(-120, 100, k); for (const [dx, y, ph] of [[-300, 214, 0], [-236, 218, 1], [-172, 213, 2], [-108, 217, 3], [-44, 213, 4], [20, 218, 5], [84, 214, 6], [148, 217, 7]]) { const q = X + dx + 30; horse(q, y, 0.52, m + ph, 1, ['#4a3a40', '236,206,170', '110,190,190']); dot(q - 2, y - 28, 3.6, EGYPT); } for (const [dx, y, z, ph] of [[190, 262, 0.7, 1.6], [0, 270, 0.72, 0], [-212, 266, 0.7, 3], [400, 266, 0.7, 2]]) { const [a, b] = J.chariot(X + dx, y, z, m + ph, 1); dot(a, b, 4.8, EGYPT); }
    },
    floor({ s, now }) {
      // 约旦河那边的禾场：一圈压平的地，四周是麦捆。长箱停在中间，众人围着低头，日头过去七个
      const k = ramp(s, 0.4, 2), d = Math.floor(cl((s - 0.4) / 6.4) * 7 + 0.001); sky(0.8); K.dawn(0.35); for (let n = 0; n < d; n++) { const t = Math.PI * (1.12 + n * 0.127); sun(200 + Math.cos(t) * 158, 116 + Math.sin(t) * 82, 8, now, 1); } far(126, 0.8); earth(132, '#3f3a30', STRAW, 0.6); nile(142, 158, now); for (let n = 0; n < 14; n++) A.plant('grass', L + n * 94 + 30, 162, 0.7, now, n);
      ell(200, 222, 168, 38); fill('#7a6644'); ink(STRAW, 1, 1.6); for (let n = 0; n < 90; n++) { const t = RND[n] * TAU, q = Math.sqrt(RND[n + 90]), x = 200 + Math.cos(t) * 158 * q, y = 222 + Math.sin(t) * 34 * q; seg(x, y, x + 6, y - 2, '255,226,158', 0.6, 1); } for (const [x, y] of [[14, 200], [34, 192], [366, 192], [388, 200], [-40, 214], [440, 214]]) straw(x, y, 1.1);
      coffer(200, 226, 0.92); glow(200, 206, 90, 0.3, JACOB); for (let n = 0; n < 30; n++) { const t = (n / 30) * TAU + 0.1, x = 200 + Math.cos(t) * 142, y = 220 + Math.sin(t) * 34; if (y > 230) continue; dot(x, y - 6 * (1 - k), 3.4, EGYPT); if (n % 4 === 0) tears(x, y, now + n, 0.8 * k, 14); } BRO.forEach((n, m) => son(n, 92 + m * 21.6, 246 + Math.sin((m / 10) * Math.PI) * 8 - 5 * (1 - k), now, { k: 0.95 })); lord(300, 212, now, 1.15); tears(300, 218, now, k, 22);
    },
    watch({ s, now }) {
      // 近处山坡上是迦南人的屋子和几点陶橙的光，朝下看；远处禾场上小小一圈光，哭声一圈圈传上来
      const k = ramp(s, 0.3, 4); sky(0.9); K.dawn(0.3); far(104, 0.8); earth(108, '#34392f', '190,200,150', 0.55); nile(120, 130, now); ell(276, 158, 74, 15); fill('#7a6644'); ink(STRAW, 1, 1.3); for (let n = 0; n < 60; n++) { const t = RND[n] * TAU, q = Math.sqrt(RND[n + 90]), x = 276 + Math.cos(t) * 68 * q, y = 158 + Math.sin(t) * 13 * q; seg(x, y, x + 4, y - 1.4, '255,226,158', 0.7, 0.9); } for (const [x, y] of [[190, 156], [204, 148], [350, 148], [364, 156]]) straw(x, y, 0.55); coffer(276, 160, 0.3); for (let n = 0; n < 30; n++) { const t = (n / 30) * TAU; dot(276 + Math.cos(t) * 62, 158 + Math.sin(t) * 12, 1.9, n % 3 ? EGYPT : LAMP); } dot(300, 156, 3, GOLD); for (let n = 0; n < 4; n++) { const u = (now * 0.2 + n / 4) % 1; g.beginPath(); g.arc(262, 160, 60 + u * 110, Math.PI * 0.8, Math.PI * 1.02); ink(EGYPT, 0.75 * (1 - u) * k, 1.5); }
      shape([[L - 300, 196], [-120, 176, 40, 184], [150, 192, 220, 232], [280, 262, R + 300, 262], [R + 300, 700], [L - 300, 700]]); g.closePath(); fill('#4a3a34'); ink(SAND, 1, 1.6); for (const [x, y, w, h] of [[-100, 186, 50, 34], [-30, 184, 44, 30], [24, 192, 52, 38]]) J.house(x, y, w, h, 0.8, '#5a463e'); [[-20, 214], [70, 226], [100, 216], [128, 230], [152, 218], [174, 236]].forEach(([x, y], n) => dot(lerp(x - 60, x, ramp(s, n * 0.3, 2.4 + n * 0.3)), y - 4, 4.8, CANAAN));
    },
    bring({ s, now }) {
      // 幔利对面的田：兄弟们抬着长箱穿过田地，往山洞走去
      const k = cl(s / 7.2), P = curve([-20, 262], [90, 258], [180, 258], [226, 232]), [x, y] = P(k), z = lerp(0.95, 0.62, k); field(now, { bounds: 1, lit: 0.3 + 0.7 * k }); prints((t) => P(t * k), 1, LAMP, 1, 0.05); bier(x, y, z, now, s < 7.2); lord(x + lerp(130, 84, k), y - lerp(18, 26, k), now, 1.15 * z + 0.15);
    },
    cave({ s, now }) {
      // 洞里六个位置：最后那一个也有了光圈，挨着利亚
      const k = ramp(s, 0.6, 5); tomb(now, { on: 1, last: k, wait: (1 - k) * 0.8 }); if (k > 0.02) glow(330, 146, 20 + 50 * k, 0.4 * k, JACOB); BRO.forEach((n, m) => son(n, 96 + m * 20, 246 + (m % 2) * 9, now, { k: 0.95, a: 0.9 })); lord(334, 236, now, 1.2);
    },
    back({ s, now }) {
      // 夜里往西（左）走回去，这次没有长箱；背后的山洞里留着一点光
      const k = cl(s / 7), X = lerp(330, 124, k); sky(1); moon(232, 52, 1); far(148, 0.8); shape([[318, 156], [336, 112, 382, 104], [470, 98, 560, 156]]); g.closePath(); fill('#3f3848'); ink(SAND, 0.9, 1.2); g.beginPath(); g.ellipse(366, 146, 9, 11, 0, Math.PI, TAU); g.lineTo(375, 156); g.lineTo(357, 156); g.closePath(); fill('#0a0c18'); ink(SAND, 1, 1); glow(366, 148, 26, 0.8, JACOB); earth(154, '#2b2836', SAND, 0.5); J.pyramid(-60, 158, 0.34, 0.9); pylon(36, 172, 0.6); palm(104, 166, 42, 0.8); for (let n = 0; n < 12; n++) J.shrub(L + n * 105, 180 + (n % 4) * 20, 1.1);
      prints((t) => [lerp(420, X, t), 244 + Math.sin(t * 8) * 3], 1, GOLD, 1.1, 0.045); BRO.forEach((n, m) => son(n, X + 30 + m * 15, 216 + (m % 3) * 11, now, { k: 0.95 })); for (let n = 0; n < 40; n++) dot(X + 208 + n * 9, 214 + RND[n] * 30, 2.6, EGYPT); lord(X, 224, now, 1.3);
    },
    fear({ s, now }) {
      // 哥哥们挤在一起，只点一盏灯。他们想起的是从前：坑底一点金光，坑口的人转身走开
      const k = ramp(s, 0.6, 2.4), w = ramp(s, 2.4, 6.4), X = 270; J.room(now, { door: 0, warm: 0.25 }); fade(k, () => { haze(X, 110, 170, 116, 1.6, '96,120,190'); haze(X, 110, 140, 92, 1.8, '16,22,50'); for (const e of [-1, 1]) { shape([[X + e * 27, 86], [X + e * 60, 82, X + e * 104, 88], [X + e * 112, 130, X + e * 96, 176], [X + e * 50, 184, X, 180], [X, 170, X, 160], [X + e * 22, 162, X + e * 35, 153], [X + e * 21, 122, X + e * 27, 86]]); g.closePath(); fill('#4a3a3a'); } shape([[168, 88], [220, 82, 243, 86], [249, 122, 235, 153], [X, 168, 305, 153], [291, 122, 297, 86], [320, 82, 372, 88]]); ink(SAND, 1, 1.8); for (const [a, b] of [[243, 102], [243, 126], [298, 104], [295, 130]]) seg(a, b, a + (a < X ? -8 : 8), b + 3, SAND, 0.7, 1.1); glow(X, 146, 34, 0.7, GOLD); dot(X, 148, 4.4, GOLD); for (let n = 0; n < 3; n++) { const u = (now * 0.3 + n / 3) % 1; g.beginPath(); g.arc(X, 146, 8 + u * 48, -Math.PI * 0.62, -Math.PI * 0.38); ink(GOLD, 0.8 * (1 - u), 1.3); } for (let n = 0; n < 10; n++) { const e = n % 2 ? 1 : -1; dot(X + e * (32 + Math.floor(n / 2) * 6 + w * 28), 79 - (n % 3) * 3, 3, n === 3 ? SONC[3] : LAMP, 1 - 0.35 * w); } });
      const sh = Math.sin(now * 21) * 0.7; lamp(96, 246, 0.9, now, 1); [[44, 212], [66, 198], [92, 204], [118, 198], [140, 212], [34, 236], [60, 228], [128, 232], [152, 238], [78, 214]].forEach(([x, y], m) => son(BRO[m], x + sh * (m % 2 ? 1 : -1), y, now, { k: 1.05 }));
    },
    message({ s, now }) {
      // 送信的人走进约瑟的家，说给约瑟听；约瑟的眼泪落到地上
      const k = ramp(s, 0.2, 3), t = ramp(s, 3.4, 5); manor(now, { warm: 0.7 }); J.leaf(58, 206, 1.1, 0.98, 0.6); stand(200, 212, 1.1, now, 1); V.mat(300, 232, 66); const x = lerp(64, 176, k); prints((q) => [lerp(60, x, q), 250], 1, LAMP, 1.1, 0.12); dot(x, 230, 5.6); say(x + 10, 224, -0.3, now, LAMP, ramp(s, 2, 3), 92, 10, 0.34); if (t > 0.1) for (const [x, y, w] of [[293, 248, 7], [308, 252, 6], [298, 257, 4]]) { ell(x, y, w * t, w * 0.3 * t); fill('rgba(110,160,226,0.8)'); } lord(300, 208, now, 1.6); tears(300, 214, now, t, 30);
    },
    place({ s, now, p }) {
      // 哥哥们走来伏在地上；约瑟离开自己的座位，下来站到他们中间。真正在上面的，是那团没有样子的光
      const b = p.bow, d = p.step; V.court(lerp(0.45, 0.25, d)); if (d > 0.01) glory(200, 28, d, now, 66); V.kiosk(200, 196, 0.98, now, { shut: 0, who: 0 }); [[58, 226], [86, 246], [118, 232], [146, 252], [262, 252], [290, 232], [318, 246], [346, 226], [36, 250], [368, 250], [236, 236]].forEach(([x, y], m) => { const e = x < 200 ? -1 : 1, X = lerp(x + e * 90, x, ramp(b, 0, 0.7)), t = ramp(b, 0.6, 1) * (1 - 0.7 * ramp(d, 0.6, 1)); at(X, lerp(y - 12, y, t), 0, () => { g.scale(1 + 0.2 * t, 1 - 0.3 * t); son(BRO[m], 0, 0, now, { k: 1.2 }); }); });
      const Q = curve([200, 142], [200, 160], [196, 196], [200, 226]), [x, y] = Q(d); for (let q = 0; q < d; q += 0.14) { const [a, c] = Q(q); if (q > 0.4 && c < y - 6) { ell(a + (Math.round(q * 7.2) % 2 ? 5 : -5), c + 10, 3, 1.7); fill(`rgba(${GOLD},0.8)`); } } lord(x, y, now, 1.4);
    },
    good({ s, now }) {
      // 同一条路：红的一段从哥哥们那里往下，进了坑；从坑底起变成金的，往上，走到满是粮食的城
      const a = ramp(s, 0.2, 2.4), b = ramp(s, 2.4, 7), H = (x) => (x < 118 ? lerp(118, 226, ramp(x, 24, 118)) : lerp(226, 148, ramp(x, 130, 268))), Y = (x) => (x > 100 && x < 150 ? 228 : H(x)); sky(1); far(150, 0.5); glory(270, 34, 0.25 + 0.75 * b, now, 66); const pts = []; for (let x = L; x <= R; x += 5) pts.push([x, H(x)]); path(pts); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#33293a'); path(pts); ink(SAND, 1, 1.6); for (let n = 1; n < 4; n++) { path(pts.map(([x, y]) => [x, y + n * 9 + n * n * 2])); ink(SAND, 0.2, 0.8); }
      glow(124, 214, 40, 0.5, RED); shape([[92, 204], [98, 220, 94, 238], [124, 246, 154, 238], [150, 220, 158, 206]]); g.closePath(); fill('#070913'); ink(SAND, 1, 1.4); storeCity(318, 146, 0.74, 1, b); for (let n = 0; n < 26; n++) dot(248 + n * 6.2 + RND[n + 30] * 5, 168 + RND[n + 60] * 34, 2.5, LAMP, ramp(b, 0.5 + RND[n] * 0.3, 0.75 + RND[n] * 0.25));
      glow(20, 98, 54, 0.4, RED); BRO.slice(0, 10).forEach((n, m) => son(n, 6 + (m % 5) * 11, 104 - Math.floor(m / 5) * 12 - (m % 2) * 3, now, { k: 0.85 })); const line = (x0, x1, c) => { const q = []; for (let x = x0; x <= x1; x += 3) q.push([x, Y(x) - 6]); if (q.length > 1) { path(q); ink(c, 0.35, 7); path(q); ink(c, 1, 2.6); } }; line(56, lerp(56, 124, a), RED); if (b > 0) line(124, lerp(124, 276, b), GOLD); const x = b > 0 ? lerp(124, 276, b) : lerp(56, 124, a); lord(x, Y(x) - 16, now, 1.2 + 0.2 * b);
    },
    alive({ s, now }) {
      // 粮城的门开着，各处来的人一个个领到粮，暗下去的光又亮起来
      const k = cl(s / 7); J.day(0.5); far(120, 0.7); earth(128, '#42352f', SAND, 0.6); storeCity(200, 166, 1.24, 1, 1); glow(200, 150, 150, 0.35, STRAW); palm(28, 160, 58, 0.9); palm(372, 160, 58, 0.9); palm(-110, 164, 66, 0.9); palm(510, 164, 66, 0.9); lord(200, 188, now, 1.35);
      const C = [LAMP, EGYPT, CANAAN, '204,178,246', '186,238,168']; for (let n = 0; n < 46; n++) { const e = n % 2 ? 1 : -1, r = n >> 1, c = r % 8, w = Math.floor(r / 8), x = 200 + e * (34 + c * 24 + RND[n] * 10), y = 206 + w * 22 + RND[n + 50] * 8, t0 = 0.05 + c * 0.07 + w * 0.12, t = ramp(k, t0, t0 + 0.15); dot(x, y, 2.6 + 1.2 * t, C[n % 5], 0.3 + 0.7 * t); J.sack(x + 9, y + 7, 0.36 * t + 0.01, t); }
    },
    feast({ s, now }) {
      // 傍晚，约瑟家的院子里摆开饭食，约瑟和哥哥们坐在一起，孩子们跑进来
      const k = ramp(s, 0.4, 5.4); sky(1); K.dawn(0.4); far(132, 0.7); earth(140, '#3a3038', SAND, 0.6); V.villa(200, 172, 0.8, 1, 1); palm(66, 170, 64, 0.9); palm(334, 170, 64, 0.9); palm(-120, 172, 64, 0.8); palm(520, 172, 64, 0.8); glow(200, 220, 190, 0.3 * k, GOLD); 
      BRO.forEach((n, m) => son(n, m < 6 ? 62 + m * 21 : 230 + (m - 6) * 27, 202 + (m % 2) * 9, now, { k: 1.1 })); lord(200, lerp(184, 206, k), now, 1.45); for (let n = 0; n < 15; n++) { const e = n % 2 ? 1 : -1, t = ramp(s, 1 + RND[n] * 2, 3.6 + RND[n] * 2.6); dot(lerp(200 + e * 260, 200 + e * (24 + n * 10.4), t), 268 - Math.abs(Math.sin(now * 4 + n)) * 4 * (1 - 0.6 * t), 2.8, CHILD); } for (const x of [88, 200, 312]) V.table(x, 254, 92, 1, { now });
    },
    knees({ s, now }) {
      // 约瑟老了，坐在家门口。一代一代的孩子排着过来，最小的几个聚到他膝边
      sky(1); far(134, 0.6); earth(142, '#2e2936', SAND, 0.6); V.villa(304, 184, 0.8, 1, 0.9); palm(206, 176, 66, 0.9); palm(-90, 176, 64, 0.8); palm(500, 176, 64, 0.8); V.mat(306, 238, 96); glow(300, 210, 90, 0.35, GOLD); lord(306, 214, now, 1.55); lamp(366, 242, 0.8, now, 1);
      [[2, 168, 6.4, 44], [4, 192, 5, 36], [7, 215, 4, 25], [11, 238, 3, 17]].forEach(([N, y, r, gap], q) => { for (let n = 0; n < N; n++) { const t = ramp(s, 0.2 + q * 1.1 + n * 0.1, 1.4 + q * 1.1 + n * 0.1), x = 112 + (n - (N - 1) / 2) * gap, Y = y + 8 * (1 - t) + (q === 0 ? n * 9 - 6 : (n % 2) * 4); if (q === 3 && n > 5) { const u = ramp(s, 4.8 + (n - 6) * 0.2, 6.6 + (n - 6) * 0.2); dot(lerp(x, 266 + (n - 6) * 20, u), lerp(Y, 244 - Math.abs(n - 8) * 8, u) - Math.sin(Math.PI * u) * 16, r + 0.4, CHILD, t); } else dot(x, Y, r, CHILD, t); } });
    },
    promise({ s, now, p, B }) {
      // 左边是约瑟躺着的屋子，兄弟们围着；右边一条路通到迦南的山，山上三圈光是亚伯拉罕、以撒、雅各。后来路上多了一口长箱，往山那边去
      zoomIn(p);
      const o1 = B.p.oath, k = o1 ? 1 : ramp(s, 0.6, 6.6); sky(1); hills(140, L, R, 1); glow(330, 96, 150, 0.45 * k, GOLD); glory(330, -6, 0.7 * k, now, 46); for (const [x, w, h] of [[286, 120, 46], [440, 160, 54], [350, 130, 62]]) { shape([[x - w / 2, 142], [x - w * 0.2, 142 - h * 1.2, x, 142 - h], [x + w * 0.24, 142 - h * 0.8, x + w / 2, 142]]); g.closePath(); fill('#2c3654'); ink(PALE, 0.9, 1.2); } [[274, 74, GOLD], [330, 54, ISAAC], [384, 74, JACOB]].forEach(([x, y, c], n) => { const a = o1 ? 1 : ramp(s, 2.6 + n * 0.9, 4 + n * 0.9); rest(x, y, c, 9, a); glow(x, y, 30, 0.4 * a, c); }); earth(142, '#2d2b38', SAND, 0.5);
      const Q = curve([176, 244], [270, 250], [366, 210], [326, 148]); prints(Q, k, GOLD, 1.5, 0.04);
      g.fillStyle = '#241d2a'; g.fillRect(L - 300, 84, 168 - L + 300, 160); for (let y = 92, m = 0; y < 226; y += 13, m++) for (let x = L + (m % 2) * 16, c = 0; x < 136; x += 32, c++) if (RND[(m * 37 + c * 13) % 900] < 0.35) box(x, y, 32, 13, null, SAND, 0.2, 0.7); quad([[L - 300, 84], [L - 300, 74], [176, 74], [168, 84]], '#5a4030', WOOD, 1, 1.4); seg(168, 84, 168, 238, WOOD, 1, 5); g.fillStyle = '#2f2630'; g.fillRect(L - 300, 238, 170 - L + 300, 600); seg(L, 238, 168, 238, SAND, 1, 1.4); glow(70, 170, 130, 0.28, GOLD);
      bed(74, 246, 0.84); lord(76, 196, now, 1.2); [[136, 178], [156, 186], [140, 200], [158, 210], [144, 222], [158, 236], [20, 254], [48, 260], [76, 254], [104, 260], [132, 253]].forEach(([x, y], m) => { son(BRO[m], x, y, now, { k: 0.95 }); const t = o1 ? ramp(s, 0.2 + m * 0.24, 1 + m * 0.24) : 0; if (t > 0.01) ring(x, y, 9.5, GOLD, 0.95 * t, 1.4); });
      if (o1) { const t = ramp(s, 2.6, 7.6), [x, y] = Q(lerp(0.2, 0.86, t)), z = lerp(0.74, 0.46, t); fade(ramp(s, 2, 3), () => { glow(x, y - 12 * z, 70 * z, 0.5, GOLD); coffer(x, y - 6 * z, z, { poles: 1 }); for (let n = 0; n < 6; n++) dot(x + (n < 3 ? -1 : 1) * (74 + (n % 3) * 9) * z, y - 10 * z + (n % 3) * 5 * z, 5 * z, LAMP); }); }
      g.restore();
    },
    coffin({ s, now }) {
      // 安静的屋子：盖子慢慢合上；兄弟们的后人站着，灯低下去
      const k = ramp(s, 0.8, 4.6), d = ramp(s, 4.4, 7.6); manor(now, { warm: 0.55 - 0.3 * d }); glow(200, 180, 150, 0.32, GOLD); for (const e of [-1, 1]) { stand(200 + e * 146, 216, 1.15, now, 1 - 0.55 * d); stand(200 + e * 270, 216, 1.15, now, 1 - 0.55 * d); box(200 + e * 74 - 12, 212, 24, 16, '#4a4454', SAND, 1, 1.2); } coffer(200, 218, 1.5, { lid: 1 - k }); for (let n = 0; n < 22; n++) dot(62 + n * 13.2, 250 + (n % 3) * 6, 3.2 + RND[n], LAMP, 0.9 - 0.3 * d);
    },
    light({ s, now }) {
      // 棺材留在埃及的河岸上，夜里，水在流；月亮慢慢移过去
      const k = 0.25 * ramp(s, 0.6, 3), H = 160, u = ramp(s, 0.4, 7.8), mx = lerp(120, 292, u), my = 66 - 16 * Math.sin(Math.PI * u); sky(1); glow(mx, my, 60, 0.4, '240,232,204'); ell(mx, my, 11, 11); fill('#efe6c8');
      K.water(0, 7, 0.02, H + 2); for (let n = 0; n < 6; n++) { const w = (5 + n * 3) * (0.8 + 0.2 * Math.sin(now * 1.1 + n * 1.9)); seg(mx - w, H + 7 + n * 7, mx + w, H + 7 + n * 7, '240,232,204', 0.5 - n * 0.06, 1.2); }
      shape([[L - 300, 216], [-60, 206, 80, 212], [200, 218, 330, 211], [480, 204, R + 300, 214], [R + 300, 700], [L - 300, 700]]); g.closePath(); fill('#241e2c'); ink(SAND, 0.5 + 0.4 * k, 1.4); for (const [x, y, h] of [[48, 220, 84], [26, 224, 62], [362, 218, 74], [-110, 220, 80], [520, 218, 84]]) palm(x, y, h, 0.55 + 0.4 * k); T.reeds(-420, -10, 222, 34, 26, now); T.reeds(410, 820, 222, 34, 26, now);
      ell(200, 248, 92, 7); fill('rgba(4,6,14,0.5)'); coffer(200, 246, 1.06); glow(200, 226, 90, 0.3, GOLD);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
