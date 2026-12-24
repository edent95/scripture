// 《撒母耳记下》第 12 章故事版的画面：小母羊羔的比喻，「你就是那个人」，孩子病死，所罗门出生，拉巴城被攻取。
// 光：大卫 金加王冠，拿单 = 暖白金外面一圈细光，拔示巴 淡粉，孩子 = 一点很小的浅金；比喻里的富人 = 琥珀色，穷人 = 灰蓝，行路的人 = 浅绿。乌利亚只剩陶土色的一圈（第 11 章来的）。
// 上帝不画样子，只有从上面来的金光。「你就是那个人」这一刻，富人的光正好落在大卫身上，然后两人之间什么都不动。孩子病和死只画那一点光越来越弱、灭掉。
// 方位：大卫家里的几刻，大卫在左；拉巴城在右。
import { GOLD, L, LAMP, R, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { FOE } from './1samuel-1.js';
import { STONE, WOOD } from './1samuel-5.js';
import { SAUL } from './1samuel-10.js';
import { BATHSHEBA, HEIR, JOAB, NATHAN, URIAH } from './2samuel-7.js';
import { palace } from './2samuel-11.js';

const RICH = '236,170,70', POOR = '150,170,214', GUEST = '180,220,170', IRON = '206,216,240', OIL = '255,214,120';
const RND = (() => { const r = seeded(2912); return Array.from({ length: 900 }, () => r()); })();

export const BEATS = [
  { at: '在一座城里有两个人', set: 'two', dur: 7, p: {} },
  { at: '只有一只小母羊羔', set: 'one', dur: 7, p: {} },
  { at: '睡在他怀里', set: 'daughter', dur: 7.5, p: {} },
  { at: '那个穷人的羊羔取了去', set: 'took', dur: 7.5, p: {} },
  { at: '做这事的人是该死的人', set: 'wrath', dur: 6.5, p: {} },
  { at: '你就是那个人', set: 'you', dur: 7, p: {} },
  { at: '把你从扫罗手里救出来', set: 'gave', dur: 8, p: {} },
  { at: '你用刀杀了赫人乌利亚', set: 'struck', dur: 7.5, p: {} },
  { at: '刀剑必永远不离开你的家', set: 'house', dur: 7.5, p: {} },
  { at: '你是暗地里做的', set: 'sun', dur: 7.5, p: {} },
  { at: '我对耶和华犯了罪', set: 'sinned', dur: 7, p: {} },
  { at: '把你的罪移走了', set: 'away', dur: 7.5, p: {} },
  { at: '孩子病得很重', set: 'ill', dur: 7.5, p: {} },
  { at: '整夜躺在地上', set: 'ground', dur: 8, p: {} },
  { at: '到了第七天', set: 'seventh', dur: 7, p: {} },
  { at: '他们在低声说话', set: 'whisper', dur: 7, p: {} },
  { at: '大卫就从地上起来', set: 'rose', dur: 8, p: {} },
  { at: '你倒起来吃饭', set: 'ate', dur: 7, p: {} },
  { at: '我要往他那里去', set: 'go', dur: 8, p: {} },
  { at: '起名叫所罗门', set: 'solomon', dur: 7, p: {} },
  { at: '起名叫耶底底亚', set: 'loved', dur: 7, p: {} },
  { at: '也攻取了水城', set: 'waters', dur: 7.5, p: {} },
  { at: '免得这城以约押的名字称呼', set: 'come', dur: 7, p: {} },
  { at: '那城的王有一顶金冠冕', set: 'crown', dur: 7.5, p: {} },
  { at: '放在锯子、铁耙和铁斧那里', set: 'tools', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, ink, path, ring, seg, sky, jar } = K;
  const Z = palace(K), { above, arkTent, basin, bath, bowl, box, cam, cedar, cedarRoom, city, crown, curve, dav, day, dots, fade, foe, folk, gone, haze, house, land, loaf, lord, man, mat, nathan, olive, one, out, ph, prints, road, room, sack, say, seat, shape, sheep, smoke, spear, stones, sword, table, tears, troop } = Z;
  /** 很小的一点浅金：孩子。life 还剩几成 */
  const child = (x, y, now, life = 1, r = 5.5) => { const w = life * (1 + (1 - life) * 0.22 * Math.sin(now * 3.1)); haze(x, y, 44 * w, 34 * w, 0.9 * w, HEIR); one(x, y, HEIR, r * (0.55 + 0.45 * life), cl(w), now); };
  const dead = (x, y, r = 5.5, a = 1) => { ring(x, y, r, HEIR, 0.9 * a, 1.4); };
  /** 比喻里的城：左边富人的大院子，右边穷人的一间小屋 */
  const parable = (now, { lit = 1 } = {}) => { day(0.4); land(158); house(96, 206, 1.45, now, { stair: 0, lit }); for (const [x, y] of [[24, 172], [168, 170]]) house(x, y, 0.5, now, { stair: 0, lit: 0.7 * lit }); house(330, 200, 0.56, now, { stair: 0, lit: 0.6 }); };
  const FLOCK = Array.from({ length: 17 }, (_, n) => [18 + (n % 6) * 28 + RND[n] * 12, 224 + Math.floor(n / 6) * 19 + RND[n + 20] * 7, 0.46 + Math.floor(n / 6) * 0.06]);
  const flock = (now, a = 1) => fade(a, () => FLOCK.forEach(([x, y, k], n) => sheep(x, y, k, n, n % 3 ? 0.3 : 1)));
  /** 两个人面对面的那间屋子 */
  const hall = (now, dark = 0) => { cedarRoom(now, { lampX: 200, dark }); seat(100, 254, 1.5); };
  /** 装油的角 */
  const horn = (x, y, k, rot) => at(x, y, rot, () => { g.scale(k, k); shape([[0, 0], [-16, -14, -14, -34], [-8, -50, 8, -54], [2, -38, 6, -22], [8, -8, 0, 0]]); g.closePath(); fill('#6d5230'); ink(GOLD, 1, 1.6); for (const v of [12, 22, 32]) seg(-13, -v, 5, -v - 3, GOLD, 0.45, 1); });
  const sunDisc = (x, y, r, a) => { haze(x, y, r * 7, r * 6, 1.2 * a, '255,206,130'); ell(x, y, r, r); fill(`rgba(255,226,160,${a})`); };
  return {
    two({ now, s }) {
      const t = ramp(s, 0.4, 2.6), k = ramp(s, 2.2, 5.6); parable(now); fade(1 - t, () => cedarRoom(now, { lampX: 200 })); fade(1 - t, () => { seat(100, 254, 1.5); dav(100, 196, 14, now); }); haze(96, 210, 130, 70, 0.8 * k, RICH); nathan(lerp(270, 212, t), lerp(226, 254, t), lerp(13, 9, t), now); man(96, 228, RICH, 12.5, now, k); man(330, 218, POOR, 8, now, k); // 拿单讲一个故事，屋子化开，看见那座城
    },
    one({ now, s }) {
      const t = ramp(s, 0, 2.6), k = ramp(s, 2.6, 5.6); parable(now); flock(now, t); man(168, 214, RICH, 11, now); man(318, 224, POOR, 9, now); haze(346, 236, 50, 36, 1.1 * k); sheep(lerp(384, 346, k), 246, 0.6, 3, 0, now);
    },
    daughter({ now, s }) {
      const t = ramp(s, 0.4, 3), k = ramp(s, 3.2, 6.6); cam(1.25, 200, 214, 200, () => { room(now, { FY: 196 }); Z.lamp(92, 186, now, 0.9); mat(206, 262, 104, 1); haze(210, 236, 110, 60, 1); for (const [x, y] of [[122, 244], [146, 256], [318, 246]]) one(x, y, POOR, 6, 0.9, now); man(lerp(196, 216, k), 226, POOR, 12, now); sheep(lerp(246, 232, k), lerp(256, 254, k), 0.92, 2, t * (1 - k)); bowl(284, 263, 1, 1, 1); haze(236, 244, 50, 34, 0.9 * k); }); // 羊羔吃他碗里的，挨着他睡
    },
    took({ now, s }) {
      const t = ramp(s, 0, 2), k = ramp(s, 2, 6.6), P = curve([338, 246], [290, 268], [230, 262], [176, 246]), [x, y] = P(k); parable(now); flock(now); man(lerp(-20, 64, t), 216, GUEST, 9, now); man(120, 212, RICH, 11.5, now); man(334, 222, POOR, 9, now, 1 - 0.45 * k); prints(P, k, STONE, 1, 0.08); one(x + 16, y - 14, RICH, 6, cl(k * 6), now); sheep(x, y, 0.6, 3, 0); haze(x, y - 8, 40, 30, 0.9); tears(334, 230, 254, now, ramp(s, 4.6, 6.4));
    },
    wrath({ now, s }) {
      const t = ramp(s, 0.4, 3); cedarRoom(now, { lampX: 330 }); seat(100, 254, 1.5); haze(100, 196, 60 + 90 * t + 8 * Math.sin(now * 6) * t, 50 + 60 * t, 1 * t, FOE); for (let n = 0; n < 3; n++) { const q = (now * 0.5 + n / 3) % 1; ring(100, 196, 24 + q * 60, '255,130,90', 0.7 * (1 - q) * t, 2); } dav(100, lerp(196, 186, t), 14 + 3 * t, now); nathan(284, 222, 13, now); man(216, 120, RICH, 11, now); sheep(248, 130, 0.6, 3, 0); dots((q) => [lerp(126, 200, q), lerp(174, 128, q)], t, FOE, 8, 2.3); // 他的怒气冲着故事里那个富人
    },
    you({ now, s }) {
      const t = ramp(s, 0.2, 2.6); cedarRoom(now, { lampX: 330, dark: 0.7 }); seat(100, 254, 1.5); haze(100, 196, 90, 70, 0.5); one(284, 222, NATHAN, 13, 1, 0); ring(284, 222, 20.8, NATHAN, 0.75, 1.1); const x = lerp(216, 100, t), y = lerp(120, 196, t); one(100, 196, GOLD, 14, 1, 0); haze(x, y, lerp(56, 90, t), lerp(46, 74, t), 1, RICH); one(x, y, RICH, lerp(11, 14, t), 1, 0); crown(100, 196 - 16.8, 14 / 8.5, 1); sheep(lerp(248, 152, t), lerp(130, 250, t), lerp(0.6, 0.8, t), 3, 0); // 故事里那个富人的光落在大卫身上，变成他自己的颜色，羊羔站在他跟前；然后什么都不动
    },
    gave({ now, s }) {
      const a = ramp(s, 0.2, 1.8), b = ramp(s, 1.8, 4), c = ramp(s, 4, 6.8); sky(0.9); land(170); above(200, 0.7 + 0.5 * c, now, 0); city(314, 216, 0.5, now, { lit: c, glow: c }); horn(84, 176, 0.9, 2.3 - 0.25 * a); for (let n = 0; n < 5; n++) { const q = (now * 0.6 + n / 5) % 1; ell(72, lerp(182, 212, q), 2, 3.6); fill(`rgba(${OIL},${a * (1 - q * 0.4)})`); } one(70, 222, GOLD, 8, a, now); haze(70, 220, 40, 34, a); if (b > 0) dots((q) => [lerp(82, 124, q), 238], b, GOLD, 5, 1.6); fade(b, () => { man(150, 214, SAUL, 11, now); crown(150, 214 - 13.2, 11 / 8.5, 1); spear(166, 240, 52, 1, 0.5); dots(curve([120, 238], [160, 276], [196, 262], [216, 240]), b, GOLD, 9, 1.9); one(222, 234, GOLD, 9, b, now); }); fade(c, () => dav(314, 236, 12, now));
    },
    struck({ now, s }) {
      const t = ramp(s, 0.4, 3), k = ramp(s, 3, 6.4); sky(1); land(168); g.fillStyle = `rgba(6,8,20,${0.35})`; g.fillRect(L, -400, R - L, 1100); haze(286, 206, 100, 70, 0.9 * t, URIAH); gone(286, 222, 13, 1); sword(286, lerp(150, 214, t), 1.6, 0); dav(92, 208, 14, now, { a: 1 - 0.25 * k }); bath(lerp(250, 130, k), lerp(236, 226, k), 10, now, k); dots((q) => [lerp(114, 268, q), 214 - Math.sin(q * Math.PI) * 26], t, FOE, 10, 2.3); prints((q) => [lerp(256, 140, q), 250 - q * 8], k, BATHSHEBA, 1, 0.08); above(200, 0.45, now, 0);
    },
    house({ now, s }) {
      const t = ramp(s, 0.4, 3), k = ramp(s, 2.6, 6.6); sky(1); land(170); cedar(200, 214, 1.25, now, { lit: 1 - 0.7 * k, stair: 0 }); dav(200, 202, 11, now, { a: 1 - 0.3 * k }); for (let n = 0; n < 8; n++) { const e = n < 4 ? -1 : 1, m = n % 4; one(200 + e * (lerp(26, 52, k) + m * lerp(20, 34, k)), 236 + (m % 2) * 13, HEIR, 6.4, 1 - 0.35 * k, now); } sword(200, lerp(120, 262, t), 1.75, 0); haze(200, 220, 60, 70, 0.7 * t, FOE); // 刀剑立在一家人中间，不走
    },
    sun({ now, s }) {
      const t = ramp(s, 1.4, 6); sky(1 - t); if (t > 0.02) fade(t, () => day(1)); land(166); sunDisc(262, lerp(196, 84, t), 21, t); g.fillStyle = '#16203e'; g.fillRect(L, 166, R - L, 400); land(166); cedar(70, 214, 0.62, now, { lit: 0.3 + 0.3 * t, stair: 0 }); for (let n = 0; n < 46; n++) { const x = 146 + (n % 12) * 22 + RND[n] * 13, y = 196 + Math.floor(n / 12) * 20 + RND[n + 60] * 9; one(x, y, LAMP, 4.6, 0.15 + 0.85 * cl(t * 1.6 - RND[n + 120] * 0.5), now); } dav(44, 232, 11, now, { a: 0.5 + 0.5 * t }); bath(72, 238, 9, now, 0.35 + 0.65 * t); gone(104, 246, 8, 0.3 + 0.7 * t); // 屋角暗地里的，太阳一出来全以色列都看见
    },
    sinned({ now, s }) {
      const t = ramp(s, 0.4, 3.6); hall(now, 0.4); dav(lerp(100, 164, t), lerp(196, 252, t), lerp(14, 10.5, t), now, { a: lerp(1, 0.75, t), king: 1 - t }); fade(t, () => { crown(100, 206, 1.6, 1); }); nathan(284, 222, 13, now); { const X = lerp(100, 164, t), Y = lerp(196, 252, t); haze(X, Y, 70, 50, 0.9, RICH); one(X, Y, RICH, lerp(14, 10.5, t), 1, now); } // 冠放在座上，他自己到了地上
    },
    away({ now, s }) {
      const t = ramp(s, 1, 6); hall(now, 0.2); above(190, 0.9 * t, now, 0); crown(100, 206, 1.6, 1); dav(164, lerp(252, 240, t), lerp(10.5, 13, t), now, { a: lerp(0.75, 1, t), king: 0 }); nathan(284, 222, 13, now); const x = lerp(164, 372, t), y = lerp(252, 74, t), a = 1 - ramp(t, 0.55, 1); haze(x, y, 70, 50, 0.9 * a, RICH); one(x, y, RICH, 10.5, a, now); // 罪的颜色从他身上离开，越来越远，不见了
    },
    ill({ now, s }) {
      const t = ramp(s, 0.4, 6.4); cedarRoom(now, { door: 338, open: 0.6, lampX: 60, dark: 0.3 }); nathan(lerp(300, 346, t), lerp(224, 192, t), lerp(12, 9, t), now, 1 - 0.6 * t); mat(176, 254, 80, 1); child(176, 244, now, lerp(1, 0.38, t), 7); bath(122, 226, 11, now); dav(222, 218, 12.5, now);
    },
    ground({ now, s }) {
      const t = s / 7, k = ramp(s, 0.4, 5); cedarRoom(now, { win: 320, view: () => { sky(1); K.moon(lerp(296, 344, (t * 3) % 1), 96, 0.9); }, lampX: 60, dark: 0.35 }); mat(330, 250, 48, 1); child(330, 242, now, lerp(0.45, 0.25, t), 6); dav(166, 254, 11.5, now, { king: 0, a: 0.9 }); [[104, 214], [130, 206], [204, 208], [230, 218]].forEach(([x, y], n) => { const q = Math.sin(Math.PI * cl(t * 1.8 - 0.3 - n * 0.08)); one(lerp(x, lerp(x, 166, 0.35), q), y + q * 16, LAMP, 8, 1, now); }); loaf(66, 262, 10); loaf(78, 258, 9); bowl(98, 264, 0.9, 1, 1); for (let n = 0; n < 7; n++) { const a = cl(k * 7 - n); seg(262 + n * 9, 60, 262 + n * 9, 60 - 12 * a, STONE, a, 2.4); } dots((q) => [166, lerp(236, 60, q)], ramp(s, 1, 5), GOLD, 13, 1.7); // 墙上一天划一道；人来扶他，他不起来
    },
    seventh({ now, s }) {
      const t = ramp(s, 0.6, 3.6); cam(1.65, 226, 232, 196, () => { cedarRoom(now, { dark: 0.4 + 0.25 * t }); mat(250, 250, 70, 1); child(250, 240, now, 0.3 * (1 - t), 7); dead(250, 240, 8, t); haze(250, 240, 34, 26, 0.35 * t, HEIR); bath(194, 224, 11, now, 0.9); g.save(); g.translate(192, 232); g.scale(1.3, 1.3); tears(0, 0, 22, now, ramp(s, 3.6, 5.4)); g.restore(); one(312, 226, LAMP, 7, 0.8, now); });
    },
    whisper({ now, s }) {
      const t = ramp(s, 0.4, 2.6), k = ramp(s, 3, 6); cedarRoom(now, { door: 330, open: 0.6, lampX: 200, dark: 0.3 }); const Q = [[262, 222], [286, 212], [288, 236], [312, 224]]; Q.forEach(([x, y], n) => { one(x, y, LAMP, 8, 1, now); if (n % 2 === 0) say(x + 2, y - 2, 0, now + n, LAMP, 0.9 * t, 18, 8); }); dav(110, lerp(254, 238, k), 11.5, now, { king: 0, a: 0.9 }); dots((q) => [lerp(130, 246, q), lerp(238, 226, q)], k, GOLD, 9, 2); dead(330, 180, 6, 0.9);
    },
    rose({ now, s }) {
      const t = ramp(s, 0.2, 2.4), k = ramp(s, 2.8, 7); day(0.5); land(168); const x = lerp(lerp(38, 96, t), 262, k), y = lerp(lerp(256, 226, t), 244, k); basin(56, 226, 0.75, now); jar(104, 252, 24, 1); for (let n = 0; n < 3; n++) { box(124 + n, 246 - n * 7, 40 - n * 2, 6.4, n % 2 ? '#5a6694' : '#4c5884', LAMP, 1, 1.1); } arkTent(312, 226, 1.05, now); above(312, 0.8 * k, now, 0); prints((q) => [lerp(110, 250, q), 262], k, GOLD, 1.1, 0.09); dav(x, y, lerp(10.5, 12.5, t), now, { king: 0 }); // 水、油、干净的衣服，然后往耶和华的帐幕去
    },
    ate({ now, s }) {
      const t = ramp(s, 0.4, 3); cedarRoom(now, { lampX: 60 }); table(150, 240, 104, now, 6); dav(150, 190, 14, now); one(lerp(150, 132, t), lerp(228, 208, t), '236,190,120', 3.6, 1 - 0.6 * t, now); [[290, 218], [318, 206], [330, 232], [356, 220]].forEach(([x, y], n) => { one(x, y, LAMP, 8, 1, now); if (n < 2) say(x - 6, y, Math.PI, now + n * 0.6, LAMP, ramp(s, 1.4, 3.6), 46, 12); }); dead(376, 250, 6, 0.8);
    },
    go({ now, s }) {
      const t = ramp(s, 0.4, 3), k = ramp(s, 2.4, 7), P = curve([84, 236], [190, 270], [230, 200], [322, 146]); sky(1); land(190); Z.hill(330, 150, 150, 226, '#1c2746'); road(P, 16, 5, 0.6); haze(326, 138, 50, 38, 0.9 * t, HEIR); one(326, 138, HEIR, 5, t, now); prints(P, k, GOLD, 1, 0.05); dav(66, 224, 13, now); const [x, y] = P(k * 0.62); one(x, y - 6, GOLD, 6, 0.5 * cl(k * 5), now); // 路只往那一头去：脚印向着孩子，没有回来的
    },
    solomon({ now, s }) {
      const t = ramp(s, 0.6, 4); cedarRoom(now, { win: 320, view: () => { sky(0.5); g.fillStyle = `rgba(255,190,120,${0.35 * t})`; g.fillRect(290, 60, 60, 80); }, lampX: 60 }); mat(200, 256, 96, 1); dav(150, 218, 13.5, now); bath(248, 222, 12, now); child(200, 240, now, t, 7.5); haze(200, 236, 90, 60, 0.8 * t);
    },
    loved({ now, s }) {
      const t = ramp(s, 0.4, 3), k = ramp(s, 2.6, 6); cedarRoom(now, { door: 346, open: 0.7, lampX: 40 }); above(180, 1.15 * k, now, 0); mat(180, 256, 96, 1); dav(130, 218, 12.5, now); bath(228, 222, 11, now); child(180, 240, now, 1, lerp(7, 9.5, k)); nathan(lerp(346, 296, t), lerp(196, 226, t), 12, now); dots((q) => [lerp(280, 194, q), lerp(222, 236, q) - Math.sin(q * Math.PI) * 26], ramp(s, 2, 4.4), '255,236,190', 9, 2); // 这个孩子叫「耶和华所爱的」
    },
    waters({ now, s }) {
      const t = ramp(s, 0.4, 4.6), k = ramp(s, 4, 7); day(0.5); land(150); ph.town(244, 172, 0.72, now, { lit: 0.7, gate: 0.2 }); shape([[196, 214], [230, 206, 268, 212], [290, 224, 262, 238], [220, 246, 190, 234], [180, 224, 196, 214]]); g.closePath(); fill('#2a5f90'); ink('170,214,244', 1, 1.3); for (let n = 0; n < 5; n++) { const q = (now * 0.2 + n / 5) % 1; seg(204 + n * 13, 218 + (n % 3) * 7, 214 + n * 13, 218 + (n % 3) * 7, '200,230,250', 0.8 * (1 - q), 1.2); } stones(160, 190, 234, 5, 10, 20); stones(280, 312, 234, 5, 10, 60); troop(lerp(20, 120, t), 246, 90, 44, 16, { lean: 0.2, seed: 300 }); for (let n = 0; n < 9; n++) { const a = ramp(t, 0.4 + n * 0.06, 0.6 + n * 0.06); folk(lerp(140, 182 + n * 14, a), lerp(246, 254 + (n % 2) * 9, a), 5); } for (let n = 0; n < 5; n++) foe(200 + n * 17, lerp(200, 184, t), 5, 1 - t); man(lerp(60, 150, t), 218, JOAB, 11.5, now); one(lerp(130, -20, k), 238, LAMP, 6.6, k > 0 ? 1 : 0, now); prints((q) => [lerp(130, 0, q), 252], k, LAMP, 1, 0.1);
    },
    come({ now, s }) {
      const t = ramp(s, 0.2, 4), k = ramp(s, 3.6, 6.2); day(0.6); land(156); ph.town(276, 206, 1.0, now, { lit: 0.7, gate: 0.15 + 0.85 * k }); man(150, 250, JOAB, 10, now); troop(lerp(-60, 74, t), 232, 150, 66, 30, { lean: 0.18, seed: 340 }); const q = ramp(s, 4, 6.4); dav(lerp(lerp(-20, 178, t), 252, q), lerp(226, 220, q), 13, now); for (let n = 0; n < 9; n++) { const a = ramp(q, n * 0.05, 0.5 + n * 0.05); if (a > 0) folk(lerp(150 + n * 5, 240 + RND[n + 200] * 66, a), lerp(236, 236 + RND[n + 220] * 30, a), 5); }
    },
    crown({ now, s }) {
      const t = ramp(s, 1, 5), x = lerp(284, 124, t), y = lerp(200, 188, t) - Math.sin(Math.PI * t) * 60; day(0.5); land(156); ph.town(330, 176, 0.5, now, { lit: 0.4, gate: 1 }); man(284, 228, FOE, 14, now, 1 - 0.4 * t); dav(124, 222, 15, now, { king: 1 - ramp(t, 0.7, 1) }); haze(x, y, 90, 60, 1.1); crown(x, y + 10, 3.4, 1); shape([[x - 7, y - 1], [x, y - 9], [x + 7, y - 1], [x, y + 6]]); g.closePath(); fill('#b0344c'); ink('255,190,200', 1, 1.4); for (const [u, k] of [[196, 0.8], [222, 0.7]]) { sack(u, 262, k); } for (const [u, h] of [[176, 26], [244, 24]]) jar(u, 264, h, 1); for (const [a, b] of [[62, 246], [48, 230], [70, 262]]) folk(a, b, 5.6);
    },
    tools({ now, s }) {
      const t = s / 7.4; day(0.3); land(150); ph.town(70, 172, 0.4, now, { lit: 0.15, gate: 1 }); const KX = 330; smoke(KX + 4, 132, 80, now, 0.8); shape([[KX - 44, 214], [KX - 42, 164, KX - 26, 142], [KX, 132, KX + 26, 142], [KX + 42, 164, KX + 44, 214]]); g.closePath(); fill('#5a3428'); ink('226,150,110', 1, 1.5); for (let r = 0; r < 6; r++) seg(KX - 43 + r * 2.4, 204 - r * 11, KX + 43 - r * 2.4, 204 - r * 11, '226,150,110', 0.35, 0.9); g.fillStyle = '#2a120e'; g.fillRect(KX - 14, 180, 28, 34); haze(KX, 200, 30, 26, 1, '255,140,70'); g.fillStyle = `rgba(255,150,70,${0.6 + 0.15 * Math.sin(now * 5)})`; g.fillRect(KX - 11, 188, 22, 26); seg(KX - 18, 179, KX + 18, 179, WOOD, 1, 4);
      at(128, 238, -0.06, () => { path([[-44, 0], [30, -5], [30, 6], [-44, 7]]); g.closePath(); fill('#5a6886'); ink(IRON, 1, 1.3); path(Array.from({ length: 23 }, (_, n) => [-44 + n * 3.3, 7 + (n % 2) * 5])); ink(IRON, 1, 1.4); seg(30, 0, 50, -2, '60,40,28', 1, 8); seg(30, 0, 50, -2, WOOD, 1, 5.4); }); // 锯子
      at(208, 252, 0.1, () => { seg(0, 14, 0, -44, '60,40,28', 1, 5.6); seg(0, 14, 0, -44, WOOD, 1, 3.2); shape([[-26, -26], [-14, -42, 5, -46], [5, -36], [-10, -34, -26, -26]]); g.closePath(); fill('#5a6886'); ink(IRON, 1, 1.4); }); at(252, 256, 0.22, () => { seg(0, 14, 0, -44, '60,40,28', 1, 5.6); seg(0, 14, 0, -44, WOOD, 1, 3.2); shape([[-3, -46], [14, -50, 20, -54], [24, -42, 20, -30], [12, -34, -3, -36]]); g.closePath(); fill('#5a6886'); ink(IRON, 1, 1.4); }); // 铁镐、铁斧
      const P = curve([70, 182], [130, 200], [230, 176], [322, 204]); for (let n = 0; n < 15; n++) { const q = cl(t * 1.35 - n * 0.055); if (q <= 0 || q >= 1) continue; const [x, y] = P(q); foe(x, y, 5.4, 0.85 * (1 - cl(q * 8 - 7))); } for (let n = 0; n < 9; n++) foe(112 + n * 21 + RND[n] * 8, 266 + (n % 2) * 9, 5, 0.75 * ramp(t, 0.1 + n * 0.05, 0.3 + n * 0.05)); for (const [x, y] of [[24, 226], [40, 246], [18, 262]]) { folk(x, y, 6); spear(x + 9, y + 12, 32, 1, 0.05); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
