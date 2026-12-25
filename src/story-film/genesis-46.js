// 《创世记》第 46 章，「讲成故事」的写法：老雅各带着全家离开迦南，怕这一走就回不来；夜里听见「不要怕」；数着火边的七十个人；最后在歌珊见到约瑟的面。
// 人物长相与布景在 bible-stage.js；上帝只用上面来的光。往右 = 往埃及去。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { bibleStage } from './bible-stage.js';
import { BROTHERS, EGYPT_FOLK, HALL, egyptStage, robedLook } from './egypt-stage.js';
import { RN, chain } from './people.js';

const START = {
  trek: { cx: 205, cy: 150, z: 0.9, back: 0, dawn: 0 },
  beer: { cx: 200, cy: 140, z: 0.8, fire: 0, night: 0, light: 0, up: 0, touch: 0, bow: 0, hand: 0 },
  night: { cx: 150, cy: 158, z: 1.5, fire: 0.15, night: 1, light: 0.8, up: 0, touch: 0, bow: 0, hand: 0 }, land: { cx: 160, cy: 150, z: 1.25 },
  camp4: { cx: 700, cy: 156, z: 1.7, jx: 690 }, hold: { cx: 166, cy: 146, z: 2.6, ch: 420, run: 1, hug: 1, see: 0 },
  leave: { cx: 190, cy: 150, z: 1.15 }, way: { on: 0 }, load: { cx: 210, cy: 160, z: 1.25 },
  camp: { cx: 200, cy: 150, z: 0.75, jx: -60 }, boys: { cx: 200, cy: 160, z: 1.3 }, jordan: { cx: 190, cy: 160, z: 1.2 },
  ahead: { cx: 200, cy: 160, z: 1.2 }, edge: { cx: 120, cy: 150, z: 1, wx: 60 }, ride: { cx: 210, cy: 165, z: 1.3 },
  meet: { cx: 230, cy: 160, z: 1, ch: 900, run: 0, hug: 0, see: 0 }, send: { cx: 200, cy: 150, z: 1.2 },
  kin: { cx: 210, cy: 160, z: 1, tell: 0, look: 0, say: 0, go: 0, flock: 0 }, court: { cx: 210, cy: 150, z: 1.1 }, street: { cx: 200, cy: 165, z: 1.25 },
};
export const BEATS = chain(START, [
  ['带着一家人往南走', 'trek', 7, { cx: 215, cy: 165, z: 1.25 }],
  ['走到别是巴，他叫大家停下', 'beer', 7, { cx: 190, cy: 140, z: 0.8 }],
  ['这个地方他认得', 'leave', 8, { cx: 225, cy: 160, z: 1.35 }],
  ['他在这里献祭', 'beer', 8, { cx: 205, cy: 150, z: 1.3, fire: 1, bow: 1 }],
  ['这片地，上帝答应过要给他', 'land', 8, { cx: 215, cy: 140, z: 0.92 }],
  ['夜里，别人都睡了', 'beer', 8, { up: 0, bow: 0, cx: 180, cy: 150, z: 1.05, night: 1, fire: 0.15, light: 0.55 }],
  ['「我在这里。」', 'beer', 5, { cx: 142, cy: 160, z: 1.9, up: 1, light: 0.75 }],
  ['我要让你在那里成为一个大民族', 'beer', 8, { cx: 170, cy: 120, z: 0.86, light: 1, bow: 1 }],
  ['他没有对儿子们说过他怕', 'beer', 6, { cx: 146, cy: 176, z: 2.5, light: 0.7, up: 0, bow: 0, hand: 1 }],
  ['我要亲自和你一同下埃及去', 'way', 9, { on: 1 }],
  ['约瑟要把手放在你的眼睛上', 'night', 7, { cx: 150, cy: 156, z: 1.7, light: 0.8, hand: 0 }],
  ['雅各在黑暗里坐着', 'night', 7, { cx: 148, cy: 164, z: 2.8, light: 0.08, touch: 1 }],
  ['天亮了，儿子们把父亲扶上车', 'load', 7, { cx: 190, cy: 160, z: 1.5 }],
  ['轮子压过沙地', 'trek', 6, { cx: 226, cy: 212, z: 2.7, dawn: 1 }],
  ['羊和牛跟在后面', 'trek', 6, { cx: -70, cy: 176, z: 1.2, dawn: 0.8 }],
  ['雅各回头看了一眼', 'trek', 7, { cx: 178, cy: 140, z: 1.7, back: 1, dawn: 0.5 }],
  ['都在这条路上', 'trek', 7, { cx: 200, cy: 150, z: 0.68, back: 0, dawn: 0 }],
  ['点起了四堆火', 'camp', 7, { cx: 300, cy: 160, z: 0.62, jx: -60 }],
  ['第一堆火边人最多', 'camp', 8, { cx: 60, cy: 166, z: 1.15, jx: -20 }],
  ['也有没能来的', 'camp', 6, { cx: 118, cy: 180, z: 1.95, jx: 60 }],
  ['第二堆火边是悉帕的儿孙', 'camp', 8, { cx: 425, cy: 166, z: 0.95, jx: 440 }],
  ['最后一堆火边', 'camp', 7, { cx: 735, cy: 170, z: 1.35, jx: 640 }],
  ['另一个不在火边', 'camp', 6, { cx: 782, cy: 226, z: 2.4, jx: 690 }],
  ['约瑟在埃及也有了两个孩子', 'boys', 7, { cx: 200, cy: 165, z: 1.5 }],
  ['加上约瑟和两个孩子', 'camp4', 7, { cx: 690, cy: 154, z: 2, jx: 690 }],
  ['只有一个人，一根手杖', 'jordan', 7, { cx: 215, cy: 165, z: 1.45 }],
  ['四堆火就围得下', 'camp4', 8, { cx: 380, cy: 90, z: 0.5, jx: 690 }],
  ['雅各打发犹大先去见约瑟', 'ahead', 6, { cx: 215, cy: 165, z: 1.4 }],
  ['沙地走到了尽头', 'edge', 8, { cx: 330, cy: 145, z: 0.85, wx: 250 }],
  ['约瑟没有坐在大厅里等', 'ride', 7, { cx: 195, cy: 158, z: 1.5 }],
  ['雅各老了，眼睛看不清楚', 'meet', 8, { cx: 265, cy: 160, z: 1.05, ch: 420 }],
  ['那个人跑到他面前', 'meet', 6, { cx: 205, cy: 162, z: 1.5, run: 1 }],
  ['约瑟搂着父亲的脖子', 'meet', 7, { cx: 164, cy: 152, z: 2.3, hug: 1 }],
  ['雅各打发这个孩子出门', 'send', 8, { cx: 235, cy: 160, z: 1.3 }],
  ['他等到了今天', 'hold', 7, { cx: 166, cy: 150, z: 2.9 }],
  ['我亲眼见到了你的面', 'hold', 8, { cx: 172, cy: 146, z: 2, hug: 0, see: 1 }],
  ['哭过了，约瑟擦干眼睛', 'kin', 6, { cx: 210, cy: 158, z: 1.05 }],
  ['还要告诉法老', 'kin', 6, { cx: 262, cy: 156, z: 1.6, tell: 1 }],
  ['兄弟们低头看看自己', 'kin', 7, { cx: 113, cy: 178, z: 2.7, tell: 0, look: 1 }],
  ['约瑟把话一句一句教给他们', 'court', 8, { cx: 208, cy: 150, z: 1.18 }],
  ['他们要回答', 'kin', 7, { cx: 112, cy: 156, z: 1.5, look: 0, say: 1, tell: 0.4 }],
  ['这句话在埃及不好听', 'street', 7, { cx: 205, cy: 165, z: 1.4 }],
  ['一家人住在一起，羊也有草吃', 'kin', 8, { cx: 90, cy: 140, z: 0.66, say: 0, tell: 0, flock: 1 }],
  ['约瑟上了车，回去见法老', 'kin', 7, { cx: 470, cy: 158, z: 1.1, go: 1 }],
  ['小声地练那一句话', 'kin', 7, { cx: 78, cy: 160, z: 1.7, go: 1, say: 1, flock: 1 }],
]);

