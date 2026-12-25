// 《撒母耳记上》第 7 章，「讲成故事」的写法：约柜在山上一放二十年；撒母耳叫百姓把墙角的小像拿掉，到米斯巴来祷告。人都饿着肚子、手里只有水罐的时候，非利士人上来了。
// 雷声、一块立起来的石头，和一个走得一年比一年慢的人。镜头：p 里的 cx、cy、z。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { SHILOH_FOLK, feathered, shilohStage } from './shiloh-stage.js';
import { RN, chain } from './people.js';

const f = (skin, hair, cloth, shade, sash, more = {}) => ({ skin, hair, top: cloth, edge: '#e8cf9a', cloth, shade, sash, gown: 1, ...more });
const GILT = { edge: '#f4cf7d', crown: 1 };
/** 非利士人：五个首领（以革伦的那一个是主角，青绿袍子）、大衮庙的老祭司、兵和城里人 */
const PHIL = {
  ekron: f('#a26a44', '#2a1c1a', '#2f7f7a', '#22605c', '#f0b451', { ...GILT, beard: '#2a1c1a' }), ashdod: f('#94603d', '#5a4a40', '#b0463c', '#8a332c', '#f4dca0', { ...GILT, beard: '#5a4a40' }), gaza: f('#a56b45', '#1d1518', '#4a5a9a', '#374578', '#f0b451', { ...GILT }), ashkelon: f('#9a623f', '#cfc6ba', '#c98f3a', '#a0702a', '#7a2f4a', { ...GILT, beard: '#cfc6ba' }), gath: f('#9a623f', '#1d1518', '#7a4a7f', '#5c3660', '#f0c46a', { ...GILT, beard: '#1d1518' }),
  keeper: f('#a8714a', '#efe9dd', '#efe4cc', '#cbbd9e', '#d9663f', { beard: 1, turban: '#d9663f' }), seer: f('#96603c', '#3a2a22', '#efe4cc', '#cbbd9e', '#2f7f7a', { beard: '#3a2a22', turban: '#2f7f7a' }), seer2: f('#a56d47', '#cfc6b4', '#5c4a7f', '#453661', '#d9b060', { beard: '#cfc6b4', turban: '#7a66a0' }),
  ph1: f('#94603d', '#1d1518', '#c9805a', '#a36242', '#2f5f7a', { gown: 0, turban: '#c9954a' }), ph2: f('#a56b45', '#2f211c', '#4f8a94', '#3a6b74', '#e8cf9a', { gown: 0, turban: '#c9954a' }), ph3: f('#a26a44', '#1d1518', '#d8b06a', '#b48c48', '#7a2f3a', { beard: '#1d1518' }), ph4: f('#a26a44', '#4a3024', '#8a9a5a', '#6a7842', '#e0b060', { beard: '#4a3024' }), pw1: f('#ad7449', '#2a1a18', '#c9566a', '#a13f52', '#f0c46a', { veil: '#e39aa4' }), pw2: f('#a26a44', '#2a1a18', '#5a7a9a', '#43607c', '#f0d9a0', { veil: '#a9c0d6' }),
};
const LORDS = ['ashdod', 'gaza', 'ekron', 'ashkelon', 'gath'];
const ov = (x) => ((x % 1) + 1) % 1;
const br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5;
/** 本章的小工具：远一点的人（几笔画成，便宜）、夜色 */
const tools = (S) => {
  const { poly, limb, oval, box, put } = S, CL = ['#c9805a', '#4f8a94', '#d8b06a', '#8a9a5a', '#b0566a', '#6a7aa8', '#e0d2b0'], SK = ['#94603d', '#a56b45', '#8a563a', '#ad7449'];
  /** 一个人，约 100 高；up 0–1 举手；step 走路 */
  const mini = (x, y, k, n, { up = 0, step = null, bend = 0 } = {}) => put(x, y, k, () => { const c = CL[n % 7], q = SK[n % 4], w = step === null ? 0 : Math.sin(step) * 9; limb([[-4, -30], [-5 - w, -2]], q, 6); limb([[4, -30], [5 + w, -2]], q, 6); g2(bend, () => { poly([[-10, -80], [10, -80], [14, -12], [-14, -12]], c); limb([[-10, -78], [10, -78]], c, 7); limb([[-13, -14], [13, -14]], '#f0dcae', 2); box(-10, -52, 20, 5, n % 2 ? '#7a2f3a' : '#f0c46a'); oval(0, -95, 9, 11, n % 3 ? '#2a1c1a' : '#7a4a3a'); oval(2, -93, 7.4, 9, q); for (const e of [-1, 1]) limb([[e * 10, -76], [e * (up > 0.02 ? 19 : 14), lerp(-58, -94, up)], [e * (up > 0.02 ? 15 : 12), lerp(-44, -116 - Math.sin(n * 3) * 5, up)]], q, 6); }); });
  const g2 = (a, fn) => (a ? put(0, -12, 1, () => put(0, 12, 1, fn), a) : fn());
  const night = (a, c = '14,12,40') => { if (a > 0.01) box(-1600, -900, 3600, 2200, `rgba(${c},${a})`); };
  /** 抬腿：站着的人，前脚抬起 h */
  const lift = (who, x, y, k, h, c, skin, opt = {}) => { S.person(who, x, y, { k, ...opt }); const F = opt.face ?? 1; if (h > 1) put(x, y, k, () => { limb([[2, -46], [19, -30 - h * 0.6]], c, 15); limb([[19, -30 - h * 0.6], [22, -12 - h]], c, 12); limb([[22, -10 - h], [23, -3 - h]], skin, 6); limb([[23, -2 - h], [31, -2 - h]], skin, 5.4); }, 0, F); };
  return { mini, night, lift };
};
const MORE7 = { sammid: { ...FOLK.samuel, hair: '#5a4638', beard: '#6b5546' }, eleazar: f('#b07850', '#2a1c1a', '#e6dcc4', '#beb294', '#7a5a8a', { wrap: '#efe6d2', band: '#7a5a8a' }), eleazarm: f('#b07850', '#2a1c1a', '#e6dcc4', '#beb294', '#7a5a8a', { beard: '#3a2a22', wrap: '#efe6d2', band: '#7a5a8a' }), eleazar2: f('#a56d47', '#8a8078', '#e6dcc4', '#beb294', '#7a5a8a', { beard: '#8a8078', wrap: '#efe6d2', band: '#7a5a8a' }), mother: { ...FOLK.woman, cloth: '#4f8f6f', top: '#4f8f6f', shade: '#3a6f55', sash: '#f0d9a0', wrap: '#b4d6c0', band: '#3a6f55' } };
const ALT = { cx: 200, cy: 145, z: 0.9, fire: 1, up: 0, ans: 0, near: 0, dark: 0 };
const ARMY = { cx: 200, cy: 150, z: 0.9, mess: 0 };
const STN = { cx: 200, cy: 150, z: 0.9, up: 1, hand: 0, eld: 1, walk: 0 };
const START = {
  climb: { cx: 200, cy: 150, z: 0.8 }, years: { cx: 200, cy: 150, z: 0.95, t: 0 }, under: { cx: 200, cy: 150, z: 0.85 },
  speak: { cx: 200, cy: 150, z: 0.8 }, boy: { cx: 200, cy: 150, z: 0.9 }, room: { cx: 200, cy: 150, z: 0.95, wx: 330, night: 0, take: 0 }, roomN: { cx: 200, cy: 150, z: 1, wx: 176, night: 1, take: 0 }, roomT: { cx: 160, cy: 160, z: 1.6, wx: 158, night: 0, take: 0 },
  heap: { cx: 200, cy: 150, z: 1, many: 0 }, up: { cx: 200, cy: 150, z: 0.8 }, well: { cx: 200, cy: 150, z: 0.95 }, pour: { cx: 200, cy: 190, z: 1.4 }, crowd: { cx: 200, cy: 150, z: 1.1, all: 0 }, judge: { cx: 200, cy: 150, z: 0.95 },
  spy: { cx: 200, cy: 150, z: 0.9 }, scout: { cx: 200, cy: 150, z: 0.9 }, army: ARMY, armyC: { ...ARMY, z: 1.2 }, armyD: { ...ARMY, mess: 1 }, fear: { cx: 200, cy: 150, z: 0.9, turn: 0 }, old: { cx: 200, cy: 150, z: 0.85 },
  lamb: { cx: 200, cy: 150, z: 1.2 }, altar: { ...ALT, fire: 0 }, altarB: { ...ALT, near: 1 }, storm: { cx: 200, cy: 130, z: 0.8 }, path: { cx: 160, cy: 180, z: 1 }, chase: { cx: 200, cy: 150, z: 0.85 },
  calm: { cx: 200, cy: 150, z: 0.9 }, stone: { ...STN, up: 0, eld: 0 }, stoneB: STN, stoneW: { ...STN, eld: 0, walk: 1 }, camp: { cx: 200, cy: 150, z: 0.9 }, cities: { cx: 200, cy: 150, z: 0.85 },
  walk: { cx: 200, cy: 150, z: 0.9, late: 0 }, walkS: { cx: 200, cy: 150, z: 1.3, late: 1 }, dispute: { cx: 200, cy: 150, z: 0.95 }, ramah: { cx: 200, cy: 150, z: 0.9, done: 0 },
};
export const BEATS = chain(START, [
  ['基列耶琳的人下来了', 'climb', 6, { cx: 170, cy: 168, z: 1.2 }],
  ['一步一步上了山', 'climb', 8, { cx: 230, cy: 140, z: 0.85 }],
  ['他在门口坐下了', 'years', 6, { cx: 220, cy: 172, z: 1.6 }],
  ['门口的小树长过了屋顶', 'years', 9, { cx: 200, cy: 150, z: 1.05, t: 0.7 }],
  ['二十年过去了', 'years', 6, { cx: 226, cy: 172, z: 1.9, t: 1 }],
  ['非利士人还压在以色列人头上', 'under', 8, { cx: 200, cy: 156, z: 1.1 }],
  ['有一个人站出来说话了', 'speak', 7, { cx: 230, cy: 142, z: 1.1 }],
  ['睡在放约柜的地方', 'boy', 7, { cx: 190, cy: 176, z: 1.3 }],
  ['你们若是全心归向耶和华', 'speak', 8, { cx: 280, cy: 138, z: 2 }],
  ['有个女人听完', 'room', 6, { cx: 220, cy: 156, z: 1.1, wx: 200 }],
  ['孩子发烧的那一夜', 'roomN', 8, { cx: 170, cy: 170, z: 1.6 }],
  ['他说的是，全心', 'roomT', 6, { cx: 130, cy: 158, z: 2.5 }],
  ['她把小泥像拿下来', 'heap', 7, { cx: 200, cy: 172, z: 1.5 }],
  ['墙角都空了', 'heap', 7, { cx: 200, cy: 152, z: 0.8, many: 1 }],
  ['人从四面八方走上来', 'up', 8, { cx: 200, cy: 146, z: 1.05 }],
  ['他们从井里打水', 'well', 7, { cx: 200, cy: 160, z: 1.2 }],
  ['水浇在耶和华面前的地上', 'pour', 7, { cx: 206, cy: 206, z: 2.2 }],
  ['先是一个人说，后来', 'crowd', 8, { cx: 200, cy: 152, z: 0.85, all: 1 }],
  ['撒母耳坐在他们中间', 'judge', 8, { cx: 200, cy: 166, z: 1.4 }],
  ['非利士人也听说了', 'spy', 6, { cx: 210, cy: 156, z: 1.25 }],
  ['一个孩子从山口跑回来', 'scout', 7, { cx: 210, cy: 160, z: 1.4 }],
  ['矛尖一排一排', 'army', 7, { cx: 200, cy: 150, z: 0.8 }],
  ['手里拿的是水罐', 'fear', 7, { cx: 130, cy: 168, z: 1.5 }],
  ['他们都转过头来，看着撒母耳', 'fear', 8, { cx: 230, cy: 158, z: 1.15, turn: 1 }],
  ['撒母耳还记得上一次', 'old', 8, { cx: 190, cy: 152, z: 1.1 }],
  ['他抱来了一只还在吃奶的羊羔', 'lamb', 7, { cx: 206, cy: 168, z: 2.1 }],
  ['火点着了', 'altar', 7, { cx: 236, cy: 172, z: 1.5, fire: 1 }],
  ['撒母耳对着天，大声呼求', 'altar', 6, { cx: 170, cy: 150, z: 2, up: 1 }],
  ['「耶和华就回应了他。」', 'altar', 7, { cx: 200, cy: 116, z: 0.8, ans: 1 }],
  ['近得看得清盾牌上的铜钉', 'armyC', 7, { cx: 200, cy: 176, z: 2.4 }],
  ['撒母耳没有离开祭坛', 'altarB', 7, { cx: 200, cy: 150, z: 1.1 }],
  ['然后，天响了', 'storm', 5, { cx: 200, cy: 96, z: 0.95 }],
  ['脚底下的地都在抖', 'storm', 7, { cx: 200, cy: 170, z: 1.3 }],
  ['前排的往后挤', 'armyD', 7, { cx: 200, cy: 158, z: 1.2 }],
  ['盾牌丢了一路', 'path', 6, { cx: 226, cy: 190, z: 1.5 }],
  ['刚才还在发抖的人', 'chase', 7, { cx: 200, cy: 156, z: 1.05 }],
  ['雷停了', 'calm', 6, { cx: 200, cy: 170, z: 1.3 }],
  ['几个人帮他把它立起来', 'stone', 8, { cx: 200, cy: 164, z: 1.25, up: 1 }],
  ['他给它起名叫以便以谢', 'stoneB', 6, { cx: 190, cy: 160, z: 1.15, eld: 1 }],
  ['几个老人听见这个名字', 'stoneB', 6, { cx: 322, cy: 172, z: 2.1 }],
  ['以色列人扎营的地方', 'camp', 8, { cx: 200, cy: 156, z: 1.15 }],
  ['撒母耳把手放在石头上', 'stoneB', 8, { cx: 170, cy: 168, z: 2.2, hand: 1 }],
  ['从前被夺走的城', 'cities', 8, { cx: 200, cy: 154, z: 1.1 }],
  ['撒母耳背上干粮', 'walk', 7, { cx: 200, cy: 158, z: 1.25 }],
  ['谁和谁争一口井', 'dispute', 8, { cx: 210, cy: 162, z: 1.25 }],
  ['走完一圈，他就回拉玛', 'ramah', 7, { cx: 180, cy: 150, z: 1.05 }],
  ['用石头为耶和华筑了一座坛', 'ramah', 7, { cx: 250, cy: 176, z: 1.7, done: 1 }],
  ['每年路过那块立着的石头', 'stoneW', 8, { cx: 176, cy: 160, z: 1.5, hand: 1 }],
  ['走得一年比一年慢了', 'walkS', 9, { cx: 200, cy: 146, z: 0.8 }],
]);

