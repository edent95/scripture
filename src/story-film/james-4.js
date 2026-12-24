// 《雅各书》第 4 章的画面：争战从人里面来、抢一只箱子、求来就花光、两头不能作朋友、敌挡骄傲、抵挡魔鬼、洗手、谦卑被升高、论断、商人的打算、一阵雾气、知道却不去做。
// 光色与布景照第 1–3 章（kit3）。欲望与争斗 = 红；魔鬼 = 一团黑影；生命 = 一阵薄雾。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { BRONZE, CLAY, FAIR, RED, RND, STONE, WOODEN } from './james-1.js';
import { kit3 } from './james-3.js';

export const BEATS = [
  { at: '正在你们的肢体里交战', set: 'within', dur: 7.5, p: {} },
  { at: '你们贪求，却得不到', set: 'chest', dur: 7.5, p: {} },
  { at: '因为你们不求', set: 'shut', dur: 7, p: {} },
  { at: '耗费在自己的享乐上', set: 'spend', dur: 7.5, p: {} },
  { at: '和世界作朋友就是和上帝作对', set: 'friend', dur: 8, p: {} },
  { at: '他切切想念', set: 'yearn', dur: 7.5, p: {} },
  { at: '敌挡骄傲的人', set: 'tower', dur: 8, p: {} },
  { at: '要抵挡魔鬼', set: 'resist', dur: 7.5, p: {} },
  { at: '他就会亲近你们', set: 'near', dur: 7.5, p: {} },
  { at: '要洗净你们的手', set: 'wash', dur: 7.5, p: {} },
  { at: '让你们的欢笑变成悲伤', set: 'feast', dur: 7.5, p: {} },
  { at: '他就会把你们升高', set: 'lift', dur: 7.5, p: {} },
  { at: '不要彼此说坏话', set: 'slander', dur: 7.5, p: {} },
  { at: '而是审判官了', set: 'seat', dur: 7, p: {} },
  { at: '审判的只有一位', set: 'one', dur: 7.5, p: {} },
  { at: '到某某城去', set: 'plan', dur: 8, p: {} },
  { at: '不过是一阵雾气', set: 'mist', dur: 8.5, p: {} },
  { at: '主若愿意', set: 'sail', dur: 8, p: {} },
  { at: '自己的狂妄夸口', set: 'boast', dur: 7, p: {} },
  { at: '却不去行', set: 'pass', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));

/** 第 4 章起用到的零件：铜壶盆、帐目板、钱箱、摊子 */
export const kit4 = (K) => {
  const J = kit3(K), { at, ell, fill, g, ink, path, seg, haze, poly, box } = J;
  /** 打开的木箱，里面是钱 */
  J.trunk = (x, y, z, full = 1) => at(x, y, 0, () => { g.scale(z, z); haze(0, -20, 40, 0.8 * full); if (full > 0.05) for (let n = 0; n < 14; n++) { ell(-22 + (n % 7) * 7.3, -26 - (n > 6 ? 4 : 0) * full, 4, 2.2); fill('#b98f46'); ink(FAIR, 1, 0.9); } box(-28, -26, 56, 26, '#5a3a26', CLAY, 1, 1.6); seg(-28, -13, 28, -13, CLAY, 0.7, 1.1); for (const e of [-25, 25]) { seg(e, -28, e, 4, WOODEN, 1, 4); } });
  /** 铜的水壶，嘴朝左倒 */
  J.ewer = (x, y, rot, z = 1) => at(x, y, rot, () => { g.scale(z, z); g.beginPath(); g.moveTo(-6, -22); g.quadraticCurveTo(-5, -12, -13, -4); g.quadraticCurveTo(-13, 10, -6, 13); g.lineTo(6, 13); g.quadraticCurveTo(13, 10, 13, -4); g.quadraticCurveTo(5, -12, 6, -22); g.lineTo(-10, -25); g.closePath(); fill('#7a5a2e'); ink(FAIR, 1, 1.4); g.beginPath(); g.moveTo(6, -20); g.bezierCurveTo(22, -20, 22, 0, 12, 3); ink(BRONZE, 1, 2.2); });
  /** 一面写了字的石板；边是凿出来的 */
  J.slab = (x, y, w, h, c = STONE) => { poly([[x - w / 2, y], [x - w * 0.48, y - h * 0.6], [x - w * 0.42, y - h * 0.94], [x - w * 0.2, y - h], [x + w * 0.14, y - h * 0.97], [x + w * 0.4, y - h * 1.02], [x + w * 0.49, y - h * 0.86], [x + w * 0.47, y - h * 0.3], [x + w / 2, y]], '#39425f', c, 1, 1.5); for (let r = 0; r < 6; r++) for (let n = 0; n < 6; n++) { const a = x - w * 0.36 + n * w * 0.125, b = y - h * 0.84 + r * h * 0.125; const q = (r * 5 + n * 3) % 4; path(q === 0 ? [[a, b - 2.4], [a + 4.4, b - 2.4], [a + 4.4, b + 2.6]] : q === 1 ? [[a + 4, b - 2.4], [a + 4, b + 2.4], [a, b + 2.4]] : q === 2 ? [[a, b + 2.6], [a, b - 2.4], [a + 4, b - 2.4], [a + 4, b + 2.6]] : [[a + 2.4, b - 2.6], [a + 2.4, b + 2.6]]); ink(c, 0.9, 1); } };
  /** 一队驮货的驴 */
  J.caravan = (x, y, now, k = 1) => { for (let n = 0; n < 3; n++) { J.D.donkey(x - n * 46 * k, y, 0.62 * k, 1, now, 0); J.sack(x - n * 46 * k - 5 * k, y - 22 * k, 0.42 * k); } };
  return J;
};

