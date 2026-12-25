// 《列王纪下》第 20 章，「讲成故事」的写法：希西家快死了，把脸转向墙哭；先知走到院子里又折回来；台阶上的影子往后退。后来他带远方的客人看遍了自己的库房。
// 人是平涂的（people.js），布景在 kings-stage.js、david-stage.js；上帝只用上面来的光。「亚哈斯的台阶」照字面画成一道石阶。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { COURT, KINGS_FOLK, kingsStage, storyboard } from './kings-stage.js';
import { ASSYRIANS, assyria, treasury } from './judah-stage.js';

const Q = (base, more) => ({ ...FOLK[base], ...more });
const NIGHTY = { top: '#e6dcc4', cloth: '#e6dcc4', shade: '#c4b898', sash: '#c4b898', edge: '#e6dcc4', crown: 0 };
const MORE = {
  ...KINGS_FOLK, ...ASSYRIANS, sickking: Q('hezekiah', NIGHTY),
  maid: Q('woman', { cloth: '#8fa9a0', top: '#8fa9a0', shade: '#6c867d', sash: '#f0d9a0', wrap: '#dfe6dc', band: '#6c867d' }),
  bab1: Q('daniel', { hair: '#2a1c1a', beard: '#2a1c1a', cloth: '#2f7f86', top: '#2f7f86', shade: '#226067', sash: '#f0b451', edge: '#f4cf7d', turban: '#d9723f' }),
  bab2: Q('man', { hair: '#17131a', beard: '#17131a', cloth: '#b8553a', top: '#b8553a', shade: '#8f402a', sash: '#2f4f9f', edge: '#f4cf7d', turban: '#2f4f9f' }),
  manasseh: Q('child', { cloth: '#8f5a7f', top: '#8f5a7f', shade: '#6f4462', sash: '#f0b451', crown: 1, edge: '#f4cf7d' }),
  mason: Q('servant', { cloth: '#a87a4a', top: '#a87a4a', shade: '#855d34' }),
};
const BASE = {
  room: { time: 1, turn: 0, weep: 0 }, yard: { beam: 0 }, window: { n: 10, beam: 0 }, steps: { n: 10 }, ray: {}, road: {}, court: { time: 0 }, store: { room: 0, full: 1 }, babylon: {}, tunnel: { cut: 0, wet: 0 }, pool: {}, empty: {}, grove: {},
};
const { BEATS, START, paint } = storyboard(BASE, [
  ['希西家躺在床上，起不来了', 'room', 7, { cx: 230, cy: 150, z: 1.0, cast: { maid: { x: 184, f: 1, nod: 0.3, h1: [24, -54] } } }],
  ['先知以赛亚来了', 'room', 7, { cx: 200, cy: 152, z: 1.2, cast: { maid: null, isaiah: { x: 172, from: 0, t: 4, f: 1 } } }],
  ['以赛亚说，上帝这样说：「你要把家里的事交代好', 'room', 7, { cx: 226, cy: 156, z: 1.75, cast: { isaiah: { x: 172, h1: [24, -60], nod: 0.2 } } }],
  ['说完，他就走了', 'room', 6, { cx: 168, cy: 150, z: 1.05, cast: { isaiah: { x: -40, t: 6, f: -1, h1: null } } }],
  ['希西家没有叫医生，也没有叫大臣', 'room', 7, { cx: 318, cy: 176, z: 2.3, turn: 1 }, true],
  ['他没有说求你让我活', 'room', 7, { cx: 266, cy: 150, z: 1.15, turn: 1, weep: 1 }],
  ['他正走过中间的院子', 'yard', 7, { cx: 176, cy: 156, z: 1.1, cast: { isaiah: { x: 116, from: 214, t: 6, f: -1, nod: 0.25 } } }],
  ['他站住了', 'yard', 7, { cx: 120, cy: 150, z: 1.55, beam: 1, cast: { isaiah: { x: 116, nod: -0.25 } } }],
  ['他转过身，走得比来的时候快', 'yard', 6, { cx: 190, cy: 152, z: 1.15, beam: 0.2, cast: { isaiah: { x: 206, t: 4, f: 1, nod: 0, lean: 0.12, pace: 11 } } }],
  ['希西家还对着墙', 'room', 8, { cx: 236, cy: 150, z: 1.4, turn: 2, beam: 0.6, cast: { isaiah: { x: 172, from: 20, t: 2.6, f: 1, h1: [30, -58] } } }, true],
  ['我要在你的寿数上加十五年', 'room', 7, { cx: 292, cy: 170, z: 2.1, turn: 2, beam: 0.8 }],
  ['拿一块无花果饼来', 'figs', 8, { cx: 200, cy: 140, z: 1.1 }],
  ['王就好了', 'room', 6, { cx: 250, cy: 154, z: 1.5, sit: 1, time: 0, cast: { maid: { x: 190, f: 1, h1: [24, -54], h2: [18, -52] } } }, true],
  ['他问，我怎么知道这是真的', 'window', 7, { cx: 176, cy: 160, z: 1.2 }],
  ['窗外有一道石头台阶', 'steps', 8, { cx: 200, cy: 140, z: 1.0, n: 10 }],
  ['以赛亚指着它问', 'window', 7, { cx: 214, cy: 150, z: 1.0, point: 1 }],
  ['希西家看着那道影子', 'window', 7, { cx: 118, cy: 176, z: 2.0, point: 1 }],
  ['影子天天只往前走', 'steps', 7, { cx: 176, cy: 176, z: 1.7, n: 10 }, true],
  ['以赛亚向上帝呼求', 'window', 7, { cx: 300, cy: 142, z: 1.5, pray: 1, beam: 0.7 }, true],
  ['耶和华使影子', 'steps', 9, { cx: 200, cy: 138, z: 1.0, n: 0 }, true],
  ['希西家伸出手', 'ray', 8, { cx: 206, cy: 146, z: 1.35 }],
  ['来了一队客人，带着书信和礼物', 'road', 8, { cx: 200, cy: 146, z: 0.95 }],
  ['他们是巴比伦王派来的', 'court', 7, { cx: 200, cy: 146, z: 1.05, cast: { hezekiah: { x: COURT.seat, y: COURT.dais, f: -1, sit: 1, seat: COURT.sitH }, bab1: { x: 164, from: 40, t: 3, f: 1, lean: 0.3, h1: [30, -52], h2: [26, -48] }, bab2: { x: 112, from: 0, t: 3, f: 1, h1: [24, -56], h2: [20, -52] } } }],
  ['希西家很高兴，亲自带他们', 'court', 6, { cx: 220, cy: 156, z: 1.45, cast: { hezekiah: { x: 226, y: 240, fromY: 192, from: 290, t: 2.4, f: -1, sit: 0, h1: [28, -70] }, bab1: { x: 164, lean: 0, h1: null, h2: null }, bab2: { x: 112, h1: null, h2: null } } }],
  ['第一扇门开了', 'store', 7, { cx: 190, cy: 146, z: 1.0, room: 0, cast: { hezekiah: { x: 226, from: 90, t: 3, f: 1, h1: [26, -84] }, bab1: { x: 164, from: 20, t: 3, f: 1 }, bab2: { x: 118, from: -30, t: 3, f: 1 } } }],
  ['第二扇门开了', 'store', 7, { cx: 206, cy: 150, z: 1.15, room: 1, cast: { hezekiah: { x: 276, f: -1, h1: [24, -78] }, bab1: { x: 208, f: 1, h1: [26, -72] }, bab2: { x: 150, f: 1 } } }, true],
  ['客人看得很仔细', 'store', 7, { cx: 180, cy: 142, z: 2.0, room: 2, cast: { hezekiah: { x: 292, f: -1 }, bab1: { x: 200, f: -1, h1: [24, -70], nod: 0.1 }, bab2: { x: 152, f: 1, nod: -0.2, h1: [14, -82] } } }, true],
  ['没有一样不给他们看的', 'store', 7, { cx: 200, cy: 134, z: 0.75, room: 0, cast: { hezekiah: { x: 236, f: -1, h1: [30, -76], h2: [-28, -70] }, bab1: { x: 164, f: 1 }, bab2: { x: 110, f: 1 } } }, true],
  ['客人走了，以赛亚来了', 'court', 7, { cx: 190, cy: 146, z: 1.0, time: 1, cast: { hezekiah: { x: 226, f: -1 }, isaiah: { x: 134, from: -40, t: 4, f: 1 } } }, true],
  ['从巴比伦来', 'court', 6, { cx: 222, cy: 148, z: 1.9, cast: { hezekiah: { x: 226, h1: [36, -84] } } }],
  ['他们在你家里看见了什么', 'court', 6, { cx: 144, cy: 148, z: 1.9, cast: { isaiah: { x: 134, h1: [24, -56] }, hezekiah: { x: 226, h1: null } } }],
  ['以赛亚没有马上说话', 'court', 6, { cx: 180, cy: 158, z: 1.35, cast: { isaiah: { x: 134, h1: null, nod: 0.2 } } }],
  ['日子要到', 'store', 9, { cx: 200, cy: 146, z: 1.0, room: 0, full: 0, drain: 1 }, true],
  ['你亲生的、从你而出的儿子里', 'babylon', 8, { cx: 200, cy: 140, z: 0.98 }],
  ['希西家低着头', 'court', 7, { cx: 206, cy: 156, z: 1.7, time: 1, cast: { hezekiah: { x: 226, f: -1, nod: 0.45 }, isaiah: { x: 146, f: 1 } } }, true],
  ['以赛亚看着他', 'court', 7, { cx: 184, cy: 134, z: 0.85, cast: { hezekiah: { x: 226, nod: 0.2 } } }],
  ['影子又照常往前走了', 'steps', 8, { cx: 216, cy: 144, z: 1.1, n: 12 }, { n: 1 }],
  ['他留下了一样东西，在城底下', 'tunnel', 8, { cx: 200, cy: 150, z: 1.0, cut: 1 }],
  ['水进来了', 'tunnel', 8, { cx: 196, cy: 190, z: 1.6, cut: 1, wet: 1 }],
  ['希西家死了，和他的祖先葬在一起', 'empty', 8, { cx: 236, cy: 150, z: 1.1 }],
  ['是他的儿子玛拿西，才十二岁', 'court', 7, { cx: 292, cy: 128, z: 1.5, time: 0, cast: { manasseh: { x: COURT.seat - 4, y: COURT.dais, f: -1, sit: 1, seat: 47, k: 0.68 } } }, true],
  ['山头，都还是空空的', 'grove', 9, { cx: 200, cy: 144, z: 1.05, cast: { manasseh: { from: 60, x: 138, y: 246, f: 1, k: 0.68, nod: 0.12 } } }],
]);
export { BEATS };

