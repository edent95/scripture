// 《列王纪下》第 3 章，「讲成故事」的写法：约兰要把羊要回来，自己选的路上一滴水也没有；以利沙叫人在干河谷里挖沟，早晨水来了，摩押人把它看成血。
// 摩押在右边，以色列在左边。人物长相在 bible-stage.js / kings-stage.js；p 里的 cx、cy、z 是镜头，B.p.m 是这个布景正在演哪一段（直接换，不慢慢变）。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { IVORY, KINGS_FOLK, kingsStage } from './kings-stage.js';
import { HALL } from './david-stage.js';

const CAMP = { cx: 200, cy: 156, z: 1.05, m: 0 }, VALE = { cx: 200, cy: 150, z: 0.95, m: 0 }, KIR = { cx: 220, cy: 130, z: 0.95, m: 0 };
const START = {
  throne: { cx: 230, cy: 140, z: 0.95 }, pillar: { cx: 200, cy: 150, z: 1.0 }, calf: { cx: 200, cy: 150, z: 1.05 },
  road: { cx: 200, cy: 150, z: 1.1, m: 0 }, roadBack: { cx: 200, cy: 150, z: 1.15, m: 2 }, last: { cx: 200, cy: 150, z: 1.2, m: 3 },
  moab: { cx: 200, cy: 150, z: 1.05 }, muster: { cx: 200, cy: 150, z: 0.95 },
  hall: { cx: 200, cy: 150, z: 0.95, m: 0 }, map: { cx: 200, cy: 180, z: 1.2, m: 0 },
  desert: { cx: 200, cy: 150, z: 0.9, m: 0 },
  wadi: { cx: 200, cy: 160, z: 1.1, m: 0 },
  go: { cx: 200, cy: 150, z: 1.0, m: 9 }, camp: CAMP, campHand: { ...CAMP, m: 5 },
  vale: VALE, valeNight: { ...VALE, m: 1 }, valeDawn: { ...VALE, m: 2 },
  edge: { cx: 200, cy: 190, z: 1.3, m: 0 },
  hill: { cx: 230, cy: 150, z: 1.05, m: 0 },
  fight: { cx: 200, cy: 156, z: 1.05, m: 0 },
  field: { cx: 200, cy: 160, z: 1.1, m: 0 },
  kir: KIR, kirLate: { ...KIR, m: 2 },
};
export const BEATS = chain(START, [
  ['约兰作了以色列的王', 'throne', 7, { cx: 286, cy: 154, z: 1.5 }],
  ['他叫人搬走了父亲立', 'pillar', 7, { cx: 214, cy: 156, z: 1.25 }],
  ['可是北国第一个王', 'calf', 8, { cx: 214, cy: 160, z: 1.4 }],
  ['这一年，路上少了一样', 'road', 6, { cx: 200, cy: 140, z: 0.9 }],
  ['死海东边有个地方叫摩押', 'road', 8, { m: 1, cx: 200, cy: 158, z: 1.1 }],
  ['亚哈一死，米沙就不肯', 'moab', 6, { cx: 226, cy: 166, z: 1.5 }],
  ['约兰要把羊要回来', 'muster', 8, { cx: 210, cy: 158, z: 1.15 }],
  ['他还想要一个帮手', 'hall', 7, { cx: 230, cy: 152, z: 1.15 }],
  ['「我愿意去，」约沙法说', 'hall', 7, { m: 1, cx: 292, cy: 150, z: 1.7 }],
  ['他又问：「我们从哪条', 'map', 6, { cx: 200, cy: 172, z: 1.4 }],
  ['约兰选了一条绕远的路', 'map', 8, { m: 1, cx: 200, cy: 222, z: 2.1 }],
  ['以东王也来了。三个王', 'desert', 8, { cx: 206, cy: 146, z: 0.95 }],
  ['后来歌声停了', 'desert', 7, { m: 1, cx: 200, cy: 172, z: 1.7 }],
  ['走了七天，一滴水也', 'desert', 7, { m: 2, cx: 200, cy: 130, z: 0.8 }],
  ['他们走到一条河谷', 'wadi', 7, { cx: 182, cy: 190, z: 1.8 }],
  ['「哎呀！」约兰喊了出来', 'wadi', 7, { m: 1, cx: 176, cy: 164, z: 1.6 }],
  ['路是他自己选的', 'wadi', 6, { m: 2, cx: 200, cy: 150, z: 0.98 }],
  ['约沙法没有跟着喊', 'wadi', 7, { m: 3, cx: 236, cy: 168, z: 1.7 }],
  ['约兰答不上来。开口的', 'wadi', 9, { m: 4, cx: 160, cy: 164, z: 1.35 }],
  ['「耶和华的话在他那里', 'go', 7, { cx: 200, cy: 152, z: 1.05 }],
  ['以利沙先看见的是约兰', 'camp', 8, { cx: 220, cy: 160, z: 1.35 }],
  ['约兰的嘴唇都裂了', 'camp', 7, { m: 1, cx: 172, cy: 172, z: 2.0 }],
  ['以利沙看了看站在旁边', 'camp', 8, { m: 2, cx: 256, cy: 166, z: 1.6 }],
  ['「给我找一个弹琴的来', 'camp', 5, { m: 2, cx: 296, cy: 172, z: 2.1 }],
  ['弹琴的人坐下来，手指', 'camp', 8, { m: 4, cx: 206, cy: 190, z: 1.9 }],
  ['耶和华的手，落在', 'campHand', 7, { cx: 250, cy: 140, z: 1.0 }],
  ['「你们要把这条干河谷', 'campHand', 6, { m: 6, cx: 282, cy: 164, z: 1.7 }],
  ['约兰抬头看天。天上', 'campHand', 6, { m: 7, cx: 160, cy: 116, z: 1.15 }],
  ['「这在耶和华眼中还算是', 'campHand', 7, { m: 6, cx: 220, cy: 160, z: 1.3 }],
  ['渴得站不稳的人，拿起', 'vale', 8, { cx: 200, cy: 172, z: 1.25 }],
  ['天黑了。沟挖好了', 'valeNight', 7, { cx: 200, cy: 140, z: 0.9 }],
  ['约兰坐在沟边，等着', 'valeNight', 7, { cx: 118, cy: 196, z: 1.9 }],
  ['天刚亮，是每天早上', 'valeDawn', 7, { cx: 206, cy: 146, z: 0.92 }],
  ['有人听见一点声音', 'edge', 6, { cx: 226, cy: 184, z: 1.7 }],
  ['是水。它亮亮的一条', 'edge', 6, { m: 1, cx: 170, cy: 226, z: 1.9 }],
  ['人趴在沟边喝，马和驴', 'edge', 8, { m: 2, cx: 206, cy: 196, z: 1.45 }],
  ['边界的另一头，摩押人', 'hill', 7, { cx: 250, cy: 156, z: 1.2 }],
  ['他们早上起来，往对面看', 'hill', 8, { m: 1, cx: 170, cy: 150, z: 1.0 }],
  ['「这是血！」有人喊', 'hill', 6, { m: 1, cx: 254, cy: 166, z: 1.7 }],
  ['「摩押人哪，现在去抢', 'hill', 6, { m: 2, cx: 220, cy: 156, z: 1.1 }],
  ['沟里是水。以色列人已经', 'fight', 7, { cx: 150, cy: 168, z: 1.35 }],
  ['摩押人掉头就跑', 'fight', 7, { m: 1, cx: 250, cy: 156, z: 1.05 }],
  ['他们一直追进摩押', 'field', 7, { cx: 200, cy: 168, z: 1.3 }],
  ['几天前还在找水的人', 'field', 7, { m: 1, cx: 214, cy: 194, z: 1.9 }],
  ['最后只剩下吉珥哈列设', 'kir', 7, { cx: 226, cy: 132, z: 1.0 }],
  ['他带着七百个拿刀的人', 'kir', 7, { m: 1, cx: 226, cy: 182, z: 1.7 }],
  ['城下没有了声音', 'kirLate', 7, { cx: 206, cy: 124, z: 0.85 }],
  ['三个王撤了兵，各自', 'kirLate', 7, { m: 3, cx: 170, cy: 176, z: 1.35 }],
  ['约兰又走上来时的那条', 'roadBack', 8, { cx: 200, cy: 142, z: 0.92 }],
  ['那个肩上搭着旧外衣的', 'last', 9, { cx: 190, cy: 160, z: 1.35 }],
]);