const sets = (K0) => {
  const J = kit4(K0), { g, at, ell, fill, hills, ink, jar, palm, path, ring, seg, ship, sky, water, wind, light, haze, fade, poly, box, ground, god, man, fall, hop, steps, blob, M, V, D } = J;
  const red = (x, y, r, a = 1) => { haze(x, y, r * 4, 0.6 * a, RED); man(x, y, r); light(x, y, 0.1 + r * 0.7 * a, RED, a); };
  return {
    within({ s, now }) {
      sky(0.7); const H = 226, k = ramp(s, 0.6, 3), o = ramp(s, 3.6, 6.4); hills(H - 14, L, R, 0.7); ground(H - 10);
      // 把一个人放大来看：光里面有两拨红火在对打；打着打着冲了出来，外头的人也打起来
      haze(200, 116, 170, 0.7); ell(200, 116, 88, 88); fill('#2c3966'); ink('236,242,255', 1, 2.6); haze(200, 116, 84, 0.5, RED);
      for (let n = 0; n < 7; n++) { const e = n % 2 ? 1 : -1, y = 72 + n * 15, j = Math.sin(now * 7 + n * 2) * 9 * k; const x = 200 + e * (34 - 18 * k) + j; J.flame(x, y + 12, 26, 5, now * 5 + n, n % 2 ? '240,130,66' : '214,54,50', 1); J.sword(x - e * 2, y + 6, -e * (0.9 + 0.5 * Math.sin(now * 7 + n)), 0.5); }
      for (const e of [-1, 1]) { const a = o; if (a > 0.02) for (let n = 0; n < 3; n++) { const t = (now * 0.5 + n / 3) % 1; J.flame(lerp(200 + e * 88, 200 + e * 146, t), lerp(150, H - 6, t), 14, 4, now * 6 + n, '236,100,60', a * (1 - t * 0.6)); } }
      [[44, 226, 1], [76, 232, -1], [322, 232, 1], [356, 226, -1]].forEach(([x, y, e], n) => { const j = Math.sin(now * 9 + n * 2) * 4 * o; if (o > 0.1) J.sword(x + e * 8 + j, y - 2, e * (0.7 + 0.5 * Math.sin(now * 9 + n)), 0.62, o); red(x + j, y, 7, o); });
    },
    chest({ s, now }) {
      sky(0.8); const H = 214, up = Math.min(1, ramp(s, 0.4, 2)), k = ramp(s, 2.6, 5); hills(H - 14, L, R, 0.7); ground(H - 10); J.rock(200, H - 6, 150, 96); J.rock(130, H, 70, 46); J.rock(272, H, 70, 46);
      // 一箱钱放在够不着的石头顶上：往上爬的人滑下来，下面的人干脆拔剑互相砍，有一个已经灭了
      J.trunk(200, H - 98 + 0, 1); [[150, 0], [250, 1.1], [176, 2.2]].forEach(([x, d], n) => { const q = (s * 0.3 + d * 0.3) % 1, u = q < 0.7 ? q / 0.7 : 1 - (q - 0.7) / 0.3, X = lerp(x, 200 + (x - 200) * 0.62, u); steps(x, H + 4, X, lerp(H, H - 70, u) + 8, 1, LAMP, 0.5); man(X, lerp(H - 4, H - 66, u), 6.6); red(X, lerp(H - 4, H - 66, u), 4, up); });
      [[60, 236, 1], [98, 240, -1], [300, 240, 1], [340, 236, -1]].forEach(([x, y, e], n) => { const j = Math.sin(now * 9 + n * 2) * 4 * k, dead = n === 1 ? ramp(s, 4.6, 6) : 0; if (dead < 0.5) { J.sword(x + e * 9 + j, y - 2, e * (0.7 + 0.5 * Math.sin(now * 9 + n)) * (1 - dead), 0.8, k); red(x + j, y, 8, k * (1 - dead)); } else { J.sword(x + 26, y + 14, 1.5, 0.8, 1); ell(x, y + 6, 8, 8); fill('#0c1226'); ink(PALE, 0.8, 1.4); } });
    },
    shut({ s, now }) {
      sky(0.8); const H = 214, op = ramp(s, 1, 3.4); god(200, 24, 40, now); hills(H - 14, L, R, 0.7); ground(H - 10);
      // 仓门开着，里面的粮、油、光多得溢出来；门前没有一个人来开口。外头的人都背着门，只顾互相抢一只空碗
      box(136, 74, 128, H - 78, '#2a3458', STONE, 1, 1.8); J.gate(200, H - 4, 84, 108, 0.2 + 0.8 * op, now); fade(op, () => { J.basket(176, H - 4, 0.8, 1); jar(204, H - 4, 34, 1); J.sack(226, H - 4, 0.7); haze(200, H - 40, 90, 0.9); });
      [[36, 222, 1], [98, 248, -1], [302, 248, 1], [364, 222, -1]].forEach(([x, y, e], n) => { const j = Math.sin(now * 5 + n) * 4; red(x + j, y, 8, 1); }); for (const x of [66, 334]) { const X = x + Math.sin(now * 5) * 5; J.bowl(X, 242, 14, CLAY, 0); for (const e of [-1, 1]) seg(X + e * 14, 236, X + e * 19, 233, RED, 1, 2); }
    },
    spend({ s, now }) {
      sky(0.8); const H = 212, a = ramp(s, 0.2, 2.2), b = ramp(s, 2.8, 6); hills(H - 14, L, R, 0.7); ground(H - 10); M.say(76, H - 4, -Math.PI / 2, LAMP, 1 - a * 0.7, now, 70, 4);
      // 这人求的是一袋钱；看他打算怎么花：酒坛、肉、华服、香膏，钱一枚枚全滚进自己的享乐里，袋子瘪了
      haze(268, 138, 40 + 110 * a, 0.9, '190,70,90'); haze(160, 176, 60 * a + 1, 0.5, '190,70,90');
      fade(0.35 + 0.65 * b, () => { J.table(262, 176, 130, 12); jar(214, 172, 44, 1); J.cup(240, 172, 1); J.grapes(262, 158, 1.5); J.loaf(292, 168, 1.3); J.robe(336, 172, 0.72, 1, now); }); haze(76, H - 4, 50, 0.6, RED); red(76, H - 4, 12, a); J.sack(48, H + 26, lerp(1, 0.5, b)); for (let n = 0; n < 12; n++) { const t = cl((s - 2.6 - n * 0.24) / 1.1); if (t > 0 && t < 1) { ell(lerp(50, 262, t), lerp(H + 4, 164, t) - Math.sin(Math.PI * t) * 60, 4.4, 4); fill('#b98f46'); ink(FAIR, 1, 1.1); } }
      if (b > 0.6) J.coinsAt(262, 178, 0.6);
    },
    friend({ s, now }) {
      sky(0.9); const H = 214, k = ramp(s, 1, 6.6); god(40, 34, 44, now); hills(H - 14, L, R, 0.7); ground(H - 10); V.road((t) => [lerp(-420, 820, t), 230], 26, 26);
      // 路的一头是上帝的金光，一头是灯火、金银、华服的城。往那城走一步，就离这光远一步；走到了，中间裂开一道深沟
      for (const [x, w, h] of [[300, 50, 70], [350, 64, 96], [398, 50, 74], [450, 70, 90], [530, 70, 70], [610, 70, 84]]) J.house(x, H - 4, w, h, 1); haze(350, 170, 120, 0.7, '244,140,96'); J.robe(330, H + 38, 0.6, 1, now); J.trunk(376, H + 38, 0.72); const c = ramp(s, 4.2, 6.8); if (c > 0.01) { const w = 48 * c; poly([[166 - w, H - 10], [160 - w * 0.8, H + 16], [168 - w, H + 40], [160 - w * 0.7, 420], [176 + w * 0.7, 420], [172 + w, H + 44], [180 + w * 0.8, H + 14], [172 + w, H - 10]], '#03050c', RED, 1, 1.6); }
      const x = lerp(76, 284, k); steps(70, 238, Math.min(x, 270), 238, 1, LAMP, 0.7); haze(x, 226, 50, 0.7 * (1 - k)); man(x, 226, 11, 1); light(x, 226, 0.1 + 7 * ramp(s, 3.6, 6), RED, ramp(s, 3.6, 6)); ring(x, 226, 17, GOLD, 1 - ramp(s, 1.5, 3.6), 1.8);
    },
    yearn({ s, now }) {
      sky(0.9); const H = 220, k = ramp(s, 1.4, 6); god(200, -4, 60, now); hills(H - 14, L, R, 0.7); ground(H - 10); for (const x of [36, 364, -80, 480]) J.house(x, H - 4, 60, 58, 0.8);
      // 每个人里面都有一点上头放进去的金光。金光一直往下伸，往每一点那里去；走远的那个，它伸得最长
      const P = [[110, 224], [160, 238], [206, 222], [252, 238], [330 + 26 * (1 - k), 240]]; P.forEach(([x, y], n) => { const d = n * 0.5, a = cl((s - 0.6 - d) / 2.4), q = ease(a); for (let m = -1; m <= 1; m++) { const pts = []; for (let t = 0; t <= q + 0.001; t += 0.05) pts.push([lerp(200 + m * 14, x + m * 5, t) + Math.sin(t * 8 + now * 1.6 + m) * 5 * (1 - t), lerp(24, y - 12, t)]); if (pts.length > 1) { path(pts); ink('255,226,158', 0.85, n === 4 ? 2.4 : 1.5); } } haze(x, y, 44, 0.8 * q); man(x, y, 9); light(x, y, 5.5, GOLD, 0.6 + 0.4 * q); });
    },
    tower({ s, now }) {
      sky(0.8); const H = 216, k = ramp(s, 0.3, 2), p = ramp(s, 2.8, 5), f = ramp(s, 4, 6.4); god(200, -6, 56, now); hills(H - 14, L, R, 0.7); ground(H - 10);
      // 左边的人把石头一层层垒高，站在顶上；上头的光顶住他，石堆塌了。右边弯在地上的人，碗里装满了金光
      for (let n = 0; n < 7; n++) { const a = cl(k * 8 - n), t = ease(cl(f * 1.6 - (6 - n) * 0.08)); if (a > 0) at(lerp(100, 60 + ((n * 37) % 90), t), lerp(H + 6 - n * 17, H + 14 + (n % 3) * 9, t), (n % 2 ? 1 : -1) * 0.7 * t, () => box(-56, -16, 112 - n * 11, 16, '#424b69', STONE, a, 1.4)); } const top = H - 12 - 119 * k; const y = f > 0 ? lerp(top, H + 24, f * f) : top; if (p > 0.02) for (let n = 0; n < 5; n++) { g.beginPath(); g.arc(200, -10, 110 + n * 10, Math.PI * (0.5 + 0.1), Math.PI * (0.5 + 0.1 + 0.18 * p)); ink('255,226,158', (1 - n * 0.14) * p * (1 - f * 0.5), 2.4); } red(62 - 8 * f, y, 10, 1 - 0.6 * f);
      const w = ramp(s, 2.6, 6.6); fall(270, 330, 10, H + 14, now, w, 40); haze(300, H + 10, 80, 0.9 * w); man(268, H + 18, 8.5); J.bowl(312, H + 30, 24, CLAY, w); if (w > 0.2) { haze(312, H + 14, 40 * w, 1); } J.whole(268, H + 18, 14, ramp(s, 5, 7));
    },
    resist({ s, now }) {
      sky(0.7); const H = 212, a = ramp(s, 0, 2.6), b = ramp(s, 3.4, 6.8); god(70, -4, 50, now); hills(H - 14, L, R, 0.7); ground(H - 10);
      // 一大团黑影逼到跟前。人在金光底下站住不退，黑影自己掉头就跑，越跑越小
      const x = b > 0 ? lerp(210, 352, b) : lerp(360, 210, a), z = lerp(58, 24, b); haze(110, H - 10, 80, 0.9); fall(80, 140, 0, H, now, 0.4 + 0.6 * a, 30); steps(150, H + 14, lerp(150, x - 10, b), H + 14, b, RED, 0.9); J.haze(x, H - z * 0.7, z * 1.8, 0.7, RED); blob(x, H + 6 - z * 0.8, z, now * (b > 0 ? 3 : 1), 1); if (b > 0.05 && b < 0.98) for (let n = 0; n < 5; n++) seg(x - z - 12 - n * 5, H - 40 + n * 10, x - z - 34 - n * 8, H - 40 + n * 10, PALE, 0.7, 1.4); man(112, H - 6, 12); J.whole(112, H - 6, 19, ramp(s, 2, 3.4)); if (a > 0.7) for (let n = 0; n < 3; n++) { g.beginPath(); g.arc(112, H - 6, 28 + n * 9, -0.9, 0.7); ink('255,226,158', (1 - n * 0.25) * ramp(s, 2.6, 3.6), 2.4); } man(66, H + 14, 6, 0.8); man(44, H + 6, 6, 0.8);
    },
    near({ s, now }) {
      sky(1); const H = 214, k = ramp(s, 0.6, 6.6), gx = lerp(330, 236, k), gy = lerp(14, 150, k); hills(H - 14, L, R, 0.8); ground(H - 10); V.road((t) => [lerp(-420, 820, t), 230], 26, 26);
      // 人朝金光走一步，金光也朝人走一步；停住时金光把人裹在里面
      const x = lerp(40, 196, k); god(gx, gy, lerp(40, 62, k), now); steps(30, 238, x, 238, 1, LAMP, 0.8); haze(x, 226, lerp(24, 100, k), 0.6 + 0.4 * k); man(x, 226 + hop(now, k < 1 && k > 0), 11); J.whole(x, 226, 18, ramp(s, 5.4, 7)); J.house(-40, H, 80, 64, 0.5); D.tree(396, H, 0.8, now);
    },
    wash({ s, now }) {
      const FY = 190, k = ramp(s, 1, 4), h = ramp(s, 4, 6.8); V.room(now, { FY });
      // 铜壶往盆里倒水。布上沾的脏泥是黑的，一冲就干净；再看里面：分成两半的心合成一个
      J.haze(130, 130, 90, 0.4); J.ewer(148, 108, -0.95 * ramp(s, 0.2, 1.2), 1.7); if (s > 0.8) for (let n = 0; n < 6; n++) { g.beginPath(); g.moveTo(112 + n * 1.6, 90); g.quadraticCurveTo(100 + n * 1.4, 120, 100 + n * 2, 196); ink('150,200,250', 0.75 + 0.25 * Math.sin(now * 8 + n), 2); } J.bowl(104, 224, 58, BRONZE, 0); ell(104, 194, 50, 6); fill(`rgba(${Math.round(lerp(90, 60, k))},${Math.round(lerp(62, 120, k))},${Math.round(lerp(60, 180, k))},1)`); ink(LAMP, 0.9, 1.2);
      poly([[30, 100], [82, 100], [80, 176], [33, 178]], '#a8a08e', FAIR, 1, 1.3); fade(1 - k, () => { for (const [x, y, w, h, q] of [[46, 122, 9, 5, 0.4], [62, 134, 13, 6, -0.3], [48, 150, 11, 5, 0.2], [68, 158, 7, 4, 0.6], [64, 114, 5, 3, 0]]) { ell(x, y, w, h, q); fill('#3a2420'); } });
      const X = 292, Y = 146; haze(X, Y, 90, 0.6 + 0.4 * h); for (const e of [-1, 1]) { const d = e * 26 * (1 - h); g.beginPath(); g.arc(X + d, Y, 40, e < 0 ? Math.PI / 2 : -Math.PI / 2, e < 0 ? Math.PI * 1.5 : Math.PI / 2); g.closePath(); fill(e < 0 ? `rgb(${Math.round(lerp(86, 236, h))},${Math.round(lerp(44, 236, h))},${Math.round(lerp(58, 232, h))})` : 'rgb(236,238,236)'); ink(h > 0.95 ? '255,226,158' : PALE, 1 - h, 1.6); } J.whole(X, Y, 50, ramp(s, 5.8, 7.2));
    },
    feast({ s, now }) {
      const FY = 184, k = ramp(s, 2.4, 5.2); V.room(now, { FY }); 
      // 一屋子人喝酒大笑；笑声的波纹停了，杯子倒扣，灯低下去，人人蒙着灰坐到地上哭
      box(110, 178, 180, 9, '#5a3a26', CLAY, 1, 1.6); for (const x of [122, 270]) box(x, 187, 8, 26, '#5a3a26', CLAY, 1, 1.3); J.lamp(200, 176, 1.1, now, 1 - 0.75 * k); haze(200, 150, 150, 0.8 * (1 - k), '255,196,120'); for (const [x, e] of [[136, 1], [168, -1], [236, 1], [266, -1]]) at(x, 176 - 6 * k, Math.PI * k, () => J.cup(0, -6 * k, 1)); 
      [[70, 188], [96, 214], [150, 226], [250, 226], [304, 214], [330, 188]].forEach(([x, y], n) => { const Y = lerp(y - Math.abs(Math.sin(now * 5 + n)) * 9 * (1 - k), y + 18, k); if (k < 0.6) M.say(x, Y, -Math.PI / 2 + (x < 200 ? 0.4 : -0.4), LAMP, 1 - k * 1.6, now + n, 34, 3); man(x, Y, 8, 1 - 0.45 * k); if (k > 0.5) { fade((k - 0.5) * 2, () => { for (let m = 0; m < 5; m++) { ell(x - 8 + m * 4, Y - 8 - (m % 2) * 2, 2.4, 1.6); fill('#8b8f9e'); } for (let m = 0; m < 2; m++) { const t = (now * 0.5 + m / 2 + n * 0.17) % 1; ell(x + (m ? 4 : -4), Y + 8 + t * 20, 1.6, 3); fill(`rgba(170,206,255,${1 - t})`); } }); } });
    },
    lift({ s, now }) {
      sky(1); const H = 222, d = ramp(s, 0.3, 2), k = ramp(s, 3, 6.8); god(200, -20, 56, now); hills(H - 14, L, R, 0.8); ground(H - 10);
      // 一个人把自己放到最低，下到坑里伏着；上头的光照进坑里，把他一直托到高处
      [[60, H - 6], [100, H + 2], [300, H + 2], [342, H - 6]].forEach(([x, y]) => man(x, y, 7, 0.85)); g.beginPath(); g.moveTo(146, H - 6); g.quadraticCurveTo(160, H + 44, 200, H + 44); g.quadraticCurveTo(240, H + 44, 254, H - 6); g.closePath(); fill('#050812'); ink(STONE, 1, 1.6); const y = k > 0 ? lerp(H + 26, 84, k) : lerp(H - 22, H + 26, d); fall(170, 230, 10, H + 36, now, ramp(s, 1.8, 3.4), 60); haze(200, y, lerp(20, 110, k), 0.95); if (k > 0) for (let n = 0; n < 9; n++) { const t = n / 9; if (lerp(H + 26, 84, t) > y + 16) seg(192 + (n % 2) * 16, lerp(H + 26, 84, t), 192 + (n % 2) * 16, lerp(H + 26, 84, t) - 10, GOLD, 0.95, 2); } man(200, y, 12); J.whole(200, y, 20, ramp(s, 5.6, 7));
    },
    slander({ s, now }) {
      sky(0.8); const H = 212, k = ramp(s, 0.4, 3), c = ramp(s, 3.4, 6); hills(H - 14, L, R, 0.7); ground(H - 10); J.house(-60, H, 80, 64, 0.7); J.house(460, H, 80, 64, 0.7);
      // 这人对着兄弟吐出红色的乱话。兄弟背后立着写了规矩的石板：打在人身上的话，也一道道打在石板上，把字涂脏了
      J.slab(300, H, 108, 142, c > 0.5 ? RED : STONE); haze(300, H - 80, 90, 0.7 * (1 - c)); for (let n = 0; n < 6; n++) J.N.strand(92, H - 14, 250 + (n % 3) * 34, H - 116 + n * 20, cl(k * 1.2 - n * 0.05), now * 1.6, RED, 0.9, 3, 0.2 + n * 0.02, 2, n % 2); for (let n = 0; n < 9; n++) { const a = cl(c * 1.6 - n * 0.07), [p, q, r] = RND[n + 90]; ell(262 + p * 76, H - 124 + q * 96, (7 + r * 8) * a, (5 + r * 5) * a, r * 3); fill('#5a1018'); ink(RED, 0.9 * a, 1.1); }
      red(78, H - 8, 12, k); const sh = Math.sin(now * 18) * 1.4 * k; haze(230 + sh, H + 14, 40, 0.8 * (1 - c * 0.6)); man(230 + sh, H + 14, 10, 1 - 0.35 * c);
    },
    seat({ s, now }) {
      sky(0.8); const H = 214, k = ramp(s, 0.6, 3.6), b = ramp(s, 3.8, 6); hills(H - 14, L, R, 0.7); ground(H - 10); V.road((t) => [lerp(-420, 200, t), 232], 22, 22);
      // 一条路通到石板跟前，照着走的人一个个在走；这人却离开路，爬上审判座，坐在石板上头指手画脚
      J.slab(118, H + 2, 84, 104); haze(118, H - 50, 70, 0.7); for (let n = 0; n < 4; n++) { const q = (now * 0.05 + n / 4) % 1; man(lerp(-60, 84, q), 226 + hop(now, 1, n), 6.4); } steps(-60, 238, 84, 238, 1, GOLD, 0.8); J.bema(300, H + 8, 1.2, b > 0.4 ? RED : STONE); const pts = [[150, 230], [212, H - 4], [236, H - 30], [262, H - 58], [300, H - 88]], q = k * 4, i = Math.min(3, Math.floor(q)), x = lerp(pts[i][0], pts[i + 1][0], q - i), y = lerp(pts[i][1], pts[i + 1][1], q - i); steps(150, 240, 214, 240, k, RED, 0.8); red(x, y, 11, b); if (b > 0) M.say(300, H - 88, Math.PI - 0.25, RED, b, now, 130, 5);
    },
    one({ s, now }) {
      sky(1); const H = 214, k = ramp(s, 0.6, 3.6), a = ramp(s, 3.6, 6.6); hills(H - 14, L, R, 0.7); ground(H - 10); god(200, 44, 78, now); J.slab(200, 168, 62, 74, '255,226,158');
      // 天上只有一位。他一手把水里快沉的人提上来，一手让高墙倒下；下面的审判座空了，刚才那人小小的站在旁边
      ell(84, H + 26, 74, 18); fill('#1c3a5c'); ink(LAMP, 0.95, 1.5); const y = lerp(H + 24, H - 50, a); if (k > 0) for (let m = -1; m <= 1; m++) { g.beginPath(); g.moveTo(176 + m * 5, 70); g.quadraticCurveTo(110, 80, lerp(176, 84 + m * 6, k), lerp(70, y - 14, k)); ink('255,226,158', 0.95 * k, 2); } haze(84, y, 20 + 50 * a, 0.9); man(84, y, 10); for (let n = 0; n < 5; n++) { const t = (now * 0.9 + n / 5) % 1; if (a > 0.2) { ell(78 + n * 3, lerp(y + 10, H + 24, t), 1.4, 2.8); fill('rgba(170,206,255,.9)'); } }
      for (let r = 0; r < 6; r++) for (let n = 0; n < 4; n++) { const q = RND[r * 4 + n + 60], f = ease(cl(a * 1.7 - (5 - r) * 0.12)); at(lerp(288 + n * 24 + (r % 2) * 9, 270 + q[0] * 120, f), lerp(H + 4 - r * 17, H + 14 + q[1] * 28, f), (q[2] - 0.5) * 3 * f, () => box(-11, -15, 22, 15, '#39425f', STONE, 1, 1.2)); } for (let m = -1; m <= 1; m++) { g.beginPath(); g.moveTo(224 + m * 5, 70); g.quadraticCurveTo(290, 60, lerp(224, 324 + m * 9, k), lerp(70, H - 104, k)); ink('255,226,158', 0.95 * k * (1 - a * 0.7), 2); } man(200, H + 26, 6, 0.8);
    },
    plan({ s, now }) {
      sky(0.9); const H = 214, k = (n) => ramp(s, 0.3 + n * 1.5, 1.7 + n * 1.5); hills(H - 14, L, R, 0.7); ground(H - 10); man(60, H + 14, 11); man(32, H + 26, 7); man(92, H + 28, 7); J.D.donkey(140, H + 34, 0.62, 1, now, 0); J.sack(136, H + 12, 0.42); M.say(60, H + 14, -1.1, LAMP, 0.8, now, 50, 4);
      // 商人把往后一年都算好了：去那座城、住满四季、摆开摊子、钱堆起来；全是他脑子里的淡淡的画
      haze(250, 86, 190, 0.6, '150,180,240'); haze(110, 170, 70, 0.4, '150,180,240'); seg(124, 119, 376, 119, LAMP, 0.7, 1.2);
      fade(k(0), () => { for (const [x, w, h] of [[146, 24, 30], [168, 22, 42], [190, 22, 28]]) J.house(x, 118, w, h, 1); }); fade(k(1), () => { D.tree(236, 118, 0.42, now); for (let n = 0; n < 12; n++) { const t = (n / 12) * TAU - Math.PI / 2; const q = cl(k(1) * 13 - n); at(236 + Math.cos(t) * 34, 82 + Math.sin(t) * 30, 0, () => { g.beginPath(); g.arc(0, 0, 4 * q, -Math.PI / 2, Math.PI / 2); g.quadraticCurveTo(2.2, 0, 0, -4 * q); fill('#ffe9b8'); }); } }); fade(k(2), () => { for (const e of [282, 324]) seg(e, 118, e, 80, WOODEN, 1, 2.4); poly([[276, 80], [330, 80], [336, 90], [270, 90]], '#7e2a4a', CLAY, 1, 1.2); box(280, 104, 46, 5, '#5a3a26', CLAY, 1, 1.1); jar(292, 104, 14, 1); J.sack(312, 104, 0.3); }); fade(k(3), () => { haze(354, 104, 34, 0.9); J.coinsAt(352, 118, 0.62); });
    },
    mist({ s, now }) {
      sky(0.9); const H = 210, a = ramp(s, 0, 2.6), b = ramp(s, 4.2, 7.6), v = a * (1 - b), dawnA = 0.55 * ramp(s, 4, 7.8); K0.dawn(dawnA); hills(H - 30, L, R, 0.9); ground(H - 14, 0.9);
      // 河面上起了一阵雾，里面有那个商人、他的驴、他算好的那座城；太阳一出来，雾散了，地上空空的
      ell(200, H + 34, 520, 14); fill('#1c3a5c'); ink(LAMP, 0.6, 1.2); fade(v, () => { for (const [x, w, h] of [[250, 40, 48], [290, 38, 66], [330, 42, 44]]) J.house(x, H - 2, w, h, 0.8); J.D.donkey(170, H + 14, 0.7, 1, now, 0); man(112, H - 6, 11); man(80, H, 6); });
      for (let n = 0; n < 34; n++) { const [p, q, r] = RND[n + 300], x = L + p * (R - L) + Math.sin(now * 0.4 + n) * 14 + b * 60, y = H - 74 + q * 100 - b * 70, w = 60 + r * 90; const e = g.createRadialGradient(x, y, 0, x, y, w); e.addColorStop(0, `rgba(206,218,240,${0.34 * v})`); e.addColorStop(1, 'rgba(206,218,240,0)'); g.save(); g.translate(0, y * 0.68); g.scale(1, 0.32); g.fillStyle = e; g.beginPath(); g.arc(x, y, w, 0, TAU); g.fill(); g.restore(); } for (let n = 0; n < 9; n++) { const y = H - 66 + n * 11 - b * 30, pts = []; for (let x = L; x <= R; x += 16) pts.push([x, y + Math.sin(x * 0.02 + n + now * 0.5) * 6]); path(pts); ink('222,230,248', 0.42 * v, 1.5); }
      palm(352, H + 4, 80, 0.9); D.tree(40, H - 4, 0.6, now); steps(60, H + 12, 112, H + 12, 1, LAMP, 0.9 * (1 - b)); 
    },
    sail({ s, now }) {
      sky(1); const k = ramp(s, 0.4, 2.4), go = ramp(s, 3, 7.6); god(200, -14, 58, now); hills(150, L, R, 0.5); water(0, 3, 0.4, 172);
      // 码头上，商人先停下来朝上头说一句；风这才来，帆鼓起，船载着他走了
      M.say(84, 176, -Math.PI / 2 + 0.5, '255,226,158', (1 - go) * ramp(s, 0.2, 1), now, 110, 5); const x = lerp(196, 268, go); if (go > 0) { wind(0.9 * go); fall(60, 340, 0, 150, now, go, 30); } at(x, 176 + Math.sin(now * 1.3) * 3, Math.sin(now * 1.1) * 0.025, () => { g.scale(1.25, 1.25); ship({ sail: ramp(s, 2.6, 4) }); }); const m = ramp(s, 2, 3.2); haze(lerp(84, x - 40, m), lerp(180, 142, m), 60, 0.9); man(lerp(84, x - 40, m), lerp(182, 146, m) - Math.sin(Math.PI * m) * 18, 10); J.whole(lerp(84, x - 40, m), lerp(182, 146, m) - Math.sin(Math.PI * m) * 18, 16, k); water(3, 8, 0.34, 184);
      box(-420, 196, 540, 14, '#5a4030', CLAY, 1, 1.5); for (let e = -400; e < 120; e += 40) seg(e, 210, e, 280, WOODEN, 1, 5); jar(28, 196, 30, 1); J.sack(56, 196, 0.6);
    },
    boast({ s, now }) {
      sky(0.8); const H = 214, k = ramp(s, 0.4, 5.2), p = ramp(s, 5.2, 6); hills(H - 14, L, R, 0.7); ground(H - 10);
      // 他往一只羊皮袋里吹气，说那就是他自己；袋子搁在地上，越鼓越大，比房子还高，缝线都绷红了，里面全是空的
      J.house(-40, H - 4, 70, 62, 0.8); J.house(366, H - 4, 60, 62, 0.8); const w = lerp(17, 50, k), h = lerp(30, 88, k), X = 172, G = H + 16, sh = Math.sin(now * 14) * 1.4 * p, c = k > 0.6 ? RED : CLAY, nx = X - w * 0.5 - 6, ny = G - h * 1.12;
      // 皮袋：搁在地上压平了底，上面收成一个歪向左边的袋口，绕着一圈松开的绳
      g.beginPath(); g.moveTo(X - w * 0.66, G); g.bezierCurveTo(X - w * 1.16, G - h * 0.1, X - w * 1.12 - sh, G - h * 0.72, X - w * 0.4, G - h * 0.88); g.quadraticCurveTo(X - w * 0.36 - 3, G - h, nx - 5, ny + 4); g.lineTo(nx + 6, ny - 5); g.quadraticCurveTo(X - w * 0.1, G - h * 1.0, X + w * 0.06, G - h * 0.92); g.bezierCurveTo(X + w * 1.0 + sh, G - h * 0.82, X + w * 1.2, G - h * 0.12, X + w * 0.68, G); g.quadraticCurveTo(X, G + 5, X - w * 0.66, G); g.closePath(); fill('#6a4030'); ink(c, 1, 2.2);
      seg(X - w * 0.42 - 3, G - h * 0.93, X - w * 0.05, G - h * 0.985, FAIR, 1, 2.6); g.beginPath(); g.moveTo(X - w * 0.05, G - h * 0.985); g.quadraticCurveTo(X + w * 0.3 + 5, G - h * 0.98, X + w * 0.26 + 4, G - h * 0.72); ink(FAIR, 0.9, 1.5);
      for (const e of [-0.62, -0.3, 0.06, 0.42]) { g.beginPath(); g.moveTo(X - w * 0.2 + e * w * 0.25, G - h * 0.88); g.quadraticCurveTo(X + e * w * 0.9, G - h * 0.74, X + e * w * 1.1, G - h * 0.5); ink('30,16,14', 0.7, 1.3); }
      { const S = (t) => [lerp(X - w * 0.9, X + w * 0.92, t), G - h * 0.24 + Math.sin(Math.PI * t) * h * 0.08], P = []; for (let t = 0; t <= 1.001; t += 0.05) P.push(S(t)); path(P); ink(FAIR, 0.8, 1.3); for (let n = 0; n < 11; n++) { const [x, y] = S((n + 0.5) / 11); seg(x - 1, y - 3.6, x + 1, y + 3.6, FAIR, 0.85, 1.2); } }
      red(nx - 25, ny - 10, 10, 1); for (let n = 0; n < 5; n++) { const q = (now * 0.9 + n / 5) % 1, e = (n % 3) * 3 - 3; seg(lerp(nx - 14, nx - 5, q), lerp(ny - 6, ny - 2, q) + e, lerp(nx - 11, nx - 2, q), lerp(ny - 5, ny - 1, q) + e, PALE, 0.9, 1.4); } [[60, 246], [150, 252], [292, 250], [336, 246]].forEach(([x, y]) => man(x, y, 5.6, 0.85));
    },
    pass({ s, now }) {
      sky(0.8); const H = 206, w = cl(s / 7), x = lerp(-10, 344, w), near = cl(1 - Math.abs(x - 172) / 60); hills(H - 14, L, R, 0.7); ground(H - 12); V.road((t) => [lerp(-420, 820, t), 222], 30, 30);
      // 他手里有饼、有水，路边倒着一个又饿又渴的人。他看见了，停了一停，还是走过去；背着的饼和水越走越暗
      const slow = x; haze(200, H + 48, 30, 0.5 * (1 - w)); man(200, H + 48, 8, lerp(0.7, 0.32, w)); ring(200, H + 48, 8, LAMP, 0.7, 1.2); J.bowl(232, H + 58, 14, CLAY, 0); M.say(200, H + 46, -2.2, LAMP, 0.9 * (1 - ramp(s, 4.6, 6.4)), now, 40, 3);
      if (near > 0) for (let n = 0; n < 7; n++) { const t = n / 7, q = near; ell(lerp(slow, 200, t), lerp(214, H + 38, t), 1.8, 1.8); fill(`rgba(${GOLD},${q})`); } steps(-20, 234, slow - 8, 234, 1, LAMP, 0.8); const past = ramp(s, 4.2, 6.6); haze(slow, 214, 46, 0.8 * (1 - past)); man(slow, 214, 11); light(slow, 214, 0.1 + 7 * past, RED, past); fade(1 - 0.45 * past, () => { J.loaf(slow + 22, 222, 1.5); jar(slow - 22, 226, 28, 1); }); J.house(-120, H + 4, 80, 64, 0.8); J.house(480, H + 4, 80, 64, 0.8); D.tree(64, H - 2, 0.8, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
