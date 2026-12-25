// 《撒母耳记上》第 22 章，「讲成故事」的写法：四百个走投无路的人进了大卫的山洞；多益把看见的说了出来，挪伯空了；逃出来的那一个来到火堆边，大卫说，都是因为我。
// 镜头：p 里的 cx、cy、z。人物长相在 bible-stage.js 的 FOLK；亚希米勒、多益和 21 章长得一样。挪伯的事只画空了的树下、空了的街。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';

/** 扫罗比别人高一头：身量统一是常人的 1.2 倍；手和座位留在原来的地方，拿着的矛才对得上。远景里另给 big */
const tall = (S) => { const { person } = S; S.person = (who, x, y, { big, ...o } = {}) => { const k = o.k ?? 1, K = big ?? (k >= 1 && k < 1.2 ? 1.2 : k); if (!/^saul/.test(who) || K === k) return person(who, x, y, o); const r = k / K, q = (h) => h && [h[0] * r, h[1] * r]; person(who, x, y, { ...o, k: K, h1: q(o.h1), h2: q(o.h2), seat: (o.seat ?? 14) * r }); }; return S; };

const linen = (skin, hair, beard, sash) => ({ ...FOLK.elder, skin, hair, beard, top: '#f3eee0', cloth: '#f3eee0', shade: '#cfc8b4', sash, edge: '#e8b84a', wrap: '#fbf7ea', band: sash });
const MORE = {
  ahimelech: { ...linen('#a56d47', '#b9b0a4', '#b9b0a4', '#3f5f9f'), band: '#e8b84a' }, pr1: linen('#a26a44', '#2a1c1a', '#2a1c1a', '#7a3f7a'), pr2: linen('#b07850', '#efe9dd', 1, '#3f8f8a'), pr3: linen('#96603c', '#5a4636', '#5a4636', '#3f5f9f'),
  abiathar: { ...FOLK.servant, gown: 1, skin: '#b07850', hair: '#2a1c1a', cloth: '#f3eee0', top: '#f3eee0', shade: '#cfc8b4', sash: '#6f8fb0', edge: '#e8b84a' },
  doeg: { ...FOLK.man, skin: '#9a623f', hair: '#17110f', beard: '#17110f', top: '#5a3a2c', cloth: '#5a3a2c', shade: '#43291f', sash: '#b5502e', edge: '#b98a4a', wrap: '#8f3f2a', band: '#2b1c18' },
  jesse: { ...FOLK.elder, cloth: '#a4693f', top: '#a4693f', shade: '#80502f', sash: '#e9dcc0', wrap: '#e6d3ae', band: '#80502f' }, eliab: { ...FOLK.brother, cloth: '#8f3f3a', top: '#8f3f3a', shade: '#6f2e2c', sash: '#e0b860', hair: '#4a2a1e', beard: '#4a2a1e' }, abinadab: { ...FOLK.man, cloth: '#4f7a72', top: '#4f7a72', shade: '#3b5e58', sash: '#d9c08a', hair: '#3a231b', beard: '#3a231b' }, mother: { ...FOLK.naomi, top: '#8a6f94', cloth: '#8a6f94', shade: '#6d5676', wrap: '#d3c3da', band: '#6d5676' },
  moabking: { ...FOLK.man, top: '#8f4f2f', cloth: '#8f4f2f', shade: '#6f3b22', sash: '#e0b050', edge: '#f4cf7d', crown: 1, beard: '#4a3024', hair: '#4a3024' }, gad: { ...FOLK.elder, hair: '#6a5a4c', beard: '#6a5a4c', top: '#8c5a3f', cloth: '#8c5a3f', shade: '#6d442f', sash: '#d9c49a', wrap: '#e8dcc0', band: '#6d442f' },
  poor: { ...FOLK.servant, top: '#8a7a64', cloth: '#a08f76', shade: '#7f705a', sash: '#5a4636', beard: '#1d1518' }, poor2: { ...FOLK.man, top: '#6f6a5c', cloth: '#6f6a5c', shade: '#565246', sash: '#8a5a3a' },
};
const COLS = ['#8a7a64', '#6f6a5c', '#a08358', '#5d7a78', '#8f3f3a', '#6f7f3f', '#a56c34', '#7a4a6a'], SKN = ['#94603d', '#a56b45', '#a26a44', '#b07850'], HAIR = ['#1d1518', '#2f211c', '#d8cfb8', '#6a5a4c', '#8a3a2a'];

