// 士师记 13–16 章共用：参孙的七条长辫子，和他身边那几个人的长相。
// 用法：
//   import { SAMSON, samsonStage } from './samson-stage.js';
//   const S = bibleStage(K, { ...SAMSON, ...本章的人 }), { samson, braid } = samsonStage(S);
//   samson(x, y, { now, face, step, h1, … });          // 和 person 一样的参数，会自己画上七条辫子
//   samson(x, y, { who: 'samsonshorn', cut: 7 });       // 剃光了；cut 0–7 是已经剪掉几条，grow 0–1 是剪完又长出来多少（贴着头皮的短卷发，tuft 是它的颜色）
import { cl, lerp } from './kit.js';
import { FOLK } from './bible-stage.js';
import { RN } from './people.js';

const phil = (skin, cloth, shade, sash, turban) => ({ skin, hair: '#1d1518', top: cloth, edge: '#e9d49a', cloth, shade, sash, turban, gown: 0 });
/** 传给 bibleStage 的 MORE。同一个人在 13–16 章长一样 */
export const SAMSON = {
  samsonboy: { ...FOLK.samson, beard: 0, skin: '#ac6d45' }, // 小时候，配 k 0.5–0.75
  samsonshorn: { ...FOLK.samson, hair: '#97633f' }, // 头发剃掉以后，只剩贴着头皮的一层
  samsonmill: { ...FOLK.samson, hair: '#97633f', top: null, cloth: '#8c7a66', shade: '#6c5d4d', sash: '#54473b' }, // 牢里推磨时的衣服
  manoah: { ...FOLK.man, skin: '#9c6540', hair: '#8a7a6c', beard: '#8a7a6c', top: '#7f8f6a', cloth: '#7f8f6a', shade: '#62704f', sash: '#d9b98a', wrap: '#e4dcc2', band: '#62704f' },
  manoahwife: { ...FOLK.woman, skin: '#ad7449', top: '#5f7fa6', cloth: '#5f7fa6', shade: '#486384', sash: '#f0cf8a', wrap: '#e9e0cc', band: '#5f7fa6' },
  timnahwife: { ...FOLK.woman, skin: '#b57c55', hair: '#2a1512', top: '#c2486a', cloth: '#c2486a', shade: '#983351', sash: '#f4cf7d', edge: '#f4cf7d', wrap: 0, veil: '#f2b8a8' }, // 参孙在亭拿娶的非利士女子（14、15 章）
  timnahfather: { ...FOLK.man, skin: '#96603c', hair: '#6a5a50', beard: '#6a5a50', top: '#6a5a8a', cloth: '#6a5a8a', shade: '#50436b', sash: '#e0b060', turban: '#d8c9a8' }, // 她父亲
  phil1: phil('#9a623f', '#3f8f93', '#2e6e72', '#e0b060', '#c2563a'), phil2: phil('#a56b45', '#d9b46a', '#b5914b', '#2e6e72', '#2e6e72'), phil3: phil('#a0653f', '#a8485a', '#833445', '#e9d49a', '#e0b060'), // 非利士人：不留胡子，短衣，彩色头巾
};
/** 胡子改成弧形的边：嘴和脸颊露出来，不再像一整块口罩。给 bibleStage 用：bibleStage(K, beards(K, MORE)) */
export const beards = (K, looks) => {
  const out = {};
  for (const [n, c] of Object.entries({ ...FOLK, ...looks })) {
    if (!c.beard) { if (looks[n]) out[n] = c; continue; }
    const q = K.g.createRadialGradient(8.6, 1.6, 0, 8.6, 1.6, 30), hair = c.beard === 1 ? '#efe9dd' : c.beard;
    for (const [u, col] of [[0, c.skin], [0.232, c.skin], [0.25, hair], [1, hair]]) q.addColorStop(u, col);
    out[n] = { ...c, beard: q };
  }
  return out;
};
const DARK = '#2a1712', MIDC = '#4b2a1e', TIE = ['#f0b451', '#d8573f'];

