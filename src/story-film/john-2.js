// 《约翰福音》第 2 章，「讲成故事」的写法：迦拿的婚宴（跟着舀水的仆役看），圣殿的院子（跟着门徒安得烈看）。
// 耶稣只画成一团光。婚宴的院子、缸口、打水的井、编绳子、墙、夜里的城画在这里，其余用 gospel-stage。镜头：p 里的 cx、cy、z。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { bibleStage } from './bible-stage.js';
import { RN } from './people.js';
import { GOSPEL_FOLK, LIGHT, HILL, TOMB, gospelStage } from './gospel-stage.js';

const START = {
  feast: { cx: 210, cy: 120, z: 0.72, sx: 92, mx: 196, ms: 1, jx: 232, jh: 74, br: 0.9, full: 0 },
  mouth: { cx: 200, cy: 130, z: 1, ly: 0 },
  haul: { cx: 120, cy: 130, z: 0.8 },
  down: { cx: 260, cy: 130, z: 0.85, x: 0 },
  roadup: { cx: 160, cy: 130, z: 0.8, x: 0 },
  court: { cx: 150, cy: 130, z: 1, tip: 0, jx: 10, ax: -36, men: 0 },
  braid: { cx: 200, cy: 130, z: 1, br: 0.15 },
  spin: { cx: 200, cy: 140, z: 0.9, fall: 0 },
  wall: { cx: 200, cy: 190, z: 1.1 },
  late1: { cx: 150, cy: 130, z: 0.9, open: 1, x: 0 },
  street: { cx: 120, cy: 130, z: 0.8, nod: 0 },
  late: { cx: 160, cy: 110, z: 0.75, off: 0, up: 0 },
};
/** 同 people.js 的 chain，但离开再回到同一个布景时，人留在上次的地方（给这一回另起一个名字「布景~次数」） */
const weave = (rows) => { const last = {}, seen = {}; let prev, id; return rows.map(([at, set, dur, q]) => { if (set !== prev) { seen[set] = (seen[set] ?? 0) + 1; id = seen[set] > 1 ? `${set}~${seen[set]}` : set; if (last[set]) START[id] = Object.fromEntries(Object.keys(START[set]).map((k) => [k, last[set][k]])); } prev = set; last[set] = { ...(last[set] ?? START[set]), ...q }; return { at, set: id, dur, p: last[set] }; }); };
export const BEATS = weave([
  ['满院子的人都在唱歌', 'feast', 7, { cx: 190, cy: 136, z: 0.95, sv: 'stir' }],
  ['这里是加利利的迦拿', 'feast', 7, { cx: 300, cy: 150, z: 1.2 }],
  ['他把长勺伸下去', 'mouth', 6, { ly: 1, z: 1.12, cy: 140, kind: 'wine' }],
  ['新郎坐在花环底下', 'feast', 7, { cx: 442, cy: 150, z: 1.75, sv: 'empty' }],
  ['一转头，看见了那把空勺子', 'feast', 7, { cx: 178, cy: 172, z: 1.75, mf: -1 }],
  ['她没有去找新郎', 'feast', 7, { cx: 224, cy: 184, z: 2.6, mx: 204, mf: 1, ml: 1 }],
  ['我的时候还没有到', 'feast', 6, { cx: 244, cy: 176, z: 2, mt: 1 }],
  ['仆役站在三步外', 'feast', 7, { cx: 118, cy: 168, z: 2.3, ml: 0, mt: 0 }],
  ['她转过身，走到几个仆役跟前', 'feast', 7, { cx: 118, cy: 160, z: 1.5, mx: 140, ms: 0, mf: -1, walkm: 1, more: 1 }],
  ['你们就做什么', 'feast', 6, { cx: 126, cy: 160, z: 2.2, walkm: 0, mtalk: 1 }],
  ['说完，她就回席上坐下了', 'feast', 7, { cx: 150, cy: 148, z: 1.15, mx: 196, ms: 1, mf: 1, walkm: 1, mtalk: 0 }],
  ['门边摆着六口石缸', 'feast', 7, { cx: -14, cy: 184, z: 1.75, walkm: 0 }],
  ['「把缸装满水。」', 'feast', 6, { cx: 60, cy: 160, z: 1.35, jx: 112, jh: 104, sx: 62, sv: 'listen', sf: 1, more: 1 }],
  ['仆役把这句话咽了下去', 'haul', 7, { cx: 190, cy: 136, z: 0.95 }],
  ['绳子勒进手心', 'haul', 6, { cx: 278, cy: 172, z: 2.7 }],
  ['第一口满了，第二口也满了', 'feast', 8, { cx: -10, cy: 178, z: 1.6, sx: -4, sf: -1, sv: 'pour', full: 0.8 }],
  ['水面和缸沿一样平', 'mouth', 7, { ly: 0, kind: 'stone', cx: 200, cy: 146, z: 1.25 }],
  ['「现在舀出来，」', 'feast', 6, { cx: 60, cy: 166, z: 1.6, sx: 52, sf: 1, sv: 'listen', full: 1, jto: 1 }],
  ['他握着勺子没有动', 'mouth', 6, { ly: 0.42, cx: 208, cy: 118, z: 1.45, kind: 'stone', still: 1 }],
  ['他弯下腰，舀了', 'feast', 6, { cx: 34, cy: 184, z: 2.3, sx: 52, sf: -1, sv: 'dip', jto: 0 }],
  ['不过二十步', 'feast', 9, { cx: 210, cy: 164, z: 1.5, sx: 344, sf: 1, sv: 'carry', trek: 1, jx: 76, more: 0 }],
  ['管宴席的人接过去', 'feast', 6, { cx: 382, cy: 166, z: 2.1, sv: 'wait', trek: 0, ma: 'drink' }],
  ['仆役等着挨骂', 'feast', 5, { cx: 342, cy: 162, z: 2.9, sv: 'dread' }],
  ['这一口喝得很慢', 'feast', 7, { cx: 400, cy: 156, z: 1.45, ma: 'call' }],
  ['他拍着新郎的肩膀说', 'feast', 8, { cx: 420, cy: 164, z: 2.3, ma: 'pat' }],
  ['新郎看看杯子', 'feast', 6, { cx: 432, cy: 176, z: 3, ma: 'pat', gc: 1 }],
  ['他的袖子还在滴水', 'feast', 7, { cx: 350, cy: 182, z: 2.9, sv: 'sleeve' }],
  ['举到灯下，是红的', 'mouth', 7, { ly: 0.1, kind: 'red', cx: 200, cy: 116, z: 1.2, still: 0 }],
  ['蹲在缸边看', 'feast', 7, { cx: 22, cy: 186, z: 2, sx: 64, sf: -1, sv: 'show', aj: 1, gc: 0, ma: 'laugh' }],
  ['没有打雷，也没有宣布', 'feast', 7, { cx: 260, cy: 134, z: 0.86 }],
  ['这是耶稣行的头一件神迹', 'feast', 8, { cx: 54, cy: 162, z: 1.4, br: 1.2, dj: 1, jx: 104 }],
  ['往低处走，到湖边的迦百农', 'down', 8, { x: 1, cx: 170, cy: 142, z: 1 }],
  ['去耶路撒冷的路上全是人', 'roadup', 8, { x: 1, cx: 190, cy: 150, z: 1.15 }],
  ['远远就看得见圣殿', 'roadup', 7, { x: 1.7, cx: 270, cy: 158, z: 1.9 }],
  ['先听见的却是牛叫', 'court', 6, { cx: 236, cy: 176, z: 2.3, low: 1 }],
  ['一笼一笼的鸽子', 'court', 8, { cx: 180, cy: 142, z: 0.92, low: 0 }],
  ['柱子旁边有个老妇人', 'court', 8, { cx: -84, cy: 164, z: 1.9, push: 1 }],
  ['一根一根编在一起', 'braid', 7, { br: 0.6, cy: 146, z: 1.2 }],
  ['看着那条绳子越编越长', 'court', 7, { cx: -20, cy: 166, z: 2, push: 0, cord: 1 }],
  ['鞭子一响', 'court', 8, { cx: 236, cy: 146, z: 1.02, cord: 2, run: 1, jx: 40, rf: 1 }],
  ['他掀翻了一张桌子，又一张', 'court', 7, { cx: 90, cy: 176, z: 1.65, run: 2, cord: 0, tip: 1, jx: 14 }],
  ['他对卖鸽子的人说', 'court', 8, { cx: 146, cy: 158, z: 1.8, jx: 96, dovef: 1 }],
  ['有一枚钱还在石板上转', 'spin', 7, { fall: 1, z: 1.25, cy: 160 }],
  ['安得烈想起经上有一句话', 'court', 7, { cx: -20, cy: 164, z: 2.4, dovef: 2, near: 1 }],
  ['几个人围了上来', 'court', 7, { cx: 110, cy: 154, z: 1.35, men: 1, near: 0 }],
  ['「你们拆毁这殿，」', 'court', 7, { cx: 122, cy: 172, z: 2.1 }],
  ['大家都抬起头来看', 'wall', 9, { cx: 210, cy: -96, z: 0.85 }],
  ['这殿造了四十六年', 'wall', 7, { cx: 268, cy: -84, z: 1.8 }],
  ['有人笑出了声', 'wall', 7, { cx: 150, cy: 168, z: 1.7 }],
  ['要到「他从死里复活以后」', 'late1', 8, { cx: 200, cy: 152, z: 1.25, x: 1 }],
  ['那几天，城里到处有人在讲他', 'street', 8, { cx: 130, cy: 146, z: 1.05 }],
  ['安得烈很高兴', 'street', 6, { cx: 74, cy: 168, z: 2 }],
  ['谁是怎样的人', 'street', 7, { cx: 142, cy: 178, z: 2.2 }],
  ['脸上有点发热', 'street', 6, { cx: 76, cy: 164, z: 2.9, nod: 0.6 }],
  ['夜深了，城里的灯', 'late', 10, { off: 1, cx: 214, cy: 132, z: 2.1, up: 1 }],
]);

