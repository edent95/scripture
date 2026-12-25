// 《利未记》第 8 章，「讲成故事」的写法：弟弟摩西当着全体百姓，替哥哥亚伦洗身、穿礼服、倒油；血抹在耳朵、拇指、脚趾上；父亲和四个儿子在会幕门口守七天，一步也不能出去。
// 人是平涂的（people.js），长相与布景在 bible-stage.js、shiloh-stage.js、numbers-stage.js；上帝只用云和光。献祭只画牵来的牲口、火和烟，不画血。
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
const YARD = { ...C0, ax: 470, crowd: 0, say: 0 }, DRESS = { ...C0, g: 0, act: 0, pour: 0, oil: 0, spray: 0, back: 0 }, ALTAR = { ...C0, beast: 0, bx: 150, hands: 0, m: 0, fire: 22, smoke: 0, crowd: 1 };
const START = {
  yard: YARD, yard2: { ...YARD, ax: 312, crowd: 1 }, items: { ...C0, z: 1.1 }, people: C0, gold: { ...C0, z: 1 }, wash: { ...C0, n: 0 }, wash2: { ...C0, n: 1 },
  dress: DRESS, dress2: { ...DRESS, g: 4.4 }, dress3: { ...DRESS, g: 6 }, dress4: { ...DRESS, g: 6, oil: 1 }, boys: C0, chest: { ...C0, z: 0.9, urim: 0 }, inside: { ...C0, mx: 90, up: 0 }, sprinkle: { ...C0, n: 0 }, drip: { ...C0, z: 0.9, u: 0 }, four: { ...C0, dab: 0 }, four2: { ...C0, dab: 0 },
  altar: ALTAR, brow: { ...C0, m: 0 }, horns: { ...ALTAR, beast: 0, m: 1 }, outside: C0, altar2: { ...ALTAR, beast: 2, fire: 30 }, altar3: { ...ALTAR, beast: 0, fire: 34, smoke: 0, hands: 0 }, altar4: { ...ALTAR, beast: 3, bx: 176 },
  ear: { ...C0, u: 0 }, thumb: { ...C0, u: 0 }, toe: { ...C0, u: 0 }, palms: { ...C0, full: 1, sway: 0 },
  eve: { ...C0, crowd: 1, look: 0 }, gate: { ...C0, ix: 60 }, still: { ...C0, crowd: 0, look: 0 }, night: { ...C0, cloak: 0 }, smoke: { ...C0, pt: 0 }, sleep: { ...C0, n: 0 }, sill: { ...C0, z: 1.2, lit: 0 },
};
export const BEATS = chain(START, [
  ['会幕造好了。门帘垂着', 'yard', 7, { cx: 230, cy: 136, z: 0.8 }],
  ['耶和华叫摩西去把一个人带来', 'yard', 7, { cx: 300, cy: 166, z: 1.35, ax: 312 }],
  ['要用的东西摆在会幕门口', 'items', 7, { cx: 206, cy: 170, z: 1.35 }],
  ['孩子骑到了父亲肩上', 'people', 6, { cx: 190, cy: 150, z: 1.15 }],
  ['不到一年前，也是他们围着他', 'gold', 8, { cx: 206, cy: 160, z: 1.3 }],
  ['亚伦没有回头看', 'yard2', 7, { cx: 322, cy: 158, z: 2.1 }],
  ['摩西对大家说', 'yard2', 6, { cx: 190, cy: 150, z: 0.78, say: 1 }],
  ['他先端来水', 'wash', 8, { cx: 200, cy: 164, z: 1.6 }],
  ['以他玛最小，被凉水激得一缩', 'wash2', 8, { cx: 216, cy: 166, z: 1.25 }],
  ['亲手替哥哥套上，系好腰带', 'dress', 8, { cx: 204, cy: 170, z: 1.6, g: 1, act: 1 }],
  ['外面是一件蓝袍子', 'dress', 8, { cx: 216, cy: 160, z: 1.85, g: 3.4 }],
  ['他们小时候没有一起长大', 'boys', 8, { cx: 200, cy: 156, z: 1.05 }],
  ['然后是胸牌。上面十二块宝石', 'chest', 8, { cx: 200, cy: 150, z: 1.1 }],
  ['胸牌里还放着', 'chest', 6, { cx: 200, cy: 130, z: 1.45, urim: 1 }],
  ['头巾裹好，前面安上一块金牌', 'dress2', 8, { cx: 212, cy: 150, z: 1.9, g: 6, act: 1 }],
  ['先走进会幕，把里面的东西', 'inside', 8, { cx: 190, cy: 160, z: 1.3, mx: 186, up: 1 }],
  ['把油弹了七次', 'sprinkle', 7, { cx: 90, cy: 176, z: 1.6, n: 1 }],
  ['举起了瓶子', 'dress3', 6, { cx: 200, cy: 156, z: 1.55, pour: 1 }],
  ['它流过额头，流过白胡子', 'drip', 9, { cx: 210, cy: 150, z: 1.1, u: 1 }],
  ['帐幕抹过的油，坛抹过的油', 'dress4', 6, { cx: 220, cy: 166, z: 1.55, back: 1 }],
  ['四个儿子也穿上了内袍', 'four', 7, { cx: 210, cy: 166, z: 1.45 }],
  ['公牛牵来了', 'altar', 8, { cx: 190, cy: 164, z: 1.2, beast: 1, bx: 150, hands: 1 }],
  ['牛的额头是热的', 'brow', 8, { cx: 200, cy: 156, z: 1.15 }],
  ['摩西用指头蘸了血', 'horns', 7, { cx: 60, cy: 176, z: 1.7 }],
  ['拿到营外去烧掉了', 'outside', 6, { cx: 210, cy: 156, z: 1 }],
  ['接着是一只公绵羊', 'altar3', 7, { cx: 130, cy: 104, z: 0.75, smoke: 1 }],
  ['动手的都是摩西', 'altar3', 6, { cx: 216, cy: 176, z: 1.5 }],
  ['还有一只羊，是', 'altar4', 6, { cx: 190, cy: 182, z: 1.7, hands: 1 }],
  ['右耳垂上', 'ear', 6, { cx: 200, cy: 150, z: 1.1, u: 1 }],
  ['右手的大拇指上', 'thumb', 6, { cx: 200, cy: 150, z: 1.1, u: 1 }],
  ['右脚的大脚趾上', 'toe', 6, { cx: 200, cy: 156, z: 1.1, u: 1 }],
  ['四个儿子也一样，耳朵', 'four2', 7, { cx: 200, cy: 160, z: 1.35, dab: 3 }],
  ['摊开的手掌上，满满一捧', 'palms', 9, { cx: 200, cy: 156, z: 1.1, full: 0, sway: 1 }],
  ['末了，摩西把油和血弹在', 'dress4', 6, { cx: 210, cy: 164, z: 1.7, spray: 1 }],
  ['太阳偏西了', 'eve', 7, { cx: 230, cy: 156, z: 1 }],
  ['七天之内你们不可走出', 'eve', 6, { cx: 226, cy: 160, z: 1.8, look: 0 }],
  ['以他玛朝外面看了看', 'gate', 7, { cx: 180, cy: 170, z: 1.35, ix: 112 }],
  ['昼夜留在会幕门口', 'eve', 6, { cx: 280, cy: 160, z: 1.6 }],
  ['人散了。院子里只剩下', 'still', 7, { cx: 230, cy: 140, z: 0.72, crowd: 0 }],
  ['夜里冷，五个人挨着', 'night', 9, { cx: 230, cy: 182, z: 1.45, cloak: 1 }],
  ['别人的帐篷里升起炊烟', 'smoke', 7, { cx: 200, cy: 168, z: 1.3, pt: 1 }],
  ['到了第七天夜里', 'sleep', 10, { cx: 262, cy: 196, z: 1.5, n: 4 }],
  ['门槛就在他脚边', 'sill', 9, { cx: 206, cy: 200, z: 1.9, lit: 1 }],
]);
const sets = (K) => {
  const S = bibleStage(K, MORE), { poly, limb, box, oval, glow, fade, put, lens, person, cam, flat, sky, blaze, oil, tent, above } = S, M = common(S), { Z, H, br, gait, robed, wisp, folk, grit, ox, ram, flask, loaf, court, gate, sill } = M;
  const SKIN = '#a56d47', SK2 = '#b98058', MOS = '#a26a44';
  /** 麻布帘子做背景 */
  const linen = (v, now, y = 226) => { lens(v, 0.6, () => { box(-1600, -900, 3600, 1300, '#e6d8b6'); for (let n = -16; n < 26; n++) poly([[n * 44, -400], [n * 44 + 14, -400], [n * 44 + 14 + Math.sin(now * 0.7 + n) * 2, 400], [n * 44 + Math.sin(now * 0.7 + n) * 2, 400]], '#d8c79f'); if (y < 300) { for (const [i, c] of ['#3f6aa8', '#7a4a8c', '#b8433a'].entries()) box(-1600, 40 + i * 8, 3600, 8, c); box(-1600, 34, 3600, 6, '#e0a94c'); for (let n = -14; n < 24; n++) { const u = n * 48 + 10; poly([[u, 92], [u + 7, 103], [u, 114], [u - 7, 103]], ['#3f6aa8', '#7a4a8c', '#b8433a'][((n % 3) + 3) % 3]); } } }); lens(v, 1, () => { flat(y, '#cda772'); grit(y); }); };
  const sons = (x, y, gap, now, suf = '', f = () => ({})) => NAMES.forEach((n, i) => person(n + suf, x + i * gap, y - (i % 2) * 5, { k: [1, 0.98, 0.96, 0.88][i], face: -1, breath: br(now, i), ...f(i) }));
  /** 金牛犊，回想里的 */
  const gold = (x, y, k, now) => { glow(x, y - 34 * k, 100 * k, 0.6, '255,206,96'); ox(x, y, k, now * 0, { c: '#e6ac3c', d: '#b97f28' }); limb([[x - 20 * k, y - 45 * k], [x + 6 * k, y - 49 * k]], '#ffe39a', 2.6 * k); };
  /** 大手：腕在 (0,0) 朝右伸，掌心朝上 */
  const bigpalm = (x, y, k, face, sleeve, skin = SKIN, light = SK2) => put(x, y, k, () => { limb([[-900, 226], [-50, 12]], sleeve, 44); limb([[-54, 13], [0, 0]], skin, 30); poly([[-14, -16], [30, -17], [84, -11], [88, -4], [40, 12], [-10, 17]], skin); for (let n = 0; n < 4; n++) limb([[34, -10 + n * 5], [86 - Math.abs(n - 1) * 5, -10 + n * 5]], n % 2 ? light : skin, 8); limb([[4, -10], [30, -26], [46, -25]], light, 10); oval(18, 0, 24, 9, light); }, 0, face);

  const yard = ({ now, p }) => {
    const v = cam(p, now); court(v, now, { crowd: p.crowd, open: 0, lit: 0.2 });
    lens(v, 1, () => { const x = p.ax; if (x < 465) { person('mosesold', x - 100, 250, { face: p.say > 0.4 ? -1 : 1, step: gait('m', x), h1: p.say > 0.02 ? [lerp(10, 30, p.say), lerp(-46, -88, p.say)] : [20, -52], h2: p.say > 0.02 ? [lerp(8, 24, p.say), lerp(-44, -82, p.say)] : undefined, breath: br(now) }); sons(x + 40, 244, 27, now, 'p', () => ({ step: gait('s', x) })); person('aaron', x, 250, { face: -1, step: gait('a', x), nod: 0.14, breath: br(now, 2) }); } });
  };
  const altar = ({ now, p }) => {
    const v = cam(p, now); court(v, now, { crowd: 1, fire: p.fire, open: 0, lit: 0.2, sun: [330, 30, 15] });
    lens(v, 1, () => {
      const b = p.beast, h = p.hands, bx = p.bx; if (p.smoke > 0.02) for (const o of [-16, 0, 16]) wisp(42 + o, 170, 330, now + o, p.smoke * 1.5, 2.6);
      const low = b === 3 || b === 2 ? 1 : 0; sons(262, 246, 27, now, '', (i) => (h > 0.05 && i < 2 ? { h1: [lerp(8, 34, h), lerp(-42, -52 + low * 14, h)], lean: 0.12 * h + low * 0.14 * h } : { h1: [14, -45], h2: [10, -42] }));
      if (b === 0 && p.m < 0.5) robed(212, 252, { face: -1, h1: [16, -48], h2: [12, -45], breath: br(now) }); else if (p.m < 0.5) robed(226, 252, { face: -1, h1: [lerp(8, 34, h), lerp(-42, -58 + low * 20, h)], h2: [lerp(6, 30, h), lerp(-42, -54 + low * 20, h)], lean: (0.08 + low * 0.24) * h, breath: br(now) });
      if (p.m > 0.5) person('mosesold', 104, 250, { face: -1, h1: [34, -62 + Math.sin(now * 1.4) * 2], h2: [14, -48], lean: 0.12, breath: br(now, 1) }); else person('mosesold', b ? bx - 62 : 104, 250, { face: b ? 1 : -1, h1: b ? [22, -38] : [30, -66 + Math.sin(now * 1.6) * 4], breath: br(now, 1) });
      if (b === 1) ox(bx, 254, 1.02, now); if (low) ram(bx + 6, 256, 1.35, now);
    });
  };
  const flask0 = (x, P) => flask(x + lerp(20, 26, P), 252 + lerp(-42, -122, P), 0.9, lerp(0, 2.1, P));
  const dress = ({ now, p }) => {
    const v = cam(p, now), g = p.g, a = p.act, P = p.pour, t = Math.sin(now * 2.2); linen(v, now); const G = Math.max(0, Math.floor(g + 0.02));
    lens(v, 1, () => {
      if (g < 5.5) { box(276, 214, 84, 6, '#8a5a3a', 1); for (const u of [282, 350]) box(u, 220, 5, 26, '#6d4530'); if (g < 4.5) { box(284, 205, 38, 9, '#3f5f9f', 2); box(288, 198, 32, 7, '#7a4a8c', 2); } box(330, 207, 22, 7, '#e8b85a', 1); oval(341, 204, 9, 4, '#fbf5e6'); } else flask(340, 246, 1);
      if (p.oil > 0.5) glow(232, 160, 90, 0.45, '255,222,140'); robed(232, 250, { face: -1, nod: 0.05 + 0.13 * P, h1: g < 0.4 ? [30, -58] : undefined, breath: br(now) }, G);
      const up = g > 4.2 && P < 0.05 && p.spray < 0.05 && p.back < 0.05, m = g < 1.4 ? -58 : g < 3.6 ? -50 : -60; let h1 = [36, m + t * 3], h2 = [33, m + 12 - t * 3], x = 180, lean = 0.18;
      if (g < 0.6) { h1 = [34, -70]; h2 = [32, -52]; } if (up) { h1 = [38, -103 + t * 1.4]; h2 = [35, -96 - t]; x = 190; lean = 0.02; } if (P > 0.02) { x = 196; lean = 0; h1 = [lerp(18, 28, P), lerp(-52, -112, P)]; h2 = [12, -48]; } if (p.back > 0.3) { x = 166; lean = 0; h1 = [16, -50]; h2 = [12, -46]; } if (p.spray > 0.02) { x = 160; lean = 0; const u = fr(now * 0.7); h1 = [lerp(20, 36, u), lerp(-62, -78, u)]; h2 = [14, -48]; }
      if (P > 0.02) flask0(x, P); person('mosesold', x, 252, { h1, h2, lean, breath: br(now, 1), nod: g < 3 && !P ? 0.12 : 0 });
      if (g < 0.9) put(x + 40, 178, 1, () => { poly([[-12, 0], [12, 0], [17, 52], [-16, 52]], '#f7f2e6'); poly([[-12, 0], [-4, 0], [-6, 52], [-16, 52]], '#d6cdb8'); limb([[-12, 4], [-20, 18]], '#f7f2e6', 8); limb([[12, 4], [21, 16]], '#f7f2e6', 8); });
      if (p.spray > 0.02) for (let n = 0; n < 9; n++) { const u = fr(now * 0.7 + n * 0.02); oval(lerp(198, 226 + (n % 3) * 8, u), lerp(176, 170 + n * 7, u), 1.7, 2, 'rgba(226,170,70,.9)'); } if (p.spray > 0.02 || p.oil > 1) for (let n = 0; n < 9; n++) oval(224 + RN[n] * 16, 186 + RN[n + 9] * 52, 1.4, 1.2, 'rgba(140,90,60,.6)');
    });
  };
  const eve = ({ now, p }) => {
    const v = cam(p, now); court(v, now, { kind: 'dusk', sun: [60, 60, 18], crowd: p.crowd, fire: 14, lit: 0.6 });
    lens(v, 1, () => { sons(300, 246, 27, now); robed(262, 250, { face: -1, breath: br(now), nod: 0.04 }); if (p.crowd > 0.3) { person('mosesold', 190, 250, { h1: [lerp(28, 32, Math.sin(now * 1.7)), -66 + Math.sin(now * 1.7) * 4], breath: br(now, 1) }); } });
  };
  /** 四个儿子一排；dab：摩西走到第几个 */
  const four = ({ now, p }) => { const v = cam(p, now), d = p.dab; linen(v, now); lens(v, 1, () => { NAMES.forEach((n, i) => person(n, 140 + i * 48, 250, { k: [1, 0.98, 0.96, 0.88][i], face: d > 0 ? -1 : i % 2 ? -1 : 1, nod: d > 0 ? 0 : 0.06 + 0.08 * Math.sin(now * 1.2 + i), h1: d > 0 ? [16, -46] : i === 1 ? [22, -74] : [13, -47], breath: br(now, i) })); if (d > 0) { const x = 98 + d * 48; person('mosesold', x, 258, { h1: [27, -84], h2: [14, -48], step: gait('dm', x), breath: br(now, 1) }); } }); };
  /** 大特写的指头：指尖在 (x, y)，从左边伸进来 */
  const finger = (x, y, rot = 0) => put(x, y, 1, () => { limb([[-900, 150], [-130, 22]], '#a8543a', 74); limb([[-140, 24], [-78, 12]], MOS, 46); oval(-66, 12, 30, 27, MOS); limb([[-52, 0], [-8, 0]], MOS, 15); for (let n = 0; n < 3; n++) limb([[-54, 13 + n * 10], [-34, 16 + n * 9], [-48, 22 + n * 8]], n % 2 ? '#96603c' : '#8d5836', 12); limb([[-62, -8], [-34, -16]], '#b47c54', 11); oval(-6, -2, 4.4, 3.4, '#c99372'); }, rot);

  return {
    yard, yard2: yard, altar, altar2: altar, altar3: altar, altar4: altar, horns: altar, dress, dress2: dress, dress3: dress, dress4: dress, eve, still: eve, four, four2: four,
    items({ now, p }) { const v = cam(p, now); linen(v, now, 214); lens(v, 1, () => { ox(330, 232, 0.95, now, { face: -1 }); ram(92, 232, 1.2, now); ram(56, 240, 1.25, now, 1, '#e4d8c0'); limb([[60, 214], [92, 214], [118, 226]], '#8a6a44', 1.6); box(126, 212, 152, 8, '#8a5a3a', 2); for (const u of [134, 262]) box(u, 220, 7, 34, '#6d4530'); box(138, 200, 46, 12, '#3f5f9f', 3); box(141, 190, 41, 10, '#f3eee0', 3); box(144, 182, 34, 8, '#7a4a8c', 3); limb([[146, 186], [176, 186]], '#e0a94c', 2); oval(161, 178, 15, 6, '#fbf5e6'); flask(204, 212, 1.25); poly([[224, 196], [270, 196], [262, 212], [232, 212]], '#b98d5a'); for (let n = 0; n < 5; n++) limb([[227 + n * 9, 198], [232 + n * 7, 211]], '#8a6238', 1.6); for (let n = 0; n < 4; n++) loaf(236 + n * 8, 195 - (n % 2) * 4, 0.95, n % 2 ? '#e6bd80' : '#d9a35c'); }); },
    people({ now, p }) { const v = cam(p, now); sky('day', v, now, { sun: [70, 30, 16], hills: ['#a9a58c', '#94906f'] }); lens(v, 0.86, () => { H.fence(-900, 1300, 216); }); lens(v, 1, () => { flat(220, '#cda772'); Z.crowd(now, { x0: -700, x1: 1100, y: 226, rows: 3, n: 60, k: 2.6, gap: 8 }); for (let n = 0; n < 15; n++) folk(-250 + n * 58 + RN[n] * 12, 250, 1.05, n * 3 + 1); for (let n = 0; n < 10; n++) { const x = -210 + n * 84 + RN[n + 9] * 10; if (n % 3 === 1) person('child', x + 2, 270 - 84, { k: 0.66, sit: 1, seat: 10, h1: [18, -44 + Math.sin(now * 2 + n) * 4], h2: [14, -36] }); folk(x, 276, 1.12, n * 5 + 2, { bend: 0.02 * Math.sin(now + n) }); } }); },
    gold({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: null, hills: null }); lens(v, 0.6, () => Z.mount(now, { x: 330, y: 220, k: 0.8, tone: 'dusk', cloud: 1 })); lens(v, 1, () => { flat(222, '#a8705a'); box(222, 226, 78, 26, '#8a6a58', 3); gold(258, 228, 1.05, now); blaze(150, 254, 34, 30, now); person('aaron', 190, 252, { h1: [28, -66], breath: br(now) }); for (let n = 0; n < 6; n++) folk(-20 + n * 27, 248 + (n % 2) * 8, 0.98, n * 3 + 1, { arm: 0.6 + 0.4 * Math.sin(now * 4 + n) }); for (let n = 0; n < 5; n++) folk(326 + n * 28, 248 + (n % 2) * 8, 0.98, n * 3 + 2, { face: -1, arm: 0.6 + 0.4 * Math.sin(now * 4 + n) }); }); },
    wash: (o) => wash(o), wash2: (o) => wash(o),
    boys({ now, p }) { const v = cam(p, now); sky('day', v, now, { sun: null, hills: ['#c9b98a', '#b7a878'] }); lens(v, 1, () => { flat(214, '#d3b27c'); poly([[176, 214], [208, 214], [262, 420], [120, 420]], '#5f9fb8'); for (let n = 0; n < 5; n++) { const y = 224 + n * 14; limb([[182 - n * 5, y], [196 + Math.sin(now + n) * 6, y + 1]], 'rgba(255,255,255,.4)', 1.6); } S.house(60, 236, 1.3, 0, '#a07a56', '#86633f'); S.house(-46, 230, 1.1, 0, '#967150', '#7c5a3a'); for (let n = 0; n < 6; n++) box(104 + (n % 3) * 13, 246 - Math.floor(n / 3) * 7, 12, 6, n % 2 ? '#8a6242' : '#9c7350', 1); person('slaveboy', 128, 256, { k: 0.78, h1: [18, -56], nod: -0.05, breath: br(now) });
      box(262, 96, 220, 142, '#ead9b0'); box(252, 88, 240, 12, '#d8bf86'); for (let n = 0; n < 5; n++) { const x = 270 + n * 44; box(x, 100, 16, 136, ['#c9643f', '#e6c06a'][n % 2]); box(x - 4, 100, 24, 8, '#3f8f8a'); box(x - 4, 230, 24, 8, '#b98d5a'); } person('princeboy', 306, 250, { k: 0.7, face: -1, h1: [16, -50], breath: br(now, 1) }); S.palm(238, 236, 0.8, now); }); },
    /** 胸牌近看：金线、十二块石头、两根金链 */
    chest({ now, p }) { const v = cam(p, now); lens(v, 0.5, () => { box(-1600, -900, 3600, 2600, '#34528c'); for (let n = -20; n < 30; n++) limb([[n * 40, -500], [n * 40 + 20, 800]], '#2e477a', 9); }); lens(v, 1, () => { poly([[96, -400], [304, -400], [312, 700], [88, 700]], '#4668ab'); for (let n = -4; n < 12; n++) { const y = -20 + n * 34; limb([[96, y], [304, y]], ['#7a4a8c', '#b8433a', '#3f6aa8'][((n % 3) + 3) % 3], 7); limb([[96, y + 14], [304, y + 14]], '#e6b860', 2); } for (const x of [128, 272]) limb([[x, -80], [x, 72]], '#f0c46a', 7); const h = Math.sin(now * 1.6) * 1.2, U = p.urim; put(0, h, 1, () => { box(122, 62, 156, 176, '#a8742e', 8); box(126, 66, 148, 168, '#e8b85a', 6); for (let r = 0; r < 4; r++) for (let n = 0; n < 3; n++) { const x = 136 + n * 45, y = 76 + r * 39, c = GEMS[r * 3 + n]; box(x - 2, y - 2, 42, 34, '#b98032', 7); box(x + 1, y + 1, 36, 28, c, 6); poly([[x + 5, y + 5], [x + 19, y + 5], [x + 9, y + 15]], 'rgba(255,255,255,.35)'); const s = Math.max(0, Math.sin(now * 1.1 - (r * 3 + n) * 0.7)); if (s > 0.9) glow(x + 12, y + 9, 18, (s - 0.9) * 6, '255,255,240'); } });
      const y = lerp(-60, 58, U), a = 1 - cl((U - 0.75) * 4); if (U > 0.02 && a > 0.02) { limb([[330, y - 100], [236, y - 26], [206, y - 6]], MOS, 26); limb([[900, y - 590], [318, y - 90]], '#a8543a', 48); oval(188, y, 11, 9, '#f3ead2'); oval(208, y + 3, 11, 9, '#4a3a4a'); } if (U > 0.9) for (const x of [200]) box(x - 62, 54, 124, 9, '#f0c46a', 3); }); },
    inside({ now, p }) { const v = cam(p, now); H.inside(v, now, { night: 0.35, lamp: 0.8, veil: 0.5, shine: 0.4 }); lens(v, 1, () => { const u = p.up, x = p.mx; person('mosesold', x, 252, { step: gait('mi', x), h1: [lerp(16, 34, u), lerp(-48, -84 + Math.sin(now * 1.3) * 3, u)], h2: [14, -48], breath: br(now) }); flask(x + 15, 210, 0.7); glow(x + 38, 168, 30, 0.6 * u, '255,236,180'); }); },
    sprinkle({ now, p }) { const v = cam(p, now); court(v, now, { crowd: 1, open: 0, lit: 0.2 }); lens(v, 1, () => { const u = fr(now * 0.8), w = Math.sin(Math.PI * u); person('mosesold', 124, 250, { face: -1, h1: [lerp(18, 38, w), lerp(-62, -78, w)], h2: [12, -48], breath: br(now) }); flask(110, 212, 0.75); for (let n = 0; n < 7; n++) { const q = cl(u * 1.4 - 0.3); if (q > 0 && q < 1) oval(lerp(88, 22 + n * 8, q), lerp(172, 180, q) - Math.sin(Math.PI * q) * (10 + n * 2), 1.8, 2.2, '#f0c04a'); } glow(42, 180, 60, 0.35, '255,226,150'); robed(222, 252, { face: -1, breath: br(now, 1) }); sons(262, 246, 27, now, 'p'); }); },
    /** 油从头顶流下来，流过胡子，到衣领 */
    drip({ now, p }) { const v = cam(p, now), u = p.u; linen(v, now, 400); lens(v, 1, () => {
      const at = (a, b) => cl((u - a) / (b - a)); poly([[60, 420], [84, 262], [150, 232], [262, 232], [330, 262], [356, 420]], '#3f5f9f'); poly([[118, 420], [130, 244], [280, 244], [296, 420]], '#4668ab'); for (const [i, c] of ['#7a4a8c', '#b8433a', '#3f6aa8'].entries()) limb([[126, 270 + i * 16], [290, 270 + i * 16]], c, 6); box(180, 196, 62, 46, '#96603c', 8); limb([[146, 238], [208, 250], [272, 238]], '#f4cf7d', 9);
      poly([[134, 90], [120, 150], [130, 214], [158, 204], [160, 110]], '#d9d2c4'); oval(212, 128, 56, 66, SKIN); limb([[256, 118], [274, 142], [258, 150]], SKIN, 14); poly([[158, 146], [186, 168], [232, 162], [268, 158], [264, 206], [238, 252], [216, 268], [190, 240], [166, 200]], '#efe9dd'); for (let n = 0; n < 5; n++) limb([[186 + n * 17, 176], [194 + n * 11, 236 - Math.abs(n - 2) * 8]], '#d9d2c4', 3); oval(166, 136, 11, 16, SKIN); oval(167, 137, 5, 9, '#8a5636'); 
      oval(204, 66, 78, 34, '#fbf5e6', -0.06); oval(196, 42, 58, 24, '#efe6d0', -0.12); limb([[132, 72], [200, 82], [272, 68]], '#d9cfb8', 4); limb([[146, 50], [204, 60], [258, 46]], '#d9cfb8', 4); box(226, 66, 48, 21, '#e0a94c', 4); box(229, 69, 42, 15, '#f7d58a', 3);
      const O = 'rgba(240,186,64,.85)', path = (q, s, w) => { if (s <= 0) return; const L = s * (q.length - 1), k = Math.floor(L), pts = q.slice(0, k + 1); if (k < q.length - 1) pts.push([lerp(q[k][0], q[k + 1][0], L - k), lerp(q[k][1], q[k + 1][1], L - k)]); if (pts.length < 2) return; limb(pts, O, w); limb(pts.map(([x, y]) => [x - 1.4, y]), 'rgba(255,244,190,.8)', w * 0.3); const e = pts[pts.length - 1]; oval(e[0], e[1] + 1, w * 0.72, w * 0.9, '#f7d070'); };
      const s = at(0, 0.2); if (u < 0.97) limb([[196, 6], [198 + Math.sin(now * 5), lerp(6, 40, s)]], O, 9); path([[198, 34], [216, 52], [222, 74], [224, 96], [228, 118]], at(0.12, 0.42), 7); path([[228, 118], [250, 140], [252, 166], [240, 196], [230, 226], [222, 262]], at(0.4, 0.8), 6.4); path([[196, 34], [168, 60], [154, 90], [152, 126], [176, 170], [190, 206], [200, 244]], at(0.2, 0.86), 6.4); path([[204, 244], [160, 243], [148, 238]], at(0.84, 1), 5); path([[222, 252], [256, 246], [274, 240]], at(0.82, 1), 5); glow(208, 120, 170, 0.35 * u, '255,220,130');
      put(178, -8, 3, () => { oval(0, -9, 8.6, 9, '#c98a4a'); box(-3, -25, 6, 10, '#b0713a', 1); box(-5, -27, 10, 4, '#e0a868', 1.4); }, 2.4); limb([[-700, -90], [40, -30]], '#a8543a', 52); limb([[40, -30], [128, -14], [172, 4]], MOS, 28); for (let n = 0; n < 3; n++) limb([[176, -6 + n * 12], [206 - n * 3, 2 + n * 11]], n % 2 ? '#8f5a38' : '#b47c54', 10); }); },
    /** 手按在牛的额头上 */
    brow({ now, p }) { const v = cam(p, now); linen(v, now, 300); lens(v, 1, () => { const b = Math.sin(now * 1.4) * 2.4; put(0, b, 1, () => { poly([[-300, 40], [40, 60], [120, 96], [120, 260], [30, 320], [-300, 420]], '#9a5f3c'); poly([[86, 84], [150, 66], [214, 92], [262, 190], [258, 226], [222, 240], [172, 216], [110, 190]], '#a86a44'); poly([[86, 84], [110, 190], [172, 216], [150, 150]], '#8f5636'); limb([[104, 82], [78, 40], [96, 4]], '#efe3c8', 15); limb([[150, 70], [176, 32], [210, 20]], '#efe3c8', 15); limb([[92, 104], [44, 116]], '#7a482c', 24); oval(246, 214, 26, 22, '#d8b290', 0.5); oval(258, 206, 4.6, 6, '#6a4434'); limb([[232, 232], [254, 234]], '#a97c60', 3); limb([[176, 132], [194, 142]], '#4a2c20', 5); for (let n = 0; n < 5; n++) limb([[128 + n * 9, 78], [134 + n * 9, 100]], '#7a482c', 4); });
      for (let n = 0; n < 5; n++) { const u = fr(now * 0.4 + n / 5); oval(272 + u * 60, 212 + b - u * 26 + n, 8 + u * 16, 5 + u * 9, `rgba(255,250,240,${0.32 * (1 - u)})`); }
      put(184, 78 + b, 1, () => { limb([[750, -260], [250, -70], [120, -34]], '#3f5f9f', 60); limb([[128, -36], [108, -30]], '#f4cf7d', 58); limb([[110, -30], [44, -8]], SKIN, 36); poly([[56, -26], [10, -20], [-8, -2], [6, 18], [54, 12]], SKIN); for (let n = 0; n < 4; n++) limb([[16, -14 + n * 9], [-24 + Math.abs(n - 1.4) * 4, -6 + n * 10]], n % 2 ? SK2 : SKIN, 11); limb([[40, 10], [14, 30]], SK2, 11); }); }); },
    outside({ now, p }) { const v = cam(p, now); sky('day', v, now, { sun: [330, 40, 15], hills: ['#a9a58c', '#94906f'] }); lens(v, 0.8, () => { box(-1600, 210, 3600, 90, '#bd9864'); for (let n = 0; n < 18; n++) tent(-560 + n * 74, 214 + (n % 2) * 7, 0.34, 0, n % 2 ? '#6b5148' : '#5a4650', '#4a3a40'); }); lens(v, 1, () => { flat(228, '#cda772'); grit(228); Z.smokeUp(250, 230, 230, now, 0.8, '90,80,84', 0.9); for (const [a, b] of [[-30, 26], [26, -28], [0, 32]]) limb([[250 + a, 256], [250 + b, 246]], '#5a3a2c', 8); blaze(250, 250, 78, 62, now); person('mosesold', 160, 254, { h1: [20, -50], breath: br(now) }); }); },
    ear({ now, p }) { const v = cam(p, now), u = p.u; linen(v, now, 400); lens(v, 1, () => { box(190, 226, 90, 120, '#96603c', 10); oval(256, 132, 116, 128, '#d9d2c4'); oval(282, 138, 104, 118, SKIN); poly([[150, 60], [230, 20], [420, 20], [420, 74], [250, 78], [196, 128], [176, 236], [140, 210]], '#d9d2c4'); poly([[262, 214], [420, 180], [420, 330], [300, 330]], '#efe9dd'); poly([[120, 70], [420, 66], [420, -60], [180, -60]], '#fbf5e6'); limb([[128, 62], [270, 44], [420, 60]], '#d9cfb8', 7); oval(214, 146, 31, 42, '#96603c'); oval(212, 144, 26, 37, SK2); limb([[222, 122], [202, 122], [196, 144], [206, 160]], '#8a5636', 6); oval(212, 146, 9, 13, '#7a4a30'); oval(214, 184, 13, 13, SK2); finger(lerp(20, 206, u), lerp(230, 188, u), -0.12); }); },
    thumb({ now, p }) { const v = cam(p, now), u = p.u; linen(v, now, 400); lens(v, 1, () => { put(262, 190, 1, () => { limb([[900, 268], [120, 26]], '#3f5f9f', 92); limb([[126, 28], [108, 23]], '#f4cf7d', 88); limb([[108, 22], [40, 6]], SKIN, 56); poly([[56, -26], [0, -30], [-34, -14], [-30, 34], [44, 38]], SKIN); for (let n = 0; n < 4; n++) limb([[-22, -12 + n * 13], [-82 + Math.abs(n - 1.3) * 9, -8 + n * 15]], n % 2 ? SK2 : SKIN, 15); limb([[14, -20], [-14, -52], [-30, -70]], SK2, 20); oval(-32, -73, 6, 7, '#d8ab88', -0.6); }); finger(lerp(20, 226, u), lerp(60, 118, u), 0.1); }); },
    toe({ now, p }) { const v = cam(p, now), u = p.u; linen(v, now, 226); lens(v, 1, () => { poly([[212, -200], [420, -200], [420, 196], [226, 196]], '#3f5f9f'); poly([[212, -200], [268, -200], [280, 196], [226, 196]], '#345290'); limb([[226, 194], [420, 194]], '#f4cf7d', 6); for (let n = 0; n < 7; n++) { const x = 234 + n * 28, w = Math.sin(now * 2 + n) * 1; if (n % 2) oval(x + w, 206, 8, 9, '#b8433a'); else { poly([[x - 8 + w, 214], [x - 5, 198], [x + 5, 198], [x + 8 + w, 214]], '#e8b04a'); oval(x + w, 216, 2.6, 2.6, '#8a5a24'); } } poly([[262, 216], [350, 216], [356, 268], [180, 268], [172, 256], [190, 244], [240, 236]], SKIN); oval(184, 256, 19, 13, SK2); oval(173, 252, 6, 5, '#d8ab88', -0.3); for (let n = 0; n < 3; n++) limb([[204 + n * 14, 262], [208 + n * 14, 268]], '#8a5636', 2.4); limb([[170, 270], [360, 270]], 'rgba(80,50,30,.3)', 4); finger(lerp(-20, 160, u), lerp(170, 240, u), 0.12); }); },
    palms({ now, p }) { const v = cam(p, now), f = p.full; linen(v, now, 400); lens(v, 1, () => { const w = Math.sin(now * 1.8) * 9 * (f > 0.35 ? 1 : 0.15), y = 196 + Math.sin(now * 1.8) * -3; bigpalm(100 + w, y + 14, 1.15, 1, '#3f5f9f', '#96603c', SKIN); bigpalm(306 + w, y + 14, 1.15, -1, '#3f5f9f'); const L = [[166, 0, 1], [240, 0, 0], [203, -3, 1], [184, -13, 0], [224, -13, 1], [204, -23, 0]]; L.forEach(([x, dy, c], n) => { const out = cl((1 - f) * 7.5 - (5 - n)); if (out < 1) loaf(x + w + out * 190, y - 18 + dy - out * 120, 2.1, c ? '#d9a35c' : '#e6bd80'); }); if (f < 0.97 && f > 0.03) { const q = fr((1 - f) * 7.5); limb([[900, -240], [430, 20], [lerp(230, 380, q), lerp(150, 60, q)]], '#a8543a', 34); oval(lerp(230, 380, q), lerp(150, 60, q), 17, 15, MOS); } glow(206, 150, 120, 0.3 * f, '255,236,190'); }); },
    gate({ now, p }) { const v = cam(p, now); gate(v, now, { kind: 'dusk', lit: 0.8, smoke: 0.5, sun: [250, 70, 16] }); lens(v, 1, () => { person('ithamar', p.ix, 256, { k: 0.96, step: gait('ig', p.ix), nod: -0.05, breath: br(now) }); }); },
    night({ now, p }) { const v = cam(p, now), c = p.cloak; court(v, now, { kind: 'night', sun: [340, 20, 12], fire: 26, lit: 0.5 }); lens(v, 1, () => { glow(42, 190, 210, 0.4 + 0.05 * Math.sin(now * 5), '255,160,80'); const sit = { sit: 1, seat: 14, legs: 'cross', face: -1 }; [['nadab', 168], ['abihu', 200], ['eleazar', 326]].forEach(([n, x], i) => person(n, x, 252 + (i % 2) * 5, { ...sit, nod: 0.08 * i, breath: br(now, i), h1: i === 0 ? [30, -34 + Math.sin(now * 2)] : undefined })); person('ithamar', 286, 258, { ...sit, k: 0.9, nod: 0.24, breath: br(now, 4) }); if (c > 0.6) put(286, 258, 0.9, () => { poly([[-22, 0], [-18, -30], [-10, -50], [2, -53], [10, -44], [10, -20], [16, 0]], '#7f9fb8'); poly([[-22, 0], [-18, -30], [-10, -50], [-4, -30], [-8, 0]], '#5f7f98'); }, 0, -1); robed(246, 254, { ...sit, face: 1, h1: c < 0.98 ? [lerp(20, 40, c), lerp(-24, -50, c)] : [34, -44], nod: 0.14, breath: br(now, 2) }); if (c > 0.02 && c <= 0.6) put(lerp(256, 280, c), 214, 0.9, () => poly([[-14, -14], [12, -16], [18, 26], [-18, 28]], '#7f9fb8')); }); },
    smoke({ now, p }) { const v = cam(p, now); gate(v, now, { kind: 'day', smoke: 1 }); lens(v, 1, () => { const t = p.pt; person('abihu', 72, 258, { breath: br(now, 1), h1: [14, -46] }); person('nadab', 112, 262, { h1: [lerp(10, 36, t), lerp(-44, -80, t)], nod: -0.06, breath: br(now) }); person('eleazar', 322, 256, { face: -1, breath: br(now, 2), h1: [14, -46] }); person('ithamar', 358, 260, { k: 0.9, face: -1, breath: br(now, 3) }); }); },
    sleep({ now, p }) { const v = cam(p, now); court(v, now, { kind: 'night', sun: [70, 26, 12], altar: true, fire: 10, lit: 0.35 }); lens(v, 1, () => { [[238, 244, 'nadab', '#8f5f3a'], [330, 246, 'abihu', '#6f7f5a'], [252, 268, 'eleazar', '#5a7a94'], [342, 270, 'ithamar', '#7f9fb8']].forEach(([x, y, n, b], i) => { const on = cl(p.n - i) * (1 - cl(p.n - i - 1.2) * 0.6); glow(x - 24, y - 12, 52, 0.55 * on, '255,214,150'); H.sleeper(x, y, 0.92, now + i * 1.1, { skin: SONS[n].skin, hair: SONS[n].hair, blanket: b, edge: '#d9cdb0' }); }); robed(160, 256, { sit: 1, seat: 14, legs: 'cross', nod: 0.18, h1: [22, -24], breath: br(now) }); }); },
    sill({ now, p }) { const v = cam(p, now); sill(v, now, { kind: 'dawn', lit: p.lit, sun: [320, lerp(190, 120, p.lit), 17] }); lens(v, 1, () => { robed(148, 254, { breath: br(now), nod: 0.2 }); }); },
  };
  function wash({ now, p }) {
    const v = cam(p, now); linen(v, now); const bowl = (x, y, k) => put(x, y, k, () => { poly([[-34, -16], [34, -16], [22, 2], [-22, 2]], '#b0713a'); oval(0, -16, 34, 8, '#8a5228'); oval(0, -16, 30, 6.4, '#8fc4d4'); limb([[-14, -16], [6, -17]], 'rgba(255,255,255,.7)', 1.6); });
    lens(v, 1, () => { const pourAt = (x, y, h) => { for (let n = 0; n < 9; n++) { const u = fr(now * 0.9 + n / 9); oval(x + (RN[n] - 0.5) * 12 * (0.4 + u), y + u * h, 1.8, 3.4, 'rgba(150,206,224,.9)'); } limb([[x, y], [x + Math.sin(now * 6), y + h * 0.4]], 'rgba(170,216,230,.75)', 4); };
      if (p.n < 0.5) { bowl(232, 258, 1.1); robed(232, 252, { face: -1, nod: 0.34, h1: [14, -46], breath: br(now) }, 0); person('mosesold', 176, 254, { h1: [38, -102], h2: [32, -92], lean: 0.04, breath: br(now, 1) }); S.jar(221, 158, 0.72); pourAt(230, 152, 90); }
      else { NAMES.forEach((n, i) => { const c = i === 3, x = 176 + i * 46; person(n + 'b', x, 250, { k: [1, 0.98, 0.96, 0.88][i], face: i === 2 ? 1 : -1, nod: c ? 0.3 : 0.05 + 0.05 * Math.sin(now * 5 + i), lean: c ? 0.16 : 0, h1: c ? [10, -66] : i === 1 ? [10, -78] : [13, -46], h2: c ? [16, -62] : undefined, breath: c ? Math.sin(now * 14) * 0.7 : br(now, i) }); }); bowl(318, 264, 1); person('mosesold', 362, 256, { face: -1, h1: [36, -94], h2: [30, -84], breath: br(now, 1) }); S.jar(326, 176, 0.66); pourAt(318, 170, 74); } });
  }
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
