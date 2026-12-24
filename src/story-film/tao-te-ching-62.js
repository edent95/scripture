// 《道德经》第 62 章的画面：大山深处亮着金光的山洞，鸟、马和人都躲进去；打开的木箱里的金光；做错事的人也躲进同一个洞；集市上拿好听的话换钱；帮老人背柴的人站到高处；待在村外的人又被接回火边；玉璧和四匹马的车，和席子上安静的一点金光；接到水的空罐子；从背上掉下来的石头；整块天下都朝着中间的金光。没有情节，只画经文说的比喻和关系。
// 和前面各章同一套说法：道 = 没有边的金光（第 1、21 章），照着道做事的人 = 金光点，别人 = 蓝白光点，王（天子）= 高台伞盖下的紫光，话 = 金色的珠子（第 17、30 章），被捧起来 = 从上面照下来的一束暖白光（第 3 章），天下 = 海中间的一块地（第 13、29 章）。
// 这一章自己的说法：不好的人 = 红光点，罪 = 背在背上的石头；三公 = 三个大一点的蓝白光。
import { GOLD, LAMP, PALE, TAU, lerp, makeFilm, ramp } from './kit.js';
import { CLAY, HOT, RED, STRAW, WARM, taoMore } from './tao-te-ching-60.js';

export const BEATS = [
  { at: '是万物藏身的深处', set: 'cave', dur: 8, p: {} },
  { at: '它是好人的宝贝', set: 'chest', dur: 7, p: {} },
  { at: '用来保全自己的东西', set: 'refuge', dur: 8, p: { next: 1 } },
  { at: '漂亮的话可以拿去做买卖', set: 'market', dur: 8, p: {} },
  { at: '可以让人高出别人', set: 'lift', dur: 8, p: {} },
  { at: '又怎么会抛弃他呢', set: 'fetch', dur: 8, p: {} },
  { at: '拥立天子', set: 'court', dur: 8, p: {} },
  { at: '还不如坐着把这个道献上去', set: 'court', dur: 8, p: { next: 1 } },
  { at: '有所求就能得到', set: 'spring', dur: 8, p: {} },
  { at: '有罪就能免除', set: 'load', dur: 8, p: {} },
  { at: '所以它被天下人看重', set: 'isle', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { next: 0 }]));
const STONE = '170,180,206';

