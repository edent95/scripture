// 《创世记》第 31 章，「讲成故事」的写法：雅各瞒着拉班连夜走，拉结的鞍垫里藏着父亲的神像，最后两个人隔着一堆石头分开。
// 回家（迦南）一律往左走，拉班从右边追来：雅各在左、拉班在右，全章一致。演员与布景在 bible-stage.js；p 里的 cx、cy、z 是镜头。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';

const CAMP = { cx: 220, cy: 150, z: 1, come: 1, point: 0, arm: 0, calm: 0, flap: 0, peek: 0, hot: 0, show: 0, hands: 0, kid: 0 };
const HEAP = { cx: 200, cy: 160, z: 1.2, up: 1, pile: 1, point: 0, vow: 0, eve: 0, kin: 0 };
const FIELD = { cx: 215, cy: 165, z: 1.2, come: 1, kid: 0, tell: 0, home: 0 };
const START = {
  fold: { cx: 215, cy: 170, z: 1.2, pass: 0, ear: 0 },
  call: { cx: 200, cy: 150, z: 1.2, on: 0, look: 0 },
  field: FIELD,
  wages: { cx: 200, cy: 170, z: 1.2, walk: 0 },
  dream: { cx: 200, cy: 150, z: 1.05, on: 0 },
  bethel: { cx: 210, cy: 185, z: 1.8, pour: 0, stair: 0 },
  flight: { cx: 150, cy: 150, z: 1, lift: 0, walk: 0, back: 0 },
  shelf: { cx: 200, cy: 140, z: 1.4, take: 0 },
  river: { cx: 200, cy: 150, z: 1, over: 0 },
  shear: { cx: 200, cy: 165, z: 1.2, news: 0, drop: 0 },
  track: { cx: 120, cy: 215, z: 2.2, near: 0 },
  nights: { cx: 200, cy: 140, z: 0.9, on: 0, wake: 0 },
  camp: CAMP,
  song: { cx: 200, cy: 155, z: 1.1 },
  search: { cx: 60, cy: 160, z: 1.35, x: 40 },
  rachel: { cx: 170, cy: 165, z: 1.4, x: 330, feel: 0, gone: 0, press: 0 },
  wolf: { cx: 200, cy: 160, z: 1.1, chase: 0 },
  years: { cx: 200, cy: 150, z: 1.05, night: 0 },
  notch: { cx: 60, cy: 138, z: 1.5, n: 0 },
  alone: { cx: 260, cy: 150, z: 1.2 },
  heap: HEAP, heapNight: { ...HEAP, eve: 1 },
  feast: { cx: 200, cy: 165, z: 1.1 },
  ahead: { cx: 230, cy: 150, z: 1.4, u: 0 },
};
export const BEATS = chain(START, [
  ['雅各在石墙这边喂羊', 'fold', 6, { z: 1.1, cx: 205, cy: 160 }],
  ['说话的是拉班的儿子们', 'fold', 6, { cx: 262, cy: 150, z: 1.9, ear: 1 }],
  ['雅各手里的草忘了放下去', 'fold', 6, { cx: 140, cy: 196, z: 2.4 }],
  ['没过多久，拉班从他面前走过', 'fold', 7, { pass: 1, ear: 0, cx: 128, cy: 162, z: 1.35 }],
  ['后来雅各听见了上帝的声音', 'call', 7, { on: 1, z: 1.05, cy: 138 }],
  ['六年前他向拉班开过口', 'call', 6, { on: 0, look: 1, cx: 186, cy: 160, z: 2 }],
  ['他先问两个人', 'field', 6, { z: 0.85, cy: 148, come: 1 }],
  ['四面都是羊', 'field', 6, { cx: 226, cy: 158, z: 1.7, tell: 1 }],
  ['你们的父亲却哄骗我', 'wages', 6, { cx: 200, cy: 165, z: 1.5 }],
  ['拉班说带点的归他', 'wages', 6, { cx: 172, cy: 192, z: 1.7 }],
  ['拉班一看不对', 'wages', 7, { walk: 1, cx: 525, cy: 178, z: 1.35 }],
  ['一只带条纹的小羊钻到', 'field', 6, { kid: 1, cx: 196, cy: 214, z: 2.7 }],
  ['他又说起一个梦', 'dream', 7, { z: 0.92, cy: 140 }],
  ['上帝的使者在梦里叫他', 'dream', 6, { on: 1, cx: 130, cy: 170, z: 1.7 }],
  ['我是伯特利的上帝', 'bethel', 6, { pour: 1, cx: 212, cy: 172, z: 1.9 }],
  ['那一夜他睡在野地里', 'bethel', 8, { pour: 0.6, stair: 1, cx: 214, cy: 118, z: 0.82 }],
  ['这两姐妹争了许多年', 'field', 6, { cx: 288, cy: 158, z: 2.1, tell: 0 }],
  ['现在，凡是上帝对你说的', 'field', 6, { home: 1, cx: 190, cy: 142, z: 0.82 }],
  ['剪羊毛的日子到了', 'flight', 7, { lift: 1, cx: 130, cy: 152, z: 1.25 }],
  ['拉结没有上骆驼', 'flight', 6, { walk: 1, cx: 330, cy: 162, z: 1.35 }],
  ['墙边的架子上立着', 'shelf', 7, { take: 1, cx: 228, cy: 146, z: 1.7 }],
  ['拿它们做什么', 'flight', 6, { walk: 1, back: 1, cx: 190, cy: 166, z: 1.6 }],
  ['牲畜一群一群下了水', 'river', 8, { over: 1, z: 0.8, cx: 215 }],
  ['雅各回头看了一眼', 'river', 6, { over: 1, cx: 72, cy: 152, z: 1.7 }],
  ['第三天，有人跑到拉班跟前', 'shear', 6, { news: 1, cx: 210, z: 1.2 }],
  ['拉班扔下剪刀', 'shear', 6, { news: 1, drop: 1, cx: 176, cy: 192, z: 2 }],
  ['雅各带着小孩和羊', 'track', 8, { near: 1, cx: 205, cy: 178, z: 1.2 }],
  ['追了七天，基列的山上', 'nights', 6, { z: 0.8, cy: 134 }],
  ['那天夜里，上帝来到', 'nights', 7, { on: 1, cx: 330, cy: 168, z: 1.8 }],
  ['拉班醒过来', 'nights', 6, { on: 0, wake: 1, cx: 268, cy: 150, z: 1.15 }],
  ['天亮了，拉班带着族人', 'camp', 7, { z: 0.8, cx: 215, cy: 138 }],
  ['你做的是什么事', 'camp', 5, { cx: 262, cy: 152, z: 1.75, arm: 1 }],
  ['我本可以欢欢喜喜', 'song', 7, { z: 1.2, cx: 205 }],
  ['拉班往帐篷那边看了一眼', 'camp', 6, { peek: 1, cx: -170, cy: 178, z: 1.7 }],
  ['我有力量害你们', 'camp', 6, { peek: 1, calm: 1, cx: 330, cy: 152, z: 1.4 }],
  ['他只剩一件事要问', 'camp', 5, { calm: 0, arm: 1, cx: 272, cy: 146, z: 2.3 }],
  ['雅各愣住了', 'camp', 6, { arm: 0, cx: 186, cy: 146, z: 2.2 }],
  ['他当着所有人的面说', 'camp', 5, { show: 1, cx: 232, cy: 146, z: 1.1 }],
  ['雅各不知道是拉结拿的', 'camp', 6, { show: 0, flap: 1, cx: 92, cy: 180, z: 2.1 }],
  ['拉班先进了雅各的帐篷', 'search', 6, { x: 90, cx: 90, cy: 170, z: 1.5 }],
  ['利亚的帐篷，没有', 'search', 7, { x: 560, cx: 530, cy: 165, z: 1.15 }],
  ['拉结坐在里面', 'rachel', 6, { cx: 146, cy: 190, z: 2 }],
  ['拉班把整个帐篷摸了一遍', 'rachel', 7, { feel: 1, x: 250, cx: 200, cy: 166, z: 1.3 }],
  ['我主不要生气', 'rachel', 6, { cx: 172, cy: 162, z: 1.75, press: 1 }],
  ['拉班把手收了回去', 'rachel', 7, { feel: 0, gone: 1, x: 470, cx: 158, cy: 208, z: 2.8 }],
  ['拉班空着手出来', 'camp', 6, { hot: 1, arm: 0, cx: 236, cy: 152, z: 1.6 }],
  ['他指着脚下的空地', 'camp', 6, { point: 1, cx: 238, cy: 172, z: 0.98 }],
  ['二十年没有说的话', 'wolf', 7, { chase: 1, cx: 262, cy: 170, z: 1.45 }],
  ['白天受炎热煎熬', 'years', 6, { night: 0, cx: 190, z: 1.25 }],
  ['那些夜里他披着斗篷', 'years', 7, { night: 1, cx: 168, cy: 178, z: 1.9 }],
  ['为你的两个女儿替你做了', 'notch', 7, { n: 1, cx: 222, z: 0.8 }],
  ['要不是他父亲的上帝站在', 'alone', 7, { cx: 190, z: 1.05 }],
  ['他的声音低下来', 'camp', 6, { hot: 0, hands: 1, cx: 196, cy: 168, z: 2.6 }],
  ['拉班指指帐篷，指指孩子', 'camp', 7, { hands: 0, arm: 1, kid: 0.6, cx: 170, cy: 142, z: 0.72 }],
  ['说完，他的手垂了下来', 'camp', 6, { arm: 0, kid: 1, cx: 258, cy: 172, z: 1.7 }],
  ['雅各没有答话。他走到坡上', 'heap', 7, { up: 1, pile: 0, cx: 196, cy: 172, z: 1.6 }],
  ['石头搬过来，垒成了一堆', 'heap', 7, { pile: 1, kin: 1, cx: 205, cy: 156, z: 0.95 }],
  ['石堆还有一个名字', 'heap', 6, { eve: 0.5, cx: 200, cy: 138, z: 0.74 }],
  ['他要雅各不亏待他的女儿', 'heap', 6, { cx: 10, cy: 166, z: 1.5 }],
  ['然后他指着石堆', 'heap', 6, { point: 1, cx: 234, cy: 178, z: 1.9 }],
  ['雅各指着他父亲以撒', 'heap', 6, { point: 0, vow: 1, cx: 152, cy: 146, z: 1.8 }],
  ['傍晚，雅各在山上献了祭', 'feast', 7, { z: 0.88, cy: 150 }],
  ['那几个小神像，没有人再问起', 'feast', 6, { cx: 62, cy: 196, z: 2 }],
  ['夜深了，大家都在山上睡下', 'heapNight', 7, { cx: 180, cy: 168, z: 1.35 }],
  ['可是前面还有一个人', 'ahead', 7, { u: 1, cx: 130, cy: 142, z: 1.15 }],
  ['二十年了。以扫还记得吗', 'ahead', 7, { u: 0, cx: 200, cy: 134, z: 0.75 }],
]);
START.heap = { ...HEAP, up: 0, pile: 0 }; // 第一次来的时候石头还没有立起来

