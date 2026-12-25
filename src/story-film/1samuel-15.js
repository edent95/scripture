// 《撒母耳记上》第 15 章，「讲成故事」的写法：扫罗把最好的羊留了下来，说百姓要献祭；坡后面的羊一直在叫；他抓住撒母耳的衣角，衣角撕下来了。
// 灭尽亚玛力人只画空了的城门、倒下的矛；亚甲只画走过来，和地上的绳子。演员与布景在 bible-stage.js；p 里的 cx、cy、z 是镜头。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';

const LOOKS = { agag: { skin: '#9a623f', hair: '#17131a', top: '#3f6a5a', edge: '#f0c46a', cloth: '#3f6a5a', shade: '#2e5044', sash: '#c9763f', gown: 1, beard: '#17131a', turban: '#d99a3c' } };
const ISR = ['#8a9a8f', '#c9b48a', '#a08358', '#7a8f9a', '#9a7a5a'], ROBE = '#e9e2d0', ROBE2 = '#c4bca6';
const MEN = ['man', 'servant', 'man2', 'brother', 'brother2', 'reuben', 'servant', 'simeon'];
const m1 = (x) => ((x % 1) + 1) % 1;

const GIL = { cx: 200, cy: 150, z: 1.1, sx: 236, sf: -1, open: 0, vx: 60, vf: 1, tilt: 0, point: 0, lamb: 0, herd: 0, dusk: 0, plead: 0, count: 0, eld: 0, call: 0 };
const START = {
  hall: { cx: 200, cy: 150, z: 1.1, point: 0, stand: 0, back: 0 }, old: { cx: 200, cy: 150, z: 1, u: 0 }, desert: { cx: 200, cy: 150, z: 1, n: 0 },
  muster: { cx: 180, cy: 140, z: 0.8, u: 0 }, kenites: { cx: 180, cy: 150, z: 1.05, go: 0, wave: 0 }, war: { cx: 200, cy: 140, z: 0.9, u: 0 },
  spoil: { cx: 200, cy: 150, z: 1, king: 0, pick: 0, bleat: 0 }, vigil: { cx: 200, cy: 150, z: 1.15, light: 0, up: 0, day: 0, turn: 0 }, oil: { cx: 200, cy: 150, z: 1.6 }, road: { cx: 170, cy: 150, z: 1.1, u: 0, stone: 0 },
  gil: GIL, gilMid: { ...GIL, vx: 150, sx: 222 }, gilAltar: { ...GIL, vx: 158, sx: 224, lamb: 1, herd: 1, cx: 260, dusk: 0.3 }, slope: { cx: 330, cy: 130, z: 1, all: 0, run: 0 }, bags: { cx: 200, cy: 160, z: 1.3, out: 0 },
  robe: { cx: 200, cy: 150, z: 1.2, u: 0 }, scrap: { cx: 200, cy: 150, z: 1.4, fist: 0 }, after: { ...GIL, vx: 110, vf: 1, sx: 210, sf: -1, dusk: 0.5, lamb: 0, herd: 1 }, walk: { ...GIL, vx: 150, sx: 210, vf: 1, sf: 1, dusk: 0.6, herd: 1 }, bow: { cx: 200, cy: 150, z: 1.2, b: 0 },
  agag: { cx: 200, cy: 150, z: 1.1, ax: 430, point: 0 }, rope: { cx: 200, cy: 160, z: 1.4 }, part: { cx: 200, cy: 140, z: 1, u: 0 }, door: { cx: 200, cy: 150, z: 1.1, n: 0, herd: 0 }, home: { cx: 200, cy: 150, z: 1.2, hand: 0 }, hill: { cx: 200, cy: 140, z: 0.9 },
};
/** 扫罗比谁都高出一个头：一律 1.2 倍；keep 表示手里有东西，手的位置照原样（不跟着放大） */
const tall = (S) => { const { person } = S; S.person = (who, x, y, { keep, ...o } = {}) => { if (who !== 'saul' && who !== 'saulyoung') return person(who, x, y, o); const q = (h) => (h && keep ? [h[0] / 1.2, h[1] / 1.2] : h); person(who, x, y, { ...o, k: 1.2 * (o.k ?? 1), h1: q(o.h1), h2: q(o.h2), ...(o.seat ? { seat: o.seat / 1.2 } : {}) }); }; return S; };
export const BEATS = chain(START, [
  ['撒母耳站在扫罗面前', 'hall', 6, { cx: 196, cy: 148, z: 1.35 }],
  ['现在，你要听耶和华的话', 'hall', 6, { point: 1, cx: 232, cy: 142, z: 2 }],
  ['他说的是亚玛力人', 'old', 8, { u: 1, cx: 220, cy: 146, z: 1.1 }],
  ['现在你去攻打亚玛力', 'desert', 7, { cx: 210, cy: 140, z: 1.2 }],
  ['不要怜惜他；从男人到女人', 'desert', 9, { cx: 240, cy: 120, z: 0.75, n: 1 }],
  ['扫罗听完了。他站起来', 'hall', 6, { stand: 1, point: 0.01, cx: 150, cy: 146, z: 1.7 }],
  ['他在提拉因点兵', 'muster', 8, { u: 1, cx: 200, cy: 136, z: 0.95 }],
  ['动手以前，扫罗先派人', 'kenites', 7, { wave: 1, cx: 150, cy: 154, z: 1.45 }],
  ['基尼人收起帐篷，走了', 'kenites', 7, { go: 1, wave: 0, cx: 230, cy: 146, z: 1 }],
  ['然后，扫罗击败了亚玛力人', 'war', 8, { u: 1, cx: 220, cy: 150, z: 1.2 }],
  ['国王亚甲被活捉了', 'spoil', 7, { king: 1, cx: 170, cy: 150, z: 1.6 }],
  ['还有牲口。最好的羊', 'spoil', 8, { cx: 420, cy: 140, z: 0.85 }],
  ['扫罗和他带来的以色列人', 'spoil', 7, { pick: 1, cx: 246, cy: 154, z: 1.5 }],
  ['一只羊叫了一声。扫罗没有理会', 'spoil', 6, { bleat: 1, cx: 348, cy: 206, z: 2.7 }],
  ['那天夜里，耶和华的话', 'vigil', 7, { light: 1, cx: 200, cy: 144, z: 1.4 }],
  ['倒在扫罗头上的那瓶油', 'oil', 7, { cx: 196, cy: 142, z: 2 }],
  ['他向耶和华呼求，求了一整夜', 'vigil', 9, { light: 0, up: 1, day: 1, cx: 214, cy: 140, z: 1.3 }],
  ['清早，他起来去迎扫罗', 'road', 9, { u: 1, stone: 1, cx: 220, cy: 146, z: 1.2 }],
  ['扫罗远远看见他，张开手', 'gil', 7, { open: 1, sx: 176, cx: 130, cy: 150, z: 1.35 }],
  ['耶和华的话，我已经执行了', 'gil', 5, { cx: 172, cy: 144, z: 2 }],
  ['撒母耳没有答话', 'gil', 6, { tilt: 1, cx: 66, cy: 140, z: 2.6 }],
  ['坡后面，一只羊叫了一声', 'slope', 5, { cx: 330, cy: 150, z: 1.7 }],
  ['又一只。然后是一大片', 'slope', 8, { all: 1, cx: 400, cy: 110, z: 0.8 }],
  ['那么，我耳朵里听见的这羊叫', 'gil', 8, { tilt: 0, point: 1, vx: 76, sx: 176, open: 1, herd: 1, cx: 130, cy: 146, z: 1.7 }],
  ['扫罗张开的手放了下来', 'gil', 5, { open: 0, cx: 178, cy: 156, z: 2.5 }],
  ['百姓不忍心杀最好的羊和牛', 'gil', 7, { count: 1, point: 0, cx: 220, cy: 150, z: 1.4 }],
  ['羊还在叫', 'slope', 6, { all: 1, cx: 300, cy: 176, z: 2.2 }],
  ['住口！', 'gilMid', 5, { vx: 128, point: 1, cx: 172, cy: 142, z: 1.9 }],
  ['耶和华膏你作以色列的王', 'gilMid', 6, { point: 0.01, sx: 222, cx: 212, cy: 146, z: 2.4 }],
  ['扫罗记得。被选作王的那一天', 'bags', 8, { out: 1, cx: 206, cy: 162, z: 1.6 }],
  ['反而扑到战利品上', 'gilMid', 6, { point: 1, herd: 1, cx: 240, cy: 140, z: 1.05 }],
  ['我听了耶和华的话！', 'gilMid', 8, { count: 1, point: 0, sf: -1, cx: 220, cy: 146, z: 1.8 }],
  ['一只羊羔从坡上跑下来', 'gilMid', 7, { count: 0, lamb: 1, cx: 196, cy: 190, z: 2 }],
  ['扫罗身后，坛已经垒好了', 'gilAltar', 7, { cx: 330, cy: 156, z: 1.35 }],
  ['撒母耳看了看那座坛', 'gilAltar', 7, { point: 0.8, cx: 220, cy: 146, z: 1.2 }],
  ['你既然厌弃了耶和华的话', 'gilAltar', 7, { point: 0, cx: 170, cy: 138, z: 2.3 }],
  ['扫罗没有听见羊叫了', 'gilAltar', 6, { cx: 226, cy: 138, z: 3, herd: 1 }],
  ['我是怕百姓，就听了他们的话', 'gilAltar', 7, { plead: 0.5, eld: 1, cx: 290, cy: 146, z: 1.1 }],
  ['求你赦免我的罪', 'gilAltar', 6, { plead: 1, cx: 196, cy: 160, z: 1.7 }],
  ['他转身就走', 'after', 5, { vf: -1, vx: 84, plead: 1, sx: 176, cx: 130, cy: 152, z: 1.4 }],
  ['扫罗伸出手，抓住了他外袍', 'robe', 6, { u: 0.3, cx: 200, cy: 150, z: 1.4 }],
  ['嘶的一声', 'robe', 4, { u: 1, cx: 210, cy: 150, z: 1.8 }],
  ['手里是一片布', 'scrap', 6, { cx: 200, cy: 152, z: 1.8 }],
  ['今天耶和华把以色列的王国', 'after', 8, { vf: 1, vx: 104, sx: 206, plead: 0, scrap: 1, cx: 156, cy: 146, z: 1.75 }],
  ['以色列的荣耀不说谎', 'after', 8, { point: 0.9, cx: 180, cy: 96, z: 0.95 }],
  ['坡上，长老们都在往这边看', 'after', 6, { point: 0, eld: 1, cx: 380, cy: 120, z: 1.6 }],
  ['扫罗把那片布攥进手心', 'scrap', 6, { fist: 1, cx: 200, cy: 156, z: 1.7 }],
  ['撒母耳转回来，跟在他后面走', 'bow', 8, { b: 1, cx: 206, cy: 156, z: 1.45 }],
  ['把亚玛力王亚甲带到我这里来', 'agag', 5, { point: 1, cx: 130, cy: 146, z: 1.8 }],
  ['亚甲高高兴兴地走过来', 'agag', 7, { ax: 236, point: 0, cx: 236, cy: 150, z: 1.5 }],
  ['你的刀怎样使妇女丧了儿子', 'agag', 7, { cx: 160, cy: 142, z: 2 }],
  ['就在吉甲，在耶和华面前', 'rope', 7, { cx: 206, cy: 176, z: 1.7 }],
  ['天黑以前，两个人分了手', 'part', 9, { u: 1, cx: 200, cy: 136, z: 0.8 }],
  ['一直到死的日子，撒母耳没有', 'door', 6, { cx: 200, cy: 146, z: 1.2 }],
  ['拉玛的傍晚，有人赶着羊回家', 'door', 9, { herd: 1, cx: 190, cy: 164, z: 1.4 }],
  ['耶和华也后悔立扫罗', 'door', 6, { n: 1, herd: 1, cx: 200, cy: 60, z: 0.75 }],
  ['基比亚的家里，扫罗摊开手', 'home', 8, { hand: 1, cx: 190, cy: 158, z: 2.1 }],
  ['这时候，在伯利恒的山坡上', 'hill', 9, { cx: 220, cy: 146, z: 1.25 }],
]);

