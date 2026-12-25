// 《创世记》第 49 章，「讲成故事」的写法：雅各坐在床边，十二个儿子从床边排到门口；犹大排在第四个，等着轮到自己。
// 屋子在 room 里，儿子们脸朝左、父亲脸朝右；老人说到谁，那个人往前走一步。每一句诗是一个小场面。演员与布景在 bible-stage.js；p 里的 cx、cy、z 是镜头。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { BROTHERS, EGYPT_FOLK, robedLook } from './egypt-stage.js';
import { RN, chain } from './people.js';

const ROOM = { cx: 280, cy: 152, z: 0.8, reu: 0, two: 0, gap: 0, jud: 0, jos: 0, ben: 0, heads: 0, three: 0, tilt: 0, point: 0, wide: 0, tired: 0, look: 0, low: 0, hold: 0 };
const START = {
  room: ROOM, roomLate: { ...ROOM, gap: 1, low: 1, heads: 0.25 },
  // 走到前面的人已经在前面了：回到屋里时不要再走一遍
  roomJudah: { ...ROOM, jud: 1, cx: 230, cy: 150, z: 1.5 }, roomJoseph: { ...ROOM, jos: 1, hold: 1, cx: 170, cy: 150, z: 1.6 },
  shechem: { cx: 170, cy: 150, z: 1.1 }, lion: { cx: 120, cy: 180, z: 1.6, up: 0 }, rod: { cx: 200, cy: 150, z: 1.5, come: 0 },
  vine: { cx: 280, cy: 175, z: 1.5, dip: 0 }, harbour: { cx: 120, cy: 160, z: 1.4 }, folds: { cx: 200, cy: 185, z: 1.6, load: 0 },
  judge: { cx: 200, cy: 150, z: 1.2 }, road: { cx: 160, cy: 190, z: 1.7 }, raid: { cx: 200, cy: 160, z: 1.1 }, doe: { cx: 120, cy: 170, z: 1.4 },
  bough: { cx: 130, cy: 170, z: 1.7, shoot: 0 }, pit: { cx: 200, cy: 90, z: 1.3 }, bow: { cx: 200, cy: 160, z: 1.3, near: 0 }, bless: { cx: 200, cy: 40, z: 1 }, coat: { cx: 200, cy: 160, z: 1.2 },
  wolf: { cx: 160, cy: 150, z: 1.2, eve: 0 }, tribes: { cx: 200, cy: 160, z: 1.2 },
  field: { cx: 230, cy: 160, z: 1.6 }, tomb: { cx: 150, cy: 150, z: 1.3, n: 0 }, stone: { cx: 200, cy: 160, z: 1.3 },
  last: { cx: 120, cy: 170, z: 1.5, down: 0, close: 0 },
};
export const BEATS = chain(START, [
  ['屋里站满了人', 'room', 7, { cx: 290, z: 0.76 }],
  ['两只脚踩着地', 'room', 6, { cx: 108, cy: 176, z: 1.9 }],
  ['他把儿子们全叫来了', 'room', 6, { cx: 170, cy: 156, z: 1.35, point: 0.6 }],
  ['一直站到门口', 'room', 8, { cx: 400, cy: 156, z: 1.3, point: 0 }],
  ['犹大是第四个', 'room', 6, { cx: 278, cy: 158, z: 2.1 }],
  ['老人的脸先转向流便', 'room', 6, { cx: 160, cy: 158, z: 1.6, reu: 0.4 }],
  ['他是头一个孩子', 'room', 6, { cx: 158, cy: 152, z: 1.8, reu: 1, point: 1 }],
  ['流便的背挺直了', 'room', 5, { cx: 190, cy: 150, z: 2.3 }],
  ['老人伸手去摸床边那碗水', 'room', 6, { cx: 152, cy: 194, z: 3, tilt: 0.8, point: 0 }],
  ['你像水一样翻腾不定', 'room', 6, { cx: 156, cy: 206, z: 2.7, tilt: 1 }],
  ['他竟上了我的榻', 'room', 6, { cx: 210, cy: 154, z: 1.15, wide: 1, heads: 0.5 }],
  ['流便退了回去', 'room', 6, { cx: 184, cy: 186, z: 2, reu: 0, wide: 0, heads: 0.3 }],
  ['下一个是西缅', 'room', 5, { cx: 200, cy: 156, z: 1.45, two: 1, heads: 0, point: 0.7 }],
  ['西缅把手挪到腰间', 'room', 5, { cx: 212, cy: 188, z: 3, point: 0, look: 1 }],
  ['他们的妹妹底拿', 'shechem', 8, { cx: 250, z: 1.35 }],
  ['不要进他们的密谋', 'room', 6, { cx: 128, cy: 150, z: 2.1, point: 0.5, two: 1, look: 1 }],
  ['两个人中间空出了一步', 'room', 6, { cx: 236, cy: 158, z: 1.7, two: 0, gap: 1, look: 0, point: 0, three: 1 }],
  ['再往下数', 'room', 6, { cx: 256, cy: 148, z: 2.2, three: 1 }],
  ['在一排模糊的人影里找他', 'room', 5, { cx: 200, cy: 152, z: 1.2 }],
  ['你的兄弟们要称赞你', 'room', 6, { jud: 1, point: 1, cx: 166, cy: 150, z: 1.75 }],
  ['犹大以为自己听错了', 'room', 6, { cx: 214, cy: 146, z: 2.3, three: 0, point: 0.5 }],
  ['从前，梦见兄弟们下拜的是约瑟', 'room', 7, { cx: 360, cy: 152, z: 1.25, heads: 0.3, point: 0 }],
  ['犹大是一头小狮子', 'lion', 6, { up: 0.3, cx: 150, cy: 196, z: 1.9 }],
  ['小狮子上了山坡', 'lion', 8, { up: 1, cx: 268, cy: 128, z: 1.1 }],
  ['权杖不会离开犹大', 'rod', 8, { come: 1, z: 0.95, cy: 140 }],
  ['好好的一棵，拿来拴驴', 'vine', 6, { cx: 292, cy: 180, z: 1.7 }],
  ['在葡萄的血里洗袍子', 'vine', 7, { cx: 128, cy: 184, z: 2.1, dip: 1 }],
  ['犹大还在等', 'roomJudah', 6, { cx: 152, cy: 148, z: 2.2, heads: 0.1 }],
  ['西布伦要住在海边', 'harbour', 8, { cx: 215, cy: 142, z: 0.95 }],
  ['以萨迦是一头骨架粗壮的驴', 'folds', 6, { cx: 200, cy: 200, z: 2 }],
  ['那头驴看见地方好', 'folds', 7, { load: 1, z: 1.05, cy: 160, cx: 210 }],
  ['接着是但', 'judge', 6, { z: 1.45, cy: 165 }],
  ['愿但作大路上的蛇', 'road', 8, { cx: 160, cy: 160, z: 1.2 }],
  ['老人忽然停住了', 'room', 6, { cx: 118, cy: 172, z: 2.4, tired: 1, jud: 0, heads: 0 }],
  ['我等候你的拯救', 'room', 7, { cx: 130, cy: 134, z: 1.5, look: 1 }],
  ['这一句，不是对哪个儿子说的', 'room', 6, { cx: 300, cy: 150, z: 0.95, tired: 1, look: 0 }],
  ['迦得要被一队抢掠的人袭击', 'raid', 8, { cx: 220, z: 0.95 }],
  ['拿弗他利是一只放开了的母鹿', 'doe', 8, { cx: 262, cy: 156, z: 1.1 }],
  ['犹大在心里数', 'room', 6, { cx: 440, cy: 154, z: 1.55, tired: 0.4 }],
  ['老人伸出手，约瑟走过来', 'room', 7, { jos: 1, hold: 1, tired: 0.3, cx: 156, cy: 172, z: 2.4 }],
  ['约瑟是一根多结果子的枝子', 'bough', 8, { cx: 215, cy: 150, z: 1.05 }],
  ['弓箭手苦苦地害他', 'bough', 7, { shoot: 1, cx: 285, cy: 150, z: 1.2 }],
  ['他没有说弓箭手是谁', 'pit', 8, { cy: 182, z: 1.5 }],
  ['但他的弓依然稳固', 'bow', 6, { near: 0.4, cx: 212, cy: 164, z: 2.1 }],
  ['是谁扶住了那只手', 'bow', 7, { near: 1, cx: 200, cy: 130, z: 1.05 }],
  ['有上面天上的福', 'bless', 8, { cy: 196, z: 0.95 }],
  ['愿这些福都落在约瑟头上', 'roomJoseph', 6, { jos: 1, hold: 0, point: 1, tired: 0.2, cx: 160, cy: 142, z: 2.2, look: 0 }],
  ['单单给约瑟做过一件长袍', 'coat', 7, { z: 1.45, cx: 212 }],
  ['最后是便雅悯', 'roomJoseph', 7, { jos: 0, hold: 0, ben: 1, point: 0, cx: 216, cy: 154, z: 1.6 }],
  ['便雅悯是一只撕咬的狼', 'wolf', 8, { eve: 1, cx: 220, cy: 150, z: 1.45 }],
  ['十二个，都说完了', 'room', 7, { jos: 0, ben: 0, tired: 0.6, wide: 1, cx: 280, cy: 150, z: 0.8 }],
  ['也是他们的子孙', 'tribes', 7, { z: 0.85, cy: 146 }],
  ['灯里的油不多了', 'roomLate', 5, { cx: 158, cy: 194, z: 2.8 }],
  ['我快要归到我的族人那里了', 'roomLate', 6, { cx: 136, cy: 154, z: 1.7, point: 0.4 }],
  ['那是老家迦南的一个洞', 'field', 8, { cx: 205, cy: 146, z: 0.92 }],
  ['老人把葬在那里的人数给他们听', 'tomb', 9, { n: 1, cx: 215, z: 1.05 }],
  ['利亚是犹大的母亲', 'roomLate', 6, { cx: 244, cy: 150, z: 1.9, three: 1, heads: 0.3, point: 0 }],
  ['拉结葬在去伯利恒的路边', 'stone', 8, { z: 1, cy: 146 }],
  ['老人把脚收回床上', 'last', 8, { down: 1, cx: 92, cy: 178, z: 1.9 }],
  ['灯还亮着', 'last', 7, { cx: 280, cy: 150, z: 0.8 }],
  ['然后，约瑟走到了床边', 'last', 7, { close: 1, cx: 120, cy: 158, z: 1.7 }],
]);

