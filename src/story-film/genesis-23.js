// 《创世记》第 23 章，「讲成故事」的写法：撒拉死了，亚伯拉罕在城门口向赫人买一块坟地；别人说送，他要付钱。
// 演员与布景在 bible-stage.js；p 里的 cx、cy、z 是镜头。撒拉不画，只画盖着的蓝布、灯和空了的帐篷。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';

const FIELD = { cx: 200, cy: 150, z: 1, own: 0, walk: 0, shut: 0, sit: 0, dusk: 0, hi: 0 };
const GATE = { cx: 210, cy: 150, z: 1, come: 1, bow: 0, ask: 0, up: 0, open: 0, turn: 0, nod: 0, plead: 0, down: 0 };
const START = {
  tent: { cx: 200, cy: 160, z: 1.15, come: 0, sit: 0, sob: 0, on: 1, day: 0 },
  lifeRoad: { cx: 200, cy: 150, z: 1.25 }, lifeNight: { cx: 200, cy: 160, z: 1.5 }, lifeTent: { cx: 200, cy: 150, z: 1.3 }, lifeBaby: { cx: 200, cy: 160, z: 1.2 },
  camp: { cx: 200, cy: 150, z: 1.2, day: 0 },
  land: { cx: 200, cy: 150, z: 1.3, plot: 0 },
  gate: GATE, gateUp: { ...GATE, up: 1 },
  field: FIELD, fieldAsk: { ...FIELD, cx: 318, cy: 186, z: 2 }, fieldShut: { ...FIELD, own: 1, walk: 2, cx: 250, cy: 170, z: 1.2 }, fieldWalk: { ...FIELD, own: 1, cx: 120, z: 1.3 }, fieldDusk: { ...FIELD, own: 1, shut: 1, sit: 1, dusk: 1, z: 1.15 },
  mamre: { cx: 230, cy: 150, z: 1.05, laugh: 0 },
  scale: { cx: 200, cy: 170, z: 1.25, n: 0 },
  cave: { cx: 200, cy: 160, z: 1.15, in: 0, set: 0 },
  lamps: { cx: 200, cy: 150, z: 1, lit: 0, son: 0 },
};
export const BEATS = chain(START, [
  ['撒拉死了', 'tent', 6, { z: 1.35, cx: 236, cy: 172 }],
  ['活了一百二十七岁', 'lifeRoad', 8, { z: 1, cx: 214 }],
  ['他们没有房子', 'lifeTent', 7, { z: 0.98, cy: 156, cx: 222 }],
  ['九十岁那年', 'lifeBaby', 7, { z: 1.95, cx: 208, cy: 182 }],
  ['最后一次，帐篷搭在希伯仑', 'camp', 6, { z: 1, cx: 214 }],
  ['亚伯拉罕掀开门帘', 'tent', 6, { come: 1, z: 1.1, cx: 190, cy: 160 }],
  ['他在她旁边坐下', 'tent', 7, { sit: 1, sob: 1, z: 1.9, cx: 172, cy: 188 }],
  ['他哭了很久', 'camp', 6, { z: 2, cx: 286, cy: 176 }],
  ['天亮了。', 'tent', 7, { come: 1, sit: 1, on: 0, sob: 0, day: 1, z: 1.4, cx: 200, cy: 176 }],
  ['上帝说过，要把这一整片地', 'land', 8, { z: 0.92, cx: 210, cy: 140 }],
  ['往城门口走', 'gate', 7, { come: 1, z: 1.0, cx: 200 }],
  ['石凳上坐着城里', 'gate', 6, { z: 1.5, cx: 292, cy: 180 }],
  ['我在你们中间是寄居的人', 'gate', 7, { z: 1.8, cx: 146, cy: 170, ask: 0.4 }],
  ['在这片地上走了六十多年', 'lifeNight', 7, { z: 0.95, cx: 220 }],
  ['请在你们这里给我一块', 'gate', 6, { z: 1.45, cx: 176, cy: 172, ask: 1 }],
  ['赫人都知道他是谁', 'gate', 7, { z: 1.35, cx: 258, cy: 172, plead: 1, ask: 0 }],
  ['亚伯拉罕没有动', 'gate', 6, { z: 2.3, cx: 132, cy: 160, plead: 0 }],
  ['他向他们下拜', 'gate', 6, { z: 1.25, cx: 190, cy: 176, bow: 1 }],
  ['说出了一个名字', 'gate', 6, { z: 1.6, cx: 196, cy: 168, bow: 0, ask: 1 }],
  ['以弗仑有一块田', 'field', 7, { z: 1.4, cx: 296, cy: 172 }],
  ['那块田对着幔利的大树', 'mamre', 8, { laugh: 1, z: 1.55, cx: 122, cy: 172 }],
  ['照足价把洞卖给我', 'gate', 6, { z: 1.3, cx: 200, cy: 168, ask: 1 }],
  ['好几个人转过头去', 'gate', 6, { z: 1.7, cx: 288, cy: 184, turn: 1, ask: 0 }],
  ['以弗仑站了起来', 'gate', 7, { z: 1.4, cx: 240, cy: 168, up: 1, turn: 0 }],
  ['那块田我给你，田里的洞我也给你', 'gate', 7, { z: 1.8, cx: 252, cy: 162, open: 1 }],
  ['四周的人都在点头', 'gate', 6, { z: 1.0, cx: 206, cy: 152, nod: 1 }],
  ['他开口要买的是一个洞', 'fieldAsk', 7, { hi: 1, z: 0.98, cx: 200, cy: 158 }],
  ['拜了第二次', 'gateUp', 6, { z: 1.6, cx: 178, cy: 188, bow: 1 }],
  ['我付这块田的价银', 'gateUp', 7, { z: 1.5, cx: 190, cy: 168, bow: 0, ask: 1 }],
  ['大家都等以弗仑开口', 'gateUp', 5, { z: 1.05, cx: 230, cy: 158, ask: 0, turn: 1 }],
  ['以弗仑摊开两只手', 'gateUp', 7, { z: 1.95, cx: 240, cy: 158, open: 1 }],
  ['亚伯拉罕没有还价', 'gateUp', 5, { z: 2.6, cx: 134, cy: 152, open: 0 }],
  ['一架天平摆到了地上', 'scale', 6, { z: 1.2 }],
  ['一块银子放下去', 'scale', 8, { n: 6, z: 1.9, cx: 236, cy: 196 }],
  ['四百舍客勒，一点不少', 'gateUp', 7, { down: 1, z: 1.15, cx: 200, cy: 164 }],
  ['还有四围边界以内的每一棵树', 'field', 8, { own: 1, z: 0.9, cx: 210 }],
  ['他们抬着撒拉', 'fieldWalk', 8, { walk: 1, z: 1.3, cx: 176, cy: 172 }],
  ['洞口很低', 'cave', 7, { in: 1, z: 1.4, cx: 150, cy: 172 }],
  ['他把一盏灯放在她旁边', 'cave', 7, { set: 1, z: 1.75, cx: 222, cy: 186 }],
  ['一块大石头推过来', 'fieldShut', 6, { shut: 1, z: 1.75, cx: 318, cy: 186 }],
  ['抓起一把土', 'fieldDusk', 7, { z: 2.4, cx: 180, cy: 206 }],
  ['眼前这一整片地', 'land', 8, { plot: 1, z: 1.0, cx: 190, cy: 160 }],
  ['天黑下来，幔利那边的帐篷', 'lamps', 8, { lit: 1, z: 0.95 }],
  ['儿子以撒站在那顶帐篷外面', 'lamps', 8, { son: 1, z: 1.6, cx: 262, cy: 178 }],
]);

