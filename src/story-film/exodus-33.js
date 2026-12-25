// 《出埃及记》第 33 章，「讲成故事」的写法：上帝说「去吧，我不同去」，摩西走进营地外的帐棚，要到「我自己要去」才肯起来；最后又开口求看荣耀。
// 上帝只用光和云柱。磐石裂缝那几刻是上帝说的「到那时候」，还没有发生。镜头：p 里的 cx、cy、z。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { bibleStage } from './bible-stage.js';
import { SINAI, sinaiStage } from './sinai-stage.js';
import { RN, chain } from './people.js';

const INSIDE = { cx: 190, cy: 150, z: 1.05, light: 0.4, moses: 1, josh: 0, lean: 0.06, nod: 0, hand: 0, turn: 0, shut: 0, fist: 0, sweep: 0 };
const OUT = { cx: 180, cy: 140, z: 0.85, mx: -400, walk: 0, down: 0, glow: 0, josh: 0, guest: 0, fol: 0 };
const START = {
  foot: { cx: 200, cy: 140, z: 0.9, mx: 262, light: 0, nod: 0, pick: 0 }, footN: { cx: 200, cy: 130, z: 0.85, mx: 250, light: 0, nod: -0.2, pick: 0 },
  calf: { cx: 210, cy: 150, z: 0.85 }, oath: { cx: 200, cy: 150, z: 1 },
  land: { cx: 120, cy: 160, z: 0.9, go: 0, mid: 1, angel: 1 }, landE: { cx: 120, cy: 160, z: 0.9, go: 0, mid: 1, angel: 1 },
  camp: { cx: 200, cy: 150, z: 0.95, mx: 60, cry: 0, strip: 0, nod: 0 }, campS: { cx: 200, cy: 150, z: 1, mx: 60, cry: 1, strip: 1, nod: 0.2 },
  wrist: { cx: 200, cy: 150, z: 0.9, off: 0, bare: 0 }, wristB: { cx: 200, cy: 150, z: 1.2, off: 1, bare: 1 },
  out: OUT, outE: { ...OUT, mx: -40, walk: 1 }, outG: { ...OUT, mx: 420, walk: 1, down: 1, glow: 1 },
  doors: { cx: 170, cy: 150, z: 0.9, stand: 0, mu: 0, down: 0, bow: 0 }, doorsB: { cx: 230, cy: 150, z: 1.1, stand: 1, mu: 1.2, down: 1, bow: 0 },
  inside: INSIDE, insideJ: { ...INSIDE, moses: 0, josh: 1, light: 0.15 },
  fires: { cx: 200, cy: 140, z: 0.8, on: 0 },
  cleft: { cx: 200, cy: 60, z: 0.55, who: 0, dark: 0, gx: -260, ga: 0 },
  shard: { cx: 200, cy: 150, z: 0.9 },
};
export const BEATS = chain(START, [
  ['山脚下有一堆碎石片', 'foot', 6, { cx: 160, cy: 206, z: 2.1 }],
  ['摔碎它们的是摩西', 'calf', 8, { cx: 190, cy: 158, z: 1.1 }],
  ['现在牛犊没有了', 'foot', 6, { cx: 220, cy: 112, z: 0.72, nod: -0.15 }],
  ['你和你从埃及地领上来的百姓', 'foot', 6, { cx: 256, cy: 158, z: 1.55, light: 1, nod: -0.25 }],
  ['我要把这地赐给你的后代', 'oath', 7, { cx: 200, cy: 142, z: 1.2 }],
  ['我要派一位使者走在你前面', 'land', 8, { cx: 330, cy: 158, z: 0.95, go: 1 }],
  ['地有了，路有了', 'foot', 5, { cx: 262, cy: 150, z: 2.3, light: 0.7, nod: -0.1 }],
  ['但我不在你们中间一同上去', 'land', 7, { cx: 96, cy: 184, z: 1.6, go: 1, mid: 0, angel: 0.6 }],
  ['免得我在路上把你们灭绝', 'foot', 6, { cx: 250, cy: 166, z: 1.5, light: 0.8, nod: 0.5 }],
  ['摩西把这话带回营地', 'camp', 7, { cx: 200, cy: 160, z: 1.25, mx: 112, cry: 1, nod: 0.15 }],
  ['还有一句是给他们的', 'camp', 6, { cx: 200, cy: 116, z: 0.75, nod: 0.3 }],
  ['手上还剩一只镯子', 'wrist', 7, { off: 1, z: 1.15 }],
  ['大家都跟着摘了', 'campS', 6, { cx: 262, cy: 196, z: 1.9 }],
  ['地可以去，上帝不同去', 'campS', 6, { cx: 110, cy: 152, z: 1.9, mx: 104, nod: 0.45 }],
  ['营地外面有一顶帐篷', 'out', 6, { cx: 200, cy: 130, z: 0.7 }],
  ['他叫它会幕', 'out', 6, { cx: 260, cy: 168, z: 1.25, guest: 1 }],
  ['每次摩西往那里走', 'doors', 6, { stand: 1, mu: 0.3, cx: 150, cy: 160, z: 1.15 }],
  ['各人站在自己帐棚的门口', 'doors', 7, { mu: 1, cx: 268, cy: 150, z: 1.3 }],
  ['降下来，停在帐棚门口', 'out', 7, { cx: 270, cy: 118, z: 0.95, mx: 306, walk: 1, down: 1, glow: 0.7 }],
  ['他们在自己门口拜下去', 'doorsB', 6, { bow: 1, cx: 160, cy: 156, z: 1.05 }],
  ['里面说了什么，外面听不见', 'out', 7, { cx: 300, cy: 186, z: 1.75, mx: 420, down: 1, glow: 1 }],
  ['说完了，摩西走回营地', 'out', 7, { cx: 200, cy: 160, z: 1.15, mx: 130, walk: -1, down: 0, glow: 0.2, josh: 1 }],
  ['约书亚没有跟着回去', 'insideJ', 6, { cx: 140, cy: 190, z: 1.9 }],
  ['那段路，摩西走过很多次了', 'outE', 7, { mx: 210, walk: 1, cx: 190, cy: 168, z: 1.6 }],
  ['却没有让我知道你要派谁和我同去', 'inside', 6, { cx: 250, cy: 150, z: 1.15, hand: 0.6, light: 0.6 }],
  ['他说得很直', 'inside', 6, { cx: 214, cy: 186, z: 2.3, hand: 0, light: 0.6 }],
  ['使我认识你', 'inside', 6, { cx: 262, cy: 180, z: 1.65, hand: 1, lean: 0.2, light: 0.7 }],
  ['他想起外面那些人', 'wristB', 5, { z: 1.4, cx: 190 }],
  ['摩西说，他们是你的', 'inside', 5, { cx: 196, cy: 182, z: 1.9, turn: 1, hand: 0.8, light: 0.6 }],
  ['摩西等着回答', 'outG', 6, { cx: 230, cy: 130, z: 0.85, glow: 0.5 }],
  ['我要使你得安歇', 'inside', 6, { cx: 270, cy: 164, z: 1.35, light: 1, hand: 0 }],
  ['摩西听见了那个', 'inside', 5, { cx: 200, cy: 182, z: 2.9, turn: 1, light: 0.8 }],
  ['就不要把我们从这里领上去', 'inside', 6, { cx: 244, cy: 186, z: 2, turn: 0, hand: 1, lean: 0.34, light: 0.8 }],
  ['除了石头还是石头', 'landE', 7, { cx: 40, cy: 170, z: 1.15, go: 0, mid: 0, angel: 0 }],
  ['不就是凭你和我们同去吗', 'inside', 6, { cx: 232, cy: 188, z: 2.5, hand: 1, lean: 0.2, light: 0.85 }],
  ['哪一族的营火都一样', 'fires', 7, { cx: 190, cy: 170, z: 1.0 }],
  ['和地面上所有的民族不同', 'fires', 7, { cx: 214, cy: 128, z: 1.45, on: 1 }],
  ['你说的这件事我也要做', 'outG', 7, { cx: 296, cy: 176, z: 1.5, glow: 1 }],
  ['摩西的肩膀松了下来', 'inside', 5, { cx: 214, cy: 192, z: 2.4, lean: 0.3, nod: 0.3, light: 0.9 }],
  ['他可以起来，回营地去', 'inside', 5, { cx: 288, cy: 164, z: 1.45, lean: 0.06, nod: 0, light: 0.6 }],
  ['求你让我看见你的荣耀', 'inside', 7, { cx: 226, cy: 176, z: 1.95, lean: -0.05, nod: -0.15, light: 0.8 }],
  ['他的手在膝上攥紧了', 'inside', 5, { cx: 226, cy: 206, z: 4, fist: 1, light: 0.8 }],
  ['我要让我一切的美善从你面前经过', 'inside', 8, { cx: 215, cy: 140, z: 0.95, fist: 0, light: 1, sweep: 1 }],
  ['你不能看我的脸', 'inside', 6, { cx: 226, cy: 184, z: 2.2, shut: 1, light: 1, sweep: 0 }],
  ['说话，可以像朋友一样', 'inside', 5, { cx: 254, cy: 172, z: 1.5, shut: 0, nod: 0.5, lean: 0.2, light: 0.7 }],
  ['我这里有个地方', 'cleft', 7, { cy: 120, z: 0.8 }],
  ['刚好站得下一个人', 'cleft', 6, { cy: 156, z: 1.25, who: 1 }],
  ['用我的手掌遮住你', 'cleft', 8, { cx: 170, cy: 146, z: 1.0, dark: 1, gx: 40, ga: 1 }],
  ['石头缝里会是黑的', 'cleft', 6, { cx: 206, cy: 164, z: 2.1, dark: 1, gx: 200, ga: 0.8 }],
  ['你就看见我的背后', 'cleft', 8, { cx: 262, cy: 144, z: 1.1, dark: 0, gx: 520, ga: 1 }],
  ['抬头找那块石头', 'footN', 6, { cx: 230, cy: 96, z: 0.7 }],
  ['捡起一片碎石版', 'footN', 6, { cx: 196, cy: 196, z: 1.9, mx: 196, pick: 1, nod: 0.3 }],
  ['还能再有一次吗', 'shard', 7, { z: 1.2 }],
]);

