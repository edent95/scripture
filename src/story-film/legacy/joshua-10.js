// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《约书亚记》第 10 章故事版的画面：五个王攻打基遍，约书亚连夜赶到；太阳停住；五个王躲进山洞；南方一座城一座城被夺下。
// 光照 joshua-1.js，基遍人 GIBEON 橄榄绿。五个王 = 五点暗红加环；处死只画五点光灭成空圈，山洞只画洞口和石头。方向：东在右、西在左（基遍在东边山上，亚雅仑谷在西边低处）。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { FOE, GIBEON, MUD, STONE } from './joshua-1.js';
import { roughStones } from './joshua-4.js';
import { nineProps } from './joshua-9.js';

const RND = (() => { const r = seeded(1010); return Array.from({ length: 900 }, () => r()); })();

export const BEATS = [
  { at: '接连听到坏消息', set: 'news', dur: 7, p: {} },
  { at: '基遍不是小地方', set: 'big', dur: 7, p: {} },
  { at: '他派人去找另外四个王', set: 'send', dur: 7.5, p: {} },
  { at: '对着基遍安营', set: 'siege', dur: 7.5, p: {} },
  { at: '向约书亚求救', set: 'plea', dur: 7.5, p: {} },
  { at: '不要怕他们', set: 'word', dur: 6.5, p: {} },
  { at: '走了一整夜', set: 'night', dur: 8, p: {} },
  { at: '乱成一团', set: 'rout', dur: 7, p: {} },
  { at: '向他们扔下大石头', set: 'hail', dur: 7.5, p: {} },
  { at: '太阳啊，你停在基遍', set: 'call', dur: 7, p: { stop: 0 } },
  { at: '月亮也站住了', set: 'call', dur: 7, p: { stop: 1 } },
  { at: '没有急着落下', set: 'noon', dur: 8, p: {} },
  { at: '听了一个人的声音', set: 'voice', dur: 7, p: {} },
  { at: '那五个王逃跑了', set: 'cave', dur: 7, p: { shut: 0 } },
  { at: '把几块大石头滚到洞口', set: 'cave', dur: 7, p: { shut: 1 } },
  { at: '大军继续往前追', set: 'chase', dur: 7, p: {} },
  { at: '都平平安安地回到玛基大', set: 'home', dur: 7.5, p: {} },
  { at: '约书亚说：「打开洞口', set: 'open', dur: 7, p: {} },
  { at: '他叫军官们上前来', set: 'under', dur: 7, p: {} },
  { at: '挂在五棵树上', set: 'trees', dur: 8, p: {} },
  { at: '太阳快要落下的时候', set: 'sealed', dur: 8, p: {} },
  { at: '接着又去攻打立拿', set: 'libnah', dur: 7.5, p: {} },
  { at: '第二天就夺了城', set: 'lachish', dur: 7.5, p: {} },
  { at: '再上山到希伯仑', set: 'hebron', dur: 8, p: {} },
  { at: '约书亚夺下了整块地方', set: 'south', dur: 8, p: {} },
  { at: '约书亚一次就夺了这些王', set: 'back', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));
START.call = { stop: 0 }; START.cave = { shut: 0 };

