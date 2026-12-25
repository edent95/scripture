// 《撒母耳记下》第 11 章，「讲成故事」的写法：大卫想把一件事遮住；拦着他的，是一个不肯回家睡觉的军人；最后那个人自己带着要他死的信上了路。
// 洗澡不画：只画屋顶上大卫的背影和远处一扇亮着的窗。拔示巴只画走在两盏灯中间、在家门口、哀哭；乌利亚的死只画倒在地上的盾和矛。
// 布景用 david-stage.js（宝座厅、平顶、王宫门口、卧房；拉巴是同一座城门换了颜色）。镜头：p 里的 cx、cy、z。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';
import { DAVID_FOLK, HALL, ROOF, davidStage } from './david-stage.js';

const MORE = {}, S_LOOK = { ...FOLK, ...DAVID_FOLK };
const COURT = { cx: 200, cy: 150, z: 1, x: 200, talk: 0, h: 0, nod: 0, vow: 0 };
const FRONT = { cx: 210, cy: 150, z: 1, x: 210, open: 0, gx: 210 };
const TENT = { cx: 210, cy: 150, z: 1, open: 0, x: 330, talk: 0 };
const START = {
  out: { cx: 200, cy: 150, z: 0.8, x: 214 }, siege: { cx: 200, cy: 140, z: 0.75 },
  stay: { cx: 200, cy: 140, z: 0.85 }, still: { cx: 210, cy: 150, z: 0.9, x: 40 },
  roof: { cx: 160, cy: 150, z: 1, x: 100 }, roofB: { cx: 200, cy: 150, z: 1, lit: 0, more: 0 }, roofN: { cx: 200, cy: 150, z: 1.2, lit: 1, more: 0 },
  hallAsk: { ...COURT, x: 280 }, hallName: { ...COURT, x: 120 }, camp: { cx: 200, cy: 150, z: 0.85 }, door: { cx: 230, cy: 150, z: 0.9, x: 40, knock: 0 },
  taken: { ...FRONT, x: 20, z: 1 }, alone: { cx: 230, cy: 150, z: 1 }, hallMaid: { ...COURT, x: -40 }, hallAlone: { ...COURT, cx: 300, z: 1.8 }, hallAlone2: { ...COURT, z: 1.2 },
  ride: { cx: 160, cy: 150, z: 0.9 }, hall1: { ...COURT, x: -30 }, gift: { ...FRONT, x: 212, gx: 206, open: 1 }, slope: { ...FRONT, cx: 330, x: 300 }, bed1: { ...FRONT, cx: 330, z: 1 },
  hallTell: { ...COURT, x: 150 }, hall2: { ...COURT, x: 60 }, ark: { cx: 200, cy: 150, z: 0.9 }, home: { cx: 200, cy: 150, z: 1 }, hall3: { ...COURT, x: 210 },
  feast: { cx: 210, cy: 150, z: 1, drink: 0 }, drunk: { ...FRONT, x: 200, open: 1 }, bed2: { ...FRONT, cx: 330, z: 1.5 },
  letter: { cx: 130, cy: 160, z: 1.2, w: 0, roll: 0 }, hand: { cx: 200, cy: 150, z: 1.1, x: 330, give: 0 }, walk: { cx: 160, cy: 150, z: 1, tuck: 0 },
  tent: TENT, page: { cx: 200, cy: 138, z: 1 }, tentB: { ...TENT, open: 1 }, wall: { cx: 180, cy: 140, z: 0.9, x: -60, rush: 0 }, rush: { cx: 170, cy: 150, z: 0.8, rush: 0 }, after: { cx: 100, cy: 200, z: 2 },
  tentN: TENT, tower: { cx: 200, cy: 120, z: 0.9 }, tentC: { ...TENT, z: 1.6 }, hallNews: { ...COURT, x: -60 }, empty: { ...FRONT, cx: 330, z: 1 },
  grief: { cx: 200, cy: 150, z: 1 }, again: { cx: 230, cy: 150, z: 0.9, x: 40, knock: 0 }, enter: { ...FRONT, x: 30, open: 1 }, cradle: { cx: 200, cy: 150, z: 1 }, night: { cx: 210, cy: 140, z: 1 },
};
export const BEATS = chain(START, [
  ['诸王出去的时候', 'out', 7, { cx: 130, cy: 156, z: 1.05, x: 90 }],
  ['围住了拉巴', 'siege', 7, { cx: 215, cy: 140, z: 0.95 }],
  ['大卫却留在耶路撒冷', 'stay', 6, { cx: 200, cy: 158, z: 1.35 }],
  ['城里一下子空了许多', 'still', 6, { cx: 220, cy: 150, z: 0.75, x: 110 }],
  ['有一天傍晚', 'roof', 8, { cx: 220, cy: 154, z: 1.25, x: 262 }],
  ['看见一个女子在洗澡', 'roofB', 8, { cx: 216, cy: 158, z: 1.75, lit: 1 }],
  ['天慢慢黑了', 'roofN', 7, { cx: 215, cy: 140, z: 0.85, more: 1 }],
  ['大卫派人去打听', 'hallAsk', 6, { cx: 230, cy: 150, z: 1.15, x: -30, h: 1 }],
  ['这不是以连的女儿', 'hallName', 7, { cx: 230, cy: 158, z: 1.4, x: 214, talk: 1 }],
  ['大卫认得这个名字', 'camp', 8, { cx: 158, cy: 200, z: 2 }],
  ['几个人提着灯下了台阶', 'door', 7, { cx: 236, cy: 156, z: 1.25, x: 196, knock: 1 }],
  ['她来到王宫', 'taken', 7, { cx: 190, cy: 154, z: 1.15, x: 158, open: 1 }],
  ['她说过什么，愿不愿意', 'alone', 8, { cx: 262, cy: 160, z: 1.7 }],
  ['她托人给大卫带来一句话', 'hallMaid', 7, { cx: 226, cy: 156, z: 1.35, x: 196, talk: 1 }],
  ['大卫坐在灯下', 'hallAlone', 7, { cx: 310, cy: 146, z: 2.0, nod: 0.3 }],
  ['一匹快马往河东去了', 'ride', 7, { cx: 190, cy: 156, z: 1.2 }],
  ['乌利亚走了远路', 'hall1', 6, { cx: 200, cy: 152, z: 1.1, x: 206 }],
  ['等着把另一句话说出来', 'hall1', 5, { cx: 304, cy: 146, z: 2.2, talk: 0, nod: 0.14 }],
  ['洗洗你的脚', 'hall1', 7, { cx: 262, cy: 156, z: 1.45, h: 1, nod: 0 }],
  ['王的一份礼物跟在他后面', 'gift', 7, { cx: 262, cy: 160, z: 1.2, x: 330, gx: 246 }],
  ['他的家就在坡下', 'slope', 7, { cx: 450, cy: 164, z: 1.0, x: 336 }],
  ['他在宫门口躺了下来', 'bed1', 8, { cx: 330, cy: 200, z: 2.0 }],
  ['有人来告诉大卫', 'hallTell', 6, { cx: 236, cy: 156, z: 1.35, x: 214, talk: 1 }],
  ['为什么不回你的家去', 'hall2', 7, { cx: 250, cy: 152, z: 1.25, x: 206, h: 1 }],
  ['乌利亚站得很直', 'ark', 8, { cx: 210, cy: 168, z: 1.5 }],
  ['他的弟兄们就睡在拉巴城外', 'ark', 7, { cx: 330, cy: 158, z: 0.95 }],
  ['去吃、去喝', 'home', 7, { cx: 206, cy: 172, z: 1.6 }],
  ['我指着你活着起誓', 'hall3', 7, { cx: 212, cy: 146, z: 2.0, vow: 1 }],
  ['明天我打发你走', 'hall3', 6, { cx: 240, cy: 150, z: 1.1, h: 0.8, nod: 0, vow: 0 }],
  ['酒倒了一杯，又倒一杯', 'feast', 8, { cx: 244, cy: 166, z: 1.55, drink: 1 }],
  ['扶着墙走出来', 'drunk', 7, { cx: 290, cy: 156, z: 1.35, x: 318, open: 0.6 }],
  ['他走到昨晚那块石板边上', 'bed2', 8, { cx: 352, cy: 186, z: 1.4 }],
  ['给约押写了一封信', 'letter', 7, { cx: 126, cy: 178, z: 1.9, w: 1 }],
  ['信写好，卷起来', 'letter', 6, { cx: 142, cy: 196, z: 3.0, w: 1, roll: 1 }],
  ['送信的人，是乌利亚', 'hand', 7, { cx: 206, cy: 160, z: 1.9, x: 238, give: 1 }],
  ['把信收进怀里', 'walk', 8, { cx: 190, cy: 154, z: 1.3, tuck: 1 }],
  ['约押接过信，拆开封口', 'tent', 6, { cx: 200, cy: 160, z: 1.6, open: 1 }],
  ['把乌利亚派到战事最猛烈的前面', 'page', 8, { cx: 200, cy: 140, z: 1.35 }],
  ['约押把信合上', 'tentB', 7, { cx: 262, cy: 156, z: 1.25, open: 0 }],
  ['城墙有一段', 'wall', 8, { cx: 90, cy: 150, z: 1.15, x: 44 }],
  ['城里的人冲了出来', 'rush', 7, { cx: 140, cy: 156, z: 1.1, rush: 1 }],
  ['倒下的人都有名字', 'after', 8, { cx: 130, cy: 170, z: 1.05 }],
  ['约押叫来一个使者', 'tentN', 6, { cx: 230, cy: 156, z: 1.4, x: 246, talk: 1 }],
  ['从前有个首领', 'tower', 8, { cx: 210, cy: 122, z: 1.02 }],
  ['约押把这一句交代得很清楚', 'tentC', 6, { cx: 220, cy: 156, z: 2.1, x: 246, talk: 1 }],
  ['一口气讲下去', 'hallNews', 7, { cx: 210, cy: 154, z: 1.15, x: 206, talk: 1 }],
  ['王的仆人里有几个死了', 'hallNews', 7, { cx: 214, cy: 168, z: 2.0, nod: 0.05 }],
  ['大卫没有发火', 'hallNews', 5, { cx: 310, cy: 146, z: 2.1, talk: 0 }],
  ['因为刀剑吞吃人', 'hallNews', 8, { cx: 252, cy: 152, z: 1.35, h: 1 }],
  ['有一块石板空着', 'empty', 7, { cx: 344, cy: 200, z: 2.0 }],
  ['为她的丈夫哀哭', 'grief', 8, { cx: 190, cy: 176, z: 1.7 }],
  ['大卫又派人去了', 'again', 7, { cx: 236, cy: 154, z: 1.1, x: 196, knock: 1 }],
  ['成了大卫的妻子', 'enter', 7, { cx: 190, cy: 146, z: 1.0, x: 166 }],
  ['王宫里添了一张摇床', 'cradle', 8, { cx: 190, cy: 166, z: 1.45 }],
  ['大卫所做的这件事', 'night', 9, { cx: 210, cy: 120, z: 0.68 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...DAVID_FOLK, ...MORE }), D = davidStage(S), { poly, limb, box, oval, glow, fade, put, lens, person, oil, cam, flat, sky, blaze, soldier } = S;
  const br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5, moving = (a, b) => Math.abs(a - b) > 2.5, mod = (x) => ((x % 1) + 1) % 1;
  /** 走到哪就朝哪；到了就照 o 站着 */
  const go = (who, x, tx, y, now, o = {}, pace = 6) => { const w = moving(x, tx); person(who, x, y, { breath: w ? 0 : br(now, x), ...o, face: w ? (tx > x ? 1 : -1) : o.face ?? 1, step: w ? now * pace : null }); };
  /** 王坐在宝座上：h 手抬多少，nod 低头 */
  const seated = (now, { h = 0, nod = 0, lean = 0.04, h2 } = {}) => person('davidking', HALL.seat, HALL.dais, { sit: 1, seat: HALL.sitH, face: -1, breath: br(now), nod, lean, h1: h > 0.02 ? [lerp(17, 34, h), lerp(-43, -66 - Math.sin(now * 2) * 2, h)] : null, h2 });
  /** 背对着我们的大卫，脚底 (x, y)。lean 1 时两手扶在矮墙上 */
  const back = (x, y, k, now, { lean = 1, t = (c) => c } = {}) => put(x, y, k, () => { const b = br(now), c = FOLK.davidking, C = t(c.cloth), E = t('#e8b95a');
    poly([[-12, -80 - b], [12, -80 - b], [13, -46], [18, -4], [-18, -4], [-13, -46]], C); limb([[-11, -78 - b], [11, -78 - b]], C, 8); for (const [a, w] of [[-6, -9], [1, 2], [7, 11]]) limb([[a, -42], [w, -7]], t(c.shade), 2.6); limb([[-17, -5], [17, -5]], E, 2.4);
    for (const e of [-1, 1]) { const q = [[e * 13, -77 - b], [e * lerp(17, 21, lean), -59], [e * lerp(15, 24, lean), lerp(-41, -47, lean)]]; limb(q, C, 9); oval(q[2][0], q[2][1], 4, 4, t(c.skin)); }
    limb([[-12, -48], [12, -48]], t(c.sash), 6); poly([[2, -46], [9, -46], [12, -22], [6, -22]], t(c.sash));
    limb([[0, -80 - b], [0, -92 - b]], t(c.skin), 8); oval(0, -97 - b, 10.6, 11.6, t(c.hair)); poly([[-11, -100 - b], [-12.6, -86 - b], [-9, -76 - b], [-4, -79 - b], [0, -74 - b], [4, -79 - b], [9, -76 - b], [12.6, -86 - b], [11, -100 - b]], t(c.hair)); for (const u of [-6, 0, 6]) { g.beginPath(); g.moveTo(u * 0.5, -104 - b); g.quadraticCurveTo(u * 1.3, -94 - b, u, -80 - b); g.strokeStyle = t('#643827'); g.lineWidth = 1; g.stroke(); } poly([[-10.6, -101 - b], [-10.2, -106 - b], [10.2, -106 - b], [10.6, -101 - b]], E); poly([[-4, -105 - b], [0, -112 - b], [4, -105 - b]], E); });
  /** 躺在地上的人，头在右（face -1 时在左）。(x, y) 是身子正中的地面；cover 盖着外衣 */
  const lie = (who, x, y, now, { k = 1, face = 1, cover, t = (c) => c } = {}) => put(x, y, k, () => { const c = S_LOOK[who], b = Math.sin(now * 1.1 + x) * 0.7; oval(0, 1, 60, 4, 'rgba(20,16,30,.25)');
    limb([[-52, -4], [-30, -7]], t(c.skin), 6); poly([[-42, -1], [-40, -12], [-8, -18 - b], [22, -18 - b], [29, -8], [26, -1]], t(c.cloth)); limb([[-40, -6], [-8, -10], [22, -11 - b]], t(c.cloth), 11); poly([[-42, -1], [-20, -6], [24, -5], [26, -1]], t(c.shade)); limb([[-4, -16 - b], [-2, -3]], t(c.sash), 5);
    limb([[22, -8], [38, -3], [54, -3]], t(c.top ?? c.cloth), 7); oval(56, -3, 4, 3.4, t(c.skin)); oval(38, -13, 11.4, 10.4, t(c.hair)); oval(41, -11, 8.6, 8.6, t(c.skin)); if (c.beard) poly([[36, -6], [48, -8], [47, 0], [38, 0]], t(c.beard === 1 ? '#efe9dd' : c.beard)); poly([[30, -15], [36, -24], [47, -20], [40, -15], [36, -8]], t(c.hair));
    if (cover) { poly([[-46, 0], [-44, -13], [-10, -21 - b], [20, -21 - b], [31, -10], [29, 0]], t(cover)); limb([[-43, -11], [-10, -19 - b], [19, -19 - b]], 'rgba(255,240,210,.16)', 2.4); } }, 0, face);
  /** 卷着的信，中点 (x, y)；seal 封没封 */
  const scroll = (x, y, k, rot = 0, seal = 1) => put(x, y, k, () => { limb([[-13, 0], [13, 0]], '#e9d6a8', 8); limb([[-13, -2.4], [13, -2.4]], '#fbf0cf', 1.6); oval(13.6, 0, 2.6, 4.2, '#c7ab74'); limb([[0, -4], [0, 4]], '#7a4a2c', 1.6); if (seal) oval(0, 0.6, 3.4, 3.4, '#a83a34'); }, rot);
  /** 展开的信：只有看不出是什么的细横线。n 写了几行 */
  const sheet = (x, y, k, n = 7, rot = 0) => put(x, y, k, () => { box(-18, -22, 36, 44, '#efdfb4', 1); limb([[-19, -22], [19, -22]], '#d4b980', 4); limb([[-19, 22], [19, 22]], '#d4b980', 4); for (let q = 0; q < 7; q++) { const u = cl(n - q); if (u > 0) for (let m = 0; m < 5; m++) if ((m + 0.5) / 5 <= u) limb([[13 - m * 6, -15 + q * 5], [13 - m * 6 - 3 - RN[q * 5 + m] * 1.4, -15 + q * 5]], '#5a3d2c', 1.1); } }, rot);
  const spear = (x, y, len, rot = 0) => put(x, y, 1, () => { limb([[-len / 2, 0], [len / 2, 0]], '#7a5030', 3); poly([[len / 2 - 2, -4], [len / 2 + 15, 0], [len / 2 - 2, 4]], '#d5dadb'); }, rot);
  /** 圆盾，正面 */
  const shield = (x, y, r, c = '#8c3a34', squash = 1) => { oval(x, y, r, r * squash, '#5d3d2c'); oval(x, y, r * 0.88, r * 0.88 * squash, c); oval(x, y, r * 0.3, r * 0.3 * squash, '#c9a04a'); for (let n = 0; n < 8; n++) oval(x + Math.cos(n * 0.785) * r * 0.68, y + Math.sin(n * 0.785) * r * 0.68 * squash, r * 0.06, r * 0.06, '#c9a04a'); };
  const RAB = { c: '#c09277', d: '#a07560', inside: 0 };
  /** 宝座厅里：王坐着，左边来一个人 */
  const court = (who, time, o = {}) => ({ now, p, B }) => { const v = cam(p, now); D.hall(v, now, { time }); lens(v, 1, () => { seated(now, { h: p.h, nod: p.nod });
    if (who) { const bow = o.bow ?? 0, pant = o.pant ? Math.sin(now * 6) * 0.03 : 0; go(who, p.x, B.p.x, 242, now, { face: 1, lean: bow * (1 - p.vow) + pant, nod: 0.05 + bow * 0.4, h1: p.vow > 0.02 ? [lerp(7, 14, p.vow), lerp(-42, -112, p.vow)] : p.talk > 0.02 ? [lerp(7, 28, p.talk), lerp(-40, -54 - Math.sin(now * 2.4) * 3, p.talk)] : null }, o.pant ? 10 : 6); if (o.dust) for (let n = 0; n < 7; n++) oval(p.x - 9 + RN[n] * 18, 190 + RN[n + 9] * 44, 1.8, 1.3, 'rgba(214,190,150,.7)'); } }); };
  /** 王宫门口，乌利亚睡的那块石板在 x = 344；坡下他的家在 x = 560 */
  const palace = (time, draw) => (o) => { const { now, p } = o, v = cam(p, now), t = D.tone(time); D.front(v, now, { time, open: p.open });
    lens(v, 1, () => { poly([[430, 239], [520, 262], [1900, 268], [1900, 1100], [380, 1100]], t('#b3986a')); D.block(620, 262, 1.1, { t }); D.block(492, 252, 0.9, { t }); S.house(556, 272, 1.15, time === 'dusk' || time === 'night' ? 1 : 0, t('#d8bd92'), t('#b99b70')); poly([[288, 243], [398, 243], [412, 254], [276, 254]], t('#dcc9a4')); limb([[276, 255], [412, 255]], t('#9a8258'), 2); draw(o, v, t); }); };
  const soft = (c) => dim(c, 0.62);
  /** 守夜的仆人，睡成一排 */
  const servants = (now, t) => { lie('servant', 40, 250, now, { cover: '#a58c74', t: soft }); lie('man2', 160, 256, now, { face: -1, cover: '#7f949c', t: soft }); lie('servant', 470, 252, now, { face: -1, cover: '#a87f60', t: soft }); };
  /** 乌利亚家的门口，门在 x = 262 */
  const doorway = (time, opts = {}) => ({ s, now, p, B }) => { const v = cam(p, now), t = D.tone(time), dark = time === 'night'; sky(time, v, now, { sun: dark ? [90, 24, 10] : [90, 46, 14], hills: dark ? ['#28305a', '#20274b'] : ['#a9b596', '#8c9f78'], y: 176 }); lens(v, 0.6, () => D.town(v, 218, { time, lit: 0.12 }));
    lens(v, 1, () => {
      box(-1600, 236, 3600, 1100, t('#c2a878')); for (let n = 0; n < 24; n++) box(-300 + RN[n] * 1100, 250 + RN[n + 30] * 44, 14, 2, t('#a58a5e'), 1);
      box(170, 76, 250, 164, t('#dcc49a')); box(162, 68, 266, 11, t('#b99b70'), 1); for (let n = 0; n < 20; n++) box(176 + RN[n + 20] * 220, 88 + RN[n + 50] * 140, 22, 5, t('#c7ac80'), 1);
      const open = opts.open ?? ramp(s, 3.2, 4.6); box(230, 122, 66, 118, t('#6b4a34'), 2); box(236, 128, 54, 112, dark ? '#ffcf82' : '#6a4c3a'); if (dark) { glow(263, 190, 90 * (0.3 + open), 0.5 * open, '255,206,130'); if (open > 0.05) poly([[236, 240], [290, 240], [320, 290], [200, 290]], `rgba(255,214,140,${0.26 * open})`); }
      if (opts.her) person('bathsheba', 262, 240, { face: -1, nod: 0.42 + Math.sin(now * 0.8) * 0.02, breath: br(now), h1: [10, -58], h2: [12, -55] }); else if (open < 1) box(236, 128, 54 * (1 - open * 0.8), 112, t('#8f5634'));
      if (opts.her) box(284, 128, 8, 112, t('#8f5634'));
      box(338, 122, 32, 36, t('#8a6a4a'), 2); box(343, 127, 22, 26, dark ? '#ffcf82' : t('#5a4334'), 1); if (dark) glow(354, 140, 40, 0.35); S.jar(394, 241, 1, t('#c2713f')); S.jar(412, 243, 0.7, t('#a8703c')); box(222, 238, 82, 6, t('#cdb48a'), 1);
      if (!opts.her) for (const [who, d, y] of [['servant', -46, 246], ['runner', 0, 242]]) { const x = p.x + d, w = moving(p.x, B.p.x), kn = d === 0 && !w ? p.knock : 0, h1 = [lerp(22, 32, kn), kn ? -74 + Math.max(0, Math.sin(now * 9)) * (s < 4 ? 4 : 0) : -52]; go(who, x, B.p.x + d, y, now, { face: 1, h1: d === 0 ? h1 : [22, -50], h2: d === 0 ? [20, -44] : null }); if (dark) oil(x + (d === 0 ? 24 : 26), y - (d === 0 ? 42 : 48), 0.8, now); }
    }); };
  /** 骑快马往东去 / 乌利亚走在路上：背景一直往后退 */
  const road = (time, draw, speed) => ({ s, now, p }) => { const v = cam(p, now), t = D.tone(time); v.cx += s * speed; sky(time, v, now, { sun: time === 'dusk' ? [90, 120, 18] : [320, 40, 14], hills: time === 'dusk' ? ['#7f4d68', '#64405f'] : ['#b3a98e', '#9c9674'], y: 188 });
    if (time === 'day') lens(v, 0.4, () => put(330, 184, 0.8, () => { box(-90, -30, 180, 34, '#b08c78'); D.merlons(-92, 92, -30, 0.8, '#b08c78'); for (const x of [-60, 0, 56]) { box(x - 13, -50, 26, 54, '#a07d6a'); D.merlons(x - 14, x + 15, -50, 0.6, '#a07d6a'); } }));
    lens(v, 0.7, () => { box(-1600, 200, 3600, 900, t('#a9a574')); poly([[-1600, 206], [2200, 206], [2200, 217], [-1600, 217]], time === 'dusk' ? '#c98a78' : '#7fb0bc'); for (let n = 0; n < 40; n++) limb([[-600 + n * 60 + RN[n] * 30, 206], [-598 + n * 60 + RN[n] * 30, 194 - RN[n + 9] * 6]], t('#6f8a5a'), 2.4); });
    lens(v, 1, () => { box(-1600, 224, 3600, 900, t('#c2a878')); poly([[-1600, 236], [2200, 236], [2200, 256], [-1600, 256]], t('#dcc594')); for (let n = 0; n < 50; n++) { const x = -400 + n * 46 + RN[n] * 30; if (n % 5 === 0) S.rock(x, 232, 0.35, t('#9a8068'), t('#7d6652')); else if (n % 5 === 2) S.bush(x, 228, 0.5, t('#7f9468')); else box(x, 262 + RN[n + 60] * 40, 12, 2, t('#a58a5e'), 1); } draw(s * speed + 170, now, p); }); };
  const horse = (x, y, now) => { const f = now * 11, b = Math.abs(Math.sin(f)) * 4; put(x, y - b, 1.05, () => { const c = '#7a5238', d = '#5f3f2b'; for (const [u, o, q] of [[-24, 0, d], [20, 2.4, d], [-18, 0.8, c], [26, 3.2, c]]) { const w = Math.sin(f + o); limb([[u, -36], [u + w * 14, -20], [u + w * 25 - 4, -3 - Math.max(0, Math.cos(f + o)) * 9]], q, 6); } limb([[-31, -46], [-46, -46], [-60, -38 + Math.sin(f) * 4]], '#2f211c', 6); oval(0, -43, 34, 13.5, c); poly([[14, -54], [38, -78], [50, -72], [32, -36]], c); limb([[44, -76], [63, -66]], c, 11); poly([[39, -82], [41, -91], [47, -81]], c); limb([[14, -56], [30, -76], [38, -84]], '#2f211c', 5); limb([[60, -70], [30, -58]], '#c9a04a', 1.8); }); person('runner', x - 8, y - b - 32, { sit: 1, seat: 24, face: 1, lean: 0.5, h1: [32, -32], h2: [30, -30] }); for (let n = 0; n < 6; n++) { const u = mod(now * 1.1 + n / 6); oval(x - 40 - u * 70, y - u * 12, 5 + u * 11, 3 + u * 5, `rgba(226,196,156,${0.45 * (1 - u)})`); } };
  /** 元帅的营帐前，远处是拉巴 */
  const tents = (who, o = {}) => ({ now, p, B }) => { const v = cam(p, now); sky('noon', v, now, { sun: [330, 36, 14], hills: ['#b3a98e', '#9c9674'], y: 190 }); lens(v, 0.55, () => put(330, 204, 1, () => { box(-110, -44, 420, 50, RAB.c); D.merlons(-112, 312, -44, 0.9, RAB.c); for (const x of [-90, 0, 90, 200]) { box(x - 15, -70, 30, 76, RAB.d); D.merlons(x - 16, x + 18, -70, 0.7, RAB.d); } }));
    lens(v, 0.8, () => { box(-1600, 214, 3600, 900, '#bba778'); for (const [x, k] of [[-120, 0.6], [300, 0.5], [390, 0.6], [520, 0.7]]) S.tent(x, 220, k, 0, '#8a7a66', '#6d5f50'); }); lens(v, 1, () => { flat(230, '#c9b183'); for (let n = 0; n < 24; n++) box(-300 + RN[n] * 1100, 246 + RN[n + 30] * 50, 12, 2, '#a88f64', 1); S.tent(80, 240, 1.9, 0, '#7a4038', '#5e302b'); S.banner(196, 238, 110, '#b8433a', now); for (let n = 0; n < 3; n++) spear(-86 + n * 12, 190, 96, -1.5 + n * 0.05);
      const op = p.open; person('joab', 176, 244, { face: 1, breath: br(now), nod: o.letter ? 0.3 * op : 0.04, h1: o.letter ? [lerp(12, 22, op), lerp(-48, -60, op)] : [lerp(8, 26, p.talk), lerp(-42, -60 - Math.sin(now * 2.2) * 3, p.talk)], h2: o.letter ? [lerp(18, 26, op), lerp(-48, -56, op)] : null }); if (o.letter) { if (op > 0.4) sheet(202, 180, 0.72, 7, 0.08); else scroll(194, 196, 0.8, 0.1, 0); }
      if (who) go(who, p.x, B.p.x, 244, now, { face: o.away ? 1 : -1, nod: 0.05 }); }); };
  const rabbah = (v, now, time, o = {}) => { D.gate(v, now, { time, ...RAB, open: o.open ?? 0, inside: o.open ? 1 : 0 }); lens(v, 1, () => { const t = D.tone(time); for (const x of [-260, -110]) { box(x, 50, 54, 190, t(RAB.c)); D.merlons(x - 3, x + 60, 48, 1.05, t(RAB.c)); box(x - 4, 46, 62, 6, t(RAB.d)); } if (o.men !== 0) for (let n = 0; n < 12; n++) { const x = -56 + n * 15 + RN[n] * 4; soldier(x, 88 + (n % 2), 1.35, '#7a3f34', '#a0653f'); } }); };

  return {
    out({ now, p, B }) { const v = cam(p, now); D.gate(v, now, { time: 'dawn' }); lens(v, 1, () => { const men = Array.from({ length: 30 }, (_, n) => [mod(n / 30 + now * 0.025), n]).sort((a, b) => a[0] - b[0]); for (const [u, n] of men) { const k = lerp(1.5, 2.5, u); soldier(lerp(238, -170, u) + (n % 3) * 11, lerp(236, 262, u) + (n % 3) * 4 - Math.abs(Math.sin(now * 5 + n)) * 1.6, k, ['#4f6a86', '#8c5a44', '#6f6a4a'][n % 3], '#a56b45'); } go('joab', p.x, B.p.x, 266, now, { face: -1, h1: [18, -56] }, 5); spear(p.x + (moving(p.x, B.p.x) ? -18 : -18), 206, 104, -1.52); S.banner(lerp(150, 100, 0.5), 250, 120, '#3f6f9f', now); }); },
    siege({ now, p }) { const v = cam(p, now); rabbah(v, now, 'day'); lens(v, 1, () => { for (const [x, y, k] of [[-60, 268, 0.8], [60, 276, 0.9], [330, 272, 0.85], [450, 280, 1]]) S.tent(x, y, k, 0, '#8a7a66', '#6d5f50'); for (let n = 0; n < 34; n++) soldier(-150 + n * 20 + RN[n] * 8, 254 + (n % 3) * 7, 1.7, ['#4f6a86', '#8c5a44', '#6f6a4a'][n % 3], '#a56b45'); S.banner(190, 276, 78, '#3f6f9f', now); S.dust(284, now, 0.12); }); },
    stay({ now, p }) { const v = cam(p, now); D.roof(v, now, { time: 'day' }); lens(v, 0.45, () => { for (let n = 0; n < 16; n++) soldier(240 + n * 9, 178 - n * 0.9, 0.42, '#6f5a4a', '#8f6a4a'); for (let n = 0; n < 5; n++) oval(250 + n * 26, 178 - n * 2, 20, 4, 'rgba(240,220,180,.35)'); }); lens(v, 1, () => back(170, 246, 1.02, now, { lean: 1 })); },
    still: palace('day', ({ now, p, B }) => { go('woman2', p.x, B.p.x, 262, now, { face: 1, h1: [8, -98] }, 4); S.jar(p.x + 3, 164, 0.7); person('elder', 330, 230 + 14, { sit: 1, seat: 12, face: -1, nod: 0.3, breath: br(now) }); }),
    roof({ now, p, B }) { const v = cam(p, now); D.roof(v, now, { time: 'dusk', couch: 1, lit: 0.05 }); lens(v, 1, () => go('davidking', p.x, B.p.x, 246, now, { face: 1, nod: 0.05 }, 4.4)); },
    roofB({ now, p }) { const v = cam(p, now); D.roof(v, now, { time: 'dusk', lit: 0 }); lens(v, 0.6, () => farWindow(p.lit, 0.4)); lens(v, 1, () => { parapet('dusk', v); back(188, 246, 1.02, now, { lean: 1, t: (c) => dim(c, 0.86) }); }); },
    roofN({ now, p }) { const v = cam(p, now); D.roof(v, now, { time: 'night', lit: 0.02 + 0 }); lens(v, 0.6, () => { farWindow(1, 1); for (let n = 0; n < 14; n++) { const a = cl(p.more * 16 - n); if (a > 0) { const x = -60 + ((n * 137) % 520), y = 186 + (n % 3) * 9; if (Math.abs(x - 262) < 26) continue; box(x, y, 5, 6, `rgba(255,207,130,${a})`, 1); glow(x + 2.5, y + 3, 15, 0.4 * a); } } }); lens(v, 1, () => { parapet('night', v); back(188, 246, 1.02, now, { lean: 1, t: (c) => dim(c, 0.55) }); }); },
    hallAsk: court('servant', 'night'), hallName: court('servant', 'night', { bow: 0.14 }), hallMaid: court('maid', 'day', { bow: 0.16 }), hallAlone: court(null, 'night'), hallAlone2: court(null, 'night'),
    hall1: court('uriah', 'day', { dust: 1 }), hallTell: court('servant', 'dawn', { bow: 0.14 }), hall2: court('uriah', 'day'), hall3: court('uriah', 'day'), hallNews: court('runner', 'day', { bow: 0.2, pant: 1 }),
    camp({ now, p }) { const v = cam(p, now); rabbah(v, now, 'night'); lens(v, 1, () => { for (let n = 0; n < 5; n++) blaze(-40 + n * 80 + (n > 2 ? 20 : 0), 82, 5, 10, now + n); box(-1600, 244, 3600, 900, '#3a3a52'); S.tent(20, 256, 1.05, 0, '#2f2c44', '#252238'); S.tent(360, 258, 1.15, 0, '#2f2c44', '#252238'); blaze(206, 260, 28, 30, now); limb([[190, 261], [222, 259]], '#5a3d2c', 5); person('uriah', 156, 262, { sit: 1, seat: 12, face: 1, breath: br(now), h1: [30, -26], h2: [26, -22], nod: 0.12, lean: 0.12 }); person('man', 262, 262, { sit: 1, seat: 12, face: -1, breath: br(now, 2), nod: 0.2, lean: 0.1 }); shield(120, 246, 17, '#8c3a34'); spear(104, 206, 104, -1.45); glow(206, 236, 130, 0.32, '255,170,90'); }); },
    door: doorway('night'), again: doorway('day'), alone: doorway('night', { her: 1, open: 1 }),
    taken: palace('night', ({ now, p, B }) => { for (const [who, d, y] of [['runner', 54, 252], ['bathsheba', 0, 248], ['servant', -54, 254]]) { go(who, p.x + d, B.p.x + d, y, now, { face: 1, nod: who === 'bathsheba' ? 0.3 : 0.04, h1: who === 'bathsheba' ? [10, -54] : [22, -50] }, 5); if (who !== 'bathsheba') oil(p.x + d + 27, y - 48, 0.85, now); } }),
    ride: road('dusk', (x, now) => horse(x, 250, now), 60),
    gift: palace('dusk', ({ now, p, B }) => { for (const [d, y] of [[-46, 244], [0, 246]]) go(d ? 'servant' : 'maid', p.gx + d, B.p.gx + d, y, now, { face: 1, h1: [24, -56], h2: [20, -54] }); for (const [d, y] of [[-46, 244], [0, 246]]) { const x = p.gx + d + 24; box(x - 15, y - 60, 30, 4, '#c9a04a', 2); if (d) for (const q of [-8, 0, 8]) oval(x + q, y - 63, 5, 3.6, '#c98a4a'); else { D.cup(x + 8, y - 60, 0.9); S.jar(x - 5, y - 59, 0.5); } } go('uriah', p.x, B.p.x, 248, now, { face: 1 }); }),
    slope: palace('dusk', ({ now, p, B }) => { go('uriah', p.x, B.p.x, 244, now, { face: 1, nod: 0.06 }, 4); glow(556, 240, 70, 0.4); }),
    bed1: palace('night', ({ now }, v, t) => { servants(now, t); lie('uriah', 344, 252, now, { cover: '#a88f62', t: (c) => dim(c, 0.86) }); }),
    ark({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [80, 120, 18], hills: ['#7f4d68', '#64405f'], y: 190 }); lens(v, 0.55, () => put(420, 204, 1, () => { box(-110, -44, 420, 50, '#7a4d56'); D.merlons(-112, 312, -44, 0.9, '#7a4d56'); for (const x of [-90, 0, 90, 200]) { box(x - 15, -70, 30, 76, '#68404c'); D.merlons(x - 16, x + 18, -70, 0.7, '#68404c'); } })); lens(v, 1, () => { flat(216, '#8f7058'); for (let n = 0; n < 24; n++) box(-300 + RN[n] * 1100, 244 + RN[n + 30] * 60, 12, 2, '#75593f', 1); for (const [x, k] of [[60, 0.8], [330, 0.75], [420, 0.9], [540, 0.8], [-70, 0.9]]) booth(x, 232, k); booth(206, 250, 1.6); arkBox(206, 246, now);
        for (const x of [132, 284]) { person('guard', x, 252, { face: x < 200 ? 1 : -1, breath: br(now, x), h1: [14, -58] }); limb([[x + (x < 200 ? 14 : -14), 252], [x + (x < 200 ? 14 : -14), 136]], '#7a5030', 3); }
        lie('man', 366, 262, now, { cover: '#6f5a4a', t: (c) => dim(c, 0.86) }); lie('soldier', 470, 268, now, { face: -1, cover: '#5f6252', t: (c) => dim(c, 0.86) }); lie('brother', 560, 258, now, { cover: '#74503f', t: (c) => dim(c, 0.86) }); }); },
    home({ now, p }) { const v = cam(p, now); room(v, now); lens(v, 1, () => { table2(now); }); },
    grief({ now, p }) { const v = cam(p, now); room(v, now); lens(v, 1, () => { const r = Math.sin(now * 1.1) * 0.05; person('bathsheba', 210, 250, { sit: 1, seat: 9, face: -1, lean: 0.42 + r, nod: 0.5, h1: [25, -42], h2: [22, -40] }); oil(262, 246, 0.85, now, 0.6); }); },
    feast({ s, now, p }) { const v = cam(p, now), r = Math.sin(now * 1.5) * 0.09 * p.drink; D.hall(v, now, { time: 'night', seat: 0, lamps: 0 }); lens(v, 1, () => { for (const x of [36, 392]) D.lampstand(x, 238, 92, now); glow(206, 190, 170, 0.3, '255,190,110'); D.stool(98, 246); D.stool(322, 246); person('davidking', 100, 246, { sit: 1, seat: 26, face: 1, breath: br(now), nod: -0.02, h1: [22, -46] }); person('servant', 262, 236, { face: 1, breath: br(now, 2), h1: [25, -74], h2: [18, -70] }); const lift = 0.5 + 0.5 * Math.sin(now * 0.9), hx = lerp(26, 15, lift * p.drink), hy = lerp(-50, -70, lift * p.drink); person('uriah', 322, 246, { sit: 1, seat: 26, face: -1, lean: 0.06 + r, nod: 0.12 * p.drink + r, breath: br(now, 1), h1: [hx, hy] }); D.table(130, 246, 160); D.cup(322 - hx, 246 - hy * -1 + 2, 1.05); put(291, 160, 1, () => { S.jar(0, 14, 0.62, '#a8703c'); }, 0.7 * p.drink); if (lift < 0.35 && p.drink > 0.5) limb([[300, 163], [301, 190]], '#8f2f48', 2.2); }); },
    drunk: palace('night', ({ now, p, B }) => { const w = Math.sin(now * 2.1); go('uriah', p.x, B.p.x, 248 + w, now, { face: 1, lean: 0.2 + w * 0.14, nod: 0.3 + w * 0.08, h1: [16, -78], h2: [-16, -48] }, 3.4); lie('servant', 40, 250, now, { cover: '#7d6a58' }); }),
    bed2: palace('night', ({ now }, v, t) => { servants(now, t); lie('uriah', 344, 252, now, { t: (c) => dim(c, 0.92) }); }),
    letter({ s, now, p }) { const v = cam(p, now); D.chamber(v, now, { time: 'dawn' }); lens(v, 1, () => { D.table(108, 248, 92, { cloth: 0, food: 0 }); D.stool(82, 248); oil(190, 210, 0.7, now); const rolled = p.roll > 0.5, wr = !rolled && s < 6; const hx = 142 + (wr ? Math.sin(now * 5) * 3 : 0); person('davidking', 84, 248, { sit: 1, seat: 26, face: 1, lean: 0.26, nod: 0.3, h1: [hx - 84, -46], h2: [40, -42] }); if (rolled) scroll(146, 205, 0.95); else { put(148, 208, 1, () => { g.transform(1, 0, -0.5, 0.34, 0, 0); sheet(0, 0, 0.9, 7 * cl(p.w)); }); limb([[hx, 200], [hx + 5, 186]], '#8a5a34', 1.8); } oval(176, 208, 5, 2, '#3a2a30'); }); },
    hand({ now, p, B }) { const v = cam(p, now); D.chamber(v, now, { time: 'dawn' }); lens(v, 1, () => { person('davidking', 176, 246, { face: 1, breath: br(now), h1: [lerp(10, 30, p.give), lerp(-46, -58, p.give)] }); go('uriah', p.x, B.p.x, 248, now, { face: -1, nod: 0.1, h1: [lerp(8, 31, p.give), lerp(-42, -58, p.give)] }); scroll(lerp(188, 207, p.give), lerp(198, 187, p.give), 1); }); },
    walk: road('day', (x, now, p) => { person('uriah', x, 250, { face: 1, step: now * 5.4, h1: [lerp(24, 7, p.tuck), lerp(-56, -66, p.tuck)] }); if (p.tuck < 0.8) scroll(x + lerp(25, 8, p.tuck), 250 + lerp(-58, -66, p.tuck), 0.8, 0.2); else limb([[x + 8, 178], [x + 12, 188]], '#e9d6a8', 4); shield(x - 13, 196, 15, '#8c3a34'); }, 22),
    tent: tents('uriah', { letter: 1 }), tentB: tents('uriah', { letter: 1, away: 1 }), tentN: tents('runner'), tentC: tents('runner'),
    page({ now, p }) { const v = cam(p, now); S.wash(['#5e302b', '#7a4038', '#8f5a44']); lens(v, 1, () => { glow(200, 120, 180, 0.4); const y = 142 + Math.sin(now * 0.8) * 1; for (const e of [-1, 1]) { limb([[200 + e * 150, 300], [200 + e * 84, 208], [200 + e * 58, 176]], '#5a5f6a', 30); limb([[200 + e * 92, 220], [200 + e * 66, 186]], FOLK.joab.skin, 22); limb([[200 + e * 104, 236], [200 + e * 94, 222]], '#c9a26a', 26); } sheet(200, y, 3, 7); for (const e of [-1, 1]) { oval(200 + e * 56, 172, 13, 11, FOLK.joab.skin, e * 0.4); for (let n = 0; n < 4; n++) limb([[200 + e * 58, 164 + n * 6], [200 + e * 42, 162 + n * 6.4]], FOLK.joab.skin, 6.4); } }); },
    wall({ now, p, B }) { const v = cam(p, now); rabbah(v, now, 'day'); lens(v, 1, () => { for (let n = 0; n < 7; n++) soldier(-190 + n * 17, 262 + (n % 2) * 8, 2, ['#4f6a86', '#8c5a44'][n % 2], '#a56b45'); go('uriah', p.x, B.p.x, 252, now, { face: 1, nod: -0.16, h1: [18, -58], h2: [20, -46] }); limb([[p.x + 18, 252], [p.x + 18, 134]], '#7a5030', 3); poly([[p.x + 14, 136], [p.x + 18, 118], [p.x + 22, 136]], '#d5dadb'); shield(p.x - 12, 200, 16); }); },
    rush({ now, p }) { const v = cam(p, now); rabbah(v, now, 'day', { open: 1 }); lens(v, 1, () => { for (let n = 0; n < 26; n++) { const u = cl(p.rush * 1.5 - RN[n] * 0.5); soldier(lerp(232, 70 + RN[n + 60] * 150, u), lerp(236, 244 + (n / 26) * 30, u) - Math.abs(Math.sin(now * 8 + n)) * 2, 1.9, '#7a3f34', '#a0653f'); } for (let n = 0; n < 14; n++) soldier(-110 + RN[n + 90] * 170, 244 + n * 2.3, 1.95, ['#4f6a86', '#8c5a44', '#6f6a4a'][n % 3], '#a56b45'); for (let n = 0; n < 12; n++) { const u = mod(now * 0.7 + RN[n + 30]), x = lerp(30 + n * 8, -90 + n * 13, u), y = lerp(92, 246, u * u); limb([[x, y], [x + 7, y - 13 - u * 4]], '#f0e2c0', 1.8); } S.dust(276, now, 0.26); }); },
    after({ now, p }) { const v = cam(p, now); rabbah(v, now, 'dusk', { men: 0 }); lens(v, 1, () => { for (const [x, y, r] of [[10, 262, 1.2], [190, 262, -1.3], [246, 274, 1.4], [-60, 274, 1.35]]) { spear(x, y - 36, 84, r); shield(x + 24, y, 14, '#4f6a86', 0.42); } shield(100, 252, 21, '#8c3a34', 0.46); spear(140, 260, 116, 0.05); for (let n = 0; n < 9; n++) { const x = 40 + RN[n + 5] * 150, y = 250 + RN[n + 15] * 24; limb([[x, y], [x + 6, y - 18]], '#e0c9a0', 1.8); } S.dust(280, now, 0.12, '230,160,120'); }); },
    tower({ s, now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [80, 126, 18], hills: ['#7f4d68', '#64405f'], y: 200 }); lens(v, 1, () => { flat(222, '#6f4f4a'); box(176, 34, 120, 200, '#a5796a'); box(262, 34, 34, 200, '#86605a'); D.merlons(168, 306, 32, 1.4, '#a5796a'); box(166, 30, 140, 8, '#86605a'); for (let n = 0; n < 16; n++) box(184 + RN[n] * 70, 50 + RN[n + 20] * 160, 20, 6, '#94695e', 1); box(214, 176, 36, 58, '#4a3034', 3); for (const x of [204, 244]) box(x, 78, 8, 24, '#4a3034', 1); g.save(); g.beginPath(); g.rect(-400, -200, 1200, 228); g.clip(); person('woman', 196, 66, { k: 0.8, face: -1, lean: 0.34, nod: 0.4, h1: [30, -56], h2: [26, -54] }); g.restore(); const u = cl((s - 1.6) / 1.1), y = lerp(24, 232, u * u); put(160, y, 1, () => { oval(0, 0, 13, 11, '#b9aa9c'); oval(0, 0, 3.4, 3, '#6f6058'); limb([[-10, -5], [-4, -8]], '#d3c6b8', 2); }, u * 1.6); if (u >= 1) for (let n = 0; n < 6; n++) { const q = cl((s - 2.7) / 1.6); oval(160 + (n - 2.5) * 12 * (1 + q), 236 - q * 10, 9 + q * 9, 5 + q * 4, `rgba(226,186,160,${0.5 * (1 - q)})`); } spear(96, 238, 90, 0.04); shield(60, 240, 14, '#8c2f3a', 0.4); }); },
    empty: palace('dusk', ({ now }) => { poly([[288, 243], [398, 243], [412, 254], [276, 254]], '#b98f78'); poly([[230, 243], [286, 243], [274, 254], [212, 254]], 'rgba(120,80,80,.35)'); for (let n = 0; n < 3; n++) { const u = mod(now * 0.09 + n / 3); oval(270 + u * 150, 249 + Math.sin(u * 9 + n) * 3, 3, 1.6, '#8a7a4a', now + n); } }),
    enter: palace('day', ({ now, p, B }) => { for (const [who, d, y] of [['maid', 52, 246], ['bathsheba', 0, 250], ['servant', -54, 254]]) go(who, p.x + d, B.p.x + d, y, now, { face: 1, nod: who === 'bathsheba' ? 0.32 : 0.04, h1: who === 'bathsheba' ? [10, -54] : null }, 4.4); }),
    cradle({ now, p }) { const v = cam(p, now); D.chamber(v, now, { time: 'night' }); lens(v, 1, () => { const r = Math.sin(now * 1.2) * 0.07; person('bathsheba', 250, 238, { sit: 1, seat: 34, face: -1, nod: 0.3, breath: br(now), h1: [38, -40] }); put(196, 246, 1, () => { limb([[-24, 0], [-14, 4], [14, 4], [24, 0]], '#6d3f27', 4); poly([[-24, -26], [24, -26], [18, -2], [-18, -2]], '#8f5634'); poly([[-22, -30], [20, -30], [22, -22], [-23, -22]], '#f0e2c0'); limb([[-24, -26], [24, -26]], '#f0b451', 2); poly([[-26, -26], [-26, -46], [-10, -40], [-8, -26]], '#7a4a2c'); }, r); back(92, 244, 1, now, { lean: 0, t: (c) => dim(c, 0.8) }); }); },
    night: palace('night', ({ now }) => { S.above(210, 150, 1, now); }),
  };
  function dim(hex, k) { return hex[0] === '#' ? `rgb(${[1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * k)).join(',')})` : hex; }
  /** 远处那一扇亮着的窗 */
  function farWindow(a, dark) { const f = D.tone(dark > 0.7 ? 'night' : 'dusk'); D.block(270, 212, 1.15, { w: 46, h: 40, t: f }); box(262, 182, 10, 12, `rgba(255,207,130,${cl(a)})`, 1); glow(267, 188, 46, 0.75 * a); }
  /** 矮墙再盖一遍，挡住窗那座房子的下半截 */
  function parapet(time, v) { const t = D.tone(time); box(-1600, ROOF.wall, 3600, 38, t('#d9c197')); box(-1600, ROOF.wall - 5, 3600, 7, t('#efddb6'), 1); for (let n = -20; n < 30; n++) box(n * 40 + 4, 208 + (((n % 2) + 2) % 2) * 10, 24, 5, t('#c2a679'), 2); limb([[-1600, 236], [2000, 236]], t('#a58a60'), 2); }
  /** 树枝搭的棚子 */
  function booth(x, y, k) { put(x, y, k, () => { box(-32, -44, 64, 44, 'rgba(60,34,40,.35)'); for (const u of [-34, 34]) limb([[u, 0], [u, -46]], '#5d4636', 4); for (let n = 0; n < 9; n++) limb([[-42 + n * 9, -44], [-34 + n * 9, -54 - (n % 2) * 4]], n % 2 ? '#6f7a4a' : '#59653c', 7); limb([[-42, -45], [42, -45]], '#5d4636', 3); }); }
  /** 约柜，盖着蓝布，两根杠 */
  function arkBox(x, y, now) { glow(x, y - 22, 80, 0.55 + 0.05 * Math.sin(now)); box(x - 28, y - 30, 56, 26, '#d9a24a', 2); limb([[x - 28, y - 17], [x + 28, y - 17]], '#f4cf7d', 2); box(x - 31, y - 35, 62, 7, '#f0c46a', 2); poly([[x - 26, y - 35], [x + 26, y - 35], [x + 29, y - 20], [x + 8, y - 23], [x - 12, y - 19], [x - 29, y - 22]], '#3f6f9f'); limb([[x - 46, y - 8], [x + 46, y - 8]], '#f4cf7d', 3.4); for (const u of [-24, 20]) box(x + u, y - 5, 5, 6, '#a8783a'); }
  /** 乌利亚家里：墙上挂着他的外衣，门边一双鞋 */
  function room(v, now) { S.wash(['#4a3240', '#6b4a48', '#8a644e']); lens(v, 1, () => { box(-1600, -900, 3600, 940, '#4a3228'); box(-1600, 34, 3600, 10, '#5d4030'); for (let n = 0; n < 40; n++) box(-600 + RN[n] * 1600, 56 + RN[n + 40] * 160, 26, 5, 'rgba(50,30,30,.2)', 2); box(-1600, 236, 3600, 900, '#5d4238'); box(-1600, 236, 3600, 3, '#432e28'); box(262, 78, 56, 56, '#5d4030', 3); box(268, 84, 44, 44, '#1c2654', 2); for (let n = 0; n < 5; n++) oval(272 + RN[n + 40] * 36, 88 + RN[n + 60] * 34, 1, 1, '#f1ecd8'); limb([[290, 84], [290, 128]], '#5d4030', 3);
    limb([[104, 92], [150, 92]], '#3f2a22', 4); poly([[112, 94], [142, 94], [150, 112], [146, 176], [108, 176], [104, 112]], FOLK.uriah.cloth); poly([[128, 94], [142, 94], [150, 112], [146, 176], [132, 176]], FOLK.uriah.shade); limb([[106, 136], [149, 136]], FOLK.uriah.sash, 5); for (const u of [104, 122]) { oval(u, 242, 8, 3, '#8a5a34'); limb([[u - 4, 241], [u + 3, 237]], '#c98a4a', 2); } poly([[130, 248], [300, 248], [316, 262], [114, 262]], '#8f4a3f'); limb([[122, 255], [308, 255]], '#e0b060', 1.6); glow(210, 190, 130, 0.35, '255,190,110'); }); }
  function table2(now) { D.table(160, 250, 100, { cloth: 0, food: 0 }); for (const x of [180, 240]) { oval(x, 211, 14, 3.4, '#e8d4ac'); poly([[x - 9, 210], [x + 9, 210], [x + 6, 203], [x - 6, 203]], '#c98a4a'); } oil(210, 211, 0.9, now); D.stool(136, 252); D.stool(284, 252); D.cup(196, 212, 0.9); D.cup(226, 212, 0.9); }
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