const F = FOLK, kid = (cloth, shade, sash) => ({ ...F.child, cloth, top: cloth, shade, sash });
const MORE = {
  son1: { ...F.brother, cloth: '#b06a3c', top: '#b06a3c', shade: '#8c5029', sash: '#e0c07a', wrap: '#e2cfa0', band: '#8c5029' }, son2: { ...F.brother2, cloth: '#6f7f8a', top: '#6f7f8a', shade: '#55636d', sash: '#c98a4a' },
  kin1: { ...F.man, cloth: '#a87f4a', top: '#a87f4a', shade: '#856236', wrap: '#e2cfa0', band: '#856236' }, kin2: { ...F.man2, cloth: '#7c5a6e', top: '#7c5a6e', shade: '#604455', beard: '#2a1c1a' }, kin3: { ...F.man, cloth: '#5f7466', top: '#5f7466', shade: '#48594e', hair: '#5a4636', beard: '#5a4636' },
  boy1: kid('#6f9a78', '#54785c', '#e9dcc0'), boy2: kid('#c96a4c', '#a3503a', '#f0d9a0'), boy3: kid('#7a86b0', '#5e698f', '#e9dcc0'), girl: { ...kid('#d98a9a', '#b56c7c', '#f0d9a0'), wrap: '#f0c6cc', band: '#b56c7c' }, joe: kid('#3f8f8a', '#2f706c', '#c2413c'),
  bilhah: { ...F.woman, cloth: '#a07a5a', top: '#a07a5a', shade: '#7d5c42', sash: '#e6cfa0', wrap: '#dcc4a4', band: '#7d5c42' }, zilpah: { ...F.woman2, cloth: '#8a8f9a', top: '#8a8f9a', shade: '#6a6f7c', sash: '#d8c79a', wrap: '#cfd2d8', band: '#6a6f7c' }, runner: F.servant,
};

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), { person, poly, limb, box, oval, glow, fade, put, lens, wash, cam, sky, flat, house, bush, rock, sheep, jar, camel, donkey, tent, palm, blaze, oil, staff, dust, ridge, stars, above, altar } = S;
  const mix = (a, b, u) => { const h = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), A = h(a), B = h(b); return `rgb(${A.map((q, i) => Math.round(lerp(q, B[i], cl(u)))).join(',')})`; };
  /** 山羊，头朝右。kind：0 纯黑 1 带点 2 有条纹 3 带花斑 */
  const goat = (x, y, k, now, kind = 0, face = 1, rot = 0) => put(x, y, k, () => {
    const c = '#5a4038', d = '#3f2c28', w = '#f4ead6'; for (const u of [-12, 9]) limb([[u, -14], [u - 1, 0]], d, 3); for (const u of [-8, 13]) limb([[u, -14], [u, 0]], c, 3);
    oval(0, -19, 17, 8.6, c); poly([[9, -24], [18, -37], [25, -34], [16, -16]], c);
    if (kind === 1) for (const [u, v] of [[-11, -21], [-6, -16], [-2, -23], [3, -17], [7, -22], [12, -18], [15, -28]]) oval(u, v, 1.9, 1.9, w);
    if (kind === 2) for (const u of [-11, -5, 1, 7]) limb([[u, -26 + Math.abs(u) * 0.12], [u - 1.5, -12.6 - Math.abs(u) * 0.1]], w, 2.3);
    if (kind === 3) { oval(-7, -21, 5.6, 4.4, w); oval(5, -17, 4.6, 3.6, w); oval(16, -28, 2.6, 3.4, w); }
    const n = Math.sin(now * 1.4 + x) * 0.7; oval(23, -36 + n, 6.4, 4.4, c, 0.35); limb([[27, -31 + n], [26, -26 + n]], d, 2); g.beginPath(); g.moveTo(20, -39 + n); g.quadraticCurveTo(17, -49 + n, 9, -47 + n); g.strokeStyle = '#d9c7a0'; g.lineWidth = 2.6; g.stroke(); limb([[-16, -22], [-21, -28]], c, 2.6); oval(18, -35 + n, 3.4, 1.6, d, 0.6);
  }, rot, face);
  /** 一群羊：在 (x0..x1, y0..y1) 里散开 */
  const flock = (n, x0, x1, y0, y1, k, now, o = 0, f = 0) => { for (let i = 0; i < n; i++) { const y = lerp(y0, y1, i / Math.max(1, n - 1)), x = lerp(x0, x1, RN[i + o]), q = k * lerp(0.8, 1.1, i / n), fc = f || (RN[i + o + 40] > 0.5 ? 1 : -1); if (i % 3 === 2) goat(x, y, q, now, 1 + (i % 2), fc); else sheep(x, y, q, now, i % 4 ? '#f2ead9' : '#cdb89c', fc, RN[i + o + 80] > 0.5 ? 1 : 0); } };
  /** 供在家里的小神像：泥塑的，没有脸 */
  const idol = (x, y, k, c = '#c98a5a', d = '#9f6540', rot = 0) => put(x, y, k, () => { box(-7, -4, 14, 4, d, 1); poly([[-6, -4], [-4, -18], [-6.4, -23], [6.4, -23], [4, -18], [6, -4]], c); limb([[-6, -21], [-2, -15], [3, -16]], d, 2); limb([[6, -21], [2, -14], [-3, -15]], d, 2); oval(0, -28, 4.6, 5.2, c); poly([[-5.4, -29], [-3, -36], [3, -36], [5.4, -29]], d); limb([[-5, -8], [5, -8]], d, 1.2); }, rot);
  /** 剪羊毛的铜剪刀 */
  const shears = (x, y, k, rot = 0, open = 0.2) => put(x, y, k, () => { for (const e of [-1, 1]) { g.save(); g.rotate(e * open); poly([[e * 1, 0], [e * 5, -4], [e * 3, -24], [0, -26]], '#d9a860'); limb([[e * 3, -2], [e * 5, 11]], '#a87838', 2.6); g.restore(); } g.beginPath(); g.arc(0, 11, 5.6, 0, Math.PI); g.strokeStyle = '#a87838'; g.lineWidth = 2.8; g.stroke(); }, rot);
  /** 骑在骆驼上的人 */
  const rider = (who, x, y, k, now, face, pk, go = 1, o = {}) => { const j = go ? Math.sin(now * 5 + x) * 1.2 : 0; camel(x, y, k, now, { face, load: 1, go }); person(who, x - face * 3 * k, y - 78 * k + j, { k: pk, face, sit: 1, seat: 7, legs: 'cross', ...o }); };
  const longStone = (x, y, k, rot = 0, n = 0) => put(x, y, k, () => { poly([[-13, 0], [-15, -30], [-9, -62], [3, -68], [12, -56], [15, -24], [13, 0]], mix('#b8a48a', '#6a6c8c', n)); poly([[4, 0], [6, -40], [3, -68], [12, -56], [15, -24], [13, 0]], mix('#94816a', '#505274', n)); limb([[-9, -20], [-3, -24]], mix('#94816a', '#505274', n), 1.6); }, rot);
  /** 石堆：u 垒了多少 */
  const PILE = [[-34, 0], [-14, 0], [8, 0], [29, 0], [-25, -13], [-4, -14], [17, -13], [-15, -26], [6, -27], [-4, -39]];
  const heap = (x, y, u, n = 0) => { PILE.forEach(([a, b], i) => { const t = cl(u * PILE.length - i); if (t > 0) { const Y = y + b - (1 - t) * 34; oval(x + a, Y - 7, 13, 8.6, mix(i % 2 ? '#a8947f' : '#98836e', i % 2 ? '#5c5e80' : '#505274', n)); oval(x + a - 3, Y - 10, 7, 3, mix('#c4b098', '#7476a0', n)); } }); };
  const inside = (now, lit = 0.5, c = ['#3a2a30', '#5d4238', '#7a563f']) => { wash(c); for (let n = -12; n < 40; n++) limb([[n * 46, -300], [n * 46 + 12, 214]], 'rgba(226,190,140,.09)', 9); };
  /** 帐篷里的地毯 */
  const rug = (x, y, w, c = '#a8483a') => { poly([[x - w, y], [x + w, y], [x + w + 26, y + 34], [x - w - 26, y + 34]], c); for (let n = 0; n <= 10; n++) limb([[lerp(x - w, x + w, n / 10), y + 1], [lerp(x - w - 26, x + w + 26, n / 10), y + 33]], n % 2 ? '#e2b46a' : '#6f2c2c', 2); };
  const sack = (x, y, k, c = '#c8a878') => put(x, y, k, () => { g.beginPath(); g.moveTo(-6, -40); g.quadraticCurveTo(-22, -26, -18, -2); g.lineTo(18, -2); g.quadraticCurveTo(22, -26, 6, -40); g.closePath(); g.fillStyle = c; g.fill(); limb([[-7, -39], [7, -39]], '#7a5a3a', 3.4); limb([[-11, -46], [-3, -39], [4, -39], [11, -47]], c, 4); limb([[8, -30], [12, -10]], 'rgba(80,50,30,.25)', 3); });

  return {
    /** 石墙两边：雅各蹲着喂羊，拉班的儿子们在墙后面说话；后来拉班走过去 */
    fold({ now, p }) {
      const v = cam(p, now), w = p.pass, stand = ramp(w, 0.02, 0.35); sky('day', v, now, { sun: [330, 30, 17], hills: ['#a9a08a', '#8f9a74'] });
      lens(v, 0.6, () => { ridge(204, 32, '#9fa676', 0.008, 2); for (let n = 0; n < 26; n++) { const x = -120 + RN[n] * 640; oval(x, 190 + RN[n + 30] * 14, 5, 3.2, n % 3 ? '#f2ead9' : '#6a4c40'); } });
      lens(v, 0.9, () => { flat(210, '#b9a56c'); house(420, 214, 1.5); });
      lens(v, 1, () => {
        const t = Math.sin(now * 2.4) * 4; fade(1 - ramp(w, 0, 0.3), () => { person('son1', 262, 236, { face: 1, h1: [26, -62 + t], nod: 0.05 }); person('son2', 318, 236, { face: -1, h1: [20, -58 - t], lean: 0.08 }); });
        flat(230, '#b39b62'); for (let x = -420; x < 820; x += 23) for (let r = 0; r < 3; r++) { const i = Math.abs(Math.round(x / 23) * 3 + r) % 190; box(x + (r % 2) * 11, 190 + r * 15, 22, 14, ['#a59078', '#948069', '#b5a189'][i % 3], 4); }
        for (let n = 0; n < 30; n++) limb([[-260 + n * 33, 238 + RN[n] * 40], [-257 + n * 33, 231 + RN[n] * 40]], '#8f9a54', 2);
        sheep(44, 250, 1.35, now, '#f2ead9', 1, 0); goat(8, 268, 1.35, now, 1, 1); if (w < 0.1) sheep(208, 262, 1.35, now, '#f2ead9', -1, 0); else sheep(204, 270, 1.35, now, '#e6dac2', -1, 1);
        // 雅各：蹲着，草停在半空；拉班走过时站了起来
        const jx = 128, grass = (x, y) => { for (let n = -3; n <= 3; n++) limb([[x, y], [x + 9 + Math.abs(n), y + n * 3.4]], '#a8b04e', 2); };
        if (stand < 0.5) { const h = p.ear > 0.5 ? 0 : Math.sin(now * 2) * 5; person('jacob', jx, 260, { sit: 1, seat: 20, lean: 0.22, nod: p.ear > 0.5 ? -0.12 : 0.2, h1: [44, -44 + h] }); grass(jx + 46, 216 + h); } else person('jacob', jx - 2, 260, { face: w > 0.62 ? -1 : 1, nod: 0.06, h1: [13, -42] });
        if (w > 0.02) { const x = lerp(400, 30, w); person('laban', x, 268, { face: -1, k: 1.05, step: w < 0.98 ? now * 5.4 : null, nod: 0.16 }); }
      });
    },
    /** 傍晚的羊群中间，光从上面来；然后他望着左边回家的方向 */
    call({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [60, 146, 18], hills: ['#8a6488', '#6d4f74'] });
      lens(v, 1, () => { ridge(232, 14, '#7d6a5a', 0.009, 1); flat(238, '#7d6a5a'); above(190, 226, p.on, now); flock(6, -90, 120, 236, 246, 1.05, now, 7); flock(6, 270, 500, 236, 248, 1.05, now, 21);
        const l = p.look > 0.5; person('jacob', 190, 250, { face: l ? -1 : 1, nod: lerp(0, -0.24, p.on), h1: [20, -54], rim: p.on * 0.7, rimC: '255,236,190' }); const f = l ? -1 : 1; limb([[190 + f * 20, 178], [190 + f * 20, 252]], '#8a5a34', 3); sheep(236, 262, 1.3, now, '#f2ead9', -1, 0); goat(120, 266, 1.25, now, 2, 1); });
    },
    /** 田野里：雅各和两个妻子，四面都是羊 */
    field({ now, p }) {
      const v = cam(p, now), h = p.home; sky('day', v, now, { sun: [lerp(300, 90, h), lerp(26, 60, h), 18], hills: ['#a3a58c', '#8c9c70'] });
      lens(v, 0.6, () => ridge(208, 26, '#a3aa6e', 0.008, 5)); lens(v, 1, () => {
        flat(218, '#a9a862'); for (let n = 0; n < 44; n++) { const x = -330 + RN[n] * 1080, y = 226 + RN[n + 60] * 70; limb([[x, y], [x + 2, y - 7]], '#87914c', 2); }
        flock(9, -150, 110, 222, 232, 0.85, now, 11); flock(10, 360, 620, 222, 236, 0.9, now, 31); flock(4, 130, 330, 220, 224, 0.7, now, 52);
        const f = p.home > 0.7 ? -1 : 1, c = lerp(70, 0, ramp(p.come, 0, 1)), t = Math.sin(now * 2) * 3 * p.tell; person('leah', 318 + c, 248, { face: -1, nod: 0.06, h1: [12, -44], step: c > 3 ? now * 5 : null }); person('rachel', 278 + c, 251, { face: -1, nod: p.kid > 0.5 ? 0.24 : 0.02, h1: [10, -46], step: c > 3 ? now * 5 + 1 : null });
        person('jacob', 186, 252, { face: f, lean: p.kid > 0.5 ? 0.42 : 0.03, nod: p.kid > 0.5 ? 0.2 : 0, h1: p.kid > 0.5 ? [32, -37] : p.tell > 0.4 ? [26, -58 + t] : p.home > 0.7 ? [30, -66] : undefined });
        if (p.kid > 0.05) goat(lerp(262, 214, p.kid), 257, 0.86, now, 2, -1);
        flock(5, -120, 90, 262, 288, 1.25, now, 63); flock(5, 370, 600, 262, 290, 1.25, now, 71);
      });
    },
    /** 改工钱：先是带点的小羊，再往右走，全是带条纹的 */
    wages({ now, p }) {
      const v = cam(p, now), w = p.walk; sky('noon', v, now, { sun: [250, 20, 18], hills: ['#c0ae86', '#a99a6c'] });
      lens(v, 1, () => {
        flat(214, '#c4a868'); for (const [a, b] of [[-260, 60], [330, 660]]) { for (let x = a; x <= b; x += 40) limb([[x, 226], [x, 186]], '#7a5638', 5); for (const y of [194, 210]) limb([[a, y], [b, y + 1]], '#8f6a46', 4); }
        for (let n = 0; n < 5; n++) { sheep(-70 + n * 44, 232, 1, now, '#f2ead9', n % 2 ? 1 : -1, 1); } for (let n = 0; n < 6; n++) goat(28 + n * 30, 250 + (n % 2) * 11, 0.78, now, 1, n % 3 ? 1 : -1);
        for (let n = 0; n < 5; n++) sheep(380 + n * 46, 230, 1, now, '#f2ead9', n % 2 ? 1 : -1, 1); for (let n = 0; n < 7; n++) goat(396 + n * 27, 252 + (n % 2) * 11, 0.78, now, 2, n % 3 ? -1 : 1);
        const x = lerp(272, 624, w), st = w > 0.02 && w < 0.98 ? now * 7 : null; person('laban', x, 246, { face: -1, step: st, h1: [30, lerp(-58, -76, w) + Math.sin(now * 4) * 4], h2: [22, -52], lean: 0.08 }); person('jacob', x - 82, 247, { face: 1, step: st === null ? null : st + 1, h1: [11, -42], nod: 0.12 });
      });
    },
    /** 梦里：公山羊一只只跃过去，全是有花纹的 */
    dream({ now, p }) {
      const v = cam(p, now); wash(['#171338', '#3b2b66', '#7a4f86']); lens(v, 0.15, () => stars(0.9, now));
      lens(v, 0.6, () => { ridge(212, 26, '#4a3872', 0.01, 1); });
      lens(v, 1, () => {
        flat(232, '#4d3a66'); above(130, 236, p.on, now); for (let n = 0; n < 7; n++) { const u = (((n / 7 + now * 0.05) % 1) + 1) % 1, x = lerp(-150, 560, u), hop = Math.abs(Math.sin(u * TAU * 2.2 + n)); glow(x, 176 - hop * 60, 44, 0.3, '226,196,255'); goat(x, 196 - hop * 62, 1.35, now, 1 + (n % 3), 1, lerp(0.2, -0.25, hop)); }
        const u = p.on; if (u < 0.5) { person('jacob', 104, 256, { sit: 1, seat: 9, legs: 'cross', lean: 0.55, nod: 0.6 }); } else person('jacob', 118, 254, { sit: 1, seat: 18, lean: -0.04, nod: -0.32, h1: [26, -56], rim: 0.6, rimC: '255,236,190' }); rock(60, 258, 1, '#6a5488', '#544270');
      });
    },
    /** 伯特利：浇了油的石柱，和那架梯子 */
    bethel({ now, p }) {
      const v = cam(p, now), k = p.stair; wash([mix('#33406e', '#0b0f2c', k), mix('#8a6a92', '#1f2756', k), mix('#e9b88c', '#4a4578', k)]); lens(v, 0.12, () => stars(k, now)); lens(v, 0.4, () => ridge(204, 20, mix('#6d5480', '#2c2f5c', k), 0.011, 2));
      lens(v, 1, () => {
        flat(228, mix('#8a7060', '#3d3a5e', k));
        fade(k, () => { const Y = 238, LX = (h) => 268 + h * 0.03, LW = (h) => 25 / (1 + h / 420); glow(LX(0), Y - 60, 150, 0.4, '255,226,160'); glow(LX(260), Y - 300, 220, 0.35, '255,232,180'); for (const e of [-1, 1]) limb(Array.from({ length: 27 }, (_, n) => [LX(n * 25) + e * LW(n * 25), Y - n * 25]), '#f2cf86', 4); for (let h = 10; h < 650; h += 17 / (1 + h / 420)) limb([[LX(h) - LW(h), Y - h], [LX(h) + LW(h), Y - h]], '#f6dda2', 3.2 / (1 + h / 700)); for (let n = 0; n < 12; n++) { const o = n % 2 ? 1 : -1, u = (((now * 0.03 * o + n / 12) % 1) + 1) % 1, h = 20 + u * 600, q = 1 / (1 + h / 520), X = LX(h) - o * LW(h) * 0.42; glow(X, Y - h - 9 * q, 34 * q + 5, 0.75, '255,244,210'); oval(X, Y - h - 9 * q, 4.2 * q, 9.5 * q, '#fffbe9'); } });
        if (k < 0.5) { longStone(236, 244, 1, 0, 0); g.beginPath(); g.moveTo(232, 178); g.quadraticCurveTo(224, 196, 228, 176 + 60 * p.pour); g.strokeStyle = '#f0c860'; g.lineWidth = 5; g.lineCap = 'round'; g.stroke(); limb([[240, 180], [243, 176 + 42 * p.pour]], '#f7dc8a', 3.4); person('jacob', 188, 246, { h1: [36, -80], h2: [32, -72], lean: 0.12, nod: 0.08 }); put(230, 164, 0.62, () => jar(0, 0, 1), 1.9); if (p.pour > 0.1) limb([[236, 168], [236, 178]], '#f7dc8a', 3); } else {
          put(110, 250, 1, () => { rock(0, 2, 0.95, '#7a7c9a', '#5c5e80'); oval(8, -20, 11, 9, '#2a1c1a'); oval(14, -18, 8.6, 8, '#b07850'); poly([[22, -14], [60, -22], [112, -10], [114, 2], [26, 2]], '#456f8c'); poly([[30, -8], [70, -14], [110, -4], [110, 2], [30, 2]], '#5f8fae'); limb([[112, -2], [122, -2]], '#b07850', 6); });
        }
      });
    },
    /** 天没亮：孩子一个个抱上骆驼；拉结转身进了父亲的屋子，又抱着布包回来 */
    flight({ now, p }) {
      const v = cam(p, now), bk = p.back > 0.5; sky('night', v, now, { sun: null, hills: ['#3f3a68', '#33305a'] }); lens(v, 0.2, () => glow(-60, 190, 230, 0.5, '240,150,120'));
      lens(v, 1, () => {
        flat(222, '#4c4866'); for (let n = 0; n < 24; n++) oval(-240 + RN[n] * 980, 238 + RN[n + 40] * 60, 11, 2.4, 'rgba(20,16,40,.2)');
        put(424, 232, 2.3, () => { box(-34, -52, 68, 52, '#7d6c78'); box(12, -52, 22, 52, '#655766'); box(-38, -58, 76, 8, '#655766', 1); box(-26, -40, 20, 40, '#231c2c', 1); box(2, -40, 9, 10, '#231c2c', 1); });
        flock(7, -190, -40, 232, 244, 1, now, 90, -1); camel(-28, 236, 1.25, now, { face: -1, load: 1 }); person('leah', -31, 142, { k: 0.8, face: -1, sit: 1, seat: 7, legs: 'cross' });
        camel(108, 244, 1.3, now, { face: -1, load: 1 }); person('boy3', 119, 146, { k: 0.56, face: -1, sit: 1, seat: 8, legs: 'cross' });
        // 雅各把孩子举上去
        const u = bk ? 1 : ramp(p.lift, 0, 1); if (!bk) { person('joe', lerp(166, 122, u), lerp(246, 158, u), { k: 0.5, face: -1, sit: 1, seat: 8, legs: 'cross' }); person('jacob', 170, 252, { face: -1, h1: [lerp(16, 34, u), lerp(-46, -86, u)], h2: [lerp(12, 30, u), lerp(-42, -82, u)], nod: lerp(0.2, -0.2, u) }); } else { person('joe', 98, 146, { k: 0.5, face: -1, sit: 1, seat: 8, legs: 'cross' }); person('jacob', 158, 252, { face: -1, h1: [30, -64], nod: -0.05 }); }
        const rx = bk ? 226 : lerp(236, 368, p.walk); person('rachel', rx, 254, { face: bk ? -1 : 1, step: !bk && p.walk > 0.03 && p.walk < 0.97 ? now * 6 : null, nod: bk ? 0.24 : 0, h1: bk ? [17, -58] : undefined, h2: bk ? [15, -50] : undefined }); if (bk) { oval(207, 197, 13, 10, '#e6d3ac'); limb([[197, 192], [216, 201]], '#b8985f', 2); oval(203, 187, 3.6, 4.6, '#c98a5a'); }
        flock(5, -170, 40, 268, 288, 1.3, now, 120, -1);
      });
    },
    /** 墙边的架子：几个小像，拉结的手 */
    shelf({ now, p }) {
      const v = cam(p, now), u = p.take; wash(['#2a2234', '#4a3843', '#6a4e48']);
      lens(v, 1, () => { for (let n = 0; n < 26; n++) box(-400 + RN[n] * 1200, -40 + RN[n + 30] * 240, 28, 3, 'rgba(20,12,24,.2)', 1); flat(252, '#4a3638'); glow(330, 120, 200, 0.35, '255,206,140');
        box(150, 150, 210, 9, '#8f6a46', 2); box(150, 158, 210, 4, '#5f4230'); for (const x of [170, 338]) poly([[x - 4, 160], [x + 4, 160], [x + 4, 178]], '#5f4230'); oil(334, 149, 1.1, now); jar(306, 150, 0.7, '#8f5a3c');
        const n = u * 2.2, seen = [[186, 1.35, '#c98a5a'], [220, 1.6, '#b9774a'], [256, 1.25, '#d39a68']], rx = lerp(131, 201, cl(n / 1.9)); seen.forEach(([x, k, c], i) => { const t = cl(n - i * 0.9 - 0.3); if (t < 1) idol(lerp(x, rx + 52, t), lerp(150, 200, t), k, c, '#8f5a3a', -t * 0.8); else oval(x, 151, 9, 1.8, 'rgba(255,230,190,.25)'); });
        const i = Math.min(2, Math.floor(n / 0.9)), tx = seen[i][0]; person('rachel', rx, 262, { k: 1.25, h1: [cl((tx - rx) / 1.25, 22, 46), -82 + Math.sin(now * 2) * 2], h2: [34, -52], lean: 0.12, nod: 0 }); put(rx - 112, 0, 1, () => { if (n > 1.2) { oval(156, 199, 6, 8, '#c98a5a'); if (n > 2.1) oval(170, 197, 6, 8, '#b9774a'); } poly([[136, 204], [178, 192], [192, 206], [166, 222], [140, 220]], '#e6d3ac'); limb([[136, 204], [152, 210], [192, 206]], '#b8985f', 2); }); });
    },
    /** 过大河：往左走。拉不完的羊，骆驼驮着孩子 */
    river({ now, p, s, B }) {
      const v = cam(p, now), last = B.at.startsWith('雅各回头'); sky('dawn', v, now, { sun: [330, 112, 19], hills: ['#a07890', '#8a6078'], y: 186 });
      lens(v, 0.8, () => { flat(196, '#a5806a'); for (const x of [380, 440, 520]) palm(x, 200, 0.6, now); });
      lens(v, 1, () => {
        box(-1600, 206, 3600, 900, '#6f8fae'); for (let n = 0; n < 60; n++) { const x = -360 + ((RN[n] * 1100 + now * 9) % 1100), y = 210 + RN[n + 60] * 80; limb([[x, y], [x + 22, y]], 'rgba(255,226,196,.35)', 1.8); }
        poly([[-1600, 206], [-20, 206], [34, 226], [60, 262], [100, 400], [-1600, 400]], '#a5806a'); poly([[-20, 206], [34, 226], [60, 262], [100, 400], [112, 400], [72, 262], [46, 224], [-6, 206]], '#d8c0a4');
        const dx = last ? -70 - s * 4 : lerp(90, 0, cl(s / 7)); const wade = (x, y, f) => { f(); fade(0.86, () => box(x - 46, y - 20, 92, 26, '#6f8fae', 8)); limb([[x - 40, y - 20], [x + 40, y - 20]], 'rgba(255,240,220,.7)', 2); };
        if (!last) { [['leah', 196, 0.8], ['boy1', 296, 0.58], ['rachel', 400, 0.8]].forEach(([w, x, k], i) => wade(x + dx, 246, () => { rider(w, x + dx, 252, 1.05, now + i, -1, k); if (i !== 1) person(i ? 'joe' : 'girl', x + dx - 13, 168, { k: 0.42, face: -1, sit: 1, seat: 8, legs: 'cross' }); })); for (let n = 0; n < 12; n++) { const x = 130 + n * 34 + dx, y = 272 + (n % 3) * 9; oval(x, y - 6, 15, 7, n % 3 ? '#f2ead9' : '#5a4038'); oval(x - 16, y - 12, 5, 4, n % 3 ? '#6a5346' : '#3f2c28'); limb([[x - 26, y], [x + 20, y]], 'rgba(255,240,220,.7)', 2); } flock(4, -170, -30, 224, 240, 1, now, 33, -1); person('jacob', 34, 252, { face: -1, step: now * 5, h1: [22, -56] }); limb([[12, 184], [12, 254]], '#8a5a34', 3); } else {
          flock(6, -260, -60, 226, 262, 1.1, now, 33, -1); rider('leah', -58 + dx, 238, 1.1, now, -1, 0.8); person('jacob', 58, 254, { face: 1, nod: -0.04, h1: [20, -56] }); limb([[78, 184], [78, 256]], '#8a5a34', 3); }
      });
    },
    /** 剪羊毛的地方：有人跑来报信，剪刀掉在地上 */
    shear({ now, p, s, B }) {
      const v = cam(p, now), d = B.at.startsWith('拉班扔下') ? ramp(s, 0.2, 0.9) : 0; sky('noon', v, now, { sun: [120, 22, 18], hills: ['#b9ad86', '#a29a6c'] });
      lens(v, 1, () => {
        flat(216, '#bfa668'); house(470, 222, 1.5); for (let x = -180; x < 90; x += 38) limb([[x, 226], [x, 190]], '#7a5638', 5); for (const y of [198, 212]) limb([[-180, y], [70, y]], '#8f6a46', 4); flock(5, -150, 60, 232, 240, 1, now, 14);
        for (const [x, y, r] of [[84, 262, 17], [108, 266, 14], [62, 268, 13], [92, 252, 12]]) oval(x, y, r * 1.4, r * 0.8, '#f2ead9');
        const rx = lerp(430, 286, ramp(p.news, 0, 0.9)); person('runner', rx, 254, { face: -1, step: p.news < 0.9 ? now * 11 : null, lean: 0.24, h1: [26, -66], h2: [18, -34] });
        sheep(d > 0 ? lerp(196, 120, d) : 196, 256, 1.35, now, d > 0.5 ? '#f7efe2' : '#f2ead9', d > 0 ? -1 : 1, 0);
        if (d < 0.05) { person('laban', 150, 258, { sit: 1, seat: 16, lean: p.news > 0.6 ? 0.1 : 0.34, nod: p.news > 0.6 ? -0.05 : 0.2, h1: [36, -36 + (p.news > 0.6 ? 0 : Math.sin(now * 5) * 2)], h2: [32, -26] }); shears(192, 224, 0.8, 1.9, p.news > 0.6 ? 0.3 : 0.2 + 0.12 * Math.sin(now * 6)); } else { person('laban', 154, 258, { lean: 0.1, h1: [32, -58], h2: [-12, -62] }); }
        if (d > 0.05) shears(lerp(190, 200, d), lerp(212, 262, d * d), 1, lerp(1.9, 1.45, d), 0.34);
        person('kin1', 344, 250, { face: -1, a: 1 }); person('kin2', 384, 250, { face: -1 });
      });
    },
    /** 地上的脚印和温的灰；拉班的人从右边追来 */
    track({ now, p }) {
      const v = cam(p, now), W = 900; sky('dusk', v, now, { sun: [70, 140, 19], hills: ['#a06a72', '#855565'] });
      lens(v, 0.7, () => ridge(214, 20, '#8f6458', 0.012, 3)); lens(v, 1, () => {
        flat(222, '#b0805f'); poly([[-1600, 238], [2000, 238], [2000, 276], [-1600, 276]], '#c99a74'); for (let n = 0; n < 60; n++) { const x = -330 + n * 17 + RN[n] * 9, y = 243 + RN[n + 70] * 28; oval(x, y, 2.6, 1.6, '#8c6148', 0.4); oval(x + 1, y + 4, 2.6, 1.6, '#8c6148', -0.4); }
        glow(84, 252, 46, 0.55 + 0.1 * Math.sin(now * 3), '255,140,80'); for (const [x, y] of [[66, 256], [74, 262], [98, 262], [104, 255], [84, 265]]) oval(x, y, 7, 4.6, '#7d6458'); oval(85, 256, 16, 5.6, '#b9aca2'); for (const [x, y] of [[80, 256], [90, 255], [86, 258]]) oval(x, y, 2.4, 1.4, '#e8703a'); for (let n = 0; n < 3; n++) { const t = (((now * 0.25 + n / 3) % 1) + 1) % 1; oval(86 + Math.sin(t * 5 + n) * 5, 246 - t * 50, 4 + t * 8, 4 + t * 7, `rgba(226,214,206,${0.28 * (1 - t)})`); }
        const u = p.near, x = lerp(430, 176, u), st = now * 7; person('laban', x, 252, { face: -1, step: st, lean: 0.18, h1: [26, -56] }); limb([[x - 26, 184], [x - 30, 254]], '#8a5a34', 3); ['son1', 'kin1', 'kin2', 'son2', 'kin3'].forEach((w, i) => { const q = x + 62 + i * 46; person(w, q, 250 + (i % 2) * 5, { face: -1, step: st + i * 1.3, lean: 0.14, h1: [20, -52] }); limb([[q - 20, 176], [q - 22, 254]], '#7a5030', 2.6); }); dust(262, now * 2, 0.24, '236,196,150');
      });
    },
    /** 两座山，两堆火，中间一道山谷；拉班的梦 */
    nights({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [150, 34, 14], hills: ['#2c3160', '#262a55'], y: 190 });
      lens(v, 1, () => {
        const Q = [[-1500, 1000], [-1500, 128], [-120, 134], [0, 128], [74, 146], [130, 196], [178, 244], [214, 250], [256, 232], [300, 226], [520, 224], [1900, 214], [1900, 1000]]; poly(Q, '#33355a'); poly([[-1500, 1000], [-1500, 190], [-60, 180], [60, 210], [150, 262], [214, 262], [280, 250], [1900, 246], [1900, 1000]], '#292a4a');
        tent(-60, 133, 0.5, 0.25); tent(6, 131, 0.46, 0.6); tent(-126, 136, 0.44, 0.15); blaze(56, 141, 9, 15, now); for (let n = 0; n < 7; n++) oval(-30 + n * 12, 134 + (n % 2) * 2, 4, 2.6, '#a8a6bc');
        above(330, 238, p.on, now); tent(452, 236, 1.7, 0); blaze(254, 244, 16, 24, now, 0.9);
        if (p.wake < 0.4) put(300, 248, 1, () => { oval(6, -12, 11, 9, '#c9b56a'); oval(14, -10, 8, 7.6, '#9a623f'); poly([[16, -4], [24, -4], [22, 2], [14, 0]], '#5a4636'); poly([[22, -12], [58, -20], [104, -10], [106, 2], [22, 2]], '#6b5e2c'); poly([[30, -7], [66, -13], [102, -4], [102, 2], [30, 2]], '#8a7a3e'); limb([[-10, 2], [118, 2]], '#4a3a40', 4); }); else person('laban', 330, 250, { face: -1, sit: 1, seat: 11, legs: 'cross', lean: 0.04, nod: -0.12, h1: [18, -30] });
        put(500, 268, 0.9, () => { poly([[0, -10], [40, -17], [84, -8], [86, 2], [0, 2]], '#604455'); oval(-8, -9, 9, 8, '#2a1c1a'); });
      });
    },
    /** 两家人对着：雅各在左，身后是帐篷；拉班从右边来。这一章的戏都在这里 */
    camp({ now, p, B, s }) {
      const v = cam(p, now), first = B.at.startsWith('天亮了'); sky('day', v, now, { sun: [330, 34, 17], hills: ['#a99a8a', '#94836f'] });
      lens(v, 0.6, () => { ridge(206, 34, '#a8986e', 0.008, 2); for (let n = 0; n < 30; n++) oval(-260 + RN[n] * 560, 188 + RN[n + 20] * 18, 5, 3.2, n % 3 ? '#f2ead9' : '#5a4038'); });
      lens(v, 1, () => {
        flat(216, '#bda06a'); for (let n = 0; n < 30; n++) { const x = -420 + RN[n] * 1150, y = 226 + RN[n + 50] * 66; limb([[x, y], [x + 2, y - 7]], '#94904e', 2); } rock(-28, 230, 0.8); bush(470, 226, 0.9, '#8b9058');
        tent(-470, 226, 1.7); tent(-215, 226, 1.7, 0, '#56604a', '#3f4836'); tent(50, 226, 1.7, 0, '#6e4a3e', '#53362e');
        // 孩子们躲在利亚的帘子后面；拉结帐篷的帘子
        if (p.peek > 0.05) { const b = Math.sin(now * 1.6) * 2; person('boy1', -196 + b, 227, { k: 0.62, nod: 0.1 }); person('girl', -178 - b, 229, { k: 0.52, nod: 0.05 }); person('boy2', -166, 231, { k: 0.44 }); poly([[-210, 226], [-207, 166], [-190, 160], [-194, 226]], '#6b5058'); }
        { const f = p.flap, w = Math.sin(now * 2.4) * 2 * f; box(57, 162, 58, 64, '#221a22'); if (f > 0.05) person('rachel', 92, 228, { k: 0.62, face: 1, nod: 0.12, h1: [20, -58] }); poly([[43, 226], [57, 161], [lerp(103, 80, f), 158], [lerp(116, 78, f) + w, 227]], '#6b5058'); limb([[lerp(103, 80, f), 158], [lerp(116, 78, f) + w, 227]], '#d8be96', 2); }
        const u = first ? cl(s / 5.6) : 1, lx = lerp(430, 288, u), st = first && u < 1 ? now * 6 : null, shake = Math.sin(now * 9) * 1.2 * p.hot;
        // 雅各这边的人
        const o = -70 * p.flap; person('bilhah', -62 + o, 238, { face: 1 }); person('leah', -30 + o * 0.7, 240, { face: 1, nod: 0.05, h1: [12, -46] }); person('man2', 34 + o, 236, { face: 1 }); person('servant', 64 + o, 238, { face: 1 });
        // 拉班的族人
        ['son1', 'kin1', 'kin2', 'son2', 'kin3'].forEach((w, i) => { const x = lx + 58 + i * 33; person(w, x, 238 + (i % 2) * 6, { face: -1, step: st === null ? null : st + i, h1: [17, -54] }); limb([[x - 17, 170], [x - 17, 244]], '#7a5030', 2.6); });
        if (p.kid > 0.05) person('boy2', lerp(150, 236, p.kid), 252, { k: 0.52, nod: -0.22, step: p.kid < 0.95 ? now * 5 : null });
        const point = p.point, jx = 184 + 16 * p.hot; person('jacob', jx, 250, { lean: 0.12 * p.hot, nod: p.hands > 0.4 ? 0.34 : -0.03, h1: p.hands > 0.2 ? [lerp(8, 24, p.hands), lerp(-42, -56, p.hands)] : point > 0.2 ? [32, -36] : p.show > 0.2 ? [lerp(8, 36, p.show), lerp(-42, -78, p.show)] : p.hot > 0.3 ? [30 + shake, -70 + shake] : undefined, h2: p.hands > 0.2 ? [18, -51] : p.show > 0.2 ? [lerp(-4, -34, p.show), lerp(-42, -72, p.show)] : p.hot > 0.3 ? [-10, -46] : undefined });
        const a = p.arm, t = Math.sin(now * 3) * 3; person('laban', lx, 250, { face: -1, step: st, lean: 0.05 * a - 0.05 * p.hot, nod: p.kid > 0.8 && a < 0.4 ? 0.36 : 0, h1: p.calm > 0.3 ? [16, -60] : a > 0.1 ? [lerp(8, 34, a), lerp(-42, -74, a) + t] : undefined, h2: p.calm > 0.3 ? [12, -52] : undefined });
        dust(258, now, 0.1);
      });
    },
    /** 他说的那场送行：手鼓、琴、唱歌的人。雅各站在中间，一动不动 */
    song({ now, p }) {
      const v = cam(p, now); sky('fire', v, now, { sun: null, hills: ['#7a3a3a', '#5f2c36'] });
      lens(v, 1, () => {
        flat(224, '#8a4f3c'); for (let n = 0; n < 11; n++) { const x = -120 + n * 62, y = 74 + Math.sin(n * 1.3) * 6 + Math.sin(now * 1.5 + n) * 2; if (n < 10) limb([[x, y], [x + 31, y + 13], [x + 62, 74 + Math.sin((n + 1) * 1.3) * 6]], '#5a2c28', 1.6); poly([[x + 24, y + 10], [x + 38, y + 10], [x + 31, y + 30]], ['#e0b060', '#c2413c', '#5f8fae'][n % 3]); }
        const b = Math.sin(now * 7), hop = (o) => Math.abs(Math.sin(now * 3.5 + o)) * 5; blaze(366, 232, 26, 40, now, 0.9);
        // 弹琴的
        person('kin3', 34, 250, { sit: 1, seat: 20, nod: 0.12 + b * 0.04, h1: [34, -44 + b * 4], h2: [26, -58] }); put(72, 216, 1, () => { limb([[-12, 10], [-15, -26]], '#8a5434', 4); limb([[12, 10], [15, -26]], '#8a5434', 4); limb([[-18, -26], [18, -26]], '#a86c40', 4); box(-14, 6, 28, 12, '#8a5434', 3); for (let n = -2; n <= 2; n++) limb([[n * 5, -25], [n * 4.4, 8]], '#fbf0d0', 0.9); });
        // 打手鼓的
        for (const [w, x, f, o] of [['woman', 118, 1, 0], ['woman2', 312, -1, 1.4]]) { person(w, x, 250 - hop(o), { face: f, h1: [26, -92], h2: [16 + b * 4, -86], nod: -0.1 }); put(x + f * 29, 152 - hop(o), 1, () => { oval(0, 0, 14, 14, '#8a5434'); oval(0, 0, 11, 11, '#f0dfb8'); for (let n = 0; n < 6; n++) oval(Math.cos(n * 1.05 + now) * 13, Math.sin(n * 1.05 + now) * 13, 1.8, 1.8, '#f0c46a'); }); }
        person('laban', 252, 256, { face: -1, h1: [30, -92 + b * 3], h2: [-26, -90 - b * 3], lean: -0.06 }); person('jacob', 178, 262, { face: 1, nod: 0.05 }); sack(150, 270, 0.6);
      });
    },
    /** 帐篷剖开看：雅各的、利亚的。拉班一顶一顶翻过去 */
    search({ now, p }) {
      const v = cam(p, now), x = p.x; wash(['#6fa0b8', '#c9d3c0']);
      lens(v, 1, () => {
        flat(236, '#a88c5e'); const room = (x0, w, c, rc, edge = '#4a3a40') => { poly([[x0 - w - 26, 242], [x0 - w + 8, 112], [x0 - w * 0.4, 62], [x0, 84], [x0 + w * 0.4, 62], [x0 + w - 8, 112], [x0 + w + 26, 242]], edge); poly([[x0 - w - 6, 240], [x0 - w + 22, 118], [x0 - w * 0.4, 76], [x0, 96], [x0 + w * 0.4, 76], [x0 + w - 22, 118], [x0 + w + 6, 240]], c); for (const q of [-0.4, 0.4]) limb([[x0 + w * q, 70], [x0 + w * q, 240]], '#8a6442', 5); rug(x0, 238, w * 0.74, rc); };
        room(90, 150, '#6a4c44', '#456f8c'); room(500, 150, '#6c7059', '#5d7042', '#3f4836');
        const n = ramp(x, 45, 88), m = ramp(x, 420, 540); sack(-10, 246, 1.2); sack(24, 250, 1, '#b89868'); poly([[56, 250], [66, lerp(236, 218, n)], [112, lerp(236, 212, n)], [134, 252]], '#c5d6e0'); limb([[70, lerp(240, 222, n)], [110, lerp(239, 217, n)]], '#5f8fae', 3); put(172, 250, 1, () => jar(0, 0, 1.05), 0.9 * n); jar(206, 250, 0.95, '#a8603a'); staff(222, 246, 120, 1);
        jar(408, 250, 1); put(436, 252, 1, () => jar(0, 0, 0.8, '#a8603a'), -1.4 * m); box(566, 226, 54, 24, '#8f6a46', 3); poly([[566, 228], [572, lerp(226, 200, m)], [614, lerp(226, 198, m)], [620, 228]], '#a87c50'); for (let i = 0; i < 4; i++) oval(544 + i * 14, 254 + (i % 2) * 5, 11, 5, ['#b9c795', '#e0c07a', '#7a8f5a', '#e6d3ac'][i]);
        person('leah', 606, 252, { face: -1, nod: 0.08, h1: [12, -46] }); const mv = x > 100 && x < 545; person('laban', x + (x > 300 ? -20 : 0), 254, { face: x > 300 ? 1 : 1, step: mv ? now * 7 : null, lean: mv ? 0.1 : 0.5, nod: 0.1, h1: mv ? undefined : [34, -34 + Math.sin(now * 5) * 5], h2: mv ? undefined : [28, -28 - Math.sin(now * 5) * 5] });
      });
    },
    /** 拉结的帐篷里：她坐在鞍垫上，父亲在摸粮袋 */
    rachel({ now, p }) {
      const v = cam(p, now), fl = Math.sin(now * 6) * 2.4 * p.feel; inside(now, 0.5, ['#3c2620', '#6e4a3e', '#93604a']); lens(v, 1, () => {
        glow(340, 130, 170, 0.4 + 0.25 * p.gone, '255,220,160'); limb([[60, -40], [64, 236]], '#8a6442', 6); limb([[312, -40], [308, 236]], '#8a6442', 6); poly([[330, -20], [420, -20], [414, 236], [336, 236]], '#d8b98a'); { const w = p.gone > 0.6 ? 0 : 1; poly([[330, -20], [lerp(420, 352, w), -20], [lerp(414, 344, w), 236], [336, 236]], '#6b5058'); }
        flat(236, '#5a3f36'); rug(170, 240, 130); sack(16, 246, 1.35); sack(-24, 250, 1.1, '#b89868'); sack(262, 246, 1.25); sack(296, 250, 1.05, '#b89868'); jar(228, 240, 0.8);
        // 鞍垫：开口里露出小神像的头
        put(142, 256, 1, () => { g.beginPath(); g.moveTo(-44, 0); g.quadraticCurveTo(-54, -26, -34, -31); g.quadraticCurveTo(0, -23, 34, -31); g.quadraticCurveTo(54, -26, 44, 0); g.closePath(); g.fillStyle = '#b8433a'; g.fill(); for (const u of [-26, 0, 26]) limb([[u, -27 + (u ? 0 : 1)], [u * 1.1, -1]], '#f0c46a', 3); limb([[-44, -1], [44, -1]], '#7a2c28', 3); for (let n = -4; n <= 4; n++) limb([[n * 10, 0], [n * 10, 6]], '#f0c46a', 1.8); poly([[-45, -8], [-42, -20], [-16, -17], [-14, -6]], '#2a1416'); idol(-35, -5, 0.42, '#e0a070', '#a86a44', -0.5); idol(-24, -4, 0.42, '#d8935e', '#a86a44', 0.3); });
        const press = p.press; person('rachel', 140, 256, { sit: 1, seat: 33, nod: lerp(0.04, 0.16, press), lean: 0.02, h1: press > 0.2 ? [20, -40] : [17, -44], h2: press > 0.2 ? [-16, -36] : undefined });
        if (p.x < 440) { const x = p.x; person('laban', x, 258, { face: p.gone > 0.05 ? 1 : p.press > 0.5 ? -1 : 1, step: p.gone > 0.05 ? now * 6 : null, lean: p.press > 0.5 ? 0.04 : 0.46 * p.feel, nod: 0.12, h1: p.press > 0.5 ? [20, -50] : [32, lerp(-42, -40, p.feel) + fl], h2: p.press > 0.5 ? undefined : [28, -28 - fl] }); }
      });
    },
    /** 夜里的羊圈边：黑地里的眼睛，雅各举着杖赶过去 */
    wolf({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [80, 34, 12], hills: ['#262a55', '#20234a'] });
      lens(v, 1, () => { flat(222, '#30335a'); for (let n = 0; n < 5; n++) bush(330 + n * 46, 232, 1.3, '#3b407a');
        const u = p.chase, wx = lerp(296, 346, u); put(wx, 246, 1.15, () => { for (const q of [-18, -12, 12, 18]) limb([[q, -14], [q + Math.sin(now * 8 + q) * 5, 0]], '#0b0d20', 4); oval(0, -19, 24, 9, '#0b0d20'); poly([[-18, -26], [-34, -34], [-44, -25], [-28, -14]], '#0b0d20'); poly([[-36, -31], [-34, -43], [-28, -32]], '#0b0d20'); limb([[22, -20], [38, -14]], '#0b0d20', 5); oval(-37, -28, 1.7, 1.7, '#ffd777'); }, 0, u > 0.35 ? -1 : 1);
        flock(6, -110, 120, 236, 252, 1.1, now, 44, -1); const x = lerp(150, 218, u); person('jacob', x, 256, { step: u < 0.95 ? now * 8 : null, lean: 0.2, h1: [31, -84], h2: [22, -62] }); limb([[x + 14, 214], [x + 50, 122]], '#a8744a', 4); goat(254, 266, 0.8, now, 0, -1); });
    },
    /** 同一块地方：白天的太阳，夜里的霜 */
    years({ now, p }) {
      const v = cam(p, now), k = p.night; wash([mix('#7fb0c8', '#0b0f2c', k), mix('#f0dca0', '#1a2350', k), mix('#f4c878', '#3f4678', k)]); lens(v, 0.12, () => { if (k > 0.3) stars(k, now); const c = k > 0.5; glow(280, 40, c ? 90 : 210, 0.7, c ? '200,215,255' : '255,224,130'); oval(280, 40, c ? 13 : 27, c ? 13 : 27, c ? '#f1ecd8' : '#fff0b8'); });
      lens(v, 0.45, () => ridge(204, 18, mix('#cfa868', '#2c3160', k), 0.012, 3)); lens(v, 1, () => {
        flat(222, mix('#dcb670', '#3f4672', k)); for (let n = 0; n < 40; n++) { const x = -320 + RN[n] * 1020, y = 232 + RN[n + 50] * 60; limb([[x, y], [x + 2, y - 7]], mix('#b48f4a', '#c8d6f0', k), 2); if (k > 0.5) oval(x + 1, y - 8, 1.4, 1.4, '#eef4ff'); }
        flock(6, 250, 470, 232, 248, 1.05, now, 77); flock(4, -140, 40, 232, 246, 1, now, 88); rock(96, 252, 1.5, mix('#b8986c', '#5c6090', k), mix('#967a54', '#474a78', k));
        person('jacob', 146, 256, { sit: 1, seat: 20, lean: lerp(0.24, 0.16, k), nod: lerp(0.3, -0.02, k), h1: k > 0.5 ? [24, -52] : [15, -80], h2: [22, -34] }); if (k > 0.5) { poly([[122, 252], [126, 218], [138, 201], [157, 200], [165, 214], [176, 230], [178, 250]], '#8a7a6a'); limb([[140, 202], [150, 207], [158, 201]], '#b5a596', 5); limb([[152, 210], [158, 250]], '#75675a', 2); for (let n = 0; n < 2; n++) { const t = (((now * 0.35 + n / 2) % 1) + 1) % 1; oval(168 + t * 20, 170 - t * 6, 3 + t * 6, 2 + t * 4, `rgba(226,236,255,${0.4 * (1 - t)})`); } } limb([[176, 160], [172, 258]], mix('#8a5a34', '#6a5a6a', k), 3);
      });
    },
    /** 一根木杖，一年刻一道：七道、七道、六道 */
    notch({ now, p }) {
      const v = cam(p, now); wash(['#6a4a3a', '#a07550', '#c99a68']); lens(v, 0.6, () => { for (let n = 0; n < 40; n++) box(-500 + RN[n] * 1400, -60 + RN[n + 40] * 340, 60, 3, 'rgba(70,40,24,.16)', 1); });
      lens(v, 1, () => { limb([[-160, 146], [560, 134]], '#5d3a24', 40); limb([[-160, 144], [560, 132]], '#a8744a', 34); limb([[-160, 136], [560, 124]], '#c08a5c', 6); for (const x of [-60, 210, 480]) oval(x, 144, 9, 5, '#8a5a34'); let n = 0; for (const [x0, m, c] of [[-20, 7, '#f0b98a'], [170, 7, '#b9c795'], [360, 6, '#f4ead6']]) for (let i = 0; i < m; i++, n++) { const t = ramp(p.n * 21, n * 0.95, n * 0.95 + 1), x = x0 + i * 21, y = 141 - x * 0.0167; if (t > 0) { limb([[x, y - 14], [x + 3, y - 14 + 28 * t]], '#4a2a1a', 5); limb([[x + 1.6, y - 13], [x + 4.4, y - 13 + 26 * t]], c, 1.8); } }
        const m = cl(p.n * 21 / 0.95, 0, 19), hx = lerp(-20, 465, m / 19) + 16; put(hx, 172 + Math.sin(now * 6) * 2, 1, () => { limb([[10, 26], [30, 110]], '#5f8fae', 34); limb([[4, 6], [12, 30]], '#b07850', 20); limb([[0, 0], [-6, -14]], '#b07850', 9); limb([[8, -2], [4, -14]], '#a06c46', 9); poly([[-10, -12], [-6, -34], [0, -36], [2, -12]], '#d9a860'); }); });
    },
    /** 要是空着手走：一个人，一根手杖，一条长路 */
    alone({ now, p }) {
      const v = cam(p, now); wash(['#4a4a6a', '#8a7a8a', '#c9ac98']); lens(v, 0.4, () => ridge(206, 20, '#7d6f80', 0.01, 2)); lens(v, 1, () => { flat(226, '#9a8478'); poly([[-1600, 246], [2000, 246], [2000, 268], [-1600, 268]], '#b39c8c'); for (let n = 0; n < 12; n++) rock(-260 + ((((n * 90 + now * 20) % 1000) + 1000) % 1000), n % 2 ? 236 : 286, 0.5, '#8a786e', '#74645c'); above(204, 230, 0.75, now); person('jacob', 200, 258, { face: -1, step: now * 5, lean: 0.12, nod: 0.22, h1: [24, -54], h2: [-14, -40] }); limb([[176, 184], [172, 260]], '#8a5a34', 3); dust(266, now, 0.16, '232,214,200'); });
    },
    /** 石柱和石堆：雅各在左，拉班在右 */
    heap({ now, p, s, B }) {
      const v = cam(p, now), n = B.set === 'heapNight' ? 1 : 0, e = p.eve; if (n) sky('night', v, now, { sun: [300, 34, 13], hills: ['#2c3160', '#262a55'] }); else sky(e > 0.3 ? 'dusk' : 'day', v, now, { sun: e > 0.3 ? [90, 132, 19] : [320, 34, 17], hills: e > 0.3 ? ['#8a6480', '#6d4d6c'] : ['#a99a8a', '#94836f'] });
      lens(v, 0.6, () => ridge(208, 24, n ? '#30335e' : e > 0.3 ? '#7a5a68' : '#a8986e', 0.009, 4));
      lens(v, 1, () => {
        const gr = n ? '#3a3d64' : e > 0.3 ? '#a07a5c' : '#bda06a'; ridge(226, 6, gr, 0.007, 1); flat(230, gr); for (let i = 0; i < 26; i++) { const x = -330 + RN[i] * 1060, y = 238 + RN[i + 50] * 56; limb([[x, y], [x + 2, y - 7]], n ? '#4c5080' : '#8c8850', 2); }
        const lift = p.up, set = lift >= 0.98; if (!n) { tent(-150, 230, 1.35, 0, '#6e4a3e', '#53362e'); person('rachel', -14, 244, { nod: 0.05, h1: [12, -46] }); person('leah', 26, 246, { nod: 0.05 }); person('joe', 2, 252, { k: 0.5 }); person('girl', 46, 254, { k: 0.52 }); person('boy1', -40, 252, { k: 0.62 }); tent(520, 230, 1.35, 0); ['son1', 'kin2', 'son2'].forEach((w, i) => person(w, 372 + i * 36, 244 + (i % 2) * 5, { face: -1 })); }
        longStone(200, 246, 1, lerp(1.25, 0, ramp(lift, 0, 1)), n); heap(206, 258, p.pile, n);
        if (n) { put(326, 262, 1, () => { poly([[0, -10], [40, -17], [90, -8], [92, 2], [0, 2]], '#55632c'); oval(-8, -9, 9, 8, '#5a4636'); }); put(430, 256, 0.9, () => { poly([[0, -10], [40, -17], [84, -8], [86, 2], [0, 2]], '#604455'); oval(-8, -9, 9, 8, '#2a1c1a'); }); put(-30, 262, 0.95, () => { poly([[0, -10], [40, -17], [84, -8], [86, 2], [0, 2]], '#b3642f'); oval(-8, -9, 9, 8, '#f0b98a'); }); glow(120, 250, 90, 0.35, '255,150,90'); person('jacob', 118, 258, { sit: 1, seat: 18, nod: 0.02, lean: 0.12, h1: [24, -38] }); rock(112, 262, 0.8, '#5c6090', '#474a78'); return; }
        const jx = lerp(158, 128, p.pile); above(130, 234, p.vow * 0.6, now); if (!set || p.pile < 0.05) person('jacob', 164, 254, { lean: lerp(0.55, 0.12, lift), nod: 0.1, h1: [lerp(38, 24, lift), lerp(-22, -56, lift)], h2: [lerp(32, 22, lift), lerp(-16, -40, lift)] }); else person('jacob', jx, 254, { nod: p.vow > 0.3 ? -0.24 : 0.06, h1: p.vow > 0.2 ? [24, lerp(-44, -92, p.vow)] : p.kin > 0.4 ? [32, -64] : undefined }); 
        const t = Math.sin(now * 2.6) * 2; person('laban', lerp(316, 286, p.pile), 254, { face: -1, nod: 0.08, h1: p.point > 0.2 ? [36, -46 + t] : [14, -44] });
        if (p.kin > 0.05 && p.pile < 0.99) [['kin1', 320, 1], ['man2', 78, 0]].forEach(([w, x, r]) => { const q = (((now * 0.22 + r * 0.5) % 1) + 1) % 1, X = lerp(x + (r ? 120 : -90), x + (r ? -60 : 66), q); person(w, X, 264, { face: r ? -1 : 1, step: now * 6, lean: 0.2, h1: [24, -44], h2: [22, -36] }); oval(X + (r ? -25 : 25), 220, 13, 9, '#a8947f'); });
      });
    },
    get heapNight() { return this.heap; },
    /** 山上的一顿饭：一堆火，两家人 */
    feast({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [330, 30, 12], hills: ['#3a3560', '#302c54'] });
      lens(v, 1, () => {
        flat(224, '#4a4058'); altar(392, 228, 0.9, now, 12); longStone(464, 232, 0.9, 0, 0.8); heap(470, 240, 1, 0.8); tent(-150, 228, 1.4, 0.5, '#5a3d3c', '#43302f'); glow(204, 230, 200, 0.55, '255,170,90'); const sit = (w, x, y, f, o = {}) => person(w, x, y, { sit: 1, seat: 11, legs: 'cross', face: f, nod: Math.sin(now * 1.3 + x) * 0.05 + 0.04, ...o });
        sit('son1', 254, 236, -1); sit('leah', 150, 236, 1); sit('jacob', 112, 244, 1, { h1: [30, -34] }); blaze(204, 254, 40, 50, now); for (const [a, b] of [[178, 230], [186, 224], [222, 180]]) limb([[a, 258], [b, 254]], '#4a2c26', 6);
        // 拉结坐在边上，鞍垫还在身下
        put(50, 262, 0.8, () => { g.beginPath(); g.moveTo(-44, 0); g.quadraticCurveTo(-54, -26, -34, -31); g.quadraticCurveTo(0, -23, 34, -31); g.quadraticCurveTo(54, -26, 44, 0); g.closePath(); g.fillStyle = '#a03c38'; g.fill(); for (const u of [-26, 0, 26]) limb([[u, -27], [u * 1.1, -1]], '#e0b060', 3); limb([[-44, -1], [44, -1]], '#6f2826', 3); }); person('rachel', 48, 262, { sit: 1, seat: 27, nod: 0.26, h1: [18, -34], h2: [-14, -30] }); person('joe', 88, 266, { k: 0.5, sit: 1, seat: 10, legs: 'cross' });
        sit('laban', 304, 262, -1, { h1: [28, -36] }); sit('kin3', 356, 258, -1); for (const x of [150, 176, 246, 268]) { oval(x, 272, 12, 4, '#8a5434'); oval(x, 269, 9, 3.6, '#e2b06a'); } for (let n = 0; n < 9; n++) { const t = (((now * 0.3 + n / 9) % 1) + 1) % 1; oval(204 + Math.sin(n * 2 + t * 5) * 18, 210 - t * 90, 1.4, 1.4, `rgba(255,200,120,${1 - t})`); }
      });
    },
    /** 往左的路：远处想起来的那个人，红头发，背对着火光 */
    ahead({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: null, hills: ['#2c2c58', '#24244c'] }); lens(v, 0.3, () => glow(-40, 196, 150, 0.25 + 0.5 * p.u, '226,96,60'));
      lens(v, 1, () => { flat(226, '#33355c'); poly([[250, 520], [760, 520], [470, 310], [320, 266], [180, 247], [40, 236], [-120, 228], [-120, 230], [20, 243], [130, 262], [200, 300]], '#565a86'); for (const [x, y, k] of [[150, 236, 0.7], [-10, 232, 0.5], [420, 252, 1]]) rock(x, y, k, '#4c5080', '#3c4068');
        fade(p.u, () => { glow(58, 176, 110, 0.7, '226,110,70'); person('esau', 58, 238, { k: 1, face: 1, nod: 0.04, h1: [18, -58], rim: 0.4, rimC: '255,140,90' }); limb([[76, 140], [76, 240]], '#6b3a24', 3); });
        longStone(338, 250, 0.8, 0, 1); heap(342, 256, 1, 1); person('jacob', 252, 260, { face: -1, nod: -0.02, h1: [18, -52] }); limb([[234, 190], [234, 262]], '#8a5a34', 3); sheep(292, 268, 1, now, '#a8a6bc', -1, 1); });
    },
  };
};

export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
