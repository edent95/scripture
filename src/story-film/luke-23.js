// 《路加福音》第 23 章故事版的画面：总督、希律、喊声、路上、髑髅地、中午的黑暗、岩石里的墓。
// 光的说法照第 1、15、22 章：耶稣 金，彼拉多与希律 紫加冠，祭司长、文士、官长 淡紫，兵丁 红，众人与妇女 蓝白。这一章另加：古利奈人西门 青，巴拉巴 灰褐，亚利马太人约瑟 草绿。
// 钉十字架只画三个木架、天黑、裂开的幔子和一点光：不画身体，不画血，不画钉子。断了气 = 那点光只剩一圈。
// 经文没写的不画：两个犯人里悔改的是左边还是右边没有写（画面里放在右边）；墓口的石头第 24 章才说到，这里不画。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { props } from './genesis-kit.js';
import { FOE, HOLY, KING, STONE, WOOD } from './luke-1.js';
import { PHAR, RND, passion } from './luke-22.js';

const SIMON = '120,206,190', BAR = '190,158,122', JOSEPHA = '178,216,112', LINEN = '244,238,222';

export const BEATS = [
  { at: '把耶稣带到彼拉多那里', set: 'gate', dur: 6.5, p: {} },
  { at: '他们开始控告他', set: 'trial', dur: 5.5, p: { acc: 1 } },
  { at: '你是犹太人的王吗', set: 'trial', dur: 5.5, p: { ask: 1, z: 1.4, cx: 176, cy: 168 } },
  { at: '我在这个人身上查不出什么罪来', set: 'trial', dur: 5.5, p: { clear: 1 } },
  { at: '从加利利起，一直到了这里', set: 'land', dur: 7, p: {} },
  { at: '送到希律那里去', set: 'across', dur: 6.5, p: { t: 1 } },
  { at: '盼着看他行一件神迹', set: 'herod', dur: 6, p: { in: 1 } },
  { at: '什么也不回答他', set: 'herod', dur: 6, p: { in: 1, ask: 1, z: 1.4, cx: 212, cy: 176 } },
  { at: '披上一件华丽的衣服', set: 'herod', dur: 6.5, p: { in: 1, robe: 1 } },
  { at: '两个人成了朋友', set: 'friends', dur: 6.5, p: {} },
  { at: '当着你们的面审问过了', set: 'square', dur: 6, p: { say: 1 } },
  { at: '给我们释放巴拉巴', set: 'square', dur: 5.5, p: { red: 0.45 } },
  { at: '城里发生的一场暴动', set: 'riot', dur: 7, p: {} },
  { at: '把他钉十字架！」', set: 'square', dur: 6, p: { red: 0.62, wood: 1, z: 1.5, cx: 292, cy: 156 } },
  { at: '彼拉多第三次对他们说', set: 'square', dur: 6, p: { red: 0.42, wood: 1, say: 1, third: 1, z: 1.35, cx: 160, cy: 150 } },
  { at: '他们的喊声占了上风', set: 'square', dur: 6, p: { red: 1, wood: 1 } },
  { at: '他交了出去', set: 'handed', dur: 7, p: {} },
  { at: '叫西门，是古利奈人', set: 'road', dur: 7, p: { load: 1 } },
  { at: '捶胸哀哭', set: 'road', dur: 6, p: { load: 1, weep: 1, z: 1.7, cx: 96, cy: 200 } },
  { at: '不要为我哭', set: 'road', dur: 6, p: { load: 1, weep: 0.6, turn: 1, z: 1.55, cx: 200, cy: 192 } },
  { at: '倒在我们身上吧', set: 'hills', dur: 7, p: {} },
  { at: '那枯干的树又会怎样呢', set: 'wood', dur: 7, p: {} },
  { at: '另外还有两个犯人', set: 'climb', dur: 6.5, p: {} },
  { at: '他们到了那个叫', set: 'skull', dur: 7.5, p: { up: 1 }, raise: 1 },
  { at: '赦免他们', set: 'skull', dur: 6.5, p: { up: 1, forgive: 1 } },
  { at: '他们抽签分了他的衣服', set: 'lots', dur: 7, p: {} },
  { at: '官长们嗤笑他', set: 'skull', dur: 5.5, p: { up: 1, sneer: 1 } },
  { at: '上前拿酸酒给他', set: 'skull', dur: 6, p: { up: 1, wine: 1, z: 1.45, cx: 214, cy: 152 } },
  { at: '在他上方还有一块牌子', set: 'skull', dur: 5.5, p: { up: 1, sign: 1, z: 2.5, cx: 200, cy: 92 } },
  { at: '有一个辱骂他', set: 'skull', dur: 5.5, p: { up: 1, bad: 1, z: 1.5, cx: 160, cy: 142 } },
  { at: '另一个却责备那人', set: 'skull', dur: 6, p: { up: 1, good: 1, z: 1.3, cx: 208, cy: 142 } },
  { at: '求你记得我', set: 'skull', dur: 6, p: { up: 1, good: 0.3, rem: 1, z: 1.75, cx: 252, cy: 132 } },
  { at: '今天你要和我一起在乐园里了', set: 'garden', dur: 7, p: {} },
  { at: '全地都黑暗了', set: 'skull', dur: 7, p: { up: 1, black: 1 } },
  { at: '圣殿里的幔子从中间', set: 'veil', dur: 7, p: {} },
  { at: '我把我的灵交在你手里', set: 'skull', dur: 7, p: { up: 1, black: 1, spirit: 1 }, dark: 1 },
  { at: '他就断了气', set: 'skull', dur: 6, p: { up: 1, black: 1, spirit: 1, gone: 1, z: 1.5, cx: 200, cy: 134 } },
  { at: '百夫长看见所发生的事', set: 'skull', dur: 6, p: { up: 1, black: 0.75, gone: 1, cent: 1, z: 1.5, cx: 214, cy: 160 } },
  { at: '都捶着胸回去了', set: 'skull', dur: 6.5, p: { up: 1, black: 0.6, gone: 1, leave: 1 } },
  { at: '都远远地站着', set: 'distance', dur: 6, p: {} },
  { at: '有一个人叫约瑟', set: 'council', dur: 6, p: {} },
  { at: '请求领取耶稣的身体', set: 'body', dur: 6, p: {} },
  { at: '用细麻布裹好', set: 'linen', dur: 7.5, p: {} },
  { at: '安息日快要开始了', set: 'dusk', dur: 7, p: {} },
  { at: '看见了那座墓', set: 'tomb', dur: 6.5, p: {} },
  { at: '预备了香料和香膏', set: 'spice', dur: 8, p: {} },
];
const CAM = { z: 1, cx: 200, cy: 145 }; // 镜头：几倍、对着哪里
const START = { gate: {}, trial: { acc: 0, ask: 0, clear: 0, ...CAM }, land: {}, across: { t: 0 }, herod: { in: 0, ask: 0, robe: 0, ...CAM }, friends: {}, square: { say: 0, red: 0, wood: 0, third: 0, ...CAM }, riot: {}, handed: {}, road: { load: 0, weep: 0, turn: 0, ...CAM }, hills: {}, wood: {}, climb: {}, skull: { up: 1, forgive: 0, sneer: 0, wine: 0, sign: 0, bad: 0, good: 0, rem: 0, black: 0, spirit: 0, gone: 0, cent: 0, leave: 0, ...CAM }, lots: {}, garden: {}, veil: {}, distance: {}, council: {}, body: {}, linen: {}, dusk: {}, tomb: {}, spice: {} };

