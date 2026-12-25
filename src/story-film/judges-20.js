// 《士师记》第 20 章，「讲成故事」的写法：以色列为了基比亚那一夜，和自己的一个支派打了三天仗。
// 打仗只画远处的小人影、倒下的矛和烟。演员与布景在 bible-stage.js，约柜在 shiloh-stage.js；p 里的 cx、cy、z 是镜头。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { bibleStage } from './bible-stage.js';
import { beards } from './samson-stage.js';
import { shilohStage } from './shiloh-stage.js';
import { RN, chain } from './people.js';

const LOOKS = {
  levite: { skin: '#a26a44', hair: '#33241e', top: '#e4dcc6', edge: '#e8cf9a', cloth: '#e4dcc6', shade: '#bfb498', sash: '#3f5f7f', gown: 1, beard: '#33241e', wrap: '#5f7f9f', band: '#e8cf9a' },
  phinehas: { skin: '#a56d47', hair: '#6a5a4c', top: '#f1ead8', edge: '#f0b451', cloth: '#f1ead8', shade: '#cfc6ae', sash: '#3f6aa8', gown: 1, beard: '#6a5a4c', turban: '#f7f2e4' },
  dark: { skin: '#1c1530', hair: '#1c1530', top: '#1c1530', edge: '#1c1530', cloth: '#1c1530', shade: '#171128', sash: '#1c1530', far: '#171128', gown: 1 },
  ben: { skin: '#94603d', hair: '#1d1518', top: '#9a4a34', edge: '#d9b060', cloth: '#9a4a34', shade: '#763626', sash: '#e0b060', beard: '#1d1518' },
  ben2: { skin: '#a26a44', hair: '#3a2a22', top: '#b0633f', edge: '#d9b060', cloth: '#b0633f', shade: '#894a2c', sash: '#3f2a22', beard: '#3a2a22', turban: '#d8b080' },
  isr: { skin: '#a26a44', hair: '#2a1c1a', top: '#4f6f8f', edge: '#e8cf9a', cloth: '#4f6f8f', shade: '#3a546e', sash: '#e9dcc0', beard: '#2a1c1a' },
  isr2: { skin: '#94603d', hair: '#33241e', top: '#7f8f9a', edge: '#e8cf9a', cloth: '#7f8f9a', shade: '#606e78', sash: '#b8433a', beard: '#33241e', turban: '#d8d2c0' },
};
const un = (x) => ((x % 1) + 1) % 1;
const veil = (S, a, c = '16,18,52') => { if (a > 0.01) S.box(-1700, -1000, 3800, 2600, `rgba(${c},${a})`); };
const BLUE = ['#4f6f8f', '#6a88a4', '#3f5a78', '#8fa0a8'], RED = ['#9a4a34', '#b0633f', '#7f3a2a', '#a8583a'];

