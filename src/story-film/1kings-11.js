// 《列王纪上》第 11 章，「讲成故事」的写法：最有智慧的王老了，心一点一点偏了，对面山上冒起另一股烟；路上一件新外衣撕成十二块，十块交到他自己提拔的仆人手里。
// 人物 solomonold（KINGS_FOLK）、jeroboam、rehoboam 在共用文件里；亚希雅、哈达、利逊写在本章。上帝只有上面来的光。p 里的 cx、cy、z 是镜头。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';
import { COURT, KINGS_FOLK, kingsStage } from './kings-stage.js';
import { EGYPT_FOLK, HALL, egyptStage } from './egypt-stage.js';

const ROAD = { cx: 200, cy: 150, z: 1, jx: 20, ax: 380, tear: 0, n: 0, take: 0, light: 0, talk: 0 };
const START = {
  yard: { cx: 200, cy: 140, z: 0.9, x: -40 }, wed: { cx: 200, cy: 140, z: 0.9, x: 60 }, chest: { cx: 200, cy: 160, z: 1.2, n: 0 }, camp: { cx: 200, cy: 140, z: 0.95, a: 0 }, yardNear: { cx: 220, cy: 150, z: 1.3, x: 172 },
  lamps: { cx: 100, cy: 140, z: 1.0 }, outside: { cx: 200, cy: 130, z: 0.8 },
  steps: { cx: 200, cy: 150, z: 1, x: 150 }, sleeve: { cx: 220, cy: 140, z: 1.1, pull: 0 }, shrine: { cx: 180, cy: 140, z: 1, x: 60, who: 0 }, shrineB: { cx: 220, cy: 150, z: 1.3, x: 150, who: 1 },
  davids: { cx: 200, cy: 130, z: 1.2 }, build: { cx: 200, cy: 150, z: 1.2, n: 0 }, wives: { cx: 200, cy: 150, z: 1.1 }, two: { cx: 330, cy: 130, z: 1.6, on: 1 },
  young: { cx: 200, cy: 150, z: 1.1, a: 0 }, voice: { cx: 240, cy: 150, z: 1.3, a: 0, nod: 0 }, servants: { cx: 100, cy: 140, z: 1 }, son: { cx: 200, cy: 140, z: 1.2 }, silent: { cx: 290, cy: 150, z: 1.5, a: 1, nod: 0.3 },
  edom: { cx: 200, cy: 140, z: 1.1 }, flee: { cx: 160, cy: 150, z: 1.2 }, nile: { cx: 200, cy: 140, z: 0.95, ask: 0 }, nileAsk: { cx: 200, cy: 150, z: 1.2, ask: 1 }, rezon: { cx: 200, cy: 150, z: 0.95 },
  site: { cx: 200, cy: 140, z: 0.9, king: 0 }, siteB: { cx: 160, cy: 150, z: 1.2, king: 2 },
  road: ROAD, roadTorn: { ...ROAD, jx: 128, ax: 232, tear: 1, n: 12 }, whyGods: { cx: 330, cy: 130, z: 1.4, on: 1 }, lampOne: { cx: 200, cy: 150, z: 1.4 },
  hunt: { cx: 260, cy: 140, z: 1.2 }, night: { cx: 160, cy: 150, z: 1.2 }, book: { cx: 200, cy: 150, z: 1.3 }, tomb: { cx: 200, cy: 150, z: 1.2 }, empty: { cx: 200, cy: 140, z: 1.0, x: 40 }, count: { cx: 200, cy: 150, z: 1.4, n: 0 },
};
export const BEATS = chain(START, [
  ['每个院子唱得都不一样', 'yard', 8, { x: 110, cx: 210, cy: 146, z: 1.1 }],
  ['年轻时娶了埃及法老的女儿', 'wed', 8, { x: 150, cx: 200, cy: 150, z: 1.25 }],
  ['也把家乡的神带来了', 'chest', 8, { n: 3, cx: 262, cy: 182, z: 1.6 }],
  ['很早以前就对以色列人说过', 'camp', 8, { a: 1, cx: 200, cy: 130, z: 1.1 }],
  ['紧紧地爱上了她们', 'yardNear', 7, { cx: 196, cy: 150, z: 1.9 }],
  ['点灯的人要走很久', 'lamps', 9, { cx: 260, cy: 142, z: 1.05 }],
  ['从外面看不出来', 'outside', 7, { cx: 230, cy: 128, z: 1.15 }],
  ['王老了，胡子白了', 'steps', 8, { x: 232, cx: 236, cy: 144, z: 1.35 }],
  ['一个妻子拉着他的袖子', 'sleeve', 8, { pull: 1, cx: 224, cy: 156, z: 1.9 }],
  ['所罗门去了', 'shrine', 7, { x: 160, cx: 216, cy: 144, z: 1.15 }],
  ['下一回，是亚扪人的神', 'shrineB', 6, { cx: 230, cy: 146, z: 1.4 }],
  ['像他父亲大卫那样', 'davids', 8, { cx: 200, cy: 146, z: 1.0 }],
  ['所罗门叫人在山上盖了高处', 'build', 8, { n: 1, cx: 210, cy: 150, z: 1.0 }],
  ['他为他所有的外族妻子', 'wives', 8, { cx: 220, cy: 150, z: 1.3 }],
  ['在这边的山上给耶和华造了', 'two', 8, { cx: 90, cy: 116, z: 1.5 }],
  ['两股烟升上来', 'two', 8, { cx: 200, cy: 120, z: 0.82 }],
  ['第一次，所罗门还很年轻', 'young', 8, { a: 1, cx: 200, cy: 136, z: 1.25 }],
  ['耶和华对他说话的时候', 'voice', 8, { a: 1, cx: 250, cy: 130, z: 0.98 }],
  ['我一定要把王国从你身上撕下来', 'voice', 7, { nod: 0.3, cx: 316, cy: 138, z: 2.1 }],
  ['宫里的仆人有几百个', 'servants', 8, { cx: 250, cy: 146, z: 1.15 }],
  ['我要从你儿子的手里', 'son', 8, { cx: 196, cy: 152, z: 1.7 }],
  ['他还是小孩子的时候', 'edom', 8, { cx: 200, cy: 150, z: 0.95 }],
  ['带着这个孩子逃了出来', 'flee', 8, { cx: 200, cy: 146, z: 1.0 }],
  ['法老给他房子', 'nile', 8, { cx: 200, cy: 146, z: 1.1 }],
  ['有一天，消息传到埃及', 'nileAsk', 7, { cx: 196, cy: 150, z: 1.6 }],
  ['只是求你一定要让我走', 'nileAsk', 6, { cx: 140, cy: 156, z: 2.2 }],
  ['拉起一队人', 'rezon', 8, { cx: 214, cy: 146, z: 1.15 }],
  ['正在搬石头', 'site', 8, { cx: 214, cy: 150, z: 1.1 }],
  ['在补耶路撒冷城墙的缺口', 'site', 7, { cx: 178, cy: 166, z: 1.9 }],
  ['王看见他做事勤快', 'site', 7, { king: 1, cx: 250, cy: 150, z: 1.3 }],
  ['听那些人肩膀底下的喘气声', 'siteB', 8, { cx: 150, cy: 166, z: 1.8 }],
  ['路上迎面来了一个人', 'road', 8, { jx: 128, ax: 246, cx: 200, cy: 146, z: 1.0 }],
  ['野地里只有他们两个人', 'road', 7, { ax: 232, cx: 190, cy: 120, z: 0.78 }],
  ['抓住自己的新外衣', 'road', 7, { tear: 1, cx: 216, cy: 164, z: 2.1 }],
  ['地上一共十二块', 'road', 9, { n: 12, cx: 186, cy: 206, z: 1.6 }],
  ['耶罗波安还没有弯下腰', 'roadTorn', 8, { light: 1, talk: 1, cx: 186, cy: 160, z: 1.15 }],
  ['他还是个管搬石头的人', 'roadTorn', 6, { light: 0.5, talk: 0, cx: 130, cy: 154, z: 2.3 }],
  ['亚希雅把原因也说了', 'whyGods', 8, { cx: 250, cy: 126, z: 1.0 }],
  ['一直有一盏灯', 'lampOne', 8, { cx: 200, cy: 150, z: 1.1 }],
  ['把布一块一块捡起来', 'roadTorn', 9, { take: 1, light: 0, cx: 184, cy: 196, z: 1.5 }],
  ['先知的话还没有完', 'roadTorn', 8, { take: 1, light: 1, talk: 1, cx: 190, cy: 166, z: 1.3 }],
  ['他的手里全是布', 'roadTorn', 8, { light: 0.3, talk: 0, cx: 138, cy: 178, z: 2.6 }],
  ['后来耶罗波安起来反抗王', 'hunt', 7, { cx: 290, cy: 144, z: 1.7 }],
  ['耶罗波安夜里就走了', 'night', 9, { cx: 206, cy: 166, z: 1.5 }],
  ['都有人写进了书里', 'book', 8, { cx: 216, cy: 196, z: 1.7 }],
  ['葬在他父亲大卫的城里', 'tomb', 7, { cx: 200, cy: 146, z: 0.95 }],
  ['象牙宝座空着', 'empty', 7, { cx: 260, cy: 138, z: 1.15 }],
  ['从下面走上来', 'empty', 8, { x: 262, cx: 246, cy: 144, z: 1.5 }],
  ['有一个人打开包袱', 'count', 9, { n: 10, cx: 232, cy: 200, z: 1.6 }],
]);

