// 《列王纪下》第 11 章，「讲成故事」的写法：一个孩子在殿里藏了六年，不能出声；第七年，大祭司把他领出来，全院子的人为他喊。
// 被杀的孩子不画：只画走廊上一盏盏灭掉的灯。亚他利雅的死也不画，只画她从两排兵中间走出去的背影。
// 殿、王宫用 kings-stage.js；库房、帘子后面那间屋画在本章。镜头：p 里的 cx、cy、z。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';
import { COURT, KINGS_FOLK, kingsStage } from './kings-stage.js';

const Q = (base, more) => ({ ...FOLK[base], ...more });
const MORE = {
  athaliah: { ...FOLK.jezebel, top: '#8a2f6f', cloth: '#8a2f6f', shade: '#682254' }, // 和第 8 章同一个长相
  aunt: Q('woman', { cloth: '#4f8f9f', top: '#4f8f9f', shade: '#3a6f7d', sash: '#f0d9a0', wrap: '#bcdce2', band: '#4f8f9f' }),
  nurse: Q('woman', { cloth: '#b98a5a', top: '#b98a5a', shade: '#936b42', sash: '#7a4f3a', wrap: '#ead8bc', band: '#936b42' }),
  priest: Q('highpriest', { hair: '#efe9dd', beard: 1, cloth: '#efe8d6', top: '#3f5f9f', shade: '#cfc5aa', sash: '#c2713f' }),
  joash: Q('child', { cloth: '#e6d3a0', top: '#e6d3a0', shade: '#c2ad78', sash: '#4f8f9f' }),
  joashking: Q('child', { cloth: '#8f3f5f', top: '#8f3f5f', shade: '#6d2e47', sash: '#f0b451', edge: '#f4cf7d' }),
  cap1: Q('joab', { hair: '#2a1c1a', beard: '#2a1c1a', cloth: '#4f6a86', top: '#4f6a86', shade: '#3a5068', sash: '#c9a26a' }),
  cap2: Q('joab', { hair: '#6a5a4c', beard: '#6a5a4c', cloth: '#6f5a3f', top: '#6f5a3f', shade: '#54432e', sash: '#b8433a' }),
  cap3: Q('joab', { hair: '#17131a', beard: '#17131a', cloth: '#5f7a5a', top: '#5f7a5a', shade: '#485e44', sash: '#d9b060', turban: '#c9b48a' }),
};
const CORR = { cx: 180, cy: 140, z: 0.9, out: 0, x: -120 };
const STORE = { cx: 200, cy: 150, z: 1, kx: 60, tall: 0.36, cur: 0 };
const OATH = { cx: 190, cy: 150, z: 0.95, x: -160, vow: 0, open: 0, back: 0 };
const YARD = { cx: 200, cy: 140, z: 0.8, in: 0, kx: 210, ky: 210, on: 0, clap: 0, ax: 640, tear: 0, part: 0, pt: 0, li: 0 };
const SEAT = { cx: 290, cy: 130, z: 1.1, st: 0 };
const START = {
  news: { cx: 180, cy: 140, z: 0.85, x: 60 }, seat: SEAT, corr: CORR, nursery: { cx: 200, cy: 150, z: 1, up: 0 }, hide: { cx: 200, cy: 150, z: 1, shut: 0, by: 0 }, seatN: SEAT, toTemple: { cx: 200, cy: 140, z: 0.85, x: 20 },
  store: STORE, store2: { ...STORE, kx: 262, tall: 0.5 }, store3: { ...STORE, kx: 96, tall: 0.6 }, both: { cx: 200, cy: 130, z: 0.95 }, seat6: { ...SEAT, z: 1.4 },
  oath: OATH, plan: { cx: 200, cy: 150, z: 1, n: 0, ring: 0 }, oath2: { ...OATH, x: 0, open: 1 },
  arrive: { cx: 200, cy: 130, z: 0.75, x: 0 }, arms: { cx: 200, cy: 150, z: 1, g: 0 }, yard: { ...YARD, in: 0 }, butts: { cx: 200, cy: 170, z: 1.6 }, yard2: { ...YARD, in: 1 }, close: { cx: 200, cy: 150, z: 1.3, cr: 0, sc: 0, oil: 0 }, yard3: { ...YARD, in: 1, ky: 240, on: 1 }, face: { cx: 200, cy: 150, z: 1.6 },
  hears: { ...SEAT, z: 0.9 }, yard4: { ...YARD, in: 1, ky: 240, on: 1, clap: 1, cx: 260 }, tear: { cx: 220, cy: 150, z: 1.2, t: 0 }, yard5: { ...YARD, in: 1, ky: 240, on: 1, ax: 400, tear: 1 }, path: { cx: 200, cy: 150, z: 0.9, x: 60 },
  vow: { ...YARD, in: 1, ky: 240, on: 1, z: 1 }, baal: { cx: 200, cy: 150, z: 0.95, f: 0 }, walk: { cx: 200, cy: 150, z: 1.2 }, front: { cx: 200, cy: 150, z: 0.8, x: 20 }, throne: { cx: 260, cy: 130, z: 0.8 }, quiet: { cx: 200, cy: 130, z: 0.8 }, bed: { cx: 260, cy: 150, z: 1, lie: 0 }, crack: { cx: 200, cy: 130, z: 1 },
};
export const BEATS = chain(START, [
  ['犹大王亚哈谢死了', 'news', 7, { cx: 190, cy: 144, z: 1.0, x: 178 }],
  ['她没有坐下来哭', 'seat', 7, { cx: 312, cy: 128, z: 1.7, st: 1 }],
  ['走廊上的灯一盏一盏灭了', 'corr', 9, { cx: 210, cy: 144, z: 1.0, out: 4 }],
  ['有一个人贴着墙走', 'corr', 7, { cx: 214, cy: 162, z: 1.5, x: 220 }],
  ['最小的那个还要人抱', 'nursery', 7, { cx: 206, cy: 160, z: 1.6, up: 1 }],
  ['推进一间放床铺的屋子', 'hide', 6, { cx: 196, cy: 152, z: 1.15, shut: 1 }],
  ['脚步声来了，停了一下', 'hide', 8, { cx: 262, cy: 170, z: 2.2, by: 1 }],
  ['亚他利雅不知道，少了一个', 'seatN', 7, { cx: 270, cy: 130, z: 0.85, st: 1 }],
  ['约示巴把他藏进了耶和华的殿', 'toTemple', 8, { cx: 206, cy: 140, z: 1.05, x: 176 }],
  ['他学会了走路', 'store', 8, { cx: 176, cy: 176, z: 1.6, kx: 178, tall: 0.44 }],
  ['有人来献祭，奶妈就把他', 'store2', 7, { cx: 268, cy: 166, z: 1.7, cur: 1 }],
  ['墙上的每一道裂缝', 'store3', 7, { cx: 106, cy: 176, z: 2.4 }],
  ['殿的隔壁就是王宫', 'both', 8, { cx: 460, cy: 128, z: 1.05 }],
  ['她一点风声也没有听到', 'seat6', 6, { cx: 306, cy: 124, z: 2.2, st: 1 }],
  ['大祭司耶何耶大不等了', 'oath', 6, { cx: 240, cy: 150, z: 1.4 }],
  ['他把护卫兵的百夫长', 'oath', 7, { cx: 170, cy: 150, z: 1.05, x: 0 }],
  ['他先叫他们起誓', 'oath', 6, { cx: 130, cy: 140, z: 1.6, vow: 1 }],
  ['他掀开了帘子', 'oath', 6, { cx: 232, cy: 156, z: 1.25, open: 1, vow: 0 }],
  ['一个孩子站在那里', 'oath', 7, { cx: 314, cy: 188, z: 2.6 }],
  ['百夫长们看着那张小脸', 'oath', 6, { cx: 112, cy: 146, z: 1.9 }],
  ['耶何耶大早就想好了日子', 'plan', 8, { cx: 200, cy: 160, z: 1.35, n: 9 }],
  ['有人看守王宫，有人把住两道门', 'plan', 8, { cx: 206, cy: 176, z: 2.0, ring: 1 }],
  ['他说的是「王」', 'oath2', 6, { cx: 306, cy: 180, z: 2.2, back: 1 }],
  ['王出去，王进来', 'oath2', 7, { cx: 200, cy: 158, z: 1.05, back: 0 }],
  ['安息日到了', 'arrive', 7, { cx: 200, cy: 146, z: 0.92, x: 1 }],
  ['耶何耶大打开库房', 'arms', 8, { cx: 196, cy: 154, z: 1.25, g: 1 }],
  ['护卫兵一个挨着一个', 'yard', 8, { cx: 200, cy: 146, z: 0.9, in: 1 }],
  ['只听见矛杆碰到石头', 'butts', 6, { cx: 216, cy: 214, z: 2.3 }],
  ['耶何耶大牵着孩子走出来', 'yard2', 8, { cx: 210, cy: 170, z: 1.45, ky: 240 }],
  ['冠冕戴上去，太大了', 'close', 7, { cx: 200, cy: 160, z: 1.9, cr: 1 }],
  ['放进孩子手里', 'close', 8, { cx: 206, cy: 176, z: 2.3, sc: 1, oil: 1 }],
  ['有人拍了一下手', 'yard3', 8, { cx: 200, cy: 150, z: 0.95, clap: 1 }],
  ['现在整个院子都在为他喊', 'face', 7, { cx: 200, cy: 172, z: 2.5 }],
  ['王宫里，亚他利雅听见了', 'hears', 7, { cx: 250, cy: 140, z: 1.15, st: -1 }],
  ['柱子旁边站着一个戴冠冕的孩子', 'yard4', 8, { cx: 290, cy: 156, z: 1.1, ax: 400 }],
  ['那是王站的地方', 'yard4', 7, { cx: 214, cy: 178, z: 2.0 }],
  ['她抓住自己的衣服，撕开了', 'tear', 7, { cx: 206, cy: 156, z: 1.9, t: 1 }],
  ['没有人站到她那边去', 'yard5', 6, { cx: 300, cy: 150, z: 1.0 }],
  ['把她带到队伍外面去', 'yard5', 6, { cx: 230, cy: 160, z: 1.6, pt: 1 }],
  ['护卫兵往两边退', 'path', 9, { cx: 240, cy: 150, z: 1.05, x: 330 }],
  ['耶何耶大让王和百姓一起', 'vow', 8, { cx: 214, cy: 156, z: 1.6, li: 1 }],
  ['百姓到了巴力的庙', 'baal', 8, { cx: 206, cy: 160, z: 1.15, f: 1 }],
  ['然后，护卫兵围着约阿施', 'walk', 7, { cx: 200, cy: 176, z: 1.6 }],
  ['从殿到王宫，路很短', 'front', 7, { cx: 206, cy: 154, z: 1.05, x: 176 }],
  ['他爬上列王的宝座', 'throne', 8, { cx: 312, cy: 160, z: 2.0 }],
  ['外面还在欢呼', 'quiet', 8, { cx: 200, cy: 150, z: 1.0 }],
  ['从前他要安静，是怕人听见', 'bed', 7, { cx: 268, cy: 170, z: 1.8 }],
  ['姑姑来看他的时候', 'bed', 8, { cx: 296, cy: 176, z: 1.5, lie: 1 }],
  ['隔壁那座殿，墙上的裂缝还在', 'crack', 8, { cx: 200, cy: 146, z: 1.7 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...KINGS_FOLK, ...MORE }), G = kingsStage(S), { poly, limb, box, oval, glow, fade, put, lens, person, oil, cam, blaze, above, jar } = S;
  const br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5, moving = (a, b) => Math.abs(a - b) > 2.5, mod = (x) => ((x % 1) + 1) % 1;
  const go = (who, x, tx, y, now, o = {}, pace = 6) => { const w = moving(x, tx); person(who, x, y, { breath: w ? 0 : br(now, x), ...o, face: w ? (tx > x ? 1 : -1) : o.face ?? 1, step: w ? now * pace : null }); };
  /** 殿旁边的石头屋子：木头墙裙、梁 */
  const inside = (c0, c1, floor, beam = '#4c2f26') => { box(-1600, -900, 3600, 1136, c0); for (let r = 0; r < 9; r++) for (let n = -7; n < 15; n++) if (RN[(r * 23 + n + 40) % 500] > 0.5) box(n * 60 + (r % 2) * 28, 22 + r * 24, 50, 18, c1, 3); box(-1600, -900, 3600, 918, beam); for (let n = -8; n < 16; n++) box(n * 56, 14, 14, 10, '#8a5a3c', 1); box(-1600, 236, 3600, 1100, floor); box(-1600, 236, 3600, 3, 'rgba(40,24,20,.35)'); };
  /** 裹在布里的婴儿，头在 (x, y) 右上；rot 斜 */
  const baby = (x, y, k = 1, rot = -0.35) => put(x, y, k, () => { oval(-3, 0, 17, 8.4, '#f1e6cc'); oval(-6, 2, 13, 5, '#dccda8'); oval(13, -2, 6.6, 6.4, '#b57c55'); poly([[8, -8], [14, -9.4], [19, -6], [14, -6], [9, -1]], '#2a1a18'); limb([[-10, -6], [-4, 7]], '#4f8f9f', 2); limb([[-1, -8], [5, 7]], '#4f8f9f', 2); }, rot);
  const crack = (x, y, k = 1, c = '#5a4436') => put(x, y, k, () => { for (const [q, w] of [[[[0, -44], [6, -32], [-2, -20], [7, -6], [0, 8], [5, 24]], 4], [[[7, -6], [18, 0], [22, 12]], 2.4], [[[-2, -20], [-14, -14], [-18, -4]], 2]]) limb(q, c, w); });
  const spear = (x, y, h = 116) => { limb([[x, y], [x, y - h]], '#8a5a34', 2.8); poly([[x - 3.6, y - h], [x, y - h - 13], [x + 3.6, y - h]], '#d8d2c2'); };
  const shield = (x, y, k = 1) => put(x, y, k, () => { oval(0, 0, 15, 17, '#8a5f28'); oval(0, 0, 13, 15, '#d9a441'); oval(0, 0, 8.4, 10, '#b5802e'); oval(0, 0, 4, 4.6, '#f6dc94'); });
  const guard = (x, y, now, i, o = {}) => { const f = o.face ?? 1, k = o.k ?? 1; person('kguard', x, y, { k, face: f, breath: br(now, i), h1: [19, -58], h2: [10, -56], step: o.step ?? null, nod: o.nod ?? 0 }); spear(x + f * 19 * k, y + 1, 116 * k); if (o.sh !== 0) shield(x + f * 9 * k, y - 52 * k, 0.86 * k); };
  /** 戴在孩子头上的冠冕，太大了，歪着。(x, y) 头顶 */
  const bigcrown = (x, y, k, rot = 0) => put(x, y, k, () => { poly([[-13, 2], [-15, -11], [-8, -5], [0, -15], [8, -5], [15, -11], [13, 2]], '#f0b451'); limb([[-13, 1], [13, 1]], '#fbe3a0', 3); oval(0, -3, 2, 2, '#c2413c'); }, rot);
  const boy = (x, y, k, now, o = {}, on = 0) => { const who = on ? 'joashking' : 'joash'; person(who, x, y, { k, breath: br(now), ...o }); if (on) { const f = o.face ?? 1, sit = o.sit ? 1 : 0; bigcrown(x + f * (sit ? -3 : 1) * k, y - (sit ? (o.seat ?? 14) + 61 : 108) * k, k * 0.98, 0.14 * f); } };
  /** 坐在高处的孩子，朝左，脚够不着地，晃着。(x, y) 是坐的地方 */
  const perched = (who, x, y, now, o = {}) => { const c = MORE[who], sw = Math.sin(now * 2.2) * 3; put(x, y, 0.62, () => { limb([[-4, 2], [-20, 4], [-22 + sw * 0.6, 24]], c.shade, 12); limb([[-4, 4], [-23, 6], [-25 - sw * 0.6, 26]], c.cloth, 12); limb([[-22 + sw * 0.6, 30], [-28 + sw * 0.6, 31]], '#a86f48', 6); limb([[-25 - sw * 0.6, 33], [-31 - sw * 0.6, 34]], '#b57c55', 6); }); person(who, x, y + 14, { k: 0.62, face: -1, sit: 1, seat: 22, legs: 'cross', breath: br(now), ...o }); };
  const seat = ({ now, p, B }) => { const v = cam(p, now), nt = B.set === 'seatN'; G.court(v, now, { time: nt ? 'night' : 'day', throne: 1 }); lens(v, 1, () => { if (B.set === 'hears') { const u = cl(-p.st); person('athaliah', lerp(COURT.seat - 4, COURT.seat - 26, u), COURT.dais, { face: -1, lean: 0.14 * u, breath: br(now), h1: [28, -56] }); for (let n = 0; n < 3; n++) { const q = mod(now * 0.6 + n / 3); limb([[90 + q * 60, 96 - n * 3], [104 + q * 60, 100 - n * 3]], `rgba(255,236,190,${0.6 * Math.sin(Math.PI * q)})`, 2.4); } } else G.enthroned('athaliah', { breath: br(now), h1: [20, -44], nod: B.set === 'seat6' ? 0.06 : 0 }); if (B.set !== 'hears') for (const [x, f] of [[96, 1], [150, 1]]) guard(x, 242, now, x, { face: f }); }); };
  const corr = ({ now, p, B }) => { const v = cam(p, now); lens(v, 1, () => { inside('#4a4668', '#544f74', '#322f4c', '#221e36'); for (let n = -3; n < 7; n++) { const x = 40 + n * 90, on = 1 - cl(p.out - (n + 0) * 1.0); box(x - 12, 96, 24, 34, '#383454', 4); oil(x, 127, 0.9, now, on); if (on > 0.05) glow(x, 122, 74, 0.45 * on, '255,190,110'); if (n % 2) { box(x + 32, 100, 40, 138, '#2a2540', 3); box(x + 36, 104, 32, 134, '#3a3048'); } } if (p.x > -110) { go('aunt', p.x, B.p.x, 240, now, { lean: 0.12, nod: 0.1, h1: [14, -58], h2: [18, -56] }, 5); } }); };
  const chest = (x, y) => { box(x, y - 30, 70, 30, '#8f5634', 3); box(x - 2, y - 36, 74, 9, '#6d3f27', 2); };
  // ── 殿里的库房 ──
  const store = ({ now, p, B }) => { const v = cam(p, now), T = B.p; lens(v, 1, () => { inside('#bfa078', '#cbae86', '#93744f'); poly([[-30, 40], [6, 40], [150, 262], [60, 262]], 'rgba(255,240,200,.16)'); box(-34, 34, 44, 40, '#8f7050', 3); box(-28, 40, 32, 28, '#cfe6de', 2); crack(118, 142, 1.1);
      box(150, 92, 92, 7, '#7a5236', 1); for (const [x, k, c] of [[166, 0.6], [186, 0.75, '#a8683f'], [208, 0.5], [226, 0.7, '#8a7a4e']]) jar(x, 92, k, c); for (const [x, k, c] of [[-20, 1.4], [24, 1.1, '#a8683f'], [146, 1.35, '#b98a5a'], [196, 1.1], [230, 1.5, '#a8683f']]) jar(x, 238, k, c);
      const kx = p.kx, tk = p.tall;
      if (B.set === 'store') { person('nurse', 262, 240, { face: -1, sit: 1, seat: 24, breath: br(now), h1: [34, -44], h2: [30, -40], lean: 0.15 }); box(248, 216, 34, 24, '#8f5634', 2); }
      if (B.set === 'store3') person('nurse', 262, 240, { face: -1, breath: br(now), nod: 0.2 });
      if (B.set === 'store2') { person('nurse', 300, 240, { face: -1, breath: br(now), lean: 0.08, h1: [15, -80], h2: [30, -38] }); }
      if (B.set === 'store3') boy(kx, 240, tk, now, { face: 1, h1: [25, -98] }); else go('joash', kx, T.kx, 241, now, { k: tk, face: B.set === 'store2' ? 1 : 1, h1: [18, -52] }, 9);
      box(-1600, 32, 3600, 5, '#5d3d28'); const cu = p.cur, cx0 = lerp(352, 214, cu); if (B.set === 'store2') { g.globalAlpha = 1; poly([[cx0, 36], [420, 36], [420, 242], [cx0 - 4 + Math.sin(now) * 2, 242]], 'rgba(79,63,120,.55)'); for (let x = cx0 + 8; x < 420; x += 17) limb([[x, 38], [x - 2 + Math.sin(now + x) * 1.5, 240]], 'rgba(54,42,88,.6)', 3); } else { poly([[352, 36], [430, 36], [430, 242], [348, 242]], '#5f4f8a'); for (let x = 360; x < 430; x += 16) limb([[x, 38], [x - 2, 240]], '#4a3c70', 3); } }); };
  // ── 起誓的屋子：右边一道帘子 ──
  const oath = ({ now, p, B }) => { const v = cam(p, now), T = B.p; lens(v, 1, () => { inside('#8f7a68', '#9b8674', '#6a5648'); for (const x of [-60, 236, 420]) G.column(x, 238, 214, 14, (c) => c); G.lampstand(30, 238, 104, now); glow(300, 170, 150, 0.35 * p.open);
      box(268, 40, 126, 198, '#4a3a34'); box(268, 40, 126, 198, `rgba(255,206,130,${0.35 * p.open})`); crack(372, 120, 0.8, '#3a2a26');
      if (p.open > 0.03) boy(322, 240, 0.62, now, { face: p.back > 0.5 ? 1 : -1, nod: p.back > 0.5 ? 0 : -0.2 });
      const w = lerp(132, 26, p.open); poly([[398 - w, 38], [398, 38], [398, 242], [398 - w - 3, 242]], '#5f4f8a'); for (let n = 1; n < 7; n++) limb([[398 - w + n * w / 7, 40], [398 - w + n * w / 7 - 1, 240]], '#4a3c70', 3); box(258, 32, 146, 7, '#8f5634', 2);
      person('priest', 236, 242, { face: p.open > 0.05 && p.open < 0.95 ? 1 : B.at.startsWith('他把护') || B.at.startsWith('他先') || p.x < -5 ? -1 : -1, breath: br(now), h1: p.vow > 0.3 ? [16, -112] : p.open > 0.05 && p.open < 0.95 ? [34, -84] : B.set === 'oath2' ? [32, -62] : [16, -46] });
      const bow = B.at.startsWith('王出去') ? 1 : 0; for (const [w2, x, i] of [['cap1', 168, 0], ['cap2', 122, 1], ['cap3', 76, 2]]) { const X = x + p.x - (p.x < -5 ? i * 26 : 0); go(w2, X, x + T.x, 242 + i, now, { face: 1, nod: bow ? 0.4 : p.open > 0.5 ? 0.16 : 0, lean: bow ? 0.3 : 0, h1: p.vow > 0.3 ? [16, -112] : bow ? [10, -62] : null }); limb([[X - 8, 200], [X - 14, 226]], '#3f2f28', 5); limb([[X - 7, 198], [X - 6, 194]], '#e0b060', 5); } }); };
  // ── 殿的院子 ──
  const yard = ({ now, p, B }) => { const v = cam(p, now), T = B.p, st = B.set; G.temple(v, now, { time: 'day', doors: 1, smoke: 0.4, sea: 1 }); lens(v, 1, () => { if (p.li > 0.02) above(210, 190, p.li, now);
      const L = [[36, -1], [72, -1], [108, -1], [144, -1], [276, 1], [312, 1], [348, 1], [384, 1]], wide = st === 'yard4' || st === 'yard5';
      for (const [i, [x, e]] of L.entries()) { if (wide && e > 0) { if (i < 6) continue; } const X = lerp(x + e * 260, x, p.in); guard(X, 236 + (i % 2) * 3, now, i, { face: p.in < 0.96 ? -e : -e, k: 0.86, step: p.in < 0.97 && p.in > 0.01 ? now * 6 + i : null }); }
      if (p.ky > 212 || B.p.ky > 212) { const w = moving(p.ky, T.ky), k = lerp(0.62, 1, cl((p.ky - 208) / 32)), kx = 200, py = p.ky; person('priest', 232 + (st === 'yard2' ? 0 : 12), py, { k, face: p.pt > 0.3 ? 1 : -1, breath: br(now), step: w ? now * 5 : null, h1: p.pt > 0.3 ? [38, -80] : st === 'yard2' ? [22, -36] : [16, -46] }); boy(kx + 4, py, 0.62 * k, now, { face: 1, step: w ? now * 6 : null, h1: st === 'yard2' ? [24, -66] : null }, p.on > 0.5 ? 1 : 0); }
      if (p.clap > 0.05) for (const [i, [w, x]] of [['man', -4], ['woman', 60], ['man2', 118], ['elder', 292], ['woman2', 346], ['cap2', 410]].entries()) { if (wide && i > 2) continue; const c = Math.abs(Math.sin(now * 7 + i)) * 6; person(w, x, 262, { face: x < 200 ? 1 : -1, h1: [24 - c * 0.4, -88 - c], h2: [24 + c * 0.4, -86 - c], breath: 0 }); }
      if (p.ax < 630) go('athaliah', p.ax, T.ax, 244, now, { face: -1, h1: p.tear > 0.5 ? [22, -70] : null }); }); };
  return {
    news({ now, p, B }) { const v = cam(p, now); G.court(v, now, { time: 'dusk' }); lens(v, 1, () => { person('athaliah', 256, 240, { face: -1, breath: br(now), h1: [18, -56] }); const w = moving(p.x, B.p.x); if (w) go('servant', p.x, B.p.x, 242, now, { lean: 0.15 }, 8); else G.bowing('servant', p.x, 242, 0.45, { face: 1 }); }); },
    seat, seatN: seat, seat6: seat, hears: seat, corr,
    nursery({ now, p }) { const v = cam(p, now); lens(v, 1, () => { inside('#4f4a6c', '#595478', '#353250', '#242038'); oil(312, 176, 1, now); box(290, 176, 46, 6, '#6d4a3a', 1); for (const q of [296, 326]) box(q, 180, 5, 58, '#573a2e'); glow(300, 160, 150, 0.35); for (const x of [80, 128]) { poly([[x - 20, 214], [x + 20, 214], [x + 15, 238], [x - 15, 238]], '#6d4a3a'); poly([[x - 17, 214], [x + 17, 214], [x + 8, 218], [x - 10, 218]], '#8a86a4'); } // 旁边的两个小床空着
      poly([[212, 212], [262, 212], [254, 238], [220, 238]], '#8f5a3c'); const u = p.up; person('aunt', 192, 241, { face: 1, breath: br(now), lean: lerp(0.45, 0.02, u), nod: 0.3, h1: [lerp(38, 22, u), lerp(-34, -62, u)], h2: [lerp(34, 14, u), lerp(-32, -56, u)] }); baby(lerp(236, 210, u), lerp(208, 178, u), 0.95, lerp(0, -0.4, u)); }); },
    hide({ now, p, s }) { const v = cam(p, now); lens(v, 1, () => { inside('#3f3a5c', '#484368', '#2b2844', '#1d1a30'); const by = p.by; // 门缝下的光
      box(48, 74, 84, 164, '#2a2036', 2); box(56, 82, 68, 156, '#e0a860'); box(56, 82, lerp(12, 68, p.shut), 156, '#5d4038'); for (const q of [104, 158, 208]) box(56, q, lerp(12, 68, p.shut), 5, '#442c2a'); if (p.shut < 0.95) fade(1 - p.shut, () => poly([[60, 238], [124, 238], [240, 300], [40, 300]], 'rgba(255,190,110,.4)'));
      if (p.shut > 0.9) { const u = B7(s, by); fade(u, () => { box(56, 236, 68, 4, '#ffc874'); poly([[56, 240], [124, 240], [180, 262], [30, 262]], 'rgba(255,200,116,.4)'); }); const fx = lerp(40, 140, cl((s - 1.5) / 4)); if (by > 0.05 && u > 0.2) for (const q of [0, 9]) box(Math.min(118, Math.max(56, fx + q)), 236, 5, 4, '#2a2036'); }
      box(300, 168, 110, 7, '#6d4a3a', 1); for (const [x, y, w, c] of [[306, 150, 92, '#7a86a8'], [310, 136, 84, '#a87a6a'], [308, 122, 88, '#8a9a7a'], [230, 226, 120, '#8f86a8'], [236, 214, 108, '#b08a7a']]) box(x, y, w, 15, c, 6);
      person('nurse', 268, 222, { face: -1, sit: 1, seat: 8, legs: 'cross', breath: br(now), nod: 0.35, h1: [20, -34], h2: [14, -28] }); baby(256, 190, 0.86, 2.75); if (p.shut < 0.7) person('aunt', 158, 240, { face: 1, h1: [32, -62], breath: br(now) }); else person('aunt', 158, 240, { face: -1, h1: [22, -72], h2: [26, -58], breath: br(now), lean: 0.06 }); glow(262, 180, 70, 0.14, '190,200,255'); }); },
    toTemple({ now, p, B }) { const v = cam(p, now); G.temple(v, now, { time: 'night', doors: 0.4, smoke: 0.2, light: 0.6 }); lens(v, 1, () => { go('aunt', p.x, B.p.x, 246, now, { h1: [22, -60], h2: [14, -54], nod: 0.12 }); baby(p.x + 17, 184, 0.9, -0.4); go('nurse', p.x - 48, B.p.x - 48, 248, now + 1, { h1: [14, -50] }); oil(p.x - 32, 194, 0.7, now); }); },
    store, store2: store, store3: store,
    both({ now, p }) { const v = cam(p, now); G.temple(v, now, { time: 'dusk', doors: 0.1, smoke: 0.3 }); lens(v, 0.8, () => { const t = G.tone('dusk'); box(404, 66, 190, 180, t('#d8c39c')); box(590, 110, 110, 136, t('#c4ac84')); box(396, 58, 206, 11, t('#8f5634')); G.merlons(404, 596, 58, 1, t('#d8c39c')); for (const [x, y] of [[424, 176], [556, 176], [612, 134], [656, 134]]) box(x, y, 20, 28, t('#5a4334'), 2); box(476, 170, 44, 76, t('#6d3f27'), 2); box(462, 88, 72, 66, t('#bfa67c'), 3); box(468, 94, 60, 58, '#ffcf82', 2); glow(498, 122, 84, 0.45); g.save(); g.beginPath(); g.rect(468, 70, 60, 82); g.clip(); person('athaliah', 498, 206, { k: 0.94, face: -1, breath: br(now), nod: 0.1 }); g.restore(); box(458, 150, 80, 7, t('#8f5634'), 1); }); lens(v, 1, () => { box(-1600, 262, 3600, 900, G.tone('dusk')('#c9b487')); }); },
    oath, oath2: oath,
    plan({ now, p }) { const v = cam(p, now); lens(v, 1, () => { box(-1600, -900, 3600, 2200, '#8a5a3a'); for (let n = -8; n < 14; n++) limb([[-1600, 20 + n * 34], [2000, 20 + n * 34]], '#7a4d30', 2); glow(330, 60, 260, 0.35); box(76, 96, 250, 146, '#d9c8a0', 4); box(170, 110, 72, 116, '#c4b084', 3); limb([[206, 226], [206, 240]], '#8a7450', 5); box(86, 120, 54, 80, '#c4b084', 3); limb([[140, 160], [152, 160]], '#8a7450', 5);
      const st = (x, y, c, r = 6) => { oval(x, y + 2, r, r * 0.8, 'rgba(60,40,30,.35)'); oval(x, y, r, r * 0.84, c); }, R0 = [[92, 132], [112, 150], [96, 176], [148, 152], [148, 170], [124, 186], [196, 236], [216, 236], [156, 160]];
      R0.forEach(([x, y], i) => { const u = cl(p.n - i); if (u > 0.02) fade(u, () => st(x, y - (1 - u) * 14, '#5a5f70')); }); for (let n = 0; n < 9; n++) { const a = n * 0.698, r = lerp(90, 25, p.ring); fade(cl(p.ring * 3), () => st(206 + Math.cos(a) * r, 168 + Math.sin(a) * r, '#4f6a86', 5.4)); } st(206, 168, '#f6e6b8', 6.4); glow(206, 168, 26, 0.4);
      const hx = lerp(250, 238, p.ring) + Math.sin(now) * 1.5, hy = 196 + Math.sin(now * 1.4) * 2; limb([[380, 330], [hx + 16, hy + 14]], '#efe8d6', 30); limb([[hx + 24, hy + 22], [hx + 14, hy + 12]], '#e8cf9a', 26); oval(hx + 6, hy + 5, 13, 11, '#a56d47', 0.6); limb([[hx, hy], [hx - 12, hy - 8]], '#a56d47', 6.4); limb([[hx + 2, hy + 8], [hx - 10, hy + 2]], '#a56d47', 6); }); },
    arrive({ now, p, B }) { const v = cam(p, now); G.temple(v, now, { time: 'dawn', doors: 0, smoke: 0.2 }); lens(v, 1, () => { const w = moving(p.x * 200, B.p.x * 200); for (let n = 0; n < 5; n++) { const x = lerp(-320, -10, p.x) + n * 38; guard(x, 244 + (n % 2) * 4, now, n, { face: 1, k: 0.92, sh: 0, step: w ? now * 6 + n : null }); guard(lerp(720, 420, p.x) - n * 38, 244 + (n % 2) * 4, now, n + 3, { face: -1, k: 0.92, sh: 0, step: w ? now * 6 + n + 2 : null }); } }); },
    arms({ now, p, s }) { const v = cam(p, now); lens(v, 1, () => { inside('#7a6658', '#857062', '#584640'); poly([[60, 18], [120, 18], [250, 262], [130, 262]], 'rgba(255,236,190,.13)'); for (let n = 0; n < 7; n++) { spear(256 + n * 22, 236, 142); } box(244, 130, 160, 7, '#6d3f27', 1); box(244, 206, 160, 7, '#6d3f27', 1); for (let n = 0; n < 4; n++) shield(266 + n * 36, 176, 1.05); for (let n = 0; n < 3; n++) shield(284 + n * 36, 84, 1.05); const u = mod(now / 3.4), X = lerp(210, 168, cl(u * 2)); person('priest', 226, 241, { face: -1, breath: br(now), h1: [226 - X + 2, -60], h2: [226 - X - 4, -54] }); shield(X, 182, 1.05); person('cap1', 140, 242, { face: 1, breath: br(now, 1), h1: [lerp(24, 30, cl(u * 2)), -60], h2: [24, -52] }); guard(92, 243, now, 2, { face: 1, sh: 0 }); guard(46, 243, now, 3, { face: 1 }); for (let n = 0; n < 8; n++) oval(140 + RN[n] * 160 + Math.sin(now * 0.4 + n) * 8, 60 + mod(RN[n + 9] + now * 0.02) * 150, 1.4, 1.4, 'rgba(255,240,200,.5)'); }); },
    yard, yard2: yard, yard3: yard, yard4: yard, yard5: yard, vow: yard,
    butts({ now, p, s }) { const v = cam(p, now); G.temple(v, now, { time: 'day', doors: 0.2, smoke: 0.3 }); lens(v, 1, () => { for (let n = 0; n < 9; n++) { const x = 20 + n * 48; guard(x, 244, now, n, { face: 1, sh: n % 2 }); const u = mod(now * 0.5 - n * 0.06); if (u < 0.3) limb([[x + 13, 248], [x + 25, 248]], `rgba(255,250,230,${1 - u / 0.3})`, 2); } }); },
    close({ now, p, s, B }) { const v = cam(p, now); G.temple(v, now, { time: 'day', doors: 1, smoke: 0.4 }); lens(v, 1, () => { const c = p.cr; person('priest', 236, 246, { face: -1, breath: br(now), lean: 0.1, nod: 0.24, h1: p.oil > 0.05 ? [lerp(34, 27, p.oil), lerp(-76, -98, p.oil)] : [lerp(20, 30, c), lerp(-100, -74, c)], h2: p.sc > 0.05 ? [30, -56] : [lerp(18, 26, c), lerp(-98, -70, c)] }); person('joashking', 196, 246, { k: 0.66, face: 1, breath: br(now), nod: 0.04, h1: p.sc > 0.1 ? [22, -66] : null, h2: p.sc > 0.1 ? [16, -62] : null }); bigcrown(lerp(212, 198, c), lerp(150, 176, c), 0.72, 0.16 + 0.05 * Math.sin(now * 1.4)); if (p.sc > 0.05) fade(p.sc * 2, () => G.scroll(213, 201, 0.42, 0.15, 0.3)); if (p.oil > 0.5) { put(209, 148, 0.9, () => { poly([[-5, -7], [7, -5], [9, 3], [-3, 4]], '#e6d3a8'); poly([[-5, -7], [-12, -1], [-3, 4]], '#c9b07a'); }); limb([[199, 149], [198, 166]], '#ffd678', 2.4); glow(198, 172, 28, 0.35, '255,220,140'); } }); },
    face({ now, p }) { const v = cam(p, now); G.temple(v, now, { time: 'day', doors: 1, smoke: 0.4 }); lens(v, 1, () => { for (const [i, x] of [120, 158, 246, 284].entries()) guard(x, 242, now, i, { face: x < 200 ? 1 : -1 }); boy(200, 246, 0.7, now, { face: 1, nod: -0.05, h1: [20, -64], h2: [14, -60] }, 1); G.scroll(214, 201, 0.42, 0.15, 0.3); }); lens(v, 1.3, () => { for (let n = 0; n < 7; n++) { const c = Math.abs(Math.sin(now * 7 + n)) * 7, x = 74 + n * 42; if (n === 3) continue; limb([[x, 270], [x + 3, 232 - c]], ['#8a9a8f', '#c9b48a', '#a86a7a'][n % 3], 8); oval(x + 3, 228 - c, 5, 5, '#a26a44'); } }); },
    tear({ now, p }) { const v = cam(p, now); G.temple(v, now, { time: 'day', doors: 1, smoke: 0.4 }); lens(v, 1, () => { const t = p.t, d = t * 15; person('athaliah', 206, 246, { face: -1, breath: br(now), lean: -0.06 * t, nod: -0.12 * t, h1: [lerp(8, 27, t), -66], h2: [lerp(4, -17, t), -66] }); if (t > 0.05) { poly([[204 - d * 0.5, 172], [206 + d * 0.5, 172], [206, lerp(176, 214, t)]], '#e9dcc4'); poly([[204 - d * 0.5, 172], [198 - d, 176], [203, lerp(178, 208, t)]], '#a8478a'); poly([[206 + d * 0.5, 172], [214 + d * 0.6, 176], [208, lerp(178, 208, t)]], '#682254'); } }); },
    path({ now, p, B }) { const v = cam(p, now); G.temple(v, now, { time: 'day', doors: 0.3, smoke: 0.3, sea: 0 }); lens(v, 1, () => { for (let n = 0; n < 9; n++) guard(-40 + n * 56, 226, now, n, { face: n % 2 ? -1 : 1, k: 0.86, sh: n % 2 }); go('athaliah', p.x, B.p.x, 246, now, { nod: 0.15 }, 4); }); },
    baal({ now, p, s }) { const v = cam(p, now); S.sky('dusk', v, now, { sun: [330, 110, 17], hills: ['#7f4d68', '#64405f'], y: 196 }); lens(v, 1, () => { const t = G.tone('dusk'), f = p.f; S.flat(228, t('#c2a878')); for (const x of [60, 340]) { box(x - 16, lerp(80, 170, x < 200 ? f : f * 0.4), 32, 160, t('#cdb794')); } poly([[-10, 238], [30, 190], [70, 206], [90, 238]], t('#a8947a')); put(208, 236, 1, () => { box(-26, -26, 52, 26, t('#bfa67c'), 2); }); put(208, 210, 1, () => { box(-12, -88, 24, 88, t('#8a7a78'), 8); oval(0, -92, 13, 13, t('#8a7a78')); poly([[-14, -98], [0, -118], [14, -98]], t('#a8946a')); }, f * 1.5); for (let n = 0; n < 16; n++) S.rock(110 + RN[n] * 210, 240 + RN[n + 20] * 20, 0.2 + 0.4 * RN[n + 40] * f, t('#b5a083'), t('#8f7c64')); for (const [w, x, fc, i] of [['man', 126, 1, 0], ['man2', 300, -1, 1], ['cap3', 360, -1, 2]]) person(w, x, 248, { face: fc, breath: br(now, i), lean: 0.12, h1: [34, -66 + Math.sin(now * 3 + i) * 5], h2: [30, -58 + Math.sin(now * 3 + i) * 5] }); limb([[158, 184], [206, lerp(130, 196, f)]], '#c9a878', 2); for (let n = 0; n < 9; n++) { const u = mod(now * 0.22 + n / 9); oval(160 + RN[n] * 140, 236 - u * 50, 18 + u * 24, 9 + u * 12, `rgba(240,200,160,${0.32 * f * (1 - u)})`); } }); },
    walk({ now, p }) { const v = cam(p, now); G.temple(v, now, { time: 'day', doors: 1, smoke: 0.4 }); lens(v, 1, () => { for (const [i, x] of [96, 148, 250, 302].entries()) guard(x, 238, now, i, { face: 1, step: now * 4.5 + i, k: 0.95 }); boy(200, 246, 0.64, now, { face: 1, step: now * 5.4 }, 1); for (const [i, x] of [70, 330].entries()) guard(x, 256, now, i + 5, { face: 1, step: now * 4.5 + i + 2 }); }); },
    front({ now, p, B }) { const v = cam(p, now); G.front(v, now, { time: 'day', open: 1 }); lens(v, 1, () => { const w = moving(p.x, B.p.x), st = (n) => (w ? now * 5 + n : null); for (const x of [-60, 60]) guard(p.x + x, 244, now, x, { face: 1, step: st(x), k: 0.95 }); person('priest', p.x + 104, 246, { face: 1, step: st(2), breath: br(now) }); boy(p.x, 250, 0.64, now, { face: 1, step: st(3) }, 1); for (const [i, [q, x]] of [['woman', 356], ['man2', 392], ['elder', -40]].entries()) person(q, x, 252, { face: x > 200 ? -1 : 1, h1: [16, -110 + Math.sin(now * 5 + i) * 4], breath: 0 }); }); },
    throne({ now, p }) { const v = cam(p, now); G.court(v, now, { time: 'day' }); lens(v, 1, () => { person('priest', 252, 240, { face: 1, breath: br(now), k: 0.98 }); for (const x of [60, 120]) guard(x, 242, now, x, { face: 1 }); perched('joashking', 326, 158, now, { h1: [18, -38], h2: [12, -36] }); bigcrown(327, 121, 0.6, -0.16); }); },
    quiet({ now, p }) { const v = cam(p, now); G.roof(v, now, { time: 'night', lit: 0.35, wall: 1 }); lens(v, 1, () => { person('kguard', 300, 240, { face: -1, breath: br(now), h1: [19, -58] }); spear(281, 240, 112); }); },
    bed({ now, p, s }) { const v = cam(p, now); G.chamber(v, now, { time: 'night' }); lens(v, 1, () => { if (p.lie < 0.5) { perched('joash', 270, 198, now, { h1: [27, -62 + Math.sin(now * 2.4) * 5], nod: -0.08 }); person('nurse', 196, 241, { face: 1, breath: br(now), sit: 1, seat: 24, nod: -0.04 }); G.stool(196, 241); } else { put(290, 196, 1, () => { oval(56, -6, 7, 6.6, '#b57c55'); poly([[52, -12], [60, -13.4], [65, -8], [63, 0], [58, -4]], '#2a1a18'); }); poly([[262, 200], [270, 186], [330, 184], [342, 194], [342, 206], [262, 206]], '#7f9fc4'); limb([[264, 203], [342, 203]], '#f0b451', 2); G.crown(368, 184, 0.62); person('aunt', 222, 241, { face: 1, breath: br(now), lean: 0.1, nod: 0.25, h1: [34, -52] }); } }); },
    crack({ now, p }) { const v = cam(p, now); lens(v, 1, () => { box(-1600, -900, 3600, 1136, '#6f6a86'); for (let r = 0; r < 9; r++) for (let n = -8; n < 16; n++) if (RN[(r * 23 + n + 40) % 500] > 0.35) box(n * 66 + (r % 2) * 32 - 20, -60 + r * 33, 58, 26, '#7a7592', 3); box(-1600, 236, 3600, 1100, '#3f3b58'); poly([[90, -200], [240, -200], [330, 236], [180, 236]], 'rgba(200,215,255,.16)'); crack(206, 132, 1.9, '#2f2b46'); crack(330, 170, 1.1, '#3a3654'); crack(70, 90, 1, '#3a3654'); jar(120, 240, 1.2, '#8a6a6a'); jar(300, 240, 0.9, '#7a5f68'); }); },
  };
};
/** 门缝下的光：来了，停一下，走了 */
const B7 = (s, on) => (on < 0.05 ? 0 : cl(s / 1.2) * (1 - cl((s - 5.4) / 1.4)));
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
