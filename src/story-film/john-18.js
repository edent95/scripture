// 约翰福音 18 章（讲成故事）：园子里的火把，门口的一句话，炭火边三次不认，总督府里的两个人。耶稣只画成一团光；打他的那一下不画碰到。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { chain, RN } from './people.js';
import { bibleStage } from './bible-stage.js';
import { GOSPEL_FOLK, LIGHT, GARDEN, PRAE, gospelStage } from './gospel-stage.js';

const GARD = { cx: 200, cy: 150, z: 1, torches: 0, men: 0, jx: 300, px: 246, turn: -1, fall: 0, draw: 0, swing: 0, sheath: 0, bind: 0, look: 0, reach: 0 };
const YARD = { cx: 200, cy: 170, z: 1, ask: 0, hands: 1, head: 0.2, px: 252, day: 0, crow: 0 };
const PRAET = { cx: 180, cy: 150, z: 0.9, pil: 330, turn: -1, arm: 0, up: 0, jx: 176 };
const START = {
  brook: { cx: 110, cy: 160, z: 0.85, go: 0, hide: 0 }, march: { cx: 200, cy: 160, z: 0.9, go: 0 },
  supper: { cx: 220, cy: 150, z: 1.1, jx: 300 }, told: { cx: 200, cy: 160, z: 1.3 },
  garden: GARD, after: { cx: 200, cy: 150, z: 1, px: 246, far: 1 }, blade: { cx: 200, cy: 150, z: 1, down: 0 },
  gate: { cx: 210, cy: 150, z: 0.9, open: 0, jn: 120, px: 60, lamp: 0, maid: 0 },
  yard: YARD, dawnyard: { ...YARD, day: 1 }, annas: { cx: 210, cy: 150, z: 1, hit: 0, away: 0, win: 0 },
  both: { cx: 200, cy: 145, z: 1 }, praet: PRAET, praet2: { ...PRAET, pil: 300, jx: 420 },
  hall: { cx: 200, cy: 150, z: 0.9, pil: 60, turn: 1, big: 0, lean: 0, door: 0 }, cell: { cx: 200, cy: 150, z: 1, up: 0 },
};
export const BEATS = chain(START, [
  ['晚饭吃完了', 'brook', 8, { go: 1, cx: 190, cy: 146, z: 0.95 }],
  ['彼得走在后面', 'brook', 6, { hide: 1, cx: 128, cy: 176, z: 2.2 }],
  ['认得这条路的还有一个人', 'supper', 7, { jx: -120, cx: 130, z: 1.05 }],
  ['树干中间亮起了火光', 'garden', 7, { torches: 1, jx: 300, cx: 170, cy: 156, z: 0.95 }],
  ['犹大带来了', 'garden', 7, { men: 1, cx: 96, cy: 164, z: 1.35 }],
  ['这么多人，来抓一个人', 'garden', 5, { look: 1, cx: 262, cy: 158, z: 2.1 }],
  ['他从树下走出来', 'garden', 7, { jx: 180, look: 0, cx: 170, cy: 158, z: 1.25 }],
  ['拿撒勒人耶稣', 'garden', 5, { cx: 112, cy: 160, z: 1.9 }],
  ['只有这几个字', 'garden', 8, { fall: 1, cx: 66, cy: 168, z: 1.3 }],
  ['耶稣又问了一遍', 'garden', 7, { fall: 0, cx: 160, cy: 156, z: 1.05, reach: 1 }],
  ['这些人里，有彼得', 'garden', 5, { cx: 250, cy: 156, z: 2.3, reach: 0 }],
  ['彼得没有走', 'garden', 7, { draw: 1, px: 154, jx: 212, swing: 1, cx: 124, cy: 158, z: 1.45 }],
  ['彼得握着刀，等耶稣开口', 'garden', 5, { cx: 170, cy: 156, z: 1.9, turn: 1 }],
  ['把刀收进鞘里', 'garden', 7, { reach: 1, cx: 176, cy: 162, z: 1.6 }],
  ['刀尖慢慢垂了下去', 'garden', 6, { reach: 0, swing: 0, sheath: 1, cx: 156, cy: 190, z: 2.9 }],
  ['兵和差役围上去', 'garden', 7, { px: 290, turn: -1, bind: 1, cx: 170, cy: 160, z: 1.3 }],
  ['他们先带他去见一个老人', 'march', 7, { go: 1, cx: 170, cy: 156, z: 1.05 }],
  ['火把往城里去了', 'after', 8, { px: 60, far: 0, cx: 130, cy: 160, z: 1.15 }],
  ['跟上去的不止他一个', 'gate', 7, { open: 1, jn: 236, cx: 180, cy: 156, z: 1.05 }],
  ['墙里面有火光', 'gate', 6, { open: 0, cx: 90, cy: 160, z: 1.9 }],
  ['跟看门的女仆说了一声', 'gate', 7, { open: 1, jn: 206, maid: 1, cx: 190, cy: 160, z: 1.35 }],
  ['女仆举起灯', 'gate', 6, { px: 150, lamp: 1, jn: 300, cx: 188, cy: 156, z: 2.1 }],
  ['再走三步', 'gate', 5, { cx: 206, cy: 162, z: 1.5 }],
  ['她让开了路', 'gate', 7, { px: 244, maid: 2, lamp: 0.4, cx: 236, cy: 160, z: 1.9 }],
  ['生了一堆炭火', 'yard', 7, { cx: 200, cy: 150, z: 0.95 }],
  ['火边一圈都是手', 'yard', 6, { cx: 200, cy: 208, z: 2.6 }],
  ['屋里，亚那坐着', 'annas', 7, { cx: 230, cy: 156, z: 1.15 }],
  ['我向来是公开对世人说话的', 'annas', 7, { cx: 244, cy: 156, z: 1.6 }],
  ['那些话，彼得差不多都听过', 'yard', 6, { cx: 256, cy: 168, z: 1.7, head: 0.35 }],
  ['打了耶稣一个耳光', 'annas', 6, { hit: 1, win: 0, cx: 196, cy: 152, z: 1.7 }],
  ['你就指出错在哪里', 'annas', 7, { hit: 0, cx: 214, cy: 156, z: 1.25 }],
  ['这一句，没有人回答他', 'annas', 7, { away: 1, cx: 262, cy: 160, z: 1.3 }],
  ['炭烧得更红了', 'yard', 6, { cx: 226, cy: 172, z: 1.35, head: 0.5 }],
  ['有人隔着火看他', 'yard', 6, { ask: 1, cx: 168, cy: 160, z: 1.7 }],
  ['火那边还有一个人', 'yard', 6, { ask: 2, cx: 146, cy: 156, z: 2.3 }],
  ['拔刀的，就是这只手', 'yard', 6, { ask: 2, cx: 226, cy: 198, z: 3 }],
  ['立刻鸡就叫了', 'dawnyard', 7, { crow: 1, cx: 316, cy: 96, z: 1.8, hands: 0.4, head: 0 }],
  ['这句话，晚饭的时候', 'told', 7, { cx: 214, cy: 164, z: 1.6 }],
  ['炭还红着', 'dawnyard', 7, { crow: 0, hands: 0, head: 0.6, cx: 240, cy: 176, z: 1.9 }],
  ['那时是清早', 'praet', 7, { pil: 460, cx: 190, cy: 144, z: 0.82 }],
  ['送他来的人停在台阶下面', 'praet', 7, { cx: 134, cy: 200, z: 1.7 }],
  ['彼拉多只好自己出来', 'praet', 7, { pil: 296, cx: 226, cy: 150, z: 1.15 }],
  ['这个人要不是作恶的', 'praet', 6, { cx: 110, cy: 158, z: 1.6, up: 0.4 }],
  ['彼拉多摆了摆手', 'praet', 6, { arm: 1, up: 0, cx: 270, cy: 140, z: 1.8 }],
  ['彼拉多已经转过身去了', 'praet', 6, { arm: 0, turn: 1, pil: 330, cx: 316, cy: 134, z: 1.9 }],
  ['他回到里面', 'hall', 7, { pil: 300, cx: 206, cy: 148, z: 0.95 }],
  ['这里归罗马管', 'hall', 6, { turn: -1, cx: 280, cy: 150, z: 1.8 }],
  ['在这间屋子里，从来是', 'hall', 7, { cx: 236, cy: 152, z: 1.3 }],
  ['我的国不属于这世界', 'hall', 8, { big: 1, cx: 190, cy: 142, z: 1.05 }],
  ['园子里本来有一把刀', 'blade', 7, { down: 1, z: 1.25 }],
  ['他只听见了一个字', 'hall', 6, { lean: 1, pil: 262, big: 0.4, cx: 246, cy: 146, z: 1.95 }],
  ['是你说我是王', 'hall', 8, { lean: 0.3, big: 1, cx: 200, cy: 146, z: 1.4 }],
  ['转身就往外走', 'hall', 7, { lean: 0, big: 0.5, pil: -4, turn: -1, door: 1, cx: 130, cy: 150, z: 1.15 }],
  ['台阶下的人都在等他', 'praet2', 6, { pil: 270, cx: 200, cy: 146, z: 1 }],
  ['他想到一个办法', 'praet2', 7, { arm: 1, cx: 250, cy: 146, z: 1.6 }],
  ['不要这个人，要巴拉巴', 'praet2', 6, { arm: 0, up: 1, cx: 80, cy: 156, z: 1.5 }],
  ['一个人抬起了头', 'cell', 7, { up: 1, cx: 190, cy: 160, z: 1.35 }],
  ['彼拉多站在台阶上', 'praet2', 8, { up: 0.3, cx: 196, cy: 140, z: 0.76 }],
]);

