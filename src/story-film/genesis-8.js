// 《创世记》第 8 章，「讲成故事」的写法：起风了，挪亚还关在方舟里，一只鸟一只鸟地问外面有没有地；看见了地，他还是等到那一句「出来」。
// 方舟、船舱、动物、挪亚一家在 ark-stage.js。p 里的 cx、cy、z 是镜头；m、b 是正在演哪一段（直接换，不慢慢变）。
import { TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { bibleStage } from './bible-stage.js';
import { ARK_FOLK, EIGHT, arkStage } from './ark-stage.js';

const START = {
  sea: { cx: 200, cy: 140, z: 0.9, rain: 0, grey: 1, wind: 0, lvl: 0, hit: 0, peaks: 0, days: 0, warm: 0 },
  hold: { cx: 200, cy: 150, z: 1.1, m: 0, lamp: 0.8, nod: 0.7, jar: 0, jolt: 0, win: 0, nx: 130, light: 0, slit: 0 },
  win: { cx: 200, cy: 130, z: 1, b: 0, dusk: 0, wife: 0, land: 0, arm: 0 },
  fly: { cx: 200, cy: 130, z: 1, b: 0, dusk: 0 },
  pass: { cx: 0, cy: 170, z: 2.6, leaf: 0 },
  olive: { cx: 214, cy: 150, z: 2 },
  roof: { cx: 190, cy: 150, z: 1.1, off: 0, look: 0 },
  door: { cx: 200, cy: 150, z: 1.2, open: 0, nx: 200, m: 0, bend: 0 },
  land: { cx: 200, cy: 140, z: 0.9, days: 0, green: 0, m: 0 },
  altar: { cx: 200, cy: 150, z: 1.1, build: 0, fire: 0, m: 0, light: 0, cloud: 0, up: 0 },
  cycle: { cx: 60, cy: 145, z: 1.15 },
};
export const BEATS = chain(START, [
  ['灯火又歪了一下', 'hold', 6, { cx: 124, cy: 130, z: 1.75, nod: -0.35 }],
  ['挪亚坐着听', 'hold', 7, { cx: 170, cy: 150, z: 1.05, nod: 0 }],
  ['他和妻子，三个儿子', 'hold', 8, { cx: -190, cy: 160, z: 1.1 }],
  ['进来那天，门不是他关的', 'hold', 6, { m: 4, nx: 560, cx: 590, cy: 158, z: 1.15 }],
  ['什么时候能出去', 'hold', 6, { cx: 596, cy: 164, z: 2 }],
  ['这风是从哪里来的', 'sea', 7, { rain: 0, wind: 0.5, z: 0.72, cy: 120, warm: 1 }],
  ['风从水面上吹过去', 'sea', 7, { wind: 1, z: 1.5, cx: 250, cy: 176, warm: 0.6, grey: 0.6 }],
  ['落得很慢', 'sea', 8, { wind: 0.2, days: 1, z: 1, cx: 200, cy: 150, grey: 0 }],
  ['脚底下咚的一声', 'hold', 5, { m: 1, jolt: 1, jar: 0, cx: 200, cy: 158, z: 1.25 }],
  ['羊撞在一起', 'hold', 6, { m: 1, jolt: 0, jar: 1, cx: 330, cy: 180, z: 1.7 }],
  ['挪亚蹲下去扶那只罐子', 'hold', 6, { m: 6, jar: 1, nx: 306, cx: 338, cy: 190, z: 2.4 }],
  ['方舟不动了', 'sea', 7, { days: 0, hit: 1, lvl: 0.25, z: 0.8, cy: 136, grey: 0.3 }],
  ['底下有东西托着他们了', 'hold', 6, { m: 1, jar: 1, cx: 170, cy: 156, z: 1.3 }],
  ['又过了两个多月', 'sea', 8, { hit: 1, lvl: 0.75, peaks: 1, z: 1.25, cx: 290, cy: 170, grey: 0 }],
  ['挪亚又等了四十天', 'hold', 6, { m: 2, win: 1, slit: 1, cx: 222, cy: 146, z: 1.6 }],
  ['光照进来，大家都眯起眼睛', 'hold', 6, { win: 1, cx: 140, cy: 160, z: 1.35 }],
  ['外面有水，有几个山顶', 'win', 7, { cx: 292, cy: 136, z: 0.95 }],
  ['他放出一只乌鸦', 'win', 7, { b: 1, cx: 260, cy: 124, z: 1.05 }],
  ['他又捧来一只鸽子', 'win', 6, { b: 2, arm: 1, cx: 186, cy: 128, z: 2.3 }],
  ['一个白点，贴着水面飞', 'fly', 6, { b: 0, z: 0.9 }],
  ['他的手还搭在窗框上', 'win', 6, { b: 0, arm: 0.5, cx: 172, cy: 134, z: 1.9 }],
  ['它回来了。到处都是水', 'fly', 7, { b: 1, z: 1.3 }],
  ['挪亚把手伸到窗外', 'win', 6, { b: 4, arm: 1, cx: 196, cy: 126, z: 1.8 }],
  ['他等了七天。喂牲口', 'hold', 7, { m: 3, win: 0.4, nx: 300, cx: 270, cy: 158, z: 1.1 }],
  ['第七天，他又把鸽子放出去', 'win', 5, { b: 3, arm: 1, cx: 250, cy: 116, z: 1.15 }],
  ['到中午，它没有回来', 'win', 7, { b: 0, arm: 0.5, cx: 320, cy: 118, z: 0.9, dusk: 0.35 }],
  ['儿子们不再往窗边看了', 'win', 6, { wife: 1, cx: 160, cy: 130, z: 2, dusk: 0.6 }],
  ['傍晚，天边有一个白点', 'fly', 7, { b: 2, dusk: 1, z: 1 }],
  ['鸽子落在他手上', 'win', 6, { b: 5, arm: 1, wife: 1, dusk: 1, cx: 200, cy: 124, z: 2.3 }],
  ['是一片橄榄叶', 'pass', 6, { cx: 24, cy: 182, z: 3.6 }],
  ['有一棵树活着', 'olive', 7, { cx: 200, cy: 140, z: 0.95 }],
  ['那片叶子在八个人手里', 'pass', 9, { leaf: 7, cx: 350, cy: 166, z: 1.35 }],
  ['他又等了七天，再放出鸽子', 'win', 7, { b: 0, arm: 0, dusk: 2, wife: 0, land: 1, cx: 230, cy: 130, z: 1.1 }],
  ['挪亚六百零一岁那年', 'roof', 6, { off: 0.55, cx: 176, cy: 150, z: 1.35 }],
  ['整片天一下子露了出来', 'roof', 6, { off: 1, cx: 210, cy: 104, z: 0.75 }],
  ['他往下看。地面已经干了', 'roof', 7, { look: 1, cx: 440, cy: 196, z: 0.95 }],
  ['儿子们都等他说话', 'roof', 5, { look: 0, cx: 196, cy: 140, z: 2 }],
  ['挪亚看了看下面那扇门', 'hold', 7, { m: 4, nx: 520, slit: 1, lamp: 0.55, cx: 570, cy: 156, z: 1.3 }],
  ['他们又住了五十多天', 'land', 8, { days: 1, z: 1.5, cx: 292, cy: 120 }],
  ['到二月二十七日', 'land', 7, { days: 0, green: 1, z: 0.72, cx: 200, cy: 136 }],
  ['然后，上帝对挪亚说话了', 'hold', 7, { m: 5, nx: 200, light: 1, slit: 1, lamp: 0.5, cx: 200, cy: 146, z: 1.7 }],
  ['你要从方舟出来，你和你的妻子', 'hold', 7, { cx: 160, cy: 140, z: 1 }],
  ['你都要带出来', 'hold', 7, { light: 0.4, lamp: 0.8, cx: -260, cy: 168, z: 1.15 }],
  ['门开了。太阳照进来', 'door', 6, { open: 1, nx: 186, cx: 190, cy: 128, z: 1.6 }],
  ['他走下去，踩在地上', 'door', 6, { open: 1, nx: -166, cx: -166, cy: 216, z: 2.8 }],
  ['他的妻子蹲下去', 'door', 6, { m: 1, bend: 1, cx: -196, cy: 204, z: 2.4 }],
  ['接着是动物', 'door', 9, { m: 2, bend: 0, cx: -70, cy: 150, z: 0.85 }],
  ['蹄子的声音听不见了', 'land', 8, { m: 1, green: 1, cx: 190, cy: 150, z: 0.72 }],
  ['他没有先搭帐篷', 'altar', 6, { m: 1, build: 0.35, cx: 180, cy: 160, z: 1.35 }],
  ['石头垒起来，成了一座坛', 'altar', 6, { build: 1, cx: 222, cy: 196, z: 2.3 }],
  ['他从洁净的牲畜', 'altar', 7, { m: 2, fire: 0.6, cx: 200, cy: 160, z: 1.2 }],
  ['烟往上升。八个人', 'altar', 7, { m: 3, fire: 1, cx: 228, cy: 136, z: 0.95, up: 0.6 }],
  ['耶和华闻到那悦人的香气', 'altar', 8, { up: 1, light: 1, cy: 60, z: 0.9 }],
  ['击杀一切活物了', 'land', 7, { m: 2, green: 1, cx: 190, cy: 176, z: 1.2 }],
  ['只要大地还在', 'cycle', 10, { cx: 960 }],
  ['火边的挪亚弯着腰', 'altar', 6, { m: 3, fire: 0.5, up: 0.6, light: 0, cx: 176, cy: 160, z: 1.9 }],
  ['天边有一朵云，不大', 'altar', 7, { cloud: 1, fire: 0.3, cx: 330, cy: 96, z: 0.95 }],
]);

const hx = (c) => [1, 3, 5].map((n) => parseInt(c.slice(n, n + 2), 16));
const mix = (a, b, t) => { const p = hx(a), q = hx(b), k = cl(t); return `#${p.map((v, i) => Math.round(lerp(v, q[i], k)).toString(16).padStart(2, '0')).join('')}`; };
const PAL = { storm: ['#141924', '#2c3746', '#566570'], grey: ['#5b7386', '#93a8b0', '#cfd4c8'], day: ['#4f8fc0', '#9cc8d6', '#efe8c8'], dusk: ['#3a2a58', '#b0647a', '#f4b67e'], night: ['#0b0f2c', '#1a2350', '#3a3f70'] };
const tint = (a, b, t) => a.map((c, i) => mix(c, b[i], t));
const b0 = (B) => B.p.b;
const mod = (x, n) => ((x % n) + n) % n;

const sets = (K) => {
  const { g } = K, S = bibleStage(K, ARK_FOLK), A = arkStage(S), { poly, limb, box, oval, glow, fade, put, wash, lens, person, cam, stars, ridge, flat } = S;
  const clip = (x, y, w, h, f) => { g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); f(); g.restore(); };
  /** 一层水，水面在 y，铺到底 */
  const water = (y, now, c, amp = 4, o = 0, foam = 0.25) => { const f = (x) => y + Math.sin(x * 0.021 + now * 0.9 + o) * amp + Math.sin(x * 0.05 - now * 1.2 + o * 2) * amp * 0.4, q = [[-1500, 1100]]; for (let x = -1500; x <= 1900; x += 20) q.push([x, f(x)]); q.push([1900, 1100]); poly(q, c); for (let x = -1480 + mod(o * 53, 80); x < 1900; x += 86) limb([[x - 11, f(x - 11) + 6], [x, f(x) + 5], [x + 11, f(x + 11) + 6]], `rgba(232,244,244,${foam})`, 2); };
  const clouds = (now, a, c = '255,250,236', y = 30) => { for (let n = 0; n < 7; n++) { const x = -500 + mod(n * 230 + now * 5, 1500), v = y + RN[n] * 60; oval(x, v, 58, 8, `rgba(${c},${0.5 * a})`); oval(x + 20, v - 8, 32, 9, `rgba(${c},${0.45 * a})`); } };
  const sunAt = (x, y, r, a = 1) => { glow(x, y, r * 7, 0.6 * a, '255,226,160'); oval(x, y, r, r, `rgba(255,238,189,${a})`); };
  /** 露在水面上的山头：底在 (x, y)，露出 h */
  const peak = (x, y, w, h, c, d) => { if (h < 1) return; poly([[x - w, y + 8], [x - w * 0.5, y - h * 0.5], [x - w * 0.12, y - h], [x + w * 0.2, y - h * 0.8], [x + w * 0.62, y - h * 0.36], [x + w, y + 8]], c); poly([[x - w * 0.12, y - h], [x + w * 0.2, y - h * 0.8], [x + w * 0.62, y - h * 0.36], [x + w, y + 8], [x + w * 0.1, y + 8]], d); };
  /** 刚摘下的橄榄枝：柄在 (x, y)，叶子朝右 */
  const sprig = (x, y, k, rot = 0) => put(x, y, k, () => { limb([[0, 0], [12, -2], [26, -7]], '#6f7a3c', 1.8); for (const [u, v, r] of [[8, -6, -0.7], [12, 4, 0.5], [18, -10, -0.8], [22, 1, 0.3], [31, -10, -0.4]]) { oval(u, v, 7, 2.6, '#8fae52', r); oval(u + 0.5, v + 0.7, 5.4, 1, '#c3d38a', r); } }, rot);
  /** 前脚搭着的羊、牛等一排，站在栏杆后面 */
  const pens = (now, jolt = 0) => {
    const q = (n) => jolt * Math.sin(now * 13 + n) * 5;
    A.beast('ox', -120 + q(1), 230, 0.8, now, {}); A.beast('sheep', -196 + q(2), 231, 0.8, now, {}); A.beast('sheep', -236 + q(3), 231, 0.8, now, { face: -1 }); A.beast('goat', -290 + q(4), 231, 0.85, now, {}); A.beast('lion', -370, 231, 0.8, now, { rest: 1 }); A.beast('deer', -462, 231, 0.8, now, {}); A.beast('doe', -530, 231, 0.8, now, { face: -1 }); A.rails(-580, -70, 236, 34);
    A.beast('camel', 470, 230, 0.8, now, { face: -1 }); A.beast('sheep', 424 + q(5), 231, 0.8, now, {}); A.rails(400, 520, 236, 34);
    A.hay(-26, 232, 0.8); for (const [x, y, f] of [[-70, 90, 1], [40, 90, -1], [336, 90, -1], [364, 90, 1]]) A.bird(x, y - 34 + 13, 0.6, now, { fly: 0, face: f, kind: x < 0 ? 'swift' : 'dove' });
  };

  return {
    /** 方舟在外面：水满 → 水落，停在山上。hit 1 搁住了；lvl 水退了多少；peaks 山头露出多少；days 1 日夜飞快地过 */
    sea({ s, now, p, B }) {
      if (B.at.startsWith('又过了')) p.hit = 1;
      const v = cam(p, now), t = (p.days * s * Math.PI) / 2, night = p.days * (0.5 - 0.5 * Math.cos(t * 2)), base = tint(tint(PAL.day, PAL.grey, p.grey), PAL.storm, Math.max(p.rain, p.warm > 0.8 ? 0 : 0) * 1);
      const sk = tint(base, PAL.night, night * 0.85); wash(sk, -140, 170);
      lens(v, 0.14, () => { if (night > 0.3) stars(night, now); if (p.rain < 0.5) { const u = mod(t / Math.PI + 0.5, 1); if (p.days > 0.05) sunAt(lerp(-120, 520, u), 130 - Math.sin(u * Math.PI) * 130, 13, 1 - night); else sunAt(320, 40, 13, cl(1 - p.grey)); } });
      lens(v, 0.2, () => { clouds(now, 1 - night * 0.7, p.rain > 0.5 ? '120,136,150' : '255,250,236', 10); if (p.rain > 0.02) for (let n = 0; n < 9; n++) { const x = -420 + n * 150; oval(x, -10 + (n % 3) * 14, 120, 34, `rgba(34,42,54,${0.8 * p.rain})`); } });
      const w = (c) => mix(mix(c, '#24323f', p.rain * 0.8), '#0e1a38', night * 0.6);
      lens(v, 0.3, () => { water(158, now * 0.5, w('#6f9fb0'), 1, 1, 0.12); });
      lens(v, 0.6, () => { peak(-150, 176, 90, 34 * p.peaks, '#6d6a66', '#575452'); peak(470, 174, 110, 44 * p.peaks, '#6d6a66', '#575452'); water(178, now * 0.7, w('#4f8ba3'), 2.5, 3, 0.18); });
      lens(v, 1, () => {
        const float = 1 - p.hit, storm = p.rain, yW = lerp(200, 250, p.lvl), ya = lerp(206 + Math.sin(now * 0.9) * (2 + storm * 6), 209, p.hit), top = 210;
        if (p.warm > 0.02) S.above(200, 200, 0.7 * p.warm, now);
        // 山：水退下去才看得见
        poly([[-190, 420], [-60, 262], [30, 224], [96, top], [320, top], [372, 226], [470, 262], [640, 420]], '#7a6a5a'); poly([[240, top], [320, top], [372, 226], [470, 262], [640, 420], [330, 420]], '#655648'); for (let n = 0; n < 7; n++) limb([[60 + n * 44, top + 8 + (n % 3) * 8], [74 + n * 44, top + 14 + (n % 3) * 8]], '#54473c', 2.6);
        A.ark(200 - float * 4, ya, 0.42, { rot: lerp(Math.sin(now * 0.7) * (0.012 + storm * 0.05), -0.018, p.hit), lit: 0.75 });
        peak(400, yW + 14, 60, 40 * p.peaks, '#8a7866', '#6f5f50'); peak(26, yW + 16, 46, 26 * p.peaks, '#8a7866', '#6f5f50');
        water(yW, now, w('#3f86a8'), 3 + storm * 9, 0); water(yW + 18, now, w('#34769a'), 3.4 + storm * 8, 2); water(yW + 42, now, w('#2b678b'), 4 + storm * 6, 4); water(yW + 74, now, w('#22577a'), 4, 5);
        if (p.wind > 0.02) for (let n = 0; n < 16; n++) { const u = mod(now * 0.34 + RN[n], 1), x = lerp(-320, 760, u), y = 60 + RN[n + 30] * 150, L = 60 + RN[n + 60] * 50, a = p.wind * Math.sin(Math.PI * u) * 0.7; g.beginPath(); g.moveTo(x - L, y); g.quadraticCurveTo(x - L * 0.4, y - 9, x, y); g.quadraticCurveTo(x + 14, y + 6, x + 22, y - 3); g.strokeStyle = `rgba(250,250,244,${a})`; g.lineWidth = 2; g.lineCap = 'round'; g.stroke(); }
      });
      if (p.rain > 0.02) S.rain(now, 0.5 * p.rain);
    },
    /** 船舱里。m: 0 夜里坐着 1 大家站着 2 在窗边 3 喂牲口 4 在门前 5 听见上帝说话 6 蹲着看罐子 */
    hold({ s, now, p, B }) {
      if (p.slit < B.p.slit && B.p.m > 2) p.slit = B.p.slit; p.nx = B.p.nx; p.jar = B.at.startsWith('羊撞') ? ramp(s, 0.2, 3) : B.p.jar;
      const v = cam(p, now), m = B.p.m, J = B.at.startsWith('脚底下') ? Math.max(0, 1 - s / 1.6) : 0; if (J) v.cy += Math.sin(now * 40) * 7 * J;
      const shake = J, floor = 232, afloat = p.jolt > 0 || p.jar < 0.01 ? 1 : 0;
      wash(['#0d090b', '#1a1112', '#2b1c18']);
      lens(v, 1, () => {
        A.hold(floor, { now, lamp: p.lamp, sway: (B.p.jar || m > 1 ? 0.15 : B.at.startsWith('灯火') ? 2.6 : 0.9) + J * 4, slit: mix('#3a4650', '#cfe2e2', p.slit), hasWin: 1, win: p.win, winC: '#c4d9dc' });
        // 门：从里面看，关着，四边漏一点光
        box(572, 88, 116, 148, '#2a1a16'); box(580, 94, 100, 138, mix('#33211c', '#7d563c', p.lamp * 0.9)); for (let n = 1; n < 5; n++) limb([[580 + n * 20, 94], [580 + n * 20, 232]], '#2a1a16', 2); for (const y of [116, 206]) box(580, y, 100, 9, '#4a3024'); limb([[580, 94], [680, 94], [680, 232]], `rgba(255,236,190,${0.25 + 0.5 * p.slit})`, 1.6);
        if (p.slit > 0.2) for (let n = 0; n < 6; n++) poly([[-300 + n * 180, 62], [-270 + n * 180, 62], [-220 + n * 180, 232], [-290 + n * 180, 232]], `rgba(255,240,200,${0.07 * p.slit})`);
        if (p.win > 0.02) poly([[218, 100], [274, 150], [190, 240], [20, 240]], `rgba(240,240,220,${0.16 * p.win})`);
        if (B.at.startsWith('灯火')) for (let n = 0; n < 7; n++) { const u = mod(now * 0.3 + n / 7, 1), x = lerp(-60, 300, u), y = 72 + (n % 4) * 15 + u * 14; g.beginPath(); g.moveTo(x - 46, y); g.quadraticCurveTo(x - 18, y - 7, x, y); g.quadraticCurveTo(x + 9, y + 4, x + 15, y - 2); g.strokeStyle = `rgba(240,232,214,${0.5 * Math.sin(Math.PI * u)})`; g.lineWidth = 1.6; g.lineCap = 'round'; g.stroke(); }
        pens(now, shake);
        const st = Math.sin(now * 12) * 0.2 * J - 0.3 * J, sitP = (o) => ({ k: 0.8, sit: 1, seat: 11, legs: 'cross', breath: Math.sin(now * 1.2) * 0.6, ...o }), std = (o) => ({ k: 0.8, breath: Math.sin(now * 1.3) * 0.5, ...o });
        if (m === 0) {
          for (const [w, x, f, d] of [['noahwife', 84, 1, 0.65], ['shem', 236, -1, 0.7], ['shemwife', 268, -1, 0.6], ['ham', 312, 1, 0.7], ['hamwife', 344, -1, 0.62], ['japheth', 20, 1, 0.66], ['japhethwife', -14, 1, 0.7]]) person(w, x, 233, sitP({ face: f, nod: d, breath: Math.sin(now * 1.1 + x) * 0.8 }));
          person('noah', 134, 234, sitP({ nod: p.nod, h1: p.nod < 0.3 ? [22, -24] : undefined, lean: 0.04 }));
        } else if (m === 1 || m === 6) {
          const up = [80, 1, 'noahwife'], P2 = [['japhethwife', 20, 1], ['japheth', 50, 1], up && ['noahwife', 92, 1], ['shem', 176, -1], ['shemwife', 206, -1], ['ham', 248, -1], ['hamwife', 280, -1]];
          for (const [w, x, f] of P2) person(w, x + J * 9 * Math.sin(x), 233, std({ face: m === 6 || (B.p.jar && !B.at.startsWith('底下')) ? 1 : f, lean: st * f, nod: B.at.startsWith('底下') ? 0.3 : 0.1, h1: J > 0.05 ? [30, -70] : undefined, h2: J > 0.05 ? [-26, -66] : undefined }));
          const jx = lerp(150, 356, p.jar), roll = p.jar * TAU * 3; put(jx, 222, 0.85, () => { box(-6, -21, 12, 12, '#a85c34', 2); limb([[-7, -21], [7, -21]], '#8f4a2a', 4); oval(0, 1, 14, 13, '#c2713f'); limb([[-12, -3], [0, 0], [12, -3]], '#e9b478', 2); g.beginPath(); g.arc(-9, -11, 5, Math.PI * 0.6, Math.PI * 1.7); g.strokeStyle = '#8f4a2a'; g.lineWidth = 2.6; g.stroke(); }, p.jar > 0.001 ? Math.PI / 2 + roll : 0);
          if (m === 6) person('noah', 312, 234, { k: 0.8, sit: 0.75, seat: 20, lean: 0.45, nod: 0.35, h1: [36, -20], h2: [22, -26] }); else person('noah', 134 + J * 6, 234, std({ lean: st, nod: B.at.startsWith('底下') ? 0.35 : 0.1, h1: J > 0.05 ? [32, -64] : undefined, h2: J > 0.05 ? [-28, -60] : undefined }));
          if (B.at.startsWith('羊撞')) for (let n = 0; n < 3; n++) { const u = cl(s / 5), t = now * 1.1 + n * 2; A.bird(330 + Math.cos(t) * (44 + n * 9), 124 + Math.sin(t * 1.3) * 22, 0.8 * (1 - u * 0.15), now + n, { face: -Math.sin(t) >= 0 ? 1 : -1 }); }
          if (B.at.startsWith('羊撞') || J) { const q = Math.min(1, s / 0.9); A.beast('sheep', 420 - q * 12, 235, 0.8, now, { face: -1 }); }
        } else if (m === 2) {
          for (const [w, x] of [['japhethwife', -18], ['japheth', 12], ['hamwife', 44], ['ham', 76], ['shemwife', 108], ['shem', 138], ['noahwife', 168]]) person(w, x, 233, std({ face: 1, nod: -0.08, lean: -0.04, h1: p.win > 0.5 && x > 30 ? [12, -88] : undefined }));
          person('noah', 204, 234, std({ face: 1, nod: -0.18, h1: [lerp(38, 22, p.win), -92] }));
        } else if (m === 3) {
          const x = lerp(96, p.nx, cl(s / 4)), go = s < 4 ? now * 6 : null; person('noahwife', 60, 233, std({ face: -1, lean: 0.3, nod: 0.2, h1: [34, -46] })); limb([[36, 180], [18, 232]], '#a8794f', 3); person('shem', -30, 233, std({ face: -1, h1: [30, -40] })); person('japheth', 356, 233, std({ face: 1, h1: [32, -44], lean: 0.12 }));
          person('noah', x, 234, std({ face: go ? 1 : -1, step: go, nod: go ? 0.1 : -0.22, h1: [22, -50], h2: [18, -48] })); A.hay(x + (go ? 18 : -18), 201, 0.55);
        } else if (m === 4) {
          person('noah', p.nx, 234, std({ face: 1, nod: -0.05, h1: p.nx > 540 ? [36, -66] : undefined })); if (p.slit > 0.5) { person('shem', 470, 233, std({ face: 1 })); person('ham', 436, 233, std({ face: 1 })); }
        } else if (m === 5) {
          S.above(200, 226, p.light, now); for (const [w, x, f] of [['japhethwife', 40, 1], ['japheth', 72, 1], ['noahwife', 150, 1], ['shem', 262, -1], ['shemwife', 294, -1], ['ham', 330, -1], ['hamwife', 362, -1]]) person(w, x, 233, std({ face: f, nod: -0.12 }));
          person('noah', p.nx, 234, std({ nod: -0.42, lean: -0.08, h1: [24, -58], h2: [16, -54] }));
        }
      });
    },
    /** 窗：从外面看。左边是方舟的墙和窗里的挪亚，右边是水和天。b: 0 没有鸟 1 乌鸦来回飞 2 鸽子在手里 3 放出去 4 飞回来 5 叼着叶子回来 */
    win({ s, now, p, B }) {
      if (b0(B) === 5 || B.at.startsWith('儿子们')) p.wife = B.p.wife; if (b0(B) === 5) p.dusk = B.p.dusk;
      const v = cam(p, now), b = B.p.b, k1 = cl(p.dusk), k2 = cl(p.dusk - 1); wash(tint(tint(PAL.day, PAL.dusk, k1), PAL.night, k2), -140, 180);
      const w = (c) => mix(mix(c, '#8a5a78', k1 * 0.45), '#101c3c', k2 * 0.7);
      lens(v, 0.14, () => { stars(Math.max(0, k1 - 0.7) * 1.5 * (0.3 + k2), now); if (k2 < 0.5) sunAt(lerp(300, 420, k1), lerp(30, 150, k1), 14); else { glow(360, 40, 90, 0.5, '200,215,255'); oval(360, 40, 12, 12, '#f1ecd8'); } }); lens(v, 0.2, () => clouds(now, 1 - k2 * 0.8));
      lens(v, 0.4, () => { ridge(168, 0.1, w('#7fa9b4')); water(166, now * 0.5, w('#6f9fb0'), 1, 1, 0.12); peak(330, 172, 70, 30, w('#7a7672'), w('#615d5a')); peak(520, 172, 100, 42, w('#7a7672'), w('#615d5a')); water(174, now * 0.6, w('#5b94a8'), 1.6, 4, 0.15); });
      lens(v, 0.8, () => { peak(400, 214, 70, 46, w('#8a7866'), w('#6f5f50')); peak(620, 214, 90, 34, w('#8a7866'), w('#6f5f50')); water(212, now * 0.8, w('#3f86a8'), 3, 2); water(236, now, w('#34769a'), 3.4, 3); water(266, now, w('#2b678b'), 4, 5); if (B.p.land) { const c = w('#8d8a5c'), d = w('#7a7550'); poly([[-900, 900], [-900, 214], [260, 210], [400, 196], [540, 204], [700, 190], [1600, 214], [1600, 900]], c); poly([[-900, 900], [-900, 252], [300, 250], [430, 236], [620, 244], [1600, 238], [1600, 900]], d); g.beginPath(); g.moveTo(470, 205); g.quadraticCurveTo(380, 226, 440, 244); g.quadraticCurveTo(500, 268, 360, 330); g.strokeStyle = w('#5b94a8'); g.lineWidth = 9; g.stroke(); for (const [x, y, k] of [[330, 214, 0.3], [366, 206, 0.24], [560, 210, 0.3]]) S.tree(x, y, k, w('#5f7f56'), w('#4c6a48')); } });
      lens(v, 1, () => {
        const wood = mix('#54392e', '#2a1f26', k2 * 0.7 + k1 * 0.2), alt = mix('#4b332a', '#251b22', k2 * 0.7 + k1 * 0.2);
        poly([[196, -800], [222, -800], [222, 900], [196, 900]], mix('#3a2620', '#1a1218', k2 * 0.7)); box(-1500, -800, 1696, 1700, wood); for (let r = -30; r < 34; r++) { if (r % 2) box(-1500, r * 27, 1696, 27, alt); limb([[-1500, r * 27], [196, r * 27]], '#33231e', 2); for (let n = 0; n < 7; n++) limb([[176 - mod(n * 223 + r * 97, 1500), r * 27 + 2], [176 - mod(n * 223 + r * 97, 1500), r * 27 + 25]], '#33231e', 2); }
        const X = 100, Y = 74, WW = 84, H = 94; box(X, Y, WW, H, '#1c1214'); glow(130, 118, 80, 0.75, '255,190,110');
        const hand = p.arm, tired = B.at.startsWith('挪亚把手') || b === 2 || b === 3 || b === 5; const h1 = [lerp(18, lerp(24, 45, cl(hand * 2 - 1)), cl(hand * 2)), lerp(-50, tired ? -84 : -60, cl(hand))];
        const noah = () => person('noah', 146, 218, { k: 1.16, face: 1, lean: 0.08 + hand * 0.14, nod: b === 0 ? -0.14 : -0.04, h1, h2: b === 2 ? [40, -78] : [22, -52], breath: Math.sin(now * 1.3) * 0.5 });
        clip(X, Y, WW, H, () => { if (p.wife > 0.02) person('noahwife', lerp(80, 120, p.wife), 220, { k: 1.08, face: 1, nod: -0.1 }); noah(); });
        const fr = mix('#80604a', '#3a2a30', k2 * 0.6); for (const q of [[X - 9, Y - 9, 9, H + 18], [X + WW, Y - 9, 9, H + 18], [X - 9, Y - 9, WW + 18, 9], [X - 13, Y + H, WW + 26, 11]]) box(...q, fr);
        if (hand > 0.3) clip(X + WW - 1, Y - 6, 200, H + 4, noah);
        // 手在哪：和 person 里一样算，鸟就停在手上
        const hx0 = 146 + Math.min(47, 45) * 1.16 + 2, hy0 = 218 - 84 * 1.16 - 7; const T = (q) => cl(q);
        if (b === 1) { const t = now * 0.9, x = 330 + Math.cos(t) * 104, y = 96 + Math.sin(t * 2) * 34; A.bird(x, y, 1.15, now, { kind: 'raven', face: -Math.sin(t) >= 0 ? 1 : -1 }); }
        if (b === 2) A.bird(hx0, hy0, 1.05, now, { fly: 0 });
        if (b === 3) { const u = ramp(s, 0.5, 4.8); A.bird(lerp(hx0, 520, u), lerp(hy0, 40, u) - Math.sin(u * Math.PI) * 14, lerp(1.05, 0.25, u), now, { fly: s > 0.5 ? 1 : 0 }); }
        if (b === 4 || b === 5) { const u = ramp(s, 0, 2.6), on = u > 0.985; A.bird(lerp(420, hx0, u), lerp(56, hy0, u) + Math.sin(u * 9) * 7 * (1 - u) + (on ? Math.sin(now * 14) * 0.5 : 0), lerp(0.7, 1.05, u), now, { fly: on ? 0 : 1, face: -1, leaf: b === 5 ? 1 : 0 }); }
      });
    },
    /** 只有水和一只鸽子。b: 0 越飞越小 1 找不到落脚的地方 2 傍晚飞回来 */
    fly({ s, now, p, B }) {
      p.dusk = B.p.dusk; const v = cam(p, now), b = B.p.b, dir = b === 0 ? 1 : -1, X = now * (b === 1 ? 60 : 30) * dir; wash(tint(tint(PAL.day, PAL.grey, b === 1 ? 0.7 : 0), PAL.dusk, p.dusk), -140, 170);
      const w = (c) => mix(c, '#8a5a78', p.dusk * 0.5); lens(v, 0.14, () => sunAt(b === 2 ? 210 : 90, b === 2 ? 142 : 20, b === 2 ? 22 : 13, b === 1 ? 0.25 : 1)); lens(v, 0.2, () => clouds(now, 0.9));
      lens(v, 0.3, () => water(160, now * 0.4, w('#7fabb8'), 1, 1, 0.12));
      const band = (y, c, sp, amp, o) => { g.save(); g.translate(-mod(X * sp, 400) + 200, 0); water(y, now * 0.6, w(c), amp, o, 0.28); g.restore(); };
      lens(v, 0.7, () => { band(180, '#5b98ae', 0.25, 1.6, 3); band(204, '#478ba6', 0.5, 2.6, 0); band(232, '#38799b', 0.8, 3.6, 2); band(264, '#2b678b', 1.1, 4.4, 5); });
      const u = cl(s / Math.max(1, B.dur - 0.5));
      if (b === 2) for (let n = 0; n < 12; n++) { const q = 20 - n; limb([[210 - q * (0.7 + 0.3 * Math.sin(now * 2 + n)), 168 + n * 8], [210 + q * (0.7 + 0.3 * Math.sin(now * 2.3 + n)), 168 + n * 8]], 'rgba(255,214,150,.55)', 2); }
      if (b === 0) A.bird(lerp(120, 300, u), lerp(150, 76, u), lerp(2.6, 0.22, Math.sqrt(u)), now);
      if (b === 1) { const y = 132 + Math.sin(now * 1.6) * 20 + Math.sin(now * 0.7) * 10, x = 205 + Math.sin(now * 0.9) * 24; oval(x, 236, 26, 4, 'rgba(20,50,70,.28)'); put(x, y, 1, () => A.bird(0, 0, 2.1, now * 0.8, { face: -1 }), Math.sin(now * 1.6 + 1) * 0.16); }
      if (b === 2) A.bird(lerp(290, 176, u), lerp(108, 116, u) + Math.sin(now * 2) * 4 * u, lerp(0.18, 1.9, u * u), now, { face: -1, leaf: 1 });
    },
    /** 八个人传一片叶子 */
    pass({ now, p }) {
      const v = cam(p, now), X = p.leaf; wash(['#0d090b', '#1a1112', '#2b1c18']);
      lens(v, 1, () => {
        A.hold(232, { now, lamp: 1, sway: 0.1, slit: '#e0a07a' });
        EIGHT.forEach((w, i) => { const x = i * 62 - 8, d = X - i, near = 1 - cl(Math.abs(d)), out = d > 0 ? 40 : 22; person(w, x, 234, { k: 0.98, face: 1, nod: 0.12 + near * 0.18, h1: near > 0.02 ? [lerp(24, out, cl(Math.abs(d) * 1.2)), -52 - near * 2] : undefined, h2: near > 0.3 && d <= 0 ? [20, -46] : undefined, breath: Math.sin(now * 1.3 + i) * 0.4 }); });
        const x = lerp(16, 7 * 62 + 15, X / 7); glow(x + 10, 178, 40, 0.55, '220,240,170'); sprig(x - 2, 179, 0.85, -0.12);
      });
    },
    /** 他看不见的地方：水边一棵橄榄树 */
    olive({ now, p }) {
      const v = cam(p, now); wash(PAL.dusk, -140, 190); lens(v, 0.14, () => sunAt(80, 140, 20)); lens(v, 0.2, () => clouds(now, 0.7, '255,214,180'));
      lens(v, 0.4, () => { ridge(186, 26, '#7a567a', 0.012, 2); water(188, now * 0.4, '#a87a86', 1, 1, 0.3); });
      lens(v, 1, () => {
        poly([[-1500, 900], [-1500, 330], [-120, 262], [60, 236], [210, 222], [380, 230], [620, 250], [1900, 300], [1900, 900]], '#7d6248'); poly([[-120, 262], [60, 236], [210, 222], [380, 230], [620, 250], [380, 238], [210, 230], [60, 246]], '#9a7c5a');
        for (let n = 0; n < 16; n++) { const x = 10 + n * 25, y = 238 + Math.abs(x - 210) * 0.04 + (n % 3) * 9; limb([[x, y], [x - 3, y - 7]], '#8fae52', 2); limb([[x, y], [x + 3, y - 8]], '#a5c065', 2); }
        // 树干拧着长
        poly([[178, 230], [190, 196], [184, 168], [196, 146], [208, 150], [214, 172], [222, 196], [240, 232], [214, 226], [200, 232]], '#6b5344'); limb([[198, 160], [168, 132]], '#6b5344', 9); limb([[206, 158], [244, 128]], '#6b5344', 9); limb([[196, 224], [204, 196], [198, 168]], '#54402f', 3); limb([[216, 220], [210, 194]], '#54402f', 2.4);
        for (const [x, y, r, c] of [[150, 124, 34, '#6d8456'], [248, 122, 36, '#6d8456'], [176, 98, 36, '#7f9764'], [224, 96, 38, '#7f9764'], [200, 118, 40, '#768d5c'], [200, 78, 30, '#8ca470']]) oval(x + Math.sin(now * 0.8 + x) * 1, y, r * 1.15, r * 0.82, c);
        for (let n = 0; n < 60; n++) { const t = RN[n] * TAU, r = Math.sqrt(RN[n + 60]), x = 200 + Math.cos(t) * 78 * r + Math.sin(now * 0.8 + n) * 1, y = 106 + Math.sin(t) * 42 * r; oval(x, y, 6, 2, n % 3 ? '#a9bd84' : '#5d7449', RN[n + 120] * 3); }
        for (let n = 0; n < 7; n++) { const u = mod(now * 0.35 + RN[n + 9], 1), x = 130 + n * 23; oval(x, 140 + u * u * 88, 1.4, 2.6, `rgba(220,240,250,${0.9 * (1 - u)})`); }
        water(296, now * 0.7, '#6d6a92', 2.6, 2, 0.3);
      });
    },
    /** 方舟顶上：掀开顶盖，看天，看地 */
    roof({ now, p }) {
      const v = cam(p, now); S.sky('day', v, now, { sun: [330, 16, 14], hills: null });
      lens(v, 0.3, () => { ridge(196, 34, '#9fb0b0', 0.011, 1); }); lens(v, 0.5, () => ridge(224, 26, '#b3a07e', 0.014, 3)); lens(v, 0.7, () => { ridge(258, 22, '#b8925f', 0.012, 5); });
      lens(v, 1, () => {
        poly([[330, 1200], [340, 262], [430, 276], [560, 312], [720, 330], [1900, 340], [1900, 1200]], '#c39a64'); poly([[340, 262], [430, 276], [560, 312], [720, 330], [560, 326], [430, 292], [340, 282]], '#d8b47c'); for (let n = 0; n < 11; n++) { const x = 372 + n * 46, y = 300 + n * 5 + (n % 3) * 14; limb([[x, y], [x + 9, y + 5], [x + 20, y + 1]], '#a07a4a', 2); }
        for (const [x, y, k] of [[420, 288, 0.5], [520, 316, 0.6], [610, 330, 0.5]]) S.rock(x, y, k);
        // 船里的人，露出上半身
        const up = p.off, h = [16 + up * 6, -86 - up * 6]; for (const [w, x, f] of [['japheth', 70, 1], ['ham', 116, 1], ['shem', 244, p.look > 0.5 ? 1 : -1]]) person(w, x, 252, { k: 1, face: p.look > 0.5 ? 1 : f, nod: up > 0.9 ? -0.1 : -0.25, h1: up < 0.9 ? h : undefined, h2: up < 0.9 ? [10, -92] : undefined });
        person('noah', lerp(180, 300, p.look), 252, { k: 1, face: 1, nod: lerp(up > 0.9 ? 0.05 : -0.25, 0.4, p.look), lean: 0.22 * p.look, h1: p.look > 0.3 ? [26, -50] : up < 0.9 ? h : undefined });
        box(-1500, 200, 1830, 1000, '#54392e'); poly([[330, 200], [352, 188], [352, 1200], [330, 1200]], '#3a2620'); for (let r = 0; r < 12; r++) limb([[-1500, 222 + r * 24], [330, 222 + r * 24]], '#33231e', 2); for (let n = 0; n < 30; n++) limb([[320 - n * 61, 200 + (n % 2) * 22], [320 - n * 61, 222 + (n % 2) * 22]], '#33231e', 2); box(-1500, 194, 1836, 10, '#80604a', 2);
        // 顶盖：左边做轴往上掀
        const a = -1.35 * up; put(20, 196, 1, () => { poly([[0, -12], [326, -12], [340, 0], [0, 0]], '#8a6650'); poly([[0, 0], [340, 0], [336, 8], [0, 8]], '#5a4034'); for (let n = 1; n < 6; n++) limb([[n * 56, -11], [n * 56, -1]], '#5a4034', 2); }, a); box(-1500, 184, 1516, 12, '#8a6650');
      });
    },
    /** 门打开，下到地上。m: 0 挪亚 1 妻子也下来 2 动物往外走 */
    door({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m, X = 200, Y = 232, at = (u) => A.rampY(u, X, Y); wash(PAL.day);
      lens(v, 1, () => {
        A.arkWall(X, Y, { door: p.open, lit: 0.7 }); box(-1500, Y + 2, 3400, 900, '#c39a64'); box(-1500, Y + 2, 3400, 5, '#dcb983'); for (let n = 0; n < 40; n++) { const x = -900 + n * 47, y = Y + 14 + (n % 4) * 13; limb([[x, y], [x + 11, y + 2]], '#a57f4e', 2); } for (let n = 0; n < 24; n++) { const x = -800 + n * 71; limb([[x, Y + 6], [x - 3, Y - 2]], '#8fae52', 2); limb([[x, Y + 6], [x + 3, Y - 3]], '#a5c065', 2); }
        const nx = p.nx, walk = nx < 184 && nx > -160;
        if (m < 2) {
          if (nx > 100) poly([[150, 60], [252, 60], [252, 198], [150, 198]], `rgba(255,240,200,${0.18 * p.open})`);
          clip(X - 48, 50, 400, 400, () => { if (m === 0 && p.open > 0.4 && nx > 100) { person('noahwife', 216, 198, { k: 0.58, face: -1 }); } }); if (m === 0 && nx < 0) person('noahwife', nx + 66, at(nx + 66), { k: 0.58, face: -1, step: walk ? now * 5 + 1 : null });
          if (p.open > 0.3) person('noah', nx, at(nx), { k: 0.62, face: -1, step: walk ? now * 5 : nx < -100 ? (s > 3.4 && s < 4.6 ? now * 5 : null) : null, nod: nx < 0 ? 0.35 : -0.05, h1: nx > 100 ? [16, -92] : undefined });
          if (m === 1) { person('shem', -20, at(-20), { k: 0.63, face: -1 }); person('shemwife', 8, at(8), { k: 0.58, face: -1 }); person('noahwife', -212, 236, { k: 0.58, face: 1, sit: p.bend, seat: 13, lean: 0.95 * p.bend, nod: 0.1 * p.bend, h1: p.bend > 0.5 ? [40, -3] : undefined, h2: p.bend > 0.5 ? [30, -2] : undefined });  }
        } else {
          EIGHT.forEach((w, i) => person(w, -330 + (i % 4) * 30 - (i > 3 ? 150 : 0), 240 + (i % 2) * 4, { k: 0.6, face: 1, nod: -0.02 }));
          const L = ['elephant', 'elephant', 'giraffe', 'giraffe', 'ox', 'cow', 'lion', 'lioness', 'deer', 'doe', 'sheep', 'sheep', 'goat', 'goat', 'camel', 'camel', 'bear', 'bear', 'hare', 'hare', 'tortoise', 'tortoise'], WD = { elephant: 100, giraffe: 68, hare: 28, tortoise: 34, sheep: 44, goat: 44 }; let o = -230 - s * 26; const row = L.map((q) => { const u = o; o += (WD[q] ?? 66); return [q, u]; }); // 从门里一只一只出来，往左走
          for (const [q, u] of row.reverse()) if (u < 214 && u > -1000) clip(-1500, -300, 1748, 900, () => fade(cl((214 - u) / 24), () => A.beast(q, u, u > -400 ? at(u) + 8 : Y + 8, 0.62, now + u * 0, { face: -1, go: 1 })));
          for (let n = 0; n < 12; n++) { const u = mod(now * 0.12 + n / 12, 1), kd = ['dove', 'swift', 'red', 'gold'][n % 4]; A.bird(lerp(214, -460, u), lerp(120, -10 + (n % 5) * 22, Math.sqrt(u)) + Math.sin(now * 3 + n) * 5, 0.75, now + n, { face: -1, kind: kd }); }
        }
        if (m < 2) A.arkDoor(X, Y, { door: p.open }); else A.arkDoor(X, Y, { door: 1 });
      });
    },
    /** 山坡和停在上面的方舟。m: 0 没有人 1 挪亚一个人 2 动物在草上 */
    land({ s, now, p, B }) {
      if (B.p.m) p.green = 1; const v = cam(p, now), m = B.p.m, t = (p.days * s * Math.PI) / 2, n0 = p.days * (0.5 - 0.5 * Math.cos(t * 2)); wash(tint(PAL.day, PAL.night, n0 * 0.9), -140, 180);
      const c = (a, b) => mix(mix(a, b, p.green), '#141c3a', n0 * 0.6); lens(v, 0.14, () => { if (n0 > 0.3) stars(n0, now); const u = p.days > 0.05 ? mod(t / Math.PI + 0.5, 1) : 0.68; sunAt(lerp(-80, 480, u), 110 - Math.sin(u * Math.PI) * 100, 13, 1 - n0); }); lens(v, 0.2, () => clouds(now, 1 - n0 * 0.8, '255,250,236', 0));
      lens(v, 0.35, () => ridge(168, 34, c('#a8a49a', '#8fa8a0'), 0.011, 1)); lens(v, 0.6, () => ridge(196, 26, c('#a8906c', '#8ea472'), 0.013, 3));
      lens(v, 1, () => {
        poly([[-1500, 900], [-1500, 262], [-200, 236], [40, 206], [170, 158], [230, 150], [380, 150], [450, 168], [600, 216], [1900, 270], [1900, 900]], c('#b8925f', '#93a35f')); poly([[380, 150], [450, 168], [600, 216], [1900, 270], [1900, 900], [470, 900], [420, 240]], c('#a57f4e', '#7f9152'));
        A.ark(302, 152, 0.24, { lit: 0.35 + 0.5 * n0, rot: -0.01, door: m ? 1 : 0, ramp: m ? 1 : 0, cover: 0.4 });
        for (let n = 0; n < 46; n++) { const x = -330 + n * 23, y = 246 + (n % 5) * 14; p.green > 0.1 ? (limb([[x, y], [x - 3, y - 8 * p.green]], '#6f8f4a', 2), limb([[x, y], [x + 3, y - 9 * p.green]], '#a5c065', 2)) : 0; if (p.green < 0.9 && n % 2) limb([[x, y], [x + 8, y + 4], [x + 17, y + 1]], `rgba(120,86,48,${1 - p.green})`, 2); }
        for (const [x, y, k] of [[36, 238, 0.8], [420, 244, 1], [-150, 262, 1.1]]) S.rock(x, y, k);
        if (m === 1) { person('noah', 160, 262, { k: 0.72, face: Math.sin(s * 0.9 + 0.4) > 0 ? -1 : 1, nod: -0.06, h1: [18, -60] }); for (let n = 0; n < 9; n++) A.beast(['deer', 'camel', 'sheep', 'ox', 'goat'][n % 5], -120 - n * 26 - s * 5, 214 + n * 2.6, 0.13, now, { face: -1, go: 1 }); for (let n = 0; n < 6; n++) A.bird(420 + n * 17 + s * 7, 66 + (n % 3) * 9 - s * 2, 0.24, now + n, { kind: 'raven' }); }
        if (m === 2) { A.beast('deer', 250, 238, 0.42, now); A.beast('doe', 300, 242, 0.42, now, { face: -1 }); A.beast('sheep', 90, 252, 0.6, now); A.beast('sheep', 134, 258, 0.6, now, { face: -1 }); A.beast('elephant', 20, 236, 0.4, now, { go: 1 }); A.beast('ox', 210, 268, 0.6, now); A.beast('hare', 330, 266, 0.8, now); A.beast('goat', 366, 256, 0.6, now, { face: -1 }); for (let n = 0; n < 7; n++) A.bird(mod(now * 22 + n * 90, 640) - 100, 120 + (n % 3) * 16 + Math.sin(now + n) * 5, 0.5, now + n, { kind: ['swift', 'gold', 'dove', 'red'][n % 4] }); }
      });
    },
    /** 坛。m: 1 搬石头 2 牵来洁净的牲畜 3 八个人站在火边 */
    altar({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.m, late = B.at.startsWith('火边') || B.at.startsWith('天边'); if (B.at.startsWith('火边')) { p.fire = B.p.fire; p.up = B.p.up; } S.sky(late ? 'dusk' : 'dawn', v, now, { sun: late ? [60, 150, 16] : [70, 116, 15], hills: late ? ['#8a6488', '#6a4c70'] : ['#a88a96', '#8f7480'], y: 196 });
      if (p.cloud > 0.01) lens(v, 0.4, () => fade(p.cloud, () => { for (const [x, y, a, b2, c] of [[372, 74, 44, 9, '#8f7a98'], [352, 66, 22, 12, '#a48fae'], [380, 60, 26, 16, '#a48fae'], [402, 68, 18, 10, '#8f7a98'], [374, 76, 40, 6, '#6f5c80']]) oval(x + now * 0.6, y, a, b2, c); }));
      lens(v, 0.6, () => { poly([[-300, 700], [-60, 214], [20, 188], [130, 186], [210, 214], [340, 700]], late ? '#6d5a5a' : '#9a8468'); A.ark(74, 188, 0.2, { lit: 0.2, door: 1, ramp: 1, cover: 0.4 }); });
      lens(v, 1, () => {
        flat(230, late ? '#6f6a4a' : '#97955c'); for (let n = 0; n < 50; n++) { const x = -420 + n * 25, y = 238 + (n % 4) * 15; limb([[x, y], [x + 2, y - 7]], late ? '#8d8a58' : '#b9bd72', 2); }
        if (p.light > 0.01) S.above(228, 170, p.light, now);
        const ST = [[-28, -12, 20, 12], [-7, -13, 18, 13], [12, -12, 18, 12], [-22, -25, 22, 13], [1, -25, 23, 13], [-15, -35, 30, 10]], n1 = p.build * 6;
        // 烟
        if (p.fire > 0.05) for (let n = 0; n < 22; n++) { const u = mod(now * 0.07 + n / 22, 1); oval(228 + Math.sin(u * 7 + now * 0.4) * (3 + u * 13), 158 - u * 250 * (0.4 + 0.6 * p.up), 5 + u * 17, 5 + u * 13, `rgba(238,230,226,${0.3 * (1 - u) * cl(p.fire * 2)})`); }
        if (m >= 2) S.altar(228, 234, 1.15, now, 30 * p.fire); else put(228, 234, 1.15, () => ST.forEach(([x, y, w, h], i) => { const a = cl(n1 - i); if (a > 0.02) box(x, y - (1 - a) * 14, w, h, i % 2 ? '#a08c78' : '#8c7a6a', 4); }));
        for (const [x, y, k] of [[20, 246, 0.6], [360, 250, 0.7], [-40, 252, 0.8]]) S.rock(x, y, k);
        if (m === 1) { const last = p.build > 0.9, u = mod(s / 5, 1), x = last ? 176 : lerp(70, 172, cl(s / 3.6)), wk = !last && s < 3.6; person('noah', x, 238, { step: wk ? now * 5 : null, lean: wk ? 0.18 : 0.4, nod: 0.2, h1: [32, wk ? -42 : -34], h2: [26, wk ? -38 : -30] }); if (!last || s < 1.5) box(x + 20, wk ? 184 : 192, 23, 14, '#a08c78', 5); person('shem', 316, 238, { face: -1, lean: 0.3, nod: 0.2, h1: [32, -36], h2: [28, -32] }); if (!last) box(272, 194, 21, 13, '#8c7a6a', 5); }
        if (m === 2) { person('noah', 166, 238, { nod: 0.05, h1: [30, -58], h2: [22, -50] }); A.beast('sheep', 104, 240, 0.95, now); A.beast('ox', 26, 238, 0.85, now); A.beast('goat', 350, 240, 0.95, now, { face: -1 }); person('japheth', 404, 238, { face: -1, h1: [26, -44] }); A.bird(280, 223, 0.8, now, { fly: 0, face: -1 }); A.bird(302, 225, 0.8, now, { fly: 0, face: -1 }); }
        if (m === 3) { [['noah', 166, 1], ['noahwife', 130, 1], ['shem', 92, 1], ['shemwife', 58, 1], ['ham', 292, -1], ['hamwife', 326, -1], ['japheth', 362, -1], ['japhethwife', 396, -1]].reverse().forEach(([w, x, f]) => person(w, x, 239, { k: /wife/.test(w) ? 0.94 : 1, face: f, nod: w === 'noah' ? (p.cloud > 0.5 || p.light > 0.5 ? -0.34 : 0.12) : p.light > 0.5 ? -0.2 : 0.16, breath: Math.sin(now * 1.2 + x) * 0.5 })); if (p.fire > 0.1) glow(228, 196, 150, 0.35 * p.fire, '255,190,110'); }
      });
    },
    /** 一年走过去：播种、收割、冬天、黑夜、天又亮 */
    cycle({ s, now, B }) {
      const v = { cx: lerp(60, 1010, ramp(s, 0.2, B.dur - 0.6)), cy: 146, z: 1.12 }, W = 260;
      const SK = ['#9cc4d0', '#8cc0dc', '#b9c6d0', '#1d2652', '#e8a880'], LO = ['#f0e4bc', '#f8dfa0', '#e8ecee', '#46487a', '#fbdca4'], GR = ['#8a6a48', '#c79a4a', '#e6ebee', '#39406a', '#8fa05c'];
      const strip = (cs, y0, h) => { cs.forEach((c, i) => { const q = g.createLinearGradient(-60 + i * W, 0, 130 + i * W, 0); q.addColorStop(0, i ? cs[i - 1] : c); q.addColorStop(1, c); g.fillStyle = q; g.fillRect(-60 + i * W, y0, W + 1, h); }); box(-1500, y0, 1441, h, cs[0]); box(-60 + 5 * W, y0, 1500, h, cs[4]); };
      lens(v, 1, () => {
        strip(SK, -600, 900); g.save(); g.globalAlpha = 0.6; const q = g.createLinearGradient(0, 40, 0, 230); q.addColorStop(0, 'rgba(255,240,210,0)'); q.addColorStop(1, 'rgba(255,240,210,.8)'); g.fillStyle = q; g.fillRect(-1500, 40, 2180, 200); g.restore();
        sunAt(330, 40, 16); glow(790, 48, 80, 0.5, '200,215,255'); oval(790, 48, 13, 13, '#f1ecd8'); for (let n = 0; n < 34; n++) oval(690 + RN[n] * 230, -60 + RN[n + 40] * 200, 1.1, 1.1, `rgba(240,236,255,${0.5 + 0.4 * Math.sin(now * 2 + n)})`); sunAt(1080, 188, 19);
        strip(GR, 226, 900);
        // 播种
        for (let n = 0; n < 7; n++) limb([[-150 + n * 44, 236], [-190 + n * 50, 330]], '#6e5236', 5); { const u = Math.sin(now * 2.2) * 0.5 + 0.5; person('shem', 60, 236, { step: now * 3, h1: [lerp(18, 38, u), lerp(-40, -58, u)], h2: [12, -46] }); box(58, 180, 17, 14, '#c9a86a', 4); for (let n = 0; n < 9; n++) { const t = mod(now * 0.9 + n / 9, 1); oval(98 + t * 26 + n * 2, 184 + t * t * 50, 1.6, 1.6, '#f0d890'); } }
        // 收割
        S.wheat(228, 300, 240, 48, now); S.wheat(372, 440, 240, 48, now, 390); person('japheth', 330, 238, { lean: 0.5, nod: 0.15, h1: [34, -28], h2: [28, -26] }); limb([[360, 212], [368, 200], [380, 202]], '#d8dde0', 3); for (const x of [404, 424]) put(x, 240, 1, () => { poly([[-9, 0], [-4, -16], [-11, -34], [11, -34], [4, -16], [9, 0]], '#e0b050'); limb([[-5, -16], [5, -16]], '#a87c2c', 3); });
        // 冬天
        limb([[590, 232], [592, 176], [576, 146]], '#5d4a44', 7); limb([[592, 180], [612, 142]], '#5d4a44', 5); limb([[580, 154], [564, 140]], '#5d4a44', 3); limb([[606, 154], [622, 144]], '#5d4a44', 3); S.tent(690, 238, 0.7, 0.9); person('noahwife', 540, 238, { lean: 0.12, nod: 0.2, h1: [10, -56], h2: [8, -52] }); for (let n = 0; n < 40; n++) { const y = mod(RN[n] * 260 + now * 26, 260) - 20; oval(480 + RN[n + 50] * 210 + Math.sin(now + n) * 6, y, 1.8, 1.8, 'rgba(255,255,255,.9)'); }
        // 夜 → 天亮
        S.tent(850, 238, 1, 0.8); for (const x of [768, 790]) S.sheep(x, 240, 0.9, now, '#c9cbe0', 1, 1); person('noah', 1010, 238, { face: 1, nod: -0.12 }); person('child', 1048, 238, { k: 0.62, face: 1, h1: [16, -62] }); for (let n = 0; n < 24; n++) { const x = 960 + n * 14; limb([[x, 244], [x + 2, 236]], '#b9c878', 2); }
      });
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
