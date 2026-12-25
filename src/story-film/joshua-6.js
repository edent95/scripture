// 《约书亚记》第 6 章，「讲成故事」的写法：绕城七天，一句话也不许出来；第七天喊一声，墙塌了；墙里那扇系着红绳的窗，誓守住了。
// 上帝说话只用上面来的光。城被灭只画尘土、空了的城、远处的烟。布景在 joshua-stage.js（城墙、营地、约柜），这里只加绕城的长队、墙头、废墟边上这几个。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';
import { JOSHUA_FOLK, JERICHO, joshuaStage } from './joshua-stage.js';

const LOOP = { cx: 200, cy: 170, z: 1, dust: 0 };
const WALK = { cx: 0, cy: 170, z: 1.1, go: 1 };
const CALL = { cx: 200, cy: 170, z: 1, turn: 0, hand: 0 };
const START = {
  plain: { cx: 170, cy: 160, z: 1, look: 1, light: 0, ask: 0, x: 150 }, wall: { cx: 60, cy: 120, z: 0.9, look: 0, light: 0, ask: 0, x: 150 }, wallN: { cx: 60, cy: 150, z: 1.2, look: 0, light: 0, ask: 0, x: 150 }, tell: { cx: 170, cy: 150, z: 1, look: 0.4, light: 0.6, ask: 0, x: 150 },
  plan: { ...LOOP, z: 0.8 }, ark: { cx: 200, cy: 150, z: 1.2 }, brief: { cx: 200, cy: 170, z: 1, hush: 0, many: 0 }, line: { ...WALK, go: 0, cx: 250, z: 1.4 },
  brief2: { cx: 160, cy: 160, z: 1.3, hush: 0, many: 1 },
  top: { cx: 200, cy: 150, z: 1, laugh: 0 }, top2: { cx: 220, cy: 170, z: 1.3, laugh: 0 }, walk: WALK, under: { cx: 200, cy: 180, z: 1.3, up: 0 }, loopE: LOOP, campN: { cx: 200, cy: 160, z: 1 }, dawnArk: { ...WALK, cx: 0, z: 1.3 },
  close: { cx: 170, cy: 130, z: 1.4, look: 0.3, light: 0, ask: 0, x: 150 }, campQ: { cx: 160, cy: 160, z: 1.2 },
  wake: { cx: 200, cy: 170, z: 1.2 }, seven: { ...LOOP, z: 1.2 }, dusty: { ...WALK, cx: 220, z: 1.8 }, call: CALL, call2: { ...CALL, turn: 1 }, cord: { cx: 262, cy: 110, z: 1.6 }, vessels: { cx: 200, cy: 170, z: 1.2 }, horns: { ...WALK, go: 0, cx: 250, z: 1.6 }, shout: { cx: 200, cy: 190, z: 1.1, up: 0 },
  fall: { cx: 200, cy: 120, z: 0.75, fall: 0 }, climb: { cx: 160, cy: 170, z: 1 }, after: { cx: 200, cy: 150, z: 1.1 },
  send: { cx: 200, cy: 170, z: 1.1 }, stand: { cx: 230, cy: 140, z: 0.9 }, room: { cx: 110, cy: 170, z: 1.1, door: 0 }, out: { cx: 200, cy: 170, z: 1.1 }, camp: { cx: 180, cy: 160, z: 1, eve: 0, sit: 0 }, campL: { cx: 160, cy: 190, z: 1.4, eve: 1, sit: 1 }, burn: { cx: 200, cy: 160, z: 1.1 },
  oath: { cx: 200, cy: 160, z: 1 }, gate: { cx: 200, cy: 180, z: 1.1 }, fame: { cx: 230, cy: 150, z: 1 }, night: { cx: 160, cy: 160, z: 1.1, x: 60 }, dark: { cx: 200, cy: 170, z: 1 },
};
export const BEATS = chain(START, [
  ['耶利哥的城门关着', 'wall', 7, { cx: 40, cy: 160, z: 1.25 }],
  ['约书亚光着脚站在平地上', 'plain', 7, { cx: 210, cy: 172, z: 1.15, look: 1 }],
  ['墙又高又厚', 'wall', 5, { cx: 156, cy: 120, z: 0.95 }],
  ['墙上有一扇窗，窗口系着', 'wall', 7, { cx: 258, cy: 62, z: 2.2 }],
  ['耶和华对约书亚说话了', 'wallN', 7, { cx: 158, cy: 140, z: 1.15, light: 1, look: 1 }],
  ['约书亚看了看城门', 'wallN', 5, { cx: 230, cy: 184, z: 1.5, light: 0.4, look: 1 }],
  ['接着，他听到了要做的事', 'plan', 8, { cx: 200, cy: 160, z: 1.15 }],
  ['队伍里要抬着约柜', 'ark', 7, { cx: 200, cy: 170, z: 1.7 }],
  ['走几圈，喊一声，墙就塌了', 'tell', 6, { cx: 158, cy: 160, z: 1.7, light: 0, look: 1, ask: 1 }],
  ['他把祭司叫来', 'brief', 7, { cx: 200, cy: 176, z: 1.35 }],
  ['队伍排好了', 'line', 8, { cx: 120, cy: 160, z: 0.72 }],
  ['还有最后一条', 'brief2', 7, { cx: 160, cy: 166, z: 1.6, hush: 1 }],
  ['要忍到哪一天呢', 'brief2', 6, { cx: 200, cy: 170, z: 1.05 }],
  ['第一天，他们出发了', 'top', 7, { cx: 200, cy: 160, z: 1.2 }],
  ['羊角号一直在响', 'walk', 8, { cx: 262, cy: 178, z: 1.3 }],
  ['走到那扇窗底下', 'under', 8, { cx: 226, cy: 120, z: 0.95, up: 1 }],
  ['绕完一圈，他们就回营', 'loopE', 6, { cx: 200, cy: 170, z: 0.85 }],
  ['第二天，约书亚一早起来', 'dawnArk', 6, { cx: 10, cy: 180, z: 1.5 }],
  ['第三天。第四天', 'top2', 7, { cx: 190, cy: 170, z: 1.7, laugh: 1 }],
  ['约书亚边走边看那道墙', 'close', 6, { cx: 158, cy: 140, z: 1.5, look: 1, x: 170 }],
  ['第六天夜里，营里很静', 'campN', 7, { cx: 230, cy: 160, z: 1.25 }],
  ['第七天，天刚亮', 'wake', 5, { cx: 200, cy: 170, z: 1 }],
  ['一圈。两圈。三圈', 'seven', 7, { cx: 200, cy: 176, z: 0.95, dust: 0.3 }],
  ['尘土扬起来，落在每个人脸上', 'dusty', 7, { cx: -20, cy: 176, z: 1.7 }],
  ['第七圈，祭司吹起了号', 'call', 6, { cx: 230, cy: 160, z: 1.05, turn: 1 }],
  ['大家等了七天的那个词', 'call', 7, { cx: 262, cy: 172, z: 1.9, hand: 1 }],
  ['他举起一只手', 'cord', 7, { cx: 262, cy: 60, z: 2.4 }],
  ['金银和铜铁的器具呢', 'vessels', 6, { cx: 200, cy: 200, z: 1.7 }],
  ['号声又响了', 'horns', 4.5, { cx: 236, cy: 156, z: 2.2 }],
  ['一起喊了出来', 'shout', 5, { cx: 200, cy: 170, z: 1.25, up: 1 }],
  ['城墙就在原处塌下。」', 'fall', 7, { cx: 190, cy: 130, z: 0.8, fall: 1 }],
  ['尘土往上升，遮住了太阳', 'climb', 7, { cx: 200, cy: 160, z: 0.85 }],
  ['那一天，以色列人用刀', 'after', 7, { cx: 200, cy: 150, z: 0.85 }],
  ['约书亚叫来那两个年轻人', 'send', 7, { cx: 200, cy: 172, z: 1.5 }],
  ['喇合的房子就建在城墙里', 'stand', 7, { cx: 256, cy: 110, z: 1.35 }],
  ['门开了。喇合站在那里', 'room', 7, { cx: 130, cy: 170, z: 1.35, door: 1 }],
  ['他们跨过满地的石头往外走', 'out', 8, { cx: 200, cy: 180, z: 1.4 }],
  ['两个年轻人把他们一家安置在', 'camp', 6, { cx: 170, cy: 160, z: 1.05 }],
  ['身后，以色列人放火', 'burn', 7, { cx: 200, cy: 170, z: 1.3 }],
  ['喇合没有城可以回了', 'campL', 7, { cx: 130, cy: 200, z: 1.75 }],
  ['约书亚站在废墟前', 'oath', 7, { cx: 200, cy: 164, z: 1.3 }],
  ['他要用长子立这城的根基', 'gate', 7, { cx: 200, cy: 196, z: 1.5 }],
  ['耶和华与约书亚同在', 'fame', 7, { cx: 200, cy: 150, z: 1.2 }],
  ['晚上，他从营里走过', 'night', 8, { cx: 170, cy: 170, z: 1.35, x: 190 }],
  ['有一顶帐篷，灯早早就灭了', 'dark', 7, { cx: 206, cy: 190, z: 1.5 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, JOSHUA_FOLK), J = joshuaStage(S, K), { poly, limb, box, oval, glow, fade, lens, person, cam, blaze, rock, flat, tent } = S, FL = JERICHO.floor;
  const br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.6, mod = (x, n) => ((x % n) + n) % n;
  const dim = (a, c = '10,12,42') => { if (a > 0.01) { g.fillStyle = `rgba(${c},${a})`; g.fillRect(-1700, -900, 4000, 2600); } };
  const spear = (x, y, h = 128) => { limb([[x, y], [x, y - h]], '#8a5a34', 3); poly([[x - 4, y - h + 2], [x, y - h - 15], [x + 4, y - h + 2]], '#d3d8da'); };
  const ARMED = ['officer', 'eastman', 'man', 'eastman', 'officer', 'man'], PR = ['priest1', 'priest2', 'priest3', 'priest4'];
  /** 羊角号，描了深边，在浅色的墙前面也看得见；吹口在 (x, y)，朝前上方 */
  const horn = (x, y, k = 1, face = 1, rot = -0.3) => J.horn(x, y, face, k, rot);
  /** 吹号的祭司 */
  const blower = (who, x, y, now, { go = 1, o = 0, k = 1, up = 1 } = {}) => { person(who, x, y, { k, face: 1, step: go ? now * 5.4 + o : null, nod: -0.12 * up, h1: [lerp(16, 24, up), lerp(-58, -88, up)], h2: [lerp(10, 17, up), lerp(-54, -86, up)], breath: br(now, o) }); horn(x + 13 * k, y - (up > 0.5 ? 95 : 60) * k - (go ? Math.abs(Math.cos(now * 5.4 + o)) * 1.6 : 0), k); };
  /** 一整条队伍，约柜在 X；只画镜头看得见的 */
  const column = (X, v, now, { go = 1, up = 1, y = FL + 4 } = {}) => {
    const see = (x, m = 30) => Math.abs(x - v.cx) < 470 / v.z + m;
    for (let n = 0; n < 6; n++) { const x = X - 156 - n * 42; if (see(x)) { spear(x + 15, y + (n % 2) * 4 - 6); person(ARMED[(n + 2) % 6], x, y + (n % 2) * 4, { face: 1, step: go ? now * 5.4 + n * 1.3 : null, h1: [15, -62], breath: br(now, n) }); } }
    if (see(X, 110)) J.arkTeam(X, y, now, { go, shine: 0.45 });
    for (let n = 6; n >= 0; n--) { const x = X + 140 + n * 52; if (see(x)) blower(PR[(n * 3 + 1) % 4], x, y + (n % 2) * 4, now, { go, o: n * 1.1, up }); }
    for (let n = 0; n < 6; n++) { const x = X + 530 + n * 42; if (see(x)) { spear(x + 15, y + (n % 2) * 4 - 6); person(ARMED[n], x, y + (n % 2) * 4, { face: 1, step: go ? now * 5.4 + n * 1.7 : null, h1: [15, -62], breath: br(now, n) }); } }
  };
  /** 沿着城墙走的队伍：镜头跟着约柜走 */
  const parade = (time, men = 4, extra) => ({ s, now, p }) => { const X = 60 + s * 26 * (p.go > 0.5 ? 1 : 0), v = cam({ ...p, cx: X + p.cx }, now); J.jericho(v, now, { time, cord: 1, men }); lens(v, 1, () => { column(X, v, now, { go: p.go > 0.5 }); if (extra) extra(X, v, now); }); };

  // ── 从高处看：一圈人绕着城 ──
  const RING = Array.from({ length: 96 }, (_, n) => ({ o: n * 0.056, kind: n < 34 ? 'arm' : n < 41 ? 'horn' : n === 43 ? 'ark' : n > 41 && n < 46 ? '' : 'rear', r: RN[n] })).filter((q) => q.kind);
  const circle = (time, { far = 0.86, speed = 0.13 } = {}) => ({ now, p }) => {
    const v = cam(p, now); J.air(v, now, time, { y: 150 }); lens(v, 0.6, () => { flat(150, J.tone('#c2a86e', time)); for (let n = -9; n < 15; n++) S.palm(n * 80 + RN[n + 20] * 40, 158 + RN[n + 40] * 6, 0.22, now); });
    lens(v, 1, () => {
      flat(166, J.tone('#c9ab70', time)); g.beginPath(); g.ellipse(200, 208, 206, 47, 0, 0, TAU); g.strokeStyle = J.tone('#b08d58', time); g.lineWidth = 24; g.stroke();
      const at = RING.map((q) => { const a = 1.9 - now * speed + q.o, y = Math.sin(a); return { ...q, x: 200 + Math.cos(a) * 206, y: 208 + y * 47, k: lerp(0.42, 0.78, (y + 1) / 2), f: y > 0 ? 1 : -1, front: y > 0 }; }).sort((a, b) => a.y - b.y);
      const one = (q) => { if (q.kind === 'ark') { J.H.ark(q.x, q.y - 13 * q.k, 0.36 * q.k, { shine: 0.9, pole: 90 }); for (const u of [-30, 30]) J.wee(q.x + u * q.k, q.y, q.k, '#f1ead8', now, { walk: 1, face: q.f, time }); return; } J.wee(q.x, q.y + (q.r - 0.5) * 8, q.k, q.kind === 'horn' ? '#fbf5e6' : ['#8c4f3a', '#b98a4a', '#6f7f5a', '#5f7a86'][Math.floor(q.r * 4)], now + q.r, { walk: 1, face: q.f, spear: q.kind !== 'horn', robe: q.kind === 'horn', time }); if (q.kind === 'horn') limb([[q.x + q.f * 4 * q.k, q.y - 25 * q.k], [q.x + q.f * 13 * q.k, q.y - 30 * q.k]], '#e6cf9a', 2.4 * q.k); };
      at.filter((q) => !q.front).forEach(one); J.farJericho(200, 214, far, time); at.filter((q) => q.front).forEach(one);
      if (p.dust > 0.02) for (let n = 0; n < 16; n++) { const a = (n / 16) * TAU - now * speed, u = Math.sin(now * 0.8 + n); oval(200 + Math.cos(a) * 214, 206 + Math.sin(a) * 47 - 5 + u * 2, 30, 9, `rgba(226,190,140,${0.5 * p.dust})`); }
    });
  };

  // ── 墙前面 ──
/** 城墙近处，没有人 */
  const wall = (time = 'day') => ({ now, p }) => { const v = cam(p, now); J.jericho(v, now, { time, cord: 1, men: 4 }); };
  /** 约书亚站在平地上，城在远处 */
  const plain = (time = 'day') => ({ now, p }) => { const v = cam(p, now); J.air(v, now, time); lens(v, 0.7, () => { flat(206, J.tone('#bda770', time)); J.farJericho(330, 214, 1.15, time); }); lens(v, 1, () => { flat(228, J.tone('#cdae74', time)); for (let n = 0; n < 26; n++) oval(-500 + RN[n + 2] * 1400, 238 + RN[n + 60] * 80, 14 + RN[n + 90] * 20, 2.4, 'rgba(118,84,46,.17)'); }); lens(v, 1, () => { if (p.light > 0.02) S.above(p.x, FL, p.light, now); for (const u of [30, 48]) { oval(p.x + u, FL + 6, 9, 3, '#6b4028'); limb([[p.x + u - 5, FL + 4], [p.x + u + 1, FL], [p.x + u + 6, FL + 5]], '#8a5a34', 1.6); } person('joshua', p.x, FL + 2, { face: p.look > 0.5 ? 1 : -1, nod: -0.4 * p.look, h1: p.ask > 0.05 ? [lerp(6, 13, p.ask), lerp(-40, -74, p.ask)] : null, breath: br(now) }); }); };
  /** 营地里的众人 */
  const crowd = (now, x0, x1, y, n, time, seed = 0, face = -1) => J.folk(x0, x1, y, n, now, { k: Math.max(1.8, Math.min(2.9, Math.round(0.6 * (y - 200)) / 10)), time, seed, face, spread: 14 });

  // ── 墙头 ──
  const top = ({ now, p }) => {
    const v = cam(p, now); J.air(v, now, 'day', { y: 150 }); lens(v, 0.5, () => { flat(150, '#c2a86e'); for (let n = -9; n < 16; n++) S.palm(n * 74 + RN[n + 20] * 40, 160 + RN[n + 40] * 6, 0.22, now); for (let n = -6; n < 11; n++) tent(n * 60 + 20, 172, 0.17, 0); });
    lens(v, 0.72, () => { flat(176, '#c9ab70'); const L = mod(now * 13, 26); for (let n = -30; n < 34; n++) { const x = 60 + n * 13 + L, m = mod(n - Math.floor(now * 13 / 26) * 2, 54); if (m === 27) J.H.ark(x, 196, 0.17, { shine: 0.8, pole: 90 }); else if (m < 25 || m > 29) J.wee(x, 201 + (n % 2) * 5, 0.52, m > 29 && m < 37 ? '#fbf5e6' : ['#8c4f3a', '#b98a4a', '#6f7f5a', '#5f7a86'][mod(n * 3, 4)], now, { walk: 1, spear: !(m > 29 && m < 37) }); } });
    lens(v, 1, () => {
      const L = p.laugh, h = Math.sin(now * 9) * 1.6 * L; person('cguard', 96, 292, { face: 1, nod: 0.16, h1: [26, -79], breath: br(now) }); spear(70, 290, 140);
      person('man2', 176, 294, { face: 1, nod: lerp(0.2, -0.32, L), lean: -0.12 * L, h1: [lerp(24, 30, L), lerp(-80, -104, L) + h], h2: [20, -80], breath: h });
      person('cguard', 262, 292, { face: -1, nod: 0.12 - 0.3 * L, lean: -0.1 * L, h1: [26, -80], breath: h }); person('woman2', 336, 294, { face: -1, nod: 0.12, breath: br(now, 2) });
      box(-1500, 236, 3400, 900, '#c9995f'); box(-1500, 234, 3400, 5, '#e2bd86'); for (let n = -30; n < 40; n++) box(n * 46 - 4, 216, 27, 24, '#c9995f', 1); for (let n = -30; n < 40; n++) box(n * 46 - 4, 214, 27, 4, '#e2bd86', 1); for (let n = 0; n < 60; n++) limb([[-640 + n * 28, 252 + (n % 4) * 12], [-624 + n * 28, 252 + (n % 4) * 12]], 'rgba(96,58,34,.25)', 2);
    });
  };
  /** 夜里的营 */
  const campN = ({ now, p }) => { const v = cam(p, now); J.gilgal(v, now, { time: 'night' }); lens(v, 1, () => { person('spy1', 118, 250, { face: 1, sit: 1, seat: 14, legs: 'cross', nod: 0.2, breath: br(now) }); person('spy2', 188, 250, { face: -1, sit: 1, seat: 14, legs: 'cross', nod: 0.35, breath: br(now, 1) }); person('joshua', 250, 244, { face: 1, nod: -0.05, breath: br(now, 2) }); dim(0.08); }); };
  /** 城外、营外：喇合一家待的地方 */
  const outside = ({ now, p, B }) => {
    const v = cam(p, now), T = 'dusk'; J.air(v, now, T); lens(v, 0.5, () => { flat(194, J.tone('#bda770', T)); glow(300, 176, 110, 0.7, '255,130,60'); J.farJericho(300, 199, 0.62, T, { fall: 1 }); for (const u of [-50, -10, 30, 58]) blaze(300 + u, 198, 15, 20 + (u % 7), now + u); J.plume(290, 182, 1.7, now, 1); J.plume(330, 186, 1.3, now + 4, 1); });
    lens(v, 0.8, () => { flat(210, J.tone('#c4a76e', T)); for (let n = -7; n < 3; n++) tent(n * 100 - 10, 222 + (n % 2) * 3, 0.55, 0.8, J.tone('#6a5058', T), J.tone('#3f3440', T)); });
    lens(v, 1, () => {
      flat(228, J.tone('#cdae74', T)); const q = p.sit > 0.5; oval(170, 256, 200, 14, 'rgba(255,190,110,.14)'); tent(410, 238, 0.86, 0, J.tone('#8a6a52', T), J.tone('#5b4436', T)); for (const [x, y, k] of [[226, 250, 0.7], [246, 254, 0.55]]) S.jar(x, y, k); oval(272, 249, 17, 9, J.tone('#8f9a5a', T));
      if (q) { limb([[156, 258], [184, 252]], '#4a3024', 5); limb([[158, 251], [182, 259]], '#4a3024', 5); blaze(170, 254, 20, 24, now); person('rahab', 126, 256, { face: 1, sit: 1, seat: 14, legs: 'cross', nod: 0.1, h1: [32, -36], h2: [28, -32], breath: br(now) }); person('woman', 78, 252, { face: 1, lean: 0.55, h1: [37, -36], h2: [32, -34], breath: br(now, 1) }); oval(117, 215, 9, 4.4, '#e6b968'); person('elder', 222, 258, { face: -1, sit: 1, seat: 14, legs: 'cross', nod: 0.2, breath: br(now, 2) }); person('child', 256, 258, { k: 0.7, face: -1, sit: 1, seat: 14, legs: 'cross', breath: br(now, 3) }); }
      else { person('spy1', 84, 250, { face: 1, h1: [30, -62], breath: br(now) }); person('spy2', 54, 254, { face: 1, breath: br(now, 1) }); person('rahab', 146, 252, { face: 1, nod: 0.1, h1: [16, -56], h2: [14, -52], breath: br(now, 2) }); J.redCord(162, 198, 26, now, 2.4); person('elder', 184, 256, { face: -1, nod: 0.2, breath: br(now, 3) }); person('woman2', 214, 254, { face: -1, nod: 0.1, breath: br(now, 4) }); person('child', 240, 256, { k: 0.7, face: -1, breath: br(now, 5) }); }
    });
  };
  /** 约书亚转过身，对着百姓 */
  const call = ({ now, p }) => { const v = cam(p, now); J.jericho(v, now, { time: 'day', cord: 1, men: 2 }); lens(v, 1, () => { crowd(now, -260, 150, 236, 12, 'day', 11, 1); [['officer', 48], ['man', 92], ['eastman', 136], ['spy2', 180]].forEach(([w, x], i) => { spear(x - 14, 250); person(w, x, 254 + (i % 2) * 4, { face: 1, breath: br(now, i) }); }); blower('priest2', 340, 250, now, { go: 0, up: 1 }); blower('priest3', 402, 254, now, { go: 0, up: 1, o: 1 }); person('joshua', 268, 252, { face: p.turn > 0.5 ? -1 : 1, nod: -0.1 * p.hand, h1: p.hand > 0.05 ? [lerp(6, 25, p.hand), lerp(-40, -104, p.hand)] : null, h2: p.hand > 0.05 ? [lerp(-5, -20, p.hand), lerp(-40, -84, p.hand)] : null, breath: br(now) }); S.dust(250, now, 0.14); }); };
  /** 一地的金银铜铁 */
  const vessels = (time, lit) => ({ now, p }) => {
    const v = cam(p, now); J.air(v, now, time); if (lit) { lens(v, 0.5, () => { flat(194, J.tone('#bda770', time)); glow(210, 170, 130, 0.8, '255,130,60'); J.farJericho(210, 199, 0.8, time, { fall: 1 }); for (const u of [-70, -34, 4, 40, 72]) blaze(210 + u, 198, 18, 26 + (u % 9), now + u); J.plume(180, 176, 2, now, 1); J.plume(240, 180, 1.7, now + 4, 1); }); } else lens(v, 0.6, () => { flat(200, '#c4a76e'); for (let n = -6; n < 10; n++) tent(n * 96, 212, 0.4, 0); });
    lens(v, 1, () => {
      flat(224, J.tone('#cdae74', time)); if (lit) { person('priest1', 92, 248, { face: 1, nod: 0.25, h1: [32, -44], h2: [28, -42], breath: br(now) }); person('priest4', 318, 248, { face: -1, nod: 0.25, h1: [30, -50], h2: [26, -48], breath: br(now, 2) }); }
      poly([[112, 262], [138, 236], [272, 236], [298, 262]], J.tone('#4f6f9f', time)); limb([[112, 262], [298, 262]], '#e0b860', 3);
      const cup = (x, y, k, c, d) => { poly([[x - 11 * k, y - 24 * k], [x + 11 * k, y - 24 * k], [x + 7 * k, y - 9 * k], [x - 7 * k, y - 9 * k]], c); box(x - 2 * k, y - 10 * k, 4 * k, 7 * k, d); oval(x, y - 2 * k, 8 * k, 2.6 * k, c); oval(x, y - 24 * k, 11 * k, 3 * k, d); };
      S.jar(150, 252, 0.9, '#b8743a'); cup(180, 250, 1, '#e9b84e', '#b9832c'); S.jar(212, 248, 1.05, '#c98a3c'); cup(240, 252, 0.9, '#d5dade', '#98a2aa'); cup(262, 254, 0.75, '#e9b84e', '#b9832c'); oval(196, 257, 17, 4, '#e6eaec'); oval(196, 256, 12, 2.6, '#a9b2b8'); box(224, 253, 26, 5, '#6b7078', 2); limb([[130, 258], [170, 256]], '#6b7078', 4); if (!lit) for (let n = 0; n < 3; n++) { const a = 0.5 + 0.5 * Math.sin(now * 2 + n * 2); glow([180, 240, 262][n], 228, 14, 0.6 * a, '255,244,210'); }
    });
  };

  return {
    wall: wall(), plain: plain(), wallN: plain(), tell: plain(), close: ({ s, now, p }) => { const X = s * 20, v = cam({ ...p, cx: p.cx + X }, now); J.jericho(v, now, { cord: 0, men: 3 }); lens(v, 1, () => { [['officer', 100], ['man', 56], ['eastman', 236], ['officer', 282]].forEach(([w, x], i) => { spear(X + x + 15, FL + 2); person(w, X + x, FL + 6, { face: 1, step: now * 5.4 + i, h1: [15, -62] }); }); person('joshua', X + 168, FL + 8, { face: 1, step: now * 5.4 + 2, nod: -0.36 }); }); },
    plan: circle('dawn'), loopE: circle('dusk'), seven: circle('noon', { speed: 0.3 }), top, top2: top,
    ark: ({ now, p }) => { const v = cam(p, now); J.gilgal(v, now, { time: 'day' }); lens(v, 1, () => { oval(200, 246, 92, 9, 'rgba(90,60,40,.2)'); box(150, 230, 16, 14, '#9a8068', 2); box(234, 230, 16, 14, '#9a8068', 2); J.H.ark(200, 232, 1.35, { shine: 0.7, pole: 88 }); person('priest2', 62, 248, { face: 1, nod: 0.2, breath: br(now) }); person('priest3', 344, 248, { face: -1, nod: 0.2, breath: br(now, 1) }); }); },
    brief: ({ now, p }) => { const v = cam(p, now); J.gilgal(v, now, { time: 'day' }); lens(v, 1, () => { person('joshua', 118, 250, { face: 1, h1: [30, -66 + Math.sin(now * 2.4) * 4], breath: br(now) }); ['priest1', 'priest2', 'priest3', 'priest4'].forEach((w, i) => { person(w, 208 + i * 46, 248 + (i % 2) * 6, { face: -1, h1: [15, -56], nod: 0.06, breath: br(now, i) }); horn(208 + i * 46 - 16, 190 + (i % 2) * 6, 0.72, -1); }); }); },
    brief2: ({ now, p }) => { const v = cam(p, now); J.gilgal(v, now, { time: 'day', tents: 1, stones: 0 }); lens(v, 1, () => { crowd(now, 200, 560, 234, 14, 'day', 5); ['man', 'spy1', 'officer', 'eastman', 'spy2'].forEach((w, i) => person(w, 236 + i * 42, 250 + (i % 2) * 6, { face: -1, breath: br(now, i) })); person('joshua', 150, 250, { face: 1, nod: 0.05, h1: [lerp(24, 13, p.hush), lerp(-60, -87, p.hush)], breath: br(now) }); }); },
    line: parade('day'), walk: parade('day', 6), dawnArk: parade('dawn', 2, (X, v, now) => person('joshua', X + 6, FL + 30, { k: 1.16, face: 1, step: now * 5.4 })), dusty: parade('noon', 3, (X, v, now) => { S.dust(236, now * 3, 0.34, '226,190,140'); S.dust(258, now * 4 + 9, 0.3, '226,190,140'); }), horns: parade('noon', 0),
    under: ({ s, now, p }) => { const X = 130 + Math.min(s, 6) * 13, go = s < 6.2, v = cam(p, now); J.jericho(v, now, { cord: 1, men: 3 }); lens(v, 1, () => { [['man', -130], ['eastman', -84], ['spy1', 0], ['spy2', 40], ['officer', 126], ['man', 170]].forEach(([w, u], i) => { const y = FL + 4 + (i % 2) * 5, me = w.startsWith('spy'); spear(X + u + 15, y - 4); person(w, X + u, y, { face: 1, step: now * 5.4 + i * 1.3, h1: [15, -62], nod: me ? -0.42 * p.up : 0.04 }); }); }); },
    campN, campQ: campN, night: ({ now, p, B }) => { const v = cam(p, now); J.gilgal(v, now, { time: 'night', stones: 0, fall: 1 }); lens(v, 1, () => { person('joshua', p.x, 250, { face: 1, step: Math.abs(p.x - B.p.x) > 0.6 ? now * 5 : null, nod: 0.14, breath: br(now) }); dim(0.06); }); },
    wake: ({ now, p }) => { const v = cam(p, now); J.gilgal(v, now, { time: 'dawn', stones: 0 }); lens(v, 1, () => { crowd(now, 250, 640, 236, 11, 'dawn', 9, -1); [['officer', 118], ['man', 160], ['spy2', 292], ['eastman', 334]].forEach(([w, x], i) => { spear(x + 14, 250); person(w, x, 252 + (i % 2) * 5, { face: 1, h1: [14, -62], breath: br(now, i) }); }); person('joshua', 224, 254, { face: 1, breath: br(now) }); }); },
    call, call2: call, cord: ({ now, p }) => { const v = cam(p, now); J.jericho(v, now, { time: 'noon', cord: 1, men: 0 }); }, vessels: vessels('day', 0), burn: vessels('dusk', 1),
    shout: ({ now, p }) => { const v = cam(p, now), u = p.up; J.jericho(v, now, { time: 'noon', cord: 1, men: 3 }); lens(v, 1, () => { crowd(now, -340, 760, 238, 24, 'noon', 3, 1); ['man', 'officer', 'spy1', 'eastman', 'joshua', 'spy2', 'man', 'eastman2', 'officer'].forEach((w, i) => { const x = 14 + i * 47, y = 262 + (i % 2) * 6, j = Math.sin(now * 8 + i * 2) * 3 * u; person(w, x, y, { face: i > 5 ? -1 : 1, nod: -0.34 * u, lean: -0.06 * u, h1: [lerp(8, 24, u), lerp(-42, -106 + j, u)], h2: [lerp(-5, -18, u), lerp(-40, -100 - j, u)], breath: j * 0.3 }); }); }); },
    fall: ({ s, now, p }) => { const q = p.fall, sh = Math.sin(now * 34) * 1.6 * Math.sin(Math.PI * q), v = cam({ ...p, cx: p.cx + sh, cy: p.cy + sh * 0.7 }, now); J.jericho(v, now, { time: 'noon', cord: 1, men: 0, fall: q }); lens(v, 1, () => { crowd(now, -420, 860, 262, 26, 'noon', 3, 1); for (let n = 0; n < 22; n++) { const u = cl(q * 1.3 - RN[n] * 0.3), x = -300 + n * 48; if (Math.abs(x - JERICHO.window) < 50) continue; oval(x + RN[n + 9] * 20, 226 - u * 70 * RN[n + 30], 34 + u * 40, 14 + u * 26, `rgba(214,178,128,${0.62 * Math.sin(Math.PI * cl(u * 0.86))})`); } }); },
    climb: ({ s, now, p }) => { const v = cam(p, now); J.jericho(v, now, { time: 'noon', cord: 1, men: 0, fall: 1 }); lens(v, 1, () => { for (let n = 0; n < 34; n++) { const u = mod(s * 0.11 + RN[n + 3], 1), x = -360 + n * 34 + RN[n] * 20; if (Math.abs(x - JERICHO.window) < 60) continue; fade(cl((1 - u) * 6), () => J.wee(x, lerp(290, 224, u), lerp(2.7, 1.4, u), ['#8c4f3a', '#b98a4a', '#6f7f5a', '#5f7a86', '#c9b48a'][n % 5], now + n, { walk: 1, spear: 1, face: n % 2 ? 1 : -1, robe: 0 })); } for (let n = 0; n < 20; n++) oval(-420 + n * 66 + Math.sin(now * 0.3 + n) * 12, 60 + RN[n] * 130 - s * 4, 78, 36, 'rgba(206,170,122,.3)'); dim(0.1, '150,110,70'); }); },
    after: ({ now, p }) => { const v = cam(p, now); J.air(v, now, 'dusk'); lens(v, 0.8, () => { flat(196, J.tone('#b59a62', 'dusk')); J.farJericho(200, 208, 1.25, 'dusk', { fall: 1 }); }); lens(v, 1, () => { flat(222, J.tone('#c4a068', 'dusk')); for (let n = 0; n < 9; n++) rock(-190 + n * 92, 238 + RN[n] * 18, 0.6 + RN[n + 4] * 0.6, J.tone('#c9995f', 'dusk'), J.tone('#a2774a', 'dusk')); S.jar(262, 252, 0.8, '#8a5236'); limb([[132, 252], [176, 246]], '#5d4034', 3); for (let n = 0; n < 7; n++) oval(-140 + mod(n * 131 + now * 6, 760), 150 + n * 9, 90, 13, 'rgba(210,160,120,.14)'); }); },
    send: ({ now, p }) => { const v = cam(p, now); J.jericho(v, now, { time: 'day', cord: 1, men: 0, fall: 1 }); lens(v, 1, () => { person('joshua', 148, 252, { face: 1, h1: [36, -70], breath: br(now) }); person('spy1', 218, 250, { face: -1, nod: 0.06, breath: br(now, 1) }); person('spy2', 252, 254, { face: -1, nod: 0.02, breath: br(now, 2) }); S.dust(256, now, 0.2); }); },
    stand: ({ s, now, p }) => { const v = cam(p, now); J.jericho(v, now, { time: 'day', cord: 1, men: 0, fall: 1 }); lens(v, 1, () => { const x = lerp(120, 206, ramp(s, 0, 5)), go = s < 4.8; person('spy1', x, 252, { face: 1, step: go ? now * 5 : null, nod: -0.3, breath: br(now) }); person('spy2', x - 38, 256, { face: 1, step: go ? now * 5 + 2 : null, nod: -0.3, breath: br(now, 1) }); S.dust(250, now, 0.2); }); },
    room: ({ now, p }) => { const v = cam(p, now); J.room(v, now, { time: 'day', lamp: 0, cord: 1, door: p.door }); lens(v, 1, () => { person('elder', 214, 246, { face: -1, breath: br(now) }); person('woman2', 184, 250, { face: -1, h1: [18, -60], breath: br(now, 1) }); person('man', 250, 248, { face: -1, breath: br(now, 2) }); person('child', 170, 254, { k: 0.66, face: -1, breath: br(now, 3) }); person('friend2', 284, 250, { face: -1, breath: br(now, 4) }); person('rahab', 122, 252, { face: -1, h1: [16, -62], h2: [13, -58], breath: br(now, 5) }); person('spy1', lerp(-40, 44, p.door), 252, { face: 1, step: p.door < 0.97 ? now * 5 : null, h1: p.door > 0.9 ? [30, -58] : null, breath: br(now) }); }); },
    out: ({ s, now, p }) => { const X = s * 15, v = cam({ ...p, cx: p.cx - X + 40 }, now); J.jericho(v, now, { time: 'day', cord: 0, men: 0, fall: 1 }); lens(v, 1, () => { [['spy1', 78, 1], ['rahab', 124, 1], ['child', 156, 0.66], ['elder', 190, 1], ['woman2', 226, 1], ['man', 262, 1], ['friend2', 298, 1], ['spy2', 336, 1]].forEach(([w, x, k], i) => { const y = 252 + (i % 2) * 5; person(w, x + 40 - X, y, { k, face: -1, step: now * 4.6 + i * 1.4, nod: 0.12, h1: w === 'rahab' ? [16, -60] : null }); if (w === 'rahab') J.redCord(x + 24 - X, y - 60, 30, now, 2.6); }); for (let n = 0; n < 12; n++) rock(-260 + n * 64 + RN[n] * 22, 272 + RN[n + 5] * 10, 0.7 + RN[n + 7] * 0.5, '#c9995f', '#a87b4d'); }); },
    camp: outside, campL: outside,
    oath: ({ now, p }) => { const v = cam(p, now); J.jericho(v, now, { time: 'dusk', cord: 0, men: 0, fall: 1 }); lens(v, 1, () => { ['man', 'eastman2', 'officer', 'woman', 'spy2', 'eastman'].forEach((w, i) => person(w, 210 + i * 40, 252 + (i % 2) * 6, { face: -1, h1: [17, -98 + (i % 3) * 3], breath: br(now, i) })); person('joshua', 132, 252, { face: 1, h1: [18, -108], breath: br(now) }); }); },
    gate: ({ now, p }) => { const v = cam(p, now); J.air(v, now, 'dusk'); lens(v, 0.7, () => { flat(196, J.tone('#b5945f', 'dusk')); for (let n = 0; n < 30; n++) rock(-460 + n * 44, 212 + RN[n] * 8, 0.8 + RN[n + 8] * 1.1, J.tone('#c9995f', 'dusk'), J.tone('#a2774a', 'dusk')); }); lens(v, 1, () => { flat(226, J.tone('#b89662', 'dusk')); for (let n = -9; n < 14; n++) box(n * 46 + (n % 2) * 4, 226 + (n % 3) * 2, 42, 17, J.tone(n % 2 ? '#a8967e' : '#8f7e68', 'dusk'), 3); S.put(204, 262, 1, () => { box(-70, -58, 58, 62, '#5f4034', 2); for (const y of [-50, -28, -8]) box(-70, y, 58, 6, '#93633a'); }, -0.1); S.put(262, 268, 1, () => { box(-34, -46, 74, 46, '#6a4838', 2); for (const y of [-40, -24, -8]) box(-34, y, 74, 5, '#93633a'); }, 0.24); rock(118, 266, 1.3, '#a07468', '#7e5a58'); rock(330, 264, 1.1, '#a07468', '#7e5a58'); }); },
    fame: ({ s, now, p }) => { const v = cam(p, now); J.hills(v, now, { time: 'dusk', lit: 1 }); lens(v, 1, () => { const x = lerp(-20, 230, cl(s / 9)); S.camel(x, 250, 0.9, now, { go: 1, load: 1 }); person('man2', x + 88, 254, { face: 1, step: now * 5 }); person('servant', x - 66, 254, { face: 1, step: now * 5 + 2 }); }); },
    dark: ({ now, p }) => { const v = cam(p, now); J.air(v, now, 'night'); lens(v, 0.7, () => { flat(200, '#3a3a5c'); for (let n = -7; n < 12; n++) tent(n * 92 + 30, 214, 0.5, 0.9, '#3a3350', '#2c2742'); }); lens(v, 1, () => { flat(226, '#474464'); tent(20, 246, 1.15, 1, '#4a3a4c', '#352b40'); tent(396, 246, 1.15, 1, '#4a3a4c', '#352b40'); tent(208, 252, 1.2, 0, '#332c48', '#272139'); limb([[120, 262], [150, 258]], '#5a3a28', 3); S.jar(136, 262, 0.6, '#5f3f3c'); }); },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
