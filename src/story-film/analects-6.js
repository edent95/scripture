// 《论语》第六篇的画面：二十八段话，前半评论学生，后半是短句。没有情节，只画话里说到的东西和关系，不加人、不加事。
// 谁是哪种光见 analects-kit.js：孔子、君子、仁 = 金；学生和一般人 = 蓝白，子贡 = 青，颜回 = 青绿；君主和掌权的大臣 = 紫；好看的样子 = 粉；怒气、过错、祸患 = 红；南子 = 浅桃。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { BROWN, KING, LAND, LEAF, ORA, PINK, RED, RND, TEAL, WALL, mod, props } from './analects-kit.js';

export const BEATS = [
  { at: '可以让他坐北朝南', set: 'south', dur: 7.5, p: {} },
  { at: '他办事简约', set: 'simple', dur: 8, p: {} },
  { at: '不会发泄到别人身上', set: 'anger', dur: 7.5, p: {} },
  { at: '犯过的错', set: 'again', dur: 8, p: {} },
  { at: '不幸他命短', set: 'gone', dur: 7.5, p: {} },
  { at: '一共八百斗', set: 'grain', dur: 8, p: {} },
  { at: '不给有钱人添钱', set: 'urgent', dur: 8, p: {} },
  { at: '你的邻居和乡亲', set: 'share', dur: 7.5, p: {} },
  { at: '两只角又端正', set: 'calf', dur: 8, p: {} },
  { at: '长久地不离开仁', set: 'keep', dur: 8, p: {} },
  { at: '由果断', set: 'able', dur: 5.5, p: { a: 1 } },
  { at: '赐通达事理', set: 'able', dur: 5.5, p: { a: 1, b: 1 } },
  { at: '求多才多艺', set: 'able', dur: 5.5, p: { a: 1, b: 1, c: 1 } },
  { at: '汶水北边', set: 'wen', dur: 8, p: {} },
  { at: '从窗口握着他的手', set: 'window', dur: 8, p: {} },
  { at: '一竹筐饭', set: 'lane', dur: 7.5, p: {} },
  { at: '画了一条线', set: 'stopline', dur: 8, p: {} },
  { at: '君子那样的儒', set: 'ru', dur: 7.5, p: {} },
  { at: '走路不抄小道', set: 'corner', dur: 8, p: {} },
  { at: '是马跑不快啊', set: 'rear', dur: 8, p: {} },
  { at: '光有宋国公子朝', set: 'looks', dur: 7.5, p: {} },
  { at: '不从门口走出屋子', set: 'door', dur: 8, p: {} },
  { at: '配合得恰到好处', set: 'blend', dur: 8, p: {} },
  { at: '侥幸躲过了祸患', set: 'straight', dur: 8, p: {} },
  { at: '以它为乐', set: 'joy', dur: 7.5, p: {} },
  { at: '资质在中等以上', set: 'high', dur: 7.5, p: {} },
  { at: '跟鬼神保持距离', set: 'spirits', dur: 8, p: {} },
  { at: '难的事抢在前面', set: 'hard', dur: 8, p: {} },
  { at: '聪明的人喜爱水', set: 'waters', dur: 7.5, p: {} },
  { at: '齐国变一变', set: 'change', dur: 8, p: {} },
  { at: '觚做得不像觚了', set: 'gu', dur: 7.5, p: {} },
  { at: '赶到井边去', set: 'well', dur: 8, p: {} },
  { at: '再用礼来约束自己', set: 'cords', dur: 8, p: {} },
  { at: '让上天厌弃我', set: 'heaven', dur: 7.5, p: {} },
  { at: '中庸作为一种品德', set: 'level', dur: 8, p: {} },
  { at: '广泛地给百姓好处', set: 'broad', dur: 8, p: {} },
  { at: '自己想站得住', set: 'stand', dur: 8, p: {} },
  { at: '拿自己来推想别人', set: 'near', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, b.set === 'able' ? { a: 0, b: 0, c: 0 } : {}]));

const COLD = '132,146,176', SHELL = '236,226,196', PEACH = '255,206,184', DARK = '34,45,82', STONE = '#2b3654', CLAY = '#6a4c38', CLAYLINE = '226,182,140';

