// 《撒母耳记上》第 23 章，「讲成故事」的写法：大卫救了一座城，城里的人却会把他交出去；约拿单走进树林来找他；最后扫罗追到山的另一边。
// 演员与布景在 bible-stage.js；p 里的 cx、cy、z 是镜头。上帝只用上面来的光。打仗只画人往前冲、敌人跑开。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { feathered } from './shiloh-stage.js';
import { RN, chain } from './people.js';

const CAMP = { cx: 200, cy: 170, z: 1.2, run: 0, off: 0, light: 0, arm: 0, tell: 0, who: 1 };
const ROOM = { cx: 200, cy: 165, z: 1.2, eph: 0, ask: 0, light: 0, look: 0 };
const HALL = { cx: 200, cy: 160, z: 1.1, up: 0, ziph: 0, hand: 0, soft: 0, who: 1 };
const WOOD = { cx: 210, cy: 165, z: 1.2, come: 0, sword: 0, hold: 0, vow: 0, part: 0, dawn: 0 };
const MOUNT = { cx: 200, cy: 130, z: 0.9, a: 0, shut: 0 };
const UNDER = { cx: 190, cy: 165, z: 1.2, near: 0, ease: 0 };
const START = {
  camp: CAMP, campAsk: { ...CAMP, run: 1, off: 1, tell: 1, who: 0 }, floor: { cx: 200, cy: 165, z: 1.1, fight: 0 }, floorSafe: { cx: 200, cy: 165, z: 1.1, fight: 1 },
  gate: { cx: 200, cy: 160, z: 1, u: 0 }, priest: { cx: 200, cy: 170, z: 1.2, u: 0 }, bar: { cx: 200, cy: 150, z: 1, shut: 0, drop: 0 }, leave: { cx: 200, cy: 160, z: 1, u: 0 },
  hall: HALL, hallZiph: { ...HALL, who: 0 }, host: { cx: 200, cy: 150, z: 1 }, room: ROOM, wilds: { cx: 200, cy: 150, z: 1 }, embers: { cx: 200, cy: 170, z: 1.6 },
  wood: WOOD, woodDawn: { ...WOOD, come: 1, sword: 1, dawn: 1 }, trail: { cx: 200, cy: 150, z: 1 },
  mount: MOUNT, mountLast: { ...MOUNT, a: 1, shut: 1, cx: 60, cy: 170, z: 1.5 }, under: UNDER, saulside: { cx: 200, cy: 160, z: 1.1, msg: 0, turn: 0, go: 0 }, parting: { cx: 200, cy: 150, z: 1.6, far: 0 },
};
export const BEATS = chain(START, [
  ['有人跑进大卫的营地', 'camp', 7, { run: 1, cx: 190, cy: 168, z: 1.25 }],
  ['正被人一袋一袋地扛走', 'floor', 6, { cx: 214, cy: 176, z: 1.45 }],
  ['大卫自己也在逃命', 'campAsk', 6, { off: 0, tell: 0, cx: 214, cy: 176, z: 1.7 }],
  ['他走到一边，求问耶和华', 'campAsk', 6, { off: 1, light: 0.3, cx: 372, cy: 160, z: 1.5 }],
  ['去吧，攻打非利士人，救基伊拉', 'campAsk', 5, { light: 1, cx: 392, cy: 140, z: 1.05 }],
  ['没有一个人站起来', 'campAsk', 6, { off: 0, light: 0, tell: 1, cx: 170, cy: 186, z: 1.55 }],
  ['他又走开，再问了一次', 'campAsk', 5, { off: 1, tell: 0, cx: 330, cy: 168, z: 0.95 }],
  ['起来，下基伊拉去', 'campAsk', 6, { light: 1, cx: 396, cy: 172, z: 2.2 }],
  ['大卫佩上剑', 'campAsk', 6, { off: 0, light: 0, arm: 1, cx: 190, cy: 166, z: 1.35 }],
  ['他们下了山，冲上打谷场', 'floor', 7, { fight: 1, cx: 200, cy: 160, z: 1 }],
  ['粮食还堆在那里', 'floorSafe', 6, { cx: 226, cy: 192, z: 1.9 }],
  ['城门大开，大卫和他的人', 'gate', 7, { u: 1, cx: 206, cy: 166, z: 1.25 }],
  ['亚比亚他也跟来了', 'priest', 6, { u: 1, cx: 190, cy: 166, z: 1.35 }],
  ['只带出一件以弗得', 'priest', 6, { cx: 176, cy: 188, z: 3 }],
  ['天黑了，城门关上', 'bar', 7, { shut: 1, drop: 1, cx: 200, cy: 158, z: 1.25 }],
  ['消息传到扫罗那里', 'hall', 6, { up: 1, cx: 216, cy: 158, z: 1.3 }],
  ['他进了有门有闩的城', 'hall', 5, { hand: 1, cx: 262, cy: 150, z: 2.3 }],
  ['王召集全体百姓出战', 'host', 7, { cx: 230, cy: 156, z: 1.15 }],
  ['大卫知道了。他对亚比亚他说', 'room', 6, { eph: 1, cx: 170, cy: 170, z: 1.5 }],
  ['窗外是一条窄窄的街', 'room', 7, { cx: 310, cy: 146, z: 2.5 }],
  ['大卫说，他听到扫罗要来', 'room', 5, { ask: 1, cx: 190, cy: 176, z: 1.9 }],
  ['他一口气问了两句', 'room', 6, { light: 0.35, cx: 200, cy: 160, z: 1.05 }],
  ['耶和华答了后面那一句', 'room', 5, { light: 1, cx: 190, cy: 150, z: 1.35 }],
  ['大卫把前面那一句又问了一遍', 'room', 5, { light: 0.5, cx: 194, cy: 188, z: 2.7 }],
  ['会交出去。', 'room', 5, { light: 1, cx: 200, cy: 130, z: 0.95 }],
  ['对面的灯还亮着', 'room', 7, { ask: 0, light: 0, look: 1, cx: 290, cy: 152, z: 1.9 }],
  ['他们抬起门闩，走出了城', 'leave', 8, { u: 1, cx: 170, cy: 170, z: 1.2 }],
  ['扫罗听说他走了', 'leave', 6, { u: 1, cx: 330, cy: 120, z: 0.8 }],
  ['大卫没有城可住了', 'wilds', 7, { cx: 170, cy: 140, z: 0.95 }],
  ['放哨的人趴在石头上', 'wilds', 6, { cx: 128, cy: 128, z: 2.1 }],
  ['他们把火压得很小很小', 'embers', 6, { cx: 200, cy: 196, z: 2.1 }],
  ['后来他们躲进了树林', 'wood', 7, { cx: 262, cy: 176, z: 1.6 }],
  ['林子里，一根树枝断了', 'wood', 5, { sword: 1, cx: 280, cy: 200, z: 2.7 }],
  ['来的只有一个人，没有带兵', 'wood', 7, { come: 0.5, cx: 160, cy: 158, z: 1.15 }],
  ['父亲天天在找的人', 'wood', 6, { come: 1, cx: 220, cy: 156, z: 1.6 }],
  ['大卫松开剑，手还在抖', 'wood', 6, { sword: 0, hold: 1, cx: 238, cy: 194, z: 3.1 }],
  ['我父亲扫罗的手找不到你', 'wood', 5, { cx: 216, cy: 158, z: 2.2 }],
  ['我要作你的副手', 'wood', 5, { cx: 210, cy: 146, z: 0.9 }],
  ['大卫看着他。扫罗死后', 'wood', 5, { cx: 262, cy: 152, z: 2.8 }],
  ['两个人在耶和华面前立了约', 'wood', 6, { hold: 0, vow: 1, cx: 236, cy: 140, z: 1.2 }],
  ['约拿单该走了', 'woodDawn', 8, { part: 1, cx: 190, cy: 160, z: 1.1 }],
  ['还有别人知道大卫在哪里', 'hallZiph', 6, { ziph: 1, cx: 190, cy: 156, z: 1.05 }],
  ['大卫不是藏在我们那里吗', 'hallZiph', 5, { cx: 134, cy: 160, z: 2 }],
  ['扫罗的声音软了下来', 'hallZiph', 6, { soft: 1, cx: 276, cy: 158, z: 2.2 }],
  ['可是他还不放心', 'hallZiph', 6, { soft: 0, up: 1, cx: 220, cy: 158, z: 1.4 }],
  ['他如果在这地上', 'hallZiph', 5, { hand: 1, cx: 270, cy: 142, z: 2.8 }],
  ['西弗人走在前面', 'trail', 7, { cx: 214, cy: 156, z: 1.2 }],
  ['大卫已经往南退到玛云旷野', 'under', 7, { cx: 170, cy: 130, z: 0.8 }],
  ['两边的人中间，只隔着一座山', 'mount', 7, { a: 0.3, cx: 200, cy: 130, z: 0.72 }],
  ['扫罗走在山的这一边', 'mount', 7, { a: 0.7, cx: 70, cy: 176, z: 1.5 }],
  ['大卫走得很急', 'mount', 6, { a: 0.9, cx: 344, cy: 178, z: 1.9 }],
  ['前面的山路上出现了矛尖', 'under', 6, { near: 1, cx: 180, cy: 122, z: 0.98 }],
  ['大卫背靠着岩石', 'under', 5, { near: 1, cx: 218, cy: 166, z: 2.1 }],
  ['一个使者跑到扫罗面前', 'saulside', 6, { msg: 1, cx: 170, cy: 166, z: 1.35 }],
  ['扫罗望着那座山', 'saulside', 6, { turn: 1, cx: 236, cy: 140, z: 1.9 }],
  ['他转过身，带着人走了', 'saulside', 7, { go: 1, turn: 0, cx: 150, cy: 150, z: 0.95 }],
  ['大卫听着脚步声', 'under', 7, { near: 0, ease: 1, cx: 214, cy: 164, z: 1.7 }],
  ['给那块大岩石起了一个名字', 'parting', 7, { far: 0.6, cx: 200, cy: 130, z: 0.9 }],
  ['大卫还不敢坐下', 'parting', 7, { far: 1, cx: 200, cy: 96, z: 1.7 }],
]);

