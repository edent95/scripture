// 《路加福音》第 4 章，「讲成故事」的写法：荒野四十天；老家会堂里递书卷的老差役看着众人从称赞到动手；迦百农西门的岳母从病床上起来招待客人。一个地方推他走，一个地方不放他走。
// 耶稣只画光；魔鬼不画样子，只有一片没有主人的影子。人物与布景在 bible-stage.js、gospel-stage.js。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { GOSPEL_FOLK, HILL, HOUSE, LIGHT, SYN, TOWN, gospelStage } from './gospel-stage.js';

const MORE = { attend: { ...FOLK.elder, top: '#6f8a7c', cloth: '#6f8a7c', shade: '#546b5f', sash: '#e0b860', wrap: '#efe6cf', band: '#546b5f' } };
const NAZ = { cx: 200, cy: 150, z: 1, jx: 60, up: 0, ax: 214, hold: 1, give: 0, read: 0, sit: 0, whis: 0, mad: 0, chill: 0 };
const CLIFF = { cx: 200, cy: 150, z: 1, jx: 40, c: 0, push: 1, far: 0, ax: -150 };
const CAP = { cx: 200, cy: 150, z: 1, back: 0, down: 0, lie: 0, say: 0, talk: 0 };
const ROOM = { cx: 200, cy: 170, z: 1, jx: 90, lie: 1, bend: 0, get: 0, well: 0 };
const EVE = { cx: 200, cy: 150, z: 1, come: 0, touch: 0, few: 0, call: 0 };
const START = {
  wild: { cx: 80, cy: 160, z: 1.2, jx: 20 }, wildN: { cx: 200, cy: 130, z: 0.8, a: 0 }, hungry: { cx: 200, cy: 180, z: 1.2, sh: 0 },
  stone: { cx: 200, cy: 190, z: 1.2, loaf: 0, sh: 1 },
  kings: { cx: 160, cy: 150, z: 1.3, show: 0, sh: 0, dim: 0 }, peak: { cx: 170, cy: 150, z: 1.5, sh: 0, dust: 0 }, leave: { cx: 200, cy: 150, z: 1.1, sh: 1 },
  road: { cx: 160, cy: 150, z: 1.2, jx: 60 },
  naz: NAZ, naz2: { ...NAZ, jx: 300, sit: 1, hold: 1, ax: 214 }, alone: { cx: 200, cy: 150, z: 1.2, ax: 60, put: 0 },
  widow: { cx: 200, cy: 150, z: 1.1, ex: 40 }, naaman: { cx: 200, cy: 150, z: 1.1, dip: 0 },
  cliff: CLIFF, drop: { cx: 200, cy: 60, z: 1, f: 0 }, through: { ...CLIFF, jx: 292, c: 262, push: 0, ax: -20 },
  cap: CAP, sick: ROOM, fed: { ...ROOM, jx: 300, lie: 0, well: 1, cx: 220 }, eve: EVE, late: { ...EVE, come: 1, few: 1 },
  empty: { cx: 200, cy: 170, z: 1.1, wx: 330 }, hill: { cx: 200, cy: 140, z: 1, c: -160, reach: 0 }, away: { cx: 120, cy: 150, z: 1.1, jx: 60 }, lake: { cx: 200, cy: 150, z: 1, haul: 0 },
};
export const BEATS = chain(START, [
  ['耶稣从约旦河回来', 'wild', 8, { cx: 214, cy: 142, z: 0.95, jx: 214 }],
  ['那里没有田，也没有井', 'wildN', 8, { cx: 200, cy: 150, z: 1.1, a: 1 }],
  ['日子满了，他饿了', 'hungry', 6, { cx: 200, cy: 186, z: 1.7 }],
  ['魔鬼又开口了', 'hungry', 7, { cx: 210, cy: 160, z: 1.15, sh: 1 }],
  ['那块石头就在脚边', 'stone', 7, { cx: 200, cy: 206, z: 2.1, loaf: 1 }],
  ['石头还是石头', 'stone', 6, { cx: 222, cy: 160, z: 1.05, loaf: 0, sh: 0.5 }],
  ['天下的国都在脚下了', 'kings', 8, { cx: 220, cy: 138, z: 0.86, show: 1 }],
  ['价钱只有一个', 'kings', 7, { cx: 160, cy: 164, z: 1.6, sh: 1 }],
  ['耶稣没有弯腰', 'kings', 7, { cx: 200, cy: 146, z: 1.1, sh: 0, dim: 1 }],
  ['让他站在圣殿最高的地方', 'peak', 8, { cx: 214, cy: 148, z: 0.84 }],
  ['连魔鬼也引经上的话', 'peak', 7, { cx: 190, cy: 180, z: 1.75, sh: 1, dust: 1 }],
  ['耶稣一步也没有往前', 'peak', 6, { cx: 150, cy: 160, z: 1.35, sh: 0.3 }],
  ['能用的法子都用完了', 'leave', 7, { cx: 200, cy: 140, z: 0.9, sh: 0 }],
  ['耶稣回到北边的加利利', 'road', 8, { cx: 222, cy: 142, z: 0.95, jx: 236 }],
  ['有个老差役站在柜子旁边', 'naz', 8, { cx: 196, cy: 146, z: 1.15, jx: 292 }],
  ['老差役把先知以赛亚的书卷递了过去', 'naz', 7, { cx: 252, cy: 176, z: 2.1, give: 1, hold: 0 }],
  ['耶稣展开书卷', 'naz', 7, { cx: 306, cy: 172, z: 1.8, give: 0, read: 1 }],
  ['他差遣我去宣告', 'naz', 7, { cx: 210, cy: 142, z: 0.9 }],
  ['他把书卷卷好，交还给老差役', 'naz2', 7, { cx: 250, cy: 172, z: 1.7 }],
  ['老差役抱着书卷，忘了放回去', 'naz2', 7, { cx: 214, cy: 160, z: 2.0 }],
  ['这段经文在你们耳中应验了', 'naz2', 7, { cx: 230, cy: 146, z: 1.0 }],
  ['后排有人小声问', 'naz2', 7, { cx: 82, cy: 156, z: 2.1, whis: 1 }],
  ['老差役认得约瑟', 'naz2', 6, { cx: 222, cy: 158, z: 1.7, whis: 0.4 }],
  ['耶稣没有顺着夸奖往下说', 'naz2', 7, { cx: 268, cy: 164, z: 1.35, whis: 0 }],
  ['在自己的家乡是受欢迎的', 'naz2', 6, { cx: 200, cy: 146, z: 1.0, chill: 0.6 }],
  ['以利亚只被派到一个寡妇家里', 'widow', 8, { cx: 220, cy: 150, z: 1.05, ex: 170 }],
  ['后来的先知以利沙也一样', 'naaman', 8, { cx: 200, cy: 160, z: 1.3, dip: 1 }],
  ['接着，板凳倒了', 'naz2', 7, { cx: 190, cy: 160, z: 1.25, mad: 1, chill: 1 }],
  ['一路推到山崖边', 'cliff', 8, { cx: 210, cy: 146, z: 0.86, jx: 252, c: 200, ax: 20 }],
  ['老差役跟在人群后面跑', 'cliff', 7, { cx: 70, cy: 164, z: 1.5, jx: 292, c: 262, ax: 16 }],
  ['脚下的石子滚了下去', 'drop', 6, { cx: 190, cy: 76, z: 1, f: 1 }],
  ['他却从他们中间穿过去', 'through', 8, { cx: 190, cy: 160, z: 1.15, jx: 30, ax: -60 }],
  ['那么多双手，没有一双拦住他', 'through', 8, { cx: 290, cy: 130, z: 0.8, jx: -260, far: 1, ax: -60 }],
  ['扶起板凳，把书卷放回柜子里', 'alone', 8, { cx: 200, cy: 150, z: 1.35, ax: 196, put: 1 }],
  ['这里的人听得很惊奇', 'cap', 7, { cx: 200, cy: 146, z: 0.95 }],
  ['忽然有人大喊起来', 'cap', 6, { cx: 236, cy: 166, z: 1.6, say: 1 }],
  ['旁边的人全退开了', 'cap', 6, { cx: 200, cy: 150, z: 1.05, back: 1 }],
  ['住口，从这人身上出来', 'cap', 5, { cx: 130, cy: 160, z: 1.55, say: 0.5 }],
  ['那人摔倒在众人中间', 'cap', 6, { cx: 230, cy: 190, z: 1.6, lie: 1, say: 0 }],
  ['他自己坐了起来', 'cap', 7, { cx: 232, cy: 196, z: 2.2, lie: 0.45 }],
  ['他的岳母正发着高烧', 'sick', 7, { cx: 180, cy: 164, z: 1.1, jx: 130 }],
  ['撑了一下，又倒了回去', 'sick', 6, { cx: 236, cy: 196, z: 2.2 }],
  ['斥责那热病，烧就退了', 'sick', 7, { cx: 212, cy: 178, z: 1.7, jx: 166, bend: 1 }],
  ['头一件事是去看灶里还有没有火', 'sick', 7, { cx: 240, cy: 180, z: 1.6, bend: 0, lie: 0, well: 1 }],
  ['饼端上来的时候', 'fed', 7, { cx: 262, cy: 178, z: 1.5, get: 1 }],
  ['门外响起了脚步声', 'eve', 8, { cx: 170, cy: 142, z: 0.95, come: 0.5 }],
  ['从门口一直排到湖边', 'eve', 7, { cx: 90, cy: 158, z: 1.35, come: 1 }],
  ['他把手按在他们每一个人身上', 'eve', 8, { cx: 200, cy: 168, z: 1.7, touch: 1 }],
  ['又有鬼从许多人身上出来', 'eve', 6, { cx: 160, cy: 150, z: 1.05, touch: 0, call: 1 }],
  ['灯里的油也快烧干了', 'late', 7, { cx: 224, cy: 150, z: 1.25 }],
  ['岳母端着水出来', 'empty', 7, { cx: 214, cy: 186, z: 1.7, wx: 268 }],
  ['大家分头去找', 'hill', 8, { cx: 220, cy: 136, z: 0.95, c: 60 }],
  ['他们围着他', 'hill', 7, { cx: 264, cy: 150, z: 1.6, c: 190, reach: 1 }],
  ['我也必须到别的城去', 'hill', 7, { cx: 250, cy: 138, z: 1.15, reach: 0.3 }],
  ['他走了一座城，又走一座城', 'away', 8, { cx: 220, cy: 140, z: 0.92, jx: 262 }],
  ['湖上有两条船', 'lake', 9, { cx: 200, cy: 146, z: 1.1, haul: 1 }],
]);

