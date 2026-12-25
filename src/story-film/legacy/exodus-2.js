// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《出埃及记》第 2 章故事版的画面：芦苇里的箱子、打死埃及人、逃到米甸、井边、呼喊上到天上。
// 摩西 金（这时还没有杖），母亲与以色列人 蓝白，姐姐 淡粉，法老 红加冠，埃及人 红；法老的女儿 淡紫、头上一朵莲花；流珥（就是叶忒罗）青，女儿们 浅青，西坡拉 嫩绿；赶人的牧羊人 灰褐。
// 布景都从 exodus-1.js 的 exodusProps 来；这里另有纸莎草箱子、井、水槽。上帝听见、看见只画从高处来的光。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { CORE, JETHRO, MIRIAM, MUD, RED, SAND, STRAW, WOOD, crownTable, exodusProps } from './exodus-1.js';

export const PRINCESS = '196,156,240', SISTERS = '150,222,214', ZIPPORAH = '190,232,130', HERDER = '186,158,126';
const RND = (() => { const r = seeded(4409); return Array.from({ length: 700 }, () => r()); })();

/** 第 2、4 章共用：箱子、井、水槽、公主 */
export function midianProps(K) {
  const { g, at, ell, fill, ink, light, path, ring, seg } = K, P = exodusProps(K), { babe, fade, glow, quad, shape } = P;
  const princess = (x, y, k = 1, now = 0) => { light(x, y, 6 * k, PRINCESS, 1); at(x, y - 10 * k, 0, () => { g.scale(k, k); for (const t of [-0.75, 0.75, -0.38, 0.38, 0]) at(0, 0, t, () => { shape([[0, 2], [-4.5, -6, 0, -15], [4.5, -6, 0, 2]]); g.closePath(); fill('#5a4a86'); ink('236,214,255', 1, 1); }); }); };
  /** 纸莎草编的箱子，中间在 (x, y)，约 84 宽 40 高。pitch 沥青涂到几成，lid 1 盖着 0 掀开，child 里面的孩子 */
  const chest = (x, y, k, now, { pitch = 1, lid = 1, child = 0 } = {}) => at(x, y, 0, () => {
    g.scale(k, k); const B = () => { shape([[-42, -12], [-38, 16], [-36, 21, -30, 21], [30, 21], [36, 21, 38, 16], [42, -12]]); g.closePath(); };
    if (lid < 0.98) { quad([[-42, -12], [42, -12], [34, -22], [-34, -22]], '#1c1824', STRAW, 1, 1.4); if (child) babe(-3, -13, 0.98, now, GOLD, child); }
    B(); fill('#75602c'); ink(STRAW, 1, 1.5); g.save(); B(); g.clip(); for (let n = -11; n <= 11; n++) seg(n * 3.9, -14, n * 3.5, 22, STRAW, 0.6, 1); for (let n = 0; n < 5; n++) seg(-44, -7 + n * 6.4, 44, -7 + n * 6.4, '120,92,40', 1, 1.6); if (pitch > 0.01) { const y0 = lerp(22, -9, pitch); g.beginPath(); g.moveTo(-46, 24); for (let q = -46; q <= 46; q += 4) g.lineTo(q, y0 + Math.sin(q * 0.4) * 1.6); g.lineTo(46, 24); g.closePath(); fill('rgba(17,14,20,0.9)'); ink('150,140,164', 0.9, 1); for (let n = 0; n < 7; n++) seg(-34 + n * 11, y0 + 6, -31 + n * 11, y0 + 14, '150,140,164', 0.4, 1); } g.restore(); B(); ink(STRAW, 1, 1.5);
    at(lerp(-40, 0, lid), lerp(-34, 0, lid), lerp(-0.75, 0, lid), () => { shape([[-44, -12], [-36, -24, 0, -26], [36, -24, 44, -12]]); g.closePath(); fill('#7f6a34'); ink(STRAW, 1, 1.5); for (let n = -5; n <= 5; n++) seg(n * 7.4, -13, n * 5.6, -23 + Math.abs(n) * 0.7, STRAW, 0.55, 0.9); });
  });
  /** 井：地上一个洞，边上一圈大小不一的粗石头。井口中间在 (x, y)，约 100 宽 */
  const well = (x, y, k, now) => at(x, y, 0, () => { g.scale(k, k); const st = (t, m) => { const w = 9 + RND[m] * 5, h = 7 + RND[m + 20] * 5, cx = Math.cos(t) * 42, cy = Math.sin(t) * 13; shape([[cx - w, cy + 5], [cx - w, cy - h, cx - w * 0.2, cy - h], [cx + w * 0.9, cy - h, cx + w, cy + 4], [cx, cy + 9, cx - w, cy + 5]]); g.closePath(); fill(m % 2 ? '#454360' : '#38364f'); ink(PALE, 1, 1.2); }; for (let m = 0; m < 7; m++) st(Math.PI * (1.06 + m * 0.147), m); ell(0, 0, 36, 10.5); fill('#081226'); ink(PALE, 0.8, 1); for (let n = 0; n < 2; n++) { ell(Math.sin(now + n) * 3, 2, 22 - n * 10, 5 - n * 2.4); ink('120,170,230', 0.85, 1); } for (let m = 0; m < 8; m++) st(Math.PI * (0.98 - m * 0.137), m + 9); });
  /** 石头水槽，左上角在 (x, y)，full 水多满 */
  const trough = (x, y, w, full, now) => { quad([[x, y], [x + w, y], [x + w - 5, y + 17], [x + 5, y + 17]], '#3e3c56', PALE, 1, 1.4); quad([[x, y], [x + 9, y - 8], [x + w - 5, y - 8], [x + w, y]], '#0f1830', PALE, 1, 1.1); if (full > 0.02) fade(full, () => { quad([[x + 6, y - 2], [x + 12, y - 7], [x + w - 8, y - 7], [x + w - 6, y - 2]], '#3f78b8'); for (let n = 0; n < 3; n++) seg(x + 20 + n * w * 0.26 + Math.sin(now * 2 + n) * 3, y - 4, x + 32 + n * w * 0.26, y - 4, LAMP, 0.9, 1); }); };
  /** 一路提过来的水：桶从 a 到 b */
  const bucket = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); shape([[-7, -10], [-6, 4], [0, 8, 6, 4], [7, -10]]); g.closePath(); fill('#5a4030'); ink(STRAW, 1, 1.2); ell(0, -10, 7, 2.4); fill('#3f78b8'); ink(LAMP, 0.9, 0.9); g.beginPath(); g.arc(0, -10, 7, Math.PI, TAU); ink(STRAW, 1, 1.1); });
  return { bucket, chest, princess, trough, well };
}

