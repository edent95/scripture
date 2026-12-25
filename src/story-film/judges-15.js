// 《士师记》第 15 章，「讲成故事」的写法：参孙带着小山羊去看妻子，门不开；他烧麦田，他们烧人，他又打回去；最后一千人倒下，他一个人渴得跪在地上，头一回开口求。
// 端正：狐狸只是远处跑动的火点；烧死、杀戮都不画，只画烧黑的门、倒下的矛。镜头：p 里的 cx、cy、z。参孙和他的辫子在 samson-stage.js。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';
import { SAMSON, beards, samsonStage } from './samson-stage.js';

const lord = (cloth, shade, sash, turban) => ({ skin: '#96603c', hair: '#1d1518', top: cloth, edge: '#f4cf7d', cloth, shade, sash, turban, crown: 1, gown: 1 });
const MORE = { ...SAMSON, lord1: lord('#6b3f7f', '#50305f', '#f0b451', '#d9b46a'), lord2: lord('#2f6f78', '#22545b', '#e0b060', '#c2563a'), lord3: lord('#8c3a4a', '#6b2b38', '#f4cf7d', '#e0c890') };
const ROPE = '#d9c08a', ROPE2 = '#a88c56', CHAR = '#2b2226', BONE = '#efe6cf', BONE2 = '#c9bb98';

