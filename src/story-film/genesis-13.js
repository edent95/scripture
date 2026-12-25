// 《创世记》第 13 章，「讲成故事」的写法：一口井养不了两家人，老人让侄子先挑；侄子挑了有水的那一片，走了；老人手里剩下一把土和一句话。
// 东边一律在右：罗得往右走。亚伯兰家的羊是白的，罗得家的羊是褐色的。演员与布景在 bible-stage.js；p 里的 cx、cy、z 是镜头。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';

const START = {
  march: { cx: 210, cy: 160, z: 1.7 },
  stop: { cx: 200, cy: 150, z: 1 },
  hill: { cx: 200, cy: 150, z: 1.05, fix: 0, kneel: 0, pray: 0, home: 0, crowd: 0 }, hillFull: { cx: 230, cy: 160, z: 1.3, fix: 1, kneel: 0, pray: 0, home: 1, crowd: 1 },
  grass: { cx: 200, cy: 170, z: 1.1 },
  well: { cx: 200, cy: 150, z: 1, fight: 0 },
  tentin: { cx: 200, cy: 150, z: 1.1 },
  watch: { cx: 220, cy: 146, z: 1.1 },
  top: { cx: 200, cy: 150, z: 1.1, climb: 0, up: 0, point: 0, back: 0, pick: 0, rest: 0 }, topLate: { cx: 176, cy: 150, z: 1.7, climb: 1, up: 1, point: 0, back: 0, pick: 0, rest: 0 },
  plain: { cx: 200, cy: 160, z: 1.25, flock: 0 },
  egypt: { cx: 200, cy: 150, z: 1.1 },
  split: { cx: 200, cy: 160, z: 1.05, u: 0, lamb: 0 },
  leave: { cx: 170, cy: 150, z: 1.2, far: 0 },
  sodom: { cx: -40, cy: 150, z: 1.2, m: 0, night: 0 },
  hear: { cx: 170, cy: 150, z: 1, stand: 0, light: 0, back: 0, stoop: 0, let: 0 }, hearLate: { cx: 200, cy: 150, z: 1.2, stand: 1, light: 0.8, back: 0, stoop: 0, let: 0 },
  round: { cx: 200, cy: 146, z: 1.05 },
  lamp: { cx: 200, cy: 160, z: 1.2 },
  walk: { cx: 200, cy: 150, z: 1.2 },
  oaks: { cx: 200, cy: 150, z: 1.05, fix: 0, kneel: 0, east: 0, night: 0 },
  king: { cx: 200, cy: 150, z: 1.2 },
};
export const BEATS = chain(START, [
  ['从埃及往回走', 'march', 7, { cx: 214, cy: 166, z: 1.45 }],
  ['去的时候是逃荒', 'march', 7, { cx: 200, cy: 142, z: 0.62 }],
  ['妻子撒莱走在他旁边', 'march', 6, { cx: 176, cy: 164, z: 1.8 }],
  ['罗得是他的侄子', 'march', 6, { cx: -40, cy: 166, z: 1.6 }],
  ['他们又穿过南地', 'stop', 9, { cx: 190, cy: 158, z: 1.3 }],
  ['亚伯兰忽然停下脚步', 'hill', 6, { cx: 226, cy: 160, z: 1.4 }],
  ['去埃及以前，他的帐篷就支在这里', 'hill', 6, { cx: 200, cy: 134, z: 0.72 }],
  ['他蹲下去', 'hill', 7, { fix: 1, kneel: 1, cx: 246, cy: 202, z: 2.2 }],
  ['然后，他「在那里呼求', 'hill', 7, { kneel: 0, pray: 1, home: 1, cx: 216, cy: 148, z: 1.35 }],
  ['两家的帐篷一顶挨着一顶', 'hillFull', 6, { cx: 230, cy: 150, z: 0.68 }],
  ['草一天比一天短', 'grass', 8, { cx: 210, cy: 196, z: 1.6 }],
  ['天还没亮，亚伯兰的牧人', 'well', 6, { cx: 200, cy: 146, z: 0.9 }],
  ['昨天也是你们先喝', 'well', 5, { fight: 0.45, cx: 212, cy: 160, z: 1.6 }],
  ['两根牧杖在井口上碰在一起', 'well', 6, { fight: 1, cx: 206, cy: 184, z: 2.5 }],
  ['亚伯兰在帐篷里听见了', 'tentin', 7, { cx: 232, cy: 164, z: 1.24 }],
  ['两家的东西都太多了', 'hillFull', 5, { cx: 330, cy: 176, z: 1.15 }],
  ['旁边的山头上，还有人在看', 'watch', 7, { cx: 214, cy: 150, z: 1.02 }],
  ['两个人爬到山顶', 'top', 7, { climb: 1, cx: 190, cy: 142, z: 0.78 }],
  ['你我之间，我的牧人', 'top', 6, { cx: 176, cy: 160, z: 1.7 }],
  ['罗得低着头', 'top', 5, { cx: 142, cy: 156, z: 2.4 }],
  ['整片地不都在你面前吗', 'top', 6, { point: 1, cx: 262, cy: 144, z: 1.1 }],
  ['罗得抬起了头', 'top', 4, { up: 1, cx: 146, cy: 150, z: 2.7 }],
  ['你往左，我就往右；你往右', 'top', 6, { cx: 186, cy: 154, z: 1.6 }],
  ['亚伯兰把手放下来', 'top', 6, { point: 0, rest: 1, cx: 206, cy: 158, z: 2.2 }],
  ['罗得抬眼往四面看', 'top', 6, { rest: 0, back: 1, cx: 50, cy: 142, z: 0.95 }],
  ['再往东看，山下面是约旦河', 'plain', 8, { cx: 214, cy: 146, z: 0.82 }],
  ['像耶和华的园子，像埃及地', 'egypt', 7, { cx: 214, cy: 156, z: 1.25 }],
  ['有这么多水，就再也不用', 'plain', 6, { flock: 1, cx: 150, cy: 206, z: 1.9 }],
  ['罗得抬起手，指向东边', 'topLate', 6, { climb: 1, up: 1, pick: 1, cx: 214, cy: 150, z: 1.35 }],
  ['山坡上的帐篷拆掉了一半', 'split', 8, { u: 1, lamb: 1, cx: 214, cy: 158, z: 1.2 }],
  ['亚伯兰站在坛旁边', 'leave', 8, { far: 0.5, cx: 296, cy: 158, z: 1.05 }],
  ['他们就这样彼此分开了', 'leave', 6, { far: 1, cx: 120, cy: 156, z: 1.9 }],
  ['罗得在平原的几座城中间住下来', 'sodom', 6, { cx: -60, cy: 162, z: 1.45 }],
  ['每挪一次，就离所多玛近一点', 'sodom', 9, { m: 2, night: 1, cx: 220, cy: 142, z: 0.88 }],
  ['所多玛人很坏', 'sodom', 7, { cx: 330, cy: 160, z: 1.6 }],
  ['山上空了', 'hear', 6, { cx: 190, cy: 146, z: 0.76 }],
  ['亚伯兰在石头上坐下来', 'hear', 6, { cx: 196, cy: 178, z: 1.9 }],
  ['就在这时候，耶和华对他说', 'hear', 6, { light: 1, cx: 200, cy: 146, z: 1.15 }],
  ['他站起来，慢慢转了一圈', 'round', 9, { cx: 200, cy: 140, z: 0.96 }],
  ['你看见的这一切地', 'hearLate', 7, { cx: 206, cy: 134, z: 0.82, light: 1 }],
  ['亚伯兰转过身', 'lamp', 7, { cx: 180, cy: 170, z: 1.75 }],
  ['我要使你的后代像地上的尘土', 'hearLate', 6, { cx: 232, cy: 206, z: 1.9, light: 1 }],
  ['风从坡上刮过来，卷起一片尘土', 'hearLate', 7, { stoop: 0, let: 1, light: 0.6, cx: 226, cy: 180, z: 1.9 }],
  ['他连一个孩子也没有', 'hearLate', 6, { stoop: 0, let: 0, light: 0.4, back: 1, cx: 200, cy: 152, z: 2.1 }],
  ['起来，把这地纵着横着走一遍', 'hearLate', 6, { back: 0, light: 1, cx: 214, cy: 140, z: 0.95 }],
  ['亚伯兰就拆了帐篷，上路了', 'walk', 9, { cx: 200, cy: 146, z: 1.05 }],
  ['他走到希伯仑', 'oaks', 7, { cx: 200, cy: 134, z: 0.74 }],
  ['他又垒了一座坛', 'oaks', 7, { fix: 1, kneel: 1, cx: 262, cy: 196, z: 1.9 }],
  ['有时候，天快黑了', 'oaks', 7, { kneel: 0, east: 1, night: 0.6, cx: 270, cy: 156, z: 1.6 }],
  ['从这里看不见那片平原', 'king', 8, { cx: 196, cy: 142, z: 0.9 }],
]);

