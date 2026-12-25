// 《列王纪上》第 6 章，「讲成故事」的写法：第 5 章那个石匠（虚构）跟着自己凿的石头来到工地，那里听不见锤子声；七年里石头先被土盖住，再被木头盖住，再被金子盖住；完工那天他走到那块石头上面。中间一段是所罗门一个人听见的话。
// 上帝只画从上面来的光。城和屋顶用 kings-stage / david-stage；工地、楼梯、殿里面、内殿、殿门、葡萄架画在这里。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { DAVID_FOLK } from './david-stage.js';
import { KINGS_FOLK, kingsStage, storyboard } from './kings-stage.js';
import { RN } from './people.js';

const M = { w: 'mason', x: 176, y: 244 };
const BASE = { cart: {}, site: { q: 0 }, trench: { down: 0, soil: 0 }, stair: {}, top: {}, open: { light: 0 }, nave: { cedar: 1, gold: 1, dim: 0 }, debir: { light: 0, lx: 200 }, door: { shut: 1 }, home: {}, front: {} };
const { BEATS, START, paint } = storyboard(BASE, [
  ['牛车进了耶路撒冷', 'cart', 7, { cx: 200, cy: 150, z: 1.05 }],
  ['山顶上拉着绳子', 'site', 8, { cx: 200, cy: 146, z: 0.92, cast: { m: { ...M, x: 96, from: 20 } } }],
  ['旁边的人按住他的手', 'site', 7, { cx: 176, cy: 186, z: 2.3, cast: { m: { ...M, x: 150, lean: 0.16, h1: [28, -44], hold: 'hammer', carry: 1 }, o: { w: 'gebal', x: 204, y: 246, f: -1, h1: [26, -45], h2: [16, -40] } } }],
  ['却没有敲打的声音', 'site', 8, { cx: 200, cy: 140, z: 0.8, q: 0.12, cast: { m: { h1: undefined, lean: 0, hold: undefined }, o: { x: 330, f: 1, h1: undefined, h2: undefined } } }],
  ['任何铁器的声音', 'site', 7, { cx: 250, cy: 126, z: 1.35, q: 0.3 }],
  ['把它往坑里放', 'trench', 8, { cx: 200, cy: 166, z: 0.98, down: 1 }],
  ['他跳下去，把手掌', 'trench', 7, { cx: 206, cy: 194, z: 2.1, press: 1, soil: 0 }, { down: 1 }],
  ['墙一年一年高起来', 'site', 8, { cx: 210, cy: 122, z: 0.95, q: 0.9, rooms: 1, cast: { m: { w: 'mason', x: 60, y: 246, h1: [8, -88], hold: 'plank', carry: 1 } } }, { q: 0.3 }],
  ['走这道楼梯，一圈', 'stair', 8, { cx: 200, cy: 136, z: 1.3 }],
  ['他已经站在顶上了', 'top', 7, { cx: 190, cy: 146, z: 1.15, cast: { m: { w: 'mason', x: 184, y: 240, h1: [16, -84], nod: -0.1 } } }],
  ['所罗门一个人来了', 'open', 7, { cx: 190, cy: 142, z: 0.95, cast: { sol: { w: 'solomon', x: 176, from: 40, t: 5, y: 243 } } }],
  ['耶和华的话传给他', 'open', 7, { cx: 180, cy: 116, z: 1, light: 0.8, cast: { sol: { nod: -0.3 } } }],
  ['也没有提金子', 'open', 7, { cx: 190, cy: 160, z: 1.7, light: 1, cast: { sol: { nod: -0.22, h1: [18, -58] } } }],
  ['在基遍的那个梦里', 'open', 6, { cx: 182, cy: 150, z: 2.7, light: 0.7, cast: { sol: { nod: 0.12, h1: [9, -56] } } }],
  ['我要住在以色列人中间', 'open', 8, { cx: 200, cy: 120, z: 0.8, light: 1, folk: 1, cast: { sol: { nod: -0.2, h1: undefined } } }],
  ['他还站在没有完工的墙中间', 'open', 6, { cx: 170, cy: 150, z: 1.3, light: 0, folk: 0, dark: 1, cast: { sol: { nod: 0.1 } } }],
  ['帮他们抬板子', 'nave', 7, { cx: 120, cy: 150, z: 1.05, cedar: 0.42, gold: 0, work: 1, cast: { m: { w: 'mason', x: 66, y: 246, h1: [6, -90], h2: [2, -90], hold: 'board', from: -20, carry: 1 }, c: { w: 'carpenter', x: 168, y: 246, from: 82, h1: [6, -90], h2: [2, -90], carry: 1 } } }, { cedar: 0.34, gold: 0 }],
  ['在上面雕野瓜', 'nave', 7, { cx: 154, cy: 118, z: 2.4, cedar: 0.62, gold: 0, carve: 1, cast: { c: { w: 'carpenter', x: 122, y: 246, h1: [28, -98], h2: [20, -90], hold: 'knife' } } }, { cedar: 0.6, gold: 0 }],
  ['一块石头也看不见', 'nave', 7, { cx: 230, cy: 140, z: 0.95, cedar: 1, gold: 0, cast: { m: { w: 'mason', x: 130, y: 246, nod: -0.12 } } }, { cedar: 0.5, gold: 0 }],
  ['心里有点不是滋味', 'nave', 6, { cx: 140, cy: 148, z: 2.4, cedar: 1, gold: 0, cast: { m: { nod: 0.18, h1: [30, -62] } } }],
  ['后来金匠也来了', 'nave', 8, { cx: 220, cy: 140, z: 0.98, cedar: 1, gold: 0.62, foil: 1, cast: { m: { w: 'mason', x: 20, y: 246 }, a: { w: 'goldsmith', x: 250, y: 246, h1: [28, -86], h2: [22, -70], hold: 'foil' }, b: { w: 'goldsmith2', x: 304, y: 246, f: -1, h1: [26, -56], h2: [18, -50], hold: 'foil' } } }, { cedar: 1, gold: 0.36 }],
  ['他低头看看自己', 'nave', 6, { cx: 70, cy: 178, z: 2.6, gold: 1, cast: { m: { x: 66, nod: 0.42, h1: [15, -52], h2: [10, -44], dust: 1 } } }],
  ['抬一根木头进内殿去', 'nave', 7, { cx: 340, cy: 150, z: 1.15, cast: { m: { w: 'mason', x: 318, from: 210, y: 246, h1: [6, -90], hold: 'board', carry: 1 }, c: { w: 'carpenter', x: 420, y: 246, from: 312, h1: [6, -90], carry: 1 } } }, { cedar: 1, gold: 1 }],
  ['他举起了灯', 'debir', 7, { cx: 190, cy: 190, z: 1.9, light: 0.28, lx: 178, cast: { m: { w: 'mason', x: 160, y: 262, k: 0.6, h1: [24, -78], hold: 'lamp', carry: 1 } } }, { light: 0.05 }],
  ['头顶上亮起了翅膀', 'debir', 7, { cx: 200, cy: 142, z: 1.2, light: 0.75, cast: { m: { nod: -0.35 } } }],
  ['每一个都有五米高', 'debir', 7, { cx: 130, cy: 128, z: 1.7, light: 0.85 }],
  ['翅膀碰着翅膀', 'debir', 7, { cx: 200, cy: 96, z: 2.5, light: 0.95, cast: { m: { x: 200 } } }],
  ['翅膀底下是一块空地', 'debir', 7, { cx: 200, cy: 172, z: 1.5, light: 0.8, cast: { m: { x: 96 }, c: { w: 'carpenter', x: 60, y: 264, k: 0.6 } } }],
  ['看见脚底下也有一盏灯', 'debir', 7, { cx: 104, cy: 256, z: 2.7, light: 0.75, shine: 1, cast: { m: { x: 98, nod: 0.4, h1: [20, -56] }, c: null } }],
  ['门是最后装的', 'door', 7, { cx: 200, cy: 136, z: 1.1, shut: 1 }],
  ['殿完工了，和当初', 'front', 8, { cx: 230, cy: 134, z: 0.9 }],
  ['女儿还抱在手里', 'home', 8, { cx: 196, cy: 146, z: 1.15 }],
  ['他最后一次走进去', 'nave', 7, { cx: 40, cy: 146, z: 1.05, cast: { m: { w: 'mason', x: 26, from: -130, t: 5, y: 246 } } }, { cedar: 1, gold: 1 }],
  ['数到第九步', 'nave', 7, { cx: 180, cy: 180, z: 1.7, cast: { m: { x: 176, t: 5, nod: 0.3 } } }],
  ['他那块石头就在这底下', 'nave', 8, { cx: 190, cy: 246, z: 1.3, below: 1, cast: { m: { nod: 0.4 } } }],
  ['把手掌按在地上', 'nave', 7, { cx: 196, cy: 226, z: 2.8, below: 0, press: 1, cast: { m: null } }],
  ['他知道它在', 'nave', 6, { cx: 186, cy: 150, z: 0.85 }],
  ['他走出来，把门合上', 'door', 7, { cx: 200, cy: 142, z: 1.0, shut: 1, out: 1 }, { shut: 0.35 }],
  ['翅膀底下的那块地方，还空着', 'debir', 8, { cx: 200, cy: 166, z: 1.3, light: 0.42, bare: 1 }, { light: 0.7 }],
]);

