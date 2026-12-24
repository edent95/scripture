// 《民数记》第 12 章故事版的画面：米利暗和亚伦说摩西的不是，云柱停在帐棚门口，米利暗关在营外七天。
// 摩西 金加一根杖，亚伦 橙，米利暗 淡粉，摩西的妻子 CUSH 兰紫，以色列人 蓝白。上帝没有样子，只有云柱和光。
// 皮肤病不画：只让米利暗的光变白、变淡，四周落下雪一样的白点；医好以后转回淡粉。
import { GOLD, L, LAMP, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { AARON, CORE, MIRIAM, SAND, STRAW } from './exodus-1.js';
import { TRIBES } from './numbers-1.js';
import { campProps, mix } from './numbers-11.js';

const RND = (() => { const r = seeded(412); return Array.from({ length: 900 }, () => r()); })(), CUSH = '226,170,226', PALE1 = '240,244,252';
export const BEATS = [
  ['说摩西的不是', 'gossip', 7.5], ['不也借着我们说话吗', 'also', 8], ['这话耶和华听见了', 'heard', 7], ['非常谦和的人', 'humble', 7.5],
  ['你们三个人出来', 'out', 7], ['在云柱里降下来', 'down', 8], ['他们两个就走上前去', 'two', 6.5],
  ['你们听我的话', 'dream', 8], ['我的仆人摩西却不是这样', 'house', 7.5], ['清清楚楚，不用谜语', 'clear', 7.5], ['怎么竟不害怕呢', 'leave', 8],
  ['云从帐棚上面离开了', 'snow', 7.5], ['亚伦转过身', 'turn', 7], ['求你医治她', 'heal', 7],
  ['把她关在营外七天', 'shut', 8], ['米利暗就被关在营外七天', 'seven', 8.5], ['百姓没有起行', 'back', 8], ['才从哈洗录起行', 'paran', 7.5],
].map(([a, set, dur]) => ({ at: a, set, dur, p: { on: 1 } }));
/** 镜头推近：k 0 原样，1 放大 z 倍、对准 (x, y) */
const push = (g, k, z, x, y) => { const q = lerp(1, z, k); g.translate(200 - lerp(200, x, k) * q, 145 - lerp(145, y, k) * q); g.scale(q, q); };
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, ell, fill, ink, light, path, seg, sky } = K, Q = campProps(K), { camp11, cloud, column, crowdAt, day, earth, fade, far, flake, frontView, glow, ground, land, longTent, mass, moses, one, prints, quad, rock, shape, shrine, shrub, spark, sun, trek, words } = Q;
  const night = (y, c = '#231f33') => { sky(1); far(y, 0.6); earth(y, c, SAND, 0.45); };
  const aaron = (x, y, r, now, a = 1) => one(x, y, AARON, r, a, now);
  /** 米利暗：w 0 淡粉 → 1 雪白又淡 */
  const miriam = (x, y, r, now, w = 0, a = 1) => { one(x, y, mix(MIRIAM, PALE1, w), r, a * (1 - 0.35 * w), now); if (w > 0.02) for (let m = 0; m < 16; m++) { const t = (now * 0.16 + RND[m]) % 1; flake(x + (RND[m + 20] - 0.5) * 62 + Math.sin(t * 6 + m) * 4, y - 40 + t * 54, 1.7, m + t * 3, w * 0.9 * Math.sin(Math.PI * t)); } };
  /** 会幕门口：帐幕在左，云柱停在门前。返回门口地面的位置 */
  const door = (now, { y = 0, fire = 0.5, a = 1, d = 0.2 } = {}) => { land(118, d); camp11(now, { lit: 0.4, a: 0.6, skip: (X, Y) => Y > 160 || (X > 20 && X < 250) }); shrine(frontView({ x: 124, y: 190, k: 9.6 }), now, { screen: 1 }); if (a > 0) { column(158, 214 + y, 176, 20, now, fire, a); glow(158, 212 + y, 80, 0.4 * a, CORE); } };

  return {
    gossip: ({ s, now }) => { land(116, 0.3); camp11(now, { lit: 0.4, a: 0.6, skip: (x, y) => y > 164 }); longTent(292, 224, 1.5, 0.8); moses(276, 240, 1.8); one(312, 244, CUSH, 7, 1, now); const k = ramp(s, 0, 2.6), x = lerp(40, 92, k); longTent(-40, 214, 1.1, 0.5); one(x, 218, MIRIAM, 7.4, 1, now); aaron(x + 44, 242, 7.4, now); words(x + 6, 212, x + 42, 236, now, MIRIAM, k, 9, 14); for (let m = 0; m < 16; m++) { const t = (now * 0.22 + RND[m]) % 1; spark(lerp(x + 40, 262, t), 226 - Math.sin(t * Math.PI) * 30 + (RND[m + 30] - 0.5) * 14, 2, '196,120,108', ramp(s, 2.4, 4.6) * Math.sin(Math.PI * t)); } },
    also: ({ s, now }) => {
      // 光从上面一直落到摩西那里；他们也说自己有，那两道是灰的，断断续续
      night(150); const k = ramp(s, 0.2, 2), q = ramp(s, 2.6, 6), rain = (x, y, c, a, n, w) => { for (let m = 0; m < n; m++) { const t = (now * 0.2 + RND[m + x]) % 1; spark(x + (RND[m + x + 40] - 0.5) * w, -30 + t * (y - 6 + 30), 2.2, c, a * Math.sin(Math.PI * Math.min(1, t * 1.1))); } }; glow(286, 190, 110, 0.4 * k, GOLD); rain(286, 214, CORE, k, 34, 30); moses(286, 220, 2); for (const [x, y] of [[92, 214], [160, 236]]) rain(x, y, '150,150,176', 0.75 * q, 12, 26); one(92, 220, MIRIAM, 8.4, 1, now); aaron(160, 242, 8.4, now); words(100, 214, 152, 236, now, STRAW, ramp(s, 1, 2.4), 8, 12);
    },
    heard: ({ s, now }) => { night(132); const k = ramp(s, 0.2, 5.4); longTent(120, 224, 1.6, 0.6); one(104, 238, MIRIAM, 7, 1, now); aaron(140, 242, 7, now); for (let m = 0; m < 30; m++) { const t = (now * 0.17 + RND[m]) % 1; if (t < k) spark(lerp(122, 226, t) + Math.sin(t * 7 + m) * 9, 220 - t * 176, 2, mix(MIRIAM, CORE, t), Math.sin(Math.PI * t)); } cloud(238, 34, 74 + 20 * k, 24, now, 0.15 + 0.8 * k, 1, 40); },
    humble: ({ s, now }) => {
      // 别人站在高处的石头上，他在最低的地方，一点一点亮起来
      sky(0.85); K.dawn(0.25); far(112, 0.6); earth(112, '#2c2638', SAND, 0.5); const k = ramp(s, 0.4, 6); const S = [[L, 96], [-190, 104], [-120, 92], [-60, 120], [-10, 128], [34, 156], [84, 170], [120, 204], [170, 236], [236, 240], [300, 216], [348, 210], [396, 180], [470, 172], [540, 140], [640, 132], [R, 104]]; path([...S, [R, 340], [L, 340]]); g.closePath(); fill('#343050'); path(S); ink('190,182,214', 0.95, 1.4); for (let n = 0; n < 34; n++) { const i = Math.floor(RND[n] * 15), x = lerp(S[i][0], S[i + 1][0], 0.5), y = lerp(S[i][1], S[i + 1][1], 0.5) + 14 + RND[n + 50] * 60; path([[x, y], [x + 9, y + 16], [x + 5, y + 30]]); ink('190,182,214', 0.22, 0.9); } [[-116, 84], [-34, 116], [38, 148], [104, 178], [352, 202], [428, 168], [560, 130]].forEach(([x, y], n) => light(x, y, 5.6, LAMP, 1 - 0.45 * k)); glow(200, 226, 60 + 80 * k, 0.55 * k + 0.1, GOLD); moses(200, lerp(196, 226, k), 2);
    },

    out: ({ s, now }) => { land(112, 0.35); shrine(frontView({ x: 292, y: 168, k: 7.6 }), now, { screen: 1 }); const T = [[-10, 168, 0.95, 0], [40, 212, 1.15, 0.5], [120, 252, 1.3, 1]], E = [[252, 206], [282, 222], [318, 232]]; T.forEach(([x, y, z, o], n) => { longTent(x, y, z, 0.7); const k = ramp(s, 0.5 + o, 4.6 + o), P = (t) => [lerp(x + 14, E[n][0], t), lerp(y + 4, E[n][1], t) + Math.sin(t * Math.PI) * 10]; prints(P, k, [MIRIAM, AARON, GOLD][n], 1.1, 0.07); const [a, b] = P(k); n === 0 ? one(a, b, MIRIAM, 7, 1, now) : n === 1 ? aaron(a, b, 7, now) : moses(a, b, 1.7); }); },
    down: ({ s, now }) => { const k = ramp(s, 0.4, 6); door(now, { y: lerp(-230, 0, k), fire: 0.35 + 0.35 * k }); one(262, 222, MIRIAM, 7, 1, now); aaron(300, 236, 7, now); moses(346, 226, 1.8); },
    two: ({ s, now }) => { g.save(); push(g, ramp(s, 0.6, 4.6), 1.7, 184, 184); const k = ramp(s, 0.4, 4.4); door(now, { fire: 0.7 }); const A = (t) => [lerp(262, 204, t), lerp(222, 226, t)], B = (t) => [lerp(300, 226, t), lerp(236, 248, t)]; prints(A, k, MIRIAM, 1.2, 0.16); prints(B, k, AARON, 1.2, 0.13); one(...A(k), MIRIAM, 7, 1, now); aaron(...B(k), 7, now); moses(346, 226, 1.8);g.restore();  },

    dream: ({ s, now }) => {
      // 夜里帐棚中一点光睡着；上面雾里浮着山、水、棕榈和月亮，看得见，看不清
      night(150, '#1f1b2e'); const k = ramp(s, 0.4, 5); glow(200, 90, 170, 0.2 * k, '170,160,230'); longTent(196, 252, 1.9, 0.5); one(196, 244, LAMP, 7, 1, now); words(200, 200, 200, 138, now, '200,190,250', k, 14, 26); fade(0.6 * k, () => { const w = (n) => Math.sin(now * 0.5 + n) * 3; shape([[84, 128], [130, 70, 176, 92], [214, 52, 250, 88], [290, 78, 320, 128]]); ink('214,206,250', 0.9, 1.6); shape([[104, 128], [146, 90, 180, 108], [216, 80, 246, 106], [280, 98, 300, 128]]); ink('214,206,250', 0.5, 1); K.palm(140 + w(0), 132, 34, 1); K.palm(262 + w(2), 134, 40, 1); for (let n = 0; n < 5; n++) { path(Array.from({ length: 14 }, (_, m) => [112 + m * 14, 134 + n * 5 + Math.sin(m * 0.8 + now + n) * 2])); ink('170,200,255', 0.6 - n * 0.1, 1); } ell(328 + w(1), 58, 12, 12); fill('rgba(240,230,200,0.75)'); }); for (let m = 0; m < 7; m++) { const x = 90 + m * 38 + Math.sin(now * 0.3 + m) * 10, y = 96 + (m % 3) * 18; ell(x, y, 46, 9); fill(`rgba(120,120,176,${0.16 * k})`); }
    },
    house: ({ s, now }) => { const k = ramp(s, 0, 6); night(80, '#262238'); const V = ground({ x: lerp(200, 150, k), y: lerp(178, 196, k), k: lerp(1.08, 2.2, k) }); Q.whole(V, now, { lit: 0.6, fire: 0.8, levi: 1 }); const [x, y] = Q.V(V, 72, 0); glow(x, y, 90 * k + 20, 0.6 * k, GOLD); },
    clear: ({ s, now }) => {
      // 雾散开；光从云柱里一粒粒直直地走到摩西面前，再走回去
      door(now, { fire: 0.8 }); const k = ramp(s, 0.2, 3.4); moses(284, 216, 2.2); glow(284, 216, 70, 0.45, GOLD); for (let m = 0; m < 12; m++) { const t = (now * 0.24 + m / 12) % 1; spark(lerp(182, 272, t), 204 + (RND[m + 60] - 0.5) * 12, 2.7, CORE, k * Math.min(1, t * 6, (1 - t) * 6)); spark(lerp(272, 182, t), 222 + (RND[m + 80] - 0.5) * 12, 2.4, GOLD, k * Math.min(1, t * 6, (1 - t) * 6)); } for (let m = 0; m < 14; m++) { const x = L + m * 92 + (m % 2 ? 1 : -1) * k * 170; ell(x, 150 + (m % 4) * 26, 74, 13); fill(`rgba(120,124,164,${0.34 * (1 - k)})`); } one(330, 248, MIRIAM, 5, 0.7, now); aaron(362, 240, 5, now, 0.7);
    },
    leave: ({ s, now }) => { const k = ramp(s, 2.4, 7), h = ramp(s, 0, 1.8); door(now, { y: -k * 260, fire: 0.6 + 0.4 * h, a: 1 - ramp(s, 5.4, 7) }); glow(170, 150 - k * 200, 230, 0.5 * h * (1 - k), '240,110,70'); const b = ramp(s, 0.4, 3); one(lerp(204, 236, b), 230, MIRIAM, lerp(7, 5, b), 1, now); aaron(lerp(226, 268, b), 250, lerp(7, 5, b), now); moses(346, 226, 1.8); },

    snow: ({ s, now }) => { const k = ramp(s, 1, 6); land(118, 0.12); shrine(frontView({ x: 100, y: 176, k: 7.4 }), now, { screen: 1 }); cloud(120, lerp(20, -60, k), 60, 18, now, 0.4, 1 - k); glow(222, 222, 70 * k, 0.3 * k, PALE1); miriam(222, 222, 10, now, k); aaron(300, 238, 7.4, now); moses(358, 222, 1.8); },
    turn: ({ s, now }) => { land(118, 0.12); camp11(now, { lit: 0.3, a: 0.5, skip: (x, y) => y > 160 }); miriam(96, 224, 9, now, 1); const k = ramp(s, 1.6, 4.4), x = lerp(150, 236, k); glow(x, 240, 50, 0.35, AARON); prints((t) => [lerp(150, 236, t), 246], k, AARON, 1.2, 0.17); aaron(x, 240, 8, now); moses(306, 224, 2); words(x + 8, 232, 296, 220, now, AARON, ramp(s, 3.8, 5), 12, 14); },
    heal: ({ s, now }) => { night(140); const k = ramp(s, 0.2, 4); miriam(104, 226, 9, now, 1); aaron(300, 244, 7, now); glow(200, 218, 90, 0.5, GOLD); moses(200, 220, 2.3); for (let m = 0; m < 36; m++) { const t = (now * 0.24 + RND[m]) % 1; if (t < k * 1.1) spark(200 + (RND[m + 40] - 0.5) * 18 * (1 + t), 206 - t * 220, 2.3, GOLD, Math.sin(Math.PI * Math.min(1, t + 0.1))); } glow(200, -30, 170, 0.45 * ramp(s, 2, 5.6), CORE); },

    shut: ({ s, now }) => {
      // 营地在左边，一顶小帐棚孤零零立在右边很远的地方，她走过去
      land(108, 0.4); const V = ground({ x: 86, y: 156, k: 0.62 }); Q.whole(V, now, { lit: 0.6 }); longTent(330, 226, 0.9, 0.35); const P = (t) => [lerp(150, 318, t), lerp(186, 238, t) + Math.sin(t * 3) * 8], k = ramp(s, 0.4, 6.8); prints(P, k, PALE1, 1.3, 0.055); miriam(...P(k), 7, now, 1); for (const [x, y] of [[250, 176], [380, 184], [236, 250]]) shrub(x, y, 1);
    },
    seven: ({ s, now }) => {
      // 太阳一次次从左边升起、右边落下；她每天在帐棚前放一块小石头，一共七块
      const q = cl(s / 7.7) * 7, n = Math.min(6, Math.floor(q)), t = s > 7.7 ? 0.8 : q - n; day(0.3 + 0.24 * Math.sin(t * Math.PI)); glow(lerp(-20, 420, t), 118 - Math.sin(t * Math.PI) * 92, 90, 0.4, GOLD); sun(lerp(-20, 420, t), 118 - Math.sin(t * Math.PI) * 92, 11, now); far(118, 0.8); earth(120, '#33293a', SAND, 0.5); fade(0.8, () => { for (const [x, y, z] of [[-160, 136, 0.3], [-120, 132, 0.28], [-80, 137, 0.32], [-40, 133, 0.28], [0, 138, 0.3], [36, 134, 0.26]]) longTent(x, y, z, 0.6); }); longTent(222, 218, 1.7, 0.4); miriam(238, 230, 9, now, 1 - 0.1 * q); for (let m = 0; m <= n; m++) { const x = 112 + m * 30 + (RND[m + 200] - 0.5) * 9, y = 252 + (RND[m + 220] - 0.5) * 8; ell(x, y, 7.4 + RND[m] * 2, 5); fill('#645c78'); ink('206,198,220', 1, 1); }
    },
    back: ({ s, now }) => { land(112, 0.42); const k = ramp(s, 0.6, 6), P = (t) => [lerp(420, 236, t), 232 + Math.sin(t * 3) * 10]; [[-110, 186, 3], [-50, 178, 0], [10, 184, 6], [64, 176, 9]].forEach(([x, y, i], n) => { Q.banner(x, y, 56, i, now); mass(x + 4, y + 8, 28, 9, 20, { c: TRIBES[i].c, r: 3, seed: n * 11 }); }); crowdAt(38, 76, 226, 90, 24, 17).forEach(([x, y]) => light(x + 14 * k, y, 4, LAMP, 1)); prints(P, k, MIRIAM, 1.3, 0.055); moses(192, 220, 1.9); aaron(182, 244, 7, now); const [x, y] = P(k); glow(x, y, 80, 0.45 * k, MIRIAM); miriam(x, y, 8.4, now, 1 - ramp(s, 0.4, 3)); },
    paran: ({ s, now }) => { land(102, 0.62); cloud(270, 62, 44, 16, now, 0.5); trek(now, [[3, 4, 5], 'tent', [0, 1, 2], 'holy', [6, 7, 8]], s / 6.6, 100, 0.16); const [x, y, z] = Q.road(0.13, 100); if (s > 3) one(x + 60, y + 18, MIRIAM, 6 * z, ramp(s, 3, 4.6), now); },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
