// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《马可福音》第 13 章故事版的画面：圣殿的大石头、橄榄山上的四个人、逃到山上去、无花果树枝、看门的人。
// 光的说法照路加福音（全书一致）：耶稣 金，门徒 稍大的蓝白，彼得 橙，众人 蓝白，妇女 很浅的粉，祭司长与文士 淡紫，兵丁与敌人 红，王与总督 紫加冠，天使 一团暖白的光。
// 冒名的人：外面一圈金，里面是红。人子驾云来，只画云和光，没有样子。「那带来荒凉的可憎之物」经文没说是什么，只画一团黑影。
// 第 14 到 16 章共用的几样也在这里：markProps(K)。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from '../kit.js';
import { lukeProps as firstProps } from './luke-1.js';
import { FOE, HOLY, KING, LEAF, RND, STONE, WOOD, lukeProps } from './luke-19.js';
import { PETER, PHAR, passion } from './luke-22.js';

export const WOMAN = '250,208,216', SUN = '255,214,140';

/** 四章共用：人物的光、火、太阳、石墙、门 */
export function markProps(K) {
  const { g, at, ell, fill, ink, light, path, ring, seg } = K;
  const U = lukeProps(K), Q = passion(K), { box, fade, haze, quad, shape } = U;
  const gold = (x, y, now, r = 7, a = 1, n = 2) => { light(x, y, r * (1 + 0.04 * Math.sin(now * 2)), GOLD, a); for (let m = 0; m < n; m++) ring(x, y, r * 2 + m * r * 1.1 + Math.sin(now * 1.4 + m), GOLD, a * (0.65 - m * 0.22), 1.1); };
  const dis = (x, y, r = 5, a = 1) => light(x, y, r, LAMP, a), folk = (x, y, r = 3.2, a = 1) => light(x, y, r, LAMP, a), peter = (x, y, r = 5.4, a = 1) => light(x, y, r, PETER, a), wom = (x, y, r = 5, a = 1) => light(x, y, r, WOMAN, a), foe = (x, y, r = 4.2, a = 1) => light(x, y, r, FOE, a), priest = (x, y, r = 4.6, a = 1) => light(x, y, r, PHAR, a);
  /** 四个最早的门徒，第一个是彼得 */
  const four = (P, r = 5.2) => P.forEach(([x, y], n) => (n ? dis(x, y, r) : peter(x, y, r + 0.4)));
  /** 火：底边中间在 (x, y) */
  const fire = (x, y, w, h, now, n = 7, a = 1) => fade(a, () => { haze(x, y - h * 0.4, w * 2.6, h * 1.6, 0.8, '244,150,76'); for (let m = 0; m < n; m++) { const e = x + ((m + 0.5) / n - 0.5) * w * 1.7, q = h * (0.6 + 0.4 * RND[m + 11][0]) * (1 + 0.15 * Math.sin(now * 7 + m * 2)), d = w / n + 2; shape([[e - d, y], [e - d - 2, y - q * 0.5, e + Math.sin(now * 5 + m) * 2, y - q], [e + d + 2, y - q * 0.5, e + d, y]]); g.closePath(); fill(m % 2 ? 'rgba(255,214,130,0.95)' : 'rgba(236,130,66,0.95)'); } });
  /** 太阳：圆面加短光芒 */
  const sun = (x, y, r, now, a = 1) => fade(a, () => { haze(x, y, r * 6.5, r * 6, 0.9); for (let n = 0; n < 20; n++) { const t = (n / 20) * TAU + now * 0.03, q = n % 2 ? 1.5 : 1.85; seg(x + Math.cos(t) * r * 1.22, y + Math.sin(t) * r * 1.22, x + Math.cos(t) * r * q, y + Math.sin(t) * r * q, SUN, 0.9, 1.3); } ell(x, y, r, r); fill('#ffe29e'); ink('255,244,214', 1, 1.3); });
  const moon = (x, y, r = 14, a = 1) => fade(a, () => { haze(x, y, r * 4, r * 4, 0.6); ell(x, y, r, r); fill('#e9d7a6'); ink(GOLD, 1, 1.1); for (const [e, f, q] of [[0.24, -0.3, 0.22], [0.4, 0.35, 0.15], [-0.3, 0.32, 0.2], [-0.35, -0.3, 0.12]]) { ell(x + e * r, y + f * r, q * r, q * r); fill('rgba(150,128,84,0.35)'); } });
  /** 一段石墙 */
  const wall = (x, y, w, h, c = '#2b3554', q = 14) => { box(x, y, w, h, c, STONE, 0.95, 1.4); g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); for (let v = y + q, m = 0; v < y + h; v += q, m++) { seg(x, v, x + w, v, STONE, 0.2, 0.6); for (let e = x + (m % 2) * q; e < x + w; e += q * 2) seg(e, v, e, v + q, STONE, 0.14, 0.6); } g.restore(); };
  /** 木板门，左上角在 (x, y)，关着的 */
  const planks = (x, y, w, h) => { box(x, y, w, h, '#4e3a2a', WOOD, 1, 1.6); for (let n = 1; n < 5; n++) seg(x + (w * n) / 5, y, x + (w * n) / 5, y + h, WOOD, 0.8, 1); for (const q of [0.2, 0.74]) box(x + 2, y + h * q, w - 4, h * 0.07, '#3a2c22', WOOD, 1, 1); };
  /** 镜头推近：k 0 到 1，对准 (x, y)，放大 z 倍 */
  const zoom = (k, x, y, z, f) => { const q = lerp(1, z, k); g.save(); g.translate(lerp(0, 200 - x * q, k), lerp(0, 150 - y * q, k)); g.scale(q, q); f(); g.restore(); };
  /** 官员坐的折凳：交叉的弯腿、一块垫子，没有靠背，摆在三级矮台上。(x, y) 是台面中间 */
  const dais = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); for (let n = 0; n < 3; n++) box(-38 - n * 12, n * 9, 76 + n * 24, 9.4, '#3c4664', STONE, 1, 1.2); for (const e of [-1, 1]) for (const [c, w] of [['120,92,62', 5.4], [GOLD, 1.3]]) { g.beginPath(); g.moveTo(e * 19, 0); g.bezierCurveTo(e * 16, -13, -e * 15, -11, -e * 18, -27); ink(c, 1, w); } box(-24, -32, 48, 6, '#8a6c38', GOLD, 1, 1.2); g.beginPath(); g.roundRect(-22, -39, 44, 8, 4); fill('#6a3a6a'); ink('226,180,226', 1, 1.1); });
  const line = (P, c, a, w) => { path(P); ink(c, a, w); };
  /** 往 (x, y) 看过去的一串小点 */
  const gaze = (x0, y0, x1, y1, c, a = 1, t0 = 0.14, t1 = 0.8, n = 7) => { for (let m = 0; m < n; m++) { const u = lerp(t0, t1, m / (n - 1)); ell(lerp(x0, x1, u), lerp(y0, y1, u), 1.4, 1.4); fill(`rgba(${c},${a * (0.9 - m * 0.06)})`); } };
  const { club, coin, cup, flat, judas, purse, rooster, row, seat, shade, spear, sword, tiers, trees } = Q;
  const { crown } = firstProps(K), king = (x, y, r, a, now) => { light(x, y, r, KING, a); crown(x, y - r * 1.75, r / 6.5, a); }; // 冠是一条窄金额带
  return { ...U, crown, king, club, coin, cup, flat, judas, purse, rooster, row, seat, shade, spear, sword, tiers, trees, dais, dis, fire, foe, folk, four, gaze, gold, line, moon, peter, planks, priest, sun, wall, wom, zoom };
}