const F = FOLK, MORE = {
  kedor: { ...F.ninevehking, cloth: '#7a2f38', top: '#7a2f38', shade: '#59212a', sash: '#d9a24a', hair: '#1a1418', beard: '#1a1418' },
  herd: { ...F.man, cloth: '#d8c9a8', top: '#d8c9a8', shade: '#b5a582', wrap: '#efe3c6', band: '#3f6f8f' }, herd2: { ...F.servant, wrap: '#efe3c6', band: '#3f6f8f' },
  lherd: { ...F.brother, cloth: '#8a6a4a', top: '#8a6a4a', shade: '#6b5038', turban: '#8fa07a' }, lherd2: { ...F.brother2, cloth: '#7a7a58', top: '#7a7a58', shade: '#5d5d42', turban: '#c9a06a' },
};
const WHITE = '#f2ead9', BROWN = '#a97c50';

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, tent, house, bush, rock, sheep, camel, donkey, well, jar, palm, oil, tree, wheat, dust, ridge, above } = S;
  const mix = (a, b, u) => `rgb(${a.map((q, i) => Math.round(lerp(q, b[i], cl(u)))).join(',')})`;
  /** 亚伯兰：拄着杖；不拄的时候 cane 写 0 */
  const abram = (x, y, { cane = 1, face = 1, k = 1, ...o } = {}) => { if (cane) limb([[x + face * 22 * k, y - 80 * k], [x + face * 22 * k, y + 2]], '#7a4f34', 3 * k); person('abraham', x, y, { face, k, ...(cane ? { h1: [22, -52] } : {}), ...o }); };
  /** 会立起来、会收下去的帐篷：u 是立起来多少 */
  const pitch = (x, y, k, u, lit = 0, c, d) => { if (u < 0.03) return; g.save(); g.translate(x, y); g.scale(lerp(0.7, 1, u), u); tent(0, 0, k, lit, c, d); g.restore(); };
  const LOTS = ['#7a5a3c', '#5f442d'];
  /** 一群羊：n 只，散在 (x, y) 一带 */
  const flock = (x, y, n, c, now, { w = 120, h = 22, face = 1, k = 0.8, o = 0, graze = 0.5 } = {}) => { const L = Array.from({ length: n }, (_, i) => [x + (RN[i + o] - 0.5) * w * 2, y + RN[i + o + 40] * h, RN[i + o + 80]]).sort((a, b) => a[1] - b[1]); for (const [u, q, r] of L) sheep(u, q, k * (0.9 + r * 0.2), now + r * 6, c, r > 0.8 ? -face : face, r < graze ? 1 : 0); };
  /** 坛：八块石头，fix 0 的时候上面四块滚在旁边，草长在缝里 */
  const pile = (x, y, k, fix, held = -1) => put(x, y, k, () => {
    oval(0, 1, 40, 5, 'rgba(40,26,34,.2)');
    for (const [u, v, w, h, c] of [[-32, -14, 22, 14, '#8c7a6a'], [-9, -15, 20, 15, '#a08c78'], [12, -14, 20, 14, '#8c7a6a'], [-24, -28, 22, 14, '#a08c78']]) box(u, v, w, h, c, 4);
    const T = [[0, -28, 24, 14, '#958270', -54, -10, 0.25], [-18, -40, 19, 12, '#a8947f', 40, -11, -0.3], [2, -40, 18, 12, '#8c7a6a', 62, -10, 0.2], [-9, -51, 20, 11, '#a08c78', -74, -9, -0.2]];
    T.forEach(([u, v, w, h, c, gx, gy, r], n) => { if (n === held) return; const q = ramp(fix, n * 0.22, n * 0.22 + 0.3); g.save(); g.translate(lerp(gx, u, q) + w / 2, lerp(gy, v, q) + h / 2 - Math.sin(Math.PI * q) * 16); g.rotate(r * (1 - q)); box(-w / 2, -h / 2, w, h, c, 4); g.restore(); });
    fade(1 - fix, () => { for (const [u, v] of [[-20, -28], [-6, -14], [10, -14], [26, -2], [-34, -2]]) for (const q of [-4, 0, 4]) limb([[u, v], [u + q, v - 11]], '#8a9a52', 1.8); });
  });
  const tufts = (y, n, c, o = 0, h = 6, far = 1000) => { for (let i = 0; i < n; i++) { const x = -500 + RN[i + o] * 1500, q = y + RN[i + o + 90] * 70; if (x < far) for (const d of [-3, 0, 3]) limb([[x, q], [x + d, q - h]], c, 1.6); } };
  /** 山顶上往东看见的：远山、绿平原、约旦河。画在 lens 0.55 那一层 */
  const vista = (v, now, dusk = 0) => lens(v, 0.55, () => {
    ridge(186, 34, mix([140, 122, 152], [92, 66, 110], dusk), 0.012, 2);
    const G = mix([118, 160, 92], [86, 100, 88], dusk), G2 = mix([146, 182, 104], [108, 116, 92], dusk), Wt = mix([176, 220, 226], [240, 176, 140], dusk);
    poly([[150, 196], [230, 188], [1900, 184], [1900, 700], [120, 700]], G); poly([[-1500, 700], [-1500, 240], [260, 236], [420, 244], [640, 236], [900, 246], [1900, 238], [1900, 700]], mix([182, 158, 104], [134, 100, 88], dusk)); poly([[230, 200], [420, 194], [620, 197], [900, 204], [420, 208]], G2);
    g.beginPath(); g.moveTo(560, 187); g.bezierCurveTo(480, 194, 640, 200, 520, 206); g.bezierCurveTo(400, 212, 560, 218, 430, 230); g.strokeStyle = Wt; g.lineWidth = 4.6; g.lineCap = 'round'; g.stroke();
    for (let n = 0; n < 34; n++) { const x = 190 + RN[n + 300] * 620, y = 194 + RN[n + 340] * 30; oval(x, y, 4 + RN[n] * 3, 2.6, mix([72, 122, 78], [58, 74, 74], dusk)); }
    for (const x of [300, 306, 313, 610, 617, 700]) box(x, 188, 5, 5, '#e9dcc0');
  });
  /** 石头山坡 + 山顶那块地，往右断下去 */
  const ledge = (c = '#c2a071', d = '#a58457') => { poly([[-1500, 900], [-1500, 226], [-300, 230], [60, 236], [246, 236], [262, 246], [272, 268], [300, 300], [330, 900]], c); poly([[246, 236], [262, 246], [272, 268], [300, 300], [330, 900], [250, 900], [236, 280]], d); for (let n = 0; n < 16; n++) oval(-260 + RN[n + 20] * 480, 246 + RN[n + 50] * 50, 10, 2.6, 'rgba(80,54,34,.2)'); };
  /** 所多玛：城墙、城门、叠起来的房子，(x, y) 是城门脚下 */
  const city = (x, y, k, lit) => put(x, y, k, () => {
    if (lit > 0.02) glow(40, -60, 230, 0.4 * lit, '255,150,80'); const a = mix([205, 176, 134], [92, 66, 84], lit), b = mix([180, 150, 110], [70, 50, 72], lit), w = mix([84, 62, 50], [255, 206, 130], lit);
    box(-28, -76, 236, 30, b); for (const [u, v, W, H] of [[-30, -84, 44, 50], [16, -104, 50, 70], [70, -92, 44, 60], [116, -112, 46, 78], [164, -86, 44, 56], [-8, -124, 34, 50], [92, -132, 34, 50]]) { box(u, v, W, H, v < -120 ? b : a); box(u - 3, v - 4, W + 6, 6, b, 1); box(u + 8, v + 14, 7, 9, w, 1); box(u + W - 17, v + 14, 7, 9, w, 1); }
    box(-62, -52, 280, 54, b); for (let n = 0; n < 18; n++) box(-62 + n * 16, -59, 9, 8, b); for (const u of [-70, -22, 40, 204]) { box(u, -78, 26, 80, a); for (const q of [0, 9, 18]) box(u + q, -85, 6, 8, a); } box(4, -44, 36, 46, w, 3); if (lit > 0.02) glow(22, -16, 70, 0.6 * lit);
  });

  return {
    /** 从埃及回来的长队 */
    march({ now, p }) {
      const v = cam(p, now), W = 1100, X = (x, d) => ((((x - now * 24 * d) % W) + W) % W) - 380; sky('day', v, now, { sun: [320, 40, 18], hills: ['#c7a98c', '#bb9468'] });
      lens(v, 0.7, () => { for (const [x, k] of [[60, 0.6], [420, 0.8], [760, 0.5], [980, 0.7]]) bush(X(x, 0.4), 216, k, '#93935c'); });
      lens(v, 1, () => { flat(216, '#d3aa72'); poly([[-1600, 238], [2000, 238], [2000, 264], [-1600, 264]], '#e4c390'); for (let n = 0; n < 16; n++) { const x = X(n * 70, 1); if (n % 3) oval(x, 272 + (n % 4) * 9, 12, 3, '#b98f5c'); else rock(x, 230, 0.5); }
        for (const [x, k] of [[700, 0.94], [592, 1], [484, 0.96], [372, 1.02]]) camel(x, 242, k, now + x, { load: 1, go: 1 }); person('herd2', 316, 246, { step: now * 5.4 + 1 });
        const st = now * 5; abram(238, 247, { step: st }); person('sarah', 192, 247, { step: st + 1.5, h1: [12, -44] }); donkey(120, 246, 1, now, { load: 1, go: 1 });
        for (const [x, y] of [[84, 240], [60, 252], [34, 242], [14, 254]]) sheep(x, y, 0.8, now * 2 + x, WHITE);
        person('lot', -40, 247, { step: st + 2.4, h1: [20, -50] }); limb([[-20, 172], [-20, 249]], '#8a5a34', 3); for (let n = 0; n < 13; n++) sheep(-84 - n * 27, 240 + (n % 3) * 7, 0.8, now * 2 + n, BROWN); person('lherd', -160, 238, { step: st + 1, k: 0.95 }); person('lherd2', -320, 240, { step: st + 3, k: 0.95 });
        dust(256, now, 0.2, '248,222,172'); });
    },
    /** 一站一站：夜里帐篷亮着，天亮帐篷收下去，人又上路 */
    stop({ s, now, p }) {
      const v = cam(p, now), d = ramp(s, 3.2, 5.2), down = 1 - ramp(s, 4.8, 6.4), up = ramp(s, 0, 0.9); sky('night', v, now, { sun: [310, 44, 13], hills: ['#2c3160', '#232650'] }); fade(d, () => sky('dawn', v, now, { sun: [320, 146, 18], hills: ['#a87f8c', '#946a72'] }));
      lens(v, 1, () => { flat(220, mix([52, 50, 84], [196, 150, 110], d)); for (let n = 0; n < 12; n++) rock(-260 + n * 78, 232 + (n % 2) * 54, 0.4 + RN[n] * 0.3, mix([84, 82, 116], [160, 130, 110], d), mix([66, 64, 98], [130, 100, 86], d));
        for (const [x, k] of [[16, 0.8], [330, 0.85], [174, 1.05]]) pitch(x, 238, k, up * down, 1 - d); if (d > 0.9 && down < 0.4) for (const x of [16, 330, 174]) { oval(x + 14, 236, 26, 7, '#4a3a40'); limb([[x - 10, 232], [x + 40, 232]], '#b98d5a', 2.4); }
        const go = s > 6 ? now * 5.4 : null, x = 250 + ramp(s, 6, 9) * 40; fade(cl(d * 2 - 0.6), () => abram(x, 246, { step: go })); if (d < 0.5) { S.blaze(262, 246, 22, 24, now, 1 - d * 2); } });
    },
    /** 旧坛所在的山坡。左边远处是伯特利，右边远处是艾 */
    hill({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [96, 44, 18], hills: ['#b0a294', '#a59078'] });
      lens(v, 0.6, () => { ridge(204, 14, '#b89a70', 0.01, 1); for (const [x, y, k] of [[-46, 198, 0.4], [-24, 194, 0.46], [2, 197, 0.38], [22, 200, 0.34]]) house(x, y, k); for (const [x, y, k] of [[404, 199, 0.36], [424, 196, 0.42], [446, 200, 0.34]]) house(x, y, k, 0, '#c9ad88', '#a88c66'); });
      lens(v, 1, () => { poly([[-1500, 900], [-1500, 236], [-200, 226], [120, 216], [330, 218], [560, 230], [1900, 240], [1900, 900]], '#c9ab72'); tufts(236, 40, '#a59a52'); const c = p.crowd;
        if (p.home > 0.02) { pitch(c > 0.5 ? 60 : 104, 236, 1, p.home); }
        if (c > 0.02) { for (const [x, y, k] of [[-120, 230, 0.8], [-36, 222, 0.7]]) pitch(x, y, k, c); for (const [x, y, k] of [[330, 224, 0.72], [410, 230, 0.86], [500, 224, 0.74], [574, 236, 0.9]]) pitch(x, y, k, c, 0, ...LOTS); flock(20, 250, 15, WHITE, now, { w: 130, h: 34, k: 0.72 }); flock(420, 250, 17, BROWN, now, { w: 140, h: 34, k: 0.72, face: -1, o: 120 }); person('herd', 116, 246, { h1: [18, -50], k: 0.92 }); person('lherd', 320, 252, { face: -1, h1: [18, -50], k: 0.92 }); person('sarah', 146, 240, { k: 0.9, h1: [18, -40] }); jar(166, 240, 0.7); person('lot', 372, 242, { k: 0.95, face: -1 }); }
        pile(258, 238, 1, p.fix); const kn = p.kneel, busy = kn > 0.4;
        if (c < 0.5) { const u = (Math.sin(now * 1.7) + 1) / 2; abram(206, 240, { cane: busy || p.pray > 0.3 ? 0 : 1, sit: kn, seat: 17, lean: 0.36 * kn - 0.04 * p.pray, nod: 0.18 * kn - 0.12 * p.pray + 0.06, ...(busy ? { h1: [lerp(34, 38, u), lerp(-24, -40, u)], h2: [32, -26] } : p.pray > 0.3 ? { h1: [lerp(10, 23, p.pray), lerp(-46, -98, p.pray)], h2: [lerp(6, 15, p.pray), lerp(-46, -100, p.pray)] } : {}) }); } });
    },
    get hillFull() { return this.hill; },
    /** 草一天比一天短：太阳过去一趟又一趟 */
    grass({ s, now, p }) {
      const v = cam(p, now), u = cl(s / 7), q = (u * 3) % 1; S.wash(['#5a9ac8', '#b5d3d0', '#f3e3b8']); lens(v, 0.14, () => { const x = -40 + q * 480, y = 120 - Math.sin(Math.PI * q) * 90; glow(x, y, 110, 0.6, '255,226,160'); oval(x, y, 16, 16, '#ffeebd'); }); lens(v, 0.4, () => ridge(196, 18, '#b89a78', 0.013, 2));
      lens(v, 1, () => { flat(214, mix([150, 160, 84], [206, 170, 110], u)); sheep(110, 246, 2, now, WHITE, 1, 1); sheep(312, 250, 2, now + 2, BROWN, -1, 1); sheep(20, 236, 1.5, now + 1, WHITE, 1, 1); sheep(398, 238, 1.5, now + 3, BROWN, -1, 1);
        for (let n = 0; n < 150; n++) { const x = -420 + n * 8.4, y = 254 + (n % 5) * 8, h = lerp(30, 5, cl(u * 1.15 - RN[n] * 0.15)) * (0.8 + RN[n + 50] * 0.4), w = Math.sin(now * 1.4 + n) * h * 0.1; limb([[x, y], [x + w, y - h]], mix([98, 138, 66], [186, 156, 84], u + RN[n] * 0.2 - 0.1), 2.6); } });
    },
    /** 天没亮的井边 */
    well({ now, p }) {
      const v = cam(p, now), f = p.fight; sky('dawn', v, now, { sun: null, hills: ['#7d6484', '#6d5470'] });
      lens(v, 1, () => { flat(216, '#a8825f'); for (const x of [-60, 20]) pitch(x, 220, 0.55, 1); for (const x of [420, 500]) pitch(x, 220, 0.55, 1, 0, ...LOTS); flock(44, 226, 11, WHITE, now * (1 + f), { w: 92, h: 14, graze: 0 }); flock(372, 226, 11, BROWN, now * (1 + f), { w: 92, h: 14, face: -1, graze: 0, o: 130 }); const j = Math.sin(now * 5) * 2.4 * f;
        person('herd2', 92, 238, { h1: [22, -64 - j], lean: 0.05 }); person('lherd2', 330, 238, { face: -1, h1: [22, -66 + j], lean: 0.05 });
        const a = [142 + 30, 240 - lerp(50, 62, f)], b = [274 - 30, 240 - lerp(50, 62, f)]; const st = (h, tip) => limb([[h[0] - (tip[0] - h[0]) * 0.5, h[1] - (tip[1] - h[1]) * 0.5], tip], '#7a4f34', 3.4);
        well(207, 244, 1.15); person('herd', 142, 242, { lean: 0.12 * f, h1: [30, a[1] - 242] }); person('lherd', 274, 242, { face: -1, lean: 0.12 * f, h1: [30, b[1] - 242] });
        st(a, [lerp(a[0] + 2, 218, f), lerp(148, 176 + j, f)]); st(b, [lerp(b[0] - 2, 198, f), lerp(148, 174 - j, f)]); for (const [x, y] of [a, b]) oval(x, y, 4.2, 4.2, '#9a623f'); jar(176, 250, 0.7); sheep(118, 256, 0.95, now * 2, WHITE); sheep(300, 258, 0.95, now * 2, BROWN, -1); dust(252, now, 0.12 + 0.12 * f); });
    },
    /** 帐篷里面：门口透进来早上的光，外面是牧人的影子 */
    tentin({ now, p }) {
      const v = cam(p, now); S.wash(['#2f2430', '#4a3640']); lens(v, 0.85, () => { for (let n = 0; n < 9; n++) limb([[-300 + n * 120, -60], [-330 + n * 126, 240]], 'rgba(216,190,150,.12)', 6); poly([[282, 230], [296, 84], [344, 66], [398, 84], [416, 230]], '#f0b98a'); glow(340, 160, 170, 0.55, '255,206,150'); const j = Math.sin(now * 4) * 3; for (const [x, f] of [[322, 1], [378, -1]]) { put(x, 214, 0.62, () => { limb([[0, -46], [0, -72]], '#6d4a50', 17); limb([[-5, -44], [-7, 0]], '#6d4a50', 8); limb([[5, -44], [7, 0]], '#6d4a50', 8); oval(2, -92, 10, 11, '#6d4a50'); limb([[4, -74], [22, -82 + j]], '#6d4a50', 7); limb([[14, -54], [38, -122 + j]], '#6d4a50', 4); }, 0, f); } });
      lens(v, 1, () => { flat(226, '#6b4a48'); poly([[60, 238], [262, 238], [290, 262], [34, 262]], '#a8483f'); for (let n = 0; n < 8; n++) limb([[74 + n * 26, 240], [50 + n * 32, 260]], '#e0b060', 1.8); limb([[270, -80], [270, 236]], '#8a6442', 6); person('sarah', 118, 250, { sit: 1, seat: 11, legs: 'cross', nod: 0.12 }); person('abraham', 188, 250, { sit: 1, seat: 11, legs: 'cross', nod: 0.34 + Math.sin(now * 0.9) * 0.03, h1: [17, -20] }); jar(62, 246, 0.95); });
    },
    /** 旁边山头上看着的当地人；下面是井和两群羊 */
    watch({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [60, 40, 18], hills: ['#b0a294', '#a59078'] });
      lens(v, 0.7, () => { flat(204, '#cbb07c'); for (const [x, y] of [[20, 216], [56, 212], [90, 218]]) tent(x, y, 0.32); for (const [x, y] of [[196, 214], [230, 219], [262, 213]]) tent(x, y, 0.32, 0, ...LOTS); well(146, 226, 0.34); for (let n = 0; n < 13; n++) { sheep(66 + RN[n] * 70, 222 + RN[n + 9] * 14, 0.28, now, WHITE); sheep(156 + RN[n + 20] * 74, 222 + RN[n + 30] * 14, 0.28, now, BROWN, -1); } for (const [w, x, f] of [['herd', 134, 1], ['herd2', 124, 1], ['lherd', 158, -1], ['lherd2', 169, -1]]) person(w, x, 228, { k: 0.26, face: f, h1: [26, -66 + Math.sin(now * 5 + x) * 6] }); });
      lens(v, 1, () => { poly([[-1500, 900], [-1500, 330], [120, 300], [214, 262], [280, 246], [420, 238], [1900, 226], [1900, 900]], '#8f7350'); rock(238, 262, 0.9); person('man2', 292, 252, { face: -1, h1: [16, -48], nod: 0.06 }); limb([[276, 168], [276, 254]], '#6b4530', 3); person('elder', 338, 250, { face: -1, h1: [26, -74], nod: 0.05 }); person('woman2', 384, 252, { face: -1, nod: 0.1 }); bush(430, 246, 1); });
    },
    /** 山顶：左边是来路，右边是东方 */
    top({ s, now, p, B }) {
      const v = cam(p, now); sky('day', v, now, { sun: [70, 50, 18], hills: ['#b7a190', '#ae9475'], y: 196 }); vista(v, now);
      lens(v, 0.7, () => { poly([[-1500, 900], [-1500, 170], [-240, 176], [-120, 158], [-20, 190], [70, 184], [150, 216], [220, 240], [240, 900]], '#b79566'); for (let n = 0; n < 18; n++) { const x = -330 + n * 26; rock(x, 214 + RN[n] * 16, 0.34, '#a68a66', '#8d7250'); if (n % 3 === 0) oval(x + 9, 206 + RN[n + 9] * 20, 13, 3, '#d3bf6a'); } });
      lens(v, 1, () => { ledge(); tufts(244, 24, '#9c8a48', 30, 6, 225); const w = p.climb, st = w < 0.96 && B.p.climb > 0 && s < 3.2 ? now * 5.4 : null, ax = lerp(40, 214, w), lx = lerp(-34, 136, w);
        const pt = p.point, pk = p.pick, bk = p.back > 0.5; const hand = [lerp(14, 38, pt), lerp(-46, -94, pt)];
        const af = w < 0.96 || pt > 0.15 ? 1 : p.rest > 0.4 ? 1 : -1;
        person('lot', lx, 242, { step: st === null ? null : st + 1.6, face: bk ? -1 : 1, nod: lerp(0.42, -0.04, p.up), h1: pk > 0.05 ? [lerp(10, 38, pk), lerp(-44, -92, pk)] : [10, -44] });
        abram(ax, 242, { step: st, face: af, h2: pt > 0.05 ? hand : undefined, nod: 0.03 + 0.2 * p.rest, lean: 0.05 }); });
    },
    get topLate() { return this.top; },
    /** 约旦河的平原 */
    plain({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [310, 34, 18], hills: ['#a893a8', '#9b86a0'], y: 170 });
      lens(v, 1, () => { flat(168, '#86b268'); for (const [x, y, w, h, c] of [[-160, 176, 170, 13, '#a3c674'], [40, 180, 120, 11, '#d6c267'], [300, 178, 180, 13, '#9cc06e'], [-120, 200, 150, 20, '#d6c267'], [270, 200, 170, 20, '#6f9f5c'], [420, 230, 220, 34, '#a3c674'], [-260, 236, 230, 40, '#79a861']]) poly([[x, y], [x + w, y - 2], [x + w + h, y + h], [x - h * 0.4, y + h]], c);
        g.beginPath(); g.moveTo(258, 170); g.bezierCurveTo(200, 178, 320, 186, 236, 196); g.bezierCurveTo(150, 208, 270, 218, 190, 238); g.bezierCurveTo(140, 254, 120, 280, 90, 420); g.lineTo(260, 420); g.bezierCurveTo(236, 300, 230, 268, 256, 242); g.bezierCurveTo(316, 214, 214, 208, 280, 196); g.bezierCurveTo(350, 184, 226, 178, 268, 170); g.closePath(); g.fillStyle = '#5fa3bd'; g.fill(); for (let n = 0; n < 16; n++) { const y = 216 + n * 6, x = 210 + Math.sin(n * 2.1) * 14 + Math.sin(now + n) * 3; limb([[x - 7, y], [x + 8, y]], 'rgba(232,246,244,.6)', 1.6); }
        for (const [x, y, k] of [[20, 188, 0.34], [34, 186, 0.4], [50, 189, 0.32], [368, 184, 0.34], [384, 182, 0.4], [400, 185, 0.34]]) house(x, y, k); for (const [x, y, k] of [[140, 200, 0.4], [156, 204, 0.44], [318, 204, 0.44], [336, 212, 0.5], [70, 232, 0.8], [300, 246, 0.86], [330, 256, 0.96], [-40, 240, 0.9]]) palm(x, y, k, now); for (let n = 0; n < 16; n++) bush(-200 + n * 46, 206 + RN[n] * 8, 0.36, '#5b8a55');
        fade(p.flock, () => { for (const [x, y, c] of [[98, 246, 1], [126, 256, 1], [70, 258, 1], [150, 246, 1], [108, 270, 1], [44, 248, 1]]) sheep(x, y, 0.85, now + x, BROWN, c, x > 95 ? 1 : 0.7); person('lherd2', 18, 252, { h1: [20, -50], k: 0.95 }); limb([[37, 176], [37, 254]], '#7a4f34', 3); }); for (let n = 0; n < 4; n++) { const x = ((now * 16 + n * 120) % 700) - 150, y = 60 + n * 14 + Math.sin(now * 2 + n) * 4, w = Math.sin(now * 7 + n) * 3; limb([[x - 7, y - w], [x, y], [x + 7, y - w]], '#5d6a78', 1.6); } });
    },
    /** 他记得的埃及：水渠、麦田 */
    egypt({ now, p }) {
      const v = cam(p, now); S.wash(['#e2a86a', '#f3cf90', '#fbe9bd']); lens(v, 0.25, () => { glow(300, 70, 130, 0.7, '255,244,206'); oval(300, 70, 18, 18, '#fff4d0'); for (const [x, w, h] of [[60, 74, 58], [140, 52, 40]]) { poly([[x - w, 196], [x, 196 - h], [x + w, 196]], '#dcae70'); poly([[x, 196 - h], [x + w, 196], [x + w * 0.3, 196]], '#c4935a'); } });
      lens(v, 1, () => { flat(196, '#c9a14e'); wheat(-460, 900, 214, 22, now); flat(218, '#7f9a52'); poly([[-1600, 224], [2000, 224], [2000, 246], [-1600, 246]], '#6fb0c0'); for (let n = 0; n < 22; n++) { const x = -260 + ((n * 47 + now * 14) % 960); limb([[x, 229 + (n % 3) * 6], [x + 14, 229 + (n % 3) * 6]], '#c5e6e4', 1.6); } for (const [x, k] of [[52, 1.15], [340, 1.25], [384, 1], [-70, 1.1]]) palm(x, 224, k, now); flat(246, '#8a7440'); wheat(-460, 900, 300, 30, now + 1); person('lot', 186, 256, { nod: 0.1, h1: [18, -46] }); for (const x of [128, 100, 76]) sheep(x, 258, 0.85, now + x, BROWN, 1, 1); });
    },
    /** 两群羊分开 */
    split({ s, now, p }) {
      const v = cam(p, now), u = p.u; sky('dawn', v, now, { sun: [300, 130, 18], hills: ['#a88a94', '#977a7c'] });
      lens(v, 1, () => { flat(218, '#c2a068'); tufts(238, 26, '#a5964e', 60); pitch(-10, 228, 0.9, 1); pitch(-110, 224, 0.75, 1); const dn = 1 - ramp(s, 0.6, 3); for (const [x, y, k] of [[330, 226, 0.85], [430, 230, 0.9]]) { pitch(x, y, k, dn, 0, ...LOTS); if (dn < 0.4) { oval(x, y - 6, 26, 8, '#7a5a3c'); limb([[x - 24, y - 12], [x + 26, y - 12]], '#b98d5a', 2.6); } } person('lherd2', 376, 236, { face: -1, lean: 0.4, h1: [34, -36] });
        for (let n = 0; n < 11; n++) { const y = 240 + RN[n + 200] * 34, a = 200 + (RN[n + 220] - 0.5) * 200, sp = now * 3; sheep(lerp(a, 34 + n * 14, u), y, 0.8, sp + n, WHITE, -1); sheep(lerp(a + 14, 268 + n * 17, u), 240 + RN[n + 240] * 34, 0.8, sp + n, BROWN, 1); }
        person('herd', 96, 252, { face: 1, h1: [24, -56] }); limb([[120, 160], [120, 254]], '#7a4f34', 3);
        const w = ramp(s, 2.6, 7.4), x = lerp(286, 186, w); person('herd2', x, 262, { face: -1, step: w > 0 && w < 1 ? now * 5.4 : null, h1: [19, -54], h2: [24, -48] }); if (p.lamb > 0.02) { put(x - 14, 262 - 46, 0.62, () => sheep(0, 0, 1, now, '#fffaf0', -1)); limb([[x - 6, 262 - 50], [x - 20, 262 - 47]], '#94603d', 6); oval(x - 21, 262 - 47, 4, 4, '#94603d'); } dust(270, now, 0.15); });
    },
    /** 亚伯兰看着罗得的队伍下山 */
    leave({ now, p }) {
      const v = cam(p, now), f = p.far; sky('dusk', v, now, { sun: [40, 120, 18], hills: ['#8a6480', '#7a566e'], y: 190 }); vista(v, now, 0.75);
      lens(v, 1, () => { poly([[180, 900], [200, 232], [320, 222], [480, 212], [1900, 206], [1900, 900]], '#9a7560'); poly([[214, 262], [280, 234], [400, 219], [520, 210], [524, 212], [410, 226], [300, 246], [260, 272]], '#c79a78');
        const at = (t) => { const q = Math.pow(cl(t), 0.8); return [lerp(262, 510, q), lerp(252, 212, Math.pow(q, 0.6)), lerp(0.56, 0.05, q)]; }; const go = now * 5; dust(lerp(246, 214, f), now, 0.16 * (1 - ramp(f, 0.4, 0.7)), '248,206,160');
        for (let n = 11; n >= 0; n--) { const t = f * 1.02 - n * 0.022 * (1 - f * 0.5) + 0.12, [x, y, k] = at(t); if (n === 0) person('lot', x, y, { k, step: go }); else if (n % 5 === 2) donkey(x, y, k, now, { load: 1, go: 1 }); else if (n % 5 === 4) person('lherd', x, y, { k, step: go + n }); else sheep(x, y + (n % 3) * 4 * k, k * 0.85, now * 2 + n, BROWN); }
        if (f > 0.5) { const [x, y] = at(f); for (let n = 0; n < 6; n++) oval(x - n * 11, y - 3 + (n % 2) * 2, 13, 3.4, `rgba(248,214,170,${0.4 * ramp(f, 0.5, 0.9)})`); }
        ledge('#a87f5a', '#8a6446'); pile(58, 240, 0.95, 1); abram(122, 243, { nod: 0.05 }); });
    },
    /** 帐篷一次一次挪，挪到所多玛城外 */
    sodom({ now, p }) {
      const v = cam(p, now), n1 = p.night, m = p.m; sky('dusk', v, now, { sun: [70, 70, 16], hills: ['#8a6480', '#6d4d6c'] }); fade(n1, () => sky('night', v, now, { sun: [70, 70, 14], hills: ['#2c3160', '#232650'] }));
      lens(v, 1, () => { flat(216, mix([140, 134, 84], [44, 48, 74], n1)); for (let n = 0; n < 18; n++) bush(-420 + n * 52, 222 + RN[n] * 5, 0.4, mix([92, 122, 78], [44, 62, 80], n1)); for (const [x, k] of [[-190, 0.9], [-20, 0.8], [172, 0.9]]) palm(x, 226, k, now); for (const [x, k] of [[-150, 0.5], [-128, 0.56], [-104, 0.48]]) house(x, 218, k, n1); city(380, 236, 1, n1);
        const X = [-60, 70, 200]; X.forEach((x, i) => { const u = cl(1 - Math.abs(m - i) * 2.2); pitch(x, 244, 0.86, u, Math.max(n1, 0.2) * u, ...LOTS); if (m > i + 0.45) oval(x, 246, 40, 5, 'rgba(255,230,180,.12)'); });
        const x = lerp(-60, 200, m / 2), mv = m > 0.05 && m < 1.95; person('lot', x + 82, 250, { step: mv ? now * 5.4 : null, h1: [18, -48], nod: 0.02 }); for (let n = 0; n < 5; n++) sheep(x - 74 - n * 20, 250 + (n % 2) * 7, 0.72, now + n, mix([169, 124, 80], [98, 80, 96], n1), 1, mv ? 0 : 0.8);
        // 城门口的人影
        fade(cl(n1 * 1.4 - 0.4), () => { for (const [q, k, f] of [[384, 0.5, 1], [402, 0.54, -1], [424, 0.5, -1]]) put(q, 240, k, () => { poly([[-12, 0], [-8, -74], [8, -74], [12, 0]], '#2a1a2a'); oval(1, -88, 10, 12, '#2a1a2a'); limb([[4, -66], [22, -50]], '#2a1a2a', 8); }, 0, f); }); });
    },
    /** 山坡空了；耶和华对亚伯兰说话 */
    hear({ now, p }) {
      const v = cam(p, now), st = p.stand; sky('dusk', v, now, { sun: [60, 126, 18], hills: ['#8a6480', '#75566c'], y: 192 }); vista(v, now, 0.8);
      lens(v, 1, () => { poly([[-1500, 900], [-1500, 236], [-200, 228], [120, 220], [330, 222], [400, 236], [470, 262], [560, 300], [640, 900]], '#a5805a'); tufts(240, 30, '#8f8248', 90, 6, 380);
        tent(20, 236, 0.95, 0.75); for (const [x, y] of [[300, 240], [356, 250], [262, 262], [386, 262]]) { oval(x, y, 34, 6.5, '#c9b07a'); for (const q of [-36, 36]) limb([[x + q, y + 1], [x + q + 2, y - 6]], '#7a5a3c', 2.4); }
        above(206, 214, p.light, now); rock(188, 246, 1.05, '#9a8470', '#7f6a58');
        dust(256, now * 2, 0.22, '244,206,150'); const sp = p.stoop, hx = lerp(22, 30, sp), hy = lerp(-52, -50, sp), fb = p.back > 0.5 ? -1 : 1;
        if (st < 0.5) { limb([[230, 160], [230, 248]], '#7a4f34', 3); person('abraham', 200, 246, { sit: 1, seat: 24, lean: 0.1, nod: lerp(0.36, -0.22, p.light), h1: [30, -44] }); } else { abram(206, 246, { cane: sp > 0.05 || p.back > 0.05 ? 0 : 1, face: fb, lean: 0.12 * sp, nod: lerp(-0.18, 0.24, Math.max(sp, p.back)), ...(sp > 0.05 || p.back > 0.05 ? { h1: [lerp(16, hx, sp), lerp(-44, hy, sp)], h2: [lerp(10, 25, sp), lerp(-42, -46, sp)] } : {}) }); }
        if (p.let > 0.02) for (let n = 0; n < 60; n++) { const u = (((RN[n] + now * (0.16 + RN[n + 30] * 0.12)) % 1) + 1) % 1, x = -10 + u * 480, y = 252 - RN[n + 60] * 74 * Math.sin(u * 3) + Math.sin(now * 2 + n) * 3; oval(x, y, 1.3 + RN[n + 90] * 0.9, 1.2, `rgba(246,212,150,${p.let * Math.sin(u * Math.PI)})`); } });
    },
    get hearLate() { return this.hear; },
    /** 转一圈：北边的山、南边的旱地、西边的海、东边的绿 */
    round({ s, now, p }) {
      const v = cam(p, now), u = [ramp(s, 1.6, 2.9), ramp(s, 3.9, 5.2), ramp(s, 6.2, 7.5)], pan = u[0] + u[1] + u[2]; S.wash(['#54407a', '#a8688a', '#ee9c72', '#f8d08e']);
      const at = (i, f) => { const X = (i - pan) * 620; if (Math.abs(X) < 980) { g.save(); g.translate(X, 0); f(); g.restore(); } };
      lens(v, 0.5, () => {
        at(2, () => { glow(200, 150, 170, 0.7, '255,226,160'); oval(200, 158, 22, 22, '#ffeebd'); box(-160, 178, 720, 60, '#7f8fae'); limb([[-160, 178], [560, 178]], '#ffdca4', 2.4); for (let n = 0; n < 12; n++) { const w = 26 - n * 1.6; limb([[200 - w + Math.sin(now + n) * 4, 181 + n * 2], [200 + w, 181 + n * 2]], '#ffe6b4', 1.6); } });
        at(0, () => { for (const [x, w, h, c] of [[60, 170, 76, '#6f5c8e'], [330, 180, 84, '#6a5789'], [200, 190, 116, '#7f6a9c']]) poly([[x - w, 230], [x - w * 0.45, 200 - h * 0.45], [x, 200 - h], [x + w * 0.5, 200 - h * 0.4], [x + w, 230]], c); poly([[164, 110], [200, 84], [240, 108], [222, 114], [206, 104], [188, 118]], '#fbeee4'); for (const [x, h] of [[-20, 30], [110, 40], [280, 42], [430, 30]]) poly([[x - 110, 236], [x, 214 - h], [x + 110, 236]], '#58487a'); });
        at(1, () => { for (const [x, w, h] of [[0, 180, 26], [220, 210, 34], [430, 180, 24]]) { g.beginPath(); g.moveTo(x - w, 232); g.quadraticCurveTo(x, 232 - h * 2, x + w, 232); g.closePath(); g.fillStyle = h > 30 ? '#dca56c' : '#cf9660'; g.fill(); } for (const x of [70, 150, 318]) for (const q of [-9, -4, 1, 6]) limb([[x, 224], [x + q, 214 - (6 - Math.abs(q + 1)) * 0.8]], '#8a6a4c', 1.8); });
        at(3, () => { ridge(188, 26, '#7d6290', 0.012, 2); poly([[-120, 202], [40, 190], [380, 188], [560, 202], [620, 250], [-180, 250]], '#86ad66'); g.beginPath(); g.moveTo(250, 189); g.bezierCurveTo(180, 196, 300, 203, 200, 210); g.bezierCurveTo(130, 216, 230, 222, 160, 236); g.strokeStyle = '#ffd9a8'; g.lineWidth = 5; g.stroke(); for (let n = 0; n < 24; n++) oval(-60 + RN[n + 300] * 540, 198 + RN[n + 340] * 26, 6, 3.4, '#5d8858'); });
      });
      lens(v, 1, () => { poly([[-1500, 900], [-1500, 236], [40, 236], [120, 230], [280, 230], [360, 236], [1900, 236], [1900, 900]], '#8f6a50'); above(200, 214, 0.6, now); const t = [s > 2.2, s > 4.5, s > 6.8]; abram(200, 246, { face: t[2] ? 1 : t[1] ? -1 : t[0] ? 1 : -1, nod: -0.06 }); });
    },
    /** 帐篷里，撒莱一个人点灯 */
    lamp({ now, p }) {
      const v = cam(p, now); S.wash(['#2a2036', '#46323e']); lens(v, 0.85, () => { for (let n = 0; n < 9; n++) limb([[-300 + n * 120, -60], [-330 + n * 126, 240]], 'rgba(216,190,150,.12)', 6); poly([[300, 230], [312, 90], [354, 72], [402, 90], [418, 230]], '#8a4f6a'); oval(360, 120, 2, 2, '#ffe9c0'); });
      lens(v, 1, () => { flat(226, '#5f4346'); poly([[20, 238], [262, 238], [290, 264], [-8, 264]], '#94433f'); for (let n = 0; n < 9; n++) limb([[36 + n * 27, 240], [10 + n * 34, 262]], '#d8a858', 1.8); limb([[282, -80], [282, 236]], '#8a6442', 6); oil(196, 250, 1.3, now); glow(190, 220, 150, 0.4); person('sarah', 146, 251, { sit: 1, seat: 12, lean: 0.24, nod: 0.2, h1: [40, -20], h2: [34, -18] }); for (const x of [66, 236]) { box(x - 26, 243, 52, 9, '#d9c49a', 4); box(x - 26, 238, 16, 8, '#efe3c6', 4); } jar(14, 246, 0.9); });
    },
    /** 把这地走一遍：山、旱地、田，一路换 */
    walk({ s, now, p }) {
      const v = cam(p, now), u = cl(s / 9), W = 1200, X = (x, d) => ((((x - now * 34 * d) % W) + W) % W) - 400; const day = ramp(u, 0.35, 0.6); sky('dawn', v, now, { sun: [320, 120, 18], hills: ['#a88a94', '#977a7c'] }); fade(day, () => sky('day', v, now, { sun: [300, 40, 18], hills: ['#b0a294', '#a59078'] }));
      lens(v, 0.7, () => { ridge(214, 12, mix([160, 130, 96], [168, 152, 96], u), 0.012, now * 0.12); for (const [x, k] of [[80, 0.8], [420, 0.7], [760, 0.9], [1040, 0.7]]) tree(X(x, 0.5), 216, k * 0.7, '#6f8a4a', '#5a743c'); });
      lens(v, 1, () => { const Y = (x) => 236 + Math.sin(x * 0.012 + now * 0.4) * 8, q = [[-1500, 900]]; for (let x = -1500; x <= 1900; x += 20) q.push([x, Y(x)]); q.push([1900, 900]); poly(q, mix([190, 144, 100], [196, 170, 104], u)); for (let n = 0; n < 9; n++) { const x = X(n * 130, 1); if (n % 2) rock(x, Y(x) + 24, 0.5); else for (const d of [-4, 0, 4]) limb([[x, Y(x) + 16], [x + d, Y(x) + 6]], '#8f8a48', 2); }
        abram(226, Y(226) + 5, { step: now * 5.2, nod: 0.24, lean: 0.06 }); person('sarah', 176, Y(176) + 5, { step: now * 5.2 + 1.5, h1: [14, -46] }); donkey(108, Y(108) + 5, 0.95, now, { load: 1, go: 1 }); for (const x of [56, 34, 8, -16, -42, -66]) sheep(x, Y(x) + 7, 0.8, now * 2 + x, WHITE); person('herd', -100, Y(-100) + 5, { step: now * 5.2 + 3 }); });
    },
    /** 幔利的橡树 */
    oaks({ now, p }) {
      const v = cam(p, now), n1 = p.night; sky('day', v, now, { sun: [80, 60, 18], hills: ['#b0a294', '#a59078'] }); fade(cl(n1 * 1.7), () => sky('dusk', v, now, { sun: [60, 146, 18], hills: ['#80587a', '#6a4866'] }));
      lens(v, 1, () => { flat(222, mix([184, 166, 100], [112, 84, 82], n1 * 1.5)); tufts(240, 30, mix([146, 150, 78], [90, 84, 76], n1 * 1.5), 10); const a = mix([90, 132, 74], [66, 74, 84], n1 * 1.5), b = mix([70, 110, 62], [50, 58, 74], n1 * 1.5); tree(-90, 232, 1.9, a, b); tree(420, 230, 1.8, a, b); tree(70, 236, 2.3, a, b); tent(140, 242, 1.02, n1); jar(216, 244, 0.7); flock(-60, 250, 6, WHITE, now, { w: 70, h: 20, k: 0.74 });
        const kn = p.kneel, busy = kn > 0.4, u = (Math.sin(now * 1.7) + 1) / 2, e = p.east; pile(300, 246, 0.95, p.fix); abram(lerp(250, 348, e), 250, { cane: busy ? 0 : 1, step: e > 0.03 && e < 0.97 ? now * 5 : null, sit: kn, seat: 17, lean: 0.34 * kn, nod: 0.16 * kn - 0.02, ...(busy ? { h1: [lerp(34, 37, u), lerp(-24, -42, u)], h2: [32, -26] } : {}) }); if (e < 0.1) person('sarah', 196, 246, { nod: 0.08, h1: [16, -42] }); });
    },
    /** 很远的东边，一个王看着这一头 */
    king({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [96, 60, 15], hills: ['#2c2f5c', '#24264c'] }); lens(v, 0.6, () => { flat(206, '#2b2a48'); for (const [n, w, h] of [[0, 150, 30], [1, 112, 28], [2, 76, 26], [3, 42, 24]]) { const y = 214 - [30, 58, 84, 108][n]; box(330 - w, y, w * 2, h, n % 2 ? '#4d4468' : '#433c60'); box(330 - w, y, w * 2, 3, '#6d608a'); } poly([[322, 106], [338, 106], [352, 214], [308, 214]], '#5d5278'); for (const [x, y] of [[230, 196], [276, 170], [392, 170], [432, 196]]) { glow(x, y, 26, 0.7, '255,170,90'); oval(x, y, 2.2, 3.4, '#ffdf9a'); } });
      lens(v, 1, () => { box(120, 236, 1900, 700, '#54405c'); box(120, 230, 1900, 9, '#8a6a80'); box(-1600, 262, 1730, 700, '#2f2a48'); for (let n = 0; n < 9; n++) box(150 + n * 58, 248, 34, 4, 'rgba(255,220,170,.12)', 1); person('kedor', 186, 232, { face: -1, h1: [17, -46], nod: -0.03 }); person('soldier', 268, 232, { face: -1, h1: [14, -60] }); limb([[254, 116], [254, 232]], '#c9a26a', 3); poly([[250, 118], [254, 102], [258, 118]], '#d8d4dc'); glow(330, 176, 90, 0.7, '255,170,90'); limb([[330, 230], [330, 190]], '#8a6442', 5); S.blaze(330, 192, 16, 22, now); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