export function samsonStage(S) {
  const { limb, oval, put, fade, person } = S;
  /** 一条辫子：从 a 垂到 b，bow 往旁边弯多少；w 粗细。单独一条（剪下来落在地上、拿在手里）也用它 */
  const braid = (a, b, { bow = 0, w = 4.6, tie = 0 } = {}) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy); if (len < 3) return;
    const nx = -dy / len, ny = dx / len, at = (u) => { const q = 4 * u * (1 - u) * bow; return [a[0] + dx * u + nx * q, a[1] + dy * u + ny * q]; }, rot = Math.atan2(dy, dx), n = Math.max(2, Math.round(len / 4.2));
    limb([at(0), at(0.35), at(0.7), at(0.94)], DARK, w);
    for (let k = 0; k < n; k++) { const u = (k + 0.5) / n * 0.92, q = at(u), sd = k % 2 ? 1 : -1; oval(q[0] + nx * sd * w * 0.18, q[1] + ny * sd * w * 0.18, w * 0.52, w * 0.27, MIDC, rot + sd * 0.75); }
    limb([at(0.9), at(1)], DARK, w * 0.86); const e = at(0.9); limb([[e[0] + nx * w * 0.42, e[1] + ny * w * 0.42], [e[0] - nx * w * 0.42, e[1] - ny * w * 0.42]], TIE[tie % 2], w * 0.42); // 发梢先画，绳结是横着的一道
  };
  // 七条：[从头上哪里长出来, 垂到哪里（都以头的中心为原点）, 弯多少]。前四条在背后，后三条搭在肩前
  const SEVEN = [[[-8, -8], [-27, 33], 7], [[-9, -4], [-22, 40], 5], [[-9, 0], [-17, 45], 3], [[-8, 4], [-12, 47], 2], [[-7, 5], [-6, 41], 2], [[-5, 7], [0.5, 37], 1], [[-3, 6], [7, 32], -3]];
  /** 参孙。参数同 person；另有 now、cut、grow、hang（辫子往哪边垂的角度，人躺下、整个转过来时用，0 是正下方）、sway（甩多大）、blind（蒙着眼的布条 0/1） */
  function samson(x, y, { who = 'samson', now = 0, cut = 0, grow = 0, tuft = DARK, hang = 0, sway = 1, blind = 0, ...q } = {}) {
    const { k = 1.1, face = 1, sit = 0, seat = 14, lean = 0, nod = 0, step = null, a = 1, breath = 0 } = q;
    const bob = step === null ? 0 : Math.abs(Math.cos(step)) * 1.6, hip = [lerp(0, -4, sit), lerp(-47, -seat, sit) - bob], sh = [hip[0] + Math.sin(lean) * 35, hip[1] - Math.cos(lean) * 35 - breath], neck = lean * 0.55 + nod, hd = [sh[0] + Math.sin(neck) * 15, sh[1] - Math.cos(neck) * 15];
    const cn = Math.cos(neck), sn = Math.sin(neck), ch = Math.cos(hang), sg = Math.sin(hang), room = Math.max(12, -hd[1] - 3); // 蹲下弯腰时辫子不要插进地里
    const lock = (n) => {
      if (n < cut) return;
      const [r, e, bow] = SEVEN[n], root = [hd[0] + r[0] * cn - r[1] * sn, hd[1] + r[0] * sn + r[1] * cn], sw = (Math.sin(now * 1.5 + n * 0.7) * 1.1 + (step === null ? 0 : Math.sin(step + n * 0.5) * 3 - 3)) * sway;
      const stream = Math.min(0.85, Math.abs(hang) * 2), vx = lerp((e[0] - r[0] + sw) * (1 - 0.5 * cl(Math.abs(lean))), -4 + (n - 3) * 1.6 + sw * 2, stream), vy = Math.min(e[1] - r[1], room - r[1] - 2);
      braid(root, [root[0] + vx * ch - vy * sg, root[1] + vx * sg + vy * ch], { bow, w: 4.7, tie: n });
    };
    const hair = (from, to) => fade(a, () => put(x, y, k, () => { for (let n = from; n < to; n++) lock(n); }, 0, face));
    hair(0, 4); person(who, x, y, { ...q, k }); hair(4, 7);
    if (cut > 6.5 && grow < 0.3) fade(a, () => put(x, y, k, () => put(hd[0], hd[1], 1, () => { for (let n = 0; n < 34; n++) { const r = -0.75 - RN[n] * 2.5, q = 0.72 + 0.26 * RN[n + 40]; oval(-2 + Math.cos(r) * 10.4 * q, -1.4 + Math.sin(r) * 11.2 * q, 0.65, 0.65, '#3a2219'); } }, neck), 0, face)); // 剃过的头：青青的发茬
    if (cut > 0 && grow > 0.02) fade(a, () => put(x, y, k, () => put(hd[0], hd[1], 1, () => { for (let n = 0; n < 15; n++) { const r = -0.5 - n * 0.17, l = (1.2 + 3.4 * RN[n + 11]) * cl(grow); limb([[-2 + Math.cos(r) * 9.6, -1.4 + Math.sin(r) * 10.4], [-2 + Math.cos(r - 0.16) * (10 + l), -1.4 + Math.sin(r - 0.16) * (10.8 + l)]], tuft, 2.6); } }, neck), 0, face));
    if (blind) fade(a, () => put(x, y, k, () => put(hd[0], hd[1], 1, () => { limb([[-11, 0], [0, -0.6], [10.4, 0.2]], '#e4d8bd', 5); limb([[-11, 0], [-17, 6]], '#c9bb9a', 3); }, neck), 0, face));
  }
  return { samson, braid };
}
