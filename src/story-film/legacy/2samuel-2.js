// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《撒母耳记下》第 2 章故事版的画面：大卫在希伯仑作王，基遍的池子，亚撒黑。
// 光：大卫 = 金（受膏以后加窄金额带），亚希暖 = 淡绿，亚比该 = 淡粉，押尼珥 = 青，伊施波设 = 浅紫加额带，约押 = 暗玫红，亚比筛 = 嫩绿，亚撒黑 = 天蓝，
// 犹大人与大卫的人 = 蓝白，便雅悯人与押尼珥的人 = 灰紫（同是以色列人，所以不用红）。上帝不画样子，只有从上面来的金光。死只画灭掉的光和落下的剑、矛。
// 方位：希伯仑在南（左下），玛哈念在约旦河东（右）。布景都从第 1 章的 kingdom(K) 来。
import { GOLD, L, LAMP, R, TAU, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { ABIGAIL, ABISHAI, ABNER, AHINOAM, ASAHEL, EARTH, ISH, JOAB, STONE, kingdom } from './2samuel-1.js';

export const BEN = '176,160,206';
const RND = (() => { const r = seeded(20202); return Array.from({ length: 1400 }, () => r()); })();

export const BEATS = [
  { at: '大卫向耶和华（上帝的名字）求问', set: 'ask', dur: 7, p: {} },
  { at: '大卫问上哪一座去', set: 'where', dur: 7, p: {} },
  { at: '各人连同自己的家眷', set: 'goup', dur: 7.5, p: {} },
  { at: '他们就住在希伯仑', set: 'settle', dur: 6.5, p: {} },
  { at: '犹大人来了，在那里膏立', set: 'anoint', dur: 7.5, p: {} },
  { at: '埋葬扫罗的是基列雅比人', set: 'buried', dur: 7, p: {} },
  { at: '愿你们蒙耶和华赐福', set: 'envoys', dur: 7.5, p: {} },
  { at: '他也要照样厚待他们', set: 'strong', dur: 7, p: {} },
  { at: '到了玛哈念（河东的一座城）', set: 'across', dur: 7.5, p: {} },
  { at: '管基列、亚书利', set: 'rule', dur: 7, p: {} },
  { at: '一共七年零六个月', set: 'years', dur: 7.5, p: {} },
  { at: '一班坐在这边，一班坐在那边', set: 'poolside', dur: 7.5, p: {} },
  { at: '在我们面前比试比试吧', set: 'twelve', dur: 7, p: {} },
  { at: '就一起倒下了', set: 'down', dur: 7, p: {} },
  { at: '战斗非常凶猛', set: 'battle', dur: 7, p: {} },
  { at: '像田野里的羚羊一样', set: 'gazelle', dur: 7, p: {} },
  { at: '不向右也不向左偏开', set: 'chase', dur: 7, p: {} },
  { at: '你是亚撒黑吗', set: 'isyou', dur: 7, p: {} },
  { at: '怎么抬起脸来见你哥哥约押', set: 'aside', dur: 7.5, p: {} },
  { at: '用矛的后端刺他', set: 'butt', dur: 7, p: {} },
  { at: '凡是来到那地方的人', set: 'still', dur: 6.5, p: {} },
  { at: '他们到了亚玛山', set: 'sunset', dur: 7.5, p: {} },
  { at: '刀剑要一直吃下去吗', set: 'call', dur: 7, p: {} },
  { at: '不再追赶，也不再打仗了', set: 'trumpet', dur: 7.5, p: {} },
  { at: '押尼珥和他的人整夜走过', set: 'arabah', dur: 7.5, p: {} },
  { at: '还少了十九个', set: 'count', dur: 7.5, p: {} },
  { at: '在他父亲的坟墓里', set: 'grave', dur: 7, p: {} },
  { at: '天亮的时候到了希伯仑', set: 'dawn', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, ink, moon, ring, seg, sky } = K;
  const S = kingdom(K), { above, box, curve, dav, day, dry, fade, folks, gazelle, haze, hebron, horn, ish, jordan, land, motes, mount, one, pool, prints, pts, road, say, shape, shield, shofar, spear, sword, tamarisk, tomb, town, tufts, veil, village, vision, who, wild, wisp } = S;
  const host = (P, lead, n, now, c = LAMP, r = 4.4, wide = 30, tail = 0.4, arms = 6) => { for (let m = 0; m < n; m++) { const q = lead - RND[m] * tail; if (q < 0 || q > 1.02) continue; const [x, y] = P(q), v = y + (RND[m + 200] - 0.5) * wide; one(x + (RND[m + 100] - 0.5) * 14, v, c, r, 0.95, now); if (arms && m % arms === 0) spear(x + 6, v + 6, 24, 0.9); } };
  /** 倒下的人：一圈灭了的光 */
  const gone = (x, y, r, c, a) => { ring(x, y, r, c, 0.9 * a, 1.5); ring(x, y, r * 1.7, c, 0.3 * a, 0.9); };
  /** 近看田野里追赶：地往后退 */
  const run = (now, k = 1, hill = 0.4) => { day(hill); land(158); for (let n = 0; n < 40; n++) { const x = ((RND[n + 300] * 1240 - now * 90 * k) % 1240 + 1240) % 1240 + L, y = 176 + RND[n + 340] * 96; for (const d of [-1, 0, 1]) seg(x, y, x + d * 3 - 3 * k, y - 10, '150,206,186', 0.7, 1.1); if (n % 4 === 0) { ell(x + 30, y + 4, 5, 2.6); fill('#39395a'); ink(EARTH, 0.6, 0.8); } } };
  const trail = (x, y, c, a = 1) => { for (let n = 1; n < 10; n++) { ell(x - n * 9, y + 12 + (n % 2) * 4, 3.4, 2); fill(`rgba(${c},${cl(a * (0.8 - n * 0.07))})`); } };
  const benpool = (now) => { day(0.42); land(128); town(330, 130, 0.42, now, 0.6); pool(200, 206, 92, 30, now); };
  const L12 = Array.from({ length: 12 }, (_, n) => [54 + (n % 3) * 13 + (n % 2) * 5, 156 + n * 9.2]), R12 = L12.map(([x, y]) => [400 - x, y]);
  return {
    ask({ now, s }) {
      const t = ramp(s, 2.4, 5); sky(1); dry(184, now); S.ruin(330, 190, 0.4, now, { embers: 0.1, smo: 0.2 }); above(150, t, now); dav(150, 226, 14, now); motes(150, 214, 12, 120, -2.1, -1.04, now, 1 - 0.8 * t, { n: 22, flow: 0.16, k: 1.3 }); prints((q) => [lerp(168, 300, q), lerp(240, 214, q)], ramp(s, 4.4, 6.6), GOLD, 1.3, 0.08);
    },
    where({ now, s }) {
      const t = ramp(s, 1.6, 4.6); sky(0.8); land(116); for (const [x, y, k, n] of [[70, 164, 0.24, 0], [146, 148, 0.2, 1], [336, 160, 0.24, 2], [70, 232, 0.28, 3], [350, 236, 0.28, 4]]) village(x, y, k, 0.35 * (1 - 0.6 * t), now, n * 0.17); haze(214, 170, 120, 100, 1.1 * t); above(214, t, now); hebron(214, 206, 0.46, now, { lit: lerp(0.3, 1, t), gate: t }); dav(210, 250, 11, now);
    },
    goup({ now, s }) {
      const t = ramp(s, 0, 7); day(0.36); land(166); hebron(326, 170, 0.5, now, { lit: 0.7 }); const P = curve([-90, 246], [60, 262], [220, 254], [320, 178]); road(P, 44, 16); tufts(196, 70, now, 40); prints(P, 0.3 + t * 0.5, GOLD, 1.1, 0.05); for (let m = 46; m > 0; m--) { const q = 0.26 + t * 0.52 - 0.05 - m * 0.012, [x, y] = P(Math.max(-0.1, q)), k = lerp(1.15, 0.6, q); one(x + (RND[m] - 0.5) * 14, y - 4 + (RND[m + 50] - 0.5) * 34 * k, LAMP, (m % 3 === 0 ? 3 : 5) * k, 1, now); } const q = 0.28 + t * 0.52, [x, y] = P(q), k = lerp(1.1, 0.66, q); S.donkey(x - 62 * k, y + 14 * k, 0.6 * k, 1, now, { walk: 1 }); who(x - 22 * k, y + 10 * k, 8 * k, now, AHINOAM); who(x - 26 * k, y - 13 * k, 8 * k, now, ABIGAIL); dav(x + 4, y - 4, 12 * k, now);
    },
    settle({ now, s }) {
      sky(1); moon(60, 40, 0.8, 0); land(130); hebron(206, 164, 0.5, now, { lit: ramp(s, 0, 2) }); [[70, 196, 0.32], [330, 192, 0.32], [128, 242, 0.36], [286, 246, 0.36]].forEach(([x, y, k], n) => { const a = ramp(s, 1 + n * 1.1, 2.6 + n * 1.1), P = (q) => [lerp(206, x, q), lerp(174, y + 6, q)]; village(x, y, k, 0.1 + 0.9 * a, now, n * 0.23); haze(x, y - 18, 70, 40, 0.7 * a); for (let m = 0; m < 5; m++) { const q = cl((s - 0.6 - n * 1.1) / 1.8 - m * 0.1); if (q > 0 && q < 1) one(...P(q), LAMP, 4.4, 1, now); } for (let m = 0; m < 6; m++) one(x - 30 + m * 12, y + 8 + (m % 2) * 5, LAMP, m % 3 ? 4.2 : 2.8, a, now); });
    },
    anoint({ now, s }) {
      const t = ramp(s, 1, 2.6), k = ramp(s, 3.6, 5), P = pts(26, 200, 246, 176, 22, 4); day(0.4); land(150); hebron(200, 154, 0.62, now, { lit: 0.8 }); above(200, 0.8 * k, now); dav(200, 210, 16, now, { crown: k }); horn(286, 142, 0.66, lerp(-0.4, -1.7, t), lerp(1, 0.35, t)); if (t > 0.7) { shape([[219, 133], [204, 150, 200, 188]]); ink('255,226,150', ramp(t, 0.7, 0.95), 4); } one(304, 152, LAMP, 8, 1, now); folks(P.filter(([x, y]) => Math.abs(x - 200) > 34 || y > 246), now, { r: 5.4, a: lerp(0.7, 1, k) });
    },
    buried({ now, s }) {
      const t = ramp(s, 0.2, 2.4), k = ramp(s, 2.6, 5.4); sky(1); land(196); dav(96, 236, 13, now, { crown: 1 }); one(lerp(20, 58, t), 252, LAMP, 7.6, 1, now); wisp(104, 224, 156, 168, k); vision(228, 100, 138, 76, k, () => { box(0, 140, 420, 60, '#1b2747'); tamarisk(262, 158, 0.8, now); town(130, 146, 0.4, now, 0.6); for (const [a, b, r] of [[-18, 0, 9], [0, 1, 10], [18, 0, 9], [-9, -10, 9], [9, -10, 9], [0, -20, 8]]) { ell(204 + a, 160 + b, r, r * 0.72); fill('#4a5472'); ink(STONE, 1, 1.1); } for (const [x, y] of [[170, 166], [240, 170], [154, 158]]) one(x, y, LAMP, 5.4, 1, now); });
    },
    envoys({ now, s }) {
      const t = ramp(s, 0.2, 6.4), P = curve([84, 236], [150, 262], [250, 236], [326, 176]); day(0.3); land(150); hebron(64, 226, 0.36, now, { lit: 0.7 }); jordan(238, 152, now, 22); town(338, 168, 0.5, now, 0.7); prints(P, t, LAMP, 1.1, 0.05); for (const d of [0, 0.07, 0.14]) { const [x, y] = P(Math.max(0, t - d)); one(x, y - 6, LAMP, 6.4, 1, now); } above(330, 0.8 * ramp(s, 5, 7), now); dav(70, 246, 10, now, { crown: 1 });
    },
    strong({ now, s }) {
      const t = ramp(s, 0.6, 5.4); day(0.34); land(168); town(282, 172, 0.8, now, 0.8); dav(70, 226, 14, now, { crown: 1 }); for (let n = 0; n < 24; n++) { const q = (now * 0.1 + n / 24) % 1; ell(lerp(88, 240, q), lerp(222, 226, q) - Math.sin(Math.PI * q) * 24 + Math.sin(n * 3) * 4, 2, 2); fill(`rgba(255,226,158,${0.9 * Math.sin(Math.PI * q)})`); } for (let n = 0; n < 9; n++) { const x = 222 + (n % 5) * 34 + (n > 4 ? 16 : 0), y = 214 + (n > 4 ? 28 : 0), a = ramp(t, n * 0.07, n * 0.07 + 0.4); one(x, y, LAMP, lerp(4.6, 7.6, a), lerp(0.6, 1, a), now); spear(x + 12, y + 14, 44, 1, lerp(0.8, 0.03, a)); }
    },
    across({ now, s }) {
      const t = ramp(s, 0, 6.6), P = curve([-40, 214], [80, 230], [220, 256], [324, 190]); sky(0.9); land(146); jordan(190, 148, now, 28); town(338, 184, 0.62, now, 0.4 + 0.4 * t); road(P, 18, 14, 0.6); prints(P, t, ABNER, 1.2, 0.05); host(P, t - 0.12, 26, now, BEN, 4.6, 26, 0.34); const [x, y] = P(t), [u, v] = P(Math.max(0, t - 0.09)); who(u, v - 6, 9, now, ISH); who(x + 4, y - 6, 11, now, ABNER);
    },
    rule({ now, s }) {
      const t = ramp(s, 0.6, 2.4); sky(1); land(110); jordan(262, 112, now, 26); const V = [[330, 150, 0.32], [120, 134, 0.2], [186, 146, 0.24], [116, 182, 0.28], [184, 204, 0.28], [60, 152, 0.2]]; if (t < 0.99) { who(330, 206, 13, now, ISH); S.circlet(330, lerp(150, 194, t), 1.5); } else ish(330, 206, 13, now); who(368, 222, 10.5, now, ABNER); V.forEach(([x, y, k], n) => { const a = ramp(s, 1.8 + n * 0.6, 3.2 + n * 0.6); village(x, y, k, 0.08 + 0.92 * a, now, n * 0.2); haze(x, y - 14, 64, 40, a, ISH); }); hebron(84, 256, 0.3, now, { lit: 0.7 });
    },
    years({ now, s }) {
      const k = cl((s - 0.6) / 5.8) * 7.5; sky(1); land(84); hebron(120, 226, 0.58, now, { lit: 0.9 }); dav(120, 246, 11, now, { crown: 1 }); town(330, 190, 0.42, now, lerp(0.6, 0.25, ramp(k, 2, 4))); ish(330, 216, 8.4, now, lerp(1, 0.55, ramp(k, 2, 4))); // 七年零六个月：七捆收下来的麦子，再加半捆
      for (let n = 0; n < 8; n++) { const a = cl(k - n), x = 48 + n * 44; if (a <= 0) continue; fade(a, () => { g.save(); if (n === 7) { g.beginPath(); g.rect(x - 24, 0, 24, 200); g.clip(); } haze(x, 112, 26, 26, 0.6); S.sheaf(x, 118 - (1 - a) * 14, 1.25); g.restore(); }); }
    },
    poolside({ now, s }) {
      benpool(now); const t = ramp(s, 0, 4); L12.forEach(([x, y], n) => one(lerp(x - 170, x + 4, cl(t * 1.3 - n * 0.02)), y, LAMP, 6, 1, now)); R12.forEach(([x, y], n) => one(lerp(x + 170, x - 4, cl(t * 1.3 - n * 0.02)), y, BEN, 6, 1, now)); who(lerp(-60, 88, t), 252, 11, now, JOAB); who(lerp(460, 314, t), 252, 11, now, ABNER);
    },
    twelve({ now, s }) {
      const t = ramp(s, 2.2, 5.6); day(0.4); land(140); pool(200, 168, 62, 17, now); who(66, 166, 12, now, JOAB); who(334, 166, 12, now, ABNER); say(334, 166, Math.PI, now, ABNER, 1 - ramp(s, 2, 3), 60, 18, 0.35); say(66, 166, 0, now, JOAB, ramp(s, 1.4, 2) * (1 - ramp(s, 3, 4)), 50, 18, 0.35); for (let n = 0; n < 12; n++) { const y = 200 + (n % 6) * 11, b = n > 5 ? 26 : 0; one(lerp(20 - b, 170 - b * 0.9, t) + (n % 2) * 6, y, LAMP, 5.6, 1, now); one(lerp(380 + b, 230 + b * 0.9, t) - (n % 2) * 6, y, BEN, 5.6, 1, now); }
    },
    down({ now, s }) {
      const k = ramp(s, 1.4, 4.6); day(lerp(0.4, 0.14, k)); land(140); pool(200, 166, 62, 16, now); for (let n = 0; n < 12; n++) { const x = 58 + (n % 6) * 57 + (n > 5 ? -14 : 0), y = n > 5 ? 238 : 202, d = ramp(s, 1 + RND[n] * 2, 2 + RND[n] * 2), u = 13 - 3 * ramp(s, 0, 0.9); one(x - u, y, LAMP, 6.4, 1 - d, now); one(x + u, y, BEN, 6.4, 1 - d, now); if (d > 0) { const v = 9 * d; ring(x - u, y - v, 6, LAMP, 0.9 * d, 1.4); ring(x + u, y + v, 6, BEN, 0.9 * d, 1.4); fade(d, () => { sword(x + 7, y - v - 1, 0.36, 1.1); sword(x - 7, y + v + 1, 0.36, 1.1); }); } } who(26, 158, 9, now, JOAB, 0.8); who(374, 158, 9, now, ABNER, 0.8);
    },
    battle({ now, s }) {
      const t = ramp(s, 0.2, 6.4); day(0.22); land(140); S.dust(200, 236, 330, now, 1.4); for (let n = 0; n < 62; n++) { const y = 164 + RND[n] * 84, u = RND[n + 80]; one(lerp(110 - u * 150, 250 - u * 210, t) + Math.sin(now * 8 + n) * 2, y, LAMP, 5, 1, now); if (n % 3 === 0) spear(lerp(110 - u * 150, 250 - u * 210, t) + 7, y + 7, 26, 0.95, 0.6); const d = n % 4 === 0 ? ramp(s, 1.4 + u * 3, 2.4 + u * 3) : 0, x = lerp(210 + u * 180, 300 + u * 220, t); one(d ? 220 + u * 130 : x, y, BEN, 5, 1 - d, now); if (d) ring(220 + u * 130, y, 4.8, BEN, 0.8 * d, 1.1); else if (n % 3 === 0) spear(x + 6, y + 7, 26, 0.9, 0.5); } who(lerp(120, 214, t), 206, 11, now, JOAB); who(lerp(280, 372, t), 184, 11, now, ABNER);
    },
    gazelle({ now, s }) {
      const t = ramp(s, 1.6, 6.6); day(0.4); land(148); tufts(160, 90, now, 90); who(56, 212, 11, now, JOAB); who(90, 234, 11, now, ABISHAI); const x = lerp(124, 316, t); trail(x, 222, ASAHEL, ramp(s, 1.8, 2.6)); who(x, 222, 12, now, ASAHEL); gazelle(lerp(-40, 300, ramp(s, 0.2, 6.6)), 192, 1.15, s * 8 + 1);
    },
    chase({ now, s }) {
      run(s, 1); const t = ramp(s, 0, 6.6), x = lerp(60, 178, t); trail(286, 206, ABNER); trail(x, 208, ASAHEL, 1.3); who(286, 204, 12, now, ABNER); spear(304, 226, 64, 1, 0.5); who(x, 208, 11.5, now, ASAHEL); for (const [a, b] of [[60, 172], [330, 256], [120, 260]]) S.olive(((a - s * 34) % 520 + 520) % 520 - 60, b, 0.7, now);
    },
    isyou({ now, s }) {
      run(s, 0.6); const t = ramp(s, 1.2, 5.6); trail(286, 200, ABNER); who(286, 198, 12.5, now, ABNER); spear(306, 222, 66, 1, 0.45); say(280, 198, Math.PI, now, ABNER, 1, 56, 20, 0.35); trail(132, 212, ASAHEL); who(132, 210, 12, now, ASAHEL); // 他指给他看：左边、右边都有别的年轻人
      for (const [x, y] of [[214, 176], [214, 250]]) { fade(t, () => { trail(x - 4, y - 8, BEN, 0.9); one(x, y, BEN, 6.6, 1, now); shield(x + 15, y + 2, 0.7); }); for (let n = 0; n < 8; n++) { const q = n / 8; ell(lerp(150, x - 40, q), lerp(210, y, q), 1.5, 1.5); fill(`rgba(${ABNER},${t > q ? 0.8 : 0})`); } }
    },
    aside({ now, s }) {
      const t = ramp(s, 0.4, 6.8); run(s, 0.8, 0.26); const x = lerp(132, 232, t); trail(312, 200, ABNER); who(312, 198, 12.5, now, ABNER); say(306, 198, Math.PI, now, ABNER, 1, 50, 20, 0.35); spear(332, 222, 66, 1, 0.45); trail(x, 206, ASAHEL, 1.3); who(x, 204, 12, now, ASAHEL); wisp(318, 186, 286, 138, ramp(s, 2, 3.4), ABNER, 6); vision(230, 90, 96, 46, ramp(s, 2.2, 3.8), () => { box(100, 104, 280, 60, '#232c50'); who(182, 98, 10, now, JOAB); one(276, 104, ABNER, 9, lerp(0.9, 0.45, t), now); gone(228, 116, 8, ASAHEL, ramp(s, 3.6, 5)); });
    },
    butt({ now, s }) {
      const k = ramp(s, 2.6, 4.2), h = ramp(s, 1.6, 2.6); day(0.18 * (1 - k)); land(158); tufts(180, 80, now, 60); who(290, 200, 13, now, ABNER); const x = lerp(120, 176, ramp(s, 0, 2)); trail(x, 210, ASAHEL, 1 - k); who(x, 208, 12, now, ASAHEL, 1 - k); gone(176, 212, 12, ASAHEL, k); at(lerp(lerp(316, 234, h), 268, k), lerp(222, 232, k), 1.42, () => { seg(0, 34, 0, -62, '206,150,96', 1, 3); seg(0, 34, 0, 27, '255,222,160', 1, 5); shape([[-3, -62], [-6, -72, 0, -84], [6, -72, 3, -62]]); g.closePath(); fill('#8a94b0'); ink('214,222,240', 1, 1.2); }); veil(0.26 * k);
    },
    still({ now, s }) {
      sky(0.7); land(168); tufts(186, 70, now, 50); gone(200, 216, 12, ASAHEL, 1); haze(200, 216, 60, 44, 0.5, ASAHEL); for (let n = 0; n < 17; n++) { const a = -0.5 + (n / 16) * 4.1, d = ramp(s, n * 0.22, n * 0.22 + 2), r = lerp(2.3, 1, d) * (1 + RND[n] * 0.2), x = 200 + Math.cos(a) * 104 * r, y = 218 + Math.sin(a) * 28 * r; one(x, y, LAMP, 6.4, lerp(1, 0.72, d), now); if (n % 3 === 0) spear(x + 11, y + 12, 36, 0.95, lerp(0.1, 0.5, d)); }
    },
    sunset({ now, s }) {
      const t = ramp(s, 0, 6.8), y = lerp(92, 156, t); day(lerp(0.95, 0.5, t)); haze(66, y, 110, 80, 1, '255,160,90'); ell(66, y, 17, 17); fill('#ffb768'); land(152); mount(300, 124, 150, 262, '#2b2c4c'); for (let n = 0; n < 32; n++) { const q = ramp(s, n * 0.1, 2.6 + n * 0.1), a = 252 + (n % 11) * 9.6, b = 114 + ((n / 11) | 0) * 10; one(lerp(430, a, q), lerp(250, b, q), BEN, 4.4, 1, now); if (n % 6 === 0) spear(lerp(430, a, q) + 4, lerp(250, b, q) + 4, 22, 0.95); } who(300, 104, 11, now, ABNER); const P = curve([-60, 228], [20, 236], [70, 230], [142, 228]); host(P, t, 30, now, LAMP, 4.6, 30, 0.5); const [x] = P(t); who(x + 6, 216, 10.5, now, JOAB); who(x + 2, 242, 10.5, now, ABISHAI);
    },
    call({ now, s }) {
      const t = ramp(s, 1.2, 6); day(0.4); haze(20, 160, 130, 70, 0.8, '255,150,90'); land(160); mount(312, 128, 140, 232, '#2b2c4c'); for (let n = 0; n < 24; n++) one(268 + (n % 9) * 10, 122 + ((n / 9) | 0) * 9, BEN, 4.2, 1, now); who(286, 106, 13, now, ABNER); for (let n = 0; n < 16; n++) { const q = (now * 0.16 + n / 16) % 1; ell(lerp(268, 98, q), lerp(112, 196, q) - Math.sin(Math.PI * q) * 18, 2.2, 2.2); fill(`rgba(${ABNER},${Math.sin(Math.PI * q)})`); } who(84, 208, 12, now, JOAB); folks(pts(14, 40, 226, 44, 18, 2), now, { r: 5 }); // 一地的剑，越来越多
      for (let n = 0; n < 11; n++) { const q = ramp(t, n / 13, n / 13 + 0.2); fade(q, () => sword(118 + n * 19, 240 + ((n * 7) % 3) * 9, 0.5, 1.42 + (n % 3) * 0.12)); }
    },
    trumpet({ now, s }) {
      const b = ramp(s, 1.2, 2), k = ramp(s, 2.6, 5); sky(0.7); haze(10, 170, 130, 50, 0.6 * (1 - k), '255,150,90'); land(166); mount(346, 134, 130, 264, '#2b2c4c'); for (let n = 0; n < 18; n++) one(312 + (n % 7) * 11, 128 + ((n / 7) | 0) * 9, BEN, 4.2, 1, now); who(330, 112, 11, now, ABNER); who(104, 202, 13, now, JOAB); shofar(120, 204, 1.35, -0.1, b * lerp(1, 0.55, ramp(s, 6, 7.4)), now); for (let n = 0; n < 14; n++) { const x = lerp(20, 140, RND[n + 500]) + 110 * ramp(s, 0, 2.6) * RND[n + 520], y = 226 + (n % 3) * 11; one(x, y, LAMP, 5.6, 1, now); spear(x + 9, y + 9, 32, 1, lerp(0.7, 1.5, k)); }
    },
    arabah({ now, s }) {
      const t = ramp(s, 0, 7), P = curve([-60, 236], [90, 250], [230, 256], [340, 192]); sky(1); moon(lerp(300, 170, t), lerp(40, 26, t), 0.95, 0); wild(158, 14); jordan(216, 160, now, 26); town(348, 190, 0.52, now, 0.4); prints(P, t, BEN, 1.1, 0.045); host(P, t, 44, now, BEN, 4.4, 26, 0.42, 7); const [x, y] = P(t); who(x + 5, y - 3, 10.5, now, ABNER);
    },
    count({ now, s }) {
      // 左边：大卫这边灭了的十九个加亚撒黑；右边：三百六十个小圈，一个圈一个人
      const t = ramp(s, 0.4, 2.6), k = ramp(s, 2.6, 6.8); sky(0.85); land(118); who(26, 146, 12, now, JOAB); for (let n = 0; n < 19; n++) ring(58 + (n % 5) * 19 + RND[n] * 5, 142 + ((n / 5) | 0) * 20 + RND[n + 30] * 5, 5.4, LAMP, 0.95 * ramp(t, n / 24, n / 24 + 0.15), 1.4); fade(t, () => { ring(96, 236, 9, ASAHEL, 1, 2); haze(96, 236, 40, 30, 0.6, ASAHEL); }); for (let n = 0; n < 360; n++) { if (n / 360 > k) break; ring(186 + (n % 24) * 8.4 + RND[n] * 4, 138 + ((n / 24) | 0) * 7.4 + RND[n + 400] * 3, 2.5, BEN, 0.9, 1); }
    },
    grave({ now, s }) {
      const t = ramp(s, 0.2, 2.6), k = ramp(s, 3.6, 6); sky(1); land(176); village(66, 184, 0.44, 0.5, now, 0.5); tomb(250, 226, 1.2, { shut: k }); const x = lerp(120, 250, t); fade(1 - ramp(s, 3.4, 4.6), () => { haze(x, 206, 34, 28, 0.8, ASAHEL); ring(x, 206, 9, ASAHEL, 1, 2); }); for (const [a, b, c] of [[140, 238, JOAB], [176, 252, ABISHAI]]) who(a, b, 10.5, now, c, 0.8); folks([[80, 236], [106, 254], [356, 246], [380, 236]], now, { r: 6, a: 0.75 }); S.lamp(214, 252, now, 0.9, 0.8);
    },
    dawn({ now, s }) {
      const t = ramp(s, 0, 7), P = curve([-60, 242], [80, 260], [180, 256], [262, 204]); day(lerp(0, 0.95, t)); { const y = lerp(200, 100, t); haze(370, y, 130, 100, t, '255,206,130'); ell(370, y, 16, 16); fill(`rgba(255,226,158,${t})`); } land(150); hebron(270, 194, 0.62, now, { lit: lerp(0.8, 0.3, t), gate: 0.9 }); road(P, 36, 18); prints(P, t, JOAB, 1.1, 0.05); host(P, t * 0.95 - 0.05, 36, now, LAMP, 4.8, 26, 0.5); const [x, y] = P(t * 0.95); who(x, y - 4, 10, now, JOAB); who(x - 18, y + 10, 10, now, ABISHAI); dav(306, 212, 9.5, now, { crown: 1, a: ramp(s, 4.6, 6.4) });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