export const BEATS = [
  { at: '多么大的石头', set: 'stones', dur: 7, p: {} },
  { at: '没有一块石头会留在另一块石头上', set: 'apart', dur: 7.5, p: {} },
  { at: '后来，耶稣在橄榄山上坐着', set: 'olivet', dur: 7, p: { come: 1 } },
  { at: '会有许多人冒他的名来', set: 'false', dur: 7.5, p: {} },
  { at: '打仗的风声', set: 'rumor', dur: 7, p: {} },
  { at: '产痛的开头', set: 'pains', dur: 8, p: {} },
  { at: '他们要在会堂里挨打', set: 'beaten', dur: 7.5, p: {} },
  { at: '必须先传给所有的民族', set: 'nations', dur: 8, p: {} },
  { at: '不要事先担心该说什么', set: 'words', dur: 7, p: {} },
  { at: '兄弟要把兄弟交出去', set: 'kin', dur: 7, p: {} },
  { at: '坚持到底的人必定得救', set: 'endure', dur: 7.5, p: {} },
  { at: '那带来荒凉的可憎之物', set: 'abom', dur: 7, p: {} },
  { at: '在犹太的人要逃到山上去', set: 'climb', dur: 7.5, p: {} },
  { at: '在屋顶上的，不要下来', set: 'roof', dur: 7, p: {} },
  { at: '也不要回去拿外衣', set: 'field', dur: 7, p: {} },
  { at: '给孩子喂奶的女人', set: 'mothers', dur: 7, p: {} },
  { at: '不要发生在冬天', set: 'winter', dur: 7, p: {} },
  { at: '要不是主缩短了那些日子', set: 'short', dur: 8, p: {} },
  { at: '会有假基督和假先知出来', set: 'here', dur: 7, p: {} },
  { at: '我已经把一切事先告诉你们了', set: 'olivet', dur: 6.5, p: { come: 1, told: 1 } },
  { at: '太阳要变黑', set: 'dark', dur: 7.5, p: {} },
  { at: '驾着云来', set: 'cloud', dur: 7.5, p: {} },
  { at: '从地的尽头到天的尽头', set: 'gather', dur: 8, p: {} },
  { at: '树枝一变嫩、长出叶子', set: 'twig', dur: 7.5, p: {} },
  { at: '已经到门口了', set: 'door', dur: 7, p: {} },
  { at: '天和地都要过去', set: 'pass', dur: 7.5, p: {} },
  { at: '天上的天使不知道', set: 'hidden', dur: 7, p: {} },
  { at: '把权柄交给仆人', set: 'leave', dur: 7.5, p: {} },
  { at: '是傍晚，是半夜', set: 'watches', dur: 8, p: {} },
  { at: '免得他忽然回来', set: 'asleep', dur: 7, p: {} },
  { at: '也是对所有的人说', set: 'all', dur: 8, p: {} },
];
const START = { ...Object.fromEntries(BEATS.map((b) => [b.set, {}])), olivet: { come: 0, told: 0 } };

