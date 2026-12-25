// 《路加福音》第 8 章，「讲成故事」的写法：从人群最后面那个流血十二年的女人看出去。撒种的话、灯、风暴、坟地里的人，最后是她伸出去的那只手。
// 耶稣只画光。布景在 gospel-stage.js，撒种的地、坟地、挤满人的街和医生的屋子写在这里；p 里的 cx、cy、z 是镜头。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN } from './people.js';
import { BOAT, GOSPEL_FOLK, HILL, HOUSE, LAKE, LIGHT, TOWN, gospelStage } from './gospel-stage.js';

/** 每次回到一个布景都另起一个名字：人和东西从上次离开的样子接着演，镜头从稍远处推过来。rows = [正文里的几个字, 布景, 演几秒, 变到的样子, 这一次从什么样子开始] */
const visits = (BASE, rows) => {
  const START = {}, BEATS = [], seen = {}; let last, id;
  rows.forEach(([at, set, dur, q, from], i) => {
    const was = seen[set] ?? BASE[set], p = { ...was, ...q };
    if (set !== last) { id = `${set}_${i}`; START[id] = { ...was, cx: lerp(p.cx, 200, 0.12), cy: lerp(p.cy, 150, 0.12), z: p.z * 0.86, ...from }; }
    seen[set] = p; last = set; BEATS.push({ at, set: id, dur, p });
  });
  return { START, BEATS };
};
const named = (START, S) => Object.fromEntries(Object.keys(START).map((id) => [id, S[id.replace(/_\d+$/, '')]]));
/** 还在走就迈步 */
const going = (p, B, key, now, w = 6) => (Math.abs(p[key] - B.p[key]) > 0.6 ? now * w : null);
const wrap = (n) => ((n % 1) + 1) % 1;

const C0 = { cx: 200, cy: 150, z: 1 };
const { START, BEATS: ROWS } = visits({
  street: { ...C0, pass: -60, dodge: 0, gx: -260, hide: 0 }, shore: { ...C0, near: 0, up: 0 }, eve: { ...C0, lamp: 0, hide: 0, kin: -230, look: 0, walk: 0 },
  sow: { ...C0, x: -120, bird: 0, rock: 0, dry: 0, th: 0, corn: 0 }, hear: { ...C0, a: 0, b: 0, c: 0, d: 0 }, lampq: { ...C0, up: 0, come: 0 },
  sail: { ...C0, bx: 300 }, storm: { ...C0, storm: 0, sail: 1, wake: 0, talk: 0 },
  graves: { ...C0, mx: 330, down: 0, chain: 0, pigs: 0, ask: 0, calm: 0, folk: 0 }, part: { ...C0, bx: 210, turn: 0 }, home: { ...C0, x: -20 },
  wait: { ...C0, far: 1, jai: -120, kneel: 0, count: 0 }, press: { ...C0, ox: 0, hx: -150, reach: 0, stop: 0, room: 0, back: 0, kneel: 0, up: 0, msg: 0, go: 0 }, doctor: { ...C0, n: 0 },
  gate: { ...C0, x: 60, laugh: 0 }, room: { ...C0, hand: 0, up: 0, eat: 0, hush: 0 }, night: { ...C0 }, twelve: { ...C0, u: 0 },
}, [
  ['走到哪里都站在最后面', 'street', 6, { cx: 230, cy: 150, z: 0.95 }],
  ['她下身流血不止', 'street', 6, { hide: 1, cx: 330, cy: 184, z: 2.1 }],
  ['街上有人迎面过来', 'street', 6, { hide: 0, pass: 560, dodge: 1, cx: 300, cy: 156, z: 1.35 }],
  ['这一天，耶稣走到了这里', 'street', 8, { gx: 150, cx: 130, cy: 152, z: 1.1 }],
  ['队伍里还有几个女人', 'street', 8, { gx: 400, cx: 190, cy: 160, z: 1.6 }],
  ['她贴着墙，看那几个女人', 'street', 7, { gx: 606, cx: 386, cy: 162, z: 1.7 }],
  ['人从各城赶来，山坡上坐满了', 'shore', 7, { cx: 170, cy: 150, z: 0.9 }],
  ['那人挎着种子袋', 'sow', 7, { x: 90, bird: 1, cx: 40, cy: 176, z: 1.7 }],
  ['有的落在岩石上，刚冒出', 'sow', 7, { x: 230, rock: 1, dry: 1, cx: 168, cy: 206, z: 2.4 }],
  ['有的落进荆棘丛', 'sow', 7, { x: 400, th: 1, cx: 292, cy: 194, z: 1.9 }],
  ['还有的落在好土里', 'sow', 8, { x: 560, corn: 1, cx: 470, cy: 158, z: 1.1 }],
  ['有耳朵可听的，就要听', 'shore', 7, { near: 1, cx: 20, cy: 196, z: 2 }],
  ['门徒没有听懂', 'eve', 6, { cx: 300, cy: 150, z: 1.7 }],
  ['路边的人听见了', 'hear', 7, { a: 1, cx: 40, cy: 172, z: 1.7 }],
  ['岩石上的人一听就高兴', 'hear', 7, { b: 1, cx: 172, cy: 172, z: 1.6 }],
  ['荆棘里的人也听了', 'hear', 7, { c: 1, cx: 296, cy: 176, z: 1.8 }],
  ['好土里的人听了', 'hear', 7, { d: 1, cx: 440, cy: 190, z: 2 }],
  ['天黑下来，有人点起一盏灯', 'lampq', 8, { up: 1, come: 1, cx: 190, cy: 154, z: 1.2 }],
  ['隐秘的事，没有不被人知道', 'eve', 7, { lamp: 1, hide: 1, cx: 10, cy: 206, z: 2.5 }],
  ['人群外面又来了几个人', 'eve', 7, { hide: 0, kin: -40, walk: 1, cx: 10, cy: 164, z: 1.4 }],
  ['听了上帝的话又去做的人', 'eve', 7, { cx: 290, cy: 152, z: 1.5 }],
  ['听了，又去做。她也站在外面', 'eve', 6, { look: 1, cx: 16, cy: 176, z: 2.2 }],
  ['她在岸上看着，帆越走越小', 'sail', 8, { bx: 420, cx: 180, cy: 160, z: 1.5 }],
  ['船走到湖中间，耶稣在船尾', 'storm', 6, { cx: 140, cy: 176, z: 1.7 }],
  ['大风从山上扑下来', 'storm', 7, { storm: 1, sail: 0, cx: 200, cy: 144, z: 0.95 }],
  ['他们爬到船尾，把他叫醒', 'storm', 6, { wake: 0.45, cx: 130, cy: 170, z: 1.8 }],
  ['耶稣醒过来，斥责那风', 'storm', 8, { storm: 0, wake: 1, cx: 200, cy: 140, z: 0.86 }],
  ['你们的信心在哪里', 'storm', 7, { talk: 1, cx: 176, cy: 168, z: 1.6 }],
  ['船靠了对岸，是格拉森人的地方', 'graves', 7, { mx: 212, cx: 220, cy: 150, z: 0.95 }],
  ['人们用铁链锁过他许多次', 'graves', 6, { chain: 1, cx: 216, cy: 176, z: 2.1 }],
  ['他扑倒在地上，大声喊', 'graves', 7, { down: 1, cx: 156, cy: 190, z: 1.7 }],
  ['「你叫什么名字？」耶稣问他', 'graves', 6, { cx: 120, cy: 176, z: 2.2 }],
  ['山坡上有一大群猪在吃食', 'graves', 7, { ask: 1, cx: 300, cy: 128, z: 1.7 }],
  ['整群猪一下子跑起来', 'graves', 8, { pigs: 1, cx: 220, cy: 138, z: 1.15 }],
  ['放猪的人逃回去报信', 'graves', 6, { folk: 1, calm: 1, cx: 230, cy: 150, z: 0.95 }, { down: 0, mx: 176, calm: 1 }],
  ['那个人坐在耶稣脚前', 'graves', 7, { cx: 150, cy: 194, z: 2.2 }],
  ['耶稣上了船。那个人蹚着水', 'part', 7, { cx: 200, cy: 156, z: 1.3 }],
  ['「回家去吧，」耶稣说', 'home', 8, { x: 190, cx: 210, cy: 152, z: 1.25 }],
  ['湖这一边，岸上站满了人', 'wait', 7, { cx: 180, cy: 150, z: 0.95 }],
  ['船刚靠岸，有个人挤到前面', 'wait', 7, { far: 0, jai: 214, kneel: 1, cx: 236, cy: 170, z: 1.5 }, { far: 0 }],
  ['十二岁。她在后面算了算', 'wait', 6, { count: 1, cx: -52, cy: 176, z: 2.3 }],
  ['耶稣跟着睚鲁走。所有的人', 'press', 7, { ox: 50, cx: 250, cy: 150, z: 0.98 }],
  ['十二年里，她看过一个又一个医生', 'doctor', 9, { n: 2, cx: 200, cy: 172, z: 1.6 }],
  ['她拉低头巾，挤进了人群', 'press', 8, { ox: 130, hx: -62, cx: 286, cy: 160, z: 1.7 }],
  ['她弯下腰，从别人的胳膊底下', 'press', 8, { ox: 150, hx: -67, reach: 1, cx: 356, cy: 208, z: 3 }],
  ['她把手缩回来，贴在胸口', 'press', 6, { ox: 160, reach: 0, back: 1, hx: -150, cx: 290, cy: 160, z: 1.5 }],
  ['「谁摸了我？」耶稣站住了', 'press', 7, { stop: 1, cx: 392, cy: 156, z: 1.6 }],
  ['再有几步，她就到巷口了', 'press', 6, { room: 1, cx: 194, cy: 166, z: 2.3 }],
  ['瞒不住了。她转回来', 'press', 7, { hx: -58, back: 0, kneel: 1, cx: 350, cy: 176, z: 1.5 }],
  ['女儿，你的信救了你', 'press', 7, { cx: 366, cy: 186, z: 1.9 }],
  ['女儿。她抬起了头', 'press', 6, { up: 1, cx: 344, cy: 196, z: 2.8 }],
  ['话还没有说完，他家里来了人', 'press', 6, { msg: 1, cx: 440, cy: 156, z: 1.5 }],
  ['只要信。睚鲁看了看', 'press', 7, { go: 1, cx: 360, cy: 160, z: 1.2 }],
  ['到了家门口，耶稣只让', 'gate', 6, { x: 170, cx: 200, cy: 150, z: 1.05 }],
  ['人人都在捶着胸口哭', 'gate', 7, { laugh: 1, cx: 330, cy: 160, z: 1.5 }],
  ['耶稣拉着她的手，喊了一声', 'room', 7, { hand: 1, cx: 254, cy: 194, z: 2 }],
  ['她的气息回来了。她马上站', 'room', 7, { up: 1, cx: 236, cy: 180, z: 1.6 }],
  ['耶稣叫人给她东西吃', 'room', 8, { hand: 0, eat: 1, cx: 200, cy: 190, z: 2 }],
  ['这天晚上，镇上有两个窗口', 'night', 9, { cx: 200, cy: 158, z: 1.1 }],
  ['耶稣把那十二个人叫到了一起', 'twelve', 8, { u: 1, cx: 210, cy: 150, z: 0.98 }],
]);
export const BEATS = ROWS;