const Q = (b, m) => ({ ...FOLK[b], ...m }), KG = KINGS_FOLK;
const MORE = {
  ...KG,
  joram: { ...FOLK.man, hair: '#2a1a18', beard: '#2a1a18', top: '#7c4a8c', cloth: '#7c4a8c', shade: '#5e376b', sash: '#f0b451', edge: '#f4cf7d', crown: 1 }, // 以色列王约兰，和本书第 6–8 章的 king 同一个长相
  edom: Q('ahab', { skin: '#a26a44', hair: '#5a2a1c', beard: '#5a2a1c', cloth: '#b0512f', top: '#b0512f', shade: '#873a20', sash: '#f0d49a' }),
  mesha: Q('man', { skin: '#94603d', hair: '#4a3a30', beard: '#4a3a30', cloth: '#a8622f', top: '#a8622f', shade: '#7f4820', sash: '#efe0bd', wrap: '#efe0bd', band: '#7a2f2a' }), // 和本书第 1 章同一个长相
  moabite: Q('soldier', { cloth: '#a8622f', top: '#a8622f', shade: '#7f4820', sash: '#efe0bd', turban: '#d9c49a', beard: '#3a2a22' }), moabite2: Q('soldier', { skin: '#a26a44', cloth: '#8a5a3a', top: '#8a5a3a', shade: '#684228', sash: '#d9b060', turban: '#c9a878' }),
  harper: Q('servant', { skin: '#b57c55', cloth: '#e6d8b8', top: '#e6d8b8', shade: '#c4b48f', sash: '#7a4fa0', gown: 1, hair: '#4a3024' }), aide: Q('servant', { cloth: '#cfa964', top: '#cfa964', shade: '#a78446', sash: '#3f7a78', gown: 1, beard: '#1d1518' }),
};
const CLOAK = '#54402e', CLOAK2 = '#3d2d20', WOOD = '#8a5a34'; // 以利亚留下的外衣：照抄 1kings-19.js

