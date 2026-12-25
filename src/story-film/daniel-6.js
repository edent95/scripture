// 《但以理书》第 6 章，「讲成故事」的写法：找不到把柄的人，自己按下去的印，一夜没睡的王，和一扇没有关上的窗。
// 人物长相在 bible-stage.js。p 里的 cx、cy、z 是镜头；m 是这个布景里正在演哪一段（直接换，不慢慢变）。上帝和使者只画成光。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { BABYLON_FOLK, BED, HALL, babylonStage } from './babylon-stage.js';

const START = {
  throne: { cx: 200, cy: 140, z: 0.95, m: 0, day: 1, sad: 0 },
  desk: { cx: 200, cy: 150, z: 1.1, m: 0 },
  plot: { cx: 200, cy: 160, z: 1.1, m: 0, up: 0 },
  den: { cx: 200, cy: 130, z: 0.9, m: 0, light: 0, fall: 0 },
  seal: { cx: 200, cy: 140, z: 1, down: 0, m: 0 },
  street: { cx: 200, cy: 140, z: 0.95, m: 0, x: 0 },
  room: { cx: 200, cy: 145, z: 1, x: 60, day: 0.5, kneel: 0, hand: 0, dream: 0 },
  laws: { cx: 200, cy: 145, z: 1, sun: 0, m: 0 },
  pit: { cx: 200, cy: 150, z: 1, m: 0, t: 0, stone: 0, up: 0, hand: 0 },
  bed: { cx: 200, cy: 150, z: 1.05, m: 0, dark: 0 },
  run: { cx: 0, cy: 150, z: 1, x: 0 },
  gate: { cx: 200, cy: 140, z: 0.9, x: 0 },
};
export const BEATS = chain(START, [
  ['王位上换了人', 'throne', 7, { cx: 310, cy: 150, z: 1.6 }],
  ['国太大，他一个人看不过来', 'throne', 8, { m: 1, cx: 172, cy: 132, z: 0.72 }],
  ['就是那个读出墙上的字的老人', 'throne', 7, { m: 1, cx: 172, cy: 156, z: 1.9 }],
  ['各地的账都送到他桌上', 'desk', 8, { cx: 215, cy: 166, z: 1.5 }],
  ['王看在眼里', 'desk', 7, { m: 1, cx: 120, cy: 150, z: 1.25 }],
  ['另外那两个总长', 'desk', 6, { m: 2, cx: 290, cy: 146, z: 1.05 }],
  ['翻他的账，问他手下的人', 'street', 8, { m: 0, x: 1, cx: 215, cy: 168, z: 1.25 }],
  ['查了又查', 'plot', 6, { m: 0, cx: 250, cy: 176, z: 1.9 }],
  ['夜里，几个人关起门来', 'plot', 6, { m: 1, cx: 200, cy: 140, z: 0.85 }],
  ['除非在他的上帝的律法上找到', 'plot', 7, { m: 1, cx: 250, cy: 156, z: 1.6 }],
  ['这话说到了点子上', 'plot', 7, { m: 1, up: 1, cx: 200, cy: 160, z: 1.35 }],
  ['他们一起拥到王面前', 'throne', 7, { m: 2, cx: 222, cy: 146, z: 1.05 }],
  ['就要被扔进狮子坑', 'den', 8, { m: 0, light: 0.35, cx: 200, cy: 170, z: 1.25 }],
  ['但以理也是总长', 'throne', 7, { m: 2, cx: 294, cy: 150, z: 1.75 }],
  ['把它写下并签押', 'throne', 7, { m: 3, cx: 264, cy: 166, z: 1.6 }],
  ['王拿起印', 'seal', 6, { down: 1, cx: 200, cy: 146, z: 1.25 }],
  ['但以理听说了', 'street', 7, { m: 1, x: 1, cx: 250, cy: 150, z: 1 }],
  ['他上了楼', 'room', 8, { x: 168, cx: 236, cy: 138, z: 1.05 }],
  ['他可以把窗关上', 'room', 6, { x: 256, hand: 1, cx: 252, cy: 140, z: 1.5 }],
  ['他没有关', 'room', 7, { x: 190, hand: 0, kneel: 1, cx: 212, cy: 168, z: 1.55 }],
  ['早晨，中午，晚上', 'room', 9, { x: 190, kneel: 1, day: 1, cx: 240, cy: 140, z: 0.95 }],
  ['楼下的街上，有人站住了', 'street', 6, { m: 2, cx: 170, cy: 170, z: 1.5 }],
  ['他们拥到一起，都看见了', 'street', 7, { m: 3, cx: 230, cy: 118, z: 1.1 }],
  ['他们先去问王一句话', 'throne', 6, { m: 4, cx: 206, cy: 150, z: 1.2 }],
  ['这话是真的', 'throne', 6, { m: 4, cx: 318, cy: 148, z: 2 }],
  ['王啊，那个但以理', 'throne', 7, { m: 5, cx: 192, cy: 150, z: 1.5 }],
  ['王一听，心就沉了下去', 'throne', 7, { m: 5, sad: 1, cx: 318, cy: 154, z: 2.4 }],
  ['他叫人把法律都搬出来', 'laws', 7, { sun: 0.15, cx: 190, cy: 168, z: 1.45 }],
  ['太阳从这扇窗走到那扇窗', 'laws', 9, { sun: 1, cx: 200, cy: 120, z: 0.85 }],
  ['那些人又来了', 'laws', 7, { m: 1, sun: 1.1, cx: 236, cy: 150, z: 1.06 }],
  ['王看着自己的印', 'laws', 6, { m: 2, cx: 168, cy: 170, z: 2.7 }],
  ['王下了令。人把但以理带来了', 'pit', 7, { m: 0, cx: 200, cy: 140, z: 0.85 }],
  ['坑口黑洞洞的', 'den', 7, { m: 0, light: 0.5, cx: 190, cy: 184, z: 1.6 }],
  ['你一直事奉的上帝，」王对他说', 'pit', 8, { m: 0, hand: 1, cx: 108, cy: 158, z: 1.8 }],
  ['但以理回答了什么', 'den', 7, { m: 1, light: 0.8, fall: 1, cx: 200, cy: 110, z: 0.8 }],
  ['一块石头推过来', 'pit', 7, { m: 1, stone: 1, cx: 190, cy: 170, z: 1.3 }],
  ['王用自己的印把它封住', 'pit', 7, { m: 2, stone: 1, cx: 214, cy: 186, z: 1.9 }],
  ['又是这个印', 'seal', 5, { m: 1, down: 1, cx: 200, cy: 146, z: 1.6 }],
  ['王回到宫里', 'bed', 7, { m: 0, cx: 300, cy: 158, z: 1.35 }],
  ['他躺下，又坐起来', 'bed', 7, { m: 1, dark: 1, cx: 214, cy: 160, z: 1.5 }],
  ['那块石头底下，现在怎么样了', 'pit', 7, { m: 3, stone: 1, t: 1, cx: 200, cy: 150, z: 0.95 }],
  ['他等着天亮', 'bed', 7, { m: 2, dark: 1, cx: 318, cy: 136, z: 1.35 }],
  ['天刚发白', 'run', 8, { x: 1, cx: 210, cy: 156, z: 1.15 }],
  ['石头还在，印也还在', 'pit', 6, { m: 4, stone: 1, t: 2, cx: 190, cy: 176, z: 1.5 }],
  ['活着的上帝的仆人', 'pit', 8, { m: 5, stone: 1, t: 2, cx: 160, cy: 166, z: 1.6 }],
  ['他停下来，听', 'pit', 5, { m: 5, stone: 1, t: 2, hand: 1, cx: 142, cy: 182, z: 2.6 }],
  ['声音是从石头底下传上来的', 'den', 7, { m: 2, light: 0.3, cx: 200, cy: 120, z: 0.85 }],
  ['我的上帝差了他的使者', 'den', 8, { m: 2, light: 1, cx: 200, cy: 158, z: 1.25 }],
  ['坑底下，几头狮子趴在他旁边', 'den', 7, { m: 2, light: 0.9, cx: 276, cy: 200, z: 2.1 }],
  ['我在他面前被发现是清白的', 'den', 7, { m: 2, light: 0.9, cx: 196, cy: 180, z: 2.2 }],
  ['王高兴极了', 'pit', 6, { m: 6, stone: 0, t: 2.4, cx: 200, cy: 150, z: 1.05 }],
  ['老人一点一点升上来', 'pit', 8, { m: 6, up: 1, t: 2.5, cx: 196, cy: 146, z: 1.2 }],
  ['为什么？经文是这样写的', 'pit', 7, { m: 7, up: 1, t: 2.7, cx: 176, cy: 146, z: 1.9 }],
  ['王又下了一道令', 'pit', 7, { m: 8, t: 0.55, cx: 290, cy: 132, z: 0.75 }],
  ['大利乌写了一封信', 'throne', 7, { m: 6, cx: 252, cy: 156, z: 1.35 }],
  ['送信的人骑着马', 'gate', 9, { x: 1, cx: 220, cy: 146, z: 1.05 }],
  ['从大利乌的时候，到波斯人古列', 'desk', 7, { m: 3, cx: 205, cy: 156, z: 1.25 }],
  ['他回到家，上了楼', 'room', 7, { x: 180, day: 1, cx: 250, cy: 134, z: 1.15 }],
  ['他跪了下来', 'room', 7, { x: 190, day: 1.1, kneel: 1, cx: 200, cy: 164, z: 1.8 }],
  ['他替王解过梦', 'room', 9, { x: 190, day: 1.6, kneel: 1, dream: 1, cx: 236, cy: 138, z: 1.02 }],
]);