const DOOR = { cx: 60, cy: 130, z: 0.8, x: -70, f: 1, goat: 1, sis: 0, talk: 0, burnt: 0, nod: 0, look: 0 };
const FIELD = { cx: 200, cy: 140, z: 0.9, x: 120, light: 0, run: 0, burn: 0, ash: 0 };
const ROCK = { cx: 220, cy: 110, z: 0.7, night: 0, sit: 1, x: 150, crowd: 0, hands: 0, bound: 0, go: 0, talk: 0, nod: 0 };
const LEHI = { cx: 200, cy: 130, z: 0.8, x: 40, bound: 1, light: 0, snap: 0, bone: 0, fight: 0, done: 0, throwed: 0, kneel: 0, up: 0, water: 0, drink: 0, nod: 0, sing: 0, night: 0 };
const START = {
  door: DOOR, doorB: { ...DOOR, burnt: 1, x: 30, cx: 120, goat: 0 },
  wild: { cx: 150, cy: 130, z: 0.8, x: 60 }, bind: { cx: 200, cy: 150, z: 1.2 },
  field: FIELD, fieldA: { ...FIELD, ash: 1, x: 900 }, hill: { cx: 230, cy: 120, z: 0.8 }, march: { cx: 150, cy: 130, z: 0.9 }, feast: { cx: 200, cy: 150, z: 1.3 }, clash: { cx: 160, cy: 130, z: 0.8, x: -20 },
  rock: ROCK, rockC: { ...ROCK, crowd: 1, sit: 0, x: 168 }, rockH: { ...ROCK, crowd: 1, sit: 0, x: 196, cx: 230, cy: 170, z: 1.6 },
  camp: { cx: 180, cy: 110, z: 0.65, talk: 0, ans: 0 }, campT: { cx: 270, cy: 150, z: 1.4, talk: 0, ans: 1 },
  lehi: LEHI, judge: { cx: 200, cy: 120, z: 0.8 }, table: { cx: 200, cy: 130, z: 0.9 },
};
export const BEATS = chain(START, [
  ['到了割麦子的时候', 'door', 8, { cx: 130, cy: 130, z: 0.85, x: 96 }],
  ['山羊是带给妻子的', 'door', 7, { cx: 116, cy: 172, z: 2.1 }],
  ['我要进内室去见我的妻子', 'door', 6, { cx: 200, cy: 156, z: 1.35, x: 178, talk: 1 }],
  ['她的父亲站在门口', 'door', 5, { cx: 262, cy: 160, z: 1.9, talk: 0 }],
  ['我心想你一定是恨透了她', 'door', 6, { cx: 222, cy: 156, z: 1.6, talk: -1 }],
  ['参孙愣住了', 'door', 5, { cx: 190, cy: 148, z: 2.6, talk: 0, nod: 0.1 }],
  ['父亲赶紧往下说', 'door', 7, { cx: 250, cy: 118, z: 1.25, talk: -1, sis: 1, nod: 0 }],
  ['参孙把小山羊放在地上', 'door', 6, { cx: 216, cy: 206, z: 2.3, talk: 0, goat: 0, sis: 1, nod: 0.25 }],
  ['说完他就走了', 'door', 7, { cx: 110, cy: 128, z: 0.85, x: -60, f: -1, nod: 0.05 }],
  ['他到野地里去捉狐狸', 'wild', 7, { cx: 190, cy: 140, z: 0.95, x: 150 }],
  ['在两条尾巴中间绑上一个火把', 'bind', 7, { cx: 200, cy: 150, z: 1.5 }],
  ['天黑了。他蹲在田边', 'field', 6, { cx: 150, cy: 184, z: 1.7, light: 1 }],
  ['一百五十个火点冲进麦田', 'field', 8, { cx: 300, cy: 140, z: 0.75, run: 1 }],
  ['堆好的禾捆着了', 'field', 7, { cx: 420, cy: 130, z: 0.85, burn: 1 }],
  ['参孙站在坡上', 'hill', 7, { cx: 200, cy: 140, z: 1.25 }],
  ['第二天，田是黑的', 'fieldA', 7, { cx: 220, cy: 150, z: 1.05 }],
  ['是亭拿人的女婿参孙', 'fieldA', 6, { cx: 262, cy: 160, z: 1.8 }],
  ['他们没有先去找参孙', 'march', 7, { cx: 230, cy: 138, z: 1.1 }],
  ['婚宴那几天，就有人', 'feast', 8, { cx: 196, cy: 158, z: 1.75 }],
  ['参孙赶到的时候', 'doorB', 7, { cx: 190, cy: 150, z: 1.15, x: 176, burnt: 1, goat: 0, nod: 0.3 }],
  ['你们既然做这样的事', 'doorB', 6, { cx: 184, cy: 142, z: 2.5, nod: -0.05, look: 1 }],
  ['他冲进他们中间', 'clash', 7, { cx: 200, cy: 140, z: 1, x: 150 }],
  ['打完了，他一个人往山里走', 'rock', 7, { cx: 190, cy: 90, z: 0.72, night: 0.3 }],
  ['他说过，然后就罢手', 'rock', 6, { cx: 152, cy: 162, z: 2, night: 0.9, nod: 0.25 }],
  ['非利士人没有罢手', 'camp', 7, { cx: 280, cy: 130, z: 0.85 }],
  ['犹大人吓坏了', 'camp', 5, { cx: 160, cy: 158, z: 1.6, talk: 1 }],
  ['我们上来是要捆绑参孙', 'camp', 7, { cx: 246, cy: 156, z: 1.5, talk: 0, ans: 1 }],
  ['石缝外面响起了脚步声', 'rockC', 8, { cx: 330, cy: 124, z: 0.75, x: 186 }],
  ['你不知道非利士人在统治我们吗', 'rockC', 7, { cx: 262, cy: 156, z: 1.55, talk: 1 }],
  ['他们怎样对我，我就怎样对他们', 'rockC', 5, { cx: 196, cy: 146, z: 2.4, talk: 0 }],
  ['两边说的，差不多是', 'campT', 6, { cx: 300, cy: 150, z: 1.9 }],
  ['前排的人手里拿着两条新绳子', 'rockH', 7, { cx: 276, cy: 184, z: 2.5 }],
  ['三千张脸都对着参孙', 'rockH', 7, { cx: 400, cy: 150, z: 1.05 }],
  ['我们只是要捆绑你', 'rockH', 6, { cx: 244, cy: 158, z: 1.6, talk: 1 }],
  ['参孙把两只手伸了出来', 'rockH', 5, { cx: 226, cy: 176, z: 2.7, hands: 1, talk: 0 }],
  ['绳子一圈一圈绕上去', 'rockH', 8, { cx: 240, cy: 160, z: 1.4, hands: 1, bound: 1 }],
  ['到了利希。非利士人看见他', 'lehi', 8, { cx: 220, cy: 136, z: 0.85, x: 130 }],
  ['耶和华的灵猛地降在他身上', 'lehi', 6, { cx: 150, cy: 136, z: 1.3, light: 1 }],
  ['就像烧过的亚麻一样', 'lehi', 7, { cx: 142, cy: 186, z: 1.9, snap: 1, bound: 0, light: 0.6 }],
  ['呼喊声停了', 'lehi', 4, { cx: 372, cy: 150, z: 1.25, light: 0.2 }],
  ['土里有一块新鲜的驴腮骨', 'lehi', 6, { cx: 172, cy: 192, z: 1.9, bone: 1, light: 0 }],
  ['他就用这块骨头', 'lehi', 7, { cx: 230, cy: 138, z: 0.95, fight: 1, x: 190 }],
  ['太阳偏西了', 'lehi', 7, { cx: 200, cy: 110, z: 0.68, fight: 0, done: 1 }],
  ['用驴腮骨，堆成一堆', 'lehi', 7, { cx: 196, cy: 142, z: 1.8, sing: 1 }],
  ['没有人应他', 'lehi', 6, { cx: 270, cy: 130, z: 1, sing: 0, throwed: 1 }],
  ['参孙舔了舔嘴唇', 'lehi', 5, { cx: 196, cy: 142, z: 2.8, nod: 0.2 }],
  ['他渴得站不住了', 'lehi', 6, { cx: 200, cy: 176, z: 1.5, kneel: 1, nod: 0.45 }],
  ['他跪下来，向耶和华呼求', 'lehi', 6, { cx: 200, cy: 100, z: 0.8, up: 0.5, nod: 0 }],
  ['是你把这大拯救交在', 'lehi', 8, { cx: 200, cy: 170, z: 2.2, up: 1, nod: -0.3 }],
  ['他说完了，嗓子', 'lehi', 5, { cx: 220, cy: 60, z: 0.6, up: 0, nod: 0.5, night: 0.35 }],
  ['上帝把利希那里的凹处劈开', 'lehi', 7, { cx: 268, cy: 212, z: 2, water: 1, nod: 0.1 }],
  ['参孙扑过去', 'lehi', 7, { cx: 246, cy: 200, z: 1.9, drink: 1, x: 214, night: 0.5 }],
  ['慢慢地，他坐直了', 'lehi', 7, { cx: 230, cy: 140, z: 1.05, drink: 0, up: 0, nod: -0.15, night: 0.95 }],
  ['往后二十年', 'judge', 7, { cx: 206, cy: 146, z: 1.2 }],
  ['绳子捆不住他，一千个人', 'table', 8, { cx: 200, cy: 158, z: 1.5 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, beards(K, MORE)), { poly, limb, box, oval, glow, fade, put, wash, lens, person, blaze, oil, cam, stars, ridge, flat, sky, house, palm, bush, rock, sheep, wheat, tree, soldier, banner, dust, above } = S, { samson } = samsonStage(S);
  const dim = (a, c = '14,14,48') => { if (a > 0.01) { g.fillStyle = `rgba(${c},${a})`; g.fillRect(-1600, -900, 3800, 2400); } };
  const kid = (x, y, k, now, face = 1) => sheep(x, y, k, now, '#c98f5a', face);
  const mod = (x) => ((x % 1) + 1) % 1;
  /** 远处站着的一群人（没有兵器） */
  const CO = ['#a08358', '#6f7f8a', '#8a5a4a', '#b9a070', '#5f7f6a', '#7a6a8a'];
  const crowd = (x0, y0, cols, rows, dx, dy, k, now, cs = CO) => { for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const i = (r * 31 + c * 7) % 300, x = x0 + c * dx + (r % 2) * dx * 0.5 + RN[i] * dx * 0.3, kk = k * (1 + r * 0.09), y = y0 + r * dy + RN[i + 9] * 3 + Math.sin(now * 1.2 + i) * 0.4; box(x - 3.6 * kk, y - 19 * kk, 7.2 * kk, 19 * kk, cs[i % cs.length], 3 * kk); oval(x, y - 22.4 * kk, 3.3 * kk, 3.6 * kk, '#a0683f'); poly([[x - 3.6 * kk, y - 23 * kk], [x, y - 27 * kk], [x + 3.6 * kk, y - 23 * kk]], cs[(i + 2) % cs.length]); } };
  const host = (x0, y0, cols, rows, dx, dy, k, up = 0, now = 0) => { for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const i = (r * 17 + c * 5) % 300, x = x0 + c * dx + (r % 2) * dx * 0.5; soldier(x, y0 + r * dy - Math.abs(Math.sin(now * 7 + i)) * 4 * up, k * (1 + r * 0.1), ['#3f8f93', '#a8485a', '#c9a45c'][i % 3], '#a0653f'); } };
  /** 倒在地上的矛和圆盾 */
  const fallen = (x0, x1, y, n) => { for (let i = 0; i < n; i++) { const x = x0 + RN[i + 40] * (x1 - x0), yy = y + RN[i + 70] * 40, r = (RN[i + 90] - 0.5) * 0.7; if (n > 20 && Math.abs(x - 200) < 62) continue; if (i % 4 === 0) { limb([[x, yy], [x + 10 * r, yy - 40]], '#c9a873', 2.4); poly([[x + 10 * r - 3, yy - 39], [x + 10 * r + 3, yy - 39], [x + 13 * r, yy - 50]], '#cfd2d4'); } else if (i % 4 === 2) { oval(x, yy, 13, 5, '#8c3f3a'); oval(x, yy - 1.4, 9, 3, '#d9a24a'); } else { limb([[x - 24, yy], [x + 24, yy + r * 12]], '#b8935c', 2.4); poly([[x + 23, yy + r * 12 - 3], [x + 23, yy + r * 12 + 3], [x + 34, yy + r * 16]], '#cfd2d4'); } } };
  const jaw = (x, y, k, rot = 0) => put(x, y, k, () => { g.beginPath(); g.moveTo(-26, -3); g.quadraticCurveTo(-4, 7, 15, 3); g.quadraticCurveTo(20, -8, 17, -22); g.lineTo(28, -24); g.quadraticCurveTo(32, 2, 20, 11); g.quadraticCurveTo(-4, 15, -28, 3); g.closePath(); g.fillStyle = BONE2; g.fill(); g.beginPath(); g.moveTo(-26, -3); g.quadraticCurveTo(-4, 6, 15, 2); g.quadraticCurveTo(20, -8, 17, -22); g.lineTo(24, -23); g.quadraticCurveTo(28, 0, 18, 8); g.quadraticCurveTo(-4, 11, -27, 0); g.closePath(); g.fillStyle = BONE; g.fill(); for (let n = 0; n < 6; n++) box(-22 + n * 5.4, -5 + Math.sin(n * 0.5) * 3.6, 4, 5, '#fbf5e6', 1); }, rot);
  /** 身上一道一道的绳子。和参孙同一个原点、同一个大小 */
  const wrapped = (x, y, f, n0) => put(x, y, 1.1, () => { for (let n = 0; n < 6; n++) { const u = cl(n0 * 6 - n); if (u <= 0) continue; const yy = -46 - n * 5.4; limb([[-13, yy + 1.4], [lerp(-13, 14, u), yy - 1.4]], ROPE2, 4); limb([[-13, yy + 0.6], [lerp(-13, 14, u), yy - 2.2]], ROPE, 2.6); } }, 0, f);
  const wall = (x, y, w, h, c, d) => { box(x, y, w, h, c); for (let n = 0; n < 16; n++) box(x + 8 + RN[n + 20] * (w - 34), y + 8 + RN[n + 40] * (h - 20), 18, 4, d, 1); };
  const all = {
    /** 亭拿，妻子的家 */
    door({ s, now, p, B }) {
      const v = cam(p, now), b = p.burnt > 0.5, br = Math.sin(now * 1.3) * 0.5, walk = Math.abs(p.x - B.p.x) > 3;
      if (b) sky('storm', v, now, { hills: ['#5a5560', '#4a444e'], y: 200 }); else sky('day', v, now, { sun: [330, 30, 14], hills: ['#a9b08a', '#97995f'], y: 200 });
      lens(v, 0.7, () => { for (const [x, k] of [[-190, 0.9], [-120, 1.1], [470, 1.2], [560, 1]]) house(x, 220, k, 0, b ? '#8f8478' : '#d8bd92', b ? '#776d63' : '#b99b70'); if (!b) wheat(-420, 60, 222, 26, now); });
      lens(v, 1, () => {
        flat(222, b ? '#6d635c' : '#c9a873'); poly([[-1500, 238], [330, 234], [1900, 238], [1900, 268], [330, 262], [-1500, 292]], b ? '#7d7269' : '#dcc08e');
        if (!b) {
          wall(206, 60, 190, 172, '#dcc196', 'rgba(110,76,46,.18)'); box(360, 60, 36, 172, '#c2a274'); box(196, 50, 210, 14, '#b08e60', 2); limb([[210, 64], [210, 46]], '#7a5a3a', 3); limb([[390, 64], [390, 46]], '#7a5a3a', 3);
          box(244, 128, 56, 106, '#6b4a34', 3); box(249, 133, 46, 101, '#33241f', 2);
          // 楼上的小窗：后来妹妹在那里往下看
          box(306, 82, 38, 36, '#6b4a34', 2); g.save(); g.beginPath(); g.rect(310, 86, 30, 28); g.clip(); box(310, 86, 30, 28, '#33241f'); if (p.sis > 0.02) person('woman2', 326 + 24 * (1 - p.sis), 186, { face: -1, k: 0.9, nod: 0.25 }); g.restore(); limb([[306, 118], [344, 118]], '#8a6442', 4);
          S.jar(226, 236, 0.8); S.jar(320, 236, 1, '#b0653a'); bush(362, 238, 0.9);
          const t = p.talk < 0 ? -p.talk : 0; person('timnahfather', 270, 236, { face: -1, breath: br, lean: 0.05 * t, h1: t > 0.02 ? [lerp(6, 28, t), lerp(-40, -60 + Math.sin(now * 2) * 3, t)] : [16, -58], h2: [lerp(-12, 22, t), lerp(-52, -50, t)] });
        } else {
          poly([[210, 232], [210, 120], [226, 104], [238, 128], [246, 126], [246, 232]], '#3a3033'); poly([[300, 232], [300, 118], [316, 132], [330, 96], [352, 140], [372, 128], [390, 170], [394, 232]], '#332a2e'); box(244, 124, 7, 108, CHAR); box(296, 132, 7, 100, CHAR); limb([[250, 210], [298, 176]], CHAR, 8); limb([[262, 234], [330, 206]], '#1f191c', 8); poly([[214, 236], [250, 222], [300, 226], [352, 220], [396, 238]], '#4a4144');
          for (let n = 0; n < 9; n++) { const u = mod(now * 0.09 + n / 9), x = 236 + RN[n] * 140; oval(x + u * 34 + Math.sin(now + n) * 5, 210 - u * 200, 9 + u * 26, 7 + u * 17, `rgba(190,184,186,${0.2 * (1 - u) * Math.min(1, u * 6)})`); } for (let n = 0; n < 7; n++) oval(246 + RN[n + 5] * 130, 228 + RN[n] * 5, 2.4, 1.4, `rgba(255,130,60,${0.45 + 0.4 * Math.sin(now * 2 + n)})`);
          poly([[196, 238], [300, 234], [330, 244], [250, 252], [200, 249]], '#8d8380'); for (let n = 0; n < 6; n++) { const x = 206 + n * 15, y = 246 - (n % 2) * 6; oval(x, y, 2.8, 1.5, '#3f3737', -0.3); oval(x + 0.8, y + 2.7, 2.8, 1.5, '#3f3737', 0.1); }
        }
        const f = p.f < 0 ? -1 : 1, gt = p.goat, hold = gt > 0.4;
        if (!hold && !b) { box(236, 216, 4, 24, '#8a6442'); limb([[238, 222], [226, 238], [224, 226]], ROPE, 1.8); kid(214, 243, 0.85, now, p.x < 120 ? -1 : 1); }
        const L = p.look, t = Math.max(0, p.talk);
        samson(p.x, 240, { now, face: f, breath: br * (1 + 2 * L), nod: p.nod, lean: gt > 0.05 && gt < 0.95 ? 0.55 * Math.sin(Math.PI * gt) : 0.03, step: walk ? now * 6 : null, h1: hold ? [18, -48] : b ? [lerp(8, 20, L), lerp(-40, -58, L)] : null, h2: hold ? [22, -40 + t * 0] : b && L > 0.1 ? [17, -54] : null });
        if (hold) { kid(p.x + f * 20, 240 - lerp(12, 40, ramp(gt, 0.4, 1)), 0.8, now, f); limb([[p.x + f * 4, 240 - 62], [p.x + f * 13, 240 - 47], [p.x + f * 27, 240 - 47]], '#a2653d', 7.4); }
      });
    },
    /** 野地：远处一只只小小的狐狸 */
    wild({ s, now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [300, 150, 16], hills: ['#8a5a6a', '#6d4a58'], y: 196 });
      lens(v, 0.8, () => { ridge(214, 10, '#7a6048', 0.02, 2); for (let n = 0; n < 13; n++) { const x = 40 + ((n * 97 + now * (26 + (n % 3) * 9)) % 620), y = 214 + (n % 4) * 6, r = Math.sin(now * 9 + n) * 2; put(x, y, 0.62, () => { limb([[-9, -5], [-9 - r, 0]], '#4a2618', 2); limb([[7, -5], [7 + r, 0]], '#4a2618', 2); oval(0, -8, 11, 4.6, '#b8572c'); poly([[9, -11], [15, -17], [23, -9], [12, -6]], '#b8572c'); poly([[-9, -9], [-24, -14], [-30, -9], [-22, -5], [-9, -6]], '#c96a38'); oval(-28, -9, 3.6, 2.6, '#f2e6cf'); }); } });
      lens(v, 1, () => { flat(232, '#5d4a3c'); for (const [x, k] of [[-120, 1.2], [20, 0.8], [250, 0.9], [350, 1.3], [470, 1]]) bush(x, 238, k, '#566048'); for (const [x, k] of [[90, 0.6], [410, 0.9], [-60, 1]]) rock(x, 246, k, '#8a6f5c', '#6d5648'); samson(p.x, 244, { now, face: 1, lean: 0.62, step: now * 4, h1: [42, -34], h2: [34, -28] }); for (let n = 0; n < 30; n++) { const x = -300 + n * 34; limb([[x, 262], [x + Math.sin(now + n) * 3, 250]], '#7f7a4c', 2.4); } });
    },
    /** 近看：两只手把火把绑紧 */
    bind({ s, now, p }) {
      const v = cam(p, now); wash(['#3a2748', '#6d4058', '#a85f50']); lens(v, 0.5, () => { flat(196, '#4f3a3c'); for (let n = 0; n < 9; n++) put(-90 + n * 70, 214 + (n % 2) * 8, 1, () => { limb([[0, 0], [26, -9]], '#7a5636', 6); oval(29, -10, 9, 6, '#3f3230', -0.3); }); });
      lens(v, 1, () => {
        const t = now * 1.6, q = Math.sin(t) * 7, tail = (d) => put(200, 176, 1, () => { g.beginPath(); g.moveTo(-6, -9); g.bezierCurveTo(60, -36, 130, -32, 260, 6 + Math.sin(now * 2 + d) * 4); g.lineTo(260, 40); g.bezierCurveTo(130, 26, 60, 22, -6, 9); g.closePath(); g.fillStyle = '#b8572c'; g.fill(); poly([[-8, -8], [34, -19], [26, -4], [38, 4], [26, 10], [-8, 9]], '#f2e6cf'); for (let n = 0; n < 5; n++) limb([[70 + n * 34, -14 + n * 3], [92 + n * 34, -8 + n * 5]], '#9a4422', 3); }, 0, d);
        tail(-1); tail(1);
        limb([[200, 206], [200, 96]], '#7a5636', 12); limb([[197, 204], [197, 98]], '#93693f', 4); poly([[184, 104], [188, 58], [200, 48], [212, 58], [216, 104]], '#4a3a36'); for (let n = 0; n < 4; n++) limb([[186, 98 - n * 11], [214, 91 - n * 11]], '#6b5650', 4);
        for (let n = 0; n < 5; n++) { limb([[184, 184 - n * 5], [216, 180 - n * 5]], ROPE2, 5); limb([[184, 183 - n * 5], [216, 179 - n * 5]], ROPE, 3); }
        const hand = (x, y, d) => { limb([[x + d * 120, y + 110], [x + d * 46, y + 44], [x, y]], '#a2653d', 26); limb([[x + d * 44, y + 42], [x + d * 58, y + 58]], '#7a2f2a', 28); oval(x - d * 3, y - 3, 17, 14, '#a2653d'); for (let n = 0; n < 4; n++) limb([[x - d * 4, y - 10 + n * 6], [x - d * 20, y - 9 + n * 5]], n % 2 ? '#a2653d' : '#955a35', 6.4); };
        limb([[216, 164], [246 + q, 172 - q]], ROPE, 3.4); hand(258 + q, 178 - q, 1); hand(150, 188, -1);
      });
    },
    /** 麦田：夜里放火，第二天一片黑 */
    field({ s, now, p, B }) {
      const v = cam(p, now), ash = p.ash > 0.5, bn = p.burn;
      if (ash) sky('storm', v, now, { hills: ['#6b6468', '#565055'], y: 200 }); else { sky('night', v, now, { sun: [80, 10, 11], hills: ['#3d3a66', '#332f58'], y: 200 }); fade(bn * 0.7, () => wash(['#1a0f24', '#5a2230', '#b84f30'])); lens(v, 0.45, () => ridge(200, 17, '#3a2238', 0.017, 4)); }
      lens(v, 1, () => {
        poly([[330, 214], [470, 176], [640, 160], [1900, 150], [1900, 400], [330, 400]], ash ? '#4c4548' : bn > 0.3 ? '#4a2c30' : '#2f2f52'); for (let n = 0; n < 7; n++) { const x = 420 + n * 58, y = 196 - n * 6; if (ash) { limb([[x, y], [x + 2, y - 34]], '#241d20', 6); limb([[x + 1, y - 26], [x - 13, y - 44]], '#241d20', 3.4); limb([[x + 1, y - 28], [x + 15, y - 46]], '#241d20', 3.4); } else tree(x, y, 0.55, bn > 0.4 ? '#4a4a38' : '#2c4a4c', bn > 0.4 ? '#3a382e' : '#223a40'); }
        flat(214, ash ? '#3a3336' : '#4a3f52');
        if (ash) { for (let n = 0; n < 100; n++) { const x = -420 + n * 13, y = 222 + RN[n] * 14; limb([[x, y], [x + (RN[n + 100] - 0.5) * 7, y - 8 - RN[n + 60] * 8]], '#1f191c', 2.2); } }
        else { g.save(); wheat(-420, 900, 230, 42, now); g.restore(); fade(0.42 * (1 - bn * 0.6), () => box(-420, 168, 1320, 66, '#1a1c44')); }
        flat(ash ? 236 : 234, ash ? '#4d4447' : '#3a3150');
        for (const x of [290, 330, 372]) { if (ash) poly([[x - 16, 238], [x - 5, 224], [x + 8, 228], [x + 17, 238]], '#1f191c'); else put(x, 238, 0.8, () => { for (let n = 0; n < 7; n++) { const u = (n - 3) / 3; limb([[u * 10, 0], [u * 4, -24], [u * 17, -56 + Math.abs(u) * 7]], '#a8803c', 4.4); oval(u * 18, -60 + Math.abs(u) * 8, 3, 7, '#c49c50', u * 0.5); } limb([[-7, -24], [7, -24]], '#6d4a34', 4); }); }
        if (!ash) {
          // 跑着的火点：两只狐狸尾巴对尾巴，中间一支火把，远远的只看得见火
          const run = p.run; if (run > 0.02) for (let n = 0; n < 58; n++) { const sp = 40 + RN[n] * 70, d = n % 3 ? 1 : -0.7, x = 170 + (mod((s * sp * d + RN[n + 60] * 900) / 900) * 900 - 280) * run, y = 198 + RN[n + 120] * 42 + Math.sin(now * 7 + n * 2) * 3, f = 0.7 + 0.3 * Math.sin(now * 9 + n); if (n < 14) glow(x, y - 6, 30, 0.5 * run); oval(x - 6, y, 4, 2, 'rgba(30,16,24,.8)'); oval(x + 6, y, 4, 2, 'rgba(30,16,24,.8)'); poly([[x - 4, y - 2], [x + 4, y - 2], [x + Math.sin(now * 8 + n) * 2 - d * 3, y - 19 * f]], '#ff9a3c'); oval(x, y - 5, 2.8, 4.4, '#ffe9a8'); }
          if (bn > 0.02) for (let n = 0; n < 17; n++) { const u = cl(bn * 1.7 - (n % 6) * 0.13), x = -60 + n * 46; blaze(x, n > 9 ? 236 - (n - 9) * 9 : 238, 46, u * (44 + RN[n] * 40), now + n, Math.min(1, u * 2)); }
          if (bn > 0.2) for (let n = 0; n < 34; n++) { const u = mod(now * 0.3 + RN[n]); oval(-60 + RN[n + 30] * 760 + u * 40, 210 - u * 230, 1.6, 1.6, `rgba(255,180,90,${bn * (1 - u)})`); }
          const l = p.light; if (p.x < 800 && bn < 0.5 && run < 0.6) { glow(p.x + 44, 212, 120, 0.7 * l, '255,170,90'); samson(p.x, 244, { now, sit: 1, seat: 18, lean: 0.3, nod: 0.1, h1: [38, -28], h2: [30, -20] }); limb([[p.x + 34, 226], [p.x + 54, 202]], '#7a5636', 5); oval(p.x + 56, 200, 7, 7, '#3f3230'); if (l > 0.05) blaze(p.x + 56, 199, 14, 26 * l, now); }
        } else {
          const br = Math.sin(now * 1.2) * 0.5; person('phil1', 196, 246, { face: 1, breath: br, h1: [26, -62], h2: [18, -50] }); person('phil3', 252, 248, { face: 1, nod: 0.4, breath: br }); person('phil2', 304, 246, { face: -1, breath: br, h1: [B.p.z > 1.5 ? 34 : 14, -66 + Math.sin(now * 2) * 2] }); person('lord2', 120, 246, { face: 1, breath: br }); person('phil1', 372, 244, { face: -1, k: 0.96, nod: 0.3 });
          for (let n = 0; n < 6; n++) { const u = mod(now * 0.07 + n / 6); oval(-20 + n * 90 + u * 30, 228 - u * 160, 8 + u * 24, 6 + u * 14, `rgba(180,176,180,${0.2 * (1 - u) * Math.min(1, u * 6)})`); }
        }
      });
    },
    /** 坡上：参孙看着下面烧 */
    hill({ now, p }) {
      const v = cam(p, now); wash(['#160d24', '#4a1f33', '#a8452e', '#e88a44']); lens(v, 0.2, () => { for (let n = 0; n < 9; n++) { const x = -260 + n * 110 + Math.sin(now * 0.2 + n) * 10; oval(x, 20 + RN[n] * 60, 90, 26, 'rgba(40,20,36,.45)'); } }); lens(v, 0.35, () => ridge(176, 16, '#3a1c30', 0.015, 2));
      lens(v, 0.6, () => { flat(184, '#3f2028'); for (let n = 0; n < 16; n++) blaze(-150 + n * 48, 204 + (n % 3) * 9, 40, 34 + RN[n] * 32, now + n); for (let n = 0; n < 30; n++) { const u = mod(now * 0.22 + RN[n]); oval(-120 + RN[n + 30] * 700 + u * 60, 190 - u * 220, 1.7, 1.7, `rgba(255,190,100,${1 - u})`); } });
      lens(v, 1, () => { poly([[-1500, 200], [60, 224], [190, 236], [320, 262], [520, 320], [1900, 900], [-1500, 900]], '#241628'); for (let n = 0; n < 22; n++) { const x = -260 + n * 24; const y = x < 60 ? 222 : 224 + (x - 60) * 0.1; limb([[x, y + 4], [x + 3 + Math.sin(now * 2 + n) * 2, y - 8]], '#3a2436', 2.4); } glow(230, 170, 120, 0.4, '255,140,70'); samson(170, 240, { now, face: 1, breath: Math.sin(now) * 0.6, rim: 0.5, rimC: '255,140,70' }); });
    },
    /** 他们举着火把往亭拿去。远远的 */
    march({ now, p }) {
      const v = cam(p, now); wash(['#1a1630', '#4a2a48', '#8f4a48', '#c97850']); lens(v, 0.12, () => stars(0.4, now)); lens(v, 0.4, () => ridge(196, 22, '#3f2a44', 0.012, 1));
      lens(v, 1, () => { for (const [x, k, l] of [[330, 1, 1], [392, 1.2, 0], [456, 0.9, 1], [520, 1.1, 0]]) house(x, 214, k, l, '#6a5058', '#54404a'); poly([[-1500, 250], [120, 226], [300, 212], [1900, 206], [1900, 900], [-1500, 900]], '#2a1c30'); for (let n = 0; n < 16; n++) { const x = -40 + n * 19, y = 236 - Math.max(0, x + 40) * 0.075, k = 1.5, q = Math.sin(now * 6 + n) * 1.2; limb([[x - 2 - q, y], [x, y - 9]], '#120c1a', 3); limb([[x + 2 + q, y], [x, y - 9]], '#120c1a', 3); box(x - 4, y - 24, 8, 17, '#120c1a', 3); oval(x, y - 28, 3.8, 4.2, '#120c1a'); if (n % 2 === 0) { limb([[x + 3, y - 18], [x + 9, y - 36]], '#120c1a', 2); blaze(x + 9, y - 36, 7 * k, 13, now + n); } } });
    },
    /** 婚宴那几天：有人吓唬她 */
    feast({ now, p }) {
      const v = cam(p, now), br = Math.sin(now * 2.2) * 0.6; wash(['#2c1a2c', '#4a2a38', '#6d3f3c']);
      lens(v, 1, () => { flat(228, '#4a2f30'); for (let k = -4; k < 8; k++) box(k * 130 - 20, -300, 16, 530, '#3a2228'); for (let k = 0; k < 7; k++) { g.beginPath(); g.moveTo(-160 + k * 120, 58); g.quadraticCurveTo(-100 + k * 120, 92, -40 + k * 120, 58); g.strokeStyle = '#8a4a4a'; g.lineWidth = 7; g.stroke(); } box(60, 230, 280, 8, '#7a3a44', 3); glow(262, 150, 170, 0.6, '255,160,80');
        person('timnahwife', 168, 238, { face: 1, sit: 1, seat: 16, lean: -0.12, nod: 0.2, breath: br, h1: [16, -56], h2: [12, -50] }); person('phil3', 254, 240, { face: -1, lean: 0.3, breath: br, h1: [30, -72], h2: [16, -42] }); limb([[224, 182], [224, 158]], '#6d4a34', 4.4); blaze(224, 158, 15, 30, now); person('phil2', 306, 240, { face: -1, h1: [12, -46], h2: [10, -52] }); });
    },
    /** 他冲过去。只画扬起的土和倒下的矛 */
    clash({ s, now, p, B }) {
      const v = cam(p, now); sky('fire', v, now, { hills: ['#7a3a3a', '#5c2c30'], y: 200 });
      lens(v, 1, () => { flat(222, '#8a5a44'); host(230, 214, 17, 3, 21, 8, 1.7, 0.6, now); samson(p.x, 246, { now, face: 1, lean: 0.35, step: now * 10, h1: [30, -72], h2: [-20, -48], sway: 2.4 }); for (let n = 0; n < 16; n++) { const u = mod(now * 0.45 + n / 16); oval(p.x + 60 + RN[n] * 260 + u * 16, 244 - u * 54 - RN[n + 20] * 20, 24 + u * 34, 13 + u * 20, `rgba(224,176,132,${0.62 * (1 - u) * Math.min(1, u * 5)})`); } fallen(p.x - 180, p.x + 260, 244, 10); });
    },
    /** 以坦磐：大岩石中间一道缝 */
    rock({ s, now, p, B }) {
      const v = cam(p, now), n0 = p.night, br = Math.sin(now * 1.2) * 0.6, cr = p.crowd > 0.5;
      sky('dusk', v, now, { hills: ['#8a6478', '#6d5068'], y: 200 }); if (cr) { sky('day', v, now, { sun: [350, 20, 14], hills: ['#b0a088', '#97876a'], y: 200 }); } fade(n0, () => sky('night', v, now, { sun: [340, 0, 12], hills: ['#3d3a66', '#332f58'], y: 200 }));
      const c1 = '#b48c68', c2 = '#94704f', c3 = '#c9a27a';
      lens(v, 1, () => {
        flat(226, cr ? '#c2a074' : '#9a7a5e');
        poly([[-420, 240], [-330, 60], [-250, 10], [-160, -120], [-60, -170], [30, -150], [110, -180], [190, -110], [232, -20], [262, 90], [300, 170], [330, 236]], c1); poly([[190, -110], [232, -20], [262, 90], [300, 170], [330, 236], [236, 236], [214, 120], [196, 20]], c2); poly([[-160, -120], [-60, -170], [-70, -60], [-110, 60], [-160, 120], [-200, 30]], c3); poly([[30, -150], [110, -180], [120, -90], [90, -20], [50, -60]], c3); for (const [x, y, l, r] of [[-220, 90, 60, 0.3], [-120, 150, 70, -0.1], [10, -60, 50, 0.4], [250, 160, 40, 0.8], [-20, 190, 50, 0], [150, -90, 34, 1]]) limb([[x, y], [x + Math.cos(r) * l, y + Math.sin(r) * l]], 'rgba(80,54,40,.35)', 4);
        // 石缝
        poly([[88, 238], [94, 150], [112, 70], [134, 10], [150, -30], [158, 20], [176, 90], [198, 160], [206, 238]], '#3a2a30'); poly([[104, 238], [110, 160], [126, 90], [148, 20], [160, 90], [182, 164], [190, 238]], '#241a24'); poly([[88, 238], [94, 226], [204, 226], [214, 240]], '#7a5c48');
        for (const [x, k] of [[-60, 1], [40, 0.7], [300, 0.8], [-200, 1.2]]) rock(x, 244, k, '#a07c5e', '#7f6048'); bush(66, 242, 0.7, '#7a8058');
        const bd = p.bound, ht = p.hands, walking = Math.abs(p.x - B.p.x) > 3;
        if (cr) {
          crowd(330, 196, 34, 9, 17, 7.6, 1.25, now); for (const [w, x, y, k] of [['man2', 372, 240, 1], ['elder', 420, 238, 0.98], ['brother', 470, 242, 1]]) person(w, x, y, { k, face: -1, breath: br });
          const t = p.talk; const tie = bd > 0.02 && bd < 0.98;
          person('judah', 282 - 26 * bd, 242, { face: -1, lean: 0.06 + 0.12 * bd, breath: br, h1: tie ? [30, -52 - Math.sin(now * 4) * 9] : t > 0.02 ? [lerp(16, 30, t), lerp(-44, -62 - Math.sin(now * 2) * 3, t)] : [18, -46], h2: tie ? [26, -44 + Math.sin(now * 4) * 9] : [14, -42] });
          person('man', 326 - 20 * bd, 244, { face: -1, breath: br, h1: [17, -46], h2: [13, -42] });
          if (bd < 0.9) for (const [x, y] of [[282 - 26 * bd - 17, 196], [326 - 20 * bd - 16, 198]]) put(x, y, 1, () => { for (let n = 0; n < 4; n++) { g.beginPath(); g.ellipse(-n * 1.2, 6 + n * 2, 10, 13, 0, 0, 6.29); g.strokeStyle = n % 2 ? ROPE : ROPE2; g.lineWidth = 3; g.stroke(); } limb([[-4, 20], [-7, 34], [-3, 42]], ROPE, 3); });
        }
        samson(p.x, cr ? 242 : lerp(242, 230, p.sit), { now, face: 1, sit: p.sit, seat: 16, nod: p.nod, breath: br, step: walking ? now * 5 : null, h1: ht > 0.02 ? [lerp(6, 27, ht), lerp(-40, -50, ht)] : p.sit > 0.5 ? [22, -26] : null, h2: ht > 0.02 ? [lerp(-5, 25, ht), lerp(-40, -45, ht)] : null });
        if (bd > 0.01) { wrapped(p.x, 242, 1, bd); put(p.x, 242, 1.1, () => { for (let n = 0; n < 3; n++) limb([[17 + n * 3.4, -54], [18 + n * 3.4, -42]], ROPE, 2.6); }); if (bd < 0.98) limb([[p.x + 14, 242 - 70], [282 - 26 * bd - 28, 188]], ROPE, 2.6); }
        dim(0.34 * n0); if (n0 > 0.5) glow(150, 190, 90, 0.18, '190,205,255');
      });
    },
    /** 利希：非利士人的营 */
    camp({ now, p }) {
      const v = cam(p, now), br = Math.sin(now * 1.3) * 0.5; sky('dawn', v, now, { sun: [120, 120, 15], hills: ['#a87a86', '#8a6478'], y: 200 });
      const TC = ['#a8485a', '#3f8f93', '#c9a45c'];
      lens(v, 0.75, () => { flat(206, '#b58f68'); for (let r = 0; r < 3; r++) for (let n = 0; n < 11; n++) { const x = 150 + n * 62 + r * 24, y = 206 + r * 9, c = TC[(n + r) % 3]; poly([[x - 24, y], [x, y - 32], [x + 24, y]], c); poly([[x - 5, y], [x, y - 20], [x + 6, y]], '#3a2430'); limb([[x, y - 32], [x, y - 40]], '#d8b777', 1.4); } host(190, 236, 20, 3, 24, 7, 1.3); });
      lens(v, 1, () => { flat(236, '#c29a6d'); for (const x of [330, 450, 580]) banner(x, 238, 110, TC[(x / 10) % 3 | 0], now); const t = p.talk, a = p.ans; person('judah', 160, 246, { face: 1, breath: br, lean: 0.12 * t, h1: t > 0.02 ? [lerp(8, 28, t), lerp(-40, -58, t)] : null, h2: t > 0.02 ? [lerp(-4, 24, t), lerp(-40, -50, t)] : null }); person('elder', 114, 248, { face: 1, breath: br, nod: 0.1 }); person('man', 70, 246, { face: 1, breath: br }); person('lord1', 268, 246, { face: -1, breath: br, h1: a > 0.02 ? [lerp(8, 30, a), lerp(-42, -64 + Math.sin(now * 2) * 3, a)] : [14, -50], h2: [10, -46] }); person('phil1', 316, 248, { face: -1, breath: br, h1: [16, -56] }); limb([[300, 248], [300, 142]], '#c9a873', 3); poly([[296, 144], [304, 144], [300, 126]], '#dfe3e6'); person('phil3', 366, 246, { face: -1, breath: br, h1: [16, -56] }); limb([[350, 246], [350, 140]], '#c9a873', 3); poly([[346, 142], [354, 142], [350, 124]], '#dfe3e6'); });
    },
    /** 腮骨高地：从早到晚都在这里 */
    lehi({ s, now, p, B }) {
      const v = cam(p, now), d = p.done, n0 = p.night, X = p.x, br = Math.sin(now * (p.kneel > 0.5 ? 1.8 : 1.2)) * 0.7, th = p.throwed > 0.02, thr = B.at.startsWith('没有人应他') ? ramp(s, 0.9, 2.6) : p.throwed > 0.9 ? 1 : 0;
      sky('noon', v, now, { sun: [320, 0, 14], hills: ['#c2a888', '#a98d68'], y: 200 }); fade(d, () => sky('dusk', v, now, { sun: [316, 160, 19], hills: ['#8a4a58', '#6d3a4c'], y: 200 })); fade(n0, () => sky('night', v, now, { hills: ['#3d3a66', '#332f58'], y: 200 }));
      lens(v, 1, () => {
        flat(220, d > 0.5 ? '#9a6a50' : '#c9a270'); poly([[-1500, 240], [1900, 234], [1900, 900], [-1500, 900]], d > 0.5 ? '#8a5c48' : '#bb925f'); for (let n = 0; n < 40; n++) oval(-400 + RN[n] * 1200, 246 + RN[n + 40] * 60, 5 + RN[n] * 7, 1.6, 'rgba(80,50,36,.2)'); for (const [x, k] of [[-90, 0.9], [80, 0.45], [420, 0.8], [560, 1.1]]) rock(x, 250, k, '#a07c5e', '#7f6048');
        const live = 1 - ramp(d, 0.05, 0.6); if (live > 0.02) { const cheer = (1 - p.snap) * live; fade(live, () => host(300 + 60 * p.snap, 208, 24, 4, 21, 8, 1.7, cheer, now)); if (p.fight < 0.5) for (const [w, x] of [['phil1', 330], ['phil3', 374], ['lord3', 420], ['phil2', 466]]) { const xx = x + 40 * p.snap; person(w, xx, 246, { face: -1, a: live, breath: br, lean: 0.08 * cheer - 0.1 * p.snap, h1: [18, lerp(-60, -88, cheer)], h2: [10, -50] }); if (live > 0.9) { const hy = 246 + lerp(-60, -88, cheer); limb([[xx - 18, hy + 34], [xx - 18, hy - 46]], '#c9a873', 3); poly([[xx - 22, hy - 44], [xx - 14, hy - 44], [xx - 18, hy - 60]], '#dfe3e6'); } } }
        if (d > 0.02) fade(d, () => fallen(-230, 640, 238, 36));
        // 凹处的水
        const w = p.water; { const cx = 286; oval(cx, 256, 40, 9, d > 0.5 ? '#6d4538' : '#a37d50'); if (w > 0.01) { poly([[cx - 34 * w, 254], [cx - 12, 248 - 2 * w], [cx + 6, 251], [cx + 34 * w, 253], [cx + 14, 262], [cx - 16, 262]], '#3a2430'); oval(cx, 256, 33 * w, 7.4 * w, '#4f9fc0'); oval(cx - 4, 255, 20 * w, 3.8 * w, '#8fd0e2'); for (let n = 0; n < 12; n++) { const u = mod(now * 1.1 + n / 12), a = (n / 12) * Math.PI; oval(cx + Math.cos(a) * 20 * u * w, 254 - Math.sin(Math.PI * u) * 26 * w * (0.6 + 0.4 * RN[n]), 1.8, 2.4, `rgba(200,238,248,${w * (1 - u * 0.5)})`); } limb([[cx + 30 * w, 257], [cx + 70 * w, 262], [cx + 120 * w, 270]], '#5faac8', 5 * w); glow(cx, 246, 60, 0.35 * w, '170,220,255'); } rock(cx + 52, 256, 0.62, '#a07c5e', '#7f6048'); rock(cx - 48, 262, 0.4, '#a07c5e', '#7f6048'); }
        // 押他来的犹大人，停在后面
        if (p.snap < 0.5 && d < 0.1) for (const [q, o] of [['judah', 74], ['man', 116], ['brother', 160]]) person(q, X - o, 244, { face: 1, step: Math.abs(X - B.p.x) > 3 ? now * 5 + o : null, breath: br });
        above(X, 236, p.light, now);
        const F = p.fight, kn = p.kneel, dr = p.drink, bn = p.bone, picking = B.at.startsWith('土里有一块') ? ramp(s, 1.6, 3.4) : bn > 0.9 ? 1 : 0, bend = Math.sin(Math.PI * cl(picking * 0.95 + 0.02)) * (B.at.startsWith('土里有一块') ? 1 : 0), walking = Math.abs(X - B.p.x) > 3 && kn < 0.3 && F < 0.5;
        const has = picking > 0.5 && thr < 0.5; if (bn < 0.95 || !has) if (thr < 0.5 && picking <= 0.5 && d < 0.1) jaw(X + 48, 246, 0.62, 0.1);
        if (F > 0.3) for (let n = 0; n < 16; n++) { const u = mod(now * 0.5 + n / 16); oval(X - 120 + RN[n] * 330, 250 - u * 50, 22 + u * 34, 11 + u * 18, `rgba(226,188,140,${0.6 * F * (1 - u) * Math.min(1, u * 5)})`); }
        const sw = Math.sin(now * 5), h1 = kn > 0.4 ? (dr > 0.3 ? [lerp(40, 20, 0.5 + 0.5 * Math.sin(now * 1.3)), lerp(4, -36, 0.5 + 0.5 * Math.sin(now * 1.3))] : [lerp(18, 26, p.up), lerp(-18, -66, p.up)]) : F > 0.3 ? [lerp(20, 34, 0.5 + 0.5 * sw), lerp(-84, -46, 0.5 + 0.5 * sw)] : th && thr < 1 ? [lerp(-14, 34, thr), lerp(-74, -70, thr)] : bend > 0.05 ? [lerp(12, 40, bend), lerp(-44, -4, bend)] : has ? [lerp(12, 25, p.sing), lerp(-42, -80, p.sing)] : p.bound > 0.3 ? [10, -44] : null;
        const h2 = kn > 0.4 ? (dr > 0.3 ? [h1[0] - 5, h1[1] + 3] : [lerp(13, 21, p.up), lerp(-16, -62, p.up)]) : p.bound > 0.3 ? [6, -44] : F > 0.3 ? [-18, -52] : null;
        samson(X, 244, { now, face: 1, sit: kn, seat: 15, legs: 'cross', nod: p.nod, breath: br, lean: dr * lerp(0.95, 0.5, 0.5 + 0.5 * Math.sin(now * 1.3)) + bend * 0.85 + F * 0.12 + 0.1 * kn, step: walking ? now * 5 : F > 0.3 ? now * 4 : null, h1, h2, sway: 1 + F * 2 });
        if (dr > 0.3 && Math.sin(now * 1.3) > -0.4) { const q = 0.5 + 0.5 * Math.sin(now * 1.3); oval(X + 1.1 * (h1[0] + 2), 244 + 1.1 * h1[1] - 4, 6, 3, '#8fd0e2'); for (let n = 0; n < 4; n++) { const u = mod(now * 1.4 + n / 4); oval(X + 1.1 * h1[0] + n * 3 - 4, 244 + 1.1 * h1[1] + u * 40 * q, 1.4, 2.2, 'rgba(180,226,242,.9)'); } }
        if (has) jaw(X + 1.1 * (h1?.[0] ?? 6) + 5, 244 + 1.1 * (h1?.[1] ?? -40) - 5, 0.62, F > 0.3 ? -0.5 + sw * 0.6 : -0.7);
        if (th && thr >= 0.5 && thr < 1) { const u = (thr - 0.5) * 2; jaw(X + 36 + u * 250, 166 - Math.sin(Math.PI * u) * 90 + u * 82, 0.62, u * 9); } else if (th && thr >= 1) jaw(X + 286 - (X - 190), 250, 0.62, 0.2);
        if (p.bound > 0.3 && p.snap < 0.1) wrapped(X, 244, 1, 1);
        if (p.snap > 0.02 && d < 0.95) fade(1 - d, () => { const u = p.snap; for (let n = 0; n < 9; n++) { const q = cl(u * 1.8 - n * 0.09), x0 = 117 + (n % 3) * 13, y0 = 244 - 50 - Math.floor(n / 3) * 13, y = lerp(y0, 246 + (n % 3) * 3, q * q), x = x0 + (n - 4) * 5 * q; put(x, y, 1, () => { limb([[-9, 1], [0, -2], [9, 1]], CHAR, 3.6); limb([[-9, 0.4], [-2, -1.6]], q < 0.95 ? '#ff9a4a' : '#6d5648', 1.8); }, (RN[n] - 0.5) * 2 * q); } });
        dim(0.26 * n0); if (n0 > 0.4) glow(X, 190, 120, 0.2 * n0, '190,205,255');
      });
    },
    /** 二十年：树下断案 */
    judge({ now, p }) {
      const v = cam(p, now), br = Math.sin(now * 1.2) * 0.5; sky('day', v, now, { sun: [80, 20, 14], hills: ['#a8b08a', '#8f9a68'], y: 200 });
      lens(v, 0.7, () => { for (const [x, k] of [[-160, 1], [-90, 1.2], [360, 1.1], [440, 0.9], [520, 1.2]]) house(x, 218, k); });
      lens(v, 1, () => { flat(222, '#c9aa78'); palm(120, 238, 1.55, now); box(134, 222, 56, 20, '#a88d6e', 5); box(134, 220, 56, 6, '#c9b08c', 3); samson(164, 244, { now, face: 1, sit: 1, seat: 24, breath: br, h1: [28, -44 + Math.sin(now * 1.6) * 3] }); person('man2', 244, 246, { face: -1, breath: br, h1: [24, -56] }); person('woman', 288, 246, { face: -1, breath: br, h1: [14, -50] }); person('child', 266, 250, { k: 0.62, face: -1 }); person('elder', 334, 244, { face: -1, breath: br }); person('man', 74, 244, { face: 1, breath: br }); person('woman2', 34, 246, { face: 1 }); kid(380, 248, 0.9, now, -1); });
    },
    /** 首领们围着一盏灯，桌上是断了的绳子 */
    table({ now, p }) {
      const v = cam(p, now), br = Math.sin(now * 1.1) * 0.5; wash(['#140f22', '#261a34', '#3a2740']);
      lens(v, 1, () => { flat(232, '#33222e'); for (let k = -5; k < 9; k++) { box(k * 120 - 10, -300, 20, 534, '#2c1f38'); } for (const x of [40, 280]) { box(x, 60, 60, 84, '#4a3450', 30); box(x + 5, 65, 50, 79, '#141a3a', 25); } glow(200, 168, 230, 0.7, '255,180,100');
        person('lord1', 106, 246, { face: 1, sit: 1, seat: 26, breath: br, nod: 0.15, h1: [34, -46], h2: [28, -44] }); person('lord3', 300, 246, { face: -1, sit: 1, seat: 26, breath: br, nod: 0.12, h1: [30, -62] }); person('lord2', 238, 226, { face: -1, breath: br, nod: 0.35 }); person('phil2', 152, 226, { face: 1, breath: br, nod: 0.3 });
        box(124, 196, 152, 9, '#7a5238', 2); box(124, 196, 152, 3, '#99694a', 1); box(138, 205, 9, 40, '#5c3d2c'); box(253, 205, 9, 40, '#5c3d2c'); for (const [x, r] of [[150, 0.1], [174, -0.2], [228, 0.2], [248, -0.1]]) put(x, 193, 1, () => { limb([[-10, 1], [-3, -3], [4, 1], [11, -2]], ROPE2, 4.4); limb([[-10, 0], [-3, -4], [4, 0], [11, -3]], ROPE, 2.6); limb([[11, -2], [15, -5]], ROPE, 1.2); limb([[11, -2], [15, 0]], ROPE, 1.2); }, r); oil(200, 194, 1.1, now); });
    },
  };
  return { ...all, doorB: all.door, fieldA: all.field, rockC: all.rock, rockH: all.rock, campT: all.camp };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
