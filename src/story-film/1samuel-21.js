// 《撒母耳记上》第 21 章，「讲成故事」的写法：大卫空着手逃到挪伯，说了一句假话，拿走圣饼和歌利亚的剑，墙边有人看见了；他逃进敌人的城，被认出来，只好装疯。
// 镜头：p 里的 cx、cy、z。人物长相在 bible-stage.js 的 FOLK；祭司亚希米勒、多益、迦特王亚吉和非利士人写在这里（22 章的亚希米勒、多益长得一样）。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';

/** 扫罗比别人高一头：身量统一是常人的 1.2 倍；手和座位留在原来的地方，拿着的矛才对得上。远景里另给 big */
const tall = (S) => { const { person } = S; S.person = (who, x, y, { big, ...o } = {}) => { const k = o.k ?? 1, K = big ?? (k >= 1 && k < 1.2 ? 1.2 : k); if (!/^saul/.test(who) || K === k) return person(who, x, y, o); const r = k / K, q = (h) => h && [h[0] * r, h[1] * r]; person(who, x, y, { ...o, k: K, h1: q(o.h1), h2: q(o.h2), seat: (o.seat ?? 14) * r }); }; return S; };

const phil = (cloth, shade, sash) => ({ ...FOLK.man, top: cloth, cloth, shade, sash, edge: '#e8cf9a', turban: '#c4573f', gown: 0 });
const MORE = {
  ahimelech: { ...FOLK.elder, skin: '#a56d47', hair: '#b9b0a4', beard: '#b9b0a4', top: '#f3eee0', cloth: '#f3eee0', shade: '#cfc8b4', sash: '#3f5f9f', edge: '#e8b84a', wrap: '#fbf7ea', band: '#e8b84a' },
  doeg: { ...FOLK.man, skin: '#9a623f', hair: '#17110f', beard: '#17110f', top: '#5a3a2c', cloth: '#5a3a2c', shade: '#43291f', sash: '#b5502e', edge: '#b98a4a', wrap: '#8f3f2a', band: '#2b1c18' },
  achish: { ...FOLK.man, skin: '#a0653f', hair: '#3a2a22', beard: '#3a2a22', top: '#2f7a74', cloth: '#2f7a74', shade: '#225c58', sash: '#e0a040', edge: '#f4cf7d', crown: 1 },
  p1: phil('#5f7590', '#495c74', '#d9b060'), p2: phil('#4f6f8f', '#3b556f', '#c2413c'), p3: phil('#9a5a5f', '#784448', '#e0c07a'), p4: phil('#7a8f9a', '#5c707a', '#c2713f'),
  kid: { ...FOLK.child, top: '#c9704a', cloth: '#e9dcc0', shade: '#c8b890', sash: '#5a7a4a', gown: 0 },
};
const WOOD = '#8a5a34', WOOD2 = '#6b4530', CLOTH = '#ddd0b4', CLOTH2 = '#bfae8c';

