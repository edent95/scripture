// 《撒母耳记下》第 19 章，「讲成故事」的写法：仗打赢了，王在城门楼上哭儿子；约押逼他下楼作王。过约旦河的一路上，扔过石头的人、没修胡子的人、八十岁的人一个个来到他面前；过了河，接他的人自己吵成了两半。
// 城门、王宫门口、宝座厅用 david-stage.js；城门中间的过道（照 18 章）、约旦河、墓地在这里画。河：东岸 x > 200，西岸 x < -70，渡船在中间来回。镜头：p 里的 cx、cy、z。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { DAVID_FOLK, davidStage } from './david-stage.js';
import { RN, chain } from './people.js';

const MORE = {
  ...DAVID_FOLK, davidbare: { ...FOLK.davidking, crown: 0 }, eliab: { ...FOLK.brother, cloth: '#8c5a4a', top: '#8c5a4a', shade: '#6d4438' },
  amasa: { ...FOLK.joab, hair: '#5c3a22', beard: '#5c3a22', cloth: '#7f8a5a', top: '#7f8a5a', shade: '#626b44', sash: '#e0b060' },
  mephrag: { ...FOLK.mephibosheth, beard: '#4a3024', cloth: '#7d765c', top: '#7d765c', shade: '#5f5945', sash: '#5c3440' },
  chimham: { ...FOLK.brother, hair: '#2f211c', beard: 0, cloth: '#b98ab0', top: '#b98ab0', shade: '#94698c', sash: '#e0c07a' }, singer: { ...FOLK.woman2 },
  ahimaaz: { ...FOLK.david, hair: '#2a1c1a', beard: 0, cloth: '#e6d9b8', top: '#e6d9b8', shade: '#c0b28c', sash: '#3f6f9f', gown: 0 }, cushite: { ...FOLK.servant, skin: '#5a3a2c', hair: '#17110f', cloth: '#e0cfa0', top: '#e0cfa0', shade: '#b9a878', sash: '#a83f34', far: '#4a2e22' }, sheba: { ...FOLK.man, hair: '#3a221a', beard: '#3a221a', cloth: '#b5532f', top: '#b5532f', shade: '#8f3f22', sash: '#3a2a22' }, davidveil: { ...FOLK.davidking, crown: 0, wrap: '#33496b', band: '#33496b' },
};
const CITY = { c: '#cdab86', d: '#a98665' };
const UP = { cx: 200, cy: 150, z: 1, jx: 110, cover: 1, up: 0, arm: 0, swear: 0, mug: 0 };
const GATE = { cx: 230, cy: 140, z: 0.9, m: 0, flag: 0, sit: 0, come: 0, joab: 0, tell: 0 };
const RIVER = { cx: 60, cy: 150, z: 0.8, fx: 60, load: 1, dx: 340, sx: 60, low: 0, ab: 0, dw: 0, men: 0, b: 0, hand: 0, push: 0, west: 0, kiss: 0, back: 0 };
const HOME = { cx: 210, cy: 150, z: 0.95, dx: 262, plead: 0, give: 0, look: 0 };
const START = {
  pass: { cx: 246, cy: 150, z: 1.4, u: 0 },
  upper: { ...UP, jx: -200 }, upperB: { ...UP, jx: -200 }, upperC: UP, upperD: { ...UP, jx: 222 },
  gate: GATE, gateB: { ...GATE, m: 0.3, flag: 1 }, gateK: { ...GATE, cx: 260 }, gateJ: { ...GATE, cx: 130, z: 1.3, joab: 1, sit: 1, come: 1 },
  gateT: { ...GATE, cx: 130, z: 1.2, joab: 1 },
  tents: { cx: 200, cy: 140, z: 0.8, row: 0 }, elders: { cx: 220, cy: 150, z: 1, px: -80, up: 0 }, eldersB: { cx: 220, cy: 150, z: 1.2, px: 150, up: 0 }, amasa: { cx: 200, cy: 150, z: 0.95, mx: -30, up: 0 },
  river: { ...RIVER, cx: 280, dx: 460, fx: 20 }, riverS: { ...RIVER, cx: 200, sx: 120, dx: 344 }, riverT: { ...RIVER, cx: 280, sx: 238, dx: 344, low: 1, men: 1 }, riverB: { ...RIVER, cx: 300, dx: 270, b: 1, sx: -900, load: 0, fx: 140 }, riverX: { ...RIVER, dx: -900, sx: -900, fx: 130, load: 2, west: 1 }, riverW: { ...RIVER, dx: -900, sx: -900, fx: -14, load: 0, west: 1, kiss: 0.01, cx: -80 }, riverA: { ...RIVER, dx: -900, sx: -900, fx: -14, load: 3, west: 1, back: 1, cx: -60 },
  stones: { cx: 200, cy: 130, z: 0.9, x: 0 }, ziba: { cx: 200, cy: 150, z: 0.95, x: 0 }, home: HOME, homeB: { ...HOME, dx: 226 },
  supply: { cx: 200, cy: 150, z: 0.9, x: -60 }, feast: { cx: 210, cy: 150, z: 0.95, sing: 0 }, grave: { cx: 200, cy: 140, z: 0.9, on: 0 },
  gilgal: { cx: 200, cy: 130, z: 0.7, il: 0, jd: 0, sh: 0, sheba: 0 },
};
export const BEATS = chain(START, [
  ['踏上了墙边那道石阶', 'pass', 7, { cx: 258, cy: 160, z: 1.8, u: 0.3 }],
  ['他浑身发抖', 'pass', 8, { cx: 326, cy: 112, z: 1.5, u: 1 }],
  ['我的儿子，我的儿子押沙龙啊', 'upper', 7, { cx: 262, cy: 172, z: 1.7 }],
  ['但愿我替你死', 'upper', 7, { cx: 250, cy: 150, z: 0.95 }],
  ['有人去告诉约押', 'gateT', 7, { cx: 96, cy: 160, z: 1.7, tell: 1, sit: 0, come: 0 }],
  ['打了胜仗的军队回来了', 'gate', 8, { cx: 200, cy: 130, z: 1, m: 0.35 }],
  ['扛旗的人把旗子放低了', 'gate', 7, { cx: 130, cy: 150, z: 1.45, m: 0.5, flag: 1 }],
  ['偷偷地进城，就像打了败仗', 'gateB', 7, { cx: 232, cy: 176, z: 1.7, m: 0.75 }],
  ['楼上，大卫蒙着脸', 'upperB', 6, { cx: 286, cy: 182, z: 2.2 }],
  ['约押进来了', 'upperB', 7, { cx: 190, cy: 150, z: 1.05, jx: 176 }],
  ['你今天使你所有的仆人都丢了脸', 'upperC', 7, { cx: 210, cy: 154, z: 1.45, jx: 206, arm: 1 }],
  ['你却爱恨你的人', 'upperC', 6, { cx: 214, cy: 142, z: 2.1, jx: 214, arm: 0.5 }],
  ['大卫没有抬头', 'upperC', 5, { cx: 290, cy: 186, z: 2.4, jx: 214, arm: 0 }],
  ['要是押沙龙活着', 'upperC', 7, { cx: 246, cy: 156, z: 1.25, jx: 222, arm: 1 }],
  ['窗子底下，回来的人', 'gateB', 7, { cx: 226, cy: 122, z: 1.05, m: 1 }],
  ['对你的仆人们说些贴心的话', 'upperD', 7, { cx: 268, cy: 208, z: 2.1, jx: 222, arm: 0.8 }],
  ['今夜不会有一个人同你留在一起', 'upperD', 7, { cx: 216, cy: 146, z: 1.8, jx: 222, arm: 0, swear: 1 }],
  ['大卫把手从脸上放下来', 'upperD', 7, { cx: 276, cy: 168, z: 1.6, swear: 0, cover: 0, up: 1 }],
  ['他站起来，下了楼', 'gateK', 7, { cx: 330, cy: 170, z: 1.7, sit: 1 }],
  ['看，王坐在城门口', 'gateK', 8, { cx: 220, cy: 146, z: 1, sit: 1, come: 1 }],
  ['早已各自逃回了帐篷', 'tents', 7, { cx: 190, cy: 150, z: 1.05, row: 0.4 }],
  ['王从仇敌手里救了我们', 'tents', 7, { cx: 214, cy: 164, z: 1.6, row: 1 }],
  ['可是犹大没有来人', 'elders', 7, { cx: 250, cy: 156, z: 1.2 }],
  ['他派人去问犹大的长老', 'elders', 7, { cx: 200, cy: 160, z: 1.45, px: 150 }],
  ['是带给亚玛撒的', 'amasa', 7, { cx: 226, cy: 160, z: 1.4, mx: 176 }],
  ['作军队的统帅，接替约押', 'gateJ', 7, { cx: 84, cy: 158, z: 1.9, tell: 0 }],
  ['像一个人的心一样', 'eldersB', 7, { cx: 226, cy: 148, z: 1.05, px: 150, up: 1 }],
  ['大卫走到了约旦河边', 'river', 7, { cx: 250, cy: 146, z: 0.95, dx: 330 }],
  ['一只渡船来来回回', 'river', 7, { cx: 60, cy: 172, z: 1.5, fx: 80 }],
  ['有一个人急急忙忙赶来', 'riverS', 7, { cx: 200, cy: 158, z: 1.2, sx: 226, men: 1 }],
  ['逃出耶路撒冷的那一天', 'stones', 8, { cx: 200, cy: 140, z: 1.15, x: 60 }],
  ['现在他扑倒在王脚前', 'riverS', 6, { cx: 278, cy: 172, z: 1.55, sx: 238, low: 1, men: 1 }],
  ['你的仆人知道自己犯了罪', 'riverS', 6, { cx: 288, cy: 196, z: 2 }],
  ['难道不该处死示每吗', 'riverS', 7, { cx: 300, cy: 156, z: 1.8, ab: 1 }],
  ['石头飞过来的那一天', 'stones', 6, { cx: 214, cy: 158, z: 1.45, x: 100 }],
  ['今天在以色列，会有人被处死吗', 'riverT', 7, { cx: 318, cy: 154, z: 1.6, dw: 1, ab: 0.6 }],
  ['对趴在地上的人说', 'riverT', 6, { cx: 296, cy: 180, z: 1.7, dw: 0, ab: 0, hand: 1 }],
  ['他是约拿单的儿子，两脚都瘸', 'home', 7, { cx: 130, cy: 160, z: 1.5 }],
  ['米非波设，你为什么没有同我一起去', 'home', 7, { cx: 196, cy: 152, z: 1.25, dx: 226 }],
  ['大卫逃难的路上', 'ziba', 8, { cx: 200, cy: 158, z: 1.25, x: 1 }],
  ['我的仆人骗了我', 'homeB', 7, { cx: 150, cy: 158, z: 1.7, dx: 226, plead: 1 }],
  ['他那身衣服，真的很脏', 'homeB', 7, { cx: 214, cy: 146, z: 2, dx: 226, plead: 0.3, look: 1 }],
  ['你和洗巴把田地分了', 'homeB', 6, { cx: 190, cy: 156, z: 1.4, plead: 0, look: 0, give: 1 }],
  ['他把全部都拿去也可以', 'homeB', 8, { cx: 178, cy: 150, z: 1.05, give: 0, plead: 0.6 }],
  ['他叫巴西莱，八十岁了', 'riverB', 7, { cx: 316, cy: 160, z: 1.6 }],
  ['是他一直供养着王', 'supply', 7, { cx: 200, cy: 158, z: 1.2, x: 60 }],
  ['我要在耶路撒冷供养你', 'riverB', 6, { cx: 292, cy: 156, z: 1.45, hand: 1 }],
  ['你的仆人还尝得出', 'feast', 7, { cx: 184, cy: 172, z: 1.7 }],
  ['还听得见男歌手和女歌手的声音吗', 'feast', 7, { cx: 230, cy: 156, z: 1.1, sing: 1 }],
  ['死在我自己的城里', 'grave', 7, { cx: 206, cy: 156, z: 1.3, on: 1 }],
  ['他把身边的年轻人往前推了一步', 'riverB', 7, { cx: 306, cy: 158, z: 1.6, hand: 0, push: 1 }],
  ['凡是你要我为你做的', 'riverX', 7, { cx: 44, cy: 168, z: 1.4, fx: 34 }],
  ['王亲了亲巴西莱', 'riverW', 7, { cx: -118, cy: 164, z: 1.8, kiss: 1 }],
  ['渡船把老人送了回去', 'riverA', 9, { cx: -30, cy: 156, z: 1.05, fx: 120 }],
  ['王到了吉甲', 'gilgal', 7, { cx: 200, cy: 146, z: 0.95, jd: 1, il: 0 }],
  ['以色列人全都赶来了', 'gilgal', 7, { cx: 120, cy: 156, z: 1.25, il: 1 }],
  ['因为王是我们的近亲', 'gilgal', 6, { cx: 290, cy: 160, z: 1.6, sh: 0.5 }],
  ['我们在王身上占十份', 'gilgal', 7, { cx: 110, cy: 160, z: 1.6, sh: 1 }],
  ['大卫坐在他们中间', 'gilgal', 7, { cx: 200, cy: 168, z: 1.9, sh: 1 }],
  ['有一个人拿着一支羊角号', 'gilgal', 8, { cx: -56, cy: 152, z: 1.6, sh: 0.6, sheba: 1 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), D = davidStage(S), { poly, limb, box, oval, glow, put, lens, person, flat, soldier } = S;
  const stride = (p, B, key, now, sp = 7) => (Math.abs((B.p[key] ?? p[key]) - p[key]) > 1.2 ? now * sp : null);
  const br = (now, o = 0, a = 0.5) => Math.sin(now * 1.2 + o) * a;
  const bow = (who, x, y, b, o = {}) => { const q = cl(b); if (q < 0.04) return person(who, x, y, o); person(who, x, y, { ...o, sit: q, seat: lerp(24, 15, q), legs: q > 0.5 ? 'cross' : 'front', lean: 1.42 * q, nod: 0.42 * q, step: null, h1: [lerp(8, 47, q), lerp(-40, -3, q)], h2: [lerp(4, 43, q), lerp(-40, -3, q)] }); };
  const spear = (x, y, h) => { limb([[x, y], [x, y - h]], '#c9a26a', 2.8); poly([[x - 4, y - h + 2], [x, y - h - 14], [x + 4, y - h + 2]], '#d5dbe0'); };
  const crutch = (x, y, h, r = 0) => put(x, y, 1, () => { limb([[0, 0], [0, -h]], '#8a5a34', 3); limb([[-6, -h], [6, -h]], '#a8703c', 3.6); }, r);
  /** 两道城门中间，和 18 章的 pass 同一个地方：左边是外门，右边有石阶通到城门上面的屋子。u 大卫走到石阶的哪一级 */
  const pass = ({ now, p }) => {
    const v = S.cam(p, now), W = CITY.c, d = CITY.d, X = 288, Y = 246; box(-1600, -900, 3600, 2200, W); lens(v, 1, () => {
      box(-1600, -900, 3600, 1146, '#bf9e7a'); for (let r = -4; r < 11; r++) for (let n = -8; n < 14; n++) if (RN[((r + 4) * 23 + n * 7 + 90) % 500] > 0.35) box(n * 62 + (((r % 2) + 2) % 2) * 30, -40 + r * 26, 54, 20, '#b3916d', 3);
      box(-82, 62, 150, 186, d); box(-70, 76, 126, 170, '#a9d0dc'); poly([[-70, 178], [-20, 168], [56, 176], [56, 246], [-70, 246]], '#b9b070'); poly([[-22, 172], [-12, 172], [50, 250], [-70, 250]], '#dcc98f'); box(-82, 62, 150, 12, '#6a4a34'); box(56, 76, 16, 170, '#7a5236', 2); for (const y of [100, 160, 220]) box(56, y, 16, 5, '#a8843f');
      box(-1600, 244, 3600, 900, '#c2a47c'); poly([[-70, 246], [56, 246], [190, 330], [-60, 330]], 'rgba(255,244,200,.28)'); for (let n = 0; n < 24; n++) box(-300 + RN[n] * 1000, 252 + RN[n + 30] * 46, 26, 2, '#a98b64', 1);
      box(178, 216, 78, 8, '#e6d0ac', 2); box(186, 224, 12, 22, d); box(236, 224, 12, 22, d);
      box(358, 26, 56, 112, '#a07f5e', 2); box(364, 33, 50, 105, '#3f2f2c', 2); glow(390, 104, 46, 0.36, '255,206,140'); for (let n = 0; n < 9; n++) { const x = X + n * 12; box(x, Y - (n + 1) * 12, 140 + (9 - n) * 4, 12.6, n % 2 ? '#d8bd97' : '#cfb38c'); box(x, Y - (n + 1) * 12, 140, 2.4, '#ecd8b4'); } box(268, -900, 17, 1146, '#cdb08a'); box(279, -900, 6, 1146, '#a98665'); box(264, 238, 25, 8, '#a98665', 1); box(414, -900, 1600, 1146, '#a98665'); box(410, -900, 6, 1146, '#8f6f52');
      person('guard', 6, 243, { face: 1, nod: 0.3 }); spear(-8, 243, 112); person('ahimaaz', 78, 256, { face: 1, nod: 0.55 }); person('cushite', 142, 258, { face: 1, nod: 0.4, h1: [14, -48] });
      const u = p.u, go = u > 0.01 && u < 0.985 && Math.abs(u - 0.3) > 0.006, x = lerp(248, 387, u), n = Math.floor((x - X) / 12), y = n < 0 ? 252 : Y + 2 - (Math.min(8, n) + 1) * 12;
      person('davidking', x + Math.sin(now * 17) * 0.6, y, { face: 1, step: go ? now * 4.4 : null, lean: 0.24, nod: 0.4, h1: u > 0.12 ? [22, -70] : [27, -82], h2: [6, -44] });
    }); box(-1600, -900, 3600, 2200, 'rgba(30,20,50,.32)');
  };
  /** 城门上面的屋子。大卫坐在右边窗下的地上，约押从左边的门进来。cover 蒙着脸，up 站起来，arm 约押伸手说话，swear 举手起誓 */
  const upper = ({ now, p, B }) => {
    const v = S.cam(p, now);
    lens(v, 1, () => {
      box(-1600, -900, 3600, 1140, '#a98a72'); for (let r = 0; r < 6; r++) for (let n = -12; n < 22; n++) if (RN[(n + 20) * 7 + r * 31] > 0.4) box(n * 62 + (r % 2) * 28, 32 + r * 33, 54, 27, '#b89a80', 3); box(-1600, -900, 3600, 922, '#4a322a'); for (let n = -30; n < 40; n++) box(n * 48, 16, 15, 12, '#74503a', 1); flat(236, '#7d6250'); for (let n = -16; n < 26; n++) limb([[n * 90, 238], [n * 90 + (n * 90 - 200) * 0.7, 360]], 'rgba(50,34,28,.25)', 1.4);
      box(6, 100, 66, 138, '#5a3d2e', 2); box(14, 108, 50, 130, '#33262a');
      box(262, 66, 74, 84, '#7a5a46', 3); box(270, 74, 58, 68, '#f0a06a'); oval(286, 122, 9, 9, '#ffe2a0'); poly([[270, 142], [270, 126], [292, 120], [310, 128], [328, 122], [328, 142]], '#7f4d68'); limb([[299, 74], [299, 142]], '#7a5a46', 3.4); poly([[270, 142], [328, 142], [250, 262], [140, 262]], 'rgba(255,190,130,.16)');
      box(372, 210, 60, 28, '#6d3f27', 2); S.jar(400, 210, 0.7); S.oil(384, 208, 0.9, now, 1);
      const sob = p.cover * Math.sin(now * 5) * 1.1, u = p.up; if (u < 0.5) put(310, 239, 1, () => { limb([[-36, 0], [-14, 1]], '#f4cf7d', 0.01); poly([[-46, 0], [-26, 0], [-24, -9], [-31, -4], [-36, -12], [-41, -4], [-48, -9]], '#f4cf7d'); oval(-36, -3, 1.6, 1.6, '#c2413c'); });
      person(u < 0.5 ? 'davidbare' : 'davidking', lerp(312, 298, u), 242, { face: -1, sit: 1 - u, seat: 13, legs: u < 0.5 ? 'cross' : 'front', lean: lerp(0.34, 0.05, u), nod: lerp(0.12, 0.4, p.cover) + lerp(0, 0.1, u), breath: sob + br(now), h1: p.cover > 0.05 ? [lerp(22, 33, p.cover), lerp(-20, -51, p.cover) + sob] : null, h2: p.cover > 0.05 ? [lerp(18, 28, p.cover), lerp(-18, -53, p.cover) + sob] : null });
      if (p.jx > -190) { const st = stride(p, B, 'jx', now), T = Math.sin(now * 2.6) * 3; person('joab', p.jx, 244, { k: 1.04, step: st, lean: 0.12 * p.arm, breath: br(now, 1), h1: p.swear > 0.05 ? [lerp(8, 13, p.swear), lerp(-40, -108, p.swear)] : p.arm > 0.05 ? [lerp(8, 34, p.arm), lerp(-40, -56 + T, p.arm)] : [12, -48], h2: p.arm > 0.05 ? [lerp(-4, 26, p.arm), lerp(-40, -46 - T, p.arm)] : [9, -44] }); limb([[p.jx - 8, 200], [p.jx - 22, 226]], '#8a8f98', 4); limb([[p.jx - 11, 197], [p.jx - 3, 203]], '#f0b451', 3); }
    });
  };
  /** 城门口。m 军队走到哪，flag 旗放低，sit 王坐在右边石凳，come 众人聚过来，joab 约押站在左边，tell 有人来报 */
  const gate = ({ now, p, B }) => {
    const v = S.cam(p, now); D.gate(v, now, { time: B.set === 'gateJ' ? 'day' : 'dusk', upper: B.set === 'gateJ' || B.set === 'gateK' ? 0 : 1, ...CITY });
    lens(v, 1, () => {
      if (p.come < 0.02 && p.sit < 0.02 && !p.joab) {
        const w = Math.abs((B.p.m ?? 0) - p.m) > 0.004 ? now * 4.6 : now * 3.2, X = lerp(-40, 250, p.m), F = p.flag;
        for (let n = 0; n < 11; n++) { const x = X - n * 38 + 60; if (x > 236) continue; const who = ['guard', 'soldier', 'man', 'guard', 'servant', 'soldier'][n % 6], y = 246 + (n % 3) * 5; person(who, x, y, { step: w + n * 1.7, nod: lerp(0.05, 0.62, F), lean: lerp(0.04, 0.24, F), k: 0.94 }); if (n % 3 === 1) { const r = lerp(0.06, 0.95, F); put(x + 14, y - 46, 1, () => { limb([[0, 34], [0, -88]], '#c9a26a', 2.8); S.banner(0, -40, 48, '#a8433f', now, lerp(1, 0.12, F)); }, r); } }
      }
      if (p.joab) {
        for (const [w, x, n] of [['guard', 176, 0], ['guard', 292, 1]]) { person(w, x, 240, { face: n ? -1 : 1, breath: br(now, n) }); spear(x + (n ? -14 : 14), 242, 110); }
        const bench = p.sit > 0.5; person('joab', bench ? 96 : 66, 244, { sit: bench ? 1 : 0, seat: 22, face: 1, breath: br(now), nod: bench ? 0.42 : 0.06, lean: bench ? 0.2 : 0, h1: bench ? [30, -46] : [12, -48], h2: bench ? [20, -36] : [6, -46] }); if (bench) put(124, 196, 1, () => { limb([[0, 0], [0, 44]], '#cfd6da', 4); limb([[-8, 0], [8, 0]], '#f0b451', 3.4); limb([[0, 0], [0, -11]], '#5a3a28', 4); });
        if (p.tell > 0.02) person('runner', lerp(200, 122, p.tell), 246, { face: -1, step: p.tell < 0.97 ? now * 7 : null, h1: p.tell > 0.9 ? [12, -92] : null, h2: p.tell > 0.9 ? [20, -50] : null });
      } else if (p.sit > 0.02 || p.come > 0.02) {
        const s = p.sit, x = lerp(230, 362, s); person('davidking', x, 242, { face: s > 0.96 ? -1 : 1, sit: ramp(s, 0.95, 1), seat: 22, step: s < 0.95 ? now * 5 : null, nod: 0.14, breath: br(now), h1: s > 0.97 ? [22, -36] : null });
        if (p.come > 0.01) { const c = p.come; ['guard', 'man', 'soldier', 'ittai', 'abishai', 'man2', 'servant', 'guard', 'man', 'soldier'].forEach((w, i) => { const tx = 306 - i * 31 - (i % 2) * 6, x2 = tx - (1 - c) * (260 + i * 12), mv = c < 0.985; person(w, x2, 246 + (i % 3) * 5, { k: 0.96, step: mv ? now * 7 + i : null, nod: mv ? 0 : 0.2, breath: br(now, i) }); }); for (let n = 0; n < 18; n++) soldier(-60 - n * 17 - (1 - c) * 200, 236 + (n % 3) * 5, 2, ['#7a6a5a', '#8c5a4a', '#5f6f7f'][n % 3], '#a0653f'); }
      }
    });
  };
  const tents = ({ now, p }) => {
    const v = S.cam(p, now), r = p.row; S.sky('dusk', v, now, { sun: [330, 124, 16], hills: ['#80506c', '#5f3f5c'], y: 200 });
    lens(v, 0.7, () => { for (let n = -5; n < 12; n++) S.tent(n * 96 - 20, 216, 0.5 + RN[n + 9] * 0.12, n % 3 === 0 ? 0.8 : 0, '#6a4e50', '#523c42'); });
    lens(v, 1, () => { flat(222, '#6f5a4c'); S.tent(24, 236, 1.05, 0.7); S.tent(400, 236, 1.05, 0.5, '#5a4438', '#443329'); S.blaze(212, 246, 26, 34, now);
      [['man', 130, 1], ['elder', 166, 1], ['brother2', 262, -1], ['man2', 300, -1], ['judah', 338, -1], ['reuben', 92, 1]].forEach(([w, x, f], i) => { const T = Math.sin(now * (3 + i * 0.4) + i * 2) * 6 * r, on = i < 4; person(w, x, 246 + (i % 2) * 4, { face: f, breath: br(now, i), lean: on ? 0.1 * r + T * 0.008 : 0, h1: on && i % 2 === 0 ? [lerp(8, 30, r), lerp(-40, -64 + T, r)] : i === 1 ? [lerp(8, 20, r), lerp(-40, -82 + T, r)] : null, h2: i === 3 ? [lerp(-4, 28, r), lerp(-40, -58 - T, r)] : null }); }); });
  };
  const elders = ({ now, p, B }) => {
    const v = S.cam(p, now), u = p.up; S.sky('day', v, now, { sun: [90, 50, 14], hills: ['#a9b596', '#8c9f78'], y: 196 });
    lens(v, 0.7, () => { for (let n = -4; n < 12; n++) S.house(n * 80 - 30, 214, 0.86, 0, n % 2 ? '#d8bd92' : '#ceb286'); });
    lens(v, 1, () => { flat(222, '#c9b07e'); S.tree(330, 232, 1.75, '#5f8a5a', '#4a7049'); box(206, 224, 200, 14, '#b89a70', 3); box(202, 220, 208, 6, '#dcc59a', 2);
      [['elder', 232], ['judah', 276], ['eliab', 320], ['mordecai', 364]].forEach(([w, x], i) => { const q = ramp(u, 0.1 + i * 0.12, 0.5 + i * 0.12); person(w, x, 240, { face: -1, sit: 1 - q, seat: 18, breath: br(now, i), nod: u < 0.1 ? 0.2 + 0.05 * Math.sin(now + i) : 0, h1: q > 0.1 ? [lerp(17, 14, q), lerp(-29, -104 + Math.sin(now * 4 + i) * 4, q)] : null }); });
      if (u > 0.05) for (let n = 0; n < 6; n++) person(['man', 'woman', 'servant', 'woman2', 'brother', 'man2'][n], 96 - n * 36 - (1 - u) * 160, 244 + (n % 2) * 5, { k: 0.94, step: u < 0.97 ? now * 7 + n : null, h1: [12, -100 + Math.sin(now * 4 + n * 2) * 5] });
      const st = stride(p, B, 'px', now); if (p.px > -70) { person('zadok', p.px, 244, { step: st, h1: st === null ? [30, -58 + Math.sin(now * 2) * 3] : null, breath: br(now) }); person('abiathar', p.px - 38, 246, { step: st === null ? null : st + 1.5, breath: br(now, 2) }); } });
  };
  const amasa = ({ now, p, B }) => {
    const v = S.cam(p, now); S.sky('dawn', v, now, { sun: [70, 120, 16], hills: ['#a8889a', '#8c7480'], y: 200 });
    lens(v, 1, () => { flat(224, '#a58a70'); S.tent(330, 236, 1.2, 0.2, '#5c5348', '#454038'); S.tent(-120, 230, 0.8); S.rock(262, 244, 1.05); spear(306, 242, 118); oval(286, 226, 5, 16, '#7a4a3a'); 
      person('amasa', 258, 246, { face: -1, sit: 1, seat: 22, lean: 0.12, nod: p.mx > 160 ? -0.12 : 0.3, breath: br(now), h1: [27, -34], h2: [18, -30] }); put(232, 206, 1, () => { g.beginPath(); g.arc(0, 0, 11, Math.PI, 0); g.closePath(); g.fillStyle = '#a8843f'; g.fill(); box(-12, -2, 24, 4, '#c9a26a', 1); });
      const st = stride(p, B, 'mx', now); person('runner', p.mx, 246, { step: st, h1: st === null ? [28, -60 + Math.sin(now * 2) * 3] : null, lean: 0.08, breath: br(now, 1) }); });
  };
  const raft = (x, y, now, f) => { const b = Math.sin(now * 1.6) * 1.4; put(x, y + b, 1, () => { f(); poly([[-62, -4], [62, -4], [54, 9], [-54, 9]], '#8a5a34'); for (let n = -4; n < 5; n++) limb([[n * 12, -4], [n * 11, 9]], '#6b4328', 1.8); limb([[-64, -5], [64, -5]], '#c98a4a', 3.6); }); limb([[x - 70, y + 13], [x - 40, y + 14]], 'rgba(230,240,236,.6)', 1.8); limb([[x + 30, y + 14], [x + 72, y + 13]], 'rgba(230,240,236,.6)', 1.8); };
  /** 约旦河。fx 渡船；load 船上 1 家眷 2 王和巴西莱 3 巴西莱一个人；dx 大卫，sx 示每，low 俯伏，ab 亚比筛拔剑，dw 大卫抬手拦，men 跟来的人；b 巴西莱在东岸；west 西岸有人，kiss 亲 */
  const river = ({ now, p, B }) => {
    const v = S.cam(p, now), hand = p.hand; S.sky('day', v, now, { sun: [250, 40, 14], hills: ['#b7a98a', '#a39372'], y: 192 });
    lens(v, 1, () => {
      flat(206, '#b9b07c'); poly([[-1500, 222], [1900, 222], [1900, 1200], [-1500, 1200]], '#c9b083');
      poly([[-10, 206], [120, 206], [150, 220], [196, 246], [290, 300], [900, 700], [-900, 700], [-170, 300], [-66, 246], [-34, 220]], '#4f94a8'); poly([[0, 208], [110, 208], [134, 220], [-22, 220]], '#7fb6bf'); for (let n = 0; n < 16; n++) { const y = 216 + (n % 6) * 13, x = 60 + (RN[n] - 0.5) * (150 + (y - 206) * 2) + Math.sin(now * 0.7 + n) * 8; limb([[x - 12, y], [x + 12, y]], 'rgba(226,242,240,.5)', 1.8); }
      for (const [x, y, n] of [[-44, 222, 5], [150, 220, 5], [-84, 252, 6], [206, 254, 5]]) for (let q = 0; q < n; q++) { const w = Math.sin(now * 1.2 + q + x) * 3; limb([[x + q * 5, y], [x + q * 5 + w, y - 26 - RN[q + 9] * 14]], q % 2 ? '#6f8a4a' : '#86a058', 2.4); } S.palm(430, 226, 0.95, now); S.palm(-216, 226, 0.9, now); S.bush(480, 230, 1); S.bush(-300, 230, 1.1);
      for (let n = 0; n < 26; n++) soldier(-130 - (n % 13) * 19 + (n > 12 ? 8 : 0), n > 12 ? 230 : 222, 2, ['#8a6a4a', '#7a7f6a', '#9a5a4a'][n % 3], '#a0653f');
      if (p.men > 0.02) for (let n = 0; n < 30; n++) soldier(-30 + (n % 15) * 13 + lerp(-60, 0, p.men), 215 + Math.floor(n / 15) * 6 + Math.abs(Math.sin(now * 5 + n)) * 1.5, 1.7, ['#7a6a5a', '#6f7f6a', '#8c6a4a'][n % 3], '#a0653f');
      const pole = (o) => { person('servant', o, -6, { k: 0.92, lean: 0.2, h1: [18, -62 + Math.sin(now * 1.8) * 6], h2: [14, -48 + Math.sin(now * 1.8) * 6] }); limb([[o + 24, -120 + Math.sin(now * 1.8) * 6], [o + 8, 14]], '#8a5a34', 3); };
      raft(p.fx, 240, now, () => { if (p.load < 0.5) return; if (p.load < 1.5) { person('maid', -28, -6, { k: 0.94, sit: 1, seat: 14 }); person('child', 2, -6, { k: 0.6, face: -1 }); person('woman', 26, -6, { k: 0.94, face: -1 }); pole(-54); } else if (p.load < 2.5) { person('chimham', 40, -6, { face: -1, k: 0.96 }); person('davidking', -26, -6, { face: 1, nod: 0.08, h1: [27, -56 + Math.sin(now * 1.8) * 2], breath: br(now) }); person('barzillai', 12, -6, { face: -1, lean: 0.14, nod: 0.12, h1: [17, -50] }); S.staff(-5, -58, 26); limb([[-5, -58], [-5, -6]], '#8a5a34', 3); pole(-58); } else { person('barzillai', 0, -6, { face: 1, lean: 0.16, nod: 0.14, h1: [17, -50] }); limb([[17, -80], [17, -6]], '#8a5a34', 3); pole(-46); } });
      // 东岸
      if (p.dx > -500) {
        const st = stride(p, B, 'dx', now, 6);
        if (!p.b) {
          person('joab', p.dx + 78, 240, { face: -1, step: st, breath: br(now, 3) }); person('ittai', p.dx + 112, 244, { face: -1, step: st === null ? null : st + 2, breath: br(now, 1) }); 
          if (p.sx > -500 && B.p.sx > 130) { const s2 = stride(p, B, 'sx', now, 9), l = p.low; person('abishai', lerp(p.dx + 40, 300, ramp(p.ab, 0, 0.7)), 238, { face: -1, breath: br(now, 2), lean: 0.12 * p.ab, h1: [lerp(6, 11, p.ab), lerp(-44, -40, p.ab)], h2: null, step: p.ab > 0.02 && p.ab < 0.5 ? now * 7 : null }); put(lerp(p.dx + 40, 300, ramp(p.ab, 0, 0.7)), 238, 1, () => { limb([[2, -37], [-24, -20]], '#4a2f24', 5.5); limb([[2, -37], [11, -42]], '#f0b451', 3.4); limb([[0, -42], [5, -33]], '#f0b451', 2.6); }, 0, -1); if (s2 === null || l > 0.03) bow('shimei', p.sx, 246, l); else person('shimei', p.sx, 246, { step: s2, lean: 0.24, h1: [22, -58], h2: [-6, -50] }); }
          person('davidking', p.dx, 246, { face: -1, step: st, breath: br(now), nod: 0.32 * hand + 0.05, lean: 0.12 * hand, h1: p.dw > 0.03 ? [lerp(8, 34, p.dw), lerp(-40, -74, p.dw)] : hand > 0.03 ? [lerp(8, 30, hand), lerp(-40, -40, hand)] : null });
        } else {
          person('davidking', p.dx, 246, { face: 1, breath: br(now), h1: hand > 0.03 ? [lerp(8, 34, hand), lerp(-40, -62, hand)] : [22, -50] });
          const q = p.push; person('chimham', lerp(372, 328, q), 242, { face: -1, step: q > 0.03 && q < 0.97 ? now * 5 : null, breath: br(now, 2), nod: 0.14 }); person('barzillai', 336 + 18 * q, 248, { face: -1, lean: 0.16, nod: 0.1 - 0.06 * Math.sin(now * 1.4) * hand, breath: br(now, 1), h1: [18, -52], h2: q > 0.05 ? [lerp(0, 28, q), lerp(-40, -62, q)] : null }); limb([[318 + 18 * q, 166], [318 + 18 * q, 250]], '#8a5a34', 3); S.donkey(420, 244, 0.95, now, { face: -1, c: '#a89a90' });
        }
      }
      // 西岸
      if (p.west && (p.kiss > 0.005 || p.back)) {
        if (p.back) { person('davidking', -118, 248, { face: 1, breath: br(now), h1: [14, -92 + Math.sin(now * 1.6) * 2] }); person('chimham', -152, 246, { face: 1, breath: br(now, 1), nod: 0.1 }); } else { const k = p.kiss; person('chimham', -170, 244, { face: 1, breath: br(now, 1), nod: 0.15 }); person('barzillai', -100, 248, { face: -1, lean: 0.12, nod: 0.12, h1: [18, -52] }); limb([[-118, 168], [-118, 250]], '#8a5a34', 3); person('davidking', lerp(-152, -129, k), 248, { face: 1, step: k > 0.03 && k < 0.97 ? now * 4 : null, lean: 0.1 * k, nod: 0.06 * k, h1: [lerp(8, 27, k), lerp(-40, -76, k)], h2: [lerp(-4, 25, k), lerp(-40, -66, k)] }); }
      }
    });
  };
  /** 那一天：示每在山坡上扔石头 */
  const stones = ({ now, p }) => {
    const v = S.cam(p, now); S.sky('dusk', v, now, { sun: [330, 116, 16], hills: ['#8a6070', '#6d4c60'], y: 190 });
    lens(v, 1, () => { flat(236, '#8f735c'); poly([[-1500, 60], [-60, 96], [60, 126], [150, 150], [210, 190], [260, 236], [-1500, 236]], '#7a5f52'); poly([[-1500, 90], [-60, 124], [40, 150], [130, 176], [190, 236], [-1500, 236]], '#6b5248'); for (const [x, y] of [[20, 122], [80, 142], [-60, 108], [140, 170]]) S.rock(x, y, 0.55, '#94786a', '#765c50');
      const q = ((now * 0.55) % 1 + 1) % 1, sx = 92 + p.x * 0.3; person('shimei', sx, 142 + p.x * 0.12, { k: 0.86, step: q > 0.55 ? now * 6 : null, lean: q < 0.3 ? -0.15 : 0.2, h1: q < 0.3 ? [-8, -100] : [30, -76], h2: [22, -54] }); const u = cl((q - 0.3) / 0.6); if (u > 0 && u < 1) S.rock(lerp(sx + 28, 252 + p.x * 0.3, u), lerp(70, 238, u) - Math.sin(Math.PI * u) * 34, 0.3, '#d6c3ac', '#a8937e'); for (let n = 0; n < 5; n++) S.rock(214 + n * 34, 252 + (n % 2) * 6, 0.24, '#b8a28c', '#8f7a68');
      const X = 236 + p.x * 0.4; ['guard', 'davidveil', 'abishai', 'woman', 'man'].forEach((w, i) => person(w, X + 84 - i * 42, 248 + (i % 2) * 3, { step: now * 4 + i * 1.7, nod: w === 'davidveil' ? 0.42 : 0.1, lean: 0.1, h1: w === 'abishai' ? [12, -46] : null })); });
  };
  /** 山顶：洗巴牵着两头驮饼的驴 */
  const ziba = ({ now, p, B }) => {
    const v = S.cam(p, now), w = p.x < 0.97, X = lerp(330, 254, p.x); S.sky('day', v, now, { sun: [90, 46, 13], hills: ['#b7a98a', '#a08f70'], y: 200 });
    lens(v, 1, () => { flat(226, '#c4a878'); poly([[-1500, 240], [1900, 240], [1900, 262], [-1500, 262]], '#dcc594'); S.tree(40, 228, 0.9, '#7f8a62', '#667350'); S.rock(120, 234, 0.8);
      for (const [o, n] of [[62, 0], [132, 1]]) { S.donkey(X + o, 246, 1.05, now + n, { face: -1, load: 1, go: w ? 1 : 0 }); for (let q = 0; q < 6; q++) oval(X + o - 12 + (q % 3) * 12, 246 - 49 - Math.floor(q / 3) * 7, 7, 4.4, q % 2 ? '#d99a4a' : '#c4813a'); oval(X + o + 12, 246 - 36, 7, 9, n ? '#7a3f6a' : '#8f4a2a'); }
      person('ziba', X, 246, { face: -1, step: w ? now * 5 : null, h1: w ? null : [28, -58 + Math.sin(now * 2.2) * 4], h2: [-18, -50], breath: br(now) }); limb([[X + 18, 196], [X + 34, 206]], '#8a5a34', 1.8);
      person('davidveil', 150, 248, { face: 1, breath: br(now, 1), h1: [18, -56] }); person('abishai', 108, 244, { breath: br(now, 2) }); person('maid', 70, 248, { k: 0.95 }); });
  };
  /** 耶路撒冷，王宫门口。大卫站在右边，米非波设拄着拐在左边 */
  const grime = (x, y, lean, nod) => put(x, y, 1, () => {
    for (const [u, w, r] of [[-7, -26, 4.5], [5, -14, 5.5], [-3, -62, 3.6], [8, -34, 3], [-10, -8, 4]]) oval(u, w, r, r * 0.62, 'rgba(62,48,34,.42)', 0.4);
    const n = lean * 0.55 + nod, a = Math.sin(lean) * 35 + Math.sin(n) * 15, b = -47 - Math.cos(lean) * 35 - Math.cos(n) * 15;
    put(a, b, 1, () => { poly([[-3, 4], [10.5, 3], [13, 12], [9, 17], [12, 26], [6, 25], [5, 35], [1, 27], [-4, 30], [-2, 20], [-6, 15]], '#4a3024'); limb([[4, 12], [6, 24]], '#6b4a38', 1.3); limb([[0, 14], [-1, 25]], '#6b4a38', 1.3); }, n);
  });
  const home = ({ now, p, B }) => {
    const v = S.cam(p, now); D.front(v, now, { time: 'day', open: 0.6 });
    lens(v, 1, () => { const st = stride(p, B, 'dx', now, 5), pl = p.plead, T = Math.sin(now * 2.4) * 3;
      person('chimham', 340, 246, { face: -1, breath: br(now, 2) }); person('guard', 384, 244, { face: -1, breath: br(now, 1) }); spear(370, 246, 112);
      person('davidking', p.dx, 250, { face: -1, step: st, breath: br(now), nod: 0.14 + 0.16 * p.look, h1: p.give > 0.03 ? [lerp(8, 34, p.give), lerp(-40, -56, p.give)] : p.look > 0.03 ? [lerp(8, 17, p.look), lerp(-40, -78, p.look)] : null });
      S.donkey(36, 248, 1, now, { face: 1 }); crutch(136, 252, 58, 0.1); person('mephrag', 128, 250, { lean: 0.2, nod: lerp(0.24, -0.08, pl), breath: br(now, 3), h1: pl > 0.03 ? [lerp(17, 34, pl), lerp(-48, -60 + T, pl)] : [16, -52], h2: [-6, -50] }); grime(128, 250, 0.2, lerp(0.24, -0.08, pl)); crutch(118, 252, 54, -0.05); });
  };
  /** 玛哈念的城门口：巴西莱送吃的来 */
  const supply = ({ now, p, B }) => {
    const v = S.cam(p, now), st = stride(p, B, 'x', now, 5), X = p.x; D.gate(v, now, { time: 'dusk', upper: 0, ...CITY });
    lens(v, 1, () => { person('davidking', 288, 246, { face: -1, breath: br(now), h1: [24, -52] }); person('woman', 322, 244, { face: -1, k: 0.94 }); person('child', 352, 248, { face: -1, k: 0.6 });
      for (const o of [-66, -142]) { S.donkey(X + o + 100, 248, 1.02, now + o, { load: 1, go: st === null ? 0 : 1 }); } person('barzillai', X + 100, 250, { step: st, lean: 0.12, h1: [30, -54], h2: [16, -48] }); S.jar(X + 134, 205, 0.6); for (let n = 0; n < 4; n++) S.sheep(X - 106 - n * 32, 250 + (n % 2) * 6, 0.9, now + n); for (const [x, c] of [[214, '#cdb283'], [240, '#bfa374']]) { oval(x, 240, 14, 17, c); limb([[x - 6, 226], [x + 6, 226]], '#7a5a3a', 3); } });
  };
  /** 老人想的那一桌：王宫里的宴席，歌手在唱 */
  const feast = ({ now, p }) => {
    const v = S.cam(p, now), s = p.sing; D.hall(v, now, { time: 'night', seat: 0 });
    lens(v, 1, () => { glow(200, 130, 300, 0.3, '255,190,110');
      for (const [w, x, f] of [['barzillai', 160, 1], ['chimham', 72, 1], ['man2', 116, 1]]) { D.stool(x, 238); person(w, x, 238, { face: f, sit: 1, seat: 24, lean: w === 'barzillai' ? 0.2 : 0.04, nod: w === 'barzillai' ? 0.3 : 0, breath: br(now, x), h1: w === 'barzillai' ? [29, -46] : [28, -42] }); }
      D.table(40, 250, 200); D.cup(190, 195, 1); 
      [['singer', 296, 0], ['woman', 332, 1], ['man', 368, 2]].forEach(([w, x, n]) => { const o = Math.sin(now * 2 + n) * s; person(w, x + o * 3, 244, { face: -1, breath: br(now, n, 1), nod: -0.14 * s, lean: o * 0.04, h1: n === 1 ? [22, -62] : [lerp(8, 24, s), lerp(-40, -74 + o * 6, s)], h2: n === 1 ? [16, -50 + Math.sin(now * 7) * 3] : null }); if (n === 1) D.harp(x - 24, 200, 0.95, 0.1); }); });
  };
  const grave = ({ now, p }) => {
    const v = S.cam(p, now); S.sky('dusk', v, now, { sun: [40, 116, 18], hills: ['#8a5a70', '#6d4662'], y: 200 });
    lens(v, 0.7, () => { for (let n = 0; n < 6; n++) S.house(290 + n * 54, 214 - (n % 2) * 8, 0.72, n % 2, '#a97f6c', '#8a6458'); });
    lens(v, 1, () => { flat(222, '#7a6a50'); S.tree(300, 236, 1.6, '#5a6a48', '#48563c'); for (const x of [176, 226]) { put(x, 242, 1, () => { poly([[-20, 0], [-19, -34], [-8, -44], [9, -43], [19, -32], [20, 0]], '#a89a8c'); poly([[4, 0], [8, -42], [19, -32], [20, 0]], '#8a7d72'); }); } for (let n = 0; n < 16; n++) limb([[90 + n * 15, 246], [92 + n * 15 + Math.sin(now * 1.3 + n) * 3, 236]], '#8c8458', 2);
      person('barzillai', 122, 248, { lean: 0.2, nod: 0.3, h1: [18, -50], breath: br(now) }); limb([[140, 168], [140, 250]], '#8a5a34', 3); S.oil(201, 246, 0.9, now, p.on); });
  };
  /** 吉甲：一圈立着的石头。左边以色列人，右边犹大人，王坐在中间；sheba 左后面拿角号的人 */
  const gilgal = ({ now, p }) => {
    const v = S.cam(p, now), s = p.sh; S.sky('day', v, now, { sun: [330, 48, 14], hills: ['#b7a07c', '#a08a68'], y: 194 });
    lens(v, 1, () => { flat(214, '#c4a878'); for (let n = 0; n < 12; n++) { const x = 10 + n * 35, h = 26 + RN[n] * 16; poly([[x - 9, 220], [x - 7, 220 - h], [x + 3, 216 - h], [x + 9, 220 - h * 0.8], [x + 10, 220]], n % 2 ? '#a8967e' : '#988670'); }
      for (let n = 0; n < 24; n++) { const L = n % 2, x = L ? 40 - (n >> 1) * 22 - (1 - p.il) * 400 : 360 + (n >> 1) * 22 + (1 - p.jd) * 300; soldier(x, 232 + (n % 3) * 4, 2.6, L ? ['#7a7f6a', '#8c6a4a', '#6a6f8f'][(n >> 1) % 3] : ['#a8543a', '#8a5a3c', '#b98a4a'][(n >> 1) % 3], '#a0653f'); }
      S.rock(200, 246, 1.05); person('chimham', 234, 236, { face: -1, k: 0.94, breath: br(now, 1) }); person('davidking', 200, 247, { face: s > 0.02 ? (Math.sin(now * 0.8) > 0 ? 1 : -1) : -1, sit: 1, seat: 22, nod: 0.28, breath: br(now), h1: [20, -34] });
      const side = (list, x0, dir, on, o) => list.forEach((w, i) => { const x = x0 - dir * i * 32 - dir * (1 - on) * 380, T = Math.sin(now * (3.4 + i * 0.3) + i * 2 + o) * 6 * s; person(w, x, 248 + (i % 2) * 5, { face: dir, step: on > 0.02 && on < 0.98 ? now * 7 + i : null, breath: br(now, i + o), lean: s * (0.12 + T * 0.008), h1: i % 2 === 0 ? [lerp(8, 32, s), lerp(-40, -72 + T, s)] : [lerp(8, 20, s), lerp(-40, -92 + T, s)], h2: i === 0 ? [lerp(-4, 24, s), lerp(-40, -56 - T, s)] : null }); });
      side(['elder', 'man2', 'brother2', 'reuben', 'man'], 140, 1, p.il, 0); side(['judah', 'man', 'eliab', 'servant', 'simeon'], 264, -1, p.jd, 3);
      if (p.sheba > 0.01) { const x = -76, q = p.sheba; person('sheba', x, 252, { face: 1, breath: br(now), h1: [lerp(16, 20, q), lerp(-46, -64, q)] }); put(x + 20, 252 - 66, 1.1, () => { g.beginPath(); g.moveTo(-10, 6); g.quadraticCurveTo(6, 8, 12, -8); g.quadraticCurveTo(15, -18, 26, -20); g.lineTo(28, -9); g.quadraticCurveTo(20, -7, 18, 1); g.quadraticCurveTo(10, 16, -10, 10); g.closePath(); g.fillStyle = '#e6d2a4'; g.fill(); limb([[2, 7], [6, 11]], '#a8854f', 2); limb([[12, -4], [18, -1]], '#a8854f', 2); }); } });
  };
  return { pass, upper, upperB: upper, upperC: upper, upperD: upper, gate, gateB: gate, gateK: gate, gateJ: gate, gateT: gate, tents, elders, eldersB: elders, amasa, river, riverS: river, riverT: river, riverB: river, riverX: river, riverW: river, riverA: river, stones, ziba, home, homeB: home, supply, feast, grave, gilgal };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