/** 这一章自己用的小零件 */
function bits(S, X) {
  const { poly, limb, box, oval, glow, fade, put, blaze, person } = S;
  const lit = (a = 0.55) => ({ rim: a, rimC: LIGHT.rim });
  /** 捆在光上的绳子；手牵到 (hx, hy) */
  const rope = (x, y, a = 1, hx = null, hy = 0) => fade(a, () => { for (const [o, w] of [[-52, 13], [-47, 14], [-42, 14.5]]) limb([[x - w, y + o - 2], [x, y + o + 2.5], [x + w, y + o - 1]], '#7a5634', 3); if (hx !== null) { const mx = (x + hx) / 2, my = Math.max(y - 47, hy) + 9; limb([[x + (hx > x ? 13 : -13), y - 47], [mx, my], [hx, hy]], '#7a5634', 2.6); } });
  const sword = (x, y, rot, k = 1, sheath = 0) => put(x, y, k, () => { if (sheath < 0.98) { poly([[-2.6, -6], [2.6, -6], [2.2, -46], [0, -52], [-2.2, -46]], '#cfd6de'); limb([[0, -8], [0, -44]], '#8f98a6', 0.9); } if (sheath > 0.02) poly([[-4, -6], [4, -6], [3.4, lerp(-6, -50, sheath)], [-3.4, lerp(-6, -50, sheath)]], '#6b4530'); limb([[-8, -6], [8, -6]], '#c79a4a', 3.4); limb([[0, -5], [0, 6]], '#5a3a28', 4); oval(0, 7.6, 3, 3, '#c79a4a'); }, rot);
  const spear = (x, y, h = 124, rot = 0) => put(x, y, 1, () => { limb([[0, 0], [0, -h]], '#7d5a3e', 2.8); poly([[-4, -h], [4, -h], [0, -h - 17]], '#cfd6de'); }, rot);
  const lantern = (x, y, k, now, on = 1) => { glow(x, y + 9 * k, 58 * k, 0.75 * on, '255,190,100'); put(x, y, k, () => { limb([[0, -7], [0, 0]], '#4a3a34', 1.6); poly([[-7, 1], [7, 1], [5, -4], [-5, -4]], '#5a4438'); box(-6, 1, 12, 16, on > 0.3 ? '#ffd58a' : '#5a4a48', 1); for (const u of [-6, 0, 6]) limb([[u, 1], [u, 17]], '#5a4438', 1.5); box(-8, 16, 16, 3, '#5a4438', 1); }); };
  /** 炭火：一圈石头，红的炭，矮矮的火苗；(x, y) 底边中点 */
  const coals = (x, y, k, now, h = 1) => { glow(x, y - 8 * k, 120 * k, 0.6 * h, '255,130,60'); put(x, y, k, () => { oval(0, 0, 34, 8, '#2a1c22'); for (let n = 0; n < 15; n++) { const u = ((n * 0.618) % 1 - 0.5) * 52, v = (n % 3) * 2.4 - 4, b = 0.5 + 0.5 * Math.sin(now * 1.7 + n * 2.1); oval(u, v - 1, 6, 3.6, '#3a2226'); oval(u, v - 1.6, 4.8, 2.6, `rgb(${Math.round(150 + 100 * b * h)},${Math.round(44 + 74 * b * h)},${Math.round(30 + 24 * b)})`); } }); for (const u of [-14, 0, 13]) blaze(x + u * k, y - 1 * k, 11 * k, (9 + 4 * Math.sin(now * 3 + u)) * k * h, now, 0.8 * h); put(x, y, k, () => { for (let n = 0; n < 7; n++) { const u = -33 + n * 11; oval(u, 6 - Math.abs(n - 3) * 1.3, 7, 4.4, n % 2 ? '#6b5f70' : '#584d60'); } }); };
  /** 在走：这个参数还在变就迈步 */
  const walker = (p, B) => (key, f = 0.14) => (Math.abs((B.p[key] ?? 0) - p[key]) > 0.8 ? p[key] * f : null);
  /** 三四点在走的影子：一行人 */
  return { lit, rope, sword, spear, lantern, coals, walker, person };
}
const sets = (K) => {
  const S = bibleStage(K, { ...GOSPEL_FOLK, judas: { ...GOSPEL_FOLK.judas, top: '#8c4550', cloth: '#8c4550', shade: '#6a333d' } /* 约翰福音里犹大穿酒红，和穿绿的约翰分开 */, annas: { ...GOSPEL_FOLK.highpriest, cloth: '#8a6a9a', top: '#8a6a9a', shade: '#6a4e78' }, officer7: { ...GOSPEL_FOLK.man, skin: '#a26a44', hair: '#2a1c1a', top: '#b85f38', cloth: '#b85f38', shade: '#90462a', sash: '#3f5f7f', edge: '#e8cf9a', gown: 0, turban: '#e8d8ae', wrap: undefined, band: undefined, beard: '#2a1c1a' }, /* 第 7 章那个差役 */ }), X = gospelStage(S, K), J = bits(S, X), { g } = K;
  const { poly, limb, box, oval, glow, fade, put, lens, person, cam, sky, blaze, oil } = S, { lit, rope, sword, spear, lantern, coals, walker } = J, N = (c) => X.tone(c, 'night');
  const F = GARDEN.floor;

  /** 城外的山坡和小溪。mode 0：去园子（往右）；1：被押回城（往左） */
  const slope = (v, now) => {
    sky('night', v, now, { sun: [96, 24, 13], hills: ['#262c5c', '#1f2450'], y: 178 });
    lens(v, 0.4, () => { box(-1500, 150, 1700, 60, '#363c6c'); for (let n = -36; n < 5; n++) box(n * 42, 141, 24, 11, '#363c6c'); X.A.holy(-10, 152, 0.7, 'night'); box(150, 116, 46, 84, '#2f3562'); for (let n = 0; n < 3; n++) box(150 + n * 16, 108, 11, 10, '#2f3562'); poly([[164, 200], [164, 160], [173, 150], [182, 160], [182, 200]], '#1d2148'); for (let n = 0; n < 8; n++) box(-250 + n * 48, 162, 5, 7, 'rgba(255,200,120,.6)'); });
    lens(v, 0.7, () => { poly([[-1500, 196], [120, 198], [260, 212], [1900, 214], [1900, 1100], [-1500, 1100]], '#232a4c'); for (const [x, k] of [[330, 0.8], [430, 0.95], [540, 0.85], [660, 0.9], [-160, 0.7]]) X.olive(x, 216, k, now, 'night'); });
    lens(v, 1, () => { S.flat(230, '#2a3152'); poly([[196, 230], [232, 230], [262, 250], [250, 275], [300, 400], [120, 400], [176, 275], [206, 250]], '#3f5a8f'); for (let n = 0; n < 9; n++) { const u = ((RN[n] + now * 0.09) % 1 + 1) % 1, y = 232 + u * 70; limb([[214 + Math.sin(n * 3) * 14, y], [226 + Math.sin(n * 3) * 14, y + 1]], 'rgba(200,216,250,.7)', 1.6); } for (const x of [204, 219, 234, 248]) oval(x, 244, 8, 3.4, '#6a6f98'); for (let n = 0; n < 60; n++) { const x = -640 + RN[n] * 1640, y = 236 + RN[n + 100] * 60; if (x > 170 && x < 280) continue; limb([[x, y], [x + Math.sin(now + n) * 1.2, y - 7]], n % 2 ? '#3d4a6a' : '#1f2644', 1.8); } });
  };
  function brook({ now, p }) {
    const v = cam(p, now); slope(v, now);
    lens(v, 1, () => { const u = p.go, st = (k) => (u > 0.02 && u < 0.98 ? u * 24 + k : null), x = (a, b) => lerp(a, b, u); X.jesus(x(120, 330), 243, now, { lean: 0.12 }); person('john', x(76, 284), 243, { step: st(1), ...lit(0.5) }); person('james', x(34, 246), 242, { step: st(2) }); person('thomas', x(-6, 196), 241, { step: st(3) });
      const px = x(-60, 128); person('peter', px, 243, { step: st(0), h1: [lerp(6, 9, p.hide), lerp(-40, -47, p.hide)], nod: 0.12 * p.hide }); sword(px + 6, 243 - 48, 2.75, 0.8 * cl(0.2 + p.hide), 1); });
  }
  function march({ now, p }) {
    const v = cam(p, now); slope(v, now);
    lens(v, 1, () => { const w = now * 6, x = (a) => a - 70 * p.go; X.jesus(x(260), 243, now, { lean: -0.1 }); rope(x(260), 243, 1, x(212), 200); person('gsoldier', x(334), 242, { face: -1, step: w, h1: [14, -50] }); spear(x(320), 226, 112); person('tguard', x(200), 243, { face: -1, step: w + 1, h2: [-10, -44], h1: [16, -56], ...lit(0.5) }); X.A.torch(x(184), 187, 0.9, now); person('gsoldier', x(146), 242, { face: -1, step: w + 2, h1: [14, -56] }); X.A.torch(x(132), 186, 0.9, now); person('tguard', x(382), 242, { face: -1, step: w + 3 }); });
  }
  const guest = (who, x, f, o = {}) => person(who, x, 240, { face: f, sit: 1, seat: 12, ...o });
  function supper({ now, p, B }) {
    const v = cam(p, now); X.supper(v, now, { wind: 0.05, guests: () => { X.jesus(200, 238, now, { h: LIGHT.sit }); guest('john', 246, -1, { lean: 0.15 }); guest('peter', 146, 1); guest('james', 104, 1); guest('thomas', 344, -1); } });
    lens(v, 1, () => { const w = walker(p, B)('jx'); person('judas', p.jx, 258, { face: -1, step: w, nod: 0.2 }); });
  }
  function told({ now, p }) {
    const v = cam(p, now); X.supper(v, now, { guests: () => { X.jesus(200, 238, now, { h: LIGHT.sit, lean: 0.25 }); guest('peter', 262, -1, { lean: 0.22, h1: [10, -46], ...lit(0.6) }); guest('john', 142, 1); guest('james', 100, 1); guest('thomas', 330, -1); } });
  }
  function garden({ s, now, p, B }) {
    const v = cam(p, now); X.garden(v, now, { torches: p.torches });
    lens(v, 1, () => {
      const m = cl(p.men), off = -170 * (1 - m), st = m > 0.03 && m < 0.97 ? now * 7 : null, W = walker(p, B), look = p.look > 0.3 ? (Math.sin(now * 1.9) > 0 ? 1 : -1) : 0;
      // 树下的门徒
      person('thomas', 400, 240, { face: -1 }); person('james', 364, 241, { face: -1 }); person('john', 332, 243, { face: -1, ...lit(0.3) });
      const down = (who, x, y, o = {}) => { const f = cl(p.fall * 1.5 - (x % 7) * 0.05); person(who, x + off - 16 * f, y, { sit: f, seat: lerp(30, 5, f), lean: -0.62 * f, step: f > 0.03 ? null : st, h1: f > 0.3 ? [-18, -3] : [14, -52], h2: f > 0.3 ? [-22, -2] : undefined, ...o }); return f; };
      let f = down('gsoldier', 30, 239); spear(lerp(44, 14, f) + off, lerp(238, 244, f), 112, -1.42 * f); f = down('tguard', -14, 241); X.A.torch(0 + off - 26 * f, lerp(190, 242, f), 0.95, now, 1 - 0.5 * f); f = down('gsoldier', -56, 240); X.A.torch(-42 + off - 24 * f, lerp(190, 242, f), 0.95, now, 1 - 0.5 * f);
      const swung = p.draw > 0.5 ? ramp(s, 1.6, 2.2) : 0, hurt = B.at.startsWith('彼得没有走') ? swung : p.draw > 0.5 ? 1 : 0;
      X.jesus(p.jx, F, now, { lean: p.reach > 0.1 ? 0.1 : 0, bright: lerp(1.05, 0.95, p.bind), to: B.at.startsWith('耶稣又问') ? [262, 168] : [p.px + 26, 188], grip: p.reach });
      { const f = cl(p.fall * 1.4); person('judas', 68 + off - 14 * f, 241, { step: st, sit: f, seat: lerp(30, 5, f), lean: -0.6 * f, h1: f > 0.3 ? [-18, -3] : [12, -44], h2: f > 0.3 ? [-22, -2] : undefined, ...lit(0.35) }); }
      // 马勒古：退开，捂着耳朵的一边
      { const f = cl(p.fall * 1.4); person('servant', 104 + off - 16 * hurt - 12 * f, 244, { step: st, sit: f, seat: lerp(30, 5, f), lean: -0.3 * hurt - 0.62 * f, h1: hurt > 0.3 ? [3, lerp(-52, -92, hurt)] : f > 0.3 ? [-18, -3] : [15, -52], h2: f > 0.3 ? [-22, -2] : undefined, nod: 0.3 * hurt }); } lantern(lerp(120, 78, Math.max(p.fall, hurt)) + off + 62 * p.fall, lerp(196, 228, Math.max(p.fall, hurt)), 1, now);
      if (p.bind > 0.02) { const b = p.bind; person('gsoldier', lerp(30, p.jx - 40, b), 243, { step: b < 0.97 ? now * 6 : null, h1: [26, -48], h2: [24, -54], ...lit(0.5) }); person('officer7', lerp(420, p.jx + 42, b), 243, { face: -1, step: b < 0.97 ? now * 6 : null, h1: [24, -48], ...lit(0.5) }); rope(p.jx, F, b, p.jx - 14, 195); }
      // 彼得
      const strike = B.at.startsWith('彼得没有走') ? Math.sin(Math.PI * cl(ramp(s, 1.2, 1.7) * 0.5 + ramp(s, 1.7, 2.1) * 0.5)) : 0, d = p.draw, h = [lerp(8, 22, d), lerp(-44, lerp(-52, -92, strike), d)], face = look || (p.turn > 0 ? 1 : -1), qx = p.px + face * h[0], qy = F + h[1];
      person('peter', p.px, F, { face, step: W('px'), h1: h, lean: 0.12 * d + 0.12 * strike, nod: 0.3 * p.sheath, ...lit(0.45) });
      if (d > 0.05) sword(qx, qy, B.at.startsWith('彼得没有走') ? face * lerp(0.4, 1.75, swung) : face * lerp(0.08, p.turn > 0 ? -3.5 : 2.78, p.sheath), 1, p.sheath);
    });
  }
  function after({ now, p, B }) {
    const v = cam(p, now); X.garden(v, now, { torches: 0.12 + 0.62 * p.far });
    lens(v, 1, () => { lantern(120, 226, 0.9, now, 0.35); const w = walker(p, B)('px'); person('peter', p.px, F, { face: -1, step: w, nod: 0.25, h1: [8, -46] }); });
  }
  function blade({ now, p }) {
    const v = cam(p, now); X.garden(v, now, { moon: 1 });
    lens(v, 1, () => { X.jesus(268, F, now, { to: [176, 178], grip: p.down }); person('peter', 146, F, { h1: [29, lerp(-78, -58, p.down)], nod: 0.25 * p.down, ...lit(0.6) }); sword(175, F - lerp(78, 58, p.down), lerp(0.5, 2.6, p.down), 1.15, p.down); });
  }

  const WALL = '#8f7f74';
  function gate({ now, p, B }) {
    const v = cam(p, now), D = 236, o = cl(p.open), W = walker(p, B); sky('night', v, now, { sun: [40, 18, 12], hills: ['#262c5c', '#1f2450'], y: 190 });
    lens(v, 0.5, () => { for (let n = -10; n < 4; n++) X.A.block(n * 66, 214, 60, 40 + RN[n + 40] * 34, { time: 'night', lit: n % 3 ? 0.2 : 0.8, seed: n + 20 }); });
    lens(v, 1, () => {
      X.A.paving(232, '#a89a88', 'night'); X.stones(120, 40, 900, 196, 'night', 11); box(112, 28, 916, 15, N('#b9a68a'), 2); glow(300, 30, 190, 0.45, '255,140,70');
      box(D - 46, 100, 92, 136, N('#6d6462'), 2); box(D - 52, 92, 104, 13, N('#a89c92'), 2);
      g.save(); g.beginPath(); g.rect(D - 34, 108, 68, 128); g.clip(); box(D - 34, 108, 68, 128, '#3f2a3a'); box(D - 34, 204, 68, 40, '#5a3c40'); glow(D + 10, 206, 70, 0.9, '255,140,70'); for (const [x, c] of [[-16, '#3f5f7f'], [6, '#b5a582'], [26, '#6b2b28']]) X.A.little(D + x, 218, 1.35, c, { face: x > 0 ? -1 : 1 }); blaze(D + 2, 222, 12, 11, now, 0.9);
      if (p.jn > 206 && p.jn < 299) person('john', p.jn, 236, { step: W('jn'), a: p.jn > 238 ? cl((299 - p.jn) / 60) : 1 }); g.restore();
      const w = 68 * (1 - o) + 6; box(D - 34, 108, w, 128, N('#8a6040')); if (w > 20) for (let n = 1; n < 4; n++) limb([[D - 34 + (w * n) / 4, 110], [D - 34 + (w * n) / 4, 234]], N('#64432c'), 1.8); if (o > 0.2) poly([[D - 26, 238], [D + 34, 238], [D + 60, 310], [D - 110, 310]], `rgba(255,170,90,${0.22 * o})`);
      if (p.jn <= 206) person('john', p.jn, 243, { face: B.p.jn > p.jn + 1 ? 1 : -1, step: W('jn'), h1: B.at.startsWith('跟看门') ? [28, -66] : undefined });
      if (p.maid > 0.03) { const mx = lerp(262, 236, cl(p.maid)) + 46 * cl(p.maid - 1), hx = mx - 27, hy = 240 - lerp(48, 78, p.lamp); person('maid', mx, 241, { face: -1, h1: [27, -lerp(48, 78, p.lamp)], a: cl(p.maid * 3) }); oil(hx, hy, 1.1, now); glow(hx, hy - 8, 80, 0.5 * p.lamp); }
      const cold = B.at.startsWith('墙里面'); person('peter', p.px, 243, { step: W('px'), h1: cold || p.px < 70 ? [6, -62] : [9, -44], h2: cold || p.px < 70 ? [9, -58] : undefined, lean: cold ? 0.1 + 0.012 * Math.sin(now * 12) : 0.04, nod: 0.12, rim: 0.45 * cl(p.lamp), rimC: '255,190,110' });
    });
  }

  function yardBase(v, now, p) {
    const d = p.day > 0.5 ? 'dawn' : 'night', T = (c) => X.tone(c, d); sky(d, v, now, { sun: d === 'night' ? [80, 10, 12] : [60, 150, 18], hills: null });
    lens(v, 0.6, () => { box(-1500, 96, 3400, 200, T('#a08c78')); box(-1500, 86, 3400, 12, T('#c7b494')); for (let n = -8; n < 14; n++) { const x = n * 92 + 20; g.beginPath(); g.moveTo(x - 26, 216); g.lineTo(x - 26, 146); g.arc(x, 146, 26, Math.PI, 0); g.lineTo(x + 26, 216); g.closePath(); g.fillStyle = T('#5f5058'); g.fill(); } box(60, 40, 170, 56, T('#b39c80')); box(54, 32, 182, 10, T('#c7b494')); for (const x of [92, 132, 172]) { box(x, 52, 18, 28, d === 'night' ? '#ffcb78' : T('#6d5a52'), 2); if (d === 'night') glow(x + 9, 66, 34, 0.35); } });
    lens(v, 1, () => { X.A.paving(226, '#a8957e', d); X.stones(352, 118, 700, 112, d, 40); box(344, 108, 716, 13, T('#c7b494'), 2); });
  }
  function yard({ now, p, B }) {
    const v = cam(p, now); yardBase(v, now, p);
    lens(v, 1, () => {
      const day = p.day > 0.5, fr = { rim: 0.4, rimC: '255,150,80' }, hot = [30, -46], q = p.ask, e = Math.sin(now * 0.9) * 1.5;
      if (day || p.crow) X.rooster(330, 109, 1.15, now, p.crow * (0.6 + 0.4 * Math.sin(now * 3)));
      person('servant', 176, 233, { h1: [22, -42], h2: [18, -40], ...fr }); person('maid', 224, 233, { face: -1, h1: [22, -44], h2: [18, -42], ...fr });
      person('hired', 104, 239, { lean: 0.06, h1: q > 1.5 ? [36, -74] : [22, -48], nod: q > 1.2 ? -0.05 : 0.15 }); // 马勒古的亲戚
      coals(200, 246, 1, now, day ? 0.6 : 1);
      person('tguard', 148, 246, { h1: q > 0.4 && q < 1.5 ? [34, -78] : [hot[0], hot[1] + e], h2: [27, -43 - e], lean: 0.08, ...fr });
      const h = p.hands; person('peter', p.px, 246, { face: -1, h1: [lerp(6, 31, h), lerp(-50, -46, h) + e * h], h2: [lerp(9, 27, h), lerp(-46, -42, h)], nod: p.head, lean: 0.05 + 0.1 * p.head, ...fr });
      person('gsoldier', 312, 244, { face: -1, h1: [18, -50] }); spear(294, 242, 116);
    });
  }

  function annas({ now, p, B }) {
    const v = cam(p, now), hy = p.hit; S.wash(['#4a3a44', '#6a5250', '#7a5f55'], -100, 230);
    lens(v, 1, () => {
      box(-1600, -900, 3600, 1130, '#7a6058'); for (let n = 0; n < 30; n++) box(-600 + n * 50, 20 + RN[n + 8] * 150, 18, 2.6, 'rgba(40,24,40,.18)', 1); box(-1600, 190, 3600, 40, '#5f4648'); limb([[-1600, 190], [1900, 190]], '#8f7264', 2.4);
      // 窗外的院子
      box(48, 82, 100, 82, '#a08872', 3); g.save(); g.beginPath(); g.rect(56, 90, 84, 66); g.clip(); box(56, 90, 84, 66, '#1f2654'); box(56, 128, 84, 40, '#3d3a60'); S.oval(120, 100, 4, 4, '#f1ecd8'); glow(96, 146, 44, 0.9, '255,130,60'); put(114, 158, 0.42, () => person('peter', 0, 0, { face: -1, h1: [28, -46], h2: [24, -42], nod: 0.35 })); put(74, 158, 0.42, () => person('tguard', 0, 0, { h1: [28, -46] })); blaze(94, 156, 9, 9, now, 0.9); g.restore(); limb([[98, 90], [98, 104]], '#a08872', 3); limb([[48, 164], [148, 164]], '#c4a98a', 4);
      for (const x of [186, 372, -60]) S.poly([[x - 12, 4], [x + 12, 4], [x + 9, 190], [x - 9, 190]], '#6b5048'); X.A.paving(228, '#8f7262', 'night'); poly([[140, 236], [392, 236], [420, 264], [112, 264]], '#6a3040'); limb([[134, 241], [398, 241]], '#d8ad68', 1.6);
      X.lampstand(388, 240, 118, now); X.lampstand(162, 236, 112, now);
      // 椅子和亚那
      box(302, 212, 46, 8, '#8a5d3f', 2); for (const u of [306, 338]) box(u, 218, 7, 24, '#6b452f'); box(341, 166, 7, 50, '#8a5d3f', 2); person('annas', 322, 240, { face: -1, sit: 1, seat: 28, h1: B.at.startsWith('外面') || p.away > 0.5 ? undefined : [30, -54], nod: p.away * 0.3 });
      const a = p.away, jx = lerp(222, -60, a); X.jesus(jx, 242, now, { lean: -0.22 * hy, bright: lerp(1, 0.9, hy) }); rope(jx, 242, 1);
      const st = a > 0.02 && a < 0.98 ? now * 6 : null; person('tguard', lerp(174, -112, a), 243, { face: a > 0.02 ? -1 : 1, step: st, h1: hy > 0.02 ? [lerp(10, 25, hy), lerp(-50, -96, hy)] : a > 0.02 ? undefined : [12, -46], lean: 0.1 * hy, ...lit(0.4) }); if (a < 0.98) person('gsoldier', lerp(268, -14, a), 243, { face: a > 0.02 ? -1 : -1, step: st, h1: [16, -48], ...lit(0.3) });
    });
  }

  function both({ now, p }) {
    const v = cam(p, now), half = (l, f) => { g.save(); g.beginPath(); if (l) { g.moveTo(-1600, -900); g.lineTo(214, -900); g.lineTo(186, 1200); g.lineTo(-1600, 1200); } else { g.moveTo(214, -900); g.lineTo(2000, -900); g.lineTo(2000, 1200); g.lineTo(186, 1200); } g.closePath(); g.clip(); f(); g.restore(); };
    half(1, () => { X.garden(v, now, { torches: 0.55 }); lens(v, 1, () => { X.jesus(148, 243, now, { bright: 1.15 }); person('gsoldier', 42, 243, { h1: [14, -56], ...lit(0.4) }); X.A.torch(56, 187, 0.95, now); }); });
    half(0, () => { const w = { cx: v.cx - 52, cy: v.cy, z: v.z }; yardBase(w, now, { day: 0 }); lens(w, 1, () => { coals(196, 246, 1, now); person('peter', 258, 246, { face: -1, nod: 0.5, lean: 0.12, h1: [31, -46], h2: [27, -42], rim: 0.4, rimC: '255,150,80' }); }); });
    limb([[214, -900], [186, 1200]], '#0b0f2c', 5);
  }

  function praetorium({ now, p, B }) {
    const v = cam(p, now); X.praetorium(v, now, { time: 'dawn', crowd: 30, chair: 0 }); const W = walker(p, B);
    lens(v, 1, () => {
      const u = p.up, arm = (n) => [lerp(9, 24, u), lerp(-44, -104 + 5 * Math.sin(now * 5 + n), u)];
      person('pharisee', 20, 244, { h1: arm(1) }); person('scribe', 62, 246, { h1: arm(2) }); person('highpriest', 104, 248, { h1: u > 0.05 ? arm(3) : [16, -52] });
      if (p.jx < 400) { X.jesus(p.jx, 247, now); rope(p.jx, 247, 1, 144, 200); person('tguard', 134, 248, { h1: [10, -48], ...lit(0.4) }); }
      person('gsoldier', 408, PRAE.dais, { face: -1 }); spear(392, PRAE.dais, 118);
      const f = W('pil') !== null ? (B.p.pil > p.pil ? 1 : -1) : p.turn > 0 ? 1 : -1, a = p.arm, back = B.at.startsWith('彼拉多已经'); person('pilate', p.pil, PRAE.dais, { face: back ? (p.turn > 0.2 ? 1 : -1) : f, step: W('pil'), h1: a > 0.05 ? [lerp(8, 33, a), lerp(-42, -72 + 4 * Math.sin(now * 2.2), a)] : [10, -52], h2: [4, -50] });
    });
  }

  function hall({ now, p, B }) {
    const v = cam(p, now), W = walker(p, B), dawn = X.tone; S.wash(['#6a5a5c', '#8a766c'], -100, 230);
    lens(v, 0.8, () => { box(-1600, -900, 3600, 1120, '#b8a48e'); box(-1600, 176, 3600, 60, '#8f3f3a'); limb([[-1600, 176], [1900, 176]], '#e0b86a', 3); for (const x of [110, 250, 390, 530, -170, -310]) { box(x - 26, 60, 52, 92, '#a08c78', 2); box(x - 20, 66, 40, 80, '#8a6f62', 1); S.jar(x, 146, 1.5, '#c98a6a'); } });
    lens(v, 1, () => {
      // 外面透进来的光
      const o = lerp(0.12, 1, p.door); box(-78, 74, 100, 160, '#e2d2b4', 2); box(-68, 84, 80, 150, '#5f4640'); box(-68, 84, 80 * o, 150, '#ffdca0'); glow(-28 - 30 * (1 - o), 170, 150 * o + 20, 0.6 * o, '255,220,160');
      X.A.paving(230, '#cdbb9c', 'day', 58); poly([[-68, 234], [-68 + 80 * o, 234], [-10 + 150 * o, 330], [-90, 330]], `rgba(255,224,160,${0.4 * o})`);
      for (const x of [60, 360, 480]) X.A.pillar(x, 236, 330, 26);
      const b = p.big; X.jesus(178, 244, now, { bright: 1 + 0.2 * b }); rope(178, 244, 1); glow(178, 190, 190, 0.2 * b, '255,226,160');
      const f = W('pil') !== null ? (B.p.pil > p.pil ? 1 : -1) : p.turn > 0 ? 1 : -1, y = p.pil < 160 ? 254 : 245; person('pilate', p.pil, y, { face: f, step: W('pil'), lean: 0.16 * p.lean, h1: B.at.startsWith('在这间') ? [27, -66] : [9, -52], h2: [5, -50], ...lit(p.pil > 200 ? 0.45 : 0) });
    });
  }
 
  function cell({ now, p }) {
    const v = cam(p, now); S.wash(['#1a1626', '#2a2434'], -100, 230);
    lens(v, 1, () => { X.stones(-900, -300, 2200, 530, 'night', 77); box(-1600, 228, 3600, 900, '#2f2a40'); box(262, 40, 60, 40, '#ffd9a0'); for (const u of [272, 286, 300, 314]) limb([[u, 40], [u, 80]], '#2a2434', 4); glow(292, 60, 130, 0.55, '255,210,150'); poly([[262, 80], [322, 80], [250, 300], [70, 300]], 'rgba(255,214,150,.16)'); for (let n = 0; n < 16; n++) limb([[90 + n * 12, 236 + RN[n] * 10], [104 + n * 12, 233 + RN[n + 9] * 12]], '#8a7446', 2);
      person('barabbas', 170, 242, { sit: 1, seat: 8, legs: 'cross', lean: lerp(0.5, 0.05, p.up), nod: lerp(0.5, -0.45, p.up), h1: [20, -20], h2: [16, -18], rim: 0.35 * p.up, rimC: '255,214,150' }); X.A.chainOf(190, 222, 262, 176, 16); g.beginPath(); g.arc(264, 172, 6, 0, 6.283); g.strokeStyle = '#7d828c'; g.lineWidth = 3; g.stroke(); });
  }
  return { brook, march, supper, told, garden, after, blade, gate, yard, dawnyard: yard, annas, both, praet: praetorium, praet2: praetorium, hall, cell };
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