export { BEATS };

const sets = (K) => {
  const Q = (b, m) => ({ ...FOLK[b], ...m });
  const S = bibleStage(K, { ...DAVID_FOLK, ...KINGS_FOLK,
    mason: Q('servant', { skin: '#a26a44', hair: '#2a1c1a', cloth: '#bfae94', top: '#bfae94', shade: '#978770', sash: '#b8553a', band: '#b8553a' }),
    gebal: Q('man2', { cloth: '#7a6f9a', top: '#7a6f9a', shade: '#5d5479', sash: '#e0b060', wrap: undefined, gown: 0 }), carpenter: Q('servant', { hair: '#5a4636', beard: '#5a4636', cloth: '#6f8f6a', top: '#6f8f6a', shade: '#547050', sash: '#c98a4a' }),
    goldsmith: Q('man', { cloth: '#4f7a9f', top: '#4f7a9f', shade: '#3b5d7b', sash: '#f0c46a', turban: '#f1ead8' }), goldsmith2: Q('man2', { cloth: '#a8503f', top: '#a8503f', shade: '#83392c', sash: '#f0c46a' }), girl: Q('child', { cloth: '#d9824a', top: '#d9824a', shade: '#b3642f', sash: '#f4dca0' }) });
  const G = kingsStage(S), { poly, limb, box, oval, glow, put, lens, cam, person } = S, cyc = (x) => ((x % 1) + 1) % 1;
  const stone = (x, y, w, h, c = '#e6d6b4') => { box(x, y, w, h, c, 1); poly([[x, y], [x + 9, y - 9], [x + w + 9, y - 9], [x + w, y]], '#f3e8cf'); poly([[x + w, y], [x + w + 9, y - 9], [x + w + 9, y + h - 9], [x + w, y + h]], '#bfa67c'); limb([[x, y], [x + w, y]], '#fbf3de', 1.4); };
  const lampAt = (x, y, k, now) => { glow(x, y - 6, 60 * k, 0.8); S.oil(x, y, k, now, 1); };
  const held = (now) => (id, x, y, f, k, c, X, Y) => {
    if (c.hold === 'hammer') { limb([[x, y], [x + 4 * f, y - 20]], '#6b4530', 3.4); box(x - 7 + 4 * f, y - 28, 18, 10, '#6a6f78', 1.5); } if (c.hold === 'plank') { limb([[x - 70, y + 8], [x + 66, y - 10]], '#8f5634', 9); limb([[x - 70, y + 6], [x + 66, y - 12]], '#b9774a', 3); }
    if (c.hold === 'board') { box(x - 38, y - 10, 184, 11, '#a8683f', 1); box(x - 38, y - 10, 184, 3, '#c98a5a', 1); } if (c.hold === 'knife') { limb([[x - 2, y], [x + 9, y - 4]], '#6b4530', 3); limb([[x + 9, y - 4], [x + 17, y - 7]], '#dfe5e8', 2.6); }
    if (c.hold === 'foil') { glow(x, y - 4, 26, 0.6); box(x - 9, y - 16, 20, 22, '#fbe0a0', 1); } if (c.hold === 'lamp') lampAt(x, y - 3 * k, 0.8 * k * 1.3, now);
    if (c.dust) for (let n = 0; n < 9; n++) { const u = cyc(n / 9 + now * 0.12); oval(X + (RN[n] - 0.5) * 26, Y - 88 + n * 7 + u * 26, 1.7, 1.4, `rgba(250,244,226,${0.9 * (1 - u)})`); }
  };
  const act = (q, o = {}) => G.players(q.B.p, q.s, q.now, { after: held(q.now), ...o });
  const mite = (x, y, k, c, w = 0, load) => put(x, y, k, () => { limb([[0, -12], [-w, 0]], '#8f5c3c', 3); limb([[0, -12], [w, 0]], '#8f5c3c', 3); limb([[0, -12], [0, -24]], c, 7); oval(0, -31, 4, 4.4, '#33221c'); if (load) { limb([[0, -22], [5, -34]], '#8f5c3c', 2.6); load(); } });
  const COL = ['#a08a6e', '#5a8a94', '#c98a5a', '#8a9a8f', '#a86a7a'];
  /** 工地：山顶上一座侧着看的殿，q 盖了多少；q 很小时只有绳子 */
  const building = (q, rooms, now) => {
    const x0 = 80, w = 300, H = 132 * q, y = 212; if (q < 0.05) { for (const [a, b] of [[x0, y - 3], [x0 + w, y - 3], [x0 + w - 40, y + 9], [x0 - 40, y + 9]]) limb([[a, b], [a, b - 14]], '#6b4530', 3); limb([[x0, y - 10], [x0 + w, y - 10], [x0 + w - 40, y + 2], [x0 - 40, y + 2], [x0, y - 10]], '#fffaf0', 2.6); return; }
    box(x0, y - H, w, H, '#dcc7a0'); for (let r = 0; r * 14 < H - 2; r++) for (let n = 0; n < 12; n++) if (RN[r * 13 + n + 30] > 0.35) box(x0 + 2 + n * 25 + (r % 2) * 10, y - (r + 1) * 14 + 1, 21, 12, '#e9dab8', 1);
    if (rooms) { for (let r = 0; r < 3; r++) { const h = Math.min(H - 20, (r + 1) * 26); if (h < (r + 1) * 26) break; box(x0 - 16 + r * 4, y - (r + 1) * 26, w + 10 - r * 4, 27, r % 2 ? '#c9b48c' : '#d2bd94'); limb([[x0 - 16 + r * 4, y - (r + 1) * 26], [x0 + w - 6, y - (r + 1) * 26]], '#8f5634', 3); for (let n = 0; n < 10; n++) box(x0 + n * 30, y - (r + 1) * 26 + 8, 7, 9, '#6a4f3a', 1); } for (let n = 0; n < 8; n++) box(x0 + 18 + n * 36, y - 116, 9, 14, '#6a4f3a', 1); }
    for (const x of [x0 + w + 12, x0 + w + 42]) limb([[x, y], [x, y - H - 24]], '#7a5236', 3); for (let n = 0; n < 4; n++) if (n * 34 < H + 10) limb([[x0 + w + 8, y - n * 34 - 14], [x0 + w + 46, y - n * 34 - 14]], '#8a6442', 3);
    limb([[x0 + w + 20, y], [x0 + w + 90, y]], '#a89468', 2);
  };
  return Object.assign(paint({
    cart({ s, now, p }) {
      const v = cam(p, now), x = lerp(60, 150, ramp(s, 0, 7)); G.gate(v, now, { time: 'day' });
      lens(v, 1, () => { box(x - 46, 218, 92, 7, '#7a5236', 2); stone(x - 36, 182, 70, 36); for (const u of [-28, 26]) { oval(x + u, 232, 15, 15, '#5a3d2c'); oval(x + u, 232, 11, 11, '#a87c50'); limb([[x + u - Math.cos(now) * 11, 232 - Math.sin(now) * 11], [x + u + Math.cos(now) * 11, 232 + Math.sin(now) * 11]], '#5a3d2c', 3); } limb([[x + 40, 222], [x + 108, 214]], '#6b4530', 4); put(x + 122, 247, 1.1, () => { [-20, -13, 14, 21].forEach((u, i) => { const w = Math.sin(now * 3.4 + i * 1.8) * 5; limb([[u, -24], [u + w * 0.4, -12], [u + w, -1]], i % 2 ? '#a8744a' : '#7f5232', 6); }); oval(0, -32, 29, 14, '#a8744a'); oval(16, -40, 12, 10, '#a8744a'); oval(33, -36, 11, 9, '#a8744a'); oval(41, -33, 6, 5.4, '#d9b48c'); limb([[30, -44], [35, -54]], '#efe3c8', 3); limb([[36, -44], [43, -52]], '#efe3c8', 3); }); person('mason', x - 80, 248, { step: now * 4, h1: [36, -58] }); person('woman', 340, 242, { face: -1, k: 0.98 }); person('child', 366, 244, { face: -1, k: 0.66, h1: [20, -80] }); });
    },
    site(q) {
      const { now, p, B } = q, v = cam(p, now); S.sky('day', v, now, { sun: [80, 34, 14], hills: ['#a9b596', '#8c9f78'], y: 184 });
      lens(v, 0.8, () => { poly([[-1500, 1000], [-1500, 226], [-60, 214], [60, 206], [420, 206], [560, 216], [1900, 230], [1900, 1000]], '#cbb68a'); if (p.q < 0.2) { for (let n = 0; n < 7; n++) stone(400 + (n % 3) * 34, 196 - Math.floor(n / 3) * 20, 30, 18); } building(p.q, B.p.rooms, now);
        for (let n = 0; n < (p.q < 0.05 ? 3 : 9); n++) { const x = 60 + cyc(now * 0.03 + n / 9) * 340, on = p.q > 0.2 && n % 3 === 0; mite(on ? 100 + n * 30 : x, on ? 212 - 132 * p.q : 222 + (n % 2) * 5, 0.75, COL[n % 5], on ? 3 : Math.sin(now * 6 + n) * 4, n % 2 ? () => box(-9, -46, 18, 11, '#efe3c4', 1) : null); } });
      lens(v, 1, () => { box(-1600, 238, 3600, 1000, '#c0a878'); for (let n = 0; n < 40; n++) oval(-640 + RN[n] * 1700, 246 + RN[n + 50] * 40, 12, 1.8, '#ab9264'); if (B.p.rooms) { for (let n = 0; n < 4; n++) box(250 - n * 3, 242 - n * 8, 150, 7, n % 2 ? '#8f5634' : '#a8683f', 2); } else if (p.q < 0.05 && !(B.p.cast.o)) stone(-10, 212, 66, 34); act(q); });
    },
    /** 地基的坑，剖开看；石头用绳子放下去 */
    trench({ s, now, p, B }) {
      const v = cam(p, now); S.sky('day', v, now, { sun: null, hills: ['#a9b596', '#8c9f78'], y: 150 });
      lens(v, 1, () => { box(-1600, 176, 3600, 1000, '#b8986a'); limb([[-1600, 176], [2000, 176]], '#d6c08e', 5); for (let n = 0; n < 40; n++) S.oval(-500 + RN[n] * 1300, 196 + RN[n + 60] * 120, 5, 3, '#a08356'); box(56, 176, 300, 86, '#8f7248'); box(56, 256, 300, 700, '#a08356'); for (const x of [62, 266]) stone(x, 214, 76, 42, '#dcc9a2');
        const y = B.p.down && !B.p.press ? lerp(120, 214, ramp(s, 0.6, 5)) : 214;
        if (!B.p.press) { for (const [x, f, w] of [[34, 1, 'gebal'], [8, 1, 'man2'], [366, -1, 'servant'], [394, -1, 'man']]) person(w, x, 178, { face: f, lean: -0.16, h1: [26, -56], h2: [18, -50] }); for (const [a, b] of [[60, 150], [340, 256]]) limb([[a, 122], [b, y - 9], [b, y + 40]], '#e6d6a8', 2.6); person('mason', 120, 178, { nod: 0.4, h1: [20, -46] }); }
        stone(150, y, 104, 42); if (B.p.press) { person('mason', 172, 205, { sit: 1, seat: 20, lean: 0.95, nod: 0.1, h1: [50, 0], h2: [30, -14] }); const u = ramp(s, 4.4, 7); for (let n = 0; n < 26; n++) { const q = cyc(now * 0.9 + n * 0.13); oval(62 + n * 11.5, lerp(150, 210, q), 3, 2.4, `rgba(120,92,56,${u})`); } } });
    },
    /** 转着往上的楼梯：台阶往下走，人在原地绕 */
    stair({ s, now, p }) {
      const v = cam(p, now), up = s * 0.7, th = (n) => n * 0.36, N0 = Math.floor(up / 0.36);
      lens(v, 1, () => { box(-1600, -900, 3600, 2200, '#5d4636'); box(70, -900, 260, 2200, '#b59c74'); for (let r = -14; r < 26; r++) { const y = r * 26 + ((up * 32) % 52); for (let n = 0; n < 6; n++) box(74 + n * 44 + (((r % 2) + 2) % 2) * 16, y, 39, 22, '#c4ac84', 2); } const wy = 40 + cyc(up * 0.12) * 380 - 100; box(180, wy, 40, 46, '#fff0c4', 2); poly([[180, wy + 46], [220, wy + 46], [300, wy + 200], [230, wy + 200]], 'rgba(255,240,190,.22)');
        const step = (n) => { const a = th(n), y = 222 - (n * 0.36 - up) * 46, P = [-0.2, 0, 0.2].map((o) => [200 + Math.cos(a + o) * 92, y + Math.sin(a + o) * 26]), f = Math.sin(a) > 0; poly([[200, y], ...P, ...P.map(([X, Y]) => [X, Y + 9]).reverse(), [200, y + 9]], f ? '#7a4629' : '#643820'); poly([[200, y], ...P], f ? '#b9774a' : '#96593a'); };
        const a = up, X = 200 + Math.cos(a) * 62, d = Math.sin(a), man = () => person('mason', X, 224 + d * 17, { k: 0.95 + d * 0.08, face: d > 0 ? -1 : 1, step: now * 5, lean: 0.12, h1: [6, -90] }), wood = () => { const y = 136 + d * 17; limb([[X - 34, y + 10], [X + 34, y - 8]], '#c98a5a', 9); };
        for (let n = N0 - 12; n < N0 + 18; n++) if (Math.sin(th(n)) <= 0) step(n); if (d <= 0) { man(); wood(); } box(188, -900, 24, 2200, '#8f5634'); box(200, -900, 12, 2200, '#6d3f27'); for (let n = N0 - 12; n < N0 + 18; n++) if (Math.sin(th(n)) > 0) step(n); if (d > 0) { man(); wood(); } });
    },
    top(q) { const v = cam(q.p, q.now); G.roof(v, q.now, { time: 'day', wall: 0 }); lens(v, 1, () => { box(-60, 238, 1900, 900, '#c9b48c'); limb([[-60, 238], [1900, 238]], '#efddb6', 6); for (let n = 0; n < 12; n++) limb([[-40 + n * 44, 244], [-40 + n * 44, 330]], '#b39c72', 2); for (let n = 0; n < 4; n++) box(262 + n * 4, 232 - n * 9, 120, 8, n % 2 ? '#8f5634' : '#b9774a', 1); for (let n = 0; n < 5; n++) { const x = cyc(q.now * 0.16 + n * 0.21) * 560 - 80, y = 80 + n * 26; limb([[x, y], [x + 26, y - 3], [x + 50, y]], 'rgba(255,255,255,.5)', 2); } act(q); }); },
    /** 还没盖顶的殿里：两边石墙，上面是天 */
    open(q) {
      const { now, p, B } = q, v = cam(p, now), nt = B.p.dark, c = nt ? '#5a5672' : '#a87f74', d = nt ? '#4c4866' : '#96705f'; S.sky(nt ? 'night' : 'dusk', v, now, { sun: null, hills: null });
      lens(v, 1, () => { const top = (x) => 62 + (Math.floor((x + 2000) / 58) % 3) * 13; for (let n = -20; n < 32; n++) { const x = n * 58; box(x, top(x), 59, 300, c); } for (let r = 0; r < 7; r++) for (let n = -20; n < 32; n++) { const x = n * 58 + (r % 2) * 26, y = 92 + r * 21; if (RN[(n + 20) * 5 + r] > 0.35) box(x + 2, y, 52, 18, d, 2); } for (const x of [-110, 60, 330, 480]) { box(x, 108, 20, 32, nt ? '#1a2350' : '#e6996e'); } for (const x of [-190, 20, 262, 430]) limb([[x, 240], [x, 22]], nt ? '#33304c' : '#6b4038', 5); for (const y of [44, 128]) limb([[-1500, y], [1900, y]], nt ? '#33304c' : '#6b4038', 4);
        box(-1600, 238, 3600, 1000, nt ? '#3c3956' : '#8a6050'); for (let n = 0; n < 5; n++) box(292 + (n % 2) * 6, 236 - n * 8, 130, 7, nt ? '#4a3a4a' : '#7a4629', 1); S.above(178, 214, p.light, now); if (p.light > 0.05) glow(178, 242, 130, 0.4 * p.light);
        if (B.p.folk) for (let n = 0; n < 12; n++) { const x = [-120, -84, -46, -8, 30, 70, 258, 296, 336, 376, 418, 460][n], w = ['man', 'woman', 'elder', 'child', 'woman2', 'man2', 'elder', 'woman', 'child', 'man', 'woman2', 'man2'][n]; S.fade(cl(q.s / 2.5) * 0.9, () => person(w, x, 246, { k: w === 'child' ? 0.66 : 0.98, face: x < 178 ? 1 : -1, nod: -0.12 })); } act(q); });
    },
    nave(q) {
      const { s, now, p, B } = q, v = cam(p, now), late = p.gold > 0.95; G.nave(v, now, { cedar: p.cedar, gold: p.gold, lamp: 0, chain: p.gold > 0.6 ? 1 : 0, floor: late ? 1 : 0 });
      lens(v, 1, () => { if (B.p.work) { for (let n = 0; n < 5; n++) box(240 + (n % 2) * 5, 240 - n * 9, 130, 8, n % 2 ? '#8f5634' : '#b9774a', 1); limb([[40, 240], [56, 60]], '#7a5236', 4); limb([[70, 240], [82, 60]], '#7a5236', 4); for (let n = 1; n < 8; n++) limb([[42 + n * 1.8, 240 - n * 23], [71 + n * 1.5, 240 - n * 23]], '#7a5236', 3); }
        if (B.p.carve) for (let n = 0; n < 7; n++) { const u = cyc(now * 0.6 + n / 7); oval(156 + (RN[n] - 0.5) * 16, 146 + u * 60, 2.6, 1.4, `rgba(224,178,124,${1 - u})`, u * 5); }
        if (B.p.below) { const a = ramp(s, 0.8, 2.6); S.fade(a, () => { box(80, 247, 220, 6, '#fbe0a0'); box(80, 253, 220, 12, '#a8683f'); for (let n = 0; n < 7; n++) limb([[96 + n * 32, 253], [96 + n * 32, 265]], '#7a4629', 2); box(80, 265, 220, 24, '#8f7248'); for (let n = 0; n < 20; n++) oval(86 + RN[n] * 208, 270 + RN[n + 30] * 14, 3, 2, '#a88a5c'); box(80, 289, 220, 34, '#8f7248'); box(82, 290, 62, 32, '#cdb990', 1); box(236, 290, 62, 32, '#cdb990', 1); glow(190, 306, 80, 0.6); box(147, 290, 86, 32, '#f3e8cf', 1); }); }
        if (B.p.press) { const x = 172; person('mason', x, 246, { sit: 1, seat: 21, lean: 0.95, nod: 0.1, h1: [50, -2], h2: [30, -16] }); glow(x + 48, 243, 36, 0.4); } act(q); });
    },
    debir(q) {
      const { now, p, B } = q, v = cam(p, now), m = B.p.cast?.m, X = m ? m.x + 14 : 200; G.debir(v, now, { light: p.light, lx: X, ly: m ? 214 : 130 });
      lens(v, 1, () => { if (B.p.bare) { oval(200, 262, 74, 11, 'rgba(255,214,140,.34)'); glow(200, 256, 90, 0.4); } if (B.p.shine) { const x = 98 + 12; glow(x, 292, 44, 0.8); put(x, 288, 0.7, () => { poly([[-9, 5], [11, 6], [6, -1], [-5, -1]], '#a8703a'); poly([[4, 6], [7, 20], [10, 6]], '#fff0b8'); }); } act(q); });
    },
    /** 殿门：两扇金门，刻着基路伯、棕树、花 */
    door({ s, now, p, B }) {
      const v = cam(p, now), sh = p.shut, w = 74 * cl(sh, 0.16, 1); lens(v, 1, () => { box(-1600, -900, 3600, 1140, '#dcc7a0'); for (let r = -4; r < 9; r++) for (let n = -12; n < 24; n++) box(n * 62 + (((r % 2) + 2) % 2) * 28 + 2, 6 + r * 28, 57, 24, (n + r) % 3 ? '#e6d6b4' : '#d2bb92', 2); box(112, 0, 176, 240, '#8f6a3a'); box(118, 8, 164, 232, '#a87c44'); box(126, 20, 148, 220, sh > 0.95 ? '#3a261e' : '#6d4a24'); if (sh < 0.95) glow(200, 140, 90, 0.4);
        for (const e of [-1, 1]) { const x = e < 0 ? 126 : 274 - w; box(x, 20, w, 220, '#e9ab45'); put(x + w / 2, 0, 1, () => { K.g.scale(w / 74, 1); box(-32, 28, 64, 204, '#dd9f3c', 1); G.pinion(0, 66, 1.3, '#fbe0a0'); G.leafy(0, 150, 1.4, '#fbe0a0'); G.bloom(0, 176, 1.4, '#fbe0a0'); G.leafy(-16, 226, 0.8, '#f6cf82'); G.leafy(16, 226, 0.8, '#f6cf82'); limb([[-32, 98], [32, 98]], '#fbe0a0', 2); limb([[-32, 194], [32, 194]], '#fbe0a0', 2); }); limb([[e < 0 ? x + w : x, 20], [e < 0 ? x + w : x, 240]], '#b97a28', 2.4); }
        box(-1600, 238, 3600, 1000, '#d8c59b'); box(92, 236, 216, 9, '#efe0bd', 1); box(76, 244, 248, 9, '#d9c49c', 1);
        if (B.p.out) { person('mason', 232, 262, { k: 1.02, face: -1, h1: [22, -66], h2: [16, -58], lean: sh < 0.9 ? 0.14 : 0, nod: sh > 0.9 ? 0.1 : 0 }); } else { person('carpenter', 86, 258, { h1: [38, -72], h2: [30, -60] }); person('goldsmith', 322, 258, { face: -1, h1: [40, -78], h2: [30, -60] }); } });
    },
    /** 完工的殿。门廊前的两根铜柱和铜海是第 7 章的，这里没有 */
    front({ now, p }) { const v = cam(p, now); G.temple(v, now, { time: 'dawn', doors: 0, smoke: 0, pillars: 0, sea: 0, light: 0 }); lens(v, 0.7, () => { box(18, 150, 104, 66, '#e8c9a4'); for (let r = 0; r < 3; r++) for (let n = 0; n < 4; n++) box(20 + n * 26 + (r % 2) * 6, 153 + r * 21, 22, 18, '#f0d8b6', 1); }); lens(v, 1, () => { [['gebal', 96], ['carpenter', 140], ['mason', 186], ['goldsmith2', 292], ['man2', 336]].forEach(([w, x], n) => person(w, x, 258, { face: x < 220 ? 1 : -1, nod: -0.14, h1: n % 2 ? [16, -80] : undefined, breath: Math.sin(now + n) * 0.5 })); }); },
    home({ now, p }) {
      const v = cam(p, now), t = G.tone('day'); G.hills(v, now, { time: 'dusk' });
      lens(v, 1, () => { box(-130, 104, 196, 136, t('#d2b182')); box(-138, 94, 212, 13, t('#b08c60'), 2); box(6, 154, 36, 86, '#5d3a2c', 1); S.jar(80, 242, 0.86); S.tree(372, 236, 1.05, '#6f8a5a', '#587048'); for (const x of [120, 206, 296]) limb([[x, 240], [x, 116]], '#7a5236', 5); for (const y of [146, 178, 210]) limb([[204, y], [298, y]], '#8a6442', 3.4); for (const y of [116, 126]) limb([[104, y], [312, y]], '#8a6442', 4); limb([[300, 240], [290, 190], [302, 150], [288, 118]], '#6b4a34', 6); for (let n = 0; n < 19; n++) if (n < 11 || n > 14) oval(104 + n * 11.4, 112 + (n % 3) * 7, 13, 9, n % 2 ? '#5d8a4a' : '#4b763f'); for (const x of [138, 176, 282]) for (const [a, b] of [[-5, 0], [5, 0], [0, 1], [-3, 7], [3, 7], [0, 14]]) oval(x + a, 137 + b, 4, 4, b > 5 ? '#6b2f66' : '#7d3a76');
        const u = Math.sin(now * 1.6); person('girl', 252, 181, { k: 0.72, step: 1.2 + u * 0.5, h1: [12, -82 - u * 4], h2: [2, -80 + u * 4], nod: -0.2 }); person('mason', 190, 244, { h1: [30, -78], h2: [24, -70], nod: -0.2 }); person('woman', 150, 244, { h1: [14, -44] }); });
    },
  }));
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
