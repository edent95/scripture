// 《创世记》第 6 章，「讲成故事」的写法：地上满了强暴，只有挪亚听见一句话，在旱地上造一只三百肘长的大木箱。
// 人物长相与布景在 bible-stage.js，方舟、挪亚一家、动物在 ark-stage.js。p 里的 cx、cy、z 是镜头；m 是这个布景里正在演哪一段（直接换，不慢慢变）。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { bibleStage } from './bible-stage.js';
import { ARK_FOLK, arkStage } from './ark-stage.js';

const START = {
  plain: { cx: 60, cy: 150, z: 0.95, lit: 0, light: 0 },
  lane: { cx: 200, cy: 150, z: 0.95, m: 0, come: 0 },
  well: { cx: 200, cy: 150, z: 1.05, light: 0 },
  all: { cx: 20, cy: 160, z: 1.3 },
  farm: { cx: 230, cy: 150, z: 0.9, m: 0, act: 0 },
  roof: { cx: 200, cy: 150, z: 1.3 },
  room: { cx: 200, cy: 150, z: 1.1, m: 0 },
  field: { cx: 200, cy: 150, z: 1.1, m: 0, light: 0 },
  plan: { cx: 200, cy: 150, z: 0.9, build: 0, cut: 0, lit: 0, pitch: 0, door: 0 },
  plan2: { cx: 60, cy: 170, z: 1.1, build: 1, cut: 0, lit: 0, pitch: 1, door: 0 },
  measure: { cx: 60, cy: 180, z: 1.7, x: 60, m: 0 },
  road: { cx: 150, cy: 170, z: 1.2, x: 60 },
  dream: { cx: 200, cy: 150, z: 0.95, x: 60 },
  feed: { cx: 200, cy: 150, z: 1.5 },
  chop: { cx: 200, cy: 150, z: 1.05, m: 0, x: 60, fall: 0 },
  yard: { cx: 200, cy: 180, z: 1.1, build: 0, pitch: 0, corn: 0, ramp: 0 },
  ribs: { cx: 210, cy: 190, z: 1.4, m: 0 },
  tar: { cx: 200, cy: 170, z: 1.3, pitch: 0 },
  hollow: { cx: 200, cy: 150, z: 1.2, x: 60, m: 0 },
  door: { cx: 250, cy: 190, z: 1.7 },
};
export const BEATS = chain(START, [
  ['很久以前，地上的人越来越多', 'plain', 8, { lit: 1, cx: 260, cy: 140, z: 0.8 }],
  ['家家都有女儿长大', 'lane', 8, { m: 0, come: 1, cx: 190, cy: 162, z: 1.25 }],
  ['看上哪一个，就娶哪一个', 'lane', 6, { m: 1, cx: 176, cy: 200, z: 2.2 }],
  ['耶和华开口了', 'plain', 8, { lit: 0.6, light: 1, cx: 200, cy: 110, z: 0.9 }],
  ['地上的人照常过日子', 'lane', 8, { m: 2, cx: 220, cy: 120, z: 0.86 }],
  ['两个人笑着打招呼', 'well', 7, { cx: 200, cy: 168, z: 1.6 }],
  ['耶和华看见了', 'well', 7, { light: 0.8, cx: 200, cy: 110, z: 0.85 }],
  ['耶和华就后悔在地上造了人', 'plain', 7, { lit: 0, light: 0.45, cx: 150, cy: 130, z: 1.15 }],
  ['我要把我创造的人从地面上抹掉', 'all', 9, { cx: 390, cy: 134, z: 1.05 }],
  ['灯火还是一盏一盏地亮着', 'plain', 7, { lit: 1, light: 0, cx: 120, cy: 156, z: 1 }],
  ['只有挪亚在耶和华眼里蒙了恩', 'plain', 7, { lit: 1, light: 0, cx: 316, cy: 186, z: 2.7 }],
  ['挪亚是个白了胡子的老人', 'farm', 8, { m: 0, cx: 236, cy: 176, z: 1.35 }],
  ['在他那一代人当中没有可指摘的地方', 'farm', 6, { m: 0, cx: 330, cy: 178, z: 2.2 }],
  ['有人趁天黑', 'farm', 7, { m: 1, act: 1, cx: 60, cy: 204, z: 1.9 }],
  ['挪亚和上帝同行', 'farm', 7, { m: 2, act: 0, cx: 130, cy: 146, z: 1.05 }],
  ['他的门外，越来越不太平', 'farm', 7, { m: 3, cx: 316, cy: 170, z: 1.55 }],
  ['有一夜，远处的一个村子烧了起来', 'roof', 8, { cx: 220, cy: 132, z: 1 }],
  ['挪亚在屋里数人', 'room', 8, { cx: 205, cy: 176, z: 1.35 }],
  ['他正在田里锄地', 'field', 7, { m: 0, light: 1, cx: 200, cy: 128, z: 0.95 }],
  ['挪亚的锄头停在半空', 'field', 6, { m: 1, light: 1, cx: 206, cy: 168, z: 1.95 }],
  ['你要用歌斐木给自己造一只方舟', 'plan', 9, { build: 1, cx: 205, cy: 176, z: 0.98 }],
  ['方舟长三百肘', 'plan', 8, { build: 1, cx: 330, cy: 190, z: 2.1 }],
  ['挪亚在地上打了一根木桩', 'measure', 8, { x: 210, cx: 190, cy: 208, z: 1.9 }],
  ['量完三百下', 'measure', 7, { x: 420, m: 1, cx: 250, cy: 160, z: 0.72 }],
  ['隔成一间一间的', 'plan2', 8, { cut: 1, lit: 1, cx: 130, cy: 190, z: 2 }],
  ['顶下面留一肘高的口', 'plan2', 7, { cut: 0, lit: 1, door: 1, cx: 232, cy: 196, z: 3.2 }],
  ['挪亚看看四周', 'measure', 7, { m: 2, x: 420, cx: 420, cy: 196, z: 1.7 }],
  ['旱地上为什么要造船', 'field', 7, { m: 2, light: 1, cx: 200, cy: 140, z: 1.2 }],
  ['邻居家的孩子正在追一只小羊', 'road', 8, { x: 300, cx: 210, cy: 180, z: 1.3 }],
  ['但我要和你立我的约', 'field', 7, { m: 3, light: 1.2, cx: 200, cy: 150, z: 1.6 }],
  ['挪亚又数了一遍', 'room', 7, { m: 1, cx: 205, cy: 160, z: 1.1 }],
  ['还有动物，一样两只', 'dream', 9, { x: 470, cx: 210, cy: 150, z: 0.95 }],
  ['一头牛一天吃多少', 'feed', 8, { cx: 220, cy: 130, z: 0.9 }],
  ['话说完了', 'field', 6, { m: 4, light: 0, cx: 200, cy: 130, z: 0.75 }],
  ['山坡上响起了斧头声', 'chop', 7, { m: 0, cx: 216, cy: 160, z: 1.25 }],
  ['三个儿子抬木头', 'chop', 8, { m: 1, x: 270, cx: 200, cy: 180, z: 1.15 }],
  ['先是地上的一排横木', 'yard', 9, { build: 0.42, cx: 40, cy: 192, z: 1.9 }],
  ['一个孩子仰着头', 'ribs', 8, { cx: 190, cy: 168, z: 1.05 }],
  ['麦子黄了，割了，又黄了', 'yard', 9, { build: 0.86, corn: 1, cx: 190, cy: 206, z: 1.35 }],
  ['大锅从早烧到晚', 'tar', 9, { pitch: 1, cx: 200, cy: 160, z: 1.05 }],
  ['挪亚夜里提着灯', 'hollow', 8, { x: 230, cx: 210, cy: 150, z: 0.9 }],
  ['它们什么时候来呢', 'hollow', 5, { x: 230, m: 1, cx: 240, cy: 172, z: 2 }],
  ['盖上最后一块顶板的那天', 'yard', 8, { build: 1, pitch: 1, corn: 0, ramp: 1, cx: 200, cy: 172, z: 1 }],
  ['斜板放下来了', 'door', 9, { cx: 170, cy: 150, z: 0.95 }],
]);

