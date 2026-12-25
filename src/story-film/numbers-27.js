// 《民数记》第 27 章，「讲成故事」的写法：五个姐妹当着全营的人，替死去的父亲要一块地；接着轮到摩西自己：那块地他只能看，他把两只手按在约书亚头上。
// 上帝只有从上面落下来的光。会幕的院子和里面用 shiloh-stage.js，小帐篷与人群用 sinai-stage.js。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { SHILOH_FOLK } from './shiloh-stage.js';
import { wildStage } from './numbers-stage.js';
import { sinaiStage } from './sinai-stage.js';
import { RN, chain } from './people.js';

const girl = (skin, cloth, shade, sash, wrap) => ({ ...FOLK.woman, skin, cloth, top: cloth, shade, sash, wrap, band: shade });
const MORE = {
  ...SHILOH_FOLK,
  mahlah: girl('#ad7449', '#a83f4f', '#842f3c', '#f0d9a0', '#e9a9a4'), noah5: girl('#b07850', '#3f7f8f', '#2e606d', '#f0d9a0', '#a9d3da'), hoglah: girl('#a26a44', '#c98a3c', '#a06c2a', '#7a2f3a', '#f0d09a'),
  milcah: girl('#b57c55', '#7a5a9a', '#5c4276', '#f0d9a0', '#cdb9e2'), tirzah: girl('#b57c55', '#6f9a5a', '#547642', '#f0d9a0', '#c9e0b4'),
  zelo: { ...FOLK.man, cloth: '#8a6a4a', top: '#8a6a4a', shade: '#6b5036', sash: '#d9b060', wrap: '#e0d2b4', band: '#6b5036', beard: '#6a5a4c' },
  scribe: { ...FOLK.brother, cloth: '#5f7a86', top: '#5f7a86', shade: '#465e69', sash: '#e0c890', wrap: '#e6dcc4', band: '#465e69' },
};
const SIS = [['mahlah', 1], ['noah5', 0.97], ['hoglah', 0.95], ['milcah', 0.9], ['tirzah', 0.84]];
const PLEA = { cx: 200, cy: 150, z: 0.95, say: 0, ask: 0, tug: 0, hush: 0 }, LAY = { cx: 200, cy: 150, z: 1, bend: 0, lay: 0, side: 0 };
const START = {
  tally: { cx: 200, cy: 150, z: 0.95 }, five: { cx: 200, cy: 160, z: 1 }, lamp: { cx: 200, cy: 160, z: 1 }, walk: { cx: 200, cy: 150, z: 1 }, plea: PLEA, korah: { cx: 200, cy: 150, z: 0.95 }, grave: { cx: 200, cy: 150, z: 1 }, over: { cx: 200, cy: 140, z: 0.9 },
  bring: { cx: 200, cy: 150, z: 1, light: 0 }, wait: { cx: 200, cy: 160, z: 1 }, bring2: { cx: 200, cy: 150, z: 1, light: 0.4 }, told: { ...PLEA, tug: 1 }, homes: { cx: 200, cy: 150, z: 1 }, back: { cx: 200, cy: 150, z: 1 },
  own: { cx: 200, cy: 150, z: 1, light: 0 }, aaron: { cx: 200, cy: 140, z: 0.95 }, meribah: { cx: 200, cy: 150, z: 1 }, see: { cx: 200, cy: 140, z: 1 },
  folk: { cx: 200, cy: 150, z: 1, light: 0 }, folk2: { cx: 200, cy: 150, z: 1, light: 0 }, flock: { cx: 200, cy: 150, z: 0.95 }, lead: { cx: 200, cy: 150, z: 1 }, josh: { cx: 200, cy: 150, z: 1, light: 0 }, climb: { cx: 200, cy: 150, z: 1 }, urim: { cx: 200, cy: 150, z: 1.1 },
  lay: LAY, after: { ...LAY, bend: 0, side: 0 }, last: { cx: 200, cy: 150, z: 1.2 },
};
export const BEATS = chain(START, [
  ['营里刚刚数完人', 'tally', 7, { cx: 206, cy: 158, z: 1.1 }],
  ['数到有一家，停了一下', 'five', 7, { cx: 210, cy: 170, z: 1.25 }],
  ['夜里，五个人围着一盏灯', 'lamp', 8, { cx: 200, cy: 184, z: 1.6 }],
  ['天一亮，她们穿过整个营地', 'walk', 7, { cx: 200, cy: 156, z: 1.05 }],
  ['一路上都有人停下手里的活', 'walk', 7, { cx: 246, cy: 172, z: 1.6 }],
  ['会幕门口站着摩西', 'plea', 7, { cx: 206, cy: 146, z: 0.92 }],
  ['五个人在他们面前站住了', 'plea', 6, { cx: 122, cy: 172, z: 1.6 }],
  ['「我们的父亲死在旷野。」', 'grave', 8, { cx: 190, cy: 168, z: 1.3 }],
  ['从前有个叫可拉的人', 'korah', 7, { cx: 260, cy: 150, z: 1.05 }],
  ['父亲「不在那伙人当中', 'korah', 7, { cx: 96, cy: 176, z: 1.7 }],
  ['她们没有说他是好人', 'plea', 6, { cx: 168, cy: 160, z: 1.75, say: 0.6 }],
  ['得撒攥住了姐姐的衣角', 'plea', 6, { cx: 88, cy: 192, z: 2.6, tug: 1, say: 0 }],
  ['为什么因为我们的父亲没有儿子', 'plea', 7, { cx: 200, cy: 158, z: 1.3, say: 1 }],
  ['首领们你看我，我看你', 'plea', 6, { cx: 322, cy: 166, z: 1.9, say: 0.5, hush: 1 }],
  ['在我们父亲的兄弟当中给我们一份地产', 'plea', 6, { cx: 176, cy: 172, z: 2.1, ask: 1, say: 0, hush: 0 }],
  ['那块地还在河的那一边', 'over', 8, { cx: 214, cy: 146, z: 1.15 }],
  ['他「把她们的案子带到', 'bring', 7, { cx: 180, cy: 150, z: 1.05, light: 0.3 }],
  ['五个人在外面等', 'wait', 7, { cx: 150, cy: 196, z: 1.5 }],
  ['摩西听见了回答', 'bring2', 7, { cx: 156, cy: 150, z: 1.4, light: 1 }],
  ['得撒松开了姐姐的衣角', 'told', 7, { cx: 146, cy: 172, z: 1.45, tug: 0 }],
  ['往后也不止她们一家', 'homes', 7, { cx: 130, cy: 170, z: 1.6 }],
  ['没有女儿的，给兄弟', 'homes', 7, { cx: 220, cy: 148, z: 1 }],
  ['五个姐妹问的是自己一家的事', 'back', 7, { cx: 200, cy: 160, z: 1.2 }],
  ['地的事说完了。接下来', 'own', 6, { cx: 158, cy: 172, z: 1.9, light: 0.5 }],
  ['你上这座亚巴琳山去', 'own', 7, { cx: 230, cy: 122, z: 0.88, light: 1 }],
  ['你也要被收到你的族人那里去', 'aaron', 8, { cx: 208, cy: 120, z: 1.25 }],
  ['在米利巴，百姓没有水喝', 'meribah', 7, { cx: 206, cy: 162, z: 1.15 }],
  ['所以那块地，他能看见', 'see', 8, { cx: 200, cy: 142, z: 1.15 }],
  ['摩西望着一排排的帐篷', 'folk', 7, { cx: 206, cy: 164, z: 1.25 }],
  ['然后他开口了，说的是他们', 'folk2', 8, { cx: 130, cy: 152, z: 1.45, light: 0.8 }],
  ['摩西从前放过很多年羊', 'flock', 8, { cx: 200, cy: 206, z: 1.45 }],
  ['「在他们前面出去，在他们', 'lead', 7, { cx: 216, cy: 166, z: 1.25 }],
  ['「你把嫩的儿子约书亚带来', 'josh', 7, { cx: 206, cy: 162, z: 1.45, light: 0.6 }],
  ['约书亚从年轻的时候就跟着', 'climb', 7, { cx: 200, cy: 160, z: 1.2 }],
  ['「你要把你的威严分一些给他', 'josh', 7, { cx: 206, cy: 146, z: 1, light: 1 }],
  ['往后要往哪里走，约书亚得站到', 'urim', 7, { cx: 206, cy: 172, z: 1.9 }],
  ['全营的人又聚到会幕门口', 'lay', 7, { cx: 200, cy: 152, z: 0.98 }],
  ['他个子高，把头低了下来', 'lay', 6, { cx: 200, cy: 170, z: 1.6, bend: 1 }],
  ['摩西抬起来的，是两只手', 'lay', 7, { cx: 214, cy: 164, z: 2, lay: 0.75 }],
  ['他「把双手按在他身上」', 'lay', 8, { cx: 208, cy: 158, z: 2.9, lay: 1 }],
  ['约书亚一动也不动', 'lay', 7, { cx: 200, cy: 160, z: 1.25 }],
  ['手放下来的时候', 'lay', 7, { cx: 188, cy: 160, z: 1.8, lay: 0, bend: 0 }],
  ['摩西往旁边让了一步', 'after', 7, { cx: 206, cy: 152, z: 1.02, side: 1 }],
  ['东边那座山还在那里等着', 'last', 9, { cx: 200, cy: 136, z: 1 }],
]);

