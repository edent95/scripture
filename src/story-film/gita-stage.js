// 《薄伽梵歌》「讲成故事」共用的布景：停在两军中间的战车（field）、老国王的宫殿（court）。18 章都用这一份，人和车才前后一致。
// 用法：const sets = (K) => { const S = gitaStage(K), { cam, stars, … } = S; return { field: S.field, court: S.court, 本章自己的布景… }; };
import { L, R, TAU, cl, lerp, ramp } from './kit.js';
import { RN, cast } from './people.js';

/**
 * 战车布景的样子（不写的就照这里）。cx cy z 镜头；阿周那：sit 1 坐 0 站、lean 往前弯、nod 低头（负 = 抬头）、palm 摊手、chest 按胸口、join 合十、touch 伸手碰弓（要配 lean 0.62、sit 1）、hold 1 弓拿在手里；
 * 黑天：turn 0 朝前看马 1 转过来、tell 抬手讲、aura 身上的蓝光、kstand 1 站起来；near 太阳的光芒、wind 旗飘 1 垂 0、dusk 四周暗下来、tangle 胸口那团怀疑、souls 每个兵心里亮起一点光、spark 阿周那心里一点光
 */
export const FIELD = { cx: 205, cy: 156, z: 1.35, sit: 1, lean: 0.12, nod: 0.1, palm: 0, chest: 0, join: 0, touch: 0, hold: 0, turn: 1, tell: 0, kstand: 0, near: 0, aura: 0, wind: 1, dusk: 0, tangle: 0, souls: 0, spark: 0 };
export const COURT = { cx: 200, cy: 150, z: 1.1, see: 0, bend: 0, lamps: 1 };

const LOOKS = {
  sanjaya: { skin: '#a56d47', hair: '#241b20', top: '#2f7f74', edge: '#f4cf7d', cloth: '#e9dcc0', shade: '#cdbd98', sash: '#8ecbab', bun: 1 },
  oldking: { skin: '#a8714a', hair: '#ece6da', top: '#5c3d74', edge: '#f4cf7d', cloth: '#7a5490', shade: '#5f4173', sash: '#f0b451', crown: 1, beard: 1 },
  duryodhana: { skin: '#9a623f', hair: '#1a151c', top: '#8c2a34', edge: '#f4cf7d', cloth: '#b8433a', shade: '#8f322d', sash: '#2a2030', crown: 1, armour: 1 },
  drona: { skin: '#a8714a', hair: '#ddd6ca', top: '#d9d2c2', edge: '#e8d3a0', cloth: '#f2ecdc', shade: '#cfc6b0', sash: '#8d5a34', beard: '#ddd6ca', bun: 1 },
  bhishma: { skin: '#a56b45', hair: '#f3efe6', top: '#b9c2cf', edge: '#e6edf6', cloth: '#f5f1e8', shade: '#d3cdbf', sash: '#8fa3bd', crown: 1, beard: 1, armour: 1 },
  bhima: { skin: '#a2653d', hair: '#1a151c', top: '#a5562c', edge: '#f4cf7d', cloth: '#d97f3a', shade: '#b0632a', sash: '#3a2a52', crown: 1, armour: 1 },
  yudhishthira: { skin: '#b67a50', hair: '#1d1722', top: '#4a6da0', edge: '#f4cf7d', cloth: '#f3ead9', shade: '#d9c9ac', sash: '#7fa6dc', crown: 1, armour: 1 },
};

/** 天色：破晓的颜色 → 快到中午的颜色。每章从天亮往中午走一点 */
const DAY = { '#2c2350': '#3d73b4', '#6b3f73': '#74a6cc', '#d9785a': '#bfd0c8', '#f7c27a': '#f4e2b4', '#8d4c68': '#93a3a6', '#6d3b5c': '#728a80', '#a8684f': '#cfa568', '#935847': '#bb8d55', '#74433f': '#a57849', '#875049': '#c0935c', '#643937': '#86603c' };
const HEX = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

