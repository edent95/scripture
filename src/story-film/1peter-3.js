// 《彼得前书》第 3 章的画面：心里的妆饰、撒拉的帐棚、不以恶报恶、温柔地回答、监牢里的灵、正在造的方舟、经过水的八个人、洗礼。
// 光色照 1peter-1.js 开头。亚伯拉罕 金，撒拉 淡粉（同创世记）；监牢里的灵 灰白，暗的；挪亚一家照创世记第 7 章是金一类。
// 讲夫妻的几句只画听信的屋子、一对同住的光和经文自己列的首饰。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { CLAY, EVIL, GREY, LEAF, RND, STONE, WARM, WOOD, flock, peterKit } from './1peter-1.js';
import { NEIGH, stoneKit } from './1peter-2.js';
import { arks } from './genesis-kit.js';

const PINK = '244,178,200';
export const BEATS = [
  { at: '因着妻子的品行被赢过来', set: 'home', dur: 7.5, p: {} },
  { at: '心里那隐藏的人', set: 'jewel', dur: 7.5, p: {} },
  { at: '就像撒拉听从亚伯拉罕', set: 'sarah', dur: 7.5, p: {} },
  { at: '按着见识和妻子同住', set: 'pray', dur: 7.5, p: {} },
  { at: '彼此体恤', set: 'mind', dur: 7, p: {} },
  { at: '不要以恶报恶', set: 'bless', dur: 7, p: {} },
  { at: '看见好日子', set: 'peace', dur: 7.5, p: {} },
  { at: '敌对作恶的人', set: 'face', dur: 7, p: {} },
  { at: '不要怕他们的恐吓', set: 'fear', dur: 7.5, p: {} },
  { at: '心里的盼望有什么缘由', set: 'answer', dur: 7.5, p: {} },
  { at: '辱骂你们在基督里的好品行的人就会蒙羞', set: 'shame', dur: 7, p: {} },
  { at: '是义的替不义的', set: 'bring', dur: 8, p: {} },
  { at: '向那些在监牢里的灵宣告', set: 'prison', dur: 8, p: {} },
  { at: '方舟（一只大船）正在建造', set: 'ark', dur: 8, p: {} },
  { at: '只有八个', set: 'eight', dur: 8, p: {} },
  { at: '不是除去身体的污垢', set: 'bath', dur: 8, p: {} },
  { at: '他已经到天上去', set: 'heaven', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));
