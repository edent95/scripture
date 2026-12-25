// 《出埃及记》第 21 章故事版的画面：一条条判案的条例。奴隶第七年走、被卖的女儿、人命、打伤了怎么赔、爱顶人的牛、没盖的坑。
// 摩西 金加一根杖，长老（断案的人）稍大的蓝白加一圈，做了错事的人 红，别人 蓝白；被卖的女儿、妻子与怀孕的妇人 淡粉，外族商人 青。死了 = 光灭了只剩一圈；死了的牲畜 = 卧着、灰下去。不画血。
//
// ── 第 22 章也用的零件 ──
//   从本文件 import { caseProps }；const S = caseProps(K);  // 连同 exodus-20 的 lawProps 全部零件
//   S.cloak(x, y, k, open)       外衣：一大幅有条纹、有穗子的羊毛布；open 0 叠着 → 1 摊开。中间在 (x, y)
//   S.beast(kind, x, y, k, t, dir, dead)   'ox' | 'donkey' | 'sheep'，dir 1 朝右 -1 朝左；dead 1 = 卧倒、灰下去
//   S.torch(x, y, k, now)        火把；S.rope(a, b, sag, al) 一根绳子；S.stick(x, y, h, tilt) 木棍、拐杖
//   S.stone(x, y, r, n)          一块粗石头；S.pay(A, B, t, n, k, seed) 一堆银子从 A 送到 B
import { L, LAMP, GOLD, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { CORE, JETHRO, MUD, RED, SAND, STRAW, WOOD } from './legacy/exodus-1.js';
import { lawProps } from './legacy/exodus-20.js';

export const ROSE = '250,190,206';
const RND = (() => { const r = seeded(2111); return Array.from({ length: 1000 }, () => r()); })();

export function caseProps(K) {
  const { g, at, ink, fill, path, seg } = K, P = lawProps(K), { donkey, fade, glow, ox, quad, shape, sheep, silver, tongue } = P;
  const cloak = (x, y, k, open = 0) => at(x, y, 0, () => { g.scale(k, k); const w = lerp(26, 62, open), h = lerp(11, 30, open), D = () => { g.beginPath(); g.moveTo(-w, -h); g.quadraticCurveTo(0, -h - 3, w, -h + 1); g.quadraticCurveTo(w + 3, 0, w - 1, h); g.quadraticCurveTo(0, h + 3, -w + 1, h - 1); g.quadraticCurveTo(-w - 3, 0, -w, -h); g.closePath(); }; for (let n = 0; n <= 22; n++) { const u = lerp(-w + 2, w - 2, n / 22); seg(u, h, u + Math.sin(n * 2) * 1.2, h + 7, STRAW, 1, 1.3); } D(); fill('#7c4a40'); ink('246,222,176', 1, 1.6); g.save(); D(); g.clip(); for (const v of [-0.62, -0.5, 0.5, 0.62]) seg(-w - 4, h * v, w + 4, h * v + 1, v < 0 ? STRAW : '110,190,190', 0.9, 2); for (let n = 0; n < 5; n++) { const u = lerp(-w, w, (n + 0.5) / 5); g.beginPath(); g.moveTo(u, -h); g.quadraticCurveTo(u + 5, 0, u - 3, h); ink('60,34,34', 0.65, 1.3); } if (open < 0.4) for (const v of [-0.1, 0.24]) seg(-w, h * v, w, h * v + 1, '40,24,28', 0.9, 1.4); g.restore(); });
  const beast = (kind, x, y, k, t = 0, dir = 1, dead = 0) => { const low = { ox: 20, donkey: 21, sheep: 10 }[kind] * k * dead, draw = () => at(x, y + low, 0, () => { g.scale(dir, 1); if (kind === 'ox') ox(0, 0, k, t); else if (kind === 'donkey') donkey(0, 0, k, t, 0, 1); else sheep(0, 0, k, t, dead); }); if (dead < 0.02) return draw(); fade(lerp(1, 0.42, dead), () => { g.save(); g.beginPath(); g.rect(x - 90 * k, y - 120 * k, 180 * k, 120 * k + 1); g.clip(); draw(); g.restore(); }); seg(x - 36 * k, y + 1, x + 36 * k, y + 1, PALE, 0.5 * dead, 1.2); };
  const torch = (x, y, k, now) => { seg(x, y + 14 * k, x, y - 12 * k, WOOD, 1, 3 * k); glow(x, y - 18 * k, 46 * k, 0.7); for (const u of [-2, 2]) tongue(x + u * k, y - 11 * k, (17 - Math.abs(u)) * k, 6 * k, now * 4 + u, 1); };
  const rope = (a, b, sag = 10, al = 1) => { for (const [c, w] of [['90,66,40', 3.4], [STRAW, 1.8]]) { g.beginPath(); g.moveTo(...a); g.quadraticCurveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + sag, ...b); ink(c, al, w); } };
  const stick = (x, y, h, tilt = 0, w = 3.4) => at(x, y, tilt, () => { seg(0, 0, 0, -h, '70,46,30', 1, w + 1.6); seg(0, 0, 0, -h, WOOD, 1, w * 0.7); });
  const stone = (x, y, r, n = 0) => at(x, y, RND[n + 60] * 0.6 - 0.3, () => { shape([[-r, r * 0.6], [-r * 1.1, -r * 0.3, -r * 0.5, -r * 0.8], [r * 0.2, -r, r * 0.7, -r * 0.6], [r * 1.1, 0, r, r * 0.6], [0, r * 0.8, -r, r * 0.6]]); g.closePath(); fill(['#5a5670', '#4c4862', '#66607c'][n % 3]); ink(PALE, 1, 1.1); });
  const pay = (A, B, t, n, k = 1, sd = 0) => { if (t > 0.01) silver(lerp(A[0], B[0], t), lerp(A[1], B[1], t) - Math.sin(Math.PI * t) * 12, n, k, sd); };
  return { ...P, beast, cloak, pay, rope, stick, stone, torch };
}

