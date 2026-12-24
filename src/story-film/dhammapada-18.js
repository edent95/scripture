// 《法句经》第 18 章（污垢品）二十一首偈的画面。一点光 = 一颗心：未定蓝白，贪与恶 红，清净 金；污垢 = 暗红褐的斑，洗掉、吹掉就露出金光。
// 阎魔的差使只画成黑影和一圈绳套，不画样子。小件从第 14 章拿。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { FOOD, LEAF, ORA, RED, RND, WHITE, dp, mod } from './dhammapada-14.js';
import { props } from './genesis-kit.js';

const RUST = '196,110,70';
export const BEATS = [
  { at: '一片枯黄的叶子', set: 'leaf', dur: 7.5, p: {} },
  { at: '你站在出发的门口', set: 'gate', dur: 7, p: {} },
  { at: '赶快努力，做个智者', set: 'isle', dur: 7.5, p: { rise: 1 } },
  { at: '半路上没有歇脚的地方', set: 'way', dur: 7, p: {} },
  { at: '不会再来受生和衰老', set: 'isle', dur: 7, p: { rise: 1, clean: 1 } },
  { at: '就像银匠吹掉银子里的杂质', set: 'smith', dur: 8, p: {} },
  { at: '铁锈从铁里生出来', set: 'rust', dur: 7.5, p: {} },
  { at: '不打理，是房子的污垢', set: 'house', dur: 7, p: {} },
  { at: '放逸，是守护者的污垢', set: 'guard', dur: 7, p: {} },
  { at: '才是真正的污垢', set: 'cloth', dur: 7, p: {} },
  { at: '这是最大的污垢', set: 'dark', dur: 7.5, p: {} },
  { at: '不知羞耻的人活得容易', set: 'crow', dur: 7, p: {} },
  { at: '知道羞耻的人活得难', set: 'steep', dur: 7, p: {} },
  { at: '拿别人没给的东西', set: 'wrong', dur: 7.5, p: {} },
  { at: '把自己的根挖掉了', set: 'root', dur: 7.5, p: {} },
  { at: '恶法是不受约束的', set: 'drag', dur: 7, p: {} },
  { at: '为别人给的饮食闷闷不乐', set: 'alms', dur: 7, p: { upset: 1 } },
  { at: '把这种心彻底切断', set: 'alms', dur: 7, p: { upset: 1, cut: 1 } },
  { at: '没有钳子比得上嗔恨', set: 'tongs', dur: 7, p: {} },
  { at: '没有河比得上渴爱', set: 'flood', dur: 7.5, p: {} },
  { at: '像扬谷糠一样四处扬开', set: 'chaff', dur: 7, p: {} },
  { at: '藏起一把坏骰子', set: 'dice', dur: 7, p: {} },
  { at: '他的烦恼只会增长', set: 'heap', dur: 7, p: {} },
  { at: '虚空中没有足迹', set: 'air', dur: 7.5, p: {} },
  { at: '诸佛没有动摇', set: 'firm', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { isle: { rise: 0, clean: 0 }, alms: { upset: 0, cut: 0 } });

const sets = (K) => {
  const D = dp(K), { g, along, at, bird, bowl, buddha, burr, cord, curve, deer, dim, ell, field, fill, flame, flames, flower, glow, grass, ground, gust, hills, hooks, hut, ink, jar, lamp, lane, light, mat, mind, moon, mote, murk, part, path, pool, ring, sack, say, seg, shape, sky, smoke, steps, thorns, tree } = D;
  const { ox } = props(K);
  /** 一块污垢：不规则的暗斑 */
  const stain = (x, y, r, a, n = 0) => dim(a, () => { g.beginPath(); for (let i = 0; i <= 18; i++) { const t = (i / 18) * TAU, k = r * (0.86 + 0.07 * Math.sin(t * 2 + n) + 0.08 * Math.sin(t * 5 + n * 2) + 0.05 * Math.sin(t * 7 + n * 3)); g.lineTo(x + Math.cos(t) * k, y + Math.sin(t) * k * 0.8); } g.closePath(); fill('#3a1c20'); ink('170,90,76', 0.9, 1.1); });
  /** 一条起伏的大水，从 y 往下 */
  const flood = (y, now, k = 1) => { for (let r = 0; r < 9; r++) { const yy = y + r * 13, pts = []; for (let x = L; x <= R; x += 8) pts.push([x, yy + Math.sin(x * 0.03 + now * (1.2 + r * 0.1) + r * 1.7) * 4 * k + Math.sin(x * 0.07 - now + r) * 2 * k]); path(pts); g.lineTo(R, 500); g.lineTo(L, 500); g.closePath(); fill(`rgb(${20 + r},${42 + r * 2},${82 + r * 3})`); path(pts); ink(LAMP, r ? 0.45 : 0.85, r ? 0.9 : 1.4); } };
  /** 绳套：差使手里那一圈 */
  const noose = (x, y, r, a) => { ring(x, y, r, '206,160,140', a, 2); seg(x, y - r, x + 4, y - r - 26, '206,160,140', a, 2); };
  /** 路上那只空了的干粮袋 */
  const empty = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); shape([[-16, -3], [-10, -9, -2, -5], [2, -11, 8, -6], [16, -7, 17, 0], [0, 5, -16, -3]]); g.closePath(); fill('#2a2f4c'); ink(GOLD, 1, 1.2); shape([[8, -6], [16, -14, 22, -8]]); ink(GOLD, 1, 1.2); });

  return {
    leaf({ s, now }) {
      field(222); const off = ramp(s, 3, 6.8); // 秋天的树，叶子一片片掉，只剩最大的这一片
      const bough = (pts, w) => { path(pts); ink(PALE, 1, w + 2); path(pts); ink('44,48,66', 1, w); }; bough([[40, 236], [48, 170], [44, 110], [58, 60], [60, 10]], 12); bough(curve(48, 128, 110, 70, 214, 78), 6); bough(curve(50, 90, 20, 50, -30, 44), 5); bough(curve(140, 82, 170, 60, 188, 32), 3); bough(curve(58, 50, 90, 24, 110, -10), 4);
      for (let n = 0; n < 16; n++) { const [a, b] = RND[n], t = mod(now * 0.09 + a, 1); at(60 + b * 160 + Math.sin(t * 9 + n) * 16, 40 + t * 200, now + n, () => { shape([[-7, 0], [0, -5, 7, 0], [0, 5, -7, 0]]); g.closePath(); fill('#7a5a30'); ink('226,180,104', 0.9, 0.9); }); }
      const lx = 214 + 30 * Math.sin(off * 5) * off, ly = lerp(80, 196, off); glow(lx, ly + 30, 60, 50, GOLD, 0.3); at(lx, ly, 0.16 * Math.sin(now * 1.5) + off * 0.9, () => { seg(0, -4, 0, 14, '226,180,104', 1, 2.2); shape([[0, 12], [-30, 18, -22, 46], [-12, 64, 0, 78], [12, 64, 22, 46], [30, 18, 0, 12]]); g.closePath(); fill('#8a5f2b'); ink('244,196,112', 1, 1.8); seg(0, 12, 0, 74, '244,196,112', 0.9, 1.3); for (let n = 0; n < 4; n++) for (const e of [-1, 1]) seg(0, 26 + n * 10, e * (17 - n * 2.5), 20 + n * 11, '244,196,112', 0.7, 1); });
      // 阎魔的差使已经站在旁边：两团黑影，手里一圈绳套
      const near = ramp(s, 0.6, 4); murk(lerp(420, 336, near), 160, 90, 150, near * 0.95, now, 16); noose(lerp(400, 306, near), 184, 13, near); mind(228, 226, 6, now, { a: 0.8 });
    },
    gate({ s, now }) {
      sky(0.9); hills(188, 0.8); ground(190); const q = ramp(s, 0.3, 4), look = ramp(s, 3.6, 6);
      D.road(272, 190, 200, 288, 3, 58, { bend: 26, c: '#2a2a3c', edge: PALE, a: 0.7 }); murk(284, 132, 150, 100, 0.8, now, 16);
      // 土墙中间的一道门：两根木柱，梁上铺着茅草
      for (const [a, b] of [[L, 100], [276, R]]) { path([[a, 152], [(a + b) / 2, 147], [b, 153], [b, 252], [a, 252]]); g.closePath(); fill('#3a2f36'); ink('190,150,120', 0.95, 1.4); for (let n = 0; n < 26; n++) { const [u, v] = RND[n + (a > 0 ? 30 : 0)], x = lerp(a, b, u), y = 164 + v * 78; seg(x, y, x + 12, y + 2, '190,150,120', 0.35, 1); } }
      for (const x of [106, 270]) { g.beginPath(); g.rect(x - 10, 78, 20, 176); fill('#3b2d2c'); ink(ORA, 1, 1.6); for (let n = 0; n < 5; n++) seg(x - 4 + (n % 2) * 6, 90 + n * 30, x - 4 + (n % 2) * 6, 108 + n * 30, ORA, 0.4, 0.9); } g.beginPath(); g.rect(80, 62, 216, 18); fill('#3b2d2c'); ink(ORA, 1, 1.6); for (let n = 0; n < 40; n++) { const u = n / 39, x = lerp(92, 284, u); shape([[lerp(120, 256, u), 34], [x, 46, lerp(66, 310, u), 72 + RND[n][0] * 8]]); ink('226,190,120', 0.95, 3.6); }
      const x = lerp(20, 176, q); steps([[-20, 246], [x, 244]], 1, LAMP, 0.7, 11); mind(x, 234, 7.8, now, { a: 0.9 }); empty(x + 32, 246, 1.7); at(x - 28, 252, -1.4 * look, () => jar(0, 0, 24, 0.95)); if (look > 0) for (let n = 0; n < 3; n++) mote(x + 30 + n * 5, 256, 1.3, FOOD, look * 0.8);
    },
    isle({ s, now, p }) {
      const k = p.rise * (p.clean > 0 ? 1 : ramp(s, 0.6, 6)), c = p.clean; sky(0.8); if (c <= 0) murk(330, 60, 260, 110, 0.5, now, 14); flood(150, now, 1.3);
      // 把土一把一把堆起来，水面上长出一座岛
      const h = lerp(-26, 62, k), w = lerp(70, 150, k), B = 214, pts = []; for (let i = 0; i <= 40; i++) { const u = i / 20 - 1; pts.push([200 + u * w, B - h * Math.sqrt(Math.max(0, 1 - u * u)) * (1 + 0.05 * Math.sin(i * 1.7))]); } if (h > 0) { path(pts); g.closePath(); fill('#4a3a34'); path(pts); ink('226,190,140', 1, 1.8); for (let n = 0; n < 30; n++) { const [a, b] = RND[n], u = (a - 0.5) * 1.7, y = B - h * Math.sqrt(1 - u * u) * b; seg(200 + u * w, y, 200 + u * w + 9, y + 3, '226,190,140', 0.45, 1); } for (let r = 0; r < 2; r++) { const q = []; for (let x = 200 - w - 14; x <= 200 + w + 14; x += 6) q.push([x, B + 2 + r * 8 + Math.sin(x * 0.12 + now * 2 + r) * 2.4]); path(q); ink(WHITE, 0.85 - r * 0.3, 1.5); } }
      const top = B - Math.max(0, h); tree(248, top + 12, 0.95 * c, now, 1); if (c <= 0) for (let n = 0; n < 6; n++) { const t = mod(now * 0.5 + n / 6, 1); ell(lerp(90 + n * 44, 200, t), lerp(222, top - 4, t) - Math.sin(Math.PI * t) * 30, 4, 3); fill(`rgba(226,190,140,${(1 - k * 0.7) * Math.sin(Math.PI * t)})`); }
      const X = 196, Y = top - 12; glow(X, Y, 80 + 70 * c, 64 + 50 * c, GOLD, 0.3 * k + 0.35 * c); mind(X, Y, 8.6, now, { gold: Math.max(0.55 * k, c) }); for (let n = 0; n < 9; n++) { const [a, b, d] = RND[n + 20], f = c > 0 ? ease(c * 1.7 - d * 0.6) : 0, t = a * TAU; if (f < 1) stain(X + Math.cos(t) * 12 + f * (60 + b * 130), Y + Math.sin(t) * 10 - f * 30 * b, 4.4, (1 - f) * 0.95, n); }
      // 大水照样往前流，带着一点点生来又老去的光；他不在里面了
      for (let n = 0; n < 12; n++) { const [a, b] = RND[n + 50], x = L + mod(a * 1240 + now * 34, R - L), y = 222 + b * 40, o = mod(a * 5 + now * 0.2, 1); if (c > 0.02) { mind(x, y, 4.6, now, { a: c * (1 - o) }); ring(x, y, 5, PALE, c * o, 1); } }
    },
    way({ s, now }) {
      sky(0.7); hills(170, 0.7); ground(172); const q = ramp(s, 0.2, 6.6); murk(200, 126, 220, 100, 0.7 + 0.3 * q, now, 20); const P = D.road(200, 172, 200, 296, 3, 86, { bend: 0, c: '#2a2a3c', edge: PALE, a: 0.8 });
      // 越走越远，路两边什么都没有：没有树，没有屋子，没有井
      for (let n = 0; n < 22; n++) { const [a, b, c] = RND[n], y = 178 + b * b * 96, e = n % 2 ? 1 : -1; at(200 + e * (60 + a * 420) * (0.4 + b), y, c, () => { const k = 0.5 + b; path([[-8 * k, 3 * k], [-5 * k, -3 * k], [4 * k, -4 * k], [9 * k, 3 * k]]); ink(PALE, 0.6, 1); }); }
      const u = lerp(0.88, 0.2, q), [, y] = P(u), k = lerp(1, 0.5, q); for (let m = 0; m < 16; m++) { const v = lerp(u, 1, m / 15), [, yy] = P(v); if (v > u + 0.05) { ell(200 + (m % 2 ? 9 : -9) * v, yy + 4, 5.6 * v, 2.6 * v); fill(`rgba(${LAMP},0.75)`); } } mind(200, y - 9 * k, 9 * k, now, { a: lerp(1, 0.75, q) }); empty(200 + 24 * k, y + 2, k); noose(200 - 30 * k, y - 30 * k, 9 * k, 0.8);
    },
    smith({ s, now }) {
      sky(0.6); hills(214, 0.7); ground(216); hut(-90, 224, 110, 106, 0.4, now); hut(480, 224, 110, 106, 0.4, now, 1); const c = ramp(s, 1, 7), X = 232;
      // 地上一圈炭火，中间一只小坩埚；银匠拿竹管一口一口地吹
      shape([[X - 82, 252], [X - 84, 218, X - 52, 212], [X + 52, 212], [X + 84, 218, X + 82, 252]]); g.closePath(); fill('#3b2d2c'); ink(ORA, 1, 1.6); const puff = 0.5 + 0.5 * Math.sin(now * 2.2); glow(X, 196, 130, 90, ORA, 0.35 + 0.2 * puff); for (let n = 0; n < 14; n++) { ell(X - 50 + n * 7.6, 212 - (n % 3) * 4, 6, 4.6); fill(n % 2 ? '#b0482c' : '#5a2a24'); ink(ORA, 0.9, 1); } for (let n = 0; n < 7; n++) flame(X - 48 + n * 16, 210, 22 + 14 * puff * (n % 2 ? 1 : 0.7), now, n, 0.9);
      shape([[X - 46, 152], [X - 42, 192, X - 16, 198], [X + 16, 198], [X + 42, 192, X + 46, 152]]); g.closePath(); fill('#4a3a34'); ink('226,190,140', 1, 1.8); ell(X, 152, 46, 11); fill(`rgb(${Math.round(lerp(110, 226, c))},${Math.round(lerp(108, 234, c))},${Math.round(lerp(122, 250, c))})`); ink(WHITE, 1, 1.6); glow(X, 150, 90, 50, WHITE, 0.55 * c);
      for (let n = 0; n < 12; n++) { const [a, b] = RND[n + 40], o = ramp(c, n / 13, n / 13 + 0.14), t = a * TAU; if (o < 1) stain(X + Math.cos(t) * 34 * Math.sqrt(b) + o * 90, 151 + Math.sin(t) * 6 - Math.sin(Math.PI * o * 0.8) * 40, 5.6, 1 - o * 0.9, n); }
      seg(106, 164, X - 52, 146, '176,160,104', 1, 5); for (let n = 1; n < 4; n++) seg(106 + n * 19, 159 - n * 4.6, 106.6 + n * 19, 165 - n * 4.6, '90,80,50', 1, 1.4); for (let n = 0; n < 4; n++) { const t = mod(now * 0.9 + n / 4, 1); seg(X - 46 + t * 54, 145 - n + t * 2, X - 34 + t * 54, 144 - n + t * 2, LAMP, 0.9 * (1 - t), 1.5); } glow(92, 168, 64, 54, GOLD, 0.45); mind(92, 168, 9, now, { gold: 1 });
    },
    rust({ s, now }) {
      field(222); const q = ramp(s, 0.4, 6.4), X = 200, Y = 142;
      // 一把铁斧头：锈从自己身上长出来，一口一口把自己吃掉
      at(X, Y, -0.3, () => { g.beginPath(); g.roundRect(-112, -8, 200, 15, 6); fill('#5a4030'); ink(ORA, 1, 1.6); for (let n = 0; n < 6; n++) seg(-96 + n * 22, -2, -82 + n * 22, 0, ORA, 0.4, 1);
        const bite = (u) => { let d = 0; for (let n = 0; n < 6; n++) { const c = (n + 0.5) / 6, r = 34 * ramp(q, 0.25 + RND[n][0] * 0.35, 0.75 + RND[n][0] * 0.25); d = Math.max(d, r * Math.max(0, 1 - Math.abs(u - c) * 7)); } return d; }; const E = []; for (let i = 0; i <= 36; i++) { const u = i / 36; E.push([lerp(34, 124, u), 82 - 16 * (2 * u - 1) ** 2 - bite(u)]); }
        const body = () => { shape([[60, -14], [98, -14], [98, 12]]); g.lineTo(...E.at(-1)); [...E].reverse().forEach((e) => g.lineTo(...e)); g.lineTo(60, 12); g.closePath(); }; body(); fill('#5a688e'); ink(LAMP, 1, 1.8); g.save(); body(); g.clip(); for (let n = 0; n < 46; n++) { const [a, b, c] = RND[n + 10], r = 17 * ramp(q, c * 0.6, c * 0.6 + 0.4); ell(34 + a * 90, -10 + b * 92, r, r * 0.8, a * 3); fill('rgba(112,70,44,0.9)'); ink('190,128,84', 0.7, 0.8); } g.restore(); });
      for (let n = 0; n < 34; n++) { const [a, b] = RND[n + 60], t = mod(now * 0.4 + a, 1), k = ramp(q, 0.2, 0.7); mote(232 + b * 70, lerp(180, 240, t), 1.8, RUST, k * (1 - t * 0.5)); } for (let n = 0; n < 40; n++) { const [a, b, c] = RND[n + 100]; if (c < q) at(264 + (a - 0.5) * 120, 246 + (b - 0.5) * 14, a * 6, () => { path([[-4, 1], [0, -2], [4, 0], [1, 3]]); g.closePath(); fill('#7a4a30'); ink(RUST, 0.9, 0.8); }); }
      // 那个人也一样：自己做的事把自己往下带
      mind(70, lerp(200, 238, q), lerp(7.6, 5.4, q), now, { red: 0.9 * q }); for (let n = 0; n < 6; n++) stain(70 + Math.cos(n * 1.05) * 13, lerp(200, 238, q) + Math.sin(n * 1.05) * 11, 4.6, ramp(q, n * 0.1, 0.4 + n * 0.1), n);
    },
    house({ s, now }) {
      field(204); const q = ramp(s, 0.6, 6), X = 236;
      // 没人修的屋子：顶塌一角，墙裂，草长到门口
      at(X, 226, 0.035 * q, () => { const w = 150, h = 74; path([[-w / 2, 0], [-w / 2, -h], [w / 2, -h], [w / 2, -h * lerp(1, 0.55, q)], [w / 2 - 6, 0]]); g.closePath(); fill('#17233f'); ink(PALE, 0.95, 1.4); g.beginPath(); g.rect(-13, -48, 26, 48); fill('#070b18'); ink(PALE, 0.9, 1.2); for (const [a, b, c] of [[-60, -70, 1], [40, -66, 2], [-34, -40, 3]]) { path([[a, b], [a + 8, b + 14], [a + 2, b + 24], [a + 12, b + 42]].slice(0, 2 + Math.round(2 * q))); ink(LAMP, 0.9 * q, 1.4); } const R0 = (n) => ramp(q, 0.15 + RND[n][0] * 0.6, 0.3 + RND[n][0] * 0.6); for (let n = 0; n < 22; n++) { const u = n / 21, x0 = lerp(-20, 20, u), x1 = lerp(-96, 96, u), gone = n % 3 === 1 || n > 15 ? R0(n) : 0; at(0, gone * 120 * (n > 15 ? 1 : 0.9), 0, () => { shape([[x0, -h - 58 + Math.abs(u - 0.5) * 8], [lerp(x0, x1, 0.6), -h - 40, x1, -h + 8]]); ink('226,190,120', 1 - gone * 0.55, 4.4); }); } });
      for (let n = 0; n < 34; n++) { const [a, b] = RND[n + 30], x = 130 + a * 210, h = (14 + b * 26) * q; shape([[x, 240], [x + (a - 0.5) * 10, 240 - h * 0.6, x + (b - 0.5) * 22, 240 - h]]); ink(LEAF, 0.9, 1.4); }
      // 没人背的经，一行一行地断掉、淡掉
      for (let r = 0; r < 5; r++) for (let m = 0; m < 9; m++) { const h = -2.5 + m * 0.24, d = 26 + r * 17, f = ramp(q, RND[r * 9 + m][1] * 0.6, RND[r * 9 + m][1] * 0.6 + 0.35); g.beginPath(); g.arc(82, 228 + f * 14, d, h, h + 0.15); ink(GOLD, (1 - f) * (0.7 + 0.3 * Math.sin(now * 3 - r)), 2); } mat(82, 240, 18); mind(82, 230, 7, now, { a: lerp(1, 0.55, q) });
    },
    guard({ s, now }) {
      sky(1); hills(182, 0.9); ground(184); grass(194, 262, 40); moon(74, 52, 1); const nod = ramp(s, 0, 1.8), q = ramp(s, 1.8, 6.4);
      // 牛栏门口看守的人睡着了，栏门开了，牛被人一头头牵走
      for (let n = 0; n < 9; n++) { const x = 24 + n * 19, [a, b] = RND[n]; seg(x + a * 6, 168 + b * 12, x, 216, ORA, 1, 3 + a * 2); } for (const y of [186, 202]) { shape([[14, y + 3], [70, y - 5, 110, y + 1], [150, y + 5, 182, y - 2]]); ink(ORA, 1, 2.4); } at(180, 214, 0, () => { const e = lerp(0, 1, q > 0 ? ramp(q, 0, 0.12) : 0); seg(0, 0, 0, -40, ORA, 1, 3.4); seg(0, -30, lerp(40, 12, e), lerp(-30, -14, e), ORA, 1, 2.2); seg(0, -12, lerp(40, 12, e), lerp(-12, 4, e), ORA, 1, 2.2); });
      mat(112, 244, 28); mind(112, lerp(228, 238, nod), 8, now * 0.4, { a: lerp(1, 0.5, nod) }); if (nod > 0.5) for (let n = 0; n < 3; n++) { const t = mod(now * 0.22 + n / 3, 1); g.beginPath(); g.arc(112, 238, 14 + t * 18, -2.2, -0.9); ink(LAMP, 0.7 * (1 - t), 1.2); } lamp(146, 250, 0.8, now, 1 - nod); if (nod > 0.7) smoke(154, 244, 0.8, now, 0, 26);
      for (let n = 0; n < 3; n++) { const x = lerp(56 + n * 44, 250 + n * 62, ease(q * 1.3 - (2 - n) * 0.15)); ox(x, q > 0.05 ? 236 - n * 3 : 214, 0.72, q < 1 ? now * 5 + n : n); } const rx = lerp(150, 438, ease(q * 1.3)); if (q > 0) { mind(rx, 214, 6.4, now, { red: 1, a: ramp(q, 0, 0.1) }); cord(rx - 6, 214, rx - 26, 222, rx - 40, 206, 1, RED, 1, 1.6); }
    },
    cloth({ s, now }) {
      field(228); const q = ramp(s, 0.4, 5.6); for (const x of [24, 376]) tree(x, 232, 1.9, now, 1); shape([[24, 58], [200, 66, 376, 58]]); ink(PALE, 0.95, 1.6);
      // 一匹干净的白布，上面的污斑一块块渗出来
      const S = (x) => Math.sin(now * 1.1 + x * 0.02) * 4, B = () => { g.beginPath(); g.moveTo(74, 54); g.quadraticCurveTo(200, 66, 326, 54); for (let x = 326; x >= 74; x -= 9) g.lineTo(x + S(x), 212 + Math.sin(x * 0.06 + now * 1.2) * 4); g.closePath(); }; B(); fill('#aebad8'); ink(WHITE, 1, 1.8); g.save(); B(); g.clip(); for (let n = 0; n < 14; n++) { const x = 82 + n * 18; shape([[x, 50], [x + 5, 130, x + S(x), 220]]); ink('94,108,150', 0.45, 3); }
      for (let n = 0; n < 12; n++) { const [a, b, c] = RND[n + 80], r = (12 + c * 15) * ramp(q, (n / 12) * 0.7, (n / 12) * 0.7 + 0.35); if (r > 0.6) { glow(92 + a * 216, 82 + b * 112, r * 1.7, r * 1.4, '70,30,30', 0.7); stain(92 + a * 216, 82 + b * 112, r, 0.95, n); } } g.restore(); for (let n = 0; n < 6; n++) { const t = mod(now * 0.4 + n / 6, 1); ell(110 + n * 36, 214 + t * 26, 1.8, 3); fill(`rgba(150,70,60,${q * (1 - t)})`); }
      mind(200, 240, 6.8, now, { a: 0.9, red: 0.4 * q });
    },
    dark({ s, now }) {
      field(206); const q = ramp(s, 2.4, 6.6), r = lerp(14, 760, q ** 1.5), X = 200, Y = 200;
      hut(82, 218, 84, 84, 1, now); tree(312, 218, 1.4, now, 1); pool(214, 246, 90, 11, 0.5); deer(262, 232, 0.6, 0.5, 1); tree(-90, 216, 1.2, now, 1); hut(500, 218, 90, 90, 1, now, 1); moon(268, 48, 1);
      // 最大的污垢：一整片黑，把什么都盖住；擦开一点，就看见一点
      const cover = ramp(s, 0, 1.6); g.save(); g.beginPath(); g.rect(L, -400, R - L, 1100); g.moveTo(X + r, Y); for (let n = 48; n >= 0; n--) { const t = (n / 48) * TAU, k = r * (1 + 0.07 * Math.sin(t * 5 + now * 0.6)); g.lineTo(X + Math.cos(t) * k * 1.25, Y + Math.sin(t) * k); } g.closePath(); g.fillStyle = `rgba(8,5,10,${0.87 * cover})`; g.fill('evenodd'); g.beginPath(); for (let n = 0; n <= 48; n++) { const t = (n / 48) * TAU, k = r * (1 + 0.07 * Math.sin(t * 5 + now * 0.6)); g.lineTo(X + Math.cos(t) * k * 1.25, Y + Math.sin(t) * k); } ink('176,96,80', 0.9 * cover, 1.8); for (let n = 0; n < 5; n++) { g.beginPath(); for (let i = 0; i <= 60; i++) { const t = (i / 60) * TAU, k = r * 1.12 + 22 + n * 30 + 8 * Math.sin(t * 4 + n + now * 0.4); g.lineTo(X + Math.cos(t) * k * 1.25, Y + Math.sin(t) * k); } ink('120,70,66', 0.4 * cover, 1); } g.restore();
      glow(X, Y, 50 + 110 * q, 40 + 90 * q, GOLD, 0.6 * q); mind(X, Y, lerp(5, 9.6, q), now, { gold: q, a: lerp(0.6, 1, q) });
    },
    crow({ s, now }) {
      field(200); hut(62, 212, 84, 84, 0.8, now); const q = ramp(s, 0.4, 2.6), eat = ramp(s, 3, 6), hop = q < 1 ? Math.abs(Math.sin(q * 12)) * 10 : 0, x = lerp(390, 246, q);
      // 别人放在门口的饭，乌鸦大摇大摆走过来就吃
      mat(174, 248, 40, FOOD); bowl(166, 246, 2.1, lerp(1, 0.1, eat)); const peck = eat > 0 && eat < 1 ? 0.5 + 0.5 * Math.sin(now * 6) : 0;
      at(x, 246 - hop, 0, () => { g.scale(-1.5, 1.5); for (const e of [-3, 6]) { path([[e, -14], [e + 1, -5], [e - 1, 0]]); ink('206,176,140', 1, 1.8); seg(e - 1, 0, e + 5, 0, '206,176,140', 1, 1.6); } at(4, -20, 0.55 * peck, () => { shape([[-34, 6], [-16, -8, 4, -12], [12, -24, 23, -21], [30, -18, 28, -11], [24, -2, 14, 5], [0, 14, -18, 7], [-26, 8, -34, 6]]); g.closePath(); fill('#0a0d18'); ink('150,166,206', 1, 1.5); shape([[27, -18], [38, -15, 44, -11], [36, -10, 28, -11]]); g.closePath(); fill('#2a2a36'); ink('206,176,140', 1, 1.1); shape([[2, -7], [-12, 4, -30, 4]]); ink('150,166,206', 0.9, 1.3); shape([[6, -3], [-6, 6, -20, 6]]); ink('150,166,206', 0.7, 1); mote(22, -16, 1.5, ORA, 1); }); });
      for (let n = 0; n < 9; n++) { const t = mod(now * 0.8 + n / 9, 1), [a] = RND[n]; mote(186 + (a - 0.3) * 60 * t, 232 - Math.sin(Math.PI * t) * 22 + t * 18, 1.7, '246,234,196', eat > 0 && eat < 1 ? 1 - t * 0.5 : 0); } for (let n = 0; n < 8; n++) mote(196 + n * 8, 250 + (n % 3) * 3, 1.6, '246,234,196', eat);
      mind(318, 224, 7.4, now, { red: 1 }); say(318, 224, 0, 0.8, 46, RED, now, 0.5); mind(108, 230, 6, now, { a: 0.9 });
    },
    steep({ s, now }) {
      sky(1); hills(232, 0.7); ground(234); const q = ramp(s, 0.2, 6.6), E = [[40, 240], [66, 226], [92, 224], [104, 202], [134, 196], [146, 172], [178, 166], [188, 140], [218, 134], [228, 108], [262, 100], [272, 74], [R, 70]]; path([...E, [R, 420], [40, 420]]); g.closePath(); fill('#1f2c4d'); path(E); ink(LAMP, 0.95, 1.6); for (let n = 0; n < 50; n++) { const [a, b] = RND[n], x = 80 + a * 500, y0 = x < 272 ? 246 - (x - 40) * 0.72 : 76, y = lerp(y0 + 10, 286, b); path([[x, y], [x + 10, y - 3], [x + 14, y + 7]]); ink(PALE, 0.35, 1); }
      for (const [x, y] of [[84, 222], [126, 196], [170, 166], [210, 134], [252, 100]]) thorns([[x, y], [x + 4, y - 9], [x + 1, y - 18], [x + 7, y - 27], [x + 3, y - 34]], '168,140,104', 0.95, 0.9);
      // 一级一级往上，路上的污泥一点也不沾
      const u = q * 11, i = Math.min(10, Math.floor(u)), f = ease(u - i), x = lerp(E[i][0], E[i + 1][0], f), y = lerp(E[i][1], E[i + 1][1], f) - 11 - Math.abs(Math.sin(Math.PI * f)) * 4; for (let n = 0; n <= i; n++) mote(E[n][0], E[n][1] - 1, 2.4, GOLD, 0.95); glow(x, y, 62, 50, GOLD, 0.4 + 0.2 * q); mind(x, y, 8, now, { gold: 0.6 + 0.4 * q }); glow(340, 40, 130, 70, GOLD, 0.35 * q);
    },
    wrong({ s, now }) {
      field(206); const X = 200, Y = 170, on = (n) => ramp(s, 0.4 + n * 1.5, 1.7 + n * 1.5);
      // 四件事：折了的箭和掉下来的鸟羽；带刺的话；拖过来的别人的包袱；夜里别人家的门
      dim(on(0), () => { at(66, 98, 0.5, () => { seg(-44, 0, 34, 0, '196,140,84', 1, 3); path([[34, -6], [50, 0], [34, 6]]); g.closePath(); fill('#5a688e'); ink(LAMP, 1, 1.2); for (const e of [0, 6, 12]) { seg(-44 + e, 0, -52 + e, -7, LAMP, 1, 1.3); seg(-44 + e, 0, -52 + e, 7, LAMP, 1, 1.3); } }); for (let n = 0; n < 3; n++) at(40 + n * 26, 138 + n * 7 + 4 * Math.sin(now + n), 0.5 + n, () => { shape([[-14, 0], [0, -7, 14, 0], [0, 7, -14, 0]]); g.closePath(); fill('#243257'); ink(LAMP, 1, 1.1); seg(-18, 0, 12, 0, LAMP, 1, 1); }); });
      dim(on(1), () => { for (let n = 0; n < 6; n++) burr(276 + n * 17 + RND[n][0] * 8, 74 + RND[n][1] * 50 + 3 * Math.sin(now + n), 6, 1, now, n); }); const pull = on(2); dim(pull, () => { sack(lerp(20, 82, pull), 244, 1.8); for (let n = 0; n < 3; n++) seg(-6 - n * 14, 246, 4 - n * 14, 246, LAMP, 0.6, 1.4); }); dim(0.3 + 0.7 * on(3), () => { hut(330, 236, 104, 104, 0.85, now); });
      const reach = [[84, 124], [272, 96], [98, 218], [306, 214]]; reach.forEach(([x, y], n) => cord(X, Y, (X + x) / 2, (Y + y) / 2 - 10, x, y, on(n), RED, 1, 2)); flames(X, Y, 9, 12 + 10 * on(3), 1, now); glow(X, Y, 90, 70, RED, 0.4); mind(X, Y, 8.6, now, { red: 1 });
    },
    root({ s, now }) {
      const Y = 150; sky(0.9); hills(Y, 0.8); g.fillStyle = '#231f2c'; g.fillRect(L, Y, R - L, 500); seg(L, Y, R, Y, PALE, 0.9, 1.4); for (let n = 0; n < 70; n++) { const [a, b, c] = RND[n]; ell(L + a * (R - L), Y + 12 + b * 130, 3 + c * 4, 2 + c * 2); ink('150,130,130', 0.35, 0.8); }
      const q = ramp(s, 0.6, 5.4), lean = 0.34 * ramp(s, 4, 6.8), hit = Math.max(0, Math.sin(now * 5)); g.beginPath(); g.moveTo(268, Y); g.quadraticCurveTo(lerp(268, 214, q), lerp(Y, 256, q), lerp(262, 122, q), lerp(Y, 200, q)); g.lineTo(lerp(262, 150, q), Y); g.closePath(); fill('#0a0d18'); ink('176,140,120', 0.9, 1.3);
      // 剖开的地：他站在坑里，一锄一锄挖断的是自己这棵树的根
      at(150, Y + 2, -lean, () => { tree(0, 0, 1.45, now, 1 - 0.6 * ramp(s, 4, 6)); for (let n = 0; n < 9; n++) { const a = lerp(0.35, 2.8, n / 8), len = 62 + RND[n][0] * 36, cut = n < 5 ? ease(q * 1.6 - n * 0.16) : 0, k = lerp(1, 0.3, cut), pts = curve(0, 0, Math.cos(a) * len * 0.5 + 6, Math.sin(a) * len * 0.35 + 12, Math.cos(a) * len, Math.sin(a) * len, 14); path(part(pts, k)); ink(PALE, 1, 4.4 - n * 0.2); path(part(pts, k)); ink('64,52,52', 1, 2.4); } });
      const x = lerp(268, 208, q), y = lerp(Y - 10, 202, q); at(x - 6, y - 4, -0.5 + 0.8 * hit * (q < 1 ? 1 : 0), () => { seg(8, 8, -34, -22, '196,140,84', 1, 3.6); path([[-34, -26], [-46, -12], [-38, -8], [-28, -20]]); g.closePath(); fill('#5a688e'); ink(LAMP, 1, 1.3); }); for (let n = 0; n < 8; n++) { const t = mod(now * 0.9 + n / 8, 1); mote(x - 40 + t * (n - 2) * 9, y - Math.sin(Math.PI * t) * 22, 2.2, '190,150,120', q > 0 && q < 1 ? 1 - t : 0); } mind(x, y, 7.8, now, { red: 1 }); jar(306, Y, 34, 1); at(346, Y - 6, 1.4, () => jar(0, 0, 32, 1)); jar(338, Y, 28, 1); ell(376, Y + 1, 16, 2.4); fill('#7a4a40');
    },
    drag({ s, now }) {
      field(216); const q = ramp(s, 0.4, 6.4), x = lerp(96, 236, q), y = 224; lane(228, 22);
      // 贪心像挣脱了缰绳的牛，拖着他往火里跑
      flame(384, 246, 60, now, 1); flame(362, 246, 44, now, 2); flame(410, 246, 50, now, 3); glow(384, 214, 130, 100, RED, 0.5); const bx = x + 92; ox(bx, 246, 1.05, now * 11); glow(bx, 210, 80, 60, RED, 0.45); for (let n = 0; n < 6; n++) flame(bx - 34 + n * 13, 194 - (n > 3 ? 8 : 0), 12 + (n % 2) * 6, now * 1.4, n); path(curve(x + 6, y, x + 34, y - 4 + Math.sin(now * 9) * 3, bx + 38, 206)); ink('226,206,150', 1, 2.4); for (const e of [0, 9]) { seg(L, 240 + e, x - 8, 240 + e, RUST, 0.7, 2); } for (let n = 0; n < 9; n++) { const t = mod(now * 1.2 + n / 9, 1); ell(x - 10 - t * 46, 242 - t * 14 * RND[n][0], 3 + t * 6, 2 + t * 4); fill(`rgba(190,170,140,${0.4 * (1 - t)})`); } mind(x, y + Math.sin(now * 13) * 2, 7.6, now, { red: 0.3 * q, a: 0.9 });
    },
    alms({ s, now, p }) {
      const c = p.cut, up = p.upset * (c > 0 ? 1 : ramp(s, 1.8, 5)); field(204); hut(66, 218, 92, 92, 0.9, now); if (c > 0.02) moon(330, 48, c);
      // 一户人家在分饭：别人的碗满满的，他只看着别人的碗
      [[146, 236], [186, 246], [226, 238]].forEach(([x, y], n) => { const f = c > 0 ? 1 : ramp(s, 0.2 + n * 0.5, 1.2 + n * 0.5); mind(x - 6, y - 24, 6.4, now + n, { gold: 0.7 }); bowl(x + 6, y + 10, 1.05, f); }); mind(104, 226, 7, now, { gold: 0.9 });
      const X = 322, Y = 226; mat(X, 242, 24); bowl(X + 36, 250, 1.15, 0.7); const u = up * (1 - c); if (u > 0.02) { flames(X, Y, 8, 16 * u, u, now); for (const [x, y] of [[148, 240], [188, 250], [228, 242]]) { cord(X - 10, Y, (X + x) / 2, 176, x, y, 1, RED, 0.8 * u, 1.3); } }
      // 连根拔出来的那一丛红根，丢在一边枯了
      if (c > 0.02) { at(lerp(X, 274, c), lerp(Y, 250, c ** 2) - Math.sin(Math.PI * c) * 40, -0.5 * c, () => { for (let n = 0; n < 7; n++) { const a = 0.4 + n * 0.38, w = Math.sin(n * 3) * 5; shape([[0, -8], [Math.cos(a) * 12 + w, Math.sin(a) * 8, Math.cos(a) * 24, Math.sin(a) * 14]]); ink(RUST, 1, 2); } seg(0, -8, -2, -20, RUST, 1, 3); }); glow(X, Y, 110, 80, GOLD, 0.6 * c); for (let n = 0; n < 3; n++) { const t = mod(now * 0.12 + n / 3, 1); ring(X, Y, 16 + t * 60, GOLD, 0.65 * Math.sin(Math.PI * t) * c, 1.1); } } mind(X, Y, 8.4, now, { red: u, gold: c });
    },
    tongs({ s, now }) {
      field(228, { clear: 0.7 }); const q = ramp(s, 0.6, 3.6), X = 200, sh = q > 0.95 ? Math.sin(now * 11) * 1.3 : 0; glow(X, 236, 200, 90, RED, 0.5); for (let n = 0; n < 17; n++) flame(40 + n * 20, 250, 34 + 26 * RND[n][0] + 14 * q, now, n); 
      // 铁匠的大钳子把他夹住，越夹越紧，下面是火
      const gap = lerp(58, 11, q); for (const e of [-1, 1]) { const J = () => { shape([[X + e * 4, 44], [X + e * (gap + 40), 66, X + e * (gap + 24), 108], [X + e * (gap + 8), 128, X + e * gap, 146]]); }; J(); ink(LAMP, 1, 11); J(); ink('70,82,116', 1, 7.6); shape([[X - e * 4, 44], [X - e * 12, 14, X - e * lerp(56, 22, q), -34]]); ink(LAMP, 1, 9); shape([[X - e * 4, 44], [X - e * 12, 14, X - e * lerp(56, 22, q), -34]]); ink('70,82,116', 1, 5.8); } for (const e of [-1, 1]) at(X + e * gap, 144, 0, () => { g.beginPath(); g.roundRect(e > 0 ? -2 : -9, -15, 11, 30, 3); fill('#46527a'); ink(LAMP, 1, 1.6); }); ell(X, 42, 9, 9); fill('#8f9fc8'); ink(WHITE, 1, 1.6);
      mind(X + sh, 142, lerp(9, 6, q), now, { red: 0.85 * q }); for (let n = 0; n < 8; n++) { const t = (n / 8) * TAU; seg(X + Math.cos(t) * 13, 142 + Math.sin(t) * 13, X + Math.cos(t) * 21, 142 + Math.sin(t) * 21, RED, q * (0.5 + 0.5 * Math.abs(Math.sin(now * 6 + n))), 1.5); }
    },
    flood({ s, now }) {
      sky(0.7); hills(120, 0.8); flood(126, now, 2.2); const q = ramp(s, 0.2, 6.8), X = lerp(96, 214, q), Y = 192 + 5 * Math.sin(now * 1.6); for (let n = 0; n < 12; n++) { const [a, b] = RND[n + 14], x = L + mod(a * 1240 + now * 80, R - L), y = 142 + b * 110; mind(x, y + 4 * Math.sin(now * 2 + n), 4, now, { a: 0.65 }); }
      // 一张网罩在水里的人身上，大水拖着网往下游去
      const sag = (u, v) => [X - 120 + u * 170 + v * 22, Y - 54 + v * 104 - Math.sin(Math.PI * u) * 20 + 5 * Math.sin(now * 2 + u * 6 + v * 3)]; for (let r = 0; r <= 9; r++) for (let c = 0; c <= 14; c++) { if ((r + c) % 2) continue; for (const e of [-1, 1]) if (c + e >= 0 && c + e <= 14 && r < 9) { const [x0, y0] = sag(c / 14, r / 9), [x1, y1] = sag((c + e) / 14, (r + 1) / 9); seg(x0, y0, x1, y1, '226,206,150', 0.9, 1.3); } } path(Array.from({ length: 15 }, (_, i) => sag(i / 14, 0))); ink('226,206,150', 1, 2.2); path(Array.from({ length: 15 }, (_, i) => sag(i / 14, 1))); ink('226,206,150', 1, 2.2);
      light(X - 20, Y, lerp(8.4, 6, q), LAMP, 0.95); for (let n = 0; n < 26; n++) { const [a, b, c] = RND[n + 140], x = L + mod(a * 1300 + now * (150 + b * 60), R - L), y = 136 + c * 120; path([[x, y], [x + 16, y - 3], [x + 34, y]]); ink(WHITE, 0.55, 1.3); }
    },
    chaff({ s, now }) {
      field(224); const q = ramp(s, 0, 6), toss = Math.sin(now * 3) * (s < 7 ? 1 : 0.3), X = 128, Y = 178; gust(now, 0.5, 40, 190);
      // 拿簸箕把别人的错扬得满天都是
      at(X, Y - 8 * toss, -0.12 * toss, () => { shape([[-62, 2], [-50, 34, 0, 36], [50, 34, 66, -2], [0, 14, -62, 2]]); g.closePath(); fill('#5a4a30'); ink('236,206,150', 1, 1.8); for (let n = -5; n <= 5; n++) seg(n * 10, 10, n * 8.4, 33, '236,206,150', 0.55, 1); for (const y of [18, 26]) { shape([[-52, y - 6], [0, y + 6, 54, y - 8]]); ink('236,206,150', 0.5, 1); } for (let n = 0; n < 26; n++) { const [a, b] = RND[n]; ell(-44 + a * 92, 6 - b * 9 + Math.abs(a - 0.5) * 6, 3.4, 1.8, n); fill('#d9c37e'); } });
      for (let n = 0; n < 130; n++) { const [a, b, c] = RND[n + 60], t = mod(now * 0.32 + a, 1); if (a > q * 1.2) continue; at(X + (b - 0.5) * 80 + t * (200 + c * 320), Y - 8 - Math.sin(Math.PI * Math.min(1, t * 1.25)) * (60 + b * 70) + t * 50, now * 3 + n, () => { ell(0, 0, 4.4, 1.7); fill(`rgba(236,214,150,${1 - t * 0.6})`); }); }
      mind(X, 234, 8, now, { red: 0.7 }); [[262, 238], [306, 230], [350, 240]].forEach(([x, y], n) => { mind(x, y, 5.8, now + n, { a: 0.85 }); for (let m = 0; m < 5; m++) at(x - 12 + m * 6, y + 9 - (m % 2) * 18 * q, m, () => { ell(0, 0, 4, 1.6); fill(`rgba(236,214,150,${q})`); }); });
    },
    dice({ s, now }) {
      field(206, { tufts: 20 }); const hide = ramp(s, 2.6, 4.8), roll = ramp(s, 0, 1.6); lamp(58, 250, 1.4, now, 1);
      // 地上画的棋盘；长条的骰子，掷坏了的那一把，偷偷压到衣角底下
      path([[116, 222], [316, 222], [360, 266], [76, 266]]); g.closePath(); fill('#33282e'); ink(ORA, 0.95, 1.5); for (let n = 1; n < 8; n++) seg(lerp(116, 316, n / 8), 222, lerp(76, 360, n / 8), 266, ORA, 0.55, 1); for (const v of [0.28, 0.6]) seg(lerp(116, 76, v), 222 + 44 * v, lerp(316, 360, v), 222 + 44 * v, ORA, 0.55, 1);
      const stick = (x, y, r, m, k = 1.6) => at(x, y, r, () => { g.scale(k, k); g.beginPath(); g.roundRect(-20, -5, 40, 10, 2); fill('#d8cfb4'); ink('255,244,214', 1, 1); for (let n = 0; n < m; n++) { ring((n - (m - 1) / 2) * 9, 0, 2.6, '90,50,40', 1, 1); mote((n - (m - 1) / 2) * 9, 0, 0.9, '90,50,40', 1); } });
      stick(lerp(90, 164, roll), lerp(150, 236, roll), roll * 6.4, 4); const bx = lerp(lerp(120, 236, roll), 296, hide), by = lerp(lerp(120, 240, roll), 186, hide) - Math.sin(Math.PI * hide) * 30; stick(bx, by, roll * 6 + 0.25, 1); const X = 300, Y = 146; flames(X, Y, 8, 8, 0.8, now); mind(X, Y, 8.4, now, { red: 0.9 });
      shape([[250, 194], [262, 164, 292, 162], [318, 154, 334, 170], [362, 178, 378, 206], [352, 214, 330, 206], [308, 216, 288, 206], [262, 214, 238, 206], [240, 198, 250, 194]]); g.closePath(); dim(0.35 + 0.6 * hide, () => { fill('#6a3440'); ink('244,180,150', 1, 1.6); }); for (const [x, d] of [[284, -22], [306, -6], [330, 18]]) { shape([[x, 168], [x + d * 0.3, 188, x + d, 204]]); ink('244,180,150', 0.3 + 0.5 * hide, 1.2); } glow(bx, by, 34, 22, RED, 0.5 * hide); mind(118, 176, 7.4, now); say(118, 176, 0, 0.6 * (1 - hide), 40, LAMP, now, 0.4); mind(196, 164, 6.6, now + 1);
    },
    heap({ s, now }) {
      field(210); const q = ramp(s, 0.3, 6.4), X = 288, Y = 216;
      // 他的眼睛一直盯着别人；自己背后的那一堆越长越高，把远处的光挡住了
      glow(376, 84, 80, 70, GOLD, 0.7); D.buddha(376, 84, now, 0.9, 1); for (let n = 0; n < 60; n++) { const [a, b] = RND[n + 20], k = ramp(q, (n / 60) * 0.85, (n / 60) * 0.85 + 0.12), row = [0, 11, 21, 30, 38, 45, 51, 56].filter((v) => v <= n).length - 1, w = 11 - row - (row > 5 ? 1 : 0), x = X + 62 + (n - [0, 11, 21, 30, 38, 45, 51, 56][row] - (w - 1) / 2) * 17 + (a - 0.5) * 12, y = 252 - row * 17 - b * 8 - (1 - k) * 26; if (k > 0) stain(x, y, 13 * k, 1, n); }
      mind(X - 66, Y + 10, 8, now, { red: 0.8 }); [[46, 226, 0], [96, 240, 1], [140, 224, 2]].forEach(([x, y, n]) => { mind(x, y, 6.6, now + n, { gold: 0.3 }); stain(x + 9, y - 6, 3.6, 0.95, n); cord(X - 76, Y + 8, (X - 76 + x) / 2, 178 - n * 12, x + 10, y - 7, 0.4 + 0.6 * Math.abs(Math.sin(now * 0.5 + n)), RED, 0.85, 1.4); });
    },
    air({ s, now }) {
      sky(1); hills(232, 0.8); ground(234); const q = ramp(s, 0, 7);
      // 鸟飞过去，天上什么印子也没有；地上的人念头越扯越乱
      for (const [x, y, k, n] of [[0, 0, 2.1, 0], [-54, 26, 1.6, 1], [-48, -24, 1.5, 2], [-104, 44, 1.4, 3], [-100, -34, 1.3, 4]]) bird(lerp(120, 330, q) + x, lerp(112, 70, q) + y, k, now + n * 0.4, 1);
      for (let n = 0; n < 7; n++) { const x = [30, 92, 150, 330, 378, -80, 480][n], y = 246 - (n % 2) * 8; for (let m = 0; m < 3; m++) { const pts = []; for (let i = 0; i <= 50; i++) { const u = (i / 50) * lerp(0.3, 1, q), a = u * (9 + m * 3) + n + m * 2; pts.push([x + Math.cos(a) * (4 + 20 * u) + Math.sin(now * 0.7 + m) * 2, y - 10 - 34 * u + Math.sin(a * 1.3) * 11]); } path(pts); ink(RED, 0.75, 1.2); } mind(x, y, 5.6, now + n, { red: 0.35 }); } glow(240, 224, 90, 70, GOLD, 0.5); buddha(240, 226, now, 1.05);
    },
    firm({ s, now }) {
      sky(1); hills(166, 0.8); ground(168); const q = ramp(s, 0.4, 7);
      // 屋子塌了、树枯了、水流走了，月亮也缺了；中间那一点光一直没有动
      { const mx = 70, my = 50; moon(mx, my, 1); g.save(); g.beginPath(); g.arc(mx, my, 18.6, 0, TAU); g.clip(); ell(mx + lerp(-40, -9, q), my, 18.8, 18.8); fill('#2a2a34'); g.restore(); }
      dim(1 - ramp(q, 0.5, 0.8), () => hut(76, 214, 104, 104, 1 - q, now)); const f = ramp(q, 0.5, 0.85); dim(f, () => { for (const [x, r] of [[40, 0.2], [70, -0.3], [100, 0.1], [84, 0.5]]) at(x, 208, r, () => { path([[-32, -3], [-10, -5], [14, -3], [31, -5], [30, 3], [4, 2], [-30, 4]]); g.closePath(); fill('#4a332a'); ink(ORA, 0.95, 1.1); }); for (let n = 0; n < 34; n++) { const [a, b, c] = RND[n + 200], x = 26 + a * 104, y = 214 - b * 16 * (1 - Math.abs(a - 0.5)); seg(x, y, x + 16 * Math.cos(c * 3), y - 8 * Math.sin(c * 3), '226,190,120', 0.9, 1.5); } });
      dim(1 - ramp(q, 0.3, 0.7), () => tree(332, 214, 1.5, now, 1)); dim(ramp(q, 0.3, 0.7), () => { for (const pts of [[[322, 214], [328, 160], [330, 112]], [[329, 160], [304, 130], [292, 104]], [[330, 146], [352, 122], [370, 108]], [[330, 126], [318, 96]]]) { path(pts); ink(PALE, 1, 5); path(pts); ink('44,48,66', 1, 2.8); } }); for (let n = 0; n < 14; n++) { const t = mod(now * 0.14 + RND[n][0], 1); at(300 + RND[n][1] * 70, 110 + t * 110, now + n, () => { ell(0, 0, 5, 2.2); fill(`rgba(190,140,80,${ramp(q, 0.2, 0.6)})`); }); }
      g.fillStyle = '#1d3660'; g.fillRect(L, 236, R - L, 300); seg(L, 236, R, 236, LAMP, 0.8, 1.2); for (let n = 0; n < 50; n++) { const [a, b] = RND[n + 30], x = L + mod(a * 1300 + now * 60, R - L); seg(x, 242 + b * 40, x + 28, 242 + b * 40, LAMP, 0.5, 1.1); }
      const X = 204, Y = 178; ell(X, 210, 44, 9); fill('#33426b'); ink(GOLD, 1, 1.5); glow(X, Y, 150, 120, GOLD, 0.35 + 0.25 * q); buddha(X, Y, 0, 1.7);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
