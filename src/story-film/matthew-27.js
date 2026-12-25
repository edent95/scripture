// 《马太福音》第 27 章，「讲成故事」的写法：地上的银子、总督夫人的梦、一盆水、远处山头的三根木头、封住的石头。
// 耶稣只画光；受难只画远处山头木头的影子、天黑、光暗下去（docs/told-bible.md「四福音 · 共用规矩」）；犹大的结局只画地上的银钱。布景在 gospel-stage.js；p 里的 cx、cy、z 是镜头。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN } from './people.js';
import { GOSPEL_FOLK, LIGHT, PRAE, SKULL, TOMB, gospelStage } from './gospel-stage.js';
import { ACTS_FOLK } from './acts-stage.js';

/** 每次回到一个布景都另起一个名字：人和东西从上次离开的样子接着演，镜头从稍远处推过来。rows = [正文里的几个字, 布景, 演几秒, 变到的样子, 这一次从什么样子开始] */
const visits = (BASE, rows) => {
  const START = {}, BEATS = [], seen = {}; let last, id;
  rows.forEach(([at, set, dur, q, from], i) => {
    const was = seen[set] ?? BASE[set], p = { ...was, ...q };
    if (set !== last) { id = `${set}_${i}`; START[id] = { ...was, cx: lerp(p.cx, 200, 0.12), cy: lerp(p.cy, 150, 0.12), z: p.z * 0.86, ...from }; }
    seen[set] = p; last = set; BEATS.push({ at, set: id, dur, p });
  });
  return { START, BEATS };
};
const named = (START, S) => Object.fromEntries(Object.keys(START).map((id) => [id, S[id.replace(/_\d+$/, '')]]));
/** 还在走就迈步 */
const going = (p, B, key, now, w = 6) => (Math.abs(p[key] - B.p[key]) > 0.6 ? now * w : null);

const C0 = { cx: 200, cy: 150, z: 1 };
const { START, BEATS: ROWS } = visits({
  march: { ...C0, u: 0, turn: 0 }, temple: { ...C0, jx: -40, thr: 0, gone: 0, pick: 0 }, field: { ...C0, u: 0 }, bed: { ...C0, up: 0 }, dream: { ...C0, u: 0 }, win: { ...C0, open: 0, x: 60, dark: 0, drop: 0, mv: 0 },
  prae: { ...C0, ask: 0, acc: 0, wh: 0, look: 0, wash: 0, stir: 0, shout: 0, free: 0, still: 0 }, cell: { ...C0, u: 0 }, call: { ...C0, u: 0 }, facade: { ...C0, u: 0 }, mock: { ...C0, robe: 0, kneel: 0, off: 0 }, way: { ...C0, u: 0 },
  hill: { ...C0, dark: 0, gl: 0, bd: 0, pass: 0, pr: 0, cent: 0, wom: 0, cry: 0, sp: 0, ear: 0, q: 0 }, lots: { ...C0, u: 0, sit: 0 }, veil: { ...C0, u: 0 }, quake: { ...C0, u: 0 }, askp: { ...C0, u: 0 }, tomb: { ...C0, open: 1, jo: 0, wom: 0, sit: 0, late: 0 }, ask2: { ...C0, u: 0 }, seal: { ...C0, cord: 0, sit: 0, night: 0, yawn: 0 },
}, [
  ['天一亮，祭司长和长老', 'march', 7, { u: 1, cx: 200, cy: 148, z: 1 }],
  ['犹大站在街角，看着', 'march', 7, { cx: 96, cy: 160, z: 1.9 }],
  ['他跑进圣殿，找到祭司长', 'temple', 7, { jx: 190, cx: 210, cy: 154, z: 1.3 }],
  ['「那和我们有什么相干？」', 'temple', 5, { cx: 250, cy: 152, z: 1.8 }],
  ['三十块银子砸在石板地上', 'temple', 7, { thr: 1, cx: 214, cy: 208, z: 1.7 }],
  ['犹大「就离开那里', 'temple', 7, { gone: 1, cx: 214, cy: 246, z: 3 }],
  ['祭司长弯下腰', 'temple', 7, { pick: 1, cx: 224, cy: 176, z: 1.45 }],
  ['他们拿这钱向陶匠买了', 'field', 9, { u: 1, cx: 200, cy: 158, z: 1.05 }],
  ['总督府的楼上，一个女人', 'bed', 6, { up: 1, cx: 170, cy: 178, z: 1.7 }],
  ['她梦见了一个人', 'dream', 8, { u: 1, cx: 200, cy: 150, z: 1.1 }],
  ['楼下吵得厉害', 'win', 8, { open: 1, x: 116, cx: 200, cy: 150, z: 1.1 }],
  ['「你是犹太人的王吗？」', 'prae', 6, { ask: 1, cx: 250, cy: 150, z: 1.4 }],
  ['祭司长和长老告了他一条', 'prae', 6, { ask: 0, acc: 1, cx: 130, cy: 158, z: 1.4 }],
  ['「他们作证告你这么多事', 'prae', 7, { ask: 1, acc: 0.3, still: 1, cx: 232, cy: 158, z: 1.5 }],
  ['每年过节，总督照例', 'cell', 6, { u: 1, cx: 200, cy: 150, z: 1.4 }],
  ['「你们要我给你们释放哪一个？」彼拉多问', 'prae', 7, { ask: 0.7, acc: 0, cx: 200, cy: 146, z: 0.92 }],
  ['他的妻子等不下去了', 'call', 5, { u: 1, cx: 200, cy: 156, z: 1.5 }],
  ['仆人挤到审判席旁边', 'prae', 8, { ask: 0, wh: 1, cx: 330, cy: 140, z: 2.1 }],
  ['彼拉多看了看那扇窗', 'facade', 6, { u: 1, cx: 200, cy: 150, z: 1.1 }],
  ['「这两个人，你们要我', 'prae', 6, { wh: 0.4, stir: 1, ask: 1, cx: 96, cy: 154, z: 1.35 }],
  ['「那么，那称为基督的耶稣', 'prae', 6, { stir: 0.4, shout: 0.6, cx: 210, cy: 150, z: 1.05 }],
  ['「为什么？他做了什么恶事？」', 'prae', 6, { shout: 1, ask: 1, cx: 40, cy: 162, z: 1.7 }],
  ['窗帘后面，她等着', 'win', 5, { open: 0.85, x: 150, cx: 172, cy: 142, z: 2.1 }],
  ['彼拉多叫人端来一盆水', 'prae', 9, { shout: 0.5, ask: 0, wash: 1, cx: 292, cy: 160, z: 2.4 }],
  ['彼拉多放了巴拉巴', 'prae', 7, { wash: 0, free: 1, shout: 0.3, cx: 150, cy: 150, z: 1.05 }],
  ['总督的兵把耶稣带进院子', 'mock', 8, { robe: 1, cx: 200, cy: 152, z: 1.25 }],
  ['「犹太人的王万岁！」', 'mock', 6, { kneel: 1, cx: 200, cy: 172, z: 1.7 }],
  ['路上，兵从人堆里拉出', 'way', 8, { u: 1, cx: 190, cy: 160, z: 1.35 }],
  ['那个地方叫各各他', 'hill', 7, { cx: 226, cy: 140, z: 1.2 }],
  ['「他们把他钉在十字架上', 'lots', 7, { u: 1, cx: 200, cy: 170, z: 1.35 }],
  ['衣服分完了，兵就', 'lots', 5, { sit: 1, cx: 214, cy: 150, z: 1 }],
  ['木架上头安了一块牌子', 'hill', 6, { bd: 1, cx: 236, cy: 118, z: 2.1 }, { gl: 1 }],
  ['路过的人摇着头说', 'hill', 7, { pass: 1, cx: 196, cy: 158, z: 1.25 }],
  ['祭司长也来了', 'hill', 6, { pass: 0, pr: 1, cx: 170, cy: 160, z: 1.6 }],
  ['从早上到现在，他一直', 'hill', 6, { gl: 0.85, pr: 0, cx: 236, cy: 126, z: 1.5 }],
  ['到了正午，「全地都黑暗了', 'hill', 8, { dark: 1, gl: 0.6, cx: 210, cy: 138, z: 0.88 }],
  ['总督府里点起了灯', 'win', 7, { open: 1, dark: 1, cx: 150, cy: 150, z: 1.4 }],
  ['大约第九时，黑暗里', 'hill', 8, { cry: 1, cx: 246, cy: 126, z: 1.75 }],
  ['他喊上帝，喊的是', 'hill', 7, { cry: 0, ear: 1, cx: 180, cy: 172, z: 1.8 }],
  ['有一个人跑去，拿海绵', 'hill', 7, { sp: 1, gl: 0.45, cx: 206, cy: 150, z: 1.4 }],
  ['「耶稣又大喊一声', 'hill', 8, { sp: 0, ear: 0, cent: 0.5, gl: 0, cx: 240, cy: 134, z: 1.05 }],
  ['圣殿里挂着一幅大幔子', 'veil', 8, { u: 1, cx: 200, cy: 144, z: 1 }],
  ['「地震动了，磐石裂开了', 'quake', 8, { u: 1, cx: 200, cy: 160, z: 1.15 }],
  ['看守他的百夫长和兵', 'hill', 7, { cent: 1, dark: 0.92, cx: 190, cy: 162, z: 1.7 }],
  ['远处站着许多妇女', 'hill', 8, { cent: 0, wom: 1, dark: 0.9, cx: 150, cy: 160, z: 1.5 }],
  ['傍晚，有个富人去见彼拉多', 'askp', 7, { u: 1, cx: 230, cy: 152, z: 1.35 }],
  ['彼拉多点了头。约瑟', 'tomb', 7, { jo: 0.5, cx: 212, cy: 164, z: 1.5 }],
  ['他滚过一块大石头，堵住', 'tomb', 7, { open: 0, jo: 1, cx: 262, cy: 166, z: 1.3 }],
  ['天快黑了。抹大拉', 'tomb', 8, { jo: 2, sit: 1, late: 1, cx: 180, cy: 158, z: 1.2 }],
  ['第二天，祭司长和法利赛人', 'ask2', 7, { u: 1, cx: 210, cy: 152, z: 1.2 }],
  ['「你们有卫兵，」彼拉多说', 'ask2', 6, { u: 1, cx: 306, cy: 142, z: 1.9 }],
  ['派去的卫兵里，有大祭司', 'seal', 6, { cx: 150, cy: 160, z: 1.5 }],
  ['绳子横过石头，两头', 'seal', 8, { cord: 1, cx: 262, cy: 184, z: 2 }],
  ['看守在石头对面坐下来', 'seal', 8, { sit: 1, night: 0.5, cx: 190, cy: 166, z: 1.35 }],
  ['石头重得一个人推不动', 'seal', 8, { night: 1, yawn: 1, cx: 200, cy: 146, z: 0.95 }],
]);
export const BEATS = ROWS;