/** 扫罗比别人高一头：身量统一是常人的 1.2 倍；手和座位留在原来的地方，拿着的矛才对得上。远景里另给 big */
const tall = (S) => { const { person } = S; S.person = (who, x, y, { big, ...o } = {}) => { const k = o.k ?? 1, K = big ?? (k >= 1 && k < 1.2 ? 1.2 : k); if (!/^saul/.test(who) || K === k) return person(who, x, y, o); const r = k / K, q = (h) => h && [h[0] * r, h[1] * r]; person(who, x, y, { ...o, k: K, h1: q(o.h1), h2: q(o.h2), seat: (o.seat ?? 14) * r }); }; return S; };

const F = FOLK, MORE = {
  phil: { ...F.servant, gown: 0, skin: '#a86f48', cloth: '#5f7590', top: '#5f7590', shade: '#495c74', sash: '#d9b060', turban: '#c9954a' },
  phil2: { ...F.servant, gown: 0, skin: '#94603d', cloth: '#7a8f9a', top: '#7a8f9a', shade: '#5c707a', sash: '#d9b060', turban: '#c9954a' },
  abiathar: { ...F.servant, gown: 1, skin: '#b07850', hair: '#2a1c1a', cloth: '#f3eee0', top: '#f3eee0', shade: '#cfc8b4', sash: '#6f8fb0', edge: '#e8b84a' },
  ziph: { ...F.man, cloth: '#a8764a', top: '#a8764a', shade: '#855a36', sash: '#e0c07a', wrap: '#d8b98a', band: '#855a36' }, ziph2: { ...F.man, cloth: '#7f7a5a', top: '#7f7a5a', shade: '#615d43', sash: '#c98a4a', wrap: '#cfc8a4', band: '#615d43' },
};
const MEN = ['man', 'man2', 'brother', 'brother2', 'reuben', 'ziph2'];