const SPIRITS = flock(905, 16, 60, 350, 214, 268, 26);

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, light, palm, path, ring, seg, sky, water } = K, P = peterKit(K), { block, lump } = stoneKit(K), { tevah, box: arkBox } = arks(K);
  const { angel, blaze, bowl, box, bramble, cloth, core, dark, day, fade, far, folk, god, gone, ground, hamlet, haze, house, jesus, lamp, land, loaf, mat, olive, one, prints, quad, road, rock, room, shape, staff, tent, tufts, village, walk, words } = P;
  /** 剖开的泥墙小屋，地板在 y */
  const cut = (x, y, w, h, now, lit = 1) => { box(x - w / 2 - 9, y - h - 12, w + 18, h + 14, '#5e4c44', CLAY, 0.95, 1.4); box(x - w / 2, y - h, w, h, '#2a2434'); for (let n = 0; n < w / 15; n++) { ell(x - w / 2 + 6 + n * 15, y - h - 6, 3.2, 3.2); fill('#8a6a4a'); ink(WOOD, 1, 0.9); } haze(x, y - h * 0.5, w * 0.6, h * 0.6, 0.8 * lit, '255,200,120'); };
  return {
    home({ s, now }) {
      const H = 212, h = ramp(s, 3.6, 6.8); sky(0.9); far(H - 6, 0.7); ground(H - 4); cut(200, H, 230, 118, now, 0.6 + 0.4 * h); lamp(112, 142, now, 1, 1); mat(210, H - 2, 60);
      // 她一声不响地做事：打水、摆饼、点灯；他在一旁看着，慢慢也亮了
      const T = [[128, 192], [168, 196], [226, 196], [250, 186]], k = cl((s - 0.2) / 6) * 3, i = Math.min(2, Math.floor(k)), q = ease(k - i), x = lerp(T[i][0], T[i + 1][0], q), y = lerp(T[i][1], T[i + 1][1], q);
      jar(122, H, 30, 1); fade(ramp(s, 1.4, 2), () => loaf(182, H - 6, 11)); fade(ramp(s, 3, 3.6), () => bowl(210, H - 5, 0.8, 1)); one(x, y, PINK, 8, 1, now); core(x, y, 8, 1); one(286, 190, LAMP, 9, 0.6 + 0.4 * h, now); core(286, 190, 9, h); if (h > 0.02) for (let n = 0; n < 8; n++) { const t = (now * 0.4 + n / 8) % 1; ell(lerp(x, 286, t), lerp(y, 190, t) - Math.sin(Math.PI * t) * 8, 1.8, 1.8); fill(`rgba(${WARM},${h * Math.sin(Math.PI * t)})`); }
      olive(36, H + 4, 1.1, now); olive(370, H + 4, 1, now);
    },
    jewel({ s, now }) {
      room(now, { FY: 196 }); const v = ramp(s, 1.8, 6.4), d = 1 - 0.7 * v; mat(116, 256, 92);
      // 席上是经文列的那几样：编发的带子、金饰、讲究的衣服；它们暗下去，人里面的光亮起来
      fade(0.3 + 0.7 * d, () => { cloth(76, 246, 1.35, '#6a3a86', '224,186,250'); for (const [a, b, r] of [[128, 240, 10], [152, 246, 8]]) { ring(a, b, r, WARM, 1, 3); } for (let n = 0; n < 11; n++) { const t = Math.PI * (0.05 + n * 0.09); ell(174 + Math.cos(t) * 20, 222 + Math.sin(t) * 13, 3, 3); fill(n % 2 ? '#d8a850' : '#7ac0b8'); ink(WARM, 1, 0.8); } for (const e of [0, 1, 2]) { g.beginPath(); for (let n = 0; n <= 22; n++) { const t = n / 22; g.lineTo(110 + t * 74, 262 - 2 + Math.sin(t * 16 + e * 2.1) * 3.4); } ink(['214,110,96', WARM, '150,190,214'][e], 1, 2); } });
      haze(292, 178, 150 * v + 1, 120 * v + 1, 1.3 * v); one(292, 180, LAMP, 19, 0.6 + 0.4 * v, now); light(292, 180, 1 + 12 * v, GOLD, v); lamp(40, 146, now, 0.8, 1); box(22, 153, 38, 5, '#5a4230', WOOD, 1, 1);
    },
    sarah({ s, now }) {
      const H = 178, k = ramp(s, 2.4, 6.4); land(H, 1); palm(36, 206, 58, 0.9); olive(372, 208, 1.4, now); tent(120, 212, 1.3, 0.9); tent(296, 196, 0.62, 0.6); tufts(H + 12, 70, now, 60);
      // 帐棚前一对光；后面一代代的女儿，顺着脚印一个个跟上来
      one(150, 232, GOLD, 10, 1, now); one(178, 238, PINK, 9, 1, now + 1); core(178, 238, 9, 1); words(150, 226, 178, 232, 1, now, WARM, { n: 5, bend: -18, r: 1.6 });
      for (let n = 0; n < 9; n++) { const t = ease(cl((s - 0.6 - n * 0.32) / 3)), x1 = 208 + n * 22, y1 = 244 + Math.sin(n * 1.5) * 13; const [x, y] = walk([440 + n * 20, 262], [x1, y1], t, now, { r: 6, gold: k, feet: 0.4 }); one(x, y, PINK, 6, 0.55 * k, now); core(x, y, 6, k); }
    },
    pray({ s, now }) {
      const H = 212, k = ramp(s, 0.2, 2.6), v = ramp(s, 2.8, 6.4); sky(0.9); far(H - 6, 0.7); ground(H - 4); god(200, 6, 230 * v + 1, now, v); cut(200, H, 190, 104, now); mat(200, H - 3, 60);
      // 一只薄陶器，稳稳捧着放好；两点光并排，祷告从屋顶的口上去，没有东西挡
      box(182, 88, 36, 20, '#0b1024'); one(lerp(132, 178, k), 186, LAMP, 9, 1, now); core(lerp(132, 178, k), 186, 9, 1); one(222, 187, PINK, 8.5, 1, now + 1); core(222, 187, 8.5, 1); jar(lerp(118, 262, k), lerp(206, 208, k) - Math.sin(Math.PI * k) * 6, 28, 1); lamp(136, 146, now, 1, 0.9);
      for (let n = 0; n < 26; n++) { const [u, w] = RND[n + 60], q = (now * 0.2 + w) % 1, x0 = n % 2 ? 178 : 222; if (q > v * 1.2) continue; const x = lerp(x0, 200 + (u - 0.5) * 20, cl(q * 2.4)), y = lerp(174, 24, q), h = 4.4; shape([[x - 2, y], [x - 3, y - h * 0.6, x, y - h * 1.6], [x + 3, y - h * 0.6, x + 2, y]]); g.closePath(); fill(`rgba(${WARM},${v * Math.sin(Math.PI * q)})`); }
    },
    mind({ s, now }) {
      const H = 184, k = ramp(s, 0.4, 3), v = ramp(s, 3, 6.4); land(H, 0.85); house(60, 194, 0.95, now); house(352, 194, 0.8, now, { stair: 1 }); olive(272, 196, 1, now);
      // 一个人暗着坐在地上，别人一个个过来，在他身边坐低，把光分给他
      const x = 200, y = 246; haze(x, y, 130 * v + 1, 62 * v + 1, 1.2 * v); one(x, y, LAMP, 9, 0.28 + 0.72 * v, now); core(x, y, 9, v);
      [[40, 226, 168, 240], [20, 262, 172, 262], [120, 200, 186, 226], [380, 226, 232, 240], [390, 264, 228, 262], [290, 206, 214, 226]].forEach(([a, b, c, d], n) => { const [p, q] = walk([a, b], [c, d], ease(cl(k * 1.3 - n * 0.06)), now, { r: 6.5, gold: 1, feet: 0.5 }); words(p, q, x, y, v, now + n, WARM, { n: 5, bend: -12, r: 1.8, loose: 2 }); });
    },
    bless({ s, now }) {
      const H = 186; land(H, 0.8); road((t) => [lerp(-60, 460, t), 240], 62, 62); hamlet(200, 192, 0.9, now, 0.8); const back = ramp(s, 1.8, 3.6), v = ramp(s, 4, 6.6);
      // 左边扔来红的；右边还回去的是金的；到后来左边也不红了
      [[60, 226], [38, 246], [82, 258]].forEach(([a, b], n) => { one(a, b, EVIL, 8, 1 - v, now + n); one(a, b, LAMP, 8, v, now); core(a, b, 8, v); words(a + 9, b - 4, 300, 232 + n * 8, 1, now + n * 0.3, EVIL, { n: 9, bend: -66, r: 2.8, a: 1 - back }); });
      [[318, 230], [342, 246], [312, 262]].forEach(([a, b], n) => { one(a, b, LAMP, 8, 1, now + n); core(a, b, 8, 1); words(a - 9, b - 4, 62 + n * 10, 228 + n * 14, back, now + n * 0.3, WARM, { n: 13, bend: -80, r: 3 }); });
    },
    peace({ s, now }) {
      const H = 176, k = cl((s - 0.2) / 6.6); land(H, 0.8); fade(ramp(s, 2.6, 6.6) * 0.8, () => { const q = g.createLinearGradient(120, 0, 420, 0); q.addColorStop(0, 'rgba(236,180,100,0)'); q.addColorStop(1, 'rgba(236,180,100,0.5)'); g.fillStyle = q; g.fillRect(120, -400, 700, 400 + H); }); 
      for (const [a, b, z] of [[30, 214, 0.9], [96, 208, 0.7], [54, 266, 0.9], [-40, 240, 1.1], [-110, 220, 1]]) bramble(a, b, z, Math.abs(a) % 30); haze(30, 230, 120, 60, 0.25, EVIL);
      // 离开荆棘那边，往橄榄树那边走；和睦在前面走，他一路追上去
      road((t) => [lerp(110, 460, t), 244 - t * 16], 30, 38); olive(286, 204, 1.3, now); olive(340, 208, 1.6, now); olive(392, 204, 1.2, now); olive(480, 210, 1.5, now); village(620, 200, 0.6, 1, now, 0.4);
      const x = lerp(54, 322, ease(k)), y = 240 - k * 10, f = lerp(120, 336, ease(cl(k * 1.35))); prints((t) => [lerp(54, x, t), 252 - t * k * 10], 1, WARM, 1, 0.045); for (let n = 0; n < 12; n++) { const [u, v] = RND[n + 40]; ell(f + (u - 0.5) * 30 + Math.sin(now + n) * 4, 222 + (v - 0.5) * 20, 1.8, 1.8); fill(`rgba(${WARM},0.95)`); } haze(f, 222, 46, 36, 1.1); one(x, y, LAMP, 8.5, 1, now); core(x, y, 8.5, 0.4 + 0.6 * k);
    },
    face({ s, now }) {
      const H = 190, v = ramp(s, 0.8, 4.6); land(H, 0.7); god(110, 40, 250, now, 1); P.gloom(200, 330, 0.9 * v); olive(28, 206, 1.1, now);
      // 同一片天底下：这一边光一直照着、祈求一直上去；那一边背着光，越来越黑
      [[70, 236], [100, 222], [132, 244], [88, 260]].forEach(([a, b], n) => { one(a, b, LAMP, 8, 1, now + n); core(a, b, 8, 0.5 + 0.5 * v); words(a, b - 8, 110, 60, 1, now + n, WARM, { n: 7, bend: 0, r: 2 }); });
      [[284, 232], [316, 246], [300, 262]].forEach(([a, b], n) => { one(a + 16 * v, b, EVIL, 8, 1 - 0.45 * v, now + n); }); words(292, 226, 236, 214, 1 - v, now, EVIL, { n: 6, bend: -24, r: 2.2 }); jar(262, 258, 26, 1); at(248, 262, 0, () => { for (let n = 0; n < 4; n++) seg(-10 + n * 7, 0, -6 + n * 7, 5, CLAY, 1, 2.4); });
    },
    fear({ s, now }) {
      const H = 214, k = ramp(s, 0, 2.6), v = ramp(s, 2.6, 6); sky(0.6); far(H - 8, 0.5); ground(H - 4); cut(200, H, 176, 112, now, 0.5 + 0.7 * v); mat(200, H - 3, 66);
      // 门外举着火把的人围上来吓他们；屋里那点金光没有退，一个人亮，一屋子都亮
      for (const [a, d] of [[24, 1], [54, 1], [86, 1], [320, -1], [350, -1], [382, -1]]) { const x = a - d * 40 * (1 - k); one(x, 240 + (a % 3) * 6, EVIL, 7.5, 1, now + a); seg(x + d * 11, 246, x + d * 11, 216, WOOD, 1, 2.8); blaze(x + d * 11, 217, 9, 18, now + a, 1, 3); }
      [[200, 184], [164, 194], [236, 194], [146, 180], [254, 180]].forEach(([a, b], n) => { const h = ramp(s, 2.4 + n * 0.5, 4 + n * 0.5), j = (1 - h) * Math.sin(now * 14 + n) * 1.2; one(a + j, b, LAMP, 8, 0.5 + 0.5 * h, now); core(a + j, b, 8, h); }); haze(200, 180, 130 * v + 1, 80 * v + 1, 1.1 * v);
    },
    answer({ s, now }) {
      const H = 200, q = 1 - ramp(s, 2.2, 3), v = ramp(s, 2.6, 4.4), h = ramp(s, 4.4, 6.8); land(H - 8, 0.85); house(110, 206, 1.5, now); olive(356, 208, 1.4, now); K.jar(186, 214, 34, 1);
      // 路过的人停在门口问；门里的人轻轻地答，一颗一颗，不急
      const x = lerp(330, 236, ramp(s, 0, 1.6)); prints((t) => [lerp(420, x, t), 240], 1, NEIGH, 1, 0.07); one(150, 228, LAMP, 10, 1, now); core(150, 228, 10, 1); one(x, 228, NEIGH, 10, 1 - h * 0.7, now); one(x, 228, LAMP, 10, h, now); core(x, 228, 10, h * 0.8);
      words(x - 10, 222, 164, 224, 1, now, NEIGH, { n: 6, bend: -40, r: 2.2, a: q }); words(162, 224, x - 12, 226, v, now, WARM, { n: 9, bend: -56, r: 2.6, sp: 0.2, loose: 3 }); haze((150 + x) / 2, 220, 110 * h + 1, 54 * h + 1, h);
    },
    shame({ s, now }) {
      const H = 188, v = ramp(s, 1.6, 5.6); land(H, 0.8); god(60, 26, 200 * v + 1, now, v * 0.9); house(64, 196, 0.9, now); 
      // 骂人的话飞到一半变灰落地；骂人的一个个低下去，往后退；他们照旧做自己的活
      const x = 116; jar(150, 250, 30, 1); K.palm(20, 210, 44, 0.6); [[x, 232], [92, 250], [138, 226]].forEach(([a, b], n) => { one(a + Math.sin(now + n) * 3, b, LAMP, 8, 1, now + n); core(a + Math.sin(now + n) * 3, b, 8, 1); });
      [[262, 222], [284, 244], [304, 220], [322, 256]].forEach(([a, b], n) => { const u = a + 42 * v, w = b + 8 * v; prints((t) => [lerp(a, u, t), w + 9], v, GREY, 1, 0.2); one(u, w, EVIL, 8 - 2 * v, 1 - v, now + n); one(u, w, GREY, 8 - 2 * v, 0.6 * v, now + n); words(a, b - 4, 166, 226, 1, now + n * 0.4, EVIL, { n: 8, bend: -40, r: 2.6, a: 1 - ramp(s, 2, 4.4) }); }); for (let n = 0; n < 30; n++) { const [p, q, r] = RND[n + 150]; ell(176 + p * 90, 236 + q * 30, 2.3, 1.4); fill(`rgba(${GREY},${0.8 * ramp(s, 1 + r * 3.4, 1.8 + r * 3.4)})`); }
    },
    bring({ s, now }) {
      const T = (x) => 236 - 92 * ease(cl((x - 130) / 220)), pts = []; sky(0.8); far(200, 0.5); for (let x = L; x <= R; x += 6) pts.push([x, T(x)]); god(352, 56, 240, now, 1); path(pts); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#1a2140'); path(pts); ink(PALE, 0.85, 1.3); for (let n = 1; n < 6; n++) { path(pts.map(([x, y]) => [x, y + n * 9])); ink(PALE, 0.16, 0.8); }
      { const q = g.createRadialGradient(84, 240, 0, 84, 240, 130); q.addColorStop(0, 'rgba(3,3,10,0.7)'); q.addColorStop(1, 'rgba(3,3,10,0)'); g.fillStyle = q; g.fillRect(-46, 110, 260, 260); }
      // 他从光里下来，到黑的那一群里；自己灭了一下，再亮起来，领着他们一路往上
      const d = ramp(s, 0, 2), out = ramp(s, 2, 2.5) * (1 - ramp(s, 3, 3.6)), up = cl((s - 3.4) / 4), x = up > 0 ? lerp(104, 326, ease(up)) : lerp(320, 104, d), y = T(x) - 12; if (out > 0.4) gone(x, y, 10); jesus(x, y, now, 1 - out, 10);
      [[92, 0], [66, 1], [42, 0], [76, 2], [52, 2], [30, 1]].forEach(([a, r], n) => { const q = ease(cl(up * 1.1 - 0.06 - n * 0.03)), X = lerp(a, 296 - n * 24, q), h = ramp(s, 3, 4.4); one(X, T(X) - 9 + r * 7, LAMP, 7, 0.35 + 0.65 * h, now + n); core(X, T(X) - 9 + r * 7, 7, h); }); if (up > 0) prints((t) => { const X = lerp(60, x, t); return [X, T(X) + 5]; }, 1, WARM, 1, 0.05);
    },
    prison({ s, now }) {
      const k = ramp(s, 0.2, 3), v = ramp(s, 3, 6.8); g.fillStyle = '#1a2036'; g.fillRect(L, -400, R - L, 1200);
      // 地底下的石牢：四面是凿出来的石壁；一点金光从上头的裂口下来，对那些灰的灵说话
      for (let r = 0; r < 14; r++) for (let n = 0; n < 24; n++) { const [u, w] = RND[(r * 24 + n) % 400], x = L + n * 54 + (r % 2) * 26 + u * 10, y = -90 + r * 27 + w * 5; path([[x, y], [x + 30, y + (w - 0.5) * 6], [x + 48, y + 2]]); ink(PALE, 0.2, 1); seg(x, y, x + (u - 0.5) * 7, y + 24, PALE, 0.14, 1); }
      shape([[150, -420], [168, -120], [150, -40], [172, 6], [140, 58], [104, 76, 74, 104], [10, 128, -40, 200], [-60, 262, -20, 280], [420, 280], [460, 256, 436, 196], [400, 128, 326, 100], [290, 74, 254, 62], [234, 14], [262, -30], [240, -90], [270, -420]]); g.closePath(); fill('#070914'); ink(PALE, 0.75, 1.5); { const q = g.createLinearGradient(0, -60, 0, 170); q.addColorStop(0, `rgba(255,226,158,${0.34 * (0.5 + 0.5 * k)})`); q.addColorStop(1, 'rgba(255,226,158,0)'); shape([[152, -420], [169, -120], [152, -40], [174, 6], [150, 70], [140, 170], [268, 170], [252, 62], [232, 14], [260, -30], [238, -90], [268, -420]]); g.closePath(); g.fillStyle = q; g.fill(); }
      for (const [x, y, r] of [[-10, 250, 24], [26, 262, 17], [392, 258, 24], [354, 266, 15]]) rock(x, y, r, r, '#1f2740'); const y = lerp(-30, 168, k); haze(200, 180, 230 * v + 1, 110 * v + 1, 1.2 * v); jesus(200, y, now, 1, 11);
      SPIRITS.forEach(([a, b, t], n) => { const h = ramp(s, 3 + (n % 6) * 0.3, 5 + (n % 6) * 0.3), Y = b - 6; if (Math.abs(a - 200) > 14 || b > 230) { one(a, Y, '196,204,222', 6.5, 0.26 + 0.55 * h, now + t); words(200, y + 8, a, Y - 5, h, now + t, WARM, { n: 7, bend: -12, r: 2 }); } });
    },
    ark({ s, now }) {
      const k = cl((s + 0.6) / 8); sky(0.9); far(196, 0.8); ground(196); god(200, 0, 180, now, 0.6);
      // 船一点点造起来：骨架先立着，板子从这头铺到那头；旁边的人各忙各的，不听；太阳升了又落，光一直等着
      at(-24, 26, 0, () => { g.save(); g.beginPath(); g.rect(30, 80, 340 * k, 160); g.clip(); tevah({ open: 0, door: 1 }); g.restore(); g.save(); g.beginPath(); g.rect(30 + 340 * k, 80, 400, 160); g.clip(); for (let n = 0; n < 9; n++) { const x = 156 + n * 24 - n * n * 0.6, h = 68 - n * 4.6, y = 214 - n * 6.6; seg(x, y, x, y - h, WOOD, 0.95, 2.4); } for (const q of [0, 0.5, 1]) seg(148, 216 - 66 * q, 362, 162 - 26 * q, WOOD, 0.8, 2); g.restore(); });
      for (let n = 0; n < 4; n++) seg(30 + n * 5, 262 - n * 4, 96 + n * 3, 258 - n * 4, WOOD, 1, 4); const hx = 6 + 340 * k; [[Math.min(330, hx + 8), 232], [60, 238], [110, 246]].forEach(([a, b], n) => { const y = b - Math.abs(Math.sin(now * 3 + n)) * 5; one(a, y, GOLD, 7, 1, now + n); }); seg(Math.min(330, hx + 8) - 5, 228, Math.min(330, hx + 8) - 16, 216, WOOD, 1, 3); 
      [[258, 252], [288, 264], [322, 250], [352, 262], [376, 246]].forEach(([a, b], n) => { const X = a + 34 * ramp(s, 1, 7); one(X, b, EVIL, 6, 0.85, now + n); });
    },
    eight({ s, now }) {
      const k = ramp(s, 0, 3.4), v = ramp(s, 4, 7); sky(0.4); K.clouds(0.9, 130 * v); god(330, 40, 220 * v + 1, now, v); water(0, 2, 0.2, lerp(206, 178, k)); const x = lerp(170, 214, ramp(s, 0, 8)), y = lerp(214, 190, k) + Math.sin(now * 0.9) * 3;
      at(x, y, Math.sin(now * 0.7) * 0.02, () => { g.scale(1.25, 1.25); arkBox(0, 0, 200, { lit: 0.4 + 0.6 * v, door: 2 }); });
      // 船上只有八点光，数得出来
      for (let n = 0; n < 8; n++) { const h = ramp(s, 1.4 + n * 0.36, 2.2 + n * 0.36); one(x - 92 + n * 27 + RND[n][0] * 13, y - 44 - RND[n][1] * 9, GOLD, n ? 6 : 8, h, now + n); }
      water(3, 8, 0.2, lerp(206, 178, k)); if (v < 0.98) { g.beginPath(); for (let n = 0; n < 200; n++) { const [u, w, z] = RND[n + 100], t = (now * 1.2 + z) % 1, X = L + u * (R - L), Y = -60 + t * 300; g.moveTo(X + 7, Y - 16); g.lineTo(X, Y); } ink('160,186,230', 0.5 * (1 - v), 1); }
    },
    bath({ s, now }) {
      const H = 178, d = ramp(s, 1, 2.6) * (1 - ramp(s, 3.6, 5.2)), v = ramp(s, 4.2, 7); day(0.5 * v); far(H, 0.8); ground(H); god(200, 18, 240 * v + 1, now, v); water(1, 6, 0, 206); shape([[L, 206], [40, 200, 92, 214], [120, 224, 104, 250], [84, 280, 90, 700], [L, 700]]); g.closePath(); fill('#26304e'); ink(STONE, 0.9, 1.3); shape([[R, 206], [360, 200, 308, 214], [280, 224, 296, 250], [316, 280, 310, 700], [R, 700]]); g.closePath(); fill('#26304e'); ink(STONE, 0.9, 1.3); for (const x of [60, 340]) for (let n = 0; n < 7; n++) seg(x + n * 5 - 14, 212, x + n * 6 - 17, 184 - (n % 3) * 7, LEAF, 0.9, 1.5);
      // 走进水里，沉下去，再上来；上来的时候里面亮了
      const a = ramp(s, 0, 1.2), x = lerp(104, 200, a), y = 206 + 36 * d - 8 * v; one(x, y, LAMP, 11, 0.6 + 0.4 * v, now); core(x, y, 11, v); if (d > 0.1) { g.save(); g.globalAlpha = 0.6 * d; g.fillStyle = '#1a3260'; g.fillRect(168, 216, 64, 50); g.restore(); } for (let n = 0; n < 5; n++) { const q = (now * 0.35 + n / 5) % 1; g.beginPath(); g.ellipse(200, 222, 14 + q * 58, 4 + q * 13, 0, n, n + 2.2); ink(LAMP, 0.7 * (1 - q) * ramp(s, 1, 2), 1.2); } for (let n = 0; n < 12; n++) { const [u, w] = RND[n + 12], q = (now * 0.8 + w) % 1; ell(200 + (u - 0.5) * 60, 200 - q * 26 + q * q * 40, 1.7, 2.2); fill(`rgba(${LAMP},${0.8 * ramp(s, 3.8, 4.6) * (1 - q)})`); }
      folk([[36, 236], [62, 252], [340, 236], [366, 250]], now, { gold: 1, r: 6 });
    },
    heaven({ s, now }) {
      const k = ramp(s, 0.2, 3.6), v = ramp(s, 3.2, 6.6); sky(1); far(236, 0.6); ground(234); god(170, 62, 280, now, 1); const y = lerp(222, 66, k), x = lerp(200, 236, k); prints((t) => [lerp(120, 200, t), 240], 1, WARM, 1, 0.12);
      for (let n = 0; n < 14; n++) { const q = k * (1 - n * 0.05); ell(lerp(200, 236, q) + Math.sin(n * 2) * 4, lerp(222, 66, q), 2.4 - n * 0.1, 2.4 - n * 0.1); fill(`rgba(${WARM},${0.7 * (1 - n / 14)})`); } jesus(x, y, now, 1, 12);
      // 天使和各样有权柄的，本来高低不一，都降到他底下
      [[60, 60, 88, 160, 0.52], [340, 52, 322, 158, 0.56], [116, 28, 150, 178, 0.46], [292, 20, 262, 180, 0.46]].forEach(([a, b, c, d, z], n) => angel(lerp(a, c, v), lerp(b, d, v), now + n, 0.9, z)); [[24, 110, 50, 196], [376, 104, 356, 196], [200, 8, 206, 200]].forEach(([a, b, c, d], n) => { one(lerp(a, c, v), lerp(b, d, v), '184,140,236', 7, 0.95, now + n); }); folk([[60, 256], [112, 262], [164, 254], [236, 262], [290, 254], [340, 262]], now, { gold: 1, r: 5 });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