const NOB = { cx: 200, cy: 150, z: 1, ax: 176, talk: 0, at: 0, shy: 0 };
const SHRINE = { cx: 200, cy: 150, z: 1, ax: 226, dx: 292, turn: 0, hold: 0, talk: 0, at: 0, give: 0, sword: 0, sink: 0 };
const GATE = { cx: 200, cy: 150, z: 1, dx: 262, crowd: 1, mad: 0, face: 0, scr: 0, back: 0, king: 1, ka: 0, point: 0, out: 0 };
const START = {
  road: { cx: 200, cy: 150, z: 1, x: 90 }, roadB: { cx: 200, cy: 150, z: 0.8, x: 60 },
  nob: { ...NOB, ax: 100 }, nobB: NOB, troop: { cx: 200, cy: 150, z: 0.9, gone: 0 }, bare: { cx: 200, cy: 140, z: 0.9 }, hunt: { cx: 200, cy: 150, z: 0.85 },
  shrine: { ...SHRINE, dx: 380 }, loaves: { cx: 200, cy: 150, z: 1 }, shrineB: { ...SHRINE, hold: 1, turn: 1 }, cloth: { cx: 200, cy: 150, z: 0.95, open: 0 }, elah: { cx: 200, cy: 150, z: 0.85 }, shrineC: { ...SHRINE, hold: 1, sword: 1, ax: 214, dx: 282 },
  street: { cx: 200, cy: 150, z: 0.95, x: 190 }, run: { cx: 200, cy: 150, z: 0.9 }, gath: { cx: 200, cy: 150, z: 0.75, x: 60 },
  gate: { ...GATE, dx: 420, crowd: 0, king: 0 }, song: { cx: 200, cy: 150, z: 0.95 }, gateB: { ...GATE, king: 0 }, gateC: { ...GATE, dx: 230 },
  out: { cx: 200, cy: 150, z: 1, x: 110, up: 0 }, last: { cx: 200, cy: 150, z: 0.8, x: 150 },
};
export const BEATS = chain(START, [
  ['大卫一个人走在路上', 'road', 6, { cx: 190, cy: 152, z: 1.1, x: 180 }],
  ['他什么也没有带，肚子是空的', 'road', 7, { cx: 232, cy: 164, z: 1.9, x: 250 }],
  ['前面有一座小城，叫挪伯', 'roadB', 7, { cx: 210, cy: 146, z: 1.0, x: 120 }],
  ['祭司亚希米勒出来接他', 'nob', 7, { cx: 206, cy: 156, z: 1.3, ax: 176, shy: 1 }],
  ['你为什么独自一人', 'nob', 6, { cx: 188, cy: 160, z: 2.0, at: 1, shy: 0.4 }],
  ['身后总有一队人', 'troop', 8, { cx: 190, cy: 156, z: 1.1, gone: 1 }],
  ['大卫看着他，一时没有回答', 'nobB', 7, { cx: 232, cy: 158, z: 2.3 }],
  ['大卫说。这件事是秘密', 'nobB', 6, { cx: 212, cy: 158, z: 1.6, talk: 1 }],
  ['已经派到别处等着了', 'bare', 6, { cx: 206, cy: 156, z: 1.15 }],
  ['王没有派他出来', 'hunt', 7, { cx: 200, cy: 156, z: 1.15 }],
  ['给我五个饼，或者别的现成', 'shrine', 7, { cx: 230, cy: 152, z: 1.1, dx: 292, talk: 1 }],
  ['亚希米勒很为难', 'shrine', 6, { cx: 214, cy: 162, z: 1.9, talk: 0, at: 1 }],
  ['这种饼叫陈设饼', 'loaves', 8, { cx: 200, cy: 152, z: 1.25 }],
  ['那些少年人有没有守住自己', 'shrine', 6, { cx: 256, cy: 160, z: 1.6, dx: 292, ax: 226, at: 0.5, talk: 0.5 }],
  ['祭司看看饼，又看看面前', 'shrine', 6, { cx: 196, cy: 164, z: 1.35, at: 0, talk: 0 }],
  ['他把圣饼放进了大卫手里', 'shrine', 6, { cx: 260, cy: 176, z: 2.6, give: 1 }],
  ['大卫抱着饼，转过身来', 'shrineB', 6, { cx: 312, cy: 160, z: 1.5 }],
  ['墙边站着一个人', 'shrineB', 6, { cx: 432, cy: 156, z: 1.35 }],
  ['他叫多益，是以东人', 'shrineB', 7, { cx: 460, cy: 150, z: 2.2 }],
  ['多益没有说话', 'shrineB', 6, { cx: 376, cy: 152, z: 1.05 }],
  ['大卫认得他，心往下一沉', 'shrineB', 6, { cx: 300, cy: 158, z: 2.4, sink: 1 }],
  ['他得快点走', 'shrineB', 6, { cx: 256, cy: 158, z: 1.5, turn: 0, talk: 1, sink: 0 }],
  ['祭司想了想，说有一把', 'shrineB', 7, { cx: 150, cy: 158, z: 1.35, talk: 0, at: 1, ax: 130 }],
  ['放在圣衣后面，用布裹着', 'shrineB', 7, { cx: 76, cy: 166, z: 2.2, ax: 146, at: 0 }],
  ['布一层一层打开了', 'cloth', 8, { cx: 200, cy: 152, z: 1.15, open: 1 }],
  ['大卫还是个放羊的，手里只有', 'elah', 8, { cx: 206, cy: 150, z: 1.05 }],
  ['大卫说，「把它给我。」', 'shrineC', 7, { cx: 276, cy: 142, z: 1.7 }],
  ['他带着饼和剑走出挪伯', 'street', 9, { cx: 262, cy: 154, z: 1.1, x: 326 }],
  ['大卫没有停', 'run', 7, { cx: 214, cy: 158, z: 1.25 }],
  ['他到了迦特，那里的王叫亚吉', 'gath', 7, { cx: 210, cy: 146, z: 0.9, x: 110 }],
  ['正是歌利亚的家乡', 'gath', 7, { cx: 176, cy: 176, z: 2.2, x: 180 }],
  ['他低着头走进城门', 'gate', 7, { cx: 270, cy: 156, z: 1.15, dx: 262, crowd: 0.35 }],
  ['这不是那地的王大卫吗', 'gate', 6, { cx: 214, cy: 160, z: 1.7, crowd: 0.6, point: 1 }],
  ['亚吉的臣仆围了上来', 'gate', 7, { cx: 236, cy: 152, z: 1.0, crowd: 1, point: 0.6 }],
  ['以色列的女人敲着鼓', 'song', 7, { cx: 200, cy: 152, z: 1.2 }],
  ['就是这些人的父亲和兄弟', 'gateB', 6, { cx: 196, cy: 152, z: 2.0 }],
  ['大卫把这些话听进了心里', 'gateB', 6, { cx: 264, cy: 158, z: 2.5, point: 0 }],
  ['把他推到王面前', 'gateC', 7, { cx: 160, cy: 152, z: 1.05, dx: 172, king: 1 }],
  ['大卫的头忽然歪到一边', 'gateC', 6, { cx: 174, cy: 158, z: 2.3, mad: 1 }],
  ['他扑到城门上', 'gateC', 7, { cx: 214, cy: 146, z: 1.35, dx: 226, face: 1, scr: 1, back: 0.4 }],
  ['口水流下来，流进胡子里', 'gateC', 6, { cx: 236, cy: 152, z: 3.0, scr: 1.6 }],
  ['抓他的人松开手', 'gateC', 6, { cx: 196, cy: 148, z: 1.05, back: 1, scr: 2 }],
  ['他们信了吗', 'gateC', 7, { cx: 252, cy: 142, z: 2.4, scr: 3 }],
  ['你们看，这人是疯子', 'gateC', 7, { cx: 112, cy: 154, z: 1.7, ka: 1 }],
  ['我缺疯子吗', 'gateC', 5, { cx: 92, cy: 148, z: 2.6, ka: 1 }],
  ['这个人能进我的家吗', 'gateC', 6, { cx: 172, cy: 150, z: 1.1, ka: 0.6 }],
  ['大卫摇摇晃晃地走了出去', 'gateC', 7, { cx: 320, cy: 152, z: 1.2, dx: 440, scr: 3, ka: 0, out: 1 }],
  ['走到看不见城墙的地方', 'out', 8, { cx: 206, cy: 160, z: 1.7, x: 200, up: 1 }],
  ['王宫回不去，敌人的城', 'last', 9, { cx: 236, cy: 148, z: 1.0, x: 226 }],
]);

