// 《列王纪上》第 22 章，「讲成故事」的写法：一个只想听好话的王，一个不肯改口的先知，和一支没有瞄准谁的箭。
// 布景在 kings-stage.js（撒马利亚的宫、葡萄园、山坡、村街）和 david-stage.js（城门、王宫门口）。p 里的 cx、cy、z 是镜头；m 是正在演哪一段，直接换；x、t 会慢慢走到那个数。
// 名字后面带 Late 的是同一个地方过了很久再回来。上帝和天上的侍从只画光；受伤和死只画甲缝里的箭、斜下去的太阳、空了的位子。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { IVORY, KINGS_FOLK, kingsStage } from './kings-stage.js';

const START = {
  city: { cx: 230, cy: 96, z: 0.72 },
  hall: { cx: 210, cy: 140, z: 0.85, x: 0, t: 0 },
  gate: { cx: 200, cy: 130, z: 0.8, x: 0, t: 0 },
  lane: { cx: 60, cy: 150, z: 1, x: 0 },
  flock: { cx: 200, cy: 130, z: 0.8 },
  heaven: { cx: 200, cy: 110, z: 0.9, t: 0 },
  still: { cx: 240, cy: 140, z: 1.3 },
  cell: { cx: 200, cy: 140, z: 1.2, t: 0 },
  march: { cx: 120, cy: 150, z: 0.9, x: 0 },
  tent: { cx: 200, cy: 140, z: 1, t: 0 },
  camp: { cx: 140, cy: 150, z: 1.2, x: 0 },
  aram: { cx: 200, cy: 140, z: 0.85 },
  battle: { cx: 200, cy: 130, z: 0.75, x: 0 },
  archer: { cx: 200, cy: 150, z: 1.1, t: 0 },
  flight: { cx: 60, cy: 90, z: 1, x: 0 },
  seam: { cx: 170, cy: 120, z: 0.95, t: 0 },
  car: { cx: 220, cy: 160, z: 1.3, t: 0 },
  home: { cx: 200, cy: 130, z: 0.75, x: 0 },
  bier: { cx: 120, cy: 150, z: 1, x: 0 },
  pool: { cx: 200, cy: 150, z: 0.95 },
  vines: { cx: 160, cy: 150, z: 1.1 },
  cellLate: { cx: 230, cy: 120, z: 1.1, t: 1 },
  hallLate: { cx: 300, cy: 130, z: 1.7, x: 1, t: 1 },
  south: { cx: 130, cy: 150, z: 0.9, x: 0 },
  shrine: { cx: 200, cy: 150, z: 0.85 },
  ships: { cx: 200, cy: 130, z: 0.8, t: 0 },
  shore: { cx: 200, cy: 150, z: 1.1 },
  throne: { cx: 260, cy: 140, z: 1, t: 0 },
  lattice: { cx: 200, cy: 138, z: 0.9, t: 0 },
};
export const BEATS = chain(START, [
  ['三年没有打仗了', 'city', 7, { cx: 230, cy: 128, z: 0.98 }],
  ['来见以色列王亚哈', 'hall', 7, { m: 0, cx: 214, cy: 168, z: 1.2 }],
  ['把一只杯子推到桌子那一头', 'hall', 8, { m: 1, t: 1, cx: 216, cy: 186, z: 1.42 }],
  ['他转过头去看约沙法', 'hall', 6, { m: 2, cx: 300, cy: 188, z: 2.1 }],
  ['我的马跟你的马一样', 'hall', 7, { m: 3, cx: 126, cy: 188, z: 2.2 }],
  ['叫来了四百个先知', 'hall', 8, { m: 4, x: 1, cx: -40, cy: 174, z: 1.05 }],
  ['四百个人一起回答', 'hall', 7, { m: 5, x: 1, cx: 70, cy: 170, z: 0.78 }],
  ['约沙法没有笑', 'hall', 7, { m: 6, cx: 40, cy: 190, z: 1.7 }],
  ['亚哈的脸沉了下来', 'hall', 7, { m: 7, cx: 322, cy: 180, z: 2.7 }],
  ['打谷的空场', 'gate', 7, { m: 0, cx: 210, cy: 142, z: 1 }],
  ['他举起角，朝前一顶', 'gate', 7, { m: 1, cx: 176, cy: 176, z: 1.8 }],
  ['后面几百个人跟着喊', 'gate', 7, { m: 1, cx: -40, cy: 176, z: 1.05 }],
  ['喊声隔着几条街', 'lane', 8, { x: 0.6, cx: 170, cy: 150, z: 1.25 }],
  ['没有停下脚步', 'lane', 7, { x: 1, cx: 262, cy: 156, z: 2.1 }],
  ['人群让开一条路', 'gate', 7, { m: 2, x: 1, cx: 200, cy: 166, z: 1.25 }],
  ['他往前探过身子', 'gate', 7, { m: 3, t: 1, cx: 286, cy: 168, z: 2.3 }],
  ['像没有牧人的羊群', 'flock', 8, { cx: 200, cy: 162, z: 1.05 }],
  ['这些人没有主人；让他们', 'flock', 7, { cx: 196, cy: 226, z: 2.3 }],
  ['亚哈转过头去对约沙法', 'gate', 7, { m: 4, x: 1, cx: 320, cy: 166, z: 1.9 }],
  ['米该雅还没有说完', 'heaven', 8, { m: 0, cx: 200, cy: 132, z: 1 }],
  ['有一个灵走了出来', 'heaven', 8, { m: 1, t: 1, cx: 200, cy: 150, z: 1.1 }],
  ['四百个人，你看我', 'gate', 7, { m: 5, x: 1, cx: -30, cy: 184, z: 1.3 }],
  ['把话说到了底', 'gate', 7, { m: 5, x: 1, cx: 238, cy: 166, z: 1.55 }],
  ['车和马还停在城里', 'still', 6, { cx: 190, cy: 160, z: 1 }],
  ['西底家冲上前', 'gate', 6, { m: 6, x: 1, t: 1, cx: 200, cy: 166, z: 1.9 }],
  ['亚哈挥了挥手', 'gate', 7, { m: 7, x: 1, cx: 292, cy: 162, z: 1.8 }],
  ['兵抓住了他的胳膊', 'gate', 8, { m: 8, x: 0, cx: 120, cy: 168, z: 1.45 }],
  ['牢门关上了', 'cell', 9, { t: 1, cx: 200, cy: 160, z: 1.15 }],
  ['上到基列的拉末去了', 'march', 8, { x: 1, cx: 220, cy: 146, z: 0.8 }],
  ['他把王冠摘了下来', 'tent', 8, { m: 0, t: 1, cx: 172, cy: 150, z: 1.9 }],
  ['我要改了装去打仗', 'tent', 7, { m: 1, cx: 220, cy: 150, z: 1.3 }],
  ['他套上一身普通的甲', 'camp', 8, { x: 1, cx: 230, cy: 156, z: 1.4 }],
  ['三十二个战车长官叫到跟前', 'aram', 7, { cx: 216, cy: 158, z: 1.05 }],
  ['两军撞到一起', 'battle', 7, { m: 0, cx: 200, cy: 158, z: 0.95 }],
  ['他们掉过车头', 'battle', 6, { m: 1, x: 0.5, cx: 190, cy: 176, z: 1 }],
  ['约沙法大声呼喊', 'battle', 6, { m: 1, x: 1, cx: 278, cy: 186, z: 1.6 }],
  ['勒住了马。认错人了', 'battle', 7, { m: 2, x: 1, cx: 150, cy: 176, z: 1.25 }],
  ['旁边还有一辆普通的车', 'battle', 7, { m: 3, x: 1, cx: 222, cy: 184, z: 1.6 }],
  ['有一个兵。他抽出', 'archer', 7, { m: 0, cx: 196, cy: 168, z: 1.5 }],
  ['他没有认出谁', 'archer', 7, { m: 1, t: 1, cx: 214, cy: 156, z: 2 }],
  ['它飞过盾牌', 'flight', 7, { x: 1, cx: 330, cy: 118, z: 1.15 }],
  ['只有接缝的地方盖不严', 'seam', 7, { t: 1, cx: 200, cy: 138, z: 1.35 }],
  ['亚哈低下头', 'car', 7, { m: 0, cx: 244, cy: 170, z: 2.3 }],
  ['仗越打越凶', 'car', 7, { m: 2, cx: 200, cy: 164, z: 1.05 }],
  ['太阳一点一点往下走', 'car', 9, { m: 3, t: 1, cx: 196, cy: 156, z: 1.25 }],
  ['一个喊声从军营', 'home', 7, { m: 0, cx: 200, cy: 150, z: 0.9 }],
  ['兵放下盾牌', 'home', 9, { m: 1, x: 1, cx: 200, cy: 164, z: 1.15 }],
  ['他是回来了，可是', 'bier', 8, { x: 1, cx: 206, cy: 146, z: 1.05 }],
  ['一桶水一桶水地冲', 'pool', 8, { cx: 160, cy: 186, z: 1.4 }],
  ['从前他占了拿伯', 'vines', 7, { cx: 176, cy: 160, z: 1.5 }],
  ['牢里的米该雅', 'cellLate', 7, { cx: 180, cy: 160, z: 1.5 }],
  ['用象牙装饰的宫', 'hallLate', 9, { m: 9, cx: 246, cy: 180, z: 1.3 }],
  ['约沙法活着回了南边', 'south', 8, { x: 1, cx: 200, cy: 150, z: 1.05 }],
  ['走远洋的大船', 'ships', 9, { t: 1, cx: 200, cy: 150, z: 1.05 }],
  ['亚哈的儿子也来约他', 'shore', 7, { m: 0, cx: 200, cy: 164, z: 1.6 }],
  ['现在，约沙法不愿意', 'shore', 6, { m: 1, cx: 164, cy: 166, z: 2.2 }],
  ['坐在父亲的王座上', 'throne', 8, { t: 1, cx: 292, cy: 152, z: 1.7 }],
]);

