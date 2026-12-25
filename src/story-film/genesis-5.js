// 《创世记》第 5 章故事版的画面：从亚当到挪亚的十代。整章是一张名单，画成一排陶灯：一盏点亮下一盏，
// 灯上的光柱有多高 = 活了多少年（每 100 年一粒亮珠），人死了灯灭成空圈，淡淡的柱子留着，好让后面的人和前面比。
// 每一代之间换一个地方看「生儿养女」：树长大、村子变大、山坡上灯火变多、一年年收割、七代人围着同一堆火。
// 以诺单独处理：他的灯没有灭成空圈，是跟着上面的光走了；取到哪里经文没说，只画路上的脚印到一处就没有了。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { WOODC } from './genesis-kit.js';
import { CLAY, EVE, crackle, eden } from './legacy/genesis-2.js';
import { fall } from './legacy/genesis-3.js';

export const BEATS = [
  { at: '这是一卷家谱', set: 'scroll', dur: 6.5, p: { on: 1 } },
  { at: '照着自己的样子造他', set: 'like', dur: 6.5, p: { on: 1 } },
  { at: '他赐福给他们', set: 'bless', dur: 7, p: { on: 1 } },
  { at: '样子像自己', set: 'pass', dur: 7, p: { on: 1 } },
  { at: '亚当又活了八百年', set: 'years', dur: 7.5, p: { on: 1 } },
  { at: '一共活了九百三十岁', set: 'row1', dur: 7.5, p: { on: 1 } },
  { at: '塞特一百零五岁生了以挪士', set: 'grow', dur: 7.5, p: { on: 1 } },
  { at: '一共活了九百一十二岁', set: 'row2', dur: 7, p: { on: 1 } },
  { at: '以挪士九十岁生了该南', set: 'village', dur: 7.5, p: { on: 1 } },
  { at: '一共活了九百零五岁', set: 'row3', dur: 7, p: { on: 1 } },
  { at: '该南七十岁生了玛勒列', set: 'hillside', dur: 7, p: { on: 1 } },
  { at: '一共活了九百一十岁', set: 'row4', dur: 7, p: { on: 1 } },
  { at: '玛勒列六十五岁生了雅列', set: 'harvest', dur: 8, p: { on: 1 } },
  { at: '一共活了八百九十五岁', set: 'row5', dur: 7, p: { on: 1 } },
  { at: '前面六代人都还活着', set: 'round', dur: 7.5, p: { on: 1 } },
  { at: '一共活了九百六十二岁', set: 'row6', dur: 7, p: { on: 1 } },
  { at: '他和上帝同行', set: 'walk', dur: 7.5, p: { on: 1 } },
  { at: '一共活了三百六十五岁', set: 'row7', dur: 7, p: { on: 1 } },
  { at: '因为上帝把他取去了', set: 'taken', dur: 7.5, p: { on: 1 } },
  { at: '一共活了九百六十九岁', set: 'row8', dur: 7.5, p: { on: 1 } },
  { at: '这个孩子会安慰我们', set: 'comfort', dur: 7.5, p: { on: 1 } },
  { at: '一共活了七百七十七岁', set: 'row9', dur: 7, p: { on: 1 } },
  { at: '生了三个儿子', set: 'three', dur: 7.5, p: { on: 1 } },
];
const START = { scroll: { on: 0 }, like: { on: 0 }, bless: { on: 0 }, pass: { on: 0 }, years: { on: 0 }, ...Object.fromEntries(Array.from({ length: 9 }, (_, i) => [`row${i + 1}`, { on: 0 }])), grow: { on: 0 }, village: { on: 0 }, hillside: { on: 0 }, harvest: { on: 0 }, round: { on: 0 }, walk: { on: 0 }, taken: { on: 0 }, comfort: { on: 0 }, three: { on: 0 } };

