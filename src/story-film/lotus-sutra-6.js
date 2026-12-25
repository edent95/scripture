// 《妙法莲华经》第 6 章（药草喻品），「讲成故事」：佛回答四个老弟子。一场雨，大树小草各喝各的；同一团泥做出不同的罐子；一个天生看不见的人治好了眼，就说自己什么都看见了。大迦叶听出来，那是在说自己。
// 佛只画光。那个人看不见的时候，整个世界是黑的，只有他自己；看见的那一刻，颜色从他身边铺开（see）。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { PEAK, lotusStage } from './lotus-stage.js';
import { RN, chain } from './people.js';

const HILL = { cx: 230, cy: 150, z: 1.1, up: 0 }, LAND = { cx: 200, cy: 150, z: 0.8, cloud: 0, rain: 0, wet: 0, bloom: 0, flash: 0 }, MAN = { cx: 200, cy: 150, z: 1.1, see: 0, told: 0, arms: 0 };
const START = {
  hill: HILL, hillLook: { ...HILL, z: 1.5 }, hillAsk: { ...HILL, cx: 260, z: 1.3 }, hillKnow: { ...HILL, z: 1.7, cx: 250, cy: 160 }, hillEnd: { ...HILL, z: 1.4, cx: 250 },
  land: LAND, drink: { ...LAND, cloud: 1, rain: 1, wet: 0.1, cx: 120, cy: 170, z: 1.4 }, after: { ...LAND, cloud: 1, rain: 1, wet: 1, cx: 200, cy: 150, z: 1 }, dew: { ...LAND, wet: 1, bloom: 1, cx: 80, cy: 170, z: 2.4 },
  folk: { cx: 200, cy: 150, z: 1 }, paths: { cx: 200, cy: 150, z: 1, one: 0 }, potter: { cx: 190, cy: 170, z: 1.3, made: 1, fill: 0 },
  man: MAN, manDark: { ...MAN, told: 1 }, manSee: { ...MAN, z: 1.6 }, boast: { cx: 200, cy: 150, z: 1.1, arms: 0, bow: 0 },
  snow: { cx: 60, cy: 190, z: 1.2, t: 0 }, brew: { cx: 200, cy: 170, z: 1.3 }, house: { cx: 200, cy: 160, z: 1.4, x: 420 }, wood: { cx: 200, cy: 160, z: 1, lit: 0 }, room: { cx: 180, cy: 160, z: 1.4, open: 0 },
};
export const BEATS = chain(START, [
  ['好啊，好啊，大迦叶', 'hill', 6, { cx: 236, cy: 164, z: 1.6 }],
  ['四个老弟子刚说完', 'hill', 6, { cx: 190, cy: 180, z: 2 }],
  ['你看这片大地', 'land', 7, { cx: 230, cy: 150, z: 0.95 }],
  ['土都干了', 'land', 6, { cx: 80, cy: 190, z: 2.2 }],
  ['这时一大片充满雨水的云升起来', 'land', 8, { cloud: 1, cx: 200, cy: 130, z: 0.8 }],
  ['在各处同时降下雨水', 'land', 7, { rain: 1, cx: 200, cy: 140, z: 1.05 }],
  ['闪电一亮', 'land', 7, { flash: 1, cx: 250, cy: 110, z: 1.3 }],
  ['雨落在大树上', 'drink', 7, { wet: 0.2, cx: 96, cy: 180, z: 2.2 }],
  ['小草喝一小口就够了', 'drink', 9, { wet: 1, cx: 292, cy: 236, z: 1.4 }],
  ['各自结出各自的果实', 'drink', 7, { bloom: 0.5, cx: 200, cy: 180, z: 1 }],
  ['我没有任何憎恨', 'hillLook', 6, { cx: 306, cy: 142, z: 1.9 }],
  ['高贵的人，卑贱的人', 'folk', 9, { cx: 200, cy: 160, z: 1.12 }],
  ['小草不知道自己是小草', 'after', 7, { wet: 1, bloom: 0.5, cx: 130, cy: 180, z: 1.8 }],
  ['大迦叶听明白了', 'hillLook', 6, { up: 1, cx: 250, cy: 180, z: 2.7 }],
  ['这一切声闻弟子都将成佛', 'hillLook', 7, { cx: 230, cy: 150, z: 1.1 }],
  ['药草都开了花', 'after', 7, { cloud: 0, rain: 0, bloom: 1, cx: 200, cy: 160, z: 1.1 }],
  ['大迦叶有一件事想不通', 'paths', 8, { cx: 200, cy: 156, z: 1.05 }],
  ['路只有一条', 'paths', 8, { one: 1, cx: 200, cy: 130, z: 1.25 }],
  ['那人从同一团泥里揪下一块', 'potter', 8, { made: 4, cx: 176, cy: 180, z: 1.5 }],
  ['有的装糖浆', 'potter', 8, { fill: 1, cx: 300, cy: 184, z: 1.7 }],
  ['泥土并没有不同', 'potter', 6, { cx: 112, cy: 196, z: 2.4 }],
  ['大迦叶又问', 'hillAsk', 6, { cx: 260, cy: 164, z: 2 }],
  ['问的是他自己', 'hillAsk', 6, { cx: 236, cy: 180, z: 3 }],
  ['讲起了一个人', 'man', 7, { cx: 200, cy: 164, z: 1.6 }],
  ['有人跟他说，早上的天是红的', 'man', 7, { told: 1, cx: 236, cy: 150, z: 1.2 }],
  ['他一句也不信', 'manDark', 7, { told: 0, cx: 200, cy: 160, z: 1.9 }],
  ['有一位医生看见了他', 'snow', 7, { t: 0.12, cx: 40, cy: 180, z: 1.3 }],
  ['他就去了', 'snow', 9, { t: 1, cx: 250, cy: 110, z: 0.95 }],
  ['有的嚼碎，有的磨成粉', 'brew', 8, { cx: 176, cy: 180, z: 1.7 }],
  ['那个人睁开眼睛', 'manSee', 6, { see: 0.1, cx: 200, cy: 160, z: 2.2 }],
  ['太阳，月亮，星星', 'manSee', 8, { see: 1, arms: 0.6, cx: 200, cy: 130, z: 0.95 }],
  ['我真是愚蠢啊', 'manSee', 6, { arms: 0, cx: 206, cy: 160, z: 2 }],
  ['现在我什么都看得见了', 'manSee', 6, { arms: 1, cx: 200, cy: 140, z: 1.3 }],
  ['他很得意', 'boast', 6, { arms: 1, cx: 220, cy: 150, z: 1.6 }],
  ['几位住在山里的仙人', 'boast', 7, { arms: 0.2, cx: 140, cy: 150, z: 1.2 }],
  ['你坐在屋子里', 'house', 9, { x: 326, cx: 220, cy: 160, z: 1.1 }],
  ['你在母亲肚子里待过', 'house', 6, { cx: 170, cy: 176, z: 2.5 }],
  ['他一样也答不上来', 'boast', 6, { arms: 0, bow: 1, cx: 226, cy: 160, z: 2.2 }],
  ['这一次，他听进去了', 'wood', 9, { lit: 1, cx: 200, cy: 166, z: 1.4 }],
  ['故事讲完了', 'hillKnow', 6, { cx: 280, cy: 146, z: 1.3 }],
  ['大迦叶知道那是谁', 'hillKnow', 7, { cx: 242, cy: 176, z: 2.6 }],
  ['这只是歇息处', 'room', 7, { open: 0.25, cx: 170, cy: 170, z: 1.7 }],
  ['门外面还有一整个世界', 'room', 8, { open: 1, cx: 220, cy: 150, z: 1 }],
  ['像一棵刚淋过雨的草', 'dew', 7, { cx: 76, cy: 200, z: 3 }],
  ['说出了大迦叶的名字', 'hillEnd', 7, { up: 1, cx: 270, cy: 156, z: 1.7 }],
]);