const fr = (x) => ((x % 1) + 1) % 1;
const sets = (K) => {
  const S = bibleStage(K, MORE), G = kingsStage(S), A = assyria(S, G), vault = treasury(S, G); void A;
  const { poly, limb, box, oval, glow, put, wash, lens, person, blaze, cam, flat, ridge, sky, above, rock, tree, palm, camel, dust, jar, oil } = S, { tone, players } = G;
  /** 躺在床上的王。turn 0 脸朝上，1 背对着人、脸朝墙，2 转回来；sit 1 坐起来了 */
  const abed = (now, { turn = 0, weep = 0, sit = 0 } = {}) => {
    if (sit) { person('sickking', 306, 238, { face: -1, sit: 1, seat: 40, h1: [26, -56], h2: [18, -50], breath: Math.sin(now * 1.4) * 0.7 }); poly([[262, 200], [326, 198], [330, 210], [322, 226], [258, 226]], '#5f7fae'); limb([[258, 225], [322, 225]], '#f0b451', 2.4); return; }
    const sob = weep ? Math.abs(Math.sin(now * 3.2)) * 2 : 0;
    put(262, 190 - sob, 1, () => { person('sickking', 0, 0, { face: -1, breath: Math.sin(now * 1.4) * 0.8, h1: turn === 1 ? [10, -70] : [8, -52], h2: [4, -46] }); if (turn === 1) { oval(-0.4, -98, 11.8, 12.8, '#4a3024'); poly([[-11, -98], [11, -98], [9, -80], [-8, -80]], '#4a3024'); limb([[-3, -106], [-2, -84]], '#3a241c', 1.4); limb([[4, -106], [3, -84]], '#3a241c', 1.4); } }, Math.PI / 2);
    poly([[222, 180 - sob], [322, 177 - sob], [328, 200], [324, 224], [214, 224], [212, 200]], '#5f7fae'); limb([[222, 180 - sob], [322, 177 - sob]], '#8aa5cc', 3); limb([[214, 223], [324, 223]], '#f0b451', 2.4); for (const x of [246, 280]) limb([[x, 186 - sob], [x - 5, 218]], '#53719c', 2.4);
  };
  /** 亚哈斯的台阶：14 级，右上最高。n = 从上往下有几级在影子里 */
  const stairs = (n, t = (c) => c) => { const N = 14, W = 21, H = 11, x0 = 60, y0 = 246; for (let r = N - 1; r >= 0; r--) { const x = x0 + r * W, y = y0 - (r + 1) * H, dark = cl(n - (N - 1 - r)); const mix = (a, b) => G.blend(a, b, dark); box(x, y, 1200, y0 - y + 300, t(mix('#d9bf92', '#6d6480'))); box(x, y, W + 1, 5, t(mix('#fff0c8', '#857b98'))); box(x, y + 5, 3, H - 5, t(mix('#c4a878', '#57506c'))); } };
  const court2 = (v, n, now, time = 'day') => { sky(time, v, now, { sun: null, hills: null }); lens(v, 0.6, () => G.town(v, 214, { time })); lens(v, 1, () => { flat(236, G.blend('#d8c196', '#8f86a0', cl(n - 12) * 0.4)); stairs(n); box(354, -40, 900, 400, '#7d7490'); box(354, -40, 8, 400, '#8f86a0'); box(346, 40, 24, 8, '#8f86a0'); for (let r = 0; r < 9; r++) for (let q = 0; q < 12; q++) if (RN[r * 12 + q] > 0.5) box(368 + q * 58 + (r % 2) * 24, -20 + r * 30, 48, 22, '#746b88', 3); flat(247, '#cdb48a'); limb([[-1600, 247], [2000, 247]], '#b89d72', 2); const lit = 60 + (14 - n) * 21; glow(lerp(60, lit, 0.5), 150, 170, 0.22 * cl(1 - n / 14), '255,236,170'); }); };

  return paint({
    room({ s, now, p, B }) { const v = cam(p, now), q = B.p; G.chamber(v, now, { time: ['day', 'dusk', 'night'][q.time] }); lens(v, 1, () => { if (p.beam) above(300, 220, p.beam, now); abed(now, { turn: q.turn === 1 && B.at.startsWith('希西家没有') && s < 1.6 ? 0 : q.turn, weep: q.weep, sit: q.sit }); players(q, s, now); }); },
    yard({ s, now, p, B }) { const v = cam(p, now); G.front(v, now, { time: 'dusk', open: 0.5 }); lens(v, 1, () => { if (p.beam) above(116, 240, p.beam, now); players(B.p, s, now); }); },
    /** 手里的一块无花果饼 */
    figs({ s, now, p }) {
      const v = cam(p, now); wash(['#5a3b34', '#8a5f48', '#a87a54']); const e = ramp(s, 2.6, 5.4); lens(v, 1, () => { glow(200, 120, 220, 0.3, '255,200,130'); poly([[-1600, 212], [130, 206], [420, 196], [2000, 190], [2000, 700], [-1600, 700]], '#e6dcc4'); poly([[20, 230], [170, 208], [330, 206], [470, 224], [470, 290], [20, 290]], '#b07850'); oval(262, 217, 13, 5, '#8f4a3a');
        const x = lerp(140, 260, e), y = lerp(118, 206, e); oval(x, y + 10, 40, 11, '#efe4c8'); oval(x, y, 34, 17, '#6b3a4a'); oval(x - 4, y - 4, 27, 11, '#85495a'); for (let n = 0; n < 16; n++) oval(x - 24 + RN[n] * 46, y - 9 + RN[n + 20] * 14, 1.5, 1.2, '#e0b478'); for (const u of [-14, 6]) { oval(x + u, y - 14, 10, 8, '#7a4256'); limb([[x + u, y - 21], [x + u + 2, y - 26]], '#5a6a3a', 3); }
        for (const [d, c] of [[-1, '#ad7449'], [1, '#ad7449']]) { limb([[x + d * 92, y - 56], [x + d * 58, y - 12], [x + d * 38, y + 4]], c, 14); poly([[x + d * 58, y - 38], [x + d * 88, y - 14], [x + d * 260, y - 190], [x + d * 180, y - 250]], '#8fa9a0'); limb([[x + d * 58, y - 38], [x + d * 88, y - 14]], '#f0d9a0', 4); for (let n = 0; n < 3; n++) limb([[x + d * 38, y + n * 5], [x + d * (24 - n * 2), y + 6 + n * 4]], c, 6); }
        const L = [[88, 176, 26], [330, 178, 24], [366, 184, 20]]; for (const [a, b, w] of e < 0.1 ? L.slice(1) : L.slice(1)) { limb([[a, b + 26], [a - 2, b + 20]], '#5a6a3a', 3); oval(a, b + 32, w * 0.5, w * 0.44, '#6b3a4a'); } });
    },
    /** 从屋里往外看：床上的王，大窗，窗外的台阶 */
    window({ s, now, p, B }) {
      const v = cam(p, now), n = p.n; sky('day', v, now, { sun: null, hills: null });
      lens(v, 0.8, () => { box(-600, 120, 1600, 400, '#d8c196'); put(118, 6, 0.64, () => stairs(n)); box(318, -200, 700, 700, '#7d7490'); box(312, 40, 14, 6, '#8f86a0'); });
      lens(v, 1, () => { const W = '#a87f62', D = '#8f6a50'; box(-1600, -900, 1768, 1140, W); box(356, -900, 1600, 1140, W); box(160, -900, 200, 928, W); box(160, 176, 200, 70, W); for (let r = 0; r < 7; r++) for (let q = -8; q < 16; q++) { const x = q * 62 + (r % 2) * 26; if (RN[(q + 9) * 7 + r] > 0.5 && (x > 366 || x < 96)) box(x, 0 + r * 30, 52, 24, '#b58c6e', 3); } box(160, 24, 204, 8, D); box(156, 170, 212, 10, '#c9a27e', 1); box(160, 28, 8, 146, D); box(356, 28, 8, 146, D); for (const x of [230, 296]) limb([[x, 32], [x, 170]], D, 4);
        box(-1600, 236, 3600, 900, '#8f6a4c'); box(-1600, 236, 3600, 3, '#5f4432'); poly([[170, 238], [352, 238], [420, 300], [190, 300]], 'rgba(255,240,200,.14)');
        box(2, 204, 150, 10, '#8f5634', 2); for (const x of [6, 140]) box(x, 212, 8, 28, '#6d3f27', 1); box(-6, 158, 10, 80, '#8f5634', 3); box(0, 196, 152, 10, '#ead9b4', 4); box(4, 176, 30, 26, '#f3e8cf', 7); person('sickking', 56, 238, { face: 1, sit: 1, seat: 40, h1: B.p.point ? [30, -58] : [26, -72], h2: [20, -52], nod: -0.05, breath: Math.sin(now * 1.3) * 0.7 }); poly([[34, 200], [104, 198], [150, 206], [150, 224], [30, 224]], '#5f7fae'); limb([[30, 223], [150, 223]], '#f0b451', 2.4);
        if (p.beam) above(330, 240, p.beam, now); person('isaiah', 330, 242, B.p.pray ? { face: -1, nod: -0.4, h1: [24, -92], h2: [16, -96] } : { face: -1, h1: B.p.point ? [38, -76] : null, nod: B.p.point ? 0 : 0.1, breath: Math.sin(now) * 0.5 }); });
    },
    steps({ s, now, p, B }) { const v = cam(p, now); let n = p.n; if (B.p.n === 0) n = lerp(10, 0, ramp(s, 1, 8)); else if (B.at.startsWith('窗外')) n = lerp(4, 10, ramp(s, 0.5, 7)); else if (B.at.startsWith('影子又')) n = lerp(1, 12, ramp(s, 0.4, 7.4)); court2(v, n, now); if (B.p.n === 0) lens(v, 1, () => above(210, 230, 0.35 * ramp(s, 0.5, 2), now)); void p; },
    /** 光照在他手上 */
    ray({ s, now, p }) {
      const v = cam(p, now), e = ramp(s, 0.4, 3), a = ramp(s, 1.5, 3.4); wash(['#5f4740', '#7d5f50', '#94725c']); lens(v, 1, () => { box(306, -60, 120, 190, '#f7e6b8'); for (const x of [346, 386]) limb([[x, -60], [x, 130]], '#6d4c3e', 6); limb([[300, 132], [432, 132]], '#6d4c3e', 9); limb([[302, -60], [302, 132]], '#6d4c3e', 8); poly([[306, -60], [426, 130], [250, 420], [20, 420]], `rgba(255,238,180,${0.34 * a})`); person('sickking', 92, 306, { k: 1.7, face: 1, sit: 1, seat: 40, nod: 0.12, lean: 0.1, h1: [lerp(20, 45, e), lerp(-52, -76, e)], h2: [18, -48], breath: Math.sin(now * 1.3) * 0.7 }); poly([[40, 246], [170, 240], [240, 262], [240, 420], [20, 420]], '#5f7fae'); limb([[40, 246], [170, 240], [240, 262]], '#8aa5cc', 4); glow(168, 172, 46, 0.75 * a, '255,240,190'); for (let n = 0; n < 14; n++) { const u = fr(now * 0.04 + n / 14); oval(180 + RN[n] * 110 - u * 30, 20 + u * 190, 1.4, 1.4, `rgba(255,246,210,${0.7 * a * Math.sin(Math.PI * u)})`); } });
    },
    /** 巴比伦来的客人：骆驼一队，进城门 */
    road({ s, now, p }) {
      const v = cam(p, now); G.gate(v, now, { time: 'day', open: 1 }); const x = lerp(-60, 150, ramp(s, 0, 9)); lens(v, 1, () => { camel(x - 170, 256, 0.95, now, { load: 1, go: 1 }); camel(x - 60, 258, 1, now + 1, { load: 1, go: 1 }); person('bab2', x + 6, 254, { step: now * 5, h1: [26, -62], h2: [22, -58] }); box(x + 20, 254 - 78, 24, 16, '#8f5634', 2); box(x + 20, 254 - 80, 24, 5, '#e0b060', 1); person('bab1', x + 52, 256, { step: now * 5 + 2, h1: [22, -62] }); put(x + 74, 256 - 64, 1, () => { box(-13, -4, 26, 8, '#efe0bb', 4); limb([[0, -4], [0, 4]], '#2f4f9f', 3); }, 0.3); limb([[x - 6, 254 - 50], [x - 14, 256 - 66]], '#6b4a30', 1.6); for (let n = 0; n < 4; n++) person(['man', 'child', 'woman', 'elder'][n], 332 + n * 34, 248, { face: -1, k: n === 1 ? 0.62 : 0.95 }); dust(260, now, 0.12); });
    },
    court({ s, now, p, B }) { const v = cam(p, now); G.court(v, now, { time: B.p.time ? 'dusk' : 'day' }); lens(v, 1, () => players(B.p, s, now, { after: (id, x, y) => { if (id === 'bab2' && B.at.startsWith('他们是')) { box(x - 13, y - 14, 26, 16, '#8f5634', 2); box(x - 13, y - 16, 26, 5, '#e0b060', 1); } if (id === 'bab1' && B.at.startsWith('他们是')) put(x, y - 4, 1, () => { box(-13, -4, 26, 8, '#efe0bb', 4); limb([[0, -4], [0, 4]], '#2f4f9f', 3); }, 0.2); } })); },
    store({ s, now, p, B }) { const v = cam(p, now); vault(v, now, { full: B.p.drain ? 1 - ramp(s, 1, 8) : 1, room: B.p.room }); lens(v, 1, () => players(B.p, s, now)); },
    /** 很远的地方：巴比伦的塔，一队人往那里走 */
    babylon({ now, p }) {
      const v = cam(p, now), t = tone('dusk'); sky('dusk', v, now, { sun: [80, 124, 19], hills: null }); lens(v, 0.5, () => { flat(196, t('#a8925e')); for (let n = 0; n < 6; n++) { box(236 + n * 17, 170 - n * 24, 190 - n * 34, 28, t(n % 2 ? '#b98a5a' : '#c99a68')); box(236 + n * 17, 170 - n * 24, 190 - n * 34, 4, t(n === 5 ? '#3f6fae' : '#8a6440')); } poly([[322, 198], [330, 52], [338, 52], [350, 198]], t('#a87a4c')); for (let n = 0; n < 16; n++) box(120 + n * 28, 178 - RN[n] * 14, 24, 30, t(['#c99a68', '#b98a5a', '#d4a878'][n % 3])); box(100, 188, 480, 14, t('#c99a68')); G.merlons(100, 580, 189, 0.5, t('#c99a68')); box(196, 172, 26, 30, t('#3f6fae')); box(203, 182, 12, 20, t('#3a2a30')); });
      lens(v, 0.8, () => { flat(212, t('#9a8556')); box(-1600, 206, 3600, 12, t('#5f8aa0')); for (const x of [30, 380, 420]) palm(x, 214, 0.6, now); }); lens(v, 1, () => { flat(228, t('#b8a070')); box(-1600, 240, 3600, 28, t('#d6bd8c')); for (let n = 0; n < 5; n++) { const x = fr(n / 6 + now * 0.012) * 420 - 40, who = ['friend1', 'courtier', 'friend2', 'daniel', 'friend3'][n]; person(who, x, 252 + (n % 2) * 4, { step: now * 4 + n * 2, nod: 0.35, k: 0.94 }); } person('bab2', fr(now * 0.012 + 0.9) * 420 - 40, 256, { step: now * 4 }); dust(262, now, 0.1); });
    },
    /** 石头里的水道：两边凿通，水进来 */
    tunnel({ s, now, p, B }) {
      const v = cam(p, now), wet = B.p.wet, w = wet ? ramp(s, 0.6, 5) : 0, hit = Math.sin(now * 4); wash(['#3a2c2c', '#4a3833', '#3a2c2c']);
      lens(v, 1, () => { box(-1600, -900, 3600, 2000, '#5a463c'); for (let n = 0; n < 90; n++) { const x = -600 + RN[n] * 1600, y = -120 + RN[n + 90] * 460; poly([[x, y], [x + 26, y - 7], [x + 44, y + 4], [x + 18, y + 11]], n % 2 ? '#654f44' : '#4f3d35'); } const top = [], bot = []; for (let x = -1600; x <= 330; x += 22) { top.push([x, 122 + Math.sin(x * 0.05) * 5 + RN[Math.abs(x) % 400] * 5]); bot.push([x, 246 + Math.sin(x * 0.04) * 2]); } const face = wet ? [] : [[342, 150], [334, 176], [346, 200], [336, 226]]; if (wet) for (let x = 352; x <= 2000; x += 22) { top.push([x, 122 + Math.sin(x * 0.05) * 5]); bot.push([x, 246]); } poly([...top, ...face, ...bot.reverse()], '#2b2024'); limb(top, '#7a6252', 3);
        for (const x of [70, 250]) { box(x - 9, 150, 18, 4, '#6b5548'); oil(x, 150, 1, now); glow(x, 156, 110, 0.45, '255,180,100'); }
        if (wet) { poly([[-1600, 250], [2000, 250], [2000, 250 - 28 * w], [-1600, 250 - 28 * w]], '#3f7f98'); for (let n = 0; n < 34; n++) { const x = fr(n / 34 - now * 0.03) * 900 - 250; limb([[x, 250 - 27 * w + (n % 3) * 5], [x + 18, 250 - 27 * w + (n % 3) * 5]], n % 2 ? 'rgba(255,214,150,.7)' : 'rgba(200,236,240,.6)', 1.8); } person('mason', 170, 248, { face: 1, h1: [32, -88], h2: [26, -92], nod: -0.2 }); person('servant', 120, 248, { face: 1, lean: 0.8, h1: [30, -14], h2: [24, -12] }); poly([[-1600, 250], [2000, 250], [2000, 250 - 17 * w], [-1600, 250 - 17 * w]], 'rgba(63,127,152,.75)'); }
        else { person('mason', 290, 246, { face: 1, lean: 0.16, h1: [32, -66 + hit * 7], h2: [26, -56 + hit * 5] }); const hx = 290 + 33, hy = 246 - 68 + hit * 7; limb([[hx - 6, hy + 8], [hx + 8, hy - 12]], '#8a5a34', 3.6); poly([[hx - 3, hy - 14], [hx + 21, hy - 8], [hx + 4, hy - 4]], '#a9adb8'); person('servant', 176, 246, { face: -1, step: now * 4, h1: [24, -50], h2: [20, -46], lean: 0.06 }); poly([[176 - 40, 190], [176 - 10, 190], [176 - 14, 206], [176 - 36, 206]], '#8a6a48'); for (const u of [-34, -26, -18]) rock(176 + u, 192, 0.24, '#8f7a68', '#6f5c4e'); for (let n = 0; n < 6; n++) rock(306 + n * 7, 248, 0.24 + RN[n] * 0.2, '#8f7a68', '#6f5c4e'); if (hit > 0.7) for (let n = 0; n < 4; n++) limb([[340, 176], [326 - n * 5, 166 + n * 8]], '#ffe19a', 1.4); } }); void jar;
    },
    /** 空了的床 */
    empty({ now, p }) { const v = cam(p, now); G.chamber(v, now, { time: 'dusk', lamp: 0 }); lens(v, 1, () => { limb([[170, 240], [170, 146]], '#8a6238', 3); G.crown(262, 198, 0.9, 0); for (let n = 0; n < 4; n++) { const u = fr(now * 0.07 + n / 4); oval(178 + Math.sin(u * 5) * 5, 132 - u * 70, 2 + u * 6, 2 + u * 5, `rgba(220,200,190,${0.35 * (1 - u)})`); } }); },
    /** 山上的木柱又立起来 */
    grove({ s, now, p, B }) {
      const v = cam(p, now), t = tone('dusk'); sky('dusk', v, now, { sun: [80, 122, 18], hills: ['#7f4d68', '#64405f'], y: 190 }); lens(v, 0.5, () => A.hillcity(360, 204, 0.5, now, { time: 'dusk', temple: 1, lit: 0.5 })); lens(v, 1, () => { ridge(236, 12, t('#a5a864'), 0.006, 1.2); flat(236, t('#9a9a58')); tree(250, 240, 1.6, t('#4f8a4a'), t('#3b6f3c')); put(190, 244, 1, () => { limb([[0, 0], [0, -84]], t('#7d5236'), 8); for (let n = 0; n < 3; n++) limb([[-6, -26 - n * 17], [6, -26 - n * 17]], t('#c98a4a'), 3); poly([[-11, -80], [0, -100], [11, -80]], t('#5f8a4a')); }, 1.45); for (const [x, y, k] of [[52, 250, 1], [78, 254, 0.7], [104, 249, 0.5], [318, 252, 0.8], [340, 250, 0.5]]) S.rock(x, y, k, t('#b9aa90')); players(B.p, s, now); });
    },
  });
};

export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