const CAVE = { cx: 200, cy: 150, z: 1, fam: 0, full: 0, grab: 0, old: 0 };
const TREE = { cx: 200, cy: 150, z: 1, doeg: 0, st: 0, up: 0, run: 1, pt: 0, wind: 0 };
const COURT = { cx: 200, cy: 150, z: 1, come: 1, st: 0, up: 0, head: 0, pt: 0, turn: 0, dt: 0 };
const CAMP = { cx: 200, cy: 150, z: 1, come: 1, stand: 1, cape: 0, talk: 0, low: 0, sit: 0, reach: 0 };
const START = {
  cave: CAVE, climb: { cx: 200, cy: 150, z: 0.9 }, caveB: { ...CAVE, fam: 1, full: 0 }, hill: { cx: 200, cy: 150, z: 0.95 }, faces: { cx: 200, cy: 150, z: 0.9 }, caveC: { ...CAVE, fam: 1, full: 1 },
  pass: { cx: 200, cy: 150, z: 0.85 }, moab: { cx: 200, cy: 150, z: 1, ok: 0 }, door: { cx: 200, cy: 150, z: 1, x: 250 }, look: { cx: 200, cy: 150, z: 1.2 }, gad: { cx: 200, cy: 150, z: 1 }, wood: { cx: 200, cy: 150, z: 0.8 },
  tree: { ...TREE, run: 0 }, gift: { cx: 200, cy: 150, z: 1, lie: 0 }, giftB: { cx: 200, cy: 150, z: 1, lie: 1 }, arrive: { cx: 200, cy: 150, z: 0.8 }, court: { ...COURT, come: 0 }, courtB: { ...COURT, head: 1 },
  after: { cx: 200, cy: 140, z: 1 }, street: { cx: 200, cy: 150, z: 0.9 }, flee: { cx: 200, cy: 150, z: 0.95 }, camp: { ...CAMP, come: 0, stand: 0 }, wall: { cx: 200, cy: 150, z: 1 }, campB: CAMP, dawn: { cx: 200, cy: 150, z: 0.9 },
};
export const BEATS = chain(START, [
  ['亚杜兰有一个山洞', 'cave', 7, { cx: 200, cy: 150, z: 0.9 }],
  ['外面有脚步声。他抓住了剑', 'cave', 6, { cx: 152, cy: 176, z: 2.1, grab: 1 }],
  ['是他的哥哥们', 'cave', 7, { cx: 224, cy: 152, z: 1.15, fam: 1, grab: 0 }],
  ['过了几天，又有人找来', 'climb', 8, { cx: 214, cy: 152, z: 1.25 }],
  ['火堆旁边坐满了', 'caveB', 7, { cx: 206, cy: 148, z: 1.0, full: 1 }],
  ['跟着他的约有四百人', 'hill', 8, { cx: 200, cy: 152, z: 0.8 }],
  ['四百张脸看着大卫', 'faces', 7, { cx: 200, cy: 158, z: 1.25 }],
  ['可是父亲已经老了', 'caveC', 6, { cx: 214, cy: 164, z: 2.0, old: 1 }],
  ['大卫带他们翻过山', 'pass', 8, { cx: 214, cy: 156, z: 1.2 }],
  ['他对摩押王说', 'moab', 8, { cx: 214, cy: 156, z: 1.35 }],
  ['两个老人站在门口', 'door', 7, { cx: 176, cy: 156, z: 1.35, x: 340 }],
  ['大卫回头看了一次', 'look', 6, { cx: 214, cy: 156, z: 1.9 }],
  ['后来，先知迦得对他说', 'gad', 7, { cx: 204, cy: 156, z: 1.4 }],
  ['进了哈列的树林', 'wood', 7, { cx: 214, cy: 156, z: 1.05 }],
  ['扫罗听见了消息', 'tree', 7, { cx: 200, cy: 146, z: 0.85, run: 1 }],
  ['他坐在基比亚的一棵柽柳树下', 'tree', 7, { cx: 150, cy: 164, z: 1.8 }],
  ['把田地和葡萄园给你们每一个人', 'tree', 7, { cx: 196, cy: 158, z: 1.25, st: 1 }],
  ['你们竟都串通起来反对我', 'tree', 5, { cx: 158, cy: 146, z: 2.0, up: 1, st: 1 }],
  ['立约的时候，没有人告诉我', 'tree', 7, { cx: 236, cy: 152, z: 1.55, st: 0.5 }],
  ['风吹过来，树枝晃了一下', 'tree', 6, { cx: 230, cy: 88, z: 1.4, st: 0, up: 0, wind: 1 }],
  ['有一个人往前走了一步', 'tree', 7, { cx: 292, cy: 156, z: 1.6, doeg: 1, wind: 0 }],
  ['去见祭司亚希米勒', 'tree', 6, { cx: 232, cy: 154, z: 1.45, pt: 1 }],
  ['替大卫求问了耶和华', 'gift', 7, { cx: 206, cy: 156, z: 1.4 }],
  ['扫罗派人去了挪伯', 'arrive', 7, { cx: 200, cy: 154, z: 1.15 }],
  ['从太阳底下走到树荫里', 'court', 7, { cx: 252, cy: 150, z: 1.0, come: 1 }],
  ['亚希突的儿子，请听', 'court', 6, { cx: 222, cy: 156, z: 1.5, head: 0.3 }],
  ['你给了他饼和剑', 'court', 6, { cx: 166, cy: 152, z: 1.9, pt: 1 }],
  ['亚希米勒没有求饶', 'court', 6, { cx: 262, cy: 154, z: 2.1, pt: 0, head: 1 }],
  ['他是王的女婿', 'court', 6, { cx: 236, cy: 154, z: 1.25 }],
  ['那天大卫站在他面前', 'giftB', 7, { cx: 206, cy: 156, z: 1.3 }],
  ['你的仆人都一点不知道', 'courtB', 6, { cx: 258, cy: 152, z: 1.7 }],
  ['扫罗听完了，握紧了矛', 'courtB', 6, { cx: 176, cy: 180, z: 3.0 }],
  ['亚希米勒，你一定要死', 'courtB', 6, { cx: 206, cy: 142, z: 1.35, up: 1 }],
  ['扫罗转向身边的护卫', 'courtB', 6, { cx: 116, cy: 148, z: 1.4, turn: 1, pt: 1 }],
  ['护卫站着，手垂在身边', 'courtB', 7, { cx: 40, cy: 180, z: 2.2, pt: 0 }],
  ['扫罗又看着多益', 'courtB', 6, { cx: 118, cy: 150, z: 1.9, pt: 0.7, dt: 1 }],
  ['多益转了过去', 'after', 8, { cx: 206, cy: 150, z: 1.05 }],
  ['挪伯的街上没有人了', 'street', 8, { cx: 212, cy: 156, z: 1.25 }],
  ['绳子上还晒着衣服', 'street', 7, { cx: 344, cy: 164, z: 2.0 }],
  ['有一个人逃了出来', 'flee', 7, { cx: 206, cy: 158, z: 1.4 }],
  ['火堆旁的人都站了起来', 'camp', 7, { cx: 216, cy: 152, z: 1.05, come: 1, stand: 1 }],
  ['说完，他就说不下去了', 'camp', 6, { cx: 252, cy: 158, z: 1.9, low: 1 }],
  ['大卫想起那天，墙边站着的', 'wall', 7, { cx: 246, cy: 152, z: 1.6 }],
  ['就知道他一定会告诉扫罗', 'campB', 6, { cx: 188, cy: 156, z: 2.0, low: 1, talk: 0.5 }],
  ['你父亲全家的人丧命', 'campB', 6, { cx: 126, cy: 234, z: 2.3, talk: 0, cx: 214, cy: 156, z: 1.6, talk: 1, low: 0.6 }],
  ['大卫脱下外衣，给他披上', 'campB', 8, { cx: 232, cy: 164, z: 1.8, cape: 1, talk: 0, reach: 1, low: 0.5 }],
  ['因为要夺我命的人，就是要夺你命', 'campB', 7, { cx: 226, cy: 158, z: 2.3, reach: 0.6, low: 0.2 }],
  ['火堆旁多坐了一个人', 'campB', 8, { cx: 200, cy: 146, z: 0.88, sit: 1, reach: 0, low: 0 }],
  ['天快亮的时候，又有人跑进树林', 'dawn', 8, { cx: 220, cy: 154, z: 1.15 }],
]);

