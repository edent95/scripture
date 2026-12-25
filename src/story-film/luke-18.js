// 《路加福音》第 18 章，「讲成故事」的写法：天天来的寡妇、远远站着的税吏、空着手的孩子、舍不得的官长，最后是路边那个越喊越响的瞎子。
// 耶稣只画光。布景在 gospel-stage.js，法官的屋子和比方里的小场面写在这里；p 里的 cx、cy、z 是镜头。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN } from './people.js';
import { GOSPEL_FOLK, LIGHT, gospelStage } from './gospel-stage.js';

/** 每次回到一个布景都另起一个名字：人和东西从上次离开的样子接着演，镜头从稍远处推过来。rows = [正文里的几个字, 布景, 演几秒, 变到的样子, 这一次从什么样子开始] */
const visits = (BASE, rows) => {
  const START = {}, BEATS = [], seen = {}; let last, id;
  rows.forEach(([at, set, dur, q, from], i) => {
    const was = seen[set] ?? { ...C0, ...BASE[set] }, p = { ...was, ...q };
    if (set !== last) { id = `${set}_${i}`; START[id] = { ...was, cx: lerp(p.cx, 200, 0.12), cy: lerp(p.cy, 150, 0.12), z: p.z * 0.86, ...from }; }
    seen[set] = p; last = set; BEATS.push({ at, set: id, dur, p });
  });
  return { START, BEATS };
};
const named = (START, S) => Object.fromEntries(Object.keys(START).map((id) => [id, S[id.replace(/_\d+$/, '')]]));
/** 还在走就迈步；朝哪边走就朝哪边看 */
const going = (p, B, key, now, w = 6) => (Math.abs(p[key] - B.p[key]) > 0.6 ? now * w : null);
const wrap1 = (n) => ((n % 1) + 1) % 1;
const C0 = { cx: 200, cy: 150, z: 1 };
const G = GOSPEL_FOLK, robe = (from, cloth, shade, more = {}) => ({ ...from, top: cloth, cloth, shade, ...more });
const RIM = { rim: 0.5, rimC: LIGHT.rim };

