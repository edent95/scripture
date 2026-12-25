// 《撒母耳记上》第 24 章，「讲成故事」的写法：扫罗一个人走进山洞，大卫就坐在洞的最里面；他只割下外袍的一角，追出去把那块布举给王看。
// 洞口在左、越往右越黑，全章一致；扫罗的外袍是紫色镶金边、角上有穗子，割下来的那一角从头到尾是同一块。解手只画他背对着人蹲下。演员与布景在 bible-stage.js。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';

// sx 扫罗走到哪（0 洞口外，1 蹲下的地方）；dv 大卫走到哪（0 最里面，1 王的背后）；eye 眼睛有多习惯黑暗
const CAVE = { cx: 200, cy: 160, z: 1.1, eye: 0.3, fire: 0, in: 0, sit: 0, dv: 0, tell: 0, knife: 0, grab: 0, cut: 0 };
const AFTER = { cx: 260, cy: 170, z: 1.6, eye: 0.6, rise: 0, bar: 0, leave: 0, sad: 0 };
const ROAD = { cx: 200, cy: 160, z: 1.1, out: 0, turn: 0, bow: 0, hold: 0, look: 0, weep: 0, near: 0, oath: 0, late: 0 };
const START = {
  engedi: { cx: 200, cy: 140, z: 0.9 }, court: { cx: 200, cy: 160, z: 1.1 }, goats: { cx: 200, cy: 130, z: 0.9 }, mouth: { cx: 200, cy: 150, z: 1, u: 0 }, mouthOut: { cx: 330, cy: 180, z: 2.2, u: 0.52 },
  hide: { ...CAVE, fire: 1, eye: 0.9 }, cave: { ...CAVE, eye: 0.35 }, near: { ...CAVE, in: 1, sit: 1, dv: 1, eye: 0.8, knife: 1, cx: 215, cy: 190, z: 2 },
  after: AFTER, road: ROAD, roadTalk: { ...ROAD, out: 1, turn: 1, hold: 1 }, roadKing: { ...ROAD, out: 1, turn: 1, hold: 0, look: 0, late: 1 }, roadHem: { ...ROAD, out: 1, turn: 1 }, wide: { cx: 200, cy: 150, z: 0.8 },
  harp: { cx: 200, cy: 165, z: 1.3 }, wood: { cx: 210, cy: 160, z: 1.6 }, apart: { cx: 200, cy: 150, z: 1, u: 0 }, ledge: { cx: 200, cy: 140, z: 0.9, night: 0 }, ledgeNight: { cx: 230, cy: 130, z: 2, night: 1 },
};
export const BEATS = chain(START, [
  ['只有一处有泉水，长着绿树', 'engedi', 8, { cx: 224, cy: 148, z: 1.1 }],
  ['扫罗刚打完非利士人回来', 'court', 6, { cx: 214, cy: 156, z: 1.45 }],
  ['王从全以色列挑了三千个精兵', 'goats', 7, { cx: 150, cy: 172, z: 1.15 }],
  ['平常只有野山羊走得过去', 'goats', 6, { cx: 282, cy: 84, z: 1.75 }],
  ['大卫他们听见了脚步声', 'hide', 6, { cx: 250, cy: 172, z: 1.3 }],
  ['火踩灭了', 'hide', 6, { fire: 0, eye: 0, cx: 300, cy: 178, z: 1.6 }],
  ['洞外的路边有几个羊圈', 'mouth', 6, { u: 0.45, cx: 170, cy: 160, z: 1.15 }],
  ['出现了一个人影', 'cave', 6, { in: 0.25, cx: 170, cy: 150, z: 1 }],
  ['先看清的是一顶王冠', 'cave', 6, { in: 0.5, cx: 96, cy: 160, z: 2.1 }],
  ['他从太阳底下走进来', 'cave', 6, { in: 1, eye: 0.45, cx: 200, cy: 160, z: 0.95 }],
  ['他背对着洞的深处蹲下', 'cave', 6, { sit: 1, eye: 0.6, cx: 178, cy: 206, z: 2.2 }],
  ['现在离大卫只有十几步', 'cave', 6, { eye: 0.7, cx: 252, cy: 178, z: 1.3 }],
  ['有人凑到大卫耳边', 'cave', 5, { tell: 1, cx: 352, cy: 184, z: 2.4 }],
  ['今天就是耶和华对你说', 'cave', 7, { cx: 340, cy: 174, z: 1.7 }],
  ['大卫摸到了自己的刀', 'cave', 5, { knife: 1, cx: 322, cy: 210, z: 3 }],
  ['只要一下，就不用再逃了', 'cave', 6, { tell: 0, cx: 236, cy: 186, z: 1.5 }],
  ['往亮的地方走，一步，再一步', 'cave', 7, { dv: 0.55, cx: 236, cy: 182, z: 1.7 }],
  ['有块小石头响了一声', 'cave', 5, { dv: 0.6, cx: 262, cy: 212, z: 2.1 }],
  ['现在他就在王的背后', 'near', 6, { cx: 200, cy: 184, z: 1.9 }],
  ['他伸出手，抓住的是外袍的边', 'near', 6, { grab: 1, cx: 200, cy: 208, z: 2.5 }],
  ['刀动了一下', 'near', 7, { cut: 1, cx: 212, cy: 212, z: 2.6 }],
  ['大卫退回黑暗里', 'after', 6, { cx: 270, cy: 164, z: 1.2 }],
  ['他手里只有一块布', 'after', 6, { cx: 268, cy: 190, z: 2.6 }],
  ['他摸着布边上的穗子', 'after', 7, { sad: 1, cx: 262, cy: 182, z: 2.2 }],
  ['刀一把一把地拔出来', 'after', 6, { sad: 0, rise: 1, cx: 324, cy: 170, z: 1.7 }],
  ['大卫张开手臂，挡在', 'after', 6, { bar: 1, cx: 284, cy: 166, z: 1.35 }],
  ['他把声音压得很低', 'after', 6, { cx: 292, cy: 166, z: 2.4 }],
  ['大卫的手臂一直没有放下来', 'after', 6, { cx: 250, cy: 156, z: 1 }],
  ['前面，扫罗站了起来', 'after', 8, { leave: 0.8, cx: 70, cy: 186, z: 1.6 }],
  ['大卫却朝洞口走去', 'mouthOut', 6, { u: 1, cx: 270, cy: 164, z: 1.6 }],
  ['外面亮得睁不开眼', 'road', 6, { out: 0.6, cx: 200, cy: 146, z: 0.85 }],
  ['「我主我王！」', 'road', 5, { out: 1, cx: 272, cy: 164, z: 1.8 }],
  ['扫罗回过头。大卫已经跪', 'road', 7, { turn: 1, bow: 1, cx: 200, cy: 170, z: 1.25 }],
  ['你为什么听别人的话', 'road', 6, { bow: 0, cx: 256, cy: 166, z: 1.9 }],
  ['有人说要杀你，我却怜惜你', 'roadTalk', 5, { hold: 0, cx: 216, cy: 158, z: 1.4 }],
  ['扫罗望了望大卫身后', 'roadTalk', 6, { hold: 0, cx: 340, cy: 168, z: 2 }],
  ['看你外袍的一角在我手里', 'roadTalk', 6, { hold: 1, cx: 236, cy: 156, z: 2.7 }],
  ['扫罗低下头，把自己的外袍', 'roadHem', 6, { look: 1, cx: 104, cy: 198, z: 2.2 }],
  ['我割下你外袍的一角，却没有杀你', 'roadTalk', 5, { hold: 1, cx: 190, cy: 164, z: 1.6 }],
  ['你却在猎取我的性命', 'roadTalk', 5, { cx: 252, cy: 150, z: 2.3 }],
  ['没有一个兵动', 'wide', 6, { cx: 180, cy: 156, z: 1.05 }],
  ['愿耶和华替我向你报仇', 'roadTalk', 6, { hold: 0.55, cx: 212, cy: 152, z: 1.15 }],
  ['以色列的王出来追谁呢', 'roadTalk', 5, { hold: 0.55, cx: 256, cy: 164, z: 2.5 }],
  ['山路上全是矛', 'wide', 7, { cx: 120, cy: 150, z: 0.8 }],
  ['过了很久，扫罗才开口', 'roadKing', 6, { hold: 0.55, late: 1, cx: 124, cy: 158, z: 2.5 }],
  ['这是你的声音吗？」', 'roadKing', 5, { hold: 0.55, near: 0.5, cx: 180, cy: 160, z: 1.6 }],
  ['就是这个人弹琴给他听', 'harp', 7, { cx: 206, cy: 176, z: 1.7 }],
  ['扫罗就放声大哭', 'roadKing', 6, { near: 0.5, weep: 1, hold: 0.2, cx: 142, cy: 168, z: 2.1 }],
  ['三千个兵站在他后面', 'roadKing', 6, { cx: 90, cy: 150, z: 1.05 }],
  ['你比我公义，」扫罗说', 'roadKing', 6, { weep: 0.4, near: 1, cx: 196, cy: 160, z: 1.7 }],
  ['他擦了擦脸', 'roadKing', 6, { weep: 0, cx: 184, cy: 154, z: 2.6 }],
  ['约拿单在树林里说过', 'wood', 6, { cx: 214, cy: 168, z: 2 }],
  ['王有一件事，要求', 'roadKing', 5, { cx: 200, cy: 158, z: 1.3 }],
  ['大卫起了誓。', 'roadKing', 6, { oath: 1, cx: 214, cy: 150, z: 2.2 }],
  ['外袍拖在地上，缺了一角', 'apart', 7, { u: 0.5, cx: 142, cy: 212, z: 2.1 }],
  ['扫罗回自己的家去了', 'apart', 7, { u: 1, cx: 200, cy: 140, z: 0.85 }],
  ['他坐在高高的岩石上', 'ledge', 7, { cx: 216, cy: 132, z: 1.7 }],
  ['天黑了。六百个人', 'ledgeNight', 8, { cx: 200, cy: 150, z: 0.85 }],
]);