export const BEATS = [
  { at: '就把他藏了三个月', set: 'hide', dur: 7.5, p: { on: 1 } },
  { at: '涂上沥青和柏油', set: 'pitch', dur: 7, p: { on: 1 } },
  { at: '岸边的芦苇丛里', set: 'place', dur: 6, p: { on: 1 } },
  { at: '远远地站着', set: 'watch', dur: 6, p: { on: 1 } },
  { at: '下到河里来洗澡', set: 'bathe', dur: 7.5, p: { on: 1 } },
  { at: '她打开一看', set: 'open', dur: 6, p: { lift: 1 } },
  { at: '孩子的姐姐上前问', set: 'fetch', dur: 7, p: { on: 1 } },
  { at: '替我喂他奶', set: 'nurse', dur: 6, p: { on: 1 } },
  { at: '他就成了她的儿子', set: 'named', dur: 7, p: { on: 1 } },
  { at: '看见他们背的重担', set: 'burden', dur: 6.5, p: { on: 1 } },
  { at: '埋在沙里', set: 'sand', dur: 7.5, p: { on: 1 } },
  { at: '两个希伯来人在打架', set: 'fight', dur: 6, p: { near: 1, spread: 0 } },
  { at: '果然被人知道了', set: 'fight', dur: 6.5, p: { near: 1, spread: 1 } },
  { at: '摩西逃走了', set: 'flee', dur: 7, p: { on: 1 } },
  { at: '在一口井旁边坐下', set: 'midian', dur: 6.5, p: { on: 1 } },
  { at: '祭司有七个女儿', set: 'well', dur: 6.5, p: { fill: 1, push: 0, drink: 0 } },
  { at: '要把她们赶走', set: 'well', dur: 5.5, p: { fill: 1, push: 1, drink: 0 } },
  { at: '摩西却站起来', set: 'well', dur: 7, p: { fill: 1, push: 0, drink: 1 } },
  { at: '她们回到家', set: 'home', dur: 6, p: { on: 1 } },
  { at: '去请他来吃饭', set: 'meal', dur: 6.5, p: { on: 1 } },
  { at: '把女儿西坡拉嫁给了他', set: 'wed', dur: 6, p: { on: 1 } },
  { at: '给他起名叫革舜', set: 'son', dur: 6.5, p: { on: 1 } },
  { at: '埃及王死了', set: 'king', dur: 6, p: { on: 1 } },
  { at: '求救的声音上到了上帝那里', set: 'cry', dur: 7, p: { up: 1, down: 0 } },
  { at: '记起他和亚伯拉罕', set: 'oath', dur: 7.5, p: { on: 1 } },
  { at: '上帝看见了以色列人', set: 'cry', dur: 7, p: { up: 1, down: 1 } },
];
const START = {
  hide: { on: 0 }, pitch: { on: 0 }, place: { on: 0 }, watch: { on: 0 }, bathe: { on: 0 }, open: { lift: 0 }, fetch: { on: 0 }, nurse: { on: 0 }, named: { on: 0 }, burden: { on: 0 }, sand: { on: 0 }, fight: { near: 0, spread: 0 }, flee: { on: 0 }, midian: { on: 0 },
  well: { fill: 0, push: 0, drink: 0 }, home: { on: 0 }, meal: { on: 0 }, wed: { on: 0 }, son: { on: 0 }, king: { on: 0 }, cry: { up: 0, down: 0 }, oath: { on: 0 },
};

