// 《马太福音》第 26 章故事版的画面：玉瓶、三十块银子、逾越节晚餐、客西马尼、大祭司的院子、鸡叫。
// 受难这几章的物件、颜色、布置照《马可福音》第 14 到 16 章（刚定稿）：耶稣 金，门徒 稍大的蓝白，彼得 橙，倒香膏的女人与女仆 很浅的粉，祭司长、文士 淡紫，来抓的人 红，犹大 里面发红、外面缠着红黑的影，大祭司 淡紫加一圈。
// 《马太》独有的：天平称出三十块银子、犹大当面问「不会是我吧」、第二次祷告里落下来的杯、刀收回鞘、天上没有下来的十二个军团、指着上帝起誓。鸡只叫一遍；瓶子没有写打破，香膏是倒出来的；没有写生火，院子里只画一盏灯。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { props } from './genesis-kit.js';
import { FOE, HOLY, RND, STONE, WOOD } from './luke-19.js';
import { PETER, PHAR } from './luke-22.js';
import { SUN, WOMAN, markProps } from './mark-13.js';
import { LINEN, OIL, WINE, alabaster } from './mark-14.js';

const MAID2 = '236,190,240'; // 门口的另一个女仆

export const BEATS = [
  { at: '过两天就是逾越节', set: 'eve', dur: 7.5, p: {} },
  { at: '名叫该亚法', set: 'plot', dur: 6.5, p: {} },
  { at: '免得百姓闹事', set: 'plot', dur: 6, p: { crowd: 1 } },
  { at: '有一个女人拿着一个玉瓶', set: 'simon', dur: 7, p: { in: 1 } },
  { at: '她把香膏倒在他头上', set: 'pour', dur: 7.5, p: {} },
  { at: '何必这样浪费呢', set: 'waste', dur: 7.5, p: {} },
  { at: '她在我身上做了一件好事', set: 'good', dur: 6.5, p: {} },
  { at: '因为穷人常和你们在一起', set: 'poor', dur: 7.5, p: {} },
  { at: '是为我的安葬做的', set: 'burial', dur: 7, p: {} },
  { at: '也要讲述这女人所做的事', set: 'memory', dur: 8, p: {} },
  { at: '你们愿意给我什么', set: 'judas', dur: 7, p: {} },
  { at: '称了三十块银子', set: 'scale', dur: 7.5, p: {} },
  { at: '犹大就找机会', set: 'lurk', dur: 7, p: {} },
  { at: '人们只吃无酵饼', set: 'leaven', dur: 7, p: {} },
  { at: '到某人那里', set: 'certain', dur: 7, p: {} },
  { at: '预备了逾越节的晚餐', set: 'upper', dur: 6.5, p: { lit: 1, lay: 1 } },
  { at: '一起靠着吃饭', set: 'upper', dur: 6.5, p: { lit: 1, lay: 1, sit: 1 } },
  { at: '你们中间有一个人要把我交出去', set: 'upper', dur: 6, p: { lit: 0.6, lay: 1, sit: 1, one: 1, z: 1.7, cx: 232, cy: 184 } },
  { at: '一个一个地问他', set: 'upper', dur: 7.5, p: { lit: 0.6, lay: 1, sit: 1, ask: 1 } },
  { at: '把手蘸在盘子里', set: 'dip', dur: 7, p: {} },
  { at: '拉比，不会是我吧', set: 'rabbi', dur: 6, p: {} },
  { at: '这是你说的。」', set: 'rabbi', dur: 6, p: { back: 1, z: 1.5, cx: 226, cy: 158 } },
  { at: '耶稣拿起饼来', set: 'round', dur: 7.5, p: { bread: 1 } },
  { at: '他又拿起杯来', set: 'round', dur: 8, p: { bread: 1, cup: 1, z: 1.22, cx: 200, cy: 148 } },
  { at: '是立约的血', set: 'many', dur: 8, p: {} },
  { at: '一起喝新酒的那一天', set: 'newwine', dur: 7.5, p: {} },
  { at: '他们唱了赞美诗', set: 'hymn', dur: 7, p: {} },
  { at: '我要击打牧人', set: 'scatter', dur: 7, p: {} },
  { at: '要比你们先到加利利去', set: 'galilee', dur: 7.5, p: {} },
  { at: '我也绝不会跌倒', set: 'boast', dur: 5.5, p: { up: 1 } },
  { at: '就在今夜，鸡叫以前', set: 'thrice', dur: 7.5, p: {} },
  { at: '我也绝不会不认你', set: 'boast', dur: 6.5, p: { up: 1, all: 1 } },
  { at: '一个叫客西马尼的地方', set: 'garden', dur: 6.5, p: {} },
  { at: '我心里非常忧伤', set: 'garden', dur: 7, p: { trio: 1, heavy: 1, z: 1.35, cx: 190, cy: 176 } },
  { at: '脸伏在地上祷告', set: 'garden', dur: 6.5, p: { trio: 1, heavy: 1, out: 1, down: 1, z: 1.2, cx: 236, cy: 172 } },
  { at: '求你让这杯离开我', set: 'takecup', dur: 7.5, p: {} },
  { at: '连一个钟头都撑不住', set: 'garden', dur: 6.5, p: { trio: 1, out: 0.24, sl: 1, z: 1.7, cx: 184, cy: 196 } },
  { at: '如果这杯不能离开', set: 'takecup', dur: 7.5, p: {} },
  { at: '他们的眼皮沉得抬不起来', set: 'garden', dur: 6, p: { trio: 1, out: 0.24, sl: 1, lids: 1, z: 2.3, cx: 176, cy: 212 } },
  { at: '第三次祷告', set: 'garden', dur: 6, p: { trio: 1, heavy: 1, out: 1, down: 1, sl: 1, z: 1.1, cx: 220, cy: 160 } },
  { at: '那把我交出去的人近了', set: 'garden', dur: 7, p: { trio: 1, out: 0.24, sl: 0.3, foes: 1 } },
  { at: '犹大就来了', set: 'crowd', dur: 7, p: { come: 1 } },
  { at: '我亲谁，谁就是他', set: 'signal', dur: 6.5, p: {} },
  { at: '他立刻走到耶稣跟前', set: 'crowd', dur: 5.5, p: { come: 1, kiss: 1 } },
  { at: '下手抓住了耶稣', set: 'crowd', dur: 6, p: { come: 1, kiss: 0.5, seize: 1 } },
  { at: '有一个伸手拔出刀来', set: 'sword', dur: 6, p: {} },
  { at: '把你的刀收回原处', set: 'sheath', dur: 7, p: {} },
  { at: '十二个军团还多的天使', set: 'legions', dur: 8, p: {} },
  { at: '我天天坐在圣殿里教导人', set: 'daily', dur: 8, p: {} },
  { at: '门徒都丢下他逃走了', set: 'crowd', dur: 7, p: { come: 1, seize: 1, flee: 1 } },
  { at: '把他带到大祭司该亚法那里', set: 'court', dur: 6, p: { in: 1 } },
  { at: '彼得远远地跟着', set: 'follow', dur: 7, p: {} },
  { at: '和差役们坐在一起', set: 'yard', dur: 7, p: { sit: 1 } },
  { at: '有许多人上前作假见证', set: 'court', dur: 7.5, p: { in: 1, lie: 1 } },
  { at: '三天之内把它造起来', set: 'rebuild', dur: 7.5, p: {} },
  { at: '你什么都不回答吗', set: 'court', dur: 6, p: { in: 1, hp: 1, ask: 1 } },
  { at: '耶稣不作声', set: 'court', dur: 6, p: { in: 1, hp: 1, ask: 1, still: 1, z: 1.8, cx: 200, cy: 206 } },
  { at: '我指着永活的上帝命令你起誓', set: 'oath', dur: 7, p: {} },
  { at: '驾着天上的云来', set: 'power', dur: 8, p: {} },
  { at: '大祭司撕开了自己的衣服', set: 'tear', dur: 7, p: {} },
  { at: '他该死', set: 'court', dur: 6, p: { in: 1, hp: 1, doom: 1 } },
  { at: '打你的是谁', set: 'strike', dur: 7, p: {} },
  { at: '有一个女仆走到他跟前', set: 'yard', dur: 6, p: { sit: 1, maid: 1, z: 1.35, cx: 222, cy: 190 } },
  { at: '我不知道你在说什么', set: 'yard', dur: 5.5, p: { sit: 1, maid: 1, no: 1, z: 1.9, cx: 236, cy: 214 } },
  { at: '另一个女仆看见他', set: 'yard', dur: 6.5, p: { sit: 1, no: 1, out: 1, maid: 1, tell: 1, z: 1.18, cx: 312, cy: 152 } },
  { at: '彼得又否认了', set: 'yard', dur: 5, p: { sit: 1, no: 2, out: 1, maid: 1, z: 2, cx: 326, cy: 226 } },
  { at: '你的口音把你露出来了', set: 'yard', dur: 6, p: { sit: 1, no: 2, out: 1, near: 1, z: 1.18, cx: 318, cy: 152 } },
  { at: '彼得就发咒起誓说', set: 'yard', dur: 6, p: { sit: 1, no: 3, out: 1, near: 1, swear: 1, z: 1.7, cx: 332, cy: 214 } },
  { at: '鸡立刻就叫了', set: 'yard', dur: 6, p: { sit: 1, no: 3, out: 1, crow: 1, z: 1.2, cx: 250, cy: 146 } },
  { at: '痛哭起来', set: 'weep', dur: 8, p: {} },
];
const CAM = { z: 1, cx: 200, cy: 145 };
const START = { ...Object.fromEntries(BEATS.map((b) => [b.set, {}])), plot: { crowd: 0 }, simon: { in: 0 }, upper: { lit: 0, lay: 0, sit: 0, one: 0, ask: 0, ...CAM }, rabbi: { back: 0, ...CAM }, round: { bread: 0, cup: 0, ...CAM }, boast: { up: 0, all: 0 }, garden: { trio: 0, heavy: 0, out: 0, down: 0, sl: 0, lids: 0, foes: 0, ...CAM }, crowd: { come: 0, kiss: 0, seize: 0, flee: 0 }, court: { in: 0, lie: 0, hp: 0, ask: 0, still: 0, doom: 0, ...CAM }, yard: { sit: 0, maid: 0, no: 0, out: 0, crow: 0, tell: 0, near: 0, swear: 0, ...CAM } };

