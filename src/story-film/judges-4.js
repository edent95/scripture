// 《士师记》第 4 章，「讲成故事」的写法：巴拉不敢一个人去，底波拉说荣耀会归一个女人；他以为是她，结果是路边帐篷里的雅亿。
// 帐篷里那一下不画，画面停在帐篷外。打仗只画乱掉的战车、河水、倒下的矛。演员与布景在 bible-stage.js；p 里的 cx、cy、z 是镜头。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { bibleStage } from './bible-stage.js';
import { beards } from './samson-stage.js';
import { RN, chain } from './people.js';

const SIS = { skin: '#a0653f', hair: '#17131a', top: '#5b3a72', edge: '#e0b060', cloth: '#5b3a72', shade: '#432a56', sash: '#c98a3a', beard: '#17131a', armour: 1 };
const LOOKS = {
  sisera: { ...SIS, turban: '#c9973f' }, siserabare: SIS,
};
const TROOP = ['man', 'servant', 'brother2', 'sailor2', 'brother', 'joshua', 'man2', 'reuben'];
const mod = (x, m) => ((x % m) + m) % m;

const PALM = { cx: 205, cy: 150, z: 1, come: 0, dt: 0, bt: 0, nod: 0, up: 0, go: 0, crowd: 1 };
const TENT = { cx: 200, cy: 150, z: 1, sis: 0, jx: 118, jin: 0, reach: 0, peg: 1, bar: -1, dip: 0 };
const TOP = { cx: 200, cy: 150, z: 1, say: 0, go: 0 };
const INN = { cx: 200, cy: 160, z: 1.2, cov: 0, up: 0, milk: 0, jx: 262 };
const START = {
  graveyard: { cx: 200, cy: 150, z: 1.1 }, valley: { cx: 200, cy: 150, z: 1, u: 0 }, valleyFar: { cx: 200, cy: 140, z: 1, u: 0 }, valleyLate: { cx: 330, cy: 130, z: 1.3, u: 1 }, wheels: { cx: 150, cy: 175, z: 1.2 }, host: { cx: 200, cy: 140, z: 0.8, go: 0 }, hostGo: { cx: 250, cy: 160, z: 1.2, go: 1 }, cry: { cx: 200, cy: 140, z: 0.9, up: 0 },
  palm: PALM, palmTalk: PALM, palmReply: { ...PALM, come: 1, nod: 0.4, cx: 150, z: 1.8 }, palmMemory: { ...PALM, come: 1, up: 1, dt: 0.7, z: 1.1 }, palmGone: { ...PALM, crowd: 0, come: 1, up: 1 },
  plan: { cx: 200, cy: 145, z: 0.85, men: 0, cars: 0 }, climb: { cx: 200, cy: 150, z: 1 }, muster: { cx: 200, cy: 150, z: 1 },
  oakDay: { ...TENT, cx: 280, z: 0.9 }, news: { cx: 200, cy: 150, z: 1, u: 0 },
  top: { ...TOP, cx: 120, z: 1.3 }, topNight: TOP, topDawn: { ...TOP, cx: 120, z: 1.2 },
  charge: { cx: 180, cy: 150, z: 1 }, rout: { cx: 200, cy: 140, z: 0.85, w: 0 }, leap: { cx: 170, cy: 160, z: 1.4, u: 0 }, chase: { cx: 200, cy: 150, z: 1 }, after: { cx: 200, cy: 150, z: 0.85 },
  run: { cx: 200, cy: 150, z: 0.8 }, tent: { ...TENT, cx: 260 }, tentGuard: { ...TENT, sis: 1, jx: 100, jin: 1 }, tentPeg: { ...TENT, sis: 1, jx: 196, cx: 230, cy: 190, z: 1.6 },
  tentStill: { ...TENT, sis: 1, jin: 1, peg: 0, cx: 150, cy: 150, z: 1.1 }, tentBar: { ...TENT, sis: 1, jx: 190, peg: 0, bar: 0, cx: 300 }, tentOut: { ...TENT, sis: 1, jx: 40, jin: 1, peg: 0, bar: 1, dip: 1, cx: 130, z: 1.4 }, tentLast: { ...TENT, sis: 1, jx: 40, jin: 1, peg: 0, cx: 150, z: 1.4 },
  inside: INN, insideThirst: { ...INN, cov: 1 }, insideRest: { ...INN, cov: 1, jx: 236 },
  field: { cx: 250, cy: 140, z: 0.9, kick: 0 }, song: { cx: 200, cy: 165, z: 1.5 },
};
export const BEATS = chain(START, [
  ['以笏死了', 'graveyard', 7, { cx: 212, cy: 170, z: 1.6 }],
  ['卖在迦南王耶宾手里', 'valleyFar', 6, { u: 0.45, z: 0.85 }],
  ['最先听到的总是声音', 'wheels', 7, { cx: 190, cy: 192, z: 1.75 }],
  ['带兵的人叫西西拉', 'host', 7, { cx: 200, cy: 150, z: 1.25 }],
  ['战车一来，田里的人', 'valley', 7, { u: 1, cx: 250, cy: 145, z: 1.1 }],
  ['就这样过了二十年', 'valleyLate', 7, { cx: 392, cy: 118, z: 2 }],
  ['夜里，他们在山上', 'cry', 7, { up: 1, cx: 190, cy: 160, z: 1.35 }],
  ['大家叫它「底波拉棕树」', 'palm', 6, { cy: 140, z: 0.84 }],
  ['两家人争一只羊', 'palm', 7, { cx: 138, cy: 172, z: 1.65 }],
  ['拉比多的妻子', 'palm', 7, { dt: 1, cx: 246, cy: 172, z: 2.1 }],
  ['总会说到山下的战车', 'valleyFar', 6, { u: 0.8, cx: 120, cy: 160, z: 1.3 }],
  ['有一天，底波拉派人', 'palm', 6, { dt: 1, cx: 205, cy: 156, z: 1.15 }],
  ['那个人叫巴拉', 'palmTalk', 7, { come: 1, cx: 190, cy: 160, z: 1.3 }],
  ['底波拉劈头就问', 'palmTalk', 6, { dt: 1, cx: 228, cy: 172, z: 1.9 }],
  ['巴拉站住了', 'palmTalk', 5, { dt: 0.2, nod: 0.42, cx: 166, cy: 168, z: 2.3 }],
  ['把人带上他泊山', 'plan', 7, { men: 1, z: 1, cy: 140 }],
  ['她接着传耶和华的话', 'plan', 8, { cars: 1, cx: 258, cy: 178, z: 1.4 }],
  ['巴拉看了看自己的手', 'palmReply', 6, { dt: 0, bt: 0.6, nod: 0.4, cx: 172, cy: 188, z: 3 }],
  ['过了好一会儿，他才开口', 'palmReply', 6, { bt: 1, nod: -0.06, cx: 188, cy: 166, z: 1.75 }],
  ['树下等着断案的人都不说话', 'palmReply', 7, { bt: 0.3, cx: 296, cy: 166, z: 1.6 }],
  ['底波拉点了点头', 'palmReply', 6, { dt: 1, cx: 238, cy: 174, z: 2.3 }],
  ['得不到荣耀，因为', 'palmReply', 7, { dt: 0.7, up: 1, bt: 0, cx: 206, cy: 162, z: 1.6 }],
  ['一个女人。巴拉看着她', 'palmReply', 6, { dt: 0, up: 1, cx: 178, cy: 158, z: 2.5 }],
  ['她站起来，拍掉', 'palmGone', 7, { go: 1, cx: 262, cy: 150, z: 1.05 }],
  ['在基低斯，巴拉把两个', 'muster', 7, { z: 0.86, cx: 215 }],
  ['离基低斯不远', 'oakDay', 6, { cx: 190, cy: 142, z: 0.86 }],
  ['希百的妻子站在帐篷门口', 'oakDay', 7, { cx: 128, cy: 172, z: 1.75 }],
  ['他们上了他泊山', 'climb', 7, { cx: 230, cy: 146, z: 1.25 }],
  ['有人跑去告诉西西拉', 'news', 6, { u: 1, cx: 215, cy: 160, z: 1.35 }],
  ['家里一辆也不留', 'hostGo', 7, { z: 0.85, cx: 200, cy: 145 }],
  ['巴拉站在山顶往下看', 'top', 7, { z: 0.9, cx: 205, cy: 145 }],
  ['天黑以后，山下的火堆', 'topNight', 7, { cx: 235, cy: 162, z: 1.15 }],
  ['天快亮的时候', 'topDawn', 6, { say: 1, cx: 108, cy: 162, z: 1.75 }],
  ['巴拉望着下面', 'topDawn', 6, { say: 0, cx: 262, cy: 172, z: 1.35 }],
  ['已经在你前面出去了吗', 'topDawn', 6, { say: 1, cx: 92, cy: 150, z: 2.2 }],
  ['巴拉迈出了一步', 'charge', 7, { cx: 215, cy: 152, z: 1.15 }],
  ['山下，「耶和华使西西拉', 'rout', 7, { w: 0.4, z: 0.95 }],
  ['马往回冲，车撞上车', 'rout', 7, { w: 1, cx: 260, cy: 176, z: 1.5 }],
  ['西西拉从战车上跳下来', 'leap', 7, { u: 1, cx: 190, cy: 160, z: 1.05 }],
  ['巴拉追着战车', 'chase', 7, { cx: 190, cy: 160, z: 1.3 }],
  ['可是，西西拉在哪里', 'after', 6, { cx: 196, cy: 164, z: 1.35 }],
  ['西西拉一个人在跑', 'run', 7, { cx: 205, cy: 166, z: 1.55 }],
  ['前面有一棵橡树，一顶帐篷', 'tent', 6, { sis: 0.2, cx: 210, z: 0.86, cy: 145 }],
  ['希百的妻子出来了', 'tent', 7, { sis: 0.5, jx: 196, cx: 222, cy: 172, z: 1.7 }],
  ['他弯下腰，进了帐篷', 'inside', 7, { cov: 1, cx: 190, cy: 188, z: 1.5 }],
  ['我渴了', 'insideThirst', 6, { up: 1, cx: 186, cy: 180, z: 1.75 }],
  ['他要的是水。雅亿打开皮袋', 'insideThirst', 7, { up: 1, milk: 1, jx: 226, cx: 200, cy: 184, z: 2.3 }],
  ['你站在帐棚门口', 'insideRest', 7, { jx: 318, cx: 205, cy: 166, z: 1.02 }],
  ['雅亿走到门口，站住了', 'tentGuard', 7, { cx: 108, cy: 172, z: 2 }],
  ['帐篷的绳子绷得紧紧的', 'tentPeg', 6, { cx: 274, cy: 204, z: 2.3 }],
  ['雅亿看了它一会儿', 'tentPeg', 8, { reach: 1, cx: 214, cy: 178, z: 1.6 }],
  ['帐篷外面，橡树的叶子', 'tentStill', 7, { cx: 236, cy: 120, z: 1.25 }],
  ['远处来了一个人', 'tentBar', 6, { bar: 0.35, cx: 372, cy: 160, z: 1.3 }],
  ['雅亿出来迎接他', 'tentBar', 7, { bar: 0.62, jx: 206, cx: 236, cy: 170, z: 1.7 }],
  ['巴拉跟着她进去', 'tentBar', 7, { bar: 1, jin: 1, jx: 40, cx: 130, cy: 156, z: 1.25 }],
  ['一个女人。棕树底下的那句话', 'palmMemory', 7, { cx: 204, cy: 166, z: 1.7 }],
  ['巴拉走出来，把刀收进鞘', 'tentOut', 7, { dip: 0, cx: 140, cy: 172, z: 1.8 }],
  ['山下的田里，又有人锄地', 'field', 7, { kick: 1, cx: 206, cy: 184, z: 1.6 }],
  ['那顶帐篷少了一根橛子', 'tentLast', 7, { cx: 215, cy: 162, z: 1.2 }],
  ['得胜的那天，底波拉和巴拉', 'song', 8, { cx: 200, cy: 146, z: 0.95 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, beards(K, LOOKS)), { person, poly, limb, box, oval, glow, put, lens, flat, sky, cam, tent, tree, bush, rock, palm, steed, ridge, wash, blaze, soldier, oil } = S;
  const veil = (a, c = '14,14,48') => { if (a > 0.01) { g.fillStyle = `rgba(${c},${cl(a)})`; g.fillRect(-1600, -900, 3800, 2400); } };
  const ring = (x, y, r, c, w) => { g.beginPath(); g.arc(x, y, Math.max(0, r), 0, TAU); g.strokeStyle = c; g.lineWidth = w; g.stroke(); };
  /** 他泊山：一座圆圆的孤山，底在 (x, y) */
  const tabor = (x, y, w, h, c, d) => { g.beginPath(); g.moveTo(x - w, y + 2); g.bezierCurveTo(x - w * 0.6, y - h * 0.2, x - w * 0.45, y - h, x, y - h); g.bezierCurveTo(x + w * 0.45, y - h, x + w * 0.6, y - h * 0.2, x + w, y + 2); g.closePath(); g.fillStyle = c; g.fill(); if (d) { g.beginPath(); g.moveTo(x + w * 0.1, y + 2); g.bezierCurveTo(x + w * 0.3, y - h * 0.4, x + w * 0.2, y - h * 0.9, x, y - h); g.bezierCurveTo(x + w * 0.45, y - h, x + w * 0.6, y - h * 0.2, x + w, y + 2); g.closePath(); g.fillStyle = d; g.fill(); } };
  const wheel = (r, t) => { ring(0, 0, r, '#3a3f4c', r * 0.2); ring(0, 0, r * 0.98, '#7d8594', r * 0.06); g.save(); g.rotate(t); for (let n = 0; n < 4; n++) { const a = (n * Math.PI) / 4, u = Math.cos(a) * r * 0.86, w = Math.sin(a) * r * 0.86; limb([[u, w], [-u, -w]], '#5a606e', r * 0.12); } g.restore(); oval(0, 0, r * 0.2, r * 0.2, '#b98a4a'); };
  /** 铁战车，头朝右，(x, y) 是轮子着地的地方；riders 画在车板上（原点是车板） */
  const car = (x, y, k, now, { go = 1, riders, horse = 1, face = 1, rot = 0 } = {}) => put(x, y, k, () => {
    const b = go ? Math.sin(now * 13 + x) * 0.8 : 0;
    if (horse) { limb([[10, -28], [70, -36], [104, -44]], '#4a3a34', 4); steed(98, -Math.abs(Math.sin(now * 7)) * 4 * go, 0.98, now, '#6a4a3a', '#4d352b'); steed(114, 2 - Math.abs(Math.sin(now * 7 + 1)) * 4 * go, 0.98, now + 1, '#8a6248', '#694734'); }
    if (riders) put(0, -28 + b, 1, riders);
    put(0, b, 1, () => { poly([[-26, -26], [-30, -46], [14, -48], [27, -78], [36, -78], [33, -26]], '#4b5160'); poly([[-26, -26], [-28, -34], [34, -34], [33, -26]], '#363b48'); limb([[-30, -46], [14, -48], [28, -78], [36, -78]], '#98a1b0', 3); for (const u of [-18, -4, 10, 24]) oval(u, -38, 2, 2, '#98a1b0'); });
    put(0, -21, 1, () => wheel(21, go ? now * 6 : 0));
  }, rot, face);
  /** 远处的小战车，头朝右 */
  const mini = (x, y, k, c = '#454a58', h = '#5d4236', hi = '#aab3c2') => { limb([[x + 7 * k, y - 5 * k], [x + 12 * k, y - 6 * k]], c, 1 * k); oval(x + 17 * k, y - 7 * k, 6 * k, 2.6 * k, h); limb([[x + 21 * k, y - 8 * k], [x + 25 * k, y - 13 * k], [x + 28 * k, y - 11.5 * k]], h, 2.6 * k); limb([[x + 13 * k, y - 6 * k], [x + 12 * k, y]], h, 1.4 * k); limb([[x + 21 * k, y - 6 * k], [x + 22 * k, y]], h, 1.4 * k); box(x - 6 * k, y - 10 * k, 13 * k, 7 * k, c, k); limb([[x - 6 * k, y - 10 * k], [x + 7 * k, y - 11 * k]], hi, 1 * k); box(x - 2 * k, y - 18 * k, 4 * k, 9 * k, '#7a4a44', k); oval(x, y - 20 * k, 2 * k, 2.2 * k, '#c9973f'); oval(x, y - 3.4 * k, 3.6 * k, 3.6 * k, '#2c303b'); };
  const blade = (x, y, r, k = 1, f = 1) => put(x, y, k, () => { poly([[2, -2.4], [32, -3.4], [42, 0], [32, 2.6], [2, 2.4]], '#c9d0da'); poly([[2, 0], [42, 0], [32, 2.6], [2, 2.4]], '#939dab'); limb([[1, -6], [1, 6]], '#b98a4a', 3.4); limb([[-9, 0], [0, 0]], '#6b4a30', 4.4); }, r, f);
  const hoe = (x, y, r, k = 1) => put(x, y, k, () => { limb([[0, 0], [0, -62]], '#8a5a34', 3); poly([[-1, -64], [16, -58], [14, -52], [-1, -57]], '#7a6a5c'); }, r);
  /** 橡树，粗干，宽冠；叶子一阵一阵地动 */
  const oak = (x, y, k, now, c = '#5d7f4a', d = '#456338', w = 1) => put(x, y, k, () => { poly([[-13, 2], [-8, -50], [9, -50], [15, 2]], '#5a4034'); limb([[0, -44], [-34, -78]], '#5a4034', 9); limb([[2, -46], [36, -80]], '#5a4034', 9); limb([[0, -46], [2, -96]], '#5a4034', 8); [[-52, -84, 30, d], [54, -86, 29, d], [-26, -108, 34, d], [28, -110, 34, d], [0, -92, 34, c], [-38, -94, 25, c], [40, -98, 25, c], [2, -126, 28, c]].forEach(([u, v, r, q], n) => oval(u + Math.sin(now * 1.1 + n) * 1.8 * w, v + Math.cos(now * 0.9 + n) * w, r * 1.12, r * 0.9, q)); });
  /** 平原：一层层的地 */
  const plain = (y, cs) => cs.forEach((c, n) => { const q = [[-1500, 1100]]; for (let x = -1500; x <= 1900; x += 50) q.push([x, y + n * 13 + Math.sin(x * 0.012 + n * 2) * 3]); q.push([1900, 1100]); poly(q, c); });

  // ── 帐篷：固定在 (62, 236)，放大 2.4；门在 x 52–153 ──
  const TX = 62, TY = 236, TK = 2.4, DOOR = 98;
  const doorClip = (f) => { g.save(); g.beginPath(); g.moveTo(TX - 4 * TK, TY + 5); g.lineTo(TX + 4 * TK, TY - 38 * TK); g.lineTo(TX + 30 * TK, TY - 40 * TK); g.lineTo(TX + 38 * TK, TY + 5); g.closePath(); g.clip(); f(); g.restore(); };
  /** 从 x0 走到门口，再走进门里看不见：u 0 → 1 */
  const enter = (who, x0, y0, u, o = {}) => { const go = u > 0.01 && u < 0.98; if (u < 0.75) { const q = u / 0.75; person(who, lerp(x0, DOOR + 12, q), lerp(y0, TY + 1, q), { face: -1, step: go ? q * Math.abs(x0 - DOOR) * 0.11 : null, lean: 0.34 * ramp(q, 0.6, 1), ...o }); } else if (u < 0.99) doorClip(() => person(who, lerp(DOOR + 12, -30, (u - 0.75) / 0.25), TY + 1, { face: -1, step: go ? u * 40 : null, lean: 0.34, ...o })); };
  const tentPlace = (kind) => ({ now, s, p, B }) => {
    const act = kind === 'peg' && B.p.reach ? cl(s / 7) : 0, going = kind === 'eve' && p.bar >= 0 && B.p.bar === 1 && B.p.jin === 1; // 拔橛子、进帐篷按时间一步一步来
    const v = cam(p, now), eve = kind === 'eve', last = kind === 'last', day = kind === 'day'; sky(eve ? 'dusk' : last ? 'dawn' : day ? 'day' : 'noon', v, now, { sun: eve ? [330, 150, 15] : last ? [300, 130, 13] : [310, 46, 13], hills: eve ? ['#6b4a72', '#573c62'] : last ? ['#8a6f8e', '#74607f'] : ['#93a884', '#7f9a70'] });
    lens(v, 0.62, () => { ridge(206, 14, eve ? '#6a4a5c' : last ? '#a08a72' : '#a9b06e', 0.01, 3); if (day) for (let n = 0; n < 56; n++) soldier(mod(n * 17 + now * 9, 960) - 240, 210 + (n % 3) * 4, 0.9 + (n % 3) * 0.08, ['#8a6a44', '#6f7f5a', '#7a5a4a'][n % 3], '#a26a44'); });
    lens(v, 1, () => {
      flat(222, eve ? '#8f6552' : last ? '#b99a72' : '#c9b074'); poly([[-1600, 238], [1900, 234], [1900, 1100], [-1600, 1100]], eve ? '#7f5748' : last ? '#a88a66' : '#bda263');
      oak(256, 228, 1.75, now, eve ? '#4f5a44' : last ? '#6a7f52' : undefined, eve ? '#3d4639' : last ? '#4f633e' : undefined, kind === 'eve' && s > 4 && p.jin > 0.9 ? 0.35 : 1);
      // 右边那个角：橛子拔掉了就垂下来
      const k = act > 0.36 ? 0 : p.peg; tent(TX, TY, TK, 0, '#5a4448', '#43323a'); poly([[TX - 4 * TK, TY], [TX + 4 * TK, TY - 38 * TK], [TX + 30 * TK, TY - 40 * TK], [TX + 38 * TK, TY]], '#221a22'); if (k < 0.5) { poly([[232, 152], [264, 236], [206, 238], [196, 186]], '#43323a'); limb([[232, 158], [240, 196], [262, 236]], '#d8be96', 2); limb([[262, 236], [286, 242], [274, 247], [296, 249]], '#d8be96', 2); oval(302, 246, 4.6, 2, '#3f2c26'); } else { limb([[TX + 58 * TK, 156], [301, 243]], '#d8be96', 2.4); put(302, 246, 1, () => { oval(1, 1, 8, 2, 'rgba(50,30,30,.35)'); poly([[-3.4, 1], [-2, -17], [4, -18], [4, 1]], '#a8703f'); oval(1, -18, 5, 2.6, '#c98d54'); limb([[-3, -9], [5, -8]], '#e6d0a6', 2.6); }, 0.25); }
      const J = { breath: Math.sin(now * 1.3) * 0.5 };
      if (day) { person('jael', p.jx, 238, { face: 1, h1: [16, -44], ...J }); for (const [x, f] of [[330, -1], [372, 1], [350, 1]]) S.sheep(x, 250 + f * 5, 0.85, now + x, '#4a3a38', f, 0.8); S.jar(16, 250, 1); return; }
      if (kind === 'guard') { doorClip(() => box(40, 120, 130, 130, '#2a2028')); person('jael', p.jx + 6, 238, { face: 1, nod: s > 3 ? 0.1 : -0.02, h1: [15, -46], ...J }); return; }
      if (kind === 'peg') {
        const r = act, down = ramp(r, 0.02, 0.3) * (1 - ramp(r, 0.4, 0.55)), got = r > 0.36, walk = ramp(r, 0.58, 1);
        if (walk < 0.02) { person('jael', 262, 246, { face: 1, lean: 1.0 * down + 0.08, nod: 0.3 * (1 - down), h1: got ? [lerp(34, 40, down), lerp(-44, -14, down)] : [lerp(12, 40, down), lerp(-40, -14, down)], h2: got ? [18, lerp(-40, -20, down)] : undefined }); if (got) { put(262 + lerp(34, 40, down), 246 + lerp(-44, -14, down), 1, () => { poly([[-2.6, 9], [-3, -10], [3.4, -10], [1, 10]], '#a8703f'); }, 0.2); } if (r < 0.36 || down > 0.5) mallet(324, 260, 1.35); else mallet(262 + 18, 246 - 40, 0.5); }
        else { const q = walk / 1; enter('jael', 262, 246, q, { h1: [16, -48], h2: [12, -40] }); const x = lerp(262, DOOR + 12, cl(q / 0.75)); if (q < 0.72) { put(x - 16, 198, 1, () => poly([[-2.6, 9], [-3, -10], [3.4, -10], [1, 10]], '#a8703f')); mallet(x - 12, 208, -0.5); } }
        return;
      }
      if (eve) {
        if (going) enter('jael', 206, 240, cl(s / 2.6)); else if (p.jin < 0.02) person('jael', p.jx, 240, { face: 1, h1: p.bar > 0.5 ? [26, -52] : undefined, ...J });
        if (p.bar >= 0) { const b = p.bar; if (!going) { const q = b / 0.62, x = lerp(560, 262, q), go = Math.abs(q - 0.564) > 0.02 && q < 0.98; person('barak', x, 246, { face: -1, step: go ? x * 0.12 : null, lean: go ? 0.14 : 0, h1: [15, -38] }); blade(x - 15, 208, go ? 0.5 : -1.05, 0.95, -1); } else { const q = cl((s - 1.4) / 3.4); enter('barak', 262, 246, q, { h1: [16, -40] }); const x = lerp(262, DOOR + 12, cl(q / 0.75)); if (q < 0.7) blade(x - 16, 206, -1.05, 0.95, -1); } }
        return;
      }
      if (last) return;
      // 西西拉从右边跑来，雅亿迎上去
      const q = cl(p.sis / 0.5), x = lerp(540, 262, q); person('jael', p.jx, 240, { face: 1, step: p.jx > 122 && p.jx < 193 ? p.jx * 0.12 : null, h1: p.jx > 170 ? [28, -52] : undefined, h2: p.jx > 170 ? [-16, -48] : undefined, ...J });
      person('siserabare', x, 246, { face: -1, step: q < 0.98 && Math.abs(q - 0.4) > 0.01 ? x * 0.11 : null, lean: q > 0.95 ? 0.26 + Math.sin(now * 3) * 0.03 : 0.2, h1: q > 0.95 ? [14, -30] : undefined, breath: Math.sin(now * 5) * 0.9 });
    });
    if (kind === 'eve') veil(0.12, '40,20,50');
  };
  const mallet = (x, y, r) => put(x, y, 1, () => { limb([[0, 6], [0, -20]], '#8a5a34', 3.4); box(-10, -30, 20, 12, '#6b4530', 3); box(-10, -30, 5, 12, '#8a6244', 2); }, r);

  // ── 山谷：战车从左边来，人往右边的山坡上跑 ──
  const valley = (kind) => ({ now, p }) => {
    const v = cam(p, now), late = kind === 'late', u = p.u; sky(late ? 'dusk' : 'noon', v, now, { sun: late ? [80, 140, 14] : [120, 34, 13], hills: late ? ['#6b4a72', '#573c62'] : ['#93a884', '#7f9a70'] });
    lens(v, 0.5, () => tabor(60, 204, 130, 66, late ? '#5c4166' : '#86a072', late ? '#4e3759' : '#769164'));
    lens(v, 1, () => {
      plain(212, late ? ['#8f6552', '#83594b', '#784f45'] : ['#c4b463', '#cdb968', '#c0a75c']); if (kind === 'near') S.wheat(120, 262, 246, 30, now);
      const N = kind === 'near' ? 14 : 24; for (let n = 0; n < N; n++) { const r = n % 4, x = -420 + (n % 7) * 52 + r * 17 + u * 330 - (late ? 260 : 0) + Math.sin(now * 2 + n) * 2; mini(x, 220 + r * 13, 0.9 + r * 0.26); } S.dust(236, now * 3, 0.2);
      // 山坡
      poly([[270, 270], [330, 222], [430, 164], [560, 110], [900, 60], [1900, 40], [1900, 1100], [230, 1100]], late ? '#6f5a50' : '#a3a066'); poly([[330, 1100], [380, 236], [480, 190], [640, 150], [1900, 110], [1900, 1100]], late ? '#624d49' : '#95935c'); for (const [x, y, k] of [[352, 246, 0.7], [470, 184, 0.9], [548, 160, 1.1]]) rock(x, y, k); for (const [x, y] of [[420, 226], [520, 210], [600, 158]]) bush(x, y, 0.9, late ? '#4a5a48' : '#6f8a5a');
      const slope = (x) => (x < 330 ? lerp(250, 224, cl((x - 250) / 80)) : x < 430 ? lerp(224, 166, (x - 330) / 100) : lerp(166, 112, (x - 430) / 130));
      if (kind === 'far') { for (let n = 0; n < 5; n++) { const x = 236 + n * 26 + u * 60; person(TROOP[n], x, slope(x) + 4, { k: 0.42, step: now * 7 + n, lean: 0.24 }); } return; }
      const run = (who, x, k, o = {}) => person(who, x, slope(x) + 8, { k, step: now * 7.5 + x, lean: 0.26, h1: [20, -58], h2: [-14, -46], ...o });
      if (late) { const m = (x) => { const y = slope(x) + 8; person('woman', x, y, { k: 0.9, step: now * 5, lean: 0.22, h1: [20, -58], h2: [17, -50] }); put(x + 15, y - 56, 0.9, () => { oval(0, 0, 8, 12, '#e9d8b4', 0.4); oval(5, -11, 5.6, 6, '#b57c55'); oval(4, -14, 5, 3.4, '#2a1a18'); }); }; run('elder', 352, 0.84); m(392); run('man', 440, 0.86, { h1: [-14, -44] }); run('child', 420, 0.52); return; }
      hoe(196, 254, 1.45, 0.95); hoe(236, 262, -1.5, 0.95); put(168, 252, 1, () => { poly([[-13, -12], [13, -12], [9, 0], [-9, 0]], '#a8763f'); oval(0, -12, 13, 4, '#c9964f'); }, 1.2);
      run('man', lerp(196, 268, u), 0.9); run('woman2', lerp(226, 306, u), 0.88); run('child', lerp(248, 330, u), 0.55); run('servant', lerp(262, 364, u), 0.88); run('elder', lerp(158, 226, u), 0.88);
    });
  };

  // ── 棕树下 ──
  const palmPlace = (kind) => ({ now, p }) => {
    const v = cam(p, now), eve = kind === 'gone'; sky(eve ? 'dawn' : 'day', v, now, { sun: eve ? [330, 90, 14] : [96, 40, 13], hills: eve ? ['#a0788a', '#8a6a78'] : ['#8fa694', '#7c9479'] });
    lens(v, 0.62, () => { ridge(206, 20, eve ? '#a5876a' : '#a3ab70', 0.012, 2); for (const [x, y, k] of [[-30, 200, 0.42], [6, 203, 0.36], [440, 196, 0.42], [472, 199, 0.34]]) S.house(x, y, k); });
    lens(v, 1, () => {
      flat(224, eve ? '#c4a06c' : '#cdb679'); poly([[-1600, 244], [1900, 238], [1900, 1100], [-1600, 1100]], eve ? '#b8925f' : '#c2a86a'); palm(262, 236, 1.95, now); palm(-150, 232, 1.4, now); palm(560, 232, 1.5, now); oval(262, 240, 74, 7, 'rgba(80,60,40,.18)'); bush(420, 236, 0.9); rock(20, 244, 0.7);
      box(250, 219, 34, 21, '#a08c78', 5); box(268, 221, 16, 19, '#8c7a6a', 4);
      const t = p.dt, u = p.up, q = Math.sin(now * 2.1) * 2.4;
      if (p.go < 0.02) person('deborah', lerp(268, 246, u), 241, { face: -1, sit: 1 - u, seat: 22, nod: 0.04, h1: t > 0.03 ? [lerp(17, 36, t), lerp(-33, -58, t) - u * 6 + q * t] : undefined, breath: Math.sin(now * 1.2) * 0.4 });
      if (kind === 'day') { person('man', 172, 242, { h1: [20, -34], nod: 0.05 }); person('man2', 104, 242, { h1: [22, -34 + q], lean: 0.08 }); S.sheep(136, 246, 1.12, now, '#7a5a48', 1); limb([[192, 208], [156, 222]], '#e0c890', 1.6); limb([[126, 208], [150, 222]], '#e0c890', 1.6); person('elder', 52, 244, { k: 0.97 }); person('woman2', 18, 242, { k: 0.95 }); person('woman', 332, 242, { face: -1, k: 0.96 }); person('servant', 366, 244, { face: -1, k: 0.98 }); return; }
      if (kind === 'talk') {
        const c = p.come, x = lerp(-60, 168, c), b = p.bt; person('barak', x, 244, { step: c < 0.98 ? x * 0.12 : null, nod: p.nod, h1: b > 0.03 ? [lerp(8, 26, b), lerp(-40, -50, b) + q * 0.5 * b] : undefined, h2: b > 0.03 ? [lerp(2, 22, b), lerp(-40, -42, b)] : undefined }); if (c > 0.9) S.dust(250, now, 0.05);
        person('woman', 318, 242, { face: -1, k: 0.96 }); person('elder', 348, 246, { face: -1, k: 0.97 }); person('man', 380, 242, { face: -1, k: 0.98 }); person('child', 334, 252, { face: -1, k: 0.56 }); return;
      }
      if (p.go > 0.01) { const x = 330 + p.go * 60; for (const [w, d] of [['barak', 34], ['deborah', 0]]) person(w, x + d, 238, { k: 0.8, face: 1, step: now * 4.4 + d }); }
    });
  };

  // ── 战车阵 ──
  const host = ({ now, p }) => {
    const v = cam(p, now), go = p.go; sky('noon', v, now, { sun: [90, 36, 14], hills: ['#a89a84', '#94866e'] });
    lens(v, 0.55, () => { plain(204, ['#b9a468']); for (let n = 0; n < 40; n++) mini(-300 + (n % 20) * 50 + (n > 19 ? 24 : 0) + (go ? mod(now * 14, 50) : 0), 208 + (n > 19 ? 9 : 0), 0.8); });
    lens(v, 1, () => {
      plain(226, ['#c2a866', '#b89c5c']); for (let n = 0; n < 15; n++) mini(-330 + n * 62 + (go ? mod(now * 24, 62) : 0), 232, 1.7);
      const B = go ? mod(now * 60, 170) : 0; for (let n = -4; n < 9; n++) { oval(n * 170 - B, 268, 26, 2.4, 'rgba(110,84,50,.3)'); }
      if (go) { car(-90, 252, 0.95, now, { riders: () => person('soldier', 0, 0, { h1: [20, -44] }) }); car(330, 252, 0.95, now + 2, { riders: () => person('soldier', 0, 0, { h1: [20, -44] }) }); } else { car(-60, 250, 0.95, now, { go: 0, riders: () => person('soldier', 0, 0) }); car(370, 250, 0.95, now, { go: 0, riders: () => person('soldier', 0, 0) }); }
      car(130, 262, 1.2, now, { go, riders: () => { limb([[-12, 4], [-12, -108]], '#8a5a34', 2.6); poly([[-16, -106], [-12, -122], [-8, -106]], '#c9d0da'); person('sisera', 2, 0, { h1: go ? [30, -72] : [22, -46], h2: [-13, -50] }); } });
      if (go) S.dust(262, now * 4, 0.26);
    });
  };

  // ── 他泊山顶往下看 ──
  const top = (kind) => ({ now, p }) => {
    const v = cam(p, now), nt = kind === 'night', dw = kind === 'dawn'; sky(nt ? 'night' : dw ? 'dawn' : 'noon', v, now, { sun: nt ? [330, 0, 10] : dw ? [310, 96, 13] : [300, 14, 13], hills: null });
    lens(v, 0.4, () => ridge(142, 16, nt ? '#262b58' : dw ? '#8a6f8e' : '#8fa694', 0.013, 2));
    lens(v, 0.72, () => {
      plain(148, nt ? ['#232750', '#20244a', '#1d2044'] : dw ? ['#a8866f', '#9c7b66', '#91705e'] : ['#c4b872', '#beb067', '#b5a55d']);
      const R = (o) => { const q = []; for (let x = -1500; x <= 1900; x += 30) q.push([x, 206 + Math.sin(x * 0.014) * 9 + o]); return q; }; poly([...R(0), ...R(9).reverse()], nt ? '#3f4a86' : dw ? '#e0b79c' : '#6fa9b8');
      for (let r = 0; r < 4; r++) for (let n = 0; n < 17; n++) { const x = 118 + n * 28 + r * 11 + RN[r * 17 + n] * 5, y = 162 + r * 10; if (nt) { if ((n + r) % 2) continue; const f = 0.75 + 0.25 * Math.sin(now * 6 + n * 3 + r); if (r % 2) glow(x, y, 11 + r, 0.7 * f, '255,160,80'); oval(x, y - 1.6, 1.4 + r * 0.2, 2.4 * f + r * 0.3, '#ffd08a'); } else { mini(x, y, 0.62 + r * 0.08); if (Math.sin(now * 2.4 + n * 1.7 + r * 2.3) > 0.72) { oval(x, y - 7, 1.6, 1.6, '#fffbe6'); limb([[x - 4, y - 7], [x + 4, y - 7]], 'rgba(255,250,225,.8)', 0.8); limb([[x, y - 11], [x, y - 3]], 'rgba(255,250,225,.8)', 0.8); } } }
    });
    lens(v, 1, () => {
      poly([[-1600, 226], [60, 224], [150, 228], [182, 240], [214, 282], [262, 330], [330, 1100], [-1600, 1100]], nt ? '#2f2c4c' : dw ? '#6f5652' : '#8f9560'); poly([[-1600, 246], [100, 244], [160, 262], [200, 340], [220, 1100], [-1600, 1100]], nt ? '#292645' : dw ? '#624a49' : '#828856'); rock(168, 246, 0.8, nt ? '#4a4768' : undefined, nt ? '#3b3858' : undefined); bush(-60, 232, 1.1, nt ? '#28294a' : '#5f7a4c');
      const q = Math.sin(now * 2) * 2;
      for (let n = 0; n < 5; n++) person(TROOP[n], -150 + n * 34, 238 + (n % 2) * 9, { k: 0.95, sit: nt ? 1 : 0, seat: 9, legs: 'cross', nod: nt ? 0.2 : 0 }); if (nt) { oil(4, 250, 0.9, now); }
      person('deborah', dw ? 74 : 62, 238, { face: 1, h1: p.say > 0.03 ? [lerp(8, 38, p.say), lerp(-40, -62, p.say) + q * p.say] : undefined }); person('barak', 126, 240, { face: 1, nod: nt ? 0.16 : 0.12 * (1 - p.say), h1: [17, -46] }); limb([[143, 238], [143, 128]], '#8a5a34', 2.8); poly([[139, 130], [143, 112], [147, 130]], '#c9d0da');
    });
  };

  const inside = ({ now, p }) => {
    const v = cam(p, now); wash(['#2b1d26', '#4a3034', '#5d3c38']);
    lens(v, 0.8, () => { for (let n = -16; n < 24; n++) poly([[n * 46 - 20, -300], [n * 46 + 20, -300], [n * 46 + 26, 236], [n * 46 - 16, 236]], n % 2 ? '#573a3c' : '#4d3337'); for (let n = -6; n < 10; n++) limb([[n * 120, 20], [n * 120 + 60, 34], [n * 120 + 120, 20]], '#3a262c', 5); box(-1500, 206, 3400, 6, '#3a262c'); });
    lens(v, 1, () => {
      // 门口：外面亮着
      glow(352, 150, 170, 0.5, '255,214,150'); poly([[318, 236], [332, 74], [392, 70], [412, 236]], '#f3cf92'); poly([[318, 236], [321, 206], [408, 206], [412, 236]], '#cfa869'); limb([[312, 238], [328, 70], [396, 66], [418, 238]], '#33222a', 9);
      box(-1600, 232, 3600, 900, '#7a4a40'); poly([[318, 236], [412, 236], [330, 300], [140, 300]], 'rgba(255,214,150,.16)'); poly([[20, 240], [292, 240], [316, 268], [-6, 268]], '#93423c'); limb([[-6, 268], [316, 268]], '#e0b060', 3); for (let n = 0; n < 12; n++) poly([[14 + n * 25, 246], [22 + n * 25, 254], [14 + n * 25, 262], [6 + n * 25, 254]], n % 2 ? '#e0b060' : '#5f7a6a');
      limb([[-30, 240], [-30, -200]], '#6b4a34', 8); S.jar(-62, 244, 1.2); S.jar(-92, 246, 0.95, '#a8674a'); put(8, 118, 1, () => { limb([[0, -160], [0, 0]], '#3a262c', 2); poly([[-9, 0], [9, 0], [15, 26], [5, 42], [-7, 42], [-15, 24]], '#8a6a4a'); }, 0.04);
      const u = p.up, c = p.cov, br = Math.sin(now * (u > 0.5 ? 2.2 : 1.1)) * 1.2;
      const rug = (x0, x1, h) => { const y0 = u < 0.5 ? 264 : 258; g.beginPath(); g.moveTo(x0, y0); g.bezierCurveTo(x0 + 2, 258 - h - br, x0 + 26, 254 - h - br, (x0 + x1) / 2, 256 - h * 0.86 - br * 0.6); g.bezierCurveTo(x1 - 26, 256 - h * 0.7, x1 - 2, 256 - h * 0.86, x1 + 4, y0); g.closePath(); g.fillStyle = '#4f7f86'; g.fill(); for (let n = 1; n < 5; n++) { const x = lerp(x0, x1, n / 5); limb([[x, 257], [x + 2, 259 - h * 0.76]], n % 2 ? '#e6c98a' : '#b8563f', 3.4); } };
      if (u < 0.5) { oval(92, 252, 24, 7, '#c9a46a'); put(204, 252, 1, () => person('siserabare', 0, 0, { h1: [7, -46], h2: [2, -40] }), -Math.PI / 2); if (c > 0.02) rug(lerp(208, 122, c), 218, 21); } else { person('siserabare', 124, 256, { sit: 1, seat: 10, legs: 'cross', nod: p.milk > 0.4 ? -0.05 : 0.12, lean: 0.12, h1: p.milk > 0.4 ? [32, -44] : [34, -36 + br], h2: p.milk > 0.4 ? [26, -40] : undefined }); rug(108, 212, 13); }
      const m = p.milk, x = p.jx, st = p.jx > 240 && p.jx < 314 && c > 0.99 && u < 0.5;
      if (m > 0.02 || u > 0.5) { const kneel = m; person('jael', x, 252, { face: -1, lean: 0.24 * m, h1: [lerp(14, 40, m), lerp(-42, -66, m)], h2: [lerp(8, 24, m), lerp(-40, -62, m)], sit: 0 * kneel }); if (m > 0.3) { const sx = x - 40, sy = 186; put(sx + 6, sy, 1, () => { poly([[-17, 5], [-11, -3], [2, -11], [22, -11], [30, -1], [21, 10], [2, 10], [-10, 8]], '#8a6a4a'); limb([[-10, 6], [-16, 5]], '#5f4632', 5); }, -0.18); const by = 212, bx = 162; limb([[sx - 10, sy + 6], [sx - 17, sy + 13], [bx, by - 4]], '#fdf8ec', 3.4); g.beginPath(); g.ellipse(bx, by - 4, 13, 12, 0, 0, Math.PI); g.fillStyle = '#c2713f'; g.fill(); oval(bx, by - 4, 13, 3.4, '#fdf8ec'); } }
      else person('jael', x, st ? 246 : 250, { face: x > 300 ? 1 : x > 240 && st ? 1 : -1, step: st ? x * 0.12 : null, lean: c < 0.98 ? 0.3 : 0, h1: c < 0.98 ? [34, -28] : undefined });
    });
    veil(0.1, '30,14,30');
  };

  return {
    /** 以笏的坟：一堆石头 */
    graveyard({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [320, 140, 14], hills: ['#6b4a72', '#573c62'] }); lens(v, 1, () => { flat(226, '#7f5a52'); poly([[-1600, 246], [1900, 240], [1900, 1100], [-1600, 1100]], '#724f4b'); tree(420, 232, 1.5, '#4a4f48', '#3b403d'); for (const [x, y, k] of [[186, 244, 1.1], [232, 246, 1.05], [210, 238, 1.3], [200, 222, 0.8], [222, 221, 0.75], [212, 208, 0.6]]) rock(x, y, k, '#a08a80', '#7f6c68'); blade(150, 246, -1.35, 1.1); [['man', 96, 1, 0.3], ['elder', 60, 1, 0.34], ['woman', 288, -1, 0.3], ['child', 312, -1, 0.2], ['brother2', 340, -1, 0.1]].forEach(([w, x, f, n]) => person(w, x, 246, { face: f, nod: n, k: w === 'child' ? 0.58 : 0.98, h1: [9, -50] })); }); },
    valley: valley('near'), valleyFar: valley('far'), valleyLate: valley('late'),
    /** 车轮特写 */
    wheels({ now, p }) { const v = cam(p, now); sky('noon', v, now, { hills: ['#a89a84', '#94866e'] }); lens(v, 1, () => { plain(222, ['#bfa464', '#b39859']); for (let n = 0; n < 12; n++) mini(-300 + n * 76 + mod(now * 20, 76), 226, 1.4); const j = Math.sin(now * 17) * 1.4; for (const [x, k, t] of [[-190, 1.9, 1], [150, 1.95, 0], [520, 1.9, 2]]) car(x, 256 + j, k, now + t, { riders: () => person('soldier', 0, 0, { h1: [20, -44] }) }); const B = mod(now * 150, 90); for (let n = -7; n < 12; n++) { const x = n * 90 - B; oval(x, 262 + (((n % 3) + 3) % 3) * 6, 9, 4, '#8a7658'); oval(x + 40, 268, 5, 2.4, '#99845f'); } for (const x of [150, 520, -190]) for (let n = 0; n < 6; n++) { const u = mod(now * 1.6 + n / 6, 1); oval(x - 20 - u * 60, 254 - Math.sin(u * 3) * 16 - n * 2, 2.6 * (1 - u) + 0.5, 2.6 * (1 - u) + 0.5, '#a08a62'); } S.dust(262, now * 6, 0.24); }); },
    host, hostGo: host,
    /** 山上，夜里，举着手 */
    cry({ now, p }) { const v = cam(p, now); sky('night', v, now, { sun: [310, 20, 10], hills: ['#262b58', '#20244c'] }); lens(v, 0.7, () => { plain(214, ['#232750']); for (let n = 0; n < 16; n++) { const x = -160 + n * 46; oval(x, 220 + (n % 2) * 4, 1.6, 2.6, '#ffc27a'); } }); lens(v, 1, () => { poly([[-1600, 262], [-200, 256], [60, 234], [200, 228], [360, 236], [620, 258], [1900, 266], [1900, 1100], [-1600, 1100]], '#2f2c4c'); const u = p.up, w = Math.sin(now * 1.2) * 2; [['elder', 30, 244], ['woman2', 74, 240], ['man', 120, 238], ['woman', 168, 238], ['child', 196, 242], ['brother', 226, 238], ['man2', 276, 240], ['servant', 324, 244]].forEach(([n, x, y], i) => person(n, x, y, { face: i < 4 ? 1 : -1, k: n === 'child' ? 0.58 : 0.96, nod: -0.22 * u, h1: i % 3 === 2 ? [10, -52] : [lerp(8, 20, u), lerp(-40, -98, u) + w], h2: i % 3 === 2 ? [8, -50] : [lerp(2, 6, u), lerp(-40, -100, u) - w] })); veil(0.16); }); },
    palm: palmPlace('day'), palmTalk: palmPlace('talk'), palmReply: palmPlace('talk'), palmMemory: palmPlace('talk'), palmGone: palmPlace('gone'),
    /** 她传的话：山上一万人，河边九百辆车 */
    plan({ now, p }) { const v = cam(p, now); sky('dawn', v, now, { hills: ['#a0788a', '#8a6a78'] }); lens(v, 0.8, () => { plain(204, ['#b99a72', '#ad8e69']); }); lens(v, 1, () => { tabor(130, 218, 230, 142, '#8a9562', '#79845a'); for (let r = 0; r < 6; r++) for (let n = 0; n < 11 - r; n++) { const y = 210 - r * 20, w = 150 - r * 21, i = r * 11 + n; if (p.men * 1.25 < (i / 60)) continue; soldier(130 - w + (n + 0.5) * (2 * w) / (11 - r) + RN[i] * 7, y + RN[i + 60] * 6, 1.05, ['#8a5a3a', '#4f6f7f', '#6b5a7a'][i % 3], '#a26a44'); } plain(224, ['#a98a63', '#9c7e5a']); const R = (o) => { const q = []; for (let x = -1500; x <= 1900; x += 24) q.push([x, 252 + Math.sin(x * 0.016 + 1) * 9 + o]); return q; }; poly([...R(0), ...R(17).reverse()], '#5f9db4'); for (let n = -8; n < 20; n++) { const x = n * 52 + mod(now * 12, 52); limb([[x, 260 + Math.sin(x * 0.016 + 1) * 9], [x + 16, 260 + Math.sin((x + 16) * 0.016 + 1) * 9]], 'rgba(235,246,244,.55)', 1.6); } if (p.cars > 0.01) { S.above(290, 236, p.cars, now); for (let n = 0; n < 18; n++) { const r = n % 3; mini(lerp(620, 226, p.cars) + Math.floor(n / 3) * 44 + r * 13, 220 + r * 11, 1 + r * 0.12); } } else S.above(130, 150, 0.7 * p.men, now); }); },
    /** 基低斯：人从四面来 */
    muster({ now, p }) { const v = cam(p, now); sky('day', v, now, { sun: [80, 40, 13], hills: ['#8fa694', '#7c9479'] }); lens(v, 0.7, () => { ridge(204, 14, '#a3ab70', 0.012, 2); for (const [x, y, k] of [[250, 200, 0.6], [292, 202, 0.7], [336, 199, 0.62], [378, 203, 0.7]]) S.house(x, y, k); }); lens(v, 1, () => { flat(222, '#c4b272'); for (let r = 0; r < 4; r++) for (let n = 0; n < 26; n++) { const i = r * 26 + n; soldier(-240 + n * 34 + RN[i] * 14 + r * 9, 226 + r * 6, 1.25 + r * 0.14, ['#8a5a3a', '#4f6f7f', '#6b5a7a', '#a08358'][i % 4], '#a26a44'); } poly([[-1600, 250], [1900, 250], [1900, 1100], [-1600, 1100]], '#b9a566'); const T = [40, 84, 316, 352, 392]; T.forEach((x, i) => person(TROOP[i + 1], x, 262, { face: x < 200 ? 1 : -1, k: 0.95, h1: [16, -44] })); hoe(56, 248, 0.12, 1); hoe(332, 252, -0.1, 1); limb([[376, 262], [376, 160]], '#8a5a34', 2.6); rock(200, 268, 1.7); person('barak', 200, 236, { h1: [24, -84 + Math.sin(now * 2) * 2], h2: [-20, -52] }); person('deborah', 254, 262, { face: -1 }); }); },
    /** 上山 */
    climb({ now, p }) { const v = cam(p, now); sky('day', v, now, { sun: [330, 24, 13], hills: ['#8fa694', '#7c9479'] }); lens(v, 0.6, () => plain(224, ['#b9b46e', '#aea763'])); lens(v, 1, () => { const Y = (x) => 252 - (x - 40) * 0.4 + Math.sin(x * 0.03) * 3, q = [[-1500, 1100]]; for (let x = -1500; x <= 1900; x += 40) q.push([x, Y(x)]); q.push([1900, 1100]); poly(q, '#949a60'); poly(q.map(([x, y], i) => [x, i && i < q.length - 1 ? y + 34 : y]), '#868c56'); for (let n = 0; n < 6; n++) { const x = mod(n * 130 - now * 16, 780) - 220; (n % 2 ? bush : rock)(x, Y(x) + 5, 0.8); } for (let n = 0; n < 9; n++) { const x = -290 + n * 40, k = 0.93; if (n < 7) { person(TROOP[n], x, Y(x) + 8, { k, step: now * 4 + n * 1.7, lean: 0.2, h1: [16, -48] }); limb([[x + 15, Y(x) + 12], [x + 15, Y(x) - 78]], '#8a5a34', 2.4); } } for (const [w, x] of [['brother', -14], ['man2', 40], ['servant', 92], ['joshua', 142], ['deborah', 212], ['barak', 268]]) { person(w, x, Y(x) + 8, { step: now * 4 + x, lean: 0.2, h1: [16, -48] }); if (w !== 'deborah') { limb([[x + 16, Y(x) + 12], [x + 16, Y(x) - 88]], '#8a5a34', 2.6); poly([[x + 12, Y(x) - 86], [x + 16, Y(x) - 102], [x + 20, Y(x) - 86]], '#c9d0da'); } } }); },
    oakDay: tentPlace('day'),
    /** 有人跑来报信 */
    news({ now, p }) { const v = cam(p, now); sky('day', v, now, { hills: ['#a89a84', '#94866e'] }); lens(v, 0.7, () => { box(-1500, 116, 3400, 120, '#b09468'); for (let n = -30; n < 40; n++) box(n * 46, 104, 28, 14, '#b09468'); box(-1500, 140, 3400, 4, '#94794f'); for (const x of [-60, 420]) { box(x - 34, 60, 68, 176, '#bfa376'); box(x + 10, 60, 24, 176, '#9f8358'); } }); lens(v, 1, () => { flat(228, '#c9ab74'); car(420, 244, 1.05, now, { go: 0 }); car(262, 250, 1.12, now, { go: 0, horse: 0, face: -1 }); const x = lerp(-70, 144, p.u), k = ramp(p.u, 0.9, 1); person('sailor2', x, 250, { step: p.u < 0.95 ? now * 9 : null, lean: 0.24, sit: k, seat: lerp(26, 15, k), legs: k > 0.5 ? 'cross' : 'front', h1: [30, lerp(-58, -52, k)], h2: k > 0.5 ? undefined : [-14, -46], breath: Math.sin(now * 6) }); person('sisera', 212, 250, { face: -1, h1: [14, -46], nod: 0.08 }); person('soldier', 326, 246, { face: -1 }); limb([[312, 250], [312, 140]], '#8a5a34', 2.6); }); },
    top: top('day'), topNight: top('night'), topDawn: top('dawn'),
    /** 冲下山 */
    charge({ now, p }) { const v = cam(p, now); sky('dawn', v, now, { sun: [330, 70, 14], hills: ['#a0788a', '#8a6a78'] }); lens(v, 0.6, () => { plain(226, ['#b08c70', '#a48066']); for (let n = 0; n < 16; n++) mini(240 + (n % 8) * 34, 236 + (n > 7 ? 9 : 0), 0.8); }); lens(v, 1, () => { const Y = (x) => 206 + (x - 100) * 0.3 + Math.sin((x + now * 90) * 0.03) * 3, q = [[-1500, 1100]]; for (let x = -1500; x <= 1900; x += 30) q.push([x, Y(x)]); q.push([1900, 1100]); for (let n = 0; n < 34; n++) { const x = -330 + n * 15; soldier(x, Y(x) + 2 - Math.abs(Math.sin(now * 9 + n)) * 3, 1.7, ['#8a5a3a', '#4f6f7f', '#6b5a7a'][n % 3], '#a26a44'); } poly(q, '#8a7a56'); for (let n = 0; n < 7; n++) { const x = mod(n * 130 - now * 130, 910) - 260; (n % 2 ? bush : rock)(x, Y(x) + 12, 0.8); } [[-190, 0], [-138, 1], [-84, 2], [-36, 3], [18, 4], [66, 5], [120, 6], [172, 7]].forEach(([x, i]) => { const y = Y(x) + 12 + (i % 3) * 9; person(TROOP[i], x, y, { step: now * 9 + i * 1.3, lean: 0.34, h1: [26, i % 2 ? -78 : -50], h2: [-18, -46] }); if (i % 2) limb([[x + 6, y - 66], [x + 62, y - 104]], '#8a5a34', 2.6); }); const y = Y(256) + 16; person('barak', 256, y, { step: now * 9, lean: 0.34, h1: [30, -84], h2: [-18, -48] }); blade(286, y - 84, -0.5, 1); S.dust(270, now * 4, 0.16); }); },
    /** 河边大乱：车撞车，水漫上来 */
    rout({ now, p }) {
      const v = cam(p, now), w = p.w; sky('storm', v, now, { hills: ['#2f3a48', '#293341'] }); lens(v, 0.5, () => tabor(20, 206, 190, 90, '#36443f', '#2e3b38'));
      lens(v, 1, () => { plain(208, ['#5f5c4a', '#565343', '#4d4a3e']); for (let n = 0; n < 26; n++) { const f = n % 3 ? 1 : -1, x = -180 + (n % 13) * 62 + (n > 12 ? 24 : 0) + Math.sin(now * 2.4 + n * 2) * 7, y = 214 + (n > 12 ? 13 : 0); put(x, y, 1, () => mini(0, 0, 1.15 + (n % 2) * 0.12), Math.sin(now * 3 + n) * 0.1, f); }
        const hop = (a) => Math.sin(now * 5 + a) * 0.09; car(60, 250, 0.92, now, { go: 0, rot: 0.2 + hop(0) * 0.4 }); car(392, 246, 0.92, now, { go: 0, face: -1, rot: -0.16 + hop(2) * 0.4 }); put(226, 262, 1.05, () => car(0, 0, 1, now, { go: 0, horse: 0 }), -0.62);
        [['soldier', 14, 1], ['soldier', 460, 1], ['soldier', 296, 1]].forEach(([n, x, f], i) => person(n, x + mod(now * 22 + i * 30, 70), 250 + i * 4, { face: f, step: now * 8 + i, lean: 0.24, h1: [20, -70] })); limb([[130, 262], [184, 268]], '#8a5a34', 3); limb([[320, 266], [368, 258]], '#8a5a34', 3);
        for (let k = 0; k < 3; k++) S.sea(k, now * 1.5, { storm: 0.16, base: 284 - w * 26, c: ['#4a6a78', '#3f5c6b', '#354f5f'][k] }); for (let n = 0; n < 5; n++) { const x = mod(n * 190 + now * 46, 950) - 260; put(x, 286 - w * 24 + (n % 2) * 8 + Math.sin(now * 2 + n) * 3, 0.8, () => (n % 2 ? limb([[-30, 0], [26, -5]], '#8a5a34', 4) : wheel(17, now * 0.8 + n)), 0.1); } S.rain(now, 0.3); }); },
    /** 他跳下车跑了 */
    leap({ now, p }) { const v = cam(p, now), u = p.u, x = lerp(176, 340, ramp(u, 0.1, 1)), h = Math.sin(cl(u / 0.15) * Math.PI) * 14; sky('storm', v, now, { hills: ['#2f3a48', '#293341'] }); lens(v, 1, () => { plain(214, ['#5f5c4a', '#565343', '#4d4a3e']); for (let n = 0; n < 9; n++) mini(-260 + n * 48, 222, 1.2); car(46, 258, 1.1, now, { go: 0, face: -1, rot: 0.08 }); for (const q of [18, 74]) oval(q, 260, 30, 5, '#3f4a4c'); put(270, 264, 1, () => { oval(0, -6, 12, 7, '#c9973f'); oval(-3, -10, 8, 4.4, '#dcae57'); }, 0.3); person('siserabare', x, 256 - h, { step: now * 9, lean: 0.3, h1: [24, -62], h2: [-20, -46] }); for (let n = 0; n < 4; n++) oval(x - 14 - n * 12, 256 - mod(now * 2 + n / 4, 1) * 9, 2, 2, '#6a6350'); S.rain(now, 0.22); }); },
    /** 一路追下去 */
    chase({ now, p }) { const v = cam(p, now); sky('storm', v, now, { hills: ['#6f7276', '#66675f'] }); lens(v, 0.6, () => { plain(210, ['#b9a872']); for (let n = 0; n < 14; n++) mini(250 + n * 33 + Math.sin(now * 2 + n) * 5, 218 + (n % 2) * 7, 1); S.dust(216, now * 4, 0.24); }); lens(v, 1, () => { plain(230, ['#b89f66', '#ad935b']); for (let n = 0; n < 6; n++) { const x = mod(n * 150 - now * 120, 900) - 260; (n % 2 ? bush : rock)(x, 246, 0.8); } for (let n = 0; n < 30; n++) soldier(-380 + n * 16, 238 - Math.abs(Math.sin(now * 9 + n)) * 3, 1.6, ['#8a5a3a', '#4f6f7f', '#6b5a7a'][n % 3], '#a26a44'); [[-110, 0], [-48, 3], [10, 4], [62, 1], [116, 5]].forEach(([x, i]) => person(TROOP[i], x, 254 + (i % 2) * 9, { step: now * 9 + i, lean: 0.3, h1: [24, -60], h2: [-18, -46] })); person('barak', 206, 260, { step: now * 9, lean: 0.3, h1: [30, -62], h2: [-20, -48] }); blade(236, 198, -0.35, 1); S.dust(268, now * 4, 0.16); S.rain(now, 0.1); }); },
    /** 静下来了：地上是矛和空车，巴拉在找一个人 */
    after({ now, p }) { const v = cam(p, now); sky('noon', v, now, { sun: [330, 90, 14], hills: ['#a8907c', '#948068'] }); lens(v, 1, () => { plain(216, ['#b3986a', '#a88c60', '#9c8057']); for (let n = 0; n < 18; n++) { const x = -260 + n * 44, y = 224 + (n % 3) * 8; limb([[x, y], [x + 24, y - 4 + RN[n] * 9]], '#7a5636', 1.8); if (n % 4 === 1) put(x, y, 0.9, () => { box(-9, -10, 16, 9, '#454a58', 1); oval(0, -3, 5, 5, '#2c303b'); }, 0.5); } car(330, 250, 1.05, now, { go: 0, horse: 0, rot: 0.12 }); put(70, 250, 1, () => wheel(20, 0.4), 0); for (const [x, y, r] of [[120, 262, 1.4], [268, 266, 1.7], [30, 268, 1.2]]) { put(x, y, 1, () => { limb([[0, 0], [0, -70]], '#8a5a34', 2.8); poly([[-4, -70], [0, -86], [4, -70]], '#c9d0da'); }, r); } person('barak', 196, 252, { face: Math.sin(now * 0.8) > -0.2 ? 1 : -1, nod: 0.04, h1: [14, -36] }); blade(196 + (Math.sin(now * 0.8) > -0.2 ? 14 : -14), 216, 1.1, 1, Math.sin(now * 0.8) > -0.2 ? 1 : -1); for (let n = 0; n < 4; n++) { const u = mod(now * 0.1 + n / 4, 1); oval(332 + Math.sin(u * 5 + n) * 6, 200 - u * 50, 3 + u * 6, 3 + u * 6, `rgba(120,100,84,${0.24 * (1 - u)})`); } }); },
    /** 一个人跑在空地里 */
    run({ now, p }) { const v = cam(p, now); sky('noon', v, now, { sun: [120, 40, 15], hills: ['#b7a584', '#a3916e'] }); lens(v, 0.6, () => { plain(212, ['#c6ae74']); for (let n = 0; n < 4; n++) { const x = mod(n * 260 + now * 24, 1040) - 300; bush(x, 216, 0.6, '#8a8f5a'); } }); lens(v, 1, () => { plain(230, ['#cdb277', '#c2a56a']); for (let n = 0; n < 7; n++) { const x = mod(n * 140 + now * 92, 980) - 300; (n % 3 ? rock : bush)(x, 246 + (n % 2) * 18, 0.7, n % 3 ? undefined : '#8a8f5a'); } for (let n = 0; n < 6; n++) oval(232 + n * 34 + mod(now * 92, 34), 256, 5, 1.6, 'rgba(110,84,50,.4)'); person('siserabare', 205, 254, { face: -1, step: now * 9 + 4.57 + 0.4 * Math.sin(now * 18 + 9.14), lean: 0.36, h1: [34, -66], h2: [-26, -52], breath: Math.sin(now * 5) }); }); },
    tent: tentPlace('meet'), tentGuard: tentPlace('guard'), tentPeg: tentPlace('peg'), tentStill: tentPlace('eve'), tentBar: tentPlace('eve'), tentLast: tentPlace('last'),
    /** 巴拉走出来，收刀 */
    tentOut(a) { tentPlace('eve')({ ...a, p: { ...a.p, bar: -1, jx: 40, jin: 1 } }); const { now, p } = a, v = cam(p, now), u = 1 - p.dip; lens(v, 1, () => { const x = lerp(60, 176, u); const body = () => person('barak', x, lerp(TY + 1, 246, u), { step: u < 0.97 ? x * 0.12 : null, lean: 0.3 * (1 - ramp(u, 0.3, 0.7)), nod: 0.2 * ramp(u, 0.8, 1), h1: [12, -54], h2: [-2, -48] }); if (x < 106) doorClip(body); else { body(); if (u > 0.7) { const s = ramp(a.s, 3, 5.5); limb([[x - 4, 200], [x - 34, 226]], '#5a3a26', 7); if (s < 0.97) blade(x + lerp(16, 6, s), lerp(182, 192, s), Math.PI - 0.71, 0.8); else { limb([[x + 2, 195], [x + 10, 188]], '#6b4a30', 4.4); limb([[x - 2, 192], [x + 5, 200]], '#b98a4a', 3.2); } } } }); },
    inside, insideThirst: inside, insideRest: inside,
    /** 田里：埋了一半的铁轮子 */
    field({ now, p }) { const v = cam(p, now); sky('day', v, now, { sun: [90, 36, 13], hills: ['#8fa694', '#7c9479'] }); lens(v, 0.5, () => tabor(330, 204, 150, 76, '#86a072', '#769164')); lens(v, 1, () => { plain(214, ['#a9ae62', '#b59a62', '#a88c56']); S.wheat(-300, 60, 226, 34, now); S.wheat(330, 640, 226, 34, now); for (let n = 0; n < 5; n++) limb([[-900, 248 + n * 11], [1400, 246 + n * 11]], 'rgba(90,64,40,.2)', 3); const h = (x, f, w, t) => { const q = 0.5 + 0.5 * Math.sin(now * 2.4 + t); person(w, x, 240, { face: f, k: 0.95, lean: 0.22 + 0.2 * (1 - q), h1: [26, lerp(-36, -64, q)], h2: [18, lerp(-32, -58, q)] }); put(x + f * 25, 240 + lerp(-34, -61, q), 1, () => { limb([[-12, 8], [34, -8]], '#8a5a34', 3); poly([[32, -11], [40, 6], [35, 8], [28, -6]], '#7a6a5c'); }, lerp(0.8, -0.35, q), f); }; h(70, 1, 'man', 0); h(330, -1, 'woman2', 1.6); g.save(); g.beginPath(); g.rect(140, 180, 130, 78); g.clip(); put(206, 252, 1, () => wheel(33, 0.3)); g.restore(); poly([[160, 262], [172, 251], [206, 255], [238, 250], [254, 262]], '#8f7348'); limb([[188, 254], [184, 240]], '#7a9a56', 2); limb([[226, 253], [231, 238]], '#7a9a56', 2); const t = p.kick * Math.max(0, Math.sin(now * 2.6)); person('child', 158, 262, { k: 0.62, h1: [22, -46], nod: 0.24, lean: -0.06 * t, step: t > 0.05 ? 1.2 * t : null }); }); },
    /** 火边唱歌 */
    song({ now, p }) { const v = cam(p, now); sky('night', v, now, { sun: null, hills: ['#262b58', '#20244c'] }); lens(v, 0.5, () => tabor(330, 206, 170, 80, '#20244c')); lens(v, 1, () => { flat(224, '#322e4b'); glow(200, 236, 230, 0.45, '255,150,80'); const w = Math.sin(now * 2.2); [['man', -34], ['woman2', 4], ['brother', 44], ['elder', 82], ['woman', 318], ['servant', 356], ['man2', 396], ['joshua', 436]].forEach(([n, x], i) => person(n, x, 236 + (i % 2) * 7, { face: x < 200 ? 1 : -1, k: 0.95, nod: -0.06 + 0.04 * w, h1: i % 2 ? [22, -62 + w * 4] : [16, -48 + w * 3], h2: i % 2 ? [14, -60 - w * 4] : [14, -46 - w * 3] })); blaze(200, 254, 40, 46, now); limb([[180, 256], [220, 250]], '#5a3a2a', 6); limb([[182, 250], [222, 256]], '#6b4530', 6); person('deborah', 142, 248, { face: 1, nod: -0.16, h1: [26, -92 + w * 4], h2: [-8, -88 - w * 3] }); person('barak', 260, 248, { face: -1, nod: -0.14, h1: [24, -84 - w * 4], h2: [8, -56] }); }); },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
