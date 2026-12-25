// 《利未记》第 9 章，「讲成故事」的写法：第八天，铸过金牛犊的亚伦头一次自己走到坛前；儿子们一样一样递给他；献完了，天上什么也没有，大家等着；然后荣光显现，火落在坛上。
// 人是平涂的（people.js），长相与布景在 bible-stage.js、shiloh-stage.js、numbers-stage.js；上帝只用云、光和火。献祭只画牲口、火和烟，不画血。
import { cl, lerp, makeFilm } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { sinaiStage } from './sinai-stage.js';
import { wildStage } from './numbers-stage.js';

const FOLKS = { white: { top: '#f3eee0', cloth: '#f3eee0', shade: '#d0c8b2', edge: '#f3eee0' }, robe: { top: '#3f5f9f', cloth: '#3f5f9f', shade: '#2e477a', sash: '#e0a94c', edge: '#f4cf7d' } };
const SONS = { nadab: { skin: '#a26a44', hair: '#2a1c1a', beard: '#2a1c1a', sash: '#b8433a' }, abihu: { skin: '#9a623f', hair: '#6a3a22', beard: '#6a3a22', sash: '#7a4a8c' }, eleazar: { skin: '#ad7449', hair: '#3a2a22', beard: '#3a2a22', sash: '#4f6f9f' }, ithamar: { skin: '#b07850', hair: '#2a1a18', sash: '#c98a2c' } };
const PLAIN = { nadab: ['#8f5f3a', '#6f482b'], abihu: ['#6f7f5a', '#566344'], eleazar: ['#5a7a94', '#435d73'], ithamar: ['#c98a4a', '#a56c34'] };
const NAMES = ['nadab', 'abihu', 'eleazar', 'ithamar'];
const MORE = { nadab0: { ...FOLK.eleazar, ...SONS.nadab, turban: undefined, top: '#8f5f3a', cloth: '#8f5f3a', shade: '#6f482b' }, abihu0: { ...FOLK.eleazar, ...SONS.abihu, turban: undefined, top: '#6f7f5a', cloth: '#6f7f5a', shade: '#566344' }, cousin1: { ...FOLK.man, cloth: '#a89272', top: '#a89272', shade: '#86725a', sash: '#5a4636', wrap: '#e6dcc0', band: '#86725a' }, cousin2: { ...FOLK.man2, cloth: '#7f8a94', top: '#7f8a94', shade: '#606a73', wrap: '#dcdcd2', band: '#606a73' }, mourner: { ...FOLK.man, top: null, cloth: '#a08358', shade: '#7f6640', sash: '#a08358' }, elder2: { ...FOLK.elder, cloth: '#7a6f8f', top: '#7a6f8f', shade: '#5c536e', wrap: '#ddd6e6', band: '#5c536e' }, man3: { ...FOLK.man, cloth: '#8f5f3a', top: '#8f5f3a', shade: '#6f482b', wrap: '#e6d8b4', band: '#6f482b' }, woman3: { ...FOLK.woman, cloth: '#7f8f5a', top: '#7f8f5a', shade: '#616e42', wrap: '#d3dcb4', band: '#616e42' }, slaveboy: { ...FOLK.child, cloth: '#b59a72', top: '#b59a72', shade: '#8f7855', sash: '#6b4a30' }, princeboy: { ...FOLK.child, cloth: '#f5f1e6', top: '#f5f1e6', shade: '#d6cfbd', sash: '#e0a040', edge: '#f0b451' },
  // 亚伦：平常的衣服（aaron）、刚洗完（aaronbare）、内袍（aaronwhite）、蓝袍（aaronblue）、全套礼服（aaronrobe）
  aaronbare: { ...FOLK.aaron, top: null, cloth: '#efe6d2', shade: '#cbbf9f', sash: '#cbbf9f', edge: '#a56d47', wrap: null }, aaronwhite: { ...FOLK.aaron, ...FOLKS.white, sash: '#b8433a', wrap: null }, aaronblue: { ...FOLK.aaron, ...FOLKS.robe, wrap: null }, aaronrobe: { ...FOLK.aaron, ...FOLKS.robe, wrap: null, turban: '#fbf5e6' },
  ...Object.fromEntries(NAMES.flatMap((n) => { const b = { ...FOLK.eleazar, beard: undefined, turban: undefined, ...SONS[n] }, [c, d] = PLAIN[n]; return [[n, { ...b, ...FOLKS.white, sash: SONS[n].sash, turban: '#fbf5e6' }], [n + 'p', { ...b, top: c, cloth: c, shade: d, sash: '#e6d8b4', edge: '#e8cf9a' }], [n + 'b', { ...b, top: null, cloth: '#efe6d2', shade: '#cbbf9f', sash: '#cbbf9f', edge: b.skin }]]; })),
};
const fr = (x) => ((x % 1) + 1) % 1;
const ROBE = [['#c9b48a', '#a6916a', '#d9cdb0'], ['#8a9a8f', '#6a7a70', '#d8d2c0'], ['#a86a7a', '#86505f', '#dcb0ba'], ['#5a8a94', '#437079', '#b4d0d4'], ['#a08358', '#7f6640', '#e6d8b4'], ['#8f5f3a', '#6f482b', '#caa86a'], ['#6f7f5a', '#566344', '#c5cfae'], ['#7a5f8a', '#5e486c', '#cfc0dc']];
const FACE = ['#a26a44', '#94603d', '#ad7449', '#b07850', '#8a563a'];
const GEMS = ['#b8433a', '#3f8f6a', '#5a4fa8', '#e8f0ea', '#2f7fa0', '#c98a2c', '#8f3f6f', '#4f9f9a', '#d9b45a', '#7a4a8c', '#5f7f3f', '#c96a4c'];

