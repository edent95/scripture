// 《列王纪下》第 22 章，「讲成故事」的写法：八岁作王的约西亚，二十六岁时听见一卷从殿里找出来的书，把衣服撕开了。
// 大殿、圣殿、村屋、楼顶用 kings-stage.js；户勒大转述上帝的话时只画城上面来的光。p 里的 cx、cy、z 是镜头，cast 是演员表（写法见 kings-stage.js 的 storyboard）。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { RN } from './people.js';
import { storyboard } from './kings-stage.js';
import { judahStage, m1 } from './judah-stage.js';

const KING = { w: 'josiah', x: 322, y: 192, f: -1, sit: 1, seat: 32 }, TORN = { ...KING, torn: 1 };
const five = (x, gap, more = {}) => ({ hilkiah: { x, ...more }, shaphan: { x: x - gap, ...more }, ahikam: { x: x - gap * 2, ...more }, achbor: { x: x - gap * 3, ...more }, asaiah: { x: x - gap * 4, ...more } });
const { BEATS, START, paint } = storyboard({ court: {}, temple: { crack: 1 }, inside: {}, nook: {}, scales: { u: 0 }, crackup: { u: 0 }, chamber: {}, walkroad: {}, front: {}, roof: { glow: 0 }, prophecy: { a: 0, red: 0 }, street: {}, cottage: { dip: 0 }, bookup: { u: 0 }, tomb: {} }, [
  ['王座太宽了', 'court', 8, { cx: 306, cy: 140, z: 1.5, cast: { boy: { w: 'josiah', x: 322, y: 177, k: 0.64, f: -1, sit: 1, seat: 26, h1: [20, -34], h2: [16, -32] } } }],
  ['他的父亲亚们是犹大的王', 'chamber', 7, { cx: 214, cy: 186, z: 1.5 }],
  ['他的祖父玛拿西', 'temple', 9, { cx: 204, cy: 136, z: 1.05, time: 'dusk', idols: 1, crowd: 1, bowed: 1 }],
  ['孩子坐在上面', 'court', 7, { cx: 206, cy: 142, z: 1, cast: { boy: { w: 'josiah', x: 322, y: 177, k: 0.64, f: -1, sit: 1, seat: 26, lean: -0.08, h1: [21, -36], h2: [-16, -36] }, hilkiah: { x: 158, h1: [14, -52] }, courtier: { x: 122 }, courtier2: { x: 86 }, achbor: { x: 50 }, obadiah: { x: 14 } } }],
  ['他一年一年长大', 'court', 7, { cx: 316, cy: 140, z: 2.2, cast: { josiah: { ...KING, h1: [22, -40] } } }, true],
  ['祖先大卫走过的路', 'walkroad', 8, { cx: 196, cy: 160, z: 1.3, cast: { josiah: { x: 206, y: 252, from: 60, t: 8 } } }],
  ['二十六岁那年', 'temple', 8, { cx: 208, cy: 128, z: 1.1, time: 'day', cast: { josiah: { x: 128, from: 50, nod: -0.3 } } }],
  ['他用手一推', 'crackup', 6, { u: 1, cx: 206, cy: 142, z: 1.1 }, { u: 0 }],
  ['他叫来替王管文书的沙番', 'temple', 7, { cx: 178, cy: 160, z: 1.65, time: 'day', cast: { josiah: { x: 148, h1: [28, -74] }, shaphan: { x: 210, f: -1, from: 330, nod: 0.1, h1: [14, -50] } } }],
  ['银子一碗一碗倒在秤盘里', 'scales', 7, { u: 1, cx: 200, cy: 140, z: 1.12 }, { u: 0 }],
  ['银子交给了木匠', 'temple', 8, { cx: 196, cy: 146, z: 1.02, time: 'day', cart: 1, cast: { worker: { x: 20, h1: [24, -62], h2: [18, -50] }, worker2: { x: 330, f: -1, h1: [22, -50], h2: [16, -40] }, asaiah: { x: 286, h1: [22, -56], hold: 'bowl' } } }],
  ['要不要叫工头报账', 'temple', 7, { cx: 180, cy: 164, z: 2.1, time: 'day', cast: { josiah: { x: 150, nod: -0.06, h1: [27, -56], h2: [22, -48] }, shaphan: { x: 212, f: -1, h1: [20, -52] } } }, true],
  ['殿里到处是锯木头的声音', 'inside', 7, { cx: 246, cy: 146, z: 1.05, saw: 1, cast: { worker: { x: 190, lean: 0.35, h1: [32, -38], h2: [30, -34] }, worker2: { x: 310, y: 140, k: 0.72, h1: [22, -72] }, m3: { w: 'smith', x: 356, f: -1, h1: [18, -54], h2: [16, -50] } } }],
  ['大祭司希勒家从里面一间暗屋子', 'inside', 8, { cx: 130, cy: 158, z: 1.65, saw: 0, dusty: 1, cast: { hilkiah: { x: 122, from: 62, t: 3, nod: 0.12, carry: 1, h1: [15, -58], h2: [12, -50], hold: 'roll' } } }, true],
  ['我在耶和华的殿里找到了律法书', 'inside', 8, { cx: 158, cy: 160, z: 2.1, dusty: 1, cast: { hilkiah: { x: 126, h1: [30, -62], h2: [24, -54] }, shaphan: { x: 196, f: -1, from: 300, nod: 0.12, h1: [16, -56] } } }],
  ['它是怎么丢的', 'nook', 7, { cx: 200, cy: 150, z: 1.25 }],
  ['沙番接过来，吹掉上面的灰', 'inside', 7, { cx: 214, cy: 166, z: 2.3, puff: 1, cast: { shaphan: { x: 214, f: 1, nod: 0.34, h1: [21, -62], h2: [15, -58], hold: 'open' }, hilkiah: { x: 158, h1: [12, -50] } } }, true],
  ['旁边的锯子停了', 'inside', 7, { cx: 254, cy: 150, z: 1.25, saw: 1, cast: { shaphan: { x: 156, f: -1, nod: 0.36, h1: [21, -62], h2: [15, -58], hold: 'open' }, worker: { x: 318, f: -1, lean: 0.24, nod: -0.12, h1: [20, -40], h2: [18, -36] }, m3: { w: 'worker2', x: 366, f: -1, h1: [14, -50] } } }, true],
  ['读完了，他把书卷好', 'front', 7, { cx: 180, cy: 156, z: 1.25, cast: { shaphan: { x: 176, y: 242, from: 10, t: 6, carry: 1, h1: [14, -58], h2: [10, -52], hold: 'roll' } } }],
  ['见了王，他先说银子的事', 'court', 7, { cx: 240, cy: 140, z: 1.2, cast: { josiah: { ...KING, h1: [20, -44] }, shaphan: { x: 146, from: 40, h1: [26, -66], h2: [8, -48], hold2: 1 } } }],
  ['王点了点头。沙番没有走', 'court', 6, { cx: 150, cy: 168, z: 2.3, cast: { josiah: { nod: 0.2 }, shaphan: { nod: 0.16, h1: [14, -56], h2: [10, -50], hold: 'roll' } } }],
  ['祭司希勒家给了我一卷书', 'court', 6, { cx: 230, cy: 146, z: 1.5, cast: { shaphan: { x: 148, nod: 0, h1: [32, -68], h2: [27, -62] }, josiah: { nod: 0.05, lean: 0.12 } } }],
  ['沙番在王面前打开书', 'court', 7, { cx: 246, cy: 132, z: 1.08, cast: { shaphan: { nod: 0.28, h1: [21, -62], h2: [15, -58], hold: 'open' }, josiah: { lean: -0.12, nod: 0, h1: [10, -40] } } }],
  ['读着读着，王坐直了', 'court', 7, { cx: 312, cy: 134, z: 2.3, cast: { josiah: { lean: 0.16, nod: 0.08, h1: [27, -44], h2: [22, -40] } } }],
  ['约西亚转头看窗外', 'roof', 7, { cx: 230, cy: 146, z: 1.3, time: 'day', altar: 1 }],
  ['书上说不可以做的', 'bookup', 7, { u: 1, cx: 200, cy: 146, z: 1.15 }, { u: 0 }],
  ['他站起来，两只手抓住衣领', 'court', 6, { cx: 300, cy: 124, z: 1.9, cast: { josiah: { w: 'josiah', x: 304, y: 192, f: -1, nod: 0.12, h1: [15, -72], h2: [-9, -72], torn: 1 }, shaphan: { x: 146, nod: -0.05, h1: [16, -50], h2: [10, -46], hold: 'open' } } }, true],
  ['沙番不读了', 'court', 8, { cx: 246, cy: 150, z: 1.25, cast: { josiah: { w: 'josiah', x: 290, y: 192, f: -1, sit: 1, seat: 12, legs: 'cross', lean: 0.46, nod: 0.42, h1: [22, -46], h2: [18, -44], torn: 1 }, shaphan: { x: 142, nod: 0.3, h1: [13, -46], h2: [9, -44], hold: 'roll' } } }, true],
  ['书上的话，会落在他们身上吗', 'court', 6, { cx: 300, cy: 128, z: 2.6, cast: { josiah: { ...TORN, nod: 0.2, h1: [24, -40] } } }, true],
  ['他叫来五个人', 'court', 8, { cx: 196, cy: 146, z: 1.08, cast: { josiah: { ...TORN, nod: 0 }, ...five(148, 33, { from: -60, h1: [12, -50] }) } }],
  ['你们去，为我、为百姓', 'court', 7, { cx: 262, cy: 138, z: 1.55, cast: { josiah: { lean: 0.18, h1: [36, -62] } } }],
  ['因为我们的祖先没有听', 'court', 6, { cx: 312, cy: 132, z: 2.6, cast: { josiah: { lean: 0.08, nod: 0.22, h1: [16, -60] } } }],
  ['五个人出了宫门', 'street', 7, { cx: 216, cy: 160, z: 1.15, cast: { ...five(262, 34, { from: -40, t: 5 }), shaphan: { x: 228, from: -74, t: 5, carry: 1, h1: [13, -56], h2: [9, -50], hold: 'roll' } } }],
  ['开门的是户勒大', 'street', 7, { cx: 292, cy: 170, z: 2, huldah: 1, cast: { shaphan: { h1: [13, -56] }, hilkiah: { h1: [20, -58] } } }],
  ['王身边的五个大臣', 'cottage', 8, { cx: 196, cy: 150, z: 1.12, cast: { huldah: { x: 292, f: -1, sit: 1, seat: 24, h1: [16, -36], h2: [12, -34] }, hilkiah: { x: 218, h1: [25, -62] }, shaphan: { x: 180, h1: [13, -56], h2: [9, -50], hold: 'roll' }, ahikam: { x: 142 }, achbor: { x: 106 }, asaiah: { x: 70 } } }],
  ['户勒大听完了，才开口', 'cottage', 5, { cx: 286, cy: 166, z: 2.2, cast: { huldah: { nod: 0.1, h1: [23, -44] }, hilkiah: { h1: [10, -46] } } }],
  ['你们对那派你们来见我的人说', 'cottage', 6, { cx: 224, cy: 158, z: 1.7, cast: { huldah: { nod: -0.04, h1: [34, -60] } } }],
  ['看哪，我要照着犹大王读过的', 'prophecy', 8, { a: 1, cx: 200, cy: 116, z: 1 }, { a: 0 }],
  ['沙番低头看了看怀里的书', 'cottage', 6, { cx: 176, cy: 168, z: 2.7, cast: { shaphan: { x: 180, nod: 0.42, h1: [15, -56], h2: [10, -50], hold: 'roll' }, ahikam: { x: 140, nod: 0.1 }, hilkiah: { x: 222, h1: [10, -46] } } }],
  ['因为他们离弃了我，向别的神烧香', 'prophecy', 8, { a: 0.35, cx: 210, cy: 158, z: 1.5, smokes: 1 }],
  ['我的怒火要向这个地方烧起来', 'prophecy', 8, { a: 0.5, red: 1, cx: 200, cy: 132, z: 1.05, smokes: 1 }],
  ['桌上的灯动了一下', 'cottage', 6, { cx: 226, cy: 150, z: 1.35, dip: 1, cast: { huldah: { x: 292, f: -1, sit: 1, seat: 24, nod: 0.12, h1: [16, -36], h2: [12, -34] }, hilkiah: { x: 218, nod: 0.24 }, shaphan: { x: 180, nod: 0.3, h1: [13, -56], h2: [9, -50], hold: 'roll' }, ahikam: { x: 142, nod: 0.24 }, achbor: { x: 106, nod: 0.2 }, asaiah: { x: 70, nod: 0.3 } } }],
  ['户勒大还有话，是给王一个人的', 'cottage', 6, { cx: 256, cy: 158, z: 1.9, dip: 0, cast: { huldah: { x: 280, sit: 0, nod: 0, h1: [26, -72] }, hilkiah: { x: 206, nod: 0 }, shaphan: { x: 170, nod: 0 }, ahikam: { x: 134, nod: 0 } } }],
  ['因为你心里柔软', 'court', 9, { cx: 282, cy: 116, z: 1.4, light: 1, time: 'dusk', cast: { josiah: { w: 'josiah', x: 290, y: 192, f: -1, sit: 1, seat: 12, legs: 'cross', lean: 0.46, nod: 0.42, h1: [22, -46], h2: [18, -44], torn: 1 } } }, true],
  ['撕衣服的时候，她不在场', 'cottage', 6, { cx: 270, cy: 156, z: 2.8, cast: { huldah: { x: 280, f: -1, h1: [15, -54], h2: [10, -50] }, hilkiah: { x: 206 } } }],
  ['你要平平安安地被收进你的坟墓', 'tomb', 8, { cx: 210, cy: 150, z: 1.15 }],
  ['天快黑了，五个人回到宫里', 'court', 7, { cx: 214, cy: 140, z: 1.1, time: 'dusk', cast: { josiah: { ...TORN, lean: 0.12 }, ...five(148, 33, { from: 60, h1: [12, -50] }), shaphan: { x: 148, h1: [28, -64] }, hilkiah: { x: 115 } } }, true],
  ['灾祸会来，只是不在他活着的时候', 'court', 7, { cx: 318, cy: 136, z: 2.5, cast: { josiah: { lean: 0.1, nod: 0.34, h1: [24, -40], h2: [18, -38] } } }],
  ['他走到楼顶上', 'roof', 8, { cx: 226, cy: 134, z: 1.02, time: 'night', cast: { josiah: { x: 182, y: 242, from: 60, torn: 1 } } }],
  ['那卷书就在他手里', 'roof', 8, { cx: 192, cy: 166, z: 2.2, time: 'night', lamp: 1, cast: { josiah: { x: 182, nod: 0.22, h1: [22, -60], h2: [17, -56], hold: 'open' } } }],
]);

