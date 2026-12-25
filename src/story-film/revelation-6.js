// 《启示录》第 6 章，「讲成故事」的写法：约翰等着听书卷的内容，听见的却是一声声「来！」。四匹马跑过去，祭坛底下的光在问要到几时，天像书卷卷起来，君王和奴隶挤进同一个山洞。
// 骑马的是没有脸的影子，不指任何国家和人；死去的人只画成光点；天平、桥、市场是地上的小场面。布景在 patmos-stage.js。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { PATMOS_FOLK, patmosStage } from './patmos-stage.js';

const FOLKS = {
  ...PATMOS_FOLK,
  kingpurple: { ...FOLK.brother, top: '#6a3f8f', cloth: '#6a3f8f', shade: '#4f2e6d', sash: '#f0b451', edge: '#f4cf7d' }, mastery: { ...FOLK.man, top: '#a83f3a', cloth: '#a83f3a', shade: '#842f2b', sash: '#f0c46a' },
  commander: { ...FOLK.cornelius }, richman: { ...FOLK.levi, top: '#2f8f8a', cloth: '#2f8f8a', shade: '#226c68', sash: '#f4cf7d', turban: '#e6c77a' }, slave: { ...FOLK.servant, top: '#97835f', cloth: '#a8926a', shade: '#87734f' },
};
const RIDE = { cx: 100, cy: 150, z: 0.9, x: -190, crown: 0, item: 0, tip: 0 };
const START = {
  seal: { cx: 200, cy: 130, z: 1.4, n: 0 }, seal2: { cx: 200, cy: 130, z: 1.4, n: 1 }, seal4: { cx: 200, cy: 130, z: 1.4, n: 3 }, seal5: { cx: 200, cy: 130, z: 1.4, n: 4 }, seal6: { cx: 200, cy: 130, z: 1.4, n: 6 },
  voice: { cx: 200, cy: 130, z: 1, a: 0, who: 0 },
  white: RIDE, red: RIDE, black: RIDE, pale: RIDE,
  dawnwhite: { ...RIDE, x: 230, crown: 0, item: 1 },
  river: { cx: 200, cy: 150, z: 0.9, sh: 0, go: 0 },
  scales: { cx: 200, cy: 130, z: 1.2, tip: 0 },
  market: { cx: 200, cy: 150, z: 0.95, pt: 0 },
  jars: { cx: 200, cy: 160, z: 1 },
  fields: { cx: 200, cy: 150, z: 0.9, sh: 0 },
  turn: { cx: 200, cy: 160, z: 1.2, t: 0, b: 4 }, turn6: { cx: 200, cy: 160, z: 1.2, t: 0, b: 6 },
  quiet: { cx: 100, cy: 160, z: 1.1, bend: 0, souls: 0, robes: 0 },
  under: { cx: 200, cy: 170, z: 1.4, souls: 0, robes: 0, cry: 0 },
  island: { cx: 150, cy: 150, z: 1.1 },
  quake: { cx: 200, cy: 150, z: 0.9, dark: 0, blood: 0 },
  fig: { cx: 200, cy: 150, z: 0.95, fall: 0 },
  stars: { cx: 200, cy: 130, z: 1, fall: 0 },
  roll: { cx: 200, cy: 130, z: 0.8, r: 0 },
  hills: { cx: 200, cy: 150, z: 0.8, mv: 0 },
  run: { cx: 240, cy: 160, z: 1, x: 0, drop: 0 },
  slaves: { cx: 150, cy: 160, z: 1, x: 0 },
  cave: { cx: 200, cy: 160, z: 1, dark: 0, up: 0, lamb: 0 },
};
export const BEATS = chain(START, [
  ['羔羊揭开了第一个印', 'seal', 7, { cx: 180, cy: 132, z: 1.7, n: 1 }],
  ['声音像打雷', 'voice', 7, { cx: 200, cy: 130, z: 1.2, a: 1 }],
  ['马蹄声近了', 'white', 7, { cx: 150, cy: 158, z: 0.95, x: 220, item: 1 }],
  ['有一顶冠冕赐给了他', 'dawnwhite', 8, { cx: 262, cy: 140, z: 1.35, x: 260, crown: 1, item: 1 }],
  ['第二个印', 'seal2', 6, { cx: 214, cy: 134, z: 2.1, n: 2 }],
  ['这一匹是火红色的', 'red', 8, { cx: 190, cy: 146, z: 1.1, x: 220, item: 1 }],
  ['两个村子隔着一条小河', 'river', 9, { cx: 200, cy: 172, z: 0.8, sh: 1, go: 1 }],
  ['黑马上的人不拿兵器', 'black', 8, { cx: 200, cy: 150, z: 1.15, x: 220, item: 1, tip: 0.4 }],
  ['有一个声音报出价钱', 'scales', 8, { cx: 200, cy: 138, z: 1.15, tip: 1 }],
  ['市场上，一个做了一天工的人', 'market', 8, { cx: 196, cy: 172, z: 1.35, pt: 1 }],
  ['油和酒不可糟蹋', 'jars', 7, { cx: 200, cy: 176, z: 1.25 }],
  ['约翰已经不想看了', 'seal4', 6, { cx: 200, cy: 132, z: 1.15, n: 4 }],
  ['这一匹是灰绿色的', 'pale', 8, { cx: 170, cy: 148, z: 1, x: 220 }],
  ['用刀剑、饥荒、瘟疫和野兽杀人', 'fields', 9, { cx: 230, cy: 156, z: 1.05, sh: 1 }],
  ['约翰转过脸', 'turn', 7, { cx: 236, cy: 170, z: 1.3, t: 1 }],
  ['他揭开第五个印', 'seal5', 7, { cx: 246, cy: 132, z: 1.6, n: 5 }],
  ['有很轻的声音', 'quiet', 8, { cx: 170, cy: 176, z: 1.15, bend: 1, souls: 1 }],
  ['他们是「为了上帝的话', 'under', 8, { cx: 200, cy: 204, z: 2.3, souls: 1 }],
  ['安提帕', 'quiet', 7, { cx: 96, cy: 184, z: 1.75, bend: 1, souls: 1 }],
  ['圣洁真实的主宰啊', 'under', 8, { cx: 200, cy: 150, z: 1.1, souls: 1, cry: 1 }],
  ['约翰在岛上，也这样问过', 'island', 7, { cx: 140, cy: 170, z: 1.6 }],
  ['没有人责怪他们', 'under', 8, { cx: 200, cy: 186, z: 1.7, souls: 1, robes: 1 }],
  ['他们问的是几时', 'quiet', 8, { cx: 200, cy: 170, z: 0.95, bend: 1, souls: 1, robes: 1 }],
  ['先是脚底下动了', 'quake', 9, { cx: 200, cy: 142, z: 1.05, dark: 1, blood: 1 }],
  ['约翰小时候见过大风', 'fig', 8, { cx: 200, cy: 158, z: 1.2, fall: 1 }],
  ['现在落下来的是星星', 'stars', 7, { cx: 200, cy: 130, z: 0.9, fall: 1 }],
  ['天从一头开始卷', 'roll', 9, { cx: 190, cy: 128, z: 0.9, r: 0.62 }],
  ['所有的山和海岛', 'hills', 8, { cx: 200, cy: 158, z: 1, mv: 1 }],
  ['跑在前面的穿着紫袍', 'run', 8, { cx: 300, cy: 176, z: 1.35, x: 1, drop: 1 }],
  ['跟着他的是大臣', 'slaves', 8, { cx: 210, cy: 170, z: 1.05, x: 1 }],
  ['挤进同一个山洞', 'cave', 8, { cx: 200, cy: 172, z: 1.3, dark: 1 }],
  ['求山不要塌', 'cave', 8, { cx: 200, cy: 158, z: 0.95, dark: 0.5, up: 1 }],
  ['他们要躲开的', 'turn6', 9, { cx: 262, cy: 172, z: 1.55, t: 1, b: 6 }],
  ['洞里有一个声音在问', 'cave', 8, { cx: 190, cy: 184, z: 1.8, dark: 0.8, up: 0.2 }],
  ['七个印，还剩最后一个', 'seal6', 8, { cx: 262, cy: 134, z: 2.4, n: 6 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, FOLKS), R = patmosStage(S, K), { X, A } = R, { poly, limb, box, oval, glow, fade, put, wash, lens, person, cam, oil } = S;
  const john = (x, y, o) => person('johnold', x, y, { rim: 0.25, rimC: '255,244,214', ...o }), m1 = (x) => ((x % 1) + 1) % 1;
  const back = (v, now) => { wash(['#141a4c', '#40408a', '#9a7fb8', '#e6bcc0']); lens(v, 0.12, () => S.stars(0.8, now)); lens(v, 0.3, () => { for (let n = 0; n < 14; n++) oval(-520 + n * 110, 180 + (n % 3) * 14, 110, 26, ['rgba(214,196,232,.5)', 'rgba(236,208,222,.45)', 'rgba(170,158,214,.5)'][n % 3]); }); };
  const floor = (y) => { const q = g.createLinearGradient(0, y, 0, y + 220); q.addColorStop(0, '#cfe6ec'); q.addColorStop(0.25, '#8fc0d2'); q.addColorStop(1, '#3f6fa0'); box(-1600, y, 3600, 1300, q); };
  const M = { white: [['#5a78a8', '#b5c2d8', '#f3e6cc'], '#c9b48f', '240,226,200'], red: [['#2f1420', '#8a2f2a', '#e8803c'], '#5a2a28', '230,140,90'], black: [['#3a3648', '#7a7488', '#cbbfb0'], '#8a7a68', '190,176,160'], pale: [['#1c2a30', '#4a625c', '#a3b596'], '#46584c', '190,206,180'] };
  /** 一匹马从左边跑过来；约翰站在前面靠左 */
  const ride = (kind) => ({ now, p }) => {
    const v = cam(p, now), [c, land, dust] = M[kind]; wash(c); lens(v, 0.3, () => { for (let n = 0; n < 12; n++) { const x = -500 + m1(n * 0.618 - now * 0.012) * 1500; oval(x, 24 + (n % 5) * 30, 120, 13, `rgba(${dust},.22)`); } }); lens(v, 0.45, () => S.ridge(206, 20, R.mix(land, c[1], 0.55), 0.012, 2)); lens(v, 1, () => {
      box(-1600, 214, 3600, 1200, land); for (let n = 0; n < 16; n++) { const x = -500 + m1(n * 0.618 - now * 0.5) * 1500, y = 226 + (n % 6) * 14; limb([[x, y], [x + 34 + (n % 3) * 20, y]], `rgba(${dust},.3)`, 2.4); }
      if (kind === 'pale') { const x = p.x - 112; for (let n = 0; n < 6; n++) glow(x + 30 - n * 46, 196 + (n % 2) * 14 + Math.sin(now * 1.4 + n) * 5, 84 + n * 10, 0.62 - n * 0.06, '12,18,24'); }
      R.trail(p.x, 246, now, dust, 0.5); R.rider(kind, p.x, 246, 1.12, now, { item: p.item, crownOn: p.crown, tip: Math.sin(now * 2) * p.tip }); if (p.crown > 0.02 && p.crown < 0.98) glow(p.x + 6, 96, 60, 0.8);
      john(20, 262, { nod: -0.06, lean: -0.08, h1: [16, -58], h2: [12, -56] });
    });
  };
  const white = ride('white');
  const village = (x, f, c) => { for (const [u, k] of [[0, 1], [58, 0.86], [104, 0.94]]) S.house(x + u * f, 206 + (u ? -4 : 0), k, 0, c[0], c[1]); };

  /** 羔羊揭印；seal 从七个印都在开始，后面几个各从上一次剩下的数目接着揭 */
  const seal = ({ now, p }) => { const v = cam(p, now); wash(['#4a2f66', '#a86a8a', '#f0bca8']); lens(v, 1, () => { glow(200, 130, 260, 0.6, '255,240,220'); R.book(200, 130 + Math.sin(now) * 1.2, 2.1, { broken: p.n }); const u = 200 + (-33 + (p.n - 0.5) * 11) * 2.1; R.lamb(u - 6, 84, now, { k: 0.85 }); limb([[u - 2, 92], [u, 122]], 'rgba(255,240,190,.55)', 6); }); };
  return {
    seal, seal2: seal, seal4: seal, seal5: seal, seal6: seal, get turn6() { return this.turn; },
    /** 书卷近景，n 个印已经揭开，羔羊的光在旁边 */
    voice({ now, p }) { const v = cam(p, now); back(v, now); lens(v, 1, () => { floor(236); const on = Math.max(0, Math.sin(now * 3.1)); glow(200, 130, 280, 0.35 + 0.4 * on * p.a, '255,232,180'); for (const s of [-1, 1]) if (on > 0.5) limb([[200 + s * 96, 60], [200 + s * 128, 88], [200 + s * 116, 104], [200 + s * 158, 138], [200 + s * 146, 154], [200 + s * 186, 190]], `rgba(255,250,214,${on * p.a})`, 3.4); R.creature('lion', 200, 246 + on * 1.5, 1.7, now, { spread: p.a }); }); },
    white, dawnwhite: white, red: ride('red'), black: ride('black'), pale: ride('pale'),
    /** 两个村子，修到一半的桥，刀的影子从河上过去 */
    river({ now, p }) {
      const v = cam(p, now), s = p.sh; S.sky(s > 0.5 ? 'dusk' : 'day', v, now, { sun: null, hills: ['#8a8f9a', '#7a8a6a'], y: 178 }); lens(v, 1, () => { S.flat(196, '#93a062'); village(18, -1, ['#d8bd92', '#b99b70']); village(382, 1, ['#cfa58a', '#ac8468']); poly([[150, 196], [250, 196], [300, 520], [100, 520]], '#4f8fae'); for (let n = 0; n < 9; n++) { const u = m1(now * 0.12 + n / 9); limb([[174 + (n % 3) * 18, 200 + u * 130], [188 + (n % 3) * 18, 201 + u * 130]], 'rgba(255,255,255,.4)', 2); }
        // 桥：两头各修了一段
        for (const f of [-1, 1]) { const x0 = 200 + f * 82; for (let n = 0; n < 5; n++) box(Math.min(x0 - f * n * 12, x0 - f * (n * 12 + 11)), 226 - n * 0.8, 11, 7, n % 2 ? '#8a5f3c' : '#a87848', 1); limb([[x0, 226], [x0, 250]], '#6b4530', 5); limb([[x0 - f * 44, 230], [x0 - f * 44, 256]], '#6b4530', 5); }
        for (const [x, r] of [[88, 0.1], [312, -0.1]]) put(x, 252, 1, () => limb([[-22, 0], [22, 0]], '#a87848', 6), r);
        const go = p.go > 0.02 && p.go < 0.98, w = ['man', 'servant', 'brother2', 'man2'], x0 = [104, 78, 296, 322], x1 = [40, 8, 360, 392]; w.forEach((q, n) => { const u = p.go, x = lerp(x0[n], x1[n], u), f = (n < 2 ? 1 : -1) * (u > 0.02 ? -1 : 1); person(q, x, 246 + (n % 2) * 8, { k: 0.72, face: f, step: go ? now * 6 + n : null, h1: u < 0.1 ? [24, -46 + Math.sin(now * 5 + n) * 4] : [18, -44], lean: u < 0.1 ? 0.2 : 0.06 }); });
        // 刀的影子
        if (s > 0.02) { const x = lerp(-420, 200, s); fade(0.55, () => put(x, 226, 1, () => { poly([[-170, -9], [150, -9], [196, 0], [150, 9], [-170, 9]], '#1a0f1e'); box(-186, -26, 16, 52, '#1a0f1e', 3); box(-240, -6, 56, 12, '#1a0f1e', 4); }, -0.2)); }
      }); A.dim(0.2 * s, '70,20,20');
    },
    scales({ now, p }) {
      const v = cam(p, now); wash(['#3a3648', '#7a7488', '#cbbfb0']); lens(v, 1, () => { glow(200, 120, 260, 0.4, '255,236,200'); const t = 0.2 * p.tip + Math.sin(now * 1.2) * 0.02, C = Math.cos(t), D = Math.sin(t); limb([[200, 20], [200, 74]], '#e0b060', 6); oval(200, 74, 8, 8, '#f0c86a'); limb([[200 - 112 * C, 76 - 112 * D], [200 + 112 * C, 76 + 112 * D]], '#f0c86a', 7);
        for (const s of [-1, 1]) { const x = 200 + s * 112 * C, y = 76 + s * 112 * D; for (const u of [-38, 0, 38]) limb([[x, y], [x + u, y + 84]], '#caa050', 1.8); R.curve([[x - 48, y + 84], [x, y + 116, x + 48, y + 84]], '#e6bd62'); limb([[x - 48, y + 84], [x + 48, y + 84]], '#fbe9b8', 3); if (s < 0) { glow(x, y + 74, 34, 0.6); oval(x, y + 75, 17, 11, '#c9ced6'); oval(x - 1, y + 73, 14, 8.6, '#e9edf2'); limb([[x - 6, y + 74], [x, y + 69], [x + 6, y + 74]], '#a9b0bc', 1.8); } else for (let n = 0; n < 40; n++) { const q = (n % 10) / 9 - 0.5, r = Math.floor(n / 10); oval(x + q * (66 - r * 15), y + 81 - r * 6 - (1 - Math.abs(q) * 2) * 5, 4.6, 2.9, n % 3 ? '#e0ac48' : '#f0c970', RN[n] * 2); } } });
    },
    /** 傍晚的市场：小麦一小堆，大麦一大堆，一枚银币 */
    market({ now, p }) {
      const v = cam(p, now); A.street(v, now, { time: 'dusk', lit: 0.3, temple: 0 }); lens(v, 1, () => { poly([[196, 120], [392, 120], [404, 142], [184, 142]], '#a8503f'); for (let n = 0; n < 6; n++) poly([[196 + n * 33, 120], [212 + n * 33, 120], [207 + n * 36, 142], [189 + n * 36, 142]], '#e6d3ae'); limb([[194, 142], [194, 246]], '#6b4530', 4); limb([[394, 142], [394, 246]], '#6b4530', 4); person('elder', 346, 246, { face: -1, h1: [30, -58], nod: 0.08 }); box(200, 206, 180, 8, '#8a5f3c', 2); box(208, 212, 164, 36, '#6b4530', 2);
        const heap = (x, w, h, c, d) => { R.curve([[x - w, 206], [x - w * 0.4, 206 - h * 1.6, x, 206 - h], [x + w * 0.5, 206 - h * 1.4, x + w, 206]], c); for (let n = 0; n < 14; n++) { const u = RN[n + 9] * 1.6 - 0.8; oval(x + u * w * 0.8, 204 - (1 - Math.abs(u)) * h * RN[n + 30], 2.4, 1.5, d); } }; heap(232, 17, 11, '#e6bd58', '#fbe09a'); heap(292, 38, 27, '#b98f52', '#dcb87c');
        const h = lerp(-52, -66, p.pt); person('servant', 158, 246, { nod: 0.14, h1: [lerp(20, 42, p.pt), h], h2: [16, -56] }); glow(174, 189, 16, 0.8, '255,250,230'); oval(175, 189, 4, 4, '#e6ebf0'); });
    },
    jars({ now, p }) { const v = cam(p, now); wash(['#2a1e2c', '#4a3438', '#6b4a40']); lens(v, 1, () => { for (let r = 0; r < 9; r++) for (let n = 0; n < 16; n++) box(-460 + n * 88 + (r % 2) * 42, -40 + r * 32, 82, 27, 'rgba(255,230,190,.05)', 2); box(-1600, 244, 3600, 900, '#33242c'); glow(200, 170, 240, 0.5); for (const [x, k, c] of [[70, 2.4, '#b8683c'], [146, 2.8, '#a85a34'], [262, 2.8, '#8a5a6a'], [336, 2.4, '#7a4c5c']]) S.jar(x, 250, k, c); oil(204, 246, 1.8, now, 1); poly([[96, 258], [120, 252], [300, 252], [322, 258], [300, 264], [118, 264]], '#4a343a'); X.cup(204, 268, 1, 1); for (const [x, r] of [[176, 0.4], [234, -0.5]]) { limb([[x - 16, 272], [x + 16, 268]], '#7a5a3a', 2.4); for (let n = 0; n < 5; n++) oval(x - 12 + n * 6, 270 - (n % 2) * 6, 5, 2.4, '#7f9a5a', r + n); } }); },
    /** 空了的田，关着的门，一片影子过去，四盏灯灭了一盏 */
    fields({ now, p }) { const v = cam(p, now); wash(['#1c2a30', '#4a625c', '#b0b896']); lens(v, 0.4, () => S.ridge(196, 22, '#4f655a', 0.012, 2)); lens(v, 1, () => { S.flat(210, '#7a7a56'); for (let r = 0; r < 6; r++) limb([[-600, 238 + r * 14], [1000, 232 + r * 15]], 'rgba(50,46,34,.3)', 3); for (let n = 0; n < 26; n++) { const x = -260 + n * 36, y = 246 + (n % 4) * 14; limb([[x, y], [x + 6, y - 13], [x + 15, y - 9]], '#a89a62', 2); } for (let n = 0; n < 4; n++) S.house(90 + n * 86, 222 - (n % 2) * 4, 1.05, n === 2 ? 1 - p.sh : 0.9, '#8f8a78', '#736e60'); put(20, 250, 1, () => { limb([[-18, 0], [-6, -46]], '#6b4530', 4); limb([[14, 0], [2, -46]], '#6b4530', 4); limb([[-14, -44], [36, -30]], '#8a5f3c', 5); poly([[34, -36], [58, -26], [36, -22]], '#8a8f94'); }); if (p.sh > 0.02) { const x = lerp(700, 220, p.sh); for (let n = 0; n < 4; n++) glow(x + n * 90 - 60, 180 + n * 18, 170, 0.62, '14,22,24'); } for (let n = 0; n < 5; n++) { const x = 110 + n * 60 + Math.sin(now * 0.4 + n) * 24, y = 70 + (n % 3) * 18, w = Math.sin(now * 4 + n) * 5; limb([[x - 10, y - 4 + w], [x, y], [x + 10, y - 4 + w]], '#1a2226', 2.6); } }); },
    turn({ now, p }) { const v = cam(p, now); back(v, now); lens(v, 1, () => { floor(222); g.save(); g.translate(312, 240); g.scale(1, 0.2); glow(0, 0, 110, 0.8, '255,226,150'); g.restore(); R.lamb(312, 212, now, { k: 1.2 }); R.book(328, 176, 0.62, { broken: p.b > 5 ? 6 : 4 }); john(176, 252, { nod: p.t ? 0.02 : 0.3, h1: [18, -62], h2: [14, -58], rim: 0.45, rimC: '255,220,150' }); }); },
    quiet({ now, p }) { const v = cam(p, now); wash(['#15183f', '#3a3470', '#7a5f92']); lens(v, 0.12, () => S.stars(0.8, now)); lens(v, 1, () => { box(-1600, 248, 3600, 1200, '#4a3f6c'); glow(260, 250, 200, 0.35, '255,214,150'); R.altar(262, 254, 1, now, { souls: p.souls, robes: p.robes }); john(92, 260, { lean: 0.46 * p.bend, nod: 0.2 * p.bend, h1: [lerp(14, 34, p.bend), lerp(-44, -40, p.bend)], h2: [lerp(10, 28, p.bend), lerp(-42, -36, p.bend)], rim: 0.4, rimC: '255,220,150' }); limb([[60, 262], [58, 206]], '#7a5232', 3.2); }); },
    under({ now, p }) { const v = cam(p, now); wash(['#15183f', '#3a3470', '#7a5f92']); lens(v, 0.12, () => S.stars(0.8, now)); lens(v, 1, () => { box(-1600, 250, 3600, 1200, '#4a3f6c'); if (p.cry > 0.02) { glow(200, 130, 270, 0.6 * p.cry, '255,206,140'); for (let n = 0; n < 16; n++) { const u = m1(now * 0.4 + n / 16), t = Math.PI * (1.12 + 0.76 * ((n * 0.618) % 1)); limb([[200 + Math.cos(t) * (90 + u * 150), 190 + Math.sin(t) * (90 + u * 150)], [200 + Math.cos(t) * (112 + u * 160), 190 + Math.sin(t) * (112 + u * 160)]], `rgba(255,236,186,${0.8 * p.cry * Math.sin(Math.PI * u)})`, 3); } } R.altar(200, 256, 1.15, now, { souls: p.souls, robes: p.robes }); }); },
    island({ now, p }) { const v = cam(p, now); R.isle(v, now, { time: 'night' }); lens(v, 1, () => { person('johnold', 150, 246, { face: -1, sit: 1, seat: 12, legs: 'cross', lean: 0.2, nod: 0.1, h1: [24, -34], h2: [20, -32] }); limb([[176, 250], [230, 254]], '#5d3f2c', 3.2); }); },
    quake({ now, p }) {
      const v0 = cam(p, now), v = { ...v0, cx: v0.cx + Math.sin(now * 31) * 2.4, cy: v0.cy + Math.sin(now * 27) * 1.8 }; wash(['#120f1e', '#33202c', '#6d3a34']); lens(v, 0.2, () => { glow(110, 60, 130, 0.7 * (1 - p.dark), '255,226,160'); glow(110, 60, 70, 0.8, '240,150,90'); oval(110, 60, 30, 30, R.mix('#ffeebd', '#17131c', p.dark)); if (p.dark > 0.3) for (let n = -4; n < 5; n++) { limb([[110 + n * 6, 60 - Math.sqrt(Math.max(0, 780 - n * n * 36))], [110 + n * 6, 60 + Math.sqrt(Math.max(0, 780 - n * n * 36))]], 'rgba(90,70,66,.5)', 1); limb([[110 - Math.sqrt(Math.max(0, 780 - n * n * 36)), 60 + n * 6], [110 + Math.sqrt(Math.max(0, 780 - n * n * 36)), 60 + n * 6]], 'rgba(90,70,66,.5)', 1); } glow(310, 50, 90, 0.7, '220,90,70'); oval(310, 50, 24, 24, R.mix('#f1ecd8', '#b23a30', p.blood)); });
      lens(v, 0.45, () => S.ridge(198, 26, '#3a2830', 0.013, 1)); lens(v, 1, () => { S.flat(212, '#4a3432'); for (const [x, r, k] of [[60, 0.1, 1.2], [140, -0.12, 1.05], [262, 0.14, 1.15], [340, -0.08, 1.25]]) put(x, 226, 1, () => S.house(0, 0, k, 0, '#8a6a5a', '#6d5046'), r * p.dark + Math.sin(now * 22 + x) * 0.01); const C = [[196, 214], [186, 232], [208, 246], [188, 268], [214, 300], [200, 420], [262, 420], [236, 300], [222, 268], [232, 246], [212, 232], [206, 214]]; poly(C, '#140d14'); for (const s of [[90, 250, 124, 262, 118, 280], [300, 246, 272, 260, 290, 282]]) limb([[s[0], s[1]], [s[2], s[3]], [s[4], s[5]]], '#1a1018', 4); });
    },
    fig({ now, p }) {
      const v = cam(p, now); S.sky('day', v, now, { sun: null, hills: ['#9aa89a', '#8a9a72'], y: 200 }); lens(v, 1, () => { S.flat(226, '#b9a66a'); const w = 0.1 + Math.sin(now * 2.6) * 0.05; put(220, 244, 1, () => { poly([[-16, 0], [-8, -52], [-20, -88], [-10, -92], [2, -62], [16, -94], [26, -88], [12, -50], [18, 0]], '#8a7a6a'); for (const [u, h, r, c] of [[-52, -104, 32, '#4f7f4a'], [54, -102, 34, '#4f7f4a'], [0, -134, 42, '#5f9054'], [-28, -120, 30, '#6a9c5c'], [34, -124, 32, '#6a9c5c'], [2, -100, 30, '#578a4e']]) oval(u + w * (-h) * 0.35, h, r * 1.2, r * 0.82, c); for (let n = 0; n < 18; n++) { const u = -70 + RN[n + 3] * 150, h = -152 + RN[n + 33] * 70; put(u + 16, h, 1, () => { for (let q = -2; q <= 2; q++) limb([[0, 0], [Math.sin(q * 0.62) * 6, -Math.cos(q * 0.62) * 6]], '#6da05a', 4); }, 0.6 + w); } }, w * 0.5);
        for (let n = 0; n < 26; n++) { const x0 = 150 + RN[n + 5] * 150, y1 = 246 + RN[n + 25] * 34, u = cl(p.fall * 2.2 - RN[n + 45] * 1.1), y = lerp(110 + RN[n + 65] * 50, y1, u * u); if (u < 0.02) continue; oval(x0 + u * 46, y, 4.4, 5, '#8fb04f'); limb([[x0 + u * 46, y - 5], [x0 + u * 46 + 2, y - 8]], '#6a8a3a', 1.6); } for (let n = 0; n < 9; n++) { const u = m1(now * 0.7 + n / 9), y = 60 + n * 20; limb([[-80 + u * 520, y], [-30 + u * 520, y + 3]], `rgba(255,255,255,${0.5 * Math.sin(Math.PI * u)})`, 2.4); } person('child', 112, 254, { k: 0.78, h1: [15, -88], h2: [12, -86], nod: 0.1 }); });
    },
    stars({ now, p }) { const v = cam(p, now); wash(['#07081c', '#1a1a3e', '#4a2f48']); lens(v, 0.12, () => S.stars(0.7 * (1 - p.fall * 0.7), now)); lens(v, 1, () => { for (let n = 0; n < 24; n++) { const u = m1(now * (0.22 + RN[n] * 0.16) + RN[n + 30]), x = -160 + RN[n + 60] * 640 + u * 110, y = -70 + u * 330, a = p.fall * Math.sin(Math.PI * Math.min(1, u * 1.1)); limb([[x - 34, y - 100], [x, y]], `rgba(255,236,190,${0.35 * a})`, 2.6); R.star(x, y, 3 + RN[n + 9] * 3, a, now); } S.ridge(262, 16, '#1a1424', 0.014, 3); john(96, 256, { nod: -0.12, lean: -0.1, h1: [16, -88], h2: [12, -86], rim: 0.3 }); }); },
    /** 天从右边卷起来：卷过的地方是空的光 */
    roll({ now, p }) {
      const v = cam(p, now), X0 = lerp(760, -120, p.r); wash(['#f6e4c8', '#f3cfae', '#e0a08a']); lens(v, 1, () => { glow(520, 60, 420, 0.7, '255,250,232'); const H = 236; g.save(); g.beginPath(); g.rect(-1600, -900, X0 + 1600, 900 + H); g.clip(); const q = g.createLinearGradient(0, -160, 0, H); q.addColorStop(0, '#0b0f2c'); q.addColorStop(0.6, '#2a2c5c'); q.addColorStop(1, '#6d4a6a'); g.fillStyle = q; g.fillRect(-1600, -900, 3600, 1200); S.stars(1, now); g.restore();
        for (const [w, o] of [[74, 0]]) { const x = X0 + o, G = g.createLinearGradient(x - 10, 0, x + w, 0); G.addColorStop(0, '#0b0f2c'); G.addColorStop(0.3, '#4a4c8a'); G.addColorStop(0.55, '#8f8cc0'); G.addColorStop(1, '#1a1c46'); g.fillStyle = G; g.fillRect(x - 10, -900, w + 10, 900 + H); for (let n = 0; n < 16; n++) R.star(x + 8 + RN[n] * 50, -130 + n * 23, 1.8, 0.9, now); oval(x + w / 2 - 5, H, w / 2 + 5, 11, '#3a3c78'); g.beginPath(); for (let n = 0; n < 40; n++) { const t = n * 0.42, r = 1 - n / 42; g.lineTo(x + w / 2 - 5 + Math.cos(t) * (w / 2 + 3) * r, H + Math.sin(t) * 10 * r); } g.strokeStyle = '#b9b6e0'; g.lineWidth = 1.6; g.stroke(); }
        S.flat(248, '#4a3440'); S.ridge(256, 12, '#3a2834', 0.016, 2); john(66, 268, { nod: -0.1, lean: -0.06, h1: [18, -54], h2: [14, -52], rim: 0.3 }); });
    },
    /** 山和海岛从原处移开 */
    hills({ now, p }) { const v = cam(p, now), m = p.mv, t = Math.sin(now * 20) * 1.4 * (m > 0.02 && m < 0.99 ? 1 : 0); wash(['#4a2a34', '#a8584a', '#eab088']); lens(v, 0.5, () => { const q = (x, y, k, c, d) => put(x, y + t, k, () => { poly([[-120, 90], [-70, 0], [-36, -34], [-8, -84], [26, -40], [66, -10], [120, 90]], c); poly([[-8, -84], [26, -40], [66, -10], [120, 90], [20, 90], [6, -20]], d); }); q(60 - m * 190, 170, 1.1, '#6d4450', '#543440'); q(230 + m * 40, 176 + m * 30, 1.25, '#7a4c54', '#5d3a44'); q(390 + m * 210, 170, 1.05, '#6d4450', '#543440'); }); lens(v, 0.8, () => { box(-1700, 196, 3800, 1200, '#3a4a6c'); for (let k = 0; k < 2; k++) S.sea(k, now, { base: 190, c: ['#3a4a6c', '#303f60'][k], storm: 0.25 }); }); lens(v, 1, () => { const x = lerp(170, 330, m), isl = (u, y, k) => put(u, y + t, k, () => { poly([[-96, 14], [-74, -16], [-40, -34], [-14, -26], [10, -52], [40, -30], [72, -18], [98, 14]], '#a98f72'); poly([[10, -52], [40, -30], [72, -18], [98, 14], [20, 14]], '#8a7058'); S.bush(-40, -30, 0.5); S.bush(46, -24, 0.4); limb([[-104, 14], [104, 14]], 'rgba(255,255,255,.6)', 3); }); isl(x, 236, 1); for (let n = 0; n < 5; n++) limb([[x - 120 - n * 26, 244 + (n % 2) * 8], [x - 104 - n * 26, 243 + (n % 2) * 8]], `rgba(255,255,255,${0.7 * m * (1 - n / 6)})`, 2.6); isl(lerp(60, -70, m), 214, 0.4); for (let k = 2; k < 5; k++) S.sea(k, now, { base: 226, c: ['#2a3856', '#24304c', '#1e2840'][k - 2], storm: 0.25 }); }); },
    run({ now, p }) {
      const v = cam(p, now); wash(['#2a1420', '#7a3630', '#d98a5a']); lens(v, 0.4, () => S.ridge(190, 40, '#5a3038', 0.011, 1)); lens(v, 1, () => { poly([[-1600, 262], [120, 258], [420, 232], [700, 190], [1900, 120], [1900, 1200], [-1600, 1200]], '#6d4a40'); poly([[430, 240], [470, 120], [540, 40], [700, -20], [1900, -100], [1900, 300], [430, 300]], '#4a3038'); R.curve([[520, 224], [512, 130, 560, 126], [606, 130, 604, 214]], '#140d14');
        const x = lerp(90, 330, p.x), y = (u) => 258 - Math.max(0, u - 120) * 0.087, go = p.x < 0.99; person('kingpurple', x, y(x) + 2, { step: now * 8, lean: 0.24, h1: [22, -58], h2: [-14, -52] }); for (const [d, w] of [[74, 'mastery'], [132, 'elder']]) person(w, x - d, y(x - d) + 2, { step: now * 8 + d, lean: 0.22, h1: [20, -56] });
        const u = ramp(p.drop, 0.25, 0.8), cx = lerp(150, 252, Math.min(1, u * 1.2)); if (p.drop > 0.2) { const cy = u < 1 ? lerp(150, y(258) + 8, u * u) : y(258) + 8; glow(cx, cy - 6, 26, 0.5); R.crown(cx, cy, 1.1, u * 2.4 + 0.3); } });
    },
    slaves({ now, p }) { const v = cam(p, now); wash(['#2a1420', '#7a3630', '#d98a5a']); lens(v, 0.4, () => S.ridge(190, 40, '#5a3038', 0.011, 1)); lens(v, 1, () => { S.flat(240, '#6d4a40'); poly([[470, 260], [500, 120], [580, 30], [760, -20], [1900, -60], [1900, 300], [470, 300]], '#4a3038'); A.crowd(-420, 460, 236, 26, now * 2, { k: 0.8, time: 'dusk', face: 1, arms: 0.3, spread: 5 }); const o = lerp(0, 120, p.x); for (const [x, w] of [[270, 'commander'], [214, 'richman'], [160, 'woman2'], [20, 'servant'], [-28, 'slave']]) person(w, x + o * 0.7, 256 + (Math.abs(x) % 3) * 4, { step: now * 8 + x, lean: 0.2, h1: [21, -56], h2: [-12, -50] }); put(76, 268, 1, () => { limb([[-70, -8], [70, 4]], '#8a5f3c', 5); limb([[-60, -20], [78, -8]], '#6b4530', 5); poly([[-34, -14], [34, -8], [28, -46], [-28, -52]], '#a8433f'); poly([[-34, -52], [34, -46], [20, -62], [-18, -66]], '#e0b060'); limb([[-10, -14], [-8, -48]], '#6d2b30', 2); }, 0.06); for (let n = 0; n < 8; n++) oval(-160 + n * 70, 262 + (n % 3) * 5, 46, 7, 'rgba(230,170,130,.18)'); }); },
    /** 山洞里面：外面的光从洞口进来，里面一排人影分不出是谁 */
    cave({ now, p }) {
      const v = cam(p, now), d = p.dark; wash(['#17101a', '#241824', '#2f202a']); lens(v, 1, () => { box(-1600, 250, 3600, 1200, '#1c131e'); glow(420, 170, 250, 0.7 * (1 - d * 0.5), '255,170,110'); R.curve([[372, 256], [360, 96, 432, 84], [506, 92, 500, 256]], '#e09a6a'); for (let n = 0; n < 9; n++) poly([[-200 + n * 88, -60], [-160 + n * 88, 40 + RN[n + 4] * 46], [-112 + n * 88, -60]], '#120c16'); for (let n = 0; n < 16; n++) limb([[-300 + n * 60, 60 + RN[n] * 60], [-276 + n * 60, 84 + RN[n] * 60]], 'rgba(255,190,140,.07)', 4);
        const L = [['kingpurple', 176, 1], ['slave', 214, -1], ['richman', 128, 1], ['servant', 86, 1], ['commander', 256, -1], ['woman2', 40, 1], ['elder', 300, -1], ['woman', -6, 1]]; const up = p.up; L.forEach(([w, x, f], n) => person(w, x, 252 + (n % 2) * 6, { face: f, sit: 1, seat: 12, legs: 'cross', lean: up > 0.5 ? -0.06 : 0.3, nod: up > 0.5 ? -0.24 : 0.3, h1: up > 0.5 ? [24, -76 - (n % 3) * 7] : [22, -40], h2: up > 0.5 ? [15, -72] : [18, -36], rim: 0 })); if (d > 0.02) { fade(d * 0.5, () => box(-1600, -900, 3600, 2400, '#120c18')); glow(430, 170, 120, 0.6, '255,170,110'); } if (up > 0.3) for (let n = 0; n < 12; n++) { const u = m1(now * 0.5 + RN[n]); limb([[30 + n * 26, 36 + u * 190], [30 + n * 26, 42 + u * 190]], `rgba(230,190,160,${0.5 * Math.sin(Math.PI * u)})`, 2); } });
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
