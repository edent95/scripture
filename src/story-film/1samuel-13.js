// 《撒母耳记上》第 13 章，「讲成故事」的写法：一个王等一个人，等了七天，身边的人一天比一天少；他自己点着了祭坛的火，那个人就在这时候来了。
// 镜头：p 里的 cx、cy、z。扫罗戴金圈，高出一个头（k 1.2）；非利士人 = 灰蓝衣服、红白羽冠。刀全章只有两把：扫罗一把，约拿单一把。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';
import { feathered } from './shiloh-stage.js';

const MORE = {
  phil: { ...FOLK.soldier, skin: '#96603c', hair: '#1d1518', top: '#4a5f7a', cloth: '#56708f', shade: '#3b4c63', sash: '#e0b050', edge: '#d9c27a', beard: '#1d1518', armour: 1, turban: '#c9954a' },
  smith: { ...FOLK.man, skin: '#a56b45', top: '#5a4a48', cloth: '#6a5a54', shade: '#4d403c', sash: '#c2503c', gown: 0 }, farmer: { ...FOLK.brother, gown: 0 },
};
const TALL = 1.2, PH = '#56708f', PH2 = '#c2503c';

const GIL = { cx: 200, cy: 148, z: 0.9, d: 0, look: 0, fire: 0, lamb: 0, order: 0, sam: 0, meet: 0, plead: 0, scold: 0, crown: 0, go: 0, count: 0 };
const RIDGE = { cx: 200, cy: 150, z: 0.8, raid: 0, look: 0 };
const START = {
  pick: { cx: 200, cy: 150, z: 0.8, home: 0 }, post: { cx: 200, cy: 140, z: 0.8, hit: 0 }, horn: { cx: 200, cy: 140, z: 1 }, news: { cx: 200, cy: 150, z: 1.1 },
  gather: GIL, wait: GIL, seventh: { ...GIL, d: 7 }, after: { ...GIL, d: 7, fire: 1, lamb: 2, meet: 1, sam: 1 },
  sand: { cx: 200, cy: 150, z: 1, near: 0 }, hide: { cx: 40, cy: 170, z: 1.2 }, cross: { cx: 200, cy: 150, z: 1 }, line: { cx: 200, cy: 150, z: 1, out: 0 },
  ridge: RIDGE, ridgeB: { ...RIDGE, raid: 1 }, tools: { cx: 60, cy: 170, z: 1.5 }, forge: { cx: 200, cy: 150, z: 1.1, pay: 0 }, cold: { cx: 200, cy: 150, z: 1.1 }, pass: { cx: 200, cy: 140, z: 0.9, near: 0 },
};
export const BEATS = chain(START, [
  ['扫罗真的作起王来了', 'pick', 6, { cx: 200, cy: 148, z: 1.25 }],
  ['他挑了三千人留在身边', 'pick', 7, { cx: 220, cy: 146, z: 0.72, home: 1 }],
  ['非利士人的兵驻着', 'post', 6, { cx: 220, cy: 116, z: 1 }],
  ['先动手的是约拿单', 'post', 8, { cx: 190, cy: 128, z: 1.3, hit: 1 }],
  ['扫罗叫人在全地吹起号角', 'horn', 8, { cx: 214, cy: 130, z: 1.2 }],
  ['消息一个村子一个村子地传', 'news', 7, { cx: 200, cy: 160, z: 1.45 }],
  ['百姓被召集到吉甲', 'gather', 7, { cx: 200, cy: 144, z: 0.74 }],
  ['非利士人来了', 'sand', 8, { cx: 230, cy: 150, z: 0.8 }],
  ['他们在密抹安营', 'sand', 6, { cx: 330, cy: 176, z: 1.35 }],
  ['往下看，看不到头', 'sand', 6, { cx: 90, cy: 160, z: 1.7, near: 1 }],
  ['他们开始躲', 'hide', 9, { cx: 330, cy: 164, z: 1.05 }],
  ['有些人趁着天黑', 'cross', 7, { cx: 214, cy: 162, z: 1.3 }],
  ['扫罗还在吉甲，所有的', 'gather', 7, { cx: 216, cy: 154, z: 1.35, look: 1 }],
  ['他不能走。当年倒油的那天', 'wait', 7, { cx: 250, cy: 140, z: 1.8, look: 1 }],
  ['扫罗先看路，再数人', 'wait', 7, { d: 1, cx: 330, cy: 136, z: 0.95, look: 1 }],
  ['第三天，帐篷少了一排', 'wait', 7, { d: 3, cx: 100, cy: 150, z: 0.9, look: 0 }],
  ['第五天，天亮的时候', 'wait', 7, { d: 5, cx: -56, cy: 168, z: 1.4 }],
  ['第七天到了', 'wait', 7, { d: 7, cx: 220, cy: 142, z: 0.7, look: 1 }],
  ['祭坛早就搭好了', 'seventh', 7, { cx: 300, cy: 160, z: 1.35, look: 1 }],
  ['要是再等一天', 'seventh', 6, { cx: 226, cy: 134, z: 2.5, look: 0 }],
  ['带到我这里来', 'seventh', 6, { cx: 236, cy: 160, z: 1.6, look: 0, order: 1, lamb: 1 }],
  ['他自己献上了燔祭', 'seventh', 8, { cx: 266, cy: 146, z: 1.45, order: 0, fire: 1, lamb: 2, look: 1 }],
  ['烟还在往上升', 'seventh', 8, { cx: 380, cy: 134, z: 0.95, fire: 1, lamb: 2, sam: 0.55, look: 1 }],
  ['扫罗赶紧走出去迎接他', 'seventh', 7, { cx: 396, cy: 156, z: 1.45, meet: 1, sam: 1, look: 1 }],
  ['撒母耳看着他身后那道烟', 'after', 6, { cx: 382, cy: 128, z: 1.05, scold: 0 }],
  ['扫罗一口气说出来', 'after', 7, { cx: 400, cy: 154, z: 1.75, plead: 1 }],
  ['他怕敌人马上就要打下来', 'sand', 6, { cx: 250, cy: 166, z: 1.05, near: 0 }],
  ['所以我勉强自己', 'after', 6, { cx: 384, cy: 142, z: 2.3, plead: 0.4 }],
  ['撒母耳来晚了', 'after', 6, { cx: 432, cy: 146, z: 2.3, plead: 0 }],
  ['你做了糊涂事', 'after', 6, { cx: 412, cy: 150, z: 1.6, scold: 1 }],
  ['扫罗的王位会传给儿子', 'line', 8, { cx: 290, cy: 150, z: 0.95 }],
  ['现在你的王权不能长久', 'line', 7, { cx: 130, cy: 156, z: 1.5, out: 1 }],
  ['已经为自己寻到一个', 'after', 7, { cx: 420, cy: 140, z: 1.25, scold: 0.7 }],
  ['扫罗抬起手，摸了摸', 'after', 7, { cx: 376, cy: 122, z: 3, scold: 0, crown: 1 }],
  ['撒母耳拿起手杖，沿着', 'after', 8, { cx: 440, cy: 140, z: 0.95, crown: 0, go: 1 }],
  ['扫罗去数剩下的人', 'after', 7, { cx: 230, cy: 148, z: 0.82, go: 1, count: 1 }],
  ['隔着一道深谷', 'ridge', 8, { cx: 296, cy: 150, z: 0.74 }],
  ['他们派人出去抢', 'ridge', 8, { cx: 470, cy: 140, z: 0.95, raid: 1 }],
  ['看着三道尘土越走越远', 'ridgeB', 6, { cx: 214, cy: 156, z: 1.1 }],
  ['看一看他们手里拿的东西', 'tools', 8, { cx: 260, cy: 172, z: 1.75 }],
  ['全地找不到一个铁匠', 'cold', 7, { cx: 200, cy: 160, z: 1.4 }],
  ['也得下山去找非利士人磨', 'forge', 7, { cx: 250, cy: 160, z: 1.4 }],
  ['要付一皮姆银子', 'forge', 6, { cx: 172, cy: 182, z: 2.9, pay: 1 }],
  ['这六百人手里', 'tools', 6, { cx: 300, cy: 150, z: 0.95 }],
  ['全军只有两个人有', 'ridgeB', 7, { cx: 66, cy: 166, z: 1.9, look: 1 }],
  ['守住了密抹的隘口', 'pass', 8, { cx: 260, cy: 140, z: 0.85 }],
  ['约拿单也在看', 'pass', 6, { cx: 76, cy: 152, z: 1.7, near: 0 }],
  ['约拿单的手，按在刀上', 'pass', 8, { cx: 112, cy: 176, z: 3, near: 1 }],
]);

