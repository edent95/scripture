// 《列王纪上》第 13 章故事版的画面：犹大来的上帝的人斥责伯特利的坛，坛裂了；他被老先知骗回去吃饭，路上遇见狮子。
// 光：耶罗波安 = 橙加窄金额带，犹大来的上帝的人 = 青，老先知 = 褐黄，他的儿子们 = 蓝白。死只画熄成空圈的光，不画尸体。
import { GOLD, L, LAMP, R, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { JEROBOAM, WOOD } from './1kings-17.js';
import { divided } from './1kings-12.js';

const MAN = '112,216,224', OLD = '222,180,118';
const RND = (() => { const r = seeded(13013); return Array.from({ length: 1000 }, () => r()); })();

export const BEATS = [
  { at: '有一个上帝的人（就是先知）从南边', set: 'arrive', dur: 7, p: {} },
  { at: '大卫家要生一个儿子', set: 'josiah', dur: 7.5, p: {} },
  { at: '这坛要裂开', set: 'sign', dur: 7, p: {} },
  { at: '那只伸出去的手就枯干了', set: 'seize', dur: 7.5, p: {} },
  { at: '坛也裂开了', set: 'burst', dur: 7.5, p: {} },
  { at: '王的手就收回来', set: 'healed', dur: 7, p: {} },
  { at: '你就是把你家的一半给我', set: 'half', dur: 7.5, p: {} },
  { at: '他就从另一条路走了', set: 'other', dur: 7.5, p: {} },
  { at: '把那天的事都讲给他听', set: 'sons', dur: 7, p: {} },
  { at: '坐在橡树底下', set: 'oak', dur: 7.5, p: {} },
  { at: '有一位天使对他说', set: 'lie', dur: 7.5, p: {} },
  { at: '在他家里吃了饭', set: 'meal', dur: 7, p: {} },
  { at: '所以你的尸体不会进你祖先的坟墓', set: 'word', dur: 7.5, p: {} },
  { at: '路上有一只狮子遇见他', set: 'lion', dur: 7.5, p: {} },
  { at: '驴站在他旁边', set: 'stand', dur: 7.5, p: {} },
  { at: '老先知骑驴赶去', set: 'ride', dur: 7.5, p: {} },
  { at: '葬在自己的坟墓里', set: 'bury', dur: 7.5, p: {} },
  { at: '把我的骨头放在他的骨头旁边', set: 'beside', dur: 7.5, p: {} },
  { at: '谁愿意作高处的祭司', set: 'priests', dur: 7.5, p: {} },
  { at: '从地面上除掉了', set: 'house', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { ell, fill, g, ink, moon, path, sky } = K;
  const S = divided(K), { above, angel, bigAltar, cakeOn, calf, curve, day, donkey, fade, folks, haze, hut, king, land, lion, mat, motes, oak, one, out: ringOut, plinth, prints, pts, road, say, shape, tears, tomb, tufts, vision, who, wild } = S;
  const man = (x, y, r, now, a = 1) => who(x, y, r, now, MAN, a), old = (x, y, r, now, a = 1) => who(x, y, r, now, OLD, a), jero = (x, y, r, now, a = 1) => king(x, y, r, now, JEROBOAM, a);
  const out = (x, y, r, c, a = 1) => { haze(x, y, r * 5, r * 4, 0.35 * a, c); ringOut(x, y, r, c, a); ell(x, y, r, r); ink(c, a, 1.8); };
  /** 伯特利的坛，整幕：坛在中间，台阶在右 */
  const bethel = (now, { dayK = 0.35, fire: f = 0.7, crack = 0, ash = 0 } = {}) => {
    day(dayK); land(158); plinth(34, 176, 0.52); calf(34, 173, 0.5, { now }); bigAltar(212, 236, 1.2, now, { fire: f, smoke: 0.5 * f, crack });
    if (ash > 0.01) { for (let n = 0; n < 70; n++) { const q = (((now * 0.5 + RND[n]) % 1) + 1) % 1, u = RND[n + 80] - 0.5; ell(212 + u * lerp(12, 60 + 40 * ash, q), lerp(166, 240, q), 2.4, 1.8); fill(`rgba(206,204,216,${0.8 * Math.sin(Math.PI * q) * ash})`); } fade(ash, () => { shape([[212 - 96 * ash, 244], [212 - 40, 232 - 6 * ash, 208, 214 - 6 * ash], [250, 230, 212 + 92 * ash, 244], [240, 254, 150, 251], [212 - 96 * ash, 244]]); g.closePath(); fill('#8b8a9c'); ink('226,226,238', 1, 1.3); for (let n = 0; n < 34; n++) { ell(212 + (RND[n + 200] - 0.5) * 140 * ash, 240 + (RND[n + 240] - 0.5) * 12, 1.8, 1.2); fill(n % 3 ? 'rgba(236,236,246,0.8)' : 'rgba(60,54,70,0.9)'); } }); }
  };
  /** 王伸出去的那一道命令：k 伸到哪里；gray 1 = 枯了 */
  const reach = (k, gray, now) => { for (let n = 0; n < 15; n++) { const q = n / 14; if (q > k) break; const x = lerp(286, 128, q), y = lerp(160, 226, q) - Math.sin(q * Math.PI) * 18 + (gray > 0.5 ? 0 : Math.sin(now * 6 + n) * 2); ell(x, y, 5 - q * 1.6, 5 - q * 1.6); fill(`rgba(${gray > q ? '214,210,228' : JEROBOAM},1)`); ink(gray > q ? '40,36,52' : '255,226,180', 1, 1.2); } };
  const ride = (x, y, k, dir, now, c, { walk = 1, a = 1 } = {}) => { donkey(x, y, k, dir, now, { walk }); if (a > 0.01) who(x - 5 * k * dir, y - 50 * k, 9, now, c, a); };
  const table = (x, y) => { ell(x, y, 86, 19); fill('#4a3a34'); ink(WOOD, 1, 1.4); cakeOn(x - 34, y - 3, 17); cakeOn(x + 2, y + 5, 15); S.bowl(x + 42, y + 5, 1, 0, 1); ell(x + 42, y - 4.5, 11, 2.2); fill('#3f86bd'); };
  /** 推近：k 从 0 到 1，把 (x, y) 推到画面的 (X, Y)，放大到 z 倍（paint 收尾时会还原） */
  const near = (k, x, y, z, X = 200, Y = 165) => { const m = lerp(1, z, k); g.translate(lerp(x, X, k), lerp(y, Y, k)); g.scale(m, m); g.translate(-x, -y); };
  return {
    arrive({ now, s }) {
      bethel(now); jero(lerp(330, 290, ramp(s, 0, 2)), 162, 11.5, now); const t = ramp(s, 0.6, 5), P = curve([-60, 268], [0, 262], [50, 252], [92, 244]); prints(P, t, MAN, 1.2, 0.08); const [x, y] = P(t); man(x, y - 6, 11, now); folks(pts(12, 336, 262, 50, 12, 3), now, { r: 5 });
    },
    josiah({ now, s }) {
      bethel(now, { fire: 0.5 }); jero(290, 162, 11.5, now); man(92, 238, 11.5, now); say(92, 236, -0.25, now, MAN, 1, 40, 16, 0.5); const t = ramp(s, 1.6, 4); vision(116, 84, 66, 42, t, () => { S.jeru(116, 120, 0.32, now); one(116, 60, GOLD, lerp(2, 8, ramp(s, 3, 6)), 1, now); haze(116, 60, 50, 40, ramp(s, 3, 6)); });
    },
    sign({ now, s }) {
      bethel(now, { fire: 0.5 }); jero(290, 162, 11.5, now); man(92, 238, 11.5, now); motes(92, 238, 30, 200, -0.55, 0.05, now, ramp(s, 0, 2), { n: 34, flow: 0.12, c: MAN }); const k = ramp(s, 2, 6.4); fade(k, () => { const P = [[212, 146], [205, 158], [218, 176], [204, 200], [214, 236]]; path(P.slice(0, 2 + Math.floor(k * 3))); ink('6,8,18', 1, 4); path(P.slice(0, 2 + Math.floor(k * 3))); ink(MAN, 0.9, 1.4); });
    },
    seize({ now, s }) {
      near(ramp(s, 0.2, 2.6), 206, 208, 1.45);
      bethel(now, { fire: 0.5 }); man(92, 238, 11.5, now); const k = ramp(s, 0.4, 2.2), d = ramp(s, 2.8, 5.6); reach(k, 1.1 * d - 0.05, now); jero(290, 162, 12.5, now); for (let n = 0; n < 5; n++) { const x = lerp(350, 190 + n * 24, ramp(s, 1, 2.4) * (1 - 0.7 * d)), y = 264 + (n % 2) * 6; S.spear(x + 7, y + 6, 32, 1); one(x, y, '226,104,80', 5.6, 1, now); }
    },
    burst({ now, s }) {
      const k = ramp(s, 0.4, 2.6); bethel(now, { fire: 1 - k, crack: k, ash: ramp(s, 1.4, 5.6) }); reach(1, 1.1, now); jero(290 + 8 * k, 162, 12, now, 0.8); man(72, 238, 11.5, now);
    },
    healed({ now, s }) {
      bethel(now, { fire: 0, crack: 1, ash: 1, dayK: 0.45 }); const a = ramp(s, 0.4, 2), k = ramp(s, 2.6, 5.8); above(92, a, now); man(72, 238, 11.5, now); reach(1 - k, 1 - ramp(s, 2, 3), now); jero(298, 162, lerp(11, 13, k), now, lerp(0.7, 1, k)); haze(298, 162, 60, 50, k, JEROBOAM);
    },
    half({ now, s }) {
      day(0.4); land(158); const k = ramp(s, 1.4, 3.6); S.cedarHouse(258, 214, 1.15, now, { lit: 0.9 }); fade(0.5 * k, () => { g.fillStyle = 'rgb(255,206,122)'; g.fillRect(160, 129, 98, 85); }); if (k > 0.02) { path([[258, 122], [258, 216]]); ink('6,8,18', k, 5); path([[258, 122], [258, 216]]); ink(GOLD, k, 1.6); } jero(lerp(300, 188, ramp(s, 0, 1.6)), 242, 11.5, now); fade(ramp(s, 0.8, 2), () => { S.sack(214, 256, 1.1); for (let n = 0; n < 5; n++) { ell(236 + n * 9, 258 - (n % 2) * 4, 5, 3.4); fill('#c9963e'); ink(GOLD, 1, 1); } }); const t = ramp(s, 4, 6.6), x = lerp(112, 36, t); prints((q) => [lerp(112, 44, q), 256], t, MAN, 1, 0.16); man(x, 240, 11.5, now);
    },
    other({ now, s }) {
      day(0.5); wild(136); tufts(150, 110, now, 90); S.village(196, 140, 0.4, 0.7, now, 0.2); const A = curve([60, 330], [70, 250], [120, 200], [180, 146]), B = curve([212, 146], [280, 180], [320, 236], [360, 330]); road(A, 34, 7, 0.55); road(B, 7, 34, 0.75); prints(A, 0.98, MAN, 1, 0.06, 0.1); const t = ramp(s, 0.6, 6.8) * 0.72; prints(B, t, MAN, 1.3, 0.05); const [x, y] = B(t); man(x, y - 8, lerp(6, 11.5, t), now); // 左边是来的路，他走右边那条
    },
    sons({ now, s }) {
      hut(now, 0.55); mat(300, 246, 96); old(304, 224, 12, now); const t = ramp(s, 0, 2.2); for (const [n, x, y] of [[0, 88, 222], [1, 128, 238], [2, 164, 220]]) one(lerp(-60, x, t), y, LAMP, 9, 1, now); vision(160, 112, 76, 44, ramp(s, 2.4, 4), () => { bigAltar(160, 144, 0.62, now, { fire: 0, smoke: 0.4, crack: 1 }); man(100, 132, 6, now); }); say(164, 220, 0, now, LAMP, ramp(s, 1.6, 3), 80, 18, 0.35);
    },
    oak({ now, s }) {
      day(0.5); land(160); tufts(176, 90, now, 80); oak(286, 226, 1.75, now); man(318, 238, 11, now); const t = ramp(s, 0, 5.8), x = lerp(-70, 150, t); prints((q) => [lerp(-80, x - 24, q), 262], 1, OLD, 1, 0.08); ride(x, 262, 1.2, 1, now, OLD, { walk: t < 0.99 ? 1 : 0 });
    },
    lie({ now, s }) {
      sky(0.8); land(160); oak(286, 226, 1.75, now); man(318, 238, 11, now); old(120, 236, 12, now); say(120, 236, 0, now, OLD, 1, 100, 18, 0.34); const a = ramp(s, 0.8, 2.6), k = ramp(s, 3.4, 6.4); vision(116, 104, 66, 56, a, () => { fade(1 - k, () => angel(116, 92, now, 1, 0.9)); if (k > 0.01) for (let n = 0; n < 26; n++) { const u = RND[n + 400] * 6.28, d = (0.25 + RND[n + 440]) * 52 * k; ell(116 + Math.cos(u) * d, 96 + Math.sin(u) * d * 0.7 - 8 * k, 7 + RND[n + 470] * 9, 5 + RND[n + 470] * 6); fill(`rgba(136,132,154,${0.3 * k})`); } }); // 那位天使是编的：亮光散成一团灰烟
    },
    meal({ now, s }) {
      hut(now, 0.6); const t = ramp(s, 0, 2.6); S.lamp(368, 210, now, 1, 1.5); table(204, 256); old(300, 220, 12, now); man(lerp(-40, 112, t), 220, 11.5, now); fade(ramp(s, 3.4, 5.4), () => { ell(172, 251, 9, 5); fill('#4a3a34'); }); motes(170, 246, 6, 64, Math.PI * 0.9, Math.PI * 1.25, now, ramp(s, 3, 4) * (1 - 0.3 * ramp(s, 5, 7)), { n: 12, flow: 0.12, c: '255,226,170' });
    },
    word({ now, s }) {
      hut(now, 0.3); table(204, 256); above(300, ramp(s, 0, 1.6), now); old(300, 220, 12, now); man(112, 220, 11.5, now, 1 - 0.35 * ramp(s, 4, 6.4)); say(300, 218, Math.PI, now, OLD, ramp(s, 1.2, 2.4), 110, 20, 0.32); vision(116, 112, 78, 50, ramp(s, 2.6, 4.4), () => { tomb(116, 146, 0.56, { shut: ramp(s, 4, 6.4) }); });
    },
    lion({ now, s }) {
      day(0.2); wild(156); tufts(170, 100, now, 80, '196,180,130'); road(curve([-80, 262], [100, 240], [260, 270], [520, 240]), 30, 30, 0.5); const t = ramp(s, 0, 2.8), k = ramp(s, 3.6, 4.6); donkey(lerp(-60, 96, t), 256, 1.15, 1, now, { walk: t < 0.99 ? 1 : 0 }); const l = lerp(430, 270, ramp(s, 1.4, 3.6)); lion(l, 262, 1.2, s < 3.6 ? now * 6 : 0.6); if (k < 0.98) man(lerp(-66, 90, t) + k * 70, lerp(198, 226, k), lerp(9.5, 7, k), now, 1 - k); if (k > 0.5) out(182, 244, 8.5, MAN, (k - 0.5) * 2); S.veil(0.18 * k);
    },
    stand({ now, s }) {
      day(0.45); wild(150); tufts(170, 100, now, 80, '196,180,130'); S.village(338, 158, 0.36, 0.8, now, 0.2); donkey(98, 256, 1.15, 1, now, {}); lion(268, 258, 1.2, 0.6); out(182, 244, 8.5, MAN); const t = ramp(s, 0.4, 6.8); for (const [n, d] of [[0, 0], [1, 0.07], [2, 0.13]]) { const [x, y] = curve([-60, 204], [120, 190], [220, 196], [330, 164])(cl(t * 1.1 - d)); one(x, y - n * 2, LAMP, lerp(7, 4, t), 1, now); }
    },
    ride({ now, s }) {
      day(0.4); wild(150); tufts(170, 100, now, 80, '196,180,130'); donkey(228, 250, 0.95, 1, now, {}); lion(352, 252, 1, 0.6); out(290, 246, 8, MAN); const t = ramp(s, 0, 4.4), x = lerp(-90, 104, t); prints((q) => [lerp(-90, x - 26, q), 272], 1, OLD, 1, 0.08); ride(x, 270, 1.2, 1, now, OLD, { walk: t < 0.99 ? 1 : 0 }); tears(x - 4, 212, 262, now, ramp(s, 4.6, 6));
    },
    bury({ now, s }) {
      sky(1); land(158); moon(68, 62, 0.9); const k = ramp(s, 0.6, 2.8), c = ramp(s, 3.4, 6); tomb(236, 226, 1.35, { shut: 0 }); out(lerp(120, 236, k), lerp(240, 206, k), lerp(8.5, 6.5, k), MAN); if (c > 0.01) tomb(236, 226, 1.35, { shut: c }); old(118, 244, 11.5, now, 0.85); folks([[70, 246], [46, 258], [86, 266]], now, { r: 7 }); tears(118, 246, 276, now, ramp(s, 3, 4.4));
    },
    beside({ now, s }) {
      sky(1); land(158); tomb(270, 232, 1.35, { shut: 0.12 }); out(258, 212, 6.4, MAN); const k = ramp(s, 1.4, 3.4), t = ramp(s, 4, 6.4); old(92, 240, 12, now); folks([[40, 254], [58, 268], [30, 238]], now, { r: 7 }); say(92, 240, 0, now, OLD, 1 - 0.6 * t, 60, 18, 0.4); if (k > 0.02) { fade(k, () => { ell(280, 214, 6.4, 6.4); fill('rgba(222,180,118,0.16)'); ink(OLD, 0.55, 1); }); } vision(130, 104, 72, 46, t, () => { bigAltar(130, 138, 0.6, now, { fire: 0, smoke: 0.2, crack: 1.6 }); }); // 洞里他的位置旁边，留给自己的一圈；那座坛会倒
    },
    priests({ now, s }) {
      day(0.35); land(168); [[70, 112, 118], [214, 88, 130], [362, 116, 112]].forEach(([x, top, w], n) => { S.hill(x, top, w, 228, ['#263456', '#2a3a60', '#223050'][n]); S.house(x - 10, top + 2, 0.5, now, { lit: 0.9 }); S.stoneAltar(x + 28, top + 2, 0.32, now, { fire: 1, smoke: 0.7 }); }); const D = ['244,190,150', '176,226,176', '250,208,216', '150,206,244', '226,214,130', '214,170,250', '240,240,220', '160,220,210', '250,170,150']; D.forEach((c, n) => { const h = [[70, 110], [214, 86], [362, 114]][n % 3], q = ramp(s, 0.6 + n * 0.45, 3 + n * 0.45); one(lerp(160 + n * 22, h[0] - 40 + Math.floor(n / 3) * 11, q), lerp(258, h[1] + Math.floor(n / 3) * 5, q), c, lerp(6.4, 4.6, q), 1, now); }); jero(76, 252, 12, now); say(76, 252, -0.1, now, JEROBOAM, 1, 60, 18, 0.35);
    },
    house({ now, s }) {
      const k = ramp(s, 1, 6.2); sky(1); land(168); S.cedarHouse(200, 232, 1.6, now, { lit: 1 - k, win: 0.9 * (1 - k) }); for (let n = 0; n < 7; n++) { const x = 40 + n * 54, y = 254 + (n % 2) * 12, q = ramp(s, 0.8 + n * 0.6, 1.8 + n * 0.6); if (q < 0.98) one(x, y, JEROBOAM, lerp(8, 4, q), 1 - q, now); if (q > 0.6) out(x, y, 6, JEROBOAM, (q - 0.6) * 2.2 * (1 - 0.5 * k)); } S.veil(0.22 * k);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