const sets = (K) => {
  const S = bibleStage(K, { ...ARK_FOLK, girl: { ...ARK_FOLK.shemwife, top: '#8fa05a', cloth: '#8fa05a', shade: '#6f7f42', wrap: null, sash: '#f0d9a0' }, giant: { ...ARK_FOLK.ham, skin: '#5a4350', hair: '#2f2432', top: '#4a3a4c', cloth: '#4a3a4c', shade: '#3c2e3e', sash: '#6b5468', edge: '#7a6478', beard: '#2f2432' } });
  const A = arkStage(S), { poly, limb, box, oval, glow, put, lens, person, oil, cam, ridge, flat, sky, above, house, bush, rock, sheep, well, jar, dust } = S;
  /** 田垄 */
  const furrows = (x0, x1, y, c) => { for (let n = 0; n < 6; n++) limb([[x0 - n * 14, y + 6 + n * n * 3.4], [x1 + n * 14, y + 6 + n * n * 3.4]], c, 1.6 + n * 0.5); };
  /** 远处一层房子；lit 几成的窗亮着 */
  const town = (x0, step, y, k, lit, seed = 0) => { for (let n = 0; n < 26; n++) { const r = RN[n + seed], x = x0 + n * step + r * step * 0.5, on = lit > 0.02 && r < lit * 1.05; box(x - 17 * k, y - 26 * k - r * 14 * k, 34 * k, 46 * k, lit >= 0 ? '#3a3352' : '#b59a78'); if (on) { oval(x, y - 12 * k, 2.6 * k + 0.5, 3.4 * k + 0.5, '#ffd48a'); glow(x, y - 12 * k, 20 * k, 0.5); } } };
  const hoe = (hx, hy, a) => put(hx, hy, 1, () => { limb([[-18, 14], [26, -22]], '#8a5a34', 3); poly([[22, -26], [34, -22], [36, -6], [28, -10]], '#6f6a6c'); }, a);
  const stone = (x, y, k = 1) => put(x, y, k, () => { poly([[-9, 0], [-8, -24], [0, -30], [9, -23], [10, 0]], '#b0a08c'); poly([[2, 0], [3, -28], [9, -23], [10, 0]], '#8f806e'); });
  const door0 = (x, y, open, lit = 0) => { box(x - 22, y - 92, 44, 92, lit ? '#f0b868' : '#2a1d1c', 2); if (lit) glow(x, y - 46, 90, 0.5 * lit); const w = 44 * (1 - open); if (w > 2) { box(x + 22 - w, y - 92, w, 92, '#7a5236'); for (let n = 1; n < 4; n++) limb([[x + 22 - w + (w * n) / 4, y - 90], [x + 22 - w + (w * n) / 4, y - 2]], '#5a3a26', 1.6); } };
  /** 挪亚的家，近看：石头墙，平顶 */
  const home = (x, y, night, open, lit) => { const c = night ? '#6a5a68' : '#d8bd92', d = night ? '#524556' : '#b99b70'; box(x - 110, y - 138, 220, 138, c); box(x + 74, y - 138, 36, 138, d); box(x - 118, y - 146, 236, 12, d, 2); for (let n = 0; n < 14; n++) box(x - 100 + RN[n + 8] * 180, y - 124 + RN[n + 40] * 112, 20, 4, night ? 'rgba(30,20,40,.25)' : 'rgba(90,64,40,.2)', 2); box(x - 84, y - 98, 28, 26, lit ? '#f0b868' : '#3a2a28', 2); if (lit) glow(x - 70, y - 84, 60, 0.5); door0(x + 6, y, open, lit); };
  const lamb = (x, y, k, now, face) => sheep(x, y + Math.abs(Math.sin(now * 7)) * -7, k, now, '#fbf5e8', face);

  /** 上帝说的那只方舟：还没有造，像在光里 */
  const vision = ({ now, p }) => {
      const v = cam(p, now); S.wash(['#2a2348', '#6a4a6a', '#d8976a', '#f6d49c']); lens(v, 0.2, () => glow(200, 120, 330, 0.75, '255,232,180')); lens(v, 0.5, () => ridge(212, 9, '#a8746a', 0.012, 2));
      lens(v, 1, () => { flat(228, '#c79a70'); A.ark(196, 236, 0.6, { build: p.build, pitch: p.pitch, cut: p.cut, lit: p.lit, door: p.door, ramp: p.door }); if (p.build > 0.96) for (const [x, c] of [[-6, '#e9dcc0'], [2, '#a8543a'], [240, '#e9dcc0'], [388, '#8a9a54'], [396, '#e9dcc0']]) A.speck(x, 243, 4.6, c); });
    };

  return {
    /** 夜里的平原，一村接一村；x = 316 那一家是挪亚的 */
    plain({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { hills: ['#2a2c56', '#24254a'], sun: [60, 30, 11], y: 176 });
      lens(v, 0.55, () => { ridge(182, 8, '#23234a', 0.02, 2); town(-420, 40, 186, 0.42, p.lit, 10); });
      lens(v, 0.78, () => { ridge(200, 9, '#1f1f40', 0.013, 1); town(-480, 52, 206, 0.6, p.lit, 60); });
      lens(v, 1, () => { ridge(226, 9, '#1a1a36', 0.01, 3); for (const [x, k] of [[-240, 0.8], [-120, 0.9], [20, 0.86], [130, 0.8], [230, 0.9], [446, 0.84], [560, 0.9], [700, 0.8]]) { const on = p.lit > 0.4 + ((x * 7 + 900) % 5) * 0.1; put(x, 236, k, () => { box(-34, -52, 68, 60, '#332c4c'); box(-38, -58, 76, 8, '#28223e'); box(-10, -30, 18, 32, on ? '#ffcf82' : '#1c182c', 2); if (on) glow(0, -16, 60, 0.5); }); }
        put(316, 232, 0.5, () => { box(-34, -52, 68, 60, '#4a4060'); box(-38, -58, 76, 8, '#3a324e'); box(-26, -34, 16, 34, '#ffd68e', 2); box(8, -40, 14, 13, '#ffd68e', 1); glow(-16, -18, 90, 0.7 * Math.max(0.4, p.lit)); person('noah', 0, 3, { k: 0.4, nod: -0.25, face: 1 }); }); poly([[-1500, 236], [1900, 236], [1900, 900], [-1500, 900]], '#17162e'); });
      if (p.light > 0.02) lens(v, 0.4, () => above(200, 150, p.light, now, '236,228,214'));
    },
    /** 村里的路：0–1 影子落在女儿们身上，2 巨人走过 */
    lane({ s, now, p, B }) {
      const m = B.p.m, v = cam(p, now); sky(m === 2 ? 'dusk' : 'noon', v, now, { sun: m === 2 ? [330, 120, 16] : null, hills: m === 2 ? ['#6a4a70', '#5a4262'] : ['#a8a48e', '#968f74'] });
      if (m === 2) lens(v, 0.8, () => { const x = 60 + (s / 8) * 150; person('giant', x, 250, { k: 2.9, step: now * 2.4, nod: 0.05 }); person('giant', x - 190, 256, { k: 2.6, step: now * 2.4 + 2, h2: null }); });
      lens(v, 1, () => {
        for (const [x, k] of [[-300, 1.5], [-170, 1.7], [-30, 1.5], [372, 1.6], [520, 1.7], [660, 1.5]]) house(x, 226, k, 0, ...(m === 2 ? ['#a88474', '#86665e'] : []));
        flat(224, m === 2 ? '#8f6a56' : '#cfb486'); poly([[-1500, 238], [1900, 238], [1900, 262], [-1500, 262]], m === 2 ? '#a07a62' : '#dcc498');
        if (m === 2) { for (const [w, x, f] of [['woman', 60, 1], ['man', 104, 1], ['child', 138, 1], ['woman2', 320, -1], ['man2', 356, -1]]) person(w, x, 262, { k: w === 'child' ? 0.42 : 0.6, face: f, nod: -0.55, h1: w === 'child' ? [16, -92] : null }); dust(264, now, 0.12); return; }
        well(250, 250, 1);
        // 影子从左边伸过来，不画是谁
        const c = p.come; for (const [o, w] of [[0, 1], [-86, 0.9], [-160, 1]]) { const x = lerp(-240, 78, c) + o; poly([[x - 260, 268], [x - 40, 246], [x - 8, 243], [x + 2, 247], [x + 14, 245], [x + 30, 244], [x + 37, 248], [x + 30, 252], [x + 14, 253], [x + 3, 251], [x - 6, 259], [x - 40, 260], [x - 240, 280]], `rgba(64,40,60,${0.4 * w})`); }
        person('woman2', 296, 256, { k: 0.86, face: -1, nod: m ? 0.3 : 0.05, h1: [20, -46] }); person('woman', 200, 258, { k: 0.86, face: -1, nod: m ? 0.32 : -0.05, h1: m ? [12, -56] : [22, -60], h2: m ? [10, -52] : null });
        person('girl', 152, 262, { k: 0.86, face: m ? -1 : 1, nod: m ? 0.2 : 0.05, h1: m ? [16, -58] : null });
        jar(m ? 176 : 180, 264, 0.7); jar(226, 266, 0.8, '#b56a3c');
      });
    },
    well({ s, now, p }) {
      const v = cam(p, now); sky('noon', v, now, { hills: ['#a8a48e', '#968f74'], sun: null }); if (p.light > 0.02) lens(v, 0.5, () => above(200, 160, p.light, now));
      lens(v, 1, () => { for (const [x, k] of [[-260, 1.2], [-110, 1.3], [20, 1.1], [390, 1.2], [520, 1.3], [660, 1.2]]) house(x, 216, k); flat(214, '#c9ad7e'); poly([[-1500, 232], [1900, 226], [1900, 262], [-1500, 268]], '#d9c092'); well(200, 246, 1.15);
        const w = Math.sin(now * 2.4) * 4; person('man', 136, 254, { k: 0.92, face: 1, lean: 0.1, h1: [24, -84 + w], h2: [-17, -44] }); person('man2', 266, 254, { k: 0.92, face: -1, lean: 0.1, h1: [24, -82 - w], h2: [-17, -44] });
        for (const [x, f] of [[136, 1], [266, -1]]) put(x - 18 * f * 0.92, 254 - 46 * 0.92, 0.62, () => rock(0, 10, 0.72, '#6f6470', '#564c58'));
        // 远处还有别的人，背后也藏着东西
        for (const [w0, x, f] of [['brother', -40, 1], ['woman', 4, -1], ['brother2', 372, 1], ['elder', 418, -1]]) { person(w0, x, 236, { k: 0.56, face: f, h1: [20, -78], h2: [-16, -44] }); limb([[x - 11 * f, 212], [x - 15 * f, 196]], '#5a4a4c', 2.4); } });
    },
    /** 从人到牲畜，到爬行的，到飞鸟：镜头从左走到右 */
    all({ now, p }) {
      const v = cam(p, now); S.wash(['#39304f', '#8a5f6a', '#e09a6c', '#f6cf96']); lens(v, 0.3, () => { glow(420, 200, 260, 0.7, '255,214,150'); oval(420, 196, 26, 26, '#ffe9bd'); }); const c = '#3a2a3c';
      lens(v, 1, () => { ridge(236, 7, '#4a3346', 0.012, 2); poly([[-1500, 238], [1900, 238], [1900, 900], [-1500, 900]], c); person('woman', -44, 238, { k: 0.95 }); person('man', 0, 238, { k: 1 }); person('child', 40, 240, { k: 0.62, h1: [-12, -66] }); A.beast('ox', 126, 240, 1, now); S.sheep(196, 242, 1.4, now); A.beast('lizard', 252, 243, 1.7, now, { go: 1 }); A.beast('snake', 316, 243, 1.4, now, { go: 1 }); bush(372, 242, 1, '#55704a');
        for (const [n, k] of [[0, 'dove'], [1, 'red'], [2, 'swift'], [3, 'gold'], [4, 'dove'], [5, 'swift']]) A.bird(396 + n * 34, 170 - n * 20 + Math.sin(now * 1.4 + n) * 6, 1.15, now + n * 0.4, { kind: k }); });
    },
    /** 挪亚的家和田。0 一家人站在门口；1 夜里有人挪界石；2 清早挪亚走在田边；3 天黑闩门 */
    farm({ s, now, p, B }) {
      const m = B.p.m, night = m === 1 || m === 3, v = cam(p, now); sky(night ? 'night' : m === 2 ? 'dawn' : 'day', v, now, { hills: night ? ['#2a2c56', '#24254a'] : ['#8f98a0', '#7f8a78'], sun: night ? [90, 40, 11] : m === 2 ? [40, 132, 17] : null });
      const g1 = night ? '#2e2c48' : '#a9a468', g2 = night ? '#38334a' : '#c4a474', ln = night ? '#2a2640' : '#a88a5c';
      lens(v, 0.8, () => ridge(212, 9, night ? '#28284a' : '#96a070', 0.014, 1));
      lens(v, 1, () => { flat(222, g1); poly([[-1500, 228], [204, 228], [150, 320], [150, 900], [-1500, 900]], g2); furrows(-600, 150, 230, ln); poly([[204, 230], [560, 230], [700, 320], [140, 320]], night ? '#403a52' : '#d6bd8e'); home(350, 236, night, m === 3 ? 1 - ramp(s, 1.2, 3.4) : 1, m === 1 ? 0 : m === 3 ? 1 : 0); bush(480, 240, 1.3, night ? '#33405a' : '#6f8a5a');
        if (m === 0) { const L0 = [['japhethwife', 176, 1], ['japheth', 206, 1], ['hamwife', 238, 1], ['ham', 266, 1], ['shem', 402, -1], ['shemwife', 432, -1]]; for (const [w, x, f] of L0) person(w, x, 246, { k: 0.8, face: f, nod: 0.05 + 0.03 * Math.sin(now + x) }); person('noahwife', 356, 250, { k: 0.82, face: -1, h1: [20, -58] }); person('noah', 318, 252, { k: 0.86, face: 1, h1: [21, -56], nod: 0.06 }); }
        stone(92, 250, 1);
        if (m === 1) { const u = p.act; stone(lerp(10, -22, u), 262, 1.05); person('man2', lerp(44, 12, u), 266, { k: 0.86, face: -1, lean: 0.62, h1: [30, -34], h2: [30, -26], step: u > 0.03 && u < 0.97 ? now * 4 : null, nod: 0.1 }); person('man', 58, 246, { k: 0.8, face: 1, nod: -0.05 }); }
        if (m === 2) { const x = lerp(-10, 150, cl(s / 7)); above(x + 34, 240, 0.8, now); person('noah', x, 262, { k: 0.9, step: now * 4, nod: -0.05, h1: [20, -52] }); S.staff(x + 18, 262 - 46, 40); limb([[x + 18, 216], [x + 20, 262]], '#8a5a34', 3); }
        if (m === 3) { const u = ramp(s, 1.2, 3.4); person('noah', 356 - 8 * u, 235, { k: 0.8, face: 1, h1: [24, -56], a: 1 - ramp(s, 2.6, 3.4) }); if (u > 0) box(378 - 44 * u, 144, 44 * u, 92, '#6a4732'); for (const [w, x, f] of [['man', 130, 1], ['man2', 96, 1]]) person(w, x + s * 5, 258, { k: 0.8, face: f, step: now * 4, h1: [24, -70] }); for (const x of [130, 96]) { limb([[x + s * 5 + 19, 206], [x + s * 5 + 21, 178]], '#5a3a26', 3); S.blaze(x + s * 5 + 21, 180, 9, 16, now + x); } } });
    },
    /** 屋顶上，三个儿子看着远处烧起来的村子 */
    roof({ s, now, p }) {
      const v = cam(p, now); sky('night', v, now, { hills: ['#3a2c50', '#2c2444'], sun: null }); const f = ramp(s, 0, 3);
      lens(v, 0.5, () => { glow(300, 178, 210, 0.75 * f, '255,130,70'); ridge(196, 7, '#2a2140', 0.02, 1); for (let n = 0; n < 9; n++) { box(236 + n * 16, 176 - RN[n] * 9, 14, 24, '#1f1830'); if (n % 2) S.blaze(244 + n * 16, 180 - RN[n] * 6, 15, (20 + RN[n + 5] * 24) * f, now + n); } for (let n = 0; n < 9; n++) { const u = (((now * 0.09 + n / 9) % 1) + 1) % 1; oval(300 + Math.sin(n * 2 + u * 3) * 30 + u * 60, 150 - u * 150, 12 + u * 26, 9 + u * 18, `rgba(70,50,70,${0.4 * (1 - u) * f})`); } });
      lens(v, 0.8, () => ridge(224, 8, '#1f1b36', 0.013, 3)); lens(v, 1, () => { box(-60, 238, 420, 700, '#4a3f56'); box(-72, 230, 444, 14, '#5e5068', 2); box(-60, 214, 300, 0.1, '#5e5068'); person('japheth', 84, 231, { k: 0.95, nod: 0.02 }); person('ham', 138, 231, { k: 0.98, h1: [12, -50], h2: [8, -52] }); person('shem', 196, 231, { k: 1, nod: 0.06, h1: [24, -60] }); glow(210, 200, 150, 0.16 * f, '255,140,80'); });
    },
    /** 屋里，一盏灯，八个人 */
    room({ s, now, p, B }) {
      const m = B.p.m, v = cam(p, now); S.wash(['#1b1420', '#241a24']);
      lens(v, 1, () => { box(-1500, -200, 3400, 440, '#4a3634'); box(-240, -200, 880, 440, '#644a3e'); for (let n = 0; n < 22; n++) box(-230 + RN[n] * 840, 20 + RN[n + 30] * 190, 28, 5, 'rgba(40,24,24,.25)', 2); for (let n = 0; n < 9; n++) box(-240 + n * 104, 36, 16, 12, '#33241f'); box(-240, 28, 880, 10, '#33241f'); box(-1500, 236, 3400, 700, '#3a2a2a'); box(330, 96, 50, 140, '#7a5236'); box(322, 150, 66, 9, '#a87c52'); for (const x of [18, 44]) jar(x, 236, 0.9); glow(206, 176, 260, 0.85, '255,190,110');
        const n = Math.floor(s * 1.3); const lit = (i) => (i === n % 8 || n >= 8 ? 0.35 : 0);
        const Q = [['ham', 70, 240, 1], ['hamwife', 104, 242, 1], ['shem', 336, 242, -1], ['shemwife', 304, 242, -1], ['japheth', 132, 256, 1], ['japhethwife', 162, 258, 1], ['noahwife', 262, 256, -1], ['noah', 226, 240, m ? 1 : -1]];
        Q.forEach(([w, x, y, f], i) => { if (w === 'noah') person(w, x, y, { k: 0.92, face: f, h1: [28, -62 + Math.sin(now * 4) * 2], nod: 0.12 }); else person(w, x, y, { k: 0.86, face: f, sit: m && i < 4 ? 0 : 1, seat: 12, legs: 'cross', nod: i === n ? -0.12 : 0.1, rim: lit(i), rimC: '255,214,150' }); });
        box(186, 240, 40, 16, '#7a5236', 3); oil(204, 240, 1.3, now); });
    },
    /** 田里。0 锄地；1 锄头停住；2 仰头听；3 跪下；4 光没有了，一个人站着 */
    field({ now, p, B }) {
      const m = B.p.m, v = cam(p, now); sky(m === 4 ? 'dusk' : 'day', v, now, { hills: m === 4 ? ['#6a5070', '#5a4660'] : ['#8f98a0', '#7f8a78'], sun: m === 4 ? [80, 150, 15] : null });
      const c = m === 4 ? '#7f6250' : '#b99466'; lens(v, 0.7, () => { ridge(214, 8, m === 4 ? '#5f5058' : '#9aa070', 0.014, 1); for (const [x, k] of [[-60, 0.5], [-20, 0.55], [390, 0.5], [430, 0.55], [470, 0.5]]) house(x, 214, k, 0, ...(m === 4 ? ['#8a7078', '#6f5a64'] : [])); });
      lens(v, 1, () => { flat(222, c); furrows(-700, 1100, 222, m === 4 ? '#6a5044' : '#9c7a50'); for (let n = 0; n < 24; n++) { const x = -420 + n * 52; limb([[x, 236 + (n % 3) * 12], [x - 3, 226 + (n % 3) * 12]], '#7f9a58', 2.4); limb([[x, 236 + (n % 3) * 12], [x + 4, 227 + (n % 3) * 12]], '#7f9a58', 2.4); }
        above(206, 246, p.light, now); const X = 196, Y = 254;
        if (m === 0) { const a = Math.sin(now * 2.2), up = (a + 1) / 2; person('noah', X, Y, { lean: lerp(0.5, 0.14, up), h1: [lerp(34, 22, up), lerp(-34, -92, up)], h2: [lerp(24, 12, up), lerp(-42, -82, up)], nod: 0.1 }); hoe(X + lerp(32, 20, up), Y + lerp(-36, -90, up), lerp(1.1, -0.35, up)); }
        else if (m === 1) { person('noah', X, Y, { lean: 0.02, nod: -0.34, h1: [24, -90], h2: [12, -80] }); hoe(X + 21, Y - 88, -0.3); }
        else if (m === 3) person('noah', X, Y, { sit: 0.62, seat: 20, lean: 0.24, nod: 0.18, h1: [27, -44], h2: [24, -40] });
        else { person('noah', X, Y, { nod: m === 4 ? 0.12 : -0.36, h1: m === 4 ? null : [16, -46] }); if (m === 4) { limb([[X + 40, Y + 3], [X + 88, Y + 1]], '#8a5a34', 3); poly([[X + 86, Y - 3], [X + 98, Y - 2], [X + 97, Y + 6]], '#6f6a6c'); } else { limb([[X + 34, Y + 2], [X + 82, Y]], '#8a5a34', 3); poly([[X + 80, Y - 4], [X + 92, Y - 3], [X + 91, Y + 5]], '#6f6a6c'); } } });
    },
    plan: vision, plan2: vision,
    /** 用手臂量地。0 在量；1 量完回头看；2 看四周 */
    measure({ s, now, p, B }) {
      const m = B.p.m, v = cam(p, now); sky('day', v, now, { hills: ['#a89e90', '#a0906e'], sun: null });
      lens(v, 0.7, () => ridge(212, 8, '#b5a272', 0.013, 1));
      lens(v, 1, () => { flat(220, '#cbae7c'); for (let n = 0; n < 30; n++) limb([[-600 + n * 60, 236 + (n * 37 % 60)], [-570 + n * 60, 236 + (n * 37 % 60)]], '#b89a68', 2); if (m === 2) { for (const [x, y, k] of [[180, 246, 0.8], [560, 262, 1], [700, 244, 0.8]]) rock(x, y, k); bush(300, 238, 0.8, '#a09a5c'); for (let n = 0; n < 26; n++) { const x = 170 + n * 22, y = 240 + RN[n] * 70, w = 9 + RN[n + 9] * 9; limb([[x - w, y - 4], [x, y], [x + w * 0.7, y - 5]], '#a5855a', 1.4); limb([[x, y], [x + 3, y + 9]], '#a5855a', 1.4); } }
        const x0 = m ? 20 : 40, k0 = m ? 0.35 : 1; limb([[x0, 252], [x0, 252 - 44 * k0]], '#7a5236', 5 * k0 + 1); if (m) { limb([[x0, 250], [p.x - 6, 252]], 'rgba(120,84,50,.55)', 1.4); for (let n = 1; n < 34; n++) limb([[lerp(x0, p.x, n / 34), 247], [lerp(x0, p.x, n / 34), 255]], 'rgba(120,84,50,.6)', 1.4); } else for (let x = x0 + 20; x < p.x + 20; x += 20) limb([[x, 246], [x, 256]], '#8a6238', 2);
        if (!m) { const t = Math.sin(now * 3); person('noah', p.x, 256, { sit: 0.75, seat: 16, lean: 0.95, nod: -0.1, h1: [42 + t * 5, -4], h2: [30, -3], step: null }); }
        else person('noah', p.x, 256, { face: m === 1 ? -1 : Math.sin(now * 0.8) > 0 ? 1 : -1, nod: 0.02, h1: m === 1 ? [16, -88] : null, h2: m === 1 ? [-6, -46] : null }); });
    },
    /** 路边：孩子追着小羊跑，挪亚站在自家田边看 */
    road({ s, now, p, B }) {
      const v = cam(p, now), go = Math.abs(p.x - B.p.x) > 3; sky('day', v, now, { hills: ['#8f98a0', '#7f8a78'], sun: null }); lens(v, 0.8, () => { ridge(210, 7, '#96a070', 0.014, 1); for (const [x, k] of [[-120, 0.9], [-30, 1], [60, 0.9], [160, 1]]) house(x, 214, k); });
      lens(v, 1, () => { flat(220, '#a9a468'); poly([[-1500, 236], [1900, 236], [1900, 268], [-1500, 268]], '#d9c092'); const hop = Math.sin(now * 1.1) * 26; lamb(p.x - 60 + hop, 258, 1, now, 1); person('child', p.x - 112 + hop, 262, { k: 0.62, step: now * 9, lean: 0.28, h1: [28, -66], h2: [24, -58] }); person('noah', 306, 284, { k: 1.05, face: -1, nod: 0.12, h1: [10, -50], h2: [6, -48] }); });
    },
    /** 动物一对一对走来的样子：还只是一句话 */
    dream({ now, p }) {
      const v = cam(p, now); S.wash(['#2a2348', '#6a4a6a', '#d8976a', '#f6d49c']); lens(v, 0.2, () => glow(330, 170, 260, 0.8, '255,232,180')); lens(v, 0.6, () => ridge(210, 12, '#a8746a', 0.012, 2)); lens(v, 1, () => { flat(236, '#b98866'); const X = p.x; A.pairs(['lion', 'deer', 'ox', 'elephant', 'bear', 'goat'], X, () => 246, 0.62, now); for (let n = 0; n < 6; n++) A.bird(X - 60 - n * 62 + (n % 2) * 26, 116 + (n % 3) * 22, 0.9, now + n * 0.5, { kind: ['dove', 'swift', 'red', 'gold'][Math.floor(n / 2)] }); });
    },
    /** 食物：好大一堆，一头象 */
    feed({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { hills: ['#8f98a0', '#7f8a78'], sun: null }); lens(v, 1, () => { flat(222, '#c9ad7e'); for (const [x, y, k] of [[96, 236, 2.5], [40, 246, 2.2], [146, 248, 2.1]]) A.hay(x, y, k); for (const [x, y] of [[180, 254], [204, 256], [192, 238]]) { oval(x, y - 10, 13, 13, '#b08a58'); limb([[x - 5, y - 23], [x + 5, y - 23]], '#7a5a34', 4); } A.beast('elephant', 386, 256, 1.35, now, { face: -1 }); person('noah', 236, 262, { k: 0.92, face: 1, nod: -0.4, h1: [12, -84], h2: [4, -52] }); });
    },
    /** 山坡上砍树、抬木头 */
    chop({ s, now, p, B }) {
      const m = B.p.m, v = cam(p, now); sky(m ? 'day' : 'dawn', v, now, { hills: m ? ['#8f98a0', '#7f8a78'] : ['#8a7090', '#6a6a70'], sun: m ? null : [330, 130, 16] });
      const tall = (x, y, k, rot = 0) => put(x, y, k, () => { poly([[-6, 0], [-3, -130], [3, -130], [7, 0]], '#6b4a34'); for (let n = 0; n < 5; n++) poly([[-38 + n * 6, -44 - n * 24], [0, -92 - n * 24], [38 - n * 6, -44 - n * 24]], n % 2 ? '#3f6a50' : '#4a7a58'); }, rot);
      lens(v, 0.7, () => { ridge(206, 14, '#5f7a5a', 0.013, 1); for (let n = 0; n < 20; n++) tall(-360 + n * 56 + RN[n] * 20, 214 + (n % 2) * 4, 0.5 + RN[n + 9] * 0.16); });
      lens(v, 1, () => { flat(226, '#8a9660'); for (const x of [-160, -80, 420, 500]) tall(x, 238, 1);
        if (!m) { const t = ((now * 0.7) % 1 + 1) % 1, a = t < 0.6 ? t / 0.6 : 1 - (t - 0.6) / 0.4; tall(60, 236, 0.95, 0); const fall = ramp(s, 3.4, 5); tall(262, 246, 1.06, fall * 1.42); if (fall < 1) poly([[255, 232], [264, 229], [264, 235]], '#e3bc88'); person('shem', 220, 250, { lean: lerp(0, 0.26, a), h1: [lerp(14, 33, a), lerp(-86, -34, a)], h2: [lerp(2, 28, a), lerp(-78, -36, a)] }); const hx = 220 + lerp(14, 33, a), hy = 250 + lerp(-86, -34, a); put(hx, hy, 1, () => { limb([[-10, 6], [18, -8]], '#8a5a34', 3); poly([[14, -14], [24, -16], [26, -2], [18, -2]], '#7f7a7e'); }, lerp(-1.3, 0.5, a)); person('noah', 130, 262, { k: 1, h1: [18, -48] }); }
        else { for (const x of [110, 320, 360]) { box(x - 5, 232, 12, 10, '#8a6242', 1); oval(x + 1, 232, 6, 2.6, '#dcb88a'); } const x = p.x, go = Math.abs(p.x - B.p.x) > 2 ? now * 4.6 : null; person('japheth', x - 96, 262, { step: go === null ? null : go + 2, h1: [8, -84], h2: [2, -82] }); person('ham', x, 262, { step: go, h1: [8, -86], h2: [2, -84] }); person('shem', x + 96, 262, { step: go === null ? null : go + 1, h1: [8, -86], h2: [2, -84] }); limb([[x - 140, 172], [x + 152, 172]], '#b98556', 13); limb([[x - 140, 169], [x + 152, 169]], '#d0a070', 3); oval(x + 154, 172, 4, 6.5, '#e6c494'); person('noah', 330, 282, { k: 1.05, face: -1, h1: [30, -56], nod: 0.1 }); limb([[299, 224], [250, 262], [180, 270]], '#e0cfa0', 2.4); } });
    },
    /** 工地，全景：人只有蚂蚁大。corn 前面的麦田黄了没有 */
    yard({ s, now, p }) {
      const v = cam(p, now); if (p.ramp > 0.02) { S.wash(['#3f86bc', '#79b4d2', '#d8e4d0']); lens(v, 0.14, () => { glow(60, 40, 90, 0.6, '255,232,170'); oval(60, 40, 13, 13, '#fff0c4'); }); lens(v, 0.45, () => ridge(200, 17, '#968f74', 0.017, 4)); } else sky('noon', v, now, { hills: ['#a8a48e', '#968f74'], sun: null }); const X = 190, Y = 226, k = 0.62;
      lens(v, 0.8, () => ridge(206, 8, '#a9a072', 0.013, 1));
      lens(v, 1, () => { flat(214, '#cbb080'); for (const [x, y, q] of [[-52, 236, 0.17], [-36, 240, 0.17], [-20, 235, 0.17], [-70, 241, 0.17], [420, 240, 0.17], [440, 236, 0.17]]) house(x, y, q); A.ark(X, Y, k, { build: p.build, pitch: p.pitch, ramp: p.ramp, door: p.ramp });
        for (let n = 0; n < 5; n++) if (p.build < 0.98) { box(40 + n * 60, 236 + (n % 2) * 4, 34, 3, '#b98556'); box(44 + n * 60, 233 + (n % 2) * 4, 30, 3, '#a4764a'); }
        const C = ['#c9a878', '#4f7f8a', '#a8543a', '#8a9a54', '#8a6f94', '#c98a5a', '#4f8a78', '#b8607a']; if (p.build < 0.98) C.forEach((c, n) => { const x = 40 + n * 40 + Math.sin(now * 0.5 + n * 2) * 12; A.speck(x, 242 + (n % 3) * 3, 4.6, c); if (n % 3 === 0) limb([[x - 6, 238], [x + 8, 238]], '#b98556', 1.4); }); else C.forEach((c, n) => A.speck(150 + n * 7, 243 + (n % 2) * 1.6, 4.6, c));
        if (p.corn > 0.02) { S.wheat(-460, 860, 292, 30, now, s < 2 ? -9999 : s < 4.2 ? lerp(-460, 860, cl((s - 2) / 1.8)) : -9999); } });
    },
    /** 走近了看：木架子高到画面外面 */
    ribs({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { hills: ['#a8a48e', '#968f74'], sun: null }); lens(v, 1, () => { flat(224, '#cbb080'); for (let n = -4; n < 9; n++) limb([[n * 92 + 60, 226], [n * 92 + 60, -420]], '#8f6846', 12); box(-1500, 222, 3400, 12, '#7d5638'); for (let n = -4; n < 9; n++) { const x = n * 92 + 20; box(x - 9, -420, 18, 660, '#b07e50'); box(x + 3, -420, 6, 660, '#936541'); } for (const y of [150, 60, -30, -120]) box(-1500, y, 3400, 9, '#a07048'); for (const y of [214, 188]) box(-1500, y, 1690, 25, '#c08e5e'); limb([[-1500, 213], [190, 213]], '#8f6846', 1.6); box(-1500, 238, 3400, 8, '#7d5638');
        limb([[322, 240], [312, 40]], '#8a5a34', 4); limb([[344, 240], [334, 40]], '#8a5a34', 4); for (let n = 0; n < 9; n++) limb([[321 - n, 226 - n * 21], [343 - n, 226 - n * 21]], '#8a5a34', 3.4); person('ham', 330, 120, { k: 0.72, face: -1, h1: [24, -72 + Math.abs(Math.sin(now * 5)) * 14], h2: [16, -50] });
        const a = Math.sin(now * 0.7); person('child', 178, 268, { k: 0.52, face: a > 0 ? 1 : -1, nod: -0.62, h1: [6, -40] }); person('woman', 142, 266, { k: 0.8, nod: -0.4 }); person('man2', 100, 264, { k: 0.84, nod: -0.36, h1: [10, -86] }); person('elder', 240, 270, { k: 0.8, face: 1, nod: -0.4 }); S.donkey(40, 268, 0.95, now, { load: 1 }); });
    },
    /** 熬沥青、刷墙 */
    tar({ s, now, p }) {
      const v = cam(p, now); S.wash(['#5a9ac8', '#b5d3d0']); lens(v, 1, () => { A.arkWall(560, 236, { door: 0, ramp: 0, pitch: 0 }); const e = lerp(60, 330, p.pitch); for (let r = 0; r < 14; r++) { const y = 236 - 27 * (r + 1) + 6, u = e + (RN[r] - 0.5) * 40 - r * 5; box(-1500, y, 1500 + u, 27.6, r % 2 ? '#4b332a' : '#54392e'); limb([[-1500, y], [u, y]], '#33231e', 2); } flat(236, '#c4a676');
        person('hamwife', e + 18, 252, { k: 0.92, face: -1, h1: [24, -78 + Math.sin(now * 3) * 18], h2: [10, -44] }); limb([[e + 18 - 22, 252 - 72 + Math.sin(now * 3) * 16], [e - 14, 252 - 76 + Math.sin(now * 3) * 16]], '#3a2620', 7);
        S.blaze(112, 268, 46, 26, now); for (const x of [84, 140]) limb([[x, 270], [112, 190]], '#5a3a26', 3); poly([[82, 226], [142, 226], [136, 254], [122, 262], [102, 262], [88, 254]], '#2a2224'); oval(112, 226, 30, 7, '#120c0e'); oval(108 + Math.sin(now * 2) * 8, 226, 4, 1.8, '#4a3a38'); for (let n = 0; n < 9; n++) { const u = (((now * 0.12 + n / 9) % 1) + 1) % 1; oval(112 + Math.sin(u * 4 + n) * 14 + u * 40, 216 - u * 230, 10 + u * 30, 8 + u * 20, `rgba(38,30,36,${0.5 * (1 - u)})`); }
        person('noahwife', 58, 268, { k: 0.92, h1: [38, -52 + Math.sin(now * 2) * 3], h2: [30, -48] }); limb([[58 + 33, 218], [58 + 52, 232]], '#8a5a34', 3); person('japhethwife', 178, 272, { k: 0.92, face: 1, h1: [16, -36], step: null }); poly([[186, 236], [204, 236], [201, 252], [189, 252]], '#6a4a34'); limb([[186, 236], [195, 226], [204, 236]], '#3a2620', 1.8); });
    },
    /** 空的船舱 */
    hollow({ s, now, p, B }) {
      const v = cam(p, now), go = Math.abs(p.x - B.p.x) > 2; S.wash(['#0d0a10', '#120d12']); lens(v, 1, () => { A.hold(236, { now, lamp: 0.02, sway: 0, slit: '#24305a' }); glow(p.x + 24, 180, 210, 0.8, '255,186,100'); for (const x of [-60, 120, 300, 480]) A.rails(x - 46, x + 44, 236, 44, '#4a3228'); person('noah', p.x, 250, { k: 0.88, step: go ? now * 3.4 : null, h1: [27, -62], nod: B.p.m ? -0.2 : 0 }); oil(p.x + 27, 250 - 62 * 0.88 + 1, 1.1, now); });
    },
    /** 门口：斜板放下来，路上空空的，挪亚坐着等 */
    door({ now, p }) {
      const v = cam(p, now); S.wash(['#5a9ac8', '#b5d3d0']); lens(v, 1, () => { A.arkWall(268, 240, { door: 1, lit: 0 }); flat(246, '#cbb080'); poly([[-60, 246], [-20, 246], [60, 420], [-240, 420]], '#dcc394'); person('noah', 250, 206, { k: 0.66, face: -1, sit: 1, seat: 6, nod: 0.02 + 0.05 * Math.sin(now * 0.6) }); A.arkDoor(268, 240, { door: 0.96 }); });
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
