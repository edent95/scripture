// 《约翰二书》的画面：写给夫人和她儿女的信、老泉水、拿着假灯的人、漏了的粮瓮、关着的门、放下笔动身。
// 光色照《约翰一书》：写信的人 珊瑚杏 WRITER；夫人 淡粉 '244,178,200'，她的儿女 蓝白、比别人小；姐妹 淡绿 '150,214,190'。
// 迷惑人的 灰里带暗红。布景用 1john-1.js 的 johnKit 和 1peter-1.js 的 peterKit。《约翰三书》接着用 yard。
import { L, LAMP, PALE, R, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { WRITER } from './1john-1.js';
import { CLAY, EVIL, GREY, LEAF, RND, STONE, WARM, WOOD, peterKit } from './1peter-1.js';
import { stoneKit } from './1peter-2.js';

const LADY = '244,178,200', SISTER = '150,214,190';
export const BEATS = [
  { at: '写信给蒙拣选的夫人', set: 'write', dur: 7.5, p: {} },
  { at: '那真理住在我们里面', set: 'inside', dur: 7.5, p: {} },
  { at: '有人在真理里行走', set: 'path', dur: 7.5, p: {} },
  { at: '不是新命令', set: 'spring', dur: 8, p: {} },
  { at: '照着他的命令行走', set: 'carry', dur: 7.5, p: {} },
  { at: '迷惑人的已经出来', set: 'false', dur: 8, p: {} },
  { at: '不要失掉我们辛苦做成的', set: 'grain', dur: 8, p: {} },
  { at: '越过基督的教导', set: 'beyond', dur: 8, p: {} },
  { at: '不要接他进家里', set: 'door', dur: 8, p: {} },
  { at: '当面同你们说', set: 'come', dur: 8, p: {} },
  { at: '姐妹的儿女向你问安', set: 'sister', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));

/** 剖开来看的泥墙屋子，左边一扇门；《约翰三书》也用。地板在 y，屋子占 x0–x0+w；open 门开多少 */
export const yard = (K, P) => (x0, y, w, h, open, lit = 1) => {
  const { ell, fill, ink, seg } = K, { box, haze, quad } = P;
  box(x0 - 8, y - h - 12, w + 16, h + 14, '#6a5648', CLAY, 0.95, 1.5); box(x0 + 8, y - h, w - 8, h, '#2a2434'); for (let n = 0; n < w / 16; n++) { ell(x0 + 2 + n * 16, y - h - 6, 3.4, 3.4); fill('#8a6a4a'); ink(WOOD, 1, 0.9); } haze(x0 + w * 0.55, y - h * 0.45, w * 0.6, h * 0.7, 0.9 * lit, '255,200,120');
  box(x0 - 8, y - 70, 16, 70, open > 0.02 ? `rgba(255,214,140,${0.25 + 0.6 * open})` : '#3a2a20'); quad([[x0 - 8, y - 70], [x0 - 10 - 26 * open, y - 66], [x0 - 10 - 26 * open, y + 6 * open], [x0 - 8, y]], '#5a4230', WOOD, 1, 1.5); if (open < 0.05) for (const q of [0.25, 0.75]) seg(x0 - 9, y - 70 * q, x0 + 8, y - 70 * q, WOOD, 1, 2);
};

/** 平铺在矮桌上的一张信纸，y 是桌面；k 写了多少 */
export const flat = (K, P) => (x, y, w, k) => { const { fill, g, ink, seg } = K; P.shape([[x - w * 0.42, y - 13], [x + w * 0.5, y - 13], [x + w * 0.42, y - 1], [x - w * 0.54, y - 1]]); g.closePath(); fill('#c9b488'); ink('250,232,190', 1, 1.2); for (let r = 0; r < 4; r++) { const q = cl(k * 4 - r); if (q > 0) for (let m = 0; m < 6; m++) if (q > m / 6) seg(x + w * 0.4 - r * 1.6 - m * w * 0.14, y - 11 + r * 2.7, x + w * 0.31 - r * 1.6 - m * w * 0.14, y - 11 + r * 2.7, '92,70,46', 0.9, 1.1); } };

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, light, path, seg, sky } = K, P = peterKit(K), { block } = stoneKit(K), hut = yard(K, P), page = flat(K, P);
  const { bowl, box, bramble, core, dark, day, fade, far, god, ground, hamlet, haze, house, jesus, lamp, land, loaf, mat, olive, one, pen, prints, road, rock, rolled, room, shape, staff, tufts, village, walk, words } = P;
  const kid = (x, y, now, k = 1, r = 6.5) => { one(x, y, LAMP, r, 0.5 + 0.5 * k, now + x); core(x, y, r, k); };
  return {
    write({ s, now }) {
      const H = 206, v = ramp(s, 3, 6.6); sky(0.9); far(H - 12, 0.7); ground(H - 8); hut(252, H, 134, 92, 0, 0.4 + 0.6 * v);
      // 左边他在灯下写；写好的话越过山，落到右边那间屋子，一位母亲和几个孩子都亮了
      lamp(40, 168, now, 1, 1.2); seg(40, 175, 40, 224, WOOD, 1, 4); box(66, 218, 84, 7, '#5a4230', WOOD, 1, 1.2); for (const x of [76, 140]) seg(x, 225, x, 246, WOOD, 1, 4); const k = cl(s / 3.6); page(108, 219, 66, k); pen(90 + ((k * 5) % 1) * 36, 207 + k * 8, 0.5); one(62, 196, WRITER, 11, 1, now); words(118, 184, 306, 170, ramp(s, 2.4, 4), now, WARM, { n: 16, bend: -86, r: 2.7 }); mat(322, H - 3, 46); one(306, 184, LADY, 9.5, 0.55 + 0.45 * v, now); core(306, 184, 9.5, v); [[332, 192], [350, 188], [368, 194]].forEach(([a, b]) => kid(a, b, now, v));
    },
    inside({ s, now }) {
      room(now, { FY: 196 }); const v = ramp(s, 0.8, 6); god(200, 40, 210, now, 0.5 + 0.5 * ramp(s, 0, 2)); mat(200, 262, 150);
      // 金光分成一粒粒，落进每个人里面，就留在里面不走了
      [[82, 236, WRITER, 11], [140, 246, LADY, 9.5], [186, 238, LAMP, 7], [224, 250, LAMP, 7], [264, 238, LAMP, 7], [312, 246, SISTER, 9]].forEach(([a, b, c, r], n) => { const q = ramp(s, 0.6 + n * 0.5, 2.8 + n * 0.5), x = lerp(200, a, ease(q)), y = lerp(50, b, q * q); one(a, b, c, r, 0.55 + 0.45 * ramp(q, 0.9, 1), now + n); if (q > 0 && q < 1) { haze(x, y, 26, 24, 1); light(x, y, 4, WARM, 1); } core(a, b, r, ramp(q, 0.92, 1)); haze(a, b, 40 * ramp(q, 0.9, 1) + 1, 34 * ramp(q, 0.9, 1) + 1, 0.8 * v); });
    },
    path({ s, now }) {
      const T = (t) => [lerp(-30, 340, t), 246 - 62 * ease(t) + Math.sin(t * 7) * 8], k = cl((s + 0.5) / 7.4); land(178, 0.8); god(362, 70, 190, now, 0.6 + 0.4 * k); road(T, 26, 13); tufts(190, 80, now, 70); olive(60, 200, 1.1, now); olive(250, 188, 0.7, now);
      // 几个孩子排成一串，沿着亮的路稳稳往前走；他在路边看着，高兴得亮起来
      for (let n = 0; n < 4; n++) { const [x, y] = T(cl(k * 0.95 - n * 0.09)); kid(x, y - 9 - Math.abs(Math.sin(now * 3 + n)) * 2, now, 0.6 + 0.4 * k, 7.5); } prints((t) => { const [x, y] = T(t * k * 0.95); return [x, y + 3]; }, 1, WARM, 1, 0.04); const j = ramp(s, 2.4, 4.4); haze(150, 254, 70 * j + 1, 44 * j + 1, 1.1 * j); one(150, 256 - 8 * j * Math.abs(Math.sin(now * 2.4)), WRITER, 11, 0.7 + 0.3 * j, now);
    },
    spring({ s, now }) {
      const H = 180, v = ramp(s, 0.6, 3), w = ramp(s, 2.6, 6.8); land(H, 0.85); path([[L, 178], [-40, 150], [10, 156], [50, 116], [104, 122], [128, 158], [150, 166], [158, 206], [140, 232], [L, 240]]); g.closePath(); fill('#26305a'); ink(STONE, 0.95, 1.5); for (const [a, b, c, d] of [[54, 130, 40, 190], [98, 134, 108, 176], [16, 168, 6, 210]]) seg(a, b, c, d, PALE, 0.4, 1.1); path([[114, 200], [112, 180], [120, 164], [128, 148], [134, 168], [146, 180], [148, 200]]); g.closePath(); fill('#080c1a'); ink(STONE, 0.9, 1.2);
      // 石头里流出来的老泉水，一直就在那里；他们舀了，一个递给一个
      shape([[122, 184], [132, 206, 160, 226], [230, 262, 420, 258], [420, 276], [220, 280, 146, 238], [116, 214, 112, 186]]); g.closePath(); fill(`rgba(96,150,220,${0.55 + 0.4 * v})`); for (let n = 0; n < 16; n++) { const q = (now * 0.3 + n / 16) % 1, x = lerp(122, 400, q * q), y = 190 + 74 * (1 - (1 - q) ** 2.4); ell(x, y, 5, 1.3, 0.3); fill(`rgba(236,244,255,${0.9 * Math.sin(Math.PI * q)})`); } const Q = [[186, 220, WRITER, 10], [236, 230, LADY, 9.5], [284, 224, LAMP, 7.5], [328, 232, LAMP, 7.5], [366, 224, SISTER, 9]]; Q.forEach(([a, b, c, r], n) => { const h = cl(w * 4.4 - n + 0.6); one(a, b, c, r, 0.55 + 0.45 * h, now + n); core(a, b, r, h); }); const p = Math.min(3.999, w * 4), i = Math.floor(p), q = ease(p - i), x = lerp(Q[i][0], Q[i + 1][0], q), y = lerp(Q[i][1], Q[i + 1][1], q) - 18 - Math.sin(Math.PI * q) * 10; bowl(x, y + 10, 1.25, 1, CLAY); ell(x, y - 4, 13, 3); fill('#8fb4e0');
    },
    carry({ s, now }) {
      const H = 184, k = ramp(s, 0.2, 5.6), v = ramp(s, 4, 7); land(H, 0.85); god(320, 40, 180, now, 0.8); house(330, 196, 1, now); road((t) => [lerp(-60, 330, t), 246 - t * 26], 34, 22); const x = lerp(56, 262, k), y = 238 - 14 * k;
      // 爱不只是说：几个人把走不动的那个扶着，水和饼也替他提着，一起走到家
      haze(x, y, 90, 56, 0.5 + 0.7 * v); one(x, y, LAMP, 8, 0.35 + 0.65 * v, now); core(x, y, 8, v); for (const [d, e, c, r] of [[-24, -2, LADY, 9.5], [24, -4, WRITER, 10], [-46, 6, LAMP, 7]]) { one(x + d, y + e - Math.abs(Math.sin(now * 2.6 + d)) * 2, c, r, 1, now + d); if (c === LAMP) core(x + d, y + e, r, 1); } jar(x + 42, y + 16, 24, 1); loaf(x - 60, y + 14, 9); prints((t) => [lerp(-40, x - 40, t), lerp(262, y + 14, t)], 1, WARM, 1, 0.045);
    },
    false({ s, now }) {
      const H = 176, k = cl((s - 0.4) / 6.8), v = ramp(s, 2, 6.4); land(H, 0.6); hamlet(70, 188, 1, now, 0.8); jesus(110, 150, now, 0.9 - 0.4 * v, 7); road((t) => [lerp(60, 300, t), 214 + t * 34], 18, 34);
      // 几个人提着暗红的灯出来，到处走；有人跟着去了，前头是陡坡和雾
      path([[312, 238], [300, 250], [316, 262], [308, 280], [320, 500], [R, 500], [R, 226], [560, 220], [430, 232], [372, 226], [340, 234]]); g.closePath(); fill('#05060d'); path([[R, 226], [560, 220], [430, 232], [372, 226], [340, 234], [312, 238], [300, 250], [316, 262], [308, 280], [320, 500]]); ink(STONE, 0.9, 1.5); for (let n = 0; n < 14; n++) { const [u, w] = RND[n + 77]; haze(330 + u * 110, 232 + w * 40, 60, 24, 0.9 * v, '110,96,120'); } for (let n = 0; n < 3; n++) { const q = cl(k * 1.15 - n * 0.16), x = lerp(100, 276, ease(q)) + (n === 1 ? -4 : 0), y = 216 + (x - 80) * 0.12 + n * 9; one(x, y, GREY, 9, 0.9, now + n); haze(x, y, 34, 28, 0.9, EVIL); lamp(x + 18, y - 2, now + n, 0.9, 0.8); haze(x + 18, y - 8, 34, 28, 0.9, EVIL); } [[60, 230], [40, 246], [84, 252]].forEach(([a, b], n) => { const q = n ? ease(cl(k * 1.1 - 0.2 * n)) : 0, x = lerp(a, 226 - n * 34, q), y = lerp(b, 254, q); one(x, y, LAMP, 8, 1 - 0.6 * q, now + n); core(x, y, 8, 1 - q); if (q > 0) prints((t) => [lerp(a, x, t), lerp(b, y, t) + 9], 1, GREY, 0.8, 0.08); });
    },
    grain({ s, now }) {
      room(now, { FY: 200 }); const fix = ramp(s, 2.8, 4), v = ramp(s, 4, 7.2), low = lerp(lerp(150, 190, ramp(s, 0, 2.8)), 128, v); lamp(48, 142, now, 1, 1.1); box(30, 149, 38, 5, '#5a4230', WOOD, 1, 1);
      // 一口大粮瓮，底下破了洞，辛苦收的麦子一直漏；补好了，再添，就满到口上
      const J = () => { shape([[160, 118], [150, 124, 158, 134], [128, 160, 138, 210], [146, 246, 176, 252], [224, 252], [254, 246, 262, 210], [272, 160, 242, 134], [250, 124, 240, 118]]); g.closePath(); }; J(); fill('#4a3428'); g.save(); J(); g.clip(); g.fillStyle = '#c89a48'; g.fillRect(120, low, 160, 200); for (let n = 0; n < 130; n++) { const [u, w] = RND[n], x = 126 + u * 148, y = low + 2 + w * 116; ell(x, y, 2.6, 1.5, u * 3); ink('250,222,160', 0.7, 0.7); } g.restore(); J(); ink(CLAY, 1, 2.4); if (fix < 1) { shape([[246, 226], [252, 218, 260, 224], [258, 236, 248, 238], [242, 232, 246, 226]]); g.closePath(); fill('#0a0c16'); } for (let n = 0; n < 34; n++) { const [u, w] = RND[n + 60], q = (now * 0.9 + u) % 1; ell(254 + q * 20 + w * 5, lerp(232, 262, q * q), 2.4, 1.5); fill(`rgba(240,206,130,${1 - fix})`); ell(272 + w * 46 * Math.sqrt(u), 264 - u * 8 * ramp(s, 0, 2.6), 2.6, 1.5); fill('rgba(240,206,130,0.95)'); } fade(fix, () => { shape([[240, 224], [250, 212, 264, 220], [266, 236, 254, 242], [240, 238, 240, 224]]); g.closePath(); fill('#7a5a44'); ink(CLAY, 1, 1.3); }); if (v > 0 && v < 1) for (let n = 0; n < 16; n++) { const q = (now * 1.1 + n / 16) % 1; ell(200 + Math.sin(n * 3) * 7, lerp(70, low, q * q), 2.6, 1.8); fill('rgba(250,222,150,0.95)'); } haze(200, 130, 110 * v + 1, 60 * v + 1, v);
      one(lerp(330, 288, fix * (1 - v)), 226, WRITER, 10.5, 1, now); [[70, 236], [98, 248], [352, 246]].forEach(([a, b]) => kid(a, b, now, v, 8));
    },
    beyond({ s, now }) {
      const H = 184, k = ramp(s, 1.2, 6.6); land(H, 0.5); g.fillStyle = 'rgba(3,5,14,0.55)'; g.fillRect(L, -400, R - L, 1200); god(110, 60, 230, now, 1); jesus(110, 178, now, 1, 11); { const q = g.createRadialGradient(110, 230, 0, 110, 230, 150); q.addColorStop(0, 'rgba(255,214,140,0.5)'); q.addColorStop(1, 'rgba(255,214,140,0)'); g.save(); g.translate(0, 230); g.scale(1, 0.36); g.translate(0, -230); g.fillStyle = q; g.fillRect(-60, 60, 340, 340); g.restore(); }
      // 留在光里的，抬头看得见父，身边就是子；自己跑到前头去的那个，四周只剩黑
      [[66, 226], [92, 244], [130, 246], [154, 226]].forEach(([a, b]) => kid(a, b, now, 0.7 + 0.3 * k, 8.5)); const x = lerp(172, 366, k), y = 236 + 6 * k; prints((t) => [lerp(172, x, t), y + 10], 1, LAMP, 1.3, 0.055); one(x, y, LAMP, 8.5, 1 - 0.62 * k, now); core(x, y, 8.5, 0.7 * (1 - k)); { const q = g.createLinearGradient(230, 0, 330, 0); q.addColorStop(0, 'rgba(2,2,8,0)'); q.addColorStop(1, `rgba(2,2,8,${0.5 * k})`); g.fillStyle = q; g.fillRect(230, -400, 700, 1200); } for (const [a, b] of [[66, 218], [92, 236], [130, 238], [154, 218]]) words(110, 188, a, b, k, now + a, WARM, { n: 5, bend: -8, r: 2 });
    },
    door({ s, now }) {
      const H = 210, k = ramp(s, 0, 2.4), c = ramp(s, 2.2, 3.8), b = ramp(s, 4.4, 7.4); sky(0.6); far(H - 12, 0.5); ground(H - 8); hut(188, H, 196, 104, 0.7 * (1 - c), 1); lamp(356, 146, now, 1, 1); mat(290, H - 3, 66); one(lerp(236, 214, k), 190, LADY, 9.5, 1, now); core(lerp(236, 214, k), 190, 9.5, 1); [[270, 196], [298, 190], [326, 196]].forEach(([a, d]) => kid(a, d, now, 1, 7.5));
      // 来的人提着暗红的灯，瓮里装的是黑水；门关上了，他转身走开，屋里的光没有变
      const x = lerp(20, 140, k) - 84 * b, y = 238 - 8 * k; prints((t) => [lerp(-40, lerp(20, 140, k), t), 254 - t * 8], 1, GREY, 1, 0.07); one(x, y, GREY, 9.5, 0.95, now); haze(x, y, 44, 34, 1, EVIL); lamp(x - 22, y, now, 0.9, 0.9); jar(x + 18, y + 14, 26, 1); ell(x + 18, y - 11, 5, 1.6); fill('#0a0610'); words(x + 8, y - 6, 176, 200, 1 - c, now, EVIL, { n: 6, bend: -26, r: 2.2 });
    },
    come({ s, now }) {
      const H = 208, k = ramp(s, 1.4, 4.8), v = ramp(s, 4.8, 7); sky(0.9); far(H - 12, 0.7); ground(H - 8); hut(250, H, 140, 96, ramp(s, 4, 5), 0.5 + 0.5 * v);
      // 写到一半的信和笔留在桌上，他起身走远路，走到门口，进去坐在他们中间
      box(16, 214, 80, 7, '#5a4230', WOOD, 1, 1.2); for (const x of [26, 86]) seg(x, 221, x, 242, WOOD, 1, 4); page(52, 215, 50, 0.4); seg(78, 212, 94, 209, WARM, 1, 2); road((t) => [lerp(96, 246, t), 250 - t * 34], 16, 16); const x = lerp(lerp(76, 236, k), 292, v), y = lerp(lerp(206, 216, Math.min(1, k * 3)), 188, v); prints((t) => [lerp(90, Math.min(x, 240), t), lerp(254, 222, t)], cl(k * 1.2), WRITER, 1, 0.07); one(x, y, WRITER, 11, 1, now); if (v < 0.4) staff(x + 14, y + 14, 38); one(322, 184, LADY, 9.5, 0.5 + 0.5 * v, now); core(322, 184, 9.5, v); [[346, 192], [364, 184], [376, 196]].forEach(([a, b], n) => kid(a, b - 6 * v * Math.abs(Math.sin(now * 2.6 + n)), now, v)); words(300, 182, 340, 184, v, now, WARM, { n: 7, bend: -26, r: 2.2 }); haze(320, 180, 100 * v + 1, 60 * v + 1, v);
    },
    sister({ s, now }) {
      const H = 188, v = ramp(s, 1, 4.6), w = ramp(s, 4, 7); land(H, 0.85); K.moon(200, 50, 0.7, 0); house(60, 212, 1.35, now, { lit: 1 }); house(344, 212, 1.35, now, { lit: 0.4 + 0.6 * w, stair: 1 });
      // 这边一家孩子的问安，越过山谷，到了那边一家孩子那里
      one(70, 236, SISTER, 9.5, 1, now); [[100, 244], [124, 234], [44, 250]].forEach(([a, b]) => kid(a, b, now, 1, 7.5)); one(336, 236, LADY, 9.5, 0.55 + 0.45 * w, now); core(336, 236, 9.5, w); [[306, 244], [282, 234], [362, 250]].forEach(([a, b]) => kid(a, b, now, w, 7.5)); [[100, 236], [124, 226], [44, 240]].forEach(([a, b], n) => words(a, b, [306, 282, 362][n], [236, 226, 242][n], v, now + n * 0.4, WARM, { n: 13, bend: -112 - n * 14, r: 2.5 })); words(276, 236, 132, 242, w, now, LAMP, { n: 8, bend: -30, r: 2.1 });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
