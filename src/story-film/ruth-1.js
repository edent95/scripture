// 《路得记》第 1 章，「讲成故事」的写法：三块石头，三个女人，一个岔路口；路得拉住婆婆不放，两个人空着手回到伯利恒。
// 去摩押往右走，回犹大往左走，全章一致。演员与布景在 bible-stage.js；p 里的 cx、cy、z 是镜头。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';

const FORK = { cx: 205, cy: 162, z: 1.35, point: 0, open: 0, belly: 0, hug: 0, sob: 0, gone: 0, away: 0, grip: 0, vow: 0, turn: 0, go: 0, dim: 0, glow: 0, wind: 0.2, late: 0 };
const STONES = { cx: 200, cy: 165, z: 1.3, n: 1, night: 0, dawn: 0, three: 0 };
// 同一个地方过了一段时间再回来，用另一个名字起头（石头已经是三块、俄珥巴已经走了），不然会从最早的样子重新变一遍
const START = {
  home: { cx: 200, cy: 146, z: 1.1, go: 0, wide: 0 },
  valley: { cx: 200, cy: 140, z: 1.1, back: 0 }, valleyBack: { cx: 200, cy: 140, z: 1.25, back: 1 },
  stones: STONES, stonesNight: { ...STONES, n: 3, night: 1 }, stonesDawn: { ...STONES, n: 3, dawn: 1, three: 1 },
  room: { cx: 205, cy: 172, z: 1.3, men: 1, dim: 0 }, roomEmpty: { cx: 206, cy: 184, z: 1.7, men: 0, dim: 0.75 },
  news: { cx: 200, cy: 160, z: 1.15, up: 0 },
  pack: { cx: 200, cy: 180, z: 1.6, tie: 0 },
  road: { cx: 200, cy: 158, z: 1.1, look: 0 },
  fork: FORK, forkLate: { ...FORK, gone: 1, grip: 1, late: 1 },
  wait: { cx: 60, cy: 150, z: 1.2, u: 0 },
  promise: { cx: 200, cy: 150, z: 1.15 },
  camp: { cx: 190, cy: 172, z: 1.25 },
  hill: { cx: 230, cy: 150, z: 1.2 },
  town: { cx: 200, cy: 158, z: 1.2, near: 0, hush: 0, palm: 0, hitch: 0 },
  barley: { cx: 190, cy: 150, z: 1.15, step: 0 },
};
export const BEATS = chain(START, [
  ['伯利恒，名字的意思', 'home', 6, { z: 1, cx: 150, cy: 158 }],
  ['可是那几年，伯利恒没有粮食', 'home', 5, { cx: 118, cy: 200, z: 2.3 }],
  ['有一个人关上家门', 'home', 7, { go: 1, cx: 232, cy: 158, z: 1.35 }],
  ['他们下山，过河', 'valley', 8, { z: 0.86 }],
  ['拿俄米立了一块石头', 'stones', 6, { cx: 196, cy: 176, z: 1.75 }],
  ['两个儿子都娶了摩押姑娘', 'room', 6, { z: 1.08, cy: 160 }],
  ['路得就这样成了拿俄米的儿媳', 'room', 6, { cx: 236, cy: 186, z: 1.9 }],
  ['然后，两个儿子也死了', 'room', 6, { cx: 120, cy: 180, z: 1.6, men: 0, dim: 0.6 }],
  ['石头变成了三块', 'stones', 6, { n: 3, cx: 210, cy: 190, z: 2.1 }],
  ['屋里只剩下三个女人', 'roomEmpty', 6, { cx: 200, cy: 152, z: 0.9, men: 0, dim: 0.75 }],
  ['天黑了，拿俄米还坐在石头旁边', 'stonesNight', 7, { n: 3, night: 1, cx: 232, cy: 160, z: 1.15 }],
  ['一个赶骆驼的人路过', 'news', 6, { z: 0.98, cx: 205, cy: 146 }],
  ['饥荒过去了', 'news', 6, { up: 1, cx: 262, cy: 156, z: 1.8 }],
  ['一条毯子，一个水罐', 'pack', 6, { cx: 204, cy: 204, z: 2.6, tie: 1 }],
  ['没有人问她们去不去', 'pack', 5, { cx: 200, cy: 166, z: 1.15 }],
  ['三个人在石头前面站了一会儿', 'stonesDawn', 6, { n: 3, dawn: 1, three: 1, cx: 226, cy: 158, z: 1.2 }],
  ['她们走上了回犹大的路', 'road', 6, { z: 0.85, cy: 142 }],
  ['路得走在最后', 'road', 6, { cx: 292, cy: 150, z: 2, look: 1 }],
  ['走到一个岔路口', 'fork', 6, { z: 0.74, cx: 225, cy: 134 }],
  ['各人回自己母亲的家', 'fork', 6, { cx: 200, cy: 158, z: 1.5, point: 1 }],
  ['路得以为自己听错了', 'fork', 4, { cx: 222, cy: 146, z: 2.5 }],
  ['拿俄米盼着她们再嫁', 'fork', 6, { cx: 172, cy: 150, z: 2.2, point: 0, open: 1 }],
  ['说完，她亲了她们', 'fork', 6, { hug: 1, open: 0, sob: 0.6, cx: 188, cy: 160, z: 1.8 }],
  ['我们要和你一起回到你的本族', 'fork', 5, { hug: 0, sob: 0, cx: 222, cy: 156, z: 1.6 }],
  ['拿俄米把话说得很白', 'fork', 6, { belly: 1, cx: 158, cy: 168, z: 2.5 }],
  ['就算她今夜就嫁人', 'wait', 9, { u: 1, cx: 232, z: 0.92, cy: 146 }],
  ['她的声音哑了', 'fork', 6, { belly: 0, dim: 0.8, sob: 0.4, cx: 160, cy: 150, z: 2.1 }],
  ['路得低下头，看见婆婆的手', 'fork', 6, { cx: 184, cy: 192, z: 3, dim: 0.8, open: 0.35 }],
  ['三个人又哭了一场', 'fork', 5, { hug: 1, sob: 1, open: 0, dim: 0.5, cx: 194, cy: 150, z: 1.3 }],
  ['俄珥巴先擦干了脸', 'fork', 6, { gone: 0.18, hug: 0, sob: 0.2, dim: 0.3, cx: 214, cy: 154, z: 1.65 }],
  ['她越走越小', 'fork', 8, { gone: 1, cx: 330, cy: 150, z: 1.45 }],
  ['你的妯娌已经回她的本族', 'fork', 6, { point: 1, cx: 186, cy: 156, z: 1.7 }],
  ['路得看着那两条路', 'fork', 7, { point: 0, away: 1, cx: 290, cy: 146, z: 0.98, dim: 0 }],
  ['她伸出手，紧紧拉住了婆婆', 'fork', 5, { away: 0, grip: 1, cx: 183, cy: 190, z: 3 }],
  ['不要劝我离开你', 'fork', 5, { cx: 190, cy: 150, z: 2 }],
  ['你到哪里去，我也到哪里去', 'promise', 9, { z: 0.95 }],
  ['你的族人就是我的族人', 'forkLate', 6, { grip: 1, glow: 1, cx: 200, cy: 142, z: 2.4 }],
  ['风从山口吹过来', 'forkLate', 6, { glow: 0, wind: 1, cx: 186, cy: 146, z: 1.05 }],
  ['你死在哪里，我也死在哪里', 'forkLate', 6, { wind: 0.4, cx: 192, cy: 170, z: 1.9, vow: 1 }],
  ['路得见过那三块石头', 'stonesNight', 5, { cx: 212, cy: 196, z: 2.6 }],
  ['她对着耶和华发了誓', 'forkLate', 6, { grip: 1, vow: 1, glow: 0.8, cx: 190, cy: 176, z: 2.7 }],
  ['拿俄米看着她。这个年轻人', 'forkLate', 6, { glow: 0, vow: 0, cx: 172, cy: 144, z: 2.2 }],
  ['她转过身，往西走', 'forkLate', 8, { grip: 0, turn: 1, go: 1, cx: 128, cy: 148, z: 1.15 }],
  ['路很长。下山，过河', 'valleyBack', 8, { back: 1, z: 1, cy: 146 }],
  ['她们睡在同一堆火旁边', 'camp', 7, { z: 1.7, cy: 192 }],
  ['山坡上出现了一片石头房子', 'hill', 7, { z: 0.85, cx: 190, cy: 138 }],
  ['两个女人走进城，满身是土', 'town', 6, { z: 0.92, cy: 142 }],
  ['妇女们放下水罐围过来', 'town', 6, { near: 1, cx: 138, cy: 154, z: 1.55 }],
  ['她离开的那一年，身边有丈夫', 'home', 6, { go: 1, cx: 244, cy: 172, z: 2.1 }],
  ['要叫我玛拉', 'town', 6, { near: 1, cx: 232, cy: 142, z: 2.2 }],
  ['街上一下子安静了', 'town', 5, { hush: 1, cx: 196, cy: 146, z: 0.95 }],
  ['我出去的时候是满满的', 'town', 6, { palm: 1, cx: 222, cy: 186, z: 2.9 }],
  ['空着手。路得就站在她旁边', 'town', 6, { cx: 272, cy: 152, z: 2.1 }],
  ['拿俄米没有提起她', 'town', 5, { palm: 0, hitch: 1, cx: 262, cy: 146, z: 1.35 }],
  ['傍晚，风从城外吹进来', 'barley', 7, { cx: 230, cy: 140, z: 0.78 }],
  ['路得走到城边', 'barley', 6, { step: 1, cx: 170, cy: 156, z: 1.5 }],
  ['田里没有一个人认识她', 'barley', 7, { cx: 150, cy: 148, z: 2.3 }],
]);