/** 各人一共活了多少年：亚当、塞特、以挪士、该南、玛勒列、雅列、以诺、玛土撒拉、拉麦（挪亚的总年数在第 9 章） */
export const YEARS = [930, 912, 905, 910, 895, 962, 365, 969, 777];
const CLODS = crackle(31, 36, 176, 292);
const spread = (seed, n, gap) => { const q = seeded(seed), out = []; for (let i = 0; i < 2000 && out.length < n; i++) { const x = L + q() * (R - L), u = q(); if (out.some((o) => Math.hypot(o[0] - x, (o[1] - u) * 100) < gap)) continue; out.push([x, u, q()]); } return out; };
const KIDS = spread(12, 46, 34), HOMES = spread(8, 34, 46).sort((a, b) => a[1] - b[1]), FIRES = spread(19, 120, 17);

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, path, ring, seg, sky } = K;
  const E = eden(K), { air, cracks, garden, glory, ground, haze, him, hut, plant, see, shape, she, steps, tree } = E, { bramble } = fall(K);
  const one = (x, y, r, a = 1, c = GOLD) => { if (a <= 0.01 || r <= 0.05) return; haze(x, y, r * 6, r * 5, 0.8 * a, c); light(x, y, r, c, a); ring(x, y, r * 1.9, c, 0.75 * a, 1.1); };
  const flame = (x, y, h, now, t = 0, a = 1) => { if (h <= 0.4 || a <= 0.01) return; const w = Math.sin(now * 4 + t) * h * 0.07; for (const [z, c] of [[1, '255,196,104'], [0.56, '255,246,216']]) { const H = h * z; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x - H * 0.4, y - H * 0.1, x - H * 0.28, y - H * 0.5, x + w, y - H); g.bezierCurveTo(x + H * 0.28, y - H * 0.5, x + H * 0.4, y - H * 0.1, x, y); g.closePath(); fill(`rgba(${c},${a})`); } };
  /** 一盏古代的浅陶灯，捏出一个嘴，灯芯在右边 */
  const clay = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); const w = 1 / Math.sqrt(k); shape([[-13, -7], [-12, 3, -4, 4], [4, 5, 9, 0], [13, -4, 15, -8], [2, -4, -13, -7]]); g.closePath(); fill('#7a5638'); ink(CLAY, 1, 1.3 * w); g.beginPath(); g.ellipse(-0.5, -7, 12.5, 2.6, 0, 0, TAU); fill('#2c1d18'); ink(CLAY, 1, 1.1 * w); shape([[-4, -6.4], [6, -5.6, 14.5, -9.6]]); ink('176,160,140', 1, 1.2 * w); });
  const H = 0.163, LX = (n) => 34 + n * 37;
  const plain = (day, y, c, k, now) => { air(day, y + 40); hills(y, L, R, 0.9); ground(y, c); if (k) garden(y, 292 - y, k, now, (x, u) => u > 0.15 && x > -10 && x < 410, 0.5); };
  const shelf = (y) => { g.beginPath(); g.rect(L, y, R - L, 300); fill('#33303e'); seg(L, y, R, y, CLAY, 0.9, 1.6); for (const dy of [18, 38]) seg(L, y + dy, R, y + dy, CLAY, 0.28, 1); for (let x = L + 8; x < R; x += 64) { seg(x, y, x, y + 18, CLAY, 0.28, 1); seg(x + 32, y + 18, x + 32, y + 38, CLAY, 0.28, 1); } };
  const nest = (x, y) => { for (let n = -8; n <= 8; n++) { shape([[x + n * 3.4, y + 25], [x + n * 5.6, y + 15, x + n * 6 + 3, y + 5 - Math.abs(n) * 0.9]]); ink(GOLD, 1, 1.9); } };
  const born = (x, y, r, b) => { nest(x, y); one(x, y, r * b, b, '255,244,206'); for (let n = 0; n < 16; n++) { const a = (n / 16) * TAU; seg(x + Math.cos(a) * r * 2.6, y + Math.sin(a) * r * 2.5, x + Math.cos(a) * r * (n % 2 ? 3.6 : 4.6), y + Math.sin(a) * r * (n % 2 ? 3.4 : 4.3), '255,244,206', b, 1.5); } };
  const hearth = (x, y, k, now) => { haze(x, y - 8, 90 * k, 60 * k, 1.2, '255,176,96'); for (const r of [-0.28, 0.28]) at(x, y, r, () => { g.beginPath(); g.roundRect(-17 * k, -2.6 * k, 34 * k, 5.2 * k, 2); fill('#4a3524'); ink(WOODC, 1, 1); }); flame(x - 7 * k, y - 1, 20 * k, now, 1); flame(x + 7 * k, y - 1, 22 * k, now, 3); flame(x, y, 32 * k, now, 0); };

  return {
    scroll({ p }) {
      // 一卷皮书从左往右展开（没有木轴，就是一卷皮子），上面不是字，是十盏还没点亮的灯
      const x0 = 32, x1 = lerp(74, 346, p.on), y0 = 92, y1 = 236; sky(0.5); haze(200, 160, 300, 160, 0.9, '224,176,120'); hills(270, L, R, 0.5); ground(270, '#2a2630');
      const top = [], bot = []; for (let x = x0; x < x1; x += 9) { top.push([x, y0 + 2.4 * Math.sin(x * 0.09) + 1.4 * Math.sin(x * 0.31)]); bot.push([x, y1 + 2.6 * Math.sin(x * 0.07 + 2) + 1.4 * Math.sin(x * 0.27)]); } path([[x0, y0], [x0 - 5, 126], [x0 + 2, 160], [x0 - 4, 204], [x0, y1], ...bot, [x1, y1], [x1, y0], ...top.reverse()]); g.closePath(); fill('#bf9a68'); ink('250,226,184', 1, 1.6);
      for (const x of [134, 238]) if (x < x1 - 8) for (let y = y0 + 8; y < y1 - 6; y += 10) seg(x - 3, y, x + 3, y + 4, '110,74,44', 0.7, 1.4); for (let r = 0; r < 9; r++) if (r < 3 || r > 5) for (let x = 46; x < 334; x += 17) if (x + 14 < x1 && Math.abs(x + 5 - 134) > 11 && Math.abs(x + 5 - 238) > 11) seg(x, y0 + 14 + r * 14.4, x + 8 + ((x * 7 + r * 5) & 3), y0 + 14 + r * 14.4, '110,74,44', 0.5, 1.5);
      for (let n = 0; n < 10; n++) { const x = 56 + n * 30; if (x + 14 < x1) clay(x, 171, 0.92); }
      const w = lerp(34, 13, p.on); g.beginPath(); g.rect(x1 - 2, y0 - 2, w * 2, y1 - y0 + 4); fill('#a07c50'); ink('250,226,184', 1, 1.6); for (const q of [0.5, 1.1, 1.6]) seg(x1 + w * q, y0, x1 + w * q, y1, '110,74,44', 0.45, 1.2); for (const z of [1, 0.62, 0.28]) { g.beginPath(); g.ellipse(x1 - 2 + w, y0 - 2, w * z, w * 0.3 * z, 0, 0, TAU); if (z === 1) fill('#c9a878'); ink('110,74,44', 0.9, 1.3); }
    },
    like({ now, p }) {
      // 上面一团光；地上的一小团尘土亮起来，长成同一个样子，只是小
      const k = ease(p.on), x = 200, y = 214; plain(0.22, 190, '#2b333c', 1, now); glory(200, 40, 1, now, 82); for (let n = 0; n < 9; n++) { const t = (now * 0.16 + n / 9) % 1; ell(x + Math.sin(n * 2) * 6 * (1 - t), lerp(104, y - 18, t), 1.7, 1.7); fill(`rgba(${GOLD},${Math.sin(Math.PI * t) * 0.9})`); }
      ell(x, y + 20, 46, 7); fill('rgba(8,10,22,0.5)'); haze(x, y, 90 * k, 60 * k, 1.1 * k); for (let n = 0; n < 40; n++) { const a = (n / 40) * TAU, r = n % 2 ? 24 : 34; seg(x + Math.cos(a) * 9, y + Math.sin(a) * 9, x + Math.cos(a) * r * k, y + Math.sin(a) * r * k, '255,226,158', 0.75 * k, 1.2); } light(x, y, 4 + 5 * k, GOLD, 0.35 + 0.65 * k);
    },
    bless({ now, p }) {
      // 男的女的两点光在当中，上面的光暖下来，四周多出小小的光，草木也发起来
      const k = p.on; plain(0.34, 176, '#26383c', 0.55 + 0.45 * k, now); glory(200, 14, 1, now, 80); haze(200, 220, 330 * k, 90 * k, 0.9 * k); KIDS.forEach(([x, u, q], n) => { const d = Math.hypot(x - 200, (u - 0.5) * 100), y = 196 + u * 80; if (d < 62) return; const m = ease(cl(k * 2.2 - d / 420 - q * 0.2)); one(x, y, (3 + u * 1.6) * m, m, n % 2 ? EVE : GOLD); }); him(172, 226, now, 1, 8); she(228, 228, now, 1, 7.8);
    },
    pass({ s, now }) {
      // 近看：大灯侧过来，把火递给旁边一盏一模一样的灯
      const t = ramp(s, 0.3, 2.4), b = ramp(s, 2.4, 3.6), back = ramp(s, 3.8, 5.8), lean = t * (1 - back); air(0.1, 260); haze(200, 190, 260, 130, 0.8 + 0.4 * b, '240,170,96'); shelf(252);
      const lx = 96 + lean * 87, ly = 236 - lean * 12, rot = lean * 0.12; at(lx, ly, rot, () => clay(0, 0, 4)); const fx = lx + Math.cos(rot) * 58 + Math.sin(rot) * 38, fy = ly + Math.sin(rot) * 58 - Math.cos(rot) * 38; at(304, 236, 0, () => { g.scale(-1, 1); clay(0, 0, 4); }); haze(fx, fy - 20, 80, 70, 1.3, '255,206,130'); flame(fx, fy, 54, now, 0); haze(246, 178, 80 * b, 70 * b, 1.3 * b, '255,206,130'); flame(246, 198, 54 * b, now, 2);
      for (const x of [-150, -330, 560, 740]) clay(x, 240, 3);
    },
    years({ now, p }) {
      // 日头一趟趟过去，当中的大光一直在，身边的小光一个个多起来
      const k = p.on, a = k * 3, u = a % 1, rest = k > 0.97 || k < 0.02; plain(rest ? 0.2 : 0.24 + 0.4 * Math.sin(Math.PI * u), 180, '#2a3640', 1, now); const sx = lerp(20, 380, u), sy = 150 - Math.sin(Math.PI * u) * 104; if (rest) { haze(306, 66, 70, 56, 0.9, PALE); ell(306, 66, 14, 14); fill('#dfe6f8'); } else { haze(sx, sy, 70, 60, 1, '255,206,130'); light(sx, sy, 12, '255,214,140', 1); }
      KIDS.forEach(([x, w, q], n) => { const y = 200 + w * 74, d = Math.hypot(x - 200, (y - 232) * 1.6); if (d < 60) return; const m = ease(cl(k * 2 - q)); one(x, y, (3 + w * 1.8) * m, m, n % 2 ? EVE : GOLD); }); him(200, 230, now, 1, 9.4); one(240, 242, 5.6, 1, '255,240,190');
    },
    // 一代一个场面（row1 = 亚当 … row9 = 拉麦），前面几代的柱子已经在那里
    ...Object.fromEntries(Array.from({ length: 9 }, (_, i) => [`row${i + 1}`, ({ now, p: { on } }) => {
      const at0 = i + on; // 十盏灯排在石台上：正说到的这一盏光柱长高，到头了就灭成空圈，下一盏接着亮；淡淡的柱子留着
      sky(0.8); hills(196, L, R, 0.6); shelf(244);
      for (let n = 0; n < 10; n++) {
        const x = LX(n) + 13, y = 234, k = cl(at0 - n), up = ease(cl(k / 0.62)), out = n === 9 ? 0 : ease(cl((k - 0.78) / 0.2)), h = (YEARS[n] || 0) * H * up, en = n === 6, top = y - 6 - h, lit = n === 0 ? 1 : ease(cl((at0 - n + 0.12) / 0.12)); clay(LX(n), 242, 1);
        if (k <= 0 || n === 9) { if (lit > 0 && at0 - n > -0.12) { haze(x, y - 6, 24, 20, 1.2 * lit, '255,206,130'); flame(x, y, 15 * lit, now, n); } continue; }
        haze(x, y - h / 2 - 8, 26, h / 2 + 26, 1.4 * (1 - out), '255,206,130'); seg(x, y - 6, x, top, '255,196,110', 0.55 * (1 - out), 9); seg(x, y - 6, x, top, '255,240,200', 0.8 * (1 - out), 2.4); 
        for (let m = 1; m * 100 * H <= h + 0.5; m++) { ell(x, y - 6 - m * 100 * H, 2.4, 2.4); fill(`rgba(${out > 0.5 ? (en ? GOLD : PALE) : '255,250,232'},${lerp(1, 0.7, out)})`); }
        if (en) { flame(x, top + 2, 17 * (1 - out), now, n, 1 - out); if (out > 0.02) { haze(x, 20, 80, 50, 1.1 * out); light(x, lerp(top, 26, out), 5, GOLD, 1); for (let m = 0; m < 9; m++) if (m / 9 < out) { ell(x, lerp(top - 8, 36, m / 9), 2.3, 2.3); fill(`rgba(${GOLD},${1 - m * 0.04})`); } } } else { flame(x, top + 2, 17 * (1 - out), now, n, 1 - out); if (n === i && out > 0.02) { const wisp = []; for (let z = 0; z < 46 * out; z += 4) wisp.push([x + Math.sin(z * 0.16 - now * 1.6) * z * 0.12, y - 4 - z]); for (let m = 1; m < wisp.length; m++) seg(...wisp[m - 1], ...wisp[m], '214,220,236', 0.8 * (1 - m / wisp.length), 2.2); } if (out > 0.02) { ell(x, top, 4.6, 4.6); fill(`rgba(10,14,28,${out})`); ring(x, top, 4.6, PALE, out, 1.5); } }
      }
    }])),
    grow({ now, p }) {
      // 一棵小树长成大树，树下的光从两点变成一群
      const k = ease(p.on); plain(0.4, 186, '#27383a', 1, now); tree('life', 200, 246, lerp(30, 176, k), now, { grow: 1, fruit: 0, glow: 0 }); one(140, 252, 7.4, 1); one(162, 260, 4.8, 1, '255,240,190'); KIDS.forEach(([x, u, q], n) => { const y = 214 + u * 60; if (Math.hypot(x - 180, (y - 246) * 2) < 62) return; const m = ease(cl(k * 2.2 - 0.3 - q)); one(x, y, (3 + u * 1.6) * m, m, n % 2 ? EVE : GOLD); });
    },
    village({ now, p }) {
      // 起先一间泥屋，后来一间一间多起来，门里都亮着
      const k = p.on; sky(0.8); hills(158, L, R, 0.9); ground(158, '#2f3138'); HOMES.forEach(([x, u, q]) => { const y = 182 + u * 78, z = 0.62 + u * 0.55; if (Math.hypot(x - 200, (y - 230) * 1.5) < 96) return; const m = ease(cl(k * 2.1 - q * 1.05)); if (m > 0.02) { see(m, () => hut(x, y, z, 1)); one(x + 26 * z, y + 3, 3.6 * m, m, q > 0.5 ? EVE : GOLD); } }); hut(200, 230, 1.35, 1); one(156, 248, 7.4, 1); one(244, 250, 4.8, 1, '255,240,190'); void now;
    },
    hillside({ p }) {
      // 夜里的山坡，火光从近处一点一点点到远处
      const k = p.on; sky(1); const top = (x) => 146 + 20 * Math.sin(x * 0.013 + 1) + 8 * Math.sin(x * 0.031); hills(140, L, R, 0.7); const pts = [[L, 420]]; for (let x = L; x <= R; x += 8) pts.push([x, top(x)]); pts.push([R, 420]); path(pts); g.closePath(); fill('#232b3a'); ink(PALE, 0.7, 1.2); for (let r = 1; r < 5; r++) { const q = []; for (let x = L; x <= R; x += 10) q.push([x, top(x) + r * 25 + 4 * Math.sin(x * 0.02 + r)]); path(q); ink(PALE, 0.2, 1); }
      FIRES.forEach(([x, u, q], n) => { const y = top(x) + 10 + u * 118, d = Math.hypot(x - 200, (y - 262) * 1.4), m = ease(cl(k * 1.9 - d / 330 - q * 0.15)); if (d < 40 || m < 0.02) return; const z = 0.5 + u * 0.7; haze(x, y, 16 * z, 13 * z, 1.1 * m, '255,196,110'); light(x, y, 2.8 * z, n % 3 ? '255,206,130' : EVE, m); }); one(184, 256, 7.4, 1); one(214, 262, 4.8, 1, '255,240,190');
    },
    harvest({ now, p }) {
      // 同一块地：发芽、抽穗、收割，一年又一年；地边的光一次比一次多
      const k = p.on, a = cl(k) * 3, u = k > 0.985 ? 0.62 : a % 1, h = ease(cl(u / 0.55)), cut = ease(cl((u - 0.78) / 0.16)); plain(0.5, 168, '#4a3c30', 0, now); for (let r = 0; r < 4; r++) { const y = 188 + r * 22, z = 0.66 + r * 0.14; for (let x = L + r * 7; x < R; x += 17 * z) { g.beginPath(); g.arc(x, y + 2, 6 * z, Math.PI, TAU); ink(CLAY, 0.7, 1); const tall = (31 + 7 * Math.sin(x * 1.7 + r)) * z * h * (1 - 0.8 * cut), w = Math.sin(now * 1.2 + x) * 1.6; if (tall < 1) continue; const c = u > 0.5 ? GOLD : '140,196,150'; shape([[x, y], [x, y - tall * 0.6, x + w, y - tall]]); ink(c, 1, 1.5); if (h > 0.7 && cut < 0.4) for (let m = 0; m < 4; m++) for (const e of [-1, 1]) { ell(x + w + e * 2, y - tall - m * 3.2, 1.5, 2.4, e * 0.5); fill(`rgb(${c})`); } } }
      const cnt = 2 + Math.floor(a * 3.4); for (let n = 0; n < 12 && n < cnt; n++) one(52 + n * 27, 272 + (n % 2) * 8, n ? 4.4 : 7.4, 1, n % 2 ? EVE : GOLD);
    },
    round({ now, p }) {
      // 七代人围着同一堆火：六代的光都在，草铺上刚出生的最小
      sky(1); hills(176, L, R, 0.9); ground(176, '#2a2a34'); for (const x of [-250, -90, 490, 650]) hut(x, 208, 1.1, 1); hearth(200, 244, 1.4, now); for (let n = 0; n < 6; n++) { const a = Math.PI * (1.02 + n * 0.192), x = 200 + Math.cos(a) * 126, y = 238 + Math.sin(a) * 44; const m = ease(cl(p.on * 3 - n * 0.36)); if (n) one(x, y, (8 - n * 0.3) * m, m, n % 2 ? '255,226,150' : GOLD); else him(x, y, now, 1, 9); } born(304, 254, 5.4, ease(cl(p.on * 3 - 2)));
    },
    walk({ now, p }) {
      // 一点光和一团没有轮廓的大光并排走在同一条路上
      const k = p.on, x = lerp(70, 250, k); plain(0.36, 180, '#28373c', 1, now); const st = []; for (let q = 20; q < 270; q += 13) st.push([q, 254 + 4 * Math.sin(q * 0.03)]); steps(st, (x - 26) / 250, GOLD, 0.9); plant('palm', 366, 206, 1.5, now, 2); plant('round', 30, 208, 1.4, now, 1); glory(x + 62, 190, 1, now, 56); one(x, 246 + 4 * Math.sin(x * 0.03), 7.6, 1, '255,240,190');
    },
    taken({ now, p }) {
      // 脚印走到一处就没有了；那点光跟着大光离开地面，越来越高，融在一起
      const u = ease(cl(p.on * 1.25)), x = 200, y = lerp(246, 58, u); plain(0.3, 186, '#28373c', 1, now); const st = []; for (let q = 0; q < 194; q += 13) st.push([q, 254 + 4 * Math.sin(q * 0.03)]); steps(st, 1, GOLD, 0.95); glory(lerp(262, 200, u), lerp(190, 50, u), 1, now, lerp(56, 84, u)); for (let n = 0; n < 12; n++) { const q = n / 12; if (q < u) { ell(x + 5 * Math.sin(n * 1.7), lerp(240, 100, q), 1.8, 1.8); fill(`rgba(${GOLD},${0.85 - 0.4 * q})`); } } one(x, y, 7.6, 1 - ramp(u, 0.86, 1), '255,240,190');
    },
    comfort({ now, p }) {
      // 长荆棘的地里，做工的光累得发暗；一个孩子的光亮起来，暖光铺开，锄头放下了
      const b = ease(cl(p.on * 1.6 - 0.5)); air(lerp(0.2, 0.46, b), 190); hills(166, L, R, 0.9); ground(166, '#4a3932'); cracks(CLODS, 0.9, '20,13,16', 1.6); for (const [x, y, z] of [[52, 204, 0.9], [342, 200, 0.9], [366, 254, 1.2], [26, 262, 1.2], [-110, 222, 1.2], [510, 226, 1.2], [-260, 210, 1], [660, 212, 1]]) bramble(x, y, z, now, x); haze(232, 236, 230 * b, 90 * b, 1.3 * b, '255,214,140');
      at(lerp(118, 104, b), lerp(234, 262, b), lerp(Math.sin(now * 3) * 0.35, 1.5, b), () => { g.scale(1.5, 1.5); seg(0, 8, 14, -34, WOODC, 1, 3.2); path([[0, 8], [-4, 20], [6, 18]]); g.closePath(); fill('#8b93a8'); ink(LAMP, 1, 1); }); one(160, 234, 7.8, lerp(0.5, 1, b), CLAY); one(160, 234, 7.8, cl(b * 1.4 - 0.4)); born(230, 233, 6.4, b);
    },
    three({ s, now }) {
      // 第十盏灯亮着，火递出去，分别点亮三盏
      air(0.12, 250); haze(200, 170, 300, 140, 0.9, '240,170,96'); shelf(250); clay(76, 238, 3.1); const fx = 121, fy = 208; haze(fx, fy - 24, 90, 80, 1.4, '255,206,130'); flame(fx, fy, 62, now, 0);
      for (let n = 0; n < 3; n++) { const t = ramp(s, 0.4 + n * 1.5, 1.6 + n * 1.5), b = ramp(s, 1.5 + n * 1.5, 2.2 + n * 1.5), x = 206 + n * 72, wx = x + 25, wy = 225; clay(x, 242, 1.8); if (t > 0 && t < 1) flame(lerp(fx, wx, t), lerp(fy - 30, wy, t) - 46 * Math.sin(Math.PI * t), 13, now, n); haze(wx, wy - 14, 50 * b, 46 * b, 1.3 * b, '255,206,130'); flame(wx, wy, 34 * b, now, n + 1); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
