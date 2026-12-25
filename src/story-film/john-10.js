// 《约翰福音》第 10 章，「讲成故事」的写法：一个卖羊剩下一只瘸腿小羊的老牧人。羊圈、贼、雇工、狼都演成他自己经过的事；冬天他又在廊下听见那个声音。耶稣只画成光。
// 人物长相在 bible-stage.js / gospel-stage.js；羊圈、山坡、下雨的廊子写在这里。p 里的 cx、cy、z 是镜头；m 是这一刻演哪一段（直接换）。小慢脖子上有一条红绳，好认。
import { cl, lerp, makeFilm } from './kit.js';
import { RN, chain } from './people.js';
import { bibleStage } from './bible-stage.js';
import { ACTS_FOLK } from './acts-stage.js';
import { GOSPEL_FOLK, LIGHT, gospelStage } from './gospel-stage.js';

const START = {
  street: { cx: 150, cy: 130, z: 0.82, m: 0, ox: -6, L: 1 },
  fold: { cx: 200, cy: 150, z: 0.95, m: 0, thief: 0, out: 0, go: 0 },
  called: { cx: 280, cy: 160, z: 1.2, m: 1, thief: 0, out: 0, go: 0 },
  lead: { cx: 160, cy: 150, z: 0.95, m: 0, x: 0 },
  cloak: { cx: 220, cy: 160, z: 1.2, m: 1, x: 0 },
  street2: { cx: 120, cy: 150, z: 1.2, m: 0, ox: -6, L: 1 },
  gap: { cx: 210, cy: 140, z: 0.9, m: 2, thief: 0, out: 0, go: 0 },
  graze: { cx: 200, cy: 140, z: 0.9, m: 2, x: 0 },
  sneak: { cx: 150, cy: 150, z: 1.1, m: 0, thief: 0.4, out: 0, go: 0 },
  street3: { cx: 60, cy: 160, z: 1.6, m: 0, ox: -6, L: 1 },
  wolf: { cx: 200, cy: 140, z: 0.9, m: 3, x: 0 },
  flocks: { cx: 200, cy: 130, z: 0.9, u: 0 },
  street4: { cx: 150, cy: 140, z: 1, m: 0, ox: -6, L: 1 },
  porch: { cx: 200, cy: 130, z: 0.85, m: 0, jx: 40, ox: -60, ring: 0, e: 0 },
  walk: { cx: 200, cy: 150, z: 1, m: 0, x: 0 },
  river: { cx: 40, cy: 140, z: 0.85, m: 0, d: 0, ox: 86 },
  sick: { cx: 200, cy: 150, z: 1 },
};
export const BEATS = chain(START, [
  ['最外面站着一个老牧人', 'street', 8, { cx: 120, cy: 142, z: 0.95 }],
  ['就剩下这一只', 'street', 7, { cx: 2, cy: 178, z: 2.7 }],
  ['他又不走了', 'street', 6, { m: 1, cx: 40, cy: 160, z: 1.6 }],
  ['说话的是耶稣', 'street', 7, { m: 0, cx: 152, cy: 164, z: 1.7 }],
  ['石墙上冒出一个头来', 'fold', 8, { thief: 1, cx: 186, cy: 168, z: 1.2 }],
  ['看门的给他开门', 'called', 8, { cx: 310, cy: 172, z: 1.5 }],
  ['这个人懂羊', 'called', 8, { out: 1, cx: 300, cy: 156, z: 1 }],
  ['就走在它们前面', 'lead', 8, { x: 1, cx: 236, cy: 152, z: 1.05 }],
  ['它们绝不会跟着，反而要逃开', 'street2', 6, { L: 1.2, cx: 160, cy: 156, z: 1.45 }],
  ['叫邻居穿上他的外衣去放羊', 'cloak', 8, { x: 1, cx: 170, cy: 156, z: 1.05 }],
  ['讲的好像不只是羊', 'street2', 7, { m: 2, L: 1, cx: 44, cy: 158, z: 1.7 }],
  ['我是羊的门', 'street2', 6, { m: 0, L: 1.2, cx: 150, cy: 150, z: 1.15 }],
  ['老牧人想起了山上的羊圈', 'gap', 7, { cx: 230, cy: 130, z: 0.95 }],
  ['他自己就是那扇门', 'gap', 8, { m: 3, cx: 282, cy: 186, z: 1.75 }],
  ['夜里有羊用鼻子碰他的背', 'gap', 7, { m: 3, cx: 300, cy: 212, z: 2.7 }],
  ['我是门。谁从我进来', 'graze', 8, { cx: 200, cy: 156, z: 1.1 }],
  ['贼来，只是为了偷', 'sneak', 7, { m: 4, thief: 1, cx: 136, cy: 176, z: 2 }],
  ['嚼了起来', 'street3', 6, { m: 3, cx: 4, cy: 186, z: 2.9 }],
  ['好牧人为羊舍弃自己的性命', 'street3', 7, { m: 0, L: 1.2, cx: 130, cy: 146, z: 1.05 }],
  ['有一道长长的疤', 'street3', 6, { m: 4, L: 1, cx: 12, cy: 182, z: 3 }],
  ['他看见狼来', 'wolf', 8, { cx: 150, cy: 146, z: 1 }],
  ['那年也有一个雇工', 'wolf', 8, { x: 1, cx: 316, cy: 172, z: 1.35 }],
  ['并不关心羊', 'wolf', 6, { m: 4, x: 1, cx: 322, cy: 226, z: 2.6 }],
  ['那天老牧人没有跑', 'wolf', 8, { m: 4, x: 1, cx: 128, cy: 170, z: 1.6 }],
  ['我认识我的羊，我的羊也认识我', 'street4', 8, { cx: 146, cy: 166, z: 1.9 }],
  ['我还有别的羊', 'flocks', 9, { u: 1, cx: 220, cy: 136, z: 1 }],
  ['没有人从我这里把它夺去', 'street4', 9, { m: 5, cx: 140, cy: 150, z: 1.4 }],
  ['老牧人养了一辈子羊', 'street4', 7, { m: 0, cx: 0, cy: 164, z: 2.2 }],
  ['人群吵了起来', 'street4', 7, { m: 6, cx: 190, cy: 142, z: 0.95 }],
  ['鬼能开瞎子的眼睛吗', 'street4', 7, { m: 7, cx: 252, cy: 158, z: 1.6 }],
  ['大家都去看地上那个人', 'street4', 7, { m: 8, cx: 200, cy: 186, z: 2.1 }],
  ['老牧人哪一边也没有站', 'street4', 8, { m: 8, ox: -190, cx: -70, cy: 140, z: 0.95 }],
  ['冬天到了，耶路撒冷过献殿节', 'porch', 8, { cx: 220, cy: 116, z: 0.8 }],
  ['外面下着冷雨', 'porch', 8, { jx: 190, cx: 170, cy: 146, z: 1.1 }],
  ['老牧人也来躲雨', 'porch', 8, { ox: 34, cx: 24, cy: 172, z: 1.7 }],
  ['把耶稣围在当中', 'porch', 7, { m: 1, ring: 1, cx: 190, cy: 142, z: 1.05 }],
  ['你让我们悬着心到什么时候呢', 'porch', 7, { m: 2, cx: 238, cy: 158, z: 1.8 }],
  ['老牧人往前挤了一步', 'porch', 6, { m: 1, ox: 66, cx: 80, cy: 164, z: 1.9 }],
  ['就为我作见证', 'porch', 7, { m: 1, cx: 186, cy: 156, z: 1.45 }],
  ['老牧人摸了摸小慢的耳朵', 'porch', 6, { m: 3, cx: 54, cy: 196, z: 2.3 }],
  ['我的羊听我的声音，我认识', 'porch', 7, { m: 1, cx: 150, cy: 132, z: 0.85 }],
  ['把自己的手翻过来看', 'porch', 7, { m: 4, cx: 82, cy: 182, z: 3 }],
  ['我和父是一', 'porch', 7, { m: 1, cx: 188, cy: 144, z: 1.7 }],
  ['有人弯下腰去，拿起了石头', 'porch', 7, { m: 5, cx: 196, cy: 172, z: 1.3 }],
  ['你们是为哪一件拿石头砸我呢', 'porch', 7, { m: 6, cx: 200, cy: 140, z: 1 }],
  ['是为你亵渎', 'porch', 7, { m: 7, cx: 256, cy: 164, z: 1.9 }],
  ['你们的律法上不是写着', 'porch', 7, { m: 6, cx: 176, cy: 160, z: 1.75 }],
  ['也该信这些事', 'porch', 7, { m: 6, cx: 150, cy: 124, z: 0.82 }],
  ['雨水顺着指头往下滴', 'porch', 7, { m: 6, cx: 246, cy: 192, z: 3 }],
  ['他却从他们手里脱身走了', 'porch', 8, { m: 8, e: 1, cx: 250, cy: 150, z: 1.05 }],
  ['剩下一地湿脚印', 'porch', 7, { m: 9, e: 1, cx: 230, cy: 196, z: 1.6 }],
  ['耶稣过了约旦河', 'river', 8, { cx: 20, cy: 146, z: 0.95 }],
  ['他发现自己在往东走', 'walk', 8, { x: 1, cx: 210, cy: 160, z: 1.25 }],
  ['路上有很多人', 'walk', 8, { m: 1, x: 1, cx: 230, cy: 154, z: 1 }],
  ['在那里，许多人信了他', 'river', 7, { m: 1, cx: -60, cy: 150, z: 1.15 }],
  ['他听见一个声音，就知道是谁了', 'river', 8, { m: 2, cx: 50, cy: 160, z: 1.6 }],
  ['他回头看了看自己走来的路', 'river', 8, { m: 3, cx: 150, cy: 126, z: 0.8 }],
  ['小慢从他腿边挤过去', 'river', 8, { m: 4, d: 1, cx: 50, cy: 200, z: 2.1 }],
  ['有个人病倒了', 'sick', 8, { cx: 232, cy: 160, z: 1.35 }],
]);

