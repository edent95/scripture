// 《申命记》第 4 章故事版的画面：不加不减、毗珥的事、何烈山的火和声音、不要造像、分散与寻回、三座逃城。
// 摩西 金加一根杖，以色列人 蓝白，别的民族 橙粉、青绿、草绿、淡紫，犯错的那些光灭掉。上帝没有样子，只有云、火和从上面来的光。
// 走兽、飞鸟、爬虫、鱼的像都是泥捏的，后来散回一堆泥。布景从 deuteronomy-1.js 的 moab(K) 来，西奈山和《出埃及记》同一座。
import { GOLD, L, LAMP, PALE, R, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { CORE, MUD, SAND, TRIBE, WOOD, moab } from './legacy/deuteronomy-1.js';
import { lawProps } from './legacy/exodus-20.js';

const RND = (() => { const r = seeded(5404); return Array.from({ length: 1200 }, () => r()); })();
const NATION = ['236,150,116', '120,206,200', '188,204,120', '198,176,240'];

export const BEATS = [
  { at: '往事讲完了', set: 'turn', dur: 7, p: {} },
  { at: '不可加添，也不可删减', set: 'whole', dur: 7, p: {} },
  { at: '在巴力毗珥', set: 'peor', dur: 7.5, p: {} },
  { at: '别的民族听见了就要说', set: 'wise', dur: 7.5, p: {} },
  { at: '有神离它这样近', set: 'close', dur: 7, p: {} },
  { at: '你们亲眼看见的事不要忘记', set: 'tell', dur: 7.5, p: {} },
  { at: '山上烧着火', set: 'horeb', dur: 7.5, p: {} },
  { at: '上帝从火里说话。你们听见了声音', set: 'voice', dur: 7.5, p: {} },
  { at: '他把约定告诉你们', set: 'ten', dur: 7, p: {} },
  { at: '既然没有看见形状', set: 'clay', dur: 8, p: {} },
  { at: '也不要抬头看见太阳', set: 'host', dur: 7.5, p: {} },
  { at: '那里就像一座', set: 'iron', dur: 7.5, p: {} },
  { at: '我要死在这地', set: 'stay', dur: 7.5, p: {} },
  { at: '所以要小心', set: 'burn', dur: 7, p: {} },
  { at: '将来你们有了儿子、孙子', set: 'old', dur: 8, p: {} },
  { at: '你们会被分散到各国', set: 'scatter', dur: 8, p: {} },
  { at: '可是从那里', set: 'seek', dur: 7.5, p: {} },
  { at: '他是有怜悯的上帝', set: 'mercy', dur: 7, p: {} },
  { at: '你去问问古时候', set: 'ask', dur: 7.5, p: {} },
  { at: '又有哪一位神', set: 'out', dur: 8, p: {} },
  { at: '他爱你的祖先', set: 'fathers', dur: 7.5, p: {} },
  { at: '今天就要把这件事放在心上', set: 'heart', dur: 7, p: {} },
  { at: '讲完这一篇', set: 'flee', dur: 7.5, p: {} },
  { at: '南边高原上的是比悉', set: 'three', dur: 7.5, p: {} },
  { at: '接下来就是摩西摆在', set: 'opposite', dur: 7, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, light, moon, path, seg, sky } = K;
  const M = moab(K), S = lawProps(K), { J, X, curve, day, earth, fade, glow, gone, hamlet, haze, longTent, mass, moses, one, prints, quad, shape, sinai, slab, sun, town } = M;
  const dark = (c = '#0c0f1f') => { g.fillStyle = c; g.fillRect(L - 300, -400, R - L + 600, 1100); };
  /** 木槌和铜凿，躺在地上 */
  const tools = (x, y, k = 1) => at(x, y, 0.08, () => { g.scale(k, k); quad([[-24, -3], [8, -3], [24, -1], [24, 1.6], [8, 3], [-24, 3]], '#b98650', '255,226,170', 1, 1.1); at(6, 12, -0.12, () => { quad([[-28, -8], [-6, -8], [-6, 8], [-28, 8]], '#7a5636', WOOD, 1, 1.3); quad([[-6, -2.6], [28, -2.6], [28, 2.6], [-6, 2.6]], '#7a5636', WOOD, 1, 1.1); }); });
  /** 几样泥像：0 牛 1 鸟 2 蛇 3 鱼；站在 (x, y) */
  const figure = (i, x, y, k) => at(x, y, 0, () => { g.scale(k, k); const c = '#8a6450'; if (i === 0) { shape([[-34, 0], [-36, -26, -30, -38], [-10, -46, 14, -42], [22, -54, 36, -50], [46, -44, 44, -34], [34, -28, 26, -26], [24, -10, 24, 0], [14, 0], [12, -18, -18, -18], [-22, -8, -22, 0]]); g.closePath(); fill(c); ink(SAND, 1, 1.5); path([[24, -50], [20, -62], [28, -58]]); ink(SAND, 1, 1.6); } else if (i === 1) { shape([[-30, -10], [-10, -14, 0, -30], [8, -42, 20, -36], [30, -32], [20, -28], [18, -8, 0, -4], [-12, -2, -30, -10]]); g.closePath(); fill(c); ink(SAND, 1, 1.5); shape([[-10, -14], [-4, -24, -20, -38], [-24, -20, -10, -12]]); ink(SAND, 0.9, 1.2); seg(0, -4, 0, 0, SAND, 1, 2); seg(8, -5, 8, 0, SAND, 1, 2); } else if (i === 2) { const P = [[-32, -3], [-18, -12, -8, -4], [2, 2, 12, -6], [22, -14, 18, -26], [16, -34, 28, -34]]; shape(P); ink(SAND, 1, 9); shape(P); ink('138,100,80', 1, 6.4); } else { shape([[30, -16], [10, -34, -14, -16], [10, 0, 30, -16]]); g.closePath(); fill(c); ink(SAND, 1, 1.5); path([[-13, -16], [-28, -26], [-28, -6], [-13, -16]]); g.closePath(); fill(c); ink(SAND, 1, 1.3); for (let n = 0; n < 3; n++) { shape([[n * 7 - 2, -24], [n * 7 + 4, -16, n * 7 - 2, -8]]); ink(SAND, 0.7, 1); } } });
  /** 一小堆松散的泥 */
  const heap = (x, y, k, a) => fade(a, () => { for (let n = 0; n < 30; n++) { const u = RND[n + 40] * 2 - 1, v = RND[n + 80] * (1 - Math.abs(u)); ell(x + u * 34 * k, y - v * 20 * k, 4.6 * k, 3 * k, u); fill(n % 2 ? '#7a5646' : '#946c54'); ink(SAND, 0.3, 0.7); } });

  return {
    turn({ s, now }) {
      // 摩西身边的旧事是一层金雾，散开了；他转向众人，光从他那里一圈圈传到每个人
      const k = ramp(s, 0.2, 5.6); M.plains(now, { k: 0.25 }); haze(110, 110, 160, 60, 0.9 * (1 - k)); moses(200, 192, 2.1); glow(200, 192, lerp(40, 200, k), 0.5, GOLD); for (let n = 0; n < 90; n++) { const x = -160 + RND[n] * 720, y = 216 + RND[n + 100] * 50, q = ramp(k * 1.5 - Math.hypot(x - 200, (y - 192) * 2) / 420, 0, 0.3); one(x, y, q > 0.5 ? '255,232,186' : LAMP, 4.2, 0.75 + 0.25 * q, now); }
    },
    whole({ s, now }) {
      // 两块写满了字的石版立着；左边有人想糊上一团泥，右边有人想拿凿子，后来泥和凿子都放在地上，石版还是完整的
      const k = ramp(s, 1.8, 5); sky(0.8); S.land(168); glow(200, 150, 150, 0.35 + 0.4 * k, CORE); slab(162, 176, 1.25, { lit: 0.7 + 0.3 * k }); slab(238, 176, 1.25, { lit: 0.7 + 0.3 * k }); { const x = lerp(112, 60, k), y = lerp(150, 236, k * k); shape([[x - 20, y + 8], [x - 24, y - 8, x - 6, y - 13], [x + 16, y - 15, x + 22, y], [x + 20, y + 11, x - 20, y + 8]]); g.closePath(); fill('#8a6450'); ink(SAND, 1, 1.4); } tools(lerp(298, 336, k), lerp(150, 232, k * k), 1.4); one(lerp(82, 96, k), lerp(170, 246, k), LAMP, 7, 1, now); one(lerp(322, 300, k), lerp(176, 248, k), LAMP, 7, 1, now); mass(200, 260, 90, 4, 16, { r: 3.8, seed: 40 });
    },
    peor({ s, now }) {
      // 山坡上一座巴力的石像，往它那边去的光一点点灭了；留在帐篷这边、靠着光的都亮着
      const k = ramp(s, 0.2, 3), d = ramp(s, 3, 5.8); sky(0.7); J.ridge(140, 50, { c: '#2c2638', seed: 5 }); earth(142, '#33293a', SAND, 0.5); J.knoll(320, 104, 150, 190, { c: '#40343a', terr: 3 }); J.baal(318, 132, 0.62, now, { fire: 1 - d }); for (const [x, y, z] of [[-130, 186, 0.8], [-40, 178, 0.75], [50, 182, 0.8], [130, 174, 0.7]]) longTent(x, y, z, 0.8); for (let n = 0; n < 24; n++) { const x0 = 150 + RND[n] * 40, y0 = 200 + RND[n + 30] * 50, x1 = 258 + RND[n + 60] * 130, y1 = 156 + RND[n + 90] * 70, x = lerp(x0, x1, k), y = lerp(y0, y1, k), o = 1 - ramp(d, RND[n + 120] * 0.6, RND[n + 120] * 0.6 + 0.3); light(x, y, 4.2, LAMP, o); if (o < 0.8) gone(x, y, 4, 1 - o); } haze(60, 224, 200, 50, 0.6 * d); mass(50, 226, 190, 24, 64, { r: 4.2, seed: 60, now }); moses(120, 222, 1.8);
    },
    wise({ s, now }) {
      // 中间是以色列人的营地，亮着；四周山坡上别的民族望过来，一处处亮起自己的颜色
      const k = ramp(s, 0.4, 6); J.day(0.3); X.far(122, 0.5); earth(124, '#33323f', SAND, 0.5); haze(200, 206, 170, 50, 0.8 * k); for (const [x, y, z] of [[150, 200, 0.6], [214, 196, 0.6], [270, 204, 0.6], [180, 226, 0.72], [246, 230, 0.72]]) longTent(x, y, z, 0.9); mass(204, 240, 74, 10, 30, { r: 3.6, seed: 90, now }); [[36, 146, 0.62], [130, 134, 0.5], [262, 134, 0.5], [362, 146, 0.62], [-100, 150, 0.7], [500, 150, 0.7]].forEach(([x, y, z], n) => { const a = ramp(k, n * 0.12, n * 0.12 + 0.3), c = NATION[n % 4]; hamlet(x, y, z, c, 0.3 + 0.7 * a); for (let m = 0; m < 5; m++) light(x - 24 * z + m * 13 * z, y + 12 * z + (m % 2) * 5, 3.6, c, 0.4 + 0.6 * a); X.words(x, y + 14, lerp(x, 200, 0.62), lerp(y, 196, 0.6), now, c, a, 7, 6); });
    },
    close({ s, now }) {
      // 一点光抬头呼求，话往上去；上面的光一直低下来，停在帐篷顶上
      const k = ramp(s, 1, 5.4); sky(1); X.far(166, 0.5); earth(168, '#26223a', SAND, 0.6); for (const [x, y, z] of [[-120, 206, 1], [30, 204, 0.95], [336, 206, 0.95], [500, 204, 1]]) longTent(x, y, z, 0.4 + 0.5 * k); const y = lerp(-70, 116, k); haze(190, y, lerp(120, 230, k), lerp(50, 96, k), 1); glow(190, y, 120, 0.7, CORE); J.motes(190, y + 30, 20, 100, 0.5, 2.6, now, k); one(190, 224, LAMP, 9, 1, now); X.words(190, 214, 190, lerp(20, 140, k), now, LAMP, 1 - 0.5 * k, 14, 10); mass(190, 248, 170, 8, 34, { r: 4, seed: 120, now });
    },
    tell({ s, now }) {
      // 火堆边三代人：祖父的话传给儿子，儿子的话再传给孙子，孙子也亮起来
      const a = ramp(s, 0.4, 2.6), b = ramp(s, 2.8, 5.4); sky(1); X.far(160, 0.5); earth(162, '#26223a', SAND, 0.6); longTent(330, 206, 1.5, 0.7); longTent(-150, 200, 1.2, 0.6); longTent(560, 200, 1.2, 0.6); X.fire(196, 244, 1.1, now); one(74, 202, GOLD, 10, 1, now); one(178, 196, a > 0.6 ? '255,232,186' : LAMP, 8, lerp(0.7, 1, a), now); one(268, 212, b > 0.6 ? '255,232,186' : LAMP, 5.6, lerp(0.7, 1, b), now); one(290, 222, b > 0.6 ? '255,232,186' : LAMP, 5, lerp(0.7, 1, b), now); glow(178, 196, 50, 0.5 * a, GOLD); glow(278, 216, 50, 0.6 * b, GOLD); X.words(88, 200, 168, 196, now, GOLD, a, 14, 9); X.words(188, 194, 264, 212, now, GOLD, b, 12, 8);
    },
    horeb({ s, now }) {
      // 众人站在山脚下；火从山顶一直冲上去，四边是黑云
      const k = ramp(s, 0.4, 5); sky(0.7); X.far(172, 0.5); for (const [x, w, q] of [[-160, 180, 0], [40, 130, 60], [360, 130, 120], [560, 180, 200]]) X.cloud(x, 44, w, 56, now, 0.05, 1, 30, q); glow(200, 40, 180, 0.8 * k); for (let n = 0; n < 60; n++) { const t = (now * 0.35 + RND[n]) % 1, w = lerp(24, 7, t); ell(200 + (RND[n + 60] * 2 - 1) * w, lerp(76, lerp(60, -190, k), t), 7 - 4 * t, 15 - 6 * t); fill(`rgba(${n % 3 ? '246,160,70' : CORE},${0.75 * Math.sin(Math.PI * (0.15 + 0.85 * t)) * ramp(k, 0, 0.3)})`); } sinai(200, 174, 230, 110, now, { cloud: 0.35, fire: 1, smoke: 0.4, shake: 0.5 }); earth(176, '#2c2230', SAND, 0.6); mass(200, 226, 330, 32, 120, { r: 4.2, seed: 10, now }); moses(200, 204, 1.8);
    },
    voice({ s, now }) {
      // 火光里什么形状也没有；只有一道道声音的波从火里出来，传过每一个人
      const k = ramp(s, 0.2, 1.4); dark('#0a0b18'); haze(200, 34, 250, 120, 1.4); glow(200, 30, 170, 0.8, CORE); for (let n = 0; n < 60; n++) { const t = (now * 0.12 + RND[n]) % 1; ell(200 + (RND[n + 50] - 0.5) * 190, lerp(70, -60, t), 5, 11); fill(`rgba(246,176,90,${0.35 * Math.sin(Math.PI * t)})`); } for (let n = 0; n < 6; n++) { const q = (now * 0.13 + n / 6) % 1, r = 50 + q * 330; g.beginPath(); for (let m = 0; m <= 50; m++) { const t = Math.PI * (0.1 + 0.8 * (m / 50)); const rr = r + Math.sin(m * 1.1 + n) * 1.6; g.lineTo(200 + Math.cos(t) * rr * 1.25, 30 + Math.sin(t) * rr * 0.75); } ink(GOLD, 0.8 * k * Math.sin(Math.PI * q), 2); } earth(196, '#1c1826', SAND, 0.5); for (let n = 0; n < 110; n++) { const x = L + 20 + RND[n] * (R - L - 40), y = 206 + RND[n + 120] * 58, q = Math.hypot((x - 200) / 1.25, (y - 30) / 0.75), a = 0.6 + 0.4 * Math.sin(q * 0.11 - now * 4.9); one(x, y, a > 0.75 ? '255,232,186' : LAMP, 4.2, lerp(0.8, a, k), now); } moses(200, 222, 1.7);
    },
    ten({ s, now }) {
      // 两块空白的石版，从火里来的光一行行落上去，字一行行亮起来
      const k = ramp(s, 0.8, 5.8); sky(0.8); haze(200, 10, 260, 90, 1.1); S.land(200); X.words(200, 20, 160, 160, now, CORE, 1 - 0.6 * ramp(s, 5.8, 6.8), 14, 30); X.words(200, 20, 240, 160, now, CORE, 1 - 0.6 * ramp(s, 5.8, 6.8), 14, 30); glow(200, 150, 160, 0.5 * k, CORE); slab(152, 164, 1.7, { lit: k }); slab(248, 164, 1.7, { lit: k }); mass(200, 250, 330, 10, 60, { r: 4, seed: 30, now });
    },
    clay({ s, now }) {
      // 地上四样泥像：牛、鸟、蛇、鱼，一样样散回一堆泥；上面真的鸟飞过去
      const k = ramp(s, 1.4, 6.4); day(0.4); X.far(150, 0.6); earth(154, '#3a2f38', SAND, 0.6); [[62, 0, 1], [160, 1, 1.15], [244, 2, 1.05], [336, 3, 1.05]].forEach(([x, i, z], n) => { const a = ramp(k, n * 0.22, n * 0.22 + 0.3); X.box(x - 40, 226, 80, 10, '#5a5672', PALE, 0.8, 1.1); if (a < 0.98) { g.save(); g.beginPath(); g.rect(x - 60, 226 - 80 * (1 - a), 120, 80 * (1 - a) + 1); g.clip(); figure(i, x, 226, z); g.restore(); } heap(x, 227, 0.4 + 0.6 * a, ramp(a, 0, 0.3)); }); for (const [x, y, z] of [[90, 60, 1.2], [140, 44, 0.9], [270, 70, 1.1]]) X.bird(x + s * 9 - 30, y + Math.sin(now + x) * 3, z, now * 6 + x); one(110, 254, LAMP, 7, 1, now); one(290, 254, LAMP, 7, 1, now); glow(200, 250, 140, 0.35 * k, GOLD);
    },
    host({ s, now }) {
      // 天上有太阳、月亮和满天的星；一点光被吸过去，走到一半停下，回到大家那里
      const a = ramp(s, 0.4, 2.6), b = ramp(s, 3.4, 6); sky(1); K.dawn(0.25); sun(330, 60, 18, now); moon(76, 56, 1.1); for (let n = 0; n < 46; n++) light(-300 + RND[n] * 1000, -10 + RND[n + 60] * 116, 1.4 + RND[n + 90] * 1.4, '236,242,255', 0.6 + 0.4 * Math.sin(now * 2 + n)); X.far(158, 0.6); earth(160, '#2a2436', SAND, 0.6); for (const [x, y, z] of [[-140, 204, 1], [500, 206, 1], [44, 206, 0.95]]) longTent(x, y, z, 0.8); const P = (t) => [lerp(140, 296, t), lerp(236, 178, t)], t = a * (1 - b), [x, y] = P(t); prints((q) => { const [u, v] = P(q); return [u, v + 10]; }, a, LAMP, 1.2, 0.07); one(x, y, LAMP, 7.6, lerp(0.7, 1, b), now); glow(130, 236, 90, 0.5 * b, GOLD); mass(110, 244, 90, 14, 34, { r: 4.4, seed: 70, now }); moses(60, 238, 1.8);
    },
    iron({ s, now }) {
      // 一座泥砌的炼铁炉，炉口通红；一队光从炉口出来，离开火，越走越清亮
      const k = ramp(s, 0.4, 6.4); dark('#1a1420'); earth(204, '#33262c', SAND, 0.5); glow(92, 170, 200, 0.9, '255,120,50'); X.pylon(-190, 204, 0.8); X.pylon(-330, 204, 0.7); for (let n = 0; n < 26; n++) { const t = (now * 0.2 + RND[n]) % 1; ell(92 + Math.sin(t * 5 + n) * 12 * t + (RND[n + 40] - 0.5) * 14, 62 - t * 130, 6 + t * 16, 5 + t * 12); fill(`rgba(120,104,116,${0.36 * Math.sin(Math.PI * t)})`); } shape([[30, 208], [38, 130, 66, 66], [92, 56, 118, 66], [146, 130, 154, 208]]); g.closePath(); fill('#6a4636'); ink(MUD, 1, 1.8); for (let n = 0; n < 40; n++) { const v = RND[n], w = lerp(56, 24, v), x = 92 + (RND[n + 60] * 2 - 1) * w, y = 202 - v * 128; seg(x - 5, y, x + 5, y, '40,24,24', 0.6, 1.2); } shape([[62, 208], [64, 150, 92, 146], [122, 150, 122, 208]]); g.closePath(); fill('#ff9a3c'); ink(MUD, 1, 2); for (let n = 0; n < 6; n++) S.tongue(70 + n * 9, 208, 34 + (n % 3) * 8, 10, now * 4 + n * 2, 1); for (let n = 0; n < 60; n++) { const t = k * 1.4 - RND[n] * 0.95; if (t <= 0) continue; const q = cl(t), x = lerp(98, 200 + RND[n + 80] * 260, q), y = lerp(200, 214 + RND[n + 120] * 46, ramp(q, 0, 0.5)), h = ramp(q, 0.05, 0.5); one(x, y, h > 0.6 ? LAMP : '255,170,100', 4.4, 1, now); } glow(330, 180, 150, 0.5 * k, CORE);
    },
    stay({ s, now }) {
      // 大家排着过了河，到绿的那边去；摩西一个人留在这边的岸上
      const k = ramp(s, 0.2, 6.6); J.day(0.45); M.good(now, { gy: 122, k: 0.7, tops: [70, 84, 66] }); J.ground(122, '#31533f', 0.4); X.nile(152, 184, now); earth(184, '#3a2f3a', SAND, 0.5); for (let n = 0; n < 60; n++) { if (n > 26 && n < 33) continue; J.rush(L + n * 21, 186, 13, now, n); } for (let n = 0; n < 70; n++) { const t = ramp(k * 1.5 - RND[n] * 0.5, 0, 1), x0 = 60 + RND[n + 80] * 280, x = lerp(lerp(x0, 214, Math.min(1, t * 2)), 40 + RND[n + 160] * 340, ramp(t, 0.6, 1)), y = lerp(204 + RND[n + 240] * 50, 128 + RND[n + 320] * 16, t); one(x, y, LAMP, lerp(4.6, 3.4, t), 1, now); } glow(150, 226, 70, 0.5, GOLD); moses(150, 228, 2.2);
    },
    burn({ s, now }) {
      // 一头木雕的牛立在石座上；火从上面来，把它烧成灰，火后面只剩光
      const k = ramp(s, 1.6, 5.6), f = ramp(s, 0.4, 2); sky(0.8); S.land(186); haze(200, 60, 240, 120, 0.7 + 0.5 * k); X.box(140, 224, 120, 14, '#5a5672', PALE, 0.9, 1.2); fade(1 - ramp(k, 0.45, 0.9), () => figure(0, 196, 224, 1.9)); for (let n = 0; n < 90; n++) { const t = (now * 0.5 + RND[n]) % 1, v = RND[n + 100], w = lerp(62, 8, t); ell(200 + (v * 2 - 1) * w + Math.sin(now * 3 + n) * 3, 226 - t * lerp(60, 190, f), 9 * (1 - t) + 2, 17 * (1 - t) + 4); fill(`rgba(${n % 4 ? '248,140,50' : CORE},${0.7 * f * (1 - t)})`); } for (let n = 0; n < 40; n++) { const u = RND[n + 200] * 2 - 1; ell(200 + u * 52, 224 - RND[n + 240] * 7 * (1 - Math.abs(u)), 4, 2); fill(`rgba(150,140,156,${0.9 * k})`); } for (const x of [54, 76, 326, 350, -60, 470]) one(x, 240 + (x % 5), LAMP, 6, 1, now);
    },
    old({ s, now }) {
      // 房子、麦子、果树，日子过久了；院里立起一根木像，天上的星和地上的光都暗下来
      const k = ramp(s, 1.6, 5.8); sky(1 - 0.6 * k); X.far(140, 0.6); earth(142, '#2c3a34', SAND, 0.5); J.knoll(-60, 96, 190, 144, { c: '#2a4a3c' }); J.knoll(420, 100, 190, 144, { c: '#2a4a3c' }); for (const [x, y, z] of [[70, 190, 1.05], [334, 192, 1.1], [-90, 188, 1], [500, 190, 1]]) hamlet(x, y, z, '255,206,122', lerp(1, 0.25, k)); M.wheat(110, 232, 100, now); J.olive(270, 226, 1.1, now); J.olive(24, 228, 0.9, now); J.asherah(204, lerp(262, 206, ramp(s, 1.2, 3)), 1); g.fillStyle = '#26332e'; g.fillRect(170, 207, 70, 60); X.box(180, 203, 48, 7, '#5a5672', PALE, 0.9, 1.1); for (let n = 0; n < 16; n++) light(170 + RND[n] * 80, 222 + RND[n + 20] * 30, 4.4, LAMP, lerp(1, 0.5, k)); g.fillStyle = `rgba(6,8,18,${0.4 * k})`; g.fillRect(L - 300, -400, R - L + 600, 1100); glow(200, -20, 240, 0.5 * (1 - k), CORE);
    },
    scatter({ s, now }) {
      // 从高处看，一团光散成稀稀几点，落到各处陌生的城边；城里立着木头和石头的像，一动不动
      const k = ramp(s, 0.3, 6.6); dark('#25222f'); for (let n = 0; n < 90; n++) { const x = L + RND[n] * (R - L), y = -40 + RND[n + 100] * 330; shape([[x, y], [x + 8, y - 5, x + 18, y]]); ink('220,196,160', 0.18, 1); } haze(196, 140, 60, 34, 0.9 * (1 - k)); const C = [[54, 72], [330, 60], [360, 170], [44, 206], [200, 40], [270, 232], [-90, 120], [-60, 250], [500, 100], [520, 220]]; C.forEach(([x, y], n) => { hamlet(x, y, 0.62, NATION[n % 4], 0.55); if (n % 2) J.asherah(x + 40, y + 4, 0.42); else J.stele(x + 40, y + 4, 0.8, n); }); for (let n = 0; n < 90; n++) { const c = C[n % 10], keep = n < 24, q = ramp(k * 1.3 - RND[n] * 0.3, 0, 1), x0 = 196 + (RND[n + 100] - 0.5) * 90, y0 = 140 + (RND[n + 200] - 0.5) * 44, x1 = c[0] - 10 + (RND[n + 300] - 0.5) * 50, y1 = c[1] + 16 + RND[n + 400] * 10, t = keep ? q : Math.min(q, 0.3 + RND[n + 500] * 0.4), o = keep ? 1 : 1 - ramp(q, 0.3, 0.8); light(lerp(x0, x1, t), lerp(y0, y1, t), 4, LAMP, o); }
    },
    seek({ s, now }) {
      // 很远的外国，一点光离开那些像，往高处走，抬头；光从云里落下来，落到他身上
      const k = ramp(s, 0.2, 4.2), f = ramp(s, 3.6, 6.4); sky(1); X.far(170, 0.5); earth(172, '#26222f', SAND, 0.5); town(-60, 176, 0.6, now, 0); town(66, 178, 0.55, now, 0); J.stele(30, 218, 1.3, 3); J.asherah(76, 222, 0.7); J.stele(-60, 222, 1.4, 6); J.knoll(320, 128, 190, 250, { c: '#33303f', terr: 3 }); earth(248, '#26222f', SAND, 0.3); const P = curve([100, 232], [170, 238], [220, 200], [310, 126]); haze(310, 60, 120, 110, 1.1 * f); J.motes(310, 20, 14, 100, 0.8, 2.3, now, f); prints((t) => { const [x, y] = P(t); return [x, y + 9]; }, k, LAMP, 1.2, 0.05); const [x, y] = P(k); one(x, y - 4, LAMP, lerp(6, 8, f), lerp(0.9, 1, f), now); X.words(x, y - 12, x, 0, now, LAMP, 0.9 * (1 - f), 12, 8);
    },
    mercy({ s, now }) {
      // 夜里走散的几点光，被一层暖光托住，慢慢聚回来；远处山坡上，三位祖先走过的脚印也亮起来
      const k = ramp(s, 0.4, 5.8); sky(1); X.far(176, 0.5); earth(178, '#26223a', SAND, 0.6); haze(200, 210, lerp(60, 260, k), lerp(20, 70, k), 1.1 * k); J.knoll(300, 118, 260, 180, { c: '#232a44', terr: 3 }); prints((t) => [lerp(96, 262, t), 190 - 58 * t], 1, GOLD, 1, 0.07); [[196, 158, 6], [222, 147, 6.6], [248, 134, 7.2]].forEach(([x, y, r], n) => one(x, y, GOLD, r, ramp(k, n * 0.12, n * 0.12 + 0.4), now)); X.words(222, 154, 206, 206, now, GOLD, k, 12, 12); for (let n = 0; n < 34; n++) { const x0 = L + 20 + RND[n] * (R - L - 40), y0 = 194 + RND[n + 40] * 62, x1 = 200 + (RND[n + 80] - 0.5) * 170, y1 = 204 + RND[n + 120] * 36; one(lerp(x0, x1, k), lerp(y0, y1, k), LAMP, 5, lerp(0.45, 1, k), now); }
    },
    ask({ s, now }) {
      // 一个人站在平地上，光从天的这一边扫到那一边，照过一处处别的民族；都没有回应，最后回到火前面的这些人
      const k = ramp(s, 0.2, 4.6), f = ramp(s, 4.4, 6.4); sky(1); X.far(150, 0.6); earth(152, '#25212f', SAND, 0.5); { const x = lerp(-260, 660, k); haze(x, 120, 150, 90, 0.9 * (1 - f)); } [[-140, 160, 0.7], [0, 158, 0.6], [92, 156, 0.55], [304, 156, 0.55], [396, 158, 0.6], [540, 160, 0.7]].forEach(([x, y, z], n) => { const a = 1 - Math.min(1, Math.abs(lerp(-260, 660, k) - x) / 130); hamlet(x, y, z, NATION[n % 4], 0.25 + 0.7 * a * (1 - f)); }); sinai(200, 154, 92, 62, now, { cloud: 0.3, fire: f, smoke: 0.3 * f }); glow(200, 90, 130, 0.7 * f, CORE); mass(200, 214, 150, 28, 70, { r: 4.2, seed: 140, now, c: LAMP }); moses(200, 186, 1.7); X.words(200, 104, 200, 200, now, CORE, f, 16, 60);
    },
    out({ s, now }) {
      // 海水在两边立着，一大队光从埃及那边沿着干地走过来，走到这边的光里
      const k = ramp(s, 0, 7); sky(0.7); haze(200, 60, 240, 90, 0.9); earth(130, '#5a4838', SAND, 0.3); for (const e of [-1, 1]) { const w = (y) => lerp(26, 118, (y - 110) / 200); g.beginPath(); g.moveTo(200 + e * 26, 112); for (let y = 112; y <= 330; y += 8) g.lineTo(200 + e * w(y) + Math.sin(y * 0.2 + now * 2) * 2, y); g.lineTo(200 + e * 800, 330); g.lineTo(200 + e * 800, 60); g.lineTo(200 + e * 60, 78); g.closePath(); fill('#22508c'); ink(LAMP, 1, 1.8); for (let n = 0; n < 12; n++) { g.beginPath(); for (let q = 0; q <= 40; q++) { const x = 200 + e * (lerp(34, 80, n / 12) + q * 13), y = 92 + n * 17 + Math.sin(q * 0.5 + now * 1.6 + n) * 3; if (Math.abs(x - 200) > w(Math.max(112, y)) + 4) g.lineTo(x, y); } ink(LAMP, 0.38, 1); } } for (let n = 0; n < 90; n++) { const t = k * 1.5 - RND[n] * 1.1; if (t <= 0) continue; const q = cl(t), y = lerp(116, 258 + RND[n + 200] * 8, q), w = lerp(14, 84, q); one(200 + (RND[n + 100] * 2 - 1) * w, y, LAMP, lerp(2.2, 5.4, q), 1, now); } if (k > 0.1) moses(200, lerp(120, 246, cl(k * 1.4)), lerp(0.8, 2, k));
    },
    fathers({ s, now }) {
      // 三点金光一前一后走在旷野里；他们后面跟出来的光越来越多，铺满了路
      const k = ramp(s, 0.4, 6.6); sky(1); K.dawn(0.3 * k); X.far(160, 0.6); earth(162, '#2c2636', SAND, 0.6); haze(300, 90, 180, 80, 0.8 * k); [[96, 214, 9], [66, 206, 8], [40, 218, 7.4]].forEach(([x, y, r]) => one(x + 230 * k, y, GOLD, r, 1, now)); for (let n = 0; n < 170; n++) { const d = RND[n] ** 1.3 * 560, x = 18 + 230 * k - d, y = 194 + RND[n + 200] * 66, a = ramp(k * 1.4 - (d / 560) * 0.9, 0, 0.3); light(x, y, 4, LAMP, a); }
    },
    heart({ s, now }) {
      // 上面满天星，下面一片地；同一道光照着天也照着地，每一点光都暖起来，变成金的
      const k = ramp(s, 0.4, 5.6); sky(1); K.dawn(0.4 * k); haze(200, 150, lerp(120, 460, k), lerp(20, 80, k), 1.1 * k); J.knoll(-20, 116, 240, 160, { c: '#2a4a3c' }); J.knoll(420, 112, 240, 160, { c: '#2a4a3c' }); earth(162, '#2c3a36', SAND, 0.5); for (const [x, y, z] of [[60, 190, 0.8], [330, 192, 0.8], [-110, 190, 0.8], [510, 190, 0.8]]) hamlet(x, y, z, '255,206,122', 0.3 + 0.7 * k); for (let n = 0; n < 60; n++) { const x = L + 20 + RND[n] * (R - L - 40), y = 208 + RND[n + 70] * 52, q = ramp(k * 1.4 - RND[n + 140] * 0.5, 0, 0.5); one(x, y, LAMP, 5.6, 0.7 * (1 - q), now); one(x, y, '255,214,130', lerp(4, 6, q), q, now); }
    },
    flee({ s, now }) {
      // 一点光沿着路往城门跑，后面一点红光在追；他进了门，门里亮，追的人停在外面
      const k = ramp(s, 0.2, 4.8), f = ramp(s, 4.6, 6.4); J.day(0.35); X.far(132, 0.6); earth(136, '#3a3438', SAND, 0.5); J.tell(296, 196, 1.05, now, { lit: 0.9, open: 1 }); glow(296, 176, 120, 0.7 * f); const P = curve([-20, 252], [90, 262], [180, 226], [296, 196]); shape([[-420, 256], [60, 262, 150, 240], [220, 222, 284, 200], [306, 200], [280, 232, 200, 256], [120, 284, -420, 280]]); g.closePath(); fill('rgba(150,124,96,0.4)'); prints((t) => { const [x, y] = P(t); return [x, y + 8]; }, k, LAMP, 1.2, 0.035); const [x, y] = P(k), [u, v] = P(Math.max(0, k * 0.72)); one(x, y - 2, LAMP, lerp(7, 5.4, k), 1, now); one(u, v - 4, '226,92,84', 6, 1, now); J.spear(u + 8, v + 6, 30, 1, 0.3); J.olive(40, 214, 1, now); J.olive(110, 200, 0.8, now); for (let n = 0; n < 6; n++) light(250 + n * 18, 206 + (n % 2) * 5, 3.4, '255,240,206', f);
    },
    three({ s, now }) {
      // 从高处看河东，南、中、北三座城一座座亮起来，颜色就是三族的颜色
      const k = ramp(s, 0.3, 5.8); dark('#403c38'); const JX = (y) => 118 + Math.sin(y * 0.11) * 6; for (let n = 0; n < 80; n++) { const x = 130 + RND[n] * 690, y = -80 + RND[n + 100] * 360; shape([[x, y], [x + 9, y - 6, x + 20, y]]); ink('236,206,156', 0.2, 1); } { const P = []; for (let y = -400; y <= 340; y += 6) P.push([JX(y), y]); path([...P, [L - 300, 340], [L - 300, -400]]); g.closePath(); fill('#2f443a'); path(P); ink('84,150,220', 1, 6); path(P); ink(LAMP, 0.9, 1); } ell(114, 66, 13, 19); fill('#3f7cc0'); ink(LAMP, 1, 1.4); shape([[104, 184], [90, 220, 100, 330], [134, 330], [134, 220, 124, 184]]); g.closePath(); fill('#3f7cc0'); ink(LAMP, 1, 1.4); for (const Q of [[[122, 254], [220, 246, 330, 260], [500, 270, R, 258]], [[124, 99], [190, 92, 262, 114], [330, 134, R, 124]]]) { shape(Q); ink('48,40,44', 1, 9); shape(Q); ink('84,150,220', 1, 3.4); } [[264, 222, 'reuben'], [230, 158, 'gad'], [250, 76, 'manasseh']].forEach(([x, y, c], n) => { const a = ramp(k, n * 0.3, n * 0.3 + 0.3); glow(x, y - 10, 96, 0.75 * a, TRIBE[c]); J.tell(x, y, 0.42, now, { lit: 0.15 + 0.8 * a, open: a }); mass(x, y + 14, 44, 5, 10, { c: TRIBE[c], r: 4, a, seed: n * 30 }); for (let m = 0; m < 3; m++) { const t = (now * 0.12 + m / 3) % 1, e = m % 2 ? 1 : -1, x0 = x + e * 80; one(lerp(x0, x, t), lerp(y + 22, y + 2, t), LAMP, 3, a * Math.sin(Math.PI * t), now); } });
    },
    opposite({ s, now }) {
      // 山谷里，众人围成一大片；两块石版的光在中间亮起，照到四周的山
      const k = ramp(s, 0.4, 5.4); sky(0.9); K.dawn(0.25); J.ridge(130, 60, { seed: 1.2 }); J.ridge(140, 26, { c: '#33303f', seed: 6 }); earth(142, '#2c2636', SAND, 0.4); haze(200, 180, lerp(60, 300, k), lerp(30, 90, k), 1.1 * k); for (const [x, y, z] of [[-140, 172, 0.7], [-50, 168, 0.65], [50, 166, 0.6], [340, 166, 0.6], [450, 168, 0.65], [540, 172, 0.7]]) longTent(x, y, z, 0.8); slab(184, 186, 0.62, { lit: k }); slab(216, 186, 0.62, { lit: k }); moses(150, 196, 1.9); mass(200, 238, 330, 24, 120, { r: 4.2, seed: 170, now });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