const F = FOLK, dress = (b, c, d, s, more = {}) => ({ ...b, cloth: c, top: c, shade: d, sash: s, ...more });
const MORE = {
  ...BROTHERS,
  rider: { ...F.soldier, gown: 0 }, archer: { ...F.soldier, cloth: '#5a4a5c', top: '#5a4a5c', shade: '#443848', turban: '#3f3344' }, youngjudah: { ...F.judah, beard: undefined }, boyjoseph: EGYPT_FOLK.josephp,
};
const SONS = ['reuben', 'simeon', 'levi', 'judah', 'dan', 'naphtali', 'gad', 'asher', 'issachar', 'zebulun', 'josephlord', 'benjamin'], X = (i) => 206 + i * 27;

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...MORE, robed: robedLook(K.g) }), { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, bush, rock, donkey, blaze, oil, tent, sheep, dust, ridge, stars, palm, tree, steed, heldBow, above, sea, seaY, ship, house, staff, wash } = S;
  /** 走在一条折线上的高度 */
  const onLine = (P, x) => { if (x <= P[0][0]) return P[0][1]; for (let i = 0; i < P.length - 1; i++) if (x <= P[i + 1][0]) return lerp(P[i][1], P[i + 1][1], (x - P[i][0]) / (P[i + 1][0] - P[i][0])); return P[P.length - 1][1]; };
  const quad = (y0, xs, w, c, d, now, go, foot = 0) => xs.forEach((u, i) => { const q = go ? Math.sin(now * 5 + i * 1.9) * 6 * go : 0, col = i % 2 ? c : d; limb([[u, y0], [u + q * 0.4 - 1.5, y0 / 2], [u + q, -2]], col, w); if (foot) limb([[u + q, -2], [u + q + foot, -2]], col, w * 0.9); });
  /** 狮子，头朝右：mane 鬃毛多少，lie 0 站 → 1 卧 */
  const lion = (x, y, k, now, { mane = 1, lie = 0, go = 0 } = {}) => put(x, y, k, () => {
    const c = '#d99a48', d = '#b87a32', by = lerp(-33, -15, lie), t = Math.sin(now * 1.6) * 4;
    g.beginPath(); g.moveTo(-28, by); g.quadraticCurveTo(-52, by + 4, -48, by - 20 + t); g.strokeStyle = d; g.lineWidth = 4.4; g.lineCap = 'round'; g.stroke(); oval(-48, by - 23 + t, 5, 6.5, '#6b3d22');
    if (lie < 0.5) quad(by, [-22, -16, 17, 23], 7.4, c, d, now, go, 4); else { limb([[14, by + 5], [40, -4]], d, 8); limb([[18, by + 6], [46, -3]], c, 8); limb([[-20, by + 8], [2, -4]], d, 8); }
    oval(-1, by, 31, 13, c); oval(-19, by + 1, 14, 14, c); if (lie >= 0.5) { oval(-18, by + 3, 14, 12, d); limb([[-14, -4], [6, -3]], c, 8); }
    const hx = 33, hy = by - 18; limb([[18, by - 3], [hx - 3, hy + 4]], c, 18); if (mane > 0.05) { for (let n = 0; n < 11; n++) { const a = (n / 11) * TAU; oval(hx - 4 + Math.cos(a) * 13 * mane, hy + 2 + Math.sin(a) * 14 * mane, 8 * mane, 8 * mane, '#8a4f26'); } oval(hx - 4, hy + 2, 15 * mane, 16 * mane, '#8a4f26'); }
    oval(hx - 5, hy - 10, 4.4, 4.4, d); oval(hx + 5, hy - 11, 4.4, 4.4, c); oval(hx, hy, 12, 11.4, c); oval(hx + 10, hy + 4, 7.4, 5.8, '#ecc388'); oval(hx + 15.6, hy + 1.4, 2.6, 2, '#4a2a20');
  });
  /** 狼，头朝右 */
  const wolf = (x, y, k, now, { go = 0, down = 0, c = '#6a6f80', d = '#4d5263' } = {}) => put(x, y, k, () => {
    poly([[-24, -36], [-44, -28], [-56, -12], [-40, -16], [-24, -26]], d); quad(-28, [-20, -14, 14, 20], 5, c, d, now, go, 4); oval(-2, -34, 27, 11, c); oval(13, -35, 13, 13, c); const hy = lerp(-52, -20, down); limb([[16, -38], [29, hy + 3]], c, 13);
    poly([[24, hy - 6], [25, hy - 20], [32, hy - 8]], d); poly([[31, hy - 7], [35, hy - 20], [39, hy - 5]], c); oval(32, hy, 10, 9, c); poly([[36, hy - 5], [54, hy + 2], [52, hy + 7], [36, hy + 8]], c); oval(53, hy + 3, 2.4, 2, '#1d1a24'); poly([[37, hy + 5], [50, hy + 6], [40, hy + 9]], '#c9ccd6');
  });
  /** 母鹿，头朝右；leap 0 站 → 1 腾空 */
  const deer = (x, y, k, now, leap = 0) => put(x, y, k, () => {
    const c = '#c98a52', d = '#a56c3a'; if (leap > 0.4) { limb([[-20, -38], [-38, -30], [-54, -20]], d, 4.6); limb([[-17, -36], [-34, -25], [-50, -12]], c, 4.6); limb([[18, -40], [36, -44], [48, -34]], d, 4.4); limb([[20, -38], [40, -36], [54, -24]], c, 4.4); } else quad(-34, [-20, -14, 14, 20], 4.2, c, d, now, 0.4);
    oval(-1, -42, 26, 11, c); oval(-24, -48, 5, 5, '#f4ead6'); poly([[12, -48], [30, -76], [38, -72], [25, -36]], c); poly([[28, -78], [20, -92], [33, -84]], d); poly([[34, -80], [36, -94], [41, -79]], c); oval(36, -75, 8.6, 6.8, c); limb([[39, -74], [50, -70]], c, 7); oval(53, -70, 2.2, 2, '#3a2420'); for (let n = 0; n < 6; n++) oval(-16 + n * 6, -47 + (n % 2) * 5, 1.6, 1.6, '#f0d8b0');
  });
  const grapes = (x, y, k = 1, c = '#7a2f5a') => { for (const [u, v] of [[-5, 0], [0, 0], [5, 0], [-2.6, 5], [2.6, 5], [0, 10]]) oval(x + u * k, y + v * k, 3.2 * k, 3.2 * k, c); };
  const leaf = (x, y, r, c = '#5f8f4a') => { oval(x, y, r, r * 0.72, c, 0.4); };
  const knife = (x, y, rot, k = 1) => put(x, y, k, () => { poly([[-2.4, 0], [2.4, 0], [3.4, -26], [0, -34], [-3, -26]], '#cfd6da'); limb([[-6, 0], [6, 0]], '#8a6a3a', 3); limb([[0, 0], [0, 10]], '#5a3a2a', 4); }, rot);
  /** 骑着马的人 */
  const rider = (x, y, k, now, who = 'rider', { rear = 0, face = 1, go = 1 } = {}) => put(x, y, k, () => put(-24, 0, 1, () => { put(24, go ? -Math.abs(Math.sin(now * 6 + x)) * 4 : 0, 1, () => { steed(0, 0, 1, now, '#8a5a3c', '#6b432c'); if (who) person(who, -4, -26, { k: 0.86, sit: 1, seat: 28, h1: [28, -52] }); }); }, -rear), 0, face);

  /** 雅各的屋子：土墙、一扇窗、床、门；low 灯快干了 */
  const shell = (v, now, low = 0) => {
    S.wash(['#6a4a42', '#8f6650', '#a87a5a']);
    lens(v, 0.8, () => {
      for (let n = 0; n < 46; n++) box(-500 + RN[n] * 1500, -40 + RN[n + 60] * 240, 28, 3, 'rgba(50,26,30,.13)', 1); for (let n = -4; n < 12; n++) box(-20 + n * 120, -60, 14, 34, '#5a3c34');
      box(262, 44, 66, 62, '#4a302c', 4); box(267, 49, 56, 52, low > 0.5 ? '#1c2350' : '#e08a5a', 2); if (low > 0.5) { oval(306, 66, 6, 6, '#f1ecd8'); oval(280, 80, 1, 1, '#f1ecd8'); oval(290, 60, 1, 1, '#f1ecd8'); } else { box(267, 76, 56, 25, '#f0b878', 2); glow(295, 76, 90, 0.35); } limb([[295, 49], [295, 101]], '#4a302c', 4);
      for (const [x, h] of [[-62, 46], [-34, 36], [-86, 34]]) S.jar(x, 202, h / 30, '#a8623e'); limb([[120, 40], [120, 96]], '#5a3c34', 3); poly([[100, 58], [140, 58], [136, 110], [104, 110]], '#b8533e'); for (let n = 0; n < 4; n++) limb([[103, 68 + n * 11], [137, 68 + n * 11]], n % 2 ? '#e8c27a' : '#3f6f8a', 3);
    });
    lens(v, 1, () => {
      flat(214, '#7a5442'); poly([[30, 224], [560, 224], [600, 262], [-10, 262]], '#9c4f42'); for (let n = 0; n < 15; n++) limb([[50 + n * 36, 226], [28 + n * 40, 260]], '#cf9a62', 2); limb([[14, 258], [584, 258]], '#e0b878', 2.4);
      // 门在最右边
      box(556, 70, 74, 146, '#4a302c', 4); box(564, 78, 60, 138, low > 0.5 ? '#20264e' : '#c97a58');
    });
  };
  const bedBack = () => { box(-16, 146, 12, 92, '#5d3a2c', 3); box(-10, 156, 30, 44, '#7a4c36', 4); box(-10, 200, 150, 12, '#7a4c36', 3); for (const x of [-6, 128]) box(x, 208, 9, 30, '#5d3a2c', 2); box(-4, 190, 142, 12, '#e6d6b4', 5); oval(12, 186, 19, 9, '#f3e9d2', -0.12); };
  const stool = (now, tilt, low) => {
    poly([[140, 208], [174, 208], [178, 242], [172, 242], [168, 214], [147, 214], [143, 242], [137, 242]], '#6b4530'); box(136, 204, 42, 6, '#8a5c40', 2); oil(166, 204, 0.8, now, lerp(1, 0.55, low));
    put(147, 204, 1, () => { poly([[-9, -9], [9, -9], [5, 0], [-5, 0]], '#4f8a9a'); oval(0, -9, 9, 2.6, '#bfe3ea'); }, 0.34 * tilt * (1 - ramp(tilt, 0.85, 1) * 0.7));
    if (tilt > 0.3) { const a = ramp(tilt, 0.3, 0.8); oval(154, 206, 9 * a, 2.2 * a, '#bfe3ea'); limb([[159, 206], [160, 206 + 14 * a]], '#bfe3ea', 2.6); for (let n = 0; n < 3; n++) { const u = (((now * 0.6 + n / 3) % 1) + 1) % 1; oval(160, 220 + u * 22, 1.8, 2.8, `rgba(200,236,244,${a * (1 - u * 0.6)})`); } oval(160, 245, 13 * a, 3, 'rgba(190,226,236,.6)'); }
  };
  /** 十二个儿子，从床边排到门口。每人可以往前走一步 */
  const row = (now, p, skip = []) => {
    const mover = (t) => (t > 0.03 && t < 0.97 ? now * 6 : null), front = [];
    SONS.forEach((w, i) => {
      if (skip.includes(w)) return; let x = X(i), y = i % 2 ? 232 : 239, o = { face: -1, nod: p.heads * 0.5 + Math.sin(now * 1.1 + i * 2) * 0.02, breath: Math.sin(now * 1.3 + i) * 0.4 }, late = 0;
      if (i < 3) o.nod += p.three * 0.42; if (w === 'judah') o.nod += p.three * 0.12;
      if (w === 'reuben') { x -= p.reu * 14; o.step = mover(p.reu); o.lean = -0.06 * p.reu; }
      if (w === 'simeon') { x -= p.two * 20 + p.gap * 6; y += p.two * 8; if (p.look > 0.3) o.h1 = [12, -44]; } if (w === 'levi') { x += -p.two * 20 + p.gap * 9; y += p.two * 3; }
      if (w === 'judah') { x += p.gap * 5 - p.jud * 100; y = lerp(y, 249, ramp(p.jud, 0, 0.3)); o.step = mover(p.jud); late = p.jud > 0.03; }
      if (w === 'josephlord') { x = lerp(x, 188 - 8 * p.point, p.jos); y = lerp(y, 249, ramp(p.jos, 0, 0.15)); o.step = mover(p.jos); late = p.jos > 0.03; if (p.jos > 0.9) { o.lean = 0.16 * p.hold + 0.3 * (1 - p.hold); o.nod = 0.3; if (p.hold > 0.3) o.h1 = [lerp(12, 37, p.hold), lerp(-42, -69, p.hold)]; } }
      if (w === 'benjamin') { x = lerp(x, 204, p.ben); y = lerp(y, 249, ramp(p.ben, 0, 0.15)); o.step = mover(p.ben); late = p.ben > 0.03; }
      const f = () => { person(w, x, y, o); if (w === 'simeon' && (p.two > 0.1 || p.gap > 0.1)) knife(x - 9, y - 50, Math.PI - 0.3, 0.8); };
      if (late) front.push(f); else f();
    }); front.forEach((f) => f());
  };
  const father = (now, p) => { const t = p.tired, bless = p.jos * p.point, h1 = bless > 0.05 ? [lerp(41, 37, bless), lerp(-58, -88, bless)] : p.hold > 0.05 ? [lerp(17, 41, p.hold), -58] : p.tilt > 0.4 && p.tilt < 0.99 ? [31, -36] : [lerp(17, 34, Math.max(p.point, p.wide * 0.8)), lerp(-51, -66, Math.max(p.point, p.wide * 0.8)) + Math.sin(now * 1.7) * 1.4 * p.point]; person('jacobold', 114, 240, { sit: 1, seat: 44, lean: 0.12 + 0.24 * t * (1 - p.look), nod: 0.06 + 0.2 * t * (1 - p.look) - 0.34 * p.look * t, h1, h2: [4, -50], breath: Math.sin(now * (1.3 + 1.6 * t)) * (0.7 + t) }); };
  const room = ({ now, p }) => {
    const v = cam(p, now); shell(v, now, p.low); lens(v, 1, () => { glow(150, 190, 230, 0.4 * (1 - p.low * 0.45)); bedBack(); poly([[42, 191], [92, 188], [98, 204], [40, 206]], '#b8704a'); limb([[43, 193], [92, 190]], '#e0b878', 2.4); if (p.look > 0.4 && p.tired > 0.5) above(118, 176, 0.35 * p.look, now); stool(now, p.tilt, p.low); row(now, p); father(now, p); });
    if (p.low > 0.4) { g.fillStyle = 'rgba(14,8,30,.24)'; g.fillRect(-1600, -900, 3600, 2200); lens(v, 1, () => glow(172, 192, 150, 0.32)); }
  };
  const caveHill = (now) => { poly([[-1500, 900], [-1500, 236], [60, 232], [110, 180], [168, 134], [240, 120], [312, 138], [372, 188], [420, 232], [1900, 236], [1900, 900]], '#b0906a'); poly([[240, 120], [312, 138], [372, 188], [420, 232], [300, 232], [282, 170]], '#94744f'); poly([[110, 180], [168, 134], [196, 128], [176, 176], [150, 232], [60, 232]], '#c4a57c'); poly([[204, 234], [206, 204], [222, 186], [244, 184], [260, 200], [264, 234]], '#241a24'); for (const [x, y, k] of [[186, 238, 0.7], [284, 239, 0.9], [330, 236, 0.6]]) rock(x, y, k); };

  return {
    room, roomLate: room, roomJudah: room, roomJoseph: room,
    /** 示剑：夜里，城门开着，两个人提着刀走进去 */
    shechem({ s, now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [90, 40, 13], hills: ['#2c3160', '#232650'] });
      lens(v, 1, () => {
        flat(226, '#34324e'); box(214, 84, 900, 150, '#4a4562'); for (let n = 0; n < 24; n++) box(214 + n * 38, 72, 22, 14, '#4a4562'); box(262, 62, 100, 172, '#565070'); box(288, 132, 48, 102, '#1a1428', 3); for (let n = 0; n < 30; n++) box(222 + RN[n] * 560, 96 + RN[n + 40] * 124, 18, 3, 'rgba(20,16,40,.25)', 1); box(276, 82, 10, 14, '#f0b060', 1); glow(281, 89, 30, 0.4);
        g.save(); g.beginPath(); g.rect(-900, -400, 1214, 1200); g.clip(); const x = lerp(70, 340, cl(s / 7.4)); person('levi', x - 38, 236, { step: now * 6 + 1, h1: [24, -34], lean: 0.12 }); knife(x - 13, 201, 1.2); person('simeon', x, 240, { step: now * 6, h1: [24, -34], lean: 0.12 }); knife(x + 25, 205, 1.2); g.restore();
      });
    },
    /** 小狮子上山坡，越走越大，卧下 */
    lion({ now, p }) {
      const v = cam(p, now), u = p.up, x = lerp(60, 292, u); sky('dawn', v, now, { sun: [320, 108, 20], hills: ['#a8788a', '#8a6078'] });
      const H = [[-1500, 250], [40, 236], [140, 214], [230, 168], [270, 154], [330, 154], [380, 170], [480, 222], [1900, 250]];
      lens(v, 1, () => { poly([...H, [1900, 900], [-1500, 900]], '#8a6a4a'); poly([[-1500, 900], [-1500, 262], [100, 258], [240, 226], [330, 214], [440, 246], [1900, 264], [1900, 900]], '#73563c'); for (let n = 0; n < 26; n++) { const q = -200 + n * 34; limb([[q, onLine(H, q) + 5], [q + 3 + Math.sin(now + n) * 1.5, onLine(H, q) - 9]], '#c9a45c', 2); } lion(x, onLine(H, x) + 4, lerp(0.5, 1.05, u), now, { mane: ramp(u, 0.3, 1), lie: ramp(u, 0.92, 1), go: u > 0.01 && u < 0.92 ? 1 : 0 }); });
    },
    /** 拿着长杖的人站在高处，两边的人走来跪下 */
    rod({ now, p }) {
      const v = cam(p, now), c = p.come; sky('dusk', v, now, { sun: [200, 118, 30], hills: ['#6d4870', '#553a5e'] });
      lens(v, 1, () => {
        poly([[-1500, 900], [-1500, 240], [40, 236], [130, 206], [160, 186], [240, 186], [270, 206], [360, 236], [1900, 240], [1900, 900]], '#5a4048');
        limb([[222, 190], [222, 66]], '#e0b060', 4.4); oval(222, 62, 7, 7, '#f4cf7d'); limb([[214, 72], [230, 72]], '#f4cf7d', 4); person('judah', 200, 190, { h1: [21, -62] });
        const who = ['man', 'woman', 'man2', 'elder', 'woman2', 'servant']; for (let n = 0; n < 12; n++) { const d = n % 2 ? 1 : -1, i = n >> 1, x0 = 200 + d * (72 + i * 34), x = x0 + d * (1 - c) * 130, kn = ramp(c, 0.8, 1); person(who[(n * 5 + i) % 6], x, 246 + (i % 2) * 8, { k: 0.86, face: -d, sit: kn, seat: 12, legs: kn > 0.5 ? 'cross' : 'front', lean: kn * 0.75, nod: kn * 0.3, step: c > 0.02 && c < 0.8 ? now * 6 + n : null, h1: kn > 0.4 ? [34, -8] : undefined }); }
      });
    },
    /** 葡萄园：驴拴在藤上；一个人在大缸里洗袍子 */
    vine({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [70, 20, 17], hills: ['#8fae8a', '#7a9a6c'] });
      lens(v, 0.8, () => { for (let r = 0; r < 2; r++) for (let n = -8; n < 26; n++) { oval(n * 40 + r * 18, 206 + r * 9, 22, 11, r ? '#5f8f4a' : '#739f5a'); } });
      lens(v, 1, () => {
        flat(222, '#b8945c'); g.beginPath(); g.moveTo(340, 238); g.quadraticCurveTo(328, 196, 346, 172); g.quadraticCurveTo(352, 156, 338, 140); g.strokeStyle = '#6b4a30'; g.lineWidth = 10; g.lineCap = 'round'; g.stroke(); limb([[338, 142], [270, 132], [206, 138]], '#6b4a30', 5); limb([[340, 146], [410, 130], [470, 140]], '#6b4a30', 5); for (const x of [212, 462]) limb([[x, 238], [x, 126]], '#8a6442', 5);
        for (let n = 0; n < 34; n++) { const x = 204 + n * 8.1; leaf(x, 130 + RN[n] * 20 + Math.sin(now + n) * 0.8, 11, n % 3 ? '#5f8f4a' : '#7bab58'); } for (let n = 0; n < 9; n++) grapes(218 + n * 29, 156 + RN[n + 7] * 8, 1.15, n % 2 ? '#7a2f5a' : '#5a2a5f');
        donkey(268, 242, 1.05, now, { c: '#a59690' }); limb([[302, 190], [320, 206], [336, 200]], '#d8b777', 2.4); limb([[331, 197], [343, 201]], '#d8b777', 4);
        // 大缸和洗袍子的人
        const q = Math.sin(now * 2.2) * 6 * p.dip; person('youngjudah', 84, 242, { lean: 0.42, nod: 0.3, h1: [40, -34 + q], h2: [36, -30 + q] }); poly([[122, 206], [130, 242], [178, 242], [186, 206]], '#a8744a'); oval(154, 206, 32, 8, '#c08a58'); oval(154, 206, 27, 6, '#8a2348');
        poly([[118, 200 + q], [134, 198 + q], [150, 208], [140, 212], [124, 210]], '#d9a0ac'); poly([[122, 202 + q], [134, 199 + q], [142, 206], [128, 208]], '#f3ead9'); for (let n = 0; n < 4; n++) { const u = (((now * 0.7 + n / 4) % 1) + 1) % 1; oval(148 + n * 7, 204 - Math.sin(u * Math.PI) * 9 * p.dip, 1.8, 1.8, '#a83058'); } grapes(204, 230, 1.2); grapes(216, 234, 1.2, '#5a2a5f');
      });
    },
    /** 海边：船靠过来，一个放羊的人站在岸上 */
    harbour({ s, now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [310, 30, 17], hills: null });
      lens(v, 1, () => { sea(0, now, { base: 176 }); ship(lerp(420, 326, ramp(s, 0, 7)), 196, 0.72, { now, sail: 1 }); ship(470, 184, 0.34, { now, sail: 1 }); sea(1, now, { base: 184 }); sea(2, now, { base: 190 }); poly([[-1500, 900], [-1500, 200], [40, 204], [130, 214], [190, 232], [230, 262], [250, 900]], '#d8b984'); poly([[-1500, 900], [-1500, 226], [60, 230], [150, 246], [200, 300], [200, 900]], '#c4a26c'); house(-30, 214, 0.9); house(30, 214, 0.75); S.palm(-86, 220, 0.9, now); person('zebulun', 122, 234, { h1: [21, -54], nod: -0.06 }); staff(143, 232, 86, 1); sheep(84, 238, 0.95, now, '#f2ead9', 1, 0.6); sheep(56, 246, 1, now); });
    },
    /** 驴卧在两个羊圈中间；后来扛着重担走 */
    folds({ now, p }) {
      const v = cam(p, now), l = p.load, up = ramp(l, 0.15, 0.5); sky('noon', v, now, { sun: [90, 20, 16], hills: ['#a8b888', '#8fa66e'] });
      lens(v, 1, () => {
        flat(218, '#9fb06a'); for (const x0 of [30, 268]) { for (let n = 0; n < 3; n++) sheep(x0 + 24 + n * 26, 224, 0.8, now, '#f2ead9', n % 2 ? 1 : -1, 0.3); for (let n = 0; n < 11; n++) for (let r = 0; r < 2; r++) box(x0 - 2 + n * 10 + r * 4, 226 + r * 8, 11, 8, (n + r) % 2 ? '#a89078' : '#947c66', 3); }
        const x = 200 + ramp(l, 0.5, 1) * 26; if (up < 0.6) { for (const q of [-14, 14]) limb([[200 + q, 244], [200 + q + 12, 250]], '#7a6d68', 6); put(200, 268, 1.1, () => donkey(0, 0, 1, now, {})); poly([[150, 252], [250, 252], [262, 300], [140, 300]], '#9fb06a'); for (let n = 0; n < 9; n++) limb([[152 + n * 12, 258], [154 + n * 12 + Math.sin(now + n), 246]], '#7d9450', 2.4); } else { donkey(x, 262, 1.1, now, { go: 1 }); put(x, 262 - 46, 1, () => { box(-30, -20, 28, 26, '#8a5f3e', 6); box(0, -20, 26, 26, '#a5744a', 6); box(-18, -40, 32, 22, '#c08a58', 6); limb([[-28, -8], [26, -8]], '#e0c890', 2.4); limb([[-2, -42], [-2, 12]], '#e0c890', 2.4); }); person('servant', x + 74, 264, { step: now * 5, h1: [-18, -40], lean: 0.1 }); limb([[x + 40, 210], [x + 56, 224]], '#d8b777', 2); dust(266, now, 0.12); }
      });
    },
    /** 但坐在城门口的石头上，两个人站在他面前争 */
    judge({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: null, hills: ['#a9a0b4', '#9a8a94'] });
      lens(v, 1, () => { flat(222, '#cfae7c'); box(-900, 96, 1000, 130, '#c9a878'); box(300, 96, 1000, 130, '#c9a878'); box(88, 70, 26, 156, '#b8946a'); box(286, 70, 26, 156, '#b8946a'); box(80, 60, 240, 20, '#a8845c'); box(124, 214, 60, 26, '#8f7862', 4); person('dan', 150, 240, { sit: 1, seat: 28, h1: [30, -50 + Math.sin(now * 1.6) * 2] }); person('man2', 236, 242, { face: -1, h1: [26, -58 + Math.sin(now * 3) * 4], lean: 0.08 }); person('woman', 272, 246, { face: -1, h1: [18, -42] }); });
    },
    /** 路上的蛇；马仰起来，骑马的人往后摔 */
    road({ s, now, p }) {
      const v = cam(p, now), r = ramp(s, 2.4, 3.4), fall = ramp(s, 3, 4.6), x = lerp(-10, 176, ramp(s, 0, 2.6)); sky('noon', v, now, { sun: [330, 24, 16], hills: ['#c9a888', '#b59070'] });
      lens(v, 1, () => {
        flat(222, '#caa06a'); poly([[-1500, 232], [1900, 232], [1900, 268], [-1500, 268]], '#dcb87e'); rock(330, 234, 1); bush(392, 234, 0.9);
        const st = ramp(s, 1.6, 2.5), sx = lerp(300, 172, st); g.beginPath(); for (let n = 0; n <= 26; n++) { const q = n / 26, px = sx + q * 84, py = 253 + Math.sin(q * 11 - now * 4) * 5 * (0.4 + q * 0.6); n ? g.lineTo(px, py) : g.moveTo(px, py); } g.strokeStyle = '#4f6a3a'; g.lineWidth = 7; g.lineCap = g.lineJoin = 'round'; g.stroke(); oval(sx - 3, 252 - Math.sin(now * 4) * 2, 7.6, 5, '#5f7d44'); limb([[sx - 10, 252], [sx - 17, 250]], '#c2413c', 1.4);
        rider(x + 14, 250, 1, now, fall > 0 ? null : 'rider', { rear: r * 0.62, go: s < 2.4 });
        if (fall > 0) put(lerp(x + 2, 86, fall), lerp(200, 236, fall * fall) - Math.sin(fall * Math.PI) * 26, 0.86, () => person('rider', 0, 28, { sit: 1, seat: 28, h1: [26, -78], h2: [-20, -76] }), -1.45 * fall);
        if (fall > 0.9) for (let n = 0; n < 5; n++) oval(50 + n * 20, 250 - ramp(s, 4.4, 6) * 14, 14, 6, `rgba(236,210,160,${0.4 * (1 - ramp(s, 5, 7))})`);
      });
    },
    /** 抢东西的人往右跑，迦得在后面追 */
    raid({ s, now, p }) {
      const v = cam(p, now); sky('fire', v, now, { sun: [70, 130, 17], hills: ['#8a4a3a', '#6d382f'] }); const x = lerp(120, 300, cl(s / 7.6));
      lens(v, 1, () => { flat(224, '#8a5a40'); tent(-70, 228, 0.9); tent(20, 226, 0.7); for (let n = 0; n < 3; n++) { const q = x + n * 40, st = now * 9 + n * 2; person('archer', q, 240 + (n % 2) * 7, { step: st, lean: 0.24, h1: [22, -48] }); oval(q - 14, 172 + (n % 2) * 7, 11, 13, '#c9a26a'); limb([[q + 4, 164 + (n % 2) * 7], [q - 12, 162 + (n % 2) * 7]], '#7a5a3a', 2.4); } person('gad', x - 72, 246, { step: now * 10, lean: 0.3, h1: [34, -62] }); limb([[x - 72 + 22, 172], [x - 72 + 60, 186]], '#8a5a34', 4); dust(250, now, 0.2, '240,180,120'); });
    },
    /** 亚设的筐和母鹿：鹿在坡上跳过去 */
    doe({ s, now, p }) {
      const v = cam(p, now), u = ramp(s, 2, 4), x = lerp(120, 300, u); sky('dawn', v, now, { sun: [300, 60, 17], hills: ['#a8b0a0', '#88a080'] });
      lens(v, 1, () => { poly([[-1500, 900], [-1500, 232], [90, 226], [200, 236], [320, 222], [1900, 230], [1900, 900]], '#7fa05c'); for (let n = 0; n < 40; n++) { const q = -220 + n * 22; limb([[q, 238 + RN[n] * 30], [q + 2 + Math.sin(now * 1.4 + n) * 2, 226 + RN[n] * 30]], '#a5c078', 2); if (n % 4 === 0) oval(q + 2, 226 + RN[n] * 30, 3, 3, n % 8 ? '#f2d27a' : '#e8a0a8'); } tree(410, 230, 1.1); limb([[176, 240], [240, 236]], '#7a5a3e', 12); oval(240, 236, 5, 6, '#a07a54');
        poly([[30, 224], [92, 224], [84, 248], [38, 248]], '#a8743f'); limb([[30, 224], [92, 224]], '#d8a860', 4); for (const [a, b, c] of [[40, 219, '#e2b06a'], [58, 215, '#c98f4a'], [76, 219, '#e2b06a'], [50, 213, '#b8405a'], [68, 212, '#8a4a7a']]) oval(a, b, 9, 7, c); limb([[33, 236], [88, 236]], '#8a5a30', 2);
        deer(x, 234 - Math.sin(u * Math.PI) * 46, 1, now, u > 0.02 && u < 0.98 ? 1 : 0); });
    },
    /** 泉水旁的果树，枝条爬过墙；墙外有弓箭手 */
    bough({ s, now, p, B }) {
      const v = cam(p, now), G = B.p.shoot > 0.5 ? 1 : ramp(s, 0.6, 6), sh = p.shoot; sky(sh > 0.5 ? 'dusk' : 'day', v, now, { sun: sh > 0.5 ? [330, 120, 16] : [60, 20, 16], hills: sh > 0.5 ? ['#7a5474', '#614260'] : ['#a0b498', '#88a27c'] });
      lens(v, 1, () => {
        flat(224, sh > 0.5 ? '#8a6a50' : '#a8a066'); oval(70, 246, 52, 11, '#4f97b0'); oval(70, 244, 44, 8, '#86c4d2'); for (let n = 0; n < 3; n++) { const u = (((now * 0.4 + n / 3) % 1) + 1) % 1; limb([[50 + n * 14, 246 - u * 6], [60 + n * 14, 246 - u * 6]], `rgba(240,250,250,${1 - u})`, 1.6); } rock(24, 244, 0.7);
        limb([[122, 242], [120, 190], [128, 150]], '#6b4a30', 11); limb([[122, 196], [96, 158]], '#6b4a30', 6); limb([[126, 172], [150, 140]], '#6b4a30', 6); for (const [x, y, r] of [[96, 148, 22], [126, 132, 27], [152, 138, 20], [112, 116, 18]]) oval(x, y, r, r * 0.86, '#4f8a4a');
        for (let r = 0; r < 5; r++) for (let n = 0; n < 8; n++) box(180 + n * 10 - (r % 2) * 3, 156 + r * 16, 11, 16, (n + r) % 2 ? '#b89c80' : '#a58a70', 2); box(174, 150, 88, 9, '#c9ae90', 2);
        const br = [[140, 134], [172, 120], [212, 118], [252, 124], [276, 146], [284, 178]], m = G * 5; for (let n = 0; n < 5; n++) { if (n > m) break; const t = cl(m - n), a = br[n], b = br[n + 1], e = [lerp(a[0], b[0], t), lerp(a[1], b[1], t)]; limb([a, e], '#6b4a30', 6 - n * 0.7); } for (let n = 0; n < 18; n++) { const q = n / 18; if (q > G) break; const t = q * 5, i = Math.floor(t), x = lerp(br[i][0], br[i + 1][0], t - i), y = lerp(br[i][1], br[i + 1][1], t - i); oval(x, y + (n % 2 ? 9 : -7) + Math.sin(now * 1.2 + n) * 0.8, 12, 9, n % 3 ? '#5a9a52' : '#74b060', 0.3); if (n % 3 === 1 || n === 17) oval(x + 3, y + 13, 5.4, 6, '#d8553f'); }
        if (sh > 0.05) for (const [x, y, d] of [[356, 240, 0], [398, 248, 0.45]]) { person('archer', x + (1 - sh) * 90, y, { face: -1, h1: [38, -78], h2: [6, -76], step: sh < 0.95 ? now * 6 : null }); heldBow(x - 38 + (1 - sh) * 90, y - 78, 74, 1); if (sh > 0.9) { const u = (((now * 0.7 + d) % 1) + 1) % 1, ax = lerp(x - 44, 274, u), ay = lerp(y - 80, 158, u) - Math.sin(u * Math.PI) * 10; limb([[ax, ay], [ax + 26, ay + 1]], '#e6d3a0', 2.4); poly([[ax - 6, ay], [ax + 2, ay - 4], [ax + 2, ay + 4]], '#cfd6da'); } }
      });
    },
    /** 坑：从坑口推到坑底，一个孩子抬着头 */
    pit({ now, p }) {
      const v = cam(p, now); S.wash(['#8fb8cc', '#dcd0a8', '#e6c48a'], -140, 120);
      lens(v, 1, () => { for (const [w, x] of [['simeon', 96], ['levi', 66], ['youngjudah', 304], ['gad', 336]]) person(w, x, 110, { k: 0.8, face: x < 200 ? 1 : -1, lean: 0.32, nod: 0.3 }); poly([[-1500, 900], [-1500, 108], [132, 108], [142, 150], [136, 200], [146, 252], [254, 252], [264, 200], [258, 150], [268, 108], [1900, 108], [1900, 900]], '#6b4a38'); poly([[132, 108], [142, 150], [136, 200], [146, 252], [254, 252], [264, 200], [258, 150], [268, 108]], '#33232a'); poly([[150, 108], [230, 108], [238, 252], [168, 252]], 'rgba(255,226,160,.13)'); limb([[-1500, 109], [132, 109]], '#c9a26a', 5); limb([[268, 109], [1900, 109]], '#c9a26a', 5); for (let n = 0; n < 26; n++) { const x = n % 2 ? -60 + RN[n] * 170 : 290 + RN[n] * 170; oval(x, 126 + RN[n + 30] * 150, 8, 4, '#573a2e'); } for (let n = 0; n < 6; n++) oval(158 + n * 16, 252, 8, 3, '#4a3436'); person('boyjoseph', 196, 252, { k: 0.8, nod: -0.4, lean: -0.08, h1: [15, -82 + Math.sin(now * 1.2) * 3] }); });
    },
    /** 约瑟拿着弓，手没有抖；光从上面来 */
    bow({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: null, hills: ['#6d4870', '#553a5e'] });
      lens(v, 1, () => { poly([[-1500, 900], [-1500, 244], [60, 236], [200, 226], [340, 236], [1900, 244], [1900, 900]], '#5f464e'); above(206, 200, 0.25 + 0.75 * p.near, now); for (let n = 0; n < 6; n++) put(258 + n * 22, 236 + RN[n] * 14, 1, () => { limb([[0, 0], [9, -26]], '#e6d3a0', 2); poly([[7, -26], [12, -34], [13, -24]], '#b8433a'); }); person('boyjoseph', 200, 234, { h1: [38, -80], h2: [4, -76], rim: 0.4 * p.near, rimC: '255,226,160' }); heldBow(238, 154, 84); });
    },
    /** 天上的星，地底下的水：镜头从上往下 */
    bless({ s, now, p }) {
      const v = cam(p, now); S.wash(['#0d1236', '#243066', '#5a5a92'], -160, 210); lens(v, 0.5, () => stars(1, now));
      lens(v, 1, () => { for (let n = 0; n < 24; n++) { const u = (((RN[n] + now * 0.12) % 1) + 1) % 1; limb([[-60 + RN[n + 40] * 520, -90 + u * 280], [-60 + RN[n + 40] * 520, -78 + u * 280]], `rgba(255,232,170,${0.7 * Math.sin(u * Math.PI)})`, 2); } poly([[-1500, 200], [1900, 200], [1900, 246], [-1500, 246]], '#6f8a4a'); box(-1600, 200, 3600, 7, '#94b05e'); poly([[-1500, 244], [1900, 244], [1900, 900], [-1500, 900]], '#22577a'); for (let r = 0; r < 5; r++) for (let n = 0; n < 13; n++) { const x = -160 + n * 62 + Math.sin(now * 0.7 + r) * 10 + (r % 2) * 28; limb([[x - 12, 258 + r * 16], [x, 255 + r * 16], [x + 12, 258 + r * 16]], `rgba(170,220,236,${0.6 - r * 0.08})`, 2.4); } tent(300, 203, 0.7, 1); tent(372, 203, 0.55, 1); for (let n = 0; n < 5; n++) sheep(176 + n * 20, 204 + (n % 2), 0.6, now, '#f2ead9', 1, 0.8); person('woman', 122, 204, { k: 0.72, h1: [18, -46], h2: [14, -50] }); oval(136, 170, 8, 5, '#f3ead9', -0.3); person('child', 98, 204, { k: 0.45 }); tree(34, 204, 0.8); });
    },
    /** 从前：父亲把彩衣披在约瑟身上，哥哥们转开脸 */
    coat({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [80, 26, 16], hills: ['#c0a888', '#a88e6c'] });
      lens(v, 1, () => { flat(222, '#cfae78'); tent(70, 230, 1.1); person('jacobold', 176, 240, { h1: [30, -76], lean: 0.1 }); person('robed', 218, 240, { face: -1, h1: [22, -50] }); ['reuben', 'simeon', 'youngjudah'].forEach((w, i) => person(w, 292 + i * 30, 238 + (i % 2) * 8, { face: 1, nod: 0.24, h1: [15, -56], h2: [13, -52] })); });
    },
    /** 狼：早上到傍晚 */
    wolf({ now, p }) {
      const v = cam(p, now), e = p.eve; sky(e > 0.5 ? 'dusk' : 'dawn', v, now, { sun: [lerp(330, 70, e), 110, 17], hills: ['#8a6a86', '#6a506c'] });
      lens(v, 1, () => { poly([[-1500, 900], [-1500, 240], [80, 232], [170, 196], [300, 196], [380, 232], [1900, 244], [1900, 900]], '#544454'); wolf(214, 200, 1.05, now, { down: 0.8 - 0.8 * Math.abs(Math.cos(now * 0.45)) }); poly([[262, 197], [272, 186], [292, 184], [302, 197]], '#8f7a6a'); limb([[270, 186], [262, 178]], '#a08c7a', 3); fade(ramp(e, 0.4, 0.8), () => { wolf(118, 240, 0.72, now, { c: '#59606f', d: '#424857' }); wolf(66, 246, 0.66, now, { c: '#59606f', d: '#424857' }); }); });
    },
    /** 十二片帐篷，一直铺到天边 */
    tribes({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [330, 96, 15], hills: ['#6d4870', '#553a5e'], y: 180 });
      lens(v, 1, () => { flat(186, '#6a4c50'); const cs = ['#4a3a40', '#5f4a3a', '#3f4a5a', '#5a3a4a']; for (let i = 0; i < 12; i++) { const r = i >> 2, k = 0.34 + r * 0.17, x = -40 + (i % 4) * 160 + (r % 2) * 50, y = 200 + r * 27; tent(x - 40 * k, y - 4, k, 1, cs[i % 4], '#352a32'); tent(x + 80 * k, y, k * 0.9, 1, cs[(i + 1) % 4], '#352a32'); blaze(x + 22 * k, y + 8, 14 * k, 20 * k, now + i, 1); } for (let n = 0; n < 9; n++) person(['man', 'woman', 'elder', 'child'][n % 4], -20 + n * 54, 222 + (n % 3) * 18, { k: 0.3 + (n % 3) * 0.06, face: n % 2 ? 1 : -1 }); });
    },
    /** 麦比拉的田和洞口 */
    field({ now, p }) { const v = cam(p, now); sky('day', v, now, { sun: [330, 20, 17], hills: ['#a9b498', '#92a07e'] }); lens(v, 1, () => { caveHill(now); flat(236, '#b8a064'); for (let n = 0; n < 40; n++) limb([[-240 + n * 24, 254 + (n % 3) * 12], [-238 + n * 24 + Math.sin(now + n), 243 + (n % 3) * 12]], '#d8c07a', 2); tree(66, 246, 1.15); tree(396, 244, 1.05); tree(-20, 240, 0.9); tree(470, 242, 0.95); }); },
    /** 洞里：五块石板，一盏一盏灯亮起来 */
    tomb({ now, p }) {
      const v = cam(p, now); S.wash(['#1d1522', '#33262e', '#4a3738']);
      lens(v, 1, () => { flat(228, '#3a2a30'); for (let n = 0; n < 22; n++) poly([[-300 + n * 46, -60], [-262 + n * 46, -60], [-282 + n * 46, 20 + RN[n] * 40]], '#2a1e28'); [40, 88, 190, 238, 340].forEach((x, i) => { const on = ramp(p.n, i * 0.17, i * 0.17 + 0.2); glow(x, 190, 92, 0.6 * on); box(x - 21, 142, 42, 88, on > 0.4 ? '#a58c74' : '#5a4a48', 6); box(x - 16, 148, 32, 76, on > 0.4 ? '#8f765f' : '#4c3e40', 4); oil(x - 2, 240, 0.72, now + i, on); }); });
    },
    /** 路边一块石头，拉结的坟；路往前去 */
    stone({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [80, 130, 18], hills: ['#8a6480', '#6d4d6c'] }); lens(v, 0.8, () => { for (const [x, y, k] of [[330, 206, 0.5], [362, 202, 0.45], [392, 206, 0.5]]) house(x, y, k, 0.8); }); lens(v, 1, () => { flat(222, '#9a6d58'); poly([[60, 900], [120, 300], [220, 246], [330, 224], [350, 224], [270, 252], [230, 300], [330, 900]], '#c08e6a'); poly([[146, 242], [142, 212], [152, 186], [170, 178], [186, 190], [194, 216], [192, 242]], '#c4ae94'); poly([[174, 242], [176, 200], [170, 178], [186, 190], [194, 216], [192, 242]], '#9c866e'); bush(112, 244, 0.9, '#7d7a50'); for (const [x, y] of [[206, 243], [216, 246], [211, 240]]) { limb([[x, y], [x + 1 + Math.sin(now + x), y - 13]], '#7d8a50', 1.8); oval(x + 1 + Math.sin(now + x), y - 14, 3, 3, '#f0d0a0'); } }); },
    /** 他把脚收回床上，躺下。灯还亮着 */
    last({ now, p }) {
      const v = cam(p, now), d = p.down, c = p.close, st = c > 0.03 && c < 0.97 ? now * 6 : null; shell(v, now, 1);
      lens(v, 1, () => {
        glow(150, 190, 230, 0.32); bedBack();
        row(now, { ...ROOM, gap: 1, heads: 0.5 }, ['josephlord']); stool(now, 0, 1);
        person('jacobold', 66, 206, { sit: 1, seat: 13, lean: lerp(-0.12, -1.36, d), nod: lerp(0.1, 0.05, d), h1: [lerp(20, -4, d), lerp(-22, -23, d)], h2: [lerp(14, -8, d), -19], breath: (1 - ramp(d, 0.6, 1)) * Math.sin(now * 1.2) }); poly([[58, 183], [92, 180], [128, 188], [137, 200], [137, 208], [52, 208], [52, 190]], '#b8704a'); limb([[60, 186], [92, 183], [127, 191]], '#e0b878', 2.4);
        person('josephlord', lerp(X(10), 118, c), lerp(239, 247, ramp(c, 0, 0.2)), { face: -1, step: st, lean: 0.05 + 0.42 * ramp(c, 0.85, 1), nod: 0.3, h1: c > 0.85 ? [36, -52] : undefined });
      });
      g.fillStyle = 'rgba(14,8,30,.24)'; g.fillRect(-1600, -900, 3600, 2200); lens(v, 1, () => glow(172, 192, 150, 0.34));
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
