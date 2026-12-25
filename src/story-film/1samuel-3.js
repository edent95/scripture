// 《撒母耳记上》第 3 章，「讲成故事」的写法：半夜有人叫一个男孩的名字，他跑去找老祭司，跑错了三次；第四次他听见了一件关于老祭司的事，天亮以后得说出来。
// 上帝不画，只有一道从上面落下来的光。会幕、灯台、帘子、约柜、以利的椅子在 shiloh-stage.js；以利的小屋、夜里的院子在这里。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { SHILOH_FOLK, shilohStage } from './shiloh-stage.js';
import { RN, chain } from './people.js';

const SAM = 0.75;
const MORE = { ...SHILOH_FOLK, prophet: { ...FOLK.nathan, wrap: '#c9b48a', band: '#5a4636', cloth: '#8c6a48', top: '#8c6a48', shade: '#6b4f34' }, m1: { ...FOLK.soldier, turban: '#c9954a', cloth: '#b5563c', top: '#b5563c', shade: '#8c3f2c', sash: '#e6c06a' }, m2: { ...FOLK.soldier, turban: '#c9954a', cloth: '#3f6f8c', top: '#3f6f8c', shade: '#2e546c', sash: '#d9823f' } };

const HOLY = { cx: 200, cy: 150, z: 0.95, up: 0, ans: 0, low: 0, veil: 0, light: 0, hug: 0 };
const HUT = { cx: 200, cy: 160, z: 1.1, bx: 300, eli: 0, bow: 0, know: 0, teach: 0 };
const TALK = { cx: 200, cy: 160, z: 1.1, bx: 60, ask: 0, hard: 0, hand: 0, tell: 0, nod: 0 };
const START = {
  // 圣所里面，夜里；同一个地方换名字，只为了隔了别的画面回来时不从头演
  holy: HOLY, call1: HOLY, call2: HOLY, call3: HOLY, word: { ...HOLY, low: 0.7 }, word2: { ...HOLY, low: 0.7, up: 1, light: 1 }, last: HOLY,
  day: { cx: 200, cy: 150, z: 0.9 }, walk: { cx: 200, cy: 150, z: 1 }, meat: { cx: 160, cy: 160, z: 1 }, ark: { cx: 330, cy: 170, z: 1.4, open: 0 },
  yard: { cx: 200, cy: 150, z: 0.9 }, yard2: { cx: 200, cy: 150, z: 0.9 }, back: { cx: 200, cy: 150, z: 0.9 }, across: { cx: 200, cy: 150, z: 0.9 },
  hut1: HUT, hut2: HUT, hut3: HUT, seer: { cx: 200, cy: 150, z: 1 }, stand: { cx: 200, cy: 160, z: 1 },
  door: { cx: 230, cy: 150, z: 0.9, open: 0, sweep: 0 }, raise: { cx: 200, cy: 160, z: 1.1 }, talk: TALK,
  grow: { cx: 60, cy: 150, z: 1, on: 0 }, map: { cx: 200, cy: 130, z: 0.8 }, come: { cx: 200, cy: 150, z: 0.9 }, sons: { cx: 160, cy: 150, z: 1 }, plain: { cx: 200, cy: 150, z: 0.9 },
};
export const BEATS = chain(START, [
  ['示罗的圣所只剩一盏灯还亮着', 'holy', 7, { cx: 190, cy: 146, z: 0.78 }],
  ['灯旁边躺着一个男孩', 'holy', 7, { cx: 134, cy: 192, z: 1.9 }],
  ['母亲一年来看他一次', 'day', 7, { cx: 176, cy: 172, z: 1.5 }],
  ['走路的时候，他把手搭在', 'walk', 7, { cx: 216, cy: 168, z: 1.45 }],
  ['百姓拿肉来献给上帝', 'meat', 7, { cx: 96, cy: 168, z: 1.45 }],
  ['帘子后面放着', 'ark', 7, { cx: 326, cy: 160, z: 2, open: 0.9 }],
  ['耶和华的话很少', 'holy', 7, { cx: 170, cy: 130, z: 1.05 }],
  ['撒母耳闭上了眼睛', 'holy', 6, { cx: 112, cy: 208, z: 2.8, low: 0.35 }],
  ['有人叫他的名字', 'call1', 6, { cx: 150, cy: 158, z: 1.2, light: 0.55 }],
  ['撒母耳应了一声', 'call1', 5, { cx: 110, cy: 186, z: 2.1, up: 1, light: 0 }],
  ['他光着脚跑过院子', 'yard', 7, { cx: 262, cy: 164, z: 1.25 }],
  ['老人翻过身来', 'hut1', 6, { cx: 150, cy: 184, z: 1.75 }],
  ['把毯子拉到下巴', 'call2', 6, { cx: 120, cy: 196, z: 2.1, low: 0.2 }],
  ['那个声音又来了', 'call2', 6, { cx: 160, cy: 140, z: 1, light: 0.65 }],
  ['他又起来，又走过院子', 'yard2', 6, { cx: 170, cy: 150, z: 0.85 }],
  ['「我的儿子，我没有叫你', 'hut2', 6, { cx: 170, cy: 176, z: 1.5 }],
  ['撒母耳在门口站了一会儿', 'hut2', 6, { cx: 296, cy: 170, z: 1.9, bow: 1, bx: 322 }],
  ['第三次，声音来了', 'call3', 5, { cx: 140, cy: 170, z: 1.5, light: 0.8, up: 1, low: 0.4 }],
  ['这一次，以利没有叫他回去', 'hut3', 6, { cx: 134, cy: 176, z: 1.7, eli: 1, bx: 232 }],
  ['他明白了。叫这孩子的', 'hut3', 6, { cx: 100, cy: 168, z: 2.6, know: 1 }],
  ['以利当了一辈子祭司', 'hut3', 6, { cx: 176, cy: 160, z: 1.15 }],
  ['如果再有人叫你', 'hut3', 7, { cx: 168, cy: 172, z: 1.95, teach: 1, bow: 0.3 }],
  ['撒母耳一路走，一路小声念着', 'back', 7, { cx: 210, cy: 164, z: 1.4 }],
  ['灯火只剩豆子大的一点', 'word', 6, { cx: 226, cy: 152, z: 2.2, low: 0.85 }],
  ['耶和华来了，站在那里', 'word', 7, { cx: 160, cy: 136, z: 0.95, light: 1 }],
  ['「撒母耳！撒母耳！」', 'word', 5, { cx: 120, cy: 176, z: 1.9, up: 1 }],
  ['撒母耳的心跳得很快', 'word', 6, { cx: 116, cy: 200, z: 2.6, ans: 1 }],
  ['两只耳朵都要嗡嗡作响', 'word', 7, { cx: 180, cy: 138, z: 0.85, ans: 0 }],
  ['然后，说到了以利', 'across', 7, { cx: 306, cy: 170, z: 1.7 }],
  ['从前有一位先知来见过以利', 'seer', 7, { cx: 230, cy: 166, z: 1.4 }],
  ['他却没有制止他们', 'stand', 8, { cx: 170, cy: 164, z: 1.25 }],
  ['声音停了。撒母耳抓着毯子', 'word2', 7, { cx: 112, cy: 190, z: 2.4, light: 0, hug: 1 }],
  ['以利就睡在院子那一头', 'across', 6, { cx: 190, cy: 150, z: 0.85 }],
  ['天亮了，他跟平常一样去开门', 'door', 7, { cx: 250, cy: 166, z: 1.35, open: 1 }],
  ['他把门口扫了一遍', 'door', 7, { cx: 214, cy: 196, z: 1.9, sweep: 1 }],
  ['是这个老人把他养大的', 'raise', 7, { cx: 200, cy: 176, z: 1.6 }],
  ['「我的儿子撒母耳。」', 'talk', 5, { cx: 236, cy: 156, z: 0.95 }],
  ['撒母耳放下扫帚', 'talk', 6, { cx: 226, cy: 168, z: 1.3, bx: 256 }],
  ['他对你说了什么话', 'talk', 6, { cx: 296, cy: 166, z: 1.9, ask: 1 }],
  ['撒母耳看着自己的脚', 'talk', 6, { cx: 250, cy: 192, z: 2.6, ask: 0, nod: 1 }],
  ['以利把话说重了', 'talk', 6, { cx: 286, cy: 160, z: 1.6, hard: 1 }],
  ['撒母耳开口了，声音很小', 'talk', 7, { cx: 250, cy: 176, z: 2.3, hard: 0, tell: 1, nod: 0.4 }],
  ['听到最后一个字', 'talk', 6, { cx: 318, cy: 158, z: 2.5, tell: 0 }],
  ['他看怎样好，就怎样做吧', 'talk', 7, { cx: 280, cy: 144, z: 1 }],
  ['摸到撒母耳的头', 'talk', 8, { cx: 280, cy: 176, z: 2.3, hand: 1, nod: 0.7 }],
  ['母亲带来的袍子，一件比一件长', 'grow', 8, { cx: 210, cy: 164, z: 1.2, on: 3 }],
  ['消息越传越远', 'map', 8, { cx: 200, cy: 140, z: 1.05 }],
  ['人人都知道了', 'come', 7, { cx: 206, cy: 160, z: 1.2 }],
  ['从前很少听见的话，现在又听见了', 'last', 7, { cx: 170, cy: 140, z: 0.9, light: 1, up: 1 }],
  ['夜里再有声音叫他的名字', 'last', 6, { cx: 116, cy: 172, z: 2, ans: 1 }],
  ['还在圣所里当祭司', 'sons', 7, { cx: 130, cy: 166, z: 1.5 }],
  ['往西走，山地到了头', 'plain', 9, { cx: 214, cy: 160, z: 1.15 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), H = shilohStage(S), { poly, limb, box, oval, glow, fade, put, lens, wash, person, cam, flat, sky, above, staff } = S;
  const ov = (x) => ((x % 1) + 1) % 1, br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5;
  const TALL = 1.02;
  /** 圣所里，撒母耳的垫子在 x 112；up 坐起来，ans 抬头举手答话，hug 抓着毯子 */
  const holy = ({ s, now, p, B }) => {
    const v = cam(p, now), late = B.set === 'last', k = late ? TALL : SAM, L = p.light, wake = ramp(p.up, 0, 0.55);
    H.inside(v, now, { night: 1, lamp: lerp(1, 0.18, p.low), veil: 0.12, shine: 0.1 + 0.4 * L });
    lens(v, 1, () => {
      const x = 112, y = 250; if (L > 0.01) above(x + 4, y - 6, L * 0.95, now); oval(x, y + 2, 66, 7, 'rgba(10,8,30,.28)');
      if (wake < 0.5) H.sleeper(x, y, k * 1.12, now, { skin: FOLK.samuelboy.skin, hair: FOLK.samuelboy.hair });
      else {
        put(x, y, k * 1.12, () => { box(-52, -4, 112, 6, '#c9a878', 3); oval(-40, -8, 13, 5, '#efe5cf'); });
        const u = ramp(p.up, 0.5, 1), a = p.ans, h = p.hug, far = B.at.startsWith('撒母耳应') ? Math.sin(s * 1.6) * 0.1 : 0;
        person('samuelboy', x - 12, y - 4 * k, { k, sit: 1, seat: 10, lean: lerp(-0.3, h ? 0.12 : 0.04, u), nod: h ? 0.3 : -0.16 * u + far, h1: h ? [18, -30] : a > 0.02 ? [lerp(17, 14, a), lerp(-21, -43 - Math.abs(Math.sin(now * 5)) * 1.4, a)] : null, h2: h ? [15, -27] : null, breath: br(now) });
        put(x, y, k * 1.12, () => { const q = h * 9; poly([[-22, -3], [-18, -13 - q], [-2, -17 - q], [14, -14 - q * 0.3], [34, -13], [54, -10], [58, -3]], '#6f8fb0'); limb([[-21, -5], [-17, -13 - q], [-2, -17 - q]], '#c5d6e4', 3.2); limb([[10, -12], [32, -7]], 'rgba(20,20,60,.18)', 2); }); if (h) for (const o of [2, 8]) oval(x + o * k - 1, y - 31 * k + (o === 2 ? 2 : 0), 3.6 * k, 3.6 * k, FOLK.samuelboy.skin);
      }
    });
  };
  /** 以利的小屋：床在左边，门在右边，门外是夜 */
  const hut = ({ s, now, p, B }) => {
    const v = cam(p, now); wash(['#1c1838', '#372a48', '#4c384e']);
    lens(v, 1, () => {
      box(-1600, 232, 3600, 700, '#33264a'); for (let k = 0; k < 40; k++) box(-700 + RN[k] * 1700, -60 + RN[k + 40] * 270, 24, 4, 'rgba(10,8,30,.2)', 2); for (let k = -5; k < 9; k++) box(k * 150 - 40, -400, 16, 450, '#2a203c'); box(-1600, 46, 3600, 12, '#2a203c');
      // 门外：院子和帐幕
      box(300, 96, 82, 138, '#2a203c', 4); g.save(); g.beginPath(); g.rect(308, 104, 66, 130); g.clip(); box(300, 90, 90, 150, '#1f2756'); for (let n = 0; n < 9; n++) oval(310 + RN[n + 3] * 60, 108 + RN[n + 13] * 50, 1, 1, 'rgba(240,236,255,.8)'); poly([[300, 176], [322, 152], [360, 142], [390, 150], [390, 214], [300, 214]], '#2b2742'); box(334, 178, 16, 36, '#f0b866'); glow(342, 196, 40, 0.5); box(300, 212, 90, 30, '#34345a'); g.restore();
      // 架子、水罐、油灯
      box(196, 126, 66, 5, '#2a203c'); S.jar(212, 126, 0.6, '#8a5545'); S.jar(240, 126, 0.5, '#7a5a5a'); const lit = 0.75; glow(44, 150, 190, 0.3 * lit); box(24, 172, 34, 5, '#4a3448', 2); box(38, 176, 5, 58, '#4a3448'); S.oil(38, 172, 0.9, now, lit);
      // 床与以利
      const e = ramp(p.eli, 0, 0.8), t = p.teach, X = 108; box(X - 46, 226, 128, 9, '#6d4a40', 2); for (const x of [X - 42, X + 70]) box(x, 233, 8, 16, '#6d4a40');
      if (e < 0.5) { H.sleeper(X + 18, 227, 1.15, now, { face: -1, skin: FOLK.eli.skin, hair: '#efe9dd', beard: 1, blanket: '#7a5a8a', edge: '#c9b3d3' }); if (!B.at.startsWith('撒母耳在门口')) limb([[X + 48, 214], [X + 62, 200 + Math.sin(now * 2) * 1.5]], FOLK.eli.skin, 5.4); } else {
        box(X - 46, 218, 128, 9, '#c9a878', 3); person('eli', X, 249, { sit: 1, seat: 33, lean: lerp(-0.2, 0.05, ramp(p.eli, 0.5, 1)) + t * 0.12, nod: p.know > 0.5 && t < 0.3 ? -0.16 : 0, h1: t > 0.02 ? [lerp(17, 40, t), lerp(-44, -58 - Math.sin(now * 2) * 2, t)] : p.know > 0.3 ? [19, -52] : null, breath: br(now) }); poly([[X - 40, 218], [X - 34, 205], [X - 10, 206], [X - 6, 226], [X - 42, 226]], '#7a5a8a');
      }
      // 撒母耳
      const gone = B.at.startsWith('撒母耳在门口'), base = B.set === 'hut3' ? 232 : 214, start = 330, x = gone ? lerp(214, 306, ramp(s, 0, 1.8)) : B.at.startsWith('以利当') || p.know > 0.02 || t > 0.02 ? base - t * 44 : lerp(start, base, ramp(s, 0, 1.3)), mv = gone ? s < 1.8 : p.know < 0.02 && s < 1.3;
      const f = gone && s < 2.6 ? 1 : -1; person('samuelboy', x, 252, { k: SAM, face: f, step: mv ? now * (B.set === 'hut1' ? 10 : 6) : null, lean: B.set === 'hut1' && mv ? 0.2 : 0.04, nod: t > 0.3 ? -0.16 : 0.08, h1: !gone && !mv && t < 0.3 ? [12, -52] : null, breath: br(now) + (B.set === 'hut1' ? Math.sin(now * 7) * 0.5 : 0) });
    });
  };
  /** 夜里的院子：帐幕在左，以利的小屋在右；who(x) 撒母耳 */
  const night = (v, now, lit = 0.6) => {
    sky('night', v, now, { sun: [330, 18, 13], hills: ['#2c3160', '#232650'] });
    lens(v, 0.86, () => { H.fence(-1454, 1900, 216, 1); box(-1600, 214, 3600, 60, '#34345a'); });
    lens(v, 1, () => { flat(222, '#34345a'); H.tabernacle(20, 227, 0.86, { now, open: 1, lit, night: 1 }); poly([[-8, 228], [48, 228], [120, 320], [10, 320]], 'rgba(255,206,130,.1)');
      put(372, 232, 1, () => { box(-52, -84, 112, 84, '#5a4c68'); box(-58, -92, 124, 10, '#3f3552', 2); box(-22, -58, 34, 58, '#c98f56', 2); glow(-5, -26, 70, 0.4); box(28, -58, 16, 15, '#c98f56', 1); for (let n = 0; n < 6; n++) box(-48 + RN[n + 20] * 90, -78 + RN[n + 30] * 66, 9, 3, 'rgba(20,16,46,.3)', 1); });
      poly([[-1500, 250], [1900, 250], [1900, 262], [-1500, 262]], 'rgba(160,160,210,.06)'); });
  };
  const boyAt = (x, y, now, run, o = {}) => { oval(x, y + 2, 17, 3.4, 'rgba(10,8,30,.3)'); person('samuelboy', x, y, { k: SAM, step: run ? now * run : null, breath: br(now), ...o }); };
  const talk = ({ s, now, p, B }) => {
    const v = cam(p, now); H.court(v, now, { kind: 'day', open: 1, lit: 0.12, fire: 0, chair: false, sun: [96, 40, 17], hills: ['#c0a88c', '#a8946f'] });
    lens(v, 1, () => {
      const h = p.hand, X = 332; H.seat(X, 250); person('eli', X, 250, { face: -1, sit: 1, seat: 29, lean: 0.05 + p.hard * 0.14 + p.ask * 0.05 + h * 0.16, nod: B.at.startsWith('听到') ? 0.16 : -0.02, h1: h > 0.02 ? [lerp(26, 41, h), lerp(-50, -72, h)] : p.hard > 0.02 ? [lerp(26, 34, p.hard), lerp(-50, -76 - Math.sin(now * 5) * 3, p.hard)] : p.ask > 0.02 ? [lerp(26, 38, p.ask), lerp(-50, -54, p.ask)] : [26, -50], h2: [23, -44], breath: br(now) }); limb([[X - 22, 252], [X - 22, 176]], '#7a4f30', 3.6);
      const mv = Math.abs(p.bx - B.p.bx) > 2, x = p.bx + h * 30, y = 252, t = p.tell; person('samuelboy', x, y, { k: SAM, step: mv ? now * 5.4 : null, nod: 0.42 * p.nod, lean: 0.03 * p.nod, h1: t > 0.02 ? [lerp(8, 20, t), lerp(-42, -50 - Math.sin(now * 3) * 2, t)] : p.nod > 0.3 ? [9, -44] : null, h2: p.nod > 0.3 && t < 0.5 ? [7, -42] : null, breath: br(now, 1) });
      if (h > 0.5) limb([[x + 1, y - 82], [x + 12, y - 80]], FOLK.eli.skin, 5.4);
      if (p.bx < 90) broom(x + 11, y - 34, 0.12); else { limb([[96, 254], [152, 250]], '#8a5a34', 3); poly([[152, 246], [172, 242], [174, 254], [152, 253]], '#d9b060'); }
    });
  };
  const broom = (x, y, r) => put(x, y, 1, () => { limb([[0, -26], [0, 22]], '#8a5a34', 2.8); poly([[-3, 20], [3, 20], [9, 38], [-9, 38]], '#d9b060'); for (const u of [-4, 0, 4]) limb([[u * 0.5, 23], [u, 36]], '#b88f42', 1.2); }, r);
  const all = {
    holy, call1: holy, call2: holy, call3: holy, word: holy, word2: holy, last: holy, hut1: hut, hut2: hut, hut3: hut, talk,
    /** 哈拿一年来一次，带一件小袍子 */
    day({ s, now, p }) { const v = cam(p, now); H.court(v, now, { kind: 'day', fire: 14 }); lens(v, 1, () => { const u = ramp(s, 0.4, 2.4), x = 178; person('hannah', x, 250, { face: 1, step: s < 0.4 ? null : null, lean: 0.2, nod: 0.12, h1: [34, -52], h2: [32, -58], breath: br(now) }); person('elkanah', 130, 246, { face: 1, breath: br(now, 2) }); person('samuelboy', 238, 252, { k: 0.62, face: -1, nod: -0.16, h1: [lerp(8, 22, u), lerp(-40, -62, u)], h2: [lerp(5, 20, u), lerp(-40, -56, u)], breath: br(now, 1) }); put(219, 196, 1, () => { poly([[-15, -8], [-5, -11], [0, -7], [5, -11], [15, -8], [21, 5], [13, 8], [11, 2], [13, 29], [-13, 29], [-11, 2], [-13, 8], [-21, 5]], '#8fb0cf'); limb([[-13, 27], [13, 27]], '#f0d9a0', 2.4); limb([[-5, -10], [0, -6], [5, -10]], '#f0d9a0', 2); limb([[0, -5], [0, 25]], '#6f8fb0', 1.4); }, Math.sin(now * 1.4) * 0.03); }); },
    /** 以利看不见，手搭着撒母耳的肩走路 */
    walk({ s, now, p }) { const v = cam(p, now); H.court(v, now, { kind: 'noon', fire: 10 }); lens(v, 1, () => { const x = 186 + s * 7; oval(x + 14, 254, 46, 5, 'rgba(80,50,30,.18)'); person('eli', x - 18, 252, { face: 1, lean: 0.12, nod: 0.06, step: now * 3, h1: [36, -60], breath: br(now) }); person('samuelboy', x + 24, 254, { k: SAM, face: 1, step: now * 3 + 1, h1: [16, -46], breath: 0 }); limb([[x + 14, 193], [x + 23, 194]], FOLK.eli.skin, 5.4); limb([[x + 36, 256], [x + 36, 178]], '#7a4f30', 3); }); },
    /** 两个儿子当着百姓的面从锅里叉肉 */
    meat({ s, now, p }) { const v = cam(p, now); H.court(v, now, { kind: 'day', fire: 26, chair: true }); lens(v, 1, () => {
      S.blaze(112, 256, 34, 15, now); for (const u of [-1, 1]) limb([[112 + u * 26, 256], [112 + u * 18, 226]], '#3a2a2a', 4); g.beginPath(); g.ellipse(112, 226, 28, 18, 0, 0, Math.PI); g.fillStyle = '#4a3a3e'; g.fill(); oval(112, 226, 28, 6, '#6a565a'); oval(112, 226, 23, 4, '#a8693f'); for (let n = 0; n < 4; n++) { const u = ov(now * 0.4 + n / 4); oval(104 + n * 6 + Math.sin(now + n) * 3, 218 - u * 40, 4 + u * 7, 3 + u * 5, `rgba(255,250,240,${0.3 * (1 - u)})`); }
      const q = 0.5 - 0.5 * Math.cos(Math.min(s, 6) * 1.6), hy = lerp(-52, -76, q); person('hophni', 162, 254, { face: -1, lean: 0.14, h1: [28, hy], breath: br(now) }); const fx = 162 - 28, fy = 254 + hy; limb([[fx + 26, fy - 22], [fx - 14, fy + 12]], '#5a5f6a', 3.2); for (const u of [-5, 0, 5]) limb([[fx - 14, fy + 12], [fx - 21 + u * 0.8, fy + 24 + u * 0.4]], '#5a5f6a', 2.2); if (q > 0.2) { oval(fx - 20, fy + 23, 11, 7.6, '#a8553c', 0.3); oval(fx - 22, fy + 21, 4, 3, '#f0ddc0', 0.3); }
      person('phinehas', 206, 250, { face: -1, h1: [18, -56], breath: br(now, 1) }); person('man', 58, 254, { face: 1, lean: -0.06, h1: [22, -62], h2: [18, -56], breath: br(now, 2) }); person('woman', 20, 250, { face: 1, nod: 0.24, h1: [14, -50], breath: br(now, 3) }); }); },
    ark({ s, now, p }) { const v = cam(p, now); H.inside(v, now, { night: 0.9, lamp: 0.8, veil: lerp(0.05, 0.95, p.open), shine: 0.7 * p.open }); },
    yard({ s, now, p }) { const v = cam(p, now); night(v, now); lens(v, 1, () => { const x = lerp(60, 356, cl(s / 5.5)); boyAt(x, 250, now, s < 5.5 ? 11 : 0, s >= 5.5 ? {} : { lean: 0.24, h1: [16 + Math.sin(now * 11) * 9, -54], h2: [-2 - Math.sin(now * 11) * 9, -52] }); }); },
    yard2({ s, now, p }) { const v = cam(p, now); night(v, now); lens(v, 1, () => { const x = lerp(60, 280, cl(s / 6)); boyAt(x, 252, now, s < 6 ? 5 : 0); }); },
    back({ s, now, p }) { const v = cam(p, now); night(v, now, 0.35); lens(v, 1, () => { const x = lerp(330, 120, cl(s / 7)); boyAt(x, 252, now, s < 7 ? 3.6 : 0, { face: -1, nod: 0.14, h1: [10, -62 + Math.sin(now * 5) * 1.2] }); }); },
    /** 院子那一头，以利的窗还亮着 */
    across({ now, p }) { const v = cam(p, now); night(v, now, 0.3); },
    /** 从前那位先知来见以利 */
    seer({ s, now, p }) { const v = cam(p, now); H.court(v, now, { kind: 'dusk', fire: 0, lit: 0.4, sun: [80, 104, 18] }); lens(v, 1, () => { person('eli', 318, 238, { face: -1, sit: 1, seat: 29, h1: [22, -46], nod: 0.1, breath: br(now) }); const x = lerp(120, 216, ramp(s, 0, 2)); person('prophet', x, 250, { face: 1, step: s < 1.9 ? now * 5 : null, h1: s > 2 ? [26, -76 - Math.sin(now * 2) * 3] : null, breath: br(now, 1) }); if (s < 2) staff(x + 12, 250, 90, 1); else limb([[x - 8, 250], [x - 8, 160]], '#8a5a34', 3); }); },
    /** 以利对着两个儿子的背影，伸出去的手停在半空 */
    stand({ s, now, p }) { const v = cam(p, now); H.court(v, now, { kind: 'dusk', fire: 14, lit: 0.3, sun: [70, 100, 18] }); lens(v, 1, () => { const u = ramp(s, 0.4, 1.8) * (1 - 0.75 * ramp(s, 4, 6)); person('eli', 262, 250, { face: -1, lean: 0.08 * u, h1: [lerp(8, 34, u), lerp(-42, -62, u)], nod: 0.1 + 0.2 * ramp(s, 4, 6), breath: br(now) }); staff(270, 252, 84); const x = 150 - s * 9; person('hophni', x, 252, { face: -1, step: now * 4.6, nod: -0.06 }); person('phinehas', x + 42, 248, { face: -1, step: now * 4.6 + 1.3, nod: -0.06 }); }); },
    /** 早上开门、扫门口 */
    door({ s, now, p, B }) { const v = cam(p, now); H.court(v, now, { kind: 'dawn', fire: 0, open: B.at.startsWith('天亮') ? cl(p.open * 0.25 + 0.75 * cl(s / 5.5)) * p.open : 1, lit: 0.3, sun: [70, 96, 17] }); lens(v, 1, () => {
      if (p.sweep < 0.02) { const o = cl(s / 5.5), x = lerp(236, 268, o); person('samuelboy', x, 240, { k: SAM, face: 1, lean: 0.22, nod: 0.12, step: s < 5.5 ? now * 1.6 : null, h1: [22, -62], h2: [20, -54], breath: br(now) }); } else { const q = Math.sin(now * 2.4), x = 216; person('samuelboy', x, 252, { k: SAM, face: 1, lean: 0.24, nod: 0.36, h1: [21 + q * 4, -40], h2: [17 + q * 4, -30], breath: br(now) }); broom(x + 18 + q * 4, 226, -0.3 - q * 0.22); for (let n = 0; n < 4; n++) { const u = ov(now * 0.6 + n / 4); oval(x + 34 + u * 34, 252 - u * 10, 3 + u * 7, 2 + u * 3, `rgba(255,236,200,${0.42 * (1 - u)})`); } } }); },
    /** 小时候：以利蹲下来，教他点灯 */
    raise({ s, now, p }) { const v = cam(p, now); H.inside(v, now, { night: 0.55, lamp: 0.55, veil: 0.05, shine: 0.1 }); lens(v, 1, () => { person('eli', 142, 250, { face: 1, lean: 0.24, nod: 0.12, h1: [36, -48], h2: [30, -46], breath: br(now) }); person('samuelboy', 184, 250, { k: 0.5, face: 1, nod: -0.1, h1: [26, -66], h2: [22, -62], breath: br(now, 1) }); S.jar(203, 214, 0.42, '#c2713f'); limb([[178, 201], [186, 206]], FOLK.eli.skin, 5); glow(210, 196, 60, 0.3); }); },
    /** 一年一件袍子，人越来越高 */
    grow({ s, now, p }) { const v = cam(p, now); sky('dawn', v, now, { sun: [330, 70, 16], hills: ['#b98a86', '#9a7672'] }); lens(v, 1, () => { flat(222, '#cda772'); H.fence(-1454, 1900, 228); box(-1600, 226, 3600, 90, '#cda772'); for (let n = 0; n < 4; n++) { const a = cl(p.on - n + 1), k = [0.5, 0.68, 0.86, 1.04][n], x = 84 + n * 78; if (a < 0.02) continue; fade(a, () => { oval(x, 252, 24 * k, 4, 'rgba(80,50,30,.2)'); person('samuelboy', x, 250, { k, face: 1, breath: br(now, n), h1: n === 3 ? [17, -50] : null }); }); } }); },
    /** 从高处看全国：一条条路，人往外走 */
    map({ s, now, p }) { const v = cam(p, now); sky('noon', v, now, { sun: [70, 14, 13], hills: ['#a9b5a8', '#93a58a'], y: 128 }); lens(v, 1, () => { flat(130, '#b9b57c'); S.ridge(156, 16, '#a3aa70', 0.021, 2); S.ridge(196, 18, '#b4a968', 0.017, 5); S.ridge(250, 20, '#c9b272', 0.013, 1);
      const P = [[200, 206], [84, 158], [330, 150], [36, 226], [372, 228], [214, 262]]; for (const [x, y] of P.slice(1)) { g.beginPath(); g.moveTo(200, 206); g.quadraticCurveTo((200 + x) / 2 + (y - 206) * 0.4, (206 + y) / 2 + 9, x, y); g.strokeStyle = '#ecd9a6'; g.lineWidth = 5; g.lineCap = 'round'; g.stroke(); }
      P.forEach(([x, y], n) => { const k = n ? lerp(0.3, 0.56, (y - 150) / 110) : 0.5; if (n) for (const [u, w] of [[-26, -2], [16, 0], [-6, 6]]) S.house(x + u * k * 1.6, y + w, k, ramp(s, 1.2 + n * 0.5, 2 + n * 0.5) * 0.9); else H.tabernacle(200, 208, 0.27, { now, lit: 1 }); });
      for (let n = 1; n < 6; n++) for (let q = 0; q < 2; q++) { const u = ov(s * 0.16 + q * 0.5), [x, y] = P[n], m = 2 * u * (1 - u), X = (1 - u) ** 2 * 200 + m * ((200 + x) / 2 + (y - 206) * 0.4) + u * u * x, Y = (1 - u) ** 2 * 206 + m * ((206 + y) / 2 + 9) + u * u * y; S.soldier(X, Y, 0.9, ['#b8433a', '#3f6f9f', '#7a4a6a'][n % 3], '#7a4c34'); } }); },
    /** 百姓来听长大的撒母耳说话 */
    come({ s, now, p }) { const v = cam(p, now); H.court(v, now, { kind: 'day', fire: 8, chair: false }); lens(v, 1, () => { person('samuelboy', 262, 244, { k: TALL, face: -1, h1: [28, -62 - Math.sin(now * 1.8) * 4], breath: br(now) }); [['man2', 190, 252], ['woman', 158, 256], ['brother', 122, 250], ['elder', 88, 256], ['woman2', 52, 250], ['child', 214, 258], ['servant', 14, 256]].forEach(([w, x, y], n) => { const d = (1 - ramp(s, 0, 1.6 + n * 0.2)) * 60; person(w, x - d, y, { k: w === 'child' ? 0.6 : 0.98, face: 1, step: d > 1 ? now * 5 + n : null, h1: n % 3 === 1 ? [15, -52] : null, breath: br(now, n) }); }); }); },
    /** 两个儿子还在：坐着吃肉，太阳快下山 */
    sons({ s, now, p }) { const v = cam(p, now); H.court(v, now, { kind: 'dusk', fire: 16, lit: 0.3, sun: [60, 104, 18], chair: false }); lens(v, 1, () => { box(98, 226, 62, 6, '#7a5038', 2); for (const x of [104, 148]) box(x, 232, 6, 24, '#6b4530'); oval(128, 224, 20, 4.4, '#c98f4a'); for (const [x, r] of [[120, -0.4], [134, 0.4]]) { oval(x, 218, 10, 6.4, '#a8553c', r); limb([[x + 8 * Math.sign(r), 217], [x + 17 * Math.sign(r), 212]], '#f0ddc0', 3); } for (const x of [66, 192]) box(x - 12, 234, 24, 22, '#8c7660', 3); const q = 0.5 + 0.5 * Math.sin(now * 1.4); person('hophni', 70, 256, { face: 1, sit: 1, seat: 24, h1: [lerp(30, 15, q), lerp(-36, -70, q)], breath: br(now) }); oval(70 + lerp(33, 18, q), 256 + lerp(-38, -72, q), 6, 4, '#a8553c'); person('phinehas', 188, 256, { face: -1, sit: 1, seat: 24, lean: -0.08, h1: [28, -40], breath: br(now, 2) }); }); },
    /** 海边的平原，有人在磨枪 */
    plain({ s, now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [260, 112, 21], hills: null }); lens(v, 0.5, () => { box(-1600, 152, 3600, 600, '#6d5a86'); for (let n = 0; n < 11; n++) { const w = 26 + n * 5 + Math.sin(now * 1.4 + n) * 6; box(240 - w / 2, 156 + n * 4, w, 1.8, 'rgba(255,214,150,.6)', 1); } }); lens(v, 1, () => { flat(206, '#a87858'); for (const [x, k, c] of [[-60, 0.8, '#7a3a42'], [40, 0.66, '#3a4f72'], [350, 0.74, '#7a3a42'], [450, 0.8, '#3a4f72']]) put(x, 216, k, () => { for (let n = 0; n < 6; n++) poly([[-48 + n * 16, 0], [-32 + n * 16, 0], [-21.3 + n * 10.7, -46], [-32 + n * 10.7, -46]], n % 2 ? c : '#c9a98a'); poly([[-36, -46], [0, -74], [36, -46]], c); poly([[-10, 0], [-6, -34], [6, -34], [10, 0]], '#ffc87a'); });
      const wh = [['m1', 130, 1], ['m2', 292, -1]]; wh.forEach(([w, x, f], n) => { box(x - 12, 236, 24, 20, '#7d6652', 4); const q = Math.sin(now * 4 + n * 2); philSit(w, x, 256, f, q, now, n); }); for (let n = 0; n < 6; n++) { const r = (n - 2.5) * 0.09; put(212 + n * 3, 248, 1, () => { limb([[0, 0], [0, -108]], '#6d4530', 2.8); poly([[-4, -108], [0, -123], [4, -108]], '#f3dcc0'); }, r); } }); },
  };
  /** 坐着磨枪的非利士人，头上一圈羽毛 */
  const philSit = (w, x, y, f, q, now, n) => { person(w, x, y, { face: f, sit: 1, seat: 24, lean: 0.2, nod: 0.2, h1: [30 + q * 4, -36], h2: [12, -34], breath: 0 }); const sx = -4 + Math.sin(0.2) * 35, sy = -24 - Math.cos(0.2) * 35, r = 0.31; put(x + (sx + Math.sin(r) * 15) * f, y + sy - Math.cos(r) * 15, 1, () => { for (let k = 0; k < 7; k++) { const u = -9 + k * 3.4; limb([[u, -9], [u * 1.25, -23 + Math.abs(k - 3) * 0.9]], k % 2 ? '#e9dcc0' : '#c9503f', 2.8); } limb([[-11, -8], [12, -9.6]], '#e9c978', 3.4); }, r * f); put(x, y, 1, () => { limb([[-14, -30], [54, -38]], '#8a5a34', 3); poly([[53, -43], [71, -40], [54, -33]], '#e6ecee'); oval(31 + q * 4, -40, 7, 3.4, '#5f5a66', -0.1); }, 0, f); if (q > 0.6) for (let k = 0; k < 4; k++) oval(x + f * (52 + k * 5), y - 46 - RN[(k + Math.floor(now * 9)) % 90] * 14, 1.2, 1.2, '#ffe19a'); };
  return all;
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