const sets = (K) => {
  const S = bibleStage(K), Z = sinaiStage(S), { g } = K, { poly, limb, box, oval, glow, fade, put, wash, lens, person, cam, sky, flat, above, tent, rock, sheep, tree, blaze, oil, stars, ridge, dust } = S;
  const breath = (now) => Math.sin(now * 1.3) * 0.5;
  /** 云柱：底到 (x, y)，down 0 还在天上 → 1 落到地 */
  const pillar = (x, y, now, down, w = 1, warm = 0) => {
    if (down <= 0.02) return; const top = y - 620 * w, end = lerp(top, y - 8 * w, down), H = end - top; if (H < 30) return; glow(x, end - 120 * w, 190 * w, 0.5, '255,240,206');
    const sway = (u) => Math.sin(u * 9 + now * 0.4) * 6 * w + Math.sin(u * 4) * 5 * w, C3 = warm ? ['#a98f8c', '#e3bf92', '#f8dfae'] : ['#b9bccb', '#dfdcdd', '#f6f0e4'];
    C3.forEach((c, k) => { const q = [1, 0.84, 0.56][k], o = [5, 0, -6][k] * w; limb([0, 0.25, 0.5, 0.75, 1].map((u) => [x + o + sway(u), lerp(top, end - 16 * w, u)]), c, 38 * w * q); for (let n = 0; n < 26; n++) { const u = (((n / 26 + RN[n + k * 30] * 0.02 + now * 0.004) % 1) + 1) % 1, side = n % 2 ? 1 : -1, r = (13 + RN[n + 60 + k * 7] * 10) * w * q; oval(x + o + sway(u) + side * (15 + RN[n + 90] * 7) * w * q, lerp(top, end - 14 * w, u), r, r * 1.2, c); } });
    if (down > 0.9) C3.forEach((c, k) => { for (let n = 0; n < 5; n++) oval(x + sway(1) + (n - 2) * 17 * w * (1 - k * 0.16), y - (3 + k * 2) * w + (n % 2) * 2, 17 * w * (1 - k * 0.14), 8 * w * (1 - k * 0.2), c); });
  };
  /** 金牛犊，脚底 (x, y) */
  const calf = (x, y, k) => put(x, y, k, () => { const c = '#eab63e', d = '#bd8726'; glow(0, -30, 80, 0.5, '255,214,110'); for (const u of [-18, 14]) limb([[u, -22], [u, -2]], d, 6); for (const u of [-13, 19]) limb([[u, -22], [u, -2]], c, 6); oval(0, -29, 25, 12, c); oval(-4, -25, 20, 7, d); poly([[12, -38], [26, -52], [34, -46], [24, -24]], c); oval(32, -50, 9, 7, c, 0.4); oval(39, -46, 5, 4, d, 0.4); limb([[27, -55], [25, -63]], '#fff0b8', 2.6); limb([[33, -56], [35, -64]], '#fff0b8', 2.6); limb([[-24, -32], [-31, -16]], d, 3); });
  /** 跪拜：脸贴着地 */
  const bowed = (who, x, y, b, now, o = {}) => person(who, x, y, { sit: Math.min(1, b * 1.4), seat: lerp(30, 12, b), lean: 1.28 * b, nod: 0.25 * b, h1: b > 0.3 ? [lerp(22, 52, b), lerp(-40, -4, b)] : null, h2: b > 0.3 ? [lerp(20, 47, b), lerp(-40, -3, b)] : null, breath: breath(now), ...o });
  const pebbles = (y, c, d) => { for (let n = 0; n < 26; n++) rock(-420 + n * 48 + RN[n] * 26, y + RN[n + 30] * 60, 0.14 + RN[n + 60] * 0.24, c, d); };
  const foot = (tone, kind) => ({ now, p, B }) => {
    const v = cam(p, now), C = SINAI[tone]; sky(kind, v, now, { sun: kind === 'day' ? [40, 10, 14] : null, hills: [C.shade, C.face], y: 214 });
    lens(v, 0.6, () => Z.mount(now, { x: 210, y: 216, tone, cloud: 0.7 }));
    lens(v, 1, () => {
      flat(222, C.ground); limb([[-1600, 222], [1900, 222]], C.edge, 3); Z.camp(now, { x0: 420, x1: 1500, y: 250, rows: 3, k: 0.7, people: 0.4, lit: tone === 'dusk' ? 1 : 0 }); pebbles(236, C.lit, C.edge);
      above(p.mx, 236, p.light, now);
      Z.tablets(150, 246, 1.25, { broken: 1 });
      const pk = p.pick, walking = Math.abs(p.mx - B.p.mx) > 3; person('mosesold', p.mx, 240, { face: -1, nod: p.nod, lean: pk * 1.0, h1: pk > 0.05 ? [lerp(10, 40, pk), lerp(-42, -10, pk)] : null, step: walking ? now * 6 : null, breath: breath(now) });
    });
  };
  const land = ({ now, p }) => {
    const v = cam(p, now); sky('day', v, now, { sun: [330, 20, 15], hills: ['#8fae94', '#7a9a78'], y: 196 });
    lens(v, 1, () => {
      flat(200, '#d9b47e'); pebbles(206, '#c49a6a', '#a67c52'); poly([[250, 200], [1900, 196], [1900, 1100], [330, 1100], [270, 260], [296, 226]], '#7fa65a'); poly([[330, 214], [1900, 208], [1900, 260], [380, 244]], '#94b868'); 
      poly([[420, 201], [448, 201], [420, 222], [470, 246], [430, 300], [370, 300], [410, 250], [384, 222]], '#6fb0c8');
      for (const [x, y, k] of [[330, 206, 0.6], [372, 204, 0.5], [500, 208, 0.75], [560, 204, 0.6], [640, 214, 0.9], [740, 206, 0.7], [860, 212, 0.9]]) tree(x, y, k, '#4f8a4a', '#3b7040');
      for (const [x, y, f] of [[352, 246, 1], [486, 232, -1], [524, 252, 1], [600, 240, -1]]) sheep(x, y, 0.75, now, '#f6efe0', f, 1);
      for (let n = 0; n < 24; n++) { const x = 340 + RN[n + 5] * 420, y = 224 + RN[n + 40] * 50; oval(x, y, 2.4, 2.4, n % 2 ? '#f4d35e' : '#f7f0e0'); }
      // 使者：走在前面的一团光；中间：一路同行的云柱
      const go = p.go * 70; glow(196 + go, 196, 62, p.angel, '255,240,190'); glow(196 + go, 196, 22, p.angel, '255,255,240');
      if (p.mid > 0.02) fade(p.mid, () => pillar(70 + go * 0.2, 236, now, 1, 0.7)); 
      for (let r = 1; r >= 0; r--) for (let i = 0; i < 17; i++) { const x = -190 + i * 21 + r * 9 + go * 0.5; if (Math.abs(x - 96) < 34) continue; Z.tiny(x, 246 - r * 14 + Math.abs(Math.sin(now * 5 + i * 2 + r)) * -1.6 * (p.go > 0.02 ? 1 : 0), 1.55, i * 3 + r * 7); }
      if (p.mid < 0.98) oval(96, 244, 26, 5, `rgba(120,84,54,${0.3 * (1 - p.mid)})`);
    });
  };
  const bundle = (x, y, k = 1) => put(x, y, k, () => { poly([[-20, 0], [-13, -7], [13, -7], [21, 0], [8, 5], [-9, 5]], '#d9c49a'); limb([[-20, 0], [-9, 5], [8, 5], [21, 0]], '#b09a70', 1.4); for (const [u, w, r] of [[-6, -5, 4.4], [3, -6, 5], [9, -4, 3.6]]) { g.beginPath(); g.ellipse(u, w, r, r * 0.62, 0, 0, 7); g.strokeStyle = '#eab63e'; g.lineWidth = 2; g.stroke(); } });
  const camp = ({ now, p, B }) => {
    const v = cam(p, now), C = SINAI.day; sky('day', v, now, { hills: [C.shade, C.face], y: 210 }); lens(v, 0.5, () => Z.mount(now, { x: 330, y: 212, k: 0.8, cloud: 0.7 }));
    lens(v, 0.75, () => { flat(210, C.edge); Z.camp(now, { y: 226, rows: 3, k: 0.8, people: 0.3, smoke: 0.7 }); });
    lens(v, 1, () => {
      flat(226, C.ground); tent(10, 232, 1.05); tent(392, 230, 1.1, 0, '#5a4438', '#40302a'); pebbles(244, C.lit, C.edge);
      const c = p.cry, t = p.strip, b = breath(now);
      person('elder', 330, 238, { face: -1, nod: 0.45 * c, lean: 0.12 * c, breath: b });
      person('man', 184, 238, { face: -1, nod: 0.45 * c, lean: 0.08 * c, breath: b, h1: t > 0.5 ? [20, -44] : [16, -40], h2: t > 0.5 ? [22, -40] : null }); if (t < 0.5) for (let n = 0; n < 4; n++) limb([[156 + n * 2, 196 - n * 3], [184 + n * 2, 201 - n * 3]], n % 2 ? '#8a5a34' : '#6f4628', 3);
      person('woman', 262, 244, { face: -1, sit: c, seat: 12, nod: 0.45 * c, lean: 0.25 * c, h1: c > 0.5 && t < 0.5 ? [15, -56] : t > 0.5 ? [28, -14] : null, h2: c > 0.5 && t < 0.5 ? [12, -55] : null, breath: b * (1 + c) });
      person('child', 296, 244, { k: 0.62, face: -1, nod: 0.2 * c, breath: b });
      if (t > 0.5) { bundle(232, 246, 0.9); bundle(306, 252, 0.8); bundle(160, 250, 0.8); }
      const walking = Math.abs(p.mx - B.p.mx) > 3; person('mosesold', p.mx, 242, { face: 1, nod: p.nod, step: walking ? now * 6 : null, breath: b, h1: c > 0.5 && t < 0.5 ? [26, -58] : null });
    });
  };
  /** 女人的手：镯子从手腕褪下来，落进布里 */
  const wrist = ({ now, p }) => {
    const v = cam(p, now), u = p.off, sk = '#ad7449', sd = '#8f5c3a'; wash(['#c69a78', '#b98a68', '#9a6e56']); lens(v, 0.5, () => { poly([[-900, 40], [-120, 60], [-20, 250], [-900, 400]], '#6a4c46'); poly([[330, 30], [420, -20], [1500, 40], [1500, 400], [300, 260]], '#6a4c46'); }); 
    lens(v, 1, () => {
      poly([[-900, 250], [1300, 250], [1300, 900], [-900, 900]], '#86505f'); for (let n = 0; n < 9; n++) limb([[-180 + n * 90, 262], [-200 + n * 96, 420]], '#74424f', 5);
      // 布，摊在膝上
      if (p.bare < 0.5) poly([[196, 240], [250, 224], [330, 226], [386, 246], [340, 272], [240, 274]], '#ddc79c'); if (p.bare < 0.5) limb([[196, 240], [240, 274], [340, 272], [386, 246]], '#b89f72', 3);
      // 左手前臂：从左上伸过来，袖子
      limb([[-60, 96], [110, 150]], '#a86a7a', 66); limb([[104, 116], [94, 178]], '#f0d9a0', 6); limb([[104, 148], [190, 172]], sk, 33); limb([[186, 171], [228, 186]], sk, 36);
      for (const [a, b, c] of [[-13, 34, 4], [-4, 42, 12], [6, 42, 20], [15, 34, 27]]) limb([[232, 187 + a], [232 + b, 189 + a + c]], a > 8 ? sd : sk, 10.5); limb([[206, 160], [240, 158], [254, 170]], sk, 11);
      // 镯子
      const x = u < 0.5 ? lerp(150, 262, u * 2) : lerp(262, 292, u * 2 - 1), y = u < 0.5 ? lerp(161, 196, u * 2) : lerp(196, 244, Math.pow(u * 2 - 1, 2)), r = lerp(0.32, 1.25, u);
      if (p.bare < 0.5) put(x, y, 1, () => { glow(0, 0, 40, 0.4, '255,220,130'); g.beginPath(); g.ellipse(0, 0, lerp(8, 20, cl(u * 1.4)), lerp(21, 9, cl(u * 1.4 - 0.4)), 0, u < 0.35 ? -1.35 : 0, u < 0.35 ? 1.35 : 7); g.strokeStyle = '#b57d1e'; g.lineWidth = 8; g.stroke(); g.strokeStyle = '#f2c24e'; g.lineWidth = 5; g.stroke(); }, 0.25 * (1 - u)); 
      if (u > 0.02 && u < 0.98) glow(150, 161, 24, 0.25, '255,230,190'); limb([[146, 146], [141, 172]], `rgba(143,92,58,${0.6 * u})`, 3);
    });
  };
  const outSet = (tone, kind) => ({ now, p, B }) => {
    const v = cam(p, now), C = SINAI[tone]; sky(kind, v, now, { sun: kind === 'day' ? [70, 0, 13] : null, hills: [C.shade, C.face], y: 212 }); lens(v, 0.5, () => Z.mount(now, { x: -40, y: 214, k: 0.85, tone, cloud: 0.7 }));
    lens(v, 0.6, () => { flat(212, C.edge); Z.camp(now, { x0: -900, x1: 60, y: 226, rows: 3, k: 0.6, people: 0.4, smoke: 0.5, lit: tone === 'day' ? 0 : 0.8 }); });
    lens(v, 1, () => {
      flat(226, C.ground); poly([[-1500, 262], [-300, 250], [200, 238], [330, 236], [330, 246], [200, 254], [-300, 278], [-1500, 300]], C.lit); pebbles(248, C.lit, C.edge);
      tent(300, 238, 1.3, p.glow, '#8f5a48', '#6b4038'); limb([[299, 188], [327, 185]], '#e0b060', 3);
      if (p.josh > 0.02) person('joshua', 322, 240, { a: cl(p.josh * 2 - 1), k: 0.86, face: -1, breath: breath(now) });
      const gone = cl((p.mx - 292) / 14), w = p.walk; if (p.guest > 0.02) person('woman2', lerp(60, 205, p.guest), 243, { step: p.guest < 0.98 ? now * 6 : null, breath: breath(now), h1: p.guest > 0.9 ? [14, -56] : null });
      const moving = Math.abs(p.mx - B.p.mx) > 2; if (gone < 0.99) person('mosesold', p.mx, 243, { a: 1 - gone, face: w < 0 ? -1 : 1, step: moving ? now * 6 : null, lean: gone * 0.4, breath: breath(now) });
      pillar(324, 244, now, p.down, 1, tone === 'day' ? 0 : 1);
    });
  };
  /** 营地这一头：人从坐着站起来，望着远处的帐棚 */
  const doors = ({ now, p }) => {
    const v = cam(p, now), C = SINAI.day; sky('day', v, now, { hills: [C.shade, C.face], y: 196 }); 
    lens(v, 1, () => {
      flat(186, C.ground); poly([[352, 190], [362, 190], [250, 300], [130, 300]], C.lit); pebbles(200, C.lit, C.edge); tent(372, 190, 0.52, 0, '#8f5a48', '#6b4038'); 
      const m = p.mu; if (m < 1.1) { const u = cl(m); person('mosesold', lerp(238, 376, u), lerp(236, 191, u), { k: lerp(0.72, 0.4, u), step: u > 0.99 ? null : now * 6 }); }
      pillar(383, 194, now, p.down, 0.5);
      tent(-96, 240, 1.15); tent(56, 226, 0.95, 0, '#5a4438', '#40302a'); tent(-250, 236, 1.1);
      const st = p.stand, b = p.bow, P0 = (who, x, y, k, o = {}) => (b > 0.02 ? bowed(who, x, y, b, now, { k }) : person(who, x, y, { k, sit: 1 - st, seat: 13, nod: 0.06, breath: breath(now), ...o }));
      P0('woman2', 92, 230, 0.8); P0('elder', -14, 246, 1); P0('man', 162, 262, 1.02); P0('woman', 66, 268, 1.06, { h1: [17, -62], h2: [13, -54] });
      if (b < 0.05) put(66 + 14, 268 - lerp(34, 64, st), 1.06, () => { oval(0, 0, 11, 6.6, '#e9dcc0', -0.4); oval(8, -5, 4.6, 4.6, '#b57c55'); });
    });
  };
  const inside = ({ s, now, p }) => {
    const v = cam(p, now), L = p.light, pulse = 0.94 + 0.06 * Math.sin(now * 1.1); wash(['#3f2a2c', '#5a3a34', '#6b4638']);
    lens(v, 1, () => {
      // 布墙：一幅一幅垂着，上面一根横梁
      for (let n = -12; n < 20; n++) { const x = n * 58; poly([[x, -400], [x + 58, -400], [x + 58, 226], [x, 226]], n % 2 ? '#6e4638' : '#7b5040'); limb([[x + 14, -300], [x + 14 + Math.sin(now * 0.4 + n) * 2, 226]], 'rgba(40,22,22,.16)', 4); }
      poly([[-1500, -500], [1900, -500], [1900, -20], [240, 26], [-200, 4], [-1500, -40]], '#4c302c'); limb([[-1500, -40], [-200, 4], [240, 26], [1900, -20]], '#d8a85a', 2.6);
      box(-1600, 226, 3600, 900, '#8a6248'); for (const x of [-70, 276]) { limb([[x, -300], [x, 230]], '#4a2e22', 9); limb([[x - 2, -300], [x - 2, 230]], '#7a5236', 3); }
      // 门口：外面停着云柱
      glow(338, 160, 260, 0.75 * L * pulse, '255,238,196'); poly([[302, 70], [372, 70], [384, 230], [292, 230]], '#d9d2cc'); g.save(); g.beginPath(); g.moveTo(302, 70); g.lineTo(372, 70); g.lineTo(384, 230); g.lineTo(292, 230); g.closePath(); g.clip(); for (let n = 0; n < 12; n++) oval(338 + Math.sin(now * 0.5 + n * 1.9) * 24, 76 + n * 14, 36, 15, n % 2 ? '#f4eee2' : '#fffaf0'); glow(338, 150, 90, 0.8 * L, '255,244,206'); g.restore();
      poly([[296, 60], [326, 62], [312, 130], [300, 232], [282, 232]], '#5a362f'); poly([[380, 60], [352, 62], [366, 130], [380, 232], [398, 232]], '#5a362f'); limb([[290, 64], [386, 64]], '#d8a85a', 5);
      poly([[294, 232], [382, 232], [330, 300], [90, 300]], `rgba(255,240,200,${0.3 * L})`);
      if (p.sweep > 0.02) { const u = ((s * 0.16) % 1 + 1) % 1; for (let n = 0; n < 5; n++) glow(lerp(420, -120, cl(u * 1.2 - n * 0.05)), 120 + Math.sin(n * 2 + now) * 16, 120 - n * 12, 0.42 * p.sweep * Math.sin(Math.PI * u), '255,236,180'); }
      box(96, 234, 186, 9, '#b8553f', 4); for (let n = 0; n < 9; n++) limb([[108 + n * 20, 235], [108 + n * 20, 242]], '#e8c47a', 2.4); limb([[128, 238], [116, 96]], '#8a5a34', 4); S.jar(40, 236, 0.9, '#a8623c'); poly([[-6, 236], [2, 222], [22, 220], [28, 236]], '#8f7a5a');
      if (p.josh > 0.5) { person('joshua', 150, 240, { sit: 1, seat: 13, k: 0.95, nod: 0.1, breath: breath(now), h1: [22, -26] }); oil(94, 236, 1, now); }
      if (p.moses > 0.5) {
        const t = p.turn, h = p.hand, x = 204, y = 242, back = t > 0.5;
        glow(x + 26, y - 50, 80, 0.32 * L, '255,236,190');
        const h1 = p.shut > 0.05 ? [lerp(17, 19, p.shut), lerp(-24, -66, p.shut)] : p.fist > 0.05 ? [21, -23] : h > 0.05 ? [lerp(18, 38, h), lerp(-26, -46, h)] : back ? [16, -26] : null;
        const h2 = p.shut > 0.05 ? [lerp(12, 15, p.shut), lerp(-22, -60, p.shut)] : p.fist > 0.05 ? [17, -22] : h > 0.5 ? [33, -36] : null;
        person('mosesold', x, y, { sit: 1, seat: 13, face: back ? -1 : 1, lean: p.lean + p.shut * 0.25, nod: p.nod + p.shut * 0.3, h1, h2, breath: breath(now) });
        if (p.fist > 0.4) { const X = x + 20, Y = y - 23 + Math.sin(now * 16) * 0.3; oval(X, Y, 5.6, 4.8, '#a26a44'); for (let n = 0; n < 3; n++) limb([[X + 0.6 + n * 1.8, Y - 2.8], [X + 1 + n * 1.8, Y + 1.8]], '#7d4d30', 0.9); limb([[X - 4, Y + 1], [X + 1, Y + 3.4]], '#8f5c3c', 1.6); }
      }
    });
  };
  const all = {
    foot: foot('day', 'day'), footN: foot('dusk', 'dusk'),
    calf({ s, now, p }) {
      const v = cam(p, now), C = SINAI.day; sky('day', v, now, { hills: [C.shade, C.face], y: 210 }); lens(v, 0.6, () => Z.mount(now, { x: 40, y: 214, cloud: 0.8 }));
      lens(v, 1, () => {
        flat(218, C.ground); Z.crowd(now, { x0: 170, x1: 620, y: 226, rows: 3, n: 26, k: 1, arms: 1 }); poly([[-1500, 900], [-1500, 150], [-200, 176], [-60, 186], [40, 198], [98, 204], [116, 226], [126, 262], [130, 900]], C.face); poly([[98, 204], [116, 226], [126, 262], [130, 900], [96, 900], [100, 250], [88, 222]], C.shade); limb([[-200, 176], [-60, 186], [40, 198], [98, 204]], C.lit, 4);
        S.altar(290, 246, 1.1); calf(290, 206, 0.95);
        for (let n = 0; n < 5; n++) { const x = [206, 240, 336, 374, 420][n], w = Math.sin(now * 4.4 + n * 1.7); person(['man', 'woman', 'man2', 'woman2', 'servant'][n], x, 252 + (n % 2) * 6 - Math.abs(w) * 5, { k: 0.72, face: x < 290 ? 1 : -1, lean: w * 0.1, h1: [16 + w * 4, -96], h2: [-10 + w * 5, -94], step: now * 4.4 + n }); }
        const th = ramp(s, 1.9, 2.4), fl = cl((s - 2.3) / 0.6), done = s > 2.9; person('mosesold', 74, 202, { k: 0.95, lean: lerp(-0.12, 0.45, th), nod: 0.1, h1: [lerp(10, 36, th), lerp(-96, -50, th)], h2: [lerp(2, 32, th), lerp(-95, -46, th)] });
        if (!done) Z.tablets(lerp(82, 158, fl), lerp(112, 248, fl * fl) + th * 14 * (1 - fl), 0.95); else Z.tablets(158, 252, 1.05, { broken: ramp(s, 2.9, 3.3) * 0.9 + 0.1 });
        if (done) glow(158, 246, 44, 0.6 * (1 - ramp(s, 2.9, 4)), '240,220,180');
      });
    },
    oath({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { hills: ['#2c3560', '#232a50'], y: 210 }); lens(v, 0.2, () => { for (let n = 0; n < 90; n++) { const x = -160 + RN[n + 200] * 720, y = -70 + RN[n + 350] * 230; oval(x, y, 1 + RN[n] * 1.1, 1 + RN[n] * 1.1, `rgba(255,244,214,${0.6 + 0.4 * Math.sin(now * 1.7 + n)})`); } });
      lens(v, 1, () => { flat(224, '#3b3a5c'); tent(-10, 230, 0.9, 1); tent(420, 228, 0.8, 1); above(200, 236, 0.5, now); const b = breath(now); person('abraham', 104, 240, { nod: -0.35, lean: -0.05, h1: [22, -70], breath: b }); person('isaac', 202, 246, { nod: -0.32, lean: -0.05, breath: b }); person('jacob', 296, 240, { face: -1, nod: -0.34, lean: -0.05, breath: b, h1: [14, -60] }); });
    },
    land, landE: land, camp, campS: camp, wrist, wristB: wrist, out: outSet('day', 'day'), outE: outSet('dusk', 'dusk'), outG: outSet('night', 'night'), doors, doorsB: doors, inside, insideJ: inside,
    /** 夜里的平原：几族人的营火；on 中间那一族上面有光 */
    fires({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { hills: ['#252c56', '#1d2348'], y: 168 });
      lens(v, 1, () => {
        flat(172, '#20244a'); if (p.on > 0.02) { glow(210, 150, 170, 0.45 * p.on, '255,236,190'); fade(p.on, () => pillar(210, 214, now, 1, 0.62, 1)); glow(210, 206, 130, 0.55 * p.on, '255,226,160'); }
        for (const [cx, cy, k] of [[-240, 198, 0.8], [-30, 192, 0.75], [470, 194, 0.78], [700, 200, 0.9], [210, 214, 0.9], [20, 256, 1.15], [420, 258, 1.15], [-260, 262, 1.2], [120, 184, 0.55], [330, 186, 0.6], [-140, 226, 1], [590, 232, 1]]) {
          for (let n = 0; n < 5; n++) Z.tentlet(cx + (n - 2) * 34 * k, cy + (n % 2) * 7 - 3, k * 0.95, 0.3, '#544b78', '#3a345c'); for (let n = 0; n < 2; n++) { const x = cx - 18 * k + n * 40 * k, y = cy + 11 * k; blaze(x, y, 7 * k, 11 * k, now + n + cx); Z.tiny(x - 10 * k, y + 2, 0.62 * k, n + 3); Z.tiny(x + 10 * k, y + 2, 0.62 * k, n + 6); }
        }
      });
    },
    /** 山顶的磐石，中间一道缝。光从左边过来，经过，往右边去 */
    cleft({ now, p }) {
      const v = cam(p, now), D = p.dark; wash(['#33406c', '#8a6f8e', '#e2a98a']); lens(v, 0.15, () => stars(0.4, now)); lens(v, 0.35, () => { ridge(230, 34, '#7a6488', 0.011, 1); ridge(262, 22, '#64527a', 0.017, 4); });
      lens(v, 0.5, () => { for (let n = 0; n < 12; n++) oval(-420 + n * 110 + Math.sin(now * 0.2 + n) * 10, 262 + RN[n] * 24, 90, 20, 'rgba(244,216,206,.4)'); });
      lens(v, 1, () => {
        const A = '#9c6a56', Bk = '#74493f'; glow(p.gx, 120, 260, 0.75 * p.ga, '255,238,190');
        poly([[-1500, 1100], [-1500, 270], [-330, 236], [-250, 160], [-216, 60], [-150, 20], [-96, -56], [-20, -84], [60, -132], [120, -120], [176, -158], [214, -140], [262, -166], [336, -122], [400, -96], [446, -20], [520, 16], [562, 110], [610, 200], [700, 250], [1900, 280], [1900, 1100]], A);
        poly([[214, -140], [262, -166], [336, -122], [400, -96], [446, -20], [520, 16], [562, 110], [610, 200], [700, 250], [470, 238], [420, 130], [350, 60], [330, -30], [260, -70], [226, -40]], Bk); for (const q of [[[-216, 60], [-150, 20], [-96, -56], [-110, 40], [-170, 110]], [[60, -132], [120, -120], [96, -50], [40, -20], [20, -70]], [[60, 90], [110, 60], [120, 130], [84, 170]], [[262, 40], [310, 30], [330, 110], [290, 130]]]) poly(q, '#b88068'); for (const q of [[[-60, 0], [-30, 90], [-64, 190]], [[130, -60], [112, 10], [140, 50]], [[20, 60], [36, 140], [18, 214]], [[300, 150], [330, 190], [320, 232]], [[-180, 150], [-150, 220]]]) limb(q, 'rgba(70,38,38,.4)', 3);
        // 裂缝：上面一线，越往下越宽，底下刚好站一个人
        limb([[206, -140], [196, -90], [214, -40], [202, 6], [214, 44]], '#3a2430', 5); const crack = [[214, 28], [220, 70], [232, 108], [226, 150], [238, 196], [234, 240], [174, 240], [178, 204], [170, 160], [186, 122], [180, 86], [204, 56]]; if (p.ga > 0.02) for (let n = 0; n < 4; n++) glow(p.gx - n * 34 * (p.gx > 100 ? 1 : -1), 130 + Math.sin(now * 0.9 + n * 2) * 14, 170 - n * 22, 0.42 * p.ga, '255,240,200'); poly(crack, '#2b1c26'); limb([[204, 56], [180, 86], [186, 122], [170, 160], [178, 204], [174, 240]], '#c08a6e', 2.4);
        glow(206, 210, 46, 0.3 * (1 - D), '255,220,180'); if (p.who > 0.02) { g.save(); g.beginPath(); crack.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.clip(); person('mosesold', 203, 239, { a: p.who, k: 0.94, face: p.gx > 200 ? 1 : -1, lean: 0.03, nod: D > 0.4 ? 0.4 : 0, h1: D > 0.4 ? [10, -58] : p.gx > 400 ? [14, -48] : null, breath: breath(now) }); poly(crack, `rgba(14,8,18,${0.66 * D})`); g.restore(); }
        poly([[-240, 236], [470, 238], [560, 262], [-330, 262]], '#c89170'); poly([[-330, 262], [560, 262], [760, 420], [-560, 420]], '#8a5a4a'); for (const [x, k] of [[60, 0.5], [118, 0.3], [300, 0.45], [360, 0.7], [-60, 0.8]]) rock(x, 246, k, '#b88068', '#74493f');
        // 经过的光：一大片，没有形状
        if (p.ga > 0.02) { for (let n = 0; n < 34; n++) { const u = ((RN[n] + now * 0.06) % 1 + 1) % 1; oval(p.gx - 40 + (RN[n + 40] - 0.5) * 340, 236 - u * 230, 1.7, 1.7, `rgba(255,246,214,${p.ga * Math.sin(Math.PI * u)})`); } }
      });
    },
    /** 手里的碎石版 */
    shard({ now, p }) {
      const v = cam(p, now); wash(['#2f2352', '#7d4672', '#c96f5a']); lens(v, 0.3, () => Z.mount(now, { x: 260, y: 300, k: 1.2, tone: 'dusk' })); 
      lens(v, 1, () => {
        const sk = '#a26a44', sd = '#7d4d30'; glow(200, 130, 170, 0.35, '255,210,160'); limb([[-60, 330], [96, 214]], '#a8543a', 70); limb([[460, 330], [306, 214]], '#823d2a', 70); limb([[72, 184], [124, 246]], '#e8cf9a', 6); limb([[330, 184], [278, 246]], '#e8cf9a', 6);
        limb([[104, 212], [140, 186]], sk, 34); limb([[298, 212], [262, 186]], sd, 34);
        poly([[118, 176], [128, 92], [170, 66], [206, 74], [232, 60], [268, 104], [286, 168], [250, 196], [214, 186], [180, 204], [146, 194]], '#a3937c'); poly([[124, 168], [134, 96], [172, 73], [206, 81], [230, 68], [262, 107], [278, 164], [248, 187], [214, 177], [180, 194], [150, 185]], '#dccfb8'); 
        for (const [y, a, b] of [[104, 146, 182], [104, 192, 236], [122, 142, 206], [122, 216, 256], [140, 140, 172], [140, 182, 224], [158, 146, 186]]) limb([[a, y], [(a + b) / 2, y - 1.6], [b, y + 0.6]], '#a08e74', 3.4);
        for (const [y, o] of [[158, 0], [172, 5], [186, 12]]) { limb([[126 + o, y + 16], [156 + o, y]], sk, 11); limb([[276 - o, y + 16], [246 - o, y]], sd, 11); } limb([[118, 190], [124, 146]], sk, 12); limb([[284, 190], [280, 146]], sd, 12);
      });
    },
  };
  return all;
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