const sets = (K) => {
  const { at, ell, fill, g, hills, ink, light, path, ring, seg, sky } = K;
  const { box, crown, cup, curve, day, fade, far, foe, folk, gold, ground, haze, house, jerusalem, lamp, olive, priest, prints, quad, rings, road, room, row, say, shape, spear, tiers, tufts } = passion(K);
  const { sun } = props(K);
  const cam = (p, f) => { g.save(); g.translate(200 - p.cx * p.z, 145 - p.cy * p.z); g.scale(p.z, p.z); f(); g.restore(); };
  const ruler = (x, y, r = 6.4) => { light(x, y, r, KING, 1); crown(x, y - r * 1.6, r / 7); };
  const wall = (x, y, w, h, c = '#2b3554', q = 14) => { box(x, y, w, h, c, STONE, 0.95, 1.4); g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); for (let v = y + q, m = 0; v < y + h; v += q, m++) { seg(x, v, x + w, v, STONE, 0.18, 0.6); for (let e = x + (m % 2) * q; e < x + w; e += q * 2) seg(e, v, e, v + q, STONE, 0.13, 0.6); } g.restore(); };
  /** 厚木板门，铰链在 (x, y) 左上角；w 看得见多宽，h 高，dy 外沿往下斜多少 */
  const door = (x, y, w, h, dy) => { if (Math.abs(w) < 1) return; quad([[x, y], [x + w, y + dy], [x + w, y + h + dy * 1.4], [x, y + h]], '#5a4430', WOOD, 1, 1.6); for (const q of [0.33, 0.66]) seg(x + w * q, y + dy * q, x + w * q, y + h + dy * 1.4 * q, WOOD, 0.8, 1); for (const q of [0.2, 0.76]) quad([[x, y + h * q], [x + w, y + h * q + dy], [x + w, y + h * q + dy + 8], [x, y + h * q + 8]], '#3a2c22', WOOD, 1, 1); };
  /** 总督府一类的大房子：平顶、方柱门廊 */
  const palace = (x, y, k, c = '#2e3a5c', tint = GOLD) => at(x, y, 0, () => { g.scale(k, k); wall(-100, -104, 200, 104, c); box(-108, -112, 216, 9, '#4a5170', STONE, 1, 1.4); for (const e of [-86, 48]) wall(e, -138, 38, 27, c, 9); for (const e of [-88, 46]) box(e, -143, 42, 6, '#4a5170', STONE, 1, 1.1); box(-46, -84, 92, 84, '#0a0f1f', STONE, 1, 1.5); { const q = g.createLinearGradient(0, -84, 0, 0); q.addColorStop(0, 'rgba(150,100,66,0.5)'); q.addColorStop(1, 'rgba(246,196,116,0.85)'); box(-44, -82, 88, 82, q); } for (const e of [-46, -19, 11, 38]) { box(e, -82, 8, 82, '#46506e', STONE, 1, 1); box(e - 2.5, -86, 13, 6, '#59607c', STONE, 1, 1); } box(-52, -94, 104, 9, '#4a5170', tint, 1, 1.2); for (const e of [-80, 64]) box(e, -70, 14, 18, 'rgba(246,196,116,0.7)', GOLD, 0.9, 1); for (let n = 0; n < 3; n++) box(-54 - n * 7, n * 5, 108 + n * 14, 5.4, '#39425f', STONE, 0.9, 0.9); });
  /** 木架：一根直柱，一根横木。脚在 (x, y)，高 h；sign 上方的牌子 */
  const cross = (x, y, h, a = 1, rot = 0, sign = 0) => fade(a, () => at(x, y, rot, () => { const w = h * 0.075, m = -h * 0.76, b = h * 0.34; box(-w / 2, -h, w, h, '#4c382a', WOOD, 1, 1.3); box(-b, m - w / 2, b * 2, w, '#5a4230', WOOD, 1, 1.3); for (const d of [-0.2, 0.18]) seg(w * d, -h + 3, w * d * 0.8, -4, WOOD, 0.45, 0.7); for (const d of [-0.18, 0.2]) seg(-b + 3, m + w * d, b - 3, m + w * d, WOOD, 0.45, 0.7); for (const e of [-1.05, -0.8, 0.8, 1.05]) seg(-w * 0.6, m + e * w, w * 0.6, m + e * w, '214,190,150', 1, 1.2); if (sign > 0.01) fade(sign, () => { box(-15, -h - 5, 30, 15, '#c0ab7c', '255,240,204', 1, 1.1); for (const [r, n] of [[0, 6], [1, 5], [2, 6]]) for (let q = 0; q < n; q++) seg(-12 + q * 4.2, -h - 1.6 + r * 4, -9.6 + q * 4.2 + RND[q + r * 7][0], -h - 1.6 + r * 4, '70,48,30', 1, 1); }); }));
  /** 山头三个木架：[x, 脚, 高] */
  const X3 = [[92, 194, 96], [200, 180, 118], [308, 194, 96]], P3 = X3.map(([x, y, h]) => [x, y + 3 - h * 0.76]);
  const hillH = (x) => 246 - 68 * Math.exp(-(((x - 200) / 165) ** 2));
  const hill = (c = '#1f2846', line = STONE) => { const pts = []; for (let x = L; x <= R; x += 6) pts.push([x, hillH(x) + Math.sin(x * 0.09) * 1.6]); path(pts); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill(c); path(pts); ink(line, 0.85, 1.5); for (let n = 0; n < 50; n++) { const [a, b, d] = RND[n + 70], x = -60 + a * 520, y = hillH(x) + 8 + b * 60; path([[x, y], [x + 6 + d * 6, y - 4], [x + 15 + d * 8, y + 2]]); ink(line, 0.35, 0.8); } };
  const hush = (now, x, y, a, r = 8) => ring(x, y, r + Math.sin(now * 0.8) * 0.4, GOLD, 0.8 * a, 1.4);
  /** 罗马官员坐的折凳：交叉的弯腿，没有靠背，上面一块垫子 */
  const stool = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-1, 1]) { g.beginPath(); g.moveTo(e * 14, 0); g.bezierCurveTo(e * 12, -9, -e * 11, -8, -e * 13, -19); ink('120,92,62', 1, 4.2); g.beginPath(); g.moveTo(e * 14, 0); g.bezierCurveTo(e * 12, -9, -e * 11, -8, -e * 13, -19); ink(GOLD, 0.9, 1.1); } box(-17, -23, 34, 5, '#8a6c38', GOLD, 1, 1.1); g.beginPath(); g.roundRect(-16, -28, 32, 6, 3); fill('#6a3a6a'); ink('226,180,226', 1, 1); });
  const steps = (x, y, w) => { for (let n = 0; n < 3; n++) box(x - n * 12, y + n * 8, w + n * 24, 8.4, '#3c4664', STONE, 1, 1.2); };

  return {
    gate({ s, now }) {
      day(0.75); far(140); ground(146, '#1e2744'); row(172, now, 0.1, 0.8, -190); palace(274, 190, 0.98); g.fillStyle = 'rgba(38,42,70,0.7)'; g.fillRect(L, 206, R - L, 400); for (let n = 0; n < 40; n++) { const [a, b, c] = RND[n + 30]; ell(L + a * 1240, 216 + b * 60, 10 + c * 10, 3); ink(STONE, 0.2, 0.8); }
      const t = ramp(s, 0, 6), X = lerp(30, 224, t), Y = 226; for (let n = 0; n < 22; n++) { const [a, b] = RND[n + 5]; priest(X - 22 - (n % 11) * 12 - a * 8, Y - 14 + (n % 3) * 12 + b * 7, 1, 4); } for (const [a, b] of [[-14, -13], [16, -12], [18, 12], [-12, 14]]) { foe(X + a, Y + b, 1, 4); spear(X + a + 5, Y + b + 10, 42, 0); } gold(X, Y, 6.8, 1, now, 2); ruler(274, 178, 6);
    },
    trial({ s, now, p }) {
      cam(p, () => {
        g.fillStyle = '#1b2341'; g.fillRect(L * 2, -500, 2500, 1300); wall(L, -160, 1240, 344, '#202a4a', 20); for (const x of [-190, -80, 30, 370, 480, 590]) { box(x - 11, -200, 22, 384, '#39425f', STONE, 1, 1.4); box(x - 16, 174, 32, 10, '#4a5170', STONE, 1, 1.2); } g.fillStyle = '#2a2a48'; g.fillRect(L * 2, 184, 2500, 500); seg(L, 184, R, 184, STONE, 0.9, 1.3); for (let n = -10; n < 22; n++) seg(200 + n * 34, 184, 200 + n * 70, 300, STONE, 0.16, 0.8);
        steps(66, 160, 76); stool(104, 160, 1.5); ruler(104, 107, 6.6); // 审判的座位
        const gx = 210, gy = 214, c = p.clear; for (const e of [-24, 24]) { foe(gx + e, gy + 4, 1, 4.4); spear(gx + e * 1.3, gy + 18, 52, 0); }
        for (let n = 0; n < 15; n++) { const [a, b] = RND[n + 9], x = 268 + (n % 5) * 25 + a * 8 + c * 34, y = 196 + Math.floor(n / 5) * 18 + b * 6; priest(x - p.acc * 6 * Math.max(0, Math.sin(now * 3 + n)), y, 1, 4.6); if (p.acc > 0.02 && n % 2 === 0) say(x, y, Math.atan2(gy - y, gx - x), now * 1.3 + n, FOE, p.acc, 52, 10, 0.3); }
        gold(gx, gy, 7, 1, now, 3); if (p.ask > 0.02) { say(104, 107, Math.atan2(gy - 118, gx - 104), now, KING, p.ask, 70, 14, 0.4); fade(p.ask, () => { g.setLineDash([3, 3]); at(gx, gy - 16, 0, () => { path([[-13, 0], [-15, -14], [-7, -6], [0, -18], [7, -6], [15, -14], [13, 0]]); g.closePath(); ink(GOLD, 1, 1.5); }); g.setLineDash([]); }); }
        if (c > 0.02) { say(104, 107, 0.35, now, KING, c, 120, 14, 0.5); haze(gx, gy, 90 * c, 60 * c, c, HOLY); haze(gx, gy, 50 * c, 40 * c, c, HOLY); }
      });
    },
    land({ s, now }) {
      day(0.55); g.fillStyle = '#1b2646'; g.fillRect(L, 40, R - L, 600); hills(48, L, R, 0.9); g.fillStyle = '#1b2646'; g.fillRect(L, 47, R - L, 300); // 从高处往南看：上面是加利利的湖，下面是耶路撒冷
      haze(278, 74, 90, 40, 0.5, '120,170,230'); shape([[238, 74], [244, 56, 286, 54], [326, 58, 322, 76], [312, 92, 280, 92], [244, 92, 238, 74]]); g.closePath(); fill('#2f5a8e'); ink('176,214,252', 1, 1.5); for (let n = 0; n < 4; n++) seg(256 + n * 6, 64 + n * 7, 296 + n * 3, 64 + n * 7, '176,214,252', 0.6, 0.9); { const pts = []; for (let q = 0; q <= 1.001; q += 0.03) pts.push([300 + q * 60 + Math.sin(q * 22) * 6, 92 + q * 210]); path(pts); ink('120,170,230', 0.9, 2.4); }
      for (let n = 0; n < 46; n++) { const [a, b, c] = RND[n + 100], x = L + a * 1240, y = 62 + b * 180; if (x > 60 && x < 350) continue; g.beginPath(); g.moveTo(x - 16, y); g.quadraticCurveTo(x, y - 12 - c * 6, x + 16, y); ink(PALE, 0.35, 0.8); }
      jerusalem(170, 262, 0.44, now, { lit: 0.8 }); const P = curve([240, 88], [-60, 128], [440, 160], [170, 250]), T = [0.06, 0.24, 0.5, 0.7]; { const pts = []; for (let q = 0; q <= 1.001; q += 0.03) pts.push(P(q)); path(pts); ink('90,82,96', 0.95, 7); }
      const t = ramp(s, 0.2, 6.6); T.forEach((q, n) => { const [x, y] = P(q), e = n % 2 ? 1 : -1, on = ramp(t, q, q + 0.08); house(x + e * 36, y + 5, 0.4, now, { lit: 0.4 + 0.6 * on, stair: 0 }); for (let m = 0; m < 6; m++) { const [a, b] = RND[n * 6 + m]; folk(x + e * (11 + a * 12), y + 8 + (b - 0.5) * 13, 0.35 + 0.65 * on, 2); } }); const [x, y] = P(t * 0.97); prints(P, t * 0.97, GOLD, 0.8, 0.03); gold(x, y, 5.8, 1, now, 2);
    },
    across({ s, now, p }) {
      day(0.6); far(150); ground(156, '#1e2744'); row(158, now, 0.3, 0.62, 0); palace(52, 196, 0.74); palace(350, 196, 0.74, '#3a305c', KING); ruler(52, 186, 5); ruler(350, 186, 5); const P = curve([80, 216], [150, 258], [240, 258], [318, 216]); road(P, 18, 18); const t = ramp(s, 0.2, 6) * p.t, [x, y] = P(Math.max(0.01, t * 0.92)); prints(P, t * 0.92, GOLD, 1); for (const [a, b] of [[-17, 5], [17, 5], [-15, -12], [15, -12]]) { foe(x + a, y - 4 + b, 1, 4); spear(x + a + 4, y + b + 5, 40, 0); } gold(x, y - 5, 6.6, 1, now, 2);
    },
    herod({ s, now, p }) {
      cam(p, () => {
        g.fillStyle = '#211d3e'; g.fillRect(L * 2, -500, 2500, 1300); wall(L, -160, 1240, 344, '#2a2650', 20); for (let n = -6; n < 10; n++) { const x = 16 + n * 74; box(x, 58, 62, 92, n % 2 ? '#46284c' : '#2e3466', GOLD, 0.45, 1); box(x + 6, 64, 50, 80, null, PALE, 0.22, 0.8); } seg(L, 40, R, 40, GOLD, 1, 2.6); g.fillStyle = '#322a50'; g.fillRect(L * 2, 184, 2500, 500); seg(L, 184, R, 184, GOLD, 0.9, 1.4); for (let n = 1; n < 7; n++) seg(L, 184 + n * (6 + n), R, 184 + n * (6 + n), KING, 0.18, 0.8);
        for (let n = 0; n < 3; n++) box(270 - n * 12, 160 + n * 8, 80 + n * 24, 8.4, '#4a3f6e', GOLD, 0.9, 1.2); stool(310, 160, 1.6); const lean = p.in * (1 - p.robe * 0.6), hx = lerp(310, 274, lean), hy = lerp(103, 128, lean); ruler(hx, hy, 7); if (p.in > 0.3 && p.ask < 0.5) for (let n = 0; n < 9; n++) { const a = Math.PI + (n - 4) * 0.2, q = 24 + 5 * Math.sin(now * 3 + n); seg(hx + Math.cos(a) * 16, hy + Math.sin(a) * 16, hx + Math.cos(a) * q, hy + Math.sin(a) * q, KING, p.in * (1 - p.ask), 1.3); }
        for (const x of [44, 236]) { seg(x, 184, x, 120, GOLD, 1, 2.6); seg(x - 9, 184, x + 9, 184, GOLD, 1, 3); lamp(x, 116, now, 1, 1); } const gx = lerp(-60, 156, p.in), gy = 214, rb = p.robe;
        for (let n = 0; n < 9; n++) { const [a, b] = RND[n + 9], x = 16 + (n % 5) * 20 + a * 8, y = 200 + Math.floor(n / 5) * 20 + b * 6; priest(x, y, p.in, 4.4); if ((p.ask > 0.02 || rb > 0.02) && n % 3 === 0) say(x, y, 0.1, now * 1.2 + n, FOE, Math.max(p.ask, rb) * 0.8, 40, 9, 0.35); }
        // 两个兵举着一件华丽的长衣，从后面搭过来
        if (rb > 0.01) { const w = lerp(20, 62, rb), top = lerp(100, 152, rb); for (const e of [-1, 1]) { seg(gx + e * w, 246, gx + e * w, top - 5, WOOD, rb, 2.4); foe(gx + e * (w + 10), 232, rb, 5); } fade(cl(rb * 2), () => at(gx, top, 0, () => { g.scale(w / 62, 1); shape([[-14, 0], [0, 13, 14, 0], [60, 3], [62, 40], [36, 38], [40, 92], [0, 99, -40, 92], [-36, 38], [-62, 40], [-60, 3], [-14, 0]]); g.closePath(); fill('#7a2f52'); ink('255,226,158', 1, 2); for (const e of [-1, 1]) { for (const q of [16, 27]) shape([[e * q, 36], [e * (q + 2), 66, e * (q + 1), 92]]), ink('255,190,206', 0.45, 1); seg(e * 55, 4, e * 56, 39, GOLD, 1, 1.6); seg(e * 51, 4, e * 52, 39, GOLD, 0.7, 1); } for (const q of [82, 88]) { shape([[-39, q], [0, q + 7, 39, q]]); ink(GOLD, 1, 1.4); } for (const q of [-6, 6]) seg(q, 9, q * 1.2, 88, GOLD, 0.85, 1.3); })); for (let n = 0; n < 10; n++) foe(gx + 90 + (n % 4) * 15, 226 + Math.floor(n / 4) * 11 - Math.max(0, Math.sin(now * 4 + n)) * 4, rb, 3.6); }
        gold(gx, gy, 7, 1, now, p.ask > 0.5 ? 1 : 3);
        // 问了又问：一道道弧到他跟前就没有了；他静静的
        if (p.ask > 0.02) { for (let n = 0; n < 7; n++) { const q = (now * 0.26 + n / 7) % 1, d = lerp(16, 92, q), a = Math.atan2(gy - hy, gx - hx); g.beginPath(); g.arc(hx, hy, d, a - 0.42, a + 0.42); ink(KING, 1.2 * p.ask * Math.sin(Math.PI * cl(q * 1.06)), 1.8); } haze(gx, gy, 44, 34, p.ask); }
      });
    },
    friends({ s, now }) {
      day(0.5); far(150); ground(156, '#1c2542'); palace(64, 204, 0.8); palace(336, 204, 0.8, '#3a305c', KING); const k = ramp(s, 1.4, 5), w = 1 - ramp(s, 0.4, 2.6);
      if (w > 0.01) for (let n = 0; n < 9; n++) { const y = 108 + n * 14; path([[192, y], [208, y + 5], [194, y + 10], [207, y + 14]]); ink(FOE, w, 2.2); } // 原先隔着的敌意
      const a = lerp(64, 180, k), b = lerp(336, 220, k), y = lerp(192, 226, k); for (const x0 of [64, 336]) for (let n = 0; n < 9; n++) { const q = n / 9; if (q < k * 0.95) { ell(lerp(x0, x0 < 200 ? 180 : 220, q), 206 + 28 * q + (n % 2) * 4, 2.6, 1.5); fill(`rgba(${KING},0.7)`); } } haze(200, y, 90 * k, 40 * k, k, KING); ruler(a, y, 7.4); ruler(b, y, 7.4); if (k > 0.7) { const q = (k - 0.7) / 0.3; for (let n = 0; n < 3; n++) { ell(200, y, 42 + n * 9, 19 + n * 6); ink(KING, q * (0.85 - n * 0.22), 1.5); } }
    },
    square({ s, now, p }) {
      cam(p, () => {
        day(0.8); far(142); const w = p.wood; if (w > 0.01) fade(w, () => { shape([[238, 146], [300, 106, 352, 106], [404, 110, 470, 146]]); g.closePath(); fill('#19203c'); ink(PALE, 0.6, 1); haze(352, 78, 60, 60, 0.6, FOE); const h = 62, m = 112 - h * 0.76; g.setLineDash([4, 3]); path([[349, 112], [349, m + 3], [332, m + 3], [332, m - 3], [349, m - 3], [349, 112 - h], [355, 112 - h], [355, m - 3], [372, m - 3], [372, m + 3], [355, m + 3], [355, 112]]); g.closePath(); ink('255,190,170', 1, 1.6); g.setLineDash([]); }); // 他们喊着要的那件东西，还没有立起来
        ground(146, '#1e2744'); palace(74, 160, 0.86); // 台子上：总督坐着，耶稣站在旁边
        wall(-60, 160, 236, 36, '#39425f', 12); box(-66, 154, 248, 8, '#4a5170', STONE, 1, 1.3); for (let n = 0; n < 3; n++) box(182, 164 + n * 11, 12 + n * 10, 11, '#39425f', STONE, 0.9, 1); stool(74, 156, 1.3); const kx = lerp(74, 110, p.third), ky = lerp(109, 134, p.third); ruler(kx, ky, 7); gold(150, 142, 6.8, 1, now, 2); for (const e of [-15, 17]) { foe(150 + e, 147, 1, 3.8); spear(150 + e * 1.2, 154, 36, 0); }
        const rd = p.red; for (let n = 0; n < 150; n++) { const [a, b, c] = RND[n + 20], x = L + ((a * 1240 + n * 97) % 1240), y = 212 + b * 54 + c * 6, hop = rd * 4 * Math.max(0, Math.sin(now * 5 + n)); if (n % 6 === 0) priest(x, y - hop, 1, 3.8); else light(x, y - hop, 2.7 + c * 0.7, rd > 0.2 && c < rd * 0.8 ? '244,176,160' : LAMP, 1); if (rd > 0.1 && n % 7 === 0) say(x, y - hop, -Math.PI / 2, now * 1.4 + n, FOE, cl(rd * 1.4), 30 + rd * 40, 8, 0.5); }
        // 喊声：从人群里一层层往上涌；占了上风时盖过台子
        if (rd > 0.02) for (let m = 0; m < 7; m++) { const q = (now * 0.24 + m / 7) % 1, h = q * lerp(20, 150, rd), pts = []; for (let x = L; x <= R; x += 7) pts.push([x, 214 - h - Math.abs(Math.sin(x * 0.045 + m * 1.9)) * (7 + 17 * rd) * (0.5 + q)]); path(pts); ink(FOE, (0.45 + 0.6 * rd) * Math.sin(Math.PI * cl(q + 0.06)), 1.1 + rd * 1.3); } if (rd > 0.8) haze(130, 160, 200, 70, (rd - 0.8) * 3.4, FOE);
        if (p.say > 0.01) { const m = p.third > 0.5 ? 6 : 4; for (let n = 0; n < m; n++) { const q = (now * 0.2 + n / m) % 1; g.beginPath(); g.arc(kx, ky, 14 + q * 84, 0.15, 1.35); ink('224,200,255', p.say * Math.sin(Math.PI * cl(q + 0.08)), 2); } }
      });
    },
    riot({ s, now }) {
      sky(1); far(150); g.fillStyle = '#1a1c36'; g.fillRect(L, 156, R - L, 500); const c = ramp(s, 3, 5.4); // 先是城里乱起来，然后关进牢里
      row(178, now, 0.5, 0.95, -110); for (const [x, y, k] of [[34, 122, 1], [150, 130, 0.8]]) { haze(x, y, 60 * k, 60 * k, 1 - c * 0.5, '236,120,60'); for (let n = 0; n < 7; n++) { const e = x + (n - 3) * 5 * k, h = (18 + (n % 3) * 9) * k * (1 + 0.2 * Math.sin(now * 8 + n * 2)); shape([[e - 5, y + 8], [e - 6, y - h * 0.4, e + Math.sin(now * 5 + n) * 2, y - h], [e + 6, y - h * 0.4, e + 5, y + 8]]); g.closePath(); fill(n % 2 ? 'rgba(255,206,122,0.95)' : 'rgba(236,120,60,0.95)'); } for (let n = 0; n < 5; n++) { const q = (now * 0.18 + n / 5) % 1; haze(x + q * 40, y - 24 - q * 80, 12 + q * 22, 10 + q * 16, 0.7 * (1 - q), '110,104,120'); } }
      for (let n = 0; n < 16; n++) { const [a, b] = RND[n + 50], x = 14 + a * 210 + Math.sin(now * 2 + n * 3) * 9, y = 200 + b * 40; if (n % 3 === 0) { light(x, y, 4, BAR, 1); seg(x + 5, y + 6, x + 11, y - 14, WOOD, 1, 3); } else folk(x, y, 1, 3.4); } for (let n = 0; n < 11; n++) { const [a, b, d] = RND[n + 9]; ell(20 + a * 200, 244 + b * 16, 3.5 + d * 3.5, 2.4 + d * 2); fill('#59607c'); ink(STONE, 0.9, 0.9); } // 满地扔的石头
      wall(252, -160, 700, 382, '#2b3554', 18); box(290, 128, 74, 94, '#05070f', STONE, 1, 2.4); box(281, 116, 92, 12, '#4a5170', STONE, 1, 1.4); const t = ramp(s, 0.6, 3); for (let n = 0; n < 12; n++) { const q = n / 12; if (q < t) { ell(lerp(150, 320, q), 236 - q * 14 + (n % 2) * 4, 2.6, 1.5); fill(`rgba(${BAR},0.7)`); } } const x = lerp(140, 314, t); haze(x, 200, 40, 40, 0.7, BAR); light(x, lerp(228, 194, t), 6.6, BAR, 1); door(364, 128, lerp(34, -73, c), 94, lerp(9, 0, c)); if (c > 0.95) box(286, 170, 84, 9, '#7a5c3c', WOOD, 1, 1.4); // 厚木门关上，横一根门闩
    },
    handed({ s, now }) {
      day(0.75); far(142); ground(148, '#1e2744'); wall(-300, 62, 380, 128, '#2b3554', 16); box(18, 104, 44, 86, '#05070f', STONE, 1, 2); box(10, 94, 60, 11, '#4a5170', STONE, 1, 1.3); door(62, 104, 26, 86, 7); // 牢门开了
      palace(236, 176, 0.62); ruler(236, 168, 5.4); const t = ramp(s, 0.3, 4.4), u = ramp(s, 1.2, 6.6), bx = lerp(42, 100, t), by = lerp(176, 230, t); for (let n = 0; n < 16; n++) { const a = (n / 16) * TAU; folk(100 + Math.cos(a) * (34 + (n % 3) * 10), 232 + Math.sin(a) * 18 - t * 4 * Math.max(0, Math.sin(now * 4 + n)), 1, 3.2); } light(bx, by, 6.4, BAR, 1); rings(bx, by, t, BAR, 2, 12, now);
      shape([[300, 152], [345, 118, 376, 116], [430, 120, 500, 152]]); g.closePath(); fill('#19203c'); ink(PALE, 0.6, 1); cross(366, 119, 34); const P = curve([236, 190], [250, 236], [330, 236], [366, 156]); road(P, 20, 6); const [x, y] = P(u * 0.62); prints(P, u * 0.62, GOLD, 0.9); for (const [a, b] of [[-16, 4], [16, 4], [-14, -13], [14, -13]]) { foe(x + a, y + b, 1, 4.2); spear(x + a + 4, y + b + 9, 40, 0); } gold(x, y, 6.6, 1, now, 2);
    },
    road({ s, now, p }) {
      cam(p, () => {
        day(0.7); far(150); ground(156, '#1e2744'); jerusalem(16, 178, 0.66, now, { lit: 0.6 }); tufts(170, 100, now); olive(360, 178, 1, now); olive(398, 186, 1.2, now); quad([[L, 189], [R, 178], [R, 220], [L, 232]], 'rgba(78,72,88,0.8)'); seg(L, 189, R, 178, GOLD, 0.4, 1); seg(L, 232, R, 220, GOLD, 0.5, 1.1);
        const ld = p.load, gx = lerp(212, 262, ld), gy = 200; for (let q = 0; q < 12; q++) { ell(gx - 18 - q * 13, 212 + (q % 2) * 5, 2.6, 1.5); fill(`rgba(${GOLD},${0.75 - q * 0.05})`); }
        for (const e of [22, 40]) { foe(gx + e, gy - 6 + (e % 4) * 3, 1, 4.4); spear(gx + e + 5, gy + 10, 48, 0.06); } gold(gx, gy, 7, 1, now, 3); if (p.turn > 0.01) { haze(gx - 100, gy + 4, 130 * p.turn, 44 * p.turn, p.turn); say(gx, gy, Math.PI, now, GOLD, p.turn, 90, 15, 0.45); }
        // 西门从乡下来，十字架放到他身上，跟在后面
        const k = ramp(ld, 0.1, 0.6), sx = lerp(330, 180, k), sy = lerp(168, 203, k), m = ramp(ld, 0.4, 1); cross(lerp(222, 146, m), lerp(216, 226, m), 78, 1, lerp(-1.1, 0.95, m)); light(sx, sy, 6.4, SIMON, 1); if (ld > 0.7) ring(sx, sy, 11, SIMON, (ld - 0.7) * 3, 1.3);
        for (let n = 0; n < 40; n++) { const [a, b, c] = RND[n + 80], x = 122 - (n % 14) * 15 - a * 9, y = 192 + Math.floor(n / 14) * 13 + b * 6, f = n % 3 === 0 ? p.weep : 0; folk(x, y + f * Math.abs(Math.sin(now * 4 + n)) * 2.6, 1, f > 0 ? 4 : 3); if (f > 0.05) { for (let q0 = 0; q0 < 2; q0++) { const q = (now * 0.5 + q0 / 2 + c) % 1; ell(x + (q0 ? 3 : -3), y + 5 + q * 13, 1.2, 2); fill(`rgba(170,210,250,${f * (1 - q)})`); } g.beginPath(); g.arc(x, y, 7 + 2 * Math.abs(Math.sin(now * 4 + n)), Math.PI * 1.15, Math.PI * 1.85); ink('190,214,250', f * 0.9, 1.4); } }
      });
    },
    hills({ s, now }) {
      sky(0.6); K.dawn(0.25); ground(226, '#161c34'); const k = ramp(s, 1, 6); haze(200, 230, 180, 40, 0.5, FOE); // 两边的大山往中间倒
      for (const e of [-1, 1]) at(200 + e * lerp(222, 176, k), 246, -e * 0.5 * k, () => { const M = [[e * 330, 90], [e * 300, -150], [e * 210, -210], [e * 120, -186], [e * 60, -200], [e * -4, -160], [e * -44, -90], [e * -70, 90]]; path(M); g.closePath(); fill('#27304e'); ink(STONE, 1, 1.8); for (let n = 0; n < 7; n++) { const q = 0.12 + n * 0.12; path(M.map(([x, y]) => [lerp(x, e * 110, q), lerp(y, 10, q)]).slice(1, 7)); ink(STONE, 0.28, 0.9); } });
      for (let n = 0; n < 18; n++) { const [a, b, c] = RND[n + 60], q = (now * 0.3 + a) % 1, x = 200 + (n % 2 ? 1 : -1) * lerp(130, 24 + b * 50, q), y = lerp(50, 226, q * q), r = 4 + c * 7; if (k > 0.2) at(x, y, q * 6 + n, () => { path([[-r, r * 0.5], [-r * 0.7, -r * 0.7], [r * 0.3, -r], [r, -r * 0.1], [r * 0.5, r * 0.8]]); g.closePath(); fill('#4a5472'); ink(STONE, cl(k * 1.5), 1.1); }); }
      for (let n = 0; n < 17; n++) { const [a, b] = RND[n + 5], x = 200 + (a - 0.5) * lerp(200, 92, k), y = 238 + b * 14; folk(x, y, 1, 3.6); if (n % 3 === 0) say(x, y, -Math.PI / 2, now + n, LAMP, 1, 50, 8, 0.4); }
    },
    wood({ s, now }) {
      sky(0.8); far(190, 0.7); ground(196, '#1a2140'); const T = (x, dry) => at(x, 224, 0, () => { shape([[-13, 0], [-6, -30, -10, -62], [-2, -58], [2, -70], [10, -60], [7, -30, 14, 0]]); g.closePath(); fill(dry ? '#5c5248' : '#4a4038'); ink(STONE, 1, 1.3); for (const [a, b, c, d] of [[-6, -56, -40, -104], [4, -62, 6, -126], [7, -56, 44, -98], [-22, -80, -52, -84], [5, -94, 28, -122], [26, -78, 52, -72], [-28, -88, -26, -118]]) { seg(a, b, c, d, dry ? '190,176,156' : '112,96,80', 1, 3.4 - Math.abs(c) * 0.03); if (dry) { seg((a + c) / 2, (b + d) / 2, (a + c) / 2 + 12, (b + d) / 2 - 14, '190,176,156', 1, 1.4); seg(c, d, c - 7, d - 10, '190,176,156', 1, 1.2); } } if (!dry) for (const [a, b, r] of [[-38, -96, 23], [40, -96, 24], [0, -118, 28], [-18, -82, 19], [22, -78, 19], [-2, -92, 24]]) { ell(a + Math.sin(now * 0.8 + a), b, r, r * 0.76); fill('#2c5a48'); ink('150,220,170', 1, 1.2); for (let n = 0; n < 8; n++) seg(a - r * 0.6 + n * r * 0.16, b - 5 + (n % 3) * 6, a - r * 0.6 + n * r * 0.16 + 5, b - 8 + (n % 3) * 6, '170,232,186', 0.75, 1); } });
      const fire = (x, y, w, h, n) => { haze(x, y - h * 0.4, w * 2.2, h * 1.3, 0.9, '244,140,70'); for (let m = 0; m < n; m++) { const e = x + ((m + 0.5) / n - 0.5) * w * 2, q = h * (0.55 + 0.45 * RND[m + 11][0]) * (1 + 0.14 * Math.sin(now * 7 + m * 2)); shape([[e - w / n - 3, y], [e - w / n - 5, y - q * 0.5, e + Math.sin(now * 5 + m) * 3, y - q], [e + w / n + 5, y - q * 0.5, e + w / n + 3, y]]); g.closePath(); fill(m % 2 ? 'rgba(255,212,126,0.9)' : 'rgba(236,122,60,0.85)'); } };
      const k = ramp(s, 1.6, 5); T(100, 0); fire(100, 226, 15, 24, 5); if (k > 0.02) fire(300, 228, lerp(12, 54, k), lerp(16, 150, k), 11); T(300, 1); if (k > 0.02) { fire(300, 228, lerp(12, 46, k), lerp(14, 70, k), 9); for (let n = 0; n < 16; n++) { const q = (now * 0.35 + n / 16) % 1; ell(300 + Math.sin(n * 4 + q * 5) * 46, 140 - q * 130, 1.6, 1.6); fill(`rgba(255,196,110,${k * (1 - q)})`); } }
    },
    climb({ s, now }) {
      day(0.7); sun(330, 42, 11, now, 0.9); far(180, 0.7); hill(); for (const x of [156, 200, 244]) { ell(x, hillH(x) + 5, 9, 3); fill('#060a16'); ink(STONE, 0.9, 1); } // 山顶上三个挖好的坑
      const t = ramp(s, 0, 6.4), G = (x) => hillH(Math.min(200, x)) - 6, lead = lerp(20, 226, t); // 两个犯人各背一根木头；耶稣在中间，西门背着他的那一个跟着
      const walk = (x, c, r, a = 1) => { for (let n = 1; n < 5; n++) { const q = x - 10 - n * 9; ell(q, G(q) + 13 + (n % 2) * 4, 2.3, 1.3); fill(`rgba(${c},0.55)`); } light(x, G(x), r, c, a); };
      for (const d of [0, 190]) { const x = lead - d; at(x - 4, G(x) - 10, -0.3, () => { box(-34, -4, 62, 7.5, '#5a4230', WOOD, 1, 1.3); seg(-30, 0, 24, 0, WOOD, 0.5, 0.7); }); walk(x, LAMP, 5.2, 0.95); foe(x + 24, G(x + 24), 1, 4.2); spear(x + 30, G(x + 24) + 12, 46, 0.05); }
      { const x = lead - 74; walk(x, GOLD, 7); rings(x, G(x), 1, GOLD, 2, 13, now); const q = lead - 124; cross(q - 26, G(q) + 24, 62, 1, 0.9); walk(q, SIMON, 5.6); }
    },
    skull({ s, now, p, B }) {
      cam(p, () => {
        const b = B.dark ? 1 : p.black, k0 = (a, z) => (B.raise ? ramp(s, a, z) : p.up); day(0.75 * (1 - b)); if (b < 0.99) sun(54, 40, 13, now, 1 - b); if (b > 0.02) { ring(54, 40, 13, '120,110,120', 0.7 * b, 1.2); g.fillStyle = `rgba(3,4,10,${0.72 * b})`; g.fillRect(L * 3, -900, 4000, 2000); }
        far(204, 0.6 * (1 - b * 0.6)); hill(b > 0.5 ? '#10152a' : '#1f2846'); const lit = 1 - b * 0.35, [gx, gy] = P3[1], live = 1 - p.gone;
        X3.forEach(([x, y, h], n) => { const k = k0(0.3 + (n === 1 ? 0 : 1.4 + n * 0.3), 3 + (n === 1 ? 0 : 1.4 + n * 0.3)); cross(x, y + 3, h, lit * cl(k * 3), lerp(1.35, 0, k), n === 1 ? cl(k * 5 - 4) : 0); if (n !== 1) light(...P3[n], 5, n === 2 && p.rem > 0.02 ? '255,226,190' : LAMP, cl(k * 4 - 3) * (b > 0.02 ? 0.65 : 0.9)); });
        if (live > 0.01) gold(gx, gy, 7 * lerp(1, 0.75, p.spirit), k0(2.4, 3.6) * live, now, 3); if (p.gone > 0.01) hush(now, gx, gy, p.gone);
        // 下面的人：兵（红）、官长（紫）、百姓（蓝白）
        const lv = p.leave, dimm = 1 - b * 0.4; for (let n = 0; n < 64; n++) { const [a, c, d] = RND[n + 100], x0 = -90 + ((a * 580 + n * 37) % 580), e = x0 < 200 ? -1 : 1, x = x0 + lv * e * (40 + d * 60), y = Math.max(hillH(x) + 20, 222) + c * 34; if (Math.abs(x0 - 200) < 74 && c < 0.45) continue; folk(x, y + lv * Math.abs(Math.sin(now * 4 + n)) * 2, dimm * (1 - p.cent * 0.4), 3); if (lv > 0.05) { if (n % 2) { g.beginPath(); g.arc(x, y, 6.5 + 2 * Math.abs(Math.sin(now * 4 + n)), Math.PI * 1.15, Math.PI * 1.85); ink('190,214,250', lv * 0.8, 1.2); } for (let m = 1; m < 5; m++) { ell(x - e * m * 9, y + 7 + (m % 2) * 3, 2, 1.1); fill(`rgba(${LAMP},${lv * (0.55 - m * 0.1)})`); } } }
        const S = [[150, 210], [168, 218], [236, 216], [256, 208]]; S.forEach(([x, y], n) => { if (n === 3 || (p.wine > 0.02 && n === 2)) return; foe(x, y, dimm, 4.2); spear(x + 5, y + 10, 44, 0, dimm); });
        { const c = p.cent, x = lerp(256, 238, c), y = lerp(208, 202, c); light(x, y, lerp(4.4, 6.4, c), FOE, 1); spear(x + 8, y + 10, 46, 0, dimm * (1 - c * 0.5)); if (c > 0.02) { haze(x, y, 50, 40, c); say(x, y, -Math.PI / 2 - 0.25, now, GOLD, c, 60, 11, 0.45); } }
        if (p.sneer > 0.01) for (let n = 0; n < 7; n++) { const x = lerp(-60, 74 + (n % 4) * 20, p.sneer), y = 220 + Math.floor(n / 4) * 16 + (n % 2) * 4; priest(x, y - 3 * Math.max(0, Math.sin(now * 4 + n)), 1, 5); if (n % 2 === 0) say(x, y, Math.atan2(gy - y, gx - x), now * 1.2 + n, PHAR, p.sneer, 84, 10, 0.24); }
        if (p.forgive > 0.01) { const f = p.forgive; haze(gx, gy + 50, 230 * f, 140 * f, 0.9 * f); for (let n = 0; n < 6; n++) { const q = (now * 0.13 + n / 6) % 1; g.beginPath(); g.ellipse(gx, gy + 14 + q * 50, 20 + q * 190, 12 + q * 72, 0, 0.12, Math.PI - 0.12); ink(GOLD, f * Math.sin(Math.PI * q), 1.6); } for (const [x, y] of S) haze(x, y, 24, 18, f); }
        if (p.wine > 0.01) { const w = p.wine, x = lerp(262, 226, w), y = lerp(216, 200, w); foe(x, y, 1, 5.6); cup(x, lerp(y - 6, 178, w), 0.8); say(x, y - 24, -2, now, FOE, w, 60, 16, 0.4); for (const [a, c] of [[272, 214], [290, 220]]) { foe(a, c, 1, 4.4); say(a, c, -2.4, now + a, FOE, w, 50, 9, 0.35); } }
        if (p.sign > 0.3) haze(200, 66, 34, 18, p.sign, HOLY);
        const A = P3[0], G = P3[2]; if (p.bad > 0.01) { haze(...A, 34, 28, p.bad, FOE); light(...A, 5.4, '240,150,130', p.bad); say(...A, Math.atan2(gy - A[1], gx - A[0]), now * 1.3, FOE, p.bad, 74, 11, 0.5); }
        if (p.good > 0.01) { say(...G, Math.PI, now, LAMP, p.good, 150, 11, 0.24); haze(...G, 30, 26, p.good, LAMP); }
        if (p.rem > 0.01) { const r = p.rem; haze(...G, 40, 34, r); for (let n = 0; n < 26; n++) { const q = n / 25; if (q < r * 1.02) haze(lerp(G[0], gx, q), lerp(G[1], gy, q) + Math.sin(q * Math.PI) * 10, 9, 7, 0.75); } rings(...G, r, GOLD, 2, 10, now); }
        if (p.spirit > 0.01) { const f = p.spirit * (1 - p.gone); haze(200, -30, 330, 120, p.spirit * (1 - p.gone * 0.5)); for (let n = 0; n < 16; n++) { const q = (now * 0.16 + n / 16) % 1; light(gx + Math.sin(n * 2.3 + q * 5) * (4 + q * 12), lerp(gy - 8, -20, q), 2.6 * (1 - q * 0.4), GOLD, f * Math.sin(Math.PI * cl(q + 0.1))); } }
      });
    },
    lots({ s, now }) {
      day(0.7); ground(120, '#1f2846'); for (let n = 0; n < 50; n++) { const [a, b, d] = RND[n + 70], x = L + a * 1240, y = 134 + b * 120; path([[x, y], [x + 8 + d * 6, y - 5], [x + 18 + d * 8, y + 2]]); ink(STONE, 0.28, 0.8); } for (const [x, w] of [[108, 9], [200, 13], [292, 9]]) { box(x - w / 2, -300, w, 424, '#4c382a', WOOD, 1, 1.4); seg(x, -300, x, 120, WOOD, 0.4, 0.8); shape([[x - 16, 126], [x - 8, 114, x, 116], [x + 10, 114, x + 16, 126]]); g.closePath(); fill('#39425f'); ink(STONE, 1, 1.1); } haze(200, 0, 200, 110, 0.9); // 只看得见三根柱脚
      // 衣服分成几份；中间扔签：几颗小石子
      const t = ramp(s, 3.4, 6.4), CL = [['#7a4a52', 130, 172, 62, 172], ['#8a7a5a', 172, 160, 128, 146], ['#46587e', 222, 162, 274, 146], ['#6a4a74', 266, 174, 340, 172]]; CL.forEach(([c, a, b, d, e]) => at(lerp(a, d, t), lerp(b, e, t), 0, () => { shape([[-30, 6], [-32, -10, -14, -11], [0, -15, 16, -11], [32, -10, 30, 7], [12, 13, -4, 10], [-20, 13, -30, 6]]); g.closePath(); fill(c); ink('244,222,200', 1, 1.4); for (const q of [-5, 0, 5]) { shape([[-26, q], [0, q - 5, 26, q + 1]]); ink('244,222,200', 0.45, 0.9); } }));
      ell(200, 224, 48, 13); fill('#141b34'); ink(STONE, 0.8, 1.1); for (let n = 0; n < 4; n++) { const q = cl((s - 0.8 - n * 0.35) / 1.3), x = lerp(150, 176 + n * 16, q), y = lerp(200, 222 + (n % 2) * 6, q) - Math.abs(Math.sin(q * Math.PI * 2)) * 34 * (1 - q * 0.6); ell(x, y, 5, 4); fill(['#dfe7fb', '#c99a6a', '#8fa2cc', '#e6cf98'][n]); ink('30,30,50', 0.8, 0.8); } for (const [x, y] of [[82, 212], [142, 206], [262, 206], [324, 212]]) foe(x, y + Math.max(0, Math.sin(now * 3 + x)) * -3, 1, 6); for (let n = 0; n < 26; n++) folk(L + ((RND[n][0] * 1240 + n * 77) % 1240), 254 + RND[n][1] * 14, 0.8, 3.2);
    },
    garden({ s, now }) {
      sky(0.7); K.dawn(0.5); haze(200, 40, 420, 170, 1); far(150, 0.8); g.fillStyle = '#1c3a40'; g.fillRect(L, 160, R - L, 500); seg(L, 160, R, 160, '170,232,186', 0.8, 1.2); const k = ramp(s, 0, 4); // 乐园：树、果子、水
      { const pts = [], q2 = []; for (let y = 160; y <= 300; y += 6) { const c = 230 + Math.sin((y - 160) * 0.035) * 40, w = 5 + (y - 160) * 0.26; pts.push([c - w, y]); q2.push([c + w, y]); } path([...pts, ...q2.reverse()]); g.closePath(); fill('#2f6a9a'); ink('190,230,255', 0.95, 1.3); for (let n = 0; n < 8; n++) { const y = 172 + n * 14, c = 230 + Math.sin((y - 160) * 0.035) * 40; seg(c - 4 - n + Math.sin(now + n) * 3, y, c + 6 + n + Math.sin(now + n) * 3, y, '210,240,255', 0.7, 1); } }
      const tree = (x, y, z) => at(x, y, 0, () => { g.scale(z, z); shape([[-6, 0], [-3, -20, -5, -36], [5, -36], [3, -20, 7, 0]]); g.closePath(); fill('#5a4838'); ink(STONE, 1, 1.1); for (const [a, b, r] of [[-17, -46, 16], [17, -46, 16], [0, -62, 19], [0, -44, 15]]) { ell(a + Math.sin(now * 0.8 + a) * 0.8, b, r, r * 0.86); fill('#2f6a50'); ink('176,240,190', 1, 1.2); } for (const [a, b] of [[-22, -42], [-10, -54], [4, -68], [14, -52], [24, -42], [-2, -44], [10, -38]]) { ell(a, b, 3, 3); fill('rgb(244,150,96)'); ink('255,220,170', 1, 0.7); } }); for (const [x, y, z] of [[-190, 190, 1.3], [-90, 196, 1.4], [40, 190, 1.25], [122, 176, 0.9], [296, 176, 0.9], [362, 192, 1.3], [470, 196, 1.4], [580, 190, 1.3], [690, 194, 1.3]]) tree(x, y, z);
      for (let n = 0; n < 70; n++) { const [a, b] = RND[n + 90], x = L + a * 1240, y = 186 + b * 80; if (Math.abs(x - 240) < 66) continue; seg(x, y, x, y - 7, '150,220,170', 0.9, 1); for (let m = 0; m < 5; m++) { const t = (m / 5) * TAU; ell(x + Math.cos(t) * 2.2, y - 9 + Math.sin(t) * 2.2, 1.5, 1.5); fill(n % 3 ? 'rgba(255,240,220,0.95)' : 'rgba(244,172,196,0.95)'); } }
      const x = lerp(0, 158, k), y = 226; for (let n = 1; n < 8; n++) { ell(x - 34 - n * 13, y + 11 + (n % 2) * 4, 2.6, 1.5); fill(`rgba(${GOLD},${0.8 - n * 0.09})`); } gold(x, y, 7.4, 1, now, 3); light(x - 34, y + 3, 5.8, LAMP, 1); ring(x - 34, y + 3, 11, LAMP, 0.8, 1.2);
    },
    veil({ s, now }) {
      g.fillStyle = '#10162e'; g.fillRect(L, -400, R - L, 1100); for (let y = -90, m = 0; y < 214; y += 18, m++) { seg(L, y, R, y, GOLD, 0.16, 0.7); for (let x = L + (m % 2) * 22; x < R; x += 44) seg(x, y, x, y + 18, GOLD, 0.12, 0.7); } g.fillStyle = '#241f34'; g.fillRect(L, 214, R - L, 400); seg(L, 214, R, 214, GOLD, 0.9, 1.4); for (let n = -12; n < 24; n++) seg(200 + n * 34, 214, 200 + n * 62, 300, GOLD, 0.16, 0.8);
      const k = ramp(s, 1.4, 5.6), cut = ramp(s, 0.6, 2.4), sh = s < 5.6 ? Math.sin(now * 14) * 0.8 : 0; { const q = g.createLinearGradient(0, 20, 0, 214); q.addColorStop(0, '#3a2c1c'); q.addColorStop(1, '#7a5a2c'); box(66, 18, 268, 196, q); } haze(200, 120, 160 * k + 10, 150, k); haze(200, 120, 60, 110, k, HOLY);
      // 幔子：蓝、紫、朱红的横纹，从中间撕开，往两边卷
      const edge = (y, e) => { const v = (y - 18) / 196, j = (Math.sin(y * 0.55) * 3 + Math.sin(y * 0.23 + 2) * 4) * cut; return 200 + e * (cut * 1.5 + k * (34 + 26 * Math.sin(v * Math.PI)) * (0.55 + 0.45 * v)) + j * 0.7 + sh; };
      for (const e of [-1, 1]) { const E = []; for (let y = 18; y <= 214; y += 4) E.push([edge(y, e), y]); const X = 200 + e * 134; g.save(); path([[X, 18], ...E, [X, 214]]); g.closePath(); g.clip(); g.fillStyle = '#34406e'; g.fillRect(60, 10, 280, 210); for (let n = 0; n < 17; n++) { g.fillStyle = ['#6a4a8e', '#8e3a48', '#3a5a9a'][n % 3]; g.fillRect(60, 24 + n * 12, 280, 5); } for (let n = 1; n < 10; n++) { const q = n / 10, pts = []; for (let y = 18; y <= 214; y += 8) pts.push([lerp(X, edge(y, e), q), y]); path(pts); ink(n % 2 ? '10,14,30' : PALE, n % 2 ? 0.5 : 0.28, n % 2 ? 3 : 1); } g.restore(); path(E); ink('255,240,206', cut, 2); for (let n = 0; n < 24; n++) { const y = 24 + n * 8, [a, b] = RND[n]; seg(edge(y, e), y, edge(y, e) - e * (4 + a * 7), y + (b - 0.5) * 8, ['176,140,226', '226,120,130', '130,166,236'][n % 3], cut, 1.1); } }
      box(52, 4, 296, 14, '#8a6c38', GOLD, 1, 1.6); for (const e of [52, 334]) { box(e, 4, 14, 210, '#6a5430', GOLD, 1, 1.5); for (let q = 30; q < 210; q += 24) seg(e, q, e + 14, q, GOLD, 0.7, 1); } if (k > 0) quad([[lerp(200, 160, k), 214], [lerp(200, 240, k), 214], [lerp(200, 280, k), 292], [lerp(200, 120, k), 292]], `rgba(255,226,158,${0.3 * k})`);
    },
    distance({ s, now }) {
      sky(0.7); K.dawn(0.12); far(150, 0.6); shape([[96, 156], [160, 108, 214, 104], [270, 108, 336, 156]]); g.closePath(); fill('#19203c'); ink(PALE, 0.7, 1.2); for (const [x, y, h] of [[180, 114, 28], [214, 107, 36], [248, 113, 28]]) cross(x, y, h); hush(now, 214, 79.6, 0.9, 4); ground(156, '#151d38'); tufts(170, 90, now); const k = ramp(s, 0, 4.6); road(curve([214, 156], [250, 190], [120, 200], [150, 280]), 4, 34, 0.7); // 隔着一大片空地，远远地看
      const W = [[66, 0], [84, 1], [102, 0], [118, 1], [136, 0], [262, 1], [280, 0], [300, 1], [320, 0]]; W.forEach(([x, f], n) => { const q = ramp(k, n * 0.05, 0.6 + n * 0.05), y = 232 + (n % 3) * 8; light(lerp(x < 200 ? x - 120 : x + 120, x, q), y, f ? 5.4 : 4.8, LAMP, 0.95); if (n % 2 === 0) for (let m = 0; m < 6; m++) { const u = 0.1 + m * 0.07; ell(lerp(x, 214, u), lerp(y, 100, u), 1.3, 1.3); fill(`rgba(${LAMP},${0.6 * ramp(s, 3 + m * 0.2, 4 + m * 0.2) * (1 - m * 0.12)})`); } });
    },
    council({ s, now }) {
      room(now, { FY: 146, door: 200, open: 0.8 }); const k = ramp(s, 0.6, 5); tiers(now, 1, 0.55 * ramp(s, 0, 3), 7); // 别人都往中间逼，只有他离开座位，走到一边
      const x = lerp(290, 356, k), y = lerp(196, 238, k); for (let n = 0; n < 6; n++) { const q = n / 6; if (q < k) { ell(lerp(290, 356, q), lerp(206, 248, q) + (n % 2) * 3, 2.6, 1.5); fill(`rgba(${JOSEPHA},0.8)`); } } haze(x, y, 46, 38, 0.9, JOSEPHA); light(x, y, 7, JOSEPHA, 1); rings(x, y, 1, JOSEPHA, 2, 12, now); haze(200, 232, 60, 24, 0.6, FOE);
    },
    body({ s, now }) {
      room(now, { FY: 196, win: 300, view: () => { sky(0.5); K.dawn(0.7); shape([[276, 122], [286, 106, 300, 105], [316, 107, 326, 122]]); g.closePath(); fill('#19203c'); for (const [x, h] of [[288, 16], [300, 21], [312, 16]]) cross(x, 108, h); } }); steps(66, 172, 76); stool(104, 172, 1.5); ruler(104, 118, 7); const t = ramp(s, 0, 3), x = lerp(380, 214, t); for (let n = 0; n < 9; n++) { ell(x + 70 + n * 14, 240 + (n % 2) * 4, 2.8, 1.6); fill(`rgba(${JOSEPHA},${0.8 - n * 0.07})`); } haze(x, 224, 44, 36, 0.8, JOSEPHA); lamp(188, 116, now, 1, 0.9); seg(172, 122, 208, 122, WOOD, 1, 3); if (t > 0.9) say(x, 224, Math.atan2(118 - 224, 104 - x), now, JOSEPHA, 1, 72, 13, 0.4); light(x, 224, 7, JOSEPHA, 1);
    },
    linen({ s, now }) {
      // 从岩石里凿出来的墓，剖开看：里面一张石台
      sky(0.5); K.dawn(0.55); path([[L, 60], [-40, 40], [40, 12], [120, 26], [210, 4], [320, 20], [420, 8], [560, 44], [R, 30], [R, 700], [L, 700]]); g.closePath(); fill('#2a3250'); ink(STONE, 1, 1.6); for (let n = 0; n < 90; n++) { const [a, b, d] = RND[n + 70], x = L + a * 1240, y = 56 + b * 220; path([[x, y], [x + 10 + d * 8, y - 8], [x + 26 + d * 8, y + 3]]); ink(STONE, 0.28, 0.9); }
      box(-460, 142, 548, 84, '#1b2340'); { const q = g.createLinearGradient(-60, 0, 90, 0); q.addColorStop(0, 'rgba(214,150,96,0.55)'); q.addColorStop(1, 'rgba(214,150,96,0)'); box(-460, 142, 548, 84, q); } path([[84, 142], [84, 100], [96, 88], [316, 86], [328, 98], [328, 226], [84, 226]]); g.closePath(); fill('#0b1022'); path([[L, 142], [84, 142], [84, 100], [96, 88], [316, 86], [328, 98], [328, 226], [L, 226]]); ink(STONE, 1, 2); for (let n = 0; n < 30; n++) { const [a, b] = RND[n + 20]; seg(92 + a * 226, 94 + b * 110, 97 + a * 226, 100 + b * 110, STONE, 0.25, 0.9); } // 左边是进来的矮门洞
      box(150, 186, 164, 40, '#39425f', STONE, 1, 1.6); seg(150, 194, 314, 194, STONE, 0.5, 1); const k = ramp(s, 0.4, 3.6), w = ramp(s, 3.6, 6.4), x = lerp(20, 232, k), y = lerp(200, 175, k); haze(x, y, 90, 44, 0.7);
      // 细麻布：长长的一幅，一层一层折过来盖上，那一圈光留在里面
      const lay = (n) => { const h = n * 2.6, e = 70 - n * 2; shape([[x - e, y + 8 - h], [x - e * 0.4, y + 3 - h, x, y + 5 - h], [x + e * 0.5, y + 2 - h, x + e, y + 8 - h], [x + e, y + 12 - h], [x, y + 10 - h, x - e, y + 12 - h]]); g.closePath(); fill(n % 2 ? '#d8d0ba' : '#ece5d2'); ink(LINEN, 1, 1.1); seg(x - e * 0.8, y + 8.5 - h, x + e * 0.8, y + 8 - h, '150,136,112', 0.6, 0.8); }; lay(0); if (k > 0.95) { quad([[x - 40, y + 11], [x + 16, y + 11], [x + 14, y + 36], [x - 12, y + 40], [x - 38, y + 35]], '#cfc6ae', LINEN, 1, 1.1); for (const q of [-28, -14, 2]) seg(x + q, y + 13, x + q + 1, y + 36, '150,136,112', 0.6, 1); } hush(now, x, y - 2, 1 - w * 0.5, 9); for (let n = 1; n < 5; n++) { const q = ramp(w, (n - 1) * 0.22, (n - 1) * 0.22 + 0.34); if (q > 0.01) fade(q, () => { g.save(); g.translate(0, -(1 - q) * 22); lay(n); g.restore(); }); }
      light(lerp(x - 80, 128, k), lerp(206, 210, k), 6.4, JOSEPHA, 1); lamp(112, 128, now, 1, 0.8); seg(98, 134, 128, 134, STONE, 1, 2.4);
    },
    dusk({ s, now }) {
      const k = ramp(s, 0.4, 6.4); sky(lerp(0.3, 1, k)); K.dawn(lerp(1, 0.3, k)); sun(74, lerp(96, 172, k), 15, now, 1 - ramp(s, 4.4, 6.4)); far(150, 0.9); g.fillStyle = '#161e3a'; g.fillRect(L, 149.5, R - L, 500); // 太阳落下去，窗里的灯一家家亮起来
      const H = [[-250, 200, 0.95], [-120, 206, 1], [18, 200, 0.95], [134, 194, 0.8], [246, 200, 0.95], [366, 206, 1.05], [490, 200, 1], [610, 206, 1], [84, 246, 1.05], [214, 250, 1.1], [332, 254, 1.1], [-60, 250, 1.1], [470, 252, 1.1]]; H.forEach(([x, y, z], n) => { const q = 1.6 + ((n * 5) % 13) * 0.3; house(x, y, z, now, { lit: ramp(s, q, q + 1), up: n % 3 === 0, stair: n % 2 ? 1 : -1, c: n % 2 ? '#22304f' : '#1d2947' }); });
      for (let n = 0; n < 8; n++) { const q = ramp(s, 0.2 + n * 0.3, 3 + n * 0.3), [X, Y] = H[8 + (n % 3)]; folk(lerp(X + (n % 2 ? 70 : -70), X, q), Y + 3, 1 - ramp(q, 0.85, 1), 3.6); } // 赶着回家
    },
    tomb({ s, now }) {
      sky(0.6); K.dawn(0.4); far(208, 0.8); path([[60, 214], [74, 120], [104, 66], [170, 34], [260, 44], [330, 22], [450, 40], [R, 20], [R, 700], [60, 700]]); g.closePath(); fill('#2a3250'); ink(STONE, 1, 1.7); for (let n = 0; n < 60; n++) { const [a, b, d] = RND[n + 70], x = 110 + a * 700, y = 70 + b * 130; if (x > 170 && x < 300 && y > 100) continue; path([[x, y], [x + 10 + d * 8, y - 8], [x + 26 + d * 8, y + 3]]); ink(STONE, 0.3, 0.9); } ground(214, '#1a2140');
      box(196, 120, 82, 94, '#4a5170', STONE, 1, 1.8); box(206, 132, 62, 82, '#070b17', STONE, 1, 1.8); // 凿得方方正正的墓口；里面石台上是麻布
      const k = ramp(s, 1.6, 4.4); haze(238, 184, 34, 26, 0.35 + 0.5 * k); box(212, 188, 50, 10, '#39425f', STONE, 0.9, 1); for (let n = 0; n < 3; n++) { shape([[216 + n * 2, 188 - n * 3], [237, 183 - n * 3, 258 - n * 2, 188 - n * 3]]); g.closePath(); fill('#e2dac6'); ink(LINEN, 1, 1); } olive(24, 214, 1.4, now); light(304, 226, 5.8, JOSEPHA, 0.9);
      for (let n = 0; n < 6; n++) { const q = ramp(s, n * 0.2, 3 + n * 0.2), x = lerp(-60, 96 + n * 17, q), y = 230 + (n % 2) * 12; for (let m = 1; m < 6; m++) { ell(x - 8 - m * 11, y + 9 + (m % 2) * 3, 2, 1.2); fill(`rgba(${LAMP},${0.5 - m * 0.08})`); } folk(x, y, 1, 4.8); if (n % 2 === 0) for (let m = 0; m < 5; m++) { const u = 0.14 + m * 0.13; ell(lerp(x, 238, u), lerp(y, 186, u), 1.3, 1.3); fill(`rgba(${LAMP},${0.75 * k})`); } }
    },
    spice({ s, now }) {
      const q = ramp(s, 5, 7.6); room(now, { FY: 190, win: 312, view: () => { sky(1); K.dawn(0.5 * (1 - q)); } }); lamp(70, 122, now, 1, 1.1); seg(54, 129, 92, 129, WOOD, 1, 3); quad([[92, 196], [308, 196], [330, 222], [70, 222]], '#4a3a30', GOLD, 1, 1.5); quad([[70, 222], [330, 222], [330, 230], [70, 230]], '#382a24', GOLD, 0.9, 1); // 石臼、香料、装香膏的石瓶
      const A = (n) => ramp(s, 0.3 + n * 0.8, 1.5 + n * 0.8), put = (n, f) => { const k = A(n); if (k > 0.01) fade(k, () => { g.save(); g.translate(0, -(1 - k) * 22); f(); g.restore(); }); }, vase = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); shape([[-4, -30], [-4, -23], [-14, -18, -12, -6], [-10, 0, 0, 0], [10, 0, 12, -6], [14, -18, 4, -23], [4, -30]]); g.closePath(); fill('#c9c0ac'); ink('255,248,232', 1, 1.2); box(-6, -34, 12, 5, '#a89c84', '255,248,232', 1, 1); for (const e of [-14, -10]) { g.beginPath(); g.moveTo(-12, e); g.quadraticCurveTo(0, e + 4, 12, e); ink('140,126,104', 0.8, 0.9); } });
      put(0, () => { const w = s < 5 ? Math.sin(s * 5) * 5 : 0; seg(150 + w * 0.7, 196, 158 + w * 2, 166, STONE, 1, 5); shape([[132, 194], [134, 214, 144, 214], [158, 214], [168, 214, 170, 194]]); g.closePath(); fill('#59607c'); ink(STONE, 1, 1.4); ell(151, 194, 19, 5); fill('#2a2030'); ink(STONE, 1, 1.2); ell(151, 195, 13, 3); fill('#a8703c'); }); put(1, () => { for (const [x, y, c] of [[104, 212, '#a8703c'], [212, 212, '#c9a24a'], [196, 204, '#8a4a3a']]) { shape([[x - 13, y], [x, y - 17, x + 13, y]]); g.closePath(); fill(c); ink('255,226,170', 1, 1); for (let n = 0; n < 5; n++) { ell(x - 7 + n * 3.5, y - 3 - (n % 2) * 3, 1, 1); fill('rgba(255,236,190,0.9)'); } } }); put(2, () => { vase(248, 216, 1); vase(274, 212, 0.85); }); put(3, () => vase(296, 218, 1.05));
      for (let n = 0; n < 5; n++) { const pts = []; for (let v = 0; v <= 1.001; v += 0.08) pts.push([200 + (n - 2) * 38 + Math.sin(v * 6 + now + n) * (2 + v * 7), 188 - v * 52]); path(pts); ink('226,206,176', 0.4 * (1 - q) * A(1), 1.4); } // 香气
      for (let n = 0; n < 6; n++) { const w = [[100, 178], [140, 168], [196, 170], [244, 170], [290, 176], [332, 196]][n], z = [[92, 250], [126, 254], [162, 250], [238, 250], [274, 254], [310, 250]][n]; folk(lerp(w[0], z[0], q) + (1 - q) * Math.sin(now * 2.4 + n) * 3, lerp(w[1], z[1] - 4, q), lerp(1, 0.75, q), 5); if (q > 0.02) { ell(z[0], z[1] + 6, 13 * q, 3.4 * q); ink('220,170,150', 0.8 * q, 1); } } // 安息日：停下来，坐下
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