const sets = (K) => {
  const { g } = K, S = feathered(bibleStage(K, MORE), ['phil']), { poly, limb, box, oval, glow, fade, put, wash, lens, person, blaze, oil, tree, cam, flat, sky, house, bush, rock, sheep, altar, staff, stars, ridge } = S;
  const br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5, ov = (x) => ((x % 1) + 1) % 1;
  /** 远处的一个百姓：长袍、头；stick 拿一根棍子 */
  const mini = (x, y, k, c, stick = 0, lean = 0) => { poly([[x - 2.6 * k + lean, y - 14 * k], [x + 2.6 * k + lean, y - 14 * k], [x + 4 * k, y], [x - 4 * k, y]], c); oval(x + lean * 1.2, y - 16.6 * k, 2.6 * k, 2.8 * k, '#9a623f'); oval(x + lean * 1.2 - 0.5 * k, y - 18 * k, 2.8 * k, 1.9 * k, '#2e2020'); if (stick) limb([[x + 4.6 * k, y], [x + 5.4 * k, y - 22 * k]], '#8a5a34', 0.9 * k); };
  const ROBE = ['#c9b48a', '#8a9a8f', '#a86a5a', '#5f7f8f', '#b98a4a', '#7a6a86', '#d8c9a8'];
  /** 一群小人：x0–x1，从 y 起 rows 排，gap 一个多宽 */
  const throng = (x0, x1, y, rows, gap, now, { k = 0.9, step = 9, stick = 0, move = 0, o = 0 } = {}) => { for (let r = 0; r < rows; r++) for (let x = x0 + (r % 2) * gap * 0.5, n = 0; x < x1; x += gap, n++) { const i = (r * 37 + n * 7 + o) % 300; mini(x + (RN[i] - 0.5) * gap * 0.7, y + r * step + RN[i + 200] * 3 - (move ? Math.abs(Math.sin(now * 5 + i)) * 1.6 : 0), k * (1 + r * 0.09), ROBE[i % 7], stick && i % 3 === 0); } };
  /** 军营里的小帐篷 */
  const camp = (x, y, k, c = '#7a2f34', d = '#5a2028', lit = 0) => put(x, y, k, () => { poly([[-26, 0], [0, -32], [26, 0]], c); poly([[0, -32], [26, 0], [9, 0]], d); poly([[-6, 0], [0, -17], [5, 0]], lit ? '#f4b860' : '#2a1418'); limb([[0, -32], [0, -39]], '#c9a26a', 1.6); });
  const night = (a, c = '8,10,34') => { if (a > 0.01) { g.fillStyle = `rgba(${c},${a})`; g.fillRect(-1600, -900, 3600, 2200); } };
  /** 一把刀，手柄在 (x, y)，刀尖朝 rot（0 = 朝下）；pouch 1 插在鞘里 */
  const sword = (x, y, k = 1, rot = 0, pouch = 1) => put(x, y, k, () => { limb([[0, 4], [0, 38]], pouch ? '#5a3424' : '#dfe3e2', 5.4); if (pouch) limb([[0, 34], [0, 39]], '#e8cf9a', 5.6); limb([[-6, 2], [6, 2]], '#e8cf9a', 3); limb([[0, 0], [0, -9]], '#7a4c2c', 3.8); oval(0, -11, 3, 3, '#e8cf9a'); }, rot);
  /** 锄头 / 斧头 / 赶牛棍，立在 (x, y)，高 h */
  const tool = (kind, x, y, h, f = 1) => { limb([[x, y], [x, y - h]], '#8a5a34', 3.4); if (kind === 0) poly([[x - 3 * f, y - h - 1], [x + 17 * f, y - h + 3], [x + 19 * f, y - h + 10], [x - 3 * f, y - h + 6]], '#8f8a84'); else if (kind === 1) poly([[x - 2 * f, y - h + 3], [x + 11 * f, y - h - 3], [x + 14 * f, y - h + 8], [x + 11 * f, y - h + 15], [x - 2 * f, y - h + 11]], '#9a958e'); else limb([[x, y - h], [x, y - h - 8]], '#b8b2a8', 2.2); };
  const phil = (x, y, k, m = 0) => { box(x - 2.8 * k, y - 13 * k - m, 5.6 * k, 13 * k, PH, 2 * k); oval(x, y - 15.6 * k - m, 2.6 * k, 2.8 * k, '#a8714a'); poly([[x - 3 * k, y - 16.6 * k - m], [x - 2.6 * k, y - 21 * k - m], [x + 2.6 * k, y - 21 * k - m], [x + 3 * k, y - 16.6 * k - m]], PH2); limb([[x + 4.4 * k, y - m], [x + 4.4 * k, y - 27 * k - m]], '#d8b777', 0.8 * k); };
  const chariot = (x, y, k, now) => put(x, y, k, () => { S.steed(34, 0, 0.62, now, '#d8c4a8', '#b09a80'); limb([[-10, -16], [20, -24]], '#6b4530', 3); poly([[-32, -30], [-8, -30], [-6, -10], [-32, -10]], '#8c5a3a'); limb([[-32, -30], [-8, -30]], '#e0b060', 2.4); put(-20, -10, 1.3, () => phil(0, 0, 1.4)); oval(-20, -9, 11, 11, '#4a2f24'); oval(-20, -9, 7.6, 7.6, '#a8784a'); for (let n = 0; n < 3; n++) { const t = n * 1.047 + now; limb([[-20 - Math.cos(t) * 9, -9 - Math.sin(t) * 9], [-20 + Math.cos(t) * 9, -9 + Math.sin(t) * 9]], '#4a2f24', 1.8); } });
  /** 吉甲：左边营地，中间扫罗，右边祭坛和那条路。d 过到第几天 */
  const gil = ({ s, now, p, B }) => {
    const v = cam(p, now), day = B.set === 'wait' ? p.d : B.set === 'gather' ? 0 : 7, late = B.set === 'seventh' || B.set === 'after'; sky(late ? 'dusk' : 'day', v, now, { sun: late ? [430, 132, 17] : null, hills: late ? ['#a0626a', '#7c4c5c'] : ['#a9b08c', '#8f9a70'], y: 178 });
    if (!late) { const f = ov(day + 0.25); lens(v, 0.14, () => { const x = lerp(-60, 480, f), y = 120 - Math.sin(f * Math.PI) * 90; glow(x, y, 110, 0.6, '255,226,160'); oval(x, y, 15, 15, '#ffeebd'); }); }
    const left = cl(1 - day / 7.6);
    lens(v, 1, () => {
      const G = late ? '#a5805a' : '#b7aa72', RD = late ? '#c49c72' : '#dcc99a'; flat(196, G); for (const [a, b, w0, w1] of [[[430, 262], [560, 236], 34, 22], [[560, 236], [500, 214], 22, 12], [[500, 214], [590, 200], 12, 6], [[590, 200], [560, 192], 6, 3]]) poly([[a[0], a[1] - w0 / 3], [b[0], b[1] - w1 / 3], [b[0], b[1] + w1 / 3], [a[0], a[1] + w0 / 3]], RD); poly([[150, 252], [432, 250], [432, 274], [150, 276]], RD);
      for (let n = 0; n < 7; n++) put(120 + n * 38, 212 - Math.sin((n / 6) * Math.PI) * 4, 0.74, () => { poly([[-10, 0], [-11, -24], [-5, -32], [6, -30], [11, -14], [10, 0]], '#a39a8c'); poly([[3, 0], [5, -30], [11, -14], [10, 0]], '#847b6e'); });
      // 帐篷一排一排地少
      for (let r = 0; r < 4; r++) for (let n = 0; n < 9; n++) { const i = r * 9 + n, gone = cl((day - (3 - r) * 1.7 - 1.3 - RN[i] * 0.5) * 2); const x = 96 - n * 50 - r * 16, y = 212 + r * 15; if (gone < 0.5) camp(x, y, 0.92, i % 3 ? '#c4ae86' : '#a8926c', i % 3 ? '#a08a66' : '#86724f'); else if (n % 2 === 0) { oval(x, y, 9, 2.6, '#6a5a4c'); if (day < 6.6) for (let q = 0; q < 2; q++) { const u = ov(now * 0.18 + q / 2 + n * 0.2); oval(x + Math.sin(u * 5) * 4, y - 4 - u * 36, 2.6 + u * 4, 3 + u * 4, `rgba(120,112,112,${0.32 * (1 - u)})`); } } }
      for (let i = 0; i < 90; i++) if (RN[i + 300] < left * 1.05 || i < (late && p.count > 0.02 ? 40 : 14)) mini(130 - RN[i] * 420, 222 + RN[i + 100] * 46, 1.25, ROBE[i % 7]);
      // 几个近处的人：一天天走掉
      [['man', 120, 6.4], ['brother2', 84, 9], ['man2', 46, 4.4], ['servant', 6, 2.6], ['brother', -34, 4.9]].forEach(([w, x, q], n) => { const u = cl(day - q + 0.5); if (u < 1 && !(late && q < 7)) person(w, x - u * 260, 262 + (n % 2) * 5, { k: 0.97, face: u > 0.02 ? -1 : 1, step: u > 0.02 ? now * 5 : null, breath: br(now, n), nod: 0.1, lean: B.set === 'gather' && p.look > 0.5 ? 0.1 + Math.sin(now * 13 + n) * 0.012 : 0, h1: [12, -46], h2: [9, -44] }); });
      // 祭坛
      const ax = 318; altar(ax, 246, 1.15, now); if (p.fire > 0.02) { blaze(ax, 206, 34, 40 * p.fire, now); for (let n = 0; n < 16; n++) { const u = ov(now * 0.07 + n / 16); oval(ax + Math.sin(u * 5 + n) * (4 + u * 16) + u * 26, 178 - u * 210, 5 + u * 17, 6 + u * 15, `rgba(${late ? '206,184,190' : '150,140,140'},${0.42 * p.fire * (1 - u)})`); } }
      const L1 = p.lamb; if (day > 0.4 && L1 < 1.5) { const x = lerp(362, 292, cl(L1)); sheep(x, 262, 1, now, '#f2ead9', -1); if (L1 < 0.1) { limb([[366, 262], [366, 236]], '#8a5a34', 3); limb([[352, 246], [366, 242]], '#c9a26a', 1.6); } else person('servant', x + 34, 264, { k: 0.97, face: -1, step: L1 < 0.97 ? now * 5 : null, h1: [26, -30], breath: br(now) }); }
      // 撒母耳从路上来
      const u = p.sam; if (u > 0.02 && !(p.go > 0.98)) { const out = ramp(p.go, 0.05, 1), t = cl(u * (1 - out * 0.8)), pts = [[560, 193, 0.14], [590, 200, 0.2], [500, 216, 0.38], [560, 238, 0.66], [454, 262, 1]], q = t * 3.999, i = Math.floor(q), k = q - i, a = pts[i], b = pts[i + 1], x = lerp(a[0], b[0], k), y = lerp(a[1], b[1], k), z = lerp(a[2], b[2], k), f = out > 0.01 ? 1 : i === 0 || i === 2 ? 1 : -1, wk = (u < 0.98 && Math.abs(u - (B.p.sam ?? 0)) > 0.01) || (out > 0.01 && out < 0.99); person('samuel', x, y, { k: z, face: out > 0.01 ? 1 : wk ? f : -1, step: wk ? now * 4.6 : null, breath: br(now, 1), h1: p.scold > 0.05 ? [lerp(17, 34, p.scold), lerp(-56, -84 + Math.sin(now * 2.2) * 3, p.scold)] : [17, -56], nod: 0.03 }); if (p.scold < 0.05) staff(x + (out > 0.01 ? 1 : wk ? f : -1) * 17 * z, y, 100 * z, 0); else staff(x + 8, y + 2, 100, 0); }
      // 扫罗
      const sx = lerp(230, 376, p.meet), wk = p.meet > 0.02 && p.meet < 0.98, f = p.count > 0.4 ? -1 : p.meet > 0.02 || p.look > 0.5 ? 1 : -1, C = p.crown, O = p.order, PL = p.plead, F = B.at.startsWith('他自己献上') ? 1 : 0, hx = F ? 268 : sx; person('saul', hx, 264, { k: TALL, face: f, step: wk ? now * 7 : null, breath: br(now) * (1 + PL * 2), lean: wk ? 0.14 : PL * 0.1, nod: B.at.startsWith('要是再等') ? 0.32 : p.scold * 0.22, h1: C > 0.02 ? [lerp(8, 9, C), lerp(-42, -112, C)] : F ? [34, -72 + Math.sin(now * 2) * 2] : PL > 0.02 ? [lerp(8, 34, PL), lerp(-42, -64 - Math.sin(now * 3.4) * 7, PL)] : O > 0.02 ? [lerp(8, 34, O), lerp(-42, -78, O)] : p.look > 0.5 && !p.meet && (B.set === 'wait' || p.sam > 0.02) ? [13, -103] : [8, -42], h2: PL > 0.02 ? [lerp(-4, 26, PL), lerp(-42, -52 + Math.sin(now * 3.4) * 6, PL)] : null }); if (f > 0) sword(hx - 9, 206, 1.1, 0.3); else sword(hx + 9, 206, 1.1, -0.3); if (F) { limb([[hx + 41, 180], [hx + 52, 172]], '#8a5a34', 4); blaze(hx + 53, 173, 9, 14, now); }
    });
    if (B.set === 'wait') { const f = ov(day + 0.25), dark = cl((Math.abs(f - 0.5) - 0.36) * 8); night(0.62 * dark, '14,14,44'); }
  };
  const ridgeSet = ({ s, now, p, B }) => {
    const v = cam(p, now); sky('day', v, now, { sun: [250, 44, 14], hills: ['#a9b08c', '#8f9a70'], y: 176 });
    lens(v, 0.8, () => { poly([[250, 900], [330, 214], [400, 196], [1700, 190], [1900, 900]], '#a8956a'); poly([[250, 900], [330, 214], [400, 196], [390, 240], [330, 900]], '#8a7650'); for (let r = 0; r < 3; r++) for (let n = 0; n < 14; n++) camp(410 + n * 34 + r * 12, 204 + r * 13, 0.5 + r * 0.07, n % 3 ? '#5f7894' : '#7a4a4a', n % 3 ? '#465a72' : '#5c3436'); for (let n = 0; n < 60; n++) phil(400 + n * 10 + RN[n] * 6, 206 + (n % 4) * 10, 0.72);
      if (p.raid > 0.02) [[430, 196, 330, 172], [520, 236, 600, 250], [560, 194, 700, 168]].forEach(([x0, y0, x1, y1], q) => { const u = p.raid * (0.75 + 0.25 * cl(s / 8)); for (let n = 0; n < 15; n++) { const k = cl(u - n * 0.035), x = lerp(x0, x1, k), y = lerp(y0, y1, k); phil(x + (n % 2) * 4, y + (n % 3) * 2, 0.8, Math.abs(Math.sin(now * 6 + n)) * 1.2); } for (let n = 0; n < 6; n++) { const k = u * (n / 6); oval(lerp(x0, x1, k), lerp(y0, y1, k) - 5, 15 + n * 2, 5 + n, `rgba(236,214,170,${0.42})`); } }); });
    lens(v, 1, () => { poly([[-1500, 900], [-1500, 222], [190, 224], [236, 240], [262, 300], [290, 900]], '#b59d68'); poly([[190, 224], [236, 240], [262, 300], [290, 900], [220, 900], [214, 290]], '#94804f'); throng(-560, 30, 236, 3, 17, now, { k: 1.25 });
      [['brother2', 4, 0], ['man', -34, 1], ['man2', -72, 2], ['brother', -110, 0]].forEach(([w, x, t], n) => { person(w, x, 262 + (n % 2) * 5, { k: 0.97, face: 1, breath: br(now, n), h1: [16, -52] }); tool(t, x + 16, 264 + (n % 2) * 5, 96 - t * 8); });
      person('saul', 60, 264, { k: TALL, face: 1, breath: br(now), h1: p.look > 0.5 ? [9, -49] : [8, -42] }); sword(p.look > 0.5 ? 71 : 50, 207, 1.15, p.look > 0.5 ? -0.16 : 0.3); person('jonathan', 116, 262, { k: 1.04, face: 1, breath: br(now, 2), h1: p.look > 0.5 ? [9, -49] : [8, -42] }); sword(p.look > 0.5 ? 126 : 107, 213, 1.05, p.look > 0.5 ? -0.16 : 0.3); });
  };
  return {
    gather: gil, wait: gil, seventh: gil, after: gil, ridge: ridgeSet, ridgeB: ridgeSet,
    /** 扫罗和约拿单站在挑出来的人前面，别的人回家 */
    pick({ now, p }) {
      const v = cam(p, now), h = p.home; sky('day', v, now, { sun: [80, 48, 14], hills: ['#a9b08c', '#8f9a70'], y: 178 }); lens(v, 1, () => { flat(196, '#b7aa72'); throng(-80, 180, 214, 4, 13, now, { k: 1.05, stick: 1 }); throng(256, 380, 214, 4, 13, now, { k: 1.05, stick: 1, o: 30 }); for (let n = 0; n < 34; n++) { const x = 440 + (n % 17) * 15 + h * 90, y = 214 + Math.floor(n / 17) * 14; mini(x, y - h * Math.abs(Math.sin(now * 5 + n)) * 1.4, 1.1, ROBE[n % 7]); } person('saul', 190, 260, { k: TALL, face: 1, breath: br(now), h1: [lerp(10, 32, h), lerp(-46, -78, h)] }); sword(180, 204, 1.1, 0.3); person('jonathan', 264, 258, { k: 1.04, face: -1, breath: br(now, 2), h1: [12, -46] }); sword(273, 208, 1, -0.3); [['man', 126], ['brother', 92], ['man2', 326], ['brother2', 362]].forEach(([w, x], n) => person(w, x, 252, { k: 0.97, face: x < 200 ? 1 : -1, breath: br(now, n) })); });
    },
    /** 山头上的驻军；hit 1 约拿单冲上去，旗倒了 */
    post({ s, now, p }) {
      const v = cam(p, now), h = p.hit; sky('dawn', v, now, { sun: [60, 140, 16], hills: ['#a87a7a', '#8a6464'], y: 190 }); lens(v, 1, () => { flat(236, '#8f7a58'); poly([[-60, 900], [-20, 236], [110, 176], [180, 158], [360, 158], [430, 190], [560, 240], [640, 900]], '#a08a62'); poly([[430, 190], [560, 240], [640, 900], [440, 900]], '#86724e'); box(226, 104, 104, 56, '#8c7a68', 2); for (let n = 0; n < 5; n++) box(226 + n * 22, 95, 14, 11, '#8c7a68'); box(262, 128, 24, 32, '#3a2c2c', 3); const f = ramp(h, 0.65, 1); put(318, 104, 1, () => S.banner(0, 0, 62, '#4a6f9a', now), f * 1.7); for (let n = 0; n < 7; n++) { const r = ramp(h, 0.4 + n * 0.06, 1); phil(232 + n * 17 + r * (150 + n * 12), 166 + r * 34, 1.5, r > 0.02 ? Math.abs(Math.sin(now * 7 + n)) * 2 : 0); }
        const x = lerp(20, 208, h), y = lerp(236, 164, ramp(h, 0.1, 0.85)); for (let n = 0; n < 30; n++) { const xx = x - 24 - (n % 10) * 13, yy = lerp(238, y, cl(1 - (n % 10) * 0.09)) + Math.floor(n / 10) * 11; mini(xx, yy + 6 - Math.abs(Math.sin(now * 7 + n)) * 2, 1.35, ROBE[n % 7], n % 2 === 0); } if (h > 0.02) { person('jonathan', x, y + 6, { k: 0.72, face: 1, lean: 0.2, step: h < 0.98 ? now * 8 : null, h1: [22, -104], breath: br(now) }); put(x + 16, y - 70, 0.72, () => sword(0, 0, 1.1, Math.PI + 0.4, 0)); } });
    },
    /** 山顶吹号角，一座山接一座山 */
    horn({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [330, 110, 19], hills: ['#a0626a', '#7c4c5c'], y: 190 }); for (const [x, y, k, o] of [[380, 176, 0.26, 1.4], [40, 170, 0.22, 2.6]]) lens(v, 0.5, () => person('man', x, y, { k, face: x > 200 ? 1 : -1, h1: [22, -92], breath: br(now, o) })); lens(v, 1, () => { poly([[-1500, 900], [-300, 300], [60, 244], [170, 226], [262, 226], [400, 262], [900, 330], [1900, 900]], '#5c3c4a'); person('servant', 196, 230, { k: 1.06, face: 1, lean: -0.08, nod: -0.14, breath: br(now) * 2.4, h1: [30, -96], h2: [16, -88] }); g.beginPath(); g.moveTo(206, 130); g.quadraticCurveTo(232, 140, 246, 128); g.quadraticCurveTo(258, 116, 256, 96); g.lineTo(272, 98); g.quadraticCurveTo(272, 126, 252, 140); g.quadraticCurveTo(232, 150, 205, 134); g.closePath(); g.fillStyle = '#e9d7ae'; g.fill(); limb([[256, 97], [272, 99]], '#b98d5a', 3); limb([[228, 138], [231, 146]], '#b98d5a', 3); person('saul', 126, 238, { k: TALL, face: 1, breath: br(now) }); sword(116, 181, 1.1, 0.3); for (let n = 0; n < 4; n++) { const u = ov(now * 0.3 + n / 4), x = 280 + u * 90, y = 96 - u * 26; limb([[x, y - 5 - u * 9], [x + 12 + u * 10, y - 9 - u * 15]], `rgba(255,232,190,${0.7 * (1 - u)})`, 2.4); limb([[x + 4, y + 4], [x + 20 + u * 12, y + 4]], `rgba(255,232,190,${0.7 * (1 - u)})`, 2.4); limb([[x - 2, y + 13 + u * 6], [x + 12 + u * 10, y + 18 + u * 12]], `rgba(255,232,190,${0.7 * (1 - u)})`, 2.4); } });
    },
    /** 井边，一个说给另一个 */
    news({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [320, 46, 14], y: 192, hills: ['#a9b08c', '#8f9a70'] }); lens(v, 1, () => { flat(214, '#c8a878'); house(50, 218, 1.1, 0); house(372, 218, 1.1, 0, '#cfae84', '#a98a62'); S.well(204, 250, 1.1); person('woman', 156, 254, { k: 0.97, face: 1, lean: 0.12, breath: br(now), h1: [26, -72 + Math.sin(now * 3) * 5] }); person('woman2', 252, 254, { k: 0.97, face: -1, breath: br(now, 1), h1: [13, -90] }); S.jar(280, 256, 0.9); person('man', 98, 250, { k: 0.97, face: 1, breath: br(now, 2), h1: [24, -56] }); person('elder', 306, 252, { k: 0.97, face: -1, breath: br(now, 3) }); person('child', 330 + Math.sin(now) * 4, 256, { k: 0.64, face: 1, lean: 0.2, step: now * 7, h1: [18, -66] }); });
    },
    /** 从山上往下看：军队像海边的沙子 */
    sand({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: null, hills: ['#c0a878', '#a88f60'], y: 128 }); lens(v, 0.85, () => { flat(138, '#c9ab74'); for (let r = 0; r < 13; r++) { const k = 0.32 + r * 0.085, y = 144 + r * r * 0.62 + r * 1.4, gap = 6 + r * 1.35; for (let x = -330, n = 0; x < 900; x += gap, n++) { const i = (r * 53 + n) % 400; if (r < 6) { box(x + RN[i] * gap * 0.5, y - 9 * k, 4.4 * k, 9 * k, i % 3 ? '#56708f' : '#4a5f7a'); box(x + RN[i] * gap * 0.5, y - 13 * k, 4.4 * k, 4 * k, PH2); } else if (n % 2 === r % 2) phil(x + RN[i] * gap * 0.5, y, k * 1.05); } } for (const [x, y] of [[250, 238], [368, 246], [486, 238]]) chariot(x + Math.sin(now * 0.6 + x) * 3, y, 0.9, now); for (let n = 0; n < 7; n++) S.banner(130 + n * 74, 176 + (n % 3) * 12, 40, n % 2 ? '#4a6f9a' : '#c2503c', now); S.dust(160, now, 0.2, '240,220,180'); });
      lens(v, 1.15, () => { poly([[-1500, 900], [-1500, 212], [60, 218], [128, 236], [176, 276], [220, 900]], '#7a6a48'); [['man', 92, 238], ['brother', 54, 234], ['man2', 14, 232]].forEach(([w, x, y], n) => person(w, x, y + 8, { k: 0.86, face: 1, lean: p.near * -0.08, breath: br(now, n) * 1.6, h1: n === 0 ? [13, -102] : n === 1 ? [22, -60] : [10, -44] })); });
    },
    /** 山的剖面：山洞、荆棘丛、石缝、水坑里都是人 */
    hide({ s, now, p }) {
      const v = { cx: lerp(60, 390, ramp(s, 0.6, 8)), cy: 164, z: 1.15 }; void p; sky('dusk', v, now, { hills: ['#a0626a', '#7c4c5c'], y: 150 }); lens(v, 1, () => { poly([[-1500, 900], [-1500, 170], [-60, 150], [40, 112], [180, 122], [250, 176], [420, 190], [560, 176], [660, 150], [1900, 170], [1900, 900]], '#8f7458'); for (let n = 0; n < 30; n++) box(-240 + n * 32 + RN[n] * 14, 210 + RN[n + 40] * 80, 24, 4, 'rgba(60,40,30,.2)', 2);
        // 山洞
        g.beginPath(); g.moveTo(4, 244); g.quadraticCurveTo(0, 150, 74, 148); g.quadraticCurveTo(146, 150, 142, 244); g.closePath(); g.fillStyle = '#2c2028'; g.fill(); [['woman', 42, 1], ['child', 66, 1], ['elder', 104, -1]].forEach(([w, x, f], n) => person(w, x, 240, { k: w === 'child' ? 0.5 : 0.74, face: f, sit: w === 'child' ? 0 : 1, seat: 10, legs: 'cross', nod: 0.2, breath: br(now, n) * 1.6 }));
        // 荆棘丛
        person('brother2', 208, 226, { k: 0.72, face: -1, sit: 1, seat: 8, lean: 0.4, nod: 0.2 }); for (let n = 0; n < 15; n++) { const x = 172 + n * 5.4, w = Math.sin(now * 1.4 + n) * 2; limb([[x, 232], [x - 6 + w, 206], [x + 4 + w, 180 + RN[n] * 12]], n % 2 ? '#5d6a3f' : '#4a5533', 3); limb([[x - 5 + w, 208], [x - 13 + w, 200]], '#4a5533', 2); limb([[x + w, 196], [x + 9 + w, 190]], '#5d6a3f', 2); }
        // 石头缝
        poly([[276, 250], [284, 172], [306, 160], [318, 250]], '#a58c70'); poly([[352, 250], [346, 164], [376, 170], [392, 250]], '#a58c70'); box(316, 176, 34, 76, '#2c2028'); person('man2', 333, 250, { k: 0.72, face: 1, lean: 0.06, h1: [9, -70], h2: [7, -46] }); poly([[352, 250], [346, 164], [360, 168], [366, 250]], '#8c7459');
        // 水坑：瓶子形状的地洞
        g.beginPath(); g.moveTo(450, 186); g.lineTo(452, 214); g.quadraticCurveTo(412, 226, 420, 272); g.lineTo(526, 272); g.quadraticCurveTo(532, 226, 486, 214); g.lineTo(488, 184); g.closePath(); g.fillStyle = '#2c2028'; g.fill(); box(421, 262, 104, 11, '#3f5a70'); person('man', 450, 268, { k: 0.52, face: 1, breath: br(now), nod: -0.4 }); person('woman2', 492, 268, { k: 0.52, face: -1, breath: br(now, 1), nod: -0.3 }); limb([[444, 187], [456, 184]], '#a89078', 6); limb([[482, 184], [496, 187]], '#a89078', 6); });
    },
    /** 夜里往河东逃 */
    cross({ s, now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [100, 36, 13], hills: ['#2a3158', '#20264a'], y: 184 }); lens(v, 1, () => { flat(198, '#2a3448'); poly([[-1500, 210], [1900, 204], [1900, 268], [-1500, 272]], '#2f4a74'); for (let n = 0; n < 24; n++) { const x = -260 + ((n * 47 + now * 20) % 940); limb([[x, 216 + (n % 6) * 9], [x + 22, 216 + (n % 6) * 9]], 'rgba(190,210,240,.4)', 1.8); } for (let n = 0; n < 18; n++) { const x = -260 + n * 30 + s * 6; mini(x, 214 + (n % 3) * 3, 1.05, '#4a5270'); } [['man', 0], ['woman', 48], ['child', 82], ['servant', 126]].forEach(([w, o], n) => { const x = lerp(260, 330, cl(s / 9)) - o, y = w === 'child' ? 240 : 256; person(w, x, y, { k: w === 'child' ? 0.6 : 0.97, face: 1, lean: 0.18, step: now * 4.6 + n, h1: w === 'woman' ? [-20, -70] : [24, -64], h2: w === 'man' ? [10, -84] : null }); if (w === 'man') { oval(x + 2, 164, 17, 11, '#a88a5a'); limb([[x - 8, 156], [x + 10, 172]], '#7a5230', 2.4); } }); { const x0 = lerp(260, 330, cl(s / 9)); poly([[x0 - 160, 238], [x0 + 34, 236], [x0 + 60, 264], [x0 - 190, 266]], '#2f4a74'); for (let n = 0; n < 6; n++) limb([[x0 - 150 + n * 34, 239 + (n % 2) * 6], [x0 - 128 + n * 34, 238 + (n % 2) * 6]], 'rgba(235,240,246,.6)', 2); } poly([[-1500, 274], [1900, 268], [1900, 900], [-1500, 900]], '#222c40'); });
    },
    /** 王座一个接一个传下去；out 1：后面的一个个暗掉 */
    line({ now, p }) {
      const v = cam(p, now), o = p.out; wash(['#2a1c34', '#5a3a4c', '#8a5a54']); lens(v, 0.5, () => { for (let n = -5; n < 16; n++) { box(n * 84, -200, 22, 430, '#4a3044'); box(n * 84 - 5, 40, 32, 8, '#5e3e50'); } }); lens(v, 1, () => { flat(228, '#4a3040'); poly([[-900, 240], [1900, 240], [1900, 262], [-900, 262]], '#7a2f4a'); for (let n = 5; n >= 0; n--) { const x = 130 + n * 88, a = n ? cl(1 - o * 1.5 + n * -0.02 * o) : 1, w = 1; if (n) glow(x, 170, 60, 0.5 * a, '255,206,130'); else glow(x, 170, 80, 0.6 * (1 - o * 0.5)); put(x, 238, w, () => { const c = a > 0.5 ? '#b98a4a' : '#5a4048', d = a > 0.5 ? '#936b34' : '#46313a'; box(-24, -92, 12, 92, c, 3); box(-24, -42, 48, 12, c, 3); box(12, -40, 9, 40, d, 2); box(-20, -30, 9, 30, d, 2); oval(-18, -95, 7, 7, a > 0.5 ? '#f4cf7d' : '#5a4048'); }); if (n === 0) person('saul', x, 238, { k: 1.06, face: 1, sit: 1, seat: 40, breath: br(now), nod: 0.1 + o * 0.24 }); else if (n === 1) fade(a, () => person('jonathan', x, 238, { k: 0.96, face: 1, sit: 1, seat: 44, breath: br(now, 1) })); else if (a > 0.02) fade(a, () => { limb([[x - 6, 190], [x + 10, 190]], '#f4cf7d', 4); for (const u of [-6, 2, 10]) limb([[x + u, 190], [x + u, 183]], '#f4cf7d', 3); }); } });
    },
    /** 一排人手里拿的东西 */
    tools({ s, now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [60, 46, 14], hills: ['#a9b08c', '#8f9a70'], y: 180 }); lens(v, 1, () => { flat(200, '#b59d68'); throng(-400, 900, 216, 2, 17, now, { k: 1.25, stick: 1 }); [['man', 60, 0], ['brother2', 112, 1], ['man2', 164, 2], ['brother', 216, 0], ['servant', 268, 1], ['elder', 320, 2], ['man', 372, 1], ['brother2', 424, 0], ['man2', 476, 2]].forEach(([w, x, t], n) => { person(w, x, 256 + (n % 2) * 6, { k: 0.98, face: 1, breath: br(now, n), h1: [18, -54] }); tool(t, x + 18, 260 + (n % 2) * 6, 88 - t * 6 + RN[n] * 8); oval(x + 18, 203 + (n % 2) * 6, 4.4, 4.4, '#9a623f'); }); });
    },
    /** 非利士人的铺子：磨锄头，收银子 */
    forge({ s, now, p, B }) {
      const v = cam(p, now); sky('dusk', v, now, { hills: ['#8a5668', '#6a4458'], y: 186 }); lens(v, 1, () => { flat(206, '#8a6650'); box(232, 86, 250, 146, '#6a4a44'); box(222, 74, 272, 16, '#4f3634', 2); box(232, 90, 10, 142, '#4f3634'); for (let n = 0; n < 5; n++) sword(330 + n * 25, 122, 0.9, 0, 0); limb([[312, 112], [450, 112]], '#3a2624', 4); box(400, 184, 62, 48, '#5a4440', 4); blaze(430, 188, 36, 34, now); put(30, 0, 1, () => { box(262, 214, 58, 26, '#8c8078', 4); box(258, 208, 66, 9, '#a89c92', 3); const q = Math.sin(now * 4.4) * (1 - p.pay); person('smith', 336, 246, { k: 1.04, face: -1, lean: 0.3 * (1 - p.pay) + 0.05, breath: br(now), h1: p.pay > 0.3 ? null : [34 + q * 5, -42], h2: p.pay > 0.3 ? null : [22 + q * 5, -44] }); if (p.pay < 0.3) { limb([[238 + q * 5, 200], [306 + q * 5, 202]], '#8a5a34', 3.4); poly([[290 - 20 - q * 5, 196], [290 - 34 - q * 5, 201], [290 - 32 - q * 5, 210], [290 - 18 - q * 5, 206]], '#c9ccca'); for (let n = 0; n < 6; n++) { const u = ov(now * 1.6 + n / 6); oval(262 - u * 22, 204 - Math.sin(u * 3) * 14, 1.5, 1.5, `rgba(255,220,140,${1 - u})`); } } else { limb([[290, 238], [306, 168]], '#8a5a34', 3.4); } });
        person('phil', 240, 250, { k: 1.06, face: -1, breath: br(now, 1), h1: [lerp(10, 32, p.pay), lerp(-46, -56, p.pay)] }); person('farmer', 142, 250, { k: 0.98, face: 1, lean: 0.06, nod: 0.12, breath: br(now, 2), h1: [lerp(12, 34, p.pay), lerp(-46, -64, p.pay)] }); if (p.pay > 0.3) for (let n = 0; n < 3; n++) { const u = ov(now * 0.8 + n / 3); oval(lerp(178, 205, 0.5) + n * 5, lerp(184, 188, u), 3.4, 2.4, '#e4e8ea'); } person('farmer', 84, 252, { k: 0.96, face: 1, breath: br(now, 4), h1: [16, -52] }); tool(1, 100, 254, 84); person('man2', 46, 250, { k: 0.96, face: 1, breath: br(now, 5), h1: [16, -52] }); tool(0, 62, 252, 90); });
    },
    /** 以色列人的村子：炉子是冷的，长了草 */
    cold({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [80, 134, 17], hills: ['#8a5668', '#6a4458'], y: 188 }); lens(v, 1, () => { flat(208, '#9a7a5c'); house(10, 214, 1.2, 0); house(410, 214, 1.2, 0, '#cfae84', '#a98a62'); poly([[146, 250], [152, 176], [172, 160], [232, 160], [250, 176], [256, 250]], '#8a7264'); poly([[176, 250], [178, 206], [200, 192], [222, 206], [224, 250]], '#231a1e'); oval(200, 248, 20, 4, '#54484a'); for (let n = 0; n < 13; n++) { const x = 150 + n * 8.6, w = Math.sin(now * 1.2 + n) * 2.4; limb([[x, 256], [x + w, 236 - RN[n] * 12]], n % 2 ? '#8a8a4a' : '#6f743c', 2.4); } limb([[172, 172], [200, 188], [230, 172]], 'rgba(240,236,230,.45)', 1); limb([[186, 180], [200, 168], [216, 180]], 'rgba(240,236,230,.45)', 1); person('elder', 300, 256, { k: 0.98, face: -1, nod: 0.22, breath: br(now), h1: [18, -52] }); tool(0, 282, 258, 86, -1); });
    },
    /** 密抹的隘口：两边峭壁，当中一条窄路 */
    pass({ s, now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [306, 142, 16], hills: ['#a0626a', '#7c4c5c'], y: 186 }); lens(v, 0.9, () => { flat(214, '#7a5a50'); poly([[330, 900], [336, 220], [352, 150], [372, 92], [420, 78], [1900, 84], [1900, 900]], '#a07860'); poly([[336, 220], [352, 150], [372, 92], [392, 110], [376, 180], [380, 900], [330, 900]], '#7f5c4c'); poly([[284, 900], [280, 224], [268, 166], [240, 118], [214, 112], [180, 214], [150, 900]], '#8a6654'); poly([[290, 340], [330, 340], [318, 222], [300, 222]], '#c4a27e'); for (let n = 0; n < 11; n++) { const u = ramp(s, 0.4 + n * 0.12, 4 + n * 0.12); phil(lerp(560, 374 + n * 13, u), 84 + (n % 2) * 3, 1.1, u < 0.98 ? Math.abs(Math.sin(now * 6 + n)) : 0); } S.banner(430, 82, 44, '#4a6f9a', now); for (let n = 0; n < 5; n++) phil(300 + n * 6, 228 + n * 6, 0.8 + n * 0.05); });
      lens(v, 1, () => { poly([[-1500, 900], [-1500, 232], [120, 234], [158, 246], [178, 300], [186, 900]], '#6a4c40'); person('saul', 40, 258, { k: TALL, face: 1, breath: br(now), h1: [10, -46] }); sword(30, 202, 1.1, 0.3); const N = p.near; person('jonathan', 106, 256, { k: 1.04, face: 1, breath: br(now, 2), lean: N * 0.05, h1: [lerp(9, 11, N), lerp(-44, -56, N)] }); sword(lerp(114, 118, N), 206, 1.05, -0.2); oval(lerp(114, 118, N), lerp(210, 198, N), 4.6, 4.6, FOLK.jonathan.skin); });
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