const base = (K) => {
  const { g } = K, L = (from, cloth, shade, more) => ({ ...GOSPEL_FOLK[from], top: cloth, cloth, shade, ...more });
  const S = bibleStage(K, { ...GOSPEL_FOLK, pourer: L('hired', '#d98a48', '#b06a30', { hair: '#241a1a', sash: '#3f6f8f', gown: 0, edge: '#f4dca0', beard: undefined }), groom: L('hired', '#f3ead6', '#cfc3a4', { hair: '#241a1a', sash: '#c2413c', gown: 1, edge: '#f4cf7d', beard: '#241a1a', garland: 1 }), bride: L('motherlaw', '#c2413c', '#96302d', { wrap: '#f0b0a0', band: '#f4cf7d', sash: '#f0c46a', edge: '#f4cf7d' }), master: L('magus1', '#4f6f5a', '#3a5544', { turban: '#e9c27a', hair: '#8a8078', beard: '#8a8078', sash: '#f0b451' }), oldw: L('motherlaw', '#9a7f6a', '#786150', { wrap: '#d9c9b4', band: '#786150' }), drover: L('shepherd', '#a56a40', '#80502e', {}) });
  const X = gospelStage(S, K), { A, tone, mix } = X, { poly, limb, box, oval, glow, fade, put, lens, person, cam, wash, sky, jar, sheep, donkey, well, oil, palm, flat } = S;
  const fr = (x) => ((x % 1) + 1) % 1, stepOf = (x, on) => (on ? x * 0.15 : null);
  const DK = (c) => mix(c, '#2a1c48', 0.2);
  const ox = (x, y, k, now, { face = 1, go = 0, c = '#a8683c', d = '#86502c', low = 0 } = {}) => put(x, y, k, () => { [[-22, d, 0], [17, d, 2], [-16, c, 1.6], [23, c, 3.6]].forEach(([u, q, o]) => { const w = go ? Math.sin(now * 9 + o) * 9 : 0; limb([[u, -28], [u + w * 0.4, -14], [u + w, -2]], q, 7); limb([[u + w, -1], [u + w + 3, -1]], '#3a2a26', 5); }); limb([[-32, -46], [-39, -30], [-37, -18 + Math.sin(now * 2) * 2]], d, 3); oval(-37, -15, 3, 5, '#3a2a26'); oval(-2, -40, 34, 16.5, c); poly([[16, -54], [38, -56], [42, -36], [22, -28]], c); const h = -50 + low * (4 + Math.sin(now * 5) * 1.5); poly([[34, h - 9], [48, h - 7], [58, h + 9], [51, h + 14], [36, h + 6]], c); oval(54, h + 11, 5.6, 4.6, '#d9b090'); if (low) oval(53, h + 15.5, 3.4, 2.4, '#5a2a26'); limb([[37, h - 8], [33, h - 18], [40, h - 24]], '#f0e2c4', 3.4); limb([[45, h - 8], [47, h - 19], [55, h - 22]], '#f0e2c4', 3.4); poly([[36, h - 6], [26, h - 5], [30, h + 1]], d); oval(47, h - 1, 1.5, 1.5, '#2a1c1a'); }, 0, face);
  const bucket = (x, y, k = 1, tilt = 0) => put(x, y, k, () => { limb([[-9, -16], [0, -27], [9, -16]], '#5a3d2c', 1.8); poly([[-10, -17], [10, -17], [7.5, 0], [-7.5, 0]], '#8a6040'); limb([[-10, -17], [10, -17]], '#c49a6a', 2.4); limb([[-8.6, -8], [8.6, -8]], '#5a3d2c', 1.8); }, tilt);
  /** 石缸：底在 (x, y)，约 46 高；wet 0–1 水满到缸沿 */
  const urn = (x, y, k, wet, now, red = 0) => put(x, y, k, () => { const c = DK('#cfc4b2'), d = DK('#a2968a'); g.beginPath(); g.moveTo(-15, -44); g.quadraticCurveTo(-23, -24, -13, -2); g.lineTo(13, -2); g.quadraticCurveTo(23, -24, 15, -44); g.closePath(); g.fillStyle = c; g.fill(); g.beginPath(); g.moveTo(4, -44); g.quadraticCurveTo(12, -24, 3, -2); g.lineTo(13, -2); g.quadraticCurveTo(23, -24, 15, -44); g.closePath(); g.fillStyle = d; g.fill(); box(-15, -4, 30, 4, d, 1); for (const v of [-34, -29]) limb([[-18, v], [18, v]], 'rgba(90,74,80,.4)', 1.4); oval(0, -44, 17, 5, DK('#e6dcca')); oval(0, -44, 13.4, 3.6, '#352c38'); if (wet > 0.05) { oval(0, -44, 13.4 * cl(wet * 1.3), 3.6 * cl(wet * 1.3), red ? '#9a2a40' : '#4f86a0'); limb([[-6 + Math.sin(now * 1.4 + x) * 2, -44], [3 + Math.sin(now * 1.4 + x) * 2, -44]], 'rgba(255,222,150,.95)', 1.4); } });
  const cup = (x, y, k = 1) => X.cup(x, y, k, 1);
  const ladle = (x, y, l, red = 0, rot = 0) => put(x, y, 1, () => { limb([[0, 0], [0, l]], '#8a6040', 2.6); g.beginPath(); g.arc(3, l, 6, 0, Math.PI); g.closePath(); g.fillStyle = '#a5764a'; g.fill(); if (red) oval(3, l, 5.4, 1.6, '#a8243a'); }, rot);

  const JX = [[-78, 236], [-36, 236], [8, 236], [-60, 250], [-16, 250], [30, 250]];
  // ── 婚宴的院子 ──
  function feast({ s, now, p, B }) {
    const q = B.p, v = cam(p, now); let sx = p.sx; if (q.trek) { sx = lerp(56, 344, cl(s / 7.6)); v.cx = lerp(110, 330, cl(s / 7.6)); }
    sky('dusk', v, now, { sun: null, hills: null });
    lens(v, 0.45, () => { box(-1600, 170, 3600, 600, DK('#8f6a5c')); for (let n = -13; n < 18; n++) A.block(n * 66, 178, 58, 40 + RN[n + 20] * 34, { time: 'dusk', lit: n % 3 ? 0.9 : 0.2, seed: n + 20 }); for (const x of [-180, 60, 330, 540]) palm(x, 176, 0.9, now); });
    lens(v, 0.92, () => {
      box(-1600, 92, 3600, 160, DK('#d0a47a')); box(-1600, 82, 3600, 13, DK('#e8c79a'), 1); box(-1600, 196, 3600, 40, DK('#a8764f')); for (let n = 0; n < 34; n++) box(-700 + n * 48, 104 + RN[n + 8] * 80, 17, 2.4, 'rgba(110,60,50,.18)', 1);
      box(-184, 112, 74, 130, DK('#7a5038')); g.beginPath(); g.moveTo(-174, 240); g.lineTo(-174, 146); g.arc(-147, 146, 27, Math.PI, 0); g.lineTo(-120, 240); g.closePath(); g.fillStyle = '#4a3a66'; g.fill(); box(-174, 210, 54, 30, '#6a5068');
      for (const x of [196, 640, -330]) { box(x - 20, 124, 40, 46, DK('#8a5a40'), 2); box(x - 15, 129, 30, 36, '#ffc878'); limb([[x, 129], [x, 165]], DK('#8a5a40'), 2.4); glow(x, 146, 60, 0.4); }
    });
    lens(v, 0.96, () => { for (let n = -4; n < 8; n++) { const a = n * 130 - 30, y = 52; limb(Array.from({ length: 9 }, (_, i) => [a + i * 16.25, y + Math.sin((i / 8) * Math.PI) * 26]), '#4a3a4a', 1.6); for (let i = 1; i < 8; i++) { const lx = a + i * 16.25, ly = y + Math.sin((i / 8) * Math.PI) * 26; if (i % 3 === 1) { limb([[lx, ly], [lx, ly + 7]], '#4a3a4a', 1); oval(lx, ly + 11, 4, 5, '#ffdf98'); if (n > -3 && n < 6 && i === 4) glow(lx, ly + 11, 70, 0.5); } else for (const w of [-3, 3]) oval(lx + w, ly + 3, 4, 2.6, i % 2 ? '#c2413c' : '#6f9a5a', 0.5); } } });
    lens(v, 0.9, () => { // 远处跳舞的人
      const D = ['woman2', 'bearer3', 'woman', 'bearer2', 'jairuswife', 'bearer1']; D.forEach((w, i) => { const t = now * 2.6 + i * 1.1, x = 60 + i * 44 + Math.sin(now * 0.7) * 16; person(w, x, 232 - Math.abs(Math.sin(t)) * 5, { k: 0.72, face: i % 2 ? -1 : 1, step: t, h1: [22, -92 + Math.sin(t) * 7], h2: [-22, -90 - Math.sin(t) * 7] }); }); A.crowd(330, 640, 230, 12, now, { k: 1.7, time: 'dusk', seed: 8, spread: 4, arms: 0.35 }); });
    lens(v, 1, () => {
      box(-1600, 238, 3600, 900, DK('#b98f68')); limb([[-1600, 238], [1900, 238]], DK('#dcb488'), 2); for (let n = 0; n < 50; n++) oval(-600 + RN[n] * 1600, 246 + RN[n + 60] * 60, 9 + RN[n + 90] * 14, 2.2, DK(n % 2 ? '#a57c58' : '#c9a078'));
      // 新人的花环
      const gx = 456; for (const f of [-62, 62]) limb([[gx + f, 244], [gx + f, 128]], DK('#7d5a3e'), 5); for (let i = 0; i <= 26; i++) { const t = Math.PI * (i / 26), x = gx - Math.cos(t) * 62, y = 130 - Math.sin(t) * 34; oval(x, y, 7, 4.6, i % 2 ? '#5f8f55' : '#7aa566', t); if (i % 3 === 0) oval(x, y + 2, 4.6, 4.6, i % 2 ? '#f3e6d0' : '#d9503f'); } glow(gx, 160, 90, 0.35);
      JX.slice(0, 3).forEach(([x, y], n) => urn(x, y, 1, cl(p.full * 6 - n), now, q.aj));
      // 坐席
      box(168, 220, 176, 7, DK('#7d5a3e'), 2);
      X.jesus(p.jx, p.jh < 90 ? 238 : 246, now, { h: p.jh, bright: p.br, lean: q.mt ? -0.25 : q.jto ? -0.3 : 0, to: q.jto ? [64, 200] : null });
      const mw = q.walkm && s < 3, sit = p.ms;
      person('mary', p.mx, 240 + (1 - sit) * 4, { sit, seat: 20, face: q.mf ?? 1, lean: q.ml ? 0.3 : 0.02, nod: q.ml ? 0.15 : 0, step: stepOf(p.mx, mw), h1: q.ml ? [26, -56] : q.mtalk ? [26, -66 + Math.sin(now * 3) * 2] : undefined, rim: q.ml ? 0.5 : 0.2, rimC: LIGHT.rim, breath: Math.sin(now * 1.4) * 0.5 });
      if (!q.aj && !q.dj) person('andrew', 280, 240, { sit: 1, seat: 20, face: -1, rim: 0.25, rimC: LIGHT.rim, h1: [22, -48] }); if (!q.dj) person('peter', 316, 240, { sit: 1, seat: 20, face: -1, nod: Math.sin(now * 2) * 0.06, h1: [20, -56 - Math.max(0, Math.sin(now)) * 12] });
      box(176, 226, 164, 7, DK('#a5764a'), 2); box(176, 233, 164, 10, DK('#7a4a3a')); for (const u of [180, 328]) box(u, 243, 6, 14, DK('#6b4a32')); for (const u of [206, 252, 300]) A.loaf(u, 227, 0.7); for (const u of [226, 274, 322]) cup(u, 227, 0.6);
      // 新人那一桌
      const ma = q.ma ?? 'laugh', pat = ma === 'pat';
      person('bride', 482, 240, { sit: 1, seat: 24, face: -1, nod: 0.1 }); person('groom', 444, 240, { sit: 1, seat: 24, face: pat || ma === 'call' ? -1 : 1, nod: q.gc ? 0.25 : pat ? 0.02 : -0.05 + Math.sin(now * 4) * 0.05, h1: q.gc ? [22, -52] : undefined, lean: ma === 'laugh' ? -0.06 : 0 }); if (q.gc) cup(422, 194, 0.85);
      const mh = ma === 'drink' ? [15, -92 + (1 - ramp(s, 0.8, 1.8)) * 26] : ma === 'call' ? (s < 2.6 ? [15, -92] : [20, -64]) : pat ? [24, -54] : [18, -60];
      person('master', 396, 243, { face: pat || (ma === 'call' && s > 2.6) ? 1 : -1, sit: 0, lean: pat ? 0.12 : 0, nod: ma === 'drink' || (ma === 'call' && s < 2.6) ? -0.22 : 0, h1: pat ? [36, -62 + Math.abs(Math.sin(now * 4)) * 4] : mh, h2: ma === 'call' && s > 2.6 ? [30, -104 + Math.sin(now * 7) * 4] : pat ? [22, -52] : undefined });
      const mf = pat || (ma === 'call' && s > 2.6) ? 1 : -1; if (ma !== 'laugh' && !q.gc) { const c = pat ? [22, -52] : mh; put(396 + mf * (c[0] + 3), 243 + c[1] + 7, 0.75, () => X.cup(0, 0, 1, 1), ma === 'drink' || (ma === 'call' && s < 2.6) ? mf * -0.7 : 0); }
      box(412, 226, 100, 7, DK('#a5764a'), 2); box(412, 233, 100, 11, DK('#8c2f3a')); limb([[414, 241], [510, 241]], '#f0c46a', 1.6); for (const u of [430, 498]) A.loaf(u, 227, 0.7); cup(464, 227, 0.7);
      // 酒瓮
      box(112, 230, 34, 14, DK('#6b4a32'), 2); jar(129, 238, 1.5, DK('#b8683c'));
      // 仆役
      const sv = q.sv, f = q.sf ?? 1, y = 246; if (q.more) { person('hired', sx - (sv === 'pour' ? -58 : 30), 243, { face: sv === 'pour' ? -1 : 1, h1: sv === 'pour' ? [22, -40] : undefined }); if (sv !== 'pour') person('hired2', sx - 58, 240, { face: 1 }); }
      if (sv === 'pour') { const cyc = fr(now * 0.28), tip = ramp(cyc, 0.15, 0.4) * (1 - ramp(cyc, 0.78, 0.95)), hx = -34, hy = -72; person('pourer', sx, y, { face: -1, lean: 0.24, h1: [28, -64], h2: [20, -56], nod: 0.2 }); bucket(sx + hx, y + hy + 14, 1, -1.7 * tip); if (tip > 0.5) { limb([[sx - 48, y - 62], [sx - 54, y - 50], [sx - 56, 208]], '#a9d3de', 5); for (let n = 0; n < 5; n++) oval(sx - 56 + (RN[n] - 0.5) * 22, 204 - fr(now * 2 + n * 0.2) * 12, 1.7, 1.7, '#d6eef2'); } } else {
        const st = q.trek ? stepOf(sx, s < 7.6) : stepOf(sx, Math.abs(sx - q.sx) > 1.5 && s < 3), O = { stir: { lean: 0.22, h1: [26, -66 + Math.sin(now * 2) * 5], nod: 0.25 }, empty: { h1: [24, -62], nod: 0.2 }, listen: { h1: undefined, nod: -0.02 }, dip: { lean: 0.55, h1: [30, -56], nod: 0.3 }, carry: { h1: [21, -62], h2: [19, -60], nod: 0.02 }, wait: { h1: [8, -46], h2: [10, -46], nod: 0.1 }, dread: { h1: [7, -46], h2: [10, -45], nod: 0.34, lean: 0.06 }, sleeve: { h1: [23, -56], h2: [16, -40], nod: 0.36 }, show: { h1: [24, -74], lean: 0.1, nod: 0.1 } }[sv] ?? {};
        person('pourer', sx, y, { face: f, step: st, rim: p.jx < sx + 80 && p.jh > 90 ? 0.4 : 0, rimC: LIGHT.rim, breath: Math.sin(now * (sv === 'dread' ? 4 : 1.6)) * 0.7, ...O });
        if (sv === 'stir') ladle(sx + 26, y - 68 + Math.sin(now * 2) * 5, 20); if (sv === 'empty') ladle(sx + 24, y - 64, 24, 0, -0.5); if (sv === 'dip') { ladle(sx - 31, y - 58, 20); } if (sv === 'show') ladle(sx - 24, y - 76, 24, 1, 0.5); if (sv === 'carry') cup(sx + 23, y - 55, 0.85); if (sv === 'stir') { box(112, 230, 34, 14, DK('#6b4a32'), 2); jar(129, 238, 1.5, DK('#b8683c')); }
        if (sv === 'sleeve') for (let n = 0; n < 4; n++) { const u = fr(now * 0.5 + n * 0.25), dx = sx + f * (n % 2 ? 13 : 20); oval(dx, y - (n % 2 ? 40 : 50) + u * u * 44, 1.4, 2.3, `rgba(150,206,224,${1 - u * 0.6})`); }
      }
      if (q.aj) { person('andrew', q.dj ? -4 : 12, 247, { face: 1, sit: 0.75, seat: 26, lean: 0.35, nod: 0.1, h1: [26, -30], rim: 0.4, rimC: LIGHT.rim }); }
      if (q.dj) { person('peter', 146, 248, { face: -1, sit: 0.8, seat: 24, lean: 0.25, nod: 0.12, rim: 0.7, rimC: LIGHT.rim }); person('philipg', 176, 246, { face: -1, nod: 0.12, rim: 0.4, rimC: LIGHT.rim }); }
      JX.slice(3).forEach(([x, yy], n) => urn(x, yy, 1.04, cl(p.full * 6 - 3 - n), now, q.aj));
      if (sv === 'dip') limb([[sx - 31, 206], [sx - 34, 210]], '#8a6040', 2);
    });
  }
  // ── 往缸里看 ──
  function mouth({ now, p, B }) {
    const v = cam(p, now), k = B.p.kind, stone = k !== 'wine'; wash(['#2a1c38', '#5a3448', '#8a5444'], -100, 260);
    lens(v, 0.5, () => { for (let n = 0; n < 6; n++) { const x = -60 + n * 104, y = 8 + (n % 2) * 26; glow(x, y, 80, 0.7); oval(x, y, 7, 9, '#ffe2a0'); } });
    lens(v, 1, () => {
      const c = stone ? '#b9ad9c' : '#b8683c', d = stone ? '#8f8478' : '#8f4a2a', e = stone ? '#e6dccb' : '#d98a58';
      g.beginPath(); g.moveTo(66, 156); g.bezierCurveTo(-10, 230, 0, 330, 60, 520); g.lineTo(340, 520); g.bezierCurveTo(400, 330, 410, 230, 334, 156); g.closePath(); g.fillStyle = c; g.fill(); g.beginPath(); g.moveTo(262, 190); g.bezierCurveTo(330, 250, 330, 360, 270, 520); g.lineTo(340, 520); g.bezierCurveTo(400, 330, 410, 230, 334, 156); g.closePath(); g.fillStyle = d; g.fill();
      oval(200, 156, 138, 58, e); oval(200, 158, 116, 46, '#1f1420'); g.save(); g.beginPath(); g.ellipse(200, 158, 116, 46, 0, 0, 6.2832); g.clip();
      if (k === 'wine') { oval(200, 172, 104, 42, '#33202a'); oval(200, 186, 74, 25, '#452430'); oval(196, 190, 46 + Math.sin(now) * 2, 11, '#7a1f30'); limb([[176, 188], [198, 187]], 'rgba(255,200,150,.5)', 2); } else { const w = k === 'red' ? ['#6d1a2c', '#8f263a'] : ['#2f5a74', '#3f7690']; box(60, 90, 280, 130, w[0]); oval(190, 152, 96, 32, w[1]); for (let n = 0; n < 5; n++) { const x = 122 + n * 38; for (let m = 0; m < 4; m++) { const r = Math.sin(now * 1.6 + m * 1.3 + n) * 3.4; limb([[x - 7 + r + m, 136 + m * 9 + (n % 2) * 5], [x + 7 + r - m, 136 + m * 9 + (n % 2) * 5]], `rgba(255,218,140,${0.85 - m * 0.17})`, 3); } } if (p.ly > 0.3 || k === 'red') for (let n = 0; n < 3; n++) { const t = fr(now * 0.4 + n / 3); g.beginPath(); g.ellipse(216, 170, 8 + t * 60, 3 + t * 22, 0, 0, 6.2832); g.strokeStyle = `rgba(255,236,220,${0.45 * (1 - t)})`; g.lineWidth = 1.6; g.stroke(); } }
      g.restore();
      // 勺子和拿勺子的手
      const deep = k === 'wine' ? cl(p.ly * 1.3 - 0.3) : 0, bx = 204 + (k === 'wine' ? Math.sin(now * 2.6) * 22 * deep : 10), by = lerp(66, k === 'wine' ? 186 : 150, p.ly) + (B.p.still ? Math.sin(now * 9) * 0.7 : Math.sin(now * 1.7) * 2), hx = bx + 46, hy = by - 104;
      if (k !== 'stone' || p.ly > 0.02) { g.save(); g.beginPath(); g.rect(-900, -900, 2600, 1058); g.ellipse(200, 158, 116, 46, 0, 0, 6.2832); g.clip();
        limb([[hx + 8, hy - 18], [bx + 12, by - 4]], '#7a5236', 8); g.beginPath(); g.moveTo(bx - 28, by - 4); g.quadraticCurveTo(bx - 24, by + 22, bx, by + 22); g.quadraticCurveTo(bx + 24, by + 22, bx + 28, by - 4); g.closePath(); g.fillStyle = '#9a6c44'; g.fill(); oval(bx, by - 4, 28, 8, '#c49a6a'); oval(bx, by - 4, 23, 5.6, k === 'red' ? '#b3243c' : '#5a3a28'); if (k === 'red') { limb([[bx - 12, by - 5], [bx + 2, by - 5]], 'rgba(255,220,180,.85)', 2); for (let n = 0; n < 4; n++) { const t = fr(now * 0.7 + n * 0.25); oval(bx - 16 + n * 9, by + 20 + t * t * 74, 2.2, 3.6, `rgba(190,40,64,${1 - t * 0.4})`); } } if (k === 'wine') oval(bx, by - 3, 12, 2.4, '#7a1f30');
        limb([[hx + 120, hy - 110], [hx + 52, hy - 40]], '#d98a48', 44); limb([[hx + 66, hy - 54], [hx + 48, hy - 36]], '#f4dca0', 45); limb([[hx + 40, hy - 28], [hx + 14, hy - 8]], '#94603d', 25); oval(hx + 6, hy - 6, 18, 15, '#94603d', 0.6); for (let n = 0; n < 4; n++) limb([[hx - 4 + n * 6, hy - 14 + n * 4], [hx - 6 + n * 5, hy + 1 + n * 3]], '#7f4f32', 7); g.restore(); }
    });
  }
  // ── 打水 ──
  function haul({ now, p }) {
    const v = cam(p, now); sky('dusk', v, now, { sun: null, hills: ['#5f3f5f', '#4a3354'], y: 190 });
    lens(v, 0.8, () => { box(-1600, 206, 3600, 900, DK('#8f7058')); box(-700, 90, 700, 130, DK('#c09670')); box(-700, 80, 710, 12, DK('#e0bb8e')); box(-76, 118, 60, 102, '#ffcf84'); glow(-46, 168, 130, 0.65); for (let n = 0; n < 4; n++) { const t = now * 2.6 + n * 1.3; A.little(-66 + n * 14, 220 - Math.abs(Math.sin(t)) * 4, 2, '#6a3f4a', { arm: 0.6 + 0.4 * Math.sin(t), face: n % 2 ? 1 : -1, skin: '#6a3f36' }); } for (const x of [-560, -430, -300, -180]) { box(x, 120, 26, 30, '#ffc878', 2); glow(x + 13, 135, 46, 0.35); } palm(140, 216, 1.1, now); palm(420, 214, 0.9, now); });
    lens(v, 1, () => {
      flat(234, DK('#a58263')); for (let n = 0; n < 40; n++) oval(-500 + RN[n] * 1400, 242 + RN[n + 60] * 60, 10, 2.2, DK(n % 2 ? '#8f6f54' : '#b99470')); poly([[-62, 234], [-20, 234], [90, 330], [-120, 330]], 'rgba(255,206,130,.2)');
      const cyc = fr(now * 0.24), up = ramp(cyc, 0.05, 0.75) * (1 - ramp(cyc, 0.9, 1)), by = lerp(212, 156, up), pull = Math.sin(now * 5) * 7;
      for (const x of [160, 240]) limb([[x, 246], [x, 88]], '#5f4230', 7); limb([[150, 90], [250, 90]], '#7d5a3e', 8); oval(200, 98, 9, 9, '#8a6040'); oval(200, 98, 3, 3, '#3a2a26'); limb([[194, 98], [194, by - 26]], '#d9c39a', 2.4); bucket(194, by, 1.1); limb([[207, 98], [262, 180 + pull]], '#d9c39a', 2.4); well(200, 250, 1.75);
      person('pourer', 296, 250, { face: -1, lean: -0.12 + pull * 0.012, h1: [34, -70 + pull], h2: [27, -60 - pull], nod: 0.08, breath: Math.sin(now * 4) }); limb([[263, 180 + pull], [272, 214], [282, 248]], '#d9c39a', 2.4);
      const w = fr(now * 0.09), wx = lerp(140, -60, w); person('hired', wx, 254, { face: -1, step: wx * -0.15, h1: [9, -40], h2: [-6, -40] }); bucket(wx - 10, 240, 0.95); bucket(wx + 8, 240, 0.95); const w2 = fr(now * 0.09 + 0.5), x2 = lerp(-60, 130, w2); person('hired2', x2, 262, { face: 1, step: x2 * 0.15, h1: [8, -42] }); bucket(x2 + 9, 246, 0.95);
      bucket(238, 262, 1.1); bucket(344, 256, 1.1);
    });
  }
  // ── 往低处走到湖边 ──
  function down({ now, p, s }) {
    const v = cam(p, now); X.hillside(v, now, { time: 'dawn', crowd: 0 }); lens(v, 1, () => { const go = s < 3.1, off = p.x * -170; [['peter', 330], ['jbrother', 366], ['mary', 398]].forEach(([w, x]) => { const u = x + off; person(w, u, HILL.y(u) + 6, { face: -1, step: stepOf(u, go), lean: 0.04 }); }); const j = 286 + off; X.jesus(j, HILL.y(j) + 6, now, { lean: go ? -0.2 : 0 }); const a = 250 + off; person('andrew', a, HILL.y(a) + 8, { face: go ? -1 : 1, step: stepOf(a, go), rim: 0.4, rimC: LIGHT.rim }); });
  }
  // ── 上耶路撒冷的路 ──
  function roadup({ now, p }) {
    const v = cam(p, now); X.road(v, now, { city: 1 }); lens(v, 0.5, () => A.holy(360, 156, 0.42)); lens(v, 0.8, () => A.crowd(-500, 700, 236, 46, now, { k: 1.4, seed: 5, spread: 6, face: 1 }));
    lens(v, 1, () => { const o = p.x * 90 + now * 5 % 6 * 0, t = now * 5; sheep(20 + o, 252, 1, now); person('drover', -10 + o, 254, { step: t, h1: [20, -54] }); donkey(290 + o, 252, 1.15, now, { go: 1, load: 1 }); person('woman2', 250 + o, 250, { step: t + 1 }); X.jesus(130 + o, 252, now, { lean: 0.15 }); person('peter', 90 + o, 252, { step: t + 2 }); person('andrew', 168 + o, 256, { step: t, h1: p.x > 1.2 ? [34, -88] : undefined, rim: 0.4, rimC: LIGHT.rim }); person('child', 212 + o, 256, { k: 0.6, step: t * 1.2 }); });
  }
  // ── 圣殿的院子 ──
  function court({ s, now, p, B }) {
    const q = B.p, v = cam(p, now), run = q.run ?? 0, R = (d) => (run === 2 ? 3000 : run === 1 ? Math.max(0, s - 0.8 - d) * 58 : 0), go = run === 1;
    X.court(v, now, { stalls: 1, tipped: p.tip, crowd: run === 2 ? 6 : 24 });
    lens(v, 1, () => {
      A.pillar(-128, 240, 260, 34, '#f1e6cc', 'day');
      // 换钱的、卖牲口的
      const out = run === 2; if (!out || q.tip) { }
      const flee = out ? ramp(s, 0.4, 3.4) * 0 + 900 : 0; if (!out) { person('taxman', 112, 244, { face: go && s > 1 ? 1 : -1, h1: go ? [16, -92] : [28, -48 + Math.sin(now * 3) * 2], h2: go ? [-10, -90] : undefined }); person('taxman2', 270 + R(1.2), 246, { face: 1, step: go && s > 1.9 ? now * 9 : null, h1: go ? [22, -84] : [28, -48] }); } else if (!q.dovef && !q.men) { person('taxman', 122 + ramp(s, 0.4, 3) * 128, 250, { face: 1, step: s < 3 ? now * 8 : null, h1: [22, -86], h2: [-12, -84] }); }
      if ((q.dovef ?? 0) < 2 && !q.men) person('hired2', 180, 248, { face: -1, lean: q.dovef ? 0.3 : 0, nod: q.dovef ? 0.2 : 0, h1: q.dovef ? [27, -36] : [22, -50], h2: q.dovef ? [20, -30] : undefined });
      if (q.push) person('oldw', -86, 247, { face: -1, nod: s < 3.4 ? 0.34 : 0.02, h1: [14, -60], h2: [13, -58], lean: s > 3 && s < 5 ? 0.1 : 0 }); else if (!go && run !== 2) person('oldw', -92, 247, { face: -1, nod: 0.3, h1: [14, -60], h2: [13, -58] }); else person('oldw', -98, 247, { face: 1, h1: [10, -48] });
      if (!out) { ox(226 + R(0), 244, 1.15, now, { go, low: q.low ?? 0 }); if (!q.push) ox(340 + R(0.2), 252, 1.05, now, { go, c: '#d9c3a0', d: '#b89f7c' }); for (let n = 0; n < 5; n++) sheep(20 - n * 22 + (n % 2) * 6 + (n > 1 ? 200 : 0) + R(0.4 + n * 0.12) * 1.1, 256 + (n % 3) * 3, 0.95, go ? now * 7 : now); person('drover', 300 + R(0.6), 256, { face: 1, step: go && s > 1.3 ? now * 9 : null, h1: [24, -66] }); }
      if (q.push) ox(lerp(-250, -10, cl(s / 6.5)), 254, 1.2, now, { go: s < 6.5 ? 0.6 : 0, c: '#8f5a38', d: '#6f4229' });
      // 光、绳子
      const jx = p.jx; if (!q.push && !q.low) { const hand = [jx + (q.cord === 2 ? 34 : 24), q.cord === 2 ? 150 : 190]; X.jesus(jx, 246, now, { bright: 1.05 + (q.cord === 2 ? 0.25 : 0), lean: q.cord ? 0.12 : q.dovef === 1 ? 0.2 : 0, to: q.cord ? hand : q.dovef === 1 ? [128, 206] : null });
        if (q.cord === 1) { limb(Array.from({ length: 12 }, (_, i) => [hand[0] + Math.sin(now * 1.4 + i * 0.4) * i * 0.35, hand[1] + i * 4.4]), '#c9a468', 4); limb(Array.from({ length: 12 }, (_, i) => [hand[0] + Math.sin(now * 1.4 + i * 0.4) * i * 0.35, hand[1] + i * 4.4]), '#8f7040', 1.2); }
        if (q.cord === 2) { const t = fr(now * 0.55), a = lerp(-2.4, 0.5, ramp(t, 0.35, 0.6)); limb(Array.from({ length: 16 }, (_, i) => { const u = i / 15, b = a + Math.sin(t * 6.28 - u * 3) * 0.7 * u; return [hand[0] + Math.cos(b) * u * 92, hand[1] + Math.sin(b) * u * 62]; }), '#c9a468', 3.4); } }
      const nr = q.near; if (!q.push && !q.low) { person('andrew', p.ax, 249, { face: 1, nod: nr ? 0.2 : 0, h1: nr ? [12, -62] : q.cord ? [13, -56] : undefined, lean: q.cord === 2 ? -0.1 : 0, rim: 0.45, rimC: LIGHT.rim, breath: Math.sin(now * (nr || q.cord ? 3.4 : 1.4)) }); if (!q.push) person('peter', p.ax - 40, 246, { face: 1 }); }
      if (q.men) { const m = (1 - p.men) * 170; person('elder', 224 + m, 246, { face: -1, step: stepOf(m, s < 3 && m > 2) }); person('scribe', 176 + m, 249, { face: -1, step: stepOf(m, s < 3 && m > 2), h1: [30, -70 + Math.sin(now * 3) * 4], lean: 0.05 }); person('pharisee', 252 + m, 252, { face: -1, step: stepOf(m, s < 3 && m > 2), h1: [12, -52] }); }
    });
  }
  // ── 编绳子 ──
  function braid({ now, p }) {
    const v = cam(p, now); wash(['#cdb88e', '#d9c59c', '#e6d5ae'], -100, 280); lens(v, 0.7, () => { A.paving(120, '#cdb88c', 'day', 92); for (const x of [40, 74, 116, 150, 300, 334, 372, 404]) { limb([[x, -60], [x + 2, 60], [x, 126]], x % 4 ? '#a8683c' : '#d9c3a0', 20); limb([[x - 5, 128], [x + 8, 128]], '#3a2a26', 12); } });
    lens(v, 1, () => {
      const N = 40, y0 = 118, len = 30 + 150 * p.br, C = ['#c9a468', '#b08a4e', '#e0c08a']; glow(200, 90, 210, 0.75, '255,226,160'); glow(200, 96, 90, 0.8, '255,250,228');
      for (let k = 0; k < 3; k++) { const f = k - 1, w = Math.sin(now * 2.4 + k * 2.1) * 12; g.beginPath(); g.moveTo(200 + f * 118 + w, 6); g.quadraticCurveTo(200 + f * 74 + w * 0.6, 74, 200 + f * 8, y0 + 4); g.strokeStyle = C[k]; g.lineWidth = 10; g.lineCap = 'round'; g.stroke(); g.strokeStyle = 'rgba(110,78,40,.4)'; g.lineWidth = 1.6; g.stroke(); }
      for (let i = 0; i < N; i++) { const u = i / N, y = y0 + u * len; if (u * len > len) break; for (let k = 0; k < 3; k++) { const t = u * len * 0.105 + k * 2.094; const a = [200 + Math.sin(t) * 13, y], b = [200 + Math.sin(t + 0.105 * (len / N)) * 13, y + len / N + 0.5]; if (Math.cos(t * 2) > -2) limb([a, b], C[k], 10); } }
      for (let i = 0; i < len / 15; i++) { const y = y0 + 6 + i * 15; limb([[190 + (i % 2) * 2, y], [209, y + 8]], 'rgba(100,68,34,.45)', 1.6); }
      for (let k = 0; k < 3; k++) { const f = k - 1; limb([[200 + f * 5, y0 + len], [200 + f * 14 + Math.sin(now * 2 + k) * 3, y0 + len + 26], [200 + f * 18 + Math.sin(now * 2 + k) * 5, y0 + len + 46]], C[k], 7); }
      // 两道柔光拉着绳头
      for (const f of [-1, 1]) { const w = Math.sin(now * 2.4 + (f > 0 ? 4.2 : 0)) * 12, x = 200 + f * 98 + w; for (const [l, a] of [[46, 0.2], [30, 0.35], [15, 0.75]]) limb([[200 + f * 190, -60], [x + f * 26, 0], [x, 36]], `rgba(255,236,186,${a})`, l); glow(x, 38, 42, 0.95, '255,250,228'); }
    });
  }
  // ── 还在转的一枚钱 ──
  function spin({ now, p, s }) {
    const v = cam(p, now); wash(['#b9a27a', '#d3bd92', '#dfcca4'], -140, 200);
    lens(v, 0.8, () => { A.paving(70, '#dcc89e', 'day', 120); poly([[-60, 40], [90, 34], [96, 46], [-54, 54]], '#8a6040'); for (const [a, b] of [[-40, 6], [70, 0]]) limb([[a, b + 46], [a + 14, b - 20]], '#6b4a32', 8); for (let n = 0; n < 16; n++) { const x = 30 + RN[n] * 380, y = 84 + RN[n + 30] * 40; oval(x, y + 1.4, 9, 4, '#8a6a34'); oval(x, y, 9, 3.8, n % 3 ? '#e3c069' : '#d5d9dc'); } });
    lens(v, 1, () => {
      for (const y of [150, 214]) limb([[-1500, y], [1900, y]], 'rgba(90,60,50,.2)', 2.4); for (let n = 0; n < 14; n++) { const x = [-90, -20, 40, 96, 318, 372, 450, 520, 300, 60, 130, -60, 400, 480][n], y = [190, 236, 172, 246, 238, 180, 230, 196, 262, 276, 268, 150, 270, 160][n]; oval(x, y + 2.4, 17, 7, '#8a6a34'); oval(x, y, 17, 7, n % 3 ? '#e3c069' : '#d5d9dc'); oval(x, y, 11, 4.4, n % 3 ? '#cfa94e' : '#bcc3c8'); }
      const e = cl(p.fall * 1.02), t = now * lerp(11, 20, e), sp = Math.abs(Math.cos(t)), cx = 206 + Math.sin(now * 1.1) * 12 * (1 - e), tall = lerp(34, 9, ramp(s, 3.4, 5.4)), w = lerp(4 + 30 * sp, 34, ramp(s, 3.8, 5.4)), wob = ramp(s, 3.4, 5) * (1 - ramp(s, 5, 5.8)) * Math.sin(now * 26) * 0.16; oval(cx + 6, 206, lerp(26, 38, e), 7, 'rgba(70,46,50,.32)'); put(cx, 204 - tall, 1, () => { oval(0, 3, w, tall, '#8a6a34'); oval(0, 0, w, tall, '#ecc96e'); oval(0, 0, w * 0.68, tall * 0.68, '#d3ab4c'); if (w > 12) { oval(-w * 0.12, -tall * 0.14, w * 0.3, tall * 0.26, '#f7e2a0'); } }, wob); if (sp > 0.93 && s < 4) glow(cx + 6, 176, 50, 0.8, '255,246,206');
    });
  }
  // ── 抬头看那面墙 ──
  function wall({ now, p }) {
    const v = cam(p, now); sky('day', v, now, { sun: null, hills: null }); lens(v, 1, () => {
      const c = '#e2cfa8', d = '#c4ad84'; box(-1600, -210, 3600, 460, c); for (let r = 0; r < 12; r++) { const y = 250 - (r + 1) * 38; limb([[-1500, y], [1900, y]], 'rgba(120,88,60,.4)', 2); for (let n = -9; n < 14; n++) { const x = n * 122 + (r % 2) * 61; limb([[x, y], [x, y + 38]], 'rgba(120,88,60,.4)', 2); if (RN[(n * 5 + r * 17 + 90) % 500] > 0.55) box(x + 3, y + 3, 115, 32, RN[(n + r * 7 + 40) % 500] > 0.5 ? '#ecdcb8' : '#d6c094', 2); limb([[x + 7, y + 6], [x + 114, y + 6]], 'rgba(255,248,226,.35)', 1.6); } }
      // 顶上还没砌完
      box(-1600, -230, 1700, 22, '#ecdcb8'); for (let n = 0; n < 5; n++) box(120 + n * 122, -246 + (n % 2) * 6, 112, 36, n % 2 ? '#ecdcb8' : '#d6c094', 2);
      // 架子
      for (let n = 0; n < 6; n++) limb([[110 + n * 62, 40], [110 + n * 62, -262]], '#7d5a3e', 5); for (const y of [-190, -120, -50, 20]) { box(96, y, 338, 6, '#a5764a', 1); limb([[96, y + 7], [434, y + 7]], '#6b4a32', 2); } for (let n = 0; n < 5; n++) limb([[110 + n * 62, 20 - (n % 2) * 70], [172 + n * 62, -50 - (n % 2) * 70]], '#8a6442', 3);
      const M = ['hired', 'bearer1', 'hired2', 'bearer3', 'drover']; [[150, -120], [236, -120], [330, -50], [200, -190], [372, -190]].forEach(([x, y], n) => { person(M[n], x, y, { k: 0.56, face: n % 2 ? -1 : 1, lean: 0.25, h1: [26, -50 + Math.sin(now * 6 + n) * 12], h2: [20, -44] }); const f = n % 2 ? -1 : 1; limb([[x + f * 14, y - 27 + Math.sin(now * 6 + n) * 6], [x + f * 22, y - 34 + Math.sin(now * 6 + n) * 7]], '#5a5f6a', 3); }); // 吊着的一块石头
      limb([[290, -250], [290, -112 + Math.sin(now * 0.6) * 4]], '#d9c39a', 2.4); put(290, -100 + Math.sin(now * 0.6) * 4, 1, () => { box(-22, -10, 44, 24, '#f3e8ce', 2); limb([[-10, -11], [-10, 14]], '#9a8058', 2); limb([[10, -11], [10, 14]], '#9a8058', 2); }, Math.sin(now * 0.6) * 0.04);
      A.paving(246, '#d9c49a', 'day', 80); ox(330, 256, 1.1, now, { face: -1 }); X.jesus(64, 256, now, {}); person('andrew', 24, 260, { face: 1, nod: -0.12, rim: 0.4, rimC: LIGHT.rim }); const lf = Math.sin(now * 6) * 0.05; person('scribe', 134, 258, { face: -1, h1: [22, -92], nod: -0.2 }); person('elder', 176, 260, { face: -1, lean: -0.1 + lf, nod: -0.12 + lf, h1: [9, -50] }); person('pharisee', 214, 258, { face: -1, nod: -0.24 + lf });
    });
  }
  // ── 后来 ──
  function late1({ now, p, s }) { const v = cam(p, now), D = TOMB.door; X.tomb(v, now, { open: 1, glow: 0.9 }); lens(v, 1, () => { const go = s < 3, o = (1 - p.x) * -110; person('peter', 120 + o, 252, { face: 1, step: stepOf(o, go), rim: 0.3, rimC: LIGHT.rim }); person('andrew', 176 + o, 256, { face: 1, step: stepOf(o + 9, go), h1: go ? undefined : [14, -64], nod: 0.05, rim: 0.7, rimC: LIGHT.rim }); person('philipg', 78 + o, 256, { face: 1, step: stepOf(o + 4, go) }); }); void D; }
  function street({ now, p, B }) {
    const v = cam(p, now); A.street(v, now, {}); lens(v, 0.88, () => A.crowd(-260, 260, 234, 22, now, { k: 1.7, seed: 14, spread: 5, arms: 0.4 })); void B;
    lens(v, 1, () => { [['woman', 196, -1], ['bearer2', 232, -1], ['man2', 26, 1], ['woman2', -14, 1], ['hired', 268, -1]].forEach(([w, x, f], n) => person(w, x, 244 + (n % 2) * 3, { face: f, h1: n % 2 ? [28, -76 + Math.sin(now * 3 + n) * 6] : [20, -84 + Math.sin(now * 2.4 + n) * 5], lean: 0.05 })); X.jesus(142, 248, now, {}); person('andrew', 78, 252, { face: p.nod > 0.05 ? -1 : 1, nod: p.nod, lean: p.nod * 0.12, rim: 0.5, rimC: LIGHT.rim, h1: p.nod > 0.05 ? [9, -58] : undefined }); person('child', 110, 258, { k: 0.58, face: 1, h1: [26, -84] }); });
  }
  // ── 夜里只剩一扇窗 ──
  function late({ now, p, s }) {
    const v = cam(p, now); sky('night', v, now, { sun: [330, 18, 13], hills: ['#232a56', '#1c224a'], y: 176 }); const on = (n) => cl((RN[n + 7] * 5.2 + 0.6 - s) * 3);
    lens(v, 0.42, () => { box(-1500, 172, 3400, 500, '#232a50'); A.holy(20, 174, 0.8, 'night'); for (let n = -14; n < 20; n++) A.block(n * 60, 190, 54, 34 + RN[n + 20] * 40, { time: 'night', lit: on(n + 20), seed: n + 20, dome: n % 5 === 0 }); }); lens(v, 0.7, () => { for (let n = -9; n < 14; n++) if (n < 1 || n > 4) A.block(n * 92 - 10, 230, 84, 64 + RN[n + 60] * 44, { time: 'night', lit: on(n + 60), door: 1, seed: n + 60 }); });
    lens(v, 1, () => {
      flat(236, '#2a2c4e'); const c = '#5a4c6a', x = 128; box(x, 48, 180, 192, c); box(x + 140, 48, 40, 192, '#463c58'); box(x - 8, 38, 196, 13, '#6f5f7c', 2); for (let n = 0; n < 12; n++) box(x + 8 + RN[n + 14] * 110, 60 + RN[n + 44] * 160, 15, 2.2, 'rgba(30,22,50,.3)'); box(x + 14, 178, 34, 62, '#33294a', 2);
      const wx = 226, wy = 132; glow(wx, wy, 150, 0.6); g.save(); g.beginPath(); g.moveTo(wx - 38, wy + 44); g.lineTo(wx - 38, wy - 14); g.arc(wx, wy - 14, 38, Math.PI, 0); g.lineTo(wx + 38, wy + 44); g.closePath(); g.fillStyle = '#e8ad68'; g.fill(); g.clip(); glow(wx + 22, wy + 10, 90, 0.9); limb([[wx - 28, wy - 30], [wx - 28, wy + 6]], '#7a4f3a', 2); { const got = ramp(s, 6, 7.6); if (got < 0.5) poly([[wx - 34, wy - 28], [wx - 22, wy - 28], [wx - 18, wy + 20], [wx - 36, wy + 20]], '#3f5f8f'); const up = ramp(s, 3.6, 5.4); person('nicodemus', wx + lerp(10, 0, up), wy + lerp(78, 92, up), { face: -1, sit: 1 - up, seat: 26, nod: lerp(0.22, 0, up), h1: up > 0.5 ? (got > 0.5 ? [10, -70] : [26, -78]) : undefined }); if (got > 0.5) { const cx0 = wx - 12, cy0 = wy + 20; poly([[cx0 - 9, cy0], [cx0 + 6, cy0 - 3], [cx0 + 10, cy0 + 40], [cx0 - 3, cy0 + 44], [cx0 - 14, cy0 + 40]], '#3f5f8f'); limb([[cx0 - 9, cy0 + 1], [cx0 + 6, cy0 - 2]], '#5a7fb0', 5); limb([[cx0 - 1, cy0 + 4], [cx0 - 2, cy0 + 40]], '#2f4a74', 2); } } oil(wx + 26, wy + 44, 0.9, now, 1); g.restore(); limb([[wx - 42, wy + 46], [wx + 42, wy + 46]], '#8a789a', 6);
    });
  }
  return { feast, mouth, haul, down, roadup, court, braid, spin, wall, late1, street, late };
};
const sets = (K) => { const B = base(K); return Object.fromEntries(Object.keys(START).map((id) => [id, B[id.split('~')[0]]])); };
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
