// 《约翰三书》的画面：走夜路来的客人、带着干粮上路、一起推船、霸着上座的人、站在众人见证里的低米丢、按着名字问安。
// 光色：写信的人 珊瑚杏 WRITER；该犹 青绿 '150,214,190'；丢特腓 暗红 EVIL；低米丢 淡粉橘 '244,186,160'；弟兄们 蓝白。
// 屋子用 2john-1.js 的 yard。
import { L, LAMP, PALE, R, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { WRITER } from './1john-1.js';
import { CLAY, EVIL, GREY, LEAF, RND, STONE, WARM, WOOD, peterKit } from './1peter-1.js';
import { flat, yard } from './2john-1.js';

const GAIUS = '150,214,190', DEME = '244,186,160';
export const BEATS = [
  { at: '写信给亲爱的该犹', set: 'gaius', dur: 7.5, p: {} },
  { at: '有弟兄们来，为你守着真理作见证', set: 'news', dur: 7.5, p: {} },
  { at: '还是外来的客人', set: 'guest', dur: 8, p: {} },
  { at: '送他们上路', set: 'send', dur: 7.5, p: {} },
  { at: '没有从外族人（这里指不信的人）那里拿什么', set: 'name', dur: 8, p: {} },
  { at: '同为真理做工的人', set: 'push', dur: 8, p: {} },
  { at: '那个喜欢居首位的丢特腓', set: 'first', dur: 8, p: {} },
  { at: '还把他们赶出教会', set: 'out', dur: 8, p: {} },
  { at: '不要学恶，要学善', set: 'copy', dur: 8, p: {} },
  { at: '低米丢得到了', set: 'witness', dur: 7.5, p: {} },
  { at: '不愿意用墨和笔写', set: 'soon', dur: 7.5, p: {} },
  { at: '按着名字一一', set: 'names', dur: 8.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, light, path, seg, sky, water } = K, P = peterKit(K), hut = yard(K, P), page = flat(K, P);
  const { blaze, boat, bowl, box, coins, colonnade, core, dark, day, far, fade, god, ground, hamlet, haze, house, lamp, land, loaf, mat, olive, one, prints, quad, road, rock, rolled, room, shape, staff, tufts, village, words } = P;
  const bro = (x, y, now, k = 1, r = 8) => { one(x, y, LAMP, r, 0.45 + 0.55 * k, now + x); core(x, y, r, k); };
  const bag = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); shape([[-5, -16], [-14, -10, -13, 0], [0, 4, 13, 0], [14, -10, 5, -16]]); g.closePath(); fill('#7a5a3c'); ink(CLAY, 1, 1.2); seg(-6, -16, 6, -16, WARM, 1, 2.2); shape([[-4, -17], [-8, -23], [0, -21, 8, -23], [4, -17]]); g.closePath(); fill('#8a6a48'); ink(CLAY, 1, 1); });
  return {
    gaius({ s, now }) {
      const H = 184, v = ramp(s, 2.6, 6.4); land(H, 0.85); house(312, 208, 1.3, now, { lit: 0.6 + 0.4 * v }); olive(230, 196, 1, now); god(312, 40, 150 * v + 1, now, v); box(40, 226, 78, 7, '#5a4230', WOOD, 1, 1.2); for (const x of [50, 108]) seg(x, 233, x, 254, WOOD, 1, 4); lamp(108, 219, now, 1, 0.95);
      // 他把信卷好，信上路去了；祈求从他这里往上去，又落到该犹身上
      one(36, 206, WRITER, 11, 1, now); const k = ramp(s, 0.4, 3.6); rolled(lerp(74, 258, k), lerp(218, 236, k) - Math.sin(Math.PI * k) * 24, 1, -0.15); words(44, 196, 300, 50, ramp(s, 1.6, 3.4), now, WARM, { n: 13, bend: -40, r: 2.4 }); words(312, 56, 300, 226, v, now, WARM, { n: 10, bend: 0, r: 2.6, loose: 14 }); one(296, 240, GAIUS, 11, 0.55 + 0.45 * v, now); core(296, 240, 11, v);
    },
    news({ s, now }) {
      room(now, { FY: 196 }); const k = ramp(s, 0, 1.6), v = ramp(s, 2, 5.6); mat(210, 260, 140); lamp(48, 140, now, 1, 1.1); box(30, 147, 38, 5, '#5a4230', WOOD, 1, 1); one(96, 232 - 6 * v * Math.abs(Math.sin(now * 2.4)), WRITER, 11, 0.6 + 0.4 * v, now); haze(96, 230, 90 * v + 1, 60 * v + 1, 1.1 * v);
      // 走远路回来的弟兄坐下来讲；讲着讲着，墙上就像看见了该犹那条亮的路
      [[232, 240], [272, 228], [312, 242]].forEach(([a, b], n) => { bro(lerp(a + 170, a, k), b, now, 1); words(a - 8, b - 5, 108, 228, ramp(s, 1.4, 2.4), now + n * 0.4, WARM, { n: 8, bend: -34, r: 2.3 }); }); staff(340, 256, 42); fade(v, () => { haze(212, 116, 150, 74, 1); for (let n = 0; n < 22; n++) for (const d of [-1, 1]) { const q = n / 21; ell(lerp(116, 286, q), 158 - 48 * ease(q) + d * lerp(8, 4, q), 1.8, 1.5); fill(`rgba(${WARM},1)`); } hamlet(300, 112, 0.7, now, 1); const q = (now * 0.16) % 1; one(lerp(116, 282, q), 158 - 48 * ease(q), GAIUS, 7, Math.sin(Math.PI * q), now); });
    },
    guest({ s, now }) {
      const H = 210, k = ramp(s, 0, 3), o = ramp(s, 1.4, 2.8), v = ramp(s, 3, 6.6); sky(0.5); far(H - 12, 0.5); ground(H - 8); hut(186, H, 200, 106, o, 0.4 + 0.6 * v); mat(294, H - 3, 70); lamp(356, 146, now, 1, 1); g.beginPath(); for (let n = 0; n < 60; n++) { const [u, w, z] = RND[n + 60], t = (now * 1.1 + z) % 1, X = -140 + u * 310, Y = -60 + t * 320; g.moveTo(X + 6, Y - 15); g.lineTo(X, Y); } ink('160,186,230', 0.45, 1);
      // 下雨的夜里，三个陌生人到了门口；该犹开了门，端水、摆饼，让他们坐下
      one(lerp(300, 216, o) + 26 * v, 186, GAIUS, 11, 1, now); core(lerp(300, 216, o) + 26 * v, 186, 11, 1); [0, 1, 2].forEach((n) => { const q = ramp(s, 2.6 + n * 0.5, 4.2 + n * 0.5), x0 = lerp(-20 - n * 26, 158 - n * 30, k); bro(lerp(x0, 278 + n * 32, q), lerp(236 + n * 6, 194 - (n % 2) * 8, q), now, 0.25 + 0.75 * q); }); prints((t) => [lerp(-60, lerp(-20, 158, k), t), 256 - t * 8], 1, LAMP, 0.8, 0.06); fade(v, () => { loaf(292, 204, 11); loaf(322, 205, 10); bowl(256, 208, 0.8, 1, CLAY); }); jar(372, H - 2, 28, 1);
    },
    send({ s, now }) {
      const H = 182, k = ramp(s, 2.4, 7), v = ramp(s, 0.2, 2.4); sky(0.8); { const q = g.createRadialGradient(390, H, 0, 390, H, 250); q.addColorStop(0, 'rgba(255,206,140,0.75)'); q.addColorStop(1, 'rgba(255,196,130,0)'); g.fillStyle = q; g.fillRect(100, -200, 720, 200 + H); } far(H, 1); ground(H); house(64, 204, 1.2, now, { lit: 1 }); road((t) => [lerp(90, 470, t), 246 - t * 44], 32, 14);
      // 天亮了，他把饼袋、水和拐杖一样样递过去；他们背着东西，往亮的那边走
      one(100, 234, GAIUS, 11, 1, now); core(100, 234, 11, 1); [0, 1, 2].forEach((n) => { const x = 164 + n * 34 + 150 * k - n * 6 * k, y = 238 - (x - 164) * 0.12 + (n % 2) * 7, h = ramp(v, n * 0.25, 0.5 + n * 0.25); bro(x, y, now, 0.7 + 0.3 * h); const bx = lerp(112, x - 15, h), by = lerp(236, y + 12, h) - Math.sin(Math.PI * h) * 16; if (n === 1) jar(bx, by, 20, 1); else bag(bx, by, 0.75); if (n === 2) staff(x + 13, y + 14, 38); }); if (k > 0) prints((t) => [lerp(168, 168 + 140 * k, t), 254 - t * 18 * k], 1, WARM, 1, 0.07); words(108, 226, 190 + 130 * k, 220 - 12 * k, ramp(s, 2.6, 3.6), now, WARM, { n: 9, bend: -40, r: 2.2 });
    },
    name({ s, now }) {
      const H = 186, k = cl((s + 0.3) / 7.6); land(H, 0.8); god(384, 40, 190, now, 0.6 + 0.4 * k); box(52, 176, 250, 14, '#39446c', PALE, 0.8, 1.2); colonnade(60, 294, 176, 66, 38, 0.95); box(52, 104, 250, 7, '#46527c', PALE, 0.9, 1.1);
      // 走过外邦人的城，有人递钱出来，他们摇着灯过去了，手上什么也没拿；前头那团光是他们为它出门的
      road((t) => [lerp(-80, 480, t), 254 - t * 14], 26, 26); [[110, 214], [184, 210], [252, 212]].forEach(([a, b], n) => { one(a, b, '178,164,206', 8.5, 1, now + n); const near = 1 - cl(Math.abs(lerp(-10, 330, k) - a) / 70); coins(a + 14, b + 10 + 10 * near, 4); haze(a + 14, b + 8, 26, 16, 0.5 + near); }); [0, 1, 2].forEach((n) => { const x = lerp(20, 356, k) - n * 32, y = 246 - (x / 400) * 8 + (n % 2) * 8; bro(x, y, now, 1); if (!n) lamp(x + 18, y - 2, now, 1, 0.8); }); prints((t) => [lerp(-60, lerp(20, 356, k) - 74, t), 260], 1, WARM, 1, 0.04);
    },
    push({ s, now }) {
      const H = 176, k = ease(cl((s - 1.4) / 5.6)), v = ramp(s, 0.2, 2); sky(0.9); far(H - 4, 0.7); god(340, 30, 190, now, 0.6 + 0.4 * k); water(0, 7, 0, 196); shape([[L, 190], [40, 196, 170, 216], [230, 226, 262, 252], [280, 280, 290, 700], [L, 700]]); g.closePath(); fill('#2c2c40'); ink(STONE, 0.9, 1.4); const x = lerp(128, 316, k), y = lerp(216, 208, k) + 14 * Math.sin(Math.PI * k);
      // 一条船搁在沙滩上，一个人推不动；大家一起来推，船就下了水
      for (let n = 0; n < 5; n++) seg(110 + n * 34, 224 + n * 6, 124 + n * 34, 234 + n * 6, WOOD, 1, 5); K.at(0, 0, 0, () => boat(x, y + 8, 1.6, k > 0.7 ? now : 0, ramp(s, 5.4, 7))); [[GAIUS, 0], [LAMP, 1], [WRITER, 2], [LAMP, 3], [DEME, 4]].forEach(([c, n]) => { const q = n ? ramp(v, n * 0.12, 0.5 + n * 0.12) : 1, push = Math.min(k, 0.62), X = lerp(-60, lerp(128, 316, push) - 62 - (n % 3) * 19, q), Y = lerp(244, 214 + (n % 2) * 14 + push * 30, q); one(X, Y + Math.sin(now * 7 + n) * (k > 0 && k < 0.62 ? 1 : 0), c, 8.5, 0.6 + 0.4 * q, now + n); if (c === LAMP) core(X, Y, 8.5, q); }); for (let n = 0; n < 14; n++) { const [u, w] = RND[n + 9], q = (now * 0.9 + w) % 1; ell(270 + u * 40, 226 - Math.sin(Math.PI * q) * 18, 2, 2); fill(`rgba(${LAMP},${0.9 * ramp(s, 4.4, 5) * (1 - ramp(s, 6.4, 7.4))})`); }
    },
    first({ s, now }) {
      room(now, { FY: 196 }); const k = ramp(s, 0.4, 2.2), t = ramp(s, 3, 4.4), v = ramp(s, 4.4, 7); lamp(330, 128, now, 1, 1.1); box(312, 135, 38, 5, '#5a4230', WOOD, 1, 1); box(154, 206, 92, 14, '#4a4266', STONE, 1, 1.3); box(138, 220, 124, 14, '#3a3454', STONE, 1, 1.3); box(122, 234, 156, 14, '#2e2a46', STONE, 1, 1.3);
      // 他一个人登上最高的座位；长老的信送到跟前，被他扫到地上，别人都不敢作声
      const x = lerp(60, 200, k), y = lerp(236, 192, k) - Math.sin(Math.PI * k) * 14; haze(x, y, 100, 70, 0.7 + 0.4 * v, EVIL); one(x, y, EVIL, 12, 1, now); [[58, 244], [92, 256], [308, 256], [342, 244], [370, 256]].forEach(([a, b]) => bro(a, b, now, 0.7 * (1 - v))); const q = ramp(s, 1.8, 3); one(lerp(400, 294, q), 226, LAMP, 8.5, 1, now); rolled(lerp(lerp(380, 232, q), 262, t), lerp(200, 262, t * t), 1, lerp(-0.1, 2.7, t)); words(212, 190, 300, 222, v, now, EVIL, { n: 7, bend: -20, r: 2.4 }); 
    },
    out({ s, now }) {
      const H = 210, c = ramp(s, 1.4, 2.6), b = ramp(s, 3, 6.4); sky(0.5); far(H - 12, 0.5); ground(H - 8); hut(200, H, 186, 106, c < 1 ? 1 - c : Math.sin(Math.PI * ramp(s, 3, 5)), 0.7); lamp(352, 146, now, 1, 1); one(232, 188, EVIL, 12, 1, now); words(222, 184, 120, 214, 1 - b, now, EVIL, { n: 9, bend: -30, r: 2.5 });
      // 走远路的弟兄被挡在门外；屋里有人站起来要接他们，也一起被赶了出来
      [[132, 232], [104, 246], [78, 232]].forEach(([a, d], n) => bro(lerp(a - 60, a, ramp(s, 0, 1.4)), d, now, 0.5)); [[286, 192], [316, 188]].forEach(([a, d], n) => { const q = ramp(s, 3 + n * 0.5, 5 + n * 0.5); bro(lerp(a, 160 - n * 22, ease(q)), lerp(d, 246 + n * 12, q) - Math.sin(Math.PI * q) * 8, now, 1 - 0.5 * q); }); [[344, 196], [366, 188]].forEach(([a, d]) => bro(a, d, now, 0.3)); prints((t) => [lerp(-20, 120, t), 260], 1, LAMP, 0.8, 0.09);
    },
    copy({ s, now }) {
      const H = 184, v = ramp(s, 1.6, 4), w = ramp(s, 4, 7); land(H, 0.85); god(320, 36, 200, now, 0.6 + 0.4 * w); P.gloom(140, -60, 0.7); 
      // 左边的人把水泼在地上不给人；右边的人倒水给口渴的；中间那个看了看，跟着右边的学
      one(60, 228, EVIL, 10, 1, now); at(88, 234, 1.5 * v, () => jar(0, 6, 26, 1)); ell(114, 252, 26 * v + 0.1, 4 * v + 0.1); fill('rgba(110,150,214,0.7)'); one(132, 236, GREY, 7.5, 0.5, now); one(296, 226, GAIUS, 11, 1, now); core(296, 226, 11, 1); at(322, 226, 1.1 * v, () => jar(0, 6, 26, 1)); if (v > 0.6) { shape([[341, 222], [350, 228, 351, 244]]); ink(LAMP, 0.95, 3); } bowl(352, 260, 0.95, 1, CLAY); bro(372, 238, now, v); const x = lerp(200, 238, w); one(x, 246, LAMP, 8.5, 0.6 + 0.4 * w, now); core(x, 246, 8.5, w); at(x + 20, 246, 1.1 * w, () => jar(0, 4, 20, 1)); fade(ramp(s, 5, 6), () => { bowl(x + 46, 264, 0.7, 1, CLAY); shape([[x + 34, 242], [x + 43, 246, x + 45, 256]]); ink(LAMP, 0.95, 2.4); }); words(320, 60, x, 236, w, now, WARM, { n: 9, bend: -10, r: 2.2 });
    },
    witness({ s, now }) {
      const H = 186, k = ramp(s, 0, 2), v = ramp(s, 1.6, 5.4); land(H, 0.85); god(200, 30, 90 + 160 * v, now, 0.5 + 0.5 * v); house(46, 196, 0.95, now); house(358, 196, 0.95, now, { stair: 1 }); const x = lerp(-20, 200, k); prints((t) => [lerp(-40, x, t), 250], 1, DEME, 1, 0.07);
      // 他走到众人中间；四面八方的人都替他说话，上头那光也落在他身上
      haze(x, 232, 120 * v + 1, 76 * v + 1, 1.3 * v); [[52, 238], [88, 256], [124, 226], [278, 226], [314, 256], [350, 238], [168, 262]].forEach(([a, b], n) => { bro(a, b, now, 1, 7.5); words(a, b - 5, x, 230, ramp(s, 1.6 + n * 0.3, 2.8 + n * 0.3), now + n * 0.3, WARM, { n: 7, bend: -22, r: 2.2 }); }); one(236, 262, WRITER, 9.5, 1, now); words(236, 258, x, 232, v, now, WRITER, { n: 5, bend: -10, r: 2.2 }); words(200, 60, x, 222, v, now, WARM, { n: 12, bend: 0, r: 2.8, loose: 10 }); one(x, 236, DEME, 11, 0.6 + 0.4 * v, now); core(x, 236, 11, v);
    },
    soon({ s, now }) {
      const H = 184, k = ramp(s, 1.2, 5), v = ramp(s, 5, 7); land(H, 0.85); K.moon(330, 46, 0.8, 0); box(24, 222, 78, 7, '#5a4230', WOOD, 1, 1.2); for (const x of [34, 92]) seg(x, 229, x, 250, WOOD, 1, 4); page(54, 223, 48, 0.3); seg(72, 219, 90, 216, WARM, 1, 2); jar(98, 222, 13, 1); road((t) => [lerp(100, 300, t), 254 - t * 10], 18, 18); olive(200, 198, 1, now); house(340, 206, 1.2, now, { lit: 1 });
      // 笔搁在墨瓶边上；他自己上路，该犹从那头迎出来，两点光在路上碰面
      const x = lerp(74, 214, k), y = lerp(204, 236, Math.min(1, k * 3)), z = lerp(330, 246, ramp(s, 3, 5)); prints((t) => [lerp(96, x, t), 256], cl(k * 2), WRITER, 1, 0.09); one(x, y, WRITER, 11, 1, now); staff(x - 15, y + 14, 38); one(z, 236, GAIUS, 11, 0.7 + 0.3 * v, now); haze(230, 232, 120 * v + 1, 70 * v + 1, 1.3 * v); words(x + 8, 228, z - 8, 228, v, now, WARM, { n: 6, bend: -22, r: 2.2 }); 
    },
    names({ s, now }) {
      const H = 182, k = cl((s - 0.4) / 7.2) * 6, C = ['178,204,255', '244,178,200', '255,214,140', '190,176,240', '150,214,190', '244,186,160']; land(H, 0.8); road((t) => [lerp(-120, 520, t), 252], 30, 30);
      // 该犹沿着街一家家走过去，叫到谁的名字，谁的门就亮了，走出来的光各有各的颜色
      [28, 98, 168, 238, 308, 378].forEach((x, n) => { const h = ramp(k, n + 0.2, n + 0.9), y = 206 - (n % 2) * 8; house(x, y, 0.8 + (n % 3) * 0.08, now, { lit: h, stair: 0 }); if (h > 0.01) { haze(x, 224, 44 * h + 1, 34 * h + 1, h, C[n]); one(x, lerp(208, 228 + (n % 2) * 6, h), C[n], 9, h, now + n); } if (h > 0.05 && h < 1) words(lerp(-20, 390, k / 6), 244, x, 226, 1, now, WARM, { n: 5, bend: -14, r: 2.2 }); }); const x = lerp(-20, 396, k / 6); one(x, 254, GAIUS, 11, 1, now); core(x, 254, 11, 1); prints((t) => [lerp(-50, x - 12, t), 266], 1, GAIUS, 0.9, 0.04);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
