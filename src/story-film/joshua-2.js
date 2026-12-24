// 《约书亚记》第 2 章故事版的画面：两个探子住进喇合家、房顶的亚麻秆、窗口的绳子、朱红色的线绳。
// 光照第 1 章：约书亚 金带天蓝，探子 淡薄荷绿 SPY，喇合 淡粉 RAHAB（她家里的人是小一点、深浅不同的粉），耶利哥人 暗红，他们的王 大一点加一道环。
// 喇合的房子（第 6 章也用）：rahabHouse(K).side(now, {lit, flax, rope, cord, door})，从侧面看：右边是城里，左边是城外，窗朝城外；窗在 (236, 128)，屋里地面 y 164，房顶 y 90，城外地面 y 246。
//   .stalks(x, y, len, rot, n) 一捆亚麻秆；.kin(n, x, y, now, a) 她家里的第 n 个人；.torch(x, y, k, now, a) 火把。
import { GOLD, L, LAMP, PALE, R, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { CORD, FOE, MUD, RAHAB, SPY, WOOD, joshuaProps } from './joshua-1.js';

const RND = (() => { const r = seeded(6242); return Array.from({ length: 900 }, () => r()); })();
const FLAX = '222,200,132', KIN = ['236,150,186', '250,204,214', '232,164,220', '255,196,180', '246,176,200', '226,180,226', '255,214,206'];

export function rahabHouse(K) {
  const { g, at, ell, fill, ink, path, seg, jar } = K, J = joshuaProps(K), { box, fade, fire, haze, one, quad } = J;
  const stalks = (x, y, len, rot = 0, n = 11, a = 1) => fade(a, () => at(x, y, rot, () => { for (let m = 0; m < n; m++) { const v = (m - n / 2) * 1.5, w = (RND[m + 40] - 0.5) * 9; seg(-len / 2, v * 0.8, len / 2 + w, v * 1.5, m % 2 ? '176,150,92' : FLAX, 1, 1.5); ell(len / 2 + w + 2, v * 1.5, 2, 1.8); fill('rgb(206,164,96)'); } seg(-len * 0.16, -n * 0.8, -len * 0.16, n * 0.8, WOOD, 1, 2); }));
  const kin = (n, x, y, now, a = 1) => one(x, y, KIN[n % 7], n < 2 ? 6.4 : n < 5 ? 5.4 : 4.2, a, now);
  const torch = (x, y, k, now, a = 1) => fade(a, () => { seg(x, y, x + 1, y - 20 * k, WOOD, 1, 2 * k); fire(x + 1, y - 19 * k, 0.36 * k, now + x, 1); });
  const brick = (x, y, w, h, c = '#43364a') => { box(x, y, w, h, c); for (let v = y + 11, r = 0; v < y + h; v += 11, r++) { seg(x, v, x + w, v, MUD, 0.24, 0.8); for (let q = x + (r % 2) * 13; q < x + w; q += 26) seg(q, v - 11, q, v, MUD, 0.2, 0.8); } };
  /** 侧面：右边城里，左边城外 */
  const side = (now, { lit = 1, flax = 1, rope = 0, cord = 0, door = 0.2 } = {}) => {
    J.city(520, 250, 1.1, now, { lit: 0.7 }); g.fillStyle = '#2b2940'; g.fillRect(300, 206, R, 200); seg(388, 206, R, 206, MUD, 0.9, 1.4); // 城里的街
    quad([[222, 250], [234, 166], [392, 166], [392, 320], [222, 320]], '#3a3044'); brick(236, 166, 156, 150, '#3e3246'); seg(222, 250, 236, 166, MUD, 1, 1.6); for (let v = 178; v < 246; v += 11) seg(236 - (v - 166) * 0.16, v, 392, v, MUD, 0.24, 0.8);
    box(236, 90, 156, 76, '#1c1826'); haze(300, 140, 110, 60, 1.1 * lit, '255,186,110'); for (let v = 100; v < 166; v += 11) seg(246, v, 384, v, MUD, 0.12, 0.7); brick(236, 90, 9, 76); brick(383, 90, 9, 76); box(383, 124, 9, 42, `rgba(255,206,122,${0.15 + 0.7 * door})`, WOOD, 1, 1.2); // 屋子：剖开看里面
    box(234, 116, 13, 24, lit ? 'rgba(255,206,140,0.75)' : '#0c1022', WOOD, 1, 1.2); box(230, 84, 168, 8, '#5a4452', MUD, 1, 1.5); for (let n = 0; n < 9; n++) { ell(244 + n * 18, 94, 2.6, 2.6); fill('#7a5a3e'); } box(230, 76, 7, 9, '#5a4452', MUD, 1, 1.1); box(391, 76, 7, 9, '#5a4452', MUD, 1, 1.1);
    seg(236, 166, 392, 166, MUD, 1, 1.6); J.lamp(352, 116, now, lit, 0.9); jar(368, 165, 22); jar(258, 165, 16, 0.7); if (flax) for (let n = 0; n < 9; n++) stalks(262 + (n % 5) * 24, 80 - Math.floor(n / 5) * 7, 44, (RND[n] - 0.5) * 0.2, 7);
    for (const [k, c, w, w2] of [[rope, '206,172,120', 2.6, 4], [cord, CORD, 3, 5]]) if (k > 0.01) { const P = []; for (let q = 0; q <= 1.001; q += 0.1) P.push([233 - Math.sin(q * 1.5) * 13 + Math.sin(now * 1.1 + q * 4) * 0.8, lerp(138, 240, q * k)]); path(P); ink('40,20,22', 1, w2); path(P); ink(c, 1, w); }
    J.T.earth(248, '#26303a', PALE, 0.6);
  };
  return { ...J, brick, kin, side, stalks, torch };
}

export const BEATS = [
  { at: '暗暗派了两个人去当探子', set: 'send', dur: 7.5, p: {} },
  { at: '进了一个妓女的家', set: 'enter', dur: 7.5, p: {} },
  { at: '有人去告诉耶利哥王', set: 'king', dur: 6.5, p: {} },
  { at: '王就派人到喇合那里', set: 'door', dur: 6.5, p: { go: 0 } },
  { at: '把他们藏在她摆在房顶上的亚麻秆里', set: 'flax', dur: 7, p: {} },
  { at: '你们快去追', set: 'door', dur: 6.5, p: { go: 1 } },
  { at: '他们一出去，城门就关上了', set: 'gate', dur: 7, p: {} },
  { at: '喇合就上到房顶来', set: 'roof', dur: 7, p: {} },
  { at: '怎样使红海的水干了', set: 'sea', dur: 7.5, p: {} },
  { at: '约旦河东边的两个王西宏和噩', set: 'kings', dur: 6.5, p: {} },
  { at: '他是天上和地下的上帝', set: 'melt', dur: 7.5, p: {} },
  { at: '她求他们指着耶和华起誓', set: 'plea', dur: 7, p: {} },
  { at: '我们愿拿自己的性命', set: 'vow', dur: 7, p: {} },
  { at: '她用绳子把他们从窗户缒下去', set: 'rope', dur: 7.5, p: {} },
  { at: '你们往山上去', set: 'flee', dur: 7, p: {} },
  { at: '你要把这条朱红色的线绳', set: 'cord', dur: 7, p: {} },
  { at: '全家都聚集到这屋里来', set: 'kin', dur: 7, p: {} },
  { at: '她打发他们走了', set: 'tie', dur: 7, p: {} },
  { at: '在那里住了三天', set: 'cave', dur: 8, p: {} },
  { at: '两个人下了山，过了河', set: 'cross', dur: 7, p: {} },
  { at: '耶和华真的把全地交在我们手里了', set: 'report', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }])); START.door = { go: 0 };

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, moon, path, ring, seg, sky } = K;
  const J = rahabHouse(K), { T, above, box, brick, camp, chief, city, curve, datePalm, day, fire, foe, folk, haze, joshua, jordan, kin, knoll, motes, one, out, prints, quad, ridge, shape, side, spear, stalks, torch, vista } = J;
  const spy = (x, y, now, r = 6.2, a = 1) => one(x, y, SPY, r, a, now), rahab = (x, y, now, r = 8, a = 1) => one(x, y, RAHAB, r, a, now);
  /** 一片平顶的城，从房顶上看过去；lit 灯亮几成 */
  const roofs = (now, lit, y = 150) => { for (let n = 0; n < 17; n++) { const x = L + n * 78 + RND[n] * 20, h = 26 + RND[n + 20] * 34, w = 50 + RND[n + 40] * 22; box(x, y - h, w, h + 60, n % 2 ? '#302a3e' : '#372f44', MUD, 0.7, 1.1); seg(x - 3, y - h, x + w + 3, y - h, MUD, 0.95, 2); for (const e of n % 3 ? [0.3] : [0.2, 0.66]) { box(x + w * e, y - h + 10 + (n % 2) * 4, 7, 9, `rgba(255,190,112,${lit * (0.75 + 0.2 * Math.sin(now * 2 + n + e))})`, MUD, 0.5, 0.8); haze(x + w * e + 3, y - h + 14, 18, 16, 0.6 * lit, '255,190,112'); } } };
  return {
    send({ s, now }) {
      // 夜里，两点光离开约书亚，悄悄下到河边，过到对岸去
      const t = ramp(s, 0.8, 7); vista(now, { k: 0.05, lit: 0.7 }); moon(66, 66, 1); camp(now, [[-70, 244, 0.9], [44, 250, 0.9], [360, 248, 0.9], [474, 244, 0.9]], { lit: 0.35 }); const P = curve([176, 246], [180, 214], [236, 200], [262, 168]); joshua(150, 250, 9, now); prints(P, Math.min(t, 0.4), SPY, 1, 0.07); for (const e of [0, 1]) { const [x, y] = P(cl(t * 1.06 - e * 0.09)), k = lerp(1, 0.55, t); spy(x + e * 3, y, now + e, 6.2 * k); if (y < 212 && y > 174) for (let m = 1; m < 3; m++) { ell(x, y + 3, m * 7 * k, m * 1.8 * k, 0, 0.2, 2.9); ink(LAMP, 0.7, 1); } }
    },
    enter({ s, now }) {
      // 傍晚，两个人混进城门；城墙上那间房子的窗亮了
      const t = ramp(s, 0, 3.6), v = ramp(s, 4.2, 5.8); day(0.42 - 0.3 * v); ridge(156, 60, { seed: 1.2 }); J.ground(156, '#2b3040', 0.5); datePalm(18, 214, 0.9, now); datePalm(388, 218, 0.8, now); datePalm(-60, 224, 1, now); city(200, 236, 1.3, now, { lit: 0.6, open: 1, rahab: 1, win: 0.06 + 0.94 * v }); const P = curve([30, 266], [120, 268], [196, 268], [200, 214]); prints(P, t * 0.8, SPY, 1.1, 0.07); for (const e of [0, 1]) { const q = cl(t * 1.12 - e * 0.1), [x, y] = P(q); spy(x, y, now + e, lerp(6.4, 4, q), 1 - ramp(q, 0.92, 1)); } if (v > 0) { const [X, Y] = J.WIN(200, 236, 1.3); haze(X, Y, 70, 50, 1.1 * v, '255,190,150'); rahab(X, Y + 1, now, 3.6, v); }
    },
    king({ s, now }) {
      // 王的屋里：一个人急急跑进来，把话说给王听
      const t = ramp(s, 0, 2.8), k = ramp(s, 2.8, 4); J.room(now, { FY: 196, win: 316 }); J.seat(118, 206, 1.5); J.lamp(54, 120, now); box(42, 122, 26, 4, '#6a4e34', WOOD, 1, 1); for (const x of [214, 238]) spear(x, 206, 84, 1, 0, '206,130,96'); foe(226, 176, 5); jar(364, 200, 40); chief(156, 176, 10 + k * 1.4, now); const x = lerp(430, 206, t); prints((q) => [lerp(430, x + 8, q), 236], t, FOE, 1.2, 0.07); foe(x, 226, 6.4); motes(x - 4, 222, 8, 62, Math.PI * 1.05, Math.PI * 1.4, now, k, { n: 22, flow: 0.2, c: '236,140,120' });
    },
    door({ s, now, p }) {
      // 喇合家门口的街：兵举着火把站到门前；后来转身往城门跑去
      const go = p.go, a = go > 0 ? 1 : ramp(s, 0.2, 3.6); sky(0.9); brick(L, 40, R - L, 160, '#352c3e'); seg(L, 40, R, 40, MUD, 1, 2.4); for (const [x, w, h] of [[-160, 120, 34], [330, 130, 40], [500, 110, 26]]) box(x, 40 - h, w, h, '#322a3c', MUD, 0.8, 1.2); J.ground(200, '#2f2a38', 0.6); box(222, 104, 62, 98, '#6a4a2e', WOOD, 1, 2); for (const v of [255, 264, 274]) seg(v, 106, v + 0.6, 201, WOOD, 0.8, 1.2); seg(247, 122, 283, 122, WOOD, 1, 3); seg(247, 184, 283, 184, WOOD, 1, 3); box(214, 95, 78, 9, '#7a5636', '236,190,130', 1, 1.4); box(222, 104, 24, 98, '#1a1420', WOOD, 1, 1.2); haze(234, 160, 60, 70, 1, '255,190,120'); rahab(234, 190, now, 9); motes(226, 186, 10, 84, Math.PI * 0.95, Math.PI * 1.25, now, go * (1 - ramp(s, 3, 5)), { n: 22, flow: 0.2, c: RAHAB });
      for (let n = 0; n < 9; n++) { const x0 = 176 - (n % 5) * 30 - RND[n] * 8, y = 216 + Math.floor(n / 5) * 22 + RND[n + 9] * 6, x = x0 - 230 * (1 - a) - 330 * (go > 0 ? ramp(go * s, 2.2 + (4 - (n % 5)) * 0.1, 6) * 0.42 : 0); if (n % 2) spear(x + 7, y + 9, 48, 1, go * -0.25, '206,130,96'); else torch(x + 8, y + 4, 1.2, now); foe(x, y, 5.6); }
    },
    flax({ s, now }) {
      // 房顶上：两点光躲到铺着晒的亚麻秆底下，一捆捆秆子盖上去，只从缝里透出一点
      const t = ramp(s, 0, 2.4), c = ramp(s, 2, 6); sky(1); moon(330, 56, 1); roofs(now, 0.7, 136); quad([[L, 300], [L, 172], [R, 172], [R, 300]], '#4a3a48'); for (let n = 0; n < 60; n++) { const x = L + RND[n] * (R - L), y = 182 + RND[n + 70] * 90; seg(x, y, x + 9, y + 1, MUD, 0.35, 1); } box(L, 160, R - L, 13, '#5a4452', MUD, 1, 1.4); for (let n = 0; n < 7; n++) stalks(78 + n * 44 + RND[n] * 12, 250 - (n % 2) * 6, 92, (RND[n + 7] - 0.5) * 0.16, 11); for (const e of [0, 1]) spy(lerp(e ? 306 : 340, e ? 214 : 168, t), lerp(196, 224 + e * 6, t), now + e, 6.4, lerp(1, 0.75, c)); for (let n = 0; n < 12; n++) { const v = ramp(s, 1.9 + n * 0.32, 2.7 + n * 0.32); stalks(120 + (n % 6) * 30 + RND[n + 30] * 10, lerp(180, 208 + Math.floor(n / 6) * 24 + (n % 3) * 5, v), 96, (RND[n + 50] - 0.5) * 0.3, 11, v); } haze(192, 224, 70, 30, 0.6 * c, SPY); rahab(lerp(362, 346, c), 214, now, 9);
    },
    gate({ s, now }) {
      // 一串火把出了城往右边的河去；城门在他们背后合上
      const t = ramp(s, 0, 6.4), c = ramp(s, 3, 5.6); sky(1); ridge(156, 60, { seed: 1.2, a: 0.8 }); J.ground(156, '#232838', 0.5); T.nile(178, 190, now); city(110, 230, 1.12, now, { lit: 0.8, open: 1 - c, rahab: 1 }); datePalm(-52, 226, 1, now); const P = curve([112, 214], [130, 262], [250, 262], [430, 206]); for (let n = 0; n < 9; n++) { const q = cl(t * 1.3 - n * 0.055), [x, y] = P(q); if (q <= 0.01) continue; if (n % 2 === 0) torch(x + 6, y + 3, 1, now); foe(x, y, 5); } prints(P, cl(t * 1.3), FOE, 1.1, 0.05); haze(110, 200, 50, 40, 0.7 * (1 - c), '255,206,122');
    },
    roof({ s, now }) {
      // 喇合顺着梯子上到房顶，两个探子从亚麻秆边起来；四周人家的灯都怯怯地暗下去
      const t = ramp(s, 0, 2.8), d = ramp(s, 3, 6.4); sky(1); moon(66, 54, 1); roofs(now, lerp(0.95, 0.22, d), 150); quad([[L, 300], [L, 178], [R, 178], [R, 300]], '#4a3a48'); box(L, 166, R - L, 13, '#5a4452', MUD, 1, 1.4); for (let n = 0; n < 6; n++) stalks(20 + n * 24 + RND[n] * 10, 250 - (n % 3) * 9, 90, (RND[n + 7] - 0.5) * 0.2, 11); box(300, 214, 58, 26, '#120e18', WOOD, 1, 1.6); for (const x of [312, 344]) seg(x, 184, x, 240, WOOD, 1, 3); for (const y of [192, 204, 216, 228]) seg(312, y, 344, y, WOOD, 1, 2.2); spy(136, 216, now); spy(160, 226, now + 1); const x = t < 0.5 ? 328 : lerp(328, 232, (t - 0.5) * 2), y = t < 0.5 ? lerp(236, 206, t * 2) : lerp(206, 220, (t - 0.5) * 2); rahab(x, y, now, 9); motes(x - 6, y - 2, 10, 62, Math.PI * 0.9, Math.PI * 1.15, now, ramp(s, 2.8, 4), { n: 18, flow: 0.16, c: RAHAB });
    },
    sea({ s, now }) {
      // 海水往两边立起来，中间露出干地，一长队人从那里走过去
      const t = ramp(s, 0.2, 3.2), k = ramp(s, 1.6, 7.2); sky(0.9); T.far(128, 0.5); J.ground(128, '#173a6c', 0.4); quad([[200 - 200 * t, 330], [200 - 16 * t, 128], [200 + 16 * t, 128], [200 + 200 * t, 330]], '#6a5648'); for (let n = 0; n < 60; n++) { const v = RND[n] ** 0.7, y = lerp(134, 300, v), x = 200 + (RND[n + 70] - 0.5) * 2 * lerp(16, 170, v) * t; ell(x, y, 1 + v * 4, 0.7 + v * 2); fill(n % 2 ? 'rgba(150,126,104,0.9)' : 'rgba(96,78,70,0.9)'); }
      for (const e of [-1, 1]) { const X = (x) => 200 + e * x, P = [[X(16 * t), 128], [X(24 * t + 4), 128 - 26 * t], [X(110 * t + 20), 128 - 84 * t], [X(620), 128 - 100 * t], [X(620), 330], [X(200 * t), 330]]; path(P); g.closePath(); const q = g.createLinearGradient(0, 40, 0, 290); q.addColorStop(0, '#3b78c2'); q.addColorStop(1, '#17386e'); g.fillStyle = q; g.fill(); g.save(); path(P); g.closePath(); g.clip(); for (let n = 0; n < 26; n++) { const u = n / 25, x0 = lerp(18, 200, u ** 1.4) * t + (n % 2) * 3, Q = []; for (let m = 0; m <= 8; m++) { const v = m / 8; Q.push([X(x0 + v * (26 + u * 120) + Math.sin(v * 6 + now * 1.8 + n) * 3), lerp(128 + u * 200, 128 - 90 * t + u * 20, v)]); } path(Q); ink(n % 3 ? '140,190,244' : '236,246,255', 0.6 * t, 1.1); } g.restore(); path(P.slice(0, 4)); ink('240,248,255', 0.95, 1.8); path([P[0], P[5]]); ink('240,248,255', 0.6, 1.2); }
      for (let n = 0; n < 70; n++) { const v = 1.15 - k * 1.5 + RND[n + 200] * 1.1; if (v < 0.02 || v > 1.1) continue; const y = lerp(134, 296, v ** 1.2), x = 200 + (RND[n + 300] - 0.5) * lerp(16, 210, v ** 1.2); folk(x, y, 1.4 + v * 3.4); } above(200, 0.7 * t, now);
    },
    kings({ s, now }) {
      // 河东两座城，两个王；一座接一座塌下去，光灭了
      day(0.12); T.far(150, 0.6); knoll(200, 116, 300, 196, { c: '#2c2f44', terr: 0 }); J.ground(190, '#2a2c3a', 0.6); [[96, 214, 0.62], [304, 214, 0.62]].forEach(([x, y, k], n) => { const v = ramp(s, 0.7 + n * 2.3, 2.9 + n * 2.3); J.tell(x, y, k, now, { lit: 0.8 * (1 - v * 1.6), ruin: v }); one(x, 236, FOE, 8.6, 1 - v, now); ring(x, 236, 15, FOE, 0.8 * (1 - v), 1.3); out(x, 236, 8, FOE, v); for (let m = 0; m < 8; m++) { const q = (now * 0.25 + RND[m + n * 9]) % 1; haze(x - 60 + m * 17, 192 - q * 40, 16 + q * 20, 10 + q * 12, 0.6 * Math.sin(Math.PI * q) * Math.sin(Math.PI * cl(v)), '190,160,140'); } }); for (let n = 0; n < 24; n++) folk(200 + (RND[n + 40] - 0.5) * 60, 246 + RND[n + 70] * 22, 3.4);
    },
    melt({ s, now }) {
      // 城里的人举着的矛像蜡一样软下来、弯到地上，光也缩小了；天上和地上都亮起同一片金光
      const t = ramp(s, 0.6, 4), k = ramp(s, 3.6, 7); sky(1 - 0.3 * k); above(200, 1.1 * k, now); haze(200, 40, 420, 120, 0.9 * k); J.ground(170, '#2a2636', 0.6); roofs(now, 0.35 * (1 - t), 170); J.ground(196, '#2f2938', 0.7); haze(200, 214, 460, 34, 1 * k); seg(L, 196, R, 196, GOLD, k, 2); for (let n = 0; n < 17; n++) { const x = -110 + n * 40 + RND[n] * 12, y = 224 + (n % 3) * 15, v = ramp(t, RND[n] * 0.4, 0.6 + RND[n] * 0.4), h = 46, P = []; for (let q = 0; q <= 1.001; q += 0.1) P.push([x + 9 + Math.sin(q * 2.6 * v) * h * 0.62 * v * (n % 2 ? 1 : -0.7) + 0, y + 10 - h * (q * (1 - v) + v * (Math.sin(q * 2.9) * 0.42))]); path(P); ink('206,130,96', 1, 2); const [a, b] = P.at(-1), [c, d] = P.at(-2); at(a, b, Math.atan2(b - d, a - c), () => { path([[0, -2.8], [10, 0], [0, 2.8]]); g.closePath(); fill('rgb(190,200,220)'); }); foe(x, y + v * 7, lerp(5.4, 3, v), 1 - v * 0.45); }
    },
    plea({ s, now }) {
      // 屋里的灯下：喇合身后，父亲、母亲、兄弟、姐妹一个个亮出来；对面是两个探子，上面有光
      J.room(now, { FY: 200, win: 60, view: () => sky(1) }); J.lamp(200, 104, now); box(186, 106, 30, 4, '#6a4e34', WOOD, 1, 1); J.mat(280, 244, 150); jar(372, 202, 34); const k = ramp(s, 2.6, 5); above(200, 0.7 * k, now); spy(92, 226, now); spy(116, 240, now + 1); rahab(190, 230, now, 9); motes(182, 226, 10, 62, Math.PI * 0.85, Math.PI * 1.15, now, 1 - ramp(s, 5, 6.4) * 0.4, { n: 16, flow: 0.16, c: RAHAB }); [[260, 218], [288, 226], [242, 250], [270, 248], [298, 252], [324, 236], [338, 254]].forEach(([x, y], n) => { const v = ramp(s, 0.4 + n * 0.55, 1.3 + n * 0.55); kin(n, x + (1 - v) * 26, y, now, v); });
    },
    vow({ s, now }) {
      // 一排矛压过来；两个探子的光走上前，挡在喇合一家前面，矛尖停住了
      const t = ramp(s, 0.4, 3), k = ramp(s, 2.6, 4.2); sky(0.8); brick(L, 120, R - L, 84, '#30283a'); seg(L, 120, R, 120, MUD, 1, 2); J.ground(204, '#2b2636', 0.6); haze(70, 210, 150, 90, 1.2, '150,30,34'); for (let n = 0; n < 7; n++) { const y = 192 + n * 11, x = lerp(-70, 66, t) - (n % 3) * 20 - k * 8; seg(x - 60, y - 4, x + 64, y, '206,130,96', 1, 2); path([[x + 64, y - 3.4], [x + 78, y + 0.6], [x + 64, y + 3.6]]); g.closePath(); fill('rgb(190,200,220)'); foe(x - 6, y + 4, 4.4); } const a = lerp(330, 186, t), b = lerp(346, 192, t); haze(196, 224, 80, 80, 0.9 * k, SPY); spy(a, 210, now, 8); spy(b, 244, now + 1, 8); rahab(272, 226, now, 9); [[306, 206], [330, 218], [300, 250], [326, 244], [352, 236], [350, 208], [368, 254]].forEach(([x, y], n) => kin(n, x, y, now));
    },
    rope({ s, now }) {
      // 从窗口放下一根绳子，两点光一个接一个顺着城墙下到地上
      const r = ramp(s, 0, 1.6); sky(1); moon(60, 50, 1); ridge(236, 96, { seed: 2.2, a: 0.9 }); side(now, { rope: r }); rahab(272, 150, now, 9); const P = (q) => q < 0.12 ? [lerp(258, 233, q / 0.12), 134] : [233 - Math.sin(((q - 0.12) / 0.88) * 1.5) * 13 - 3, lerp(134, 238, (q - 0.12) / 0.88)]; for (const e of [0, 1]) { const v = ramp(s, 1.4 + e * 2, 4.4 + e * 2), w = ramp(s, 4.4 + e * 2, 5.4 + e * 2); const [x, y] = v < 1 ? P(v) : [lerp(217, e ? 190 : 158, w), 238]; spy(v <= 0 ? 292 : x, v <= 0 ? 150 : y, now + e, 6.4); }
    },
    flee({ s, now }) {
      // 两点光往左边的山里跑，躲进山沟；远处右边，火把正往河那边去
      const t = ramp(s, 0, 6); sky(1); moon(322, 48, 1); T.nile(150, 160, now); J.ground(160, '#262b3a', 0.5); for (let n = 0; n < 5; n++) { const x = lerp(300, 372, t) + n * 14; torch(x, 170 - n, 0.5, now); foe(x - 3, 172 - n, 2.4); } const H = (x) => lerp(74, 238, cl((x + 40) / 300) ** 0.8) + Math.sin(x * 0.07) * 6; const Q = []; for (let x = L; x <= 270; x += 6) Q.push([x, x < -40 ? 74 + Math.sin(x * 0.03) * 12 : H(x)]); path([...Q, [270, 330], [L, 330]]); g.closePath(); fill('#3a3344'); path(Q); ink(MUD, 1, 1.5); for (let n = 0; n < 26; n++) { const x = -330 + n * 22; seg(x, H(x) + 8, x - 14, H(x) + 60 + RND[n] * 50, MUD, 0.28, 1); } J.ground(246, '#26303a', 0.5); city(330, 246, 0.8, now, { lit: 0.6, rahab: 1 }); path([[8, 172], [16, 156], [34, 152], [46, 140], [70, 150], [90, 168], [78, 172], [84, 188], [50, 184]]); g.closePath(); fill('#0b0d18'); ink(MUD, 1, 1.4); const P = curve([262, 238], [200, 262], [130, 222], [64, 196]); prints(P, t, SPY, 1.1, 0.05); for (const e of [0, 1]) { const [x, y] = P(cl(t * 1.06 - e * 0.07)); spy(x + e * 14, y - 5 + e * 5, now + e, 6); }
    },
    cord({ s, now }) {
      // 近看那扇窗：窗台上一团朱红色的线绳松开来，一头垂到墙外；城墙底下两点光仰着头说话
      const t = ramp(s, 1.6, 6); sky(1); brick(96, -60, R, 420, '#453848'); shape([[96, -80], [92, 60, 78, 320]]); ink(MUD, 1, 2); quad([[96, -80], [78, 320], [100, 320], [100, -80]], '#3a3044'); J.ground(262, '#26303a', 0.6); haze(236, 90, 130, 100, 1, '255,186,120'); box(172, 34, 132, 12, '#5c4028', WOOD, 1, 1.8); const q = g.createLinearGradient(0, 48, 0, 142); q.addColorStop(0, 'rgb(150,96,64)'); q.addColorStop(1, 'rgb(244,190,122)'); box(192, 46, 92, 96, q, MUD, 1, 1.6); rahab(262, 108, now, 10); box(168, 142, 140, 13, '#7a5636', '236,190,130', 1, 1.5);
      const N = 5 - Math.floor(t * 3); for (let n = 0; n < N; n++) { ell(222, 138 - n * 3.4, 17 - n, 5.2); ink('92,20,24', 1, 5); ell(222, 138 - n * 3.4, 17 - n, 5.2); ink(CORD, 1, 3.2); } const P = [[214, 138], [206, 142], [203, 150]]; for (let y = 156; y < lerp(158, 236, t); y += 6) P.push([202 + Math.sin(now * 1.1 + y * 0.04) * (y - 150) * 0.03, y]); path(P); ink('92,20,24', 1, 6); path(P); ink(CORD, 1, 3.8); for (const e of [0, 1]) spy(34 + e * 26, 248 - e * 5, now + e, 7.4); motes(58, 236, 14, 170, -0.95, -0.6, now, 1, { n: 26, flow: 0.12, c: SPY });
    },
    kin({ s, now }) {
      // 家里的人从街上一个个走进门来，聚到同一间屋里
      sky(1); ridge(236, 96, { seed: 2.2, a: 0.9 }); side(now, { door: 1, lit: 0.6 + 0.4 * ramp(s, 1, 5) }); rahab(266, 150, now, 8); [[290, 144], [312, 150], [330, 142], [300, 128], [322, 126], [344, 152], [364, 148]].forEach(([x, y], n) => { const v = ramp(s, 0.1 + n * 0.62, 2.4 + n * 0.62), Q = v < 0.55 ? [lerp(500, 402, v / 0.55), lerp(200, 156, v / 0.55)] : [lerp(402, x, (v - 0.55) / 0.45), lerp(156, y, (v - 0.55) / 0.45)]; kin(n, ...Q, now); }); spy(120, 238, now); spy(148, 242, now + 1);
    },
    tie({ s, now }) {
      // 从城外看整座城：天蒙蒙亮，一条朱红的绳从那扇窗垂下来，一直垂到城墙外
      const t = ramp(s, 0.6, 5); day(0.12 + 0.34 * t); ridge(150, 64, { seed: 1.2 }); J.ground(150, '#2b3040', 0.5); city(140, 250, 1.75, now, { lit: 0.5, rahab: 1, cord: t }); datePalm(376, 252, 1.05, now); for (const e of [0, 1]) spy(lerp(300, 420, t) + e * 22, 262 + e * 4, now + e, 6); prints((q) => [lerp(290, lerp(300, 420, t), q), 272], 1, SPY, 1.1, 0.09);
    },
    cave({ s, now }) {
      // 山洞里两点光；月亮来回三夜；山下的路上火把来来去去地找，最后往城里回去了
      const n = (s / 8) * 2.5, q = n % 1, v = Math.sin(Math.PI * cl(q)); sky(0.95); moon(lerp(110, 330, q), 112 - 62 * v, v * 0.98 + 0.02); T.far(170, 0.5); J.ground(176, '#262b3a', 0.5); { const A = []; for (let u = 0; u <= 1.001; u += 0.04) A.push([lerp(R, 96, u), 214 - Math.sin(u * 7) * 5]); path(A); ink('84,74,84', 1, 13); path(A); ink(MUD, 0.5, 1); } city(300, 200, 0.4, now, { lit: 0.6, rahab: 1, cord: 1 }); const back = ramp(s, 5.4, 7.8); for (let m = 0; m < 6; m++) { const x = lerp(210 + Math.sin(s * 1.5) * 70, 282, back) + m * 17 * (1 - back * 0.6); torch(x + 5, 220, 0.8 * (1 - back * 0.35), now); foe(x, 218, 4 * (1 - back * 0.35)); }
      const Q = []; for (let x = L; x <= 170; x += 6) Q.push([x, 78 + Math.max(0, x) ** 1.55 * 0.062 + Math.sin(x * 0.06) * 5]); path([...Q, [176, 330], [L, 330]]); g.closePath(); fill('#3d3546'); path(Q); ink(MUD, 1, 1.5); for (let m = 0; m < 14; m++) seg(-250 + m * 28, 120 + RND[m] * 30, -262 + m * 28, 190 + RND[m + 20] * 60, MUD, 0.25, 1); path([[-30, 240], [-22, 214], [-4, 206], [6, 190], [34, 184], [58, 172], [92, 186], [121, 208], [106, 216], [112, 240]]); g.closePath(); fill('#0a0c16'); ink(MUD, 1, 1.8); path([[-30, 240], [6, 232], [30, 238], [66, 230], [112, 240], [112, 252], [-30, 252]]); g.closePath(); fill('#54475a'); ink(MUD, 0.8, 1.2); for (const [x, y, k] of [[-34, 252, 0.7], [104, 250, 0.8], [88, 252, 0.5]]) J.boulder(x, y, k, x + 20); haze(62, 212, 44, 30, 0.7, SPY); spy(-2, 247, now, 7); spy(26, 253, now + 1, 7);
    },
    cross({ s, now }) {
      // 两点光下山、过河，从左岸到右岸，约书亚在帐棚前等着
      const t = ramp(s, 0, 5); day(0.35); ridge(150, 66, { seed: 1.2 }); J.ground(150, '#28363a', 0.5); jordan(now, { x: 190, w0: 18, w1: 56 }); camp(now, [[306, 180, 0.6], [386, 186, 0.66], [466, 180, 0.6]], { lit: 0.8 }); for (let n = 0; n < 9; n++) folk(290 + n * 17, 200 + (n % 2) * 7, 3); const P = curve([-10, 190], [80, 250], [170, 232], [292, 238]); prints(P, t, SPY, 1.2, 0.05); for (const e of [0, 1]) { const [x, y] = P(cl(t * 1.05 - e * 0.07)); spy(x, y - 5 + e * 8, now + e, 6.8); if (x > 146 && x < 236) for (let m = 1; m < 3; m++) { ell(x, y + e * 8, m * 9, m * 2.4, 0, 0.2, 2.9); ink(LAMP, 0.8, 1); } } joshua(338, 236, 9.6, now); motes(306, 234, 8, 40, -0.4, 0.2, now, ramp(s, 5, 6), { n: 12, flow: 0.2, c: SPY });
    },
    report({ s, now }) {
      // 三个人在东岸往西看：金光盖下来，盖住对岸整片地，那边的灯火一点点缩小
      const t = ramp(s, 0.6, 6); vista(now, { k: 0.18, lit: 0.9 * (1 - t * 0.85) }); haze(200, 120, 420, 90, 1.3 * t); above(200, t, now); for (let n = 0; n < 24; n++) { const x = -160 + n * 32 + RND[n] * 14, y = 150 + RND[n + 40] * 14; haze(x, y, 14, 9, 0.8 * (1 - t * 0.7), FOE); ell(x, y, 2.4 * (1 - t * 0.6), 2.4 * (1 - t * 0.6)); fill(`rgba(${FOE},${1 - t * 0.5})`); } joshua(196, 246, 10, now); spy(238, 240, now, 7); spy(262, 252, now + 1, 7); motes(236, 238, 8, 44, Math.PI * 0.8, Math.PI * 1.1, now, 1 - t * 0.6, { n: 14, flow: 0.16, c: SPY });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
