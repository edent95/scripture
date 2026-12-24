// 《撒母耳记下》第 4 章故事版的画面：伊施波设死在自己的床上，大卫不赏杀他的人。
// 光：伊施波设 = 浅紫加额带，巴拿与利甲 = 灰褐，大卫 = 金加窄金额带，约拿单的儿子米非波设 = 薄荷绿（小一点的光），奶妈 = 淡粉，押尼珥 = 青（只有灭了的圈），以色列人 = 蓝白，便雅悯人 = 灰紫。
// 上帝不画样子，只有从上面来的金光。头、伤口、挂起来的尸体都不画：带走的只画他的额带，池边只画两个灭了的圈。
import { GOLD, LAMP, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { ABNER, AMALEK, ISH, JON, MEPHI, RAIDERS, SAUL, WOMEN, kingdom } from './2samuel-1.js';
import { BEN } from './2samuel-2.js';

const RND = (() => { const r = seeded(20404); return Array.from({ length: 900 }, () => r()); })();

export const BEATS = [
  { at: '他的手就软了', set: 'feeble', dur: 7, p: {} },
  { at: '一个名叫巴拿，一个名叫利甲', set: 'captains', dur: 7, p: {} },
  { at: '比录人先前逃到了基他音', set: 'gittaim', dur: 6.5, p: {} },
  { at: '扫罗和约拿单的消息从耶斯列传来', set: 'news', dur: 7, p: {} },
  { at: '他的奶妈抱起他逃跑', set: 'fall', dur: 7.5, p: {} },
  { at: '他正躺着睡午觉', set: 'noon', dur: 7, p: {} },
  { at: '来到屋子中间', set: 'wheat', dur: 6.5, p: {} },
  { at: '伊施波设正躺在卧房的床上', set: 'bed', dur: 7, p: {} },
  { at: '整夜走亚拉巴', set: 'night', dur: 7, p: {} },
  { at: '他们到了希伯仑，对大卫说', set: 'brought', dur: 8, p: {} },
  { at: '他曾救我的性命脱离一切患难', set: 'redeemed', dur: 7.5, p: {} },
  { at: '在洗革拉杀了他', set: 'ziklag', dur: 7.5, p: {} },
  { at: '他自己的家里、他的床上', set: 'howmuch', dur: 7.5, p: {} },
  { at: '希伯仑的池子旁边', set: 'poolside', dur: 7, p: {} },
  { at: '押尼珥的坟墓里', set: 'buried', dur: 7, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, moon, ring, seg, sky } = K;
  const S = kingdom(K), { above, box, circlet, curve, dav, day, fade, folks, haze, hebron, ish, jordan, land, mat, one, pool, prints, pts, road, room, seat, spear, sword, tomb, town, tufts, veil, village, vision, who, wild, wisp } = S;
  const gone = (x, y, r, c, a = 1) => { ring(x, y, r, c, 0.9 * a, 1.6); ring(x, y, r * 1.7, c, 0.3 * a, 0.9); };
  const words = (x0, y0, x1, y1, c, now, a = 1, n = 12, up = 20) => { if (a <= 0.01) return; for (let m = 0; m < n; m++) { const q = (now * 0.16 + m / n) % 1; ell(lerp(x0, x1, q), lerp(y0, y1, q) - Math.sin(Math.PI * q) * up, 2.1, 2.1); fill(`rgba(${c},${a * Math.sin(Math.PI * q)})`); } };
  const two = (x, y, now, r = 11, a = 1, d = 28) => { who(x, y, r, now, RAIDERS, a); who(x + d, y + 8, r, now, RAIDERS, a); };
  const sun = (x, y, a = 1) => { haze(x, y, 130, 110, a, '255,214,140'); ell(x, y, 16, 16); fill(`rgba(255,232,170,${a})`); };
  return {
    feeble({ now, s }) {
      const t = ramp(s, 1.4, 5.6); room(now, { FY: 196 }); seat(130, 236, 1.7); one(lerp(420, 290, ramp(s, 0, 1.8)), 224, LAMP, 8.4, 1, now); words(276, 220, 146, 198, ABNER, now, ramp(s, 1.4, 2) * (1 - ramp(s, 5, 6)), 12, 18); ish(130, lerp(196, 204, t), lerp(13, 8, t), now, lerp(1, 0.45, t)); at(lerp(82, 88, t), 236, lerp(-0.05, -1.42, t), () => spear(0, 0, 72, 1)); veil(0.24 * t);
    },
    captains({ now, s }) {
      const t = ramp(s, 0.2, 3.4); day(0.3); land(156); village(92, 172, 0.42, 0.7, now, 0.3); two(lerp(-60, 190, t), 200, now, 13, 1, 46); for (let n = 0; n < 22; n++) { const x = 118 + (n % 8) * 30 + (n > 7 ? 10 : 0), y = 230 + ((n / 8) | 0) * 13, u = lerp(x - 260 - RND[n] * 80, x, cl(t * 1.2 - RND[n] * 0.2)); one(u, y, BEN, 5, 1, now); if (n % 3 === 0) spear(u + 8, y + 7, 34, 1); }
    },
    gittaim({ now, s }) {
      const t = ramp(s, 0.4, 5.6), P = curve([92, 190], [150, 250], [240, 256], [314, 198]); sky(1); land(140); village(80, 170, 0.46, lerp(0.8, 0.04, t), now, 0.2); village(326, 178, 0.46, 0.8, now, 0.6); prints(P, t, BEN, 1.1, 0.045); for (let n = 0; n < 22; n++) { const q = cl(t * 1.3 - RND[n] * 0.3), [x, y] = P(q); one(x + (RND[n + 40] - 0.5) * lerp(76, 90, q), y + (RND[n + 80] - 0.5) * 26 + 14 * q, BEN, n % 4 ? 5 : 3.4, 1, now); }
    },
    news({ now, s }) {
      const t = ramp(s, 0, 2.6), k = ramp(s, 2.6, 5); room(now, { FY: 196 }); mat(110, 250, 56); who(84, 226, 11, now, WOMEN); who(122, 236, 7, now, MEPHI); one(lerp(430, 300, t), 220, LAMP, 8.4, 1, now); wisp(292, 208, 268, 140, k, LAMP, 6); vision(220, 88, 108, 52, k, () => { S.mount(220, 80, 150, 132, '#1f2b4c'); const d = 1 - ramp(s, 4.4, 6); who(200, 70, 9, now, SAUL, d); who(252, 98, 9, now, JON, d); gone(200, 70, 9, SAUL, 1 - d); gone(252, 98, 9, JON, 1 - d); });
    },
    fall({ now, s }) {
      const t = ramp(s, 0, 4), k = ramp(s, 4, 4.9), d = ramp(s, 5.2, 7); sky(0.9); land(160); tufts(176, 80, now, 60); village(56, 176, 0.42, 0.5, now, 0.4); const x = lerp(70, 262, t); if (x > 110) prints((q) => [lerp(70, x - 16, q), 246], 1, WOMEN, 1.2, 16 / (x - 86)); who(x + 14 * k - 24 * d, 218 + 10 * d, 11.5, now, WOMEN); const u = k > 0 ? lerp(x, 218, k) : x + 4, v = k > 0 ? lerp(201, 246, k * k) - Math.abs(Math.sin(ramp(s, 4.9, 5.7) * Math.PI)) * 8 : 201 + Math.sin(s * 9) * 1.5; who(u, v, 7, now, MEPHI, lerp(1, 0.62, k)); S.dust(218, 252, 34, now, k * (1 - 0.55 * d)); if (k > 0.5) for (const e of [-22, -13, 13, 22]) seg(218 + e, 252, 218 + e * 1.4, 247, '200,200,220', 0.7 * k, 1.4);
    },
    noon({ now, s }) {
      const t = ramp(s, 0.4, 6); day(1); sun(204, 44); land(156); town(250, 178, 0.6, now, 0); S.house(250, 224, 0.95, now, 0.25); two(lerp(-50, 120, t), 226, now, 11.5); prints((q) => [lerp(-60, lerp(-66, 104, t), q), 250], 1, RAIDERS, 1.2, 0.07); haze(200, 180, 260, 40, 0.5, '255,206,140');
    },
    wheat({ now, s }) {
      const t = ramp(s, 0.4, 5); room(now, { FY: 196, door: 60, open: 0.9 }); for (const [x, y, k] of [[276, 222, 1.15], [310, 226, 1.25], [344, 220, 1.1], [292, 250, 1.3], [330, 254, 1.3]]) S.sack(x, y, k); for (const [x, y] of [[250, 224], [230, 228]]) S.sheaf(x, y, 1.1); for (let n = 0; n < 60; n++) { ell(232 + RND[n] * 34, 250 - RND[n + 60] * 14 * (1 - Math.abs(RND[n] - 0.5) * 1.8), 2.2, 1.4, n); fill('#e8c070'); } two(lerp(56, 176, t), 216, now, 11.5);
    },
    bed({ now, s }) {
      const t = ramp(s, 0.4, 3), k = ramp(s, 3.8, 5.4); room(now, { FY: 196 }); mat(222, 244, 78); S.folded(270, 236, 0.5); ish(200, 226, 11, now, 0.8 * (1 - k)); gone(200, 228, 11, ISH, k); two(lerp(-50, 96, t), 212, now, 11.5); circlet(226, 240, 1.2, k); veil(0.34 * k);
    },
    night({ now, s }) {
      const t = ramp(s, 0, 7), P = curve([400, 190], [300, 246], [170, 256], [50, 224]); sky(1); moon(lerp(80, 220, t), 36, 0.9, 0); wild(156, 14); jordan(330, 158, now, 20); prints(P, t * 0.94, RAIDERS, 1.2, 0.05); const [x, y] = P(t * 0.94); two(x - 14, y - 10, now, 10.5, 1, 26); circlet(x + 6, y + 14, 1);
    },
    brought({ now, s }) {
      const t = ramp(s, 0, 2.6), k = ramp(s, 3.2, 5.4); S.cedarRoom(now, {}); dav(100, 212, 14, now, { crown: 1 }); two(lerp(440, 274, t), 210, now, 12, 1, 34); mat(196, 252, 46); fade(ramp(s, 2.2, 3.2), () => circlet(196, 244, 1.6)); words(262, 206, 118, 206, RAIDERS, now, ramp(s, 2.6, 3.2), 14, 26); wisp(286, 194, 268, 138, k, RAIDERS, 6); vision(214, 88, 112, 48, k, () => { box(80, 106, 280, 50, '#232c50'); who(262, 92, 10, now, SAUL); spear(240, 104, 40, 1, -1.2); dav(162, 96, 9, now); });
    },
    redeemed({ now, s }) {
      const t = ramp(s, 0.6, 3.4); sky(1); land(172); dav(200, 220, 15, now, { crown: 1 }); two(326, 218, now, 10.5, 0.85, 30); above(200, t, now); // 从前的几次危险，一样一样亮起来：长矛、巨大的剑、追兵的火
      [[74, 104], [138, 84], [266, 84], [330, 104]].forEach(([x, y], n) => { const a = ramp(s, 1.4 + n * 0.9, 2.6 + n * 0.9); vision(x, y, 34, 28, a, () => { if (n === 0) { spear(x + 14, y + 12, 34, 1, -1.1); } else if (n === 1) sword(x - 12, y + 12, 0.56, 0.8); else if (n === 2) for (let m = 0; m < 3; m++) { one(x + 2 + m * 9, y + 6 - (m % 2) * 7, '255,96,84', 3.4, 1, now); spear(x + 6 + m * 9, y + 12 - (m % 2) * 7, 22, 1, -0.35); } else S.fire(x, y + 12, 0.6, now, 1); one(x - 12, y + 2, GOLD, 4.6, 1, now); }); });
    },
    ziklag({ now, s }) {
      const t = ramp(s, 0.6, 2.6), k = ramp(s, 4.4, 6); sky(1); land(178); dav(80, 224, 14, now, { crown: 1 }); two(312, 224, now, 11, 0.9, 32); wisp(94, 208, 132, 146, t, GOLD, 6); vision(200, 96, 132, 60, t, () => { S.dry(106, now); S.ruin(290, 108, 0.2, now, { embers: 0.2, smo: 0.1 }); dav(140, 112, 9, now); who(lerp(270, 214, ramp(s, 1.6, 3.6)), 116, 9, now, AMALEK, 1 - k); gone(214, 118, 9, AMALEK, k); circlet(178, 134, 0.8); });
    },
    howmuch({ now, s }) {
      const t = ramp(s, 0.6, 3), k = ramp(s, 3.6, 6.2); sky(0.8); land(178); haze(80, 222, 120, 90, 0.8 * k, '255,120,90'); dav(80, 222, lerp(13, 17, k), now, { crown: 1 }); two(312, 224, now, 11, lerp(1, 0.45, k), 32); words(100, 214, 298, 218, GOLD, now * 1.4, k, 14, 14); wisp(92, 204, 140, 146, t, ISH, 6); vision(206, 94, 124, 56, t, () => { box(60, 108, 300, 60, '#232c50'); S.house(262, 122, 0.52, now, 0.3); mat(168, 124, 30); gone(160, 112, 9, ISH); });
    },
    poolside({ now, s }) {
      const t = ramp(s, 0.2, 2.8), k = ramp(s, 3.4, 5.4); sky(0.8); land(148); hebron(108, 166, 0.5, now, { lit: 0.5, gate: 0.5 }); pool(206, 226, 78, 22, now); dav(70, 206, 11, now, { crown: 1, a: 0.9 }); folks([[lerp(120, 292, t), 196], [lerp(130, 372, t), 204], [lerp(110, 300, t), 250], [lerp(120, 372, t), 244]], now, { r: 6.8 }); for (const [x, y] of [[318, 212], [350, 236]]) { who(x, y, 11, now, RAIDERS, 1 - k); gone(x, y, 11, RAIDERS, k); } veil(0.24 * k);
    },
    buried({ now, s }) {
      const t = ramp(s, 0.4, 3), k = ramp(s, 3.8, 6); sky(1); land(176); tomb(226, 224, 1.2, { shut: k }); const x = lerp(76, 226, t); fade(1 - ramp(s, 3.6, 4.6), () => { haze(x, 210, 40, 30, 0.8, ISH); ring(x, 212, 10, ISH, 1, 2); S.crown(x, 200, 1.2, 1); }); folks([[x < 180 ? x - 26 : 154, 226], [110, 244], [138, 254], [330, 250], [356, 238]], now, { r: 6.4, a: 0.85 }); S.lamp(170, 254, now, 0.9, 0.8);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