const Q = (skin, hair, cloth, shade, sash, more = {}) => ({ skin, hair, top: cloth, edge: '#e8cf9a', cloth, shade, sash, gown: 1, ...more });
const HERD = { wrap: '#e0d2b0', band: '#7a4a30' };

const sets = (K) => {
  const { g } = K;
  const S = bibleStage(K, {
    ...ACTS_FOLK, ...GOSPEL_FOLK,
    oldsh: Q('#a86f48', '#e6dfd2', '#b08850', '#8b693a', '#6a3a2a', { ...HERD, beard: 1 }), youngsh: Q('#94603d', '#241a1a', '#b08850', '#8b693a', '#6a3a2a', { ...HERD, beard: '#241a1a' }),
    neighbor: Q('#a56b45', '#5a4636', '#b08850', '#8b693a', '#6a3a2a', HERD), hand10: Q('#a26a44', '#2a1c1a', '#8a93a0', '#69727f', '#4a3a30', { gown: 0 }), sneak10: Q('#9a623f', '#161118', '#4a3a48', '#382c38', '#2a2030', { turban: '#3a2c3a', gown: 0 }),
    born: Q('#ad7449', '#2f211c', '#6f93a6', '#55748a', '#c2643f', { edge: '#d9cba6' }), // 第 9 章那个人，同一身衣服
    town1: Q('#94603d', '#1d1518', '#6f8a4f', '#546b3a', '#d9b060', { beard: '#1d1518' }), town2: Q('#a56b45', '#3a2a22', '#8a5f86', '#6a4768', '#e9dcc0', { wrap: '#ddd0e0', band: '#6a4768', beard: '#3a2a22' }),
  }), X = gospelStage(S, K), { A } = X, { tone } = A;
  const { person, poly, limb, box, oval, glow, put, lens, cam, sky, flat, sheep } = S;
  const br = (now, n = 0) => Math.sin(now * 1.3 + n * 1.7) * 0.6;
  const P = (who, x, y, o = {}) => { oval(x + 2 * (o.face ?? 1), y + 1, 19 * (o.k ?? 1), 4 * (o.k ?? 1), 'rgba(40,24,30,.2)'); person(who, x, y, o); };
  const moving = (p, B, key) => Math.abs((B.p[key] ?? 0) - p[key]) > 2;
  const dir = (p, B, key, or = 1) => { const d = (B.p[key] ?? 0) - p[key]; return Math.abs(d) > 2 ? Math.sign(d) : or; };
  const RED = '#c2412f';
  /** 一只走着的羊：腿会动 */
  const trot = (x, y, k, now, { c = '#f2ead9', face = 1, go = 1, graze = 0, n = 0 } = {}) => { oval(x, y + 1, 15 * k, 3 * k, 'rgba(40,24,30,.18)'); if (!go) return sheep(x, y, k, now + n, c, face, graze); put(x, y, k, () => { [-9, -4, 6, 11].forEach((u, i) => { const q = Math.sin(now * 8 + i * 1.7 + n) * 4; limb([[u, -10], [u + q, 0]], '#5a463c', 2.6); }); for (const [u, v, r] of [[-9, -15, 8], [0, -18, 9], [9, -15, 8], [0, -12, 10]]) oval(u, v - Math.abs(Math.sin(now * 8 + n)), r, r * 0.86, c); const hy = -21 + Math.sin(now * 8 + n); oval(18, hy, 5.4, 4.4, '#6a5346'); oval(14, hy - 3, 3, 1.8, '#5a463c', 0.5); }, 0, face); };
  /** 小慢：长大了一点，一瘸一瘸，脖子上红绳 */
  const slow = (x, y, k, now, { face = 1, go = 0, up = 0 } = {}) => { const b = go ? Math.abs(Math.sin(now * 5)) : 0; oval(x, y + 1, 15 * k, 3 * k, 'rgba(40,24,30,.2)'); put(x, y, k, () => { put(0, -10, 1, () => { [-9, -5, 7].forEach((u, i) => { const q = go ? Math.sin(now * 5 + i * 2) * 3.4 : 0; limb([[u, 0], [u + q, 10]], '#5a463c', 2.6); }); limb([[11, 0], [14, 5], [12, go ? 6 + b * 2 : 8]], '#5a463c', 2.6); limb([[13, 2], [13.4, 5]], '#e9dcc0', 3.4); for (const [u, v, r] of [[-9, -5, 8], [0, -8, 9], [9, -5, 8], [0, -2, 10]]) oval(u, v, r, r * 0.86, '#fbf5e6'); const hy = -11 - up * 5; limb([[11, -11], [15, -3]], RED, 2.6); oval(18, hy, 5.4, 4.4, '#7a6152'); oval(14, hy - 3, 3, 1.8, '#5a463c', 0.5); oval(19.6, hy - 1.2, 0.9, 0.9, '#241a1a'); }, go ? 0.09 * b : 0); }, 0, face); };
  /** 抱在怀里的小慢：(x, y) 是人的脚底 */
  const inArms = (x, y, f, now, chew = 0) => put(x + 13 * f, y - 63, 0.92, () => { const c = '#fbf5e6'; limb([[-9, 6], [-10, 17]], '#5a463c', 2.6); limb([[8, 6], [10, 16]], '#5a463c', 2.6); limb([[9.4, 11], [9.8, 14]], '#e9dcc0', 3.6); for (const [u, v, r] of [[-9, 0, 8], [0, -3, 9], [8, 0, 8], [0, 3, 9]]) oval(u, v, r, r * 0.84, c); const q = chew ? Math.sin(now * 7) * 1.1 : Math.sin(now * 1.2) * 0.6, hx = chew ? 14 : 16, hy = chew ? 5 : -8; limb([[8, -7], [13, 1]], RED, 2.6); oval(hx, hy + q, 5.6, 4.5, '#7a6152', chew ? 0.7 : 0); oval(hx - 4, hy - 3 + q, 3, 1.8, '#5a463c', 0.5); oval(hx + 1.8, hy - 1.2 + q, 0.9, 0.9, '#241a1a'); if (chew) limb([[hx + 3, hy + 4 + q], [hx + 3, 15], [hx - 3, 20]], '#6a3a2a', 3.4); }, 0, f);
  /** 老牧人抱着小慢 */
  const holder = (x, y, now, o = {}, chew = 0) => { const f = o.face ?? 1; P('oldsh', x, y, { breath: br(now), h1: [27, -55], h2: [21, -51], ...o }); inArms(x, y, f, now, chew); if (!o.bare) { limb([[x + 9 * f, y - 50], [x + 24 * f, y - 53]], '#8f5a3a', 6.4); oval(x + 26 * f, y - 54, 4, 4, '#8f5a3a'); } };

  /** 夜里的街，接着第 9 章。m 0 听、1 刚要走又站住、2 往两边看、3 小羊嚼衣带、4 看胳膊上的疤、5 光暗下去又亮、6 吵、7 右边的人反问、8 都看地上那个人 */
  const street = ({ s, now, p, B }) => {
    const v = cam(p, now), m = B.p.m; A.street(v, now, { time: 'night', lit: 0.5 });
    lens(v, 1, () => {
      const yell = (n) => ({ h1: [26, -88 + Math.sin(now * 5 + n) * 7], lean: 0.12 }), at8 = m === 8;
      ['scribe', 'pharisee', 'scribe2'].forEach((w, n) => P(w, 300 + n * 42, 214, { face: -1, breath: br(now, n), nod: at8 ? 0.2 : 0.05, ...(m === 6 && n === 1 ? yell(2) : {}) }));
      const bx = 206; const side = m === 6 ? yell : () => ({});
      P('woman2', 62, 240, { k: 0.96, breath: br(now, 3), nod: at8 ? 0.16 : 0 }); P('town2', 92, 243, { breath: br(now, 4), face: m === 6 || m === 7 ? 1 : 1, ...(m === 6 ? yell(4) : {}), nod: at8 ? 0.16 : 0 });
      P('woman', 268, 240, { face: -1, k: 0.96, breath: br(now, 5), nod: at8 ? 0.2 : 0 }); P('town1', 244, 247, { face: -1, breath: br(now, 6), ...(m === 7 ? { h1: [32, -62 + Math.sin(now * 2) * 4] } : side(6)), nod: at8 ? 0.24 : m === 7 ? 0.1 : 0 });
      const dimk = m === 5 ? 1 - 0.72 * Math.exp(-(((s - 3.6) / 1.1) ** 2)) : 1; X.jesus(146, 246, now, { bright: p.L * dimk * (m === 5 && s > 5 ? 1.25 : 1), h: LIGHT.stand });
      glow(146, 190, 130, 0.35 * dimk, '255,214,130');
      person('born', bx, 248, { face: at8 ? 1 : -1, sit: 1, seat: 10, legs: 'cross', nod: -0.22, lean: 0.04, breath: br(now, 7), h1: [20, -22], rim: 0.35, rimC: LIGHT.rim });
      const mv = moving(p, B, 'ox'), look = m === 2 ? (Math.floor(s / 1.3) % 2 ? -1 : 1) : m === 1 ? (s < 1.6 ? -1 : 1) : dir(p, B, 'ox', 1);
      if (m === 4) { P('oldsh', p.ox, 250, { breath: br(now), nod: 0.4, h1: [27, -62], h2: [8, -44] }); // 卷起袖子，看疤
        const ax = p.ox; limb([[ax + 10, 200], [ax + 25, 190]], '#8f5a3a', 7.4); limb([[ax + 11, 198.4], [ax + 16, 197], [ax + 20, 192.6], [ax + 24, 190.6]], '#e6b79a', 2); for (let n = 0; n < 4; n++) limb([[ax + 12 + n * 3.4, 200 - n * 2.6], [ax + 13 + n * 3.4, 195.4 - n * 2.4]], '#e6b79a', 0.9); slow(ax + 40, 250, 0.9, now, { up: 1 }); }
      else holder(p.ox, 250, now, { face: look, step: mv ? now * 5.4 : null, nod: m === 3 ? 0.4 : m === 1 && s > 1.6 ? -0.05 : m === 0 && p.cx < 20 ? 0.3 : 0.04 }, m === 3);
    });
  };

  /** 一段石头垒的矮墙 */
  const wall = (x0, x1, y, h, time, seed = 0) => { const c = ['#a8937a', '#978268', '#b5a188']; box(x0, y - h + 4, x1 - x0, h - 4, tone('#7d6a56', time)); const N = Math.max(1, Math.round((x1 - x0) / 19)), w = (x1 - x0) / N, R = Math.max(1, Math.round(h / 12)); for (let r = 0; r < R; r++) for (let n = 0; n < N; n++) { const q = RN[(n * 5 + r * 17 + seed) % 590]; box(x0 + n * w + (r % 2) * 5 - 2, y - (r + 1) * (h / R) + 1 - (r === R - 1 ? q * 5 : 0), w - 1.6 + q * 3, h / R - 1.4 + (r === R - 1 ? q * 5 : 0), tone(c[Math.floor(q * 3)], time), 4); } };
  const land = (v, now, time, y = 208, c = '#a3a95c') => { sky(time, v, now, { sun: time === 'night' ? [96, 14, 14] : time === 'day' ? [310, 10, 15] : [330, 140, 20], hills: [tone('#9a9a84', time), tone('#8c9460', time)], y: 176 }); lens(v, 0.62, () => { const q = [[-1500, 1100]]; for (let x = -1500; x <= 1900; x += 30) q.push([x, 196 + Math.sin(x * 0.012 + 1) * 9]); q.push([1900, 1100]); poly(q, tone('#98a05a', time)); for (const [x, k] of [[-220, 0.7], [10, 0.6], [450, 0.75], [640, 0.6]]) X.olive(x, 200, k, now, time); }); lens(v, 1, () => { flat(y, tone(c, time)); for (let n = 0; n < 80; n++) { const x = -640 + RN[n] * 1640, yy = y + 8 + RN[n + 100] * 76, w = Math.sin(now * 1.2 + n) * 1.4; limb([[x, yy], [x + w, yy - 7 - RN[n + 50] * 5]], tone(n % 2 ? '#87924a' : '#c3c274', time), 1.8); if (n % 7 === 0 && time !== 'night') oval(x + 4 + w, yy - 8, 2.2, 2.2, tone('#d9503f', time)); } }); };
  const G0 = 238, G1 = 348;
  /** 山上的羊圈，口子在 x 238–348。m 0 4 夜里有人翻墙、1 早上牧人在门口叫羊、2 空着的口子、3 牧人横躺在口子上 */
  const fold = ({ now, p, B }) => {
    const v = cam(p, now), m = B.p.m, time = m === 1 ? 'dawn' : m === 2 ? 'dusk' : 'night', th = m === 0 || m === 4; land(v, now, time, 204);
    lens(v, 1, () => {
      if (th) person('sneak10', 96, lerp(312, 268, p.thief), { lean: 0.12, h1: [28, -95], h2: [10, -95], nod: 0.06 });
      flat(206, tone('#a99a68', time));
      wall(20, 440, 206, 30, time, 3); if (th && p.thief > 0.45) { for (const x of [106, 124]) for (let n = 0; n < 3; n++) limb([[x - 3 + n * 3, 172], [x - 3 + n * 3, 179]], '#7d4f3a', 2.8); }
      poly([[20, 206], [30, 206], [16, 250], [2, 250]], tone('#8a7660', time)); poly([[430, 206], [440, 206], [462, 250], [448, 250]], tone('#8a7660', time));
      // 圈里的羊
      const N = 11, own = [1, 3, 5, 7, 9]; for (let n = 0; n < N; n++) { const mine = own.includes(n); if (m === 1 && mine && p.out > 0.02) continue; const bx = 52 + ((n * 0.618 + 0.1) % 1) * 350, hud = th ? cl(p.thief * 1.3) : 0, x = lerp(bx, 292 + (n % 6) * 24, hud), y = 222 + (n % 3) * 6; sheep(x, y, 1.16, now + n, tone(mine ? '#f2ead9' : '#c9a884', time), th ? (hud > 0.9 ? -1 : 1) : m === 1 ? 1 : n % 2 ? 1 : -1, m === 1 || th ? 0 : 0.4 * (n % 2)); }
      // 走出来的羊
      const exits = (front) => { if (m === 1 && p.out > 0.02) own.forEach((n, i) => { const u = cl(p.out * 1.9 - i * 0.2), x = lerp(150 + i * 22, 384 - i * 32, u), y = lerp(230, 264, cl(u * 1.6 - 0.5)); if ((y > 238) === front) trot(x, y, 1.2, now, { c: tone('#f2ead9', time), go: u > 0.01 && u < 0.99, n }); }); }; exits(false);
      if (m === 3) { for (const [x, f] of [[322, -1], [262, 1]]) sheep(x, 236, 1.2, now, tone('#f2ead9', time), f, 0.75 + 0.1 * Math.sin(now * 1.7)); X.lying('youngsh', 293, 250, { breath: br(now) }); S.staff(252, 262, 0.1); limb([[250, 260], [352, 263]], tone('#8a5a34', time), 3); glow(372, 226, 90, 0.5, '255,190,110'); S.oil(372, 214, 0.9, now); }
      wall(4, G0, 250, 38, time, 40); wall(G1, 462, 250, 38, time, 90); for (const x of [G0 - 8, G1 - 6]) box(x, 204, 14, 48, tone('#b5a188', time), 4);
      if (m === 1) { P('elder', 374, 252, { face: -1, sit: 1, seat: 20, breath: br(now, 2), h1: [22, -40] }); exits(true); P('youngsh', 416, 262, { face: p.out > 0.9 ? 1 : -1, breath: br(now), h1: [17, -86 + Math.sin(now * 2) * 1.5], nod: -0.08 }); S.staff(430, 262, 96, 1); }
      if (th) { S.oil(G1 + 2, 204, 0.9, now); }
    });
  };

  const wolfAt = (x, y, k, now, go = 1) => put(x, y, k, () => { const c = '#3c3644', d = '#2c2734'; [[-18, d, 0], [14, d, 1.8], [-13, c, 3.1], [19, c, 4.6]].forEach(([u, q, o]) => { const w = go ? Math.sin(now * 7 + o) * 7 : 0; limb([[u, -22], [u + w * 0.5, -11], [u + w, -1]], q, 4.6); }); oval(0, -26, 24, 9.6, c); poly([[8, -34], [24, -44], [32, -36], [22, -20]], c); poly([[22, -44], [25, -54], [30, -44]], c); poly([[28, -44], [33, -52], [35, -41]], d); poly([[27, -45], [36, -42], [50, -33], [47, -29], [30, -30]], c); limb([[-22, -28], [-36, -20], [-44, -22]], c, 6); oval(35.5, -39, 1.3, 1.1, '#f0c46a'); });
  /** 山坡。m 0 牧人走在前面、1 邻居穿了他的外衣叫羊，羊全跑、2 吃草喝水、3 狼来雇工跑、4 只剩牧人和狼 */
  const hills = ({ now, p, B }) => {
    const v = cam(p, now), m = B.p.m, dusk = m >= 3, time = dusk ? 'dusk' : 'day'; land(v, now, time, 208, m === 2 ? '#a4b45a' : '#a3a95c');
    lens(v, 1, () => {
      if (m === 0) { const x = lerp(120, 330, p.x), go = p.x < 0.98; for (let n = 7; n >= 0; n--) trot(x - 52 - n * 31, 246 + (n % 3) * 9, 1.2, now, { go, n }); P('youngsh', x, 252, { step: go ? now * 5.4 : null, h2: [-6, -56], h1: [20, -58] }); S.staff(x + 21, 252, 98, 1); }
      if (m === 1) { const u = p.x; P('neighbor', 300, 252, { face: -1, breath: br(now), lean: 0.12, h1: [19, -88 + Math.sin(now * 3) * 2], h2: [30, -58] }); for (let n = 0; n < 8; n++) { const x0 = 176 + (n % 4) * 26, x1 = -90 + n * 26 - (n % 2) * 40; trot(lerp(x0, x1, cl(u * 1.15 - (n % 3) * 0.05)), 236 + (n % 4) * 9, 1.2, now * 1.5, { face: u > 0.02 ? -1 : 1, go: u > 0.02 && u < 0.99, n }); } }
      if (m === 2) { g.beginPath(); g.ellipse(262, 258, 96, 15, 0, 0, 6.283); g.fillStyle = '#7d8a4c'; g.fill(); oval(262, 258, 90, 12, '#5aa3b4'); for (let n = 0; n < 6; n++) limb([[200 + n * 22 + Math.sin(now + n) * 4, 254 + (n % 3) * 4], [214 + n * 22 + Math.sin(now + n) * 4, 254 + (n % 3) * 4]], 'rgba(240,252,250,.7)', 1.4); for (const [x, y, f, q] of [[40, 236, 1, 1], [88, 226, -1, 1], [142, 240, 1, 0], [168, 226, 1, 1], [330, 232, -1, 1], [372, 246, -1, 0.9], [298, 224, -1, 0], [-20, 246, 1, 1]]) sheep(x, y, 1.2, now + x, '#f2ead9', f, q ? q * (0.85 + 0.15 * Math.sin(now * 1.4 + x)) : 0); for (const [x, y] of [[196, 250], [150, 258]]) { oval(x, y + 1, 9, 2, 'rgba(40,24,30,.18)'); sheep(x, y - Math.abs(Math.sin(now * 3 + x)) * 5, 0.74, now, '#fbf5e6', 1); } }
      if (m >= 3) {
        const u = p.x, wx = m === 4 ? 34 + Math.sin(now * 0.9) * 5 : lerp(-60, 34, cl(now * 0 + u * 1.2)); wolfAt(wx, 240, 1.25, now, m === 3 && u > 0.01 && u < 0.95); wolfAt(wx - 84, 226, 1, now, m === 3);
        for (const [x, y, f] of [[232, 236, 1], [262, 228, 1], [286, 240, 1], [250, 250, 1], [306, 230, 1], [216, 226, 1]]) sheep(x + Math.sin(now * 6 + x) * 1.2, y, 1.2, now + x, '#e6d5cb', f);
        const sw = Math.sin(now * 1.6) * 3; P('youngsh', 158, 250, { face: -1, lean: 0.14, h1: [32, -62 + sw], h2: [6, -66 + sw], breath: br(now) }); limb([[158 - 52, 178 + sw], [158 + 26, 196 + sw]], '#6b4428', 4);
        const hx = lerp(330, 640, cl(u * 1.05)); if (u < 0.99 && m === 3) P('hand10', hx, 254, { lean: 0.26, step: u > 0.01 ? now * 10 : null, h1: [22, -62], h2: [-14, -56] });
        put(322, lerp(214, 258, cl(u * 5)), 1, () => limb([[-34, 0], [34, 3]], '#7a5232', 4), lerp(-1.2, 0.04, cl(u * 5))); if (u > 0.12) S.dust(256, now, 0.05);
      }
    });
  };
  /** 两群羊走成一群，光走在最前面 */
  const flocks = ({ now, p }) => {
    const v = cam(p, now), u = p.u, go = u < 0.98; land(v, now, 'dawn', 214);
    lens(v, 1, () => { const jx = lerp(150, 350, u); X.jesus(jx, 250, now, { h: LIGHT.stand, lean: go ? 0.12 : 0, bright: 1.15 });
      for (let n = 0; n < 16; n++) { const b = n % 2, i = n >> 1, tx = jx - 44 - n * 17, ty = 240 + (n % 4) * 7, x0 = b ? 60 + i * 36 : 96 - i * 32, y0 = b ? 214 : 250 + (i % 3) * 8, w = b ? cl(u * 1.5) : 1; trot(lerp(x0, tx, b ? w : cl(u + 0.1)), lerp(y0, ty, w), 1.06, now, { c: tone(b ? '#b98a62' : '#f2ead9', 'dawn'), go, n }); } });
  };

  /** 冬天，所罗门廊下，外面下雨。m 0 走着、1 围住、2 右边的人问、3 老牧人低头看小慢、4 看自己的手、5 弯腰捡石头、6 握着石头、7 举着石头回话、8 伸手抓了个空、9 只剩脚印 */
  const porch = ({ s, now, p, B }) => {
    const v = cam(p, now), m = B.p.m; sky('day', v, now, { hills: null }); g.fillStyle = '#7f8a9c'; g.fillRect(-1600, -900, 3600, 2200);
    lens(v, 0.45, () => { for (let n = 0; n < 8; n++) oval(-300 + n * 150 + Math.sin(now * 0.1 + n) * 10, 10 + RN[n] * 50, 120, 26, 'rgba(96,106,126,.55)'); box(-1500, 176, 3400, 500, '#9aa0a4'); A.holy(300, 178, 1.15, 'day'); box(-1500, -60, 3400, 260, 'rgba(110,122,146,.45)'); });
    lens(v, 0.74, () => { box(-1500, 206, 3400, 900, '#8d9298'); for (let n = 0; n < 24; n++) { const q = (((now * 0.9 + RN[n]) % 1) + 1) % 1; g.beginPath(); g.ellipse(-260 + RN[n + 30] * 900, 211 + RN[n + 60] * 9, 2 + q * 8, 0.6 + q * 1.8, 0, 0, 6.283); g.strokeStyle = `rgba(226,236,246,${0.6 * (1 - q)})`; g.lineWidth = 1; g.stroke(); } });
    S.rain(now, 0.42);
    lens(v, 1, () => {
      A.paving(222, '#a8a19a', 'day'); box(-1600, -900, 3600, 890, '#54443f'); box(-1600, -26, 3600, 22, '#75584a'); for (let n = -22; n < 26; n++) box(n * 76, -26, 12, 30, '#463733'); limb([[-1600, -3], [1900, -3]], '#b98f52', 3); for (let n = -12; n < 18; n++) { const q = (((now * 1.3 + RN[n + 40]) % 1) + 1) % 1; oval(n * 47, lerp(2, 216, q * q), 1.4, 3, 'rgba(226,236,246,.7)'); }
      for (let n = -6; n < 9; n++) A.pillar(n * 236 - 26, 232, 234, 32, '#d9d2c8', 'day'); oval(200, 262, 150, 7, 'rgba(206,218,230,.25)');
      const r = p.ring, J = p.jx, st = (d) => (r > 0.02 && r < 0.97 ? now * 5.4 + d : null), hand = m >= 5 && m <= 7, gone = m === 9;
      const stone = (x, y, k = 1) => { poly([[x - 7 * k, y + 3 * k], [x - 5 * k, y - 5 * k], [x + 2 * k, y - 7 * k], [x + 8 * k, y - 2 * k], [x + 6 * k, y + 5 * k]], '#77706c'); poly([[x + 1 * k, y + 5 * k], [x + 2 * k, y - 7 * k], [x + 8 * k, y - 2 * k], [x + 6 * k, y + 5 * k]], '#5f5856'); };
      const drip = (x, y, n) => { const q = (((now * 0.8 + n * 0.37) % 1) + 1) % 1; oval(x, y + 6 + q * q * 40, 1.1, 2, `rgba(232,242,250,${0.9 * (1 - q)})`); };
      const man = (who, x1, y, f, n, k = 1) => {
        if (r < 0.03) return; const x = lerp(x1 + (f > 0 ? -190 : 190), x1, r); let o = { breath: br(now, n) }, hold = 0;
        if (m === 2 && n === 1) o = { ...o, h1: [30, -66 + Math.sin(now * 2.2) * 5], lean: 0.08 };
        if (m === 5) { const q = Math.sin(cl((s - 0.4 - n * 0.35) / 2.6) * Math.PI); o = { ...o, lean: 0.95 * q, nod: 0.3 * q, h1: [lerp(24, 34, q), lerp(-50, -5, q)] }; hold = s > 1.7 + n * 0.35; }
        if (m === 6 || m === 7) { const up = m === 7 && n === 1; o = { ...o, h1: up ? [33, -62 + Math.sin(now * 2) * 4] : [24, -50 - (n % 2) * 5], lean: 0.05 }; hold = 1; }
        if (m === 8) o = { ...o, lean: 0.36, h1: [44, -64 + Math.sin(now * 3 + n) * 3], h2: [38, -54] };
        P(who, x, y, { k, face: f, step: st(n), ...o }); if (hold && hand) { const hx = x + f * (o.h1[0] + 1) * k, hy = y + (o.h1[1] - 3) * k; stone(hx, hy, 1.1); limb([[hx - 5 * f, hy + 4], [hx + 5 * f, hy + 3]], '#a26a44', 3.6); if (m === 6) drip(hx, hy, n); } };
      const out = p.e, wk = r < 0.02 && moving(p, B, 'jx');
      if (!gone) { man('town2', 142, 236, 1, 3, 0.95); man('brother2', 236, 236, -1, 4, 0.95); }
      if (out > 0 && out < 0.98) X.jesus(lerp(J, 560, out), 246, now, { lean: 0.16, a: 1 - 0.3 * out }); else if (out <= 0) X.jesus(J, 246, now, { lean: wk ? 0.14 : 0, bright: m === 1 && p.z > 1.6 ? 1.25 : 1 });
      if (!gone) { man('scribe', 112, 248, 1, 0); man('pharisee', 262, 248, -1, 1); man('town1', 300, 251, -1, 2); }
      // 老牧人和小慢
      const mv = moving(p, B, 'ox'), palms = m === 4; if (p.ox > -58 && !gone) { P('oldsh', p.ox, 254, { step: mv ? now * 5 : null, breath: br(now, 8), nod: m === 3 ? 0.42 : palms ? 0.44 : hand ? 0.05 : 0, h1: palms ? [25, -64] : m === 3 ? [16, -34] : [12, -50], h2: palms ? [19, -58] : [8, -48] }); if (palms) for (const [a, b] of [[91, 187], [85, 193]]) { limb([[p.ox + a - 66 - 2, b], [p.ox + a - 66 + 7, b - 1]], '#a9724e', 5); for (let n = 0; n < 3; n++) limb([[p.ox + a - 66 + 6, b - 2 + n * 2], [p.ox + a - 66 + 11, b - 3 + n * 2.2]], '#a9724e', 1.8); } slow(m === 3 ? p.ox + 34 : p.ox - 38, 256, 1.15, now, { go: mv, up: m === 3 ? 1 : 0, face: m === 3 ? -1 : 1 }); }
      if (gone || m === 8) for (let n = 0; n < 24; n++) { const x = 90 + n * 15 + (RN[n] - 0.5) * 26, y = 244 + (n % 4) * 7 + RN[n + 9] * 4; g.save(); g.translate(x, y); g.rotate((RN[n + 30] - 0.5) * 0.7); oval(0, 0, 6, 2, 'rgba(70,76,92,.5)'); oval(-7, 0.3, 2.6, 1.5, 'rgba(70,76,92,.5)'); g.restore(); }
      if (gone) { for (const [x, y] of [[150, 262], [232, 256], [318, 264]]) stone(x, y, 1.1); }
    });
  };

  /** 往河那边的路。m 0 一个人和一只羊、1 路上很多人 */
  const walk = ({ now, p, B }) => {
    const v = cam(p, now), m = B.p.m, x = lerp(m ? 150 : 90, 220, p.x), go = m === 1 || p.x < 0.98; X.road(v, now, { time: m ? 'day' : 'dawn' });
    lens(v, 1, () => { const w = now * 5; if (m) { A.crowd(-240, 640, 238, 20, now, { k: 1, seed: 8, spread: 6, face: 1 }); const q = Math.sin(now * 0.7) * 5; P('man2', 290 + q, 250, { step: w, h1: [28, -64 + Math.sin(now * 2) * 5] }); P('woman2', 330 + q, 252, { step: w + 1 }); P('man', 84 + q, 252, { step: w + 2, h2: [-10, -58] }); P('child', 116 + q, 256, { k: 0.64, step: w * 1.4 }); }
      P('oldsh', x, 256, { step: go ? now * 4.6 : null, h1: [20, -58], breath: br(now) }); S.staff(x + 21, 256, 94, 1); slow(x - 46, 260, 1.15, now, { go: go ? 1 : 0 }); });
  };
  /** 约旦河东岸：光在左边，人站满了。m 0 只有几个人、1 许多人、2 老牧人听、3 回头看来的路、4 小慢往前走 */
  const river = ({ now, p, B }) => {
    const v = cam(p, now), m = B.p.m; X.jordan(v, now, { time: 'day', crowd: m ? 16 : 5 });
    lens(v, 1, () => { X.jesus(-130, 236, now, { bright: 1.15 }); if (!m) { P('andrew', -70, 238, { face: -1, breath: br(now) }); P('john', -34, 240, { face: -1, breath: br(now, 1) }); return; }
      ['andrew', 'woman', 'town1', 'brother2', 'woman2', 'man2'].forEach((w, n) => P(w, -86 + n * 25, 234 + (n % 2) * 9, { face: -1, breath: br(now, n), nod: -0.06, ...(m === 1 && n % 3 === 0 ? { lean: 0.2, nod: 0.25, h1: [18, -62], h2: [14, -60] } : {}) })); P('man', -186, 240, { breath: br(now, 9) }); P('woman', -220, 238, { breath: br(now, 10) });
      if (m >= 2) { const back = m === 3; P('oldsh', p.ox - 6, 246, { face: back ? 1 : -1, breath: br(now), nod: m === 2 ? 0.12 : m === 4 ? 0.36 : -0.04, h1: [27, -54] }); S.staff(p.ox - 6 + (back ? 28 : -28), 246, 90, 1); const x = lerp(p.ox + 20, p.ox - 62, p.d); slow(x, 252, 1.15, now, { face: -1, go: p.d > 0.02 && p.d < 0.98 ? 1 : 0, up: 1 }); } });
  };
  /** 伯大尼，夜里，有人病了 */
  const sick = ({ now, p }) => {
    const v = cam(p, now); X.bethany(v, now, { time: 'night', lit: 0.8, fire: 0.4 });
    lens(v, 1, () => { X.couch(250, 248, 128, 'dusk'); X.lying('lazarus', 252, 222, { h1: [8, -48], h2: [6, -50], breath: Math.sin(now * 1.8) * 0.8 }); poly([[238, 210], [306, 212], [314, 230], [312, 242], [234, 242], [230, 224]], '#7a6a8a'); limb([[238, 211], [232, 226], [235, 241]], '#c9b8d4', 2.4); P('marysis', 172, 252, { sit: 1, seat: 18, lean: 0.24, nod: 0.24, h1: [34, -36 + Math.sin(now * 1.2) * 1.4], h2: [26, -30], breath: br(now) }); X.basin(150, 256, 0.8, now); });
  };
  return { street, street2: street, street3: street, street4: street, fold, called: fold, gap: fold, sneak: fold, lead: hills, cloak: hills, graze: hills, wolf: hills, flocks, porch, walk, river, sick };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