const sets = (K) => {
  const { g, at, bale, ell, fill, ink, light, moon, path, ring, seg, sky } = K;
  const P = exodusProps(K), { babe, basket, boss, box, column, cradle, curve, day, desert, donkey, drying, earth, fade, far, foe, folk, glow, gone, hall, home, house, lamp, longTent, mudpit, nile, one, palm, papyrus, pharaoh, pot, prints, pylon, pyramid, quad, reeds, rock, room, say, shape, sheep, stack, straw, sun, throne, tongue } = P;
  const { bucket, chest, princess, trough, well } = midianProps(K);
  const dots = (x0, y0, x1, y1, k, c, n = 16) => { for (let m = 1; m < n * k; m++) { ell(lerp(x0, x1, m / n), lerp(y0, y1, m / n), 1.8, 1.8); fill(`rgba(${c},0.85)`); } };
  const mos = (x, y, k = 1, now = 0) => one(x, y, GOLD, 5.6 * k, 1, now);
  const bank = (y, c = '#2c3a36') => { g.fillStyle = c; g.fillRect(L - 300, y, R - L + 600, 700); g.beginPath(); for (let x = L; x <= R; x += 12) g.lineTo(x, y + Math.sin(x * 0.03) * 2); ink(SAND, 0.9, 1.4); };

  return {
    hide({ s, now }) {
      // 屋角一块布后面藏着孩子；门外拿火把的人来回走。墙上刻道，一个月一道，一共三道
      room(now, { door: 1, warm: 0.7 }); const walk = ((now * 0.16) % 1) * 1.6 - 0.3, fx = lerp(300, 380, walk); g.save(); g.beginPath(); g.rect(319, 93, 42, 114); g.clip(); for (let n = 0; n < 5; n++) house(300 + n * 22, 184, 18, 14, 0.2); glow(fx + 8, 150, 60, 0.6, RED); foe(fx, 178, 1, 6); seg(fx, 178, fx + 9, 156, WOOD, 1, 2.4); tongue(fx + 9, 158, 17, 8, now * 4, 1); g.restore();
      for (let n = 0; n < 3; n++) { const a = ramp(s, 0.6 + n * 2, 1.6 + n * 2); seg(222 + n * 12, 92, 220 + n * 12, lerp(92, 118, a), STRAW, a, 2.6); } lamp(180, 112, 0.9, now, 0.8); box(156, 114, 48, 5, '#5a4030', WOOD, 1, 1);
      glow(84, 200, 90, 0.4, GOLD); cradle(84, 214, 1.05, now, 1, GOLD); const c = lerp(136, 118, ramp(s, 0.4, 2.4)); quad([[18, 74], [c, 74], [c + 6, 238], [16, 238]], 'rgba(74,46,66,0.72)', STRAW, 1, 1.4); for (let n = 1; n < 9; n++) { const x = lerp(18, c, n / 9); g.beginPath(); g.moveTo(x, 75); g.quadraticCurveTo(x + Math.sin(n * 2) * 4, 150, x + (n - 4) * 0.8, 238); ink(n % 2 ? STRAW : '40,24,40', 0.45, 1.2); } seg(8, 73, 150, 73, WOOD, 1, 3); one(lerp(172, 154, ramp(s, 0.4, 2.4)), 218, LAMP, 6.6, 1, now); pot(256, 210, 34); pot(282, 212, 26);
    },
    pitch({ s, now }) {
      // 箱子从底往上涂黑，再把孩子放进去
      room(now, { door: 0, warm: 1 }); lamp(66, 118, 1, now); box(40, 121, 60, 5, '#5a4030', WOOD, 1, 1); const k = ramp(s, 0.2, 3.8), c = ramp(s, 4, 6); for (let n = 0; n < 9; n++) seg(300 + n * 9, 232 + (n % 3) * 3, 354 + n * 6, 224 + (n % 4) * 4, n % 2 ? STRAW : '142,200,170', 0.9, 1.6);
      chest(196, 190, 2.1, now, { pitch: k, lid: 0, child: 0 }); if (c > 0) { const y = lerp(96, 162, c); babe(192, y, 1.95, now, GOLD, ramp(c, 0, 0.2)); g.save(); g.beginPath(); g.rect(80, 165, 240, 80); g.clip(); chest(196, 190, 2.1, now, { pitch: 1, lid: 0, child: 0 }); g.restore(); }
      at(330, 206, 0, () => { shape([[-22, -22], [-26, 6], [0, 18, 26, 6], [22, -22]]); g.closePath(); fill('#5a3f38'); ink(SAND, 1, 1.4); ell(0, -22, 22, 6); fill('#0c0a12'); ink('150,140,164', 1, 1.2); }); const bx = lerp(118, 274, 0.5 + 0.5 * Math.sin(s * 2.4)), by = lerp(224, 178, k); if (k < 1) { seg(bx, by, bx + 26, by - 34, WOOD, 1, 3.4); ell(bx, by, 5, 7); fill('#0c0a12'); ink('150,140,164', 1, 1); one(bx + 32, by - 42, LAMP, 7, 1, now); } else one(lerp(270, 262, c), lerp(120, 134, c), LAMP, 8, 1, now);
    },
    place({ s, now }) {
      // 从岸上推进水里，芦苇在前面合拢
      sky(0.9); K.dawn(0.25); far(100, 0.8); nile(108, 330, now); reeds(-420, 820, 128, 58, 60, now, (x) => x > 120 && x < 290, 0, 0.75); const k = ramp(s, 0.2, 4.6); quad([[L - 20, 226], [40, 220], [96, 250], [118, 320], [L - 20, 320]], '#3a3040', SAND, 1, 1.5); for (let n = 0; n < 6; n++) seg(-300 + n * 60, 238 + n * 6, -240 + n * 60, 238 + n * 6, SAND, 0.3, 0.8);
      const x = lerp(70, 206, k), y = lerp(206, 190, k) + Math.sin(now * 1.3) * 1.4 * k; for (let n = 0; n < 3; n++) { ell(x, y + 21, 56 + n * 16 + Math.sin(now * 1.2 + n) * 3, 8 + n * 4); ink(LAMP, k * (0.7 - n * 0.2), 1.1); } glow(x, y, 80, 0.35, GOLD); chest(x, y, 1.15, now); one(lerp(20, 58, ramp(k, 0, 0.6)), lerp(204, 238, k), LAMP, 7, 1, now); const c = ramp(s, 3, 5.6);
      reeds(130, 175, 236, 88 * c + 1, 5, now, null, 40, c); reeds(236, 300, 240, 92 * c + 1, 7, now, null, 60, c); reeds(300, 820, 262, 96, 34, now, null, 80);
    },
    watch({ s, now }) {
      // 近处棕榈树后面站着姐姐，远远望着芦苇里的箱子
      const k = ramp(s, 0.2, 3); sky(0.7); K.dawn(0.4); far(116, 0.8); nile(122, 200, now); reeds(230, 372, 168, 40, 17, now, null, 10, 0.95); glow(300, 166, 50, 0.45, GOLD); chest(300, 166 + Math.sin(now * 1.2), 0.5, now); reeds(272, 330, 186, 24, 7, now, null, 30); bank(200); for (const x of [-190, -110, 500, 590]) palm(x, 226, 74, 0.9);
      const x = lerp(-10, 92, k); palm(66, 262, 156, 1); palm(38, 258, 128, 0.95); for (let n = 0; n < 9; n++) { const a = -120 + n * 72 + RND[n] * 20; for (const d of [-1, 0, 1]) seg(a, 250, a + d * 5, 240, '142,200,170', 0.8, 1); } prints((t) => [lerp(-60, x - 10, t), 244], 1, MIRIAM, 1.1, 0.1); one(x, 234, MIRIAM, 6.6, 1, now); dots(x + 12, 228, 274, 176, ramp(s, 2.6, 4.8), MIRIAM, 18);
    },
    bathe({ s, now }) {
      // 法老的女儿走下石阶进到水里；她看见了，女仆过去把箱子拿过来
      day(0.5); pylon(-20, 142, 0.5); far(136, 0.6); earth(142, '#33293a', SAND, 0.6); palm(70, 146, 46, 0.9); palm(94, 148, 38, 0.8); nile(176, 330, now); const a = ramp(s, 0, 2.4), b = ramp(s, 3, 4.6), c = ramp(s, 4.8, 7.2); for (let n = 0; n < 4; n++) box(16 - n * 9, 168 + n * 9, 86 + n * 18, 9, '#4a4058', SAND, 1, 1.2);
      reeds(270, 820, 206, 54, 44, now, (x) => x > 296 && x < 352, 20); reeds(-420, -60, 206, 50, 26, now, null, 90); const px = lerp(58, 96, a), py = lerp(156, 218, a); for (let n = 0; n < 3; n++) ring(px, py + 3, 15 + n * 9, LAMP, a * (0.6 - n * 0.16), 1.1); for (let n = 0; n < 3; n++) foe(lerp(120, 178 + n * 26, ramp(s, 0, 5)), 158 + (n % 2) * 4, 1, 3.8); const mx = lerp(130, 292, b) - c * 142, my = lerp(196, 218, b);
      const cx = lerp(326, 170, c); glow(cx, 214, 50, 0.4, GOLD); chest(cx, 214 + Math.sin(now * 1.3), 0.58, now); foe(mx + (c > 0 ? 0 : 0) + c * 6 - 0, my + c * 14, 1, 4.6); dots(px + 12, py - 4, 298, 212, ramp(s, 1.8, 3.2) * (1 - b), PRINCESS, 18); princess(px, py, 1.15, now); reeds(276, 380, 262, 58, 10, now, null, 50);
    },
    open({ s, now, p }) {
      // 盖子掀开，里面的孩子在哭
      const k = p.lift; day(0.45); nile(110, 200, now); bank(196, '#3a3040'); reeds(-420, 30, 168, 62, 34, now, null, 5); reeds(330, 820, 168, 62, 38, now, null, 45); glow(196, 170, 150, 0.6 * k, GOLD); chest(196, 214, 1.9, now, { lid: 1 - k, child: k }); if (k > 0.4) for (const d of [-2.5, -1.9]) say(156, 180, d, now, GOLD, (k - 0.4) * 1.6, 38, 24, 0.3); princess(lerp(330, 300, k), lerp(130, 146, k), 1.7, now); foe(352, 212, 1, 6); foe(376, 222, 1, 5.4);
    },
    fetch({ s, now }) {
      // 姐姐跑回希伯来人的村子，把母亲叫来
      day(0.5); far(116, 0.7); earth(122, '#33293a', SAND, 0.6); for (const [x, y] of [[318, 160], [366, 164], [414, 158], [462, 164], [340, 178]]) house(x, y, 38, 28, 0.7); palm(300, 166, 44, 0.9); nile(236, 340, now); reeds(-420, 40, 246, 44, 30, now, null, 9); reeds(250, 820, 250, 40, 36, now, null, 70); glow(68, 212, 50, 0.45, GOLD); chest(68, 214, 0.6, now, { lid: 0, child: 1 }); princess(110, 206, 1.15, now); foe(34, 200, 1, 4); foe(18, 212, 1, 4);
      const Q = curve([138, 212], [190, 226], [260, 196], [338, 188]), go = ramp(s, 0.4, 3), back = ramp(s, 3.2, 6.6), t = s < 3.1 ? go : 1 - back * 0.86; prints(Q, go, MIRIAM, 1.1, 0.06); const [x, y] = Q(t); one(x, y - 4, MIRIAM, 5.4, 1, now); if (s > 2.4) { const [mx, my] = Q(cl(t + 0.1)); one(s < 3.1 ? 344 : mx, (s < 3.1 ? 182 : my - 6), LAMP, 6.6, 1, now); }
    },
    nurse({ s, now }) {
      // 母亲抱着自己的孩子，在自己家里；工钱是一筐筐粮食和布（那时没有硬币）
      room(now, { door: 1, dayK: 1, warm: 1 }); const k = ramp(s, 0.2, 3); lamp(74, 118, 1, now); box(46, 121, 60, 5, '#5a4030', WOOD, 1, 1); pot(60, 212, 34); glow(lerp(300, 170, k), 196, 110, 0.55, GOLD); const x = lerp(300, 170, k); babe(x, 198, 1.5, now, GOLD); one(x + 30, 186, LAMP, 9, 1, now); one(x - 46, 210, MIRIAM, 6, 1, now); for (let n = 0; n < 3; n++) { const a = ramp(s, 3 + n * 0.7, 3.8 + n * 0.7); fade(a, () => { basket(268 + n * 34, 238 + (n % 2) * 8, 1.35, `rgb(${STRAW})`); }); }
    },
    named({ s, now }) {
      // 王宫的水池边：一点小金光从水里被拉出来，长大，站到法老的女儿身边
      hall(now, { base: 176, top: 30, w: 26 }); quad([[60, 196], [340, 196], [386, 292], [14, 292]], '#1c3f70', GOLD, 1, 2); for (let n = 0; n < 7; n++) seg(66 - n * 6 + Math.sin(now + n) * 6, 206 + n * 12, 334 + n * 6 + Math.sin(now * 0.8 + n) * 6, 206 + n * 12, LAMP, 0.35, 0.8); const lily = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); ell(0, 3, 15, 5); fill('#2c6650'); ink('142,200,170', 1, 1); for (const t of [-0.9, 0.9, -0.45, 0.45, 0]) at(0, 1, t, () => { shape([[0, 0], [-4, -7, 0, -15], [4, -7, 0, 0]]); g.closePath(); fill('#c9b6ea'); ink('250,244,255', 1, 0.9); }); }); for (const [x, y, k] of [[96, 214, 1], [318, 218, 1.1], [70, 256, 1.3], [336, 262, 1.35], [286, 244, 1.1]]) lily(x, y, k);
      const a = ramp(s, 0.4, 3.6), b = ramp(s, 3.8, 6); for (let n = 0; n < 4; n++) { ell(200, 240, 14 + n * 15 + Math.sin(now * 1.4) * 2, 5 + n * 5); ink(LAMP, 0.85 - n * 0.18, 1.2); } const x = lerp(200, 232, b), y = lerp(236, 178, a) + b * 4, r = lerp(4, 8, a); if (a < 0.98 || b < 0.4) for (let n = 0; n < 7; n++) { const t = (now * 0.7 + n / 7) % 1; ell(200 + (n - 3) * 5, lerp(y + 8, 238, t), 1.4, 2.4); fill(`rgba(150,200,250,${1 - t})`); } glow(x, y, 60, 0.5, GOLD); one(x, y, GOLD, r, 1, now); princess(168, 180, 1.6, now); one(38, 186, LAMP, 6, 1, now); one(20, 192, MIRIAM, 5, 1, now);
    },
    burden({ s, now }) {
      // 他走出来，看见同胞背着东西，看见棍子落在一个人身上
      day(0.62); far(130, 0.6); earth(136, '#3a2c36', SAND, 0.6); pyramid(-100, 140, 0.6); drying(250, 150, 7, 3, 1); for (let n = 0; n < 13; n++) { const x = L + ((n * 96 + s * 13) % 1240), y = 196 + (n % 3) * 7; folk(x, y, 1, 4); bale(x, y - 5, 22, 13, 1); } stack(40, 252, 5, 2);
      const hit = Math.max(0, Math.sin(s * 2.6)), ex = 262, vx = 298; folk(vx, 246, 1, 6); light(ex, 236, 7.4, RED, 1); at(ex, 236, lerp(0.3, 1.5, 1 - hit * 0.8), () => seg(0, 0, 0, -38, '214,140,100', 1, 4)); for (let n = 0; n < 5; n++) seg(vx + 10 + n * 2, 232 - n * 2, vx + 15 + n * 3.4, 225 - n * 3, LAMP, 0.7 * (1 - hit), 1.4); const mx = lerp(-20, 158, ramp(s, 0.2, 3.4)); prints((t) => [lerp(-120, mx - 10, t), 250], 1, GOLD, 1.1, 0.06); mos(mx, 238, 1.3, now); if (s > 3) dots(mx + 14, 236, ex - 14, 236, ramp(s, 3, 4.4), GOLD, 10);
    },
    sand({ s, now }) {
      // 左边看看，右边看看，一个人也没有；红光灭了，沙子盖上去
      day(0.4); desert(140, { n: 11 }); const a = ramp(s, 0.2, 1.3) * (1 - ramp(s, 1.4, 1.8)), b = ramp(s, 1.8, 2.8) * (1 - ramp(s, 3, 3.4)), out = ramp(s, 3.4, 4.3), cov = ramp(s, 4.4, 7); if (a > 0) dots(166, 214, 0, 206, a, GOLD, 14); if (b > 0) dots(190, 214, 390, 206, b, GOLD, 16);
      const x = 246, y = 236; light(x, y, 6.6 * (1 - out) + 0.01, RED, 1 - out); if (cov < 0.02) gone(x, y, 6.4, out); if (cov > 0.02) { for (let n = 0; n < 15; n++) { const w = 26 + RND[n + 60] * 34, v = y - 9 + n * 1.9, X = x + (RND[n + 80] - 0.5) * 34, u = cl(cov * 2 - n * 0.06); if (u <= 0) continue; shape([[X - w * u, v], [X - w * 0.4, v - 3, X, v], [X + w * 0.5, v + 3, X + w * u, v]]); ink('78,62,60', 1, 5.5); shape([[X - w * u, v], [X - w * 0.4, v - 3, X, v], [X + w * 0.5, v + 3, X + w * u, v]]); if (n % 3 === 1) ink(SAND, 0.45, 0.8); } for (let n = 0; n < 18; n++) { const t = (now * 0.9 + RND[n]) % 1; ell(x - 50 + t * 50 + RND[n + 30] * 24, y - 16 - Math.sin(t * Math.PI) * 26 + t * 20, 1.5, 1.5); fill(`rgba(${SAND},${cov < 1 ? 0.9 : 0})`); } }
      if (cov > 0.02 && cov < 0.6) gone(x, y, 6.4, 0.95 * (1 - cov / 0.6)); const hit = ramp(s, 3, 3.5) * (1 - ramp(s, 3.8, 4.6)); for (let n = 0; n < 8; n++) { const t = (n / 8) * TAU + 0.2; seg(x + Math.cos(t) * 11, y + Math.sin(t) * 11, x + Math.cos(t) * (16 + RND[n] * 8), y + Math.sin(t) * (16 + RND[n] * 8), LAMP, hit, 1.8); } mos(lerp(178, 226, hit) - cov * 14, 216 + hit * 12, 1.35, now);
    },
    fight({ s, now, p, B }) {
      const q = p.spread; day(0.62 - q * 0.3); pylon(lerp(330, 322, q), lerp(138, 146, q), lerp(0.42, 0.78, q)); far(132, 0.5); earth(138, '#3a2c36', SAND, 0.6); for (const x of [-150, -90, -20, 40, 420, 480]) house(x, 168, 44, 32, 0.6); stack(96, 172, 4, 3); if (q > 0.05) { pharaoh(322, 134, 1.2); }
      const back = (1 - q), h = Math.sin(now * 5) * 7 * back, ax = 218, bx = 262; seg(ax, 226, ax + 40 + h, 196 + h * 0.4, WOOD, 1, 3.4); seg(bx, 226, bx - 36 + h, 188 - h * 0.4, WOOD, 1, 3.4); folk(ax - Math.abs(h) * 0.4, 226, 1, 7); folk(bx + Math.abs(h) * 0.4, 226, 1, 7); const mx = lerp(-10, 146, p.near) - q * 32; mos(mx, 230, 1.4 - q * 0.25, now); if (!q) say(mx, 230, -0.05, now, GOLD, ramp(s, 2.6, 3.6), 46, 12, 0.4);
      const W = [[262, 226], [306, 204], [352, 214], [300, 180], [360, 180], [334, 152]], T = ramp(s, 0.6, 5.4) * 5; if (B.p.spread) { say(ax, 226, 3.1, now, LAMP, q, 62, 12, 0.35); for (let n = 0; n < 5; n++) { const a = cl(T - n); dots(...W[n], ...W[n + 1], a, n < 3 ? LAMP : RED, 7); if (a > 0 && a < 1) light(lerp(W[n][0], W[n + 1][0], a), lerp(W[n][1], W[n + 1][1], a), 3.4, CORE, 1); } } for (let n = 1; n < 5; n++) { const lit = B.p.spread ? cl(T - n + 1) : 0; if (n < 3) folk(...W[n], 1, 4 + lit * 1.4); else foe(...W[n], 1, 4 + lit * 1.4); } for (let n = 0; n < 9; n++) { const x = 20 + n * 26, y = 184 + RND[n] * 10; folk(x, y, 1, 3.2); }
    },
    flee({ s, now }) {
      // 他往东跑进旷野，后面门里的兵拿着矛追出来
      const k = ramp(s, 0, 6.4); sky(1); moon(326, 42, 1, 0); desert(150, { n: 16 }); pyramid(-150, 164, 0.8); pylon(20, 176, 0.72); pharaoh(20, 164, 1.05); const mx = lerp(86, 342, k), gy = (x) => 226 + Math.sin(x * 0.02) * 9; prints((t) => { const x = lerp(60, mx - 12, t); return [x, gy(x) + 9]; }, 1, GOLD, 1.3, 0.035); for (let n = 0; n < 7; n++) { const x = lerp(20, 60 + n * 19, ramp(s, 0.6 + (6 - n) * 0.2, 4.6)), y = 206 + (n % 3) * 15, a = ramp(s, 0.6, 1.4); fade(a, () => { seg(x + 7, y + 10, x + 11, y - 24, WOOD, 1, 1.8); quad([[x + 8, y - 22], [x + 12, y - 33], [x + 14.6, y - 22]], `rgb(${RED})`); }); foe(x, y, a, 4.6); } mos(mx, gy(mx), 1.35, now);
    },
    midian({ s, now }) {
      // 白天，另一片旷野；一口井
      const k = ramp(s, 0.2, 4.6); day(0.75); sun(324, 50, 12, now); desert(150, { n: 20 }); palm(292, 186, 62, 0.95); palm(312, 190, 48, 0.85); well(226, 202, 1.05, now); const Q = curve([-130, 256], [-20, 262], [70, 246], [152, 226]), [x, y] = Q(k); prints(Q, k, GOLD, 1.3, 0.04); mos(x + ramp(s, 4.8, 5.8) * 4, y - 8 + ramp(s, 4.8, 5.8) * 8, 1.4, now);
    },
    well({ s, now, p, B }) {
      const f = p.fill, q = p.push, d = p.drink, back = B.p.drink; day(0.68); desert(138, { n: 18 }); palm(76, 170, 60, 0.9); palm(54, 174, 46, 0.8); trough(196, 218, 150, f, now);
      // 羊：等在右边，后来都到水槽边喝水
      [[214, 262], [252, 268], [292, 262], [332, 268], [370, 260], [404, 268]].forEach(([x, y], n) => { const X = lerp(x + 74 + q * 40, x - 18, d); at(X, y, 0, () => { g.scale(d > 0.5 ? -1 : 1, 1); sheep(0, 0, 0.66, s * 5 * (d > 0.05 && d < 0.95 ? 1 : 0) + n, 0); }); }); well(134, 186, 0.92, now);
      const G = [[186, 178], [210, 192], [236, 182], [262, 194], [288, 184], [314, 196], [340, 186]]; G.forEach(([x, y], n) => { const X = x + q * 62 - (n === 0 ? 0 : 0), Y = y - q * 10; one(X, Y, n === 2 ? ZIPPORAH : SISTERS, n === 2 ? 5.6 : 5, 1, now); if (f < 0.97 || (!q && !d && n < 3)) bucket(X + 11, Y + 6, 0.62); });
      const gone0 = back ? ramp(s, 0.6, 3) : 0; if (q > 0.01 || back) for (let n = 0; n < 4; n++) { const x = lerp(-60, 156 + n * 21, back ? 1 - gone0 : q), y = 198 + (n % 2) * 18, a = 1 - ramp(gone0, 0.85, 1); fade(a, () => at(x, y, 0.5 + Math.sin(now * 3 + n) * 0.25, () => seg(0, 0, 0, -30, '206,176,140', 1, 2.8))); one(x, y, HERDER, 5.6, a, now); }
      const up = back ? ramp(s, 0, 1) : 0, go = back ? ramp(s, 1, 2.6) : 0, x = lerp(92, 186, up) - go * 12, y = lerp(222, 206, up); mos(x, y, 1.35 + 0.15 * up, now); if (go > 0.5) { const t = 0.5 - 0.5 * Math.cos(s * 2.2); bucket(lerp(158, 204, t), lerp(180, 206, t), 0.95); } if (back) for (let n = 0; n < 2; n++) ring(x, y, 14 + n * 7, GOLD, (1 - ramp(s, 3, 4)) * up * (0.8 - n * 0.3), 1.3);
    },
    home({ s, now }) {
      // 傍晚，帐篷前：父亲迎出来，七个女儿赶着羊回来，羊都喝饱了
      day(0.42); desert(146, { n: 14 }); longTent(92, 214, 1.7, 0.85); longTent(-70, 200, 1.2, 0.6); const k = ramp(s, 0.2, 3.6); for (let n = 0; n < 6; n++) at(lerp(430, 214, k) + n * 32, 252 + (n % 2) * 10, 0, () => { g.scale(-1, 1); sheep(0, 0, 0.62, (k < 1 ? s * 6 : 0) + n, 0); }); for (let n = 0; n < 7; n++) one(lerp(420, 204, k) + n * 24, 206 + (n % 3) * 9, n === 2 ? ZIPPORAH : SISTERS, 5.2, 1, now); one(lerp(100, 142, ramp(s, 1.6, 3.4)), 222, JETHRO, 7.4, 1, now); say(148, 220, -0.05, now, JETHRO, ramp(s, 3.6, 4.4), 38, 12, 0.4);
    },
    meal({ s, now }) {
      // 夜里，帐篷里铺着席子，饼和汤；他从外面的井边被请进来
      g.fillStyle = '#1c1626'; g.fillRect(L - 300, -400, R - L + 600, 1100); const top = (x) => 44 + ((x - 200) / 210) ** 2 * 26; g.save(); g.beginPath(); g.rect(250, 86, 128, 130); g.clip(); sky(1); moon(338, 112, 0.9, 0); desert(176, { n: 24 }); well(292, 192, 0.42, now); g.restore(); seg(250, 86, 250, 216, SAND, 1, 1.6); seg(378, 86, 378, 216, SAND, 1, 1.6); g.beginPath(); g.roundRect(244, 76, 140, 13, 6); fill('#3a2a3a'); ink(SAND, 1, 1.4); for (const x of [270, 314, 358]) seg(x, 75, x, 90, STRAW, 1, 1.8);  for (let n = -16; n < 24; n++) { const x = n * 34; if (x > 236 && x < 380) { seg(x, top(x), x, 86, MUD, 0.5, 1); continue; } g.beginPath(); g.moveTo(x, top(x)); g.quadraticCurveTo(x + 6, 130, x, 216); ink(MUD, 0.45, 1.1); } g.beginPath(); for (let x = L; x <= R; x += 14) g.lineTo(x, top(x)); ink(SAND, 1, 2); for (const x of [40, 236, 394]) seg(x, top(x), x, 236, WOOD, 1, 4.4);
      g.fillStyle = '#2e2430'; g.fillRect(L - 300, 216, R - L + 600, 500); seg(L, 216, R, 216, SAND, 0.6, 1); glow(150, 190, 200, 0.42, GOLD); quad([[46, 236], [256, 236], [280, 276], [22, 276]], '#5a4a2c', STRAW, 1, 1.5); for (let n = 1; n < 8; n++) seg(46 - n * 3, 236 + n * 5, 256 + n * 3, 236 + n * 5, STRAW, 0.4, 0.9); for (let n = 1; n < 13; n++) seg(46 + n * 16.2, 236, 22 + n * 19.8, 276, STRAW, 0.25, 0.9); for (const [x, y] of [[112, 250], [136, 260], [128, 246]]) { ell(x, y, 15, 5.4); fill('#a87a48'); ink(STRAW, 1, 1.2); } at(178, 252, 0, () => { shape([[-20, -8], [-16, 8, 0, 8], [16, 8, 20, -8]]); g.closePath(); fill('#5a3f38'); ink(SAND, 1, 1.3); ell(0, -8, 20, 5); fill('#8a5a34'); ink(SAND, 1, 1.1); }); for (let n = 0; n < 3; n++) { const t = (now * 0.3 + n / 3) % 1; g.beginPath(); for (let q = 0; q < 14; q += 2) g.lineTo(172 + n * 7 + Math.sin(q * 0.4 + now * 2 + n) * 2, 238 - t * 22 - q); ink(LAMP, 0.6 * Math.sin(Math.PI * t), 1.1); } lamp(56, 226, 1, now);
      for (let n = 0; n < 7; n++) one(24 + n * 27, 222 - Math.sin((n / 6) * Math.PI) * 14, n === 5 ? ZIPPORAH : SISTERS, 5.4, 1, now); one(26, 252, JETHRO, 8, 1, now); const k = ramp(s, 0.4, 4.4); mos(lerp(302, 252, k), lerp(192, 236, k), lerp(0.7, 1.6, k), now);
    },
    wed({ s, now }) {
      // 一顶新帐篷亮起来；金的和绿的走到一起，家里人围着
      sky(1); moon(66, 46, 1, 0); desert(150, { n: 14 }); longTent(48, 200, 1.05, 0.6); longTent(368, 204, 1.05, 0.5); const k = ramp(s, 0.4, 3.4), a = ramp(s, 2.6, 4.6); glow(206, 190, 150, 0.5 * a, GOLD); longTent(206, 214, 1.9, 0.06 + 0.94 * a); for (let n = 0; n < 6; n++) one(n < 3 ? 78 + n * 19 : 292 + (n - 3) * 19, 240 + (n % 2) * 8, SISTERS, 5, 1, now); one(54, 248, JETHRO, 7, 1, now); mos(lerp(110, 197, k), 240, 1.45, now); one(lerp(300, 217, k), 240, ZIPPORAH, 7.4, 1, now);
    },
    son({ s, now }) {
      // 儿子睡在筐里；他望着很远的西边，那里有一点埃及的影子
      const k = ramp(s, 0.4, 3); sky(0.85); K.dawn(0.22); desert(150, { n: 16, peaks: 0 }); fade(0.75, () => { pyramid(24, 152, 0.24); pyramid(54, 152, 0.17); pylon(84, 152, 0.14); }); longTent(292, 214, 1.8, 0.9); cradle(292, 236, 0.95, now, k, '214,232,150'); one(346, 226, ZIPPORAH, 7.2, 1, now); const x = lerp(240, 172, ramp(s, 2, 4.6)); mos(x, 226, 1.5, now); dots(x - 14, 218, 84, 158, ramp(s, 4.4, 6), GOLD, 16);
    },
    king({ s, now }) {
      // 宝座上的红光灭了，只剩冠；灯一盏盏暗下去
      hall(now, { lit: 1 - ramp(s, 1, 4) * 0.8 }); throne(200, 206, 1.35); const k = ramp(s, 0.8, 3.4); for (const x of [96, 304]) { quad([[x - 7, 214], [x - 4, 172], [x + 4, 172], [x + 7, 214]], '#33385c', GOLD, 1, 1.2); lamp(x, 168, 0.9, now, 1 - k * 0.9); } light(200, 158, 9, RED, 1 - k); gone(200, 158, 8.4, k); crownTable(K, 350, 222, 1.3 + k * 0.4); for (let n = 0; n < 8; n++) foe(n < 4 ? 40 + n * 24 : 268 + (n - 4) * 24, 234 + (n % 2) * 8 + k * 6, 1 - k * 0.3, 4);
    },
    cry({ s, now, p }) {
      const u = p.up, d = p.down; sky(1); far(158, 0.6); earth(166, '#2a2333', SAND, 0.5); glow(200, 0, 210, 0.3 * u + 0.4 * d, d > 0.5 ? GOLD : CORE); if (d > 0.01) { const y = lerp(0, 300, d); g.save(); g.beginPath(); g.rect(L, -400, R - L, 400 + y); g.clip(); const q = g.createLinearGradient(0, 0, 0, 300); q.addColorStop(0, `rgba(${CORE},${0.16 * d})`); q.addColorStop(1, `rgba(${GOLD},${0.2 * d})`); g.fillStyle = q; g.fillRect(L, -400, R - L, 1100); g.restore(); }
      drying(262, 176, 8, 3, 1, 0.9); mudpit(70, 200, 52, 18, now); stack(20, 262, 6, 2);
      for (let n = 0; n < 46; n++) { const x = -160 + RND[n] * 720, y = 190 + RND[n + 60] * 66; light(x, y, 4 + d * 1.2, d > 0.5 ? '255,232,176' : LAMP, 1); if (n % 2 === 0 && x > -40 && x < 440) { const t = (now * 0.17 + RND[n + 120]) % 1, X = (v) => lerp(x, 200 + (x - 200) * 0.3, v), Y = (v) => lerp(y - 8, 4, v); g.beginPath(); for (let m = 0; m <= 8; m++) { const v = cl(t - m * 0.018); g.lineTo(X(v) + Math.sin(v * 30 + n) * 3.4, Y(v)); } ink(LAMP, u * Math.sin(Math.PI * t) * (1 - d * 0.75), 2); } }
      for (let n = 0; n < 4; n++) { const x0 = [100, 196, 316, 384][n]; boss(x0, [168, 178, 214, 188][n], 1.15, now, n % 2 ? -1 : 1, 0.35 * (1 - d), 1 - d * 0.35); }
    },
    oath({ s, now }) {
      // 三代祖先的帐篷，从前立下的约像一条金线，从一家传到一家，一直连到现在做苦工的人
      sky(1); glow(200, -10, 200, 0.42, CORE); far(142, 0.7); earth(150, '#231f33'); const T = [[52, 176, 0.75], [142, 184, 0.88], [240, 194, 1]]; T.forEach(([x, y, k], n) => { const a = ramp(s, 0.2 + n * 1.3, 1.4 + n * 1.3); glow(x, y - 16, 60 * k + 20, 0.5 * a, GOLD); longTent(x, y, k, 0.1 + 0.9 * a); one(x + 12 * k, y + 8, '248,184,104', 5 + k * 2, 0.35 + 0.65 * a, now); });
      const Q = [[64, 184], [152, 193], [252, 203], [330, 226]], t = ramp(s, 0.6, 6) * 3; for (let n = 0; n < 3; n++) { const a = cl(t - n), [x0, y0] = Q[n], [x1, y1] = Q[n + 1]; if (a <= 0) continue; g.beginPath(); for (let v = 0; v <= a + 0.001; v += 0.05) g.lineTo(lerp(x0, x1, v), lerp(y0, y1, v) + Math.sin(v * Math.PI) * 14); ink(GOLD, 1, 2.2); } const b = ramp(s, 5, 6.8); for (let n = 0; n < 40; n++) { const x = 300 + RND[n] * 260, y = 208 + RND[n + 60] * 56; light(x, y, 3.8 + b, b > 0.5 ? '255,232,176' : LAMP, 1); } for (let n = 0; n < 12; n++) { box(268 + n * 40, 254 + (n % 2) * 5, 30, 8, '#694736', SAND, 0.8, 0.9); }
      for (let n = 0; n < 3; n++) { const [x, y] = T[n], a = ramp(s, 0.4 + n * 1.3, 1.6 + n * 1.3); for (let m = 0; m < 5; m++) { const v = (now * 0.16 + m / 5) % 1; ell(lerp(200, x, v), lerp(4, y - 34, v), 1.6, 1.6); fill(`rgba(${CORE},${a * Math.sin(v * Math.PI)})`); } }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