/** day：0 天刚亮，1 快到中午 */
export function gitaStage(K, MORE = {}, day = 0) {
  const { g } = K, C = cast(K, { ...LOOKS, ...MORE }), { poly, limb, box, oval, glow, lens, person, steed, bow, heldBow, oil, soldier, banner, tusker } = C;
  const TONE = Object.fromEntries(Object.entries(DAY).map(([a, b]) => { const p = HEX(a), q = HEX(b); return [a, day ? `rgb(${p.map((c, i) => Math.round(lerp(c, q[i], day))).join(',')})` : a]; }));
  /** 把破晓的颜色换成这一章的天色；别的颜色原样 */
  const tone = (c) => TONE[c] ?? c;
  const sun = { x: lerp(300, 262, day), y: lerp(138, 34, day), light: day > 0.5 ? '255,244,214' : '255,220,150' };
  const wash = (cs, ...a) => C.wash(cs.map(tone), ...a);
  /** 手拿着机器拍的那一点点晃 */
  const cam = (p, now) => ({ cx: p.cx + Math.sin(now * 0.5) * 0.9, cy: p.cy + Math.sin(now * 0.37) * 0.6, z: p.z });
  const stars = (a, now) => { for (let n = 0; n < 70; n++) oval(-260 + RN[n] * 920, -110 + RN[n + 70] * 240, 0.5 + RN[n + 140] * 0.9, 0.5 + RN[n + 140] * 0.9, `rgba(240,232,255,${a * (0.45 + 0.35 * Math.sin(now * 1.4 + n))})`); };
  const ridge = (y, h, c, f = 0.013, o = 0) => { const p = [[-1500, 900]]; for (let x = -1500; x <= 1900; x += 20) p.push([x, y - h * (0.6 + 0.4 * Math.sin(x * f + o) + 0.22 * Math.sin(x * f * 2.7 + o * 2))]); p.push([1900, 900]); poly(p, tone(c)); };
  const flat = (y, c) => box(-1600, y, 3600, 1200, tone(c));
  /** 两边的军队：左边是阿周那这一边（蓝），右边是对面（红） */
  function armies(now, wind, souls) {
    for (const [side, c1, c2, flag] of [[-1, '#35507f', '#2a406a', '#7fa6dc'], [1, '#7d3340', '#652836', '#e07a62']]) {
      const X = (u) => 200 + side * (96 + u);
      tusker(X(150), 196, 0.8, side < 0 ? '#4a5674' : '#5f4352', -side); tusker(X(330), 194, 0.74, side < 0 ? '#4a5674' : '#5f4352', -side);
      for (let r = 0; r < 4; r++) for (let n = 0; n < 24; n++) { const i = r * 24 + n; soldier(X(n * 19 + RN[i] * 9 - r * 5), 194 + r * 9 + RN[i + 100] * 2, 0.86 + r * 0.12, r % 2 ? c1 : c2, side < 0 ? '#c69a74' : '#b98768', cl(souls * 2.2 - RN[i + 200] * 1.1)); }
      for (let n = 0; n < 6; n++) banner(X(30 + n * 70), 192, 52 + RN[n + 300] * 18, flag, now, wind);
    }
  }
  /** 战车：车板在 y=214，轮子着地在 y=246 */
  function chariot(now, wind, over) {
    // 四匹白马（1.14），一匹比一匹靠前
    steed(397, 243, 0.98, now + 1, '#ddd5c8', '#bfb4a4'); steed(377, 245, 1.01, now + 3, '#e3dbce', '#c5baa9'); steed(357, 247.5, 1.04, now, '#ebe4d7', '#cec3b1'); steed(338, 250, 1.08, now + 2);
    limb([[286, 222], [330, 214]], '#8a4b2a', 5);
    limb([[128, 214], [128, 34]], '#d8a045', 4); { const w = 62, y = 38, q = Math.sin(now * 5) * 5 * wind; g.beginPath(); g.moveTo(130, y); g.bezierCurveTo(130 + w * 0.35 * wind + 3, y - 6 + q, 130 + w * 0.7 * wind + 4, y + 10 - q + (1 - wind) * 22, 130 + w * wind + 8, y + 4 + q + (1 - wind) * 44); g.lineTo(130 + w * 0.8 * wind + 8, y + 18 + q * 0.6 + (1 - wind) * 36); g.bezierCurveTo(130 + w * 0.6 * wind + 3, y + 30 - q + (1 - wind) * 16, 130 + w * 0.3 * wind + 2, y + 24 + q, 130, y + 30); g.closePath(); g.fillStyle = '#2f62ad'; g.fill(); limb([[130, y + 26], [130 + w * 0.5 * wind + 3, y + 23 - q * 0.4 + (1 - wind) * 14]], '#f4cf7d', 2); }
    poly([[112, 214], [112, 176], [124, 170], [136, 180], [140, 214]], '#8f3b38'); limb([[112, 176], [124, 170], [136, 180]], '#f4cf7d', 3);
    poly([[276, 214], [280, 184], [292, 178], [298, 214]], '#8f3b38'); limb([[280, 184], [292, 178]], '#f4cf7d', 3);
    over();
    poly([[106, 213], [302, 213], [292, 229], [116, 229]], '#a5463c'); limb([[106, 213], [302, 213]], '#f4cf7d', 3.4); for (let n = 0; n < 9; n++) { oval(126 + n * 19.6, 221, 3.2, 3.2, '#f0b451'); }
    for (const x of [154, 250]) { oval(x, 225, 25, 25, '#5a2f28'); oval(x, 225, 20, 20, '#c9843f'); oval(x, 225, 16.4, 16.4, '#6a382e'); for (let n = 0; n < 8; n++) { const t = (n / 8) * TAU + 0.2; limb([[x, 225], [x + Math.cos(t) * 18, 225 + Math.sin(t) * 18]], '#d8a045', 2.6); } oval(x, 225, 5, 5, '#f4cf7d'); }
  }
  /** 胸口那一团 */
  const knot = (x, y, a, now, cut = 0) => { if (a <= 0.02) return; for (let n = 0; n < 11; n++) { const e = n % 2 ? 1 : -1, d = cut * 34 * e; g.beginPath(); for (let q = 0; q <= 60; q++) { const t = (q / 60) * TAU * 2, r = (7 + RN[n] * 8) * (1 + 0.1 * Math.sin(now * 2 + n + t * 2)); const px = x + d + Math.cos(t + n) * r, py = y + cut * cut * 26 + Math.sin(t * (n % 2 ? 1.5 : 1) + n * 1.7) * r * 0.86; q ? g.lineTo(px, py) : g.moveTo(px, py); } g.strokeStyle = `rgba(${n % 3 ? '92,58,120' : '46,28,66'},${a * (1 - cut)})`; g.lineWidth = 1.7; g.lineJoin = 'round'; g.stroke(); } };

  return {
    ...C, wash, tone, sun, day, cam, stars, ridge, flat, armies, chariot, knot,
    /** 战车。第二个参数：slash 秒数（剑光劈开胸口那团）、under(v) 画在弓旁边、on(v) 画在车前面、far(v) 画在远处两军前面 */
    field({ s, now, p, B }, { slash = 99, on, under, far } = {}) {
      const v = cam(p, now);
      wash(['#2c2350', '#6b3f73', '#d9785a', '#f7c27a']);
      lens(v, 0.12, () => { glow(sun.x, sun.y, 190, 0.75, sun.light); oval(sun.x, sun.y, 25, 25, '#ffe9b4'); if (p.near) { for (let n = 0; n < 16; n++) { const t = (n / 16) * TAU + now * 0.06; limb([[sun.x + Math.cos(t) * 32, sun.y + Math.sin(t) * 32], [sun.x + Math.cos(t) * (42 + 5 * Math.sin(now + n)), sun.y + Math.sin(t) * (42 + 5 * Math.sin(now + n))]], `rgba(255,233,180,${p.near * 0.8})`, 2.4); } } for (const [x, y, w] of [[60, 70, 60], [170, 96, 44], [430, 62, 70], [-60, 104, 50]]) { oval(x + Math.sin(now * 0.05 + x) * 12, y, w, 5, 'rgba(255,190,150,.35)'); oval(x + 20 + Math.sin(now * 0.05 + x) * 12, y + 6, w * 0.6, 3.6, 'rgba(255,214,170,.35)'); } });
      lens(v, 0.3, () => { ridge(182, 26, '#8d4c68', 0.011, 1); ridge(188, 14, '#6d3b5c', 0.017, 4); });
      lens(v, 0.62, () => { flat(186, '#a8684f'); flat(200, '#935847'); armies(now, p.wind, p.souls); far?.(v); for (let n = 0; n < 7; n++) oval(-160 + ((n * 131 + now * 14 * p.wind) % 760), 226 + (n % 3) * 7, 70, 8, 'rgba(235,180,130,.13)'); });
      lens(v, 1, () => {
        flat(240, '#74433f'); for (let n = 0; n < 46; n++) limb([[-420 + RN[n] * 1240, 247 + RN[n + 50] * 60], [-420 + RN[n] * 1240 + 9 + RN[n + 20] * 16, 247 + RN[n + 50] * 60]], tone(n % 2 ? '#875049' : '#643937'), 2); oval(210, 249, 150, 7, 'rgba(40,18,30,.4)');
        chariot(now, p.wind, () => {
          // 黑天：turn 0 朝前看马，1 转过来
          const turn = B.p.turn === 0 ? 0 : p.turn, kf = turn > 0.5 ? -1 : 1;
          box(248, 196, 30, 18, '#6a2f35', 2); limb([[248, 196], [278, 196]], '#f4cf7d', 2);
          limb([[turn > 0.5 ? 258 : 284, turn > 0.5 ? 196 : 186], [306, 190], [368, 176 + Math.sin(now) * 1.4]], '#c2413c', 1.6);
          person('krishna', 264, 214, { k: 0.84, face: kf, sit: 1 - p.kstand, seat: 21, lean: 0.06 + 0.1 * p.tell, nod: 0.06, breath: Math.sin(now * 1.5) * 0.5, h1: kf < 0 ? [lerp(17, 36, p.tell), lerp(-33 - 20 * p.kstand, -52 - 14 * p.kstand - Math.sin(now * 1.7) * 2, p.tell)] : [22, -36], h2: [14, -30 - 16 * p.kstand], rim: p.aura });
          // 弓在两个人中间的车板上
          if (p.hold < 0.5) bow(217, 210, 76); under?.(v);
          const palm = p.palm, bodyLean = p.lean, shx = Math.sin(bodyLean) * 35, up = p.join * (1 - p.touch), stand = 1 - p.sit;
          const restA = [lerp(17, 6, stand), lerp(-25, -40, stand)], restB = [lerp(12, -5, stand), lerp(-21, -40, stand)], sy = lerp(-13, -47, stand) - Math.cos(bodyLean) * 35;
          const go = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
          let one = go(go(restA, [29, lerp(-31, -56, stand)], palm), [10 + shx * 0.6, lerp(-37, -66, stand)], p.chest), two = go(restB, [25, lerp(-27, -53, stand)], palm);
          one = go(one, [shx + 17, sy + 9], up); two = go(two, [shx + 16, sy + 11], up); one = go(go(one, [45, -11], p.touch), [31, lerp(-34, -62, stand)], p.hold); two = go(two, [16, -21], p.touch);
          person('arjuna', 166 + stand * 8, 214, { k: 0.92, face: 1, sit: p.sit, seat: 13, lean: bodyLean, nod: p.nod, breath: Math.sin(now * (1.3 + p.tangle)) * (0.6 + p.tangle * 0.6), h1: one, h2: two });
          if (p.hold > 0.5) heldBow(166 + stand * 8 + one[0] * 0.92 + 2, 214 + one[1] * 0.92, 92);
          const hx0 = 166 + (Math.sin(bodyLean) * 22) * 0.92 + stand * 8, hy0 = 214 - (lerp(13, 47, stand) + Math.cos(bodyLean) * 23) * 0.92;
          if (p.spark > 0.02) { glow(hx0, hy0, 60, p.spark * 0.8); oval(hx0, hy0, 3 * p.spark, 5.4 * p.spark, '#fff0bd'); }
          if (slash < 50) knot(hx0, hy0, 1, now, ramp(s, 1.9, 4)); else knot(hx0, hy0, p.tangle, now);
          if (slash < 50) { const c = ramp(s, 1.2, 2.1), o = 1 - ramp(s, 2.6, 4.2); if (c > 0) { glow(hx0, hy0, 90, o * c * 0.7, '255,248,220'); poly([[hx0 - 86, hy0 + 48], [hx0 - 86 + 176 * c, hy0 + 48 - 100 * c - 3], [hx0 - 86 + 182 * c, hy0 + 48 - 103 * c], [hx0 - 86 + 176 * c, hy0 + 48 - 100 * c + 3]], `rgba(255,250,228,${o})`); } }
        });
        on?.(v);
        if (p.wind > 0.05) for (let n = 0; n < 12; n++) { const u = (RN[n] + now * (0.05 + RN[n + 9] * 0.05)) % 1; oval(-40 + u * 520, 120 + RN[n + 30] * 120 + Math.sin(now + n) * 6, 1.3, 1.3, `rgba(255,226,170,${0.6 * p.wind * Math.sin(Math.PI * u)})`); }
      });
      if (p.dusk > 0.01) { const q = g.createRadialGradient(200, 140, 60, 200, 140, 330); q.addColorStop(0, `rgba(24,12,44,${0.25 * p.dusk})`); q.addColorStop(1, `rgba(16,8,32,${0.86 * p.dusk})`); g.fillStyle = q; g.fillRect(L - 900, -700, R - L + 1800, 1700); }
    },
    /** 老国王的宫殿：左边高座上是看不见的老国王，右边站着全胜。see 全胜看见了远处（身边亮起战场的光）；bend 国王往前倾；lamps 灯亮多少 */
    court({ now, p }) {
      const v = cam(p, now);
      wash(['#120c24', '#2a1a3e', '#4a2c4c']);
      lens(v, 0.45, () => { for (let n = -3; n < 7; n++) { const x = -20 + n * 88; box(x, -160, 26, 390, '#39244c'); box(x - 6, -70, 38, 9, '#513560'); box(x - 7, 206, 40, 16, '#513560'); } for (const x of [74, 250]) { box(x, 40, 44, 84, '#1a1230', 22); box(x + 5, 46, 34, 76, '#2c2350', 17); } });
      lens(v, 1, () => {
        box(-1200, 228, 2800, 600, '#3a2436'); poly([[60, 228], [350, 228], [420, 330], [-10, 330]], '#7a2f3a'); limb([[60, 228], [-10, 330]], '#c98a3c', 2.4); limb([[350, 228], [420, 330]], '#c98a3c', 2.4);
        box(40, 214, 110, 16, '#5a3a4e'); box(52, 200, 86, 16, '#6e4860'); poly([[56, 200], [56, 112], [78, 94], [100, 112], [100, 200]], '#8f3b38'); limb([[56, 200], [56, 112], [78, 94], [100, 112]], '#f4cf7d', 3); box(56, 170, 66, 9, '#c98a3c', 3);
        person('oldking', 92, 200, { sit: 1, seat: 24, lean: 0.03 + 0.3 * p.bend, nod: 0.14 - 0.1 * p.bend, breath: Math.sin(now * 1.1) * 0.6, h1: [24, -34 - 8 * p.bend], h2: [19, -29] }); limb([[118, 200], [120, 128 - 4 * p.bend]], '#c98a3c', 3.4);
        if (p.see > 0.02) { glow(300, 150, 130, 0.6 * p.see, '255,176,110'); }
        person('sanjaya', 282, 230, { k: 1.02, face: -1, h1: [lerp(6, 30, p.see), lerp(-40, -58, p.see)], h2: [-5, -40], breath: Math.sin(now * 1.4) * 0.5, rim: 0.7 * p.see, rimC: '255,190,130' });
        for (const x of [20, 176, 346]) { limb([[x, 230], [x, 176]], '#c98a3c', 3); oil(x - 1, 176, 1.1, now, p.lamps); }
      });
    },
  };
}