const F = FOLK, MORE = {
  whisper: { ...F.man, cloth: '#a87a4a', top: '#a87a4a', shade: '#855d35', sash: '#e0c07a' },
};
const MEN = ['whisper', 'man2', 'brother', 'brother2', 'reuben', 'man'];
const PUR = '#7f58ac', PURD = '#61408a', TRIM = '#f0b451';

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, rock, dust, ridge, stars, tree, blaze, soldier, palm, bush, sheep } = S;
  const spear = (x, y, h, rot = 0) => put(x, y, 1, () => { limb([[0, 0], [0, -h]], '#8a5a34', 3); poly([[-4, -h], [0, -h - 15], [4, -h]], '#d8dee4'); }, rot);
  const knife = (x, y, rot, k = 1) => put(x, y, k, () => { limb([[0, 5], [0, -4]], '#6b4530', 4); limb([[-4, -5], [4, -5]], '#e0b060', 2.6); poly([[-2.6, -6], [2.6, -6], [1.8, -20], [-1.4, -25]], '#e6ecf0'); }, rot);
  const tassel = (x, y, k = 1) => put(x, y, k, () => { oval(0, 1, 2, 2, TRIM); for (const u of [-2, 0, 2]) limb([[0, 2], [u, 8]], TRIM, 1.3); });
  /** 扫罗的外袍，画在人后面。sit 0 站 1 蹲；cut 1 时少了拖在地上的那一角；sway 走路时摆多少 */
  const mantle = (x, y, k, f, { sit = 0, cut = 0, sway = 0 } = {}) => put(x, y, k, () => {
    const A = [[5, -87], [-10, -86], [-17, -52], [-25, -20]], a = [[3, -57], [-14, -55], [-22, -34], [-33, -15]], M = (P, Q) => P.map(([u, v], i) => [lerp(u, Q[i][0], sit) - sway * (i / 3), lerp(v, Q[i][1], sit)]), back = M(A, a);
    const tip = [lerp(-44, -62, sit) - sway, lerp(-1, 0, sit)], e = [lerp(-4, -4, sit), lerp(-3, 1, sit)], up = [lerp(6, 2, sit), lerp(-40, -26, sit)], n1 = [lerp(back[3][0], tip[0], 0.32), lerp(back[3][1], tip[1], 0.32)], n2 = [lerp(tip[0], e[0], 0.42), lerp(tip[1], e[1], 0.42)], jag = [[lerp(n1[0], n2[0], 0.35) - 2, lerp(n1[1], n2[1], 0.35) - 1], [lerp(n1[0], n2[0], 0.6) + 2.4, lerp(n1[1], n2[1], 0.6) - 2]];
    poly([...back, ...(cut > 0.5 ? [n1, ...jag, n2] : [tip]), e, up], PUR); poly([back[1], back[2], back[3], [lerp(back[3][0], e[0], 0.5), lerp(back[3][1], e[1], 0.6)], [lerp(back[2][0], up[0], 0.45), back[2][1]]], PURD);
    limb([back[1], back[2], back[3], cut > 0.5 ? n1 : tip], TRIM, 2.4); limb([cut > 0.5 ? n2 : tip, e], TRIM, 2.4); if (cut > 0.5) limb([n1, ...jag, n2], '#d9c4ee', 1.6); else tassel(...tip, 1);
  }, 0, f);
  /** 割下来的那一角：上面一道毛边是刀口，两条金边在角上碰头，垂一条穗子。手捏在 (x, y) */
  const scrap = (x, y, k, now, rot = 0) => put(x, y, k, () => { const w = Math.sin(now * 2.1) * 1.8, tip = [10 + w, 27]; poly([[-3, -2], [3, -3], [18, 3], tip, [-13 + w * 0.4, 14], [-9, 3]], PUR); poly([[3, -3], [18, 3], tip, [6, 12]], PURD); limb([[18, 3], tip, [-13 + w * 0.4, 14]], TRIM, 2.6); limb([[-13 + w * 0.4, 14], [-9, 3], [-6, 1], [-3, -2], [3, -3], [9, -1], [18, 3]], '#d9c4ee', 1.4); tassel(tip[0], tip[1], 1.15); }, rot);
  const king = (x, y, f, o = {}, m = {}) => { const k = m.k ?? 1.2; mantle(x, y, k, f, m); person('saul', x, y, { k, face: f, ...o }); };

  /** 山洞里面。洞口在左 */
  const inside = (v, now, eye) => {
    S.wash(['#151226', '#1b1730', '#211b38']); lens(v, 1, () => {
      const M = [[-86, 236], [-78, 170], [-92, 120], [-50, 74], [-6, 48], [44, 56], [84, 40], [118, 82], [110, 130], [132, 176], [122, 236]];
      glow(20, 150, 230, 0.4, '255,226,170'); g.save(); g.beginPath(); M.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.clip(); box(-120, 20, 280, 220, '#bfdcd8'); box(-120, 110, 280, 130, '#f0e2b8'); ridge(188, 26, '#d2a57e', 0.02, 1); box(-120, 204, 280, 40, '#ecca96'); box(-90, 196, 90, 12, '#b08f72'); for (let n = 0; n < 6; n++) rock(-84 + n * 17, 210, 0.42, '#a8876a', '#8b6e55'); g.restore();
      box(-1600, 234, 3600, 900, '#2a2340'); poly([[-84, 235], [122, 235], [250, 300], [-130, 330]], '#8f7a72'); poly([[-60, 235], [90, 235], [170, 290], [-90, 310]], '#c4a98c');
      for (const q of [[[118, 82], [150, 60], [170, 110], [160, 190], [122, 236], [132, 176], [110, 130]], [[-86, 236], [-78, 170], [-92, 120], [-130, 150], [-140, 236]]]) poly(q, '#4a3d58'); for (let n = 0; n < 9; n++) { const x = 180 + n * 46, h = 24 + RN[n] * 40; poly([[x - 18, -30], [x + 18, -30], [x + 3, 26 + h]], '#28213f'); } poly([[-1600, -900], [1900, -900], [1900, 0], [420, 22], [300, 6], [180, 20], [84, 40], [44, 56], [-6, 48], [-50, 74], [-130, 60], [-1600, 40]], '#201a34'); for (let n = 0; n < 16; n++) limb([[160 + RN[n] * 400, 40 + RN[n + 20] * 150], [172 + RN[n] * 400, 60 + RN[n + 20] * 150]], 'rgba(110,96,150,.16)', 3); for (const [x, k] of [[196, 0.4], [270, 0.5], [430, 1], [150, 0.3]]) rock(x, 262, k, '#3a3152', '#2e2744');
    });
  };
  /** 黑：从洞口往里越来越暗 */
  const gloom = (v, eye) => lens(v, 1, () => { const q = g.createLinearGradient(110, 0, 330, 0), a = lerp(0.8, 0.3, cl(eye)); q.addColorStop(0, 'rgba(14,11,28,0)'); q.addColorStop(1, `rgba(14,11,28,${a})`); g.fillStyle = q; g.fillRect(110, -900, 1800, 2000); });
  const men = (now, o = {}) => { const T = Math.sin(now * 1.1); for (const [i, x, y] of [[3, 474, 246], [4, 436, 250], [2, 402, 246], [5, 520, 252]]) person(MEN[i], x, y, { face: -1, sit: 1, seat: 13, legs: i % 2 ? 'front' : 'cross', nod: 0.05 + 0.02 * T, h1: [20, -26] }); if (o.whisper !== 0) person('whisper', 372 - 8 * (o.tell ?? 0), 252, { face: -1, sit: 1, seat: 13, lean: 0.06 + 0.24 * (o.tell ?? 0), nod: 0.02, h1: (o.tell ?? 0) > 0.4 ? [30, -62] : [20, -26] }); };

  const cave = ({ now, p }) => {
    const v = cam(p, now), u = p.in, sit = p.sit, d = p.dv, T = Math.sin(now * 1.3); inside(v, now, p.eye); lens(v, 1, () => {
      const cut = p.cut > 0.55 ? 1 : 0, x = lerp(-60, 142, u), mv = u > 0.02 && u < 0.99 && Math.abs(u - 0.25) > 0.01 && Math.abs(u - 0.5) > 0.01;
      // 外面路上的兵
      if (u > 0.3) for (const [q, y] of [[-66, 214], [-52, 216], [-38, 213]]) soldier(q, y, 1.5, '#8c3a34', '#a0653f');
      if (u > 0.01) king(x, 250, u < 0.985 ? 1 : -1, { step: mv ? now * 5 : null, sit, seat: 15, nod: 0.05 + 0.12 * sit, lean: 0.12 * sit, h1: sit > 0.5 ? [24, -26] : [13, -48] }, { sit, cut, sway: mv ? Math.sin(now * 5) * 2 : 0 });
      men(now, { tell: p.tell });
      // 大卫
      const dx = lerp(330, 236, d), walk = d > 0.02 && d < 0.54 || d > 0.62 && d < 0.98, st = ramp(d, 0.02, 0.2), G = p.grab, C = p.cut; const low = ramp(d, 0.7, 1);
      const k2 = p.knife; person('david', dx, 252, { face: -1, sit: lerp(1 - st, 0.72, low), seat: lerp(14, 24, low), step: walk ? now * 3 : null, lean: lerp(0.1 + 0.18 * st, 0.5, low), nod: k2 > 0.5 && d < 0.02 ? 0.3 : 0.02, h1: low > 0.5 ? [lerp(30, 38, G) - C * 8, lerp(-40, -11, G) - C * 22] : k2 > 0.4 ? [st > 0.5 ? 22 : 25, st > 0.5 ? -48 : -34] : [20, -26], h2: low > 0.5 ? [lerp(16, 26, G), lerp(-44, -18, G) - C * 4] : st > 0.5 ? [-10, -44] : undefined });
      if (k2 > 0.4) { if (low > 0.5) knife(dx - lerp(16, 26, G), 252 + lerp(-44, -18, G) - C * 4, lerp(-0.6, -1.5, G) + (C > 0.1 && C < 0.9 ? Math.sin(now * 12) * 0.12 : 0), 0.9); else knife(dx - (st > 0.5 ? 22 : 25), 252 - (st > 0.5 ? 48 : 34), -0.5 + T * 0.04, 0.95); }
      if (cut) scrap(dx - 38 + C * 8, 252 - 11 - C * 22, 0.62, now, 0.1);
      if (d > 0.56 && d < 0.64) { rock(250, 254, 0.3, '#8a7a9c', '#6a5c80'); rock(238 - Math.min(10, (now * 9) % 14), 251, 0.2, '#a294b4', '#7a6c90'); }
      if (p.fire > 0.02) { glow(300, 240, 200 * p.fire, 0.55 * p.fire, '255,160,90'); blaze(300, 254, 24 * p.fire, 22 * p.fire, now, p.fire); }
      if (p.fire < 0.9 && u < 0.01) for (let n = 0; n < 7; n++) { const q = (((now * 0.25 + n / 7) % 1) + 1) % 1; oval(300 + Math.sin(q * 6 + n) * 8, 250 - q * 80, 5 + q * 11, 4 + q * 8, `rgba(170,160,190,${0.2 * (1 - q)})`); }
    }); gloom(v, p.eye);
  };

  /** 割完以后：大卫退回里面；他的人站起来，他挡住 */
  const after = ({ now, p }) => {
    const v = cam(p, now), T = Math.sin(now * 1.2), r = p.rise, b = p.bar, L1 = p.leave, sad = p.sad; inside(v, now, p.eye); lens(v, 1, () => {
      const up = ramp(L1, 0, 0.25), wx = lerp(142, -50, ramp(L1, 0.25, 1)), mv = L1 > 0.26 && L1 < 0.99; for (const [q, y] of [[-66, 214], [-52, 216], [-38, 213]]) soldier(q, y, 1.5, '#8c3a34', '#a0653f');
      if (L1 < 0.99) king(wx, 250, -1, { step: mv ? now * 5 : null, sit: 1 - up, seat: 15, nod: 0.05, lean: 0.12 * (1 - up), h1: up < 0.5 ? [24, -26] : [13, -50] }, { sit: 1 - up, cut: 1, sway: mv ? Math.sin(now * 5) * 2 : 0 });
      for (const [i, x, y, a] of [[4, 470, 248, 0.5], [2, 428, 250, 0.3], [5, 512, 252, 0.6], [1, 392, 254, 0.1], [0, 352, 252, 0]]) { const u = ramp(r, a, a + 0.4), h = b > 0.5 ? [17, -46] : [26, -66 + T * 2]; person(MEN[i], x, y, { face: -1, sit: 1 - u, seat: 13, lean: 0.12 * u * (1 - b), nod: 0.04, h1: u > 0.5 ? h : [22, -28] }); if (u > 0.6) knife(x - h[0], y + h[1], b > 0.5 ? -2.3 : -0.35, 1.05); }
      const f = b > 0.4 ? 1 : -1, dx = 282; if (b > 0.4) { person('david', dx, 252, { k: 1.03, face: 1, nod: -0.02, h1: [35, -72 + T], h2: [-36, -70 - T] }); scrap(dx - 37, 253 - 72 - T, 0.62, now); } else { const hy = lerp(-58, -64, sad); person('david', dx, 252, { k: 1.03, face: -1, nod: 0.24 + 0.2 * sad, lean: 0.05 + 0.08 * sad, h1: [26, hy], h2: sad > 0.4 ? [24 + T * 2, hy + 22] : [18, -46] }); scrap(dx - 27, 252 + hy * 1.03, 0.66, now); }
    }); gloom(v, p.eye);
  };

  const CLIFF = '#b57d5c', CLIFFD = '#94624a';
  /** 路：洞口在右边的山壁上，兵在左 */
  const mouthRock = () => { poly([[250, 240], [262, 150], [286, 90], [330, 20], [420, -60], [1900, -120], [1900, 240]], CLIFF); poly([[286, 90], [330, 20], [420, -60], [1900, -120], [1900, -60], [470, 0], [380, 60]], '#cf9a74'); limb([[470, 0], [452, 90], [476, 170]], CLIFFD, 4); poly([[318, 240], [312, 190], [326, 150], [352, 128], [384, 134], [406, 160], [414, 200], [412, 240]], CLIFFD); poly([[326, 240], [322, 194], [336, 158], [356, 140], [380, 146], [398, 168], [404, 204], [402, 240]], '#1a1528'); };
  const land = (v, now) => { sky('noon', v, now, { sun: [70, 22, 17], hills: ['#b9c4c0', '#c49a7c'], y: 192 }); lens(v, 0.5, () => { box(-1500, 186, 3600, 16, '#7fb6c4'); limb([[-1500, 187], [1900, 187]], '#cfe6e4', 1.6); }); };
  const road = ({ now, p }) => {
    const v = cam(p, now), T = Math.sin(now * 1.4), o = p.out, b = p.bow, h = p.hold, t = p.turn, w = p.weep, lk = p.look, nr = p.near; land(v, now); if (p.late > 0.01) { const q = g.createLinearGradient(0, -120, 0, 220); q.addColorStop(0, `rgba(120,70,110,${0.42 * p.late})`); q.addColorStop(1, `rgba(255,170,90,${0.42 * p.late})`); g.fillStyle = q; g.fillRect(-1600, -900, 3600, 2200); } lens(v, 1, () => {
      flat(206, '#dcae80'); for (let r = 0; r < 3; r++) for (let n = 0; n < 22; n++) soldier(-330 + n * 17 + r * 7, 214 + r * 9, 1.15 + r * 0.16, ['#8c3a34', '#7a5a44'][(n + r) % 2], '#a0653f'); flat(238, '#d2a072'); poly([[-1600, 246], [240, 240], [400, 238], [330, 262], [-1600, 284]], '#ecca9a'); mouthRock();
      for (const [i, x] of [[2, 366], [0, 390]]) { person(MEN[i], x, 238, { k: 0.84, face: -1, lean: 0.12, h1: [18, -56] }); } fade(0.45, () => poly([[326, 240], [322, 194], [336, 158], [356, 140], [380, 146], [398, 168], [404, 204], [402, 240]], '#1a1528'));
      for (const x of [22, -24]) { person('soldier', x, 250, { h1: [18, -58] }); spear(x + 18, 250, 98); }
      // 扫罗
      const f = t > 0.5 ? 1 : -1, sx = lerp(116, 158, nr), sm = nr > 0.02 && Math.abs(nr - 0.5) > 0.01 && nr < 0.98; if (lk > 0.4) { put(sx, 252, 1.2, () => poly([[5, -87], [-10, -86], [-19, -52], [-22, -24], [-4, -14]], PURD)); person('saul', sx, 252, { k: 1.2, face: 1, nod: 0.46, lean: 0.1, h1: [27, -46], h2: [-10, -44] }); // 袍子从身后拉到前面，缺的那一角正对着他
        put(sx, 252, 1.2, () => { poly([[-19, -52], [-6, -46], [12, -46], [27, -48], [33, -32], [27, -29], [24, -22], [17, -21], [13, -13], [-6, -10], [-22, -24]], PUR); poly([[-19, -52], [-6, -46], [4, -30], [-6, -10], [-22, -24]], PURD); limb([[27, -48], [33, -32]], TRIM, 2.4); limb([[13, -13], [-6, -10], [-22, -24]], TRIM, 2.4); limb([[33, -32], [27, -29], [24, -22], [17, -21], [13, -13]], '#e6d6f5', 2); oval(27, -47, 4.4, 4.2, '#9a6440'); }); } else king(sx, 252, f, { step: sm ? now * 4 : null, nod: lerp(0.02, 0.5, w), lean: 0.16 * w, h1: w > 0.5 ? [11, -80] : nr > 0.7 ? [28, -56 + T * 2] : [14, -50], h2: w > 0.5 ? [7, -77] : undefined, breath: w * Math.sin(now * 5) * 1.2 }, { cut: 1 });
      // 大卫
      const dx = lerp(350, 254, o), mv = o > 0.02 && o < 0.98 && Math.abs(o - 0.6) > 0.01, kn = ramp(b, 0.05, 0.5), dn = ramp(b, 0.4, 1), oa = p.oath, hh = ramp(h, 0, 1);
      const h1 = dn > 0.3 ? [lerp(26, 44, dn), lerp(-30, -5, dn)] : oa > 0.4 ? [17, -99] : hh > 0.03 ? [lerp(16, 30, hh), lerp(-46, -88, hh)] : [16, -46]; person('david', dx, 251, { k: 1.02, face: -1, step: mv ? now * 6 : null, sit: kn, seat: 15, lean: 1.5 * dn, nod: 0.5 * dn, h1, h2: dn > 0.3 ? [lerp(22, 38, dn), lerp(-26, -5, dn)] : t < 0.4 && o > 0.9 ? [12, -72] : oa > 0.4 ? [14, -44] : undefined });
      if (oa > 0.4) scrap(dx - 14, 251 - 45, 0.62, now); else if (dn > 0.3) scrap(dx - 47, 247, 0.5, 0, 1.4); else scrap(dx - h1[0] * 1.02, 251 + h1[1] * 1.02, 0.72, now);
      dust(264, now, 0.1);
    });
  };

  const lastRock = (n) => { poly([[-1500, 900], [-1500, 260], [-60, 254], [60, 246], [96, 190], [128, 176], [150, 134], [196, 126], [310, 128], [352, 116], [1900, 96], [1900, 900]], n ? '#2c2645' : '#a06c50'); poly([[150, 134], [196, 126], [310, 128], [352, 116], [1900, 96], [1900, 118], [352, 138], [170, 146]], n ? '#453c62' : '#c98f6e'); limb([[210, 150], [200, 210], [220, 270]], n ? '#211c38' : '#85553f', 4); limb([[330, 150], [344, 220], [330, 290]], n ? '#211c38' : '#85553f', 4); };
  const ledge = ({ now, p }) => {
    const n = p.night > 0.5, v = cam(p, now), T = Math.sin(now * 1.1); sky(n ? 'night' : 'dusk', v, now, { sun: n ? [96, 40, 12] : [78, 122, 20], hills: n ? ['#262a50', '#1f2346'] : ['#8a6a88', '#75546e'], y: 196 }); lens(v, 0.8, () => { box(-1500, 200, 3600, 700, n ? '#23234a' : '#a8705c'); poly([[-1500, 236], [80, 214], [300, 208], [300, 214], [90, 226], [-1500, 270]], n ? '#363562' : '#d8a07c'); if (!n) { for (let i = 0; i < 8; i++) oval(40 - i * 16, 216 - (i % 3) * 5, 15, 8, `rgba(250,220,184,${0.6 - i * 0.06})`); for (let i = 0; i < 12; i++) soldier(34 - i * 6, 222, 0.6, '#6d3440', '#7a4a3a'); } });
    lens(v, 1, () => { lastRock(n); if (n) glow(330, 120, 110, 0.6, '255,150,80');
      person('david', 206, 127, { k: 0.8, face: -1, sit: 1, seat: 6, nod: n ? -0.02 : 0.12, h1: [28, -34 + T], h2: [22, -28] }); scrap(206 - 22, 127 - 27 + T * 0.8, 0.5, now);
      if (n) { blaze(330, 122, 16, 13, now); for (const [i, x, f] of [[0, 286, 1], [1, 374, -1], [2, 412, -1], [4, 450, -1]]) person(MEN[i], x, 124 - (x > 352 ? 5 : 0), { k: 0.74, face: f, sit: 1, seat: 11, legs: 'cross', nod: 0.24, h1: [22, -24] }); for (let i = 0; i < 9; i++) glow(470 + i * 46, 106 - (i % 2) * 4, 16, 0.6, '255,170,100'); } });
  };

  /** 洞口外面：羊圈。u 前一半扫罗走进去，后一半大卫走出来 */
  const mouth = ({ now, p }) => {
      const v = cam(p, now), u = p.u; land(v, now); lens(v, 1, () => {
        flat(206, '#dcae80'); flat(238, '#d2a072'); poly([[-1600, 246], [240, 240], [400, 238], [330, 262], [-1600, 284]], '#ecca9a'); mouthRock(); const late = u > 0.5;
        if (late) { const q = ramp(u, 0.5, 1); person('david', lerp(372, 322, q), lerp(240, 246, q), { k: lerp(0.86, 0.96, q), face: -1, step: q < 0.97 ? now * 5 : null, h1: q > 0.7 ? [15, -84] : [16, -46], h2: [14, -44] }); scrap(lerp(372, 322, q) - 14, lerp(202, 204, q), 0.62, now); fade(0.7 * (1 - q), () => poly([[326, 240], [322, 194], [336, 158], [356, 140], [380, 146], [398, 168], [404, 204], [402, 240]], '#1a1528')); }
        // 羊圈：石头垒的矮墙
        for (const x0 of [40, 156]) { for (let n = 0; n < 3; n++) sheep(x0 + 16 + n * 24, 238, 0.86, now, '#f2ead9', n % 2 ? -1 : 1, n === 1 ? 1 : 0); for (let r = 0; r < 2; r++) for (let n = 0; n < 6; n++) box(x0 - 4 + n * 16 + r * 6, 246 - r * 9, 15, 9, ['#a8896c', '#96785d', '#b39577'][(n + r) % 3], 3); }
        if (!late) { const q = ramp(u, 0, 0.45), x = lerp(120, 318, q); for (const s of [-10, 28, 262]) { person('soldier', s, 256, { face: s > 200 ? -1 : 1, h1: [18, -58] }); spear(s + (s > 200 ? -18 : 18), 256, 96); } king(x, 256, 1, { step: q < 0.98 ? now * 5 : null, h1: [14, -50] }, { k: 1.2, sway: q < 0.98 ? Math.sin(now * 5) * 2 : 0 }); }
      });
    };

  return {
    mouth, mouthOut: mouth, hide: cave, cave, near: cave, after, road, roadTalk: road, roadKing: road, roadHem: road, ledge, ledgeNight: ledge,
    /** 隐基底：光秃秃的山岩中间一道泉水 */
    engedi({ now, p }) {
      const v = cam(p, now); land(v, now); lens(v, 1, () => {
        flat(212, '#dcae80'); poly([[-1500, 250], [-1500, -40], [-80, -30], [40, 30], [96, 120], [150, 190], [170, 250]], CLIFF); poly([[-1500, -40], [-80, -30], [40, 30], [96, 120], [20, 96], [-1500, 30]], '#cf9a74'); poly([[1900, 250], [1900, -90], [470, -70], [360, 10], [310, 110], [262, 190], [240, 250]], CLIFF); poly([[1900, -90], [470, -70], [360, 10], [310, 110], [400, 70], [1900, -10]], '#cf9a74'); for (const [x, y, k] of [[-20, 150, 1], [58, 178, 0.7], [402, 150, 1.1], [350, 186, 0.7]]) put(x, y, k, () => { oval(0, 0, 17, 14, '#2c2036'); box(-17, 0, 34, 15, '#2c2036'); });
        // 泉水从山缝里落下来
        poly([[196, 112], [214, 112], [220, 236], [188, 236]], '#a9dce4'); for (let n = 0; n < 9; n++) { const u = (((now * 0.8 + n / 9) % 1) + 1) % 1; limb([[195 + (n % 4) * 6, 114 + u * 112], [194 + (n % 4) * 6, 124 + u * 112]], '#f0fbfb', 2); } poly([[150, 250], [166, 118], [196, 108], [190, 236]], CLIFFD); poly([[262, 250], [250, 122], [214, 108], [220, 236]], CLIFFD); oval(206, 246, 96, 13, '#6fb4c2'); oval(206, 243, 82, 9, '#9ad4dc'); for (let n = 0; n < 3; n++) oval(206, 242, 20 + (((now * 14 + n * 20) % 60) + 60) % 60, 3 + ((((now * 14 + n * 20) % 60) + 60) % 60) * 0.08, 'rgba(240,252,252,.25)');
        for (const [x, y, k] of [[112, 246, 0.86], [134, 252, 0.7], [296, 250, 0.95], [322, 244, 0.75]]) palm(x, y, k, now); for (const [x, y, k] of [[92, 254, 1.1], [158, 260, 0.8], [272, 260, 0.9], [340, 256, 1.2]]) bush(x, y, k, '#5f9a5a');
        person('david', 238, 262, { k: 0.52, face: -1, lean: 0.7, h1: [34, -14] }); person('man2', 264, 264, { k: 0.5, face: -1, h1: [16, -56] }); person('man', 74, 262, { k: 0.5, h1: [18, -50] });
      });
    },
    court({ now, p }) {
      const v = cam(p, now), T = Math.sin(now * 2); sky('dusk', v, now, { sun: [60, 116, 20], hills: ['#8a5f80', '#75506f'] }); lens(v, 1, () => {
        flat(222, '#9a6656'); for (const x of [340, 520]) S.house(x, 230, 2.2, x < 400 ? 1 : 0); S.tent(-40, 232, 1.1, 1); for (const x of [-130, -160, 420]) { person('soldier', x, 244, {}); } for (const [x, f] of [[306, -1], [340, -1]]) { person('soldier', x, 246, { face: f, nod: 0.14, h1: [18, -58] }); spear(x - 18, 246, 96); }
        person('servant', 146, 250, { lean: 0.18, h1: [36, -64 + T * 4], h2: [8, -44] }); king(236, 252, -1, { nod: 0.04, h1: [27, -60] }, {}); spear(236 - 32, 250, 122); limb([[204, 201], [204, 187]], '#c9a04a', 4.4); dust(262, now, 0.12);
      });
    },
    /** 野山羊岩：陡壁上的羊，底下一长队兵 */
    goats({ now, p }) {
      const v = cam(p, now); land(v, now); const goat = (x, y, k, f) => put(x, y, k, () => { for (const u of [-8, -4, 6, 10]) limb([[u, -10], [u * 0.9, 0]], '#7a5a42', 2.6); oval(0, -15, 13, 7, '#a87e58'); limb([[10, -18], [17, -27]], '#a87e58', 5); oval(19, -28 + Math.sin(now * 1.2 + x) * 0.6, 5.6, 3.6, '#8f6a48', 0.3); g.beginPath(); g.moveTo(17, -31); g.quadraticCurveTo(10, -46, -2, -40); g.strokeStyle = '#4a382c'; g.lineWidth = 2.6; g.lineCap = 'round'; g.stroke(); limb([[21, -25], [20, -19]], '#e8d8bc', 2); }, 0, f);
      lens(v, 1, () => {
        flat(216, '#dcae80'); poly([[170, 250], [196, 150], [232, 140], [246, 86], [286, 78], [300, 30], [350, 22], [372, -40], [460, -60], [1900, -90], [1900, 250]], CLIFF); poly([[196, 150], [232, 140], [330, 146], [310, 158], [204, 162]], '#dba883'); poly([[246, 86], [286, 78], [400, 84], [380, 96], [252, 98]], '#dba883'); poly([[300, 30], [350, 22], [470, 30], [450, 40], [304, 42]], '#dba883'); for (const q of [[[260, 160], [250, 200], [264, 246]], [[340, 100], [352, 134]], [[400, 100], [390, 190], [408, 250]], [[420, 40], [430, 80]]]) limb(q, CLIFFD, 4);
        goat(222, 148, 0.8, -1); goat(270, 84, 0.95, -1); goat(316, 86, 0.75, 1); goat(326, 30, 0.9, -1); goat(286, 150, 0.7, 1);
        for (let r = 0; r < 3; r++) for (let n = 0; n < 34; n++) soldier(-420 + n * 17 + (now * 6) % 17 + r * 6, 234 + r * 10, 1.25 + r * 0.14, ['#8c3a34', '#7a5a44', '#6a5070'][(n * 2 + r) % 3], '#a0653f'); king(176, 268, 1, { step: now * 5, h1: [16, -52] }, { k: 0.72, sway: Math.sin(now * 5) * 2 }); dust(276, now, 0.2);
      });
    },
    /** 满山的矛，对面一个人 */
    wide({ now, p }) {
      const v = cam(p, now); land(v, now); lens(v, 1, () => {
        flat(196, '#dcae80'); poly([[-1500, 206], [-1500, 90], [-260, 100], [-120, 160], [-40, 206]], '#c08a68'); for (let r = 0; r < 7; r++) for (let n = 0; n < 24; n++) { const x = 126 - n * 17 - (r % 2) * 8 + Math.abs(r - 3) * -6; if (r === 0 && x < -45) soldier(x - 150, 150 + ((n * 7) % 5) * 9 + Math.max(0, (x + 60) * 0.12), 1, '#8c3a34', '#a0653f'); soldier(x, 202 + r * 11, 1 + r * 0.14, ['#8c3a34', '#7a5a44', '#6a5070'][(n + r * 2) % 3], '#a0653f'); }
        mouthRock(); king(168, 252, 1, { h1: [14, -50] }, { k: 0.72, cut: 1 }); person('david', 262, 252, { k: 0.6, face: -1, h1: [28, -84] }); scrap(262 - 17, 252 - 50, 0.55, now); dust(268, now, 0.12);
      });
    },
    /** 从前：少年大卫弹琴，王听着 */
    harp({ now, p }) {
      const v = cam(p, now), T = Math.sin(now * 2.6); S.wash(['#33253a', '#5a3d44', '#6f4a48']); lens(v, 1, () => {
        for (const x of [-60, 60, 340, 460]) { box(x - 11, -200, 22, 430, '#4a3340'); box(x + 3, -200, 8, 430, '#3d2a36'); } flat(224, '#4a333a'); poly([[-1600, 238], [1900, 236], [1900, 256], [-1600, 262]], '#7d3346'); glow(196, 170, 220, 0.5, '255,186,100'); box(192, 196, 8, 34, '#6b4530', 1); S.oil(194, 196, 1.1, now);
        box(278, 140, 42, 92, '#6b4530', 6); box(284, 146, 30, 60, '#8f3f4a', 4); box(252, 210, 60, 22, '#6b4530', 3); person('saul', 280, 236, { k: 1.2, face: -1, sit: 1, seat: 22, nod: 0.36, lean: 0.12, h1: [15, -66], h2: [22, -40] });
        person('davidboy', 116, 250, { k: 0.92, sit: 1, seat: 15, nod: 0.16, h1: [28, -46 + T * 5], h2: [22, -36] }); limb([[88, 250], [120, 250]], '#5b4030', 8);
        put(146, 224, 0.9, () => { g.beginPath(); g.moveTo(-14, 8); g.quadraticCurveTo(-24, -24, -14, -40); g.moveTo(14, 8); g.quadraticCurveTo(24, -24, 14, -40); g.strokeStyle = '#c98a3c'; g.lineWidth = 5; g.lineCap = 'round'; g.stroke(); limb([[-18, -36], [18, -36]], '#e0b060', 4); box(-17, 4, 34, 12, '#a86c2a', 5); for (let n = -3; n <= 3; n++) limb([[n * 3.4, 4], [n * 3.8 + Math.sin(now * 16 + n) * 0.4, -35]], '#fbf0d0', 1); });
        for (let n = 0; n < 6; n++) { const u = (((now * 0.16 + n / 6) % 1) + 1) % 1; oval(150 + u * 110, 180 - Math.sin(u * 5 + n) * 12 - u * 10, 2, 2, `rgba(255,226,160,${0.7 * Math.sin(Math.PI * u)})`); }
      });
    },
    /** 约拿单在树林里 */
    wood({ now, p }) {
      const v = cam(p, now), T = Math.sin(now * 1.3); sky('night', v, now, { sun: [318, 34, 13], hills: ['#2c3058', '#262a4c'], y: 190 }); lens(v, 0.6, () => { flat(206, '#1f2a48'); for (let n = 0; n < 13; n++) tree(-420 + n * 98 + RN[n] * 30, 214, 1.05 + RN[n + 9] * 0.4, '#24395a', '#1e3050'); }); lens(v, 1, () => {
        flat(216, '#22304a'); for (const [x, k] of [[-90, 1.7], [50, 1.75], [320, 2], [480, 1.8]]) tree(x, 238, k, '#254a50', '#1c3a42'); person('jonathan', 190, 250, { h1: [30, -60 + T * 2], h2: [8, -44] }); person('david', 248, 250, { face: -1, nod: 0.06, h1: [14, -46] });
      });
    },
    /** 各走各的路：扫罗往左走，大卫往右上山 */
    apart({ now, p }) {
      const v = cam(p, now), u = p.u; sky('dusk', v, now, { sun: [60, 126, 20], hills: ['#8a6a88', '#75546e'] }); lens(v, 1, () => {
        flat(214, '#b57a62'); poly([[-1600, 244], [240, 238], [260, 262], [-1600, 286]], '#dca880'); poly([[250, 262], [276, 200], [330, 150], [400, 110], [1900, 60], [1900, 262]], '#9a644e'); limb([[262, 250], [306, 214], [296, 186], [350, 160], [420, 124], [1900, 74]], '#d09a78', 7);
        const x = lerp(210, 30, u); for (let r = 0; r < 2; r++) for (let n = 0; n < 22; n++) soldier(x - 70 - n * 16, 236 + r * 10, 1.3, ['#8c3a34', '#7a5a44'][(n + r) % 2], '#a0653f'); king(x, 262, -1, { step: now * 4.4, nod: 0.26, h1: [12, -46] }, { cut: 1, sway: Math.sin(now * 4.4) * 2 });
        const at = (q) => { const P = [[262, 250], [306, 214], [296, 186], [350, 160], [420, 124]], i = Math.min(3, Math.floor(q * 4)), k = q * 4 - i; return [lerp(P[i][0], P[i + 1][0], k), lerp(P[i][1], P[i + 1][1], k)]; }; for (let n = 6; n >= 0; n--) { const q = cl(lerp(0.12, 0.86, u) - n * 0.09 + 0.06), [a, b] = at(q); person(n ? MEN[n % 6] : 'david', a, b + 2, { k: 0.4, face: q > 0.25 && q < 0.5 ? -1 : 1, step: now * 5 + n, h1: [16, -50] }); }
      });
    },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
