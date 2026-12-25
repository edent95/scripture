// 《撒母耳记上》第 20 章，「讲成故事」的写法：约拿单不信父亲真要杀大卫；一个空着的座位，一支投过来的矛；天亮以后，他只能用一支射过头的箭告诉朋友：走。
// 镜头：p 里的 cx、cy、z。人物长相在 bible-stage.js 的 FOLK，这里只加捡箭的童子。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';

/** 扫罗比别人高一头：身量统一是常人的 1.2 倍；手和座位留在原来的地方，拿着的矛才对得上。远景里另给 big */
const tall = (S) => { const { person } = S; S.person = (who, x, y, { big, ...o } = {}) => { const k = o.k ?? 1, K = big ?? (k >= 1 && k < 1.2 ? 1.2 : k); if (!/^saul/.test(who) || K === k) return person(who, x, y, o); const r = k / K, q = (h) => h && [h[0] * r, h[1] * r]; person(who, x, y, { ...o, k: K, h1: q(o.h1), h2: q(o.h2), seat: (o.seat ?? 14) * r }); }; return S; };

const MORE = { boy: { ...FOLK.child, top: '#8fb27a', cloth: '#d8c79a', shade: '#b5a475', sash: '#5a7a4a', gown: 0 }, guest: { ...FOLK.brother2 }, guest2: { ...FOLK.man2 } };
const WOOD = '#8a5a34', WOOD2 = '#6b4530', GRASS = '#8fa565', GRASS2 = '#7a9152';