const { START, BEATS: ROWS } = visits({
  judge: { wx: -90, wave: 0, out: 0, seal: 0 }, gate: { day: 0, free: 0, x: 150 }, rain: { x: 120 }, meal: { fed: 0 }, teach: { talk: 0 }, lone: { u: 0 },
  climbup: { u: 0 }, temple: { px: 60, tx: -90, hands: 0, back: 0, beat: 0 }, oxlost: { u: 0 }, home: { u: 0 },
  kids: { stop: 0, mum: 0, girl: 0, up: 0 }, ruler: { x: -60, open: 0, sad: 0, turn: 0, gone: 0 }, store: { u: 0 }, needle: { u: 0 }, lake: {}, full: {},
  aside: { dark: 0, look: 0, x: 120 }, dark: { u: 0 }, beg: { flow: 0, shout: 0, jx: -160, bowl: 0, up: 0, hush: 0, bx: 236, grip: 0, eyes: 0 }, sight: { clr: 0 }, city: { x: 60, tip: 0 },
}, [
  ['一座城里有一个法官', 'judge', 7, { cx: 230, cy: 148, z: 1.02 }],
  ['这一天来的是一个寡妇', 'judge', 6, { wx: 176, cx: 214, cy: 160, z: 1.5 }],
  ['法官摆了摆手', 'judge', 6, { wave: 1, out: 1, wx: 44, cx: 176, cy: 152, z: 1.08 }],
  ['第二天早上开门', 'gate', 7, { day: 1, cx: 200, cy: 156, z: 1.2 }],
  ['下雨天她也来', 'rain', 7, { x: 230, cx: 210, cy: 156, z: 1.2 }],
  ['我虽然不怕上帝，也不把人', 'meal', 7, { fed: 1, cx: 200, cy: 166, z: 1.6 }],
  ['他叫人把案卷拿来', 'gate', 7, { free: 1, day: 1, x: 262, cx: 236, cy: 158, z: 1.5 }, { free: 1, day: 1 }],
  ['你们听听这个不义的法官', 'teach', 6, { talk: 1, cx: 200, cy: 152, z: 1.15 }],
  ['在地上找得到这样的信吗', 'lone', 7, { u: 1, cx: 200, cy: 148, z: 1.1 }],
  ['听的人里，有几个', 'teach', 6, { talk: 0.4, cx: 306, cy: 164, z: 1.9 }],
  ['两个人同一个时候上圣殿', 'climbup', 7, { u: 1, cx: 220, cy: 146, z: 1.05 }],
  ['后面那个是税吏，靠着墙边走', 'climbup', 6, { cx: 96, cy: 164, z: 1.7 }],
  ['法利赛人一直走到最前面', 'temple', 7, { px: 286, hands: 1, tx: 20, cx: 240, cy: 146, z: 1.1 }],
  ['他往后面瞥了一眼', 'temple', 5, { back: 1, cx: 262, cy: 160, z: 1.9 }],
  ['我一个星期禁食两次', 'temple', 6, { back: 0, cx: 290, cy: 148, z: 1.6 }],
  ['税吏停在很远的地方', 'temple', 7, { cx: 60, cy: 168, z: 1.9 }],
  ['他想起一家人的脸', 'oxlost', 7, { u: 1, cx: 200, cy: 158, z: 1.2 }],
  ['他握起拳头，一下一下', 'temple', 7, { beat: 1, cx: 34, cy: 176, z: 2.4 }],
  ['祷告完了，两个人都回家去', 'home', 7, { u: 1, cx: 200, cy: 152, z: 1.1 }],
  ['凡是抬高自己的，要被降低', 'home', 6, { cx: 120, cy: 162, z: 1.8 }],
  ['外面吵了起来', 'kids', 6, { mum: 1, cx: 170, cy: 154, z: 1.15 }],
  ['门徒张开手把她们拦住', 'kids', 6, { stop: 1, cx: 150, cy: 164, z: 1.6 }],
  ['门徒的手放了下来', 'kids', 7, { stop: 0, girl: 1, cx: 220, cy: 166, z: 1.5 }],
  ['她伸出两只手', 'kids', 6, { up: 1, cx: 262, cy: 196, z: 2.5 }],
  ['有一个官长一直在旁边看着', 'ruler', 7, { x: 176, open: 1, cx: 190, cy: 156, z: 1.3 }],
  ['接着他念了几条诫命', 'ruler', 6, { open: 0, cx: 226, cy: 160, z: 1.6 }],
  ['这一切我从年轻时就都遵守了', 'ruler', 6, { open: 1, cx: 180, cy: 162, z: 2.1 }],
  ['他想到自己的房子，葡萄园', 'store', 8, { u: 1, cx: 200, cy: 152, z: 1.05 }],
  ['他张开嘴，又合上了', 'ruler', 7, { open: 0, sad: 1, cx: 172, cy: 160, z: 2.3 }],
  ['耶稣看着他。「有钱的人', 'needle', 7, { u: 1, cx: 200, cy: 150, z: 1.05 }],
  ['旁边的人吓了一跳', 'ruler', 6, { gone: 1, x: 40, cx: 240, cy: 154, z: 1.2 }],
  ['彼得想起湖边那条船', 'lake', 7, { cx: 280, cy: 164, z: 1.25 }],
  ['耶稣说，为了上帝的国撇下', 'full', 6, { cx: 236, cy: 156, z: 1.2 }],
  ['耶稣把十二个门徒带到一边', 'aside', 7, { x: 170, cx: 210, cy: 144, z: 0.98 }],
  ['他说，先知写的关于人子的事', 'aside', 7, { dark: 1, cx: 262, cy: 140, z: 1.7 }],
  ['十二个人站在那里', 'aside', 6, { dark: 0.5, cx: 120, cy: 162, z: 1.5 }],
  ['彼得看看约翰，约翰摇了摇头', 'aside', 6, { dark: 0.3, look: 1, cx: 124, cy: 162, z: 2.2 }],
  ['耶利哥城外的路边，坐着', 'beg', 7, { cx: 210, cy: 150, z: 1.1 }],
  ['今天的脚步不对', 'dark', 7, { u: 1, cx: 200, cy: 170, z: 1.4 }],
  ['是拿撒勒人耶稣经过', 'beg', 5, { flow: 1, cx: 214, cy: 170, z: 1.8 }],
  ['他对着黑暗喊了起来', 'beg', 6, { shout: 1, cx: 232, cy: 190, z: 2.3 }],
  ['前面的人回过头来骂他', 'beg', 6, { shout: 0, hush: 1, bowl: 1, cx: 234, cy: 172, z: 1.7 }],
  ['他没有去摸那只碗', 'beg', 6, { shout: 1, cx: 238, cy: 184, z: 2.5 }],
  ['那么多脚步声，忽然都停了', 'beg', 5, { shout: 0, hush: 0, flow: 0, jx: 86, cx: 160, cy: 154, z: 1.15 }],
  ['耶稣站住了，吩咐人把他带过来', 'beg', 7, { up: 1, bx: 154, cx: 160, cy: 160, z: 1.45 }],
  ['他讨了这么多年的饭', 'beg', 7, { cx: 130, cy: 156, z: 2.1 }],
  ['先是一片亮，很暖', 'sight', 8, { clr: 1, cx: 200, cy: 156, z: 1.3 }],
  ['那只碗还在路中间', 'beg', 7, { eyes: 1, jx: 330, bx: 262, cx: 250, cy: 166, z: 1.35 }, { up: 1, bx: 154, jx: 200, bowl: 1, eyes: 1 }],
  ['人群也跟着赞美上帝', 'city', 7, { x: 150, cx: 180, cy: 146, z: 1 }],
]);
export const BEATS = ROWS;

