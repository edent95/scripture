// 《马可福音》第 15 章，「讲成故事」：前半在总督府，后半跟着被拉来背木头的西门。山头只在远处，三根木头的影子和一团慢慢暗下去的光，不画木头上的人；鞭打没有画面。
import { cl, lerp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { ACTS_FOLK } from './acts-stage.js';
import { GOSPEL_FOLK, LIGHT, PRAE, SKULL, TOMB, VAULT, gospelStage } from './gospel-stage.js';
import { RN, chain } from './people.js';

const wrap = (n, m) => ((n % m) + m) % m;
const V = (from, c, d, s, more = {}) => ({ ...GOSPEL_FOLK[from] ?? ACTS_FOLK[from] ?? FOLK[from], top: c, cloth: c, shade: d, sash: s, ...more });
/** 本章的配角：pilate 彼拉多、legion 兵、cent 百夫长、mary2 另一个马利亚、salome 撒罗米、a1–a5 人群里的人 */
const MORE = {
  legion: V('gsoldier', '#a83f3a', '#842f2b', '#e0b060', { turban: '#9ea3ad' }), cent: V('gsoldier', '#8c3a34', '#6a2b27', '#d8c79a', { turban: '#b4b8c0' }),
  centbare: V('gsoldier', '#8c3a34', '#6a2b27', '#d8c79a', { turban: undefined, hair: '#4a3a30' }),
  mary2: { ...FOLK.woman, top: '#5f8f7a', cloth: '#5f8f7a', shade: '#46705e', sash: '#e9dcc0', wrap: '#c9dfd2', band: '#46705e', skin: '#a26a44' }, salome: { ...FOLK.woman, top: '#8f5f8a', cloth: '#8f5f8a', shade: '#6e466a', wrap: '#e0cbe0', band: '#6e466a', hair: '#8a8078' },
  a1: V('taxman', '#8f6a4a', '#6d4f35', '#3a2a22'), a2: V('shepherd', '#6a7a8a', '#4f5d6b', '#c98a4a', { top: '#6a7a8a' }), a3: V('farmer', '#a8763f', '#835a2d', '#3f6f5a', { top: '#a8763f' }), a4: V('scribe2', '#7a5a78', '#5c425a', '#d9b060', { band: '#7a5a78' }), a5: V('brother', '#5f7f5a', '#476143', '#d9b060'),
};
const COATS = ['#6f5a48', '#7f6a8a', '#8a5a4a', '#5a7478', '#9a8258', '#6a7a58', '#a07a5a'], CAPS = ['#2a1c1a', '#d8ccb0', '#3a2a22', '#c2a878', '#8a8078', '#241a1a', '#b4beb8'];

const kit = (S, X, K) => {
  const { poly, limb, box, oval, glow, fade, put, lens, person, wash } = S, { A, tone, mix } = X, { g } = K;
  const go = (p, B, key, now) => (Math.abs((B.p[key] ?? p[key]) - p[key]) > 1.4 ? now * 7 : null);
  const headAt = (x, y, { k = 1, face = 1, lean = 0, nod = 0, sit = 0, seat = 14 } = {}) => { const hx = lerp(0, -4, sit) + Math.sin(lean) * 35, hy = lerp(-47, -seat, sit) - Math.cos(lean) * 35, n = lean * 0.55 + nod; return [x + face * k * (hx + Math.sin(n) * 15), y + k * (hy - Math.cos(n) * 15), n]; };
  /** 罗马兵：头盔、披风；spear 长矛 */
  const roman = (who, x, y, o = {}, { spear = 0, helm = 1 } = {}) => {
    const { k = 1, face = 1, lean = 0, sit = 0, seat = 14 } = o, sx = x + face * k * (lerp(0, -4, sit) + Math.sin(lean) * 35), sy = y - k * (lerp(47, seat, sit) + Math.cos(lean) * 35), h = o.h1 ?? [22, -52];
    if (!sit) poly([[sx + face * 6 * k, sy], [sx - face * 11 * k, sy + 2 * k], [sx - face * 20 * k, y - 18 * k], [sx - face * 2 * k, y - 16 * k]], who === 'cent' ? '#5a1d24' : '#7a2a2c');
    if (spear) { const a = x + face * k * h[0], b = y + k * h[1]; limb([[a, y], [a, b - 74 * k]], '#8a6238', 2.6 * k); poly([[a - 3.4 * k, b - 72 * k], [a, b - 88 * k], [a + 3.4 * k, b - 72 * k]], '#c9ced6'); }
    person(who, x, y, spear ? { ...o, h1: h } : o);
    if (helm) { const [hx, hy, n] = headAt(x, y, o); put(hx, hy, k, () => { const c = who === 'cent' ? '#c9ccd4' : '#9ea3ad'; poly([[-12, 1], [-11, -9], [-4, -15], [5, -15], [12, -8], [12, -5], [-2, -5], [-6, 4]], c); poly([[-6, -4], [-1, -4], [1, 8], [-4, 8]], c); limb([[-11, -4], [12, -5.4]], mix(c, '#4a3a3a', 0.35), 1.6); if (who === 'cent') poly([[-14, -6], [-13, -17], [-4, -23], [7, -22], [12, -15], [4, -15], [-4, -15], [-10, -8]], '#c8343a'); }, n * face, face); }
  };
  const kneel = (f0, x, y, o = {}) => { const f = o.face ?? 1; limb([[x - 3 * f, y - 4], [x - 21 * f, y - 3]], '#6a2b27', 8); g.save(); g.beginPath(); g.rect(x - 400, y - 600, 800, 600); g.clip(); f0(x, y + 25, o); g.restore(); };
  /** 从背后看的人群，站在镜头前面：up 0–1 多少拳头举着 */
  const mob = (v, x0, x1, y, now, { up = 0, rows = 2, seed = 0, step = 27 } = {}) => { const h = 560 / v.z; for (let r = 0; r < rows; r++) for (let x = x0 + (r % 2) * step * 0.5, n = 0; x < x1; x += step, n++) { if (x < v.cx - h || x > v.cx + h) continue; const i = (n * 5 + r * 31 + seed) % 190, bx = x + (RN[i] - 0.5) * 10, by = y + r * 17 + RN[i + 7] * 9 + Math.sin(now * (1.2 + up * 4) + i) * (0.6 + up * 1.6), c = COATS[i % 7], arm = cl((up - RN[i + 200] * 0.62) * 3);
    put(bx, by, 1, () => { if (arm > 0.03) { const s = i % 2 ? 1 : -1, w = Math.sin(now * 5 + i) * 3, e = [s * (15 + w * 0.3), lerp(16, -12, arm)], f = [s * (12 + w), lerp(30, -35, arm)]; limb([[s * 11, 8], e, f], '#a26a44', 6); limb([[s * 11, 8], e], c, 8.5); oval(f[0], f[1], 4.8, 5, '#a26a44'); } poly([[-17, 110], [-15, 10], [-8, 1], [8, 1], [15, 10], [17, 110]], c); poly([[3, 1], [8, 1], [15, 10], [17, 110], [6, 110]], mix(c, '#2a1c2a', 0.22)); oval(0, -8, 9, 10.6, CAPS[(i * 3 + r) % 7]); if (i % 3 === 0) poly([[-8.6, -7], [8.6, -7], [11, 12], [-11, 12]], CAPS[(i * 3 + r) % 7]); }); } };
  /** 那根横木，中点 (x, y)，长 w */
  const beam = (x, y, w, rot = 0) => put(x, y, 1, () => { box(-w / 2, -7, w, 14, '#6f4a32', 2); box(-w / 2, 1, w, 6, '#553624', 2); for (let n = 0; n < 6; n++) limb([[-w / 2 + 8 + n * w / 6.4, -3 + (n % 2) * 2], [-w / 2 + 20 + n * w / 6.4, -3.6 + (n % 2) * 2]], '#8a6246', 1.4); oval(w / 2, 0, 3, 7, '#a87c58'); }, rot);
  const thorns = (x, y, k = 1) => put(x, y, k, () => { for (let r = 0; r < 2; r++) limb(Array.from({ length: 17 }, (_, i) => { const t = (i / 16) * 6.283; return [Math.cos(t) * 15 + Math.sin(t * 5 + r * 2) * 1.4, Math.sin(t) * 5.4 + Math.cos(t * 4 + r * 3) * 1.4]; }), r ? '#7a6238' : '#5a4628', 2.4); for (let n = 0; n < 12; n++) { const t = (n / 12) * 6.283, c = Math.cos(t), s = Math.sin(t); limb([[c * 15, s * 5.4], [c * 21 + (n % 2) * 2, s * 9 - 3]], '#4a3820', 1.6); } });
  const robe = (x, y, k = 1) => put(x, y, k, () => { poly([[-46, 2], [-38, -10], [-20, -16], [-4, -10], [14, -18], [34, -10], [48, 1], [20, 6], [-18, 6]], '#6f2f7f'); poly([[14, -18], [34, -10], [48, 1], [20, 6], [6, 0]], '#54215f'); limb([[-44, 3], [-18, 6], [20, 6], [47, 2]], '#f0b451', 2); limb([[-20, -14], [-12, 2]], '#8a48a0', 2); limb([[2, -9], [0, 3]], '#8a48a0', 2); });
  /** 总督府里面的院子：一圈柱子 */
  const barrack = (v, now) => {
    wash(['#8fb0c4', '#c9cfc4', '#e6dcc0'], -140, 120); lens(v, 0.7, () => { box(-1600, 40, 3600, 200, '#c9b08a'); box(-1600, 30, 3600, 14, '#e6d3ae'); for (let n = -14; n < 22; n++) poly([[n * 40, 30], [n * 40 + 6, 16], [n * 40 + 34, 16], [n * 40 + 40, 30]], n % 2 ? '#b0664a' : '#a05a42'); box(-1600, 74, 3600, 150, '#7f6a5c'); for (let n = -14; n < 22; n++) A.pillar(n * 84 + 20, 222, 150, 16, '#ecdfc4'); box(-1600, 210, 3600, 40, '#c2aa84'); });
    lens(v, 1, () => { A.paving(228, '#cdb891', 'day', 72); for (const x of [-190, 470]) { limb([[x, 236], [x, 90]], '#8a6a3c', 4); S.banner(x, 128, 48, '#a83f3a', now, 0.7); } });
  };
  /** 城门口：左边是城门，路往右通到山头 */
  const cityGate = (v, now) => {
    S.sky('day', v, now, { sun: [330, 14, 14], hills: ['#a89a8c', '#96826e'], y: 184 });
    lens(v, 0.45, () => { poly([[330, 214], [400, 176], [470, 160], [540, 164], [640, 214]], '#a08a68'); S.flat(206, '#b8a274'); });
    lens(v, 1, () => { S.flat(230, '#c8ad7e'); for (let n = 0; n < 50; n++) oval(-700 + RN[n] * 1800, 240 + RN[n + 60] * 60, 5 + RN[n + 90] * 10, 2, n % 2 ? '#ab9068' : '#dcc496'); box(-1600, 30, 1750, 206, '#d2b88c'); for (let n = 0; n < 40; n++) box(-1480 + n * 42, 12, 26, 20, '#d2b88c'); for (let r = 0; r < 10; r++) { limb([[-1600, 48 + r * 20], [150, 48 + r * 20]], 'rgba(90,64,44,.2)', 1.4); for (let n = 0; n < 14; n++) limb([[-420 + n * 44 + (r % 2) * 22, 48 + r * 20], [-420 + n * 44 + (r % 2) * 22, 68 + r * 20]], 'rgba(90,64,44,.16)', 1.4); }
      for (const x of [-40, 150]) { box(x - 26, -30, 52, 268, '#c2a679'); for (const u of [-26, -6, 14]) box(x + u, -44, 12, 16, '#c2a679'); box(x + 10, -30, 16, 268, '#a88c62'); } g.beginPath(); g.moveTo(4, 238); g.lineTo(4, 128); g.arc(55, 128, 51, Math.PI, 0); g.lineTo(106, 238); g.closePath(); g.fillStyle = '#5f4a3c'; g.fill(); g.beginPath(); g.moveTo(18, 238); g.lineTo(18, 132); g.arc(55, 132, 37, Math.PI, 0); g.lineTo(92, 238); g.closePath(); g.fillStyle = '#e6cfa0'; g.fill(); box(18, 168, 26, 70, '#cdb184'); box(62, 180, 30, 58, '#c2a679'); });
  };
  /** 圣殿里面：那幅大幔子 */
  const shrine = (v, now, torn) => { wash(['#2a1f38', '#4a3a4a', '#6a5550'], -120, 230); lens(v, 0.9, () => { for (let r = 0; r < 12; r++) { limb([[-1500, -60 + r * 26], [1900, -60 + r * 26]], 'rgba(20,10,30,.3)', 1.6); for (let n = -22; n < 32; n++) limb([[n * 62 + (r % 2) * 31, -60 + r * 26], [n * 62 + (r % 2) * 31, -34 + r * 26]], 'rgba(20,10,30,.22)', 1.6); } for (const x of [40, 360, -160, 560, -360, 760]) A.pillar(x, 236, 330, 34, '#a8864e'); }); lens(v, 1, () => { X.curtain(200, -46, 236, 280, now, torn); box(-1600, 236, 3600, 900, '#4a3a40'); limb([[-1600, 237], [1900, 237]], '#8a6a4a', 2.4); if (torn > 0.05) poly([[196, 238], [204, 238], [204 + 90 * torn, 330], [196 - 90 * torn, 330]], `rgba(255,240,200,${0.3 * torn})`); for (const x of [72, 328]) X.lampstand(x, 244, 86, now, 1); }); };
  return { go, roman, kneel, mob, beam, thorns, robe, barrack, cityGate, shrine, headAt };
};

const cam = (cx, cy, z) => ({ cx, cy, z });
const START = {
  country: { ...cam(200, 140, 1.1) }, home: { ...cam(200, 140, 1.1) }, prae: { ...cam(200, 140, 1), lx: 60, pl: 0, up: 0, pr: 0, arms: 0, off: 0, st: 0 }, praeB: { ...cam(200, 130, 0.95), pl: 0, st: 0, up: 0, off: 0, wave: 0 }, sway: { ...cam(190, 150, 1.3), up: 0 }, shout: { ...cam(200, 120, 1.1), up: 0 }, shout2: { ...cam(200, 120, 1), up: 0.6 },
  cell: { ...cam(170, 150, 1.2) }, chain: { ...cam(210, 210, 2.2), w: 0, d: 0 }, camp: { ...cam(200, 140, 0.95), crown: 0, hail: 0, kn: 0, gone: 0 }, robe: { ...cam(200, 210, 1.8), lx: 250 },
  gate: { ...cam(170, 140, 0.95), sx: 330, hand: 0, look: 0, load: 0 }, steps: { ...cam(190, 170, 1.4) }, hill0: { ...cam(200, 140, 1.05), up: 0 }, cupp: { ...cam(200, 130, 1.6), no: 0 }, drop: { ...cam(200, 170, 1.5), d: 0 },
  skull: { ...cam(200, 130, 1), posts: 0, dark: 0, g: 0.9, sx: 60 }, skullB: { ...cam(240, 110, 1.5), posts: 1, dark: 0, g: 0.8, sx: 90 }, lots: { ...cam(200, 190, 1.5) }, pass: { ...cam(200, 140, 1.2), x: 60 }, scoff: { ...cam(200, 140, 1.6) }, palms: { ...cam(200, 140, 1) },
  noon: { ...cam(230, 110, 1.1), posts: 1, dark: 0, g: 0.6, sx: 80, hand: 0, cry: 0 }, heard: { ...cam(200, 130, 1.6) }, reed: { ...cam(190, 160, 1.5), up: 0 }, end: { ...cam(240, 110, 1.3), posts: 1, dark: 1, g: 0.8, sx: 80, hand: 0, cry: 0 }, veil: { ...cam(200, 110, 1), torn: 0 }, cent: { ...cam(200, 140, 1.4) },
  after: { ...cam(180, 130, 1.1), dark: 0.8 }, women: { ...cam(270, 150, 1.7), dark: 0.3 }, dusk: { ...cam(230, 120, 1) }, ask: { ...cam(180, 140, 1.1), jx: 40, in: 0, sur: 0 }, lay: { ...cam(200, 160, 1.3), q: 1 }, stone: { ...cam(270, 150, 1.1), open: 1 }, watch: { ...cam(100, 150, 1.6) }, night: { ...cam(200, 130, 1.1) },
};
export const BEATS = chain(START, [
  ['有个叫西门的人正从乡下', 'country', 7, cam(190, 150, 1.4)],
  ['把耶稣捆起来，交给了彼拉多', 'prae', 8, { ...cam(200, 145, 1.1), lx: 176 }],
  ['「你是犹太人的王吗？」', 'prae', 5, cam(300, 130, 2)],
  ['「这是你说的。」', 'prae', 5, cam(186, 150, 1.9)],
  ['一条接一条地告他', 'prae', 7, { ...cam(110, 150, 1.6), arms: 1 }],
  ['往前探了探身子', 'prae', 7, { ...cam(282, 134, 2.1), arms: 0, pl: 1 }],
  ['彼拉多坐了回去', 'prae', 6, { ...cam(230, 140, 1.25), pl: 0 }],
  ['人群涌了上来', 'praeB', 8, { ...cam(200, 150, 1.05), up: 0.3 }],
  ['牢里有个人叫巴拉巴', 'cell', 7, cam(150, 160, 1.7)],
  ['你们要我给你们释放这个', 'praeB', 8, { ...cam(260, 130, 1.6), st: 1, up: 0 }],
  ['祭司长走进人群里', 'sway', 8, { ...cam(210, 146, 1.7), up: 0.5 }],
  ['你们要我怎么处置', 'praeB', 7, { ...cam(270, 124, 2.1), st: 1, wave: 0.7 }],
  ['罗马人处死犯人的酷刑', 'shout', 6, { ...cam(200, 140, 1.4), up: 1 }],
  ['彼拉多愣了一下', 'praeB', 6, { ...cam(276, 122, 2.5), st: 1, wave: 0 }],
  ['他们只是喊得更响', 'shout2', 6, { ...cam(230, 122, 0.9), up: 1.4 }],
  ['彼拉多想讨好这群人', 'praeB', 8, { ...cam(220, 140, 1.2), st: 1, wave: 1, off: 1 }],
  ['一条链子掉在石板上', 'chain', 7, { ...cam(200, 190, 1.7), w: 1, d: 1 }],
  ['把全营的人都叫来看', 'camp', 7, cam(200, 145, 1.1)],
  ['用荆棘编了一顶冠冕', 'camp', 8, { ...cam(216, 130, 1.9), crown: 1 }],
  ['犹太人的王万岁', 'camp', 5, { ...cam(200, 140, 1.25), hail: 1 }],
  ['又一个接一个跪下来', 'camp', 7, { ...cam(180, 160, 1.4), hail: 0, kn: 1 }],
  ['紫袍被扯下来', 'robe', 7, { ...cam(180, 200, 1.7), lx: 330 }],
  ['西门刚走到城门口', 'gate', 8, { ...cam(210, 140, 1.15), sx: 262 }],
  ['路被人堵住了', 'gate', 6, { ...cam(210, 150, 1.4), sx: 236 }],
  ['一只手落在他肩上', 'gate', 6, { ...cam(230, 160, 2.2), hand: 1 }],
  ['西门看了看左边', 'gate', 6, { ...cam(236, 150, 2.6), look: 1 }],
  ['把一根木头压到他背上', 'gate', 8, { ...cam(236, 160, 1.7), look: 0, hand: 0, load: 1 }],
  ['只看得见前面那个人的脚印', 'steps', 8, cam(230, 196, 1.9)],
  ['到了一个叫各各他的地方', 'hill0', 8, { ...cam(220, 130, 1.25), up: 1 }],
  ['有人把调了没药的酒', 'cupp', 8, { ...cam(206, 140, 1.8), no: 1 }],
  ['西门把木头放下来', 'drop', 7, { ...cam(190, 160, 1.4), d: 1 }],
  ['他们把他钉在十字架上', 'skull', 8, { ...cam(240, 116, 1.15), posts: 1 }],
  ['西门退到了山坡下面', 'skull', 6, { ...cam(170, 140, 1.4), sx: 90 }],
  ['几个兵蹲在地上抽签', 'lots', 7, cam(200, 206, 2)],
  ['木头上挂着一块牌子', 'skullB', 7, { ...cam(316, 74, 2.6), g: 0.7 }],
  ['路过的人摇着头', 'pass', 7, { ...cam(190, 140, 1.4), x: 170 }],
  ['祭司长也在笑', 'scoff', 7, cam(210, 144, 1.9)],
  ['连和他一起被钉的人', 'skullB', 5, { ...cam(210, 128, 1.15), g: 0.6 }],
  ['西门张开手看了看', 'palms', 6, cam(200, 150, 1.2)],
  ['到了中午，天黑了', 'noon', 6, { ...cam(260, 96, 1.2), dark: 1 }],
  ['也只剩下一个影子', 'noon', 6, { ...cam(100, 150, 2), hand: 1 }],
  ['两个钟头。', 'noon', 7, { ...cam(220, 110, 0.95), g: 0.4, hand: 0 }],
  ['耶稣大声喊', 'noon', 7, { ...cam(262, 104, 1.7), g: 1.1, cry: 1 }],
  ['翻出来就是', 'noon', 8, { ...cam(130, 136, 1.7), g: 0.7, cry: 0.4 }],
  ['他在叫以利亚呢', 'heard', 7, cam(210, 140, 1.9)],
  ['把海绵蘸满酸酒', 'reed', 8, { ...cam(200, 130, 1.5), up: 1 }],
  ['耶稣又大喊一声，断了气', 'end', 8, { ...cam(258, 104, 1.5), g: 0 }],
  ['从上到下，裂成了两半', 'veil', 8, { ...cam(200, 120, 1.15), torn: 1 }],
  ['一个罗马百夫长', 'cent', 8, cam(206, 140, 1.9)],
  ['天慢慢亮回来', 'after', 8, { ...cam(220, 140, 1.15), dark: 0.3 }],
  ['有抹大拉的马利亚', 'women', 8, { ...cam(280, 150, 1.9), dark: 0.15 }],
  ['西门转身往城里走', 'home', 6, cam(200, 150, 1.6)],
  ['天一黑就是安息日', 'dusk', 6, cam(210, 130, 1.1)],
  ['有个人站在总督府门口', 'ask', 8, { ...cam(180, 144, 1.5), jx: 150 }],
  ['彼拉多很惊讶', 'ask', 8, { ...cam(270, 134, 1.6), jx: 236, in: 1, sur: 1 }],
  ['约瑟买了一块细麻布', 'lay', 8, { ...cam(196, 170, 1.8), q: 0.35 }],
  ['他用肩膀顶住一块大石头', 'stone', 8, { ...cam(290, 160, 1.4), open: 0 }],
  ['两个马利亚站在树下', 'watch', 7, cam(110, 150, 1.9)],
  ['太阳落下去了', 'night', 6, cam(220, 120, 0.95)],
]);

const sets = (K) => {
  const S = bibleStage(K, { ...ACTS_FOLK, ...GOSPEL_FOLK, ...MORE }), X = gospelStage(S, K), H = kit(S, X, K), { poly, limb, box, oval, glow, fade, put, lens, person } = S, { A, jesus, cup } = X, { crowd, little } = A, { go, roman, beam } = H, R = LIGHT.rim;
  const lit = (r = 0.5) => ({ rim: r, rimC: R }), br = (now, n = 0) => Math.sin(now * 1.3 + n) * 0.7;
  /** 彼拉多：坐着或站在台阶边上 */
  const pilate = (p, now, st = 0) => (st > 0.5 ? person('pilate', 268, PRAE.dais, { face: -1, breath: br(now), h1: p.wave > 0.3 ? [lerp(8, 34, p.wave), lerp(-40, -66, p.wave)] : undefined, h2: p.wave > 0.9 ? [22, -50] : undefined, lean: 0.05 }) : person('pilate', PRAE.seat, PRAE.dais, { face: -1, sit: 1, seat: PRAE.sitH, lean: 0.34 * (p.pl ?? 0), h1: p.pl > 0.5 ? [28, -48] : undefined, breath: br(now) }));
  const prae = ({ p, now, B }) => { const v = S.cam(p, now); X.praetorium(v, now, { time: 'dawn', crowd: 0 }); lens(v, 1, () => { pilate(p, now); roman('legion', 372, PRAE.dais, { face: -1 }, { spear: 1 }); const L = p.lx, st = go(p, B, 'lx', now), a = p.arms; for (const [w, x, n] of [['highpriest', 22, 0], ['scribe', 62, 1], ['pharisee', 100, 2]]) person(w, Math.min(x, L - 40 + n * 8 - (2 - n) * 30), 248, { face: 1, step: st && st + n, h1: a > 0.3 ? [34, -66 + Math.sin(now * 3 + n * 2) * 6 * a] : undefined, breath: br(now, n) }); jesus(L, 249, now, { bright: 0.85 }); for (const u of [0.42, 0.5]) limb([[L - 15, 249 - 104 * u + 8], [L, 249 - 104 * u + 12], [L + 15, 249 - 104 * u + 8]], '#b08a54', 3); limb([[L + 14, 208], [L + 34, 204]], '#b08a54', 2.6); roman('legion', L + 52, 248, { face: 1, step: st, ...lit(0.4) }); }); };
  const praeB = ({ p, now, B }) => { const v = S.cam(p, now); X.praetorium(v, now, { time: 'day', crowd: 0 }); lens(v, 1, () => { pilate(p, now, p.st); roman('legion', 384, PRAE.dais, { face: -1 }, { spear: 1 }); const o = p.off, L = 200 + 150 * o, m = o > 0.05 && o < 0.95; if (o < 0.97 || p.off > 0.9) { jesus(L, lerp(248, 212, cl(o * 3)), now, { bright: 0.8 }); roman('legion', L + 36, lerp(248, 212, cl(o * 3)), { face: 1, step: m ? now * 6 : null, ...lit(0.4) }); } H.mob(v, -520, p.st > 0.5 ? 150 : 176, 214, now, { up: p.up, seed: 4 }); if (p.st > 0.5) H.mob(v, 150, 176, 232, now, { up: p.up, seed: 9, rows: 1 }); }); };
  const shout = ({ p, now }) => { const v = S.cam(p, now); X.praetorium(v, now, { time: 'day', crowd: 0 }); lens(v, 1, () => { pilate(p, now); jesus(214, 240, now, { bright: 0.8, h: 92 }); H.mob(v, -620, 900, 196, now, { up: cl(p.up), rows: 3, seed: p.up > 1.1 ? 60 : 20 }); }); };
  /** 山头：三根木头的影子，和木头那里的一团光。g 光有多亮 */
  const hillGlow = (v, a, now) => lens(v, 0.5, () => { if (a > 0.01) { const y = 106; glow(258, y, 58, 0.75 * a, '255,206,120'); glow(258, y, 24, 0.9 * a, '255,240,200'); } });
  const board = (v) => lens(v, 0.5, () => { box(251, 84, 14, 7, '#cdb48a', 0.6); for (const u of [86.4, 88.6]) limb([[253, u], [263, u]], '#6a4a34', 0.7); });
  const skull = ({ p, now }) => { const v = S.cam(p, now); X.skull(v, now, { dark: p.dark, posts: p.posts, crowd: 12 }); hillGlow(v, p.g * p.posts, now); if (p.posts > 0.5) board(v); lens(v, 1, () => person('cyrene', p.sx, 248, { face: 1, breath: br(now), step: null })); };
  const dark = ({ p, now, B }) => { const v = S.cam(p, now); X.skull(v, now, { dark: p.dark, posts: p.posts, crowd: 12 }); hillGlow(v, p.g, now); if (p.cry > 0.05) lens(v, 0.5, () => { for (let n = 0; n < 9; n++) { const a = -2.9 + n * 0.33, u = wrap(now * 0.22 + n * 0.37, 1); limb([[258 + Math.cos(a) * (34 + u * 50), 106 + Math.sin(a) * (34 + u * 50)], [258 + Math.cos(a) * (46 + u * 58), 106 + Math.sin(a) * (46 + u * 58)]], `rgba(255,226,160,${0.6 * p.cry * (1 - u)})`, 1.6); } });
    lens(v, 1, () => { if (p.hand > 0.02) fade(p.hand, () => { for (const [x, y, k, h] of [[p.sx + 52, 250, 1, 1], [p.sx - 46, 246, 0.94, 0]]) put(x, y, k, () => { const c = '#15162c'; poly([[-14, 2], [-15, -40], [15, -40], [14, 2]], c); limb([[0, -40], [0, -60]], c, 30); limb([[0, -66], [0, -80]], c, 10); oval(1, -88, 9, 11, c); if (h) { oval(-2, -90, 11.5, 12.5, c); limb([[-7, -84], [-9, -62]], c, 9); } }); }); person('cyrene', p.sx, 248, { face: 1, breath: br(now), nod: 0.12 * p.hand, ...(p.g > 0.05 ? lit(0.3 * p.g) : {}) }); }); A.dim(0.42 * p.dark * (1 - 0.35 * cl(p.g)), '10,9,26'); };
  const three = (now, x, y, o = {}) => { person('salome', x + 72, y - 2, { face: -1, breath: br(now, 2), ...o }); person('mary2', x + 34, y, { face: -1, breath: br(now, 1), h1: [16, -62], ...o }); person('magdalene', x, y + 2, { face: -1, breath: br(now), h1: [13, -64], h2: [11, -60], ...o }); };
  return {
    country: ({ p, now }) => { const v = S.cam(p, now); X.road(v, now, { time: 'dawn', city: 1 }); lens(v, 1, () => { const x = 150; for (let n = 0; n < 9; n++) { const u = wrap(n * 97 - now * 26, 870) - 260; limb([[u, 272], [u + 3, 258]], '#8f9450', 2.4); oval(u + 40, 252, 6, 2, '#c4a878'); } person('cyrene', x, 252, { face: 1, step: now * 4.6, h1: [12, -78] }); limb([[x + 26, 146], [x - 34, 172]], '#8a5a34', 3.4); poly([[x - 46, 170], [x - 24, 164], [x - 16, 184], [x - 30, 194], [x - 48, 188]], '#c98a4a'); limb([[x - 40, 170], [x - 26, 168]], '#f0d9a0', 2.4); oval(x + 10, 174, 4, 4, '#7a4c33'); }); },
    home: ({ p, now }) => { const v = S.cam(p, now); X.road(v, now, { time: 'dusk', city: 1 }); lens(v, 1, () => { for (let n = 0; n < 9; n++) { const u = wrap(n * 97 - now * 18, 870) - 260; oval(u + 40, 254, 6, 2, '#a87f6a'); } person('cyrene', 180, 252, { face: 1, step: now * 3.2, nod: 0.28, lean: 0.06, h2: [16, -80] }); limb([[176, 170], [190, 173]], '#4a2c1e', 5); }); },
    prae, praeB, shout, shout2: shout,
    cell: ({ p, now }) => { const v = S.cam(p, now); A.prison(v, now, {}); lens(v, 1, () => { person('a5', 66, 246, { face: 1, sit: 1, seat: 12, nod: 0.5, lean: 0.2, breath: br(now, 2) }); person('a1', 232, 246, { face: -1, sit: 1, seat: 12, nod: 0.4, lean: 0.2, breath: br(now, 1) }); person('barabbas', 150, 246, { face: 1, breath: br(now), h1: [24, -58], h2: [20, -54], nod: -0.05 }); A.chainOf(160, 156, 173, 188, 4); limb([[168, 190], [176, 186]], '#8d929c', 5); }); },
    sway: ({ p, now }) => { const v = S.cam(p, now); X.praetorium(v, now, { time: 'day', crowd: 0 }); lens(v, 1, () => { crowd(-300, 420, 222, 26, now, { k: 1.5, seed: 22, spread: 6, arms: 0.2 + p.up * 0.4 }); const w = Math.sin(now * 1.4); person('a2', 300, 246, { face: -1, h1: p.up > 0.3 ? [18, -104 + w * 4] : undefined, breath: br(now, 2) }); person('scribe', 258, 248, { face: 1, lean: 0.12, h1: [28, -72], nod: 0.06 * w }); person('a3', 214, 246, { face: -1, nod: 0.1, breath: br(now, 3) }); person('highpriest', 168, 248, { face: 1, lean: 0.14, h1: [30, -70 + w * 3], breath: br(now) }); person('a4', 122, 246, { face: 1, breath: br(now, 1), h1: p.up > 0.3 ? [16, -104 - w * 4] : undefined }); person('a1', 340, 250, { face: -1, breath: br(now, 5) }); person('a5', 84, 250, { face: 1, breath: br(now, 4) }); }); },
    chain: ({ p, now }) => { const v = S.cam(p, now); X.praetorium(v, now, { time: 'day', crowd: 18, chair: 0 }); lens(v, 1, () => { const x = lerp(196, 96, p.w), d = p.d; roman('legion', 262, 248, { face: -1, h1: [26, -44] }); person('barabbas', x, 250, { face: -1, step: p.w < 0.97 ? now * 6 : null, h1: [18, -58], h2: [16, -52] }); const y = lerp(206, 258, cl(d * 2.4)); if (d > 0.42) A.chainOf(206, 260, 260, 260, 2); else A.chainOf(222, y - 6, 242, y - 6, 12); for (const u of [204, 262]) oval(u, 260, 6, 2.6, '#8d929c'); }); },
    camp: ({ p, now }) => { const v = S.cam(p, now); H.barrack(v, now); lens(v, 0.86, () => { for (let n = 0; n < 17; n++) { const x = -190 + n * 47; if (Math.abs(x - 200) < 34) continue; little(x, 228 + (n % 3) * 3, 1.9, n % 2 ? '#a83f3a' : '#8c3a34', { face: x < 200 ? 1 : -1, wrap: '#9ea3ad', arm: p.hail }); } }); lens(v, 1, () => { const L = 200, sw = Math.sin(now * 1.3) * 1.5, G = K.g; const side0 = (f) => { G.beginPath(); G.moveTo(L + f * 5, 162); G.quadraticCurveTo(L + f * 20, 166, L + f * 22, 186); G.bezierCurveTo(L + f * 24, 206, L + f * 27 + sw, 226, L + f * 34 + sw, 246); G.quadraticCurveTo(L + f * 24 + sw, 252, L + f * 11, 248); G.bezierCurveTo(L + f * 15, 220, L + f * 12, 192, L + f * 3, 174); G.closePath(); }; jesus(L, 246, now, { bright: 0.75 }); for (const f of [-1, 1]) { side0(f); G.fillStyle = f < 0 ? '#6f2f7f' : '#5c2769'; G.fill(); limb([[L + f * 34 + sw, 246], [L + f * 24 + sw, 249.5], [L + f * 12, 248]], '#f0b451', 2.2); limb([[L + f * 15, 178], [L + f * 19, 208], [L + f * 24 + sw, 242]], '#8a48a0', 1.8); } oval(L - 1, 168, 4.6, 4.6, '#f0b451'); const c = p.crown, h = p.hail, k = p.kn;
      if (c > 0.05 && c <= 1) { const y = lerp(120, 146, c); if (c > 0.5) H.thorns(L, y, 0.95); }
      const side = [[142, 1], [104, 1], [lerp(262, 246, cl(c)) + 14 * cl(h + k), -1], [300, -1]]; side.forEach(([x, f], n) => { const dn = k > 0.5 && n !== 3, o = { face: f, breath: br(now, n), ...lit(0.35) }; if (dn) H.kneel((a, b, q) => roman('legion', a, b, q), x, 252, { ...o, lean: 0.36, nod: 0.2, h1: [24, -34], h2: [22, -30] }); else if (n === 2 && h < 0.3 && k < 0.3) { roman('legion', x, 250, { ...o, h1: [34, -98], h2: [30, -92] }); if (c <= 0.5) H.thorns(x - 38, 150, 0.95); } else roman('legion', x, 250, { ...o, h1: h > 0.3 ? [16, -106 + Math.sin(now * 6 + n) * 3] : n === 0 ? [27, -56] : undefined, h2: n === 0 && h < 0.3 ? [27, -46] : undefined }, { spear: n === 3 && h < 0.3 }); });
       }); },
    robe: ({ p, now, B }) => { const v = S.cam(p, now); H.barrack(v, now); lens(v, 1, () => { const L = p.lx, st = go(p, B, 'lx', now); jesus(L, 240, now, { bright: 0.8 }); roman('legion', L - 40, 240, { face: 1, step: st, ...lit(0.3) }); roman('legion', L + 42, 240, { face: 1, step: st, ...lit(0.3) }); H.robe(168, 262, 1.2); }); },
    gate: ({ p, now, B }) => { const v = S.cam(p, now); H.cityGate(v, now); lens(v, 0.9, () => crowd(120, 300, 236, 12, now, { k: 1.6, seed: 70, spread: 6 })); lens(v, 1, () => {
      jesus(150, 247, now, { bright: 0.7, lean: 0.1 }); roman('legion', 112, 248, { face: 1, ...lit(0.3) }, { spear: 1 }); person('a4', 60, 248, { face: 1, breath: br(now, 1) }); const x = p.sx, turn = p.look > 0.05 && p.look < 0.98 ? (Math.sin(p.look * 9) > 0 ? 1 : -1) : p.look >= 0.98 ? (Math.sin(now * 1.5) > 0 ? 1 : -1) : -1, l = p.load;
      if (p.hand > 0.05 && l < 0.4) roman('legion', x + 52, 250, { face: -1, h1: [38, -78], breath: br(now, 1) }); else if (l > 0.3) { roman('legion', x + 66, 250, { face: -1, h1: [30, -84], h2: [28, -78], breath: br(now, 1) }); } else roman('legion', x + 96, 250, { face: -1 });
      if (l > 0.3) { beam(x + 4, 252 - 84, 128, 0.2); person('cyrene', x, 252, { face: -1, lean: 0.5, nod: -0.1, h1: [34, -66], h2: [30, -60] }); oval(x - 33, 184, 5, 5, '#7a4c33'); } else person('cyrene', x, 252, { face: turn, step: go(p, B, 'sx', now), breath: br(now), h1: p.look > 0.3 ? [16, -62] : undefined }); }); },
    steps: ({ p, now }) => { const v = S.cam(p, now); X.road(v, now, { time: 'day', city: 0 }); lens(v, 1, () => { const o = now * 24; for (let n = 0; n < 9; n++) { const u = wrap(n * 97 - o, 870) - 260; oval(u, 268, 7, 2.2, '#c4a878'); limb([[u + 30, 278], [u + 33, 266]], '#8f9450', 2.4); } for (let n = 0; n < 12; n++) { const x = wrap(n * 34 - o, 408) - 20; if (x > 196 && x < 330) { const y = n % 2 ? 254 : 260; glow(x, y, 15, 0.7, '255,214,130'); oval(x, y, 7, 2.7, '#fff0c0'); oval(x + 7.4, y - 0.6, 2.2, 1.6, '#fff0c0'); } } jesus(346, 254, now, { bright: 0.7, lean: 0.2 }); const bob = Math.abs(Math.cos(now * 3.6)) * 1.6; beam(172, 172 - bob, 136, -0.2); person('cyrene', 176, 256, { face: 1, lean: 0.56, nod: 0.3, step: now * 3.6, h1: [34, -66], h2: [30, -62] }); oval(209, 188 - bob, 5, 5, '#7a4c33'); }); },
    hill0: ({ p, now }) => { const v = S.cam(p, now); X.skull(v, now, { posts: 0, crowd: 0 }); lens(v, 0.5, () => { const u = p.up; for (let n = 0; n < 9; n++) { const t = cl(u * 1.1 - n * 0.055), x = lerp(60, 250, t) + (n % 2) * 3, X0 = SKULL.hill, y = x < X0 - 150 ? lerp(214, 178, cl((x - X0 + 260) / 110)) : x < X0 - 74 ? lerp(178, 146, (x - X0 + 150) / 76) : lerp(146, 137, cl((x - X0 + 74) / 60)); if (n === 2) { glow(x, y - 7, 24, 0.9, '255,226,150'); oval(x, y - 7, 2.6, 7, '#fff4d0'); } else { little(x, y + 1, 0.5, n % 3 ? '#a83f3a' : '#a8783f', { face: 1, wrap: n % 3 ? '#9ea3ad' : null }); if (n === 3) limb([[x - 9, y - 9], [x + 7, y - 13]], '#5a3a28', 2); } } }); },
    cupp: ({ p, now }) => { const v = S.cam(p, now); X.skull(v, now, { posts: 0, crowd: 0 }); lens(v, 1, () => { jesus(160, 248, now, { bright: 0.7, lean: -0.35 * p.no }); roman('legion', 246, 249, { face: -1, h1: [36, -66], breath: br(now), ...lit(0.4) }); cup(207, 188, 1.2); }); },
    drop: ({ p, now }) => { const v = S.cam(p, now); X.skull(v, now, { posts: 0, crowd: 0 }); lens(v, 1, () => { const d = p.d, u = cl(1 - Math.abs(d - 0.4) * 2.4); roman('legion', 330, 248, { face: 1, breath: br(now) }, { spear: 1 }); if (d < 0.55) { person('cyrene', 180, 250, { face: 1, lean: lerp(0.5, 0.75, u), h1: [34, lerp(-66, -40, u)] }); beam(lerp(176, 232, u), lerp(168, 236, u), 130, lerp(-0.2, 0, u)); } else { beam(238, 252, 130, 0); person('cyrene', 160, 250, { face: 1, breath: br(now), h1: [-2, -76], nod: 0.15 }); } }); },
    skull, skullB: skull, noon: dark, end: dark,
    lots: ({ p, now }) => { const v = S.cam(p, now); X.skull(v, now, { posts: 0, crowd: 0 }); lens(v, 1, () => { X.cloak(200, 262, 1.1, '#d8c8a4', '#b39f78'); const t = wrap(now, 3); for (const [x, f, n] of [[128, 1, 0], [272, -1, 1]]) roman('legion', x, 258, { face: f, sit: 1, seat: 15, lean: 0.3, nod: 0.1, h1: n === 0 ? [34, -22 - (t < 1 ? 14 * t : 0)] : [30, -18], breath: br(now, n) }); person('legion', 330, 258, { face: -1, sit: 1, seat: 15, lean: 0.2, breath: br(now, 3) }); const k = cl(t - 1), fly = k < 1 ? 1 - k : 0; for (let n = 0; n < 5; n++) { const x = lerp(166, 184 + n * 9, k), y = lerp(236, 256 + (n % 2) * 4, k) - Math.sin(Math.PI * k) * 26; if (t > 1) put(x, y, 1, () => box(-4, -2, 8, 4, n % 2 ? '#f3ead2' : '#8a5a34', 1.4), fly * (n + 2) * 1.6 + n); } }); },
    pass: ({ p, now }) => { const v = S.cam(p, now); X.skull(v, now, { posts: 1, crowd: 8 }); hillGlow(v, 0.7, now); lens(v, 1, () => { [['a5', 0], ['a4', 56], ['a2', 108]].forEach(([w, o], n) => { const x = p.x + o; person(w, x, 250, { face: 1, step: p.x < 168 ? now * 5 + n : null, nod: Math.sin(now * 3.4 + n * 2) * 0.16, h1: n === 1 ? [30, -88 + Math.sin(now * 3) * 3] : undefined, breath: br(now, n) }); }); }); },
    scoff: ({ p, now }) => { const v = S.cam(p, now); X.skull(v, now, { posts: 1, crowd: 6 }); hillGlow(v, 0.65, now); lens(v, 1, () => { const q = Math.abs(Math.sin(now * 5)) * 1.8; person('highpriest', 178, 250, { face: 1, breath: q, nod: -0.12, h1: [15, -58] }); person('scribe', 236, 250, { face: -1, breath: Math.abs(Math.sin(now * 5 + 1)) * 1.6, lean: 0.08, h1: [20, -66] }); person('pharisee', 280, 250, { face: -1, breath: br(now, 2) }); }); },
    palms: ({ p, now }) => { const v = S.cam(p, now); X.skull(v, now, { posts: 0, crowd: 0 }); A.dim(0.2, '40,24,20'); lens(v, 1, () => { for (const f of [-1, 1]) put(200 + f * 56, 176 + Math.sin(now * 1.2 + f) * 1.4, 1.15, () => { limb([[10, 130], [2, 40]], '#a8783f', 54); limb([[4, 60], [0, 24]], '#6b4029', 34); const c = '#a8745a', d = '#7a4c33'; for (const [a, b, l] of [[-19, -12, 40], [-7, -18, 47], [6, -17, 44], [18, -10, 35]]) { limb([[a * 0.9, b + 10], [a * 1.24, b - l]], d, 13.4); limb([[a * 0.9, b + 10], [a * 1.24, b - l]], c, 10.6); limb([[a * 1.04 - 4, b - l * 0.46], [a * 1.04 + 5, b - l * 0.46]], d, 1.2); } limb([[-20, 18], [-40, -4], [-44, -20]], d, 14); limb([[-20, 18], [-40, -4], [-44, -20]], c, 11); oval(0, 6, 27, 29, d); oval(0, 5, 25, 27, c); for (const y of [-6, 2, 10]) limb([[-19, y + 3], [20, y - 5]], '#8a3f34', 3); limb([[-14, 20], [-4, 6], [-10, -12]], d, 1.3); }, f * 0.12, f); }); },
    heard: ({ p, now }) => { const v = S.cam(p, now); X.skull(v, now, { posts: 1, crowd: 8, dark: 1 }); hillGlow(v, 0.55, now); lens(v, 1, () => { person('a1', 176, 250, { face: 1, breath: br(now), h1: [30, -96 + Math.sin(now * 2) * 2], rim: 0.35, rimC: '150,160,220' }); person('a5', 238, 250, { face: 1, nod: -0.16, breath: br(now, 1), h1: [12, -84], rim: 0.35, rimC: '150,160,220' }); }); A.dim(0.2, '10,9,26'); },
    reed: ({ p, now }) => { const v = S.cam(p, now); X.skull(v, now, { posts: 1, crowd: 8, dark: 1 }); hillGlow(v, 0.55, now); lens(v, 1, () => { const u = p.up, x = lerp(96, 176, u), hx = x + lerp(22, 28, u), hy = lerp(200, 164, u), tx = hx + lerp(16, 46, u), ty = lerp(240, 92, u); S.jar(104, 252, 1, '#8a5a40'); limb([[hx - 6, hy + 26], [tx, ty]], '#c9a85a', 3.4); oval(tx, ty - 4, 9, 7.4, '#d9c08a'); for (let n = 0; n < 5; n++) oval(tx - 5 + n * 2.6, ty - 6 + (n % 2) * 4, 1.2, 1.2, '#a88c54'); if (u > 0.6) for (let n = 0; n < 2; n++) { const q = wrap(now * 0.8 + n * 0.5, 1); oval(tx, ty + 6 + q * 40, 1.4, 2.4, `rgba(190,90,100,${0.8 * (1 - q)})`); } person('a2', x, 250, { face: 1, step: u > 0.05 && u < 0.97 ? now * 9 : null, h1: [hx - x, hy - 250], h2: [hx - x - 5, hy - 236], rim: 0.35, rimC: '150,160,220' }); }); A.dim(0.16, '10,9,26'); },
    veil: ({ p, now }) => { const v = S.cam(p, now); H.shrine(v, now, p.torn); },
    cent: ({ p, now }) => { const v = S.cam(p, now); X.skull(v, now, { posts: 0, crowd: 0, dark: 0.72 }); lens(v, 1, () => { const x = 206; person('centbare', x, 250, { face: 1, nod: -0.1, breath: br(now), h1: [18, -56], h2: [15, -50], rim: 0.5, rimC: '190,196,236' }); put(x + 26, 192, 1, () => { poly([[-12, 4], [-11, -7], [-3, -13], [6, -13], [13, -6], [13, 4]], '#c9ccd4'); poly([[-14, -5], [-10, -16], [0, -21], [10, -18], [13, -11], [4, -13], [-6, -11]], '#c8343a'); limb([[-12, 3], [13, 3]], '#7a7f8a', 2); }); roman('legion', 306, 250, { face: 1, nod: 0.3 }, { spear: 1 }); }); A.dim(0.12, '10,9,26'); },
    after: ({ p, now }) => { const v = S.cam(p, now); X.skull(v, now, { posts: 1, crowd: 4, dark: 0 }); A.dim(p.dark * 0.55, '16,14,40'); lens(v, 0.86, () => { for (const [x, c, w] of [[262, '#a8433f', '#e5a89a'], [284, '#6f7fa8', '#cdd6ea'], [306, '#7f9460', '#dbe3c2'], [334, '#8a7a94', '#cfc4d6'], [352, '#a87a5a', '#e2cfb0']]) little(x, 236 + (x % 4), 1.75, X.mix(c, '#100f22', p.dark * 0.7), { face: -1, wrap: X.mix(w, '#100f22', p.dark * 0.7), skin: X.mix('#a26a44', '#100f22', p.dark * 0.7) }); }); lens(v, 1, () => person('cyrene', 100, 252, { face: 1, breath: br(now) })); A.dim(p.dark * 0.2, '10,9,26'); },
    women: ({ p, now }) => { const v = S.cam(p, now); X.skull(v, now, { posts: 1, crowd: 0, dark: 0 }); A.dim(p.dark * 0.6, '16,14,40'); lens(v, 0.9, () => crowd(330, 420, 240, 4, now, { k: 1.8, seed: 91, spread: 4, face: -1 })); lens(v, 1, () => three(now, 236, 250)); },
    dusk: ({ p, now }) => { const v = S.cam(p, now); X.skull(v, now, { posts: 1, crowd: 3, time: 'dusk' }); lens(v, 1, () => { three(now, 40, 250); }); },
    ask: ({ p, now, B }) => { const v = S.cam(p, now); X.praetorium(v, now, { time: 'dusk', crowd: 0 }); lens(v, 1, () => { const x = p.jx, y = x < 172 ? 249 : lerp(246, PRAE.dais, cl((x - 172) / 42)); if (p.in > 0.05) { pilate({ pl: 0.7 * p.sur }, now); person('cent', 376, PRAE.dais, { face: -1, breath: br(now, 1), h1: [16, -52] }); } roman('legion', 262, PRAE.dais, { face: -1, a: 1 - p.in }, { spear: p.in < 0.3, helm: p.in < 0.3 }); person('arimathea', x, y, { face: 1, step: go(p, B, 'jx', now), h1: p.in > 0.7 ? [28, -58] : [13, -60], h2: [12, -54], nod: 0.08, breath: br(now) }); }); },
    lay: ({ p, now }) => { const v = S.cam(p, now); X.vault(v, now, { glow: 0.3, linen: 0, night: 0.4 }); lens(v, 1, () => { const q = p.q; glow(214, 180, 70, 0.3 + 0.35 * q, '255,226,160'); for (let n = 0; n < 4; n++) { const w = 25 - n * 1.4, y = 197 - n * 7, u = n % 2; poly([[212 - w, y], [212 - w, y - 6.4], [212 + w, y - 6.4], [212 + w, y]], u ? '#e6dcc4' : '#f4ecda'); limb([[212 - w + 2, y - 0.6], [212 + w - 2, y - 0.6]], '#cdbf9f', 1.2); oval(212 + (u ? -w : w), y - 3.2, 3, 3.2, u ? '#d3c8b0' : '#e6dcc4'); } person('arimathea', 98, 244, { face: 1, lean: 0.34, nod: 0.24, h1: [40, -52], h2: [36, -50], breath: br(now), ...lit(0.4) }); S.oil(318, 196, 1, now, 1); }); },
    stone: ({ p, now }) => { const v = S.cam(p, now); X.tomb(v, now, { time: 'dusk', open: p.open, glow: 0.12 * p.open }); lens(v, 1, () => { const sx = TOMB.door + 92 * p.open, m = p.open > 0.03 && p.open < 0.97; person('arimathea', sx + 66, 246, { face: -1, lean: 0.5, step: m ? now * 4 : null, h1: [30, -62], h2: [28, -52], breath: br(now) }); }); },
    watch: ({ p, now }) => { const v = S.cam(p, now); X.tomb(v, now, { time: 'dusk', open: 0 }); lens(v, 1, () => { X.olive(24, 244, 1.25, now, 'dusk'); person('mary2', 84, 248, { face: 1, breath: br(now, 1), h1: [15, -60] }); person('magdalene', 126, 250, { face: 1, breath: br(now), h1: [13, -64], h2: [11, -60] }); }); },
    night: ({ p, now }) => { const v = S.cam(p, now); X.tomb(v, now, { time: 'night', open: 0 }); },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