const sets = (K) => {
  const { S, G, br, veil, act, crowd, cart, incense, idol, arm, inside, road } = judahStage(K), { poly, limb, box, oval, glow, fade, put, lens, person, cam, blaze } = S;
  return paint({
    court: ({ s, now, p, B }) => { const v = cam(p, now); G.court(v, now, { time: B.p.time ?? 'day' }); if (B.p.light) lens(v, 1, () => S.above(290, 190, ramp(s, 0.6, 2.6), now)); lens(v, 1, () => act(B, s, now)); },
    chamber: ({ now, p }) => { const v = cam(p, now); G.chamber(v, now, { time: 'night', lamp: 0 }); lens(v, 1, () => { poly([[-80, 236], [30, 60], [70, 60], [160, 250]], 'rgba(255,214,140,.12)'); put(170, 246, 0.9, () => { limb([[-52, 0], [40, -4]], '#a8843f', 4); limb([[36, -12], [44, 4]], '#a8843f', 3); }); G.crown(234, 252, 1.25, 0.5); poly([[262, 226], [300, 214], [336, 226], [330, 246], [286, 250]], '#4a3a6a'); limb([[264, 228], [286, 249], [330, 245]], '#8a7a50', 2); }); },
    temple: ({ s, now, p, B }) => {
      const v = cam(p, now), q = B.p, t = G.tone(q.time); G.temple(v, now, { time: q.time, doors: q.idols ? 0.9 : 0.4, smoke: 0.5 });
      lens(v, 0.7, () => { for (const l of [[[236, 34], [244, 50], [238, 64], [250, 82]], [[158, 60], [166, 76], [160, 92], [170, 108]], [[290, 118], [298, 134], [290, 152], [302, 172], [296, 190]], [[126, 128], [120, 146], [130, 160], [124, 182]]]) { limb(l, t('#6a5038'), 3.4); limb(l.map(([x, y]) => [x + 2.4, y]), t('#f6ecd2'), 1); } if (!q.idols) { for (const x of [272, 318]) limb([[x, 208], [x, 96]], t('#8a6442'), 3); for (const y of [104, 150]) box(266, y, 60, 4, t('#a8794c'), 1); } });
      if (q.idols) lens(v, 0.85, () => { idol(122, 222, 1, t); idol(300, 222, 1, t); incense(210, 224, 0.9, now, t); });
      lens(v, 1, () => { if (q.crowd) crowd(-140, 170, 262, 0.8, now, { rows: 2, face: 1, bow: 0.5, t, step: 34 }); if (q.crowd) crowd(256, 560, 262, 0.8, now, { rows: 2, face: -1, bow: 0.5, t, step: 34 }); if (q.cart) { cart(lerp(-60, 118, cl(s / 6)), 246, 1, now, { load: 'timber', go: s < 6 ? 1 : 0 }); cart(lerp(-260, -72, cl(s / 6)), 246, 1, now + 1, { load: 'stone', go: s < 6 ? 1 : 0 }); for (const [a, b, w] of [[352, 224, 32], [388, 224, 34], [368, 207, 32]]) { box(a, b, w, 17, '#dcc7a0', 2); box(a + w - 9, b, 9, 17, '#bfa67c', 2); } } act(B, s, now); });
    },
    crackup: ({ now, p }) => { const v = cam(p, now), u = p.u; S.wash(['#c9b48c', '#bfa67c']); lens(v, 1, () => {
      for (let r = -3; r < 9; r++) for (let n = -9; n < 14; n++) { const x = n * 92 + (((r % 2) + 2) % 2) * 44, y = r * 46 - 6; if (r === 3 && n === 2) continue; box(x + 2, y + 2, 88, 42, ['#e2d0a8', '#dcc79c', '#e8d8b4'][(((n * 5 + r * 3) % 3) + 3) % 3], 3); }
      box(230, 134, 90, 44, '#4a3a30'); put(274, 156, 1, () => { box(-42, -20, 86, 40, '#d9c398', 3); box(-42, 10, 86, 10, '#c2aa7e', 3); }, 0.13 * u); g_crack([[258, -120], [268, -40], [250, 20], [264, 78], [252, 134]]); g_crack([[306, 178], [296, 214], [310, 262], [300, 330]]);
      for (let n = 0; n < 24; n++) { const f = m1(now * 0.55 + RN[n]), x = 208 + RN[n + 30] * 100; oval(x, 172 + f * 120, 1.4 + RN[n + 60] * 2.6, 1.4 + RN[n + 60] * 2, `rgba(250,240,214,${(0.95 - f * 0.8) * u})`); }
      arm([-60, 268], [226, 160], '#4f8f6f', '#f4cf7d', '#b57c55', 44); for (let n = 0; n < 4; n++) limb([[222, 148 + n * 7], [236, 147 + n * 7]], '#b57c55', 6.4); fade(u, () => { for (let n = 0; n < 9; n++) oval(60 + n * 15, 212 - n * 5, 6, 2, 'rgba(240,228,200,.8)'); });
      function g_crack(l) { limb(l, '#6a5038', 5); limb(l.map(([x, y]) => [x + 3.4, y]), '#f6ecd2', 1.6); }
    }); },
    scales: ({ now, p }) => { const v = cam(p, now), u = p.u, tilt = 0.12 * Math.sin(now * 0.8) * (1 - u) - 0.1 * u; S.wash(['#6a4a3a', '#8a6248']); lens(v, 1, () => {
      box(-1600, 40, 3600, 8, '#5a3c2e'); glow(210, 90, 260, 0.35); box(-1600, 226, 3600, 900, '#7a4a2f'); box(-1600, 222, 3600, 8, '#a8683f'); limb([[-1600, 246], [2000, 246]], '#66402a', 2);
      box(192, 214, 40, 10, '#a8843f', 2); limb([[212, 216], [212, 52]], '#c9a04a', 6); oval(212, 50, 7, 7, '#f0c868'); const L = [212 - Math.cos(tilt) * 92, 60 - Math.sin(tilt) * 92], R = [212 + Math.cos(tilt) * 92, 60 + Math.sin(tilt) * 92]; limb([L, [212, 60], R], '#d9b050', 5);
      for (const [q, full] of [[L, 1], [R, 0]]) { const y = q[1] + 100; for (const e of [-34, 34]) limb([q, [q[0] + e, y]], '#8a6a34', 1.6); if (full) for (let n = 0; n < 16 * (0.35 + u * 0.65); n++) box(q[0] - 26 + (n * 13) % 50, y - 5 - Math.floor(n / 5) * 6 + RN[n] * 3, 12, 6, n % 2 ? '#dfe6ea' : '#b9c4cc', 2); else { box(q[0] - 14, y - 20, 28, 20, '#6f6a68', 4); limb([[q[0] - 5, y - 23], [q[0] + 5, y - 23]], '#6f6a68', 4); } g_pan(q[0], y); }
      const bx = L[0] - 34, by = L[1] + 26; for (let n = 0; n < 9; n++) { const f = m1(now * 0.9 + n / 9); if (u > 0.05) box(bx + 22 + f * 12, by + 4 + f * 64, 9, 5, n % 2 ? '#eef3f5' : '#c4ced6', 2); } arm([-120, 150], [bx - 24, by - 2], '#7f6a9a', '#e0c07a', '#a26a44', 38); put(bx, by - 4, 1, () => { poly([[-26, -12], [26, -12], [14, 12], [-14, 12]], '#b8683a'); oval(0, -12, 26, 6, '#dfe6ea'); }, 0.75);
      function g_pan(x, y) { poly([[x - 38, y], [x + 38, y], [x + 24, y + 13], [x - 24, y + 13]], '#c9973c'); limb([[x - 38, y], [x + 38, y]], '#f0c868', 3); }
    }); },
    inside: ({ s, now, p, B }) => { const v = cam(p, now); inside(v, now, { saw: B.p.saw ?? 0 }); lens(v, 1, () => { if (B.p.dusty) for (let n = 0; n < 16; n++) { const f = m1(now * 0.12 + RN[n]); oval(44 + RN[n + 20] * 90, 120 + f * 110, 1.5, 1.5, `rgba(255,236,196,${0.7 * Math.sin(Math.PI * f)})`); } if (B.p.dusty) poly([[94, 100], [94, 238], [150, 262], [60, 262], [32, 238]], 'rgba(20,12,20,.12)'); act(B, s, now); if (B.p.saw) { const q = Math.sin(now * (B.p.cx > 250 ? 0 : 5)) * 9; limb([[226 + q, 196], [250 + q, 214]], '#cfd6da', 5); limb([[222 + q, 192], [226 + q, 197]], '#6b4530', 6); } if (B.p.puff) for (let n = 0; n < 14; n++) { const f = cl(s / 3 - n * 0.05); oval(236 + f * (16 + RN[n] * 50), 174 - RN[n + 9] * 34 - f * 12, 3 + f * 9, 2 + f * 6, `rgba(240,224,190,${0.55 * (1 - f)})`); } }); },
    nook: ({ now, p }) => { const v = cam(p, now); S.wash(['#171019', '#2a1d26']); lens(v, 1, () => { box(-1600, 238, 3600, 900, '#3a2a2c'); for (let n = -8; n < 14; n++) limb([[n * 60, 238], [n * 60, -200]], '#22161d', 3); poly([[300, -60], [380, -60], [250, 250], [60, 250]], 'rgba(255,226,170,.13)'); for (const y of [118, 184]) { box(90, y, 230, 9, '#6d4733', 1); box(90, y + 9, 230, 3, '#4a2f26'); } for (const x of [90, 312]) box(x, 60, 9, 178, '#5a3a2c');
      S.jar(116, 118, 0.9, '#8a5a40'); S.jar(146, 118, 0.7, '#7a4f3a'); box(270, 160, 34, 24, '#6a4634', 2); S.jar(118, 184, 0.8, '#7a4f3a'); box(262, 100, 36, 18, '#5f4030', 2); oval(204, 184, 58, 3.4, '#a8927a'); oval(204, 184, 24, 2.4, '#5a3a2c'); poly([[92, 62], [140, 62], [98, 96]], 'rgba(220,210,200,.16)'); for (const r of [14, 24, 34]) limb([[98, 62 + r], [98 + r * 0.8, 62 + r * 0.5], [98 + r * 1.3, 62]], 'rgba(230,224,214,.3)', 1);
      for (let n = 0; n < 30; n++) { const f = m1(now * 0.05 + RN[n]); oval(120 + RN[n + 20] * 200 - f * 30, 30 + f * 200, 1.3, 1.3, `rgba(255,232,190,${0.75 * Math.sin(Math.PI * f)})`); } }); },
    front: ({ s, now, p, B }) => { const v = cam(p, now); G.front(v, now, { time: 'day', open: ramp(s, 2, 4) }); lens(v, 1, () => { person('kguard', 112, 240, { h1: [15, -58], breath: br(now) }); limb([[127, 240], [127, 128]], '#8a5a34', 3); person('kguard', 312, 240, { face: -1, h1: [15, -58], breath: br(now, 2) }); limb([[297, 240], [297, 128]], '#8a5a34', 3); act(B, s, now); }); },
    walkroad: ({ s, now, p, B }) => { const v = cam({ ...p, cx: p.cx + Math.min(s, 8) * 2 }, now); road(v, now, { time: 'dawn', dry: 0.1 }); lens(v, 1, () => { poly([[-1600, 246], [2000, 246], [2000, 262], [-1600, 262]], '#efd9a6'); act(B, s, now); }); },
    roof: ({ s, now, p, B }) => { const v = cam(p, now), q = B.p; G.roof(v, now, { time: q.time, lit: q.time === 'night' ? 0.25 + 0.5 * ramp(s, 0, 5) : 0 }); lens(v, 1, () => { if (q.altar) { box(170, 230, 120, 12, '#c2a679', 1); incense(230, 232, 1.5, now); S.jar(306, 240, 0.8); } if (q.lamp) { box(222, 206, 34, 5, '#8a6040', 1); glow(210, 170, 130, 0.35); S.oil(238, 206, 1, now, 1); } act(B, s, now); }); },
    prophecy: ({ s, now, p, B }) => { const v = cam(p, now); G.roof(v, now, { time: 'dusk', wall: 0, lit: 0.12 }); lens(v, 0.6, () => { S.above(210, 190, p.a, now); if (B.p.smokes) for (const [x, y, k] of [[40, 182, 0.75], [118, 206, 0.95], [196, 182, 0.75], [276, 204, 0.95], [352, 184, 0.75], [430, 206, 0.95], [-40, 206, 0.95]]) incense(x, y, k, now, G.tone('dusk')); }); veil(0.42 * p.red, '190,50,24'); if (p.red > 0.1) lens(v, 0.6, () => { for (let n = 0; n < 34; n++) { const f = m1(now * 0.11 + RN[n]); oval(-60 + RN[n + 40] * 520 + Math.sin(now + n) * 6, 240 - f * 260, 1.7, 1.7, `rgba(255,190,100,${0.9 * p.red * Math.sin(Math.PI * f)})`); } }); },
    street: ({ s, now, p, B }) => { const v = cam(p, now); G.street(v, now, { time: 'day' }); lens(v, 1, () => { if (B.p.huldah) { person('huldah', 316, 235, { k: 0.86, face: -1, h1: [22, -44], breath: br(now) }); limb([[299, 150], [299, 235]], '#8a6040', 5); } else box(299, 148, 34, 88, '#8a6040'); act(B, s, now); }); },
    cottage: ({ s, now, p, B }) => { const v = cam(p, now), f = 1 - 0.55 * Math.max(0, Math.sin(Math.PI * cl(s / 3))) * p.dip; G.cottage(v, now, { time: 'day', lamp: f, fire: 0.3 }); lens(v, 1, () => { box(278, 216, 32, 6, '#8a6040', 2); for (const x of [281, 303]) box(x, 220, 5, 20, '#6d3f27'); act(B, s, now); }); },
    bookup: ({ now, p }) => { const v = cam(p, now); S.wash(['#4a3040', '#7a4f48']); lens(v, 1, () => { glow(200, 110, 300, 0.4); poly([[-60, 320], [-20, 214], [90, 190], [310, 190], [420, 214], [470, 320]], '#4f8f6f'); poly([[90, 190], [310, 190], [300, 320], [110, 320]], '#3a6f55'); G.scroll(200, 138, 4.4, 1); arm([-60, 300], [84, 156], '#4f8f6f', '#f4cf7d', '#b57c55', 40); arm([460, 300], [316, 156], '#5b9a7a', '#f4cf7d', '#b57c55', 40); const y = lerp(106, 170, p.u); oval(200, y, 60, 4, 'rgba(255,240,200,.35)'); }); },
    tomb: ({ now, p }) => { const v = cam(p, now); G.hills(v, now, { time: 'dusk', dry: 0.1, village: 0 }); lens(v, 1, () => { S.above(214, 210, 0.55, now); poly([[96, 242], [106, 176], [140, 138], [214, 122], [288, 140], [322, 180], [334, 242]], '#a88a7a'); poly([[250, 130], [288, 140], [322, 180], [334, 242], [262, 242]], '#8c7068'); box(172, 164, 84, 78, '#c4a690', 2); box(166, 158, 96, 9, '#dcc0a6', 1); box(184, 178, 60, 64, '#5a4248', 2); oval(214, 212, 29, 30, '#b59884'); oval(214, 212, 22, 23, '#c9ad96'); for (const [x, k] of [[82, 1], [352, 1.1], [60, 0.8]]) S.bush(x, 242, k, '#6a7a56'); S.oil(286, 240, 1, now, 1); }); },
  });
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
export { BEATS };