const FIELD = { cx: 200, cy: 150, z: 0.95, il: 90, be: 330, fall: 0, smoke: 0, run: 0 };
const START = {
  ways: { cx: 200, cy: 145, z: 1.15 }, mizpah: { cx: 200, cy: 145, z: 1, rise: 0 }, speak: { cx: 200, cy: 150, z: 1.1, up: 0, stand: 0 }, shut: { cx: 200, cy: 160, z: 1.3 },
  envoy: { cx: 200, cy: 150, z: 1.05, no: 0 }, sling: { cx: 170, cy: 150, z: 1.15 }, lines: { ...FIELD, cx: 120 },
  bethel: { cx: 200, cy: 150, z: 1.1, light: 0, bow: 0 }, bethel2: { cx: 200, cy: 150, z: 1.1, light: 0, bow: 1 }, bethel3: { cx: 200, cy: 150, z: 1.1, light: 0, bow: 1 },
  day1: { ...FIELD }, day2: { ...FIELD, fall: 0.5 }, day3: { ...FIELD, fall: 0.5 }, left: { cx: 200, cy: 160, z: 1.1 }, weep: { cx: 200, cy: 160, z: 1.2 },
  ark: { cx: 200, cy: 150, z: 1.05, light: 0 }, hide: { cx: 200, cy: 150, z: 1.05, up: 0 }, chase: { cx: 200, cy: 150, z: 1.1 }, road30: { cx: 200, cy: 170, z: 1.3 }, burst: { cx: 200, cy: 150, z: 1.05, up: 1 },
  smoke: { cx: 260, cy: 140, z: 1.1, up: 0 }, look: { cx: 200, cy: 150, z: 1.1, turn: 0 }, turnback: { cx: 200, cy: 150, z: 1.2, turn: 0 }, flee: { cx: 200, cy: 150, z: 1, u: 0 }, spears: { cx: 200, cy: 165, z: 1.2 },
  rock: { cx: 200, cy: 145, z: 1 }, towns: { cx: 200, cy: 140, z: 1.1, up: 0 }, gate: { cx: 200, cy: 150, z: 1.1 }, last: { cx: 200, cy: 150, z: 1.4 },
};
export const BEATS = chain(START, [
  ['从最北边的但', 'ways', 7, { z: 0.88, cy: 142 }],
  ['像一个人一样', 'mizpah', 7, { z: 0.86, cy: 148 }],
  ['那个利未人站到众人中间', 'speak', 7, { cx: 200, cy: 158, z: 1.35 }],
  ['基比亚的居民夜里起来攻击我', 'speak', 7, { up: 1, cx: 204, cy: 150, z: 2.1 }],
  ['是谁把她推出门去的', 'shut', 7, { cx: 203, cy: 178, z: 1.9 }],
  ['她的身体是他切开送出去的', 'speak', 7, { up: 0.5, cx: 200, cy: 150, z: 1.0 }],
  ['全体百姓一齐站了起来', 'mizpah', 7, { rise: 1, cx: 200, cy: 156, z: 1.3 }],
  ['先有人到便雅悯支派的各家去传话', 'envoy', 7, { z: 1.15 }],
  ['现在你们要把基比亚那些无赖', 'envoy', 6, { cx: 158, cy: 164, z: 1.8 }],
  ['要的就是那几个人', 'gate', 7, { z: 1.25, cx: 214, cy: 156 }],
  ['便雅悯人不肯听', 'envoy', 6, { no: 1, cx: 286, cy: 162, z: 1.7 }],
  ['七百个左撇子', 'sling', 8, { cx: 226, cy: 158, z: 1.4 }],
  ['一边是四十万', 'lines', 8, { cx: 214, cy: 156, z: 1.12 }],
  ['他们先到伯特利去求问上帝', 'bethel', 8, { light: 1, z: 0.95, cy: 140 }],
  ['清早，他们在基比亚前面', 'day1', 8, { il: 172, be: 204, run: 1, z: 1.95, cx: 190, cy: 192 }],
  ['倒下了二万二千人', 'left', 7, { cx: 206, cy: 178, z: 1.6 }],
  ['一直哭到晚上', 'weep', 7, { cx: 190, cy: 172, z: 1.55 }],
  ['话里多了两个字', 'bethel2', 7, { cx: 190, cy: 178, z: 1.7 }],
  ['耶和华说：「上去攻打他们', 'bethel2', 6, { light: 1, cx: 200, cy: 138, z: 1.0 }],
  ['第二天，他们又去了', 'day2', 8, { il: 140, be: 172, run: 1, fall: 1, z: 1.5, cx: 176, cy: 178 }],
  ['所有的人都上了伯特利', 'bethel3', 8, { z: 0.8, cy: 142 }],
  ['上帝的约柜在那里', 'ark', 7, { cx: 214, cy: 162, z: 1.5 }],
  ['第一次，他们问的是谁先上去', 'ark', 7, { cx: 120, cy: 176, z: 1.75 }],
  ['明天我要把他交在你手里', 'ark', 7, { light: 1, cx: 200, cy: 140, z: 1.0 }],
  ['一队人离开大营', 'hide', 8, { cx: 190, cy: 166, z: 1.4 }],
  ['第三天，以色列人照旧摆阵', 'day3', 7, { il: 160, be: 200, run: 1, z: 1.25, cx: 236, cy: 164 }],
  ['以色列人转身就跑', 'chase', 7, { cx: 110, cy: 160, z: 1.35 }],
  ['他们越追越远', 'chase', 7, { cx: 262, cy: 154, z: 1.1 }],
  ['路上倒下了约三十个', 'road30', 6, { cx: 190, cy: 190, z: 1.9 }],
  ['伏兵站了起来', 'burst', 7, { cx: 230, cy: 150, z: 1.15 }],
  ['城里升起了一股烟', 'smoke', 8, { up: 1, z: 0.9, cy: 120, cx: 226 }],
  ['便雅悯人回头一看', 'look', 8, { turn: 1, cx: 208, cy: 146, z: 1.25 }],
  ['前面逃跑的人站住了', 'turnback', 7, { turn: 1, cx: 200, cy: 160, z: 1.55 }],
  ['便雅悯人往旷野里逃', 'flee', 8, { u: 1, z: 1.05 }],
  ['这些都是勇士', 'spears', 7, { cx: 200, cy: 184, z: 1.75 }],
  ['只有六百人逃了出去', 'rock', 7, { cx: 214, cy: 150, z: 1.25 }],
  ['以色列人没有停手', 'towns', 8, { up: 1, z: 0.9 }],
  ['开头，他们要的只是', 'gate', 7, { cx: 214, cy: 170, z: 1.9 }],
  ['六百个人坐在磐石上', 'last', 9, { cx: 206, cy: 146, z: 0.95 }],
]);