const sets = (K) => {
  const { g } = K, S = tall(bibleStage(K, MORE)), { poly, limb, box, oval, glow, fade, put, wash, lens, person, oil, tree, cam, flat, sky, house, jar, bush, rock } = S;
  const br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5, moving = (a, b) => Math.abs(a - b) > 2.5, ov = (x) => ((x % 1) + 1) % 1;
  const loaf = (x, y, k = 1) => put(x, y, k, () => { oval(0, 0, 14, 6, '#b8743a'); oval(0, -1.6, 13, 4.8, '#d9994f'); for (const u of [-6, 0, 6]) limb([[u - 2, -4], [u + 2, -1]], '#f0c480', 1.6); });
  /** 剑：剑柄在 (x, y)，剑尖朝右 */
  /** 歌利亚的铜盔，和第 17 章同一顶：参数照他身上的 k、nod、lean */
  const helm = (x, y, k, nod = 0, lean = 0) => { const q = lean * 0.55 + nod, hx = Math.sin(lean) * 35 + Math.sin(q) * 15, hy = -47 - Math.cos(lean) * 35 - Math.cos(q) * 15; put(x, y, k, () => put(hx, hy, 1, () => { g.beginPath(); g.moveTo(-12, 1); g.quadraticCurveTo(-13, -15, 1, -15.5); g.quadraticCurveTo(11, -14, 11.4, -6.4); g.lineTo(-3, -5); g.lineTo(-5, 9); g.lineTo(-12, 9); g.closePath(); g.fillStyle = '#c8923f'; g.fill(); limb([[-4, -5], [11, -6.6]], '#f3cf7e', 2); limb([[-13, -9], [-9, -18], [2, -20.5], [9, -16]], '#8c2f2f', 4.6); }, q), 0, -1); };
  const sword = (x, y, len, rot = 0, k = 1) => put(x, y, k, () => { poly([[6, -5], [len - 14, -4], [len, 0], [len - 14, 4], [6, 5]], '#b9c3c8'); poly([[6, 0], [len - 6, 0], [len - 14, 4], [6, 5]], '#8f9ca4'); box(0, -13, 7, 26, '#c9943c', 2); box(-24, -3.4, 25, 6.8, '#6b3f2a', 2); for (const u of [-20, -14, -8]) limb([[u, -3], [u + 3, 3]], '#c9943c', 1.6); oval(-27, 0, 5, 5.6, '#c9943c'); }, rot);
  /** 布裹着的剑，斜背在背上 */
  const pack = (x, y, f = 1) => put(x, y, 1, () => { limb([[-25, -16], [9, -112]], CLOTH2, 10); limb([[-24, -17], [8, -111]], CLOTH, 7); for (const u of [0.2, 0.42, 0.64, 0.84]) { const X = lerp(-25, 9, u), Y = lerp(-16, -112, u); limb([[X - 5, Y - 3], [X + 5, Y + 3]], '#8a5a34', 2); } }, 0, f);
  const strap = (x, y, f = 1, bob = 0) => limb([[x - f * 10, y - 78 - bob], [x + f * 9, y - 50 - bob]], '#8a5a34', 2.4);
  const bag = (x, y, k = 1) => put(x, y, k, () => { oval(0, -8, 11, 10, '#a9824f'); poly([[-4, -16], [4, -16], [7, -23], [-7, -23]], '#c2985f'); limb([[-5, -16], [5, -16]], '#6b4530', 2); });
  const grass = (y0, now, c, d, n0 = 80) => { for (let n = 0; n < n0; n++) { const x = -420 + RN[n] * 1400, y = y0 + RN[n + 90] * 60, w = Math.sin(now * 1.4 + x * 0.02) * 2.4; limb([[x, y], [x + w, y - 7 - RN[n + 180] * 5]], n % 3 ? c : d, 1.7); } };
  const town = (x, y, k, lit = 0) => put(x, y, k, () => { for (const [u, q] of [[-96, 0.8], [-52, 1.05], [0, 1.25], [54, 0.95], [98, 0.8]]) house(u, 0, q, lit); });

  const road = ({ now, p, B }) => {
    const v = cam(p, now); sky('dawn', v, now, { sun: [80, 90, 17], hills: ['#a99a9a', '#95907a'], y: 200 });
    if (B.set === 'roadB') lens(v, 0.75, () => { oval(306, 222, 190, 34, '#a8a070'); town(306, 204, 0.72); tree(214, 212, 0.55); tree(400, 212, 0.6); });
    lens(v, 1, () => { flat(218, '#b5a870'); poly([[-900, 270], [60, 238], [330, 214], [350, 214], [240, 262], [-300, 330]], '#dcc697'); if (B.set === 'road') poly([[240, 262], [900, 238], [1900, 236], [1900, 262], [900, 262], [200, 290]], '#dcc697'); grass(256, now, '#c9bf7e', '#938c56'); for (const [x, y, k] of [[20, 236, 0.7], [370, 250, 0.9], [540, 246, 0.8]]) rock(x, y, k); const w = moving(p.x, B.p.x), weak = B.at.startsWith('他什么'); person('david', p.x, 252, { face: 1, step: w ? now * 4.6 : null, lean: 0.06 + (weak ? 0.08 : 0), nod: 0.2, breath: br(now), h1: weak ? [12, -52] : null }); });
  };
  const nob = ({ now, p, B }) => {
    const v = cam(p, now); sky('day', v, now, { sun: [320, 50, 15], hills: ['#a9b095', '#94a27c'], y: 200 });
    lens(v, 0.7, () => { tree(330, 214, 0.9); tree(372, 214, 0.75, '#5f8a58', '#4d7549'); });
    lens(v, 1, () => { flat(224, '#d6bd8c'); for (const [x, k, l] of [[-150, 1.6, 0], [-40, 1.9, 0], [84, 2.05, 0]]) house(x, 232, k, l, '#dcc49a', '#bfa277'); jar(156, 236, 0.8); jar(26, 238, 0.7, '#c98a4a');
      const w = moving(p.ax, B.p.ax), q = p.shy * Math.sin(now * 17) * 1.3; person('ahimelech', p.ax, 242, { face: 1, step: w ? now * 4.4 : null, lean: 0.08 * p.shy, nod: 0.08, breath: br(now, 1), h1: [lerp(17, 31, p.at) + q, lerp(-50, -60, p.at) + q * 0.7], h2: [15 - q, lerp(-46, -44, p.at) - q * 0.6] });
      person('david', 240, 242, { face: -1, nod: p.talk > 0.4 ? 0.04 : 0.16, breath: br(now), h1: [lerp(6, 28, p.talk), lerp(-40, -58 - Math.sin(now * 1.8) * 2, p.talk)] }); });
  };
  const shrine = ({ s, now, p, B }) => {
    const v = cam(p, now); wash(['#4a4468', '#6a5f80', '#93809a']);
    lens(v, 1, () => {
      box(-1600, 234, 3600, 700, '#6b5560'); limb([[-1600, 235], [1900, 235]], '#51404c', 3); box(-1600, 30, 3600, 14, '#4c3f55'); for (let k = -8; k < 14; k++) box(k * 110 + 14, 44, 9, 191, 'rgba(255,235,210,.09)');
      // 幔子、圣衣架子、后面的布包
      for (const [x, w] of [[-60, 80], [104, 34]]) { poly([[x, 44], [x + w, 44], [x + w - 5, 232], [x + 3, 232]], '#3f5f9f'); for (let n = 1; n < w / 12; n++) limb([[x + n * 12, 46], [x + n * 11.4, 230]], n % 2 ? '#7a3f7a' : '#2f4a80', 3); limb([[x, 226], [x + w - 4, 226]], '#e8b84a', 3); }
      if (p.sword < 0.5) { limb([[46, 236], [94, 122]], CLOTH2, 11); limb([[47, 234], [93, 124]], CLOTH, 7.6); for (const u of [0.2, 0.45, 0.7, 0.9]) { const X = lerp(46, 94, u), Y = lerp(236, 122, u); limb([[X - 6, Y - 3], [X + 6, Y + 3]], '#8a5a34', 2.2); } }
      limb([[66, 236], [66, 146]], WOOD2, 5); limb([[46, 236], [86, 236]], WOOD2, 5); limb([[44, 154], [88, 154]], WOOD2, 5); put(66, 186, 1.5, () => { poly([[-13, -26], [-6, -26], [-4, -17], [4, -17], [6, -26], [13, -26], [15, 14], [-15, 14]], '#e8b84a'); for (const [u, c] of [[-10, '#3f5fa8'], [-5, '#7a3f8f'], [0, '#c2413c'], [5, '#7a3f8f'], [10, '#3f5fa8']]) limb([[u, -12], [u * 1.08, 12]], c, 2.6); box(-15.5, -3, 31, 6, '#f7e2a0', 1); limb([[-15, 0], [15, 0]], '#c2413c', 1.6); limb([[-15, 14], [15, 14]], '#f7e2a0', 2.4); oval(-9.6, -26, 3.4, 2.8, '#2f6b8a'); oval(9.6, -26, 3.4, 2.8, '#2f6b8a'); });
      // 陈设饼的桌子
      glow(176, 176, 96, 0.4, '255,214,140'); box(142, 202, 66, 7, '#d9a441', 2); for (const x of [146, 198]) box(x, 208, 7, 30, '#b98430', 2); const left = p.give > 0.4 || p.hold > 0.5 ? 1 : 0; for (const [x, n0] of [[160, 4], [190, left ? 2 : 4]]) for (let n = 0; n < n0; n++) loaf(x, 197 - n * 7.4, 0.94); limb([[175, 60], [175, 44]], '#4c3f55', 2); oil(175, 76, 1.05, now);
      // 门和多益
      box(500, 88, 82, 148, '#f3dca6', 4); box(492, 82, 9, 154, WOOD2); box(582, 82, 9, 154, WOOD2); box(490, 78, 103, 9, WOOD2); poly([[500, 236], [582, 236], [560, 300], [420, 300]], 'rgba(255,232,180,.22)');
      box(430, 214, 34, 22, '#51404c', 4); person('doeg', 462, 242, { face: -1, breath: br(now, 3), nod: 0.05, h1: [16, -62], h2: [18, -58] });
      const aw = moving(p.ax, B.p.ax), t = p.turn > 0.5 ? 1 : -1, dw = moving(p.dx, B.p.dx), inA = B.at.startsWith('祭司看看饼');
      const af = B.at.startsWith('祭司想了想') ? (s < 3.2 ? -1 : -1) : B.at.startsWith('剑收') ? -1 : inA && s < 3 ? -1 : 1, G = p.give;
      person('ahimelech', p.ax, 242, { face: af, step: aw ? now * 4.6 : null, breath: br(now, 1), nod: inA ? 0.16 : 0.05, lean: 0.12 * G, h1: G > 0.02 ? [lerp(18, 33, G), lerp(-48, -56, G)] : p.at > 0.02 ? [lerp(8, 30, p.at), lerp(-44, -66, p.at)] : [16, -48], h2: G > 0.02 ? [lerp(16, 30, G), lerp(-46, -52, G)] : null });
      if (G > 0.02) for (let n = 0; n < 3; n++) loaf(p.ax + lerp(20, 35, G), 242 - lerp(54, 62, G) - n * 7, 0.9);
      const hold = p.hold > 0.5, sw = p.sword > 0.5; person('david', p.dx, 242, { face: dw ? -1 : t, step: dw ? now * 4.6 : null, breath: br(now), nod: 0.08 + 0.2 * p.sink, lean: 0.03, h1: sw ? [27, -72] : hold ? (p.talk > 0.05 && t < 0 ? [lerp(19, 29, p.talk), lerp(-50, -62, p.talk)] : [19, -50]) : G > 0.02 ? [lerp(8, 31, G), lerp(-42, -54, G)] : [lerp(6, 29, p.talk), lerp(-40, -58 - Math.sin(now * 1.8) * 2, p.talk)], h2: hold ? [18, -47] : G > 0.02 ? [lerp(6, 29, G), lerp(-40, -50, G)] : null });
      if (sw) sword(p.dx + t * 27, 170, 92, -Math.PI / 2 + t * 0.12); if (hold && !sw) for (let n = 0; n < 3; n++) loaf(p.dx + t * 17, 188 - n * 7, 0.86); if (sw) bag(p.dx - t * 6, 212, 0.95);
    });
  };
  const gate = ({ s, now, p, B }) => {
    const v = cam(p, now); sky('noon', v, now, { sun: [372, 60, 16], hills: ['#c0a884', '#a8946e'], y: 200 });
    lens(v, 1, () => {
      flat(226, '#cfae7e'); box(-1500, 40, 1818, 192, '#c08a62'); box(420, 40, 1500, 192, '#c08a62'); box(300, 40, 140, 38, '#a87350'); for (let r = 0; r < 6; r++) for (let n = -8; n < 26; n++) { const x = n * 46 + (r % 2) * 22; if (x > 262 && x < 424) continue; if (x < 240 || x > 420) box(x, 50 + r * 31, 38, 24, 'rgba(110,60,40,.13)', 2); } for (let n = -20; n < 44; n++) box(n * 30, 24, 17, 18, '#c08a62'); box(-1500, 38, 3400, 7, '#8f5f42'); for (let n = -14; n < 34; n++) poly([[n * 40, 62], [n * 40 + 20, 48], [n * 40 + 40, 62]], '#a33f35');
      for (const x of [306, 418]) { box(x, 60, 16, 174, '#8f5f42'); box(x - 3, 56, 22, 9, '#70462f'); } box(300, 60, 140, 14, '#8f5f42');
      // 打开贴在墙上的门扇
      box(224, 74, 82, 160, '#6b4530', 3); for (let n = 0; n < 5; n++) box(227 + n * 15.6, 78, 13.4, 152, '#8a5a38', 1); for (const y of [104, 152, 204]) { box(224, y, 82, 7, '#5a4a44', 1); for (let n = 0; n < 5; n++) oval(232 + n * 16, y + 3.5, 1.8, 1.8, '#c9b48a'); }
      const SC = Math.floor(p.scr * 7); for (let n = 0; n < Math.min(21, SC); n++) { const x = 240 + (n % 7) * 8 + RN[n] * 5, y = 124 + Math.floor(n / 7) * 14 + RN[n + 30] * 12, d = RN[n + 60] * 14 - 7; limb([[x, y], [x + d, y + 15], [x + d * 0.4, y + 25]], '#ecd2a4', 1.5); }
      // 王和臣仆
      const c = p.crowd, k = p.king, b = p.back, late = B.set === 'gateC';
      if (k > 0.02) { person('achish', 82, 240, { k: 1.03, face: 1, a: late ? 1 : k, breath: br(now), lean: -0.03, h1: p.ka > 0.02 ? [lerp(8, 23, p.ka), lerp(-42, -82 - Math.sin(now * 2.4) * 3, p.ka)] : null, h2: p.ka > 0.5 ? [22, -58] : null }); person('p4', 46, 240, { face: 1, breath: br(now, 3) }); limb([[62, 240], [62, 118]], '#7a5030', 3); poly([[58, 118], [62, 102], [66, 118]], '#d5dadb'); }
      if (!late) [['p1', 168, 206, 1], ['p2', 60, 176, 1], ['p3', 40, 140, 1], ['p4', 480, 336, -1], ['p1', 520, 372, -1]].forEach(([w, x0, x1, f], n) => { const u = ramp(c, n * 0.16, 0.36 + n * 0.16), X = lerp(x0, x1, u), go = u > 0.02 && u < 0.98 && moving(p.crowd * 100, B.p.crowd * 100); person(w, X, 240 + (n % 2) * 3, { face: f, step: go ? now * 5 : null, breath: br(now, n), h1: n === 0 && p.point > 0.02 ? [lerp(8, 36, p.point), lerp(-42, -74, p.point)] : n === 3 && c > 0.9 ? [28, -68] : null }); });
      else [['p1', 142, -14, 1], ['p2', 204, -56, -1], ['p3', 344, 24, -1]].forEach(([w, x0, d, f], n) => { const free = b, X = B.p.out > 0.5 && n === 2 ? 300 : lerp(n < 2 && p.mad < 0.5 ? p.dx + (n ? 30 : -30) : x0 + (n === 1 ? -16 : 0), x0 + d + (n === 1 ? 32 : 0), free), F = n === 1 && free > 0.3 ? 1 : f; person(w, X, 240 + n, { face: F, step: moving(p.back * 60, B.p.back * 60) || moving(p.dx, B.p.dx) && p.mad < 0.5 ? now * 5 : null, breath: br(now, n), lean: -0.12 * free, h1: n < 2 && p.mad < 0.5 ? [24, -62] : [lerp(20, 17, free), lerp(-60, -66, free)] }); });
      // 大卫
      const w = moving(p.dx, B.p.dx), m = p.mad, F = B.at.startsWith('他低着头') || !late && w ? -1 : p.out > 0.02 || p.face > 0.3 ? 1 : -1, sc = p.scr > 0.05 && p.out < 0.02 ? 1 : 0, sway = p.out * Math.sin(now * 2.6) * 0.22, L = m * Math.sin(now * 9) * 0.03, x = p.dx;
      if (x < 520) { pack(x, 242, F); person('david', x, 242, { face: F, step: w ? now * (p.out > 0.02 ? 3.6 : 4.8) : null, lean: 0.05 + L + sway + sc * 0.12, nod: late ? lerp(0.24, -0.5, m) * (sc ? 0.3 : 1) + sway : 0.26, breath: br(now), h1: sc ? [27 + Math.sin(now * 7) * 3, -88 + Math.sin(now * 7) * 12] : m > 0.05 ? [lerp(8, 26, m), lerp(-42, -34 + Math.sin(now * 5) * 5, m)] : null, h2: sc ? [25 - Math.sin(now * 7) * 3, -70 - Math.sin(now * 7) * 10] : m > 0.05 ? [lerp(-5, -20, m), lerp(-40, -56 + Math.sin(now * 4) * 5, m)] : null });
        if (sc) { const u = ov(now * 0.35), l = 0.05 + L + sway + 0.12, q = l * 0.55 + lerp(0.24, -0.5, m) * 0.3 + sway, X0 = x + Math.sin(l) * 35 + Math.sin(q) * 15, Y0 = 242 - 47 - Math.cos(l) * 35 - Math.cos(q) * 15, c1 = Math.cos(q), s1 = Math.sin(q), P = (a, b) => [X0 + a * c1 - b * s1, Y0 + a * s1 + b * c1], [tx, ty] = P(6, 20), D = 4 + 7 * u; limb([P(10, 5), P(9, 12), [tx, ty], [tx, ty + D]], 'rgba(226,240,246,.95)', 1.6); oval(tx, ty + D + 1, 1.6, 2.2, '#e2f0f6'); fade(1 - u, () => oval(tx, ty + 12 + u * 40, 1.4, 2, '#e2f0f6')); } }
    });
  };
  return {
    road, roadB: road, nob, nobB: nob, shrine, shrineB: shrine, shrineC: shrine, gate, gateB: gate, gateC: gate,
    /** 平时出门：身后一队人；一个一个不见了 */
    troop({ s, now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [320, 50, 15], hills: ['#a9b095', '#94a27c'], y: 200 });
      lens(v, 1, () => { flat(218, '#b9ab74'); poly([[-1500, 240], [1900, 236], [1900, 268], [-1500, 272]], '#dcc697'); grass(272, now, '#c9bf7e', '#938c56', 50); for (let n = 6; n >= 0; n--) { const x = 214 - n * 42, a = 1 - ramp(s, 2.4 + (6 - n) * 0.44, 2.75 + (6 - n) * 0.44); if (a > 0.01) fade(a, () => { limb([[x + 17, 250], [x + 17, 124]], '#7a5030', 3); poly([[x + 13, 124], [x + 17, 108], [x + 21, 124]], '#d5dadb'); person('soldier', x, 250 + (n % 2) * 2, { face: 1, breath: br(now, n), h1: [17, -58] }); }); } person('david', 256, 254, { face: s > 5.6 ? -1 : 1, breath: br(now), nod: s > 5.6 ? 0.14 : 0 }); });
    },
    /** 别处：一棵树，树下没有人 */
    bare({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [96, 44, 15], hills: ['#b9b48c', '#a39f74'], y: 200 });
      lens(v, 1, () => { flat(216, '#c4b478'); grass(238, now, '#d6c98c', '#9c9258'); oval(212, 240, 84, 10, 'rgba(90,80,40,.25)'); tree(206, 238, 1.5, '#6f8a4e', '#587040'); rock(150, 244, 0.7); rock(264, 246, 0.55); poly([[-900, 290], [120, 252], [420, 262], [1500, 250], [1500, 268], [420, 282], [120, 272], [-900, 330]], '#dcc697'); });
    },
    /** 王正在找他 */
    hunt({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { hills: ['#7a4a68', '#5f3d5c'], y: 200 });
      lens(v, 0.7, () => { S.ridge(214, 22, '#6d4a5a', 0.02, 2); for (let n = 0; n < 16; n++) { const x = ((n * 47 + now * 9) % 760) - 180; S.soldier(x, 216 - 6 * Math.sin(n), 1.5, '#4a2f3a', '#a0653f', 0.75); } });
      lens(v, 1, () => { flat(230, '#5a3d4c'); S.dust(238, now, 0.1); for (const [x, f] of [[92, -1], [308, 1], [350, 1], [52, -1]]) { person('soldier', x, 246, { face: f, step: now * 4 + x, h1: [24, -74] }); limb([[x + f * 24, 176], [x + f * 26, 142]], '#6b4530', 3); S.blaze(x + f * 26, 143, 11, 20, now); } person('saul', 200, 246, { k: 1.06, face: 1, breath: br(now), h1: [24, -62], h2: [22, -40] }); limb([[226, 248], [226, 122]], '#7a5030', 3.4); limb([[226, 196], [226, 181]], '#c9a04a', 4.4); poly([[221, 122], [226, 103], [231, 122]], '#d5dadb'); });
    },
    /** 桌上的陈设饼，两摞；旧的换成热的 */
    loaves({ s, now, p }) {
      const v = cam(p, now); wash(['#4a4468', '#6a5f80', '#93809a']);
      lens(v, 1, () => { for (let k = -8; k < 14; k++) { box(k * 60, -300, 30, 540, k % 2 ? 'rgba(63,95,159,.5)' : 'rgba(122,63,122,.4)'); } glow(200, 140, 190, 0.6, '255,214,140'); box(-60, 214, 520, 16, '#e0ac4a', 3); box(-60, 228, 520, 9, '#b98430'); box(-40, 236, 22, 300, '#b98430'); box(418, 236, 22, 300, '#b98430'); limb([[200, 20], [200, -80]], '#4c3f55', 3); oil(200, 60, 2, now);
        for (const x of [128, 272]) { oval(x, 212, 50, 7, '#c98f34'); for (let n = 0; n < 6; n++) { const a = x > 200 ? 1 : 1; fade(a, () => loaf(x, 201 - n * 16, 2.5)); } for (let n = 0; n < 3; n++) for (const u of [0, 0.5]) { const q = ov(now * 0.22 + u + n * 0.2); oval(x - 18 + n * 18 + Math.sin(q * 6) * 5, 106 - q * 50, 5 + q * 6, 6 + q * 7, `rgba(255,246,226,${0.26 * Math.sin(Math.PI * q)})`); } } });
    },
    /** 布一层层打开 */
    cloth({ s, now, p }) {
      const v = cam(p, now); wash(['#3d3856', '#5b5170', '#7a6a82']);
      lens(v, 1, () => { box(-1600, 206, 3600, 900, '#7a5236'); for (let n = 0; n < 5; n++) limb([[-1600, 226 + n * 24], [1900, 226 + n * 24]], '#68432b', 2.4); box(-1600, 200, 3600, 9, '#94683f'); glow(200, 160, 190, 0.45, '255,220,160');
        const o = ramp(p.open, 0, 1), f = (n) => ramp(s, 0.8 + n * 1.3, 2.2 + n * 1.3), a = f(0), b = f(1), c = f(2); poly([[34, 166], [372, 160], [390, 208], [22, 212]], CLOTH2); glow(210, 178, 150, 0.35 * o, '230,240,255'); sword(84, 184, 262, -0.02, 1.15);
        // 右边一片、左边一片、中间一片，依次揭开
        const flap = (x0, x1, k, col, sh, d) => { if (k >= 0.99) { poly([[x0, 208], [x1, 206], [x1 + d, 236], [x0 + d, 240]], col); limb([[x0 + d, 240], [x1 + d, 236]], sh, 2.4); return; } const y = lerp(158, 210, k), lift = Math.sin(Math.PI * k) * 34; poly([[x0, 210], [x1, 208], [x1 + d * k, y - lift], [x0 + d * k, y + 2 - lift]], col); limb([[x0 + d * k, y + 2 - lift], [x1 + d * k, y - lift]], sh, 2.4); };
        flap(150, 262, c, '#e2d6bb', CLOTH2, 0); flap(34, 176, b, CLOTH, CLOTH2, -8); flap(236, 376, a, '#e9dec6', CLOTH2, 8); for (const [x, k] of [[96, b], [206, c], [310, a]]) if (k < 0.1) limb([[x, 156], [x + 8, 212]], '#8a5a34', 3.4);
        // 祭司的手
        const hx = s < 2.2 ? 330 : s < 3.6 ? 80 : 206, hk = [a, b, c][s < 2.2 ? 0 : s < 3.6 ? 1 : 2]; if (hk < 0.98) { const y = lerp(166, 214, hk) - Math.sin(Math.PI * hk) * 34; limb([[hx + 40, 330], [hx + 10, y + 44], [hx, y + 8]], '#f3eee0', 30); limb([[hx + 8, y + 36], [hx, y + 8]], FOLK.elder.skin, 15); for (const u of [-7, 0, 7]) limb([[hx, y + 8], [hx + u, y - 6]], FOLK.elder.skin, 6); } });
    },
    /** 那一年的以拉谷 */
    elah({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [330, 120, 20], hills: ['#a86a5c', '#84524e'], y: 196 });
      lens(v, 0.6, () => { for (let n = 0; n < 26; n++) { S.soldier(-190 + n * 11, 214 + (n % 3) * 4, 1.2, '#5a6f7a', '#a0653f'); S.soldier(330 + n * 11, 214 + (n % 3) * 4, 1.2, '#8c4a34', '#a0653f'); } });
      lens(v, 1, () => { flat(222, '#a8794f'); S.dust(236, now, 0.12); for (let n = 0; n < 8; n++) rock(-60 + n * 74, 256 + (n % 3) * 9, 0.25 + RN[n] * 0.2);
        person('goliath', 312, 250, { k: 1.72, face: -1, breath: br(now), h1: [27, -60], h2: [14, -44] }); helm(312, 250, 1.72); sword(312 - 46, 148, 66, -Math.PI / 2 - 0.2, 1.4); const a = now * 7, hx = 102 + 20 * 0.86, hy = 250 - 96 * 0.86; person('davidboy', 102, 250, { k: 0.86, face: 1, breath: br(now), h1: [20, -96], lean: -0.05 }); const rx = hx + Math.cos(a) * 26, ry = hy - 6 + Math.sin(a) * 9; limb([[hx, hy], [rx, ry]], '#6b4530', 2); oval(rx, ry, 3.6, 3, '#d8cdbb'); });
    },
    /** 离开挪伯：街上很平常 */
    street({ now, p, B }) {
      const v = cam(p, now); sky('day', v, now, { sun: [90, 50, 15], hills: ['#a9b095', '#94a27c'], y: 200 });
      lens(v, 1, () => { flat(222, '#d6bd8c'); for (const [x, k] of [[-120, 1.5], [-10, 1.8], [112, 1.6], [232, 1.9], [452, 1.6], [560, 1.8]]) house(x, 230, k, 0, '#dcc49a', '#bfa277'); tree(352, 230, 1.05); limb([[280, 148], [420, 152]], '#7a5a40', 1.8); for (const [x, c, h] of [[312, '#f3eee0', 40], [336, '#b9cbe0', 34], [392, '#f3eee0', 42]]) { const w = Math.sin(now * 1.6 + x) * 3; poly([[x, 150], [x + 20, 151], [x + 19 + w, 150 + h], [x - 1 + w, 150 + h]], c); }
        person('woman', 412, 240, { face: 1, h1: [16, -88], h2: [12, -84], breath: br(now) }); for (let n = 0; n < 3; n++) { const u = now * 0.5 + n * 0.5, x = 172 + Math.sin(u) * 74, f = Math.cos(u) > 0 ? 1 : -1; person(n % 2 ? 'child' : 'kid', x - n * 7, 262 + n * 3, { k: 0.54, face: f, step: now * 9 + n, h1: n === 1 ? [16, -88] : null }); }
        const w = moving(p.x, B.p.x); pack(p.x, 252, 1); person('david', p.x, 252, { face: 1, step: w ? now * 4.8 : null, nod: 0.12, breath: br(now), h1: [15, -44] }); strap(p.x, 252); bag(p.x + 15, 224, 0.95); });
    },
    /** 跑出以色列 */
    run({ now, p }) {
      const v = cam(p, now), D = now * 60; sky('dusk', v, now, { sun: [330, 130, 21], hills: null });
      lens(v, 0.4, () => { g.save(); g.translate(-(D * 0.15) % 570, 0); S.ridge(200, 30, '#8a5a6c', 0.01102, 1); g.restore(); }); lens(v, 1, () => { flat(218, '#a87a58'); for (let n = 0; n < 9; n++) { const x = ov((n * 170 - D * 1.0) / 1530) * 1530 - 560; (n % 3 ? bush : rock)(x, 234 + (n % 2) * 40, 0.7 + (n % 3) * 0.2, n % 3 ? '#7a7a4e' : undefined); } S.dust(256, now, 0.16); const f = Math.abs(Math.sin(now * 9)) * 2; pack(214, 250 - f, 1); person('david', 214, 250 - f, { face: 1, lean: 0.26, nod: 0.05, step: now * 9, h1: [19, -56], h2: [-12, -48] }); strap(222, 249 - f); for (let n = 0; n < 5; n++) oval(196 - n * 15, 250 - n * 2, 9 - n, 4, `rgba(240,214,170,${0.5 - n * 0.09})`); });
    },
    /** 迦特：大城，尖墙垛 */
    gath({ now, p, B }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [80, 46, 16], hills: ['#c0a884', '#a8946e'], y: 200 });
      lens(v, 0.72, () => { for (const [x, w, h] of [[210, 60, 118], [286, 54, 146], [352, 66, 110], [430, 56, 130]]) { box(x - w / 2, 214 - h, w, h, '#b57f5a'); box(x - w / 2 - 4, 210 - h, w + 8, 8, '#8f5f42'); box(x - 6, 214 - h + 18, 12, 16, '#6b4030'); } box(150, 150, 380, 66, '#c9946a'); for (let n = 0; n < 16; n++) poly([[150 + n * 24, 150], [162 + n * 24, 134], [174 + n * 24, 150]], '#c9946a'); limb([[150, 160], [530, 160]], '#a33f35', 5); box(300, 168, 44, 48, '#5a3a2c', 3); });
      lens(v, 1, () => { flat(220, '#cfae7e'); poly([[-900, 330], [100, 244], [300, 214], [330, 214], [260, 262], [-200, 420]], '#e3ca9c'); grass(260, now, '#ddc48e', '#b0945e', 50); const w = moving(p.x, B.p.x); pack(p.x, 252, 1); person('david', p.x, 252, { face: 1, step: w ? now * 4.6 : null, nod: 0.24, breath: br(now), h1: [15, -44] }); strap(p.x, 252); });
    },
    /** 从前那首歌 */
    song({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [200, 110, 22], hills: ['#c98f8a', '#a87a76'], y: 200 });
      lens(v, 1, () => { flat(222, '#d8a878'); const T = now * 4; for (const [w, x, f, o] of [['woman', 62, 1, 0], ['woman2', 108, 1, 1.5], ['michal', 150, 1, 3], ['woman2', 282, -1, 0.8], ['woman', 326, -1, 2.2], ['abigail', 368, -1, 3.6]]) { const j = Math.abs(Math.sin(T * 0.5 + o)) * 5; person(w, x, 244 - j, { face: f, lean: Math.sin(T * 0.5 + o) * 0.08, h1: [21, -86 + Math.sin(T + o) * 4], h2: [27, -74] }); put(x + f * 27, 244 - j - 88, 1, () => { oval(0, 0, 5, 12, '#e9d3a4', 0.1); limb([[0, -12], [5, 0], [0, 12]], '#b8433a', 2.4); }); }
        person('david', 214, 246, { face: 1, step: now * 3, breath: br(now), h1: [16, -48] }); for (let n = 0; n < 18; n++) { const u = ov(now * 0.13 + RN[n]); oval(20 + RN[n + 20] * 380 + Math.sin(now + n) * 8, 40 + u * 190, 2.6, 1.8, n % 2 ? '#f4d27a' : '#e88a7a', now + n); } });
    },
    /** 看不见城墙了：站直，擦胡子 */
    out({ s, now, p, B }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [90, 140, 20], hills: ['#8a5a6c', '#6d465c'], y: 200 });
      lens(v, 1, () => { flat(218, '#9a7058'); poly([[-900, 268], [1500, 240], [1500, 264], [-900, 300]], '#c09a74'); grass(262, now, '#b98f6c', '#7d5a48'); rock(292, 238, 1.1, '#a88078', '#80605e'); const w = moving(p.x, B.p.x), sway = (1 - ramp(p.up, 0.75, 1)) * Math.sin(now * 2.6) * 0.2, k = ramp(s, 3.2, 4.6), wipe = Math.sin(now * 5) * 2.4 * (1 - ramp(s, 6.4, 7.4)); pack(p.x, 252, 1); person('david', p.x, 252, { face: 1, step: w ? now * 3.8 : null, lean: 0.03 + sway, nod: sway * 0.6 + 0.04, breath: br(now) + k * Math.sin(now * 5) * 0.4, h1: k > 0.02 ? [lerp(6, 13 + Math.sin(now * 19) * 0.7, k), lerp(-40, -87 + wipe, k)] : null }); });
    },
    /** 天快黑了 */
    last({ now, p, B }) {
      const v = cam(p, now); wash(['#141838', '#3a2f5c', '#8a5068', '#d98a62']); lens(v, 0.12, () => S.stars(0.7, now)); lens(v, 0.3, () => S.ridge(196, 34, '#54395e', 0.012, 1));
      lens(v, 0.6, () => { poly([[250, 220], [276, 150], [310, 118], [352, 104], [396, 122], [440, 110], [500, 160], [900, 190], [900, 400], [250, 400]], '#4a3450'); poly([[352, 104], [396, 122], [440, 110], [500, 160], [900, 190], [900, 400], [380, 400]], '#3b2a45'); oval(342, 190, 13, 11, '#17101f'); });
      lens(v, 1, () => { flat(222, '#40304a'); poly([[-900, 300], [150, 254], [360, 224], [384, 224], [280, 266], [-300, 360]], '#6a4c5e'); grass(260, now, '#5f4660', '#33263e'); const w = moving(p.x, B.p.x); pack(p.x, 254, 1); person('david', p.x, 254, { face: 1, step: w ? now * 4.2 : null, nod: 0.05, breath: br(now), h1: [15, -44] }); });
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
