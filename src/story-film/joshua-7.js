// 《约书亚记》第 7 章，「讲成故事」的写法：亚干在帐篷底下埋了东西；三千人从一座小城逃回来；约书亚伏在约柜前；第二天，人群一圈一圈小下去，只剩一个人。
// 上帝说话只用上面来的光。败仗只画掉在坡上的枪；亚割谷的结局只画地上的石头和石头堆。布景在 joshua-stage.js，这里加帐篷里面、约柜前、取人的平地、山谷。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';
import { JOSHUA_FOLK, joshuaStage } from './joshua-stage.js';

const MORE = { ...JOSHUA_FOLK, achan: { ...FOLK.man, skin: '#9a623f', hair: '#1d1518', beard: '#1d1518', cloth: '#d08a34', top: '#d08a34', shade: '#a86b22', sash: '#5a2f4a' } };
const DEN = { cx: 200, cy: 170, z: 1.1, dig: 0, cover: 0 };
const YARD = { cx: 200, cy: 170, z: 1.1, b: 2, light: 0, sh: 0 };
const SORT = { cx: 200, cy: 170, z: 0.9, n: 0 };
const PAIR = { cx: 200, cy: 170, z: 1.2, down: 0, talk: 0 };
const VAL = { cx: 200, cy: 150, z: 0.9, heap: 0 };
const START = {
  den: DEN, denB: { ...DEN, dig: 1, cx: 230, z: 1.6 }, anger: { cx: 200, cy: 150, z: 0.9, red: 0 }, morn: { cx: 200, cy: 160, z: 1.1 },
  hills: { cx: 200, cy: 160, z: 1 }, report: { cx: 200, cy: 170, z: 1.1, wave: 0 }, up: { cx: 220, cy: 180, z: 1.2 }, chase: { cx: 240, cy: 140, z: 0.9 }, lost: { cx: 230, cy: 150, z: 1 }, lost2: { cx: 170, cy: 180, z: 1.3 }, melt: { cx: 200, cy: 170, z: 1.1 },
  tear: { cx: 180, cy: 170, z: 1.2 }, yard: YARD, yardE: { ...YARD, sh: 0.4 }, yardN: YARD, yardL: { ...YARD, light: 1, z: 1.4, cx: 180 }, yardR: { ...YARD, b: 1, light: 0.7, cx: 180, z: 1.4 }, yardS: { ...YARD, b: 0, light: 0.6, z: 1.2 },
  river: { cx: 200, cy: 160, z: 1 }, ring: { cx: 200, cy: 160, z: 1.2 }, hide: { cx: 200, cy: 190, z: 1.3 },
  all: SORT, sort: { ...SORT, n: 0.4, z: 1 }, few: { ...SORT, n: 2, z: 1.2 }, feet: { ...PAIR, cx: 220 }, line: { cx: 220, cy: 160, z: 1 }, alone: { cx: 250, cy: 160, z: 1.6 },
  pair: PAIR, pairB: { ...PAIR, down: 1 }, pairC: { ...PAIR, down: 0.4, talk: 1 }, loot: { cx: 200, cy: 160, z: 1.1, hand: 0 }, dug: { cx: 200, cy: 170, z: 1.1, lift: 0 }, laid: { cx: 200, cy: 160, z: 0.9 },
  walk: VAL, face: { cx: 200, cy: 170, z: 1.2 }, stones: { ...VAL, z: 1.2, cy: 180 }, heap: { ...VAL, heap: 0.1 }, name: { ...VAL, heap: 1, z: 1.2 }, stay: { cx: 200, cy: 170, z: 1.1 }, ai: { cx: 230, cy: 160, z: 1 },
};
export const BEATS = chain(START, [
  ['夜里，有一个人在自己的帐篷里挖土', 'den', 7, { cx: 210, cy: 176, z: 1.5, dig: 0.6 }],
  ['他叫亚干', 'den', 6, { cx: 226, cy: 204, z: 2, dig: 1 }],
  ['他把土填回去，踩平', 'denB', 7, { cx: 230, cy: 186, z: 1.5, cover: 1 }],
  ['可是有一位看见了', 'anger', 7, { cx: 204, cy: 164, z: 1.25, red: 1 }],
  ['约书亚什么也不知道', 'morn', 6, { cx: 190, cy: 164, z: 1.5 }],
  ['下一座城叫艾城', 'hills', 7, { cx: 250, cy: 150, z: 1.35 }],
  ['探子回来的时候，脚步很轻松', 'report', 7, { cx: 190, cy: 170, z: 1.35 }],
  ['不用劳累全体百姓到那里去', 'report', 6, { cx: 236, cy: 172, z: 1.9, wave: 1 }],
  ['耶利哥那么厚的墙都塌了', 'up', 7, { cx: 250, cy: 160, z: 1.5 }],
  ['艾城的人冲出城门', 'chase', 7, { cx: 180, cy: 150, z: 1.1 }],
  ['百姓的心就化了', 'melt', 7, { cx: 190, cy: 180, z: 1.45 }],
  ['约书亚撕裂了自己的衣服', 'tear', 6, { cx: 176, cy: 160, z: 2 }],
  ['他在约柜前面趴下去', 'yard', 7, { cx: 190, cy: 180, z: 1.35 }],
  ['影子一点一点变长', 'yardE', 7, { cx: 170, cy: 176, z: 0.95, sh: 1 }],
  ['「哎呀，主耶和华啊！」', 'yardN', 8, { cx: 180, cy: 206, z: 2.2 }],
  ['那条河，是他领着大家走过来的', 'river', 7, { cx: 200, cy: 170, z: 1.25 }],
  ['他说，这地的人听见了', 'ring', 7, { cx: 200, cy: 150, z: 0.85 }],
  ['「起来！」耶和华说', 'yardN', 6, { cx: 190, cy: 160, z: 1.15, light: 1 }],
  ['约书亚抬起了头', 'yardL', 6, { cx: 186, cy: 190, z: 2, b: 1 }],
  ['「以色列犯了罪。」', 'hide', 7, { cx: 200, cy: 200, z: 1.9 }],
  ['约书亚慢慢站起来', 'yardR', 6, { cx: 190, cy: 170, z: 1.4, b: 0 }],
  ['拿了东西的那个人，要被火烧掉', 'yardS', 6, { cx: 200, cy: 160, z: 0.9 }],
  ['那个人是谁，耶和华没有说', 'yardS', 6, { cx: 176, cy: 160, z: 1.9, light: 0.15 }],
  ['约书亚一早起来。以色列人站在他面前', 'all', 7, { cx: 210, cy: 166, z: 0.88 }],
  ['头一个取中的，是犹大支派', 'sort', 6, { cx: 206, cy: 176, z: 1.1, n: 1 }],
  ['别的支派都退到后面去了', 'sort', 7, { cx: 214, cy: 186, z: 1.3, n: 2 }],
  ['人少了许多。再往下', 'sort', 6, { cx: 236, cy: 196, z: 1.75, n: 3 }],
  ['有一个人，每一次都留在里面', 'feet', 7, { cx: 268, cy: 172, z: 2, down: 1 }],
  ['撒底家的男人也走到前面', 'line', 8, { cx: 210, cy: 170, z: 1.2 }],
  ['最后，只剩下亚干站在那里', 'alone', 6, { cx: 230, cy: 160, z: 0.95 }],
  ['约书亚走到他面前', 'pair', 6, { cx: 210, cy: 170, z: 1.4, down: 1 }],
  ['「我确实得罪了耶和华以色列的上帝。」', 'pairB', 6, { cx: 252, cy: 168, z: 2.1, down: 0.3, talk: 1 }],
  ['他说，在耶利哥的战利品里', 'loot', 8, { cx: 214, cy: 176, z: 1.6 }],
  ['「我就贪图它们，拿了去。」', 'loot', 6, { cx: 200, cy: 190, z: 2.1, hand: 1 }],
  ['一件外衣，一些银子，一条金子', 'lost', 7, { cx: 200, cy: 160, z: 1.2 }],
  ['「看哪，它们埋在我帐棚里面的地下，」', 'pairC', 6, { cx: 230, cy: 172, z: 1.8, down: 1 }],
  ['约书亚派去的人跑到那顶帐篷', 'dug', 6, { cx: 220, cy: 184, z: 1.5, lift: 0.02 }],
  ['外衣在那里。银子在下面', 'dug', 6, { cx: 226, cy: 196, z: 2, lift: 1 }],
  ['他们把东西拿回来', 'laid', 7, { cx: 200, cy: 196, z: 1.6 }],
  ['约书亚和全以色列人把亚干带到', 'walk', 7, { cx: 200, cy: 170, z: 1.15 }],
  ['「你为什么给我们招来灾祸？」', 'face', 6, { cx: 200, cy: 170, z: 1.55 }],
  ['全以色列人用石头砸他', 'stones', 7, { cx: 190, cy: 200, z: 1.7 }],
  ['他们在亚干身上堆起', 'heap', 7, { cx: 200, cy: 170, z: 1.2, heap: 1 }],
  ['人都走了。约书亚在石头堆旁边', 'stay', 7, { cx: 180, cy: 170, z: 1.4 }],
  ['艾城还在山上', 'ai', 7, { cx: 250, cy: 150, z: 1.3 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), J = joshuaStage(S, K), { poly, limb, box, oval, glow, fade, lens, person, cam, rock, flat, tent, put } = S;
  const br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.6;
  const dim = (a, c = '10,12,42') => { if (a > 0.01) { g.fillStyle = `rgba(${c},${a})`; g.fillRect(-1700, -900, 4000, 2600); } };
  const spear = (x, y, h = 128, rot = 0) => put(x, y, 1, () => { limb([[0, 0], [0, -h]], '#8a5a34', 3); poly([[-4, -h + 2], [0, -h - 15], [4, -h + 2]], '#d3d8da'); }, rot);
  // ── 那三样东西 ──
  /** 示拿来的外衣，领口在 (x, y)，挂着或提着，约 60 宽 78 高 */
  const cloak = (x, y, k = 1, now = 0) => put(x, y, k, () => { const w = Math.sin(now * 1.4) * 2; poly([[-12, 0], [12, 0], [33, 18], [28, 32], [19, 25], [25 + w, 78], [-25 + w, 78], [-19, 25], [-28, 32], [-33, 18]], '#2f4f9f'); poly([[-4, 0], [4, 0], [7 + w, 78], [-7 + w, 78]], '#b8334a'); limb([[-4, 0], [-7 + w, 78]], '#f0c45a', 2); limb([[4, 0], [7 + w, 78]], '#f0c45a', 2); limb([[-24 + w, 72], [24 + w, 72]], '#f0c45a', 3); limb([[-22 + w, 64], [22 + w, 64]], '#b8334a', 3); for (const f of [-1, 1]) { limb([[f * 32, 19], [f * 27, 31]], '#f0c45a', 3); for (let n = 0; n < 4; n++) poly([[f * 14, 26 + n * 10], [f * 18, 30 + n * 10], [f * 14, 34 + n * 10], [f * 10, 30 + n * 10]], '#f0c45a'); } });
  /** 平铺在地上的外衣，中点 (x, y) */
  const spread = (x, y, k = 1, soil = 0) => put(x, y, k, () => { poly([[-52, 6], [-40, -8], [-20, -12], [22, -12], [44, -8], [56, 6], [30, 5], [36, 14], [-34, 14], [-26, 5]], '#2f4f9f'); poly([[-6, -12], [6, -12], [9, 14], [-9, 14]], '#b8334a'); limb([[-6, -12], [-9, 14]], '#f0c45a', 1.8); limb([[6, -12], [9, 14]], '#f0c45a', 1.8); limb([[-34, 12], [36, 12]], '#f0c45a', 2.6); limb([[-50, 5], [-39, -7]], '#f0c45a', 2.4); limb([[54, 5], [43, -7]], '#f0c45a', 2.4); if (soil) for (let n = 0; n < 12; n++) oval(-36 + RN[n] * 74, -8 + RN[n + 20] * 20, 2 + RN[n + 9] * 3, 1.4, '#6d4a34'); });
  const silver = (x, y, k = 1) => put(x, y, k, () => { for (const [u, v, r] of [[-15, 0, 0.2], [-5, 1, -0.3], [6, 0, 0.1], [16, 1, 0.4], [-9, -5, 0], [1, -6, 0.3], [11, -5, -0.2], [-3, -11, 0.1], [6, -11, -0.4]]) put(u, v, 1, () => { box(-6, -4, 12, 7, '#c3ccd2', 2); box(-6, -4, 12, 2.6, '#f0f4f6', 1); }, r); });
  const gold = (x, y, k = 1, rot = 0) => put(x, y, k, () => { poly([[-20, 3], [-17, -5], [18, -5], [21, 3]], '#c08a28'); poly([[-17, -5], [-14, -9], [15, -9], [18, -5]], '#ffd978'); }, rot);
  const shine = (x, y, now, o = 0) => glow(x, y, 26, 0.45 + 0.3 * Math.sin(now * 2 + o), '255,240,190');

  // ── 帐篷里面 ──
  const hole = { x: 262, y: 252 };
  function inside(v, now, night) {
    const m = (a, b) => (night ? b : a); S.wash([m('#7a5a48', '#2a1d2c'), m('#a67f5e', '#4a3038')], -100, 230);
    lens(v, 1, () => {
      poly([[-1500, -700], [1900, -700], [1900, 236], [-1500, 236]], m('#8f6c52', '#3a2730')); for (let n = -14; n < 20; n++) poly([[n * 90, -300], [n * 90 + 45, -300], [n * 90 + 62, 236], [n * 90 - 6, 236]], m('#997658', '#432d36')); for (let n = -10; n < 16; n++) limb([[n * 120, 60], [n * 120 + 60, 74], [n * 120 + 120, 60]], m('#7a5a45', '#2c1d28'), 3);
      for (const x of [56, 356]) { box(x - 4, -300, 8, 540, m('#a87a4a', '#6d4a38')); }
      poly([[-60, 236], [-46, 88], [0, 66], [32, 88], [40, 236]], m('#e9d3a0', '#1a2350')); if (night) for (let n = 0; n < 8; n++) oval(-40 + RN[n] * 70, 96 + RN[n + 9] * 90, 1.1, 1.1, '#f1ecd8'); poly([[-66, 236], [-50, 84], [-30, 76], [-40, 236]], m('#7a5a45', '#2c1d28')); poly([[48, 236], [36, 84], [18, 76], [26, 236]], m('#7a5a45', '#2c1d28'));
      flat(230, m('#a9835c', '#5a3f3e')); oval(200, 252, 190, 16, m('#b8926a', '#6a4a44')); for (const [x, y, k, c] of [[318, 238, 0.9, '#a8623c'], [340, 242, 0.7, '#8f5a3c']]) S.jar(x, y, k, c); box(386, 206, 54, 30, m('#8a5a3a', '#5f3f34'), 3);
    });
  }
  const mat = (x, y, w, night) => { const c = night ? '#8a5a4a' : '#b8704a', d = night ? '#c99a62' : '#e6c07a'; poly([[x - w, y + 11], [x - w + 14, y - 10], [x + w - 8, y - 10], [x + w + 6, y + 11]], c); for (const u of [-0.6, -0.2, 0.2, 0.6]) limb([[x + u * w + 4, y - 9], [x + u * w * 1.1 - 2, y + 10]], d, 2.4); };
  const den = ({ s, now, p }) => {
    const v = cam(p, now), q = cl(p.dig), c = p.cover; inside(v, now, 1);
    lens(v, 1, () => {
      S.oil(166, 252, 1.2, now, 1); glow(230, 220, 120, 0.3, '255,190,110');
      const open = cl(q - cl(c * 2.2)); if (open > 0.03) { oval(hole.x, hole.y, 34 * open, 9 * open, '#1c1218'); oval(hole.x, hole.y + 2.4, 28 * open, 6 * open, '#2e1d20'); }
      const heap = open; if (heap > 0.05) { poly([[296, 262], [306, 262 - 18 * heap], [320, 262 - 24 * heap], [336, 262 - 14 * heap], [346, 262]], '#7a5340'); for (let n = 0; n < 7; n++) oval(300 + n * 7, 260 - RN[n] * 12 * heap, 3, 2.4, '#5d3e34'); }
      if (c > 0.5) mat(lerp(330, 262, ramp(c, 0.5, 0.95)), 254, 48, 1); else { limb([[86, 262], [128, 258]], '#8a5a4a', 11); oval(128, 258, 5, 5.6, '#c99a62'); }
      if (c < 0.3) { oval(196, 261, 21, 8, '#c9b48a'); oval(192, 257, 13, 6, '#d8c7a0'); limb([[198, 252], [204, 246]], '#a6916a', 4); }
      if (c < 0.55) { const t = Math.sin(now * 3.6); person('achan', 212, 254, { face: 1, sit: 1, seat: 13, legs: 'cross', lean: 0.72 + 0.07 * t, nod: 0.35, h1: [47 + t * 5, -4 - Math.max(0, t) * 9], h2: [39 - t * 4, -4 - Math.max(0, -t) * 7] }); if (c < 0.05) for (let n = 0; n < 4; n++) { const u = (((now * 1.1 + n / 4) % 1) + 1) % 1; oval(270 + u * 44, 246 - Math.sin(Math.PI * u) * 26, 2.2, 1.8, '#7a5340'); } }
      else person('achan', 206, 250, { face: 1, nod: 0.38, breath: br(now), step: s < 4.5 && c < 0.98 ? now * 4 : null });
    });
  };
  const dug = ({ now, p }) => {
    const v = cam(p, now), L = p.lift; inside(v, now, 0);
    lens(v, 1, () => {
      limb([[330, 262], [372, 258]], '#b8704a', 11); oval(330, 262, 5, 5.6, '#e6c07a'); poly([[290, 264], [300, 248], [314, 243], [330, 252], [340, 264]], '#8a6248'); oval(258, 254, 36, 10, '#3a2822'); if (L > 0.12) silver(258, 255, 0.95); else spread(258, 253, 0.6, 1); shine(258, 248, now); if (L > 0.12) { gold(286, 262, 0.7, -0.1); shine(286, 256, now, 2); }
      person('officer', 318, 252, { face: -1, nod: 0.3, lean: 0.2, h1: [30, -44], h2: [26, -40], breath: br(now) }); person('eastman', 192, 254, { face: 1, lean: lerp(0.6, 0.06, L), nod: 0.2, h1: [lerp(44, 40, L), lerp(-26, -84, L)], h2: [lerp(36, 32, L), lerp(-24, -82, L)] }); if (L > 0.12) cloak(233, lerp(214, 171, L), 0.92, now); 
    });
  };

  // ── 约柜前 ──
  const yard = (time) => ({ now, p }) => {
    const v = cam(p, now), T = (c) => J.tone(c, time), nt = time === 'night'; J.air(v, now, time); lens(v, 0.6, () => { flat(198, T('#bda770')); for (let n = -7; n < 12; n++) tent(n * 88 + 20, 212, 0.4, nt ? 0.7 : 0, T('#6a5058'), T('#3f3440')); });
    lens(v, 1, () => {
      flat(224, T('#cdae74')); const b = p.b, sit = cl(b), low = cl(b - 1), sh = p.sh; tent(372, 236, 1.1, nt ? 0.5 : 0, T('#7a4f5a'), T('#573641'));
      const shad = (x, y, w) => { if (sh > 0.02) poly([[x - 20, y], [x + 24, y], [x + 16 - w * sh, y + 12], [x - 14 - w * sh, y + 9]], 'rgba(50,24,50,.26)'); }; shad(170, 256, 130); shad(96, 252, 120); shad(56, 262, 120); shad(288, 246, 150);
      if (p.light > 0.02) S.above(180, 250, p.light, now); for (const u of [-28, 28]) box(292 + u - 8, 234, 16, 12, T('#8c7a6a'), 2); J.H.ark(292, 236, 0.95, { shine: 0.55 + 0.3 * p.light, pole: 70 });
      const bow = (w, x, y, o) => person(w, x, y, { face: 1, sit: 1, seat: 12, legs: 'cross', lean: 1.16 + Math.sin(now * 0.9 + o) * 0.015, nod: 0.42, h1: [45, -5], h2: [38, -4] });
      bow('elder', 84, 250, 0); bow('eastman2', 34, 260, 1); bow('man2', -22, 252, 2); for (const [x, y] of [[126, 224], [76, 234]]) for (let n = 0; n < 6; n++) oval(x + (RN[n] - 0.5) * 16, y + RN[n + 9] * 6, 1.8, 1.2, T('#cdb287'));
      person('joshua', 164, 254, { face: 1, sit, seat: lerp(47, 12, sit), legs: sit > 0.5 ? 'cross' : 'front', lean: lerp(0.02, 1.16, low), nod: lerp(-0.34 * cl(p.light + 0.2) * (b > 0.5 ? 1 : 0.6), 0.42, low), h1: low > 0.05 ? [lerp(17, 45, low), lerp(-25, -5, low)] : null, h2: low > 0.05 ? [lerp(12, 38, low), lerp(-22, -4, low)] : null, breath: br(now) }); if (nt) dim(0.1 * (1 - p.light));
    });
  };

  // ── 山坡 ──
  const ROAD = [[190, 236], [250, 208], [226, 190], [268, 172], [280, 166]];
  const onRoad = (u) => { const q = cl(u, 0, 0.999) * 4, i = Math.floor(q); return [lerp(ROAD[i][0], ROAD[i + 1][0], q - i), lerp(ROAD[i][1], ROAD[i + 1][1], q - i)]; };
  const hills = (o, f) => ({ s, now, p, B }) => { const v = cam(p, now); J.hills(v, now, o); f(v, now, s, p, B); };
  /** 从城门往下的坡；seen 1 后面有人追 */
  const slope = (v, now, time) => { const T = (c) => J.tone(c, time); J.air(v, now, time, { y: 210 }); lens(v, 0.6, () => { poly([[-1500, 260], [100, 214], [240, 150], [340, 110], [470, 96], [1900, 90], [1900, 1000], [-1500, 1000]], T('#98a068')); J.town(372, 112, 0.8, { time, now }); }); lens(v, 1, () => { poly([[-1500, 292], [-100, 272], [120, 250], [300, 212], [470, 160], [1900, 40], [1900, 1300], [-1500, 1300]], T('#a9ab72')); poly([[-140, 1300], [40, 266], [210, 236], [400, 184], [470, 163], [520, 158], [360, 226], [230, 268], [180, 1300]], T('#dcc596')); for (const [x, y, k] of [[-60, 278, 0.8], [330, 246, 0.7], [70, 292, 0.6]]) rock(x, y, k, T('#b3a58c'), T('#93866f')); }); };
  const gy = (x) => (x < 120 ? lerp(272, 250, cl((x + 100) / 220)) : x < 300 ? lerp(250, 212, (x - 120) / 180) : lerp(212, 160, (x - 300) / 170)) + 8;
  const lost = ({ now, p }) => { const v = cam(p, now); slope(v, now, 'dusk'); lens(v, 1, () => { for (let n = 0; n < 36; n++) { const R = n % 3, x = -90 + Math.floor(n / 3) * 44 + R * 13 + RN[n] * 16, y = gy(x) + 6 + R * 19 + RN[n + 40] * 7; put(x, y, 0.28 + R * 0.06, () => { limb([[-46, 0], [40, 0]], '#5d3a2c', 5); poly([[38, -7], [60, 0], [38, 7]], '#e2e6ea'); }, -0.2 + (RN[n + 80] - 0.5) * 1.5); } for (let n = 0; n < 5; n++) { const x = 30 + n * 70; limb([[x - 4, gy(x) + 30], [x, gy(x) + 18], [x + 5, gy(x) + 30]], '#7d8550', 2); } }); };

  // ── 取人的平地 ──
  const sort = ({ now, p }) => {
    const v = cam(p, now), n = p.n, T = (c) => J.tone(c, 'dawn'), C = 246; J.air(v, now, 'dawn', { y: 150 }); lens(v, 0.6, () => { flat(148, T('#bda770')); for (let q = -8; q < 14; q++) tent(q * 80 + 20, 156, 0.26, 0, T('#6a5058'), T('#3f3440')); });
    lens(v, 1, () => {
      flat(156, T('#cdae74')); for (let q = 0; q < 30; q++) oval(-500 + RN[q] * 1500, 170 + RN[q + 40] * 120, 16 + RN[q + 80] * 20, 2.6, 'rgba(118,70,60,.13)'); const a = cl(n), go = (lev) => cl(n - lev + 1);
      // 十二个支派，一堆一堆站着；犹大往前，别的退后
      for (let i = 0; i < 24; i++) { const col = i % 8, row = Math.floor(i / 8), x0 = -114 + col * 104 + (row % 2) * 30, y0 = 178 + row * 30; if (row === 2 && Math.abs(x0 - C) < 60) continue; const x = x0 + (x0 < C ? -1 : 1) * a * 18, y = lerp(y0, 168 + row * 7, a), k = lerp(0.62 + row * 0.2, 0.5, a); J.folk(x - 46, x + 46, y, 9, now, { k, time: 'dawn', seed: i * 13, face: x < C ? 1 : -1, spread: 10 }); }
      // 犹大支派：36 个人，一层一层站开
      const M = []; for (let q = 0; q < 36; q++) { const lev = q < 18 ? 2 : q < 29 ? 3 : 9, me = q === 35, off = me ? 0 : go(lev), h = RN[q * 3 + 7], side = q % 2 ? 1 : -1, sp = lerp(52, 100, a), bx = me ? C : C + (((q * 5) % 12) / 11 - 0.5) * 2 * sp * (lev === 2 ? 1 : lev === 3 ? 0.76 : 0.6), by = 236 + ((q % 4) - 1.5) * lerp(6, 11, a); M.push({ x: lerp(bx, C + side * (110 + h * 120), off), y: lerp(by, 188 + h * 12, off), k: lerp(lerp(0.95, 1.35, a), 0.72, off), off, q }); }
      M.sort((q, w) => q.y - w.y).forEach((q) => J.wee(q.x, q.y, q.k, q.q === 35 ? '#ee9a30' : ['#c9b48a', '#a8543a', '#5a8a94', '#8f9a5a', '#a86a7a', '#8a6a4a'][q.q % 6], now, { time: q.q === 35 ? 'day' : 'dawn', walk: q.off > 0.02 && q.off < 0.98, face: -1 }));
      person('joshua', 92, 262, { face: 1, nod: 0.05, h1: [28, -62], breath: br(now) });
    });
  };
  const field = (v, now, near = 1) => { const T = (c) => J.tone(c, 'day'); J.air(v, now, 'day'); lens(v, 0.6, () => { flat(196, T('#bda770')); for (let q = -8; q < 14; q++) tent(q * 80 + 20, 206, 0.3, 0); }); lens(v, 0.85, () => { flat(206, '#c4a76e'); J.folk(-420, 820, 216, 74, now, { k: 0.95, seed: 4, spread: 16, face: 1 }); }); lens(v, 1, () => flat(228, '#cdae74')); };
  const pair = ({ now, p }) => { const v = cam(p, now); field(v, now); lens(v, 1, () => { person('joshua', 158, 252, { face: 1, h1: [27, -60], nod: 0.06, breath: br(now) }); person('achan', 258, 252, { face: -1, nod: 0.1 + 0.42 * p.down, lean: 0.06 * p.down, h1: p.talk > 0.05 ? [lerp(6, 14, p.talk), lerp(-40, -66, p.talk)] : null, breath: br(now, 1) }); }); };

  // ── 山谷 ──
  const valley = (v, now) => { const T = (c) => J.tone(c, 'dusk'); J.air(v, now, 'dusk', { sun: [214, 150, 17], hills: null }); lens(v, 0.5, () => { poly([[-1500, 900], [-1500, 20], [-60, 60], [90, 150], [180, 206], [260, 900]], T('#8f7a6a')); poly([[1900, 900], [1900, 10], [470, 50], [320, 140], [236, 204], [150, 900]], T('#9a8370')); }); lens(v, 0.8, () => { poly([[-1500, 900], [-1500, 60], [-140, 120], [20, 200], [110, 226], [160, 900]], T('#a08a72')); poly([[1900, 900], [1900, 50], [560, 110], [390, 194], [290, 226], [230, 900]], T('#a8907a')); for (const [x, y, k] of [[-70, 186, 0.8], [470, 176, 0.9], [-190, 150, 0.7]]) S.bush(x, y, k, T('#7d8550')); }); lens(v, 1, () => { flat(228, T('#b99a74')); for (let n = 0; n < 26; n++) rock(-420 + n * 48 + RN[n] * 24, 238 + RN[n + 9] * 40, 0.24 + RN[n + 5] * 0.34, T('#c0b09a'), T('#998a78')); }); };
  const cairn = (x, y, k, h, time = 'dusk') => { for (let r = 0; r < 6; r++) for (let n = 0; n < 7 - r; n++) { const i = r * 7 + n, t = cl(h * 6.6 - r); if (t < 0.03) continue; rock(x + (n - (6 - r) / 2) * 25 * k + (RN[i] - 0.5) * 6, y - r * 14 * k, k * t * (0.74 + RN[i + 30] * 0.3), J.tone(['#b8a890', '#a89a86', '#c4b49c'][i % 3], time), J.tone('#8a7c6a', time)); } };

  return {
    den, denB: den, dug,
    anger: ({ now, p }) => { const v = cam(p, now); J.air(v, now, 'night'); lens(v, 0.7, () => { flat(200, '#3a3a5c'); for (let n = -7; n < 12; n++) tent(n * 92 + 30, 214, 0.5, 0.35, '#3a3350', '#2c2742'); }); lens(v, 1, () => { flat(226, '#474464'); if (p.red > 0.02) S.above(208, 250, p.red, now, '255,176,120'); tent(10, 246, 1.1, 0.3, '#4a3a4c', '#352b40'); tent(400, 246, 1.1, 0.3, '#4a3a4c', '#352b40'); tent(208, 252, 1.15, 0, '#453349', '#33273f'); }); lens(v, 0.4, () => { for (let n = 0; n < 9; n++) oval(-160 + n * 90 + Math.sin(now * 0.2 + n) * 20, 4 + RN[n] * 30, 90, 20, `rgba(24,18,34,${0.55 * p.red})`); }); },
    morn: ({ s, now, p }) => { const v = cam(p, now), x = lerp(120, 190, ramp(s, 0, 4.4)); J.gilgal(v, now, { time: 'dawn', stones: 0, fall: 1 }); lens(v, 1, () => { person('woman2', 300, 252, { face: -1, h1: [16, -60], breath: br(now) }); S.jar(286, 206, 0.6); person('child', 330, 254, { k: 0.66, face: -1, breath: br(now, 2) }); person('joshua', x, 252, { face: 1, step: s < 4.3 ? now * 5 : null, breath: br(now) }); }); },
    hills: hills({ time: 'day' }, (v, now, s) => { lens(v, 0.55, () => { for (let n = 0; n < 4; n++) { const [x, y] = onRoad(0.12 + s * 0.05 + n * 0.035); J.wee(x, y, 0.36, ['#b98a4a', '#8c4f3a'][n % 2], now + n, { walk: 1, robe: 0 }); } }); lens(v, 1, () => { person('joshua', 146, 250, { face: 1, nod: -0.08, h1: [26, -78], breath: br(now) }); }); }),
    report: hills({ time: 'day' }, (v, now, s, p) => lens(v, 1, () => { person('joshua', 134, 252, { face: 1, breath: br(now) }); person('elder', 96, 250, { face: 1, breath: br(now, 1) }); const w = p.wave; person('officer', 220, 252, { face: -1, h1: [lerp(24, 32, w), lerp(-60, -84, w) + Math.sin(now * 5) * 4 * w], breath: br(now, 2) }); person('eastman', 268, 254, { face: -1, nod: -0.1 * w, h2: [14, -50], h1: [12, -52], breath: br(now, 3) }); })),
    up: hills({ time: 'day' }, (v, now, s) => { lens(v, 0.55, () => { for (let n = 0; n < 34; n++) { const [x, y] = onRoad(s * 0.05 + n * 0.022); J.wee(x + (n % 2) * 5 - 2, y + (n % 3) * 2, 0.32, ['#b98a4a', '#8c4f3a', '#6f7f5a', '#5f7a86'][n % 4], now + n * 0.3, { walk: 1, spear: 1, robe: 0 }); } }); lens(v, 1, () => { ['officer', 'man', 'eastman', 'spy2'].forEach((w, i) => { const x = 60 + i * 44 + s * 10; spear(x + 15, 250); person(w, x, 254 + (i % 2) * 4, { face: 1, step: now * 5 + i, h1: [15, -62] }); }); }); }),
    chase: ({ s, now, p }) => { const v = cam(p, now); slope(v, now, 'day'); lens(v, 1, () => { for (let n = 0; n < 14; n++) { const x = 330 + n * 19 - s * 9, y = gy(x) - 2 + (n % 3) * 7; J.wee(x, y, 1.8 + (n % 3) * 0.1, ['#55607a', '#6a3f7a', '#7a4a3a'][n % 3], now * 1.7 + n, { walk: 1, face: -1, spear: 1, robe: 0 }); } for (const [x, r] of [[232, 0.2], [296, -0.3], [150, 0.5]]) put(x, gy(x) + 22, 0.7, () => { limb([[-46, 0], [40, 0]], '#8a5a34', 4); poly([[40, -5], [57, 0], [40, 5]], '#d3d8da'); }, r); ['man', 'eastman', 'officer', 'spy2', 'eastman2'].forEach((w, i) => { const x = 70 + i * 44 - s * 5, q = Math.sin(now * 9 + i * 2) * 9; person(w, x, gy(x) + 14 + (i % 2) * 8, { face: -1, step: now * 9 + i * 1.7, lean: 0.3, nod: i === 2 ? -0.3 : 0, h1: [22, -66 + q], h2: [-12, -58 - q] }); }); S.dust(262, now * 3, 0.3); }); },
    lost, lost2: lost,
    melt: ({ now, p }) => { const v = cam(p, now); J.gilgal(v, now, { time: 'day', stones: 0, fall: 1 }); lens(v, 1, () => { person('officer', 128, 256, { face: 1, sit: 1, seat: 14, legs: 'cross', lean: 0.35, nod: 0.6, h1: [22, -46], h2: [18, -44], breath: br(now) }); person('man', 186, 252, { face: 1, nod: 0.5, breath: br(now, 1) }); person('eastman', 236, 256, { face: -1, sit: 1, seat: 14, legs: 'cross', lean: 0.3, nod: 0.55, breath: br(now, 2) }); person('woman', 284, 250, { face: 1, nod: -0.08, h1: [16, -66], h2: [13, -62], breath: br(now, 3) }); person('child', 310, 254, { k: 0.64, face: 1, breath: br(now, 4) }); limb([[146, 266], [214, 270]], '#8a5a34', 3); }); },
    tear: ({ s, now, p }) => { const v = cam(p, now), t = ramp(s, 0.6, 1.8); J.gilgal(v, now, { time: 'day', stones: 0, fall: 1 }); lens(v, 1, () => { person('joshua', 176, 252, { face: 1, nod: 0.3, h1: [lerp(9, 25, t), lerp(-78, -66, t)], h2: [lerp(7, -16, t), lerp(-78, -66, t)], breath: br(now) }); if (t > 0.05) { poly([[177, 167], [186, 168], [183, 168 + 36 * t], [178, 167 + 22 * t]], '#a56b45'); limb([[186, 168], [183, 168 + 36 * t]], '#3b522d', 1.6); poly([[186, 170], [186 + 10 * t, 184], [184, 190]], '#476136'); } person('elder', 250, 250, { face: -1, nod: 0.3, breath: br(now, 1) }); person('eastman2', 290, 254, { face: -1, nod: 0.35, breath: br(now, 2) }); }); },
    yard: yard('day'), yardE: yard('dusk'), yardN: yard('night'), yardL: yard('night'), yardR: yard('night'), yardS: yard('night'),
    river: ({ s, now, p }) => { const v = cam(p, now); J.jordan(v, now, { time: 'day', dry: 1, heap: 1, near: 0.35, city: 1 }); lens(v, 1, () => { J.folk(-300 + s * 6, 60 + s * 6, 236, 13, now, { k: 2.1, walk: 1, seed: 3 }); [['man', 58], ['woman', 96], ['child', 124]].forEach(([w, u], i) => { const x = u + s * 7; person(w, x, J.bed(x) + 2, { k: w === 'child' ? 0.66 : 1, face: 1, step: now * 4.6 + i }); }); const x = 246 + s * 6; person('joshua', x, J.bed(x), { face: 1, step: now * 4.6, nod: -0.06, h1: [28, -72] }); }); },
    ring: ({ now, p }) => { const v = cam(p, now); S.sky('night', v, now, { hills: null }); lens(v, 0.55, () => { S.ridge(176, 40, '#232650', 0.012, 2); for (let n = 0; n < 60; n++) { const x = -260 + n * 16, y = 176 - 40 * (0.6 + 0.4 * Math.sin(x * 0.012 + 2) + 0.22 * Math.sin(x * 0.0324 + 4)); limb([[x, y + 1], [x, y - 8]], '#0f1130', 3); limb([[x + 3, y], [x + 3, y - 15]], '#0f1130', 1.1); if (n % 4 === 0) { oval(x - 4, y - 11, 6, 7, 'rgba(255,150,70,.28)'); oval(x - 4, y - 11, 1.8, 3, '#ffb45e'); } } }); lens(v, 0.8, () => flat(196, '#2c3058')); lens(v, 1, () => { flat(216, '#363a62'); oval(200, 242, 150, 22, 'rgba(255,190,110,.12)'); for (const [x, y, k] of [[132, 236, 0.4], [184, 232, 0.36], [236, 234, 0.4], [282, 240, 0.42], [156, 254, 0.5], [212, 252, 0.5], [264, 258, 0.5]]) tent(x, y, k, 0.8, '#4a3a4c', '#352b40'); }); },
    hide: ({ now, p }) => { const v = cam(p, now); S.wash(['#3a2a2c', '#2a1c20']); lens(v, 1, () => { flat(170, '#4a3230'); mat(200, 176, 90, 1); for (let n = 0; n < 40; n++) oval(-300 + RN[n] * 1000, 186 + RN[n + 50] * 130, 4 + RN[n + 9] * 7, 3, n % 2 ? '#5d4038' : '#3a2624'); poly([[140, 192], [262, 192], [276, 248], [126, 248]], '#241619'); glow(202, 220, 90, 0.3, '255,220,150'); silver(192, 240, 1.3); silver(222, 241, 1); spread(200, 214, 1.12); gold(254, 236, 0.8, 0.1); shine(248, 232, now); shine(188, 236, now, 2); }); },
    all: sort, sort, few: sort,
    feet: ({ now, p }) => { const v = cam(p, now); field(v, now); lens(v, 1, () => { [['man', 176], ['man2', 222], ['brother2', 322], ['elder', 366]].forEach(([w, x], i) => person(w, x, 248 + (i % 2) * 3, { face: -1, breath: br(now, i) })); person('achan', 272, 254, { face: -1, nod: 0.1 + 0.46 * p.down, breath: br(now, 5) }); }); },
    line: ({ s, now, p }) => { const v = cam(p, now); field(v, now); lens(v, 1, () => { person('joshua', 84, 254, { face: 1, breath: br(now) }); [['elder', 168], ['man', 206], ['man2', 244], ['brother2', 282]].forEach(([w, x], i) => { const t = ramp(s, 0.8 + i * 1.5, 2.8 + i * 1.5), go = t > 0.01 && t < 0.99; if (t < 0.99) person(w, x + t * 300, 244 - t * 6 + (i % 2) * 3, { k: 1 - t * 0.12, face: t > 0.01 ? 1 : -1, step: go ? now * 5.4 + i : null, breath: br(now, i) }); }); person('achan', 322, 254, { face: -1, nod: 0.5, breath: br(now, 5) }); }); },
    alone: ({ now, p }) => { const v = cam(p, now); field(v, now); lens(v, 1, () => { person('joshua', 84, 254, { face: 1, breath: br(now) }); oval(290, 256, 34, 5, 'rgba(90,60,40,.24)'); person('achan', 290, 254, { face: -1, nod: 0.5, breath: br(now, 5) }); }); },
    pair, pairB: pair, pairC: pair,
    loot: ({ now, p }) => { const v = cam(p, now), h = p.hand; J.air(v, now, 'dusk'); lens(v, 0.7, () => { flat(196, J.tone('#b5945f', 'dusk')); for (let n = 0; n < 26; n++) rock(-420 + n * 44, 212 + RN[n] * 8, 0.8 + RN[n + 8], J.tone('#c9995f', 'dusk'), J.tone('#a2774a', 'dusk')); }); lens(v, 1, () => { flat(226, J.tone('#b89662', 'dusk')); box(206, 98, 210, 138, J.tone('#c9995f', 'dusk')); poly([[206, 98], [206, 150], [186, 236], [206, 236]], J.tone('#a2774a', 'dusk')); poly([[206, 98], [250, 76], [300, 92], [352, 66], [416, 90], [416, 100], [206, 100]], J.tone('#c9995f', 'dusk')); limb([[236, 142], [326, 142]], '#6d4530', 5); cloak(280, 143, 1.02, now); shine(280, 180, now, 3); S.jar(340, 250, 0.9); silver(240, 256, 1); gold(300, 256, 0.85); shine(240, 246, now); shine(300, 248, now, 2); person('achan', 158, 254, { face: 1, lean: 0.24 * h, nod: 0.12, h1: [lerp(8, 60, h), lerp(-42, -56, h)], breath: br(now) }); }); },
    laid: ({ now, p }) => { const v = cam(p, now); field(v, now); lens(v, 1, () => { for (const u of [-28, 28]) box(200 + u - 8, 222, 16, 10, '#8c7a6a', 2); J.H.ark(200, 224, 0.85, { shine: 0.5, pole: 66 }); person('joshua', 78, 250, { face: 1, nod: 0.3, breath: br(now) }); person('elder', 40, 254, { face: 1, nod: 0.25, breath: br(now, 1) }); person('officer', 322, 250, { face: -1, nod: 0.25, breath: br(now, 2) }); person('eastman', 360, 254, { face: -1, nod: 0.25, breath: br(now, 3) }); spread(180, 250, 1.05, 1); silver(260, 256, 0.95); gold(296, 256, 0.75, 0.06); shine(260, 248, now); shine(296, 250, now, 2); }); },
    walk: ({ s, now, p }) => { const v = cam(p, now); valley(v, now); lens(v, 1, () => { for (let n = 0; n < 30; n++) { const u = (n / 30), x = lerp(-30, 214, u) + s * 6, y = 256 - u * 18 + (n % 3) * 5; J.wee(x, y, lerp(1.15, 0.7, u), n === 25 ? '#e8952f' : ['#c9b48a', '#a8543a', '#5a8a94', '#8f9a5a', '#a86a7a', '#8a6a4a'][n % 6], now + n * 0.4, { walk: 1, time: 'dusk' }); } S.donkey(222 + s * 6, 236, 0.4, now, { go: 1 }); }); },
    face: ({ now, p }) => { const v = cam(p, now); valley(v, now); lens(v, 1, () => { J.folk(20, 130, 240, 7, now, { k: 2.4, time: 'dusk', seed: 7 }); person('joshua', 160, 252, { face: 1, h1: [30, -68 + Math.sin(now * 2) * 2], breath: br(now) }); S.donkey(336, 242, 0.8, now, { face: -1 }); J.wee(284, 247, 2.5, '#e0a050', now, { face: -1, time: 'dusk' }); J.wee(304, 250, 2.1, '#c9784a', now + 1, { face: -1, time: 'dusk' }); J.wee(320, 254, 1.7, '#e0a050', now + 2, { face: -1, time: 'dusk' }); person('achan', 252, 252, { face: -1, nod: 0.5, breath: br(now, 1) }); }); },
    stones: ({ now, p }) => { const v = cam(p, now); valley(v, now); lens(v, 1, () => { for (let n = 0; n < 22; n++) rock(90 + (n % 8) * 28 + RN[n] * 16, 244 + Math.floor(n / 8) * 11 + RN[n + 20] * 4, 0.5 + RN[n + 40] * 0.42, '#a08478', '#7a5f5e'); for (let n = 0; n < 4; n++) { const u = (((now * 0.05 + n / 4) % 1) + 1) % 1; oval(230 + Math.sin(u * 6 + n) * 8 + u * 20, 236 - u * 120, 6 + u * 20, 5 + u * 14, `rgba(80,60,76,${0.3 * (1 - u)})`); } dim(0.16, '40,20,50'); }); },
    heap: ({ now, p }) => { const v = cam(p, now); valley(v, now); lens(v, 1, () => { J.folk(-20, 90, 246, 5, now, { k: 2.7, time: 'dusk', seed: 2 }); J.folk(312, 420, 246, 5, now, { k: 2.7, time: 'dusk', seed: 5, face: -1 }); cairn(202, 256, 1, p.heap); }); }, name: ({ now, p }) => { const v = cam(p, now); valley(v, now); lens(v, 1, () => cairn(202, 256, 1, 1)); },
    stay: ({ now, p }) => { const v = cam(p, now); valley(v, now); lens(v, 1, () => { cairn(232, 256, 1, 1); person('joshua', 120, 254, { face: 1, nod: 0.34, breath: br(now) }); dim(0.1); }); },
    ai: hills({ time: 'dusk', lit: 1 }, (v, now) => lens(v, 1, () => person('joshua', 160, 250, { face: 1, nod: -0.22, breath: br(now) }))),
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
