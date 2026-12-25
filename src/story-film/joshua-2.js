// 《约书亚记》第 2 章，「讲成故事」的写法：两个探子躲在城墙里的一间屋子；喇合救了他们，也替全家要一句话；凭据是窗上的一条朱红线绳。
// 耶利哥城墙、屋里、房顶在 joshua-stage.js；王宫、街上、红海、山上的石头在这里。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { JOSHUA_FOLK, JERICHO, ROOF, joshuaStage } from './joshua-stage.js';
import { RN, chain } from './people.js';

const MORE = { ...JOSHUA_FOLK, father: { ...FOLK.elder, cloth: '#7a6a8a', top: '#7a6a8a', shade: '#5d5069', sash: '#e0c070' }, mother: { ...FOLK.woman2, cloth: '#c98a4a', top: '#c98a4a', shade: '#a06a34', wrap: '#ecd0a0', band: '#a06a34' }, sister: { ...FOLK.woman, cloth: '#5f8f7a', top: '#5f8f7a', shade: '#46705e', wrap: '#bcdccb', band: '#46705e' } };
const ROOMS = { cx: 200, cy: 150, z: 0.85, rx: 300, rf: -1, sit: 1, c1: 0, c2: 0, door: 0, in: 0, say: 0, tie: 0, listen: 0 };
const WALL = { cx: 200, cy: 100, z: 0.6, gate: 0, run: 0, d1: 0, d2: 0, lean: 0, away: 0, held: 0, cord: 0 };
const ROOFS = { cx: 200, cy: 160, z: 0.9, open: 0, up: 0, rx: 306, kneel: 0, look: 0, say: 0, stand: 0 };
const START = {
  leave: { cx: 200, cy: 160, z: 0.85, go: 0 }, sent: { cx: 200, cy: 160, z: 1 }, enter: { ...WALL, gate: 1, cy: 120, z: 0.62 }, house: { ...WALL, cx: 262, cy: 60, z: 0.8 },
  room: ROOMS, king: { cx: 200, cy: 150, z: 0.85, up: 0 }, street: { cx: 200, cy: 160, z: 0.9 },
  hide: { ...ROOMS, rx: 60, sit: 0 }, door: { ...ROOMS, rx: 160, sit: 0, c1: 1.3, c2: 1.3 }, chase: { ...WALL, gate: 1 }, above: { ...ROOMS, rx: 214, sit: 0, c1: 1.3, c2: 1.3 },
  roof: ROOFS, roofB: { ...ROOFS, open: 1, up: 1, rx: 232, kneel: 1 }, sea: { cx: 200, cy: 150, z: 0.8 }, crowns: { cx: 200, cy: 170, z: 1 }, watch: { ...WALL, cx: 100, cy: 20, z: 1.1 },
  family: { cx: 200, cy: 160, z: 0.9 }, roofC: { ...ROOFS, open: 1, up: 1, rx: 232, kneel: 1 },
  streetB: { cx: 200, cy: 150, z: 0.9 }, safe: { cx: 200, cy: 150, z: 0.9 }, rope: { ...WALL, z: 0.7 }, foot: { ...WALL, d1: 1, d2: 1, lean: 1, cx: 250, cy: 130, z: 0.85 }, flee: { ...WALL, d1: 1, d2: 1, lean: 1, held: 1, z: 0.8 },
  tie: { ...ROOMS, rx: 268, rf: 1, sit: 0, c1: 1.3, c2: 1.3 }, morning: { ...WALL, cx: 262, cy: 70, z: 2.2, cord: 1 }, rocks: { cx: 200, cy: 150, z: 0.9, day: 0 },
  report: { cx: 200, cy: 160, z: 1, look: 0 }, long: { cx: 200, cy: 160, z: 0.9 }, awake: { cx: 220, cy: 150, z: 0.95, up: 1 }, knot: { ...ROOMS, rx: 292, rf: 1, sit: 0, c1: 1.3, c2: 1.3, tie: 1 }, last: { ...WALL, cx: 262, cy: 40, z: 2.4, cord: 1 }, river: { cx: 330, cy: 150, z: 0.95 },
};
export const BEATS = chain(START, [
  ['天还没亮，两个人悄悄', 'leave', 7, { cx: 230, cy: 170, z: 1.25, go: 1 }],
  ['约书亚只交代了他们一句', 'sent', 6, { cx: 196, cy: 168, z: 1.7 }],
  ['跟着进城的人走进了耶利哥', 'enter', 7, { cx: 60, cy: 150, z: 0.95 }],
  ['厚得里面可以住人', 'house', 7, { cx: 262, cy: 36, z: 1.7 }],
  ['两个人在她那里住下了', 'room', 6, { cx: 190, cy: 160, z: 1 }],
  ['喇合点上灯，摆了两只碗', 'room', 6, { cx: 246, cy: 182, z: 1.8, rx: 268, say: 1 }],
  ['她看了看他们的脚', 'room', 6, { cx: 216, cy: 232, z: 3, say: 0 }],
  ['消息一路传到了王那里', 'king', 6, { cx: 200, cy: 160, z: 1.1 }],
  ['今夜有几个以色列人来到这里', 'king', 6, { cx: 300, cy: 156, z: 1.9, up: 1 }],
  ['街上亮起了火把', 'street', 6, { cx: 220, cy: 176, z: 1.3 }],
  ['喇合从门缝里看见了火光', 'hide', 6, { cx: 60, cy: 170, z: 1.7, listen: 1 }],
  ['她朝梯子指了指', 'hide', 7, { cx: 140, cy: 120, z: 0.95, listen: 0, rx: 178, say: 1, c1: 1.3, c2: 0.55 }],
  ['她刚下来，门就响了', 'door', 5, { cx: 90, cy: 160, z: 1.4 }],
  ['喇合开了门', 'door', 6, { cx: 90, cy: 164, z: 1.35, rx: 104, door: 1, in: 0.6 }],
  ['不错，那些人到我这里来过', 'door', 6, { cx: 84, cy: 158, z: 2, say: 1 }],
  ['她往旁边站了半步', 'door', 7, { cx: 196, cy: 188, z: 1.9, rx: 212, in: 1, say: 0 }],
  ['城门要关的时候，那些人出去了', 'door', 6, { cx: 130, cy: 164, z: 1.25, say: 1 }],
  ['兵看了她一会儿', 'chase', 7, { cx: -60, cy: 150, z: 0.95, run: 1 }],
  ['城门就在后面关上了', 'chase', 6, { cx: 20, cy: 176, z: 1.7, gate: 0 }],
  ['那两个人就在她头顶上', 'above', 6, { cx: 200, cy: 120, z: 0.9, listen: 0.6 }],
  ['房顶上晒着一大堆亚麻秆', 'roof', 7, { cx: 120, cy: 204, z: 2 }],
  ['他们也出不去了', 'roof', 6, { cx: 200, cy: 130, z: 0.78 }],
  ['喇合上来了，没有拿灯', 'roof', 6, { cx: 262, cy: 176, z: 1.5, rx: 262 }],
  ['她掀开麻秆', 'roof', 6, { cx: 172, cy: 200, z: 1.9, rx: 232, kneel: 1, open: 1 }],
  ['我知道耶和华把这地给了你们', 'roofB', 6, { cx: 214, cy: 178, z: 2.1, say: 1 }],
  ['两个人愣住了', 'roofB', 5, { cx: 134, cy: 178, z: 2.3, say: 0 }],
  ['在你们面前使红海的水干了', 'sea', 8, { cx: 200, cy: 160, z: 1.1 }],
  ['西宏和噩', 'crowns', 7, { cx: 200, cy: 196, z: 1.7 }],
  ['我们一听见，心就化了', 'roofB', 6, { cx: 226, cy: 174, z: 2.5, look: -0.6 }],
  ['墙头上的兵走过来', 'watch', 6, { cx: 190, cy: -6, z: 2.7 }],
  ['喇合抬头看了看天', 'roofC', 7, { cx: 206, cy: 134, z: 1.05, look: 1 }],
  ['你们也要对我父亲的家施慈爱', 'roofC', 6, { cx: 190, cy: 176, z: 1.7, look: 0, say: 1 }],
  ['我的父亲、母亲、兄弟、姐妹', 'roofC', 6, { cx: 226, cy: 172, z: 2.4 }],
  ['她的家人就在那些灯下面', 'family', 7, { cx: 200, cy: 180, z: 1.35 }],
  ['两个人互相看了一眼', 'roofC', 6, { cx: 140, cy: 176, z: 2.1, say: 0 }],
  ['我们愿拿自己的性命替你们去死', 'roofC', 7, { cx: 188, cy: 150, z: 1.2, stand: 1 }],
  ['可是喇合有一扇窗', 'rope', 6, { cx: 240, cy: 60, z: 1.1 }],
  ['第一个人翻过窗台', 'rope', 8, { cx: 262, cy: 110, z: 1.2, d1: 0.72 }],
  ['两个人都落了地', 'foot', 6, { cx: 262, cy: 116, z: 0.95 }],
  ['怎么认得出这一家', 'foot', 6, { cx: 280, cy: 196, z: 1.8 }],
  ['喇合手里握着一条线绳', 'foot', 6, { cx: 268, cy: 44, z: 3, held: 1 }],
  ['你要把这条朱红色的线绳', 'foot', 7, { cx: 270, cy: 130, z: 1.05 }],
  ['凡是出了你家的门到街上去的', 'streetB', 6, { cx: 200, cy: 160, z: 1.15 }],
  ['可是留在屋里的人', 'safe', 6, { cx: 220, cy: 160, z: 1.1 }],
  ['两个影子贴着墙脚走了', 'flee', 7, { cx: 400, cy: 150, z: 1, away: 1, lean: 0.4 }],
  ['喇合把粗绳子收上来', 'tie', 7, { cx: 306, cy: 142, z: 2.1, rx: 292, tie: 1 }],
  ['多了细细的一道红', 'morning', 9, { cx: 220, cy: 104, z: 0.66 }],
  ['两个人躲在山上的石头后面', 'rocks', 7, { cx: 170, cy: 170, z: 1.35, day: 0.5 }],
  ['第三天，那些人低着头', 'rocks', 7, { cx: 165, cy: 172, z: 1.45, day: 1 }],
  ['两个人下了山，过了河', 'report', 6, { cx: 200, cy: 166, z: 1.25 }],
  ['把全地交在我们手里了', 'report', 6, { cx: 154, cy: 164, z: 1.9 }],
  ['自己当探子的那一年', 'long', 8, { cx: 200, cy: 172, z: 1.2 }],
  ['睡不着的是墙里面的人', 'awake', 6, { cx: 290, cy: 160, z: 1.7 }],
  ['她摸了摸那个结', 'knot', 6, { cx: 316, cy: 134, z: 2.4 }],
  ['她望着河的方向', 'last', 7, { cx: 230, cy: 90, z: 0.95 }],
  ['河水还是满的', 'river', 9, { cx: 150, cy: 156, z: 1.05 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), J = joshuaStage(S, K), { poly, limb, box, oval, glow, put, wash, lens, person, blaze, cam, sky, flat, house, rock, tent } = S;
  const br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5, ov = (x) => ((x % 1) + 1) % 1, F = 252;
  const torch = (x, y, now, k = 1) => { limb([[x, y + 14 * k], [x, y - 16 * k]], '#6d4530', 4 * k); blaze(x, y - 15 * k, 13 * k, 24 * k, now + x, 1); };
  const bowl = (x, y, k = 1) => put(x, y, k, () => { poly([[-10, -8], [10, -8], [6, 0], [-6, 0]], '#c2713f'); oval(0, -8, 10, 2.6, '#f0dfb8'); });
  const clip = (rects, f) => { g.save(); g.beginPath(); rects.forEach((r) => g.rect(...r)); g.clip(); f(); g.restore(); };
  /** 兵：手里举着火把 */
  const guard = (x, y, now, o = {}) => { const { face = 1, k = 1, step = null } = o; person('cguard', x, y, { face, k, step, breath: br(now, x), h1: [20, -70], lean: o.lean ?? 0 }); torch(x + 20 * k * face, y - 72 * k, now, k); };

  /** 喇合家里。c1、c2 两个人爬梯子爬到哪（1.3 已经上去了）；in 兵进来多少 */
  const inside = (time, { bowls = true, lamp = 1 } = {}) => ({ s, now, p, B }) => {
    const v = cam(p, now); J.room(v, now, { time, lamp, door: p.door, cord: B.set === 'knot' ? 1 : ramp(p.tie, 0.75, 1) });
    lens(v, 1, () => {
      if (bowls) { bowl(204, 212); bowl(236, 212); }
      if (p.listen > 0.02 && B.set === 'hide') { const a = p.listen * (0.7 + 0.3 * Math.sin(now * 7)); box(34, 102, 3, 128, `rgba(255,190,100,${a})`); poly([[36, 232], [36, 226], [118, 250], [96, 258]], `rgba(255,190,100,${0.3 * a})`); }
      // 门口的兵
      if (p.door > 0.05) { glow(4, 160, 120, 0.7 * p.door, '255,170,90'); clip([[-14, 100, 1500, 400]], () => { guard(lerp(-40, -2, p.in), 244, now, { k: 0.98 }); guard(lerp(-60, 40, p.in), F, now, { lean: 0.08 * p.in }); }); }
      // 两个探子：坐着，或者在梯子上
      const climb = (w, c, x0, n) => { if (c > 1.25) return; if (p.sit > 0.5) return person(w, x0, F, { face: n ? -1 : 1, sit: 1, seat: 19, nod: 0.12, breath: br(now, n), h1: [24, -34], h2: [18, -30] }); if (c < 0.02) return person(w, x0, F, { face: n ? -1 : 1, breath: br(now, n) }); const a = cl(c * 5), y = lerp(F, 244 - (c - 0.1) * 215, a); clip([[-1500, 14, 3400, 900], [92, -400, 52, 420]], () => person(w, lerp(x0, 112, a), y, { face: 1, step: B.p[n ? 'c2' : 'c1'] > c + 0.01 ? now * 6 : 0.8, lean: 0.05, h1: [16, -96], h2: [14, -78] })); };
      climb('spy1', p.c1, p.sit > 0.5 ? 172 : 156, 0); climb('spy2', p.c2, p.sit > 0.5 ? 262 : 214, B.set === 'room' ? 1 : 0);
      const walk = Math.abs(B.p.rx - p.rx) > 0.8, dir = walk ? Math.sign(B.p.rx - p.rx) : null, half = B.at.startsWith('她往旁边'), face = half ? -1 : dir ?? (['hide', 'room', 'door', 'above'].includes(B.set) ? -1 : 1);
      if (B.set === 'room') { if (p.sit) { oval(172 - 4, 236, 15, 4, '#7a5236'); oval(266, 236, 15, 4, '#7a5236'); } }
      const tying = p.tie > 0.02, rx = B.set === 'room' ? p.rx + 46 : p.rx;
      if (B.set === 'room') for (const [fx, f] of [[197, 1], [237, -1]]) for (let n = 0; n < 4; n++) oval(fx + f * (n * 2.6 - 3), F - 0.5 + (n % 2), 2.6, 1.5, '#4a3626');
      person('rahab', rx, F, { face, step: walk && !half ? now * 6 : null, breath: br(now, 3), nod: B.set === 'room' ? 0.2 : B.set === 'above' ? -0.42 * p.listen : p.listen * 0.12, lean: B.set === 'hide' ? 0.22 * p.listen : 0, h1: tying ? [30 + Math.sin(now * 3) * 2 * (1 - ramp(p.tie, 0.85, 1)), lerp(-60, -92, ramp(p.tie, 0, 0.7))] : p.say > 0.02 ? (B.set === 'room' ? [lerp(8, 30, p.say), lerp(-40, -48, p.say)] : B.set === 'hide' ? [lerp(8, 30, p.say), lerp(-40, -86, p.say)] : [lerp(8, 22, p.say), lerp(-40, -60 + Math.sin(now * 2.2) * 3, p.say)]) : p.listen > 0.3 && B.set === 'hide' ? [22, -76] : null, h2: tying ? [26, lerp(-56, -86, ramp(p.tie, 0, 0.7))] : null });
      if (tying && B.set === 'tie' && p.tie < 0.76) J.redCord(rx + 30, F - lerp(60, 92, ramp(p.tie, 0, 0.7)), 62, now, 3.2);
    });
  };

  /** 城墙外面的那扇窗：喇合在窗里，探子顺着绳子下来 */
  const outside = (time, o = {}) => ({ s, now, p, B }) => {
    const v = cam(p, now), X = JERICHO.window, sy = JERICHO.sill; J.jericho(v, now, { time, gate: p.gate, lit: time === 'night' ? 0.75 : time === 'dusk' ? 0.8 : 0, cord: p.cord, men: o.men ?? 3 });
    lens(v, 1, () => {
      if (o.crowd) { J.folk(-330, 0, 252, 13, now, { k: 2.2, walk: 1, time: 'dusk' }); person('man2', -70, 264, { step: now * 5 }); person('spy1', -26, 268, { step: now * 5 + 1, nod: -0.24 }); person('spy2', 12 + ramp(s, 1, 5) * 10, 262, { step: now * 5 + 2, nod: -0.3 }); person('woman2', 96, 266, { face: -1, step: now * 5 }); S.jar(107, 176, 0.72); }
      if (p.run > 0.01) for (let n = 0; n < 7; n++) { const x = 24 - ramp(p.run, 0, 1) * (70 + n * 52) - s * 11 * (B.p.gate > 0.5 ? 1 : 0) - (B.p.gate < 0.5 ? 700 : 0), y = 254 + (n % 2) * 8; if (x > -900) guard(x, y, now, { face: -1, step: now * 9 + n, k: 0.94, lean: 0.16 }); }
      if (o.rahab) {
        const u = p.lean, hy = sy + 21; clip([[X - 16, sy - 41, 32, 40]], () => person('rahab', X - 4, hy, { k: 0.54, face: 1, lean: 0.16 * u, nod: 0.3 * u, breath: br(now) }));
        if (u > 0.05) limb([[X + 2, sy - 16], [X + 14, sy - 8], [X + 21, sy + 3 * u]], '#b8433a', 5); if (u > 0.05) oval(X + 22, sy + 4 * u, 3, 3, '#ad7449');
        if (p.held > 0.4) J.redCord(X + 22, sy + 4, 34, now, 2.4);
      }
      if (o.rope && p.away < 0.3) { limb([[X - 5, sy - 6], [X - 6, sy + 4], [X - 6 + Math.sin(now * 1.4) * 1.5, 236]], '#4a3420', 4.6); limb([[X - 5, sy - 6], [X - 6, sy + 4], [X - 6 + Math.sin(now * 1.4) * 1.5, 236]], '#d9b981', 2.8); }
      if (o.rope) for (const [w, d, gx, n] of [['spy1', p.d1, X + 34, 0], ['spy2', p.d2, X + 72, 1]]) {
        if (d < 0.02) continue;
        if (d < 0.98) person(w, X - 14, lerp(sy + 62, 246, d), { k: 0.9, face: 1, sit: 0.36, seat: 34, step: now * 4, lean: -0.1, nod: -0.2, h1: [12, -96], h2: [10, -78] });
        else { const x = gx + p.away * (120 + n * 24) + (p.away > 0.02 ? s * 5 : 0), go = B.p.away > 0.5; person(w, x, 256 + n * 6, { k: 0.96, face: go ? 1 : -1, step: go ? now * 7 + n : null, lean: go ? 0.3 : 0, nod: go ? 0.1 : -0.42, breath: br(now, n), h1: !go && n === 0 && B.at.startsWith('你要把') ? [22, -88] : null }); }
      }
    });
  };

  const roof = ({ s, now, p, B }) => {
    const v = cam(p, now); J.roof(v, now, { time: 'night', flax: false });
    lens(v, 1, () => {
      const f = ROOF.flax, y = 250;
      if (p.up < 0.5) { J.H.sleeper(f - 24 + 58 * p.open, lerp(250, 240, p.open), 0.9, now, { face: -1, skin: '#a86f48', hair: '#2a1c1a', blanket: '#8f7350', edge: '#6f5839' }); J.H.sleeper(f - 24 + 44 * p.open, lerp(252, 247, p.open), 0.9, now + 1, { face: -1, skin: '#b57c55', hair: '#4a3024', blanket: '#5f7a86', edge: '#465e69' }); J.flax(f, 256, 1, p.open); }
      else { J.flax(f - 34, 246, 1, 1); const u = p.stand, look = B.at.startsWith('两个人互相'); [['spy2', 126, 0], ['spy1', 164, 1]].forEach(([w, x, n]) => person(w, x, y + n * 3, { face: look && n ? -1 : 1, sit: 1 - u, seat: 15, legs: 'cross', nod: look ? 0 : -0.04, breath: br(now, n), h1: u > 0.3 && n ? [lerp(8, 12, u), lerp(-40, -72, u)] : n ? [20, -26] : [16, -24] })); }
      const walk = Math.abs(B.p.rx - p.rx) > 0.8, k = p.kneel * (1 - p.stand), c = B.at.startsWith('喇合上来') ? ramp(s, 0, 1.6) : 1, show = B.at.startsWith('房顶上') || B.at.startsWith('他们也') ? 0 : 1;
      if (show) clip([[-1500, -900, 3400, 1138], [-1500, 236, 1768, 900], [340, 236, 1500, 900]].slice(0, c < 0.98 ? 1 : 3), () => person('rahab', p.rx, lerp(330, y, c), { face: -1, sit: 0.72 * k, seat: 18, lean: 0.14 * k, nod: p.look > 0 ? -0.45 * p.look : -0.55 * p.look, step: walk && c >= 0.98 ? now * 6 : null, breath: br(now, 2), h1: p.say > 0.02 ? [lerp(16, 26, p.say), lerp(-36, -52 + Math.sin(now * 2) * 3, p.say)] : p.look < -0.2 ? [9, -62] : k > 0.4 ? (p.up < 0.5 ? [44, -26] : [22, -34]) : null, h2: k > 0.4 ? (p.up < 0.5 ? [38, -22] : [17, -30]) : null }));
    });
  };
  /** 城里的街：两排房子 */
  const alley = (v, now, lit) => { wash(['#0b0f2c', '#1a2350', '#3a3f70']); lens(v, 0.12, () => S.stars(1, now)); lens(v, 0.6, () => { for (let n = -8; n < 14; n++) house(n * 92, 214, 1.7 + RN[n + 20] * 0.8, n % 3 === 0 ? lit : 0, '#5a4c62', '#483c54'); }); lens(v, 1, () => { flat(224, '#4b4058'); for (const [x, k] of [[-190, 3], [420, 3.1], [660, 2.8], [-420, 3]]) house(x, 236, k, 0, '#6a5868', '#544659'); for (let n = 0; n < 40; n++) oval(-600 + RN[n] * 1500, 238 + RN[n + 40] * 70, 13, 2.6, 'rgba(20,16,40,.3)'); }); };
  const tentIn = (v, now) => { wash(['#171230', '#2a1f3f', '#3a2a44']); lens(v, 1, () => { poly([[-1500, 240], [-220, 240], [10, 20], [200, -30], [390, 20], [620, 240], [1900, 240], [1900, -900], [-1500, -900]], '#2a1c30'); poly([[-220, 240], [10, 20], [200, -30], [390, 20], [620, 240]], '#7a5046'); for (const x of [-10, 90, 200, 310, 410]) limb([[200, -30], [lerp(200, x, 2.2), 240]], 'rgba(30,16,30,.25)', 3); limb([[200, -30], [200, 236]], '#5a3a2c', 6); flat(234, '#5c4038'); box(40, 240, 330, 10, '#a8483c', 3); limb([[44, 245], [366, 245]], '#e0b060', 2); glow(212, 196, 230, 0.6, '255,190,110'); }); };

  /** 耶利哥王的屋子；news 有人来报信，没有就是王半夜一个人走来走去 */
  const palace = (news) => ({ s, now, p }) => {
    const v = cam(p, now); wash(['#241a3a', '#43294e', '#5c3a52']);
    lens(v, 0.6, () => { box(-1500, 30, 3400, 14, '#c9813c'); box(-1500, 44, 3400, 8, '#6a3f7a'); for (let n = -7; n < 13; n++) { const x = n * 120 + 20; box(x - 16, 50, 32, 180, '#7a4a48'); box(x - 21, 44, 42, 12, '#c9813c'); box(x + 44, 90, 30, 56, '#1b2450'); } });
    lens(v, 1, () => { flat(228, '#6a4448'); for (let n = -14; n < 20; n++) limb([[n * 90, 230], [(n * 90 - 200) * 1.7 + 200, 350]], 'rgba(30,14,30,.25)', 1.6); box(262, 230, 170, 24, '#a8683f', 2); limb([[262, 231], [432, 231]], '#e0a040', 3); put(338, 230, 1, () => { box(-24, -30, 52, 30, '#7a4a30', 3); box(18, -92, 12, 92, '#8a5a3a', 4); limb([[18, -90], [30, -90]], '#e0a040', 5); limb([[-20, -40], [18, -42]], '#8a5a3a', 6); }); for (const x of [236, 450]) { limb([[x, 200], [x - 9, 250]], '#7a4a30', 3.4); limb([[x, 200], [x + 9, 250]], '#7a4a30', 3.4); blaze(x, 200, 22, 28, now); }
      if (!news) { const w = Math.sin(now * 0.45); person('jericho', 262 + w * 44, 254, { face: Math.cos(now * 0.45) > 0 ? 1 : -1, step: now * 3.4, nod: 0.3, h1: [12, -44], h2: [10, -42] }); return; }
      person('jericho', lerp(334, 318, p.up), 230, { face: -1, sit: 1 - p.up, seat: 30, breath: br(now), h1: [lerp(20, 28, p.up), lerp(-46, -70, p.up)] }); person('cguard', 420, 252, { face: -1, breath: br(now, 1), h1: [18, -62] }); limb([[402, 252], [402, 140]], '#8a5a34', 3); poly([[397, 142], [402, 124], [407, 142]], '#c3cbd0');
      const x = lerp(20, 168, ramp(s, 0, 1.8)); person('man2', x, 254, s < 1.7 ? { face: 1, step: now * 9, lean: 0.2 } : { face: 1, sit: 0.72, seat: 18, lean: 0.12, nod: -0.1, h1: [30, -56 + Math.sin(now * 3) * 3], breath: br(now) }); person('cguard', 76, 250, { face: 1, breath: br(now, 2) }); });
  };

  return {
    leave({ s, now, p }) { const v = cam(p, now); J.gilgal(v, now, { time: 'night', stones: 0, city: 0, fires: 0 }); lens(v, 0.5, () => glow(330, 190, 210, 0.4, '236,206,214')); lens(v, 1, () => { [['spy1', 150, 0], ['spy2', 104, 1]].forEach(([w, x, n]) => person(w, x + p.go * 90 + s * 6, 252 + n * 5, { face: 1, step: now * 5.4 + n * 1.4, lean: 0.1 })); person('joshua', 62, 246, { face: 1, breath: br(now) }); }); },
    sent({ now, p }) { const v = cam(p, now); J.gilgal(v, now, { time: 'night', stones: 0, city: 0 }); lens(v, 1, () => { tent(330, 238, 1.6, 0.7, '#6a3f3a', '#4c2c2c'); person('joshua', 238, 252, { face: -1, lean: 0.1, nod: 0.1, breath: br(now), h1: [28, -64 + Math.sin(now * 2) * 2] }); person('spy1', 180, 252, { face: 1, nod: 0.1, breath: br(now, 1) }); person('spy2', 138, 256, { face: 1, nod: 0.08, breath: br(now, 2) }); }); },
    enter: outside('dusk', { crowd: true }), house: outside('dusk', { rahab: true }), chase: outside('night', { rahab: false }), watch: outside('night', { men: 5 }), rope: outside('night', { rope: true, rahab: true, men: 1 }), foot: outside('night', { rope: true, rahab: true, men: 1 }), flee: outside('night', { rope: true, rahab: true, men: 1 }), morning: outside('dawn', { men: 3 }), last: outside('dusk', { rahab: true }),
    room: inside('night'), hide: inside('night'), door: inside('night'), above: inside('night'), tie: inside('night', { bowls: false }), knot: inside('dusk', { bowls: false, lamp: 0 }),
    roof, roofB: roof, roofC: roof,
    king: palace(true), awake: palace(false),
    street({ s, now, p }) { const v = cam(p, now); alley(v, now, 0.8); lens(v, 1, () => { for (let n = 0; n < 5; n++) guard(330 - n * 62 + s * 9, 254 + (n % 2) * 8, now, { face: 1, step: now * 8 + n, lean: 0.12 }); }); },
    /** 门外的街：空着，风吹着 */
    streetB({ now, p }) { const v = cam(p, now); alley(v, now, 0); lens(v, 1, () => { put(200, 240, 1, () => { box(-76, -150, 152, 150, '#7a6270'); box(-84, -158, 168, 12, '#544659', 2); box(-30, -112, 60, 112, '#1c1630'); box(-36, -118, 72, 8, '#8a5a3a'); box(-36, -112, 7, 112, '#8a5a3a'); box(29, -112, 7, 112, '#8a5a3a'); box(-58, -112, 27, 112, '#6d4838'); }); poly([[172, 240], [228, 240], [290, 360], [110, 360]], 'rgba(14,10,34,.4)'); for (let n = 0; n < 9; n++) { const u = ov(RN[n] + now * 0.09); limb([[-160 + u * 720, 226 + n * 9], [-126 + u * 720, 224 + n * 9]], `rgba(200,200,230,${0.3 * Math.sin(Math.PI * u)})`, 2); } put(274, 262, 1, () => { oval(0, -5, 12, 4, '#8a5a34'); limb([[-8, -9], [0, -4], [8, -9]], '#c9a26a', 2); }, 0.2); }); },
    /** 屋里：灯、窗上的红绳、空着的垫子等着人来 */
    safe({ now, p }) { const v = cam(p, now); J.room(v, now, { time: 'night', lamp: 1, cord: 1 }); lens(v, 1, () => { person('father', 88, F, { face: 1, sit: 1, seat: 15, legs: 'cross', breath: br(now) }); person('mother', 140, F, { face: 1, sit: 1, seat: 15, legs: 'cross', nod: 0.1, breath: br(now, 1) }); person('brother', 296, F + 2, { face: -1, sit: 1, seat: 15, legs: 'cross', breath: br(now, 2) }); person('sister', 342, F + 4, { face: -1, sit: 1, seat: 15, legs: 'cross', nod: 0.1, breath: br(now, 3) }); person('rahab', 176, F - 4, { face: 1, breath: br(now, 4), nod: -0.05 }); }); },
    family({ now, p }) { const v = cam(p, now); wash(['#2f2238', '#5a3f4e', '#6a4650']); lens(v, 1, () => { box(-1500, -300, 3400, 316, '#2a1e34'); for (let n = -14; n < 20; n++) oval(n * 92, 16, 9, 9, '#54394a'); box(282, 70, 52, 62, '#26346a'); box(276, 64, 64, 7, '#8a6458'); box(276, 130, 64, 7, '#8a6458'); flat(228, '#46303e'); box(70, 238, 262, 10, '#7a4a6a', 3); glow(200, 200, 230, 0.75, '255,190,110'); box(168, 224, 64, 7, '#9a6a42', 1); box(174, 230, 5, 16, '#7a4f38'); box(222, 230, 5, 16, '#7a4f38'); S.oil(200, 223, 1.2, now, 1); bowl(182, 224, 0.8); bowl(220, 224, 0.8); person('father', 100, F, { face: 1, sit: 1, seat: 15, legs: 'cross', breath: br(now), h1: [28, -30] }); person('mother', 146, F + 4, { face: 1, sit: 1, seat: 15, legs: 'cross', nod: 0.18, breath: br(now, 1), h1: [28, -28] }); person('sister', 262, F + 4, { face: -1, sit: 1, seat: 15, legs: 'cross', nod: 0.12, breath: br(now, 2), h1: [26, -30 + Math.sin(now * 2) * 2] }); person('brother', 308, F, { face: -1, sit: 1, seat: 15, legs: 'cross', breath: br(now, 3) }); S.jar(52, 240, 1.2); S.jar(366, 240, 1.1, '#a8543a'); }); },
    /** 红海：两边的水立着，人从中间走过去 */
    sea({ now, p }) { const v = cam(p, now); wash(['#1a2a5a', '#4a5f8f', '#c99a8a']); lens(v, 1, () => { glow(200, 150, 240, 0.7, '255,226,170'); poly([[190, 150], [212, 150], [420, 420], [-20, 420]], '#b89468'); for (const f of [-1, 1]) { const q = [[200 + f * 12, 152], [200 + f * 12, 128]]; for (let n = 0; n <= 14; n++) { const u = n / 14; q.push([200 + f * (12 + u * u * 620), 128 - 150 * u + Math.sin(now * 1.6 + n) * 2.6]); } const top = q.slice(1); q.push([200 + f * 1400, -60], [200 + f * 1400, 900], [200 + f * 240, 470]); poly(q, '#3a86a4'); for (let n = 1; n < 12; n++) { const u = n / 12, x = 200 + f * (12 + u * u * 520); limb([[x, 136 - 124 * u], [200 + f * (12 + u * u * 196), 152 + u * u * 250]], n % 2 ? '#2f7391' : 'rgba(220,240,244,.24)', 2 + u * 5); } limb(top, '#eef7f4', 4); } for (let r = 0; r < 7; r++) for (let n = 0; n < 2 + r; n++) { const u = r / 7 + ov(now * 0.03) * 0.12, w = 8 + u * u * 84; J.wee(200 + ((n + 0.5) / (2 + r) - 0.5) * 2 * w, 156 + u * u * 118, 0.24 + u * 1.15, ['#c9b48a', '#a8543a', '#5a8a94', '#8f9a5a', '#a86a7a'][(n * 2 + r) % 5], now + n, { walk: 1, load: n % 3 === 1 }); } }); },
    /** 两顶王冠、两面旗，倒在沙上 */
    crowns({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [120, 132, 20] }); lens(v, 1, () => { flat(210, '#a87456'); J.farJericho(470, 214, 0.7, 'dusk', { fall: 1 }); const crown = (x, y, k, r) => put(x, y, k, () => { poly([[-22, 0], [-26, -24], [-13, -12], [0, -30], [13, -12], [26, -24], [22, 0]], '#e0a040'); poly([[4, 0], [8, -18], [13, -12], [26, -24], [22, 0]], '#b87c2c'); box(-22, -5, 44, 6, '#f4cf7d', 1); oval(0, -10, 3, 3, '#b8433a'); }, r); limb([[60, 246], [178, 226]], '#7a5236', 4); poly([[150, 229], [178, 226], [186, 252], [150, 256]], '#6a3f7a'); limb([[340, 252], [226, 232]], '#7a5236', 4); poly([[226, 232], [256, 236], [252, 262], [220, 254]], '#8c3a34'); crown(166, 236, 0.9, -0.42); crown(262, 246, 1, 0.5); for (let n = 0; n < 9; n++) rock(20 + n * 46, 268 + (n % 3) * 5, 0.3 + RN[n] * 0.3); S.dust(262, now, 0.2); }); },
    /** 山上：躲在石头后面看路。day 0 有人往河边跑 → 0.5 翻草丛 → 1 低着头回去 */
    rocks({ s, now, p, B }) {
      const v = cam(p, now), back = B.p.day > 0.7; sky(back ? 'dusk' : 'day', v, now, { sun: back ? [70, 120, 20] : [300, 30, 15], hills: back ? undefined : ['#a7a892', '#8f9478'] }); const t = (c) => J.tone(c, back ? 'dusk' : 'day');
      lens(v, 0.8, () => { box(-1500, 188, 3400, 700, t('#c4a76e')); poly([[-1500, 214], [1900, 204], [1900, 216], [-1500, 230]], t('#e0c894')); J.farJericho(400, 206, 0.44, back ? 'dusk' : 'day'); poly([[-700, 192], [-60, 190], [-120, 200], [-700, 206]], t('#4f97ae')); for (let n = 0; n < 9; n++) J.reeds(60 + n * 25, 212, 0.34, now, back ? 'dusk' : 'day'); if (back) J.folk(210 + s * 7, 330 + s * 7, 217, 8, now, { k: 0.66, walk: 1, spears: 1, spread: 3, time: 'dusk' }); else { J.folk(80 - s * 8, 200 - s * 8, 218, 7, now, { k: 0.6, walk: 1, face: -1, spears: 1, spread: 3 }); J.folk(170, 270, 208, 5, now, { k: 0.6, spears: 0.8, face: -1, spread: 3 }); } });
      lens(v, 1, () => { const q = [[-1500, 900], [-1500, 206], [-300, 214], [-60, 220], [90, 232], [190, 254], [290, 300], [420, 420], [420, 900]]; poly(q, t('#a3936c')); [['spy1', 74, 0], ['spy2', 26, 1]].forEach(([w, x, n]) => person(w, x, 250 + n * 3, { face: 1, sit: 0.76, seat: 17, lean: 0.36, nod: -0.16, h1: [28, -34], h2: [22, -30], breath: br(now, n) })); rock(128, 262, 2.1, t('#b3a58c'), t('#93866f')); rock(72, 268, 1.2, t('#a8997f'), t('#887b64')); rock(-60, 246, 1.8, t('#b3a58c'), t('#93866f')); S.bush(170, 262, 0.9, t('#7d8f58')); S.bush(-16, 262, 0.8, t('#6f8a5a')); });
    },
    report({ now, p }) { const v = cam(p, now); tentIn(v, now); lens(v, 1, () => { box(196, 220, 34, 26, '#6d4530', 2); S.oil(212, 219, 1.3, now, 1); person('joshua', 274, F, { face: -1, sit: 1, seat: 17, breath: br(now), h1: [20, -30] }); person('spy1', 156, F, { face: 1, breath: br(now, 1), h1: [28, -66 + Math.sin(now * 2.2) * 4] }); person('spy2', 112, F + 3, { face: 1, breath: br(now, 2) }); }); },
    /** 四十年前那天夜里，全营都在哭 */
    long({ now, p }) { const v = cam(p, now); J.gilgal(v, now, { time: 'night', stones: 0, city: 0 }); lens(v, 1, () => { [['woman2', 70, 1], ['brother', 116, 1], ['elder', 162, 1], ['woman', 262, -1], ['man2', 306, -1], ['servant', 352, -1]].forEach(([w, x, f], n) => person(w, x, 258 + (n % 2) * 4, { face: f, sit: 0.72, seat: 18, lean: 0.4 + 0.05 * Math.sin(now * 1.4 + n), nod: 0.5, h1: [18, -48], h2: [15, -44] })); person('joshua', 214, 248, { face: 1, nod: 0.35, breath: br(now) }); J.folk(-160, 560, 238, 12, now, { k: 2.3, time: 'night' }); }); },
    /** 河还满着，天要亮了 */
    river({ now, p }) { const v = cam(p, now); J.jordan(v, now, { time: 'dawn', flood: 1 }); lens(v, 1, () => { for (let n = 0; n < 9; n++) tent(-30 - n * 62, 214 + (n % 3) * 8, 0.36 + (n % 3) * 0.08, 0.7, ['#6a5058', '#8a6a52', '#4f4450'][n % 3]); J.folk(-300, 40, 246, 7, now, { k: 2.7, time: 'dawn' }); person('joshua', 92, 246, { face: 1, breath: br(now) }); }); },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