const mix = (a, b, t) => { const h = (c, i) => parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return `rgb(${[0, 1, 2].map((i) => Math.round(lerp(h(a, i), h(b, i), cl(t)))).join(',')})`; };

const sets = (K) => {
  const { g } = K;
  const S = bibleStage(K, {
    ...BABYLON_FOLK,
    dariusnight: { ...FOLK.darius, crown: 0 },
    plotter: { skin: '#94603d', hair: '#17131a', top: '#7a3a3a', edge: '#e8cf9a', cloth: '#7a3a3a', shade: '#5c2a2c', sash: '#d9a24a', gown: 1, beard: '#17131a', turban: '#c98a3c' },
    plotter2: { skin: '#a26a44', hair: '#3a2a22', top: '#5a5f3a', edge: '#e8cf9a', cloth: '#5a5f3a', shade: '#44482a', sash: '#c9a26a', gown: 1, beard: '#3a2a22', turban: '#8c9a5a' },
    satrap: { skin: '#a56b45', hair: '#2a1c1a', top: '#8a6a9a', edge: '#e8cf9a', cloth: '#8a6a9a', shade: '#6a4f78', sash: '#e0b860', gown: 1, beard: '#2a1c1a', wrap: '#e6d8b4', band: '#6a4f78' },
    satrap2: { skin: '#94603d', hair: '#5a4636', top: '#b0713f', edge: '#e8cf9a', cloth: '#b0713f', shade: '#8a5630', sash: '#3f6f5a', gown: 1, beard: '#5a4636' },
  });
  const { poly, limb, box, oval, glow, fade, put, wash, lens, person, steed, oil, cam, flat, sky, house, palm, dust } = S;
  const Y = babylonStage(S, K);
  const TEAM = ['plotter', 'plotter2', 'satrap', 'satrap2'];
  const kneel = Y.kneelRobe;
  /** 泥板（那时候的文书写在泥板上）：几道压痕，不是字 */
  const tablet = (x, y, k = 1, c = '#c98f5e', rot = 0) => put(x, y, k, () => { box(-9, -12, 18, 24, c, 4); for (let n = 0; n < 4; n++) limb([[-5.5, -7 + n * 4.6], [5 - (n % 2) * 3, -7 + n * 4.6]], 'rgba(90,50,30,.4)', 1.4); }, rot);
  const pile = Y.pile;
  /** 和大殿一样的墙与地，留给开着高窗的屋子用。day 1 白天 → 0 夜里 */
  const wall = (day) => { const n = 1 - day; box(-1600, -900, 3600, 1130, Y.mix('#a8806e', '#e2c096', day)); Y.glaze(-1500, -46, 3400, 40, n * 0.6, 10); Y.rosettes(-1500, 1900, -2, 5, 24, n * 0.5); box(-1500, 193, 3400, 4, '#a8433f'); box(-1500, 197, 3400, 34, Y.mix('#8f6a60', '#d0a97c', day)); flat(228, Y.mix('#7f5a56', '#c4926a', day)); for (let q = -14; q < 20; q++) limb([[q * 90, 228], [(q * 90 - 200) * 1.8 + 200, 350]], 'rgba(90,52,40,.2)', 1.6); };
  const lion = Y.beast;
  /** 印：短短一根石头滚筒 */
  const seal = (x, y, k, rot = 0) => put(x, y, k, () => { box(-5, -10, 10, 20, '#2f5f9a', 2); box(-6, -12, 12, 4, '#f0c46a', 1); box(-6, 8, 12, 4, '#f0c46a', 1); }, rot);

  return {
    throne({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, w = Math.sin(now * 1.3);
      // 大殿的宝座在右边朝左；下面的人照「王在左边」写，整个翻过来
      Y.hall(v, now); lens(v, 1, () => put(422, 0, 1, () => {
        const kh = m === 3 ? [32, -52] : m === 6 ? [32, -66 + w * 2] : m === 1 ? [30, -60] : null;
        person('darius', 100, HALL.dais, { sit: 1, seat: HALL.sitH, lean: 0.03 + p.sad * 0.3, nod: p.sad * 0.4, h1: p.sad > 0.4 ? [24, -46] : kh, h2: p.sad > 0.4 ? [20, -44] : null, breath: w * 0.6 });
        if (m === 0) { person('servant', 24, 214, { h1: [20, -70] }); limb([[44, 144], [44, 72]], '#c9a26a', 3); for (let n = -3; n <= 3; n++) limb([[44, 74], [44 + n * 7 + w * 2, 42 - (3 - Math.abs(n)) * 4]], '#e6ecd8', 5); for (const x of [250, 330]) person('soldier', x, 232, { face: -1, h1: [16, -56] }); for (const x of [234, 314]) limb([[x, 240], [x, 118]], '#c9a26a', 3); }
        if (m === 1) { person('plotter', 204, 240, { face: -1 }); person('danielold', 256, 240, { face: -1, h1: [18, -58], h2: [14, -56] }); tablet(238, 184, 0.8); person('plotter2', 308, 240, { face: -1, nod: 0.05 }); const C = ['#8a6a9a', '#b0713f', '#5a8a94', '#c9b48a', '#7a8f5a']; for (let r = 0; r < 2; r++) for (let n = 0; n < 16; n++) { const x = 356 + n * 27 + r * 13, y = 224 + r * 18; box(x - 8, y - 58, 16, 58, C[(n + r * 2) % 5], 7); oval(x, y - 66, 7, 8, '#a26a44'); oval(x + 2, y - 70, 7, 5, r ? '#d9c49a' : '#3a2a22'); } }
        if (m === 2) TEAM.concat(TEAM).slice(0, 7).forEach((q, n) => person(q, 204 + n * 36, 240 + (n % 2) * 10, { face: -1, lean: n === 0 ? 0.35 : 0.14, h1: n % 2 ? null : [26, -84 + w * 2 + n], h2: n % 3 ? null : [16, -88 + w * 2] }));
        if (m === 3) { person('plotter', 186, 238, { face: -1, lean: 0.3, h1: [38, -58], h2: [34, -54] }); tablet(146, 172, 1.2); person('plotter2', 236, 240, { face: -1, lean: 0.1 }); person('satrap', 280, 234, { face: -1 }); person('satrap2', 322, 240, { face: -1 }); }
        if (m === 4) TEAM.forEach((q, n) => person(q, 206 + n * 46, 240 + (n % 2) * 6, { face: -1, lean: n ? 0.08 : 0.22, h1: n ? null : [28, -66], h2: n ? null : [20, -62] }));
        if (m === 5) TEAM.forEach((q, n) => person(q, 206 + n * 46, 240 + (n % 2) * 6, { face: n === 1 ? 1 : -1, lean: n ? 0.05 : 0.15, h1: n === 0 ? [34, -78 + w] : n === 1 ? [36, -84] : null }));
        if (m === 6) { box(200, 218, 60, 22, '#7a4a30', 3); person('man', 272, 242, { face: -1, sit: 1, seat: 12, lean: 0.35, nod: 0.25, h1: [35, -30 + w], h2: [40, -26] }); tablet(232, 210, 1, '#c98f5e', -1.3); limb([[236, 212], [244 + w, 196]], '#f0e0b8', 2); person('danielold', 330, 236, { face: -1 }); for (const x of [386, 424]) person('servant', x, 236, { face: -1, h1: [18, -56] }); }
      }, 0, -1));
    },
    /** 但以理的桌子：各地送来的泥板 */
    desk({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, w = Math.sin(now * 1.2);
      wash(['#c9a070', '#e6c894']); lens(v, 1, () => {
        box(-1600, -900, 3600, 1130, '#d3ae7c'); box(-1600, 170, 3600, 60, '#a87850'); for (let n = 0; n < 60; n++) box(-700 + RN[n] * 1700, -120 + RN[n + 60] * 280, 22, 5, 'rgba(120,80,50,.16)', 2);
        for (const x of [-420, 40, 470, 760]) { box(x - 32, 60, 64, 172, '#7a4a34', 26); box(x - 25, 68, 50, 164, m === 3 ? '#f2c890' : '#9ccad2', 22); }
        for (const x of [-240, 250, 940]) for (let r = 0; r < 3; r++) { box(x - 62, 62 + r * 36, 124, 5, '#7a4a30'); for (let n = 0; n < 8; n++) box(x - 58 + n * 15, 42 + r * 36 + (n % 3) * 3, 11, 20 - (n % 3) * 3, n % 2 ? '#b57a4c' : '#c98f5e', 2); }
        flat(226, '#8f6248'); for (let n = -10; n < 24; n++) limb([[n * 60, 226], [n * 60 - 50, 330]], '#7c5440', 1.6);
        if (m === 1) { person('darius', 44, 230, { h1: [16, -56], h2: [14, -54], breath: w * 0.5 }); }
        box(178, 184, 100, 7, '#7a4a30', 2); box(186, 190, 7, 44, '#64402a'); box(262, 190, 7, 44, '#64402a'); box(134, 208, 28, 26, '#64402a', 3);
        person('danielold', 150, 234, { sit: 1, seat: 26, lean: 0.16, nod: 0.25, h1: [39, -52 + w], h2: [34, -50] }); tablet(196, 178, 0.9, '#c98f5e', 0.2); pile(252, 184, m === 3 ? 3 : 6);
        if (m === 0) { person('servant', 322, 234, { face: -1, lean: 0.2, h1: [30, -50], h2: [26, -46] }); box(276, 178, 26, 22, '#b5985e', 6); limb([[278, 184], [300, 184]], '#7a5a30', 2); for (const [x, y] of [[372, 236], [396, 240]]) { oval(x, y - 14, 13, 16, '#c9ab6e'); limb([[x - 5, y - 28], [x + 5, y - 28]], '#7a5a30', 3); } person('man2', 436, 234, { face: -1, h1: [18, -54] }); tablet(418, 180, 0.8); }
        if (m === 1) person('man2', 330, 234, { face: -1, h1: [30, -56] });
        if (m === 2) { person('plotter', 352, 240, { k: 1.08, face: -1, nod: 0.05 }); person('plotter2', 396, 238, { k: 1.08, face: -1, h1: [26, -92], lean: 0.2 }); }
        if (m === 3) { person('servant', 326, 234, { face: -1, lean: 0.1, h1: [26, -54], h2: [22, -50] }); tablet(298, 180, 0.9); }
      });
      if (m === 2) { g.fillStyle = 'rgba(40,18,40,.22)'; g.fillRect(-900, -700, 2400, 1700); }
    },
    plot({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, w = Math.sin(now * 1.4), u = p.up;
      wash(['#120f22', '#2a1d30']); lens(v, 1, () => {
        box(-1600, -900, 3600, 1130, '#33253a'); for (let n = 0; n < 60; n++) box(-600 + RN[n] * 1600, -80 + RN[n + 70] * 290, 24, 6, 'rgba(0,0,0,.14)', 2); box(300, 30, 44, 60, '#171a38', 3); glow(200, 160, 200, 0.55, '255,180,96'); flat(228, '#241a2a');
        person('plotter', 100, 238, { sit: 1, seat: 24, lean: 0.3 - 0.2 * u, nod: 0.3 - 0.42 * u, h1: [36, -46], h2: [32, -44] }); person('satrap', 156, 226, { lean: 0.3 - 0.26 * u, nod: 0.25 - 0.3 * u });
        person('satrap2', 230, 226, { face: -1, lean: 0.25 - 0.2 * u, nod: 0.2 - 0.25 * u });
        box(132, 190, 140, 8, '#6b4530', 2); box(142, 198, 8, 40, '#54351f'); box(254, 198, 8, 40, '#54351f'); pile(156, 190, 6, 3); pile(244, 190, m ? 7 : 4, 12); pile(184, 190, 2, 20); oil(200, 188, 1.15, now);
        const toss = m === 0 ? Math.sin(now * 1.1) : 0; person('plotter2', 304, 238, { face: -1, sit: 1, seat: 24, lean: 0.24 - 0.14 * u, nod: m ? 0 : 0.3, h1: m ? [32, -78 + w * 2] : [36, -50 + toss * 7], h2: [34, -46] }); if (!m) tablet(266, 182 + toss * 7, 0.9, '#c98f5e', 0.3);
        for (const x of [100, 304]) box(x - 12, 216, 26, 22, '#54351f', 2);
      });
    },
    /** 坑底下 */
    den({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m, L = p.light;
      wash(['#0a0812', '#171019']); lens(v, 1, () => {
        box(-1600, -900, 3600, 1140, '#1c1520'); for (let r = 0; r < 11; r++) for (let n = -14; n < 28; n++) if (RN[(r * 31 + n + 40) % 500] > 0.35) box(n * 44 + (r % 2) * 22, -80 + r * 28, 38, 22, mix('#231a28', '#5a4636', L * (1 - Math.min(1, Math.abs(n * 44 - 200) / 300))), 3);
        flat(224, '#2a1f24'); oval(200, 252, 250, 38, mix('#2e2226', '#6b5440', L));
        const c = m === 2 ? '255,240,200' : '240,190,150'; g.save(); g.globalAlpha = 0.34 * L; poly([[160, -60], [240, -60], [320, 262], [80, 262]], `rgb(${c})`); g.restore(); oval(200, -60, 46, 12, m === 2 && L < 0.5 ? '#3a3030' : `rgb(${c})`); glow(200, 60, 170, 0.5 * L, c);
        if (m === 0) { const a = Math.sin(now * 0.5) * 40; lion(120 + a, 236, 1.1, now, { go: 1, low: 0.6 }); lion(290 - a * 0.7, 250, 1.25, now, { face: -1, go: 1, open: 1 }); lion(40, 226, 0.95, now, { lie: 1 }); lion(396, 226, 0.95, now, { face: -1, lie: 1 }); }
        if (m === 1) { lion(70, 238, 1.1, now, { low: -0.7 }); lion(330, 240, 1.15, now, { face: -1, low: -0.7 }); lion(400, 226, 0.95, now, { face: -1, lie: 1 }); const y = lerp(-30, 238, p.fall * p.fall); person('danielold', 200, y, { k: 0.95, face: 1, h1: [lerp(18, 20, ramp(p.fall, 0.85, 1)), lerp(-112, -56, ramp(p.fall, 0.85, 1))], h2: [lerp(-12, 16, ramp(p.fall, 0.85, 1)), lerp(-110, -54, ramp(p.fall, 0.85, 1))], lean: 0.05 }); }
        if (m === 2) {
          glow(200, 150, 150, 0.55 * L, '255,244,214'); for (let n = 0; n < 22; n++) { const u = (((RN[n] + now * 0.05) % 1) + 1) % 1; oval(200 + (RN[n + 30] - 0.5) * 170, -30 + u * 250, 1.5, 1.5, `rgba(255,246,220,${0.8 * L * Math.sin(Math.PI * u)})`); }
          lion(74, 230, 1.05, now, { lie: 1 }); lion(340, 226, 1, now, { face: -1, lie: 1 }); person('danielold', 190, 240, { sit: 1, legs: 'cross', seat: 12, nod: -0.2, lean: -0.02, h1: [34, -26], breath: Math.sin(now * 1.3) * 0.6 }); lion(282, 252, 1.2, now, { face: -1, lie: 1, low: 0.5 }); lion(108, 264, 1.15, now, { lie: 1, low: 0.4 });
        }
      });
    },
    /** 手把印按进湿泥 */
    seal({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, d = ramp(p.down, 0.1, 0.75), up = ramp(p.down, 0.8, 1);
      wash(m ? ['#241a30', '#5a3a44'] : ['#5a3a30', '#8a5a40']); glow(200, 90, 260, 0.4); lens(v, 1, () => {
        if (m) { oval(200, 214, 300, 60, '#8f7a6a'); oval(200, 226, 300, 60, '#75614f'); poly([[90, 186], [310, 180], [322, 214], [84, 220]], '#b57a4c'); } else { box(-1500, 200, 3400, 500, '#6b4530'); limb([[-1500, 200], [1900, 200]], '#8f5f40', 4); poly([[96, 178], [304, 178], [322, 216], [78, 216]], '#c98f5e'); poly([[78, 216], [322, 216], [318, 228], [82, 228]], '#a56f44'); for (let r = 0; r < 3; r++) for (let n = 0; n < 9; n++) limb([[112 + n * 21 - r * 3, 184 + r * 4.6], [124 + n * 21 - r * 3 - (n % 3) * 3, 184 + r * 4.6]], 'rgba(90,50,30,.4)', 1.6); }
        const y = lerp(110, 178, d) - up * 34, x = 214; if (d > 0.9) { oval(214, 200, 26, 9, '#8f5c38'); oval(214, 201, 21, 6.4, '#a06a42'); for (let n = 0; n < 6; n++) limb([[200 + n * 5.4, 198], [203 + n * 5, 204]], '#7a4a2c', 1.8); }
        limb([[-60, 40], [60, 84], [x - 28, y - 14]], '#3f7f5f', 44); limb([[92, 92], [x - 34, y - 16]], '#f4cf7d', 38); limb([[x - 40, y - 18], [x - 6, y - 6]], '#a8714a', 27); limb([[x - 8, y - 14], [x + 14, y - 2], [x + 6, y + 10]], '#a8714a', 11); limb([[x - 12, y - 2], [x - 2, y + 9]], '#96623f', 11); put(x + 2, y + 12, 1.5, () => seal(0, 0, 1)); limb([[x + 2, y - 10], [x + 14, y + 4]], '#a8714a', 10);
      });
    },
    /** 但以理家门口的街：楼上有窗 */
    street({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, eve = m === 2 || m === 3;
      sky(eve ? 'dusk' : 'day', v, now, { hills: ['#8a7f9a', '#7a6a7a'], y: 170 });
      lens(v, 0.7, () => { for (let n = -4; n < 10; n++) house(n * 96 + 20, 214, 1.4 + RN[n + 10] * 0.5, 0, n % 2 ? '#c9a878' : '#d3b488', '#a88a5e'); });
      lens(v, 1, () => {
        box(256, 26, 164, 206, '#d8b888'); box(384, 26, 36, 206, '#b8966a'); box(248, 18, 180, 10, '#a8845a', 2); box(256, 118, 164, 5, '#a8845a'); box(276, 158, 34, 74, '#6b4530', 14); for (let n = 0; n < 14; n++) box(262 + RN[n] * 110, 126 + RN[n + 20] * 80, 14, 4, 'rgba(120,80,50,.2)', 2);
        box(306, 46, 52, 62, '#7a5236', 3); box(311, 51, 42, 54, eve ? '#ffcf86' : '#4a3a44'); if (eve) { glow(332, 78, 60, 0.5); g.save(); g.beginPath(); g.rect(311, 51, 42, 54); g.clip(); person('danielold', 336, 146, { k: 0.82, face: -1, nod: 0.12, h1: [18, -76], h2: [16, -74] }); g.restore(); box(311, 98, 42, 7, '#7a5236'); } box(294, 46, 13, 62, '#8f5f40', 2); box(357, 46, 13, 62, '#8f5f40', 2);
        palm(470, 232, 1.5, now); flat(230, eve ? '#9a6a54' : '#c9a072'); for (let n = 0; n < 40; n++) oval(-500 + RN[n] * 1300, 238 + RN[n + 40] * 50, 8, 1.6, 'rgba(110,70,50,.25)');
        if (m === 0) { const x = lerp(60, 250, p.x), st = p.x < 0.99 ? now * 6 : null; person('danielold', x, 240, { step: st, h1: [18, -56] }); tablet(x + 19, 180, 0.8); person('plotter2', x - 104, 238, { step: st, lean: 0.14 }); person('plotter', x - 146, 244, { step: st, lean: 0.14 }); person('man', 330, 238, { face: -1 }); }
        if (m === 1) { const x = lerp(20, 252, p.x), st = p.x < 0.99 ? now * 5.5 : null; person('danielold', x, 240, { step: st, nod: 0.08 }); person('woman', 400, 238, { face: -1 }); person('child', 430, 240, { k: 0.65, face: -1 }); }
        if (m === 2) { person('plotter2', 170, 242, { nod: -0.42, lean: -0.06 }); person('woman2', 66, 238, { face: -1, step: now * 4 }); }
        if (m === 3) { TEAM.forEach((q, n) => person(q, 90 + n * 42, 238 + (n % 2) * 8, { nod: -0.36, lean: -0.05, h1: n === 3 ? [28, -92] : null })); }
      });
    },
    /** 楼上的屋子：窗朝着耶路撒冷。day 0 早晨 → 0.5 中午 → 1 傍晚 → 1.6 夜里 */
    room({ now, p }) {
      const v = cam(p, now); Y.upper(v, now, { day: p.day, dream: p.dream }); lens(v, 1, () => {
        const kn = p.kneel, x = p.x; if (kn > 0.5) kneel('danielold', x, 246, { nod: 0.12, lean: 0.06, h1: [20, -58], h2: [17, -56], breath: Math.sin(now * 1.2) * 0.6 }); else person('danielold', x, 246, { face: p.hand > 0.4 ? -1 : 1, step: (p.hand < 0.02 && kn < 0.02 && x < 160) || (p.hand > 0.02 && p.hand < 0.4) ? now * 5 : null, sit: kn * 0.92, seat: 14, nod: -0.05, h1: p.hand > 0.4 ? [lerp(8, 31, ramp(p.hand, 0.4, 1)), lerp(-42, -84, ramp(p.hand, 0.4, 1))] : null });
      });
    },
    /** 一条一条找：太阳从左边的窗走到右边的窗 */
    laws({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, u = p.sun, day = u < 0.6 ? 1 : lerp(1, 0.35, cl((u - 0.6) / 0.5)), w = Math.sin(now * 1.4);
      wash(['#5a4048', '#8a6454']); lens(v, 1, () => {
        wall(day); const X = [-90, 100, 290, 480]; for (const x of X) { box(x - 30, 16, 60, 106, '#2b63a6', 26); g.save(); g.beginPath(); g.roundRect(x - 24, 22, 48, 98, 22); g.clip(); box(x - 26, 20, 54, 102, mix('#e08a5c', '#a9d3dc', (day - 0.35) / 0.65)); const sx = lerp(84, 304, cl(u)), sy = 62 - Math.sin(cl(u) * Math.PI) * 34 + ramp(u, 0.75, 1.1) * 58; glow(sx, sy, 60, 0.7); oval(sx, sy, 12, 12, '#fff0bd'); g.restore(); }
        poly([[lerp(76, 266, cl(u)), 122], [lerp(124, 314, cl(u)), 122], [lerp(260, 220, cl(u)), 290], [lerp(130, 90, cl(u)), 290]], `rgba(255,226,160,${0.16 * day})`);
        box(130, 186, 130, 8, '#7a4a30', 2); box(140, 194, 8, 44, '#5d3823'); box(242, 194, 8, 44, '#5d3823'); pile(228, 186, 8, 4); pile(200, 186, 4, 14); pile(24, 246, 9, 2); pile(54, 250, 6, 9); pile(286, 248, 7, 22); pile(-6, 250, 5, 30);
        box(82, 212, 30, 28, '#7a4a30', 3);
        if (m < 2) person('darius', 98, 240, { sit: 1, seat: 28, lean: 0.24, nod: m ? -0.05 : 0.3 + w * 0.05, h1: [40, -58 + w * 2], h2: [36, -54] }); else { person('darius', 98, 240, { sit: 1, seat: 28, lean: 0.2, nod: 0.5, h1: [38, -62], h2: [33, -58] }); seal(140, 172, 0.85, 0.5); }
        if (m === 0) { tablet(144, 178, 1, '#c98f5e', 0.25); person('servant', 330, 240, { face: -1, lean: 0.12, h1: [28, -56], h2: [24, -52] }); pile(300, 186, 4, 7); person('man', 376, 238, { face: -1, nod: 0.2, h1: [18, -58] }); tablet(358, 178, 0.9); }
        if (m === 1) TEAM.forEach((q, n) => person(q, 326 + n * 40, 240 + (n % 2) * 6, { face: -1, lean: n ? 0.04 : 0.16, h1: n ? [12, -50] : [34, -74], h2: n ? [10, -48] : null })); if (m === 2) TEAM.slice(0, 3).forEach((q, n) => person(q, 326 + n * 40, 240, { face: -1 }));
      });
    },
    /** 狮子坑口。t 0 傍晚、1 夜里、2 天亮、3 早晨 */
    pit({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, t = B.p.t, kind = t < 0.9 ? 'dusk' : t < 1.5 ? 'night' : t < 2.45 ? 'dawn' : 'day', w = Math.sin(now * 1.3), dim = kind === 'night' ? 1 : 0;
      sky(kind, v, now, { sun: kind === 'night' ? [310, 40, 13] : kind === 'dusk' ? [330, 118, 16] : kind === 'dawn' ? [90, 132, 15] : null, hills: dim ? ['#20264a', '#191d3c'] : ['#8a6a86', '#6f566e'] });
      lens(v, 0.55, () => { const c = dim ? '#141833' : kind === 'dusk' ? '#5c4058' : '#8f7484'; box(-900, 160, 2600, 60, c); for (let n = -20; n < 50; n++) box(n * 34, 150, 20, 12, c); for (const [x, h] of [[-60, 70], [60, 104], [150, 50], [430, 84]]) { box(x, 160 - h, 56, h + 50, c); for (let n = 0; n < 3; n++) box(x + n * 21, 152 - h, 13, 10, c); } });
      lens(v, 1, () => {
        const G1 = dim ? '#1c1f38' : kind === 'dusk' ? '#8f5f52' : '#c39a72', G2 = dim ? '#15182e' : kind === 'dusk' ? '#7a4e48' : '#a98260'; flat(214, G1); for (let n = 0; n < 40; n++) oval(-500 + RN[n] * 1300, 228 + RN[n + 40] * 70, 12, 2, G2);
        const near = m === 6 || m === 7, C1 = dim ? '#3a3d58' : '#a8917c', C2 = dim ? '#2c2f48' : '#8a745f';
        // 坑口：一圈石头
        oval(200, 238, 74, 21, C2); box(126, 224, 148, 14, C2); oval(200, 224, 74, 21, C1); oval(200, 224, 58, 15, '#0d0a14');
        for (let n = 0; n < 11; n++) { const a = Math.PI * (n / 10); limb([[200 + Math.cos(a) * 74, 225 + Math.sin(a) * 20], [200 + Math.cos(a) * 74, 238 + Math.sin(a) * 20]], 'rgba(40,28,30,.3)', 2); }
        if (m === 6 || m === 7) { // 拉上来
          const y = lerp(330, 206, p.up); g.save(); g.beginPath(); g.rect(-300, -600, 1000, 824); g.ellipse(200, 224, 58, 15, 0, 0, Math.PI); g.clip(); if (m === 6) { limb([[202, 62], [202, y - 104]], '#d9b878', 3.4); person('danielold', 200, y, { h1: [3, -108], h2: [1, -100], nod: -0.05 }); limb([[190, y - 58], [212, y - 56]], '#d9b878', 4); } g.restore();
          if (m === 6) { limb([[96, 246], [202, 58], [312, 246]], '#6b4530', 6); oval(202, 62, 7, 7, '#8f5f40'); limb([[202, 56], [338, 178]], '#d9b878', 3.4); const h = Math.sin(now * 3) * 4 * (1 - p.up); person('soldier', 366, 244, { face: -1, lean: -0.24, h1: [27, -64 + h], h2: [16, -56 + h] }); person('servant', 410, 244, { face: -1, lean: -0.24, h1: [30, -52 + h], h2: [16, -46 + h] }); limb([[338, 178], [440, 212]], '#d9b878', 3.4); person('darius', 74, 246, { lean: 0.2, h1: [30, -74 + w * 3], h2: [22, -80 - w * 3] }); }
          if (m === 7) { person('danielold', 206, 256, { face: -1, h1: [32, -62], nod: 0.04 }); person('darius', 142, 256, { lean: 0.08, h1: [31, -66], h2: [27, -56] }); person('soldier', 330, 246, { face: -1 }); }
        }
        // 石头
        const sx = lerp(20, 200, p.stone); if (!(m === 0 || m === 8)) { const yy = near ? 240 : lerp(238, 222, p.stone), X = near ? -20 : sx; oval(X, yy, 72, 20, dim ? '#33364f' : '#7f6c5c'); box(X - 72, yy - 14, 144, 14, dim ? '#33364f' : '#7f6c5c'); oval(X, yy - 14, 72, 20, dim ? '#4a4d68' : '#a39080'); for (let n = 0; n < 6; n++) oval(X - 46 + RN[n + 4] * 92, yy - 20 + RN[n + 14] * 12, 6, 1.6, 'rgba(50,40,40,.2)'); }
        const strap = m === 3 || m === 4 || m === 5 || m === 2; if (strap) { poly([[222, 218], [258, 212], [264, 246], [230, 252]], '#b57a4c'); const N = m === 2 ? 2 : 4; for (let n = 0; n < N; n++) { const X = 236 + (n % 2) * 15, Y = 224 + Math.floor(n / 2) * 13; oval(X, Y, 6, 4.6, '#8f5530'); limb([[X - 3, Y], [X + 3, Y - 1]], '#6d3d22', 1.6); } }
        if (m === 0) { person('darius', 60, 244, { h1: p.hand > 0.1 ? [30, -70] : null, lean: 0.08, nod: p.hand * 0.1 }); person('danielold', 144, 250, { face: -1, nod: 0.03, h1: [8, -44], h2: [4, -42] }); person('soldier', 320, 240, { face: -1 }); person('soldier', 360, 240, { face: -1 }); limb([[304, 246], [304, 120]], '#c9a26a', 3); limb([[344, 246], [344, 120]], '#c9a26a', 3); person('plotter', 412, 240, { face: -1 }); person('plotter2', 446, 244, { face: -1 }); person('satrap', 482, 240, { face: -1 }); }
        if (m === 1) { const st = p.stone < 0.98 ? now * 4 : null; person('soldier', sx - 98, 250, { lean: 0.5, h1: [38, -34], h2: [36, -26], step: st }); person('servant', sx - 122, 244, { lean: 0.5, h1: [38, -38], h2: [36, -30], step: st }); person('darius', 330, 244, { face: -1, nod: 0.3 }); person('plotter', 396, 240, { face: -1 }); person('plotter2', 432, 244, { face: -1 }); }
        if (m === 2) { person('darius', 296, 262, { face: -1, lean: 0.5, nod: 0.2, h1: [38, -34], h2: [20, -30] }); seal(257, 224, 0.7, 0.3); person('plotter', 346, 252, { face: -1, lean: 0.1, h1: [22, -56] }); person('satrap2', 384, 254, { face: -1, h1: [22, -56] }); person('plotter2', 420, 250, { face: -1 }); }
        if (m === 4) person('darius', 96, 250, { lean: 0.3, nod: 0.15, h1: [28, -52] });
        if (m === 5) kneel('darius', 122, 258, { lean: p.hand > 0.3 ? 0.5 : 0.28, nod: p.hand * 0.25, h1: p.hand > 0.3 ? [40, -34] : [24, -66 + w], h2: p.hand > 0.3 ? [36, -30] : [18, -70 + w] });
        if (m === 8) { person('darius', 60, 244, { h1: [38, -74] }); const q = 0.5 + now * 0.02; ['plotter', 'soldier', 'plotter2', 'satrap', 'soldier', 'satrap2'].forEach((c, n) => person(c, 330 + n * 46, 240 + (n % 2) * 6, { face: -1, nod: c === 'soldier' ? 0 : 0.45, step: null, h1: c === 'soldier' ? [14, -58] : [6, -42], k: 0.98 + q * 0 })); for (const x of [362, 500]) limb([[x, 246], [x, 124]], '#c9a26a', 3); }
        if (m === 1 || m === 8) dust(262, now, 0.1);
      });
      if (m === 8) { g.fillStyle = 'rgba(24,10,24,.35)'; g.fillRect(-900, -700, 2400, 1700); }
    },
    /** 王的寝宫 */
    bed({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, d = p.dark, w = Math.sin(now * 1.1), on = 0.75 * (1 - d);
      Y.bedroom(v, now, { night: 1, lamp: on }); lens(v, 1, () => {
        if (m === 0) { person('darius', 256, 226, { sit: 1, seat: 24, lean: 0.2, nod: 0.42, breath: w * 0.6 }); box(300, 204, 70, 7, '#8a5a3a', 2); limb([[308, 210], [304, 246]], '#6b4530', 5); limb([[362, 210], [366, 246]], '#6b4530', 5); oval(328, 202, 15, 4, '#e0b45c'); for (const [x, y, c] of [[320, 197, '#c98f4a'], [330, 195, '#d9a35c'], [336, 199, '#8c3f4a']]) oval(x, y, 6, 5, c); Y.vessel('jug', 356, 204, 0.7, 0, 0); person('cupbearer', 412, 244, { face: -1, lean: 0.25, nod: 0.2, h1: [12, -44] }); }
        if (m === 1) Y.sleeper('dariusnight', BED.x, BED.top, { up: 1, light: 0.35, now, nod: 0.25 + w * 0.02 });
        if (m === 2) person('dariusnight', 318, 244, { nod: -0.14, h1: [20, -86], breath: w * 0.6 });
      });
      Y.dim(0.2 * d);
    },
    /** 天刚发白，王在前面跑 */
    run({ s, now, p }) {
      const go = p.x, x = lerp(20, 190, go) + s * 14, v = { ...cam(p, now), cx: x + 26 };
      sky('dawn', v, now, { sun: [330, 150, 13], hills: ['#6f5880', '#584868'], y: 200 }); lens(v, 0.6, () => { for (let n = -6; n < 14; n++) { box(n * 90, 150 - (n % 3) * 14, 90, 90, '#6a5268'); for (let q = 0; q < 4; q++) box(n * 90 + q * 23, 142 - (n % 3) * 14, 14, 10, '#6a5268'); } for (const n of [0, 2, 5]) palm(n * 110 - 40, 224, 0.95, now); });
      lens(v, 1, () => { flat(228, '#a87a64'); for (let n = 0; n < 50; n++) oval(-500 + RN[n] * 1500, 240 + RN[n + 40] * 50, 13, 2, '#8f6454'); poly([[-900, 250], [1500, 238], [1500, 262], [-900, 276]], '#c09478'); person('darius', x, 252, { step: now * 9.5, lean: 0.32, nod: -0.12, h1: [28 + Math.sin(now * 9.5) * 8, -58], h2: [-6 - Math.sin(now * 9.5) * 12, -56] }); for (let n = 0; n < 4; n++) oval(x - 24 - n * 16, 252 - n * 2, 9 + n * 3, 4 + n, `rgba(240,214,180,${0.3 - n * 0.06})`); person('servant', x - 150, 250, { step: now * 8.4, lean: 0.26, h1: [24, -56] }); person('soldier', x - 206, 252, { step: now * 8, lean: 0.24, h1: [22, -52] }); });
    },
    /** 城门：送信的人出发 */
    gate({ now, p, s }) {
      const v = cam(p, now); Y.city(v, now, { gx: 60 }); lens(v, 1, () => {
        for (let n = 0; n < 4; n++) { const x = lerp(-60, 380, p.x) - n * 112 + s * 10, hop = Math.abs(Math.sin(now * 6 + n)) * 4; if (x < 62) continue; const k = lerp(0.62, 0.82, cl((x - 62) / 90)), y = lerp(244, 262, cl((x - 62) / 90)); fade(cl((x - 62) / 20), () => { steed(x, y - hop, k, now * 6 + n, n % 2 ? '#8a5a3c' : '#f0e6d4', n % 2 ? '#6d452d' : '#cdbfa8'); person(['servant', 'man', 'man2', 'servant'][n], x - 6, y - 26 * k / 0.82 - hop, { k: 0.9 * k, sit: 1, seat: 10, lean: 0.2, h1: [30, -34], h2: [26, -32] }); tablet(x - 18, y - 44 * k / 0.82 - hop, 0.6, '#c98f5e', 0.3); }); } dust(268, now, 0.2);
      });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
