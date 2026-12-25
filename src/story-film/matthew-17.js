// 《马太福音》第 17 章，「讲成故事」：彼得在山顶看见的光不能说出去；山脚下，一个父亲的两只手一直张着，等着接住会忽然倒下的儿子。耶稣只画成一团光。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { GOSPEL_FOLK, HOUSE, LAKE, LIGHT, PRAE, TOWN, gospelStage } from './gospel-stage.js';
import { RN, chain } from './people.js';

const C = { cx: 200, cy: 150, z: 1 };
const PEAK = { ...C, tired: 0, shine: 0, two: 0, talk: 0, stick: 0, cloud: 0, fall: 0, touch: 0, up: 0 };
const START = {
  climb: { ...C, x: 60 }, peak: { ...PEAK }, down: { ...C, x: 330, ask: 0, see: 0 }, downLate: { ...C, x: 150, ask: 1, see: 0 }, elijah: { ...C },
  ring: { ...C, try: 0, no: 0, come: 0 }, fire: { ...C, grab: 0 }, stream: { ...C, pull: 0 }, plead: { ...C, run: 0, shame: 0 }, bring: { ...C, lift: 0, near: 0, heal: 0 }, well: { ...C, x: 176, low: 0 },
  why: { ...C, near: 0, back: 0 }, seed: { ...C, blow: 0 }, again: { ...C, sad: 0 },
  door: { ...C, in: 0 }, room: { ...C, x: 60 }, kings: { ...C, pay: 0 }, roomLate: { ...C, x: 150 }, cloudy: { ...PEAK, tired: 0, shine: 1, two: 1, talk: 1, stick: 1, cloud: 1, fall: 1 }, roomLast: { ...C, x: 150 }, fish: { ...C, open: 0 }, shore: { ...C, x: 40 }, waiting: { ...C },
};
export const BEATS = chain(START, [
  ['上山的只有四个人', 'climb', 8, { x: 236, cx: 236, cy: 144, z: 0.9 }],
  ['彼得爬到顶上', 'peak', 6, { tired: 1, cx: 150, cy: 166, z: 1.6 }],
  ['耶稣变了样子', 'peak', 7, { tired: 0, shine: 1, cx: 232, cy: 136, z: 1 }],
  ['光里还有两个人', 'peak', 7, { two: 1, cx: 276, cy: 146, z: 1.45 }],
  ['彼得觉得自己该说点什么', 'peak', 6, { talk: 1, cx: 170, cy: 154, z: 1.7 }],
  ['他一边说，一边已经在找', 'peak', 7, { stick: 1, cx: 150, cy: 172, z: 1.5 }],
  ['一朵明亮的云罩了下来', 'peak', 7, { cloud: 1, cx: 200, cy: 130, z: 0.86 }],
  ['云里有声音说', 'peak', 6, { cx: 206, cy: 146, z: 1.1 }],
  ['三个人脸朝下趴在地上', 'peak', 6, { fall: 1, cx: 128, cy: 208, z: 2.1 }],
  ['有人走过来，摸了摸他们', 'peak', 6, { touch: 1, cx: 160, cy: 186, z: 1.8 }],
  ['云散了，那两个人也不在了', 'peak', 8, { cloud: 0, two: 0, shine: 0, up: 1, cx: 190, cy: 142, z: 0.95 }],
  ['只顾看脚下的石头', 'down', 7, { x: 150, cx: 180, cy: 146, z: 0.95 }],
  ['耶稣嘱咐他们', 'down', 6, { cx: 146, cy: 160, z: 1.5 }],
  ['彼得是个存不住话的人', 'down', 6, { cx: 196, cy: 150, z: 2.4 }],
  ['他又说到死了', 'down', 7, { ask: 1, cx: 180, cy: 156, z: 1.7 }],
  ['他说的是施洗的约翰', 'elijah', 7, { cx: 196, cy: 158, z: 1.2 }],
  ['人子也要这样受他们的苦', 'downLate', 5, { cx: 110, cy: 158, z: 1.6 }],
  ['山脚下已经看得见人了', 'downLate', 7, { see: 1, cx: 60, cy: 160, z: 0.86 }],
  ['圈子中间，是一个父亲', 'ring', 7, { cx: 180, cy: 156, z: 1.15 }],
  ['有一回倒进了火里', 'fire', 7, { grab: 1, cx: 262, cy: 170, z: 1.4 }],
  ['这么多年，他的眼睛', 'stream', 7, { pull: 1, cx: 196, cy: 176, z: 1.5 }],
  ['留在山下的几个门徒说', 'ring', 6, { try: 1, cx: 200, cy: 164, z: 1.5 }],
  ['他们试了一回', 'ring', 7, { no: 1, cx: 190, cy: 150, z: 1 }],
  ['父亲推开人群跑过去', 'plead', 7, { run: 1, cx: 222, cy: 154, z: 1.1 }],
  ['他害癫痫，很受苦', 'plead', 6, { cx: 256, cy: 176, z: 2.2 }],
  ['那几个门徒低着头', 'plead', 6, { shame: 1, cx: 120, cy: 160, z: 1.7 }],
  ['唉，这又不信又乖僻', 'plead', 6, { cx: 230, cy: 142, z: 0.9 }],
  ['父亲跑回去，把孩子抱了起来', 'bring', 7, { lift: 1, near: 1, cx: 200, cy: 158, z: 1.3 }],
  ['耶稣斥责那鬼', 'bring', 7, { heal: 1, cx: 284, cy: 166, z: 1.7 }],
  ['孩子自己站着', 'well', 7, { cx: 158, cy: 172, z: 2 }],
  ['他走了一步，又走了几步', 'well', 8, { x: 264, cx: 252, cy: 172, z: 1.5 }],
  ['父亲慢慢把手放了下来', 'well', 6, { low: 1, cx: 226, cy: 160, z: 2.1 }],
  ['那几个门徒才悄悄来问', 'why', 7, { near: 1, cx: 190, cy: 154, z: 1.2 }],
  ['因为你们的信心太小', 'why', 5, { cx: 252, cy: 158, z: 1.7 }],
  ['一口气就吹走了', 'seed', 7, { blow: 1, cx: 212, cy: 178, z: 3 }],
  ['从这里挪到那里去', 'why', 7, { near: 1, cx: 210, cy: 128, z: 0.84 }],
  ['大家都回头去看那座山', 'why', 7, { back: 1, cx: 220, cy: 110, z: 0.8 }],
  ['他们在加利利又聚到了一起', 'again', 7, { cx: 210, cy: 152, z: 1.05 }],
  ['这一次，彼得坐着没有动', 'again', 7, { sad: 1, cx: 142, cy: 180, z: 2.1 }],
  ['几个人把彼得拦在门口', 'door', 7, { cx: 210, cy: 154, z: 1.1 }],
  ['他们是收殿税的', 'door', 6, { cx: 172, cy: 162, z: 1.9 }],
  ['彼得答得很快', 'door', 6, { in: 1, cx: 226, cy: 156, z: 1.3 }],
  ['他还没有开口，耶稣先问', 'room', 6, { x: 150, cx: 180, cy: 156, z: 1.15 }],
  ['向外人。', 'kings', 8, { pay: 1, cx: 250, cy: 146, z: 1.05 }],
  ['那么，儿子就不用交了', 'roomLate', 5, { cx: 236, cy: 164, z: 1.6 }],
  ['彼得想起了山上的那朵云', 'cloudy', 6, { cx: 216, cy: 150, z: 1.15 }],
  ['可是，为了不让他们反感', 'roomLast', 6, { cx: 176, cy: 164, z: 1.8 }],
  ['掰开它的嘴', 'fish', 8, { open: 1, cx: 206, cy: 172, z: 2.6 }],
  ['彼得拿起鱼钩，往湖边走', 'shore', 7, { x: 210, cx: 196, cy: 150, z: 1 }],
  ['他一边走，一边在心里', 'shore', 6, { cx: 212, cy: 164, z: 2 }],
  ['别的门徒也有一件事想问', 'waiting', 8, { cx: 200, cy: 152, z: 1.05 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...GOSPEL_FOLK, elder1: { ...GOSPEL_FOLK.zebedee }, prince: { ...FOLK.john, top: '#a83f5a', cloth: '#a83f5a', shade: '#832e45', crown: 1, edge: '#f4cf7d', sash: '#f0b451' }, kingx: { ...GOSPEL_FOLK.rich, turban: undefined, crown: 1, beard: '#3a2a22' } }), X = gospelStage(S, K);
  const { poly, limb, box, oval, glow, put, lens, person, cam, blaze } = S, { tone, crowd, bowing } = X.A;
  const RIM = { rim: 0.55, rimC: LIGHT.rim }, br = (now, n = 0) => Math.sin(now * 1.3 + n) * 0.6, W1 = (n) => ((n % 1) + 1) % 1;
  const mover = (p, B, key, r = 6.2) => (now, n = 0) => (Math.abs((B.p[key] ?? p[key]) - p[key]) > 1.2 ? now * r + n : null);
  const ground = (w, x, y, now, o = {}) => person(w, x, y, { sit: 1, seat: 12, legs: 'cross', breath: br(now, x), ...o });

  // ── 山路与山顶 ──
  const slope = (x) => 262 - (x - 60) * 0.34;
  /** 山腰：右上是山顶，左下是平原 */
  function hillPath(v, now, { time = 'day', ring = 0 } = {}) {
    S.sky(time, v, now, { sun: [70, 12, 15], hills: [tone('#9fb0b8', time), tone('#8c9f9a', time)], y: 196 });
    lens(v, 0.4, () => { box(-1600, 196, 3600, 900, tone('#a9b27a', time)); for (let n = 0; n < 16; n++) box(-700 + n * 62, 206 + (n % 4) * 14, 46, 10, tone(n % 2 ? '#c2b872' : '#93a566', time), 3); oval(-90, 214, 90, 7, tone('#6fa9b4', time)); });
    if (ring > 0.01) lens(v, 0.7, () => { const X0 = -96, Y = 262; oval(X0, Y + 4, 92, 18, tone('#cdbb86', time)); for (let n = 0; n < 26; n++) { const t = (n / 26) * 6.283; if (Math.sin(t) < 0) X.A.little(X0 + Math.cos(t) * 82, Y + Math.sin(t) * 14 + 6, 0.95, ['#c9b48a', '#8a9a8f', '#a86a7a', '#5a8a94', '#b98a4a'][n % 5], { face: Math.cos(t) > 0 ? -1 : 1, wrap: n % 2 ? '#e6dcc4' : null }); } X.A.little(X0 - 4, Y + 6, 1, '#5f7f5a', { face: 1 }); oval(X0 + 13, Y + 5, 8, 2.4, '#8fae9f'); for (let n = 0; n < 26; n++) { const t = (n / 26) * 6.283; if (Math.sin(t) >= 0) X.A.little(X0 + Math.cos(t) * 82, Y + Math.sin(t) * 14 + 10, 1.05, ['#d8c9a8', '#7a8f5a', '#a5653f', '#8a7a9a'][n % 4], { face: Math.cos(t) > 0 ? -1 : 1, wrap: n % 2 ? null : '#d3bfa0' }); } });
    lens(v, 1, () => {
      const q = [[-1500, 1600]]; for (let x = -1500; x <= 1900; x += 24) q.push([x, slope(x) + 4 + Math.sin(x * 0.05) * 1.6]); q.push([1900, 1600]); poly(q, tone('#a89a72', time)); const q2 = [[-1500, 1700]]; for (let x = -1500; x <= 1900; x += 24) q2.push([x, slope(x) + 34 + Math.sin(x * 0.03) * 5]); q2.push([1900, 1700]); poly(q2, tone('#8c8360', time));
      for (let n = 0; n < 60; n++) { const x = -620 + RN[n] * 1600, y = slope(x) + 9 + RN[n + 100] * 18; oval(x, y, 3 + RN[n + 40] * 7, 1.8 + RN[n + 40] * 1.6, tone(n % 2 ? '#c9b98c' : '#8f8566', time)); if (n % 3 === 0) limb([[x + 9, y + 30], [x + 10 + Math.sin(now + n) * 1.4, y + 20]], tone('#7f8a4c', time), 2); }
      for (const [x, k] of [[-10, 1.1], [112, 0.7], [352, 1.3], [480, 1]]) S.rock(x, slope(x) + 36, k, tone('#b3a184', time), tone('#8f7f66', time)); S.bush(300, slope(300) + 34, 0.8, tone('#7f9058', time)); S.bush(40, slope(40) + 36, 0.7, tone('#7f9058', time));
    });
  }
  function climb({ now, p, B }) {
    const v = cam(p, now), st = mover(p, B, 'x', 5)(now); hillPath(v, now, {});
    lens(v, 1, () => { X.jesus(p.x + 62, slope(p.x + 62) + 5, now, { h: 106, lean: 0.24 }); [['peter', 0, 0.26], ['james', -46, 0.24], ['john', -88, 0.2]].forEach(([w, d, l], n) => person(w, p.x + d, slope(p.x + d) + 7, { face: 1, step: st === null ? null : st + n * 1.2, lean: l, h1: n === 0 ? [22, -44 + Math.sin(now * 5) * 4] : null, breath: br(now, n) * 2, ...(n === 0 ? RIM : {}) })); });
  }
  /** 山顶：云在脚下 */
  function peak({ now, p }) {
    const v = cam(p, now), sh = p.shine, tw = p.two * (1 - ramp(p.touch, 0, 0.3)), c = p.cloud, fl = p.fall * (1 - p.up), up = p.up, dk = sh * (1 - c); S.wash(['#3f7fb4', '#86b8d0', '#dbe6d8'], -140, 220);
    lens(v, 0.14, () => { glow(20, 10, 100, 0.6, '255,232,176'); oval(20, 10, 14, 14, '#ffeebd'); });
    lens(v, 0.3, () => { for (const [x, h, q] of [[-200, 40, '#a9bccb'], [30, 54, '#9fb4c6'], [330, 46, '#a9bccb'], [560, 60, '#9fb4c6'], [-420, 58, '#9fb4c6'], [820, 50, '#a9bccb']]) poly([[x - 150, 236], [x - 30, 200 - h], [x + 4, 192 - h], [x + 40, 206 - h], [x + 160, 236]], q); for (let n = 0; n < 16; n++) { const x = -640 + n * 96 + Math.sin(now * 0.1 + n) * 12; oval(x, 224 + (n % 3) * 9, 78, 15, 'rgba(250,250,246,.86)'); oval(x + 26, 214 + (n % 3) * 9, 40, 13, 'rgba(250,250,246,.8)'); } });
    if (dk > 0.01) X.dim(0.36 * dk, '24,28,66');
    lens(v, 1, () => {
      const q = [[-1500, 1300]]; for (let x = -1500; x <= 1900; x += 20) q.push([x, 240 + Math.max(0, -x - 60) * 0.32 + Math.max(0, x - 470) * 0.3 + Math.sin(x * 0.045) * 2]); q.push([1900, 1300]); poly(q, '#a8a074'); poly([[-70, 262], [60, 254], [220, 260], [420, 252], [640, 320], [640, 1300], [-200, 1300], [-200, 300]], '#968c64'); for (const [x, y, k] of [[-36, 250, 1.4], [398, 250, 1.7], [446, 262, 1.1], [40, 272, 0.7]]) S.rock(x, y, k, '#bdb096', '#968a72');
      for (let n = 0; n < 50; n++) { const x = -60 + RN[n] * 520, y = 246 + RN[n + 100] * 40; limb([[x, y], [x + 2 + Math.sin(now * (up > 0.5 ? 2.4 : 1.4) + x * 0.05) * 2.4, y - 9]], n % 2 ? '#c5bd86' : '#7f8450', 1.8); } for (let n = 0; n < 5; n++) { const x = 60 + n * 14; if (p.stick < 0.6 || n > 1) limb([[x, 264 + (n % 2) * 5], [x + 24, 260 + (n % 3) * 4]], '#6b4a32', 2.6); }
      // 光：变样子时更高、更白，周围一圈都亮了
      const jx = 290; if (sh > 0.02) { glow(jx, 180, 250 * sh + 1, 0.62 * sh, '255,250,226'); for (let n = 0; n < 14; n++) { const t = (n / 14) * 6.283 + now * 0.05, r0 = 74, r1 = 118 + Math.sin(now * 1.3 + n * 2) * 14; limb([[jx + Math.cos(t) * r0 * 0.72, 182 + Math.sin(t) * r0], [jx + Math.cos(t) * r1 * 0.8, 182 + Math.sin(t) * r1]], `rgba(255,246,210,${0.32 * sh})`, 3); } }
      if (tw > 0.05) { const a = ramp(tw, 0.05, 0.6); for (const [w, x, f] of [['elijah', 232, 1], ['mosesold', 350, -1]]) { glow(x, 188, 84, 0.7 * a, '255,248,222'); person(w, lerp(x + f * -24, x, a), 249, { a: a > 0.98 ? 1 : a, face: f, breath: br(now, x), h1: [24, -62 + Math.sin(now * 1.4 + x) * 4], h2: [18, -56], rim: 1, rimC: '255,255,255' }); } }
      X.jesus(lerp(jx, 208, ramp(p.touch, 0, 0.6)), 252, now, { h: lerp(106, 120, sh * (1 - p.touch)), bright: lerp(1, 1.6, sh * (1 - p.touch * 0.6)), lean: -0.34 * p.touch * (1 - up), to: [146, 230], grip: ramp(p.touch, 0.6, 1) * (1 - ramp(up, 0, 0.4)) });
      const T = [['john', 42, 0], ['james', 82, 5], ['peter', 126, 2]], R = sh > 0.3 ? { rim: 0.8, rimC: '255,248,220' } : RIM;
      T.forEach(([w, x, y], n) => { const pe = n === 2; if (fl > 0.06) return bowing(w, x + [-34, -10, 14][n] * fl, 250 + y + [-4, 4, 16][n] * fl, fl, { face: 1, ...R }); const kn = up > 0.02 ? 1 - ramp(up, 0.5, 0.95) : 0; if (kn > 0.4) return person(w, x, 254 + y, { sit: 1, seat: 22, legs: 'cross', face: 1, nod: -0.16, h1: [24, -34], breath: br(now, n), ...R });
        const td = pe ? p.tired : 0, tk = pe ? p.talk : 0, sk = pe ? p.stick : 0; person(w, x, 254 + y, { face: 1, breath: br(now, n) * (td ? 3 : 1), lean: 0.55 * td + 0.3 * sk * (1 - c) + (sh > 0.4 && !pe ? -0.1 : 0), nod: td * 0.2, h1: td > 0.4 ? [15, -30] : sk > 0.4 ? [34, -44] : tk > 0.4 ? [30, -76] : sh > 0.4 ? [15, -84] : null, h2: td > 0.4 ? [10, -28] : sk > 0.4 ? [26, -36] : tk > 0.4 ? [22, -58] : null, ...R }); });
      if (p.stick > 0.4 && up < 0.6) { const f = fl > 0.3, x = f ? 192 : 158, y = f ? 266 : 210; limb([[x - 20, y + 5], [x + 26, y - 6]], '#6b4a32', 3.4); for (const u of [-8, 4, 15]) { limb([[x + u, y - u * 0.24], [x + u + 9, y - 11 - u * 0.24]], '#6b4a32', 2); oval(x + u + 11, y - 14 - u * 0.24, 5, 3, '#7f9058', -0.7); } }
    });
    if (c > 0.01) { S.wash([`rgba(255,253,244,${0.7 * c})`, `rgba(255,250,236,${0.62 * c})`, `rgba(255,248,228,${0.36 * c})`], -120, 260); lens(v, 0.9, () => { for (let n = 0; n < 24; n++) { const x = -260 + (n * 137) % 960 + Math.sin(now * 0.25 + n) * 18, y = lerp(-160, 14 + (n * 53) % 230, c); if (y > 190) continue; const w = 78 + (n % 4) * 18; oval(x, y, w, w * 0.36, `rgba(255,255,250,${0.34 * c})`); oval(x + 28, y - 13, w * 0.6, w * 0.3, `rgba(255,252,238,${0.34 * c})`); } }); glow(230, 40, 300, 0.55 * c, '255,246,206'); }
  }
  function down({ now, p, B }) {
    const v = cam(p, now), st = mover(p, B, 'x', 4.6)(now), a = p.ask, s = p.see; hillPath(v, now, { ring: B.set === 'downLate' ? 1 : 0 });
    lens(v, 1, () => { const x = p.x; X.jesus(x - 62, slope(x - 62) + 5, now, { h: 106, lean: st !== null ? -0.14 : 0.08 }); [['peter', 14, 0], ['john', 58, 1], ['james', 100, 2]].forEach(([w, d, n]) => person(w, x + d, slope(x + d) + 7, { face: n === 1 && a > 0.3 && s < 0.3 ? 1 : -1, step: st === null ? null : st + n * 1.3, lean: st !== null ? -0.08 : 0, nod: s > 0.4 ? 0.1 : st !== null ? 0.18 : 0.06, breath: br(now, n), h1: n === 0 ? (s > 0.5 ? [22, -88] : a > 0.4 ? [26, -66] : st === null ? [13, -76] : null) : n === 2 && a > 0.4 && s < 0.4 ? [18, -58] : null, ...(n === 0 ? RIM : {}) })); });
  }
  /** 约旦河边的约翰 */
  function elijah({ now, p }) {
    const v = cam(p, now); X.jordan(v, now, { time: 'day', crowd: 14, wade: () => { person('man2', 262, 266, { face: -1, breath: br(now, 1), nod: 0.24, h1: [14, -66], h2: [12, -62] }); person('baptist', 206, 262, { face: 1, breath: br(now), h1: [44, -98 + Math.sin(now * 1.4) * 2], h2: [26, -70], lean: 0.08 }); for (let n = 0; n < 6; n++) { const u = W1(now * 0.8 + n / 6); oval(250 + n * 4, 170 + u * 50, 1.6, 2.6, `rgba(220,240,246,${1 - u})`); } } });
  }

  // ── 山脚下 ──
  /** 那座山立在背后 */
  function foot(v, now, { time = 'day' } = {}) {
    S.sky(time, v, now, { sun: time === 'day' ? [60, 10, 15] : [60, 134, 20], hills: [tone('#a3b0ae', time), tone('#8fa090', time)], y: 190 });
    lens(v, 0.45, () => { poly([[60, 214], [140, 128], [190, 76], [236, 6], [270, -44], [296, -62], [328, -30], [370, 16], [420, 62], [500, 124], [660, 214]], tone('#9c9a84', time)); poly([[296, -62], [328, -30], [370, 16], [420, 62], [500, 124], [660, 214], [390, 214], [330, 96]], tone('#7f7d6c', time)); poly([[270, -44], [296, -62], [328, -30], [314, -20], [300, -32], [284, -18]], tone('#f4f0e2', time)); limb([[206, 214], [250, 168], [224, 132], [268, 96], [254, 60], [288, 22]], tone('#cfc4a0', time), 2.4); for (let n = 0; n < 9; n++) S.bush(150 + n * 48, 212 - (n % 3) * 8, 0.6, tone('#7f9058', time)); });
    lens(v, 1, () => { S.flat(228, tone('#b5ae72', time)); poly([[-1600, 238], [1900, 238], [1900, 268], [-1600, 268]], tone('#d6bf90', time)); for (let n = 0; n < 60; n++) { const x = -700 + RN[n] * 1800; oval(x, 242 + RN[n + 60] * 24, 4 + RN[n + 90] * 8, 1.5 + RN[n + 90], tone(n % 2 ? '#bfa678' : '#e8d6ae', time)); limb([[x + 14, 284 + (n % 4) * 6], [x + 15 + Math.sin(now + n) * 1.4, 274 + (n % 4) * 6]], tone('#8f9450', time), 2); } });
  }
  const WATCH = [['shepherd', -28, 1], ['woman2', 10, 1], ['man2', 346, -1], ['widowp', 380, -1], ['bearer4', 410, -1]];
  const watchers = (now, no = 0, list = WATCH) => list.forEach(([w, x, d], n) => person(w, x, 246 + (n % 2) * 5, { face: d, breath: br(now, n), nod: no > 0.4 ? 0.12 : 0.06, lean: 0.04, h1: n % 2 ? [16, -58] : null }));
  const boyDown = (x, y, now) => X.lying('boy', x, y - 9, { k: 0.74, breath: br(now, 3), h1: [12, -30], h2: [-4, -28] });
  function ring({ now, p }) {
    const v = cam(p, now), t = p.try, no = p.no; foot(v, now, {}); lens(v, 0.9, () => crowd(-60, 460, 226, 16, now, { k: 1.3, seed: 8, spread: 4, face: 0 }));
    lens(v, 1, () => {
      watchers(now, no); boyDown(160, 263, now); person('fatherb', 104, 256, { face: 1, sit: 1, seat: 22, legs: 'cross', lean: 0.26, nod: 0.12, h1: [34, -26], h2: [28, -20], breath: br(now) });
      const k = ramp(t, 0.1, 0.8), q = no > 0.3; person('andrew', lerp(244, 226, k), 252, { face: -1, step: k > 0.03 && k < 0.97 ? now * 6 : null, breath: br(now, 1), lean: q ? 0.02 : 0.3 * k, h1: q ? [14, -76] : k > 0.6 ? [36, -44 + Math.sin(now * 2.4) * 3] : null, h2: q ? null : k > 0.6 ? [30, -40 + Math.sin(now * 2.4) * 3] : null, nod: q ? 0.3 : 0.1 }); person('thomas', 276, 248, { face: -1, breath: br(now, 2), nod: q ? 0.32 : 0.05, h1: q ? null : [18, -50] }); person('philipg', 308, 252, { face: -1, breath: br(now, 4), nod: q ? 0.26 : 0, h1: q ? [13, -82] : null });
    });
  }
  /** 倒向炉火的那一回 */
  function fire({ now, p }) {
    const v = cam(p, now), a = ramp(p.grab, 0.35, 0.8); X.bethany(v, now, { time: 'night', lit: 0.5, fire: 1 });
    lens(v, 1, () => { const x = lerp(312, 262, a); person('boy', x, 246, { k: 0.74, face: 1, lean: lerp(0.95, 0.1, a), nod: 0.2, h1: [22, -30], h2: [18, -26], breath: 0 }); person('fatherb', lerp(150, 226, ramp(p.grab, 0, 0.55)), 250, { face: 1, step: p.grab > 0.02 && p.grab < 0.5 ? now * 9 : null, lean: lerp(0.3, -0.12, a), h1: [36, -52], h2: [38, -40], breath: br(now) * 2 }); for (let n = 0; n < 7; n++) { const u = W1(now * 0.7 + n / 7); oval(352 + (RN[n] - 0.5) * 34, 214 - u * 66, 1.6, 1.6, `rgba(255,190,96,${1 - u})`); } });
  }
  /** 倒进水里的那一回 */
  function stream({ now, p }) {
    const v = cam(p, now), a = p.pull; X.jordan(v, now, { time: 'dusk', crowd: 0, wade: () => { const x = lerp(226, 178, a), y = 262 - a * 5; person('fatherb', x, y, { face: 1, lean: lerp(0.5, 0.1, a), h1: [32, -56], h2: [34, -44], breath: br(now) * 2 }); if (a > 0.3) X.lying('boy', x + 26, y - 50, { k: 0.72, h1: [8, -14], h2: [-10, -16] }); else person('boy', x + 34, y + lerp(16, 0, a), { k: 0.72, face: -1, h1: [18, -92], h2: [-10, -84] }); for (let n = 0; n < 10; n++) { const u = W1(now * 0.9 + n / 10); oval(x - 20 + n * 7, 206 + u * 22, 1.6, 2.6, `rgba(236,230,240,${1 - u})`); } } });
  }
  const three = (now, x = 366) => [['peter', 0], ['james', 34], ['john', 66]].forEach(([w, d], n) => person(w, x + d, 248 + (n % 2) * 5, { face: -1, breath: br(now, n + 5), ...(n === 0 ? RIM : {}) }));
  function plead({ now, p }) {
    const v = cam(p, now), r = p.run, s = p.shame, u = ramp(r, 0, 0.7), k = ramp(r, 0.7, 1); foot(v, now, {}); lens(v, 0.9, () => crowd(-120, 200, 226, 14, now, { k: 1.3, seed: 8, spread: 4, face: 1 }));
    lens(v, 1, () => { X.jesus(320, 250, now, { h: 106 }); three(now); boyDown(24, 266, now); person('woman2', -26, 256, { face: 1, breath: br(now, 3), sit: 1, seat: 22, legs: 'cross', h1: [30, -26] }); [['andrew', 92, 0], ['thomas', 128, 4], ['philipg', 162, 1]].forEach(([w, x, y], n) => person(w, x, 248 + y, { face: s > 0.4 && n !== 1 ? -1 : 1, breath: br(now, n), nod: lerp(0.08, 0.42, s), h1: s > 0.5 && n === 2 ? [14, -82] : null }));
      const x = lerp(48, 262, u); if (k < 0.4) person('fatherb', x, 260, { face: 1, step: u > 0.02 && u < 0.98 ? now * 9 : null, lean: 0.2, h1: [34, -66], h2: [-14, -54], breath: br(now) * 2 }); else person('fatherb', x, 262, { face: 1, sit: 1, seat: 22, legs: 'cross', lean: 0.14, nod: -0.14, h1: [30, -62 + Math.sin(now * 2.6) * 3], h2: [26, -54 + Math.sin(now * 2.6) * 3], breath: br(now) * 2, ...RIM }); });
  }
  function bring({ now, p }) {
    const v = cam(p, now), l = ramp(p.lift, 0.1, 0.45), n0 = ramp(p.near, 0.45, 1), h = p.heal; foot(v, now, {}); lens(v, 0.9, () => crowd(-120, 230, 226, 16, now, { k: 1.3, seed: 8, spread: 4, face: 1 }));
    lens(v, 1, () => { three(now, 380); const x = lerp(96, 246, n0), st = n0 > 0.02 && n0 < 0.98 ? now * 6 : null; [['andrew', 60, 0], ['thomas', 26, 4], ['philipg', 150, -3]].forEach(([w, a, y], n) => person(w, a, 246 + y, { face: 1, breath: br(now, n), nod: 0.14 }));
      const up = ramp(h, 0.4, 0.8); X.jesus(330, 250, now, { h: 106, bright: 1 + 0.35 * h, lean: -0.2 * h, to: [276, lerp(196, 186, up)], grip: ramp(h, 0, 0.4) }); if (l < 0.5) boyDown(136, 264, now); person('fatherb', x, 256, { face: 1, step: st, lean: lerp(0.4, up > 0.5 ? 0.18 : 0.06, l), nod: 0.12, h1: up > 0.5 ? [26, -44] : [30, lerp(-20, -50, l)], h2: up > 0.5 ? [22, -36] : [34, lerp(-16, -46, l)], breath: br(now) * 1.6, ...(n0 > 0.6 ? RIM : {}) });
      if (l >= 0.5 && up < 0.5) X.lying('boy', x + 24, 256 - 56, { k: 0.74, h1: [6, -14], h2: [-8, -18], breath: br(now) }); if (up >= 0.5) { person('boy', x + 24, 258, { k: 0.74, face: 1, breath: br(now, 2), nod: -0.12, ...RIM }); } });
  }
  function well({ now, p, B }) {
    const v = cam(p, now), x = p.x, st = mover(p, B, 'x', 5)(now), w = p.low, far = ramp(x, 200, 250); foot(v, now, { time: 'dusk' }); lens(v, 0.9, () => crowd(-160, 60, 226, 9, now, { k: 1.3, seed: 8, spread: 4, face: 1, time: 'dusk' }));
    lens(v, 1, () => { X.jesus(66, 250, now, { h: 106 }); person('peter', 24, 252, { face: 1, breath: br(now, 5), ...RIM }); const fx = lerp(128, 217, far); person('fatherb', fx, 254, { face: 1, step: st === null ? null : st + 1, lean: lerp(0.2, 0, w), nod: lerp(0.1, 0.02, w), h1: w > 0.9 ? null : [lerp(38, 8, w), lerp(-66, -40, w)], h2: w > 0.9 ? null : [lerp(36, -5, w), lerp(-38, -40, w)], breath: br(now) * lerp(1.4, 2.4, w) });
      for (const u of [-16, 0, 15]) S.rock(302 + u, 268 + (u === 0 ? 3 : 0), 0.42, '#9a8068', '#7d6652'); person('boy', x, 256, { k: 0.76, face: 1, step: st, breath: br(now, 2), h1: st !== null ? [18, -56] : null, h2: st !== null ? [-16, -54] : null, nod: -0.04 }); limb([[290, 266], [314, 262]], '#5a3d2c', 5); limb([[291, 261], [313, 267]], '#5a3d2c', 5); blaze(302, 264, 20, 24, now, 1); person('widowp', 356, 262, { face: -1, sit: 1, seat: 12, legs: 'cross', breath: br(now, 7), h1: [28, -36] }); });
  }
  function why({ now, p }) {
    const v = cam(p, now), n0 = p.near, b = p.back; foot(v, now, { time: 'dusk' });
    lens(v, 1, () => { X.jesus(282, 250, now, { h: 106 }); [['andrew', 218, 0], ['thomas', 180, 5], ['philipg', 142, 1]].forEach(([w, x, y], n) => person(w, lerp(x - 90, x, n0), 251 + y, { face: 1, step: n0 > 0.02 && n0 < 0.97 ? now * 5 + n : null, breath: br(now, n), lean: 0.1 * (1 - b), nod: b > 0.4 ? -0.3 : 0.14, h1: n === 0 ? (b > 0.5 ? [16, -88] : [20, -72]) : null, ...(n === 0 ? RIM : {}) })); person('peter', 342, 253, { face: -1, breath: br(now, 5), nod: b > 0.4 ? -0.32 : 0.05, h1: b > 0.4 ? [15, -90] : null, ...RIM }); person('john', 378, 250, { face: -1, breath: br(now, 6), nod: b > 0.4 ? -0.28 : 0.04 }); });
  }
  /** 手心里的一粒种子 */
  function seed({ now, p }) {
    const v = cam(p, now), b = p.blow; foot(v, now, { time: 'dusk' });
    lens(v, 1, () => { person('andrew', 176, 252, { face: 1, breath: br(now), nod: 0.24, h1: [27, -62] }); const sk = '#a56b45'; poly([[199, 187], [207, 190], [224, 190], [233, 186], [235, 189], [228, 196], [214, 199], [202, 197]], sk); limb([[209, 190], [214, 185]], sk, 4); for (let n = 0; n < 3; n++) limb([[218 + n * 4, 196 - n * 1.6], [230 + n * 2, 190 - n]], '#8f5c3c', 0.8); const u = ramp(b, 0.62, 1), x = lerp(222, 250, u), y = 188 - Math.sin(u * 2.4) * 22; oval(x, y, 2.1, 1.8, '#6d4a1f'); oval(x - 0.4, y - 0.4, 1.4, 1.1, '#f3d28a'); if (u > 0.02 && u < 0.98) for (let n = 0; n < 4; n++) limb([[198 + u * 30, 172 + n * 5], [214 + u * 34, 171 + n * 5]], 'rgba(255,244,220,.5)', 1.2); });
  }
  function again({ now, p }) {
    const v = cam(p, now), s = p.sad; X.lake(v, now, { time: 'night', nets: 0, far: 1, lit: 0.8 });
    lens(v, 1, () => { X.jesus(272, LAKE.floor + 2, now, { h: LIGHT.sit, bright: 1 - 0.16 * s }); for (const [w, x, y, f, n] of [['andrew', 60, 0, 1, 1], ['james', 98, 8, 1, 2], ['peter', 144, 14, 1, 0], ['john', 322, 6, -1, 3], ['levi', 358, 2, -1, 4]]) ground(w, x, LAKE.floor + y, now, { face: f, nod: lerp(0.04, n === 0 ? 0.46 : 0.36, s), lean: 0.12 * s, h1: n === 0 ? [18, -26] : n === 2 && s > 0.5 ? [15, -56] : null, ...(n === 0 || n === 3 ? RIM : {}) }); limb([[196, 262], [222, 258]], '#5a3d2c', 5); limb([[198, 257], [220, 263]], '#5a3d2c', 5); blaze(209, 261, 20, lerp(26, 14, s), now, 1); });
  }

  // ── 迦百农 ──
  const purse = (x, y, k = 1) => put(x, y, k, () => { poly([[-5, -9], [5, -9], [10, 7], [0, 12], [-10, 7]], '#a87c3c'); limb([[-6, -8], [6, -8]], '#6d3f28', 2.4); });
  const stater = (x, y, r) => { oval(x, y + 0.6, r, r * 0.9, '#8f979d'); oval(x, y, r, r * 0.86, '#e4e8ea'); oval(x - r * 0.25, y - r * 0.2, r * 0.4, r * 0.3, '#ffffff'); };
  function door({ now, p }) {
    const v = cam(p, now), u = p.in, f = TOWN.floor; X.town(v, now, { open: 0.9, time: 'day' });
    lens(v, 1, () => { const x = lerp(212, 244, ramp(u, 0.3, 1)); person('peter', x, f - 3 * u, { face: u > 0.3 ? 1 : -1, step: u > 0.35 && u < 0.88 ? now * 6 : null, breath: br(now), h1: u > 0.3 ? null : [18, -58], nod: u > 0.9 ? 0.26 : u > 0.02 && u < 0.3 ? 0.2 : 0 }); person('taxman', 152, f + 5, { face: 1, breath: br(now, 1), h1: [36, -62], h2: [20, -46] }); purse(176, f - 34, 0.8); person('taxman2', 112, f + 1, { face: 1, breath: br(now, 2), h1: [24, -56], h2: [18, -44] }); box(118, f - 62, 22, 15, '#e6d3a8', 2); for (let n = 0; n < 3; n++) limb([[121, f - 58 + n * 4], [136 - (n % 2) * 4, f - 58 + n * 4]], 'rgba(110,80,54,.6)', 1); person('scribe', 74, f + 6, { face: 1, breath: br(now, 3) }); });
  }
  function room({ now, p, B }) {
    const v = cam(p, now), st = mover(p, B, 'x', 5.4)(now), last = B.set === 'roomLast'; X.house(v, now, { time: 'day', lit: 0.3 });
    lens(v, 1, () => { X.jesus(284, HOUSE.floor + 8, now, { h: LIGHT.sit, bright: 1.05 }); ground('john', 346, HOUSE.floor + 10, now, { face: -1, ...RIM }); person('peter', p.x, HOUSE.floor + 10, { face: 1, step: st, breath: br(now), h1: B.set === 'roomLate' ? [15, -58] : last ? [13, -76] : [24, -60], nod: last ? 0.02 : 0.08, lean: last ? 0.06 : 0, ...RIM }); });
  }
  /** 地上的君王收税：儿子站在旁边，外人排着队 */
  function kings({ now, p }) {
    const v = cam(p, now), q = p.pay; X.praetorium(v, now, { time: 'day', crowd: 0 }); const f = PRAE.floor;
    lens(v, 1, () => { person('kingx', PRAE.seat, PRAE.dais, { face: -1, sit: 1, seat: PRAE.sitH, breath: br(now), h1: [26, -52] }); person('prince', 372, PRAE.dais, { k: 0.94, face: -1, breath: br(now, 1), h1: [16, -46] }); X.A.table(196, f + 6, 62, 'day'); person('taxman2', 232, f + 2, { face: -1, breath: br(now, 2), h1: [26, -44], h2: [22, -40] }); X.coins(190, f - 18, Math.round(4 + 9 * q), 0.9, 44, 5); [['magus2', 150, 1], ['sailor', 104, 0], ['magus1', 62, 0], ['deaf', 24, 0]].forEach(([w, x], n) => { const sx = x - 40 * (1 - ramp(q, 0, 0.6)); person(w, sx, f + 4 + (n % 2) * 4, { face: 1, step: q > 0.02 && q < 0.6 ? now * 5 + n : null, breath: br(now, n), h1: [n === 0 ? 34 : 24, -46], h2: [18, -42] }); purse(sx + (n === 0 ? 36 : 26), f - 36 + (n % 2) * 4, 0.7); }); });
  }
  const bigFish = (x, y, k, rot, open) => put(x, y, k, () => { poly([[-30, 0], [-50, -15], [-45, 0], [-50, 15]], '#7a939f'); oval(0, 0, 36, 14, '#9fb6c0'); oval(2, 5, 30, 7, '#e3eaea'); poly([[-12, -12], [2, -22], [16, -12]], '#7a939f'); for (let n = 0; n < 9; n++) { g.beginPath(); g.arc(-18 + n * 5, -3 + (n % 2) * 5, 3.4, -0.9, 0.9); g.strokeStyle = 'rgba(70,96,110,.45)'; g.lineWidth = 1; g.stroke(); } g.beginPath(); g.arc(18, 0, 12, -1.1, 1.1); g.strokeStyle = '#7a939f'; g.lineWidth = 1.8; g.stroke(); oval(27, -5, 2.4, 2.4, '#28303a'); const o = open * 6; poly([[30, -9 - o * 0.3], [44, -5 - o], [41, 0], [44, 5 + o], [30, 9 + o * 0.3], [34, 0]], '#8aa3ae'); poly([[34, -4 - o * 0.4], [43, -3 - o * 0.8], [40, 0], [43, 3 + o * 0.8], [34, 4 + o * 0.4]], '#6d3f48'); if (open > 0.4) { glow(41, 0, 24, 0.8 * open, '236,244,255'); stater(41.5, 0, 5.4 * ramp(open, 0.4, 0.9)); } }, rot);
  function fish({ now, p }) {
    const v = cam(p, now), o = p.open; X.lake(v, now, { time: 'day', nets: 0, boat: 0, far: 2 });
    lens(v, 1, () => { person('peter', 156, LAKE.floor + 6, { face: 1, breath: br(now), nod: 0.2, h1: [35, -62], h2: [34, -52] }); const w = Math.sin(now * 6) * 0.05 * (1 - o); bigFish(212, 186, 0.92, -0.06 + w, o); oval(190, 191, 4.8, 4.2, '#a56b45'); oval(200, 197, 4.4, 4, '#a56b45'); for (let n = 0; n < 5; n++) { const u = W1(now * 0.9 + n / 5); oval(196 + n * 8, 200 + u * 44, 1.3, 2.2, `rgba(220,238,244,${1 - u})`); } });
  }
  function shore({ now, p, B }) {
    const v = cam(p, now), st = mover(p, B, 'x', 5.4)(now), f = LAKE.floor; X.lake(v, now, { time: 'dusk', far: 2 });
    lens(v, 1, () => { const x = p.x; person('peter', x, f + 10, { face: 1, step: st, breath: br(now), h1: [22, -52], nod: 0.06 }); const hx = x + 23, hy = f + 10 - 53; for (let n = 0; n < 3; n++) { g.beginPath(); g.ellipse(hx, hy + 11, 5 + n * 1.6, 9 + n, 0, 0, 6.283); g.strokeStyle = '#efe2c4'; g.lineWidth = 1.3; g.stroke(); } limb([[hx + 2, hy + 20], [hx + 5 + Math.sin(now * 2) * 2, hy + 32]], '#efe2c4', 1.2); g.beginPath(); g.arc(hx + 2 + Math.sin(now * 2) * 2, hy + 36, 4, -0.6, 2.8); g.strokeStyle = '#d8dee2'; g.lineWidth = 2; g.stroke(); });
  }
  function waiting({ now, p }) {
    const v = cam(p, now); X.house(v, now, { time: 'dusk', lit: 0.8 });
    lens(v, 1, () => { X.jesus(338, HOUSE.floor + 8, now, { h: LIGHT.sit }); const t = (n) => Math.max(0, Math.sin(now * 2 + n * 2.1)) * 7; for (const [w, x, d, h, n] of [['thomas', 86, 1, [30, -72], 0], ['james', 132, -1, [28, -66], 1], ['andrew', 178, 1, [28, -70], 2], ['john', 220, -1, [24, -62], 3], ['judas', 262, -1, [15, -56], 4]]) person(w, x, HOUSE.floor + 8 + (n % 2) * 6, { face: d, breath: br(now, n), lean: 0.06, h1: [h[0], h[1] - t(n)], nod: 0.04 }); });
  }
  return { climb, peak, cloudy: peak, down, downLate: down, elijah, ring, fire, stream, plead, bring, well, why, seed, again, door, room, roomLate: room, roomLast: room, kings, fish, shore, waiting };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