const PORCH = { cx: 230, cy: 150, z: 1, dx: 236, jx: 178, pant: 0, plead: 0, shake: 0, touch: 0, only: 0 };
const ROOM = { cx: 200, cy: 150, z: 1, talk: 0, jt: 0, give: 0, pass: 0 };
const FIELD = { cx: 200, cy: 150, z: 1, jx: 176, dx: 226, vow: 0, clasp: 0, dusk: 0 };
const STONE = { cx: 230, cy: 150, z: 1, jx: 150, dx: 196, point: 0 };
const HALL = { cx: 200, cy: 150, z: 1, js: 0, jx: 338, jt: 0, st: 0, hit: 0, up: 0, day: 0, fly: 0, sit2: 1 };
const SHOOT = { cx: 100, cy: 150, z: 1, bx: 86, pull: 0, up: 0, fly: 0, hear: 0, got: 0, gone: 0, call: 0 };
const START = {
  porch: { ...PORCH, dx: 470 }, porchB: PORCH, porchC: { ...PORCH, only: 1, plead: 1 },
  wall: { cx: 200, cy: 140, z: 1 }, oath: { cx: 200, cy: 150, z: 0.9, up: 0 }, edge: { cx: 190, cy: 130, z: 0.9 },
  room: ROOM, roomB: ROOM, beth: { cx: 200, cy: 150, z: 0.85 },
  field: { ...FIELD, jx: 60, dx: 104 }, fieldB: { ...FIELD, dusk: 1 }, home: { cx: 210, cy: 150, z: 0.95 },
  stone: STONE, stoneB: STONE, plan: { cx: 200, cy: 150, z: 0.8, n: 0, boy: 0, near: 0, far: 0 },
  hide: { cx: 230, cy: 140, z: 0.8 },
  hall: HALL, hallB: { ...HALL, js: 1, st: 1, jt: 0 },
  walk: { cx: 200, cy: 150, z: 0.85, x: 120 }, shoot: SHOOT,
  part: { cx: 220, cy: 150, z: 0.95, rise: 0, bow: 0, hug: 0, jx: 110, hand: 0 },
  away: { cx: 200, cy: 150, z: 1, go: 0, jgo: 0 },
};
export const BEATS = chain(START, [
  ['大卫一路跑来', 'porch', 6, { cx: 222, cy: 150, z: 1.05, dx: 224, pant: 1 }],
  ['他竟要夺我的命', 'wall', 6, { cx: 214, cy: 132, z: 1.4 }],
  ['约拿单还是摇头', 'porchB', 6, { cx: 190, cy: 160, z: 2.2, shake: 1 }],
  ['父亲还当着他的面起过誓', 'oath', 7, { cx: 200, cy: 152, z: 1.3, up: 1 }],
  ['大卫也起了誓', 'porchB', 6, { cx: 214, cy: 154, z: 1.35, plead: 0.6, shake: 0 }],
  ['我和死亡之间只差一步', 'edge', 7, { cx: 212, cy: 178, z: 1.7 }],
  ['约拿单不摇头了', 'porchB', 7, { cx: 206, cy: 160, z: 1.75, touch: 1, shake: 0 }],
  ['大卫已经想好了一个办法', 'room', 7, { cx: 200, cy: 158, z: 1.15, talk: 1 }],
  ['大卫回老家伯利恒去了', 'beth', 7, { cx: 210, cy: 158, z: 1.2 }],
  ['他若大发烈怒', 'roomB', 7, { cx: 206, cy: 168, z: 1.5, talk: 0.6 }],
  ['你自己杀了我吧', 'roomB', 7, { cx: 232, cy: 176, z: 2.3, talk: 0, give: 1 }],
  ['门外有脚步声走过去', 'roomB', 7, { cx: 172, cy: 168, z: 1.95, jt: 1, give: 0, cx: 248, cy: 142, z: 1.25, jt: 0, pass: 1 }],
  ['我们到田野去', 'field', 6, { cx: 196, cy: 152, z: 1.15, jx: 176, dx: 220 }],
  ['田野里没有别人', 'field', 6, { cx: 200, cy: 120, z: 0.62 }],
  ['约拿单请耶和华作证', 'field', 6, { cx: 190, cy: 152, z: 1.6, vow: 1 }],
  ['向这个逃命的人求了一件事', 'field', 6, { cx: 200, cy: 166, z: 1.5, vow: 0, clasp: 1 }],
  ['不可从我家断绝你的慈爱', 'home', 8, { cx: 226, cy: 176, z: 1.6 }],
  ['约拿单和大卫的家立了约', 'fieldB', 6, { cx: 200, cy: 180, z: 2.8, clasp: 1 }],
  ['人家会注意到你不在', 'stone', 5, { cx: 186, cy: 160, z: 1.6, point: 0.4 }],
  ['田边有一块大石头', 'stone', 7, { cx: 272, cy: 158, z: 1.05, point: 1, jx: 178, dx: 222 }],
  ['射三支箭，像是在射靶子', 'plan', 7, { cx: 210, cy: 156, z: 0.95, n: 3 }],
  ['会有一个童子跟来捡箭', 'plan', 6, { cx: 140, cy: 180, z: 1.6, boy: 1 }],
  ['箭在你这一边', 'plan', 7, { cx: 252, cy: 172, z: 1.35, near: 1 }],
  ['箭在你前面」，那就快走', 'plan', 8, { cx: 330, cy: 164, z: 0.95, near: 0, far: 1 }],
  ['直到永远。」约拿单说完', 'stoneB', 7, { cx: 250, cy: 160, z: 1.2, jx: 176, dx: 214, cx: 200, cy: 146, z: 0.85, jx: -140, dx: 262 }],
  ['初一到了', 'hide', 7, { cx: 236, cy: 164, z: 1.35 }],
  ['扫罗坐在靠墙的位子上', 'hall', 7, { cx: 200, cy: 148, z: 0.86 }],
  ['有一个位子空着', 'hall', 5, { cx: 232, cy: 178, z: 2.3 }],
  ['扫罗看见了，什么也没说', 'hall', 7, { cx: 84, cy: 160, z: 2.0, js: 1 }],
  ['约拿单想，也许真的没有事', 'hall', 6, { cx: 316, cy: 170, z: 1.9 }],
  ['到了初二', 'hall', 5, { cx: 224, cy: 164, z: 1.25, day: 1 }],
  ['昨天、今天都没有来吃饭', 'hall', 7, { cx: 110, cy: 160, z: 1.7, st: 1 }],
  ['约拿单照着说好的话回答', 'hall', 6, { cx: 296, cy: 166, z: 1.75, st: 0, jt: 1 }],
  ['他看着父亲的脸，等着', 'hall', 6, { cx: 196, cy: 156, z: 1.05, jt: 0 }],
  ['杯子倒了', 'hall', 6, { cx: 116, cy: 170, z: 1.8, hit: 1 }],
  ['你和你的王位就一天站不稳', 'hall', 7, { cx: 98, cy: 140, z: 1.5, hit: 1, up: 1, st: 1 }],
  ['他为什么要被处死', 'hall', 6, { cx: 306, cy: 148, z: 1.55, js: 0, jt: 1, st: 0 }],
  ['大卫也是这样问的', 'porchC', 6, { cx: 226, cy: 158, z: 1.8, plead: 1 }],
  ['朝自己的儿子投了过去', 'hallB', 6, { cx: 226, cy: 146, z: 0.98, js: 0, up: 1, hit: 1, st: 0, fly: 1, day: 1 }],
  ['矛没有刺中', 'hallB', 7, { cx: 362, cy: 146, z: 1.9 }],
  ['怒气冲冲地走了出去', 'hallB', 6, { cx: 360, cy: 152, z: 1.1, jx: 600 }],
  ['桌边空了两个位子', 'hallB', 6, { cx: 246, cy: 164, z: 1.0, jx: 700, up: 0, hit: 0 }],
  ['约拿单拿着弓出了城', 'walk', 7, { cx: 214, cy: 158, z: 1.2, x: 230 }],
  ['童子跑了出去', 'shoot', 6, { cx: 262, cy: 160, z: 1.15, cx: 120, cy: 162, z: 1.25, bx: 170 }],
  ['约拿单拉开弓', 'shoot', 7, { cx: 66, cy: 158, z: 2.1, pull: 1, up: 1, bx: 330 }],
  ['箭从童子头上飞过去', 'shoot', 7, { cx: 520, cy: 164, z: 1.0, fly: 1, pull: 0, bx: 420 }],
  ['他在童子身后喊', 'shoot', 5, { cx: 62, cy: 152, z: 1.7, call: 1 }],
  ['石头后面，大卫听见了', 'shoot', 7, { cx: 300, cy: 178, z: 2.2, call: 0, hear: 1 }],
  ['童子听了，跑得更快', 'shoot', 6, { cx: 560, cy: 178, z: 1.5, bx: 586, call: 1 }],
  ['他把箭捡起来，抱着跑回', 'shoot', 7, { cx: 130, cy: 164, z: 1.2, bx: 102, got: 1, call: 0 }],
  ['约拿单把弓和箭都交给他', 'shoot', 6, { cx: 62, cy: 184, z: 2.1, got: 2 }],
  ['童子的背影越来越小', 'shoot', 6, { cx: 0, cy: 156, z: 1.05, bx: -110, gone: 1, got: 2 }],
  ['大卫从石头南边站了起来', 'part', 8, { cx: 236, cy: 178, z: 1.5, rise: 1, bow: 1 }],
  ['约拿单走过去，把他拉了起来', 'part', 8, { cx: 236, cy: 160, z: 1.9, bow: 0, hug: 1, jx: 226 }],
  ['他们两个人起过誓', 'part', 6, { cx: 236, cy: 156, z: 1.5, hug: 0, jx: 214, hand: 1 }],
  ['大卫没有地方可回', 'away', 7, { cx: 200, cy: 146, z: 0.95, jgo: 1 }],
  ['他身上没有剑', 'away', 8, { cx: 286, cy: 156, z: 1.35, jgo: 1, go: 1 }],
]);

