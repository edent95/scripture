// 《创世记》第 11 章，「讲成故事」的写法：一个砌砖的和一个递砖的一起造塔，一天早上忽然听不懂对方；后半章他拉一家往迦南走，走到一半停下来。
// 人物长相与布景在 bible-stage.js。p 里的 cx、cy、z 是镜头；m 是这个布景里正在演哪一段（直接换，不慢慢变）。
import { TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';

const START = {
  camps: { cx: 200, cy: 140, z: 0.8, say: 0 },
  trek: { cx: 200, cy: 146, z: 1.1, open: 0 },
  works: { cx: 60, cy: 150, z: 1.2, m: 0 },
  tower: { cx: 200, cy: 130, z: 0.9, h: 0, light: 0, empty: 0, call: 0 },
  wall: { cx: 220, cy: 140, z: 1.05, m: 0, light: 0 },
  top: { cx: 200, cy: 130, z: 1 },
  part: { cx: 200, cy: 150, z: 0.9, d: 0, wave: 0 },
  names: { cx: 40, cy: 160, z: 1.2, lit: 0.6 },
  yard: { cx: 200, cy: 160, z: 1.1, m: 0 },
  ur: { cx: 120, cy: 130, z: 0.9 },
  road: { cx: 200, cy: 150, z: 1.1, far: 0 },
  haran: { cx: 170, cy: 150, z: 1, m: 0, light: 0 },
};
export const BEATS = chain(START, [
  ['全地的人说的是一样的话', 'camps', 7, { cx: 200, cy: 150, z: 0.95 }],
  ['这边帐篷里喊一声', 'camps', 7, { cx: 200, cy: 164, z: 1.35, say: 1 }],
  ['他们赶着羊往东边走', 'trek', 8, { open: 1, cx: 230, cy: 142, z: 0.85 }],
  ['就是没有石头', 'works', 6, { cx: 40, cy: 172, z: 1.7 }],
  ['我们做砖，把砖烧透', 'works', 6, { cx: 78, cy: 156, z: 1.15, m: 1 }],
  ['泥装进木框', 'works', 7, { cx: 330, cy: 164, z: 1.35, m: 2 }],
  ['他们就拿砖当石头', 'works', 7, { cx: 640, cy: 170, z: 1.45 }],
  ['房子有了，街也有了', 'tower', 6, { call: 1, cx: 70, cy: 168, z: 1.5 }],
  ['我们给自己建一座城和一座塔', 'tower', 7, { h: 0.18, cx: 130, cy: 100, z: 1.1 }],
  ['要这么高的塔做什么', 'tower', 7, { h: 0.36, call: 0, cx: 200, cy: 150, z: 1.2 }],
  ['地这么大', 'tower', 7, { h: 0.4, cx: 250, cy: 96, z: 0.42 }],
  ['墙上有个砌砖的', 'wall', 7, { cx: 224, cy: 142, z: 1.12 }],
  ['上面喊要砖', 'wall', 7, { cx: 226, cy: 146, z: 1.75 }],
  ['后来连喊都不用喊完', 'wall', 6, { m: 1, cx: 200, cy: 152, z: 2.2 }],
  ['塔一层一层往上长', 'tower', 8, { h: 0.9, cx: 200, cy: 96, z: 0.72 }],
  ['傍晚收了工', 'top', 8, { cx: 208, cy: 158, z: 1.5 }],
  ['从地上往上看', 'tower', 7, { h: 1, cx: 190, cy: 0, z: 1.05 }],
  ['下来，要看看世人所建的城和塔', 'tower', 7, { light: 1, cx: 200, cy: 60, z: 0.72 }],
  ['他们是一个民族，都说一种语言', 'tower', 7, { cx: 214, cy: 176, z: 1.6 }],
  ['工地上没有人抬头', 'wall', 7, { m: 0, light: 0.8, cx: 224, cy: 128, z: 1 }],
  ['在那里搅乱他们的语言', 'tower', 7, { light: 1, h: 1, cx: 200, cy: 70, z: 0.5 }],
  ['来。做第一块砖的那天', 'works', 6, { m: 3, cx: 384, cy: 186, z: 2.4 }],
  ['早上，砌砖的爬上墙', 'wall', 7, { m: 2, cx: 246, cy: 132, z: 1.45 }],
  ['递砖的抬头看着他', 'wall', 6, { m: 2, cx: 176, cy: 168, z: 2.2 }],
  ['他又喊了一遍，喊得更响', 'wall', 7, { m: 3, cx: 220, cy: 150, z: 1.35 }],
  ['砌砖的笑了', 'wall', 6, { m: 3, cx: 276, cy: 118, z: 2.4 }],
  ['递砖的也开口了', 'wall', 7, { m: 4, cx: 196, cy: 152, z: 1.8 }],
  ['隔壁那面墙也在喊', 'wall', 8, { m: 4, cx: 190, cy: 120, z: 0.62 }],
  ['砌砖的爬下来，拿起一块砖', 'wall', 7, { m: 5, cx: 200, cy: 172, z: 1.9 }],
  ['老朋友看看砖', 'wall', 6, { m: 5, cx: 178, cy: 156, z: 2.8 }],
  ['城里的人开始收拾东西', 'part', 7, { cx: 200, cy: 160, z: 1.1 }],
  ['走到岔路口，砌砖的回过头', 'part', 8, { d: 1, cx: 200, cy: 158, z: 1.25 }],
  ['他们招了招手', 'part', 7, { d: 1, wave: 1, cx: 116, cy: 170, z: 2 }],
  ['他们最怕的事，还是来了', 'part', 8, { d: 2, wave: 0, cx: 200, cy: 110, z: 0.52 }],
  ['那城名叫巴别', 'tower', 7, { empty: 1, h: 1, light: 0, cx: 200, cy: 70, z: 0.68 }],
  ['风从空墙中间吹过去', 'wall', 7, { m: 6, light: 0, cx: 262, cy: 158, z: 2.1 }],
  ['人散开了，日子还在过', 'names', 8, { cx: 300, lit: 2.4, z: 1.15 }],
  ['这一家的名字倒是写下来了', 'names', 9, { cx: 1250, lit: 8.4, z: 0.85, cy: 146 }],
  ['传到第九代，叫他拉', 'yard', 7, { m: 0, cx: 196, cy: 158, z: 1.2 }],
  ['往后的故事，要跟着亚伯兰走', 'yard', 5, { m: 0, cx: 172, cy: 160, z: 2.1 }],
  ['他们住在迦勒底人的吾珥', 'ur', 8, { cx: 240, cy: 120, z: 0.75 }],
  ['三兄弟里，哈兰有个男孩', 'yard', 7, { m: 1, cx: 176, cy: 148, z: 1.3 }],
  ['后来，哈兰死了', 'yard', 6, { m: 2, cx: 318, cy: 200, z: 2.3 }],
  ['他拉坐在儿子的房门口', 'yard', 7, { m: 2, cx: 270, cy: 168, z: 1.45 }],
  ['日子一点一点过去', 'yard', 7, { m: 3, cx: 190, cy: 156, z: 1.2 }],
  ['晾着小孩的衣服', 'yard', 6, { m: 4, cx: 70, cy: 172, z: 1.7 }],
  ['撒莱的院子里没有', 'yard', 7, { m: 4, cx: 262, cy: 164, z: 1.4 }],
  ['撒莱把绳子收起来', 'yard', 7, { m: 5, cx: 214, cy: 174, z: 1.9 }],
  ['有一天，他拉带着家里人离开了吾珥', 'road', 7, { cx: 230, cy: 150, z: 1.35 }],
  ['沿着大河，一直往北走', 'road', 8, { far: 1, cx: 200, cy: 118, z: 0.68 }],
  ['走了很久，他们到了一座城', 'haran', 7, { cx: 260, cy: 140, z: 0.85 }],
  ['他拉叫驴停下来', 'haran', 6, { cx: 190, cy: 172, z: 1.7 }],
  ['先住几天。几天成了几年', 'haran', 7, { m: 1, cx: 330, cy: 188, z: 1.9 }],
  ['他拉再也没有往前走', 'haran', 7, { m: 2, cx: 262, cy: 172, z: 1.35 }],
  ['可是那条路还在', 'haran', 6, { m: 3, cx: 330, cy: 140, z: 0.75 }],
  ['亚伯兰常常站在城外看它', 'haran', 7, { m: 3, cx: 212, cy: 160, z: 1.9 }],
  ['然后有一天，有话对他说了', 'haran', 8, { m: 3, light: 1, cx: 220, cy: 116, z: 0.9 }],
]);

const sets = (K) => {
  const { g } = K;
  const S = bibleStage(K, {
    layer: { skin: '#94603d', hair: '#1d1518', top: '#cf6a3c', edge: '#e8cf9a', cloth: '#e6d0a0', shade: '#c4ac7c', sash: '#7a3a26', turban: '#efb24e', beard: '#1d1518' },
    passer: { skin: '#a56b45', hair: '#3a2a22', top: '#3a8c8a', edge: '#e8cf9a', cloth: '#c9b088', shade: '#a68d66', sash: '#22585c', beard: '#3a2a22' },
    terah: { ...FOLK.elder, cloth: '#8a5a4a', top: '#8a5a4a', shade: '#6c4438', sash: '#d9b060', wrap: '#e6d6b8', band: '#8a5a4a' },
    abram: { ...FOLK.abraham, hair: '#2f2019', beard: '#2f2019' }, sarai: { ...FOLK.sarah, hair: '#2a1c1a' },
    nahor: { ...FOLK.brother, cloth: '#7f8f56', top: '#7f8f56', shade: '#63713f' }, haranman: { ...FOLK.lot, beard: '#2a1c1a', hair: '#2a1c1a', cloth: '#b98a4a', top: '#b98a4a', shade: '#946c36' }, milcah: { ...FOLK.woman },
    lotboy: { ...FOLK.lot, beard: 0 },
  });
  const { poly, limb, box, oval, glow, fade, put, wash, lens, person, cam, ridge, flat, sky, above, tent, house, palm, bush, jar, sheep, donkey, staff } = S;
  const mod = (x, m) => ((x % m) + m) % m;
  const BR = '#b5683f', BD = '#93502f', BL = '#cc8354';
  /** 一片砖墙；只画镜头附近的砖缝 */
  const bricks = (x0, x1, y0, y1, c = BR, d = BD) => { box(x0, y0, x1 - x0, y1 - y0, c); g.beginPath(); for (let y = y0, r = 0; y < y1; y += 11, r++) { g.moveTo(x0, y); g.lineTo(x1, y); for (let x = x0 + (r % 2) * 13; x < x1; x += 26) if (x > -420 && x < 900) { g.moveTo(x, y); g.lineTo(x, Math.min(y1, y + 11)); } } g.strokeStyle = d; g.lineWidth = 1.6; g.stroke(); };
  const brick = (x, y, rot = 0, c = BL) => put(x, y, 1, () => { box(-13, -5.5, 26, 11, c, 1.5); box(-13, 1.5, 26, 4, BD, 1.5); }, rot);
  const pail = (x, y) => { poly([[x - 8, y - 6], [x + 8, y - 6], [x + 6, y + 9], [x - 6, y + 9]], '#6b4a30'); oval(x, y - 6, 8, 2.6, '#17131a'); g.beginPath(); g.arc(x, y - 6, 8, Math.PI, TAU); g.strokeStyle = '#d8b777'; g.lineWidth = 1.6; g.stroke(); };
  /** 说出来的话：从 (x, y) 飘向 (x1, y1)。样子一样 = 听得懂；0 圆点 1 尖角 2 卷 3 方块 4 长条 */
  const VC = ['255,214,130', '244,140,84', '120,206,200', '226,180,220', '190,214,120'];
  const talk = (x, y, x1, y1, kind, now, a = 1) => { for (let n = 0; n < 6; n++) { const u = mod(now * 0.34 + n / 6, 1), px = lerp(x, x1, u), py = lerp(y, y1, u) + Math.sin(u * 9 + n) * 5 - Math.sin(u * Math.PI) * 14, q = a * Math.sin(Math.PI * u), r = 2.4 + u * 3, c = `rgba(${VC[kind]},${q})`; if (kind === 0) oval(px, py, r, r, c); else if (kind === 1) limb([[px - r * 1.5, py + r], [px - r * 0.5, py - r], [px + r * 0.5, py + r], [px + r * 1.5, py - r]], c, 2.4); else if (kind === 2) { const s = []; for (let j = 0; j < 10; j++) s.push([px + Math.cos(j * 0.75) * r * (0.3 + j * 0.12), py + Math.sin(j * 0.75) * r * (0.3 + j * 0.12)]); limb(s, c, 2.2); } else if (kind === 3) box(px - r, py - r, r * 2, r * 2, c, 1); else limb([[px, py - r * 1.4], [px, py + r * 1.4]], c, 3); } };
  const tiny = (x, y, k, c, now, go = 0) => { const b = go ? Math.abs(Math.sin(now * 6 + x)) * 0.8 * k : 0; box(x - 2.4 * k, y - 11 * k - b, 4.8 * k, 11 * k, c, 2 * k); oval(x, y - 13.4 * k - b, 2.3 * k, 2.5 * k, '#8f5a3a'); };
  const TC = ['#cf6a3c', '#3a8c8a', '#e6d0a0', '#a86a7a', '#7f8f56'];
  /** 阶梯样子的塔，底在 y；h 造到多高 */
  const LV = 8;
  function ziggurat(x, y, k, h, now, busy = 1, c = BR, d = BD) {
    put(x, y, k, () => {
      const n = h * LV;
      for (let i = 0; i < LV; i++) {
        const q = cl(n - i); if (q <= 0) break; const w = 178 - i * 19, H = 34, top = -(i * H) - H * q;
        box(-w, top, w * 2, H * q + 0.5, i % 2 ? c : '#c07446'); box(w * 0.35, top, w * 0.65, H * q + 0.5, 'rgba(70,30,30,.16)');
        for (let u = -w + 9; u < w - 6; u += 19) box(u, top + 7, 6, Math.max(0, H * q - 8), 'rgba(90,42,30,.32)', 1); limb([[-w, top], [w, top]], d, 3);
        if (q > 0.9) { const s = i % 2 ? -1 : 1; poly([[-s * w * 0.55, top + H], [-s * w * 0.55 + s * 12, top + H], [s * w * 0.35 + s * 8, top], [s * w * 0.35 - s * 6, top]], '#e0a874'); }
        if (busy) for (let m = 0; m < 3; m++) tiny(lerp(-w + 12, w - 12, mod(RN[i * 5 + m] + now * 0.02 * (m % 2 ? -1 : 1), 1)), top, 1, TC[(i + m) % 5], now, 1);
      }
      if (busy && h < 0.99) { const i = Math.min(LV - 1, Math.floor(n)), w = 178 - i * 19, t = -(n * 34); for (const u of [-w * 0.6, 0, w * 0.6]) { limb([[u, t], [u, t - 24]], '#8a5a34', 2); } limb([[-w * 0.6, t - 16], [w * 0.6, t - 16]], '#8a5a34', 2); }
    });
  }
  const mudhouse = (x, y, k, lit = 0) => house(x, y, k, lit, '#c98a5a', '#a86a42');
  /** 哈兰那种蜂窝一样的圆顶泥屋 */
  const hive = (x, y, k, lit = 0) => put(x, y, k, () => { const q = (w, h, c) => { g.beginPath(); g.moveTo(-w, 0); g.bezierCurveTo(-w * 0.94, -h * 0.55, -w * 0.4, -h * 0.92, 0, -h); g.bezierCurveTo(w * 0.4, -h * 0.92, w * 0.94, -h * 0.55, w, 0); g.closePath(); g.fillStyle = c; g.fill(); }; q(38, 86, '#cda472'); g.save(); g.beginPath(); g.rect(10, -90, 40, 92); g.clip(); q(38, 86, '#b08654'); g.restore(); box(-10, -32, 20, 32, lit ? '#ffcf82' : '#4a352c', 6); if (lit) glow(0, -16, 50, 0.45); oval(0, -66, 3, 3.6, '#4a352c'); });
  const roll = (x, y, rot = 0, k = 1) => put(x, y, k, () => { limb([[0, -9], [0, -76]], '#4a3a40', 20); limb([[5, -12], [5, -74]], '#352a32', 7); for (const u of [-22, -44, -64]) limb([[-10, u], [10, u + 2]], '#d8b98a', 3); limb([[-4, -84], [-4, -96]], '#b98d5a', 3.4); limb([[4, -84], [5, -92]], '#b98d5a', 3.4); }, rot);
  const sandals = (x, y) => { for (const d of [0, 13]) { oval(x + d, y, 5.4, 2.6, '#7a4a2c'); limb([[x + d - 3, y - 1], [x + d + 1, y - 4], [x + d + 4, y - 1]], '#c98a4a', 1.4); } };

  return {
    /** 平原以前：几顶帐篷，谁喊一声别人都答应 */
    camps({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [310, 120, 15], hills: ['#8a7090', '#6f6078'] });
      lens(v, 0.65, () => { ridge(212, 12, '#8f8a62', 0.012, 2); for (const [x, k] of [[-80, 0.5], [60, 0.45], [230, 0.5], [390, 0.45], [520, 0.5]]) tent(x, 212, k, 0, '#5a4650', '#453640'); });
      lens(v, 1, () => {
        flat(224, '#a99a66'); tent(20, 232, 1.05); tent(400, 232, 1.1); tent(-230, 236, 1.1); tent(640, 236, 1.1);
        for (const [x, y, f, q] of [[176, 246, 1, 1], [214, 252, -1, 1], [238, 244, 1, 0], [-90, 246, 1, 1], [520, 248, -1, 1]]) sheep(x, y, 0.9, now, '#f2ead9', f, q);
        person('man', 112, 236, { h1: p.say > 0.5 ? [15, -84] : [22, -56], nod: -0.08 }); person('woman', 300, 236, { face: -1, h1: [20, -96 - 5 * Math.sin(now * 3)] }); person('child', 332, 238, { k: 0.62, face: -1, h1: [16, -92] });
        talk(130, 152, 282, 150, 0, now, p.say); 
      });
    },
    /** 赶着羊往东走，山退到后面，前面是一片平原 */
    trek({ s, now, p }) {
      const v = cam(p, now), o = p.open; sky('day', v, now, { hills: null, sun: [330, 60, 14] });
      lens(v, 0.3, () => { put(-260 * o, 0, 1, () => { ridge(196, 34 * (1 - o * 0.7), '#8f9ab0', 0.011, 1); }); }); lens(v, 0.5, () => { ridge(206, lerp(20, 3, o), '#a9ad82', 0.016, 3); fade(o, () => { box(-1500, 203, 3400, 9, '#6fb0c4'); for (let n = 0; n < 9; n++) palm(-90 + n * 74 + RN[n] * 30, 206, 0.32, now); }); });
      lens(v, 1, () => {
        flat(222, '#c2ae74'); for (let n = 0; n < 11; n++) bush(mod(n * 150 - now * 34, 1650) - 500, 228 + (n % 3) * 16, 0.6 + (n % 3) * 0.12, '#97a066');
        const W = now * 6; donkey(150, 238, 1, now, { load: 1, go: 1 }); person('elder', 330, 238, { step: W, h1: [18, -56] }); staff(348, 238 - 30, 62); person('man2', 270, 238, { step: W + 1 }); person('woman2', 222, 238, { step: W + 2, h1: [18, -50] }); person('child', 196, 240, { k: 0.62, step: W * 1.3 });
        for (let n = 0; n < 8; n++) sheep(96 - n * 25 - (n % 2) * 8, 244 + (n % 3) * 7 - Math.abs(Math.sin(now * 5 + n)) * 1.6, 0.92, now, n % 4 === 2 ? '#8a6f5a' : '#f2ead9'); person('man', -120, 242, { step: W + 0.6, h1: [22, -62] }); staff(-98, 214, 60, 1);
      });
    },
    /** 从河边到新墙一长条：挖泥、装框、窑、砌 */
    works({ now, p, B }) {
      const m = B.p.m, v = cam(p, now); sky('day', v, now, { hills: null, sun: [60, 50, 13] }); lens(v, 0.5, () => { ridge(208, 4, '#b7b688', 0.014, 2); for (let n = 0; n < 12; n++) palm(-120 + n * 96 + RN[n] * 34, 210, 0.36, now); });
      lens(v, 1, () => {
        flat(222, '#c4a468'); poly([[-1500, 226], [-70, 226], [-20, 236], [-60, 262], [-10, 300], [-60, 700], [-1500, 700]], '#4f97b0'); for (let n = 0; n < 8; n++) limb([[-300 + n * 30, 240 + (n % 3) * 14], [-280 + n * 30, 240 + (n % 3) * 14]], '#8cc4d2', 2); poly([[-60, 228], [40, 232], [70, 250], [20, 274], [-50, 280], [-20, 250]], '#7a5238');
        // 河边：找不到石头，只有泥
        if (m === 0) { person('layer', 14, 240, { sit: 0.7, seat: 24, lean: 0.75, nod: 0.25, h1: [34, -8], h2: [28, -6] }); oval(52, 236, 11, 6, '#6b452e'); person('passer', 104, 238, { face: -1, h1: [24, -62], h2: [21, -58], nod: 0.3 }); oval(80, 176, 7, 4.4, '#6b452e'); for (let n = 0; n < 2; n++) { const u = mod(now * 0.7 + n / 2, 1); oval(79 + n * 3, 180 + u * u * 54, 1.8, 2.6, '#6b452e'); } }
        else if (m === 1) { person('layer', 84, 240, { h1: [22, -102], h2: [-16, -58], nod: -0.1 }); talk(98, 152, 160, 140, 0, now); person('passer', 156, 240, { face: -1, h1: [22, -64] }); person('woman2', 10, 240, { h1: [20, -50] }); person('man', -34, 240, {}); person('child', 126, 244, { k: 0.6, face: -1 }); }
        else { person('man2', 30, 240, { sit: 0.7, seat: 24, lean: 0.7, nod: 0.2, h1: [32, -10], h2: [28, -8] }); }
        // 装框、晾着的砖
        for (let r = 0; r < 2; r++) for (let n = 0; n < 5; n++) box(176 + n * 21 + r * 9, 250 + r * 11, 17, 7, '#9a7048', 1.5);
        const t = Math.sin(now * 2.6); person('passer', m === 1 || m === 0 ? 900 : 236, 238, { sit: 0.75, seat: 22, lean: 0.62 + t * 0.08, h1: [34, -14 - t * 3], h2: [29, -13 - t * 3], nod: 0.2 }); limb([[254, 236], [296, 236]], '#8a5a34', 9); limb([[258, 233], [292, 233]], '#7a5238', 4);
        // 窑
        glow(392, 206, 90, 0.7, '255,150,70'); poly([[340, 236], [346, 186], [366, 160], [418, 160], [438, 186], [444, 236]], '#a86a42'); poly([[404, 236], [408, 160], [418, 160], [438, 186], [444, 236]], '#8c5434'); g.beginPath(); g.arc(388, 214, 21, Math.PI, TAU); g.lineTo(409, 236); g.lineTo(367, 236); g.closePath(); g.fillStyle = '#3a1a16'; g.fill(); S.blaze(388, 236, 32, 27, now); for (let n = 0; n < 7; n++) { const u = mod(now * 0.12 + n / 7, 1); oval(392 + Math.sin(u * 5 + n) * 9 + u * 40, 152 - u * 150, 7 + u * 16, 6 + u * 11, `rgba(230,220,205,${0.32 * (1 - u)})`); }
        if (m === 3) { glow(376, 234, 44, 0.8, '255,190,110'); brick(370, 239, 0, '#e0824a'); person('layer', 330, 240, { sit: 0.7, seat: 24, lean: 0.62, h1: [36, -13 - 5 * Math.max(0, Math.sin(now * 5))], h2: [30, -24], nod: 0.15 }); } else person('layer', m === 2 ? 484 : 900, 238, { face: -1, h1: [34, -30], h2: [30, -27], lean: 0.42, nod: 0.1 });
        if (m === 2) brick(448, 206, 0, '#e09058');
        for (let r = 0; r < 4; r++) for (let n = 0; n < 4 - (r > 2 ? 1 : 0); n++) brick(528 + n * 27 + r * 4, 232 - r * 11);
        // 新墙和沥青
        bricks(664, 1700, 192, 236); bricks(690, 1700, 170, 192); person('layer', 634, 238, { h1: [34, -52], h2: [28, -46], lean: 0.22 }); brick(671, 186.5); limb([[664, 192], [690, 192]], '#1d1720', 3); person('passer', 582, 240, { h1: [30, -44], h2: [26, -42] }); pail(616, 194); { const u = mod(now * 0.6, 1); oval(666, 192 + u * 14, 1.8, 2.6, '#1d1720'); }
      });
    },
    /** 城和塔的远景 */
    tower({ s, now, p, B }) {
      const e = B.p.empty, v = cam(p, now); sky(e ? 'dusk' : 'day', v, now, { hills: null, sun: e ? [70, 178, 20] : [330, 40, 14] }); lens(v, 0.4, () => ridge(212, 5, e ? '#6d4e62' : '#b2b48c', 0.012, 2));
      lens(v, 0.75, () => { box(-1500, 212, 3400, 7, e ? '#8a6f86' : '#6fb0c4'); });
      lens(v, 1, () => {
        flat(222, e ? '#8f6a56' : '#c9ab70'); for (let n = 0; n < 14; n++) bush(-900 + n * 170 + RN[n] * 60, 236 + (n % 3) * 26, 0.6, e ? '#6f6a50' : '#97a066');
        if (e) ziggurat(200, 232, 1, 0.965, now, 0, '#8f5442', '#6f3d34'); else ziggurat(200, 232, 1, p.h, now);
        for (let n = 0; n < 7; n++) { const x = n < 4 ? -86 + n * 44 - (n % 2) * 6 : 340 + (n - 4) * 48; mudhouse(x, 238 + (n % 2) * 6, 0.62 + (n % 3) * 0.06); }
        mudhouse(74, 246, 1); mudhouse(296, 250, 0.9); if (!e) { for (let n = 0; n < 9; n++) tiny(-60 + mod(n * 61 + now * (n % 2 ? 9 : -9), 520), 258 + (n % 3) * 7, 1.35, TC[n % 5], now, 1); if (p.call > 0.02) { fade(p.call, () => { person('layer', 76, 188, { k: 0.52, h1: [15, -122], nod: -0.25 }); }); talk(84, 142, 150, 120, 0, now, p.call * (1 - p.h * 4 > 0 ? 1 : 0)); person('woman', 118, 256, { k: 0.52, face: -1, nod: -0.25 }); person('passer', 36, 256, { k: 0.52, nod: -0.25 }); } }
        if (e) for (let n = 0; n < 9; n++) { const u = mod(now * 0.07 + n / 9, 1); limb([[-200 + u * 800, 246 - n * 26 + Math.sin(u * 8 + n) * 8], [-150 + u * 800, 243 - n * 26 + Math.sin(u * 8 + n + 0.5) * 8]], `rgba(240,210,180,${0.3 * Math.sin(Math.PI * u)})`, 2); }
        above(200, lerp(120, 210, cl((p.cy - 60) / 110)), p.light, now); 
      });
      if (p.h > 0.8 && !e) lens(v, 1.05, () => { for (const [x, y, w] of [[90, -26, 60], [318, 4, 54], [-120, 10, 70], [520, -40, 80]]) { const q = x + Math.sin(now * 0.12 + x) * 16; oval(q, y, w, 9, 'rgba(255,252,240,.72)'); oval(q + 16, y - 7, w * 0.55, 9, 'rgba(255,252,240,.66)'); } });
    },
    /** 墙上一个砌，墙下一个递 */
    wall({ s, now, p, B }) {
      const m = B.p.m, v = cam(p, now); sky(m === 6 ? 'dusk' : m >= 2 && m < 6 ? 'dawn' : 'day', v, now, { hills: null, sun: m === 6 ? [120, 150, 16] : [70, 60, 13] }); lens(v, 0.4, () => ridge(214, 6, m === 6 ? '#7a566a' : '#b2b48c', 0.013, 1)); lens(v, 0.6, () => { for (let n = 0; n < 12; n++) mudhouse(-260 + n * 66 + RN[n] * 20, 224, 0.5 + RN[n + 9] * 0.2); });
      lens(v, 1, () => {
        const dk = m === 6; flat(230, dk ? '#94705a' : '#c9ab70'); const c = dk ? '#94583f' : BR, d = dk ? '#74412e' : BD;
        bricks(-900, -4, 148, 240, c, d); bricks(236, 344, 171, 240, c, d); bricks(344, 1700, 105, 240, c, d);
        if (dk) { bricks(236, 262, 160, 171, c, d); bricks(288, 344, 160, 171, c, d); limb([[263, 171], [287, 171]], '#1d1720', 3); }
        for (const x of [222, 208]) limb([[x + (x === 222 ? 6 : 4), 240], [x + 12, 158]], '#8a5a34', 3); for (let n = 0; n < 6; n++) limb([[213 + n * 1.4, 230 - n * 12], [228 + n, 230 - n * 12]], '#8a5a34', 2.4);
        for (let r = 0; r < 3; r++) for (let n = 0; n < 3 - r; n++) brick(84 + n * 27 + r * 13, 235 - r * 11, 0, dk ? '#a86a4a' : BL);
        if (dk) { for (let n = 0; n < 10; n++) { const u = mod(now * 0.12 + n / 10, 1); limb([[100 + u * 340, 110 + n * 12 + Math.sin(u * 7 + n) * 6], [128 + u * 340, 108 + n * 12 + Math.sin(u * 7 + n + 0.5) * 6]], `rgba(250,220,190,${0.35 * Math.sin(Math.PI * u)})`, 1.8); } oval(150, 236, 13, 4, '#7a5a44'); return; }
        // 两边别的人
        const k = m === 4 ? 1 : 0, j = Math.sin(now * 3) * 5; person('man', -52, 148, { h1: k ? [20, -96 + j] : [30, -26], lean: k ? 0 : 0.5, h2: k ? [14, -90 - j] : [26, -24] }); person('man2', 38, 238, { face: -1, h1: k ? [22, -92 - j] : [20, -84], h2: k ? [-10, -60] : [14, -80] }); person('brother2', 424, 105, { face: k ? -1 : 1, lean: k ? 0 : 0.5, h1: k ? [22, -88 + j] : [32, -26], h2: k ? [12, -96 - j] : [26, -24] }); person('sailor2', 492, 105, { face: -1, h1: k ? [18, -98 - j] : [26, -50], h2: k ? [30, -70] : [22, -46] }); if (!k) brick(464, 58);
        if (k) { talk(-34, 62, 30, 40, 3, now); talk(24, 150, -10, 176, 4, now); talk(408, 20, 350, -10, 1, now); talk(474, 20, 440, -20, 2, now + 1); }
        if (m === 0) {
          const t = mod(now, 3.4), up = ramp(t, 0.2, 1), hand = ramp(t, 1, 1.8), lay = ramp(t, 2, 2.8), pot = Math.floor(now / 3.4) % 3 === 2, back = ramp(t, 3, 3.4);
          person('passer', 176, 238, { lean: lerp(0.22, -0.04, up), h1: [lerp(20, 28, up), lerp(-46, -92, up * (1 - lay))], h2: [lerp(16, 23, up), lerp(-42, -88, up * (1 - lay))], nod: lerp(0.15, -0.35, up) });
          const lx = lerp(214, 248, hand), ly = lerp(lerp(188, 142, up), 146, hand) + lay * 17; if (pot) pail(lx, ly - 4 - lay * 2); else brick(lx - (1 - up) * 8, ly);
          person('layer', 286, 171, { face: -1, lean: lerp(0.35, 0.86, hand * (1 - back)), nod: 0.2, h1: [38, lerp(-40, lerp(-26, -10, lay), hand * (1 - back))], h2: [33, lerp(-38, lerp(-24, -9, lay), hand * (1 - back))] });
        } else if (m === 1) { const w = Math.sin(now * 2.2); person('passer', 176, 238, { h1: [28, -90 + w * 2], h2: [23, -88 + w * 2], nod: -0.35, lean: -0.03 }); brick(207, 144 + w * 2); person('layer', 286, 171, { face: -1, lean: 0.68, nod: 0.2, h1: [36, -34 - w * 2], h2: [30, -32] }); talk(262, 116, 236, 124, 0, now, 0.8); }
        else if (m === 2) { person('passer', 176, 238, { nod: -0.35 }); person('layer', 286, 171, { face: -1, lean: 0.4, nod: 0.12, h1: [28, -70 + Math.sin(now * 3) * 2], h2: [34, -30] }); talk(254, 100, 200, 134, 1, now); pail(318, 161); }
        else if (m === 3) { const u = ramp(s, 0.6, 2), first = p.z > 1.8; person('passer', 176, 238, { h1: [28, lerp(-56, -88, first ? 1 : u)], h2: [23, lerp(-52, -82, first ? 1 : u)], nod: -0.32 }); jar(209, lerp(192, 166, first ? 1 : u), 0.82, '#c98a5a'); person('layer', 286, 171, { face: -1, lean: first ? -0.12 : 0.34, nod: first ? lerp(-0.3, 0.12, ramp(s, 2.4, 3.6)) : 0.1, h1: first ? [14, -52] : [32, -62], h2: first ? [-8, -44] : null }); if (!first) talk(256, 98, 204, 132, 1, now); pail(318, 161); }
        else if (m === 4) { person('passer', 176, 238, { nod: -0.2, h1: [30, -66 + j], h2: [24, -80 - j] }); person('layer', 286, 171, { face: -1, lean: 0.42, nod: 0.12, h1: [36, -48 - j], h2: [16, -84] }); talk(194, 148, 244, 108, 2, now); talk(252, 98, 204, 128, 1, now + 0.7); }
        else if (m === 5) { const near = p.z > 2.3, w = Math.sin(now * 2.4); person('passer', 160, 239, { nod: near ? 0.08 + w * 0.12 : 0.12, lean: 0.02, h1: near ? [16, -46] : null }); person('layer', 230, 239, { face: -1, h1: [29, -76 + w], h2: [24, -73 + w], lean: 0.05 }); brick(197, 162 + w); }
        above(290, 180, p.light, now);
      });
    },
    /** 塔顶，傍晚：两个人坐在最高的一层砖上，城在底下 */
    top({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { hills: null, sun: [96, 150, 20] }); lens(v, 0.25, () => { ridge(218, 8, '#7a566a', 0.01, 1); box(-1500, 232, 3400, 900, '#8d6660'); poly([[-900, 246], [120, 240], [330, 262], [1300, 250], [1300, 262], [320, 276], [120, 252], [-900, 258]], '#b58a94'); });
      lens(v, 0.45, () => { for (let n = 0; n < 30; n++) { const x = -190 + (n % 10) * 46 + RN[n] * 16, y = 258 + Math.floor(n / 10) * 15; box(x, y, 13, 9, n % 3 ? '#c08058' : '#a5684a'); box(x - 1, y - 2, 15, 3, '#7f4a38'); if (n % 3 === 0) box(x + 4, y + 3, 3, 5, '#ffcf82'); } });
      lens(v, 1, () => {
        bricks(128, 1700, 222, 900); bricks(300, 1700, 189, 222); limb([[128, 222], [300, 222]], '#e0a070', 2);
        const w = Math.sin(now * 1.2) * 1.4; person('layer', 172, 223, { sit: 1, seat: 5, h1: [25, -42 + w], nod: -0.03 }); person('passer', 262, 223, { face: -1, sit: 1, seat: 5, h1: [27, -42 - w], nod: 0.05 }); oval(200, 180 + w, 8, 4, '#e6bd78', -0.1); oval(232, 180 - w, 8, 4, '#e6bd78', 0.1); jar(286, 222, 0.66); brick(320, 183);
      });
      lens(v, 1.1, () => { for (let n = 0; n < 4; n++) { const x = mod(n * 190 + now * 13, 900) - 260, y = 70 + n * 17, f = Math.sin(now * 7 + n) * 4; limb([[x - 8, y - f], [x, y], [x + 8, y - f]], '#3a2440', 2); } });
    },
    /** 各走各的：左一队，右一队，塔留在中间 */
    part({ s, now, p, B }) {
      const q = B.p, v = cam(p, now), d = p.d, go = Math.abs(d - q.d) > 0.01, w = q.wave || (q.d === 1 && !go); sky('day', v, now, { hills: ['#b9b7a6', '#a3a684'], sun: [60, 56, 13] }); lens(v, 0.5, () => { ziggurat(200, 214, 0.42, 0.965, now, 0); for (let n = 0; n < 8; n++) mudhouse(60 + n * 40, 216, 0.36); });
      lens(v, 1, () => {
        flat(220, '#c9ab70'); poly([[176, 222], [224, 222], [260, 250], [900, 262], [1700, 262], [1700, 282], [880, 282], [210, 262], [-480, 282], [-1300, 282], [-1300, 262], [-500, 262], [140, 250]], '#e6cf98'); for (const [x, y, k] of [[200, 284, 1.1], [30, 226, 0.6], [372, 228, 0.6], [-190, 292, 1], [590, 294, 1]]) bush(x, y, k, '#97a066');
        const L = lerp(150, 98, cl(d)) - 150 * cl(d - 1), R = lerp(250, 302, cl(d)) + 150 * cl(d - 1), W = go ? now * 6 : null, wv = Math.sin(now * 5) * 0.5;
        const wave = [22 + wv * 12, -106];
        // 每队走在前面的人
        const gap = 1 + d * 0.7; person('woman2', L - 46 * gap, 256, { face: -1, step: W, h1: [18, -48] }); person('child', L - 72 * gap, 258, { k: 0.62, face: -1, step: W }); donkey(L - 120 * gap, 258, 1, now, { face: -1, load: 1, go }); person('elder', L - 176 * gap, 256, { face: -1, step: W, h1: [20, -58] }); staff(L - 176 * gap - 20, 230, 60);
        person('man', R + 46 * gap, 256, { step: W }); person('woman', R + 78 * gap, 256, { step: W, h1: [18, -48] }); donkey(R + 128 * gap, 258, 1, now, { load: 1, go }); for (let n = 0; n < 4; n++) sheep(R + (166 + n * 24) * gap, 260 + (n % 2) * 6, 0.9, now);
        if (d > 1) for (let n = 0; n < 6; n++) { const f = n % 2 ? 1 : -1, x = 200 + f * (30 + n * 22) * d; put(x, 234 - n * 1.5, 0.4, () => { person(['brother', 'woman', 'man2', 'elder', 'brother2', 'woman2'][n], 0, 0, { face: f, step: now * 6 + n }); person('child', -f * 30, 0, { k: 0.6, face: f, step: now * 7 }); }); }
        const pack = q.d === 0; person('layer', L, 258, { face: pack ? 1 : w ? 1 : -1, step: W, h1: pack ? [30, -20] : w ? wave : null, lean: pack ? 0.5 : 0 }); person('passer', R, 258, { face: pack ? -1 : w ? -1 : 1, step: W, h1: pack ? [30, -22] : w ? wave : null, lean: pack ? 0.5 : 0 });
        if (pack) for (const x of [L + 38, R - 38]) { oval(x, 246, 15, 12, '#a8743f'); limb([[x - 9, 238], [x + 9, 254]], '#6b4a30', 2); } else for (const [x, f] of [[L, w ? 1 : -1], [R, w ? -1 : 1]]) { oval(x - f * 13, 206, 9, 12, '#a8743f'); limb([[x + f * 6, 180], [x - f * 12, 196]], '#6b4a30', 2.4); }
      });
    },
    /** 十代人：夜里一顶顶帐篷，火一堆接一堆亮起来 */
    names({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [320, 40, 12], hills: ['#2b2f5e', '#232650'] });
      lens(v, 1, () => {
        flat(228, '#37304a'); const M = ['elder', 'man', 'man2', 'brother', 'elder', 'brother2', 'man', 'noah', 'terah'];
        for (let n = 0; n < 9; n++) { const x = n * 160; if (Math.abs(x - p.cx) > 560 / p.z) continue; const on = cl((p.lit - n) * 1.6), dim = on * lerp(1, 0.4, cl((p.lit - n - 1.2) * 0.7)); tent(x - 26, 232, 0.72, 0, '#41344a', '#302740'); fade(0.45 + 0.55 * on, () => { person(M[n], x + 32, 236, { k: 0.86, h1: [26, -50], nod: 0.1 }); person('child', x + 74, 238, { k: 0.5, face: -1, h1: [18, -66] }); }); if (on > 0.02) S.blaze(x + 100, 240, 20 * on, 24 * dim, now + n, on); }
      });
    },
    /** 吾珥，城里的夜 */
    ur({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { hills: null, sun: [70, 30, 12] }); lens(v, 0.5, () => { put(270, 206, 1, () => { for (let i = 0; i < 3; i++) { const w = 120 - i * 34; poly([[-w, -i * 40], [-w + 9, -i * 40 - 40], [w - 9, -i * 40 - 40], [w, -i * 40]], ['#5a3f56', '#664860', '#72506a'][i]); } poly([[-10, 0], [10, 0], [6, -80], [-6, -80]], '#8a6674'); box(-15, -136, 30, 17, '#8a6674'); box(-4, -132, 8, 13, '#ffcf82'); glow(0, -124, 44, 0.6); }); box(-1500, 204, 3400, 40, '#3f3148'); });
      lens(v, 0.75, () => { for (let n = 0; n < 24; n++) { const h = 30 + RN[n] * 34, x = -330 + n * 42; box(x, 222 - h, 40, h + 16, n % 2 ? '#6e4c50' : '#7d5753'); if (n % 3) { box(x + 14, 222 - h + 10, 7, 9, '#ffcf82'); } } });
      lens(v, 1, () => { flat(232, '#4a3a4a'); for (let n = 0; n < 15; n++) { const x = -420 + n * 82 + (n % 2) * 10; house(x, 240 + (n % 2) * 5, 1.05 + RN[n + 4] * 0.35, n % 3 !== 1 ? 1 : 0, '#8f6354', '#744c44'); } poly([[-1500, 262], [1900, 262], [1900, 900], [-1500, 900]], '#2c3a62'); for (let n = 0; n < 16; n++) { const x = -260 + n * 56; limb([[x, 272 + (n % 3) * 9], [x + 16, 272 + (n % 3) * 9]], 'rgba(255,207,130,.45)', 2.4); } palm(6, 262, 1, now); palm(420, 262, 1.15, now); for (let n = 0; n < 5; n++) tiny(mod(n * 97 + now * 8, 560) - 60, 260, 1.7, TC[n], now, 1); });
    },
    /** 吾珥的院子 */
    yard({ s, now, p, B }) {
      const m = B.p.m, night = m === 2, v = cam(p, now); sky(night ? 'night' : m === 3 ? 'dusk' : 'day', v, now, { hills: null, sun: m === 3 ? [70, 150, 16] : [70, 40, 12] });
      const wc = night ? '#6b4a4c' : '#c98a5a', wd = night ? '#573a40' : '#a86a42'; lens(v, 0.65, () => { for (let n = 0; n < 16; n++) { const h = 50 + RN[n + 3] * 40; box(-420 + n * 68, 222 - h, 69, h + 20, n % 2 ? wc : wd); box(-396 + n * 68, 234 - h, 9, 11, night && n % 3 === 0 ? '#ffcf82' : '#5a3a30'); } });
      lens(v, 1, () => {
        flat(228, night ? '#4d3a46' : '#d2ae7c'); box(250, 96, 1500, 136, wc); box(246, 90, 1504, 9, wd); box(300, 156, 38, 76, night ? '#2a1c26' : '#4a352c', 3); box(296, 150, 46, 7, wd); box(392, 126, 22, 24, '#4a352c', 2); box(-1500, 186, 1460, 46, wd); box(-1500, 182, 1462, 6, wc);
        palm(-4, 232, 1.25, now); 
        if (m === 0) { person('nahor', 118, 236, { h1: [22, -46] }); person('terah', 238, 236, { face: -1, h1: [28, -52] }); staff(210, 238 - 36, 74); limb([[210, 238], [210, 200]], '#8a5a34', 3); person('haranman', 70, 236, {}); person('abram', 172, 238, { h1: [18, -44], nod: 0.04 }); }
        if (m === 1) { const c = now * 0.9, x = 172 + Math.sin(c) * 62, f = Math.cos(c) >= 0 ? 1 : -1, b = Math.abs(Math.cos(now * 7)) * 1.6; person('haranman', 292, 236, { face: -1, h1: [16, -50], h2: [10, -46] }); person('lotboy', x - f * 7, 149 - b, { k: 0.64, face: f, sit: 1, seat: 6, h1: [16, -78 + Math.sin(now * 6) * 4], h2: [-14, -80 - Math.sin(now * 6) * 4] }); person('abram', x, 238, { face: f, step: now * 7, h1: [15, -72], h2: [10, -70] }); }
        if (m === 2) { sandals(311, 235); person('terah', 268, 238, { sit: 1, seat: 15, nod: 0.45, lean: 0.16, breath: Math.sin(now) * 0.4 }); box(250, 224, 32, 14, '#5a3f44', 2); person('lotboy', 236, 240, { k: 0.66, sit: 1, seat: 12, lean: 0.34, nod: 0.34 }); limb([[350, 238], [350, 224]], '#6b4a30', 4); S.oil(350, 223, 1, now, 0.55 + 0.1 * Math.sin(now)); }
        if (m === 3) { for (let n = 0; n < 9; n++) { const x = 20 + n * 30, y = 118 + Math.sin((n / 8) * Math.PI) * 16; oval(x, y, 3.4, 4.6, '#ffdc96'); glow(x, y, 15, 0.5); } limb([[8, 116], [80, 128], [140, 134], [200, 128], [262, 116]], '#7a5238', 1.4); person('abram', 172, 238, { h1: [22, -48] }); person('sarai', 216, 238, { face: -1, h1: [22, -48] }); person('nahor', 72, 238, { h1: [22, -48] }); person('milcah', 116, 238, { face: -1, h1: [22, -48] }); person('terah', 288, 238, { face: -1, h1: [24, -56] }); person('lotboy', 262, 240, { k: 0.68, face: -1 }); }
        if (m === 4 || m === 5) {
          box(150, 180, 24, 58, '#b5764a'); box(146, 174, 32, 8, '#e0aa78');
          const line = (x0, x1) => { for (const x of [x0, x1]) limb([[x, 236], [x, 146]], '#8a5a34', 3.4); if (m === 4 || x0 < 100) limb([[x0, 150], [(x0 + x1) / 2, 156], [x1, 150]], '#e8dcc0', 1.8); }; line(22, 136); [['#e0b060', 38], ['#c9566a', 64], ['#5f8fae', 90], ['#e6d8ba', 114]].forEach(([c, x], n) => put(x, 154 + (n === 1 || n === 2 ? 2 : 0), 1, () => { poly([[-9, 0], [9, 0], [14, 7], [9, 11], [8, 26], [-8, 26], [-9, 11], [-14, 7]], c); }, Math.sin(now * 1.6 + n) * 0.09));
          person('woman2', 92, 238, { face: -1, h1: [18, -70], h2: [12, -66] }); person('child', 50, 240, { k: 0.52, step: now * 5, h1: [18, -70] });
          line(204, 372); if (m === 4) { person('sarai', 254, 238, { face: -1, nod: 0.08, h1: [18, -50], h2: [14, -48] }); } else { const u = ramp(s, 1.6, 3); person('sarai', 296, 238, { face: 1, nod: 0.35, h1: [22, -52], h2: [18, -48] }); for (let n = 0; n < 4; n++) oval(320, 184 + n * 2, 8, 3.4, n % 2 ? '#e8dcc0' : '#cbbd9c'); person('lotboy', lerp(150, 194, u), 240, { k: 0.68, step: u < 0.98 && u > 0 ? now * 8 : null, h1: [lerp(16, 24, u), -58] }); person('abram', 232, 238, { face: 1, nod: 0.12, h2: [lerp(-5, -17, u), -40] }); }
        }
      });
    },
    /** 沿着大河走 */
    road({ now, p }) {
      const v = cam(p, now), W = now * 6; sky('dawn', v, now, { sun: [300, 140, 16], hills: ['#9a7f96', '#8a7a80'] }); lens(v, 0.6, () => { box(-1600, 206, 3600, 30, '#7fb2c0'); for (let n = 0; n < 16; n++) limb([[mod(n * 90 - now * 12, 1440) - 480, 212 + (n % 3) * 5], [mod(n * 90 - now * 12, 1440) - 452, 212 + (n % 3) * 5]], '#d8e6dc', 1.8); for (let n = 0; n < 9; n++) palm(mod(n * 170 - now * 12, 1530) - 560, 208, 0.42 + (n % 3) * 0.06, now); });
      lens(v, 1, () => {
        flat(224, '#c2a66c'); poly([[-1500, 236], [1900, 236], [1900, 256], [-1500, 256]], '#e0c992'); for (let n = 0; n < 12; n++) { const x = mod(n * 140 - now * 36, 1680) - 520; for (let j = 0; j < 5; j++) limb([[x + j * 5, 226], [x + j * 5 + Math.sin(now + n + j) * 3, 206 - (j % 3) * 6]], '#7f9a58', 2.2); bush(x + 60, 276 + (n % 2) * 12, 0.8, '#97a066'); }
        donkey(62, 248, 1, now, { load: 1, go: 1 }); donkey(-6, 250, 0.95, now + 1, { load: 1, go: 1 }); for (let n = 0; n < 6; n++) sheep(-60 - n * 26, 252 + (n % 2) * 6 - Math.abs(Math.sin(now * 5 + n)) * 1.4, 0.9, now);
        person('lotboy', 128, 248, { k: 0.78, step: W * 1.15 }); person('sarai', 178, 248, { step: W + 1.4, h1: [18, -48] }); person('abram', 230, 248, { step: W + 0.7 }); person('terah', 298, 248, { step: W, lean: 0.08, h1: [24, -56] }); limb([[322, 248], [322, 172]], '#8a5a34', 3);
      });
    },
    /** 哈兰：圆顶的泥屋；停下来，住下，那条没走完的路 */
    haran({ s, now, p, B }) {
      const m = B.p.m, v = cam(p, now); sky(m === 2 ? 'dusk' : m === 3 ? 'dawn' : 'day', v, now, { sun: m === 2 ? [80, 150, 18] : [320, 96, 14], hills: m === 3 ? ['#a08aa4', '#8a7f86'] : ['#a9a78e', '#97946e'] });
      lens(v, 0.7, () => { const o = m === 3 ? -330 : 60; for (let n = 0; n < 9; n++) hive(o + n * 46 + RN[n] * 12, 222, 0.52 + RN[n + 5] * 0.16, m === 2 && n % 2 ? 1 : 0); });
      lens(v, 1, () => {
        flat(226, '#c9a870');
        if (m === 0) { hive(330, 238, 1.35); hive(436, 240, 1.2); hive(-160, 240, 1.2); const u = s > 1 || p.z > 1.2; donkey(130, 244, 1.05, now, { load: 1 }); donkey(56, 246, 1, now, { load: 1 }); person('terah', 184, 244, { face: -1, h1: [32, -44], h2: [28, -40], lean: 0.2 }); person('abram', 236, 246, { h1: u ? [28, -34] : null, h2: u ? [24, -32] : null, lean: 0.2 }); oval(268, 214, 15, 11, '#a8743f'); limb([[258, 206], [278, 220]], '#6b4a30', 2); person('sarai', -6, 246, { h1: [18, -48] }); person('lotboy', 284, 262, { k: 0.76, face: -1, nod: 0.1 }); }
        if (m === 1 || m === 2) {
          hive(300, 238, 1.7); box(372, 168, 1300, 72, '#b98f5e'); box(368, 163, 1304, 8, '#cda472'); roll(386, 242, 0.13, 0.95);
          if (m === 1) { for (let n = 0; n < 12; n++) { const u = mod(now * 0.05 + RN[n], 1); oval(340 + RN[n + 14] * 90, 160 + u * 74, 1.3, 1.3, `rgba(255,240,210,${0.8 * Math.sin(Math.PI * u)})`); } limb([[378, 164], [390, 163], [395, 170]], 'rgba(238,226,200,.9)', 4); for (const [x, f] of [[150, 1], [184, -1], [222, 1]]) sheep(x, 246, 1, now, '#f2ead9', f, 1); person('terah', 262, 246, { sit: 1, seat: 14, nod: 0.12 }); box(246, 234, 30, 13, '#8a6f4e', 2); }
          else { box(330, 230, 32, 13, '#8a6f4e', 2); limb([[352, 244], [366, 168]], '#8a5a34', 3.4); person('abraham', 206, 246, { nod: 0.42, h1: [14, -42], h2: [10, -40] }); person('sarah', 166, 246, { nod: 0.36, h1: [18, -44] }); person('lot', 128, 246, { nod: 0.4, k: 0.98 }); }
        }
        if (m === 3) {
          box(-1500, 150, 1560, 92, '#b98f5e'); box(-1500, 144, 1564, 8, '#cda472'); box(24, 118, 22, 124, '#a57c4e'); box(98, 118, 22, 124, '#a57c4e'); box(18, 110, 108, 12, '#cda472'); box(46, 128, 52, 112, '#6b4a3a');
          poly([[46, 240], [98, 240], [210, 250], [400, 246], [560, 232], [760, 226], [560, 238], [420, 264], [220, 276], [60, 262]], '#ecd6a0'); for (const [x, y, k] of [[340, 226, 0.5], [470, 262, 0.8], [600, 240, 0.6], [150, 284, 0.9]]) bush(x, y, k, '#97a066');
          person('abraham', 212, 256, { h1: [23, -56], nod: p.light > 0.4 ? -0.22 : 0 }); limb([[235, 256], [235, 178]], '#8a5a34', 3); above(216, 240, p.light, now);
        }
      });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