const F = FOLK, MORE = {
  elimelech: { ...F.man, cloth: '#8a6f9a', top: '#8a6f9a', shade: '#6c547c', sash: '#e0c07a', wrap: '#dccfb4', band: '#6c547c' },
  mahlon: { ...F.brother2, cloth: '#5f86a0', top: '#5f86a0', shade: '#476a82', sash: '#e6d3a0' }, chilion: { ...F.brother2, cloth: '#a89a5a', top: '#a89a5a', shade: '#857840', sash: '#6a3f2f', hair: '#3a2a22', beard: '#3a2a22' },
  boy1: { ...F.child, cloth: '#5f86a0', top: '#5f86a0', shade: '#476a82' }, boy2: { ...F.child, cloth: '#a89a5a', top: '#a89a5a', shade: '#857840' },
  woman3: { ...F.woman, cloth: '#b98a4a', top: '#b98a4a', shade: '#957038', sash: '#5a3f2f', wrap: '#ecd9b0', band: '#957038' },
  ruthgrey: { ...F.ruth, hair: '#cfc6ba' }, orpahgrey: { ...F.orpah, hair: '#cfc6ba' },
};

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, house, bush, rock, jar, donkey, camel, well, blaze, oil, tent, wheat, dust, ridge, stars, palm } = S;
  /** 背上的布包：跟着人走，(x, y) 是那个人的脚底 */
  const bundle = (x, y, k, face, up = 0) => { limb([[x + face * 4 * k, y - 80 * k], [x - face * 16 * k, y - (70 + up) * k]], '#8a6a44', 3 * k); oval(x - face * 19 * k, y - (62 + up) * k, 13 * k, 16 * k, '#d9c08c', face * 0.2); limb([[x - face * 27 * k, y - (70 + up) * k], [x - face * 12 * k, y - (57 + up) * k]], '#b8985f', 2 * k); };
  /** 立着的一块石头 */
  const stone = (x, y, k, c = '#a8947c', d = '#8a7863') => put(x, y, k, () => { oval(0, 1, 21, 4, 'rgba(40,26,34,.22)'); poly([[-15, 0], [-17, -22], [-10, -39], [3, -44], [13, -34], [16, -12], [15, 0]], c); poly([[4, 0], [6, -28], [3, -44], [13, -34], [16, -12], [15, 0]], d); limb([[-10, -14], [-4, -18]], d, 1.6); });
  const loaf = (x, y, k = 1) => { oval(x, y, 11 * k, 4.6 * k, '#c98f4a'); oval(x, y - 1.4 * k, 9 * k, 3.2 * k, '#e2b06a'); };
  const crowdStep = (now, on) => (on ? now * 6 : null);

  return {
    /** 闹饥荒的伯利恒：裂开的地、枯掉的庄稼；一家四口往东走 */
    home({ now, p, s, B }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [120, 40, 20], hills: ['#c9ab86', '#b8946c'] });
      lens(v, 0.8, () => { for (const [x, y, k] of [[-150, 214, 0.9], [-72, 208, 0.8], [22, 206, 0.85], [98, 210, 0.75], [390, 212, 0.7], [470, 214, 0.8]]) house(x, y, k); });
      lens(v, 1, () => {
        flat(220, '#cfa86f'); for (let n = 0; n < 46; n++) { const x = -260 + RN[n] * 980, y = 230 + RN[n + 60] * 96; limb([[x, y], [x + 11, y + 4], [x + 19, y - 1]], '#a67c4a', 1.8); limb([[x + 11, y + 4], [x + 13, y + 11]], '#a67c4a', 1.6); }
        for (let n = 0; n < 34; n++) { const x = -210 + n * 26, y = 232 + RN[n + 9] * 9; if (x > 150 && x < 215) continue; limb([[x, y], [x + 2, y - 13], [x + 9 + Math.sin(now + n), y - 19]], '#a5814e', 2); }
        put(112, 236, 1, () => jar(0, 0, 0.95), 1.35); oval(150, 237, 7, 1.6, '#e0c07a'); for (let n = 0; n < 5; n++) oval(154 + n * 5, 238 + (n % 2) * 2, 1.3, 0.9, '#f0d68c');
        house(188, 232, 1.45);
        const u = p.go, x = lerp(210, 256, u), st = crowdStep(now, u > 0.02);
        fade(ramp(u, 0, 0.12), () => { donkey(x + 82, 240, 0.95, now, { load: 1, go: 1 }); limb([[x + 54, 192], [x + 80, 212], [x + 116, 194]], '#8a6a44', 1.6); person('elimelech', x + 26, 238, { step: st, h1: [30, -46], lean: 0.05 }); person('naomi', x - 14, 238, { step: st === null ? null : st + 1, k: 0.95 }); person('boy1', x - 44, 240, { step: st === null ? null : st + 2, k: 0.74, h1: [20, -62] }); person('boy2', x - 68, 240, { step: st === null ? null : st + 3, k: 0.64 }); });
        if (u > 0.1) dust(246, now, 0.2 * u, '240,214,166');
      });
    },
    /** 盐海和两边的山：一家人往右去，很多年后两个女人往左回 */
    valley({ s, now, p }) {
      const v = cam(p, now), k = p.back; sky(k > 0.5 ? 'dusk' : 'day', v, now, { sun: k > 0.5 ? [90, 120, 17] : [300, 30, 16], hills: k > 0.5 ? ['#7f5a80', '#6b4a70'] : ['#a9a0b4', '#9a8a94'], y: 184 });
      lens(v, 0.75, () => { box(-1600, 182, 3600, 70, k > 0.5 ? '#c98a78' : '#6fa9bd'); for (let n = 0; n < 26; n++) { const x = -180 + RN[n] * 820, y = 187 + RN[n + 20] * 24; limb([[x, y], [x + 16 + Math.sin(now + n) * 4, y]], k > 0.5 ? '#f0bb90' : '#a6d0d8', 1.6); } for (let n = 0; n < 16; n++) oval(-160 + n * 52, 219, 22, 3.4, '#f1e9da'); });
      lens(v, 1, () => {
        const a = k > 0.5 ? '#8a5f56' : '#c29a68', b = k > 0.5 ? '#74493f' : '#a98250';
        poly([[-1500, 900], [-1500, 120], [-160, 130], [-40, 168], [40, 206], [130, 232], [270, 232], [360, 206], [440, 168], [560, 130], [1900, 120], [1900, 900]], a); poly([[-1500, 900], [-1500, 210], [-90, 214], [60, 252], [200, 262], [340, 252], [490, 214], [1900, 210], [1900, 900]], b);
        // 河从中间流过去
        poly([[176, 230], [214, 230], [236, 262], [262, 400], [130, 400], [160, 262]], k > 0.5 ? '#a4707a' : '#5f9db4');
        const Y = (x) => { const P = [[-40, 168], [40, 206], [130, 232], [270, 232], [360, 206], [440, 168]]; for (let i = 0; i < 5; i++) if (x <= P[i + 1][0]) return lerp(P[i][1], P[i + 1][1], cl((x - P[i][0]) / (P[i + 1][0] - P[i][0]))); return 168; };
        const u = cl(s / 7.6), go = (who, x, kk, o) => person(who, x, Y(x) + 5, { k: kk, step: now * 6 + o, face: k > 0.5 ? -1 : 1, h1: [20, -44] });
        if (k > 0.5) { const x = lerp(330, 84, u); go('ruth', x + 34, 0.62, 1); bundle(x + 34, Y(x + 34) + 5, 0.62, -1); go('naomi', x, 0.6, 0); limb([[x - 14, Y(x) - 24], [x - 14, Y(x) + 6]], '#7a4f34', 2.4); } else { const x = lerp(20, 262, u); donkey(x + 62, Y(x + 62) + 5, 0.62, now, { load: 1, go: 1 }); go('elimelech', x + 28, 0.62, 0); go('naomi', x, 0.6, 1); go('boy1', x - 22, 0.47, 2); go('boy2', x - 40, 0.42, 3); }
      });
    },
    /** 路边的石头：一块，三块。白天、夜里、清晨 */
    stones({ now, p }) {
      const v = cam(p, now), n3 = ramp(p.n, 1.2, 2.8), day = p.dawn > 0.5 ? 'dawn' : 'dusk';
      sky(p.night > 0.4 ? 'night' : day, v, now, { sun: p.night > 0.4 ? [330, 50, 13] : p.dawn > 0.5 ? [300, 150, 16] : [70, 140, 18], hills: p.night > 0.4 ? ['#2c3160', '#232650'] : ['#8a6480', '#6d4d6c'] });
      const gr = p.night > 0.4 ? '#383a5c' : p.dawn > 0.5 ? '#b08a6a' : '#9a6d58';
      lens(v, 0.8, () => house(430, 216, 0.95, p.night)); lens(v, 1, () => {
        flat(220, gr); for (let n = 0; n < 22; n++) oval(-240 + RN[n] * 960, 236 + RN[n + 40] * 80, 9, 2.4, 'rgba(30,20,40,.16)'); bush(20, 232, 0.8, p.night > 0.4 ? '#3a4a5a' : '#7d8a5a');
        const c = p.night > 0.4 ? ['#7a7c9a', '#5c5e80'] : ['#b8a48a', '#94816a']; stone(196, 236, 1, ...c);
        fade(n3, () => { stone(234, 236 + (1 - n3) * 20, 0.88, ...c); stone(270, 236 + (1 - n3) * 20, 0.84, ...c); });
        if (p.three > 0.5) { person('naomi', 158, 238, { nod: 0.45, h1: [14, -40] }); person('orpah', 122, 240, { nod: 0.35 }); person('ruth', 88, 241, { nod: 0.3 }); bundle(88, 241, 1, 1); } else if (p.night > 0.4) { glow(330, 60, 120, 0.25, '200,215,255'); person('naomi', 150, 238, { sit: 1, seat: 11, legs: 'cross', lean: 0.24, nod: 0.45 }); person('ruth', 332, 242, { face: -1, nod: 0.18 }); } else { person('naomi', 156, 238, { lean: 0.3, nod: 0.3, h1: [30, -50] }); if (n3 < 0.1) { person('mahlon', 100, 240, { nod: 0.3 }); person('chilion', 72, 240, { nod: 0.35, k: 0.96 }); } }
      });
    },
    /** 摩押的家：一张席子，五个人；后来空了两个位置 */
    room({ now, p }) {
      const v = cam(p, now), d = p.dim, mix = (a, b) => `rgb(${a.map((q, i) => Math.round(lerp(q, b[i], d))).join(',')})`;
      S.wash([mix([150, 104, 74], [52, 38, 56]), mix([186, 134, 92], [70, 50, 66])]);
      lens(v, 0.8, () => { box(250, 60, 54, 58, mix([246, 214, 150], [40, 48, 92]), 4); limb([[250, 118], [304, 118]], mix([112, 74, 50], [50, 34, 44]), 5); limb([[277, 60], [277, 118]], mix([112, 74, 50], [50, 34, 44]), 3); if (d > 0.4) { oval(290, 78, 6, 6, '#f1ecd8'); } else glow(277, 90, 110, 0.5); for (const x of [40, 74, 106]) { limb([[x - 14, 96], [x + 14, 96]], mix([112, 74, 50], [50, 34, 44]), 3); jar(x, 95, 0.62); } for (let n = 0; n < 24; n++) box(-300 + RN[n] * 1000, 20 + RN[n + 30] * 170, 26, 3, 'rgba(60,34,30,.12)', 1); });
      lens(v, 1, () => {
        flat(216, mix([140, 96, 66], [56, 40, 52])); poly([[-6, 226], [406, 226], [452, 268], [-52, 268]], mix([196, 90, 70], [96, 52, 66])); for (let n = 0; n < 11; n++) limb([[4 + n * 40, 228], [-40 + n * 49, 266]], mix([232, 186, 116], [130, 92, 86]), 2);
        glow(206, 214, 170, 0.35 + 0.25 * d); oil(206, 224, 1.2, now); const N = (i) => Math.sin(now * 1.3 + i) * 0.05;
        const sitter = (w, x, f, o = {}) => person(w, x, 238, { sit: 1, seat: 11, legs: 'cross', face: f, nod: N(x) + d * 0.35, ...o });
        fade(p.men, () => { sitter('chilion', 40, 1, { h1: [26, -36 + Math.sin(now * 2) * 5] }); sitter('mahlon', 92, 1, { h1: [28, -30] }); }); sitter('naomi', 146, 1, { h1: [lerp(28, 17, d), lerp(-34, -20, d)] });
        sitter('orpah', 330, -1); const r = Math.sin(now * 1.1) * 3; sitter('ruth', 274, -1, d < 0.3 ? { h1: [36, -34 + r], lean: 0.16 } : {}); if (d < 0.3) loaf(238, 203 + r, 0.9);
        for (const x of [58, 110, 166, 240, 300]) { poly([[x - 11, 246], [x + 11, 246], [x + 6, 254], [x - 6, 254]], '#b06a40'); limb([[x - 11, 246], [x + 11, 246]], '#e2b478', 2); } fade(1 - d * 0.7, () => { loaf(192, 247); loaf(212, 249); loaf(202, 242); });
      });
    },
    /** 井边：赶骆驼的人往左边指，拿俄米听见了 */
    news({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [330, 36, 17], hills: ['#a99a8a', '#94836f'] });
      lens(v, 0.8, () => { house(400, 214, 0.9); house(470, 216, 0.75); }); lens(v, 1, () => {
        flat(218, '#c79f6a'); dust(238, now, 0.12); palm(20, 226, 1.15, now); camel(74, 238, 1.05, now, { face: 1, load: 1 });
        person('man2', 168, 240, { face: 1, h1: p.up > 0.5 ? [12, -48] : [-24, -86], lean: -0.05 }); limb([[146, 192], [124, 172]], '#8a6a44', 1.6);
        well(226, 242, 1.1); jar(252, 246, 0.8); person('naomi', 288, 241, { face: -1, lean: lerp(0.28, 0, p.up), nod: lerp(0.32, -0.08, p.up), h1: p.up > 0.5 ? [10, -64] : [26, -42] }); person('ruth', 338, 243, { face: -1, nod: 0.08 }); jar(362, 247, 0.85);
      });
    },
    /** 一小包行李 */
    pack({ now, p }) {
      const v = cam(p, now); S.wash(['#8a6048', '#b88a62']); lens(v, 0.8, () => { box(96, 50, 74, 130, '#f3d49a', 3); glow(133, 120, 150, 0.4); for (const x of [260, 300, 340]) limb([[x - 16, 96], [x + 16, 96]], '#6f4a34', 3.4); for (let n = 0; n < 20; n++) box(-300 + RN[n] * 1000, 20 + RN[n + 30] * 160, 26, 3, 'rgba(60,34,30,.12)', 1); });
      lens(v, 1, () => {
        flat(212, '#8e6448'); const t = ramp(p.tie, 0.1, 1);
        person('orpah', 328, 236, { face: -1, lean: 0.3, nod: 0.2, h1: [28, -44] }); poly([[288, 202], [308, 198], [306, 214], [286, 216]], '#c5d6ae'); limb([[288, 202], [308, 198]], '#7f9f6a', 2);
        person('naomi', 146, 244, { sit: 1, seat: 12, lean: 0.36, nod: 0.24, h1: [42, -30 + Math.sin(now * 1.6) * 2], h2: [38, -26] }); person('ruth', 268, 244, { face: -1, sit: 1, seat: 12, lean: 0.32, nod: 0.2, h1: [38, -26] });
        poly([[166, 250], [206, 232], [246, 250], [206, 262]], '#d9c08c'); limb([[166, 250], [206, 262], [246, 250]], '#b8985f', 2); for (let n = 0; n < 3; n++) box(188, 238 - n * 5, 32, 5, ['#4f5472', '#a9adc4', '#c9704a'][n], 2); jar(224, 249, 0.5); loaf(190, 249, 0.75); loaf(202, 252, 0.75);
        if (t > 0) limb([[166, 250], [lerp(166, 187, t), lerp(250, 217, t)]], '#d9c08c', 7 * t); if (t > 0) limb([[246, 250], [lerp(246, 230, t), lerp(250, 219, t)]], '#d9c08c', 7 * t);
      });
    },
    /** 三个女人往左走，地上的东西往右退 */
    road({ now, p }) {
      const v = cam(p, now), W = 980, X = (x, d) => ((((x + now * 26 * d) % W) + W) % W) - 330; sky('dawn', v, now, { sun: [318, 118, 18], hills: ['#a07890', '#8a6078'] });
      lens(v, 0.7, () => { for (const [x, k] of [[60, 0.7], [420, 0.9], [760, 0.6]]) bush(X(x, 0.4), 216, k, '#8a7f5a'); });
      lens(v, 1, () => { flat(218, '#b98d63'); poly([[-1600, 236], [2000, 236], [2000, 262], [-1600, 262]], '#d8b283'); for (let n = 0; n < 14; n++) { const x = X(n * 70, 1); if (n % 3) oval(x, 268 + (n % 4) * 9, 12, 3, '#a1784f'); else rock(x, 232, 0.55); }
        person('naomi', 142, 246, { face: -1, step: now * 5.4, lean: 0.1, h1: [22, -52] }); limb([[120, 194], [120, 248]], '#7a4f34', 3); person('orpah', 214, 247, { face: -1, step: now * 5.4 + 1.4 }); bundle(214, 247, 0.8, -1); const b = p.look > 0.5; person('ruth', 288, 248, { face: b ? 1 : -1, step: b ? null : now * 5.4 + 2.6, nod: -0.04, h1: b ? [10, -50] : undefined }); dust(254, now, 0.18, '248,220,176'); });
    },
    /** 岔路口：左边的路去犹大，右边的路回娘家。这一章的戏都在这里 */
    fork({ now, p }) {
      const v = cam(p, now), gone = p.gone, wd = p.wind; const L8 = p.late > 0.5, path = L8 ? '#dca57c' : '#e6c898'; sky(L8 ? 'dusk' : 'noon', v, now, { sun: L8 ? [70, 138, 20] : [92, 58, 18], hills: L8 ? ['#8a5f80', '#75506f'] : ['#a795a4', '#98808a'] });
      lens(v, 0.6, () => ridge(196, 44, L8 ? '#6a4866' : '#8f7c8c', 0.009, 2));
      lens(v, 1, () => {
        poly([[-1500, 900], [-1500, 208], [-100, 206], [120, 212], [320, 206], [560, 200], [1900, 204], [1900, 900]], L8 ? '#a87456' : '#c9a26c');
        // 右边远处的村子
        for (const [x, y, k] of [[452, 203, 0.42], [474, 202, 0.5], [500, 203, 0.4], [430, 204, 0.32]]) house(x, y, k); palm(520, 204, 0.42, now); palm(418, 205, 0.36, now); for (const [x, y] of [[330, 222], [16, 224], [-90, 236]]) bush(x, y, 0.6, '#8b9058');
        // 两条路
        poly([[150, 262], [260, 262], [330, 236], [440, 214], [462, 206], [452, 205], [400, 212], [290, 226]], path); poly([[150, 262], [250, 262], [110, 234], [0, 216], [-90, 208], [-70, 208], [10, 212], [130, 226], [210, 238]], path); poly([[130, 400], [330, 400], [262, 256], [226, 240], [178, 240], [146, 256]], path); rock(292, 256, 0.6); rock(64, 262, 0.7);
        const sob = Math.sin(now * 7) * 0.035 * p.sob, sh = Math.sin(now * 19) * 1.1, go = p.go, gx = -96 * go, st = go > 0.03 ? now * 6 : null;
        const nx = 156 + gx + 6 * p.hug, rx = lerp(214, 196, Math.max(p.hug, p.grip)) + gx * 0.92;
        // 俄珥巴：抱过、转身、沿着右边的路越走越小
        const back = gone > 0.1, og = ramp(gone, 0.1, 1), ox = back ? lerp(250, 440, og) : lerp(254, 226, p.hug), oy = back ? lerp(246, 211, og) : 246, ok = back ? lerp(0.98, 0.26, og) : 0.98;
        if (p.glow > 0.02) S.above(rx, 210, p.glow * 0.9, now);
        const orpah = () => person('orpah', ox, oy, { k: ok, face: back ? 1 : -1, step: back ? now * 6 : null, lean: 0.14 * p.hug + sob, nod: 0.3 * p.hug + 0.1 + sob, h1: p.hug > 0.3 ? [32, -66] : back ? undefined : [12, -46] });
        orpah();
        const nf = p.turn > 0.4 ? -1 : 1, trem = p.dim > 0.6 || p.open > 0.2 ? sh * 0.7 : 0;
        const nh = p.point > 0.3 ? [lerp(8, 34, p.point), lerp(-42, -76, p.point)] : p.hug > 0.3 ? [34, -66] : p.belly > 0.3 ? [11, -50] : p.open > 0.1 ? [26, lerp(-42, -58, p.open) + trem] : p.grip > 0.3 ? [21, -52] : undefined, nh2 = p.hug > 0.3 ? [30, -58] : p.belly > 0.3 ? [8, -46] : p.open > 0.1 ? [20, lerp(-40, -50, p.open) - trem] : undefined;
        person('naomi', nx, 246, { face: nf, step: st, nod: 0.1 + 0.28 * p.hug + 0.3 * cl(p.dim - 0.4) + 0.24 * p.vow + sob, lean: 0.12 * p.hug + 0.06 * p.grip + sob, h1: nh, h2: nh2 });
        const kn = p.vow, rface = p.away > 0.5 ? 1 : -1;
        const rh = p.grip > 0.3 ? [lerp(22, 27, kn), lerp(-52, -53, kn)] : p.hug > 0.3 ? [32, -62] : undefined;
        if (go > 0.05) bundle(rx + 6, 247, 0.95, -1); person('ruth', rx + (kn > 0 ? 6 * kn : 0), 247, { face: rface, step: go > 0.05 ? now * 6 + 1.5 : null, sit: kn, seat: 17, lean: 0.14 * p.hug + 0.1 * kn + sob, nod: lerp(0.06, -0.24, kn) + 0.26 * p.hug + 0.26 * cl(p.dim - 0.6) + sob, h1: rh, h2: p.grip > 0.3 ? [lerp(24, 28, kn), lerp(-48, -48, kn)] : undefined });
        if (go < 0.05) { put(250, 262, 0.95, () => { oval(0, -10, 17, 12, '#d9c08c'); poly([[-5, -20], [5, -20], [9, -27], [-9, -27]], '#c9ad74'); limb([[-6, -20], [6, -20]], '#8a6a44', 2.4); }); }
        for (let n = 0; n < 12; n++) { const u = (((RN[n] + now * (0.16 + 0.3 * wd)) % 1) + 1) % 1, x = -140 + u * 700, y = 90 + RN[n + 9] * 150 + Math.sin(now * 2 + n) * 5; limb([[x, y], [x + 34 * wd, y - 3]], `rgba(255,244,214,${0.55 * wd * Math.sin(Math.PI * u)})`, 1.8); } dust(258, now * (1 + wd), 0.14 + 0.16 * wd, '250,226,180');
      });
      if (p.dim > 0.01) { g.fillStyle = `rgba(38,26,62,${0.42 * p.dim})`; g.fillRect(-900, -700, 2400, 1700); }
    },
    get forkLate() { return this.fork; }, get stonesNight() { return this.stones; }, get stonesDawn() { return this.stones; }, get valleyBack() { return this.valley; }, get roomEmpty() { return this.room; },
    /** 要等多久：摇篮里的孩子长成大人，等的人头发白了 */
    wait({ s, now }) {
      const u = ramp(s, 0.4, 7.6), v = { cx: lerp(110, 210, u), cy: 156, z: lerp(1.45, 0.98, u) }; S.wash(['#3b3566', '#8a6a92', '#e9b88c']); lens(v, 0.2, () => stars(0.4, now)); lens(v, 0.4, () => ridge(206, 22, '#6d5480', 0.012, 3));
      lens(v, 1, () => {
        flat(228, '#5b4668'); for (let n = -10; n < 30; n++) oval(n * 44, 250, 12, 2.6, 'rgba(255,230,190,.16)');
        const w = ramp(u, 0.5, 0.9); person('orpah', 28, 242, { a: 1 - w, nod: 0.05 + u * 0.2 }); person('orpahgrey', 28, 242, { a: w, nod: 0.25, lean: 0.08 }); person('ruth', 70, 243, { a: 1 - w, nod: 0.05 + u * 0.2 }); person('ruthgrey', 70, 243, { a: w, nod: 0.25, lean: 0.08 });
        const r = Math.sin(now * 1.6) * 0.1; put(146, 242, 1, () => { g.beginPath(); g.moveTo(-26, -18); g.quadraticCurveTo(0, 14, 26, -18); g.closePath(); g.fillStyle = '#8a5a3a'; g.fill(); limb([[-26, -18], [26, -18]], '#d8a86a', 3); oval(-2, -20, 15, 6, '#f0e4c8'); oval(12, -22, 6, 6, '#b57c55'); }, r);
        for (const [who, x, k, a] of [['child', 214, 0.5, 0.22], ['child', 268, 0.7, 0.42], ['boy1', 326, 0.86, 0.6], ['mahlon', 392, 1.02, 0.8]]) person(who, x, 242, { k, a: ramp(u, a, a + 0.15), face: -1 });
      });
    },
    /** 你到哪里去，我也到哪里去：两个人一直走，天亮、天黑 */
    promise({ s, now }) {
      const u = cl(s / 8.6), night = ramp(u, 0.45, 0.7), v = { cx: 200, cy: 146, z: lerp(1.35, 1.15, ramp(u, 0, 1)) }; S.wash(['#e08a5a', '#f2b878', '#f9dca0']); fade(night, () => S.wash(['#0b0f2c', '#1a2350', '#3a3f70'])); fade(night, () => lens(v, 0.12, () => stars(1, now)));
      lens(v, 0.12, () => { const a = lerp(-0.35, 1.05, cl(u / 0.6)); const sx = 330 - a * 260, sy = 60 + Math.pow(a - 0.35, 2) * 210; glow(sx, sy, 90, 0.6 * (1 - night), '255,236,190'); fade(1 - night, () => oval(sx, sy, 17, 17, '#fff0c4')); const b = ramp(u, 0.55, 1); fade(night, () => { glow(300 - b * 40, 110 - b * 60, 90, 0.5, '200,215,255'); oval(300 - b * 40, 110 - b * 60, 13, 13, '#f1ecd8'); }); });
      lens(v, 0.4, () => { ridge(208, 34, night > 0.5 ? '#2b2f5c' : '#c07a62', 0.012, 1 + now * 0.05); });
      const c = [lerp(120, 26, night), lerp(74, 26, night), lerp(74, 56, night)].map(Math.round).join(',');
      lens(v, 1, () => { const Y = (x) => 232 + Math.sin(x * 0.014 - now * 0.36) * 9, q = [[-1500, 900]]; for (let x = -1500; x <= 1900; x += 20) q.push([x, Y(x)]); q.push([1900, 900]); poly(q, `rgb(${c})`); person('naomi', 168, Y(168) + 2, { face: -1, step: now * 5.4, lean: 0.12, h1: [22, -52] }); limb([[146, Y(168) - 50], [146, Y(146) + 2]], '#d8b283', 2.8); bundle(222, Y(222) + 2, 1, -1); person('ruth', 222, Y(222) + 2, { face: -1, step: now * 5.4 + 1.6, h1: [24, -50] }); });
    },
    /** 夜里同一堆火 */
    camp({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [310, 44, 14], hills: ['#2c3160', '#222650'] });
      lens(v, 1, () => { flat(218, '#2b2944'); rock(330, 232, 1.4, '#4c4a68', '#3c3a56'); rock(40, 230, 1.1, '#4c4a68', '#3c3a56'); glow(196, 236, 190, 0.5, '255,170,90');
        // 拿俄米躺着，路得坐在旁边给她盖上毯子
        const br = Math.sin(now * 1.2) * 1.2; oval(98, 240, 12, 10, '#a9adc4'); oval(101, 241, 7.4, 8, '#a8714a'); g.beginPath(); g.moveTo(106, 250); g.quadraticCurveTo(112, 226 - br, 134, 229 - br); g.quadraticCurveTo(162, 232, 176, 250); g.closePath(); g.fillStyle = '#4f5472'; g.fill(); limb([[112, 240], [134, 232 - br], [166, 243]], '#7a80a4', 2.4); limb([[86, 251], [180, 251]], '#c9a878', 3);
        blaze(206, 250, 30, 34, now); limb([[188, 252], [224, 248]], '#6b4530', 5); limb([[190, 247], [222, 253]], '#7d5238', 5);
        person('ruth', 262, 250, { face: -1, sit: 1, seat: 11, lean: 0.2, nod: 0.12, h1: [30, -32], h2: [26, -28] }); oval(286, 244, 14, 12, '#d9c08c'); limb([[278, 235], [292, 236]], '#8a6a44', 2.4); });
    },
    /** 山坡上的伯利恒，下面是梯田 */
    hill({ s, now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [330, 40, 18], hills: ['#a5a48c', '#98936f'] });
      lens(v, 1, () => {
        poly([[-1500, 900], [-1500, 150], [-160, 140], [40, 132], [130, 138], [230, 176], [350, 214], [520, 232], [1900, 238], [1900, 900]], '#c4a86c');
        for (let r = 0; r < 4; r++) { limb([[-420, 172 + r * 22], [60 + r * 30, 166 + r * 22], [190 + r * 36, 190 + r * 18]], '#a98b52', 3); for (let n = 0; n < 24; n++) { const x = -260 + n * 18 + r * 7; if (x < 150 + r * 34) limb([[x, 171 + r * 22], [x + Math.sin(now * 1.4 + n) * 2, 160 + r * 22]], '#e6bd58', 2.6); } }
        for (const [x, y, k] of [[-150, 146, 0.72], [-100, 140, 0.8], [-52, 142, 0.7], [-10, 132, 0.86], [36, 138, 0.74], [78, 134, 0.82], [118, 146, 0.66], [-128, 158, 0.6], [6, 150, 0.68], [58, 154, 0.7], [-60, 158, 0.66]]) house(x, y, k); palm(148, 152, 0.7, now);
        poly([[120, 150], [140, 150], [236, 186], [350, 222], [520, 244], [520, 262], [330, 238], [214, 200]], '#ecd3a0');
        const x = lerp(352, 268, cl(s / 6.4)), Y = (q) => 228 - (350 - q) * 0.33; bundle(x + 32, Y(x + 32) + 6, 0.7, -1); person('ruth', x + 32, Y(x + 32) + 6, { k: 0.7, face: -1, step: now * 5.4 + 1.5 }); person('naomi', x, Y(x) + 6, { k: 0.68, face: -1, step: now * 5.4, lean: 0.14, h1: [22, -52] }); limb([[x - 15, Y(x) - 30], [x - 15, Y(x) + 5]], '#7a4f34', 2.6);
      });
    },
    /** 伯利恒的街上：左边是围过来的妇女，右边是她们两个 */
    town({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: null, hills: null }); lens(v, 0.8, () => { for (const [x, y, k] of [[-190, 224, 1.6], [-70, 222, 1.8], [46, 220, 1.6], [150, 222, 1.9], [420, 224, 1.8], [530, 224, 1.6]]) house(x, y, k); box(252, 70, 26, 160, '#c4a67a'); box(332, 70, 26, 160, '#b8996c'); box(244, 60, 122, 24, '#d3b68a', 2); box(276, 84, 58, 140, '#f6e2b4'); });
      lens(v, 1, () => {
        flat(222, '#d8b581'); for (let n = 0; n < 30; n++) oval(-260 + RN[n] * 980, 236 + RN[n + 40] * 70, 10, 2.6, '#c39e6a');
        const c = p.near * 16, h = p.hush, t = Math.sin(now * 3) * 4 * (1 - h);
        person('elder', -34 + c, 238, { h1: [18, -58 + t] }); person('woman2', 20 + c, 239, { h1: h > 0.5 ? [8, -42] : [16, -66 - t], nod: 0.05 }); person('child', 50 + c, 246, { k: 0.62 }); person('woman', 84 + c, 243, { h1: h > 0.5 ? [9, -62] : [26, -60 + t], lean: 0.08 - h * 0.12 }); person('woman3', 128 + c, 246, { h1: h > 0.5 ? [10, -46] : [28, -52 - t], lean: 0.12 - h * 0.16, nod: 0.08 });
        jar(62 + c, 254, 0.8); jar(108 + c, 258, 0.9, '#a8623a');
        person('naomi', 236, 246, { face: -1, nod: 0.1 + 0.26 * p.palm, h1: p.palm > 0.3 ? [27, -52] : p.near > 0.5 && h < 0.5 ? [24, -60] : [18, -46], h2: p.palm > 0.3 ? [20, -47] : undefined }); limb([[252, 188], [250, 250]], '#7a4f34', 3);
        bundle(290, 247, 1.08, -1, Math.sin(Math.PI * cl(p.hitch)) * 9 + 3 * p.hitch); person('ruth', 290, 247, { face: -1, nod: 0.16, h1: [6, lerp(-58, -66, p.hitch)] }); dust(252, now, 0.12, '250,226,180');
      });
    },
    /** 傍晚的大麦田，路得站在城边 */
    barley({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [262, 146, 24], hills: ['#8a5f78', '#7a5268'] });
      lens(v, 0.75, () => { for (let x = -500; x < 1000; x += 11) { const i = Math.abs(x) % 190, w = Math.sin(now * 1.2 + x * 0.02) * 3; limb([[x, 214], [x + w, 196 + RN[i] * 5]], '#c98f48', 3); } for (const [x, k] of [[330, 0.5], [366, 0.46], [420, 0.5]]) person(x === 366 ? 'servant' : 'man', x, 214, { k, face: -1, lean: 0.7 + Math.sin(now * 1.4 + x) * 0.12, h1: [34, -34] }); });
      lens(v, 1, () => { flat(214, '#b9853f'); house(6, 236, 1.7, 1); wheat(196, 1400, 236, 40, now); wheat(210, 1400, 254, 46, now + 1); wheat(224, 1400, 276, 52, now + 2); const x = lerp(96, 146, p.step); person('ruth', x, 248, { step: p.step > 0.03 && p.step < 0.97 ? now * 6 : null, nod: -0.02, h1: [10, -44] }); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