const mod = (x, m) => ((x % m) + m) % m;

const sets = (K) => {
  const { g } = K, S = bibleStage(K, {
    ...EGYPT_FOLK, robed: robedLook(K.g),
    ...BROTHERS,
    girl: { skin: '#b57c55', hair: '#2a1a18', top: '#cf7a86', cloth: '#cf7a86', shade: '#a95c68', sash: '#f0d9a0', edge: '#e8cf9a', gown: 1 },
    boy1: { skin: '#b57c55', hair: '#17131a', top: '#f1ead8', cloth: '#f1ead8', shade: '#cfc6ae', sash: '#2f7fa0', edge: '#f0b451', gown: 0 },
    boy2: { skin: '#b57c55', hair: '#17131a', top: '#f1ead8', cloth: '#f1ead8', shade: '#cfc6ae', sash: '#c2593c', edge: '#f0b451', gown: 0 },
  }), { person, poly, limb, box, oval, glow, fade, put, wash, lens, cam, sky, flat, above, tent, palm, bush, rock, sheep, donkey, altar, well, staff, dust, stars, ridge, blaze, jar } = S, E = egyptStage(S, K), lord = E.lord;

  const wheel = (x, y, r, roll) => { g.beginPath(); g.arc(x, y, r, 0, TAU); g.strokeStyle = '#5a3823'; g.lineWidth = 5; g.stroke(); g.beginPath(); g.arc(x, y, r - 1.5, 0, TAU); g.strokeStyle = '#d9a55c'; g.lineWidth = 1.6; g.stroke(); for (let n = 0; n < 6; n++) { const t = (n / 6) * TAU + roll; limb([[x, y], [x + Math.cos(t) * (r - 2), y + Math.sin(t) * (r - 2)]], '#7a4e2e', 2.8); } oval(x, y, 4, 4, '#d9a55c'); };
  /** 拉车的牛，头朝右 */
  const ox = (x, y, k, now, go = 1, c = '#c98f5c', d = '#a26c40') => put(x, y, k, () => { [[-26, d, 0], [20, d, 3.1], [-19, c, 1.6], [27, c, 4.7]].forEach(([u, q, h]) => { const w = go ? Math.sin(now * 4 + h) * 7 : 0; limb([[u, -30], [u + w * 0.4, -15], [u + w, -2]], q, 6.4); }); limb([[-36, -48], [-42, -34], [-41, -18]], d, 3); oval(0, -42, 36, 16, c); oval(18, -50, 14, 10, c); const b = go ? Math.sin(now * 4) * 1.4 : 0; limb([[30, -46], [46, -52 + b]], c, 15); poly([[42, -62 + b], [60, -50 + b], [61, -40 + b], [50, -42 + b], [40, -48 + b]], c); oval(59, -44 + b, 4.6, 4.4, d); limb([[43, -61 + b], [40, -74 + b], [48, -80 + b]], '#efe3c8', 3.4); limb([[38, -57 + b], [31, -53 + b]], d, 4.6); });
  /** 法老派来的车：两对轮子，木头的车厢，亚麻的篷。inside 画坐在里面的人（原点在车板上） */
  const wagon = (x, y, k, roll, inside, roof = 1) => put(x, y, k, () => {
    if (roof) { for (const u of [-50, 50]) limb([[u, -34], [u, -112]], '#7a4e2e', 3.4); g.beginPath(); g.moveTo(-60, -108); g.quadraticCurveTo(0, -132, 60, -108); g.lineTo(60, -100); g.quadraticCurveTo(0, -122, -60, -100); g.closePath(); g.fillStyle = '#efe4c8'; g.fill(); for (let n = 0; n < 5; n++) limb([[-46 + n * 23, -113 - (n === 2 ? 5 : n % 4 ? 3 : 0)], [-46 + n * 23, -105 - (n === 2 ? 5 : n % 4 ? 3 : 0)]], '#2f7fa0', 4); }
    if (inside) put(0, -32, 1, inside);
    box(-60, -46, 120, 22, '#a86f3e', 3); limb([[-60, -46], [60, -46]], '#e6b768', 3); for (let n = 0; n < 6; n++) { poly([[-50 + n * 20, -40], [-42 + n * 20, -30], [-58 + n * 20, -30]], n % 2 ? '#2f7fa0' : '#c2593c'); } limb([[58, -28], [104, -34]], '#7a4e2e', 4);
    wheel(-34, -18, 18, roll); wheel(34, -18, 18, roll);
  });
  const horse = (x, y, k, now, c, d) => put(x, y, k, () => { [[-25, d, 0], [19, d, 2.4], [-19, c, 0.9], [26, c, 3.3]].forEach(([u, q, h]) => { const w = Math.sin(now * 9 + h); limb([[u, -34], [u + w * 13, -18], [u + w * 21 - 3, -4 - Math.max(0, Math.cos(now * 9 + h)) * 11]], q, 6); }); const t = Math.sin(now * 9) * 2; limb([[-31, -46], [-46, -48], [-58, -38 + t]], '#5a3d30', 6); oval(0, -43, 34, 14.5, c); poly([[14, -54], [36, -80 + t], [47, -74 + t], [33, -36]], c); limb([[40, -77 + t], [56, -64 + t]], c, 11); poly([[36, -83 + t], [38, -92 + t], [44, -81 + t]], c); poly([[11, -53], [28, -80 + t], [37, -84 + t], [25, -56]], '#5a3d30'); limb([[49, -73 + t], [45, -61 + t]], '#c2593c', 2.4); limb([[7, -57], [12, -41], [7, -29]], '#2f7fa0', 4); limb([[38, -88 + t], [32, -106 + t]], '#2f7fa0', 4); });
  /** 约瑟的马车，车头朝右；inside 画车上的人（原点在车板） */
  const chariot = (x, y, k, now, { go = 1, face = 1, inside } = {}) => put(x, y, k, () => { const t = go ? now : 0.4; limb([[14, -24], [120, -48]], '#7a4e2e', 4); horse(96, -4, 1.08, t + 0.25, '#d8cbb8', '#b8aa96'); horse(108, 0, 1.12, t, '#f4efe6', '#d8cfc0'); if (inside) put(-4, -22, 1, inside); g.beginPath(); g.moveTo(-26, -20); g.lineTo(-22, -34); g.quadraticCurveTo(0, -40, 10, -66); g.quadraticCurveTo(28, -62, 26, -20); g.closePath(); g.fillStyle = '#e0a040'; g.fill(); limb([[-22, -34], [-6, -40], [10, -66], [24, -58], [26, -20]], '#b8433a', 3); limb([[-28, -20], [28, -20]], '#8a5a34', 5); oval(12, -42, 5, 7, '#2f7f8a'); wheel(-6, -18, 18, go ? now * 8 : 0.3); }, 0, face);
  const grass = (x0, x1, y, h, now, c = '#6fa052') => { for (let x = x0; x < x1; x += 11) { const i = mod(Math.round(x / 11), 200), w = Math.sin(now * 1.2 + x * 0.04) * 2.4; limb([[x, y + RN[i] * 8], [x + w, y - h * (0.5 + RN[i + 40] * 0.6) + RN[i] * 8]], i % 2 ? c : '#89b55f', 2); } };
  const reeds = (x, y, k, now) => put(x, y, k, () => { for (let n = 0; n < 9; n++) { const w = Math.sin(now + n) * 2, u = -20 + n * 5; limb([[u, 0], [u + w, -44 - RN[n] * 22]], '#5f8f4e', 2); const ey = -44 - RN[n] * 22; for (const a of [-0.9, -0.4, 0, 0.4, 0.9]) limb([[u + w, ey], [u + w + Math.sin(a) * 11, ey - Math.cos(a) * 9]], '#8fb560', 1.4); } });
  const sleeper = (x, y, c, hair, now, f = 1) => put(x, y, 1, () => { oval(-34, -9, 8, 8, hair); oval(-36, -7, 6, 6, '#a56b45'); const b = Math.sin(now * 1.2 + x) * 0.8; g.beginPath(); g.moveTo(-28, 0); g.quadraticCurveTo(-26, -18 - b, -8, -17 - b); g.quadraticCurveTo(20, -15, 44, 0); g.closePath(); g.fillStyle = c; g.fill(); }, 0, f);
  /** 绿色的歌珊：河汊、棕榈、草 */
  const goshen = (v, now, from = -1500) => {
    sky('day', v, now, { sun: [330, 20, 17], hills: null });
    lens(v, 0.4, () => { flat(176, '#8fb878'); box(-1500, 182, 3500, 15, '#7fbcd0'); for (let n = 0; n < 30; n++) limb([[-600 + n * 58 + Math.sin(now + n) * 5, 187 + (n % 3) * 3], [-580 + n * 58 + Math.sin(now + n) * 5, 187 + (n % 3) * 3]], '#b8dfe6', 1.4); for (let n = 0; n < 12; n++) palm(-420 + n * 112 + RN[n] * 50, 182, 0.52 + RN[n + 9] * 0.2, now); });
    lens(v, 0.7, () => { g.fillStyle = '#7aa95c'; g.fillRect(from, 206, 4000, 600); for (let n = 0; n < 9; n++) reeds(Math.max(from, -500) + n * 135, 212, 0.75, now); });
  };
  const desert = (v, now, off, kind, sun) => { sky(kind, v, now, { sun, hills: null }); const H = kind === 'dawn' ? ['#b08a94', '#c79a7c'] : ['#b9a48c', '#c9a878']; lens(v, 0.28, () => ridge(192, 34, H[0], 0.011, off * 0.003 + 1)); lens(v, 0.5, () => ridge(206, 18, H[1], 0.017, off * 0.008 + 4)); };
  const BRO = ['reuben', 'simeon', 'levi', 'judah', 'dan', 'naphtali', 'gad', 'benjamin'];

  const SETS = {
    /** 往埃及走的一家人。车一直走，地往后退 */
    trek({ now, p }) {
      const v = cam(p, now), off = now * 34; desert(v, now, off, 'noon', [330, 60, 18]); if (p.dawn > 0.01) fade(p.dawn, () => desert(v, now, off, 'dawn', [330, 60, 18]));
      if (p.back > 0.02) lens(v, 0.45, () => fade(p.back, () => { ridge(196, 58, '#8f7a86', 0.012, 2 + off * 0.001); }));
      lens(v, 1, () => {
        flat(222, '#dcb983'); for (let n = 0; n < 34; n++) { const x = -560 + mod(n * 47 - off, 1600), y = 236 + RN[n] * 90; oval(x, y, 9 + RN[n + 5] * 14, 2.2, n % 2 ? '#cba66f' : '#e8c994'); } for (let n = 0; n < 6; n++) rock(-600 + mod(n * 270 - off, 1620), 226, 0.5 + RN[n] * 0.5, '#b08d68', '#94734f');
        const st = now * 4.6;
        for (let n = 0; n < 7; n++) sheep(-150 + n * 30 + Math.sin(now + n) * 3, 230 + (n % 3) * 7 - Math.abs(Math.sin(now * 5 + n)) * 2, 1.35, now, n % 3 === 2 ? '#8a6a52' : '#f2ead9'); ox(-215, 232, 0.95, now, 1, '#8a5f45', '#6d4833'); person('gad', -62 + 90, 234, { k: 1.03, step: st, h1: [20, -50] }); staff(28 + 20.6, 234, 84, 1);
        limb([[240, 176], [404, 186]], '#7a4e2e', 4); ox(400, 226, 1.12, now, 1, '#b07b4c', '#8f5f38'); wagon(222, 230, 1.12, now * 1.9, () => {
          person('woman', -36, 0, { k: 0.86, sit: 1, seat: 10, breath: Math.sin(now * 1.3) * 0.4 }); person('child', -10, 0, { k: 0.6, sit: 1, seat: 12 });
          person('jacobold', p.back > 0.5 ? 34 : 22, 0, { k: 0.94, face: p.back > 0.5 ? -1 : 1, sit: 1, seat: 12, nod: 0.12, h1: [24, -30], breath: Math.sin(now * 1.1) * 0.5 });
        }); ox(410, 233, 1.18, now + 0.5);
        limb([[182, 226 - 62], [456, 226 - 64]], 'rgba(90,56,35,0)', 1);
        person('judah', 510, 234, { k: 1.05, step: st + 1, h1: [22, -52] }); staff(533, 234, 92, 1); person('simeon', 560, 236, { k: 1.05, step: st + 2.4 }); person('woman2', 95, 236, { k: 1, step: st + 3, h1: [20, -46] }); person('girl', 126, 238, { k: 0.66, step: st * 1.3 }); donkey(-300, 232, 1.4, now, { load: 1, go: 1 }); dust(250, now, 0.12);
      });
    },
    /** 别是巴：以撒的坛、井、一棵树。白天献祭，夜里有光 */
    beer({ now, p }) {
      const v = cam(p, now), N = p.night; sky('dusk', v, now, { sun: [40, 120, 18], hills: ['#94697a', '#7a5568'] }); if (N > 0.01) fade(N, () => sky('night', v, now, { hills: ['#262c54', '#1c2144'] }));
      const m = (a, b) => { const h = (s, i) => parseInt(s.slice(i, i + 2), 16); return `rgb(${[1, 3, 5].map((i) => Math.round(lerp(h(a, i), h(b, i), N))).join(',')})`; };
      lens(v, 1, () => {
        flat(222, m('#c9925e', '#2c2f52')); for (let n = 0; n < 18; n++) oval(-300 + n * 58, 240 + RN[n] * 80, 20, 2.6, m('#b57f50', '#262846'));
        // 一棵柽柳
        limb([[-52, 228], [-46, 170], [-60, 120]], m('#6a4634', '#1f1d34'), 11); limb([[-46, 170], [-22, 128]], m('#6a4634', '#1f1d34'), 7); for (const [x, y, r] of [[-78, 112, 36], [-42, 92, 40], [-8, 116, 32], [-50, 128, 34]]) oval(x, y, r * 1.2, r * 0.8, m('#6f7f4e', '#252c4a')); for (let n = 0; n < 14; n++) limb([[-100 + n * 9, 122], [-101 + n * 9 + Math.sin(now + n) * 2, 146 + RN[n] * 12]], m('#7f8f5a', '#2b3354'), 2.4);
        wagon(388, 226, 1.05, 0.4, null); well(-150, 230, 1.3);
        if (N < 0.98) fade(1 - N, () => { [['reuben', 262], ['judah', 290], ['levi', 322], ['benjamin', 346]].forEach(([w, x], i) => person(w, x, 230, { k: 1.02, face: -1, nod: 0.1 + 0.3 * p.bow, breath: Math.sin(now * 1.2 + i) * 0.5 })); person('woman', 452, 232, { k: 0.96, face: -1, h1: [18, -40] }); person('child', 478, 232, { k: 0.6, face: -1 }); });
        if (N > 0.02) fade(N, () => { sleeper(286, 238, '#5a4668', '#1d1518', now); sleeper(352, 244, '#3f5a62', '#2a1c1a', now, -1); sleeper(250, 256, '#6a5046', '#33221c', now); });
        altar(196, 230, 1.35, now, 34 * p.fire); for (let n = 0; n < 9; n++) { const u = mod(now * 0.09 + n / 9, 1); if (p.fire > 0.3) oval(196 + Math.sin(u * 5 + n) * 10 * u + u * 16, 176 - u * 210, 6 + u * 18, 6 + u * 15, `rgba(236,220,210,${0.22 * Math.sin(Math.PI * u) * p.fire * (1 - N * 0.6)})`); }
        above(146, 196, p.light, now);
        const st = 1 - ramp(N, 0, 0.7) * (1 - p.up), sit = 1 - st, h = p.touch; // 白天站着；夜里坐着，听见叫他就站起来
        if (sit > 0.02) rock(132, 232, 0.72, m('#a08468', '#4a4a6c'), m('#846a50', '#3a3a5a'));
        person('jacobold', 136, 232, { k: 1.05, sit, seat: 14, nod: 0.1 + 0.32 * p.bow - 0.22 * p.light * (1 - p.bow) + 0.22 * p.hand + 0.12 * h, lean: 0.06 + 0.22 * p.bow, rim: 0.7 * p.light, rimC: '255,236,190', h1: h > 0.02 ? [lerp(16, 13, h), lerp(-24, -65 , h)] : p.hand > 0.02 ? [lerp(17, 21, p.hand), lerp(-25, -20, p.hand)] : [lerp(18, 26, st) + 3 * p.bow, lerp(-26, -56, st) - 8 * p.bow], h2: st > 0.5 ? [22 + 3 * p.bow, -50 - 8 * p.bow] : p.hand > 0.02 ? [19, -22] : undefined, breath: Math.sin(now * 1.1) * 0.6 });
        if (sit > 0.5) limb([[104, 234], [116, 158]], m('#8a5a34', '#5a4660'), 3.4);
      });
    },
    /** 很多年前：年轻的雅各从这里离开家 */
    leave({ s, now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [330, 132, 18], hills: ['#9a7f98', '#87708a'] });
      lens(v, 1, () => { flat(222, '#c9a27a'); poly([[150, 224], [560, 232], [900, 300], [500, 330]], '#dcb98c'); tent(30, 228, 2.1, 0.5); well(-120, 230, 1.2); altar(150, 226, 0.85); person('isaacold', 98, 230, { k: 1.02, nod: 0.15, h1: [20, -40], breath: Math.sin(now) * 0.4 }); staff(119, 230, 74); person('rebekah', 76, 231, { k: 0.98, h1: [22, -72 + Math.sin(now * 2) * 2] }); const x = 205 + s * 11; person('jacob', x, 234, { k: 1.05, step: now * 4.4, h1: [22, -54] }); staff(x + 23, 234, 88); limb([[x - 14, 164], [x - 20, 176]], '#8a5a34', 12); });
    },
    /** 我要亲自和你一同下去：一团光跟着小小的车队，走过一整条长路 */
    way({ s, now }) {
      const u = ramp(s, 0.2, 7.5), v = { cx: 200 + 20 * u, cy: 145, z: 1.02 + 0.08 * u }; wash(['#0b0f2c', '#1a2350', '#35396a']); lens(v, 0.12, () => stars(1, now));
      lens(v, 0.3, () => { ridge(112, 44, '#232a56', 0.012, 2); });
      const R = [[-160, 118], [-40, 122], [60, 136], [130, 160], [90, 188], [170, 208], [290, 214], [420, 238], [620, 262]], on = (t) => { const q = cl(t) * (R.length - 1), i = Math.min(R.length - 2, Math.floor(q)), k = q - i; const w = k * k * (3 - 2 * k); return [lerp(R[i][0], R[i + 1][0], k), lerp(R[i][1], R[i + 1][1], w)]; };
      lens(v, 1, () => {
        poly([[-1500, 900], [-1500, 116], [-100, 110], [120, 120], [420, 116], [900, 110], [1900, 120], [1900, 900]], '#2f335e'); poly([[-1500, 900], [-1500, 190], [-60, 170], [160, 176], [420, 160], [900, 170], [1900, 190], [1900, 900]], '#383b68');
        poly([[330, 118], [380, 118], [420, 170], [560, 240], [900, 330], [700, 400], [470, 262], [370, 180]], '#3f6f94'); for (let n = 0; n < 7; n++) palm(356 + n * 34 - (n % 2) * 60, 138 + n * 17, 0.26 + n * 0.05, now);
        for (let n = 0; n < 60; n++) { const a = on(0.12 + n / 80), b = on(0.12 + (n + 1) / 80); limb([a, b], '#8a7a86', lerp(3, 13, n / 60)); }
        const t0 = lerp(0.2, 0.68, u), [lx, ly] = on(t0); glow(lx, ly - 20, 120, 0.75, '255,236,190'); glow(lx, ly - 110, 150, 0.35, '255,236,190'); g.save(); g.translate(lx, ly - 90); g.scale(0.4, 1.5); glow(0, 0, 90, 0.5, '255,240,205'); g.restore();
        for (let n = 0; n < 4; n++) { const [x, y] = on(t0 - n * 0.052 + 0.05), k = lerp(0.2, 0.42, t0); ox(x + 46 * k * 1.6, y + 3, k, now + n); wagon(x, y + 3, k, now * 2, null); } for (let n = 0; n < 5; n++) { const [x, y] = on(t0 - 0.2 - n * 0.012); sheep(x, y + 2, 0.35, now); }
        for (let n = 0; n < 22; n++) { const [x, y] = on(lerp(t0, 0.14, n / 22)); oval(x, y - 3 + Math.sin(now * 2 + n) * 1, 1.5, 1.5, `rgba(255,238,196,${0.75 * u})`); }
      });
    },
    /** 天亮，扶父亲上车 */
    load({ s, now, p }) {
      const v = cam(p, now), up = ramp(s, 0.6, 3.6); sky('dawn', v, now, { sun: [60, 130, 20], hills: ['#a5828f', '#8f7084'] });
      lens(v, 1, () => { flat(222, '#d3a678'); ox(410, 230, 1.15, now, 0); wagon(238, 230, 1.14, 0.2, () => { person('woman', 24, 0, { k: 0.88, sit: 1, seat: 12, face: -1 }); person('child', 0, 0, { k: 0.6, sit: 1, seat: 12, face: -1 }); }); limb([[352, 192], [380, 194]], '#7a4e2e', 4);
        box(118, 212, 44, 18, '#8a5a34', 3); box(126, 196, 30, 17, '#a06c40', 3);
        const jx = lerp(112, 140, up), jy = lerp(232, 198, up); person('jacobold', jx, jy, { k: 1.03, lean: 0.16, nod: 0.12, step: up < 0.98 && up > 0.02 ? up * 5 : null, h1: [34, -62], h2: [18, -60] }); person('reuben', jx - 38, 233, { k: 1.06, h1: [28, lerp(-60, -72, up)], lean: 0.12 }); person('judah', 190, 238, { k: 1.06, face: -1, h1: [lerp(37, 30, up), lerp(-62, -84, up)], lean: 0.08 }); person('girl', 28, 236, { k: 0.66, h1: [14, -40] }); person('woman2', 4, 235, { k: 1 }); });
    },
    /** 旷野过夜：四堆火，雅各一堆一堆走过去 */
    camp({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [330, 6, 13], hills: ['#2a2f58', '#232748'] });
      const F = [[60, [['reuben', -64, 1], ['simeon', -36, 1], ['levi', 34, -1], ['judah', 62, -1], ['girl', 92, -1, 0.7], ['child', -92, 1, 0.68], ['issachar', 118, -1]]], [340, [['gad', -48, 1], ['asher', 46, -1], ['child', 74, -1, 0.68], ['woman2', -78, 1]]], [545, [['dan', -44, 1], ['naphtali', 44, -1], ['girl', 70, -1, 0.7]]], [745, [['benjamin', -46, 1], ['child', -78, 1, 0.68], ['girl', -100, 1, 0.6]]]];
      lens(v, 1, () => {
        flat(208, '#33345a'); for (let n = 0; n < 26; n++) oval(-420 + n * 62, 226 + RN[n] * 90, 24, 2.6, '#2b2c4e'); wagon(-190, 222, 1.05, 0.3, null); wagon(215, 214, 0.8, 0.3, null); wagon(930, 222, 1.05, 0.3, null);
        for (const [x] of F) glow(x, 226, 130, 0.5, '255,170,90'); person('jacobold', p.jx, 220, { k: 1.03, face: 1, nod: 0.22, step: p.jx > -59 && ![-20, 60, 440, 640, 690].some((q) => Math.abs(q - p.jx) < 0.6) ? p.jx * 0.09 : null, h1: [22, -52], breath: Math.sin(now) * 0.5 }); staff(p.jx + 22.6, 220, 84);
        for (const [x, who] of F) { who.forEach(([w, d, f, k = 1], i) => person(w, x + d, 240 + (i % 2) * 5, { k: k * 1.02, face: f, sit: 1, seat: 8, legs: 'cross', nod: 0.12 + (w === 'judah' ? 0.35 * ramp(p.z, 1.6, 2.2) : 0), h1: i % 2 ? [22, -24] : undefined, breath: Math.sin(now * 1.2 + i) * 0.5, rim: 0.22, rimC: '255,180,100' })); for (const [a, b] of [[-15, 10], [15, 10], [0, 13]]) limb([[x - a, 243 + b * 0.2], [x + a, 236 + b * 0.5]], '#5a3a30', 5); blaze(x, 242, 32, 34 + 3 * Math.sin(now * 3 + x), now); }
        // 给另一个儿子空着的地方：一块垫子，一只碗
        poly([[775, 246], [826, 246], [834, 256], [770, 256]], '#b8646a'); limb([[771, 256], [833, 256]], '#e0b87a', 2); limb([[776, 246], [825, 246]], '#e0b87a', 1.6); oval(802, 246, 10, 3.4, '#5a3626'); poly([[792, 246], [812, 246], [807, 253], [797, 253]], '#b06a40');
      });
    },
    /** 埃及：约瑟的两个孩子，雅各还没有见过 */
    boys({ s, now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [320, 20, 16], hills: null }); lens(v, 0.4, () => { flat(170, '#c9b27a'); box(-1500, 178, 3500, 30, '#5fa3bd'); for (let n = 0; n < 24; n++) limb([[-500 + n * 60 + Math.sin(now + n) * 6, 184 + (n % 4) * 5], [-478 + n * 60 + Math.sin(now + n) * 6, 184 + (n % 4) * 5]], '#a5d3de', 1.6); for (let n = 0; n < 9; n++) palm(-300 + n * 130, 180, 0.5, now); });
      lens(v, 1, () => { box(-1500, 214, 3500, 900, '#dcc79a'); for (let n = -12; n < 20; n++) limb([[n * 56, 216], [n * 70 - 40, 340]], '#c7b083', 2); box(-1500, 204, 3500, 12, '#efe0b8'); for (const x of [-110, 30, 372, 512]) { box(x - 15, -200, 30, 420, '#e6d3a4'); box(x - 15, -200, 9, 420, '#f2e4bd'); box(x - 20, 206, 40, 14, '#c9b483'); for (const [y, c] of [[70, '#2f7fa0'], [78, '#c2593c'], [86, '#2f8f8a']]) box(x - 15, y, 30, 6, c); }
        lord(128, 236, { k: 1.06, sit: 1, seat: 26, nod: 0.2, h1: [30, -34], breath: Math.sin(now) * 0.4 }); box(100, 212, 44, 24, '#8a5a34', 3); limb([[100, 212], [144, 212]], '#f0b451', 3); person('egyptwoman', 296, 236, { k: 1.02, face: -1, h1: [18, -44], nod: 0.15 });
        const hop = Math.abs(Math.sin(now * 3)) * 5, bx = 184 + ramp(s, 0.2, 2.4) * 8; person('boy1', bx, 238 - hop * 0.4, { k: 0.66, face: -1, h1: [26, -62], h2: [22, -56] }); person('boy2', 246, 238 - hop, { k: 0.54, face: -1, h1: [18, -88], h2: [-10, -86] }); const u = mod(now * 0.45, 1); oval(lerp(236, 200, u), 188 - Math.sin(Math.PI * u) * 30, 5, 5, '#c2593c'); });
    },
    /** 很多年前过约旦河：一个人，一根手杖 */
    jordan({ s, now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [90, 124, 17], hills: ['#8a6078', '#6f4c66'] }); lens(v, 0.7, () => { flat(208, '#8f7a58'); for (let n = 0; n < 12; n++) bush(-300 + n * 74, 214, 0.9, '#6f7a4e'); });
      const x = 150 + s * 9, y = 250; lens(v, 1, () => { box(-1600, 222, 3600, 900, '#5a7f98'); for (let n = 0; n < 44; n++) limb([[-300 + mod(n * 41 + now * 16, 1000), 228 + (n % 9) * 10], [-272 + mod(n * 41 + now * 16, 1000), 228 + (n % 9) * 10]], n % 3 ? '#7ba0b4' : '#e2b48c', 2); person('jacob', x, y, { k: 1.1, step: now * 2.6, h1: [26, -62], lean: 0.08 }); staff(x + 28.6, y + 6, 104); limb([[x - 13, 176], [x - 19, 190]], '#8a5a34', 12); box(x - 60, 232, 130, 60, '#5a7f98'); for (let n = 0; n < 3; n++) { const r = mod(now * 0.5 + n / 3, 1); g.beginPath(); g.ellipse(x, 233, 18 + r * 36, 3 + r * 5, 0, 0, Math.PI); g.strokeStyle = `rgba(230,226,214,${0.6 * (1 - r)})`; g.lineWidth = 2; g.stroke(); } reeds(20, 236, 1.1, now); reeds(400, 238, 1.2, now); });
    },
    /** 犹大骑驴先走一步 */
    ahead({ s, now, p }) {
      const v = cam(p, now), off = now * 60; desert(v, now, off, 'noon', [70, 14, 16]); lens(v, 1, () => { flat(222, '#dcb983'); for (let n = 0; n < 30; n++) oval(-400 + mod(n * 47 - off, 1300), 236 + RN[n] * 80, 10 + RN[n + 5] * 14, 2.2, n % 2 ? '#cba66f' : '#e8c994'); const b = Math.abs(Math.sin(now * 5)) * 2, q = -s * 9; fade(0.9, () => { wagon(40 + q, 218, 0.36, now * 2, null); ox(100 + q, 218, 0.4, now); }); put(218, 234 - b, 1.62, () => donkey(0, 0, 1, now * 1.4, { go: 1 })); person('judah', 212, 226 - b, { k: 1.05, sit: 1, seat: 52, h1: [32, -72], lean: 0.12, breath: 0 }); limb([[212 + 33, 226 - b - 76], [270, 154 - b]], '#5a3a30', 2); }); dust(238, now * 3, 0.16);
    },
    /** 沙地走到尽头，歌珊是绿的 */
    edge({ now, p }) {
      const v = cam(p, now); goshen(v, now, 150); lens(v, 0.7, () => poly([[-1500, 205], [120, 205], [190, 230], [120, 1100], [-1500, 1100]], '#d8b782'));
      lens(v, 1, () => { flat(224, '#80b05e'); { const E1 = [[-1500, 1200], [-1500, 222], [170, 222]]; for (let y = 224; y < 470; y += 6) E1.push([232 + Math.sin(y * 0.045) * 26 + (y - 224) * 0.25, y]); E1.push([300, 1200]); poly(E1, '#dcb983'); } grass(262, 900, 236, 14, now); for (let n = 0; n < 9; n++) bush(300 + n * 70, 226, 0.7, '#5f9a50'); const x = p.wx, st = now * 4.6; ox(x + 172, 233, 1.1, now); wagon(x, 230, 1.08, x * 0.05 + now * 1.4, () => { person('child', -30, 0, { k: 0.6, sit: 1, seat: 12, h1: [16, -66] }); person('jacobold', 18, 0, { k: 0.94, sit: 1, seat: 12, h1: [30, -52], breath: 0.4 }); }); limb([[x + 110, 193], [x + 140, 190]], '#7a4e2e', 4); person('reuben', x + 262, 238, { k: 1.05, step: st }); person('simeon', x - 100, 238, { k: 1.05, step: st + 1 }); person('woman', x - 140, 238, { k: 0.98, step: st + 2 }); for (let n = 0; n < 6; n++) sheep(x - 190 - n * 30, 238 + (n % 2) * 7, 1.3, now); });
    },
    /** 约瑟赶着车来（往左） */
    ride({ now, p }) {
      const v = cam(p, now), off = now * 190; sky('day', v, now, { sun: [80, 20, 16], hills: null });
      lens(v, 0.4, () => { flat(180, '#9dbb7c'); box(-1500, 186, 3500, 14, '#7fbcd0'); for (let n = 0; n < 10; n++) palm(-460 + mod(n * 128 + off * 0.2, 1280), 188, 0.62, now); }); lens(v, 0.7, () => { flat(208, '#7aa95c'); for (let n = 0; n < 9; n++) reeds(-460 + mod(n * 150 + off * 0.6, 1350), 214, 0.9, now); });
      lens(v, 1, () => { flat(226, '#c9ae78'); for (let n = 0; n < 32; n++) limb([[-420 + mod(n * 53 + off, 1300), 240 + RN[n] * 60], [-380 + mod(n * 53 + off, 1300), 240 + RN[n] * 60]], n % 2 ? '#b89a64' : '#dcc490', 3); for (let n = 0; n < 9; n++) { const u = mod(now * 0.9 + n / 9, 1); oval(290 + u * 150, 232 - u * 26 + (n % 3) * 6, 8 + u * 22, 6 + u * 13, `rgba(236,214,170,${0.5 * (1 - u)})`); } const b = Math.sin(now * 11) * 1.2; chariot(262, 238 + b, 1.12, now, { face: -1, inside: () => { lord(0, 0, { k: 0.98, lean: 0.2, h1: [32, -62], h2: [30, -58] }); limb([[32, -60], [120, -52]], '#5a3a30', 1.8); limb([[30, -56], [108, -46]], '#5a3a30', 1.8); } }); });
    },
    /** 父子见面 */
    meet({ now, p }) {
      const v = cam(p, now), run = p.run; goshen(v, now);
      lens(v, 1, () => {
        flat(226, '#86b562'); poly([[-1500, 236], [700, 234], [1900, 240], [1900, 300], [600, 272], [-1500, 290]], '#d3bb84'); grass(-300, 900, 232, 10, now); ox(-86, 230, 1.1, now, 0); wagon(22, 230, 1.08, 0.3, () => { person('woman', -26, 0, { k: 0.88, sit: 1, seat: 12 }); person('child', 6, 0, { k: 0.6, sit: 1, seat: 12, h1: [18, -58] }); }); person('reuben', 82, 232, { k: 1.03, h1: [18, -44] });
        const far = cl((p.ch - 420) / 480), cy = lerp(240, 228, far), ck = lerp(1.05, 0.5, far); for (let n = 0; n < 12; n++) { const u = mod(now * 0.6 + n / 12, 1); oval(p.ch + 30 + u * 110 * ck, cy - 8 - u * 46 * ck, (12 + u * 32) * ck, (9 + u * 20) * ck, `rgba(238,218,176,${(0.2 + 0.45 * Math.min(1, far * 4)) * (1 - u)})`); }
        chariot(p.ch, cy, ck, now, { face: -1, go: far > 0.01 ? 1 : 0, inside: run > 0.01 ? null : () => lord(0, 0, { k: 0.98, lean: 0.12, h1: [32, -62] }) });
        const J = p.hug, see = p.see, sob = J * Math.sin(now * 5.5) * 1.1, ox1 = 150;
        const father = () => { person('jacobold', ox1, 238, { k: 1.05, lean: lerp(0.08, 0.16, J), nod: lerp(0.1, 0.42, J) - 0.12 * see, h2: J > 0.3 ? [26, -74] : see > 0.1 ? [lerp(20, 29, see), lerp(-60, -78, see)] : [20, -46], h1: J > 0.3 ? [28, -58 + sob * 0.4] : see > 0.1 ? [lerp(22, 33, see), lerp(-60, -89, see)] : [22, -52], breath: Math.sin(now) * 0.5 }); if (J < 0.3 && see < 0.1) staff(ox1 + 23, 238, 84); else limb([[110, 246], [196, 250]], '#8a5a34', 3.4); };
        if (see < 0.1) father();
        if (run > 0.01) { const jx = lerp(382, lerp(ox1 + 34, ox1 + 27, J) + 9 * see, run); lord(jx, 238, { k: 1.06, face: -1, step: run < 0.97 ? jx * 0.075 : null, lean: lerp(0.24, 0.2, run) + 0.02 * J - 0.12 * see, nod: 0.5 * J + 0.1 + 0.12 * see, h1: J > 0.3 ? [27, -72] : see > 0.1 ? [22, -58] : [32, -70], h2: J > 0.3 ? [24, -80 + sob] : see > 0.1 ? [19, -52] : [30, -80], breath: sob + Math.sin(now) * 0.4 }); }
        if (see >= 0.1) father();
      });
    },
    /** 很多年前：打发穿长袍的少年出门 */
    send({ s, now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [350, 120, 20], hills: ['#a8879a', '#8fa07a'] }); lens(v, 1, () => { flat(222, '#a5a870'); poly([[120, 226], [420, 226], [900, 300], [380, 320]], '#d6bd8c'); tent(20, 228, 2.1, 0.4); for (const [x, q] of [[-120, 1], [-160, 0.3], [330, 1], [384, 0.6]]) sheep(x, 232, 1.35, now, '#f2ead9', 1, q); person('jacobold', 118, 232, { k: 1.05, h1: [27, -82 + Math.sin(now * 2.2) * 3], breath: Math.sin(now) * 0.4 }); const x = 178 + s * 12; person('robed', x, 236, { k: 0.96, step: now * 5, face: 1, h1: [-20, -84 + Math.sin(now * 5) * 4] }); });
    },
    /** 歌珊的草地上，约瑟教兄弟们怎么回话 */
    kin({ now, p }) {
      const v = cam(p, now), Fl = p.flock; goshen(v, now);
      lens(v, 1, () => {
        flat(224, '#86b562'); grass(-500, 900, 232, 11, now); tent(-190, 226, 1.9, 0, '#5a4650', '#413240'); tent(-20, 220, 1.35, 0, '#6a5048', '#4d3934'); wagon(-330, 232, 1, 0.3, null);
        for (let n = 0; n < 9; n++) if (Fl > 0.02) fade(Fl, () => sheep(-250 + n * 64 + (n % 2) * 14, 254 + (n % 3) * 9, 1.4, now, n % 4 === 3 ? '#8a6a52' : '#f2ead9', n % 2 ? 1 : -1, 0.5 + 0.5 * Math.sin(now * 0.4 + n)));
        const chx = 440 + p.go * 110; for (let n = 0; n < 7; n++) if (p.go > 0.05) { const u = mod(now * 0.7 + n / 7, 1); oval(chx - 30 - u * 90, 234 - u * 26, 8 + u * 20, 6 + u * 12, `rgba(238,222,180,${0.4 * (1 - u)})`); } chariot(chx, 238, 1.02, now, { go: p.go > 0.05 ? 1 : 0, inside: p.go > 0.02 ? () => lord(0, 0, { k: 0.98, lean: 0.14, h1: [32, -62] }) : null });
        rock(202, 232, 0.9, '#a89a80', '#8c7e66'); person('jacobold', 208, 230, { k: 1.03, sit: 1, seat: 20, nod: 0.1, breath: Math.sin(now) * 0.4 });
        BRO.forEach((w, i) => { const x = 6 + i * 25 - (i > 5 ? 4 : 0), fr = i % 2, say = p.say * (0.5 + 0.5 * Math.sin(now * 2.4 + i * 0.3)); person(w, x - (i > 5 ? 158 : 0), fr ? 240 : 231, { k: fr ? 1.05 : 1, face: 1, nod: 0.5 * p.look + 0.08 * say, h1: p.look > 0.05 ? [lerp(8, 21, p.look), lerp(-40, -56, p.look)] : p.say > 0.05 && fr ? [16 + 6 * say, -58 - 6 * say] : undefined, h2: p.look > 0.05 ? [lerp(-4, 23, p.look), lerp(-40, -50, p.look)] : undefined, breath: Math.sin(now * 1.2 + i) * 0.5 }); });
        if (p.look > 0.3) fade(p.look, () => { for (let n = 0; n < 5; n++) { const x = [84, 107, 131, 62, 112][n], y = [196, 208, 200, 203, 172][n]; for (const [a, b] of [[0, 0], [1.7, 0.5], [0.7, -1], [2.6, -0.5]]) oval(x + a, y + b, 1.15, 0.95, '#f7f1e2'); } });
        if (p.go < 0.02) lord(292, 238, { k: 1.07, face: -1, h1: p.tell > 0.05 ? [lerp(10, 32, p.tell), lerp(-42, -72 + Math.sin(now * 2) * 3, p.tell)] : [13, -78 + 34 * ramp(p.z, 1.1, 1.5)], nod: 0.1, breath: Math.sin(now) * 0.5 });
      });
    },
    /** 想着那一天：法老坐在上面，问兄弟们 */
    court({ s, now, p }) {
      const v = cam(p, now), ask = ramp(s, 0.6, 1.8); E.hall(v, now, { royal: 1 });
      lens(v, 1, () => {
        person('pharaoh', HALL.seat, HALL.dais, { k: 1.06, face: -1, sit: 1, seat: HALL.sitH, h1: [lerp(20, 33, ask), lerp(-38, -58, ask) + Math.sin(now * 2) * 2], breath: Math.sin(now) * 0.4 }); person('guard', 440, HALL.floor, { k: 1.04, face: -1, h1: [18, -56] }); limb([[421, HALL.floor], [421, 118]], '#8a5a34', 3); poly([[416, 120], [421, 102], [426, 120]], '#d8dfe4');
        ['reuben', 'judah', 'levi', 'dan', 'benjamin'].forEach((q, i) => person(q, 62 + i * 34, 236 + (i % 2) * 5, { k: 1.02, nod: 0.3, h1: [15, -52], h2: [13, -50], breath: Math.sin(now + i) * 0.5 }));
      });
    },
    /** 雅各站在坡上看这片地 */
    land({ s, now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [250, 128, 21], hills: ['#a06a78', '#84566e'] });
      lens(v, 0.6, () => { S.flat(196, '#7a6a52'); ridge(214, 16, '#8a7a55', 0.014, 2); for (let n = 0; n < 7; n++) S.house(-60 + n * 74 + RN[n] * 30, 214 + (n % 3) * 5, 0.34, 1); for (let n = 0; n < 16; n++) bush(-300 + n * 58, 224 + (n % 4) * 5, 0.6, '#5f6a42'); ridge(246, 9, '#9a8656', 0.02, 5); for (let n = 0; n < 9; n++) sheep(210 + n * 26, 240 + (n % 3) * 4, 0.42, now); });
      lens(v, 1, () => { poly([[-1500, 236], [40, 232], [170, 236], [250, 262], [420, 330], [900, 420], [900, 1100], [-1500, 1100]], '#a8774c'); poly([[40, 232], [170, 236], [250, 262], [200, 262], [120, 246]], '#c08d5c'); const w = Math.sin(now * 1.2) * 2; person('jacobold', 142, 238, { k: 1.06, nod: 0.08 + 0.12 * ramp(s, 3, 6), h1: [23, -52], breath: Math.sin(now) * 0.5 }); staff(167, 238, 86); limb([[128, 172], [122 + w, 200]], '#456f8c', 3); });
    },
    /** 埃及的街上：看见放羊的，绕开走 */
    street({ s, now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [90, 20, 16], hills: null }); lens(v, 0.6, () => { flat(200, '#cda873'); for (let n = -5; n < 11; n++) { const h = 90 + RN[n + 9] * 60, x = n * 104; box(x, 210 - h, 96, h, n % 2 ? '#e6cf9f' : '#d9bd88'); box(x, 210 - h, 96, 7, '#c2a066'); box(x + 20, 226 - h, 12, 18, '#6a4a3a'); box(x + 58, 226 - h, 12, 18, '#6a4a3a'); } palm(330, 210, 1.1, now); });
      lens(v, 1, () => { flat(224, '#dcc08a'); for (let n = 0; n < 20; n++) oval(-300 + n * 52, 240 + RN[n] * 60, 14, 2, '#c9aa74'); const q = ramp(s, 0.4, 3), a = 60 + s * 7; person('asher', a + 50, 236, { k: 1.05, step: now * 4, h1: [21, -52] }); staff(a + 72, 236, 92, 1); for (let n = 0; n < 4; n++) sheep(a - 6 - n * 32, 240 + (n % 2) * 6, 1.4, now); const bx = 262 + q * 24; person('potiphar', bx, 236, { k: 1.07, face: q > 0.45 ? 1 : -1, lean: q > 0.45 ? 0.1 : -0.1 * q, step: q > 0.1 && q < 0.98 ? now * 4 : null, h1: [15, -88] }); person('egyptwoman', bx + 38, 238, { k: 1.02, face: q > 0.6 ? 1 : -1, h1: [14, -84], h2: [-12, -40] }); jar(-30, 232, 1.2); });
    },
  };
  // 同一个布景，回来时直接接着上次的样子
  return { ...SETS, night: SETS.beer, camp4: SETS.camp, hold: SETS.meet };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