const sets = (K) => {
  const { g } = K, S = feathered(bibleStage(K, { ...SHILOH_FOLK, ...PHIL, ...MORE7 }), ['ph1', 'ph2']), H = shilohStage(S), { poly, limb, box, oval, glow, fade, put, wash, lens, person, blaze, oil, cam, flat, sky, bush, rock, house, tree, tent, above, jar } = S, { mini, night } = tools(S);
  const DAY = ['#b9b487', '#a6a06a'], DUSK = ['#7f5a80', '#6b4a70'], OLD = ['man', 'brother2', 'man', 'brother2'];
  /** 小泥像：一个简单的站着的人形，底在 (x, y)，高约 34 */
  const idol = (x, y, k, rot = 0, c = '#b8704a') => put(x, y, k, () => { poly([[-7, 0], [7, 0], [5, -18], [-5, -18]], c); oval(0, -21, 6.4, 6, c); limb([[-6, -20], [-3, -14], [3, -14], [6, -20]], '#8f5236', 2.4); oval(0, -29, 5, 5.4, c); poly([[-6, -31], [6, -31], [4, -38], [-4, -38]], '#8f5236'); box(-8, -3, 16, 4, '#8f5236', 1); }, rot);
  /** 羊羔，抱在怀里或站着，头朝右 */
  const lamb = (x, y, k, face = 1) => put(x, y, k, () => { for (const u of [-8, -4, 7, 10]) limb([[u, -9], [u, 0]], '#d8ccb4', 2.8); oval(0, -14, 13, 8, '#fbf5e6'); for (const u of [-7, 0, 7]) oval(u, -19, 5.4, 4.4, '#fbf5e6'); oval(15, -21, 6, 5, '#efe4cc', 0.2); oval(10, -23, 4, 2.2, '#d8c8ac', 0.6); limb([[-13, -15], [-17, -11]], '#fbf5e6', 3.4); oval(18, -21.6, 0.9, 1, '#4a3a34'); }, 0, face);
  /** 非利士兵：红头巾、圆盾、长矛。高约 100；便宜的画法 */
  const troop = (x, y, k, n, { step = null, face = 1, shield = 1, spear = 1, up = 0, lean = 0 } = {}) => put(x, y, k, () => { const w = step === null ? 0 : Math.sin(step) * 11, c = ['#c9805a', '#4f8a94', '#a8683f'][n % 3], q = ['#94603d', '#a56b45', '#8a563a'][n % 3]; if (spear) { limb([[-14, 0], [-14, -132]], '#7a5230', 3); poly([[-19, -130], [-14, -150], [-9, -130]], '#d5d8dd'); } limb([[-4, -44], [-5 - w, -2]], q, 7); limb([[4, -44], [5 + w, -2]], q, 7); poly([[-12, -82], [12, -82], [13, -32], [-13, -32]], c); limb([[-11, -80], [11, -80]], c, 7); box(-12, -50, 24, 5, '#e8cf9a'); if (up) for (const e of [-1, 1]) limb([[e * 11, -76], [e * 20, -92], [e * 15, -112]], q, 6); else limb([[-11, -76], [-17, -60], [-14, -50]], q, 6); oval(0, -96, 9, 11, '#1d1518'); oval(2.4, -94, 7.4, 9, q); oval(0, -104, 11.4, 6, '#c9954a'); for (let u = -2; u < 3; u++) limb([[u * 4, -106], [u * 4.8, -118]], u % 2 ? '#e9dcc0' : '#c9503f', 3); limb([[-11, -104], [11, -104]], '#e9c978', 3); if (shield) buckler(9, -58, 1); }, lean, face);
  /** 圆盾：一圈铜钉 */
  const buckler = (x, y, k, rot = 0, sq = 1) => put(x, y, k, () => { oval(0, 0, 21, 21 * sq, '#7a3f30'); oval(0, 0, 17.6, 17.6 * sq, '#b0603c'); for (let n = 0; n < 8; n++) oval(Math.cos(n * 0.785) * 13.4, Math.sin(n * 0.785) * 13.4 * sq, 2, 2 * sq, '#f0c46a'); poly([[-6, 0], [0, -6 * sq], [6, 0], [0, 6 * sq]], '#f0c46a'); }, rot);
  const hillside = (c1, c2) => { poly([[-1500, 236], [-60, 232], [200, 222], [460, 214], [1900, 200], [1900, 900], [-1500, 900]], c1); poly([[-1500, 262], [100, 256], [460, 250], [1900, 244], [1900, 900], [-1500, 900]], c2); };
  const grass = (now, c, n0 = 46, y0 = 236) => { for (let n = 0; n < n0; n++) { const x = -420 + n * 28, y = y0 + RN[n + 5] * 60; limb([[x, y], [x + 2 + Math.sin(now * 1.2 + n) * 2, y - 9 - RN[n + 50] * 6]], c, 2); } };
  const bolt = (x, k, n) => { let px = x, py = -120; const q = [[px, py]]; for (let m = 0; m < 8; m++) { px += (RN[m + n * 9] - 0.5) * 46; py += 34; q.push([px, py]); } limb(q, `rgba(255,250,220,${k})`, 5); limb(q.slice(3).map(([a, b], m) => [a + m * 9, b]), `rgba(255,250,220,${k * 0.6})`, 2.4); glow(x, 0, 220, 0.6 * k, '230,230,255'); };
  /** 雷雨前的黑云 */
  const clouds = (now, a = 1) => { for (let n = 0; n < 18; n++) { const x = -420 + n * 74 + Math.sin(now * 0.4 + n) * 6; oval(x, -6 + (n % 3) * 18, 66, 27, `rgba(${n % 2 ? '44,46,70' : '62,62,88'},${a})`); } box(-1600, -900, 3600, 890, `rgba(44,46,70,${a})`); };
  const speak = ({ now, p }) => {
    const v = cam(p, now); sky('day', v, now, { sun: [80, 26, 15], hills: DAY });
    lens(v, 1, () => { flat(218, '#c9b57a'); poly([[190, 224], [222, 196], [352, 192], [390, 224]], '#a89272'); poly([[222, 196], [352, 192], [340, 201], [232, 204]], '#c4b092'); const t = Math.sin(now * 1.6) * 4; limb([[262, 98], [262, 200]], '#8a5a34', 3); person('sammid', 290, 198, { face: -1, h1: [32, -78 + t], h2: [28, -54], breath: br(now) }); for (let n = 0; n < 9; n++) crowdMini(-130 + n * 34, 232, 0.86, n); [['man2', 20], ['mother', 66], ['elder', 112], ['brother2', 156], ['woman2', -30], ['woman', -76]].forEach(([w, x], n) => person(w, x, 258 + (n % 2) * 6, { face: 1, breath: br(now, n), nod: -0.06, h1: n === 1 ? [12, -66] : null })); });
  };
  const CIV = ['man', 'woman', 'brother2', 'woman2', 'elder', 'man2', 'mother', 'brother'];
  /** 远一点的以色列人，几笔画成，头上包布 */
  const crowdMini = (x, y, k, n, o = {}) => { mini(x, y, k, n, o); const c = ['#e6d8b4', '#b4d0d4', '#dcb0ba', '#d8cfb8'][n % 4]; if (!o.bend) put(x, y, k, () => { poly([[-10, -92], [-8, -106], [2, -110], [11, -101], [10, -97], [0, -100], [-4, -94], [-6, -78], [-14, -78]], c); }); };
  const room = ({ s, now, p, B }) => {
    const v = cam(p, now), nt = p.night > 0.5; wash(nt ? ['#2a2036', '#4a3440', '#5c4242'] : ['#8d6a4c', '#b08a63', '#c19a70']);
    lens(v, 1, () => {
      box(-1600, 230, 3600, 700, nt ? '#3f2e36' : '#7d5a40'); for (let k = 0; k < 40; k++) box(-700 + RN[k] * 1700, -60 + RN[k + 40] * 270, 24, 4, 'rgba(50,30,20,.18)', 2); box(-1600, 40, 3600, 14, nt ? '#33262c' : '#6b4730');
      // 墙角的龛
      box(74, 112, 58, 64, nt ? '#33262e' : '#8a6446', 4); box(80, 118, 46, 56, nt ? '#251c26' : '#6d4c36', 3); box(68, 174, 70, 8, '#a87a52', 2); idol(103, 174, 1.15); oval(88, 173, 5, 2.4, '#d8c79a'); oval(120, 173, 4, 2, '#c2713f');
      box(292, 96, 74, 134, nt ? '#33262c' : '#6b4730', 6); box(300, 104, 58, 126, nt ? '#141a3a' : '#a9d0dc', 4); if (!nt) { box(300, 190, 58, 40, '#cdb080'); glow(328, 170, 130, 0.35, '255,236,190'); poly([[300, 230], [358, 230], [300, 320], [160, 320]], 'rgba(255,236,190,.2)'); }
      if (nt) { oil(150, 214, 1, now, 1); box(140, 214, 24, 16, '#6d4530', 2); H.sleeper(258, 238, 0.72, now, { skin: '#c9805a', hair: '#2a1a18', blanket: '#b8563f', edge: '#e8b89a' }); person('mother', 182, 250, { face: -1, sit: 1, seat: 13, lean: 0.16, nod: 0.12, h1: [32, -52], h2: [30, -48], breath: br(now) }); glow(150, 190, 170, 0.3, '255,190,110'); } else { jar(230, 232, 0.9); const wk = Math.abs(p.wx - B.p.wx) > 2, c = B.set === 'roomT'; person('mother', p.wx, 252, { face: -1, step: wk ? now * 4.6 : null, nod: c ? 0.06 : 0.1, h1: c ? [lerp(10, 26, ramp(s, 2, 4)), lerp(-64, -74, ramp(s, 2, 4))] : null, breath: br(now) }); }
    });
  };
  const army = ({ s, now, p, B }) => {
    const v = cam(p, now), m = p.mess > 0.5, C = B.set === 'armyC'; sky(m ? 'storm' : 'day', v, now, { sun: m ? null : [320, 26, 14], hills: m ? ['#3a4252', '#323a48'] : DAY, y: 186 }); if (m) lens(v, 0.3, () => clouds(now, 0.9));
    lens(v, 1, () => {
      flat(196, m ? '#5a5a52' : '#bda972'); flat(236, m ? '#4c4b48' : '#a8935e');
      if (!m) { const st = s < B.dur ? now * 5 : null; for (let r = 0; r < 4; r++) { const y = 206 + r * 18, k = 0.42 + r * 0.14, N = C && r < 2 ? 0 : r === 3 ? 11 : 15; for (let n = 0; n < N; n++) troop(200 + (n - (N - 1) / 2) * (60 * k + 16) + (r % 2) * 10, y + (C ? 6 : 0), k * (C ? 1.1 : 1), n + r, { step: st === null ? null : st + (n % 2) * 3 }); } S.banner(200, 200, 60, '#c94f3a', now); } else {
        for (let n = 0; n < 9; n++) troop(-60 + n * 62 + Math.sin(now * 3 + n * 2) * 9, 222 + (n % 3) * 4, 0.7, n, { step: now * 8 + n, face: n % 2 ? 1 : -1, shield: n % 3 === 0 ? 1 : 0, spear: 0, up: n % 3 ? 1 : 0, lean: Math.sin(now * 2.4 + n * 1.7) * 0.2 });
        for (let n = 0; n < 6; n++) troop(10 + n * 76 + Math.sin(now * 2.6 + n * 1.3) * 13, 256 + (n % 2) * 8, 0.95, n + 1, { step: now * 9 + n * 2, face: n % 2 ? -1 : 1, shield: n % 4 === 1 ? 1 : 0, spear: 0, up: n % 4 !== 1 ? 1 : 0, lean: Math.sin(now * 2 + n * 2.3) * 0.24 }); for (const [x, y, r] of [[60, 272, 1.4], [230, 278, 1.7], [330, 270, 1.5]]) { limb([[x - 50, y + r * 2], [x + 50, y - r * 3]], '#7a5230', 3); } buckler(140, 274, 0.8, 0, 0.4); buckler(292, 280, 0.8, 0, 0.4); }
    });
    if (m) flash(now, 0.2); if (!m) S.dust(252, now, 0.12);
  };
  const flash = (now, a) => { const u = ov(now / 2.7), k = u < 0.1 ? Math.sin((u / 0.1) * Math.PI) : 0; if (k > 0.02) box(-1600, -900, 3600, 2200, `rgba(235,235,255,${a * k})`); };
  const altar = ({ s, now, p, B }) => {
    const v = cam(p, now), nr = p.near; sky(nr > 0.5 ? 'dusk' : 'day', v, now, { sun: nr > 0.5 ? null : [330, 26, 14], hills: nr > 0.5 ? ['#6f6478', '#5c5266'] : DAY });
    lens(v, 1, () => {
      if (nr > 0.5) { poly([[-1500, 220], [210, 214], [1900, 206], [1900, 900], [-1500, 900]], '#8a7a62'); const u = cl(s / B.dur); for (let r = 0; r < 2; r++) for (let n = 0; n < 13; n++) troop(-70 + n * 44 + r * 20, 214 + r * 8 + u * 3, 0.3 + r * 0.05 + u * 0.07, n, { step: s < B.dur ? now * 5 + n : null }); S.dust(214, now, 0.12); }
      if (nr > 0.5) { poly([[-1500, 240], [200, 226], [1900, 240], [1900, 900], [-1500, 900]], '#a3906a'); } else hillside('#c4b078', '#b39f68'); grass(now, '#8f8a50', 40, 250);
      if (nr < 0.5) { for (let n = 0; n < 16; n++) { const x = n < 8 ? -150 + n * 26 : 330 + (n - 8) * 28; crowdMini(x, 236 + (n % 2) * 4, 0.72, n, { up: 0 }); } }
      const fr = B.at.startsWith('火点') ? ramp(s, 0.8, 3) : p.fire; S.altar(264, 256, 1.1, now, 52 * fr); if (fr > 0.05) for (let n = 0; n < 8; n++) { const u = ov(now * 0.09 + n / 8); oval(264 + Math.sin(u * 5 + n) * 10 + u * 24, 170 - u * 190, 9 + u * 26, 8 + u * 18, `rgba(240,232,224,${0.32 * fr * Math.sin(Math.PI * u)})`); }
      const up = p.up; person('sammid', 172, 258, { face: 1, h1: [lerp(26, 24, up), lerp(-54, -122, up)], h2: [lerp(20, 4, up), lerp(-50, -124, up)], nod: -0.24 * up, breath: br(now) }); if (p.ans > 0.02) above(264, 210, p.ans * ramp(s, 0.4, 3), now);
    });
  };
  const stone = ({ s, now, p, B }) => {
    const v = cam(p, now), W = B.set === 'stoneW'; sky(W ? 'dawn' : 'day', v, now, { sun: W ? [70, 130, 15] : [80, 26, 15], hills: DAY });
    lens(v, 1, () => {
      hillside('#b9ab6c', '#a99a5c'); poly([[-1500, 268], [1900, 256], [1900, 300], [-1500, 306]], '#dcc394'); grass(now, W ? '#7f8a44' : '#8f8a50', 44, 236);
      const u = B.set === 'stone' ? ramp(s, 1, 6) : p.up, rot = (1 - u) * 1.35; oval(210, 256, 30, 6, 'rgba(70,40,30,.2)');
      if (u < 0.98) [['man', 292, -1, 0.3], ['brother2', 330, -1, 0.26]].forEach(([w, x, d, l], n) => person(w, x - 18 * u, 256 - n * 4, { face: d, lean: l * (1 - u * 0.4), h1: [32, lerp(-22, -66, u)], h2: [28, lerp(-18, -58, u)], breath: br(now, n) }));
      put(208, 256, 1, () => { poly([[-22, 0], [-25, -36], [-17, -78], [-4, -92], [13, -82], [22, -40], [21, 0]], '#a39686'); poly([[6, 0], [9, -84], [13, -82], [22, -40], [21, 0]], '#83766a'); limb([[-14, -58], [-6, -46], [-8, -30]], '#83766a', 2); poly([[-17, -78], [-4, -92], [13, -82], [9, -76], [-4, -84]], '#c0b4a4'); }, rot);
      if (u >= 0.98) for (const [x, k] of [[184, 0.4], [234, 0.44], [204, 0.34]]) rock(x, 262, k);
      const hd = p.hand, stop = W ? ramp(s, 0, 2.4) : 1, X = W ? lerp(40, 150, stop) : 150; person(B.at.startsWith('每年路过') ? 'samuel' : 'sammid', X, 260, { face: 1, step: W && stop < 1 ? now * 4 : null, h1: hd > 0.02 && stop > 0.95 ? [lerp(10, 36, hd), lerp(-46, -76, hd)] : u < 0.98 ? [34, lerp(-30, -74, u)] : B.at.startsWith('他给') ? [30, -84 + Math.sin(now * 1.6) * 3] : null, h2: u < 0.98 ? [28, lerp(-24, -66, u)] : null, lean: u < 0.98 ? 0.2 * (1 - u) : 0, breath: br(now) });
      if (B.set === 'stoneB') { [['elder', 292, -1], ['man2', 326, -1], ['nathan', 360, -1], ['eldest', 394, -1]].forEach(([w, x, d], n) => { const q = LOOKS[w] ? w : 'elder'; person(q, x, 258 + (n % 2) * 6, { face: d, nod: B.at.startsWith('几个') ? 0.3 : 0.05, h1: n % 2 ? [14, -44] : [16, -60], h2: [12, -40], breath: br(now, n) }); if (n % 2 === 0) limb([[x - 16, 258], [x - 16, 194]], '#8a5a34', 3); }); [['man', 76], ['brother2', 40], ['mother', 4]].forEach(([w, x], n) => person(w, x, 258 + n * 3, { face: 1, breath: br(now, n + 5) })); }
      if (W) limb([[X - 17, 260], [X - 13, 172]], '#8a5a34', 3);
    });
  };
  const LOOKS = { elder: 1, man2: 1, nathan: 1 };
  const walk = ({ s, now, p, B }) => {
    const L = p.late > 0.5, v = cam(p, now), sp = L ? 9 : 24, o = now * sp; sky(L ? 'dusk' : 'day', v, now, { sun: L ? [290, 146, 18] : [310, 28, 15], hills: L ? DUSK : DAY, y: 196 });
    lens(v, 0.6, () => { flat(200, L ? '#8a6656' : '#bcae70'); for (let n = 0; n < 8; n++) { const x = -640 + ov((n * 215 - o * 0.5) / 1720) * 1720; if (n % 2) for (let q = 0; q < 3; q++) house(x + q * 28, 204 - (q % 2) * 3, 0.42, L ? 1 : 0); else tree(x, 206, 0.42, '#6f8a4a', '#587038'); } });
    lens(v, 1, () => { flat(222, L ? '#96705a' : '#c4b478'); flat(238, L ? '#bf8f68' : '#e0c896'); flat(276, L ? '#8a6652' : '#b9a868'); for (let n = 0; n < 40; n++) { const x = -640 + ov((n * 43 - o) / 1720) * 1720; if (n % 8 === 0) rock(x, 236, 0.45); else limb([[x, 238], [x + 3, 228]], L ? '#7d6a48' : '#8f9a4c', 2.4); oval(x + 20, 252 + (n % 3) * 7, 7, 1.6, 'rgba(110,70,40,.2)'); }
      const st = now * (L ? 2 : 4.4), h = [20, -58]; limb([[200 + 20 + Math.sin(st) * 4, 262], [220, 172]], '#8a5a34', 3.2); person(L ? 'samuel' : 'sammid', 200, 262, { face: 1, step: st, h1: h, lean: L ? 0.2 : 0.03, nod: L ? 0.14 : 0 }); put(190, 262, 1, () => { const lx = L ? 6 : 0; oval(-7 + lx, -72, 9, 12, '#a8743f'); limb([[-7 + lx, -84], [6 + lx, -86]], '#7a5030', 2.6); }); });
  };
  return {
    climb({ s, now, p, B }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [60, 116, 15], hills: DAY });
      lens(v, 1, () => { poly([[-1500, 276], [20, 270], [360, 176], [560, 168], [1900, 160], [1900, 900], [-1500, 900]], '#a8986a'); limb([[-800, 280], [20, 276], [356, 184], [480, 178]], '#dcc394', 18); house(420, 176, 1.35); house(520, 172, 1.1); house(590, 172, 1.2); S.bush(150, 284, 1, '#7f8a54'); S.bush(300, 238, 0.8, '#7f8a54'); const first = B.at.startsWith('基列'), u = first ? cl(s / 8) * 0.25 : lerp(0.25, 0.8, cl(s / B.dur)), X = lerp(40, 330, u), Y = lerp(274, 188, cl((X - 20) / 336)); put(X, Y, 0.72, () => H.carried(0, 0, now, { go: s < B.dur, who: OLD, shine: 0.5, cover: 0 }), -0.24); person('elder', X + 96, Y - 24, { k: 0.72, step: s < B.dur ? now * 5 : null, h1: [16, -56] }); if (first) person('woman2', X - 116, Y + 22, { k: 0.72, step: now * 5 }); });
    },
    /** 亚比拿达家门口：t 0 → 1 是二十年 */
    years({ s, now, p, B }) {
      const mid = B.at.startsWith('门口'), t = mid ? 0.7 * cl(s / 8) : p.t, v = cam(p, now), wet = mid && s < 6.2 ? cl(Math.sin(s * 1.5) * 2) : 0; sky('day', v, now, { sun: [80, 30, 15], hills: DAY });
      lens(v, 1, () => { flat(222, '#b9ab72'); house(236, 236, 2.3, 0.4); const tk = lerp(0.28, 1.75, t); tree(342, 240, tk, '#6f8f52', '#587540'); grass(now, '#8f8a50', 40, 244); glow(231, 200, 46, 0.35, '255,224,150'); box(206, 240, 44, 12, '#a08c7c', 3); person(t < 0.45 ? 'eleazar' : t < 0.8 ? 'eleazarm' : 'eleazar2', 226, 252, { face: -1, sit: 1, seat: 13, h1: [18, -34], nod: 0.06, breath: br(now) }); limb([[204, 252], [204, 176]], '#8a5a34', 3); });
      if (wet > 0.02) { night(0.28 * wet, '40,50,70'); S.rain(now, 0.5 * wet); }
    },
    under({ s, now, p, B }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [70, 146, 16], hills: DUSK });
      lens(v, 1, () => { flat(214, '#9c7458'); for (const [x, k] of [[-60, 1.2], [40, 1.35], [150, 1.1]]) house(x, 224, k, 0.4, '#b98f6c', '#96705a'); poly([[250, 232], [266, 196], [420, 190], [450, 232]], '#7d6052'); troop(300, 196, 1, 0); troop(346, 194, 1.02, 1); troop(392, 193, 1, 2); const go = s < B.dur, w = go ? now * 3.6 : null, X = lerp(0, 60, cl(s / B.dur)); [['man', 60], ['woman2', 6], ['brother2', -50], ['elder', -104]].forEach(([q, x], n) => { person(q, x + X, 262 + (n % 2) * 5, { step: go ? now * 3.6 + n : null, lean: 0.36, nod: 0.24, h1: [4, -72] }); put(x + X - 2, 262 + (n % 2) * 5 - 82, 0.8, () => poly([[-20, 6], [-18, -14], [0, -22], [16, -12], [16, 4]], n % 2 ? '#c9a878' : '#b8925e'), 0.1); }); void w; });
    },
    speak,
    boy({ now, p }) { const v = cam(p, now); H.inside(v, now, { night: 1, lamp: 0.8, veil: 0.6, shine: 0.5 }); lens(v, 1, () => { H.sleeper(130, 246, 1.05, now, { face: 1 }); }); },
    room, roomN: room, roomT: room,
    heap({ s, now, p, B }) {
      const M = p.many > 0.02, v = cam(p, now); sky('dusk', v, now, { sun: [320, 140, 16], hills: DUSK });
      lens(v, 1, () => { flat(222, '#a87e5e'); for (const [x, k] of [[-190, 1.6], [-50, 1.8], [96, 1.9], [440, 1.8], [590, 1.6]]) house(x, 236, k, 0.7, '#c9a07c', '#a37e60'); const N = 26; for (let n = 0; n < N; n++) { const r = Math.floor(n / 9), x = 224 + (n % 9) * 13 + r * 13 + (RN[n] - 0.5) * 8, y = 266 - r * 13; if (x < 372 - r * 10) idol(x, y, 0.8, (RN[n + 30] - 0.5) * 2.8, ['#b8704a', '#a8937a', '#c98f5a', '#8f8278'][n % 4]); }
        const d = ramp(s, 2.4, 4.4); person('mother', lerp(120, 190, B.at.startsWith('她把') ? ramp(s, 0, 2) : 1), 262, { face: 1, step: B.at.startsWith('她把') && s < 2 ? now * 5 : null, lean: B.at.startsWith('她把') ? 0.5 * d * (1 - ramp(s, 5, 6)) : 0, h1: B.at.startsWith('她把') ? [lerp(18, 34, d), lerp(-58, -30, d)] : null, breath: br(now) }); if (B.at.startsWith('她把') && d < 1) idol(lerp(120, 190, ramp(s, 0, 2)) + lerp(18, 36, d), 262 + lerp(-54, -22, d), 1); if (B.at.startsWith('她把') && d >= 1) idol(230, 262, 1, 1.4);
        if (M) [['man', 410, -1, 0], ['elder', 452, -1, 1], ['woman', 60, 1, 2], ['brother2', 14, 1, 3]].forEach(([w, x, f2, n]) => { const u = ramp(s, 0.4 + n * 0.5, 3 + n * 0.5), X = x + f2 * (u - 1) * 90 + f2 * 40 * u; person(w, X, 268 + (n % 2) * 6, { face: f2, step: u < 1 ? now * 5 + n : null, h1: [22, -58] }); idol(X + f2 * 24, 268 + (n % 2) * 6 - 52, 0.8); }); });
    },
    up({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [200, 118, 18], hills: DAY });
      lens(v, 1, () => { poly([[-1500, 300], [-100, 280], [110, 196], [160, 184], [244, 184], [300, 198], [520, 284], [1900, 300], [1900, 900], [-1500, 900]], '#a8986a'); for (const [x, k] of [[172, 0.7], [232, 0.75], [202, 0.85]]) house(x, 188, k); limb([[-120, 296], [120, 200], [180, 188]], '#dcc394', 13); limb([[520, 296], [290, 204], [226, 188]], '#dcc394', 13); limb([[200, 420], [214, 262], [200, 190]], '#dcc394', 15); for (let n = 0; n < 30; n++) { const u = ov(now * 0.022 + n / 30 * 3), lane = n % 3, x = lane === 0 ? lerp(-130, 176, u) : lane === 1 ? lerp(530, 228, u) : lerp(204, 200, u) + Math.sin(u * 3) * 12, y = lane === 2 ? lerp(330, 194, u) : lerp(298, 190, u), k = lerp(0.62, 0.2, u); crowdMini(x, y, k, n, { step: now * 5 + n }); } });
    },
    well({ s, now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [330, 26, 15], hills: DAY });
      lens(v, 1, () => { flat(218, '#c9b57a'); for (let n = 0; n < 12; n++) crowdMini(-140 + n * 56, 228, 0.7, n); S.well(200, 250, 1.3); limb([[166, 220], [166, 140]], '#7a5230', 5); limb([[234, 220], [234, 140]], '#7a5230', 5); limb([[158, 142], [242, 142]], '#7a5230', 5); const u = 0.5 + 0.5 * Math.sin(now * 1.1), y = lerp(214, 178, u); limb([[200, 142], [200, y - 26]], '#e8cf9a', 2); if (y < 222) jar(200, y, 0.8); person('man', 146, 262, { face: 1, lean: 0.12, h1: [46, -112 + u * 14], h2: [40, -96 - u * 10], breath: br(now) }); [['mother', 276, -1], ['man2', 318, -1], ['woman', 356, -1], ['elder', 96, 1], ['woman2', 56, 1]].forEach(([w, x, d], n) => { person(w, x, 260 + (n % 2) * 6, { face: d, h1: [16, -50], h2: [12, -44], breath: br(now, n) }); jar(x + d * 15, 260 + (n % 2) * 6 - 40, 0.72, n % 2 ? '#b0653a' : '#c98a4a'); }); });
    },
    pour({ s, now, p, B }) {
      const v = cam(p, now); sky('day', v, now, { sun: [330, 26, 15], hills: DAY });
      lens(v, 1, () => { flat(206, '#c9a874'); for (let n = 0; n < 24; n++) oval(60 + RN[n] * 290, 222 + RN[n + 30] * 40, 8, 1.8, 'rgba(110,70,40,.2)'); const w = ramp(s, 0.4, 5); oval(240, 250, 26 + 60 * w, 5 + 9 * w, '#96704a'); const dry = 1 - ramp(s, 4.6, 6.6); oval(240, 249, (18 + 34 * w) * dry, (3 + 4 * w) * dry, '#7fa8b0'); person('woman2', 150, 254, { face: 1, lean: 0.3, h1: [44, -66], h2: [36, -62], breath: br(now) }); person('brother2', 344, 256, { face: -1, lean: 0.26, h1: [44, -62], h2: [36, -58], breath: br(now, 2) }); put(204, 194, 0.95, () => jar(0, 14, 1, '#c98a4a'), 1.9); put(292, 198, 0.95, () => jar(0, 14, 1, '#b0653a'), -1.9); if (s < 5) for (const [x0, x1, y0] of [[219, 232, 200], [277, 250, 204]]) { limb([[x0, y0], [lerp(x0, x1, 0.6), y0 + 14], [x1, 248]], '#9fcbd2', 6); limb([[x0, y0], [lerp(x0, x1, 0.6), y0 + 14], [x1, 248]], '#d8f0f0', 2); for (let n = 0; n < 4; n++) { const u = ov(now * 1.6 + n / 4); oval(x1 + (n - 1.5) * 9 * u, 247 - Math.sin(u * Math.PI) * 9, 1.6, 1.6, '#cfe8ea'); } } });
    },
    crowd({ s, now, p, B }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [200, 140, 18], hills: DUSK });
      lens(v, 1, () => { hillside('#9c7a5a', '#8a6a4e'); for (let n = 0; n < 22; n++) { const x = -260 + n * 42, d = Math.abs(x - 200) / 460, q = ramp(s, 2 + d * 3, 3 + d * 3); put(x, 232 + (n % 2) * 5, 0.7, () => crowdMini(0, lerp(0, 26, q), 1, n, { up: 0 })); } box(-1600, 238, 3600, 60, '#8a6a4e'); ['man', 'woman', 'elder', 'mother', 'brother2', 'man2', 'woman2', 'brother'].forEach((w, n) => { const x = 200 + [0, -52, 54, -106, 110, -160, 164, -214][n], q = n === 0 ? ramp(s, 0.2, 1.2) : ramp(s, 1.6 + n * 0.4, 2.8 + n * 0.4); person(w, x, 262 + (n % 2) * 6, { face: x > 200 ? -1 : 1, sit: q, seat: lerp(47, 13, q), lean: 0.42 * q, nod: 0.32 * q, h1: [lerp(10, 18, q), lerp(-50, -36, q)], h2: [lerp(8, 14, q), lerp(-46, -34, q)], breath: br(now, n) }); }); });
    },
    judge({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [330, 146, 17], hills: DUSK });
      lens(v, 1, () => { hillside('#9c7a5a', '#8a6a4e'); for (let n = 0; n < 12; n++) crowdMini(-150 + n * 62, 236, 0.76, n); box(182, 232, 36, 26, '#a08c7c', 5); person('sammid', 200, 258, { face: 1, sit: 1, seat: 27, h1: [28, -46 + Math.sin(now * 1.4) * 2], breath: br(now) }); person('man', 262, 260, { face: -1, h1: [28, -60 + Math.sin(now * 2) * 5], breath: br(now, 1) }); person('woman', 304, 264, { face: -1, h1: [12, -58], h2: [9, -54], nod: 0.14, breath: br(now, 2) }); person('brother2', 120, 262, { face: 1, nod: 0.2, h1: [14, -46], breath: br(now, 3) }); person('mother', 78, 266, { face: 1, breath: br(now, 4) }); [230, 160].forEach((x, n) => blaze(x, 282 + n * 3, 13, 11, now + n)); });
    },
    spy({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [80, 28, 15], hills: DAY });
      lens(v, 0.7, () => { poly([[-1500, 220], [140, 214], [260, 158], [330, 158], [460, 216], [1900, 220], [1900, 900], [-1500, 900]], '#b0a06a'); limb([[60, 226], [280, 164]], '#dcc394', 8); for (const x of [280, 300, 318]) house(x, 162, 0.34); for (let n = 0; n < 18; n++) { const u = ov(now * 0.02 + n / 18); crowdMini(lerp(50, 284, u), lerp(228, 164, u), lerp(0.24, 0.13, u), n, { step: now * 5 + n }); } });
      lens(v, 1, () => { poly([[-1500, 262], [60, 238], [190, 250], [330, 282], [1900, 300], [1900, 900], [-1500, 900]], '#8a7a50'); S.bush(196, 262, 1.5, '#6f7f48'); troop(96, 256, 1, 0, { shield: 0 }); person('gath', 146, 262, { face: 1, h1: [18, -104], breath: br(now) }); person('ashdod', 56, 264, { face: 1, h1: [32, -80 + Math.sin(now * 2) * 2], breath: br(now, 2) }); });
    },
    scout({ s, now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [330, 26, 15], hills: DAY });
      lens(v, 1, () => { hillside('#c4b078', '#b39f68'); rock(20, 244, 2); rock(-60, 250, 2.6); grass(now, '#8f8a50'); const u = ramp(s, 0, 2.6), X = lerp(40, 190, u); person('benjamin', X, 262, { k: 0.8, face: u < 1 ? 1 : 1, step: u < 1 ? now * 10 : null, lean: u < 1 ? 0.24 : 0.34 + Math.sin(now * 4.4) * 0.04, h1: u < 1 ? [20, -58] : [10, -28], h2: u < 1 ? [-14, -50] : [-34, -78] }); [['man2', 262, -1], ['mother', 300, -1], ['elder', 340, -1]].forEach(([w, x, d], n) => person(w, x, 262 + (n % 2) * 6, { face: d, lean: n ? 0 : 0.14, h1: n === 0 ? [28, -54] : n === 1 ? [10, -80] : null, breath: br(now, n) })); });
    },
    army, armyC: army, armyD: army,
    fear({ s, now, p, B }) {
      const v = cam(p, now); sky('day', v, now, { sun: [80, 26, 15], hills: DAY }); const T = B.at.startsWith('他们都');
      lens(v, 1, () => { hillside('#c4b078', '#b39f68'); for (let n = 0; n < 11; n++) crowdMini(-170 + n * 40, 236, 0.78, n); const q = Math.sin(now * 9) * 0.7; const d = T ? 1 : -1; [['mother', 150], ['man', 104], ['woman2', 196], ['elder', 58], ['brother2', 14], ['woman', -34]].forEach(([w, x], n) => { person(w, x + q * (n % 2 ? 1 : -1) * (T ? 0 : 1), 262 + (n % 2) * 7, { face: d, lean: T ? 0 : -0.07, h1: n === 0 ? [14, -44] : n === 3 && T ? [30, -70] : [16, -52], h2: n === 0 ? [12, -40] : [12, -48], breath: br(now, n) }); if (n === 1 || n === 2 || n === 4) jar(x + d * 15, 262 + (n % 2) * 7 - 42, 0.7, n % 2 ? '#b0653a' : '#c98a4a'); }); person('child', 162 - (T ? 0 : 0), 268, { k: 0.56, face: d, h1: [-8, -72] }); rock(320, 262, 1.4); person('sammid', 296, 260, { face: -1, h1: [14, -52], nod: 0.06, breath: br(now) }); limb([[278, 262], [278, 176]], '#8a5a34', 3); });
    },
    /** 从前那一仗：约柜抬到阵前；然后只剩空地 */
    old({ s, now, p, B }) {
      const v = cam(p, now), g0 = ramp(s, 3.6, 5); sky('fire', v, now, { sun: [330, 130, 20], hills: ['#6a2f34', '#54262e'] });
      lens(v, 1, () => { flat(220, '#7d4a38'); for (const x of [-120, -20, 80]) tent(x, 226, 0.7, 0, '#5a3a3a', '#432c30'); if (g0 < 1) { const X = lerp(60, 230, cl(s / 5)); fade(1 - g0, () => { for (let n = 0; n < 7; n++) S.soldier(X + 130 + n * 20, 240 + (n % 2) * 8, 3, '#5f7f4a', '#a56b45'); }); put(lerp(X, X + 260, g0), 262, 0.9, () => H.carried(0, 0, now, { shine: 0.4, who: ['hophni', 'phinehas', 'priestman', 'priestman'] })); } if (g0 > 0.02) fade(g0, () => { for (const [x, y, r] of [[120, 258, 0.3], [180, 266, -0.2], [240, 256, 0.1], [300, 268, -0.3]]) limb([[x - 46, y + r * 40], [x + 46, y - r * 40]], '#5a3426', 3.4); buckler(210, 262, 0.9, 0, 0.4); buckler(290, 254, 0.8, 0, 0.4); }); }); S.dust(250, now, 0.14, '255,170,120');
    },
    lamb({ s, now, p, B }) {
      const v = cam(p, now); sky('day', v, now, { sun: [80, 26, 15], hills: DAY });
      lens(v, 1, () => { hillside('#c4b078', '#b39f68'); for (let n = 0; n < 12; n++) crowdMini(-140 + n * 60, 238, 0.76, n); const u = ramp(s, 0, 3), X = lerp(130, 200, u); person('sammid', X, 260, { face: 1, step: u < 1 ? now * 4.4 : null, h1: [18, -54], h2: [14, -58], nod: 0.2, breath: br(now) }); lamb(X + 14, 260 - 46, 1.05); limb([[X + 5, 260 - 72], [X + 2, 260 - 56], [X + 20, 260 - 52]], FOLK.samuel.cloth, 9.5); limb([[X + 14, 260 - 53], [X + 24, 260 - 53]], FOLK.samuel.skin, 7); });
    },
    altar, altarB: altar,
    storm({ s, now, p, B }) {
      const v = cam(p, now), first = B.at.startsWith('然后'), k = first ? Math.max(0, 1 - Math.abs(s - 1) * 1.6) : 0, u = ov(now / 2.7), k2 = u < 0.14 ? Math.sin((u / 0.14) * Math.PI) : 0, a = Math.max(k, k2), sh = first ? 0 : Math.sin(now * 34) * 1.3; sky('storm', v, now, { hills: ['#3a4252', '#323a48'] });
      lens(v, 0.4, () => { clouds(now); if (a > 0.02) { bolt(260, a, 1); bolt(110, a * 0.8, 2); } });
      lens(v, 1, () => { g.save(); g.translate(sh, sh * 0.6); flat(212, '#55564e'); flat(240, '#494842'); for (let r = 0; r < 3; r++) for (let n = 0; n < 13; n++) troop(200 + (n - 6) * (34 + r * 9) + (r % 2) * 14, 218 + r * 18 + (first ? 0 : Math.abs(Math.sin(now * 8 + n)) * -3), 0.42 + r * 0.14, n + r, { lean: first ? 0 : Math.sin(now * 5 + n * 1.9) * 0.14, spear: first || n % 3 === 0 ? 1 : 0 }); if (!first) for (let n = 0; n < 5; n++) limb([[60 + n * 70, 272], [76 + n * 70, 279], [70 + n * 70, 288]], '#33322e', 2.6); g.restore(); }); if (a > 0.02) box(-1600, -900, 3600, 2200, `rgba(232,232,255,${0.3 * a})`);
    },
    path({ now, p }) {
      const v = cam(p, now); sky('storm', v, now, { hills: ['#5a6068', '#4c525a'] });
      lens(v, 1, () => { flat(206, '#7a7560'); poly([[250, 206], [290, 206], [420, 420], [20, 420]], '#a3977a'); for (let n = 0; n < 11; n++) { const y = 214 + n * 7, k = 0.34 + n * 0.09, x = 268 + (n % 2 ? -1 : 1) * (6 + n * 7); buckler(x, y, k, 0, 0.42); if (n % 3 === 1) limb([[x - 60 * k, y + (n % 2 ? 20 : -16) * k], [x + 70 * k, y - (n % 2 ? 24 : -20) * k]], '#6d4a30', 3.4 * k + 0.6); } for (let n = 0; n < 6; n++) troop(262 + (n - 2.5) * 9, 210 + (n % 2) * 2, 0.17, n, { shield: 0, spear: 0, step: now * 9 + n }); grass(now, '#66684c', 40, 224); });
    },
    chase({ s, now, p }) {
      const v = cam(p, now), o = now * 60; sky('day', v, now, { sun: [80, 28, 15], hills: DAY });
      lens(v, 1, () => { flat(214, '#bfae74'); flat(238, '#ad9a62'); for (let n = 0; n < 30; n++) { const x = -640 + ov((n * 57 - o) / 1720) * 1720; if (n % 6 === 0) bush(x, 234, 1); else if (n % 6 === 3) buckler(x, 270, 0.8, 0, 0.4); else limb([[x, 246], [x + 4, 236]], '#8f8a50', 2.4); } for (let n = 0; n < 8; n++) troop(340 + n * 36, 226 + (n % 2) * 8, 0.62, n, { step: now * 10 + n * 2, spear: 0, shield: 0, lean: 0.2 }); for (let n = 0; n < 8; n++) crowdMini(-160 + n * 38, 236 + (n % 2) * 4, 0.74, n, { step: now * 9 + n, up: n % 2 ? 0.7 : 0 }); [['man', 178], ['brother2', 118], ['man2', 56], ['brother', 2]].forEach(([w, x], n) => { const hop = Math.abs(Math.sin(now * 5 + n)) * 5, y = 266 + (n % 2) * 7 - hop; person(w, x, y, { step: now * 10 + n * 2, lean: 0.26, h1: [24, -84], h2: [-16, -56] }); limb([[x + 17, y - 66], [x + 44, y - 130]], '#8a5a34', 3.4); }); }); S.dust(262, now, 0.16);
    },
    calm({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [90, 116, 17], hills: DAY });
      lens(v, 1, () => { hillside('#b9ab6c', '#a99a5c'); buckler(250, 262, 0.9, 0, 0.42); limb([[266, 268], [350, 256]], '#6d4a30', 3.4); for (let n = 0; n < 70; n++) { const x = -420 + n * 18, y = 246 + RN[n] * 46, h = 14 + RN[n + 80] * 16; limb([[x, y], [x + 3 + Math.sin(now * 1.1 + x * 0.02) * 4, y - h * 0.6], [x + 7 + Math.sin(now * 1.1 + x * 0.02) * 8, y - h]], n % 2 ? '#8f8a44' : '#7f8a44', 2.2); } person('sammid', 120, 254, { face: 1, breath: br(now), nod: 0.04 }); limb([[138, 256], [138, 170]], '#8a5a34', 3); });
    },
    stone, stoneB: stone, stoneW: stone,
    /** 从前的营地：空帐篷、熄了的火 */
    camp({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [320, 24, 12], hills: ['#2c3160', '#232650'] });
      lens(v, 1, () => { flat(220, '#3a3a58'); for (const [x, k] of [[-160, 0.9], [60, 1.1], [330, 1], [520, 1.1]]) tent(x, 232, k, 0, '#4a4460', '#383350'); poly([[172, 262], [180, 254], [214, 254], [222, 262]], '#2a2840'); limb([[176, 260], [216, 254]], '#1f1c30', 5); limb([[180, 254], [214, 261]], '#1f1c30', 5); for (let n = 0; n < 4; n++) { const u = ov(now * 0.08 + n / 4); oval(196 + Math.sin(u * 6 + n) * 8, 248 - u * 90, 4 + u * 9, 4 + u * 7, `rgba(170,170,200,${0.2 * Math.sin(Math.PI * u)})`); } limb([[262, 264], [276, 182]], '#8a7a6a', 3.4); limb([[286, 266], [296, 190]], '#8a7a6a', 3.4); buckler(130, 268, 0.9, 0, 0.42); limb([[100, 276], [170, 270]], '#6a5a50', 3.4); });
    },
    cities({ s, now, p, B }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [80, 120, 17], hills: DAY });
      lens(v, 1, () => { flat(214, '#c4b078'); const wall = (x, y, k) => put(x, y, k, () => { for (const [a, b] of [[-120, -26], [26, 120]]) { box(a, -64, b - a, 64, '#d8bb8e'); for (let q = a; q < b - 8; q += 20) box(q, -74, 12, 11, '#d8bb8e'); } box(-34, -92, 16, 92, '#c9a679'); box(18, -92, 16, 92, '#c9a679'); box(-38, -98, 76, 12, '#b08c60'); box(-18, -78, 36, 78, '#f3dca8'); for (const e of [-1, 1]) box(e > 0 ? 14 : -24, -74, 10, 74, '#7a5230', 1); }); wall(90, 212, 0.42); wall(316, 206, 0.34); wall(210, 238, 0.95); poly([[193, 238], [227, 238], [330, 420], [80, 420]], '#e6d0a0'); for (let n = 0; n < 5; n++) { const u = ov(now * 0.05 + n / 5); person(['man', 'mother', 'elder', 'woman2', 'brother2'][n], lerp(60, 206, u), lerp(286, 242, u), { k: lerp(0.86, 0.44, u) * cl((1 - u) * 14), step: now * 4.4 + n, h1: n === 1 ? [14, -46] : null }); } const u = cl(s / B.dur); S.donkey(lerp(330, 260, u), 270, 0.8, now, { face: -1, load: 1, go: s < B.dur }); });
    },
    walk, walkS: walk,
    dispute({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [330, 26, 15], hills: DAY });
      lens(v, 1, () => { flat(218, '#c4b478'); for (const [x, k] of [[-120, 1.2], [-30, 1.1], [480, 1.2]]) house(x, 224, k); tree(100, 246, 1.5, '#6f8f52', '#587540'); box(110, 236, 40, 24, '#a08c7c', 5); person('sammid', 130, 260, { face: 1, sit: 1, seat: 25, h1: [18, -58], breath: br(now) }); S.well(256, 254, 1.05); const t = Math.sin(now * 2.6); person('man', 212, 264, { face: 1, h1: [32, -64 + t * 8], breath: br(now, 1) }); person('man2', 310, 264, { face: -1, h1: [32, -64 - t * 8], breath: br(now, 2) }); put(374, 262, 0.9, () => { const c = '#a86f48', d = '#85532f'; for (const u of [-24, 18]) limb([[u, -30], [u, -2]], d, 7); for (const u of [-18, 24]) limb([[u, -30], [u, -2]], c, 7); poly([[-38, -56], [30, -56], [32, -28], [-34, -26]], c); limb([[-36, -54], [28, -54], [28, -30], [-32, -30], [-36, -54]], c, 6); limb([[26, -48], [44, -60]], c, 15); poly([[38, -72], [52, -70], [64, -56], [60, -49], [42, -54]], c); limb([[44, -72], [50, -84]], '#f0e4cc', 3.4); limb([[-38, -52], [-44, -20]], d, 3); }, 0, -1); person('brother2', 420, 266, { face: -1, h1: [22, -60], breath: br(now, 3) }); limb([[398, 206], [330, 214]], '#e8cf9a', 2); });
    },
    ramah({ s, now, p, B }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [330, 142, 17], hills: DUSK });
      lens(v, 1, () => { flat(222, '#a87e5e'); house(110, 238, 2, 0.8, '#d3aa84', '#ad8566'); house(-60, 232, 1.5, 0.5, '#c9a07c', '#a37e60'); tree(200, 236, 0.9, '#6f8f52', '#587540'); const A = B.at.startsWith('用') || B.at.startsWith('他在'), d = p.done > 0.02; if (d) S.altar(296, 258, 1.1, now, 34 * ramp(s, 3, 5)); else for (const [x, y, k] of [[286, 260, 0.7], [312, 262, 0.6], [330, 256, 0.5]]) rock(x, y, k); void A; const u = d ? 1 : ramp(s, 0, 4), X = d ? 240 : lerp(330, 170, u); person('sammid', X, 262, { face: d ? 1 : -1, step: !d && u < 1 ? now * 4 : null, h1: d ? [lerp(30, 14, ramp(s, 2, 3)), lerp(-40, -58, ramp(s, 2, 3))] : [18, -56], lean: d ? 0.24 * (1 - ramp(s, 2, 3)) : 0.04, breath: br(now) }); if (!d) limb([[X - 20, 262], [X - 18, 174]], '#8a5a34', 3); });
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