const sets = (K) => {
  const S = bibleStage(K, MORE), G = kingsStage(S), { poly, limb, box, oval, glow, put, lens, person, cam, sky, flat, ridge, rock, sheep, donkey, soldier, above, tent, well, banner, dust, wash } = S;
  const br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5, wrap = (x) => ((x % 1) + 1) % 1;
  const cape = (x, y, f = 1, k = 1, sway = 0) => put(x, y, k, () => { poly([[8, -88], [-11, -88], [-17, -66], [-20 - sway, -18], [-6 - sway * 0.6, -14], [4, -40]], CLOAK); poly([[-11, -88], [-17, -66], [-20 - sway, -18], [-14 - sway, -16], [-10, -64]], CLOAK2); for (let n = 0; n < 5; n++) limb([[-16 - sway + n * 3, -16], [-16.5 - sway + n * 3, -11]], CLOAK2, 1.6); }, 0, f);
  const elisha = (x, y, { k = 1, face = 1, step = null, ...o } = {}) => { cape(x, y, face, k, step === null ? 0 : 5 + Math.sin(step) * 3); person('elisha', x, y, { k, face, step, ...o }); put(x, y, k, () => limb([[-11, -84], [0, -78], [11, -83]], CLOAK, 6), 0, face); };
  const spear = (x, y, h) => { limb([[x, y], [x, y - h]], '#d8b777', 2.4); poly([[x - 3.4, y - h], [x, y - h - 12], [x + 3.4, y - h]], '#cfd6da'); };
  /** 低着头的马；头朝右，鼻子碰到 (x+58, y-4) 一带 */
  const horse = (x, y, k, now, f = 1, c = '#8a5a3c', d = '#6a4430') => put(x, y, k, () => { for (const [u, q] of [[-24, d], [17, d], [-17, c], [23, c]]) { limb([[u, -34], [u + 1.5, -17], [u, -2]], q, 6.2); limb([[u, -1], [u + 3, -1]], '#2a1c1a', 5); } limb([[-31, -44], [-41, -34], [-43, -15 + Math.sin(now) * 1.4]], '#2a1c1a', 5); oval(0, -42, 34, 13.6, c); const n = Math.sin(now * 2) * 1.6; poly([[14, -53], [30, -48], [53, -24 + n], [44, -15 + n], [18, -33]], c); limb([[18, -53], [32, -48], [50, -28 + n]], '#2a1c1a', 4.4); limb([[48, -20 + n], [57, -7 + n]], c, 10.5); limb([[46, -28 + n], [43, -35 + n]], c, 4); }, 0, f);
  const CAR = { joram: { c: '#7c4a8c', horse: '#8a5a3c' }, jehoshaphat: { c: '#35608c', horse: '#d9cdb8' }, edom: { c: '#b0512f', horse: '#5a3a2c' } };
  const car = (who, x, y, k, now, { go = 1, face = 1, nod = 0, ...o } = {}) => G.chariot(x, y, k, now, { go, face, ...CAR[who], rider: () => person(who, -2, 0, { k: 0.86, nod, h1: [22, -52], h2: [18, -50], ...o }) });
  const troop = (x0, y0, cols, rows, k, now, go, c = ['#6f3a5a', '#83476b', '#b08a44'], face = 1) => { for (let r = 0; r < rows; r++) for (let n = 0; n < cols; n++) { const i = r * cols + n; soldier(x0 + face * (n * 8.4 * k + (r % 2) * 4 * k), y0 + r * 6.4 * k - (go ? Math.abs(Math.sin(now * 5 + i)) * 1.2 * k : 0), k, i % 3 ? c[0] : c[1], c[2]); } };
  const BLUE = ['#4f6a86', '#5d7a98', '#a8843f'], RED = ['#8f4228', '#a55034', '#c9a26a'], MOAB = ['#a8622f', '#8a5a3a', '#d9c49a'];
  const banner3 = (x, y, h, now) => { banner(x, y, h, '#7c4a8c', now); banner(x + 26, y, h, '#3f6f9f', now + 1); banner(x + 52, y, h, '#b0512f', now + 2); };

  // ── 王宫、石柱、牛犊 ──
  const throne = ({ s, now, p }) => { const v = cam(p, now); G.ivory(v, now, { time: 'day' }); lens(v, 1, () => { for (const [x, f] of [[232, 1], [398, -1]]) { person('northguard', x, 241, { face: f, h1: [16, -56] }); spear(x + 16 * f, 241, 112); } person('joram', IVORY.seat, IVORY.dais, { face: -1, sit: 1, seat: IVORY.sitH, breath: br(now), h1: [20, -44] }); const a = ramp(s, 0.6, 2.4); person('courtier', 150, 243, { lean: 0.42 * a, nod: 0.2 * a }); person('courtier2', 98, 245, { lean: 0.4 * a, nod: 0.2 * a }); }); };
  const pillar = ({ s, now, p }) => {
    const v = cam(p, now), u = ramp(s, 1.6, 5) * 0.62, pull = 0.1 + 0.05 * Math.sin(now * 3); G.hills(v, now, { time: 'day', village: 1 });
    lens(v, 1, () => { box(196, 238, 64, 12, '#c4ac84', 2); box(204, 230, 48, 10, '#e6d6b4', 2); const px = 228, py = 231; put(px, py, 1, () => { poly([[-15, 0], [-13, -108], [-8, -124], [0, -130], [8, -124], [13, -108], [15, 0]], '#a89a8c'); poly([[4, 0], [3, -128], [8, -124], [13, -108], [15, 0]], '#8a7d72'); limb([[-13, -88], [13, -88]], '#c98a2c', 4); limb([[-14, -30], [14, -30]], '#c98a2c', 4); }, -u); const tx = px - Math.sin(u) * 92, ty = py - Math.cos(u) * 92; for (const [x, w, o] of [[104, 'servant', 0], [64, 'man2', 1], [22, 'servant', 2]]) { const q = x - u * 34; person(w, q, 256 + o, { face: 1, lean: -0.24 - pull, h1: [27, -70], h2: [20, -66] }); limb([[q + 26, 187 + o], [tx, ty]], '#c9a878', 2.4); } dust(250, now, 0.3 * ramp(s, 2, 4)); person('courtier2', 330, 252, { face: -1, breath: br(now), h1: [24, -70] }); });
  };
  const calf = ({ now, p }) => { const v = cam(p, now); G.hills(v, now, { time: 'dusk', village: 0 }); lens(v, 1, () => { box(150, 236, 150, 12, '#a8876c', 2); G.calf(224, 238, 1.15, now); person('joram', 112, 256, { nod: 0.2, breath: br(now), h1: [22, -58], h2: [17, -55] }); person('courtier', 62, 258, { nod: 0.3, lean: 0.1 }); person('man', 330, 256, { face: -1, nod: 0.3, lean: 0.12, h1: [20, -60] }); person('woman', 366, 258, { face: -1, nod: 0.3 }); }); };

  // ── 路 ──
  const road = ({ s, now, p, B }) => {
    const v = cam(p, now), m = B.p.m, late = m >= 2; G.hills(v, now, { time: late ? 'dusk' : 'day', dry: 0.5, village: m === 1 ? 0 : 1 });
    lens(v, 1, () => {
      poly([[-1600, 244], [1900, 238], [1900, 268], [-1600, 284]], late ? '#b47f64' : '#dfca96'); for (const y of [252, 266]) limb([[-1600, y + 8], [1900, y - 8]], late ? '#9c6b55' : '#c8b07a', 2);
      if (m === 0) { for (let n = 0; n < 11; n++) { const u = wrap(RN[n] + now * 0.09), x = -160 + u * 720; limb([[x, 236 + RN[n + 20] * 26], [x + 26, 234 + RN[n + 20] * 26]], 'rgba(255,246,220,.6)', 1.6); } person('servant', 124, 256, { breath: br(now), h1: [13, -96] }); const u = wrap(now * 0.08), x = 40 + u * 330; put(x, 252 - Math.abs(Math.sin(now * 3)) * 5, 0.8, () => { for (let n = 0; n < 9; n++) { const a = n * 0.7 + now * 2; limb([[0, 0], [Math.cos(a) * 9, Math.sin(a) * 9]], '#a08050', 1.6); } }); }
      if (m === 1) { const w = cl(s / 8) * 46; for (let r = 0; r < 3; r++) for (let n = 0; n < 13; n++) sheep(430 - n * 42 + RN[n + r * 13] * 14 - w - r * 9, 244 + r * 12, 0.72 + r * 0.1, now + n + r, (n + r) % 5 === 3 ? '#cbb89a' : '#f2ead9', -1); person('mesha', 334 - w, 256, { face: -1, step: now * 3.4, h1: [18, -50] }); limb([[316 - w, 258], [316 - w, 160]], WOOD, 3); for (let n = 0; n < 2; n++) donkey(188 - n * 88 - w, 280, 1, now + n, { face: -1, load: 1, go: 1 }); }
      if (m === 2) { const x = lerp(290, 130, cl(s / 8)); troop(x + 60, 252, 12, 3, 1.7, now, 1); car('joram', x, 264, 0.82, now, { face: -1, nod: 0.28 }); }
      if (m === 3) { const x = lerp(230, 184, cl(s / 9)); elisha(x, 262, { face: -1, step: now * 4.2, h1: [18, -48] }); limb([[x - 18, 264], [x - 18, 168]], WOOD, 3); }
    });
  };
  const moab = ({ s, now, p }) => { const v = cam(p, now); G.hills(v, now, { time: 'day', dry: 0.75, village: 0 }); lens(v, 1, () => { for (let n = 0; n < 10; n++) sheep(-20 + n * 44 + RN[n] * 14 + s * 3, 238 + (n % 3) * 9, 0.9, now + n, n % 4 === 2 ? '#cbb89a' : '#f2ead9', 1, n % 3 === 0 ? 1 : 0); const t = s > 2.4; person('aide', 176, 264, { h1: [30, -58], breath: br(now) }); person('mesha', 252, 264, { face: t ? 1 : -1, breath: br(now), h1: t ? [13, -62] : [28, -76], h2: t ? [11, -58] : undefined, nod: -0.06 }); person('servant', 312, 266, { face: -1, h1: [16, -56], k: 0.96 }); limb([[296, 268], [296, 172]], WOOD, 3); }); };
  const muster = ({ s, now, p }) => { const v = cam(p, now); G.hills(v, now, { time: 'dawn', village: 1, dry: 0.2 }); lens(v, 1, () => { troop(-150, 236, 40, 6, 1.75, now, 0); for (const x of [40, 250, 372]) banner(x, 246, 78, '#7c4a8c', now + x); const x = lerp(10, 176, cl(s / 6)); car('joram', x, 278, 0.98, now, { h1: [28, -84] }); }); };
  const hall = ({ s, now, p, B }) => { const v = cam(p, now), m = B.p.m; G.hall(v, now, { time: 'day' }); lens(v, 1, () => { person('jehoshaphat', HALL.seat, HALL.dais, { face: -1, sit: 1, seat: HALL.sitH, breath: br(now), lean: m ? 0.12 : 0, h1: m ? [32, -58 + Math.sin(now * 1.8) * 2] : [22, -44] }); const u = m ? 1 : ramp(s, 0, 2.2), x = lerp(-10, 156, u); person('aide', x, 242, { step: u < 1 ? now * 7 : null, lean: 0.2 * u, nod: 0.12 * u, breath: br(now), h1: u < 1 ? undefined : [24, -58] }); if (!m) person('kguard', 244, 241, { h1: [16, -56] }), spear(260, 241, 110); }); };
  /** 在沙上画路：一长条死海，从南边绕过去 */
  const map = ({ s, now, p, B }) => {
    const v = cam(p, now), m = B.p.m; G.hills(v, now, { time: 'day', dry: 0.9, village: 0 });
    lens(v, 1, () => {
      box(-1600, 236, 3600, 900, '#dcbd86'); const line = (q, u, c, w) => { const n = Math.max(1, Math.round(q.length * u)); if (n > 1) limb(q.slice(0, n), c, w); }, el = [], rt = []; for (let n = 0; n <= 30; n++) { const a = (n / 30) * Math.PI * 2; el.push([206 + Math.cos(a) * 46, 251 + Math.sin(a) * 8]); } for (let n = 0; n <= 30; n++) { const u = n / 30; rt.push([lerp(156, 268, u) + (u < 0.5 ? -8 : 8) * Math.sin(u * Math.PI * 2) * (u < 0.5 ? 1 : -1), 250 + Math.sin(u * Math.PI) * 19]); }
      person('jehoshaphat', 300, 246, { face: -1, nod: m ? 0.42 : 0.14, breath: br(now), h1: m ? undefined : [24, -58] }); poly(el, 'rgba(120,150,150,.45)'); limb(el, '#a07c48', 3);
      const u = m ? ramp(s, 1, 6) : 0; line(rt, u, '#9a3f2a', 3.6); const tip = rt[Math.max(0, Math.round(rt.length * u) - 1)]; oval(268, 250, 5, 2.6, '#9a3f2a');
      person('joram', 116, 254, { lean: m ? 0.42 : 0.05, nod: m ? 0.3 : 0.06, breath: br(now), h1: m ? [lerp(36, 46, u), -46] : [18, -50] }); if (m) limb([[116 + lerp(36, 46, u), 208], tip], WOOD, 3); else limb([[134, 256], [134, 178]], WOOD, 3);
    });
  };

  // ── 旷野 ──
  const desert = ({ s, now, p, B }) => {
    const v = cam(p, now), m = B.p.m, hot = m === 2 ? ['#d99a5a', '#f0c98c', '#fbe7b8'] : null; sky(m === 0 ? 'day' : 'noon', v, now, { sun: null, hills: null }); if (hot) wash(hot, -140, 210);
    lens(v, 0.14, () => { glow(270, 26, m ? 190 : 120, 0.8, '255,240,190'); oval(270, 26, m ? 24 : 16, m ? 24 : 16, '#fff3cc'); }); lens(v, 0.3, () => ridge(200, 40, '#c99872', 0.01, 2)); lens(v, 0.5, () => ridge(214, 26, '#c08a5e', 0.014, 5));
    lens(v, 1, () => {
      flat(226, '#d2a26c'); poly([[-1600, 262], [1900, 250], [1900, 1300], [-1600, 1300]], '#e0b680'); for (let n = 0; n < 30; n++) { const x = -360 + RN[n] * 1100, y = 232 + RN[n + 30] * 70; limb([[x, y], [x + 16, y - 3], [x + 34, y]], 'rgba(150,96,56,.35)', 2); }
      if (m === 0) { const x = lerp(-50, 6, cl(s / 8)); troop(x - 190, 238, 34, 3, 1.5, now, 1); troop(x + 60, 236, 20, 3, 1.5, now, 1, BLUE); troop(x + 250, 234, 24, 3, 1.5, now, 1, RED); car('joram', x + 268, 270, 0.72, now); car('jehoshaphat', x + 142, 272, 0.72, now + 1); car('edom', x + 16, 274, 0.72, now + 2); banner3(x + 336, 254, 82, now); dust(268, now, 0.2); }
      if (m === 1) { [[70, 'northguard', 0], [134, 'kguard', 1], [204, 'northguard', 2], [270, 'servant', 3], [336, 'kguard', 4]].forEach(([x, w, n]) => { const st = now * 3 + n; if (n === 2) { person(w, x, 260, { step: st, nod: -0.2, h1: [20, -88] }); poly([[x + 14, 156], [x + 26, 154], [x + 29, 180], [x + 22, 196], [x + 14, 182]], '#7a5236'); limb([[x + 15, 158], [x + 24, 156]], '#4a3024', 3); } else { person(w, x, 260 + (n % 2) * 3, { step: st, nod: 0.44, lean: 0.14 }); poly([[x - 13, 212], [x - 6, 211], [x - 5, 228], [x - 10, 234], [x - 15, 226]], '#7a5236'); } }); }
      if (m === 2) { const x = lerp(-20, 20, cl(s / 7)); for (let n = 0; n < 46; n++) { const q = x - 280 + n * 16 + RN[n] * 8, y = 252 + (n % 3) * 7; person(['northguard', 'kguard', 'servant'][n % 3], q, y, { k: 0.3, step: now * 2.6 + n, nod: 0.4, lean: 0.16 }); if (n % 9 === 4) donkey(q, y + 6, 0.34, now + n, { load: 1, go: 1 }); } for (let n = 0; n < 5; n++) limb([[-200 + n * 170, 224 + Math.sin(now * 2 + n) * 1.4], [-120 + n * 170, 224 + Math.sin(now * 2 + n + 1) * 1.4]], 'rgba(255,246,214,.5)', 3); }
    });
  };
  const wadi = ({ s, now, p, B }) => {
    const v = cam(p, now), m = B.p.m; G.wadi(v, now, { time: 'day', water: 0 });
    lens(v, 1, () => {
      if (m === 0) { horse(156, 256, 1, now); person('aide', 92, 258, { nod: 0.24, h1: [22, -56], breath: br(now) }); limb([[114, 202], [150, 214], [196, 232]], '#e8cf9a', 1.8); horse(330, 262, 0.94, now + 2, -1, '#d9cdb8', '#b8a88e'); for (let n = 0; n < 5; n++) rock(196 + n * 13, 258 + (n % 2) * 4, 0.24, '#b8a08a', '#94806a'); return; }
      const cry = m === 1; person('joram', 158, 256, { face: 1, breath: br(now), lean: cry ? -0.1 : 0, nod: cry ? -0.2 : m === 2 ? 0.44 : m === 4 ? 0.36 : 0.1, h1: cry ? [23, -112 + Math.sin(now * 5) * 2] : undefined, h2: cry ? [-16, -108] : undefined });
      person('jehoshaphat', 256, 257, { face: m === 2 ? 1 : -1, breath: br(now, 1), nod: m === 2 ? 0.2 : 0.04, h1: m === 3 ? [27, -64 + Math.sin(now * 1.7) * 2] : undefined }); person('edom', 314, 256, { face: -1, breath: br(now, 2), nod: 0.2, h1: [14, -50] });
      const st = m === 4; person('aide', st ? 98 : 84, 260, { breath: br(now), h1: st ? [32, -78 + Math.sin(now * 2) * 2] : undefined, nod: st ? 0.02 : 0.3 }); person('northguard', 40, 262, { nod: 0.3 }); if (m === 2) { person('kguard', 366, 262, { face: -1, nod: 0.36 }); person('northguard', -8, 264, { nod: 0.4 }); }
    });
  };

  // ── 营里：以利沙的帐篷 ──
  const go = ({ s, now, p }) => { const v = cam(p, now); G.hills(v, now, { time: 'dusk', dry: 1, village: 0 }); lens(v, 1, () => { tent(360, 240, 0.95, 1); poly([[-1600, 254], [330, 244], [360, 250], [-1600, 284]], '#b98466'); const u = cl(s / 7), st = now * 4.4; person('jehoshaphat', lerp(90, 218, u), 258, { step: st }); person('joram', lerp(38, 160, u), 260, { step: st + 1, nod: 0.2 }); person('edom', lerp(-14, 104, u), 259, { step: st + 2 }); person('aide', lerp(-60, 54, u), 261, { step: st + 3 }); }); };
  const camp = ({ s, now, p, B }) => {
    const v = cam(p, now), m = B.p.m, hand = m === 5 || m === 6; G.hills(v, now, { time: 'dusk', dry: 1, village: 0 });
    lens(v, 1, () => {
      if (hand) above(312, 236, m === 5 ? ramp(s, 0.4, 3) : 0.7, now); tent(400, 244, 1.05, 1); tent(-20, 240, 0.8, 0.6); S.blaze(m >= 4 && m < 6 ? 66 : 60, 262, 20, 26, now);
      const ey = m === 4 || m === 5; elisha(312, 258, { face: -1, breath: br(now), nod: ey ? 0.3 : m === 1 ? 0 : 0.02, h1: m === 0 ? [30, -76 + Math.sin(now * 3) * 2] : m === 6 ? [34, -74 + Math.sin(now * 2) * 2] : m === 2 ? [25, -58] : undefined });
      person('jehoshaphat', 238, m === 2 ? 254 : 252, { face: m === 2 ? 1 : 1, breath: br(now, 1), nod: 0.12 }); person('joram', 164, 258, { breath: br(now), nod: m === 1 ? 0.34 : m === 7 ? -0.34 : m === 0 ? 0.16 : 0.24, h1: m === 1 ? [19, -54] : m === 7 ? [12, -44] : undefined, h2: m === 1 ? [15, -52] : undefined }); person('edom', 112, 254, { breath: br(now, 2), nod: m === 7 ? -0.2 : 0.14 });
      if (ey) { const w = Math.sin(now * 5) * 5; person('harper', 206, 268, { sit: 1, seat: 12, legs: 'cross', nod: 0.2, breath: br(now), h1: [23 + w * 0.3, -50 + w], h2: [18, -34] }); G.harp(231, 254, 1.05, 0.08); limb([[206 + 23 + w * 0.3, 218 + w], [206 + 24 + w * 0.3, 218 + w]], '#b57c55', 8); for (let n = 0; n < 6; n++) { const u = wrap(now * 0.16 + n / 6); oval(240 + u * 70 + Math.sin(now + n) * 6, 206 - u * 44 + Math.sin(u * 9 + n) * 5, 2, 2, `rgba(255,232,180,${0.8 * Math.sin(Math.PI * u)})`); } }
    });
  };

  // ── 干河谷里的沟 ──
  const ROWS = Array.from({ length: 7 }, (_, r) => ({ y: 176 + r * 9 + r * r * 2.2, k: 0.34 + r * 0.13 }));
  /** 一道道沟；fill(r, n) 这一道有多少水；W 水的颜色 [面, 亮] */
  const trenches = (now, dug, fill, W, soil) => { ROWS.forEach(({ y, k }, r) => { for (let n = -5; n <= 5; n++) { if (RN[(r * 11 + n + 5) % 300] > dug) continue; const w = 78 * k, x = 200 + n * 96 * k + (r % 2 ? 44 * k : 0), h = 9.5 * k; poly([[x - w * 0.46, y - h - 4 * k], [x + w * 0.46, y - h - 4 * k], [x + w * 0.55, y - h], [x - w * 0.55, y - h]], soil[2]); oval(x, y, w * 0.54, h, soil[1]); oval(x, y - h * 0.1, w * 0.48, h * 0.72, soil[0]); const f = cl(fill(r, n)); if (f > 0.02) { oval(x, y, w * 0.48 * (0.5 + 0.5 * f), h * 0.72 * f, W[0]); limb([[x - w * 0.24 * f, y - h * 0.16], [x + w * 0.1 * f, y - h * 0.16]], W[1], 1.6 * k + 0.5); limb([[x - w * 0.02, y + h * 0.28 * f], [x + w * 0.24 * f, y + h * 0.28 * f]], W[1], 1.3 * k + 0.4); } } }); };
  const valeBg = (v, now, time, red = 0) => {
    sky(time, v, now, { sun: time === 'night' ? [300, 20, 11] : time === 'dawn' ? (red ? [40, 110, 18] : [330, 134, 17]) : [320, 40, 16], hills: null }); const t = G.tone(time);
    lens(v, 0.4, () => { ridge(168, 30, t('#b58a6a'), 0.012, 3); }); lens(v, 0.8, () => { poly([[-1500, 1000], [-1500, 60], [-60, 118], [40, 152], [110, 170], [160, 1000]], t('#b98a62')); poly([[1900, 1000], [1900, 50], [470, 112], [370, 150], [300, 170], [240, 1000]], t('#a97a56')); });
    lens(v, 1, () => box(-1600, 166, 3600, 1300, t('#cda274')));
  };
  const vale = ({ s, now, p, B }) => {
    const v = cam(p, now), m = B.p.m, time = m === 0 ? 'dusk' : m === 1 ? 'night' : 'dawn', t = G.tone(time); valeBg(v, now, time);
    lens(v, 1, () => {
      trenches(now, m === 0 ? 0.3 + 0.35 * cl(s / 8) : 1, () => 0, ['#6fa9c0', '#d9f0f0'], [t('#5f4030'), t('#8a6246'), t('#e0b888')]);
      if (m === 0) { ROWS.forEach(({ y, k }, r) => { if (r < 1 || r > 5) return; for (let n = 0; n < 4; n++) { const x = 30 + n * 104 + (r % 2) * 46 + RN[r * 4 + n] * 16, q = Math.sin(now * 3 + r + n * 2) * 0.5 + 0.5, f = n % 2 ? 1 : -1, kk = k * 0.86; person(['northguard', 'kguard', 'servant'][(r + n) % 3], x, y + 2, { k: kk, face: f, lean: 0.2 + 0.5 * q, nod: 0.2, h1: [30, lerp(-88, -26, q)], h2: [24, lerp(-80, -30, q)] }); put(x, y + 2, kk, () => limb([[20, lerp(-76, -32, q)], [46, lerp(-108, -4, q)]], WOOD, 3), 0, f); } }); }
      if (m === 1) { for (let n = 0; n < 8; n++) tent(-60 + n * 74, 172 + (n % 2) * 3, 0.24, n % 3 === 0 ? 1 : 0); person('joram', 112, 262, { sit: 1, seat: 12, lean: 0.24, nod: 0.36, breath: br(now), h1: [25, -26], h2: [22, -24] }); }
      if (m === 2) { for (let n = 0; n < 8; n++) tent(-60 + n * 74, 172 + (n % 2) * 3, 0.24, 0); S.altar(322, 236, 0.62, now, 16); person('eli', 286, 240, { k: 0.62, h1: [26, -70], h2: [22, -66] }); for (let n = 0; n < 5; n++) { const u = wrap(now * 0.05 + n / 5); oval(322 + Math.sin(n + u * 4) * 2, 200 - u * 130, 4 + u * 7, 5 + u * 8, `rgba(250,238,224,${0.34 * (1 - u)})`); } person('joram', 112, 262, { nod: 0.2, breath: br(now) }); }
    });
  };
  /** 沟边，近看 */
  const edge = ({ s, now, p, B }) => {
    const v = cam(p, now), m = B.p.m, f = m === 0 ? 0 : m === 1 ? cl((s - 0.2) / 5.6) : 1; sky('dawn', v, now, { sun: [330, 134, 17], hills: ['#a8909a', '#8c7f7c'], y: 206 });
    lens(v, 0.7, () => { for (let n = 0; n < 7; n++) tent(-120 + n * 104, 222, 0.42, 0); });
    lens(v, 1, () => {
      box(-1600, 218, 3600, 1200, '#c99a74'); box(-1600, 238, 3600, 60, '#6d4836'); poly([[-1600, 238], [1900, 238], [1900, 244], [-1600, 244]], '#54362a'); for (let n = 0; n < 40; n++) oval(-420 + n * 31, 250 + RN[n] * 34, 4 + RN[n + 9] * 5, 2.4, '#7f5844');
      const water = () => { const front = m === 1 ? lerp(-60, 470, f) : 1900, y = m === 1 ? lerp(284, 266, f) : 249 + Math.sin(now) * 0.6, q = [[-1600, y]]; for (let n = 0; n <= 8; n++) q.push([front - 50 + n * 7, y + (n / 8) ** 2 * (290 - y) + Math.sin(now * 5 + n) * 1.2]); q.push([front, 298], [-1600, 298]); poly(q, '#6fa3b8'); limb([[-1600, y], [front - 44, y]], '#fbe9c8', 3); for (let n = 0; n < 24; n++) { const x = -340 + wrap(RN[n] + now * 0.03) * 900; if (x > front - 60) continue; limb([[x, y + 7 + RN[n + 30] * 22], [x + 20, y + 7 + RN[n + 30] * 22]], n % 2 ? '#f6cfa0' : '#a9d0d8', 2); } if (m === 1) glow(front - 40, 278, 40, 0.6, '255,240,200'); }; if (m === 1 && f > 0) water();
      if (m === 0) { person('northguard', 212, 238, { face: -1, sit: 1, seat: 12, legs: 'cross', lean: 0.34, nod: 0.24, h1: [15, -66], breath: br(now) }); person('kguard', 292, 236, { face: -1, breath: br(now), h1: [12, -42], nod: 0.1 }); person('servant', 128, 236, { sit: 1, seat: 12, legs: 'cross', nod: 0.6, lean: 0.4 }); }
      if (m === 1) { person('northguard', 250, 238, { face: -1, sit: 1, seat: 12, legs: 'cross', lean: 0.5, nod: 0.3, h1: [30, -34], breath: br(now) }); person('kguard', 306, 236, { face: -1, h1: [34, -66] }); }
      if (m === 2) { const lap = Math.sin(now * 2.6) * 0.05; horse(346, 236, 0.92, now, -1); donkey(66, 234, 0.86, now); person('servant', 24, 238, { sit: 1, seat: 14, legs: 'cross', lean: 1.2, nod: 0.5, h1: [44, 2], h2: [40, 2] }); person('joram', 158, 250, { sit: 1, seat: 15, legs: 'cross', lean: 1.62 + lap, nod: 0.5, h1: [30, 2], h2: [26, 2] }); person('northguard', 290, 240, { face: -1, sit: 1, seat: 14, legs: 'cross', lean: 0.72, nod: 0.3, h1: [27, -40 - Math.abs(lap) * 90], h2: [24, -38 - Math.abs(lap) * 90] }); oval(290 - 29, 198 - Math.abs(lap) * 90, 6, 2.6, '#a9d0d8'); water(); for (let n = 0; n < 3; n++) { const u = ((now * 0.5 + n / 3) % 1 + 1) % 1; limb([[212 - 8 - u * 20, 251], [212 + 8 + u * 20, 251]], `rgba(251,233,200,${0.8 * (1 - u)})`, 2.4); } }
    });
  };
  /** 摩押人那一边：近处是山坡，对面河谷里红红的一片 */
  const hill = ({ s, now, p, B }) => {
    const v = cam(p, now), m = B.p.m, lit = m === 0 ? 0 : 1, run = m === 2; valeBg(v, now, 'dawn', 1);
    lens(v, 1, () => {
      for (let n = 0; n < 9; n++) tent(-130 + n * 62, 172 + (n % 2) * 3, 0.24, 0); trenches(now, 1, () => 1, lit ? ['#c8352a', '#ff9a6a'] : ['#7f7f98', '#b9a8b0'], ['#5a3832', '#8a5a4c', '#d9a888']); if (lit) glow(170, 206, 150, 0.3, '255,110,70');
      const Y = (x) => 262 - cl((x - 120) / 330) * 58; poly([[-1500, 1300], [-1500, 330], [40, 278], [120, 264], [200, 250], [320, 226], [450, 206], [1900, 170], [1900, 1300]], '#8f6250'); poly([[-1500, 1300], [-1500, 350], [80, 292], [240, 262], [460, 226], [1900, 190], [1900, 1300]], '#a0705a');
      const u = run ? cl(s / 6) : 0; for (let r = 0; r < 3; r++) for (let n = 0; n < 15; n++) { const x = 250 + n * 15 + (r % 2) * 7 - u * 260 * (0.8 + RN[n + r * 15] * 0.4); soldier(x, Y(x) + 6 + r * 9 - (run ? Math.abs(Math.sin(now * 8 + n + r)) * 5 : 0), 2, (n + r) % 3 ? MOAB[0] : MOAB[1], MOAB[2]); }
      if (!run) { person('mesha', 252, 258, { face: -1, breath: br(now), h1: m === 1 ? [18, -92] : [12, -44], nod: 0.04 }); person('moabite', 206, 264, { face: -1, lean: 0.08, h1: m === 1 ? [40, -76 + Math.sin(now * 3) * 2] : [15, -54] }); person('moabite2', 306, 252, { face: -1, breath: br(now, 1), h1: [15, -56] }); spear(291, 254, 112); person('moabite2', 344, 246, { face: -1, k: 0.7 }); person('moabite', 372, 244, { face: -1, breath: br(now, 2), h1: [15, -56] }); spear(357, 246, 112); } else for (const [x, y, w, o] of [[330, 264, 'moabite', 0], [270, 282, 'moabite2', 1.6], [384, 262, 'moabite2', 3], [214, 290, 'moabite', 4]]) { const q = x - u * 210; person(w, q, y + u * 8, { face: -1, step: now * 9 + o, lean: 0.24, h1: [30, -84] }); }
    });
  };
  const fight = ({ s, now, p, B }) => {
    const v = cam(p, now), m = B.p.m; sky('dawn', v, now, { sun: [40, 120, 17], hills: ['#a8909a', '#8c7f7c'], y: 206 });
    lens(v, 0.75, () => { for (let n = 0; n < 6; n++) tent(-150 + n * 74, 224, 0.6, 0); if (m) troop(270 + cl(s / 7) * 160, 218, 22, 3, 1.5, now, 1, MOAB); });
    lens(v, 1, () => {
      box(-1600, 226, 3600, 1200, '#c99a74'); for (const [x, w] of [[36, 118], [196, 130], [372, 130]]) { oval(x, 274, w * 0.56, 9, '#7a523e'); oval(x, 273, w * 0.5, 6.6, '#6fa3b8'); limb([[x - 24 + Math.sin(now) * 3, 271], [x + 14 + Math.sin(now) * 3, 271]], '#fbe0b8', 2); }
      if (m === 0) { [[36, 'northguard', 0], [82, 'kguard', 0.5], [126, 'northguard', 1], [172, 'kguard', 1.5]].forEach(([x, w, d], n) => { const u = ramp(s, d, d + 1.4); person(w, x, 256 + (n % 2) * 3, { sit: 1 - u, seat: lerp(12, 46, u), lean: 0.3 * (1 - u), h1: [16, lerp(-34, -58, u)], breath: br(now, n) }); spear(x + 17, 258, 116 * (0.5 + 0.5 * u)); }); const q = ramp(s, 1.6, 3.4); for (const [x, w, o] of [[330, 'moabite', 0], [384, 'moabite2', 2], [430, 'moabite', 3]]) person(w, lerp(x + 130, x - 40, q), 258, { face: -1, step: q < 1 ? now * 9 + o : null, lean: q < 1 ? 0.2 : -0.18, h1: q < 1 ? [28, -80] : [26, -70] }); }
      if (m === 1) { const u = cl(s / 6); for (const [x, w, o] of [[230, 'moabite', 0], [286, 'moabite2', 2], [336, 'moabite', 3], [386, 'moabite2', 4]]) person(w, x + u * 150, 256 + (o % 2) * 5, { step: now * 9 + o, lean: 0.26, h1: [28, -70] }); [[20, 'northguard'], [66, 'kguard'], [112, 'northguard']].forEach(([x, w], n) => { const q = x + u * 90; person(w, q, 258 + (n % 2) * 3, { step: now * 7 + n, lean: 0.14, h1: [20, -58] }); spear(q + 20, 262, 112); }); put(262, 262, 1, () => limb([[-40, 0], [40, 3]], '#d8b777', 2.6)); dust(256, now, 0.3); }
    });
  };
  const field = ({ s, now, p, B }) => {
    const v = cam(p, now), m = B.p.m; G.hills(v, now, { time: 'day', dry: 0.25, village: 1 });
    lens(v, 1, () => {
      if (m === 0) { box(-1600, 246, 3600, 900, '#7f8f4a'); for (let r = 0; r < 5; r++) limb([[-1600, 250 + r * 9], [1900, 248 + r * 9]], '#697a3c', 2.4); const N = Math.round(26 + 34 * cl(s / 6)); for (let n = 0; n < N; n++) rock(-120 + RN[n] * 640, 252 + RN[n + 60] * 34, 0.26 + RN[n + 120] * 0.24, '#a89a8a', '#84776a'); [[60, 'northguard', 0], [140, 'kguard', 2.1], [232, 'servant', 1], [318, 'northguard', 3]].forEach(([x, w, o]) => { const t = wrap(now * 0.42 + o * 0.29), a = ramp(t, 0.15, 0.4), hx = lerp(-14, 34, a), hy = lerp(-104, -84, a); person(w, x, 258, { lean: lerp(-0.12, 0.22, a), h1: [hx, hy], breath: 0 }); if (t < 0.36) rock(x + hx, 258 + hy, 0.34, '#a89a8a', '#84776a'); else { const f = cl((t - 0.36) / 0.4); if (f < 1) rock(x + 34 + f * 62, 172 - Math.sin(f * Math.PI) * 24 + f * f * 88, 0.34, '#a89a8a', '#84776a'); } }); }
      if (m === 1) { limb([[296, 244], [408, 236]], '#5d3d33', 9); for (const [a, b, c] of [[424, 230, 24], [446, 238, 22], [430, 216, 18]]) oval(a, b, c, c * 0.8, '#4f7a4c'); limb([[284, 250], [284, 236]], '#5d3d33', 11); oval(284, 236, 6, 2.6, '#c9a26c'); well(214, 262, 1.1); const q = Math.min(9, 4 + Math.floor(s * 1.2)); for (let n = 0; n < q; n++) rock(194 + (n % 4) * 13 + (n > 3 ? 6 : 0) - (n > 6 ? 40 : 0), 239 - Math.floor(n / 4) * 9, 0.42, n % 2 ? '#a89a8a' : '#b8a896', '#84776a'); const a = Math.sin(now * 2) * 0.5 + 0.5; person('kguard', 138, 262, { lean: 0.24, nod: 0.2, h1: [40, lerp(-66, -50, a)], h2: [34, lerp(-62, -46, a)] }); rock(184, lerp(196, 214, a) + 6, 0.5, '#a89a8a', '#84776a'); person('northguard', 292, 266, { face: -1, lean: 0.12, nod: 0.2, h1: [30, -48], h2: [26, -44] }); rock(258, 226, 0.5, '#b8a896', '#84776a'); }
    });
  };
  /** 吉珥哈列设：岩石上的一座石头城 */
  const kir = ({ s, now, p, B }) => {
    const v = cam(p, now), m = B.p.m, late = m >= 2, time = late ? 'dusk' : 'day', t = G.tone(time); sky(time, v, now, { sun: late ? [70, 112, 18] : [340, 30, 14], hills: late ? ['#7f4d68', '#64405f'] : ['#b8a48c', '#a38a6e'], y: 206 });
    lens(v, 1, () => {
      poly([[-1500, 1300], [-1500, 260], [40, 240], [96, 180], [120, 118], [340, 112], [372, 176], [430, 236], [1900, 250], [1900, 1300]], t('#a5805e')); poly([[96, 180], [120, 118], [160, 117], [150, 176], [170, 240], [40, 240]], t('#bf9870')); for (const q of [[[190, 122], [184, 170], [206, 236]], [[286, 118], [296, 172], [282, 236]]]) limb(q, t('#8c6a4c'), 4);
      for (let n = 0; n < 7; n++) G.block(150 + n * 28, 66 - (n % 2) * 7, 0.7, { t }); box(122, 58, 216, 60, t('#cdb48c')); for (let r = 0; r < 4; r++) for (let n = 0; n < 11; n++) if (RN[r * 11 + n + 60] > 0.4) box(125 + n * 19.4 + (r % 2) * 6, 62 + r * 14, 15, 10, t('#b99e74'), 1); G.merlons(120, 340, 58, 0.9, t('#cdb48c')); for (const x of [112, 316]) { box(x, 38, 34, 82, t('#d9c29a')); box(x + 24, 38, 10, 82, t('#b0946a')); G.merlons(x - 2, x + 38, 38, 0.8, t('#d9c29a')); } box(216, 80, 26, 38, t('#5d3d2c'), 2); limb([[229, 118], [236, 150], [214, 182], [240, 214], [226, 242]], t('#d8bd90'), 9);
      poly([[-1500, 1300], [-1500, 250], [60, 238], [420, 236], [1900, 246], [1900, 1300]], t('#c49a6c')); for (let n = 0; n < 16; n++) rock(-60 + RN[n] * 520, 250 + RN[n + 20] * 40, 0.2 + RN[n + 40] * 0.2, t('#a89a8a'), t('#84776a'));
      if (m === 0) { troop(-140, 248, 18, 3, 1.5, now, 0); troop(300, 246, 20, 3, 1.5, now, 0, BLUE); for (const [x, f, w] of [[96, 1, 'northguard'], [150, 1, 'kguard'], [330, -1, 'northguard'], [378, -1, 'kguard']]) { const a = now * 9 + x; person(w, x, 276, { k: 0.72, face: f, lean: -0.06, h1: [14, -106] }); const hx = x + 14 * 0.72 * f, hy = 276 - 106 * 0.72; limb([[hx, hy], [hx + Math.cos(a) * 16, hy - 4 + Math.sin(a) * 6]], '#e8cf9a', 1.4); oval(hx + Math.cos(a) * 16, hy - 4 + Math.sin(a) * 6, 2.4, 2.4, '#6a5a50'); } for (let n = 0; n < 3; n++) { const u = wrap(now * 0.4 + n / 3); oval(lerp(120 + n * 90, 190 + n * 40, u), lerp(196, 76, u) - Math.sin(u * Math.PI) * 30, 2, 2, '#5a4a42'); } }
      if (m === 1) { const u = ramp(s, 0.4, 2.6), back = ramp(s, 3.8, 6), x = lerp(0, -34, u) + back * 22; for (let r = 0; r < 3; r++) for (let n = 0; n < 7; n++) soldier(226 + n * 11 + x + r * 5, 236 + r * 8, 1.7, n % 2 ? MOAB[0] : MOAB[1], MOAB[2]); person('mesha', 214 + x, 270, { k: 0.86, face: back > 0.1 ? 1 : -1, h1: [26, -78], step: u < 1 || back > 0.1 ? now * 6 : null }); limb([[214 + x + (back > 0.1 ? 22 : -22), 203], [214 + x + (back > 0.1 ? 34 : -34), 180]], '#dfe6ea', 3); troop(60, 256, 9, 4, 2, now, 0, RED); person('soldier', 142, 274, { k: 0.86, h1: [22, -60] }); spear(161, 276, 98); person('soldier', 104, 278, { k: 0.86, h1: [22, -60] }); spear(123, 280, 98); }
      if (m === 2) { troop(-140, 250, 18, 3, 1.5, now, 0); troop(300, 248, 20, 3, 1.5, now, 0, BLUE); person('joram', 92, 280, { k: 0.74, nod: 0.36 }); person('jehoshaphat', 132, 282, { k: 0.74, nod: 0.36 }); person('edom', 356, 280, { k: 0.74, face: -1, nod: 0.36 }); limb([[236, 268], [284, 270]], t('#d8b777'), 2.2); }
      if (m === 3) { const u = cl(s / 7) * 70; troop(20 - u, 248, 22, 3, 1.5, now, 1, undefined, -1); troop(300 - u, 250, 22, 3, 1.5, now, 1, BLUE, -1); car('jehoshaphat', 280 - u, 276, 0.74, now + 1, { face: -1, nod: 0.24 }); car('joram', 150 - u, 278, 0.74, now, { face: -1, nod: 0.36 }); }
    });
  };
  return { throne, pillar, calf, road, roadBack: road, last: road, moab, muster, hall, map, desert, wadi, go, camp, campHand: camp, vale, valeNight: vale, valeDawn: vale, edge, hill, fight, field, kir, kirLate: kir };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