const sets = (K) => {
  const { g } = K, S = tall(bibleStage(K, MORE)), { poly, limb, box, oval, glow, fade, put, wash, lens, person, tree, cam, flat, sky, house, jar, bush, rock, blaze } = S;
  const br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5, moving = (a, b) => Math.abs(a - b) > 0.02, ov = (x) => ((x % 1) + 1) % 1;
  const spear = (x, y, h) => { limb([[x, y], [x, y - h]], '#7a5030', 3); poly([[x - 4, y - h], [x, y - h - 16], [x + 4, y - h]], '#d5dadb'); };
  /** 扫罗的矛：杆子中间有一段金色，每一章都一样 */
  const kspear = (x, y, h = 112, rot = 0) => { spear(x, y, h, rot); put(x, y, 1, () => limb([[0, -h * 0.4], [0, -h * 0.52]], '#c9a04a', 4.2), rot); };
  const loaf = (x, y, k = 1) => put(x, y, k, () => { oval(0, 0, 14, 6, '#b8743a'); oval(0, -1.6, 13, 4.8, '#d9994f'); for (const u of [-6, 0, 6]) limb([[u - 2, -4], [u + 2, -1]], '#f0c480', 1.6); });
  const sword = (x, y, len, rot = 0, k = 1) => put(x, y, k, () => { poly([[6, -5], [len - 14, -4], [len, 0], [len - 14, 4], [6, 5]], '#b9c3c8'); poly([[6, 0], [len - 6, 0], [len - 14, 4], [6, 5]], '#8f9ca4'); box(0, -13, 7, 26, '#c9943c', 2); box(-24, -3.4, 25, 6.8, '#6b3f2a', 2); for (const u of [-20, -14, -8]) limb([[u, -3], [u + 3, 3]], '#c9943c', 1.6); oval(-27, 0, 5, 5.6, '#c9943c'); }, rot);
  /** 远处的一个人：身子、头，没有手脚 */
  const mini = (x, y, k, n) => { box(x - 3.4 * k, y - 14 * k, 6.8 * k, 14 * k, COLS[n % 8], 2.6 * k); oval(x, y - 16.6 * k, 2.9 * k, 3.1 * k, HAIR[n % 5]); oval(x + 0.8 * k, y - 16.2 * k, 2.1 * k, 2.5 * k, SKN[n % 4]); };
  /** 披着的外衣 */
  const cape = (x, y, f, c = '#6b4a34', d = '#523726') => put(x, y, 1, () => { poly([[-13, -83], [-2, -88], [9, -84], [4, -66], [2, -14], [-19, -12], [-17, -60]], c); poly([[-13, -83], [-17, -60], [-19, -12], [-9, -13], [-8, -62]], d); limb([[-12, -83], [9, -84]], '#c9a26a', 2.4); }, 0, f);
  const grass = (y0, now, c, d, n0 = 70) => { for (let n = 0; n < n0; n++) { const x = -420 + RN[n] * 1400, y = y0 + RN[n + 90] * 60, w = Math.sin(now * 1.4 + x * 0.02) * 2.4; limb([[x, y], [x + w, y - 7 - RN[n + 180] * 5]], n % 3 ? c : d, 1.7); } };
  /** 柽柳：弯的老树干，垂下来的细枝，带一点粉 */
  const tamarisk = (x, y, k, now, wind = 0, dim = 0) => put(x, y, k, () => { poly([[-15, 0], [-9, -40], [-16, -84], [-4, -90], [4, -54], [16, -92], [25, -86], [12, -40], [15, 0]], dim ? '#3d2c30' : '#6b4c3c'); limb([[-10, -84], [-44, -116]], dim ? '#3d2c30' : '#6b4c3c', 8); limb([[20, -88], [56, -118]], dim ? '#3d2c30' : '#6b4c3c', 8);
    const A = dim ? ['#4a4a48', '#5a5550', '#6a5560'] : ['#7f9a6e', '#93ab7c', '#d0a0a0']; for (const [u, v, r, q] of [[-66, -112, 30, 0], [70, -114, 30, 0], [-30, -136, 34, 0], [34, -138, 34, 1], [0, -150, 32, 1], [-52, -124, 24, 1], [56, -128, 24, 1]]) oval(u, v, r * 1.2, r * 0.84, A[q]);
    for (let n = 0; n < 34; n++) { const u = -98 + n * 6, top = -128 - 22 * Math.sin((n / 33) * Math.PI), len = 26 + RN[n] * 22, w = Math.sin(now * (1.1 + wind * 1.6) + n * 0.5) * (3 + 9 * wind) + wind * 8; g.beginPath(); g.moveTo(u, top); g.quadraticCurveTo(u + w * 0.3, top + len * 0.6, u + w, top + len); g.strokeStyle = A[n % 3]; g.lineWidth = 4.4; g.lineCap = 'round'; g.stroke(); } });
  const fire = (x, y, k, now) => { limb([[x - 17 * k, y + 1], [x + 15 * k, y - 5 * k]], '#5a3a28', 5 * k); limb([[x - 14 * k, y - 5 * k], [x + 18 * k, y + 1]], '#6b4530', 5 * k); blaze(x, y - 2, 24 * k, 34 * k, now); };

  // ── 山洞里 ──
  const cave = ({ s, now, p, B }) => {
    const v = cam(p, now), lit = B.set === 'cave' ? Math.max(0.35, p.fam) : 1; wash(['#1a1424', '#2a2030', '#3a2a34']);
    lens(v, 1, () => {
      flat(232, '#33252e');
      // 洞口：外面的天
      g.save(); g.beginPath(); g.moveTo(312, 240); g.bezierCurveTo(300, 180, 318, 128, 356, 122); g.bezierCurveTo(402, 118, 424, 178, 418, 240); g.closePath(); g.clip(); box(290, 100, 150, 150, '#8fc0d4'); oval(400, 214, 70, 22, '#9aa475'); box(290, 218, 150, 30, '#c4b07c'); g.restore();
      glow(364, 186, 130, 0.45, '190,220,230'); poly([[318, 236], [416, 236], [330, 290], [150, 290]], 'rgba(200,220,220,.1)');
      for (const [x, y, k] of [[-40, 60, 1], [70, 44, 1.2], [190, 38, 0.9], [270, 50, 1.1], [470, 60, 1]]) poly([[x - 26 * k, y - 60], [x + 26 * k, y - 60], [x + 4 * k, y + 32 * k]], '#231a2a'); for (let n = 0; n < 14; n++) limb([[-300 + n * 62 + RN[n] * 30, 90 + RN[n + 9] * 90], [-286 + n * 62 + RN[n] * 30, 104 + RN[n + 9] * 90]], '#4a3640', 3);
      glow(182, 196, 170, 0.5 * lit, '255,160,90');
      const go = B.at.startsWith('是他的') && s < 4.4, full = p.full;
      if (full > 0.02) for (let n = 0; n < 15; n++) { if (n === 4 || n === 5) continue; const back = n < 9, x = back ? -44 + n * 42 : [-70, -20, 284, 336, 384, 424][n - 9], a = ramp(full, n * 0.045, 0.3 + n * 0.045); if (a > 0.01) fade(a, () => person(['poor', 'man', 'poor2', 'brother2', 'man2', 'poor', 'elder', 'poor2', 'servant'][n % 9], x, back ? 226 : 250, { k: back ? 0.86 : 0.95, sit: 1, seat: 14, face: x < 170 ? 1 : -1, breath: br(now, n), nod: 0.05 })); }
      if (p.fam > 0.01) [['eliab', 226, 1.2], ['abinadab', 256, 0.9], ['jesse', 292, 0.5], ['mother', 320, 0.15]].forEach(([w, x1, d], n) => { const x = lerp(x1 + 150, x1, B.at.startsWith('是他的') ? ramp(s, 0.3 + n * 0.35, 3 + n * 0.45) : 1), gone = B.set === 'caveC' && n < 2; person(w, gone ? x - (n ? 340 : 300) : x, 240 + (n % 2) * 3, { face: gone ? 1 : -1, step: go ? now * 4.8 + n : null, breath: br(now, n), nod: 0.06, k: n > 1 ? 0.96 : 1, lean: n > 1 ? 0.13 : 0, h1: n === 2 ? [20, -46] : B.at.startsWith('是他的') && n === 0 && s > 3 ? [28, -62] : null }); if (n === 2) limb([[x - 20, 242], [x - 20, 180]], '#8a5a34', 3); });
      const st = p.old > 0.5 || p.fam > 0.5 && B.set === 'cave' ? 1 : 0, gr = p.grab; if (st < 0.5) box(126, 226, 32, 14, '#4f3a42', 4); person('david', st && p.old > 0.5 ? 248 : 142, 242, { face: 1, sit: st ? 1 - (p.old > 0.5 ? 1 : ramp(p.fam, 0.55, 1)) : 1, seat: 18, lean: 0.06 + gr * 0.12, breath: br(now) + gr * 0.5, nod: p.old > 0.5 ? 0.14 : 0.05, h1: gr > 0.05 ? [lerp(17, 30, gr), lerp(-29, -34, gr)] : p.old > 0.5 ? [23, -50] : null });
      if (gr > 0.05) sword(172, 208, 74, -0.62 - 0.1 * gr); else if (p.old < 0.5) sword(98, 236, 74, -0.05); fire(184, 240, 0.9, now);
    });
  };
  // ── 柽柳树下 ──
  const ground = (v, now, p, o = {}) => { sky(o.kind ?? 'noon', v, now, { sun: o.sun ?? [340, 44, 16], hills: o.hills ?? ['#b9b48c', '#a39f74'], y: 200 }); };
  const tree22 = ({ s, now, p, B }) => {
    const v = cam(p, now); ground(v, now, p); lens(v, 0.7, () => { for (const [x, k] of [[-120, 0.8], [-60, 1], [360, 0.8], [420, 0.95]]) house(x, 214, k); });
    lens(v, 1, () => {
      flat(218, '#cdb67c'); grass(246, now, '#dcc88e', '#a89a5e', 60); oval(170, 244, 190, 22, 'rgba(80,70,50,.26)'); tamarisk(186, 236, 1.18, now, p.wind);
      const first = B.at.startsWith('扫罗听见'), rx = first ? lerp(470, 214, ramp(s, 0.3, 3)) : 214;
      for (const [w, x, f, n] of [['soldier', 26, 1, 0], ['man', 62, 1, 1], ['soldier', 304, -1, 2], ['abner', -14, 1, 3], ['man2', 340, -1, 4], ['soldier', 378, -1, 5]]) { person(w, x, 238 + (n % 2) * 4, { face: f, breath: br(now, n), nod: p.wind * 0.12 + 0.03 }); if (w === 'soldier') spear(x + f * 18, 240, 118); }
      if (first || B.at.startsWith('他坐在')) person('servant', rx, 244, { face: -1, step: first && s < 3 ? now * 8 : null, lean: first && s < 3 ? 0.2 : 0.3, breath: br(now, 7), h1: [20, -58] });
      // 扫罗
      const up = p.up; rock(136, 246, 1.05, '#a89078', '#8a745e'); person('saul', 140, 246, { k: 1.04, face: 1, sit: 1 - up, seat: 22, lean: 0.05 + p.st * 0.1, breath: br(now), h1: p.st > 0.02 ? [lerp(17, 35, p.st), lerp(-32, -58 - Math.sin(now * 2.2) * 3, p.st) - up * 14] : null, h2: [27, -46 - up * 10] }); kspear(168, 248, 126);
      // 多益
      const d = p.doeg, dx = lerp(430, 252, d); if (d > 0.02) person('doeg', dx, 246, { face: -1, step: d < 0.98 ? now * 4.6 : null, breath: br(now, 5), nod: 0.06, h1: p.pt > 0.02 ? [lerp(8, 31, p.pt), lerp(-42, -56 - Math.sin(now * 1.7) * 2, p.pt)] : null });
    });
  };
  const court = ({ s, now, p, B }) => {
    const v = cam(p, now); ground(v, now, p, { sun: [330, 70, 17] }); lens(v, 0.7, () => { for (const [x, k] of [[-120, 0.8], [-60, 1], [360, 0.8], [420, 0.95]]) house(x, 214, k); });
    lens(v, 1, () => {
      flat(218, '#d2ba80'); grass(246, now, '#dcc88e', '#a89a5e', 60); oval(170, 244, 190, 22, 'rgba(80,70,50,.26)'); tamarisk(186, 236, 1.18, now, 0);
      for (const [x, n] of [[-44, 0], [-4, 1], [36, 2]]) { spear(x - 17, 240, 118); person('soldier', x, 240 + (n % 2) * 3, { face: 1, breath: br(now, n), nod: B.at.startsWith('护卫') ? 0.2 : 0.03 }); }
      person('doeg', 84, 243, { face: 1, breath: br(now, 5), nod: 0.05 });
      const go = B.at.startsWith('从太阳') && s < 4; [['pr1', 300, 0], ['pr2', 334, 1], ['pr3', 370, 2], ['pr1', 408, 3], ['pr3', 444, 4], ['pr2', 480, 5]].reverse().forEach(([w, x1, n]) => person(w, lerp(x1 + 200, x1, p.come), 240 + (n % 2) * 4, { face: -1, step: go ? now * 4.6 + n : null, breath: br(now, n), nod: 0.06, k: 0.97 }));
      person('ahimelech', lerp(446, 258, p.come), 245, { face: -1, step: go ? now * 4.6 : null, breath: br(now, 1), nod: 0.2 - 0.26 * p.head, h1: p.head > 0.5 ? [lerp(8, 25, p.head), lerp(-42, -52 - Math.sin(now * 1.6) * 2, p.head)] : [14, -48] });
      const up = p.up, T = p.turn > 0.5 ? -1 : 1, grip = B.at.startsWith('扫罗听完'), sh = grip ? Math.sin(now * 21) * 0.6 : 0; rock(136, 246, 1.05, '#a89078', '#8a745e');
      person('saul', 142, 246, { k: 1.04, face: T, sit: 1 - up, seat: 22, lean: 0.05 + p.pt * 0.08, breath: br(now), h1: p.pt > 0.02 ? [lerp(17, 35, p.pt), lerp(-32, -62, p.pt) - up * 8] : T < 0 ? null : [27, -46], h2: T > 0 ? [27, -52 - up * 6] : [-24, -52] }); kspear(170 + sh, 248, 126);
      if (grip) { oval(170 + sh, 246 - 48, 4.6, 5, FOLK.saul.skin); for (let n = 0; n < 4; n++) limb([[166.4 + sh, 193 + n * 3], [173 + sh, 193.6 + n * 3]], n % 2 ? '#8a5636' : '#a66b45', 2.6); }
    });
  };
  // ── 那天在挪伯 ──
  const gift = ({ now, p, B }) => {
    const v = cam(p, now); wash(['#4a4468', '#6a5f80', '#93809a']);
    lens(v, 1, () => { box(-1600, 236, 3600, 700, '#6b5560'); for (let k = -8; k < 14; k++) box(k * 110 + 14, 30, 9, 206, 'rgba(255,235,210,.09)'); for (const x of [40, 330]) { poly([[x, 20], [x + 44, 20], [x + 40, 234], [x + 4, 234]], '#3f5f9f'); for (const u of [10, 22, 34]) limb([[x + u, 22], [x + u, 232]], '#7a3f7a', 2.6); } glow(206, 176, 130, 0.45, '255,214,140');
      const lie = p.lie > 0.5; person('ahimelech', 172, 244, { face: 1, breath: br(now, 1), nod: 0.06, lean: 0.04, h1: lie ? [18, -52] : [33, -58], h2: lie ? [14, -49] : [30, -54] });
      if (!lie) { for (let n = 0; n < 3; n++) loaf(172 + 34, 182 - n * 7, 0.86); } person('david', 244, 244, { face: -1, breath: br(now), nod: 0.04, h1: lie ? [28, -60 - Math.sin(now * 1.8) * 3] : [31, -56], h2: lie ? null : [14, -84] }); if (!lie) sword(258, 214, 104, -Math.PI / 2 + 0.3, 1); });
  };
  /** 亚比亚他从挪伯带出来的圣衣（和 23、30 章同一件） */
  const ephod = (x, y, k, rot = 0) => put(x, y, k, () => { poly([[-13, -26], [-6, -26], [-4, -17], [4, -17], [6, -26], [13, -26], [15, 14], [-15, 14]], '#e8b84a'); for (const [u, c] of [[-10, '#3f5fa8'], [-5, '#7a3f8f'], [0, '#c2413c'], [5, '#7a3f8f'], [10, '#3f5fa8']]) limb([[u, -12], [u * 1.08, 12]], c, 2.6); box(-15.5, -3, 31, 6, '#f7e2a0', 1); limb([[-15, 0], [15, 0]], '#c2413c', 1.6); limb([[-15, 14], [15, 14]], '#f7e2a0', 2.4); oval(-9.6, -26, 3.4, 2.8, '#2f6b8a'); oval(9.6, -26, 3.4, 2.8, '#2f6b8a'); }, rot);
  // ── 树林里的火堆 ──
  const camp = ({ s, now, p, B }) => {
    const v = cam(p, now); sky('night', v, now, { hills: ['#232a4a', '#1d2340'], y: 200 }); lens(v, 0.6, () => { for (let n = 0; n < 9; n++) tree(-160 + n * 92, 222, 1.1 + RN[n] * 0.4, '#22384a', '#1b2d3e'); });
    lens(v, 1, () => { flat(222, '#2a3040'); for (const [x, k] of [[-70, 1.7], [452, 1.8]]) tree(x, 240, k, '#2c4a50', '#233d44'); grass(250, now, '#48566a', '#38455a', 50); glow(172, 206, 200, 0.55, '255,160,90');
      const st = p.stand * (1 - p.sit), go = B.at.startsWith('火堆旁的') && s < 3.4; [['poor', 28, 1, 0], ['brother', 62, 1, 1], ['poor2', 96, 1, 2], ['man2', 318, -1, 3], ['simeon', 350, -1, 4], ['poor', 384, -1, 5]].forEach(([w, x, f, n]) => { const q = cl(st * 1.6 - n * 0.1); person(w, x, 238 + (n % 2) * 4, { k: 0.95, face: f, sit: 1 - q, seat: 14, breath: br(now, n), nod: 0.06 }); });
      // 火边的饼和剑
      sword(88, 253, 74, -0.04, 0.95); loaf(134, 254, 0.9); loaf(142, 248, 0.9);
      const D = p.sit > 0.02 ? 206 : lerp(206, 222, p.reach), AX = p.sit > 0.02 ? 268 : lerp(470, 268, p.come), ds = p.sit;
      const cp = p.cape, r = p.reach; person('david', D, 246, { face: 1, sit: B.at.startsWith('火堆旁的') ? 1 - cl(p.stand * 1.4) : ds, seat: 14, breath: br(now), nod: 0.1 + 0.16 * p.low * (1 - p.talk), h1: r > 0.02 ? [lerp(8, 33, r), lerp(-42, -76, r)] : p.talk > 0.02 ? [lerp(8, 17, p.talk), lerp(-42, -66, p.talk)] : null, h2: r > 0.4 ? [30, -70] : null }); if (cp < 0.3 && ds < 0.1 && p.stand > 0.9) cape(D, 246, 1);
      person('abiathar', AX, 246, { face: -1, sit: ds, seat: 14, step: go ? now * 8 : null, lean: go ? 0.24 : 0.16 * p.low, nod: 0.08 + 0.34 * p.low, breath: br(now, 1) + (1 - p.sit) * Math.sin(now * 5) * 0.8 * (B.set === 'camp' ? 1 : 0.3), h1: ds > 0.5 ? null : [17, -62], h2: ds > 0.5 ? null : [19, -46] }); if (ds < 0.5 && cp < 0.3) { ephod(AX - 12 - 5 * p.low, 200, 0.8, -0.1); limb([[AX - 2, 208], [AX - 19, 204]], '#b07850', 5.4); } else if (ds < 0.5) ephod(AX - 15, 204, 0.8, -0.1); else ephod(AX - 17, 222, 0.72, -0.16); if (ds < 0.5) for (const u of [-9, 2]) poly([[AX + u, 240], [AX + u + 6, 240], [AX + u + 3, 226]], '#2a3040');
      if (cp > 0.3 && ds < 0.5) cape(AX, 246, -1); else if (cp > 0.3) put(AX, 246, 1, () => { poly([[-17, -48], [-6, -53], [6, -49], [3, -14], [-20, -8]], '#6b4a34'); limb([[-15, -48], [5, -50]], '#c9a26a', 2.4); }, 0, -1);
      fire(166, 248, 1, now); });
  };
  return {
    cave, caveB: cave, caveC: cave, tree: tree22, court, courtB: court, gift, giftB: gift, camp, campB: camp,
    /** 走投无路的人，一个一个往山上来 */
    climb({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [80, 120, 20], hills: ['#8a5a6c', '#6d465c'], y: 196 });
      lens(v, 1, () => { poly([[-1500, 330], [60, 262], [250, 226], [420, 160], [520, 120], [700, 70], [1900, 40], [1900, 1100], [-1500, 1100]], '#8f6a58'); poly([[-1500, 370], [60, 276], [270, 238], [430, 176], [560, 130], [700, 100], [1900, 80], [1900, 1100], [-1500, 1100]], '#795646'); poly([[392, 176], [398, 130], [424, 116], [452, 126], [462, 152]], '#1d1420'); for (const [x, y, k] of [[20, 272, 0.8], [330, 210, 0.8], [180, 264, 0.6]]) rock(x, y, k, '#a88078', '#80605e');
        const Y = (x) => (x < 250 ? lerp(262, 226, cl((x - 60) / 190)) : lerp(226, 160, (x - 250) / 170)) + 8; [['poor', 0, 1], ['woman2', 0.17, 0], ['poor2', 0.34, 0], ['man2', 0.52, 1], ['brother2', 0.7, 0]].forEach(([w, o, bag], n) => { const u = ov(now * 0.022 + o + 0.1), x = lerp(-60, 420, u), y = Y(x), a = Math.min(1, u * 8, (1 - u) * 8); fade(a, () => { person(w, x, y, { k: 0.94, face: 1, step: now * 3.6 + n * 2, lean: 0.16, nod: 0.22, h1: bag ? [12, -72] : null }); if (bag) put(x - 13, y - 62, 1, () => { oval(0, 0, 13, 15, '#a9824f'); limb([[4, -13], [14, -14]], '#6b4530', 3); }); }); }); });
    },
    /** 洞外的山坡，约四百人 */
    hill({ s, now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [320, 90, 20], hills: ['#8a5a6c', '#6d465c'], y: 190 });
      lens(v, 1, () => { poly([[-1500, 240], [-60, 206], [70, 120], [150, 88], [230, 96], [310, 130], [440, 204], [1900, 236], [1900, 1100], [-1500, 1100]], '#7f5c50'); poly([[230, 96], [310, 130], [440, 204], [520, 214], [330, 230], [250, 170]], '#6a4a44'); oval(196, 152, 26, 20, '#1d1420'); box(170, 152, 52, 20, '#1d1420'); glow(196, 158, 50, 0.7, '255,160,90'); person('david', 196, 174, { k: 0.42, face: 1, breath: br(now) });
        let i = 0; for (let r = 0; r < 10; r++) for (let n = 0; n < 40; n++, i++) { const k = 0.72 + r * 0.1, x = 196 + (n - 19.5) * (9.4 + r * 0.9) + (RN[i % 600] - 0.5) * 6, y = 186 + r * 10.4 + (RN[(i * 7) % 600] - 0.5) * 5, a = ramp(s, r * 0.28, 0.5 + r * 0.28); if (a > 0.05) mini(x, y + (1 - a) * 6, k, (i * 5 + r) % 40); } });
    },
    /** 四百张脸看着他：大卫的背影，前面一排一排的脸 */
    faces({ now, p }) {
      const v = cam(p, now); wash(['#2a1f30', '#4a3440', '#6b4a48']);
      lens(v, 1, () => { glow(200, 220, 260, 0.5, '255,160,90'); let i = 0; for (let r = 0; r < 4; r++) for (let n = -14; n <= 14; n++, i++) { const k = 1.5 + r * 0.55, x = 200 + n * (27 + r * 9) + (r % 2) * 13, y = 122 + r * 27 + (RN[Math.abs(i) % 600] - 0.5) * 8, w = Math.sin(now * 0.8 + i) * 0.6; oval(x, y + 13 * k, 9 * k, 9 * k, COLS[(i * 3) % 8]); oval(x, y + w, 5.6 * k, 6.2 * k, HAIR[(i * 7) % 5]); oval(x, y + 1.4 * k + w, 4.3 * k, 4.9 * k, SKN[i % 4]); if (i % 3) poly([[x - 4 * k, y + 2.6 * k + w], [x + 4 * k, y + 2.6 * k + w], [x + 2 * k, y + 8 * k + w], [x - 2 * k, y + 8 * k + w]], HAIR[(i * 7) % 5]); }
        const b = br(now); poly([[120, 400], [132, 262], [168, 236], [232, 236], [268, 262], [280, 400]], FOLK.david.cloth); limb([[168, 238], [232, 238]], FOLK.david.edge, 4); box(188, 214, 24, 26, FOLK.david.skin, 6); oval(200, 196 + b, 27, 31, FOLK.david.hair); poly([[174, 196], [226, 196], [222, 236], [178, 236]], FOLK.david.hair); });
    },
    /** 翻过山去摩押 */
    pass({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [330, 80, 18], hills: ['#a88a9a', '#8f7484'], y: 190 }); lens(v, 0.4, () => box(-900, 190, 2200, 16, '#7fa8bc'));
      lens(v, 1, () => { poly([[-1500, 262], [80, 232], [300, 226], [1900, 200], [1900, 1100], [-1500, 1100]], '#b08a68'); poly([[-1500, 284], [80, 252], [300, 246], [1900, 222], [1900, 236], [300, 262], [80, 268], [-1500, 310]], '#d0ac82'); for (let n = 0; n < 8; n++) rock(ov((n * 130 - now * 16) / 1040) * 1040 - 300, 240 + (n % 2) * 40, 0.5 + (n % 3) * 0.2, '#b8987e', '#927460'); S.dust(262, now, 0.12);
        S.donkey(176, 258, 1.18, now, { face: 1, go: 1, load: 0 }); person('mother', 172, 240, { k: 0.92, face: 1, sit: 1, seat: 26, breath: br(now, 1), nod: 0.1 }); person('jesse', 118, 260, { face: 1, step: now * 3.4, lean: 0.16, nod: 0.1, h1: [22, -50] }); limb([[140, 262], [140, 196]], '#8a5a34', 3); person('david', 262, 258, { face: 1, step: now * 3.6, nod: 0.06, h1: [14, -50], h2: [-22, -56] }); limb([[242, 202], [224, 208]], '#6b4530', 2.4); });
    },
    /** 摩押王面前 */
    moab({ now, p }) {
      const v = cam(p, now); wash(['#8a4f3c', '#b0705a', '#cf9a72']);
      lens(v, 1, () => { box(-1600, 236, 3600, 700, '#6f4030'); for (const x of [-150, -10, 170, 392, 540]) { box(x - 14, 10, 28, 226, '#d9b98c'); box(x - 20, 10, 40, 12, '#e9cfa4'); box(x - 20, 224, 40, 12, '#b8946a'); for (let n = 0; n < 5; n++) limb([[x - 13, 50 + n * 36], [x + 13, 42 + n * 36]], '#c0683f', 3); } box(296, 224, 96, 16, '#a85f42', 2); box(318, 186, 50, 40, '#6b3a2a', 3); box(362, 142, 10, 84, '#6b3a2a', 3); poly([[-1600, 238], [280, 238], [250, 262], [-1600, 262]], '#8f3f3a');
        person('moabking', 338, 226, { face: -1, sit: 1, seat: 38, breath: br(now, 2), nod: 0.12, h1: [28, -58] }); person('david', 232, 246, { face: 1, breath: br(now), lean: 0.14, nod: 0.08, h1: [28, -52], h2: [-18, -54] }); person('jesse', 158, 246, { face: 1, breath: br(now, 1), lean: 0.12, h1: [20, -46] }); limb([[178, 248], [178, 184]], '#8a5a34', 3); person('mother', 122, 246, { face: 1, breath: br(now, 3), k: 0.96, h1: [16, -48] }); });
    },
    /** 两个老人站在门口 */
    door({ now, p, B }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [330, 110, 20], hills: ['#a86a5c', '#84524e'], y: 200 });
      lens(v, 1, () => { flat(222, '#a87c5a'); poly([[130, 250], [900, 228], [900, 244], [150, 274]], '#cda37a'); box(-1500, 60, 1636, 172, '#c9946a'); box(-1500, 50, 1646, 13, '#a3704a'); box(44, 116, 64, 116, '#4a2f26', 4); glow(76, 190, 60, 0.6); box(48, 120, 56, 112, '#e9b06a', 3); jar(24, 236, 0.9); const w = Math.abs(p.x - B.p.x) > 2.5; person('jesse', 116, 246, { face: 1, breath: br(now, 1), lean: 0.1, h1: [20, -46] }); limb([[136, 248], [136, 184]], '#8a5a34', 3); person('mother', 156, 248, { k: 0.96, face: 1, breath: br(now, 2), h1: [18, -84 + Math.sin(now * 2.4) * 3] }); person('david', p.x, 246, { k: lerp(1, 0.72, cl((p.x - 250) / 90)), face: 1, step: w ? now * 4.6 : null, nod: 0.2, breath: br(now) }); });
    },
    /** 他回头看了一次 */
    look({ s, now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [330, 110, 20], hills: ['#a86a5c', '#84524e'], y: 200 }); lens(v, 0.6, () => { house(120, 210, 0.9, 1, '#b98460', '#9a6a4a'); mini(134, 212, 0.9, 2); mini(144, 212, 0.86, 7); });
      lens(v, 1, () => { flat(218, '#a87c5a'); poly([[-900, 270], [100, 232], [140, 232], [500, 262], [1500, 262], [1500, 290], [-900, 320]], '#cda37a'); grass(258, now, '#c09a6c', '#80604a', 40); person('david', 240, 252, { face: s > 1.4 ? -1 : 1, breath: br(now), nod: s > 1.4 ? 0.04 : 0.2, step: s < 1.2 ? now * 4 : null }); });
    },
    /** 先知迦得来到山寨 */
    gad({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [80, 46, 15], hills: ['#a9a590', '#94907a'], y: 206 }); lens(v, 0.7, () => { poly([[250, 230], [270, 130], [310, 96], [370, 88], [420, 110], [480, 230]], '#b09478'); poly([[370, 88], [420, 110], [480, 230], [390, 230]], '#93795f'); box(302, 78, 60, 22, '#a3866a'); for (let n = 0; n < 4; n++) box(302 + n * 16, 70, 10, 9, '#a3866a'); });
      lens(v, 1, () => { flat(222, '#bda27c'); for (const [x, y, k] of [[60, 240, 1.2], [360, 246, 1], [20, 254, 0.7]]) rock(x, y, k); person('gad', 172, 246, { face: 1, breath: br(now, 1), h1: [31, -64 - Math.sin(now * 1.8) * 3] }); limb([[158, 248], [158, 150]], '#8a5a34', 3); person('david', 242, 246, { face: -1, breath: br(now), nod: 0.1, h1: [14, -50] }); person('poor', 296, 242, { k: 0.94, face: -1, breath: br(now, 2) }); person('brother', 330, 244, { k: 0.95, face: -1, breath: br(now, 3) }); });
    },
    /** 哈列的树林 */
    wood({ now, p }) {
      const v = cam(p, now), D = now * 20; wash(['#2e4a48', '#4a6a58', '#8a9a68']); lens(v, 0.5, () => { for (let n = 0; n < 14; n++) tree(ov((n * 80 - D * 0.4) / 1120) * 1120 - 380, 222, 1.3 + RN[n] * 0.5, '#3f6656', '#335548'); });
      lens(v, 1, () => { flat(222, '#5a6a44'); poly([[-900, 262], [1500, 240], [1500, 264], [-900, 292]], '#8a8258'); for (let n = 0; n < 7; n++) tree(ov((n * 210 - D) / 1470) * 1470 - 500, 236, 1.7 + RN[n + 3] * 0.4, '#4f7a58', '#3f6548'); poly([[60, -200], [150, -200], [300, 260], [130, 260]], 'rgba(255,240,180,.1)'); const W = ['poor', 'man2', 'brother', 'poor2', 'simeon', 'poor']; W.forEach((w, n) => person(w, 208 - n * 40, 260 + (n % 2) * 5, { k: 0.95, face: 1, step: now * 4 + n * 1.7, nod: 0.08 })); person('david', 266, 262, { face: 1, step: now * 4, nod: 0.04, h1: [28, -58] }); for (let n = 0; n < 5; n++) bush(ov((n * 230 - D * 1.3) / 1150) * 1150 - 350, 296, 1.3, '#4a6a44'); });
    },
    /** 祭司们从挪伯来 */
    arrive({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [300, 44, 17], hills: ['#b9b48c', '#a39f74'], y: 196 });
      lens(v, 0.7, () => { oval(330, 220, 150, 30, '#b8a870'); for (const [x, k] of [[290, 0.7], [334, 0.85], [382, 0.7]]) house(x, 200, k); });
      lens(v, 1, () => { flat(216, '#cdb67c'); poly([[-900, 300], [120, 250], [330, 216], [344, 216], [260, 262], [-700, 360]], '#e6d3a0'); for (let r = 1; r >= 0; r--) for (let n = 0; n < 26; n++) { const u = n / 26, x = lerp(330, 216, u) + r * 7, y = lerp(217, 246, u) - r * 3; box(x - 3.4 * (0.5 + u * 0.5), y - 15 * (0.6 + u * 0.7), 6.8 * (0.5 + u * 0.5), 15 * (0.6 + u * 0.7), '#f3eee0', 2); oval(x, y - 17.6 * (0.6 + u * 0.7) + Math.sin(now * 5 + n) * 0.5, 3 * (0.6 + u * 0.6), 3.2 * (0.6 + u * 0.6), '#fbf7ea'); } [['pr3', 206, 1], ['pr2', 172, 2], ['pr1', 136, 3]].forEach(([w, x, n]) => person(w, x + 24, 256 + n * 3, { face: -1, step: now * 4.2 + n * 2, k: 0.9 + n * 0.02 })); person('ahimelech', 118, 268, { face: -1, step: now * 4.2, nod: 0.08 }); person('soldier', 72, 270, { face: -1, step: now * 4.2 + 1 }); spear(56, 268, 118); });
    },
    /** 天色暗下来的树下，没有人了 */
    after({ s, now, p }) {
      const v = cam(p, now), d = ramp(s, 0, 5); sky('dusk', v, now, { hills: ['#5a3a50', '#432c42'], y: 200 }); lens(v, 1, () => { flat(218, '#4a3540'); grass(246, now, '#6a5058', '#38283a', 60); oval(200, 244, 170, 18, 'rgba(20,10,24,.4)'); tamarisk(206, 236, 1.18, now, 0.4, 1); rock(150, 246, 1.05, '#6a5460', '#4f3d4a'); spear(262, 248, 120); }); box(-1600, -900, 3600, 2200, `rgba(20,12,34,${0.34 * d})`);
    },
    /** 挪伯空了的街：一扇门在风里，晒着的衣服 */
    street({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { hills: ['#6a4a64', '#503a54'], y: 200 });
      lens(v, 1, () => { flat(222, '#7a6270'); for (const [x, k] of [[-120, 1.5], [-10, 1.8], [112, 1.6], [232, 1.9], [452, 1.6], [560, 1.8]]) house(x, 230, k, 0, '#a08a8a', '#83707a'); tree(352, 230, 1.05, '#4a5a56', '#3b4a48'); limb([[280, 148], [420, 152]], '#54404a', 1.8); for (const [x, c, h] of [[312, '#dcd6d6', 40], [336, '#9aa8c4', 34], [392, '#dcd6d6', 42]]) { const w = Math.sin(now * 1.9 + x) * 6 + 5; poly([[x, 150], [x + 20, 151], [x + 19 + w, 150 + h], [x - 1 + w, 150 + h]], c); }
        // 开着的门，来回晃
        const q = 0.5 + 0.38 * Math.sin(now * 1.1); box(213, 173, 34, 57, '#2a1c26', 2); poly([[213, 173], [213 - 30 * q, 178], [213 - 30 * q, 236], [213, 230]], '#6b4a3c'); limb([[213 - 15 * q, 177], [213 - 15 * q, 232]], '#54382e', 1.6); jar(270, 240, 0.8, '#8a5444'); put(150, 252, 1, () => { oval(0, 0, 12, 4, 'rgba(30,20,30,.3)'); oval(0, -6, 7, 7, '#b8604a'); limb([[-5, -9], [5, -4]], '#d8b48a', 2); }); for (let n = 0; n < 8; n++) { const u = ov(now * 0.09 + n / 8); limb([[lerp(-100, 520, u), 246 + (n % 3) * 9 + Math.sin(u * 30) * 3], [lerp(-100, 520, u) + 7, 244 + (n % 3) * 9 + Math.sin(u * 30) * 3]], '#a08a7a', 2); } });
    },
    /** 夜里往前跑的那一个 */
    flee({ now, p }) {
      const v = cam(p, now), D = now * 70; sky('night', v, now, { sun: [300, 34, 10], hills: null }); lens(v, 0.4, () => { g.save(); g.translate(-((D * 0.15) % 571), 0); S.ridge(200, 28, '#262c4e', 0.01101, 1); g.restore(); });
      lens(v, 1, () => { flat(220, '#2e3348'); for (let n = 0; n < 8; n++) (n % 2 ? tree : bush)(ov((n * 170 - D) / 1360) * 1360 - 480, 236, n % 2 ? 1.1 : 0.9, n % 2 ? '#2c4650' : '#33485a', '#233a44'); grass(258, now, '#4a556c', '#38435a', 40); const f = Math.abs(Math.sin(now * 9)) * 2; glow(206, 200, 70, 0.3, '210,220,255'); person('abiathar', 206, 254 - f, { face: 1, lean: 0.28, nod: 0.06, step: now * 9, h1: [20, -56], h2: [18, -44] }); ephod(222, 206 - f, 0.8, 0.22); limb([[212, 212 - f], [230, 208 - f]], '#b07850', 5.4); for (const u of [-10, 0, 9]) poly([[206 + u, 250 - f], [212 + u, 250 - f], [209 + u, 236 - f]], '#2e3348'); });
    },
    /** 那天，墙边 */
    wall({ now, p }) {
      const v = cam(p, now); wash(['#4a4468', '#6a5f80', '#93809a']);
      lens(v, 1, () => { box(-1600, 236, 3600, 700, '#6b5560'); for (let k = -8; k < 14; k++) box(k * 110 + 14, 30, 9, 206, 'rgba(255,235,210,.09)'); box(316, 88, 82, 148, '#f3dca6', 4); box(308, 82, 9, 154, '#6b4530'); box(398, 82, 9, 154, '#6b4530'); box(306, 78, 103, 9, '#6b4530'); person('doeg', 276, 244, { face: -1, breath: br(now, 3), nod: 0.05, h1: [16, -62], h2: [18, -58] }); person('david', 150, 246, { face: 1, breath: br(now), nod: 0.1, h1: [19, -50], h2: [18, -47] }); for (let n = 0; n < 3; n++) loaf(167, 192 - n * 7, 0.86); });
    },
    /** 天快亮，又有人跑来 */
    dawn({ s, now, p }) {
      const v = cam(p, now); wash(['#2a3358', '#5a5078', '#b07a80', '#e8b890']); lens(v, 0.12, () => S.stars(0.35, now)); lens(v, 0.6, () => { for (let n = 0; n < 9; n++) tree(-160 + n * 92, 222, 1.1 + RN[n] * 0.4, '#3a4a5c', '#2f3d4e'); });
      lens(v, 1, () => { flat(222, '#4a4a58'); grass(250, now, '#6f6c78', '#3c3e4e', 50); tree(-60, 240, 1.8, '#3f5a58', '#33494a'); for (const [w, x, n] of [['poor', 40, 0], ['brother', 78, 1], ['poor2', 340, 2]]) person(w, x, 254, { k: 0.95, sit: 1, seat: 12, face: x < 200 ? 1 : -1, nod: 0.5, lean: 0.16, breath: br(now, n) }); limb([[128, 252], [160, 246]], '#5a3a28', 5); limb([[132, 246], [162, 252]], '#6b4530', 5); glow(146, 246, 46, 0.6, '255,120,70'); for (let n = 0; n < 4; n++) { const u = ov(now * 0.15 + n / 4); oval(146 + Math.sin(u * 6 + n) * 7, 240 - u * 90, 4 + u * 9, 3 + u * 7, `rgba(210,200,214,${0.3 * (1 - u)})`); }
        person('david', 206, 250, { face: 1, breath: br(now), h1: s > 3 ? [26, -58] : null }); const x = lerp(470, 292, ramp(s, 0.6, 5.4)); person('servant', x, 252, { face: -1, step: s < 5.3 ? now * 9 : null, lean: 0.22, h1: [22, -84], h2: [-10, -50], breath: Math.sin(now * 5) }); });
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