const sets = (K) => {
  const { g, at, dawn, ell, fill, hills, ink, jar, light, path, ring, seg, sky } = K;
  const aim = (p) => { g.save(); g.translate(200 - p.cx * p.z, 145 - p.cy * p.z); g.scale(p.z, p.z); }; // 镜头：几倍、对着哪里；画完要 g.restore()
  const M = markProps(K), { box, club, coin, colonnade, cup, curve, day, dis, fade, far, flat, foe, folk, gaze, gold, ground, haze, house, jerusalem, judas, lamp, line, mat, moon, olive, one, peter, planks, priest, prints, purse, quad, rings, road, room, rooster, say, shape, spear, sun, sword, temple, tiers, trees, tufts, wall, wom } = M;
  const { sheep } = props(K), vase = alabaster(K, M);
  const cam = (p, f) => { g.save(); g.translate(200 - p.cx * p.z, 145 - p.cy * p.z); g.scale(p.z, p.z); f(); g.restore(); };
  const cushion = (x, y, w = 15, c = '#5a3a48') => { ell(x, y, w, w * 0.36); fill(c); ink('220,170,150', 0.85, 1); };
  /** 香气：几缕往上飘的淡金线 */
  const scent = (x, y, now, a = 1, h = 60, w = 30, n = 7) => { for (let m = 0; m < n; m++) { const P = []; for (let q = 0; q <= 1.01; q += 0.07) P.push([x + ((m + 0.5) / n - 0.5) * w * (1 + q) + Math.sin(q * 6 + now * 1.1 + m) * (2 + q * 9), y - q * h * (0.75 + 0.25 * Math.sin(m * 2))]); for (let i = 0; i < P.length - 1; i++) seg(...P[i], ...P[i + 1], m % 2 ? OIL : '240,214,190', a * 0.8 * (1 - i / P.length), 1.5); } };
  /** 矮桌：长方的木板，四周铺着靠垫 */
  const board = (x, y, w, h = 34) => { for (const e of [-1, 1]) box(x + e * w * 0.9 - 3, y + h / 2, 6, 13, '#4a3826', WOOD, 1, 1); quad([[x - w * 0.88, y - h / 2], [x + w * 0.88, y - h / 2], [x + w, y + h / 2], [x - w, y + h / 2]], '#4a3a30', GOLD, 1, 1.5); quad([[x - w, y + h / 2], [x + w, y + h / 2], [x + w, y + h / 2 + 6], [x - w, y + h / 2 + 6]], '#382a24', GOLD, 0.9, 1); };
  /** 上帝的国：一扇敞开的门，里面全是金的（和路加福音第 6 章一样） */
  const kdoor = (x, y, k, open, inside) => at(x, y, 0, () => { g.scale(k, k); haze(0, -68, 210 * open + 1, 150 * open + 1, open); box(-62, -136, 124, 136, '#0b1020'); g.save(); g.beginPath(); g.rect(-62, -136, 124, 136); g.clip(); { const q = g.createLinearGradient(0, -136, 0, 0); q.addColorStop(0, `rgba(150,104,60,${open})`); q.addColorStop(1, `rgba(250,214,140,${open})`); g.fillStyle = q; g.fillRect(-70, -140, 140, 140); fade(open, () => inside?.()); } g.restore(); for (const e of [-70, 58]) box(e, -142, 12, 142, '#6a4a2c', '255,226,158', 1, 1.6); box(-78, -150, 156, 12, '#6a4a2c', '255,226,158', 1, 1.6); for (const e of [-1, 1]) { const w = lerp(-62, 30, open); quad([[e * 62, -136], [e * (62 + w), -136 + 10 * open], [e * (62 + w), 14 * open], [e * 62, 0]], '#4a3626', GOLD, 0.95, 1.3); } });
  const twelve = (now, x, y, rx, ry, f) => { for (let n = 0; n < 12; n++) { const t = (n / 12) * TAU - Math.PI / 2 + TAU / 24; f(n, x + Math.cos(t) * rx, y + Math.sin(t) * ry, t); } };
  const person = (n, x, y, now, r = 5, a = 1) => (n === 1 ? judas(x, y, now, 1, r, a) : n === 0 ? peter(x, y, r + 0.4, a) : dis(x, y, r, a)); // 0 是彼得，1 是犹大
  /** 夜里的橄榄林 */
  const grove = (now, mx = 60) => { sky(1); moon(mx, 42, 15); far(166, 0.7); ground(172, '#152039'); trees(now); tufts(190, 80, now); };
  const hpriest = (x, y, r = 7) => { priest(x, y, r); ring(x, y, r * 1.9, PHAR, 0.95, 1.6); };

  const rope = (x, y, a = 1) => { ell(x + 5, y + 19, 13, 3.4); ink('222,190,140', a, 2); ell(x + 7, y + 20, 9, 2.2); ink('222,190,140', a * 0.8, 1.6); g.beginPath(); g.moveTo(x + 18, y + 19); g.quadraticCurveTo(x + 26, y + 25, x + 34, y + 19); ink('222,190,140', a, 2); }; // 松松一圈放在地上，不压在光上

  return {
    eve({ s, now }) {
      const u = cl(s / 6.4) * 2, q = u >= 2 ? 0.8 : (u % 1) * (u > 1 ? 0.8 : 1), lit = u >= 2 ? 1 : Math.min(1, q * 8, u > 1 ? 1 : (1 - q) * 8); sky(1); moon(lerp(30, 370, q), 70 - Math.sin(q * Math.PI) * 38, 15, lit); fade(ramp(s, 4, 6.6), () => { shape([[300, 152], [326, 130, 350, 128], [378, 130, 404, 152]]); g.closePath(); fill('#1c2440'); ink(STONE, 0.7, 1.2); box(348.4, 98, 3.6, 32, '#0c0f1e', STONE, 0.9, 0.8); box(338, 105, 24, 3.6, '#0c0f1e', STONE, 0.9, 0.8); }); far(150, 0.8); ground(156, '#17203c'); jerusalem(200, 174, 0.74, now, { lit: 1 }); // 月亮走两趟：过两天；城外住满了来过节的人，远处小山上一个木架的影子
      for (let n = 0; n < 17; n++) { const [a, b] = RND[n + 14], x = -330 + n * 66 + a * 26, y = 214 + (n % 3) * 17 + b * 5, k = 0.62 + (n % 3) * 0.12; at(x, y, 0, () => { g.scale(k, k); shape([[-34, 0], [-20, -14, -13, -24], [0, -19, 13, -24], [20, -14, 34, 0]]); g.closePath(); fill('#3a3040'); ink(STONE, 1, 1.3); for (const e of [-13, 13]) seg(e, -28, e, 0, WOOD, 1, 1.4); quad([[-5, 0], [-2, -17], [6, -17], [8, 0]], 'rgba(246,206,128,0.8)'); }); for (let m = 0; m < 3; m++) folk(x + 22 + m * 8, y + 3 + (m % 2) * 4, 3); }
      const P = curve([-60, 262], [80, 206], [160, 230], [200, 180]); for (let n = 0; n < 16; n++) { const t = cl(ramp(s, 0, 7) * 0.5 + n * 0.05 - 0.2, 0.01, 0.97), [x, y] = P(t); folk(x, y, 3.4 - t); }
    },
    plot({ s, now, p }) {
      const c = p.crowd; sky(0.9); moon(60, 34, 12); far(110, 0.5); wall(L, 56, 1240, 112, '#28324f', 14); box(L, 48, 1240, 9, '#4a5170', STONE, 1, 1.3); box(158, 82, 84, 86, '#0b1122', STONE, 1, 1.8); box(146, 72, 108, 11, '#5a4430', WOOD, 1, 1.3); // 大祭司的院子：四面高墙，一道门
      g.save(); g.beginPath(); g.rect(159, 83, 82, 85); g.clip(); jerusalem(200, 156, 0.2, now, { lit: 1 }); if (c > 0.01) for (let n = 0; n < 34; n++) { const [a, b] = RND[n + 3], q = cl(c * 1.5 - b * 0.5); one(162 + a * 76, lerp(196, 118 + b * 46, q) - Math.abs(Math.sin(now * 5 + n)) * 6 * c, n % 3 ? FOE : LAMP, 3); } g.restore(); g.fillStyle = '#1d2643'; g.fillRect(L, 168, R - L, 500); seg(L, 168, R, 168, STONE, 0.8, 1.2); lamp(96, 104, now, 1, 1); seg(80, 110, 114, 110, WOOD, 1, 3); lamp(296, 104, now, 1, 1); seg(280, 110, 314, 110, WOOD, 1, 3);
      // 地上摊着一张网，商量着商量着就收拢；一听见门外的人声，手就停住，网又松开
      const k = ramp(s, 1, 4.6), w = p.crowd > 0 ? lerp(0.5, 1, c) : lerp(1, 0.5, k), Q = (u, v) => { const e = 1 - (1 - w) * (1 - Math.abs(u * v) * 0.5); return [200 + (u * 82 + v * -14) * e, 220 + (v * 24 + Math.sin(u * 5 + v * 4) * 2.4 * (2 - w)) * e]; }, X = 200, Y = 222; for (let n = -6; n <= 6; n++) { const A = [], B = []; for (let q = -1; q <= 1.001; q += 0.125) { A.push(Q(n / 6, q)); B.push(Q(q, n / 6)); } line(A, '222,196,146', 0.95, 1.2); if (n % 2 === 0) line(B, '222,196,146', 0.95, 1.2); } for (let n = -1; n <= 1; n += 0.25) for (const v of [-1, 1]) { const [x, y] = Q(n, v); ell(x, y, 3, 2.4); fill('#8a94b4'); ink('240,245,255', 0.9, 0.8); } for (const u of [-1, 1]) { const [x, y] = Q(u, 1); shape([[x, y], [x + u * 16, y + 6, x + u * 30, y + 1]]); ink('222,196,146', 1, 2.2); }
      [[98, 208], [116, 236], [156, 254], [246, 254], [286, 236], [304, 208], [140, 190], [262, 190]].forEach(([x, y], n) => { priest(x, y, 5.2); if (n % 2 === 0) say(x, y, Math.atan2(Y - y, X - x), now + n, PHAR, 1 - c * 0.8, 24, 9, 0.5); if (c > 0.3) gaze(x, y, 200, 150, PHAR, c * 0.7, 0.15, 0.85, 5); }); hpriest(200, 184, 6.4);
    },
    simon({ s, now, p, B }) {
      room(now, { FY: 178, door: 344, open: 0.35 + p.in * 0.5 }); lamp(60, 112, now, 1, 1.1); seg(44, 118, 80, 118, WOOD, 1, 3); lamp(230, 112, now, 1, 1); seg(214, 118, 248, 118, WOOD, 1, 3); haze(170, 190, 210, 90, 0.7);
      for (const [x, y] of [[62, 206], [112, 184], [156, 180], [200, 180], [244, 188]]) cushion(x, y + 6, 18); board(158, 214, 84, 32); flat(116, 212, 13); flat(196, 210, 13); cup(152, 216, 0.6); cup(222, 218, 0.5); { ell(168, 208, 17, 5.4); fill('#5a4434'); ink('236,196,140', 1, 1.1); for (const e of [-7, 0, 7]) { ell(168 + e, 206, 3.4, 2.6); fill('#5a7a4a'); } }
      for (const [x, y, n] of [[112, 184, 0], [156, 180, 1], [200, 180, 1], [244, 190, 1], [108, 248, 1], [166, 250, 1], [222, 246, 1]]) n ? dis(x, y + Math.sin(now * 1.3 + x) * 0.8, 5) : folk(x, y, 5); gold(62, 200, now, 8); g.beginPath(); g.moveTo(72, 208); g.quadraticCurveTo(84, 216, 98, 214); ink(GOLD, 0.7, 1.4);
      const k = p.in; if (k > 0.01) { const x = lerp(372, 288, k), y = 214; haze(x - 16, y - 10, 50, 40, k); prints((q) => [lerp(366, x + 10, q), y + 16], k, WOMAN, 1, 0.12); wom(x, y, 7); vase(x - 20, y + 12, 0.62); scent(x - 20, y - 36, now, 0.45 * ramp(s, 4, 6), 26, 14, 4); }
    },
    pour({ s, now }) {
      g.fillStyle = '#121a34'; g.fillRect(L, -400, R - L, 1100); const c = ramp(s, 0.3, 1.8), f = ramp(s, 1.6, 5.4), x = 206, y = 206; haze(x, y, 260 * f + 60, 160 * f + 50, 0.6 + 0.6 * f, OIL); ground(248, '#1a2140'); // 瓶子好好的，只是倾过去；香膏细细一道流下来，到光的上缘就散成一颗颗小金点
      const vx = 104, vy = 74, r = lerp(0.1, 1.86, c), tx = vx + Math.sin(r) * 97, ty = vy - Math.cos(r) * 97; if (f > 0) { const h = ramp(s, 1.6, 2.6); for (const [col, w, a] of [['200,140,60', 7, 0.5], [OIL, 4, 0.95], ['255,240,200', 1.4, 1]]) { g.beginPath(); g.moveTo(tx, ty); g.quadraticCurveTo(x, ty + 3, x, lerp(ty + 6, y - 38, h)); ink(col, a, w); } for (let n = 0; n < 34; n++) { const [a, b, d] = RND[n + 40], q = (now * 0.32 + a) % 1, t = -Math.PI * (0.04 + b * 0.92); light(x + Math.cos(t) * (14 + q * (50 + d * 60)), y - 36 + Math.sin(t) * q * (24 + d * 30) + q * q * 16, 1.4 + d * 1.5, n % 3 ? OIL : GOLD, h * Math.sin(Math.PI * Math.min(1, q + 0.12))); } }
      light(x, y, 18, GOLD, 1); ring(x, y, 30, GOLD, 0.6, 1.4); ell(x + 92, 258, 52 * f, 7 * f); fill(`rgba(${OIL},0.5)`); vase(vx, vy, 1.5, { rot: r, full: 1 - f }); wom(62, 116, 9); scent(300, 252, now, f, 80, 130, 8);
    },
    waste({ s, now }) {
      room(now, { FY: 184 }); const k = ramp(s, 0.8, 4), m = ramp(s, 3.6, 6.6); haze(56, 214, 70, 50, 0.8, OIL); vase(30, 236, 0.7, { rot: 1.45, full: 0 }); ell(86, 238, 30, 5); fill(`rgba(${OIL},0.7)`); scent(86, 232, now, 0.7, 52, 40, 6); wom(30, 196, 7); // 左边是倒空的瓶子；右边是门徒算出来的一大堆银币和可以分到的穷人
      for (let r = 5; r >= 0; r--) for (let c = 0; c < 8 - r; c++) { const [a, b] = RND[(r * 13 + c + 60) % 300], q = cl(k * 1.4 - (r * 0.07 + a * 0.2)); if (q <= 0) continue; const x = 210 + (c - (7 - r) / 2) * 17 + (a - 0.5) * 9, y = 226 - r * 8 + (b - 0.5) * 5 - (1 - q) * 30; fade(q, () => coin(x, y, 9)); }
      for (let n = 0; n < 5; n++) { const x = 306 + (n % 3) * 32, y = 210 + Math.floor(n / 3) * 28 + (n % 2) * 5; folk(x, y, 4.6, 0.7 + 0.3 * m); shape([[x - 11, y + 9], [x - 8, y + 19, x, y + 19], [x + 8, y + 19, x + 11, y + 9]]); g.closePath(); fill('#5a4434'); ink('236,196,140', 1, 1.1); if (m > 0) { const q = cl(m * 1.5 - n * 0.1); if (q > 0) coin(lerp(250, x, q), lerp(206, y + 9, q) - Math.sin(q * Math.PI) * 24, 5); } }
      [[116, 160], [150, 150], [186, 146]].forEach(([x, y], n) => { dis(x, y, 5.6); say(x, y, Math.atan2(200 - y, 34 - x), now * 1.2 + n, FOE, 1, 62, 11, 0.4); });
    },
    good({ s, now }) {
      room(now, { FY: 184 }); const k = ramp(s, 0.8, 3.4); haze(120, 206, 150 * k + 50, 80 * k + 30, 1); gold(128, 206, now, 9); wom(78, 216, 7); for (let n = 0; n < 6; n++) dis(286 + (n % 3) * 30, 184 + Math.floor(n / 3) * 34 + (n % 2) * 8, 5.4); // 责骂的话飞过来，到他跟前就停住；他把她护在身后
      for (let n = 0; n < 6; n++) { const q = (now * 0.24 + n / 6) % 1, end = lerp(96, 176, k), x = lerp(276, end, q); g.beginPath(); for (let m = -5; m <= 5; m++) g.lineTo(x - Math.cos(m * 0.16) * 12 + 12, 206 + m * lerp(3, 9, q)); ink(FOE, Math.sin(Math.PI * q) * 0.95, 1.8); }
      for (let n = 0; n < 3; n++) { g.beginPath(); g.ellipse(112, 210, (58 + n * 9) * lerp(0.6, 1, k), (46 + n * 7) * lerp(0.6, 1, k), 0, -1.15, 1.15); ink(n ? GOLD : HOLY, k * (1 - n * 0.28), 3 - n * 0.7); } vase(36, 246, 0.5, { rot: 1.4, full: 0 }); haze(78, 216, 40 * k + 1, 34 * k + 1, k, WOMAN);
    },
    poor({ s, now }) {
      sky(0.8); dawn(0.18); far(138, 0.6); ground(144, '#1a2341'); for (const [x, y, z] of [[-60, 176, 0.9], [36, 172, 0.8], [372, 174, 0.84], [470, 178, 0.9]]) house(x, y, z, now, { stair: 0, lit: 0.6 }); // 穷人一直坐在街边；他这点光，在中间待不久
      const k = ramp(s, 2.2, 6.6); [[70, 206], [104, 230], [146, 246], [252, 246], [296, 230], [330, 206], [40, 240], [360, 240]].forEach(([x, y], n) => { mat(x, y + 11, 14, 1); folk(x, y, 4.8); shape([[x + 11, y + 6], [x + 12, y + 13, x + 18, y + 13], [x + 24, y + 13, x + 25, y + 6]]); g.closePath(); fill('#5a4434'); ink('236,196,140', 1, 1.1); if (n % 2 === 0) dis(x + (x < 200 ? 20 : -20), y - 16, 4.8); }); haze(200, 196, 110 * (1 - k * 0.8), 80 * (1 - k * 0.8), 1 - k * 0.7); gold(200, 196, now, 10, 1 - k * 0.86); g.setLineDash([5, 4]); ring(200, 196, 15, GOLD, k, 2); g.setLineDash([]);
    },
    burial({ s, now }) {
      const k = ramp(s, 1.2, 5.6); sky(0.8); ground(222, '#171e3a'); // 香膏还在流；后面慢慢现出一座石头里的墓，石台上铺着麻布
      fade(0.2 + 0.8 * k, () => { shape([[150, 222], [160, 110, 206, 76], [270, 44, 340, 70], [420, 92, 440, 222]]); g.closePath(); fill('#2a3250'); ink(STONE, 1, 1.6); for (let n = 0; n < 26; n++) { const [a, b, d] = RND[n + 70], x = 176 + a * 220, y = 96 + b * 110; if (x > 216 && x < 370 && y > 112) continue; path([[x, y], [x + 9 + d * 7, y - 6], [x + 22 + d * 7, y + 2]]); ink(STONE, 0.35, 0.9); } shape([[222, 222], [222, 138], [232, 126, 292, 126], [352, 126, 362, 138], [362, 222]]); g.closePath(); fill('#070b17'); ink(STONE, 1, 1.8); box(238, 186, 110, 36, '#39425f', STONE, 1, 1.4); haze(292, 180, 50, 22, 0.7, LINEN); for (let n = 0; n < 3; n++) quad([[270, 184 - n * 4], [314, 184 - n * 4], [314, 188 - n * 4], [270, 188 - n * 4]], n % 2 ? '#cfc7b3' : '#e4dcc8', '255,250,238', 1, 1); });
      haze(86, 190, 90, 70, 0.9, OIL); gold(86, 192, now, 10); for (let n = 0; n < 12; n++) { const [a, b] = RND[n + 8], q = (now * 0.24 + a) % 1, t = -Math.PI * (0.1 + b * 0.8); light(86 + Math.cos(t) * (18 + q * 34), 188 + Math.sin(t) * (18 + q * 30), 1.8, OIL, Math.sin(Math.PI * q)); } ell(140, 246, 36, 5); fill(`rgba(${OIL},0.6)`); wom(38, 206, 7); vase(36, 238, 0.55, { rot: 1.4, full: 0 });
      for (let n = 0; n < 8; n++) { const P = [], top = k * 1.1 - n * 0.02; for (let q = 0; q <= Math.min(1, top); q += 0.05) P.push([lerp(100, 288, q), lerp(182, 172, q) - Math.sin(q * Math.PI) * (18 + n * 6) + Math.sin(q * 9 + now + n) * 3]); if (P.length > 1) line(P, OIL, 0.6 - n * 0.04, 1.5); }
    },
    memory({ s, now }) {
      sky(1); const k = ramp(s, 0.6, 7); for (const [y, c] of [[112, '#18233f'], [140, '#1a2644'], [172, '#1c2a4a']]) { hills(y, L - 60 + y, R + 60, 0.8); g.fillStyle = c; g.fillRect(L, y - 0.5, R - L, 500); } const H = []; for (let r = 0; r < 4; r++) for (let n = 0; n < 11; n++) { const [a, b] = RND[r * 11 + n + 20]; H.push([-360 + n * 106 + a * 36 + (r % 2) * 46, 120 + r * 29 + b * 6, 0.24 + r * 0.12]); }
      for (const [x, y, z] of H) { const d = Math.hypot((x - 200) / 520, (y - 232) / 150), q = ramp(k, d * 0.75, d * 0.75 + 0.2); if (y > 196 && Math.abs(x - 200) < 70) continue; house(x, y, z, now, { stair: 0, lit: 0.1 + 0.9 * q }); if (q > 0.01) wom(x + 34 * z, y + 4 * z, 2.4 + z * 4, q); }
      for (let n = 0; n < 13; n++) { const t = Math.PI * (1.03 + (n / 12) * 0.94), P = []; for (let q = 0; q <= k + 0.001; q += 0.04) P.push([200 + Math.cos(t) * q * 420 + Math.sin(q * 9 + now + n) * 6, 222 + Math.sin(t) * q * 118 + Math.sin(q * 7 + now * 0.8 + n * 2) * 4]); if (P.length > 1) line(P, n % 2 ? OIL : '244,214,196', 0.7, 1.5); } // 香气一直飘到最远的人家
      haze(200, 232, 90, 50, 1, OIL); vase(178, 248, 0.72, { rot: 1.35, full: 0.4 }); ell(236, 246, 34, 5); fill(`rgba(${OIL},0.75)`);
    },
    judas({ s, now }) {
      sky(0.9); moon(62, 40, 13); far(150, 0.7); ground(156, '#161d39'); house(72, 196, 1.25, now, { stair: 0, lit: 1 }); for (const [x, y] of [[104, 208], [44, 208]]) dis(x, y, 4.4, 0.8); colonnade(268, R, 204, 104, 40); box(252, 204, 700, 8, '#39425f', STONE, 1, 1.2);
      for (const [x, y] of [[300, 192], [324, 186], [350, 192], [372, 186]]) priest(x, y, 5.6); const t = ramp(s, 0.2, 4.6), P = curve([90, 214], [150, 262], [210, 250], [274, 222]), [x, y] = P(t); road(P, 20, 20); prints(P, t, '222,142,150', 1.1); judas(x, y - 6, now, ramp(t, 0.05, 0.6), 6.4); // 从亮着灯的屋子走到柱廊的暗处
      const k = ramp(s, 4.2, 5.4); say(274, 216, -0.9, now, '222,142,150', k, 44, 12, 0.5);
    },
    scale({ s, now }) {
      room(now, { FY: 250 }); lamp(40, 92, now, 1, 1); seg(24, 98, 60, 98, WOOD, 1, 3); quad([[-60, 176], [460, 176], [520, 262], [-120, 262]], '#4a3a30', GOLD, 1, 1.5); const done = ramp(s, 5.6, 6.6), N = cl((s - 0.5) / 5) * 30, d = lerp(0.2, 0, cl(N / 30)); // 天平：一边是石头砝码，一边一块一块加银子，加到平为止；称好的三十块一排十块摆开
      const bx = 116, by = 78; seg(bx, 172, bx, by, WOOD, 1, 5); box(bx - 26, 168, 52, 8, '#5a4028', WOOD, 1, 1.3); at(bx, by, -d, () => { box(-76, -3, 152, 6, '#8a6c38', GOLD, 1, 1.3); }); ell(bx, by, 5, 5); fill('#d9ae5c'); ink('255,240,204', 1, 1.1); for (const e of [-1, 1]) { const x = bx + Math.cos(d) * 72 * e, y = by - Math.sin(d) * 72 * e; const Y = y + 52; for (const f of [-22, 0, 22]) seg(x, y, x + f, Y, '214,190,140', 1, 1.2); if (e < 0) { shape([[x - 13, Y], [x - 16, Y - 13, x, Y - 15], [x + 16, Y - 13, x + 13, Y]]); g.closePath(); fill('#4a5270'); ink(STONE, 1, 1.3); } else for (let n = 0; n < Math.min(9, N / 3.2); n++) coin(x - 12 + (n % 4) * 8, Y - 2 - Math.floor(n / 4) * 4, 6); ell(x, Y, 27, 7, 0, 0, Math.PI); fill('#8a6c38'); ink(GOLD, 1, 1.4); seg(x - 27, Y, x + 27, Y, GOLD, 1, 1.6); }
      for (let n = 0; n < Math.floor(N + 0.001); n++) { const r = Math.floor(n / 10), c = n % 10, q = ramp(s, 0.5 + n / 6, 0.9 + n / 6); fade(q, () => coin(112 + c * 20 - r * 4, 200 + r * 20 - (1 - q) * 20, 8.4)); } for (const [x, y] of [[222, 140], [252, 134], [284, 138]]) priest(x, y, 6); judas(344, 148, now, 1, 7); if (done > 0) rings(344, 148, 0, FOE); // 三十块
    },
    lurk({ s, now }) {
      sky(1); moon(318, 40, 12); far(120, 0.6); wall(L, 74, 1240, 108, '#28324f', 15); box(L, 66, 1240, 9, '#4a5170', STONE, 1, 1.3); for (const x of [70, 186, 302]) { box(x, 108, 36, 74, '#0b1122', STONE, 1, 1.5); box(x - 6, 100, 48, 8, '#5a4430', WOOD, 1, 1.1); } ground(182, '#1b2443'); // 他们在前面走；后面那一点隔着几步跟着，等没有人的时候
      const t = ramp(s, 0, 7), X = lerp(150, 292, t); gold(X, 214, now, 8); [[-22, 2], [-34, 16], [20, 12], [-10, 24], [30, -4], [-42, -6], [8, 30]].forEach(([a, b], n) => (n ? dis : peter)(X + a, 214 + b, 4.6)); const j = lerp(10, 176, t) + Math.sin(s * 2) * 8; prints((q) => [lerp(-20, j - 8, q), 252], 1, '222,142,150', 1, 0.08); judas(j, 238, now, 1, 6); purse(j - 4, 262, 0.62, 1); gaze(j + 10, 236, X - 20, 218, '236,110,100', 0.95, 0.05, 0.95, 8);
    },
    leaven({ s, now }) {
      room(now, { FY: 184, door: 46, open: 0.4 }); lamp(300, 104, now, 1, 1); seg(284, 110, 318, 110, WOOD, 1, 3); const k = ramp(s, 0.4, 3), b = ramp(s, 2.2, 6); // 发面的那一盆端出门去；泥炉上烤的只剩薄饼
      const px = lerp(150, 52, k), py = lerp(236, 206, k); fade(1 - 0.75 * ramp(k, 0.7, 1), () => { shape([[px - 24, py - 14], [px - 22, py + 6, px, py + 6], [px + 22, py + 6, px + 24, py - 14]]); g.closePath(); fill('#5a4434'); ink('236,196,140', 1, 1.4); ell(px, py - 15, 22, 11 + Math.sin(now * 1.4)); fill('#e2d2ae'); ink('255,246,220', 1, 1.2); for (const [e, f] of [[-9, -17], [2, -20], [10, -15]]) { ell(px + e, py + f, 2.4, 1.7); ink('150,120,80', 0.9, 0.9); } }); wom(px + 34, py - 8, 6.4);
      const ox = 246, oy = 236; haze(ox, oy - 26, 90, 60, 0.9, '244,150,76'); shape([[ox - 52, oy], [ox - 50, oy - 44, ox, oy - 46], [ox + 50, oy - 44, ox + 52, oy]]); g.closePath(); fill('#6a4632'); ink('236,176,120', 1, 1.6); box(ox - 13, oy - 18, 26, 18, '#1a0c08', '236,176,120', 1, 1.2); for (let n = 0; n < 5; n++) { const e = ox - 10 + n * 5, h = 9 + Math.sin(now * 7 + n * 2) * 3; shape([[e - 3, oy], [e - 3, oy - h * 0.6, e, oy - h], [e + 3, oy - h * 0.6, e + 3, oy]]); fill(n % 2 ? 'rgba(255,214,130,0.95)' : 'rgba(236,130,66,0.95)'); } flat(ox, oy - 46, 26, 0.3); wom(322, 206, 6.4); for (let n = 0; n < 7; n++) { const q = cl(b * 7 - n); if (q > 0) fade(q, () => flat(lerp(ox, 344, q), lerp(oy - 46, 252 - n * 4.4, q) - Math.sin(q * Math.PI) * 18, 24, 0.3)); }
    },
    certain({ s, now }) {
      sky(0.8); dawn(0.2); far(74, 0.6); ground(80, '#1b2443'); const H = [[-100, 150, 1.1], [18, 146, 1.1], [136, 142, 1.05], [276, 144, 1.2], [400, 150, 1.1], [520, 150, 1.1]], t = ramp(s, 0.6, 4), k = ramp(s, 4.2, 6.2); H.forEach(([x, y, z], n) => house(x, y, z, now, { stair: n === 3 ? 1 : 0, lit: n === 3 ? 0.3 + 0.7 * k : 0.25, up: n === 3 ? 1 : 0 })); // 一条街那么多门，走到其中一家门口，门就亮了
      const P = curve([24, 262], [100, 214], [200, 252], [274, 172]); road(P, 34, 20); gold(24, 246, now, 8); [[-6, 232], [-14, 256], [54, 262]].forEach(([x, y]) => dis(x, y, 4.8)); haze(276, 126, 80 * k + 1, 56 * k + 1, k); prints(P, t, LAMP, 1, 0.045); for (let n = 0; n < 3; n++) { const [x, y] = P(Math.max(0.08, t * 0.94 - n * 0.07)); dis(x, y - 7, 5.4); } if (k > 0) { say(262, 160, -1.1, now, GOLD, k, 34, 10, 0.5); one(277, 134, '150,206,196', 5, k); } say(24, 246, -0.4, now, GOLD, 1 - ramp(s, 2, 3), 50, 14, 0.4);
    },
    upper({ s, now, p, B }) { cam(p, () => {
      const lit = p.lit, X = [46, 200, 354]; g.fillStyle = '#1a2342'; g.fillRect(L, -400, R - L, 1100); room(now, { FY: 150, win: 200, view: () => { sky(1); K.moon(200, 96, 0.9); } }); g.fillStyle = `rgba(5,8,20,${0.55 * (1 - lit)})`; g.fillRect(L, -400, R - L, 1100); for (const [n, x] of [[0, 92], [1, 308]]) { const q = B.at.startsWith('楼上') ? ramp(s, 0.8 + n, 2 + n) : 1; seg(x, 196, x, 120, WOOD, 1, 3.4); seg(x - 10, 197, x + 10, 197, WOOD, 1, 3); lamp(x, 115, now, lit * q, 1.2); } haze(200, 190, 250, 100, 0.8 * lit);
      const T = (n) => { const t = n / 12; return n < 7 ? [68 + n * 44, 176] : [84 + (n - 7) * 58, 246]; }, S = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(T); if (B.at.startsWith('楼上')) S.forEach(([x, y], n) => fade(ramp(s, 1.4 + n * 0.2, 2.2 + n * 0.2), () => cushion(x, y + 7, 18, ['#5a3a48', '#3f4a6a', '#5a4a34'][n % 3]))); else S.forEach(([x, y], n) => cushion(x, y + 7, 18, ['#5a3a48', '#3f4a6a', '#5a4a34'][n % 3])); board(200, 210, 132, 32);
      const ly = B.at.startsWith('预备了逾越') ? (n) => ramp(s, 0.4 + n * 0.7, 1.4 + n * 0.7) : () => p.lay; [() => { flat(110, 208, 15); flat(110, 204, 15); }, () => { ell(200, 208, 34, 9); fill('#5a4434'); ink('236,196,140', 1, 1.2); shape([[180, 206], [182, 192, 202, 191], [219, 191, 222, 201], [230, 199], [232, 204], [222, 208], [200, 212, 180, 206]]); g.closePath(); fill('#8a5230'); ink('250,190,130', 1, 1.3); }, () => { flat(290, 208, 15); flat(290, 204, 15); }, () => { cup(150, 214, 0.7); cup(252, 214, 0.7); }, () => jar(322, 224, 32, 1), () => { ell(150, 200, 14, 4); fill('#5a4434'); ink('236,196,140', 1, 1); for (let n = 0; n < 6; n++) seg(142 + n * 3, 199, 139 + n * 4.4, 189, '150,206,140', 1, 1.5); }].forEach((f, n) => { const q = ly(n); if (q > 0.01) fade(q, () => { g.save(); g.translate(0, -(1 - q) * 20); f(); g.restore(); }); });
      if (B.at.startsWith('预备了逾越')) { dis(lerp(60, 330, 0.5 + 0.5 * Math.sin(s * 1.1)), 172, 5.8); dis(lerp(330, 70, 0.5 + 0.5 * Math.sin(s * 0.9)), 246, 5.8); } if (B.at.startsWith('楼上')) { dis(-10 + 40 * ramp(s, 0.2, 2), 232, 5.8); dis(-34 + 40 * ramp(s, 0.2, 2), 240, 5.8); }
      if (p.sit > 0.01) { const isIn = B.at.startsWith('一起靠着'); S.forEach(([x, y], n) => { const q = isIn ? ramp(s, n * 0.22, 2.6 + n * 0.22) : 1, X0 = lerp(-60 - n * 16, x, q), Y0 = lerp(236, y, q); if (n === 3) return; const i = n > 3 ? n - 1 : n, id = n === 2 ? 0 : n === 5 ? 1 : 5; const turn = p.ask * Math.max(0, 1 - Math.abs(((s * 2) % 13) - i) * 1.1); if (p.ask > 0.1 && turn > 0) { haze(X0, Y0, 34, 28, turn, id ? LAMP : PETER); say(X0, Y0, Math.atan2(170 - Y0, 200 - X0), now * 1.6, id ? LAMP : PETER, turn, 34, 9, 0.5); } if (id === 1 && (p.one > 0.3 || p.ask > 0.3)) judas(X0, Y0, now, 0.8, 5.2); else if (id === 0) peter(X0, Y0, 5.6 + turn, lerp(1, 0.7, p.ask)); else dis(X0, Y0, 5.2 + turn, lerp(1, 0.7, p.ask)); if (p.ask > 0.05) ring(X0, Y0, 9, PALE, p.ask * 0.5, 1); }); { const q = isIn ? ramp(s, 0, 3) : 1; gold(lerp(-40, 200, q), lerp(236, 174, q), now, 8); }
        if (p.one > 0.01) for (let n = 0; n < 4; n++) { const q = (now * 0.2 + n / 4) % 1; ell(200, 190, 26 + q * 150, 10 + q * 58); ink(GOLD, 0.8 * p.one * (1 - q), 1.5); } }
    }); },
    dip({ s, now }) {
      g.fillStyle = '#3a2c26'; g.fillRect(L, -400, R - L, 1100); for (let n = 0; n < 16; n++) { const P = []; for (let x = L; x <= R; x += 20) P.push([x, -80 + n * 26 + Math.sin(x * 0.02 + n * 2) * 2.4]); line(P, WOOD, 0.24, 1); } haze(200, 150, 260, 170, 0.8); // 从上面看桌子：一个盘子，两边各伸来一块饼
      ell(200, 158, 92, 62); fill('#2a1c18'); ell(200, 152, 92, 62); fill('#7a5638'); ink('244,206,150', 1, 2.4); ell(200, 154, 72, 46); fill('#5a2f28'); ink('244,206,150', 0.7, 1.3); for (let n = 0; n < 13; n++) { const [a, b] = RND[n + 5], t = a * TAU, q = Math.sqrt(b); ell(200 + Math.cos(t) * 60 * q, 154 + Math.sin(t) * 36 * q, 3.4, 2); fill('rgba(214,140,90,0.7)'); } for (let n = 0; n < 3; n++) { const q = (now * 0.3 + n / 3) % 1; ell(200, 154, 10 + q * 54, 6 + q * 34); ink('240,180,130', 0.6 * (1 - q) * ramp(s, 2.6, 3.4), 1.2); }
      const k = ramp(s, 0.6, 3), bit = (x, y, r) => at(x, y, r, () => { shape([[-30, -8], [-14, -17, 10, -13], [28, -8, 26, 5], [14, 14, -8, 12], [-28, 12, -30, -8]]); g.closePath(); fill('#d9b880'); ink('255,238,200', 1, 1.6); for (const [a, b] of [[-14, -3], [0, 4], [12, -4], [-4, -8]]) { ell(a, b, 3, 2); fill('rgba(140,88,44,0.8)'); } }); const a = lerp(20, 146, k), b = lerp(380, 254, k); shape([[a - 64, 118], [a - 34, 126, a - 22, 140]]); ink(GOLD, 0.9, 2.4); shape([[b + 64, 118], [b + 34, 126, b + 22, 140]]); ink('206,92,86', 0.9, 2.4); bit(a, 148, 0.25); bit(b, 148, Math.PI - 0.25); gold(a - 76, 112, now, 13); judas(b + 76 - 8, 112, now, 1, 11);
    },
    rabbi({ s, now, p }) { aim(p);
      g.fillStyle = '#161d38'; g.fillRect(L, -400, R - L, 1100); haze(120, 130, 190, 150, 0.9); haze(296, 136, 130, 110, 0.7, '150,26,34'); quad([[-60, 206], [460, 206], [540, 330], [-140, 330]], '#4a3a30', GOLD, 1, 1.6); ell(200, 244, 60, 17); fill('#7a5638'); ink('244,206,150', 1, 1.6); ell(200, 243, 46, 11); fill('#5a2f28'); flat(94, 246, 28); cup(306, 256, 1); purse(356, 252, 0.8, 1); // 两点光隔着桌子对着：问的话过来，原样又回去
      const b = p.back; gold(118, 142, now, 14); judas(292, 146, now, 1, 12); for (let n = 0; n < 5; n++) { const q = (now * 0.26 + n / 5) % 1, x = b > 0.5 ? lerp(146, 266, q) : lerp(266, 146, q), a = Math.sin(Math.PI * q), d = b > 0.5 ? -1 : 1; if (b > 0.5) { light(x, 143, 2.2 + 2 * q, GOLD, a); continue; } g.beginPath(); for (let m = -7; m <= 7; m++) g.lineTo(x - d * (15 - Math.cos(m * 0.18) * 15) * -1, 144 + m * lerp(3, 4.4, b > 0.5 ? q : 1 - q)); ink(b > 0.5 ? GOLD : '236,120,116', a, 2.4); } if (b > 0.02) { haze(280, 146, 40, 34, b * 0.9); }
      g.restore();
    },
    round({ s, now, p }) { aim(p);
      g.fillStyle = '#1b2340'; g.fillRect(L, -400, R - L, 1100); for (let n = -14; n < 30; n++) seg(200 + n * 30, -200, 200 + n * 30, 420, STONE, 0.1, 1); for (let n = -3; n < 12; n++) seg(L, n * 30, R, n * 30, STONE, 0.1, 1); haze(200, 140, 260, 190, 0.8); // 从上往下看：十三个人围着
      box(118, 92, 164, 96, '#4a3a30', GOLD, 1, 1.6); for (const e of [111, 130, 149, 169]) seg(120, e, 280, e, WOOD, 0.35, 0.9); const br = p.cup > 0 ? 1 : ramp(s, 1, 6.6), cp = p.cup > 0 ? ramp(s, 1, 6.2) : 0; const C = [200, 140], pos = []; twelve(now, 200, 140, 124, 98, (n, x, y, t) => pos.push([x, y, t]));
      gold(200, 140 - 6, now, 9); pos.forEach(([x, y, t], n) => { at(x + Math.cos(t) * 17, y + Math.sin(t) * 13, t, () => { box(-10, -13, 20, 26, ['#5a3a48', '#3f4a6a', '#5a4a34'][n % 3], '220,170,150', 0.85, 1); seg(-5, -12, -5, 12, '220,170,150', 0.5, 0.9); seg(5, -12, 5, 12, '220,170,150', 0.5, 0.9); }); const got = ramp(br, n * 0.06, 0.3 + n * 0.06); if (got > 0) { const u = [lerp(200, x - Math.cos(t) * 21, got), lerp(158, y - Math.sin(t) * 21, got)]; at(...u, n * 1.7, () => { shape([[-9, -3], [-4, -8, 4, -6], [10, -3, 7, 4], [0, 8, -7, 5]]); g.closePath(); fill('#d9b880'); ink('255,238,200', 1, 1.2); }); } const had = cl(cp * 12 - n); person(n === 0 ? 0 : n === 1 ? 1 : 5, x, y, now, 5.6); if (had > 0) haze(x, y, 26, 22, had, '236,90,90'); });
      if (br < 0.9) fade(1 - br, () => flat(200, 160, 22, 0.8)); if (p.cup > 0.01) { const f = cl(cp * 1.02) * 12, i = Math.min(11, Math.floor(f)), e = ramp(f - i, 0, 1), A = i ? pos[i - 1] : [200, 158, 0], Z = pos[i], q = (V) => [V[0] - (V[0] - 200) * 0.3, V[1] - (V[1] - 140) * 0.3], [ax, ay] = i ? q(A) : A, [bx, by] = q(Z); const r = ramp(s, 6.2, 7.8), x = lerp(lerp(ax, bx, e), 246, r), y = lerp(lerp(ay, by, e), 146, r); haze(x, y, lerp(30, 60, r), lerp(24, 40, r), p.cup, '220,90,90'); cup(x, y + 10, lerp(0.9, 1.5, r) * p.cup); }
      g.restore();
    },
    many({ s, now }) {
      sky(1); hills(118, L, R, 0.7); g.fillStyle = '#141b36'; g.fillRect(L, 117, R - L, 500); const k = ramp(s, 1.2, 6.8); at(200, 84, ramp(s, 0.4, 1.8) * 1.2, () => cup(0, 0, 1.9, 1)); haze(200, 76, 90, 60, 0.8); gold(152, 62, now, 9); if (s > 1.4) { const h = ramp(s, 1.4, 2.2); shape([[226, 68], [236, 76, 236, lerp(76, 128, h)]]); ink(WINE, 1, 6); shape([[226, 68], [236, 76, 236, lerp(76, 128, h)]]); ink('224,120,116', 1, 1.4); }
      // 流下来，成了一条河，流过许许多多的人中间；流到谁，谁就亮
      const X = (y) => 236 + Math.sin((y - 126) * 0.034) * -58, end = lerp(126, 306, k), A = [], B = []; for (let y = 126; y <= end; y += 4) { const w = 4 + (y - 126) * 0.13; A.push([X(y) - w, y]); B.push([X(y) + w, y]); } if (A.length > 1) { path([...A, ...B.slice().reverse()]); g.closePath(); fill('#7a2f3a'); ink('224,120,116', 1, 1.5); for (let n = 0; n < 14; n++) { const q = (now * 0.12 + n / 14) % 1, y = lerp(130, 300, q); if (y < end - 4) seg(X(y) - 3 - q * 9, y, X(y) + 4 + q * 9, y + 2, '244,170,160', 0.7, 1.1); } }
      for (let n = 0; n < 100; n++) { const [a, b, c] = RND[n + 60], y = 134 + ((n % 10) / 10) * 130 + b * 10, z = 0.6 + (y - 126) / 160, x = 200 + (((n * 0.618 + a * 0.1) % 1) - 0.5) * 1100, w = 14 + (y - 126) * 0.2; if (Math.abs(x - X(y)) < w) continue; const on = ramp(end, y + Math.abs(x - X(y)) * 0.16, y + 14 + Math.abs(x - X(y)) * 0.16); one(x, y, on > 0.5 ? '255,222,190' : LAMP, 3 * z + on, lerp(0.35, 1, on)); }
    },
    newwine({ s, now }) {
      sky(1); far(200, 0.7); ground(206, '#151d38'); const k = ramp(s, 0.8, 5.4); { const V = (x) => 34 + Math.sin(x * 0.02) * 7; const P = []; for (let x = L; x <= R; x += 10) P.push([x, V(x)]); line(P, '120,92,62', 1, 4.4); for (let x = L + 8, n = 0; x < R; x += 34, n++) { at(x, V(x) - 2, Math.sin(n) * 0.5, () => { shape([[0, 6], [-15, 4, -13, -7], [-7, -6, -5, -14], [0, -9, 5, -14], [7, -6, 13, -7], [15, 4, 0, 6]]); g.closePath(); fill('#2c4a3e'); ink('150,206,150', 1, 1.1); }); if (n % 2 && (x < 100 || x > 300)) for (let r = 0; r < 4; r++) for (let q = 0; q < 4 - r; q++) { ell(x + 14 + (q - (3 - r) / 2) * 7, V(x) + 14 + r * 6.4, 3.9, 3.9); fill('#6a2f4a'); ink('226,130,160', 0.9, 0.9); } } }
      kdoor(200, 216, 1.06, k, () => { quad([[-46, -44], [46, -44], [56, -22], [-56, -22]], '#8a6c38', '255,240,200', 1, 1.4); for (const e of [-34, -12, 12, 34]) cup(e, -28, 0.55); for (let n = 0; n < 9; n++) light(-46 + n * 11.5, -54 - (n % 2) * 5, 3.4, LAMP, 1); for (let n = 0; n < 7; n++) light(-42 + n * 14, -10 + (n % 2) * 3, 3.6, LAMP, 1); }); // 门里是筵席；他手边这一杯先扣在地上
      const x = lerp(92, 104, k); gold(x, 226, now, 8); at(x + 32, 246, Math.PI * ramp(s, 0.4, 2), () => { g.translate(0, 9 - 18 * ramp(s, 0.4, 2) * 0 ); cup(0, 0, 0.9); }); for (let n = 0; n < 6; n++) dis(262 + (n % 3) * 26, 234 + Math.floor(n / 3) * 16, 5); gaze(x + 10, 216, 176, 170, GOLD, k, 0.1, 0.9, 6);
    },
    hymn({ s, now }) {
      sky(1); moon(318, 44, 18); far(160, 0.6); const H = (x) => 204 + 34 * Math.exp(-(((x - 170) / 60) ** 2)) - 74 * Math.exp(-(((x - 390) / 120) ** 2)) - 40 * Math.exp(-(((x - 620) / 120) ** 2)); { const P = []; for (let x = L; x <= R; x += 5) P.push([x, H(x)]); jerusalem(10, 206, 0.6, now, { lit: 0.5 }); path(P); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#1a2644'); path(P); ink(LAMP, 0.8, 1.4); } for (const [x, k] of [[330, 0.9], [368, 1.05], [410, 1], [300, 0.7], [470, 1], [560, 1], [650, 1.1]]) olive(x, H(x) + 4, k, now);
      const t = ramp(s, 0, 7), X = (d) => lerp(76, 286, t) - d; for (let n = 11; n >= 0; n--) { const x = X(18 + n * 12), y = H(x) - 3 + (n % 2) * 8; (n === 1 ? peter : dis)(x, y, 4.4); if (n % 2 === 0) for (let m = 0; m < 3; m++) { const q = (now * 0.4 + m / 3 + n * 0.13) % 1; g.beginPath(); g.arc(x, y - 4, 7 + q * 26, Math.PI * 1.25, Math.PI * 1.75); ink(n % 4 ? HOLY : LAMP, 0.95 * Math.sin(Math.PI * q), 1.5); } } gold(X(0), H(X(0)) - 4, now, 6.4); for (let q = 70, n = 0; q < X(30); q += 10, n++) { ell(q, H(q) + 14 + (n % 2) * 4, 2, 1.2); fill(`rgba(${LAMP},0.4)`); }
    },
    scatter({ s, now }) {
      sky(0.8); far(140, 0.7); ground(148, '#1a2341'); tufts(166, 90, now, 80); const f = ramp(s, 1, 2.2), k = ramp(s, 1.8, 6.4); // 牧人的杖倒下，羊往四面跑
      at(200, 214, f * 1.45, () => { seg(0, 0, 0, -62, WOOD, 1, 4); g.beginPath(); g.arc(8, -62, 8, Math.PI, Math.PI * 2.4); ink(WOOD, 1, 4); }); if (f > 0) { haze(200, 200, 70, 44, 0.8 * Math.sin(Math.PI * cl(f)) + 0.2, FOE); for (let n = 0; n < 5; n++) seg(214 + n * 7, 130 + n * 4, 196 + n * 5, 158 + n * 4, FOE, Math.sin(Math.PI * cl((s - 0.8) / 1.4)), 2); } gold(176, 208, now, 8, lerp(1, 0.4, f), 1);
      const E = [[-70, 190], [20, 176], [66, 256], [150, 168], [290, 172], [380, 200], [340, 250], [470, 180], [232, 262], [-20, 244], [430, 262]]; E.forEach(([ex, ey], n) => { const t = (n / 11) * TAU, x0 = 200 + Math.cos(t) * 62, y0 = 222 + Math.sin(t) * 24, x = lerp(x0, ex, k), y = lerp(y0, ey, k); at(x, y, 0, () => { g.scale(ex < 200 ? -1 : 1, 1); sheep(0, 0, lerp(0.7, 0.62 + (ey - 160) * 0.003, k), k > 0.01 && k < 0.99 ? s * 14 + n : n); }); });
    },
    galilee({ s, now }) {
      const d = ramp(s, 0, 6); day(lerp(0.2, 0.75, d)); hills(104, L, R, 1); g.fillStyle = '#1c2a4c'; g.fillRect(L, 103, R - L, 500); shape([[196, 122], [250, 106, 320, 112], [400, 116, 392, 134], [350, 152, 270, 148], [200, 146, 196, 122]]); g.closePath(); fill('#2f5a8e'); ink('176,214,252', 1, 1.6); for (let n = 0; n < 5; n++) seg(240 + n * 22, 122 + (n % 3) * 8, 262 + n * 22, 122 + (n % 3) * 8, '176,214,252', 0.7, 1); for (const [x, y, z] of [[322, 110, 0.26], [346, 113, 0.32], [374, 112, 0.28], [402, 118, 0.34]]) house(x, y, z, now, { stair: 0, lit: 1 }); at(286, 134, 0, () => { g.scale(0.22, 0.22); K.ship({ sail: 1 }); }); // 北边的湖，他们的家乡
      const P = curve([10, 296], [160, 270], [40, 190], [232, 152]); road(P, 40, 7); const t = lerp(0.2, 0.96, ramp(s, 0.2, 7)), [x, y] = P(t); haze(x, y - 8, 90 - 40 * t, 70 - 30 * t, 1); prints(P, t, GOLD, 1.1, 0.04); gold(x, y - 7, now, 8.4 - t * 3); for (let n = 0; n < 11; n++) { const q = ramp(s, 1.4, 7) * 0.46 - n * 0.032 + 0.08, [u, v] = P(Math.max(0.01, q)); (n === 0 ? peter : dis)(u + ((n % 3) - 1) * 9, v - 6, 5.4 - q * 1.6); }
    },
    boast({ s, now, p }) {
      grove(now, 316); const a = p.all, u = p.up; gold(248, 208, now, 8); [[60, 206], [84, 228], [40, 232], [110, 244], [70, 250], [140, 226], [118, 208], [30, 212], [150, 250], [92, 200]].forEach(([x, y], n) => { const k = a * ramp(s, 2.6 + n * 0.2, 3.6 + n * 0.2); dis(x + k * 16, y, 5 + k * 0.6); if (k > 0) say(x + k * 16, y, Math.atan2(208 - y, 248 - x), now + n * 0.4, LAMP, k, 30, 8, 0.45); }); const x = lerp(128, 204, u); prints((q) => [lerp(126, x - 8, q), 232], u, PETER, 1, 0.12); haze(x, 218, 50 * u + 20 * a, 40 * u + 16 * a, u, PETER); peter(x, 218, 6.4 + a * 2); for (let n = 0; n < 12; n++) { const q = (now * (0.3 + a * 0.2) + n * 0.618) % 1, [b] = RND[n + 5]; light(x + (b - 0.5) * 34 + q * 10, 208 - q * lerp(34, 64, a), 2.6 + a - q, PETER, u * Math.sin(Math.PI * (0.1 + 0.9 * q))); }
    },
    thrice({ s, now }) {
      sky(1); moon(46, 38, 12); far(170, 0.6); ground(176, '#141c37'); wall(L, 122, 1240, 58, '#26304e', 12); box(L, 115, 1240, 8, '#39425f', STONE, 1, 1.3); // 三次不认，一次比一次暗；然后墙上的鸡才叫
      const T = [1, 2.6, 4.2], X = [90, 180, 270], F = [[0, 30], [0.9, 90], [1.8, 96], [2.5, 180], [3.4, 186], [4.1, 270], [5, 276], [6.4, 330]]; let x = 30; for (let n = 0; n < F.length - 1; n++) if (s >= F[n][0]) x = lerp(F[n][1], F[n + 1][1], ramp(s, F[n][0], F[n + 1][0])); X.forEach((q, i) => { const k = ramp(s, T[i], T[i] + 0.5); if (k <= 0) return; g.setLineDash([4, 3]); ring(q, 222, 15, PETER, k, 2); g.setLineDash([]); ell(q, 222, 7, 7); fill(`rgba(60,34,36,${k * 0.8})`); say(q, 222, Math.PI * 0.1, now + q, FOE, k * (1 - ramp(s, T[i] + 0.9, T[i] + 1.5)), 30, 8, 0.5); }); for (let q = 34, n = 0; q < x - 6; q += 12, n++) { ell(q, 246 + (n % 2) * 4, 2.6, 1.5); fill(`rgba(${PETER},0.65)`); } peter(x, 222, lerp(7.6, 4.6, (x - 30) / 300), lerp(1, 0.55, (x - 30) / 300)); gold(14, 204, now, 7, 1, 1);
      const c = ramp(s, 5.6, 6.4); rooster(330, 115, 1.05, 0.02 + c * 0.98, now); if (c > 0) for (const e of [1.08, 1.4]) say(306, 54, Math.PI * e, now * 1.5 + e, SUN, c, 50, 7, 0.5);
    },
    garden({ s, now, p }) {
      cam(p, () => {
        grove(now); olive(10, 222, 1.7, now); olive(392, 232, 1.7, now); olive(262, 186, 1.1, now); [[26, 206], [54, 200], [82, 208], [36, 230], [66, 224], [96, 232], [50, 248], [84, 250]].forEach(([x, y]) => { mat(x, y + 10, 12, 0.6); dis(x, y, 4.6); });
        const E = [[142, 220, 0], [166, 234, 1], [186, 218, 1]], gx = lerp(lerp(116, 190, p.trio), 308, p.out), gy = lerp(206, 216, p.down) - (p.out > 0.1 && p.out < 0.5 ? 14 : 0), S = p.sl; E.forEach(([x, y, n], i) => { const X = lerp(98 + i * 8, x, p.trio), Y = lerp(212 + i * 8, y, p.trio) + S * 4, b = 1 + 0.08 * Math.sin(now * 1.4 + i) * S; (n ? dis : peter)(X, Y, 5.4 * b, lerp(1, 0.38, S)); if (S > 0.05) { mat(X, Y + 11, 13 * S, S); } if (p.lids > 0.02) { const q = 0.55 + 0.45 * Math.sin(now * 0.9 + i * 2); ell(X, Y, 30, 20); fill(`rgba(8,12,28,${0.5 * p.lids * q})`); for (let m = 0; m < 3; m++) { const u = (now * 0.22 + m / 3 + i * 0.2) % 1; ell(X, Y - 26 + u * 24, 22 - u * 5, 3); fill(`rgba(52,66,112,${0.8 * p.lids * Math.sin(Math.PI * u)})`); } } });
        if (p.out > 0.3) for (let x = 204, n = 0; x < gx - 12; x += 11, n++) { ell(x, 228 + (n % 2) * 4, 2.4, 1.4); fill(`rgba(${GOLD},0.6)`); if (S > 0.5) { ell(x + 4, 238 + (n % 2) * 4, 2.4, 1.4); fill(`rgba(${GOLD},0.45)`); } }
        if (p.heavy > 0.02) { const h = p.heavy; for (const [dx, dy, w, v] of [[-34, -44, 84, 40], [30, -52, 96, 46], [4, -30, 74, 30], [-6, -66, 110, 40]]) haze(gx + dx + Math.sin(now * 0.5 + dx) * 3, gy + dy, w, v, 1.5 * h, '4,5,14'); } // 沉甸甸的东西压在他上面
        const d = p.down; if (d > 0.02) { haze(gx, gy + 6, 70 * d, 18 * d, d); at(gx, gy + 6 * d, 0, () => { g.scale(1 + d * 0.9, 1 - d * 0.42); light(0, 0, 7.4, GOLD, 1); }); g.beginPath(); g.moveTo(gx - 34, gy + 12); g.quadraticCurveTo(gx, gy + 18, gx + 34, gy + 12); ink(GOLD, d * 0.8, 1.5); } else gold(gx, gy, now, 7.4);
        if (p.foes > 0.01) { for (let n = 0; n < 15; n++) { const [a, b] = RND[n + 40], x = lerp(560, 312, p.foes) + n * 9 + a * 6, y = 178 + (n % 3) * 9 + b * 4; foe(x, y, 3.2); if (n % 2) seg(x + 3, y + 4, x + 6, y - 11, WOOD, 1, 1.6); } judas(lerp(520, 296, p.foes), 190, now, 1, 4); say(gx, gy, 0.1, now, GOLD, p.foes, 40, 14, 0.4); }
      });
    },
    takecup({ s, now, p, B }) {
      sky(1); far(196, 0.6); ground(202, '#131b35'); olive(24, 214, 1.8, now); olive(382, 220, 1.7, now); haze(200, -30, 260, 120, 0.9); const two = B.at.startsWith('如果这杯'), k = two ? 1 : ramp(s, 0.6, 3), d = two ? 0.42 + 0.58 * ramp(s, 0.8, 4) : 0.42 * ramp(s, 4, 7), sip = two ? ramp(s, 4, 6.8) : 0; // 第一次：杯悬在上面，他往上推，推着推着停了。第二次：不推了，杯一直落到他跟前
      const cy = lerp(lerp(120, 84, k), 188, d); haze(200, cy - 24, 90, 70, 0.8, WINE); at(200, cy, 0, () => { g.scale(2.4, 2.4); cup(0, 0, 0); }); { const z = 2.6; shape([[200 - 15 * z, cy - 21 * z], [200 - 15 * z, cy - 5 * z, 200 - 6 * z, cy - 3 * z], [200 - 6 * z, cy], [200 + 6 * z, cy], [200 + 6 * z, cy - 3 * z], [200 + 15 * z, cy - 5 * z, 200 + 15 * z, cy - 21 * z]]); g.closePath(); fill('#5a4030'); ink('236,196,140', 1, 1.8); for (const q of [-14, -11]) { g.beginPath(); g.moveTo(200 - 14 * z, cy + q * z); g.quadraticCurveTo(200, cy + (q + 5) * z, 200 + 14 * z, cy + q * z); ink('236,196,140', 0.5, 1); } ell(200, cy - 21 * z, 15 * z, 4.2 * z); fill('#1c1018'); ink('255,226,170', 1, 1.8); ell(200, cy - 20.4 * z, 13 * z, 3.2 * z); fill(`rgb(${WINE})`); ink('244,150,140', 0.8, 1); }
      const y = 224; if (sip > 0) haze(200, 210, 150 * sip, 100 * sip, 1.2 * sip); light(200, y, 10 + sip * 2, GOLD, 1); ell(200, y + 13, 44, 6); fill(`rgba(${GOLD},0.35)`); for (let n = 0; n < 12; n++) { const q = (now * 0.2 + n * 0.618) % 1, [a] = RND[n + 5]; light(200 + (a - 0.5) * (14 + q * 40), y - 18 - q * 74, 2.6 - q, GOLD, (two ? 0 : 1 - d) * Math.sin(Math.PI * (0.1 + 0.9 * q))); }
    },
    crowd({ s, now, p, B }) {
      const z = 1 + 0.65 * p.kiss, gx = 176, gy = 206; g.save(); g.translate(200 - gx * z + (1 - p.kiss) * (gx - 200) * 1, 0); g.translate(0, 170 - gy * z + (1 - p.kiss) * (gy - 170)); g.scale(z, z); grove(now, 52); olive(8, 222, 1.7, now);
      const f = p.flee, X = [[92, 204, -120, 186], [70, 220, -80, 250], [104, 232, 20, 290], [48, 206, -160, 200], [122, 220, 60, 176], [84, 246, -30, 280], [54, 238, -200, 230], [128, 244, 120, 300], [110, 196, 84, 168], [36, 224, -240, 214], [140, 230, 230, 300]]; X.forEach(([x, y, ex, ey], n) => { const k = B.at.startsWith('门徒都丢下') ? ramp(s, 0.2 + n * 0.12, 5.4 + n * 0.14) : f, u = lerp(x, ex, k), v = lerp(y, ey, k); if (k > 0.03) for (let m = 1; m < 9; m++) { const q = k - m * 0.045; if (q > 0) { ell(lerp(x, ex, q), lerp(y, ey, q) + 6, 2.2, 1.3); fill(`rgba(${n ? LAMP : PETER},${0.7 - m * 0.07})`); } } (n ? dis : peter)(u, v, 4.8, lerp(1, 0.75, k)); });
      const C = p.come, S = p.seize; for (let n = 0; n < 22; n++) { const [a, b, c] = RND[n + 40], r = n % 4, x0 = 232 + Math.floor(n / 4) * 26 + a * 8 + r * 7, y0 = 186 + r * 18 + b * 6, t = (n / 22) * TAU, rr = 34 + (n % 3) * 15, x = lerp(lerp(x0 + 230, x0, C), gx + Math.cos(t) * rr * 1.25, S), y = lerp(y0, gy + 6 + Math.sin(t) * rr * 0.72, S); if (n % 7 === 3) priest(x, y, 4.2); else foe(x, y, 4.2); if (n % 7 !== 3) { if (n % 2) club(x + 7, y + 8, 0.16 + (c - 0.5) * 0.3, 0.5); else sword(x + 7, y + 4, -Math.PI / 2 + (c - 0.5) * 0.4, 0.42); } }
      const jx = lerp(lerp(430, 216, C), 190, p.kiss) + S * 60, k = p.kiss; if (S < 0.9) judas(jx, gy - 1, now, 1, 5.6, 1 - S); gold(gx, gy, now, 7.4, 1, S > 0.5 ? 1 : 2); if (k > 0.4 && S < 0.3) { for (let n = 0; n < 4; n++) { const q = (now * 0.35 + n / 4) % 1; ell(184, gy, 22 + q * 70, 18 + q * 46); ink('230,96,86', (k - 0.4) * 1.5 * (1 - q), 1.9); } }
      if (S > 0.02) { ell(gx + 4, gy + 25, 17, 4); ink('222,190,140', S, 2.2); ell(gx + 7, gy + 26, 11, 2.6); ink('222,190,140', S * 0.8, 1.7); g.beginPath(); g.moveTo(gx + 21, gy + 25); g.quadraticCurveTo(gx + 36, gy + 36, gx + 52, gy + 20); ink('222,190,140', S, 2.2); } g.restore(); // 绳子放在地上，一头牵在兵那里
    },
    signal({ s, now }) {
      sky(0.7); far(150, 0.5); ground(156, '#171c36'); wall(L, 44, 1240, 114, '#202949', 14); const k = ramp(s, 1.2, 4); // 事先说好的暗号：先在暗处比给他们看
      const E = [[60, 226], [84, 200], [116, 188], [284, 188], [316, 200], [340, 226], [96, 246], [306, 246]]; E.forEach(([x, y], n) => { foe(x, y, 5.4); if (n % 2) club(x + 9, y + 10, 0.2, 0.9); else sword(x + 9, y + 5, -Math.PI / 2, 0.7); gaze(x, y, 200, 206, FOE, 0.8, 0.2, 0.75, 5); });
      const a = lerp(150, 187, k); judas(a, 206, now, 1, 7.4); g.setLineDash([4, 3]); ring(212, 204, 9, GOLD, 1, 1.8); ring(212, 204, 17, GOLD, 0.6, 1.3); g.setLineDash([]); if (k > 0.9) for (let n = 0; n < 3; n++) { const q = (now * 0.4 + n / 3) % 1; ring(212, 204, 18 + q * 40, '230,96,86', 1 - q, 2); } { const q = ramp(s, 4, 6); if (q > 0) { ell(212, 240, 22, 5); ink('222,190,140', q, 2.6); ell(216, 241, 14, 3); ink('222,190,140', q, 1.8); g.beginPath(); g.moveTo(234, 240); g.quadraticCurveTo(262, 258, lerp(236, 300, q), lerp(241, 252, q)); ink('222,190,140', q, 2.6); } }
    },
    sword({ s, now }) {
      grove(now, 330); const k = ramp(s, 0.6, 1.8), d = ramp(s, 1.5, 2.6), a = lerp(-2.3, 0.05, k), x = 150, y = 206; haze(258, 210, 70, 50, 0.9 * d, FOE); foe(258, 210, 9, lerp(1, 0.4, d)); g.beginPath(); g.arc(x, y, 82, -2.3, a); ink('240,245,255', 0.9, 5); g.beginPath(); g.arc(x, y, 72, -2.1, a); ink('206,216,238', 0.5, 2); sword(x, y, a, 1.4); folk(x - 24, y + 8, 7); // 一刀：只画刀的弧，和一点暗下去的光
      if (d > 0) for (let n = 0; n < 6; n++) { const q = ramp(d, 0, 1), t = -1.2 + n * 0.32; seg(258 + Math.cos(t) * 16, 206 + Math.sin(t) * 16, 258 + Math.cos(t) * (18 + 16 * q), 206 + Math.sin(t) * (18 + 16 * q), FOE, 0.95, 2); } gold(52, 214, now, 7); for (const e of [32, 72]) foe(e, 220, 4.8); for (let n = 0; n < 5; n++) foe(316 + (n % 3) * 26, 200 + Math.floor(n / 3) * 26, 4.8);
    },
    sheath({ s, now }) {
      grove(now, 330); const k = ramp(s, 0.4, 2.6), b = ramp(s, 3.2, 6); haze(200, 190, 170, 80, 0.6); gold(58, 206, now, 9); say(58, 206, -0.1, now, GOLD, 1 - b, 60, 16, 0.4); folk(116, 226, 7); // 刀推回皮鞘里；凡是刀画出去的那道弧，绕一圈又回到拿刀的人身上
      const sx = 236, sy = 214; g.save(); g.beginPath(); g.rect(L, -100, sx + 34 - L, 600); g.clip(); sword(lerp(150, sx + 18, k), sy, 0, 1.7); g.restore(); shape([[sx + 30, sy - 13], [sx + 90, sy - 12], [sx + 118, sy], [sx + 90, sy + 12], [sx + 30, sy + 13]]); g.closePath(); fill('#5a3a28'); ink('236,186,130', 1, 1.7); for (const e of [54, 70, 86]) seg(sx + e, sy - 11, sx + e, sy + 11, '236,186,130', 0.6, 1.1);
      if (b > 0) { const P = []; for (let q = 0; q <= b; q += 0.03) { const t = lerp(0.15, -Math.PI * 1.0, q); P.push([206 + Math.cos(t) * 90, 200 + Math.sin(t) * 128]); } line(P, '240,245,255', 0.9, 4); line(P.map(([x, y]) => [lerp(206, x, 0.92), lerp(200, y, 0.92)]), '206,216,238', 0.5, 1.6); if (b > 0.9) { ring(116, 226, 15, FOE, 1, 2.2); haze(116, 226, 40, 32, 0.8, FOE); } }
    },
    legions({ s, now }) {
      sky(1); far(206, 0.5); ground(210, '#141c37'); const k = ramp(s, 0.1, 3.2), f = ramp(s, 5, 7); haze(200, 40, 420 * k + 1, 150 * k + 1, 0.9 * k * (1 - f * 0.45), HOLY); // 天上十二列，每一列都数不清；他没有开口，它们就停在那里，没有下来
      for (let c = 0; c < 12; c++) for (let r = 0; r < 11; r++) for (let m = 0; m < 3; m++) { const [a, b] = RND[(c * 33 + r * 3 + m) % 300], q = cl(k * 1.6 - r * 0.05 - (c % 4) * 0.05); if (q <= 0) continue; const e = c - 5.5, z = 1 - r * 0.045; light(200 + e * 33 * (1.05 - r * 0.02) + (m - 1) * 7 * z + (a - 0.5) * 9, 150 - r * 14 + (b - 0.5) * 11 - (1 - q) * 60, 2.5 * z, HOLY, q * (1 - f * 0.4)); } for (let n = 0; n < 11; n++) seg(200 + (n - 5) * 33 , 156, 200 + (n - 5) * 26, 4, HOLY, 0.12 * k, 1);
      gold(200, 226, now, 8.4); ring(200, 226, 32, GOLD, f * 0.8, 1.6); for (let n = 0; n < 14; n++) { const [a, b] = RND[n + 40]; foe(262 + (n % 5) * 24 + a * 8, 218 + Math.floor(n / 5) * 14 + b * 4, 4.2); } for (let n = 0; n < 8; n++) dis(62 + (n % 4) * 24, 226 + Math.floor(n / 4) * 16, 4.4);
    },
    daily({ s, now }) {
      const q = (s / 8) * 3, f = s >= 7.9 ? 0.5 : q % 1, l = Math.sin(f * Math.PI); day(0.2 + 0.6 * l); sun(lerp(20, 380, f), 90 - l * 60, 12, now, cl(l * 3)); far(142); ground(148, '#1f2947'); colonnade(L, 92, 186, 66, 38); colonnade(308, R, 186, 66, 38); temple(200, 200, 0.92, now, { glow: 1, door: 0.4 }); // 太阳一趟一趟过去，他天天都在这里
      haze(200, 226, 130, 60, 1); gold(200, 222, now, 9); for (let n = 0; n < 3; n++) { const u = (now * 0.24 + n / 3) % 1; ell(200, 226, 18 + u * 120, 9 + u * 36, 0, 0.1, Math.PI - 0.1); ink(GOLD, 0.9 * Math.sin(Math.PI * u), 1.6); } for (let n = 0; n < 34; n++) { const [a, b] = RND[n + 30], t = Math.PI * (0.02 + (n / 34) * 0.96), r = 1 + a * 0.75; folk(200 + Math.cos(t) * 92 * r, 224 + Math.sin(t) * 27 * r, 3.6 + b); }
    },
    court({ s, now, p, B }) {
      cam(p, () => {
        room(now, { FY: 146 }); lamp(46, 92, now, 1, 1); seg(30, 98, 66, 98, WOOD, 1, 3); lamp(346, 92, now, 1, 1); seg(330, 98, 366, 98, WOOD, 1, 3); const h = p.hp, dm = p.doom; tiers(now, B.at.startsWith('所有') ? p.in : 1, dm * 0.5); const gx = 200, gy = 236; for (const e of [-22, 22]) { foe(gx + e, gy + 5, 4.6); spear(gx + e * 1.4, gy + 16, 44, 0); } gold(gx, gy, now, 7.4, 1, 2);
        // 作见证的人：两句话该接在一起，每次都错开
        if (p.lie > 0.01) for (const [n, a, b, y] of [[0, 92, 308, 214], [1, 78, 322, 236], [2, 108, 292, 254]]) { const q = cl(((s * 0.8 + n * 0.5) % 2) * 1.2), off = [13, -14, 12][n], m = (a + b) / 2 + [-34, 36, -30][n]; for (const [x0, d, c] of [[a, off / 2, '244,190,150'], [b, -off / 2, '170,200,250']]) { folk(x0, y, 5, p.lie); const P = []; for (let u = 0; u <= q; u += 0.05) P.push([lerp(x0, m, u), y + d * u + Math.sin(u * 16) * 3]); if (P.length > 1) line(P, c, p.lie, 2.2); } if (q > 0.98) { seg(m - 6, y - 6, m + 6, y + 6, FOE, p.lie, 2.4); seg(m - 6, y + 6, m + 6, y - 6, FOE, p.lie, 2.4); } }
        if (h > 0.01) { const x = lerp(200, 146, h), y = lerp(170, 218, h); hpriest(x, y, 7); if (p.ask > 0.01) for (let n = 0; n < 5; n++) { const q = (now * 0.3 + n / 5) % 1, a = Math.atan2(gy - y, gx - x); g.beginPath(); g.arc(x, y, 14 + q * 30, a - 0.6, a + 0.6); ink(PHAR, p.ask * Math.sin(Math.PI * q), 2); } } if (p.still > 0.01) { haze(gx, gy, 60 * p.still, 44 * p.still, 1); ring(gx, gy, 30, HOLY, p.still * 0.5, 1.2); }
        if (dm > 0.01) { for (let r = 0; r < 3; r++) for (let n = 0; n < 9 + r * 2; n++) { const t = Math.PI * (1.05 + (n / (8 + r * 2)) * 0.9), x = 200 + Math.cos(t) * (120 + r * 34), y = 214 - r * 12 + Math.sin(t) * (38 + r * 14); seg(x, y, lerp(x, gx, 0.3 * dm), lerp(y, gy, 0.3 * dm), FOE, dm * 0.9, 1.7); } haze(gx, gy, 90, 40, dm, FOE); gold(gx, gy, now, 7.4, 1, 1); }
      });
    },
    follow({ s, now }) {
      sky(1); moon(54, 34, 12); far(122, 0.6); ground(128, '#18213d'); wall(238, 44, 640, 128, '#2b3554', 14); box(230, 36, 660, 9, '#4a5170', STONE, 1, 1.4); box(318, 88, 48, 84, '#0b1122', STONE, 1, 1.6); { const q = g.createLinearGradient(0, 88, 0, 172); q.addColorStop(0, 'rgba(120,84,64,0.6)'); q.addColorStop(1, 'rgba(246,196,116,0.85)'); box(318, 88, 48, 84, q, STONE, 1, 1.8); } box(308, 78, 68, 11, '#5a4430', WOOD, 1, 1.3); box(256, 66, 26, 20, 'rgba(246,206,128,0.7)', STONE, 1, 1.3); olive(26, 160, 1.1, now); olive(110, 150, 0.8, now); olive(-60, 158, 1, now);
      const P = curve([-60, 262], [90, 276], [180, 190], [342, 182]), t = ramp(s, 0, 6); road(P, 32, 20); for (let n = 0; n < 9; n++) { const q = lerp(0.5, 0.97, t) - (n % 5) * 0.035, [x, y] = P(q); if (n === 2) { gold(x, y - 8, now, 6.4, 1, 1); } else { foe(x, y - 8 + (n % 2) * 9, 4); if (n % 2) seg(x + 4, y + 4, x + 6, y - 20, WOOD, 1, 1.5); } } const u = lerp(0.08, 0.44, t), [x, y] = P(u); prints(P, u, PETER, 1, 0.026); haze(x, y - 8, 34, 26, 0.8, PETER); peter(x, y - 8, 6.4); { const [a, b] = P(lerp(0.5, 0.97, t) - 0.14); gaze(x + 8, y - 12, a, b - 8, PETER, 0.7, 0.1, 0.85, 8); } // 中间总隔着一大段
    },
    rebuild({ s, now }) {
      sky(0.9); far(176, 0.6); ground(182, '#18203d'); const d = ramp(s, 0.4, 2) * (1 - ramp(s, 3, 6.4)), gone = s > 1.2 && s < 5.6; fade(s < 3 ? 1 - ramp(s, 0.4, 1.6) : ramp(s, 5, 6.6), () => temple(200, 206, 0.98, now, { glow: 0.8 })); if (d > 0.01) for (let n = 0; n < 70; n++) { const [a, b, c, e] = RND[n + 60], q = ramp(d, c * 0.3, 0.6 + c * 0.4); fade(cl(d * 4), () => at(lerp(122 + a * 156, 200 + (a - 0.5) * 340, q), lerp(200 - b * 130, 230 + e * 12, q * q), (c - 0.5) * 2.4 * q, () => { const w = 9 + e * 7; box(-w, -5 - c * 3, w * 2, 10 + c * 6, n % 2 ? '#4a5474' : '#5a6484', STONE, 1, 1); })); } // 照那两个人说的：石头全倒了，太阳出来三趟，石头又一块块回去
      for (let n = 0; n < 3; n++) sun(76 + n * 124, 22, 7, now, ramp(s, 2.6 + n * 1.2, 3.6 + n * 1.2)); for (const [x, e] of [[40, -0.5], [360, Math.PI + 0.5]]) { haze(x, 236, 40, 30, 0.8, FOE); folk(x, 236, 6.6); say(x, 236, e, now + x, e < 0 ? '244,190,150' : '170,200,250', 1, 74, 12, 0.45); }
    },
    oath({ s, now }) {
      room(now, { FY: 206 }); g.fillStyle = 'rgba(6,9,22,0.35)'; g.fillRect(L, -400, R - L, 1100); const k = ramp(s, 0.6, 3), q = ramp(s, 3.4, 5.6); haze(200, -10, 240 * k + 1, 120 * k + 1, 1.1 * k, HOLY); hpriest(110, 196, 12); for (let n = 0; n < 16; n++) { const q = (now * 0.2 + n * 0.618) % 1, [a] = RND[n + 5]; light(110 + (a - 0.5) * (14 + q * 40), 172 - q * 170, 2.6 - q, q < 0.5 ? PHAR : HOLY, k * Math.sin(Math.PI * (0.1 + 0.9 * q))); } haze(286, 200, 100, 70, 1); gold(286, 200, now, 11); rope(286, 202); // 他指着天逼问；问的是那顶冠：一个虚的圈，悬在那点光旁边
      if (q > 0) { say(110, 196, 0.02, now, PHAR, q, 140, 22, 0.3); g.setLineDash([5, 4]); ell(344, 164, 22 * q, 7 * q); ink(GOLD, q, 2.2); g.setLineDash([]); } for (let n = 0; n < 7; n++) priest(-10 + n * 70, 256 + (n % 2) * 9, 5);
    },
    power({ s, now }) {
      sky(1); const k = ramp(s, 1, 6.4); haze(200, 40, 360, 180, 0.5 + 0.7 * k); light(170, 44, 17, HOLY, 1); for (let n = 0; n < 26; n++) { const t = (n / 26) * TAU, q = n % 2 ? 54 : 76; seg(170 + Math.cos(t) * 26, 44 + Math.sin(t) * 26, 170 + Math.cos(t) * q, 44 + Math.sin(t) * q, HOLY, 0.5, 1.3); } // 那权能者：只有光；他在右边，云托着
      const x = lerp(200, 236, k), y = lerp(236, 66, k); for (let n = 0; n < 9; n++) { const q = n / 9; if (q < k) light(lerp(200, 236, q), lerp(236, 66, q), 2.2, GOLD, 0.6 * (1 - q * 0.4)); } haze(x, y, 80, 60, 1); gold(x, y, now, lerp(7, 12, k)); fade(k, () => { for (let r = 0; r < 2; r++) for (let n = 0; n < 9; n++) { const [a, b] = RND[r * 9 + n + 60], w = 34 + a * 18, cx = 206 + (n - 4) * 36, cy = 108 + r * 17 + b * 8 + Math.abs(n - 4) * -2; ell(cx, cy, w, w * 0.5); fill(r ? '#59628a' : '#8088a6'); for (let m = 0; m < 3; m++) { ell(cx, cy + m * 2, w * (1 - m * 0.2), w * 0.5 * (1 - m * 0.2), 0, Math.PI * 1.05, Math.PI * 1.95); ink(HOLY, m ? 0.3 : 0.95, m ? 0.8 : 1.4); } } });
      far(210, 0.5); ground(214, '#171d38'); hpriest(120, 240, 7); for (let n = 0; n < 12; n++) if (n !== 5 && n !== 6) priest(40 + n * 29, 250 - Math.abs(n - 5.5) * 2, 4.4, 0.9); fade(1 - k * 0.6, () => gold(200, 236, now, 7, 1, 1));
    },
    tear({ s, now }) {
      room(now, { FY: 214 }); const cut = ramp(s, 0.8, 3.4) * 148, o = ramp(s, 1.6, 4.4), Y = 44, H = 148; seg(66, Y, 254, Y, WOOD, 1, 4.4); // 一幅长布挂着，从中间一直撕到底，两幅各自平平垂着
      for (const e of [-1, 1]) { const E = []; for (let n = 0; n <= 18; n++) { const y = (n / 18) * H, w = y <= cut ? 1 : 0; E.push([160 + e * w * (3 + o * 12 + [0, 5, 2, 6, 1, 4][(n + (e > 0 ? 2 : 0)) % 6] * cl(o * 3 + 0.4)), Y + y]); } const x1 = 160 + e * (72 + o * 8); path([[x1, Y], [x1, Y + H], ...E.slice().reverse()]); g.closePath(); fill('#473a78'); ink('206,190,246', 1, 1.6); for (const q of [0.3, 0.55, 0.8]) seg(lerp(E[0][0], x1, q), Y + 5, lerp(E[18][0], x1, q), Y + H - 4, '206,190,246', 0.35, 1.1); for (const q of [H - 14, H - 8]) seg(E[17][0] + e * 3, Y + q, x1, Y + q, GOLD, 0.85, 1.4); E.forEach(([x, y], n) => { if (y - Y < cut) { seg(x, y, x - e * (4 + (n % 3) * 3), y + 4, '226,212,250', 1, 1.1); seg(x, y + 3, x - e * (2 + (n % 2) * 3), y + 8, '226,212,250', 0.8, 1); } }); }
      const k = ramp(s, 1.4, 3.6), sh = Math.sin(now * 14) * 2 * k, px = 326 + sh, py = 176; haze(px, py, 50 + 20 * k, 40 + 16 * k, 1, k > 0.5 ? FOE : PHAR); one(px, py, PHAR, 8.4, 1 - k * 0.75); one(px, py, FOE, 8.4, k); for (let n = 0; n < 4; n++) { const q = (now * (0.3 + 0.6 * k) + n / 4) % 1; ring(px, py, 13 + q * 44, k > 0.4 ? FOE : PHAR, 0.95 * (1 - q), 1.8); } // 大祭司在旁边：紫光变红，越来越急
      gold(44, 238, now, 7); for (let n = 0; n < 6; n++) priest(232 + n * 24, 244 + (n % 2) * 9, 5);
    },
    strike({ s, now }) {
      room(now, { FY: 206 }); g.fillStyle = 'rgba(5,7,18,0.45)'; g.fillRect(L, -400, R - L, 1100); const x = 200, y = 176, h = s >= 6.9 ? 0.85 : Math.max(0, Math.sin(s * 3.1)); haze(x, y, 150, 100, 0.9 - h * 0.35); light(x, y, 12 - h * 1.6, GOLD, 1); ring(x, y, 24, GOLD, 0.5, 1.3); // 红光轮着扑上来，又退回去；中间那点光晃一下，还在
      [[92, 150], [66, 196], [98, 238], [152, 254], [248, 254], [302, 238], [334, 196], [308, 150], [30, 232], [370, 232]].forEach(([a, c], n) => { const w = s >= 6.9 ? (n % 3 === 0 ? 1 : 0) : Math.max(0, Math.sin(s * 3.1 + n * 2.1)), q = ramp(s, 0.3, 1.2) * w * 0.5, u = lerp(a, x, q), v = lerp(c, y, q); foe(u, v, 5.8); if (w > 0.5) { const t = Math.atan2(y - v, x - u); for (let m = 0; m < 3; m++) { g.beginPath(); g.arc(u, v, 13 + m * 6, t - 0.5, t + 0.5); ink(FOE, (w - 0.5) * 2 * (1 - m * 0.25), 2.6); } } }); if (s > 3) { const q = ramp(s, 3.6, 5); for (let n = 0; n < 3; n++) say([66, 334, 200][n], [196, 196, 262][n], [0, Math.PI, -Math.PI / 2][n], now + n, '244,190,150', q, 40, 12, 0.6); }
    },
    yard({ s, now, p, B }) {
      cam(p, () => {
        sky(1); moon(240, 30, 12); dawn(0.12 * cl(p.crow - 1)); box(L, 100, 1240, 88, '#26304e', STONE, 0.9, 1.3); // 楼上审问，楼下院子一盏灯，右边隔着门洞是前院
        wall(L, 22, 596, 166, '#2b3554', 14); box(L, 14, 606, 9, '#4a5170', STONE, 1, 1.4); box(34, 48, 114, 62, '#0a0f1f'); { const q = g.createLinearGradient(0, 48, 0, 110); q.addColorStop(0, 'rgba(150,100,66,0.6)'); q.addColorStop(1, 'rgba(246,206,128,0.8)'); box(34, 48, 114, 62, q, STONE, 1, 1.8); } for (const x of [66, 107]) { box(x, 48, 9, 62, '#46506e', STONE, 1, 0.9); box(x - 3, 48, 15, 6, '#59607c', STONE, 1, 0.9); } for (const [x, y] of [[48, 94], [58, 86], [124, 86], [136, 94]]) priest(x, y, 3.8); gold(92, 92, now, 5.4, 1, 1); box(28, 110, 126, 7, '#4a5170', STONE, 1, 1.2); for (let n = 0; n < 7; n++) box(156 - (6 - n) * 0, 110 + n * 11, 8 + n * 6, 11, '#2a3856', PALE, 0.8, 0.9);
        g.fillStyle = '#1d2643'; g.fillRect(L, 188, R - L, 500); seg(L, 188, R, 188, STONE, 0.7, 1.1); for (let n = 0; n < 50; n++) { const [a, b, c] = RND[n + 30]; ell(L + a * 1240, 200 + b * 80, 10 + c * 10, 3); ink(STONE, 0.18, 0.8); }
        wall(274, 84, 26, 126, '#364264', 13); box(268, 76, 38, 9, '#4a5170', STONE, 1, 1.3); wall(300, 76, 60, 24, '#364264', 12); box(300, 69, 66, 8, '#4a5170', STONE, 1, 1.2); wall(360, 84, 26, 126, '#364264', 13); box(354, 76, 38, 9, '#4a5170', STONE, 1, 1.3); { box(302, 100, 58, 88, '#0c1224'); planks(302, 100, 58, 88); }
        seg(150, 246, 150, 212, WOOD, 1, 3.4); for (const e of [-10, 10]) seg(150, 242, 150 + e, 250, WOOD, 1, 2.6); lamp(148, 206, now, 1, 1.4); for (const [x, y] of [[166, 230], [176, 214], [238, 212], [176, 250], [212, 256]]) foe(x, y, 4.4);
        const no = p.no, o = p.out, px = lerp(lerp(420, 244, p.sit), 336, o), py = lerp(lerp(240, 240, p.sit), 232, o); for (const [i, x, y] of [[0, 244, 240], [1, 322, 234], [2, 346, 232]]) { const k = cl(no - i); if (k > 0.02) { g.setLineDash([3, 3]); ring(x, y, 8, PETER, k * 0.7, 1.3); g.setLineDash([]); } } if (o > 0.02 && o < 0.99) prints((q) => [lerp(244, px - 6, q), 250], o, PETER, 0.9, 0.12); peter(px, py, lerp(6.4, 4.8, no / 3), lerp(1, 0.55, no / 3)); if (p.sit > 0.5 && no < 0.3) { haze(236, 230, 34, 24, 0.8); }
        const point = (x, y, a, c, r) => { if (a < 0.02) return; one(x, y, c, r, a); say(x, y, Math.atan2(py - y, px - x), now * 1.2 + x, c, a, Math.max(12, Math.hypot(px - x, py - y) - 16), 9, 0.4); }; if (o < 0.5 || p.maid > 0.02) { const mx = lerp(212, 268, o), my = lerp(206, 236, o); if (p.maid > 0.02) { point(mx, my, p.maid, o > 0.5 ? MAID2 : WOMAN, 5.6); if (p.tell > 0.02) for (const [x, y] of [[276, 256], [254, 250]]) say(mx, my, Math.atan2(y - my, x - mx), now, MAID2, p.tell, 20, 9, 0.6); } } if (o > 0.4) for (const [x, y] of [[282, 258], [306, 262], [372, 250]]) { const k = p.near; const X = lerp(x, x + (px - x) * 0.3, k), Y = lerp(y, y - 8, k); if (k > 0.02) point(X, Y, k, LAMP, 5.2); else folk(X, Y, 4.6); }
        if (p.swear > 0.02) for (let n = 0; n < 12; n++) { const t = (n / 12) * TAU + now * 0.3, q = 13 + 8 * Math.abs(Math.sin(now * 4 + n * 1.7)); seg(px + Math.cos(t) * 10, py + Math.sin(t) * 10, px + Math.cos(t) * q, py + Math.sin(t) * q, FOE, p.swear, 1.8); }
        const cr = p.crow, cw = cr > 1.02 ? 1 : cr > 0.02 && cr < 1.02 ? cr : 0; rooster(334, 69, 0.8, Math.max(0.03, cw), now); if (cw > 0.1) for (let m = 0; m < (cr > 1.2 ? 2 : 1); m++) say(314, 24, Math.PI * (1.05 + m * 0.5), now * 1.5 + m, SUN, cw, 60, 8, 0.55);
        if (cr > 1.05) gaze(px, py, 96, 96, GOLD, cr - 1, 0.08, 0.94, 14);
      });
    },
    weep({ s, now }) {
      sky(1); dawn(0.22); wall(L, 52, 1240, 150, '#232d4b', 16); box(L, 44, 1240, 9, '#39425f', STONE, 1, 1.3); rooster(318, 44, 0.7, 0.2, now); ground(202, '#19203d'); box(38, 104, 62, 98, '#0a0f1f'); { const q = g.createLinearGradient(0, 104, 0, 202); q.addColorStop(0, 'rgba(110,70,52,0.5)'); q.addColorStop(1, 'rgba(226,150,84,0.8)'); box(38, 104, 62, 98, q, STONE, 1, 1.8); } box(28, 94, 82, 11, '#5a4430', WOOD, 1, 1.3);
      // 从亮着的门里出来，蹲在墙脚；眼泪积成一小汪，里面映着那点金光
      const go = ramp(s, 0, 1.8), k = ramp(s, 1.6, 6), x = lerp(69, 232, go), y = 210; prints((q) => [lerp(70, x - 14, q), 226], go, PETER, 1, 0.1); haze(x, y, 60, 44, 0.7, PETER); peter(x, y, 7.4, 0.85); ell(226, 248, 74 * k, 13 * k); fill('#2c4f7e'); ink('190,224,255', k, 1.4); for (let n = 0; n < 8; n++) { const q = (now * 0.45 + n * 0.29) % 1; ell(x + (n - 3.5) * 5, y + 9 + q * q * 28, 1.8, 3); fill(`rgba(190,224,255,${1 - q * 0.4})`); } for (let n = 0; n < 3; n++) { const q = (now * 0.3 + n / 3) % 1; ell(226, 248, 8 + q * 58 * k, 2 + q * 10 * k); ink('210,234,255', 0.7 * (1 - q) * k, 1); } light(208, 249, 5, GOLD, ramp(s, 4, 7) * 0.95); haze(208, 249, 30, 10, ramp(s, 4, 7));
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
