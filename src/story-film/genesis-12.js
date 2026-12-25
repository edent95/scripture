// 《创世记》第 12 章，「讲成故事」的写法：亚伯兰听见一句「离开」就走了；到了埃及他怕死，把妻子说成妹妹，差一点失去她。
// 人物长相与布景在 bible-stage.js。p 里的 cx、cy、z 是镜头；m 是这个布景里正在演哪一段（直接换，不慢慢变）。
import { TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { bibleStage } from './bible-stage.js';

const START = {
  field: { cx: 230, cy: 150, z: 1, light: 0, hand: 0, sun: 0, nod: 0 },
  yard: { cx: 240, cy: 168, z: 1.2, m: 0 },
  trail: { cx: 230, cy: 150, z: 1, m: 0 },
  oak: { cx: 200, cy: 130, z: 0.8, m: 0, light: 0, st: 0, fire: 0 },
  hill: { cx: 60, cy: 150, z: 1 },
  dry: { cx: 200, cy: 150, z: 1, m: 0 },
  nile: { cx: 120, cy: 140, z: 1, x: 60 },
  border: { cx: 200, cy: 140, z: 0.9, m: 0, fear: 0 },
  gate: { cx: 200, cy: 140, z: 1, x: 60 },
  court: { cx: 200, cy: 140, z: 0.9, m: 0, out: 0 },
  doors: { cx: 200, cy: 130, z: 1, go: 0 },
  camp: { cx: 160, cy: 150, z: 1, m: 0 },
  inside: { cx: 200, cy: 150, z: 1 },
  home: { cx: 260, cy: 150, z: 1, m: 0 },
  back: { cx: 160, cy: 150, z: 1 },
};
export const BEATS = chain(START, [
  ['亚伯兰在哈兰城外看羊', 'field', 7, { cx: 200, cy: 146, z: 1.15 }],
  ['对他说话了', 'field', 7, { light: 1, nod: -0.24, cx: 214, cy: 118, z: 0.95 }],
  ['你要离开你的本地', 'field', 7, { cx: 216, cy: 164, z: 2.1 }],
  ['这三样', 'field', 7, { light: 0.4, nod: 0, cx: 40, cy: 160, z: 1.25 }],
  ['去哪里呢', 'field', 7, { cx: 470, cy: 146, z: 1.05 }],
  ['他连一个孩子也没有', 'field', 7, { light: 0.6, hand: 0, nod: 0.4, cx: 224, cy: 172, z: 2.1 }],
  ['地上所有的宗族都要因你得福', 'field', 8, { light: 1, hand: 0, nod: -0.2, cx: 260, cy: 90, z: 0.55 }],
  ['他忘了去赶', 'field', 6, { light: 0, sun: 1, nod: 0, cx: 250, cy: 156, z: 1.25 }],
  ['他把墙角那卷帐篷拖出来', 'yard', 7, { cx: 250, cy: 172, z: 1.55 }],
  ['撒莱站了一会儿', 'yard', 7, { m: 1, cx: 200, cy: 170, z: 1.5 }],
  ['罗得也跟他一起去', 'trail', 6, { cx: 190, cy: 158, z: 1.5 }],
  ['驴驮着他们积攒的东西', 'trail', 7, { cx: -10, cy: 146, z: 0.95 }],
  ['走出很远', 'trail', 7, { m: 1, cx: 268, cy: 150, z: 1.8 }],
  ['示剑那里有一棵很大的橡树', 'oak', 8, { cx: 220, cy: 104, z: 0.68 }],
  ['可是山坡上有房子', 'oak', 7, { cx: 24, cy: 158, z: 1.7 }],
  ['看着别人家的烟', 'oak', 6, { cx: 196, cy: 168, z: 2.1 }],
  ['就在那棵树下，耶和华向他显现', 'oak', 8, { m: 1, light: 1, cx: 230, cy: 132, z: 1 }],
  ['亚伯兰去搬石头', 'oak', 7, { m: 2, light: 0, st: 1, cx: 280, cy: 184, z: 1.8 }],
  ['烟往上升', 'oak', 7, { m: 3, st: 1, fire: 1, cx: 170, cy: 116, z: 0.8 }],
  ['他没有在那里盖房子', 'hill', 8, { cx: 130, cy: 146, z: 1.2 }],
  ['帐篷支起来，又卷起来', 'hill', 8, { cx: 690, cy: 146, z: 0.9 }],
  ['越往南走，草越少', 'hill', 7, { cx: 1260, cy: 152, z: 1.15 }],
  ['罐底只有一点泥', 'dry', 7, { cx: 176, cy: 176, z: 1.8 }],
  ['说好要给他的地', 'dry', 7, { cx: 250, cy: 140, z: 0.85 }],
  ['往西南走是埃及', 'nile', 9, { x: 210, cx: 290, cy: 128, z: 0.8 }],
  ['埃及的城墙已经看得见了', 'border', 7, { cx: 210, cy: 144, z: 1.1 }],
  ['我知道你是个容貌美丽的女人', 'border', 6, { cx: 172, cy: 160, z: 1.95, m: 1 }],
  ['她听得出来', 'border', 6, { cx: 150, cy: 150, z: 2.9, m: 1 }],
  ['埃及人看见你，会说', 'border', 7, { fear: 1, m: 2, cx: 300, cy: 128, z: 1.25 }],
  ['请你说你是我的妹妹', 'border', 7, { fear: 0.5, m: 3, cx: 176, cy: 168, z: 2 }],
  ['撒莱把头巾往前拉了拉', 'border', 6, { fear: 0.2, m: 4, cx: 160, cy: 160, z: 1.6 }],
  ['他们进了城门', 'gate', 8, { x: 236, cx: 220, cy: 146, z: 1.15 }],
  ['法老的大臣们也看见了她', 'court', 7, { cx: 230, cy: 150, z: 1.15 }],
  ['来接她的人站在帐篷外面', 'camp', 7, { m: 0, cx: 196, cy: 160, z: 1.4 }],
  ['大门很高', 'doors', 8, { go: 1, cx: 200, cy: 120, z: 0.95 }],
  ['第二天，亚伯兰的帐篷前面', 'camp', 6, { m: 1, cx: 220, cy: 164, z: 1.35 }],
  ['然后是牛。然后是驴', 'camp', 9, { m: 2, cx: 330, cy: 150, z: 0.95 }],
  ['他从来没有这么富过', 'camp', 6, { m: 2, cx: 300, cy: 118, z: 0.62 }],
  ['夜里，他一个人坐在帐篷里', 'inside', 8, { cx: 200, cy: 166, z: 1.35 }],
  ['灾祸落在法老的宫里', 'doors', 7, { go: 2, cx: 200, cy: 110, z: 0.8 }],
  ['宫里的灯一盏一盏暗下去', 'court', 8, { m: 1, out: 1, cx: 200, cy: 130, z: 0.8 }],
  ['法老知道了', 'court', 6, { m: 2, out: 0, cx: 306, cy: 144, z: 1.6 }],
  ['你对我做的这是什么事', 'court', 7, { m: 3, cx: 236, cy: 148, z: 1.05 }],
  ['亚伯兰站在大殿中间', 'court', 6, { m: 3, cx: 142, cy: 164, z: 2.3 }],
  ['你为什么说', 'court', 6, { m: 4, cx: 300, cy: 146, z: 1.9 }],
  ['亚伯兰低着头', 'court', 6, { m: 3, cx: 200, cy: 90, z: 0.58 }],
  ['撒莱从柱子后面走了出来', 'court', 8, { m: 5, cx: 150, cy: 156, z: 1.35 }],
  ['这个人把妻子还给了他', 'court', 7, { m: 6, cx: 226, cy: 150, z: 1.16 }],
  ['法老派人送他们上路', 'home', 8, { cx: 80, cy: 126, z: 0.66 }],
  ['中间隔着一步路', 'home', 7, { cx: 306, cy: 164, z: 1.9 }],
  ['是他垒过石头的山', 'back', 7, { cx: 230, cy: 136, z: 0.95 }],
  ['他也有了自己的羊群', 'home', 8, { m: 1, cx: 60, cy: 158, z: 1.2 }],
]);

const sets = (K) => {
  const { g } = K;
  const S = bibleStage(K, {
    official: { skin: '#96603c', hair: '#17131a', top: null, edge: '#f0b451', cloth: '#f1ead8', shade: '#cfc6ae', sash: '#2f8f8a', gown: 1 }, official2: { skin: '#a0653f', hair: '#17131a', top: '#e6ddc4', edge: '#f0b451', cloth: '#e6ddc4', shade: '#c4ba9c', sash: '#b8433a', gown: 1 },
    guard: { skin: '#a26a44', hair: '#17131a', top: '#d8cdb0', edge: '#c9a26a', cloth: '#efe6cf', shade: '#cbbf9f', sash: '#2f6f8f' },
  });
  const { poly, limb, box, oval, glow, fade, put, wash, lens, person, oil, tree, cam, ridge, flat, sky, above, tent, palm, bush, rock, sheep, camel, donkey, well, jar, altar, staff, dust } = S;
  const mod = (x, m) => ((x % m) + m) % m;
  const hive = (x, y, k, lit = 0) => put(x, y, k, () => { const q = (w, h, c) => { g.beginPath(); g.moveTo(-w, 0); g.bezierCurveTo(-w * 0.94, -h * 0.55, -w * 0.4, -h * 0.92, 0, -h); g.bezierCurveTo(w * 0.4, -h * 0.92, w * 0.94, -h * 0.55, w, 0); g.closePath(); g.fillStyle = c; g.fill(); }; q(38, 86, '#cda472'); g.save(); g.beginPath(); g.rect(10, -90, 40, 92); g.clip(); q(38, 86, '#b08654'); g.restore(); box(-10, -32, 20, 32, lit ? '#ffcf82' : '#4a352c', 6); if (lit) glow(0, -16, 50, 0.45); oval(0, -66, 3, 3.6, '#4a352c'); });
  const roll = (x, y, rot = 0, k = 1) => put(x, y, k, () => { limb([[0, -9], [0, -76]], '#4a3a40', 20); limb([[5, -12], [5, -74]], '#352a32', 7); for (const u of [-22, -44, -64]) limb([[-10, u], [10, u + 2]], '#d8b98a', 3); limb([[-4, -84], [-4, -96]], '#b98d5a', 3.4); limb([[4, -84], [5, -92]], '#b98d5a', 3.4); }, rot);
  const ox = (x, y, k, now, { face = 1, go = 0, c = '#a8623c', d = '#84492c' } = {}) => put(x, y, k, () => { [[-24, d, 0], [17, d, 1.8], [-17, c, 3.1], [24, c, 4.6]].forEach(([u, q, o]) => { const w = go ? Math.sin(now * 5 + o) * 6 : 0; limb([[u, -28], [u + w * 0.4, -14], [u + w, -2]], q, 7); }); oval(0, -40, 35, 16, c); poly([[16, -52], [40, -58], [44, -44], [28, -30]], c); oval(44, -50, 10, 8.4, c); oval(52, -47, 5, 4.6, '#d9a888'); limb([[40, -57], [36, -68], [42, -73]], '#f0e4c8', 3); limb([[46, -57], [51, -68], [47, -73]], '#f0e4c8', 3); limb([[-34, -46], [-39, -22]], d, 3); }, 0, face);
  const hold = (x, y, h) => limb([[x, y], [x, y - h]], '#8a5a34', 3);
  const spear = (x, y) => { limb([[x, y], [x, y - 116]], '#8a5a34', 3); poly([[x - 4.5, y - 114], [x, y - 130], [x + 4.5, y - 114]], '#d9c9a0'); };
  const smoke = (x, y, now, h = 120, a = 0.3) => { for (let n = 0; n < 8; n++) { const u = mod(now * 0.1 + n / 8, 1); oval(x + Math.sin(u * 5 + n) * 7 + u * 20, y - u * h, 4 + u * 11, 4 + u * 8, `rgba(238,232,222,${a * (1 - u)})`); } };
  /** 埃及的柱子：莲花头，彩色的圈 */
  const pillar = (x, y, h, w = 17, dim = 0) => { box(x - w, y - h, w * 2, h, '#e0c08a'); box(x + w * 0.25, y - h, w * 0.75, h, '#c5a26c'); for (const [u, c] of [[0.13, '#2f8f8a'], [0.17, '#b8433a'], [0.21, '#e0a040']]) box(x - w, y - h + h * u, w * 2, h * 0.032, c); poly([[x - w, y - h + 8], [x - w * 1.7, y - h - 24], [x + w * 1.7, y - h - 24], [x + w, y - h + 8]], '#4f9a86'); for (const u of [-0.9, 0, 0.9]) limb([[x + u * w * 0.8, y - h + 6], [x + u * w * 1.4, y - h - 22]], '#e8d29a', 2); box(x - w * 1.7, y - h - 34, w * 3.4, 11, '#c5a26c'); box(x - w * 1.35, y - 9, w * 2.7, 9, '#b8935c'); if (dim) fade(dim, () => box(x - w * 1.75, y - h - 34, w * 3.5, h + 34, '#1a1430')); };
  const pylon = (x, y, k) => put(x, y, k, () => { for (const [a, b] of [[-118, -28], [28, 118]]) { poly([[a, 0], [a + 9, -150], [b - 9, -150], [b, 0]], '#dcb880'); poly([[b - 24, 0], [b - 27, -150], [b - 9, -150], [b, 0]], '#c09a62'); box(a + 5, -158, b - a - 10, 10, '#c9a068', 2); box(a + 14, -128, b - a - 28, 7, '#2f8f8a'); box(a + 14, -118, b - a - 28, 5, '#b8433a'); } box(-30, -112, 60, 14, '#c9a068'); box(-30, -98, 60, 98, '#4a3440'); });
  const pyramid = (x, y, w, h) => { poly([[x - w, y], [x, y - h], [x + w, y]], '#e2c088'); poly([[x + w * 0.2, y], [x, y - h], [x + w, y]], '#c39c66'); };

  /** 哈兰城外的门和那条路（和第 11 章结尾同一处） */
  const outside = () => { box(-1500, 150, 1560, 92, '#b98f5e'); box(-1500, 144, 1564, 8, '#cda472'); box(24, 118, 22, 124, '#a57c4e'); box(98, 118, 22, 124, '#a57c4e'); box(18, 110, 108, 12, '#cda472'); box(46, 128, 52, 112, '#6b4a3a'); poly([[46, 240], [98, 240], [210, 250], [400, 246], [560, 232], [760, 226], [560, 238], [420, 264], [220, 276], [60, 262]], '#ecd6a0'); };

  /** 大殿 */
  function hall(now, out, cx) {
    const D = out * 0.72; wash(['#5a3a34', '#8a5a44', '#b07a54']); box(-1600, 30, 3600, 196, '#a8744e'); box(-1600, 24, 3600, 10, '#2f8f8a'); box(-1600, 34, 3600, 6, '#e0a040'); for (let n = 0; n < 24; n++) { const x = -900 + n * 92; if (Math.abs(x - cx) < 700) { poly([[x, 62], [x + 44, 62], [x + 44, 128], [x, 128]], n % 2 ? '#935f40' : '#8a563a'); limb([[x + 22, 122], [x + 22, 92]], '#6f9a72', 3); oval(x + 22, 84, 9, 12, '#d9c08a'); oval(x + 13, 90, 5, 10, '#c9a86a', -0.5); oval(x + 31, 90, 5, 10, '#c9a86a', 0.5); } }
    flat(222, '#c49a68'); for (let n = 0; n < 24; n++) limb([[-900 + n * 92, 222], [-1300 + n * 126, 520]], '#ae8453', 2); limb([[-1600, 250], [2000, 250]], '#ae8453', 2); limb([[-1600, 292], [2000, 292]], '#ae8453', 2); fade(D, () => box(-1600, -900, 3600, 2200, '#120c26'));
  }
  const lampstand = (x, y, now, on) => { limb([[x, y], [x, y - 60]], '#b98a3e', 3); limb([[x - 9, y], [x + 9, y]], '#b98a3e', 4); oil(x, y - 60, 0.95, now, on); };

  return {
    /** 哈兰城外，天刚亮 */
    field({ now, p, B }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: null, hills: ['#a08aa4', '#8a7f86'] }); fade(0.55 * (1 - p.sun) * (1 - p.light * 0.6), () => wash(['rgba(30,30,80,.7)', 'rgba(90,70,110,.35)'])); lens(v, 0.14, () => { const y = lerp(190, 112, p.sun); fade(p.sun, () => { glow(320, y, 120, 0.6, '255,226,160'); oval(320, y, 17, 17, '#ffeebd'); }); }); lens(v, 0.28, () => ridge(190, 30, '#a08aa4', 0.011, 1)); lens(v, 0.45, () => ridge(200, 17, '#8a7f86', 0.017, 4));
      lens(v, 0.7, () => { for (let n = 0; n < 9; n++) hive(-330 + n * 40 + RN[n] * 12, 222, 0.52 + RN[n + 5] * 0.16, n % 3 === 1 && !p.sun ? 1 : 0); });
      lens(v, 1, () => {
        flat(226, '#c9a870'); outside(); for (const [x, y, k] of [[340, 226, 0.5], [470, 262, 0.8], [600, 240, 0.6], [150, 284, 0.9]]) bush(x, y, k, '#97a066');
        const w = p.sun; for (const [x, y, f, x1] of [[262, 250, 1, 330], [292, 262, -1, 420], [254, 272, 1, 268], [318, 246, 1, 480], [346, 270, -1, 380], [158, 264, 1, 128], [290, 284, 1, 560]]) sheep(lerp(x, x1, w), y, 0.95, now, '#f2ead9', f, 1);
        person('abraham', 212, 256, { nod: p.nod, h1: [lerp(23, 21, p.hand), lerp(-56, -58, p.hand)], h2: p.hand > 0.05 ? [lerp(-5, 26, p.hand), lerp(-40, -54, p.hand)] : null }); if (p.hand < 0.5) hold(235, 256, 78); else limb([[196, 256], [186, 184]], '#8a5a34', 3); above(216, 240, p.light, now);
      });
    },
    /** 圆顶屋旁边：把卷着的帐篷拖出来，两个人抬 */
    yard({ s, now, p, B }) {
      const m = B.p.m, v = cam(p, now); sky('day', v, now, { sun: [60, 60, 13], hills: ['#a9a78e', '#97946e'] }); lens(v, 0.7, () => { for (let n = 0; n < 9; n++) hive(-60 + n * 52, 222, 0.52 + RN[n + 5] * 0.16); });
      lens(v, 1, () => {
        flat(226, '#c9a870'); hive(380, 238, 1.7); box(452, 168, 1300, 72, '#b98f5e'); box(448, 163, 1304, 8, '#cda472'); const pf = 0.5 + 0.5 * Math.sin(now * 4);
        if (m === 0) { person('sarah', 166, 246, { nod: 0.04, h1: [16, -48], h2: [12, -46] }); put(270, 224, 1, () => roll(-46, 0, Math.PI / 2 - 0.3)); person('abraham', 238, 246, { h1: [31, -38 - pf * 12], h2: [26, -34], lean: 0.28, nod: 0.16 }); for (let n = 0; n < 12; n++) { const u = mod(now * 0.5 + n / 12, 1); oval(282 + (RN[n] - 0.5) * 70 + u * 16, 206 - u * 48, 3 + u * 8, 2 + u * 6, `rgba(240,224,190,${0.42 * (1 - u)})`); } }
        else { const u = ramp(s, 1.6, 3.2), y = lerp(236, 204, u); person('sarah', 140, 246, { lean: lerp(0, lerp(0.7, 0.1, u), ramp(s, 0.5, 1.5)), h1: [30, lerp(-14, -43, u)], h2: [26, lerp(-14, -42, u)], nod: 0.12 }); person('abraham', 262, 246, { face: -1, lean: lerp(0.75, 0.1, u), h1: [30, lerp(-14, -43, u)], h2: [26, lerp(-14, -42, u)], nod: 0.12 }); roll(156, y, Math.PI / 2, 0.92); donkey(28, 248, 1.05, now, { load: 1 }); }
      });
    },
    /** 上路 */
    trail({ s, now, p, B }) {
      const stop = B.p.m === 1, t = stop ? 0 : now, W = stop ? null : now * 6, v = cam(p, now); sky('day', v, now, { sun: [330, 60, 14], hills: null }); lens(v, 0.28, () => { ridge(196, 26, '#a6a5a8', 0.011, 1); }); lens(v, 0.5, () => { ridge(208, 15, '#a3a47e', 0.016, 3); if (stop) { hive(182, 199, 0.15); hive(190, 199.5, 0.12); hive(174, 200, 0.11); } });
      lens(v, 1, () => {
        flat(222, '#c0b078'); poly([[-1500, 236], [1900, 236], [1900, 258], [-1500, 258]], '#e2cd98'); for (let n = 0; n < 14; n++) { const x = mod(n * 130 - t * 36, 1820) - 640; if (n % 3) bush(x, 230 + (n % 2) * 46, 0.7, '#8f9c62'); else rock(x, 282, 0.6); }
        person('abraham', 320, 248, { face: stop ? -1 : 1, step: W, h1: [23, -56] }); hold(stop ? 297 : 343, 248, 78); person('sarah', 268, 248, { step: W && W + 1, h1: [18, -48] }); person('lot', 196, 248, { step: W && W + 2.2, h1: [22, -60] }); hold(218, 248, 76);
        donkey(120, 248, 1.05, now, { load: 1, go: !stop }); donkey(48, 250, 1, now + 1, { load: 1, go: !stop }); [['man2', -20, 1], ['woman', -62, 1], ['servant', -104, 1], ['woman2', -146, 1]].forEach(([w, x], n) => { person(w, x, 250, { step: W && W + n * 1.3, h1: n % 2 ? [10, -84] : [20, -52] }); if (n % 2) oval(x + 1, 250 - 112, 13, 9, n === 1 ? '#a8743f' : '#8a6a44'); }); for (let n = 0; n < 9; n++) sheep(-196 - n * 24, 252 + (n % 3) * 6, 0.9, now, n % 4 === 1 ? '#8a6f5a' : '#f2ead9'); 
      });
    },
    /** 示剑的大橡树；山坡上是迦南人的房子和田 */
    oak({ s, now, p, B }) {
      const m = B.p.m, v = cam(p, now); sky('day', v, now, { sun: [60, 40, 14], hills: ['#9fb3a8', '#86a07e'] });
      lens(v, 0.75, () => { poly([[-1500, 700], [-1500, 150], [-300, 140], [-60, 150], [90, 178], [230, 214], [900, 222], [1900, 210], [1900, 700]], '#93a765'); });
      lens(v, 1, () => {
        poly([[-1500, 206], [-60, 210], [140, 224], [1900, 226], [1900, 900], [-1500, 900]], '#a5ae68'); for (let r = 0; r < 4; r++) limb([[-240 + r * 6, 214 + r * 7], [84 - r * 10, 218 + r * 7]], '#86924e', 3);
        for (const [x, y, k] of [[-130, 186, 0.8], [-64, 182, 0.9], [2, 188, 0.8], [-190, 190, 0.7]]) { S.house(x, y, k); smoke(x + 14, y - 46 * k, now + x, 80, 0.36); }
        const up = m === 3; for (const [w, x, y, q] of [['man', 30, 232, 0], ['woman', 70, 238, 1], ['man2', -30, 230, 2]]) person(w, x, y, { k: 0.6, lean: up ? 0 : 0.7, h1: up ? null : [30, -12 - 3 * Math.sin(now * 3 + q)], h2: up ? null : [26, -10], nod: up ? -0.04 : 0.2 });
        tree(330, 244, 2.5, '#5a8a4e', '#467240');
        if (m !== 3) { donkey(470, 252, 1, now, { load: 1 }); donkey(540, 254, 1, now, { load: 1, face: -1 }); person('lot', 424, 250, { face: -1 }); }
        if (p.st > 0.02) { const N = [[-28, -12, 20, 12, '#8c7a6a'], [-7, -13, 18, 13, '#a08c78'], [12, -12, 18, 12, '#8c7a6a'], [-22, -25, 22, 13, '#a08c78'], [1, -25, 23, 13, '#958270'], [-15, -35, 30, 10, '#a8947f']]; put(270, 252, 1, () => N.forEach(([x, y, w, h, c], n) => { if (m !== 2 || s > 0.6 + n * 0.75) box(x, y, w, h, c, 4); })); }
        if (m === 2) { const t = mod(now, 2.6), d = ramp(t, 0.2, 1.4) * (1 - ramp(t, 2, 2.6)); person('abraham', 214, 254, { lean: 0.3 + d * 0.34, h1: [32, -40 + d * 12], h2: [26, -36 + d * 12], nod: 0.14 }); if (t < 1.9) box(236, 206 + d * 13, 20, 13, '#a08c78', 4); person('sarah', 330, 254, { face: -1, h1: [20, -46], nod: 0.14 }); }
        else if (m === 3) { altar(270, 252, 1, now, 30 * p.fire); smoke(270, 196, now, 240, 0.42 * p.fire); person('abraham', 206, 254, { h1: [22, -92], h2: [14, -94], nod: -0.2 }); person('sarah', 344, 254, { face: -1, nod: 0.2, h1: [18, -50] }); person('lot', 392, 254, { face: -1, nod: 0.2 }); }
        else { const f = m === 1 ? 1 : -1; person('abraham', 206, 254, { face: f, h1: [23, -56], nod: m === 1 ? -0.22 : 0 }); hold(206 + f * 23, 254, 78); person('sarah', 268, 254, { face: -1, h1: [18, -48] }); }
        above(232, 238, p.light, now);
      });
    },
    /** 往南一站一站：山地 → 干地 */
    hill({ now, p }) {
      const v = cam(p, now), d = cl((p.cx - 200) / 900); sky('dusk', v, now, { sun: [330, 130, 18], hills: null }); lens(v, 0.28, () => ridge(196, lerp(40, 14, d), '#7a5a7e', 0.011, 1)); lens(v, 0.45, () => ridge(206, 20, '#69506c', 0.017, 4));
      lens(v, 1, () => {
        const q = g.createLinearGradient(0, 0, 1200, 0); q.addColorStop(0, '#84935a'); q.addColorStop(0.55, '#b39c62'); q.addColorStop(1, '#c89a66'); g.fillStyle = q; g.fillRect(-1600, 226, 3800, 1200);
        for (let n = 0; n < 40; n++) { const x = -420 + n * 34 + RN[n] * 16, k = cl(1 - (x - 200) / 900); if (k > 0.06) for (let j = 0; j < 3; j++) limb([[x + j * 5, 250 + (n % 3) * 18], [x + j * 7 - 3, 250 + (n % 3) * 18 - 13 * k]], '#6d8249', 2); }
        tent(20, 238, 1.05, 1); altar(152, 246, 1, now, 26); person('abraham', 214, 248, { face: -1, h1: [22, -94], h2: [14, -96], nod: -0.2 }); person('sarah', 262, 250, { face: -1, nod: 0.22, h1: [18, -50] }); 
        // 第二站正在收，第三站刚支起来
        roll(560, 244, Math.PI / 2, 0.9); person('lot', 560, 250, { lean: 0.6, h1: [30, -16], h2: [26, -14] }); person('servant', 654, 250, { face: -1, lean: 0.6, h1: [28, -16], h2: [24, -14] }); donkey(710, 250, 1, now, { load: 1 }); for (let n = 0; n < 4; n++) sheep(470 - n * 24, 256 + (n % 2) * 7, 0.9, now); tent(850, 240, 1.05, 0); person('sarah', 940, 250, { face: -1, h1: [20, -48] });
        const W = now * 6; person('abraham', 1300, 250, { step: W, h1: [23, -56] }); hold(1323, 250, 78); person('sarah', 1256, 250, { step: W + 1, h1: [18, -48], nod: 0.12 }); donkey(1190, 252, 1, now, { load: 1, go: 1 }); for (let n = 0; n < 4; n++) sheep(1140 - n * 25, 256 + (n % 2) * 7, 0.9, now, '#f2ead9', 1, 0.6); for (const x of [1080, 1210, 1390, 1470]) rock(x, 274 + (x % 3) * 6, 0.6, '#a5795a', '#875f46'); for (const x of [1160, 1350]) for (const a of [-0.5, 0, 0.5]) limb([[x, 276], [x + Math.sin(a) * 18, 276 - Math.cos(a) * 18]], '#8a6a4a', 2);
      });
    },
    /** 饥荒：井底只有泥 */
    dry({ s, now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [310, 44, 20], hills: ['#d3b58c', '#c39d70'] });
      lens(v, 1, () => {
        flat(224, '#cfa06a'); for (let n = 0; n < 26; n++) { const x = -260 + (n % 13) * 66 + RN[n] * 22, y = 262 + Math.floor(n / 13) * 34 + RN[n + 20] * 14; limb([[x, y], [x + 18, y + 6], [x + 26, y - 3], [x + 48, y + 3]], '#a87748', 1.8); limb([[x + 18, y + 6], [x + 14, y + 18]], '#a87748', 1.8); }
        put(410, 240, 1.35, () => { limb([[0, 0], [2, -40], [-3, -66]], '#7a5a44', 9); for (const q of [[[2, -40], [24, -62], [28, -84]], [[0, -52], [-22, -72], [-26, -92]], [[-3, -66], [6, -92]], [[24, -62], [40, -68]], [[-22, -72], [-38, -76]]]) limb(q, '#7a5a44', 4); });
        well(170, 244, 1.15); const u = ramp(s, 0.4, 2.6), t = ramp(s, 3, 4.2), jy = lerp(228, 196, u); person('lot', 226, 248, { face: -1, lean: lerp(0.5, 0.14, u), h1: [38, lerp(-34, -58, u)], h2: [32, lerp(-30, -54, u)], nod: 0.24 }); if (u > 0.04) { put(180, jy, 0.72, () => jar(0, 30, 1, '#b5693a'), -t * 1.5); limb([[188, jy], [180, jy - 2]], '#e0cfa0', 2); } if (t > 0.6) for (let n = 0; n < 3; n++) { const q = mod(now * 0.7 + n / 3, 1); oval(161 - n, 200 + q * q * 14, 1.8, 2.6, '#6b452e'); }
        for (const [x, f] of [[56, 1], [96, -1], [20, 1]]) { sheep(x, 262, 0.95, now * 0.4, '#e6dac0', f, 1); } person('abraham', 306, 250, { face: 1, nod: 0.36, h1: [24, -46], h2: [20, -44] }); person('sarah', 350, 252, { face: -1, nod: 0.3, h1: [16, -46] }); oval(331, 203, 4, 2, '#a87748');
      });
      lens(v, 1.1, () => dust(268, now, 0.09));
    },
    /** 高处往下看：大河，绿地，埃及 */
    nile({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [330, 50, 15], hills: null }); lens(v, 0.4, () => { ridge(192, 4, '#e3c48e', 0.01, 1); pyramid(300, 192, 44, 50); pyramid(366, 192, 34, 38); pyramid(246, 192, 20, 22); });
      lens(v, 0.6, () => { box(-1600, 196, 3600, 60, '#7fa95e'); for (let n = 0; n < 8; n++) limb([[-300, 202 + n * 6], [900, 200 + n * 6]], '#6c964e', 1.4); poly([[-1500, 206], [100, 208], [360, 214], [1900, 204], [1900, 224], [380, 234], [90, 224], [-1500, 220]], '#4f9ab8'); for (let n = 0; n < 12; n++) limb([[-100 + n * 60, 216 + (n % 3) * 3], [-82 + n * 60, 216 + (n % 3) * 3]], '#a9d4dc', 1.6); for (let n = 0; n < 14; n++) palm(-160 + n * 62 + RN[n] * 22, 206 + (n % 2) * 22, 0.4, now); for (let n = 0; n < 6; n++) S.house(330 + n * 34, 206, 0.36); });
      lens(v, 1, () => {
        poly([[-1500, 196], [-200, 206], [80, 224], [260, 250], [420, 292], [640, 380], [1900, 420], [1900, 900], [-1500, 900]], '#cda06a'); poly([[-700, 220], [60, 236], [240, 262], [380, 306], [360, 320], [220, 278], [40, 252], [-700, 236]], '#e6c892'); const W = now * 6, gy = (x) => 242 + Math.max(0, x - 40) * 0.12 + Math.max(0, x - 200) * 0.1;
        [['abraham', 0], ['sarah', -34], ['lot', -70]].forEach(([w, o], n) => person(w, p.x + o, gy(p.x + o), { k: 0.8, step: W + n * 1.2, h1: n === 1 ? [18, -48] : [22, -56] })); hold(p.x + 18, gy(p.x), 62); donkey(p.x - 124, gy(p.x - 124), 0.85, now, { load: 1, go: 1 }); person('servant', p.x - 170, gy(p.x - 170), { k: 0.8, step: W }); person('woman2', p.x - 206, gy(p.x - 206), { k: 0.8, step: W + 2 }); for (let n = 0; n < 5; n++) sheep(p.x - 240 - n * 20, gy(p.x - 240) + (n % 2) * 6, 0.72, now);
      });
    },
    /** 埃及的城墙就在前面，两个人停在路上说话 */
    border({ now, p, B }) {
      const m = B.p.m, f = p.fear, v = cam(p, now); sky('dusk', v, now, { sun: [60, 160, 17], hills: ['#8a6272', '#7a5664'] }); fade(f * 0.5, () => wash(['#1a1230', '#2a1836']));
      lens(v, 0.6, () => { box(200, 142, 1500, 70, '#b98f62'); for (let n = 0; n < 40; n++) box(200 + n * 24, 134, 13, 10, '#b98f62'); pylon(390, 214, 0.86); for (let n = 0; n < 7; n++) S.soldier(214 + n * 22 + (n > 4 ? 200 : 0), 138, 0.95, '#efe6cf', '#6a4030'); for (let n = 0; n < 5; n++) palm(-120 + n * 58, 212, 0.44, now); });
      fade(f * 0.34, () => box(-1600, -900, 3600, 2200, '#1a1030'));
      lens(v, 1, () => {
        flat(224, '#a98056'); poly([[-1500, 240], [200, 236], [420, 222], [470, 222], [420, 262], [200, 266], [-1500, 266]], '#d2ab78'); const W = m === 0 ? now * 4 : null; 
        const turn = m === 0 || m === 2 ? 1 : -1; person('abraham', m === 0 ? 196 : 212, 252, { face: m === 0 ? 1 : turn, step: W, h1: m === 3 ? [30, -56] : m === 1 ? [24, -58] : m === 2 ? [15, -58] : [16, -42], h2: m === 3 ? [27, -52] : null, nod: m === 4 ? 0.34 : m === 3 ? 0.12 : 0, lean: m === 3 ? 0.14 : 0 }); if (m === 0) hold(219 - 7, 252, 78);
        person('sarah', 146, 252, { face: m === 4 ? -1 : 1, step: W && W + 1, h1: m === 3 ? [22, -48] : [16, -44], nod: m === 4 ? 0.22 : 0.02 });
        person('lot', 40, 250, { step: W, h1: [22, -58] }); hold(62, 250, 76); donkey(-24, 252, 1, now, { load: 1, go: m === 0 }); person('servant', -80, 250, {}); person('woman2', -118, 250, {}); for (let n = 0; n < 5; n++) sheep(-160 - n * 25, 256 + (n % 2) * 6, 0.9, now);
      });
    },
    /** 埃及的城门 */
    gate({ s, now, p, B }) {
      const v = cam(p, now), W = Math.abs(p.x - B.p.x) > 2 ? now * 6 : null; sky('day', v, now, { sun: [60, 40, 14], hills: null }); lens(v, 0.6, () => { box(-1600, 210, 3600, 30, '#7fa95e'); for (let n = 0; n < 9; n++) palm(-260 + n * 88, 214, 0.6, now); });
      lens(v, 1, () => {
        flat(226, '#d6b27c'); box(-1500, 128, 1640, 108, '#d2ac74'); box(-1500, 120, 1644, 10, '#c09a62'); box(500, 128, 1400, 108, '#d2ac74'); box(496, 120, 1404, 10, '#c09a62'); pylon(330, 238, 1.5); 
        person('guard', 262, 246, { face: -1, h1: [22, -60] }); spear(240, 246); person('guard', 408, 246, { face: -1, h1: [22, -60], lean: 0.08 }); spear(386, 246); person('official', 448, 246, { face: -1, h1: [30, -72] }); person('egyptwoman', 484, 248, { face: -1, h1: [14, -70] });
        person('sarah', p.x - 74, 256, { step: W && W + 1, h1: [16, -46], nod: 0.16 }); person('abraham', p.x - 24, 258, { step: W, nod: 0.1, h1: [23, -56] }); hold(p.x - 1, 258, 78); person('lot', p.x - 126, 256, { step: W && W + 2, h1: [18, -48] }); donkey(p.x - 196, 258, 1, now, { load: 1, go: !!W }); person('servant', p.x - 250, 256, { step: W });
      });
    },
    /** 法老的大殿 */
    court({ s, now, p, B }) {
      const m = B.p.m, v = cam(p, now); lens(v, 1, () => {
        hall(now, p.out, p.cx); const lit = (n) => cl(1 - ramp(p.out, n * 0.16, n * 0.16 + 0.14));
        // 高台和椅子
        box(286, 232, 1500, 12, '#b8935c'); box(306, 220, 1500, 13, '#c9a068'); box(326, 208, 1500, 13, '#d9b47c'); box(376, 124, 10, 86, '#e0a040', 3); box(342, 172, 40, 8, '#e0a040', 2); box(344, 178, 6, 31, '#b98a3e'); box(372, 178, 6, 31, '#b98a3e'); box(380, 120, 4, 88, '#b8433a');
        const PH = (o) => person('pharaoh', 362, 209, { face: -1, k: 1, ...o });
        if (m === 0) { PH({ sit: 1, seat: 32, h1: [24, -62] }); person('official', 246, 246, { h1: [28, -78], h2: [18, -60], lean: 0.08 }); person('official2', 196, 248, { h1: [22, -96 + 3 * Math.sin(now * 3)], h2: [30, -66] }); person('guard', 470, 208, { face: -1, h1: [18, -58] }); spear(452, 208); }
        if (m === 1) { for (let n = 0; n < 5; n++) { const f = n % 2 ? -1 : 1, x = mod(n * 190 + f * now * 88, 860) - 230; person(['official', 'egyptwoman', 'official2', 'guard', 'egyptwoman'][n], x, 252 + n * 5, { face: f, step: now * 10 + n, lean: 0.2, h1: [30, -62], h2: [-12, -52] }); } fade(p.out * 0.4, () => box(-1600, -900, 3600, 2200, '#0e0a22')); }
        if (m === 2) { const u = ramp(s, 1.4, 2.8); PH({ sit: 1 - u, seat: 32, lean: 0.12, h1: [lerp(24, 34, u), lerp(-54, -84, u)] }); person('official2', 236, 248, { nod: 0.42, lean: 0.36, h1: [16, -44] }); person('guard', 470, 208, { face: -1, h1: [18, -58] }); spear(452, 208); }
        if (m >= 3) {
          if (m === 4) PH({ lean: 0.18, h1: [30, -66], h2: [22, -80 - 3 * Math.sin(now * 3)] }); else if (m === 6) PH({ sit: 1, seat: 32, h1: [20, -50], h2: [6, -46] }); else PH({ lean: 0.1, h1: m === 5 ? [36, -56] : [38, -72] });
          person('guard', 470, 208, { face: -1, h1: [18, -58] }); spear(452, 208); if (m < 6) person('official', 256, 244, { face: m === 5 ? -1 : 1, h1: [14, -50] }); if (m < 5) { person('guard', -70, 246, { h1: [18, -58] }); spear(-52, 246); }
          person('abraham', 142, 250, { face: m === 5 && s > 2.6 ? -1 : m === 6 ? -1 : 1, nod: m === 5 ? 0.12 : m === 6 ? 0.2 : 0.42, h1: [14, -42], h2: [10, -40] });
          if (m === 5) { const u = ramp(s, 0.5, 3.4); person('sarah', lerp(-22, 96, u), 250, { step: u < 0.99 ? now * 6 : null, h1: [16, -46], nod: 0.06 }); } if (m === 6) person('sarah', 96, 250, { h1: [16, -46], nod: 0.06 });
        }
        for (const [x, n] of [[-240, 5], [-22, 1], [530, 3], [720, 5]]) pillar(x, 262, 196, 19, p.out * 0.72); lampstand(48, 248, now, lit(1)); lampstand(292, 256, now, lit(3)); lampstand(-150, 250, now, lit(4)); lampstand(440, 208, now, lit(2)); lampstand(610, 252, now, lit(4));
      });
    },
    /** 宫门：她从柱子中间走进去，越走越小；2 是夜里，灯在晃 */
    doors({ s, now, p, B }) {
      const n2 = B.p.go === 2, v = cam(p, now); sky(n2 ? 'night' : 'dusk', v, now, { hills: null, sun: n2 ? [330, 0, 12] : null });
      lens(v, 1, () => {
        const c = n2 ? '#5a4658' : '#d2ac74', d = n2 ? '#483850' : '#b98f5a'; poly([[-1500, 240], [-1500, 40], [40, 40], [40, 240]], c); poly([[360, 240], [360, 40], [1900, 40], [1900, 240]], c); poly([[-90, 240], [-60, -120], [120, -120], [120, 240]], c); poly([[280, 240], [280, -120], [460, -120], [490, 240]], c); poly([[96, 240], [96, -120], [120, -120], [120, 240]], d); poly([[280, 240], [280, -120], [304, -120], [304, 240]], d); for (const x of [-64, 276]) box(x, -130, 188, 14, d, 3); for (const [y, q] of [[-90, '#2f8f8a'], [-78, '#b8433a'], [-68, '#e0a040']]) { fade(n2 ? 0.4 : 1, () => { box(-44, y, 136, 7, q); box(308, y, 136, 7, q); }); } box(110, -58, 180, 22, d);
        // 里面：一对一对的柱子往深处缩
        box(120, -36, 160, 276, n2 ? '#1a1228' : '#4a3040'); poly([[120, 240], [280, 240], [222, 176], [178, 176]], n2 ? '#3a2a44' : '#a87c58'); box(178, 60, 44, 116, n2 ? '#2a1c36' : '#f0bf78'); if (!n2) glow(200, 130, 90, 0.7);
        for (let n = 3; n >= 0; n--) { const u = n / 4, w = lerp(80, 24, u), h = lerp(276, 124, u), b = lerp(240, 178, u), k = lerp(9, 3.4, u); for (const f of [-1, 1]) { box(200 + f * w - k, b - h, k * 2, h, n2 ? '#6a4f66' : ['#d9b47c', '#c9a068', '#b98f5e', '#a87f54'][n]); box(200 + f * w - k * 1.4, b - h * 0.9, k * 2.8, h * 0.03, '#2f8f8a'); } if (n2 && n < 3) for (const f of [-1, 1]) { const q = 0.5 + 0.5 * Math.sin(now * (5 + n) + n * 3 + f); glow(200 + f * (w - k * 2), b - h * 0.42, 26, 0.7 * q, '255,150,80'); oval(200 + f * (w - k * 2), b - h * 0.42, 2.4, 4 * (0.4 + q), '#ffe3a0'); } }
        flat(240, n2 ? '#3a2f46' : '#c9a26a'); poly([[120, 240], [280, 240], [420, 460], [-20, 460]], n2 ? '#483a52' : '#e2c48e'); for (const x of [40, 360]) { person('guard', x, 250, { face: x < 200 ? 1 : -1, h1: [18, -58] }); spear(x + (x < 200 ? 18 : -18), 250); }
        if (!n2) { const u = cl(p.go) * 0.4 + 0.6 * cl(s / 7.5), k = lerp(0.95, 0.34, u), y = lerp(262, 180, u); person('official', 200 + 44 * k, y - 4 * k, { k, step: now * 6, face: -1 }); person('sarah', 200 - 8 * k, y, { k, step: now * 6 + 1, nod: 0.12 }); }
        else { for (let n = 0; n < 3; n++) { const f = n % 2 ? -1 : 1, x = 200 + f * (mod(now * 46 + n * 50, 130) - 65); fade(Math.sin(Math.PI * cl((x - 135) / 130)), () => box(x - 5, 188 + n * 14, 10, 24 + n * 4, '#0e0818', 4)); } for (let n = 0; n < 7; n++) { const u = mod(now * 0.05 + n / 7, 1); oval(-120 + n * 104 + Math.sin(now * 0.3 + n) * 26, -70 + Math.sin(n * 2) * 34, 100, 26, 'rgba(20,14,38,.5)'); } }
      });
    },
    /** 尼罗河边亚伯兰的帐篷 */
    camp({ s, now, p, B }) {
      const m = B.p.m, v = cam(p, now); sky(m === 0 ? 'dusk' : 'day', v, now, { hills: null, sun: m === 0 ? [330, 150, 17] : [330, 46, 14] }); lens(v, 0.4, () => { ridge(196, 4, '#d9b880', 0.01, 1); pyramid(110, 196, 34, 38); pyramid(160, 196, 25, 27); }); lens(v, 0.6, () => { box(-1600, 200, 3600, 16, '#4f9ab8'); box(-1600, 214, 3600, 30, '#7fa95e'); for (let n = 0; n < 11; n++) palm(-260 + n * 78 + RN[n] * 20, 216, 0.55, now); });
      lens(v, 1, () => {
        flat(228, '#c2a868'); tent(40, 238, 1.2); 
        if (m === 0) { person('sarah', 128, 246, { nod: 0.24, h1: [14, -46] }); person('abraham', 176, 248, { h1: [24, -56], nod: 0.06 }); person('official', 252, 246, { face: -1, h1: [30, -62] }); person('official2', 294, 248, { face: -1, h1: [18, -50] }); person('guard', 338, 246, { face: -1, h1: [20, -58] }); spear(318, 246); person('lot', -40, 248, { h1: [16, -48] }); }
        else {
          const q = m === 1 ? 1 : 0; person('abraham', 126, 248, { h1: q ? [20, -52] : [16, -44], nod: 0.06 }); const W = now * 6;
          if (q) { for (let n = 0; n < 11; n++) { const x = Math.max(168 + (n % 6) * 26 + (n > 5 ? 13 : 0), 460 + n * 24 - s * 90); sheep(x, 248 + (n % 3) * 9, 0.95, now, n % 5 === 3 ? '#8a6f5a' : '#f2ead9', -1, 0); } person('servant', Math.max(352, 760 - s * 90), 248, { face: -1, step: s < 4.4 ? W : null, h1: [22, -60] }); }
          else {
            for (let n = 0; n < 9; n++) sheep(-30 - (n % 5) * 27, 262 + (n % 3) * 10, 0.95, now, n % 5 === 3 ? '#8a6f5a' : '#f2ead9', n % 2 ? 1 : -1, 1);
            const o = Math.max(0, 260 - s * 60); ox(200 + o, 248, 1, now, { face: -1, go: o > 0 }); ox(262 + o, 262, 1, now + 1, { face: -1, go: o > 0, c: '#d9c8a8', d: '#b8a482' }); person('servant', 306 + o, 246, { face: -1, step: o > 0 ? W : null, h1: [20, -58] }); donkey(350 + o, 250, 1, now, { face: -1, go: o > 0 }); donkey(398 + o, 262, 1, now + 1, { face: -1, go: o > 0, c: '#b5a49a' }); camel(462 + o, 248, 1, now, { face: -1, go: o > 0, load: 1 }); camel(546 + o, 256, 1.02, now + 1, { face: -1, go: o > 0 }); [['egyptwoman', 606], ['man2', 640], ['woman', 672]].forEach(([w, x], n) => person(w, x + o, 250, { face: -1, step: o > 0 ? W + n : null, h1: [18, -50] }));
          }
        }
      });
    },
    /** 帐篷里，夜，对面的席子空着 */
    inside({ now, p }) {
      const v = cam(p, now); wash(['#120d1e', '#2a1c2a', '#3a2830']); lens(v, 1, () => {
        poly([[-1500, 900], [-1500, -200], [80, 20], [320, 20], [1900, -200], [1900, 900]], '#3a2c34'); for (let n = -9; n < 14; n++) limb([[lerp(200, n * 96, 0.3), 10], [n * 96, 240]], '#2c2129', 3); glow(200, 190, 210, 0.75, '255,176,96'); limb([[86, 232], [92, -40]], '#7a5a3a', 6); limb([[314, 232], [308, -40]], '#7a5a3a', 6);
        poly([[176, 60], [224, 60], [246, 226], [154, 226]], '#0f1430'); for (let n = 0; n < 9; n++) oval(170 + RN[n] * 60, 80 + RN[n + 9] * 90, 1, 1, '#e8e6ff'); camel(196, 226, 0.52, now); sheep(226, 226, 0.5, now, '#b8b0c0', -1, 1);
        flat(226, '#5a4038'); poly([[64, 240], [156, 240], [166, 262], [48, 262]], '#8a5a44'); limb([[52, 255], [164, 255]], '#c98a5a', 2.4); poly([[244, 240], [336, 240], [352, 262], [234, 262]], '#7f9fb8'); limb([[238, 255], [348, 255]], '#e9dcc0', 2.4); oval(330, 240, 17, 7, '#c9d8e2'); 
        person('abraham', 104, 254, { sit: 1, seat: 13, legs: 'cross', nod: 0.34, lean: 0.12, breath: Math.sin(now) * 0.5 }); oil(200, 252, 1.35, now); jar(292, 238, 0.6);
      });
    },
    /** 走出埃及：前面两个人，后面长长的一队 */
    home({ s, now, p, B }) {
      const m = B.p.m, v = cam(p, now), W = now * 6; sky('dawn', v, now, { sun: [340, 110, 16], hills: null }); lens(v, 0.4, () => { ridge(200, 6, '#c79c80', 0.01, 1); pyramid(30, 200, 34, 38); pyramid(-26, 200, 26, 29); }); lens(v, 0.6, () => { pylon(-150, 216, 0.7); for (let n = 0; n < 6; n++) palm(-110 + n * 40, 214, 0.44, now); });
      lens(v, 1, () => {
        flat(224, '#cda470'); poly([[-1500, 236], [1900, 236], [1900, 262], [-1500, 262]], '#e8cc98'); for (let n = 0; n < 12; n++) rock(mod(n * 150 - now * 34, 1800) - 760, 284 + (n % 2) * 8, 0.5, '#b08a64', '#93704e');
        person('abraham', 344, 250, { step: W, h1: [23, -56], nod: 0.2 }); hold(367, 250, 78); person('sarah', 276, 250, { step: W + 1.4, h1: [16, -46], nod: 0.06 });
        if (m === 0) { camel(196, 248, 1, now, { go: 1, load: 1 }); camel(104, 250, 1, now + 1, { go: 1, load: 1 }); ox(22, 250, 1, now, { go: 1 }); ox(-78, 252, 1, now + 2, { go: 1, c: '#d9c8a8', d: '#b8a482' }); person('servant', -134, 250, { step: W }); donkey(-186, 250, 1, now, { go: 1, load: 1 }); person('egyptwoman', -232, 250, { step: W + 2 }); for (let n = 0; n < 9; n++) sheep(-270 - n * 24, 252 + (n % 3) * 6, 0.92, now); person('guard', 420, 246, { step: W, h1: [20, -58] }); spear(440, 246); person('guard', 60, 238, { k: 0.9, step: W + 1, h1: [20, -58] }); }
        else { for (let n = 0; n < 26; n++) { const r = n % 3, a = Math.floor(n / 3), mine = a > 3; sheep(190 - a * 29 - r * 9 + Math.sin(now * 2 + n) * 3, 244 + r * 11 - Math.abs(Math.sin(now * 5 + n)) * 1.6, 0.95, now, mine ? (n % 4 ? '#9a7a5e' : '#7d6250') : '#f2ead9'); } person('servant', 158, 240, { step: W, h1: [24, -62], face: -1 }); person('lot', 46, 240, { step: W, h1: [24, -66] }); hold(70, 240, 80); person('man2', -92, 244, { step: W + 1, h1: [22, -58] }); donkey(-150, 250, 1, now, { go: 1, load: 1 }); }
      });
    },
    /** 回去的路：干地过去，山上有他垒的石头 */
    back({ now, p }) {
      const v = cam(p, now), W = now * 6; sky('dawn', v, now, { sun: null, hills: ['#a58a9c', '#94807c'] }); lens(v, 0.7, () => { poly([[-1500, 400], [40, 226], [150, 176], [270, 146], [350, 150], [470, 190], [640, 222], [1900, 240], [1900, 700], [-1500, 700]], '#96a06a'); tree(392, 164, 0.3, '#5a8a4e', '#467240'); altar(306, 148, 0.42, now, 0); glow(306, 138, 60, 0.6, '255,236,180'); });
      lens(v, 1, () => { flat(226, '#cda470'); poly([[-900, 250], [120, 246], [300, 232], [330, 226], [350, 226], [330, 240], [160, 266], [-900, 274]], '#e8cc98'); for (const [x, y, k] of [[260, 270, 0.7], [60, 236, 0.5], [420, 256, 0.8]]) rock(x, y, k, '#b08a64', '#93704e'); person('abraham', 176, 254, { k: 0.86, step: W, h1: [23, -56], nod: -0.05 }); hold(196, 254, 66); person('sarah', 118, 256, { k: 0.86, step: W + 1.4, h1: [16, -46] }); camel(40, 256, 0.85, now, { go: 1, load: 1 }); camel(-40, 258, 0.85, now + 1, { go: 1 }); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