const sets = (K0) => {
  const K = taoMore(K0);
  const { g, at, ell, fill, horse, ink, light, path, seg, sky, water, haze, fade, man, sage, shape, box, shade, mix, house, bush, sides, campfire, terrace, king, field, pot, bale, bead, spokes, mat, bowl, folk, boat, foot, jar } = K;
  const bird = (x, y, z, t, c = LAMP) => at(x, y, 0, () => { g.scale(z, z); const f = Math.sin(t) * 7; g.beginPath(); g.moveTo(-16, -f); g.quadraticCurveTo(-7, -7 - f * 0.4, 0, 0); g.quadraticCurveTo(7, -7 - f * 0.4, 16, -f); ink(c, 1, 2); g.beginPath(); g.moveTo(-3, 0); g.quadraticCurveTo(2, 5, 9, 1); ink(c, 1, 2.4); });
  /** 大山切开一个深洞，里面是金光 */
  const cave = (lit, now, half) => {
    field(226, half); sides(232, 1.1);
    shape([[-40, 240], [10, 176], [52, 132], [96, 96], [140, 60], [178, 30], [214, 22], [252, 48], [300, 88], [346, 138], [396, 190], [446, 240]], '#222d50', PALE, 1, 1.7);
    for (const [x0, y0, x1, y1] of [[150, 62, 120, 112], [178, 40, 160, 84], [236, 46, 262, 92], [280, 80, 312, 126], [84, 116, 54, 170], [330, 134, 364, 190], [36, 160, 14, 204]]) for (let n = 0; n < 3; n++) seg(x0 + n * 7, y0 + n * 5, x1 + n * 7, y1 + n * 3, PALE, 0.32, 0.9);
    const hole = () => { path([[70, 262], [78, 226], [72, 206], [94, 178], [98, 156], [128, 142], [150, 118], [176, 124], [204, 104], [232, 116], [252, 112], [272, 138], [300, 150], [304, 178], [326, 200], [320, 228], [332, 262]]); g.closePath(); };
    hole(); fill('#0a0f20'); g.save(); hole(); g.clip();
    haze(200, 206, 170, (1 + 0.06 * Math.sin(now)) * lit, GOLD, 1.2); haze(200, 220, 100, 0.8 * lit, GOLD, 1.5); for (const [x, h] of [[128, 18], [166, 26], [236, 24], [280, 16]]) shape([[x - 7, 116], [x + 7, 116], [x + 3, 130 + h], [x, 140 + h], [x - 3, 130 + h]], '#1a2342', CLAY, 0.6, 1); g.fillStyle = 'rgba(20,24,44,0.9)'; g.fillRect(60, 252, 280, 40); g.restore(); hole(); ink(CLAY, 1, 1.8);
  };
  const fences = (f) => { for (let n = 0; n < 9; n++) { if (n > 2 && n < 6) continue; const y = 194 + n * 11, x = 196 - n * 1.6; for (const d of [-5, 5]) f(x + d, y); } };

  return {
    // 鸟、马、人一个个走进洞里，待在金光里
    cave({ s, now, half }) {
      cave(ramp(s, 0, 2.6), now, half); const go = (n) => ramp(s, 0.8 + n * 0.5, 4 + n * 0.5);
      horse(lerp(-60, 126, go(0)), 256, 0.6, go(0) * 25.13, 1, ['#33426e', LAMP, '51,66,110']);
      [[404, 214, 262, 160], [440, 120, 226, 142], [-40, 90, 170, 148]].forEach(([x0, y0, x1, y1], n) => bird(lerp(x0, x1, go(n + 1)), lerp(y0, y1, go(n + 1)), 0.7, now * (go(n + 1) < 1 ? 9 : 2) + n));
      [[440, 244, 276, 240], [470, 252, 254, 246], [500, 240, 296, 250], [530, 250, 236, 236]].forEach(([x0, y0, x1, y1], n) => man(lerp(x0, x1, go(n)), lerp(y0, y1, go(n)), 6));
    },
    // 红光从左边跑过来，躲进同一个洞
    refuge({ s, now, half }) {
      cave(1, now, half); [[262, 160], [226, 142]].forEach(([x, y], n) => bird(x, y, 0.7, now * 2 + n)); folk([[276, 240], [254, 246], [296, 250]], now, 6);
      const q = ramp(s, 0.3, 4.8), x = lerp(-50, 176, q), y = 246 - Math.abs(Math.sin(now * 6)) * 3 * (1 - q);
      for (let n = 0; n < 9; n++) { const fx = -40 + n * 23; if (fx < x - 12) foot(fx, 256 + (n % 2 ? 5 : -5), 0.8, 0, 0.9); }
      haze(x, y, 48, 0.8 * ramp(q, 0.75, 1)); light(x, y, 9, RED, 1);
    },
    // 夜里在自己屋里，打开木箱，金光照亮整间屋
    chest({ s, now, half }) {
      field(236, half); sides(240, 1.2); shape([[40, 108], [96, 50], [304, 50], [360, 108]], '#4a3f34', STRAW, 1, 1.5); for (let r = 0; r < 4; r++) for (let n = 0; n < 32; n++) { const u = (n + (r % 2) * 0.5) / 32, w = lerp(112, 152, r / 4), x = 200 - w + u * w * 2; seg(x, 54 + r * 13, x + (u - 0.5) * 9, 66 + r * 13, STRAW, 0.55, 1); }
      box(62, 108, 276, 138, '#1e274a', PALE, 1, 1.7); for (const x of [62, 330]) box(x, 108, 8, 138, '#5b4538', CLAY, 1, 1.2); const o = ramp(s, 1, 4); haze(216, 188, 150 * o, 0.95 * o, GOLD, 1.1); shade(216, 242, 66, 7); at(lerp(168, 284, o), lerp(182, 240, o) - Math.sin(o * Math.PI) * 26, -1.3 * o, () => box(0, 0, 96, 12, '#7a5a3e', CLAY, 1, 1.5)); box(168, 196, 96, 46, '#6a4c38', CLAY, 1, 1.6); for (const x of [180, 252]) seg(x, 196, x, 242, CLAY, 0.7, 2); seg(168, 219, 264, 219, CLAY, 0.5, 1);
      if (o > 0.1) { ell(216, 197, 44, 5); fill(`rgba(${WARM},${o})`); for (let n = 0; n < 9; n++) { const u = (now * 0.18 + n / 9) % 1; ell(180 + ((n * 47) % 74), 194 - u * 62, 1.8, 1.8); fill(`rgba(${WARM},${o * Math.sin(u * Math.PI)})`); } }
       man(lerp(96, 142, ramp(s, 0, 1.4)), 224 + Math.sin(now * 1.6) * 0.8, 8.5);
    },
    // 集市上，一串串好听的话送过去，铲子样的铜钱送回来
    market({ s, now, half }) {
      field(176, half); sides(188, 1.2); for (const [x, y] of [[-100, 200], [318, 184]]) { for (const e of [-34, 34]) seg(x + e, y, x + e, y - 48, CLAY, 1, 2.6); shape([[x - 46, y - 42], [x - 34, y - 60], [x + 34, y - 60], [x + 46, y - 42]], '#4a3f34', STRAW, 1, 1.3); jar(x - 16, y, 26); jar(x + 6, y, 22); bale(x + 26, y, 18, 14); }
      const pile = ramp(s, 2, 7); mat(116, 246, 132); for (const [x, h] of [[66, 36], [92, 30]]) jar(x, 246, h); for (let n = 0; n < 3; n++) bale(148 + (n % 2) * 10, 246 - n * 11, 26, 11);
      const spade = (x, y, r) => at(x, y, r, () => { g.scale(1.5, 1.5); shape([[-3, -11], [3, -11], [3, -5], [8, -4], [8, 9], [3, 6], [0, 8], [-3, 6], [-8, 9], [-8, -4], [-3, -5]], '#7a5c3c', '236,186,110', 1, 1); seg(0, -4, 0, 5, '236,186,110', 0.8, 0.7); });
      for (let n = 0; n < 5; n++) if (pile * 5 > n + 0.2) spade(196 + (n % 3) * 28 + (n > 2 ? 14 : 0), n > 2 ? 262 : 238, 0.12 * (n - 2));
      for (let n = 0; n < 9; n++) { const v = s * 0.32 - n / 9; if (v < 0) continue; const u = v % 1; bead(lerp(130, 290, u), 196 - Math.sin(u * Math.PI) * 44 + Math.sin(n * 2) * 4, 4.6, Math.sin(Math.PI * u) * 0.6 + 0.4); }
      for (let n = 0; n < 3; n++) { const u = (s * 0.3 + n / 3) % 1; if (s > 1.6 && pile < 0.99) spade(lerp(284, 206, u), 230 + u * 20 - Math.sin(u * Math.PI) * 14, u * 6.28); }
      man(118, 204, 9.5, 1, HOT); [[298, 212], [326, 224], [304, 244], [344, 206], [350, 246]].forEach(([x, y], n) => man(lerp(x + 60, x, ramp(s, n * 0.4, 2 + n * 0.4)), y + Math.sin(now * 1.7 + n) * 0.8, 6.4));
    },
    // 一个人替老人背柴送到家；他脚下的地升起来，大家都看着他
    lift({ s, now, half }) {
      field(196, half); sides(206, 1.2); const go = ramp(s, 0.2, 3), up = ramp(s, 3.6, 6.8), h = up * 62, put = ramp(s, 3, 3.8);
      if (up > 0.02) { haze(214, 222 - h, 96, 0.55 * up, '255,240,212'); g.beginPath(); g.moveTo(118, 248); g.bezierCurveTo(158, 244, 164, 238 - h, 196, 238 - h); g.lineTo(232, 238 - h); g.bezierCurveTo(264, 238 - h, 270, 244, 310, 248); g.closePath(); fill('#26305a'); ink(PALE, up, 1.4); for (let n = 0; n < 14; n++) { const gx = 176 + (n * 29) % 78, gy = 246 - ((n * 17) % 40) * up; for (const d of [-0.4, 0, 0.4]) seg(gx, gy, gx + d * 6, gy - 5, PALE, 0.45 * up, 0.8); } }
      house(350, 224, 1.05); const x = lerp(48, 214, go), y = 228 - h;
      for (let n = 0; n < 5; n++) at(lerp(x, 306, put), lerp(y - 14, 244, put) - n * 3.4, 0.15 - n * 0.06, () => { g.beginPath(); g.roundRect(-20, -2, 40, 4.6, 2); fill('#4b3831'); ink(CLAY, 1, 1); });
      man(x, y, 8.5); const ox = lerp(lerp(76, 242, go), 326, ramp(s, 3, 4.6)), oy = 240; man(ox, oy, 5, 0.85); seg(ox + 9, oy + 11, ox + 7, oy - 13, CLAY, 1, 1.8);
      [[88, 250], [112, 236], [128, 258], [300, 262], [280, 268], [64, 234], [348, 262]].forEach(([a, b], n) => { const q = ramp(s, 2.6 + n * 0.12, 4.6 + n * 0.12); man(lerp(a + (a < 200 ? -120 : 130), a, q), b, 5.6, q); });
    },
    // 红光一个人待在村外；金光拿着火把走出来，把他接回火边
    fetch({ s, now, half }) {
      field(180, half); for (const [x, y, z] of [[300, 196, 1], [356, 206, 1.1], [252, 190, 0.8], [490, 206, 1.1], [610, 200, 1]]) house(x, y, z); bush(-90, 206, 1.2); bush(-220, 200, 1.1); bush(22, 200, 0.9);
      const go = ramp(s, 0.4, 3), bk = ramp(s, 3.6, 7); g.beginPath(); g.moveTo(40, 252); g.quadraticCurveTo(160, 250, 280, 254); ink(CLAY, 0.4, 5);
      fences((x, y) => shape([[x - 4, y + 9], [x - 4, y - 16], [x, y - 22], [x + 4, y - 16], [x + 4, y + 9]], '#4b3831', CLAY, 1, 1)); campfire(306, 252, 32, now); folk([[272, 240], [338, 246], [322, 270], [282, 270]], now, 6);
      const gx = lerp(lerp(262, 92, go), 266, bk), gy = 234, rx = lerp(56, 240, bk), ry = lerp(244, 258, bk); for (let n = 0; n < 12; n++) { const x = 66 + n * 15; if (bk > 0 && x < rx - 8) foot(x, 256 + (n % 2 ? 5 : -5), 0.8, 0, 0.9); }
      haze(gx, gy, 70, 0.7); light(rx, ry, 8, mix(RED, '236,176,158', bk), 1); sage(gx, gy, 9, now); seg(gx + 11, gy + 8, gx + 11, gy - 18, CLAY, 1, 2); K.flame(gx + 11, gy - 17, 15, 9, now);
    },
    // 天子登上高台，三位大臣在下面；玉璧捧在前，四匹马的车跟在后。next：席子上一点金光，照亮了整个高台
    court({ s, now, B, half }) {
      const k = B.p.next, a = k ? 99 : s, t = k ? s : 0, dim = ramp(t, 1.6, 4), glow = ramp(t, 1.4, 5.6), go = ramp(a, 1, 6), bx = lerp(420, 226, go) + dim * 50, cx = lerp(560, 336, go) + dim * 60;
      field(180, half); sides(192, 1.2); terrace(86, 236, 1.12, now); if (glow > 0) haze(170, 210, 210 * glow, 0.75 * glow, GOLD, 1.5); king(86, 164, lerp(4, 9.5, ramp(a, 0, 1.6))); [[166, 222], [184, 238], [160, 254]].forEach(([x, y], n) => man(x, y, 7.4, ramp(a, 0.4 + n * 0.3, 1.2 + n * 0.3)));
      fade(1 - dim * 0.7, () => {
        for (const [dx, dy] of [[18, -9], [10, -3], [2, 3], [-6, 9]]) at(cx - 34 + dx, 236 + dy, 0, () => { g.scale(-1, 1); horse(0, 0, 0.58, go * 31.4, 1 - dim * 0.75, ['#2b3963', LAMP, CLAY]); });
        seg(cx - 14, 222, cx + 26, 222, CLAY, 1, 2.2); shape([[cx + 18, 226], [cx + 16, 206], [cx + 56, 206], [cx + 60, 226]], '#4b3646', CLAY, 1, 1.4); spokes(cx + 38, 232, 14, -go * 9, CLAY, 1); seg(cx + 40, 206, cx + 40, 164, CLAY, 1, 2); g.beginPath(); g.moveTo(cx + 12, 170); g.quadraticCurveTo(cx + 40, 148, cx + 68, 170); g.closePath(); fill('#7a4636'); ink(CLAY, 1, 1.4);
        man(bx, 250, 6.4); ell(bx, 216, 21, 21); fill('#6fa08e'); ink('214,240,222', 1, 1.8); for (let n = 0; n < 26; n++) { const u = (n / 26) * TAU, q = 11 + (n % 2) * 5; ell(bx + Math.cos(u) * q, 216 + Math.sin(u) * q, 1.3, 1.3); fill('rgba(214,240,222,0.85)'); } ell(bx, 216, 6.4, 6.4); fill('#18233f'); ink('214,240,222', 1, 1.4);
      });
      if (k) { const q = ramp(t, 0.2, 1.8); fade(q, () => mat(206, 268, 74)); sage(206, lerp(280, 254, q), 9.5 * Math.max(0.1, q), now); }
    },
    // 提着空罐子走来，水从亮着金光的石头里流出来，罐子满了
    spring({ s, now, half }) {
      field(186, half); sides(196, 1.2); const go = ramp(s, 0.2, 3.6), f = ramp(s, 3.8, 7.2), w = ramp(s, 3, 4); haze(290, 186, 130, 0.75);
      shape([[232, 262], [240, 206], [258, 162], [286, 132], [322, 124], [360, 152], [384, 206], [396, 262]], '#2a3558', PALE, 1, 1.6); for (const [x0, y0, x1, y1] of [[290, 140, 274, 176], [326, 134, 334, 184], [356, 160, 366, 214], [262, 196, 254, 236]]) for (let n = 0; n < 3; n++) seg(x0 + n * 6, y0 + n * 5, x1 + n * 6, y1 + n * 4, PALE, 0.35, 0.9);
      ell(262, 184, 9, 6); fill('#0a0f20'); ink(GOLD, 1, 1.4); if (w > 0) { g.beginPath(); g.moveTo(260, 180); g.quadraticCurveTo(226, 182, 217, lerp(186, 232, w)); g.lineTo(227, lerp(188, 232, w)); g.quadraticCurveTo(234, 194, 262, 188); g.closePath(); fill('#5b8fd0'); ink(LAMP, 1, 1.4); for (let n = 0; n < 4; n++) { const u = (now * 0.8 + n / 4) % 1; seg(222, 196 + u * 28, 222, 202 + u * 28, LAMP, 0.9 * w, 1.2); } }
      const x = lerp(26, 180, go); for (let n = 0; n < 9; n++) { const fx = 26 + n * 17; if (fx < x - 10) foot(fx, 262 + (n % 2 ? 5 : -5), 0.85, 0, 0.9); } pot(lerp(x + 24, 222, ramp(s, 2.8, 3.6)), 270, 40, f, CLAY, '#4a86d0'); if (f > 0.9) haze(222, 248, 44, 0.7 * ramp(f, 0.9, 1)); man(x, 246 + Math.sin(now * 1.7), 8.5);
    },
    // 背着大石头的红光走到金光那里，石头滚下去，他的光变回蓝白
    load({ s, now, half }) {
      field(196, half); sides(206, 1.2); const go = ramp(s, 0.2, 3.6), drop = ramp(s, 3.8, 5.4), ch = ramp(s, 4.6, 7.2), x = lerp(44, 206, go) + drop * 22, y = 242 - drop * 8, sx = lerp(x - 15, 112, drop), sy = lerp(y - 19, 250, drop * drop) - Math.sin(drop * Math.PI) * 10; haze(296, 210, 130, 0.8, GOLD, 1.2); mat(306, 254, 70); sage(306, 238, 9.5, now);
      at(sx, sy, -drop * 4, () => { shape([[-24, 8], [-20, -12], [-4, -20], [16, -16], [25, 0], [18, 15], [-8, 18]], '#4a5068', STONE, 1, 1.7); for (const [a, b, c, d] of [[-10, -12, -4, 2], [6, -12, 12, 2], [-14, 6, 2, 10]]) seg(a, b, c, d, STONE, 0.6, 1); });
      if (drop < 0.15) for (const e of [-9, 9]) { g.beginPath(); g.moveTo(x - 24 + e, y - 36); g.quadraticCurveTo(x + 14 + e * 0.4, y - 28, x + 3, y + 4); ink(STRAW, 1, 2.2); }
      light(x, y, 9, mix(RED, LAMP, ch), 1);
    },
    // 海中间的一块地，中间一片金光；四面的人都朝它走近
    isle({ s, now }) {
      sky(); water(0, 9, 0.04, 168); const w = ramp(s, 0.4, 4); ell(200, 228, 196, 58); fill('#141e3a'); ink(PALE, 1, 1.7); ell(200, 233, 200, 60, 0, 0.1, 3.04); ink(LAMP, 0.5, 1.2);
      for (const [x, y, h, r] of [[78, 206, 46, 34], [112, 196, 66, 38], [292, 198, 58, 38], [330, 210, 40, 30]]) { shape([[x - r, y], [x - r * 0.3, y - h * 0.8], [x, y - h], [x + r * 0.4, y - h * 0.7], [x + r, y]], '#222d50', PALE, 0.95, 1.4); for (let n = 0; n < 3; n++) seg(x + n * 5, y - h + 8 + n * 7, x + 6 + n * 5, y - 8, PALE, 0.35, 0.8); }
      for (const [x, y, z] of [[70, 236, 0.6], [104, 256, 0.7], [320, 246, 0.66], [288, 264, 0.7], [160, 194, 0.42], [240, 194, 0.42]]) house(x, y, z);
      haze(200, 226, lerp(50, 122, w), 0.95, GOLD, 1.5); haze(200, 222, 34, 0.9); for (let n = 0; n < 20; n++) { const u = (n / 20) * TAU + 0.15, q = (0.86 + ((n * 0.618) % 1) * 0.28) * lerp(1, 0.5, ramp(s, 0.8 + (n % 5) * 0.4, 5 + (n % 5) * 0.4)); man(200 + Math.cos(u) * 150 * q, 230 + Math.sin(u) * 40 * q + Math.sin(now * 1.6 + n) * 0.7, 5); }
      boat(-90, 226, 0.8, Math.sin(now) * 0.04); boat(486, 220, 0.8, Math.sin(now + 1) * 0.04);
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