const sets = (K) => {
  const { g } = K, S = tall(bibleStage(K, MORE)), { poly, limb, box, oval, glow, fade, put, wash, lens, person, oil, tree, cam, flat, sky, house, jar, bush, rock, heldBow, blaze } = S;
  const br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5, moving = (a, b) => Math.abs(a - b) > 2.5;
  /** 矛：中点 (x, y)，枪头朝右，rot 转 */
  const spear = (x, y, len, rot = 0) => put(x, y, 1, () => { limb([[-len / 2, 0], [len / 2, 0]], '#7a5030', 3); poly([[len / 2 - 2, -4], [len / 2 + 17, 0], [len / 2 - 2, 4]], '#d5dadb'); limb([[len / 2 - 4, 0], [len / 2 + 1, 0]], '#c9a04a', 5); limb([[-7, 0], [7, 0]], '#c9a04a', 4.2); }, rot);
  /** 箭：箭头在 (x, y)，朝右 */
  const arrow = (x, y, rot = 0, k = 1) => put(x, y, k, () => { limb([[-34, 0], [0, 0]], '#8a6a44', 2); poly([[-3, -3], [6, 0], [-3, 3]], '#cfd6da'); poly([[-35, 0], [-41, -5], [-33, -5], [-27, 0]], '#c2413c'); poly([[-35, 0], [-41, 5], [-33, 5], [-27, 0]], '#e9dcc0'); }, rot);
  const grass = (y0, now, c = '#a7bb78', n0 = 90) => { for (let n = 0; n < n0; n++) { const x = -420 + RN[n] * 1500, y = y0 + RN[n + 90] * 60, w = Math.sin(now * 1.4 + x * 0.02) * 3; limb([[x, y], [x + w, y - 9 - RN[n + 180] * 6]], n % 3 ? c : '#6d8449', 1.8); } };
  /** 那块叫以色的大石头，底边中点 (x, y) */
  const ezel = (x, y, k = 1, c = '#a4978a', d = '#80746c') => put(x, y, k, () => { oval(6, 1, 74, 8, 'rgba(50,50,40,.22)'); poly([[-58, 0], [-62, -34], [-46, -72], [-16, -92], [20, -88], [48, -62], [60, -26], [58, 0]], c); poly([[14, 0], [8, -50], [20, -88], [48, -62], [60, -26], [58, 0]], d); poly([[-46, -72], [-16, -92], [20, -88], [2, -76], [-30, -62]], '#bdb1a2'); limb([[-40, -30], [-22, -26], [-14, -10]], d, 2); });
  const city = (x, y, k) => put(x, y, k, () => { for (const [u, w, h] of [[-86, 34, 50], [-46, 40, 66], [0, 46, 84], [44, 38, 60], [80, 30, 46]]) { box(u - w / 2, -h, w, h, '#cdb088'); box(u - w / 2, -h - 5, w, 6, '#ab8c64'); box(u - 4, -h + 14, 7, 9, '#7a5a40'); } box(-112, -30, 224, 30, '#dcc198'); for (let n = 0; n < 14; n++) box(-112 + n * 16, -37, 9, 8, '#dcc198'); box(-10, -24, 20, 24, '#6b4a34'); });
  const meadow = (v, now, kind, y = 206, sun = [320, 60, 15]) => { sky(kind, v, now, { sun, hills: kind === 'dusk' ? ['#8a5a74', '#6d4a66'] : ['#9db59a', '#86a47c'], y: y - 8 }); };

  const porch = ({ s, now, p, B }) => {
    const v = cam(p, now); sky('day', v, now, { sun: [330, 50, 15], hills: ['#a9b095', '#94a27c'], y: 200 });
    lens(v, 0.6, () => { for (const [x, k] of [[330, 0.9], [392, 1.1], [450, 0.8], [520, 1]]) house(x, 214, k, 0, '#d2b88f', '#b2966d'); });
    lens(v, 1, () => {
      flat(224, '#d2b684'); box(-1500, 40, 1690, 190, '#d8bd92'); box(-1500, 32, 1700, 12, '#a98a60'); for (let n = 0; n < 40; n++) box(-500 + RN[n] * 670, 54 + RN[n + 50] * 160, 24, 5, 'rgba(110,76,46,.16)', 2);
      box(96, 96, 66, 134, '#7a5236', 4); box(102, 102, 54, 128, '#4a3428', 3); box(24, 104, 36, 38, '#5a4030', 3); box(-90, 104, 36, 38, '#5a4030', 3); poly([[176, 60], [250, 74], [250, 80], [176, 70]], '#b8574a'); limb([[246, 78], [246, 230]], WOOD2, 4); jar(70, 234, 0.95); jar(46, 236, 0.75, '#c98a4a'); bush(292, 232, 0.8);
      if (p.only < 0.5) { const sh = p.shake * Math.sin(now * 5) * 0.07 * (1 - ramp(s, 2.6, 4)); person('jonathan', p.jx, 236, { face: 1, breath: br(now), nod: 0.04 + sh, h1: [lerp(16, 34, Math.max(p.touch, p.shake * 0.55)), lerp(-42, -74, Math.max(p.touch, p.shake * 0.5))], h2: p.pant > 0.4 && p.plead < 0.4 ? [30, -62] : null }); }
      const run = moving(p.dx, B.p.dx), bent = p.pant * (1 - p.plead);
      person('david', p.dx, 236, { face: -1, step: run ? now * 9 : null, lean: run ? 0.24 : 0.36 * bent * (0.9 + 0.1 * Math.sin(now * 5)), breath: run ? 0 : br(now, 1) + bent * Math.sin(now * 5), nod: 0.05, h1: run ? [16, -52] : [lerp(18, 27, p.plead), lerp(-44, -58 - Math.sin(now * 2) * 2, p.plead)], h2: run ? [-10, -46] : p.plead > 0.05 ? [lerp(8, 24, p.plead), lerp(-42, -48, p.plead)] : null });
      if (run) for (let n = 0; n < 4; n++) oval(p.dx + 18 + n * 13, 236 - n * 2, 7 - n, 3.4, `rgba(235,214,170,${0.6 - n * 0.13})`);
    });
  };
  const room = ({ s, now, p }) => {
    const v = cam(p, now); wash(['#6b4c3c', '#8a644a', '#a37a58']);
    lens(v, 1, () => {
      box(-1600, 230, 3600, 700, '#5f4232'); for (let n = 0; n < 44; n++) box(-700 + RN[n] * 1700, -60 + RN[n + 40] * 270, 26, 4, 'rgba(60,38,26,.2)', 2); box(-1600, 40, 3600, 14, '#4f3628'); for (let k = -6; k < 10; k++) box(k * 140, -400, 18, 444, '#5a3e2e');
      // 窗外走过一个人
      box(268, 92, 74, 62, '#8fc0d4', 4); if (p.pass > 0.02 && p.pass <= 1) { g.save(); g.beginPath(); g.rect(268, 92, 74, 62); g.clip(); person('soldier', lerp(236, 376, (((now * 0.17) % 1) + 1) % 1), 206, { face: 1, step: now * 4.6, k: 1 }); limb([[lerp(252, 392, (((now * 0.17) % 1) + 1) % 1), 200], [lerp(252, 392, (((now * 0.17) % 1) + 1) % 1), 88]], '#7a5030', 3); g.restore(); } g.strokeStyle = '#4f3628'; g.lineWidth = 6; g.beginPath(); g.roundRect(268, 92, 74, 62, 4); g.stroke(); limb([[305, 94], [305, 152]], '#4f3628', 3);
      box(60, 132, 60, 6, '#4f3628', 2); jar(76, 132, 0.6); jar(102, 132, 0.5, '#c98a4a'); box(80, 231, 260, 7, '#8f4a3f', 3); for (let k = 0; k < 13; k++) limb([[88 + k * 20, 232], [88 + k * 20, 237]], '#e0b878', 2);
      glow(200, 190, 120, 0.42, '255,206,130'); box(182, 210, 38, 6, WOOD, 2); limb([[188, 214], [186, 236]], WOOD2, 4); limb([[214, 214], [216, 236]], WOOD2, 4); oil(200, 210, 0.85, now);
      const hush = p.pass > 0.3 ? 1 : 0;
      box(136, 222, 30, 14, WOOD2, 3); box(236, 222, 30, 14, WOOD2, 3);
      person('jonathan', 150, 236, { sit: 1, seat: 16, face: 1, lean: 0.06 + 0.12 * p.jt, nod: hush * -0.1, breath: br(now), h1: p.jt > 0.02 ? [lerp(17, 34, p.jt), lerp(-27, -50, p.jt)] : null });
      person('david', 252, 236, { sit: 1, seat: 16, face: hush ? 1 : -1, lean: 0.08 + 0.1 * p.talk, nod: 0.06 + 0.28 * p.give, breath: br(now, 1), h1: p.give > 0.02 ? [lerp(17, 36, p.give), lerp(-27, -36, p.give)] : p.talk > 0.02 ? [lerp(17, 31, p.talk), lerp(-27, -46 - Math.sin(now * 1.8) * 2, p.talk)] : null, h2: p.give > 0.02 ? [lerp(12, 34, p.give), lerp(-24, -31, p.give)] : null });
    });
  };
  const field = ({ s, now, p, B }) => {
    const v = cam(p, now), dusk = p.dusk > 0.5; meadow(v, now, dusk ? 'dusk' : 'day', 206, dusk ? [90, 130, 20] : [320, 50, 15]);
    lens(v, 0.6, () => city(-60, 206, 0.6)); lens(v, 0.8, () => { for (const [x, k] of [[330, 0.7], [380, 0.9], [-160, 0.8]]) tree(x, 212, k, dusk ? '#5a5f4a' : '#5f8a58', dusk ? '#474c3e' : '#4d7549'); });
    lens(v, 1, () => {
      flat(212, dusk ? '#8a8252' : GRASS); poly([[-1500, 236], [1900, 226], [1900, 1100], [-1500, 1100]], dusk ? '#776f47' : GRASS2); grass(228, now, dusk ? '#a39a60' : '#a7bb78');
      const w = moving(p.jx, B.p.jx), c = p.clasp, a = w ? 1 : 1;
      person('jonathan', p.jx, 240, { face: a, step: w ? now * 5.4 : null, breath: br(now), h1: c > 0.02 ? [lerp(6, 25, c), lerp(-40, -52, c)] : p.vow > 0.02 ? [lerp(6, 16, p.vow), lerp(-40, -108, p.vow)] : null, nod: p.vow * -0.12 });
      person('david', p.dx, 240, { face: w ? 1 : -1, step: w ? now * 5.4 + 1 : null, breath: br(now, 1), h1: c > 0.02 ? [lerp(6, 25, c), lerp(-40, -52, c)] : null, h2: c > 0.5 ? [22, -47] : null });
      grass(252, now, dusk ? '#a39a60' : '#b4c784', 40);
    });
  };
  const stone = ({ now, p, B }) => {
    const v = cam(p, now); meadow(v, now, 'dusk', 206, [110, 120, 20]);
    lens(v, 0.6, () => city(-90, 206, 0.6));
    lens(v, 1, () => {
      flat(212, '#93895a'); poly([[-1500, 236], [1900, 226], [1900, 1100], [-1500, 1100]], '#7f7850'); grass(228, now, '#aba268'); ezel(320, 238, 1.12, '#a88f8a', '#7f6a6c'); bush(398, 240, 0.8, '#76804e');
      const w = moving(p.jx, B.p.jx), back = p.jx < B.p.jx, dw = moving(p.dx, B.p.dx);
      person('jonathan', p.jx, 242, { face: w && !back ? -1 : 1, step: w ? now * 5 : null, breath: br(now), h1: p.point > 0.02 && !w ? [lerp(6, 37, p.point), lerp(-40, -66, p.point)] : null });
      person('david', p.dx, 244, { face: 1, step: dw ? now * 5 : null, breath: br(now, 1) }); grass(256, now, '#b9b074', 34);
    });
  };
  const hall = ({ s, now, p, B }) => {
    const v = cam(p, now); wash(['#4a5560', '#66727a', '#7d8885']);
    lens(v, 1, () => {
      box(-1600, 236, 3600, 700, '#54423f'); box(-1600, 236, 3600, 5, '#3f3130'); for (let r = 0; r < 6; r++) for (let n = -9; n < 18; n++) box(n * 62 + (r % 2) * 30, 44 + r * 32, 56, 27, 'rgba(255,240,214,.055)', 3); box(-1600, 22, 3600, 13, '#3d4650');
      for (const x of [-260, -110, 408, 560, 700]) { box(x - 15, 22, 30, 214, '#a08c74'); box(x - 21, 22, 42, 12, '#c2ab8a'); box(x - 21, 224, 42, 12, '#8a765f'); }
      poly([[6, 34], [112, 34], [108, 176], [10, 176]], '#7a2f4a'); for (let n = 0; n < 5; n++) limb([[18 + n * 21, 36], [19 + n * 20, 174]], '#64243b', 3); limb([[10, 176], [108, 176]], '#f0b451', 3);
      box(196, 74, 52, 48, p.day > 0.5 ? '#b5a08a' : '#1a2350', 4); if (p.day < 0.5) for (let n = 0; n < 6; n++) oval(202 + RN[n] * 40, 80 + RN[n + 9] * 34, 1, 1, '#f1ecd8'); g.strokeStyle = '#3d4650'; g.lineWidth = 6; g.beginPath(); g.roundRect(196, 74, 52, 48, 4); g.stroke();
      for (const x of [148, 300]) { limb([[x, 34], [x, 74]], '#3a2f2c', 1.6); oil(x, 86, 0.95, now); }
      // 扫罗靠墙坐着；矛立在手边
      const up = p.up, thrown = p.fly > 0.02;
      box(30, 212, 54, 26, '#6b4530', 3); box(26, 150, 10, 88, '#6b4530', 3); box(24, 146, 14, 8, '#f0b451', 2); box(28, 208, 58, 7, '#c2413c', 3);
      const T = thrown ? ramp(s, 0.5, 1.1) : 0, F = B.at.startsWith('朝自己') ? ramp(s, 1.1, 1.75) : thrown ? 1 : 0;
      if (!thrown) spear(100, 176, 128, -Math.PI / 2);
      const sh = p.hit > 0.02 && !thrown && up < 0.5 ? [lerp(17, 44, p.hit), lerp(-38, -44, p.hit)] : thrown && F < 1 ? [lerp(-14, 34, F), lerp(-86, -72, F)] : p.st > 0.02 ? [lerp(17, 36, p.st), lerp(-38, -62 - Math.sin(now * 2) * 2, p.st)] : null;
      person('saul', 62 + up * 20, 240, { face: 1, sit: 1 - up, seat: 29, lean: 0.03 + p.hit * 0.2 * (1 - up) + up * 0.12 + (thrown ? 0.16 * F : 0), breath: br(now) + p.hit * Math.sin(now * 6) * 0.6, h1: sh, h2: up > 0.6 && !thrown ? [16, -58] : null });
      // 押尼珥、空座位
      box(140, 218, 30, 22, WOOD2, 3); person('abner', 152, 242, { face: p.up > 0.5 || p.st > 0.4 ? -1 : 1, sit: 1, seat: 26, breath: br(now, 2), nod: 0.05 });
      glow(232, 200, 60, 0.32, '255,226,170'); box(214, 216, 36, 26, WOOD2, 3); box(211, 210, 42, 8, '#3f6f9f', 4); limb([[213, 217], [251, 217]], '#f0b451', 2);
      // 约拿单
      const jw = moving(p.jx, B.p.jx) && p.jx < 640, jx = p.jx; if (jx < 520) { box(322, 218, 32, 22, WOOD2, 3); } else box(322, 218, 32, 22, WOOD2, 3);
      if (jx < 650) { const js = p.js, dodge = B.at.startsWith('朝自己') ? ramp(s, 1.0, 1.5) : B.at === '矛没有刺中' ? 0.5 : 0; person('jonathan', jx, 242, { face: jw ? 1 : B.at === '矛没有刺中' ? 1 : -1, sit: js, seat: 26, step: jw ? now * 7 : null, lean: jw ? 0.16 : 0.05 - 0.42 * dodge * (B.at === '矛没有刺中' ? 0 : 1), breath: br(now, 1), nod: B.at === '矛没有刺中' ? -0.3 : 0.05, h1: p.jt > 0.02 ? [lerp(js > 0.5 ? 17 : 6, 32, p.jt), lerp(-38, js > 0.5 ? -52 : -66, p.jt)] : dodge > 0.1 && !jw ? [22, -70] : null }); }
      // 桌子和碗盘
      box(122, 204, 184, 8, '#a5713f', 3); box(122, 210, 184, 4, '#7d5230'); for (const x of [132, 292]) box(x, 212, 8, 32, '#7d5230', 2);
      const cup = (x, y, rot = 0, c = '#d9a441') => put(x, y, 1, () => { poly([[-5, -13], [5, -13], [3, -4], [-3, -4]], c); limb([[0, -4], [0, -1]], c, 2); limb([[-4, 0], [4, 0]], c, 2); }, rot);
      const dish = (x, c) => { oval(x, 202, 13, 3, '#e9dcc0'); for (const u of [-5, 0, 5]) oval(x + u, 199, 4, 3, c); }; dish(182, '#b86a3a'); dish(268, '#8f5a3a'); oval(232, 202, 12, 3, '#e9dcc0'); cup(252, 204); cup(290, 204); if (p.hit > 0.3 && p.up + p.hit > 0.3) { cup(146, 203, 1.45); oval(160, 204, 12, 1.8, '#7a2f4a'); } else cup(140, 204);
      if (thrown) { const x = lerp(94, 352, F), y = lerp(150, 116, F) - Math.sin(Math.PI * F) * 12, q = F >= 1 ? Math.sin(now * 26) * 0.035 * (1 - ramp(s, 1.8, 3)) * (B.at.startsWith('朝自己') ? 1 : 0) : 0; if (T > 0 || F > 0) spear(x - 8, y, 104, -0.04 + q); if (F >= 1) for (const [u, w] of [[-7, -11], [-9, 8], [7, -9]]) limb([[409, 114], [409 + u, 114 + w]], '#5f5144', 1.6); }
    });
  };
  const shoot = ({ s, now, p, B }) => {
    const v = cam(p, now); sky('dawn', v, now, { sun: [330, 96, 18], hills: ['#a99a9a', '#93947c'], y: 198 });
    lens(v, 0.6, () => city(-190, 206, 0.7));
    lens(v, 1, () => {
      flat(212, '#a5ac6c'); poly([[-1500, 236], [1900, 226], [1900, 1100], [-1500, 1100]], '#8f9a5c'); grass(230, now, '#bcc27c', 90); for (let n = 0; n < 40; n++) { const x = 600 + RN[n] * 500; limb([[x, 240 + RN[n + 9] * 40], [x + 2, 229 + RN[n + 9] * 40]], '#bcc27c', 1.8); }
      // 大卫蹲在石头的另一边
      const h = p.hear; if (B.at !== '童子跑了出去') person('david', 306, 233, { face: -1, sit: 1, seat: 12, lean: 0.12 - 0.1 * h, nod: 0.1 + 0.16 * ramp(h, 0.5, 1), breath: br(now, 1), h1: [lerp(24, 25, h), lerp(-32, -44, h)] });
      ezel(238, 236, 1.05, '#b3a596', '#8a7c72'); bush(348, 238, 0.95, '#7d8c4e');
      // 约拿单射箭
      const JX = 46, pull = p.pull, up = -0.32 * p.up, shot = p.fly > 0.01, hx = JX + 38 * Math.cos(up), hy = 178 + 38 * Math.sin(up) * 1.1, given = p.got > 1.5;
      const call = p.call, lefty = p.gone > 0.3;
      person('jonathan', JX, 240, { face: lefty ? -1 : 1, breath: br(now), nod: up * 0.3, h1: given && !lefty ? [lerp(38, 22, p.gone), -46] : call > 0.3 ? [21, -80] : given ? null : [hx - JX - 1, hy - 240], h2: given ? (lefty ? null : [28, -44]) : pull > 0.05 ? [lerp(30, -2, pull), -66 - 6 * p.up * pull] : null });
      if (!given && call < 0.3) { put(hx, hy, 0.92, () => { g.beginPath(); g.moveTo(-9, -46); g.bezierCurveTo(6, -38, 9, -16, 0, 0); g.bezierCurveTo(9, 16, 6, 38, -9, 46); g.strokeStyle = '#4a2f20'; g.lineWidth = 6; g.lineCap = 'round'; g.stroke(); g.strokeStyle = '#d9a55a'; g.lineWidth = 3.2; g.stroke(); limb([[-9, -46], [-9 - 34 * pull, 2], [-9, 46]], '#fbf5e6', 1.1); }, up); if (pull > 0.05) arrow(hx + Math.cos(up) * lerp(24, 6, pull), hy + Math.sin(up) * lerp(24, 6, pull), up, 1.12); }
      if (call >= 0.3 && !given) heldBow(JX - 4, 204, 74);
      // 童子
      const bw = moving(p.bx, B.p.bx), dir = B.p.bx < p.bx - 2 ? -1 : 1, seen = p.bx > -330, stoop = B.at.startsWith('童子听了') ? ramp(s, 3.2, 4) : 0;
      if (seen) { const face = p.got > 0.3 && !bw ? (p.gone > 0.5 ? -1 : -1) : bw ? dir : 1; const bk = 1 - 0.62 * p.gone, by = 244 - 24 * p.gone; g.save(); g.translate(p.bx, by); g.scale(bk, bk); g.translate(-p.bx, -244); person('boy', p.bx, 244, { k: 0.66, face, step: bw ? now * 9 : null, lean: bw ? 0.18 : stoop * 0.95, breath: br(now, 2), h1: p.got > 0.3 ? [16, -52] : stoop > 0.1 ? [lerp(8, 38, stoop), lerp(-40, -10, stoop)] : null, h2: p.got > 0.3 ? [20, -46] : null });
        if (p.got > 0.3) { for (let n = 0; n < 3; n++) arrow(p.bx + face * 24, 206 + n * 3, face > 0 ? -0.5 : Math.PI + 0.5 + n * 0.06, 0.95); if (given) heldBow(p.bx + face * 13, 208, 66, face < 0 ? 1 : 0); } g.restore(); }
      // 飞出去的箭
      if (shot && p.got < 0.3) { const F = B.at.startsWith('箭从童子') ? ramp(s, 0.2, 2.8) : 1, x = lerp(90, 640, F), y = lerp(166, 238, F * F) - Math.sin(Math.PI * F) * 92, dy = (lerp(166, 238, (F + 0.02) ** 2) - Math.sin(Math.PI * (F + 0.02)) * 92 - y) / 11; arrow(x, y, F >= 1 ? 0.95 : Math.atan(dy), 1.25); for (const [q, w] of [[596, 0.9], [676, 1.05]]) if (F >= 0.98) arrow(q, 238, w, 1.25); }
      grass(256, now, '#c9cd8a', 36);
    });
  };
  return {
    porch, porchB: porch, porchC: porch, room, roomB: room, field, fieldB: field, stone, stoneB: stone, hall, hallB: hall, shoot,
    /** 不久以前：矛钉在墙上，琴倒在地上 */
    wall({ s, now, p }) {
      const v = cam(p, now); wash(['#2b2238', '#4a3446', '#6b4a4c']);
      lens(v, 1, () => { box(-1600, 226, 3600, 700, '#3a2a30'); for (let r = 0; r < 7; r++) for (let n = -9; n < 18; n++) box(n * 62 + (r % 2) * 30, 6 + r * 32, 56, 27, 'rgba(255,226,190,.05)', 3);
        oil(74, 150, 1.1, now); box(56, 150, 38, 5, '#5a3e2e', 2); glow(230, 130, 130, 0.3, '255,190,120');
        const F = ramp(s, 0.15, 0.6), q = Math.sin(now * 30) * 0.06 * (1 - ramp(s, 0.6, 2)); for (const [a, b] of [[-14, -18], [16, -15], [-19, 7], [15, 14], [3, -23]]) if (F >= 1) limb([[288, 122], [288 + a, 122 + b]], '#2b2230', 2); spear(lerp(-60, 224, F), lerp(150, 130, F), 116, -0.14 + q);
        // 小竖琴
        put(214, 224, 1, () => { limb([[-22, 0], [-26, -40]], '#b98548', 5); limb([[22, 0], [28, -40]], '#b98548', 5); limb([[-30, -40], [32, -40]], '#d9a55a', 4); poly([[-24, 2], [24, 2], [20, -10], [-20, -10]], '#8a5a34'); for (let n = 0; n < 6; n++) limb([[-16 + n * 6.5, -10], [-18 + n * 7.6, -39]], '#f3e6c0', 1); }, 0.35);
      });
    },
    /** 父亲起过的誓 */
    oath({ s, now, p }) {
      const v = cam(p, now); wash(['#8d7a68', '#b39a7c', '#d3b98f']);
      lens(v, 1, () => { box(-1600, 236, 3600, 700, '#8a6a50'); for (const x of [-120, 60, 340, 520]) { box(x - 15, 10, 30, 226, '#c9b08c'); box(x - 21, 10, 42, 12, '#e0c9a0'); box(x - 21, 224, 42, 12, '#a8906e'); } for (const x of [170, 238]) { box(x, 62, 40, 66, '#a9d0dc', 18); poly([[x, 128], [x + 40, 128], [x + 0, 250], [x - 60, 250]], 'rgba(255,244,206,.2)'); }
        person('saul', 164, 242, { face: 1, breath: br(now), h1: [lerp(8, 17, p.up), lerp(-42, -110, p.up)] }); person('jonathan', 232, 242, { face: -1, breath: br(now, 1), nod: 0.16, h1: [18, -58], h2: [14, -55] }); });
    },
    /** 只差一步：崖边 */
    edge({ s, now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { hills: ['#6a3f63', '#50325a'], y: 214 });
      lens(v, 1, () => { box(-1600, 232, 3600, 900, '#2a1c36'); poly([[232, 214], [1900, 214], [1900, 1100], [232, 1100]], '#1d1430'); poly([[-1500, 214], [218, 214], [232, 220], [222, 262], [238, 320], [216, 420], [230, 1100], [-1500, 1100]], '#8a5c52'); poly([[-1500, 214], [218, 214], [232, 220], [226, 230], [-1500, 228]], '#b98468'); limb([[190, 250], [206, 300], [196, 360]], '#6d4644', 3);
        poly([[330, 1100], [336, 230], [350, 220], [1900, 220], [1900, 1100]], '#4a2f4a');
        person('david', 200, 215, { face: 1, lean: -0.1 + Math.sin(now * 1.4) * 0.03, nod: 0.36, h1: [24, -64 + Math.sin(now * 3) * 3], h2: [-20, -62 - Math.sin(now * 3) * 3], breath: br(now) }); for (let n = 0; n < 4; n++) { const u = (((now * 0.5 + n * 0.27) % 1) + 1) % 1; fade(1 - u, () => rock(232 + n * 3 + u * 8, 222 + u * u * 170, 0.16 + n * 0.03, '#b98468', '#8a5c52')); } });
    },
    /** 伯利恒：全家人的祭 */
    beth({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [90, 40, 15], hills: ['#b3b58c', '#9aa475'], y: 196 });
      lens(v, 0.8, () => { for (const [x, k] of [[60, 0.9], [120, 1.1], [176, 0.85], [330, 1], [392, 0.85]]) house(x, 214, k); }); lens(v, 1, () => { flat(218, '#c9b27c'); S.altar(224, 240, 0.95, now, 26); for (let n = 0; n < 6; n++) { const u = (((now * 0.12 + n / 6) % 1) + 1) % 1; oval(224 + Math.sin(u * 5 + n) * 9 + u * 26, 178 - u * 120, 8 + u * 16, 6 + u * 10, `rgba(240,234,222,${0.4 * (1 - u)})`); }
        [['elder', 142, 1], ['brother', 114, 1], ['woman2', 168, 1], ['man', 286, -1], ['woman', 314, -1], ['brother2', 344, -1], ['child', 262, -1]].forEach(([w, x, f], n) => person(w, x, 242, { k: w === 'child' ? 0.6 : 0.92, face: f, breath: br(now, n), h1: n % 2 ? [16, -60] : null })); });
    },
    /** 约拿单的家：门里亮着灯，一个小孩站在门口 */
    home({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [90, 30, 9], hills: ['#2b3058', '#252a4c'], y: 200 });
      lens(v, 1, () => { flat(224, '#33344f'); box(130, 66, 230, 166, '#7a6a70'); box(122, 56, 246, 13, '#5f5260'); for (let n = 0; n < 16; n++) box(140 + RN[n] * 190, 80 + RN[n + 20] * 130, 22, 5, 'rgba(40,30,50,.2)', 2); glow(230, 180, 130, 0.7, '255,196,110'); box(200, 120, 62, 112, '#ffcf82', 4); box(292, 108, 34, 34, '#ffcf82', 3); poly([[200, 232], [262, 232], [290, 290], [160, 290]], 'rgba(255,207,130,.35)'); box(194, 114, 6, 118, '#5a4038'); box(262, 114, 6, 118, '#5a4038'); box(194, 112, 74, 7, '#5a4038');
        person('child', 230, 234, { k: 0.56, face: 1, breath: br(now), h1: [20, -62] }); person('jonathan', 172, 240, { face: 1, breath: br(now, 1), nod: 0.24, h1: [28, -46] }); jar(346, 234, 0.8); });
    },
    /** 约好的暗号：近的一箭是回来，远的一箭是走 */
    plan({ s, now, p, B }) {
      const v = cam(p, now); wash(['#3b3260', '#6b4f7c', '#b98a86', '#ecc79a']); lens(v, 0.12, () => S.stars(0.4, now));
      lens(v, 1, () => { flat(222, '#a78a78'); poly([[-1500, 240], [1900, 232], [1900, 1100], [-1500, 1100]], '#927668'); for (let n = 0; n < 60; n++) { const x = -420 + RN[n] * 1500, y = 236 + RN[n + 90] * 50; limb([[x, y], [x + 1, y - 9]], '#c4a68c', 1.7); }
        const nn = B.p.near > 0.5, ff = B.p.far > 0.5;
        const dx = nn ? lerp(322, 246, ramp(s, 3, 5)) : ff ? lerp(322, 520, ramp(s, 3, 7)) : 322, dw = nn ? s > 3 && s < 5 : ff ? s > 3 && s < 7 : 0;
        const show = () => { if (nn) glow(dx, 190, 80, 0.5 * ramp(s, 3, 5), '255,226,160'); person('david', dx, 236, { face: ff ? 1 : -1, sit: 1 - ramp(s, 2.2, 3), seat: 12, step: dw ? now * 5 : null, breath: br(now), nod: ff ? 0.2 : 0 }); }; if (nn || ff) { if (ff || s < 3) show(); } else person('david', 322, 236, { face: -1, sit: 1, seat: 12, h1: [24, -34], breath: br(now) });
        ezel(262, 238, 0.95, '#b79a98', '#8f7478'); if (nn && s >= 3) show();
        person('jonathan', 40, 242, { face: 1, breath: br(now), h1: [36, -62], h2: B.at.startsWith('射三支') && s < 5 ? [lerp(26, 0, (((s * 0.6) % 1) + 1) % 1), -66] : null }); heldBow(76, 180, 88);
        if (B.at.startsWith('射三支')) for (let n = 0; n < 3; n++) { const F = ramp(s, 0.8 + n * 1.3, 2 + n * 1.3); if (F > 0) arrow(lerp(84, 150 + n * 20, F), lerp(176, 240, F * F) - Math.sin(Math.PI * F) * 40, F >= 1 ? 0.9 : lerp(-0.5, 0.9, F), 1.15); }
        const bs = ramp(p.boy, 0.1, 1), bx = nn ? 176 : ff ? 200 : lerp(70, 128, bs); if (p.boy > 0.02) person('boy', bx, 246, { k: 0.66, face: nn ? -1 : 1, step: p.boy < 0.98 ? now * 8 : null, breath: br(now, 1), h1: [20, -56] });
        if (B.at.startsWith('会有')) for (let n = 0; n < 3; n++) arrow(150 + n * 20, 240, 0.9, 1.15);
        if (nn || ff) { const F = ramp(s, 0.3, 2), x1 = nn ? 136 : 500, x = lerp(84, x1, F), h = nn ? 40 : 96, y = lerp(176, 240, F * F) - Math.sin(Math.PI * F) * h; for (let n = 1; n < 16; n++) { const q = n / 16; if (q < F) oval(lerp(84, x1, q), lerp(176, 240, q * q) - Math.sin(Math.PI * q) * h, 1.7, 1.7, 'rgba(255,240,200,.75)'); } arrow(x, y, F >= 1 ? 0.9 : lerp(-0.6, 0.9, F), 1.25); } });
    },
    /** 初一的夜里：细细的新月，一个人坐在石头边上 */
    hide({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { hills: ['#2b3058', '#252a4c'], y: 200 }); lens(v, 0.14, () => { glow(306, 40, 60, 0.5, '200,215,255'); oval(306, 40, 11, 11, '#f1ecd8'); oval(302, 38, 10.6, 10.6, '#152048'); });
      lens(v, 0.6, () => { city(40, 208, 0.62); for (const [x, y] of [[28, 172], [40, 162], [66, 180], [16, 184]]) { oval(x, y, 1.8, 2.2, '#ffcf82'); glow(x, y, 14, 0.5); } });
      lens(v, 1, () => { flat(214, '#2f3a4a'); poly([[-1500, 238], [1900, 228], [1900, 1100], [-1500, 1100]], '#27313f'); grass(230, now, '#46566a'); ezel(310, 240, 1.1, '#5f6480', '#474b66'); person('david', 226, 244, { face: -1, sit: 1, seat: 12, nod: -0.04, h1: [24, -30], breath: br(now) }); bush(392, 242, 0.9, '#34455a'); grass(256, now, '#50617a', 34); });
    },
    /** 早晨出城 */
    walk({ now, p, B }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [320, 100, 18], hills: ['#a99a9a', '#93947c'], y: 200 }); lens(v, 0.75, () => city(20, 214, 1.15));
      lens(v, 1, () => { flat(218, '#b3a873'); poly([[-60, 224], [70, 224], [520, 300], [120, 300]], '#d8c294'); grass(244, now, '#c4c07e', 60); const w = moving(p.x, B.p.x); person('jonathan', p.x, 244, { face: 1, step: w ? now * 5 : null, nod: 0.12, breath: br(now), h1: [18, -44] }); heldBow(p.x + 18, 200, 84); person('boy', p.x - 54, 246, { k: 0.66, face: 1, step: w ? now * 7.4 : null, breath: br(now, 1), h1: [14, -50] }); put(p.x - 42, 218, 1, () => { box(-5, -14, 10, 26, '#7a5030', 3); for (let n = 0; n < 3; n++) { limb([[-3 + n * 3, -14], [-4 + n * 4, -25]], '#e9dcc0', 1.6); oval(-4 + n * 4, -26, 2, 3.4, '#c2413c'); } }, 0.2); });
    },
    /** 告别 */
    part({ s, now, p, B }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [110, 80, 18], hills: ['#a99a9a', '#93947c'], y: 198 });
      lens(v, 0.6, () => city(-190, 206, 0.7));
      lens(v, 1, () => {
        flat(212, '#a5ac6c'); poly([[-1500, 236], [1900, 226], [1900, 1100], [-1500, 1100]], '#8f9a5c'); grass(230, now, '#bcc27c'); ezel(330, 236, 1.05, '#b3a596', '#8a7c72'); bush(420, 238, 0.95, '#7d8c4e');
        const jw = moving(p.jx, B.p.jx) && p.jx < B.p.jx, hug = p.hug, first = B.at.startsWith('大卫从'), dip = first ? ramp(s, 1.4, 2.4) * (0.82 + 0.18 * Math.cos(cl(s - 2.4, 0, 5) * 2.4)) : p.bow, k = cl(dip), DX = 256, touch = B.at.startsWith('他们两个') || B.at.startsWith('也在') ? p.hand : 0;
        const dav = () => { if (k > 0.12) person('david', DX, 242, { face: -1, sit: 1, seat: lerp(24, 11, k), lean: 1.42 * k, nod: 0.2 * k, h1: [lerp(20, 52, k), lerp(-40, -4, k)], h2: [lerp(16, 47, k), lerp(-38, -4, k)] }); else person('david', DX - hug * 8, 242, { face: -1, sit: 0, lean: hug * 0.16, nod: hug * 0.34, breath: br(now) + hug * Math.sin(now * 4.4) * 0.7, h1: hug > 0.05 ? [lerp(6, 25, hug), lerp(-40, -72, hug)] : touch > 0.02 ? [lerp(6, 23, touch), lerp(-40, -52, touch)] : null, h2: hug > 0.05 ? [lerp(-5, 22, hug), lerp(-40, -60, hug)] : null }); };
        dav(); person('jonathan', p.jx, 242, { face: 1, step: jw ? now * 5 : null, lean: hug * 0.12, nod: 0.08 + hug * 0.2, breath: br(now, 1), h1: hug > 0.3 ? [lerp(6, 23, hug), lerp(-40, -66, hug)] : touch > 0.02 ? [lerp(6, 22, touch), lerp(-40, -52, touch)] : jw && s > 1.4 ? [28, -30] : null, h2: hug > 0.3 ? [22, -78] : null }); grass(256, now, '#c9cd8a', 34);
      });
    },
    /** 一个回城，一个往另一边走 */
    away({ s, now, p, B }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [300, 60, 17], hills: ['#a99a9a', '#93947c'], y: 198 }); lens(v, 0.6, () => city(-40, 206, 0.8));
      lens(v, 1, () => { flat(212, '#b0ad70'); poly([[-700, 262], [-60, 236], [200, 240], [460, 234], [1200, 214], [1300, 240], [470, 258], [200, 264], [-60, 262], [-700, 300]], '#d8c294'); grass(262, now, '#c9cd8a', 70); ezel(196, 234, 0.8, '#b3a596', '#8a7c72'); const last = B.at.startsWith('他身上'), a = last ? 1 : ramp(s, 0.4, 5.8), b = last ? cl(s / 8) : 0; person('jonathan', lerp(176, 66, a), 250, { face: -1, step: a < 1 && a > 0 ? now * 4.4 : null, nod: 0.24, breath: br(now, 1) }); const X = last ? lerp(236, 330, b) : 236; person('david', X, 252, { face: last || s > 3 ? 1 : -1, step: last && b < 1 ? now * 4.2 : null, nod: 0.18, breath: br(now), h1: last ? [15, -50] : null }); });
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
