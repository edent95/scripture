// 《约书亚记》第 1 章，「讲成故事」的写法：一直走在摩西后面的约书亚，前面忽然没有人了；「你要刚强，要壮胆」他听了四遍，第四遍是从百姓口里说出来的。
// 约旦河、营地、山坡在 joshua-stage.js；羊圈、旧日的旷野、夜路、书卷在这里。上帝只有光。
import { lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { JOSHUA_FOLK, JERICHO, joshuaStage } from './joshua-stage.js';
import { RN, chain } from './people.js';

const MORE = { ...JOSHUA_FOLK, eastwoman: { ...FOLK.woman, cloth: '#5a7a8f', top: '#5a7a8f', shade: '#435e70', sash: '#f0d9a0', wrap: '#d9c9a4', band: '#435e70' } };
const CAMP = { cx: 200, cy: 150, z: 0.7 };
const RIVER = { cx: 200, cy: 150, z: 0.8, jx: -30, kneel: 0, nod: 0, hand: 0, fist: 0, light: 0 };
const TENT = { cx: 200, cy: 160, z: 0.9, jx: 330, say: 0 };
const EAST = { cx: 200, cy: 150, z: 0.75, jx: 470, say: 0, back: 0, go: 0, up: 0, nod: 0, hold: 0 };
const START = {
  camp: CAMP, walk: { cx: 200, cy: 150, z: 0.8 }, mourn: { cx: 200, cy: 170, z: 1 }, behind: { cx: 200, cy: 150, z: 0.9 }, ahead: { cx: 180, cy: 150, z: 1.2 },
  river: RIVER, land: { cx: -260, cy: 130, z: 0.85 }, spies: { cx: 160, cy: 110, z: 0.6 }, waits: { cx: 200, cy: 160, z: 1 },
  riverB: { ...RIVER, jx: 86 }, scroll: { cx: 200, cy: 150, z: 1 }, read: { cx: 200, cy: 160, z: 1 }, path: { cx: 200, cy: 140, z: 0.8, go: 0 },
  tent: TENT, bake: { cx: 200, cy: 170, z: 1 }, child: { cx: 200, cy: 170, z: 1 }, tentB: { ...TENT, jx: 214 },
  east: { ...EAST, cx: 120 }, promise: { cx: 200, cy: 150, z: 1 }, eastB: { ...EAST, jx: 292 }, march: { cx: 200, cy: 150, z: 0.8 }, eastC: { ...EAST, jx: 292, z: 1.1 }, eastD: { ...EAST, jx: 292, go: 1, up: 1, hold: 1, z: 1.4 },
  once: { ...RIVER, jx: 86, kneel: 1, light: 1 }, onceB: { ...RIVER, jx: 86, kneel: 1, light: 0.8, cx: 100, cy: 180, z: 1.6 }, riverN: { ...RIVER, jx: 0 }, hush: { cx: 200, cy: 160, z: 0.9, near: 0 },
};
export const BEATS = chain(START, [
  ['约旦河从北边流下来', 'camp', 7, { cx: 110, cy: 176, z: 1.1 }],
  ['是摩西带他们走出来的', 'walk', 8, { cx: 220, cy: 160, z: 1.2 }],
  ['可是摩西死了', 'mourn', 6, { cx: 190, cy: 180, z: 1.3 }],
  ['从年轻时就跟在摩西后面', 'behind', 8, { cx: 200, cy: 160, z: 1.35 }],
  ['约书亚走到河边，像平常一样', 'river', 6, { cx: 90, cy: 170, z: 1.35, jx: 84 }],
  ['前面没有人', 'river', 6, { cx: 200, cy: 140, z: 0.75 }],
  ['我的仆人摩西死了', 'river', 7, { cx: 120, cy: 140, z: 1.25, light: 1, nod: -0.2 }],
  ['带着这全体百姓过这条约旦河', 'river', 6, { cx: 236, cy: 156, z: 1.15, light: 0.7, nod: 0 }],
  ['约书亚低头看自己的脚', 'river', 6, { cx: 116, cy: 234, z: 3, jx: 102, light: 0.4, nod: 0.5 }],
  ['南边是旷野，北边是', 'land', 8, { cx: 560, cy: 130, z: 0.85 }],
  ['要到太阳落下去的那片大海', 'land', 8, { cx: 1080, cy: 140, z: 1.05 }],
  ['摩西派十二个人进去探地', 'spies', 8, { cx: 150, cy: 150, z: 0.95 }],
  ['有摩西在营里等他回来', 'waits', 7, { cx: 190, cy: 170, z: 1.4 }],
  ['我怎样与摩西同在', 'riverB', 6, { cx: 130, cy: 130, z: 1, light: 1, nod: -0.2 }],
  ['约书亚跪了下来', 'riverB', 6, { cx: 96, cy: 200, z: 2, kneel: 1, nod: 0.3 }],
  ['你要刚强，要壮胆！', 'riverB', 6, { cx: 170, cy: 130, z: 0.72 }],
  ['你要刚强，大大壮胆', 'riverB', 6, { cx: 92, cy: 186, z: 2.4, nod: -0.15 }],
  ['跟着一卷书', 'scroll', 7, { cx: 200, cy: 160, z: 1.7 }],
  ['你要昼夜低声诵读', 'read', 7, { cx: 190, cy: 176, z: 1.6 }],
  ['像一个人走夜路', 'path', 7, { cx: 200, cy: 150, z: 1, go: 0.4 }],
  ['一步，再一步', 'path', 7, { cx: 214, cy: 178, z: 1.9, go: 1 }],
  ['我不是吩咐过你吗', 'once', 6, { cx: 100, cy: 160, z: 1.4, nod: 0.1 }],
  ['它在抖吗', 'once', 6, { cx: 112, cy: 206, z: 3.6, hand: 1, fist: 1, nod: 0.45 }],
  ['因为你无论往哪里去', 'once', 7, { cx: 190, cy: 120, z: 0.68, hand: 0, light: 1, nod: -0.25 }],
  ['四周又静下来', 'once', 6, { cx: 200, cy: 170, z: 1, light: 0, kneel: 0, nod: 0 }],
  ['官长们在大帐篷前面等着', 'tent', 7, { cx: 170, cy: 160, z: 1.05, jx: 214 }],
  ['所有人都看着他', 'tent', 5, { cx: 214, cy: 162, z: 2.1 }],
  ['你们走遍营里', 'tent', 6, { cx: 180, cy: 168, z: 1.4, say: 1 }],
  ['女人们磨面', 'bake', 7, { cx: 200, cy: 196, z: 1.6 }],
  ['一个孩子跑到河边', 'child', 7, { cx: 150, cy: 190, z: 1.6 }],
  ['约书亚也还不知道', 'tentB', 5, { cx: 226, cy: 160, z: 1.7 }],
  ['羊正在吃草', 'east', 7, { cx: 170, cy: 160, z: 1 }],
  ['他们答应过摩西', 'promise', 7, { cx: 200, cy: 170, z: 1.4 }],
  ['约书亚走到他们中间', 'east', 6, { cx: 230, cy: 170, z: 1.25, jx: 292 }],
  ['你们的妻子、孩子和牲畜', 'eastB', 6, { cx: 30, cy: 186, z: 1.55, say: 1 }],
  ['所有的勇士却要带着兵器', 'march', 7, { cx: 230, cy: 170, z: 1.2 }],
  ['才可以回到你们产业的地方', 'eastC', 5, { cx: 268, cy: 164, z: 1.6, say: 1 }],
  ['一个男人回头看了看', 'eastC', 6, { cx: 84, cy: 184, z: 1.6, back: 1, say: 0 }],
  ['从墙边拿起了枪', 'eastC', 6, { cx: 70, cy: 184, z: 1.9, go: 1 }],
  ['你差我们到哪里去', 'eastC', 6, { cx: 200, cy: 160, z: 1.05, back: 0, hold: 1 }],
  ['其他人也站了起来', 'eastC', 6, { cx: 210, cy: 170, z: 1.5, up: 1 }],
  ['把他和摩西放在同一句话里', 'eastC', 6, { cx: 290, cy: 158, z: 2.3 }],
  ['只愿耶和华你的上帝', 'ahead', 7, { cx: 210, cy: 160, z: 1 }],
  ['话说得很重', 'eastD', 5, { cx: 200, cy: 150, z: 0.95 }],
  ['拿枪的男人又添了一句', 'eastD', 6, { cx: 166, cy: 162, z: 2.1 }],
  ['约书亚抬起头', 'eastD', 5, { cx: 288, cy: 154, z: 2.6, nod: -0.12 }],
  ['河边只有他一个人', 'onceB', 6, { cx: 130, cy: 150, z: 0.95 }],
  ['他又走到水边', 'riverN', 7, { cx: 150, cy: 176, z: 1.4, jx: 146 }],
  ['有几点灯火', 'riverN', 7, { cx: 420, cy: 178, z: 2.3 }],
  ['叫来两个人', 'hush', 8, { cx: 196, cy: 176, z: 1.75, near: 1 }],
]);

const sets = (K) => {
  const S = bibleStage(K, MORE), J = joshuaStage(S, K), { poly, limb, box, oval, glow, put, wash, lens, person, sheep, bush, rock, tent, sky, above, cam, flat } = S;
  const br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5, ov = (x) => ((x % 1) + 1) % 1;
  const spear = (x, y, h = 116, rot = 0) => put(x, y, 1, () => { limb([[0, 0], [0, -h]], '#8a5a34', 3); poly([[-4.6, -h + 2], [0, -h - 15], [4.6, -h + 2]], '#c3cbd0'); limb([[-3, -h + 4], [3, -h + 4]], '#b8433a', 3); }, rot);
  const river = (time) => ({ s, now, p, B }) => {
    const v = cam(p, now); J.jordan(v, now, { time, flood: 0.6, plants: time !== 'night' }); if (p.light > 0.01) lens(v, 1, () => above(p.jx + 10, 190, p.light, now));
    lens(v, 1, () => {
      const moving = B.p.jx > p.jx + 0.8, wet = p.jx > 124, y = J.bed(p.jx) + (wet ? 2 : 0), q = p.kneel, tremble = p.hand * (1 - p.fist) * Math.sin(now * 26) * 1.6;
      person('joshua', p.jx, y, { face: 1, sit: 0.72 * q, seat: 18, lean: 0.06 * q + (moving ? 0.08 : 0), nod: p.nod, breath: br(now), step: moving ? now * 6.4 : null, h1: q > 0.4 ? [lerp(22, 27, p.hand), lerp(-26, -38, p.hand) + tremble] : null, h2: q > 0.4 ? [18, -24] : null });
      if (p.hand > 0.3) { const hx = p.jx + 27, hy = y - 38 + tremble; for (let n = 0; n < 4; n++) { const a = lerp(n * 0.26 - 0.5, 1.9, p.fist), l = lerp(7, 3.4, p.fist); limb([[hx + 1.5, hy - 2 + n * 1.4], [hx + 1.5 + Math.cos(a) * l, hy - 2 + n * 1.4 + Math.sin(a) * l]], n % 2 ? '#a56b45' : '#96603c', 2); } }
      if (wet) J.wade(p.jx, now, { time, y: y - 1 });
    });
  };
  const camp = (v, now, time) => J.gilgal(v, now, { time, stones: 0, city: 0 });
  /** 山脊上一前一后走着的人 */
  const ridgeWalk = (v, now, f) => { sky('dusk', v, now, { sun: [250, 128, 22], hills: ['#7f5a80', '#64456a'] }); lens(v, 0.8, () => S.ridge(232, 16, '#54395e', 0.012, 2)); lens(v, 1, () => { const top = (x) => 240 + 4 * Math.sin((x + now * 40) * 0.02); const q = [[-1500, 900]]; for (let x = -1500; x <= 1900; x += 20) q.push([x, top(x)]); q.push([1900, 900]); poly(q, '#3f2c4c'); for (let n = 0; n < 9; n++) { const x = ov((n * 170 - now * 40) / 1530) * 1530 - 560; n % 2 ? rock(x, top(x) + 4, 0.5 + RN[n] * 0.4, '#5a4260', '#4a3452') : bush(x, top(x) + 4, 0.7, '#4f4a5a'); } f(top); }); };
  const east = ({ s, now, p, B }) => {
    const v = cam(p, now); J.hills(v, now, { time: 'day', town: 0, road: 0 });
    lens(v, 1, () => {
      // 石头房子和羊圈
      S.house(-96, 236, 2, 0); for (const [x, k, f, gz] of [[-20, 1, 1, 1], [16, 0.92, -1, 0], [44, 1, 1, 1]]) sheep(x, 234, k, now, '#f2ead9', f, gz * (0.5 + 0.5 * Math.sin(now * 0.5 + x))); for (let r = 0; r < 3; r++) for (let n = 0; n < 9; n++) box(-46 + n * 14 + (r % 2) * 6, 246 - r * 8, 13, 8, (n + r) % 3 ? '#c9b894' : '#a89878', 3);
      for (const [x, k, f] of [[392, 1, -1], [440, 0.9, 1], [520, 1, -1], [600, 1, 1]]) sheep(x, 238 + (x % 7), k, now, x === 440 ? '#8a6f5a' : '#f2ead9', f, 0.5 + 0.5 * Math.sin(now * 0.4 + x));
      if (p.hold < 0.5 && !(p.go > 0.85)) spear(68, 252, 112, 0.1); spear(56, 252, 104, 0.14);
      person('eastwoman', -4, 256, { face: 1, breath: br(now, 2), h1: [14, -52], h2: [12, -48] }); person('child', 30, 258, { k: 0.6, face: 1, breath: br(now, 1) });
      // 拿枪的那个男人
      const w = ramp(p.go, 0, 0.8) * (1 - ramp(p.hold, 0, 0.9)), mx = 140 - 52 * w, face = p.back > 0.5 || w > 0.2 && p.hold < 0.3 ? -1 : 1, moving = (B.p.go > p.go + 0.02) || (B.p.hold > p.hold + 0.02), has = p.go > 0.85 || p.hold > 0.1; person('eastman', mx, 250, { face, step: moving ? now * 6 : null, breath: br(now), h1: has ? [18, -62] : p.go > 0.4 ? [20, -58] : null }); if (has) spear(mx + 18 * face, 252, 116);
      // 坐着的几个，后来站起来
      for (const [w2, x, o] of [['eastman2', 190, 0], ['brother2', 226, 0.15]]) { const u = ramp(p.up, o, 0.7 + o); rock(x - 4, 244, 0.86, '#b3a58c', '#93866f'); person(w2, x, 248, { face: 1, sit: 1 - u, seat: 19, nod: -0.1 * (1 - u), breath: br(now, x) }); }
      const walk = B.p.jx < p.jx - 0.8; person('joshua', p.jx, 250, { face: -1, step: walk ? now * 6 : null, nod: p.nod, breath: br(now, 4), h1: p.say > 0.02 ? [lerp(6, 25, p.say), lerp(-40, -62 + Math.sin(now * 2.4) * 2.5, p.say)] : null });
    });
  };
  const tentSet = ({ s, now, p, B }) => {
    const v = cam(p, now); camp(v, now, 'day');
    lens(v, 1, () => { tent(300, 236, 1.7, 0, '#8a4a3a', '#6a372c'); const walk = B.p.jx < p.jx - 0.8; person('joshua', p.jx, 250, { face: -1, step: walk ? now * 6 : null, breath: br(now), h1: p.say > 0.02 ? [lerp(6, 26, p.say), lerp(-40, -66 + Math.sin(now * 2.6) * 2.5, p.say)] : null }); [['officer', 142, 0], ['man2', 104, 1], ['elder', 68, 2], ['brother', 30, 3]].forEach(([w, x, n]) => person(w, x, 252 + (n % 2) * 4, { face: 1, breath: br(now, n), nod: -0.04 })); J.folk(-150, 6, 238, 10, now, { k: 1.3 }); });
  };
  return {
    camp({ now, p }) { const v = cam(p, now); J.jordan(v, now, { time: 'dawn', flood: 0.6 }); lens(v, 1, () => { for (let r = 0; r < 4; r++) for (let n = 0; n < 9 + r; n++) { const x = 92 - r * 22 - n * (44 + r * 9) + RN[n + r * 9] * 12; tent(x - r * 12, 210 + r * 13, 0.2 + r * 0.09, RN[n + r] > 0.6 ? 0.8 : 0, ['#6a5058', '#8a6a52', '#4f4450'][(n + r) % 3]); } J.folk(-330, 60, 262, 20, now, { k: 0.8, time: 'dawn', spread: 20 }); }); },
    /** 旷野里走了四十年 */
    walk({ now, p }) { const v = cam(p, now); sky('noon', v, now, { sun: [250, 10, 16], hills: ['#c9a27a', '#b88a60'] }); lens(v, 1, () => { flat(216, '#d9b57c'); for (let n = 0; n < 40; n++) { const x = ov((n * 47 - now * 26) / 1880) * 1880 - 740; oval(x, 224 + RN[n] * 100, 26, 2.6, 'rgba(130,84,46,.2)'); if (n % 6 === 0) rock(x, 230 + RN[n] * 10, 0.7, '#c49a70', '#a57c56'); } J.folk(-560, 190, 236, 26, now, { k: 2.1, walk: 1, spread: 26 }); person('mosesold', 262, 256, { face: 1, step: now * 5, h1: [20, -62], lean: 0.08 }); S.staff(282, 256, 108); person('joshua', 206, 256, { face: 1, step: now * 5 + 1.2, k: 0.98 }); S.dust(272, now, 0.2); }); },
    mourn({ now, p }) { const v = cam(p, now); camp(v, now, 'dusk'); lens(v, 1, () => { J.folk(-140, 520, 240, 13, now, { k: 2.4, time: 'dusk' }); [['elder', 74, 1], ['woman2', 128, 1], ['man', 186, 1], ['woman', 246, -1], ['brother', 300, -1]].forEach(([w, x, f], n) => person(w, x, 258, { face: f, sit: 0.72, seat: 18, lean: 0.36 + 0.04 * Math.sin(now * 1.1 + n), nod: 0.5, h1: n % 2 ? [19, -50] : [24, -14], h2: n % 2 ? [16, -46] : [20, -12] })); person('joshua', 372, 254, { face: -1, nod: 0.45, breath: br(now), h1: [12, -44], h2: [10, -42] }); }); },
    behind({ now, p }) { ridgeWalk(cam(p, now), now, (top) => { person('mosesold', 250, top(250) + 4, { face: 1, step: now * 4.6, h1: [20, -62], lean: 0.05 }); S.staff(270, top(270) + 5, 108); person('joshua', 160, top(160) + 4, { face: 1, step: now * 4.6 + 0.8, h1: [10, -52] }); put(172, top(160) - 48, 1, () => { oval(0, 6, 12, 14, '#8a6a4a'); limb([[-6, -6], [6, -7]], '#e0c890', 2.4); }); }); },
    /** 同一条山脊，这一回走在最前面的是约书亚 */
    ahead({ now, p }) { ridgeWalk(cam(p, now), now, (top) => { glow(272, 160, 150, 0.5, '255,240,200'); person('joshua', 262, top(262) + 4, { face: 1, step: now * 4.6 }); [['eastman', 176], ['eastman2', 132], ['brother2', 90], ['officer', 46]].forEach(([w, x], n) => { person(w, x, top(x) + 4, { face: 1, step: now * 4.6 + n, h1: [18, -62] }); spear(x + 18, top(x) + 6, 108); }); J.folk(-460, 24, 246, 13, now, { k: 2.7, walk: 1, spears: 0.4, time: 'dusk', spread: 8 }); }); },
    river: river('dawn'), riverB: river('dawn'), once: river('dawn'), onceB: river('dawn'), riverN: river('night'),
    /** 从南边的旷野，一直看到雪山、大河、大海 */
    land({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [330, 90, 18], hills: null });
      lens(v, 0.8, () => { for (const [x, h, w] of [[250, 110, 170], [390, 150, 200], [540, 124, 180], [130, 70, 130]]) { poly([[x - w, 214], [x - w * 0.3, 214 - h * 0.7], [x, 214 - h], [x + w * 0.36, 214 - h * 0.6], [x + w, 214]], '#7f8aa0'); poly([[x - w * 0.24, 214 - h * 0.76], [x, 214 - h], [x + w * 0.24, 214 - h * 0.72], [x + w * 0.1, 214 - h * 0.66], [x, 214 - h * 0.74], [x - w * 0.1, 214 - h * 0.64]], '#f2f1ea'); } });
      lens(v, 1, () => {
        poly([[-1600, 212], [-60, 206], [140, 214], [140, 900], [-1600, 900]], '#dcb47a'); for (let n = 0; n < 9; n++) { const x = -700 + n * 90; poly([[x - 80, 226 + (n % 3) * 18], [x, 208 + (n % 3) * 18], [x + 90, 226 + (n % 3) * 18]], n % 2 ? '#cfa469' : '#e3c08a'); }
        poly([[60, 216], [240, 204], [760, 208], [900, 216], [900, 900], [-20, 900]], '#93a566'); for (let n = 0; n < 16; n++) J.olive(170 + n * 42, 222 + (n % 4) * 14, 0.3 + (n % 4) * 0.08); J.town(470, 246, 0.5, {}); J.town(260, 262, 0.42, {}); for (let n = 0; n < 60; n++) limb([[620 + (n % 12) * 15, 250 + Math.floor(n / 12) * 11], [622 + (n % 12) * 15, 242 + Math.floor(n / 12) * 11]], '#dcb84e', 3);
        poly([[640, 206], [652, 206], [700, 222], [690, 240], [780, 270], [800, 420], [650, 420], [690, 280], [640, 244], [668, 224]], '#4f97ae'); for (let n = 0; n < 7; n++) limb([[676 + n * 7, 236 + n * 12], [694 + n * 8, 236 + n * 12]], 'rgba(240,248,246,.5)', 1.6);
        poly([[880, 208], [2000, 208], [2000, 900], [960, 900], [900, 260]], '#3f86a8'); limb([[880, 209], [900, 260], [960, 420]], '#f4ead0', 6); for (let n = 0; n < 26; n++) { const x = 930 + RN[n] * 420, y = 216 + RN[n + 20] * 90; limb([[x, y], [x + 24, y]], 'rgba(240,248,246,.45)', 1.8); }
      });
      if (p.cx > 700) lens(v, 1, () => { const a = ramp(p.cx, 760, 1000); glow(1130, 204, 190, 0.8 * a, '255,190,120'); S.fade(a, () => { K.g.save(); K.g.beginPath(); K.g.rect(1000, 0, 300, 208); K.g.clip(); oval(1130, 200, 26, 26, '#ffd98f'); K.g.restore(); }); for (let n = 0; n < 7; n++) box(1130 - 24 + n * 2, 214 + n * 9, 48 - n * 4 + Math.sin(now * 2 + n) * 5, 2.4, `rgba(255,214,140,${0.7 * a})`, 1); });
    },
    /** 四十年前的十二个人，抬头看城墙 */
    spies({ now, p }) { const v = cam(p, now); J.jericho(v, now, { time: 'dusk', men: 4, open: 0 }); lens(v, 1, () => { person('joshua', 214, JERICHO.floor + 8, { face: -1, nod: -0.42, breath: br(now) }); person('spy1', 176, JERICHO.floor + 6, { face: 1, nod: -0.36, breath: br(now, 1) }); [['man2', 130, 1], ['brother', 98, 1], ['officer', 262, -1], ['man', 296, -1]].forEach(([w, x, f], n) => person(w, x, JERICHO.floor + 4 + (n % 2) * 5, { face: f, nod: -0.3, breath: br(now, n) })); J.folk(326, 430, 256, 6, now, { k: 2.6, time: 'dusk', face: -1 }); }); },
    waits({ s, now, p }) { const v = cam(p, now); camp(v, now, 'dusk'); lens(v, 1, () => { tent(96, 236, 1.7, 0.8, '#8a4a3a', '#6a372c'); person('mosesold', 160, 250, { face: 1, breath: br(now), h1: [20, -62] }); S.staff(180, 250, 108); const x = lerp(400, 236, ramp(s, 0, 3.2)); person('joshua', x, 252, { face: -1, step: s < 3.1 ? now * 7 : null, lean: s < 3.1 ? 0.14 : 0, breath: br(now, 2) }); }); },
    /** 书卷：摊开在布上；上面是一行行墨点，不是可认的字 */
    scroll({ now, p }) { const v = cam(p, now); wash(['#2a1c34', '#4a2f42', '#6a4448']); lens(v, 1, () => { glow(320, 120, 260, 0.7, '255,190,110'); poly([[-1500, 214], [1900, 214], [1900, 900], [-1500, 900]], '#5a3b3a'); poly([[30, 230], [66, 112], [336, 112], [372, 230]], '#3f5f7f'); poly([[40, 226], [74, 116], [328, 116], [362, 226]], '#4f7395'); poly([[74, 214], [98, 124], [304, 124], [328, 214]], '#f0dfb8'); for (let r = 0; r < 9; r++) { const y = 134 + r * 8.6, m = 104 - r * 2.4; for (let c = 0; c < 4; c++) for (let n = 0; n < 7; n++) { if (RN[(r * 31 + c * 7 + n) % 500] < 0.12) continue; const x = m + c * (50 + r * 1.2) + n * (5.8 + r * 0.1); limb([[x, y], [x + 2.4 + RN[(r * 5 + n) % 400] * 1.4, y + 0.3]], '#5a3f34', 1.7); } } for (const [x0, y0, x1, y1] of [[96, 118, 70, 220], [306, 118, 332, 220]]) { limb([[x0, y0], [x1, y1]], '#d9c190', 15); limb([[x0 + 1, y0 - 12], [x1 - 1, y1 + 12]], '#8a5a34', 5); } S.oil(352, 124, 1.8, now, 1); }); },
    /** 夜里在帐篷里低声念 */
    read({ now, p }) { const v = cam(p, now); wash(['#171230', '#2a1f3f', '#3a2a44']); lens(v, 1, () => { poly([[-1500, 240], [-120, 240], [30, 40], [200, 6], [370, 40], [520, 240], [1900, 240], [1900, -900], [-1500, -900]], '#1c1530'); poly([[-120, 240], [30, 40], [200, 6], [370, 40], [520, 240]], '#4f3540'); for (const x of [30, 118, 200, 282, 370]) limb([[200, 6], [lerp(200, x, 2.1), 240]], 'rgba(20,12,30,.3)', 3); limb([[200, 6], [200, 240]], '#6a4836', 5); flat(236, '#4a3238'); box(70, 238, 230, 9, '#a8483c', 3); glow(256, 206, 210, 0.75, '255,186,104'); box(238, 214, 40, 24, '#7a5236', 2); S.oil(258, 213, 1.5, now, 1); person('joshua', 158, 246, { face: 1, sit: 1, seat: 15, legs: 'cross', lean: 0.16 + 0.03 * Math.sin(now * 1.6), nod: 0.32, h1: [32, -36], h2: [24, -34] }); poly([[176, 204], [198, 204], [201, 222], [173, 222]], '#f0dfb8'); limb([[172, 203], [202, 203]], '#d9c190', 5); limb([[171, 222], [203, 222]], '#d9c190', 5); for (let r = 0; r < 3; r++) limb([[180, 209 + r * 4], [194, 209 + r * 4]], 'rgba(90,63,52,.6)', 1.2); }); },
    /** 夜里的窄路，两边都往下陷 */
    path({ s, now, p }) { const v = cam(p, now); sky('night', v, now, { sun: null, hills: ['#262b58', '#1c2048'] }); lens(v, 1, () => { flat(236, '#0d1028'); const on = (u) => [200 + Math.sin(u * 3.4) * 30 * (1 - u * 0.6), lerp(330, 150, u), lerp(74, 9, u)]; const a = [], b = []; for (let n = 0; n <= 20; n++) { const [x, y, w] = on(n / 20); a.push([x - w, y]); b.unshift([x + w, y]); } poly([[a[0][0] - 170, 480], ...a, ...b, [b.at(-1)[0] + 170, 480]], '#1f2246'); poly([...a, ...b], '#6f6788'); const u = lerp(0.3, 0.62, p.go * 0.9) + ov(s / 90) * 0.1, [x, y, w] = on(u), k = lerp(1.15, 0.45, u), [nx, ny] = on(u + 0.09); oval(nx, ny + 4, w * 0.95, 9 * k, 'rgba(255,214,140,.62)'); glow(nx, ny - 14 * k, 110 * k, 0.8, '255,206,130'); person('spy2', x, y, { k, face: 1, step: now * 4.2, h1: [24, -46], nod: 0.24 }); put(x + 25 * k, y - 38 * k, 1.25 * k, () => { limb([[0, -8], [0, 0]], '#8a5a34', 1.6); S.oil(-1, 8, 0.9, now, 1); }); }); },
    tent: tentSet, tentB: tentSet,
    bake({ now, p }) { const v = cam(p, now); camp(v, now, 'day'); lens(v, 1, () => { const q = Math.sin(now * 3) * 7; put(116, 254, 1, () => { box(-26, -10, 52, 10, '#9a948a', 4); oval(q, -14, 13, 6, '#77726e'); for (let n = 0; n < 9; n++) oval(-24 + n * 6, -1 + (n % 2) * 2, 4, 2, '#f0e2c0'); }); person('woman2', 74, 256, { face: 1, sit: 0.8, seat: 17, lean: 0.5, nod: 0.35, h1: [42 + q, -17], h2: [36 + q, -17] }); put(212, 254, 1, () => { poly([[-28, 0], [-22, -30], [22, -30], [28, 0]], '#a8623f'); oval(0, -30, 22, 6, '#3a2420'); glow(0, -32, 60, 0.6, '255,150,80'); oval(-6, -32, 10, 4, '#e6bd78'); oval(9, -31, 9, 3.6, '#d9a85c'); for (let n = 0; n < 3; n++) { const u = ov(now * 0.3 + n / 3); oval(Math.sin(u * 6 + n) * 5, -40 - u * 40, 4 + u * 5, 3 + u * 4, `rgba(250,240,220,${0.32 * (1 - u)})`); } }); person('woman', 262, 256, { face: -1, sit: 0.8, seat: 17, lean: 0.3, nod: 0.3, h1: [32, -36 + Math.sin(now * 2) * 3], h2: [28, -30] }); box(300, 250, 66, 6, '#5a7a8f', 2); for (let n = 0; n < 9; n++) oval(314 + (n % 3) * 19, 248 - Math.floor(n / 3) * 5, 11, 3.6, n % 2 ? '#d9a35c' : '#e6bd78'); person('eastwoman', 350, 262, { face: -1, sit: 0.8, seat: 17, lean: 0.34, nod: 0.3, h1: [24, -20], h2: [20, -18] }); }); },
    child({ s, now, p }) { const v = cam(p, now); J.jordan(v, now, { time: 'day', flood: 0.6 }); lens(v, 1, () => { const x = lerp(-60, 92, ramp(s, 0, 2.8)); J.folk(-190, 10, 236, 5, now, { k: 2.1 }); person('child', x, 246, { k: 0.66, face: 1, step: s < 2.7 ? now * 10 : null, lean: s < 2.7 ? 0.2 : 0.12, nod: s < 2.7 ? 0 : 0.1, h1: s < 2.7 ? null : [10, -36], h2: s < 2.7 ? null : [8, -34] }); }); },
    east, eastB: east, eastC: east, eastD: east,
    /** 从前他们在摩西面前举手答应 */
    promise({ s, now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [70, 120, 20] }); lens(v, 1, () => { flat(222, '#a87456'); tent(330, 238, 1.6, 0.7, '#8a4a3a', '#6a372c'); person('mosesold', 266, 250, { face: -1, breath: br(now), h1: [20, -62] }); S.staff(246, 250, 108); person('joshua', 314, 252, { face: -1, breath: br(now, 1) }); [['eastman', 176, 0], ['eastman2', 134, 1], ['brother2', 94, 2]].forEach(([w, x, n]) => { const a = ramp(s, 0.4 + n * 0.3, 1.4 + n * 0.3); person(w, x, 252, { face: 1, h1: [lerp(6, 16, a), lerp(-40, -108, a)], breath: br(now, n) }); }); J.folk(-150, 66, 240, 6, now, { k: 2.4, time: 'dusk' }); }); },
    /** 带着兵器走在最前面 */
    march({ now, p }) { const v = cam(p, now); J.hills(v, now, { time: 'day', road: 0 }); lens(v, 1, () => { J.folk(-520, 70, 240, 16, now, { k: 2.4, walk: 1, spread: 24 }); [['eastman', 292], ['brother2', 246], ['eastman2', 204], ['brother', 160], ['officer', 118]].forEach(([w, x], n) => { person(w, x, 256 + (n % 2) * 5, { face: 1, step: now * 5 + n, h1: [18, -62], lean: 0.06 }); spear(x + 18, 260 + (n % 2) * 5, 116); }); S.dust(276, now, 0.18); }); },
    /** 夜里，三个人凑在一起 */
    hush({ s, now, p }) { const v = cam(p, now); camp(v, now, 'night'); lens(v, 1, () => { tent(330, 238, 1.6, 0.7, '#6a3f3a', '#4c2c2c'); person('joshua', 238, 252, { face: -1, lean: 0.12 * p.near, nod: 0.12, breath: br(now), h1: [lerp(6, 24, p.near), lerp(-40, -58, p.near)] }); person('spy1', lerp(60, 180, p.near), 252, { face: 1, step: p.near < 0.96 ? now * 6 : null, lean: 0.1 * p.near, breath: br(now, 1) }); person('spy2', lerp(20, 138, p.near), 256, { face: 1, step: p.near < 0.96 ? now * 6 + 1 : null, lean: 0.12 * p.near, breath: br(now, 2) }); }); },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