const sets = (K) => {
  const { g } = K, S = tall(bibleStage(K, LOOKS)), { poly, limb, box, oval, glow, fade, put, wash, lens, person, soldier, cam, ridge, flat, sky, tent, rock, bush, altar, dust, sheep, house, staff } = S;
  const dim = (a, c = '14,14,48') => { if (a > 0.01) box(-1800, -1200, 4200, 3000, `rgba(${c},${a})`); };
  /** 短刀，手在 (x, y)，刀尖朝 t */
  const sword = (x, y, t, k = 1) => put(x, y, k, () => { poly([[4, -3.4], [32, -2.6], [41, 0], [32, 2.6], [4, 3.4]], '#dfe4ea'); limb([[5, 0], [35, 0]], '#a9b2c0', 1); limb([[-7, 0], [3, 0]], '#6b4530', 4.4); limb([[4, -6], [4, 6]], '#d9a94c', 3); }, t);
  const spear = (x, y, t, h = 92) => put(x, y, 1, () => { limb([[0, 0], [h, 0]], '#8a5f3c', 2.8); poly([[h, -4], [h + 15, 0], [h, 4]], '#dfe4ea'); }, t);
  const shield = (x, y, k, rot = 0, sq = 1) => put(x, y, k, () => { oval(0, 0, 17, 17 * sq, '#7a3f2c'); oval(0, -1, 14, 14 * sq, '#c9763f'); oval(0, -1.4, 5, 5 * sq, '#e8b45c'); }, rot);
  const ox = (x, y, k, now, { face = 1, c = '#8a5a3c', d = '#6a422c', go = 0 } = {}) => put(x, y, k, () => { const leg = (us, q, o) => us.forEach((u, i) => { const w = go ? Math.sin(now * 4.4 + i * Math.PI + o) * 6 : 0; limb([[u, -26], [u + w * 0.4, -13], [u + w, -2]], q, 6.4); }); leg([-20, 17], d, 1); leg([-15, 22], c, 0); oval(0, -36, 30, 14, c); oval(17, -40, 14, 13, c); const hy = -46 + Math.sin(now * 1.2 + x) * 0.8; limb([[20, -40], [33, hy]], c, 13); oval(39, hy + 1, 9, 7, c, 0.35); oval(45, hy + 4, 4.4, 4.6, '#d8b79a'); limb([[33, hy - 6], [34, hy - 14], [40, hy - 17]], '#efe3c8', 3); oval(29, hy - 4, 5, 2.6, d, -0.3); limb([[-29, -40], [-34, -28], [-33, -14]], d, 2.6); }, 0, face);
  const smoke = (x, y, k, now, a = 0.5, c = '90,80,90') => { for (let n = 0; n < 7; n++) { const u = m1(now * 0.08 + n / 7); oval(x + Math.sin(u * 4 + n) * 8 * k + u * 22 * k, y - u * 90 * k, (6 + u * 15) * k, (5 + u * 11) * k, `rgba(${c},${a * Math.sin(Math.PI * u)})`); } };
  const ground = (c, c2, y = 224) => { flat(y, c); for (let n = 0; n < 46; n++) box(-700 + RN[n] * 1800, y + 8 + RN[n + 60] * 90, 16 + RN[n + 9] * 22, 2.4, c2, 1); };
  const room = (v) => { wash(['#6a4a3e', '#94694e', '#b0835c']); lens(v, 1, () => { box(-1600, 226, 3600, 900, '#6b4a3a'); for (let n = 0; n < 40; n++) box(-700 + RN[n] * 1700, -60 + RN[n + 40] * 260, 26, 4, 'rgba(70,44,34,.2)', 2); for (let n = -5; n < 9; n++) { box(n * 170 - 14, -400, 26, 630, '#7d5742'); box(n * 170 - 20, 40, 38, 10, '#64432f'); } box(-1600, 20, 3600, 16, '#5a3c2e'); poly([[-120, 232], [560, 232], [640, 300], [-200, 300]], '#7a2f4a'); limb([[-126, 236], [566, 236]], '#f0b451', 2.4); }); };
  /** 一片衣角，中心 (x, y) */
  const cloth = (x, y, k, rot = 0) => put(x, y, k, () => { poly([[-13, -9], [-4, -12], [3, -9], [12, -11], [14, 5], [8, 11], [0, 8], [-9, 11], [-15, 3]], ROBE); poly([[-9, 11], [0, 8], [-2, -10], [-13, -9], [-15, 3]], ROBE2); limb([[-15, 4], [-9, 11], [0, 8], [8, 11], [14, 5]], '#6f8fb0', 2.4); limb([[-13, -9], [-15, -13]], ROBE, 1.2); limb([[3, -9], [2, -14]], ROBE, 1.2); limb([[12, -11], [14, -15]], ROBE, 1.2); }, rot);
  /** 会叫的羊：b 在叫 */
  const baa = (x, y, k, now, f, b) => { sheep(x, y, k, now, '#f2ead9', f, b ? -0.35 : 0); if (b) { const hx = x + 24 * f * k, hy = y - 26 * k; for (let n = 0; n < 3; n++) { const a = (-0.5 + n * 0.45), q = 1 + 0.3 * Math.sin(now * 9); limb([[hx + Math.cos(a) * 5 * f * k, hy + Math.sin(a) * 5 * k], [hx + Math.cos(a) * 11 * q * f * k, hy + Math.sin(a) * 11 * q * k]], 'rgba(255,250,232,.9)', 1.8 * k); } } };
  const herd = (x0, x1, y, N, now, k = 0.8, loud = 0) => { for (let n = 0; n < N; n++) { const x = lerp(x0, x1, (n + RN[n] * 0.7) / N), yy = y + (n % 3) * 9, f = RN[n + 30] > 0.5 ? 1 : -1; if (n % 6 === 3) ox(x, yy + 2, k * 0.95, now + n, { face: f, c: ['#8a5a3c', '#a87a50', '#6a4a40'][n % 3] }); else if (loud) baa(x, yy, k, now, f, Math.sin(now * 2.2 + n * 2.7) > 0.3); else sheep(x, yy, k, now, n % 4 ? '#f2ead9' : '#ddcdb0', f, n % 2 ? 0.8 : 0); } };

  /** 扫罗的屋子 */
  function hall({ now, p }) { const v = cam(p, now); room(v); lens(v, 1, () => { const br = Math.sin(now * 1.2) * 0.6, st = p.stand; box(72, 206, 58, 34, '#8a5a3a', 3); box(72, 148, 10, 92, '#a8743f', 2); for (const [x, w] of [[14, 'servant'], [-30, 'abner']]) { person(w, x, 242, { face: 1, breath: br }); spear(x + 12, 243, -Math.PI / 2, 116); }
    person('saul', lerp(104, 142, st), lerp(240, 243, st), { sit: 1 - st, seat: 34, face: 1, breath: br, lean: 0.08, h1: st > 0.5 ? [28, -66] : null }); const u = p.point; person('samuel', 262, 244, { face: -1, breath: br, h1: [lerp(15, 27, u), lerp(-58, -84, u)], h2: [-4, -44] }); limb([[272, 246], [270, 158]], '#8a5a34', 3.4); oval(270, 199, 4, 4, '#a56d47'); if (u > 0.5) glow(262, 150, 90, 0.18, '255,240,200'); }); }
  /** 很久以前：出埃及的路上，有人拦着 */
  function old({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [330, 160, 16], hills: ['#8a5468', '#6a4058'], y: 200 }); lens(v, 1, () => { ground('#a8765a', 'rgba(80,46,50,.3)', 216); const u = p.u; for (let n = 0; n < 26; n++) soldier(330 + RN[n] * 300, 219 + RN[n + 9] * 14, 1.15, '#4a2f3c', '#33222c');
    const st = u < 0.93 ? now * 3.4 : null; [['elder', 0, 1], ['woman', -40, 1], ['child', -66, 0.6], ['man', -98, 1], ['woman2', -140, 1], ['child', -166, 0.62], ['servant', -200, 1]].forEach(([w, d, k], n) => person(w, lerp(40, 196, u) + d, 244 + (n % 2) * 5, { k, step: st === null ? null : st + n, lean: w === 'elder' ? 0.22 : 0.08, h1: w === 'elder' ? [16, -52] : null })); limb([[lerp(40, 196, u) + 17, 244], [lerp(40, 196, u) + 15, 176]], '#8a5a34', 3); S.donkey(lerp(40, 196, u) - 250, 246, 1, now, { load: 1, go: st === null ? 0 : 1 });
    for (const [x, w] of [[300, 'thug'], [346, 'thug'], [392, 'thug']]) { person(w, x, 246, { face: -1, h1: [22, -62], lean: 0.06 }); spear(x - 22, 246, -Math.PI / 2 - 0.12, 118); } dust(246, now, 0.16, '230,170,130'); }); }
  /** 南边旷野，亚玛力人的帐篷与牲口。只远远看 */
  function desert({ now, p }) { const v = cam(p, now); sky('noon', v, now, { sun: [90, 24, 15], hills: ['#c4a888', '#b08f6c'], y: 196 }); lens(v, 1, () => { ground('#d6b683', 'rgba(150,110,70,.3)', 210); for (const [x, y, k] of [[-190, 214, 0.6], [-60, 216, 0.66], [90, 214, 0.7], [250, 216, 0.74], [400, 214, 0.66], [540, 216, 0.7], [690, 214, 0.6]]) tent(x, y, k, 0, '#4a3a40', '#352a32'); S.palm(330, 224, 0.8, now); S.palm(-130, 226, 0.7, now); smoke(150, 206, 0.7, now, 0.35);
    for (const [x, y, w, k, f] of [[140, 240, 'woman2', 0.6, 1], [164, 241, 'child', 0.4, -1], [224, 238, 'man', 0.6, -1], [60, 242, 'elder', 0.6, 1], [300, 242, 'woman', 0.6, -1]]) person(w, x, y, { k, face: f, breath: Math.sin(now * 1.2 + x) * 0.5 }); S.camel(420, 250, 0.7, now, { face: -1 }); S.camel(490, 246, 0.64, now); S.donkey(-10, 252, 0.7, now); ox(-80, 254, 0.66, now); for (let n = 0; n < 9; n++) sheep(190 + n * 24, 262 + (n % 3) * 6, 0.55, now, '#f2ead9', n % 2 ? 1 : -1, n % 2); }); }
  /** 点兵，进山谷 */
  function muster({ now, p }) { const v = cam(p, now); sky('dawn', v, now, { sun: [320, 140, 15], hills: ['#a88a98', '#8c7284'], y: 200 }); lens(v, 1, () => { ground('#b8946c', 'rgba(110,76,56,.3)', 206); for (let r = 0; r < 5; r++) for (let n = 0; n < 34; n++) { const k = 0.7 + r * 0.13; soldier(-420 + n * 34 * (0.9 + r * 0.04) + r * 9 + p.u * 26, 210 + r * 9 - Math.abs(Math.sin(now * 4 + n * 0.3)) * 1.2, k, ISR[(n + r * 2) % 5], '#8f5c3c'); } for (const x of [-120, 90, 300, 470]) S.banner(x, 216, 70, x === 300 ? '#c9983c' : '#7a2f4a', now + x, 1); rock(110, 268, 1.5); person('saul', 110, 236, { face: 1, h1: [30, -76], breath: Math.sin(now * 1.3) * 0.5 }); person('abner', 62, 262, { face: 1, breath: Math.sin(now * 1.1) * 0.5 }); }); }
  /** 基尼人收帐篷走 */
  function kenites({ now, p, B }) { const v = cam(p, now); sky('dusk', v, now, { sun: [60, 160, 15], hills: ['#8a5468', '#6a4058'], y: 200 }); lens(v, 1, () => { ground('#b08262', 'rgba(80,46,50,.3)', 214); for (const x of [-250, -390]) tent(x, 218, 0.7); const u = p.go, w = p.wave, br = Math.sin(now * 1.3) * 0.5;
    if (B.p.go < 0.5) { tent(20, 220, 0.86); person('soldier', 222, 244, { face: -1, breath: br, h1: [lerp(8, 32, w), lerp(-40, -72, w)] }); person('jethro', 150, 244, { face: 1, breath: br, h1: [18, -56] }); person('woman', 108, 243, { face: 1, breath: br }); person('child', 84, 244, { k: 0.6, face: 1 }); }
    else { const x = lerp(60, 250, u), st = now * 3.6; poly([[-40, 226], [20, 214], [70, 226]], '#4a3a40'); limb([[-30, 226], [56, 220]], '#b98d5a', 3); S.camel(x + 110, 246, 1, now, { load: 1, go: 1 }); person('jethro', x + 40, 248, { step: st, h1: [16, -56] }); staff(x + 57, 248, 78, 1); S.donkey(x - 24, 248, 1, now, { load: 1, go: 1 }); person('woman', x - 74, 247, { step: st + 1 }); person('child', x - 100, 248, { k: 0.6, step: st * 1.5 }); person('man2', x - 140, 247, { step: st + 2 }); for (let n = 0; n < 5; n++) sheep(x - 190 - n * 30, 250, 0.8, now + n, '#e2d2be'); } dust(246, now, 0.12, '230,170,130'); }); }
  /** 仗打过以后：空了的城门，倒下的矛 */
  function war({ now, p }) { const v = cam(p, now); sky('fire', v, now, { sun: [90, 120, 17], hills: ['#7a3a38', '#5c2c34'], y: 196 }); lens(v, 1, () => { ground('#7f5146', 'rgba(50,24,34,.35)', 210); for (let n = 0; n < 9; n++) box(214 + n * 34, 176 - RN[n] * 34, 30, 60, n % 2 ? '#5d3c3c' : '#694644'); box(150, 176, 420, 48, '#74504a'); box(286, 160, 66, 64, '#7f5a50'); box(300, 176, 38, 48, '#1f141c'); for (let n = 0; n < 20; n++) box(152 + n * 21, 170, 12, 8, '#74504a'); smoke(230, 170, 1.7, now, 0.6, '40,28,36'); smoke(430, 172, 2, now + 5, 0.6, '40,28,36');
    for (let n = 0; n < 6; n++) { const x = 60 + n * 62, y = 238 + (n % 3) * 9; spear(x, y, -0.08 + (n % 2) * 0.16, 70); if (n % 2) shield(x + 30, y + 6, 0.9, 0, 0.34); } spear(178, 250, -1.05, 66); for (let n = 0; n < 22; n++) soldier(lerp(-420, -120, p.u) + RN[n] * 230, 218 + RN[n + 9] * 12, 1, '#4a2f38', '#33222c'); dust(236, now, 0.14, '220,130,100'); }); }
  /** 山谷里的战利品 */
  function spoil({ s, now, p, B }) { const v = cam(p, now); sky('dusk', v, now, { sun: [70, 160, 15], hills: ['#8a5468', '#6a4058'], y: 200 }); lens(v, 1, () => { ground('#a8806a', 'rgba(80,46,50,.3)', 212); poly([[500, 214], [760, 120], [1900, 90], [1900, 300], [500, 300]], '#8d6656'); herd(300, 760, 220, 22, now, 0.62); herd(330, 700, 246, 11, now + 3, 0.95); const br = Math.sin(now * 1.3) * 0.5, k = p.king;
    for (let n = 0; n < 16; n++) soldier(-300 + RN[n] * 260, 218 + RN[n + 9] * 6, 1, ISR[n % 5], '#8f5c3c'); person('saul', 208, 246, { face: p.pick > 0.5 ? 1 : -1, breath: br, h1: p.pick > 0.02 ? [lerp(8, 24, p.pick), lerp(-40, -58, p.pick)] : null }); const ax = lerp(20, 128, k), st = k < 0.96 ? now * 4 : null; person('soldier', ax - 46, 246, { step: st, h1: [26, -48] }); person('agag', ax, 247, { step: st, breath: br, h1: [13, -46], h2: [10, -44], nod: 0.1 }); limb([[ax + 9, 199], [ax + 16, 203]], '#d9b888', 4); limb([[ax - 20, 199], [ax + 9, 201]], '#d9b888', 2); if (p.pick > 0.2) { person('man', 252, 250, { face: 1, breath: br, lean: 0.3, h1: [32, -30] }); } if (B.p.pick > 0.5) baa(lerp(300, 306, p.pick), 252, 1.1, now, B.p.bleat > 0.5 ? 1 : -1, B.p.bleat > 0.5 && Math.sin(now * 2.4) > -0.2); else sheep(300, 252, 1.1, now, '#f2ead9', -1); }); }
  /** 撒母耳的屋子，一整夜 */
  function vigil({ s, now, p, B }) { const v = cam(p, now), d = p.day; wash(['#2c2a48', '#3f3a58', '#4f4560']); lens(v, 1, () => { box(-1600, 226, 3600, 900, '#3a3148'); for (let n = 0; n < 40; n++) box(-700 + RN[n] * 1700, -60 + RN[n + 40] * 260, 26, 4, 'rgba(20,16,36,.25)', 2); box(286, 84, 62, 70, '#1a2350', 3); fade(d, () => { box(286, 84, 62, 70, '#f3cfa0', 3); }); for (let n = 0; n < 7; n++) oval(292 + RN[n] * 50, 90 + RN[n + 5] * 56, 1.1, 1.1, `rgba(240,236,255,${1 - d})`); limb([[284, 156], [350, 156]], '#6a5a6a', 5); limb([[286, 84], [348, 84], [348, 154], [286, 154], [286, 84]], '#6a5a6a', 4); if (d > 0.02) poly([[288, 156], [346, 156], [250, 300], [120, 300]], `rgba(255,220,170,${0.2 * d})`);
    box(96, 232, 190, 8, '#6f5a6f', 3); box(90, 176, 30, 5, '#5a4636'); S.oil(105, 176, 1, now, 1 - ramp(d, 0.3, 0.8)); glow(130, 170, 200, 0.4 * (1 - d), '255,190,110'); S.above(196, 226, p.light, now); const u = p.up; person('samuel', 196, 236, { sit: 1, seat: 13, legs: 'cross', face: 1, lean: 0.12 + 0.12 * Math.sin(now * 0.9) * u, nod: lerp(-0.12, 0.35, u) , breath: Math.sin(now * 1.4) * 0.8, h1: [lerp(16, 24, u), lerp(-26, -74, u * (1 - 0.6 * d))], h2: [lerp(13, 20, u), lerp(-24, -70, u * (1 - 0.6 * d))] }); box(-1600, -1000, 3600, 2400, `rgba(16,14,44,${0.24 * (1 - d) * (1 - 0.5 * p.light)})`); }); }
  /** 从前：油倒在年轻的扫罗头上 */
  function oilSet({ now, p }) { const v = cam(p, now); sky('dawn', v, now, { sun: [120, 140, 15], hills: ['#a88a98', '#8c7284'], y: 204 }); lens(v, 1, () => { ground('#b8946c', 'rgba(110,76,56,.3)', 216); const br = Math.sin(now * 1.2) * 0.5; person('saulyoung', 232, 246, { sit: 1, seat: 13, legs: 'cross', face: -1, nod: 0.35, breath: br }); person('samuel', 168, 244, { face: 1, breath: br, h1: [38, -88], h2: [30, -84] }); put(209, 152, 1, () => { oval(0, 0, 7, 10, '#c2713f'); box(-3, -16, 6, 9, '#a85c30', 1); }, 1.9); for (let n = 0; n < 6; n++) { const u = m1(now * 0.8 + n / 6); oval(222 + u * 3, 157 + u * 22, 2, 3.4, `rgba(247,200,90,${1 - u * 0.4})`); } glow(228, 176, 46, 0.22, '255,220,130'); }); }
  /** 路上问人 */
  function road({ now, p }) { const v = cam(p, now); sky('day', v, now, { sun: [70, 40, 14], hills: ['#a9b0a0', '#97a082'], y: 200 }); lens(v, 0.6, () => { poly([[330, 230], [440, 150], [560, 128], [720, 150], [900, 230]], '#8f9270'); const a = p.stone; if (a > 0.02) { box(500, 134 - 34 * a, 13, 38 * a, '#efe3c4', 2); box(496, 134, 21, 6, '#cbb890', 1); glow(506, 112, 34, 0.5 * a); } }); lens(v, 1, () => { ground('#c9ae7c', 'rgba(120,92,60,.28)', 216); poly([[-1500, 236], [1900, 236], [1900, 258], [-1500, 258]], '#ddc596'); for (const x of [-60, 90, 420]) bush(x, 226, 0.9, '#73854f'); const u = p.u, x = lerp(0, 176, u), st = u < 0.95 ? now * 4 : null, br = Math.sin(now * 1.2) * 0.5; person('samuel', x, 250, { step: st, breath: br, h1: [16, -56] }); staff(x + 17, 250, 82); person('man2', 252, 250, { face: -1, breath: br, h1: null, h2: u > 0.6 ? [-28, -66] : null }); S.donkey(330, 250, 1, now, { load: 1, face: -1 }); }); }
  /** 吉甲。左边是路，中间两个人，右边是坛和坡，坡后面是牲口 */
  function gil({ s, now, p, B }) {
    const v = cam(p, now), d = p.dusk; sky('day', v, now, { sun: [96, 34, 14], hills: ['#a9b0a0', '#97a082'], y: 204 }); if (d > 0.01) fade(Math.min(1, d * 3.4), () => sky('dusk', v, now, { sun: [96, 160, 15], hills: ['#8a5468', '#6a4058'], y: 204 }));
    lens(v, 1, () => {
      const G = d > 0.4 ? ['#b08464', '#96705a'] : ['#c9ae7c', '#b59a68'], br = Math.sin(now * 1.3) * 0.5; poly([[230, 230], [330, 190], [440, 166], [620, 158], [1900, 150], [1900, 300], [230, 300]], G[1]);
      if (p.herd > 0.05) { fade(ramp(p.herd, 0, 0.6), () => herd(420, 780, 170, 16, now, 0.6)); }
      if (p.eld > 0.02) { const E = [['elder', 356], ['man2', 388], ['reuben', 418], ['elder', 450], ['brother', 482]]; E.forEach(([w, x], n) => person(w, x + (1 - p.eld) * 160, 186 - n * 3, { k: 0.74, face: -1, breath: Math.sin(now + n) * 0.5, h1: w === 'elder' ? [16, -52] : null, step: p.eld < 0.96 ? now * 4 + n : null })); }
      ground(G[0], 'rgba(110,76,56,.28)', 222); altar(330, 246, 1.25, now, 0); for (const y of [200, 196, 192]) limb([[308 + (y % 5), y], [352 - (y % 3) * 3, y - 2]], y === 196 ? '#7a5236' : '#94663f', 5); person('servant', 398, 247, { face: -1, k: 0.96, breath: br }); sheep(436, 250, 1.1, now, '#efe4cc', -1); limb([[424, 230], [392, 206]], '#d9b888', 1.8);
      // 撒母耳
      const vm = Math.abs(p.vx - B.p.vx) > 2, vf = p.vf < 0 ? -1 : 1, pt = p.point; person('samuel', p.vx, 246, { face: vf, step: vm ? now * 4 : null, breath: br, nod: -0.05 + 0.22 * p.tilt, lean: 0.05 + p.tilt * 0.08, h1: pt > 0.02 ? [lerp(15, 33, pt), lerp(-56, -76, pt)] : [15, -56], h2: p.tilt > 0.02 ? [lerp(-4, 5, p.tilt), lerp(-42, -90, p.tilt)] : [-12, -49] }); limb([[p.vx - 13 * vf, 248], [p.vx - 11 * vf, 162]], '#8a5a34', 3.4);
      // 扫罗
      const sm = Math.abs(p.sx - B.p.sx) > 2, sf = p.sf < 0 ? -1 : 1, o = p.open, c = p.count, q = p.plead; person('saul', p.sx, 248, { face: sf, step: sm ? now * 5 : null, breath: br, nod: q * 0.25, lean: 0.03 + q * 0.16, h1: q > 0.02 ? [lerp(8, 31, q), lerp(-40, -58, q)] : o > 0.02 ? [lerp(8, 33, o), lerp(-40, -72, o)] : c > 0.02 ? [lerp(8, 24, c), lerp(-40, -64 - Math.sin(now * 2.6) * 3, c)] : null, h2: q > 0.02 ? [lerp(-5, 26, q), lerp(-40, -50, q)] : o > 0.02 ? [lerp(-5, -31, o), lerp(-40, -70, o)] : c > 0.02 ? [lerp(-5, -30, c), lerp(-40, -62, c)] : null });
      if (B.p.scrap) cloth(p.sx + 7 * sf, 204, 0.62, 0.2);
      if (p.lamb > 0.01) { const L = p.lamb, lx = lerp(300, (p.vx + p.sx) / 2 + 4, L), ly = 250 - (L < 0.97 ? Math.abs(Math.sin(now * 9)) * 7 : 0); baa(lx, ly, 0.62, now, -1, L > 0.97 && Math.sin(now * 2.2) > 0.2); }
    });
  }
  /** 坡后面：先是一只，再是一大片 */
  function slope({ now, p }) { const v = cam(p, now); sky('day', v, now, { sun: [120, 34, 14], hills: ['#a9b0a0', '#97a082'], y: 180 }); lens(v, 1, () => { poly([[-1500, 240], [0, 220], [200, 200], [420, 180], [700, 176], [1900, 180], [1900, 900], [-1500, 900]], '#b9a26c'); const a = p.all; if (a > 0.02) { fade(ramp(a, 0, 0.5), () => { herd(150, 760, 196, 20, now, 0.7, 1); herd(20, 800, 232, 15, now + 4, 1, 1); }); } for (let n = 0; n < 30; n++) limb([[-300 + RN[n] * 1300, 262 + RN[n + 9] * 60], [-297 + RN[n] * 1300, 254 + RN[n + 9] * 60]], '#8a8a4c', 2.4); baa(306, 214, 1.35, now, -1, Math.sin(now * 2.4) > -0.1); }); }
  /** 从前：行李堆里 */
  function bags({ s, now, p }) { const v = cam(p, now); sky('noon', v, now, { sun: [330, 26, 14], hills: ['#c4a888', '#b08f6c'], y: 204 }); lens(v, 1, () => { ground('#cdb07e', 'rgba(120,92,60,.28)', 218); const u = ramp(p.out, 0.35, 1), br = Math.sin(now * 1.3) * 0.5; for (let n = 0; n < 24; n++) soldier(-330 + RN[n] * 330, 222 + RN[n + 9] * 6, 1, ISR[n % 5], '#8f5c3c'); const pack = (x, y, w, h, c) => { box(x - w / 2, y - h, w, h, c, 8); limb([[x - w / 2 + 2, y - h * 0.5], [x + w / 2 - 2, y - h * 0.5]], '#d9b888', 2.4); limb([[x, y - h], [x, y]], '#d9b888', 2.4); }; pack(286, 230, 62, 50, '#8a6a4a'); pack(340, 236, 60, 72, '#7a4a3a'); pack(236, 228, 48, 38, '#6a7a70');
    person('saulyoung', 250, lerp(250, 240, u), { keep: 1, sit: 1 - u, seat: 8, face: -1, nod: 0.4 * (1 - u), breath: br, h1: [lerp(17, 32, u), lerp(-24, -62, u)] }); pack(216, 252, 58, 34, '#a07a50'); pack(276, 256, 66, 40, '#94603d'); pack(332, 256, 50, 32, '#c09a62'); S.jar(374, 254, 1); person('man', 158, 248, { face: 1, breath: br, lean: 0.16, h1: [lerp(24, 37, u), lerp(-50, -58, u)] }); person('servant', 112, 247, { face: 1, breath: br, h1: [28, -66] }); }); }
  /** 近看：手抓住外袍的角，撕开 */
  function robe({ s, now, p, B }) { const v = cam(p, now), u = p.u, t = B.p.u > 0.9 ? ramp(s, 0.15, 0.7) : 0, pull = cl(u / 0.3); wash(['#c98a5a', '#dba76a', '#b08464']); lens(v, 1, () => { flat(262, '#a07656'); const sw = Math.sin(now * 1.6) * 2, X = -t * 34;
      // 外袍：从左上垂下来，被往右扯
      g.beginPath(); g.moveTo(-260 + X, -200); g.lineTo(120 + X, -200); g.bezierCurveTo(134 + X, -40, 130 + X, 60, lerp(150, 176, pull) + X, 128); g.lineTo(lerp(176, t > 0.02 ? 176 : 232, pull) + X, lerp(214, 162, pull)); g.quadraticCurveTo(120 + X, 240 + sw, 60 + X, 236 + sw); g.lineTo(-260 + X, 246); g.closePath(); g.fillStyle = ROBE; g.fill();
      for (let n = 0; n < 6; n++) { const x = -190 + n * 52 + X; g.beginPath(); g.moveTo(x, -200); g.bezierCurveTo(x + 6, 0, x + 4, 100, x + 14 + pull * n * 6, 226 - pull * n * 6); g.strokeStyle = ROBE2; g.lineWidth = 7; g.stroke(); }
      if (t < 0.02) { limb([[60 + X, 236 + sw], [120, 236 + sw], [lerp(176, 232, pull), lerp(214, 164, pull)]], '#6f8fb0', 7); poly([[lerp(150, 176, pull), 128], [lerp(176, 232, pull), lerp(214, 146, pull)], [lerp(176, 232, pull), lerp(214, 168, pull)], [120, 214]], ROBE); }
      else { limb([[60 + X, 236 + sw], [116 + X, 236 + sw], [146 + X, 208]], '#6f8fb0', 7); const e = [[176, 128], [166, 142], [178, 152], [160, 168], [170, 180], [150, 196], [158, 206]].map(([x, y]) => [x + X, y]); poly([...e, [100 + X, 210], [120 + X, 128]], ROBE); limb(e, '#fffaf0', 2); for (let n = 0; n < 6; n++) limb([[e[n][0], e[n][1]], [e[n][0] + 12 + Math.sin(now * 3 + n) * 3, e[n][1] + 4]], '#fffaf0', 1.3); }
      const hx = lerp(320, 238, pull) + t * 44, hy = lerp(190, 156, pull) - t * 4; if (t >= 0.02) { cloth(hx - 14, hy + 6, 2.3, -0.3); for (let n = 0; n < 9; n++) { const q = cl((s - 0.2) * 0.6 - n * 0.02); oval(190 + n * 5 + q * 20, 150 + (n % 4) * 9 + q * q * 90, 1.8, 1.2, `rgba(255,250,236,${1 - q})`); } }
      limb([[hx + 260, hy + 40], [hx + 96, hy + 14]], '#7a2f4a', 58); limb([[hx + 78, hy - 14], [hx + 72, hy + 38]], '#f4cf7d', 7); limb([[hx + 70, hy + 11], [hx + 24, hy + 4]], '#9a623f', 32); oval(hx + 12, hy + 2, 22, 19, '#9a623f'); for (let n = 0; n < 4; n++) limb([[hx + 8 - n, hy - 13 + n * 9], [hx - 14 - (n === 1 || n === 2 ? 4 : 0), hy - 11 + n * 8.4]], n % 2 ? '#935c3a' : '#9a623f', 10); limb([[hx + 14, hy - 12], [hx - 4, hy - 20]], '#8a5535', 10); }); }
  /** 近看：手心里的那片布 */
  function scrap({ now, p }) { const v = cam(p, now), f = p.fist; wash(['#6a3348', '#5c2137', '#4a1c30']); lens(v, 1, () => { for (let n = 0; n < 8; n++) limb([[-260 + n * 120, -300], [-240 + n * 116, 500]], 'rgba(30,8,22,.22)', 9); box(-1600, 34, 3600, 26, '#f0b451'); limb([[-1600, 47], [1900, 47]], '#c98a35', 3); const y = 168 + Math.sin(now * 1.1) * 1.5; limb([[420, y + 90], [290, y + 34]], '#7a2f4a', 66); limb([[300, y + 4], [276, y + 60]], '#f4cf7d', 8); limb([[276, y + 28], [236, y + 14]], '#9a623f', 38); oval(204, y + 8, 46, 27, '#9a623f', 0.12);
      const F = (n) => { const bx = 176 - n * 3, by = y - 8 + n * 12; limb([[bx, by], [lerp(bx - 42 + n * 4, bx + 16, f), lerp(by - 8 + n * 2, by - 8, f)]], n % 2 ? '#935c3a' : '#9a623f', 13); }; if (f < 0.5) for (let n = 0; n < 4; n++) F(n); cloth(196, y - 2, lerp(2.7, 1.5, f), -0.1 + Math.sin(now * 1.3) * 0.03); if (f >= 0.5) { oval(202, y + 2, 34, 24, '#9a623f'); for (let n = 0; n < 4; n++) F(n); cloth(160, y + 24, 0.9, 0.8); limb([[228, y - 12], [184, y - 16]], '#8a5535', 13); } else limb([[222, y - 12], [206, y - 34]], '#8a5535', 13); }); }
  /** 下拜 */
  function bow({ s, now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [330, 160, 15], hills: ['#8a5468', '#6a4058'], y: 204 }); lens(v, 1, () => { ground('#b08464', 'rgba(110,76,56,.28)', 216); altar(326, 246, 1.25, now, 0); S.above(326, 210, 0.35, now); const b = p.b, w = ramp(b, 0, 0.55), k = ramp(b, 0.6, 1), br = Math.sin(now * 1.2) * 0.5; person('saul', lerp(150, 238, w), 248, { sit: k, seat: 13, legs: 'cross', lean: k * 1.05, nod: k * 0.3, step: w < 0.97 ? now * 4 : null, breath: br, h1: k > 0.3 ? [lerp(16, 48, k), lerp(-30, -4, k)] : null, h2: k > 0.3 ? [lerp(12, 42, k), lerp(-28, -3, k)] : null }); person('samuel', lerp(70, 142, w), 247, { step: w < 0.97 ? now * 4 : null, breath: br, h1: [15, -56] }); staff(lerp(70, 142, w) + 16, 248, 84); for (const [x, q] of [[-10, 'elder'], [-50, 'man2'], [-92, 'reuben'], [-134, 'elder']]) person(q, x, 246, { breath: br, face: 1 }); }); }
  /** 亚甲走过来 */
  function agagSet({ now, p, B }) { const v = cam(p, now); sky('dusk', v, now, { sun: [60, 162, 15], hills: ['#7a4a60', '#5f3850'], y: 204 }); lens(v, 1, () => { ground('#a0745c', 'rgba(80,46,50,.3)', 216); for (let n = 0; n < 14; n++) soldier(340 + RN[n] * 300, 219 + RN[n + 9] * 5, 1, ISR[n % 5], '#8f5c3c'); const br = Math.sin(now * 1.3) * 0.5, m = Math.abs(p.ax - B.p.ax) > 2, u = p.point; person('servant', 74, 246, { face: 1, breath: br }); person('samuel', 126, 247, { face: 1, breath: br, h1: [lerp(15, 32, u), lerp(-56, -74, u)] }); if (p.ax < 425) { person('soldier', p.ax + 54, 247, { face: -1, step: m ? now * 4.4 : null, breath: br }); person('agag', p.ax, 248, { face: -1, step: m ? now * 4.4 : null, breath: br, lean: -0.06, h1: [25, -62], h2: [-22, -56] }); } }); }
  /** 事后：地上一截绳子，一条头巾 */
  function rope({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [330, 170, 15], hills: ['#5f3850', '#4a2c42'], y: 196 }); lens(v, 1, () => { ground('#6f4c50', 'rgba(40,20,40,.35)', 208); altar(70, 228, 0.9, now, 0); g.beginPath(); g.moveTo(150, 240); g.bezierCurveTo(176, 222, 196, 252, 218, 240); g.bezierCurveTo(240, 226, 206, 222, 200, 236); g.bezierCurveTo(196, 252, 250, 256, 272, 240); g.strokeStyle = '#d9b888'; g.lineWidth = 4.4; g.lineCap = 'round'; g.stroke(); oval(246, 224, 19, 7, '#b57f30'); oval(242, 220, 14, 5.4, '#d99a3c'); poly([[260, 224], [286, 230], [274, 236], [256, 230]], '#c98a34'); dust(236, now, 0.1, '220,150,130'); }); }
  /** 岔路口，各走各的 */
  function part({ now, p }) { const v = cam(p, now), u = p.u; sky('dusk', v, now, { sun: [200, 176, 17], hills: ['#8a5468', '#6a4058'], y: 204 }); lens(v, 1, () => { ground('#94685a', 'rgba(80,46,50,.3)', 212); poly([[-1500, 222], [150, 236], [250, 236], [1900, 222], [1900, 240], [250, 254], [150, 254], [-1500, 240]], '#c79a78'); for (const x of [-190, 40, 360, 560]) bush(x, 218, 0.9, '#5a4a50'); rock(200, 236, 0.9, '#8d6a62', '#6f504e'); person('samuel', lerp(176, 20, u), 246, { face: -1, step: now * 3.4, lean: 0.12, nod: 0.1, h1: [16, -56] }); staff(lerp(176, 20, u) - 17, 246, 82); person('saul', lerp(226, 376, u), 246, { face: 1, step: now * 3.6, nod: 0.25 }); }); }
  /** 拉玛：撒母耳的门口，有人赶羊回家 */
  function door({ now, p }) { const v = cam(p, now), n = p.n; sky('dusk', v, now, { sun: [90, 170, 15], hills: ['#7a4a60', '#5f3850'], y: 204 }); if (n > 0.01) fade(n, () => sky('night', v, now, { hills: ['#2f3160', '#282a52'], y: 204 })); lens(v, 1, () => { ground(n > 0.5 ? '#4d4660' : '#94685a', 'rgba(60,36,50,.3)', 214); for (const [x, k] of [[-180, 1.1], [470, 1.1], [580, 1.3]]) house(x, 224, k, 1, '#a0806f', '#83665c'); box(210, 74, 180, 160, '#b8947a'); box(334, 74, 56, 160, '#9a7864'); box(202, 64, 196, 14, '#8a6a58', 2); box(246, 122, 52, 112, '#ffcf82', 4); box(320, 116, 24, 26, '#ffcf82', 2); glow(272, 190, 110, 0.4); const br = Math.sin(now * 1.1) * 0.6; person('samuel', 270, 238, { face: -1, breath: br, nod: 0.18, h1: [15, -56] }); limb([[254, 240], [255, 156]], '#8a5a34', 3.4);
    if (p.herd > 0.02) { const x = lerp(-210, 40, p.herd); for (let k = 0; k < 6; k++) baa(x + 40 + k * 27 - (k % 2) * 6, 254 + (k % 3) * 4, 0.82, now + k, 1, k === 5 && p.herd > 0.6 && Math.sin(now * 2.2) > 0.1); person('servant', x - 4, 252, { step: p.herd < 0.97 ? now * 3.6 : null, h1: [20, -58] }); staff(x + 17, 252, 84, 1); } box(-1600, -1000, 3600, 2600, `rgba(16,14,48,${0.32 * n})`); if (n > 0.02) glow(272, 190, 130, 0.5 * n); }); }
  /** 扫罗的家，夜里一个人 */
  function home({ now, p }) { const v = cam(p, now); room(v); lens(v, 1, () => { const h = p.hand; box(-1600, -1000, 3600, 2600, 'rgba(24,14,40,.5)'); box(142, 206, 58, 34, '#6d4630', 3); box(142, 148, 10, 92, '#86592f', 2); box(262, 200, 40, 6, '#5a3c2e', 2); limb([[270, 206], [268, 240]], '#5a3c2e', 4); limb([[294, 206], [296, 240]], '#5a3c2e', 4); S.oil(280, 200, 1, now); glow(230, 180, 170, 0.45, '255,190,110'); person('saul', 174, 240, { keep: 1, sit: 1, seat: 34, face: 1, nod: 0.38, lean: 0.14, breath: Math.sin(now * 1.1) * 0.7, h1: [31, -56], h2: [26, -52] }); cloth(208, 180, 0.72 * Math.max(0.3, h), -0.1); }); }
  /** 伯利恒的山坡，最小的儿子 */
  function hill({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [96, 168, 17], hills: ['#8a5468', '#6a4058'], y: 206 }); lens(v, 0.6, () => { for (const [x, k] of [[-40, 0.5], [-4, 0.42], [30, 0.54], [64, 0.42]]) house(x, 200, k, 1, '#a0806f', '#83665c'); }); lens(v, 1, () => { poly([[-1500, 300], [-1500, 236], [0, 232], [150, 226], [260, 206], [360, 200], [520, 212], [1900, 226], [1900, 900], [-1500, 900]], '#7a7a50'); for (let n = 0; n < 40; n++) limb([[-400 + RN[n] * 1200, 246 + RN[n + 9] * 60], [-397 + RN[n] * 1200, 239 + RN[n + 9] * 60]], '#8f8f5c', 2.2); rock(318, 214, 1.1, '#8d7a6a', '#6f5f56'); person('davidboy', 316, 204, { sit: 1, seat: 8, face: -1, breath: Math.sin(now * 1.2) * 0.6, h1: [22, -40] }); staff(293, 214, 78, 1); for (const [x, y, f, q] of [[120, 246, 1, 1], [170, 240, -1, 0.9], [216, 236, 1, 0], [250, 244, -1, 1], [376, 226, 1, 1], [420, 232, -1, 0], [60, 254, 1, 1], [300, 258, 1, 0.6]]) sheep(x, y, 0.95, now, '#f2ead9', f, q); }); }
  return { hall, old, desert, muster, kenites, war, spoil, vigil, oil: oilSet, road, gil, gilMid: gil, gilAltar: gil, after: gil, slope, bags, robe, scrap, bow, agag: agagSet, rope, part, door, home, hill };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
