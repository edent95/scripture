// 《马太福音》第 18 章，「讲成故事」：彼得和安得烈半天没说话。彼得问饶恕七次够不够，听见一个欠一万他连得的仆人的故事。耶稣只画成一团光。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { GOSPEL_FOLK, HOUSE, LIGHT, TOWN, gospelStage } from './gospel-stage.js';
import { COURT, KINGS_FOLK, kingsStage } from './kings-stage.js';
import { RN, chain } from './people.js';

const C = { cx: 200, cy: 146, z: 1 }, RM = { ...C, kid: 1, give: 1, look: 0, down: 1, px: 338, ask: 0 };
const START = {
  room: { ...RM, kid: 0, give: 0, down: 0 }, roomTwo: RM, roomAsk: RM, roomEnd: { ...RM, px: 338 },
  mill: { ...C }, deep: { ...C, fall: 0 }, path: { ...C, x: 90 }, guard: { ...C, on: 0 },
  flock: { ...C, count: 0, x: 250 }, search: { ...C, x: 40, near: 0 }, home: { ...C, x: 420 },
  knock: { ...C, x: -70, open: 0, sit: 0 }, knockMore: { ...C, x: 176, open: 0.35, sit: 0, two: 0, all: 0 }, gather: { ...C, in: 0 },
  court: { ...C, debt: 0, read: 0, kin: 0, fall: 0, mercy: 0 }, gate: { ...C, x: 438, fx: -60, grab: 0, beg: 0 }, jail: { ...C, shut: 0 },
  back: { ...C, tell: 1, x: -70, rise: 0, take: 0 },
};
export const BEATS = chain(START, [
  ['已经大半天没有说话了', 'room', 7, { cx: 206, cy: 146, z: 0.95 }],
  ['两个人坐在屋子的两头', 'room', 6, { cx: 320, cy: 176, z: 2 }],
  ['别的门徒围着耶稣', 'room', 6, { cx: 206, cy: 160, z: 1.5 }],
  ['彼得竖起耳朵', 'room', 5, { look: 1, cx: 92, cy: 178, z: 2 }],
  ['耶稣朝门口招呼了一声', 'room', 7, { look: 0, kid: 0.5, cx: 80, cy: 170, z: 1.7 }],
  ['他让孩子站在他们中间', 'room', 7, { kid: 1, down: 1, cx: 206, cy: 166, z: 1.6 }],
  ['谁把自己放低', 'room', 6, { cx: 218, cy: 190, z: 2.4 }],
  ['没有人再问了', 'room', 7, { give: 1, cx: 312, cy: 192, z: 2.4 }],
  ['拴一块大磨石', 'deep', 8, { fall: 1, cx: 200, cy: 150, z: 1 }],
  ['彼得见过那种磨石', 'mill', 7, { cx: 200, cy: 170, z: 1.35 }],
  ['那就扔掉它', 'path', 8, { x: 262, cx: 170, cy: 160, z: 1.15 }],
  ['不可轻看这些小人物', 'guard', 8, { on: 1, cx: 200, cy: 142, z: 1.1 }],
  ['有一个人，养了一百只羊', 'flock', 6, { cx: 220, cy: 146, z: 0.85 }],
  ['傍晚他点数', 'flock', 7, { count: 1, cx: 230, cy: 170, z: 1.8 }],
  ['他把那九十九只留在山上', 'flock', 7, { x: -60, cx: 90, cy: 156, z: 1.1 }],
  ['他一边走一边喊', 'search', 7, { x: 150, cx: 180, cy: 140, z: 0.95 }],
  ['石头缝里有一声', 'search', 7, { x: 226, near: 1, cx: 288, cy: 190, z: 1.9 }],
  ['他把羊扛在肩膀上', 'home', 8, { x: 130, cx: 190, cy: 150, z: 1.2 }],
  ['然后他说到弟兄', 'roomTwo', 5, { cx: 318, cy: 172, z: 2.4 }],
  ['趁只有你和他两个人的时候', 'knock', 7, { x: 176, cx: 170, cy: 150, z: 1.05 }],
  ['不是先告诉别人', 'knock', 6, { cx: 204, cy: 172, z: 2.3 }],
  ['你就得回了你的弟兄', 'knock', 7, { open: 1, sit: 1, cx: 214, cy: 164, z: 1.5 }],
  ['就再带一两个人去', 'knockMore', 8, { two: 1, all: 1, cx: 150, cy: 150, z: 0.95 }],
  ['有两三个人奉我的名', 'gather', 7, { in: 1, cx: 200, cy: 164, z: 1.6 }],
  ['彼得从眼角看了看安得烈', 'roomTwo', 7, { look: 1, cx: 206, cy: 154, z: 1.05 }],
  ['彼得扳着手指算了算', 'roomAsk', 6, { px: 262, ask: 1, cx: 250, cy: 160, z: 1.7 }],
  ['他顿了一下', 'roomAsk', 6, { cx: 268, cy: 156, z: 2.6 }],
  ['不是到七次', 'roomAsk', 6, { cx: 224, cy: 156, z: 1.6 }],
  ['扳着手指算。手指', 'roomAsk', 5, { look: 1, cx: 262, cy: 170, z: 3 }],
  ['这个王要和他的仆人算账', 'court', 7, { cx: 200, cy: 140, z: 0.9 }],
  ['刚开始算，就有一个人', 'court', 7, { debt: 1, cx: 130, cy: 156, z: 1.4 }],
  ['管账的念出数目', 'court', 6, { read: 1, cx: 206, cy: 160, z: 2 }],
  ['他一个钱也拿不出来', 'court', 7, { kin: 1, cx: 90, cy: 164, z: 1.5 }],
  ['那仆人扑倒在地上', 'court', 6, { fall: 1, cx: 146, cy: 190, z: 1.9 }],
  ['都会还？他就是活上', 'court', 7, { cx: 280, cy: 130, z: 1.7 }],
  ['王放了他，把债也免了', 'court', 8, { mercy: 1, fall: 0, cx: 180, cy: 150, z: 1.1 }],
  ['那仆人走出大门', 'gate', 7, { x: 300, cx: 320, cy: 146, z: 1.1 }],
  ['路上迎面来了一个', 'gate', 6, { x: 214, fx: 140, cx: 180, cy: 150, z: 1.2 }],
  ['他一把抓住那人', 'gate', 6, { x: 184, grab: 1, cx: 166, cy: 160, z: 2.3 }],
  ['同伴趴在地上求他', 'gate', 6, { beg: 1, grab: 0, x: 200, cx: 176, cy: 188, z: 2 }],
  ['他把同伴拉走', 'jail', 7, { shut: 1, cx: 250, cy: 156, z: 1.25 }],
  ['别的同伴都看见了', 'back', 7, { cx: 180, cy: 148, z: 1.1 }],
  ['王把他叫回来', 'back', 7, { x: 118, rise: 1, cx: 220, cy: 146, z: 1.15 }],
  ['你不也应该怜悯你的同伴', 'back', 6, { cx: 284, cy: 124, z: 2 }],
  ['那仆人没有话说', 'back', 8, { take: 1, tell: 0.4, cx: 140, cy: 150, z: 1.05 }],
  ['耶稣看着他们', 'roomEnd', 6, { cx: 206, cy: 146, z: 1 }],
  ['孩子给的那颗石子', 'roomEnd', 6, { cx: 330, cy: 196, z: 3 }],
  ['在安得烈旁边坐了下来', 'roomEnd', 9, { px: 128, cx: 120, cy: 172, z: 1.8 }],
]);