const sets = (K) => {
  const { g } = K, S = { g, ...bibleStage(K, beards(K, LOOKS)) }, H = shilohStage(S), { person, poly, limb, box, oval, glow, put, lens, cam, sky, bush, rock, staff, flat, ridge, soldier, tree } = S;
  const DAY = ['#9aa088', '#86906f'], NIGHT = ['#262b58', '#20244c'];
  /** 一片小人影：x 是领头那一排，往 dir 的反方向排开 */
  const host = (x, y, dir, C, now, { rows = 4, n = 14, gap = 15, k = 1, run = 0, seed = 0 } = {}) => { for (let r = 0; r < rows; r++) for (let i = 0; i < n; i++) { const j = r * 31 + i + seed, q = k * (0.8 + r * 0.16), b = run ? Math.abs(Math.sin(now * 6 + j * 1.7)) * 2.4 * run : 0; soldier(x - dir * (i * gap * q + RN[j % 200] * 9 + (r % 2) * 5), y + r * 12 * k - b, q, C[j % C.length], '#5a3a28'); } };
  /** 倒在地上的矛和盾：不画人 */
  const fallen = (x0, x1, y0, y1, n, k = 1, dark = 0) => { for (let i = 0; i < n; i++) { const x = lerp(x0, x1, RN[i + 11]), y = lerp(y0, y1, RN[i + 71]), t = (RN[i + 131] - 0.5) * 0.7, d = 17 * k; limb([[x - Math.cos(t) * d, y - Math.sin(t) * d], [x + Math.cos(t) * d, y + Math.sin(t) * d]], dark ? '#6f5a5c' : '#a5814e', 1.7 * k); const e = [x + Math.cos(t) * d, y + Math.sin(t) * d]; oval(e[0], e[1], 3.4 * k, 1.5 * k, dark ? '#8d90a4' : '#d3d6da', t); if (i % 3 === 0) { oval(x + 14 * k, y + 4 * k, 8 * k, 4 * k, dark ? '#4a3a48' : '#7a4a34'); oval(x + 14 * k, y + 3 * k, 6 * k, 2.8 * k, dark ? '#6a5560' : '#a56a44'); } } };
  /** 一柱烟：底下细、往上散开，一团压着一团不断开 */
  const plume = (x, y, h, now, a = 1, w = 1, c = '74,64,76') => { if (a <= 0.02 || h < 2) return; const q = g.createLinearGradient(0, y, 0, y - h); for (const [t, b] of [[0, 0.5], [0.5, 0.38], [1, 0]]) q.addColorStop(t, `rgba(${c},${b * cl(a)})`); g.fillStyle = q; for (const m of [1, 0.74, 0.46]) { const A = [], B = []; for (let n = 0; n <= 12; n++) { const u = n / 12, mx = x + u * u * 46 * Math.min(1, w) + Math.sin(u * 5 - now * 0.5 + x) * 9 * u * w, hw = (9 + u * 52) * w * m, k = Math.sin(u * 17 - now * 1.1 + m * 5) * 5 * w * m * Math.min(1, u * 4); A.push([mx - hw - k, y - u * h]); B.unshift([mx + hw + Math.sin(u * 15 - now * 1.2 + m * 3) * 5 * w * m * Math.min(1, u * 4), y - u * h]); } g.beginPath(); [...A, ...B].forEach(([X, Y], n) => (n ? g.lineTo(X, Y) : g.moveTo(X, Y))); g.closePath(); g.fill(); } };
  /** 基比亚：山坡上的城，城门脚下在 (x, y) */
  const city = (x, y, k, { c = ['#d3b78c', '#bf9f74', '#96774f'], lit = 0, burn = 0 } = {}) => put(x, y, k, () => { for (let n = 0; n < 11; n++) { const u = -100 + n * 19, h = 48 + RN[n + 3] * 46; box(u, -h, 23, h, n % 2 ? c[0] : c[1]); box(u - 1.5, -h - 3, 26, 4, c[2]); if (burn > 0.02 && n % 2) glow(u + 11, -h + 8, 26, 0.7 * burn, '255,140,70'); if (lit && n % 3 === 1) { box(u + 8, -h + 10, 6, 8, '#ffcf82', 1); glow(u + 11, -h + 14, 20, 0.5); } } box(-122, -40, 252, 40, c[0]); for (let n = 0; n < 18; n++) box(-122 + n * 14.4, -46, 8, 7, c[0]); box(-20, -56, 48, 56, c[1]); box(-9, -34, 26, 34, burn > 0.3 ? '#c9552c' : c[2]); });
  const NC = ['#4a4766', '#3f3b5c', '#292644'], GC = ['#8f7f78', '#7d6d6a', '#5c4d52'];
  const hillTown = (v, o = {}, C = ['#b5a873', '#a5985f']) => lens(v, 0.8, () => { poly([[-1500, 1100], [-1500, 216], [120, 212], [250, 186], [440, 182], [580, 206], [1900, 214], [1900, 1100]], C[0]); city(344, 190, 0.8, o); poly([[332, 190], [350, 190], [300, 260], [220, 260]], C[2] ?? '#d9c493'); });

  /** 两边摆阵 */
  const field = ({ now, s, p }) => {
    const v = cam(p, now); sky('noon', v, now, { hills: DAY }); hillTown(v);
    lens(v, 1, () => { flat(222, '#c2ab6c'); const move = p.run * (1 - ramp(s, 6, 8) * 0.5); fallen(-60, 330, 226, 268, Math.round(p.fall * 26)); host(p.il, 224, 1, BLUE, now, { rows: 4, n: 22, run: move }); host(p.be, 224, -1, RED, now, { rows: 4, n: 12, run: move, seed: 90 }); S.dust(262, now, 0.12 + 0.2 * p.run); });
    if (p.run) veil(S, 0.06, '120,70,40');
  };
  /** 伯特利：山上一座帐幕，百姓坐在前面 */
  const bethel = (kind) => ({ now, p }) => {
    const v = cam(p, now), dusk = kind !== 1; sky(kind === 1 ? 'dawn' : 'dusk', v, now, { hills: dusk ? ['#5a4470', '#4a3862'] : ['#a08aa0', '#8a7a8c'] });
    lens(v, 1, () => {
      ridge(222, 9, dusk ? '#5c4866' : '#a8986f', 0.01, 1.4); flat(232, dusk ? '#4d3d58' : '#b09c6e');
      const x = 200, y = 222; for (const f of [-1, 1]) limb([[x + f * 60, y - 56], [x + f * 92, y + 4]], '#b98d5a', 1.4); box(x - 60, y - 56, 120, 58, dusk ? '#8a6a5c' : '#c79a62'); poly([[x - 70, y - 50], [x - 44, y - 76], [x + 44, y - 76], [x + 70, y - 50]], dusk ? '#5a3444' : '#8c4238'); for (let n = -3; n < 4; n++) box(x + n * 17 - 2, y - 52, 4, 54, dusk ? '#a8845c' : '#e0b060'); box(x - 15, y - 48, 30, 50, dusk ? '#f0b566' : '#7a4a5c'); if (dusk) glow(x, y - 24, 60, 0.5);
      S.above(200, 170, p.light, now);
      const n = kind === 3 ? 26 : 15, w = kind === 3 ? 19 : 26; for (let r = 0; r < 3; r++) for (let i = 0; i < n; i++) { const j = r * n + i, q = 0.9 + r * 0.32, X = 200 + (i - (n - 1) / 2) * w * q + (RN[j] - 0.5) * 9; if (Math.abs(X - 200) < 16) continue; put(X, 250 + r * 15, q, () => { const c = [...BLUE, '#7a6a4a', '#8c5a4a'][(j * 3) % 6], b = p.bow; if (b > 0.5) { poly([[-7, 0], [-6, -8], [-1, -12], [5, -10], [8, 0]], c); oval(4, -13 + Math.sin(now * 1.1 + j) * 0.7, 3.2, 3.4, '#5a3a28'); } else { box(-3.4, -17, 6.8, 17, c, 2.4); oval(0, -20, 3.2, 3.5, '#5a3a28'); } }); }
    });
    if (dusk) veil(S, 0.12);
  };
  const HIDE = [[52, 246], [100, 258], [150, 250], [204, 262], [252, 250]];
  const ambush = (day) => ({ now, s, p }) => {
    const v = cam(p, now), e = day ? ramp(s, 0.6, 2.4) : 0; sky(day ? 'noon' : 'night', v, now, { hills: day ? DAY : NIGHT, sun: day ? null : [90, 20, 10] });
    hillTown(v, day ? {} : { c: NC, lit: 1 }, day ? undefined : ['#2b2c4e', '#25264a', '#3d3a5e']);
    lens(v, 1, () => { flat(226, day ? '#c2ab6c' : '#2c2947'); HIDE.forEach(([x, y], i) => { const X = x + e * (40 + ramp(s, 2, 7) * 90); person(i % 2 ? 'isr' : 'isr2', X, y, day ? { k: 0.86, sit: 1 - e, seat: 8, lean: lerp(0.5, 0.2, e), step: e > 0.5 && s < 6.9 ? now * 8 + i : null, h1: [20, -46] } : { k: 0.86, sit: 1, seat: 8, lean: 0.42, nod: -0.2, breath: Math.sin(now * 1.4 + i) * 0.6, h1: [20, -16] }); }); for (const [x, y, k] of [[78, 262, 1.5], [178, 270, 1.7], [282, 264, 1.5], [-20, 262, 1.8], [370, 270, 1.6]]) (Math.round(k * 10) % 3 ? rock : bush)(x, y, k, day ? undefined : '#34315a', day ? undefined : '#28254a'); });
    if (!day) veil(S, 0.12);
  };
  const frontDoor = (v, now) => { lens(v, 0.5, () => { for (let n = -12; n < 17; n++) { const h = 64 + RN[n + 16] * 58; box(n * 66, 226 - h, 61, h + 120, n % 2 ? '#262a50' : '#2d315a'); box(n * 66 - 3, 222 - h, 67, 6, '#20244a'); } }); lens(v, 1, () => { flat(236, '#2f2c4a'); box(90, 60, 216, 176, '#4f4b6e'); box(290, 60, 40, 176, '#3f3b5d'); box(83, 51, 254, 12, '#35314f', 2); for (let k = 0; k < 14; k++) { const u = 96 + RN[k + 7] * 210; if (Math.abs(u - 194) > 50) box(u, 76 + RN[k + 40] * 140, 14, 3, '#35314f', 1); } box(164, 112, 72, 124, '#35314f'); box(158, 104, 84, 11, '#2f2a45', 1); box(172, 118, 56, 118, '#38304a'); for (let k = 1; k < 4; k++) limb([[172 + 14 * k, 120], [172 + 14 * k, 234]], '#28223a', 1.4); for (const u of [140, 206]) box(172, u, 56, 6, '#28223a'); oval(220, 178, 3, 3, '#8a7a8a'); const a = 0.85 + 0.1 * Math.sin(now * 5); box(227, 118, 3, 118, `rgba(255,206,130,${a})`); glow(228, 186, 66, 0.35 * a); box(156, 233, 88, 11, '#6a6688', 2); box(156, 240, 88, 4, '#4b4768', 1); }); };
  const burntSky = (v, now) => { sky('fire', v, now, { hills: null }); veil(S, 0.28, '50,30,50'); };
  return {
    /** 各处的人往米斯巴去 */
    ways({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [90, 26, 13], hills: DAY }); lens(v, 0.8, () => { ridge(206, 16, '#a3a878', 0.012, 2); poly([[90, 212], [170, 168], [236, 166], [310, 212]], '#a89c6c'); });
      lens(v, 1, () => { flat(214, '#bfab70'); const E = [[-420, 330], [-120, 360], [200, 400], [520, 360], [820, 330]]; for (const a of E) poly([[196, 208], [206, 208], [a[0] + 34, a[1]], [a[0] - 34, a[1]]], '#dcc894'); for (let r = 0; r < 5; r++) for (let n = 0; n < 16; n++) { const u = 1 - un(n / 16 + now * 0.014), k = 0.4 + u * 1.5; for (const q of [-5, 5]) soldier(lerp(201, E[r][0], u) + q * k, lerp(212, E[r][1], u) + (q > 0 ? 3 * k : 0), k, [...BLUE, '#7a6a4a', '#8c5a4a'][(n * 3 + r + (q > 0 ? 1 : 0)) % 6], '#5a3a28'); } });
    },
    /** 米斯巴：一片人，中间一块高石 */
    mizpah({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [320, 24, 13], hills: DAY });
      lens(v, 0.8, () => { ridge(208, 14, '#a89c6c', 0.012, 2); for (let i = 0; i < 90; i++) soldier(-160 + (i % 45) * 16 + RN[i] * 9, 212 + Math.floor(i / 45) * 6, 0.45, BLUE[i % 4], '#5a3a28'); });
      lens(v, 1, () => { flat(222, '#b8a468'); put(200, 226, 1.5, () => { poly([[-34, 0], [-26, -20], [24, -22], [36, 0]], '#a08c74'); poly([[8, 0], [12, -21], [24, -22], [36, 0]], '#86735e'); }); person('levite', 200, 196, { k: 0.5, h1: [16, -46] }); const u = p.rise; for (let r = 0; r < 4; r++) for (let i = 0; i < 26; i++) { const j = r * 26 + i, x = 200 + (i - 12.5) * (17 + r * 5) + (RN[j] - 0.5) * 8, k = 0.72 + r * 0.24, y = 232 + r * 13; if (r === 0 && Math.abs(x - 200) < 50) continue; const c = [...BLUE, '#7a6a4a', '#8c5a4a'][(j * 5) % 6], h = lerp(0.55, 1, cl(u * 1.6 - RN[j + 90] * 0.6)); box(x - 3.2 * k, y - 19 * k * h, 6.4 * k, 19 * k * h, c, 2.4 * k); oval(x, y - 19 * k * h - 3.4 * k, 3.1 * k, 3.4 * k, '#5a3a28'); if (u > 0.6 && j % 3 === 0) limb([[x + 3 * k, y - 15 * k], [x + 6 * k, y - 32 * k - Math.sin(now * 3 + j) * 2]], c, 2 * k); } });
    },
    speak({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [330, 20, 12], hills: DAY });
      lens(v, 0.8, () => { flat(212, '#ab9c68'); for (let i = 0; i < 80; i++) soldier(-200 + (i % 40) * 20 + RN[i] * 9, 216 + Math.floor(i / 40) * 9, 0.8, BLUE[i % 4], '#5a3a28'); });
      lens(v, 1, () => { flat(230, '#b8a468'); put(200, 240, 1, () => { poly([[-62, 0], [-50, -24], [46, -26], [64, 0]], '#a08c74'); poly([[20, 0], [24, -25], [46, -26], [64, 0]], '#86735e'); }); const q = Math.sin(now * 2) * 3 * p.up; person('levite', 200, 216, { k: 1, nod: 0.12 * (1 - p.up), h1: [lerp(8, 30, p.up), lerp(-40, -60, p.up) + q], h2: [lerp(4, 24, p.up), lerp(-40, -48, p.up) - q] }); [['elder', 28, 250, 1], ['isr', 74, 256, 1], ['man2', 118, 250, 1], ['isr2', 290, 252, -1], ['elder', 334, 256, -1], ['isr', 380, 250, -1]].forEach(([w, x, y, f], i) => person(w, x, y, { face: f, k: 0.98, nod: -0.06 + 0.02 * Math.sin(now + i) })); });
    },
    shut({ now, p }) { const v = cam(p, now); sky('night', v, now, { hills: null }); frontDoor(v, now); veil(S, 0.14); },
    /** 便雅悯人的城门口，来了传话的 */
    envoy({ now, p }) {
      const v = cam(p, now), n = p.no; sky('noon', v, now, { hills: null }); lens(v, 0.6, () => { for (let k = -12; k < 17; k++) { const h = 70 + RN[k + 16] * 60; box(k * 66, 226 - h, 61, h + 100, k % 2 ? '#dcc297' : '#cfb288'); box(k * 66 - 3, 222 - h, 67, 6, '#b0925f'); } });
      lens(v, 1, () => { flat(228, '#cdb27c'); box(250, 60, 1700, 168, '#d3b78c'); box(250, 52, 1700, 11, '#a5865c'); box(300, 112, 66, 116, '#4a352c'); box(292, 104, 82, 11, '#8a5f3c'); const t = Math.sin(now * 2) * 3; person('isr2', 92, 246, { h1: [12, -42] }); person('isr', 150, 248, { h1: [lerp(32, 8, n), lerp(-56, -40, n) + t * (1 - n)], h2: [lerp(26, 6, n), lerp(-46, -40, n)] }); const cross = { h1: [11, -58], h2: [13, -54] }; person('ben2', 336, 236, { face: -1, ...cross, k: 0.98 }); person('ben', 250, 248, { face: -1, h1: [lerp(11, 30, n), lerp(-58, -60, n) + t * n * 0.6], h2: [13, -52], nod: -0.04 }); person('ben', 296, 252, { face: -1, ...cross, nod: 0.03 }); limb([[372, 238], [372, 130]], '#8a5a34', 3); poly([[368, 132], [372, 114], [376, 132]], '#d3d6da'); });
    },
    /** 基比亚的城门，几个人影站在阴影里 */
    gate({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { hills: null }); lens(v, 1, () => { flat(228, '#6f5562'); box(-1600, 70, 3600, 158, '#8a6a70'); for (let n = -40; n < 48; n++) box(n * 40, 58, 22, 14, '#8a6a70'); for (let n = 0; n < 60; n++) box(-500 + RN[n] * 1400, 84 + RN[n + 60] * 130, 18, 3, 'rgba(50,28,50,.22)', 1); box(140, 40, 150, 188, '#9c7a7c'); box(164, 96, 102, 132, '#2a2038'); box(156, 86, 118, 12, '#5a3f48', 1); poly([[164, 228], [266, 228], [330, 420], [100, 420]], '#7f6470'); [[180, 1], [204, 1], [230, -1], [252, -1]].forEach(([x, f], i) => person('dark', x, 230 + (i % 2) * 4, { k: 0.86, face: f, nod: 0.05 + 0.03 * Math.sin(now + i) })); }); veil(S, 0.1, '30,16,46');
    },
    /** 左手甩石头，瞄着木桩上绑的一根头发 */
    sling({ now, s, p }) {
      const v = cam(p, now), t = cl((s - 3.2) / 0.5), a = s < 3.2 ? s * 9 : 3.2 * 9; sky('day', v, now, { sun: [60, 24, 12], hills: DAY });
      lens(v, 1, () => {
        flat(228, '#c2ab6c'); for (let i = 0; i < 40; i++) soldier(-330 + (i % 20) * 21 + RN[i] * 8, 226 + Math.floor(i / 20) * 7, 0.9, RED[i % 4], '#5a3a28');
        person('ben2', 60, 250, { h1: [12, -44] }); const hx = 128 + 6, hy = 246 - 94; person('ben', 128, 246, { h2: t > 0 ? [34, -62] : [6, -92], h1: [16, -48], lean: t > 0 ? 0.2 : -0.04 });
        if (t <= 0) { const ex = hx + Math.cos(a) * 30, ey = hy + Math.sin(a) * 9; g.beginPath(); g.ellipse(hx, hy, 30, 9, 0, 0, Math.PI * 2); g.strokeStyle = 'rgba(90,60,40,.18)'; g.lineWidth = 3; g.stroke(); limb([[hx, hy], [ex, ey]], '#6b4530', 2.2); oval(ex, ey, 4.4, 4, '#8f8a84'); } else limb([[162, 184], [176, 198], [174, 212]], '#6b4530', 2.2);
        rock(340, 252, 1.5); for (const u of [320, 360]) limb([[u, 238], [u, 174]], '#7a5236', 3.4); const cut = t >= 1; if (cut) { limb([[320, 182], [324, 198 + Math.sin(now * 2)]], '#2a1c1a', 1.5); limb([[360, 182], [357, 200 + Math.sin(now * 2 + 1)]], '#2a1c1a', 1.5); } else limb([[320, 182], [340, 184 + Math.sin(now * 2) * 0.8], [360, 182]], '#2a1c1a', 1.5); if (t > 0 && t < 1) oval(lerp(162, 340, t), lerp(184, 182, t) - Math.sin(t * Math.PI) * 10, 4.4, 4, '#6f6a64'); if (cut) { const f = cl((s - 3.7) / 0.8); oval(lerp(344, 430, f), lerp(182, 246, f * f), 4.4, 4, '#6f6a64'); }
      });
    },
    lines: field, day1: field, day2: field, day3: field,
    bethel: bethel(1), bethel2: bethel(2), bethel3: bethel(3),
    /** 天黑了，前面摆阵的地方 */
    left({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { hills: ['#5a4470', '#4a3862'] }); hillTown(v, { c: ['#64506f', '#574564', '#3f3150'], lit: 1 }, ['#54426a', '#4a3a60', '#6a5676']); lens(v, 1, () => { flat(222, '#5a4658'); fallen(-300, 700, 230, 286, 90, 1.15, 1); for (const [x, y] of [[96, 236], [300, 240]]) plume(x, y, 90, now, 0.5, 0.4, '90,76,96'); }); veil(S, 0.1); },
    weep({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { hills: ['#5a4470', '#4a3862'] }); lens(v, 0.8, () => { flat(216, '#5c4866'); for (let i = 0; i < 40; i++) oval(-160 + i * 19 + RN[i] * 8, 216 + (i % 2) * 5, 5, 7, [...BLUE][i % 4]); });
      lens(v, 1, () => { flat(228, '#4d3d58'); [['isr2', 66, 246, 1], ['man', 122, 256, 1], ['isr', 180, 250, 1], ['elder', 240, 256, -1], ['isr2', 296, 248, -1], ['isr', 348, 254, -1]].forEach(([w, x, y, f], i) => person(w, x, y, { face: f, sit: 1, seat: 12, lean: 0.3, nod: 0.5 + 0.05 * Math.sin(now * 1.5 + i), h1: [21, -44], h2: [18, -42], breath: Math.sin(now * 2 + i) * 0.8 })); }); veil(S, 0.14);
    },
    /** 约柜前面：非尼哈站着，百姓跪在左边 */
    ark({ now, p }) {
      const v = cam(p, now); S.wash(['#1c1836', '#3a2c4a', '#5a4152']);
      lens(v, 0.8, () => { for (let n = -14; n < 20; n++) { box(n * 66, -400, 62, 630, n % 2 ? '#4a3850' : '#54405a'); limb([[n * 66 + 64, -400], [n * 66 + 64, 226]], '#a8845c', 2); } });
      lens(v, 1, () => { flat(228, '#3f3048'); for (let n = 0; n < 12; n++) { const c = ['#3f6aa8', '#7a4a8c', '#b8433a'][n % 3]; box(214 + n * 12, 40, 12, 190, c); } box(206, 34, 156, 10, '#e0a94c', 2); S.blaze(190, 196, 12, 20, now); limb([[190, 232], [190, 198]], '#c08a34', 4); H.ark(286, 234, 0.9, { shine: 0.5 + 0.4 * p.light }); S.above(286, 170, p.light, now); person('phinehas', 176, 246, { face: 1, nod: 0.16, h1: [24, -58], h2: [20, -54] }); [['isr', 116, 252], ['elder', 72, 246], ['isr2', 28, 254]].forEach(([w, x, y], i) => person(w, x, y, { sit: 1, seat: 12, lean: 0.24, nod: 0.24 - 0.2 * p.light + 0.02 * Math.sin(now + i), h1: [24, -34], h2: [22, -30] })); });
      veil(S, 0.08);
    },
    hide: ambush(0), burst: ambush(1),
    /** 往左逃，后面追 */
    chase({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { hills: DAY }); lens(v, 0.8, () => { poly([[-1500, 1100], [-1500, 214], [330, 210], [420, 190], [560, 188], [660, 210], [1900, 214], [1900, 1100]], '#b5a873'); city(490, 194, 0.62); });
      lens(v, 1, () => { flat(222, '#c2ab6c'); poly([[-1600, 238], [420, 226], [440, 226], [-1600, 286]], '#dcc894'); host(-40, 226, -1, BLUE, now, { rows: 3, n: 10, run: 1.4 }); host(236, 224, -1, RED, now, { rows: 4, n: 13, run: 1.4, seed: 90 }); for (const [w, x, y, i] of [['isr', 44, 252, 0], ['isr2', 96, 260, 1], ['isr', 146, 250, 2]]) person(w, x, y, { face: -1, k: 0.72, lean: 0.24, step: now * 9 + i, h1: [18, -56] }); for (let n = 0; n < 6; n++) { const u = un(now * 0.9 + n / 6); oval(180 + n * 20 + u * 30, 262 - u * 8, 6 + u * 12, 3 + u * 5, `rgba(235,210,160,${0.4 * (1 - u)})`); } S.dust(268, now, 0.24); });
    },
    road30({ now, p }) { const v = cam(p, now); sky('noon', v, now, { hills: DAY }); lens(v, 1, () => { flat(216, '#c2ab6c'); host(120, 220, -1, BLUE, now, { rows: 2, n: 7, run: 1.4, k: 0.8 }); poly([[-1600, 232], [1900, 226], [1900, 290], [-1600, 300]], '#dcc894'); fallen(70, 330, 240, 276, 12, 1.2); S.dust(236, now, 0.24); }); },
    /** 城里一柱烟 */
    smoke({ now, p }) { const v = cam(p, now); sky('noon', v, now, { hills: DAY }); lens(v, 0.8, () => { plume(352, 150, 300 * p.up + 20, now, p.up, 1.3); }); hillTown(v, { burn: p.up }); lens(v, 1, () => { flat(228, '#c2ab6c'); for (const [x, y, k] of [[20, 262, 1.4], [150, 270, 1.6]]) rock(x, y, k); bush(300, 266, 1.4); }); },
    /** 便雅悯人回头 */
    look({ now, p }) {
      const v = cam(p, now), t = p.turn; sky('dusk', v, now, { hills: null }); veil(S, 0.25, '90,80,96'); lens(v, 0.8, () => plume(352, 150, 320, now, 1, 1.9)); hillTown(v, { c: GC, burn: 1 }, ['#7d6a62', '#6d5c58', '#94806e']);
      lens(v, 1, () => { flat(228, '#80695a'); [['ben', 60, 250], ['ben2', 116, 258], ['ben', 172, 250], ['ben2', 232, 260]].forEach(([w, x, y], i) => { const f = t * 1.8 > 0.4 + i * 0.35 ? 1 : -1; person(w, x, y, { face: f, nod: f > 0 ? -0.12 : 0, lean: f > 0 ? -0.06 : 0.14, h1: [12, -42] }); limb([[x + 12 * f, y - 4], [x + 12 * f, y - 112]], '#8a5a34', 2.6); poly([[x + 12 * f - 4, y - 110], [x + 12 * f, y - 126], [x + 12 * f + 4, y - 110]], '#d3d6da'); }); });
    },
    turnback({ now, p }) {
      const v = cam(p, now), t = p.turn; sky('dusk', v, now, { hills: ['#7a6470', '#6a5662'] }); veil(S, 0.16, '90,80,96');
      lens(v, 1, () => { flat(224, '#8c7660'); host(420, 226, 1, BLUE, now, { rows: 2, n: 34, k: 0.9 }); [['isr2', 74, 252], ['isr', 138, 258], ['isr2', 206, 250], ['isr', 270, 260], ['isr2', 330, 252]].forEach(([w, x, y], i) => { const f = t * 2 > 0.4 + i * 0.3 ? 1 : -1; person(w, x, y, { face: f, step: f < 0 ? now * 8 + i : null, lean: f < 0 ? 0.2 : 0.02, h1: [14, -46] }); limb([[x + 14 * f, y - 4], [x + 14 * f, y - 112]], '#8a5a34', 2.6); poly([[x + 14 * f - 4, y - 110], [x + 14 * f, y - 126], [x + 14 * f + 4, y - 110]], '#d3d6da'); }); S.dust(266, now, 0.2); });
    },
    flee({ now, p }) {
      const v = cam(p, now), u = p.u * 90; sky('dusk', v, now, { hills: ['#8a6a70', '#765a64'] }); lens(v, 0.8, () => { plume(-60, 212, 230, now, 0.9, 1.4); poly([[-1500, 1100], [-1500, 214], [240, 212], [420, 196], [560, 190], [700, 206], [1900, 210], [1900, 1100]], '#96785f'); });
      lens(v, 1, () => { flat(224, '#a08262'); host(300 + u, 226, 1, RED, now, { rows: 3, n: 9, run: 1.4, seed: 90 }); host(110 + u * 1.1, 224, 1, BLUE, now, { rows: 4, n: 20, run: 1.4 }); S.dust(262, now, 0.28); for (const [x, y, k] of [[40, 278, 1.2], [330, 280, 1.3], [520, 262, 1.5]]) rock(x, y, k, '#8a6e5a', '#735a4c'); });
    },
    spears({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { hills: ['#5a4470', '#4a3862'] }); lens(v, 0.8, () => plume(60, 214, 200, now, 0.5, 1)); lens(v, 1, () => { flat(218, '#6a5058'); fallen(-300, 700, 228, 290, 96, 1.3, 1); limb([[214, 262], [206, 176]], '#8a6a50', 3); poly([[202, 178], [205, 160], [211, 177]], '#a8abbc'); poly([[207, 184], [207, 206], [230 + Math.sin(now * 2) * 3, 200], [226 + Math.sin(now * 2 + 1) * 3, 190]], '#9a4a34'); }); veil(S, 0.12); },
    /** 临门磐 */
    rock({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [90, 56, 12], hills: ['#a88a86', '#957872'] });
      lens(v, 1, () => { flat(230, '#c4a27a'); poly([[34, 232], [58, 188], [66, 146], [104, 132], [118, 108], [170, 100], [186, 76], [246, 82], [262, 98], [304, 106], [318, 150], [348, 168], [384, 232]], '#a67c5c'); poly([[246, 82], [262, 98], [304, 106], [318, 150], [348, 168], [384, 232], [282, 232], [292, 176], [262, 150]], '#8a644b'); poly([[118, 108], [170, 100], [164, 118], [128, 124]], '#bd9470'); poly([[186, 76], [246, 82], [240, 94], [192, 92]], '#bd9470'); for (const [x, y, w] of [[118, 168, 40], [180, 140, 46], [290, 170, 30], [150, 204, 50]]) limb([[x, y], [x + w, y + 5]], 'rgba(80,48,40,.35)', 3); poly([[200, 232], [212, 190], [208, 160], [222, 178], [238, 232]], '#4a3238'); for (let i = 0; i < 26; i++) { const x = 72 + i * 9.6, y = x < 106 ? 142 : x < 178 ? 112 : x < 252 ? 88 : x < 304 ? 110 : 156; soldier(x, y + (i % 2) * 3, 0.78, RED[i % 4], '#5a3a28'); } person('ben', 160, 246, { k: 0.6, face: -1, nod: 0.2 }); person('ben2', 284, 248, { k: 0.6, nod: 0.2, sit: 1, seat: 10 }); rock(30, 256, 1.2); rock(410, 254, 1.4); });
    },
    /** 一座一座的城冒烟 */
    towns({ now, p }) {
      const v = cam(p, now), T = [[40, 206, 0.5], [170, 188, 0.4], [300, 202, 0.52], [430, 190, 0.42], [-90, 194, 0.42], [560, 206, 0.5]]; burntSky(v, now);
      lens(v, 0.8, () => { ridge(204, 14, '#5a3f4c', 0.012, 2); T.forEach(([x, y, k], i) => { const a = cl(p.up * 6 - i * 0.8); plume(x, y - 26, 190, now + i * 3, a, 0.75, '48,36,50'); city(x, y + 6, k, { c: ['#6e505a', '#5f444f', '#3f2c3a'], burn: a }); }); });
      lens(v, 1, () => { flat(224, '#4a3440'); poly([[-1600, 244], [1900, 236], [1900, 256], [-1600, 266]], '#674a52'); host(480, 244, 1, ['#3f4a62', '#4a5870', '#343c54'], now, { rows: 2, n: 34, run: 0.7 }); }); veil(S, 0.08);
    },
    /** 六百人望着家的方向 */
    last({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { hills: null }); lens(v, 0.5, () => { ridge(196, 14, '#6a4a68', 0.012, 2); [[70, 0], [130, 1], [196, 2], [256, 3], [326, 4], [6, 5], [400, 6]].forEach(([x, i]) => { box(x - 8, 180, 18, 8, '#4f3654'); glow(x, 184, 14, 0.6, '255,150,90'); plume(x, 182, 130, now + i * 4, 0.85, 0.42, '52,38,60'); }); });
      lens(v, 1, () => { poly([[-1500, 1100], [-1500, 260], [-260, 246], [-60, 226], [120, 222], [300, 226], [460, 232], [640, 250], [1900, 262], [1900, 1100]], '#5a3f4c'); poly([[-1500, 1100], [-1500, 290], [0, 262], [400, 266], [1900, 300], [1900, 1100]], '#4a3342'); [['ben', 64, 240], ['ben2', 128, 236], ['ben', 196, 238], ['ben2', 262, 236], ['ben', 326, 242]].forEach(([w, x, y], i) => person(w, x, y, { face: i > 2 ? -1 : 1, sit: 1, seat: 12, lean: 0.12, nod: 0.12 + 0.02 * Math.sin(now + i) })); for (let i = 0; i < 26; i++) { const x = i < 13 ? 20 - i * 40 - RN[i] * 10 : 372 + (i - 13) * 40 + RN[i] * 10; put(x, 244 + (i % 2) * 14 + Math.abs(x - 200) * 0.03, 2.1, () => { poly([[-7, 0], [-6, -10], [-2, -17], [4, -15], [8, 0]], RED[i % 4]); oval(3, -20, 3.6, 4, '#4a2f28'); }, 0, i < 13 ? 1 : -1); } }); veil(S, 0.12);
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
