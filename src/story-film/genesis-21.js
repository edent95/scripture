// 《创世记》第 21 章，「讲成故事」的写法：以撒出生，全家都笑；另一个儿子以实玛利和母亲夏甲被送进旷野；一口看不见的井；七只母羊羔。
// 亚伯拉罕的家在左，旷野往右。演员与布景在 bible-stage.js；p 里的 cx、cy、z 是镜头。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';

const BUSH = { cx: 240, cy: 160, z: 1.3, hx: 250, kneel: 1, light: 0, eyes: 0, sob: 0, stir: 0, up: 0, drink: 0 };
const TREE = { cx: 200, cy: 150, z: 1.2, grow: 0.16, kid: 0, pray: 0, pour: 0, plant: 1, light: 0, night: 0 };
const START = {
  birth: { cx: 200, cy: 150, z: 1.1, look: 0, cry: 0, give: 0, lift: 0 },
  door: { cx: 220, cy: 160, z: 1.2, crowd: 0, eighth: 1 },
  lamb: { cx: 200, cy: 170, z: 1.3 },
  feast: { cx: 200, cy: 150, z: 1, hag: 0, laugh: 0, bowl: 0, sar: 0, point: 0, still: 0 },
  embers: { cx: 200, cy: 160, z: 1.2, fire: 1, light: 0, right: 0 },
  leave: { cx: 170, cy: 170, z: 1.6, fill: 1, on: 0, go: 0 },
  wander: { cx: 200, cy: 150, z: 1, offer: 0, tip: 0 },
  bush: BUSH,
  archer: { cx: 200, cy: 150, z: 1.1 }, bride: { cx: 200, cy: 155, z: 1.2 },
  king: { cx: 220, cy: 150, z: 1, come: 0, vow: 0, point: 0, open: 0, ask: 0 },
  pact: { cx: 200, cy: 155, z: 1.1, apart: 0, bend: 0, hand: 0, swear: 0 },
  tree: TREE, treeNight: { ...TREE, grow: 1, kid: 1, plant: 0, night: 1 },
};
export const BEATS = chain(START, [
  ['那天夜里，他一直站在帐篷外面', 'birth', 7, { z: 0.92, cx: 205, cy: 142 }],
  ['女人们进进出出', 'birth', 6, { cx: 172, cy: 176, z: 1.9 }],
  ['他们离开家乡已经二十五年', 'birth', 7, { cx: 292, cy: 122, z: 1.35, look: 1 }],
  ['里面响起了孩子的哭声', 'birth', 5, { cx: 226, cy: 160, z: 1.5, look: 0, cry: 1 }],
  ['亚伯拉罕用两只手接过来', 'birth', 7, { cx: 300, cy: 178, z: 2.7, give: 1, cry: 0.4 }],
  ['他给儿子起名叫以撒', 'birth', 7, { cx: 306, cy: 138, z: 1.5, lift: 1 }],
  ['第八天，他照上帝吩咐的', 'door', 6, { cx: 230, cy: 152, z: 1.1 }],
  ['撒拉抱着孩子坐在帐篷门口', 'door', 7, { eighth: 0, crowd: 1, cx: 196, cy: 184, z: 2.1 }],
  ['来看孩子的人站了一圈', 'door', 7, { cx: 226, cy: 158, z: 1.15 }],
  ['孩子会爬了，会站了', 'lamb', 8, { z: 1.75, cy: 192 }],
  ['断奶那一天', 'feast', 7, { z: 0.8, cx: 215, cy: 142 }],
  ['大家把以撒举得高高的', 'feast', 7, { cx: 122, cy: 132, z: 1.45 }],
  ['人群的那一头', 'feast', 5, { cx: 330, cy: 158, z: 1.15 }],
  ['那个孩子叫以实玛利', 'feast', 7, { hag: 1, cx: 404, cy: 168, z: 1.95 }],
  ['撒拉看见他', 'feast', 7, { laugh: 1, cx: 344, cy: 160, z: 1.4 }],
  ['撒拉自己不笑了', 'feast', 5, { bowl: 1, laugh: 0, cx: 290, cy: 180, z: 2.9 }],
  ['她穿过人群，走到亚伯拉罕面前', 'feast', 6, { sar: 1, point: 1, cx: 150, cy: 160, z: 1.65 }],
  ['不可以和我的儿子以撒一起继承产业', 'feast', 6, { still: 1, cx: 250, cy: 150, z: 0.95 }],
  ['她没有说夏甲的名字', 'feast', 6, { point: 0, still: 1, cx: 404, cy: 156, z: 2.4 }],
  ['客人都走了', 'embers', 7, { z: 1.7, cx: 196, cy: 184 }],
  ['两个都是他的儿子', 'embers', 6, { z: 0.74, cx: 204, cy: 140 }],
  ['不要为这孩子和你的使女难受', 'embers', 9, { light: 1, z: 1.35, cx: 180, cy: 150 }],
  ['我也要使他成为一国', 'embers', 7, { right: 1, cx: 340, cy: 158, z: 1.25 }],
  ['一直坐到火灭了', 'embers', 6, { light: 0, right: 0, fire: 0.06, cx: 212, cy: 206, z: 2.6 }],
  ['天刚亮，他起来了', 'leave', 6, { cx: 150, cy: 200, z: 2.3 }],
  ['他把皮袋搭在夏甲肩上', 'leave', 6, { fill: 0, on: 1, cx: 198, cy: 164, z: 2.1 }],
  ['那天早上，没有一句送别的话', 'leave', 6, { cx: 210, cy: 146, z: 0.95 }],
  ['夏甲带着儿子走了', 'leave', 9, { go: 1, cx: 262, cy: 150, z: 1.15 }],
  ['旷野里没有路', 'wander', 7, { z: 0.72, cx: 200, cy: 128 }],
  ['水越来越少', 'wander', 6, { offer: 1, cx: 214, cy: 176, z: 2 }],
  ['太阳升到头顶', 'wander', 7, { offer: 0, tip: 1, cx: 212, cy: 182, z: 3 }],
  ['以实玛利走不动了', 'bush', 6, { cx: 296, cy: 200, z: 1.9 }],
  ['然后她走开了', 'bush', 8, { hx: 40, kneel: 1, cx: 172, cy: 156, z: 0.88 }],
  ['她放声大哭', 'bush', 6, { sob: 1, cx: 52, cy: 192, z: 2.1 }],
  ['哭出声的是她', 'bush', 7, { stir: 1, cx: 330, cy: 214, z: 2.4 }],
  ['有声音从天上叫她', 'bush', 6, { light: 1, sob: 0.2, stir: 0.3, cx: 70, cy: 150, z: 1.2 }],
  ['夏甲抬起头', 'bush', 6, { up: 1, sob: 0, cx: 50, cy: 182, z: 2.6 }],
  ['起来，把孩子扶起来', 'bush', 7, { kneel: 0, up: 0.6, cx: 190, cy: 150, z: 0.95 }],
  ['她就看见一口水井', 'bush', 7, { eyes: 1, light: 0.5, up: 0, cx: -24, cy: 168, z: 1.45 }],
  ['她跑过去，把皮袋', 'bush', 6, { hx: -52, kneel: 0, light: 0, cx: -76, cy: 200, z: 2.3 }],
  ['她又跑回来，扶起儿子的头', 'bush', 7, { hx: 256, kneel: 1, drink: 1, cx: 306, cy: 198, z: 1.9 }],
  ['他的手动了，抓住了皮袋', 'bush', 6, { stir: 1, cx: 320, cy: 214, z: 3.1 }],
  ['后来他在旷野里长大', 'archer', 7, { z: 1.25, cx: 190, cy: 152 }],
  ['他的母亲从埃及给他娶来', 'bride', 7, { z: 1.1, cy: 150 }],
  ['有一天，远处扬起一片尘土', 'king', 7, { come: 1, z: 0.88, cx: 220, cy: 142 }],
  ['王看了看羊群', 'king', 6, { cx: 262, cy: 152, z: 1.75 }],
  ['所以他要亚伯拉罕当面发誓', 'king', 6, { ask: 1, cx: 208, cy: 156, z: 1.35 }],
  ['「我起誓。」', 'king', 5, { ask: 0, vow: 1, cx: 156, cy: 140, z: 2.2 }],
  ['他指着一口井', 'king', 7, { vow: 0, point: 1, cx: 20, cy: 154, z: 1.1 }],
  ['我不知道是谁做的这事', 'king', 6, { open: 1, cx: 254, cy: 160, z: 2.1 }],
  ['亚伯拉罕送给王羊和牛', 'pact', 7, { z: 0.9, cx: 215, cy: 146 }],
  ['挑出七只母羊羔', 'pact', 7, { apart: 1, cx: 60, cy: 186, z: 1.4 }],
  ['王看不懂', 'pact', 5, { bend: 1, cx: 176, cy: 160, z: 1.8 }],
  ['替我作证', 'pact', 7, { bend: 0, hand: 1, cx: 200, cy: 182, z: 2.5 }],
  ['那地方从此叫别是巴', 'pact', 7, { hand: 0, swear: 1, cx: 208, cy: 142, z: 0.8 }],
  ['亚伯拉罕在别是巴栽了一棵柽柳', 'tree', 7, { cx: 196, cy: 200, z: 2 }],
  ['他在那里祷告', 'tree', 7, { plant: 0, pray: 1, cx: 190, cy: 146, z: 1.05 }],
  ['树很小，还没有以撒高', 'tree', 7, { pray: 0, pour: 1, cx: 226, cy: 196, z: 1.9 }],
  ['树长高了，以撒也长高了', 'tree', 9, { grow: 1, kid: 1, pour: 0, cx: 210, cy: 138, z: 0.9 }],
  ['亚伯拉罕身边的儿子', 'tree', 6, { cx: 176, cy: 168, z: 1.8 }],
  ['后来有一天，那个声音', 'treeNight', 8, { light: 1, cx: 190, cy: 140, z: 1.1 }],
]);