const MORE = {
  judge: robe(FOLK.solomon, '#5a4a7a', '#43365d', { crown: 0, turban: '#e9dcc0', sash: '#f0b451', beard: '#6a5a4a' }), usher: robe(FOLK.servant, '#8f5a4a', '#6d4236', { gown: 1, turban: '#d9c49a' }), wid: robe(FOLK.widow, '#5a5670', '#434057', { wrap: '#c4bfd4', band: '#5a5670', sash: '#8a7f94' }),
  phari: robe(FOLK.pharisee, '#f3ecdc', '#cfc5ae', { sash: '#4f6fa8', band: '#4f6fa8', edge: '#e9c27a' }), publi: robe(FOLK.levi, '#8a6a4a', '#694f35', { beard: '#2a1c1a', hair: '#2a1c1a', sash: '#5a4030', edge: '#a88a66' }),
  mum1: robe(FOLK.woman, '#c2708a', '#9a5369', { wrap: '#efc9d2', band: '#c2708a' }), mum2: robe(FOLK.woman2, '#4f8f8a', '#3a6f6b', { wrap: '#bfe0da', band: '#4f8f8a' }), mum3: robe(FOLK.woman, '#c9964a', '#a07434', { wrap: '#f0dcb0', band: '#c9964a' }), girlie: robe(FOLK.child, '#e08a5a', '#b86a40', { sash: '#f6e3b0' }),
  lord: robe(FOLK.jacob, '#5f3f8f', '#482e6f', { sash: '#f0b451', edge: '#f4cf7d', turban: '#e6c77a', beard: '#2a1c1a' }), page: robe(FOLK.servant, '#b8a078', '#93805c', { gown: 0 }),
};

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...G, ...MORE }), X = gospelStage(S, K), { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, house, jar, oil, rock, palm } = S, { tone } = X, { crowd, little, block, loaf } = X.A;
  const ROB = ['#c9b48a', '#8a9a8f', '#a86a7a', '#5a8a94', '#b98a4a', '#8a7a9a'];
  const roll = (x, y, k = 1, o = 0) => X.A.scroll(x, y, k, o);
  /** 法官的屋子：左边是门，右边台上是他的椅子 */
  const chamber = (v, now, rain = 0) => {
    S.wash(['#8a6a5c', '#a98570']); lens(v, 1, () => { box(-1500, 176, 3400, 70, '#7a5a4e'); limb([[-1500, 176], [1900, 176]], '#c9a27a', 2.4); for (let n = 0; n < 34; n++) box(-700 + n * 52, 20 + RN[n] * 140, 22, 3, 'rgba(60,34,30,.13)', 1); for (const x of [-190, 96, 208, 520]) X.A.pillar(x, 240, 260, 24, '#d9c0a0');
      box(-34, 86, 82, 156, '#5a4036', 2); box(-26, 94, 66, 148, rain ? '#8fa0ac' : '#bfd8d4'); box(-26, 196, 66, 46, '#c9ab7c'); block(-14, 200, 30, 44, { seed: 3 }); flat(240, '#94705c'); for (let n = -10; n < 20; n++) limb([[n * 72, 241], [(n * 72 - 200) * 1.6 + 200, 340]], 'rgba(60,34,30,.16)', 1.5); poly([[-26, 242], [40, 242], [110, 300], [-10, 300]], 'rgba(255,244,214,.18)');
      box(262, 222, 200, 30, '#b99478', 2); limb([[262, 223], [462, 223]], '#e3c7a4', 2.4); box(320, 124, 8, 98, '#5a3a30', 2); box(276, 194, 50, 8, '#6b4636', 2); for (const x of [280, 316]) box(x, 200, 6, 22, '#5a3a30'); poly([[304, 126], [344, 126], [340, 116], [308, 116]], '#e0a84c'); box(380, 60, 46, 90, '#7a3f4a'); limb([[376, 60], [430, 60]], '#e0a84c', 4); });
  };
  const babyIn = (x, y, c = '#f3ead8') => { oval(x, y, 10, 7, c, -0.4); oval(x + 7, y - 6, 4.6, 4.6, '#b57c55'); oval(x + 6, y - 8.6, 4.4, 2.8, '#2a1a18'); };
  const bowl = (x, y, r = 0) => put(x, y, 1, () => { poly([[-11, -8], [11, -8], [6, 0], [-6, 0]], '#8a5a34'); oval(0, -8, 11, 2.8, '#5f3c24'); }, r);
  /** 耶利哥城外：城墙、棕树 */
  const jericho = (v, now, wallX = 420) => { sky('day', v, now, { sun: [60, 30, 17], hills: ['#c2a58c', '#b08f6c'], y: 186 }); lens(v, 0.6, () => { flat(198, '#c9b078'); box(wallX - 240, 146, 900, 56, '#d8bd92'); for (let n = 0; n < 24; n++) box(wallX - 240 + n * 40, 138, 24, 9, '#d8bd92'); for (let n = 0; n < 8; n++) block(wallX - 220 + n * 74, 150, 56, 22 + RN[n] * 20, { seed: n }); box(wallX - 150, 158, 30, 44, '#5a463c', 10); for (const x of [-120, -40, 60, 130, 460]) palm(x, 206, 0.8, now); }); lens(v, 1, () => { flat(228, '#b8a566'); box(-1600, 234, 3600, 44, '#dcc294'); for (let n = 0; n < 50; n++) oval(-700 + RN[n] * 1800, 240 + RN[n + 60] * 34, 4 + RN[n + 90] * 8, 1.6, n % 2 ? '#c4a878' : '#ecd9b2'); palm(-60, 236, 1.2, now); palm(398, 234, 1.3, now); }); };

  return named(START, {
    judge({ now, p, B }) {
      const v = cam(p, now), st = going(p, B, 'wx', now, 4.6); chamber(v, now); lens(v, 1, () => { person('judge', 300, 222, { face: -1, sit: 1, seat: 24, lean: -0.06, nod: p.wave > 0.3 ? -0.08 : 0.05, h1: p.wave > 0.3 ? [38, -58 + Math.sin(now * 6) * 5 * (p.wave < 0.99 || Math.sin(now * 0.8) > 0 ? 1 : 0)] : [20, -40] }); person('scribe', 402, 222, { face: -1, k: 0.96, h1: [18, -50] }); roll(382, 172, 0.7, 1); const o = p.out > 0.2; if (o) person('usher', p.wx + 34, 252, { face: -1, step: st, h1: [26, -58], h2: [20, -54] }); else person('usher', 232, 250, { face: -1 }); if (p.wx > -80) person('wid', p.wx, 254, { face: o ? -1 : 1, step: st, lean: o ? 0.02 : 0.14, nod: 0.05, h1: o ? [10, -44] : [32, -68 + Math.sin(now * 3) * 3], h2: o ? undefined : [28, -62] }); });
    },
    /** 法官的大门外：她一早就站在那里；后来捧着判决走出来 */
    gate({ now, p, B }) {
      const v = cam(p, now), f = p.free > 0.5, q = wrap1(now * 0.13), t = f ? 'day' : 'dawn'; sky(t, v, now, { sun: f ? [70, 34, 17] : [60, lerp(150, 70, q), 18] }); lens(v, 0.7, () => { for (let n = -6; n < 4; n++) block(n * 80, 220, 72, 54 + RN[n + 8] * 40, { time: t, seed: n + 8, door: n % 2 }); }); lens(v, 1, () => { flat(230, tone('#cdb084', t)); block(196, 242, 300, 200, { time: t, c: '#d2bd9c', seed: 5 }); for (const x of [214, 318]) X.A.pillar(x, 242, 128, 16, '#efe2c6', t); box(232, 126, 70, 116, tone('#5a4030', t), 2); box(238, 132, 58, 110, f ? '#8a6a5c' : tone('#7a5238', t)); if (!f) { limb([[267, 134], [267, 240]], tone('#5a3a28', t), 2); for (const x of [256, 278]) oval(x, 190, 3, 3, '#d9a24a'); } box(222, 236, 92, 9, tone('#b89a78', t), 1); jar(180, 246, 1.1, tone('#b8683c', t));
        if (f) { for (const x of [60, 130, 330]) { oval(x, 262, 28, 4, '#8fb8cc'); limb([[x - 10, 262], [x + 8, 262]], 'rgba(255,255,255,.7)', 1.2); } const st = going(p, B, 'x', now, 4.4), x = 412 - p.x; void x; person('wid', p.x - 10, 256, { face: -1, step: null, nod: 0.12, h1: [20, -58], h2: [17, -54] }); roll(p.x - 32, 196, 0.8, 0.5); void st; } else { person('wid', 150, 256, { h1: [18, -48], nod: Math.sin(now * 0.8) * 0.03 }); for (let n = 0; n < 3; n++) for (let m = 0; m < 2; m++) oval(70 + n * 24 + m * 5, 262 + m * 5, 4.6, 1.8, tone('#a88a62', t)); } });
    },
    rain({ now, p, B }) {
      const v = cam(p, now), st = going(p, B, 'x', now, 6); sky('storm', v, now, { sun: null, hills: null }); lens(v, 0.85, () => { for (let n = -6; n < 12; n++) block(n * 82, 232, 78, 86 + RN[n + 8] * 60, { time: 'night', seed: n + 8, door: n % 2, lit: n % 3 ? 0 : 0.7 }); }); lens(v, 1, () => { flat(230, '#4a4e5c'); for (let n = 0; n < 12; n++) { oval(-60 + n * 46, 258 + (n % 3) * 8, 24, 3.4, '#6f7f92'); const q = wrap1(now * 1.1 + RN[n]); g.beginPath(); g.ellipse(-60 + n * 46, 258 + (n % 3) * 8, 3 + q * 13, 1 + q * 2, 0, 0, 6.283); g.strokeStyle = `rgba(214,226,238,${0.6 * (1 - q)})`; g.lineWidth = 1; g.stroke(); }
        person('judge', p.x + 44, 256, { step: now * 6, lean: 0.12, nod: 0.12, h1: [12, -88], h2: [6, -86] }); poly([[p.x + 26, 164], [p.x + 40, 146], [p.x + 68, 152], [p.x + 74, 168]], '#43365d'); person('wid', p.x - 46, 260, { step: now * 6 + 1, lean: 0.14, h1: [36, -74 + Math.sin(now * 5) * 4] }); void st; }); S.rain(now, 0.4);
    },
    /** 饭桌边，窗外又是她 */
    meal({ now, p }) {
      const v = cam(p, now), t = Math.sin(now * 4); S.wash(['#6f4f58', '#8f6a62']); lens(v, 1, () => { box(-1500, 190, 3400, 60, '#5f4248'); flat(240, '#7a584c'); box(92, 92, 72, 76, '#4a3038', 2); box(98, 98, 60, 64, '#f0a870'); g.save(); g.beginPath(); g.rect(98, 98, 60, 64); g.clip(); person('wid', 122, 214, { h1: [26, -84 + t * 4], nod: 0.04 }); g.restore(); box(88, 162, 80, 7, '#b98a66', 1); oil(330, 140, 1, now, 1); box(314, 141, 34, 5, '#4a3038', 1);
        box(262, 222, 42, 20, '#5a3a30', 2); person('judge', 284, 244, { face: -1, sit: 1, seat: 21, lean: 0.24, nod: 0.36, h1: [22, -84 + t * 0.6], h2: [17, -84] }); box(176, 214, 92, 7, '#9a6a44', 2); for (const x of [184, 256]) box(x, 220, 6, 28, '#6b4636'); loaf(206, 214, 0.9); X.cup(234, 214, 0.9); for (let n = 0; n < 3; n++) oval(250 + n * 4, 212, 3.4, 3, '#8f3f5a'); void p; });
    },
    teach({ now, p }) {
      const v = cam(p, now); X.hillside(v, now, { crowd: 30 }); lens(v, 1, () => { X.jesus(212, 244, now, { bright: 1 + 0.2 * p.talk, lean: 0.1 * p.talk }); person('andrew', 160, 248, { ...RIM }); person('woman2', 118, 252, { sit: 1, seat: 10, legs: 'cross', ...RIM }); person('man2', 78, 252, { sit: 1, seat: 10, legs: 'cross' }); person('phari', 298, 228, { face: -1, nod: -0.08, h1: [14, -56], h2: [16, -50] }); person('scribe', 338, 224, { face: -1, nod: -0.06 }); person('scribe2', 372, 222, { face: -1, nod: -0.04, h1: [16, -52] }); });
    },
    /** 夜里的大地，一盏小灯，一个还醒着的人 */
    lone({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [330, 24, 12], y: 190 }); lens(v, 0.6, () => { flat(200, '#242a50'); for (let n = -8; n < 16; n++) block(n * 56, 214, 44, 16 + RN[n + 9] * 20, { time: 'night', seed: n + 9 }); }); lens(v, 1, () => { flat(222, '#2c3258'); box(150, 128, 110, 116, '#4a4668'); box(142, 120, 126, 11, '#5d587c', 1); box(174, 152, 58, 60, '#ffce82', 1); glow(203, 182, 130, 0.6 * p.u); g.save(); g.beginPath(); g.rect(174, 152, 58, 60); g.clip(); X.kneel('wid', 196, 240, { nod: 0.3, h1: [18, -46], h2: [15, -44] }); g.restore(); oil(222, 210, 0.7, now, 1); box(168, 210, 70, 7, '#6b6488', 1); });
    },
    /** 上圣殿的坡：两个人，一前一后 */
    climbup({ now, p, B }) {
      const v = cam(p, now), st = p.u < 0.97 ? now * 4.4 : null; sky('day', v, now, { sun: [60, 28, 16], hills: null }); lens(v, 0.4, () => { box(-1500, 178, 3400, 400, '#d6c096'); X.A.holy(270, 180, 1.1, 'day'); }); lens(v, 1, () => { poly([[-1500, 262], [40, 256], [260, 226], [420, 214], [1900, 206], [1900, 1000], [-1500, 1000]], '#dcc79c'); poly([[-1500, 262], [-1500, 120], [60, 132], [60, 254]], '#c9b088'); for (let n = 0; n < 22; n++) box(-460 + (n % 11) * 47, 146 + Math.floor(n / 11) * 48, 34, 14, 'rgba(110,80,56,.16)', 2); for (let n = 0; n < 7; n++) limb([[90 + n * 46, 252 - n * 6], [110 + n * 46, 300]], 'rgba(100,70,50,.16)', 2);
        const y = (x) => (x < 40 ? 256 : x < 260 ? 256 - (x - 40) * 0.136 : 226 - (x - 260) * 0.075) + 10, a = lerp(150, 268, p.u), b = lerp(-20, 88, p.u); person('woman2', 336, y(336) - 2, { face: -1, nod: 0.3 }); person('man2', 372, y(372) - 2, { face: -1, nod: 0.3 }); person('phari', a, y(a), { step: st, nod: -0.1, lean: -0.03 }); person('publi', b, y(b), { step: st && st + 1, nod: 0.42, lean: 0.12 }); person('woman', b + 74, y(b + 74) + 14, { face: 1, lean: -0.08, h1: [8, -56] }); void B; });
    },
    temple({ now, p, B }) {
      const v = cam(p, now), a = going(p, B, 'px', now, 4.4), b = going(p, B, 'tx', now, 3.4), k = p.beat, q = Math.max(0, Math.sin(now * 3.6)); X.court(v, now, { time: 'day', crowd: 8 }); lens(v, 1, () => { for (const x of [-36, 460]) X.A.pillar(x, 240, 250, 34, '#e6d8bc'); person('phari', p.px, 246, { step: a, face: p.back > 0.5 ? -1 : 1, nod: p.back > 0.5 ? 0.05 : -0.2 * p.hands, h1: p.back > 0.5 ? [16, -50] : p.hands > 0.5 ? [28, -110] : undefined, h2: p.back > 0.5 ? undefined : p.hands > 0.5 ? [12, -116] : undefined }); person('publi', p.tx, 254, { step: b, nod: 0.62, lean: 0.14, h1: k > 0.4 ? [lerp(24, 13, q), -72] : [10, -42], h2: k > 0.4 ? [6, -42] : undefined }); });
    },
    /** 他想起的那一天：牛被牵走，一家人站在门口 */
    oxlost({ now, p }) {
      const v = cam(p, now), x = lerp(180, 262, p.u); sky('dusk', v, now, { sun: null }); lens(v, 1, () => { flat(222, '#8f6c4c'); for (let n = 0; n < 40; n++) limb([[-300 + n * 26, 232 + (n % 3) * 5], [-298 + n * 26, 222 + (n % 3) * 5]], '#b8944f', 1.6); house(56, 244, 2); person('farmer', 116, 254, { h1: [20, -62], nod: 0.1 }); person('mum3', 84, 256, { nod: 0.3 }); person('child', 142, 260, { k: 0.64, h1: [38, -78] });
        put(x, 258, 1.05, () => { const w = Math.sin(now * 4) * 5, c = '#a8714a', d = '#865636'; for (const [u, k] of [[-24, d], [18, d], [-17, c], [25, c]]) limb([[u, -26], [u + (k === c ? w : -w), -2]], k, 7); oval(0, -36, 34, 15, c); oval(18, -44, 14, 11, c); poly([[24, -52], [40, -54], [54, -40], [48, -31], [30, -32]], c); oval(50, -36, 6, 5, '#d8b08c'); limb([[36, -54], [38, -64], [46, -67]], '#efe3c8', 3); limb([[-33, -40], [-40, -20]], d, 3); }); limb([[x + 54, 216], [x + 72, 208]], '#e6d2a0', 2.2); person('publi', x + 86, 260, { step: now * 4, h1: [-14, -52] }); });
    },
    /** 两个人各自回家 */
    home({ now, p }) {
      const v = cam(p, now), a = lerp(240, 330, p.u), b = lerp(190, 116, p.u), st = p.u < 0.97 ? now * 4 : null; X.road(v, now, { time: 'dusk', city: 1 }); lens(v, 1, () => { person('phari', a, 252, { step: st, nod: -0.12 }); S.above(b, 252, 0.7 * p.u, now); person('publi', b, 256, { face: -1, step: st, nod: lerp(0.4, -0.04, p.u), lean: 0.04, h1: [10, -62], rim: 0.6 * p.u, rimC: LIGHT.rim }); });
    },
    kids({ now, p, B }) {
      const v = cam(p, now), t = Math.sin(now * 2), mw = Math.abs(p.mum - B.p.mum) > 0.02 ? now * 5 : null, s = p.stop, gx = lerp(74, 250, p.girl), gr = Math.abs(p.girl - B.p.girl) > 0.02; X.road(v, now, { time: 'day' }); lens(v, 0.86, () => crowd(330, 560, 232, 10, now, { k: 1.4, seed: 8, face: -1, spread: 8 })); lens(v, 1, () => {
        const m = (p.mum - 1) * 200; person('mum1', 118 + m, 252, { step: mw, h1: [20, -58], h2: [10, -54] }); babyIn(132 + m, 194); person('mum2', 70 + m, 256, { step: mw && mw + 1, h1: [20, -58], h2: [10, -54] }); babyIn(84 + m, 198, '#cfe0ea'); person('mum3', 20 + m, 252, { step: mw && mw + 2, h1: [22, -44] }); person('boy', 44 + m, 260, { k: 0.6, step: mw });
        X.jesus(296, 252, now, { h: lerp(106, 78, p.up), lean: -0.35 * p.girl, to: [256, 206], grip: p.up }); person('peter', 178, 250, { face: -1, h1: s > 0.05 ? [lerp(10, 38, s), lerp(-42, -76, s)] : undefined, h2: s > 0.05 ? [lerp(-4, -30, s), lerp(-42, -70, s)] : undefined, lean: 0.08 * s }); person('james', 214, 247, { face: -1, h1: s > 0.05 ? [lerp(10, 34, s), lerp(-42, -82, s)] : undefined }); person('john', 356, 250, { face: -1 });
        person('girlie', gx + (p.girl < 0.02 ? m : 0), 262, { k: 0.62, step: gr && !p.up ? now * 9 : null, lean: gr ? 0.14 : 0, nod: -0.2 * p.up, h1: p.up > 0.3 ? [34, -88 + t] : undefined, h2: p.up > 0.3 ? [28, -84 - t] : undefined, ...(p.girl > 0.6 ? RIM : {}) }); });
    },
    ruler({ now, p, B }) {
      const v = cam(p, now), st = going(p, B, 'x', now, p.gone > 0.02 ? 3.2 : 4.6), gone = p.gone > 0.05, sad = p.sad; X.road(v, now, { time: 'day' }); lens(v, 0.86, () => crowd(-60, 120, 232, 8, now, { k: 1.4, seed: 18, face: 1, spread: 8 })); lens(v, 1, () => { X.jesus(258, 250, now, { lean: -0.08 }); person('peter', 312, 250, { face: -1, h1: gone ? [22, -84] : undefined }); person('john', 350, 252, { face: -1, nod: 0.08 }); person('james', 386, 250, { face: gone ? 1 : -1 }); if (gone) { person('elder', 200, 256, { face: 1, h1: [26, -72 + Math.sin(now * 3) * 3], ...RIM }); }
        person('page', p.x - 52, 256, { face: gone ? -1 : 1, step: st && st + 1, k: 0.96 }); box(p.x - 44, 198, 22, 16, '#8a5a34', 2); limb([[p.x - 44, 204], [p.x - 22, 204]], '#e0b060', 2); person('lord', p.x, 254, { face: gone ? -1 : 1, step: st, nod: 0.5 * sad, lean: 0.06 * sad + 0.04, h1: sad > 0.4 ? [12, -44] : p.open > 0.4 ? [28, -66 + Math.sin(now * 2) * 2] : [16, -48], ...(gone ? {} : RIM) }); });
    },
    /** 库房：一排一排的坛子和箱子；门外是葡萄园 */
    store({ now, p }) {
      const v = cam({ ...p, cx: p.cx + lerp(-60, 60, p.u) }, now); S.wash(['#5f4a4e', '#7f6256']); lens(v, 1, () => { box(-1500, -60, 3400, 80, '#4a353a'); for (let n = -12; n < 20; n++) box(n * 78, 14, 14, 14, '#3a282e', 2); for (let r = 0; r < 2; r++) { box(-900, 92 + r * 66, 1260, 8, '#8a6442', 1); for (let n = 0; n < 26; n++) jar(-860 + n * 47, 92 + r * 66, 1.15, ['#b8683c', '#c98a4a', '#a85c34', '#8f5a4a'][(n + r) % 4]); } flat(236, '#8f6f58'); for (let n = 0; n < 20; n++) { jar(-700 + n * 54, 250, 1.7, ['#a85c34', '#b8743f', '#8f5a4a'][n % 3]); }
        box(368, 60, 130, 190, '#3a282e', 2); box(376, 68, 114, 182, '#a9d0d4'); for (let r = 0; r < 4; r++) for (let n = 0; n < 6; n++) oval(382 + n * 21, 172 + r * 20, 13, 8, r % 2 ? '#6f9a4c' : '#5b8542'); box(376, 68, 114, 34, 'rgba(255,240,200,.3)'); poly([[376, 250], [490, 250], [420, 320], [220, 320]], 'rgba(255,236,190,.16)');
        for (const [x, w] of [[120, 62], [210, 54]]) { box(x, 232, w, 34, '#6b4530', 3); box(x - 2, 226, w + 4, 10, '#8a5a38', 3); limb([[x, 246], [x + w, 246]], '#e0b060', 3); } X.coins(182, 268, 12, 1.1, 70, 4); oil(150, 226, 0.9, now, 1); });
    },
    /** 一根大针竖在沙地上，骆驼站在针眼前 */
    needle({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [330, 30, 18], hills: ['#c9a883', '#b8946a'] }); lens(v, 1, () => { poly([[-1500, 900], [-1500, 222], [60, 230], [240, 220], [420, 232], [1900, 222], [1900, 900]], '#d9b682'); for (let n = 0; n < 26; n++) limb([[-300 + RN[n] * 1000, 240 + RN[n + 30] * 40], [-270 + RN[n] * 1000, 241 + RN[n + 30] * 40]], '#c49c66', 1.6); const y = 236; oval(272, y, 26, 5, 'rgba(90,60,40,.24)'); poly([[266, y], [260, 60], [262, 10], [272, -14], [282, 10], [284, 60], [278, y]], '#aeb6bd'); poly([[272, -14], [282, 10], [284, 60], [278, y], [273, y]], '#858e97'); oval(272, 26, 4.6, 19, '#8fc0d4'); limb([[272, 8], [272, 44]], '#b5d3d0', 2); g.beginPath(); g.moveTo(273, 44); g.bezierCurveTo(330, 60, 320, 130, 372, 118 + Math.sin(now) * 4); g.strokeStyle = '#b8433a'; g.lineWidth = 2.6; g.stroke();
        const x = lerp(60, 188, p.u); S.camel(x, 250, 1.1, now, { load: 1, go: p.u < 0.96 }); person('servant', x - 66, 258, { step: p.u < 0.96 ? now * 5 : null, nod: -0.2, h1: [26, -76] }); });
    },
    lake({ now, p }) { const v = cam(p, now); X.lake(v, now, { time: 'dawn' }); lens(v, 1, () => { X.netHeap(270, 262, 0.9, 'dawn'); limb([[196, 260], [252, 268]], '#7d5a3e', 5); for (let n = 0; n < 9; n++) oval(180 - n * 26, 262 + (n % 2) * 5, 4.4, 1.8, '#a88a66'); }); },
    /** 一扇开着的门，许多人出来迎接 */
    full({ now, p }) { const v = cam(p, now), t = Math.sin(now * 4) * 4; X.town(v, now, { time: 'dusk', open: 1, lit: 1 }); lens(v, 1, () => { person('elder', 236, 238, { face: -1, h1: [32, -76], h2: [22, -72] }); person('mum3', 280, 246, { face: -1, h1: [26, -108 + t] }); person('brother', 318, 248, { face: -1, h1: [28, -76] }); person('mum2', 356, 250, { face: -1, h1: [18, -54] }); person('child', 206, 254, { k: 0.62, face: -1, h1: [30, -106 - t] }); person('boy', 258, 260, { k: 0.66, face: -1, h1: [30, -104 + t] }); person('andrew', 146, 254, { h1: [28, -66], rim: 0.4, rimC: LIGHT.rim }); }); },
    /** 往上走的路，远处是那座城；十二个人围着光 */
    aside({ now, p, B }) {
      const v = cam(p, now), st = going(p, B, 'x', now, 4), l = p.look, d = p.dark; X.road(v, now, { time: 'dusk', city: 1 }); X.dim(0.34 * d, '20,14,44'); lens(v, 1, () => { const j = p.x + 40, W = [['andrew', -190, 248], ['philipg', -166, 256], ['thaddaeus', -262, 252], ['thomas', -236, 258], ['jamesalph', -212, 250], ['peter', -64, 256], ['john', -34 - 0, 250], ['james', -104, 250], ['levi', -136, 258], ['bartholomew', 66, 250], ['simonz', 98, 254], ['judas', 132, 250]]; for (const [w, u, y] of W) person(w, j + u, y, { face: w === 'john' && l > 0.4 ? -1 : u > 0 && !st ? -1 : 1, step: st && st + u, nod: w === 'john' && l > 0.4 ? 0.1 + Math.sin(now * 3) * 0.07 : 0.05 + 0.12 * d, h1: w === 'peter' && l > 0.4 ? [24, -58] : undefined, ...(Math.abs(u) < 80 ? RIM : {}) }); X.jesus(j, 254, now, { lean: st ? 0.12 : 0, bright: 1.05 }); });
    },
    /** 他听见的：一片黑，只有脚步 */
    dark({ now, p }) {
      const v = cam(p, now); S.wash(['#0d0b1c', '#191430', '#2a2140']); lens(v, 1, () => { flat(236, '#1a142c'); for (let n = 0; n < 16; n++) { const x = ((n * 43 + now * 34) % 640) - 120, a = now * 6 + n * 1.7, w = Math.sin(a) * 11, c = n % 2 ? '#3a3054' : '#332a4c'; limb([[x, 176], [x + w * 0.6, 214], [x + w, 246 - Math.max(0, Math.cos(a)) * 6]], c, 10); limb([[x, 176], [x - w * 0.6, 214], [x - w, 246 - Math.max(0, -Math.cos(a)) * 6]], c, 10); poly([[x - 14, 120], [x + 14, 120], [x + 16, 196], [x - 16, 196]], c); } for (let n = 0; n < 9; n++) { const q = wrap1(now * 1.4 + RN[n]); oval(20 + RN[n + 20] * 360, 252 - q * 5, 12 + q * 12, 2 + q * 2, `rgba(220,196,160,${0.3 * (1 - q)})`); } person('blind', 206, 262, { sit: 1, seat: 10, legs: 'cross', nod: -0.12 + Math.sin(now * 1.6) * 0.05, h1: [10, -62], rim: 0.5 * p.u, rimC: '150,140,210' }); });
    },
    beg({ now, p, B }) {
      const v = cam(p, now), f = p.flow, u = p.up, st = going(p, B, 'bx', now, 4.4), js = going(p, B, 'jx', now, 5), s = p.shout, e = p.eyes > 0.5, t = Math.sin(now * 5); jericho(v, now); lens(v, 1, () => {
        const move = f > 0.02; const PS = [['man2', -10], ['woman2', 60], ['brother', 130], ['fatherb', 300], ['elder', 372], ['woman', 440]]; if (!e && p.jx < 80) for (const [w, x0] of PS) { const x = ((x0 + 130 + (move ? now * 26 : 0)) % 590) - 130; person(w, x, 243, { step: move ? now * 5 + x0 : null, k: 0.96 }); }
        if (p.jx > -150) { X.jesus(p.jx, 248, now, { lean: js ? 0.14 : 0.05 }); if (!e) { person('peter', p.jx - 46, 246, { step: js }); person('john', p.jx - 82, 248, { step: js && js + 1 }); person('fatherb', 300, 244, { face: -1 }); person('woman', 338, 246, { face: -1 }); } else { person('peter', p.jx - 124, 244, { step: js }); person('woman2', p.jx - 162, 246, { step: js && js + 1, h1: [18, -108 + t * 3] }); person('fatherb', p.jx + 50, 246, { step: js && js + 2 }); } }
        if (p.hush > 0.05) { person('brother', p.bx + 62, 256, { face: -1, lean: 0.24 * p.hush, h1: [36, -54 + t * 2] }); person('elder', p.bx - 64, 254, { lean: 0.1, h1: [16, -84] }); }
        const X0 = lerp(272, 292, p.bowl); if (u < 0.05) { limb([[196, 266], [186, 190]], '#8a5a34', 3.4); }
        if (u > 0.02 && !e) person('brother', p.bx + 34, 254, { face: -1, step: st, h1: [26, -56] }); person(e ? 'blind' : 'blind', p.bx, 262, { face: e || u < 0.05 ? 1 : -1, sit: 1 - ramp(u, 0, 0.4), seat: 10, legs: 'cross', step: u > 0.4 ? st ?? (e ? js : null) : null, nod: s > 0.4 ? -0.3 : e ? -0.1 : -0.06, lean: s > 0.4 ? 0.12 : 0, h1: e ? [20, -112 + t * 4] : u > 0.4 ? [32, -62] : s > 0.4 ? [32, -80 + t * 2] : [30, -26], h2: e ? [6, -114 - t * 4] : s > 0.4 && u < 0.1 ? [22, -76 - t * 2] : undefined, ...(u > 0.6 || e ? RIM : {}) }); bowl(e ? 246 : X0, 270 + (p.bowl > 0.5 ? 2 : 0), 0.5 * Math.sin(Math.PI * p.bowl)); });
    },
    /** 他看见的：先是亮，然后是手、石头、脸 */
    sight({ now, p }) {
      const v = cam(p, now), c = p.clr; jericho(v, now); lens(v, 1, () => { X.jesus(200, 246, now, { bright: 1.3 }); person('peter', 136, 248, { nod: 0.08, ...RIM }); person('john', 98, 250, { nod: 0.08 }); person('woman2', 262, 248, { face: -1, nod: 0.08, h1: [20, -76], ...RIM }); person('brother', 300, 250, { face: -1, nod: 0.08 }); person('girl', 330, 254, { k: 0.66, face: -1 }); person('elder', 364, 250, { face: -1 });
        const up = lerp(60, 0, ramp(c, 0.4, 1)); for (const f of [-1, 1]) put(200 + f * 62, 244 + up, 1, () => { limb([[34, 60], [12, 16]], '#9a8a70', 24); limb([[24, 40], [12, 14]], '#a26a44', 17); oval(6, 4, 15, 14, '#a26a44'); for (const [a, l] of [[-2.2, 20], [-1.85, 24], [-1.5, 23], [-1.15, 18]]) limb([[6, 2], [6 + Math.cos(a) * l, Math.sin(a) * l]], '#a26a44', 7); limb([[0, 6], [-14, -4]], '#a26a44', 7); }, 0, f); });
      const a = 1 - ramp(c, 0.25, 1); if (a > 0.01) { box(-1600, -900, 3600, 2200, `rgba(255,248,226,${a})`); }
    },
    /** 进城：光和人群往前走，后面有一个小个子踮着脚 */
    city({ now, p, B }) {
      const v = cam(p, now), st = going(p, B, 'x', now, 4.6) , t = Math.sin(now * 4) * 4, tip = Math.abs(Math.sin(now * 1.6)) * 5; sky('day', v, now, { sun: [60, 28, 17], hills: ['#c2a58c', '#b08f6c'] }); lens(v, 0.7, () => { for (let n = -5; n < 12; n++) block(n * 78, 222, 70, 64 + RN[n + 6] * 50, { seed: n + 6, dome: n % 3 === 0, door: n % 2 }); for (const x of [-60, 120, 330]) palm(x, 226, 1.1, now); }); lens(v, 1, () => { flat(230, '#d3b88c'); const x = p.x; person('zacchaeus', 330, 240 - tip, { k: 0.76, face: -1, nod: -0.12, h1: [14, -92] }); X.jesus(x, 254, now, { lean: st ? 0.14 : 0.04 }); person('blind', x - 48, 256, { step: st, h1: [20, -112 + t], h2: [4, -114 - t], ...RIM }); person('peter', x - 90, 252, { step: st && st + 1 }); person('woman2', x - 128, 256, { step: st && st + 2, h1: [18, -110 - t] }); for (const [w, u, y] of [['man2', 232, 254], ['woman', 268, 256], ['brother', 304, 257], ['elder', 366, 256]]) person(w, u, y, { face: -1, h1: u === 268 ? [18, -108 + t] : undefined }); });
    },
  });
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
