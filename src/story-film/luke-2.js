// 《路加福音》第 2 章，「讲成故事」的写法：没有地方住的一家人；夜里守羊的人里年纪最小的那个，听见「为你们」；圣殿里等了一辈子的两位老人；十二岁那年丢了三天。
// 婴儿耶稣只画成一点光（X.babe），十二岁的他是一团矮一点的光（X.jesus），使者只画偏白的光（herald）。圣殿院子、廊子用 gospel-stage / acts-stage 的，牲口棚、夜里的羊群、街和营火在本章里画。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { bibleStage, FOLK } from './bible-stage.js';
import { gospelStage, LIGHT } from './gospel-stage.js';
import { AUDIENCE } from './acts-stage.js';
import { mix } from './exodus-stage.js';
import { RN, chain } from './people.js';

const STABLE = { cx: 210, cy: 160, z: 1.1, born: 0, hay: 0, come: 0, near: 0, tell: 0, keep: 0 };
const FIELD = { cx: 200, cy: 140, z: 0.9, lit: 0, look: 0, host: 0, talk: 0 };
const TEMPLE = { cx: 200, cy: 140, z: 0.9, come: 0, reach: 0, held: 0, back: 0, say: 0, anna: 0, tight: 0 };
const TEACH = { cx: 200, cy: 150, z: 0.95, come: 0, ask: 0, rise: 0, lean: 0 };
const START = {
  rome: { cx: 220, cy: 150, z: 0.95 }, rider: { cx: 200, cy: 150, z: 1 }, order: { cx: 200, cy: 150, z: 1, read: 0 }, road: { cx: 200, cy: 150, z: 0.95, stop: 0 }, roadStop: { cx: 200, cy: 150, z: 1, stop: 1 },
  knock: { cx: 200, cy: 140, z: 0.9, on: 0, no: 0 }, knockNo: { cx: 200, cy: 140, z: 0.9, on: 1, no: 0 }, stable: STABLE, stableBorn: { ...STABLE, born: 1 }, quiet: { cx: 200, cy: 140, z: 0.9 },
  field: FIELD, fieldLit: { ...FIELD, lit: 1 }, fieldAfter: { ...FIELD, lit: 0, look: 0 }, troughs: { cx: 200, cy: 170, z: 1.1 },
  run: { cx: 200, cy: 150, z: 1 }, runShoe: { cx: 200, cy: 150, z: 1.1 }, lane: { cx: 200, cy: 150, z: 1, near: 0 }, visit: { ...STABLE, born: 1, hay: 1 }, visitLate: { ...STABLE, born: 1, hay: 1, come: 1, near: 1 }, tell: { cx: 200, cy: 150, z: 1 }, back: { cx: 200, cy: 150, z: 0.95 },
  named: { cx: 200, cy: 160, z: 1.1 }, temple: TEMPLE, templeHeld: { ...TEMPLE, come: 1, reach: 1, held: 1 }, templeBack: { ...TEMPLE, come: 1, back: 1 }, anna: { ...TEMPLE, come: 1, back: 1, tight: 1 }, pray: { cx: 200, cy: 150, z: 1 }, spread: { cx: 200, cy: 150, z: 1 },
  grow: { cx: 200, cy: 160, z: 1, h: 34 }, growLate: { cx: 200, cy: 160, z: 1, h: 80 }, goup: { cx: 200, cy: 150, z: 1 }, company: { cx: 200, cy: 150, z: 0.95 }, camp: { cx: 200, cy: 150, z: 0.95, ask: 0 }, turn: { cx: 200, cy: 150, z: 1, go: 0 }, search: { cx: 160, cy: 150, z: 1, x: 0 },
  sword: { ...TEMPLE, come: 1, back: 1, tight: 1 }, teach: TEACH, teachIn: { ...TEACH, come: 1 }, homego: { cx: 200, cy: 150, z: 1 }, keep: { cx: 200, cy: 150, z: 1, a: 0 }, wild: { cx: 200, cy: 150, z: 1, up: 0 },
};
export const BEATS = chain(START, [
  ['罗马的皇帝亚古士督', 'rome', 7, { cx: 268, cy: 156, z: 1.35 }],
  ['命令过了海，翻过山', 'rider', 6, { z: 1.25, cy: 160 }],
  ['约瑟是大卫王的后代', 'order', 6, { read: 1, cx: 196, cy: 160, z: 1.45 }],
  ['马利亚和他一起走', 'road', 7, { cx: 206, cy: 160, z: 1.15 }],
  ['约瑟敲了一扇门，又敲了一扇门', 'knock', 7, { on: 1, cx: 200, cy: 146, z: 1.05 }],
  ['客房里没有他们的地方', 'knockNo', 6, { no: 1, cx: 262, cy: 166, z: 1.8 }],
  ['他们最后待在牲口吃草的地方', 'stable', 7, { cx: 206, cy: 156, z: 1.05 }],
  ['放在喂牲口的食槽里', 'stableBorn', 7, { cx: 208, cy: 180, z: 1.8 }],
  ['约瑟往食槽里添了一把干草', 'stableBorn', 6, { hay: 1, cx: 236, cy: 186, z: 2.5 }],
  ['皇帝不知道这件事', 'quiet', 7, { cx: 206, cy: 150, z: 1.15 }],
  ['城外的野地里', 'field', 7, { cy: 146, z: 1 }],
  ['年纪最小的那个，正好轮到他', 'field', 7, { cx: 166, cy: 184, z: 2.1 }],
  ['草地忽然亮了', 'field', 6, { lit: 1, cx: 180, cy: 180, z: 1.5 }],
  ['挤在一起，谁也不敢抬头', 'fieldLit', 6, { cx: 214, cy: 152, z: 1.15 }],
  ['看，我给你们报一个大喜的消息', 'fieldLit', 6, { cx: 288, cy: 150, z: 1.7 }],
  ['为你们。最小的那个回头看了一眼', 'fieldLit', 6, { look: 1, cx: 120, cy: 190, z: 2 }],
  ['食槽？他天天往里面添草', 'troughs', 6, { cx: 206, cy: 184, z: 1.6 }],
  ['忽然，天上满了', 'fieldLit', 7, { look: 0, host: 1, cx: 200, cy: 100, z: 0.74 }],
  ['平安归给他所喜悦的人', 'fieldLit', 7, { look: 0, host: 1, cx: 150, cy: 150, z: 1.3 }],
  ['光走了。野地又黑了', 'fieldAfter', 6, { talk: 1, cx: 156, cy: 172, z: 1.5 }],
  ['他们跑下山坡', 'run', 7, { cx: 206, cy: 164, z: 1.3 }],
  ['一个门口漏出一点灯光', 'lane', 6, { near: 1, cx: 236, cy: 156, z: 1.25 }],
  ['食槽里躺着一个婴儿', 'visit', 6, { come: 1, cx: 200, cy: 160, z: 1.15 }],
  ['最小的那个蹲下来', 'visit', 7, { come: 1, near: 1, cx: 186, cy: 196, z: 2.4 }],
  ['他们把夜里的事讲给每一个人听', 'tell', 7, { cx: 204, cy: 160, z: 1.3 }],
  ['马利亚没有说话', 'visitLate', 7, { keep: 1, cx: 262, cy: 184, z: 2.6 }],
  ['天快亮了，牧羊的人往回走', 'back', 7, { cx: 204, cy: 150, z: 1.15 }],
  ['孩子有了名字，叫耶稣', 'named', 6, { cx: 206, cy: 176, z: 1.6 }],
  ['他们抱着他上耶路撒冷', 'temple', 7, { cx: 180, cy: 140, z: 0.95 }],
  ['约瑟提着一个小笼子', 'temple', 6, { cx: 92, cy: 196, z: 2.3 }],
  ['没有人多看他们一眼', 'temple', 6, { cx: 200, cy: 146, z: 1 }],
  ['只有一个人停住了脚', 'temple', 6, { cx: 318, cy: 172, z: 2 }],
  ['他一直朝着这两个年轻的父母走过来', 'temple', 7, { come: 1, reach: 1, cx: 190, cy: 164, z: 1.5 }],
  ['马利亚把孩子放进他怀里', 'templeHeld', 6, { held: 1, cx: 196, cy: 182, z: 2.4 }],
  ['现在你可以照你的话', 'templeHeld', 7, { say: 1, cx: 204, cy: 156, z: 1.7 }],
  ['启示外族人的光', 'templeHeld', 6, { say: 1, cx: 200, cy: 136, z: 1 }],
  ['西面把孩子还给马利亚', 'templeBack', 6, { say: 0.4, cx: 184, cy: 168, z: 2 }],
  ['马利亚把孩子抱紧了一点', 'templeBack', 6, { say: 0, tight: 1, cx: 148, cy: 176, z: 3 }],
  ['又有一个人走上前来', 'anna', 6, { anna: 1, cx: 210, cy: 158, z: 1.4 }],
  ['院子里的人换了一批又一批', 'pray', 8, { cx: 200, cy: 158, z: 1.3 }],
  ['去告诉每一个还在盼望的人', 'spread', 7, { cx: 206, cy: 162, z: 1.4 }],
  ['一家人回了拿撒勒', 'grow', 7, { h: 58, cx: 206, cy: 168, z: 1.4 }],
  ['每年逾越节，他的父母都上耶路撒冷去', 'goup', 7, { cx: 206, cy: 156, z: 1.15 }],
  ['亲戚和邻居结成一大队往回走', 'company', 7, { cx: 196, cy: 154, z: 1.05 }],
  ['大家生起火来。少了一个人', 'camp', 6, { cx: 200, cy: 156, z: 1.05 }],
  ['马利亚一堆火一堆火地问', 'camp', 7, { ask: 1, cx: 214, cy: 176, z: 1.7 }],
  ['第二天，别人都往北走', 'turn', 7, { go: 1, cx: 190, cy: 158, z: 1.2 }],
  ['街上没有，城门口没有', 'search', 7, { x: 1, cx: 170, cy: 156, z: 1.2 }],
  ['马利亚想起了那个老人说过的剑', 'sword', 6, { cx: 184, cy: 172, z: 2.3 }],
  ['第三天，他们走进了圣殿', 'teach', 6, { come: 0.6, cx: 130, cy: 158, z: 1.35 }],
  ['他在那里', 'teach', 7, { come: 0.6, cx: 262, cy: 168, z: 1.5 }],
  ['那些白胡子的老师', 'teach', 6, { come: 0.6, lean: 1, cx: 312, cy: 180, z: 2 }],
  ['孩子，你为什么这样对我们', 'teachIn', 6, { ask: 1, cx: 176, cy: 160, z: 1.6 }],
  ['难道不知道我必须在我父的家里', 'teachIn', 6, { ask: 0.4, cx: 256, cy: 168, z: 2.1 }],
  ['约瑟站在旁边', 'teachIn', 6, { ask: 0, cx: 118, cy: 166, z: 2.1 }],
  ['他站起来，跟他们回家了', 'homego', 7, { cx: 200, cy: 160, z: 1.25 }],
  ['马利亚把这一切也存在心里', 'keep', 8, { a: 1, cx: 200, cy: 148, z: 1.05 }],
  ['孩子一年一年长大', 'growLate', 7, { h: 98, cx: 206, cy: 160, z: 1.2 }],
  ['荒野里终于有人开口了', 'wild', 8, { up: 1, cx: 200, cy: 156, z: 1.3 }],
]);