const sets = (K) => {
  const { g, at, ell, fill, hills, horse, ink, jar, light, path, ring, seg, sky, bale, coil, moon } = K;
  const { glow, dim, ground, bez, part, along, rays, sage, tree, hut, home, hall, mat, slip, slips, desk, bowl, lamp, cart } = props(K);
  const person = (x, y, r, k = 0, a = 1, c = LAMP) => { light(x, y, r, c, a); if (k > 0.01 && a > 0.5) light(x, y, r, GOLD, cl(k)); };
  const FAR = [[-70, 1.6], [-200, 1.9], [-340, 1.5], [480, 1.6], [610, 1.9], [740, 1.5]];
  const stage = (now, F, trees = FAR, clear = 0.95) => { sky(clear); hills(F - 6, L, R, 0.85); ground(F); for (const [x, k] of trees) tree(x, F + 3, k, now); };
  const plane = (H) => { hills(H, L, R, 0.9); g.fillStyle = LAND; g.fillRect(L, H, R - L, 600); seg(L, H, R, H, PALE, 0.6, 1); for (let n = 1; n < 10; n++) seg(L, H + n * n * 2.3, R, H + n * n * 2.3, PALE, 0.12, 0.6); };
  const line = (P, k, c, a, w = 1.4) => { if (k > 0.01) { path(part(P, k)); ink(c, a, w); } };
  const flow = (P, now, k, c, n = 3, r = 2.2) => { for (let m = 0; m < n; m++) { const u = mod(now * 0.25 + m / n, 1); if (u < k) light(...along(P, u), r, c, 0.9); } };
  const track = (P, w = 11, a = 1, c = PALE) => { path(P); ink(c, 0.5 * a, w + 1.8); path(P); ink(DARK, 1, w); };
  /** 路上的脚印：折线 P 上从 0 到 k */
  const steps = (P, k, n = 14, c = PALE) => { for (let m = 0; m < n; m++) { const u = m / n; if (u < k - 0.03) { const [x, y] = along(P, u); ell(x, y + (m % 2 ? 2 : -2), 2, 1.2); fill(`rgba(${c},0.6)`); } } };
  const grain = (x, y, w, k = 1) => { if (k <= 0.04) return; const h = w * 0.62 * k; g.beginPath(); g.moveTo(x - w * k, y); g.quadraticCurveTo(x - w * 0.3 * k, y - h * 0.9, x, y - h); g.quadraticCurveTo(x + w * 0.3 * k, y - h * 0.9, x + w * k, y); g.closePath(); fill('#a8823c'); ink(GOLD, 1, 1.2); for (let n = 0; n < w * 1.1; n++) { const [a, b] = RND[(n + 200) % 400], v = b * b, q = (a * 2 - 1) * w * k * (1 - v) * 0.8; ell(x + q, y - 1.5 - v * h * 0.86, 1.5, 0.9, a * 3); fill('#ffe2a0'); } };
  const wave = (x0, y0, x1, y1, now, c, a, k = 1, amp = 3.4) => { if (k <= 0.02 || a <= 0.01) return; const d = Math.hypot(x1 - x0, y1 - y0), m = Math.max(3, Math.ceil(d / 4)), nx = -(y1 - y0) / d, ny = (x1 - x0) / d; const P = Array.from({ length: m + 1 }, (_, n) => { const u = n / m, q = Math.sin(u * d * 0.2 - now * 2.6) * amp * Math.min(1, u * 5, (1 - u) * 5 + 0.2); return [lerp(x0, x1, u) + nx * q, lerp(y0, y1, u) + ny * q]; }); path(part(P, k)); ink(c, a, 1.6); };
  /** 夯土台，顶面中点 (x, y) */
  const block = (x, y, w, F, c = PALE) => { g.beginPath(); g.rect(x - w, y, w * 2, F - y); fill('#1a2544'); ink(c, 0.85, 1.2); for (let q = y + 8; q < F; q += 8) seg(x - w + 2, q, x + w - 2, q, PALE, 0.15, 0.5); };
  /** 戈：长柄，顶上横着一片刃。柄脚在 (x, y) */
  const ge = (x, y, h, rot, c = PALE, a = 1) => at(x, y, rot, () => { seg(0, 0, 0, -h, c, a, 1.8); path([[-3, -h + 4], [15, -h + 7], [20, -h + 11], [13, -h + 12], [-3, -h + 10]]); g.closePath(); fill('#33416a'); ink(c, a, 1.1); });
  const cross = (x, y, a, now) => { if (a <= 0.01) return; for (const e of [-1, 0, 1]) { const h = 8 + 3 * Math.sin(now * 4 + e * 2); path([[x + e * 5, y - 11], [x + e * 6 + 2, y - 11 - h * 0.5], [x + e * 7 - 1, y - 11 - h]]); ink(RED, a, 1.5); } };
  /** 一块有棱角的粗石，底边中点 (x, y) */
  const rock = (x, y, w, h, c = PALE) => { path([[x - w, y], [x - w * 0.86, y - h * 0.62], [x - w * 0.34, y - h], [x + w * 0.42, y - h * 0.9], [x + w * 0.95, y - h * 0.45], [x + w, y]]); g.closePath(); fill(STONE); ink(c, 0.95, 1.4); path([[x - w * 0.34, y - h], [x - w * 0.12, y - h * 0.5], [x - w * 0.3, y]]); ink(c, 0.4, 0.8); path([[x - w * 0.12, y - h * 0.5], [x + w * 0.95, y - h * 0.45]]); ink(c, 0.4, 0.8); };
  const room = (F, now, open = 0) => { sky(0.4); g.fillStyle = '#141d38'; g.fillRect(L, -400, R - L, 400 + F); for (let x = L + 30; x < R; x += 132) { if (open && x > 60 && x < 340) continue; g.fillStyle = '#26345a'; g.fillRect(x - 5, -400, 10, 400 + F); seg(x - 5, -400, x - 5, F, PALE, 0.4, 0.9); seg(x + 5, -400, x + 5, F, PALE, 0.4, 0.9); } seg(L, 30, R, 30, GOLD, 0.5, 1.4); seg(L, 38, R, 38, PALE, 0.25, 0.8); ground(F); for (const x of [-296, -164, 548, 680]) lamp(x, F + 4, 66, 1, now); };
  /** 浅口竹筐，底在 (x, y)，里面盛饭 */
  const basket = (x, y, r) => { ell(x, y - r * 0.9, r * 0.86, r * 0.5, 0, Math.PI, TAU); fill('#efe6cc'); ink(SHELL, 1, 0.8); path([[x - r, y - r * 0.9], [x - r * 0.78, y], [x + r * 0.78, y], [x + r, y - r * 0.9]]); g.closePath(); fill('#5a4a2a'); ink(GOLD, 1, 1.2); for (let n = -3; n <= 3; n++) seg(x + n * r * 0.26, y - r * 0.88, x + n * r * 0.21, y, GOLD, 0.6, 0.7); for (const q of [0.3, 0.6]) seg(x - r * (0.8 + q * 0.18), y - r * q, x + r * (0.8 + q * 0.18), y - r * q, GOLD, 0.6, 0.7); };
  /** 半个葫芦做的瓢，里面一汪水，柄朝右 */
  const gourd = (x, y, r) => { g.beginPath(); g.moveTo(x - r, y - r * 0.8); g.bezierCurveTo(x - r, y + r * 0.35, x + r * 0.7, y + r * 0.35, x + r, y - r * 0.5); g.quadraticCurveTo(x + r * 1.5, y - r * 0.5, x + r * 2.3, y - r * 1.15); g.lineTo(x + r * 2.2, y - r * 1.4); g.quadraticCurveTo(x + r * 1.4, y - r * 0.9, x + r, y - r * 0.8); g.closePath(); fill('#7a5c30'); ink(GOLD, 1, 1.2); ell(x, y - r * 0.8, r, r * 0.26); fill('#4a78b0'); ink(LAMP, 0.95, 1); };
  /** 一条横着流的河，y0 到 y1 */
  const river = (y0, y1, now) => { g.fillStyle = '#1d3a63'; g.fillRect(L, y0, R - L, y1 - y0); seg(L, y0, R, y0, LAMP, 0.8, 1.3); seg(L, y1, R, y1, LAMP, 0.8, 1.3); for (let r = 0; r < 4; r++) { const y = lerp(y0, y1, (r + 0.7) / 4.4); for (let x = L + mod(now * 14 + r * 27, 58) - 58; x < R; x += 58) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 10, y - 3.4, x + 20, y); g.quadraticCurveTo(x + 27, y + 2.6, x + 34, y); ink(LAMP, 0.55, 1); } } };

  return {
    south({ s, now }) {
      const F = 132, sit = ramp(s, 0.6, 3), k = ramp(s, 3, 5.6); stage(now, F, [[-70, 1.3], [-200, 1.6], [-340, 1.3], [480, 1.3], [610, 1.6], [740, 1.3]]);
      // 官署在北（上面），他的座位对着南面（下面）；百姓的家在他面前，一家一家亮起来
      hall(200, F + 2, 1.2); const y = lerp(206, 152, sit); block(200, 160, 36, 172, GOLD); mat(200, 158, 24);
      const H = [[52, 200], [118, 214], [282, 214], [348, 200], [30, 248], [104, 256], [296, 256], [370, 248], [-50, 226], [-130, 250], [-220, 224], [-310, 250], [450, 226], [530, 250], [620, 224], [710, 250]];
      for (const [n, [x, q]] of H.entries()) { const on = cl(k * 2.2 - Math.abs(x - 200) / 260); hut(x, q, 0.72, on); if (n < 8) { line(bez(200, 152, (x + 200) / 2, 176, x, q - 34, 14), on, GOLD, 0.6, 1.2); light(x + (x < 200 ? 32 : -32), q - 4, 4, LAMP, 0.95); } }
      glow(200, y, 90 * k, 60 * k, GOLD, 0.5 * k); person(200, y - 5, 10, k * 0.5); ring(200, y - 5, 16, GOLD, sit, 1.3);
    },

    simple({ s, now }) {
      const F = 176, k = ramp(s, 1.4, 4.4); room(F, now); seg(200, 46, 200, 262, PALE, 0.35, 1);
      // 两边案上都只有一片竹简（办事一样简约）。左：心里认真，光稳稳的，事情一家家送到；右：心里随便，光飘来飘去，线散了
      for (const e of [-1, 1]) {
        const X = 200 + e * 98, ok = e < 0, q = ok ? 0 : 1; mat(X, F + 6, 30, ok ? GOLD : COLD); desk(X, F - 22, 30, 24);
        slip(X + q * 7, F - 25 - q * 1, 26, 5, ok ? 0.9 : 0.1, q * 0.28);
        const lx = X + q * (Math.sin(now * 1.7) * 20 + Math.sin(now * 2.9) * 8), ly = F - 58 + q * Math.sin(now * 2.3) * 11;
        if (ok) { ring(X, F - 58, 17, GOLD, 0.95, 1.5); seg(X, F - 40, X, F - 30, GOLD, 0.8, 1.2); } else for (let n = 1; n < 6; n++) { const t = now - n * 0.16; light(X + Math.sin(t * 1.7) * 20 + Math.sin(t * 2.9) * 8, F - 58 + Math.sin(t * 2.3) * 11, 5 - n * 0.6, COLD, 0.35 - n * 0.05); }
        person(lx, ly, 10, ok ? 0.4 : 0, 1, ok ? LAMP : COLD);
        for (let n = 0; n < 3; n++) { const hx = X + (n - 1) * 54, on = ok ? cl(k * 2 - n * 0.3) : 0; hut(hx, 252, 0.62, on); if (ok) line([[X, F + 12], [hx, 222]], on, GOLD, 0.9, 1.5); else { const P = Array.from({ length: 13 }, (_, m) => [lerp(X, hx + 12, m / 12) + Math.sin(m * 1.7 + n) * 8, lerp(F + 14, 214, m / 12)]); line(P, k * (0.45 + n * 0.1), COLD, 0.8, 1.3); } }
      }
    },

    anger({ s, now }) {
      const F = 214, up = ramp(s, 0.4, 1.8), hold = ramp(s, 2, 3.4), calm = ramp(s, 4.6, 7); stage(now, F);
      // 火在他自己身上起来，一圈青绿把它收住，旁边的人身上一点火星也没有；火自己慢慢小下去
      for (const [n, x] of [48, 112, 288, 352].entries()) { mat(x, F + 14 + (n % 3 ? 10 : 0), 20, PALE, 0.7); light(x, F - 1 + (n % 3 ? 10 : 0), 7.5, LAMP, 0.95); }
      mat(200, F + 14, 30); const h = up * (1 - 0.62 * calm), Y = F - 6; glow(200, Y - 16, 74 * h, 70 * h, RED, 0.65 * h);
      for (let n = -3; n <= 3; n++) { const hh = (56 - Math.abs(n) * 11) * h * (0.8 + 0.2 * Math.sin(now * 5 + n * 1.9)), x = 200 + n * 7, w = Math.sin(now * 3.7 + n) * 4; g.beginPath(); g.moveTo(x - 5, Y); g.quadraticCurveTo(x - 6, Y - hh * 0.5, x + w, Y - hh); g.quadraticCurveTo(x + 6, Y - hh * 0.4, x + 5, Y); fill(`rgba(${RED},0.45)`); ink(RED, 0.95, 1.2); }
      light(200, Y - 2, 10, LEAF, 1); for (const q of [0, 5]) { g.beginPath(); g.arc(200, Y - 18, 50 + q, Math.PI / 2 - Math.PI * hold, Math.PI / 2 + Math.PI * hold); ink(LEAF, hold * (q ? 0.4 : 1), q ? 1 : 2.2); }
    },

    again({ s, now }) {
      const F = 116, one = ramp(s, 0.3, 3.2), two = ramp(s, 3.8, 7.4); sky(0.95); plane(F); for (const [x, z] of [[-60, 1.1], [-190, 1.4], [-320, 1.1], [60, 0.7], [340, 0.7], [470, 1.1], [600, 1.4], [730, 1.1]]) tree(x, F + 6, z, now);
      // 同一条路走两次。上：头一次，绊在石头上，留下红印；下：再来到同一块石头前，绕过去了
      for (const [n, y, k] of [[0, 158, one], [1, 224, two]]) {
        track([[L, y], [R, y]], 30); const P = n ? [...bez(40, y, 120, y, 160, y, 10), ...bez(166, y - 4, 200, y - 44, 236, y - 4, 16), ...bez(244, y, 300, y, 356, y, 10)] : [...bez(40, y, 110, y, 176, y, 20)];
        steps(P, k, 18, n ? LEAF : PALE); rock(206, y + 11, 15, 19, n ? PALE : RED);
        const [x, q] = along(P, k), hit = n ? 0 : ramp(s, 2.9, 3.5);
        if (hit) { ring(178, y - 6, 15, RED, hit, 1.8); }
        light(n ? x : lerp(x, x + 2, hit), q - 6, 8.5, LEAF, n ? cl(two * 8 + 0.35) : 1);
      }
    },

    gone({ s, now }) {
      const F = 200, out = ramp(s, 1.8, 4.6); stage(now, F);
      // 学生们各坐一席；正中那一席，光灭了，只剩一圈；他读过的竹简还摊在案上
      for (const [n, [x, y]] of [[44, 208], [108, 200], [292, 200], [356, 208], [66, 246], [334, 246]].entries()) { mat(x, y + 14, 19, PALE, 0.7); light(x, y, 7, LAMP, 0.7 + 0.06 * Math.sin(now + n)); }
      mat(200, 218, 34); desk(200, 236, 38, 18); slips(168, 236, 58, 22, 0.75); glow(200, 196, 100 * (1 - out), 80 * (1 - out), LEAF, 0.6); light(200, 190, 10.5, LEAF, 1 - out); ring(200, 190, 11.5, LEAF, 0.85, 1.5);
      for (let n = 0; n < 7; n++) { const t = cl(out * 1.5 - n * 0.08); if (t > 0 && t < 1) light(200 + Math.sin(n * 2 + t * 4) * 12, 194 - t * 90, 2.4, LEAF, 1 - t); }
    },

    grain({ s, now }) {
      const F = 212, a = ramp(s, 0.3, 1.4), b = ramp(s, 1.6, 2.6), c = ramp(s, 3, 6); stage(now, F, [[-70, 1.6], [-200, 1.9], [-340, 1.5], [500, 1.6], [630, 1.9], [760, 1.5]]);
      // 孔子给的一釜、一庾，放在一起；冉有搬来的八百斗，是一座小山（宽是那一釜的五倍，体积就是一百二十五倍）
      home(330, F, 44, 50); light(330, F - 12, 8, ORA, 1); mat(330, F, 20);
      sage(40, F - 4, 9, now); mat(40, F + 12, 22); mat(82, F + 32, 13, GOLD, 0.9); grain(80, F + 32, 12, a); grain(106, F + 34, 8.6, b);
      grain(204, F + 34, 60, c); light(136, F - 8 - 6 * Math.sin(Math.PI * c), 8, LAMP, 1);
      if (c > 0.05 && c < 0.98) for (let n = 0; n < 12; n++) { const t = mod(now * 0.9 + n / 12, 1); ell(lerp(150, 204, t), F - 14 - 60 * Math.sin(Math.PI * t) + t * 20, 1.7, 1.1); fill('#ffe2a0'); }
    },

    urgent({ s, now }) {
      const F = 142, go = ease(cl(s / 5)), k = ramp(s, 2.6, 5), hy = 226; sky(0.95); plane(F - 20);
      // 上：肥马拉的车，车上叠着皮袍；粮堆满满的，不用再添。下：急需的人，碗是空的，孔子把小米送过去
      track([[L, F + 6], [R, F + 6]], 18); cart(lerp(150, 236, go), F + 10, 0.92, now * 4 * (go < 1 ? 1 : 0.15), go * 9); { const x = lerp(150, 236, go); light(x - 6, F - 32, 7, LAMP, 1); g.beginPath(); g.roundRect(x - 40, F - 22, 17, 12, 4); fill('#8a6a48'); ink(SHELL, 1, 1.1); for (let n = 0; n < 6; n++) seg(x - 39 + n * 3, F - 10, x - 40 + n * 3, F - 6, SHELL, 0.9, 0.9); }
      grain(60, F + 2, 28); grain(94, F + 4, 18);
      hut(330, hy + 4, 1.05, 0.15 + 0.75 * k); light(282, hy + 2, 6, LAMP, 0.45 + 0.5 * k); light(296, hy + 14, 4.6, LAMP, 0.45 + 0.5 * k); bowl(264, hy + 22, 11, k > 0.55 ? (k - 0.55) * 2.2 : 0);
      mat(70, hy + 14, 24); sage(70, hy - 4, 9.5, now); grain(110, hy + 16, 17, 1 - 0.35 * k); const P = bez(116, hy + 4, 190, hy - 44, 262, hy + 10, 22); line(P, k, GOLD, 0.8, 1.6); flow(P, now * 1.6, k, GOLD, 5, 2.6);
    },

    share({ s, now }) {
      const F = 118, k = ramp(s, 1.4, 5); sky(0.95); plane(F); for (const [x, z] of [[-70, 1.2], [-200, 1.5], [-330, 1.2], [480, 1.2], [610, 1.5], [740, 1.2]]) tree(x, F + 6, z, now);
      // 九百小米堆在中间；他用不完，一袋一袋分到邻居和乡亲家
      const H = [[62, 150], [132, 134], [268, 134], [338, 150], [36, 214], [364, 214], [92, 258], [308, 258], [-66, 180], [466, 180], [-160, 230], [560, 230], [-270, 190], [680, 190]];
      for (const [n, [x, y]] of H.entries()) { const on = cl(k * 1.9 - n * 0.06); hut(x, y, 0.78, 0.12 + 0.85 * on); const P = bez(200, 196, (x + 200) / 2, (y + 196) / 2 - 20, x + (x < 200 ? 32 : -32), y - 4, 16); if (n < 10) { line(P, on, GOLD, 0.7, 1.3); const [bx, by] = along(P, on); if (on > 0.02) bale(bx, by + 6, 15, 12, 0.95); } }
      grain(200, 212, 46, 1 - 0.3 * k); mat(200, 238, 26); person(200, 226, 9, 0.3 * k); mat(132, 200, 18, GOLD, 0.6); sage(132, 186, 8, now);
    },

    calf({ s, now }) {
      const F = 208, k = ramp(s, 3.4, 6); sky(1);
      // 后面是山和一道水；小牛站在前面。右边是人摆好的祭案，嫌它的人从案边走开；山川的光照样落到它身上
      for (const [x, w, h, c] of [[90, 150, 120, '#16213f'], [310, 170, 136, '#16213f'], [200, 130, 104, '#1b284a'], [-120, 170, 110, '#16213f'], [540, 180, 120, '#16213f'], [-320, 160, 100, '#1b284a'], [740, 160, 96, '#1b284a']]) { path([[x - w, F], [x - w * 0.42, F - h * 0.62], [x - w * 0.16, F - h * 0.86], [x, F - h], [x + w * 0.22, F - h * 0.74], [x + w * 0.5, F - h * 0.5], [x + w, F]]); g.closePath(); fill(c); ink(k > 0.02 ? GOLD : PALE, 0.55 + 0.4 * k, 1.3); for (let n = 1; n < 5; n++) { path([[x - w * 0.16 + n * 3, F - h * 0.86 + n * 12], [x + n * 2, F - h + n * 14], [x + w * 0.22 - n * 2, F - h * 0.74 + n * 12]]); ink(PALE, 0.24, 0.8); } }
      ground(F); g.save(); g.beginPath(); g.rect(L, F + 1, R - L, 15); g.clip(); river(F + 1, F + 15, now); g.restore();
      glow(200, F - 20, 150 * k, 110 * k, GOLD, 0.6 * k); for (const [x, y] of [[90, F - 116], [310, F - 132], [200, F - 102]]) { const P = bez(x, y, (x + 200) / 2, y - 24, 200, F - 58, 18); line(P, k, GOLD, 0.9, 1.6); flow(P, now, k, GOLD, 2, 2.4); }
      const Y = F + 40; ell(200, Y, 62, 6); fill('rgba(5,9,20,0.55)');
      at(196, Y, 0, () => { // 小牛，头朝右：红毛、两只角一样高
        g.scale(1.22, 1.22); const C = '#b04a30', D = '#7c3222', T = '255,176,140';
        for (const [x, c] of [[-22, D], [16, D], [-28, C], [22, C]]) { path([[x, -30], [x - 1.4, -13], [x, -2]]); ink(c === D ? '124,50,34' : '176,74,48', 1, 7); seg(x - 1, -1, x + 4, -1, SHELL, 0.95, 2.8); }
        g.beginPath(); g.moveTo(-34, -46); g.bezierCurveTo(-20, -56, 8, -50, 22, -54); g.bezierCurveTo(30, -58, 32, -60, 36, -60); g.lineTo(38, -38); g.bezierCurveTo(32, -28, 26, -24, 14, -23); g.bezierCurveTo(-6, -19, -24, -21, -34, -27); g.bezierCurveTo(-39, -33, -39, -41, -34, -46); g.closePath(); fill(C); ink(T, 1, 1.3);
        for (let n = 0; n < 7; n++) { g.beginPath(); g.moveTo(-28 + n * 8, -45); g.quadraticCurveTo(-24 + n * 8, -36, -28 + n * 8, -28); ink(T, 0.35, 0.7); }
        g.beginPath(); g.moveTo(-36, -42); g.quadraticCurveTo(-45, -32, -41 + Math.sin(now * 1.4) * 2, -16); ink(T, 1, 2); 
        path([[33, -61], [45, -62], [51, -52], [58, -44], [56, -38], [48, -38], [38, -42], [33, -50]]); g.closePath(); fill(C); ink(T, 1, 1.3); ell(55, -41, 3.2, 2.8); fill('#e0a080'); path([[33, -57], [23, -60], [26, -54]]); g.closePath(); fill(D); ink(T, 1, 1); ell(45, -53, 1.2, 1.2); fill('#1a0e0c');
        for (const x of [35, 43]) { g.beginPath(); g.moveTo(x, -61); g.quadraticCurveTo(x - 4, -69, x + 1, -77); g.quadraticCurveTo(x + 1.6, -68, x + 4, -62); g.closePath(); fill('#f4e6c0'); ink(GOLD, 1, 1); }
      });
      desk(330, Y - 14, 24, 18); jar(320, Y - 14, 15); jar(340, Y - 14, 15); for (const [n, x] of [300, 352, 376].entries()) light(x + 22 * ramp(s, 1, 3.4) * (n ? 1 : 0.2), Y - 34 + (n % 2) * 8, 6, LAMP, 0.9 - 0.45 * k);
    },

    keep({ s, now, half }) {
      const F = 78, Y = 168, off = now * 12; sky(0.95); plane(F); for (const [x, z] of [[-60, 1], [-190, 1.3], [-320, 1], [60, 0.7], [340, 0.7], [470, 1], [600, 1.3], [730, 1]]) tree(x, F + 6, z, now);
      // 中间那条金路是仁。颜回一直走在上面；其余的人在旁边走自己的线，隔好远才碰到一次
      glow(200, Y, half + 80, 34, GOLD, 0.4); path([[L, Y], [R, Y]]); ink(GOLD, 0.9, 17); path([[L, Y], [R, Y]]); ink('86,70,40', 1, 14); for (let x = L + 60 - mod(off, 60); x < R; x += 60) seg(x, Y - 5, x + 14, Y - 5, GOLD, 0.5, 0.9);
      const X = lerp(120, 262, ease(cl(s / 7)));
      for (const [n, [c, w, ph, x0]] of [[-1, 250, 0.2, 250], [1, 310, 0.55, 210], [-1, 370, 0.7, 150], [1, 270, 0.05, 130]].entries()) {
        const amp = 44 + (n > 1 ? 24 : 0), f = (x) => { const u = Math.abs(mod((x + off) / w + ph, 1) - 0.5) * 2; return Y + c * amp * ease(u * 2.2); };
        const P = []; for (let x = Math.max(L, 200 - half - 20); x <= x0 + 60; x += 5) P.push([x, f(x)]); path(P); ink(LAMP, 0.45, 1.2);
        const y = f(x0 + 60), on = cl(1 - Math.abs(y - Y) / 12); light(x0 + 60, y, 7, LAMP, 0.95); if (on > 0) { light(x0 + 60, y, 7, GOLD, on); ring(x0 + 60, y, 12, GOLD, on, 1.3); }
      }
      seg(L, Y, X, Y, LEAF, 0.95, 3); light(X, Y, 11, LEAF, 1); ring(X, Y, 17 + Math.sin(now * 1.6) * 0.6, GOLD, 1, 1.8);
    },

    able({ now, p }) {
      const F = 206; room(F, now, 1); const X = [66, 200, 334];
      for (const [n, k] of [p.a, p.b, p.c].entries()) { const x = X[n]; dim(0.42 + 0.58 * k, () => { block(x, F - 4, 56, F + 12, k > 0.5 ? GOLD : PALE); }); glow(x, 190, 74 * k, 44 * k, GOLD, 0.4 * k); }
      const A = 0.4 + 0.6 * p.a, B = 0.4 + 0.6 * p.b, C = 0.4 + 0.6 * p.c;
      // 由：缠死的绳结，一把刀直直落下，断成两半
      dim(A, () => { const o = 24 * ease(p.a * 2 - 1), y = 140; for (const e of [-1, 1]) { g.save(); g.translate(e * o, o * 0.25); g.beginPath(); g.rect(e < 0 ? -60 : 66, 60, 126, 120); g.clip(); for (const [a, b, r] of [[22, 10, 0.5], [22, 10, -0.5], [14, 19, 0], [25, 6, 0]]) { ell(66, y, a, b, r); ink('190,150,96', 1, 4.6); ell(66, y, a, b, r); ink('110,80,46', 1, 1.2); } seg(66 + e * 24, y, 66 + e * 54, y + 3, '190,150,96', 1, 4.6); g.restore(); }
        const ky = lerp(74, 158, ease(p.a * 1.6)); path([[62, ky - 44], [71, ky - 44], [71, ky - 4], [66, ky + 4], [62, ky - 6]]); g.closePath(); fill('#8fa2cc'); ink(LAMP, 1, 1.2); g.beginPath(); g.rect(62.5, ky - 60, 7.5, 16); fill(BROWN); ink(GOLD, 1, 1); });
      light(66, F - 18, 8.5, LAMP, 0.5 + 0.5 * p.a);
      // 赐：四道门，一道一道都通
      dim(B, () => { for (let n = 0; n < 4; n++) { const w = 44 - n * 9.5, h = 92 - n * 19, by = F - 6 - n * 13; g.beginPath(); g.rect(200 - w, by - h, w * 2, h); fill(['#1b2747', '#223058', '#2b3b69', '#6a5a34'][n]); for (const e of [-1, 1]) seg(200 + e * w, by, 200 + e * w, by - h, PALE, 1, 3); seg(200 - w - 5, by - h, 200 + w + 5, by - h, GOLD, 1, 3); } });
      { const P = [[200, F - 18], [200, F - 92]]; if (p.b > 0.02) { line(P.length ? bez(200, F - 18, 200, F - 50, 200, F - 78, 12) : P, p.b, GOLD, 0.95, 1.8); } glow(200, F - 66, 18 * p.b, 18 * p.b, GOLD, 0.8 * p.b); light(200, lerp(F - 18, F - 62, p.b), lerp(8.5, 5.5, p.b), TEAL, 0.5 + 0.5 * p.b); }
      // 求：样样都会：钟、弓、车轮、毛笔、琴
      dim(C, () => { const u = p.c, o = (n) => ({ y: -14 * ease(u * 2 - n * 0.2) }); at(302, 108 + o(0).y, 0, () => { path([[-9, -20], [9, -20], [14, 10], [-14, 10]]); g.closePath(); fill('#5a4a22'); ink(GOLD, 1, 1.4); seg(0, -20, 0, -28, GOLD, 1, 2); for (const q of [-12, -5]) seg(-10, q, 10, q, GOLD, 0.7, 0.9); });
        at(336, 98 + o(1).y, 0, () => { g.beginPath(); g.moveTo(-6, -28); g.quadraticCurveTo(18, 0, -6, 28); ink('220,170,110', 1, 3); seg(-6, -28, -6, 28, SHELL, 1, 1); seg(-16, 0, 14, 0, GOLD, 1, 1.4); path([[9, -3.4], [15, 0], [9, 3.4]]); ink(GOLD, 1, 1.4); });
        K.spokes(370, 104 + o(2).y, 15, now * 0.3 * u, PALE, 1); at(306, 154 + o(3).y, 0.5, () => { seg(0, -22, 0, 10, '200,150,96', 1, 3.2); path([[-3, 10], [3, 10], [0, 20]]); g.closePath(); fill('#e8e2d0'); ink(SHELL, 1, 0.9); });
        at(350, 156 + o(4).y, 0, () => { g.beginPath(); g.roundRect(-26, -7, 52, 13, 3); fill('#6a3d28'); ink(GOLD, 1, 1.3); for (let n = 0; n < 5; n++) seg(-23, -4.6 + n * 2.2, 23, -4.6 + n * 2.2, SHELL, 0.9, 0.6); }); });
      light(334, F - 18, 8.5, LAMP, 0.5 + 0.5 * p.c);
    },

    wen({ s, now }) {
      const y0 = 116, y1 = 160, ask = ramp(s, 0.4, 2.2), back = ramp(s, 2.6, 4), go = ramp(s, 4, 6.8); sky(0.95); plane(74); for (const [x, y, z] of [[60, 98, 0.8], [330, 100, 0.8], [-60, 100, 1], [-200, 104, 1.2], [-340, 98, 1], [480, 102, 1], [610, 106, 1.2], [740, 98, 1], [372, 200, 1], [-90, 216, 1.4], [-240, 226, 1.6], [520, 216, 1.4], [660, 226, 1.6]]) tree(x, y, z, now);
      river(y0, y1, now); // 北岸在上
      // 季氏的人捧着官印来请；他请来人带话推辞，自己过到水的北边
      const S = [262, 206]; hut(300, 210, 0.9, 1 - 0.8 * go); const mx = lerp(20, 176, ask) - 120 * back; track(bez(L, 236, -60, 226, 230, 220, 16), 11); light(mx, 210, 8, KING, 1); { const x = mx + 17, y = 214; g.beginPath(); g.rect(x - 5, y - 7, 10, 7); fill('#5a4a22'); ink(GOLD, 1, 1.3); seg(x, y - 7, x, y - 11, GOLD, 1, 2.4); g.beginPath(); g.moveTo(x, y - 9); g.quadraticCurveTo(x + 9, y - 6, x + 8, y + 5); ink(KING, 1, 1.4); }
      const P = [...bez(S[0], S[1], 246, 176, 232, 138, 14), ...bez(230, 134, 220, 104, 204, 94, 10)]; g.setLineDash([5, 5]); line(P, go, LAMP, 0.9, 1.5); g.setLineDash([]); if (ask > 0.8 && back < 0.6) wave(S[0] - 12, S[1], mx + 30, 206, now, LAMP, 0.9 * (1 - back), 1, 3);
      const [x, y] = along(P, go); if (go > 0.98) mat(204, 107, 18, PALE, 0.9); person(x, y, 9, 0); ring(x, y, 15, GOLD, 0.7 * go, 1.3);
    },

    window({ s, now }) {
      const F = 220, k = ramp(s, 1.6, 3.8), low = ramp(s, 4.6, 7.6); sky(0.75); hills(F - 6, L, R, 0.7); ground(F); for (const [x, z] of [[-70, 1.6], [-200, 1.9], [-340, 1.5], [640, 1.9], [760, 1.5]]) tree(x, F + 3, z, now);
      // 左：屋外的孔子；右：屋里的伯牛，光很弱；一只窗，两边的光从窗口连在一起
      g.beginPath(); g.rect(176, 78, 330, F - 78); fill('#101830'); ink(PALE, 0.7, 1.2); path([[148, 82], [196, 34], [470, 34], [530, 82]]); g.closePath(); fill(WALL); ink(PALE, 0.95, 1.4); for (let n = 1; n < 22; n++) seg(lerp(196, 470, n / 22), 35, lerp(152, 526, n / 22), 81, PALE, 0.26, 0.6);
      glow(300, 164, 130, 90, ORA, 0.18 * (1 - 0.6 * low)); mat(306, F - 5, 56, PALE, 0.8); lamp(384, F, 60, 0.6 - 0.35 * low, now);
      g.beginPath(); g.rect(170, 82, 17, F - 82); fill('#33416a'); ink(PALE, 1, 1.3); g.beginPath(); g.rect(168, 132, 21, 48); fill('#1a2036'); ink(GOLD, 1, 1.6);
      const bx = 236, by = 176, a = 0.8 - 0.4 * low + 0.06 * Math.sin(now * 1.3); light(bx, by, 8.5, LAMP, a); ring(bx, by, 9.5, LAMP, 0.6, 1.1);
      sage(112, 176, 10.5, now); const P = bez(124, 170, 178, 140, bx - 9, by - 4, 20); line(P, k, GOLD, 1, 3); glow(180, 154, 40 * k, 34 * k, GOLD, 0.7 * k); mat(112, F + 6, 24);
    },

    lane({ s, now }) {
      const F = 206, k = ramp(s, 2.2, 5); sky(0.8);
      // 破旧的窄巷：两边是裂缝的土墙、缺了草的屋顶；席上一筐饭、一瓢水。旁边的人受不了，光往下沉；颜回的光还是那么亮
      ground(F); for (const [e, x0] of [[-1, 118], [1, 282]]) { const X = (q) => x0 + e * q; g.beginPath(); g.rect(Math.min(X(0), X(560)), 96, 560, F - 96); fill('#1d2741'); ink(PALE, 0.75, 1.2); for (let n = 0; n < 5; n++) { const w = X(4 + n * 112), v = X(114 + n * 112); path([[w - e * 10, 100], [w + e * 20, 62 + (n % 2) * 7], [v - e * 24, 58], [v, 100]]); g.closePath(); fill('#2a3350'); ink(PALE, 0.9, 1.2); for (let q = 1; q < 14; q++) if ((q + n) % 5) seg(lerp(w + e * 20, v - e * 24, q / 14), 62, lerp(w - e * 8, v, q / 14), 99 + (RND[q + n * 14][0] - 0.3) * 6, PALE, 0.4, 0.7); }
        for (const [q, y] of [[22, 116], [70, 150], [150, 120], [250, 140], [380, 120]]) { path([[X(q), y], [X(q + 7), y + 13], [X(q + 2), y + 24], [X(q + 11), y + 40]]); ink('10,14,28', 1, 2.4); path([[X(q + 1), y], [X(q + 8), y + 13], [X(q + 3), y + 24], [X(q + 12), y + 40]]); ink(PALE, 0.5, 0.7); } }
      const D = ramp(s, 0.6, 2.4); for (const [n, x] of [42, 84, 316, 358].entries()) { const y = F + 14 + (n % 3 ? 8 : 0); light(x, y - 6 + 8 * D, 7.5, COLD, 0.95 - 0.4 * D); for (const q of [-5, 0, 5]) seg(x + q, y - 22 + 8 * D, x + q * 1.3, y - 15 + 8 * D + Math.sin(now * 2 + q) * 1.4, COLD, 0.8 * D, 1.2); }
      glow(200, F - 8, 100 * (0.5 + 0.5 * k), 90 * (0.5 + 0.5 * k), GOLD, 0.6); mat(200, F + 24, 52); basket(172, F + 24, 14); gourd(222, F + 24, 10); const y = F - 14 - Math.abs(Math.sin(now * 2)) * 4 * k; light(200, y, 11, LEAF, 1); ring(200, y, 17, GOLD, 1, 1.5); rays(200, y, 22, 22 + 8 * k, 14, GOLD, 0.95 * k, now * 0.2);
    },

    stopline({ s, now }) {
      const F = 92, a = ramp(s, 0.3, 3.4), d = ramp(s, 4, 5.6); sky(0.95); plane(F); for (const [x, z] of [[-60, 1.1], [-190, 1.4], [-320, 1.1], [90, 0.7], [470, 1.1], [600, 1.4], [730, 1.1]]) tree(x, F + 6, z, now);
      // 两条路都通到亮着的地方。上：走到半路，力气用完才停；下：一步没走，先在脚前画了一条线
      for (const [n, y] of [[0, 140], [1, 212]]) { track([[L, y], [R, y]], 26); glow(372, y, 60, 30, GOLD, 0.7); hall(372, y + 12, 0.36); const P = [[44, y], [204, y]]; if (!n) steps(P.length ? bez(44, y + 5, 120, y + 5, 204, y + 5, 12) : P, a, 16); }
      { const x = lerp(44, 206, a), tired = ramp(s, 2.6, 3.8); light(x, 134 + 7 * tired, 9, LAMP, 1 - 0.5 * tired); for (const q of [0, 1, 2]) { const t = mod(now * 0.5 + q / 3, 1); if (tired > 0.1) seg(x + 14 + q * 2, 128 - t * 12, x + 19 + q * 2, 126 - t * 12, COLD, tired * (1 - t), 1.4); } }
      light(52, 206, 9, LAMP, 1); if (d > 0.01) { seg(84, 190, 84, lerp(190, 234, d), RED, 1, 4.5); light(84, lerp(190, 234, d), 3, RED, d < 1 ? 1 : 0); }
    },

    ru({ s, now }) {
      const F = 206, k = ramp(s, 1, 4); room(F, now); seg(200, 46, 200, 262, PALE, 0.3, 1);
      // 左：竹简摊开，光送到每个人那里；右：竹简一卷卷围成墙，光只照着自己，外面的人是暗的
      glow(100, F - 20, 110 * k, 80 * k, GOLD, 0.55 * k); mat(100, F, 24); person(100, F - 32, 11, 1); ring(100, F - 32, 18, GOLD, 1, 1.4); desk(100, F - 8, 46, 14); slips(58, F - 8, 76, 14, 0.9);
      for (const [n, x] of [34, 78, 124, 168].entries()) { const y = F + 38 + (n % 3 ? 8 : 0), on = cl(k * 1.8 - n * 0.2); line(bez(100, F - 8, (x + 100) / 2, F + 10, x, y - 10, 10), on, GOLD, 0.85, 1.4); mat(x, y + 12, 14, PALE, 0.6); person(x, y, 6.5, on); }
      const roll = (x, y) => { g.beginPath(); g.roundRect(x - 17, y - 11, 34, 11, 3); fill('#4a4330'); ink(GOLD, 0.95, 1); for (let q = -13; q < 15; q += 4) seg(x + q, y - 10, x + q, y - 1, GOLD, 0.45, 0.7); seg(x - 8, y - 11, x - 8, y, PALE, 0.8, 1); seg(x + 8, y - 11, x + 8, y, PALE, 0.8, 1); };
      const h = Math.round(6 * ramp(s, 0.4, 4)); person(300, F - 26, 9.5, 0, 1, COLD); mat(300, F - 6, 22, COLD); for (let r = 0; r < h; r++) { roll(258, F + 6 - r * 12); roll(342, F + 6 - r * 12); } for (const x of [282, 318]) roll(x, F + 14);
      for (const [n, x] of [234, 276, 322, 366].entries()) { const y = F + 38 + (n % 3 ? 8 : 0); mat(x, y + 12, 14, PALE, 0.35); light(x, y, 6.5, LAMP, 0.4); }
    },

    corner({ s, now }) {
      const F = 82, k = ease(cl(s / 6.6)); sky(0.95); plane(F); for (const [x, y, z] of [[-60, 98, 1.1], [-190, 110, 1.4], [-320, 98, 1.1], [470, 98, 1.1], [600, 110, 1.4], [730, 98, 1.1]]) tree(x, y, z, now);
      // 大路拐一个直角到官署；田里有条斜斜的近路，草长着，没有脚印。旁边子游的私宅，门口也没有脚印
      const A = [40, 236], B = [250, 236], C = [250, 128]; for (let n = 0; n < 60; n++) { const [a, b] = RND[n + 40], x = 60 + a * 176, y = 128 + b * 92; if (x + (236 - y) * 0 > 0 && y < 222) { seg(x, y, x - 2, y - 5, LEAF, 0.4, 0.9); seg(x, y, x + 2, y - 5, LEAF, 0.4, 0.9); } }
      g.setLineDash([6, 6]); seg(66, 222, 238, 134, SHELL, 0.7, 2.6); g.setLineDash([]); path([[L, 236], B, C]); ink(PALE, 0.55, 22); path([[L, 236], B, C]); ink('48,60,102', 1, 19); hall(250, 126, 0.62); glow(250, 104, 60, 36, GOLD, 0.5);
      hut(346, 226, 1.2, 1); glow(346, 216, 50, 26, ORA, 0.3);
      const Q = [...Array.from({ length: 21 }, (_, n) => [lerp(A[0], B[0], n / 20), 236]), ...Array.from({ length: 11 }, (_, n) => [250, lerp(236, 140, n / 10)])]; steps(Q, k, 26, LAMP); const [x, y] = along(Q, k); person(x, y - 3, 9, 0); ring(x, y - 3, 14.5, GOLD, 0.9, 1.3);
    },

    rear({ s, now }) {
      const F = 214, x = lerp(142, 226, ease(cl(s / 7))), run = ramp(s, 0, 5); stage(now, F, [[-90, 1.6], [-230, 1.9], [-360, 1.5]], 0.8);
      // 右：城门；先逃的人已经挤进去；他在最后，追兵的戈在更后面
      g.beginPath(); g.rect(300, 92, 520, F - 92 + 10); fill('#1d2848'); ink(PALE, 0.9, 1.4); for (let y = 102; y < F + 8; y += 10) seg(301, y, 819, y, PALE, 0.16, 0.6); for (let q = 306; q < 820; q += 20) { g.beginPath(); g.rect(q, 84, 11, 9); fill('#1d2848'); ink(PALE, 0.8, 1); }
      g.beginPath(); g.rect(322, 138, 52, F - 128); fill('#060a16'); ink(GOLD, 1, 2); seg(316, 138, 380, 138, GOLD, 1, 3.4); glow(348, F - 26, 34, 44, GOLD, 0.5); path([[290, 92], [304, 58], [392, 58], [406, 92]]); g.closePath(); fill(WALL); ink(PALE, 0.95, 1.3);
      for (let n = 0; n < 9; n++) { const q = lerp(180 + n * 14, 322 + (n % 5) * 11, run); light(q, F + 6 + (n % 3) * 9 - Math.abs(Math.sin(now * 6 + n)) * 4 * (1 - run), 5.4, LAMP, 0.9 - 0.35 * run); }
      glow(-20, F - 20, 130, 90, RED, 0.4); for (const [n, q] of [-170, -130, -92, -56, -22, 12, 40, 66].entries()) { const X = q + 14 * ramp(s, 0, 6); ge(X, F + 12, 74 + (n % 3) * 9, 0.3 + Math.sin(now * 2 + n) * 0.04, RED, 0.95); light(X + 2, F + 10 + (n % 2) * 8, 5, RED, 0.95); }
      horse(x, F + 26, 1.25, now * 3.2); light(x - 2, F - 38, 9, LAMP, 1); ring(x - 2, F - 38, 14.5, GOLD, 0.9, 1.3); const w = Math.sin(now * 4.4) * 0.5; g.beginPath(); g.moveTo(x - 10, F - 36); g.quadraticCurveTo(x - 34, F - 62 + w * 12, x - 38 + w * 6, F - 22 + w * 10); ink(ORA, 1, 3);
    },

    looks({ s, now }) {
      const F = 214, k = ramp(s, 0.6, 3), hit = ramp(s, 3, 5.4); stage(now, F); seg(200, 40, 200, 262, PALE, 0.3, 1);
      // 两边一样好看。左：还有好口才，话像一层层弧线把戈挡在外面；右：只有好看，戈一直逼到身边
      for (const e of [-1, 1]) { const X = 200 + e * 100, Y = F - 10; mat(X, F + 10, 30, PINK, 0.9); glow(X, Y, 70, 60, PINK, 0.5); { const B = bez(X - 38, F + 12, X - 44, F - 26, X - 24, F - 46, 12); path(B); ink('190,140,120', 1, 2); seg(...B[7], X - 48, F - 36, '190,140,120', 1, 1.4); for (const [a, b, q] of [[X - 24, F - 46, 4], [X - 32, F - 36, 3.2], [X - 48, F - 36, 3.6], [X - 42, F - 20, 3], [X - 33, F - 27, 2.6]]) { ell(a, b, q, q * 0.8, 0.4); fill(`rgba(${PINK},0.95)`); ink('255,214,230', 1, 0.8); } } light(X, Y, 11 - (e > 0 ? 2 * hit : 0), PINK, e > 0 ? 1 - 0.4 * hit : 1);
        const stop = e < 0 ? 0.3 : 1;
        for (const [n, [dx, dy]] of [[-46, -62], [-14, -78], [26, -74], [54, -56]].entries()) { const d = Math.hypot(dx, dy), ux = dx / d, uy = dy / d, near = lerp(82, 24, cl(hit * 1.15 - n * 0.05) * stop), al = 0.35 + 0.65 * k; at(X + ux * near, Y + uy * near, Math.atan2(uy, ux) + Math.PI / 2, () => { seg(0, -12, 0, -66, RED, al, 1.8); path([[0, 0], [-5, -12], [0, -16], [5, -12]]); g.closePath(); fill('#5a2f3c'); ink(RED, al, 1.4); }); }
        if (e < 0) for (let n = 0; n < 4; n++) { const t = mod(now * 0.28 + n / 4, 1); g.beginPath(); g.arc(X, Y, 20 + t * 30, Math.PI * 1.08, Math.PI * 1.92); ink(LAMP, k * Math.sin(Math.PI * t), 2); } else if (hit > 0.7) for (const [a, b] of [[-16, -16], [16, -16], [0, -22]]) seg(X + a, Y + b, X + a * 1.6, Y + b * 1.6, RED, (hit - 0.7) * 3, 1.8); }
    },

    door({ s, now, half }) {
      const F = 150, k = ramp(s, 3, 5); sky(0.95); plane(F - 34); for (const [x, y, z] of [[-60, 132, 1.1], [-190, 140, 1.5], [-320, 132, 1.1], [470, 132, 1.1], [600, 140, 1.5], [730, 132, 1.1]]) tree(x, y, z, now);
      // 人人都从门口出来；门外正前方就是一条亮着的大道，空着，人一出门都拐到两边的荒地去
      path([[182, F], [218, F], [262, 300], [138, 300]]); g.closePath(); fill('#7a6334'); ink(GOLD, 1, 2); glow(200, 240, 80, 76, GOLD, 0.4 + 0.2 * k); for (let n = 0; n < 5; n++) { const y = F + 14 + n * n * 5 + n * 12; seg(200 - 18 - (y - F) * 0.29, y, 200 + 18 + (y - F) * 0.29, y, GOLD, 0.35, 0.8); }
      home(200, F, 88, 78); g.beginPath(); g.rect(112, 72, 176, 78); fill('#232f52'); ink(PALE, 0.8, 1.2); g.beginPath(); g.rect(180, 92, 40, 58); fill('#ffdc94'); ink(GOLD, 1, 2.4); glow(200, 124, 50, 50, GOLD, 0.5);
      for (const [x, y, e] of [[60, 200, 1], [30, 232, -1], [104, 226, 1], [330, 196, 1], [368, 230, -1], [300, 232, 1], [-60, 214, 1], [460, 214, -1], [-150, 240, 1], [560, 240, 1]]) for (const q of [-5, 0, 5]) seg(x + q, y, x + q * 1.7 + e, y - 8, LEAF, 0.5, 1);
      for (let n = 0; n < 12; n++) { const e = n % 2 ? 1 : -1, u = cl(s * 0.27 - n * 0.09 + 0.12), r = Math.floor(n / 2), P = [...bez(200, F - 14, 200 + e * 4, F + 6, 200 + e * 24, F + 12, 6), ...bez(200 + e * 34, F + 16, 200 + e * (80 + r * 10), F + 26 + r * 6, 200 + e * (108 + r * 34), F + 22 + (r % 3) * 26, 16)]; if (u > 0) { const [x, y] = along(P, u); light(x, y - 5, 6, LAMP, 0.95); } }
    },

    blend({ s, now }) {
      const F = 214, k = ramp(s, 1.6, 5), T = F - 18; room(F, now); desk(200, T, 176, 18);
      // 同一种罐子。左：厚实、歪歪扭扭、没有花纹；右：只有一层花纹浮着，里面没有罐子；中间：结实的罐子，花纹正好贴在上面
      const shape = (z, wob = 0) => { g.beginPath(); g.moveTo(-15 * z, 0); g.bezierCurveTo((-42 - wob) * z, -18 * z, (-40 + wob) * z, -58 * z, -14 * z, -70 * z + wob); g.lineTo(-17 * z, -82 * z + wob); g.lineTo(17 * z, -82 * z); g.lineTo(14 * z, -70 * z); g.bezierCurveTo((40 + wob * 1.6) * z, -58 * z, (42 - wob * 1.4) * z, -18 * z, 15 * z, 0); g.closePath(); };
      const motif = (a, c = GOLD) => { for (const y of [-60, -47, -24, -12]) { const w = [27, 32, 31, 24][[-60, -47, -24, -12].indexOf(y)]; seg(-w, y, w, y, c, a, 1.3); } for (let n = -3; n <= 3; n++) { path([[n * 8.6 - 4, -28], [n * 8.6 - 4, -42], [n * 8.6 + 3, -42], [n * 8.6 + 3, -34], [n * 8.6, -34]]); ink(c, a, 1.3); path([[n * 7 - 3.5, -13], [n * 7, -22], [n * 7 + 3.5, -13]]); ink(c, a, 1.1); } for (let n = -2; n <= 2; n++) ring(n * 10, -53.5, 3, c, a, 1.1); };
      at(78, T, 0, () => { shape(0.98, 5); fill(CLAY); ink(CLAYLINE, 1, 2); for (const [x, y] of [[-20, -30], [10, -48], [18, -20], [-6, -14], [-14, -56], [4, -30]]) seg(x, y, x + 6, y + 3, CLAYLINE, 0.6, 1.4); });
      at(322, T, 0, () => { g.setLineDash([3, 4]); shape(0.98); ink(GOLD, 0.6, 1); g.setLineDash([]); motif(0.95); });
      glow(200, T - 44, 100 * k, 100 * k, GOLD, 0.7 * k); at(lerp(78, 200, k), T, 0, () => dim(ramp(k, 0.35, 0.7), () => { shape(1, 5 * (1 - k)); fill(CLAY); ink(CLAYLINE, 1, 2); })); at(lerp(322, 200, k), T, 0, () => dim(ramp(k, 0.35, 0.7), () => motif(1))); if (k > 0.95) { at(200, T, 0, () => { shape(1); ink(GOLD, (k - 0.95) * 20, 2.2); }); rays(200, T - 42, 58, 66, 18, GOLD, (k - 0.95) * 18, now * 0.08); }
    },

    straight({ s, now }) {
      const k = ease(cl(s / 7)); sky(0.95); hills(112, L, R, 0.9); g.fillStyle = LAND; g.fillRect(L, 112, R - L, 600);
      // 上：一条直路，走得稳。下：歪歪扭扭的路，石头从坡上掉下来，每次都只差一点点
      track([[L, 136], [R, 136]], 22, 1, GOLD); steps([[30, 136], [330, 136]], k, 20, GOLD); const ux = lerp(30, 330, k); glow(ux, 132, 40, 30, GOLD, 0.6); person(ux, 131, 9.5, 1); ring(ux, 131, 15, GOLD, 0.9, 1.3);
      const f = (x) => 238 + Math.sin(x * 0.055) * 11 + Math.sin(x * 0.12) * 5; path([[L, 176], [R, 176], [R, 172], [L, 172]]); fill('#22304f'); seg(L, 176, R, 176, PALE, 0.7, 1.6); for (let x = L; x < R; x += 14) seg(x, 177, x - 5, 184, PALE, 0.4, 0.8);
      track(Array.from({ length: 125 }, (_, n) => [L + n * 10, f(L + n * 10)]), 18); const x = lerp(40, 268, k); steps(Array.from({ length: 30 }, (_, n) => [lerp(40, 268, n / 29), f(lerp(40, 268, n / 29))]), k, 16);
      for (const [n, [q, t0]] of [[92, 1.4], [158, 3.2], [226, 4.8], [304, 6]].entries()) { const u = cl((s - t0) / 0.8), y = lerp(180, f(q) + 7, u * u); if (u > 0) { rock(q, y, 10 + (n % 2) * 2, 15, RED); if (u < 1) for (const e of [-5, 0, 5]) seg(q + e, y - 18, q + e, y - 28, RED, 0.7, 1.2); else for (const e of [-1, 1]) seg(q + e * 14, y - 4, q + e * 19, y - 9, RED, 0.8, 1.4); } }
      light(x, f(x) - 5, 8.5, LAMP, 0.9); if (s > 5.5) for (const e of [-1, 1]) seg(x + e * 13, f(x) - 10, x + e * 17, f(x) - 15, LAMP, 0.8, 1.5);
    },

    joy({ s, now }) {
      const F = 226, k = [ramp(s, 0.3, 1.8), ramp(s, 1.8, 3.6), ramp(s, 3.6, 5.6)]; stage(now, F);
      // 一级比一级高：懂得的，远远看着书；喜欢的，靠过去；以它为乐的，和书的光融在一起跳起来
      for (const [n, x] of [66, 200, 334].entries()) { const y = F - 14 - n * 34, q = k[n]; block(x, y, 64, F + 8, n === 2 ? GOLD : PALE); if (n === 2) { glow(x, y - 40, 96 * q, 80 * q, GOLD, 0.75 * q); rays(x, y - 40, 30, 30 + 14 * q, 18, GOLD, q, now * 0.3); }
        desk(x + 18, y - 14, 30, 14); slips(x - 8, y - 14, 42, 18, 0.35 + 0.3 * n * q); const j = n === 2 ? Math.abs(Math.sin(now * 3.2)) * 14 * q : 0;
        if (n === 0) { g.setLineDash([3, 4]); seg(x - 34, y - 12, x - 12, y - 22, LAMP, 0.8 * q, 1.3); g.setLineDash([]); person(x - 44, y - 10, 8.5, 0); } else if (n === 1) { const px = lerp(x - 50, x - 30, q); line(bez(px, y - 14, px + 16, y - 46, x + 14, y - 30, 14), q, GOLD, 0.95, 1.8); person(px, y - 12, 9, 0.45 * q); } else { person(lerp(x - 46, x, q), y - 44 - j, 10.5, q); ring(lerp(x - 46, x, q), y - 44 - j, 16, GOLD, q, 1.5); } }
    },

    high({ s, now }) {
      const F = 236, k = ramp(s, 1.2, 4.4), M = 150; sky(1); hills(F - 6, L, R, 0.8); ground(F);
      // 高处的光是高深的道理。中等线以上的人接得到；线以下的人，话到半路就散了
      glow(200, 34, 120, 60, GOLD, 0.7); sage(200, 40, 10, now); slips(166, 74, 60, 16, 1); g.setLineDash([9, 7]); seg(L, M, R, M, SHELL, 0.75, 1.5); g.setLineDash([]);
      for (const [x, y] of [[84, 108], [312, 128], [-60, 116], [470, 116], [-200, 124], [600, 124], [-330, 116], [740, 116], [150, 204], [250, 204], [50, 214], [350, 214], [-90, 206], [500, 206], [-230, 214], [640, 214]]) { const up = y < M; block(x, y + 12, 24, F + 8, up ? GOLD : PALE); if (Math.abs(x - 200) < 200) { const P = bez(200 + Math.sign(x - 200) * 22, 66, (x + 200) / 2, up ? 70 : 110, x, y - 14, 20); if (up) { line(P, k, GOLD, 0.95, 1.8); flow(P, now, k, GOLD, 3, 2.4); } else { line(P, Math.min(k, 0.4), GOLD, 0.6, 1.2); if (k > 0.4) { const [ex, ey] = along(P, 0.42); for (let n = 0; n < 4; n++) { const t = mod(now * 0.4 + n / 4, 1); ell(ex + Math.sin(n * 2.4) * 9 * t, ey + t * 14, 1.5, 1.5); fill(`rgba(${GOLD},${0.8 * (1 - t)})`); } } } } person(x, y, up ? 8 : 7, up ? k : 0, up ? 1 : 0.8); }
    },

    spirits({ s, now }) {
      const F = 112, k = ramp(s, 0.4, 3.2), bow = ramp(s, 3.6, 5.6); sky(1); plane(F);
      // 前面：他一心照料百姓的田和屋；远处小丘上的祭坛，香烟升着，礼到了，人不靠过去
      g.beginPath(); g.moveTo(250, F + 4); g.quadraticCurveTo(286, 74, 322, 70); g.quadraticCurveTo(362, 74, 398, F + 4); g.closePath(); fill('#1c284a'); ink(PALE, 0.9, 1.3); for (const [w, y, h] of [[30, 72, 8], [20, 64, 8]]) { g.beginPath(); g.rect(322 - w, y - h, w * 2, h); fill('#2a3960'); ink(GOLD, 0.95, 1.2); } jar(310, 56, 14); jar(334, 56, 14); for (const e of [-1, 0, 1]) { g.beginPath(); for (let q = 0; q <= 60; q += 4) g.lineTo(322 + e * 5 + Math.sin(q * 0.11 - now * 1.4 + e) * (2 + q * 0.09), 54 - q); ink(LAMP, 0.7, 1.2); } glow(322, 40, 60, 60, KING, 0.35);
      for (let r = 0; r < 4; r++) { const y = 168 + r * 24; for (let x = -400; x < 212; x += 13) { const grown = cl(k * 1.6 - Math.abs(x - 130) / 460); seg(x + r * 4, y, x + r * 4, y - 9 * grown - 3, LEAF, 0.9, 1.4); seg(x + r * 4, y - 4, x + r * 4 + 4, y - 9 * grown - 2, LEAF, 0.7, 1); } seg(L, y + 2, 214, y + 2, '120,92,60', 0.8, 1.6); }
      hut(46, 152, 0.8, 0.3 + 0.7 * k); hut(112, 148, 0.7, 0.3 + 0.7 * k); hut(-60, 152, 0.9, 0.3 + 0.7 * k); for (const [n, [x, y]] of [[40, 186], [92, 210], [30, 236]].entries()) light(x, y, 6, LAMP, 0.95 - n * 0.05); person(178, 196, 10, 0.7); ring(178, 196, 16, GOLD, 1, 1.4);
      for (const [n, [x, y]] of [[44, 184], [96, 208], [50, 146]].entries()) line(bez(178, 196, (x + 178) / 2, y - 12, x + 6, y, 12), cl(k * 1.6 - n * 0.2), GOLD, 0.7, 1.3);
      g.setLineDash([7, 6]); line(Array.from({ length: 31 }, (_, n) => { const u = Math.PI * (1.06 - 1.12 * (n / 30)); return [322 + Math.cos(u) * 96, F + 6 + Math.sin(u) * 46]; }), bow, KING, 1, 2.2); g.setLineDash([]); wave(194, 188, 232, 158, now, GOLD, 0.95, bow, 2.6); // 敬意送过去，人停在线外
    },

    hard({ s, now }) {
      const F = 236, k = ease(cl((s - 0.6) / 6)), S = (x) => (x < 130 ? F : F - Math.min(1, (x - 130) / 200) * 112); sky(1); hills(F - 6, L, R, 0.7); ground(F);
      // 陡坡上一块大石要推上去；一堆粮食在坡底等着，他先去推石头
      const P = [[L, F], [130, F], [330, F - 112], [R, F - 112], [R, 700], [L, 700]]; path(P); g.closePath(); fill('#18233f'); path([[130, F], [330, F - 112], [R, F - 112]]); ink(PALE, 0.95, 1.8); for (let n = 0; n < 14; n++) seg(150 + n * 14, F - 6 - n * 7.8, 146 + n * 14, F + 6 - n * 7.8, PALE, 0.3, 0.9);
      for (const [x, z] of [[-70, 1.6], [-200, 1.9], [-340, 1.5]]) tree(x, F + 3, z, now); for (const [x, z] of [[520, 1.5], [650, 1.8], [770, 1.5]]) tree(x, F - 109, z, now);
      grain(56, F + 6, 34); glow(56, F - 6, 60, 36, GOLD, 0.35);
      const x = lerp(150, 268, k), y = S(x), t = Math.atan2(-112, 200); at(x + 24, S(x + 24), t, () => { rock(0, 0, 27, 42); }); person(x - 8, y - 18, 10.5, 0.9); ring(x - 8, y - 18, 16, GOLD, 1, 1.4); for (let n = 0; n < 3; n++) seg(x - 26 - n * 6, y - 14 + n * 6, x - 34 - n * 6, y - 9 + n * 6, GOLD, 0.8 - n * 0.2, 1.6); steps(Array.from({ length: 12 }, (_, n) => [lerp(100, x - 12, n / 11), S(lerp(100, x - 12, n / 11)) - 2]), 1, 9, GOLD);
    },

    waters({ s, now }) {
      const F = 176, k = ramp(s, 0.2, 2.4); sky(1);
      // 右：山，光稳稳停在山前，一动不动；左：水往前流，光跟着水一起跳
      for (const [x, w, h] of [[430, 190, 120], [640, 210, 130], [310, 150, 146]]) { path([[x - w, F], [x - w * 0.5, F - h * 0.55], [x - w * 0.2, F - h * 0.88], [x, F - h], [x + w * 0.24, F - h * 0.72], [x + w * 0.55, F - h * 0.42], [x + w, F]]); g.closePath(); fill('#1a2648'); ink(PALE, 0.95, 1.5); for (let n = 1; n < 7; n++) { path([[x - w * 0.2 - n * 6, F - h * 0.88 + n * 14], [x - n * 1.5, F - h + n * 17], [x + w * 0.24 + n * 5, F - h * 0.72 + n * 12]]); ink(PALE, 0.3 - n * 0.02, 0.9); } }
      hills(F, L, 190, 0.7); ground(F); const f = (x, n) => 206 + n * 9 + Math.sin(x * 0.045 - now * 2.4 + n * 0.8) * 5; path([[L, 198], [150, 198], [214, 300], [L, 300]]); g.closePath(); fill('#1d3a63'); g.save(); path([[L, 198], [150, 198], [214, 300], [L, 300]]); g.closePath(); g.clip(); for (let n = 0; n < 9; n++) { const P = []; for (let x = L; x < 220; x += 7) P.push([x, f(x, n)]); path(P); ink(LAMP, 0.7 - n * 0.05, 1.2); } g.restore(); path([[L, 198], [150, 198], [214, 300]]); ink(LAMP, 0.8, 1.4);
      const x = 78 + Math.sin(now * 0.9) * 48, y = f(x, 1) - 10 - Math.abs(Math.sin(now * 2.6)) * 9; for (let n = 1; n < 6; n++) light(78 + Math.sin(now * 0.9 - n * 0.13) * 48, y + n * 2, 6 - n * 0.8, LAMP, 0.4 - n * 0.06); person(x, y, 9.5, 0.3); for (let n = 0; n < 5; n++) { const t = mod(now * 0.9 + n / 5, 1); ell(x + (n - 2) * 9 * t, y + 14 - Math.sin(Math.PI * t) * 16, 1.6, 1.6); fill(`rgba(${LAMP},${1 - t})`); }
      block(312, 212, 34, 226, GOLD); mat(312, 210, 24); glow(312, 192, 90 * k, 70 * k, GOLD, 0.6); light(312, 194, 11, GOLD, 1); ring(312, 194, 18, GOLD, 1, 1.4); // 老松，画在他旁边
      path([[368, 226], [364, 196], [372, 170], [362, 146]]); ink('190,150,110', 1, 4.6); for (const [a, b, r] of [[350, 150, 19], [374, 138, 20], [386, 168, 16], [356, 178, 13]]) { ell(a, b, r, r * 0.38); fill('#1f4a44'); ink(LEAF, 0.95, 1.2); for (let q = -3; q <= 3; q++) seg(a + q * r * 0.24, b + r * 0.28, a + q * r * 0.28, b - r * 0.3, LEAF, 0.4, 0.7); }
    },

    change({ s, now }) {
      const F = 104, a = ramp(s, 0.8, 3), b = ramp(s, 4, 6.4); sky(0.95); plane(F); for (const [x, z] of [[-60, 1.1], [-190, 1.4], [-320, 1.1], [470, 1.1], [600, 1.4], [730, 1.1]]) tree(x, F + 6, z, now);
      // 从右往左：齐，屋子大却东倒西歪；鲁，排得整齐；最左边是金色的正路
      track([[L, 232], [R, 232]], 20); path([[L, 232], [100, 232]]); ink(GOLD, 0.25 + 0.75 * b, 20); path([[L, 232], [98, 232]]); ink('122,99,52', 1, 16); glow(50, 210, 110, 90, GOLD, 0.25 + 0.55 * b);
      const H = [[0, 0], [38, 6], [2, 36], [42, 42]]; for (const [n, [x, y]] of H.entries()) { const w = 1 - a; at(302 + x * 1.5, 158 + y * 1.2, (n % 2 ? 0.2 : -0.17) * w, () => hut(0, 0, 0.92, 0.25 + 0.4 * a)); at(172 + x * 1.2, 158 + y * 1.2, 0, () => hut(0, 0, 0.7, 0.75)); }
      for (const [n, [x, y]] of H.entries()) { const x0 = 172 + x * 1.2, x1 = 44 + x * 1.15; if (b > 0.02) dim(b, () => hut(lerp(x0, x1, b), 158 + y * 1.2, 0.76, 1)); else dim(0.0, () => hut(x1, 158 + y, 0.7, 0)); }
      if (a > 0.02) { const P = bez(330, 124, 270, 84, 206, 122, 18); line(P, a, LAMP, 0.95, 2.2); flow(P, now, a, LAMP, 2, 2.6); if (a > 0.95) { path([[216, 110], [205, 123], [221, 124]]); ink(LAMP, 1, 2.2); } } if (b > 0.02) { const P = bez(190, 122, 130, 78, 64, 120, 18); line(P, b, GOLD, 1, 2.4); flow(P, now, b, GOLD, 2, 2.8); if (b > 0.95) { path([[75, 107], [63, 121], [80, 122]]); ink(GOLD, 1, 2.4); } }
      const x = s < 3.6 ? lerp(352, 214, a) : lerp(214, 60, b); light(x, 226, 8, LAMP, 1); if (b > 0) light(x, 226, 8, GOLD, b);
    },

    gu({ s, now }) {
      const F = 226, k = ramp(s, 1.6, 4.4), T = F - 24; room(F, now); desk(200, T, 130, 24);
      // 左：觚本来的样子，身上四道棱，口大腰细；右：棱一条条没了，磨成圆溜溜的，虚线是它原来该有的棱
      const w = (h) => (h < 0.3 ? lerp(25, 11, ease(h / 0.3)) : h < 0.52 ? 11 + 3 * Math.sin(((h - 0.3) / 0.22) * Math.PI) : lerp(11, 36, ((h - 0.52) / 0.48) ** 1.9)), HH = 124, side = (e, d = 0) => Array.from({ length: 41 }, (_, n) => [e * (w(n / 40) + d), -HH * (n / 40)]);
      const body = (gold) => { path([...side(-1), ...side(1).reverse()]); g.closePath(); fill(gold ? '#5a4a22' : '#3a4256'); ink(gold ? GOLD : PALE, 1, 2); ell(0, -HH, 36, 6); fill('#0c1226'); ink(gold ? GOLD : PALE, 1, 1.5); };
      const edges = (a, c, dash) => { for (const e of [-1, 1]) { if (dash) g.setLineDash([4, 4]); for (const [u0, u1] of [[0.03, 0.27], [0.31, 0.51], [0.55, 0.9]]) { const P = []; for (let n = 0; n <= 10; n++) { const h = lerp(u0, u1, n / 10); P.push([e * w(h), -HH * h]); } const O = P.map(([x, y]) => [x + e * 8, y]).reverse(); path([...P, ...O]); g.closePath(); if (!dash) fill(`rgba(122,99,52,${a})`); ink(c, a, 1.5); if (!dash) for (let n = 1; n < 10; n += 2) seg(P[n][0], P[n][1], P[n][0] + e * 8, P[n][1], c, a, 1); } g.setLineDash([]); if (!dash) path(Array.from({ length: 30 }, (_, n) => [e * w(0.03 + n * 0.029) * 0.34, -HH * (0.03 + n * 0.029)])), ink(c, 0.8 * a, 2.2); } };
      glow(112, T - 60, 90, 100, GOLD, 0.45); at(112, T, 0, () => { edges(1, GOLD); body(1); edges(1, GOLD); for (const h of [0.29, 0.53]) seg(-w(h) - 2, -HH * h, w(h) + 2, -HH * h, GOLD, 1, 2); });
      at(288, T, 0, () => { if (k < 1) edges(1 - k, PALE); body(0); if (k < 1) edges(1 - k, PALE); if (k > 0.3) edges((k - 0.3) * 1.3, RED, 1); g.beginPath(); g.moveTo(-6, -8); g.quadraticCurveTo(-3, -60, -14, -112); ink(LAMP, 0.6 * k, 2); });
      mat(200, F + 22, 26); sage(200, F + 5, 9, now);
    },

    well({ s, now }) {
      const F = 126, run = ramp(s, 0.4, 2.8), rope = ramp(s, 3.2, 5), up = ramp(s, 5.2, 7.8); stage(now, F, [[-70, 1.5], [-200, 1.8], [-340, 1.5], [90, 1], [480, 1.5], [610, 1.8], [740, 1.5]]);
      // 剖开看的井：人在井底；君子赶到井边，停在井口，放下绳子，自己不跳
      const X = 236; g.fillStyle = '#1a2340'; g.fillRect(L, F + 1, R - L, 400); for (let n = 0; n < 150; n++) { const [a, b] = RND[n]; const x = L + a * (R - L); if (Math.abs(x - X) > 46) { ell(x, F + 10 + b * 150, 3, 1.8); ink(PALE, 0.25, 0.8); } }
      seg(L, F, R, F, PALE, 0.9, 1.6); g.fillStyle = '#060a16'; g.fillRect(X - 34, F, 68, 300); for (const e of [-1, 1]) for (let y = F + 2; y < 300; y += 11) { g.beginPath(); g.rect(X + (e < 0 ? -44 : 34), y, 10, 9); fill('#33416a'); ink(PALE, 0.8, 0.9); }
      g.fillStyle = '#1d3a63'; g.fillRect(X - 34, 232, 68, 70); for (let n = 0; n < 3; n++) seg(X - 32, 232 + n * 9, X + 32, 232 + n * 9 + Math.sin(now * 2 + n), LAMP, 0.8 - n * 0.2, 1.3);
      for (const e of [-1, 1]) { g.beginPath(); g.rect(X + e * 42 - 6, F - 20, 12, 21); fill(BROWN); ink(GOLD, 1, 1.3); } 
      const vy = lerp(222, 172, up) + Math.sin(now * 2.2) * 1.2, vx = X; if (rope > 0.01) { const P = bez(172, F - 24, X - 6, F - 46, X, F - 22, 12); line(P, rope * 2, SHELL, 1, 2.4); if (rope > 0.4) { const y = lerp(F - 22, 230, cl((rope - 0.4) / 0.6)); seg(X, F - 22, X, Math.min(y, 230), SHELL, 1, 2.4); if (rope < 1) ring(X, y + 4, 5, SHELL, 1, 2.2); } }
      glow(vx, vy, 34, 34, LAMP, 0.4); light(vx, vy, 7.5, LAMP, 1); const x = lerp(-20, 172, run); steps([[-20, F + 4], [160, F + 4]], run, 14, GOLD); person(x, F - 18, 10.5, 1); ring(x, F - 18, 17, GOLD, 1, 1.5);
    },

    cords({ s, now }) {
      const H = 104, k = ramp(s, 0.2, 2.8), c = ramp(s, 3, 5), go = ramp(s, 4.6, 7.8); sky(1); plane(H);
      // 四面八方的竹简都来到他这里；然后两条绳拉在路的两边，他沿着正中往前走，不偏出去
      const V = [200, H + 2]; path([[V[0] - 5, V[1]], [V[0] + 5, V[1]], [292, 300], [108, 300]]); g.closePath(); fill('#28355e'); glow(200, H - 4, 90, 46, GOLD, 0.5 + 0.4 * go); hall(200, H + 3, 0.42);
      for (const [n, [x, y]] of [[34, 144], [86, 170], [22, 206], [74, 232], [366, 144], [314, 170], [378, 206], [326, 232], [-60, 170], [-140, 210], [-240, 176], [-340, 214], [460, 170], [540, 210], [640, 176], [740, 214]].entries()) { const e = x < 200 ? 1 : -1; slips(x - 19, y + 8, 34, 17, 0.2 + 0.7 * k); if (n < 8) { const P = bez(x + e * 24, y, (x + 200) / 2, y - 10, 200, 226, 16); line(P, cl(k * 1.7 - n * 0.06), GOLD, 0.65 * (1 - 0.55 * c), 1.3); flow(P, now + n * 0.2, k * (1 - c), GOLD, 1, 2); } }
      for (const e of [-1, 1]) { const Q = (u) => [200 + e * (5 + 87 * u), lerp(V[1], 300, u)]; if (c > 0.01) { const P = Array.from({ length: 21 }, (_, n) => Q(1 - n / 20)); line(P.map(([x, y], n) => [x, y - (4 + (20 - n) * 0.7)]), c, GOLD, 1, 2.6); for (let n = 0; n < 6; n++) { const u = 0.95 - n * 0.16; if (c > n / 6) { const [x, y] = Q(u); seg(x, y, x, y - 6 - u * 18, GOLD, 1, 2 + u); } } } }
      const y = lerp(226, 134, go), r = lerp(11, 6, go); person(200, y, r, 0.3 + 0.7 * k); ring(200, y, r * 1.6, GOLD, k, 1.4);
    },

    heaven({ s, now }) {
      const F = 220, k = ramp(s, 1.6, 4.4), cx = 190; sky(1); 
      // 右：南子在宫里的帘子后面；左：子路不高兴；孔子把手指向天，一道光直直上去，整片天亮着
      glow(cx, -10, 230 * k, 130 * k, GOLD, 0.75 * k); for (let n = 0; n < 5; n++) { g.beginPath(); g.ellipse(cx, -20, (60 + n * 34) * (0.6 + 0.4 * k), 24 + n * 15, 0, 0.15, Math.PI - 0.15); ink(GOLD, k * (0.7 - n * 0.12), 1.4); }
      hills(F - 6, L, R, 0.7); ground(F); for (const [x, z] of [[-70, 1.6], [-200, 1.9], [-340, 1.5], [560, 1.6], [680, 1.9]]) tree(x, F + 3, z, now);
      home(336, F, 58, 76); light(336, F - 30, 9, PEACH, 1); ring(336, F - 30, 14, GOLD, 0.8, 1.2); mat(336, F - 8, 22, PEACH); for (let n = 0; n < 23; n++) { const x = 282 + n * 4.9; g.beginPath(); g.moveTo(x, F - 68); g.lineTo(x + Math.sin(now + n * 0.4) * 1.2, F - 18); ink(PALE, 0.6, 1.1); } seg(280, F - 68, 392, F - 68, GOLD, 1, 2.4);
      mat(80, F + 14, 24, PALE); light(80, F - 3, 9.5, LAMP, 1); cross(80, F - 5, cl(s * 1.2), now);
      mat(cx, F + 14, 28); const y = F - 6; seg(cx, y - 14, cx, lerp(y - 14, -20, k), GOLD, 0.95, 2.6); glow(cx, 100, 16 * k, 130 * k, GOLD, 0.6 * k); for (let n = 0; n < 3; n++) { const t = mod(now * 0.3 + n / 3, 1); if (t < k) light(cx, lerp(y - 14, -10, t), 3, GOLD, 1 - t * 0.4); } sage(cx, y, 11, now);
    },

    level({ s, now }) {
      const F = 214, T = 196, k = ramp(s, 0.4, 3), g0 = ramp(s, 3.4, 5.6); room(F, now); g.beginPath(); g.rect(L, T, R - L, 8); fill(BROWN); ink(GOLD, 0.95, 1.2); for (let x = L + 40; x < R; x += 120) seg(x, T + 8, x, F + 14, GOLD, 0.8, 3);
      // 一排碗，一条金线是刚刚好。有的太少，有的漫出来；只有中间那碗正好到线
      const D = 44, line0 = T - 27; for (const [n, [x, q]] of [[200, 1], [116, 0.3], [284, 1.5], [32, 1.5], [368, 0.18], [-52, 0.4], [452, 1.5], [-136, 1.5], [536, 0.3], [-220, 0.2], [620, 1.5], [-304, 1.5], [704, 0.4], [-388, 0.3], [788, 1.5]].entries()) {
        const w = (h) => 14 + 20 * Math.sqrt(h / D), lv = Math.min(D - 1, 27 * Math.min(q, 1.7) * k), out = q > 1.2; path([[x - w(0), T], ...[0.1, 0.25, 0.5, 0.75, 1].map((u) => [x - w(u * D), T - u * D]), ...[1, 0.75, 0.5, 0.25, 0.1].map((u) => [x + w(u * D), T - u * D]), [x + w(0), T]]); g.closePath(); fill('#141d38');
        path([[x - w(0), T], ...[0.25, 0.5, 0.75, 1].map((u) => [x - w(u * lv), T - u * lv]), ...[1, 0.75, 0.5, 0.25].map((u) => [x + w(u * lv), T - u * lv]), [x + w(0), T]]); g.closePath(); fill(n ? '#3a69a4' : '#c79a45'); seg(x - w(lv) + 1, T - lv, x + w(lv) - 1, T - lv, n ? LAMP : '255,236,180', 1, 2);
        path([[x - w(D), T - D], ...[0.75, 0.5, 0.25, 0.1].map((u) => [x - w(u * D), T - u * D]), [x - w(0), T], [x + w(0), T], ...[0.1, 0.25, 0.5, 0.75, 1].map((u) => [x + w(u * D), T - u * D])]); ink(n ? PALE : GOLD, 1, n ? 1.5 : 2.4);
        if (out && k > 0.85) { for (const e of [-1, 1]) { g.beginPath(); g.moveTo(x + e * (w(D) - 2), T - D); g.quadraticCurveTo(x + e * (w(D) + 7), T - D + 2, x + e * (w(D) + 6), T); ink('110,160,214', 1, 3.4); } ell(x, T + 1, 44, 3); fill('rgba(90,140,200,0.8)'); } }
      glow(200, line0, 80 * g0, 70 * g0, GOLD, 0.75 * g0); g.setLineDash([8, 6]); seg(L, line0, R, line0, GOLD, 0.95, 1.7); g.setLineDash([]); if (g0 > 0) rays(200, line0 - 8, 46, 46 + 12 * g0, 18, GOLD, g0, 0);
      mat(200, F + 30, 26); sage(200, F + 14, 9, now); 
    },

    broad({ s, now }) {
      const H = 84, k = ramp(s, 0.6, 5); sky(1); plane(H);
      // 中间一位把好处送给百姓，一圈一圈往外；两边台上是尧和舜，光也很大；再远的地方，还有照不到的人
      const C = [200, 168]; glow(C[0], C[1], 190 * k, 100 * k, GOLD, 0.6 * k); 
      for (let r = 0; r < 8; r++) for (let n = -20; n <= 20; n++) { const [a, b] = RND[(r * 41 + n + 20) % 400], z = 0.6 + r * 0.1, x = 200 + (n + (a - 0.5) * 0.7) * (27 + r * 3), y = H + 14 + r * r * 1.6 + r * 11 + b * 7; if (x < L || x > R || Math.hypot(x - C[0], (y - C[1]) * 1.4) < 34 || Math.hypot(Math.abs(x - 200) - 124, (y - 150) * 1.2) < 26) continue; const d = Math.hypot((x - C[0]) / 1.5, (y - C[1]) * 1.2), on = cl((150 * k - d) / 26); light(x, y, 3.4 * z, LAMP, 0.32 + 0.3 * on); if (on > 0) light(x, y, 3.4 * z, GOLD, on); }
      for (let n = 0; n < 3; n++) { const t = mod(now * 0.16 + n / 3, 1); ell(C[0], C[1], 30 + 180 * t * k, (30 + 180 * t * k) * 0.55); ink(GOLD, 0.7 * (1 - t) * k, 1.4); }
      for (const x of [76, 324]) { block(x, 156, 20, 168, GOLD); light(x, 144, 9.5, ORA, 1); } block(200, 180, 30, 194, GOLD); mat(200, 178, 22); light(200, 164, 12, GOLD, 1); ring(200, 164, 19, GOLD, 1, 1.5);
    },

    stand({ s, now }) {
      const F = 172, a = ramp(s, 0.2, 1.8), b = ramp(s, 2, 4), go = ramp(s, 4.6, 7.6); sky(1); hills(F - 6, L, R, 0.8); 
      // 他先从低洼爬上台，站稳了，伸一条绳把旁边的人拉上来；再推开门往前走，也把人带过门
      g.fillStyle = LAND; g.fillRect(L, F + 56, R - L, 400); path([[L, F + 56], [96, F + 56], [122, F], [R, F], [R, 700], [L, 700]]); g.closePath(); fill('#1a2544'); path([[L, F + 56], [96, F + 56], [122, F], [R, F]]); ink(PALE, 0.95, 1.8); for (let n = 1; n < 7; n++) seg(120 - n * 2 + 4, F + n * 9, R, F + n * 9, PALE, 0.14, 0.7); for (const [x, y, z] of [[-70, F + 59, 1.5], [-200, F + 59, 1.8], [-340, F + 59, 1.5], [500, F + 3, 1.5], [630, F + 3, 1.8], [760, F + 3, 1.5]]) tree(x, y, z, now);
      const DX = 256; glow(DX + 44, F - 30, 90, 70, GOLD, 0.25 + 0.5 * go); for (const e of [-1, 1]) { g.beginPath(); g.rect(DX + e * 26 - 4, F - 84, 8, 84); fill('#26345a'); ink(GOLD, 1, 1.5); } g.beginPath(); g.rect(DX - 38, F - 94, 76, 10); fill('#26345a'); ink(GOLD, 1, 1.5);
      const up = (k, x1) => [k < 0.5 ? lerp(70, 108, k * 2) : lerp(108, x1, k * 2 - 1), k < 0.5 ? lerp(F + 44, F - 14, ease(k * 2)) : F - 14]; let A = up(a, 196), B = up(b, 156); if (go > 0) { A = [lerp(196, 340, go), F - 14]; B = [lerp(156, 256, go), F - 14]; }
      for (const [x, y] of [[20, F + 44], [-30, F + 46]]) light(x, y, 6, LAMP, 0.45);
      if (s > 1.7) line(bez(A[0], A[1] - 2, (A[0] + B[0]) / 2, Math.min(A[1], B[1]) - 16, B[0], B[1] - 2, 14), ramp(s, 1.7, 2.3), GOLD, 1, 2.4); for (const [P, c] of [[B, 0], [A, 1]]) { person(P[0], P[1] + (c ? 0 : 3), c ? 10.5 : 8, c ? 1 : b * 0.6); if (c) ring(P[0], P[1], 16.5, GOLD, 1, 1.4); }
    },

    near({ s, now }) {
      const F = 214, a = ramp(s, 0.4, 2), b = ramp(s, 2.4, 4.2), c = ramp(s, 4.8, 7); stage(now, F);
      // 他心里想着一碗热饭（自己饿）；照样子推想，旁边那个人心里也是一碗饭；于是把自己的饭分过去一碗
      const think = (x, y, k, face, z = 1) => { if (k <= 0.01) return; g.save(); g.translate(x, y); g.scale(z, z); g.translate(-x, -y); for (const [n, r] of [2.4, 3.8].entries()) ring(x + face * (4 + n * 5), y + 44 - n * 9, r, GOLD, k, 1.2); g.setLineDash([5, 4]); ell(x, y, 34, 24); fill(`rgba(20,30,58,${0.85 * k})`); ink(GOLD, k, 1.6); g.setLineDash([]); dim(k, () => bowl(x, y + 15, 15, 0.9, 1, now)); g.restore(); };
      mat(98, F + 26, 40); mat(312, F - 6, 30, PALE); think(108, 134, a, 1); think(300, 92, b, -1, 0.74); line(bez(146, 126, 200, 72, 270, 88, 20), b, GOLD, 1, 1.8); if (b > 0.1) flow(bez(146, 126, 200, 72, 270, 88, 20), now, b, GOLD, 2, 2.4);
      person(90, F + 4, 11, 0.9); ring(90, F + 4, 18, GOLD, 1, 1.4); person(316, F - 24, 8.5, c * 0.5, 0.7 + 0.3 * c); bowl(126, F + 28, 13, 0.9, 1, now); bowl(lerp(162, 284, c), lerp(F + 30, F - 2, c) - Math.sin(Math.PI * c) * 22, lerp(13, 10.5, c), 0.9, 1, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
