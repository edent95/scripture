// 《创世记》第 20 章，「讲成故事」的写法：亚伯拉罕又说撒拉是妹妹；国王在梦里听见「你要死了」，天一亮把他叫来问个明白；最后，要靠这个说谎的老人替他祷告。
// 宫殿在右边，亚伯拉罕的帐篷在左边。上帝只有上面来的光。演员与布景在 bible-stage.js；p 里的 cx、cy、z 是镜头。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';

const CAMP = { cx: 200, cy: 150, z: 1.1, ask: 0, gone: 0 };
const HALL = { cx: 200, cy: 150, z: 1.1, tell: 0 };
const START = {
  south: { cx: 200, cy: 160, z: 1.1 },
  camp: CAMP, campGone: { ...CAMP, gone: 0.05 },
  egypt: { cx: 200, cy: 150, z: 1.1 },
  bed: { cx: 200, cy: 170, z: 1.3, wake: 0 }, bedWake: { cx: 200, cy: 170, z: 1.3, wake: 1 },
  dream: { cx: 200, cy: 150, z: 1.1, kneel: 0, hands: 0, bow: 0 },
  hall: HALL, hallAsk: HALL,
  leave: { cx: 200, cy: 150, z: 1.1 },
  yard: { cx: 200, cy: 150, z: 1.1, sarah: 0, silver: 0, back: 0 },
  women: { cx: 200, cy: 165, z: 1.2, joy: 0 }, womenJoy: { cx: 200, cy: 165, z: 1.2, joy: 1 },
  pray: { cx: 200, cy: 160, z: 1.1, kneel: 0 },
  night: { cx: 200, cy: 150, z: 1.1 },
};
export const BEATS = chain(START, [
  ['亚伯拉罕带着羊群和骆驼往南走', 'south', 7, { cx: 190, cy: 154, z: 0.92 }],
  ['他快一百岁了', 'south', 6, { cx: 214, cy: 158, z: 1.9 }],
  ['他们走到一座叫基拉耳的城', 'camp', 7, { cx: 296, cy: 146, z: 0.8 }],
  ['有人来问，那个女人是谁', 'camp', 6, { ask: 1, cx: 200, cy: 160, z: 1.35 }],
  ['她是我的妹妹。」亚伯拉罕说', 'camp', 6, { cx: 166, cy: 148, z: 2.2 }],
  ['这句话，他很多年前在埃及说过一次', 'egypt', 7, { cx: 200, cy: 146, z: 0.95 }],
  ['问到撒拉，她也照着说了', 'camp', 6, { cx: 96, cy: 156, z: 2.1 }],
  ['基拉耳的王叫亚比米勒', 'campGone', 7, { gone: 0.55, cx: 230, cy: 160, z: 1.15 }],
  ['那队人往城门去了', 'campGone', 7, { gone: 1, cx: 258, cy: 150, z: 1.12 }],
  ['夜里，亚比米勒睡着了', 'bed', 7, { cx: 200, cy: 160, z: 1.1 }],
  ['梦里，上帝对他说', 'dream', 7, { cx: 200, cy: 130, z: 0.85 }],
  ['这件事，他头一回听说', 'dream', 4, { cx: 196, cy: 146, z: 1.8 }],
  ['亚比米勒跪了下来', 'dream', 6, { kneel: 1, cx: 200, cy: 164, z: 1.3 }],
  ['他把两只手摊开', 'dream', 6, { hands: 1, cx: 222, cy: 176, z: 2.8 }],
  ['所以我也拦住了你', 'dream', 7, { cx: 200, cy: 120, z: 0.8 }],
  ['那个骗了他的人，是先知', 'dream', 5, { hands: 0, cx: 194, cy: 176, z: 2.2 }],
  ['你要是不送回去', 'dream', 6, { bow: 1, cx: 204, cy: 150, z: 1.05 }],
  ['亚比米勒睁开眼睛', 'bedWake', 7, { cx: 176, cy: 176, z: 1.8 }],
  ['清早，他把所有的臣仆都叫来', 'hall', 7, { tell: 1, cx: 200, cy: 146, z: 0.92 }],
  ['老人拄着杖走进来', 'hallAsk', 7, { cx: 130, cy: 156, z: 1.3 }],
  ['你对我们做了什么', 'hallAsk', 6, { cx: 280, cy: 142, z: 1.9 }],
  ['亚伯拉罕没有抬头', 'hallAsk', 5, { cx: 166, cy: 150, z: 2.4 }],
  ['亚比米勒从座位上站起来', 'hallAsk', 6, { tell: 1, cx: 226, cy: 154, z: 1.45 }],
  ['亚伯拉罕握紧了', 'hallAsk', 6, { cx: 190, cy: 204, z: 3 }],
  ['因为我心想，这地方的人', 'hallAsk', 6, { cx: 196, cy: 150, z: 1.8 }],
  ['亚比米勒看了看两边的臣仆', 'hallAsk', 7, { cx: 214, cy: 142, z: 0.85 }],
  ['亚伯拉罕又说，她也真的是他妹妹', 'hallAsk', 6, { cx: 220, cy: 156, z: 1.55 }],
  ['他说起很多年前', 'leave', 8, { cx: 210, cy: 150, z: 1.25 }],
  ['这句话，两个人带着', 'leave', 7, { cx: 250, cy: 130, z: 0.8 }],
  ['宫门开了。羊群，牛群', 'yard', 8, { cx: 190, cy: 150, z: 0.88 }],
  ['最后走出来的，是撒拉', 'yard', 6, { sarah: 1, cx: 300, cy: 152, z: 1.8 }],
  ['你看，我的地都在你面前', 'yard', 6, { cx: 170, cy: 148, z: 1.35 }],
  ['他又转过去对撒拉说', 'yard', 7, { silver: 1, cx: 246, cy: 180, z: 2.1 }],
  ['他说的是', 'yard', 5, { cx: 118, cy: 164, z: 2.4 }],
  ['在所有人面前你都是清白的了', 'yard', 6, { cx: 236, cy: 146, z: 1 }],
  ['撒拉说了什么，经文没有写', 'yard', 8, { back: 1, cx: 160, cy: 160, z: 1.7 }],
  ['还有一件事没有了结', 'women', 7, { cx: 200, cy: 160, z: 1.15 }],
  ['只有一个人能替他们求', 'pray', 6, { cx: 200, cy: 150, z: 1 }],
  ['亚伯拉罕放下杖，跪了下来', 'pray', 8, { kneel: 1, cx: 186, cy: 170, z: 1.7 }],
  ['上帝医好了亚比米勒', 'womenJoy', 7, { cx: 206, cy: 172, z: 1.55 }],
  ['他自己求了二十多年的那一个', 'night', 7, { cx: 180, cy: 146, z: 0.9 }],
  ['撒拉坐在帐篷门口，睡不着', 'night', 7, { cx: 196, cy: 190, z: 2.5 }],
  ['上帝说的是明年', 'night', 8, { cx: 226, cy: 158, z: 1.15 }],
]);

