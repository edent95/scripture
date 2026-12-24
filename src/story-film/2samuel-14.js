// 《撒母耳记下》第 14 章故事版的画面：提哥亚的女人讲故事，押沙龙回到耶路撒冷，两年后才见到王。
// 光：大卫 = 金加窄金带，押沙龙 = 橙红，约押 = 紫红，提哥亚的女人 = 浅黄绿，他玛（押沙龙的女儿）= 小的淡紫，百姓与仆人 = 蓝白，要抵命的族人 = 红。
// 押沙龙的头发只画秤和砝码。上帝不画样子，只有从上面来的金光。布景都从第 13 章 import。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { ABSALOM, AMNON, BLOOD, JOAB, STONE, TAMAR, WOOD, royal } from './2samuel-13.js';

const WISE = '204,226,150', WATER = '130,190,240';
const RND = (() => { const r = seeded(2214); return Array.from({ length: 900 }, () => r()); })();

export const BEATS = [
  { at: '王的心偏向押沙龙', set: 'lean', dur: 7, p: {} },
  { at: '带来一个聪明的女人', set: 'tekoa', dur: 7.5, p: {} },
  { at: '把要说的话放在她的口里', set: 'words', dur: 7, p: {} },
  { at: '王啊，救救我', set: 'help', dur: 7, p: {} },
  { at: '他们两个在田野里争吵', set: 'field', dur: 7.5, p: {} },
  { at: '现在全家族的人都起来逼她', set: 'clan', dur: 7.5, p: {} },
  { at: '我剩下的炭火熄灭', set: 'coal', dur: 7.5, p: {} },
  { at: '王答应替她下令', set: 'promise', dur: 7, p: {} },
  { at: '连一根头发也不会掉在地上', set: 'oath', dur: 7.5, p: {} },
  { at: '女人这才说到王自己身上', set: 'turn', dur: 8, p: {} },
  { at: '像水泼在地上', set: 'water', dur: 7.5, p: {} },
  { at: '反倒想出办法', set: 'way', dur: 8, p: {} },
  { at: '王听出来了', set: 'hand', dur: 7, p: {} },
  { at: '女人承认了', set: 'own', dur: 7, p: {} },
  { at: '约押脸伏在地上，下拜，为王祝福', set: 'grant', dur: 7, p: {} },
  { at: '约押就起身去基述', set: 'fetch', dur: 8, p: {} },
  { at: '让他回他自己的家去', set: 'apart', dur: 7.5, p: {} },
  { at: '没有人像押沙龙那样俊美', set: 'fair', dur: 7, p: {} },
  { at: '剪下来称一称', set: 'scale', dur: 8, p: {} },
  { at: '他生了三个儿子和一个女儿', set: 'kids', dur: 7, p: {} },
  { at: '他两次派人去请约押来', set: 'twice', dur: 8, p: {} },
  { at: '用火烧了它', set: 'burn', dur: 8, p: {} },
  { at: '约押这才来了', set: 'why', dur: 7, p: {} },
  { at: '现在，让我见王的面', set: 'plea', dur: 7, p: {} },
  { at: '王就亲了押沙龙', set: 'kiss', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, path, ring, seg, sky } = K;
  const S = royal(K), { above, absalom, box, city, curve, david, day, door, dots, fade, fire, folded, hall, haze, hill, hillside, house, joab, land, man, mule, onMule, one, out, people, prints, quad, road, room, say, shape, smoke, tufts, vision, village, wallLamp, wisp } = S;
  const wise = (x, y, r, now, a = 1) => { haze(x, y, r * 6, r * 5, 0.4 * a, WISE); one(x, y, WISE, r, a, now); };
  const blaze = (x, y, now, a, w = 1) => { if (a <= 0.02) return; fire(x, y, w * a, now + x, a); };
  /** 长满大麦的一块地：从上到下 y0..y1，x0..x1。burnt(x) 返回这里烧过几成 */
  const barley = (x0, x1, y0, y1, now, burnt = () => 0) => { box(x0, y0, x1 - x0, y1 - y0, '#4a4030'); for (let r = 0; r < 6; r++) { const y = lerp(y0 + 10, y1 - 2, r / 5); for (let x = x0 + 5 + (r % 2) * 4; x < x1 - 3; x += 9) { const b = burnt(x), d = Math.sin(now * 1.3 + x * 0.1 + r) * 1.6 * (1 - b), h = lerp(17, 6, b), c = b > 0.5 ? '70,56,56' : '226,194,116'; seg(x, y, x + d, y - h, c, 1, 1.3); if (b < 0.6) { ell(x + d, y - h - 2, 1.8, 4); fill('rgba(240,208,128,1)'); for (const e of [-1, 1]) seg(x + d, y - h - 4, x + d + e * 2.4, y - h - 11, '240,208,128', 0.8, 0.7); } } } };
  /** 天平：一根横梁中间吊着，两边各一只铜盘，三根绳。tilt 往右沉是正 */
  const scales = (x, y, w, tilt, left, right) => { const e = Math.sin(tilt) * w; seg(x, y - 34, x, y, '236,206,150', 1, 2.4); for (const [d, f] of [[-1, left], [1, right]]) { const u = x + d * w * Math.cos(tilt), v = y + d * e; for (const q of [-28, 0, 28]) seg(u, v, u + q, v + 74, '220,200,160', 0.9, 1.1); f(u, v + 74); shape([[u - 36, v + 73], [u - 30, v + 92, u, v + 92], [u + 30, v + 92, u + 36, v + 73]]); g.closePath(); fill('#8a5c30'); ink('244,190,120', 1, 1.6); } seg(x - w * Math.cos(tilt) - 4, y - e, x + w * Math.cos(tilt) + 4, y + e, '150,108,66', 1, 7); seg(x - w * Math.cos(tilt) - 4, y - e, x + w * Math.cos(tilt) + 4, y + e, '244,206,150', 1, 1.6); ell(x, y, 5, 5); fill('#c99a44'); ink('255,240,204', 1, 1); };
  /** 石头砝码：圆顶平底，大的刻两道 */
  const weight = (x, y, r) => { shape([[x - r, y], [x - r * 1.15, y - r * 1.4, x, y - r * 1.4], [x + r * 1.15, y - r * 1.4, x + r, y]]); g.closePath(); fill('#7a7484'); ink(STONE, 1, 1.4); for (const q of [-0.25, 0.25]) seg(x + r * q, y - r * 1.15, x + r * q, y - r * 0.75, STONE, 0.9, 1.2); };
  // 她讲的故事里那两个儿子
  const SON = '236,214,150';
  return {
    lean({ now, s }) {
      hall(now, { dx: 150, win: 330, view: () => { sky(1); g.fillStyle = '#182548'; g.fillRect(300, 104, 60, 30); one(331, 102, ABSALOM, 3.6, 1, now); } }); const t = ramp(s, 1, 6); david(150, 168, 12, now); wisp(164, 160, 326, 104, t, GOLD, 40); joab(76, 242, 9.5, now); dots((q) => [lerp(88, 136, q), lerp(236, 186, q)], ramp(s, 3.6, 5.4), JOAB, 7, 1.6); // 王的心往窗外很远的地方去；约押看在眼里
    },
    tekoa({ now, s }) {
      hillside(158, now, 0.4); hill(66, 104, 120, 180); village(66, 108, 0.42, 0.7, now, 0.2); road((q) => [lerp(50, 460, q), lerp(176, 232, q) + Math.sin(q * 4) * 8], 14, 50); const t = ramp(s, 0.2, 6.6), P = (q) => [lerp(80, 292, q), lerp(178, 212, q) + Math.sin(q * 4) * 6]; prints((q) => { const [x, y] = P(q); return [x, y + 16]; }, t, WISE, 1, 0.07); const [x, y] = P(t); wise(x, y, lerp(5, 10, t), now); folded(120, 262, 1.1, '#23232f', '150,150,170'); at(196, 262, 0, () => { shape([[-6, -30], [-4, -24], [-15, -14, -8, 0], [8, 0], [15, -14, 4, -24], [6, -30]]); g.closePath(); fill('#8a5a3a'); ink('244,196,146', 1, 1.4); box(-5, -36, 10, 7, '#c9b48a', '255,240,204', 1, 1); }); // 黑色的丧服；油瓶塞着，没有用
    },
    words({ now, s }) {
      room(now, { FY: 206 }); wallLamp(200, 104, now, 1); joab(104, 204, 11, now); wise(296, 210, 10, now); const t = ramp(s, 0.4, 5.6); for (let n = 0; n < 16; n++) { const q = t < 0.02 ? 0 : (now * 0.16 + n / 16) % 1, [x, y] = curve([116, 200], [170, 150], [230, 150], [290, 204])(q); if (q > 0.01 && q < 0.99) { ell(x, y, 2.6, 2.6); fill(`rgba(${JOAB},${Math.min(1, t * 3) * Math.min(1, 6 * q * (1 - q))})`); } } haze(296, 210, 54, 46, 1.6 * t, JOAB);  // 一句一句，从他那里到了她那里
    },
    help({ now, s }) {
      hall(now, { dx: 280 }); david(280, 166, 12, now); const t = ramp(s, 0.2, 2.4), k = ramp(s, 2.4, 3.8), x = lerp(-10, 118, t), y = lerp(218, 250, k); prints((q) => [lerp(-20, x - 6, q), 262], t, WISE, 1.1, 0.13); wise(x, y, lerp(10, 8.6, k), now); say(x, y, -0.5, now, WISE, k, 120, 16, 0.42);
    },
    field({ now, s }) {
      sky(1); land(150); S.field(60, 262, 80, now); S.field(340, 262, 80, now); const t = ramp(s, 0.4, 3), k = ramp(s, 3.6, 4.4), b = Math.max(0, Math.sin(s * 6)) * 12 * ramp(s, 1, 2) * (1 - k), xa = lerp(110, 184 + b, t), xb = lerp(290, 220 - b, t); wise(60, 156, 5, now, 0.7); if (k < 1 && t > 0.8) for (let n = 0; n < 7; n++) { const a = n * 0.9 + 0.3; seg(202 + Math.cos(a) * 12, 212 + Math.sin(a) * 12, 202 + Math.cos(a) * 22, 212 + Math.sin(a) * 22, '255,150,110', 0.9 * (1 - k), 1.8); } one(xa - 26 * k, 212, SON, 11, 1, now); one(xb, 212, SON, 11, 1 - k, now); out(xb, 212, 11, SON, k); if (k > 0.5) smoke(xb, 202, 60, now, k * 0.7, 0.5); // 田里没有别人；一个熄了
    },
    clan({ now, s }) {
      sky(0.8); land(154); house(206, 214, 1.15, now, { lit: 0.6 }); const t = ramp(s, 0.4, 5.6); one(206, 204, SON, 8, 1, now); wise(206, 238, 9.5, now); for (let n = 0; n < 15; n++) { const a = Math.PI * (-0.1 + (n / 14) * 1.2), d = lerp(1.9, 1, t), x = 206 + Math.cos(a) * 128 * d, y = 222 + Math.sin(a) * 40 * d; one(x, y, '232,96,76', 7, 1, now); if (n % 3 === 1) seg(x + 8, y + 10, x + 10, y - 26, WOOD, 1, 2.4); } haze(206, 236, 200, 70, 0.5 * t, BLOOD);
    },
    coal({ now, s }) {
      room(now, { FY: 196 }); const t = ramp(s, 0.6, 6); g.fillStyle = `rgba(5,8,20,${0.45 * t})`; g.fillRect(L, -400, R - L, 1100); haze(200, 214, lerp(150, 70, t), lerp(110, 54, t), lerp(1.4, 0.8, t), '255,130,60'); shape([[118, 206], [128, 250, 200, 252], [272, 250, 282, 206]]); g.closePath(); fill('#6a4230'); ink('240,190,146', 1, 2); ell(200, 206, 82, 20); fill('#1c1418'); ink('240,190,146', 1, 1.8); for (let m = 1; m <= 16; m++) { const n = m % 16, a = n * 2.4, d = Math.sqrt(n / 16), x = 200 + Math.cos(a) * 62 * d, y = 205 + Math.sin(a) * 12 * d, on = n === 0 ? 1 : 1 - ramp(s, 0.6 + n * 0.28, 1.6 + n * 0.28); shape([[x - 9, y + 3], [x - 8, y - 6, x, y - 7], [x + 9, y - 5, x + 8, y + 4], [x, y + 7, x - 9, y + 3]]); g.closePath(); fill(on > 0.5 ? '#e2683a' : '#3a3036'); ink(on > 0.5 ? '255,214,140' : '130,116,120', 1, 1.1); if (n === 0) haze(x, y, 30, 22, 1.2 + 0.3 * Math.sin(now * 3), '255,190,110'); } smoke(200, 196, 110, now, 0.8 * t, 1.8); // 炭一块块灭了，只剩当中一块
    },
    promise({ now, s }) {
      hall(now, { dx: 200 }); const t = ramp(s, 0.6, 4); david(200, 166, 12, now); wise(126, 238, 9.5, now); say(200, 166, 2.3, now, GOLD, 1 - ramp(s, 4, 5.4), 80, 18, 0.45); haze(126, 238, 80, 56, 1.1 * t); for (let n = 0; n < 5; n++) { const x = lerp(214, 292, t) + n * 21, y = 240 + (n % 2) * 14; one(x, y, '232,96,76', 6.8, lerp(1, 0.55, t), now); } // 族人往后退，不能再碰她
    },
    oath({ now, s }) {
      hall(now, { dx: null, dark: 0.35 }); const t = ramp(s, 0.6, 4.6); david(72, 214, 12, now); above(236, 0.8 * t, now); one(236, 212, SON, 11, 1, now); haze(236, 212, 90, 70, 1.4 * t); for (let n = 0; n < 70; n++) { const a = (n / 70) * TAU + now * 0.12, d = 0.8 + RND[n] * 0.5, z = 1.2 + RND[n + 80] * 1.6; ell(236 + Math.cos(a) * 62 * d, 208 + Math.sin(a) * 44 * d, z, z); fill(`rgba(${n % 3 ? GOLD : '255,240,204'},${cl(t * 1.8 - RND[n + 160])})`); } wise(140, 250, 8.6, now); for (const [x, y] of [[352, 178], [368, 218], [344, 252]]) one(x + 10 * t, y, '232,96,76', 6.6, 1 - 0.6 * t, now); // 金光把那个儿子四面护住
    },
    turn({ now, s }) {
      hall(now, { dx: null }); wise(70, 232, 9.5, now); david(330, 224, 12, now); const t = ramp(s, 2.6, 5.4), c = (a, b) => a.split(',').map((v, i) => Math.round(lerp(+v, +b.split(',')[i], t))).join(','); wisp(80, 220, 128, 142, 1, WISE, 10); vision(190, 100, 104, 60, 1, () => { sky(1); g.fillStyle = '#1b2446'; g.fillRect(60, 118, 280, 80); out(156, 106, 10, c(SON, AMNON), 1); one(lerp(212, 246, t), 104, c(SON, ABSALOM), 11, 1, now); hill(250, 126, 50, 150); }); dots(curve([316, 214], [312, 160], [290, 120], [262, 106]), ramp(s, 5.4, 7.6), GOLD, 12, 2.2); // 故事里的两个儿子换了颜色：说的原来是王自己的两个
    },
    water({ now, s }) {
      sky(0.9); land(196); const t = ramp(s, 0.3, 1.8), k = ramp(s, 1.2, 4), z = ramp(s, 4, 7); at(118, 134, lerp(0, 1.9, t), () => { g.scale(1.5, 1.5); shape([[-9, -28], [-7, -17], [-26, -8, -21, 10], [-16, 25, -8, 30], [8, 30], [16, 25, 21, 10], [26, -8, 7, -17], [9, -28]]); g.closePath(); fill('#8a5a3a'); ink('244,196,146', 1, 1.3); for (const v of [-6, 0]) { shape([[-19, v], [0, v + 5, 19, v]]); ink('244,196,146', 0.6, 1); } for (const e of [-1, 1]) { shape([[e * 8, -22], [e * 24, -23, e * 20, -5]]); ink('244,196,146', 1, 2); } ell(0, -28, 9, 2.8); fill('#2a1a14'); ink('244,196,146', 1, 1.2); }); if (k > 0 && z < 0.6) for (let n = 0; n < 5; n++) { shape([[164 + n * 2, 132 + n * 2], [196 + n * 6, 138, 204 + n * 5, 232]]); ink(n % 2 ? '224,240,255' : WATER, (1 - z * 1.7) * 0.95, 2.6); } const w = 118 * k; fade(1 - 0.55 * z, () => { shape([[216 - w, 240], [216 - w * 0.5, 222, 216, 226], [216 + w * 0.7, 222, 216 + w * 1.2, 240], [216 + w * 0.5, 256, 216, 254], [216 - w * 0.6, 258, 216 - w, 240]]); g.closePath(); fill(z > 0.5 ? '#223a5e' : '#2f6a9e'); ink(WATER, 1 - z, 1.5); }); for (let n = 0; n < 24; n++) { const x = 216 + (RND[n] - 0.45) * 210, y0 = 236 + RND[n + 30] * 14, q = (now * 0.3 + RND[n + 60]) % 1; seg(x, y0 + q * 28, x, y0 + 7 + q * 28, WATER, z * Math.sin(Math.PI * q), 1.6); } // 水渗进土里，收不回来
    },
    way({ now, s }) {
      sky(1); land(170); const t = ramp(s, 1, 6.4); above(200, 0.9 * ramp(s, 0, 2), now); for (const [x, w, h, d] of [[196, 40, 92, 0], [236, 44, 118, 1], [168, 34, 60, 2]]) S.rock([[x - w, 244], [x - w * 0.8, 244 - h * 0.6], [x - w * 0.3, 244 - h], [x + w * 0.4, 244 - h * 0.92], [x + w * 0.8, 244 - h * 0.45], [x + w, 244]], { seed: d * 20 }); house(66, 214, 0.9, now, { lit: 1 }); david(66, 172 + 60, 7, now, { crowned: 1 }); const P = curve([366, 196], [330, 300], [150, 290], [96, 240]); absalom(...P(t).map((v, i) => v - (i ? 6 : 0)), 9.5, now); dots(P, ramp(s, 0.6, 3), GOLD, 26, 2.2); prints(P, t, ABSALOM, 1.1, 0.06); // 中间隔着大石头，金光指出一条绕过来的路
    },
    hand({ now, s }) {
      hall(now, { dx: 200 }); const t = ramp(s, 0.8, 4.4); david(200, 166, 12, now); wise(118, 236, 9.5, now); say(200, 166, 2.35, now, GOLD, 1 - ramp(s, 4.8, 6), 78, 18, 0.42); box(332, 60, 110, 146, '#2c2a48', PALE, 0.8, 1.2); for (let n = 0; n < 9; n++) seg(338 + n * 12, 62, 336 + n * 12 + Math.sin(now + n) * 1, 205, PALE, 0.35, 1.2); haze(362, 190, 56, 56, 1.1 * t, JOAB); dots(curve([128, 242], [200, 276], [300, 270], [352, 206]), t, JOAB, 22, 2); // 她身后一条紫红的线，一直连到幔子后面
    },
    own({ now, s }) {
      hall(now, { dx: 200 }); const t = ramp(s, 0.4, 4), x = lerp(384, 304, t); david(200, 166, 12, now); wise(118, 236, 9.5, now); box(lerp(332, 372, t), 60, 110, 146, '#2c2a48', PALE, 0.8, 1.2); for (let n = 0; n < 6; n++) seg(lerp(338, 378, t) + n * 12, 62, lerp(336, 376, t) + n * 12, 205, PALE, 0.35, 1.2); prints((q) => [lerp(384, x + 8, q), 252], t, JOAB, 1.1, 0.16); joab(x, 230, 10.5, now); for (let n = 0; n < 14; n++) { const q = (now * 0.22 + n / 14) % 1, [u, v] = curve([128, 236], [180, 262], [240, 262], [x - 10, 234])(q); ell(u, v, 2.2, 2.2); fill(`rgba(${JOAB},${Math.sin(Math.PI * q)})`); }
    },
    grant({ now, s }) {
      hall(now, { dx: 200 }); const t = ramp(s, 0.6, 2.6), k = ramp(s, 3, 6); david(200, 166, 12, now); joab(200, lerp(226, 254, t), lerp(10.5, 9, t), now); haze(200, 252, 70, 40, 0.8 * t); for (let n = 0; n < 16; n++) { const q = (now * 0.2 + n / 16) % 1; ell(200 + (RND[n] - 0.5) * 60 * (1 - q), 244 - q * 60, 1.8, 1.8); fill(`rgba(${JOAB},${t * Math.sin(Math.PI * q)})`); } dots(curve([214, 162], [280, 120], [340, 120], [420, 96]), k, GOLD, 20, 2.2);
    },
    fetch({ now, s }) {
      hillside(160, now, 0.45); hill(366, 112, 110, 180, '#223056'); village(366, 116, 0.32, 0.6, now, 0.6); city(28, 186, 0.6, now, 0.8); road((q) => [lerp(-60, 460, q), lerp(238, 226, q)], 56, 40); const t = ramp(s, 0, 7.5), x = lerp(320, 150, t), w = t < 1 ? 1 : 0; prints((q) => [lerp(420, x + 60, q), 258], 1, ABSALOM, 1, 0.07); onMule(x, 254, 1, -1, JOAB, now, { walk: w, r: 8.6 }); onMule(x + 92, 252, 0.96, -1, ABSALOM, now + 1.4, { walk: w, r: 9.6 });
    },
    apart({ now, s }) {
      sky(1); land(170); const t = ramp(s, 0.4, 5); S.palace(104, 210, 0.96, now, 0.9); house(322, 222, 1.05, now, { lit: 0.7 }); david(104, 236, 10.5, now); absalom(lerp(196, 322, t), 246, 10, now); prints((q) => [lerp(140, lerp(196, 316, t), q), 262], 1, ABSALOM, 1.1, 0.09); for (let r = 0; r < 4; r++) for (let n = 0; n < 4; n++) { const q = ramp(s, 1 + r * 0.8, 2.2 + r * 0.8); fade(q, () => { g.beginPath(); g.roundRect(202 + n * 11 + (r % 2) * 5, 262 - r * 13 - n * 11, 17, 13, 5); fill((n + r) % 2 ? '#434d6c' : '#39425f'); ink(STONE, 0.9, 1); }); } // 同一座城，中间像隔了一堵墙
    },
    fair({ now, s }) {
      day(0.45); land(158); city(200, 176, 0.62, now, 0.8); const t = ramp(s, 0.4, 4); haze(200, 226, 150, 80, 1.3 * t, ABSALOM); absalom(200, 226, lerp(9, 14, t), now); for (let n = 0; n < 22; n++) { const a = (n / 22) * TAU + RND[n] * 0.2, d = lerp(1.45, 1, t), x = 200 + Math.cos(a) * (122 + RND[n + 40] * 34) * d, y = 228 + Math.sin(a) * (32 + RND[n + 60] * 8) * d; man(x, y, 5.6, now); if (n % 3 === 0) { const q = (now * 0.35 + RND[n]) % 1; ell(lerp(x, 200, q), lerp(y, 226, q), 1.6, 1.6); fill(`rgba(${LAMP},${Math.sin(Math.PI * q)})`); } }
    },
    scale({ now, s }) {
      room(now, { FY: 206 }); wallLamp(48, 104, now, 1); const N = 5, n1 = Math.min(N, Math.floor(ramp(s, 0.6, 5.6) * N + 0.02)), t = ramp(s, 0.6, 5.8), tilt = lerp(-0.26, 0, t); box(196, 34, 8, 24, '#6a4a30', WOOD, 1, 1.2); scales(200, 92, 92, tilt, (x, y) => { shape([[x - 24, y - 3], [x - 28, y - 22, x - 22, y - 28], [x + 22, y - 28], [x + 28, y - 22, x + 24, y - 3]]); g.closePath(); fill('#7a5a34'); ink('240,206,146', 1, 1.4); for (let r = 0; r < 4; r++) for (let q = -4; q <= 4; q++) seg(x + q * 5.4 - 2, y - 7 - r * 5.4, x + q * 5.4 + 2, y - 9 - r * 5.4, '240,206,146', 0.7, 1.4); shape([[x - 22, y - 28], [x, y - 33, x + 22, y - 28]]); ink('240,206,146', 1, 3); }, (x, y) => { [[-17, 0, 9], [1, 0, 10], [19, 0, 8], [-8, -13, 8], [9, -13, 8]].slice(0, n1).forEach(([a, b, r]) => weight(x + a, y + b, r)); }); for (let n = n1; n < N; n++) weight(84 + n * 24, 256, 9); absalom(352, 236, 9.5, now); // 盖着的篮子里是他剪下来的，王的砝码一块块加上去
    },
    kids({ now, s }) {
      sky(1); land(176); house(110, 236, 1.8, now, { lit: 1 }); absalom(232, 214, 11, now); [[262, 246, ABSALOM, 7], [292, 228, ABSALOM, 6.4], [318, 248, ABSALOM, 5.8], [350, 224, TAMAR, 7.4]].forEach(([x, y, c, r], n) => { const t = ramp(s, 0.6 + n * 1.1, 2 + n * 1.1); one(lerp(116, x, t), lerp(226, y, t) - Math.abs(Math.sin(now * 3 + n)) * 4, c, r, t, now); if (n === 3) haze(x, y, 44, 36, 0.8 * t, TAMAR); prints((q) => [lerp(136, x - 8, q), lerp(250, y + 14, q)], t, c, 0.7, 0.12); }); tufts(256, 26, now, 24);
    },
    twice({ now, s }) {
      sky(1); land(166); house(70, 214, 1.05, now, { lit: 0.7, stair: -1 }); house(330, 214, 1.05, now, { lit: 0.7, stair: 1 }); absalom(74, 238, 10, now); joab(332, 232, 9.5, now); for (let n = 0; n < 2; n++) { const u = cl((s - 0.3 - n * 3.8) / 3.6), q = u < 0.5 ? ease2(u * 2) : 1 - ease2((u - 0.5) * 2), x = lerp(96, 300, q), y = 224 + n * 26; if (u > 0) { prints((v) => [lerp(96, 300, v), y + 10], u < 0.5 ? q : 1, LAMP, 1, 0.07); if (u < 1) man(x, y, 6.4, now); } } // 去了又空着回来，两次；约押没有动
    },
    burn({ now, s }) {
      sky(1); land(150); const t = ramp(s, 0.8, 7), X = lerp(200, 338, t), b = (x) => (x > 204 ? cl((X - x) / 26) : 0); house(-20, 164, 0.8, now, { lit: 0.6 }); house(372, 164, 0.8, now, { lit: 0.6 }); barley(L, 190, 186, 268, now); for (let n = 0; n < 7; n++) { ell(197, 188 + n * 13, 8, 6.4); fill('#46506c'); ink(STONE, 1, 1.1); } barley(204, R, 186, 268, now, b); haze(lerp(210, 330, t), 220, 150, 90, 1.2 * ramp(s, 0.6, 2), '255,130,60'); smoke(lerp(220, 320, t), 176, 170, now, ramp(s, 1, 3), 4); for (let n = 0; n < 11; n++) { const y = 198 + (n % 6) * 14, x = X - 6 - RND[n] * 70; if (x > 206) blaze(x, y, now, ramp(s, 0.8 + n * 0.12, 1.8 + n * 0.12), 0.95); } for (const [x, y] of [[176, 176], [150, 172]]) man(x, y, 6, now); absalom(110, 170, 7.4, now); // 界石这边的还站着，那边是约押的
    },
    why({ now, s }) {
      sky(0.9); land(160); smoke(352, 176, 120, now, 0.8, 3); box(286, 168, 200, 22, '#2c2228'); for (let n = 0; n < 24; n++) seg(290 + n * 7, 190, 291 + n * 7, 182, '90,70,70', 1, 1.6); house(96, 222, 1.3, now, { lit: 0.8, stair: -1 }); absalom(98, 244, 10, now); const t = ramp(s, 0.2, 3), x = lerp(360, 200, t); prints((q) => [lerp(390, x + 10, q), 262], t, JOAB, 1.2, 0.08); joab(x, 236, 11, now); haze(x, 236, 80, 60, 1.3 * t, BLOOD); say(x, 236, Math.PI, now, JOAB, ramp(s, 3, 4), 60, 28, 0.42);
    },
    plea({ now, s }) {
      room(now, { FY: 206, win: 330, view: () => { sky(1); S.palace(330, 120, 0.2, now, 1); } }); wallLamp(56, 108, now, 1); absalom(136, 218, 11, now); joab(238, 232, 9.5, now); const t = ramp(s, 0.6, 5.4); dots(curve([148, 208], [200, 150], [270, 110], [320, 100]), t, ABSALOM, 22, 2.2); haze(330, 100, 44, 40, 1.2 * t); S.sword(70, 250, 0.7, 1.5); // 他要的只是窗外那座王宫里的一面；剑放在自己脚前
    },
    kiss({ now, s }) {
      hall(now, { dx: 280 }); const t = ramp(s, 0.2, 2), k = ramp(s, 2, 3.4), m = ramp(s, 3.8, 6.4), x = lerp(20, 146, t), y = lerp(226, 248, k), kx = lerp(280, 172, m), ky = lerp(166, 236, m); prints((q) => [lerp(-20, x - 10, q), 264], t, ABSALOM, 1.1, 0.12); haze((x + kx) / 2, 236, 110, 70, 1.4 * m, '255,200,130'); absalom(x, lerp(y, 238, m), 10.5, now); david(kx, ky, 12, now); joab(60, 238, 7.4, now, 0.8); // 王走下来，两点光靠在一起
    },
  };
};
const ease2 = (x) => { const k = cl(x); return k * k * (3 - 2 * k); };

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