const F = FOLK, dress = (f, cloth, shade, more = {}) => ({ ...f, cloth, top: cloth, shade, ...more });
const MORE = {
  ishmael: { ...F.jacob, skin: '#9a623f', hair: '#1d1518', top: '#d98f4a', cloth: '#d98f4a', shade: '#b06f34', sash: '#5b3a2a' }, // 和第 17 章一样
  ishmaelman: { ...F.jacob, skin: '#9a623f', hair: '#1d1518', top: '#d98f4a', cloth: '#d98f4a', shade: '#b06f34', sash: '#5b3a2a', beard: '#1d1518', gown: 0 },
  hagarold: { ...F.hagar, hair: '#cfc6ba' }, bride: dress(F.egyptwoman, '#f1ead8', '#cfc6ae', { sash: '#2f8f8a', wrap: '#8fc7c2', band: '#2f8f8a' }),
  abimelech: dress(F.ninevehking, '#5a4a8a', '#43366c', { sash: '#e0a040', beard: '#3a2a22', skin: '#a26a44' }), phicol: dress(F.soldier, '#4f6f7a', '#3a555f', { turban: '#c9a26a', sash: '#b8433a', beard: '#1d1518' }),
};

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, tent, sheep, well, jar, bush, rock, blaze, dust, donkey, heldBow, above, soldier } = S;
  const dark = (a, c = '14,12,40') => { if (a > 0.01) { g.fillStyle = `rgba(${c},${a})`; g.fillRect(-1700, -900, 3900, 2300); } };
  const shade = (x, y, w = 22) => oval(x, y + 1, w, 4, 'rgba(50,30,36,.2)');
  const man = (who, x, y, o) => { shade(x, y); person(who, x, y, o); };
  /** 襁褓里的孩子，头朝右 */
  const baby = (x, y, k = 1, rot = 0) => put(x, y, k, () => { oval(13, -2, 6.4, 6.6, '#b07850'); oval(14, -5.4, 5.4, 3.4, '#2f2019'); oval(-3, 0, 15, 8.4, '#f4ecd6'); limb([[-13, -3], [6, 5]], '#8fb8a8', 2.4); limb([[-5, -7], [9, 2]], '#8fb8a8', 2.4); }, rot);
  /** 装水的皮袋，袋口在 (x, y)，往下垂；full 装了多少 */
  const skin = (x, y, k = 1, full = 1, rot = 0) => put(x, y, k, () => { const w = lerp(6, 14, full); g.beginPath(); g.moveTo(-3, 0); g.quadraticCurveTo(-w * 1.3, 10, -w, 26); g.quadraticCurveTo(-w * 0.6, 38, 0, 38); g.quadraticCurveTo(w * 0.7, 38, w, 26); g.quadraticCurveTo(w * 1.2, 10, 3, 0); g.closePath(); g.fillStyle = '#7a4a30'; g.fill(); limb([[-w * 0.4, 14], [-w * 0.5, 28]], '#9a6644', 2.4); limb([[-4, 1], [4, 1]], '#e0b878', 3); }, rot);
  const cow = (x, y, k, now, c = '#a8683f', d = '#8a5230', face = 1) => put(x, y, k, () => { for (const [u, q] of [[-22, d], [16, d], [-16, c], [22, c]]) limb([[u, -26], [u, -1]], q, 6); oval(0, -36, 30, 14, c); oval(-6, -36, 10, 8, '#ead9bb'); limb([[-29, -40], [-34, -16]], d, 3); limb([[24, -42], [36, -44 + Math.sin(now + x)]], c, 12); oval(42, -41 + Math.sin(now + x), 8, 6.4, c); limb([[34, -51], [32, -60], [38, -64]], '#f1e6cc', 3); }, 0, face);
  const ground = (y, c, d, o = 0) => { flat(y, c); for (let n = 0; n < 30; n++) oval(-300 + RN[n + o] * 1050, y + 12 + RN[n + 40 + o] * 90, 10, 2.4, d); };
  /** 柽柳：细叶子像羽毛，一条条垂下来 */
  const tamarisk = (x, y, k, now, c = ['#7f9c82', '#9db594', '#c9a0a0'], bark = '#6b4a3a') => put(x, y, k, () => {
    limb([[0, 0], [-4, -40], [5, -78], [0, -108]], bark, 8); limb([[-3, -44], [-20, -104]], bark, 5); limb([[4, -62], [24, -108]], bark, 5);
    for (let n = 0; n < 26; n++) { const t = Math.PI * (0.04 + 0.92 * (n / 25)), r = 44 + RN[n] * 34, w = Math.sin(now * 0.9 + n) * 3, bx = -Math.cos(t) * 26, by = -96 - Math.sin(t) * 22, ex = -Math.cos(t) * r + w, ey = -92 - Math.sin(t) * r * 0.92 + 16; g.beginPath(); g.moveTo(bx * 0.5, by + 14); g.quadraticCurveTo(bx * 1.6, by - 18, ex, ey); g.strokeStyle = c[n % 2]; g.lineWidth = 8.5; g.lineCap = 'round'; g.stroke(); limb([[ex, ey], [ex - Math.cos(t) * 5 + w * 0.6, ey + 15]], c[n % 3], 5); }
    for (let n = 0; n < 9; n++) oval(-32 + n * 8, -108 - RN[n + 7] * 26, 14, 11, c[n % 2]);
  });
  const near = (x, y) => Math.abs(x - y) > 2.5;

  return {
    /** 夜里的帐篷：女人在里面忙，亚伯拉罕在外面等；孩子抱出来 */
    birth({ now, s, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [352, 34, 13], hills: ['#2b3060', '#232650'] });
      lens(v, 1, () => {
        ground(222, '#3a3656', 'rgba(14,10,34,.25)'); tent(-150, 228, 1.6, 0); tent(118, 236, 2.3, 1); glow(158, 214, 120, 0.25 + 0.35 * p.cry * (0.7 + 0.3 * Math.sin(now * 4)), '255,206,130');
        const q = Math.sin(now * 0.8) * 14; person('woman2', 140 + q * 0.4, 234, { k: 0.74, h1: [20, -40], nod: 0.2 }); if (p.give < 0.5) person('woman', 176 - q, 236, { k: 0.78, face: q > 0 ? -1 : 1, step: now * 3, h1: [20, -48] });
        const w = p.give, bx = lerp(170, 262, w); if (w > 0.03) { man('woman', bx, 243, { k: 0.95, step: near(w, 1) && w < 0.97 ? now * 6 : null, h1: [22, -54], h2: [18, -50] }); if (w < 0.8) baby(bx + 20, 189, 1); }
        const has = w >= 0.8, up = p.lift, pace = p.look < 0.5 && w < 0.05 && p.cry < 0.3 ? Math.sin(now * 0.7) * 16 : 0;
        man('abraham', 308 + pace, 244, { face: -1, nod: lerp(0.02, -0.4, Math.max(p.look, up * 0.7)) + (has && up < 0.4 ? 0.3 : 0), h1: has ? [lerp(22, 14, up), lerp(-58, -112, up)] : p.cry > 0.4 ? [16, -58] : undefined, h2: has ? [lerp(16, 24, up), lerp(-54, -108, up)] : undefined });
        if (has) baby(lerp(286, 289, up), lerp(181, 126, up), 1, Math.sin(now * 2) * 0.05); if (up > 0.2) glow(289, 126, 60, 0.4 * up, '255,232,180');
      });
    },
    /** 白天的帐篷门口：第八天；撒拉抱着孩子，来道喜的人 */
    door({ now, p }) {
      const v = cam(p, now), c = p.crowd; sky(p.eighth > 0.5 ? 'dawn' : 'day', v, now, { sun: p.eighth > 0.5 ? [330, 128, 18] : [340, 30, 17], hills: ['#b3a08e', '#a08a72'] });
      lens(v, 1, () => {
        ground(220, '#cfa972', 'rgba(120,80,50,.18)'); tent(-140, 226, 1.5); tent(108, 236, 2.4, 0.12, '#5a464a', '#43343a'); poly([[140, 246], [262, 246], [280, 262], [124, 262]], '#b8574a'); limb([[134, 254], [272, 254]], '#ecc07a', 2.4);
        const L = Math.sin(now * 6) * 0.04 * c;
        if (p.eighth > 0.5) { man('sarah', 190, 246, { nod: 0.2, h1: [22, -50] }); man('abraham', 268, 247, { face: -1, nod: 0.28, h1: [22, -56], h2: [16, -52] }); baby(246, 192, 1.05); poly([[232, 198], [262, 198], [258, 218], [238, 216]], '#fbf5e6'); } else {
          person('sarah', 190, 252, { sit: 1, seat: 12, legs: 'cross', nod: 0.18 + L * 2, lean: 0.06 + L, h1: [24, -34], h2: [20, -30] }); baby(207, 219 + L * 20, 1.1, -0.15);
          fade(c, () => { man('woman', 282, 246, { face: -1, lean: 0.22 + L, nod: 0.12, h1: [20, -62] }); man('elder', 326, 248, { face: -1, nod: L * 2 }); man('child', 252, 250, { face: -1, k: 0.62, h1: [16, -50] }); man('man2', 368, 247, { face: -1, h1: [14, -74 + Math.sin(now * 5) * 4], h2: [18, -72] }); man('woman2', 98, 247, { lean: 0.14 - L, h1: [22, -56] }); man('abraham', 142, 244, { nod: 0.16, lean: 0.05 - L }); });
        }
      });
    },
    /** 学走路：抓着羊毛 */
    lamb({ s, now, p }) {
      const u = cl(s / 7.6), x = lerp(120, 250, u), v = { cx: lerp(p.cx - 40, x + 6, ramp(s, 0, 2.5)), cy: p.cy, z: p.z }; sky('day', v, now, { sun: [330, 30, 17], hills: ['#a9b08e', '#8f9a70'] });
      lens(v, 1, () => {
        flat(220, '#b7b06e'); for (let n = 0; n < 60; n++) { const a = -300 + RN[n] * 1000, y = 226 + RN[n + 60] * 70; limb([[a, y], [a + 2 + Math.sin(now + n), y - 8]], n % 3 ? '#96985a' : '#d6cb86', 1.8); } tent(-40, 224, 1.3); for (const [a, k] of [[70, 0.8], [330, 0.9], [392, 0.8], [440, 0.9]]) sheep(a, 230, k, now, '#f2ead9', a > 350 ? -1 : 1, 0.9);
        man('sarah', x - 74, 248, { lean: 0.42, nod: -0.2, step: now * 3, h1: [38, -48 + Math.sin(now * 2) * 3], h2: [34, -44] }); shade(x + 32, 250, 26);
        sheep(x + 32, 250 - Math.abs(Math.sin(now * 3)) * 1.2, 1.55, now, '#f6efdf'); person('isaac', x - 6, 252, { k: 0.44, step: now * 4.4, lean: 0.12 + Math.sin(now * 2.2) * 0.08, h1: [30, -56], h2: [26, -52] });
      });
    },
    /** 断奶的筵席。左边亚伯拉罕和以撒，右边以实玛利和夏甲 */
    feast({ now, p, s }) {
      const v = cam(p, now), J = (n) => Math.sin(now * 3.2 + n) * 0.05 * (1 - p.still); sky('dusk', v, now, { sun: [80, 142, 19], hills: ['#8a5a74', '#74496a'] });
      lens(v, 1, () => {
        ground(218, '#b57e58', 'rgba(80,40,50,.18)'); tent(-130, 224, 1.7, 0.7); tent(560, 224, 1.7, 0.5); tent(208, 220, 1.3, 0.4, '#5c4246', '#443138');
        for (const [w, x, f] of [['man2', 34, 1], ['woman2', 218, -1], ['elder', 250, -1], ['servant', 552, -1], ['woman', 590, -1]]) person(w, x, 232, { k: 0.86, face: f, nod: J(x), h1: [18, -62 + Math.sin(now * 4 + x) * 4 * (1 - p.still)] });
        // 烤肉的火
        limb([[206, 244], [214, 200]], '#5a3a2a', 3.4); limb([[262, 244], [254, 200]], '#5a3a2a', 3.4); limb([[200, 204], [268, 204]], '#5a3a2a', 3); oval(234, 204, 19, 8, '#9a4f2c'); oval(230, 201, 11, 3, '#c47a44'); blaze(234, 246, 30, 24, now);
        // 以撒在几个人手里传
        const turn = (1 - Math.cos(Math.max(0, s) * 0.8)) / 2, H = [62, 126], ix = p.sar > 0.1 ? 62 : lerp(H[0], H[1], turn), hold = (x) => cl(1 - Math.abs(ix - x) / 40), iy = 246 - 104 - Math.sin(Math.PI * cl((ix - 62) / 64)) * 12;
        const arms = (x, f) => { const h = hold(x); return { h1: [lerp(20, 8, h), lerp(-62, -104, h)], h2: [lerp(14, -4, h), lerp(-58, -104, h)], nod: -0.25 * h, face: f }; };
        man('man', 62, 246, arms(62, 1)); if (p.sar < 0.1) person('isaac', ix + 1, iy + 6, { k: 0.44, h1: [16, -88 + Math.sin(now * 6) * 8], h2: [-14, -86 - Math.sin(now * 6) * 8] }); else person('isaac', 63, 148, { k: 0.44, h1: [14, -70] });
        const face = p.sar > 0.4; man('abraham', 126, 247, face ? { nod: 0.08 + 0.2 * p.still, lean: 0 } : arms(126, -1));
        const sx = lerp(290, 178, p.sar); 
        // 右边：以实玛利笑得直不起腰
        const gig = Math.sin(now * 8) * 0.07 * p.laugh, hd = 0.32 * p.still; man('hagar', lerp(462, 436, p.hag), 246, { face: -1, nod: 0.08 + hd, step: p.hag > 0.03 && p.hag < 0.97 ? now * 5 : null, h1: p.hag > 0.9 ? [24, -70] : [14, -46] }); man('ishmael', 396, 248, { k: 0.93, face: -1, lean: 0.2 * p.laugh + gig, nod: (p.laugh ? -0.12 : 0.02) + gig + hd, h1: p.laugh > 0.3 ? [14, -54] : p.still > 0.5 ? undefined : [18, -72 + Math.sin(now * 5) * 5], h2: p.laugh > 0.3 ? [16, -50] : undefined }); if (p.hag > 0.9) oval(411, 177, 4, 3.6, F.hagar.skin);
        const b = p.bowl, sw = p.sar > 0.03 && p.sar < 0.97; man('sarah', sx, 247, { face: p.sar > 0.05 ? -1 : 1, step: sw ? now * 6 : null, lean: 0.05, nod: 0.06, h1: p.sar > 0.1 ? [20, -64] : [22, lerp(-62, -48, b)], h2: p.point > 0.3 && p.sar > 0.5 ? [-36, -76] : undefined });
        if (p.sar < 0.1) { put(sx + 25, 247 - lerp(64, 50, b), 1, () => { poly([[-9, -5], [9, -5], [5, 4], [-5, 4]], '#b5653c'); limb([[-9, -5], [9, -5]], '#e8b478', 2); if (b < 0.4) oval(0, -5, 7, 1.6, '#fbf5e6'); }, b * 1.05); if (b > 0.4) { for (let n = 0; n < 4; n++) { const t = (now * 1.3 + n / 4) % 1; oval(sx + 33, 203 + t * 42, 1.8, 3, '#fbf5e6'); } oval(sx + 34, 249, 12 * b, 2.6, '#f4ecd6'); } }
      });
      dark(0.18 * p.still, '40,22,56');
    },
    /** 席散以后：快灭的火，两顶亮着灯的帐篷 */
    embers({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [250, 24, 12], hills: ['#2b3060', '#232650'] });
      lens(v, 1, () => {
        ground(220, '#37334f', 'rgba(14,10,34,.28)'); tent(-34, 228, 1.6, 0.8); tent(410, 228, 1.6, 0.8); if (p.right > 0.02) above(440, 210, p.right, now);
        person('sarah', -4, 226, { sit: 1, seat: 9, legs: 'cross', k: 0.62, nod: 0.3, h1: [20, -30] }); baby(8, 209, 0.75); person('hagar', 428, 226, { sit: 1, seat: 9, legs: 'cross', k: 0.62, nod: 0.3 }); put(458, 225, 0.5, () => person('ishmael', 0, 0, {}), Math.PI / 2, -1);
        if (p.light > 0.02) above(180, 200, p.light, now); for (const x of [120, 150, 262, 290]) box(x, 252 + (x % 7), 12, 3, '#6a4a4a', 1);
        const f = p.fire; for (let n = 0; n < 7; n++) limb([[214 + n * 5, 249 - (n % 3) * 3], [236 - n * 2, 252]], '#2a1c22', 4); for (let n = 0; n < 9; n++) oval(214 + n * 4.4, 247 - (n % 3) * 2.4, 2.4, 1.8, `rgba(240,${Math.round(90 + 60 * RN[n])},50,${0.25 + 0.75 * f})`); blaze(231, 248, 20 * f + 4, 18 * f, now); glow(230, 240, 80, 0.15 + 0.35 * f, '255,150,80');
        const u = 0.5; for (let n = 0; n < 5; n++) { const t = (now * 0.12 + n / 5) % 1; oval(231 + Math.sin(t * 6 + n) * 7, 238 - t * 80, 3 + t * 9, 3 + t * 7, `rgba(150,146,170,${0.18 * (1 - t) * (1.3 - f) * (u + 0.5)})`); }
        shade(168, 250, 30); person('abraham', 168, 250, { sit: 1, seat: 11, legs: 'cross', lean: lerp(0.2, 0.02, p.light), nod: lerp(0.4, -0.3, p.light), h1: [22, -20], h2: [17, -18] });
      });
    },
    /** 清早：灌水，搭在肩上，走了 */
    leave({ now, p }) {
      const v = cam(p, now), gu = p.go; sky('dawn', v, now, { sun: [345, 122, 17], hills: ['#a57f94', '#8d6980'] });
      lens(v, 1, () => {
        ground(220, '#bd9268', 'rgba(100,60,60,.16)'); poly([[180, 262], [300, 262], [440, 222], [424, 221], [330, 232]], '#d6b082'); tent(30, 230, 2); jar(112, 252, 1.5); limb([[106, 206], [118, 206]], '#8fc0cf', 3);
        const hx = lerp(222, 402, gu), hy = lerp(247, 224, gu), k = lerp(1, 0.32, gu), st = gu > 0.03 ? now * 6 : null, has = p.on > 0.5;
        if (gu < 0.03) man('ishmael', 266, 249, { k: 0.93, face: -1, nod: 0.18 }); else person('ishmael', hx + 32 * k, hy + 1, { k: 0.93 * k, step: st + 1, h2: [-14, -52] });
        if (gu < 0.03) shade(hx, hy); person('hagar', hx, hy, { k, face: gu > 0.03 ? 1 : -1, step: st, nod: gu > 0.03 ? 0.06 : 0.3, h1: gu > 0.03 ? [20, -44] : [14, -44] }); if (has) { limb([[hx + 4 * k, hy - 84 * k], [hx - 10 * k, hy - 64 * k]], '#e0b878', 2.4 * k); skin(hx + (gu > 0.03 ? -11 : 12) * k, hy - 72 * k, 0.85 * k, 1, 0.1); }
        if (p.fill > 0.5) { shade(144, 250, 26); person('abraham', 156, 250, { face: -1, sit: 1, seat: 17, lean: 0.34, nod: 0.2, h1: [30, -46], h2: [26, -40] }); skin(127, 207, 0.9, 0.5 + 0.5 * Math.abs(Math.sin(now * 0.5)), -0.1); oval(178, 252, 12, 5, '#c98f4a'); oval(178, 250, 9, 3, '#e2b06a'); oval(196, 254, 12, 5, '#c98f4a'); } else man('abraham', 176, 247, { nod: 0.2 * (1 - gu), lean: gu > 0.03 ? 0 : 0.12, h1: gu > 0.2 ? [6, -40] : p.on > 0.3 && gu < 0.03 ? [36, -76] : undefined });
        dust(256, now, 0.1 + 0.08 * gu, '250,220,190');
      });
    },
    /** 旷野：没有路，一直走。画面跟着人，地往后退 */
    wander({ now, p }) {
      const v = cam(p, now), W = 1100, X = (x, d) => ((((x - now * 20 * d) % W) + W) % W) - 380; sky('noon', v, now, { sun: [250, 20, 24], hills: ['#d6b48a', '#c79f70'] }); lens(v, 0.6, () => S.ridge(204, 26, '#d0a672', 0.008, now * 0.02));
      lens(v, 1, () => {
        flat(222, '#dcb57c'); for (let n = 0; n < 26; n++) { const x = X(n * 43, 1), y = 230 + RN[n] * 80; if (n % 4) limb([[x, y], [x + 16, y - 3], [x + 34, y]], '#c99c62', 2); else rock(x, y, 0.4 + RN[n + 5] * 0.4, '#b89468', '#9a7850'); }
        const st = p.offer > 0.4 || p.tip > 0.4 ? null : now * 4.6, still = st === null; for (let n = 1; n < 12; n++) { oval(168 - n * 17 - ((now * (still ? 0 : 20)) % 17), 251, 4, 1.6, '#b98c54'); }
        man('ishmael', still ? 250 : 238, 250, { k: 0.93, face: still ? -1 : 1, step: st === null ? null : st + 1, lean: 0.16, nod: p.offer > 0.4 ? -0.3 : 0.34, h1: p.offer > 0.4 ? [18, -78] : undefined }); 
        man('hagar', 196, 249, { step: st, lean: 0.1, nod: 0.14, h1: p.offer > 0.4 ? [30, -68] : p.tip > 0.4 ? [24, -74] : [22, -48], h2: p.tip > 0.4 ? [18, -66] : undefined });
        if (p.offer > 0.4) skin(230, 172, 0.75, 0.35, 0.9); else if (p.tip > 0.4) { skin(221 + Math.sin(now * 5) * 1.6, 194, 0.95, 0.02, Math.PI + Math.sin(now * 5) * 0.06); const t = ((now * 0.45) % 1), y = 197 + Math.pow(cl(t * 1.6 - 0.5), 2) * 52; if (t > 0.1 && y < 249) { oval(221, y, 2.2, 3.2, '#8fd0e0'); oval(220.4, y - 1, 0.8, 1.1, '#f2fbfb'); } oval(221, 251, 5, 1.6, '#a87d4a'); } else { limb([[200, 166], [186, 182]], '#e0b878', 2.4); skin(185, 176, 0.75, 0.3, 0.1); }
        for (let n = 0; n < 6; n++) { const y = 214 + n * 3; limb([[-200, y], [600, y + Math.sin(now * 2 + n) * 1.2]], 'rgba(255,244,214,.10)', 2); }
      });
    },
    /** 一丛小树底下的孩子；一箭远的母亲；一口井 */
    bush({ now, p, B }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [220, 12, 22], hills: ['#d6b48a', '#c79f70'] });
      lens(v, 1, () => {
        ground(220, '#d8b078', 'rgba(150,100,60,.16)', 9); for (const [x, y, k] of [[150, 234, 0.6], [212, 268, 0.7], [-170, 240, 0.8], [470, 236, 0.9]]) rock(x, y, k, '#b89468', '#9a7850');
        // 井
        fade(p.eyes, () => { glow(-96, 220, 90, 0.35 * p.eyes * (1 - 0.5 * ramp(p.drink, 0, 1)), '180,230,240'); oval(-96, 249, 46, 6, 'rgba(90,60,40,.3)'); well(-96, 250, 1.25); oval(-96, 220, 27, 6, '#4f9db8'); limb([[-112 + Math.sin(now) * 3, 219], [-92 + Math.sin(now) * 3, 219]], '#cdeef2', 1.8); bush(-142, 246, 0.6, '#8fa05e'); bush(-52, 236, 0.45, '#8fa05e'); });
        // 小树丛
        const br = '#7a5a3a'; for (const [a, b, c, d] of [[352, 246, 330, 192], [354, 246, 352, 180], [356, 246, 380, 190], [340, 220, 318, 204], [366, 218, 392, 206]]) limb([[a, b], [c, d]], br, 3.6); for (let n = 0; n < 24; n++) oval(318 + ((n * 7) % 24) * 2.9 + RN[n] * 6, 184 + (n % 5) * 6 - 16 * Math.sin(((n * 7) % 24) / 24 * Math.PI), 12, 8, n % 2 ? '#8f9a5e' : '#76834c', RN[n + 3] * 3); oval(338, 252, 58, 7, 'rgba(70,44,50,.26)');
        // 孩子躺着，头靠左；喝水时头被扶起来
        const near1 = Math.abs(p.hx - B.p.hx) < 4, dr = p.drink > 0.5 && near1 ? 1 : 0, hx = p.hx, go = near1 ? null : now * (B.p.hx < 0 || p.drink > 0.2 ? 9 : 5);
        if (dr) skin(298, 207, 0.85, 0.7, Math.PI + 0.42 + Math.sin(now * 1.4) * 0.05);
        const lift = 0.42 * dr, pant = Math.sin(now * 2.6) * 0.012, st = p.stir; g.save(); g.translate(380, 249); g.rotate(-Math.PI / 2 + lift + pant); person('ishmael', 0, 0, { k: 0.93, h1: dr ? (st > 0.4 ? [44, -108] : [12, -50]) : [lerp(9, 30, st), lerp(-46, -100, st) + Math.sin(now * 2) * 3 * st], h2: [6, -44] }); g.restore();
        // 夏甲：陪着、走开、坐下哭、抬头、跑去打水、跑回来
        const well0 = hx < -30, far = hx < 120, face = go !== null ? Math.sign(B.p.hx - hx) || 1 : (far && p.eyes > 0.4 ? -1 : 1), kn = go !== null ? 0 : well0 ? 0 : p.kneel, sob = Math.sin(now * 6) * 0.05 * p.sob; shade(hx, 250, 24);
        if (p.light > 0.02) above(hx, 210, p.light, now);
        const o = go !== null ? { step: go, lean: B.p.hx < 0 || p.drink > 0.2 ? 0.2 : 0.06, nod: p.drink > 0.2 || B.p.hx < 0 ? 0 : 0.34 } : well0 ? { lean: 0.72, nod: 0.1, h1: [36, -36 + Math.sin(now * 2) * 3], h2: [32, -34] } : far ? (kn > 0.5 ? { lean: 0.26 - 0.2 * p.up + sob, nod: lerp(0.5, -0.5, p.up) + sob, h1: p.up > 0.5 ? [20, -34] : [22, -46], h2: p.up > 0.5 ? undefined : [19, -44] } : { nod: -0.2 * p.up, h1: p.eyes > 0.4 ? [18, -56] : [12, -50] }) : dr ? { lean: 0.24, nod: 0.24, h1: [48, -52], h2: [38, -26] } : { lean: 0.34, nod: 0.3, h1: [36, -22], h2: [32, -20] };
        person('hagar', hx, 250, { face, sit: kn, seat: 17, ...o });
        if (dr) { for (let n = 0; n < 4; n++) { const t = (now * 1.1 + n / 4) % 1; oval(294 - t * 3, 215 + t * 26, 1.5, 2.6, '#8fd0e0'); } oval(286, 250, 12, 2.6, '#a8804e'); }
        if (well0 && go === null) { skin(-90, 193, 0.8, 0.6 + 0.4 * Math.sin(now * 1.5), 0.1); oval(-94, 224, 22, 5.4, '#4f9db8'); for (let n = 0; n < 3; n++) { const t = (now * 0.8 + n / 3) % 1; limb([[-90 - 14 * t, 224], [-86 + 14 * t, 224]], `rgba(214,242,246,${1 - t})`, 1.4); } } else if (far && p.drink < 0.5 || (go !== null && p.drink > 0.1)) { if (kn > 0.5) skin(hx - 24, 226, 0.6, 0, 0.9); else skin(hx + 12 * face, 196, 0.8, p.drink > 0.1 ? 1 : 0.05, 0.1 * face); }
      });
    },
    get treeNight() { return this.tree; },
    /** 弓箭手 */
    archer({ s, now, p }) {
      const v = cam(p, now), c = (Math.max(0, s) % 3.4) / 3.4, draw = c < 0.5 ? ramp(c, 0.05, 0.45) : 0; sky('dusk', v, now, { sun: [330, 128, 20], hills: ['#a0607a', '#8a4f66'] });
      lens(v, 1, () => {
        poly([[-1500, 900], [-1500, 250], [-60, 246], [90, 232], [200, 232], [270, 252], [400, 262], [1900, 256], [1900, 900]], '#a8694c'); rock(60, 240, 0.9, '#8a5646', '#6f4238'); person('ishmaelman', 160, 234, { h2: [38, -78], h1: [lerp(24, -4, draw), -76], lean: -0.04 }); heldBow(199, 156, 74);
        if (c < 0.5) { const x = lerp(190, 160, draw); limb([[x, 157], [x + 42, 156]], '#f1e0b8', 1.8); limb([[190, 119], [x, 157], [190, 193]], '#fbf5e6', 1.1); } else { const t = (c - 0.5) * 2, x = 210 + t * 330, y = 156 + t * t * 34 - t * 26; limb([[x, y], [x + 34, y + (t - 0.4) * 7]], '#f1e0b8', 2.2); limb([[x, y], [x - 5, y - 3]], '#c2413c', 3); }
      });
    },
    /** 埃及来的新娘 */
    bride({ s, now, p }) {
      const v = cam(p, now), u = ramp(s, 0, 4.5); sky('dawn', v, now, { sun: [70, 120, 18], hills: ['#b98a8a', '#a37672'] });
      lens(v, 1, () => { ground(222, '#d3a878', 'rgba(130,80,60,.16)'); tent(20, 232, 1.9, 0.5); const x = lerp(400, 250, u), st = u < 0.98 ? now * 5 : null; donkey(x + 96, 246, 1, now, { face: -1, load: 1, go: u < 0.98 }); man('hagarold', x + 44, 247, { face: -1, step: st, h1: [24, -56] }); man('bride', x, 248, { face: -1, step: st === null ? null : st + 1, nod: 0.12, h1: u > 0.9 ? [24, -58] : undefined }); man('ishmaelman', lerp(140, 198, ramp(s, 2, 5)), 247, { step: s > 2 && s < 5 ? now * 5 : null, h1: u > 0.9 ? [24, -58] : [14, -46] }); limb([[122, 246], [130, 176]], '#c98a3c', 3); });
    },
    /** 王和统帅来了。左边远处是被占的井 */
    king({ now, p }) {
      const v = cam(p, now), u = p.come; sky('day', v, now, { sun: [90, 34, 17], hills: ['#a9a08c', '#968b70'] });
      lens(v, 1, () => {
        ground(220, '#c8a76c', 'rgba(110,80,50,.16)'); tent(152, 226, 1.4); for (const [x, y, f] of [[208, 230, 1], [96, 236, -1], [240, 228, -1], [66, 246, 1]]) sheep(x, y, 0.8, now, '#f2ead9', f, 0.9);
        // 井，旁边站着王的仆人
        well(-62, 240, 1.2); person('servant', -104, 241, { k: 0.95, h1: [20, -60] }); limb([[-84, 181], [-84, 242]], '#8a5a34', 3); person('soldier', -18, 243, { k: 0.95, face: -1 }); limb([[-34, 166], [-34, 244]], '#8a5a34', 2.6);
        const x = lerp(470, 276, u), st = u < 0.97 ? now * 6 : null; if (u < 0.97) dust(236, now * 3, 0.4 * (1 - u) + 0.1, '240,214,166'); for (let n = 0; n < 3; n++) { person('soldier', x + 96 + n * 32, 238 + (n % 2) * 4, { k: 0.95, face: -1, step: st === null ? null : st + n }); limb([[x + 84 + n * 32, 128], [x + 84 + n * 32, 240]], '#8a5a34', 2.4); poly([[x + 80 + n * 32, 130], [x + 84 + n * 32, 116], [x + 88 + n * 32, 130]], '#d9d2c4'); }
        man('phicol', x + 48, 245, { face: -1, step: st, h1: [16, -48] }); const look = Math.sin(now * 0.8) * 0.12;
        man('abimelech', x, 246, { face: -1, step: st, nod: u > 0.97 && !(p.ask > 0.3 || p.open > 0.3) ? look : 0.02, h1: p.ask > 0.3 ? [30, -62] : p.open > 0.3 ? [28, -56] : [14, -48], h2: p.open > 0.3 ? [-18, -58] : undefined });
        man('abraham', 152, 247, { face: p.point > 0.4 ? -1 : 1, nod: 0.02, h1: p.vow > 0.3 ? [16, lerp(-40, -108, p.vow)] : p.point > 0.4 ? [38, -78] : undefined }); limb([[p.point > 0.4 ? 164 : 140, 186], [p.point > 0.4 ? 164 : 140, 248]], '#7a4f34', 3.2);
      });
    },
    /** 立约：羊和牛给王，七只小羊单独站在一边 */
    pact({ now, p, B }) {
      const v = cam(p, now), a = p.apart; sky(p.swear > 0.5 ? 'dusk' : 'day', v, now, { sun: p.swear > 0.5 ? [90, 140, 19] : [90, 34, 17], hills: p.swear > 0.5 ? ['#8a5a74', '#74496a'] : ['#a9a08c', '#968b70'] });
      lens(v, 1, () => {
        ground(220, p.swear > 0.5 ? '#b3815a' : '#c8a76c', 'rgba(110,80,50,.16)'); tent(-150, 224, 1.4); well(208, 236, 1.3);
        cow(366, 240, 1.1, now, '#a8683f', '#8a5230', -1); cow(430, 246, 1.1, now, '#d9c3a0', '#b89c78', -1); for (const [x, y] of [[330, 252], [398, 258], [460, 262]]) sheep(x, y, 0.95, now, '#f2ead9', -1, 0.6);
        for (const [x, y, f] of [[-120, 238, 1], [-84, 232, -1], [-150, 252, 1], [-60, 238, 1], [-110, 262, 1]]) sheep(x, y, 0.9, now, '#e2d6bd', f, 0.9);
        man('phicol', 318, 243, { face: -1 }); const bend = p.bend, h = p.hand;
        for (let n = 0; n < 7; n++) { if (n === 6 && h > 0.5) continue; const t = cl(a * 1.6 - n * 0.09), x0 = -140 + n * 14, x1 = 8 + n * 21, x = lerp(x0, x1, t); sheep(x, 252 + (n % 2) * 7, 0.72, now + n, '#fffaf0', near(x, x1) && a < 0.98 ? 1 : n > 3 ? 1 : -1, near(t, 1) ? 0 : 0.1); }
        const kx = lerp(252, 226, Math.max(h, bend)); man('abraham', p.swear > 0.5 ? 170 : lerp(152, 176, h), 247, { face: bend > 0.5 || h > 0.3 || p.swear > 0.3 || a < 0.5 ? 1 : -1, h1: h > 0.3 ? [24, -60] : p.swear > 0.3 ? [16, -106] : a > 0.5 && bend < 0.5 ? [34, -56] : a < 0.5 ? [30, -58] : undefined, h2: h > 0.3 ? [18, -54] : undefined, nod: h * 0.14 });
        man('abimelech', kx, 247, { face: -1, lean: 0.3 * bend, nod: 0.24 * bend + 0.12 * h, h1: h > 0.3 ? [26, -56] : p.swear > 0.3 ? [16, -106] : a < 0.5 ? [30, -58] : [14, -48], h2: h > 0.3 ? [20, -52] : undefined });
        if (h > 0.3) sheep(200, 196, 0.8, now, '#fffaf0');
      });
    },
    /** 别是巴的柽柳：从一棵小苗长到比帐篷高 */
    tree({ now, p, s }) {
      const v = cam(p, now), nt = p.night > 0.5, G = p.grow; sky(nt ? 'night' : p.pray > 0.5 ? 'dusk' : 'day', v, now, { sun: nt ? [330, 36, 13] : p.pray > 0.5 ? [310, 140, 19] : [330, 34, 17], hills: nt ? ['#2b3060', '#232650'] : ['#a9a08c', '#968b70'] });
      lens(v, 1, () => {
        ground(220, nt ? '#37334f' : '#c8a76c', nt ? 'rgba(14,10,34,.28)' : 'rgba(110,80,50,.16)'); tent(20, 228, 1.8, nt ? 0.7 : 0); well(392, 240, 1.1);
        if (p.plant > 0.5) for (let n = 0; n < 3; n++) person(['abimelech', 'phicol', 'soldier'][n], 330 + n * 16, 221, { k: 0.24, step: now * 6 + n });
        if (p.light > 0.02) above(170, 208, p.light, now);
        oval(232, 251, 20 + 10 * G, 4.4, nt ? '#28243e' : '#96703f'); tamarisk(232, 251, lerp(0.05, 1.18, G), now, nt ? ['#3f5a62', '#4f6c70', '#6f5f78'] : undefined, nt ? '#2f2636' : undefined);
        const ik = lerp(0.52, 0.8, p.kid), po = p.pour > 0.4; if (p.plant < 0.5 && p.pray < 0.4 && !nt) { const ix = po ? 270 : lerp(282, 214, p.kid); man('isaac', ix, 252, { k: ik, face: po ? -1 : p.kid > 0.9 ? -1 : -1, lean: po ? 0.24 : 0, nod: po ? 0.16 : 0.04, h1: po ? [26, -56] : undefined, h2: po ? [20, -52] : undefined }); if (po) { put(261, 231, 0.6, () => { poly([[-9, -24], [9, -24], [12, -4], [-12, -4]], '#c2713f'); limb([[-10, -24], [10, -24]], '#8f4a2a', 3); }, -1.1); for (let n = 0; n < 5; n++) { const t = (now * 1.4 + n / 5) % 1; oval(244 - t * 5, 224 + t * 26, 1.5, 3, '#8fd0e0'); } } }
        const pl = p.plant > 0.5; man('abraham', nt ? 170 : 178, 250, pl ? { sit: 1, seat: 17, lean: 0.4, nod: 0.2, h1: [40, -8 + Math.sin(now * 3) * 2], h2: [34, -6] } : { nod: nt ? -0.35 * p.light : p.pray > 0.4 ? -0.3 : 0.06, h1: p.pray > 0.4 ? [18, -108] : p.kid > 0.9 && !nt ? [26, -68] : undefined, h2: p.pray > 0.4 ? [10, -110] : undefined });
      });
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
