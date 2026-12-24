// 《宝经》全经十七首偈的画面。没有情节：只画偈里说到的东西（鬼神、供品、财宝、城门石柱、开花的林子、种子、灯），不加人、不加事。
// 从头到尾同一套说法：佛 = 带一圈光芒的金光（不画样子，和《吉祥经》同一种）；说这首诗的那一位 = 一点金光（经文没说是谁）；
// 鬼神 = 带短芒的白光；人 = 蓝白小光；佛的弟子（僧）= 淡金光，外面一圈；法 = 一条金边的路，通到一池静水；
// 贪求、恶事 = 红（钩、火、绳、刺）；「愿平安」= 一圈圈往外的金环。那盏灯从第一刻就在，到第 14 首才灭。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, ramp, seeded, makeFilm } from './kit.js';
import { DARK, LEAF, ORA, PINK, RED, SAGE, WHITE, brushes } from './mangala-sutta-kit.js';

const GREY = '132,142,172', DRY = '206,180,128', COOL = '130,190,236', RUBY = '236,130,150', JADE = '140,220,170';
export const BEATS = [
  { at: '它一开头不是对人说话', set: 'gather', dur: 7, p: { come: 1 } },
  { at: '愿你们个个心里欢喜', set: 'gather', dur: 6, p: { come: 1, glad: 1 } },
  { at: '给你们献上供品', set: 'village', dur: 8, p: { give: 1 } },
  { at: '你们要守护他们', set: 'village', dur: 6.5, p: { give: 1, guard: 1 } },
  { at: '天上有什么上好的宝物', set: 'wealth', dur: 6.5, p: {} },
  { at: '没有一样比得上如来', set: 'wealth', dur: 6, p: { b: 1 } },
  { at: '这句真话本身就有力量', set: 'safe', dur: 7, p: {} },
  { at: '释迦牟尼', set: 'still', dur: 8, p: { out: 1 } },
  { at: '没有什么能和这个法相比', set: 'still', dur: 6, p: { out: 1, way: 1 } },
  { at: '「无间」的定', set: 'samadhi', dur: 8, p: {} },
  { at: '两两成对', set: 'pairs', dur: 7, p: {} },
  { at: '值得人供养', set: 'pairs', dur: 8, p: { gift: 1 } },
  { at: '用坚定的心好好用功', set: 'cool', dur: 7, p: { go: 1 } },
  { at: '白白得到了熄灭的清凉', set: 'cool', dur: 7, p: { go: 1, dip: 1 } },
  { at: '城门石柱，四面来的风', set: 'pillar', dur: 8, p: { wind: 1 } },
  { at: '这个好人就像那根石柱', set: 'pillar', dur: 7, p: { wind: 1, man: 1 } },
  { at: '把圣谛讲得清清楚楚', set: 'truths', dur: 7.5, p: {} },
  { at: '最多再投生七次', set: 'lives', dur: 8, p: {} },
  { at: '同时丢掉了三样东西', set: 'fetters', dur: 7, p: {} },
  { at: '脱离了四种苦处', set: 'woes', dur: 7, p: {} },
  { at: '六种大罪', set: 'six', dur: 7, p: {} },
  { at: '做不到把它瞒着不说', set: 'confess', dur: 8, p: {} },
  { at: '枝头开满了花', set: 'grove', dur: 7.5, p: { bloom: 1 } },
  { at: '它通向涅槃', set: 'grove', dur: 7, p: { bloom: 1, teach: 1 } },
  { at: '把最好的给人', set: 'best', dur: 8, p: {} },
  { at: '种子已经毁了', set: 'seed', dur: 8, p: {} },
  { at: '眼前这盏灯', set: 'out', dur: 8, p: { lit: 0 } },
  { at: '向佛致敬', set: 'homage', dur: 6.5, p: { h1: 1 } },
  { at: '向如来的法致敬', set: 'homage', dur: 6.5, p: { h1: 1, h2: 1 } },
  { at: '向如来的僧致敬', set: 'homage', dur: 8, p: { h1: 1, h2: 1, h3: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
START.gather = { come: 0, glad: 0 }; START.village = { give: 0, guard: 0 }; START.wealth = { b: 0 }; START.still = { out: 0, way: 0 }; START.pairs = { gift: 0 };
START.cool = { go: 0, dip: 0 }; START.pillar = { wind: 0, man: 0 }; START.grove = { bloom: 0, teach: 0 }; START.out = { lit: 1 }; START.homage = { h1: 0, h2: 0, h3: 0 };

const RND = (() => { const r = seeded(91); return Array.from({ length: 260 }, () => [r(), r(), r(), r()]); })();
const TREES = [[-330, 196, 1], [-210, 190, 0.9], [-70, 194, 1.05], [70, 186, 0.9], [330, 186, 0.92], [462, 192, 1.02], [600, 190, 0.9], [735, 196, 1]];
/** 鬼神落脚的地方：[x, y, 地上 0 / 空中 1]，前 14 个在中间 */
const SPIRITS = [[36, 204, 0], [104, 196, 0], [132, 218, 0], [258, 198, 0], [296, 218, 0], [362, 202, 0], [60, 84, 1], [122, 48, 1], [176, 96, 1], [238, 60, 1], [296, 100, 1], [350, 56, 1], [10, 128, 1], [392, 126, 1],
  [-300, 206, 0], [-180, 200, 0], [-60, 210, 0], [470, 206, 0], [580, 200, 0], [700, 208, 0], [-250, 70, 1], [-130, 100, 1], [-40, 50, 1], [450, 60, 1], [540, 104, 1], [660, 64, 1], [770, 100, 1], [-380, 110, 1]];
const HUTS = [[-262, 206, 50, 56], [-140, 200, 46, 52], [44, 206, 50, 56], [124, 196, 42, 48], [278, 196, 42, 48], [356, 206, 50, 56], [512, 200, 46, 52], [646, 206, 50, 56]];
const GUARDS = Array.from({ length: 10 }, (_, n) => { const t = (n / 10) * TAU + 0.31; return [200 + Math.cos(t) * 184, 198 + Math.sin(t) * 50]; });
const HOMES = [[384, 204], [312, 222], [200, 240], [92, 222], [18, 200], [60, 146], [130, 142], [176, 118], [226, 112], [350, 146]];
const COINS = RND.slice(0, 56).map(([a, b]) => [118 + (a - 0.5) * 104 * (1 - b * 0.8), 213 - b * 36]).sort((p, q) => q[1] - p[1]);
const GROVE = [[-350, 200, 1], [-250, 190, 0.8], [-150, 202, 1.05], [-48, 192, 0.85], [56, 200, 1.02], [140, 188, 0.74], [262, 188, 0.76], [344, 200, 1.04], [446, 192, 0.85], [548, 202, 1.05], [650, 190, 0.8], [752, 200, 1]];
const TOPS = [[-36, -74], [-20, -98], [-2, -110], [18, -112], [36, -94], [46, -72], [6, -86], [-14, -64]];
const PAIRS = Array.from({ length: 8 }, (_, n) => [307 + 28 * Math.cos((n / 8 + 1 / 16) * TAU), 150 + 24 * Math.sin((n / 8 + 1 / 16) * TAU)]); // 四双八位，围成一圈
const CROWD = (() => { const r = seeded(123), out = []; for (let n = 0; n < 34; n++) out.push([L + r() * (R - L), 12 + r() * 76, 1]); for (let n = 0; n < 22; n++) out.push([L + r() * (R - L), 218 + r() * 12, 0]); for (let n = 0; n < 48; n++) out.push([L + r() * (R - L), 238 + r() * 24, 2]); return out; })();

const sets = (K0) => {
  const K = brushes(K0);
  const { g, along, at, bale, bowl, buddha, clouds, curve, dash, dawn, dim, ell, fill, flame, flower, glow, grass, ground, hills, hooks, hut, ink, jar, lamp, light, part, path, pool, ring, road, say, seat, seg, shape, shout, sky, smoke, steps, tangle, thorns, tree } = K;
  const folk = (x, y, r = 3.4, c = LAMP, a = 1) => light(x, y, r, c, a);
  /** 佛的弟子：淡金光，外面一圈 */
  const monk = (x, y, r = 4.8, a = 1, rim = 1) => { glow(x, y, r * 4.4, r * 4.2, SAGE, 0.42 * a * rim); light(x, y, r, SAGE, a); };
  /** 鬼神：白光，一圈短芒 */
  const spirit = (x, y, now, k = 1, a = 1, n = 0) => { if (a <= 0.01) return; for (let m = 0; m < 8; m++) { const t = (m / 8) * TAU - now * 0.05 + n, q = (m % 2 ? 8 : 12) * k * (0.94 + 0.06 * Math.sin(now * 1.7 + m + n)); seg(x + Math.cos(t) * 5.5 * k, y + Math.sin(t) * 5.5 * k, x + Math.cos(t) * q, y + Math.sin(t) * q, WHITE, 0.7 * a, 0.8); } light(x, y, 3.4 * k, WHITE, a); };
  /** 「愿平安」：一圈圈往外的金环 */
  const peace = (x, y, now, a, far = 300, sq = 0.3) => { if (a <= 0.01) return; for (let n = 0; n < 4; n++) { const t = (now * 0.14 + n / 4) % 1, r = 24 + t * far; ell(x, y, r, r * sq); ink(GOLD, 0.85 * Math.sin(Math.PI * t) * a, 1.5); } };
  /** 一颗磨圆的宝石（当时不切面） */
  const gem = (x, y, r, c, a, now, n = 0) => dim(a, () => {
    const w = r * (n % 3 === 1 ? 0.82 : 1.05), h = r * (n % 3 === 2 ? 0.9 : 0.78); glow(x, y, r * 3, r * 3, c, 0.3);
    shape([[x - w, y + h * 0.1], [x - w * 0.95, y - h * 0.9, x - w * 0.1, y - h], [x + w * 0.9, y - h * 0.95, x + w, y - h * 0.05], [x + w * 0.95, y + h * 0.95, x + w * 0.05, y + h], [x - w * 0.95, y + h, x - w, y + h * 0.1]]); g.closePath(); fill(`rgba(${c},0.62)`); ink(c, 1, 1.1);
    shape([[x - w * 0.66, y - h * 0.1], [x - w * 0.6, y - h * 0.62, x - w * 0.05, y - h * 0.68]]); ink(WHITE, 0.85, 1.2); shape([[x - w * 0.2, y + h * 0.7], [x + w * 0.6, y + h * 0.62, x + w * 0.7, y + h * 0.05]]); ink(c, 0.7, 0.8);
    const q = r * (0.9 + 0.5 * Math.sin(now * 2.3 + n)); seg(x + r * 0.5 - q * 0.5, y - r * 0.8, x + r * 0.5 + q * 0.5, y - r * 0.8, WHITE, 0.9, 0.6); seg(x + r * 0.5, y - r * 0.8 - q * 0.5, x + r * 0.5, y - r * 0.8 + q * 0.5, WHITE, 0.9, 0.6);
  });

  /** 夜里聚着的地方：一盏灯，说话的那一位，四面来的鬼神 */
  const gatherScene = (now, come, glad, lit, half) => {
    sky(1); hills(184, 0.6); ground(186);
    TREES.forEach(([x, y, k], n) => { if (Math.abs(x - 200) < half + 80) tree(x, y, k, now, 0.5, n); });
    hut(-100, 198, 52, 58, 0.5, now, 1); hut(528, 198, 52, 58, 0.5, now, 2); grass(198, 262, 60);
    seat(212, 242, 24); lamp(206, 240, 1.6, now, lit); smoke(220, 228, ramp(1 - lit, 0.55, 1), now, 3, 44);
    if (glad > 0.01) shout(168, 216, 0.75 * glad, 170);
    light(168, 216, 5.6 * (1 + 0.05 * Math.sin(now * 2.2)), GOLD, 1); ring(168, 216, 12, GOLD, 0.6, 1);
    SPIRITS.forEach(([x, y, air], n) => {
      if (Math.abs(x - 200) > half + 40) return;
      const d = RND[n][0] * 0.55, k = ramp(come * 1.55, d, d + 0.45); if (k <= 0.01) return;
      const sx = air ? x + (x < 200 ? -90 : 90) : x + (x < 200 ? -230 : 230), sy = air ? y - 210 : y + 6, lean = 0.1 * glad;
      const px = lerp(lerp(sx, x, k), 168, lean), py = lerp(lerp(sy, y, k), 216, lean) + Math.sin(now * 1.1 + n) * (air ? 2.5 : 0.8), j = Math.max(0, k - 0.3);
      if (k < 1) seg(lerp(sx, x, j), lerp(sy, y, j), px, py, WHITE, 0.45 * (1 - k), 0.8);
      spirit(px, py, now, 1 + 0.25 * glad, k, n); glow(px, py, 30 + 2 * Math.sin(now * 1.6 + n), 28, WHITE, 0.4 * glad * k);
    });
  };

  /** 村子：t 供品摆到第几秒，day 白天，guard 鬼神围成一圈守着，safe 平安的金环 */
  const villageScene = ({ now, t, day, guard, safe, half }) => {
    sky(1); dawn(0.6 * day); hills(182, 0.7); ground(184, day > 0.5 ? '#16233f' : '#111a33');
    for (const [x, k, n] of [[-380, 1, 2], [-60, 0.9, 3], [440, 0.95, 4], [580, 0.9, 5], [760, 1, 6]]) if (Math.abs(x - 200) < half + 80) tree(x, 196, k, now, 0.6, n);
    tree(200, 200, 1.12, now, 0.8, 1); grass(212, 262, 50);
    const put = (n) => ramp(t, 0.9 + (n % 4) * 0.45 + (n % 2) * 3.4, 1.9 + (n % 4) * 0.45 + (n % 2) * 3.4);
    HUTS.forEach(([x, y, w, h], n) => {
      if (Math.abs(x - 200) > half + 60) return;
      hut(x, y, w, h, lerp(0.55, 1, guard), now, n);
      const k = put(n), out = Math.sin(Math.PI * k), bx = x + w * 0.36, by = y + 13;
      if (k > 0.5) bowl(bx, by, 0.85, 0.9);
      if (out > 0.02) { folk(lerp(x, bx - 9, out), lerp(y - 2, by - 7, out), 3.6, LAMP, cl(out * 3)); if (k < 0.5) bowl(lerp(x, bx - 9, out) + 7, lerp(y - 2, by - 7, out) + 3, 0.6, 0.9); }
    });
    // 树下也放
    [[180, 210, 8], [224, 212, 9]].forEach(([bx, by, n]) => { const k = put(n), out = Math.sin(Math.PI * k), d = bx < 200 ? -1 : 1; if (k > 0.5) bowl(bx, by, 0.85, 0.9); if (out > 0.02) folk(lerp(bx + d * 46, bx + d * 10, out), by - 6, 3.6, LAMP, cl(out * 3)); });
    if (guard > 0.01) dash(() => { ell(200, 198, 184, 50); ink(WHITE, 0.5 * guard, 1); }, [2, 6]);
    GUARDS.forEach(([gx, gy], n) => { const [hx, hy] = HOMES[n], x = lerp(hx, gx, guard), y = lerp(hy, gy, guard) + Math.sin(now * 1.1 + n) * 1.6; spirit(x, y, now, 1.05, 1, n); glow(x, y, 24, 22, WHITE, 0.35 * guard); });
    for (const [x, y, n] of [[-330, 150, 1], [-210, 216, 2], [-110, 140, 3], [470, 150, 4], [570, 216, 5], [690, 150, 6], [770, 212, 7]]) if (Math.abs(x - 200) < half + 20) { spirit(x, y + Math.sin(now + n) * 1.6, now, 1.05, 1, n); glow(x, y, 24, 22, WHITE, 0.35 * guard); }
    if (safe > 0.01) { glow(200, 198, 340, 120, GOLD, 0.3 * safe); peace(200, 200, now, safe, 430); }
  };

  return {
    // 夜里一盏灯；地上的、空中的白光从四面聚过来
    gather({ now, p, half }) { gatherScene(now, p.come, p.glad, 1, half); },

    // 白天、黑夜，人们走到门口、树下放一碗吃的；鬼神就在旁边。然后鬼神围成一圈，守着睡下的村子
    village({ s, now, p, B, half }) { const on = B.p.guard ? 1 : 0; villageScene({ now, t: on ? 99 : s, day: on ? 0 : ramp(s, 0.2, 1.2) * (1 - ramp(s, 3.2, 4.2)), guard: p.guard, safe: 0, half }); },
    safe({ s, now, half }) { villageScene({ now, t: 99, day: 0, guard: 1, safe: ramp(s, 1.2, 3.6), half }); },

    // 地上的钱财，天上的宝石；那道金光一出来，它们都暗下去
    wealth({ s, now, p, B, half }) {
      const on = B.p.b ? 1 : 0, a1 = on ? 1 : ramp(s, 0.2, 1.6), a2 = on ? 1 : ramp(s, 2, 3.6), d = lerp(1, 0.3, p.b);
      sky(1); clouds(0.75); hills(214, 0.5); ground(216);
      [[52, 66, 11, COOL], [118, 88, 9, RUBY], [198, 60, 13, WHITE], [274, 90, 9, JADE], [344, 64, 11, COOL], [-70, 80, 10, JADE], [-200, 62, 12, RUBY], [-330, 86, 10, WHITE], [470, 84, 10, RUBY], [590, 60, 12, WHITE], [720, 86, 10, JADE]].forEach(([x, y, r, c], n) => { if (Math.abs(x - 200) < half + 40) gem(x, y + Math.sin(now * 0.8 + n) * 2, r, c, a2 * d, now, n); });
      dim(a1 * d, () => {
        for (const x of [-300, -170, 500, 640, 760]) if (Math.abs(x - 200) < half + 40) { jar(x, 216, 36, 1); bale(x + 40, 216, 30, 20); for (let n = 0; n < 9; n++) { ell(x - 44 + (n % 5) * 7 + (n > 4 ? 3 : 0), 213 - (n > 4 ? 5 : 0), 7, 2.5); fill('#6b5426'); ink(GOLD, 0.9, 0.8); } }
        jar(38, 216, 42, 1); gem(38, 166, 6, RUBY, 1, now, 7); jar(180, 216, 30, 1);
        for (const [x, y] of COINS) { ell(x, y, 7, 2.5); fill('#6b5426'); ink(GOLD, 0.95, 0.8); }
        // 打开的箱子
        shape([[256, 186], [262, 158], [336, 158], [330, 186]]); g.closePath(); fill('#1a2747'); ink(GOLD, 0.9, 1.1); for (const x of [278, 316]) seg(x + (x < 297 ? -3 : 3), 158, x, 186, GOLD, 0.5, 0.8);
        shape([[258, 188], [270, 174, 293, 174], [316, 174, 328, 188]]); g.closePath(); fill('#7c5a34'); ink(GOLD, 1, 1); gem(276, 180, 5, JADE, 1, now, 3); gem(296, 176, 6, COOL, 1, now, 4); gem(314, 181, 5, RUBY, 1, now, 5);
        g.beginPath(); g.rect(254, 186, 78, 30); fill('#1f2c4d'); ink(GOLD, 1, 1.3); for (const x of [272, 314]) seg(x, 186, x, 216, GOLD, 0.6, 0.9); seg(254, 198, 332, 198, GOLD, 0.35, 0.6); ell(293, 198, 4, 5); fill('#0a1022'); ink(GOLD, 0.9, 0.9);
        for (let n = 0; n < 11; n++) { const u = n / 10; ell(332 + u * 40, 190 + Math.sin(Math.PI * u) * 18 + u * 22, 2, 2); fill(`rgba(${WHITE},0.95)`); } // 一串珠子
      });
      buddha(200, 138, now, 1.7, p.b);
    },

    // 树下那道金光坐着不动；周围三堆火一堆堆灭掉，伸过来的红钩缩回去，面前的水静下来。然后一条金边的路通到这里
    still({ now, p, half }) {
      const o = p.out, w = p.way; sky(1); hills(182, 0.7); ground(184);
      for (const [x, y, k, n] of [[-340, 198, 1, 1], [-190, 192, 0.9, 2], [-56, 196, 1, 3], [470, 196, 1, 4], [610, 192, 0.9, 5], [740, 198, 1, 6]]) if (Math.abs(x - 200) < half + 80) tree(x, y, k, now, 0.5, n);
      dim(w, () => { g.beginPath(); path([[L, 238], [140, 238], [202, 246], [202, 254], [140, 258], [L, 258]]); g.closePath(); fill('#3f4566'); path([[L, 238], [140, 238], [202, 246]]); ink(GOLD, 1, 1.5); path([[L, 258], [140, 258], [202, 254]]); ink(GOLD, 1, 1.5); for (let x = L + 10; x < 186; x += 22) seg(x, 248, x + 9, 248, GOLD, 0.6, 0.9); glow(110, 248, 170, 30, GOLD, 0.42); });
      hooks(40, 166, 42, 1 - o, now, 9);
      tree(252, 210, 1.3, now, 0.9, 0); seat(252, 230, 34); pool(252, 251, 62, 8, o);
      [[112, 222, 58], [334, 214, 52], [374, 244, 62]].forEach(([x, y, h], n) => { const on = 1 - ramp(o, 0.3 + n * 0.17, 0.66 + n * 0.17); ell(x, y + 1, 11, 3); fill('#0a1022'); ink(PALE, 0.6, 0.8); flame(x, y, h * on, now, n); smoke(x, y - 3, (1 - on) * 0.9, now, n, 40); });
      buddha(252, 206, now, 1.25);
    },

    // 佛称赞的那种定：一圈圈乱晃的线静成同心圆；一静下来，那点光当下就成了金的，中间没有间隔
    samadhi({ s, now }) {
      const X = 252, Y = 160, calm = ramp(s, 0.6, 4.2), got = ramp(s, 4.2, 4.9); sky(1); hills(200, 0.7); ground(202);
      seat(66, 186, 28); buddha(66, 160, now, 1.05); say(84, 160, 0, 0.85, 80, GOLD, now, 0.4);
      glow(X, Y, 130, 110, GOLD, 0.34 * got);
      for (let n = 0; n < 5; n++) {
        const r = 17 + n * 11, wob = (1 - calm) * (4 + n * 2.2), ox = (1 - calm) * Math.sin(now * 2.1 + n * 1.7) * 5, oy = (1 - calm) * Math.cos(now * 1.7 + n) * 4, pts = [];
        for (let q = 0; q <= 60; q++) { const t = (q / 60) * TAU, rr = r + wob * Math.sin(3 * t + now * 3 + n) + wob * 0.6 * Math.sin(5 * t - now * 2.3 + n * 2); pts.push([X + ox + Math.cos(t) * rr, Y + oy + Math.sin(t) * rr * 0.92]); }
        path(pts); g.closePath(); ink(LAMP, (0.8 - n * 0.11) * (1 - got), 1.1); path(pts); g.closePath(); ink(GOLD, (0.9 - n * 0.12) * got, 1.2);
      }
      light(X + (1 - calm) * Math.sin(now * 4) * 2.5, Y, 6.4, LAMP, 1 - got); light(X, Y, 7, GOLD, got);
      // 底下一汪水：波纹平了
      const pts = []; for (let x = 176; x <= 328; x += 4) pts.push([x, 236 + (1 - calm) * 3.2 * Math.sin(x * 0.21 + now * 4)]); ell(252, 238, 78, 9); fill('#27477a'); path(pts); ink(got > 0.5 ? GOLD : LAMP, 0.9, 1.2); for (const d of [-5, 5]) seg(196 + Math.abs(d) * 3, 238 + d * 0.9, 308 - Math.abs(d) * 3, 238 + d * 0.9, LAMP, 0.3, 0.6);
    },

    // 四级台阶，每一级两个人：一个正在往上走，一个已经坐定。有人在台阶下放一碗饭，旁边长出一棵结满果子的树
    pairs({ s, now, p, B }) {
      const on = B.p.gift ? 1 : 0, G = 240, X0 = 128, W = 62, H = 32, st = [[L, G], [X0, G]];
      sky(1); hills(G - 2, 0.5);
      for (let n = 0; n < 4; n++) st.push([X0 + n * W, G - (n + 1) * H], [n < 3 ? X0 + (n + 1) * W : R, G - (n + 1) * H]);
      path([...st, [R, 700], [L, 700]]); g.closePath(); fill('#131d38'); path(st); ink(PALE, 0.85, 1.3);
      for (let n = 0; n < 4; n++) { const y = G - (n + 1) * H, x = X0 + n * W; for (let q = 5; q < H; q += 6) seg(x + 1.5, y + q, x + 9, y + q, PALE, 0.3, 0.6); seg(x + 3, y + 4, n < 3 ? x + W + 2 : R, y + 4, PALE, 0.2, 0.6); }
      for (let n = 1; n < 6; n++) seg(L, G + n * n * 2.6, X0, G + n * n * 2.6, PALE, 0.2 - n * 0.025, 0.6);
      for (let n = 0; n < 4; n++) {
        const a = on ? 1 : ramp(s, 0.4 + n * 1.1, 1.3 + n * 1.1), y = G - (n + 1) * H, x = X0 + n * W; if (a <= 0.01) continue;
        dim(a, () => {
          steps([[x - 30, y + H - 3], [x - 5, y + H - 3]], 1, SAGE, 0.7, 7); const up = (now * 0.5 + n * 0.3) % 1; // 正在走的：一步步迈上这一级
          monk(x - 2 + up * 16, y + H - 10 - ease(cl(up * 1.6)) * H, 4.4, 1, 0);
          ell(x + 43, y - 2, 11, 2.6); fill('#22304f'); ink(SAGE, 0.8, 0.9); monk(x + 43, y - 10, 4.8);
        });
      }
      const gk = p.gift, t = on ? ramp(s, 3, 6.6) : 0;
      if (t > 0.05) { tree(52, G, t * 0.92, now, 1, 2); dim(ramp(t, 0.65, 1), () => { glow(52, G - 70, 66, 48, GOLD, 0.3); for (const [bx, by] of [[-30, -50], [-13, -68], [8, -52], [26, -72], [30, -48], [-4, -90], [15, -86]]) { ell(52 + bx, G + by, 5.6, 6.3); fill('#b8863a'); ink(GOLD, 1, 1.1); seg(52 + bx, G + by - 6, 52 + bx + 1, G + by - 10, LEAF, 0.9, 0.9); } }); }
      if (gk > 0.01) { steps([[-40, G - 3], [80, G - 3]], gk, LAMP, 0.6); dim(ramp(gk, 0.7, 0.95), () => bowl(108, G - 3, 1.3, 0.9)); folk(lerp(-40, 84, gk), G - 11, 4.2); }
    },

    // 一条路，路边是罐子、货和伸出来的红钩；三点淡金的光不停不拐，一直走。然后走进一池静水，红钩缩了
    cool({ now, p, half }) {
      const go = p.go, d = p.dip, Y = 220; sky(1); hills(182, 0.7); ground(184);
      for (const [x, k, n] of [[-330, 1, 1], [-190, 0.9, 2], [520, 1, 4], [680, 0.9, 5]]) if (Math.abs(x - 200) < half + 80) tree(x, 196, k, now, 0.5, n);
      g.beginPath(); g.rect(L, Y - 7, 232 - L, 16); fill('#2b3c69'); seg(L, Y - 7, 234, Y - 7, PALE, 0.7, 1); seg(L, Y + 9, 228, Y + 9, PALE, 0.7, 1);
      jar(60, 204, 32, 0.95); bale(94, 204, 28, 17); jar(124, 204, 24, 0.95); jar(176, 204, 28, 0.95); gem(94, 180, 5, RUBY, 0.9, now, 1);
      hooks(84, 178, 36, lerp(1, 0.22, d), now, 9); hooks(178, 174, 28, lerp(1, 0.22, d), now, 7);
      glow(308, Y, 140, 64, COOL, 0.36 * d); pool(308, Y + 4, 82, 15, d);
      steps([[-90, Y + 2], [226, Y + 2]], go, SAGE, 0.5, 12);
      for (let n = 0; n < 3; n++) {
        const x = lerp(lerp(-50 - n * 36, 222 - n * 30, go), [346, 300, 268][n], d), y = lerp(Y - 5 + [2, -5, 4][n], Y + [5, -4, 7][n], d) + Math.sin(now * 5 + n * 2) * 0.8 * (1 - d) * (go < 1 ? 1 : 0);
        for (let m = 0; m < 2; m++) { const t = (now * 0.3 + m / 2 + n * 0.2) % 1; ell(x, y + 6, 7 + t * 14, 2 + t * 4); ink(LAMP, 0.7 * (1 - t) * d, 0.9); }
        monk(x, y, 5);
      }
    },

    // 城门口那根柱子，地下埋得比地上还深；四面的风轮着吹，旗子和草东倒西歪，它不动。看透真理的人站在旁边，也一样
    pillar({ now, p, half }) {
      const G = 192, w = p.wind, m = p.man, A = [0, 1, 2, 3].map((k) => w * Math.max(0, Math.sin(now * 0.6 + k * TAU / 4))), bend = A[0] - A[2];
      const xa = L + Math.floor((Math.max(L, 200 - half - 30) - L) / 16) * 16, xb = Math.min(R, 200 + half + 30);
      sky(0.9); hills(G - 54, 0.5);
      g.beginPath(); g.rect(L, G - 62, R - L, 62); fill('#111b34'); seg(L, G - 62, R, G - 62, GOLD, 0.85, 1.2);
      seg(xa, G - 66, xb, G - 66, GOLD, 0.45, 0.8); for (let x = xa; x < xb; x += 16) seg(x, G - 66, x, G - 62, GOLD, 0.45, 0.7); // 墙头一道木栏
      for (let y = G - 54, r = 0; y < G; y += 8, r++) { seg(xa, y, xb, y, GOLD, 0.2, 0.5); for (let x = xa + (r % 2) * 8; x < xb; x += 16) seg(x, y, x, y + 8, GOLD, 0.16, 0.5); }
      for (const x of [130, 270]) {
        g.beginPath(); g.rect(x - 19, G - 106, 38, 106); fill('#15203d'); ink(GOLD, 0.85, 1.1); for (let y = G - 96; y < G - 6; y += 9) seg(x - 16, y, x + 16, y, GOLD, 0.2, 0.5); g.beginPath(); g.rect(x - 24, G - 110, 48, 5); fill('#1c2948'); ink(GOLD, 0.8, 0.9);
        g.beginPath(); g.rect(x - 3, G - 84, 6, 10); fill(`rgba(${GOLD},0.6)`);
        seg(x, G - 112, x, G - 136, PALE, 0.9, 1.1); const fx = Math.abs(bend) > 0.08 ? bend * 20 : 3, fy = Math.abs(bend) > 0.08 ? Math.sin(now * 9) * 2 * w : 9; path([[x, G - 136], [x + fx, G - 131 + fy], [x, G - 126]]); g.closePath(); fill(`rgba(${RED},0.5)`); ink(RED, 1, 1); // 门楼上的旗
      }
      g.beginPath(); g.rect(156, G - 76, 88, 76); fill('#060a16'); ink(GOLD, 0.85, 1.2); for (const [y, w2] of [[G - 84, 54], [G - 94, 50]]) { g.beginPath(); g.rect(200 - w2, y, w2 * 2, 6); fill('#1c2948'); ink(GOLD, 0.8, 0.9); } for (const q of [-36, -12, 12, 36]) seg(200 + q, G - 88, 200 + q, G - 84, GOLD, 0.7, 1); // 平的木过梁，两道横木
      for (const d of [-1, 1]) { shape([[200 + d * 44, G], [200 + d * 44, G - 60], [200 + d * 31, G - 50], [200 + d * 31, G - 2]]); g.closePath(); fill('#1a2747'); ink(PALE, 0.7, 0.9); for (let y = G - 44; y < G - 4; y += 10) seg(200 + d * 43, y - 2, 200 + d * 32, y, PALE, 0.3, 0.6); } // 开着的两扇门
      for (const [x, y] of [[186, G - 30], [204, G - 40], [216, G - 26]]) { g.beginPath(); g.rect(x, y, 2.4, 3.4); fill(`rgba(${GOLD},0.55)`); } // 门洞里远处的窗
      ground(G);
      // 把地剖开看：柱子埋在土里的那一截
      g.beginPath(); g.roundRect(152, G + 1, 96, 78, [0, 0, 26, 26]); fill('#0a1124'); ink(PALE, 0.3, 0.7); for (let n = 0; n < 46; n++) { const [a, b] = RND[n + 60], x = 158 + a * 84, y = G + 5 + b * 58; if (Math.abs(x - 200) > 13) seg(x, y, x + 3.5, y + 1.6, PALE, 0.3, 0.6); }
      g.beginPath(); g.rect(190, G, 20, 62); fill('#26345a'); ink(GOLD, 0.85, 1.1); for (let y = G + 9; y < G + 60; y += 9) seg(191, y, 209, y, GOLD, 0.3, 0.6);
      g.beginPath(); g.rect(189, G - 50, 22, 50); fill('#31416a'); ink(GOLD, 1, 1.5); for (const x of [195, 200, 205]) seg(x, G - 46, x, G - 3, GOLD, 0.4, 0.7); g.beginPath(); g.rect(185, G - 57, 30, 7); fill('#31416a'); ink(GOLD, 1, 1.4);
      // 草
      for (let n = 0; n < 40; n++) { const [a, b, c] = RND[n + 120], x = L + a * (R - L), y = G + 5 + b * 34; if ((x > 146 && x < 254) || Math.abs(x - 200) > half + 20) continue; for (const d of [-2, 0, 2]) seg(x + d, y, x + d * 1.6 + bend * 10 + Math.sin(now * 3 + n) * 1.4 * w, y - 9 - c * 5 + Math.abs(bend) * 3, LEAF, 0.6, 0.8); }
      // 四面的风：左、远、右、近，轮着来
      for (let k = 0; k < 4; k++) { if (A[k] <= 0.02) continue; for (let n = 0; n < 10; n++) {
        const t = (now * 0.5 + n * 0.1 + k * 0.3 + (n % 3) * 0.21) % 1, pts = [], side = k % 2 === 0, dir = k === 0 || k === 1 ? 1 : -1;
        const u = side ? lerp(200 - dir * (half + 70), 200 + dir * (half + 70), t) : lerp(k === 1 ? -70 : 320, k === 1 ? G + 20 : G - 110, t), v = side ? G + 14 - n * 15 : 40 + n * 36;
        for (let q = 0; q < 9; q++) { const wv = Math.sin(q * 0.8 + now * 3 + n) * 2.4; pts.push(side ? [u - dir * q * 6, v + wv] : [v + wv, u - dir * q * 6]); }
        path(pts); ink(n % 3 ? PALE : LAMP, 0.8 * A[k] * Math.sin(Math.PI * t), n % 2 ? 0.8 : 1.3); ell(pts[0][0], pts[0][1], 1.2, 1.2); fill(`rgba(${LAMP},${0.8 * A[k] * Math.sin(Math.PI * t)})`);
      } }
      if (m > 0.01) {
        [[78, G - 8], [112, G + 16], [314, G + 14], [352, G - 8]].forEach(([x, y], n) => { const px = x + bend * 24 + Math.sin(now * 5 + n * 2) * 1.6 * w, py = y - Math.abs(bend) * 5; seg(px - bend * 16, py, px, py, LAMP, 0.4 * m * Math.abs(bend), 0.8); folk(px, py, 3.8, LAMP, m); });
        dash(() => seg(232, G + 1, 232, G + 56, GOLD, 0.9 * m, 1.3), [3, 3]); glow(232, G - 12, 46, 40, GOLD, 0.3 * m); monk(232, G - 12, 5.6, m); ring(232, G - 12, 14, GOLD, m, 1.5);
      }
    },

    // 佛把四条真理一条条讲清楚：缠住的苦、带钩的渴求、熄了以后的静、一条路。听的人里有一个真听懂了
    truths({ s, now }) {
      const Y = 148, got = ramp(s, 4.5, 5.9); sky(1); hills(200, 0.7); ground(202);
      seat(58, 176, 28); buddha(58, 150, now, 1.05); say(74, 150, 0, 0.85, 34, GOLD, now, 0.45);
      [134, 188, 242, 296].forEach((x, n) => {
        const k = ramp(s, 0.5 + n * 0.9, 1.4 + n * 0.9);
        seg(x, Y + 25, 352, 196, GOLD, 0.3 * k * got, 0.7); ell(x, Y, 25, 25); fill('#0d1530'); dash(() => ring(x, Y, 25, PALE, 0.55 * (1 - k), 1), [3, 4]); ring(x, Y, 25, GOLD, k, 1.6);
        dim(lerp(0.22, 1, k), () => { g.save(); ell(x, Y, 24, 24); g.clip(); if (n === 0) tangle(x, Y, 15, 1, now); else if (n === 1) hooks(x, Y, 22, 1, now, 7); else if (n === 2) { ell(x, Y + 9, 17, 4); fill('#27477a'); ink(GOLD, 0.9, 1); for (const d of [-1, 1]) seg(x + d * 5, Y + 9, x + d * 11, Y + 9, LAMP, 0.6, 0.6); light(x, Y - 4, 4.6, GOLD, 1); } else { const way = road(x + 9, Y - 20, x - 6, Y + 25, 1.4, 11, { bend: 5, c: '#3a3f58', edge: GOLD, a: 1 }); for (let u = 0.25; u < 1; u += 0.22) { const [wx, wy] = way(u); ell(wx, wy, 1.6, 1); fill(`rgba(${GOLD},0.95)`); } } g.restore(); });
      });
      folk(322, 232, 3.8); folk(376, 222, 3.8); folk(352, 204, 5, LAMP, 1 - got); glow(352, 204, 50, 44, GOLD, 0.3 * got); if (got > 0.01) { monk(352, 204, 5.2, got); ring(352, 204, 14, GOLD, got, 1.5); }
    },

    // 一生是一道拱。他晃晃悠悠地过，最多七道；第八道是虚线，没有踏上去
    lives({ s, now }) {
      const G = 214, X0 = 30, W = 42, q = ramp(s, 0.5, 6.2) * 7, end = ramp(s, 6.2, 7.4); sky(1); hills(G - 2, 0.5); ground(G);
      const arc = (n, u1, c, a, wd) => { const pts = []; for (let u = 0; u <= u1 + 0.001; u += 0.04) pts.push([X0 + (n + u) * W, G - Math.sin(Math.PI * u) * 36]); if (pts.length > 1) { path(pts); ink(c, a, wd); } };
      for (let n = -11; n < 0; n++) arc(n, 1, PALE, 0.22, 0.8); // 以前数不清的生
      for (let n = 0; n < 7; n++) { const k = cl(q - n); arc(n, 1, PALE, 0.3, 0.8); arc(n, k, SAGE, 0.95, 1.9); ell(X0 + n * W, G, 3, 3); fill('#111a33'); ring(X0 + n * W, G, 3, k > 0 ? SAGE : PALE, 0.9, 1.1); }
      dash(() => arc(7, 1, PALE, lerp(0.55, 0.3, end), 1), [2, 5]);
      const ex = X0 + 7 * W;
      const n = Math.min(6, Math.floor(q)), u = cl(q - n), loose = 1 - ramp(s, 5.8, 6.4);
      const x = lerp(X0 + (n + u) * W + Math.sin(now * 3.1) * 3.5 * loose, ex + 16, end), y = lerp(G - Math.sin(Math.PI * u) * 36 - 8 + Math.cos(now * 2.3) * 3 * loose, G - 62, ease(end));
      glow(x, y, 70, 60, GOLD, 0.4 * end); monk(x, y, 5.2); ring(x, y, 13.5, GOLD, end, 1.5); ring(x, y, 19 + Math.sin(now * 1.3), GOLD, 0.45 * end, 0.9);
    },

    // 三根红绳拴着他。他一看清，三根同时断，落在地上
    fetters({ s, now }) {
      const G = 222, see = ramp(s, 1.6, 2.3), k = ramp(s, 2.3, 3.6), X = 200 + Math.sin(now * 6) * 1.6 * (1 - see), Y = lerp(176, 154, ramp(s, 2.6, 4.8)); sky(1); hills(G - 2, 0.6); ground(G);
      glow(200, Y, 100, 86, GOLD, 0.4 * see); ring(200, Y, 12 + 90 * ramp(s, 1.6, 3.4), GOLD, 0.8 * see * (1 - ramp(s, 2.2, 3.4)), 1.6);
      [[84, G + 4], [316, G + 4], [200, G + 28]].forEach(([x, y], n) => {
        const mx = (x + 200) / 2, my = (y - 12 + 176) / 2 + 2, ex = lerp(mx, x + (200 - x) * 0.4 + (n === 2 ? 22 : 0), k), ey = lerp(my, y + 1, ease(k));
        if (k < 1) { path(curve(X, Y, lerp(X, mx, 0.5), lerp(Y, my, 0.5) + 3, lerp(mx, lerp(X, mx, 0.4), k), lerp(my, Y + 16, k), 14)); ink(RED, 1 - k, 2.2); }
        const c = curve(x, y - 12, lerp(x, ex, 0.5), lerp((y - 12 + ey) / 2 + 3, y + 4, k), ex, ey, 14); path(c); ink(RED, 0.95, 2.2); for (let q = 2; q < 14; q += 3) seg(c[q][0] - 1.4, c[q][1] - 1.6, c[q][0] + 1.4, c[q][1] + 1.6, '120,44,36', 0.9, 0.8);
        g.beginPath(); g.rect(x - 3.5, y - 18, 7, 20); fill('#2b3a5e'); ink(PALE, 0.9, 1.1); seg(x - 5, y - 12, x + 5, y - 12, RED, 0.95, 2);
      });
      light(X, Y, 6, LAMP, 1 - see); if (see > 0.01) { monk(X, Y, 6, see); ring(X, Y, 14.5, GOLD, see, 1.5); }
    },

    // 路面底下四个冒火的洞，各有一个口子开在路上。他走过去，口子一个个盖上了
    woes({ s, now }) {
      const Y = 170, go = ramp(s, 0.5, 6.2), x = lerp(16, 366, go); sky(1); hills(Y - 2, 0.6);
      g.fillStyle = '#131d38'; g.fillRect(L, Y, R - L, 700); seg(L, Y, R, Y, PALE, 0.85, 1.2); seg(L, Y + 9, R, Y + 9, PALE, 0.3, 0.7);
      for (let n = 0; n < 90; n++) { const [a, b] = RND[n + 40], rx = L + a * (R - L), ry = Y + 16 + b * 100; seg(rx, ry, rx + 5, ry + 1.5, PALE, 0.16, 0.6); }
      [74, 158, 242, 326].forEach((cx, n) => {
        const shut = ramp(x - cx, -28, 4);
        g.beginPath(); g.rect(cx - 8, Y - 1, 16, 30); fill('#060a16'); seg(cx - 8, Y, cx - 8, Y + 28, RED, lerp(0.8, 0.25, shut), 0.9); seg(cx + 8, Y, cx + 8, Y + 28, RED, lerp(0.8, 0.25, shut), 0.9);
        g.beginPath(); g.moveTo(cx - 25, 256); g.lineTo(cx - 25, 222); g.arc(cx, 222, 25, Math.PI, TAU); g.lineTo(cx + 25, 256); g.closePath(); fill('#060a16'); ink(RED, lerp(0.95, 0.3, shut), 1.2);
        glow(cx, 238, 34, 34, RED, lerp(0.6, 0.1, shut)); flame(cx, 255, lerp(28, 7, shut), now, n, lerp(1, 0.6, shut));
        if (shut > 0.01) { g.beginPath(); g.rect(cx - 12, Y - 3, 24 * shut, 5.5); fill('#4a4a5c'); ink(GOLD, 1, 1.2); }
      });
      steps([[16, Y - 3], [366, Y - 3]], go, SAGE, 0.5, 12); glow(x, Y - 12, 44, 38, GOLD, 0.25); monk(x, Y - 12, 5.4); ring(x, Y - 12, 14, GOLD, 0.8, 1.3);
    },

    // 六根红刺摆在他面前。他没有伸手；它们一根根褪成灰的，倒下去
    six({ s, now }) {
      const G = 212, X = 200, Y = 122; sky(1); hills(G - 2, 0.6); ground(G);
      glow(X, Y, 84, 72, GOLD, 0.3); monk(X, Y, 5.8); ring(X, Y, 14, GOLD, 0.9, 1.4); ring(X, Y, 20 + Math.sin(now * 1.3), GOLD, 0.4, 0.8);
      for (let n = 0; n < 6; n++) {
        const t = ramp(s, 0.8 + n * 0.75, 2 + n * 0.75), bx = 62 + n * 55, by = G + 12 + (n % 2) * 12, sg = bx < 200 ? 1 : -1, pts = [[bx, by]];
        for (let q = 1; q <= 7; q++) { const th = -Math.PI / 2 + sg * (0.22 + (q / 7) * (0.25 + t * 1.75)) + Math.sin(now * 1.5 + n + q * 0.4) * 0.03 * (1 - t), [px, py] = pts.at(-1); pts.push([px + Math.cos(th) * 9, Math.min(by + 2, py + Math.sin(th) * 9)]); }
        glow(bx, by - 28, 30, 36, RED, 0.3 * (1 - t)); thorns(pts, RED, 1 - t, 1.3); thorns(pts, '176,184,208', t, 1.3);
      }
    },

    // 他做了一件错事（一团红）。筐子刚要扣上去盖住，又翻倒在一边；他带着那团红走到灯下、同伴面前，说了出来
    confess({ s, now }) {
      const G = 206, a = ramp(s, 0.3, 1), down = ramp(s, 1.2, 2.5), aside = ramp(s, 2.8, 3.8), mv = ramp(s, 4, 5.8), tell = ramp(s, 5.6, 6.4), fade = ramp(s, 6.6, 7.8); sky(1); hills(G - 2, 0.6); ground(G);
      glow(336, 226, 120, 60, GOLD, 0.22); lamp(332, 246, 1.6, now); monk(300, 204, 5.2); monk(372, 208, 5.2);
      const mx = lerp(92, 196, mv), my = 196, bx = lerp(138, 246, mv), by = 234;
      dim(a, () => { glow(bx, by, 38, 30, RED, lerp(0.5, 0.14, fade)); for (let m = 0; m < 3; m++) { const pts = []; for (let q = 0; q <= 50; q++) { const t = (q / 50) * TAU; pts.push([bx + 16 * (0.62 * Math.sin(t * (2 + m) + m * 1.3) + 0.34 * Math.sin(t * 5 + m)), by + 11 * (0.6 * Math.cos(t * 3 + m * 0.8) + 0.34 * Math.sin(t * (4 - m) + m * 2))]); } path(pts); ink(RED, lerp(1, 0.4, fade), 1.6); } });
      dim(ramp(s, 0.6, 1.1), () => at(lerp(138, 58, aside), lerp(lerp(172, 226, down), 246, aside), -1.9 * aside, () => { g.beginPath(); g.ellipse(0, 0, 27, 32, 0, Math.PI, TAU); g.closePath(); fill(DARK); ink(PALE, 1, 1.4); for (const q of [0.3, 0.6, 0.86]) { g.beginPath(); g.ellipse(0, 0, 27 * q, 32, 0, Math.PI, TAU); ink(PALE, 0.4, 0.7); } for (const q of [9, 18, 26]) { g.beginPath(); g.ellipse(0, -q, 27 * Math.sqrt(1 - (q / 32) ** 2), 2.4, 0, 0, Math.PI); ink(PALE, 0.4, 0.7); } g.beginPath(); g.ellipse(0, 0, 27, 3.4, 0, 0, TAU); ink(PALE, 0.9, 1.1); }));
      say(mx + 10, my, 0.05, tell, 60, SAGE, now, 0.5); glow(mx, my, 48, 42, GOLD, 0.24); monk(mx, my, 6); ring(mx, my, 15, GOLD, 0.8, 1.4);
    },

    // 热季头一个月：林子里一棵棵树的枝头开出花来。然后那道金光在林子里讲；一条路从这里通到远处的静光
    grove({ now, p, half }) {
      const b = p.bloom, t = p.teach; sky(1); dawn(0.34); hills(180, 0.7); ground(182, '#16233f');
      dim(t, () => { glow(236, 178, 84, 30, GOLD, 0.8); light(236, 180, 3, GOLD, 1); const way = road(236, 184, 292, 300, 3, 34, { bend: 22, c: '#3a3f58', edge: GOLD, a: 0.95 }); for (let u = 0.12; u < 1; u += 0.1) { const [wx, wy, ww] = way(u); ell(wx + (Math.round(u * 10) % 2 ? ww * 0.2 : -ww * 0.2), wy, 1 + ww * 0.09, 0.6 + ww * 0.05); fill(`rgba(${GOLD},0.85)`); } });
      GROVE.forEach(([x, y, k], n) => {
        if (Math.abs(x - 200) > half + 80) return;
        tree(x, y, k, now, 0.9, n);
        TOPS.forEach(([dx, dy], m) => { const d = RND[n * 8 + m][0] * 1.1, a = ramp(b * 1.6, d, d + 0.5); if (a > 0.02) flower(x + dx * k * (n % 2 ? -1 : 1), y + dy * k + Math.sin(now * 0.8 + m) * 0.8, 7.5 * k * a, [PINK, WHITE, ORA][m % 3], a); });
      });
      // 矮树丛
      [[14, 216], [104, 212], [384, 216], [-110, 214], [-210, 218], [-300, 212], [470, 214], [600, 218], [700, 212]].forEach(([x, y], n) => { if (Math.abs(x - 200) > half + 40) return; for (const [dx, rx] of [[-13, 13], [12, 14], [0, 17]]) { ell(x + dx, y - 7, rx, 9); fill('#1c3340'); ink(LEAF, 0.75, 1); } for (let m = 0; m < 4; m++) { const d = RND[n * 4 + m + 100][0] * 1.1, a = ramp(b * 1.6, d, d + 0.5); if (a > 0.02) flower(x - 18 + m * 12, y - 15 - (m % 2) * 4, 5 * a, [WHITE, PINK][m % 2], a); } });
      for (let n = 0; n < 12; n++) { const q = (now * 0.07 + RND[n + 200][0]) % 1, x = L + RND[n + 200][1] * (R - L) + Math.sin(q * 9 + n) * 8, y = 90 + q * 130; ell(x, y, 2.2, 1.2, q * 8 + n); fill(`rgba(${PINK},${0.8 * b * Math.sin(Math.PI * q)})`); } // 落下来的花瓣
      dim(t, () => { seat(166, 232, 30); buddha(166, 208, now, 1.15); say(184, 212, 0.5, 0.8, 60, GOLD, now, 0.5); say(148, 212, Math.PI - 0.5, 0.8, 60, GOLD, now, 0.5); for (const [x, y] of [[98, 238], [124, 252], [206, 254], [232, 242], [262, 250]]) folk(x, y, 3.8); });
    },

    // 那道金光把最好的一份一份送到每个人面前；收到的人身上多了一圈金
    best({ s, now, half }) {
      sky(1); hills(216, 0.6); ground(218);
      shape([[112, 218], [150, 184, 200, 184], [250, 184, 288, 218]]); g.closePath(); fill('#16223f'); ink(PALE, 0.7, 1.1); for (let n = 1; n < 4; n++) { shape([[124 + n * 10, 218], [156 + n * 4, 190 + n * 7, 200, 190 + n * 7], [244 - n * 4, 190 + n * 7, 276 - n * 10, 218]]); ink(PALE, 0.18, 0.6); }
      seat(200, 184, 34); buddha(200, 150, now, 1.5);
      for (let n = -11; n <= 20; n++) {
        const x = 28 + n * 38 + (RND[n + 20][0] - 0.5) * 12, y = 240 + RND[n + 20][1] * 16; if (Math.abs(x - 200) > half + 20) continue;
        const i = Math.min(Math.abs(x - 200) / 38, 7), q = ramp(s, 0.8 + i * 0.5, 2.6 + i * 0.5), c = curve(200, 150, lerp(200, x, 0.7), 96, x, y - 9, 30), got = ramp(q, 0.88, 1);
        if (q > 0.01) { path(part(c, q)); ink(GOLD, 0.5, 0.9); if (q > 0.16 && q < 1) { const [ax, ay] = along(c, q); light(ax, ay, 2.8, GOLD, 1); } }
        glow(x, y, 32, 28, GOLD, 0.6 * got); folk(x, y, 3.8); light(x, y, 4.2, GOLD, got);
      }
    },

    // 把地剖开看：结过果的老枝干了、倒了；土里三颗种子的红芽缩回去，种子裂开，再没有东西长出地面
    seed({ s, now }) {
      const G = 188, old = ramp(s, 0.5, 2.6); sky(1); hills(G - 2, 0.6);
      g.fillStyle = '#141c33'; g.fillRect(L, G, R - L, 700); seg(L, G, R, G, PALE, 0.85, 1.2);
      for (let n = 0; n < 110; n++) { const [a, b] = RND[n + 30], x = L + a * (R - L), y = G + 6 + b * 100; seg(x, y, x + 4, y + 1.5, PALE, 0.17, 0.6); }
      for (const [x, y] of [[176, 126], [230, 116], [284, 128]]) { glow(x, y, 48, 42, GOLD, 0.34); monk(x, y, 5.2); }
      dim(1 - old, () => at(84, G, 1.35 * ease(old), () => { shape([[0, 0], [-5, -34, 2, -70]]); ink(DRY, 1, 2.2); for (const [y, d] of [[-24, -1], [-36, 1], [-48, -1], [-58, 1]]) { shape([[0.5, y], [d * 16, y - 8, d * 22, y + 8]]); ink(DRY, 0.95, 1.4); } for (const [x, y] of [[-20, -8], [21, -22]]) { ell(x, y, 4, 5); fill('#5b4334'); ink(DRY, 0.95, 1.1); } }));
      seg(84, G, 83, G - 7, DRY, 0.95, 2.2); dim(old, () => { shape([[90, G - 2], [120, G - 8, 156, G - 2]]); ink(DRY, 0.95, 2); for (const [x, d] of [[106, -1], [122, 1], [138, -1]]) { shape([[x, G - 4], [x + 5, G - 13 + d * 2, x + 13, G - 6 + d * 4]]); ink(DRY, 0.85, 1.3); } for (const x of [128, 152]) { ell(x, G - 10 + (x > 140 ? 6 : 0), 4, 3); fill('#5b4334'); ink(DRY, 0.9, 1); } });
      [[168, G + 40], [234, G + 34], [300, G + 42]].forEach(([x, y], n) => {
        const k = ramp(s, 2.8 + n * 0.7, 4.2 + n * 0.7), len = (1 - k) * (24 + 2.5 * Math.sin(now * 2.4 + n));
        if (len > 1.2) { const pts = []; for (let q = 0; q <= 8; q++) pts.push([x + Math.sin(q * 0.7 + now * 2 + n) * 2 * (q / 8), y - 8 - (q * len) / 8]); path(pts); ink(RED, 1, 1.8); const [tx, ty] = pts.at(-1); g.beginPath(); g.arc(tx + 2.4, ty, 2.4, Math.PI, Math.PI * 2.2); ink(RED, 1, 1.4); }
        glow(x, y, 30, 24, RED, 0.3 * (1 - k)); ell(x, y, 14, 9, 0.3); fill(k > 0.5 ? '#23263a' : '#5b4334'); ink(k > 0.5 ? GREY : '224,178,142', 1, 1.4);
        if (k > 0.02) { const cr = [[x - 12, y - 5], [x - 5, y + 1], [x - 1, y - 4], [x + 4, y + 3], [x + 8, y - 1], [x + 13, y + 3]]; path(cr); ink('6,10,22', k, 3.4); path(cr); ink(GREY, 0.9 * k, 0.8); }
      });
    },

    // 回到第一刻那盏灯：火苗小下去，灭了，只剩一缕烟
    out({ now, p, half }) {
      g.save(); g.translate(200, 236); g.scale(2.1, 2.1); g.translate(-196, -226); gatherScene(now, 1, 0.4, p.lit, half); g.restore();
      g.fillStyle = `rgba(6,10,24,${0.2 * (1 - p.lit)})`; g.fillRect(L, -400, R - L, 1100);
    },

    // 空中的、地上的鬼神和人，一起转向佛，再转向法，再转向僧；最后平安的金环铺出去
    homage({ s, now, p, half }) {
      const { h1, h2, h3 } = p, G = 178, tx = lerp(lerp(96, 200, h2), 307, h3), ty = lerp(lerp(148, 176, h2), 150, h3), bow = 5 * Math.sin(Math.PI * ramp(s, 0.5, 2.5)); sky(1); hills(G - 2, 0.7); ground(G);
      glow(tx, ty, 90, 64, GOLD, 0.3 * h1); ring(tx, ty, 50 + Math.sin(now * 1.3) * 2, GOLD, 0.5 * h1, 1);
      seat(96, 174, 30); buddha(96, 148, now, 1.2, lerp(0.4, 1, h1));
      dim(lerp(0.35, 1, h2), () => { const way = road(206, 168, 190, 226, 2, 15, { bend: 13, c: '#3a3f58', edge: GOLD, a: 1 }); for (let u = 0.2; u < 1; u += 0.2) { const [wx, wy, ww] = way(u); seg(wx - ww * 0.25, wy, wx + ww * 0.25, wy, GOLD, 0.7, 1); } pool(206, 160, 30, 5.5, 1); for (const d of [-1, 1]) seg(206 + d * 12, 160, 206 + d * 20, 160, LAMP, 0.5, 0.6); });
      dim(lerp(0.35, 1, h3), () => { glow(307, 150, 70, 50, SAGE, 0.3); PAIRS.forEach(([x, y]) => monk(x, y, 4.2)); });
      CROWD.forEach(([x, y, kind], n) => {
        if (Math.abs(x - 200) > half + 30 || (kind === 0 && Math.abs(x - 200) < 30)) return;
        const dx = tx - x, dy = ty - y, d = Math.hypot(dx, dy) || 1, px = x + (dx / d) * 9 * h1, py = y + (dy / d) * 9 * h1 + Math.sin(now * 1.2 + n) * 1.2 + bow * (kind === 1 ? 1.4 : 0.8);
        seg(px + (dx / d) * 9, py + (dy / d) * 9, px + (dx / d) * 22, py + (dy / d) * 22, GOLD, 0.45 * h1, 0.8);
        if (kind === 2) folk(px, py, 3.4); else spirit(px, py, now, 0.95, 1, n);
      });
      peace(200, 196, now, ramp(h3, 0.5, 1), 430);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