const sets = (K) => {
  const { g } = K, S = tall(feathered(bibleStage(K, MORE), ['phil', 'phil2'])), { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, house, rock, jar, dust, ridge, stars, tree, oil, blaze, soldier, bush, above } = S;
  const sword = (x, y, rot, k = 1) => put(x, y, k, () => { limb([[0, 4], [0, -5]], '#6b4530', 4); limb([[-6, -6], [6, -6]], '#e0b060', 3); poly([[-3, -7], [3, -7], [2.4, -40], [0, -46], [-2.4, -40]], '#d8dee4'); poly([[0, -7], [3, -7], [2.4, -40], [0, -46]], '#a9b4be'); }, rot);
  /** 挂在腰上的剑 */
  const scab = (x, y, f = 1, k = 1) => put(x, y - 46 * k, k, () => { limb([[4, -2], [-15, 27]], '#5a3a28', 5.4); limb([[7, -7], [4, -2]], '#e0b060', 4); limb([[-13, 24], [-15, 27]], '#e0b060', 5.4); }, 0, f);
  const spear = (x, y, h, rot = 0) => put(x, y, 1, () => { limb([[0, 0], [0, -h]], '#8a5a34', 3); poly([[-4, -h], [0, -h - 15], [4, -h]], '#d8dee4'); }, rot);
  /** 扫罗的矛：杆子中间有一段金色，每一章都一样 */
  const kspear = (x, y, h = 112, rot = 0) => { spear(x, y, h, rot); put(x, y, 1, () => limb([[0, -h * 0.4], [0, -h * 0.52]], '#c9a04a', 4.2), rot); };
  const sack = (x, y, k, rot = 0) => put(x, y, k, () => { poly([[-14, 0], [-17, -13], [-9, -24], [9, -24], [17, -13], [14, 0]], '#d9c08c'); poly([[3, 0], [6, -24], [9, -24], [17, -13], [14, 0]], '#c0a468'); limb([[-7, -24], [7, -24]], '#8a6a44', 3); }, rot);
  /** 以弗得：一件前后两片、像背心的衣服，中间一条带子，肩上两块石头 */
  const ephod = (x, y, k, rot = 0) => put(x, y, k, () => { poly([[-13, -26], [-6, -26], [-4, -17], [4, -17], [6, -26], [13, -26], [15, 14], [-15, 14]], '#e8b84a'); for (const [u, c] of [[-10, '#3f5fa8'], [-5, '#7a3f8f'], [0, '#c2413c'], [5, '#7a3f8f'], [10, '#3f5fa8']]) limb([[u, -12], [u * 1.08, 12]], c, 2.6); box(-15.5, -3, 31, 6, '#f7e2a0', 1); limb([[-15, 0], [15, 0]], '#c2413c', 1.6); limb([[-15, 14], [15, 14]], '#f7e2a0', 2.4); oval(-9.6, -26, 3.4, 2.8, '#2f6b8a'); oval(9.6, -26, 3.4, 2.8, '#2f6b8a'); }, rot);
  /** 小小的一队人；c 衣服颜色，不拿矛 */
  const folk = (x, y, k, c, now, go = 1, i = 0) => { const b = go ? Math.abs(Math.sin(now * 5 + i * 1.7)) * 1.6 * k : 0; box(x - 3.2 * k, y - 14 * k - b, 6.4 * k, 14 * k, c, 2.4 * k); oval(x, y - 17 * k - b, 2.9 * k, 3.1 * k, '#a26a44'); oval(x, y - 18.4 * k - b, 3 * k, 2.2 * k, '#3a2a22'); };
  const COL = ['#c9b48a', '#8a9a8f', '#a08358', '#5d7a78', '#8f6a4a'];
  /** 城墙：门在 x，gate 门洞里的颜色 */
  const wall = (x, y, c, d, hole) => {
    box(x - 900, y - 92, 1800, 92, c); for (let u = -900; u < 900; u += 26) box(x + u, y - 104, 15, 14, c); limb([[x - 900, y - 90], [x + 900, y - 90]], d, 2.4);
    for (let n = 0; n < 60; n++) box(x - 460 + RN[n] * 920, y - 82 + RN[n + 60] * 74, 17, 6, d, 1); for (const u of [-68, 68]) { box(x + u - 25, y - 128, 50, 128, c); box(x + u + 7, y - 128, 18, 128, d); for (let n = -1; n < 2; n++) box(x + u + n * 18 - 7, y - 140, 13, 14, c); box(x + u - 5, y - 108, 9, 14, '#4a352c', 1); }
    g.beginPath(); g.moveTo(x - 36, y); g.lineTo(x - 36, y - 56); g.quadraticCurveTo(x, y - 92, x + 36, y - 56); g.lineTo(x + 36, y); g.closePath(); g.fillStyle = hole; g.fill();
  };
  const seat = (x, y, w = 17) => box(x - w, y - 13, w * 2, 14, '#5b5064', 6);

  const camp = ({ now, p }) => {
    const v = cam(p, now), off = p.off, T = Math.sin(now * 1.4); sky('night', v, now, { sun: null, hills: ['#2c3058', '#262a4c'] });
    lens(v, 0.45, () => glow(120, 200, 230, 0.2, '240,170,140'));
    lens(v, 1, () => {
      flat(222, '#2e2b48'); poly([[-1500, 1100], [-1500, 60], [-260, 70], [-150, 120], [-90, 190], [-60, 232], [-1500, 260]], '#231f3a'); for (const [x, y, k] of [[470, 232, 1.8], [540, 236, 1.2], [-40, 236, 1.1]]) rock(x, y, k, '#4a4462', '#38334f');
      glow(178, 238, 190, 0.5, '255,160,90');
      // 他的人围着火；arm：一个接一个站起来
      const up = (a) => ramp(p.arm, a, a + 0.35), s = (who, x, y, f, a, t) => { const u = up(a); seat(x - f * 3, y, 15); person(who, x, y, { face: f, sit: 1 - u, seat: 15, lean: 0.16 * (1 - u), nod: 0.2 * (1 - u) + 0.1 * p.tell, h1: u > 0.5 ? [20, -58] : [24, -26 + T * t], h2: [20, -24] }); if (u > 0.5) spear(x + f * 20, y, 84); };
      s('brother2', 28, 244, 1, 0.7, 1); s('man', 80, 250, 1, 0.1, 2); 
      const dx = lerp(230, 392, off), wk = off > 0.02 && off < 0.98, L1 = p.light, dn = ramp(off, 0.6, 1);
      if (L1 > 0.02) above(396, 236, L1, now);
      s('man2', 300, 246, -1, 0.45, 1.5);
      const b = 18 + Math.sin(now * 6) * 2; for (const r of [-0.4, 0.4]) put(178, 250, 1, () => limb([[-20, 0], [20, 0]], '#5a3a28', 5), r * 0.5); blaze(178, 249, 26, b, now, 1);
      const back = L1 < 0.05 && off < 0.5, tk = back && p.tell > 0.4;
      person('david', dx, 250, { face: off > 0.02 && off < 0.98 ? (L1 > 0.02 || p.arm < 0.02 && p.tell < 0.5 ? 1 : -1) : off > 0.5 ? 1 : -1, step: wk ? now * 6 : null, nod: off > 0.5 ? lerp(0.35, -0.3, L1) : 0.08, h1: off > 0.7 ? [lerp(14, 26, L1), lerp(-56, -66, L1)] : tk ? [30, -62 + T * 3] : p.arm > 0.4 ? [10, -46] : undefined, h2: off > 0.7 ? [lerp(10, 20, L1), lerp(-54, -62, L1)] : undefined, rim: 0.5 * L1 * dn, rimC: '255,236,190' });
      if (p.arm > 0.4) scab(dx, 250, -1);
      // 来报信的人
      const r = p.run, rx = lerp(-150, 134, r), m = r > 0.02 && r < 0.98; if (p.who > 0.5 && r > 0.01) person('servant', rx, 251, { step: m ? now * 9 : null, lean: m ? 0.24 : 0.26, nod: m ? 0 : 0.06, h1: m ? [22, -58] : [34, -60 + T * 4], h2: m ? [-10, -52] : [10, -40] });
    });
  };
  const floor = ({ s, now, p }) => {
    const v = cam(p, now), f = p.fight; sky('dawn', v, now, { sun: [96, 142, 20], hills: ['#a07a8c', '#8a6878'] });
    lens(v, 0.75, () => { poly([[150, 214], [240, 178], [520, 172], [700, 214]], '#9a7868'); box(250, 132, 240, 50, '#d3b388'); for (let u = 0; u < 240; u += 16) box(250 + u, 126, 9, 8, '#d3b388'); for (const [x, k] of [[290, 0.6], [340, 0.7], [400, 0.62], [448, 0.66]]) house(x, 142, k, 0, '#e0c69c', '#bf9f74'); box(356, 152, 22, 30, '#5a4036', 6); });
    lens(v, 1, () => {
      flat(212, '#c99a62'); oval(214, 252, 210, 38, '#b98a52'); oval(214, 249, 198, 33, '#ecd29a'); for (let n = 0; n < 40; n++) limb([[40 + RN[n] * 340, 232 + RN[n + 40] * 36], [47 + RN[n] * 340, 231 + RN[n + 40] * 36]], '#d8b45e', 1.8);
      g.beginPath(); g.moveTo(156, 253); g.bezierCurveTo(182, 240, 196, 203, 222, 202); g.bezierCurveTo(248, 203, 262, 240, 290, 253); g.closePath(); g.fillStyle = '#e0b34c'; g.fill(); g.beginPath(); g.moveTo(226, 202); g.bezierCurveTo(248, 204, 262, 240, 290, 253); g.lineTo(240, 253); g.quadraticCurveTo(246, 226, 226, 202); g.closePath(); g.fillStyle = '#c99a38'; g.fill(); for (let n = 0; n < 26; n++) oval(180 + RN[n] * 90, 250 - RN[n + 30] * 22 * (1 - Math.abs(RN[n] - 0.5) * 1.4), 2, 1.2, '#f4d67e', RN[n] * 3);
      if (p.safe) {
        person('woman', 120, 254, { sit: 0, lean: 0.55, h1: [36, -28 + Math.sin(now * 1.6) * 3], h2: [30, -26] }); person('elder', 306, 252, { face: -1, nod: 0.1, h1: [30, -40], h2: [22, -48] }); person('child', 158, 260, { k: 0.68, h1: [30, -44] }); for (let n = 0; n < 6; n++) { const u = (((now * 0.5 + n / 6) % 1) + 1) % 1; oval(160 + u * 6, 226 + u * 22, 1.8, 1.4, '#fbe7a6'); }
        person('david', 368, 250, { face: -1, h1: [10, -46] }); scab(368, 250, -1); sack(330, 254, 1); sack(92, 262, 0.9); return;
      }
      // 抢粮食的人：扛着袋子往右走；fight 以后丢下袋子跑掉
      const run = f > 0.05;
      for (let n = 0; n < 5; n++) { const x0 = run ? lerp(110 + n * 72, 640 + n * 70, ramp(f, 0.12 + (4 - n) * 0.03, 1)) : ((((n * 118 + now * 26) % 590) + 590) % 590) - 60, y = 240 + (n % 2) * 16; if (n === 2 && !run) continue; person(n % 2 ? 'phil2' : 'phil', x0, y, { step: now * (run ? 10 : 5) + n, lean: run ? 0.2 : 0.3, h1: run ? [24, -62] : [8, -84], h2: run ? [-14, -54] : [2, -80] }); if (!run) sack(x0 - 5, y - 74, 1.05, -0.25); }
      if (!run) { person('phil', 146, 254, { lean: 0.6, h1: [34, -26 + Math.sin(now * 2.4) * 5], h2: [28, -28] }); sack(176, 262, 0.9); }
      if (run) { sack(330, 258, 1, 1.3); sack(120, 264, 0.95, -1.2); sack(388, 246, 0.9, 1.5); for (let n = 0; n < 3; n++) S.sheep(lerp(300, 760, f) + n * 40, 224 + n * 5, 0.9, now, '#e6d8ba'); const cx0 = lerp(-190, 120, ramp(f, 0, 0.95)), mv = f < 0.98; for (let n = 3; n >= 0; n--) { const x = cx0 - 46 - n * 42, y = 244 + (n % 2) * 14; spear(x + 14, y - 22, 66, 0.5); person(MEN[n], x, y, { step: mv ? now * 9 + n : null, lean: 0.2, h1: [24, -50], h2: [-6, -46] }); } person('david', cx0 + 20, 252, { k: 1.04, step: mv ? now * 9 : null, lean: 0.2, h1: [26, -72], h2: [-10, -50] }); sword(cx0 + 47, 178, 0.7); dust(262, now, 0.18); }
    });
  };

  const outside = (v, now, kind, C) => { sky(kind, v, now, { sun: kind === 'night' ? [90, 44, 13] : [330, 60, 18], hills: C.hills }); };
  const DAY = { hills: ['#a8a088', '#94896e'], c: '#d8bd92', d: '#b99b70', hole: '#7a5a44', g: '#c9a672' }, NIGHT = { hills: ['#2c3058', '#262a4c'], c: '#4a4668', d: '#3a3656', hole: '#1a1730', g: '#2e2b48' };

  const room = ({ now, p }) => {
    const v = cam(p, now), L1 = p.light, a = p.ask, T = Math.sin(now * 1.2); S.wash(['#241f3c', '#3a3050']);
    lens(v, 1, () => {
      for (let n = 0; n < 24; n++) box(-420 + RN[n] * 1240, 0 + RN[n + 30] * 200, 28, 3.4, 'rgba(120,100,150,.1)', 1); flat(224, '#2c2440');
      // 窗：对面那户人家，灯亮着
      box(262, 74, 112, 104, '#4c4262', 3); box(270, 82, 96, 88, '#161a3c'); g.save(); g.beginPath(); g.rect(270, 82, 96, 88); g.clip(); for (let n = 0; n < 9; n++) oval(274 + RN[n] * 90, 86 + RN[n + 9] * 22, 0.9, 0.9, '#e6e8ff'); box(282, 108, 80, 70, '#57506f'); box(276, 102, 92, 8, '#433d5c', 1); for (let n = 0; n < 8; n++) box(286 + RN[n + 3] * 60, 116 + RN[n + 13] * 50, 12, 3, 'rgba(30,26,54,.35)', 1); glow(312, 138, 60, 0.75, '255,196,110'); box(300, 124, 24, 24, '#ffd48a', 2); limb([[312, 124], [312, 148]], '#7a5a3a', 2); limb([[300, 136], [324, 136]], '#7a5a3a', 2); box(338, 136, 18, 42, '#2a2440', 2); jar(332, 171, 0.5); g.restore(); limb([[258, 178], [378, 178]], '#5f5478', 5);
      poly([[290, 226], [346, 226], [320, 262], [230, 262]], 'rgba(255,200,120,.09)');
      oil(60, 190, 1.1, now); box(46, 190, 30, 36, '#4a3a44', 2); glow(60, 176, 150, 0.35, '255,180,100');
      if (L1 > 0.02) above(196, 238, L1, now);
      const e = p.eph, lk = p.look, dx = lerp(206, 236, lk), kn = a;
      person('abiathar', lerp(70, 128, e), 250, { step: e > 0.02 && e < 0.98 ? now * 5 : null, nod: 0.12 + 0.2 * a, h1: [27, -52], h2: [22, -48] }); ephod(lerp(70, 128, e) + 28, 206, 0.92);
      person('david', dx, 251, { face: lk > 0.4 ? 1 : -1, sit: kn, seat: 17, nod: lk > 0.4 ? -0.05 : lerp(0.05, lerp(0.3, -0.35, L1), a), lean: 0.08 * a, h1: lk > 0.4 ? [24, -62] : a > 0.4 ? [28, -52 + T] : [30, -56], h2: a > 0.4 ? [24, -48 + T] : undefined, rim: 0.4 * L1, rimC: '255,236,190' });
    });
  };

  const hall = ({ now, p }) => {
    const v = cam(p, now), zi = p.ziph, U = p.up, T = Math.sin(now * 1.6); S.wash(['#6a4a48', '#9a6e56', '#b98a64']);
    lens(v, 0.85, () => { for (let n = 0; n < 30; n++) box(-460 + RN[n] * 1300, -60 + RN[n + 30] * 260, 34, 4, 'rgba(60,30,30,.14)', 1); for (const x of [-110, 30, 170, 410, 540]) { box(x - 12, -140, 24, 370, '#8a5f4a'); box(x + 3, -140, 9, 370, '#74503e'); } box(74, 96, 52, 120, '#f0cf94', 24); box(74, 130, 52, 90, '#f0cf94'); });
    lens(v, 1, () => {
      flat(224, '#7d5646'); poly([[90, 226], [150, 226], [120, 300], [10, 300]], 'rgba(255,226,170,.22)'); poly([[-1600, 236], [1900, 232], [1900, 254], [-1600, 262]], '#8f3f4a'); limb([[-1600, 236], [1900, 232]], '#e0b060', 2);
      // 王的座位，扫罗的矛立在旁边
      box(262, 222, 100, 12, '#5a3a34', 2); box(300, 132, 44, 92, '#6b4530', 6); box(306, 138, 32, 60, '#8f3f4a', 4); box(276, 202, 58, 22, '#6b4530', 3); spear(372, 236, 132);
      person('soldier', 420, 238, { face: -1, h1: [18, -58] }); spear(402, 238, 100);
      const up = U, h = p.hand, sf = p.soft, sx = lerp(300, 274, up); person('saul', sx, lerp(224, 238, up), { k: 1.12, face: -1, sit: 1 - up, seat: 23, lean: 0.1 * sf, nod: lerp(0.06, 0.4, sf), h1: h > 0.4 ? [28, -84 + T * 2] : sf > 0.4 ? [9, -60] : up > 0.5 ? [30, -58 + T * 3] : [24, -40], h2: up > 0.5 ? [14, -50] : undefined });
      if (p.who > 0.5) { person('servant', 150, 242, { lean: 0.3, nod: 0.3, h1: [30, -48 + T * 3], h2: [22, -40] }); }
      if (zi > 0.01) for (const [who, o, q] of [['ziph2', -58, 0], ['ziph', -14, 1], ['man', -100, 0]]) { const x = lerp(-60, 170, zi) + o, mv = zi < 0.98; person(who, x, 243 + (o % 3) * 2, { step: mv ? now * 6 + o : null, lean: q ? 0.12 : 0.05, nod: 0.12, h1: q && !mv ? [36, -66 + T * 4] : [14, -50], h2: [8, -44] }); }
    });
  };

  const wood = ({ now, p }) => {
    const D = p.dawn > 0.5, v = cam(p, now), c = p.come, T = Math.sin(now * 1.3); sky(D ? 'dawn' : 'night', v, now, { sun: D ? [70, 150, 18] : [318, 34, 13], hills: D ? ['#8f7088', '#7a6078'] : ['#2c3058', '#262a4c'], y: 190 });
    const A = D ? ['#5f7a68', '#4f6a5a'] : ['#24395a', '#1e3050'], B = D ? ['#4c7a56', '#3d6547'] : ['#254a50', '#1c3a42'];
    lens(v, 0.6, () => { flat(206, D ? '#6f7a62' : '#1f2a48'); for (let n = 0; n < 15; n++) tree(-460 + n * 92 + RN[n] * 30, 214, 1.05 + RN[n + 9] * 0.4, ...A); });
    lens(v, 1, () => {
      flat(216, D ? '#7f8a60' : '#22304a'); for (let n = 0; n < 40; n++) limb([[-300 + n * 26, 240 + RN[n] * 26], [-298 + n * 26 + T, 232 + RN[n] * 26]], D ? '#a3ad78' : '#35506a', 2);
      if (!D) glow(300, 214, 150, 0.22, '190,210,255'); for (const [x, k] of [[-210, 1.7], [-70, 1.6], [60, 1.75], [470, 1.9], [600, 1.6]]) tree(x, 236, k, ...B); tree(316, 240, 2, ...B); if (p.vow > 0.02) above(238, 236, p.vow * 0.7, now);
      // 大卫：靠着树坐，听见声音，站起来
      const st = ramp(c, 0.55, 0.95), dx = lerp(290, 268, st), sw = p.sword, h = p.hold, vw = p.vow, jx = p.part > 0 ? lerp(214, 40, p.part) : lerp(-20, 214, c), mv = p.part > 0 ? p.part < 0.98 : c > 0.02 && c < 0.49 || c > 0.51 && c < 0.98;
      const shake = h > 0.4 ? Math.sin(now * 9) * 0.5 : 0, hx = 241, hy = 199 + shake;
      person('david', dx, 250, { face: -1, sit: 1 - st, seat: 14, nod: st < 0.3 ? lerp(0.34, -0.02, sw) : 0.02, h1: vw > 0.4 ? [20, -84] : h > 0.4 ? [dx - hx, hy - 250] : sw > 0.4 ? (st > 0.5 ? [9, -48] : [18, -30]) : st > 0.5 ? undefined : [22, -27], h2: st < 0.5 && sw > 0.4 ? [24, -26] : undefined });
      if (st > 0.5) scab(dx, 250, -1); else { put(dx - 34, 243, 1, () => { limb([[0, 0], [38, -3]], '#5a3a28', 6); limb([[38, -3], [46, -3.6]], '#e0b060', 5); limb([[37, -10], [38, 4]], '#e0b060', 3); }, 0.12 - 0.22 * sw); if (sw > 0.4) limb([[dx - 22, 226], [dx - 6, 236]], '#b07850', 6); }
      if (c > 0.01 || p.part > 0) { const lv = p.part > 0.02; if (lv && !mv) person('jonathan', jx, 250, { face: 1, h1: [26, -84 + T * 3] }); else person('jonathan', jx, 250, { face: lv ? -1 : 1, step: mv ? now * 5 : null, nod: 0.04, h1: vw > 0.4 ? [20, -84] : h > 0.4 ? [hx - jx - 3, hy - 250 + 1] : c > 0.4 && !mv && !lv ? [24, -58] : undefined, h2: h > 0.4 ? [hx - jx - 7, hy - 247] : undefined }); }
      for (const [x, k] of [[-20, 1.2], [420, 1.3], [500, 1.1]]) bush(x, 262, k, D ? '#5f8a58' : '#1e3d48'); if (D) dust(262, now, 0.08);
    });
  };

  const HILL = { hills: ['#c79a7c', '#b5866a'] };
  /** 玛云的大岩石底下 */
  const under = ({ now, p }) => {
    const v = cam(p, now), n = p.near, T = Math.sin(now * 1.5); sky('noon', v, now, { sun: [70, 26, 18], ...HILL });
    lens(v, 1, () => {
      flat(220, '#d0a077'); poly([[-1500, 236], [-1500, 170], [-230, 168], [-120, 196], [-60, 232]], '#b07a5c'); poly([[-70, 238], [-130, 180], [-200, 150], [-1500, 150], [-1500, 238]], '#a57052');
      // 近了就冒出矛尖：左边的高坡上一排，头顶的大岩石后面一排
      const top = (x) => (x < 300 ? lerp(62, 40, (x - 226) / 74) : lerp(40, 84, (x - 300) / 72));
      if (n > 0.02) for (let i = 0; i < 9; i++) { soldier(-52 + i * 16, lerp(200, 128, n) + i * 7 + 20, 1.9, '#8c3a34', '#a0653f'); soldier(238 + i * 15, top(238 + i * 15) + lerp(46, 16, n), 1.9, '#8c3a34', '#a0653f'); }
      poly([[-1500, 240], [-1500, 110], [-190, 118], [-60, 138], [30, 176], [96, 204], [150, 238]], '#b98262'); limb([[-60, 138], [-30, 180], [-50, 230]], '#a06c50', 3);
      // 大岩石
      poly([[204, 238], [212, 170], [196, 120], [226, 62], [300, 40], [372, 84], [1900, 70], [1900, 240]], '#a06c50'); poly([[226, 62], [300, 40], [372, 84], [330, 110], [262, 96]], '#c08a68'); poly([[262, 96], [330, 110], [318, 238], [252, 238]], '#8c5c44'); limb([[300, 116], [286, 160], [296, 206]], '#74493a', 3); limb([[372, 84], [1900, 70]], '#c08a68', 5);
      poly([[150, 238], [320, 236], [420, 262], [120, 264]], 'rgba(70,40,50,.24)');
      const e = p.ease; for (const [i, x, y] of [[0, 92, 246], [1, 58, 254], [2, 128, 250], [3, 24, 248]]) { const f = i % 2 ? 1 : -1; person(MEN[i], x, y, { face: n > 0.4 ? f : 1, nod: n > 0.4 ? -0.12 : 0.05, lean: e > 0.4 ? 0.14 : 0, h1: e > 0.4 ? [18, -34] : [16, -56] }); if (e < 0.4) spear(x + (n > 0.4 ? f : 1) * 16, y, 86); }
      person('man2', 258, 254, { face: 1, nod: n > 0.4 ? -0.25 : 0.04, h1: [18, -58] }); spear(276, 254, 86);
      const lk = n > 0.4 ? Math.sin(now * 1.1) > 0 ? 1 : -1 : -1; person('david', 206, 252, { k: 1.04, face: lk, lean: n > 0.4 ? -0.06 : 0, nod: e > 0.4 ? 0.12 : -0.05, h1: n > 0.4 ? [12, -50] : e > 0.4 ? [14, -72] : [28, -62 + T * 2], h2: n > 0.4 ? [-16, -58] : undefined }); scab(206, 252, lk, 1.04);
      for (let i = 0; i < 4; i++) if (n > 0.3) { const u = (((now * 0.7 + i * 0.27) % 1) + 1) % 1; rock(330 - u * 40 + i * 9, 60 + u * 190, 0.24, '#7d5240', '#6a4436'); }
    });
  };

  /** 一座山，两队人 */
  const mount = ({ now, p }) => {
      const v = cam(p, now), a = p.a, q = p.shut; sky('noon', v, now, { sun: [330, 10, 18], ...HILL, y: 210 }); lens(v, 1, () => {
        flat(226, '#d8ab80'); poly([[-150, 250], [-60, 170], [20, 120], [90, 40], [150, 14], [196, -16], [238, 30], [300, 62], [372, 150], [450, 196], [540, 250]], '#a87256'); poly([[196, -16], [238, 30], [300, 62], [372, 150], [450, 196], [540, 250], [250, 250], [226, 150], [244, 80]], '#8a5a45'); poly([[196, -16], [238, 30], [212, 50], [170, 30], [150, 14]], '#d0a07c'); for (const k of [[[60, 110], [50, 170], [20, 210]], [[130, 70], [140, 140], [110, 200]], [[300, 100], [320, 160], [360, 210]]]) limb(k, '#7d503d', 3.4);
        poly([[-1600, 246], [1900, 246], [1900, 900], [-1600, 900]], '#cf9f74'); const go = q > 0.5 ? -1 : 1, base = q > 0.5 ? lerp(60, -16, 1 - a) : lerp(-90, 72, a);
        for (let n = 0; n < (q > 0.5 ? 15 : 26); n++) soldier(base - n * 11 * (q > 0.5 ? -1 : 1) - (q > 0.5 ? 0 : 26) + (q > 0.5 ? 20 : 0), 252 + (n % 3) * 4, 1.15, ['#8c3a34', '#7a5a44'][n % 2], '#a0653f'); person('saul', base, 262, { k: 0.52, big: 0.62, face: go, step: now * 6, nod: q > 0.5 ? 0.16 : 0, h1: [22, -62] });
        if (a > 0.8 && q < 0.5) for (let n = 0; n < 10; n++) soldier(lerp(620, 470, ramp(a, 0.8, 0.9)) + n * 11, 252 + (n % 3) * 4, 1.15, '#8c3a34', '#a0653f');
        const D = q > 0.5 ? 330 : lerp(300, 372, a); for (let n = 0; n < 11; n++) folk(D - 18 - n * 10, 254 + (n % 3) * 4, 1.2, COL[n % 5], now, q < 0.5, n); person('david', D, 264, { k: 0.52, step: q > 0.5 ? null : now * 8, lean: q > 0.5 ? 0 : 0.1, face: q > 0.5 ? -1 : 1 });
        if (q < 0.5 && a > 0.72) for (let n = 0; n < 5; n++) { const u = (((now * 0.6 + n * 0.21) % 1) + 1) % 1; rock(292 + u * 60 + n * 9, 92 + u * 150, 0.2 + (n % 2) * 0.1, '#6f4636', '#5f3b2e'); } dust(266, now, 0.16);
      });
    };

  return {
    camp, campAsk: camp, floor, floorSafe: (q) => floor({ ...q, p: { ...q.p, safe: 1 } }), room, hall, hallZiph: hall, wood, woodDawn: wood, under, mount, mountLast: mount,
    gate({ now, p }) {
      const v = cam(p, now), u = p.u, T = Math.sin(now * 1.8); outside(v, now, 'day', DAY); lens(v, 1, () => {
        wall(230, 232, DAY.c, DAY.d, '#8a6a4e'); box(196, 200, 68, 32, '#e6cfa4'); house(230, 226, 0.6); poly([[194, 232], [194, 178], [176, 186], [176, 240]], '#7a5238'); poly([[266, 232], [266, 178], [284, 186], [284, 240]], '#7a5238'); flat(232, DAY.g); poly([[196, 232], [264, 232], [330, 300], [90, 300]], '#dcbf8c');
        for (const x of [120, 150, 330, 356]) folk(x, 142, 1.25, COL[x % 5], now, 1, x); // 城墙上的人
        person('woman', 292, 246, { face: -1, h1: [30, -56 + T], h2: [24, -52 + T] }); jar(262, 192 + T, 0.62); person('woman2', 336, 250, { face: -1, h1: [30, -54 - T], h2: [24, -52] }); oval(306, 194 - T, 13, 4.6, '#c98f4a'); oval(306, 192.6 - T, 10, 3, '#e2b06a'); person('child', 366, 256, { k: 0.66, face: -1, h1: [18, -96 + T * 4] });
        const x = lerp(-60, 206, u), mv = u < 0.98; for (let n = 3; n >= 0; n--) { person(MEN[n], x - 52 - n * 44, 250 + (n % 2) * 8, { step: mv ? now * 6 + n : null, h1: [16, -56] }); spear(x - 35 - n * 44, 250 + (n % 2) * 8, 82); } person('david', x, 254, { k: 1.03, step: mv ? now * 6 : null, h1: mv ? undefined : [26, -58] }); scab(x, 254);
      });
    },
    /** 祭司逃到城里，手里拿着以弗得 */
    priest({ now, p }) {
      const v = cam(p, now), u = p.u, x = lerp(-40, 150, u), mv = u < 0.98; sky('dusk', v, now, { sun: [40, 120, 18], hills: ['#8a5f80', '#75506f'] }); lens(v, 1, () => {
        house(330, 230, 1.9, 1); house(438, 232, 2, 0); house(-130, 230, 1.9, 0); house(20, 226, 1.4, 1); house(-240, 232, 2, 1); flat(228, '#9a6a58'); poly([[-1600, 240], [1900, 238], [1900, 262], [-1600, 268]], '#b98268');
        person('abiathar', x, 250, { step: mv ? now * 7 : null, lean: mv ? 0.12 : 0.18, nod: mv ? 0 : 0.2, h1: [28, -56], h2: [23, -52] }); ephod(x + 30, 200, 1); person('david', 236, 250, { face: -1, h1: u > 0.9 ? [36, -62] : undefined, nod: 0.08 }); person('brother', 284, 248, { face: -1, h1: [12, -50] });
      });
    },
    /** 城门里面，夜里：门合上，门闩落下 */
    bar({ s, now, p }) {
      const v = cam(p, now), c = ramp(s, 0.4, 2.6), d = ramp(s, 3, 3.9); S.wash(['#0f1434', '#1f2450', '#3a3f70']); lens(v, 0.12, () => stars(0.8, now)); lens(v, 1, () => {
        box(-1500, 50, 3600, 190, '#4a4262'); for (let n = 0; n < 50; n++) box(-400 + RN[n] * 1200, 58 + RN[n + 50] * 160, 24, 8, '#3d3654', 1); for (let x = -1500; x < 1900; x += 28) box(x, 38, 16, 14, '#4a4262'); box(108, 78, 184, 156, '#1d2148', 4); for (let n = 0; n < 9; n++) oval(116 + RN[n] * 168, 84 + RN[n + 9] * 60, 1, 1, '#e6e8ff'); poly([[108, 214], [180, 200], [292, 210], [292, 234], [108, 234]], '#2c2f58');
        const w = lerp(26, 92, c); for (const f of [-1, 1]) { const x0 = f < 0 ? 108 : 292; poly([[x0, 78], [x0 - f * w, 78 + (92 - w) * 0.12], [x0 - f * w, 236 + (92 - w) * 0.1], [x0, 234]], '#7a5238'); for (let n = 1; n < 4; n++) limb([[x0 - (f * w * n) / 4, 80], [x0 - (f * w * n) / 4, 234]], '#5f3f2c', 2); for (const y of [104, 206]) limb([[x0, y], [x0 - f * w * 0.9, y]], '#3a3040', 5); }
        flat(234, '#3a3050'); glow(330, 170, 170, 0.5, '255,170,90'); box(318, 152, 6, 40, '#4a3a44'); blaze(321, 154, 13, 20, now);
        const by = lerp(96, 158, d * d); for (const x of [128, 272]) { box(x - 8, 152, 16, 20, '#2f2838', 2); } limb([[96, by], [304, by]], '#a8743f', 13); limb([[96, by - 3], [304, by - 3]], '#c8935a', 3); for (const x of [128, 272]) box(x - 8, 166, 16, 6, '#1f1a28', 1);
        person('man', 104, 250, { h1: [d > 0.9 ? 12 : 20, d > 0.9 ? -50 : by - 246 > -96 ? by - 246 : -96] }); person('man2', 300, 250, { face: -1, h1: [d > 0.9 ? 12 : 20, d > 0.9 ? -50 : by - 246 > -96 ? by - 246 : -96] }); person('david', 214, 262, { k: 1.08, face: 1, nod: -0.06, h1: [9, -46] }); scab(214, 262, 1, 1.08);
      });
    },
    /** 夜里走出城；拉远时看见城墙前面空空的 */
    leave({ now, p }) {
      const v = cam(p, now), u = p.u; outside(v, now, 'night', NIGHT); lens(v, 1, () => {
        wall(330, 232, NIGHT.c, NIGHT.d, NIGHT.hole); fade(0.9, () => { glow(392, 120, 26, 0.8, '255,196,110'); box(387, 114, 9, 13, '#ffd48a', 1); }); flat(232, NIGHT.g); poly([[296, 232], [364, 232], [240, 268], [-1500, 290], [-1500, 250], [120, 250]], '#3d3a5e');
        const far = v.z < 1; for (let n = 0; n < 26; n++) { const x = lerp(330, 286 - n * 15, u) - now * 3 % 15 - (far ? 230 : 0); if (x > 318) continue; folk(x - 170, 244 + (n % 3) * 2, 1.2, ['#6a6488', '#565a7c', '#7a6a80'][n % 3], now, 1, n); }
        if (far) return; const x = lerp(330, 120, u); for (const [i, o] of [[2, 116], [1, 70], [0, 36]]) if (x + o < 336) person(MEN[i], x + o, 250 + i * 3, { face: -1, step: now * 5 + i, nod: 0.14, h1: [16, -54] }); person('david', x, 256, { k: 1.03, face: -1, step: now * 5, nod: 0.16 }); scab(x, 256, -1); poly([[-1600, 200], [1900, 200], [1900, 900], [-1600, 900]], 'rgba(20,20,54,.22)');
      });
    },
    /** 扫罗召集全体百姓 */
    host({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [330, 124, 22], hills: ['#8a5f80', '#75506f'] }); lens(v, 0.8, () => { flat(208, '#8f5f5a'); for (let r = 0; r < 4; r++) for (let n = 0; n < 34; n++) soldier(-330 + n * 27 + r * 9, 216 + r * 9, 1.05 + r * 0.12, ['#8c3a34', '#7a5a44', '#6a5070'][(n + r) % 3], '#a0653f'); });
      lens(v, 1, () => { flat(252, '#7d4f4c'); for (const [x, c] of [[60, '#8f3f4a'], [360, '#8f3f4a']]) S.banner(x, 262, 120, c, now); person('soldier', 172, 260, { h1: [18, -58] }); spear(190, 260, 100); person('soldier', 300, 260, { h1: [18, -58] }); spear(318, 260, 100); person('saul', 236, 264, { k: 1.14, h1: [30, -84 + Math.sin(now * 1.6) * 2], h2: [6, -48] }); kspear(271, 262, 128); });
    },
    /** 西弗的山地：崖上的山寨，放哨的人，远处的尘土 */
    wilds({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [80, 24, 17], hills: ['#c9a488', '#b88f72'], y: 190 }); lens(v, 0.7, () => { ridge(206, 26, '#b07f62', 0.02, 2); });
      lens(v, 0.85, () => { flat(216, '#d3a57c'); const x = 300 + Math.sin(now * 0.12) * 40; for (let n = 0; n < 9; n++) oval(x - n * 15, 206 - (n % 3) * 6, 16 + n * 1.6, 9 + (n % 4) * 2, `rgba(244,220,184,${0.6 - n * 0.045})`); for (let n = 0; n < 9; n++) soldier(x + 4 + n * 6, 214, 0.55, '#8c3a34', '#a0653f'); });
      lens(v, 1, () => { poly([[-1500, 900], [-1500, 120], [-120, 128], [30, 122], [112, 138], [158, 152], [176, 196], [214, 236], [270, 300], [270, 900]], '#a06c50'); poly([[-1500, 120], [-120, 128], [30, 122], [112, 138], [158, 152], [60, 158], [-1500, 162]], '#c08a68'); for (const [a, b, c] of [[-40, 176, 250], [60, 180, 262], [130, 190, 280]]) limb([[a, b], [a + 14, (b + c) / 2], [a + 4, c]], '#85553f', 3);
        // 趴着的人
        put(104, 146, 1, () => { limb([[-44, -4], [-22, -5]], '#a08358', 11); limb([[-24, -6], [4, -13]], '#a08358', 14); limb([[2, -14], [16, -2], [28, -1]], '#a26a44', 6); oval(16, -20, 9.6, 10, '#3a2a22'); oval(19, -19, 7.6, 8.6, '#a26a44'); limb([[-62, -3], [-44, -4]], '#a26a44', 6); });
        person('david', 26, 132, { k: 0.62, h1: [22, -72] }); person('man2', -22, 132, { k: 0.6 }); person('man', -58, 134, { k: 0.6, sit: 1, seat: 12 }); });
    },
    /** 夜里，一点点火 */
    embers({ now, p }) {
      const v = cam(p, now), q = 0.8 + 0.2 * Math.sin(now * 2.6); sky('night', v, now, { hills: ['#1e2248', '#191c3e'] }); lens(v, 1, () => {
        flat(218, '#1c1a34'); poly([[-1500, 236], [-1500, -60], [-60, 40], [20, 150], [60, 236]], '#15132a'); poly([[1900, 236], [1900, -40], [460, 40], [380, 150], [340, 236]], '#15132a');
        glow(200, 246, 90 * q, 0.75, '255,130,70'); person('man', 118, 250, { sit: 1, seat: 12, legs: 'cross', nod: 0.4, lean: 0.2, h1: [30, -26] }); person('david', 282, 250, { face: -1, sit: 1, seat: 12, legs: 'cross', nod: 0.2, lean: 0.16, h1: [44, -26 + Math.sin(now * 1.2)], h2: [36, -22] });
        for (const [x, y] of [[180, 252], [194, 257], [212, 256], [222, 251], [200, 249]]) rock(x, y, 0.32, '#4a4462', '#38334f'); for (const [x, r] of [[190, 0.2], [204, -0.25], [212, 0.1]]) put(x, 250, 1, () => limb([[-9, 0], [9, 0]], '#d8502c', 4), r); blaze(201, 250, 10, 8 * q, now); poly([[-1600, -900], [1900, -900], [1900, 900], [-1600, 900]], 'rgba(10,10,34,.2)');
      });
    },
    /** 西弗人带路，扫罗的人马跟在后面 */
    trail({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [70, 126, 20], hills: ['#8a5f80', '#75506f'] }); lens(v, 0.8, () => { flat(212, '#a06a5a'); for (let n = 0; n < 44; n++) soldier(150 - n * 15 + (now * 7) % 15, 220 + (n % 3) * 4, 1.1, ['#8c3a34', '#7a5a44'][n % 2], '#a0653f'); });
      lens(v, 1, () => { flat(232, '#8f5c50'); poly([[-1600, 250], [1900, 244], [1900, 268], [-1600, 278]], '#b07a62'); const T = Math.sin(now * 1.4) * 2; person('ziph', 322, 252, { step: now * 5, h1: [36, -72 + T] }); person('ziph2', 278, 256, { step: now * 5 + 1, h1: [14, -50] }); person('saul', 188, 258, { k: 1.12, step: now * 5, h1: [26, -62] }); kspear(217, 248, 120, 0.06); for (const [x, o] of [[124, 0], [82, 1.5]]) { person('soldier', x, 256, { step: now * 5 + o, h1: [18, -58] }); spear(x + 18, 254, 96); } dust(268, now, 0.18); });
    },
    /** 山的这一边：使者来了，扫罗转身 */
    saulside({ now, p }) {
      const v = cam(p, now), m = p.msg, t = p.turn, q = p.go, T = Math.sin(now * 2); sky('noon', v, now, { sun: [60, 24, 18], ...HILL }); lens(v, 1, () => {
        flat(222, '#d0a077'); poly([[250, 240], [300, 160], [330, 80], [400, 30], [470, -60], [640, -150], [1900, -150], [1900, 260]], '#a87256'); poly([[400, 30], [470, -60], [640, -150], [1900, -150], [1900, -60], [560, 20], [430, 90]], '#c08a68'); limb([[380, 100], [370, 170], [400, 230]], '#7d503d', 3.4);
        const mv = q > 0.02 && q < 0.99, sx = lerp(236, -40, q), f = q > 0.02 ? -1 : t > 0.3 ? 1 : m > 0.6 ? -1 : 1; for (const [x, o] of [[300, 0], [338, 1.4]]) { const X = lerp(x, x - 250, q); person('soldier', X, 248 - o * 3, { face: q > 0.02 ? -1 : 1, step: mv ? now * 6 + o : null, h1: [18, -58] }); spear(X + (q > 0.02 ? -18 : 18), 248 - o * 3, 96); }
        const mx = q > 0.02 ? lerp(150, -120, q) : lerp(-120, 150, m), rn = m > 0.02 && m < 0.98; person('servant', mx, 252, { face: q > 0.02 ? -1 : 1, step: rn ? now * 10 : mv ? now * 7 : null, lean: rn ? 0.22 : 0.2, h1: rn ? [24, -60] : [36, -62 + T * 4], h2: rn ? [-12, -52] : [6, -40] });
        person('saul', sx, 254, { k: 1.12, face: f, step: mv ? now * 5 : null, nod: t > 0.3 ? -0.14 : 0.04, h1: t > 0.3 ? [27, -60] : [24, -60], h2: [6, -46] }); kspear(sx + f * 27, 252, 122); dust(262, now, 0.14);
      });
    },
    /** 分开之岩：一块大石头，两边各一条路 */
    parting({ now, p }) {
      const v = cam(p, now), d = p.far; sky('dusk', v, now, { sun: [70, 128, 20], hills: ['#9a6a80', '#85586c'] }); lens(v, 0.85, () => { flat(208, '#b07a62'); for (let n = 0; n < 8; n++) oval(lerp(40, -70, d) - n * 13, 205 - (n % 3) * 5, 15, 8, `rgba(246,214,176,${0.6 - n * 0.06})`); for (let n = 0; n < 12; n++) soldier(lerp(46, -64, d) - n * 6, 212, 0.6, '#6d3440', '#7a4a3a'); });
      lens(v, 1, () => {
        flat(228, '#9a6452'); poly([[-1600, 250], [90, 240], [130, 258], [-1600, 290]], '#c08a6c'); poly([[1900, 250], [300, 240], [270, 258], [1900, 290]], '#c08a6c'); poly([[96, 250], [104, 190], [90, 150], [130, 116], [176, 112], [186, 172], [180, 250]], '#8a5644'); poly([[90, 150], [130, 116], [176, 112], [150, 142]], '#c98f6e'); poly([[196, 250], [204, 176], [200, 112], [256, 106], [304, 146], [296, 196], [312, 250]], '#7a4a3c'); poly([[200, 112], [256, 106], [304, 146], [250, 136]], '#c98f6e');
        person('david', 226, 113, { k: 0.72, face: -1, h1: [14, -72] }); scab(226, 113, -1, 0.72); for (const [i, x] of [[0, 330], [1, 366], [2, 400]]) person(MEN[i], x, 246 + i * 3, { k: 0.72, face: -1, sit: i ? 1 : 0, seat: 12, legs: 'cross', nod: 0.1, h1: [18, -40] });
      });
    },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