const sets = (K) => {
  const { g } = K, Q = (b, m) => ({ ...FOLK[b], ...m });
  const wife = (cloth, shade, veil, more = {}) => Q('woman', { cloth, top: cloth, shade, wrap: veil, band: shade, sash: '#f4cf7d', edge: '#f4cf7d', ...more });
  const MORE = { ...EGYPT_FOLK, ...KINGS_FOLK, egyptwife: Q('egyptwoman', { crown: 1 }), w1: wife('#b5486a', '#8f3553', '#e8a5b8'), w2: wife('#3f8f96', '#2f6f75', '#a9d9d6'), w3: wife('#d08a3c', '#a86c2a', '#f2d29a', { skin: '#a0653f' }), w4: wife('#7f6ab0', '#624f8d', '#cdc0e8'), w5: wife('#6f9a5a', '#547a42', '#cfe0b8', { skin: '#b57c55' }),
    ahijah: Q('elder', { hair: '#8a8078', beard: '#8a8078', cloth: '#a08a68', top: '#a08a68', shade: '#7f6c4e', sash: '#5a4030', wrap: '#d8cbae', band: '#7f6c4e' }), ahijahnew: Q('elder', { hair: '#8a8078', beard: '#8a8078', cloth: '#f4e7bd', top: '#f4e7bd', shade: '#d3c08c', sash: '#3f6fa8', wrap: '#d8cbae', band: '#7f6c4e', edge: '#3f6fa8' }),
    hadadboy: Q('child', { cloth: '#c96a4c', top: '#c96a4c', shade: '#a55039' }), hadad: Q('man', { hair: '#3a1f18', beard: '#3a1f18', cloth: '#b5533a', top: '#b5533a', shade: '#8f3f2a', sash: '#f0c46a', edge: '#f4cf7d' }), rezon: Q('man', { hair: '#17131a', beard: '#17131a', cloth: '#5a4a6f', top: '#5a4a6f', shade: '#443754', sash: '#c96a4c', turban: '#c98a3c' }), band: Q('man', { cloth: '#7a6a5a', top: '#7a6a5a', shade: '#5f5145', sash: '#8c3a34', turban: '#8c5a4a', gown: 0 }), worker: Q('servant', { cloth: '#b59c74', top: '#a38c68', shade: '#947d58' }), worker2: Q('servant', { cloth: '#a3835c', top: '#a3835c', shade: '#836745', skin: '#a26a44' }), jeroyoung: Q('jeroboam', { crown: 0 }), solyoung: Q('solomon', { crown: 0, beard: undefined }) };
  const S = bibleStage(K, MORE), G = kingsStage(S), E = egyptStage(S, K), { poly, limb, box, oval, glow, fade, put, wash, lens, cam, person, camel, jar } = S;
  const GOLD = '#f0b451', cyc = (x) => ((x % 1) + 1) % 1, goes = (B, p, k) => Math.abs(B.p[k] - p[k]) > 2;
  const scene = (paint, act) => (q) => { const v = cam(q.p, q.now); paint(v, q.now, q.p, q); lens(v, 1, () => act({ ...q, v })); };
  /** 大殿；先铺底色，近景时远处那一层的下沿才不会露出空的 */
  const court = (v, now, o = {}) => { const t = G.tone(o.time ?? 'day'); wash([t('#5a3324'), t('#a8734a'), t('#a8734a')]); G.court(v, now, o); };
  const stepY = (x) => (x < 196 ? 240 : 232 - Math.min(5, Math.floor((x - 196) / 13)) * 8);
  const smoke = (x, y, k, now, c = '240,226,214', a = 0.4) => { for (let n = 0; n < 8; n++) { const u = cyc(n / 8 + now * 0.06); oval(x + Math.sin(now * 0.4 + n) * 5 * k + u * 22 * k, y - u * 150 * k, (5 + u * 20) * k, (4 + u * 13) * k, `rgba(${c},${a * (1 - u)})`); } };
  const songs = (x, y, now, c = '255,226,160') => { for (let n = 0; n < 5; n++) { const u = cyc(n / 5 + now * 0.12); oval(x + u * 50 + Math.sin(u * 7 + n) * 6, y - u * 56, 2.6 * (1 - u) + 0.5, 2.6 * (1 - u) + 0.5, `rgba(${c},${0.8 * (1 - u)})`); } };
  /** 撕下来的一块布：米白，蓝边，一边毛毛的 */
  const cloth = (x, y, k = 1, rot = 0, now = 0) => put(x, y, k, () => { const w = Math.sin(now * 2.2 + x) * 1.6; poly([[-15, -7], [12, -9 + w], [15, -5 + w], [12, -1], [16, 4 + w], [12, 8], [-13, 8], [-17, 1]], '#f4e7bd'); poly([[-13, 8], [12, 8], [13, 4], [-15, 3]], '#d3c08c'); limb([[-14, -5], [11, -7 + w]], '#3f6fa8', 2.4); }, rot);
  /** 一叠布 */
  const pile = (x, y, n, k = 1) => put(x, y, k, () => { for (let i = 0; i < n; i++) { box(-15 + (i % 2) * 2, -4 - i * 3.6, 29, 4.4, i % 2 ? '#e6d5a0' : '#f4e7bd', 2); limb([[-13 + (i % 2) * 2, -1.2 - i * 3.6], [12 + (i % 2) * 2, -1.2 - i * 3.6]], '#3f6fa8', 1); } });
  /** 女神或别的神的像：一块立着的石头，披着布，看不出脸 */
  const idol = (x, y, k, kind = 0) => put(x, y, k, () => { box(-26, -14, 52, 14, '#8a7260', 2); box(-30, -18, 60, 6, '#a88e76', 2); if (kind === 0) { poly([[-13, -18], [-10, -78], [10, -78], [13, -18]], '#c9b08e'); oval(0, -84, 10, 11, '#c9b08e'); poly([[-16, -18], [-14, -70], [0, -62], [14, -70], [16, -18]], '#8f3f6a'); limb([[-12, -90], [-5, -98], [5, -98], [12, -90]], '#e0b060', 3.6); } else if (kind === 1) { poly([[-18, -18], [-15, -64], [15, -64], [18, -18]], '#8c6a4c'); oval(0, -72, 13, 13, '#8c6a4c'); limb([[-10, -80], [-20, -92], [-17, -102]], '#e0b060', 4.6); limb([[10, -80], [20, -92], [17, -102]], '#e0b060', 4.6); box(-17, -44, 34, 6, '#c96a4c'); } else { poly([[-14, -18], [-17, -56], [-8, -92], [9, -90], [17, -54], [14, -18]], '#7a7486'); limb([[-14, -44], [14, -42]], '#e0b060', 3); } });
  /** 一只小小的神像，搁在箱子上 */
  const mini = (x, y, kind) => idol(x, y, 0.36, kind);
  /** 女眷的院子，夜里：一圈拱门，每个门里有灯 */
  const yard = (v, now) => { S.sky('night', v, now, { sun: [330, 26, 10], hills: null }); lens(v, 0.85, () => { box(-1600, 62, 3600, 200, '#5c4a72'); G.merlons(-1000, 1400, 62, 1, '#5c4a72'); for (let n = -10; n < 16; n++) { const x = n * 82 + 20; g.beginPath(); g.moveTo(x, 236); g.lineTo(x, 130); g.quadraticCurveTo(x + 24, 92, x + 48, 130); g.lineTo(x + 48, 236); g.closePath(); g.fillStyle = '#ffcf82'; g.fill(); box(x + 54, 122, 18, 116, '#6e5a88'); if (n > -5 && n < 11) glow(x + 24, 164, 66, 0.3); poly([[x, 236], [x, 118], [x + 13, 104], [x + 8, 236]], ['#a8433f', '#3f8f96', '#7f6ab0', '#c98a3c'][((n % 4) + 4) % 4]); } }); lens(v, 1, () => { box(-1600, 232, 3600, 1100, '#6b5578'); for (let n = -14; n < 22; n++) limb([[n * 64, 234], [(n * 64 - 200) * 1.8 + 200, 350]], '#5a4768', 1.4); }); };
  /** 坡上的小城和殿（左）与对面山头的高处（右），中间一条谷 */
  const two = (v, now, dusk = 1) => { S.sky('dusk', v, now, { sun: [206, 138, 20], hills: ['#7f4d68', '#70455f'], y: 190 }); const t = G.tone('dusk'); lens(v, 1, () => {
    poly([[-1500, 1000], [-1500, 150], [-120, 128], [60, 120], [130, 136], [176, 200], [206, 246], [260, 1000]], t('#b59b76')); poly([[190, 1000], [206, 246], [244, 190], [284, 146], [330, 124], [420, 132], [600, 170], [1900, 200], [1900, 1000]], t('#8f9a6c'));
    for (let n = 0; n < 16; n++) G.block(-190 + n * 22, 150 + (n % 3) * 16 + (n > 12 ? 14 : 0), 0.5, { t, lit: n % 3 === 0 ? 1 : 0 }); put(66, 122, 0.52, () => { box(-24, -78, 48, 78, t('#efe0bd')); box(-28, -82, 56, 6, t(GOLD)); box(-10, -52, 20, 52, t('#d99a35')); for (const x of [-17, 17]) box(x - 3, -54, 6, 54, t('#b8743a')); box(-66, -16, 26, 16, t('#b8743a')); }); smoke(38, 110, 0.72, now); S.blaze(38, 114, 9, 9, now);
    for (const [x, y, k] of [[322, 126, 0.42], [366, 128, 0.34]]) { idol(x + 18, y, k, x > 340 ? 2 : 1); S.altar(x - 8, y + 2, k, now, 11); smoke(x - 8, y - 18, 0.72, now + x, '120,96,120', 0.55); } for (let n = 0; n < 9; n++) S.bush(236 + n * 26, 216 - n * 9 + RN[n] * 16, 0.34, t('#6f8a5a')); for (let n = 0; n < 7; n++) S.soldier(284 + n * 17, 152 - n * 2 + RN[n] * 5, 0.62, ['#b5486a', '#3f8f96', '#d08a3c', '#7f6ab0'][n % 4], '#4a2f34'); }); };
  const desert = (v, now, time) => { const n = time === 'night'; S.sky(time, v, now, { sun: n ? [300, 34, 11] : [90, 140, 18], hills: n ? ['#3a3a68', '#2f2f58'] : ['#a8705a', '#8f5a50'], y: 204 }); lens(v, 0.75, () => S.ridge(222, 20, n ? '#46406a' : '#b87e58', 0.01, 3)); lens(v, 1, () => { S.flat(236, n ? '#58507c' : '#d09a68'); for (let i = 0; i < 24; i++) limb([[-500 + i * 62, 246 + (i % 4) * 12], [-470 + i * 62, 243 + (i % 4) * 12]], n ? '#4a4270' : '#b8824f', 2); }); };
  const stoneBlock = (x, y, w = 34, h = 22) => { box(x - w / 2, y - h, w, h, '#dcc7a0', 3); box(x - w / 2, y - 6, w, 6, '#bfa67c', 2); };
  /** 扛石头的人 */
  const hauler = (x, y, now, i, f = 1) => { const b = Math.max(0, Math.sin(now * 3 + i)) * 1.6; stoneBlock(x - f * 7, y - 80 - b, 42, 24); person(i % 2 ? 'worker' : 'worker2', x, y, { face: f, step: now * 3.4 + i, lean: 0.46, nod: 0.12, h1: [2, -98], h2: [-6, -84], breath: b }); };
  const wallSite = (v, now) => { S.sky('day', v, now, { sun: [330, 44, 15], hills: ['#a9b596', '#8c9f78'], y: 176 }); lens(v, 0.6, () => G.town(v, 196, { time: 'day' })); lens(v, 1, () => { box(-1600, 206, 3600, 1100, '#cdb07c'); for (const [a, b] of [[-1600, 118], [300, 1900]]) { box(a, 96, b - a, 134, '#dcc7a0'); G.merlons(a, b, 98, 1.1, '#dcc7a0'); for (let r = 0; r < 5; r++) for (let n = 0; n < 26; n++) { const x = (a < 0 ? 118 - 46 * (n + 1) : 300 + 46 * n) + (r % 2) * 14; if (RN[(r * 26 + n) % 500] > 0.4 && x + 38 < b && x > a) box(x, 104 + r * 25, 38, 19, '#c4ac84', 3); } } for (let r = 0; r < 4; r++) for (let n = 0; n < 5; n++) if (n >= r * 0.7 && n < 5 - r * 0.6) stoneBlock(140 + n * 34 + (r % 2) * 8, 230 - r * 23, 33, 22); limb([[126, 232], [150, 96]], '#8a5a34', 4); limb([[292, 232], [272, 96]], '#8a5a34', 4); limb([[142, 132], [282, 132]], '#8a5a34', 4); box(-1600, 230, 3600, 1100, '#c4a570'); }); S.dust(248, now, 0.14); };

  const road = ({ s, now, p, B }) => {
    const v = cam(p, now); G.hills(v, now, { time: 'day', village: 0 });
    lens(v, 1, () => {
      poly([[-1500, 246], [1900, 246], [1900, 268], [-1500, 268]], '#d8c08c'); S.above(200, 214, p.light * 0.8, now);
      const N = Math.floor(p.n + 0.01), got = p.take * 10; for (let i = 0; i < 12; i++) { if (i >= N) break; const age = B.p.n > 11 && p.n < 11.9 ? cl(p.n - i) : 1, tx = 112 + (i % 6) * 27 + Math.floor(i / 6) * 9 + RN[i] * 5, ty = 262 + Math.floor(i / 6) * 16 + RN[i + 9] * 4; if (i < got - 0.2) continue; cloth(lerp(222, tx, age), lerp(186, ty, age) - Math.sin(age * Math.PI) * 18, 0.74, (RN[i + 20] - 0.5) * 0.9 * age, now); }
      const jgo = goes(B, p, 'jx'), ago = goes(B, p, 'ax'), old = p.tear > 0.5;
      const bend = p.take > 0.03 && p.take < 0.95 ? 0.72 + 0.16 * Math.sin(now * 4) : 0;
      person('jeroyoung', p.jx, 254, { k: 1.04, step: jgo ? now * 5 : null, lean: bend, nod: p.talk > 0.5 ? -0.08 : 0.06, h1: bend ? [36, -14 - Math.sin(now * 4) * 5] : p.take > 0.5 ? [22, -46] : null, h2: p.take > 0.5 && !bend ? [16, -43] : null, breath: Math.sin(now * 1.4) * 0.5 });
      if (p.take > 0.95) pile(p.jx + 20, 210, 10, 0.86);
      const rip = p.tear > 0.03 && p.n < 11.5, q = Math.sin(now * 9) * 7; person(old ? 'ahijah' : 'ahijahnew', p.ax, 254, { k: 1.05, face: -1, step: ago ? now * 5 : null, lean: rip ? 0.12 : 0, h1: rip ? [30 + q, -58] : p.talk > 0.5 ? [32, -62 + Math.sin(now * 2.4) * 4] : [12, -43], h2: rip ? [16 - q, -56] : null });
      if (rip) { cloth(p.ax - 26, 192, 1.2, 0.3, now * 3); if (old && p.n < 11) { poly([[p.ax - 12, 192], [p.ax - 34, 200], [p.ax - 30, 236], [p.ax - 10, 226]], '#f4e7bd'); limb([[p.ax - 30, 236], [p.ax - 10, 226]], '#3f6fa8', 2.4); } }
    });
  };
  const site = ({ now, p }) => { const v = cam(p, now); wallSite(v, now); lens(v, 1, () => {
    for (let n = 0; n < 5; n++) { const x = cyc((now * 17 + n * 96) / 480) * 480 - 130; if (x < 330) hauler(x, 242, now, n); }
    if (p.king < 1.5) { person('jeroyoung', 186, 260, { k: 1.05, lean: 0.4 + 0.1 * Math.sin(now * 3), h1: [32, -30 + Math.sin(now * 3) * 5], h2: [24, -28] }); stoneBlock(224, 262, 44, 28); if (p.king > 0.02) { const X = lerp(430, 308, p.king), go = p.king < 0.97; person('courtier', X + 46, 252, { face: -1, step: go ? now * 5 : null }); person('solomonold', X, 256, { face: -1, k: 1.04, step: go ? now * 5 : null, h1: go ? null : [30, -58] }); } }
    else { person('jeroyoung', 206, 262, { k: 1.08, face: -1, nod: 0.12, h1: [12, -44], breath: Math.sin(now) * 0.5 }); person('worker', 112, 260, { sit: 1, seat: 18, lean: 0.4, nod: 0.24, h1: [22, -24], breath: Math.max(0, Math.sin(now * 2.6)) * 2.4 }); box(94, 242, 32, 20, '#bfa67c', 3); }
  }); };
  const shrine = (kind, wf) => scene((v, now) => { const t = G.tone('night'); wash(['#231830', '#4a2f48', '#6a4250']); lens(v, 1, () => { for (let n = -8; n < 14; n++) { box(n * 86, -60, 22, 300, '#3c2842'); box(n * 86 + 14, -60, 8, 300, '#2f1f36'); } box(-1600, 236, 3600, 1100, '#4a3448'); box(-1600, 236, 3600, 3, '#2f1f30'); poly([[242, 20], [366, 20], [362, 236], [246, 236]], kind ? '#5a3a2f' : '#5c2f52'); for (let n = 0; n < 6; n++) limb([[254 + n * 20, 22], [254 + n * 20, 234]], kind ? '#48301f' : '#4a2442', 3); }); }, ({ now, p, B }) => { glow(304, 160, 150, 0.4, '255,170,100'); idol(304, 238, 1.5, kind); for (const x of [240, 366]) G.lampstand(x, 244, 80, now, 1); poly([[262, 262], [270, 240], [290, 240], [298, 262]], '#8a7260'); smoke(280, 238, 0.7, now, '230,200,210', 0.4); const go = goes(B, p, 'x'); person(wf, p.x + 48, 252, { k: 1, step: go ? now * 4 : null, h1: go ? [14, -44] : [28, -76], h2: go ? null : [22, -72] }); person('solomonold', p.x, 254, { k: 1.05, step: go ? now * 4 : null, nod: go ? 0.04 : 0.18, lean: go ? 0.05 : 0.12, h1: go ? [30, -48] : [14, -44] }); });
  const hall = (time) => scene((v, now) => court(v, now, { time, lamps: 1 }), ({ now, p }) => { S.above(COURT.seat - 10, 190, p.a, now); G.enthroned('solomonold', { nod: 0.06 + p.nod, lean: 0.06, breath: Math.sin(now * 0.9) * 0.5 }); });

  return {
    /** 夜里的院子，几处歌声；王走过去 */
    yard: scene((v, now) => yard(v, now), ({ now, p, B }) => { for (const [w, x, f] of [['w1', 214, -1], ['w2', 256, -1], ['w3', 326, 1], ['w4', 368, -1], ['w5', 20, 1]]) person(w, x, 242, { face: f, k: 0.98, nod: -0.1 + Math.sin(now * 1.6 + x) * 0.05, h1: [18, -54 + Math.sin(now * 2 + x) * 6] }); G.harp(338, 190, 0.7); songs(232, 146, now); songs(338, 150, now + 3, '240,190,220'); person('solomon', p.x, 252, { k: 1.05, step: goes(B, p, 'x') ? now * 4 : null }); }),
    yardNear: scene((v, now) => yard(v, now), ({ now }) => { person('w2', 232, 246, { face: -1, k: 1.02, h1: [22, -50], nod: 0.05 }); person('solomon', 176, 248, { k: 1.06, h1: [26, -51], nod: 0.06, breath: Math.sin(now * 1.2) * 0.5 }); person('w5', 134, 246, { k: 1, h1: [20, -72], nod: 0.04 }); songs(300, 150, now); }),
    /** 年轻的所罗门迎娶法老的女儿 */
    wed: scene((v, now) => G.front(v, now, { time: 'day', open: 1 }), ({ now, p, B }) => { const go = goes(B, p, 'x') ? now * 4 : null; for (let n = 0; n < 4; n++) person(n % 2 ? 'egyptman' : 'guard', p.x - 86 - n * 40, 250, { step: go && go + n, h1: [14, -46] }); person('egyptwife', p.x, 252, { k: 1.03, step: go, h1: [20, -50] }); person('solyoung', 206, 250, { face: -1, k: 1.04, h1: [30, -52] }); person('courtier', 258, 246, { face: -1, k: 0.97 }); person('courtier2', 292, 246, { face: -1, k: 0.97 }); for (let n = 0; n < 16; n++) { const u = cyc(n / 16 + now * 0.1); oval(90 + RN[n] * 190 + Math.sin(u * 8 + n) * 8, 70 + u * 180, 2.6, 1.8, ['#e8a5b8', '#f4dca0', '#ffffff'][n % 3], u * 6); } }),
    /** 打开的嫁妆箱：衣服、琴、小小的神像，一个一个拿出来 */
    chest: scene((v, now) => G.chamber(v, now, { time: 'dusk', bed: 0 }), ({ now, p }) => { box(184, 214, 86, 50, '#7a4a34', 3); for (const x of [192, 254]) box(x, 214, 7, 50, '#d9a24a'); poly([[184, 214], [270, 214], [276, 186], [178, 186]], '#5f3828'); poly([[190, 214], [212, 204], [238, 210], [264, 214]], '#c8506a'); poly([[214, 214], [236, 200], [262, 214]], '#3f8f96'); box(292, 222, 96, 7, '#8a5a3a', 2); for (const x of [298, 376]) box(x, 228, 6, 34, '#6d3f27'); const N = p.n; for (let n = 0; n < 3; n++) if (N > n + 0.6) mini(310 + n * 30, 223, n); person('w1', 162, 262, { k: 1.04, lean: 0.32, h1: [38, -46], h2: [30, -44] }); person('w3', 398, 262, { face: -1, k: 1.02, h1: [30, -56 + Math.sin(now * 2) * 3], nod: 0.1 }); }),
    /** 很久以前，旷野里的帐篷，听上帝说话 */
    camp: scene((v, now) => { desert(v, now, 'night'); lens(v, 0.8, () => { for (let n = -6; n < 10; n++) S.tent(n * 96 + 30, 226, 0.5, n % 2 ? 0.8 : 0); }); }, ({ now, p }) => { S.above(200, 226, p.a, now); for (let n = 0; n < 9; n++) { const w = ['man', 'elder', 'woman', 'man2', 'child', 'woman2', 'man', 'elder', 'man2'][n]; person(w, 52 + n * 37, 250 + (n % 2) * 8, { k: w === 'child' ? 0.64 : 0.94, face: n < 5 ? 1 : -1, nod: -0.24 }); } }),
    /** 点灯的人沿着长廊走，灯一盏一盏亮起来 */
    lamps: ({ s, now, p }) => { const w = lerp(-40, 330, ramp(s, 0.2, 8.6)), v = cam(p, now); wash(['#1c1430', '#2f2140', '#3d2b4c']); lens(v, 1, () => { box(-1600, -900, 3600, 940, '#241a38'); box(-1600, 238, 3600, 900, '#3a2a48'); for (let n = -16; n < 20; n++) { const x = n * 66 + 10, on = x < w - 8 ? 1 : 0; box(x + 34, 40, 14, 200, '#4d3a60'); g.beginPath(); g.moveTo(x - 16, 238); g.lineTo(x - 16, 150); g.quadraticCurveTo(x, 122, x + 16, 150); g.lineTo(x + 16, 238); g.closePath(); g.fillStyle = on ? '#8a5a4c' : '#1a1228'; g.fill(); if (n > -6 && n < 9) S.oil(x, 118, 0.9, now, on); } person('servant', w, 256, { step: s < 8.5 ? now * 5 : null, k: 1.04, h1: [18, -88], h2: [10, -44] }); limb([[w + 18, 168], [w + 24, 128]], '#8a5a34', 2.6); S.blaze(w + 24, 128, 6, 10, now); }); },
    outside: scene((v, now) => court(v, now, { time: 'day' }), ({ now }) => { G.enthroned('solomon', { h1: [22, -44], breath: Math.sin(now) * 0.4 }); for (const [w, x] of [['courtier', 150], ['courtier2', 112], ['man2', 66], ['courtier', 22]]) person(w, x, 242, { k: 0.97, lean: x === 150 ? 0.2 : 0 }); }),
    /** 老王由人扶着上台阶 */
    steps: scene((v, now) => court(v, now, { time: 'day' }), ({ now, p, B }) => { const go = goes(B, p, 'x') ? now * 2.6 : null; person('courtier', p.x - 26, stepY(p.x - 26), { k: 1, step: go, h1: [26, -56] }); person('solomonold', p.x, stepY(p.x), { k: 1.03, step: go, lean: 0.26, nod: 0.12, h1: [22, -46] }); S.staff(p.x + 23, stepY(p.x) - 2, 52); }),
    /** 妻子拉他的袖子 */
    sleeve: scene((v, now) => G.chamber(v, now, { time: 'dusk' }), ({ now, p }) => { const q = Math.sin(now * 3) * 2 * p.pull; person('solomonold', 240, 240, { sit: 1, seat: 34, k: 1.05, face: -1, nod: 0.1, h1: [lerp(18, 32, p.pull) + q, -56] }); person('w1', 172, 246, { k: 1.03, lean: -0.1 * p.pull, h1: [34 + q, -58], h2: [28 + q, -52], nod: 0.04 }); }),
    shrine: shrine(0, 'w1'), shrineB: shrine(1, 'w3'),
    /** 大卫的琴还挂在那里 */
    davids: scene((v, now) => G.hall(v, now, { time: 'dusk' }), ({ now }) => { person('davidking', 208, 246, { k: 1.04, nod: -0.18, h1: [24, -76], h2: [18, -72], breath: Math.sin(now) * 0.5 }); S.above(208, 220, 0.5, now); }),
    /** 山上盖高处：垒石头 */
    build: scene((v, now) => G.hills(v, now, { time: 'day', village: 1 }), ({ now, p }) => { const N = Math.floor(p.n * 14); for (let n = 0; n < N; n++) { const r = n < 6 ? 0 : n < 11 ? 1 : 2; const c = n - [0, 6, 11][r]; stoneBlock(188 + c * 36 + r * 18, 248 - r * 22, 35, 22); } if (p.n > 0.95) idol(278, 182, 0.72, 1); hauler(96, 254, now, 1); hauler(26, 258, now, 2); person('worker', 420, 256, { face: -1, lean: 0.2, h1: [30, -60] }); }),
    /** 山上献祭的女子们 */
    wives: scene((v, now) => { S.sky('dusk', v, now, { sun: [80, 132, 19], hills: ['#7f4d68', '#64405f'], y: 196 }); lens(v, 1, () => S.ridge(244, 14, '#7a6450', 0.008, 2)); }, ({ now }) => { S.flat(246, '#8a6e56'); idol(300, 250, 1.15, 2); S.altar(222, 254, 1, now, 26); smoke(222, 200, 1, now, '120,96,120', 0.5); person('w1', 90, 256, { h1: [28, -74], h2: [22, -70] }); person('w2', 130, 262, { lean: 0.3, h1: [30, -38], h2: [24, -36], k: 1.02 }); person('w4', 372, 258, { face: -1, h1: [28, -72], h2: [22, -68] }); person('w5', 50, 262, { h1: [16, -48] }); person('w3', 172, 256, { h1: [28, -58], nod: 0.1 }); songs(110, 150, now, '240,190,220'); }),
    two: ({ now, p }) => two(cam(p, now), now), whyGods: ({ now, p }) => two(cam(p, now), now),
    /** 年轻的所罗门，夜里，一道光 */
    young: scene((v, now) => G.chamber(v, now, { time: 'night', lamp: 0 }), ({ now, p }) => { S.above(226, 210, p.a, now); person('solyoung', 236, 240, { face: -1, sit: 1, seat: 34, k: 1.04, nod: -0.3, h1: [22, -58], h2: [17, -55] }); }),
    voice: hall('night'), silent: hall('night'),
    /** 一条长廊的仆人，谁也没有抬头 */
    servants: scene((v, now) => court(v, now, { time: 'dusk', throne: 0 }), ({ now }) => { for (let r = 0; r < 2; r++) for (let n = 0; n < 9; n++) { const x = cyc((now * (r ? 20 : -17) + n * 70 + r * 33) / 630) * 630 - 90; person(['servant', 'courtier', 'kguard', 'worker2', 'servant', 'man', 'courtier2'][(n + r * 3) % 7], x, r ? 260 : 242, { face: r ? 1 : -1, k: r ? 1.04 : 0.96, step: now * 5 + n, nod: 0.08, h1: [20, -50] }); if (n % 2) jar(x + (r ? 1 : -1) * 21, (r ? 260 : 242) - 46, 0.55); } }),
    /** 儿子：年轻的罗波安站在宫顶 */
    son: scene((v, now) => G.roof(v, now, { time: 'dusk' }), ({ now }) => { person('rehoboam', 200, 246, { k: 1.06, h1: [13, -46], breath: Math.sin(now) * 0.5 }); person('courtier', 146, 246, { k: 0.98 }); }),
    /** 以东：军队在远处的山坡上，村里没有人 */
    edom: scene((v, now) => { S.sky('dusk', v, now, { sun: [80, 128, 19], hills: ['#8f4a45', '#74393c'], y: 190 }); lens(v, 0.7, () => { S.ridge(214, 26, '#8a4538', 0.012, 2); for (let n = 0; n < 26; n++) S.soldier(150 + n * 11, 200 - Math.sin(n * 0.3) * 8 + (n % 2) * 6, 0.9, '#5a5f6a', '#3f2a24'); S.banner(230, 200, 34, '#3f6f9f', now); S.banner(340, 200, 34, '#3f6f9f', now); }); lens(v, 1, () => { S.flat(230, '#a85f45'); for (const [x, k] of [[24, 1], [104, 0.9], [330, 1.05]]) S.house(x, 240, k, 0, '#b8755a', '#955942'); }); }, ({ now }) => { S.dust(250, now, 0.18, '220,150,120'); limb([[210, 256], [250, 252]], '#8a5a34', 3); poly([[250, 249], [262, 251], [250, 255]], '#c9d3da'); limb([[180, 262], [206, 266]], '#8a5a34', 3); jar(286, 258, 0.8); person('elder', 150, 256, { lean: 0.2, step: now * 6, k: 1, h1: [18, -34] }); person('hadadboy', 172, 256, { k: 0.62, step: now * 8 }); }),
    /** 几个仆人带着孩子穿过旷野 */
    flee: scene((v, now) => desert(v, now, 'night'), ({ now }) => { person('band', 92, 252, { step: now * 5, h1: [16, -46] }); camel(182, 252, 1, now, { load: 1, go: 1 }); person('hadadboy', 178, 176, { k: 0.56, sit: 1, seat: 9, h1: [18, -22], nod: 0.16 }); person('elder', 268, 254, { step: now * 5 + 1, h1: [24, -54] }); person('band', 314, 252, { step: now * 5 + 2, lean: 0.08 }); }),
    nile: scene((v, now) => E.hall(v, now, { royal: 1 }), ({ now }) => { person('pharaoh', HALL.seat, HALL.dais, { face: -1, sit: 1, seat: HALL.sitH, h1: [30, -52] }); person('hadad', 196, 240, { k: 1.03, lean: 0.14 }); person('egyptwife', 152, 240, { h1: [16, -46] }); person('hadadboy', 108, 244, { k: 0.62, step: now * 6, h1: [22, -60] }); person('child', 74, 246, { k: 0.6, face: 1, step: now * 6 + 2 }); }),
    nileAsk: scene((v, now) => E.hall(v, now, { royal: 1 }), ({ now }) => { person('pharaoh', HALL.seat, HALL.dais, { face: -1, sit: 1, seat: HALL.sitH, h1: [34, -56 + Math.sin(now * 2) * 4], nod: 0.08 }); person('hadad', 140, 240, { k: 1.05, lean: 0.16, h1: [24, -56], h2: [18, -52], breath: Math.sin(now * 1.5) * 0.6 }); person('scribe', 420, 238, { face: -1 }); }),
    /** 利逊带着人马进大马士革 */
    rezon: scene((v, now) => G.gate(v, now, { time: 'dusk', c: '#b58a7a', d: '#94695e' }), ({ now }) => { S.banner(300, 240, 84, '#5a4a6f', now); for (let n = 0; n < 6; n++) person('band', 128 - n * 34, 250 + (n % 2) * 8, { step: now * 4 + n, k: 0.98 }); for (let n = 0; n < 6; n++) limb([[142 - n * 34, 256], [148 - n * 34, 144]], '#8a5a34', 2.4); person('rezon', 196, 254, { k: 1.1, h1: [30, -78], step: null }); limb([[228, 196], [236, 132]], '#8a5a34', 3); poly([[232, 134], [238, 114], [241, 134]], '#dfe6ea'); }),
    site, siteB: site, road, roadTorn: road,
    /** 一盏灯，黑夜里亮着 */
    lampOne: scene((v, now) => { S.sky('night', v, now, { sun: null, hills: ['#28305a', '#20274b'], y: 196 }); lens(v, 0.8, () => G.town(v, 224, { time: 'night', lit: 0 })); }, ({ now }) => { glow(200, 130, 190, 0.5); box(150, 172, 100, 90, '#4a4a6e'); G.merlons(150, 250, 172, 0.9, '#4a4a6e'); box(182, 112, 36, 62, '#2a2540'); box(176, 104, 48, 9, '#5f5f88', 2); S.oil(198, 168, 1.9, now, 1); }),
    /** 宫里：有人报信，王站起来 */
    hunt: scene((v, now) => court(v, now, { time: 'dusk' }), ({ now }) => { person('solomonold', 300, 192, { face: -1, k: 1.05, lean: 0.1, h1: [36, -66 + Math.sin(now * 4) * 3], h2: [8, -42] }); person('courtier2', 176, 242, { lean: 0.26, h1: [26, -52] }); person('kguard', 130, 242, { step: now * 5, face: -1 }); person('kguard', 88, 242, { step: now * 5 + 1, face: -1 }); limb([[116, 200], [116, 118]], '#8a5a34', 2.6); limb([[74, 200], [74, 118]], '#8a5a34', 2.6); }),
    /** 夜里逃往埃及，背着一包布 */
    night: scene((v, now) => desert(v, now, 'night'), ({ s, now }) => { const x = 130 + s * 9; person('jeroyoung', x, 254, { k: 1.06, step: now * 7, lean: 0.2, h1: [10, -72], h2: [4, -66] }); put(x - 16, 184, 1, () => { oval(0, 0, 17, 13, '#a08a68', -0.3); limb([[-10, 5], [8, -8]], '#f4e7bd', 4); limb([[8, -10], [20, -8]], '#7f6c4e', 3); }); }),
    /** 有人把他的事写下来 */
    book: scene((v, now) => G.chamber(v, now, { time: 'dusk', bed: 0 }), ({ now }) => { const w = Math.sin(now * 6) * 5; box(168, 214, 130, 8, '#8f5634', 2); for (const x of [176, 284]) box(x, 220, 7, 42, '#6d3f27'); G.stool(150, 262); person('scribe', 146, 262, { sit: 1, seat: 24, k: 1.04, lean: 0.2, nod: 0.3, h1: [44 + w, -58], h2: [32, -54] }); put(222, 212, 1.15, () => { box(-32, -5, 64, 7, '#efe0bb', 2); for (let n = 0; n < 5; n++) limb([[-28 + n * 11, -3], [-21 + n * 11, -3]], 'rgba(100,70,50,.55)', 1.4); for (const e of [-1, 1]) oval(e * 34, -4, 6, 6, '#d9c295'); }); limb([[194 + w, 203], [202 + w, 186]], '#e8c27a', 2.2); for (let n = 0; n < 5; n++) { const x = 324 + (n % 3) * 20 + (n > 2 ? 10 : 0), y = 254 - (n > 2 ? 16 : 0); oval(x, y, 10, 9, '#e6d5a8'); oval(x, y, 5, 4.4, '#c9b27c'); } S.oil(286, 214, 0.9, now, 1); }),
    /** 大卫城里的墓，人们站着 */
    tomb: scene((v, now) => { S.sky('dusk', v, now, { sun: [80, 128, 19], hills: ['#7f4d68', '#64405f'], y: 170 }); lens(v, 1, () => { poly([[-1500, 1000], [-1500, 120], [60, 110], [200, 72], [330, 84], [520, 130], [1900, 150], [1900, 1000]], '#a07f66'); poly([[210, 236], [214, 150], [240, 124], [272, 124], [296, 150], [300, 236]], '#8a6a55'); poly([[224, 236], [226, 158], [246, 138], [266, 138], [284, 158], [286, 236]], '#2a1d28'); oval(318, 208, 31, 31, '#c0a182'); oval(314, 206, 26, 27, '#d0b394'); S.flat(236, '#8f6f58'); }); }, ({ now }) => { person('rehoboam', 176, 250, { nod: 0.24, k: 1.03 }); for (const [w, x] of [['courtier2', 132], ['courtier', 98], ['w2', 62], ['elder', 28], ['w4', -8]]) person(w, x, 252, { nod: 0.24, breath: Math.sin(now + x) * 0.4 }); person('kguard', 372, 250, { face: -1, nod: 0.18 }); }),
    /** 空宝座；罗波安走上来 */
    empty: scene((v, now) => court(v, now, { time: 'dawn' }), ({ now, p, B }) => { const t = G.tone('dawn'); if (B.p.x > 100) person('rehoboam', p.x, stepY(p.x), { k: 1.03, step: goes(B, p, 'x') ? now * 3 : null, nod: -0.06 }); }),
    /** 埃及，灯下，一个人数布 */
    count: scene((v, now) => { wash(['#241a30', '#4a3240', '#6d4a48']); lens(v, 1, () => { box(-1600, 238, 3600, 1100, '#6b4a42'); box(-1600, 238, 3600, 3, '#4a322e'); box(52, 60, 74, 80, '#33253a', 2); box(58, 66, 62, 68, '#1c2654'); poly([[60, 134], [82, 100], [104, 134]], '#33406f'); oval(102, 84, 5, 5, '#f1ecd8'); }); glow(280, 170, 170, 0.5, '255,190,110'); }, ({ now, p }) => { person('jeroyoung', 150, 258, { sit: 1, seat: 14, legs: 'cross', k: 1.12, nod: 0.26, lean: 0.16, h1: [44 + Math.sin(now * 3) * 3, -22], h2: [30, -20] }); poly([[180, 246], [316, 246], [322, 282], [160, 282]], '#a08a68'); const N = Math.floor(p.n + 0.01); for (let n = 0; n < N; n++) cloth(196 + (n % 5) * 24 - Math.floor(n / 5) * 6, 256 + Math.floor(n / 5) * 15, 0.68, (RN[n] - 0.5) * 0.3, 0); G.lampstand(346, 262, 74, now, 1); }),
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