const Q = (base, more) => ({ ...FOLK[base], ...more });
const sets = (K) => {
  const S = bibleStage(K, {
    ...KINGS_FOLK,
    micaiah: Q('man', { skin: '#a26a44', hair: '#5a4636', beard: '#5a4636', cloth: '#e3d3a8', top: '#e3d3a8', shade: '#bda97a', sash: '#7a5a3a' }),
    zedekiah: Q('man', { hair: '#241a1a', beard: '#241a1a', cloth: '#c06a34', top: '#c06a34', shade: '#944e24', sash: '#3f4650', turban: '#7a3a24' }),
    ahabplain: Q('ahab', { crown: 0, top: '#8a6a4a', cloth: '#7a5a40', shade: '#5c432f', sash: '#4a3a30', edge: '#a8875a', armour: 1, gown: 0 }), // 改了装：同一张脸，没有王冠王袍
    ahabbare: Q('ahab', { crown: 0 }), // 王袍还穿着，王冠摘了
    ahaziah: Q('ahab', { skin: '#a56b45', beard: undefined, cloth: '#8f3f6a', top: '#8f3f6a', shade: '#6d2e50' }),
    aramcaptain: Q('soldier', { cloth: '#a85a2c', top: '#a85a2c', shade: '#80421e', sash: '#3f8f8a', turban: '#e0c890', beard: '#17131a', armour: 1 }),
    archer: Q('soldier', { cloth: '#a85a2c', top: '#a85a2c', shade: '#80421e', sash: '#3f8f8a', turban: '#8a5a34', beard: '#17131a' }),
    driver: Q('servant', { top: '#a89272', cloth: '#a89272', shade: '#86725a' }),
  });
  const G = kingsStage(S), { g } = K;
  const { poly, limb, box, oval, glow, fade, put, wash, lens, person, cam, sky, flat, ridge, above, soldier, dust, rock } = S;
  const COL = ['#a89272', '#c2ad84', '#8a7a68', '#b59a8a', '#97886e', '#c9b9a0'], HAIR = ['#3a2a22', '#5a4636', '#241a1a', '#8a8078'], SKIN = ['#a26a44', '#94603d', '#b07850'];

  /** 一个小人影（先知、百姓）：dir 脸朝哪；up 手举多高 0–1 */
  const small = (x, y, k, n, dir = 1, up = 0, now = 0, cs = COL) => put(x, y - (up ? Math.abs(Math.sin(now * 4 + n)) * 2 * up : 0), k, () => { const c = cs[n % cs.length]; poly([[-9, 0], [-6, -36], [6, -36], [10, 0]], c); poly([[-9, 0], [-6, -36], [-1, -36], [-3, 0]], 'rgba(50,30,20,.16)'); if (up) for (const e of [-1, 1]) limb([[e * 5, -33], [e * 9 + 3, -42 - 12 * up], [e * 7 + 5, -50 - 10 * up]], e > 0 ? c : 'rgba(110,86,64,1)', 4.4); limb([[-7, -20], [8, -20]], 'rgba(90,60,40,.7)', 2); oval(0, -43, 7, 7.8, HAIR[n % 4]); oval(2.4, -42, 5.4, 6.6, SKIN[n % 3]); poly([[-1, -40], [7, -41], [5, -33], [1, -33]], HAIR[n % 4]); }, 0, dir);
  /** 四百个先知：从 x 往左排开 */
  const prophets = (x, y, now, { up = 0, look = 0, cols = 15, walk = 0 } = {}) => { for (let r = 0; r < 4; r++) for (let n = 0; n < cols; n++) { const i = r * 17 + n; small(x - n * 27 - (r % 2) * 13 + RN[i] * 6, y - 14 + r * 9 + (walk ? -Math.abs(Math.sin(now * 5 + i)) * 2 : 0), 1 + r * 0.05, i, look ? (RN[i + 90] > 0.5 ? 1 : -1) : 1, up * (RN[i + 30] > 0.25 ? 1 : 0), now); } };
  const crown = (x, y, k, rot = 0) => G.crown(x, y, k, rot);
  /** 箭，箭头在 (x, y)，朝 rot 飞，长 w */
  const arrow = (x, y, w, rot = 0, k = 1) => put(x, y, k, () => { limb([[-w, 0], [-6, 0]], '#e6c88e', 2.2); poly([[-9, -3.6], [2, 0], [-9, 3.6]], '#dfe6ea'); for (const q of [0, 5, 10]) for (const e of [-1, 1]) limb([[-w + q + 3, 0], [-w + q - 2, e * 4.4]], e < 0 ? '#f3ead6' : '#c2583c', 1.8); }, rot);
  /** 铁角，一对，根部在 (x, y)，朝 dir */
  const horns = (x, y, k = 1, dir = 1, rot = 0) => put(x, y, k, () => { for (const [o, c, d] of [[-7, '#3f4750', '#6d7884'], [3, '#59636e', '#aeb9c4']]) { g.beginPath(); g.moveTo(-4 + o, 5); g.quadraticCurveTo(16 + o, 4, 27 + o, -20); g.quadraticCurveTo(8 + o, -10, -6 + o, -6); g.closePath(); g.fillStyle = c; g.fill(); limb([[1 + o, -4], [15 + o, -9], [23 + o, -16]], d, 1.6); } box(-13, -7, 10, 14, '#7a4a2c', 3); }, rot, dir);

  // ── 宫里那张桌子 ──
  function hall({ now, p, B, s }) {
    const v = cam(p, now), m = B.p.m, late = m === 9; G.ivory(v, now, { time: late ? 'dusk' : 'day', seat: 'none' });
    lens(v, 1, () => {
      const br = Math.sin(now * 1.4) * 0.5;
      if (m >= 4 && m < 9) prophets(lerp(-260, 26, p.x), 242, now, { up: m === 5 ? 1 : 0, walk: m === 4 && p.x < 0.97 });
      G.stool(92, 242); G.stool(338, 242);
      if (!late) person('jehoshaphat', 92, 242, { face: m === 5 || m === 6 ? -1 : 1, sit: 1, seat: 26, breath: br, nod: m === 1 ? 0.18 : m === 6 ? 0.12 : 0, h1: m === 3 ? [36, -62 + Math.sin(now * 2) * 2] : m === 5 || m === 6 ? undefined : [30, -42] });
      const f = m === 1 ? p.t : m === 0 ? 0 : 1, cx = lerp(292, 148, f);
      if (late) person('ahaziah', 338, 242, { face: -1, sit: 1, seat: 26, lean: 0.12, nod: 0.12, h1: [32, -42], h2: [26, -41] });
      else person('ahab', 338, 242, { face: m === 8 ? 1 : -1, sit: 1, seat: 26, breath: br, lean: m === 1 ? 0.55 * Math.sin(Math.PI * cl(f * 0.8 + 0.1)) : m === 5 ? -0.16 : m === 7 ? 0.2 : 0.02, nod: m === 7 ? 0.32 : 0, h1: m === 1 ? [cl(338 - cx - 8, 34, 62), -44] : m === 2 ? [34, -58] : m === 7 ? [22, -42] : m === 8 ? [30, -76 + Math.sin(now * 5) * 5] : [30, -42] });
      G.table(120, 244, 190, { food: 0 }); for (const [x, c] of [[196, '#d99a4a'], [252, '#a8703c']]) { oval(x, 205, 17, 3.4, '#f0e2c0'); for (const u of [-7, 1, 8]) oval(x + u, 201, 5.4, 3.8, c); } S.jar(226, 207, 0.62, '#b8633a'); G.cup(cx, 206, 1.25); if (!late) G.cup(130, 206, 1.05);
      if (m === 8) person('courtier', lerp(470, 402, ramp(s, 0, 2)), 244, { face: -1, nod: 0.14, step: s < 2 ? now * 6 : null });
    });
  }

  // ── 城门口的打谷场 ──
  function gate({ now, p, B, s }) {
    const v = cam(p, now), m = B.p.m, br = Math.sin(now * 1.4) * 0.5; G.gate(v, now, { time: 'day', inside: 1 });
    lens(v, 1, () => {
      for (let n = 0; n < 34; n++) small(-420 + n * 25 + RN[n] * 8, 94, 0.62, n + 3, n < 25 ? 1 : -1, m === 1 && n % 3 === 0 ? 1 : 0, now, ['#5f7f9a', '#a86a7a', '#c98a4a', '#6f8a5a', '#8a5f8f', '#d8c9a8']); box(-1600, 92, 3600, 9, '#e0cfa8'); // 城墙上看热闹的人
      oval(210, 256, 300, 20, '#e6cf98'); for (let n = 0; n < 60; n++) { const x = -60 + RN[n] * 540, y = 244 + RN[n + 60] * 26; limb([[x, y], [x + 8, y - 2 + RN[n + 9] * 4]], '#c9a558', 1.4); }
      prophets(m >= 2 && m !== 5 ? 60 : 84, 240, now, { up: m === 1 ? 1 : 0, look: m === 5 });
      box(262, 236, 140, 9, '#c4ac84', 1); box(266, 230, 132, 8, '#e6d6b4', 1); limb([[266, 230], [398, 230]], '#f0b451', 2); G.throne(300, 230); G.throne(364, 230);
      person('jehoshaphat', 364, 230, { face: -1, sit: 1, seat: 32, breath: br, nod: m === 3 || m === 4 ? 0.12 : 0 });
      person('ahab', 300, 230, { face: m === 4 ? 1 : -1, sit: 1, seat: 32, breath: br, lean: m === 3 ? 0.42 * p.t : m === 4 ? 0.05 : -0.04, nod: m === 5 ? 0.16 : 0, h1: m === 3 ? [36, -50] : m === 4 ? [28, -66] : m === 7 ? [36, -72 + Math.sin(now * 5) * 6] : undefined });
      if (m === 0) person('zedekiah', 150, 246, { h1: [22, -72 + Math.sin(now * 3) * 4], h2: [26, -64] });
      if (m === 1) { const j = Math.max(0, Math.sin(now * 3.4)) * 12; person('zedekiah', 158 + j, 248, { lean: 0.24, h1: [36, -66], h2: [30, -60] }); horns(196 + j, 181, 1.15, 1, 0.1); }
      if (m >= 2 && m <= 5) { const x = m === 2 ? lerp(70, 196, p.x) : 196; person('micaiah', x, 248, { step: m === 2 && p.x < 0.98 ? x * 0.13 : null, breath: br, h1: m === 5 ? [35, -70] : undefined, nod: m === 2 ? 0.04 : -0.06 }); }
      if (m >= 2 && m <= 5) { person('zedekiah', 98, 246, { nod: m === 5 ? 0.2 : 0 }); horns(104, 204, 0.8, 1, 0.9); if (p.x > 0.7) person('courtier', 146, 244, { nod: 0.1 }); }
      if (m === 6) { const t = ramp(p.t, 0.2, 0.7); person('micaiah', 186, 248, { lean: -0.16 * t, nod: -0.34 * t }); person('zedekiah', lerp(262, 226, t), 248, { face: -1, lean: 0.2, h1: [lerp(8, 33, t), lerp(-86, -80, t)], step: t < 0.95 ? now * 6 : null }); horns(146, 258, 0.8, 1, 0.5); }
      if (m === 7) { person('micaiah', 186, 248, { breath: br }); person('northguard', 154, 246, { h1: [26, -62] }); person('northguard', 224, 246, { face: -1, h1: [28, -62] }); person('zedekiah', 96, 246, {}); }
      if (m === 8) { const x = 150 + Math.sin(now) * 1; person('northguard', x + 32, 246, { face: -1, step: now * 3, h1: [26, -62] }); person('micaiah', x, 248, { face: s > 3.4 ? -1 : 1, lean: s > 3.4 ? 0.04 : -0.08, nod: -0.12, h1: s > 3.4 ? [30, -82] : undefined }); person('northguard', x - 32, 250, { step: now * 3 + 1, h1: [26, -60] }); }
    });
  }

  // ── 牢里 ──
  function cell({ now, p }, late = 0) {
    const v = cam(p, now); wash(['#14121c', '#2a2430']); lens(v, 1, () => {
      box(-1600, -900, 3600, 1140, '#3b3440'); for (let r = 0; r < 9; r++) for (let n = -8; n < 16; n++) if (RN[(r * 23 + n + 60) % 500] > 0.35) box(n * 52 + (r % 2) * 24 + 2, 4 + r * 26, 46, 22, RN[(r * 11 + n + 80) % 500] > 0.5 ? '#463e4b' : '#40384a', 4);
      box(-1600, 236, 3600, 1000, '#2b2630'); const day = late ? '#f0a070' : '#bfd6da';
      box(232, 46, 66, 50, '#241f2a', 2); box(238, 52, 54, 38, day, 1); if (!late) { const b = Math.sin(now * 2) * 1.6; poly([[246, 90], [252, 74 + b], [262, 66 + b], [274, 72 + b], [270, 80 + b], [262, 80 + b], [262, 90]], '#7a4e36'); limb([[262, 90], [256, 72 + b]], '#2a1c1a', 3); limb([[270, 71 + b], [263, 80 + b]], '#c2413c', 1.8); } for (const x of [249, 265, 281]) limb([[x, 50], [x, 92]], '#1a1620', 4);
      poly([[238, 92], [292, 92], [230, 262], [96, 262]], late ? 'rgba(240,160,112,.16)' : 'rgba(206,226,230,.13)');
      person('micaiah', 128, 244, { sit: 1, seat: 12, breath: Math.sin(now * 1.2) * 0.6, nod: late ? -0.2 : 0.1, h1: [24, -28], h2: [20, -26] }); limb([[92, 240], [160, 246]], '#8a7440', 3); for (let n = 0; n < 12; n++) limb([[88 + n * 7, 246], [96 + n * 7, 242 + (n % 3)]], '#a88c50', 1.6);
      oval(206, 252, 17, 4, '#6b4a34'); oval(206, 247, late ? 5 : 11, late ? 3 : 5.4, '#c98f52'); poly([[236, 242], [262, 242], [257, 254], [241, 254]], '#8f5a3c'); oval(249, 242, 13, 3.4, '#5f3a28'); oval(249, 243, 9, 2, '#7fa8b4');
      const w = 78 * (1 - p.t); box(322, 74, 84, 166, '#1c1822', 3); if (w > 1) { box(330, 82, 70, 158, '#c9b48a'); } box(330 + w * 0.9, 82, 70 - w * 0.9 + 4, 158, '#5d3d2c'); for (const y of [104, 160, 214]) box(330 + w * 0.9, y, 74 - w * 0.9, 6, '#8a7a5a', 1);
    });
  }

  // ── 山坡：散开的羊 / 回家的兵 ──
  const FIELD = (v, now, time) => { sky(time, v, now, { sun: time === 'dusk' ? [92, 150, 18] : [326, 60, 15], hills: time === 'dusk' ? ['#7f4d68', '#64405f'] : ['#c3b48a', '#a89a70'], y: 186 }); lens(v, 0.7, () => ridge(206, 16, time === 'dusk' ? '#7a5258' : '#b59a68', 0.012, 2)); lens(v, 1, () => flat(212, time === 'dusk' ? '#8f6252' : '#c9a672')); };
  const cloud = (now, a = 0.22) => { for (let n = 0; n < 9; n++) oval(-260 + ((n * 117 + now * 16) % 900), 206 + (n % 3) * 16, 96, 20, `rgba(236,208,160,${a})`); };
  /** 打在一起的两军：左边亚兰（橙），右边以色列（紫）和犹大（蓝） */
  const ranks = (now, y = 226, k = 1.5) => { for (let r = 0; r < 3; r++) for (let n = 0; n < 24; n++) { const x = -260 + n * 40 + r * 13 + Math.sin(now * 3 + n + r) * 3; const a = RN[n + r * 30] > (n - 2) / 20; soldier(x, y + r * 6 - 10, k, a ? '#a85a2c' : n % 2 ? '#6f3a5a' : '#4f6a86', a ? '#e0c890' : '#b08a44'); } };
  const king2 = (x, y, k, now, o = {}) => G.chariot(x, y, k, now, { c: '#35608c', horse: '#d9cdb8', rider: () => { person('driver', 12, 0, { k: 0.76, h1: [30, -56], lean: 0.12 }); person('jehoshaphat', -10, 0, { k: 0.84, ...o }); }, ...o.ch });
  const foe = (x, y, k, now, o = {}) => G.chariot(x, y, k, now, { c: '#a85a2c', horse: '#5d3a2a', rider: () => { person('aramcaptain', -4, 0, { k: 0.82, h1: o.stop ? [26, -56] : [36, -66], lean: o.stop ? -0.2 : 0.16 }); }, go: o.stop ? 0 : 1, face: o.face ?? 1 });
  const plain = (x, y, k, now, a = {}, go = 1, face = 1) => G.chariot(x, y, k, now, { c: '#7a5a40', d: '#a8875a', horse: '#7a5238', go, face, rider: () => { person('driver', a.shot || a.hold ? 17 : 13, 0, { k: 0.76, h1: [30, -56], lean: 0.08, nod: a.dn ?? 0 }); if (a.hold) person('northguard', -28, 2, { k: 0.78, h1: [24, -64], h2: [20, -50] }); person('ahabplain', a.shot ? -13 : -9, 0, { k: 0.84, ...a }); if (a.shot) { limb([[-8, -46], [17, -55]], '#e6c88e', 1.8); for (const q of [0, 4, 8]) for (const e of [-1, 1]) limb([[9 + q, -52.2 - q * 0.36], [13 + q, -53.4 - q * 0.36 + e * 3.6]], e < 0 ? '#f3ead6' : '#c2583c', 1.5); } } });

  return {
    city({ now, p }) { const v = cam(p, now); G.gate(v, now, { time: 'dawn' }); lens(v, 1, () => { S.donkey(120, 252, 0.9, now, { load: 1 }); person('man', 86, 252, {}); person('woman2', 306, 248, { face: -1 }); S.jar(322, 248, 0.8); person('northguard', 176, 242, { k: 0.92 }); limb([[190, 244], [190, 150]], '#8a6a44', 3); }); },
    hall, hallLate: hall, gate,
    /** 往城门口走的那条街 */
    lane({ now, p }) {
      const X = lerp(20, 250, p.x), v = cam(p, now); G.street(v, now, { time: 'day' }); lens(v, 1, () => { const go = p.x < 0.995; person('micaiah', X + 20, 250, { step: go || 1 ? X * 0.14 + now * 1.6 : null, nod: 0.03 }); person('courtier', X - 26, 252, { step: X * 0.14 + now * 1.6 + 1.2, lean: 0.16, h1: [30, -72 + Math.sin(now * 3) * 3], nod: 0.06 }); });
    },
    /** 散在山上的羊，没有牧人；地上一根牧杖 */
    flock({ now, p }) {
      const v = cam(p, now); G.hills(v, now, { time: 'dusk', dry: 0.35, village: 0 });
      lens(v, 0.55, () => { for (let n = 0; n < 22; n++) S.sheep(-120 + RN[n + 12] * 640, 190 + RN[n + 44] * 16, 0.32, now, '#e6d3c0', RN[n + 70] > 0.5 ? 1 : -1, n % 3 ? 0 : 1); });
      lens(v, 1, () => { for (const [x, y, k, f, q] of [[20, 238, 0.8, -1, 0], [92, 262, 1, -1, 1], [148, 232, 0.7, 1, 0], [262, 236, 0.75, 1, 0], [318, 262, 1.05, 1, 0], [384, 240, 0.8, 1, 1], [-80, 250, 0.9, -1, 0], [470, 256, 1, 1, 0]]) S.sheep(x + f * ((now * 1.6) % 40) * (q ? 0 : 0.5), y, k, now, '#efe0cf', f, q); rock(204, 246, 0.9, '#9a7a70', '#7d6058'); limb([[160, 254], [236, 236]], '#6b4530', 4); g.beginPath(); g.arc(238, 229, 7, 1.7, -2.6, true); g.strokeStyle = '#6b4530'; g.lineWidth = 4; g.stroke(); });
    },
    /** 天上：只有光。m 1 时一点光走出来，落下去 */
    heaven({ now, p, B }) {
      const v = cam(p, now), m = B.p.m; wash(['#16143a', '#2f2a63', '#6a4f86', '#c98f78'], -120, 260);
      lens(v, 0.5, () => { S.stars(0.7, now); });
      lens(v, 1, () => {
        glow(200, 74, 250, 0.85, '255,232,176'); glow(200, 60, 120, 0.9, '255,248,226'); for (let n = 0; n < 5; n++) { const w = 26 + n * 17, a = 0.2 - n * 0.026; poly([[200 - w * 0.5, -160], [200 + w * 0.5, -160], [200 + w, 128 + n * 7], [200 - w, 128 + n * 7]], `rgba(255,240,200,${a})`); }
        for (let n = 0; n < 5; n++) box(200 - 54 - n * 20, 128 + n * 8, 108 + n * 40, 8, `rgba(255,236,190,${0.75 - n * 0.12})`, 3); // 宝座前的光阶
        for (const e of [-1, 1]) for (let n = 0; n < 60; n++) { const q = RN[n + (e > 0 ? 200 : 0)], r = RN[n + (e > 0 ? 300 : 100)], x = 200 + e * (92 + q * 330), y = 176 - q * 52 - r * 54 + Math.sin(now * 0.9 + n) * 3, h = 9 + r * 8; oval(x, y, 2.6 + r * 1.8, h, `rgba(255,238,206,${0.34 + 0.3 * Math.sin(now * 1.3 + n * 1.7) ** 2})`); oval(x, y - h * 0.6, 2.2, 3, 'rgba(255,252,238,.9)'); }
        for (let n = 0; n < 9; n++) oval(-60 + n * 66, 262 + (n % 2) * 14, 90, 24, 'rgba(236,206,206,.28)');
        if (m === 1) { const a = ramp(p.t, 0, 0.55), b = ramp(p.t, 0.6, 1), x = lerp(330, 206, a) - b * 26, y = lerp(140, 176, a) + b * 40; for (let n = 6; n >= 0; n--) oval(x + n * 4 * (1 - b) + n * b * 3, y - n * 5 * b, 5 - n * 0.55, 12 - n * 1.2, `rgba(190,216,255,${0.7 - n * 0.09})`); glow(x, y, 60, 0.7, '176,206,255'); oval(x, y, 4, 11, '#eef5ff'); }
      });
    },
    /** 停在城里的车，没有动 */
    still({ now, p }) { const v = cam(p, now); G.street(v, now, { time: 'day' }); lens(v, 1, () => { G.chariot(150, 250, 1, now, { go: 0, c: '#5a2f6f', horse: '#8a5a3c' }); G.chariot(-60, 252, 1, now, { go: 0, c: '#35608c', horse: '#d9cdb8' }); person('servant', 292, 252, { face: -1, h1: [26, -62] }); }); },
    cell: (o) => cell(o), cellLate: (o) => cell(o, 1),
    /** 出征 */
    march({ now, p }) {
      const v = cam(p, now); G.hills(v, now, { time: 'dawn', village: 1 }); const X = lerp(-60, 170, p.x);
      lens(v, 1, () => { for (let r = 0; r < 3; r++) for (let n = 0; n < 22; n++) soldier(X + 120 - n * 26 + r * 9 + (n > 9 ? -40 : 0), 236 + r * 5 - Math.abs(Math.sin(now * 5 + n + r)) * 1.6, 1.7, n % 5 < 3 ? '#6f3a5a' : '#4f6a86', '#b08a44'); G.chariot(X + 104, 262, 0.95, now, { c: '#5a2f6f', horse: '#8a5a3c', rider: () => { person('driver', 12, 0, { k: 0.76, h1: [30, -56] }); person('ahab', -10, 0, { k: 0.84 }); } }); king2(X - 78, 264, 0.95, now); });
    },
    /** 帐篷里。m 0 摘王冠；1 跟约沙法说 */
    tent({ now, p, B }) {
      const v = cam(p, now), m = B.p.m; wash(['#2a1e28', '#4a3440']); lens(v, 1, () => {
        box(-1600, -900, 3600, 1140, '#5b4048'); for (let n = -9; n < 18; n++) poly([[n * 58, -200], [n * 58 + 27, -200], [n * 58 + 20 + (n - 3) * 5, 240], [n * 58 - 8 + (n - 3) * 5, 240]], '#694b52'); poly([[292, 240], [330, 36], [392, 240]], '#e8b98a'); poly([[292, 240], [330, 36], [322, 36], [274, 240]], '#3d2a34'); poly([[330, 36], [392, 240], [412, 240], [336, 36]], '#3d2a34'); lens({ cx: 200, cy: 138, z: 1 }, 1, () => { for (let n = 0; n < 5; n++) soldier(320 + n * 12, 238, 1.2, '#6f3a5a', '#b08a44'); });
        flat(238, '#7a5a48'); poly([[20, 246], [280, 246], [300, 268], [0, 268]], '#8f3f4a'); limb([[10, 257], [290, 257]], '#f0b451', 2); G.lampstand(40, 244, 96, now, 1); glow(60, 140, 190, 0.35, '255,190,110');
        box(186, 210, 62, 34, '#7a4a2c', 3); box(182, 205, 70, 9, '#8f5a36', 2); limb([[186, 228], [248, 228]], '#c9a04a', 2);
        if (m === 0) { const t = p.t, u = ramp(t, 0.1, 0.45), d = ramp(t, 0.5, 1), hx = lerp(lerp(166, 170, u), 214, d), hy = lerp(lerp(150, 126, u), 203, d); if (u < 0.12) person('ahab', 156, 246, { h1: [10, -92], h2: [4, -92] }); else { person('ahabbare', 156, 246, { nod: 0.28 * d, lean: 0.16 * d, h1: [cl(hx - 156 - 8, 4, 40), hy - 246 + 3], h2: [cl(hx - 156 - 16, -4, 34), hy - 246 + 5] }); crown(hx, hy, 0.86); } }
        else { crown(216, 205, 0.86); person('ahabbare', 156, 246, { h1: [34, -66 + Math.sin(now * 2) * 3], breath: 0.4 }); person('jehoshaphat', 280, 246, { face: -1, nod: 0.24, h1: [12, -52], h2: [6, -50] }); }
      });
    },
    /** 走进兵中间，谁也认不出来 */
    camp({ now, p }) {
      const v = cam(p, now); G.hills(v, now, { time: 'day', dry: 0.6, village: 0 }); const X = lerp(40, 226, p.x); lens(v, 1, () => {
        for (const x of [-110, 30, 400, 520]) S.tent(x, 232, 0.8); for (let n = 0; n < 26; n++) soldier(-160 + n * 27, 234, 1.6, '#6f3a5a', '#b08a44');
        for (const [x, w, f] of [[112, 'northguard', 1], [166, 'driver', 1], [290, 'northguard', -1], [340, 'driver', -1], [58, 'northguard', 1]]) { person(w, x, 246, { face: f }); if (w === 'northguard') limb([[x + f * 14, 246], [x + f * 14, 136]], '#8a6a44', 3); }
        person('ahabplain', X, 256, { step: p.x < 0.98 ? X * 0.14 : null, nod: 0.08 }); person('northguard', 262, 264, { face: -1 }); person('northguard', 178, 266, {});
      });
    },
    /** 亚兰王和三十二个战车长官 */
    aram({ now, p }) {
      const v = cam(p, now); FIELD(v, now, 'day'); lens(v, 1, () => { S.tent(372, 236, 1.5, 0, '#8a4f2a', '#6b3a1c'); for (let r = 0; r < 4; r++) for (let n = 0; n < 7; n++) soldier(-110 + n * 34 + r * 12, 226 + r * 9, 2.2, '#a85a2c', '#e0c890'); for (const x of [96, 138, 180, 222]) person('aramcaptain', x, 250 + ((x / 42) % 2) * 6, { nod: -0.05 }); box(284, 238, 80, 9, '#8a5a34', 1); person('benhadad', 318, 238, { face: -1, h1: [38, -76 + Math.sin(now * 2.4) * 4] }); });
    },
    /** 战场。m 0 撞到一起；1 追约沙法；2 勒住马；3 旁边那辆普通的车 */
    battle({ now, p, B, s }) {
      const v = cam(p, now), m = B.p.m; FIELD(v, now, 'day'); lens(v, 0.8, () => { ranks(now, 218, 1.3); cloud(now, 0.26); }); lens(v, 1, () => {
        if (m === 0) { ranks(now, 252, 2); foe(60, 262, 0.9, now); plain(330, 262, 0.9, now, {}, 1, -1); cloud(now + 9, 0.3); }
        if (m === 1) { foe(lerp(10, 176, p.x), 244, 0.76, now); foe(lerp(-60, 124, p.x), 264, 0.95, now + 1); king2(lerp(262, 306, p.x), 258, 0.95, now, { face: -1, h1: [22, -86], h2: [-16, -84], nod: -0.24, lean: -0.1 }); cloud(now, 0.16); }
        if (m === 2) { const t = ramp(s, 1.6, 6); king2(330 + s * 14, 250, 0.86, now, { face: -1 }); foe(110, 262, 1, now, { stop: 1 }); foe(-40 - t * 160, 248, 0.84, now, { face: t > 0.02 ? -1 : 1, stop: t <= 0.02 }); foe(10 - t * 200, 278, 1, now + 2, { face: t > 0.02 ? -1 : 1, stop: t <= 0.02 }); cloud(now, 0.14); }
        if (m === 3) { foe(-40 - s * 26, 244, 0.72, now, { face: -1 }); foe(110 - s * 24, 240, 0.66, now, { face: -1 }); plain(250, 262, 1.05, now, { h1: [26, -58] }, 1, -1); cloud(now, 0.14); }
      });
    },
    /** 那个兵。m 0 搭箭；1 拉弓；2 松手 */
    archer({ now, p, B, s }) {
      const v = cam(p, now), m = B.p.m; FIELD(v, now, 'day'); lens(v, 0.8, () => { ranks(now, 218, 1.3); cloud(now, 0.26); }); lens(v, 1, () => {
        for (const [x, y, w] of [[92, 246, 'aramcaptain'], [48, 252, 'archer'], [330, 250, 'aramcaptain']]) { person(w, x, y, { h1: [22, -60] }); limb([[x + 22, y], [x + 22, y - 112]], '#8a6a44', 3); }
        const X = 196, Y = 254, tilt = -0.42, d = m === 0 ? 0 : m === 1 ? p.t : 0, bx = X + 37, by = Y - 88, L = 40, px = -7 - 27 * d, c = Math.cos(tilt), n = Math.sin(tilt), w = (u, q) => [bx + u * c - q * n, by + u * n + q * c], h = w(px, 0);
        limb([[X - 15, Y - 40], [X - 6, Y - 88]], '#6b3f2a', 11); for (const q of [-4, 0, 4]) limb([[X - 7 + q, Y - 90], [X - 5 + q, Y - 102]], q ? '#f3ead6' : '#c2583c', 2.6); // 背上的箭袋
        person('archer', X, Y, { nod: -0.18, lean: -0.05, h1: [37, -88], h2: [h[0] - X, h[1] - Y] });
        put(bx, by, 1, () => { g.beginPath(); g.moveTo(-9 - d * 5, -L); g.quadraticCurveTo(12, -L * 0.5, 2, 0); g.quadraticCurveTo(12, L * 0.5, -9 - d * 5, L); g.strokeStyle = '#4a2a1c'; g.lineWidth = 5.6; g.lineCap = 'round'; g.stroke(); g.strokeStyle = '#c98a4a'; g.lineWidth = 2.8; g.stroke(); const tw = m === 2 ? Math.sin(now * 40) * 3 * (1 - ramp(s, 0.4, 1.6)) : 0; limb([[-9 - d * 5, -L], [px - 2 + tw, 0], [-9 - d * 5, L]], '#fbf5e6', 1.4); }, tilt);
        const fly = m === 2 ? ramp(s, 0.35, 1.3) * 420 : 0, [ax, ay] = w(px + 50 + fly, 0); if (fly < 400) arrow(ax, ay, 50, tilt); limb([[bx - 3, by - 3], [bx + 3, by + 3]], '#8f5a3a', 7); // 握弓的手
      });
    },
    /** 箭飞过去，镜头跟着 */
    flight({ now, p }) {
      const u = p.x, X = lerp(20, 330, u), Y = 116 - Math.sin(u * Math.PI) * 26 + u * 14, v = { ...cam(p, now), cx: X - 6, cy: Y + 40 }; FIELD(v, now, 'day');
      lens(v, 1, () => { ranks(now, 226, 1.9); foe(120, 262, 0.7, now, { stop: 1 }); foe(-60, 262, 0.7, now, { stop: 1 }); for (let n = 0; n < 16; n++) { const x = -160 + n * 44; const y = 262 + (n % 2) * 8, c = n < 9; person(c ? 'aramcaptain' : 'northguard', x, y, { k: 0.62, face: c ? 1 : -1, h1: [18, -50] }); box(x + (c ? 1 : -15), y - 42, 14, 30, c ? '#8a5a34' : '#4f3a4f', 6); limb([[x + (c ? 3 : -13), y - 27], [x + (c ? 13 : -3), y - 27]], '#d9b060', 2.4); } cloud(now, 0.24); plain(420, 256, 0.9, now, {}, 1, -1); const r = Math.atan2(14 - Math.cos(u * Math.PI) * 26 * Math.PI, 310) * 1; for (let n = 0; n < 5; n++) limb([[X - 62 - n * 26, Y + 3 + n * 5 * -Math.sin(r)], [X - 74 - n * 26, Y + 3 - n * 5 * Math.sin(r)]], `rgba(255,248,226,${0.7 - n * 0.13})`, 2); arrow(X, Y, 54, r, 1.25); });
    },
    /** 甲片与胸甲之间那道缝 */
    seam({ now, p, s }) {
      const v = cam(p, now), hit = ramp(p.t, 0.3, 0.6); wash(['#c9a672', '#a8875a']); lens(v, 1, () => {
        flat(-900, '#4a3428'); const sc = (x, y, o) => { g.beginPath(); g.moveTo(x - 17, y - 20); g.lineTo(x + 17, y - 20); g.lineTo(x + 17, y + 6); g.quadraticCurveTo(x, y + 28, x - 17, y + 6); g.closePath(); g.fillStyle = o ? '#a8793f' : '#b98a4c'; g.fill(); g.strokeStyle = '#6b4826'; g.lineWidth = 2; g.stroke(); limb([[x - 11, y - 14], [x + 9, y - 14]], '#dcb473', 2); oval(x, y - 7, 2, 2, '#5a3a20'); };
        for (let r = 12; r >= -8; r--) for (let n = -16; n < 5; n++) { const x = n * 35 + (r % 2 ? 17 : 0) + 24 - (r - 4) * 3, y = r * 27 + 24; if (x < 184 - (y - 138) * 0.16) sc(x, y, (r + n) % 2); } // 左边：一片压一片的甲
        poly([[238, -900], [226, 20], [204, 260], [180, 900], [1900, 900], [1900, -900]], '#8f6a42'); poly([[250, -900], [240, 20], [218, 260], [196, 900], [1900, 900], [1900, -900]], '#c08f52'); limb([[250, -40], [240, 20], [218, 260], [212, 320]], '#e6c084', 4); for (let n = 0; n < 6; n++) oval(256 - n * 4.4, 20 + n * 46, 4, 4, '#6b4826'); limb([[330, -200], [318, 60], [330, 180], [400, 260]], '#a87a42', 6); // 右边：整块的胸甲
        const e = 1 - hit, sh = hit > 0.99 ? Math.sin(now * 26) * 0.02 * (1 - ramp(s, 2.4, 4)) : 0; g.save(); if (hit > 0.98) { g.beginPath(); g.rect(-600, -600, 806, 1500); g.clip(); } arrow(212 - e * 420, 146 - e * 150, 104, 0.34 + sh, 1.7); g.restore();
      });
    },
    /** 他的车。m 0 低头看；2 扶着站住；3 太阳落下 */
    car({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, T = m === 3 ? p.t : 0; if (m < 3) { FIELD(v, now, 'day'); lens(v, 0.8, () => { ranks(now, 218, 1.3); cloud(now, 0.26); }); }
      else { sky('dusk', v, now, { sun: [150, lerp(96, 206, T), 21], hills: ['#7f4d68', '#64405f'], y: 190 }); lens(v, 0.8, () => { ridge(208, 10, '#5a3a48', 0.012, 2); for (let n = 0; n < 30; n++) soldier(-260 + n * 32, 214 + (n % 3) * 4, 1.3, '#4a2f40', '#6a4a48'); }); lens(v, 1, () => flat(218, '#4f3440')); }
      const sag = m === 3 ? ramp(T, 0.55, 1) : 0;
      lens(v, 1, () => {
        plain(240, 260, 1.25, now, m === 0 ? { nod: 0.5, lean: 0.16, h1: [16, -46], shot: 1 }  : { hold: 1, lean: 0.04 + sag * 0.16, nod: 0.1 + sag * 0.5, h1: [24, -46], h2: [20, -44], dn: sag * 0.4 }, m === 0 ? 1 : 0, -1);
        if (m === 2) { ranks(now, 288, 2.1); } if (m < 3) cloud(now, 0.14);
      }); if (m === 3) { g.fillStyle = `rgba(20,12,34,${0.26 * T})`; g.fillRect(-1600, -900, 3600, 2200); }
    },
    /** 回家的兵，满山都是；像前面那群羊 */
    home({ now, p, B }) {
      const v = cam(p, now), m = B.p.m; G.hills(v, now, { time: 'dusk', dry: 0.35, village: 0 });
      lens(v, 0.55, () => { for (let n = 0; n < 26; n++) soldier(-120 + RN[n + 12] * 640 + (RN[n + 70] > 0.5 ? 1 : -1) * p.x * 14, 192 + RN[n + 44] * 16, 0.95, '#5a3450', '#8a6a48'); });
      lens(v, 1, () => {
        if (m === 0) { for (let r = 0; r < 3; r++) for (let n = 0; n < 24; n++) soldier(-200 + n * 34 + r * 12, 236 + r * 9, 2, n % 3 ? '#6f3a5a' : '#4f6a86', '#9a7a48'); person('northguard', 200, 258, { h1: [16, -92], h2: [10, -90], nod: -0.2 }); }
        else { const w = (x, y, k, f, n) => person(n % 3 ? 'northguard' : 'kguard', x + f * p.x * 34, y, { k, face: f, step: now * 3.6 + n, nod: 0.24, lean: 0.08 }); w(96, 236, 0.62, -1, 1); w(116, 238, 0.62, -1, 2); w(250, 234, 0.58, 1, 3); w(300, 240, 0.7, 1, 4); w(318, 243, 0.7, 1, 5); w(20, 250, 0.9, -1, 6); w(-14, 252, 0.9, -1, 7); w(344, 262, 1.02, 1, 8); w(144, 262, 1, -1, 10); w(-90, 246, 0.8, -1, 11); w(430, 250, 0.85, 1, 12); for (const [x, y] of [[190, 262], [214, 258], [234, 266]]) { oval(x, y, 15, 5.4, '#6b4530'); limb([[x - 9, y - 1], [x + 9, y - 1]], '#d9b060', 2); } limb([[176, 270], [250, 254]], '#7a5a3a', 2.6); }
      });
    },
    /** 车回撒玛利亚：盖着紫布 */
    bier({ now, p }) {
      const v = cam(p, now), X = lerp(-20, 150, p.x); G.gate(v, now, { time: 'dusk' }); lens(v, 1, () => { for (const [x, f] of [[286, -1], [322, -1], [362, -1]]) person(['elder', 'woman', 'man2'][Math.floor((x - 286) / 36)], x, 244, { face: f, nod: 0.36 }); G.chariot(X, 262, 0.95, now, { c: '#7a5a40', d: '#a8875a', horse: '#7a5238', go: p.x < 0.98 ? 1 : 0, rider: () => { person('driver', 12, 0, { k: 0.76, h1: [30, -56], nod: 0.36 }); poly([[-34, 2], [-32, -40], [-18, -47], [2, -44], [6, 2]], '#5a2f6f'); limb([[-32, -39], [-18, -46], [2, -43]], '#f0b451', 2.4); } }); person('northguard', X - 66, 262, { step: p.x < 0.98 ? X * 0.14 : null, nod: 0.3 }); person('northguard', X - 100, 258, { step: p.x < 0.98 ? X * 0.14 + 1 : null, nod: 0.3 }); });
    },
    /** 撒玛利亚的池子边 */
    pool({ now, p, s }) {
      const v = cam(p, now); G.gate(v, now, { time: 'dawn', inside: 1 }); lens(v, 1, () => {
        box(216, 246, 300, 14, '#d8c39a', 2); poly([[222, 258], [560, 258], [600, 330], [196, 330]], '#5f8fa0'); limb([[222, 258], [560, 258]], '#e6d6b4', 3); for (let n = 0; n < 7; n++) limb([[236 + n * 40 + Math.sin(now + n) * 5, 268 + (n % 3) * 9], [258 + n * 40 + Math.sin(now + n) * 5, 268 + (n % 3) * 9]], 'rgba(236,246,246,.55)', 2);
        put(150, 254, 1.05, () => { poly([[-30, -20], [-28, -36], [14, -56], [24, -54], [24, -18]], '#7a5a40'); limb([[-28, -36], [14, -56], [24, -54]], '#a8875a', 3); limb([[22, -22], [78, -4]], '#6b4530', 4); oval(-2, -16, 17, 17, '#4a2f24'); oval(-2, -16, 13, 13, '#c9a878'); for (let n = 0; n < 6; n++) limb([[-2, -16], [-2 + Math.cos(n * 1.047) * 13, -16 + Math.sin(n * 1.047) * 13]], '#4a2f24', 2.4); });
        const c = (now * 0.35) % 1, u = ramp(c, 0.1, 0.4) - ramp(c, 0.7, 0.95), hx = lerp(26, 38, u), hy = lerp(-44, -72, u); person('servant', 208, 256, { face: -1, lean: 0.14, h1: [hx, hy], h2: [hx - 6, hy + 6] }); put(208 - hx - 5, 256 + hy + 4, 1, () => { poly([[-8, -8], [8, -8], [6, 8], [-6, 8]], '#8a5a34'); limb([[-8, -4], [8, -4]], '#d8b777', 1.6); }, -1.2 * u); if (u > 0.6) { limb([[160, 192], [150, 206], [144, 232]], 'rgba(170,206,216,.9)', 5); limb([[164, 192], [160, 210], [162, 236]], 'rgba(210,232,236,.8)', 3); }
        oval(140, 262, 52, 5, 'rgba(120,150,160,.6)');
        const dog = (x, y, k, f, o) => put(x, y, k, () => { for (const q of [-13, -9, 9, 13]) limb([[q, -14], [q, 0]], '#6b5038', 3.4); oval(0, -17, 17, 6.4, '#7d6046'); limb([[-16, -19], [-26, -26 + Math.sin(now * 6 + o) * 3]], '#7d6046', 3); const b = Math.sin(now * 5 + o) * 1.4; limb([[14, -18], [22, -8 + b]], '#7d6046', 7); oval(24, -5 + b, 6, 4.6, '#7d6046'); limb([[27, -4 + b], [32, -2 + b]], '#7d6046', 4); limb([[21, -9 + b], [17, -5 + b]], '#54402e', 3.4); }, 0, f); dog(98, 264, 1, 1, 0); dog(60, 270, 1.1, 1, 2);
      });
    },
    vines({ now, p }) { const v = cam(p, now); G.wall(v, now, { time: 'day', vines: 1 }); lens(v, 1, () => { G.elijah(118, 250, { h1: [36, -74] }); person('ahab', 220, 250, { face: -1, lean: -0.08, h1: [14, -50] }); }); },
    /** 约沙法活着回了家 */
    south({ now, p }) { const v = cam(p, now), X = lerp(-90, 70, p.x), go = p.x < 0.98; G.front(v, now, { time: 'day', open: 1 }); lens(v, 1, () => { king2(X, 264, 0.95, now, { h1: [26, -68], ch: { go: go ? 1 : 0 } }); person('woman', 292, 254, { face: -1, h1: [18, -86], h2: [12, -84] }); person('courtier', 330, 254, { face: -1, nod: 0.24 }); person('child', 262, 258, { k: 0.66, face: -1, h1: [18, -90] }); }); },
    /** 山上烧香的地方 */
    shrine({ now, p }) { const v = cam(p, now); G.hills(v, now, { time: 'dusk', village: 1 }); lens(v, 1, () => { oval(230, 262, 190, 46, '#7d6446'); S.altar(232, 240, 1.25, now, 16); for (const x of [174, 296]) { box(x - 7, 176, 14, 62, '#b89a86', 4); box(x + 1, 178, 5, 58, '#967a6a', 3); } for (let n = 0; n < 8; n++) { const u = (((n / 8 + now * 0.06) % 1) + 1) % 1; oval(232 + Math.sin(now * 0.5 + n) * 6 + u * 26, 180 - u * 150, 7 + u * 18, 6 + u * 12, `rgba(240,226,220,${0.36 * (1 - u)})`); } person('man2', 126, 246, { nod: 0.3, h1: [24, -66], h2: [20, -62] }); person('woman', 94, 248, { nod: 0.3 }); person('man', 338, 248, { face: -1, nod: 0.24, h1: [28, -58] }); }); },
    /** 以旬迦别的港口：停着的大船，浪来了，坏了 */
    ships({ now, p }) {
      const v = cam(p, now), st = ramp(p.t, 0.35, 1); sky(st > 0.5 ? 'storm' : 'day', v, now, { sun: st > 0.5 ? null : [330, 44, 15], hills: st > 0.5 ? ['#48525c', '#3b454e'] : ['#b98a78', '#9a6c5e'], y: 186 });
      lens(v, 1, () => { S.sea(0, now, { storm: st * 0.7, base: 200 }); for (const [x, y, k, r, n] of [[330, 214, 0.62, 0.2, 1], [80, 222, 0.8, -0.28, 0], [214, 236, 0.95, 0.36, 2]]) { S.ship(x, y + Math.sin(now * 1.3 + n) * 3 + st * 14, k, { sail: 0, rot: st * r + Math.sin(now * 1.1 + n) * 0.03, now }); if (st > 0.6) for (let q = 0; q < 3; q++) limb([[x - 40 + q * 34, y + 24 + q * 4], [x - 12 + q * 34, y + 18 + q * 5 + Math.sin(now * 2 + q) * 2]], '#8a5436', 5); S.sea(1 + n, now + n, { storm: st * 0.7, base: 208 }); } if (st > 0.5) S.rain(now, 0.3 * st); });
    },
    /** 岸上，两个王。m 1 约沙法不愿意 */
    shore({ now, p, B }) {
      const v = cam(p, now), m = B.p.m; sky('dusk', v, now, { sun: [96, 150, 18], hills: ['#7f4d68', '#64405f'], y: 186 }); lens(v, 0.8, () => { S.sea(0, now, { storm: 0.05, base: 200, c: '#5f5a80' }); S.ship(330, 214, 0.5, { sail: 0, rot: 0.42, now }); S.sea(1, now, { storm: 0.05, base: 200, c: '#4a4a70' }); });
      lens(v, 1, () => { flat(236, '#a87a62'); for (const [x, r] of [[60, 0.1], [262, -0.2], [360, 0.15]]) limb([[x - 26, 262 + r * 20], [x + 26, 262 - r * 20]], '#6b4530', 6); person('jehoshaphat', 158, 250, { face: m ? -1 : 1, nod: m ? 0.16 : 0, h1: m ? undefined : [20, -52] }); person('ahaziah', 244, 250, { face: -1, h1: m ? [22, -54] : [38, -68 + Math.sin(now * 2.2) * 3] }); });
    },
    /** 父亲的王座上坐着儿子 */
    throne({ now, p }) {
      const v = cam(p, now); G.ivory(v, now, { time: 'dusk', seat: 'throne' }); lens(v, 1, () => { person('ahaziah', IVORY.seat, IVORY.dais, { face: -1, sit: 1, seat: IVORY.sitH, breath: Math.sin(now * 1.3) * 0.5, nod: 0.12 }); put(204, 238, 0.8, () => { box(-22, -30, 44, 30, '#c4ac84', 2); box(-26, -36, 52, 8, '#e6d6b4', 2); limb([[-6, -38], [-7, -62]], '#c98a2c', 6); limb([[6, -38], [7, -62]], '#c98a2c', 6); poly([[-10, -60], [10, -60], [12, -88], [-12, -88]], '#e0a840'); limb([[-11, -84], [-20, -70], [-16, -58]], '#c98a2c', 5); limb([[11, -84], [22, -100], [18, -116]], '#c98a2c', 5); oval(0, -96, 7, 8, '#e0a840'); poly([[-8, -102], [8, -102], [3, -118], [-3, -118]], '#f7d271'); }); glow(204, 180, 60, 0.35); person('servant', 128, 244, { nod: 0.3, h1: [24, -66], h2: [20, -62] }); }); // 像座上是巴力，举着手
    },
    /** 楼上的窗格：有一格松了 */
    lattice({ now, p }) {
      const v = cam(p, now), t = p.t; wash(['#2a1c30', '#4a2f48']); lens(v, 1, () => {
        box(-1600, -900, 3600, 2200, '#5f7f86'); for (let r = -3; r < 12; r++) for (let n = -10; n < 18; n++) if (RN[(r + 5) * 19 + n + 12] > 0.5) box(n * 58 + (((r % 2) + 2) % 2) * 26, r * 34, 52, 28, '#6c8d93', 3); box(104, 26, 192, 226, '#c4ac84', 4); box(116, 38, 168, 202, '#d9785a'); oval(238, 96, 17, 17, '#ffeebd'); glow(238, 96, 90, 0.5); poly([[116, 240], [116, 196], [170, 182], [230, 198], [284, 186], [284, 240]], '#7a4a5c'); for (let n = 0; n < 7; n++) G.block(130 + n * 25, 238 - (n % 2) * 6, 0.5, { c: '#a8786a' });
        g.save(); g.beginPath(); g.rect(116, 38, 168, 202); g.clip(); const w = Math.sin(now * 1.7) * 0.02 * t; put(200, 38, 1, () => { for (let n = -9; n < 10; n++) { if (Math.abs(n) > 8) continue; limb([[n * 26 - 110, 0], [n * 26 + 110, 220]], '#6b4530', 4.4); limb([[n * 26 + 110, 0], [n * 26 - 110, 220]], '#7d5238', 4.4); } }, w + 0.02 * t); g.restore();
        put(154, 240, 1, () => { limb([[0, 0], [30, -30]], '#7d5238', 4.4); limb([[4, -32], [32, -2]], '#6b4530', 4.4); }, 0.5 * t); limb([[116, 38], [284, 38], [284, 240], [116, 240], [116, 38]], '#8f5634', 6); box(98, 240, 204, 12, '#e6d6b4', 2);
      });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