const sets = (K) => {
  const { g, at, clouds, dawn, ell, fill, hills, ink, jar, light, path, ring, seg, sky } = K;
  const { angel } = passion(K);
  const { block, box, club, colonnade, curve, dais, day, dis, fade, far, fire, foe, folk, four, gaze, gold, ground, haze, house, jerusalem, king, lamp, line, mat, moon, olive, one, peter, planks, priest, prints, quad, rings, road, room, rooster, say, shape, spear, stone, sun, temple, tiers, tufts, village, wall, wom, zoom } = markProps(K);
  const slope = (H, c = '#1a2644', a = 0.95) => { const P = []; for (let x = L; x <= R; x += 5) P.push([x, H(x)]); path(P); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill(c); path(P); ink(STONE, a, 1.4); for (let n = 1; n < 6; n++) { path(P.map(([x, y]) => [x, y + n * (7 + n)])); ink(PALE, 0.17, 0.7); } };
  /** 冒名的人：外面一圈金，里面是红 */
  const sham = (x, y, r = 6, a = 1) => { haze(x, y, 44, 34, a, FOE); foe(x, y, r, a); ring(x, y, r * 1.8, GOLD, a, 2.4); };
  /** 一座帐篷：黑山羊毛布，两根杆 */
  const tent = (x, y, k, lit) => at(x, y, 0, () => { g.scale(k, k); shape([[-34, 0], [-28.2, -9.4, -21.1, -18.9], [-10.2, -19.3, 0, -23], [10.2, -19.3, 21.1, -18.9], [28.2, -9.4, 34, 0]]); g.closePath(); fill('#3a3040'); ink(STONE, 1, 1.3); for (const e of [-13, 13]) seg(e, -18, e, 0, WOOD, 1, 1.4); quad([[-5, 0], [-2, -17], [6, -17], [8, 0]], `rgba(246,206,128,${0.15 + 0.8 * lit})`); for (const e of [-1, 1]) { seg(e * 23, -16, e * 42, 2, STONE, 0.7, 0.8); seg(e * 41.2, -2, e * 42.5, 3.5, WOOD, 1, 1.6); } });

  return {
    stones({ s, now }) {
      const k = 1 - ramp(s, 1.6, 6); day(0.55); zoom(k, 150, 208, 2.1, () => {
        far(150); temple(210, 116, 0.72, now, { glow: 1, door: 0.3 }); colonnade(L, 138, 116, 34, 26); colonnade(282, R, 116, 34, 26);
        // 台基：一块块比人还高的大石头，四边凿出浅框
        for (let m = 0; m < 4; m++) for (let n = -8; n < 12; n++) { const [a] = RND[(m * 23 + n * 7 + 90) % 300], w = 66, x = n * w + (m % 2) * 33 + a * 6 - 3, y = 116 + (m + 1) * 26; block(x, y, w - 1, 25, m % 2 ? '#424b69' : '#4a5372'); }
        ground(222, '#1d2643'); for (let n = 0; n < 4; n++) dis(120 + n * 12, 233 + (n % 2) * 6, 4.4); say(156, 228, -0.9, now, LAMP, 1, 34, 8, 0.45); gold(190, 236, now, 5.6);
      });
    },
    apart({ s, now }) {
      day(0.3); far(150, 0.7); ground(158, '#1a2140'); haze(230, 230, 210, 40, 0.4 * ramp(s, 3, 6), '170,160,170');
      const B = []; for (let m = 0; m < 4; m++) for (let n = 0; n < 4; n++) B.push([m, n]); // 一面整齐的墙，一块一块滑下来，最后没有一块压着另一块
      const E = B.map(([m, n], i) => { const [a, b, c] = RND[i + 50], w = 58, row = i % 3; return { x0: 128 + n * 52 + (m % 2) * 20, y0: 200 - m * 27, x1: -160 + Math.floor(i / 3) * 128 + row * 42 + a * 10, y1: 186 + row * 33, r: (b - 0.5) * 0.18, t: 0.9 + (3 - m) * 1.0 + c * 0.7, z: 0.8 + row * 0.12, w }; }); for (const e of E) if (e.x1 > -30 && e.x1 < 118) e.x1 = e.y1 > 230 ? 132 : -76; // 不压在人身上
      E.slice().sort((p, q) => p.y1 - q.y1).forEach((e) => { const q = ramp(s, e.t, e.t + 1.9), x = lerp(e.x0, e.x1, q), y = lerp(e.y0, e.y1, q * q) - Math.sin(Math.PI * q) * 10; at(x, y, e.r * q + Math.sin(Math.PI * q) * 0.35, () => { g.scale(lerp(1, e.z, q), lerp(1, e.z, q)); block(-26, 13, 52, 26, '#4c5574'); }); });
      gold(52, 214, now, 6.6); dis(28, 222, 4.8); dis(72, 226, 4.8); dis(38, 238, 4.8);
    },
    olivet({ s, now, p }) {
      const t = p.told; day(0.42); zoom(t * 0.9, 74, 176, 1.75, () => {
        far(170, 0.9); jerusalem(330, 190, 0.5, now, { lit: 0.8 }); slope((x) => 262 - 92 * Math.exp(-(((x - 40) / 130) ** 2)) + 26 * Math.exp(-(((x - 230) / 60) ** 2)) - 60 * cl((x - 300) / 120)); tufts(200, 60, now, 40); olive(-4, 184, 1.1, now); olive(126, 206, 0.8, now); olive(-90, 210, 1, now);
        const E = [[86, 190], [58, 206], [96, 212], [36, 196]], k = p.come; gold(62, 172, now, 7); if (t < 0.5) gaze(74, 168, 330, 120, GOLD, 0.7 * k * (1 - t * 2), 0.1, 0.8, 9);
        four(E.map(([x, y], n) => { const q = cl(k * 1.5 - n * 0.16); return [lerp(150 + n * 16, x, q), lerp(246, y, q)]; })); if (t < 0.5) E.forEach(([x, y], n) => say(x, y, Math.atan2(172 - y, 62 - x), now + n * 0.7, n ? LAMP : PETER, cl(k * 3 - 2) * (1 - t * 2), 14, 8, 0.5));
        if (t > 0.02) E.forEach(([x, y], n) => { const q = ramp(s, 0.6 + n * 1, 2.2 + n * 1); for (let m = 0; m < 5; m++) { const u = (now * 0.5 + m / 5) % 1; if (u < q) light(lerp(62, x, u), lerp(172, y, u) - Math.sin(u * Math.PI) * 5, 1.4, GOLD, t * Math.sin(u * Math.PI)); } light(x, y, 2.7, GOLD, t * q); ring(x, y, 9, GOLD, t * q * 0.8, 1); });
      });
    },
    false({ s, now }) {
      sky(0.8); far(140, 0.8); ground(148, '#1a2341'); const M = curve([40, 300], [110, 230], [250, 220], [196, 150]); road(M, 44, 7); haze(196, 146, 60, 40, 1); gold(196, 146, now, 5, 1, 1);
      // 三个冒名的人站在路边喊；跟过去的人走向一道深沟
      const pit = () => { shape([[262, 236], [300, 222, 360, 226], [430, 214, R, 222], [R, 300], [300, 300], [270, 262, 262, 236]]); g.closePath(); fill('#04060d'); ink(FOE, 0.8, 1.5); for (let n = 0; n < 9; n++) seg(284 + n * 26, 228 + (n % 2) * 3, 280 + n * 26, 250 + (n % 3) * 9, STONE, 0.35, 0.9); }; pit();
      const k = ramp(s, 0.2, 1.8); for (const [x, y] of [[282, 178], [322, 192], [356, 176]]) { sham(x, y, 5.6, k); say(x, y, Math.PI * 0.86, now + x, FOE, k, 74, 13, 0.4); }
      for (let n = 0; n < 26; n++) { const [a, b, c, d] = RND[n + 9], t = 0.1 + a * 0.55 + s * 0.012, [mx, my] = M(cl(t)), go = n % 5 < 3 ? ramp(s, 1.4 + b * 2.4, 4.6 + b * 2.2) : 0, ex = 286 + c * 110, ey = 232 + d * 14, u = go; const x = lerp(mx + (c - 0.5) * 24, ex, u), y = lerp(my + (d - 0.5) * 16, ey, u) - Math.sin(u * Math.PI) * 14; folk(x, y + ramp(go, 0.9, 1) * 9, 3.8, go > 0.9 ? 0.45 : 1); }
    },
    rumor({ s, now }) {
      sky(0.7); haze(200, 128, 420, 60, 0.9, FOE); hills(140, L, R, 1); const H = (x) => 118 + 9 * Math.sin(x * 0.016) + 4 * Math.sin(x * 0.05); slope(H, '#141c36', 0.5); // 远远的山脊上，一队队长矛走过去
      for (let n = 0; n < 60; n++) { const x = ((n * 21 + s * 9) % 1240) + L; if (n % 8 > 5) continue; seg(x, H(x), x + 2, H(x) - 15, FOE, 0.95, 1.2); foe(x, H(x) - 2, 1.7, 0.9); }
      for (let n = 0; n < 4; n++) { const q = (now * 0.16 + n / 4) % 1, P = []; for (let x = L; x <= R; x += 14) P.push([x, lerp(134, 206, q) + Math.sin(x * 0.035 + n * 2) * 4]); path(P); ink(FOE, 0.55 * Math.sin(Math.PI * q), 1.3); } // 风声
      ground(212, '#1a2341'); for (const [x, k] of [[36, 0.8], [364, 0.8], [-110, 0.8], [510, 0.8]]) house(x, 224, k, now, { lit: 0.8, stair: 0 }); const c = ramp(s, 3, 5.4); haze(200, 236, 120 * c + 1, 50 * c + 1, 0.9); gold(200, 230, now, 7.4); four([[172, 240], [228, 242], [152, 228], [250, 230]].map(([x, y], n) => [x + Math.sin(now * 14 + n * 2) * 2.4 * (1 - c), y + Math.cos(now * 12 + n) * 1.6 * (1 - c)])); say(200, 230, Math.PI / 2 + 1.6, now, GOLD, c, 40, 16, 0.5); say(200, 230, Math.PI / 2 - 1.6, now, GOLD, c, 40, 16, 0.5);
    },
    pains({ s, now }) {
      const sh = s < 7 ? Math.sin(s * 30) * 2.2 * Math.max(0, Math.sin(s * 1.9)) * (1 - ramp(s, 5.4, 7)) : 0, k = ramp(s, 0.6, 4), d = ramp(s, 5, 8); g.save(); g.translate(sh, 0); sky(1 - d * 0.3); haze(200, 142, 420, 34 * d + 1, 1.3 * d, SUN); line([[L, 143], [R, 143]], SUN, d, 2.4); // 天边刚有一线光
      g.fillStyle = '#141c36'; g.fillRect(L, 144, R - L, 500); hills(146, L, R, 0.6); ground(150, '#1c2140');
      for (const e of [-1, 1]) for (let n = 0; n < 12; n++) { const col = Math.floor(n / 3), x = 92 + e * lerp(74, 16, k) + e * col * 13, y = 170 + (n % 3) * 15 + (col % 2) * 5; one(x, y, e < 0 ? FOE : KING, 3.8); seg(x, y, x - e * 14, y - 12, STONE, 1, 1.3); } for (let n = 0; n < 4; n++) { const y = 168 + n * 11, q = 5 * k; seg(92 - q, y - q, 92 + q, y + q, HOLY, k, 1.4); seg(92 - q, y + q, 92 + q, y - q, HOLY, k, 1.4); } // 国打国
      at(316, 196, -0.13 * k, () => house(0, 0, 0.86, now, { stair: 0, lit: 1 - k })); at(250, 184, 0.12 * k, () => house(0, 0, 0.6, now, { stair: 0, lit: 1 - k })); // 地震
      { const G = [[270, 150], [262, 172], [280, 192], [266, 216], [284, 240], [272, 300]], w = 15 * k; if (w > 0.2) { path([...G.map(([x, y], n) => [x - w * (0.25 + n * 0.16), y]), ...G.map(([x, y], n) => [x + w * (0.25 + n * 0.16), y]).reverse()]); g.closePath(); fill('#05060d'); ink(FOE, 0.95, 1.5); } }
      for (let n = 0; n < 30; n++) { const [a, b, , e] = RND[n + 130], x = 26 + a * 196, y = 232 + b * 24, q = (e - 0.5) * 2.4 * k, h = 19; seg(x, y, x + Math.sin(q) * h, y - Math.cos(q) * h, k > 0.5 ? '176,146,110' : '222,190,112', 0.95, 1.5); ell(x + Math.sin(q) * h, y - Math.cos(q) * h, 1.9, lerp(4.4, 2.4, k), q); fill(k > 0.5 ? '#8a7454' : '#dcb868'); } g.restore(); // 饥荒
    },
    beaten({ s, now }) {
      room(now, { FY: 178 }); for (const x of [-190, -96, 6, 112, 214]) { box(x - 8, 44, 16, 134, '#39425f', STONE, 1, 1.2); box(x - 13, 40, 26, 8, '#4a5170', STONE, 1, 1); box(x - 12, 172, 24, 7, '#4a5170', STONE, 1, 1); } for (const y of [186, 194]) box(-60, y, 250, 7, '#39425f', STONE, 0.7, 0.9); // 会堂：柱子和靠墙的石凳
      const t = ramp(s, 3.6, 6.6), x = lerp(92, 268, t), y = 224, h = 1 - ramp(s, 3, 4); dais(334, 176, 1); king(294, 160, 7.4, 1, now); // 然后是总督、君王跟前
      for (let n = 0; n < 9; n++) folk(-40 + n * 27, 182, 3.4, 0.55); for (const e of [-1, 1]) { const q = Math.abs(Math.sin(s * 3.4 + (e > 0 ? 1.5 : 0))) * h; foe(92 + e * 36, y - 4, 5, 1 - t * 0.5); at(92 + e * 30, y - 6, e * lerp(0.7, -0.9, q), () => seg(0, 0, 0, -34, WOOD, 1, 2.6)); if (h > 0.1) for (let m = 0; m < 3; m++) seg(92 + e * (10 + m * 3), y - 12 - m * 5, 92 + e * (17 + m * 4), y - 16 - m * 5, FOE, h * q, 1.6); }
      prints((q) => [lerp(100, x - 6, q), y + 12], t, LAMP, 1, 0.09); dis(x, y, 6.6, 1); ring(x, y, 12, LAMP, 0.5, 1.1); if (t > 0.02) for (const e of [-18, 18]) { foe(x + e, y + 7, 4.4, t); fade(t, () => spear(x + e + 5, y + 20, 44, 0)); } say(x, y, -0.8, now, GOLD, ramp(s, 6.2, 7.2), 56, 12, 0.45);
    },
    nations({ s, now }) {
      sky(1); g.fillStyle = '#162243'; g.fillRect(L, 74, R - L, 600); hills(76, L, R, 0.7); const C = [200, 176], D = [[46, 122, 'tent'], [28, 214, 'mud'], [140, 100, 'zig'], [268, 100, 'pyr'], [364, 134, 'col'], [366, 222, 'boat'], [112, 246, 'tent2'], [286, 246, 'mud2']]; for (let n = 0; n < 40; n++) { const [a, b] = RND[n + 60], x = L + a * (R - L), y = 86 + b * 170; g.beginPath(); g.moveTo(x - 14, y); g.quadraticCurveTo(x, y - 9, x + 14, y); ink(PALE, 0.2, 0.8); }
      shape([[318, 240], [340, 196, 420, 200], [620, 190, R, 200], [R, 300], [318, 300]]); g.closePath(); fill('#22497a'); ink('176,214,252', 0.8, 1.1); for (let n = 0; n < 6; n++) seg(344 + n * 26, 246 + (n % 3) * 9, 372 + n * 26, 246 + (n % 3) * 9, '176,214,252', 0.6, 0.9);
      D.forEach(([x, y, t], n) => { const q = ramp(s, 0.6 + n * 0.55, 2.6 + n * 0.55), lit = cl(q * 4 - 3); { const P = []; for (let u = 0; u <= 1.001; u += 0.05) P.push([lerp(C[0], x, u), lerp(C[1], y, u) + Math.sin(u * Math.PI) * (n % 2 ? 9 : -9)]); path(P); ink('94,86,100', 0.9, 4.5); const J = P.slice(0, Math.max(1, Math.round(q * 20) + 1)); if (J.length > 1) { path(J); ink(GOLD, 0.8, 1.4); const [a, b] = J.at(-1); if (q < 1) dis(a, b - 3, 4.6); } } haze(x, y - 10, 46 * lit + 1, 36 * lit + 1, lit);
        if (t.startsWith('tent')) tent(x, y, 0.8, lit); else if (t.startsWith('mud')) house(x, y, 0.56, now, { lit, stair: 0 }); else if (t === 'zig') for (let m = 0; m < 4; m++) box(x - 34 + m * 8, y - 11 * (m + 1), 68 - m * 16, 11, m === 3 && lit > 0.5 ? '#c79a4e' : '#4a4256', STONE, 1, 1.1); else if (t === 'pyr') for (const [e, k] of [[16, 0.7], [-8, 1]]) { path([[x + e - 30 * k, y], [x + e, y - 42 * k], [x + e + 30 * k, y]]); g.closePath(); fill('#6a5a48'); ink(STONE, 1, 1.2); path([[x + e, y - 42 * k], [x + e + 8 * k, y]]); ink(STONE, 0.6, 0.9); } else if (t === 'col') { for (let m = 0; m < 5; m++) box(x - 27 + m * 12, y - 30, 6, 30, '#5a6484', STONE, 1, 0.9); box(x - 32, y - 37, 66, 7, '#4a5170', STONE, 1, 1.1); box(x - 32, y, 66, 5, '#4a5170', STONE, 1, 1); } else at(x, y + Math.sin(now) * 1.5, 0, () => { g.scale(0.36, 0.36); K.ship({ sail: 1 }); }); for (let m = 0; m < 4; m++) folk(x - 15 + m * 10, y + 9 + (m % 2) * 3, 2.7, 0.35 + 0.65 * lit); });
      haze(...C, 70, 50, 1); gold(...C, now, 7.4);
    },
    words({ s, now }) {
      room(now, { FY: 146 }); tiers(now, 1, 0); const x = 200, y = 230, k = ramp(s, 1, 3.6), w = ramp(s, 3.6, 5.2); for (const e of [-24, 24]) { foe(x + e, y + 3, 4.6); spear(x + e * 1.3, y + 16, 46, 0); } haze(x, y, 80 * k + 1, 50 * k + 1, k);
      // 看不见的风，带着光从旁边吹进来，绕着他
      for (let n = 0; n < 9; n++) { const P = [], top = Math.min(1, k * 1.25 - n * 0.02); for (let q = 0; q <= top; q += 0.03) { const a = q * 5.4 + n * 0.12; P.push([lerp(-60, x, Math.min(1, q * 1.25)) + (q > 0.6 ? Math.cos(a) * (16 + n) * (q - 0.6) * 2.4 : 0), lerp(28 + n * 7, y - 4, q) + Math.sin(q * 7 + now * 1.6 + n * 0.5) * 7 * (1 - q)]); } if (P.length > 1) line(P, n % 3 ? GOLD : HOLY, 0.75, n % 2 ? 1 : 1.8); }
      dis(x, y, 7.4); ring(x, y, 13, GOLD, k, 1.6); for (let n = 0; n < 4; n++) { const q = (now * 0.24 + n / 4) % 1; g.beginPath(); g.arc(x, y, 18 + q * 110, Math.PI * 1.14, Math.PI * 1.86); ink(GOLD, w * 0.95 * Math.sin(Math.PI * cl(q + 0.1)), 2); }
    },
    kin({ s, now }) {
      day(0.12); far(130, 0.6); ground(138, '#1a2040'); const H = [[66, 0], [200, 1], [334, 2]]; H.forEach(([x, m]) => { const t = ramp(s, 0.8 + m * 0.7, 3.8 + m * 0.7), cut = ramp(t, 0.1, 0.4); house(x, 190, 1.02, now, { stair: 0, lit: 1 - t * 0.75 });
        // 一条绳子原先连着两个人，断了；一个留在门口，一个被交给兵带走
        const a = m === 2 ? [[x - 14, 204, 3.6], [x + 2, 208, 3.6]] : [[x - 10, 204, m === 1 ? 6.6 : 5]], c = m === 0 ? 5 : m === 1 ? 3.6 : 6, bx = lerp(x + 20, x + 30, t), by = lerp(204, 238, t); if (cut < 1) seg(a[0][0], 204, bx, by, GOLD, 1 - cut, 1.8); else { for (const [p, q, d] of [[a[0][0] + 7, 205, 1], [bx - 7, by - 3, -1]]) seg(p, q, p + d * 6, q + 7, GOLD, 0.6, 1.6); } a.forEach(([p, q, r]) => { folk(p, q, r); if (t > 0.1) say(p, q, 0.7, now + p, FOE, t * 0.9, 26, 8, 0.4); }); for (const e of [-13, 14]) { foe(bx + e, lerp(262, by + 3, cl(t * 2)), 4.2, cl(t * 3)); fade(cl(t * 3), () => spear(bx + e + 4, lerp(272, by + 14, cl(t * 2)), 36, 0)); } folk(bx, by, c); });
    },
    endure({ s, now }) {
      sky(0.8); far(150, 0.7); ground(158, '#171e3a'); const P = curve([-30, 262], [120, 236], [200, 268], [330, 196]); road(P, 30, 13); const t = lerp(0.12, 0.96, ramp(s, 0, 7)), [x, y] = P(t); haze(336, 160, 100, 80, 0.6 + 0.6 * ramp(s, 4, 7)); { wall(296, 100, 560, 104, '#2b3554', 13); box(290, 92, 570, 9, '#4a5170', STONE, 1, 1.3); quad([[318, 198], [318, 124], [354, 120], [354, 204]], '#ffe6b0', GOLD, 1, 2.2); quad([[318, 198], [318, 124], [300, 116], [300, 208]], '#5a4430', WOOD, 1, 1.4); quad([[354, 204], [354, 120], [376, 114], [376, 214]], '#5a4430', WOOD, 1, 1.4); } // 路的尽头，门开着
      for (let n = 0; n < 24; n++) { const [a, b, c] = RND[n + 40], X = -20 + a * 300, Y = n % 2 ? 172 + b * 22 + X * -0.03 : 264 + b * 10, near = Math.exp(-(((X - x) / 60) ** 2)); if (n % 2 === 0 && X > 190) continue; foe(X, Y, 3.8, 0.55 + near * 0.45); say(X, Y, Math.atan2(y - Y, x - X), now + c * 5, FOE, near, Math.max(8, Math.hypot(X - x, Y - y) - 22), 8, 0.4); }
      prints(P, t, LAMP, 1.1, 0.04); haze(x, y - 6, 44, 32, 0.8, LAMP); dis(x, y - 6, 6.8);
    },
    abom({ s, now }) {
      day(0.3 * (1 - ramp(s, 1, 5))); far(142, 0.6); const k = ramp(s, 0.8, 5); ground(150, '#1a2140'); colonnade(L, 80, 190, 78, 44); colonnade(320, R, 190, 78, 44); temple(200, 216, 1.16, now, { glow: 1 - k, door: 1 - k * 0.6 }); g.fillStyle = `rgba(6,6,16,${0.42 * k})`; g.fillRect(L, -400, R - L, 1100);
      // 不该站的地方，整个门口黑掉、冒着红黑的烟：没有形状，不说它是什么
      const h = 104 * k; haze(200, 170, 90 * k + 1, 90 * k + 1, k, '150,26,34'); box(174, 206 - 92 * k, 52, 92 * k, `rgba(5,4,11,${k})`); for (let n = 0; n < 7; n++) { const P = []; for (let q = 0; q <= 1; q += 0.1) P.push([200 + (n - 3) * 13 + Math.sin(q * 5 + now * 1.2 + n) * (3 + q * 9), 206 - h * (0.5 + q * 0.95)]); line(P, '186,56,52', 0.75 * k, 1.6); }
      for (let n = 0; n < 12; n++) { const e = n < 6 ? -1 : 1, [a, b] = RND[n + 70], x = 200 + e * lerp(30 + (n % 6) * 15, 86 + (n % 6) * 19, ramp(s, 3, 6)), y = 238 + b * 16; folk(x, y, 3.9 + a, 0.95); }
    },
    climb({ s, now }) {
      sky(0.9); haze(50, 214, 180, 80, 0.8, FOE); const H = (x) => 236 - 200 * Math.exp(-(((x - 290) / 120) ** 2)) - 90 * Math.exp(-(((x - 480) / 110) ** 2)) - 60 * Math.exp(-(((x - 700) / 140) ** 2)) + Math.sin(x * 0.12) * 4; slope(H, '#1d284c'); g.fillStyle = '#161f3c'; g.fillRect(L, 240, R - L, 400); jerusalem(26, 246, 0.36, now, { lit: 0.35 });
      const Z = [[70, 250], [180, 246], [330, 222], [214, 190], [336, 160], [246, 128], [318, 98], [286, 64]], N = Z.length - 1, P = (t) => { const f = cl(t) * N, i = Math.min(N - 1, Math.floor(f)), e = f - i; return [lerp(Z[i][0], Z[i + 1][0], e), lerp(Z[i][1], Z[i + 1][1], e)]; }; path(Z); ink('96,88,104', 1, 9); path(Z); ink(GOLD, 0.35, 1); for (const [x, y] of [[262, 176], [306, 118], [246, 212]]) { ell(x, y, 11, 7, 0, Math.PI, TAU); fill('#070a16'); ink(STONE, 0.9, 1.1); } // 之字形的山路，山上有洞
      for (let n = 0; n < 24; n++) { const [a, b] = RND[n + 30], t = 0.02 + (n / 24) * 0.42 + ramp(s, 0, 7.5) * 0.5, [x, y] = P(t); for (let m = 1; m < 3; m++) { const [u, v] = P(t - m * 0.012); ell(u, v + 1, 1.7, 1); fill(`rgba(${LAMP},0.45)`); } folk(x + (a - 0.5) * 6, y - 5 + (b - 0.5) * 4, 4.4 - t * 1.2); }
    },
    roof({ s, now }) {
      sky(0.9); haze(-60, 170, 220, 110, 0.7, FOE); const pts = [[300, 150], [330, 96], [366, 118], [410, 64], [470, 110], [540, 74], [640, 130], [R, 100], [R, 700], [300, 700]]; path(pts); g.closePath(); fill('#1a2547'); ink(STONE, 0.8, 1.3); ground(236, '#171f3a');
      // 房子剖开看：屋里有灯、罐子、箱子；人在平顶上，顺着一家家屋顶走掉
      const F = '#22304f'; for (const [x, y, w] of [[214, 176, 88], [304, 168, 84], [-60, 172, 80], [-160, 180, 90]]) { box(x, y, w, 236 - y, F, PALE, 1, 1.3); seg(x - 3, y, x + w + 3, y, STONE, 1, 2.6); box(x + w / 2 - 9, 236 - 32, 18, 32, 'rgba(246,206,128,0.35)', GOLD, 0.8, 1); } wall(36, 128, 170, 108, F, 12); box(46, 142, 150, 94, '#141b34', PALE, 0.8, 1.1); haze(120, 200, 100, 60, 0.9); box(30, 122, 182, 8, '#4a4a56', STONE, 1, 1.4); for (let e = 40; e < 206; e += 14) { ell(e, 133, 2.6, 2.6); fill('#7a5a3a'); }
      lamp(118, 176, now, 1, 0.9); seg(100, 182, 138, 182, WOOD, 1, 3); jar(66, 234, 40, 1); jar(90, 234, 30, 1); box(134, 208, 46, 26, '#5a4028', WOOD, 1, 1.4); seg(134, 217, 180, 217, WOOD, 1, 1.1); for (let n = 0; n < 7; n++) box(36 - 7 * (7 - n), 236 - 15 * (n + 1), 7 * (7 - n), 15, '#2a3856', PALE, 0.9, 1); // 屋外的石阶
      const t = ramp(s, 1.4, 6.4), X = lerp(96, 372, t), Y = (x) => (x < 210 ? 114 : x < 300 ? 166 : 158), y = Y(X) - 4 - Math.abs(Math.sin(t * 22)) * 7; for (let q = 100, n = 0; q < X - 8; q += 13, n++) { ell(q, Y(q) + 5, 2.6, 1.3); fill(`rgba(${LAMP},0.8)`); } haze(X, y, 40, 30, 0.8, LAMP); dis(X, y, 7);
    },
    field({ s, now }) {
      day(0.35); haze(-60, 140, 220, 110, 0.7, FOE); const pts = [[250, 160], [300, 96], [340, 122], [392, 58], [450, 112], [540, 70], [640, 130], [R, 96], [R, 200], [250, 200]]; path(pts); g.closePath(); fill('#1f2a4e'); ink(STONE, 0.8, 1.3); ground(158, '#2a2838'); for (let n = -14; n < 30; n++) { const x = 200 + n * 24; seg(200 + (x - 200) * 0.5, 160, 200 + (x - 200) * 1.7, 300, '190,150,110', 0.38, 1.5); } // 翻过的地
      olive(28, 186, 1.1, now); at(116, 214, 0, () => { seg(-26, 6, 30, -6, WOOD, 1, 4); seg(-26, 6, -34, -22, WOOD, 1, 3); path([[-26, 4], [-14, 14], [-8, 2]]); g.closePath(); fill('#6d7690'); ink(STONE, 1, 1); seg(30, -6, 46, -10, WOOD, 1, 3); seg(46, -20, 46, 0, WOOD, 1, 3); }); // 撂下的木犁
      haze(62, 238, 66, 26, 0.7); quad([[22, 230], [96, 230], [108, 246], [10, 246]], '#7a4a52', '244,214,190', 1, 1.5); for (const e of [-24, 0, 24]) seg(60 + e, 231, 59 + e * 1.3, 245, '244,214,190', 0.5, 1.1); for (const e of [235, 241]) seg(20 - (e - 230) * 0.6, e, 98 + (e - 230) * 0.6, e, GOLD, 0.8, 1.3); for (let n = 0; n < 12; n++) seg(12 + n * 8.5, 246, 11 + n * 8.6, 251, GOLD, 0.9, 1.1); // 脱下来平摊在地头的外衣
      const P = curve([136, 226], [200, 240], [250, 210], [338, 150]), t = ramp(s, 0.4, 6.4), [x, y] = P(t); prints(P, t, LAMP, 1.1, 0.05); haze(x, y - 6, 40, 30, 0.8, LAMP); dis(x, y - 6, 7 - t * 2);
    },
    mothers({ s, now }) {
      sky(0.8); haze(-70, 170, 230, 120, 0.9, FOE); const H = (x) => 252 - 0.3 * (x + 10) + Math.sin(x * 0.07) * 3; slope(H, '#1e294c'); for (let n = 0; n < 34; n++) { const [a, b, c] = RND[n + 80], x = L + a * (R - L); stone(x, H(x) + 8 + b * 60, 0.6 + c * 0.8, n); } // 又陡又是石头的山坡
      for (let n = 0; n < 12; n++) { const x = 150 + n * 14 + s * 26; if (x < 440) folk(x, H(x) - 6 - (n % 2) * 6, 3.8); } // 走得快的人都在前头
      const m = lerp(0, 40, ramp(s, 0, 7)), mum = (x, r, inside) => { const y = H(x) - 14; for (let n = 1; n < 5; n++) { ell(x - n * 11, H(x - n * 11) - 1, 2.4, 1.3); fill(`rgba(${WOMAN},${0.8 - n * 0.15})`); } haze(x, y, 44, 36, 0.8, WOMAN); wom(x, y, r); const [a, b] = inside ? [1, r * 2] : [r * 1.7, r * 0.8]; light(x + a, y + b, 3.4, HOLY, 1); g.beginPath(); g.arc(x + a, y + b - 1, r * 1.5, -0.4, Math.PI + 0.4); ink(WOMAN, 1, 1.7); for (let q = 0; q < 2; q++) { const u = (now * 0.5 + q / 2) % 1; g.beginPath(); g.arc(x - 3, y - 12 - u * 9, 4 + u * 5, Math.PI * 1.1, Math.PI * 1.7); ink(PALE, 0.8 * (1 - u), 1.1); } }; mum(56 + m, 8.4, true); mum(124 + m, 7.8, false);
    },
    winter({ s, now }) {
      sky(0.25); clouds(1); const pts = [[230, 150], [290, 90], [334, 116], [390, 60], [450, 112], [540, 80], [R, 110], [R, 220], [230, 220]]; path(pts); g.closePath(); fill('#17203e'); ink(PALE, 0.7, 1.2); g.fillStyle = '#141b34'; g.fillRect(L, 160, R - L, 500); seg(L, 160, R, 160, PALE, 0.5, 1); const k = ramp(s, 0, 4.6);
      // 山就在对面，中间的河沟涨满了水
      const w = lerp(8, 44, k), X = (y) => 246 + Math.sin(y * 0.05) * 14 + (y - 160) * 0.1, A = [], B = []; for (let y = 160; y <= 302; y += 6) { const q = 0.5 + (y - 160) / 140; A.push([X(y) - w * q, y]); B.push([X(y) + w * q, y]); } path([...A, ...B.reverse()]); g.closePath(); fill('#24507e'); ink('176,214,252', 1, 1.6); for (let n = 0; n < 26; n++) { const [a, b, c] = RND[n + 5], q = (now * (0.35 + c * 0.3) + a) % 1, y = 162 + q * 130, z = w * (0.5 + (y - 160) / 140); const x = X(y) + (b - 0.5) * 1.6 * z; seg(x - 6, y, x + 6, y + 3, '210,232,255', 0.7, 1.2); }
      for (const [x, y, z] of [[40, 182, 1], [360, 190, 1.1], [-120, 190, 1.2], [520, 186, 1.1]]) at(x, y, 0, () => { g.scale(z, z); for (const [a, b, c, d, v] of [[0, 0, -2, -34, 4], [-2, -26, -20, -50, 2.4], [-2, -34, 3, -62, 2.4], [0, -26, 20, -48, 2.2], [-12, -40, -16, -60, 1.5], [10, -37, 13, -56, 1.5]]) seg(a, b, c, d, '150,146,160', 1, v); });
      for (let n = 0; n < 9; n++) { const x = 14 + (n % 5) * 30 + Math.floor(n / 5) * 14 + ramp(s, 0, 3) * 32, y = 212 + Math.floor(n / 5) * 24 + (n % 2) * 8; (n % 4 === 1 ? wom : folk)(x + Math.sin(now * 13 + n) * 0.8, y, 4.6); seg(x, y - 8, x, y - 8 - 15 * ramp(s, 3.6, 6), GOLD, 0.9 * ramp(s, 3.6, 5), 1.5); }
      g.beginPath(); for (let n = 0; n < 230; n++) { const [a, b, c] = RND[n], q = (now * (0.9 + c * 0.4) + a * 3) % 1, x = L + ((b * 1240 + n * 53) % 1240) - q * 40, y = -70 + q * 370; g.moveTo(x, y); g.lineTo(x - 4, y + 17); } ink('176,204,240', 0.42, 1);
    },
    short({ s, now }) {
      sky(0.6); far(150, 0.5); ground(158, '#141a34'); const k = ramp(s, 3, 5.6), cut = 6; haze(302, 166, 190 * k + 1, 90 * k + 1, 1.2 * k); // 一天接一天的黑日子；从中间断开，后面的没有了
      for (let n = -12; n < 18; n++) { const x = n * 34, off = n >= cut ? ramp(k, (n - cut) * 0.06, 0.5 + (n - cut) * 0.05) : 0; if (off >= 0.99) continue; fade(1 - off, () => { const q = g.createLinearGradient(0, -90, 0, 158); q.addColorStop(0, '#05060e'); q.addColorStop(0.55, '#0c0b16'); q.addColorStop(1, n % 2 ? '#241420' : '#2e1820'); box(x, -400, 34.5, 558, n % 2 ? '#05060e' : '#080914'); box(x, -90, 34.5, 248, q); ell(x + 17, 106 - (n % 2) * 6, 10, 10); fill('#7a3630'); ink('226,120,92', 0.9, 1.3); }); } // 一格是一天：天是黑的，只有一个暗红的日头
      if (k > 0) { const x = cut * 34; seg(x, -90, x, 212, HOLY, Math.sin(Math.PI * cl(k)) * 0.9 + 0.001, 3); for (let n = 0; n < 16; n++) { const [a, b] = RND[n + 14], fx = 232 + a * 170, fy = 200 + b * 46; for (const d of [-1, 0, 1]) seg(fx, fy, fx + d * 4, fy - 11 * k, LEAF, k, 1.2); } }
      const go = lerp(-60, 60, ramp(s, 0, 7.6)); for (let n = 0; n < 13; n++) { const [a, b] = RND[n + 120], x = 40 + n * 13 + a * 6 + go, y = 214 + b * 30, on = ramp(x, 196, 230) * k; folk(x, y, 4.6, lerp(0.55, 1, on)); if (n % 2 === 0) ring(x, y, 9, GOLD, 0.5 + 0.5 * on, 1.2); }
    },
    here({ s, now }) {
      sky(0.8); far(150, 0.7); ground(158, '#1a2140'); house(62, 206, 1.05, now, { stair: 0 }); const k = ramp(s, 0.2, 1.8); { shape([[272, 208], [290, 158, 330, 142], [380, 134, 460, 150], [520, 170, 560, 208]]); g.closePath(); fill('#26304f'); ink(STONE, 0.9, 1.4); shape([[300, 208], [316, 172, 346, 172], [380, 176, 396, 208]]); g.closePath(); fill('#070a16'); ink(STONE, 1, 1.6); } for (const [x, y] of [[62, 222], [346, 206]]) { sham(x, y, 6.6, k); for (let n = 0; n < 12; n++) { const q = (now * 0.5 + RND[n][0]) % 1, a = Math.PI * (1.12 + (n / 11) * 0.76); light(x + Math.cos(a) * (14 + q * 50), y + Math.sin(a) * (14 + q * 50) + q * q * 24, 2.1 * (1 - q * 0.5), n % 2 ? SUN : '236,130,220', k * (1 - q)); } } // 屋里一个，野地岩洞口一个，都放出惹眼的火花
      fire(382, 212, 9, 22, now, 5, k); say(62, 222, -0.1, now, FOE, k, 80, 14, 0.4); say(346, 206, Math.PI - 0.1, now, FOE, k, 80, 14, 0.4);
      for (let n = 0; n < 15; n++) { const [a, b] = RND[n + 24], e = n % 2 ? 1 : -1, pick = n % 3 === 0, w = ramp(s, 1.4 + a, 4.6 + a), X = 200 + (a - 0.5) * 70, Y = 222 + b * 30, lean = pick ? Math.sin(cl(s / 5) * Math.PI) * 16 : w * 88; folk(X + e * lean, Y - w * (pick ? 0 : 6), pick ? 5.4 : 4); if (pick) ring(X + e * lean, Y, 10, GOLD, 0.9, 1.4); }
    },
    dark({ s, now }) {
      const k = ramp(s, 0.6, 4), sh = Math.sin(now * 9) * 1.6 * k * (s < 7 ? 1 : 0.2); g.fillStyle = '#04060f'; g.fillRect(L, -400, R - L, 1100); g.save(); g.translate(sh, 0); fade(1 - k * 0.75, () => day(0.4 * (1 - k))); sun(136, 92, 34, now, 1 - k); if (k > 0) { ell(136, 92, 34, 34); fill(`rgba(8,7,14,${k})`); ink('150,84,60', k, 1.8); }
      moon(296, 84, 20, 1 - k * 0.98); ring(296, 84, 20, PALE, 0.55 * k, 1.4);
      for (let n = 0; n < 44; n++) { const [a, b, c, d] = RND[n + 200], x = -190 + a * 780, y = -50 + b * 190; if (Math.hypot(x - 136, y - 92) < 52 || Math.hypot(x - 296, y - 84) < 34) continue; const q = d > 0.25 ? ramp(s, 1.4 + c * 3.4, 3.4 + c * 3.8) : 0, Y = lerp(y, 214 + b * 26, q * q), X = x + q * 14; if (q > 0.02 && q < 1) seg(lerp(x, X, 0.4), lerp(y, Y, 0.55), X, Y, HOLY, 0.7, 1.4); light(X, Y, lerp(2, 1.3, q), HOLY, lerp(1, 0.75, q)); if (q > 0.98) haze(X, Y, 16, 9, 0.7, HOLY); }
      if (k > 0) { haze(136, 92, 74, 74, 0.8 * k, '170,84,56'); ell(136, 92, 34, 34); fill(`rgba(8,7,14,${k})`); ink('206,120,84', k, 2.2); }
      g.restore(); hills(212, L, R, 0.6); g.fillStyle = '#0a1022'; g.fillRect(L, 211, R - L, 400); seg(L, 212, R, 212, PALE, 0.5, 1); for (let n = 0; n < 13; n++) { const [a, b] = RND[n + 50]; folk(88 + n * 18 + a * 6, 234 + b * 14, 3.6, 0.8); }
    },
    cloud({ s, now }) {
      g.fillStyle = '#04060f'; g.fillRect(L, -400, R - L, 1100); const k = ramp(s, 0.3, 5.6); fade(k, () => sky(0.5)); const x = lerp(330, 200, k), y = lerp(-40, 104, k), z = lerp(0.35, 1, k); haze(x, y, 360 * z, 220 * z, 1.3); haze(x, y, 110 * z, 90 * z, 1.4, HOLY); light(x, y, 15 * z, GOLD, 1);
      // 云从天边翻滚着涌过来，托着那团光
      for (let r = 0; r < 3; r++) for (let n = 0; n < 9; n++) { const [a, b, c] = RND[r * 9 + n + 60], e = (n - 4) / 4, w = (34 + a * 22) * z * (1 + r * 0.16), cx = x + e * (60 + r * 46) * z * 1.5 + Math.sin(now * 0.4 + n) * 3, cy = y + (30 + r * 17 + Math.abs(e) * -10 + b * 8) * z; ell(cx, cy, w, w * 0.55); fill(['#8a90a8', '#656e8e', '#46507a'][r]); for (let m = 0; m < 3; m++) { ell(cx, cy + m * 2, w * (1 - m * 0.2), w * 0.55 * (1 - m * 0.2), 0, Math.PI * 1.05, Math.PI * 1.95); ink(HOLY, m ? 0.3 : 0.95 - r * 0.2, m ? 0.8 : 1.4); } }
      hills(214, L, R, 0.7); g.fillStyle = '#141c36'; g.fillRect(L, 213, R - L, 400); seg(L, 214, R, 214, GOLD, 0.3 + 0.6 * k, 1.2); village(66, 226, 0.36, 0.2, now); village(334, 226, 0.36, 0.2, now, 0.4); for (let n = 0; n < 17; n++) { const [a, b, c] = RND[n + 70]; folk(40 + n * 20 + a * 8, 240 + b * 10, lerp(2.8, 4.2, k), lerp(0.5, 1, k)); }
    },
    gather({ s, now }) {
      sky(1); const k = ramp(s, 0, 3), m = ramp(s, 2, 7.6); ell(200, 176, 330, 92); fill('#17223f'); ink(PALE, 0.7, 1.4); for (const q of [0.75, 0.5]) { ell(200, 176, 330 * q, 92 * q); ink(PALE, 0.18, 0.9); } haze(200, 168, 120, 76, 0.7 + 0.5 * m); light(200, 164, 9, GOLD, 1); // 地是一大片圆；天使往四方去，被拣选的人一点点聚过来
      const A = [[36, 118], [364, 118], [36, 230], [364, 230]]; A.forEach(([a, b], n) => angel(lerp(200, a, k), lerp(140, b, k), now + n, k, 0.62));
      for (let n = 0; n < 60; n++) { const [a, b, c, d] = RND[n + 100], t = (n / 60) * TAU + a * 0.4, r0 = 1.05 + b * 0.5, q = ramp(m, c * 0.4, 0.6 + c * 0.4), r = lerp(r0, 0.17 + d * 0.13, q), tt = t + q * 0.7, x = 200 + Math.cos(tt) * 330 * r, y = 176 + Math.sin(tt) * 92 * r * (1 + q * 0.7); if (q > 0.05 && q < 0.95) seg(x, y, 200 + Math.cos(tt - 0.12) * 330 * (r + 0.07), 176 + Math.sin(tt - 0.12) * 92 * (r + 0.07) * (1 + q * 0.7), LAMP, 0.5, 1.2); folk(x, y, 3.8); }
    },
    twig({ s, now }) {
      const k = ramp(s, 0.6, 6.4); day(lerp(0.2, 0.7, k)); sun(lerp(352, 330, k), lerp(120, 46, k), 14, now, 0.4 + 0.6 * k); far(226, 0.7); const w = Math.sin(now * 0.7) * 0.01;
      // 一根树枝伸到眼前：先是硬的灰枝，芽尖变绿变软，叶子张开
      at(-60, 186, w, () => { const P = (t) => [t * 380, -Math.sin(t * 1.9) * 78 + t * 26], S = []; for (let t = 0; t <= 1.001; t += 0.04) S.push(P(t)); for (let n = 0; n < S.length - 1; n++) seg(...S[n], ...S[n + 1], '146,136,146', 1, 15 - n * 0.44); for (let n = 0; n < S.length - 1; n++) seg(S[n][0], S[n][1] - 3, S[n + 1][0], S[n + 1][1] - 3, '196,186,190', 0.5, 2); seg(...P(0.82), ...P(1), `${Math.round(lerp(146, 150, k))},${Math.round(lerp(136, 200, k))},${Math.round(lerp(146, 130, k))}`, 1, 6);
        const leaf = (x, y, a, z) => at(x, y, a, () => { if (z < 0.06) return; g.scale(z, z); seg(0, 0, 0, -13, '170,214,160', 1, 2.2); shape([[0, -10], [-20, -12, -27, -26], [-19, -29], [-21, -46, -11, -49], [-6, -42], [-3, -62, 0, -64], [3, -62, 6, -42], [11, -49], [21, -46, 19, -29], [27, -26], [20, -12, 0, -10]]); g.closePath(); fill('#3f7f5a'); ink('196,240,200', 1, 1.5); seg(0, -12, 0, -56, '196,240,200', 0.8, 1.1); for (const e of [-1, 1]) { seg(0, -15, e * 19, -25, '196,240,200', 0.7, 1); seg(0, -20, e * 11, -42, '196,240,200', 0.7, 1); } });
        [[0.4, -0.7], [0.52, 0.5], [0.62, -0.5], [0.74, 0.7], [0.84, -0.2], [0.92, 1.1], [1, 1.5], [1, 0.4]].forEach(([t, a], n) => { const [x, y] = P(t), q = ramp(k, n * 0.07, 0.5 + n * 0.07); shape([[x - 5, y - 3], [x - 5, y - 15, x + Math.sin(a) * 9, y - 17], [x + 7, y - 10, x + 5, y - 2]]); g.closePath(); fill(q > 0.1 ? '#6a9a62' : '#8a7e84'); ink('220,230,200', 0.9, 1); leaf(x, y - 3, a, q * 0.92); }); });
    },
    door({ s, now }) {
      room(now, { FY: 214 }); g.fillStyle = 'rgba(6,9,22,0.35)'; g.fillRect(L, -400, R - L, 1100); const k = ramp(s, 0.4, 6); haze(200, 214, 220 * k + 1, 60 * k + 1, 1.1 * k); box(140, 58, 120, 156, `rgb(${Math.round(lerp(20, 255, k))},${Math.round(lerp(24, 226, k))},${Math.round(lerp(44, 158, k))})`); planks(145, 63, 110, 148 - k * 1.5); box(128, 46, 144, 14, '#5a4430', WOOD, 1, 1.6); for (const x of [128, 260]) box(x, 58, 12, 156, '#5a4430', WOOD, 1, 1.4); // 门还关着，外面的光已经从门缝里进来
      for (let n = 1; n < 5; n++) seg(145 + n * 22, 66, 145 + n * 22, 208, '255,232,176', k * 0.9, 1.8); for (let n = 0; n < 4; n++) quad([[152 + n * 24, 214], [166 + n * 24, 214], [200 + (159 + n * 24 - 200) * 2.5 + 16, 300], [200 + (159 + n * 24 - 200) * 2.5 - 16, 300]], `rgba(255,226,158,${0.26 * k})`); box(150, 132, 100, 9, '#6a4e34', WOOD, 1, 1.3); for (const e of [162, 232]) box(e, 127, 7, 19, '#4a3826', WOOD, 1, 1.1); // 里面横着一根木门闩
      for (let n = 0; n < 3; n++) { const x = [56, 86, 330][n], y = [226, 242, 234][n]; dis(x, y, 6); ring(x, y, 12, LAMP, 0.5 * k, 1.1); } for (let n = 0; n < 3; n++) { const q = (now * 0.5 + n / 3) % 1; ring(200, 206, 12 + q * 40, GOLD, k * 0.5 * (1 - q), 1.2); } 
    },
    pass({ s, now }) {
      const k = ramp(s, 1, 6); g.fillStyle = '#04060e'; g.fillRect(L, -400, R - L, 1100); fade(1 - k, () => { day(0.4); sun(320, 50, 12, now); }); // 山和天像一幅画慢慢褪掉
      const M = [[L, 150], [-300, 90], [-200, 140], [-90, 74], [10, 134], [70, 80], [130, 128], [196, 58], [262, 130], [320, 90], [400, 136], [500, 70], [600, 132], [700, 84], [R, 140]]; fade(1 - k * 0.94, () => { path(M); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#1c284c'); path(M); ink(STONE, 0.9, 1.5); jerusalem(110, 214, 0.36, now, { lit: 1 - k }); g.fillStyle = '#18213f'; g.fillRect(L, 212, R - L, 400); }); for (let n = 0; n < 130; n++) { const [a, b, c, d] = RND[n + 90], x = L + ((a * 1240 + n * 31) % 1240), y = 70 + b * 160, q = cl(k * 1.4 - c * 0.4); if (q > 0) { ell(x + q * 60, y - q * (14 + d * 50), 1.5, 1.5); fill(`rgba(${STONE},${0.85 * (1 - q)})`); } }
      haze(200, 216, 130, 80, 0.8 + 0.4 * k); gold(200, 216, now, 9); four([[160, 236], [238, 238], [136, 224], [264, 226]]); // 话还在：一圈圈金色的声音一直传出去
      for (let n = 0; n < 7; n++) { const q = (now * 0.1 + n / 7) % 1, r = 22 + q * lerp(120, 330, k), P = []; for (let m = -20; m <= 20; m++) { const t = -Math.PI / 2 + (m / 20) * 1.25, w = r + Math.sin(m * 0.8 + n * 2 + now * 1.4) * (1 + r * 0.02); P.push([200 + Math.cos(t) * w, 216 + Math.sin(t) * w * 0.86]); } line(P, n % 2 ? GOLD : HOLY, 0.95 * Math.sin(Math.PI * cl(q + 0.08)), 2); }
    },
    hidden({ s, now }) {
      sky(1); far(206, 0.7); ground(212, '#18213e'); const k = ramp(s, 0.6, 5); haze(200, -16, 300, 90, 1.3); light(200, -10, 12, HOLY, 1); // 云上面的光知道；云下面的都看不见
      for (let r = 0; r < 2; r++) for (let n = 0; n < 15; n++) { const [a, b, c] = RND[n + r * 15 + 20], x = -260 + n * 66 + r * 30 + Math.sin(now * 0.3 + n) * 5, y = 40 + r * 17 + b * 6, w = 40 + a * 16; ell(x, y, w, w * 0.45); fill(r ? '#2c3658' : '#3a4568'); for (let m = 0; m < 4; m++) { ell(x, y + m * 2, w * (1 - m * 0.18), w * 0.45 * (1 - m * 0.18), 0, 0.1, Math.PI - 0.1); ink(PALE, m ? 0.22 : 0.8, m ? 0.8 : 1.3); } }
      for (const [x, y] of [[48, 134], [126, 104], [338, 118]]) { angel(x, y, now, 1, 0.55); gaze(x, y - 16, lerp(x, 200, 0.3), 74, HOLY, k, 0.15, 1, 4); } gold(200, 204, now, 8); gaze(200, 188, 200, 74, GOLD, k, 0.1, 1, 9); four([[150, 230], [250, 232], [122, 218], [282, 220]]); for (const [x, y] of [[150, 220], [250, 222], [122, 208], [282, 210]]) gaze(x, y, lerp(x, 200, 0.4), 76, LAMP, k * 0.9, 0.08, 1, 8);
    },
    leave({ s, now }) {
      day(0.5); far(120, 0.8); ground(128, '#1d2745'); const P = curve([206, 226], [280, 250], [320, 180], [372, 136]); road(P, 26, 8); wall(-20, 116, 196, 104, '#2b3554', 13); box(-28, 108, 212, 9, '#4a5170', STONE, 1, 1.3); box(18, 78, 74, 32, '#22304f', PALE, 1, 1.2); seg(14, 78, 96, 78, STONE, 1, 2.4); box(48, 88, 12, 14, 'rgba(246,206,128,0.85)', GOLD, 1, 1); box(118, 152, 44, 68, '#0a0f1f', STONE, 1, 1.8); box(108, 142, 64, 11, '#5a4430', WOOD, 1, 1.3); { const q = g.createLinearGradient(0, 152, 0, 220); q.addColorStop(0, 'rgba(150,110,70,0.5)'); q.addColorStop(1, 'rgba(246,206,128,0.85)'); box(120, 154, 40, 66, q); }
      const A = '255,196,130', t = ramp(s, 2.6, 7.2), W = [[22, 236, 'jar'], [62, 244, 'mill'], [104, 238, 'hoe'], [178, 226, 'lamp']]; W.forEach(([x, y, w], n) => { const q = ramp(s, 0.2 + n * 0.55, 1.4 + n * 0.55); if (w === 'jar') jar(x + 15, y + 12, 30, 1); if (w === 'mill') { ell(x + 18, y + 9, 13, 5); fill('#59607c'); ink(STONE, 1, 1.2); ell(x + 18, y + 4, 10, 4); fill('#6d7490'); ink(STONE, 1, 1.1); seg(x + 24, y + 3, x + 24, y - 6, WOOD, 1, 2.4); } if (w === 'hoe') { seg(x + 10, y + 12, x + 20, y - 24, WOOD, 1, 2.2); path([[x + 18, y - 25], [x + 30, y - 22], [x + 28, y - 16]]); ink(STONE, 1, 3); } if (w === 'lamp') lamp(x + 18, y - 8, now, 0.3 + 0.7 * q, 0.8); folk(x, y, 5.2); ring(x, y, 9.5, A, q, 1.4); if (q > 0 && q < 1) light(lerp(206, x, q), lerp(214, y, q) - Math.sin(q * Math.PI) * 26, 3.4, A, 1); }); // 主人把各样的事交到各人手里，然后上路
      const [x, y] = P(t); prints(P, t, A, 1, 0.06); haze(x, y - 8, 44, 34, 0.8, A); light(x, y - 8, lerp(8.4, 4, t), A, 1); seg(x + 11 - t * 4, y + 8 - t * 4, x + 12 - t * 4, y - 24 + t * 14, WOOD, 1, 2.2);
    },
    watches({ s, now }) {
      const X = [L, 100, 200, 300, R], S = [(k) => { K.sky(0.3); dawn(0.9 * k); sun(50, 122, 11, now, k); }, () => { K.sky(1); moon(150, 40, 15); }, () => { K.sky(1); moon(272, 112, 11, 0.7); dawn(0.12); }, (k) => { K.sky(0.2); dawn(k); sun(352, 116, 12, now, k); }]; S.forEach((f, n) => { const k = ramp(s, n * 1.6, n * 1.6 + 1.2); g.save(); g.beginPath(); g.rect(X[n], -400, X[n + 1] - X[n] + 0.5, 1100); g.clip(); fade(1, () => K.sky(0.2)); g.fillStyle = `rgba(4,6,16,${0.75 * (1 - k)})`; f(Math.max(0.01, k)); g.fillStyle = `rgba(6,9,22,${0.7 * (1 - k)})`; g.fillRect(L, -400, R - L, 1100); far(152, 0.8); g.restore(); }); for (const x of [100, 200, 300]) seg(x, -200, x, 152, GOLD, 0.55, 1.2);
      // 傍晚、半夜、鸡叫、清早：天在换，看门的灯一直亮着
      wall(L, 152, 1240, 74, '#2b3554', 13); box(L, 144, 1240, 9, '#4a5170', STONE, 1, 1.3); rooster(252, 144, 0.92, ramp(s, 3.6, 4.4), now); if (s > 4) say(226, 98, Math.PI * 1.05, now * 1.5, SUN, ramp(s, 4, 5), 30, 5, 0.6); g.fillStyle = '#1a2240'; g.fillRect(L, 226, R - L, 400); seg(L, 226, R, 226, STONE, 0.8, 1.2);
      const t = cl(s / 6.4) * 3.5, x = 42 + Math.min(3.1, t) * 100; for (let n = 0; n < 4; n++) { const k = ramp(s, n * 1.6, n * 1.6 + 0.8); if (k > 0.02) { const X0 = 42 + n * 100 + (n === 3 ? 10 : 0); lamp(X0 + 18, 226, now, k, 1); folk(X0, 224, 6, k); } }
    },
    asleep({ s, now }) {
      const k = ramp(s, 2.2, 4); room(now, { FY: 188 }); g.fillStyle = `rgba(4,6,16,${0.4 * (1 - k)})`; g.fillRect(L, -400, R - L, 1100); for (const [x, y, w] of [[72, 214, 44], [170, 232, 48], [54, 250, 46]]) { mat(x, y, w); const b = 1 + 0.12 * Math.sin(now * 1.5 + x); light(x, y - 10 - k * 4, 5 * b, LAMP, lerp(0.35, 0.8, k)); } at(122, 196, 0, () => { shape([[-12, -3], [-9, 7, 0, 7], [11, 6, 14, -3], [6, -6, -12, -3]]); g.closePath(); fill('#5a4230'); ink(WOOD, 1, 1.2); seg(12, -4, 14, -8, '150,140,130', 1, 1.6); for (let n = 0; n < 2; n++) { const P = []; for (let q = 0; q <= 1; q += 0.1) P.push([14 + n * 3 + Math.sin(q * 6 + now + n) * 4, -9 - q * 28]); line(P, PALE, 0.4, 1.1); } }); // 灯灭了，人睡着；门忽然开了
      const A = '255,196,130'; box(268, 78, 72, 110, '#0a1022', STONE, 1, 2); if (k > 0) { const q = g.createLinearGradient(0, 78, 0, 188); q.addColorStop(0, `rgba(200,150,96,${k})`); q.addColorStop(1, `rgba(255,230,170,${k})`); box(268, 78, 72, 110, q); quad([[268, 188], [340, 188], [250, 300], [60, 300]], `rgba(255,226,158,${0.2 * k})`); } box(258, 67, 92, 12, '#5a4430', WOOD, 1, 1.4); if (k < 0.98) { g.save(); g.translate(340, 0); g.scale(lerp(1, 0.28, k), 1); planks(-72, 78, 72, 110); g.restore(); } else planks(341, 78, 22, 112);
      if (k > 0.05) { haze(304, 164, 70 * k, 60 * k, k, A); light(304, 166, 9, A, k); seg(320, 188, 321, 146, WOOD, k, 2.4); } 
    },
    all({ s, now }) {
      sky(1); K.moon(322, 34, 0.9); const lit = (d) => ramp(s, 1 + d * 5, 2 + d * 5); hills(128, L, R, 0.9); g.fillStyle = '#141d39'; g.fillRect(L, 127, R - L, 500); const D = []; for (let r = 0; r < 5; r++) for (let n = 0; n < 15; n++) { const [a, b] = RND[r * 15 + n + 30], z = 0.24 + r * 0.13; D.push([-330 + n * 78 + a * 30 + (r % 2) * 34, 144 + r * 21 + b * 5, z, r]); } // 从一家门口的灯，到地极每一家门口的灯
      for (const [x, y, z, r] of D) { if (r === 4 && x > 100 && x < 300) continue; const d = cl(Math.hypot((x - 200) / 480, (y - 232) / 150)), q = lit(d); house(x, y, z, now, { stair: 0, lit: q * 0.7 }); if (q > 0.02) { haze(x + 22 * z, y, 46 * z, 34 * z, q); light(x + 22 * z, y + 3 * z, 5.6 * z + 0.6, SUN, q); } }
      house(172, 238, 1.1, now, { stair: 0, lit: 0.9 }); lamp(226, 238, now, 1, 1.1); dis(204, 238, 7); 
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