export const BEATS = [
  { at: '摆在他们面前的典章', set: 'rulings', dur: 7, p: { on: 1 } },
  { at: '到第七年，他可以自由离开', set: 'seven', dur: 8, p: { on: 1 } },
  { at: '单身来的，就单身离开', set: 'leave', dur: 7.5, p: { on: 1 } },
  { at: '用锥子扎穿他的耳朵', set: 'awl', dur: 7, p: { on: 1 } },
  { at: '无权把她卖给外族人', set: 'daughter', dur: 7.5, p: { on: 1 } },
  { at: '她的饭食、衣服', set: 'three', dur: 7, p: { on: 1 } },
  { at: '他可以逃到那里去', set: 'refuge', dur: 7, p: { on: 1 } },
  { at: '蓄意用诡计杀人', set: 'altar', dur: 7, p: { on: 1 } },
  { at: '打自己父亲或母亲的', set: 'elders', dur: 7, p: { on: 1 } },
  { at: '拐人的', set: 'kidnap', dur: 7.5, p: { on: 1 } },
  { at: '拄着拐杖在外面走动', set: 'heal', dur: 7.5, p: { on: 1 } },
  { at: '用棍子打自己的奴隶', set: 'rod', dur: 7.5, p: { on: 1 } },
  { at: '撞到了怀孕的妇人', set: 'fine', dur: 7.5, p: { on: 1 } },
  { at: '要以眼抵眼', set: 'measure', dur: 8, p: { on: 1 } },
  { at: '因这只眼睛放他自由离开', set: 'free', dur: 7, p: { on: 1 } },
  { at: '用石头打死那牛', set: 'gore', dur: 7, p: { on: 1 } },
  { at: '却不把牛看管好', set: 'warned', dur: 8, p: { on: 1 } },
  { at: '三十舍客勒银子', set: 'thirty', dur: 7, p: { on: 1 } },
  { at: '挖了一个坑', set: 'pit', dur: 7.5, p: { on: 1 } },
  { at: '平分卖得的银子', set: 'split', dur: 8, p: { on: 1 } },
  { at: '一定要以牛赔牛', set: 'swap', dur: 7, p: { on: 1 } },
  { at: '五头牛赔一头牛', set: 'five', dur: 7.5, p: { on: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, ell, fill, ink, moon, path, seg, sky } = K;
  const S = caseProps(K), { altar, beast, bowl, cloak, day, earth, elder, fade, far, glow, gone, home, lamp, land, longTent, mob, moses, one, pay, pot, pour, prints, quad, rock, room, rope, shape, silver, sinai, stick, stone, straw, sun, tongue, torch, tree } = S;
  const awl = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); quad([[-34, 0], [-6, -2.2], [-6, 2.2]], '#b98650', '255,226,170', 1, 1.1); shape([[-7, -3.4], [4, -5.5, 14, -4.6], [26, -7, 33, -4], [35, 1, 32, 5], [20, 6, 8, 4.6], [0, 5, -7, 3.4]]); g.closePath(); fill('#6a4a30'); ink(WOOD, 1, 1.4); for (const u of [-5, -2.6, -0.2, 2.2]) seg(u, -4.6, u + 1.4, 4.6, STRAW, 0.9, 1.2); path([[12, 0], [20, -1], [28, 1]]); ink(WOOD, 0.6, 0.9); });

  return {
    rulings({ s, now }) {
      // 山上的云里传下话来，摩西面前的地上一样一样摆出来：棍子、绳子、罐子、银子、外衣、石头，百姓围着看
      const k = cl(s / 6); sky(0.9); far(140, 0.6); sinai(96, 142, 180, 100, now, { cloud: 0.9, fire: 0.45 }); earth(144, '#26223a', SAND, 0.6); quad([[40, 196], [360, 196], [392, 238], [8, 238]], '#4a2f36', STRAW, 0.9, 1.3); for (let n = 1; n < 4; n++) seg(40 - n * 8, 196 + n * 10.5, 360 + n * 8, 196 + n * 10.5, n % 2 ? STRAW : '110,190,190', 0.3, 1); const X = [56, 116, 172, 226, 284, 346]; X.forEach((x, n) => { const a = ramp(k * 6, n, n + 0.8); if (a <= 0) return; fade(a, () => at(0, (1 - a) * -26, 0, () => { if (n === 0) at(x - 24, 226, 1.3, () => stick(0, 0, 52, 0)); if (n === 1) for (let m = 0; m < 4; m++) { ell(x, 222 - m * 4, 20 - m, 7); ink(STRAW, 1, 2.6); } if (n === 2) pot(x, 232, 34); if (n === 3) silver(x, 230, 16, 1.3, 20); if (n === 4) cloak(x, 216, 0.95, 0); if (n === 5) { stone(x - 10, 224, 11, 1); stone(x + 11, 226, 9, 2); stone(x, 211, 9, 3); } })); }); const m = Math.min(5, Math.floor(k * 6)); pour([96, 48], [X[m], 204], now, CORE, 0.95, 14, 10, 2.6); moses(200, 176, 1.8); mob(256, 272, (x, y) => one(x, y, LAMP, 5, 1, now), 110);
    },
    seven({ s, now }) {
      // 主人的房子旁边一年收一回庄稼，禾捆一捆一捆多出来，到第六捆；第七年天亮，他走上大路
      const d = cl(s / 6.6) * 7, go = ramp(d, 6, 7); sky(0.8 - 0.4 * go); K.dawn(0.25 + 0.65 * go); if (go > 0) sun(362, 136 - go * 26, 15, now, go); land(154, '#40343d'); home(66, 204, 1.2, { lit: 0.7, stair: 0 }); for (let n = 0; n < 6; n++) { const a = ramp(d, n + 0.2, n + 0.9), x = 142 + n * 40; if (a > 0) { straw(x, 218, 1.25 * a, 1); straw(x + 12, 222, 1.1 * a, 1, 0.08); } } const n = Math.min(5.4, d), x = lerp(150 + n * 40, 388, go); quad([[-430, 262], [R, 250], [R, 272], [-430, 286]], `rgba(231,191,106,${0.12 + 0.2 * go})`); prints((t) => [lerp(96, x - 12, t), 258], go, GOLD, 1.2, 0.05); glow(x, 244, 44, 0.5 * go, GOLD); one(x, lerp(238 - Math.abs(Math.sin(s * 5)) * 3, 246, go), LAMP, 9, lerp(0.75, 1, go), now);
    },
    leave({ s, now }) {
      // 三座房子：第一座走出一个人；第二座走出两个人；第三座只走出一个，妻子和孩子留在门里
      day(0.75); land(146); [60, 200, 340].forEach((x, n) => { const k = ramp(s, 0.2 + n * 1.5, 3 + n * 1.5); home(x, 192, 1.12, { lit: 0.9, stair: 0 }); const y = lerp(184, 246, k), w = lerp(0, -10, k); prints((t) => [x + w, lerp(196, 240, t)], k, LAMP, 1.2, 0.14); one(x + w, y, LAMP, 7.6, 1, now); if (n === 1) { prints((t) => [x + 12, lerp(196, 240, t)], k, ROSE, 1.2, 0.14); one(x + lerp(6, 12, k), y, ROSE, 6.8, 1, now); } if (n === 2) { one(x + 2, 176, ROSE, 6, 1, now); one(x - 6, 188, LAMP, 3.8, 1, now); one(x + 9, 188, LAMP, 3.8, 1, now); } });
    },
    awl({ s, now }) {
      // 近看门框：锥子扎进木头门柱；他没有走，回到门里和妻子孩子在一起
      const a = ramp(s, 0.4, 2.2), k = ramp(s, 3, 5.8); g.fillStyle = '#2b2434'; g.fillRect(L - 300, -400, R - L + 600, 1100); for (let n = 0; n < 90; n++) { const x = L + RND[n] * (R - L), y = -60 + RND[n + 90] * 290; seg(x, y, x + 10 + RND[n + 180] * 16, y + 2, MUD, 0.28, 0.9); } const q = g.createLinearGradient(0, 60, 0, 240); q.addColorStop(0, '#5a3c2c'); q.addColorStop(1, '#c08a4c'); g.beginPath(); g.rect(104, 62, 128, 178); g.fillStyle = q; g.fill(); glow(168, 190, 110, 0.6, GOLD); g.fillStyle = '#2c2230'; g.fillRect(L - 300, 238, R - L + 600, 400); seg(L, 238, R, 238, SAND, 0.7, 1.2); for (const x of [84, 232]) { quad([[x, 56], [x + 22, 56], [x + 22, 240], [x, 240]], '#5a4030', WOOD, 1, 1.8); for (let n = 0; n < 4; n++) { g.beginPath(); g.moveTo(x + 4 + n * 5, 60); g.quadraticCurveTo(x + 2 + n * 5 + (n % 2) * 4, 150, x + 4 + n * 5, 238); ink(WOOD, 0.45, 0.9); } } quad([[74, 38], [264, 38], [264, 60], [74, 60]], '#6a4a30', WOOD, 1, 1.8); one(150, 206, ROSE, 9, 1, now); one(126, 220, LAMP, 5.6, 1, now); one(172, 222, LAMP, 5.6, 1, now); awl(lerp(336, 278, a), 158, 1.5); if (a > 0.9) for (let n = 0; n < 5; n++) seg(256, 158, 256 + Math.cos(n * 0.8 + 1.4) * 10, 158 + Math.sin(n * 0.8 + 1.4) * 10, CORE, 1 - ramp(s, 2.4, 3.4), 1.5); one(362, 206, LAMP, 10, 1, now); one(lerp(292, 200, k), lerp(212, 204, k), LAMP, 10, 1, now); glow(168, 200, 70, 0.5 * k, CORE);
    },
    daughter({ s, now }) {
      // 门前一点淡粉的光。右边外族商人的驴队等着要买，走开了；左边她家里的人拿来银子，把她接回去
      const a = ramp(s, 0.4, 2.6), b = ramp(s, 2.2, 4), c = ramp(s, 4, 6.6); sky(0.5); K.dawn(0.5); land(150); home(210, 200, 1.3, { lit: 0.7, stair: 0 }); one(248, 196, LAMP, 8, 1, now); const m = a < 0.99 ? s * 6 : 0; at(lerp(0, 44, a), 0, 0, () => { S.donkey(318, 236, 0.8, m, 1, a > 0.02 ? 1 : -1); one(300, 236, JETHRO, 7.4, 1, now); one(364, 240, JETHRO, 7, 1, now); S.donkey(420, 240, 0.8, m + 1, 1, 1); }); const fx = lerp(18, 104, b); one(lerp(fx, 34, c), 228, LAMP, 9, 1, now); one(lerp(fx - 24, 8, c), 238, LAMP, 7, 1, now); const p = ramp(s, 3.8, 5); if (p < 0.02) silver(fx + 16, 246, 14, 1.1, 10); else pay([fx + 16, 246], [262, 216], p, 14, 1.1, 10); prints((t) => [lerp(200, 70, t), 252], c, ROSE, 1.2, 0.08); glow(lerp(210, 58, c), 226, 50, 0.4, ROSE); one(lerp(206, 58, c), lerp(222, 230, c), ROSE, 9.4, 1, now);
    },
    three({ s, now }) {
      // 左边帐篷前摆着饼、衣服、一盏灯；右边帐篷又娶进来一个，也摆了一份。左边那份一样没有少
      const a = ramp(s, 0, 2.6), f = (n) => ramp(s, 2.4 + n, 3.6 + n); sky(1); moon(200, 40, 1, 0); land(150, '#26223a'); longTent(98, 200, 1.75, 0.9); longTent(306, 200, 1.75, 0.35 + 0.55 * a); one(98, 192, ROSE, 9, 1, now); one(lerp(420, 306, a), lerp(236, 192, a), ROSE, 8, 1, now); one(202, 206, LAMP, 9, 1, now); const row = (x) => [() => { bowl(x - 56, 236, 0.42, 0); for (let n = 0; n < 4; n++) { ell(x - 64 + n * 5.5, 233 - (n % 2) * 4, 7, 3.2); fill('#c99a5e'); ink('250,218,160', 1, 1); } }, () => cloak(x, 236, 0.8, 0), () => lamp(x + 52, 242, 0.95, now, 1)]; row(98).forEach((q) => q()); row(306).forEach((q, n) => fade(f(n), () => at((1 - f(n)) * 20, 0, 0, q)));
    },
    refuge({ s, now }) {
      // 一块石头滚落，一个人的光灭了。不是存心的那个人往右逃，后面的人追；前面有几间亮着灯的房子，他进去了，追的人停在外面
      const k = ramp(s, 0.6, 5.6), h = ramp(s, 0.6, 4.6); sky(0.9); K.dawn(0.2); land(152); path([[16, 246], [18, 239], [25, 235], [32, 237], [39, 241], [40, 246]]); g.closePath(); fill('#4c4862'); ink(PALE, 1, 1.1); path([[18, 239], [28, 241], [32, 237]]); ink(PALE, 0.5, 0.9); seg(28, 241, 27, 246, PALE, 0.5, 0.9); gone(66, 240, 7, 1); glow(330, 178, 130, 0.5 + 0.3 * k, GOLD); for (const [x, y, z] of [[290, 184, 0.7], [352, 180, 0.8], [418, 188, 0.75], [390, 212, 0.9]]) home(x, y, z, { lit: 1, stair: 0 }); const X = lerp(92, 322, k); prints((t) => [lerp(84, X - 10, t), 236 - t * 16 * k], 1, LAMP, 1.2, 0.045); one(X, lerp(226, 204, k), LAMP, 9, 1, now); for (let n = 0; n < 5; n++) one(lerp(-30, 214, h) - (n % 3) * 22 - n * 4, 224 + (n % 3) * 13, RED, 7, 1, now);
    },
    altar({ s, now }) {
      // 他紧贴着烧火的坛站着；长老们走来，把他从坛边带走
      const a = ramp(s, 0, 2.4), b = ramp(s, 3, 6.4); sky(1); land(150, '#26223a'); glow(136, 140, 150, 0.6); for (let n = 0; n < 6; n++) tongue(110 + n * 11, 158, 36 - Math.abs(n - 2.5) * 5, 11, now * 3 + n * 2, 1); altar(136, 232, 1.3, 1); const X = lerp(214, 338, b); prints((t) => [lerp(210, X - 26, t), 252], b, RED, 1.3, 0.09); one(X, 226, RED, 10, 1, now); for (const [e, y] of [[-1, 212], [1, 214], [-0.9, 242], [1.05, 244]]) elder(X + e * 30 + (1 - a) * (180 + (e < 0 ? 40 : 0)), y, 1, 7.4); torch(X + 58 + (1 - a) * 180, 224, 1, now);
    },
    elders({ s, now }) {
      // 屋里两位老人；一根棍子朝他们举起来。棍子掉下来断了，举棍子的那点红光灭了
      const a = ramp(s, 0, 1.4), b = ramp(s, 2.4, 3.6), c = ramp(s, 3.8, 6); room(now, { door: 0, warm: 1 }); S.box(32, 193, 58, 5, '#5a4030', WOOD, 1, 1); lamp(60, 186, 1.2, now); elder(128, 206, 1, 10); elder(166, 212, 1, 9.4); one(284, 208, RED, 11, 1 - c, now); if (c > 0.3) gone(284, 208, 10, c); if (b < 0.5) stick(270, 204, 86, lerp(0.7, -0.62, a) + Math.sin(now * 14) * 0.03 * a, 6); else { at(206, 246, 1.5, () => stick(0, 0, 40, 0, 6)); at(258, 254, 1.75, () => stick(0, 0, 42, 0, 6)); } glow(148, 208, 80, 0.4 + 0.3 * c, GOLD);
    },
    kidnap({ s, now }) {
      // 驴队拉着一个用绳子绑着的人往右走；举火把的长老追上来，绳子断了，他往回走
      const a = ramp(s, 0, 3), b = ramp(s, 3, 3.6), c = ramp(s, 3.8, 6.8), m = a < 0.98 ? s * 6 : 0; sky(1); S.desert(148, { n: 10 }); const X = lerp(250, 318, a); S.donkey(X, 236, 1.05, m, 1, 1); one(X - 48, 214, RED, 10, 1, now); const vx = lerp(X - 112, 84, c); if (b < 0.9) rope([X - 40, 222], [X - 112, 226], 16, 1); else { rope([X - 40, 222], [X - 60, 252], 4, 1); rope([X - 92, 254], [X - 122, 256], -5, 1); } if (b < 0.5) for (const r of [10, 14]) { ell(vx, 226, r * 1.05, r * 0.5, 0.2); ink(STRAW, 1, 2); } one(vx, 226, LAMP, 9, lerp(0.7, 1, b), now); prints((t) => [lerp(X - 120, vx + 12, t), 244], c, LAMP, 1.2, 0.09); [[0, 200], [30, 246], [64, 196]].forEach(([d, y], n) => { const x = lerp(-120, X - 100 + d, a); elder(x, y, 1, 7.4); torch(x - 18, y, 0.95, now + n); });
    },
    heal({ s, now }) {
      // 受伤的人躺在席子上，光很弱；打人的送来银子和油罐。他一天天好起来，拄着拐杖走出门去
      const a = ramp(s, 0.2, 2), b = ramp(s, 2.2, 6.4), x = lerp(92, 312, b), y = lerp(219, 206, ramp(b, 0, 0.3)); room(now, { door: 1, dayK: 1, warm: 0.8 }); quad([[36, 226], [148, 226], [160, 244], [26, 244]], '#6a5028', STRAW, 1, 1.3); for (let n = 1; n < 12; n++) seg(36 + n * 9.4, 226, 26 + n * 11.2, 244, STRAW, 0.45, 1); cloak(132, 240, 0.4, 0); one(x, y, LAMP, lerp(8, 11, b), lerp(0.4, 1, b), now); if (b > 0.04) stick(x + 17, y + 26, 52, 0.06 + Math.sin(s * 5) * 0.08 * (b < 0.98 ? 1 : 0), 3.6); prints((t) => [lerp(120, x - 8, t), 236], b, LAMP, 1.2, 0.09); one(lerp(270, 196, a), 252, RED, 9, 1, now); pay([256, 266], [160, 262], Math.max(0.02, a), 14, 1.15, 30); pot(lerp(290, 222, a), 268, 26);
    },
    rod({ s, now }) {
      // 左边：棍子扔在地上，光灭了，长老来到主人门前。右边：另一个挨过了两天，太阳过去两回，他的光还弱弱地亮着；旁边放着一堆银子
      const a = ramp(s, 0, 2.6), d = cl((s - 2.6) / 4.4) * 2; day(0.75); land(152); home(72, 200, 1.15, { lit: 0.6, stair: 0 }); one(72, 192, RED, 8, 1, now); at(116, 254, 1.4, () => stick(0, 0, 66, 0, 5)); gone(150, 238, 8, 1); [0, 1, 2].forEach((n) => elder(lerp(-60, 28 + n * 34, a), 226 + (n % 2) * 8, 1, 7)); home(320, 200, 1.15, { lit: 0.5, stair: 0 }); fade(ramp(s, 2.2, 3), () => { for (let n = 0; n < 2; n++) { const q = cl(d - n), P = (t) => [218 + n * 96 + t * 86, 122 - Math.sin(Math.PI * t) * (58 - n * 8)]; for (let t = 0; t <= q && d > n; t += 0.07) { ell(...P(t), 2, 2); fill(`rgba(${GOLD},0.75)`); } if (d > n && (q < 1 || n)) sun(...P(Math.min(q, 0.8)), 10, now, 1); } quad([[250, 236], [320, 236], [326, 250], [242, 250]], '#6a5028', STRAW, 1, 1.2); one(284, 232, LAMP, 8, 0.45 + 0.1 * Math.sin(now * 2), now); silver(362, 250, 22, 1.25, 50); });
    },
    fine({ s, now }) {
      // 两个人扭打，撞到怀孕的妇人；孩子早早出来了，还活着。打架的人把银子交给她丈夫，长老在旁边定数目
      const a = ramp(s, 0.4, 1.4), b = ramp(s, 1.4, 3), c = ramp(s, 3.6, 6.2), j = 1 - ramp(s, 1.6, 2.4); day(0.75); land(150); tree(338, 190, 1.2, now, 1); one(lerp(24, 60, a) + Math.sin(now * 13) * 5 * j, 214, RED, 9.4, 1, now); one(lerp(56, 90, a) - Math.sin(now * 13) * 5 * j, 208, RED, 9.4, 1, now); const mx = 160 + Math.sin(Math.PI * ramp(s, 1.1, 2)) * 14; glow(mx, 212, 60, 0.5, ROSE); one(mx, 210, ROSE, 13, 1, now); if (b < 0.3) { ell(mx, 213, 5, 5); fill(`rgba(255,244,214,${1 - b * 3})`); } else S.babe(172, lerp(224, 244, b), 0.95, now, LAMP, 1); one(236, 214, LAMP, 10, 1, now); for (let n = 0; n < 3; n++) elder(300 + n * 34, 214 + (n % 2) * 8, 1, 7.4); pour([292, 212], [102, 212], now, LAMP, ramp(s, 3, 3.8) * (1 - ramp(s, 5.4, 6.4)), 12, 8, 2.2); pay([96, 250], [252, 246], c, 20, 1.25, 60);
    },
    measure({ s, now }) {
      // 树枝上吊着一杆秤：左边放一块石头，右边就放一样大的一块，八回，每回都平
      const N = 8, q = cl(s / 7) * N, l = (n) => ramp(q, n, n + 0.4), r = (n) => ramp(q, n + 0.45, n + 0.85); let d = 0; for (let n = 0; n < N; n++) d += l(n) - r(n); const t = -0.17 * d; sky(0.7); K.dawn(0.35); land(158); tree(28, 234, 2.6, now, 1); for (const [c, w] of [['70,48,34', 9], [WOOD, 1.6]]) { path([[30, 118], [90, 84], [160, 74], [236, 70]]); ink(c, 1, w); } const C = [226, 108]; rope([226, 70], C, 0, 1); const E = [-1, 1].map((e) => [C[0] + e * Math.cos(t) * 92, C[1] + e * Math.sin(t) * 92]); path(E); ink('70,48,34', 1, 7); path(E); ink(WOOD, 1, 3); ell(...C, 5, 5); fill('#b98650'); ink(STRAW, 1, 1.2); E.forEach(([x, y], i) => { const py = y + 92; for (const u of [-34, 34]) seg(x, y, x + u, py, STRAW, 1, 1.4); for (let n = 0; n < N; n++) { const a = i ? r(n) : l(n); if (a > 0) stone(x + [-20, 2, 22, -10, 12, -20, 1, 14][n] * 0.9, py - [4, 5, 4, 15, 16, 24, 27, 26][n] - (1 - a) * 46, [9, 7, 8, 8, 7, 6, 7, 6][n], n); } shape([[x - 36, py], [x - 26, py + 14, x, py + 15], [x + 26, py + 14, x + 36, py]]); g.closePath(); fill('#5a4426'); ink(STRAW, 1, 1.6); });
    },
    free({ s, now }) {
      // 浅盘里一颗打掉的牙。拴在门柱上的绳子断开，棍子掉在地上，他朝天亮的地方走出去
      const a = ramp(s, 0.8, 1.7), k = ramp(s, 1.8, 6.2); sky(0.6 - 0.3 * k); K.dawn(0.4 + 0.5 * k); glow(420, 140, 230, 0.6 * k, GOLD); land(152, '#40343d'); home(82, 206, 1.45, { lit: 0.6, stair: 0 }); one(82, 194, RED, 8, 1, now); seg(150, 236, 150, 192, WOOD, 1, 6); const x = lerp(202, 366, k); if (a < 0.5) rope([150, 208], [x - 8, 222], 16, 1); else { rope([150, 208], [166, 236], 2, 1); rope([182, 238], [206, 240], -5, 1); } at(66, 252, 1.45, () => stick(0, 0, 58, 0, 5)); prints((t) => [lerp(212, x - 12, t), 240 - t * 10 * k], k, GOLD, 1.3, 0.07); glow(x, 218, 50, 0.45 * k, GOLD); one(x, lerp(222, 212, k), LAMP, 10, lerp(0.6, 1, k), now); bowl(272, 254, 0.62, 0); shape([[263, 251], [261, 241, 267, 240], [271, 243, 275, 240], [281, 241, 279, 251], [278, 259, 275, 257], [272, 249, 269, 257], [265, 259, 263, 251]]); g.closePath(); fill('#f4ecd8'); ink('255,255,255', 1, 1); shape([[241, 254], [244, 270, 260, 275], [284, 275], [300, 270, 303, 254], [294, 263, 272, 263], [250, 263, 241, 254]]); g.closePath(); fill('#5a3f38'); ink(SAND, 1, 1.4);
    },
    gore({ s, now }) {
      // 牛低着头，旁边一点光灭了；石头从两边飞来，堆成一堆，牛不见了。牛的主人站在一旁，没有事
      const k = ramp(s, 1.2, 5.6); day(0.75); land(154); fade(1 - ramp(k, 0.45, 0.95), () => beast('ox', 170, 240, 1.5, Math.sin(now * 2) * 0.5, 1, ramp(k, 0.3, 0.8))); gone(300, 238, 9, 1); one(48, 226, LAMP, 10, 1, now); for (let n = 0; n < 46; n++) { const r = Math.floor(n / 11), i = n % 11, w = 1 - r * 0.2, tx = 172 + (i - 5) * 14.5 * w + (RND[n] - 0.5) * 6, ty = 240 - r * 13 - RND[n + 100] * 4 - (1 - Math.abs(i - 5) / 5) * r * 3, h = ramp(k * 1.25 - n / 46, 0, 0.25), e = n % 2 ? 1 : -1; if (h <= 0) continue; stone(lerp(tx + e * 210, tx, h), lerp(ty - 40, ty, h) - Math.sin(Math.PI * h) * 46, 8 + RND[n + 200] * 4, n); } for (let n = 0; n < 6; n++) one(n % 2 ? 366 + n * 8 : -40 + n * 6, 200 + n * 9, LAMP, 5.4, 1, now);
    },
    warned({ s, now }) {
      // 邻人几回来说那牛危险；围栏的缺口还是没补，牛走了出去。后来主人把一大堆银子交在长老面前
      const a = 1 - ramp(s, 2.2, 3), b = ramp(s, 2.2, 4.4), c = ramp(s, 4.8, 7.2); day(0.75); land(150); for (let n = 0; n < 11; n++) { const x = -24 + n * 21; if (x > 118 && x < 172) continue; seg(x, 214, x + (RND[n] - 0.5) * 5, 176, WOOD, 1, 4); } for (const [x0, x1] of [[-30, 118], [172, 192]]) for (const y of [188, 201]) for (let x = x0; x < x1; x += 13) { path([[x, y + 3], [x + 6, y - 4], [x + 15, y + 2]]); ink(WOOD, 0.95, 2); seg(x + 6, y - 4, x + 4, y - 10, WOOD, 0.9, 1.2); } beast('ox', lerp(64, 150, b), lerp(204, 244, b), lerp(0.9, 1.15, b), b < 0.98 && b > 0.01 ? s * 6 : 0, 1, 0); const ox = lerp(222, 262, c); one(ox, 206, RED, 10, lerp(1, 0.6, c), now); for (let n = 0; n < 3; n++) { elder(330 + (n % 2) * 32, 198 + n * 20, 1, 7.6); pour([320 + (n % 2) * 32, 198 + n * 20], [236, 206], now + n * 0.7, LAMP, a, 9, 5, 2.6); } if (b > 0.9) gone(230, 246, 8, 1); pay([ox - 10, 238], [296, 252], c, 30, 1.35, 70);
    },
    thirty({ s, now }) {
      // 铺开的布上，银子一块一块数出来，正好三十块，放到奴隶的主人面前；牛卧倒在石头旁边
      const q = cl(s / 5.8) * 30; sky(0.8); K.dawn(0.3); land(144); beast('ox', 74, 196, 1, 0, 1, ramp(s, 0.4, 2.2)); for (let n = 0; n < 9; n++) stone(24 + n * 13, 202 + (n % 3) * 5, 6 + (n % 3), n); gone(150, 194, 7.4, 1); one(330, 184, LAMP, 11, 1, now); one(214, 182, RED, 10, 1, now); quad([[104, 212], [330, 212], [352, 262], [82, 262]], '#4a2f36', STRAW, 1, 1.3); for (let n = 0; n < Math.floor(q + 0.001); n++) { const r = Math.floor(n / 10), i = n % 10, u = ramp(q, n, n + 1), x = 118 - r * 8 + i * (21.6 + r * 1.8) + (RND[n] - 0.5) * 5, y = 224 + r * 14 + (RND[n + 40] - 0.5) * 3, z = 8; at(lerp(214, x, u), lerp(196, y, u), RND[n + 80] * 2.4, () => quad([[-z, -z * 0.4], [-z * 0.2, -z * 0.66], [z * 0.9, -z * 0.3], [z * 0.7, z * 0.5], [-z * 0.6, z * 0.46]], ['#9aa6c2', '#c2cbe0', '#7f8bab'][n % 3], '236,242,255', 1, 1)); }
    },
    pit({ s, now }) {
      // 地里一个没盖的坑，切开来看；盖坑的石板丢在一边。驴走过来掉了进去；挖坑的人把银子送到驴主人那边
      const w = ramp(s, 0, 2), f = ramp(s, 2, 2.7), c = ramp(s, 4, 6.6); day(0.75); far(142, 0.7); g.fillStyle = '#4a3630'; g.fillRect(L - 300, 146, R - L + 600, 500); for (let n = 0; n < 5; n++) { g.beginPath(); for (let x = L; x <= R; x += 20) g.lineTo(x, 166 + n * 24 + Math.sin(x * 0.03 + n * 2) * 4); ink(MUD, 0.4, 1); } for (let n = 0; n < 60; n++) { ell(-160 + RND[n] * 720, 160 + RND[n + 60] * 120, 3 + RND[n + 120] * 3, 2); fill('rgba(30,22,28,0.6)'); } seg(L, 146, R, 146, SAND, 1, 1.8); shape([[146, 145], [160, 200, 156, 250], [170, 262, 212, 262], [254, 262, 264, 248], [258, 200, 270, 145]]); g.closePath(); fill('#120f1c'); ink(SAND, 1, 1.6); const x = lerp(66, 204, w), dead = 0.75 * ramp(s, 2.8, 4); beast('donkey', x, lerp(146, 256, f * f), 0.98, w < 0.98 ? s * 7 : 0, 1, dead); quad([[292, 146], [298, 134], [372, 132], [380, 146]], '#5a5670', PALE, 1, 1.5); one(24, 126, LAMP, 10, 1, now); one(300, 110, RED, 10, 1, now); if (c > 0) silver(lerp(276, 52, c), 144 - Math.sin(Math.PI * c) * 44, 16, 1.2, 90);
    },
    split({ s, now }) {
      // 两头牛顶在一起，一头倒下。活的那头牵走卖了，换来的银子分成一样多的两堆，倒下的那头也分成一样多的几筐
      const a = ramp(s, 0, 1), d = ramp(s, 1.4, 2.6), c = ramp(s, 2.8, 4.6), p = ramp(s, 4.6, 6.6), hit = Math.sin(s * 7) * 5 * (1 - d); day(0.75); land(146); one(28, 216, LAMP, 10, 1, now); one(372, 216, LAMP, 10, 1, now); beast('ox', lerp(lerp(90, 126, a) + hit, -150, c), 196, 1.05, c > 0 && c < 0.98 ? s * 6 : 0, c > 0 ? -1 : 1, 0); beast('ox', lerp(lerp(300, 256, a) + hit, 200, c), 196, 1.05, 0, -1, d); if (p > 0) { for (const e of [-1, 1]) { silver(200 + e * lerp(10, 128, p), 252, 18, 1.35, 110); for (let n = 0; n < 5; n++) { ell(200 + e * lerp(30, 104, n / 4), 230 + n * 2, 2, 1.3); fill(`rgba(${GOLD},${0.8 * p})`); } } for (const e of [-1, 1]) { S.basket(200 + e * lerp(20, 112, p) - 14, 230, 1.4 * p, '#6e5a62'); S.basket(200 + e * lerp(20, 112, p) + 16, 232, 1.4 * p, '#6e5a62'); } }
    },
    swap({ s, now }) {
      // 牛主把自己的活牛牵到邻人那边；倒下的那头归他自己
      const k = ramp(s, 0.8, 5.8); sky(0.6); K.dawn(0.45); land(144); one(28, 200, RED, 11, 1, now); one(372, 200, LAMP, 11, 1, now); const x = lerp(96, 296, k), X = lerp(296, 100, k); beast('ox', x, 204, 1.05, k > 0.01 && k < 0.98 ? s * 6 : 0, 1, 0); prints((t) => [lerp(70, x - 40, t), 212], k, GOLD, 1.3, 0.07); beast('ox', X, 256, 1.05, 0, -1, 1); if (k > 0.02 && k < 0.99) rope([X - 60, 240], [X - 96, 236], 6, 1);
    },
    five({ s, now }) {
      // 桩子上只剩半截绳子：偷走一头牛，赶来五头；偷走一只羊，赶来四只
      day(0.75); land(134); for (const [y, h] of [[190, 34], [252, 26]]) { seg(34, y, 34, y - h, WOOD, 1, 5); rope([34, y - h + 6], [58, y - 2], 6, 1); } one(14, 208, LAMP, 9, 1, now); for (let n = 0; n < 5; n++) { const a = ramp(s, 0.2 + n * 0.55, 2.4 + n * 0.55), x = lerp(520, 98 + n * 62, a); beast('ox', x, 190, 0.62, a < 0.98 ? s * 6 + n : 0, -1, 0); } for (let n = 0; n < 4; n++) { const a = ramp(s, 2.6 + n * 0.5, 4.6 + n * 0.5), x = lerp(520, 98 + n * 62, a); beast('sheep', x, 252, 1, a < 0.98 ? s * 6 + n : 0, -1, 0); } one(lerp(560, 372, ramp(s, 3, 6.4)), 226, RED, 9.4, 1, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
