// 《撒母耳记上》第 23 章故事版的画面：救基伊拉、西弗的树林、分开之岩。
// 光照第 22 章：大卫 金，扫罗 紫加王冠，约拿单 青绿，亚比亚他 天蓝（手里的以弗得织着蓝、紫、朱红），以色列人 蓝白，非利士人 红（在左，西边），西弗人 = 土黄。
// 耶和华没有样子：回答只画成从上面来的金光，和金光照出来的将要发生的事。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { FOE } from './1samuel-1.js';
import { JON } from './1samuel-10.js';
import { ABIATHAR, EARTH, SAULC, STONE, WOOD, outlaw } from './1samuel-22.js';

const ZIPH = '206,150,84', GRAIN = '232,198,118';
const RND = (() => { const r = seeded(2323); return Array.from({ length: 1400 }, () => r()); })();

export const BEATS = [
  { at: '抢夺打谷场上的粮食', set: 'floor', dur: 7.5, p: {} },
  { at: '去吧，攻打非利士人', set: 'ask', dur: 7, p: {} },
  { at: '我们在犹大这里已经害怕了', set: 'afraid', dur: 7, p: {} },
  { at: '起来，下基伊拉去', set: 'again', dur: 7, p: {} },
  { at: '赶走了非利士人的牲畜', set: 'save', dur: 8, p: {} },
  { at: '手里拿着以弗得', set: 'vest', dur: 7, p: {} },
  { at: '他进了有门有闩的城', set: 'gate', dur: 7.5, p: {} },
  { at: '扫罗就召集全体百姓出战', set: 'muster', dur: 7, p: {} },
  { at: '把以弗得拿过来', set: 'bring', dur: 6.5, p: {} },
  { at: '他会下来。', set: 'down', dur: 7, p: {} },
  { at: '会交出去。', set: 'hand', dur: 7.5, p: {} },
  { at: '能去哪里就去哪里', set: 'leave', dur: 8, p: {} },
  { at: '扫罗天天寻找他', set: 'daily', dur: 8, p: {} },
  { at: '约拿单起身去找他', set: 'come', dur: 7, p: {} },
  { at: '我要作你的副手', set: 'second', dur: 7.5, p: {} },
  { at: '在耶和华面前立了约', set: 'pact', dur: 8, p: {} },
  { at: '西弗人上到基比亚', set: 'ziph', dur: 7.5, p: {} },
  { at: '查清大卫藏身的所有地方', set: 'search', dur: 8, p: {} },
  { at: '就下到那块大岩石那里', set: 'maon', dur: 7.5, p: {} },
  { at: '扫罗走在山的这一边', set: 'sides', dur: 8, p: {} },
  { at: '快回来！', set: 'news', dur: 7, p: {} },
  { at: '回去迎战非利士人', set: 'part', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, ink, light, moon, path, rage, ring, seg, sky } = K;
  const S = outlaw(K), { above, box, cam, crown, curve, david, day, ephod, fade, fire, foe, folk, haze, hill, house, lamp, land, one, ox, prints, quad, road, rock, sack, saul, say, seat, shape, sheep, spear, town, tree, village } = S;
  const abi = (x, y, r, now, a = 1) => one(x, y, ABIATHAR, r, a, now), jon = (x, y, r, now, a = 1) => { haze(x, y, r * 6, r * 5, 0.5 * a, JON); one(x, y, JON, r, a, now); };
  /** 一群人：在 (x, y) 附近散开 */
  const band = (x, y, rx, ry, n, r = 4, seed = 0, f = folk, a = 1) => { for (let m = 0; m < n; m++) { const q = RND[(m + seed) % 700] * TAU, d = Math.sqrt(RND[(m + seed + 350) % 1400]); f(x + Math.cos(q) * rx * d, y + Math.sin(q) * ry * d, r, a); } };
  const army = (x, y, rx, ry, n, now, seed = 0) => { band(x, y, rx, ry, n, 4, seed); for (let m = 0; m < n; m += 3) { const q = RND[(m + seed) % 700] * TAU, d = Math.sqrt(RND[(m + seed + 350) % 1400]); spear(x + Math.cos(q) * rx * d + 5, y + Math.sin(q) * ry * d + 7, 28, 0.9); } };
  /** 一堆打下来的谷子 */
  const heap = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); shape([[-30, 0], [-18, -8, -8, -20], [0, -27, 9, -18], [20, -8, 31, 0], [0, 5, -30, 0]]); g.closePath(); fill('#8a6a34'); ink(GRAIN, 1, 1.4); for (let n = 0; n < 34; n++) { const u = RND[n] * 2 - 1, v = RND[n + 40] * (1 - Math.abs(u)) * 20; ell(u * 25, -v - 1, 1.7, 1.1, n); fill(`rgba(${GRAIN},1)`); } });
  /** 一捆麦子 */
  const bundle = (x, y, k, rot = 0) => at(x, y, rot, () => { g.scale(k, k); for (let n = -4; n <= 4; n++) { shape([[n * 1.8, 0], [n * 0.7, -12], [n * 3, -27]]); ink(GRAIN, 1, 1.3); ell(n * 3.1, -29, 1.7, 3.6, n * 0.1); fill(`rgba(${GRAIN},1)`); } seg(-4, -12, 4, -12, WOOD, 1, 2.4); });
  return {
    floor({ now, s }) {
      day(0.35); land(148); town(322, 176, 0.58, now, 0.8); const t = ramp(s, 0.6, 6.6); ell(196, 224, 112, 30); fill('#4a4038'); ink(STONE, 0.95, 1.5); ell(196, 224, 94, 23); ink(STONE, 0.3, 1); for (let n = 0; n < 26; n++) { const a = (n / 26) * TAU; ell(196 + Math.cos(a) * 112, 224 + Math.sin(a) * 30, 6, 3.6); fill('#59607c'); ink(STONE, 0.9, 0.9); } heap(170, 230, lerp(1.35, 0.55, t)); heap(228, 222, lerp(1.1, 0.4, t)); for (const [x, y] of [[264, 216], [280, 226], [252, 238]]) bundle(x, y, 0.95);
      for (let n = 0; n < 9; n++) { const q = (s * 0.19 + n / 9) % 1, x = lerp(178, -70, q), y = lerp(222, 236, q) + (n % 3) * 9 - 6; if (s * 0.19 < q - 0.45 + 0.02 * n) { foe(lerp(178, 150, RND[n]) + n * 9 - 40, 206 + (n % 3) * 10, 6); continue; } sack(x + 2, y - 5, 0.72); foe(x, y + 2, 6); } for (let n = 0; n < 8; n++) { const x = 20 + n * 17, y = 188 + (n % 2) * 6; foe(x, y, 5); spear(x + 6, y + 7, 34, 1); } band(330, 162, 50, 5, 9, 3.4, 5); // 红光一袋袋往西边扛
    },
    ask({ now, s }) {
      sky(0.8); land(176); const t = ramp(s, 0.4, 2.4), k = ramp(s, 2.4, 6); above(268, 0.35 + 0.6 * t, now, -84); for (const [x, q] of [[352, 1.1], [402, 1.2], [446, 1]]) tree(x, 226, q, now); david(268, 222, 12, now); fade(k, () => { haze(84, 156, 110, 60, 0.9); town(84, 176, 0.48, now, 0.9); }); const P = curve([252, 226], [210, 250], [150, 214], [92, 186]); for (let n = 0; n < 20; n++) { const [x, y] = P(n / 19); if (k > n / 19) { ell(x, y, 3 - n * 0.06, 1.9); fill(`rgba(${GOLD},0.95)`); } } // 金光照出往西的路，尽头是基伊拉
    },
    afraid({ now, s }) {
      const t = ramp(s, 0.6, 5.6); sky(0.5); land(170); haze(30, 176, 230, 90, 1.1 * t, FOE); for (let r = 0; r < 4; r++) for (let n = 0; n < 13; n++) { const i = r * 13 + n, x = lerp(-240, -40, t) + n * 14.5 + (RND[i] - 0.5) * 15, y = 184 + r * 17 + (RND[i + 60] - 0.5) * 13; foe(x, y, 4 + RND[i + 120] * 2); if (RND[i + 180] < 0.55) spear(x + 5, y + 8, 30 + RND[i + 240] * 22, 1, (RND[i + 300] - 0.3) * 0.4); } david(262, 214, 11, now); for (let n = 0; n < 40; n++) { const a = RND[n] * TAU, d = Math.sqrt(RND[n + 50]), w = lerp(1.25, 0.72, t); folk(332 + t * 14 + Math.cos(a) * d * 60 * w + Math.sin(now * 25 + n * 2) * 1.6 * t, 218 + Math.sin(a) * d * 34 * w + Math.cos(now * 22 + n) * 1.2 * t, 4.6, 1 - 0.25 * t); } say(320, 212, Math.PI, now, LAMP, 0.9, 40, 12, 0.4); // 他的人挤在一起发抖
    },
    again({ now, s }) {
      const t = ramp(s, 1.6, 6.4); sky(0.8); land(200); above(210, 1, now, -70); rock([[196, 300], [214, 196], [250, 172], [300, 158], [370, 150], [R, 140], [R, 300]], { n: 16, seed: 30 }); town(44, 210, 0.42, now, 0.8); for (let n = 0; n < 12; n++) foe(6 + n * 9, 222 + (n % 3) * 7, 3.6); const P = curve([320, 148], [250, 150], [206, 192], [128, 236]); prints(P, t, GOLD, 1, 0.05); for (let n = 32; n >= 0; n--) { const q = cl(t * 1.3 - 0.1 - n * 0.014), [x, y] = P(q); folk(x + (RND[n] - 0.3) * 40, y - 5 + (RND[n + 40] - 0.6) * 12, 4.2); } const [x, y] = P(t); david(x, y - 7, 11, now);
    },
    save({ now, s }) {
      const t = ramp(s, 0.3, 3), k = ramp(s, 2.6, 7.4); day(0.35); land(150); town(318, 176, 0.62, now, lerp(0.3, 1, k)); for (let n = 0; n < 34; n++) { const x0 = 92 + RND[n] * 120, y = 186 + RND[n + 40] * 62, down = n % 3 === 0; if (down) { const d = ramp(s, 2 + RND[n + 90] * 3, 2.8 + RND[n + 90] * 3); foe(x0, y, 4.6, 1 - d); if (d > 0) { ring(x0, y, 4.4, FOE, 0.8 * d, 1.1); ring(x0, y, 8, FOE, 0.25 * d, 0.7); } } else foe(lerp(x0, x0 - 190 - RND[n + 60] * 90, k), y, 4.6); } for (let n = 0; n < 40; n++) { const x = lerp(400 + RND[n + 120] * 120, 150 + RND[n + 120] * 120, t) - k * 44, y = 188 + RND[n + 160] * 60; folk(x, y, 4.4); if (n % 4 === 0) spear(x - 5, y + 7, 30, 1, -0.5); } david(lerp(360, 168, t) - k * 44, 214, 11, now); for (let n = 0; n < 3; n++) ox(lerp(60, 214, k) + n * 52, 252 - (n % 2) * 4, 0.52, now * 6 + n); // 牛被赶回东边来
    },
    vest({ now, s }) {
      sky(1); moon(70, 44, 1, 0); land(166); town(296, 206, 1, now, 0.9); const t = ramp(s, 0.2, 5.4), x = lerp(-20, 196, t); prints((q) => [lerp(-60, x - 12, q), 248], 1, ABIATHAR, 1.1, 0.07); haze(x, 222, 80, 60, 0.8, ABIATHAR); ephod(x + 26, 192, 1.15, 0.08, 1); abi(x, 226, 11.5, now); david(296, 224, lerp(8, 12, ramp(s, 3.4, 5.6)), now); 
    },
    gate({ now, s }) {
      sky(0.7); const t = ramp(s, 1.4, 3.6), b = ramp(s, 3.8, 5.6), GY = 236; land(200); // 城门近看：石墙、两扇木门、一根横闩
      for (let r = 0; r < 12; r++) for (let x = L, n = 0; x < R; n++) { const w = 26 + RND[(n * 7 + r * 31) % 700] * 18, y = GY - (r + 1) * 14; if (!(x + w > 128 && x < 272 && y > 72)) { g.beginPath(); g.roundRect(x, y, w - 1, 13.2, 4); fill((n + r) % 2 ? '#39425f' : '#424c6a'); ink(STONE, 0.6, 0.9); } x += w; } g.fillStyle = '#1a2342'; g.fillRect(L, GY, R - L, 200); box(124, 76, 152, GY - 76, '#0a0f20', null); band(200, 206, 44, 5, 9, 3.6, 19, folk, 1 - t);
      for (const e of [-1, 1]) { const w = lerp(14, 74, t), x = e < 0 ? 126 : 274 - w; box(x, 80, w, GY - 80, '#5c4028', WOOD, 1, 1.5); for (let n = 1; n < 5; n++) seg(x + (w * n) / 5, 82, x + (w * n) / 5, GY, WOOD, 0.5, 1); for (const y of [104, 160, 216]) seg(x, y, x + w, y, '222,160,92', 0.95, 3); } for (const e of [-1, 1]) box(200 + e * 82 - 8, 70, 16, GY - 70, '#7a5a34', WOOD, 1, 1.5); box(106, 58, 188, 16, '#7a5a34', WOOD, 1, 1.6); if (b > 0) { box(lerp(420, 104, b), 134, 192, 15, '#8a6238', '255,214,150', 1, 1.6); for (const x of [120, 280]) { seg(x - 7, 152, x - 7, 138, '222,160,92', b, 3); seg(x - 8, 152, x + 8, 152, '222,160,92', b, 4); seg(x + 7, 152, x + 7, 138, '222,160,92', b, 3); } }
      haze(200, 236, 100, 50, 1); david(200, 230, 13, now); band(200, 246, 84, 8, 16, 4.4, 9); const c = ramp(s, 0.2, 2); saul(lerp(440, 344, c), 46, 11, now); say(344, 46, Math.PI, now, SAULC, c, 40, 20, 0.4); // 从城里往外看：门关上，扫罗在墙外
    },
    muster({ now, s }) {
      day(0.25); land(150); const t = ramp(s, 0.4, 6.2); town(70, 186, 0.6, now, 0.9); david(70, 176, 6, now); saul(318, 170, 13, now); say(318, 170, Math.PI / 2, now, SAULC, 1 - 0.5 * t, 50, 22, 0.8); for (let n = 0; n < 130; n++) { const k = ramp(s, RND[n] * 2.4, 2.6 + RND[n] * 3.4), a = RND[n + 200] * TAU, d = Math.sqrt(RND[n + 400]), x1 = 292 - 50 * t + Math.cos(a) * d * 96, y1 = 224 + Math.sin(a) * d * 28, x = lerp(x1 + (n % 2 ? 260 : 120), x1, k), y = lerp(n % 2 ? y1 : 330, y1, k); folk(x, y, 4); if (n % 4 === 0) spear(x + 4, y + 7, 28, 0.95, -0.12); }
    },
    bring({ now, s }) {
      S.room(now, { FY: 212 }); lamp(196, 92, now, 1, 1.5); const t = ramp(s, 0.6, 4.4); abi(lerp(314, 262, t), 188, 13, now); david(120, 188, 14, now); const x = lerp(310, 172, t), y = 138 - Math.sin(Math.PI * t) * 10; haze(x, y + 24, 70, 70, 0.5 + 0.7 * t); ephod(x, y, 1.75, 0, 1); say(120, 188, -0.2, now, GOLD, 1 - t, 50, 20, 0.4); for (let n = 0; n < 7; n++) folk(26 + n * 11, 238 + (n % 2) * 9, 4.6, 0.8);
    },
    down({ now, s }) {
      const t = ramp(s, 1.4, 6.4); sky(0.6); land(186); above(110, 0.9, now, -84); ephod(66, 176, 1, 0, 1); david(108, 216, 13, now); hill(330, 74, 230, 196, '#26264e'); haze(300, 130, 150, 100, 0.8 * t, SAULC); const P = curve([344, 80], [300, 110], [330, 160], [214, 222]); road((q) => P(q), 8, 30, 0.7); for (let n = 26; n >= 0; n--) { const q = cl(t * 1.05 - n * 0.03), k = lerp(0.5, 1, q), [x, y] = P(q); if (t * 1.05 - n * 0.03 < 0) continue; folk(x + (RND[n] - 0.5) * 24 * k, y - 5 + (RND[n + 40] - 0.5) * 12 * k, 5 * k, 0.9); if (n % 2) spear(x + (RND[n] - 0.5) * 24 * k + 5, y + 2, 34 * k, 0.95); } const [x, y] = P(cl(t * 1.05)); saul(x, y - 8, lerp(6, 13, t), now); // 金光里看见：扫罗一路下来
    },
    hand({ now, s }) {
      const t = ramp(s, 1.4, 6); sky(0.6); land(180); above(120, 0.9, now, -90); town(110, 212, 1, now, 0.9); saul(334, 214, 14, now); for (let n = 0; n < 9; n++) { const x = 352 + (n % 3) * 18, y = 192 + Math.floor(n / 3) * 18; folk(x, y, 5, 0.8); spear(x + 6, y + 8, 36, 0.9); } const x = lerp(112, 268, t); david(x, 226, 12, now, 1 - 0.25 * t); for (let n = 0; n < 11; n++) { const u = x - 28 - (n % 4) * 15 - RND[n] * 6, v = 208 + Math.floor(n / 4) * 17 + RND[n + 20] * 6; one(u, v, '236,206,150', 5.4, 1, now); if (n % 2 && t > 0.05) seg(u + 7, v, u + 18, v, '236,206,150', 0.7, 1.4); } prints((q) => [lerp(118, x - 84, q), 248], t, '236,206,150', 1, 0.12); // 城里的人从后面推他出去，推到扫罗面前
    },
    leave({ now, s }) {
      sky(0.9); moon(56, 40, 1, 0); land(140); town(200, 172, 0.72, now, 0.5); const t = ramp(s, 0.3, 7.4); for (let n = 0; n < 600; n++) { const w = n % 6, k = cl(t * 1.5 - RND[n + 100] * 0.5) * (0.35 + 0.65 * RND[n + 100]), [tx, ty] = [[-60, 214], [60, 262], [150, 280], [290, 266], [400, 236], [20, 184]][w], bend = Math.sin(Math.PI * k) * 14 * (w % 2 ? 1 : -1), x = lerp(200 + (RND[n + 300] - 0.5) * 24, tx + (RND[n + 500] - 0.5) * 60, k), y = lerp(176, ty + (RND[n + 640] - 0.5) * 26, k) + bend * 0.4; ell(x, y, 2, 2); fill(`rgba(${LAMP},0.95)`); } david(lerp(200, 84, t), lerp(178, 236, t), 10, now); const b = ramp(s, 4.6, 7.6); saul(lerp(350, 392, b), 158, 9, now); for (let n = 0; n < 8; n++) folk(lerp(362, 408, b) + (n % 4) * 9, 164 + Math.floor(n / 4) * 9, 3.6); // 六百个点就是六百人，往各处散开；右边的扫罗掉头
    },
    daily({ now, s }) {
      const T = cl(s / 7.6) * 4, u = T % 1, last = T >= 4; day(last ? 0.4 : 0.15 + 0.35 * Math.sin(Math.PI * u)); land(170); if (!last) { const x = lerp(-20, 420, u); ell(x, 104 - Math.sin(Math.PI * u) * 62, 8, 8); fill('rgba(255,226,158,0.95)'); } rock([[L, 300], [L, 130], [-60, 112], [-6, 84], [40, 72], [74, 104], [104, 122], [118, 176], [126, 220], [120, 300]], { n: 14 }); rock([[262, 300], [270, 206], [290, 150], [324, 100], [366, 78], [410, 90], [470, 70], [R, 96], [R, 300]], { n: 14, seed: 40 }); S.mouth(68, 168, 17, 24, 0.5); S.mouth(338, 156, 17, 24, 0.5); S.mouth(312, 214, 17, 24, 0.5); S.mouth(26, 224, 17, 24, 0.5);
      const H = [[68, 160], [338, 148], [26, 216], [312, 206], [68, 160]], i = Math.min(3, Math.floor(T)), m = last ? 1 : ramp(u, 0.1, 0.7), [ax, ay] = H[i], [bx, by] = H[i + 1]; david(lerp(ax, bx, m), lerp(ay, by, m) - Math.sin(Math.PI * m) * 44, 8, now); const q = last ? 1 : u, sx = 196 + Math.sin(T * Math.PI) * 52; saul(sx, 226, 12, now); for (let n = 0; n < 9; n++) { const x = sx - 34 + (n % 5) * 17, y = 244 + Math.floor(n / 5) * 9; folk(x, y, 4.4); if (n % 2) spear(x + 5, y + 6, 28, 0.9); } haze(sx, 236, 70, 36, 0.4 * q, SAULC); // 太阳一次次过去，扫罗在谷里来回找
    },
    come({ now, s }) {
      sky(0.9); moon(330, 42, 1, 0); land(170); for (let n = 0; n < 9; n++) tree(20 + n * 48 - 30, 196, 0.8 + RND[n] * 0.2, now, 0.7); const t = ramp(s, 0.3, 5), k = ramp(s, 4.4, 6.6), x = lerp(-30, 170, t), y = 232 - Math.sin(t * Math.PI) * 8; prints((q) => [lerp(-60, x - 12, q), 248 - Math.sin(q * t * Math.PI) * 8], 1, JON, 1.1, 0.07); jon(x, y, 12, now); david(236, 228, lerp(8, 13, k), now, lerp(0.6, 1, k)); for (const [q, z] of [[72, 1.25], [322, 1.35], [404, 1.2]]) tree(q, 268, z, now);
    },
    second({ now, s }) {
      sky(0.9); land(192); for (const [x, k] of [[8, 1.1], [396, 1.1], [-60, 1], [458, 1]]) tree(x, 232, k, now); jon(158, 230, 12, now); david(242, 230, 12.5, now); say(158, 230, 0, now, JON, 1 - ramp(s, 2, 3), 46, 20, 0.4); const a = ramp(s, 1.4, 3), b = ramp(s, 3.6, 5.4); haze(214, 106, 150, 86, 0.9 * a); fade(a, () => { seat(236, 158, 1.5); david(236, 100, 13, now); crown(236, 84, 1.45); }); fade(b, () => { seat(156, 160, 1.05); jon(156, 118, 11, now); }); // 他说的将来：大卫坐在王位上，他坐在旁边矮一点的位子
    },
    pact({ now, s }) {
      sky(0.85); land(176); const t = ramp(s, 0.3, 2), k = ramp(s, 4.4, 7.6), x = lerp(178, 20, k); above(210, (0.6 + 0.4 * t) * (1 - 0.6 * k), now, -80); for (let n = 0; n < 7; n++) tree(262 + n * 44, 214 + (n % 2) * 8, 1.05, now); fade((1 - k) * ramp(s, 1.4, 3), () => { haze(208, 212, 60, 30, 1); shape([[186, 210], [208, 196, 230, 210]]); ink(JON, 1, 3); shape([[186, 220], [208, 234, 230, 220]]); ink(GOLD, 1, 3); }); jon(x, 215, 12, now); david(238, 215, 12.5, now); prints((q) => [lerp(168, x + 12, q), 234], k, JON, 1.1, 0.08); house(-40, 214, 0.7, now, { stair: 1 }); 
    },
    ziph({ now, s }) {
      day(0.35); land(176); house(44, 214, 1.25, now, { stair: -1 }); saul(96, 208, 13, now); const t = ramp(s, 0.2, 2.8); for (let n = 0; n < 5; n++) { const x = lerp(400, 182, t) + n * 20, y = 214 + (n % 2) * 16; one(x, y, ZIPH, 7.5, 1, now); } prints((q) => [lerp(430, lerp(400, 280, t), q), 246], t, ZIPH, 1, 0.1); say(176, 214, Math.PI, now, ZIPH, t, 46, 18, 0.4); const k = ramp(s, 2.8, 5.6); fade(k, () => { haze(284, 108, 120, 74, 0.8); hill(284, 92, 130, 150, '#243258'); for (let n = 0; n < 7; n++) tree(222 + n * 21, 122 + Math.abs(n - 3) * 7 + (n % 2) * 6, 0.5, now); david(278, 134 - 4 * k, 6.5, now); }); // 他们说：他就藏在那座山的树林里
    },
    search({ now, s }) {
      sky(0.6); land(140); saul(200, 146, 10, now); const V = [[40, 184, 0.3], [140, 206, 0.34], [262, 202, 0.34], [364, 182, 0.3]]; V.forEach(([x, y, k], n) => village(x, y, k, ramp(s, 1.6 + n * 1.2, 2.8 + n * 1.2), now, n * 0.2 + 0.1)); for (const [x, y, n] of [[84, 250, 0], [200, 254, 1], [316, 250, 2]]) { rock([[x - 34, y], [x - 24, y - 24], [x - 4, y - 34], [x + 20, y - 28], [x + 34, y]], { n: 4, seed: n * 9 }); S.mouth(x, y, 15, 19, ramp(s, 3 + n * 1.2, 4.2 + n * 1.2)); } for (let n = 0; n < 14; n++) { const T = n % 7 < 4 ? V[n % 7] : [[84, 250], [200, 254], [316, 250]][(n % 7) - 4], q = ramp(s, 0.4 + (n % 7) * 0.7, 2.4 + (n % 7) * 0.8), x = lerp(200 + (n - 6.5) * 15 + (n < 7 ? -16 : 16), T[0] + (n > 6 ? 13 : -13), q), y = lerp(160 + (n % 3) * 6, T[1] - 2, q); one(x, y, ZIPH, 4.6, 1, now); lamp(x + 8, y + 4, now, 0.7, 0.45); } // 提着灯，一个个村子、一个个洞去照，都是空的
    },
    maon({ now, s }) {
      day(0.45); land(172, 1); g.fillStyle = '#3a3140'; g.fillRect(L, 196, R - L, 300); for (let n = 0; n < 26; n++) { ell(L + RND[n] * (R - L), 210 + RND[n + 40] * 60, 6 + RND[n] * 5, 2.4); fill('rgba(116,100,98,0.8)'); } rock([[64, 250], [74, 176], [98, 118], [136, 80], [176, 92], [196, 130], [210, 186], [222, 250]], { n: 9, c: '#3a3148' }); const t = ramp(s, 0.2, 4), k = ramp(s, 2.6, 7.2), P = curve([330, 150], [320, 220], [260, 252], [150, 256]), [x, y] = P(t); prints(P, t, GOLD, 1.1, 0.05); for (let n = 12; n > 0; n--) { const [u, v] = P(cl(t - n * 0.018)); folk(u + (RND[n] - 0.5) * 16, v - 5 + (RND[n + 20] - 0.5) * 12, 4); } david(x, y - 6, 10, now); const Q = (q) => [lerp(500, 330, q), lerp(150, 218, q)]; const [u, v] = Q(k); prints(Q, k, SAULC, 1, 0.1); army(u + 44, v + 8, 34, 18, 26, now, 60); saul(u, v, 12, now);
    },
    sides({ now, s }) {
      day(0.35); land(150); const t = ramp(s, 0.2, 7.4); rock([[120, 262], [136, 190], [164, 116], [190, 66], [216, 52], [240, 84], [262, 140], [276, 200], [288, 262]], { n: 12, c: '#352e48' }); // 中间一座山：右边是扫罗，左边是大卫
      const D = curve([128, 150], [96, 178], [104, 214], [70, 248]), A = curve([262, 116], [306, 150], [290, 204], [318, 236]), [x, y] = D(t); prints(D, t, GOLD, 1.1, 0.06); for (let n = 12; n > 0; n--) { const [u, v] = D(cl(t - n * 0.03)); folk(u - 8 + RND[n] * 16, v - 4 + RND[n + 20] * 8, 4); } david(x, y - 4, 10.5, now); const [u, v] = A(t); prints(A, t, SAULC, 1.1, 0.06); saul(u, v, 12, now); for (let n = 0; n < 12; n++) { const [a, b] = A(cl(t - 0.05 - n * 0.026)); folk(a + 12 + RND[n + 60] * 14, b, 4.2); if (n % 2) spear(a + 18 + RND[n + 60] * 14, b + 7, 28, 0.9); }
      const k = ramp(s, 2.4, 7.4); for (let n = 0; n < 16; n++) { const up = n % 2, q = cl(k * 1.1 - Math.floor(n / 2) * 0.1), E = up ? curve([276, 128], [240, 20], [110, 30], [24, 158]) : curve([310, 236], [270, 286], [180, 280], [128, 258]), [a, b] = E(q); if (q > 0.02) { folk(a, b, 4.8); spear(a + 6, b + 7, 28, 0.95); } } // 他的人从山顶和山脚两头包过来
    },
    news({ now, s }) {
      sky(0.55); land(166); const t = ramp(s, 0.2, 3), k = ramp(s, 3, 6); rock([[270, 262], [286, 176], [316, 104], [352, 78], [384, 110], [410, 190], [430, 262]], { n: 8, c: '#352e48' }); haze(-20, 160, 170, 80, 1.2 * k, FOE); village(38, 172, 0.36, 0.8, now, 0.2); for (let n = 0; n < 22; n++) foe(-50 + RND[n] * 130 + k * 14, 178 + RND[n + 30] * 26, 4, k); S.smoke(38, 146, 90, now, 0.9 * k, 1); saul(262, 214, 13, now); army(306, 236, 40, 14, 18, now, 20); const x = lerp(30, 212, t); prints((q) => [lerp(20, x - 10, q), lerp(196, 246, q * t)], 1, LAMP, 1.1, 0.07); one(x, lerp(196, 230, t), LAMP, 8, 1, now); say(212, 230, -0.3, now, LAMP, ramp(s, 2.8, 3.6), 36, 14, 0.4);
    },
    part({ now, s }) {
      day(0.45); land(160); const t = ramp(s, 0.4, 7.2); haze(-60, 160, 130, 70, 1, FOE); for (let n = 0; n < 9; n++) foe(-16 + n * 6, 166 + (n % 3) * 6, 3.4, 0.9); rock([[146, 246], [156, 170], [172, 110], [194, 78], [200, 112], [194, 160], [198, 200], [190, 246]], { n: 5, c: '#40364e' }); rock([[212, 246], [214, 200], [208, 158], [214, 108], [216, 74], [246, 104], [260, 168], [272, 246]], { n: 5, seed: 12, c: '#40364e' }); haze(204, 160, 24, 100, 0.5); // 一块岩石分成两半，两边的人越走越远
      const a = lerp(130, 26, t), d = lerp(288, 366, t); prints((q) => [lerp(140, a + 12, q), 240], t, SAULC, 1.1, 0.08); saul(a, 220, 12.5, now); army(a + 26, 236, 22, 10, 16, now, 30); prints((q) => [lerp(280, d - 34, q), 240], t, GOLD, 1.1, 0.08); david(d, 216, 11.5, now); band(d - 14, 236, 26, 9, 16, 4, 80);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