const sets = (K) => {
  const S = bibleStage(K, { ...GOSPEL_FOLK, ...MORE }), X = gospelStage(S, K), { A } = X, { poly, limb, box, oval, glow, fade, put, lens, person, cam, flat, sky, rock, oil } = S, { g } = K;
  const last = {}; const gait = (id, x) => { const go = Math.abs(x - (last[id] ?? x)) > 0.04; last[id] = x; return go ? x * 0.13 : null; };
  const lit = { rim: 0.5, rimC: LIGHT.rim }, br = (now, n) => Math.sin(now * 1.5 + n) * 0.7;
  /** 一片没有主人的影子，贴在地上，边在动 */
  const shade = (x, y, k, a, now) => { if (a <= 0.01) return; fade(a, () => { for (const [m, q] of [[1, 0.26], [0.72, 0.34]]) { const u = [], d = []; for (let n = 0; n <= 14; n++) { const t = n / 14, w = Math.sin(Math.PI * Math.pow(t, 0.7)) * 13 * m * k + Math.sin(now * 2 + n * 1.7) * 1.6 * k; u.push([x + (t - 0.5) * 170 * m * k, y - w]); d.push([x + (t - 0.5) * 170 * m * k, y + w * 0.7]); } poly([...u, ...d.reverse()], `rgba(26,12,38,${q + 0.2})`); } }); };
  const rolled = (x, y, rot = 0) => put(x, y, 1, () => { for (const u of [-4, 4]) { box(u - 4, -13, 8, 26, '#f0e2bd', 3); limb([[u, -19], [u, 19]], '#8a5a34', 2.4); box(u - 4, -13, 8, 26, '#f0e2bd', 3); } limb([[-8, 0], [8, 0]], '#a8503f', 2.4); }, rot);
  const wind = (now, a) => { for (let n = 0; n < 9; n++) { const x = -260 + (((RN[n] * 900 + now * 70) % 900) + 900) % 900, y = 120 + RN[n + 20] * 110; limb([[x, y], [x + 22, y - 3], [x + 52, y + 1]], `rgba(200,210,240,${0.28 * a})`, 1.6); } };
  /** 躺着 / 半坐起来的人：lie 1 平躺 → 0 坐直。头在左边，(x, y) 是床面 */
  const abed = (who, x, y, lie, now, o = {}) => person(who, x, y, { sit: 1, seat: 8, lean: lerp(0.06, -1.36, lie), nod: lerp(0.05, -0.3, lie), breath: Math.sin(now * 2.2) * 0.8, h1: [lerp(20, 8, lie), -16], h2: [lerp(14, 2, lie), -14], ...o });
  const quilt = (x, y, c = '#7a6f9a', d = '#5d5479') => { poly([[x - 6, y], [x - 4, y - 17], [x + 10, y - 25], [x + 26, y - 17], [x + 40, y - 6], [x + 42, y + 5], [x - 6, y + 5]], c); limb([[x - 3, y - 15], [x + 10, y - 23], [x + 25, y - 15]], d, 2); };
  const cake = (x, y, k = 1) => A.loaf(x, y, k);

  const desert = (time) => (v, now) => X.desert(v, now, { time });
  const wilds = (time, pose) => ({ s, now, p }) => { const v = cam(p, now); desert(time)(v, now); lens(v, 1, () => pose(p, now, s)); };

  /** 拿撒勒的会堂 */
  const naz = (late) => ({ s, now, p }) => {
    const v = cam(p, now); X.synagogue(v, now, { seated: p.mad > 0.35 ? 3 : 9 }); if (p.chill > 0.02) A.dim(0.16 * p.chill, '20,20,60');
    lens(v, 1, () => {
      const m = p.mad, F = SYN.floor;
      if (p.whis > 0.02) { person('man2', 56, 214, { k: 0.86, face: 1, sit: 1, seat: 22, lean: 0.3 * p.whis, nod: 0.1, h1: [20, -62] }); person('scribe', 114, 214, { k: 0.86, face: -1, sit: 1, seat: 22, lean: 0.16 * p.whis, nod: 0.1 }); }
      const jx = p.jx, x2 = lerp(jx, 252, m);
      if (!late) { X.jesus(jx, F, now, { lean: Math.abs(jx - 292) > 4 ? 0.15 : 0, to: p.give > 0.03 ? [268, 178] : [344, 180], grip: Math.max(p.give, p.read * 0.95) }); }
      else X.jesus(x2, F, now, { h: lerp(LIGHT.sit, LIGHT.stand, m) });
      const near = !late ? p.give : 0, ax = lerp(p.ax, 236, near); if (m < 0.5) { person('attend', ax, F, { step: gait('at' + late, ax), face: 1, lean: 0.1 * near, h1: near > 0.05 ? [lerp(17, 28, near), lerp(-58, -64, near)] : p.hold > 0.3 ? [16, -58] : [8, -40], h2: near > 0.05 ? [24, -58] : p.hold > 0.3 ? [12, -50] : null, breath: br(now, 1), ...lit }); if (p.hold > 0.3 || near > 0.05) rolled(ax + lerp(14, 32, near), F - lerp(56, 64, near), 0.25); }
      if (m > 0.03) { const Q = [['man', 40], ['man2', 78], ['bearer1', 118], ['scribe2', 156], ['bearer4', 200]]; Q.forEach(([w, tx], n) => { const x = lerp(tx - 120, tx, m); person(w, x, F + 4 + (n % 2) * 5, { step: gait('md' + n, x), lean: 0.16, h1: [28, -70 - (n % 3) * 9 + Math.sin(now * 5 + n) * 4], h2: [22, -56] }); });
        put(96, 256, 1, () => { box(-34, -5, 68, 7, '#7d5a3e', 2); for (const u of [-26, 22]) box(u, -24, 5, 20, '#5f4230'); }, 1.5 * ramp(m, 0.1, 0.8)); }
      else if (late) put(96, 252, 1, () => { box(-34, -22, 68, 7, '#7d5a3e', 2); for (const u of [-26, 22]) box(u, -16, 5, 18, '#5f4230'); }); void s;
    });
  };

  /** 拿撒勒城外的山崖：崖边 x = 322 */
  const cliff = ({ now, p }) => {
    const v = cam(p, now); sky('day', v, now, { sun: [330, 18, 15], hills: ['#a5a0a8', '#8c9478'], y: 170 });
    lens(v, 0.42, () => { flat(186, '#a3a96c'); poly([[250, 214], [420, 200], [1900, 196], [1900, 232], [300, 236]], '#5f9db4'); for (let n = 0; n < 9; n++) S.bush(120 + n * 60, 252 + (n % 3) * 8, 0.4, '#7f9058'); limb([[232, 260], [300, 246], [352, 238], [380, 226]], '#d9c294', 6); if (p.far > 0.02) { const t = p.far; X.jesus(lerp(236, 330, t), lerp(262, 243, t), now, { h: lerp(40, 27, t), a: cl(t * 3) }); } });
    lens(v, 0.8, () => { poly([[-1500, 1200], [-1500, 176], [-200, 172], [40, 186], [180, 214], [240, 1200]], '#b9a878'); for (let n = 0; n < 9; n++) A.block(-420 + n * 58, 190 - (n % 3) * 7 + Math.max(0, n - 5) * 2, 50, 34 + RN[n + 4] * 20, { seed: n + 3, dome: n % 4 === 1, door: n % 2 }); });
    lens(v, 1, () => {
      poly([[-1600, 236], [290, 236], [318, 240], [326, 250], [316, 300], [326, 380], [308, 480], [320, 1300], [-1600, 1300]], '#cdb283'); poly([[300, 239], [318, 240], [326, 250], [316, 300], [326, 380], [308, 480], [320, 1300], [270, 1300], [286, 420], [272, 320]], '#a5855c'); for (let n = 0; n < 40; n++) oval(-700 + RN[n] * 980, 244 + RN[n + 40] * 50, 4 + RN[n + 9] * 9, 2, n % 2 ? '#b0956a' : '#e0c99a'); for (let n = 0; n < 9; n++) limb([[288, 266 + n * 22], [308 + (n % 3) * 4, 270 + n * 22]], 'rgba(90,60,40,.35)', 2.2);
      const F = 246, c = p.c, Q = [['elder', -196, 0], ['man2', -168, 6], ['hired2', -140, 0], ['bearer4', -112, 7], ['scribe2', -84, 1], ['man', -60, 8], ['bearer1', -34, 1]];
      const draw = (row) => Q.forEach(([w, o, d], n) => { if ((d > 3) !== row) return; const x = c + o - (p.push < 0.5 ? 0 : 0), f = p.push > 0.5 || p.jx > x ? 1 : -1; person(w, x, F + (row ? 9 : -3), { step: gait('cl' + n, x), face: p.far > 0.4 ? 1 : f, lean: 0.14 * p.push, h1: p.push > 0.3 ? [28, -66 + Math.sin(now * 5 + n) * 3] : null, h2: p.push > 0.3 ? [24, -56] : null, breath: br(now, n) }); });
      draw(false); X.jesus(p.jx, F + 2, now, { lean: 0 }); draw(true);
      if (p.ax > -140) { person('attend', p.ax - (p.push < 0.5 ? 0 : 0), F + 4, { step: gait('ca', p.ax), lean: 0.1, h1: [16, -56], h2: [12, -48] }); rolled(p.ax + 14, F - 52, 0.25); }
    });
  };

  /** 迦百农的会堂：同一种格局，左右反过来 */
  const cap = ({ now, p }) => {
    g.save(); g.translate(400, 0); g.scale(-1, 1); const v = cam({ ...p, cx: 400 - p.cx }, now); X.synagogue(v, now, { seated: 9 });
    lens(v, 1, () => {
      const F = SYN.floor, b = p.back, d = p.lie, x = 176; X.jesus(292, F, now, { to: [x + 20, 176], grip: 0 });
      for (const [w, a, z, f, n] of [['man', 128, 22, 1, 0], ['elder', 92, 6, 1, 1], ['jbrother2', 214, 236, -1, 2], ['scribe', 54, -20, 1, 3]]) { const u = lerp(a, z, b); person(w, u, F + (n % 2) * 6, { step: gait('cp' + n, u), face: f, lean: -0.12 * b, h1: b > 0.4 ? [18, -66] : null, breath: br(now, n) }); }
      const shake = p.say > 0.3 ? Math.sin(now * 17) * 1.2 : 0; if (d < 0.03) person('unclean', x + shake, F + 4, { lean: 0.12, nod: -0.2 * p.say, h1: p.say > 0.2 ? [16, -92] : null, h2: p.say > 0.2 ? [4, -94] : null }); else if (d < 0.97 && p.say > 0.02) person('unclean', x, F + 4, { sit: d, seat: lerp(47, 12, d), lean: -0.9 * d }); else abed('unclean', x, F + 6, lerp(-0.1, 1, ramp(d, 0.45, 1)), now, d < 0.6 ? { face: 1, h1: [22 + Math.sin(now * 1.6) * 4, -22], h2: [16, -34], nod: 0.3 } : {});
    }); g.restore();
  };

  /** 西门的家 */
  const room = (fed) => ({ s, now, p }) => {
    const v = cam(p, now); X.house(v, now, { time: 'day', crowd: 0 });
    lens(v, 1, () => {
      const F = HOUSE.floor, bx = 250; // 灶
      put(388, F, 1, () => { poly([[-26, 0], [-20, -34], [20, -34], [26, 0]], '#9a6a4e'); poly([[-12, 0], [-9, -18], [9, -18], [12, 0]], '#33201f'); limb([[-24, -34], [24, -34]], '#c08a66', 5); S.blaze(0, 0, 16, p.well > 0.3 ? 15 : 4, now); });
      if (!fed) {
        X.couch(bx, F, 112); const up = Math.max(0, Math.sin(cl((s - 1.2) / 2.6) * Math.PI)) * (p.z > 1.95 ? 1 : 0);
        if (p.well < 0.12) { abed('motherlaw', bx + 6, F - 23, p.lie - 0.42 * up, now, up > 0.05 ? { h1: [-22, -8] } : {}); quilt(bx + 6, F - 24); }
        else { quilt(bx + 22, F - 26); const w = ramp(p.well, 0.15, 1), x = lerp(290, 344, w); person('motherlaw', x, F + 2, { step: gait('ml', x), lean: 0.34 * ramp(p.well, 0.7, 1), nod: 0.1, h1: [lerp(8, 28, w), lerp(-40, -34, w)] }); }
        person('peter', 72, F + 2, { nod: 0.12, h1: [20, -58], h2: [16, -54], breath: br(now, 1) }); if (p.well < 0.5) person('woman2', 330, F + 2, { face: -1, nod: 0.2, h1: [18, -60], h2: [14, -56], breath: br(now, 2) });
        X.jesus(p.jx, F + 2, now, { lean: 0.7 * p.bend, to: [bx - 40, F - 50], grip: p.bend });
      } else {
        A.table(236, F + 4, 150); poly([[176, F - 20], [300, F - 20], [304, F - 10], [172, F - 10]], '#efe4cc'); limb([[173, F - 11], [303, F - 11]], '#5f7fa8', 1.4); for (const u of [190, 226]) cake(u, F - 20, 0.8); person('peter', 160, F, { sit: 1, seat: 12, k: 0.96, h1: [26, -34], breath: br(now, 1), ...lit }); person('andrew', 116, F + 2, { sit: 1, seat: 12, k: 0.96, breath: br(now, 2) }); X.jesus(238, F - 4, now, { h: LIGHT.sit }); const x = lerp(362, 306, p.get); person('motherlaw', x, F + 4, { face: -1, step: gait('mf', x), nod: 0.12, h1: [28, -50], h2: [22, -47], ...lit }); limb([[x - 40, F - 47], [x - 16, F - 47]], '#b8743f', 4); cake(x - 28, F - 49, 0.9); for (let n = 0; n < 3; n++) { const u = (((now * 0.3 + n / 3) % 1) + 1) % 1; limb([[x - 34 + n * 6, F - 62 - u * 16], [x - 32 + n * 6 + Math.sin(now * 2 + n) * 2, F - 68 - u * 16]], `rgba(255,250,240,${0.55 * Math.sin(Math.PI * u)})`, 2); }
      }
    });
  };

  /** 日落后的门口 */
  const eve = (late) => ({ now, p }) => {
    const v = cam(p, now); X.town(v, now, { time: late ? 'night' : 'dusk', open: 1, lit: 1, crowd: 0 });
    lens(v, 0.86, () => { if (!late) A.crowd(-330 * p.come - 40, 70, 238, Math.round(24 * p.come), now, { k: 1.5, time: 'dusk', face: 1, seed: 12, spread: 6 }); });
    lens(v, 1, () => {
      const F = TOWN.floor + 6, c = p.come;
      person('motherlaw', TOWN.door + 14, 238, { k: 0.95, face: -1, h1: [20, -78], h2: [8, -40], breath: br(now, 3), ...lit }); oil(TOWN.door - 7, 238 - 77, 0.9, now, late ? 0.35 + 0.12 * Math.sin(now * 7) : 1);
      X.jesus(206, F, now, { lean: -0.45 * p.touch, to: [150, F - 74], grip: p.touch });
      if (late) { person('man2', 92, F + 4, { face: -1, step: null }); person('child', 66, F + 4, { k: 0.66, face: -1, h1: [-8, -60] }); return; }
      const sh = lerp(-190, 0, ramp(c, 0, 1));
      person('blind', 148 + sh, F, { step: gait('e1', sh), nod: 0.3, sit: p.touch * 0.5, seat: 30, h1: [18, -44], ...lit });
      { const x = 88 + sh; person('bearer2', x - 34, F + 6, { step: gait('e2', sh), h1: [14, -40], h2: [10, -40] }); person('bearer1', x + 34, F + 6, { step: gait('e3', sh), h1: [-10, -40], h2: [-6, -40] }); limb([[x - 26, F - 34], [x + 30, F - 34]], '#7d5a3e', 4); abed('paralytic', x + 6, F - 36, 0.95, now, { k: 0.72 }); }
      { const x = 8 + sh; person('woman', x, F + 4, { step: gait('e4', sh), h1: [18, -52], h2: [14, -48] }); person('child', x + 15, F - 48, { k: 0.46, sit: 1, seat: 12, lean: -0.3 }); }
      { const x = -44 + sh; person('elder', x, F + 7, { step: gait('e5', sh), lean: 0.2, nod: 0.1, h1: [22, -46] }); S.staff(x + 23, F + 7, 52); }
      if (p.call > 0.02) { person('unclean', 112 + sh, F + 12, { nod: -0.3 * p.call, lean: 0.1, h1: [18, -44 - 46 * p.call], h2: [4, -44 - 46 * p.call] }); }
    });
  };

  return {
    wild: wilds('day', (p, now) => X.jesus(p.jx, 246, now, { lean: 0.18 })),
    wildN: ({ now, p }) => { const v = cam(p, now); X.desert(v, now, { time: 'night', wind: 0 }); lens(v, 1, () => { X.jesus(204, 246, now, { h: LIGHT.sit, bright: 0.85 }); }); wind(now, p.a); },
    hungry: ({ now, p }) => { const v = cam(p, now); X.desert(v, now, { time: 'dusk' }); lens(v, 1, () => { X.jesus(196, 246, now, { h: LIGHT.sit, bright: 0.72 }); shade(lerp(420, 300, p.sh), 262, 1, p.sh, now); oval(240, 252, 12, 5, 'rgba(50,30,30,.25)'); put(240, 252, 0.8, () => { oval(0, -6, 15, 9, '#c99a5e'); oval(-2, -8, 11, 5, '#ddb478'); }); }); },
    stone: ({ now, p }) => { const v = cam(p, now); X.desert(v, now, { time: 'dusk' }); lens(v, 1, () => { X.jesus(270, 240, now, { h: LIGHT.stand, bright: 0.85 }); shade(96, 256, 1.1, p.sh, now); oval(202, 252, 34, 7, 'rgba(50,30,30,.28)'); put(200, 250, 1, () => { oval(0, -14, 32, 17, '#b98a56'); oval(-3, -18, 26, 11, '#d6ab70'); fade(1 - 0.7 * p.loaf, () => { limb([[-16, -20], [-6, -24], [4, -19]], '#9a7146', 2); limb([[8, -10], [20, -13]], '#9a7146', 2); }); fade(p.loaf * 0.8, () => { for (const u of [-12, 0, 12]) limb([[u - 4, -26], [u + 3, -14]], '#a8713a', 2.6); }); }); }); },
    /** 高处：天下的国 */
    kings({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [310, 140, 20], hills: ['#7a4a72', '#653f68'], y: 150 });
      lens(v, 0.36, () => { box(-1500, 150, 3400, 900, '#8d5a66'); poly([[-1500, 160], [120, 158], [250, 166], [420, 160], [1900, 156], [1900, 186], [300, 190], [60, 182], [-1500, 186]], '#e09a72'); for (let r = 0; r < 4; r++) for (let n = 0; n < 15; n++) { const x = -520 + n * 92 + r * 37, y = 182 + r * 24, on = ramp(p.show, (n % 5) * 0.12, 0.5 + (n % 5) * 0.12) * (1 - 0.5 * p.dim); for (let m = 0; m < 3; m++) A.block(x + m * 17, y - (m % 2) * 4, 17, 14 + RN[n * 3 + m + r] * 16, { time: 'dusk', lit: on, seed: n + m, dome: (n + m) % 4 === 0, c: ['#dcc59c', '#d8b0a0', '#c9c0c8'][(n + r) % 3] }); if ((n + r) % 4 === 0) A.pillar(x + 56, y + 2, 34, 5, '#f1e6cc', 'dusk'); if ((n + r) % 3 === 0) glow(x + 20, y - 8, 34, 0.5 * on); } });
      lens(v, 1, () => { poly([[-1600, 238], [40, 232], [190, 230], [236, 240], [214, 262], [230, 330], [210, 1300], [-1600, 1300]], '#6d4a58'); poly([[190, 230], [236, 240], [214, 262], [230, 330], [210, 1300], [150, 1300], [176, 300]], '#523648'); rock(30, 240, 1.3, '#836070', '#66485a'); shade(66, 250, 1, p.sh, now); X.jesus(152, 238, now); });
    },
    /** 圣殿的最高处：下面院子里的人像撒开的谷子 */
    peak({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [330, 10, 15], hills: ['#a89a8c', '#96826e'], y: 128 });
      lens(v, 0.4, () => { box(-1500, 128, 3400, 1400, '#d3b98c'); for (let r = 0; r < 3; r++) for (let n = 0; n < 24; n++) A.block(-560 + n * 46 + r * 15, 144 + r * 11, 38, 10 + RN[n + r * 9] * 9, { seed: n, dome: n % 5 === 0 }); poly([[60, 176], [520, 176], [700, 420], [-60, 420]], '#ead9b4'); for (let n = 0; n < 8; n++) limb([[60 + n * 66, 177], [-60 + n * 108, 420]], 'rgba(120,90,60,.2)', 1); for (let r = 0; r < 5; r++) limb([[40 - r * 20, 192 + r * r * 8], [540 + r * 30, 192 + r * r * 8]], 'rgba(120,90,60,.2)', 1); for (let n = 0; n < 130; n++) { const u = RN[n], w = RN[n + 130], y = 182 + w * 90; oval(200 + (u - 0.36) * (330 + w * 120) + Math.sin(now * 0.4 + n) * 1.5, y, 1.5 + w * 0.6, 1.9 + w * 0.6, ['#8a5a4a', '#5a7a84', '#b98a4a', '#7a6a8a'][n % 4]); } });
      lens(v, 1, () => { box(-1600, 226, 1808, 1200, '#efe2c6'); poly([[208, 226], [234, 236], [234, 1400], [208, 1400]], '#c7b48c'); box(-1600, 218, 1816, 10, '#e5b04c', 2); poly([[216, 218], [240, 228], [240, 238], [216, 228]], '#b98a34'); for (let r = 0; r < 7; r++) { limb([[-1600, 250 + r * 24], [208, 250 + r * 24]], 'rgba(140,110,70,.26)', 1.6); for (let n = 0; n < 14; n++) limb([[-300 + n * 44 + (r % 2) * 22, 250 + r * 24], [-300 + n * 44 + (r % 2) * 22, 274 + r * 24]], 'rgba(140,110,70,.2)', 1.6); }
        shade(60, 222, 0.7, p.sh, now); X.jesus(166, 220, now, { lean: 0.1 * Math.sin(now * 0.8) }); }); wind(now, 1.4);
    },
    leave: ({ now, p }) => { const v = cam(p, now); X.desert(v, now, { time: 'dawn' }); lens(v, 1, () => { shade(lerp(560, 260, p.sh), 258, 1, p.sh * 1.2, now); X.jesus(196, 246, now); }); },
    road: ({ now, p }) => { const v = cam(p, now); X.road(v, now, { time: 'day', city: 1 }); lens(v, 0.86, () => A.crowd(-120, 130, 240, 9, now, { k: 1.5, face: 1, seed: 4, spread: 5 })); lens(v, 1, () => X.jesus(p.jx, 254, now, { lean: 0.16 })); },
    naz: naz(0), naz2: naz(1),
    alone: ({ now, p }) => { const v = cam(p, now); X.synagogue(v, now, { seated: 0, time: 'dusk', lit: 0.8 }); lens(v, 1, () => { const x = p.ax, t = p.put; put(80, 252, 1, () => { box(-34, -22, 68, 7, '#6d4d48', 2); for (const u of [-26, 22]) box(u, -16, 5, 18, '#503640'); }); person('attend', x, SYN.floor, { step: gait('al', x), nod: 0.14, lean: 0.06, h1: [lerp(16, 24, t), lerp(-56, -70, t)], h2: [lerp(12, 18, t), lerp(-48, -62, t)] }); rolled(x + lerp(14, 26, t), SYN.floor - lerp(54, 70, t), 0.2 * (1 - t)); }); },
    widow: ({ now, p }) => { const v = cam(p, now); X.desert(v, now, { time: 'noon' }); lens(v, 1, () => { S.house(330, 240, 1.5, 0); person('elijah', p.ex, 248, { step: gait('ej', p.ex), lean: 0.08, h1: p.ex > 160 ? [27, -66] : null }); person('widow', 258, 248, { face: -1, nod: 0.12, h1: [22, -54], h2: [16, -50], breath: br(now, 1) }); limb([[222, 194], [250, 198]], '#6b4530', 3.4); limb([[224, 199], [248, 193]], '#8a5a3a', 3); }); },
    naaman: ({ now, p }) => { const v = cam(p, now); X.jordan(v, now, { crowd: 0, wade: () => { const d = 0.5 + 0.5 * Math.sin(now * 1.1 * p.dip); person('naaman', 208, 262 + 18 * d, { nod: 0.1, h1: [18, -72], h2: [8, -70] }); } }); lens(v, 1, () => { person('servant', 44, 236, { breath: br(now, 1) }); S.steed(-14, 236, 0.9, now); }); },
    cliff, through: cliff,
    /** 石子往下掉 */
    drop: ({ s, now, p }) => { const v = cam(p, now); sky('day', v, now, { hills: ['#a5a0a8', '#8c9478'], y: 60 }); lens(v, 0.5, () => { box(-1500, 70, 3400, 1200, '#a3a96c'); poly([[260, 90], [1900, 80], [1900, 130], [320, 140]], '#5f9db4'); for (let n = 0; n < 22; n++) S.bush(180 + RN[n] * 420, 170 + RN[n + 30] * 160, 0.24 + RN[n] * 0.12, '#7f9058'); });
      lens(v, 1, () => { poly([[-1600, 34], [176, 34], [196, 46], [180, 100], [198, 170], [176, 240], [192, 1400], [-1600, 1400]], '#c2a274'); poly([[150, 34], [176, 34], [196, 46], [180, 100], [198, 170], [176, 240], [192, 1400], [120, 1400], [140, 200], [124, 110]], '#9a7a54'); for (let n = 0; n < 16; n++) limb([[-60 + RN[n] * 190, 60 + n * 16], [-30 + RN[n] * 190, 64 + n * 16]], 'rgba(90,60,40,.3)', 2.4); for (const [w, x, n] of [['elder', 34, 0], ['man', 70, 1], ['bearer1', 108, 2]]) person(w, x, 38 + (n % 2) * 3, { lean: 0.14, h1: [28, -64], h2: [24, -54], breath: br(now, n) }); X.jesus(150, 42, now);
        const t = cl((s - 0.8) / 4.2) * p.f, y = 38 + t * t * 330; for (const [dx, dy, r] of [[0, 0, 6], [14, -26, 4], [-4, -52, 3]]) { const yy = y + dy * t * 1.6; if (yy > 34) oval(206 + dx + t * 16, yy, r, r * 0.85, '#7d6045'); } }); },
    cap, sick: room(0), fed: room(1), eve: eve(0), late: eve(1),
    empty: ({ now, p }) => { const v = cam(p, now); X.house(v, now, { time: 'dawn', crowd: 0 }); lens(v, 1, () => { A.matt(170, 250, 1.15); poly([[196, 246], [226, 236], [238, 240], [222, 252]], '#c9b48a'); const x = p.wx; person('motherlaw', x, HOUSE.floor + 2, { face: -1, step: gait('em', x), nod: 0.24, h1: [22, -52], h2: [17, -49], breath: br(now, 1) }); S.jar(x - 24, HOUSE.floor - 48, 0.62); }); },
    hill: ({ now, p }) => { const v = cam(p, now); X.hillside(v, now, { time: 'dawn', crowd: 0 }); lens(v, 1, () => { const jx = 296, r = p.reach; const Q = [['hired', -126], ['woman2', -92], ['man2', -62], ['peter', -30], ['motherlaw', 0], ['man', 34]]; const put1 = (w, o, n) => { const x = Math.min(p.c + o * 0.9 + 26, 262 - (4 - n) * 26), y = HILL.y(x) + 2; person(w, x, y, { k: 0.92, step: gait('hl' + n, x), lean: 0.1 * r, h1: r > 0.1 ? [lerp(8, 30, r), -58 - (n % 3) * 5] : null, breath: br(now, n) }); }; Q.slice(0, 5).forEach(([w, o], n) => put1(w, o, n)); X.jesus(jx, HILL.y(jx) + 2, now); if (r > 0.05) { const x = lerp(430, 340, r); person('man', x, HILL.y(x) + 3, { k: 0.92, face: -1, step: gait('hr', x), h1: [30, -60], h2: [26, -52] }); } }); },
    away: ({ now, p }) => { const v = cam(p, now); X.road(v, now, { time: 'dusk', city: 1 }); lens(v, 1, () => { X.jesus(p.jx, 254, now, { lean: 0.18 }); }); },
    lake: ({ now, p }) => { const v = cam(p, now); X.afloat(v, now, { time: 'night', coast: 0.6, crew: () => { const h = 0.5 + 0.5 * Math.sin(now * 1.3); person('hired', -64, -4, { k: 0.86, lean: 0.2, h1: [24, -50] }); person('peter', 66, -4, { k: 0.86, lean: 0.3 + 0.2 * h, nod: 0.2, h1: [34, -40 + 10 * h], h2: [28, -44 + 10 * h] }); limb([[96, -38 + 8 * h], [146, 4], [168, 30]], '#b7a078', 2.4); limb([[96, -34 + 8 * h], [132, 10], [148, 34]], '#b7a078', 1.6); for (let n = 0; n < 5; n++) limb([[104 + n * 11, -28 + n * 11], [102 + n * 9, -20 + n * 12]], '#b7a078', 1.2); } }); lens(v, 0.6, () => { X.boat(430, 196, 0.42, { now: now + 3, time: 'night', crew: () => { person('james', -30, -4, { k: 0.86, lean: 0.3, h1: [30, -40] }); person('john', 60, -4, { k: 0.86, face: -1 }); } }); }); },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