const sets = (K) => {
  const { g } = K, S = lotusStage(K, {
    blind: { skin: '#a26a44', hair: '#2a2022', top: null, edge: '#7a6a50', cloth: '#d8c9a4', shade: '#b3a47e', sash: '#5f8f7a' },
    seer: { skin: '#94664a', hair: '#e6dfd2', top: null, edge: '#b0a080', cloth: '#b9835a', shade: '#97683f', sash: '#97683f', beard: 1, bun: 1 }, seer2: { skin: '#a8714a', hair: '#cfc6b8', top: null, edge: '#b0a080', cloth: '#a89a6a', shade: '#857850', sash: '#857850', beard: '#cfc6b8', bun: 1 },
    potterman: { skin: '#a26a44', hair: '#241b20', top: null, edge: '#7a6a50', cloth: '#e0cfa8', shade: '#bca97f', sash: '#8a4a34', turban: '#c96a4c' },
  }), { poly, limb, box, oval, glow, fade, put, wash, lens, person, monk, buddha, listeners, seat, cam, flat, curve, shape, u1, tree, stars, ridge } = S;
  const ELD = ['kashyapa', 'subhuti', 'katyayana', 'maudgalyayana'], moving = (B, p, k) => Math.abs((B.p[k] ?? p[k]) - p[k]) > 2;
  const hill = ({ now, p }) => { const v = cam(p, now); S.peak(v, now, { time: 'day' }); lens(v, 1, () => { listeners(-620, 236, 203, 30, 3, 0.5, now); listeners(400, 1000, 203, 20, 3, 0.5, now, { face: -1, o: 90 }); seat(PEAK.seat, 232, 1); buddha(PEAK.seat, PEAK.light, now); monk('shariputra', 56, 238, { now, nod: 0.1 }); monk('ananda', 398, 244, { now, face: -1 }); for (let n = 3; n >= 0; n--) monk(ELD[n], 250 - n * 45, 246 + (n % 2) * 5, { now: now + n, kneel: 1, palm: 1, bow: n ? 0.06 : 0.2 * (1 - p.up), nod: n ? 0 : 0.14 - 0.34 * p.up }); }); S.flowers(now, 0.4, 8); };
  /** 一朵小花 */
  const bloomAt = (x, y, k, c) => { if (k <= 0.03) return; put(x, y, k, () => { for (let q = 0; q < 5; q++) { const t = (q / 5) * TAU - 1.57; oval(Math.cos(t) * 4, Math.sin(t) * 4, 3.3, 2.6, c, t); } oval(0, 0, 2, 2, '#fff0c0'); }); };
  /** 一丛草：n 片叶子，高 h；wet 0 蔫的 → 1 挺起来 */
  const blades = (x, y, h, n, wet, now, c = '#6fa25a') => { for (let q = 0; q < n; q++) { const u = n > 1 ? q / (n - 1) - 0.5 : 0, w = Math.sin(now * 1.5 + q + x) * 1.6, d = lerp(1.5, 0.8, wet), hh = h * lerp(0.62, 1, wet) * (1 - Math.abs(u) * 0.4); curve(wet > 0.4 ? c : '#a99a5a', Math.max(1.4, h * 0.09), () => { g.moveTo(x + u * h * 0.24, y); g.quadraticCurveTo(x + u * h * 0.5, y - hh * 0.7, x + u * h * d + w + (1 - wet) * h * 0.2, y - hh); }); } };
  const ground = [[-1600, 176], [-500, 184], [-200, 170], [20, 188], [120, 192], [230, 186], [330, 184], [480, 190], [700, 176], [1900, 184]];
  /** 一片大地：剖开来看得见土里的根。左边石头缝里一棵小草，中间几丛药草，右边一棵大树 */
  const land = ({ s, now, p }) => {
    const v = cam(p, now), w = p.wet, dk = p.cloud, fl = p.flash > 0.3 ? cl(Math.sin(now * 2.1) * 6 - 5) : 0;
    wash(['#4a93a8', '#a5cfc0', '#f3e0ac']); if (dk > 0.01) { g.fillStyle = `rgba(62,78,104,${0.78 * dk})`; g.fillRect(-1600, -900, 3600, 2200); }
    lens(v, 0.14, () => { if (dk < 0.98) fade(1 - dk, () => { glow(80, 24, 110, 0.6, '255,232,176'); oval(80, 24, 17, 17, '#fff0c4'); }); });
    const mc = (a, b) => `rgb(${a.map((q, i) => Math.round(lerp(q, b[i], w))).join(',')})`; lens(v, 0.3, () => ridge(182, 70, mc([176, 152, 128], [112, 158, 148]), 0.012, 1)); lens(v, 0.55, () => ridge(192, 34, mc([190, 160, 112], [120, 170, 118]), 0.017, 4));
    lens(v, 1, () => {
      const G = mc([204, 170, 112], [126, 172, 96]); poly([...ground, [1900, 1300], [-1600, 1300]], mc([150, 108, 76], [108, 74, 56])); poly([...ground, ...[...ground].reverse().map(([x, y]) => [x, y + 9])], G);
      for (let n = 0; n < 40; n++) oval(-700 + RN[n] * 1900, 214 + RN[n + 50] * 150, 3 + RN[n + 9] * 5, 2 + RN[n + 19] * 3, 'rgba(60,34,30,.28)'); if (w < 0.5) fade(1 - w * 2, () => { for (let n = 0; n < 16; n++) { const x = -300 + n * 56; limb([[x, 192], [x + 5, 204], [x - 2, 214]], 'rgba(80,50,40,.55)', 1.6); } });
      // 渗下去的水
      if (w > 0.05) for (let n = 0; n < 46; n++) { const u = u1(RN[n] + now * 0.09), x = -260 + RN[n + 60] * 860; oval(x, 198 + u * 120, 1.8, 3, `rgba(150,206,232,${0.75 * w * Math.sin(Math.PI * u) * (p.rain * 0.7 + 0.3)})`); }
      // 大树和它的根
      const rc = '#7a5038'; for (const q of [[[326, 180], [318, 214], [296, 246], [286, 292]], [[330, 180], [334, 226], [326, 268], [334, 320]], [[336, 180], [356, 214], [380, 240], [392, 288]], [[318, 210], [290, 222], [262, 226], [244, 240]], [[350, 210], [390, 216], [420, 232]]]) { limb(q, rc, 6); if (w > 0.1) for (let n = 0; n < 3; n++) { const u = u1(n / 3 - now * 0.16), i = Math.min(q.length - 2, Math.floor(u * (q.length - 1))), t = u * (q.length - 1) - i; oval(lerp(q[i][0], q[i + 1][0], t), lerp(q[i][1], q[i + 1][1], t), 2.4, 2.4, `rgba(168,222,244,${0.9 * w})`); } }
      tree(330, 188, 1.75 + 0.1 * w, mc([128, 132, 82], [79, 146, 98]), mc([106, 110, 66], [58, 116, 78])); for (let n = 0; n < 11; n++) bloomAt(268 + RN[n + 5] * 124, 14 + RN[n + 25] * 74, p.bloom * 1.1, n % 2 ? '#fbe0c0' : '#f7b7c0');
      // 药草三丛
      for (const [x, h, c, k] of [[150, 34, '#f3b84a', 0], [208, 26, '#e8736a', 1], [-40, 30, '#b79ae0', 2], [470, 32, '#f3b84a', 3], [-150, 24, '#e8736a', 4], [580, 28, '#b79ae0', 5]]) { const y = 190; for (const u of [-5, 0, 6]) limb([[x, y], [x + u, y + 20]], rc, 1.8); blades(x, y, h * 1.3, 7, w, now, k % 2 ? '#5d9a62' : '#78a84e'); for (const [u, hh] of [[-9, 0.9], [2, 1.35], [11, 1]]) bloomAt(x + u, y - h * hh * lerp(0.6, 1, w), p.bloom * 1.2, c); }
      // 石头缝里的小草
      S.rock(62, 194, 0.95, '#a59483', '#857465'); S.rock(98, 196, 0.8, '#9a8a7c', '#7c6c60'); limb([[80, 190], [80, 199]], rc, 1.4); blades(80, 192, 25, 3, w, now, '#8fc46a'); if (w > 0.5) for (const [x, y] of [[74, 178], [86, 176], [80, 172]]) oval(x, y + Math.sin(now * 2 + x) * 0.5, 1.7, 2.2, 'rgba(225,244,252,.95)'); bloomAt(80, 168, cl(p.bloom * 2 - 1) * 0.55, '#fff6ec');
    });
    if (dk > 0.02) lens(v, 0.9, () => { const y = lerp(-150, 6, dk); for (let n = -4; n < 7; n++) S.raincloud(80 + n * 190 + (1 - dk) * 260, y + (n % 2) * 12, 240, now, { rain: p.rain * 0.8, ground: 190 }); });
    if (fl > 0) { lens(v, 0.9, () => limb([[214, 20], [196, 60], [212, 66], [190, 112], [204, 116], [184, 160]], 'rgba(255,250,214,.95)', 3.4)); g.fillStyle = `rgba(240,244,255,${0.22 * fl})`; g.fillRect(-1600, -900, 3600, 2200); }
  };
  /** 看不见的人：see 0 只有他自己、四面全黑 → 1 颜色从他身边铺开；told 旁人在旁边讲 */
  const man = ({ now, p, dark = 1 }) => {
    const v = cam(p, now); S.sky('dawn', v, now, { sun: [306, 92, 20], hills: ['#8a6a94', '#7f8a70'], y: 200, snow: 1 }); lens(v, 0.14, () => { shape('#fdf6e0', () => { g.arc(70, 26, 12, 0.7, 4.3); g.quadraticCurveTo(68, 30, 79.2, 33.7); }); for (let n = 0; n < 9; n++) oval(20 + n * 28, -6 + RN[n] * 70, 1.4, 1.4, '#fff6e0'); });
    lens(v, 1, () => { flat(214, '#9fbd78'); poly([[-1600, 232], [1900, 232], [1900, 264], [-1600, 264]], '#e8cf9c'); S.hut(-20, 226, 1.4, 1); tree(96, 222, 1.1, '#5d9a62', '#47804e'); S.blossom(352, 222, 1.1, now); for (let n = 0; n < 26; n++) oval(-300 + n * 38, 222 + RN[n] * 8, 2.8, 2.8, ['#e8736a', '#f3b84a', '#5b86b4', '#fdf3de'][n % 4]); for (let n = 0; n < 4; n++) { const x = 130 + n * 44 + Math.sin(now * 0.6 + n) * 10, y = 60 + n * 9, q = Math.sin(now * 5 + n) * 4; curve('#5b4a6a', 2, () => { g.moveTo(x - 7, y - q); g.quadraticCurveTo(x - 3, y - 3, x, y); g.quadraticCurveTo(x + 3, y - 3, x + 7, y - q); }); } });
    const R = 30 + p.see * p.see * 1500; if (p.see < 0.995) lens(v, 1, () => { g.beginPath(); g.rect(-3000, -2000, 6400, 4600); g.ellipse(200, 176, R, R, 0, 0, TAU, true); g.fillStyle = '#0d0b1e'; g.fill('evenodd'); if (p.see > 0.02) { const q = g.createRadialGradient(200, 176, R * 0.6, 200, 176, R); q.addColorStop(0, 'rgba(13,11,30,0)'); q.addColorStop(1, 'rgba(13,11,30,1)'); g.fillStyle = q; g.fillRect(200 - R, 176 - R, R * 2, R * 2); } else { g.fillStyle = '#0d0b1e'; g.beginPath(); g.ellipse(200, 176, 40, 40, 0, 0, TAU); g.fill(); } });
    lens(v, 1, () => {
      glow(200, 190, 90, 0.16, '190,180,230'); oval(200, 251, 46, 5, 'rgba(120,110,160,.3)'); const a = p.arms, t = p.told;
      if (t > 0.02) for (const [w, x, f, k] of [['laywoman', 268, -1, 0], ['layman', 312, -1, 1]]) { fade(cl(t * 2 - 0.3), () => glow(x, 190, 60, 0.12, '190,180,230')); person(w, lerp(x + 260, x, t), 250, { face: f, step: t > 0.02 && t < 0.97 ? now * 7 : null, h1: k ? [16, -52] : [26, -98 + Math.sin(now * 2) * 4], nod: 0.06 }); }
      person('blind', 200, 250, { lean: 0.04, nod: lerp(p.see > 0.5 ? -0.12 : 0.14, -0.3, a), h1: a > 0.02 ? [lerp(16, 34, a), lerp(-60, -100, a)] : [20, -58], h2: a > 0.02 ? [lerp(-6, -32, a), lerp(-42, -96, a)] : undefined }); if (p.see < 0.4) limb([[221, 252], [220, 176]], '#8a6a4a', 3.4); else limb([[150, 254], [226, 257]], '#8a6a4a', 3.4);
    });
  };
  const jar = (x, y, k, i, fill = 0) => put(x, y, k, () => { const f = [[15, 30, 8], [19, 24, 10], [12, 36, 6], [17, 20, 14]][i % 4], [w, h, n] = f; shape('#c07a4c', () => { g.moveTo(-w * 0.55, 0); g.quadraticCurveTo(-w * 1.5, -h * 0.55, -n, -h); g.lineTo(n, -h); g.quadraticCurveTo(w * 1.5, -h * 0.55, w * 0.55, 0); }); curve('#9a5a34', 2, () => { g.moveTo(-w * 0.9, -h * 0.55); g.quadraticCurveTo(0, -h * 0.45, w * 0.9, -h * 0.55); }); oval(0, -h, n + 2.4, 3.4, '#d8945f'); oval(0, -h, n, 2.3, fill > 0.05 ? ['#8a4a1e', '#f4c650', '#fdfaf0', '#5a5248'][i % 4] : '#7a4428'); });
  return {
    hill, hillLook: hill, hillAsk: hill, hillKnow: hill, hillEnd: hill, land, drink: land, after: land, dew: land, man, manDark: man, manSee: man,
    /** 一场雨落在各种各样的人身上 */
    folk({ now, p }) { const v = cam(p, now); wash(['#4f6478', '#8fa8ae', '#d8d6b8']); lens(v, 0.4, () => ridge(196, 40, '#7f9a94', 0.013, 2)); lens(v, 1, () => { flat(214, '#8fae78'); poly([[-1600, 230], [1900, 230], [1900, 262], [-1600, 262]], '#c9b488'); const W = [['wonderking', 30, 1], ['poor', 84, 1], ['laywoman', 138, 1], ['prisoner', 262, -1], ['merchant', 316, -1], ['digger', 370, -1]]; W.forEach(([w, x, f], n) => person(w, x, 246 + (n % 2) * 6, { face: f, nod: -0.28, h1: [n % 2 ? 24 : 20, n % 2 ? -72 : -64], h2: [n % 2 ? 20 : 15, n % 2 ? -68 : -60], breath: Math.sin(now * 1.2 + n) * 0.5 })); person('child', 200, 252, { k: 0.62, h1: [22, -92 + Math.sin(now * 4) * 4], h2: [-12, -92 - Math.sin(now * 4) * 4], nod: -0.3 }); }); lens(v, 0.9, () => { for (let n = -4; n < 7; n++) S.raincloud(100 + n * 190, 18 + (n % 2) * 12, 240, now, { rain: 0.7, ground: 236, c: '#7f90a4', d: '#667890' }); glow(200, 40, 190, 0.5, '255,226,150'); }); },
    /** 三条路，后来看清是一条 */
    paths({ now, p }) { const v = cam(p, now); S.space(v, now, { cs: ['#1f2458', '#5a4a80', '#d99a7c'], clouds: 1 }); lens(v, 1, () => { flat(214, '#8a7490'); buddha(200, 66, now, { r: 15 }); [[-70, 0], [200, 1], [470, 2]].forEach(([x, n]) => { const q = [], b = []; for (let i = 0; i <= 14; i++) { const u = i / 14, m = lerp(u, ramp(u, 0, 0.5), p.one), e = lerp([150, 200, 250][n], 200, p.one), px = lerp(lerp(x, 200 + (x - 200) * 0.55, p.one), e, m), y = lerp(300, 112, u), w = lerp(26, 5, u); q.push([px - w, y]); b.unshift([px + w, y]); } poly([...q, ...b], '#f0dcae'); }); if (p.one > 0.05) glow(200, 130, 60, 0.5 * p.one); monk('kashyapa', lerp(66, 118, p.one), 250, { now, stand: 1, palm: 1, nod: -0.16, k: 0.92 }); S.bodhisattva('samantabhadra', lerp(336, 286, p.one), 200, now, { r: 11 }); person('seer', 206, 262, { sit: 1, seat: 8, legs: 'cross', k: 0.86, nod: 0.16, h1: [12, -20], h2: [8, -18] }); }); },
    potter({ now, p }) { const v = cam(p, now); S.wildroad(v, now, { time: 'day', harsh: 0 }); lens(v, 1, () => { S.hut(-40, 230, 1.7, 0); shape('#a5683f', () => { g.moveTo(14, 252); g.quadraticCurveTo(24, 214, 54, 210); g.quadraticCurveTo(92, 214, 98, 252); }); shape('#b97a4c', () => { g.moveTo(34, 236); g.quadraticCurveTo(44, 216, 62, 214); g.quadraticCurveTo(52, 226, 60, 240); }); person('potterman', 122, 252, { sit: 1, seat: 16, lean: 0.32, nod: 0.2, h1: [40, -36 + Math.sin(now * 3) * 2], h2: [31, -36 - Math.sin(now * 3) * 2] }); const t = now * 3; oval(160, 244, 32, 8, '#6d4a3c'); oval(160, 240, 30, 7, '#8f6a54'); for (let n = 0; n < 4; n++) { const a = t + (n / 4) * TAU; limb([[160, 240], [160 + Math.cos(a) * 28, 240 + Math.sin(a) * 6.4]], '#6d4a3c', 1.8); } const h = 14 + 7 * Math.sin(now * 0.9); shape('#c07a4c', () => { g.moveTo(151, 239); g.quadraticCurveTo(146 - Math.sin(now * 0.9) * 2, 239 - h * 0.6, 154, 239 - h - 6); g.lineTo(166, 239 - h - 6); g.quadraticCurveTo(174 + Math.sin(now * 0.9) * 2, 239 - h * 0.6, 169, 239); }); oval(160, 233 - h, 6, 2.2, '#7a4428'); box(214, 226, 190, 8, '#9a6a44', 2); for (const x of [226, 390]) limb([[x, 232], [x, 254]], '#7a5034', 5); for (let n = 0; n < 4; n++) { const a = cl(p.made - n + 0.02); if (a > 0.02) jar(240 + n * 45, 227, 1.12 * a, n, p.fill); } }); },
    snow({ now, p }) { const v = cam(p, now), t = p.t, go = t > 0.01 && t < 0.995; S.sky('dawn', v, now, { sun: [330, 20, 18], hills: null, y: 230 }); lens(v, 0.4, () => { for (const [x, y, h] of [[-300, 260, 200], [-60, 260, 240], [470, 260, 280], [760, 260, 210]]) { poly([[x - 190, y], [x, y - h], [x + 190, y]], '#8f9cc0'); poly([[x - 60, y - h * 0.68], [x, y - h], [x + 60, y - h * 0.68], [x + 24, y - h * 0.76], [x - 6, y - h * 0.64], [x - 30, y - h * 0.75]], '#f7f8ff'); } });
      // 一条折来折去的山路，四种药草长在路边
      const R = [[-20, 250], [130, 226], [60, 186], [230, 158], [160, 118], [330, 86], [280, 50], [400, 20]], at = (u) => { const q = cl(u, 0, 0.9999) * (R.length - 1), i = Math.floor(q); return [lerp(R[i][0], R[i + 1][0], q - i), lerp(R[i][1], R[i + 1][1], q - i), R[i + 1][0] > R[i][0] ? 1 : -1]; };
      lens(v, 1, () => { poly([[-1600, 262], [-160, 240], [40, 150], [170, 66], [300, -20], [380, -66], [470, -20], [620, 70], [900, 180], [1900, 250], [1900, 900], [-1600, 900]], '#a9b4d4'); poly([[380, -66], [470, -20], [620, 70], [900, 180], [1900, 250], [1900, 900], [520, 900], [440, 300], [410, 60]], '#8b98be'); poly([[230, 26], [300, -20], [380, -66], [470, -20], [540, 24], [480, 10], [440, 34], [400, 0], [350, 30], [310, 8]], '#fbfcff'); limb(R, '#e9ecf6', 13); limb(R, '#d3d9ec', 5);
        for (const [x, y, w, k] of [[150, 214, 40, 0], [24, 178, 30, 1], [262, 146, 40, 2], [120, 106, 34, 3]]) oval(x, y + 6, w, 9, '#f4f6fd'); [[158, 218, '#e8736a'], [36, 180, '#f3b84a'], [258, 150, '#8fc4ff'], [300, 44, '#c79af0']].forEach(([x, y, c], n) => { const u = [0.16, 0.3, 0.44, 0.86][n]; if (t < u) glow(x, y - 12, 26, 0.6 + 0.2 * Math.sin(now * 3 + n)); if (t < u + 0.02) { blades(x, y, 17, 5, 1, now, '#5d9a62'); bloomAt(x, y - 19, 0.9, c); } });
        const [x, y, f] = at(t); person('doctor', x, y + 4, { k: 0.62, face: f, step: go ? now * 8 : null, lean: 0.16, h1: [21, -56] }); limb([[x + f * 13, y + 4], [x + f * 13.6, y - 40]], '#8a5a34', 2.4); const c = [0.16, 0.3, 0.44, 0.86].filter((u) => t >= u).length; if (c) { S.basket(x - f * 9, y - 28, 0.5, 0); for (let n = 0; n < c; n++) oval(x - f * 9 - 5 + n * 3.4, y - 38, 2.6, 2.6, ['#e8736a', '#f3b84a', '#8fc4ff', '#c79af0'][n]); }
        for (let n = 0; n < 24; n++) { const u = u1(RN[n] + now * 0.06); oval(-160 + RN[n + 40] * 720 + Math.sin(now + n) * 9, -90 + u * 350, 1.7, 1.7, 'rgba(255,255,255,.8)'); } }); },
    /** 屋里：医生磨药、煮药，那个人坐在旁边等 */
    brew({ now, p }) { const v = cam(p, now); wash(['#3a2838', '#7a5044', '#b97a54']); lens(v, 0.7, () => { for (let n = -9; n < 16; n++) box(n * 80, -300, 5, 530, 'rgba(40,24,30,.25)'); box(30, 62, 64, 60, '#1d2250'); oval(70, 84, 6, 6, '#f7f0dc'); limb([[28, 60], [96, 60]], '#5a3a30', 5); limb([[28, 124], [96, 124]], '#5a3a30', 5); limb([[62, 62], [62, 122]], '#5a3a30', 3); limb([[120, 54], [390, 50]], '#5a3a30', 4); for (let n = 0; n < 7; n++) { const x = 142 + n * 36; limb([[x, 53], [x, 64]], '#5a3a30', 1.6); for (const u of [-5, 0, 5]) limb([[x, 64], [x + u, 86]], ['#7f9a5e', '#a5905a', '#6a8a6a'][n % 3], 3.4); } }); lens(v, 1, () => { flat(222, '#8a5c44'); limb([[-1500, 222], [1900, 222]], '#6a4434', 3); person('doctor', 108, 252, { sit: 1, seat: 10, legs: 'cross', lean: 0.26, nod: 0.16, h1: [38 + Math.sin(now * 3) * 5, -21], h2: [27 + Math.sin(now * 3) * 5, -20] }); poly([[132, 246], [172, 246], [166, 254], [138, 254]], '#a09a94'); oval(147 + Math.sin(now * 3) * 5, 240, 10, 5, '#c6c0b8'); for (const x of [204, 228]) limb([[x, 254], [x + (x < 216 ? 6 : -6), 236]], '#6a4434', 4); S.flames(216, 254, 24, 20, now); glow(216, 238, 70, 0.6, '255,160,80'); shape('#6d4c38', () => { g.moveTo(198, 216); g.quadraticCurveTo(194, 240, 216, 240); g.quadraticCurveTo(238, 240, 234, 216); }); oval(216, 216, 18, 4.4, '#8fae5e'); for (let n = 0; n < 6; n++) { const u = u1(now * 0.22 + n / 6); oval(216 + Math.sin(u * 6 + n) * 6, 210 - u * 60, 3 + u * 7, 3 + u * 6, `rgba(240,236,226,${0.3 * Math.sin(Math.PI * u)})`); } person('blind', 306, 252, { face: -1, sit: 1, seat: 10, legs: 'cross', nod: 0.2, h1: [16, -20], h2: [10, -18] }); limb([[334, 254], [330, 190]], '#8a6a4a', 3.4); for (const [x, c] of [[176, '#e8736a'], [184, '#f3b84a'], [264, '#8fc4ff'], [272, '#c79af0']]) bloomAt(x, 252, 0.7, c); }); },
    /** 他站在坡上得意；左边是几位山里的仙人 */
    boast({ now, p }) { const v = cam(p, now), a = p.arms, b = p.bow; S.wild(v, now, { time: 'day' }); lens(v, 1, () => { shape('#8fae70', () => { g.moveTo(-400, 260); g.quadraticCurveTo(230, 190, 800, 260); }); tree(30, 236, 1.2, '#5d9a62', '#47804e'); person('seer', 92, 240, { h1: [21, -58], nod: 0.04 }); limb([[113, 242], [112, 166]], '#8a6a4a', 3.2); person('seer2', 54, 244, { h1: [12, -52], h2: [10, -50] }); person('seer', 132, 247, { sit: 0, h1: [30 + Math.sin(now * 2) * 2, -70] }); person('blind', 256, 236, { face: b > 0.3 || a < 0.4 ? -1 : 1, lean: 0.03 + b * 0.18, nod: b > 0.02 ? 0.4 * b : -0.3 * a, h1: a > 0.25 ? [lerp(14, 34, a), lerp(-50, -98, a)] : b > 0.3 ? [13, -46] : [16, -46], h2: a > 0.25 ? [lerp(-8, -30, a), lerp(-42, -92, a)] : b > 0.3 ? [11, -45] : undefined }); }); },
    /** 他坐在屋里；门外有人走来，远处有人敲鼓 */
    house({ now, p, B }) { const v = cam(p, now), go = moving(B, p, 'x'); S.wildroad(v, now, { time: 'dusk', harsh: 0 }); lens(v, 0.6, () => { put(372, 214, 0.6, () => { person('layman', 0, 0, { face: -1, h1: [24, -34 + Math.sin(now * 9) * 7], h2: [18, -34 - Math.sin(now * 9) * 7] }); S.drum(-25, 0, 1); }); for (let n = 0; n < 3; n++) { const u = u1(now * 0.7 + n / 3); limb([[352 - u * 26, 176 - u * 22], [346 - u * 26, 180 - u * 22]], `rgba(255,240,206,${0.8 * (1 - u)})`, 2.4); } }); lens(v, 1, () => { box(92, 118, 156, 132, '#6a4a48'); box(92, 118, 156, 132, 'rgba(255,190,120,.12)'); S.oil(118, 246, 1, now); person('blind', 170, 248, { sit: 1, seat: 10, legs: 'cross', nod: 0.12, h1: [14, -20], h2: [9, -18] }); limb([[90, 250], [90, 116]], '#8a5a40', 9); limb([[250, 250], [250, 116]], '#8a5a40', 9); poly([[62, 120], [170, 52], [278, 120], [268, 128], [72, 128]], '#5a3d38'); limb([[84, 251], [256, 251]], '#7a5038', 5); person('traveller2', p.x, 252, { face: -1, step: go ? p.x / 7 : null, h1: [-6, -42], h2: [-12, -44] }); }); },
    wood({ now, p }) { const v = cam(p, now); S.forest(v, now, { time: 'dusk', deep: 0.6 }); lens(v, 1, () => { glow(200, 190, 60 + 90 * p.lit, 0.6 * p.lit, '255,226,150'); S.grass(200, 250, 1); person('blind', 202, 246, { sit: 1, seat: 9, legs: 'cross', breath: Math.sin(now) * 0.9, h1: [13, -17], h2: [8, -16] }); for (let n = 0; n < 5; n++) { const t = (n / 5) * TAU + now * 0.2; oval(200 + Math.cos(t) * 74, 176 + Math.sin(t) * 34, 3.4 * p.lit, 3.4 * p.lit, 'rgba(255,244,206,.95)'); } S.deer(320, 246, 0.9, now, -1); }); },
    /** 大迦叶坐在一间屋子里，门开了，外面是一整个世界 */
    room({ now, p }) {
      const v = cam(p, now), o = p.open; S.sky('day', v, now, { sun: [300, 40, 18], hills: ['#8fb4b8', '#7faa86'], y: 190, snow: 1 }); lens(v, 0.6, () => { flat(196, '#a9c482'); S.mansion(332, 206, 0.6); S.palm(290, 206, 0.6, now); tree(380, 208, 0.6, '#5d9a62', '#47804e'); S.stupa(262, 206, 0.3, now, { shine: 0 }); });
      lens(v, 1, () => { flat(222, '#b9cf90'); poly([[270, 223], [310, 223], [420, 520], [250, 520]], '#f0dcae'); const L = 214, R = 366, c = '#3c2a3e'; box(-1600, -900, 1600 + L, 2200, c); box(R, -900, 1600, 2200, c); box(L - 2, -900, R - L + 4, 994, c); box(-1600, 236, 3600, 1000, '#54394a'); poly([[L, 236], [R, 236], [R + 10, 420], [L - 210, 420]], `rgba(255,236,186,${0.5 * o})`); const w = (R - L) / 2 * (1 - o * 0.86); box(L, 94, w, 142, '#7a4c38'); box(R - w, 94, w, 142, '#7a4c38'); for (const y of [120, 206]) { limb([[L, y], [L + w - 2, y]], '#a8743c', 4); limb([[R - w + 2, y], [R, y]], '#a8743c', 4); } limb([[L - 4, 238], [L - 4, 90], [R + 4, 90], [R + 4, 238]], '#a8693c', 8); if (o > 0.03) glow(290, 170, 60 + 130 * o, 0.45 * o, '255,240,196'); S.oil(60, 250, 1, now, 0.8); monk('kashyapa', 128, 254, { now, nod: -0.06 * o, palm: 0 }); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
