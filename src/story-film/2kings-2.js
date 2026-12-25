// 《列王纪下》第 2 章，「讲成故事」的写法：以利沙知道老师今天要被接走，三次都不肯留下；约旦河分开，火的战车把两个人隔开，旋风把以利亚接上去，落下来的只有那件外衣。
// 往东（约旦河外）是往右走。人物长相在 bible-stage.js / kings-stage.js；p 里的 cx、cy、z 是镜头，B.p.m 是这个布景正在演哪一段（直接换，不慢慢变）。
import { TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { bibleStage } from './bible-stage.js';
import { KINGS_FOLK, kingsStage } from './kings-stage.js';

const HALT = { cx: 210, cy: 156, z: 1.2, m: 0 }, RIVER = { cx: 200, cy: 150, z: 1.0, m: 0 }, PLAIN = { cx: 200, cy: 150, z: 1.1, m: 0 };
const START = {
  walk: { cx: 200, cy: 150, z: 1.1, m: 0 }, walkOn: { cx: 200, cy: 150, z: 1.1, m: 1 }, walkLast: { cx: 200, cy: 150, z: 1.1, m: 2 },
  plow: { cx: 200, cy: 160, z: 1.1, m: 0 },
  halt: HALT, halt2: { ...HALT, m: 1 }, halt3: { ...HALT, m: 2 },
  town: { cx: 220, cy: 156, z: 1.1, m: 0 }, town2: { cx: 180, cy: 156, z: 1.1, m: 1 }, townAsk: { cx: 200, cy: 156, z: 1.05, m: 2 }, townBack: { cx: 200, cy: 156, z: 1.05, m: 3 }, townFolk: { cx: 200, cy: 156, z: 1.05, m: 4 },
  down: { cx: 200, cy: 140, z: 0.95 },
  watch: { cx: 200, cy: 150, z: 1.15 },
  river: RIVER, riverBack: { ...RIVER, m: 5 },
  between: { cx: 170, cy: 150, z: 1.0, m: 0 }, betweenBack: { cx: 230, cy: 150, z: 1.05, m: 1 },
  plain: PLAIN, storm: { ...PLAIN, m: 4 }, after: { cx: 170, cy: 120, z: 0.95, m: 9 }, prints: { cx: 200, cy: 190, z: 1.3, m: 12 },
  shore: { cx: 200, cy: 156, z: 1.05, m: 0 },
  search: { cx: 200, cy: 130, z: 1.1 },
  spring: { cx: 200, cy: 160, z: 1.15, m: 0 },
  up: { cx: 200, cy: 150, z: 1.05, m: 0 }, carmel: { cx: 200, cy: 150, z: 1.1 }, home: { cx: 200, cy: 150, z: 1.15, m: 1 },
};
export const BEATS = chain(START, [
  ['以利沙知道，就是今天', 'walk', 6, { cx: 158, cy: 172, z: 2.0 }],
  ['老师走在前面，步子', 'walk', 7, { cx: 214, cy: 150, z: 1.05 }],
  ['好些年前，以利沙还在', 'plow', 8, { cx: 160, cy: 168, z: 1.6 }],
  ['出了吉甲，以利亚站住', 'halt', 7, { cx: 214, cy: 166, z: 1.55 }],
  ['以利沙摇了摇头', 'halt', 7, { cx: 174, cy: 174, z: 2.0 }],
  ['伯特利有一群学做先知', 'town', 7, { cx: 176, cy: 160, z: 1.35 }],
  ['「我也知道，」他说', 'town', 6, { cx: 216, cy: 172, z: 1.95 }],
  ['他回头看了一眼', 'town', 6, { cx: 288, cy: 168, z: 1.6 }],
  ['以利沙，你留在这里吧', 'halt2', 6, { cx: 226, cy: 164, z: 1.45 }],
  ['路一直往下，越走越热', 'down', 8, { cx: 220, cy: 150, z: 1.1 }],
  ['那里的门徒也跑过来', 'town2', 7, { cx: 190, cy: 160, z: 1.3 }],
  ['他不想听别人说出来', 'town2', 6, { cx: 236, cy: 170, z: 2.1 }],
  ['第三次，以利亚说', 'halt3', 7, { cx: 232, cy: 160, z: 1.3 }],
  ['第三次，以利沙说', 'halt3', 6, { cx: 170, cy: 172, z: 2.0 }],
  ['于是两个人一起走', 'walkLast', 7, { cx: 230, cy: 146, z: 0.95 }],
  ['五十个门徒跟了出来', 'watch', 7, { cx: 200, cy: 156, z: 1.0 }],
  ['以利亚脱下外衣，把它', 'river', 6, { m: 1, cx: 208, cy: 186, z: 2.1 }],
  ['他朝着河水打了下去', 'river', 5, { m: 2, cx: 214, cy: 178, z: 1.6 }],
  ['水往两边分开，中间', 'river', 7, { m: 3, cx: 206, cy: 146, z: 1.0 }],
  ['他们走了过去。以利沙低头', 'between', 8, { cx: 196, cy: 178, z: 1.45 }],
  ['过了河，以利亚转过身', 'plain', 7, { cx: 206, cy: 156, z: 1.25 }],
  ['在我被接走离开你以前', 'plain', 7, { m: 1, cx: 250, cy: 172, z: 1.9 }],
  ['这一整天，这是老师', 'plain', 6, { m: 1, cx: 150, cy: 172, z: 2.1 }],
  ['以利沙没有求他别走', 'plain', 8, { m: 2, cx: 200, cy: 170, z: 1.6 }],
  ['你求的是难事', 'plain', 6, { m: 1, cx: 246, cy: 166, z: 1.55 }],
  ['我被接走离开你的时候', 'plain', 7, { m: 3, cx: 216, cy: 116, z: 1.05 }],
  ['两个人一面走，一面', 'storm', 7, { cx: 206, cy: 146, z: 0.92 }],
  ['地上的沙先动了', 'storm', 6, { m: 5, cx: 206, cy: 226, z: 2.3 }],
  ['天一下子亮了', 'storm', 5, { m: 6, cx: 206, cy: 130, z: 0.95 }],
  ['一辆火的战车，几匹', 'storm', 8, { m: 7, cx: 214, cy: 152, z: 1.0 }],
  ['以利沙被隔在这一边', 'storm', 7, { m: 8, cx: 130, cy: 164, z: 1.5 }],
  ['旋风立了起来，从', 'storm', 9, { m: 10, cx: 220, cy: 92, z: 0.8 }],
  ['沙打在脸上，以利沙', 'storm', 6, { m: 11, cx: 196, cy: 98, z: 0.88 }],
  ['他看见了。「我父啊', 'storm', 8, { m: 13, cx: 200, cy: 70, z: 0.82 }],
  ['那个人影越来越小', 'after', 8, { cx: 200, cy: 66, z: 0.86 }],
  ['风停了。以利沙抓住', 'after', 7, { m: 14, cx: 132, cy: 184, z: 2.1 }],
  ['有一样东西落在沙地上', 'after', 8, { m: 15, cx: 222, cy: 190, z: 1.45 }],
  ['以利沙捡起外衣，抱在', 'after', 7, { m: 16, cx: 226, cy: 178, z: 1.9 }],
  ['他往回走。来的时候', 'prints', 7, { cx: 186, cy: 186, z: 1.2 }],
  ['约旦河又挡在面前', 'riverBack', 7, { cx: 200, cy: 146, z: 1.0 }],
  ['老师说过，看见了', 'riverBack', 7, { m: 6, cx: 190, cy: 184, z: 2.1 }],
  ['他举起外衣，朝河水', 'riverBack', 7, { m: 7, cx: 204, cy: 172, z: 1.5 }],
  ['水分到了两边', 'riverBack', 6, { m: 8, cx: 200, cy: 144, z: 0.95 }],
  ['以利沙一个人，从中间', 'betweenBack', 8, { cx: 200, cy: 166, z: 1.3 }],
  ['以利亚的灵落在以利沙', 'shore', 6, { cx: 226, cy: 162, z: 1.35 }],
  ['他们迎上来，在他面前', 'shore', 7, { m: 1, cx: 190, cy: 160, z: 1.1 }],
  ['可是他们还想去找', 'townAsk', 7, { cx: 206, cy: 164, z: 1.4 }],
  ['五十个人上山，下谷', 'search', 9, { cx: 200, cy: 146, z: 0.9 }],
  ['他们空着手回来了', 'townBack', 7, { cx: 200, cy: 164, z: 1.35 }],
  ['耶利哥城里的人也来找', 'townFolk', 7, { cx: 196, cy: 160, z: 1.2 }],
  ['给我拿一个新碗来', 'townFolk', 6, { m: 5, cx: 208, cy: 182, z: 2.2 }],
  ['他走到水的源头，把', 'spring', 8, { cx: 222, cy: 176, z: 1.6 }],
  ['耶和华这样说：我医好', 'spring', 7, { m: 1, cx: 216, cy: 150, z: 1.05 }],
  ['一个女人先舀了一点', 'spring', 7, { m: 2, cx: 236, cy: 180, z: 1.75 }],
  ['以利沙从耶利哥往上走', 'up', 7, { cx: 206, cy: 146, z: 0.92 }],
  ['他回过头，看见他们', 'up', 6, { m: 2, cx: 196, cy: 168, z: 2.0 }],
  ['两只母熊从林子里', 'up', 8, { m: 3, cx: 290, cy: 160, z: 1.35 }],
  ['路上没有了声音', 'up', 9, { m: 4, cx: 206, cy: 140, z: 0.95 }],
  ['他从那里去了迦密山', 'carmel', 8, { cx: 206, cy: 150, z: 0.95 }],
  ['路上只有他一个人', 'home', 9, { cx: 190, cy: 160, z: 1.3 }],
]);

const P = KINGS_FOLK.prophet, MORE = {
  ...KINGS_FOLK,
  pro1: { ...P, wrap: '#e2d6bb', band: '#7a5a3a' }, pro2: { ...P, cloth: '#8a9a7a', top: '#8a9a7a', shade: '#6b7a5e', beard: undefined }, pro3: { ...P, cloth: '#9a8296', top: '#9a8296', shade: '#7a6577', hair: '#6a5a4c', beard: '#6a5a4c' },
};
const PRO = ['pro1', 'pro2', 'prophet', 'pro3'], CLOAK = '#54402e', CLOAK2 = '#3d2d20', WOOD = '#8a5a34', WOOD2 = '#6b4530';

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), G = kingsStage(S), { poly, limb, box, oval, glow, fade, put, lens, person, cam, sky, flat, ridge, rock, bush, well, palm, soldier, above, wash, jar } = S;
  const br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5, wrap = (x) => ((x % 1) + 1) % 1;
  /** 毛外衣披在背后（先画它，再画人）；照抄 1kings-19.js，以利亚穿的和以利沙捡起的是同一件 */
  const cape = (x, y, f = 1, k = 1, sway = 0) => put(x, y, k, () => { poly([[8, -88], [-11, -88], [-17, -66], [-20 - sway, -18], [-6 - sway * 0.6, -14], [4, -40]], CLOAK); poly([[-11, -88], [-17, -66], [-20 - sway, -18], [-14 - sway, -16], [-10, -64]], CLOAK2); for (let n = 0; n < 5; n++) limb([[-16 - sway + n * 3, -16], [-16.5 - sway + n * 3, -11]], CLOAK2, 1.6); }, 0, f);
  const wear = (who, x, y, { k = 1, face = 1, step = null, wind = 0, ...o } = {}) => { cape(x, y, face, k, wind + (step === null ? 0 : 5 + Math.sin(step) * 3)); person(who, x, y, { k, face, step, ...o }); put(x, y, k, () => limb([[-11, -84], [0, -78], [11, -83]], CLOAK, 6), 0, face); };
  const elijah = (x, y, o) => wear('elijah', x, y, o), elisha = (x, y, o = {}) => person('elisha', x, y, o);
  /** 卷起来的外衣 */
  const roll = (x, y, rot = 0, k = 1) => put(x, y, k, () => { box(-34, -6, 68, 12, CLOAK, 6); for (let n = 0; n < 6; n++) limb([[-26 + n * 10, -5], [-22 + n * 10, 5]], CLOAK2, 1.8); oval(34, 0, 3.6, 6, CLOAK2); }, rot);
  /** 一块垂着的布：(x, y) 是提着的地方，h 长，sw 下摆往一边飘；有褶、有浅色的边和毛穗 */
  const hang = (x, y, h, sw) => { const B0 = [[-17, h - 3], [-11, h + 2], [-5, h - 2], [2, h + 3], [8, h - 1], [15, h + 1]].map(([a, b]) => [x + a + sw, y + b]); poly([[x - 6, y - 4], [x + 6, y - 5], [x + 11, y + h * 0.4], ...B0.slice().reverse(), [x - 12, y + h * 0.42]], '#7a5c40'); for (const [a, i] of [[-2.5, 1], [1, 3], [4, 4]]) poly([[x + a, y], [B0[i][0] - 3, B0[i][1] - 1], [B0[i][0] + 2, B0[i][1] - 1]], CLOAK2); limb(B0, '#b89468', 2.4); for (const [a, b] of B0) limb([[a, b], [a + sw * 0.1, b + 5]], '#b89468', 1.4); poly([[x - 9, y - 3], [x - 3, y - 9], [x + 5, y - 8], [x + 9, y - 2], [x + 4, y + 4], [x - 5, y + 4]], '#8d6c4c'); };
  /** 搭在手上的外衣 */
  const heap = (x, y, k = 1) => put(x, y, k, () => { hang(0, -8, 46, 0); });
  /** 摊在地上的外衣 */
  const laid = (x, y, k = 1) => put(x, y, k, () => { oval(0, 2, 36, 5, 'rgba(60,34,30,.25)'); poly([[-40, 1], [-32, -3], [-22, -5], [-10, -4], [0, -6], [12, -4], [22, -5], [34, -1], [42, 3], [26, 7], [8, 5], [-10, 9], [-26, 6]], '#7a5c40'); for (const [a, b] of [[-28, -3], [-12, -3], [3, -4], [19, -3]]) limb([[a, b], [a + 5, 1], [a + 7, 5]], CLOAK, 1.8); limb([[-40, 2], [-26, 6], [-10, 9], [8, 5], [26, 7], [42, 3]], '#b89468', 2.4); for (let n = 0; n < 9; n++) limb([[-36 + n * 9, 5 + (n % 2) * 2], [-37 + n * 9, 10 + (n % 2) * 2]], '#b89468', 1.4); });
  const ox = (x, y, k, now, go = 0, c = '#a8704a', d = '#865536') => put(x, y, k, () => { for (const [u, q, i] of [[-20, d, 0], [15, d, 1], [-14, c, 2], [21, c, 3]]) { const w = go ? Math.sin(now * 3.4 + i * 1.7) * 5 : 0; limb([[u, -24], [u + w, -2]], q, 6); limb([[u + w, -1], [u + w + 2, -1]], '#3f2a22', 4.6); } oval(0, -35, 29, 14, c); poly([[10, -48], [24, -50], [32, -36], [16, -24]], c); oval(35, -42, 9, 7.6, c); oval(43, -39, 5, 4.4, '#d8b08c'); limb([[32, -49], [33, -57], [39, -61]], '#efe4cc', 2.6); limb([[-28, -40], [-33, -20]], d, 2.4); });
  const bowing = (who, x, y, f, now) => person(who, x, y, { face: f, sit: 1, seat: 15, legs: 'cross', lean: 1.42, nod: 0.42, h1: [47, -3], h2: [43, -3], breath: br(now) });

  // ── 路上 ──
  const walk = ({ s, now, p, B }) => {
    const v = cam(p, now), m = B.p.m; G.hills(v, now, { time: m === 2 ? 'day' : 'dawn', village: m === 0 ? 1 : 0, dry: m === 2 ? 0.95 : 0.2 }); const x = lerp(-14, 14, cl(s / 8));
    lens(v, 1, () => { if (m === 2) { poly([[-1600, 226], [1900, 222], [1900, 234], [-1600, 236]], '#6f9f7a'); limb([[-1600, 230], [1900, 227]], '#7fb4c0', 5); for (let n = 0; n < 26; n++) bush(-300 + n * 42 + RN[n] * 16, 232, 0.4 + RN[n + 30] * 0.3, '#5f8a5a'); } poly([[-1600, 254], [1900, 248], [1900, 266], [-1600, 280]], m === 2 ? '#e2c48e' : '#cdb07a'); elijah(262 + x, 262, { step: now * 4.6, h1: [18, -48] }); limb([[281 + x, 264], [281 + x, 168]], WOOD, 3); elisha(150 + x, 263, { step: now * 4.6 + 1.2, nod: m === 0 ? 0.1 : 0 }); });
  };
  const plow = ({ s, now, p }) => {
    const v = cam(p, now); sky('day', v, now, { sun: [80, 50, 15], hills: ['#a9b595', '#8fa276'], y: 200 }); const on = ramp(s, 2.4, 3.2), go = s < 1.6;
    lens(v, 1, () => {
      flat(212, '#8a6242'); for (let n = 0; n < 9; n++) limb([[-1500, 222 + n * n * 1.3 + n * 5], [1900, 214 + n * n * 1.1 + n * 4]], n % 2 ? '#75502f' : '#9c7350', 3); S.tree(-50, 216, 0.8); S.tree(420, 208, 0.5);
      for (const [x, y, k] of [[318, 234, 0.72], [238, 246, 1]]) { ox(x + 6 * k, y - 8 * k, k, now, go, '#8f5f42', '#724932'); ox(x, y, k, now + 0.7, go); limb([[x + 16 * k, y - 45 * k], [x + 28 * k, y - 62 * k]], WOOD2, 5 * k); }
      put(166, 252, 1, () => { limb([[-12, -44], [2, -4], [16, 1]], WOOD2, 5); limb([[2, -8], [54, -30]], WOOD, 4.6); poly([[8, -4], [26, 5], [10, 6]], '#8f8a8a'); });
      const ex = lerp(20, 98, ramp(s, 0, 2)); if (on > 0.4) cape(142, 252, 1, 1, 2); elisha(142, 252, { step: go ? now * 3 : null, breath: br(now), nod: on > 0.4 ? 0.12 : 0.1, h1: on > 0.4 ? [10, -78] : [18, -52] }); if (on > 0.4) limb([[131, 168], [142, 174], [153, 169]], CLOAK, 6);
      person('elijah', ex, 256, { step: s < 2 ? now * 5 : null, breath: br(now), h1: s < 2 ? undefined : [lerp(40, 28, on), lerp(-104, -92, on)] }); if (on <= 0.4) heap(ex + lerp(8, 44, ramp(s, 1.6, 2.6)), 256 - lerp(58, 104, ramp(s, 1.6, 2.6)), 1.2);
    });
  };
  /** 以利亚站住，叫他留下 */
  const halt = ({ now, p, B }) => {
    const v = cam(p, now), m = B.p.m; G.hills(v, now, { time: m === 0 ? 'dawn' : 'day', village: m === 2 ? 0 : 1, dry: [0.2, 0.55, 0.95][m] });
    lens(v, 1, () => { poly([[-1600, 250], [1900, 244], [1900, 264], [-1600, 278]], ['#cdb07a', '#d8bd88', '#e2c48e'][m]); if (m === 0) for (const [x, k] of [[60, 0.8], [30, 0.5]]) rock(x, 246, k); if (m === 2) { palm(70, 246, 0.9, now); palm(24, 242, 0.7, now + 1); }
      const close = B.at.startsWith('以利沙') || B.at.includes('以利沙说'); elijah(252, 260, { face: -1, breath: br(now), h1: close ? [12, -44] : [28, -46 + Math.sin(now * 1.6) * 2], nod: 0.08 }); elisha(166, 261, { breath: br(now, 1), h1: close ? [15, -70] : [9, -42], nod: close ? 0 : 0.14 + 0.02 * Math.sin(now) }); });
  };
  /** 往下走的长坡 */
  const down = ({ s, now, p }) => {
    const v = cam(p, now); sky('noon', v, now, { sun: [310, 34, 20], hills: ['#c9a98c', '#b8926c'], y: 214 }); const Y = (x) => 170 + (x + 40) * 0.24;
    lens(v, 0.7, () => { flat(222, '#cfae78'); for (let n = 0; n < 12; n++) palm(318 + n * 15, 234 + (n % 3) * 3, 0.3, now + n); for (let n = 0; n < 7; n++) G.block(330 + n * 21, 238 + (n % 2) * 4, 0.5); limb([[250, 262], [1900, 244]], '#7fb4c0', 5); });
    lens(v, 1, () => { poly([[-1500, 1300], [-1500, -180], [-40, Y(-40)], [500, Y(500)], [900, 330], [900, 1300]], '#c99a6a'); poly([[-1500, 1300], [-1500, -150], [-40, Y(-40) + 18], [500, Y(500) + 20], [900, 350], [900, 1300]], '#d8ae7c'); for (let n = 0; n < 22; n++) { const x = -160 + RN[n] * 660; rock(x, Y(x) + 26 + RN[n + 20] * 60, 0.24 + RN[n + 50] * 0.4, '#b58c66', '#97714f'); } const x = lerp(120, 250, cl(s / 8)); elijah(x + 62, Y(x + 62) + 9, { k: 0.78, step: now * 4.6, h1: [18, -48] }); limb([[x + 77, Y(x + 62) + 10], [x + 77, Y(x + 62) - 66]], WOOD, 2.6); elisha(x, Y(x) + 9, { k: 0.78, step: now * 4.6 + 1, h1: [10, -92] }); });
  };
  /** 城里：伯特利、耶利哥 */
  const town = ({ s, now, p, B }) => {
    const v = cam(p, now), m = B.p.m, jer = m >= 1; G.street(v, now, { time: m === 3 ? 'dusk' : 'day', dry: m === 0 ? 0.1 : m >= 4 ? 0.9 : 0.6 });
    lens(v, 1, () => {
      if (jer) { palm(52, 236, 1.15, now); palm(-34, 238, 0.95, now + 2); }
      if (m === 0) { well(326, 258, 0.95); const back = B.at.startsWith('他回头'); elijah(372, 264, { face: -1, sit: 0, breath: br(now), h1: [15, -78], nod: 0.12 }); jar(354, 197, 0.42); [[128, 0], [96, 3], [62, 1]].forEach(([x, i], n) => person(PRO[i], lerp(x - 60, x, ramp(s, 0, 1.6)), 262 + n, { step: s < 1.6 && B.at.startsWith('伯') ? now * 6 + n : null, lean: 0.12, h1: n === 0 ? [28, -70] : undefined, breath: br(now, n) })); elisha(196, 263, { face: back ? 1 : -1, breath: br(now), nod: back ? 0.04 : 0.1, h1: B.at.startsWith('「我也') ? [26, -62] : undefined }); }
      if (m === 1) { const u = ramp(s, 0, 2); [[166, 0], [130, 3], [98, 1], [66, 2]].forEach(([x, i], n) => person(PRO[i], B.at.startsWith('那') ? lerp(x - 110, x, u) : x, 262 + (n % 2) * 2, { step: B.at.startsWith('那') && u < 1 ? now * 8 + n : null, lean: 0.12, h1: n === 0 ? [26, -66] : undefined, breath: br(now, n) })); elisha(236, 263, { face: B.at.startsWith('他不') ? 1 : -1, breath: br(now), nod: B.at.startsWith('他不') ? 0.36 : 0.05, h1: B.at.startsWith('他不') ? undefined : [22, -64] }); elijah(346, 264, { breath: br(now) }); }
      if (m === 2) { wear('elisha', 246, 263, { face: -1, breath: br(now), h1: [28, -72] }); [[170, 0], [134, 1], [98, 3], [62, 2], [26, 0]].forEach(([x, i], n) => { person(PRO[i], x, 262 + (n % 2) * 2, { lean: 0.06, breath: br(now, n), h1: n === 0 ? [28, -84] : n === 2 ? [22, -96] : undefined }); }); }
      if (m === 3) { wear('elisha', 262, 263, { face: -1, breath: br(now), h1: [20, -56] }); [[180, 2], [140, 1], [102, 3], [64, 0]].forEach(([x, i], n) => { const u = ramp(s, 0, 2.6); person(PRO[i], lerp(x - 80, x, u), 262 + (n % 2) * 2, { step: u < 1 ? now * 4 + n : null, nod: 0.42, lean: 0.16, breath: br(now, n) }); }); }
      if (m >= 4) { const close = m === 5; wear('elisha', close ? 176 : 262, 263, { face: close ? 1 : -1, breath: br(now), h1: close ? [30, -56] : undefined }); if (close) { person('woman', 252, 264, { face: -1, h1: [32, -52], h2: [28, -50], breath: br(now) }); bowl(213, 211, 0.95, 1); person('man2', 300, 264, { face: -1, breath: br(now) }); } else { person('elder', 184, 263, { h1: [28, -64], breath: br(now) }); person('man2', 146, 264, { breath: br(now, 2) }); person('woman', 108, 263, { nod: 0.24, breath: br(now, 1), h1: [16, -48] }); person('woman2', 70, 264, { nod: 0.2, breath: br(now, 3) }); jar(126, 266, 0.8); } }
    });
  };
  /** 新碗；salt 里面有盐 */
  const bowl = (x, y, k = 1, salt = 0, rot = 0) => put(x, y, k, () => { if (salt) { oval(0, -9, 14, 7, '#f7f7f2'); oval(3, -7, 10, 5, '#dfe6ea'); } poly([[-19, -8], [19, -8], [12, 5], [-12, 5]], '#d08a55'); limb([[-19, -8], [19, -8]], '#f0c090', 3); limb([[-15, -2], [15, -2]], '#a8623a', 2); }, rot);

  // ── 约旦河：站在这一岸往对岸看 ──
  const riverBg = (v, now, o, back) => {
    sky(back ? 'dusk' : 'day', v, now, { sun: back ? [90, 104, 18] : [320, 36, 15], hills: back ? ['#7f4d68', '#64405f'] : ['#b9a08c', '#a5866c'], y: 170 });
    const W = back ? ['#5d6f96', '#7a88ac', '#c99a94'] : ['#4f8fa8', '#6fabc0', '#b8dce0'], bank = back ? '#8f6a58' : '#c9a06c';
    lens(v, 1, () => {
      box(-1600, 168, 3600, 40, back ? '#7f6a58' : '#b99668'); if (back === true) { for (let n = 0; n < 7; n++) G.block(40 + n * 24, 170 - (n % 2) * 4, 0.42, { t: G.tone('dusk'), lit: n % 3 === 0 ? 1 : 0 }); for (let n = 0; n < 9; n++) palm(10 + n * 27, 178, 0.3, now + n); }
      for (let n = 0; n < 44; n++) limb([[-420 + n * 30 + RN[n] * 12, 188], [-420 + n * 30 + RN[n] * 12 + Math.sin(now + n) * 1.6, 172 - RN[n + 40] * 9]], back ? '#5f6a4c' : '#6f9358', 2.4);
      box(-1600, 186, 3600, 60, W[0]); for (let n = 0; n < 90; n++) { const y = 190 + RN[n] * 50, x = -500 + wrap(RN[n + 90] + now * 0.012) * 1400; if (o > 0.1 && Math.abs(x + 8 - 204) < lerp(14, 74, (y - 186) / 60) * o + 14) continue; limb([[x, y], [x + 8, y - 1.6], [x + 18, y]], n % 3 ? W[1] : W[2], 1.8); }
      if (o > 0.01) {
        const far = 13 * o, near = 68 * o, X = 204, hF = 12 * o, hN = 34 * o; poly([[X - far, 184], [X + far, 184], [X + near, 248], [X - near, 248]], back ? '#a8806a' : '#d8b684'); for (let n = 0; n < 22; n++) { const u = RN[n + 200], y = lerp(188, 246, u), w = lerp(far, near, (y - 184) / 64); oval(X + (RN[n + 230] - 0.5) * 1.7 * w, y, lerp(1.4, 5, u), lerp(0.8, 2.4, u), back ? '#8a6656' : '#b8946a'); }
        for (const e of [-1, 1]) { const q = []; for (let n = 0; n <= 8; n++) { const u = n / 8; q.push([X + e * lerp(far, near, u) + e * 2, lerp(184, 248, u) - lerp(hF, hN, u) - Math.abs(Math.sin(now * 3 + n * 1.3 + e)) * 3 * o]); } poly([[X + e * far, 184], ...q, [X + e * near, 248]], W[1]); poly([[X + e * (far + 1), 185], ...q.map(([a, b]) => [a + e * lerp(3, 12, (b - 160) / 80), b + 4]), [X + e * (near + 16), 248]], W[0]); limb(q, '#f1f7f4', 3.4); for (let n = 0; n < 6; n++) { const u = (n + 0.5) / 6, a = X + e * lerp(far, near, u), b = lerp(184, 248, u); limb([[a, b - 2], [a, b - lerp(hF, hN, u) * 0.75]], W[2], 1.6); } }
      }
      poly([[-1500, 1300], [-1500, 238], [60, 246], [200, 248], [360, 245], [1900, 236], [1900, 1300]], bank); poly([[-1500, 1300], [-1500, 256], [160, 262], [1900, 254], [1900, 1300]], back ? '#9c7460' : '#d8b07a'); for (const [x, k] of [[36, 1], [392, 1.2], [440, 0.9]]) { for (let n = 0; n < 9; n++) limb([[x + n * 5, 252], [x + n * 5 + (n - 4) * 1.6 + Math.sin(now * 1.1 + n) * 2, 252 - 34 * k - RN[n] * 14]], back ? '#5f6a4c' : '#6f9358', 3); }
    });
  };
  const splash = (x, y, u) => { if (u <= 0 || u >= 1) return; for (let n = 0; n < 16; n++) { const a = Math.PI + (n / 15) * Math.PI, r = 14 + u * (40 + RN[n] * 34); oval(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.9 + u * u * 34, 2.8 * (1 - u) + 0.6, 2.8 * (1 - u) + 0.6, '#e6f4f4'); } };
  /** 打水：手和卷起来的外衣，t 0 举过头 → 1 打到水面；画在人后面用 */
  const strike = (who, x, y, t, now) => { const a = lerp(-1.9, 0.62, t), hx = lerp(8, 30, t), hy = lerp(-112, -40, t); person(who, x, y, { lean: lerp(-0.06, 0.5, t), nod: 0.1, h1: [hx, hy], h2: [hx - 5, hy + 4], breath: br(now) }); put(x + hx, y + hy, 1, () => roll(28, 0), a); oval(x + hx, y + hy, 4, 4, '#a26a44'); };
  const river = ({ s, now, p, B }) => {
    const v = cam(p, now), m = B.p.m, back = m >= 5, o = m === 3 || m === 8 ? ramp(s, 0, 3) : 0; riverBg(v, now, o, back);
    lens(v, 1, () => {
      if (back) for (let n = 0; n < 25; n++) person(PRO[n % 4], 78 + n * 10.2 + (n > 10 ? 6 : 0), 185 + (n % 3) * 1.6, { k: 0.24, face: n % 5 ? 1 : -1 });
      if (m === 0) { elijah(232, 256, { breath: br(now), h1: [12, -44] }); elisha(164, 258, { breath: br(now, 1) }); }
      if (m === 1) { const u = ramp(s, 0.4, 2.2); person('elijah', 214, 256, { breath: br(now), nod: 0.24, h1: [27, -50 - Math.sin(now * 3) * 1.2], h2: [16, -46] }); if (u < 0.5) heap(236, 206, 1.1); else roll(236, 208, 0.06 * Math.sin(now * 3), 0.72); elisha(146, 259, { breath: br(now, 1), nod: 0.1 }); }
      if (m === 2) { const t = ramp(s, 0.6, 1.2); elisha(130, 259, { breath: br(now, 1) }); strike('elijah', 186, 256, t, now); splash(240, 242, cl((s - 1.15) / 1.6)); }
      if (m === 3) { person('elijah', 150, 258, { breath: br(now), h1: [16, -48] }); roll(174, 212, 0.3, 0.7); elisha(104, 259, { breath: br(now, 1), h1: [10, -78] }); }
      if (m === 5) { elisha(200, 258, { breath: br(now), nod: 0.04, h1: [17, -56], h2: [13, -50] }); heap(214, 205, 1); }
      if (m === 6) { elisha(190, 258, { breath: br(now), nod: 0.4, h1: [17, -56], h2: [13, -50] }); heap(205, 206, 1); }
      if (m === 7) { const t = ramp(s, 1, 1.6); strike('elisha', 176, 257, t, now); splash(230, 243, cl((s - 1.55) / 1.6)); }
      if (m === 8) { elisha(140, 258, { breath: br(now), h1: [16, -48] }); roll(164, 212, 0.3, 0.7); }
    });
  };
  /** 远远看着的五十个人 */
  const watch = ({ now, p }) => { const v = cam(p, now); riverBg(v, now, 0, 0); lens(v, 1, () => { elijah(248, 252, { k: 0.5, breath: br(now) }); elisha(214, 253, { k: 0.5 }); poly([[-1500, 1300], [-1500, 268], [40, 262], [150, 272], [260, 276], [1900, 262], [1900, 1300]], '#c2965f'); [[-66, 0], [-30, 1], [6, 3], [42, 2], [330, 1], [366, 0], [402, 3], [440, 2]].forEach(([x, i], n) => person(PRO[i], x, 284 + (n % 2) * 5, { k: 0.94, face: x < 200 ? 1 : -1, breath: br(now, n), h1: n === 2 ? [22, -90] : undefined })); }); };
  /** 走在河底，两边是水 */
  const between = ({ s, now, p, B }) => {
    const v = cam(p, now), m = B.p.m, c = m ? ['#5d6f96', '#73819f', '#95a0ba', '#a8806a', '#c0967a'] : ['#3f83a0', '#5a9cb4', '#8cc4d0', '#c9a574', '#ddbc8a']; wash(m ? ['#7d4672', '#e08a5a', '#f6c27a'] : ['#5a9ac8', '#b5d3d0', '#e6e6c8'], -140, 60);
    lens(v, 1, () => {
      const top = [[-1500, 1300], [-1500, 80]]; for (let x = -500; x <= 900; x += 20) top.push([x, 84 + Math.sin(x * 0.03 + now * 1.4) * 5 + Math.sin(x * 0.08 - now) * 2.4]); top.push([1900, 80], [1900, 1300]); poly(top, c[0]); limb(top.slice(2, -2), '#eef6f2', 4.4);
      for (let n = 0; n < 60; n++) { const x = -420 + n * 21 + RN[n] * 14, y = 96 + RN[n + 60] * 110, h = 16 + RN[n + 120] * 30; limb([[x, y], [x + Math.sin(now * 1.3 + n) * 3, y + h]], n % 3 ? c[1] : c[2], 2.6); }
      for (let n = 0; n < 5; n++) { const x = -300 + wrap(RN[n + 70] + now * 0.02) * 1000, y = 120 + RN[n + 80] * 60; oval(x, y, 9, 3.6, c[2]); poly([[x - 8, y], [x - 15, y - 4], [x - 15, y + 4]], c[2]); }
      poly([[-1500, 1300], [-1500, 232], [1900, 232], [1900, 1300]], c[3]); poly([[-1500, 1300], [-1500, 248], [1900, 246], [1900, 1300]], c[4]); for (let n = 0; n < 60; n++) oval(-420 + RN[n] * 1300, 236 + RN[n + 30] * 60, 6 + RN[n + 60] * 9, 3 + RN[n + 90] * 3, n % 3 ? c[3] : m ? '#8a6656' : '#a98660');
      if (m) { const x = lerp(270, 170, cl(s / 8)); wear('elisha', x, 256, { face: -1, step: now * 4.4, nod: 0.02 }); } else { const x = lerp(120, 200, cl(s / 8)); person('elijah', x + 74, 256, { step: now * 4.4, h1: [15, -46] }); roll(x + 90, 210, 0.3, 0.66); elisha(x, 257, { step: now * 4.4 + 1, nod: 0.46, lean: 0.06 }); }
    });
  };

  // ── 河外的平地 ──
  /** 旋风：front 0 画后半圈，1 画前半圈 */
  const whirl = (x, y0, h, now, a, front) => { if (a < 0.02) return; const N = 26; for (let n = 0; n < N; n++) { const u = n / (N - 1), y = y0 - u * h, w = 12 + u ** 1.25 * 92, cx = x + Math.sin(u * 5 - now * 1.6) * 14 * u, t = -now * (5 - u * 2) + n * 0.9; for (let j = 0; j < 3; j++) { const b = wrap((t + j * TAU / 3) / TAU) * TAU, mid = wrap((b + 0.7) / TAU) < 0.5; if (mid !== !!front) continue; g.beginPath(); g.ellipse(cx, y, w, w * 0.2, 0, b, b + 1.5); g.strokeStyle = `rgba(${['255,226,160', '232,178,112', '255,196,120'][(n + j) % 3]},${a * (front ? 0.5 : 0.6)})`; g.lineWidth = 3 + u * 5; g.lineCap = 'round'; g.stroke(); } } };
  const funnel = (x, y0, h, now, a) => { const L = [], R = []; for (let n = 0; n <= 14; n++) { const u = n / 14, w = 12 + u ** 1.25 * 92, cx = x + Math.sin(u * 5 - now * 1.6) * 14 * u; L.push([cx - w, y0 - u * h]); R.unshift([cx + w, y0 - u * h]); } poly([...L, ...R], `rgba(214,150,96,${0.42 * a})`); };
  const grit = (now, a, d = 1) => { for (let n = 0; n < 46; n++) { const u = wrap(RN[n] + now * (0.7 + RN[n + 50] * 0.6)), x = 200 + d * (u - 0.5) * 760, y = 90 + RN[n + 100] * 170 + Math.sin(u * 9 + n) * 8; limb([[x, y], [x + d * 13, y - 1.6]], `rgba(255,232,184,${a * Math.sin(Math.PI * u)})`, 1.8); } };
  const plainBg = (v, now, fire = 0, deep = 0) => { sky('noon', v, now, { sun: fire > 0.5 ? null : [330, 40, 16], hills: ['#c0a08e', '#ab8468'], y: 212 }); if (fire > 0.01) fade(fire, () => { wash(deep ? ['#160f2c', '#43203f', '#a2432f'] : ['#6b2a3a', '#d97a42', '#ffdf98'], -260, 210); lens(v, 0.28, () => ridge(202, 30, deep ? '#5c2a38' : '#a85c48', 0.011, 1)); lens(v, 0.45, () => ridge(212, 17, deep ? '#441f30' : '#8f4a40', 0.017, 4)); }); lens(v, 1, () => { flat(228, S_mix('#cfa574', deep ? '#8a4a38' : '#c47c4c', fire)); poly([[-1600, 250], [1900, 246], [1900, 1300], [-1600, 1300]], S_mix('#dcb684', deep ? '#a85f42' : '#d98f58', fire)); for (let n = 0; n < 24; n++) { const x = -300 + RN[n + 9] * 1000, y = 238 + RN[n + 39] * 50; limb([[x, y], [x + 20, y - 1.4]], 'rgba(120,76,48,.28)', 2); } for (const [x, k] of [[-60, 0.7], [24, 0.36], [410, 0.6], [470, 0.4]]) rock(x, 242, k, '#b58c66', '#97714f'); }); };
  /** 一簇火舌，不带光晕（一次画很多簇时光晕叠起来会糊成一片）；底中点 (x, y) */
  const flame = (x, y, w, h, now, tilt = 0) => { if (h < 1) return; for (const [q, c] of [[1, '#e2522a'], [0.68, '#f79a38'], [0.36, '#ffe7a6']]) for (let n = 0; n < 3; n++) { const u = n - 1, hh = h * q * (n === 1 ? 1 : 0.68) * (0.8 + 0.2 * Math.sin(now * (7 + n) + x + n * 2)), bx = x + u * w * 0.3, r = w * 0.24 * (0.5 + q * 0.5), tx = bx + tilt * hh + Math.sin(now * 5 + n + x) * 3; g.beginPath(); g.moveTo(bx - r, y); g.quadraticCurveTo(bx - r * 1.5, y - hh * 0.45, tx, y - hh); g.quadraticCurveTo(bx + r * 1.7, y - hh * 0.4, bx + r, y); g.quadraticCurveTo(bx, y + r * 0.7, bx - r, y); g.fillStyle = c; g.fill(); } };
  /** 火的战车和火的马，往右；(x, y) 车轮着地处 */
  const fiery = (x, y, k, now) => { glow(x + 44 * k, y - 44 * k, 150 * k, 0.6, '255,150,70'); put(x, y, k, () => { for (const [a, b, w, h] of [[-34, -26, 22, 44], [-16, -38, 24, 52], [34, -38, 18, 30], [58, -46, 20, 38]]) flame(a, b, w, h, now + a, -0.5); }); G.chariot(x, y, k, now, { c: '#d8482a', d: '#ffe19a', horse: '#ffb04a' }); put(x, y, k, () => { for (const [a, b, w, h] of [[102, -66, 16, 30], [110, -76, 16, 34], [72, -50, 16, 22], [44, -44, 14, 20], [-20, -20, 18, 22], [8, -20, 18, 20]]) flame(a, b, w, h, now + a, -0.7); for (const a of [62, 70, 98, 106]) flame(a, 2, 9, 12, now + a, -0.4); }); };
  const S_mix = (a, b, u) => G.blend(a, b, u);
  const plain = ({ s, now, p, B }) => {
    const v = cam(p, now), m = B.p.m, turn = m === 0 ? ramp(s, 1.2, 1.4) : 1;
    plainBg(v, now, 0);
    lens(v, 1, () => { const w = m === 0 ? ramp(s, 0, 1.2) : 1; elijah(lerp(240, 258, w), 258, { face: turn > 0.5 ? -1 : 1, step: w < 1 ? now * 5 : null, breath: br(now), h1: m === 1 ? [26, -58 + Math.sin(now * 1.7) * 2] : m === 3 ? [18, -118] : undefined, nod: m === 3 ? -0.2 : 0.04 }); elisha(lerp(140, 156, w), 259, { step: w < 1 ? now * 5 + 1 : null, breath: br(now, 1), nod: m === 2 ? 0.16 : m === 3 ? -0.2 : 0.06, h1: m === 2 ? [18, -70] : undefined, h2: m === 2 ? [14, -68] : undefined }); });
  };
  const storm = ({ s, now, p, B }) => {
    const v = cam(p, now), m = B.p.m, fire = m <= 5 ? 0 : m === 6 ? ramp(s, 0.2, 1.4) : 1; if (m === 7) v.cx += Math.sin(now * 31) * 1.2; plainBg(v, now, fire, m >= 7);
    if (m === 6) lens(v, 0.4, () => { glow(200, -10, 330, 0.85 * fire, '255,240,196'); });
    lens(v, 1, () => {
      const X = 318, Y0 = 254, ex = 330;
      if (m === 4 || m === 5) { const x = m === 4 ? lerp(-26, 8, cl(s / 7)) : 8, st = m === 4 ? now * 4.6 : null; elijah(228 + x, 258, { face: 1, step: st, h1: [18, -56], wind: m === 5 ? 8 : 0 }); elisha(156 + x, 259, { step: st === null ? null : st + 1, nod: -0.04 }); if (m === 5) for (let n = 0; n < 14; n++) { const a = -now * 4 + n * 1.3, w = 26 + (n % 5) * 16, cx = 200, y = 260 - (n % 4) * 5, q = []; for (let j = 0; j < 6; j++) q.push([cx + Math.cos(a + j * 0.2) * w, y + Math.sin(a + j * 0.2) * w * 0.16]); limb(q, `rgba(255,240,206,${0.6 * ramp(s, 0, 1.6)})`, 2.4); } }
      if (m === 6) { elijah(236, 258, { wind: 10, nod: -0.24 }); elisha(164, 259, { lean: -0.12, nod: -0.1, h1: [16, -98] }); grit(now, 0.7 * fire); }
      if (m === 7 || m === 8) {
        const u = m === 7 ? ramp(s, 0, 2.6) : 1, cx = lerp(-460, 184, u), gap = ramp(u, 0.7, 1); elijah(lerp(236, ex, gap), 257, { wind: 12, nod: -0.2, h1: [12, -50] }); if (m === 8) { whirl(X, Y0, 260, now, 0.35 * ramp(s, 1, 4), 0); }
        for (let n = 0; n < 6; n++) { const x = lerp(cx - 60, 120 + n * 34, gap); if (u > 0.5) flame(x, 254, 34, (40 + RN[n] * 34) * gap, now + n); } fiery(cx, 264 - (m === 8 ? Math.abs(Math.sin(now * 4)) * 3 : 0), 1.05, now);
        elisha(lerp(164, 66, gap), 262, { lean: m === 8 ? 0.26 : -0.16, h1: m === 8 ? [40, -84 + Math.sin(now * 5) * 2] : [20, -92], h2: m === 8 ? [30, -78] : undefined, nod: m === 8 ? -0.1 : 0 }); grit(now, 0.8);
      }
      if (m === 10 || m === 11 || m === 13) {
        const g0 = m === 10 ? ramp(s, 0, 2) : 1, u = m === 10 ? ramp(s, 2, 9) * 0.45 : m === 11 ? 0.5 : lerp(0.5, 0.68, cl(s / 8)), y = lerp(256, -230, u), k = lerp(1, 0.46, u), xx = X + Math.sin(now * 1.4) * 12 * u; glow(xx, y - 50 * k, 120, 0.6 * g0); funnel(X, Y0, 560 * g0, now, 0.8); whirl(X, Y0, 560 * g0, now, 1, 0);
        if (m === 10) for (let n = 0; n < 5; n++) flame(150 + n * 24, 255, 26, 30 * (1 - ramp(s, 0, 2.6)), now + n);
        fiery(X - 150 * k - 30, y + 30, 0.7 * k + 0.12, now); elijah(xx, y, { k, face: 1, wind: 14 + Math.sin(now * 7) * 6, nod: -0.24, h1: [16, -112], h2: [-14, -108] }); whirl(X, Y0, 560 * g0, now, 0.9, 1);
        if (m === 13) elisha(84, 262, { lean: -0.12, nod: -0.34, h1: [24, -124], h2: [10, -126] }); else elisha(82, 262, { lean: -0.05, nod: -0.3, h1: [12, -46], step: null }); grit(now, m === 11 ? 1 : 0.7);
      }
    });
  };
  const after = ({ s, now, p, B }) => {
    const v = cam(p, now), m = B.p.m, u = m === 9 ? cl(s / 5) : 1; plainBg(v, now, m === 9 ? 1 - ramp(s, 3, 7.5) : 0, m === 9);
    lens(v, 1, () => {
      if (m === 9 && u < 1) { const y = lerp(-90, -250, u), x = lerp(300, 262, u); glow(x, y, lerp(90, 26, u), 1 - u * 0.5); fade(1 - u, () => whirl(300, 30, 330, now, 0.5 * (1 - u), 1)); fade(cl((1 - u) * 6), () => elijah(x, y + 20, { k: lerp(0.42, 0.08, u), h1: [16, -112] })); oval(x, y + 6, 2.4 * (1 - u) + 1, 2.4 * (1 - u) + 1, '#fff3cc'); }
      if (m === 9) elisha(140, 260, { lean: -0.05, nod: -0.34, h1: [lerp(24, 8, ramp(s, 4, 6)), lerp(-122, -44, ramp(s, 4, 6))], breath: br(now) });
      if (m === 14) { const t = ramp(s, 0.8, 1.8); elisha(132, 260, { nod: 0.4, breath: br(now), h1: [lerp(8, 19, t), lerp(-74, -56, t)], h2: [lerp(3, -17, t), lerp(-74, -56, t)] }); if (t > 0.02) { poly([[129, 180], [135, 181], [135 + 7 * t, 200], [133 + 6 * t, 212], [132 + 4 * t, 224], [131 - 3 * t, 212], [131 - 6 * t, 198]], '#a56b45'); poly([[135, 181], [140 + 5 * t, 184], [148 + 6 * t, 204], [143 + 7 * t, 214], [136 + 7 * t, 200]], '#5f7a4c'); poly([[129, 180], [124 - 4 * t, 184], [118 - 5 * t, 202], [122 - 6 * t, 213], [130 - 6 * t, 198]], '#5f7a4c'); oval(151, 204, 4, 4, '#a56b45'); oval(115, 204, 4, 4, '#a56b45'); } }
      if (m === 15) { elisha(132, 260, { nod: s < 2.6 ? -0.2 : 0.3, breath: br(now), h1: [10, -42] }); const t = cl(s / 2.8); if (t < 1) put(262 + Math.sin(s * 3) * 26 * (1 - t), lerp(-70, 252, t * (0.6 + 0.4 * t)), 1, () => { const w = Math.sin(s * 5) * 6; poly([[-44, -10 + w], [-20, -20 - w * 0.6], [4, -10 + w * 0.5], [26, -20 - w], [46, -8 + w * 0.5], [38, 14 + w], [16, 8 - w * 0.6], [-6, 20 + w * 0.4], [-32, 12 - w]], '#7a5c40'); for (const a of [-20, 4, 26]) poly([[a, -16], [a + 6, -10], [a + 2, 12], [a - 6, 12]], CLOAK2); limb([[-32, 12 - w], [-6, 20 + w * 0.4], [16, 8 - w * 0.6], [38, 14 + w]], '#b89468', 2.4); for (const [a, b] of [[-32, 12 - w], [-19, 16], [-6, 20 + w * 0.4], [5, 14], [16, 8 - w * 0.6], [27, 11], [38, 14 + w]]) limb([[a, b], [a + 1, b + 6]], '#b89468', 1.4); }, Math.sin(s * 3.4) * 0.35); else laid(262, 258, 1); }
      if (m === 16) { elisha(232, 260, { nod: 0.46, breath: br(now), h1: [17, -62], h2: [13, -56] }); heap(248, 201 + Math.sin(now * 1.3) * 0.5, 1.15); }
      if (m === 12) { for (let n = 0; n < 24; n++) for (const [dy, o] of [[0, 0], [15, 11]]) { const x = -260 + n * 34 + o; oval(x, 268 + dy + (n % 2) * 5, 6.4, 2.6, 'rgba(120,72,44,.55)'); } const x = lerp(300, 200, cl(s / 7)); elisha(x, 262, { face: -1, step: now * 4, nod: 0.36, h1: [17, -58], h2: [13, -52] }); heap(x - 15, 205, 1.05); }
    });
  };
  /** 耶利哥那一岸 */
  const shore = ({ s, now, p, B }) => {
    const v = cam(p, now), m = B.p.m; riverBg(v, now, 0, 2);
    lens(v, 1, () => {
      wear('elisha', 252, 260, { face: -1, breath: br(now), h1: m ? [14, -46] : undefined }); for (let r = 0; r < 2; r++) for (let n = 0; n < 9; n++) if (!m) person(PRO[(n + r) % 4], -70 + n * 21 - r * 8, 246 + r * 5, { k: 0.72, breath: br(now, n) });
      if (!m) [[172, 0], [136, 3], [100, 1]].forEach(([x, i], n) => person(PRO[i], x, 262 + n, { h1: n === 0 ? [36, -84] : [20, -60], lean: 0.08, breath: br(now, n) }));
      if (m) { const u = ramp(s, 0.2, 1.6); [[178, 0, 266], [112, 3, 270], [48, 1, 266], [-14, 2, 270], [80, 1, 254], [18, 0, 254], [-44, 3, 254], [146, 2, 254]].sort((a, b) => a[2] - b[2]).forEach(([x, i, y]) => { if (u < 0.5) person(PRO[i], x, y, { lean: 0.8 * u * 2, nod: 0.4 }); else bowing(PRO[i], x, y, 1, now); }); }
    });
  };
  const search = ({ s, now, p }) => {
    const v = cam(p, now), time = s < 3 ? 'day' : s < 6 ? 'dusk' : 'night', d = time === 'day' ? 1 : time === 'dusk' ? 0.7 : 0.4, sh = (c) => G.tone(time)(c); sky(time, v, now, { sun: time === 'day' ? [330, 40, 14] : time === 'dusk' ? [80, 110, 18] : [300, 24, 10], hills: time === 'day' ? ['#a9a08a', '#93866c'] : time === 'dusk' ? ['#7f4d68', '#64405f'] : ['#28305a', '#20274b'], y: 150 }); void d;
    const Y = (r) => (x) => [182, 218, 262][r] - [40, 30, 14][r] * Math.sin(x * [0.013, 0.016, 0.02][r] + [0.6, 2.6, 5][r]) - [9, 7, 4][r] * Math.sin(x * 0.05 + r);
    lens(v, 1, () => { for (let r = 0; r < 3; r++) { const f = Y(r), q = [[-1500, 1300]]; for (let x = -1500; x <= 1900; x += 14) q.push([x, f(x)]); q.push([1900, 1300]); poly(q, sh(['#b59a74', '#c4a878', '#d2b684'][r])); for (let n = 0; n < 12; n++) { const x = -200 + RN[n + r * 20] * 820; rock(x, f(x) + 14 + RN[n + 60] * 14, 0.3 + r * 0.1, sh('#a08868'), sh('#83694f')); } for (let n = 0; n < 7; n++) { const x = -110 + n * 88 + RN[n + r * 9] * 30 + (s % 3) * 8 * (n % 2 ? 1 : -1), y = f(x) + 3, k = [0.26, 0.36, 0.5][r]; person(PRO[(n + r) % 4], x, y, { k, face: n % 2 ? 1 : -1, step: now * 5 + n, h1: n % 3 === 0 ? [18, -98] : undefined }); if (time === 'night') { glow(x + (n % 2 ? 8 : -8), y - 58 * k, 40 * k + 10, 0.9, '255,190,110'); oval(x + (n % 2 ? 8 : -8), y - 58 * k, 2.4, 3.4, '#ffe3a0'); } } } });
  };
  /** 水的源头 */
  const spring = ({ s, now, p, B }) => {
    const v = cam(p, now), m = B.p.m, clear = m === 0 ? 0 : m === 1 ? ramp(s, 1.2, 5) : 1, W = G.blend('#7d7a4c', '#5fb0c8', clear), W2 = G.blend('#97925c', '#bfe6ea', clear); sky('day', v, now, { sun: [80, 40, 15], hills: ['#c0a88e', '#ab8c6c'], y: 208 });
    lens(v, 0.7, () => { for (let n = 0; n < 6; n++) G.block(-20 + n * 24, 224 - (n % 2) * 4, 0.6); for (let n = 0; n < 5; n++) palm(-44 + n * 34, 230, 0.46, now + n); });
    lens(v, 1, () => {
      flat(232, '#c9a676'); poly([[296, 252], [286, 196], [304, 150], [342, 128], [392, 118], [460, 96], [1900, 60], [1900, 1300], [296, 1300]], '#a88868'); poly([[342, 128], [392, 118], [380, 190], [346, 206], [330, 170]], '#c0a07c'); poly([[286, 196], [304, 150], [322, 180], [318, 228], [296, 240]], '#8f7156');
      poly([[312, 196], [330, 192], [338, 206], [326, 218], [310, 214]], '#4a3a34'); for (let n = 0; n < 5; n++) limb([[316 + n * 3.6, 206], [306 + n * 3 + Math.sin(now * 6 + n) * 1.6, 224], [292 + n * 4, 246]], n % 2 ? W2 : W, 4); oval(246, 252, 74, 13, '#9c7c56'); oval(246, 250, 68, 10.6, W); for (let n = 0; n < 7; n++) { const x = 196 + n * 15 + Math.sin(now * 1.4 + n) * 5; limb([[x, 246 + (n % 3) * 4], [x + 14, 246 + (n % 3) * 4]], W2, 1.8); }
      poly([[186, 254], [250, 262], [120, 420], [40, 420]], W); for (let n = 0; n < 7; n++) bush(20 + n * 22 + (n > 4 ? 220 : 0), 240 + (n % 2) * 26, 0.6, G.blend('#a08a5c', '#6f9a55', clear));
      if (m === 0) { const t = ramp(s, 1, 2.2); wear('elisha', 172, 262, { breath: br(now), lean: 0.2 * t, h1: [lerp(24, 36, t), lerp(-54, -60, t)], h2: [lerp(20, 30, t), -52] }); bowl(172 + lerp(27, 42, t), 262 - lerp(56, 58, t), 0.9, t < 0.9, 0.9 * t); if (t > 0.5) for (let n = 0; n < 30; n++) { const u = wrap(RN[n] + s * 0.9); if (s > 5.6 && u < 0.5) continue; oval(228 + RN[n + 30] * 18 + u * 6, 206 + u * 42, 1.7, 1.7, '#fbfbf6'); } person('elder', 86, 264, { breath: br(now), nod: 0.1 }); person('man2', 52, 266, { breath: br(now, 2), h1: [15, -80] }); }
      if (m === 1) { wear('elisha', 166, 262, { breath: br(now), h1: [30, -82] }); glow(246, 248, 90, 0.5 * clear, '220,246,250'); person('elder', 104, 264, { breath: br(now) }); person('man2', 70, 266, { breath: br(now, 2) }); person('woman', 36, 265, { breath: br(now, 1) }); person('child', 12, 266, { k: 0.66 }); }
      if (m === 2) { const u = ramp(s, 2.6, 3.6), h = [lerp(17, 30, u), lerp(-80, -58, u)]; person('woman', 214, 266, { breath: br(now), nod: 0.1 * (1 - u), h1: h, h2: [h[0] - 4, h[1] + 4] }); bowl(214 + h[0] + 5, 266 + h[1], 0.6, 0, -0.5 * (1 - u)); person('child', 274, 267, { k: 0.68, face: -1, h1: u > 0.5 ? [28, -84] : [8, -46], nod: -0.12 }); wear('elisha', 128, 263, { breath: br(now) }); }
    });
  };
  // ── 最后的路 ──
  const up = ({ s, now, p, B }) => {
    const v = cam(p, now), q = B.p.m, m = q === 1 ? 1 : 0, dim = q === 3 ? 0.3 * ramp(s, 0.4, 3) : q === 4 ? 0.3 : 0; G.hills(v, now, { time: m ? 'dusk' : 'day', dry: m ? 0.3 : 0.6, village: 1 });
    lens(v, 1, () => { if (!m) for (let n = 0; n < 9; n++) S.tree(300 + n * 30 + (q === 3 ? Math.sin(now * 9 + n * 1.7) * 3 * ramp(s, 0.4, 1.4) * (1 - ramp(s, 5, 7)) : 0), 232 + (n % 2) * 7, 0.7 + RN[n] * 0.3, '#46654a', '#38533d'); poly([[-1600, 256], [1900, 248], [1900, 264], [-1600, 280]], m ? '#b07c62' : '#dcc08a'); const x = m ? lerp(214, 180, cl(s / 9)) : q ? 178 : lerp(120, 178, cl(s / 7)), f = m || q === 2 || q === 3 ? -1 : 1; if (dim) { g.fillStyle = `rgba(34,30,70,${dim})`; g.fillRect(-1700, -1000, 4000, 2600); } wear('elisha', x, 262, { face: f, step: q > 1 ? null : now * 4.4, breath: br(now), nod: q === 4 ? 0.3 : 0.04, h1: [18, -48] }); limb([[x + 18 * f, 264], [x + 18 * f, 170]], WOOD, 3); });
  };
  const carmel = ({ now, p }) => {
    const v = cam(p, now); sky('day', v, now, { sun: [70, 50, 16], hills: null }); lens(v, 0.3, () => { box(-1600, 176, 3600, 300, '#4f93ad'); for (let n = 0; n < 40; n++) { const x = -400 + RN[n] * 1300, y = 180 + RN[n + 40] * 46; limb([[x + Math.sin(now * 0.7 + n) * 6, y], [x + 24 + Math.sin(now * 0.7 + n) * 6, y]], 'rgba(220,240,240,.5)', 1.8); } });
    lens(v, 1, () => { poly([[-1500, 1300], [-1500, 420], [-60, 300], [40, 262], [130, 240], [320, 236], [520, 226], [1900, 160], [1900, 1300]], '#8f9f62'); poly([[-1500, 1300], [-1500, 450], [-40, 326], [70, 276], [180, 260], [1900, 236], [1900, 1300]], '#a5b071'); for (const [x, k] of [[430, 1.05], [482, 0.9]]) S.tree(x, 238, k, '#5f8054', '#4a6844'); for (let n = 0; n < 20; n++) bush(60 + RN[n] * 420, 262 + RN[n + 20] * 40, 0.2 + RN[n + 40] * 0.3, '#7d9054'); oval(292, 252, 58, 8, 'rgba(50,34,34,.45)'); for (const [u, w, a, b, c] of [[-34, -13, 22, 14, '#6f6460'], [-10, -14, 22, 14, '#84786f'], [14, -13, 22, 13, '#6a5f5c'], [-24, -26, 24, 13, '#8a7d73'], [3, -26, 22, 13, '#6f6460'], [40, -8, 16, 10, '#84786f'], [-54, -7, 16, 9, '#6a5f5c']]) box(292 + u, 254 + w, a, b, c, 4); wear('elisha', 190, 256, { breath: br(now), wind: 6 + Math.sin(now * 2) * 3, h1: [18, -58] }); limb([[208, 258], [208, 158]], WOOD, 3); });
  };
  return { walk, walkOn: walk, walkLast: walk, plow, halt, halt2: halt, halt3: halt, town, town2: town, townAsk: town, townBack: town, townFolk: town, down, watch, river, riverBack: river, between, betweenBack: between, plain, storm, after, prints: after, shore, search, spring, up, home: up, carmel };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
