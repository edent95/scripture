// 《利未记》第 24 章，「讲成故事」的写法：会幕里的灯每晚照常点着；营里两个人打架，一个咒骂了那名，被看押起来等；耶和华下令，全会众动手。平实写，不替经文辩护，也不加评语。
// 人是平涂的（people.js），长相与布景在 bible-stage.js、shiloh-stage.js、numbers-stage.js；上帝只用云和光。死的那一段只画地上的石头和走回去的人。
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
const ROBE = [['#c9b48a', '#a6916a', '#d9cdb0'], ['#8a9a8f', '#6a7a70', '#d8d2c0'], ['#a86a7a', '#86505f', '#dcb0ba'], ['#5a8a94', '#437079', '#b4d0d4'], ['#a08358', '#7f6640', '#e6d8b4'], ['#8f5f3a', '#6f482b', '#caa86a'], ['#6f7f5a', '#566344', '#c5cfae'], ['#7a5f8a', '#5e486c', '#cfc0dc']];
const FACE = ['#a26a44', '#94603d', '#ad7449', '#b07850', '#8a563a'];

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
  const folk = (x, y, k, i, { face = 1, arm = 0, bend = 0 } = {}) => put(x, y, k, () => { const [c, d, w] = ROBE[i % 8], q = FACE[i % 5]; put(0, 0, 1, () => { poly([[-11, 0], [-9, -46], [-11, -76], [-5, -82], [6, -82], [11, -76], [9, -46], [12, 0]], c); poly([[-11, 0], [-9, -46], [-11, -76], [-5, -82], [-2, -46], [-3, 0]], d); limb([[-9, -46], [9, -46]], '#5a4636', 3.4); oval(-2.4, -95, 11, 12.4, w); poly([[-13, -94], [-4, -88], [-6, -72], [-14, -74]], w); oval(2.4, -94, 8.4, 9.6, q); poly([[-9, -97], [-4, -105], [5, -106], [11, -100], [3, -100.6], [-3, -96]], w); if (arm > 0) { const hy = lerp(-44, -104, arm); limb([[6, -74], [16, lerp(-58, -84, arm)], [22, hy]], c, 7); oval(23, hy - 1, 4, 4, q); } else limb([[5, -74], [9, -58], [8, -42]], d, 6); }, bend); }, 0, face);
  const grit = (y, c = 'rgba(90,60,40,.2)') => { for (let n = 0; n < 46; n++) limb([[-420 + RN[n] * 1240, y + 6 + RN[n + 50] * 80], [-410 + RN[n] * 1240 + RN[n + 90] * 12, y + 6 + RN[n + 50] * 80]], c, 1.8); };
  /** 公牛；young 1 = 牛犊（没有角、小一点）；头朝右 */
  const ox = (x, y, k, now, { c = '#9a5f3c', d = '#7a482c', young = 0, face = 1 } = {}) => put(x, y, k, () => { for (const [u, q] of [[-22, d], [16, d], [-15, c], [23, c]]) limb([[u, -24], [u, -1]], q, 6.4); oval(0, -35, 30, 15.5, c); poly([[14, -47], [32, -52], [36, -32], [18, -24]], c); const h = -46 + Math.sin(now * 0.9 + x) * 1.2; limb([[26, -40], [38, h]], c, 13); oval(42, h + 1, 11, 7.4, c, 0.4); oval(50, h + 5, 4.6, 4, '#d8b290'); if (!young) { limb([[36, h - 5], [32, h - 15], [38, h - 20]], '#efe3c8', 3); limb([[41, h - 6], [44, h - 16], [51, h - 18]], '#efe3c8', 3); } limb([[33, h - 1], [25, h + 1]], d, 4); limb([[-29, -40], [-35, -28], [-34, -14 + Math.sin(now * 1.6 + x) * 2]], d, 3); }, 0, face);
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
  /** 背影：裹着头巾的人往远处走，看不见脸；i = 左右脚错开 */
  const backman = (x, y, k, t, i, [c, d, w, b]) => put(x, y + Math.abs(Math.sin(t)) * -1.6, k, () => {
    for (const f of [-1, 1]) { const up = Math.max(0, Math.sin(t) * f) * 4; oval(f * 5, 1 - up, 5, 3.2, '#6f4a34'); }
    poly([[-13, -3], [-11, -46], [-14, -74], [-7, -82], [7, -82], [14, -74], [11, -46], [13, -3]], c); poly([[-1, -44], [2, -44], [5 + Math.sin(t) * 2, -3], [-4 + Math.sin(t) * 2, -3]], d); limb([[-10.6, -46], [10.6, -46]], b, 4);
    limb([[i * -11, -74], [i * -16, -58], [i * -14, -44]], d, 7); limb([[i * 11, -74], [i * 17, -58], [i * 19, -45]], d, 7); oval(i * -14, -41, 3.6, 3.8, '#a26a44'); oval(i * 19, -42, 3.8, 4, '#a26a44');
    oval(0, -95, 11.4, 12.6, w); poly([[-11.4, -95], [11.4, -95], [10, -72], [0, -67], [-10, -72]], w); limb([[-11, -97], [11, -97]], b, 3);
  });
  return { Z, H, br, gait, robed, folk, grit, ox, loaf, court, heap, backman };
};
Object.assign(MORE, {
  shelomith: { ...FOLK.woman, cloth: '#6f7fa8', top: '#6f7fa8', shade: '#536189', sash: '#e6d8b4', wrap: '#cfd6e6', band: '#536189' },
  theson: { ...FOLK.man, beard: undefined, cloth: '#3f8a80', top: '#3f8a80', shade: '#2d6a62', sash: '#e8c98a', gown: 0 },
  egyptman: { ...FOLK.man, beard: undefined, skin: '#a26a44', cloth: '#efe6d2', top: '#d9cfb8', shade: '#cabfa4', sash: '#2f7f8a', edge: '#f0b451' }, nubian: { ...FOLK.man, skin: '#5a3622', hair: '#17131a', beard: undefined, cloth: '#d9a03f', top: '#d9a03f', shade: '#b07f2c', sash: '#7a2f5a', far: '#4a2c1c' }, brotherx: { ...FOLK.brother2 },
  rival: { ...FOLK.man, cloth: '#b06a3a', top: '#b06a3a', shade: '#8a502a', sash: '#e6d8b4', gown: 0 },
});
const C0 = { cx: 200, cy: 150, z: 0.9 };
const FIGHT = { ...C0, let: 0, hold: 1 }, OUT = { ...C0, h: 0, r: 0, back: 0 };
const START = {
  lamp: C0, oil: C0, table: { ...C0, u: 0 }, wide: C0, exodus: C0, knead: { ...C0, x: 250 }, fight: FIGHT, fight2: { ...FIGHT, let: 1, hold: 0 }, sinai: C0, bring: { ...C0, x: 330 }, bring2: { ...C0, x: 250 },
  held: C0, home: C0, bowl: { ...C0, x: 60, step: 0 }, lampnight: C0, word: { ...C0, a: 0 }, word2: { ...C0, a: 1 }, both: C0, pay: { ...C0, x: 40 }, scale: { ...C0, u: 0 }, tell: C0, lead: { ...C0, x: 20 }, lead2: { ...C0, x: 140 },
  out: OUT, out2: { ...OUT, h: 1, r: 1 }, stones: { ...C0, u: 0 }, home2: { ...C0, x: 0 }, door: C0, lampend: C0,
};
export const BEATS = chain(START, [
  ['每天傍晚，亚伦都到会幕里去', 'lamp', 9, { cx: 214, cy: 152, z: 1.35 }],
  ['由百姓拿来', 'oil', 7, { cx: 190, cy: 160, z: 1.4 }],
  ['这里还亮着', 'lamp', 7, { cx: 240, cy: 140, z: 2.2 }],
  ['灯对面有一张金桌子', 'table', 8, { cx: 200, cy: 164, z: 1.05 }],
  ['饼要换上新的', 'table', 8, { cx: 200, cy: 160, z: 1.3, u: 1 }],
  ['一眼望不到边的营地', 'wide', 7, { cx: 200, cy: 150, z: 1.15 }],
  ['有许多外族人跟着一起出来', 'exodus', 8, { cx: 200, cy: 156, z: 1.2 }],
  ['他母亲叫示罗密', 'knead', 9, { cx: 220, cy: 172, z: 1.4, x: 400 }],
  ['后来那边吵了起来', 'fight', 7, { cx: 200, cy: 158, z: 1.2 }],
  ['两个人揪住对方的衣服', 'fight', 7, { cx: 206, cy: 176, z: 2 }],
  ['示罗密的儿子「咒骂了那名', 'fight', 6, { cx: 196, cy: 140, z: 2.6 }],
  ['和他打架的人先松了手', 'fight', 8, { cx: 200, cy: 154, z: 1.35, let: 1, hold: 0 }],
  ['对全体百姓说过十条诫命', 'sinai', 8, { cx: 220, cy: 130, z: 0.95 }],
  ['他们抓住他的胳膊', 'bring', 8, { cx: 200, cy: 152, z: 1.15, x: 250 }],
  ['摩西听他们说完', 'bring2', 7, { cx: 130, cy: 150, z: 2 }],
  ['摩西没有当场判', 'bring2', 6, { cx: 200, cy: 144, z: 0.8 }],
  ['一顶帐篷腾了出来', 'held', 8, { cx: 210, cy: 176, z: 1.5 }],
  ['拉过架的一个人回到家里', 'home', 8, { cx: 200, cy: 176, z: 1.5 }],
  ['示罗密端着饼', 'bowl', 9, { cx: 190, cy: 166, z: 1.35, x: 150, step: 1 }],
  ['灯一直点到早晨', 'lampnight', 7, { cx: 232, cy: 146, z: 1.9 }],
  ['然后，耶和华对摩西说话了', 'word', 7, { cx: 200, cy: 146, z: 1.05, a: 1 }],
  ['把那诅咒的人带到营外', 'word2', 8, { cx: 190, cy: 156, z: 1.7 }],
  ['父亲是埃及人，还是以色列人', 'both', 8, { cx: 200, cy: 154, z: 1.2 }],
  ['打死牲畜的，要赔上牲畜', 'pay', 8, { cx: 200, cy: 170, z: 1.3, x: 110 }],
  ['使人落下残疾的', 'scale', 8, { cx: 200, cy: 158, z: 1.2, u: 1 }],
  ['你们要有同一条法规', 'both', 7, { cx: 160, cy: 146, z: 1.6 }],
  ['也站在里面听', 'tell', 9, { cx: 226, cy: 156, z: 1.45 }],
  ['把示罗密的儿子带出来', 'lead', 8, { cx: 170, cy: 150, z: 0.95, x: 140 }],
  ['路从他母亲的帐篷前面经过', 'lead2', 9, { cx: 290, cy: 166, z: 1.4, x: 380 }],
  ['到了营外，听见过那句话的人', 'out', 9, { cx: 200, cy: 150, z: 1.6, h: 1, r: 1 }],
  ['他们退回去', 'out2', 7, { cx: 200, cy: 146, z: 0.85, h: 0, r: 1, back: 1 }],
  ['全会众拿起石头', 'stones', 8, { cx: 200, cy: 190, z: 1.3, u: 1 }],
  ['下令的是耶和华', 'home2', 9, { cx: 200, cy: 146, z: 0.95, x: 60 }],
  ['没有留下来', 'door', 9, { cx: 220, cy: 176, z: 1.5 }],
  ['拨了拨灯芯', 'lampend', 9, { cx: 226, cy: 156, z: 1.15 }],
]);
const sets = (K) => {
  const S = bibleStage(K, MORE), { poly, limb, box, oval, glow, put, lens, person, cam, flat, sky, above, tent, rock } = S, M = common(S), { Z, H, br, gait, robed, folk, grit, ox, court } = M;
  const SAND = '#cfa274', DK = 'rgba(70,40,46,.25)';
  /** 营地里：天、远山、一排排帐篷、地 */
  const yard = (v, now, kind = 'day', { sun, lit = 0, tents = 1 } = {}) => { const n = kind === 'night', d = kind === 'dusk' || kind === 'dawn', G = n ? '#34345a' : d ? '#a8705a' : SAND; sky(kind, v, now, { sun: sun ?? (n ? [80, 20, 12] : d ? [80, 140, 18] : [320, 24, 15]), hills: n ? ['#2c3160', '#232650'] : d ? ['#7f5a80', '#6b4a70'] : ['#a9a58c', '#94906f'] }); lens(v, 0.62, () => { box(-1600, 212, 3600, 900, n ? '#2f3058' : d ? '#96644c' : '#c0926c'); if (tents) Z.camp(now, { x0: -900, x1: 1400, y: 230, rows: 3, k: 0.8, people: n ? 0 : 0.25, lit, ...(n ? { c: '#3b3454', d: '#2b2744' } : {}) }); }); lens(v, 1, () => { flat(228, G); grit(230, n ? 'rgba(16,14,40,.3)' : 'rgba(110,66,40,.22)'); }); };
  const lampset = (kind) => ({ now, p }) => { const v = cam(p, now), q = Math.sin(now * 1.7); H.inside(v, now, { night: kind === 'end' ? 0.75 : 0.9, lamp: 1, veil: 0, shine: 0 }); lens(v, 1, () => { if (kind !== 'night') { robed(kind === 'end' ? 172 : 176, 251, { h1: [31, -93 + q * 1.6], h2: [18, -58], nod: -0.03, breath: br(now) }); put(190, 194, 0.7, () => { oval(0, -9, 8.6, 9, '#c98a4a'); box(-3, -25, 6, 10, '#b0713a', 1); box(-5, -27, 10, 4, '#e0a868', 1.4); }); } }); };
  const guards = (now, kind) => { const n = kind === 'night'; tent(230, 240, 1.7, n ? 0.5 : 0, n ? '#3d3658' : '#5a4448', n ? '#2b2744' : '#3d3038'); person('man2', 176, 252, { breath: br(now) }); person('cousin2', 322, 252, { face: -1, breath: br(now, 1) }); for (const x of [190, 306]) limb([[x, 252], [x, 158]], '#8a5a34', 3); };
  const bringing = ({ now, p }) => { const v = cam(p, now), x = p.x, st = gait('br', x); yard(v, now); lens(v, 1, () => { Z.crowd(now, { x0: 320, x1: 860, y: 240, rows: 3, n: 34, k: 2.1, gap: 7 }); for (let n = 0; n < 5; n++) folk(x + 116 + n * 32, 244 + (n % 2) * 8, 0.98, n * 3 + 2, { face: -1 }); person('mosesold', 112, 251, { nod: 0.06, breath: br(now, 1) }); S.staff(130, 251, 98); person('man3', x + 42, 249, { face: -1, step: st, h1: [30, -62], breath: br(now) }); person('theson', x, 252, { face: -1, step: st, nod: 0.2, h1: [6, -44], breath: Math.sin(now * 3) * 1 }); person('man', x - 36, 254, { face: st ? -1 : 1, step: st, h1: st ? [-26, -60] : [26, -60], breath: br(now, 2) }); person('rival', x + 82, 252, { face: -1, step: st, nod: 0.1, breath: Math.sin(now * 3 + 1) }); }); };
  const fight = ({ now, p }) => {
    const v = cam(p, now), l = p.let, sh = (1 - l) * Math.sin(now * 5) * 3; yard(v, now); lens(v, 1, () => {
      tent(-40, 236, 1.2, 0, '#6b5148', '#4a3a40'); tent(452, 236, 1.2, 0, '#5a4650', '#3d3038'); for (const [x, i] of [[52, 1], [86, 4], [348, 7], [384, 2]]) folk(x, 244, 0.98, i, { face: x < 200 ? 1 : -1 });
      put(262, 258, 1, () => S.jar(0, 0, 0.85), 1.45); oval(300, 259, 26, 4, 'rgba(90,60,50,.4)');
      const a = lerp(178, 160, l) + sh, b = lerp(228, 252, l) + sh; person('man3', a - 38 - l * 8, 250, { lean: 0.18 * (1 - l), h1: [lerp(32, 9, l), lerp(-64, -43, l)], breath: br(now) });
      person('theson', a, 252, { lean: 0.22 * (1 - l), nod: lerp(0.05, -0.04, l), h1: [lerp(35, 10, l), lerp(-70, -42, l)], h2: [lerp(31, 2, l), lerp(-60, -40, l)], breath: Math.sin(now * 4) * 1.5 }); person('rival', b, 252, { face: -1, lean: 0.22 * (1 - l) - 0.06 * l, h1: [lerp(35, 13, l), lerp(-66, -58, l)], h2: [lerp(31, 2, l), lerp(-74, -40, l)], breath: Math.sin(now * 4 + 2) * 1.5 }); person('man', b + 42 + l * 6, 249, { face: -1, lean: 0.18 * (1 - l), h1: [lerp(32, 9, l), lerp(-62, -43, l)], breath: br(now, 2) });
    }); };
  const word = ({ now, p }) => { const v = cam(p, now); court(v, now, { kind: 'dawn', sun: [70, 120, 16], crowd: 0, fire: 10, open: 1, lit: 0.6, glory: 0.25 * p.a }); lens(v, 1, () => { above(190, 246, p.a, now); person('mosesold', 184, 251, { nod: lerp(0.1, -0.12, p.a), breath: br(now, 1) }); S.staff(202, 251, 98); }); };
  const lead = ({ now, p }) => { const v = cam(p, now), x = p.x, st = gait('le', x); yard(v, now); lens(v, 1, () => { tent(330, 236, 1.35, 0, '#6b5148', '#4a3a40'); person('shelomith', 268, 243, { face: st || x < 260 ? -1 : 1, nod: 0.06, h1: [9, -56], h2: [6, -52], breath: Math.sin(now * 2.4) }); for (let n = 0; n < 8; n++) folk(x - 158 - n * 33, 258 + (n % 2) * 9, 1.05, n * 3 + 1, { bend: 0.02 }); person('man3', x - 40, 262, { k: 1.06, step: st, h1: [28, -62], breath: br(now) }); person('theson', x, 264, { k: 1.06, step: st, nod: 0.26, breath: br(now, 1) }); person('man', x + 40, 266, { k: 1.06, step: st, h1: [-22, -60], breath: br(now, 2) }); }); };
  const outside = (v, now, kind = 'day') => { sky(kind, v, now, { sun: kind === 'dusk' ? [80, 140, 18] : [320, 24, 15], hills: kind === 'dusk' ? ['#7f5a80', '#6b4a70'] : ['#a9a58c', '#94906f'] }); lens(v, 0.5, () => { box(-1600, 208, 3600, 900, kind === 'dusk' ? '#96644c' : '#c0926c'); Z.camp(now, { x0: -700, x1: 90, y: 222, rows: 3, k: 0.5, people: 0 }); }); lens(v, 1, () => { flat(228, kind === 'dusk' ? '#a8705a' : SAND); grit(230, 'rgba(110,66,40,.22)'); for (const [x, y, k] of [[-160, 250, 1], [388, 238, 0.8], [470, 252, 1.3]]) rock(x, y, k); }); };
  const out = ({ now, p }) => { const v = cam(p, now), h = p.h, r = p.r, b = p.back; outside(v, now); lens(v, 1, () => { for (let n = 0; n < 9; n++) { folk(18 - n * 32, 246 + (n % 2) * 9, 1, n * 3 + 1); if (n < 7) folk(386 + n * 32, 246 + (n % 2) * 9, 1, n * 3 + 2, { face: -1 }); }
    person('theson', 200, 250, { nod: 0.34, breath: Math.sin(now * 2.6) * 0.9 }); const A = lerp(134, 72, b), R = lerp(lerp(318, 262, r), 336, b), s = b > 0.02 && b < 0.98 ? now * 5 : null, q = [lerp(9, 30, h), lerp(-43, -93, h)]; person('man3', A + (r - 1) * 20 + 32 * h, 252, { step: s, h1: q, breath: br(now) }); person('man', A - 34, 250, { step: s, breath: br(now, 2) }); person('rival', R - 24 * h, 253, { face: -1, step: s ?? gait('rv', R), h1: q, nod: 0.12, breath: br(now, 1) }); }); };

  return {
    lamp: lampset('eve'), lampnight: lampset('night'), lampend: lampset('end'), bring: bringing, bring2: bringing, fight, fight2: fight, word, word2: word, lead, lead2: lead, out, out2: out,
    oil({ now, p }) { const v = cam(p, now); court(v, now, { kind: 'day', sun: [110, 30, 16], crowd: 0, fire: 10, open: 0.8, lit: 0.4 }); lens(v, 1, () => { person('woman', 128, 252, { h1: [30, -56], h2: [26, -50], breath: br(now) }); S.jar(166, 210, 0.7); person('ithamar', 208, 251, { k: 0.92, face: -1, h1: [32, -56], h2: [28, -50], breath: br(now, 1) }); person('elder', 84, 254, { h1: [20, -52], h2: [16, -48], breath: br(now, 2) }); S.jar(105, 214, 0.55); folk(46, 252, 0.98, 5); folk(12, 246, 0.98, 2); }); },
    /** 金桌子近看：两摞饼，每摞六个，上面一小撮乳香 */
    table({ now, p }) { const v = cam(p, now), u = p.u; H.inside(v, now, { night: 0.8, lamp: 1, veil: 0, shine: 0, table: false }); lens(v, 0.5, () => box(-1600, -900, 3600, 2600, 'rgba(36,22,48,.72)')); lens(v, 1, () => { glow(320, 90, 260, 0.6, '255,206,130'); box(70, 206, 260, 14, '#e0a94c', 2); box(70, 206, 260, 5, '#f7d58a', 2); for (const x of [84, 304]) box(x, 220, 13, 70, '#c08a34', 2); const pile = (x, y, n = 6) => { for (let i = 0; i < n; i++) { const c = i % 2 ? '#d9a35c' : '#e6bd80'; oval(x, y - 8 - i * 14, 46, 9, '#a8713a'); oval(x, y - 11 - i * 14, 46, 8.4, c); for (let q = 0; q < 5; q++) oval(x - 24 + q * 12, y - 12 - i * 14 + (q % 2) * 2, 2.6, 1.4, '#8f5a30'); } if (n === 6) for (let q = 0; q < 7; q++) oval(x - 9 + q * 3, y - 92 - (q % 3) * 3, 3, 2.6, '#fbf3dc'); }; const d = u > 0.01 && u < 0.99 ? Math.sin(Math.PI * u) * 34 : 0; pile(142, 206); pile(258, 206 - d); if (u > 0.01) { const X = d; for (const f of [-1, 1]) { limb([[258 + f * 190, 330 - X], [258 + f * 96, 238 - X], [258 + f * 52, 204 - X]], '#f3eee0', 30); limb([[258 + f * 60, 210 - X], [258 + f * 40, 200 - X]], '#a56d47', 17); } } }); },
    wide({ now, p }) { const v = cam(p, now); yard(v, now); lens(v, 1, () => { for (let r = 0; r < 3; r++) for (let n = -5; n < 11; n++) tent(n * 96 + r * 40, 238 + r * 26, 0.6 + r * 0.16, 0, (n + r) % 3 ? '#5a4650' : '#6b5148', '#3d3038'); Z.crowd(now, { x0: -400, x1: 800, y: 300, rows: 2, n: 24, k: 1.7 }); }); },
    exodus({ now, p }) { const v = cam(p, now); sky('dawn', v, now, { sun: [330, 110, 18], hills: ['#a8788a', '#8a6076'] }); lens(v, 0.7, () => { box(-1600, 210, 3600, 900, '#c08f70'); Z.crowd(now, { x0: -900, x1: 1200, y: 226, rows: 3, n: 90, k: 1.1, gap: 6 }); }); lens(v, 1, () => { flat(234, '#cf9f74'); grit(236, DK); S.donkey(330, 252, 1.2, now, { load: 1, go: 1 }); person('shelomith', 236, 254, { step: now * 3.4, h1: [12, -44], breath: 0 }); person('slaveboy', 196, 256, { k: 0.62, step: now * 4.6, h1: [22, -72] }); person('egyptman', 148, 252, { step: now * 3.4 + 1, h1: [14, -50] }); for (let n = 0; n < 6; n++) folk(92 - n * 38, 250 + (n % 2) * 8, 1, n * 5 + 3); S.dust(262, now, 0.22); }); },
    knead({ now, p }) { const v = cam(p, now), x = p.x, q = Math.sin(now * 3); yard(v, now); lens(v, 1, () => { tent(130, 236, 1.5, 0, '#6b5148', '#4a3a40'); person('shelomith', 196, 254, { sit: 1, seat: 12, legs: 'cross', lean: 0.32 + q * 0.05, nod: 0.24, h1: [36 + q * 2, -12], h2: [32 - q * 2, -11] }); poly([[208, 246], [264, 246], [256, 260], [216, 260]], '#b98d5a'); oval(236, 246, 28, 5, '#8a5f3a'); oval(236, 243, 20 + q, 6 - q * 0.8, '#efe0bd'); person('theson', x, 247, { step: gait('kn', x), breath: br(now) }); for (let n = 0; n < 4; n++) folk(452 + n * 34, 244 + (n % 2) * 7, 0.98, n * 3 + 1, { face: -1 }); }); },
    sinai({ now, p }) { const v = cam(p, now); sky('storm', v, now, { hills: ['#4a4456', '#3d3848'] }); Z.flashSky(now, 0.6); lens(v, 0.6, () => Z.mount(now, { x: 226, y: 216, tone: 'storm', cloud: 1, smoke: 1, fire: 1, flash: 0.7 })); lens(v, 1, () => { flat(228, '#75645c'); Z.crowd(now, { x0: -460, x1: 860, y: 262, rows: 4, n: 60, k: 1.7, gap: 8 }); folk(120, 300, 1.2, 1); person('man3', 156, 304, { k: 1.2 }); person('rival', 200, 302, { k: 1.2 }); person('theson', 262, 304, { k: 1.2 }); person('shelomith', 306, 300, { k: 1.2 }); }); },
    held({ now, p }) { const v = cam(p, now); yard(v, now, 'dusk', { lit: 0.4 }); lens(v, 1, () => { guards(now, 'dusk'); person('theson', 252, 246, { k: 0.72, face: -1, sit: 1, seat: 10, legs: 'cross', nod: 0.4, lean: 0.14, h1: [18, -24], h2: [14, -26], breath: br(now) }); }); },
    home({ now, p }) { const v = cam(p, now), s = Math.sin(now * 2.4); yard(v, now, 'dusk', { lit: 0.6 }); lens(v, 1, () => { tent(60, 238, 1.5, 0.4); S.blaze(204, 260, 26, 24, now); person('man3', 152, 256, { sit: 1, seat: 14, legs: 'cross', nod: 0.2, h1: [20, -24], breath: br(now) }); person('woman3', 262, 256, { face: -1, sit: 1, seat: 14, legs: 'cross', lean: 0.12, nod: -0.02, h1: [24, -42 + s * 2], breath: br(now, 1) }); }); },
    bowl({ now, p }) { const v = cam(p, now), x = p.x, t = p.step; yard(v, now, 'night', { lit: 0.5 }); lens(v, 1, () => { tent(260, 240, 1.7, 0.5, '#3d3658', '#2b2744'); const X = lerp(204, 176, t); person('man2', X - 70 * t + 4, 247, { face: X > x ? -1 : 1, nod: 0.1, breath: br(now) }); limb([[X - 70 * t - 10, 247], [X - 70 * t - 10, 153]], '#8a5a34', 3); person('cousin2', 356, 250, { face: -1, breath: br(now, 1) }); limb([[340, 250], [340, 156]], '#8a5a34', 3); person('shelomith', x + 34, 256, { step: gait('bo', x), h1: [22, -54], h2: [18, -50], nod: 0.14, breath: br(now, 2) }); M.loaf(x + 59, 199, 1); M.loaf(x + 57, 195, 0.9, '#e6bd80'); }); },
    both({ now, p }) { const v = cam(p, now); yard(v, now); lens(v, 1, () => { ['elder', 'egyptman', 'woman', 'man', 'nubian', 'woman3', 'man2'].forEach((w, i) => person(w, 62 + i * 46, 250 + (i % 2) * 7, { face: i % 3 ? -1 : 1, breath: br(now, i) })); for (let n = 0; n < 6; n++) { folk(20 - n * 34, 248 + (n % 2) * 8, 1, n * 3 + 1); folk(390 + n * 34, 248 + (n % 2) * 8, 1, n * 3 + 2, { face: -1 }); } }); },
    pay({ now, p }) { const v = cam(p, now), x = p.x; yard(v, now); lens(v, 1, () => { tent(400, 236, 1.2, 0, '#6b5148', '#4a3a40'); person('brotherx', x - 62, 252, { step: gait('pa', x), h1: [22, -48], breath: br(now) }); ox(x + 26, 254, 1.15, now); limb([[x - 40, 205], [x + 66, 206]], '#d8b777', 2); limb([[292, 256], [292, 226]], '#6d4530', 5); limb([[292, 232], [272, 250], [250, 257], [268, 259]], '#d8b777', 2.2); person('elder', 326, 251, { face: -1, h1: [18, -50], breath: br(now, 1) }); }); },
    /** 天平：两边一样重 */
    scale({ now, p }) { const v = cam(p, now), t = lerp(0.2, 0, cl(p.u * 1.3)) + Math.sin(now * 1.2) * 0.012; yard(v, now, 'day', { tents: 0 }); lens(v, 0.4, () => box(-1600, -900, 3600, 2600, 'rgba(210,170,120,.4)')); lens(v, 1, () => { box(150, 246, 100, 9, '#6d4530', 2); limb([[200, 248], [200, 82]], '#8a5a34', 8); oval(200, 80, 8, 8, '#e0a94c'); const L = [200 - 92 * Math.cos(t), 92 + 92 * Math.sin(t)], R = [200 + 92 * Math.cos(t), 92 - 92 * Math.sin(t)]; limb([L, [200, 90], R], '#c08a34', 7); for (const [x, y] of [L, R]) { limb([[x, y], [x - 38, y + 92]], '#d8b777', 1.8); limb([[x, y], [x + 38, y + 92]], '#d8b777', 1.8); poly([[x - 46, y + 90], [x + 46, y + 90], [x + 26, y + 106], [x - 26, y + 106]], '#c9923c'); limb([[x - 46, y + 90], [x + 46, y + 90]], '#f7d58a', 2.6); rock(x, y + 90, 1.1, '#9a8c86', '#7d706c'); } }); },
    tell({ now, p }) { const v = cam(p, now); yard(v, now); lens(v, 1, () => { person('mosesold', 104, 251, { h1: [26, -66 + Math.sin(now * 1.5) * 3], breath: br(now, 1) }); S.staff(84, 251, 98); person('man3', 218, 250, { face: -1, breath: br(now) }); person('rival', 262, 254, { face: -1, nod: 0.14, breath: br(now, 2) }); oval(252, 164, 4.4, 3.6, 'rgba(92,50,92,.75)'); person('woman3', 304, 251, { face: -1, breath: br(now, 3) }); person('man', 344, 254, { face: -1, breath: br(now, 4) }); for (let n = 0; n < 7; n++) folk(382 + n * 33, 248 + (n % 2) * 8, 1, n * 3 + 2, { face: -1 }); }); },
    /** 地上的石头，几只手伸下来拿 */
    stones({ now, p }) { const v = cam(p, now), u = p.u; outside(v, now); lens(v, 1, () => { flat(206, '#c99a6c'); grit(208, 'rgba(110,66,40,.25)'); for (let n = 0; n < 22; n++) rock(-160 + n * 34 + RN[n] * 14, 226 + RN[n + 30] * 44, 0.5 + RN[n + 60] * 0.5, n % 2 ? '#a8968a' : '#94827a', '#74645e'); [[90, '#8a9a8f', '#94603d', 0], [204, '#c9b48a', '#a26a44', 0.12], [322, '#a86a7a', '#ad7449', 0.2]].forEach(([x, c, s, d], i) => { const t = cl((u - d) * 1.5), a = cl(t * 2), b = cl(t * 2 - 1), y = lerp(90, 214, a) - b * 70; if (b > 0) rock(x + 4, y + 26, 0.95, '#b0a092', '#80706a'); limb([[x + 70, y - 330], [x + 16, y - 46]], c, 34); limb([[x + 15, y - 44], [x + 4, y - 4]], s, 17); oval(x + 2, y + 2, 13, 11, s); for (let n = 0; n < 3; n++) limb([[x - 6 + n * 8, y + 4], [x - 8 + n * 9, y + 16]], s, 6); }); }); },
    /** 天晚了，人往营地走回去 */
    home2({ now, p }) { const v = cam(p, now), d = p.x * 0.5; sky('dusk', v, now, { sun: [310, 150, 19], hills: ['#7f5a80', '#6b4a70'] }); lens(v, 0.7, () => { box(-1600, 206, 3600, 900, '#96644c'); Z.camp(now, { x0: -900, x1: 1300, y: 222, rows: 3, k: 0.7, people: 0, lit: 0.7 }); }); lens(v, 1, () => { flat(232, '#a8705a'); grit(234, DK); for (let r = 0; r < 3; r++) for (let n = 0; n < 11; n++) { const i = r * 11 + n, k = 0.42 + r * 0.17; M.backman(-150 + n * 66 + r * 27 + RN[i] * 16, 240 + r * 22 - d * 0.12, k, now * 3.2 + i * 1.7, i % 2 ? 1 : -1, [ROBE[i % 8][0], ROBE[i % 8][1], ROBE[i % 8][2], '#5a4636']); } }); },
    door({ now, p }) { const v = cam(p, now); yard(v, now, 'dusk', { lit: 0.3 }); lens(v, 1, () => { tent(150, 236, 1.5, 0, '#5a4448', '#3d3038'); person('shelomith', 216, 252, { sit: 1, seat: 12, legs: 'cross', lean: 0.16, nod: 0.4, h1: [18, -20], h2: [14, -22], breath: br(now) }); poly([[256, 246], [312, 246], [304, 260], [264, 260]], '#8f6a48'); oval(284, 246, 28, 5, '#6b4630'); oval(284, 243, 19, 5, '#d8c4a4'); }); },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