/** 这几章共用的小件：礼服、人群、香炉、牲口、院子 */
const common = (S) => {
  const { poly, limb, box, oval, glow, fade, put, lens, person, sheep, tent } = S, Z = sinaiStage(S), H = wildStage(S), last = {};
  const br = (now, i = 0) => Math.sin(now * 1.6 + i) * 0.7;
  const gait = (id, x) => { const go = Math.abs(x - (last[id] ?? x)) > 0.04; last[id] = x; return go ? x * 0.13 : null; };
  const reach = (a, b, l) => { const dx = b[0] - a[0], dy = b[1] - a[1], d = cl(Math.hypot(dx, dy), 2, l * 2 - 0.2), t = Math.atan2(dy, dx), u = t + Math.acos(cl(d / (2 * l), -1, 1)); return [a, [a[0] + Math.cos(u) * l, a[1] + Math.sin(u) * l], [a[0] + Math.cos(t) * d, a[1] + Math.sin(t) * d]]; };
  /** 穿礼服的亚伦，样子和《民数记》第 20 章同一套（只多一块金牌）。g：1 内袍 2 蓝袍 3 以弗得 4 胸牌 5 头巾 6 金牌（全套）；0 刚洗完 */
  const robed = (x, y, o = {}, g = 6) => {
    const who = g < 1 ? 'aaronbare' : g < 2 ? 'aaronwhite' : g < 5 ? 'aaronblue' : 'aaronrobe', { k = 1, face = 1, sit = 0, seat = 14, lean = 0, nod = 0, breath = 0, step = null, h1 } = o; person(who, x, y, o); if (g < 2) return;
    const hip = [lerp(0, -4, sit), lerp(-47, -seat, sit) - (step === null ? 0 : Math.abs(Math.cos(step)) * 1.6)], sh = [hip[0] + Math.sin(lean) * 35, hip[1] - Math.cos(lean) * 35 - breath], neck = lean * 0.55 + nod, hd = [sh[0] + Math.sin(neck) * 15, sh[1] - Math.cos(neck) * 15];
    put(x, y, k, () => {
      if (sit < 0.5 && step === null) for (let n = 0; n < 6; n++) oval(-10 + n * 5, -5, 1.8, 2.2, n % 2 ? '#e0a94c' : '#b8433a');
      put(hip[0], hip[1], 1, () => {
        if (g >= 3) { if (sit < 0.5) for (const [i, c] of ['#7a4a8c', '#b8433a', '#e0a94c'].entries()) limb([[-7, 9 + i * 3.4], [8, 9 + i * 3.4]], c, 2.6); for (const u of [-6, 8]) limb([[u, -35], [u, g >= 4 ? -27 : -14]], '#e0a94c', 2); }
        if (g >= 4) { box(-6, -28, 15, 18, '#e0a94c', 1.5); for (let r = 0; r < 4; r++) for (let n = 0; n < 3; n++) box(-4.4 + n * 4.3, -26 + r * 4, 3, 2.8, ['#b8433a', '#3f8f6a', '#5a4fa8', '#e8f0ea', '#2f7fa0', '#c98a2c'][(r * 3 + n * 2) % 6], 0.6); }
      }, lean);
      if (g >= 6) put(hd[0], hd[1], 1, () => { box(4, -11.4, 8, 4.6, '#f0b451', 1); }, neck);
      if (h1) { const p = reach([sh[0] + 5, sh[1] + 5], h1, 20), q = [lerp(p[1][0], p[2][0], 0.5), lerp(p[1][1], p[2][1], 0.5)]; limb(p, '#a56d47', 7); limb([p[0], p[1], q], '#3f5f9f', 9.5); limb([q, [lerp(q[0], p[2][0], 0.16), lerp(q[1], p[2][1], 0.16)]], '#f4cf7d', 9); oval(p[2][0], p[2][1], 4, 4, '#a56d47'); }
    }, 0, face);
  };
  /** 香炉：手握的地方在 (x, y)，铜盘在前面 */
  const pan = (x, y, k = 1, { lit = 1, rot = 0, face = 1 } = {}) => put(x, y, k, () => { limb([[-3, 1], [15, 0]], '#8a5228', 3.6); limb([[-3, 0], [15, -1]], '#cf8f50', 1.4); poly([[13, -5], [38, -5], [34, 5], [17, 5]], '#b0713a'); poly([[28, -5], [38, -5], [34, 5], [27, 5]], '#8f5829'); limb([[13, -5], [38, -5]], '#e0a868', 2); for (let n = 0; n < 5; n++) oval(16.6 + n * 4.4, -6.4 - (n % 2) * 1.6, 2.7, 2.2, lit > 0.2 ? (n % 2 ? '#ffb45c' : '#e2582e') : '#4a3a38'); if (lit > 0.05) glow(26, -7, 24, 0.55 * lit, '255,140,70'); }, rot, face);
  const wisp = (x, y, h, now, a = 1, w = 1, c = '246,238,226') => { if (a <= 0.02) return; const at = (t) => x + (Math.sin(t * 6 - now * 1.1 + x) * 9 * t + Math.sin(t * 11 - now * 0.7) * 3 * t + t * t * 14) * w; for (const [e, q, o] of [[1, 11, 0.12], [0.85, 7, 0.15], [0.68, 4, 0.2], [0.5, 2.4, 0.26]]) { const l = [], r = []; for (let i = 0; i <= 12; i++) { const t = (i / 12) * e, k = (0.8 + t * q) * Math.min(1, (1 - i / 12) * 3) * w; l.push([at(t) - k, y - t * h]); r.push([at(t) + k, y - t * h]); } poly([...l, ...r.reverse()], `rgba(${c},${o * a})`); } };
  const folk = (x, y, k, i, { face = 1, arm = 0, bend = 0 } = {}) => put(x, y, k, () => { const [c, d, w] = ROBE[i % 8], q = FACE[i % 5]; put(0, 0, 1, () => { poly([[-11, 0], [-9, -46], [-11, -76], [-5, -82], [6, -82], [11, -76], [9, -46], [12, 0]], c); poly([[-11, 0], [-9, -46], [-11, -76], [-5, -82], [-2, -46], [-3, 0]], d); limb([[-9, -46], [9, -46]], '#5a4636', 3.4); oval(-2.4, -95, 11, 12.4, w); poly([[-13, -94], [-4, -88], [-6, -72], [-14, -74]], w); oval(2.4, -94, 8.4, 9.6, q); poly([[-9, -97], [-4, -105], [5, -106], [11, -100], [3, -100.6], [-3, -96]], w); if (arm > 0) { const hy = lerp(-44, -104, arm); limb([[6, -74], [16, lerp(-58, -84, arm)], [22, hy]], c, 7); oval(23, hy - 1, 4, 4, q); } else limb([[5, -74], [9, -58], [8, -42]], d, 6); }, bend); }, 0, face);
  const grit = (y, c = 'rgba(90,60,40,.2)') => { for (let n = 0; n < 46; n++) limb([[-420 + RN[n] * 1240, y + 6 + RN[n + 50] * 80], [-410 + RN[n] * 1240 + RN[n + 90] * 12, y + 6 + RN[n + 50] * 80]], c, 1.8); };
  /** 公牛；young 1 = 牛犊（没有角、小一点）；头朝右 */
  const ox = (x, y, k, now, { c = '#9a5f3c', d = '#7a482c', young = 0, face = 1 } = {}) => put(x, y, k, () => { for (const [u, q] of [[-22, d], [16, d], [-15, c], [23, c]]) limb([[u, -24], [u, -1]], q, 6.4); oval(0, -35, 30, 15.5, c); poly([[14, -47], [32, -52], [36, -32], [18, -24]], c); const h = -46 + Math.sin(now * 0.9 + x) * 1.2; limb([[26, -40], [38, h]], c, 13); oval(42, h + 1, 11, 7.4, c, 0.4); oval(50, h + 5, 4.6, 4, '#d8b290'); if (!young) { limb([[36, h - 5], [32, h - 15], [38, h - 20]], '#efe3c8', 3); limb([[41, h - 6], [44, h - 16], [51, h - 18]], '#efe3c8', 3); } limb([[33, h - 1], [25, h + 1]], d, 4); limb([[-29, -40], [-35, -28], [-34, -14 + Math.sin(now * 1.6 + x) * 2]], d, 3); }, 0, face);
  const ram = (x, y, k, now, face = 1, c = '#efe6d3') => { sheep(x, y, k, now, c, face); put(x, y, k, () => { limb([[15, -24], [9, -27], [7, -21], [11, -17], [14, -20]], '#a88a5c', 2.8); }, 0, face); };
  const goat = (x, y, k, now, face = 1) => { sheep(x, y, k, now, '#7a5a44', face); put(x, y, k, () => { limb([[16, -23], [12, -32]], '#e0cfa8', 2.4); limb([[19, -24], [17, -33]], '#e0cfa8', 2.4); limb([[20, -16], [19, -9]], '#5a4234', 2.4); }, 0, face); };
  /** 膏油瓶，底在 (x, y) */
  const flask = (x, y, k = 1, rot = 0) => put(x, y, k, () => { oval(0, -9, 8.6, 9, '#c98a4a'); box(-3, -25, 6, 10, '#b0713a', 1); box(-5, -27, 10, 4, '#e0a868', 1.4); limb([[-7, -9], [7, -9]], '#f0c98a', 1.6); }, rot);
  const loaf = (x, y, k = 1, c = '#d9a35c') => put(x, y, k, () => { oval(0, 0, 11, 3.8, '#a8713a'); oval(0, -1.2, 11, 3.4, c); for (let n = 0; n < 3; n++) oval(-5 + n * 5, -1.6, 1.1, 0.7, '#8f5a30'); });
  /** 院子。crowd 人群有多满 0–1；glory 云有多亮 */
  const court = (v, now, { crowd = 0, glory = 0, arms = 0, bow = 0, cloud = 1, ...o } = {}) => {
    const night = o.kind === 'night', dusk = o.kind === 'dusk'; H.court(v, now, { kind: 'day', sun: [110, 30, 16], chair: false, fire: 0, lit: 0.4, ...o });
    lens(v, 1, () => {
      const G = glory, m = (a, b) => { const p = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16)), q = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16)); return `rgb(${p.map((c, i) => Math.round(lerp(c, q[i], G))).join(',')})`; };
      if (night) glow(250, 6, 170, 0.5, '255,170,90'); if (cloud) Z.cloudBank(250, lerp(-8, 20, G), lerp(230, 420, G), lerp(56, 130, G), now, 1, m(night ? '#c98a5a' : dusk ? '#f0c09a' : '#f4eadc', '#ffecba'), m(night ? '#7a4a4a' : dusk ? '#b98078' : '#d3c6bc', '#efc77e'), 12); if (G > 0.01) { glow(250, 40, 300, 0.6 * G, '255,232,168'); glow(250, 140, 170, 0.45 * G, '255,240,200'); }
      if (crowd > 0.02 && bow < 0.5) { const off = (1 - crowd) * 260; Z.crowd(now, { x0: -900 - off, x1: -30 - off, y: 236, rows: 4, n: 34, k: 2.4, gap: 6, arms }); Z.crowd(now, { x0: 446 + off, x1: 1300 + off, y: 236, rows: 4, n: 34, k: 2.4, gap: 6, arms }); for (let n = 0; n < 7; n++) { folk(-230 + n * 32 + RN[n] * 8 - off, 244 + (n % 2) * 8, 0.98, n * 3 + 1, { arm: arms && n % 3 ? arms * (0.7 + 0.3 * Math.sin(now * 4 + n)) : 0 }); if (n < 5) folk(446 + n * 34 + RN[n + 9] * 8 + off, 244 + (n % 2) * 8, 0.98, n * 3 + 2, { face: -1, arm: arms && n % 3 ? arms * (0.7 + 0.3 * Math.sin(now * 4 + n)) : 0 }); } }
      if (crowd > 0.02 && bow >= 0.5) for (const [x0, f, N] of [[-560, 1, 14], [450, -1, 13]]) for (let r = 0; r < 2; r++) for (let n = 0; n < N; n++) heap(x0 + n * 40 + r * 18, 240 + r * 14, 0.95, n * 3 + r, f);
    });
  };
  /** 一个脸伏在地上的人 */
  const heap = (x, y, k, i, f = 1) => put(x, y, k, () => { const [c, d, w] = ROBE[i % 8]; poly([[-24, 0], [-25, -14], [-12, -24], [4, -19], [18, -9], [22, 0]], c); poly([[-24, 0], [-25, -14], [-12, -24], [-8, -10], [-12, 0]], d); limb([[14, -4], [32, -1]], c, 6); oval(19, -8, 8, 7, w); }, 0, f);
  /** 院子的大门，往外看是营地：门在 x 200 */
  const gate = (v, now, { kind = 'day', lit = 0, smoke = 0, sun = [90, 40, 15] } = {}) => {
    const n = kind === 'night' ? 1 : 0, dusk = kind === 'dusk', G = n ? '#34345a' : dusk ? '#a87456' : '#cda772', D = n ? '#2c2c50' : dusk ? '#96644c' : '#bd9864'; S.sky(kind, v, now, { sun, hills: n ? ['#2c3160', '#232650'] : dusk ? ['#7f5a80', '#6b4a70'] : ['#a9a58c', '#94906f'] });
    lens(v, 0.8, () => { box(-1600, 206, 3600, 90, D); for (let r = 0; r < 3; r++) for (let q = 0; q < 16; q++) { const x = -640 + q * 104 + r * 47 + RN[q + r * 16] * 24, y = 208 + r * 12; tent(x, y, 0.3 + r * 0.1, lit * (RN[q + r * 9] > 0.35 ? 1 : 0.1), n ? '#33304c' : (q + r) % 2 ? '#6b5148' : '#5a4650', n ? '#28263f' : '#4a3a40'); if (smoke && (q + r) % 2) wisp(x + 26, y - 6, 74, now + q, smoke * 1.3, 0.8); } });
    lens(v, 1, () => { S.flat(232, G); H.fence(-1200, 106, 234, n); H.fence(294, 1500, 234, n); for (const f of [-1, 1]) for (let i = 0; i < 4; i++) { const C = n ? ['#34406c', '#4c3a68', '#6a3450'] : ['#3f6aa8', '#7a4a8c', '#b8433a']; poly([[200 + f * (90 - i * 5), 166], [200 + f * (85 - i * 5), 166], [200 + f * (83 - i * 5 + Math.sin(now * 0.9 + i)), 234], [200 + f * (90 - i * 5), 234]], C[i % 3]); } box(104, 158, 192, 9, n ? '#74728f' : '#e6d2a4', 2); poly([[116, 234], [284, 234], [420, 420], [-20, 420]], n ? 'rgba(110,110,160,.14)' : 'rgba(255,240,206,.28)'); grit(236); });
  };
  /** 会幕门口的门槛，侧着看：左边是里面，右边是外面。人站在 y 250 */
  const sill = (v, now, { kind = 'dawn', sun = null, lit = 0 } = {}) => {
    const n = kind === 'night' ? 1 : 0; S.sky(kind, v, now, { sun, hills: n ? ['#2c3160', '#232650'] : kind === 'dusk' ? ['#7f5a80', '#6b4a70'] : ['#8d7a86', '#7a6a70'] });
    lens(v, 0.85, () => { H.fence(-200, 1600, 226, n); box(-1600, 222, 3600, 60, n ? '#34345a' : '#b98a62'); });
    lens(v, 1, () => { S.flat(236, n ? '#34345a' : kind === 'dusk' ? '#a87456' : '#c79a6a'); box(-1600, -900, 1786, 1136, n ? '#2a2342' : '#6a4a3e'); for (let q = -20; q < 6; q++) limb([[q * 32 + 6, -300], [q * 32 + 6, 236]], n ? '#221c38' : '#5a3d34', 2); poly([[-1600, 236], [196, 236], [186, 1200], [-1600, 1200]], n ? '#2a2540' : '#8a6248');
      for (let i = 0; i < 5; i++) { const C = n ? ['#34406c', '#4c3a68', '#6a3450'] : ['#3f6aa8', '#7a4a8c', '#b8433a'], w = Math.sin(now * 0.9 + i) * 1.4; poly([[152 + i * 7, -300], [159 + i * 7, -300], [160 + i * 7 + w, 236], [152 + i * 7 + w, 236]], C[i % 3]); } box(186, -300, 14, 540, n ? '#8a6a4a' : '#e0a94c', 1); box(182, 226, 22, 12, n ? '#75789a' : '#c9ccd2', 1); poly([[180, 240], [206, 240], [216, 268], [170, 268]], n ? '#5a4a58' : '#a8743e'); limb([[181, 241], [205, 241]], n ? '#7a6470' : '#d9a35c', 2.4); if (lit) glow(300, 200, 220, 0.6 * lit, '255,226,160'); });
  };
  return { Z, H, br, gait, robed, pan, wisp, folk, grit, ox, ram, goat, flask, loaf, court, heap, gate, sill };
};
const C0 = { cx: 200, cy: 150, z: 0.9 };
const YARD = { ...C0, mx: 176, ax: 262, crowd: 0, el: 1, say: 0 }, WORK = { ...C0, ax: 200, give: 0, what: 0, fire: 24, smoke: 0.4, calf: 0, up: 0, water: 0 }, BLESS = { ...C0, ax: 110, bless: 0, smoke: 0, fire: 8, low: 0 }, GLORY = { ...C0, g: 0, burst: 0, down: 0, fire: 8, two: 1 };
const START = {
  dawn: { ...C0, mx: 520, sit: 1 }, dawn2: { ...C0, mx: 306, sit: 0 }, yard: YARD, calf: { ...C0, z: 1, mix: 0 }, bring: { ...C0, u: 0 }, sky: { ...C0, l: 0 }, rush: { ...C0 }, yard2: { ...YARD, crowd: 1, el: 0 },
  step: { ...C0, ax: 250, go: 0 }, step2: { ...C0, ax: 250, go: 0 }, self: { ...C0, z: 1.2 }, bells: { ...C0, u: 0 }, work: WORK, work2: { ...WORK, smoke: 1 }, horn: { ...C0, sh: 1 }, row: WORK, still: { ...C0, sh: 0 },
  people: { ...WORK, ax: 176, what: 2 }, flour: { ...C0, u: 0 }, noon: { ...WORK, ax: 176, water: 0 }, wave: { ...WORK, ax: 196, up: 0, smoke: 0.6 }, empty: { ...C0, a: 1 },
  bless: BLESS, look: { ...C0, l: 0.2 }, doubt: { ...BLESS, ax: 210 }, door: { ...C0, ax: 190, shut: 0 }, wait: { ...C0, hush: 0 }, door2: { ...C0, ax: 236, shut: 0, out: 1 }, glory: GLORY, fall: { ...C0, u: 0 }, clean: { ...GLORY, g: 1, burst: 1 }, bow: { ...GLORY, g: 1, burst: 0.3, down: 1 }, warm: { ...C0 }, four: { ...C0, l: 1 }, last: { ...C0, l: 0.5 },
};
export const BEATS = chain(START, [
  ['第八天，天刚亮', 'dawn', 8, { cx: 250, cy: 170, z: 1.2, mx: 352 }],
  ['拍平身上的礼服', 'dawn2', 6, { cx: 200, cy: 170, z: 1.5 }],
  ['摩西把以色列的长老也叫来了', 'yard', 7, { cx: 210, cy: 156, z: 1.1 }],
  ['你要取一头公牛犊作赎罪祭', 'yard', 6, { cx: 226, cy: 156, z: 1.9, say: 1 }],
  ['不到一年前，亚伦在这座山下', 'calf', 9, { cx: 206, cy: 176, z: 1.5, mix: 1 }],
  ['百姓也要带东西来', 'bring', 8, { cx: 210, cy: 170, z: 1.2, u: 1 }],
  ['因为今天耶和华要向你们显现', 'sky', 6, { cx: 210, cy: 90, z: 0.95, l: 0.5 }],
  ['消息比人跑得快', 'rush', 7, { cx: 200, cy: 160, z: 1.2 }],
  ['这是耶和华吩咐你们做的事', 'yard2', 7, { cx: 170, cy: 150, z: 0.72, say: 1 }],
  ['坛就在院子里，离亚伦', 'step', 8, { cx: 150, cy: 160, z: 1.05 }],
  ['亚伦站着，脚没有动', 'step', 6, { cx: 252, cy: 196, z: 2.2 }],
  ['你走到坛前', 'step', 6, { cx: 270, cy: 160, z: 1.7 }],
  ['先是替他自己', 'self', 5, { cx: 200, cy: 156, z: 1.7 }],
  ['下摆缀着小金铃', 'bells', 7, { cx: 200, cy: 156, z: 1.1, u: 1 }],
  ['他宰了那头牛犊', 'work', 7, { cx: 120, cy: 160, z: 1.15, ax: 124, calf: 1 }],
  ['儿子们把血递过来', 'horn', 8, { cx: 196, cy: 150, z: 1.15 }],
  ['接着是燔祭，就是整只', 'work2', 8, { cx: 150, cy: 162, z: 1.2, ax: 112, what: 1, give: 1 }],
  ['父亲和四个儿子在坛边站成一排', 'work2', 8, { cx: 246, cy: 184, z: 2.2, ax: 112, what: 1, give: 1 }],
  ['亚伦的手不抖了', 'still', 5, { cx: 190, cy: 150, z: 1.4 }],
  ['轮到百姓的了。先是那只山羊', 'people', 7, { cx: 160, cy: 166, z: 1.3, ax: 140 }],
  ['细面，都从他手里过去', 'flour', 7, { cx: 200, cy: 150, z: 1.1, u: 1 }],
  ['太阳升到头顶', 'noon', 8, { cx: 178, cy: 158, z: 1.8, water: 1 }],
  ['亚伦喝了一口', 'work2', 6, { cx: 120, cy: 140, z: 0.8, ax: 112, what: 1, give: 1 }],
  ['最后是平安祭', 'wave', 7, { cx: 180, cy: 152, z: 1.5, up: 1 }],
  ['都献完了。烟升上去', 'empty', 8, { cx: 200, cy: 80, z: 0.85, a: 0 }],
  ['向百姓举起双手', 'bless', 7, { cx: 130, cy: 150, z: 1.25, bless: 1 }],
  ['人看看他，又看看天', 'look', 7, { cx: 200, cy: 150, z: 1.2 }],
  ['是不是因为那头金牛犊', 'doubt', 8, { cx: 214, cy: 156, z: 2.1, low: 1 }],
  ['和他一起进了会幕', 'door', 9, { cx: 240, cy: 156, z: 1.25, ax: 236, shut: 1 }],
  ['有个孩子刚要开口', 'wait', 7, { cx: 196, cy: 166, z: 1.5, hush: 1 }],
  ['两兄弟并肩走出来', 'door2', 7, { cx: 240, cy: 156, z: 1.45, out: 1 }],
  ['耶和华的荣光就向全体百姓显现', 'glory', 9, { cx: 210, cy: 110, z: 0.75, g: 1 }],
  ['有火从耶和华面前出来', 'fall', 8, { cx: 170, cy: 150, z: 1, u: 1 }],
  ['转眼就干干净净', 'clean', 6, { cx: 70, cy: 170, z: 1.6, burst: 0, fire: 10 }],
  ['百姓看见了', 'bow', 8, { cx: 180, cy: 172, z: 0.85 }],
  ['热气扑在脸上', 'warm', 7, { cx: 190, cy: 160, z: 1.6 }],
  ['他转过头去找儿子们', 'four', 7, { cx: 206, cy: 166, z: 1.35 }],
  ['拿答和亚比户站得最近', 'last', 9, { cx: 200, cy: 170, z: 1.75, l: 0.35 }],
]);
const sets = (K) => {
  const S = bibleStage(K, MORE), { poly, limb, box, oval, glow, fade, put, lens, person, cam, flat, sky, blaze } = S, M = common(S), { Z, H, br, gait, robed, wisp, folk, grit, ox, ram, goat, court, heap } = M;
  const SKIN = '#a56d47', SK2 = '#b98058';
  const sons = (x, y, gap, now, f = () => ({})) => NAMES.forEach((n, i) => person(n, x + i * gap, y - (i % 2) * 5, { k: [1, 0.98, 0.96, 0.88][i], face: -1, breath: br(now, i), ...f(i) }));
  /** 递来递去的一份祭物，用麻布托着 */
  const load = (x, y, k = 1, c = '#c98a6a') => put(x, y, k, () => { poly([[-13, -2], [13, -2], [9, 5], [-9, 5]], '#efe6d2'); oval(0, -4, 10, 4.6, c); oval(-2, -6, 5, 2, '#e6b89a'); });
  const jarful = (x, y, k = 1) => put(x, y, k, () => { poly([[-10, -7], [10, -7], [6, 3], [-6, 3]], '#c98f50'); limb([[-10, -7], [10, -7]], '#e9c07a', 2); });
  /** 坛边：亚伦在 ax，四个儿子站成一排往前递。what 0 空手 1 一份一份递 2 百姓的牲口 */
  const work = ({ now, p }) => {
    const v = cam(p, now); court(v, now, { crowd: 1, fire: p.fire, open: 0, lit: 0.2, sun: p.water > 0.01 || p.up > 0.01 ? [200, 0, 17] : [330, 30, 15] });
    lens(v, 1, () => { if (p.smoke > 0.02) for (const o of [-14, 6]) wisp(42 + o, 176, 280, now + o, p.smoke * 1.3, 2.2);
      const x = p.ax, G = p.what === 1 ? p.give : 0, u = fr(now * 0.55), pass = (n) => (Math.sin((u - n * 0.18) * Math.PI * 2) + 1) / 2;
      if (p.what === 1) { sons(166, 248, 42, now, (i) => ({ h1: [lerp(22, 34, pass(i + 1)), -56], h2: i % 2 ? [-18, -52] : [20, -50] })); for (let n = 0; n < 3; n++) { const q = fr(u + n / 3); load(lerp(308, 96, q), 192 - Math.sin(q * Math.PI * 5) ** 2 * 5, 0.9 * G + 0.05, n % 2 ? '#b9705a' : '#c98a6a'); } }
      else if (p.water > 0.01) { const w = p.water; person('nadab', x + lerp(110, 44, w), 252, { face: -1, step: gait('nw', w * 60), h1: [30, -62], breath: br(now) }); [['abihu', 292], ['eleazar', 330], ['ithamar', 366]].forEach(([n, y], i) => person(n, y, 246, { k: 1 - i * 0.03, face: -1, breath: br(now, i) })); }
      else sons(p.what === 2 ? 262 : 258, 246, 32, now, (i) => ({ h1: [16, -47], h2: [11, -43] }));
      if (p.what === 2) { goat(x + 52, 256, 1.2, now, -1); ox(x + 108, 262, 0.95, now, { face: -1 }); ram(x + 176, 262, 1.15, now, -1); }
      if (p.calf) { ox(x + 56, 258, 0.68, now, { young: 1, face: -1, c: '#b8784c', d: '#93592f' }); }
      const up = p.up, wv = Math.sin(now * 1.8) * 5 * up, st = p.water > 0.01 ? null : gait('aw', x); robed(x, 252, { face: p.water > 0.3 ? 1 : -1, step: st, h1: up > 0.02 ? [28 + wv, lerp(-50, -96, up)] : p.water > 0.3 ? [lerp(16, 20, p.water), lerp(-50, -78, p.water)] : G ? [34, -66 + pass(0) * 8] : [20, -50], h2: up > 0.02 ? [22 + wv, lerp(-46, -92, up)] : [14, -46], nod: up ? -0.12 : p.water > 0.3 ? -0.12 : 0.06, breath: br(now) }); if (up > 0.02) load(x - 26 - wv, 252 + lerp(-54, -101, up), 1.2); if (p.water > 0.01) jarful(x + lerp(76, 14, p.water), lerp(188, 170, p.water), 1); if (p.water > 0.6) for (let n = 0; n < 3; n++) { const q = fr(now * 0.4 + n / 3); oval(x + 5 + n * 2, 160 + q * 26, 1.2, 1.9, `rgba(190,226,240,${0.9 * (1 - q)})`); }
    });
  };
  const yard = ({ now, p }) => {
    const v = cam(p, now); court(v, now, { crowd: p.crowd, open: 0, lit: 0.2, sun: [80, 60, 16], kind: p.el ? 'dawn' : 'day' });
    lens(v, 1, () => { if (p.el) { [['elder', 60], ['man2', 92], ['elder2', 122]].forEach(([w, x], i) => person(w, x, 246 + (i % 2) * 6, { breath: br(now, i) })); for (let n = 0; n < 4; n++) folk(-68 + n * 30, 246 + (n % 2) * 6, 0.98, n * 3 + 1); } sons(p.ax + 42, 246, 29, now); robed(p.ax, 251, { face: -1, nod: 0.05, breath: br(now) }); const s = p.say, c = p.crowd > 0.5; person('mosesold', c ? 196 : p.mx, 252, { face: c ? -1 : 1, h1: [lerp(16, 30, s), lerp(-46, (c ? -92 : -64) + Math.sin(now * 1.6) * 3, s)], h2: c ? [24, -86] : undefined, breath: br(now, 1) }); });
  };
  /** 大特写：坛的一角，亚伦的手指伸过去；sh 手抖不抖 */
  const horn = ({ now, p }) => { const v = cam(p, now), t = p.sh ? Math.sin(now * 23) * 1.8 + Math.sin(now * 17) * 1.2 : 0; sky('day', v, now, { sun: null, hills: ['#a9a58c', '#94906f'] }); lens(v, 0.8, () => H.fence(-900, 1300, 260)); lens(v, 1, () => { flat(256, '#cda772'); blaze(20, 176, 150, p.sh ? 70 : 96, now); limb([[-130, 170], [96, 158]], '#5a3a2c', 20); limb([[-120, 160], [70, 176]], '#6d4836', 16); box(-900, 176, 1040, 500, '#b0713a', 4); box(70, 180, 70, 500, '#935a2c'); box(-900, 168, 1052, 24, '#cf8f50', 4); poly([[84, 172], [146, 172], [160, 96], [128, 128], [104, 150]], '#b0713a'); poly([[128, 172], [146, 172], [160, 96], [144, 122]], '#8f5829'); limb([[104, 150], [128, 128], [158, 98]], '#e9b478', 4);
    if (p.sh) put(172 + t, 112 + t * 0.7, 1, () => { limb([[900, 200], [140, 28]], '#3f5f9f', 76); limb([[144, 29], [128, 25]], '#f4cf7d', 72); limb([[128, 24], [78, 12]], SKIN, 44); oval(66, 12, 30, 26, SKIN); limb([[54, 0], [8, 0]], SKIN, 15); for (let n = 0; n < 3; n++) limb([[54, 13 + n * 10], [34, 16 + n * 9], [48, 22 + n * 8]], n % 2 ? '#96603c' : '#8d5836', 12); limb([[62, -8], [34, -16]], SK2, 11); oval(6, -2, 4.4, 3.4, '#c99372'); }); else { const u = fr(now * 0.35), y = 122 - Math.sin(u * Math.PI) * 14; put(150 - u * 6, y, 1, () => { limb([[900, 180], [170, 22]], '#3f5f9f', 76); limb([[176, 23], [158, 19]], '#f4cf7d', 72); limb([[158, 18], [100, 6]], SKIN, 44); poly([[110, -18], [40, -16], [0, -8], [-6, 4], [40, 16], [110, 26]], SKIN); for (let n = 0; n < 4; n++) limb([[44, -8 + n * 7], [-8 + n * 3, -6 + n * 7]], n % 2 ? SK2 : SKIN, 9); load(14, -16, 2.6); }); } }); };
  /** 等着的百姓 */
  const FAM = [['elder', 60, 1, 0], ['woman2', 116, 1, 1], ['man2', 292, 1, 2], ['woman3', 346, 0.97, 3]];
  const glory = ({ now, p }) => {
    const v = cam(p, now), d = p.down; court(v, now, { crowd: 1, bow: d, arms: d ? 0 : p.g * 0.8, glory: p.g, fire: 0, lit: 0.4 + p.g * 0.6, sun: null });
    lens(v, 1, () => { const f = p.fire + p.burst * 110; if (p.burst > 0.02) { glow(42, 150, 240 * p.burst + 40, 0.8 * p.burst, '255,226,150'); poly([[222, 118], [262, 118], [78, 180], [10, 180]], `rgba(255,232,160,${0.4 * p.burst})`); } blaze(42, 180, 62, f, now); robed(140, 250, { face: -1, breath: br(now), nod: -0.08 * p.g }); person('mosesold', 182, 252, { face: -1, nod: -0.08 * p.g, breath: br(now, 1) }); sons(300, 246, 30, now, () => ({ nod: -0.1 * p.g })); if (d > 0.5) for (let r = 0; r < 2; r++) for (let n = 0; n < 18; n++) heap(-620 + n * 88 + r * 44 + RN[n + r * 24] * 10, 276 + r * 24, 1.15 + r * 0.1, n * 3 + r + 1, 1); });
  };

  return {
    dawn: (o) => dawn(o), dawn2: (o) => dawn(o), yard, yard2: yard, work, work2: work, row: work, people: work, noon: work, wave: work, horn, still: horn, glory, clean: glory, bow: glory,
    /** 活的牛犊，和从前那一头 */
    calf({ now, p }) { const v = cam(p, now), m = p.mix; sky('dusk', v, now, { sun: null, hills: null }); lens(v, 0.6, () => Z.mount(now, { x: 330, y: 220, k: 0.8, tone: 'dusk', cloud: 1 })); lens(v, 1, () => { flat(222, '#a8705a'); grit(224); const g = Math.sin(Math.PI * cl(m)) * 0.4 + m; if (g > 0.05) { glow(262, 196, 130 * cl(g), 0.55 * cl(g), '255,206,96'); } box(224, 232, 80, 22, '#8a6a58', 3); ox(262, 234, 0.95, 0, { c: '#e6ac3c', d: '#b97f28' }); limb([[243, 190], [268, 186]], '#ffe39a', 2.6); person('aaron', 152, 254, { h1: [20, -50], nod: 0.12, breath: br(now) }); for (const [x, r] of [[196, 0.3], [208, -0.5], [186, 0.9]]) put(x, 258, 1, () => { oval(0, 0, 5, 3, '#f0c04a', r); oval(0, 0, 2.4, 1.2, '#a8705a', r); }); }); },
    bring({ now, p }) { const v = cam(p, now); sky('day', v, now, { sun: [60, 40, 15], hills: ['#a9a58c', '#94906f'] }); lens(v, 0.8, () => { box(-1600, 210, 3600, 90, '#bd9864'); for (let n = 0; n < 16; n++) S.tent(-560 + n * 88, 216 + (n % 2) * 7, 0.42, 0, n % 2 ? '#6b5148' : '#5a4650', '#4a3a40'); }); lens(v, 1, () => { flat(230, '#cda772'); grit(232); const o = lerp(-70, 0, p.u), st = p.u < 0.98 ? o * 0.13 : null; const A = [['man', 40], ['man2', 150], ['woman', 226], ['man3', 300]]; goat(84 + o, 256, 1.25, now); limb([[56 + o, 208], [96 + o, 232]], '#8a6a44', 1.6); ox(192 + o - 14, 246, 0.9, now); ram(352 + o, 258, 1.2, now); A.forEach(([w, x], i) => person(w, x + o, 254 + (i % 2) * 4, { step: st === null ? null : st + i, h1: i === 2 ? [18, -58] : [16, -48], h2: i === 2 ? [14, -56] : undefined, breath: br(now, i) })); put(246 + o, 194, 1.1, () => { poly([[-14, -6], [14, -6], [9, 5], [-9, 5]], '#b98d5a'); oval(0, -7, 13, 5, '#f7f0de'); }); }); },
    sky({ now, p }) { const v = cam(p, now); court(v, now, { crowd: 1, glory: p.l * 0.5, open: 0, lit: 0.3, sun: [70, 50, 16] }); lens(v, 1, () => { sons(296, 246, 30, now, () => ({ nod: -0.12 })); robed(252, 251, { face: -1, nod: -0.14, breath: br(now) }); person('mosesold', 176, 252, { nod: -0.1, breath: br(now, 1) }); }); },
    rush({ now, p }) { const v = cam(p, now); sky('day', v, now, { sun: [310, 40, 15], hills: ['#a9a58c', '#94906f'] }); lens(v, 0.8, () => { box(-1600, 208, 3600, 90, '#bd9864'); for (let n = 0; n < 18; n++) S.tent(-600 + n * 88 , 216 + (n % 2) * 8, 0.44, 0, n % 2 ? '#6b5148' : '#5a4650', '#4a3a40'); }); lens(v, 1, () => { flat(228, '#cda772'); grit(230); S.dust(262, now, 0.2); Z.crowd(now, { x0: -700, x1: 1100, y: 238, rows: 2, n: 50, k: 2.2, gap: 6 }); const W = ['woman', 'man', 'child', 'woman2', 'man2', 'man3', 'woman3', 'child']; for (let n = -3; n < 9; n++) { const x = n * 52.5 * 1.6 + fr(now * 0.12) * 84 - 60; const j = (((n - Math.floor(now * 0.12)) % 8) + 8) % 8; person(W[j], x, 258 + (j % 3) * 5, { k: W[j] === 'child' ? 0.66 : 1, step: now * 8 + j * 1.3, lean: 0.2, h1: [22, -56 + Math.sin(now * 8 + j) * 5] }); } put(96, 268, 1.1, () => { poly([[-24, -10], [24, -10], [16, 4], [-16, 4]], '#a8713a'); oval(0, -11, 20, 8, '#f3ead2'); oval(6, -14, 9, 5, '#fbf6e6'); }); }); },
    /** 坛在左，亚伦站在门口，中间一段空地 */
    step: (o) => step(o), step2: (o) => step(o),
    self({ now, p }) { const v = cam(p, now); court(v, now, { crowd: 0, open: 0, lit: 0.2, sun: null }); lens(v, 1, () => { robed(200, 252, { face: -1, nod: 0.34, h1: [6, -72], breath: br(now) * 1.6 }); }); },
    bells({ now, p }) { const v = cam(p, now), o = now * 60, go = Math.sin(now * 3.2); sky('day', v, now, { sun: null, hills: ['#a9a58c', '#94906f'] }); lens(v, 1, () => { flat(236, '#cda772'); for (let n = 0; n < 24; n++) { const x = fr(n / 24 + o / 1700) * 1700 - 700; oval(x, 256 + RN[n] * 60, 16, 3, 'rgba(110,70,40,.2)'); } for (const [s, c, d] of [[-1, '#8f5c3c', '#7a4c30'], [1, SKIN, SK2]]) { const x = 206 + s * go * 34, up = Math.max(0, s * Math.cos(now * 3.2)) * 14; poly([[x + 22, 214 - up], [x - 14, 214 - up], [x - 34, 240 - up], [x - 60, 248 - up], [x - 62, 258 - up], [x + 26, 258 - up]], c); oval(x - 58, 251 - up, 9, 7, d); } poly([[120, -400], [300, -400], [312 + go * 6, 206], [104 + go * 6, 206]], '#3f5f9f'); poly([[210, -400], [300, -400], [312 + go * 6, 206], [230, 206]], '#345290'); poly([[134, -400], [166, -400], [160 + go * 5, 120], [130 + go * 5, 124]], '#e0a94c'); limb([[104 + go * 6, 204], [312 + go * 6, 204]], '#f4cf7d', 7); for (let n = 0; n < 8; n++) { const x = 114 + n * 27 + go * 6, w = Math.sin(now * 6.4 + n) * 0.28; put(x, 206, 1, () => { if (n % 2) { limb([[0, 0], [0, 6]], '#7a4a8c', 3); oval(0, 14, 9, 10, ['#b8433a', '#7a4a8c'][(n >> 1) % 2]); } else { limb([[0, 0], [0, 6]], '#a8742e', 3); poly([[-5, 6], [5, 6], [10, 24], [-10, 24]], '#f0bc4e'); limb([[-10, 24], [10, 24]], '#fbe3a0', 3); oval(w * 10, 28, 3.4, 3.4, '#8a5a24'); } }, w); if (!(n % 2) && Math.abs(w) > 0.2) glow(x, 222, 22, 0.5, '255,240,190'); } }); },
    flour({ now, p }) { const v = cam(p, now), u = p.u; court(v, now, { crowd: 0, open: 0, sun: null, cloud: 0 }); lens(v, 0.4, () => box(-1600, -900, 3600, 2600, 'rgba(250,236,206,.86)')); lens(v, 1, () => { blaze(70, 262, 130, 80, now); box(-900, 256, 1030, 400, '#b0713a', 4); box(-900, 248, 1040, 18, '#cf8f50', 4); wisp(66, 220, 260, now, 0.9, 3, '150,130,120'); poly([[230, 222], [380, 222], [350, 276], [260, 276]], '#b98d5a'); oval(305, 222, 75, 17, '#8a6238'); oval(305, 216, 68, 17, '#f7f0de'); const x = lerp(290, 128, u), y = lerp(196, 140, Math.sin(Math.PI * cl(u * 0.6 + 0.1))); put(x, y, 1, () => { limb([[900, -330], [100, -50]], '#3f5f9f', 64); limb([[106, -52], [90, -44]], '#f4cf7d', 60); limb([[92, -44], [30, -10]], SKIN, 34); oval(10, 2, 28, 22, SKIN); for (let n = 0; n < 4; n++) limb([[-6 + n * 9, 4], [-10 + n * 9, 20]], n % 2 ? SK2 : SKIN, 10); }); for (let n = 0; n < 16; n++) { const q = fr(now * 0.7 + n / 16); oval(x - 8 + (RN[n] - 0.5) * 26, y + 22 + q * lerp(12, 100, u), 1.8, 2.2, `rgba(252,246,230,${0.95 * (1 - q * 0.6)})`); } }); },
    empty({ now, p }) { const v = cam(p, now); court(v, now, { crowd: 1, fire: 12, open: 0, lit: 0.2, sun: [300, 40, 16] }); lens(v, 1, () => { for (const o of [-14, 6]) wisp(42 + o, 176, 300, now + o, 0.2 + p.a * 1.2, 2.4); robed(110, 252, { face: -1, nod: -0.22, breath: br(now) }); sons(250, 246, 34, now, () => ({ nod: -0.16 })); person('mosesold', 208, 250, { face: -1, breath: br(now, 1) }); }); },
    bless: (o) => bless(o), doubt: (o) => bless(o),
    look({ now, p }) { const v = cam(p, now); sky('day', v, now, { sun: [330, 60, 16], hills: ['#a9a58c', '#94906f'] }); lens(v, 0.86, () => H.fence(-900, 1300, 216)); lens(v, 1, () => { flat(220, '#cda772'); Z.crowd(now, { x0: -700, x1: 1100, y: 230, rows: 3, n: 50, k: 2.6, gap: 8 }); const t = Math.sin(now * 0.9); [['man', 40], ['woman', 88], ['elder', 140], ['man2', 196], ['woman2', 248], ['man3', 300], ['woman3', 352], ['elder2', 404], ['man', -10], ['woman', -60]].forEach(([w, x], i) => person(w, x, 262 + (i % 2) * 6, { nod: -0.14 - 0.12 * cl(t + (i % 3) * 0.5), h1: i % 4 === 1 ? [12, -92] : undefined, breath: br(now, i) })); }); },
    door: (o) => door(o), door2: (o) => door(o),
    wait({ now, p }) { const v = cam(p, now); sky('day', v, now, { sun: [330, 70, 16], hills: ['#a9a58c', '#94906f'] }); lens(v, 0.86, () => H.fence(-900, 1300, 216)); lens(v, 1, () => { flat(220, '#cda772'); Z.crowd(now, { x0: -700, x1: 1100, y: 230, rows: 3, n: 50, k: 2.6, gap: 8 }); FAM.forEach(([w, x, k, i]) => person(w, x, 256, { k, breath: br(now, i), h1: [13, -45] })); const h = p.hush; person('woman', 186, 260, { nod: 0.16 * h, lean: 0.06, h1: [lerp(12, 28, h), lerp(-44, -62, h)], h2: [10, -44], breath: br(now) }); person('child', 212, 262, { k: 0.72, h1: h < 0.5 ? [18, -70] : undefined, nod: -0.1 }); limb([[199, 192], [212, 199]], '#ad7449', 6 * cl(h * 3 - 2) + 0.01); }); },
    fall({ now, p }) { const v = cam(p, now), u = p.u, a = cl(u * 2.4), b = cl(u * 2.2 - 0.7); court(v, now, { crowd: 1, glory: 1, fire: 0, lit: 1, sun: null, arms: b }); lens(v, 1, () => { glow(250, 150, 150, 0.7, '255,236,170'); const P = (t) => [lerp(250, 42, t), lerp(150, 178, t) - Math.sin(Math.PI * t) * 92]; glow(...P(a), 70, 0.7, '255,190,100'); for (const [c, w] of [['rgba(232,96,44,.75)', 17], ['#f59a3a', 11], ['#ffe9ae', 5]]) { const l = [], r = []; for (let n = 0; n <= 24; n++) { const t = a * (n / 24), [x, y] = P(t), h = w * (0.35 + 0.65 * n / 24) * (0.8 + 0.3 * Math.sin(n * 1.9 - now * 13)); l.push([x, y - h * 1.3 - (n % 2) * h * 0.7]); r.push([x + 2, y + h * 0.7]); } poly([...l, ...r.reverse()], c); } blaze(42, 180, 66 + b * 20, 14 + b * 130, now); if (b > 0.05) glow(42, 130, 220, 0.6 * b, '255,206,120'); robed(150, 250, { face: -1, lean: -0.12 * b, h1: [lerp(16, 24, b), lerp(-46, -84, b)], breath: br(now) }); person('mosesold', 196, 252, { face: -1, lean: -0.08 * b, breath: br(now, 1) }); sons(306, 246, 30, now, () => ({ lean: -0.1 * b })); }); },
    warm({ now, p }) { const v = cam(p, now); court(v, now, { kind: 'noon', crowd: 0, glory: 0.35, fire: 0, lit: 0.8, sun: null }); lens(v, 1, () => { blaze(112, 182, 64, 46, now); H.bronze(112, 234, 1, now, 0); glow(180, 170, 130, 0.5 + 0.06 * Math.sin(now * 6), '255,170,90'); robed(202, 252, { face: -1, h1: [20, -54], h2: [16, -50], breath: br(now) * 1.4 }); }); },
    four({ now, p }) { const v = cam(p, now); court(v, now, { kind: 'noon', crowd: 0, glory: 0.3, altar: false, lit: 0.9, sun: null }); lens(v, 1, () => { glow(110, 190, 220, 0.5 + 0.06 * Math.sin(now * 6), '255,150,80'); robed(118, 254, { face: 1, breath: br(now), h1: [18, -50] }); NAMES.forEach((n, i) => person(n, 196 + i * 40, 250 - (i % 2) * 4, { k: [1, 0.98, 0.96, 0.88][i], face: -1, breath: br(now, i), h1: [14, -47], nod: -0.03 })); fade(0.2 + 0.05 * Math.sin(now * 7), () => { for (let i = 0; i < 4; i++) glow(186 + i * 40, 176, 44, 0.9, '255,150,70'); }); }); },
    last({ now, p }) { const v = cam(p, now); court(v, now, { kind: 'noon', crowd: 0, glory: p.l * 0.4, altar: false, lit: 0.7, sun: null }); lens(v, 1, () => { H.bronze(120, 236, 1, now, 0); blaze(120, 184, 50, 16 + p.l * 24, now); glow(150, 190, 150, 0.4 + 0.05 * Math.sin(now * 5), '255,150,80'); person('ithamar', 356, 246, { k: 0.88, face: 1, breath: br(now, 3) }); person('eleazar', 326, 248, { face: 1, breath: br(now, 2) }); person('abihu', 240, 250, { face: -1, breath: br(now, 1), nod: 0.06 }); person('nadab', 202, 254, { face: -1, breath: br(now), nod: 0.08, h1: [20, -52] }); }); },
  };
  function dawn({ now, p }) { const v = cam(p, now); court(v, now, { kind: 'dawn', sun: [30, 130, 16], open: 0.1, fire: 8, lit: 0.4 }); lens(v, 1, () => { const s = p.sit, q = { sit: s, seat: 14, legs: s ? 'cross' : 'front' }; person('mosesold', p.mx, 252, { face: -1, step: gait('md', p.mx), h1: [16, -50], breath: br(now, 5) }); [['nadab', 130], ['abihu', 164], ['eleazar', 244], ['ithamar', 274]].forEach(([n, x], i) => person(n, x, 250 + (i % 2) * 5, { ...q, k: n === 'ithamar' ? 0.88 : 1, nod: s ? 0.3 : 0.12, h1: s ? undefined : [12, -36 + Math.sin(now * 5 + i) * 5], h2: s ? undefined : [8, -30 + Math.cos(now * 5 + i) * 5], breath: br(now, i) })); robed(206, 254, { ...q, face: 1, nod: s ? 0 : 0.16, h1: s ? [30, -26] : [12, -46 + Math.sin(now * 4) * 3], breath: br(now, 2) }); }); }
  function step({ now, p }) { const v = cam(p, now); court(v, now, { crowd: 1, fire: 24, open: 0, lit: 0.2 }); lens(v, 1, () => { person('mosesold', 300, 252, { face: -1, h1: [36, -62 + Math.sin(now * 1.4) * 2], breath: br(now, 1) }); sons(338, 246, 26, now); ox(196, 258, 0.68, now, { young: 1, face: -1, c: '#b8784c', d: '#93592f' }); robed(p.ax, 252, { face: -1, nod: 0.12, h1: [14, -45], h2: [10, -42], breath: br(now) }); }); }
  function bless({ now, p }) { const v = cam(p, now), b = p.bless, l = p.low; court(v, now, { crowd: 1, fire: p.fire, open: 0, lit: 0.2, sun: [330, 90, 16] }); lens(v, 1, () => { if (b > 0.02 || !l) { robed(p.ax, 252, { face: -1, h1: [lerp(16, 24, b), lerp(-46, -108, b)], h2: [lerp(12, 14, b), lerp(-44, -110, b)], nod: -0.06 * b, breath: br(now) }); person('mosesold', 206, 250, { face: -1, breath: br(now, 1) }); sons(270, 246, 30, now); } else robed(p.ax, 252, { face: -1, nod: 0.36 * l, h1: [lerp(16, 9, l), lerp(-46, -66, l)], h2: [6, -44], breath: br(now) * 1.6 }); }); }
  function door({ now, p }) { const v = cam(p, now), out = p.out ?? 0, open = out ? 1 : 1 - p.shut; court(v, now, { crowd: 1, fire: 8, open: out ? 1 : Math.max(0, open), lit: out ? 0.9 : 0.6, sun: [330, 90, 16] }); lens(v, 1, () => { if (out) { person('mosesold', 224, 250, { face: -1, h1: [22, -88], h2: [16, -84], breath: br(now, 1) }); robed(266, 251, { face: -1, h1: [24, -100], h2: [16, -100], breath: br(now) }); } else { const a = 1 - cl((p.shut - 0.35) * 3), k = lerp(1, 0.86, p.shut); if (a > 0.02) fade(a, () => { person('mosesold', p.ax + 26, 246, { k, step: now * 4, breath: 0 }); robed(p.ax - 6, 247, { k, step: now * 4 + 1 }); }); } sons(out ? 330 : 322, 246, 28, now); }); }
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