const F = FOLK;
/** 基拉耳王亚比米勒：靛紫袍子、棕胡子、金冠，和第 21 章同一个样子 */
const MORE = {
  abimelech: { ...F.ninevehking, skin: '#a26a44', beard: '#3a2a22', cloth: '#5a4a8a', top: '#5a4a8a', shade: '#43366c', sash: '#e0a040' },
  abimelechbed: { ...F.ninevehking, crown: 0, skin: '#a26a44', beard: '#3a2a22', cloth: '#eadfcb', top: '#eadfcb', shade: '#cbbda4', sash: '#5a4a8a' },
  abram: { ...F.abraham, hair: '#5a4636', beard: '#5a4636' }, sarai: { ...F.sarah, hair: '#3a2a22' },
  girl: { ...F.woman, cloth: '#c9a05a', top: '#c9a05a', shade: '#a58042', sash: '#8a3f5c', wrap: '#ecd9b0', band: '#a58042' },
  queen: { ...F.woman, cloth: '#3f7f86', top: '#3f7f86', shade: '#2f656b', sash: '#f0b451', wrap: '#a9d0cf', band: '#f0b451', edge: '#f4cf7d' },
};
const COURT = ['man', 'servant', 'man2', 'elder', 'soldier', 'brother2'];

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, house, bush, rock, jar, camel, sheep, oil, tent, palm, dust, ridge, stars, wash } = S;
  const shadow = (x, y, w = 16) => oval(x, y + 1, w, 3.2, 'rgba(40,24,34,.2)');
  const stick = (x, y, h = 62, c = '#7a4f34') => limb([[x, y - h], [x, y + 2]], c, 3.2);
  const marks = (x0, y0, w, h, n, c = 'rgba(70,44,34,.18)') => { for (let i = 0; i < n; i++) box(x0 + RN[i + 7] * w, y0 + RN[i + 77] * h, 22, 3, c, 1); };
  /** 跪着：上半身照常，下半身是膝盖在前、小腿收在后面的袍子。k 从 0 站到 1 跪 */
  const kneeler = (who, x, y, k, { face = 1, h1, h2, ...o } = {}) => {
    if (k < 0.3) return person(who, x, y, { face, h1, h2, ...o, lean: (o.lean ?? 0) + k * 0.5 });
    const c = { ...F, ...MORE }[who], d = 28 * ramp(k, 0.1, 1), top = -47 + d;
    put(x, y, 1, () => { oval(-29, -3, 6, 3.4, c.skin); poly([[-9, top - 2], [9, top - 2], [19, -7], [18, 0], [-27, 0], [-27, -7]], c.cloth); poly([[-9, top - 2], [-3, top - 2], [-8, -8], [-10, 0], [-27, 0], [-27, -7]], c.shade); limb([[-26, -0.6], [17, -0.6]], c.edge, 1.8); }, 0, face);
    g.save(); g.beginPath(); g.rect(x - 90, y - 160, 180, 160 + top + 3); g.rect(x + (face > 0 ? 12 : -90), y - 60, 78, 52); g.clip(); person(who, x, y + d, { face, h1: h1 && [h1[0], h1[1] - d], h2: h2 && [h2[0], h2[1] - d], ...o }); g.restore();
  };
  /** 牛，头朝左 */
  const ox = (x, y, k, now, c = '#a8704a', d = '#86563a') => put(x, y, k, () => { for (const [i, u] of [-22, -15, 15, 22].entries()) { const q = Math.sin(now * 4 + i * 1.8) * 5; limb([[u, -26], [u + q, -1]], i % 2 ? c : d, 6); } oval(0, -34, 32, 15, c); limb([[30, -40], [36, -18]], d, 3); poly([[-24, -44], [-40, -50], [-52, -36], [-46, -28], [-28, -28]], c); limb([[-40, -49], [-46, -60], [-40, -64]], '#efe2c4', 3); limb([[-35, -49], [-32, -60]], '#efe2c4', 3); oval(-51, -32, 5, 4, d); });
  /** 宫里的墙和柱子 */
  const palace = (v, day, c = day ? ['#b98a68', '#dcb48a'] : ['#2e2748', '#4a3a5c']) => { wash(c); lens(v, 0.85, () => { marks(-500, 30, 1500, 170, 50, day ? 'rgba(90,54,40,.14)' : 'rgba(10,6,30,.2)'); box(-1600, 26, 3600, 12, day ? '#8f4f4a' : '#33294c'); for (let n = -28; n < 40; n++) poly([[n * 40, 26], [n * 40 + 20, 14], [n * 40 + 40, 26]], day ? '#d9a24a' : '#5a4a5c'); }); };
  const pillar = (x, day) => { box(x - 11, 20, 22, 214, day ? '#a5503f' : '#4a3048', 2); box(x - 11, 20, 7, 214, day ? '#bf6a50' : '#5a3c56', 2); box(x - 18, 12, 36, 14, day ? '#e0b060' : '#6a5464', 3); box(x - 16, 226, 32, 12, day ? '#8f6a55' : '#3a2c48', 2); };

  return {
    /** 往南走，地往后退 */
    south({ now, p }) {
      const v = cam(p, now), W = 980, X = (x, d) => ((((x - now * 26 * d) % W) + W) % W) - 330; sky('day', v, now, { sun: [310, 34, 17], hills: ['#b3a08a', '#a08a70'] });
      lens(v, 0.7, () => { for (const [x, k] of [[80, 0.8], [430, 1], [760, 0.7]]) bush(X(x, 0.4), 218, k, '#8f8a5c'); });
      lens(v, 1, () => { flat(220, '#cba06c'); poly([[-1600, 236], [2000, 236], [2000, 262], [-1600, 262]], '#e2c08e'); for (let n = 0; n < 14; n++) { const x = X(n * 70, 1); n % 3 ? oval(x, 270 + (n % 4) * 9, 12, 2.8, '#b0855a') : rock(x, 232, 0.5); }
        const st = now * 5; camel(66, 246, 1, now, { load: 1, go: 1 }); person('sarah', 182, 246, { step: st + 1.4, k: 0.97, nod: 0.05 }); person('abraham', 240, 247, { step: st, lean: 0.08, h1: [22, -52] }); stick(262, 247); for (const [x, k] of [[-20, 0.9], [-60, 1], [-104, 0.9]]) sheep(x, 252, k, now); camel(330, 246, 0.96, now, { go: 1, load: 1, c: '#b98a58', d: '#96703f' }); dust(256, now, 0.18, '250,228,184'); });
    },
    /** 基拉耳城外的帐篷。右边远处是城 */
    camp({ s, now, p, B }) {
      const v = cam(p, now), G = B.set === 'campGone', u = p.gone, at = (q) => B.at.startsWith(q); sky(G ? 'dusk' : 'day', v, now, { sun: G ? [300, 120, 18] : [90, 34, 16], hills: G ? ['#8a6080', '#75506c'] : ['#a9a088', '#968a6a'] });
      lens(v, 0.85, () => { const c = G ? ['#a8786a', '#875c56'] : ['#d8bd92', '#b99b70']; box(392, 150, 210, 60, c[0]); for (let n = 0; n < 11; n++) box(394 + n * 19, 142, 11, 9, c[0]); box(470, 168, 26, 42, '#4a352c', 2); for (const [x, y, k] of [[420, 152, 0.7], [462, 146, 0.86], [512, 150, 0.74], [560, 152, 0.66]]) house(x, y, k, G ? 1 : 0, ...c); palm(376, 214, 0.6, now); palm(610, 214, 0.7, now); });
      lens(v, 1, () => {
        flat(212, G ? '#a56f56' : '#cda671'); poly([[120, 300], [220, 300], [440, 222], [478, 210], [462, 209], [400, 218], [250, 246]], G ? '#c0896a' : '#e4c694'); tent(30, 236, 1.5, G ? 1 : 0); jar(-92, 244, 0.9); for (const [x, y] of [[-150, 250], [-190, 256], [-120, 262]]) sheep(x, y, 0.9, now, undefined, 1, 0.8);
        if (!G) {
          const sar = at('问到撒拉'), tl = at('亚伯拉罕说'), a = p.ask; shadow(94, 246); person('sarah', 94, 246, { k: 0.97, face: 1, nod: sar ? 0.24 : 0.08, h1: sar ? [14, -56] : [12, -44] }); shadow(162, 248); person('abraham', 162, 248, { h1: tl ? [-14, -58] : [20, -52], h2: tl ? [18, -50] : undefined, nod: tl ? 0.14 : 0 }); stick(182, 248);
          if (a > 0.02) { const x = lerp(330, 236, a), st = a < 0.96 ? now * 6 : null; shadow(x, 248); shadow(x + 44, 249); person('man2', x, 248, { face: -1, step: st, h1: sar ? [36, -72] : [32, -66] }); person('soldier', x + 44, 249, { face: -1, step: st === null ? null : st + 1.5 }); limb([[x + 28, 160], [x + 28, 250]], '#8a5a34', 2.6); poly([[x + 24, 162], [x + 28, 150], [x + 32, 162]], '#d8d2c0'); }
        } else {
          const near = at('基拉耳的王'), q = ramp(u, 0.05, 1), x = lerp(200, 372, q), y = lerp(250, 226, q), k = lerp(1, 0.36, q); person('soldier', x + 126 * k, y, { k, step: now * 6 }); camel(x + 28 * k, y, k * 1.02, now, { go: 1, load: 1 }); person('sarah', x + 27 * k, y - 62 * k, { k: k * 0.92, sit: 1, seat: 8, legs: 'cross', face: near ? 1 : -1, nod: 0.2 }); person('man2', x - 26 * k, y + 1, { k, step: now * 6 + 2 }); dust(256, now, 0.12, '250,210,170');
          shadow(116, 248); person('abraham', 116, 248, { nod: lerp(0.06, 0.18, u), h1: [20, -52] }); stick(136, 248);
        }
      });
    },
    get campGone() { return this.camp; },
    /** 很多年前在埃及 */
    egypt({ s, now, p }) {
      const v = cam(p, now); wash(['#c98a5a', '#eabf80', '#f7dfae']); lens(v, 0.14, () => { glow(96, 70, 120, 0.6, '255,240,200'); oval(96, 70, 19, 19, '#fff3cf'); });
      lens(v, 0.4, () => { for (const [x, w] of [[90, 78], [190, 54]]) { poly([[x - w, 206], [x, 206 - w * 1.05], [x + w, 206]], '#dba869'); poly([[x, 206 - w * 1.05], [x + w, 206], [x + w * 0.35, 206]], '#c08e55'); } }); lens(v, 0.8, () => { box(-1600, 204, 3600, 20, '#7fb0a8'); for (const [x, k] of [[-60, 0.9], [-20, 0.7], [250, 0.8]]) palm(x, 212, k, now); });
      lens(v, 1, () => { flat(218, '#d9b27a'); box(330, 60, 1700, 172, '#ecd2a0'); box(322, 50, 1700, 16, '#c9713f'); box(366, 100, 62, 132, '#5a3a3a'); for (const x of [348, 444]) { box(x - 9, 78, 18, 154, '#e0a860', 2); box(x - 14, 70, 28, 12, '#3f8f8a', 3); }
        const x = lerp(170, 306, cl(s / 7)); person('egyptwoman', x + 40, 246, { step: now * 5 + 1 }); person('sarai', x, 246, { step: now * 5, nod: 0.2 }); person('servant', x - 40, 247, { step: now * 5 + 2 }); shadow(64, 248); person('abram', 64, 248, { nod: 0.2, h1: [20, -52] }); stick(84, 248); });
    },
    /** 国王的卧房 */
    bed({ s, now, p, B }) {
      const v = cam(p, now), w = B.set === 'bedWake'; palace(v, 0); lens(v, 0.85, () => { box(286, 60, 60, 76, '#16183c', 3); for (let n = 0; n < 9; n++) oval(292 + RN[n] * 48, 66 + RN[n + 9] * 62, 1, 1, '#e9e4ff'); oval(326, 80, 7, 7, '#f1ecd8'); limb([[280, 138], [352, 138]], '#5a4660', 6); });
      lens(v, 1, () => {
        flat(222, '#352a48'); pillar(24, 0); pillar(380, 0); box(96, 214, 196, 16, '#6b4530', 4); for (const x of [106, 278]) limb([[x, 226], [x, 250]], '#6b4530', 8); box(88, 176, 12, 58, '#7d5238', 4); box(102, 204, 184, 14, '#d9cdb8', 6); box(106, 194, 42, 14, '#efe6d4', 7);
        glow(330, 196, 150, 0.5, '255,190,110'); box(316, 214, 34, 34, '#5a3f4a', 3); oil(332, 213, 1.1, now);
        const br = Math.sin(now * (w ? 4 : 1.2)) * 1.4;
        if (w) { person('abimelechbed', 166, 220, { sit: 1, seat: 14, lean: 0.12, nod: 0.12, breath: br, h1: [16, -48], h2: [24, -20] }); g.beginPath(); g.moveTo(164, 222); g.quadraticCurveTo(178, 192, 206, 194); g.quadraticCurveTo(262, 196, 288, 220); g.lineTo(288, 226); g.lineTo(160, 226); g.closePath(); g.fillStyle = '#5a4a8a'; g.fill(); }
        else { oval(128, 192, 11, 10, '#1f171c'); oval(131, 193, 8, 8.6, '#a26a44'); poly([[130, 200], [140, 196], [146, 204], [134, 206]], '#3a2a22'); g.beginPath(); g.moveTo(142, 214); g.quadraticCurveTo(150, 186 - br, 180, 188 - br); g.quadraticCurveTo(250, 190, 288, 214); g.closePath(); g.fillStyle = '#5a4a8a'; g.fill(); limb([[146, 204], [180, 194 - br], [240, 202]], '#7a6aac', 2.6); limb([[166, 194], [190, 202]], '#a26a44', 7); }
      });
    },
    get bedWake() { return this.bed; },
    /** 梦里：黑，只有上面来的光 */
    dream({ now, p, B }) {
      const v = cam(p, now), k = p.kneel, h = p.hands, b = p.bow; wash(['#0b0a1e', '#17143a', '#2a2350']); lens(v, 0.15, () => stars(0.35, now));
      lens(v, 1, () => { flat(236, '#1d1940'); S.above(206, 236, 1, now); oval(206, 246, 92, 12, 'rgba(255,236,190,.22)'); for (let n = 0; n < 9; n++) oval(-120 + ((n * 97 + now * 8) % 640), 262 + (n % 3) * 10, 80, 8, 'rgba(150,140,210,.10)');
        shadow(200, 247, 24); const tr = Math.sin(now * 13) * 0.6 * b; kneeler('abimelechbed', 200, 247, k, { lean: 0.75 * b, nod: lerp(-0.24, 0.3, b) + (k ? 0 : 0.02), h1: b > 0.4 ? [36, -14 + tr] : h > 0.2 ? [32, lerp(-40, -54, h)] : k > 0.4 ? [17, -40] : [16, -72], h2: b > 0.4 ? [30, -12 - tr] : h > 0.2 ? [22, lerp(-38, -60, h)] : k > 0.4 ? [14, -38] : undefined }); });
    },
    /** 大殿，早晨：国王在右边高座上，臣仆站在两边 */
    hall({ s, now, p, B }) {
      const v = cam(p, now), A = B.set === 'hallAsk', at = (q) => B.at.startsWith(q); palace(v, 1);
      lens(v, 0.85, () => { for (const x of [36, 130, 224]) { box(x, 66, 32, 50, '#fff0c4', 3); glow(x + 16, 90, 60, 0.3, '255,240,200'); } });
      lens(v, 1, () => {
        flat(222, '#a87a5c'); for (const x of [36, 130, 224]) poly([[x, 226], [x + 34, 226], [x + 92, 290], [x + 34, 290]], 'rgba(255,238,190,.2)'); for (const x of [-120, -10, 96, 244, 420, 530]) pillar(x, 1); poly([[-1600, 246], [300, 246], [300, 268], [-1600, 268]], '#8f3f46'); limb([[-1600, 246], [300, 246]], '#e0b060', 2); limb([[-1600, 268], [300, 268]], '#e0b060', 2);
        box(284, 232, 130, 14, '#c99a6a', 2); box(268, 246, 162, 16, '#b5855a', 2); box(338, 128, 46, 106, '#6b3a34', 5); box(344, 134, 34, 60, '#8a3f5c', 3); box(326, 196, 62, 38, '#7d4a3a', 3); limb([[338, 128], [384, 128]], '#f0b451', 5);
        const fear = (i) => Math.sin(now * 11 + i * 2) * 0.5; const row = [-86, -46, 16, 62, 124]; row.forEach((x, i) => { const d = A && Math.abs(x - 124) < 10 && v.z > 2 ? 0 : 1; if (d) person(COURT[i % 6], x, 236, { k: 0.93, face: 1, nod: 0.2 + 0.06 * Math.sin(i * 3), h1: [12 + fear(i), i % 2 ? -62 : -46], h2: [9, i % 2 ? -58 : -43] }); }); [444, 484, 526].forEach((x, i) => person(COURT[(i + 3) % 6], x, 238, { k: 0.95, face: -1, nod: 0.18, h1: [12 + fear(i + 5), i % 2 ? -62 : -46] }));
        const stand = p.tell > 0.5, kx = stand ? 304 : 350, ask = at('你对我们') || at('亚比米勒从'), look = at('亚比米勒看了看');
        if (stand) { shadow(kx, 232); person('abimelech', kx, 232, { face: look ? 1 : -1, h1: !A ? [30, -72 + Math.sin(now * 2.4) * 5] : ask ? [36, -72] : [14, -50], h2: !A ? [22, -78 - Math.sin(now * 2.4) * 5] : undefined, lean: ask ? 0.1 : 0 }); } else person('abimelech', kx, 232, { face: -1, sit: 1, seat: 36, lean: at('你对我们') ? 0.16 : 0, h1: at('你对我们') ? [38, -72 + Math.sin(now * 2) * 2] : [20, -46] });
        if (A) { const w = at('老人拄着杖') ? cl(s / 5) : 1, x = lerp(20, 178, w), low = at('亚伯拉罕没有抬头') || at('亚伯拉罕握紧了') || at('老人'); shadow(x, 258); person('abraham', x, 258, { step: w < 1 ? now * 4.4 : null, nod: low ? 0.34 : at('因为我心想') ? 0.1 : 0.04, lean: low ? 0.1 : 0.04, h1: [21, -56], h2: at('亚伯拉罕握紧了') ? [19, -50] : at('因为我心想') || at('亚伯拉罕又说') ? [32, -64 + Math.sin(now * 2) * 2] : undefined }); limb([[x + 22, 180], [x + 22, 260]], '#7a4f34', 3.4); }
      });
    },
    get hallAsk() { return this.hall; },
    /** 很多年前，刚离开父亲家 */
    leave({ s, now, p, B }) {
      const v = cam(p, now), far = B.at.startsWith('这句话，两个人'); sky('dawn', v, now, { sun: [330, 130, 18], hills: ['#a98098', '#8f6a84'] });
      lens(v, 0.8, () => { for (const [x, y, k] of [[-120, 212, 1.4], [-30, 210, 1.2], [44, 212, 1]]) house(x, y, k, 1); });
      lens(v, 1, () => { const Y = (x) => 240 - Math.max(0, x - 230) * 0.12; poly([[-1500, 900], [-1500, 220], [230, 222], [640, 172], [1900, 150], [1900, 900]], '#b98d66'); poly([[-1500, 262], [220, 262], [640, 196], [900, 172], [880, 168], [620, 184], [220, 236], [-1500, 236]], '#dcb688');
        const x = far ? lerp(210, 330, cl(s / 7)) : 186, st = far ? now * 5 : null, y = (q) => Y(q) + 6; camel(x - 100, y(x - 100), 0.95, now, { load: 1, go: far ? 1 : 0 }); person('sarai', x + 46, y(x + 46), { step: st, face: far ? 1 : -1, nod: 0.06, k: 0.97 }); person('abram', x, y(x), { step: far ? st + 1.5 : null, h1: far ? [22, -52] : [30, -60 + Math.sin(now * 1.8) * 2], h2: far ? undefined : [26, -54], lean: far ? 0.06 : 0.08 }); });
    },
    /** 宫门外的院子。礼物往左走出来 */
    yard({ s, now, p, B }) {
      const v = cam(p, now), at = (q) => B.at.startsWith(q); sky('noon', v, now, { sun: [80, 30, 17], hills: ['#b3a58c', '#a0906c'] });
      lens(v, 1, () => {
        flat(222, '#d3ad78'); for (let n = 0; n < 24; n++) oval(-260 + RN[n] * 960, 262 + RN[n + 40] * 50, 11, 2.4, '#bb945f'); box(300, 50, 1700, 182, '#dcb88a'); marks(420, 80, 700, 130, 30); box(292, 40, 1700, 14, '#a5503f'); for (let n = 0; n < 40; n++) box(300 + n * 38, 28, 20, 13, '#dcb88a'); box(334, 92, 80, 140, '#5a3a3c'); poly([[334, 92], [318, 84], [318, 240], [334, 232]], '#8a5a3a'); poly([[414, 92], [430, 84], [430, 240], [414, 232]], '#7a4c32'); for (const x of [310, 438]) { box(x - 8, 60, 16, 172, '#a5503f', 2); box(x - 13, 52, 26, 12, '#e0b060', 3); }
        const gifts = at('宫门开了'), m = gifts ? s * 17 : 120, wrap = (x) => x - m; if (gifts || v.z < 1.5) { [[330, 0], [366, 1], [402, 0]].forEach(([x, c]) => { const q = wrap(x) - 150; if (q > -330) sheep(q, 242, 0.95, now, c ? '#8a6a55' : undefined, -1); }); [[340, 0.95], [420, 1]].forEach(([x, k], i) => { const q = wrap(x) - 40; if (gifts) ox(q, 246, k, now, i ? '#c9a27a' : undefined, i ? '#a5805a' : undefined); }); }
        if (gifts) { person('servant', wrap(486), 248, { face: -1, step: now * 5 }); person('woman', wrap(524), 249, { face: -1, step: now * 5 + 2 }); person('servant', wrap(556), 249, { face: -1, step: now * 5 + 1 }); }
        else { for (const [x, y] of [[-70, 238], [-112, 242], [-30, 236]]) sheep(x, y, 0.95, now, undefined, 1, 0.7); ox(-160, 246, 0.95, now * 0.1); }
        const b = p.back, sar = B.p.sarah, sx = b > 0.02 ? lerp(296, 152, b) : at('最后走出来') ? lerp(374, 296, ramp(s, 0.2, 4)) : 296, mv = (b > 0.02 && b < 0.98) || (at('最后走出来') && s < 3.6);
        shadow(104, 248); person('abraham', 104, 248, { nod: at('他说的是') ? 0.32 : 0.08, h1: b > 0.8 ? [24, -56] : [21, -54] }); stick(125, 248);
        if (!gifts) {
          const to = at('他又转过去'), jx = 216; for (const [i, x] of [446, 480, 514].entries()) person(COURT[i + 1], x, 244, { face: -1, k: 0.96, nod: 0.06 });
          if (sar) { shadow(sx, 247); person('sarah', sx, 247, { k: 0.97, face: -1, step: mv ? now * 4.6 : null, nod: b > 0.02 ? 0.1 : 0.16, h1: [13, -50], h2: [10, -47] }); }
          shadow(jx, 244); if (!at('撒拉说了什么')) person('abimelech', jx, 244, { face: at('你看，我的地') ? -1 : 1, h1: at('你看，我的地') ? [38, -78 + Math.sin(now * 1.6) * 2] : to ? [32, -46] : [15, -48], lean: to ? 0.12 : 0 }); else person('abimelech', 330, 244, { face: -1, nod: 0.1 });
          if (p.silver > 0.03) fade(p.silver * 3, () => { const cx = 254; box(cx - 24, 234, 48, 22, '#6b4530', 3); box(cx - 26, 230, 52, 7, '#8a5a3a', 2); for (let n = 0; n < 15; n++) oval(cx - 18 + (n % 8) * 5.2, 230 - Math.floor(n / 8) * 4 - (n % 2), 4.4, 2.6, n % 3 ? '#e6eaec' : '#bcc6cc'); glow(cx, 226, 34, 0.4 + 0.15 * Math.sin(now * 3), '236,244,255'); for (const u of [-14, 14]) limb([[cx + u, 236], [cx + u, 256]], '#c39a62', 2.4); });
        }
        dust(262, now, gifts ? 0.22 : 0.1, '250,228,184');
      });
    },
    /** 王宫里的女人：空的摇篮；后来有了孩子 */
    women({ now, p, B }) {
      const v = cam(p, now), j = B.set === 'womenJoy'; palace(v, j ? 1 : 0, j ? undefined : ['#4a3c58', '#7a5a6a']); lens(v, 0.85, () => { box(170, 62, 66, 76, j ? '#fff0c4' : '#8a86a8', 3); limb([[203, 62], [203, 138]], j ? '#a5503f' : '#4a3a50', 3); if (j) glow(203, 100, 130, 0.6, '255,240,200'); });
      lens(v, 1, () => {
        flat(222, j ? '#a87a5c' : '#4f3f54'); pillar(22, j); pillar(384, j); poly([[70, 232], [336, 232], [366, 266], [40, 266]], j ? '#8f3f46' : '#5a3450');
        const r = Math.sin(now * 1.5) * (j ? 0.1 : 0.015); put(204, 250, 1, () => { g.beginPath(); g.moveTo(-28, -20); g.quadraticCurveTo(0, 14, 28, -20); g.closePath(); g.fillStyle = '#8a5a3a'; g.fill(); limb([[-28, -20], [28, -20]], '#d8a86a', 3); if (j) { oval(-2, -22, 16, 6, '#f0e4c8'); oval(13, -25, 6, 6, '#b57c55'); } }, r);
        const babe = (x, y, f) => { oval(x, y, 13, 7.4, '#efe4c8', -0.2 * f); oval(x + 9 * f, y - 4, 5, 5, '#b57c55'); };
        kneeler('queen', 146, 250, 1, { nod: j ? 0.2 : 0.4, lean: 0.16, h1: j ? [36, -34 + r * 30] : [16, -30] }); person('woman', 262, 250, { face: -1, k: 0.97, nod: 0.3, h1: j ? [20, -56] : [10, -46], h2: j ? [14, -52] : [8, -44] }); if (j) babe(248, 189, -1); person('girl', 306, 251, { face: -1, k: 0.97, nod: j ? 0.16 : 0.34, h1: [12, -46] }); person('woman2', 92, 250, { k: 0.97, nod: j ? 0.12 : 0.34, h1: [12, -46] });
      });
    },
    get womenJoy() { return this.women; },
    /** 亚伯拉罕跪下来替国王祷告 */
    pray({ now, p }) {
      const v = cam(p, now), k = p.kneel; sky('dusk', v, now, { sun: null, hills: ['#8a6080', '#75506c'] });
      lens(v, 0.85, () => { box(330, 96, 1700, 120, '#a8786a'); for (let n = 0; n < 40; n++) box(332 + n * 26, 86, 14, 11, '#a8786a'); for (const x of [380, 440, 500]) box(x, 130, 16, 24, '#ffcf82', 2); });
      lens(v, 1, () => { flat(218, '#a06c5a'); S.above(176, 240, k, now); for (const x of [272, 316, 352, 390]) shadow(x, 247); person('abimelech', 272, 246, { face: -1, nod: 0.12 + 0.2 * k, h1: [14, -50], h2: [10, -47] }); person('queen', 316, 247, { face: -1, nod: 0.12 + 0.2 * k, h1: [12, -58], h2: [9, -55] }); person('man', 352, 246, { face: -1, k: 0.96, nod: 0.24 }); person('woman2', 390, 247, { face: -1, k: 0.96, nod: 0.24 });
        shadow(176, 249, 24); kneeler('abraham', 176, 249, k, { nod: lerp(0.2, -0.16, k), lean: 0.04, h1: k > 0.4 ? [26, -66] : [21, -52], h2: k > 0.4 ? [20, -70] : undefined }); if (k < 0.3) stick(197, 250); else { limb([[104, 262], [168, 266]], '#7a4f34', 3.4); } });
    },
    /** 夜里，自己的帐篷 */
    night({ now, p, B }) {
      const v = cam(p, now); wash(['#0b0f2c', '#1a2350', '#3a3f70']); lens(v, 0.12, () => { stars(1, now); for (let n = 0; n < 60; n++) oval(-100 + RN[n + 300] * 620, -60 + RN[n + 400] * 240, 0.8 + RN[n] * 1.2, 0.8 + RN[n] * 1.2, `rgba(255,246,220,${0.5 + 0.4 * Math.sin(now * 1.2 + n)})`); }); lens(v, 0.4, () => ridge(206, 18, '#2c3160', 0.012, 2)); lens(v, 0.85, () => { for (const [x, k] of [[440, 0.7], [482, 0.86], [524, 0.7]]) house(x, 214, k, 1, '#4b4468', '#3a3454'); });
      lens(v, 1, () => { flat(218, '#2f2c52'); tent(120, 240, 1.7, 0.85); glow(160, 214, 90, 0.35); oil(232, 250, 1, now); for (const x of [-60, -94]) { oval(x, 246, 15, 9, '#b9b4c0'); oval(x + 14, 246, 5, 4, '#5a4c58'); }
        const f = B.at.startsWith('他自己'); person('abraham', 296, 250, { face: -1, sit: 1, seat: 12, legs: 'cross', nod: 0.2, h1: [16, -24] }); person('sarah', 190, 250, { sit: 1, seat: 13, legs: 'cross', nod: B.at.startsWith('上帝说的') ? -0.3 : 0.36, lean: 0.06, h1: [24, -22], h2: [17, -19] }); });
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