const robe = (from, cloth, shade, more = {}) => ({ ...from, top: cloth, cloth, shade, ...more });
const MORE = {
  // 坟地里的人：乱发披到肩上；后来穿上衣服，还是那一头头发
  wild: { ...GOSPEL_FOLK.graveman, wrap: '#1d1518', band: '#2f2522' }, wildclad: robe(GOSPEL_FOLK.graveman, '#c9b48a', '#a6916a', { gown: 1, top: '#c9b48a', wrap: '#1d1518', band: '#2f2522', sash: '#4f7f8f' }),
  joanna: { ...FOLK.woman, top: '#c98a3c', cloth: '#c98a3c', shade: '#a06c2a', sash: '#f4e6c4', wrap: '#f0d9a0', band: '#a06c2a' }, susanna: robe(FOLK.woman2, '#5f8f5a', '#487043', { wrap: '#d3e3c4', band: '#487043' }),
  passer: robe(FOLK.brother, '#b8763f', '#925a2c', { turban: '#efe0bf' }), doc1: robe(FOLK.elder, '#5f7f8f', '#48636f', { wrap: '#e9e2d0', band: '#48636f' }), doc2: robe(FOLK.nabal, '#8a5a7a', '#6b4460', { turban: '#e0c07a' }),
  glad: robe(FOLK.philip, '#d08a3c', '#a86c2a', { sash: '#5a7a4a' }), trader: robe(FOLK.laban, '#6f5a9f', '#54437a', { wrap: undefined, turban: '#e0c07a', edge: '#f4cf7d' }), sowerman: robe(FOLK.brother, '#a8683f', '#82502f', { gown: 0, turban: '#e6d8b4' }),
};

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...GOSPEL_FOLK, ...MORE }), X = gospelStage(S, K), { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, jar, oil, rock, ridge } = S, { tone, jesus, go } = X, { crowd, little, loaf, matt } = X.A;
  const rim = (a) => ({ rim: 0.6 * a, rimC: LIGHT.rim }), br = (now, n = 0) => Math.sin(now * 1.3 + n) * 0.6;

  /** 种子袋，挎在肩上的那种 */
  const bag = (x, y, f = 1) => put(x, y, 1, () => { limb([[-6, -72], [9, -40]], '#7a5a3a', 3); oval(12, -36, 10, 12, '#c9a468'); limb([[4, -44], [20, -43]], '#7a5a3a', 2.4); }, 0, f);
  /** 四种地：路、岩石、荆棘、好土 */
  const field = (v, now, p, corn) => {
    sky('day', v, now, { sun: [330, 24, 16], hills: ['#a9a88a', '#98a070'], y: 184 }); lens(v, 0.6, () => { flat(200, '#a8ab66'); for (let n = 0; n < 7; n++) S.tree(-420 + n * 190, 206, 0.5 + RN[n] * 0.2, '#6f8a56', '#5c7547'); });
    lens(v, 1, () => {
      flat(222, '#a5774c'); for (let r = 0; r < 5; r++) limb([[-1600, 236 + r * 15], [1900, 236 + r * 15]], 'rgba(80,46,34,.2)', 3);
      poly([[-1600, 224], [96, 224], [118, 236], [104, 300], [130, 1200], [-1600, 1200]], '#dcc294'); for (let n = 0; n < 22; n++) oval(-300 + n * 18, 244 + (n % 2) * 12, 5, 2, 'rgba(120,86,56,.3)');
      poly([[112, 232], [126, 220], [160, 214], [204, 217], [234, 224], [240, 240], [232, 270], [120, 272]], '#a79c94'); poly([[126, 220], [160, 214], [204, 217], [234, 224], [200, 230], [146, 229]], '#c4bab0'); limb([[150, 234], [166, 246], [160, 262]], '#7f746e', 2);
      for (let n = 0; n < 26; n++) oval(366 + RN[n] * 900, 236 + RN[n + 40] * 60, 9, 3, 'rgba(70,38,28,.3)');
      if (corn > 0.02) S.wheat(372, 1200, 246, 74 * corn, now);
    });
  };
  const thorns = (now, h, a = 1) => { if (h < 0.05) return; for (let n = 0; n < 11; n++) { const x = 246 + n * 11, w = Math.sin(now + n) * 1.5, t = h * (52 + RN[n] * 34); limb([[x, 252], [x + 6 + w, 252 - t * 0.5], [x - 4 + w, 252 - t]], '#5a5a3a', 3); for (let m = 1; m < 5; m++) limb([[x + (m % 2 ? 4 : 0), 252 - t * m * 0.2], [x + (m % 2 ? 13 : -9), 252 - t * m * 0.2 - 6]], '#74703f', 1.8); } };
  const sprout = (x, y, h, c = '#7fae4a', droop = 0) => { if (h < 1) return; const tx = x + droop * h * 0.7, ty = y - h * (1 - droop * 0.75); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x, y - h * (1 - droop * 0.2), tx, ty); g.strokeStyle = c; g.lineWidth = 2.4; g.lineCap = 'round'; g.stroke(); oval(tx + 3, ty, 5, 2.2, c, -0.5 + droop * 1.6); oval(tx - 3, ty + 2, 5, 2.2, c, 0.5 + droop); };
  const crow = (x, y, k, now, fly = 0, f = 1) => put(x, y, k, () => { if (!fly) { limb([[-1, -6], [-2, 0]], '#c98a3c', 1.4); limb([[3, -6], [3, 0]], '#c98a3c', 1.4); } oval(0, -10, 9, 5.4, '#2f2a36', 0.2); oval(8, -15 + (fly ? 0 : Math.max(0, Math.sin(now * 5 + x)) * 9), 4, 4, '#2f2a36'); poly([[11, -16], [17, -13], [11, -12]], '#d9a03f'); poly([[-8, -11], [-19, -8], [-9, -5]], '#2f2a36'); if (fly) { const w = Math.sin(now * 12) * 11; poly([[-5, -12], [5, -12], [-3, -26 - w]], '#46404f'); } }, 0, f);
  const seedAt = (x, y, a = 1, r = 3) => { if (a < 0.02) return; glow(x, y, r * 6, 0.8 * a, '255,226,150'); oval(x, y, r * 1.1, r * 0.8, `rgba(255,246,210,${a})`, 0.4); };

  /** 船在水里，从岸上看：水盖住前面 */
  const crewOf = (now, who, xs, o = {}) => who.forEach((w, i) => person(w, xs[i], BOAT.floor, { k: BOAT.k, breath: br(now, i), ...o }));
  const chainBit = (x, y, now, n = 5) => { for (let q = 0; q < n; q++) { g.beginPath(); g.ellipse(x + q * 1.4 + Math.sin(now * 3) * q * 0.4, y + q * 5.6, q % 2 ? 1.6 : 3, 3.4, 0, 0, 7); g.strokeStyle = '#7f8592'; g.lineWidth = 1.7; g.stroke(); } };
  const PIGS = Array.from({ length: 34 }, (_, n) => [172 + ((n * 0.618) % 1) * 210, RN[n + 8]]).sort((a, b) => a[1] - b[1]);
  const slopeY = (x) => 158 - Math.max(0, x - 150) * 0.27;
  const pig = (x, y, k, now, run, f = -1) => put(x, y, k, () => { const q = run ? Math.sin(now * 13 + x) * 4 : 0; for (const u of [-7, -3, 5, 9]) limb([[u, -5], [u + (u % 2 ? q : -q), 0]], '#8a5a54', 2.2); oval(0, -9, 12, 6.6, '#b9827a'); oval(11, -9 + (run ? 0 : 3), 5, 4.4, '#c4918a'); box(14, -10 + (run ? 0 : 3), 4, 4, '#a56c66', 1); poly([[8, -13], [12, -18], [13, -12]], '#a56c66'); limb([[-12, -11], [-16, -14]], '#a56c66', 1.6); }, 0, f);

  /** 街上的人群往前涌：都跟着 ox 走 */
  const press = ({ now, p, B }) => {
    const v = cam(p, now), O = p.ox, mv = going(p, B, 'ox', now, 5), R = p.room, J = 240 + O, st = p.stop > 0.5; X.town(v, now, { open: 0 });
    lens(v, 1, () => {
      const goX = 210 * p.go, wk = p.go > 0.03 && p.go < 0.97 ? now * 5.4 : null, face = p.stop > 0.4 ? -1 : 1;
      // 后排
      [['man2', -92], ['woman2', -48], ['james', 4], ['john', 66], ['man', 128], ['elder', 170]].forEach(([w, u], i) => { const away = R * (u < 40 ? -(i === 0 ? 4 : 26) + (i === 2 ? 48 : 0) : 6); person(w, J + u + away - 8, 236, { face: st ? (u < 0 ? 1 : -1) : 1, step: mv && mv + i * 1.7, breath: br(now, i), nod: 0.05, h1: i % 2 && !st ? [24, -52] : undefined }); });
      jesus(J + goX, 247, now, { h: LIGHT.stand, lean: st ? -0.12 * (1 - p.go) : 0.14, bright: 1, to: [J - 44, 214], grip: p.up * 0.7 * (1 - p.go) });
      // 衣角的穗子：光的边上垂下来的几根细线
      const hem = J - 21; if (p.go < 0.02 && p.stop < 0.3) for (let n = 0; n < 5; n++) limb([[hem + n * 2.2 - 3, 205], [hem + n * 2.2 - 4 + Math.sin(now * 2 + n) * 1.4, 223]], n % 2 ? '#fff3c8' : '#f0c25c', 1.7);
      person('jairus', J + 62 + goX, 250, { face: p.go > 0.02 ? 1 : face, step: wk ?? mv, nod: p.msg > 0.5 && p.go < 0.02 ? 0.4 : 0.05, h1: p.stop > 0.4 && p.msg < 0.5 ? [16, -44 + Math.sin(now * 2.6) * 2] : undefined, h2: p.stop > 0.4 && p.msg < 0.5 ? [20, -42] : undefined, ...rim(0.6 - 0.4 * p.go) });
      if (p.msg > 0.02) person('servant', lerp(J + 260, J + 104, ramp(p.msg, 0, 0.9)) + goX * 1.1, 254, { face: p.go > 0.02 ? 1 : -1, step: (p.msg < 0.9 ? now * 8 : null) ?? wk, lean: 0.12, h1: [28, -56], h2: [22, -50] });
      person('peter', J + 24 + 10 * R + goX * 0.94, 262, { face, step: wk ?? mv, h1: st && p.up < 0.1 && p.go < 0.02 ? [30, -60 + Math.sin(now * 3) * 4] : undefined });
      // 她
      const hx = J + p.hx, sh = Math.sin(now * 17) * 0.8 * (p.back < 0.5 && p.up < 0.3 ? p.kneel : 0), hs = going(p, B, 'hx', now, 5.5) ?? mv, q = p.kneel;
      if (p.reach > 0.6 && p.reach > 0) glow(J - 24, 212, 40 * p.reach, 0.9, '255,236,170');
      if (q > 0.7) X.kneel('bleeder', J - 58 + sh, 258, { nod: lerp(0.55, -0.25, p.up), lean: lerp(0.5, 0.06, p.up), h1: [lerp(24, 20, p.up), lerp(-20, -46, p.up)], h2: [lerp(20, 16, p.up), lerp(-18, -44, p.up)], ...rim(0.5 + 0.5 * p.up) });
      else person('bleeder', hx, 256, { face: p.back > 0.5 ? -1 : 1, step: p.reach > 0.5 ? null : hs, lean: lerp(0.06, 0.74, p.reach) , nod: lerp(0.24, -0.1, p.reach), h1: p.reach > 0.05 ? [lerp(16, 48, p.reach), lerp(-50, -42, p.reach)] : [9, -62], h2: p.reach > 0.05 ? undefined : [13, -58], ...rim(p.reach) });
      // 前排，挡在镜头前面；让开以后退到两边
      [['passer', -100], ['widowp', 116], ['susanna', -22 - 200 * p.reach]].forEach(([w, u], i) => { if (i === 2 && (p.reach > 0.05 || st || p.back > 0.02)) return; const d = i === 0 ? -56 * R - 40 * p.back : 18 * R; person(w, J + u + d, 274, { k: 1.06, face: st ? (i ? -1 : 1) : 1, step: mv && mv + 2 + i, breath: br(now, 9 + i) }); });
    });
  };

  const graves = ({ s, now, p, B }) => {
    const v = cam(p, now); sky('dusk', v, now, { sun: [60, 128, 18], hills: null });
    lens(v, 0.3, () => { ridge(172, 24, '#7d5a72', 0.01, 1); box(-1600, 170, 3600, 900, '#96687c'); X.ripples(172, 214, now, 'dusk', 0.5, 34); });
    lens(v, 0.72, () => { const r = B.at.startsWith('整群猪') ? Math.min(p.pigs, s / 5.5) : p.pigs; poly([[150, 1100], [142, 214], [152, 190], [146, 172], [154, 157], ...Array.from({ length: 30 }, (_, n) => [160 + n * 40, slopeY(160 + n * 40) + Math.sin(n) * 2]), [1900, -300], [1900, 1100]], '#8f7a4c'); poly([[150, 1100], [142, 214], [152, 190], [146, 172], [154, 157], [172, 156], [166, 180], [178, 214], [180, 1100]], '#6b5240'); for (let n = 0; n < 50; n++) { const x = 180 + RN[n] * 700, y = slopeY(x) + 8 + RN[n + 60] * 60; limb([[x, y], [x + 2, y - 5]], '#a8925a', 1.6); }
      if (r < 0.985) for (const [x0, u] of PIGS) { const d = r > 0.01 ? Math.max(0, r * 520 - (x0 - 160) * 0.75 - u * 26) : 0, x = x0 - d, k = 0.62 + u * 0.26; if (x > 150) pig(x, slopeY(x) + 5 + u * 26, k, now, r > 0.01, r > 0.01 ? -1 : (x0 * 7) % 2 > 1 ? 1 : -1); else { const f = (150 - x) / 70; if (f < 1.1) put(150 - f * 30 - 4, 158 + f * f * 60, 1, () => pig(0, 0, k, now, 1), -f * 1.4); } }
      if (r > 0.25) for (let n = 0; n < 12; n++) { const u = wrap(now * 0.6 + n * 0.17), a = cl(r * 3 - 0.8) * cl((1.12 - r) * 6); oval(84 + (n % 6) * 11, 218 - Math.sin(u * 3.14) * 18 * a, 3.4 * (1 - u) + 1, 3 * (1 - u) + 1, `rgba(250,226,206,${0.8 * a})`); }
      if (p.ask > 0.3 && r < 0.5) { little(392, 118, 1, '#5d4a5a', { face: -1, wrap: '#d9cba6' }); little(410, 114, 1, '#6b5a40', { face: -1 }); } });
    lens(v, 1, () => {
      flat(228, '#a5805f'); for (let n = 0; n < 50; n++) oval(-700 + RN[n] * 1800, 236 + RN[n + 60] * 66, 5 + RN[n + 90] * 12, 2, n % 2 ? '#8a684e' : '#bd9874');
      X.boat(-130, 226, 0.9, { now, time: 'dusk', rot: 0.04 }); poly([[-1600, 238], [-60, 238], [-20, 246], [-60, 256], [-1600, 256]], '#96687c');
      // 坟地：山石上凿出来的洞
      poly([[352, 240], [346, 196], [364, 164], [402, 150], [470, 142], [560, 118], [700, 110], [1900, 90], [1900, 240]], '#6f5a5a'); poly([[352, 240], [346, 196], [364, 164], [402, 150], [396, 180], [404, 240]], '#58474c'); for (const x of [436, 520, 640]) { g.beginPath(); g.moveTo(x - 22, 238); g.lineTo(x - 22, 204); g.arc(x, 204, 22, Math.PI, 0); g.lineTo(x + 22, 238); g.closePath(); g.fillStyle = '#251d28'; g.fill(); } rock(486, 244, 1.2, '#8f7a72', '#6f5c58'); rock(322, 246, 0.7, '#8f7a72', '#6f5c58');
      person('john', 6, 246, { breath: br(now) }); person('peter', 36, 250, { breath: br(now, 2), h1: p.down > 0.5 && p.calm < 0.5 ? [24, -56] : undefined }); jesus(96, 250, now, { lean: 0.16 * Math.max(p.down, p.calm) }); person('james', -22, 254, { breath: br(now, 4) });
      const m = p.mx, st = going(p, B, 'mx', now, 9), quake = Math.sin(now * 23) * (p.ask > 0.5 && p.pigs > 0.3 ? 0 : 1.2);
      if (p.calm > 0.5) { person('wildclad', 168, 256, { face: -1, sit: 1, seat: 9, legs: 'cross', nod: -0.12, h1: [18, -16], h2: [12, -16], breath: br(now), ...rim(1) }); for (let q = 0; q < 6; q++) { g.beginPath(); g.ellipse(196 + q * 6, 260 + (q % 2) * 2, 4, q % 2 ? 1.5 : 2.8, 0.2, 0, 7); g.strokeStyle = '#5f6470'; g.lineWidth = 1.8; g.stroke(); } }
      else if (p.down > 0.55) { X.kneel('wild', m - 30 + quake, 258, { face: -1, lean: 0.95, nod: 0.3, h1: [36, -4], h2: [30, -3], ...rim(0.7) }); chainBit(m - 62, 250, now, 3); }
      else { person('wild', m, 254, { face: -1, step: st, lean: 0.22 + p.down * 0.4, nod: 0.1, h1: [22, -78 + Math.sin(now * 9) * 7], h2: [26, -58 - Math.sin(now * 9) * 7] }); chainBit(m - 23, 176 + Math.sin(now * 9) * 7, now, 6); chainBit(m - 27, 197 - Math.sin(now * 9) * 7, now, 4); }
      if (p.folk > 0.02) [['man2', 300], ['woman2', 330], ['trader', 362], ['elder', 392], ['passer', 424]].forEach(([w, x], i) => { const u = ramp(p.folk, i * 0.05, 0.75 + i * 0.05); person(w, lerp(x + 220, x, u), 250 + (i % 2) * 8, { face: -1, step: u < 0.98 ? now * 5 + i : null, lean: -0.1, h1: i === 1 ? [10, -74] : i === 2 ? [27, -62] : undefined, breath: br(now, i) }); });
    });
  };

  const wait = ({ now, p, B }) => {
    const v = cam(p, now), farB = p.far > 0.02; X.lake(v, now, { boat: farB ? 0 : 1, nets: 0, far: 1 });
    lens(v, 1, () => {
      if (farB) { put(300 + p.far * 40, 214, 0.34, () => X.boat(0, 0, 1, { sail: 1, now, crew: () => jesus(-60, -4, now, { h: 90 }) }), 0, -1); }
      else { person('peter', 336, 246, { face: -1 }); person('andrew', 392, 248, { face: -1 }); jesus(276, 250, now, { lean: -0.14 * p.kneel }); }
      const F = farB ? 1 : p.jai > 100 ? 1 : 1; [['man2', 28, 240], ['woman2', 62, 244], ['mother', 0, 0], ['elder', 100, 240], ['passer', 140, 246], ['susanna', 176, 240]].forEach(([w, x, y], i) => { if (!y) return; person(w === 'susanna' ? 'woman' : w, x, y, { face: F, breath: br(now, i), h1: farB && i % 2 ? [27, -84 + Math.sin(now * 4 + i) * 4] : undefined }); }); person('child', 118, 256, { k: 0.66, h1: farB ? [20, -92 + Math.sin(now * 5) * 5] : undefined });
      if (!farB) { if (p.kneel > 0.62) X.kneel('jairus', 222, 256, { lean: 0.42, nod: 0.3, h1: [32, -34 + Math.sin(now * 2) * 1.5], h2: [28, -30], ...rim(0.8) }); else person('jairus', p.jai, 256, { step: going(p, B, 'jai', now, 8), lean: 0.12, h1: [24, -58] }); }
      person('bleeder', -56, 254, { nod: p.count > 0.4 ? 0.35 : 0.08, breath: br(now, 5), h1: p.count > 0.4 ? [17, -52 + Math.sin(now * 3) * 1.4] : [9, -44], h2: p.count > 0.4 ? [21, -50] : [12, -42] });
    });
  };

  return named(START, {
    graves, press, wait,
    street({ now, p, B }) {
      const v = cam(p, now); X.town(v, now, { open: 0 }); lens(v, 1, () => {
        [['man2', 36], ['woman2', 68], ['elder', 106], ['man', 138]].forEach(([w, x], i) => person(w, x, 240, { face: i > 2 ? -1 : 1, breath: br(now, i), h1: i % 2 ? [22, -50 + Math.sin(now * 2 + i) * 3] : undefined }));
        const bx = 330 + 10 * p.dodge; person('bleeder', bx, 242, { face: -1, breath: br(now), lean: p.hide * 0.16 - 0.04 * p.dodge, nod: 0.2 + 0.12 * p.hide, h1: [lerp(8, 12, p.hide), lerp(-40, -46, p.hide)], h2: [lerp(12, 4, p.hide), lerp(-40, -45, p.hide)] });
        if (p.pass > -58 && p.pass < 556) person('passer', p.pass, 258, { step: now * 6, h1: [16, -56] });
        const G = p.gx, st = going(p, B, 'gx', now, 5.4); if (G > -250) { jesus(G, 258, now, { lean: st ? 0.14 : 0 }); [['peter', -44], ['john', -74], ['levi', -104], ['magdalene', -148], ['joanna', -184], ['susanna', -218]].forEach(([w, u], i) => { const x = G + u, y = 256 + (i % 2) * 8; person(w, x, y, { step: st && st + i * 1.3, breath: br(now, i), h1: i === 4 ? [18, -44] : undefined, h2: i === 4 ? [14, -44] : undefined }); if (i === 4) { oval(x + 20, y - 38, 10, 12, '#c9a468'); limb([[x + 14, y - 48], [x + 26, y - 48]], '#8a6a3c', 3); } }); }
      });
    },
    shore({ now, p }) {
      const v = cam(p, now); X.hillside(v, now, { crowd: 46 }); lens(v, 1, () => {
        jesus(318, HILL.y(318) + 4, now, { bright: 1.1 }); person('peter', 270, HILL.y(270) + 8, { sit: 1, seat: 10, legs: 'cross', nod: -0.1 }); person('levi', 236, HILL.y(236) + 10, { sit: 1, seat: 10, legs: 'cross', nod: -0.1 }); person('magdalene', 360, HILL.y(360) + 14, { sit: 1, seat: 10, legs: 'cross', face: -1 });
        rock(0, 262, 1.05, '#b0a08a', '#8f806c'); person('bleeder', 2, 262, { sit: 1, seat: 21, breath: br(now), lean: 0.12 * p.near, nod: -0.12 * p.near, h1: [20, -34], h2: [16, -32], ...rim(0.5 * p.near) });
      });
    },
    eve({ now, p, B }) {
      const v = cam(p, now); X.hillside(v, now, { time: 'dusk', crowd: 38 }); lens(v, 1, () => {
        const y = HILL.y(318) + 4; if (p.lamp > 0.02) fade(p.lamp, () => X.lampstand(284, HILL.y(284) + 6, 58, now, 1)); jesus(322, y, now, { bright: 1.1 }); [['peter', 256, 1], ['john', 226, 1], ['james', 366, -1], ['levi', 398, -1]].forEach(([w, x, f], i) => person(w, x, HILL.y(x) + 8, { face: f, lean: 0.12, breath: br(now, i), h1: i === 0 ? [25, -54 + Math.sin(now * 2) * 3] : undefined, ...rim(0.6) }));
        rock(0, 262, 1.05, '#8f7a7a', '#6f5c62'); const up = p.look > 0.4; if (!up) person('bleeder', 2, 262, { sit: 1, seat: 21, breath: br(now), nod: 0.05 + 0.3 * p.hide, h1: [lerp(20, 15, p.hide), lerp(-34, -37, p.hide)], h2: [lerp(16, 20, p.hide), lerp(-32, -36, p.hide)], ...rim(0.4) }); else person('bleeder', 34, 262, { breath: br(now), nod: 0.08, h1: [12, -58], h2: [15, -55], ...rim(0.6) });
        if (p.kin > -225) [['mary', 0], ['jbrother', -36], ['jbrother2', -70]].forEach(([w, u], i) => person(w, p.kin + u, 262 + (i % 2) * 5, { step: going(p, B, 'kin', now, 5), breath: br(now, i), h1: i === 1 ? [27, -66 + Math.sin(now * 3) * 3] : undefined }));
      });
    },
    sow({ now, p, B }) {
      const v = cam(p, now); field(v, now, p, p.corn); lens(v, 1, () => {
        for (let n = 0; n < 9; n++) sprout(136 + n * 11, 226 + (n % 3) * 4, 17 * cl(p.rock * 2), S.clamp(p.dry) > 0.5 ? '#c9a64a' : '#8fb552', cl(p.dry * 1.6 - 0.6)); for (let n = 0; n < 6; n++) sprout(256 + n * 18, 254, 26 * p.th, '#8fc25a', 0.1); thorns(now, 0.35 + 0.75 * p.th);
        if (p.bird > 0.03) for (let n = 0; n < 5; n++) { const u = cl(p.bird * 1.7 - n * 0.12), x = lerp(170 + n * 40, -10 + n * 26, u); crow(x, lerp(90, 262 + (n % 2) * 12, u), 0.9, now + n, u < 0.98 ? 1 : 0, -1); } for (let n = 0; n < 14; n++) oval(-24 + n * 9, 258 + (n % 4) * 5, 2, 1.4, '#7a5a34');
        const th = Math.sin(now * 3.2), st = going(p, B, 'x', now, 4.4), x = p.x; person('sowerman', x, 254, { step: st, h1: [22 + 14 * th, -58 - 12 * th], h2: [14, -44] }); bag(x, 254); if (th > -0.2) for (let n = 0; n < 12; n++) { const u = wrap(now * 0.9 + n * 0.083); oval(x + 34 + u * 46 + RN[n] * 10, 196 - Math.sin(u * 2.2) * 16 + u * u * 66, 1.7, 1.3, '#f0d48a'); }
      });
    },
    /** 四种听的人，站在四种地里，手里捧着那一粒 */
    hear({ now, p }) {
      const v = cam(p, now); field(v, now, p, 0.5 + 0.5 * p.d); lens(v, 1, () => {
        const a = p.a, tk = ramp(a, 0.55, 1); person('man2', 36, 256, { nod: 0.25 * tk, h1: [22, -52], h2: [18, -50] }); seedAt(lerp(60, -70, tk), lerp(202, 60, tk)); if (a > 0.02) crow(tk > 0 ? lerp(72, -58, tk) : lerp(240, 72, ramp(a, 0, 0.55)), tk > 0 ? lerp(214, 72, tk) : lerp(70, 214, ramp(a, 0, 0.55)), 1.25, now, 1, -1);
        const b = p.b, hot = Math.sin(Math.PI * cl(b * 1.4)), off = ramp(b, 0.72, 1); sprout(204, 224, 24 * cl(b * 2.4), b > 0.6 ? '#c9a64a' : '#8fb552', ramp(b, 0.5, 0.8)); person('glad', 172 - 34 * off, 228, { face: off > 0.05 ? -1 : 1, step: off > 0.02 && off < 0.98 ? now * 5 : null, h1: hot > 0.3 && off < 0.05 ? [16, -116 + Math.sin(now * 7) * 4] : [24, -50], h2: hot > 0.3 && off < 0.05 ? [-10, -114] : undefined }); if (b < 0.5) seedAt(200, 214, 1 - b * 2);
        const c = p.c; person('trader', 300, 258, { face: 1, nod: 0.3 * c, lean: 0.1 * c, h1: [20, -44], h2: [14, -44] }); for (let n = 0; n < 3; n++) if (c > 0.15 + n * 0.25 || n === 0) put(320 - n * 1, 218 - n * 13, 1, () => { oval(0, 0, 10, 8, '#8a5a3a'); limb([[-4, -7], [4, -7]], '#f0c46a', 2.4); }); seedAt(286, 256, 1 - 0.75 * c, 2.6); thorns(now, 0.3 + 0.85 * c);
        const d = p.d; X.kneel('widowp', 414, 264, { nod: 0.25, lean: 0.24, h1: [30, -14], h2: [27, -12] }); poly([[432, 266], [448, 254], [464, 266]], '#6d452e'); sprout(448, 256, 34 * d + 4, '#8fc25a'); if (d < 0.6) seedAt(448, 252, 1 - d * 1.6);
      });
    },
    /** 夜里的屋子：灯从瓦盆底下拿出来，放上灯台 */
    lampq({ now, p }) {
      const v = cam(p, now), u = ramp(p.up, 0.3, 0.9), lx = lerp(224, 176, u), ly = lerp(236, 176, u); X.house(v, now, { time: 'night', lit: 0.12 + 0.88 * u }); lens(v, 1, () => {
        limb([[176, 240], [176, 180]], '#8a6a3c', 4); limb([[166, 240], [186, 240]], '#8a6a3c', 5); limb([[164, 179], [188, 179]], '#a8844c', 4); glow(lx, ly - 8, 60 + 150 * u, 0.5 * u + 0.12);
        person('woman2', 236, 244, { face: -1, lean: lerp(0.5, 0.05, u), h1: [lerp(16, 38, u), lerp(-20, -66, u)], h2: [lerp(20, 30, u), lerp(-12, -54, u)], ...(u > 0.3 ? rim(u) : {}) }); oil(lx, ly, 1.1, now, 1); const pot = ramp(p.up, 0, 0.3); put(lerp(224, 274, pot), lerp(238, 242, pot), 1, () => { g.beginPath(); g.moveTo(-20, 0); g.quadraticCurveTo(-20, -30, 0, -32); g.quadraticCurveTo(20, -30, 20, 0); g.closePath(); g.fillStyle = '#9a5a38'; g.fill(); limb([[-20, -1], [20, -1]], '#c9824e', 3); });
        go('man', -20, 74, ramp(p.come, 0.45, 1), 250, now, u > 0.5 ? rim(0.6) : {}); if (p.come > 0.5) go('child', -40, 104, ramp(p.come, 0.5, 1), 254, now, { k: 0.66 });
        limb([[330, 226], [430, 226]], '#7d5a3e', 7); for (const x of [336, 424]) limb([[x, 226], [x, 242]], '#6b4a32', 5); box(332, 212, 96, 11, '#8f5a4a', 4);
      });
    },
    sail({ now, p }) {
      const v = cam(p, now); X.lake(v, now, { boat: 0, nets: 1, far: 0 }); lens(v, 0.7, () => { const u = ramp(p.bx, 240, 420), k = lerp(0.62, 0.24, u); put(lerp(250, 330, u), lerp(222, 190, u), k, () => X.boat(0, 0, 1, { sail: cl((p.bx - 236) / 20), oars: 0, now, crew: () => { jesus(-84, -8, now, { h: 92 }); crewOf(now, ['peter', 'james', 'john', 'andrew'], [-30, 20, 56, 90]); } })); }); lens(v, 1, () => { person('bleeder', 96, 256, { breath: br(now), h1: [15, -82], h2: [8, -44], nod: -0.05 }); });
    },
    storm({ now, p }) {
      const v = cam(p, now), w = p.wake, sh = p.storm, up = ramp(w, 0.5, 1); X.afloat(v, now, { storm: sh, sail: p.sail, coast: 0.6 * (1 - sh), x: 200, crew: () => {
        jesus(lerp(BOAT.stern[0], -92, up), lerp(BOAT.stern[1], -26, up), now, { h: lerp(92, 98, up), sleep: 1 - up, bright: 1 + 0.4 * up * (1 - sh * 0.5) }); const b = { k: BOAT.k };
        if (sh > 0.35) { const q = Math.sin(now * 5); person('andrew', 34, BOAT.floor, { ...b, lean: 0.35 + 0.2 * q, h1: [30, -46 + q * 14], h2: [26, -44 + q * 14] }); put(64, -46 + q * 13, 0.8, () => { poly([[-9, -12], [9, -12], [7, 4], [-7, 4]], '#8a5f3c'); limb([[-9, -12], [9, -12]], '#d0a066', 2); }); person('thomas', 88, BOAT.floor, { ...b, lean: 0.3 - 0.2 * q, h1: [30, -44 - q * 12], h2: [26, -44 - q * 12] }); } else { const t = p.talk; person('andrew', 34, BOAT.floor, { ...b, face: -1, sit: 1, seat: 16, nod: 0.12 }); person('thomas', 88, BOAT.floor, { ...b, face: t > 0.5 ? -1 : 1, sit: 1, seat: 16, h1: t > 0.5 ? [22, -46] : undefined }); }
        const near = w > 0.1 && w < 0.9, a = w < 0.03 && sh < 0.4; person('peter', -44 - (near ? 6 : 0), BOAT.floor, { ...b, face: a ? 1 : -1, sit: a ? 1 : 0, seat: 16, lean: near ? 0.6 : 0.06, h1: near ? [40, -48] : p.talk > 0.5 ? [12, -72] : undefined, h2: near ? [36, -42] : undefined }); person('john', -8, BOAT.floor, { ...b, face: a ? 1 : -1, sit: a ? 1 : 0.0, seat: 16, h1: sh > 0.4 ? [22, -72] : undefined, nod: 0.08 });
      } }); if (sh > 0.1) S.rain(now, 0.36 * sh);
    },
    /** 他蹚着水扶住船边 */
    part({ now, p }) {
      const v = cam(p, now); X.afloat(v, now, { time: 'dusk', coast: 1, x: 250, sail: 0.35, crew: () => { jesus(-64, -6, now, { h: 94, lean: -0.12 }); crewOf(now, ['peter', 'james', 'john'], [-14, 34, 78], { face: -1 }); }, walk: () => { person('wildclad', 82, 274, { h1: [38, -86], h2: [34, -78], lean: 0.12, nod: -0.12, ...rim(0.8) }); } });
    },
    home({ now, p, B }) {
      const v = cam(p, now); X.road(v, now, { time: 'dusk', city: 1 }); lens(v, 1, () => { const st = going(p, B, 'x', now, 5), say = p.x > 120; person('wildclad', p.x, 256, { step: st, h1: say ? [28, -72 + Math.sin(now * 3) * 6] : undefined, h2: say ? [20, -52 - Math.sin(now * 3) * 5] : undefined }); person('woman2', 258, 252, { face: -1, breath: br(now), h1: [12, -70] }); person('elder', 292, 256, { face: -1, breath: br(now, 2) }); person('child', 236, 262, { k: 0.66, face: -1 }); });
    },
    /** 三个医生：钱袋、镯子、箱子。n 走到哪一样 */
    doctor({ now, p }) {
      const v = cam(p, now), n = p.n, i = n < 0.7 ? 0 : n < 1.45 ? 1 : 2; S.wash(['#8f6f60', '#a8846c']); lens(v, 1, () => {
        box(-1600, 200, 3600, 40, '#7d5a48'); for (let r = 0; r < 2; r++) { box(208, 84 + r * 40, 170, 6, '#5f4032', 1); for (let q = 0; q < 7; q++) jar(222 + q * 24, 84 + r * 40, 0.55 + (q % 3) * 0.12, ['#b8683c', '#d9a35c', '#5f7f8a', '#8f5a4a'][(q + r) % 4]); } for (let q = 0; q < 6; q++) { limb([[40 + q * 17, 30], [40 + q * 17, 60]], '#5f4032', 1.4); for (const f of [-1, 1]) for (let m = 0; m < 3; m++) oval(40 + q * 17 + f * 4, 62 + m * 8, 5, 2.6, q % 2 ? '#7f8a4a' : '#a5764a', f * 0.7); } box(-1600, 238, 3600, 900, '#96705a'); limb([[-1600, 239], [1900, 239]], '#b98f72', 2);
        const doc = ['doc1', 'doc2', 'scribe'][i]; person(doc, 292, 246, { face: -1, nod: 0.12, h1: [30, -52 + Math.sin(now * 2) * 2], h2: [26, -44] }); X.A.table(222, 254, 108); person('bleeder', 142, 248, { nod: 0.16 + i * 0.12, lean: 0.06 * i, h1: [34, -40], h2: [28, -38] });
        if (i === 0) X.coins(204, 230, 12, 1, 44); else if (i === 1) for (const u of [190, 206, 220]) { g.beginPath(); g.ellipse(u, 228, 7, 3.4, 0.1, 0, 7); g.strokeStyle = '#f0c04a'; g.lineWidth = 2.6; g.stroke(); } else { box(178, 206, 52, 25, '#8a5a3a', 2); poly([[178, 206], [230, 206], [234, 184], [182, 184]], '#a5764a'); box(182, 208, 44, 6, '#3a241c'); for (const u of [184, 222]) box(u, 206, 4, 25, '#c9a04a'); }
        oil(256, 230, 0.9, now, 1);
      });
    },
    gate({ now, p, B }) {
      const v = cam(p, now); X.town(v, now, { time: 'dusk', open: 0.8, lit: 0.5 }); lens(v, 1, () => {
        const L = p.laugh > 0.62; [['mourner', 300], ['woman2', 334], ['mourner', 368], ['elder', 402], ['man2', 436]].forEach(([w, x], i) => { const b = Math.sin(now * 5 + i * 1.6); person(w, x, 246 + (i % 2) * 10, { face: -1, nod: L ? -0.18 + b * 0.04 : 0.35, lean: L ? -0.1 : 0.14, h1: L ? (i % 2 ? [28, -64] : [10, -70]) : [12 + b * 5, -62], h2: L ? undefined : [14 - b * 5, -54] }); });
        const st = going(p, B, 'x', now, 5); jesus(p.x, 256, now, { lean: 0.08 }); [['jairus', 40], ['peter', -38], ['james', -68], ['john', -98]].forEach(([w, u], i) => person(w, p.x + u, 254 + (i % 2) * 8, { step: st && st + i, nod: i ? 0.04 : 0.3, breath: br(now, i) })); person('jairuswife', 236, 244, { face: -1, nod: 0.35, h1: [12, -70], h2: [16, -66] });
      });
    },
    room({ now, p }) {
      const v = cam(p, now); X.house(v, now, { time: 'dusk', lit: 0.7 }); lens(v, 1, () => {
        const u = p.up, sit = ramp(u, 0.12, 0.45), std = u > 0.6; X.couch(212, 244, 120, 'day', '#8f5f7a');
        person('peter', 84, 246, { breath: br(now) }); person('john', 56, 250, { breath: br(now, 1) }); person('james', 28, 254, { breath: br(now, 2) });
        person('jairuswife', 130, 248, { nod: 0.2 - 0.15 * u, lean: 0.12, h1: p.eat > 0.3 ? [34, -50 + Math.sin(now * 13) * 1.2] : [14, -66], h2: p.eat > 0.3 ? [28, -46] : [16, -62], ...rim(0.4) }); if (p.eat > 0.3) loaf(166, 201 + Math.sin(now * 13) * 1.2, 0.8);
        jesus(318, 250, now, { lean: -0.2 * p.hand * (1 - u * 0.6), to: std ? [264, 210] : [248, 212], grip: p.hand });
        const ch = { k: 0.74, face: -1, ...rim(0.7) }; if (u < 0.12) X.lying('girl', 210, 222, { k: 0.8, flip: 0 }); else if (!std) person('girl', 224, 246, { ...ch, face: 1, sit: 1, seat: 30, lean: lerp(-0.7, 0, sit), h1: [30, -48] }); else { person('girl', 232, 256, p.eat > 0.3 ? { ...ch, h1: [13, -76 + Math.max(0, Math.sin(now * 3)) * 4], h2: [15, -74], nod: 0.1 } : { ...ch, face: 1, h1: [36, -58] }); if (p.eat > 0.3) loaf(221, 203 - Math.max(0, Math.sin(now * 3)) * 3, 0.5, 0); }
        person('jairus', 386, 252, { face: -1, nod: p.eat * 0.12, lean: 0.1, h1: u > 0.4 ? [18, -80] : [14, -60], h2: u > 0.4 ? [8, -80] : [12, -58] });
      });
    },
    /** 两个亮着的窗口 */
    night({ now, p }) {
      const v = cam(p, now); X.town(v, now, { time: 'night', lit: 0.12 }); lens(v, 1, () => {
        box(-1600, 236, 3600, 900, '#4a4770'); const wall = (x, w, c) => { box(x, 66, w, 176, c); box(x - 6, 58, w + 12, 13, '#6b6488', 2); for (let n = 0; n < 24; n++) box(x + 6 + RN[n + 9] * (w - 40), 78 + RN[n + 50] * 148, 24, 11, 'rgba(24,20,54,.18)', 3); }; wall(8, 176, '#5a5478'); wall(226, 190, '#524d72');
        const win = (x, y, w, h) => { box(x - 6, y - 6, w + 12, h + 12, '#3b3558', 2); box(x, y, w, h, '#ffcf86'); glow(x + w / 2, y + h / 2, 120, 0.5); };
        win(44, 112, 98, 78); g.save(); g.beginPath(); g.rect(44, 112, 98, 78); g.clip(); person('jairuswife', 66, 246, { k: 0.94, nod: 0.15 }); person('girl', 96, 234, { k: 0.78, face: -1, h1: [13, -74 + Math.max(0, Math.sin(now * 3)) * 3], h2: [15, -72] }); loaf(85, 178 - Math.max(0, Math.sin(now * 3)) * 2.4, 0.6); person('jairus', 126, 252, { k: 0.98, face: -1, nod: 0.2 }); g.restore(); box(38, 190, 110, 7, '#7d7698', 1);
        win(346, 118, 48, 50); limb([[346 + 24, 118], [346 + 24, 168]], '#3b3558', 3); limb([[240, 128], [336, 124]], '#cfc6dc', 1.6); const w = Math.sin(now * 1.4) * 4; poly([[262, 127], [314, 125], [312 + w, 176], [264 + w, 180]], '#e3d6e0'); limb([[264 + w, 174], [312 + w, 171]], '#a77f95', 2.4); person('bleeder', 330, 250, { face: -1, h1: [22, -116], h2: [16, -96], nod: -0.12, rim: 0.7, rimC: '255,206,134' }); X.basin(282, 252, 0.8, now);
      });
    },
    twelve({ now, p }) {
      const v = cam(p, now); X.town(v, now, { time: 'dawn', open: 1 }); lens(v, 1, () => { const W = ['andrew', 'james', 'philipg', 'thomas', 'judas', 'peter', 'john', 'levi', 'bartholomew', 'simonz', 'thaddaeus', 'jamesalph']; const PX = [22, 54, 86, 118, 150, 176, 268, 300, 332, 364, 396, 426]; W.forEach((w, i) => { const left = i < 6, u = ramp(p.u, i * 0.03, 0.6 + i * 0.03), x = lerp(PX[i] + (left ? -130 : 130), PX[i], u); person(w, x, (i % 2 ? 260 : 244), { face: left ? 1 : -1, step: u < 0.98 ? now * 5 + i : null, breath: br(now, i), ...rim(0.3) }); }); jesus(222, 252, now, { bright: 1.15 }); });
    },
  });
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