const robe = (from, cloth, shade, more = {}) => ({ ...from, top: cloth, cloth, shade, ...more });
const MORE = {
  watch: robe(ACTS_FOLK.tguard, '#4f7a94', '#3a5d73', { beard: undefined, hair: '#4a2f22', turban: '#e8c06a', sash: '#e8c06a' }),
  lady: robe(FOLK.woman, '#e6d9ee', '#bfaecb', { wrap: undefined, bun: 1, hair: '#5a3524', skin: '#c08a62', sash: '#8f5fa8', edge: '#e0b45a' }), page: robe(FOLK.servant, '#a9bf92', '#849a6e', { sash: '#8f5fa8', skin: '#a56b45' }),
  othermary: { ...FOLK.woman, top: '#5f8f7a', cloth: '#5f8f7a', shade: '#46705e', sash: '#e9dcc0', wrap: '#c9dfd2', band: '#46705e', skin: '#a26a44' }, potter: robe(FOLK.brother, '#a8683f', '#834e2d', { gown: 0, sash: '#e0c9a0' }), wag1: robe(FOLK.man, '#8f6a4a', '#6f5036'), wag2: robe(FOLK.man2, '#5a7f8a', '#43626b'), wag3: robe(FOLK.brother2, '#a0584a', '#7c4136', { turban: '#e0cfa4' }),
};

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...GOSPEL_FOLK, ...MORE }), X = gospelStage(S, K), A = X.A, { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, oil, jar } = S, { tone, mix } = X, { crowd, little } = A;
  const wrap1 = (x) => ((x % 1) + 1) % 1, br = (now, n = 0) => Math.sin(now * 1.25 + n) * 0.55, rim = { rim: 0.5, rimC: LIGHT.rim };
  const spear = (x, y, f = 1) => { limb([[x + 15 * f, y], [x + 15 * f, y - 124]], '#8a5a34', 2.8); poly([[x + 15 * f - 4, y - 122], [x + 15 * f, y - 138], [x + 15 * f + 4, y - 122]], '#d7dee4'); };
  const guard = (who, x, y, o = {}) => { person(who, x, y, { h1: [15, -60], ...o }); spear(x, y, o.face ?? 1); };
  const purse = (x, y, k = 1) => put(x, y, k, () => { oval(0, -9, 11, 10, '#8a5a34'); poly([[-5, -17], [5, -17], [9, -25], [-9, -25]], '#a5763f'); limb([[-6, -17], [6, -17]], '#f0d9a0', 2.4); });
  const rope = (x, y) => { for (const u of [0, 9]) limb([[x - 16, y + u], [x, y + u + 2], [x + 16, y + u]], '#c9a26a', 2.8); };
  const silver = (x, y, k = 1, t = 0) => { oval(x, y + 1.2 * k, 5 * k, 2.4 * k, 'rgba(50,34,40,.4)'); oval(x, y, 4.6 * k, lerp(2.3, 4.6, t) * k, '#8f9aa6'); oval(x - 0.4 * k, y - 0.6 * k, 4.2 * k, lerp(1.9, 4.2, t) * k, '#e8edf0'); limb([[x - 1.8 * k, y - 0.7 * k], [x + 1.4 * k, y - 0.9 * k]], '#aab4be', 0.9 * k); };

  /** 总督府前。PRAE.seat 是审判席；光站在台下 */
  const prae = ({ now, p }) => {
    const v = cam(p, now); X.praetorium(v, now, { time: 'day', crowd: 30 }); const t = Math.sin(now * 3), j = Math.abs(Math.sin(now * 5)); if (p.shout > 0.1) lens(v, 0.8, () => crowd(-300, 130, 216, 26, now, { k: 1.25, seed: 80, spread: 16, face: 1, arms: 0.75 * p.shout }));
    lens(v, 1, () => {
      const w = p.wash; person('pilate', PRAE.seat, PRAE.dais, { face: -1, sit: 1, seat: PRAE.sitH, breath: br(now), lean: 0.05 + 0.1 * p.ask + 0.12 * w, nod: 0.05 + 0.2 * w - 0.12 * p.wh, h1: w > 0.4 ? [31 + t * 1.5, -34] : p.ask > 0.4 ? [32, -60 + t * 2] : undefined, h2: w > 0.4 ? [27 - t * 1.5, -33] : undefined });
      if (p.wh > 0.6) person('page', lerp(440, 344, p.wh), PRAE.dais, { face: -1, lean: 0.3, h1: [20, -80], h2: [12, -50], step: p.wh < 0.97 ? now * 7 : null }); if (w > 0.05) { person('page', 258, PRAE.dais + 2, { face: 1, h1: [24, -36], h2: [20, -32], lean: 0.1, breath: br(now, 2) }); X.basin(285, 180, 0.62, now); if (w > 0.6) for (let n = 0; n < 5; n++) { const u = wrap1(now * 0.9 + n / 5); oval(282 + n * 2, 172 + u * 7, 1.3, 2, `rgba(190,226,236,${1 - u})`); } }
      const lx = lerp(176, 250, p.free); if (p.free < 0.5) { X.jesus(lx, 250, now, { bright: 1 }); rope(lx, 204); } else { X.jesus(lx, 250, now, { bright: 0.85 }); guard('gsoldier', lx + 44, 252, { face: 1, step: now * 4 }); guard('gsoldier', lx - 40, 254, { step: now * 4 + 1 }); }
      const st = p.stir, a = p.acc; person('highpriest', lerp(112, 60, st), 252, { k: 1.03, face: st > 0.5 ? -1 : 1, breath: br(now, 1), h1: a > 0.2 ? [32, -66 + t * 5 * a] : st > 0.5 ? [26, -66 + t * 3] : undefined }); person('elder', lerp(76, 118, st), 256, { face: st > 0.5 ? 1 : 1, breath: br(now, 2), h1: a > 0.5 ? [30, -58 - t * 5] : st > 0.5 ? [24, -62 - t * 3] : undefined }); if (p.free < 0.5) person('scribe', 40, 252, { face: 1, breath: br(now, 3), h1: a > 0.5 ? [34, -74 + t * 4] : undefined });
      const s2 = p.shout; if (st > 0.1 || s2 > 0.1) [['wag1', 18, 1], ['wag2', 86, 1], ['wag3', 144, 1], ['man', -26, 1]].forEach(([w3, x, f], i) => person(w3, x, 264 + (i % 2) * 5 - j * 3 * s2, { face: f, breath: br(now, i), h1: s2 > 0.3 ? [16, -104 + Math.sin(now * 5 + i) * 6] : [10, -44], nod: s2 > 0.3 ? -0.12 : 0.08, h2: s2 > 0.7 ? [24, -80] : undefined }));
      if (p.free > 0.02) person('barabbas', lerp(160, 74, p.free), 258, { face: -1, step: p.free < 0.97 ? now * 6 : null, h1: [20, -72], h2: [-14, -66] });
    });
  };
  /** 楼上的窗：她在窗帘后面，底下是院子 */
  const win = ({ now, p, B }) => {
    const v = cam(p, now), d = p.dark, dm = (c) => mix(c, '#141330', 0.75 * d); S.wash([dm('#6a5570'), dm('#8a6f80')]); lens(v, 1, () => {
      const x0 = 96, x1 = 372, y0 = 44, y1 = 214; g.save(); g.beginPath(); g.rect(x0, y0, x1 - x0, y1 - y0); g.clip(); box(x0, y0, 300, 90, d > 0.5 ? '#0d0c1e' : '#8fc0d4'); if (d < 0.9) fade(1 - d, () => { box(x0, 104, 300, 120, '#d9c6a2'); A.holy(150, 112, 0.42, 'day'); for (let n = 0; n < 4; n++) A.block(200 + n * 46, 118, 40, 22 + RN[n + 8] * 14, { seed: n + 5 }); for (let n = 0; n < 3; n++) box(292 - n * 6, 146 + n * 7, 120, 8, ['#f3e8ce', '#e6d6b2', '#d2c09c'][n]); little(326, 147, 1.15, '#f1ead8', { face: -1 }); box(318, 138, 18, 9, '#c2ae88'); X.jesus(262, 178, now, { h: 40, bright: 1.05 }); little(238, 180, 1.15, '#3f5f9f', { face: 1, arm: 1, wrap: '#fbf5e6' }); little(222, 184, 1.1, '#9a8f7a', { face: 1, arm: 0.6, wrap: '#d8cfb8' }); crowd(100, 226, 192, 24, now, { k: 1.05, seed: 33, spread: 24, face: 1, arms: 0.3 }); }); if (d > 0.1) fade(d, () => { box(x0, y0, 300, 180, '#0d0c1e'); for (let n = 0; n < 6; n++) oval(120 + ((n * 60 + now * 5) % 300), 70 + RN[n] * 70, 70, 13, 'rgba(60,50,86,.35)'); }); g.restore();
      box(x0 - 12, y0 - 12, x1 - x0 + 24, 12, dm('#cdb7a2')); box(x0 - 12, y0, 12, y1 - y0, dm('#cdb7a2')); box(x1, y0, 12, y1 - y0, dm('#b39c88')); box(x0 - 20, y1, x1 - x0 + 40, 12, dm('#e0cbb2'), 2); flat(256, dm('#5f4a5a')); limb([[x0 - 30, y0 - 16], [x1 + 30, y0 - 16]], dm('#d9a24a'), 5);
      const o = p.open, wv = Math.sin(now * 0.9) * 2, cu = (xa, xb, f) => { poly([[xa, y0 - 14], [xb, y0 - 14], [xb + wv * f, 248], [xa, 250]], dm('#8f5fa8')); const n = Math.max(2, Math.round(Math.abs(xb - xa) / 13)); for (let m = 0; m <= n; m++) limb([[lerp(xa, xb, m / n), y0 - 12], [lerp(xa, xb + wv * f, m / n), 247]], dm('#744a8c'), 2.4); }; cu(x1 + 26, lerp(236, 334, o), -1); person('lady', p.x, 268, { k: 1.32, breath: br(now) * 1.4, h1: [lerp(24, 12, d), lerp(-62, -58, d)], h2: d > 0.5 ? [16, -56] : [14, -52], nod: 0.14, step: null }); cu(x0 - 26, lerp(210, 92, o), 1);
      if (d > 0.2) { oil(48, 210, 1.3, now, d); box(28, 210, 40, 6, dm('#8a6a52')); }
    });
  };
  /** 山头远景。gl 是木头那里剩下的光；没有人形 */
  const hill = ({ s, now, p, B }) => {
    const q = p.cry > 0.02 ? 0.5 + 0.5 * Math.sin(now * 2.2) : 0, v = cam(p, now); X.skull(v, now, { dark: p.dark, crowd: 10 }); lens(v, 0.5, () => { const a = p.gl; if (p.bd > 0.02) { const bx = SKULL.hill + 8, by = lerp(76, 87, p.bd); S.fade(p.bd, () => { S.box(bx - 9, by, 18, 7, '#d8bd8a', 1); S.box(bx - 9, by + 5.8, 18, 1.2, '#8a6a42', 0); for (const [u, y] of [[-6, 2], [-1, 2], [4, 2], [-6, 4], [0, 4]]) limb([[bx + u, by + y], [bx + u + 3, by + y]], '#6b4a2c', 0.7); }); if (p.dark > 0.02) S.box(bx - 9, by, 18, 7, `rgba(20,19,48,${0.6 * p.dark})`, 1); } if (a > 0.02) { glow(SKULL.hill + 8, 104, 74 + 30 * q * p.cry, 0.7 * a, '255,214,130'); glow(SKULL.hill + 8, 104, 24, 0.75 * a, '255,248,224'); } });
    lens(v, 1, () => {
      if (p.pass > 0.02) for (const [w, o, n] of [['wag1', 0, 0], ['wag3', 0.36, 1], ['wag2', 0.7, 2]]) { const u = wrap1(now * 0.05 + o); person(w, lerp(-160, 480, u), 258 + n * 4, { step: now * 5 + n, nod: Math.sin(now * 5 + n) * 0.2, h1: n === 1 ? [30, -78] : [22, -70], a: p.pass }); }
      if (p.pr > 0.02) [['highpriest', 104, 1], ['scribe', 152, 1], ['elder', 62, 1]].forEach(([w, x, f], i) => person(w, x - (1 - p.pr) * 200, 256 + i * 3, { face: B.at.startsWith('从早上') ? -1 : f, step: p.pr < 0.97 ? now * 6 : null, h1: i === 0 ? [32, -80 + Math.sin(now * 3) * 4] : i === 1 ? [14, -58] : undefined, breath: br(now, i), nod: -0.1 }));
      const c = p.cent; if (c > 0.02) { const fear = c > 0.8, off = p.wom > 0.02 ? 300 * p.wom : c < 0.5 ? -(1 - c / 0.5) * 420 : 0, st = Math.abs(off) > 3 ? now * 6 : null; person('centurion', 176 + off, 256, { k: 1.05, nod: fear ? 0.12 : -0.1, h1: fear ? [6, -66] : [12, -46], breath: br(now) * 2, step: st }); person('gsoldier', 116 + off, 258, { step: st, sit: fear ? ramp(c, 0.8, 1) : 0, seat: 20, nod: 0.24 * (fear ? 1 : 0), h1: fear ? [20, -34] : [24, -76 + Math.sin(now * 3) * 3], breath: br(now, 1) }); person('gsoldier', 236 + off, 260, { step: st, face: fear || off ? 1 : -1, lean: fear ? 0.12 : 0, h1: fear ? [22, -84] : [14, -50], h2: fear ? [18, -78] : undefined, breath: br(now, 2) });  }
      if (p.ear > 0.02) { person('wag3', 136, 260, { h1: [12, -84], nod: -0.12, breath: br(now, 1), a: p.ear }); person('wag1', lerp(204, 268, p.sp), 262, { face: -1, h1: [30, lerp(-92, -62, p.sp) + Math.sin(now * 3) * 2], breath: br(now, 2), a: p.ear }); }
      if (p.sp > 0.02) { const x = lerp(20, 196, p.sp), up = ramp(p.sp, 0.7, 1); person('wag2', x, 258, { step: p.sp < 0.95 ? now * 9 : null, lean: p.sp < 0.95 ? 0.16 : -0.06, nod: -0.2 * up, h1: [18, lerp(-60, -92, up)], h2: [14, lerp(-46, -76, up)] }); const hx = x + 18, hy = 258 - lerp(60, 92, up); limb([[hx - 10, hy + 52], [hx + 16, hy - 62]], '#b9a35c', 3.4); oval(hx + 18, hy - 68, 9, 8, '#a88454'); for (let n = 0; n < 4; n++) oval(hx + 13 + n * 3.4, hy - 70 + (n % 2) * 5, 1.4, 1.4, '#6f5234'); jar(100, 262, 1, '#8a5a44'); }
      if (p.wom > 0.02) [['mary', 40], ['othermary', 88], ['magdalene', 140], ['woman2', -6]].forEach(([w, x], i) => person(w, x - 260 * (1 - p.wom), 256 + (i % 2) * 5, { face: 1, step: p.wom < 0.97 ? now * 5 : null, nod: w === 'magdalene' ? -0.06 : 0.26, h1: w === 'magdalene' ? [12, -56] : [14, -74], h2: w === 'magdalene' ? [10, -50] : [10, -60], breath: br(now, i) }));
    });
  };
  const priestsBefore = (now, t) => { person('highpriest', 178, 252, { k: 1.03, h1: [28, -56 + t], breath: br(now) }); person('pharisee', 132, 254, { breath: br(now, 1), h1: [16, -48] }); person('elder', 90, 252, { breath: br(now, 2) }); person('scribe', 48, 256, { breath: br(now, 3) }); };

  return named(START, {
    prae, win, hill,
    march({ s, now, p }) { const v = cam(p, now), x = 150 + s * 11 * (p.z < 1.4 ? 1 : 0.6) + (p.z < 1.4 ? 0 : 60), st = now * 5; A.street(v, now, { time: 'dawn' }); lens(v, 1, () => { guard('watch', x - 40, 242, { step: st }); limb([[x - 14, 200], [x - 4, 206], [x - 14 + 18, 204]], '#c9a26a', 2.6); X.jesus(x, 244, now, { bright: 0.95 }); rope(x, 200); person('highpriest', x + 50, 242, { step: st, k: 1.03 }); person('elder', x + 92, 244, { step: st + 1 }); guard('tguard', x + 130, 244, { step: st + 2 }); box(-60, 96, 92, 170, tone('#bf9f78', 'dawn')); box(26, 96, 10, 170, tone('#9a7a58', 'dawn')); person('judas', 62, 262, { lean: 0.06, nod: 0.1, h1: [9, -48], h2: [6, -58], breath: br(now) * 2 }); purse(68, 224, 0.62); }); },
    /** 圣殿：递过去的钱袋，砸在地上的银子 */
    temple({ s, now, p, B }) {
      const v = cam(p, now), j = going(p, B, 'jx', now, 9), th = B.at.startsWith('三十块') ? ramp(s, 0.4, 2) : p.thr > 0.5 ? 1 : 0; A.portico(v, now, { time: 'day' }); lens(v, 1, () => {
        const pk = p.pick; for (const [w, x, n] of [['highpriest', 270, 0], ['elder', 316, 1], ['councillorb', 358, 2]]) person(n === 2 ? 'scribe' : w, x - (n === 0 ? 18 * pk : 24 * pk), 246 + n * 3, { face: -1, k: n ? 1 : 1.03, lean: n < 2 ? 0.95 * pk : 0, nod: n < 2 ? 0.1 * pk : 0.1, h1: n < 2 && pk > 0.3 ? [34, -14 + Math.sin(now * 2.4 + n) * 5] : n === 0 ? [12, -50] : [10, -48], h2: n < 2 && pk > 0.3 ? [26, -22] : undefined, breath: br(now, n) });
        for (let n = 0; n < 30; n++) { if (th < 0.02) break; const x = 214 + (RN[n + 40] - 0.5) * 190, y = 250 + RN[n + 90] * 34, u = cl(th * 1.4 - RN[n] * 0.4), hop = Math.abs(Math.sin(u * Math.PI * 2.5)) * 40 * (1 - u); if (pk > 0.5 && n % 3 === 0) continue; silver(lerp(222, x, u), lerp(206, y, u) - hop, 1, u < 0.98 ? Math.abs(Math.sin(now * 14 + n)) : 0); }
        if (p.gone < 0.95) person('judas', p.jx - 330 * p.gone, 256, { face: p.gone > 0.02 ? -1 : 1, step: p.gone > 0.02 ? now * 7 : j, lean: j ? 0.14 : 0.06, nod: th > 0.5 ? 0.3 : 0, breath: br(now) * 2, h1: th > 0.3 ? [26, -28] : [34, -52], h2: th > 0.3 ? undefined : [28, -46] }); if (th < 0.1) purse(p.jx + 36, 218, 0.85); else if (th > 0.3) put(196, 262, 0.8, () => { poly([[-16, 0], [-10, -6], [8, -7], [18, -2], [14, 2]], '#8a5a34'); limb([[8, -7], [14, 1]], '#f0d9a0', 2); });
      });
    },
    field({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [320, 138, 18] }); lens(v, 0.7, () => { flat(204, '#9a6a4c'); X.olive(-60, 212, 0.8, now, 'dusk'); g.beginPath(); g.moveTo(352, 212); g.quadraticCurveTo(352, 150, 384, 148); g.quadraticCurveTo(416, 150, 416, 212); g.closePath(); g.fillStyle = '#8a5a44'; g.fill(); box(376, 186, 18, 26, '#3a2420', 8); }); lens(v, 1, () => { flat(232, '#a5573f'); for (let n = 0; n < 46; n++) { const x = -260 + RN[n] * 900, y = 246 + RN[n + 60] * 50, r = 4 + RN[n + 20] * 6; poly([[x - r, y], [x - r * 0.4, y - r * 0.9], [x + r, y - r * 0.4], [x + r * 0.7, y + 1]], ['#c2713f', '#d98f5a', '#8f4a2a'][n % 3]); } for (const [x, y] of [[-20, 254], [44, 262], [104, 254]]) { oval(x, y, 26, 7, '#8a4634'); S.rock(x - 20, y + 2, 0.5, '#b0a094', '#8d7f76'); } for (let n = 0; n < 4; n++) jar(326 + n * 22, 252, 0.8 + (n % 2) * 0.2, n % 2 ? '#c2713f' : '#a85c34'); person('potter', 288, 256, { face: -1, h1: [30, -46], h2: [26, -40], breath: br(now) }); person('elder', 212, 256, { h1: [32, -50], breath: br(now, 1) }); purse(250, 222, 0.8); person('scribe', 170, 260, { breath: br(now, 2) }); limb([[212, 288], [420, 282]], 'rgba(60,30,30,.2)', 2); }); },
    bed({ s, now, p }) { const v = cam(p, now), u = p.up; S.wash(['#8a6f88', '#b0909a']); lens(v, 1, () => { box(-1500, 186, 3400, 60, '#7a5f74'); flat(240, '#8f7466'); for (const x of [-30, 330]) A.pillar(x, 240, 250, 26, '#e6d6c6'); box(236, 60, 66, 90, '#f3dcb0'); poly([[226, 52], [312, 52], [306, 158], [232, 158]], 'rgba(143,95,168,.75)'); glow(268, 106, 110, 0.4); X.couch(150, 256, 190, 'day', '#8f5fa8'); if (u < 0.5) X.lying('lady', 146, 226, {}); else person('lady', 118, 238, { sit: 1, seat: 12, lean: lerp(-0.5, 0.05, ramp(u, 0.5, 1)), breath: Math.sin(now * 5) * 1.6, h1: [20, -56], h2: [16, -40] }); poly([[128, 226], [236, 222], [246, 244], [122, 246]], '#d8c0dc'); limb([[128, 226], [236, 222]], '#f3e6f4', 2.4); oil(56, 226, 1, now); box(40, 226, 34, 16, '#6b4a42'); }); },
    /** 梦：很深的暗里，她隔着水一样的雾，看见远处一团捆着的光 */
    dream({ s, now, p }) { const v = cam(p, now); S.wash(['#14102c', '#2f2050', '#513060']); lens(v, 0.6, () => { X.jesus(270, 214, now, { h: 84, bright: 0.9 }); rope(270, 180); for (let n = 0; n < 9; n++) { const x = -200 + ((n * 120 + now * 12) % 900); oval(x, 214 + (n % 3) * 9, 110, 12, 'rgba(120,86,150,.34)'); } }); lens(v, 1, () => { flat(262, '#1c1436'); person('lady', 112 + s * 3, 258, { step: now * 2.2, lean: 0.14, h1: [36, -72 + Math.sin(now * 1.4) * 3], h2: [28, -56], ...rim }); for (let n = 0; n < 9; n++) { const x = 480 - ((n * 130 + now * 22) % 1000); oval(x, 252 + (n % 3) * 10, 120, 13, 'rgba(90,60,130,.4)'); } for (let n = 0; n < 7; n++) { const w = Math.sin(now * 0.8 + n) * 10; limb([[176 + n * 6 + w, 40], [170 + n * 9 - w, 140], [180 + n * 5 + w, 256]], 'rgba(170,140,200,.13)', 7); } }); },
    cell({ now, p }) { const v = cam(p, now); A.prison(v, now, { torch: 1 }); lens(v, 1, () => { person('barabbas', 176, 250, { sit: 1, seat: 12, h1: [22, -26], nod: 0.08 - 0.2 * p.u, breath: br(now) }); A.chainOf(160, 154, 186, 224, 8); guard('gsoldier', 280, 250, { face: -1, breath: br(now, 1) }); }); },
    call({ now, p }) { const v = cam(p, now), u = p.u; S.wash(['#8a6f88', '#b0909a']); lens(v, 1, () => { box(-1500, 186, 3400, 60, '#7a5f74'); flat(240, '#8f7466'); A.pillar(60, 240, 250, 26, '#e6d6c6'); box(292, 92, 74, 150, '#5a4358', 2); box(300, 100, 58, 142, '#e6cfa6'); poly([[84, 40], [140, 40], [134, 236], [84, 238]], '#8f5fa8'); person('lady', 172, 252, { lean: 0.16, h1: [36, -60], h2: [32, -50], breath: br(now) * 2 }); person('page', lerp(224, 262, ramp(u, 0.6, 1)), 254, { face: u > 0.6 ? 1 : -1, step: u > 0.6 ? now * 8 : null, lean: u > 0.6 ? 0.16 : 0, h1: [16, -48] }); }); },
    /** 他抬头看见的那扇窗 */
    facade({ now, p }) { const v = cam(p, now); sky('day', v, now, { sun: [40, 20, 14], hills: null }); lens(v, 1, () => { box(-1500, 20, 3400, 260, '#d8c6a6'); box(-1500, 12, 3400, 12, '#efe2c8'); for (let n = 0; n < 60; n++) box(-600 + RN[n] * 1600, 30 + RN[n + 60] * 200, 26, 3, 'rgba(120,90,66,.18)'); for (const x of [60, 200, 340]) { box(x - 34, 48, 68, 88, '#efe2c8', 2); box(x - 27, 55, 54, 80, '#4a3a4a'); box(x - 40, 134, 80, 8, '#c2ae88', 1); if (x === 200) { g.save(); g.beginPath(); g.rect(x - 27, 55, 54, 80); g.clip(); box(x - 27, 55, 54, 80, '#6a5570'); person('lady', 196, 172, { k: 0.92, h1: [16, -60], breath: br(now), nod: 0.2 }); const w = Math.sin(now) * 1.4; for (const f of [-1, 1]) poly([[x + f * 27, 55], [x + f * 9, 55], [x + f * (13 + w), 100], [x + f * 18, 135], [x + f * 27, 135]], '#8f5fa8'); g.restore(); } else for (const f of [-1, 1]) poly([[x + f * 27, 55], [x, 55], [x + f * 2, 135], [x + f * 27, 135]], '#a5968a'); } box(-1500, 206, 3400, 8, '#efe2c8'); person('pilate', 244, 296, { face: -1, k: 1.25, nod: -0.42, lean: -0.1, breath: br(now) }); }); },
    /** 兵营的院子：朱红袍子、荆棘、芦苇都拿在兵的手里 */
    mock({ s, now, p, B }) {
      const v = cam(p, now), t = Math.sin(now * 3); sky('day', v, now, { sun: null, hills: null }); lens(v, 0.8, () => { box(-1500, 30, 3400, 190, '#c7b08a'); for (let n = -6; n < 11; n++) { const x = n * 92 + 20; g.beginPath(); g.moveTo(x - 26, 212); g.lineTo(x - 26, 116); g.arc(x, 116, 26, Math.PI, 0); g.lineTo(x + 26, 212); g.closePath(); g.fillStyle = '#7a6458'; g.fill(); } box(-1500, 208, 3400, 400, '#b89c74'); for (let n = 0; n < 15; n++) S.soldier(-60 + n * 38, 216 + (n % 2) * 5, 2.5, '#a83f3a', '#b57c55'); });
      lens(v, 1, () => { A.paving(230, '#c9b189', 'day', 70); const k = p.kneel; X.jesus(200, 246, now);
        // 袍子和荆棘冠拿在兵手里，不披在光上
        const RX = 254, RY = 166 + 12 * k + t * 1.2, CX = 152, CY = 172 + 12 * k + t * 1.2; limb([[112, 196], [126, 112]], '#b9a35c', 3.4);
        [['gsoldier', 118, 1], ['gsoldier', 288, -1], ['gsoldier', 80, 1], ['gsoldier', 330, -1]].forEach(([who, x, f], i) => { const d = i < 2 || k > 0.7 ? k : k * 0.6, y = 254 + (i > 1 ? 8 : 0); person(who, x, y, { face: f, sit: d, seat: 22, legs: d > 0.6 ? 'cross' : 'front', lean: 0.05 + 0.1 * d, nod: -0.05, h1: i === 0 ? [CX - x - 14, CY - y + 2] : i === 1 ? [x - RX - 6, RY - y] : [30, -62 + t * 4 * d], h2: i === 0 ? [CX - x - 16, CY - y + 8] : i === 1 ? [x - RX - 14, RY - y + 3] : undefined, breath: 0 }); });
        poly([[RX - 14, RY], [RX + 12, RY - 2], [RX + 17, RY + 50 + t], [RX + 6, RY + 54], [RX - 4, RY + 49], [RX - 17, RY + 55 - t]], '#c8362f'); poly([[RX + 2, RY - 1], [RX + 12, RY - 2], [RX + 17, RY + 50 + t], [RX + 6, RY + 54]], '#9f2a26'); limb([[RX - 14, RY], [RX + 12, RY - 2]], '#e8604a', 3.4);
        for (let m = 0; m < 3; m++) { const q = []; for (let n = 0; n <= 18; n++) { const a = (n / 18) * 6.283; q.push([CX + Math.cos(a) * (13 + Math.sin(a * 6 + m * 2) * 1.6), CY + Math.sin(a) * (5 + Math.sin(a * 5 + m))]); } limb(q, m ? '#6b4a2c' : '#8a6238', 2); } for (let n = 0; n < 9; n++) { const a = (n / 9) * 6.283; limb([[CX + Math.cos(a) * 13, CY + Math.sin(a) * 5], [CX + Math.cos(a + 0.2) * 19, CY - 2 + Math.sin(a) * 7]], '#6b4a2c', 1.4); } });
    },
    /** 出城的路：西门被拉出来，横木换到他肩上 */
    way({ s, now, p }) {
      const v = cam(p, now), g1 = ramp(s, 0.4, 2.6), on = ramp(s, 2.8, 4.2), d = Math.max(0, s - 4.2) * 9, st = s > 4.2 ? now * 4 : null; X.road(v, now, { time: 'day', city: 1 }); lens(v, 0.86, () => crowd(-260, 560, 232, 26, now, { k: 1.3, seed: 41, spread: 6 })); lens(v, 1, () => { X.jesus(258 + d, 256, now, { bright: 0.85, lean: 0.16 }); const x = lerp(70, 176, g1) + d; const beam = (u, y, r) => put(u, y, 1, () => { box(-62, -6, 124, 12, '#6b4a34', 2); limb([[-60, -3], [60, -3]], '#8f6a4a', 2); }, r); if (on < 0.5) beam(222, 246, -0.06); person('cyrene', x, 256, { step: g1 < 0.97 ? now * 6 : st, lean: lerp(-0.12, 0.3, on), nod: 0.1, h1: on > 0.5 ? [16, -86] : [14, -44], h2: on > 0.5 ? [4, -82] : undefined, breath: br(now) }); if (on >= 0.5) beam(x + 6, 172, -0.3); guard('gsoldier', lerp(110, 126, g1) - (on > 0.5 ? 10 : 0) + d, 260, { h1: on < 0.5 ? [36, -64] : [15, -60], step: g1 < 0.97 ? now * 6 : st }); guard('gsoldier', 318 + d, 258, { step: st, face: 1 }); }); },
    lots({ s, now, p }) { const v = cam(p, now), e = p.sit; X.skull(v, now, { dark: 0, crowd: 0 }); lens(v, 1, () => { X.cloak(208, 262, 1.15, '#8f9fb8', '#6d7c94'); [['gsoldier', 116, 1], ['gsoldier', 158, 1], ['gsoldier', 268, -1], ['gsoldier', 312, -1]].forEach(([w, x, f], i) => { person(w, x, 254 + (i % 2) * 8, { face: f, sit: 1, seat: 12, legs: 'cross', nod: lerp(0.24, i % 2 ? -0.12 : 0.05, e), h1: e < 0.5 ? [26 + (i === 1 ? 8 : 0), -20 + (i === 1 ? Math.sin(now * 5) * 6 : 0)] : [18, -20], breath: br(now, i) }); if (e > 0.4) X.cloak(x + f * 22, 262 + (i % 2) * 8, 0.42, ['#8f9fb8', '#c9a878', '#8a6a5a', '#b8b09a'][i], '#6d6454'); }); if (e < 0.5) for (let n = 0; n < 4; n++) { const u = wrap1(now * 0.45 + n * 0.02); oval(196 + n * 9 + (1 - u) * -8, 254 - Math.abs(Math.sin(u * Math.PI)) * 34 * (1 - u * 0.4), 3.6, 2.8, n % 2 ? '#f0e4c8' : '#b8a888'); } for (const x of [90, 340]) spear(x - 15, 256); }); },
    veil({ s, now, p }) { const v = cam(p, now), u = ramp(s, 1.6, 5.6), k = u > 0.02 && u < 0.98 ? Math.sin(now * 40) * 1.2 : 0; S.wash(['#2f2440', '#4f3a4c', '#6f5450']); lens(v, 1, () => { for (let r = 0; r < 12; r++) for (let n = -14; n < 24; n++) box(n * 60 + (r % 2) * 30 + k, -40 + r * 25, 57, 22, ['#8f7258', '#876a52', '#987a5e'][(n * 5 + r * 3 + 90) % 3], 2); flat(238, '#5f4640'); A.pillar(74 + k, 240, 280, 34, '#d9b060'); A.pillar(326 + k, 240, 280, 34, '#d9b060'); X.curtain(200 + k, -20, 210, 256, now, u); for (const [x, n] of [[96, 0], [306, 1]]) X.lampstand(x, 246, 66, now, 1); if (u > 0.5) poly([[190, 238], [210, 238], [260, 330], [140, 330]], `rgba(255,240,200,${0.3 * u})`); }); },
    quake({ s, now, p }) {
      const a = s < 6 ? 1 : 0.2, v = cam({ ...p, cx: p.cx + Math.sin(now * 34) * 2.4 * a, cy: p.cy + Math.cos(now * 41) * 1.8 * a }, now), u = ramp(s, 0.6, 4); sky('storm', v, now, { sun: null, hills: ['#3a3f52', '#2f3446'] }); lens(v, 1, () => { flat(236, '#5a5466'); for (const [x, w, h, n] of [[70, 150, 130, 0], [330, 170, 150, 1]]) { poly([[x - w * 0.6, 240], [x - w * 0.5, 240 - h * 0.6], [x - w * 0.14, 240 - h], [x + w * 0.26, 240 - h * 0.92], [x + w * 0.54, 240 - h * 0.46], [x + w * 0.62, 240]], '#7f7788'); poly([[x + w * 0.1, 240], [x + w * 0.16, 240 - h * 0.94], [x + w * 0.26, 240 - h * 0.92], [x + w * 0.54, 240 - h * 0.46], [x + w * 0.62, 240]], '#665f72'); box(x - 24, 186, 48, 54, '#1a1624', 14); const r = u * 46; put(x + r, 214, 1, () => { oval(0, 0, 29, 29, '#5f586a'); oval(-2, 0, 27, 27, '#a099a8'); limb([[-12, -8], [-4, -4]], '#77707f', 2); }, u * 1.4); const L = [[x - 34, 240 - h * 0.8], [x - 44, 240 - h * 0.58], [x - 32, 240 - h * 0.4], [x - 46, 240 - h * 0.2], [x - 38, 244]]; limb(L.slice(0, Math.max(2, Math.round(5 * u))), '#1a1624', 5 * u + 1); void n; } limb([[200, 240], [186, 256], [212, 270], [190, 300]].slice(0, Math.max(2, Math.round(4 * u))), '#1a1624', 6 * u + 1); for (let n = 0; n < 14; n++) { const q = wrap1(now * 0.8 + n / 14); S.rock(20 + n * 28, lerp(120, 256, q * q), 0.16 + RN[n] * 0.2, '#8f8798', '#6d6678'); } S.dust(250, now, 0.2, '190,180,200'); });
    },
    askp({ now, p }) { const v = cam(p, now); X.praetorium(v, now, { time: 'dusk', crowd: 0 }); lens(v, 1, () => { person('pilate', PRAE.seat, PRAE.dais, { face: -1, sit: 1, seat: PRAE.sitH, h1: [30, -52], breath: br(now) }); person('arimathea', lerp(90, 206, p.u), 248, { step: p.u < 0.97 ? now * 5 : null, h1: [22, -56], h2: [18, -50], lean: 0.1, nod: 0.12 }); guard('gsoldier', 392, PRAE.dais, { face: -1 }); }); },
    tomb({ s, now, p, B }) { const v = cam(p, now); X.tomb(v, now, { time: 'dusk', open: p.open }); if (p.late > 0.02) X.dim(0.3 * p.late, '20,14,44'); lens(v, 1, () => { const D = TOMB.door, j = p.jo; if (j < 0.75) { person('arimathea', lerp(120, 206, cl(j * 2)), 250, { step: j < 0.48 ? now * 4 : null, h1: [26, -50], h2: [22, -42], nod: 0.24 }); const x = lerp(120, 206, cl(j * 2)); for (const [n, c] of [[0, '#e6dcc6'], [1, '#f3ebda'], [2, '#fdf9ef']]) box(x + 7 + n, 205 - n * 5, 44 - n * 2, 6, c, 3); } else if (j < 1.6) { const x = D + 92 * cl(p.open) + 62; person('arimathea', x, 252, { face: -1, lean: 0.42, h1: [36, -58], h2: [34, -44], step: p.open > 0.03 ? now * 3 : null }); } else person('arimathea', lerp(330, 520, cl(j - 1)), 254, { step: now * 4, nod: 0.3 }); if (p.sit > 0.02) { person('magdalene', 128, 258, { sit: 1, seat: 9, legs: 'cross', nod: 0.02, breath: br(now), h1: [18, -26] }); person('othermary', 84, 262, { sit: 1, seat: 9, legs: 'cross', nod: 0.3, breath: br(now, 1), h1: [18, -30] }); } }); },
    ask2({ now, p }) { const v = cam(p, now), t = Math.sin(now * 2) * 3; X.praetorium(v, now, { time: 'day', crowd: 0 }); lens(v, 1, () => { person('pilate', PRAE.seat, PRAE.dais, { face: -1, sit: 1, seat: PRAE.sitH, h1: p.z > 1.6 ? [34, -58 + t] : undefined, breath: br(now) }); guard('gsoldier', 392, PRAE.dais, { face: -1 }); priestsBefore(now, t); }); },
    /** 封墓、守墓 */
    seal({ s, now, p, B }) {
      const v = cam(p, now), nt = p.night, T = nt > 0.75 ? 'night' : nt > 0.25 ? 'dusk' : 'day'; X.tomb(v, now, { time: T, open: 0 }); lens(v, 1, () => {
        const D = TOMB.door, c = p.cord, cw = tone('#c9a26a', T); if (c > 0.02) { limb([[D - 58, 178], [lerp(D - 58, D + 58, c), lerp(178, 182, c) + 4]], cw, 3.4); for (const [x, y, k] of [[D - 58, 178, 0.1], [D + 58, 185, 0.8]]) if (c > k) { oval(x, y, 9, 8, tone('#a8483a', T)); oval(x, y, 5.6, 5, tone('#c9604e', T)); limb([[x - 2.6, y - 1.6], [x + 2.6, y + 1.6]], tone('#8a3428', T), 1.3); } }
        const w = p.sit; if (c > 0.02 && w < 0.5) { person('tguard', 338, 252, { face: -1, h1: [22, -68], breath: br(now, 2) }); person('scribe', 184, 250, { h1: [26, -72 + Math.sin(now * 3) * 2], breath: br(now, 1) }); } const y = p.yawn, yy = y * ramp(Math.sin(now * 0.9), 0.1, 0.8); person('watch', lerp(136, 132, w), 256, { sit: w, seat: 14, breath: br(now) + 2 * yy, nod: 0.02 - 0.34 * yy, lean: 0.02 - 0.1 * yy, h1: w > 0.5 ? [lerp(20, 13, yy), lerp(-34, -62, yy)] : [15, -58] }); if (w > 0.5) { limb([[122, 260], [146, 142]], '#8a5a34', 2.8); poly([[143, 144], [149, 126], [150, 146]], '#d7dee4'); } else spear(136, 256);
        person('tguard', lerp(92, 60, w), 252, { breath: br(now, 3), h1: [15, -60] }); spear(lerp(92, 60, w), 252); if (w > 0.5) { person('gsoldier', 356, 258, { face: -1, sit: 1, seat: 14, nod: 0.3, breath: br(now, 4) }); S.blaze(200, 270, 20, 22, now); for (const [a, b] of [[-11, 7], [11, -7]]) limb([[200 + a, 273], [200 + b, 266]], '#4a3024', 4.4); }
      });
    },
  });
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