/** 山洞、灭掉的城、一队兵、冰雹：第 11、12 章也用 */
export function tenProps(K) {
  const { g, at, ell, fill, ink, path, seg } = K;
  const J = nineProps(K), { T, boulder, fade, foe, folk, haze, knoll, out, shape, spear, tell } = J;
  const RED = { windows: ['240,110,84'] };
  /** 一条坡：从 (x0, y0) 到 (x1, y1) 的 S 形地面，下面填满；返回 H(x) */
  const slope = (x0, y0, x1, y1, c = '#24353c') => { const H = (x) => lerp(y0, y1, ease((x - x0) / (x1 - x0))), P = []; for (let x = L; x <= R; x += 6) P.push([x, H(x)]); path([...P, [R, 500], [L, 500]]); g.closePath(); fill(c); path(P); ink(PALE, 0.9, 1.3); for (let n = 1; n < 7; n++) { path(P.map(([x, y]) => [x, y + n * (7 + n * 2)])); ink(PALE, 0.12, 0.8); } return H; };
  const ice = (x, y, r, rot) => at(x, y, rot, () => { path([[-r, -r * 0.3], [-r * 0.4, -r], [r * 0.6, -r * 0.85], [r, 0], [r * 0.5, r * 0.9], [-r * 0.6, r * 0.8]]); g.closePath(); fill('#a9c4ea'); ink('244,250,255', 1, 1.2); seg(-r * 0.4, -r, 0, 0, '244,250,255', 0.7, 0.8); seg(0, 0, r * 0.5, r * 0.9, '90,120,170', 0.7, 0.8); });
  const MOUTH = () => { path([[142, 241], [146, 224], [158, 212], [160, 194], [176, 178], [190, 176], [204, 158], [222, 166], [238, 186], [256, 192], [262, 210], [274, 222], [280, 241], [244, 246], [190, 245]]); g.closePath(); };
  const PLUG = [[176, 243, 1.7], [252, 244, 1.75], [212, 246, 2], [186, 214, 1.5], [238, 214, 1.6], [214, 196, 1.3]];
  /** 玛基大的山洞：洞口在画面中间。shut 石头堵上几成；inside() 画在洞里；grass 石缝里的草 */
  const cave = (now, { shut = 0, inside = null, grass = 0 } = {}) => {
    T.far(140, 0.6); J.ground(150, '#2a3338', 0.5); const C = [[-60, 240], [-34, 206], [-8, 200], [8, 168], [44, 160], [58, 130], [96, 124], [112, 96], [150, 92], [168, 74], [214, 78], [232, 66], [268, 84], [290, 82], [312, 112], [344, 120], [358, 152], [396, 164], [412, 196], [446, 206], [470, 240]]; path(C); g.closePath(); fill('#3a3344'); path(C); ink(MUD, 1, 1.5);
    for (const P of [[[8, 168], [30, 176], [84, 170], [120, 180]], [[58, 130], [90, 140], [140, 134], [168, 142]], [[112, 96], [150, 108], [196, 102]], [[232, 66], [244, 98], [300, 108], [312, 112]], [[358, 152], [320, 164], [286, 158]], [[412, 196], [366, 204], [322, 196]], [[-34, 206], [20, 214], [70, 206], [122, 214]], [[96, 124], [104, 160]], [[168, 142], [160, 176]], [[286, 158], [300, 190]], [[70, 206], [64, 238]], [[322, 196], [334, 238]], [[196, 102], [206, 136]], [[300, 108], [290, 132]]]) { path(P); ink(MUD, 0.42, 1.1); } // 一面分层、裂开的石崖
    J.ground(239, '#2b2c36', 0.6); MOUTH(); fill('#070810'); ink(MUD, 1, 2.2); g.save(); MOUTH(); g.clip(); inside?.(); g.restore(); path([[142, 241], [146, 224], [158, 212], [160, 194], [176, 178], [190, 176], [204, 158]]); ink('255,220,180', 0.7, 1); for (const [x, y, k, n] of [[118, 246, 0.7, 3], [130, 252, 0.45, 5], [300, 246, 0.6, 7]]) boulder(x, y, k, n);
    PLUG.forEach(([x, y, k], n) => { const v = ramp(shut, n * 0.13, n * 0.13 + 0.32), x0 = (n % 2 ? 344 : 82) + (n - 2) * 13, y0 = 262 + (n % 3) * 7, X = lerp(x0, x, v), Y = lerp(y0, y, v) - Math.sin(Math.PI * v) * 6; at(X, Y - 12 * k, (1 - v) * (n % 2 ? 5 : -5), () => boulder(0, 12 * k, lerp(0.8, k, v), n)); });
    if (grass > 0.01) for (let n = 0; n < 60; n++) { const x = 128 + RND[n + 90] * 170, y = 242 + RND[n + 150] * 12, h = 15 * cl(grass * 1.5 - RND[n + 210] * 0.5); if (h > 0) for (const e of [-1, 0, 1]) seg(x, y, x + e * h * 0.4 + Math.sin(now + x) * 0.8, y - h, '150,206,160', 0.95, 1.2); }
  };
  /** 一座城的灯灭掉：d 0→1，城墙上守城的红光也灭了 */
  const falls = (x, y, k, now, d, n = 9) => { tell(x, y, k, now, { lit: 1 - d, open: cl(d * 2), ...RED }); haze(x, y - 46 * k, 120 * k, 66 * k, 0.9 * (1 - d), FOE); for (let m = 0; m < n; m++) { const X = x + ((m + 0.5) / n - 0.5) * 200 * k, Y = y - 72 * k - (m % 2) * 3 * k, q = cl(d * 1.6 - RND[m + 40] * 0.6); foe(X, Y, 4 * k + 1, 1 - q); out(X, Y, 4 * k + 1, FOE, q * 0.7); } };
  const host = (cx, cy, rx, ry, n, seed, arms = 4) => { for (let m = 0; m < n; m++) { const x = cx + (RND[(m + seed) % 900] - 0.5) * 2 * rx, y = cy + (RND[(m + seed + 130) % 900] - 0.5) * 2 * ry; if (m % arms === 0) spear(x + 6, y + 8, 28, 1, -0.12, PALE); folk(x, y, 3.9); } };
  return { ...J, RED, cave, falls, host, ice, slope };
}

