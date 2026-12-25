// 《约书亚记》第 22 章，「讲成故事」的写法：打完仗的人回家，走到约旦河边垒了一座大坛；对岸的弟兄磨好了刀，先派非尼哈去问了一句。
// 布景用 joshua-stage.js（河、营地、山坡）和 shiloh-stage.js 的会幕（经 J.H 带出来）；大坛、河东的羊圈是这一章自己画的。火烧营地是非尼哈心里怕的事，没有人在里面。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';
import { JOSHUA_FOLK, joshuaStage } from './joshua-stage.js';

const lead = (cloth, shade, sash, wrap, beard) => ({ ...FOLK.man, top: cloth, cloth, shade, sash, wrap, band: sash, beard, hair: beard });
const MORE = {
  ...JOSHUA_FOLK,
  phin: { ...JOSHUA_FOLK.priest1, skin: '#a26a44', hair: '#2a1c1a', beard: '#2a1c1a', cloth: '#f1ead8', top: '#f1ead8', shade: '#cdc3a8', sash: '#b8433a', edge: '#e0b860', turban: '#fbf5e6' },
  l1: lead('#6f7fa0', '#54627f', '#e0c890', '#d9dce4', '#2a1c1a'), l2: lead('#b08a4a', '#8c6c36', '#5a3a2a', '#ead9b8', '#8a8078'), l3: lead('#8f5a6a', '#6f4351', '#e8cf9a', '#ecd6d0', '#1d1518'), l4: lead('#5f8a72', '#476a57', '#e0c890', '#d8e2cc', '#4a3024'), l5: lead('#a8694a', '#845036', '#e6d3a0', '#eed8bc', '#cfc6b4'),
};
const EAST = { cx: 200, cy: 150, z: 1, px: 262, greet: 0, halt: 0, acc: 0, fist: 0, open: 0, call: 0, talk: 0, way: 0, nod: 0, clasp: 0, ox: 150 };
const COURT = { cx: 200, cy: 150, z: 1, talk: 0, bless: 0 };
const START = {
  pack: { cx: 200, cy: 150, z: 0.95 }, bye: { cx: 200, cy: 150, z: 1 }, court: COURT, palms: { cx: 200, cy: 150, z: 1 }, train: { cx: 200, cy: 150, z: 0.85 }, rise: { cx: 200, cy: 150, z: 1 },
  river: { cx: 300, cy: 150, z: 0.9, built: 0, lay: 0, go: 0 }, riverB: { cx: 330, cy: 150, z: 1, built: 1, lay: 0, go: 1 }, news: { cx: 200, cy: 150, z: 0.95 }, rule: { cx: 120, cy: 150, z: 1 }, whet: { cx: 200, cy: 150, z: 1 }, army: { cx: 200, cy: 150, z: 0.9 },
  meet: { cx: 200, cy: 150, z: 1 }, peor: { cx: 200, cy: 150, z: 1 }, spear: { cx: 200, cy: 150, z: 1 }, walk: { cx: 200, cy: 150, z: 0.95 }, seen: { cx: 330, cy: 140, z: 0.8, x: 560 }, touch: { cx: 200, cy: 150, z: 1 }, touchB: { cx: 200, cy: 150, z: 1.4 },
  east: { ...EAST, px: 470 }, eastB: { ...EAST, halt: 1, z: 1.2 }, eastC: { ...EAST, z: 1.2 }, eastD: { ...EAST, z: 1.2, way: 1 }, fire: { cx: 200, cy: 150, z: 1.1, f: 0 },
  shore: { cx: 200, cy: 150, z: 1, x: 40, stop: 0, back: 0 }, shoreB: { cx: 200, cy: 150, z: 1, x: 96, stop: 1, back: 0 }, dusk: { cx: 200, cy: 150, z: 1 }, copy: { cx: 200, cy: 150, z: 1 }, tell: { cx: 330, cy: 150, z: 1 },
  back: { cx: 200, cy: 150, z: 0.95 }, blades: { cx: 200, cy: 150, z: 1, n: 0 }, praise: { cx: 200, cy: 150, z: 1 }, name: { cx: 320, cy: 140, z: 0.8 }, kids: { cx: 370, cy: 150, z: 1.1 }, old: { cx: 200, cy: 150, z: 1 },
};
export const BEATS = chain(START, [
  ['有一批人的行李捆了又解开', 'pack', 7, { cx: 214, cy: 176, z: 1.55 }],
  ['当年他们答应过摩西', 'bye', 8, { cx: 200, cy: 170, z: 1.5 }],
  ['这许多日子以来，直到今天', 'court', 7, { cx: 196, cy: 158, z: 1.15, talk: 1 }],
  ['看自己手上的茧', 'palms', 6, { cx: 200, cy: 152, z: 1.25 }],
  ['现在你们转身，回你们的帐棚去', 'court', 6, { cx: 262, cy: 164, z: 1.9, talk: 1 }],
  ['反而没有人先动', 'court', 6, { cx: 90, cy: 168, z: 1.7, talk: 0 }],
  ['约书亚只交代了一件事', 'court', 8, { cx: 240, cy: 160, z: 1.5, talk: 1 }],
  ['驮了一队又一队', 'train', 8, { cx: 210, cy: 164, z: 1.2 }],
  ['走到坡顶，那个老兵回头', 'rise', 7, { cx: 170, cy: 160, z: 1.4 }],
  ['到了约旦河边，他们停了下来', 'river', 7, { cx: 320, cy: 158, z: 1.05 }],
  ['这边的人就看不清了', 'river', 6, { cx: 170, cy: 150, z: 0.85 }],
  ['老兵放下行李，搬来一块石头', 'river', 7, { cx: 366, cy: 170, z: 1.6, lay: 1, built: 0.1 }],
  ['石头越垒越高', 'river', 8, { cx: 380, cy: 140, z: 1.05, built: 1 }],
  ['他们没有点火，也没有牵牛羊来', 'riverB', 8, { cx: 300, cy: 142, z: 0.85, go: 1 }],
  ['示罗来了一个报信的人', 'news', 7, { cx: 220, cy: 160, z: 1.35 }],
  ['献祭只能在一个地方', 'rule', 8, { cx: 110, cy: 160, z: 1.35 }],
  ['现在磨起了刀', 'whet', 7, { cx: 200, cy: 156, z: 1.3 }],
  ['出兵以前，他们先派了一个人去问', 'army', 7, { cx: 200, cy: 158, z: 1.15 }],
  ['这个人叫非尼哈', 'meet', 6, { cx: 210, cy: 156, z: 1.7 }],
  ['他不是个软心肠的人', 'peor', 8, { cx: 200, cy: 160, z: 1.4 }],
  ['那支枪还靠在门边', 'spear', 7, { cx: 220, cy: 154, z: 1.4 }],
  ['十个支派各出一位首领', 'walk', 7, { cx: 200, cy: 164, z: 1.3 }],
  ['他们先看见了那座坛', 'seen', 8, { cx: 380, cy: 146, z: 1.05, x: 440 }],
  ['石头上没有烟熏的黑印', 'touch', 7, { cx: 200, cy: 146, z: 1.2 }],
  ['河东的人正在搭羊圈', 'east', 8, { px: 300, greet: 1, cx: 170, cy: 158, z: 1.15 }],
  ['非尼哈板着脸', 'east', 6, { px: 262, cx: 262, cy: 154, z: 2, greet: 1 }],
  ['停在了半空', 'east', 5, { cx: 176, cy: 160, z: 2, halt: 1 }],
  ['给自己修了一座坛，就是今天背叛耶和华', 'east', 7, { cx: 206, cy: 156, z: 1.45, greet: 0, halt: 0, acc: 1 }],
  ['像还握着那支枪', 'east', 7, { cx: 252, cy: 172, z: 2.7, acc: 0, fist: 1 }],
  ['他又说起亚干', 'eastB', 7, { cx: 226, cy: 158, z: 1.5, halt: 0, acc: 0.6 }],
  ['非尼哈怕的就是这个', 'fire', 7, { f: 1, cx: 200, cy: 150, z: 0.85 }],
  ['在我们中间得一块产业', 'eastC', 8, { open: 1, cx: 220, cy: 158, z: 1.7 }],
  ['他身后的十个首领', 'eastC', 6, { nod: 1, cx: 330, cy: 158, z: 1.5 }],
  ['那个老兵走出来，对着天喊', 'eastC', 7, { nod: 0, open: 0, ox: 180, call: 1, cx: 184, cy: 146, z: 1.6 }],
  ['他是知道的，以色列也要知道', 'eastC', 7, { call: 1, cx: 200, cy: 150, z: 0.95 }],
  ['是出于担心，是有缘故的', 'eastC', 6, { call: 0, talk: 1, cx: 214, cy: 160, z: 1.95 }],
  ['老兵指了指那条河', 'eastC', 6, { talk: 0, way: 1, cx: 224, cy: 146, z: 1.4 }],
  ['一个河东的孩子走到水边', 'shore', 8, { x: 96, cx: 170, cy: 156, z: 1.25 }],
  ['对岸的孩子拦住他', 'shore', 7, { stop: 1, cx: 262, cy: 164, z: 1.5 }],
  ['他们指着中间的河', 'shore', 6, { cx: 202, cy: 156, z: 1.15 }],
  ['那个孩子答不上来', 'shoreB', 8, { back: 1, cx: 80, cy: 170, z: 1.6 }],
  ['回家的路上，他们想到这个孩子', 'dusk', 8, { cx: 330, cy: 168, z: 1.7 }],
  ['照着帐幕前那座坛的样子', 'copy', 8, { cx: 200, cy: 156, z: 1.12 }],
  ['以后谁再说那样的话', 'tell', 7, { cx: 356, cy: 156, z: 1.35 }],
  ['非尼哈想起那些石头', 'touchB', 6, { cx: 200, cy: 140, z: 1.9 }],
  ['肩膀都松了下来', 'eastD', 6, { talk: 0, nod: 1, cx: 320, cy: 158, z: 1.45 }],
  ['非尼哈握着的手也松开了', 'eastD', 6, { nod: 0, open: 1, cx: 250, cy: 164, z: 2.3 }],
  ['他把手伸给那个老兵', 'eastD', 7, { open: 0, clasp: 1, ox: 200, px: 256, cx: 228, cy: 166, z: 2.3 }],
  ['人还握着刀在等', 'back', 8, { cx: 210, cy: 158, z: 1.25 }],
  ['有人把刀放在了地上', 'blades', 7, { n: 1, cx: 200, cy: 156, z: 1.3 }],
  ['不再说要上去出兵攻打他们', 'praise', 7, { cx: 200, cy: 150, z: 1.15 }],
  ['给那座坛起了名', 'name', 7, { cx: 360, cy: 146, z: 1.05 }],
  ['河边常有孩子去爬那堆石头', 'kids', 7, { cx: 390, cy: 150, z: 1.45 }],
  ['约书亚的头发和胡子全白了', 'old', 9, { cx: 214, cy: 164, z: 1.7 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), J = joshuaStage(S, K), H = J.H, { poly, limb, box, oval, glow, fade, put, lens, person, cam, flat, sky, rock, house, sheep, tent } = S;
  const ov = (x) => ((x % 1) + 1) % 1, br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5;
  const shade = (x, y, w = 24) => oval(x, y + 1, w, 4.6, 'rgba(50,30,20,.17)');
  const who = (w, x, y, o = {}) => { shade(x, y, 24 * (o.k ?? 1)); person(w, x, y, o); };
  const sack = (x, y, k, c) => put(x, y, k, () => { g.beginPath(); g.moveTo(-18, 0); g.quadraticCurveTo(-24, -26, -6, -32); g.lineTo(7, -32); g.quadraticCurveTo(24, -26, 18, 0); g.closePath(); g.fillStyle = c; g.fill(); limb([[-7, -31], [8, -31]], '#6a4630', 3); limb([[-20, -13], [20, -13]], '#6a4630', 2); });
  const knife = (x, y, rot, k = 1) => put(x, y, k, () => { limb([[-7, 0], [3, 0]], '#5a3626', 5); poly([[4, -4], [30, -5], [40, 1], [30, 4], [4, 4]], '#d5dadb'); limb([[5, 3.4], [30, 3.6], [39, 1]], '#8d979c', 1.4); }, rot);
  const pike = (x, y, rot = 0, k = 1) => put(x, y, k, () => { limb([[0, 0], [0, -128]], '#8a5a34', 3.6); poly([[-5.4, -126], [0, -150], [5.4, -126]], '#d3d8da'); limb([[-3, -124], [3, -124]], '#b8433a', 4); }, rot);
  /** 河边的大坛，底边中点 (x, y)；b 0–1 垒到哪里；四角翘起来，像帐幕前的那座 */
  const big = (x, y, k, b, time = 'day') => put(x, y, k, () => { const c = ['#b8a88e', '#a8967c', '#c4b69c', '#9c8a72'].map((q) => J.tone(q, time)); const N = b * 44; let n = 0; for (let r = 0; r < 6; r++) { const a = cl((N - r * 7) / 7); if (a > 0) box(-70 + r * 1.6, -r * 16.4 - 14, 138 * a - r * 3, 15, J.tone('#8c7a63', time), 3); } for (let r = 0; r < 6; r++) for (let q = 0; q < 7; q++) { const a = cl(N - n); n++; if (a <= 0) continue; const w = 21 - r * 0.6, xx = (q - 3.5) * w + (r % 2 ? 4 : -2); box(xx, -17 - r * 16.4 - (1 - a) * 12, w - 1.4, 16, c[(n * 3 + r) % 4], 4); } if (N > 42) { const a = cl(N - 42); for (const f of [-1, 1]) poly([[f * 66, -98], [f * 72, -98 - 20 * a], [f * 50, -98]], c[2]); box(-70, -103, 140, 7, c[0], 2); } poly([[34, 0], [34, -96], [62, -96], [68, 0]], `rgba(60,40,30,${0.13 * cl(N - 36)})`); });
  const L = ['l1', 'l2', 'l3', 'l4', 'l5'];
  const east = ({ s, now, p, B }) => {
    const v = cam(p, now); J.air(v, now, 'day', { sun: [320, 34, 16] }); lens(v, 0.5, () => { box(-1500, 198, 3400, 500, '#a9ae74'); for (let n = -8; n < 14; n++) tent(n * 88 + 20, 208 + (n % 2) * 3, 0.32, 0, ['#6a5058', '#8a6a52', '#4f4450'][((n % 3) + 3) % 3]); });
    lens(v, 1, () => {
      flat(222, '#b4b06e'); for (let n = 0; n < 30; n++) { const x = -500 + RN[n] * 1500; for (const u of [-3, 0, 3]) limb([[x + u, 232 + RN[n + 40] * 50], [x + u * 2, 224 + RN[n + 40] * 50]], '#8a9450', 1.8); }
      // 还没搭完的羊圈
      house(-70, 232, 1.9); for (let n = 0; n < 6; n++) sheep(-6 + n * 23, 222 + (n % 2) * 4, 0.7, now + n, '#f2ead9', n % 2 ? 1 : -1, n % 3 === 0 ? 1 : 0); for (let r = 0; r < 2; r++) for (let n = 0; n < 9 - r * 3; n++) box(-20 + n * 17 + r * 7, 226 - r * 9, 16, 9, n % 2 ? '#b3a27f' : '#c4b490', 3);
      const rn = (o) => (B.at.startsWith('河东的人正在') && s < 5.2 && s > 1.4 ? now * 7 + o : null), gx = p.greet, reachy = p.greet * (1 - p.halt * 0.35);
      const come = B.at.startsWith('河东的人正在') ? lerp(-46, 0, ramp(s, 1.4, 5.2)) : 0;
      who('child', 74 + come, 250, { k: 0.72, step: rn(1), h1: gx > 0.3 ? [20, -92] : null, breath: br(now, 3) }); who('brother', 58 + come, 246, { step: rn(2), h1: [lerp(8, 30, reachy), lerp(-42, -62, reachy)], breath: br(now, 1) }); who('eastman', 106 + come, 247, { step: rn(3), h1: p.acc > 0.4 ? [14, -44] : [lerp(8, 34, reachy), lerp(-42, -64, reachy)], breath: br(now, 2) });
      who('child', 128 + come * 0.6, 252, { k: 0.6, step: rn(4), h1: p.halt > 0.5 ? [6, -40] : gx > 0.3 ? [24, -80] : null });
      const mv = Math.abs(p.ox - B.p.ox) > 2, ph = Math.abs(p.px - B.p.px) > 2;
      // 十个首领，跟在非尼哈后面
      for (let n = 9; n >= 0; n--) { const x = p.px + 40 + n * 19, y = n % 2 ? 243 : 250; who(L[(n * 3) % 5], x, y, { k: 0.96, face: -1, step: ph ? now * 5 + n : null, nod: p.nod * 0.24 * (0.6 + 0.4 * Math.sin(now * 2.4 + n)), breath: br(now, n) }); }
      const open = p.open, H1 = p.clasp > 0.02 ? [lerp(12, 28, p.clasp), lerp(-46, -56, p.clasp)] : p.acc > 0.02 ? [lerp(10, 34, p.acc), lerp(-44, -74, p.acc)] : open > 0.02 ? [lerp(16, 32, open), lerp(-56, -58, open)] : p.fist > 0.02 ? [lerp(10, 21, p.fist), lerp(-42, -58 + Math.sin(now * 9) * 0.6, p.fist)] : [8, -42], H2 = open > 0.02 ? [lerp(4, 26, open), lerp(-44, -46, open)] : null;
      who('phin', p.px, 252, { face: -1, step: ph ? now * 5 : null, h1: H1, h2: H2, breath: br(now), nod: 0.05 }); if (p.fist > 0.5) { const x = p.px - H1[0], y = 252 + H1[1]; oval(x, y, 5.6, 5.4, MORE.phin.skin); for (let q = 0; q < 3; q++) limb([[x - 4, y - 3 + q * 3], [x + 1, y - 3 + q * 3]], '#7a4a30', 1.2); }
      const o1 = p.clasp > 0.02 ? [lerp(12, 29, p.clasp), lerp(-46, -56, p.clasp)] : p.call > 0.02 ? [lerp(8, 16, p.call), lerp(-42, -118, p.call)] : p.way > 0.02 ? [lerp(8, 34, p.way), lerp(-42, -92, p.way)] : p.talk > 0.02 ? [lerp(8, 27, p.talk), lerp(-42, -58 + Math.sin(now * 1.8) * 2, p.talk)] : [lerp(8, 34, reachy), lerp(-42, -60, reachy)], o2 = p.call > 0.02 ? [lerp(0, 2, p.call), lerp(-42, -114, p.call)] : p.talk > 0.02 ? [lerp(0, 22, p.talk), lerp(-42, -50, p.talk)] : null;
      who('eastman2', p.ox + come, 253, { step: mv ? now * 5 : rn(5), h1: o1, h2: o2, nod: -0.3 * p.call, breath: br(now, 4) });
    });
  };
  const river = ({ s, now, p, B }) => {
    const v = cam(p, now), late = B.set === 'riverB'; J.jordan(v, now, { time: late ? 'dusk' : 'day', city: 0 }); const time = late ? 'dusk' : 'day';
    lens(v, 1, () => {
      big(400, 238, 1, p.built, time); if (p.built > 0.02 && p.built < 0.98) for (let n = 0; n < 5; n++) rock(470 + n * 22, 246 + (n % 2) * 8, 0.8, '#b8a88e', '#9c8a72');
      if (!late) {
        J.folk(520, 900, 232, 12, now, { k: 1.9, face: -1 }); if (p.built < 0.12) { S.donkey(500, 246, 1, now, { face: -1, load: 1 }); for (const [w, x] of [['brother', 456], ['eastman', 428]]) who(w, x, 248, { face: -1, h1: w === 'eastman' && p.lay > 0.5 ? [30, -56] : null, breath: br(now, x) }); }
        if (p.lay < 0.5 || p.built < 0.12) { const l = p.lay, up = ramp(s, 2.4, 4.4); who('eastman2', 336, 250, { face: l > 0.5 ? 1 : -1, lean: l > 0.5 ? 0.55 * up : 0, h1: l > 0.5 ? [30, lerp(-54, -24, up)] : [10, -46], h2: l > 0.5 ? [24, lerp(-50, -20, up)] : null, breath: br(now) }); if (l > 0.5) { rock(336 + 34, 250 + lerp(-44, -4, up), 0.72, '#b8a88e', '#9c8a72'); } sack(306, 254, 0.9, '#8f7a5a'); }
        if (p.built >= 0.12) for (let n = 0; n < 6; n++) { const f = n % 2 ? 1 : -1, u = ov(now * 0.11 + n / 6), x = 400 + f * lerp(190, 84, Math.min(1, u * 1.5)); who(['eastman', 'brother', 'man', 'spy1', 'man2', 'brother2'][n], x, 246 + (n % 3) * 4, { k: 0.94, face: -f, step: u < 0.66 ? now * 5 + n : null, h1: [22, -58], h2: [20, -54] }); if (u < 0.7) rock(x - f * 24, 246 + (n % 3) * 4 - 50, 0.55, '#c4b69c', '#a8967c'); }
      } else {
        // 从西岸蹚过河，往左边回家
        for (let n = 0; n < 9; n++) { const x = lerp(360, -150, ov(now * 0.02 + n / 9 + 0.1)), y = J.bed(x) + 2 + (n % 2) * 5, wet = x > 124 && x < 284; if (n % 4 === 2) S.donkey(x, y, 1, now, { face: -1, load: 1, go: 1 }); else person(['eastman', 'brother', 'eastman2', 'spy1', 'man', 'brother2'][n % 6], x, y, { face: -1, step: now * 5 + n, k: 0.98 }); if (wet) J.wade(x, now, { time, y: y + 3, w: n % 4 === 2 ? 34 : 24 }); }
      }
    });
  };
  const shore = ({ s, now, p, B }) => {
    const v = cam(p, now); J.jordan(v, now, { time: 'dawn', city: 0 });
    lens(v, 1, () => {
      const bk = p.back, x = bk > 0 ? lerp(p.x, -10, ramp(s, 3, 7.6)) : p.x, go = Math.abs(p.x - B.p.x) > 2 || (bk > 0 && s > 3 && s < 7.6); who('child', x, 242, { k: 0.86, face: bk > 0 && s > 3 ? -1 : 1, step: go ? now * 5 : null, nod: bk * 0.4, h1: p.stop > 0.4 || bk ? null : [16, -50] }); if (!bk) limb([[x + 14, 199], [x + 20, 206]], '#f4e2b0', 5);
      for (const [w, q, k] of [['benjamin', 306, 0.84], ['samuelboy', 338, 0.78], ['child', 364, 0.7]]) { who(w, q, 244, { k, face: -1, h1: p.stop > 0.05 ? [lerp(8, w === 'benjamin' ? 34 : 30, p.stop), lerp(-42, w === 'benjamin' ? -84 : -58, p.stop)] : null, breath: br(now, q) }); }
    });
  };
  /** 非尼哈的手摸着坛上的石头 */
  const touch = ({ s, now, p, B }) => {
    const v = cam(p, now); S.wash(['#8fc0d4', '#cfd8bc', '#e6e6c8']); lens(v, 1, () => { box(-900, 24, 2200, 600, '#85735d');
      for (let r = 0; r < 7; r++) for (let n = -4; n < 13; n++) { const q = (r * 9 + n + 40) % 60; box(-170 + n * 74 + (r % 2) * 34, 26 + r * 46, 71, 43, ['#b8a88e', '#a8967c', '#c4b69c', '#9c8a72'][(q * 7 + r) % 4], 9); for (let i = 0; i < 3; i++) oval(-150 + n * 74 + (r % 2) * 34 + RN[q + i * 20] * 40, 38 + r * 46 + RN[q + i * 30] * 22, 5, 2, 'rgba(70,50,36,.16)'); } box(-900, 16, 2200, 12, '#c8bca2', 4);
      const t = Math.sin(now * 0.9) * 13, x = 206 + t, y = 142, SK = MORE.phin.skin; limb([[x + 230, y + 150], [x + 74, y + 46]], '#f1ead8', 74); limb([[x + 92, y + 22], [x + 56, y + 74]], '#e0b860', 6); limb([[x + 70, y + 42], [x + 24, y + 12]], SK, 32); oval(x + 14, y + 4, 26, 21, SK, 0.5); for (let n = 0; n < 4; n++) limb([[x - 2 + n * 7, y - 6 - n * 2], [x - 26 + n * 9, y - 28 - n * 5]], n % 2 ? '#94603d' : SK, 10.5); limb([[x + 4, y + 16], [x - 22, y + 14]], SK, 10);
    });
  };
  const court = (kind, f, o = {}) => (a) => { const v = cam(a.p, a.now); H.court(v, a.now, { kind, chair: false, fire: 16, ...o }); lens(v, 1, () => f(a)); };
  const PEOPLE = ['eastman', 'brother', 'man2', 'spy1', 'brother2', 'officer'];
  return {
    pack({ now, p }) { const v = cam(p, now); J.gilgal(v, now, { time: 'dawn', stones: 0, city: 0 }); lens(v, 1, () => { S.donkey(330, 244, 1.1, now, { load: 1 }); who('eastman', 118, 249, { h1: [18, -50] }); sack(92, 254, 1, '#b8804e'); const t = ov(now * 0.16), k = t < 0.5 ? ramp(t, 0, 0.4) : 1 - ramp(t, 0.55, 0.95); sack(232, 254, 1.3, '#a8694a'); box(178, 228, 24, 26, '#8a6a4a', 3); who('eastman2', 190, 252, { sit: 1, seat: 24, lean: 0.24, nod: 0.24, h1: [30 + Math.sin(now * 5) * 2, -40], h2: [27 - Math.sin(now * 5) * 2, -34], breath: br(now) }); limb([[222, 212], [lerp(240, 222, k), lerp(192, 210, k)]], '#e6d3a0', 2.4); limb([[238, 212], [lerp(256, 240, k), lerp(196, 210, k)]], '#e6d3a0', 2.4); who('brother', 286, 249, { face: -1, h1: [14, -52], breath: br(now, 1) }); }); },
    /** 当年出门 */
    bye({ s, now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [330, 140, 20], hills: ['#8a5a78', '#6b4666'], y: 206 }); lens(v, 1, () => { flat(222, '#a87a56'); tent(60, 232, 1.35, 1); tent(-140, 232, 1.2, 1, '#5a4048', '#432f38'); J.folk(330, 700, 226, 12, now, { k: 1.8, walk: 1, spears: 1, time: 'dusk' }); who('woman', 160, 250, { h1: [17, -58], h2: [12, -52], nod: 0.16, breath: br(now, 1) }); put(174, 194, 0.95, () => { oval(-3, 0, 17, 8.4, '#f4ead2'); for (const u of [-10, -3, 4]) limb([[u - 3, -7], [u + 3, 7]], '#c9bb96', 1.4); oval(14, -2.4, 7.4, 7.2, '#f4ead2'); oval(15.4, -2.4, 5.6, 5.5, FOLK.child.skin); }, -0.14); who('eastman', 226, 250, { face: -1, h1: [30, -58 + Math.sin(now * 1.6)], nod: 0.24, lean: 0.08, breath: br(now) }); pike(250, 254); who('child', 124, 252, { k: 0.5 }); }); },
    court: court('day', ({ now, p }) => { PEOPLE.forEach((w, n) => who(w, 20 + n * 28 - (n % 2) * 6, n % 2 ? 244 : 254, { h1: null, breath: br(now, n), nod: n === 3 ? 0.2 : 0 })); who('eastman2', 176, 256, { breath: br(now, 7), nod: 0.06 }); J.folk(-420, 0, 238, 20, now, { k: 1.8, face: 1 }); who('joshuagray', 262, 252, { face: -1, h1: [lerp(10, 31, p.talk), lerp(-42, -62 + Math.sin(now * 1.7) * 3, p.talk)], h2: p.talk > 0.5 ? [22, -50] : null, breath: br(now) }); who('phin', 338, 246, { face: -1, breath: br(now, 2) }); }),
    /** 手上的茧 */
    palms({ now, p }) { const v = cam(p, now); S.wash(['#a88a5e', '#8f774e', '#7c6844']); lens(v, 1, () => { poly([[60, 340], [96, -60], [304, -60], [340, 340]], '#6f7f5a'); poly([[200, -60], [304, -60], [340, 340], [214, 340]], '#62714e'); box(70, 236, 260, 22, '#e6d3a0'); const SK = MORE.eastman2.skin, D = '#8a5a38'; for (const f of [-1, 1]) put(200 + f * 52, 160 + Math.sin(now * 1.2 + f) * 1.6, 1, () => { limb([[70, 120], [22, 40]], '#6f7f5a', 48); limb([[40, 56], [20, 88]], '#e6d3a0', 5); limb([[24, 44], [6, 12]], SK, 30); oval(0, 0, 27, 24, SK); for (let n = 0; n < 4; n++) limb([[-17 + n * 11, -14], [-22 + n * 12, -46 - (n === 1 || n === 2 ? 7 : 0)]], SK, 10.4); limb([[20, 4], [36, -18]], SK, 10); for (let n = 0; n < 4; n++) oval(-17 + n * 11, -13, 4.6, 3.4, '#d9a878'); g.beginPath(); g.moveTo(-18, -2); g.quadraticCurveTo(0, 6, 16, -6); g.moveTo(-10, 16); g.quadraticCurveTo(-4, 2, 14, 2); g.strokeStyle = D; g.lineWidth = 1.8; g.stroke(); limb([[-20, 8], [-6, 13]], '#d9a878', 2.4); }, 0, f); }); },
    train({ now, p }) { const v = cam(p, now); J.hills(v, now, { time: 'day', town: 0 }); lens(v, 0.6, () => J.folk(-200, 560, 214, 22, now, { k: 0.7, walk: 1, spread: 5 })); lens(v, 1, () => { const W = 620, o = now * 16; for (let n = 0; n < 9; n++) { const x = ov((n * 71 + o) / W) * W - 110, y = 250 + (n % 2) * 6; if (n % 3 === 0) S.donkey(x, y, 1.05, now, { load: 1, go: 1 }); else if (n % 3 === 1) who(['eastman', 'brother', 'man'][Math.floor(n / 3)], x, y, { step: now * 5 + n, h1: [20, -58] }); else for (let q = 0; q < 3; q++) sheep(x - 20 + q * 19, y + (q % 2) * 6, 0.85, now + q, q === 1 ? '#c9b48a' : '#f2ead9'); } }); },
    rise({ s, now, p }) { const v = cam(p, now); J.air(v, now, 'day'); lens(v, 0.45, () => { box(-1500, 206, 3400, 500, '#b9b07a'); for (let n = 0; n < 9; n++) tent(-60 + n * 26, 214 + (n % 2) * 4, 0.26, 0, n % 2 ? '#6a5058' : '#8a6a52'); J.folk(-30, 130, 224, 14, now, { k: 0.42, spread: 3 }); }); lens(v, 1, () => { poly([[-1500, 620], [60, 268], [180, 244], [330, 240], [1900, 262], [1900, 900], [-1500, 900]], '#a8a866'); const t = ramp(s, 1, 2); who('eastman2', 210, 245, { face: t > 0.5 ? -1 : 1, h1: t > 0.5 ? [16, -48] : null, breath: br(now) }); sack(236, 222, 0.7, '#8f7a5a'); limb([[222, 200], [214, 172]], '#6a4630', 3); for (const [w, u] of [['eastman', 0], ['brother', 44]]) who(w, 296 + u + now * 0 + Math.min(60, s * 9), 244, { step: s < 6.6 ? now * 5 + u : null }); }); },
    river, riverB: river,
    news: court('day', ({ s, now }) => { const x = lerp(-30, 150, ramp(s, 0, 2.6)); PEOPLE.slice(1).forEach((w, n) => { const u = ramp(s, 3 + n * 0.2, 3.8 + n * 0.2); who(['l1', 'l2', 'l3', 'l4', 'man2'][n], 214 + n * 31, n % 2 ? 246 : 254, { face: -1, sit: 1 - u, seat: 15, breath: br(now, n) }); }); who('spy2', x, 254, { step: s < 2.6 ? now * 11 : null, lean: s < 2.6 ? 0.24 : 0.1, h1: s > 2.8 ? [-26, -78] : [24, -58], breath: Math.sin(now * 6) }); }),
    rule: court('day', ({ now }) => { who('phin', 128, 250, { face: -1, h1: [30, -70], breath: br(now) }); who('l2', 226, 252, { face: -1, breath: br(now, 1) }); }, { fire: 30 }),
    /** 磨刀 */
    whet({ now, p }) { const v = cam(p, now); S.wash(['#141634', '#2c2444', '#5a3440']); lens(v, 0.6, () => { for (let n = -5; n < 10; n++) tent(n * 90, 232, 0.7, 0.4, '#3a3048', '#2a2238'); }); lens(v, 1, () => { flat(240, '#3e2c3c'); S.blaze(330, 246, 46, 52, now); S.blaze(20, 238, 20, 22, now + 2); const q = Math.sin(now * 3.4) * 22, C = MORE.l3; poly([[76, 300], [70, 60], [120, -20], [250, -20], [290, 60], [286, 300]], C.shade); poly([[150, 300], [160, -20], [250, -20], [290, 60], [286, 300]], '#7c4e5d'); limb([[160, -30], [184, 40], [212, -30]], C.skin, 16); poly([[90, 262], [112, 218], [262, 214], [290, 262]], '#7a7480'); poly([[112, 218], [262, 214], [256, 206], [122, 210]], '#a09aa4'); knife(136 + q, 202, 0.02, 2.6); limb([[92, 40], [66 + q * 0.6, 140], [100 + q, 196]], C.cloth, 34); limb([[92 + q, 194], [122 + q, 203]], MORE.l3.skin, 19); oval(126 + q, 203, 12, 10, MORE.l3.skin); limb([[270, 40], [286 + q * 0.5, 130], [250 + q, 178]], C.cloth, 32); limb([[244 + q, 180], [212 + q, 194]], C.skin, 17); for (let n = 0; n < 7; n++) { const u = ov(now * 1.4 + n / 7); oval(238 + q + u * 30 * (RN[n] + 0.4), 206 - Math.sin(u * 3) * 20 * RN[n + 9], 1.6, 1.6, `rgba(255,220,140,${1 - u})`); } }); },
    army: court('dusk', ({ now }) => { J.folk(-420, 760, 236, 50, now, { k: 2.1, spears: 0.85, time: 'dusk', spread: 18, face: -1 }); for (const [w, x] of [['l1', 150], ['l4', 250], ['l2', 286]]) who(w, x, 258, { face: x < 200 ? 1 : -1, h1: [26, -56 + Math.sin(now * 1.8 + x) * 3], breath: br(now, x) }); who('phin', 200, 256, { breath: br(now) }); }, { lit: 0.8 }),
    meet: court('dusk', ({ now }) => { who('eleazar', 178, 252, { h1: [30, -72], breath: br(now, 1) }); who('phin', 230, 252, { face: -1, nod: 0.18, breath: br(now) }); }, { lit: 0.8 }),
    /** 毗珥那一天：只画他拿起枪 */
    peor({ s, now, p }) { const v = cam(p, now); sky('storm', v, now, { hills: ['#3a3a4c', '#2c2c3e'], y: 206 }); lens(v, 1, () => { flat(222, '#4c4450'); tent(330, 232, 1.4, 0.5, '#4a3444', '#352634'); tent(20, 230, 1, 0, '#3c3444', '#2c2634'); for (const [w, x] of [['woman2', 60], ['el', 92], ['woman', 22]]) who(w === 'el' ? 'elder' : w, x, 250, { sit: 1, seat: 12, nod: 0.5, lean: 0.24, h1: [16, -54], h2: [13, -52] }); const u = ramp(s, 1.4, 3.2), x = 192; if (u < 0.5) pike(224, 250, 0.16); who('phin', x, 252, { h1: [lerp(30, 24, u), lerp(-54, -66, u)], breath: Math.sin(now * 3) }); if (u >= 0.5) pike(x + 24, 252, 0.04); S.dust(214, now, 0.12, '150,140,160'); }); },
    /** 门边的枪 */
    spear({ s, now, p }) { const v = cam(p, now); S.wash(['#4a343c', '#6d4a46', '#8a5f50']); lens(v, 1, () => { for (let n = -9; n < 14; n++) limb([[n * 70, -300], [n * 80 - 20, 230]], 'rgba(30,16,26,.2)', 6); flat(230, '#6a4a40'); poly([[232, 232], [246, 60], [340, 60], [356, 232]], '#f0cf98'); lens({ cx: 200, cy: 138, z: 1 }, 1, () => { poly([[232, 232], [234, 206], [354, 206], [356, 232]], '#b9a86c'); oval(300, 116, 16, 16, '#ffeebd'); }); glow(296, 150, 150, 0.34, '255,226,170'); for (const a of [[[232, 236], [246, 56]], [[356, 236], [340, 56]], [[240, 58], [346, 58]]]) limb(a, '#5a3a2c', 8); pike(214, 236, 0.09, 1.05); const t = ramp(s, 2.6, 6), x = lerp(140, 296, t), m = s > 2.6 && s < 6; who('phin', x, 246, { step: m ? now * 5.4 : null, nod: s < 2.6 ? 0.12 : 0, breath: br(now) }); }); },
    walk({ now, p }) { const v = cam(p, now); J.hills(v, now, { time: 'day', town: 0, road: 0 }); lens(v, 1, () => { poly([[-1500, 236], [1900, 236], [1900, 264], [-1500, 264]], '#dcc596'); for (let n = 0; n < 14; n++) oval(ov((n * 73 - now * 26) / 900) * 900 - 250, 246 + (n % 3) * 6, 10, 2, 'rgba(110,80,40,.22)'); for (let n = 9; n >= 0; n--) who(L[(n * 3) % 5], 340 - 34 + (n - 4) * 27, n % 2 ? 242 : 250, { k: 0.96, face: -1, step: now * 5 + n * 1.3 }); who('phin', 150, 252, { face: -1, step: now * 5, nod: 0.08 }); }); },
    /** 走到坛边 */
    seen({ s, now, p, B }) { const v = cam(p, now); J.jordan(v, now, { time: 'day', city: 0 }); lens(v, 1, () => { big(380, 236, 1.25, 1); for (let n = 0; n < 6; n++) who(L[n % 5], 530 + n * 25, n % 2 ? 244 : 252, { face: -1, breath: br(now, n), nod: -0.06 }); const x = lerp(560, 300, ramp(s, 0, 5.4)); who('phin', x, 256, { face: -1, step: s < 5.4 ? now * 5 : null, nod: -0.16, breath: br(now) }); }); },
    touch, touchB: touch, east, eastB: east, eastC: east, eastD: east,
    /** 他怕的：一顶帐棚着火，一片都烧起来 */
    fire({ s, now, p }) { const v = cam(p, now); sky('night', v, now, { hills: ['#2c2440', '#221c34'], y: 206 }); lens(v, 1, () => { flat(222, '#3a2a3c'); for (let n = 0; n < 13; n++) { const x = 200 + (n % 2 ? 1 : -1) * Math.ceil(n / 2) * 76, a = n === 0 ? 1 : ramp(s, 1 + Math.ceil(n / 2) * 0.7, 2.6 + Math.ceil(n / 2) * 0.7); tent(x, 236 + (n % 3) * 4, 0.82, a * 0.6, '#4a3444', '#352634'); if (a > 0.03) { S.blaze(x + 6, 208 + (n % 3) * 4, 60 * a, 74 * a, now + n); if (n < 5) J.plume(x, 150, 1, now + n, 0.7 * a); } } }); },
    shore, shoreB: shore,
    /** 回家路上的傍晚：老兵望着河 */
    dusk({ now, p }) { const v = cam(p, now); J.jordan(v, now, { time: 'dusk', city: 0 }); lens(v, 1, () => { rock(352, 256, 1.5, '#8f7476', '#735a60'); who('eastman2', 352, 252, { face: -1, sit: 1, seat: 26, nod: 0.12, h1: [22, -40], breath: br(now) }); who('eastman', 396, 250, { face: -1, nod: 0.1, breath: br(now, 1) }); who('brother', 428, 248, { face: -1, breath: br(now, 2) }); J.folk(470, 760, 236, 8, now, { k: 2.1, time: 'dusk', face: -1 }); }); },
    /** 两座坛：帐幕前的，和河边照着垒的 */
    copy({ now, p }) { const v = cam(p, now); S.wash(['#e6d6b0', '#e0cc9e', '#d3b985']); lens(v, 1, () => { flat(226, '#c9ab74'); oval(112, 235, 62, 5, 'rgba(70,44,26,.18)'); oval(284, 237, 78, 5, 'rgba(70,44,26,.18)'); H.bronze(112, 232, 1.2, now, 40); big(284, 234, 0.95, 1); for (const [x, y, k] of [[366, 240, 0.7], [204, 242, 0.6]]) rock(x, y, k, '#b8a88e', '#9c8a72'); const t = Math.sin(now * 0.8) * 3; void t; }); },
    tell({ now, p }) { const v = cam(p, now); J.jordan(v, now, { time: 'dawn', city: 0 }); lens(v, 1, () => { big(420, 238, 1.05, 1, 'dawn'); who('child', 318, 248, { k: 0.86, face: 1, h1: [34, -88], breath: br(now) }); for (const [w, x, k] of [['benjamin', 262, 0.84], ['samuelboy', 232, 0.78]]) who(w, x, 248, { k, face: 1, nod: -0.12, breath: br(now, x) }); }); },
    back: court('dusk', ({ s, now }) => { J.folk(-420, 60, 240, 19, now, { k: 2.4, spears: 0.9, time: 'dusk', face: 1 }); J.folk(330, 760, 240, 18, now, { k: 2.4, spears: 0.9, time: 'dusk', face: -1 }); for (const [w, x, f] of [['l3', 92, 1], ['man2', 124, 1], ['officer', 300, -1], ['brother2', 332, -1]]) { who(w, x, 254, { face: f, h1: [22, -48], breath: br(now, x) }); knife(x + f * 23, 206, f > 0 ? 0.5 : Math.PI - 0.5); } who('phin', 208, 256, { h1: [30, -66 + Math.sin(now * 1.8) * 4], h2: [22, -52], breath: br(now) }); }, { lit: 0.8, fire: 24 }),
    /** 一把一把放在地上的刀 */
    blades({ s, now, p }) { const v = cam(p, now); S.wash(['#7d4a50', '#a06650', '#b87c58']); lens(v, 1, () => { flat(120, '#b08058'); for (let n = 0; n < 24; n++) oval(-300 + RN[n] * 1000, 150 + RN[n + 30] * 140, 16, 3, 'rgba(80,44,30,.18)'); for (const [x, c, k] of [[60, '#8f5a6a', '#6f4351'], [170, '#b08a4a', '#8c6c36'], [280, '#6f7fa0', '#54627f'], [390, '#5f8a72', '#476a57']]) { poly([[x - 34, -80], [x + 34, -80], [x + 30, 112], [x - 30, 112]], c); poly([[x - 34, -80], [x - 6, -80], [x - 10, 112], [x - 30, 112]], k); limb([[x - 30, 112], [x + 30, 112]], '#e8cf9a', 4); for (const u of [-14, 14]) { oval(x + u + 4, 122, 15, 7, '#8f5c3c'); limb([[x + u - 6, 126], [x + u + 16, 126]], '#6d3c24', 3); } } const KN = [[118, 186, 0.1], [214, 206, -0.2], [262, 176, 0.25], [84, 228, -0.12], [310, 222, 0.06]]; KN.forEach(([x, y, r], n) => { const a = ramp(s, 0.6 + n * 1.05, 1.5 + n * 1.05); if (a < 0.02) return; oval(x + 24, y + 7, 46 * a, 5, 'rgba(60,30,24,.25)'); knife(x, y - (1 - a) * 110, r + (1 - a) * 0.5, 1.8); if (a < 0.98 || (n === 0 && s < 2.2)) { limb([[x - 34, y - 130 - (1 - a) * 110], [x - 14, y - 34 - (1 - a) * 110]], ['#8f5a6a', '#b08a4a', '#6f7fa0', '#5f8a72', '#b08a4a'][n], 26); limb([[x - 14, y - 36 - (1 - a) * 110], [x - 4, y - 4 - (1 - a) * 110]], '#a26a44', 14); } }); }); },
    praise: court('dawn', ({ now }) => { const W = ['l1', 'l3', 'woman', 'phin', 'man2', 'l4', 'woman2', 'l2']; W.forEach((w, n) => who(w, 76 + n * 36, n % 2 ? 246 : 255, { face: n < 4 ? 1 : -1, h1: [15, -112 + Math.sin(now * 2 + n) * 4], h2: [2, -108 - Math.sin(now * 2 + n) * 4], nod: -0.24, breath: br(now, n) })); J.folk(-400, 20, 236, 15, now, { k: 2.1, time: 'dawn' }); J.folk(400, 760, 236, 13, now, { k: 2.1, time: 'dawn', face: -1 }); }, { lit: 0.7, altar: false }),
    name({ now, p }) { const v = cam(p, now); J.jordan(v, now, { time: 'day', city: 0 }); lens(v, 1, () => { big(400, 236, 1.25, 1); for (const [w, x, f] of [['eastman2', 306, 1], ['eastman', 276, 1], ['woman', 246 + 60 - 86, 1], ['l2', 500, -1], ['phin', 532, -1], ['l1', 566, -1]]) if (x > 240) who(w, x, 252, { face: f, h1: x === 306 || x === 500 ? [30, -76] : null, nod: -0.1, breath: br(now, x) }); J.folk(-160, 100, 236, 9, now, { k: 2.1 }); J.folk(600, 900, 236, 9, now, { k: 2.1, face: -1 }); }); },
    kids({ now, p }) { const v = cam(p, now); J.jordan(v, now, { time: 'day', city: 0 }); lens(v, 1, () => { big(400, 238, 1.1, 1); const hop = Math.abs(Math.sin(now * 3)) * 5; person('child', 384, 125 - hop, { k: 0.56, h1: [14, -112], h2: [2, -108] }); person('benjamin', 430, 125, { k: 0.6, face: -1, sit: 1, seat: 4, h1: [22, -40] }); person('samuelboy', 324, 190, { k: 0.58, face: 1, h1: [24, -98], h2: [18, -88], lean: 0.1 }); box(312, 190, 24, 10, '#b8a88e', 3); box(306, 200, 30, 40, '#a8967c', 5); who('child', 292, 252, { k: 0.6, h1: [26, -88] }); who('samuelboy', 498, 252, { k: 0.64, face: -1, step: now * 6 }); for (let n = 0; n < 5; n++) oval(330 + n * 38, 250 + (n % 2) * 3, 5, 2.6, '#c4b69c'); }); },
    /** 一年一年 */
    old({ s, now, p }) { const v = cam(p, now); J.gilgal(v, now, { time: 'dusk', stones: 0, city: 0 }); lens(v, 1, () => { box(196, 222, 32, 28, '#7a5a50', 4); shade(214, 250); const o = { sit: 1, seat: 27, h1: [27, -46], h2: [24, -42], nod: 0.1, lean: 0.08, breath: br(now) }; person('joshuaold', 214, 250, o); if (s < 3.4 + 0.9) fade(1 - ramp(s, 2.6, 4.2), () => person('joshuagray', 214, 250, o)); limb([[241, 252], [241, 188]], '#7a5030', 3.4); for (let n = 0; n < 8; n++) { const u = ov(now * 0.1 + n / 8); oval(60 + u * 330, 60 + n * 18 + Math.sin(u * 9 + n) * 10, 4, 2, `rgba(224,176,110,${0.8 * Math.sin(Math.PI * u)})`, now + n); } }); },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