const sets = (K) => {
  const { g } = K, F = GOSPEL_FOLK, S = bibleStage(K, { ...KINGS_FOLK, ...F, kingp: { ...FOLK.darius, top: '#7a3f6a', cloth: '#7a3f6a', shade: '#5c2e50' }, debtor: { ...F.taxman, top: '#a8683f', cloth: '#a8683f', shade: '#83502f', sash: '#e9c27a' }, fellow: { ...F.hired2, top: '#7f9a6a', cloth: '#7f9a6a', shade: '#617a4e', gown: 1 }, clerk: { ...F.scribe2, turban: '#e9e2d0', wrap: undefined }, kingg: { ...F.tguard }, bro1: { ...F.fatherb }, bro2: { ...F.bearer4, gown: 1 } }), X = gospelStage(S, K), G = kingsStage(S);
  const { poly, limb, box, oval, glow, fade, put, lens, person, cam, sky, flat, rock } = S, { tone, crowd, bowing } = X.A;
  const RIM = { rim: 0.5, rimC: LIGHT.rim }, br = (now, n = 0) => Math.sin(now * 1.3 + n) * 0.6, W1 = (n) => ((n % 1) + 1) % 1;
  const walks = (p, B, key, now) => (Math.abs((B.p[key] ?? p[key]) - p[key]) > 1.4 ? now * 7 : null);
  const sit = (w, x, y, face, now, o = {}) => person(w, x, y, { sit: 1, seat: 12, legs: 'cross', face, breath: br(now, x), ...o });
  const pebble = (x, y, k = 1) => { oval(x, y, 3.4 * k, 2.6 * k, '#e9dcc0'); oval(x - 0.8, y - 0.8, 1.2 * k, 0.8 * k, '#fff'); };

  /** 屋子：彼得在右头，安得烈在左头，中间是耶稣和别的门徒；孩子从门口进来 */
  function room({ now, p, B }) {
    const v = cam(p, now), f = HOUSE.floor, k = p.kid, kx = lerp(26, 218, ramp(k, 0.5, 1)), kw = k > 0.52 && k < 0.98, end = B.set === 'roomEnd', d = p.down; X.house(v, now, { time: 'day' });
    lens(v, 1, () => {
      X.jesus(188, f + 2, now, { h: LIGHT.stand, to: [30, 206], grip: B.set === 'room' ? Math.sin(Math.PI * cl(k * 2)) * 0.45 : 0, lean: B.set === 'room' ? -0.2 * Math.sin(Math.PI * cl(k * 2)) : 0 });
      for (const [w, x, y, face] of [['thomas', 134, f + 2, 1], ['james', 158, f - 2, 1], ['john', p.ask ? 306 : 246, f - 2, -1], ['levi', p.ask ? 336 : 274, f + 2, -1]]) person(w, x, y, { face, breath: br(now, x), nod: (Math.abs(kx - 218) < 40 ? 0.34 : 0.04) * d, ...RIM });
      const px = p.px, st = walks(p, B, 'px', now), away = p.look > 0.5 && !p.ask ? Math.sin(now * 0.9) : 0;
      sit('andrew', 84, f + 16, B.set === 'room' ? (p.look > 0.5 || d > 0.5 ? 1 : -1) : end || p.look > 0.5 && away > -0.4 ? 1 : p.ask ? 1 : -1, now, { nod: end && px < 160 ? 0 : 0.1 });
      const standing = st || p.ask > 0.5; if (standing) person('peter', px, f + 12, { face: -1, step: st, breath: br(now), h1: p.ask && !st ? [22, -70] : null, h2: p.ask && !st ? [17, -72 + Math.sin(now * 3) * 2] : null, nod: p.look > 0.5 ? 0.34 : 0, ...RIM });
      else sit('peter', px, f + 16, -1, now, { h1: p.give > 0.4 ? [24, -28] : null, nod: end && px > 300 ? 0.22 : p.look > 0.5 ? 0.02 : 0.1, ...(p.give > 0.4 ? RIM : {}) }); if (p.give > 0.85 && !standing) pebble(px - 25, f - 16, 1);
      const gv = ramp(p.give, 0, 0.7), cx = B.set === 'room' ? lerp(kx, 300, gv) : 222; if (B.set === 'room' && k < 0.1) { sit('child', kx, f + 6, 1, now, { k: 0.66, h1: [22, -8] }); for (let n = 0; n < 4; n++) pebble(kx + 14 + n * 6, f + 7); } else if (B.set === 'room') { person('child', cx, f + 12, { k: 0.66, face: 1, step: kw || (gv > 0.03 && gv < 0.97) ? now * 8 : null, h1: gv > 0.9 ? [30, -48] : [16, -44], breath: br(now, 5), ...RIM }); if (gv < 0.97) pebble(cx + 11, f - 18); } else { sit('child', 226, f + 20, 1, now, { k: 0.66, ...RIM, h1: [24, -8] }); for (let n = 0; n < 4; n++) pebble(240 + n * 7, f + 20 + (n % 2) * 2); }
    });
  }
  /** 深海里往下沉的磨石 */
  function deep({ now, p }) {
    const v = cam(p, now), k = p.fall; S.wash(['#5fa8bf', '#2f6f96', '#173f66', '#0a1f3c'], -140, 320);
    lens(v, 0.5, () => { for (let n = 0; n < 7; n++) { const x = -260 + n * 150 + Math.sin(now * 0.4 + n) * 12; poly([[x, -500], [x + 40, -500], [x - 20, 330], [x - 110, 330]], 'rgba(200,236,240,.07)'); } for (let n = 0; n < 5; n++) for (let m = 0; m < 4; m++) X.fish(-200 + ((n * 170 + now * 14 + m * 18) % 900), 40 + n * 34 + (m % 2) * 9, 0.5, 0, '#8fb4c4'); });
    lens(v, 0.8, () => poly([[-1500, 300], [-200, 286], [60, 268], [200, 280], [360, 264], [600, 288], [1900, 296], [1900, 900], [-1500, 900]], '#0d2a48'));
    lens(v, 1, () => { const y = lerp(-90, 206, k), x = 200 + Math.sin(now * 0.7) * 5; g.beginPath(); g.moveTo(x, y - 26); g.bezierCurveTo(x + 24, y - 70, x - 30, y - 100, x + 8 + Math.sin(now) * 6, y - 150); g.strokeStyle = '#c9a878'; g.lineWidth = 4; g.lineCap = 'round'; g.stroke(); put(x, y, 1, () => { oval(0, 14, 62, 22, '#6f675f'); box(-62, -6, 124, 20, '#857b72'); oval(0, -6, 62, 22, '#a59a8e'); oval(0, -7, 14, 6, '#3a3a44'); for (let n = 0; n < 9; n++) { const t = (n / 9) * 6.283; limb([[Math.cos(t) * 22, -6 + Math.sin(t) * 8], [Math.cos(t) * 52, -6 + Math.sin(t) * 18]], '#867b70', 2); } limb([[-8, -22], [0, -8], [8, -22]], '#c9a878', 4); }, 0.16 * Math.sin(now * 0.8)); for (let n = 0; n < 18; n++) { const u = W1(now * 0.35 + RN[n]); oval(x - 60 + RN[n + 30] * 120 + Math.sin(now * 2 + n) * 4, y - 20 - u * 170, 2 + RN[n + 9] * 3, 2 + RN[n + 9] * 3, `rgba(210,238,244,${0.6 * (1 - u)})`); } });
  }
  /** 驴拉磨 */
  function mill({ now }) {
    const v = cam({ cx: 200, cy: 170, z: 1.35 }, now); X.town(v, now, { crowd: 5 }); const t = now * 0.6, dx = Math.cos(t) * 112, front = Math.sin(t) > 0, dy = Math.sin(t) * 14;
    lens(v, 1, () => { const ass = () => { limb([[200, 186], [200 + dx * 0.86, 214 + dy]], '#7d5a3e', 5); S.donkey(200 + dx, 254 + dy, 1.15, now, { go: 1, face: Math.sin(t) > 0 ? -1 : 1, c: '#a8794f' }); }; if (!front) ass(); oval(200, 252, 60, 14, '#7f756b'); box(140, 238, 120, 14, '#8f857a'); oval(200, 238, 60, 14, '#b0a496'); poly([[176, 238], [186, 206], [214, 206], [224, 238]], '#9a8e82'); poly([[186, 206], [170, 176], [230, 176], [214, 206]], '#a99d90'); oval(200, 176, 30, 7, '#c9bdae'); oval(200, 176, 20, 4.6, '#e6bd58'); limb([[200, 178], [200, 156]], '#6b4a32', 5); for (let n = 0; n < 10; n++) oval(152 + n * 10, 244 + (n % 3) * 2, 3, 1.4, '#f1e4c0'); if (front) ass(); person('peter', 46, 244, { face: 1, breath: br(now), nod: 0.05 }); });
  }
  /** 把使人跌倒的东西扔下，瘸着腿往亮的地方走 */
  function path({ now, p, B }) {
    const v = cam(p, now), st = walks(p, B, 'x', now); sky('night', v, now, { sun: null, hills: ['#2a2f5c', '#20254a'], y: 190 }); lens(v, 0.4, () => { glow(430, 176, 260, 0.9, '255,226,160'); glow(430, 176, 110, 0.9, '255,246,214'); });
    lens(v, 1, () => { flat(226, '#2c2a48'); poly([[-900, 246], [900, 236], [900, 262], [-900, 276]], '#4a4460'); poly([[200, 243], [900, 236], [900, 262], [200, 268]], 'rgba(255,220,150,.25)');
      poly([[-60, 240], [36, 240], [22, 262], [-46, 262]], '#1a1024'); S.blaze(-12, 260, 60, 48, now); put(50, 262, 1, () => { poly([[-15, 0], [-18, -14], [-6, -24], [6, -24], [18, -14], [15, 0]], '#b98a4e'); limb([[-7, -23], [7, -23]], '#6b4a32', 3); X.coins(6, 0, 7, 1, 60); });
      const x = p.x; person('paralytic', x, 252, { face: 1, step: st && now * 4, lean: 0.12, h1: [24, -56], h2: [20, -50], breath: br(now), rim: 0.6, rimC: '255,226,160' }); limb([[x + 24, 196], [x + 26, 254]], '#8a5a34', 3.4); });
  }
  /** 小人物背后，各有一位使者 */
  function guard({ now, p }) {
    const v = cam(p, now), o = p.on; X.town(v, now, { time: 'night', lit: 0.5 }); X.dim(0.18);
    S.above(200, 60, 0.8 * o, now); lens(v, 1, () => { for (const [x, d] of [[92, 0], [196, 0.12], [300, 0.24]]) X.angel(x + 12, 236, now, { h: 128, a: ramp(o, d, d + 0.6) }); sit('child', 92, 254, 1, now, { k: 0.74, h1: [22, -8], rim: 0.6 * o, rimC: '224,234,255' }); for (let n = 0; n < 3; n++) pebble(110 + n * 7, 255); person('widowp', 196, 252, { face: 1, nod: 0.2, lean: 0.12, h1: [22, -52], breath: br(now, 1), rim: 0.6 * o, rimC: '224,234,255' }); S.staff(218, 252, 58); sit('blind', 300, 256, -1, now, { h1: [30, -30], rim: 0.6 * o, rimC: '224,234,255' }); X.basin(272, 258, 0.4); });
  }

  // ── 羊 ──
  const hillsIn = (v, now, time) => { sky(time, v, now, { sun: time === 'night' ? [300, 30, 13] : [70, 146, 20], hills: [tone('#a5907c', time), tone('#8f8a5c', time)], y: 178 }); lens(v, 0.6, () => { const q = [[-1500, 1100]]; for (let x = -1500; x <= 1900; x += 30) q.push([x, 200 - 26 * Math.sin(x * 0.006 + 1)]); q.push([1900, 1100]); poly(q, tone('#a3a062', time)); }); };
  function flock({ now, p, B }) {
    const v = cam(p, now), st = walks(p, B, 'x', now); hillsIn(v, now, 'dusk'); const Y = (x) => 236 - 0.06 * (x - 100);
    lens(v, 1, () => { poly([[-1500, 332], [1900, 128], [1900, 1300], [-1500, 1300]], tone('#b5b268', 'dusk')); for (let n = 0; n < 60; n++) { const x = -640 + RN[n] * 1500; limb([[x, Y(x) + 12 + RN[n + 60] * 50], [x + 2, Y(x) + 4 + RN[n + 60] * 50]], tone('#8f9a4c', 'dusk'), 1.8); }
      for (let n = 0; n < 60; n++) { const r = Math.floor(n / 15), x = 200 + (n % 15) * 30 + (r % 2) * 14 + RN[n] * 10; S.sheep(x, Y(x) + 2 + r * 13, 0.62 + r * 0.09, now + n, tone(n % 7 ? '#f2ead9' : '#e2d6be', 'dusk'), RN[n + 9] > 0.4 ? 1 : -1, RN[n + 20] > 0.5 ? 1 : 0); }
      const x = p.x, y = Y(x) + 18, c = p.count > 0.05 && !st; person('shepherd', x, y + 8, { face: st || x < 0 ? -1 : 1, step: st, h1: c ? [32, -72 + Math.sin(now * 4) * 5] : [20, -58], breath: br(now), nod: c ? 0.06 : 0 }); if (!c) S.staff(x + (st || x < 0 ? -20 : 20), y + 8, 74, 1); else S.staff(x - 12, y + 8, 74, 1); });
  }
  function search({ now, p, B }) {
    const v = cam(p, now), st = walks(p, B, 'x', now), n1 = p.near; hillsIn(v, now, 'night');
    lens(v, 1, () => { flat(228, '#34385c'); for (const [x, k] of [[-90, 2], [30, 1.2], [420, 3], [520, 2.2]]) rock(x, 244, k, '#5a5876', '#444260'); rock(356, 246, 3.4, '#565374', '#403e5c'); S.sheep(312, 254, 1.15, now, '#e9e4ee', -1); rock(300, 262, 0.9, '#625f80', '#4b4868'); rock(352, 262, 1.4, '#625f80', '#4b4868');
      const x = p.x, stop = !st; person('shepherd', x, 254, { face: 1, step: st, lean: n1 > 0.6 ? 0.4 : 0.1, h1: n1 > 0.6 ? [36, -48] : stop ? [16, -84] : [24, -64], h2: n1 > 0.6 ? [30, -40] : null, nod: n1 > 0.6 ? 0.16 : -0.05, breath: br(now), rim: 0.5, rimC: '190,205,250' }); if (n1 < 0.6) S.staff(x + 24, 254, 78, 1); else limb([[x - 34, 256], [x + 26, 252]], '#8a5a34', 3); });
    X.dim(0.1);
  }
  function home({ now, p, B }) {
    const v = cam(p, now), st = walks(p, B, 'x', now); hillsIn(v, now, 'dawn'); const b = st ? Math.abs(Math.sin(now * 6)) * 1.6 : 0;
    lens(v, 1, () => { flat(228, tone('#b5b268', 'dawn')); for (let n = 0; n < 60; n++) { const x = -640 + RN[n] * 1500; limb([[x, 246 + RN[n + 60] * 46], [x + 2, 238 + RN[n + 60] * 46]], tone('#8f9a4c', 'dawn'), 1.8); } for (let n = 0; n < 16; n++) S.sheep(-200 + n * 17, 236 + (n % 3) * 9, 0.7, now + n, '#f2ead9', 1, n % 3 ? 0 : 1); const x = p.x; S.sheep(x + 5, 181 - b, 1.55, now, '#f7f1e2', -1); person('shepherd', x, 252, { face: -1, step: st, nod: -0.12, h1: [12, -96], h2: [-10, -94], breath: br(now) }); });
  }

  // ── 弟兄 ──
  function knock({ now, p, B }) {
    const v = cam(p, now), more = B.set === 'knockMore', o = p.open, st = walks(p, B, 'x', now), s = p.sit; X.town(v, now, { time: 'dusk', open: o, lit: 0.8 });
    lens(v, 1, () => {
      const x = p.x; if (o > 0.25) person('bro2', more ? 244 : lerp(240, 232, s), more ? 234 : lerp(232, 248, s), { face: -1, breath: br(now, 2), nod: more ? 0.06 : 0.1, h1: more ? [16, -58] : s > 0.7 ? [26, -66] : null, h2: more ? [13, -52] : null, lean: more ? -0.06 : 0.05 });
      person('bro1', more ? x : lerp(x, 190, s), 248, { face: 1, step: st, breath: br(now), h1: more ? [28, -58] : s > 0.7 ? [27, -64] : !st && o < 0.1 ? [27 + Math.max(0, Math.sin(now * 6)) * 5, -74] : null, nod: 0.06 });
      if (more) { const t = p.two, a = p.all, m = t < 0.97 ? now * 7 : null; for (const [w, x1, d] of [['zebedee', 138, 0], ['man2', 104, 0]]) person(w, lerp(x1 - 200, x1, ramp(t, d, 0.6)), 250, { face: 1, step: ramp(t, d, 0.6) < 0.97 ? now * 7 : null, breath: br(now, x1), h1: [18, -50] }); for (const [w, x1] of [['widowp', 60], ['farmer', 26], ['woman2', -8], ['elder', -42]]) person(w, lerp(x1 - 260, x1, ramp(a, 0.5, 1)), 254, { face: 1, step: ramp(a, 0.5, 1) < 0.97 && m ? now * 7 + x1 : null, breath: br(now, x1) }); }
    });
  }
  /** 两三个人坐在一起，光在中间 */
  function gather({ now, p }) {
    const v = cam(p, now), f = HOUSE.floor; X.house(v, now, { time: 'night', lit: 0.4 }); X.dim(0.2 * (1 - p.in));
    lens(v, 1, () => { X.jesus(204, f + 6, now, { h: LIGHT.sit + 8, a: ramp(p.in, 0.2, 1) }); const o = { rim: 0.6 * p.in, rimC: LIGHT.rim, h1: [20, -44], h2: [17, -42], nod: 0.18 }; sit('bro1', 136, f + 14, 1, now, o); sit('bro2', 270, f + 14, -1, now, o); sit('widowp', 306, f + 8, -1, now, o); });
  }

  // ── 王和仆人 ──
  const king = (now, o = {}) => person('kingp', COURT.seat, COURT.dais, { face: -1, sit: 1, seat: COURT.sitH, breath: br(now), h1: [22, -54], ...o });
  const clerk = (now, o = {}) => { person('clerk', 212, 224, { face: -1, breath: br(now, 3), h1: [28, -62], h2: [20, -58], nod: 0.14, ...o }); X.A.scroll(184, 162, 0.9, 1, 0.1); };
  function court({ now, p }) {
    const v = cam(p, now), d = p.debt, fl = p.fall, m = p.mercy; G.court(v, now, { time: 'day' });
    lens(v, 1, () => {
      king(now, m > 0.05 ? { h1: [34, lerp(-54, -66, m)], h2: [28, lerp(-40, -60, m)], lean: 0.18 * m, nod: 0.05 } : fl > 0.5 ? { nod: 0.18, lean: 0.1, h1: [18, -56] } : {}); clerk(now, m > 0.5 ? { h1: [16, -48], nod: 0 } : {});
      if (p.read > 0.1) { g.beginPath(); g.moveTo(176, 170); g.quadraticCurveTo(168, 170 + 44 * p.read, 180, 170 + 66 * p.read); g.lineTo(200, 170 + 66 * p.read); g.quadraticCurveTo(190, 170 + 40 * p.read, 196, 168); g.closePath(); g.fillStyle = '#f0e2bd'; g.fill(); for (let n = 0; n < 6; n++) if (p.read > n / 6) limb([[180, 180 + n * 9], [190, 180 + n * 9]], 'rgba(110,80,56,.45)', 1.2); }
      const x = lerp(-120, 118, d), mv = d > 0.02 && d < 0.97; for (const [w, u] of [['kingg', 34]]) person(w, x + u, 244, { face: 1, step: mv ? now * 7 : null, breath: br(now, 4) }); if (d > 0.01) (fl > 0.04 ? bowing('debtor', x + 4, 252, fl, { face: 1, breath: br(now), h1: m > 0.5 ? [22, -60] : undefined }) : person('debtor', x + 4, 252, { face: 1, step: mv ? now * 6 : null, nod: 0.18, breath: br(now) }));
      if (p.kin > 0.01) { const u = lerp(-190, 0, p.kin), kv = p.kin < 0.97 ? now * 7 : null; person('mourner', 68 + u, 250, { face: 1, step: kv, breath: br(now, 5), nod: 0.2 * (1 - m), h1: [14, -78] }); person('girl', 42 + u, 252, { k: 0.72, face: 1, step: kv, breath: br(now, 6) }); person('boy', 18 + u, 254, { k: 0.62, face: 1, step: kv, breath: br(now, 7) }); if (m < 0.5) person('kingg', -14 + u, 246, { face: 1, step: kv, breath: br(now, 8) }); }
      for (const [w, u] of [['fellow', -70], ['bearer3', -104]]) person(w, u, 246, { face: 1, breath: br(now, u) });
    });
  }
  function gate({ now, p, B }) {
    const v = cam(p, now), st = walks(p, B, 'x', now), fs = walks(p, B, 'fx', now), a = p.grab, b = p.beg; G.wall(v, now, { time: 'day', vines: 1 });
    lens(v, 1, () => {
      const x = p.x, fx = p.fx; if (fx > -50 || fs) b > 0.04 ? person('fellow', fx, 250, { sit: b, seat: lerp(30, 18, b), legs: b > 0.5 ? 'cross' : 'front', face: 1, lean: 0.3 * b, nod: -0.3 * b, h1: [30, -48], h2: [26, -44], breath: br(now) }) : person('fellow', fx, 250, { face: 1, step: fs, breath: br(now), lean: -0.2 * a, h1: a > 0.3 ? [22, -76] : null, h2: a > 0.3 ? [18, -72] : null, nod: -0.16 * a });
      person('debtor', x, 250, { face: -1, step: st, breath: br(now, 2), h1: a > 0.05 ? [lerp(8, 39, a), lerp(-44, -83, a)] : b > 0.5 ? [12, -44] : null, h2: a > 0.05 ? [lerp(4, 33, a), lerp(-44, -79, a)] : null, lean: 0.2 * a, nod: b > 0.5 ? 0.14 : x > 280 ? -0.2 : 0 });
      if (b > 0.3) for (const [w, u] of [['bearer3', -12], ['servant', -46]]) person(w, u, 246, { face: 1, breath: br(now, u), h1: [15, -80] });
    });
  }
  function jail({ now, p }) {
    const v = cam(p, now), s = p.shut; X.A.prison(v, now, { torch: 1, open: 1 - ramp(s, 0.4, 0.9) });
    lens(v, 1, () => { sit('fellow', 112, 240, 1, now, { h1: [22, -34], nod: 0.2 }); X.A.chainOf(72, 154, 100, 210, 10); const u = ramp(s, 0.05, 0.6); person('debtor', lerp(232, 306, u), 241, { face: u > 0.9 ? -1 : 1, step: u > 0.03 && u < 0.97 ? now * 7 : null, breath: br(now), a: 1 }); if (u > 0.9) { for (let n = 0; n < 8; n++) limb([[293 + 3 + n * 9.7, 88], [293 + 3 + n * 9.7, 230]], '#8a8590', 3.6); for (const y of [94, 158, 222]) limb([[293, y], [367, y]], '#6c6876', 5); box(351, 150, 14, 17, '#b08a4a', 2); } });
  }
  function back({ now, p, B }) {
    const v = cam(p, now), st = walks(p, B, 'x', now), t = p.take, r = p.rise; G.court(v, now, { time: 'dusk' });
    lens(v, 1, () => {
      king(now, r > 0.05 ? { sit: 1 - r, h1: [36, lerp(-54, -78, r)], lean: 0.08, nod: 0.05 } : { nod: 0.12, lean: 0.12 }); clerk(now);
      const x = lerp(p.x, 34, ramp(t, 0.35, 1)), out = t > 0.35; if (p.x > -60) { person('debtor', x, 252, { face: out ? -1 : 1, step: st || (out && t < 0.98 ? now * 5 : null), nod: 0.16, breath: br(now), h1: !out && t < 0.3 && !st ? [16, -46] : null }); if (t > 0.02) for (const u of [-30, 32]) person('kingg', lerp(-160, 0, ramp(t, 0, 0.35)) + x + u, 246, { face: out ? -1 : 1, step: t < 0.98 ? now * 6 + u : null, h1: out ? [20, -60] : null }); }
      const away = r > 0.3 ? 1 : 0; for (const [w, u, n] of [['bearer3', 150, 0], ['servant', 112, 1], ['maid', 76, 2]]) { const q = lerp(u, u - 150 - n * 6, r); person(w, q, 242, { face: 1, breath: br(now, u), step: r > 0.03 && r < 0.97 ? -now * 6 : null, h1: away ? null : n === 0 ? [30, -68] : [14, -56], nod: 0.1 }); }
    });
  }
  return { room, roomTwo: room, roomAsk: room, roomEnd: room, mill, deep, path, guard, flock, search, home, knock, knockMore: knock, gather, court, gate, jail, back };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