const sets = (K) => {
  const { g, ell, fill, ink, moon, path, seg, sky } = K;
  const J = tenProps(K), { T, RED, above, boulder, camp, cave, chief, curve, day, elder, fade, falls, foe, folk, gib, gibeon, goatTent, haze, host, ice, joshua, knoll, land, oak, olive, out, prints, ridge, shape, slope, smoke, spear, sun, tell, tufts } = J, { gilgal } = roughStones(K, J);
  const five = (f) => { for (let n = 0; n < 5; n++) f(n); };
  return {
    news({ s, now }) {
      // 左边艾城只剩冒烟的土堆，右边基遍城下蓝白和橄榄绿的光站在一起；中间山上的耶路撒冷，王的光不安地抖
      const a = ramp(s, 0.4, 2.4), b = ramp(s, 2.6, 5); day(0.16); land(142, 0.7); knoll(200, 116, 150, 200, { terr: 4 }); J.ground(200, '#26333a'); fade(a, () => { tell(58, 190, 0.5, now, { lit: 0, ruin: 1 }); smoke(44, 170, 96, now, 0.8); smoke(78, 172, 76, now + 2, 0.7, 0.8); }); fade(b, () => { gibeon(346, 188, 0.52, now, { open: 1 }); haze(346, 208, 80, 34, 1, GIBEON); }); for (let n = 0; n < 12; n++) (n % 2 ? gib : folk)(306 + n * 7.4, 206 + (n % 3) * 6, 3.8, b);
      tell(200, 180, 0.74, now, { lit: 0.8, ...RED }); const k = ramp(s, 1, 6), j = Math.sin(now * 19) * 1.6 * k; chief(200 + j, 214, 9, now); for (const [q, x0, x1] of [[a, 82, 176], [b, 322, 224]]) for (let n = 0; n < 6; n++) { const u = (now * 0.25 + n / 6) % 1; ell(lerp(x0, x1, u), lerp(206, 214, u) - Math.sin(Math.PI * u) * 12, 1.9, 1.9); fill(`rgba(255,206,170,${q * Math.sin(Math.PI * u)})`); }
    },
    big({ s, now }) {
      // 基遍：高大的城，城上城下全是勇士的光和矛；旁边那座小城的土堆只到它的脚边
      const t = ramp(s, 0.2, 4.6), k = lerp(0.8, 1.42, t); day(0.26); land(150, 0.7); J.ground(180, '#26353a'); knoll(200, 164, 330, 224, { terr: 3 }); J.ground(222, '#26353a'); tell(28, 244, 0.42, now, { lit: 0, ruin: 1 }); smoke(28, 230, 50, now, 0.5, 0.6); gibeon(224, 222, k, now, { open: 0.9, lit: 1 }); haze(224, 130, 200, 90, 0.5 * t, GIBEON); for (let n = 0; n < 36; n++) { const v = ramp(s, 1.6 + RND[n] * 3, 2.6 + RND[n] * 3), top = n < 14, x = top ? 224 + (n - 6.5) * 15 * k : 96 + RND[n + 40] * 260, y = top ? 222 - 72 * k : 240 + RND[n + 80] * 34; if (top && Math.abs(n - 6.5) < 2.6) continue; if (n % 2 === 0) spear(x + 6, y + 9, 27, v, 0, '206,190,120'); gib(x, y, 4.2, v); }
    },
    send({ s, now }) {
      // 从中间的城放出四个送信的红光，沿四条路跑到四座城，城一座座亮
      day(0.14); land(118, 0.7); J.ground(128, '#263239'); knoll(300, 100, 130, 176, { terr: 4 }); knoll(70, 128, 120, 176, { terr: 3, c: '#273c50' }); const c = [212, 176]; [[306, 140, 0.4], [70, 160, 0.4], [104, 254, 0.5], [330, 250, 0.52]].forEach(([x, y, k], n) => { const P = curve(c, [lerp(c[0], x, 0.3), lerp(c[1], y, 0.6) + 14], [lerp(c[0], x, 0.7), y + 16], [x, y + 10]), t = ramp(s, 0.4 + n * 0.7, 3 + n * 0.7), on = ramp(s, 3 + n * 0.7, 3.8 + n * 0.7); prints(P, 1, STONE, 0.6, 0.05); prints(P, t, FOE, 1.1, 0.05); tell(x, y, k, now, { lit: on > 0.1 ? 1 : 0, ...RED }); haze(x, y - 34 * k, 100 * k, 50 * k, on, FOE); if (t < 0.99) foe(...P(t), 4.4); chief(x, y + 12, 6, now, on); }); tell(c[0], c[1], 0.6, now, { lit: 1, open: 1, ...RED }); chief(c[0], c[1] + 14, 8, now);
    },
    siege({ s, now }) {
      // 五支军队从四面围上来，山上的城被围在当中
      const t = ramp(s, 0.2, 5); day(0.2); land(146, 0.7); knoll(200, 104, 250, 226, { terr: 5 }); J.ground(222, '#26333a'); gibeon(200, 168, 0.78, now, { lit: 0.9 }); for (let n = 0; n < 10; n++) if (n !== 4 && n !== 5) gib(130 + n * 15.6, 112, 3.6); [[34, 196], [96, 240], [200, 256], [304, 240], [366, 196]].forEach(([x, y], n) => { const e = (x - 200) / 166, X = x + e * 190 * (1 - t), Y = y + (n === 2 ? 60 : 20) * (1 - t); goatTent(X + (e || 0.4) * 18, Y - 8, 0.4, now, { lit: 0.8 }); for (let m = 0; m < 13; m++) { const a = X + (RND[m + n * 13] - 0.5) * 74, b = Y + 4 + (RND[m + n * 13 + 70] - 0.5) * 24; if (m % 3 === 0) spear(a + 5, b + 7, 25, 0.95, -e * 0.3, '214,130,100'); foe(a, b, 3.8); } chief(X, Y + 2, 7, now); });
    },
    plea({ s, now }) {
      // 一点橄榄绿的光从被围的城里溜出来，沿着下山的长路跑到右边（东）的营地
      const t = ramp(s, 0.2, 5.6); sky(0.9); moon(250, 26, 1, 0); land(140, 0.6); const H = slope(60, 164, 330, 232); gibeon(48, 158, 0.52, now, { lit: 0.7 }); haze(48, 150, 110, 50, 0.8, FOE); for (let n = 0; n < 22; n++) foe(-24 + RND[n] * 150, 166 + RND[n + 30] * 18, 3.2); const P = (q) => { const x = lerp(70, 302, q); return [x, H(x) + 12]; }; prints(P, t, GIBEON, 1.1, 0.04); camp(now, [[352, 226, 0.7], [430, 230, 0.8], [386, 262, 0.92], [500, 250, 0.9]], { lit: 0.8 }); const [x, y] = P(t); gib(x, y - 4, 6.6); joshua(330, 246, 9, now); for (let n = 0; n < 7; n++) folk(340 + n * 12, 270 - (n % 2) * 6, 4);
    },
    word({ s, now }) {
      // 营地上空金光落下来；一支支矛从地上立起来
      const t = ramp(s, 0.2, 3), k = ramp(s, 1.8, 5.6); sky(0.8); ridge(150, 60, { seed: 1.2 }); T.earth(152, '#2a2c3a', PALE, 0.45); camp(now, [[-90, 180, 0.62], [20, 176, 0.56], [380, 178, 0.58], [488, 182, 0.64]], { lit: 0.6 }); above(200, t, now); haze(200, 214, 170, 70, 1.2 * t); joshua(200, 208, 10, now); for (let n = 0; n < 42; n++) { const a = RND[n] * Math.PI, r = 0.6 + RND[n + 50] * 0.55, x = 200 + Math.cos(a) * 180 * r, y = 224 + Math.sin(a) * 50 * r, v = ramp(k, RND[n + 100] * 0.6, RND[n + 100] * 0.6 + 0.4); if (n % 2 === 0) spear(x + 7, y + 9, 32, 1, lerp(1.5, 0, v), PALE); folk(x, y, 4.2); }
    },
    night({ s, now }) {
      // 月亮走过半个天；长长一队光从右下（吉甲）往左上（基遍）爬坡，天边渐渐发白
      const t = ramp(s, 0, 7.6); sky(1 - 0.4 * t); K.dawn(0.4 * ramp(s, 5, 8)); moon(lerp(310, 116, t), 24 + 40 * (2 * t - 1) ** 2, 1 - 0.5 * ramp(s, 6, 8), 0); T.far(150, 0.6); const H = (x) => 246 - 104 * ease((330 - x) / 360) + Math.sin(x * 0.05) * 4, Q = []; for (let x = L; x <= R; x += 6) Q.push([x, H(x)]); path([...Q, [R, 500], [L, 500]]); g.closePath(); fill('#262f40'); path(Q); ink(PALE, 0.95, 1.5); for (let n = 1; n < 6; n++) { path(Q.map(([x, y]) => [x, y + n * (8 + n * 2)])); ink(PALE, 0.12, 0.8); } for (const [x, k] of [[-50, 0.8], [150, 0.8], [352, 1], [250, 0.7]]) olive(x, H(x) + 8, k, now); const x0 = lerp(300, 74, t); prints((q) => { const X = lerp(440, x0, q); return [X, H(X) + 15]; }, 1, GOLD, 1, 0.026); for (let n = 44; n >= 0; n--) { const X = x0 + 16 + n * 7.6, Y = H(X) + 12 + (n % 3) * 5 - Math.abs(Math.sin(now * 4 + n)) * 1.6 * (t < 1 ? 1 : 0); if (n % 4 === 0) spear(X + 4, Y + 6, 25, 1, -0.1, PALE); folk(X, Y, 3.9); } joshua(x0, H(x0) + 10, 9, now);
    },
    rout({ s, now }) {
      // 天刚亮，五支军队转成一团乱，往左边下坡逃；以色列人从右边压过来，上面有金光
      const t = ramp(s, 0.2, 2.8), k = ramp(s, 2.6, 6.4); day(0.55); land(142, 0.7); knoll(320, 96, 200, 194, { terr: 5 }); J.ground(192, '#2b363c'); gibeon(318, 142, 0.5, now); above(210, t, now); for (let n = 0; n < 62; n++) { const c = n % 5, a = RND[n] * TAU + now * (c % 2 ? 1.5 : -1.3) * (0.5 + 0.5 * t), r = 10 + RND[n + 70] * 34, x = 100 + c * 38 + Math.cos(a) * r - k * (50 + RND[n + 140] * 90), y = 226 + (c % 2) * 14 + Math.sin(a) * r * 0.55, d = ramp(k, RND[n + 200] * 0.9, RND[n + 200] * 0.9 + 0.12) * (n % 3 ? 0 : 1); if (n % 3 === 0) spear(x + 4, y + 6, 24, 0.9 * (1 - d * 0.5), Math.sin(now * 2 + n) * 1.1 * t + d, '214,130,100'); foe(x, y, 3.9, 1 - d); out(x, y, 3.9, FOE, d); } five((n) => chief(128 + n * 28 - k * 116, 212 + (n % 2) * 34, 6.4, now)); const x = lerp(470, 280, t) - k * 70; host(x + 80, 232, 80, 30, 44, 300); joshua(x - 14, 230, 9.4, now);
    },
    hail({ s, now }) {
      // 长长的下坡路上，大块的冰从天上砸下来，坡上的红光一点点灭了；追的人停在坡顶
      const t = ramp(s, 0.4, 2); sky(0.4); K.clouds(0.9 * t + 0.1); const H = slope(20, 262, 370, 148, '#28343c'); for (let n = 0; n < 60; n++) { const x = 300 - RND[n] * 360 - ramp(s, 0, 7) * 30, y = H(x) + 6 + RND[n + 70] * 34, d = ramp(s, 1.4 + RND[n + 140] * 5, 1.8 + RND[n + 140] * 5) * (n % 5 ? 1 : 0); foe(x, y, 4, 1 - d); out(x, y, 4, FOE, d * 0.8); } for (let n = 0; n < 34; n++) { const q = (now * (0.75 + RND[n + 210] * 0.3) + RND[n + 240]) % 1, x = -110 + RND[n + 280] * 440, y1 = H(x) + 4 + RND[n + 320] * 34, y = lerp(-90, y1, q * q), r = 3.6 + RND[n + 360] * 5; fade(t, () => { for (const e of [-0.6, 0.6]) seg(x + e * r + 8, y - r - 12, x + e * r + 13, y - r - 12 - 14 * q, '200,220,250', 0.45, 0.9); ice(x, y, r * 1.25, q * 5 + n); }); } for (let n = 0; n < 36; n++) { const x = -60 + RND[n + 400] * 380; ice(x, H(x) + 8 + RND[n + 440] * 36, (3 + RND[n + 480] * 4) * ramp(s, 1.6 + RND[n + 520] * 4.6, 2 + RND[n + 520] * 4.6), n); } for (let n = 0; n < 14; n++) { const x = 366 + RND[n + 560] * 60; folk(x, H(x) + 6 + RND[n + 580] * 26, 4); } joshua(352, H(352) + 2, 8.6, now);
    },
    call({ s, now, p }) {
      // 右边（东）太阳在基遍上头，左边（西）月亮在山谷上头；约书亚的声音往上去。之后天上什么也不动了，地上的队伍照样在走
      const k = p.stop, u = k > 0.02 ? 1 : ramp(s, 0, 5.4), run = s * 9 + (k > 0.5 ? 60 : 0); day(0.72); const sx = lerp(372, 318, u), sy = lerp(110, 52, u), mx = lerp(120, 66, u), my = lerp(46, 86, u); if (k < 0.5) for (let n = 0; n < 11; n++) { const q = n / 10; ell(lerp(372, sx, q), lerp(110, sy, q), 1.4, 1.4); fill('rgba(255,226,160,0.8)'); ell(lerp(120, mx, q), lerp(46, my, q), 1.3, 1.3); fill('rgba(226,232,250,0.8)'); } haze(sx, sy, 120, 100, 0.8 + 0.7 * k); haze(mx, my, 80, 70, 1.1 * k, LAMP); sun(sx, sy, 17 + 9 * k, k > 0.5 ? 0 : now); g.save(); g.translate(mx, my); g.scale(1 + 0.5 * k, 1 + 0.5 * k); moon(0, 0, 0.95, 0); g.restore(); land(150, 0.8); knoll(326, 120, 170, 200, { terr: 5 }); knoll(-30, 138, 130, 206, { terr: 4, c: '#273c50' }); J.ground(200, '#2b393b'); gibeon(326, 164, 0.5, now, { lit: 0.4 }); joshua(200, 214, 10, now); if (k < 0.99) for (let n = 0; n < 16; n++) { const q = (now * 0.2 + n / 16) % 1, e = n % 2; ell(lerp(200, e ? sx : mx, q * 0.86), lerp(206, e ? sy : my, q * 0.86) - Math.sin(Math.PI * q) * 12, 2, 2); fill(`rgba(255,232,170,${Math.sin(Math.PI * q) * (1 - k)})`); } for (let n = 0; n < 40; n++) { const x = 480 - ((RND[n] * 600 + run) % 600), y = 242 + RND[n + 40] * 28; if (n % 5 === 0) spear(x + 5, y + 8, 26, 1, -0.12, PALE); folk(x, y, 3.8, k > 0.5 ? 1 : 0.8); } if (k > 0.02) for (let n = 0; n < 16; n++) { const x = 160 - RND[n + 90] * 210 - s * 5 * k, d = ramp(s, 1 + RND[n + 120] * 5, 1.6 + RND[n + 120] * 5) * (n % 2); foe(x, 234 + RND[n + 150] * 36, 3.8, k * (1 - d)); out(x, 234 + RND[n + 150] * 36, 3.8, FOE, k * d); }
    },
    noon({ s, now }) {
      // 太阳钉在天的正中；底下一整天的事都在走：红光逃，蓝白追，影子一动不动
      const t = ramp(s, 0, 7.4); day(0.86); haze(200, 44, 230, 130, 1.1); sun(200, 40, 20, 0); land(150, 0.7); knoll(40, 122, 160, 186, { terr: 4 }); knoll(380, 116, 170, 186, { terr: 4, c: '#273c50' }); J.ground(184, '#2f3e3c'); for (const [x, y, k] of [[56, 206, 1], [350, 210, 1.05], [208, 198, 0.8]]) { ell(x, y + 2, 26 * k, 5 * k); fill('rgba(8,14,20,0.6)'); olive(x, y, k, now); } for (let n = 0; n < 26; n++) { const q0 = 0.2 + RND[n + 30] * 0.7, d = ramp(t, q0, q0 + 0.1) * (n % 2), X = lerp(260, -110, d > 0 ? q0 : t) + RND[n] * 90; foe(X, 230 + RND[n + 60] * 40, 4, 1 - d); out(X, 230 + RND[n + 60] * 40, 4, FOE, d); } host(lerp(460, 214, t), 250, 90, 22, 40, 500); joshua(lerp(372, 126, t), 248, 9, now);
    },
    voice({ s, now }) {
      // 只有一点光站在山头上；它的声音细细一缕升上去，整片天的金光都朝它落下来
      const t = ramp(s, 0.4, 3), k = ramp(s, 2.6, 6.4); day(0.5); T.far(168, 0.7); J.ground(178, '#26343a', 0.5); knoll(200, 150, 190, 244, { terr: 5 }); J.ground(242, '#26343a'); for (let n = 0; n < 15; n++) { const u = (now * 0.24 + n / 15) % 1; ell(200 + Math.sin(u * 8 + n) * 5, 126 - u * 170, 2, 2); fill(`rgba(255,240,204,${t * Math.sin(Math.PI * u)})`); } haze(200, 20, 330, 190, 1.4 * k); above(120, k, now, -110); above(290, k, now + 3, -110); haze(200, 140, 90, 70, 1.2 * k); joshua(214, 142, 9.4, now); for (let n = 0; n < 46; n++) folk(-40 + RND[n] * 480, 254 + RND[n + 50] * 28, 3.6, 0.85);
    },
    cave({ s, now, p }) {
      // 五点红光一个跟一个钻进山洞；之后大石头滚过来，把洞口堵上，旁边留下看守的
      const on = p.shut > 0.001, t = on ? 1 : ramp(s, 0.2, 5.8), k = on ? ramp(s, 0.4, 5.4) : 0; day(0.4); const run = (inn) => five((n) => { const q = cl(t * 1.7 - n * 0.17), x = lerp(-40, [178, 200, 216, 238, 250][n], ease(q)), y = lerp(262, [232, 208, 234, 214, 236][n], ease(q)); if ((q > 0.72) === inn) inn ? foe(x, y, 5.4) : chief(x, y, lerp(7, 5.6, q), now); }); cave(now, { shut: k, inside: () => { haze(210, 226, 60, 30, 0.9 * (1 - k), FOE); run(true); } }); run(false); if (!on) prints((q) => [lerp(-60, 160, q), lerp(276, 246, q)], t, FOE, 1, 0.06); if (on) for (const [x, y, d] of [[96, 256, -1], [120, 268, -1], [318, 256, 1], [340, 268, 1]]) { const X = x + d * 160 * (1 - ramp(s, 0, 2.4)); spear(X + 7, y + 9, 36, 1, 0, PALE); folk(X, y, 5); }
    },
    chase({ s, now }) {
      // 平原上一片红光往左逃，只有几点赶进了城门，门关上；蓝白的光追到城下
      const t = ramp(s, 0, 5.4), c = ramp(s, 4.6, 6.2); day(0.46); J.plain(150, '#2c373b'); tell(76, 214, 0.94, now, { lit: 0.9, open: 1 - c, ...RED }); for (let n = 0; n < 40; n++) { const lucky = n % 7 === 0, q = cl(t * 1.3 - RND[n] * 0.3), x1 = lucky ? 76 : 130 + RND[n + 40] * 150, y1 = lucky ? 206 : 228 + RND[n + 80] * 46, x = lerp(330 + RND[n + 120] * 90, x1, q), y = lerp(236 + RND[n + 80] * 40, y1, q), d = lucky ? 0 : ramp(s, 2.4 + RND[n + 160] * 3, 3 + RND[n + 160] * 3); foe(x, y, 4, lucky ? 1 - ramp(q, 0.9, 1) : 1 - d); out(x, y, 4, FOE, d * 0.8); } five((n) => foe([0, 26, 126, 150, 168][n], 146, 4, c)); host(lerp(520, 316, t), 250, 90, 26, 46, 620, 3); tufts(196, 80, now, 40);
    },
    home({ s, now }) {
      // 傍晚：人从左右两边散散地回来，进到帐棚边，帐棚一顶顶亮起来
      const t = ramp(s, 0, 6.4); day(0.44 * (1 - t) + 0.08); ridge(150, 44, { seed: 4 }); T.earth(152, '#2b2c38', PALE, 0.45); const C = [[-110, 186, 0.7], [-10, 180, 0.62], [84, 186, 0.68], [180, 180, 0.62], [276, 186, 0.68], [370, 180, 0.62], [470, 186, 0.7], [30, 234, 0.95], [150, 242, 1], [276, 236, 0.96], [396, 242, 1]]; camp(now, C, { lit: (n) => ramp(s, 1.2 + n * 0.4, 2.4 + n * 0.4) }); for (let n = 0; n < 48; n++) { const [x, y, k] = C[n % 11], q = cl(t * 1.5 - RND[n] * 0.5), e = n % 2 ? 1 : -1; folk(lerp(200 + e * (230 + RND[n + 60] * 120), x + (RND[n + 120] - 0.5) * 60 * k, q), lerp(210 + RND[n + 180] * 60, y + 10 + RND[n + 240] * 8, q), 3.8); } joshua(212, 262, 9, now); if (t > 0.4) moon(330, 30, ramp(t, 0.4, 0.9), 0);
    },
    open({ s, now }) {
      // 石头滚开，五点暗下去的红光慢慢走到约书亚面前
      const k = 1 - ramp(s, 0.2, 3), t = ramp(s, 2.6, 6.4); day(0.5); const go = (inn) => five((n) => { const q = cl(t * 1.6 - n * 0.14), x = lerp([178, 200, 216, 238, 250][n], 128 + n * 36, q), y = lerp([232, 208, 234, 214, 236][n], 268 + (n % 2) * 6, q); if ((q < 0.3) === inn) inn ? foe(x, y, 5.4) : chief(x, y, 6, now, 0.8); }); cave(now, { shut: k, inside: () => { haze(210, 226, 60, 30, 0.9, FOE); go(true); } }); go(false); joshua(330, 246, 9.6, now); for (const [x, y] of [[352, 236], [360, 256], [378, 244], [62, 250], [44, 262], [70, 270]]) { spear(x + 6, y + 9, 32, 1, 0, PALE); elder(x, y, 5.6); }
    },
    under({ s, now }) {
      // 五点红光低低地贴着地，一点点暗下去；五个军官的光走上前，停在它们跟前；金光从约书亚那里漫开
      const t = ramp(s, 0.4, 3.4), k = ramp(s, 3.2, 6.4); day(0.46); land(150, 0.6); J.ground(168, '#2b363a'); above(200, k, now); haze(200, 196, 230, 80, 1.1 * k); five((n) => { const x = 82 + n * 59; haze(x, 264, 34, 12, 1.4, '6,8,18'); chief(x, 264, lerp(6.6, 4.4, t), now, 1 - 0.6 * t); elder(x + 7 + (1 - t) * (n < 2 ? -120 : 120), lerp(212, 236, t), 8.4); }); joshua(200, 196, 10, now); for (let n = 0; n < 50; n++) { const e = n % 2 ? 1 : -1, x = 200 + e * (50 + RND[n] * 220), y = 178 + RND[n + 60] * 26; folk(x, y, 3.8); if (n % 6 === 0) spear(x + 6, y + 8, 26, 1, 0, PALE); }
    },
    trees({ s, now }) {
      // 五棵树，树下五点红光一个一个灭成空圈；太阳往西边落下去
      const t = ramp(s, 0, 7.6); day(0.7 - 0.36 * t); sun(lerp(150, 40, t), lerp(50, 142, t), 16, now); T.far(152, 0.8); J.ground(156, '#262f36'); [44, 122, 200, 278, 356].forEach((x, n) => { oak(x, 236 + (n % 2) * 8, 0.86 + (n % 3) * 0.05, now); const d = ramp(s, 1 + n * 0.8, 1.9 + n * 0.8), y = 262 + (n % 2) * 6; chief(x + 24, y, 6.4, now, 1 - d); out(x + 24, y, 6.4, FOE, d); }); fade(0.4 * t, () => { g.fillStyle = '#0a0f20'; g.fillRect(L, -400, R - L, 1100); });
    },
    sealed({ s, now }) {
      // 太阳沉到山后，石头又堵上洞口；一年年过去，草从石缝里长出来，石头还在
      const k = ramp(s, 0.2, 3), y = ramp(s, 3.2, 7.4), v = 0.5 + 0.5 * Math.cos(y * TAU * 2); day(lerp(0.44 * (1 - k * 0.7), 0.2 + 0.3 * v, ramp(s, 3, 3.6))); if (s < 3.4) sun(24, lerp(104, 160, k), 14, now, 1 - ramp(s, 2.6, 3.4)); else if (s > 6) moon(56, 40, ramp(s, 6, 7.4), 0); cave(now, { shut: k, grass: y }); olive(338, 258, 1.1 * y + 0.01, now); for (const [a, b] of [[104, 256], [324, 262]]) folk(a, b, 5, 1 - ramp(s, 3, 4));
    },
    libnah({ s, now }) {
      // 右边一座城的灯灭了，队伍接着走到左边下一座城，那里的灯也灭了
      const a = ramp(s, 0.2, 2), t = ramp(s, 1.8, 4.6), b = ramp(s, 4.4, 6.8); day(0.34); J.plain(150, '#2a353a'); knoll(420, 118, 150, 184, { terr: 3 }); falls(306, 208, 0.74, now, a); falls(84, 196, 0.68, now, b); const P = curve([300, 236], [240, 262], [150, 256], [96, 226]); prints(P, t, LAMP, 1.2, 0.05); for (let n = 0; n < 40; n++) { const q = cl(t * 1.4 - RND[n] * 0.4), [x, y] = P(q), X = x + (RND[n + 50] - 0.5) * 70, Y = y + (RND[n + 100] - 0.5) * 26 + 8; if (n % 5 === 0) spear(X + 4, Y + 8, 25, 1, -0.1, PALE); folk(X, Y, 3.8); } const [x, y] = P(t); joshua(x, y, 8.6, now);
    },
    lachish({ s, now }) {
      // 又高又大的拉吉；天黑了又亮，第二天灯灭了；从右边赶来帮忙的一队红光也灭了
      const n0 = ramp(s, 0.4, 1.4) - ramp(s, 2, 3), a = ramp(s, 2.8, 4.4), t = ramp(s, 3.4, 5.4), b = ramp(s, 5.2, 7); day(0.42 * (1 - n0)); if (n0 > 0.05) moon(330, 30, n0, 0); if (s > 2.6) sun(lerp(420, 344, ramp(s, 2.6, 6)), lerp(120, 60, ramp(s, 2.6, 6)), 13, now, ramp(s, 2.6, 3.6)); land(150, 0.6); knoll(130, 138, 220, 214, { terr: 4 }); J.ground(212, '#29343a'); falls(136, 194, 1.16, now, a, 13); for (let n = 0; n < 34; n++) { const e = RND[n] * Math.PI, x = 136 + Math.cos(e) * 128, y = 224 + Math.sin(e) * 26 + RND[n + 40] * 12; if (n % 4 === 0) spear(x + 5, y + 8, 27, 1, 0, PALE); folk(x, y, 3.9); } joshua(196, 238, 9, now); const x0 = lerp(470, 296, t); for (let n = 0; n < 20; n++) { const x = x0 + RND[n + 80] * 90, y = 214 + RND[n + 110] * 56, d = cl(b * 1.5 - RND[n + 140] * 0.5); if (n % 4 === 0 && d < 0.5) spear(x + 4, y + 8, 25, 1 - d, 0.1, '214,130,100'); foe(x, y, 4, 1 - d); out(x, y, 4, FOE, d * 0.8); } chief(x0 - 4, 238, 7.4, now, 1 - b); out(x0 - 4, 238, 7.4, FOE, b);
    },
    hebron({ s, now }) {
      // 一条路从平地绕上高山，沿路三座城的灯依次灭掉
      const t = ramp(s, 0, 7.2); day(0.26); land(158, 0.6); knoll(232, 34, 250, 250, { terr: 8 }); J.ground(248, '#26333a'); const A = curve([10, 268], [150, 272], [340, 200], [236, 78]), B = curve([236, 78], [280, 90], [360, 130], [330, 184]), Q = (q) => q < 0.62 ? A(q / 0.62) : B((q - 0.62) / 0.38); path(Array.from({ length: 41 }, (_, n) => Q(n / 40))); ink('78,72,88', 1, 12); path(Array.from({ length: 41 }, (_, n) => Q(n / 40))); ink(GOLD, 0.3, 0.9); falls(60, 250, 0.52, now, ramp(s, 0.6, 1.8), 6); falls(232, 68, 0.56, now, ramp(s, 4, 5.2), 6); falls(344, 208, 0.5, now, ramp(s, 6.4, 7.6), 6); for (let n = 26; n >= 0; n--) { const q = lerp(0.08, 0.98, t) - n * 0.012; if (q < 0) continue; const [x, y] = Q(q); folk(x + (n % 3 - 1) * 6, y + (n % 2) * 6, 3.6); } const [x, y] = Q(lerp(0.08, 0.98, t)); joshua(x, y, 7.6, now);
    },
    south({ s, now }) {
      // 从左到右一整片：海边的低地、山坡、山地、干旱的南地；蓝白的灯一路铺过去
      const t = ramp(s, 0.2, 7); day(0.4); T.far(140, 0.6); g.fillStyle = '#1c3f70'; g.fillRect(L, 146, R - L, 300); for (let n = 0; n < 26; n++) { const x = L + RND[n] * 400, y = 152 + RND[n + 40] * 130; shape([[x - 9, y], [x, y - 3 + Math.sin(now + n), x + 9, y]]); ink(LAMP, 0.45, 1); } const H = (x) => x < 30 ? 238 - (x + 30) * 0.2 : x < 220 ? lerp(226, 108, ease((x - 30) / 190)) : lerp(108, 196, ease((x - 220) / 150)), P = [[-46, 330], [-30, 262]]; for (let x = -12; x <= R; x += 6) P.push([x, H(x) + Math.sin(x * 0.06) * 3]); path([...P, [R, 400]]); g.closePath(); { const q = g.createLinearGradient(0, 0, 400, 0); q.addColorStop(0, '#36503e'); q.addColorStop(0.45, '#263c4a'); q.addColorStop(0.72, '#3a3a40'); q.addColorStop(1, '#6a4e3c'); g.fillStyle = q; g.fill(); } path(P); ink('255,232,190', 0.95, 1.5); for (let r = 0; r < 5; r++) for (let n = 0; n < 11; n++) { const x = 118 + n * 18 + r * 4, y = H(x) + 14 + r * 14; if (y < 236) seg(x, y, x + 11, y - 1, STONE, 0.5, 1.6); } for (let n = 0; n < 12; n++) { const x = 316 + RND[n + 100] * 260, y = H(x) + 18 + RND[n + 120] * 66; path([[x, y], [x + 8, y + 5], [x + 15, y + 1], [x + 26, y + 7]]); ink('240,190,140', 0.75, 1.2); }
      [[24, 250, 0.3], [92, 212, 0.34], [214, 122, 0.4], [300, 176, 0.32], [150, 262, 0.4], [372, 232, 0.34]].forEach(([x, y, k]) => tell(x, y, k, now, { lit: 0 })); for (let n = 0; n < 70; n++) { const x = -10 + RND[n + 200] * 430, y = H(x) + 14 + RND[n + 280] * 74, v = ramp(t, x / 460, x / 460 + 0.14); folk(x, Math.min(286, y), 3.6, v); } const x = lerp(10, 366, t); joshua(x, H(x) + 6, 8.4, now);
    },
    back({ s, now }) {
      // 队伍从左边的山上下来，回到吉甲的十二块石头跟前；金光照着
      const t = ramp(s, 0, 6), k = ramp(s, 3.6, 7); day(0.24); above(200, k, now); gilgal(now, { jer: 0, lit: 0.8 }); haze(200, 214, 130, 60, 1.1 * k); for (let n = 0; n < 44; n++) { const q = cl(t * 1.5 - (n % 22) * 0.024), a = RND[n] * TAU, r = Math.sqrt(RND[n + 50]); folk(lerp(-90 - RND[n + 100] * 60, 204 + Math.cos(a) * r * 150, q), lerp(262, 262 + Math.sin(a) * r * 22, q), 3.8); } joshua(lerp(-50, 200, t), lerp(262, 236, t), 9.4, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