const F = (who, top, shade, more = {}) => ({ ...FOLK[who], top, cloth: top, shade, ...more });
const MORE = {
  shep1: F('man', '#8a6a4a', '#6a4f36', { gown: 0, sash: '#c9b48a' }), shep2: F('elder', '#7f8a6a', '#626c50', { wrap: '#cfc7ac', band: '#626c50' }), shepboy: F('child', '#c99a5a', '#a67b42', { sash: '#7a4a3a', gown: 0 }),
  simeonl: F('elder', '#4f8a86', '#3a6a67', { wrap: '#efe6d0', band: '#3a6a67', sash: '#e9c27a' }), anna: F('elizabeth', '#8d6f72', '#6d5457', { hair: '#efe9dd', wrap: '#e9e0da', band: '#8d6f72', sash: '#cbb79a' }),
  caesar: { ...FOLK.pilate, top: '#7a3a7f', cloth: '#f1ead8', shade: '#cfc6ae', sash: '#7a3a7f', edge: '#f0b451', hair: '#5a4636' }, clerk: { ...FOLK.pilate, sash: '#5f7f9f', edge: '#5f7f9f' }, horseman: { ...FOLK.roman, turban: undefined },
  teacher1: F('elder', '#3f4f6f', '#2e3b55', { wrap: '#f1ead8', band: '#3f4f6f' }), teacher2: F('elder', '#6a4f7f', '#503a63', { wrap: '#e6dff0', band: '#503a63' }), teacher3: F('elder', '#4a6a58', '#365042', { wrap: '#efe6d0', band: '#365042' }), teacher4: F('pharisee', '#7f5a3f', '#61432d', { band: '#61432d', beard: '#cfc6b4' }),
  innman: F('man2', '#9a7a4a', '#775c34'), boy: F('child', '#7f9f8a', '#617d6b'), girl: F('child', '#c9707a', '#a3535d', { bun: 1 }),
};

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), X = gospelStage(S, K), { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, house, bush, rock, jar, donkey, oil, ridge, staff, dust, tree } = S;
  const wrapN = (n, m) => ((n % m) + m) % m;
  const tone = (c, t) => (t === 'night' ? mix(c, '#1a1f48', 0.6) : t === 'dusk' ? mix(c, '#6e3450', 0.26) : t === 'dawn' ? mix(c, '#7a5070', 0.16) : c);
  /** 使者：只有光，偏白，上面有柔光照下来，没有人形。底在 (x, y) */
  const COOL = ['150,180,255', '190,212,255', '216,230,255', '236,243,255', '255,255,255'];
  const herald = (x, y, a, now) => X.angel(x, y, now, { a });
  const mat = (x, y, w, c = '#c4a166', d = '#a18150') => { poly([[x - w / 2, y + 9], [x - w / 2 + 12, y - 5], [x + w / 2 + 6, y - 5], [x + w / 2 - 4, y + 9]], c); for (let n = 1; n < w / 13; n++) limb([[x - w / 2 + n * 13 - 4, y + 7], [x - w / 2 + n * 13 + 6, y - 3]], d, 1.2); };
  const bench = (x, y, w, h, t) => { box(x - w / 2, y - h, w, 7, tone('#a97b52', t), 2); for (const u of [-w / 2 + 7, w / 2 - 13]) box(x + u, y - h + 6, 6, h - 6, tone('#7d5637', t)); };
  /** 一间屋子。door 门口的 x（看得见外面），wins 窗，t 时辰，lit 灯；地面 y = 232，人站 244 */
  function room(v, now, { door = null, wins = [], t = 'day', lit = 0, c = '#cda479', sun = null, shut = 0 } = {}) {
    sky(t, v, now, { sun, hills: t === 'night' ? ['#2c3160', '#232650'] : [tone('#a39c86', t), tone('#8c8a68', t)], y: 196 }); lens(v, 0.7, () => { flat(212, tone('#b7a26c', t)); tree((door ?? 0) + 14, 218, 0.62, tone('#7c9368', t), tone('#647b54', t)); });
    const W = tone(c, t), D = tone(mix(c, '#6a4634', 0.42), t);
    lens(v, 1, () => {
      g.beginPath(); g.rect(-1600, -900, 3600, 1134); if (door !== null) { g.moveTo(door - 30, 234); g.lineTo(door - 30, 122); g.quadraticCurveTo(door, 100, door + 30, 122); g.lineTo(door + 30, 234); g.closePath(); } for (const x of wins) g.rect(x - 15, 92, 30, 34); g.fillStyle = W; g.fill('evenodd');
      for (let n = 0; n < 44; n++) box(-900 + n * 45, 20 + RN[n + 8] * 176, 17, 2.6, 'rgba(110,70,50,.15)', 1); box(-1600, 206, 3600, 28, D);
      box(-1600, -40, 3600, 52, tone('#7a5038', t)); for (let n = -18; n < 22; n++) oval(n * 84, 14, 10, 10, tone('#5f3d2b', t));
      for (const x of wins) { box(x - 20, 124, 40, 6, tone('#e2c08f', t), 1); box(x - 20, 88, 40, 5, tone('#8a5d3f', t), 1); }
      if (door !== null) { g.beginPath(); g.moveTo(door - 33, 234); g.lineTo(door - 33, 121); g.quadraticCurveTo(door, 97, door + 33, 121); g.lineTo(door + 33, 234); g.strokeStyle = tone('#8a5d3f', t); g.lineWidth = 7; g.stroke(); if (shut > 0.02) { box(door - 30, 108, 60 * shut, 126, tone('#7a5236', t)); for (const u of [140, 176, 212]) box(door - 30, u, 60 * shut, 4, tone('#5f3d2b', t)); } }
      box(-1600, 232, 3600, 1100, tone('#b38a60', t)); box(-1600, 232, 3600, 3, 'rgba(60,34,34,.25)'); for (let n = -20; n < 26; n++) oval(n * 66 + RN[n + 60] * 40, 250 + RN[n + 90] * 40, 15, 2.4, 'rgba(90,56,40,.14)');
      if (door !== null && t !== 'night' && shut < 0.5) poly([[door - 28, 234], [door + 30, 234], [door + 96, 300], [door + 4, 300]], 'rgba(255,236,186,.3)');
      if (lit > 0.02) glow(200, 150, 330, 0.24 * lit, '255,190,110');
    });
  }
  /** 走路时往后退的山路。sp 多快，t 时辰 */
  const walkway = (now, sp, t, v, sun, hill = ['#a9a884', '#8f9668']) => { const X = (x, d) => wrapN(x - now * sp * d, 1300) - 450; sky(t, v, now, { sun, hills: hill.map((c) => tone(c, t)) }); lens(v, 0.45, () => { for (const [x, k] of [[120, 0.5], [420, 0.42], [900, 0.5]]) { const q = X(x, 0.25); house(q, 202, k, 0, tone('#d8bd92', t), tone('#b99b70', t)); house(q + 34, 205, k * 0.8, 0, tone('#cfae80', t), tone('#ab8b60', t)); } }); lens(v, 0.7, () => { for (const [x, k] of [[60, 0.8], [330, 1], [640, 0.7], [980, 0.9]]) tree(X(x, 0.4), 218, k * 0.66, tone('#7f9468', t), tone('#687d54', t)); }); lens(v, 1, () => { flat(216, tone('#b7a46c', t)); box(-1600, 234, 3600, 34, tone('#dcc48c', t)); for (let n = 0; n < 18; n++) { const x = X(n * 72, 1); if (n % 4) oval(x, 276 + (n % 4) * 9, 13, 3, tone('#9f8a52', t)); else rock(x, 230, 0.5, tone('#a89478', t), tone('#8a765e', t)); } }); };
  const bundle = (x, y) => { oval(x, y - 7, 12, 10, '#c98a5a'); poly([[x - 5, y - 15], [x, y - 22], [x + 6, y - 15]], '#a86a40'); limb([[x - 9, y - 9], [x + 8, y - 4]], '#e9c79a', 1.8); };
  const A = X.A;
  /** 抱着那点光 */
  const holding = (x, y, f, now, h = 60, k = 0.8) => { oval(x + f * 14, y - h + 2, 13, 7, '#f1e6cc', f * -0.3); const q = 1 + 0.06 * Math.sin(now * 1.5); glow(x + f * 18, y - h - 3, 26 * k * q, 0.75, '255,226,150'); put(x + f * 18, y - h - 3, k, () => { g.scale(1.45, 1); glow(0, 0, 13 * q, 1, '255,246,214'); glow(0, 0, 8 * q, 1, '255,255,250'); }); };
  const cow = (x, y, k, now, { face = 1, c = '#8a5638', d = '#6c4029', eat = 0 } = {}) => put(x, y, k, () => { for (const [u, q] of [[-22, d], [18, d], [-16, c], [24, c]]) limb([[u, -30], [u + 1, -15], [u, -2]], q, 7); oval(0, -40, 33, 16, c); const h = eat * 12 + Math.sin(now * 1.4 + x) * 1.4; oval(22, -48, 15, 13, c); limb([[-31, -46], [-39, -34], [-38, -18 + Math.sin(now * 1.6) * 2]], d, 3); limb([[32, -52], [48, -46 + h]], c, 14); limb([[50, -43 + h], [54, -40 + h]], '#d8b494', 8); limb([[37, -60 + h * 0.4], [33, -69 + h * 0.4], [38, -77 + h * 0.4]], '#efe5cf', 3.4); limb([[42, -60 + h * 0.4], [49, -67 + h * 0.4], [47, -76 + h * 0.4]], '#efe5cf', 3.4); }, 0, face);
  const cage = (x, y, k = 1) => put(x, y, k, () => { box(-13, -20, 26, 20, 'rgba(90,64,40,.35)', 2); for (const u of [-5, 5]) { oval(u, -7, 6, 4.4, '#ece6da'); oval(u + 4, -12, 3, 3, '#ece6da'); } for (let n = 0; n < 6; n++) limb([[-12 + n * 4.8, -20], [-12 + n * 4.8, 0]], '#c49a5c', 1.4); box(-14, -22, 28, 3, '#a87c50', 1); box(-14, -2, 28, 3, '#a87c50', 1); limb([[-6, -22], [0, -29], [6, -22]], '#a87c50', 1.8); });
  const hayAt = (x, y, k = 1) => put(x, y, k, () => { for (let n = 0; n < 11; n++) limb([[-9 + n * 1.8, 4], [-14 + n * 2.8 + (n % 3), -8 - RN[n + 4] * 8]], n % 2 ? '#e2b95c' : '#c99a3e', 1.8); });
  const torchlit = (x, y, now) => A.torch(x, y, 0.7, now, 1);
  const stable = ({ now, p }) => {
    const v = cam(p, now), b = p.born; room(v, now, { door: 62, t: 'night', lit: 0.9, c: '#a3805f' });
    lens(v, 1, () => {
      box(-1600, 34, 3600, 7, '#33273c'); for (let n = 0; n < 9; n++) limb([[230 + n * 22, 40], [232 + n * 22, 52 + RN[n] * 12]], '#8f7440', 2); hayAt(452, 246, 2.6); hayAt(476, 252, 1.8); glow(210, 190, 200, 0.32 + 0.2 * b, '255,206,130');
      cow(396, 242, 0.92, now, { face: -1, eat: 0.6, c: '#7a5040', d: '#5c3a30' }); donkey(118, 238, 0.86, now, { c: '#7d727a' });
      limb([[150, 41], [150, 78]], '#33273c', 1.6); oil(150, 88, 1.1, now);
      const nr = p.near, cm = p.come, tl = p.tell; 
      X.manger(214, 250, 1.05, now, { light: b }); if (p.hay > 0.05) hayAt(236, 214, 1); if (b > 0.3) { oval(214, 209, 17, 5.6, 'rgba(246,238,216,.8)'); X.babe(214, 206, now, { k: 0.95, a: b }); }
      person('mary', 270, 250, { face: -1, sit: 1, seat: 13, legs: 'cross', lean: 0.08 + 0.1 * b, nod: b > 0.5 ? 0.2 - 0.06 * p.keep : 0.3, h1: p.keep > 0.3 ? [12, -44] : b > 0.5 ? [30, -36] : [14, -26], h2: p.keep > 0.3 ? [16, -38] : [18, -24], rim: 0.35 * b, rimC: LIGHT.rim });
      const hy = p.hay, jx = cm > 0.3 ? 316 : lerp(166, 176, hy); person('josephn', jx, 249, { face: cm > 0.3 ? -1 : 1, nod: 0.24, lean: cm > 0.3 ? 0 : 0.34 * Math.sin(Math.PI * cl(hy * 0.8)) + 0.06, h1: cm > 0.3 ? [12, -52] : hy > 0.05 && hy < 0.95 ? [38, -52] : [28, -50], rim: 0.25 * b, rimC: LIGHT.rim }); if (hy > 0.03 && hy < 0.9 && cm < 0.3) hayAt(jx + 40, 198, 0.8);
      if (cm > 0.02) { const w = cm < 0.97 ? now * 6 : null, x = (a, c) => lerp(a, c, cm); person('shep2', x(-30, 92), 250, { step: w, nod: 0.18, rim: 0.3 * cm, rimC: LIGHT.rim }); staff(x(-30, 92) + 13, 210, 44, 1); person('shep1', x(-6, 126), 252, { step: w, nod: 0.22, h1: [14, -52], rim: 0.3 * cm, rimC: LIGHT.rim }); person('shepboy', lerp(x(30, 160), 174, nr), 254, { k: 0.8, step: w, sit: nr, seat: 14, legs: nr > 0.5 ? 'cross' : 'front', nod: 0.06, lean: 0.2 * nr, h1: nr > 0.5 ? [30, -38] : [14, -50], h2: nr > 0.5 ? [26, -34] : undefined, rim: 0.5 * nr, rimC: LIGHT.rim }); }
    });
  };
  // 羊群
  const FLOCK = [[-70, 226, 0.7, 1], [-20, 220, 0.62, -1], [36, 224, 0.68, 1], [330, 222, 0.66, -1], [372, 228, 0.72, 1], [420, 222, 0.64, -1], [470, 230, 0.7, 1], [24, 246, 0.95, 1], [-52, 250, 1, 1], [392, 252, 1, -1], [446, 256, 1.05, -1], [540, 246, 0.9, 1], [-130, 244, 0.95, 1]];
  const herd = (now, t) => { for (const [x, y, k, f] of FLOCK) S.sheep(x, y, k, now, tone('#f2ead9', t), f, x % 3 ? 1 : 0); };
  /** 夜里的野地。lit 使者的光；host 天上满了 */
  function field({ now, p }) {
    const v = cam(p, now), l = p.lit, h = p.host, nt = (c) => mix(mix(c, '#141a44', 0.66), mix(c, '#dfe6ff', 0.12), l * 0.75);
    S.wash([mix('#0b0f2c', '#33407c', l * 0.6), mix('#1a2350', '#5f70ac', l * 0.6), mix('#3a3f70', '#a3aed4', l * 0.6)]); lens(v, 0.12, () => S.stars(1 - 0.5 * h, now));
    if (h > 0.02) lens(v, 0.5, () => { glow(200, -10, 380, 0.5 * h, '236,240,255'); for (let r = 0; r < 5; r++) for (let n = 0; n < 15; n++) { const i = r * 15 + n, u = (n - 7) / 7, x = 200 + u * (330 + r * 24) + (RN[i + 100] - 0.5) * 42, y = 124 - r * 44 - (1 - u * u) * 34 + (RN[i + 200] - 0.5) * 40 + Math.sin(now * 1.1 + i) * 2.4, a = ramp(h, 0.1 + RN[i] * 0.4, 0.5 + RN[i] * 0.45), s = (1.2 - r * 0.12) * (0.65 + RN[i + 300] * 0.7); if (a < 0.02) continue; if (n % 5 === 2) glow(x, y, 46 * s, 0.6 * a, '236,242,255'); const f = 0.75 + 0.25 * Math.sin(now * 1.7 + i * 2); oval(x, y, 7 * s, 22 * s, `rgba(206,220,255,${0.2 * a * f})`); oval(x, y, 4.4 * s, 17 * s, `rgba(232,240,255,${0.42 * a * f})`); oval(x, y, 2.2 * s, 12 * s, `rgba(255,255,255,${0.9 * a * f})`); } });
    lens(v, 0.4, () => { ridge(190, 34, nt('#7a86a0'), 0.011, 2); for (const [x, y, k] of [[60, 178, 0.3], [82, 172, 0.34], [104, 168, 0.3], [128, 170, 0.32], [150, 176, 0.28]]) house(x, y, k, 0.7, nt('#b8a586'), nt('#94836a')); }); lens(v, 0.7, () => { ridge(214, 26, nt('#6f8a5a'), 0.014, 4); });
    lens(v, 1, () => {
      flat(222, nt('#7f9a5c')); for (let n = 0; n < 46; n++) limb([[-420 + n * 27, 232 + (n % 6) * 11], [-418 + n * 27, 226 + (n % 6) * 11]], nt('#a5bc74'), 1.6); for (const [x, y, k, f] of FLOCK) S.sheep(x, y, k, now, nt('#f6efe0'), f, l > 0.4 ? 0 : x % 3 ? 1 : 0);
      if (l > 0.02) { g.save(); g.translate(292, 248); g.scale(1, 0.2); glow(0, 0, 300, 0.8 * l, '240,245,255'); g.restore(); }
      S.blaze(228, 252, 20, lerp(19, 12, l), now); limb([[214, 252], [243, 249]], '#4a3030', 4); limb([[216, 248], [241, 253]], '#5a3a34', 4);
      herald(300, 250, l, now, 136);
      const R1 = { rim: 0.4 * l, rimC: '236,242,255' }, tk = p.talk;
      // 三个牧羊人：平时一个坐着守夜，两个躺着；光来了挤在一起
      const sh = (x, w) => { if (l > 0.1) poly([[x - 9, 252], [x + 9, 252], [x - 62 * w, 264], [x - 92 * w, 262]], `rgba(24,30,70,${0.5 * l})`); };
      sh(94, 1); sh(126, 1); sh(162, 1);
      if (l < 0.35 && tk < 0.05) { X.lying('shep1', 66, 258, { legs: 'front' }); X.lying('shep2', 300, 260, { flip: 1 }); poly([[30, 258], [36, 246], [84, 244], [112, 258]], nt('#7a5a48')); poly([[262, 260], [286, 246], [330, 248], [338, 260]], nt('#5d6a7a')); }
      else { const st = tk > 0.05 ? 1 : 0; person('shep2', 88, 252, { sit: 1 - st, seat: 14, legs: st ? 'front' : 'cross', face: 1, nod: st ? 0.05 : 0.42, lean: st ? 0 : 0.12, h1: st ? [12, -50] : [18, -58], ...R1 }); person('shep1', 124, 254, { sit: 1 - st, seat: 14, legs: st ? 'front' : 'cross', face: st ? (Math.sin(now * 0.8) > 0 ? 1 : -1) : 1, nod: st ? 0.05 : 0.46, lean: st ? 0 : 0.16, h1: st ? [34, -62 + Math.sin(now * 2) * 3] : [20, -66], h2: st ? undefined : [16, -60], ...R1 }); }
      const lk = p.look; if (tk > 0.05) person('shepboy', 176, 255, { k: 0.82, face: -1, nod: -0.1, h1: [30, -60] }); else person('shepboy', 164, 255, { k: 0.82, face: lk > 0.5 ? -1 : 1, sit: 1, seat: 14, legs: 'cross', nod: lk > 0.5 ? 0 : l > 0.5 ? (p.host > 0.4 ? -0.4 : 0.1) : -0.06 + 0.05 * Math.sin(now * 0.8), h1: l > 0.5 ? [22, -46] : [20, -34], h2: l > 0.5 && lk < 0.5 ? [18, -40] : [17, -28], ...R1 }); if (l < 0.5 && tk < 0.05) staff(180, 252, 86, 1); if (l > 0.5 || tk > 0.05) limb([[186, 258], [140, 262]], '#8a5a34', 3);
    });
  }
  const dig = (t) => (c) => tone(c, t);
  /** 伯利恒的街：几扇门 */
  const lane = (v, now, t, lit = 1) => { sky(t, v, now, { sun: t === 'night' ? [60, 20, 12] : [70, 136, 18], hills: t === 'night' ? ['#2c3160', '#232650'] : ['#7f5a80', '#6b4a70'] }); lens(v, 0.55, () => { for (let n = -9; n < 14; n++) A.block(n * 70, 206, 66, 44 + RN[n + 30] * 40, { time: t, lit: lit * (n % 3 ? 0.9 : 0), dome: n % 4 === 0, seed: n + 30, c: n % 2 ? '#d6bf97' : '#c9ad82' }); }); lens(v, 1, () => { A.paving(228, '#bfa27a', t, 64); }); };
  const doorway = (x, y, t, open, lit) => { const d = dig(t); box(x - 27, y - 84, 54, 84, d('#8a5d3f'), 2); box(x - 21, y - 78, 42, 78, mix(d('#3a2a30'), '#ffcb78', lit * open)); if (open < 0.97) { box(x - 21, y - 78, 42 * (1 - open), 78, d('#8a6040')); for (let n = 1; n < 4; n++) limb([[x - 21 + n * 10.5 * (1 - open), y - 76], [x - 21 + n * 10.5 * (1 - open), y - 2]], d('#64402a'), 1.4); } if (lit * open > 0.05) glow(x, y - 40, 70, 0.6 * lit * open); };
  const templeSet = ({ now, p }) => {
    const v = cam(p, now); X.court(v, now, { time: 'day', stalls: 0, crowd: 16 });
    lens(v, 1, () => {
      const c = p.come, hd = p.held, bk = p.back, R1 = { rim: 0.4, rimC: LIGHT.rim };
      const w = wrapN(now * 14, 760) - 180; person('man', w, 231, { k: 0.74, step: now * 4.6 }); person('woman2', wrapN(560 - now * 11, 760) - 180, 230, { k: 0.72, face: -1, step: now * 4 }); person('woman', wrapN(330 + now * 9, 760) - 180, 232, { k: 0.74, step: now * 3.4 });
      person('josephn', 92, 248, { nod: 0.1, h1: [22, -42], h2: [-6, -42] }); cage(116, 236, 0.9);
      const hb = hd > 0.5 && bk < 0.5, tg = p.tight, mx = 144;
      if (!hb) X.babe(mx + 17, 183, now, { k: 0.8 }); person('mary', mx, 249, { nod: hb ? 0.06 : 0.22 + 0.1 * tg, lean: 0.05 + 0.04 * tg, h1: hb ? [34, -54] : [24 - 4 * tg, -57], h2: hb ? [28, -50] : [21, -53 - 4 * tg], ...R1 }); if (!hb) { holding(mx, 249, 1, now, 61 + 2 * tg); limb([[mx + 11, 196], [mx + 25, 197]], FOLK.mary.cloth, 6); oval(mx + 27, 197, 3.8, 3.8, FOLK.mary.skin); }
      const sx = lerp(322, bk > 0.5 ? 216 : 206, c), an = p.anna; if (hb) X.babe(sx - 18, 184, now, { k: 0.95 }); person('simeonl', sx, 249, { face: -1, step: c > 0.02 && c < 0.98 ? now * 4.6 : null, nod: hb ? (p.say > 0.5 ? -0.16 : 0.3) : 0.06 + 0.06 * p.say, h1: hb ? [25, -57] : p.reach > 0.3 ? [36, -60] : p.say > 0.2 ? [28, -66 + Math.sin(now * 2) * 2] : [15, -50], h2: hb ? [22, -52] : p.reach > 0.3 ? [32, -52] : [14, -46], ...(hb ? { rim: 0.6, rimC: LIGHT.rim } : {}) }); if (hb) { holding(sx, 249, -1, now, 62, 1); limb([[sx - 11, 195], [sx - 25, 197]], '#4f8a86', 6); oval(sx - 27, 197, 3.8, 3.8, FOLK.elder.skin); }
      if (an > 0.02) { person('anna', lerp(380, 270, an), 250, { face: -1, step: an < 0.98 ? now * 4 : null, lean: 0.2, nod: 0.02, h1: an > 0.9 ? [26, -74] : [26, -58], h2: an > 0.9 ? [22, -70] : undefined }); if (an < 0.9) limb([[lerp(380, 270, an) - 26, 192], [lerp(380, 270, an) - 27, 250]], '#8a5a34', 3); }
    });
  };
  const teach = ({ now, p }) => {
    const v = cam(p, now); A.portico(v, now, { time: 'day' });
    lens(v, 1, () => {
      const f = (n) => Math.sin(now * 1.2 + n) * 0.04, le = p.lean, si = { sit: 1, seat: 13, legs: 'cross' }; A.matt(262, 256, 2.1); glow(262, 210, 120, 0.3, '255,226,160');
      person('teacher2', 226, 243, { ...si, k: 0.94, face: 1, nod: 0.12 + f(1), lean: 0.1 + 0.1 * le, h1: [18, -52] }); person('teacher3', 298, 243, { ...si, k: 0.94, face: -1, nod: 0.12 + f(2), lean: 0.08 + 0.16 * le }); 
      X.jesus(262, 251, now, { h: 66, lean: -0.1 * p.ask });
      person('teacher1', 206, 259, { ...si, nod: 0.14 + f(3), lean: 0.06 + 0.12 * le, h1: [24, -26] }); person('teacher4', 326, 257, { ...si, face: -1, nod: 0.1 + f(4), lean: 0.08 + 0.22 * le, h1: [30, -40 + Math.sin(now * 1.8) * 2] }); A.scroll(352, 254, 0.8, 1, 0.1); person('teacher1', 372, 254, { ...si, face: -1, nod: 0.12 + f(5), lean: 0.06 + 0.2 * le, h1: [16, -54] });
      const c = p.come, x = (a, b) => lerp(a, b, c), w = c > 0.02 && c < 0.58 ? now * 5 : null; person('josephn', x(-60, 110), 249, { step: w, nod: 0.06, h1: [14, -50] }); person('mary', x(-16, 156), 250, { step: w, nod: 0.1, lean: 0.1 * p.ask, h1: p.ask > 0.3 ? [36, -56 + Math.sin(now * 3) * 2] : [15, -62], h2: p.ask > 0.3 ? [30, -48] : [12, -56], rim: 0.3 * c, rimC: LIGHT.rim });
    });
  };
  const nazYard = (v, now, t) => { sky(t, v, now, { sun: t === 'day' ? [330, 30, 16] : [330, 130, 19], hills: ['#94ad86', '#7c9a6c'].map((c) => tone(c, t)) }); lens(v, 0.6, () => { ridge(206, 34, tone('#a5a873', t), 0.012, 2); for (const [x, y, k] of [[-120, 200, 0.6], [150, 182, 0.6], [330, 188, 0.62], [386, 194, 0.55], [520, 200, 0.6]]) house(x, y, k, 0, tone('#d8bd92', t), tone('#b99b70', t)); }); lens(v, 1, () => { flat(222, tone('#c2ad74', t)); box(24, 104, 116, 136, tone('#d8bd92', t)); box(16, 96, 132, 11, tone('#b99b70', t), 2); box(60, 154, 42, 84, tone('#4f382e', t), 3); flat(240, tone('#cbb37c', t)); tree(372, 246, 1, tone('#7f9468', t), tone('#687d54', t)); jar(40, 246, 1.05, tone('#c2713f', t)); }); };
  const grow = ({ now, p }) => { const v = cam(p, now), big = p.h > 80; nazYard(v, now, big ? 'dusk' : 'day'); lens(v, 1, () => { box(212, 212, 118, 8, '#a87c50', 2); for (const x of [222, 312]) { limb([[x, 218], [x - 7, 250]], '#7d5a3c', 5); limb([[x + 4, 218], [x + 11, 250]], '#6b4a32', 5); } const q = Math.sin(now * 2.6); box(226, 203, 118, 9, '#d9b27a', 1); person('josephn', 270, 246, { face: -1, lean: 0.22, nod: 0.24, h1: [28 + q * 8, -44], h2: [22 + q * 8, -44] }); box(270 - 36 - q * 8, 196, 19, 8, '#8a5a34', 2); box(212, 212, 118, 8, '#a87c50', 2); for (let n = 0; n < 12; n++) oval(214 + RN[n] * 110, 252 + RN[n + 9] * 8, 5, 1.8, '#e6c896'); X.jesus(188, 251, now, { h: p.h, to: [230, 206], grip: big ? 1 : 0.0 }); person('mary', 118, 248, { nod: 0.14, h1: [14, -54], rim: 0.25, rimC: LIGHT.rim }); if (big) { person('man2', 420, 250, { face: -1, h1: [26, -78], nod: 0.04 }); } }); };

  return {
    /** 罗马：皇帝坐着，书记在写 */
    rome({ now, p }) { const v = cam(p, now); A.audience(v, now, {}); lens(v, 1, () => { person('caesar', AUDIENCE.seat, AUDIENCE.dais, { face: -1, sit: 1, seat: AUDIENCE.sitH, h1: [34, -62 + Math.sin(now * 1.6) * 2], nod: 0.04 }); const q = Math.sin(now * 8); person('clerk', 206, 246, { nod: 0.28, h1: [28 + q * 1.4, -58], h2: [22, -46] }); poly([[219, 192], [246, 186], [248, 222], [222, 226]], '#f3e6c4'); for (let n = 0; n < 4; n++) limb([[224, 197 + n * 6], [242, 193 + n * 6]], 'rgba(100,70,50,.45)', 1); limb([[234 + q * 1.4, 188], [240 + q, 172]], '#4a3428', 2); person('clerk', 126, 246, { nod: 0.1, h1: [24, -50] }); for (let n = 0; n < 3; n++) A.scroll(152, 200 - n * 7, 0.6, 0); }); },
    rider({ now, p }) {
      const v = cam(p, now); walkway(now, 80, 'day', v, [330, 26, 17]); lens(v, 1, () => { const b = Math.abs(Math.sin(now * 6)) * 4; put(196, 250 - b, 1, () => { const q = Math.sin(now * 12); for (const [u, w] of [[-25, q], [-17, -q], [20, -q], [27, q]]) limb([[u, -34], [u + w * 9, -17], [u + w * 17, -2 - Math.max(0, w) * 7]], w === q ? '#6a4430' : '#855a3c', 6.4); limb([[-31, -44], [-46, -40], [-56, -32 + q * 3]], '#4a2e22', 6); oval(0, -42, 34, 14, '#855a3c'); poly([[14, -52], [36, -78], [47, -72], [34, -36]], '#855a3c'); limb([[40, -74], [57, -62]], '#855a3c', 12); poly([[12, -53], [30, -82], [36, -82], [26, -56]], '#4a2e22'); box(-14, -58, 26, 9, '#a83f3a', 2); poly([[-8, -84], [-22, -80], [-52, -66 + q * 4], [-46, -52 + q * 3], [-14, -58]], '#a83f3a'); person('horseman', 0, -26, { sit: 1, seat: 30, lean: 0.18, h1: [30, -44], h2: [22, -62] }); put(25, -92, 1, () => { box(-14, -5, 28, 10, '#f3e6c4', 2); box(-3, -5, 6, 10, '#a83f3a'); }, -0.3); }); dust(260, now * 3, 0.22, '250,226,180'); });
    },
    /** 命令到了约瑟门口 */
    order({ now, p }) { const v = cam(p, now); nazYard(v, now, 'day'); lens(v, 1, () => { const r = p.read; person('mary', 112, 246, { nod: 0.1, h1: [16, -46], h2: [12, -40] }); person('josephn', 176, 249, { nod: 0.06 + 0.1 * r, h1: [12, -50] }); limb([[150, 160], [141, 240]], '#a87c50', 6); limb([[158, 166], [150, 240]], '#8a6240', 5); person('horseman', 258, 249, { face: -1, h1: [28, -62], h2: [22, -56] }); A.scroll(228, 192, 0.8, lerp(0.2, 1, r), 0.05); person('boy', 316, 246, { k: 0.6, face: -1, nod: -0.1 }); person('man2', 350, 247, { face: -1, k: 0.97, h1: [14, -56] }); }); },
    /** 往南走：约瑟牵驴，马利亚扶着驴走 */
    road({ now, p }) { const v = cam(p, now); walkway(now, 15, 'dusk', v, [84, 130, 18], ['#b59a86', '#9a7f70']); lens(v, 1, () => { person('josephn', 288, 250, { step: now * 3.6, nod: 0.08, h1: [20, -50], h2: [-24, -48] }); limb([[309, 176], [309, 252]], '#8a5a34', 3); limb([[266, 202], [240, 205]], '#8a6a44', 1.6); donkey(204, 249, 1.05, now * 0.62, { load: 1, go: 1 }); person('mary', 146, 252, { step: now * 3.4, lean: 0.03, nod: 0.18, h1: [36, -58], h2: [9, -46] }); oval(154, 202, 8.6, 10, FOLK.mary.cloth); dust(260, now, 0.12, '255,224,180'); }); },
    /** 伯利恒的晚上，敲门 */
    knock({ now, p }) {
      const v = cam(p, now), o = p.on, n = p.no; lane(v, now, 'dusk', 0.9);
      lens(v, 1, () => { box(60, 84, 110, 150, tone('#d8bd92', 'dusk')); box(52, 76, 126, 11, tone('#b08a62', 'dusk'), 2); doorway(112, 236, 'dusk', 0, 0); box(230, 70, 220, 166, tone('#dcc39a', 'dusk')); box(222, 62, 236, 12, tone('#b08a62', 'dusk'), 2); doorway(300, 236, 'dusk', n, 1); for (const x of [252, 350, 392]) { box(x - 10, 100, 20, 24, '#ffcb78', 2); glow(x, 112, 34, 0.4); }
        for (const [w, x, f, k] of [['man', 4, 1, 0.95], ['woman2', 32, -1, 0.94], ['elder', 398, -1, 0.95], ['man2', 432, -1, 0.95], ['woman', 470, -1, 0.95]]) person(w, x, 242, { k, face: f, nod: 0.08 });
        const x = lerp(140, 262, o), wk = o > 0.02 && o < 0.98, kn = Math.abs(Math.sin(now * 7)) * 3; donkey(x - 92, 252, 0.96, now, { load: 1, go: wk }); person('mary', x - 40, 252, { step: wk ? now * 4 : null, nod: 0.24, h1: [15, -44], h2: [10, -40] }); oval(x - 32, 202, 8.6, 10, FOLK.mary.cloth); person('josephn', x, 251, { step: wk ? now * 4.6 : null, face: 1, nod: 0.05, h1: wk ? undefined : n > 0.4 ? [26, -50] : [22 + kn, -72] }); if (n > 0.3) person('innman', 306, 240, { face: -1, k: 0.92, h1: [30, -62 + Math.sin(now * 5) * 4], nod: 0.06 + 0.07 * Math.sin(now * 5) }); });
    },
    get knockNo() { return this.knock; }, stable, get stableBorn() { return this.stable; }, get visit() { return this.stable; }, get visitLate() { return this.stable; },
    /** 夜里的伯利恒：隔壁的人睡着了，只有一个小门口亮着 */
    quiet({ now, p }) { const v = cam(p, now); lane(v, now, 'night', 0); lens(v, 1, () => { const d = dig('night'); box(20, 96, 170, 140, d('#d8bd92')); box(12, 88, 186, 11, d('#b08a62'), 2); g.save(); g.beginPath(); g.rect(42, 138, 126, 74); g.clip(); box(42, 138, 126, 74, '#2a2a50'); box(42, 200, 126, 14, d('#8a5d43')); X.lying('man2', 104, 202, {}); poly([[72, 202], [84, 186], [140, 187], [158, 202]], d('#a8604a')); g.restore(); g.strokeStyle = d('#8a5d3f'); g.lineWidth = 5; g.strokeRect(42, 138, 126, 74); box(226, 128, 150, 108, d('#b8a07c')); for (let n = 0; n < 9; n++) poly([[220 + n * 18, 128], [232 + n * 18, 112 - (n % 2) * 4], [246 + n * 18, 128]], d('#c9a85c')); box(272, 168, 52, 68, '#ffd28a', 2); glow(298, 204, 110, 0.75, '255,220,150'); poly([[272, 236], [324, 236], [352, 270], [252, 270]], 'rgba(255,214,140,.35)'); X.manger(298, 236, 0.62, now, { light: 1 }); }); },
    field, get fieldLit() { return this.field; }, get fieldAfter() { return this.field; },
    /** 他天天添草的食槽 */
    troughs({ now, p }) { const v = cam(p, now); sky('dawn', v, now, { sun: [330, 128, 18], hills: ['#9a8a84', '#84766c'] }); lens(v, 1, () => { flat(222, '#a89a62'); for (const x of [-60, 60, 380]) S.sheep(x, 246, 1, now, '#f2ead9', 1, 1); X.manger(222, 252, 1.15, now, { light: 0 }); S.sheep(286, 250, 1.1, now, '#f2ead9', -1, 0.3); S.sheep(320, 242, 1, now + 2, '#efe3cb', -1, 0.3); const q = 0.5 + 0.5 * Math.sin(now * 1.8); person('shepboy', 168, 253, { k: 0.82, lean: 0.12 + 0.12 * q, nod: 0.18, h1: [36, -62 + 10 * q], h2: [32, -56 + 10 * q] }); hayAt(200, 200 + 8 * q, 1.2); }); },
    /** 跑下山坡：跑掉一只鞋 */
    run({ now, p }) { const v = cam(p, now); sky('night', v, now, { sun: [70, 26, 12], hills: ['#2c3160', '#262a58'] }); lens(v, 0.4, () => { for (const [x, y, k] of [[250, 190, 0.4], [280, 184, 0.44], [312, 182, 0.4], [342, 186, 0.42], [372, 192, 0.38]]) house(x, y, k, 0.8, '#6a6284', '#544e70'); }); lens(v, 1, () => { poly([[-1600, -80], [-200, 150], [200, 236], [520, 272], [1900, 300], [1900, 1200], [-1600, 1200]], '#34445a'); for (let n = 0; n < 40; n++) { const x = wrapN(n * 34 - now * 130, 1360) - 480, y = x < 200 ? lerp(150, 236, (x + 200) / 400) : lerp(236, 272, (x - 200) / 320); limb([[x, y + 14 + (n % 4) * 13], [x - 5, y + 7 + (n % 4) * 13]], '#4d6070', 2); } const gy = (x) => (x < 200 ? lerp(150, 236, (x + 200) / 400) : lerp(236, 272, (x - 200) / 320)) + 9; for (const [w, x, k, n] of [['shep1', 284, 1, 0], ['shep2', 226, 0.98, 2], ['shepboy', 160, 0.82, 4]]) person(w, x, gy(x), { k, step: now * 11 + n, lean: 0.26, nod: -0.12, h1: [30, -62 + Math.sin(now * 11 + n) * 8], h2: [-14, -58 - Math.sin(now * 11 + n) * 8] }); const s = wrapN(now * 0.28, 1); put(150 - s * 130, gy(150 - s * 130) - 26 * Math.sin(Math.PI * Math.min(1, s * 2.4)) * (s < 0.42 ? 1 : 0) - 2, 1, () => { limb([[-7, 0], [7, 0]], '#c98a4a', 4); limb([[-2, -1], [2, -6], [6, -1]], '#e0b070', 1.8); }, s < 0.42 ? s * 9 : 0); }); },
    /** 伯利恒的小巷：一扇门口漏出灯光 */
    lane({ now, p }) { const v = cam(p, now), u = p.near; lane(v, now, 'night', 0.1); lens(v, 1, () => { const d = dig('night'); box(-40, 100, 150, 136, d('#d8bd92')); box(-48, 92, 166, 11, d('#b08a62'), 2); doorway(50, 236, 'night', 0, 0); X.manger(144, 240, 0.8, now, { light: 0 }); box(250, 116, 170, 120, d('#c4a67a')); for (let n = 0; n < 10; n++) poly([[244 + n * 18, 116], [256 + n * 18, 100 - (n % 2) * 4], [270 + n * 18, 116]], d('#c9a85c')); doorway(320, 238, 'night', 1, 1); poly([[300, 238], [342, 238], [320, 276], [240, 276]], 'rgba(255,214,140,.32)'); const w = u < 0.98 ? now * 6 : null; person('shep2', lerp(60, 176, u), 252, { step: w, nod: 0.05 }); person('shep1', lerp(100, 212, u), 253, { step: w, h1: [32, -68], nod: 0.02 }); person('shepboy', lerp(140, 262, u), 255, { k: 0.82, step: w, nod: 0.02, lean: 0.12, h1: [26, -56], rim: 0.4 * u, rimC: LIGHT.rim }); }); },
    /** 逢人就讲 */
    tell({ now, p }) { const v = cam(p, now); lane(v, now, 'night', 0.9); lens(v, 1, () => { torchlit(96, 200, now); limb([[96, 200], [96, 250]], '#6b4a32', 4); glow(200, 180, 190, 0.35); const q = Math.sin(now * 3); person('woman2', 62, 246, { nod: 0.05, h1: [13, -78] }); person('elder', 122, 249, { nod: 0.06 }); person('shep1', 176, 252, { face: -1, h1: [30, -74 + q * 6], h2: [22, -54 - q * 4] }); person('shepboy', 222, 254, { k: 0.82, h1: [30, -96 + q * 4], nod: -0.12 }); person('shep2', 262, 250, { h1: [30, -66 - q * 5] }); person('woman', 314, 249, { face: -1, h1: [14, -72], nod: 0.05 }); person('man2', 350, 247, { face: -1, nod: 0.08 }); person('girl', 288, 256, { k: 0.58, face: -1, nod: -0.2 }); }); },
    /** 天快亮，往回走，羊等着 */
    back({ now, p }) { const v = cam(p, now); sky('dawn', v, now, { sun: [332, 132, 22], hills: ['#8c7a90', '#6f6480'] }); lens(v, 1, () => { flat(222, '#8a8f62'); for (let n = 0; n < 40; n++) limb([[-420 + n * 31, 234 + (n % 6) * 11], [-418 + n * 31, 228 + (n % 6) * 11]], '#a8ab72', 1.6); for (const [x, y, k, f] of FLOCK) if (x > 230 || x < -30) S.sheep(x < 0 ? x + 380 : x, y, k, now, '#f6e6d2', -1, 0); const s = (n) => now * 5 + n; person('shep2', 84, 250, { step: s(0), h1: [14, -106], h2: [-12, -96] }); person('shep1', 134, 252, { step: s(1.6), h1: [22, -104 + Math.sin(now * 2) * 3], h2: [-20, -92], nod: -0.2 }); person('shepboy', 184, 253, { k: 0.82, step: s(3), h1: [22, -110 + Math.sin(now * 3) * 4], h2: [-18, -100], nod: -0.24 }); }); },
    /** 第八天起名字 */
    named({ now, p }) { const v = cam(p, now); room(v, now, { door: 330, wins: [140], t: 'day' }); lens(v, 1, () => { bench(206, 246, 66, 26, 'day'); jar(52, 238, 1.1); X.babe(224, 197, now, { k: 0.95 }); person('mary', 204, 243, { sit: 1, seat: 27, nod: 0.24, h1: [26, -38], h2: [22, -34], rim: 0.4, rimC: LIGHT.rim }); holding(204, 243, 1, now, 42, 1); limb([[217, 207], [230, 210]], FOLK.mary.cloth, 6); oval(232, 210, 3.8, 3.8, FOLK.mary.skin); person('josephn', 158, 246, { nod: 0.2, h1: [30, -62] }); person('elder', 270, 247, { face: -1, nod: 0.24, h1: [28, -52], h2: [22, -46] }); person('woman', 104, 245, { nod: 0.12, k: 0.96, h1: [14, -56] }); }); },
    temple: templeSet, get templeHeld() { return this.temple; }, get templeBack() { return this.temple; }, get anna() { return this.temple; }, get sword() { return this.temple; },
    /** 亚拿一直在那里：白天、夜里，人来人往 */
    pray({ now, p }) { const u = (Math.sin(now * 0.9 - 1.2) + 1) / 2, v = cam(p, now); X.court(v, now, { time: u > 0.5 ? 'night' : 'day', crowd: 0 }); lens(v, 1, () => { const nt = u > 0.5; if (!nt) for (let n = 0; n < 5; n++) { const x = wrapN(now * (22 + n * 5) * (n % 2 ? 1 : -1) + n * 170, 760) - 180; person(['man', 'woman2', 'elder', 'woman', 'man2'][n], x, 233 - (n % 2) * 3, { k: 0.78, face: n % 2 ? 1 : -1, step: now * 6 + n }); } else { oil(246, 252, 1.2, now); glow(206, 210, 120, 0.5); } person('anna', 196, 253, { sit: 1, seat: 22, legs: 'cross', nod: 0.12, lean: 0.06, h1: [20, -62], h2: [17, -57] }); if (Math.abs(u - 0.5) < 0.12) box(-1600, -900, 3600, 2400, `rgba(26,24,60,${0.75 * (1 - Math.abs(u - 0.5) / 0.12)})`); if (Math.abs(u - 0.5) < 0.12) person('anna', 196, 253, { sit: 1, seat: 22, legs: 'cross', nod: 0.12, lean: 0.06, h1: [20, -62], h2: [17, -57] }); }); },
    /** 亚拿去告诉每一个还在盼望的人 */
    spread({ now, p }) { const v = cam(p, now); X.court(v, now, { time: 'day', crowd: 16 }); lens(v, 1, () => { const q = Math.sin(now * 2.6); person('man2', 84, 248, { nod: 0.05 }); person('woman', 128, 250, { h1: [14, -72], nod: 0.04 }); person('anna', 184, 252, { face: -1, lean: 0.14, h1: [32, -66 + q * 5], h2: [24, -52 - q * 3] }); person('elder', 252, 250, { face: -1, nod: 0.06, h1: [16, -60] }); person('man', 296, 248, { face: -1 }); person('woman2', 336, 247, { face: -1, step: now * 4.6, h1: [18, -56] }); }); },
    grow, get growLate() { return this.grow; },
    /** 十二岁那年，一家人上耶路撒冷 */
    goup({ now, p }) { const v = cam(p, now); walkway(now, 17, 'day', v, [80, 30, 17]); lens(v, 0.3, () => { const s = 0.36; A.block(330, 186, 40, 16, { c: '#d6bf97' }); A.block(420, 186, 40, 18, { c: '#d6bf97' }); X.A.holy(396, 176, s); }); lens(v, 1, () => { person('man2', 366, 247, { step: now * 4.6, k: 0.97 }); person('woman', 326, 246, { step: now * 4.6 + 2, k: 0.97, h1: [14, -96] }); bundle(334, 142); person('josephn', 264, 250, { step: now * 4.4 + 1, h1: [22, -52] }); limb([[286, 178], [286, 252]], '#8a5a34', 3); X.jesus(212, 252, now, { h: 80, lean: 0.14 }); person('mary', 162, 251, { step: now * 4.4, h1: [20, -58], rim: 0.3, rimC: LIGHT.rim }); donkey(80, 250, 0.96, now * 0.8, { load: 1, go: 1 }); person('boy', 20, 251, { k: 0.66, step: now * 7 }); }); },
    /** 往回走的一大队：没有那团光 */
    company({ now, p }) { const v = cam(p, now); walkway(now, 16, 'noon', v, [320, 28, 17]); lens(v, 0.8, () => { for (let n = 0; n < 7; n++) A.little(-80 + n * 92 + (n % 2) * 22, 232 + Math.abs(Math.sin(now * 4 + n)) * -1.4, 1.5, ['#c9b48a', '#8a9a8f', '#a86a7a', '#5a8a94'][n % 4], { wrap: n % 2 ? '#e6dcc4' : null }); }); lens(v, 1, () => { const s = (n) => now * 4.6 + n; person('boy', 356, 249, { k: 0.66, step: s(1) * 1.5 }); person('girl', 392, 250, { k: 0.6, step: s(2) * 1.5 }); person('boy', 326, 252, { k: 0.72, step: s(3) * 1.4 }); person('mary', 268, 251, { step: s(0), nod: -0.04, h1: [26, -58] }); person('woman2', 228, 249, { step: s(2) }); donkey(166, 250, 0.96, now * 0.8, { load: 1, go: 1 }); person('josephn', 86, 251, { step: s(1.2), h1: [28, -62 + Math.sin(now * 3) * 4] }); person('man', 126, 249, { face: 1, step: s(2.6), nod: 0.1 }); person('elder', 44, 249, { step: s(0.6), h1: [22, -54] }); dust(260, now, 0.16, '250,230,190'); }); },
    /** 晚上的营火：她一堆一堆地问 */
    camp({ now, p }) {
      const v = cam(p, now), a = p.ask; sky('night', v, now, { sun: [330, 24, 12], hills: ['#2c3160', '#232650'] });
      lens(v, 0.8, () => { flat(218, '#33365a'); S.tent(-60, 226, 0.8, 0.4); S.tent(440, 226, 0.8, 0.4); S.tent(170, 220, 0.6, 0.3); }); lens(v, 1, () => { flat(230, '#3b3a5c'); const si = { sit: 1, seat: 12, legs: 'cross' }; S.blaze(52, 252, 24, 24, now); person('man', 14, 254, { ...si }); person('woman', 92, 254, { ...si, face: -1 }); S.blaze(292, 250, 26, 26, now + 2); person('elder', 248, 254, { ...si, face: a > 0.3 ? -1 : 1, nod: a > 0.3 ? 0.08 + 0.1 * Math.sin(now * 4) : 0.1 }); person('girl', 330, 256, { ...si, k: 0.62, face: -1 }); person('woman2', 354, 253, { ...si, face: -1, nod: 0.1 }); S.blaze(470, 246, 22, 22, now + 4); person('man2', 512, 250, { ...si, face: -1 });
        const x = lerp(130, 206, a), mv = a > 0.02 && a < 0.97; person('josephn', x - 48, 247, { step: mv ? now * 6 : null, face: mv || Math.sin(now * 0.9) > 0 ? 1 : -1, h1: [22, -80] }); person('mary', x, 250, { step: mv ? now * 6 : null, lean: 0.14 * a, h1: [32, -62 + Math.sin(now * 3) * 3], h2: [24, -50] }); });
    },
    /** 别人往北，他们两个往南 */
    turn({ now, p }) { const v = cam(p, now); walkway(0, 0, 'dawn', v, [330, 128, 19]); lens(v, 1, () => { for (const [w, x, n] of [['man', 0, 0], ['woman2', 60, 1], ['elder', 150, 2], ['man2', 220, 3], ['woman', 300, 4]]) person(w, wrapN(x * 1.7 + now * 16, 560) - 60, 235, { k: 0.76, step: now * 4.6 + n }); const u = p.go; person('josephn', lerp(250, 118, u), 254, { face: -1, step: now * 6.4, lean: 0.1, h1: [22, -56] }); person('mary', lerp(296, 168, u), 255, { face: -1, step: now * 6.4 + 1, lean: 0.12, h1: [22, -62], h2: [-10, -48] }); }); },
    search({ now, p }) { const v = cam(p, now); A.street(v, now, { time: 'day' }); lens(v, 1, () => { const u = p.x, lf = Math.sin(now * 1.1) > 0 ? 1 : -1, mv = u > 0.02 && u < 0.98; person('woman', 34, 242, { k: 0.95, step: now * 4 }); person('man2', 300 - wrapN(now * 5, 24), 240, { k: 0.95, face: -1, step: now * 4 }); person('elder', 226, 246, { face: -1, nod: 0.1 * Math.sin(now * 4), h1: [26, -58] }); person('josephn', lerp(40, 100, u), 250, { face: mv ? 1 : -lf, step: mv ? now * 6 : null, h1: [22, -88] }); person('mary', lerp(96, 178, u), 251, { step: mv ? now * 6 : null, lean: 0.08, h1: [32, -60 + Math.sin(now * 3) * 3], h2: [24, -50] }); }); },
    teach, get teachIn() { return this.teach; },
    homego({ now, p }) { const v = cam(p, now); walkway(now, 15, 'dusk', v, [84, 132, 19]); lens(v, 1, () => { person('josephn', 278, 250, { step: now * 4, h1: [22, -52] }); limb([[300, 178], [300, 252]], '#8a5a34', 3); X.jesus(206, 252, now, { h: 80, lean: 0.12, to: [162, 206], grip: 1 }); person('mary', 136, 251, { step: now * 4 + 1, nod: 0.12, h1: [26, -46], rim: 0.4, rimC: LIGHT.rim }); }); },
    /** 她存在心里的：三个小画面一个个亮起来 */
    keep({ now, p }) {
      const v = cam(p, now); room(v, now, { t: 'night', lit: 0.5, c: '#8f7058' });
      lens(v, 1, () => { bench(200, 246, 60, 26, 'night'); oil(146, 250, 1.2, now); person('mary', 198, 243, { sit: 1, seat: 27, nod: 0.2, h1: [13, -46], h2: [16, -40] });
        const pic = (x, y, w, h, a, c, f) => fade(a, () => { glow(x, y, w * 1.5, 0.5, '255,220,150'); g.save(); g.beginPath(); g.ellipse(x, y, w, h, 0, 0, 6.2832); g.clip(); box(x - w, y - h, w * 2, h * 2, c); f(); g.restore(); g.beginPath(); g.ellipse(x, y, w, h, 0, 0, 6.2832); g.strokeStyle = 'rgba(255,226,170,.7)'; g.lineWidth = 2; g.stroke(); });
        pic(88, 112, 52, 38, ramp(p.a, 0, 0.35), '#5a4038', () => { X.manger(88, 142, 0.95, now, { light: 1 }); }); pic(204, 76, 56, 40, ramp(p.a, 0.3, 0.65), '#1f2a5a', () => { box(140, 100, 130, 40, '#33455c'); person('shep1', 220, 112, { k: 0.56, step: now * 10, lean: 0.24, h1: [30, -62] }); person('shep2', 190, 112, { k: 0.56, step: now * 10 + 2, lean: 0.24, h1: [30, -58] }); person('shepboy', 164, 112, { k: 0.46, step: now * 10 + 4, lean: 0.24, h1: [30, -62] }); }); pic(320, 112, 52, 38, ramp(p.a, 0.6, 1), '#e0cda4', () => { box(260, 134, 120, 40, '#c9ae84'); for (const x of [282, 358]) A.pillar(x, 138, 70, 9, '#f1e6cc'); X.jesus(320, 140, now, { h: 34 }); person('teacher1', 297, 143, { k: 0.42, sit: 1, seat: 13, legs: 'cross', nod: 0.1 }); person('teacher3', 344, 143, { k: 0.42, face: -1, sit: 1, seat: 13, legs: 'cross', nod: 0.1 }); }); });
    },
    /** 荒野里，约翰开口了 */
    wild({ now, p }) { const v = cam(p, now), u = p.up; X.desert(v, now, { time: 'dusk', wind: 1 }); lens(v, 1, () => { rock(214, 254, 1.9, '#a88464', '#876650'); person('baptist', 212, lerp(246, 222, u), { sit: 1 - u, seat: 31, nod: -0.08 * u, h1: [lerp(28, 30, u), lerp(-46, -104, u) + Math.sin(now * 2.4) * 3 * u], h2: [-12, -48] }); limb([[199, 150], [199, 246]], '#8a5a34', 3); for (const [w, x, f, n] of [['man2', 92, 1, 0], ['woman', 56, 1, 1], ['elder', 336, -1, 2], ['man', 372, -1, 3]]) person(w, x + f * lerp(-46, 0, u), 252, { face: f, k: 0.94, step: u < 0.98 ? now * 4.6 + n : null, nod: -0.06 }); }); },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