const sets = (K) => {
  const S = bibleStage(K, MORE), H = wildStage(S), Z = sinaiStage(S), { poly, limb, box, oval, glow, fade, put, lens, person, cam, flat, sky, above, staff, tent, sheep } = S;
  const ov = (x) => ((x % 1) + 1) % 1, br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5;
  const shadow = (x, y, w = 18) => oval(x, y + 2, w, 3.4, 'rgba(60,34,30,.2)');
  const man = (w, x, y, now, o = {}) => { shadow(x, y, 18 * (o.k ?? 1)); person(w, x, y, { breath: br(now, x), ...o }); };
  /** 四个人后面一排、一个在前：xs 是五个人的脚底 */
  const five = (now, xs, y, f = 1, o = () => ({})) => SIS.forEach(([w, k], n) => man(w, xs[n][0], y + (xs[n][1] ?? 0), now, { k, face: f, ...o(n) }));
  /** 河对岸的地：往西看 */
  const west = (v, now, kind = 'day', near = '#cda772') => { const d = kind === 'dusk'; sky(kind, v, now, { sun: d ? [250, 112, 20] : [84, 24, 15], hills: d ? ['#7f6a80', '#6f7058'] : ['#9fae8e', '#7f9a66'], y: 176 }); lens(v, 0.5, () => { S.ridge(186, 12, d ? '#7c8054' : '#94ad62', 0.02, 2); for (let n = 0; n < 40; n++) { const x = -500 + n * 44 + RN[n] * 20, y = 176 + RN[n + 7] * 12; oval(x, y, 7, 5, d ? '#5a6a48' : '#5f8a48'); } flat(191, d ? '#8a8258' : '#a9b86c'); poly([[-1500, 197], [40, 194], [200, 199], [360, 194], [1900, 198], [1900, 213], [360, 210], [200, 214], [40, 209], [-1500, 212]], d ? '#d9a27c' : '#6fa6b8'); for (let q = 0; q < 22; q++) box(-420 + ((q * 61 + now * 5) % 1300), 200 + (q % 3) * 3, 16, 1.4, 'rgba(255,250,230,.45)', 1); flat(213, d ? '#a5735a' : '#bfa870'); }); lens(v, 1, () => flat(226, near)); };
  /** 东边的山，山脚是营地 */
  const east = (v, now, { kind = 'day', tone = 'day', light = 0, x = 280, y = 218, k = 0.72, ground = '#cda772' } = {}) => { sky(kind, v, now, { sun: kind === 'dusk' ? null : [70, 30, 15], hills: tone === 'dusk' ? ['#7f5a80', '#6a4a70'] : ['#b5a08c', '#a58d78'] }); lens(v, 0.6, () => Z.mount(now, { x, y, k, tone, light })); lens(v, 1, () => flat(222, ground)); };
  const camp = (now, o = {}) => Z.camp(now, { x0: -900, x1: 1300, y: 240, rows: 3, k: 0.95, people: 0.5, ...o });
  const plea = ({ s, now, p, B }) => {
    const v = cam(p, now), told = B.set === 'told', first = B.at.startsWith('会幕门口'); H.court(v, now, { kind: 'day', open: told ? 1 : 0.6, lit: 0.35, fire: 8, chair: false });
    lens(v, 1, () => {
      Z.crowd(now, { x0: -420, x1: 20, y: 236, rows: 2, n: 24, k: 1.1 }); Z.crowd(now, { x0: 400, x1: 820, y: 236, rows: 2, n: 24, k: 1.1 });
      man('elder', 356, 240, now, { face: p.hush > 0.4 ? 1 : -1, h1: p.hush > 0.4 ? [16, -56] : null }); man('scribe', 392, 244, now, { face: -1, nod: 0.2 * p.hush }); man('eleazar', 318, 242, now, { face: -1, nod: 0.24 * p.hush });
      const gx = told ? lerp(262, 238, ramp(s, 0, 1.4)) : 272; man('mosesold', gx, 248, now, { face: -1, lean: told ? 0.1 : 0.03, step: told && s < 1.3 ? now * 5 : null, h2: told && s > 1.4 ? [28, -60 + Math.sin(now * 2.2) * 3] : [16, -56], h1: [9, -42] }); staff(gx + 13, 250, 94, 1);
      const d = first ? (1 - ramp(s, 0.4, 3.6)) * 120 : 0, up = p.say, X = [[172, 4], [136, -2], [106, 3], [66, -3], [94, 9]];
      const order = [3, 1, 2, 0, 4]; for (const n of order) { const [w, k] = SIS[n], x = X[n][0] - d, y = 252 + X[n][1]; man(w, x, y, now, { k, face: 1, step: first && s < 3.5 ? now * 5 + n : null, nod: n === 4 ? 0.22 * p.tug : told ? -0.05 : 0, ...(n === 0 ? { h1: p.ask > 0.02 ? [lerp(8, 34, p.ask), lerp(-42, -64, p.ask)] : up > 0.02 ? [lerp(8, 27, up), lerp(-42, -66 - Math.sin(now * 2.6) * 3, up)] : null, h2: p.ask > 0.02 ? [lerp(5, 30, p.ask), lerp(-42, -56, p.ask)] : null, lean: 0.05 * up + 0.09 * p.ask } : n === 4 ? { h1: p.tug > 0.02 ? [lerp(8, 24, p.tug), lerp(-40, -62, p.tug)] : told ? [15, -62] : null } : {}) }); }
    });
  };
  const own = ({ now, p }) => { const v = cam(p, now); east(v, now, { kind: 'dawn', tone: 'day', x: 300, k: 0.86 }); lens(v, 1, () => { camp(now, { y: 236, rows: 2, k: 0.75, people: 0.3 }); if (p.light) above(150, 250, p.light, now); man('mosesold', 150, 254, now, { face: 1, nod: -0.16 * p.light, h1: [17, -56] }); staff(167, 256, 96, 1); }); };
  const folk = ({ s, now, p, B }) => { const v = cam(p, now); east(v, now, { kind: 'day', x: 420, k: 0.7 }); lens(v, 1, () => {
    camp(now, { y: 236, rows: 3, k: 0.85, people: 0.8 }); tent(330, 248, 1, 0); if (p.light) above(110, 252, p.light, now); const talk = B.set === 'folk2'; man('mosesold', 110, 256, now, { face: 1, nod: talk ? -0.2 : 0.04, h1: talk ? [24, -72 - Math.sin(now * 2) * 3] : [17, -56], h2: talk ? [20, -62] : null }); if (!talk) staff(127, 258, 96, 1); else limb([[92, 258], [92, 166]], '#8a5a34', 3);
    S.well(262, 254, 0.9); man('woman2', 296, 252, now, { face: -1, lean: 0.2, h1: [27, -46], h2: [24, -40] }); S.jar(222, 258, 0.6); [[-1, 0], [0.4, 2]].forEach(([o, m], n) => { const u = ov(s * 0.1 + o * 0.12 + n * 0.1); person('child', lerp(176, 420, u), 268 + n * 3, { k: 0.5 + n * 0.05, face: 1, step: now * 9 + m, lean: 0.16, h1: [15, -50] }); }); }); };
  const lay = ({ s, now, p, B }) => {
    const v = cam(p, now), first = B.at.startsWith('全营'), out = first ? 0 : 1; H.court(v, now, { kind: 'dawn', open: 1, lit: 0.5, fire: 14, chair: false, sun: [70, 60, 16] });
    lens(v, 1, () => {
      Z.crowd(now, { x0: -460, x1: 40, y: 238, rows: 3, n: 28, k: 1.1 }); Z.crowd(now, { x0: 380, x1: 860, y: 238, rows: 3, n: 28, k: 1.1 });
      man('eleazar', 296, 242, now, { face: -1, h1: [15, -56] }); man('elder', 344, 246, now, { face: -1 }); five(now, [[36, 0], [6, -4], [-24, 2], [62, -6], [84, 2]].map(([x, y]) => [x, y]), 256);
      const gx = 240 - p.lay * 8 + p.side * 52, L = p.lay; glow(206, 160, 90, 0.35 * L, '255,236,190');
      const jx = out ? 180 : lerp(60, 180, ramp(s, 1.4, 4.4)), b = p.bend, mv = !out && s > 1.4 && s < 4.3;
      if (first ? s > 1.2 : true) man('joshua', jx, 254, now, { k: 1.05, face: B.set === 'after' ? -1 : 1, step: mv ? now * 5 : null, lean: 0.3 * b, nod: 0.42 * b, breath: L > 0.9 ? 0 : br(now) });
      limb([[gx + 20, 258], [gx + 20, 164]], '#8a5a34', 3); man('mosesold', gx, 254, now, { face: -1, step: B.set === 'after' && s < 1.2 && s > 0.1 ? now * 4 : null, lean: 0.1 * L, nod: 0.14 * L, h1: L > 0.02 ? [lerp(9, 34, L), lerp(-42, -108, L)] : null, h2: L > 0.02 ? [lerp(5, 26, L), lerp(-42, -109, L)] : null });
    });
  };
  const bring = ({ now, p }) => { const v = cam(p, now); H.inside(v, now, { night: 0.45, lamp: 0.9, veil: 0.12, shine: 0.2 + 0.4 * p.light, table: true }); lens(v, 1, () => { above(170, 250, p.light, now); man('mosesold', 148, 252, now, { face: 1, nod: lerp(0.24, -0.12, p.light), h1: [24, -60], h2: [20, -54] }); }); };
  const walkers = (x, now, y, f) => five(now, [[x + 78 * f], [x + 40 * f, -5], [x + 8 * f, 3], [x - 28 * f, -4], [x - 58 * f, 4]], y, f, (n) => ({ step: now * 4.8 + n * 1.3 }));
  return {
    plea, told: plea, own, folk, folk2: folk, lay, after: lay, bring, bring2: bring,
    /** 数人头：一人一块小石子，投进坛子里 */
    tally({ s, now, p }) { const v = cam(p, now); west(v, now, 'day'); lens(v, 1, () => { camp(now, { y: 242, rows: 2 }); box(170, 236, 62, 6, '#8a5a3a', 2); for (const x of [174, 222]) box(x, 242, 5, 18, '#6d4530'); S.jar(186, 238, 0.7); S.jar(216, 238, 0.6, '#a8643f'); man('scribe', 146, 256, now, { face: 1, nod: 0.2, h1: [27, -52] }); man('eleazar', 110, 252, now, { face: 1 }); ['brother', 'man2', 'man', 'brother2', 'servant'].forEach((w, n) => { const x = 262 + n * 34; man(w, x, 256 - (n % 2) * 4, now, { face: -1, h1: n === 0 ? [30, -58 + Math.abs(Math.sin(now * 1.8)) * 6] : null }); }); const u = ov(s * 0.5); if (u < 0.4) oval(226 - u * 14, 202 + u * 26, 2.6, 2.2, '#5a4a48'); }); },
    /** 帐篷门口，五个姐妹 */
    five({ now, p }) { const v = cam(p, now); west(v, now, 'dusk', '#a5735a'); lens(v, 1, () => { Z.camp(now, { x0: 360, x1: 1300, y: 238, rows: 2, k: 0.8 }); tent(70, 250, 1.5, 0.25, '#5a4448', '#42323a'); limb([[128, 250], [134, 150]], '#8a5a34', 3); box(114, 164, 36, 4, '#8a5a34', 2); put(132, 168, 1, () => { poly([[-15, 0], [15, 0], [20, 44], [-18, 44]], '#8a6a4a'); limb([[-17, 41], [19, 41]], '#e8cf9a', 2); }); five(now, [[296], [264, -5], [232, 3], [200, -4], [172, 5]], 256, -1); }); },
    /** 夜里的灯；父亲的外衣挂在旁边 */
    lamp({ now, p }) { const v = cam(p, now); S.wash(['#241a30', '#3a2838', '#4a3238']); lens(v, 1, () => { for (let n = -10; n < 18; n++) limb([[200 + n * 40, -300], [200 + n * 92, 230]], 'rgba(220,190,150,.07)', 3); box(-1600, 228, 3600, 700, '#4f353a'); for (const x of [30, 370]) limb([[x, 236], [x, -300]], '#6b4530', 6); glow(202, 214, 190, 0.6); poly([[80, 262], [104, 240], [298, 240], [322, 262]], '#7a2f3a'); limb([[86, 258], [316, 258]], '#d9a04a', 1.8);
      box(292, 128, 44, 4, '#8a5a34', 2); put(314, 132, 1, () => { poly([[-18, 0], [18, 0], [23, 56], [-22, 56]], '#8a6a4a'); poly([[-18, 0], [-6, 0], [-9, 56], [-22, 56]], '#6b5036'); limb([[-21, 53], [22, 53]], '#e8cf9a', 2); });
      [['noah5', 156, 244, 1, 0.97], ['milcah', 246, 244, -1, 0.9], ['mahlah', 116, 258, 1, 1], ['hoglah', 290, 258, -1, 0.95], ['tirzah', 252, 268, -1, 0.84]].forEach(([w, x, y, f, k], n) => person(w, x, y, { k, face: f, sit: 1, seat: 12, legs: 'cross', lean: 0.1, nod: 0.2, h1: n === 4 ? [24, -26] : n === 2 ? [20, -46] : null, breath: br(now, n) })); box(186, 250, 32, 6, '#8a5a3a', 3); S.oil(200, 249, 1.3, now); }); },
    walk({ s, now, p }) { const v = cam(p, now), x = 150 + s * 9; east(v, now, { kind: 'dawn', x: 380, k: 0.6 }); lens(v, 1, () => { camp(now, { y: 236, rows: 3, k: 0.9, people: 0.3 }); tent(40, 244, 0.9, 0); tent(350, 246, 1, 0); man('man2', 312, 246, now, { face: -1, h1: [14, -52] }); man('woman', 268, 242, now, { face: -1, h1: [15, -58] }); S.jar(286, 250, 0.6); person('elder', 74, 246, { face: 1, sit: 1, seat: 18, breath: br(now) }); box(62, 230, 24, 16, '#7d6652', 3); walkers(x, now, 264, 1); }); },
    korah({ now, p, B }) { const v = cam(p, now), near = B.at.startsWith('父亲'); sky('dusk', v, now, { sun: [330, 112, 19], hills: ['#7f5a80', '#64456a'] }); lens(v, 1, () => { flat(218, '#9a6a56'); Z.camp(now, { x0: -900, x1: 180, y: 240, rows: 2, k: 0.8, people: 0 }); poly([[230, 236], [270, 218], [360, 214], [440, 220], [480, 236]], '#805648'); Z.crowd(now, { x0: 236, x1: 470, y: 238, rows: 3, n: 12, k: 1.25, arms: 1 }); person('korah', 330, 214, { k: 0.72, face: -1, h1: [28, -96 + Math.sin(now * 5) * 4], h2: [-18, -90], breath: br(now) }); tent(40, 252, 1.25, 0.3); man('zelo', 118, 256, now, { face: near ? -1 : 1, nod: 0.12, h1: [14, -48] }); man('tirzah', 88, 258, now, { k: 0.5, face: 1, h1: [14, -56] }); }); },
    /** 路边的一堆石头 */
    grave({ s, now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [80, 106, 19], hills: ['#8f6a78', '#7a5668'] }); lens(v, 1, () => { flat(216, '#b07c5c'); poly([[-1500, 262], [-200, 256], [1900, 236], [1900, 250], [-200, 276], [-1500, 284]], '#c4906c'); for (const [x, y, r] of [[-22, 0, 13], [0, 2, 15], [22, 0, 12], [-11, -11, 12], [12, -11, 12], [0, -21, 11]]) { oval(262 + x, 244 + y, r, r * 0.72, '#8c7468'); oval(259 + x, 241 + y, r * 0.7, r * 0.4, '#a58c7c'); } S.dust(262, now, 0.1); five(now, [[210], [178, -5], [148, 3], [118, -4], [184, 9]], 254, 1, (n) => ({ nod: 0.4, h1: [14, -50] })); Z.camp(now, { x0: 420, x1: 1200, y: 236, rows: 2, k: 0.6, people: 0.2 }); }); },
    over({ now, p }) { const v = cam(p, now); west(v, now, 'day'); lens(v, 1, () => { S.bush(20, 246, 1.1); S.bush(392, 250, 1.3); person('mahlah', 176, 268, { face: 1, h1: [32, -78], breath: br(now) }); shadow(176, 268); man('tirzah', 146, 270, now, { k: 0.84, face: 1, h1: [21, -56] }); man('hoglah', 112, 264, now, { k: 0.95, face: 1 }); }); },
    /** 帐幕的影子慢慢移过来 */
    wait({ s, now, p }) { const v = cam(p, now); H.court(v, now, { kind: 'noon', open: 0.05, lit: 0.1, fire: 6, chair: false, sun: [70, 10, 15] }); lens(v, 1, () => { const u = cl(s / 6); poly([[330, 232], [330, 248 + u * 18], [lerp(250, 30, u), 246 + u * 34], [lerp(256, 60, u), 232]], 'rgba(60,34,60,.24)'); five(now, [[190], [158, -4], [128, 3], [96, -5], [224, 5]], 256, 1, (n) => ({ nod: n % 2 ? 0.14 : 0, h1: n === 0 ? [16, -54] : null })); }); },
    /** 山坡上的几户人家：一块地从这一家传到那一家 */
    homes({ s, now, p, B }) { const v = cam(p, now), far = B.at.startsWith('没有女儿'); sky('dawn', v, now, { sun: [320, 70, 17], hills: ['#a9b088', '#93a06c'] }); lens(v, 1, () => { S.ridge(200, 22, '#9fae66', 0.012, 2); flat(222, '#b7b06c'); const wh = (x0, x1, y, h) => S.wheat(x0, x1, y, h, now); S.house(262, 206, 0.62, far ? ramp(s, 1.4, 2) : 0); S.house(334, 196, 0.5, far ? ramp(s, 2.8, 3.4) : 0); S.house(392, 184, 0.36, far ? ramp(s, 4.2, 4.8) : 0); wh(170, 230, 216, 16); wh(286, 318, 206, 12); S.house(70, 246, 1.25, 0.7); wh(-260, 14, 258, 32); wh(168, 330, 270, 30); man('mahlah', 128, 256, now, { face: 1, h1: [22, -62], h2: [18, -58] }); put(152, 192, 1, () => { box(-9, -4, 20, 9, '#c79a64', 3); limb([[1, -5], [1, 6]], '#7a2f3a', 2); }); if (far) for (const [x, y, k, w] of [[232, 208, 0.42, 'man2'], [306, 198, 0.34, 'brother'], [372, 186, 0.26, 'elder']]) person(w, x, y, { k, face: -1, breath: br(now, x) }); }); },
    back({ s, now, p }) { const v = cam(p, now), x = 226 - s * 8; west(v, now, 'dusk', '#a5735a'); lens(v, 1, () => { camp(now, { y: 242, rows: 2, k: 0.85, lit: 0.5 }); walkers(x, now, 260, -1); for (const [o, k] of [[104, 0.5], [128, 0.56]]) person('child', x + o, 264, { k, face: -1, step: now * 6 + o, h1: [14, -56] }); }); },
    /** 亚伦上山的那一天：三个人往上走，下来两个 */
    aaron({ s, now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [90, 96, 20], hills: ['#7f5a80', '#64456a'] }); lens(v, 1, () => { flat(214, '#8f5f52'); Z.mount(now, { x: 220, y: 226, k: 0.86, tone: 'dusk' }); const path = [[60, 232], [120, 196], [150, 160], [186, 128], [214, 60]]; limb(path, 'rgba(244,196,150,.55)', 4); const at = (u) => { const q = cl(u, 0, 0.999) * 4, i = Math.floor(q), t = q - i; return [lerp(path[i][0], path[i + 1][0], t), lerp(path[i][1], path[i + 1][1], t)]; }; ['mosesold', 'aaron', 'eleazar'].forEach((w, n) => { const u = 0.6 + s * 0.022 - n * 0.09, [x, y] = at(u); person(w, x, y, { k: 0.3, face: 1, step: now * 3 + n, lean: 0.14 }); }); Z.crowd(now, { x0: -260, x1: 660, y: 262, rows: 2, n: 40, k: 1.1 }); }); },
    meribah({ now, p }) { const v = cam(p, now); sky('noon', v, now, { sun: [80, 6, 16], hills: ['#c9a888', '#b8936f'] }); lens(v, 1, () => { flat(216, '#d8b27c'); S.rock(286, 250, 3.1, '#a9836a', '#8a6854'); const w = Math.sin(now * 5) * 1.2; poly([[258, 212], [266, 210], [262 + w, 236], [270, 252], [226, 254], [246, 238]], '#8cc4d4'); poly([[180, 256], [226, 250], [278, 252], [318, 260], [260, 268], [200, 266]], '#8cc4d4'); man('mosesold', 206, 250, now, { face: 1, lean: 0.1, h1: [30, -78], h2: [24, -70] }); limb([[190, 196], [262, 158]], '#8a5a34', 3.2); man('aaron', 170, 246, now, { face: 1, nod: 0.2 }); [['man', 110, 1], ['woman', 80, 1], ['brother', 48, 1], ['man2', 16, 1]].forEach(([q, x, f], n) => man(q, x, 256 - (n % 2) * 6, now, { face: f, h1: [25, -88 + Math.sin(now * 5 + n) * 4] })); Z.crowd(now, { x0: -300, x1: 60, y: 236, rows: 2, n: 18, arms: 1 }); }); },
    /** 他能看见的那块地：人在这边，河在中间 */
    see({ now, p }) { const v = cam(p, now); west(v, now, 'dusk', '#8f604e'); lens(v, 1, () => { poly([[-1500, 400], [-1500, 238], [40, 232], [200, 240], [250, 250], [262, 290], [280, 400]], '#7a4f44'); man('mosesold', 176, 242, now, { face: 1, nod: -0.02, h1: [17, -56] }); staff(193, 244, 96, 1); }); },
    /** 没有人带的羊 */
    flock({ s, now, p }) { const v = cam(p, now); sky('dark', v, now, { sun: [330, 26, 12], hills: ['#2f3560', '#272b52'] }); lens(v, 1, () => { flat(206, '#3a3c5e'); S.ridge(226, 14, '#33365a', 0.014, 3); flat(240, '#3a3c5e'); for (const [x, y, k, f, d] of [[96, 262, 1.15, -1, -5], [160, 236, 0.8, 1, 3], [214, 266, 1.2, 1, 6], [252, 232, 0.72, -1, -3], [306, 254, 1, 1, 5], [28, 240, 0.8, -1, -4], [354, 230, 0.66, 1, 3], [130, 216, 0.5, -1, -2], [292, 214, 0.46, 1, 2], [424, 262, 1.1, -1, -2]]) sheep(x + d * s, y + Math.abs(Math.sin(now * 4 + x)) * -1, k, now, '#c9c8d6', f); }); },
    lead({ s, now, p }) { const v = cam(p, now); sky('dawn', v, now, { sun: [330, 84, 18], hills: ['#a89a7e', '#94906a'] }); lens(v, 1, () => { flat(218, '#a9a566'); poly([[-1500, 268], [200, 256], [1900, 230], [1900, 246], [200, 276], [-1500, 290]], '#cfc08a'); const x = 262 + s * 7; for (const [o, y, k] of [[-46, 250, 0.9], [-80, 262, 1.05], [-112, 246, 0.86], [-148, 260, 1], [-178, 248, 0.86], [-214, 264, 1.05], [-250, 250, 0.9]]) sheep(x + o, y - Math.abs(Math.sin(now * 5 + o)) * 1.6, k, now); man('mosesold', x, 258, now, { face: 1, step: now * 4, h1: [20, -60] }); staff(x + 20, 256, 92, 1); }); },
    /** 约书亚在帐篷外面收拾矛和绳子 */
    josh({ now, p, B }) { const v = cam(p, now), look = B.at.startsWith('「你要把你的威'); east(v, now, { kind: 'day', x: 60, k: 0.62 }); lens(v, 1, () => { camp(now, { y: 236, rows: 2, k: 0.8 }); tent(330, 250, 1.3, 0); if (p.light) above(110, 250, p.light, now); man('mosesold', 110, 254, now, { face: 1, nod: -0.06, h1: look ? [30, -70] : [17, -56] }); staff(98, 256, 94, 1); if (look) glow(216, 200, 90, 0.4 * p.light, '255,238,196'); shadow(236, 256); person('joshua', 236, 256, { k: 1.05, face: look ? -1 : 1, lean: look ? 0 : 0.16, nod: look ? 0 : 0.26, h1: look ? null : [27, -58 + Math.sin(now * 2.6) * 4], h2: look ? null : [22, -44], breath: br(now) }); limb([[266, 258], [270, 150]], '#7a4f30', 3); poly([[266, 150], [270, 134], [275, 150]], '#d6d9dc'); }); },
    /** 从前上山的路上，约书亚背着东西跟在后面 */
    climb({ s, now, p }) { const v = cam(p, now); Z.trail(v, now, { tone: 'day', cloud: 0.9, light: 0.4 }); lens(v, 1, () => { const a = Z.trailAt(0.09 + s * 0.012), b = Z.trailAt(0.012 + s * 0.012); person('mosesold', a.x, a.y, { k: a.k, face: a.face, step: now * 4, lean: 0.12, h1: [20, -58] }); staff(a.x + a.face * 20 * a.k, a.y, 88 * a.k, 1); person('joshua', b.x, b.y, { k: b.k, face: b.face, step: now * 4 + 1.2, lean: 0.2, h1: [14, -60], h2: [10, -62] }); put(b.x - b.face * 9, b.y - 66 * b.k, b.k, () => { box(-10, -14, 20, 28, '#8a6a44', 6); limb([[-9, -4], [9, -4]], '#d9b060', 2.4); }, 0.2 * b.face); }); },
    /** 以利亚撒胸前的袋子 */
    urim({ now, p }) { const v = cam(p, now); H.court(v, now, { kind: 'day', open: 1, lit: 0.5, fire: 6, chair: false }); lens(v, 1, () => { man('joshua', 172, 254, now, { k: 1.05, face: 1, nod: 0.08 }); man('eleazar', 238, 252, now, { face: -1, h1: [17, -64], h2: [12, -58] }); glow(226, 188, 34, 0.55 + 0.15 * Math.sin(now * 2), '255,232,170'); box(219, 180, 17, 17, '#7a4a8c', 2); limb([[219, 180], [236, 180], [236, 197], [219, 197], [219, 180]], '#f0b451', 2); for (let n = 0; n < 6; n++) oval(223.4 + (n % 3) * 4.4, 185.4 + Math.floor(n / 3) * 6, 1.7, 1.7, ['#c5434a', '#3f7fb0', '#6fae6a', '#e9b44c', '#9a6ac0', '#e9e2cf'][n]); limb([[230, 194], [236, 198]], FOLK.eleazar.skin, 5); }); },
    /** 东边的山 */
    last({ now, p }) { const v = cam(p, now); east(v, now, { kind: 'dusk', tone: 'dusk', light: 0.35, x: 262, y: 220, k: 0.95, ground: '#8f5f52' }); lens(v, 1, () => { camp(now, { y: 236, rows: 2, k: 0.75, lit: 0.7, c: '#5a4454', d: '#433244' }); man('mosesold', 116, 258, now, { face: 1, nod: -0.12, h1: [17, -56] }); staff(133, 260, 96, 1); }); },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