const H = (skin, hair, cloth, shade, sash, more = {}) => ({ ...FOLK.man, skin, hair, top: cloth, cloth, shade, sash, beard: hair, ...more });
const MORE = {
  ephron: H('#96603c', '#2a1c1a', '#8f3f4e', '#6f2e3b', '#e6b85a', { edge: '#f0c46a', turban: '#e6b85a' }),
  heth1: H('#a26a44', '#4a3428', '#6f7a4a', '#566038', '#d9c08c'), heth2: H('#9a623f', '#cfc6ba', '#5a6f8a', '#445670', '#c98a4a', { turban: '#c7cdd6' }),
  heth3: H('#a56b45', '#241a1a', '#b98448', '#946634', '#5a3a2a', { turban: '#8a5a34' }), heth4: H('#94603d', '#efe9dd', '#7c6a86', '#61516a', '#d9c08c'),
};
const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, house, tent, tree, bush, rock, jar, camel, sheep, oil, ridge, stars, staff } = S;
  /** 盖着蓝布的担架，中点 (x, y) */
  const litter = (x, y, k) => put(x, y, k, () => { limb([[-62, 0], [62, 0]], '#7a5236', 4); poly([[-46, -11], [46, -11], [50, 9], [-50, 9]], '#7f9fb8'); poly([[-50, 9], [50, 9], [48, 15], [-48, 15]], '#5f7f98'); limb([[-48, 6], [48, 6]], '#e9dcc0', 2.2); limb([[-46, -11], [46, -11]], '#c9d8e2', 3); });
  const abe = (x, y, o = {}, cane = 1) => { if (cane) { const f = o.face ?? 1, hx = x + f * 23; limb([[hx, y - 78], [hx + f * 2, y + 2]], '#8a5a34', 3); person('abraham', x, y, { h1: [23, -56], ...o }); } else person('abraham', x, y, o); };
  /** 一把天平，底在 (x, y)；t 往右沉多少 */
  const scales = (x, y, k, t, n) => put(x, y, k, () => {
    limb([[-16, 0], [16, 0]], '#6b4530', 6); limb([[0, 0], [0, -84]], '#8a5a34', 5); oval(0, -86, 4.6, 4.6, '#e0b060'); const a = t * 0.2, L = [-46 * Math.cos(a), -80 - 46 * Math.sin(a)], R = [46 * Math.cos(a), -80 + 46 * Math.sin(a)]; limb([L, [0, -82], R], '#c79a4a', 4);
    for (const [[u, v], w] of [[L, 0], [R, 1]]) { limb([[u, v], [u - 17, v + 44]], '#d8b777', 1.4); limb([[u, v], [u + 17, v + 44]], '#d8b777', 1.4); if (w) { for (let i = 0; i < n; i++) { const c = cl(n - i), row = i > 4 ? 2 : i > 2 ? 1 : 0, col = i > 4 ? 0 : i > 2 ? i - 3.5 : i - 1; put(u + col * 9, v + 43 - row * 6 - (1 - c) * 30, 1, () => { poly([[-5, 0], [-4, -6], [4, -7], [6, 0]], i % 2 ? '#dfe5ea' : '#cbd4dc'); limb([[-3, -5], [3, -6]], '#ffffff', 1.2); }); } } else for (const [q, r] of [[-7, 6], [6, 7]]) oval(u + q, v + 38, r, r * 0.8, '#6d6258'); g.beginPath(); g.moveTo(u - 20, v + 43); g.quadraticCurveTo(u, v + 58, u + 20, v + 43); g.closePath(); g.fillStyle = '#b9863c'; g.fill(); limb([[u - 20, v + 43], [u + 20, v + 43]], '#f0cf86', 2); }
  });
  const lifeSky = (v, now) => { sky('dawn', v, now, { sun: [310, 110, 18], hills: ['#b08a92', '#9a7480'] }); };

  return {
    /** 撒拉的帐篷里：右边一张矮榻，盖着蓝布；灯、水罐 */
    tent({ now, p }) {
      const v = cam(p, now), d = p.day, on = p.on; S.wash(d > 0.5 ? ['#4a3c48', '#7d6660'] : ['#2a2029', '#4a3536']);
      lens(v, 0.85, () => {
        for (let n = -6; n < 14; n++) { const x = n * 54; poly([[x, -300], [x + 54, -300], [x + 50, 222], [x + 4, 222]], n % 2 ? `rgba(255,220,180,${0.05 + 0.04 * d})` : 'rgba(20,10,18,.16)'); }
        limb([[-600, 60], [1000, 60]], '#6b4a38', 5); limb([[204, -300], [204, 222]], '#7a5640', 6);
        // 门帘：掀开时外面的光进来
        const w = lerp(6, 46, Math.max(p.come > 0.05 ? 1 : 0, d)); poly([[24, 66], [24 + w, 66], [24 + w + 8, 222], [20, 222]], d > 0.5 ? '#f3d2a0' : '#7a6a92'); if (d > 0.3) glow(50, 150, 170, 0.5 * d, '255,220,160'); poly([[24 + w, 62], [86, 62], [84, 222], [24 + w + 8, 222]], '#5d4440'); limb([[24 + w, 62], [24 + w + 8, 222]], '#8a6a52', 3);
      });
      lens(v, 1, () => {
        flat(220, d > 0.5 ? '#7a5a4a' : '#4b3532'); poly([[90, 232], [350, 232], [380, 268], [70, 268]], '#7a3f42'); for (let n = 0; n < 7; n++) limb([[104 + n * 38, 234], [88 + n * 43, 266]], '#b07a5a', 1.8);
        glow(300, 200, 200, 0.45 * on, '255,190,110');
        box(212, 226, 128, 8, '#6b4530', 2); limb([[218, 232], [218, 246]], '#5a3a2a', 5); limb([[334, 232], [334, 246]], '#5a3a2a', 5);
        poly([[210, 214], [342, 212], [346, 236], [206, 236]], '#7f9fb8'); poly([[206, 236], [346, 236], [342, 243], [210, 243]], '#5f7f98'); limb([[208, 232], [345, 232]], '#e9dcc0', 2.2); limb([[211, 214], [341, 212]], '#c9d8e2', 3.4); box(312, 205, 28, 9, '#e9dcc0', 4);
        jar(366, 250, 0.95); box(352, 206, 0, 0, '#000'); limb([[380, 214], [410, 214]], '#6b4530', 5); limb([[395, 214], [395, 250]], '#6b4530', 4); oil(394, 210, 1.3, now, on); if (on < 0.4) for (let n = 0; n < 4; n++) oval(401 + Math.sin(now + n) * 3, 200 - n * 9, 2 + n, 2.4 + n, `rgba(220,214,220,${0.26 - n * 0.05})`);
        if (p.come > 0.02) { const s = p.sit, b = Math.sin(now * 5) * 0.03 * p.sob; person('abraham', lerp(lerp(54, 120, p.come), 172, s), 250, { step: p.come < 0.97 ? now * 5 : null, sit: s, seat: 13, legs: s > 0.5 ? 'cross' : 'front', lean: 0.32 * s + b, nod: lerp(0.15, 0.42, s) + b, h1: s > 0.4 ? (p.sob > 0.3 ? [13, -64] : [44, -32]) : undefined, h2: s > 0.4 && p.sob > 0.3 ? [10, -62] : undefined }); }
      });
    },
    /** 六十多年前：两个人，一匹骆驼，一直走 */
    lifeRoad({ now, p }) {
      const v = cam(p, now), W = 900, X = (x) => ((((x - now * 24) % W) + W) % W) - 280; lifeSky(v, now);
      lens(v, 1, () => { flat(220, '#c49a6c'); poly([[-1600, 238], [2000, 238], [2000, 258], [-1600, 258]], '#dcb888'); for (let n = 0; n < 9; n++) (n % 2 ? bush : rock)(X(n * 100), n % 2 ? 232 : 272, 0.6, n % 2 ? '#8f8a5a' : undefined);
        camel(112, 248, 0.95, now, { load: 1, go: 1 }); limb([[158, 172], [206, 200]], '#7a5236', 1.8); abe(262, 248, { step: now * 5.2 }); person('sarah', 206, 248, { step: now * 5.2 + 1.5, k: 0.95, h1: [18, -50] }); S.dust(254, now, 0.2, '250,226,186'); });
    },
    /** 白天黑夜都在走，身边的帐篷往后退 */
    lifeNight({ now, p }) {
      const v = cam(p, now), W = 900, X = (x) => ((((x - now * 24) % W) + W) % W) - 280; sky('night', v, now, { sun: [120, 40, 13], hills: ['#2c3160', '#242850'] });
      lens(v, 0.8, () => { flat(210, '#30325a'); for (let n = 0; n < 3; n++) tent(X(n * 300 + 60), 216, 0.62, 0.8); });
      lens(v, 1, () => { flat(222, '#3b3a5c'); poly([[-1600, 240], [2000, 240], [2000, 260], [-1600, 260]], '#55527a'); for (let n = 0; n < 6; n++) rock(X(n * 150), 274, 0.6, '#5a5878', '#474566'); abe(236, 250, { step: now * 5, nod: 0.12, lean: 0.05 }); person('sarah', 178, 250, { step: now * 5 + 1.5, k: 0.95 }); });
    },
    /** 又搭一次帐篷：一个拉绳，一个敲桩 */
    lifeTent({ now, p }) {
      const v = cam(p, now), q = Math.abs(Math.sin(now * 2.6)); sky('noon', v, now, { sun: [80, 36, 17], hills: ['#b3a290', '#a08c74'] });
      lens(v, 1, () => { flat(220, '#cfa874'); for (let n = 0; n < 16; n++) oval(-240 + RN[n] * 900, 238 + RN[n + 30] * 70, 11, 2.6, '#b58d58'); sheep(382, 232, 0.8, now, undefined, -1, 1); sheep(420, 238, 0.9, now, '#cbb596', 1, 1); tree(-10, 228, 1.1);
        tent(236, 240, 1.35); limb([[136, 240], [108, 246]], '#d8b777', 2); limb([[106, 236], [110, 250]], '#6b4530', 4);
        person('sarah', 74, 250, { sit: 1, seat: 14, lean: 0.3, nod: 0.2, h1: [30, -22 - q * 22], h2: [30, -14] }); limb([[104, 228 - q * 22], [110, 220 - q * 22]], '#7a5236', 3); box(103, 212 - q * 22, 14, 9, '#8c7a6a', 2);
        person('abraham', 366, 250, { face: -1, lean: -0.16, h1: [34, -62], h2: [28, -56] }); limb([[332, 188], [300, 176]], '#d8b777', 2); });
    },
    /** 撒拉抱着刚出生的以撒 */
    lifeBaby({ now, p }) {
      const v = cam(p, now), r = Math.sin(now * 1.3) * 0.05; sky('dusk', v, now, { sun: [330, 130, 18], hills: ['#8a6480', '#74526c'] });
      lens(v, 1, () => { flat(218, '#a87a58'); tent(250, 236, 1.7, 0.8); person('sarah', 190, 250, { sit: 1, seat: 15, lean: 0.06 + r, nod: 0.2 + r, h1: [24, -40], h2: [20, -34] }); put(208, 210, 1, () => { oval(0, 0, 17, 9, '#f2e8d0', -0.2); oval(13, -5, 6, 6, '#b57c55'); limb([[-12, 4], [6, 2]], '#d9c49a', 2.4); }, r); abe(284, 252, { face: -1, lean: 0.16, nod: 0.2 }); });
    },
    /** 希伯仑的帐篷外面，人都站着 */
    camp({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [70, 142, 18], hills: ['#7f5a78', '#6a4a66'] });
      lens(v, 0.75, () => { house(-60, 208, 0.6); house(-26, 206, 0.7); house(8, 208, 0.55); });
      lens(v, 1, () => { flat(218, '#8f6452'); tree(396, 232, 1.35, '#4a5e52', '#3b4d45'); tent(196, 238, 1.5, 0.45); tent(30, 232, 0.9);
        [['servant', 262, -1], ['woman', 292, -1], ['man2', 326, -1], ['woman2', 100, 1], ['man', 66, 1]].forEach(([w, x, f], n) => person(w, x, 248 + (n % 3) * 3, { face: f, nod: 0.42 + Math.sin(now * 0.8 + n) * 0.03, h1: [9, -44], h2: [6, -42] })); });
    },
    /** 高处看这一整片地；plot 1 时脚下有一小块是他的 */
    land({ now, p }) {
      const v = cam(p, now), q = p.plot > 0.5; sky(q ? 'dusk' : 'dawn', v, now, { sun: q ? [120, 116, 20] : [286, 104, 20], hills: null });
      lens(v, 0.22, () => ridge(150, 26, q ? '#8a5f80' : '#b98a98', 0.012, 1)); lens(v, 0.4, () => ridge(172, 24, q ? '#7a5070' : '#a87d84', 0.016, 3)); lens(v, 0.6, () => { ridge(196, 20, q ? '#6c5262' : '#9d8a6c', 0.013, 5); for (let n = 0; n < 26; n++) bush(-300 + n * 38, 200 + RN[n] * 16, 0.22 + RN[n + 9] * 0.16, q ? '#4f5a4c' : '#7a8656'); poly([[30, 230], [110, 196], [130, 196], [80, 230]], q ? '#c98a80' : '#e9d0b0'); });
      lens(v, 0.8, () => { if (!q) return; glow(276, 214, 70, 0.5, '255,220,150'); poly([[226, 226], [250, 204], [312, 204], [326, 226]], '#d8ab5c'); for (let n = 0; n < 6; n++) limb([[234 + n * 15, 224], [256 + n * 10, 206]], '#b58840', 1.5); poly([[308, 208], [312, 186], [328, 180], [344, 192], [346, 210]], '#a08878'); oval(326, 204, 6, 7, '#2a1c22'); for (const x of [230, 250, 272, 294]) tree(x, 206, 0.17); });
      lens(v, 1, () => { poly([[-1500, 900], [-1500, 210], [-60, 214], [90, 226], [190, 246], [330, 262], [1900, 270], [1900, 900]], q ? '#5c4048' : '#8a6a54'); abe(100, 236, { nod: q ? 0.12 : 0 }); });
    },
    /** 希伯仑的城门口：左边亚伯拉罕，右边一排石凳上的赫人 */
    gate({ now, p, s, B }) {
      const v = cam(p, now); sky('day', v, now, { sun: [60, 30, 17], hills: ['#a79a96', '#938278'] });
      lens(v, 0.8, () => { for (const [x, y, k] of [[-190, 220, 1], [-120, 218, 0.85]]) house(x, y, k); box(-60, 96, 560, 150, '#c9a878'); box(500, 60, 900, 190, '#c9a878'); box(-60, 88, 560, 10, '#b08f62'); for (let x = -56; x < 500; x += 26) box(x, 76, 15, 14, '#c9a878', 1); for (let n = 0; n < 40; n++) box(-52 + RN[n] * 540, 104 + RN[n + 40] * 110, 22, 3, 'rgba(110,80,50,.24)', 1); for (const x of [146, 262]) { box(x, 44, 36, 190, '#bd9a6a'); for (let q = 0; q < 3; q++) box(x - 2 + q * 14, 34, 9, 12, '#bd9a6a', 1); } box(182, 84, 80, 150, '#6d5240'); poly([[190, 234], [190, 112], [222, 96], [254, 112], [254, 234]], '#f1dcb0'); house(224, 216, 0.42); });
      lens(v, 1, () => {
        flat(222, '#d3b080'); for (let n = 0; n < 26; n++) oval(-260 + RN[n + 5] * 980, 240 + RN[n + 44] * 60, 11, 2.6, '#bb9562');
        // 进进出出的人停下来听
        const N = (n) => 0.02 + p.nod * (0.16 + 0.16 * Math.sin(now * 3 + n));
        person('woman', 440, 250, { face: -1, nod: N(9) }); person('man2', 470, 252, { face: -1, nod: N(5) });
        // 石凳
        box(262, 224, 150, 22, '#a98c68', 3); box(258, 220, 158, 7, '#c4a67c', 2); limb([[262, 246], [412, 246]], 'rgba(60,40,30,.25)', 3);
        const tn = p.turn; const sit = (w, x, f, n) => person(w, x, 246, { sit: 1, seat: 26, face: f, nod: N(n), h1: p.plead > 0.3 && n !== 3 ? [30, -56 + Math.sin(now * 2 + n) * 3] : undefined });
        sit('heth1', 284, tn > 0.5 && p.up < 0.5 ? 1 : -1, 1); sit('heth2', 352, -1, 2); sit('heth4', 386, -1, 4);
        const u = p.up, dn = p.down, ex = lerp(318, 234, u); person('ephron', ex, 248, { face: -1, sit: 1 - u, seat: 26, step: u > 0.05 && u < 0.95 ? now * 5 : null, lean: 0.25 * dn, nod: dn * 0.24, h1: dn > 0.4 ? [26, -44] : p.open > 0.1 ? [lerp(8, 32, p.open), lerp(-42, -62, p.open)] : [8, -42], h2: p.open > 0.1 && dn < 0.4 ? [lerp(0, -30, p.open), lerp(-42, -60, p.open)] : undefined });
        person('heth3', 20, 250, { nod: N(6) }); person('elder', 56, 246, { nod: N(7), k: 0.96 });
        const c = p.come, w = B.at.includes('往城门口走') ? cl(s / 4.5) : 1, bx = p.bow, st = w < 0.98 ? now * 5 : null, ax = lerp(-40, 134, w * c);
        if (bx > 0.06 || dn > 0.3 || p.ask > 0.3) { person('abraham', ax, 250, { step: st, lean: bx * 1.15 + 0.3 * dn, nod: bx * 0.35 + dn * 0.2, h1: bx > 0.06 ? [lerp(24, 40, bx), lerp(-52, -22, bx)] : dn > 0.3 ? [28, -40] : [lerp(12, 34, p.ask), lerp(-46, -62, p.ask)], h2: bx > 0.06 ? [lerp(18, 34, bx), lerp(-50, -20, bx)] : p.ask > 0.3 ? [lerp(8, 28, p.ask), lerp(-44, -52, p.ask)] : undefined }); limb([[106, 252], [84, 176]], '#8a5a34', 3); } else abe(ax, 250, { step: st, nod: 0.1 });
        if (dn > 0.02) fade(cl(dn * 2), () => scales(186, 262, 0.6, 1, 6));
      });
    },
    get gateUp() { return this.gate; }, get fieldWalk() { return this.field; }, get fieldDusk() { return this.field; }, get fieldAsk() { return this.field; }, get fieldShut() { return this.field; },
    /** 麦比拉的田：左边远处是幔利的大树和帐篷，右边尽头是石头山脚下的洞 */
    field({ now, p }) {
      const v = cam(p, now), D = p.dusk > 0.5; sky(D ? 'dusk' : 'noon', v, now, { sun: D ? [70, 140, 19] : [90, 34, 17], hills: D ? ['#84607c', '#6d4d68'] : ['#aea592', '#98917a'] });
      lens(v, 0.6, () => { flat(206, D ? '#8a6656' : '#b9a873'); for (const [x, k] of [[-70, 0.55], [-20, 0.7], [34, 0.6]]) tree(x, 212, k); tent(4, 214, 0.36); tent(70, 214, 0.3); });
      lens(v, 1, () => {
        const e = D ? '#a5784c' : '#cfa95e', r = D ? '#7f6a70' : '#a8957e', r2 = D ? '#66545e' : '#8a7863'; flat(216, D ? '#8f6850' : '#bda168');
        poly([[290, 226], [296, 176], [322, 150], [356, 142], [400, 120], [470, 112], [1900, 90], [1900, 260], [290, 238]], r); poly([[398, 236], [384, 178], [420, 140], [470, 112], [1900, 90], [1900, 260]], r2); for (const [x, y] of [[320, 168], [404, 168], [440, 200], [430, 150]]) limb([[x, y], [x + 16, y - 5]], r2, 3);
        poly([[298, 236], [300, 204], [312, 186], [330, 182], [346, 194], [352, 236]], '#2a1c24');
        for (const [x, y, k] of [[26, 226, 0.95], [100, 222, 0.9], [176, 222, 0.95], [246, 222, 0.8], [430, 236, 1]]) tree(x, y, k, D ? '#4c5e50' : '#4d7f58', D ? '#3c4c44' : '#3c6a4a');
        poly([[10, 232], [288, 232], [330, 330], [-60, 330]], e); for (let n = 0; n < 13; n++) limb([[24 + n * 21, 234], [-40 + n * 30, 328]], D ? '#8a5f3c' : '#b0873f', 2.2);
        if (p.hi > 0.01) { glow(324, 208, 60, 0.75 * (1 - 0.6 * p.hi), '255,226,150'); fade(p.hi * (0.4 + 0.12 * Math.sin(now * 2)), () => poly([[10, 232], [288, 232], [330, 330], [-60, 330]], '#ffe9a0')); }
        // 四围的边界：一块一块石头亮起来
        const m = 26; for (let n = 0; n < m; n++) { const a = ramp(p.own, n / m, n / m + 0.1); if (a < 0.02) continue; const t = n / m; const [x, y] = t < 0.4 ? [lerp(8, 290, t / 0.4), 232] : t < 0.6 ? [lerp(290, 330, (t - 0.4) / 0.2), lerp(232, 312, (t - 0.4) / 0.2)] : t < 0.8 ? [lerp(330, -60, (t - 0.6) / 0.2), 314] : [lerp(-60, 8, (t - 0.8) / 0.2), lerp(312, 232, (t - 0.8) / 0.2)]; glow(x, y - 3, 14, 0.4 * a * (1 - p.dusk)); oval(x, y - 3 * a, 7, 5, D ? '#b8a08c' : '#efe2c0'); }
        const k = p.walk; if (k > 0.01 && k < 1.6) { const x = lerp(20, 206, cl(k)), st = now * 4; person('servant', x - 60, 250, { step: st, h1: [22, -46] }); person('man2', x + 34, 250, { step: st + 1, h1: [18, -46], h2: [-14, -46] }); litter(x, 206, 0.98); for (let n = 0; n < 4; n++) { const sx = x - 40 + ((((n * 34 - now * 22) % 110) + 110) % 110) * 0.8; poly([[sx - 7, 196], [sx + 7, 196], [sx + 3, 214], [sx - 11, 214]], 'rgba(40,60,50,.28)'); } abe(x + 84, 251, { step: st + 2, nod: 0.3 }); person('woman', x - 98, 252, { step: st + 3, nod: 0.4, h1: [10, -56] }); person('isaac', x - 130, 252, { step: st + 4, nod: 0.36 }); }
        const h = p.shut; if (h > 0.01) { const x = lerp(262, 325, h); put(x, 212, 1, () => { oval(0, 0, 38, 36, '#b3a08a'); oval(7, 6, 28, 27, '#9d8a76'); limb([[-14, -12], [-2, -16]], '#8a7863', 3); limb([[4, 10], [14, 6]], '#8a7863', 3); }, h * 2.2); if (p.sit < 0.5) { person('servant', x - 52, 250, { lean: 0.42, h1: [32, -46], h2: [28, -38] }); person('man2', x - 76, 252, { lean: 0.36, h1: [34, -48] }); } }
        if (p.sit > 0.5) { person('abraham', 156, 262, { sit: 1, seat: 13, legs: 'cross', lean: 0.18, nod: 0.36, h1: [32, -36], h2: [22, -28] }); oval(189, 224, 6.4, 3.8, '#6b4632'); for (let n = 0; n < 4; n++) { const u = (((now * 0.5 + n / 4) % 1) + 1) % 1; oval(188 + n * 1.4, 228 + u * 26, 1.3, 1.3, '#7d543c'); } limb([[124, 264], [92, 252]], '#8a5a34', 3); }
      });
    },
    /** 幔利：树下三个客人，撒拉在帐篷门后笑 */
    mamre({ now, p }) {
      const v = cam(p, now), q = Math.sin(now * 6) * 0.04 * p.laugh; sky('noon', v, now, { sun: [330, 30, 17], hills: ['#b0a690', '#9c9274'] });
      lens(v, 1, () => { flat(218, '#c4a468'); tree(330, 236, 1.9, '#4d7f58', '#3c6a4a'); oval(320, 248, 130, 16, 'rgba(70,70,40,.22)');
        for (const [w, x, f] of [['man', 286, 1], ['servant', 384, -1], ['brother2', 334, 1]]) person(w, x, 250, { sit: 1, seat: 13, legs: 'cross', face: f, k: 0.86, h1: [26, -34] }); poly([[302, 254], [356, 254], [350, 262], [308, 262]], '#e6d8b4'); for (const x of [318, 336]) oval(x, 254, 8, 3.4, '#d9a860'); person('abraham', 236, 250, { k: 0.88, lean: 0.12, h1: [30, -52] });
        tent(92, 246, 1.75); person('sarah', 118, 247, { lean: 0.1 + q, nod: 0.12 + q, h1: [15, -88 + q * 20], h2: [10, -56] }); poly([[60, 246], [66, 178], [104, 176], [108, 246]], '#5d4a50'); limb([[104, 176], [108, 246]], '#8a7060', 3); });
    },
    /** 天平的近景 */
    scale({ now, p }) {
      const v = cam(p, now); S.wash(['#c2a172', '#d8bb8a']); lens(v, 0.7, () => { for (let r = 0; r < 7; r++) for (let n = -8; n < 18; n++) box(n * 56 + (r % 2) * 26, r * 32, 53, 29, RN[(n + 8) * 7 + r] > 0.5 ? '#b99668' : '#c5a374', 2); });
      lens(v, 1, () => { flat(222, '#cda878'); person('heth2', 312, 236, { face: -1, k: 1.05, nod: 0.3, lean: 0.06 }); const q = cl(p.n % 1 * 2) * (p.n < 5.9 ? 1 : 0); person('abraham', 92, 258, { k: 1.15, sit: 1, seat: 15, lean: 0.34, nod: 0.24, h1: [lerp(38, 48, q), -52], h2: [30, -28] }); person('ephron', 342, 262, { k: 1.15, face: -1, sit: 1, seat: 15, lean: 0.2, nod: 0.24, h1: [28, -30] });
        scales(214, 262, 1.15, lerp(-0.9, 0.15, p.n / 6), p.n); poly([[126, 268], [166, 262], [176, 270], [138, 276]], '#8a5a3a'); for (let n = 0; n < 5; n++) if (n + 1.2 > p.n * 0.7) oval(140 + n * 7, 266 - (n % 2) * 3, 4.4, 3, '#dfe5ea'); });
    },
    /** 洞里：一盏灯，蓝布，洞口外面的光 */
    cave({ now, p }) {
      const v = cam(p, now); S.wash(['#17111a', '#2e2230']); lens(v, 0.85, () => { for (let n = 0; n < 18; n++) { const x = -260 + n * 52; poly([[x, -200], [x + 60, -200], [x + 34, 30 + RN[n] * 60]], n % 2 ? '#241a26' : '#1e1520'); } glow(24, 170, 170, 0.6, '255,232,180'); poly([[-10, 226], [-4, 156], [18, 130], [44, 138], [58, 170], [62, 226]], '#f6e2b2'); });
      const lx = lerp(lerp(70, 190, p.in), 296, p.set), ly = lerp(200, 226, p.set); lens(v, 1, () => {
        flat(222, '#3c2c34'); poly([[-10, 224], [62, 224], [130, 300], [-60, 300]], 'rgba(246,226,178,.2)'); glow(lx, ly, 190, 0.6, '255,190,110'); poly([[176, 246], [186, 224], [330, 222], [344, 248]], '#5a4650'); poly([[330, 222], [344, 248], [352, 246], [338, 220]], '#483742'); fade(ramp(p.in, 0.5, 1) * 1, () => { poly([[192, 212], [318, 210], [322, 226], [188, 226]], '#7f9fb8'); poly([[188, 226], [322, 226], [318, 233], [192, 233]], '#5f7f98'); limb([[190, 222], [321, 222]], '#e9dcc0', 2.2); limb([[193, 212], [317, 210]], '#c9d8e2', 3); });
        const ax = lerp(lerp(26, 148, p.in), 156, p.set), low = Math.sin(Math.PI * cl(p.in)) * 0.5; person('abraham', ax, 254, { step: p.in > 0.02 && p.in < 0.96 ? now * 4 : null, lean: 0.12 + low * 0.6, nod: 0.2 + 0.2 * p.set, h1: p.set > 0.5 ? [12, -48] : [40, -56 + low * 14], h2: p.set > 0.5 ? [9, -46] : undefined }); if (p.set < 0.5) oil(ax + 44, 254 - 54 + low * 16, 1, now); else { oil(300, 208, 1.1, now); }
      });
    },
    /** 夜里的营地：别的帐篷一顶一顶亮起来，中间那顶是黑的 */
    lamps({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [330, 44, 13], hills: ['#2c3160', '#242850'] });
      const L = (n) => ramp(p.lit, n * 0.17, n * 0.17 + 0.2); lens(v, 0.8, () => { flat(212, '#34345a'); tent(-60, 216, 0.7, L(1)); tent(62, 212, 0.6, L(3)); tent(352, 212, 0.66, L(2)); tent(470, 222, 0.85, L(4)); });
      lens(v, 1, () => { flat(224, '#3a3858'); tree(20, 236, 1.3, '#2c3f4c', '#233340'); tent(212, 244, 1.4, 0, '#38303f', '#2a2433'); tent(-60, 252, 1.1, L(0)); tent(430, 254, 1.1, L(4)); if (p.son > 0.02) person('isaac', lerp(420, 322, p.son), 256, { face: -1, step: p.son < 0.96 ? now * 4 : null, nod: 0.24 }); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
