// 《妙法莲华经》第 2 章（序品），「讲成故事」：满山的人等佛开口，佛却入定了，眉间一道光照到东方。弥勒不明白，去问文殊；文殊讲起很久以前同样的一天，讲到最后，那个学一遍忘一遍的人就是弥勒自己。
// 佛、菩萨只画光：佛是暖金色，弥勒玫红，文殊橙，妙光也是橙（他就是从前的文殊），求名也是玫红（他就是从前的弥勒）。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { PEAK, lotusStage } from './lotus-stage.js';
import { RN, chain } from './people.js';

const HILL = { cx: 200, cy: 146, z: 0.8, still: 0, fall: 0, sway: 0, ray: 0, palm: 0, ask: 0, look: 0, up: 0, ananda: 0 };
const START = {
  hill: HILL, east: { cx: 330, cy: 150, z: 1, on: 0 }, depth: { cx: 200, cy: 470, z: 1.1, on: 0 },
  give: { cx: 200, cy: 150, z: 1.1, hand: 0 }, king: { cx: 200, cy: 150, z: 1.1, off: 0 }, cave: { cx: 200, cy: 150, z: 0.95 }, walk: { cx: 200, cy: 150, z: 1, x: 90 }, scold: { cx: 200, cy: 150, z: 1.1 }, meal: { cx: 170, cy: 150, z: 1.1, x: 40 }, towers: { cx: 200, cy: 190, z: 1.1 }, all: { cx: 200, cy: 150, z: 1.15 },
  old: { cx: 200, cy: 146, z: 0.8, still: 0, fall: 0, sway: 0, ray: 0, told: 0, hush: 0, dim: 0 }, line: { cx: -60, cy: 146, z: 1.1 }, sons: { cx: 180, cy: 150, z: 1, x: 0 }, lamp: { cx: 200, cy: 150, z: 1.3, out: 0 },
  school: { cx: 200, cy: 150, z: 0.95, drop: 0 }, gifts: { cx: 200, cy: 150, z: 1.2 }, doors: { cx: 90, cy: 150, z: 1.1, x: 40 }, town: { cx: 200, cy: 150, z: 1, spread: 0 }, bow: { cx: 60, cy: 150, z: 1.15, x: 40 },
};
Object.assign(START, {
  hillRay: { ...HILL, still: 1, fall: 1, ray: 0, cx: 300, cy: 146, z: 1.6 }, hillAsk: { ...HILL, still: 1, fall: 0.5, ray: 1, look: 1, cx: 200, cy: 150, z: 1 },
  hillTell: { ...HILL, still: 1, fall: 0.5, ray: 1, ask: 1, cx: 212, cy: 150, z: 1.3 }, hillEnd: { ...HILL, still: 1, fall: 1, ray: 0.7, ask: 1, cx: 212, cy: 160, z: 1.6 }, schoolLate: { cx: 90, cy: 170, z: 1.7, drop: 0.4 },
  oldLater: { cx: 200, cy: 150, z: 1.1, still: 1, fall: 1, sway: 0, ray: 1, told: 0, hush: 0, dim: 0 }, oldNight: { cx: 200, cy: 150, z: 1, still: 0, fall: 0, sway: 0, ray: 0, told: 1, hush: 1, dim: 1 },
});
export const BEATS = chain(START, [
  ['王舍城外有一座山', 'hill', 7, { z: 0.72, cx: 170, cy: 142 }],
  ['跟了佛多年的一千二百位弟子', 'hill', 7, { cx: 112, cy: 186, z: 1.7 }],
  ['佛的姨母也来了', 'hill', 6, { cx: 452, cy: 188, z: 1.75 }],
  ['阿难坐在边上', 'hill', 6, { cx: 384, cy: 192, z: 2.5 }],
  ['还有菩萨，八万位', 'hill', 7, { cx: 200, cy: 128, z: 1.5 }],
  ['天上的神来了', 'hill', 6, { cx: 90, cy: 110, z: 1.05, up: 1 }],
  ['佛刚讲完一部长长的经', 'hill', 6, { up: 0, cx: 280, cy: 158, z: 1.25 }],
  ['一朵花落在阿难的膝上', 'hill', 6, { ananda: 1, cx: 388, cy: 208, z: 3.2 }],
  ['他抬起头', 'hill', 7, { fall: 1, ananda: 2, cx: 330, cy: 130, z: 1.15 }],
  ['接着，地动了', 'hill', 6, { sway: 1, cx: 130, cy: 176, z: 1.4 }],
  ['没有人跑', 'hill', 6, { sway: 0, cx: 200, cy: 150, z: 0.9 }],
  ['两道眉毛中间', 'hillRay', 7, { ray: 0.16, cx: 304, cy: 140, z: 2.4 }],
  ['它越过人群', 'hillRay', 7, { ray: 1, look: 1, cx: 120, cy: 132, z: 0.86 }],
  ['这道光照向东方一万八千个佛土', 'east', 7, { on: 0.3, cx: 210 }],
  ['像夜里的窗子', 'east', 8, { on: 1, cx: -160, z: 0.86 }],
  ['最底下照到地狱', 'depth', 9, { on: 1, cy: -230 }],
  ['放出光的这一位', 'hillAsk', 6, { cx: 316, cy: 140, z: 1.8 }],
  ['弥勒也在看', 'hillAsk', 6, { cx: 172, cy: 144, z: 2.3 }],
  ['能回答的那一位正在定中', 'hillAsk', 6, { cx: 280, cy: 160, z: 1.3 }],
  ['他看看四周', 'hillAsk', 6, { look: 0.4, cx: 92, cy: 192, z: 2.1 }],
  ['他想到了一位', 'hillAsk', 6, { cx: 252, cy: 144, z: 2.4 }],
  ['他看见有人在布施', 'give', 7, { hand: 1, cx: 212, cy: 164, z: 1.3 }],
  ['他看见一些国王', 'king', 7, { off: 1, cx: 190, cy: 160, z: 1.6 }],
  ['有人一个人走进山洞', 'cave', 6, { cx: 214, cy: 176, z: 1.5 }],
  ['有人在树林里走过来', 'walk', 7, { x: 300, cx: 214, cy: 158, z: 1.25 }],
  ['有人被骄傲的比丘指着骂', 'scold', 7, { cx: 220, cy: 156, z: 1.5 }],
  ['有人端着热饭和药', 'meal', 7, { x: 170, cx: 210, cy: 168, z: 1.4 }],
  ['每个人做的事都不一样', 'all', 7, { cx: 200, cy: 150, z: 0.92 }],
  ['光里还有塔', 'towers', 7, { cx: 200, cy: 150, z: 0.92 }],
  ['塔高得望不到顶', 'towers', 8, { cx: 214, cy: -20, z: 1.3 }],
  ['他的一道光今天照遍世界', 'hillTell', 6, { cx: 190, cy: 132, z: 1.1 }],
  ['这四众满怀期待', 'hillTell', 6, { look: -1, cx: 458, cy: 184, z: 1.6 }],
  ['文殊没有猜', 'hillTell', 6, { look: -1, cx: 256, cy: 148, z: 2.5 }],
  ['那是数也数不清的年代以前', 'line', 9, { cx: 560, z: 1 }],
  ['最后那一位，出家以前是个王子', 'sons', 8, { x: 1, cx: 214, cy: 164, z: 1.2 }],
  ['有一天，这位佛讲完一部长长的经', 'old', 8, { still: 1, fall: 1, sway: 1, cx: 220, cy: 146, z: 1 }],
  ['然后，一道光从他两眉之间出来', 'old', 7, { sway: 0, ray: 1, cx: 170, cy: 136, z: 1.05 }],
  ['山上的人听到这里', 'hillTell', 6, { look: -1, cx: 176, cy: 188, z: 1.9 }],
  ['那一次，光收了以后', 'oldLater', 7, { ray: 0, still: 0, told: 1, cx: 262, cy: 150, z: 1.8 }],
  ['整整讲了六十个中劫', 'oldLater', 8, { hush: 0.6, fall: 0.3, cx: 180, cy: 156, z: 0.95 }],
  ['就在今天半夜', 'oldNight', 7, { cx: 268, cy: 152, z: 1.5 }],
  ['刚听完这样的话', 'oldNight', 7, { dim: 1.2, hush: 2, cx: 130, cy: 188, z: 1.6 }],
  ['像燃料耗尽的灯火一样', 'lamp', 9, { out: 1, cx: 200, cy: 150, z: 1.9 }],
  ['妙光把那部经接了过来', 'school', 7, { cx: 214, cy: 150, z: 1.1 }],
  ['他有八百个学生', 'school', 6, { cx: 116, cy: 184, z: 1.7 }],
  ['教一遍忘一遍', 'school', 8, { drop: 1, cx: 116, cy: 204, z: 2.7 }],
  ['他惦记的是别的东西', 'gifts', 7, { cx: 200, cy: 158, z: 1.5 }],
  ['别人在读经', 'doors', 9, { x: 560, cx: 520, cy: 164, z: 1.25 }],
  ['人们就给他起了个名字', 'town', 7, { spread: 1, cx: 200, cy: 146, z: 0.92 }],
  ['可是他也做过好事', 'bow', 9, { x: 560, cx: 560, cy: 150, z: 1.2 }],
  ['文殊讲到这里', 'hillEnd', 7, { cx: 212, cy: 146, z: 2.4 }],
  ['文殊的话还没有完', 'hillEnd', 7, { cx: 176, cy: 140, z: 1.7 }],
  ['所以文殊认得这道光', 'hillEnd', 6, { ray: 1, cx: 250, cy: 138, z: 1.25 }],
  ['满山的人合起手掌', 'hillEnd', 7, { palm: 1, ray: 0.35, cx: 104, cy: 190, z: 1.8 }],
  ['佛还在定中', 'hillEnd', 7, { ray: 0, cx: 226, cy: 168, z: 1.5 }],
]);

const sets = (K) => {
  const { g } = K, S = lotusStage(K), { poly, limb, box, oval, glow, fade, put, wash, lens, person, monk, buddha, bodhisattva, listeners, sitter, lights, beam, flowers, seat, cam, stars, ridge, flat, curve, shape, u1, tree, stupa } = S;
  const slide = (v, a, now) => ({ ...v, cx: v.cx + Math.sin(now * 5.2) * 5 * a, cy: v.cy + Math.sin(now * 4.1 + 1) * 3 * a });
  /** 照进来的那道光：罩在每个光里的小场面上 */
  const shaft = (now, a = 1) => { const q = g.createLinearGradient(420, -60, 120, 240); q.addColorStop(0, `rgba(255,240,190,${0.42 * a})`); q.addColorStop(1, 'rgba(255,240,190,0)'); poly([[330, -200], [640, -200], [330, 420], [-60, 420]], q); for (let n = 0; n < 14; n++) { const u = u1(RN[n] + now * 0.05); oval(420 - u * 300 + RN[n + 20] * 60, -20 + u * 240, 1.3, 1.3, `rgba(255,248,214,${0.8 * Math.sin(Math.PI * u) * a})`); } };
  const hill = ({ s, now, p, B }) => {
    const v = slide(cam(p, now), p.sway, now), lk = p.look; S.peak(v, now, { time: 'day' }); if (p.ray > 0.02) { g.fillStyle = `rgba(34,30,84,${0.5 * cl(p.ray * 1.4)})`; g.fillRect(-1600, -900, 3600, 2200); } // 光出来时，天和山都暗下去一点
    if (p.ray > 0.02) lens(v, 1, () => beam(PEAK.seat - 2, PEAK.light - 8, Math.PI + 0.13, 1500, 210, p.ray, '255,244,200', 0.8));
    if (p.up > 0.02) lens(v, 0.8, () => S.devas(20, lerp(-60, 44, p.up), p.up, now, 6, 52));
    lens(v, 1, () => {
      listeners(-620, 250, 203, 30, 3, 0.5, now, { face: lk > 0.5 ? -1 : 1, bow: p.palm * 0.6 }); listeners(410, 1000, 203, 20, 3, 0.5, now, { face: lk > 0.5 ? -1 : -1, bow: p.palm * 0.6, o: 90 });
      for (let n = 0; n < 9; n++) { const x = [30, 62, 96, 128, 460, 492, 524, -20, -58][n], y = [158, 142, 160, 144, 146, 160, 140, 148, 162][n]; bodhisattva(['255,190,190', '178,236,206', '200,226,255', '214,186,255'][n % 4], x, y, now, { r: 5.6, seat: 0, bright: 0.6 }); }
      seat(PEAK.seat, 232, 1); buddha(PEAK.seat, PEAK.light, now, { still: p.still, bright: 1 + 0.12 * p.ray });
      if (p.ray > 0.02) { glow(PEAK.seat - 1, PEAK.light - 8, 26, cl(p.ray * 5), '255,255,240'); oval(PEAK.seat - 1, PEAK.light - 8, 3.4, 3.4, '#ffffff'); }
      bodhisattva('maitreya', 172 + p.ask * 5, 148, now, { r: 10, bright: 1 }); bodhisattva('manjushri', 252 - p.ask * 3, 146, now, { r: 10, bright: 1 + p.ask * 0.2 });
      const f = lk > 0.5 ? -1 : 1, nod = lk ? -0.18 : 0, q = p.palm;
      monk('kashyapa', 34, 240, { now, face: f, nod, palm: q, bow: q * 0.3 }); monk('maudgalyayana', 88, 246, { now, face: f, nod, palm: q, bow: q * 0.3 }); monk('shariputra', 146, 242, { now, face: f, nod, palm: q, bow: q * 0.3 });
      monk('gotami', 440, 240, { now, face: -1, nod, palm: Math.max(q, 0.6) }); monk('nun', 488, 246, { now, face: -1, nod, palm: q }); monk('nun2', 534, 240, { now, face: -1, nod, palm: q });
      const an = p.ananda; monk('ananda', 388, 246, { now, face: -1, nod: an > 1 ? -0.32 * (an - 1) + 0.24 * (2 - an) : an * 0.24, palm: q });
      if (an > 0.02) { const u = cl(an), y = lerp(120, 224, u); put(374 + Math.sin(u * 7) * 7 * (1 - u), y, 1, () => { for (let n = 0; n < 5; n++) { const t = (n / 5) * TAU; oval(Math.cos(t) * 3.4, Math.sin(t) * 2.4, 3, 2.1, n % 2 ? '#fff6ec' : '#fbd3da', t); } oval(0, 0, 1.6, 1.4, '#f0b451'); }, (1 - u) * 4); }
    });
    if (p.fall > 0.02) lens(v, 1, () => flowers(now, p.fall));
  };
  /** 从前那座山：傍晚的颜色，没有那块像鹫的岩石，树也换一种 */
  const old = ({ now, p }) => {
    const v = slide(cam(p, now), p.sway, now), d = cl(p.dim), t = d > 0.5 ? 'night' : 'dusk'; S.peak(v, now, { time: t, fig: 0, crag: 0 });
    lens(v, 1, () => { S.blossom(330, 224, 1.7, now, d > 0.5 ? '#6f5a94' : '#e3937c', d > 0.5 ? '#564578' : '#c4705f'); });
    if (p.ray > 0.02) lens(v, 1, () => beam(PEAK.seat - 2, PEAK.light - 8, Math.PI + 0.13, 1500, 210, p.ray, '255,236,190', 0.8));
    lens(v, 1, () => {
      listeners(-620, 236, 203, 28, 3, 0.5, now, { bow: p.hush > 1 ? (p.hush - 1) * 0.9 : 0, o: 40, dark: 0 }); listeners(410, 1000, 203, 20, 3, 0.5, now, { face: -1, o: 130, bow: p.hush > 1 ? (p.hush - 1) * 0.9 : 0 });
      seat(PEAK.seat, 232, 1, d > 0.5); buddha(PEAK.seat, PEAK.light, now, { still: p.still, bright: d > 0.5 ? 0.75 : 1 });
      if (p.told > 0.02) { bodhisattva('manjushri', 226, 158, now, { r: 10, a: p.told }); for (let n = 0; n < 7; n++) { const u = u1(n / 7 - now * 0.12 * -1), x = lerp(PEAK.seat - 26, 238, u); oval(x, lerp(PEAK.light, 156, u) - Math.sin(u * Math.PI) * 9, 2.2, 2.2, `rgba(255,248,214,${p.told * Math.sin(Math.PI * u)})`); } }
      const sad = cl(p.hush - 1); [['prince', 36], ['prince2', 92], ['monk', 148]].forEach(([w, x], i) => w === 'monk' ? monk('monk3', x, 244, { now, bow: sad * 0.7, palm: sad }) : monk(i ? 'monk2' : 'monk4', x, 240 + (i % 2) * 5, { now, bow: sad * (0.5 + i * 0.3), palm: i ? sad : 0 }));
    });
    if (p.fall > 0.02) lens(v, 1, () => flowers(now, p.fall));
  };
  /** 空中的一个小世界：一块地，上面有树有塔有人；lit 0 暗 → 1 被照亮 */
  const world = (x, y, k, i, lit, now) => put(x, y + Math.sin(now * 0.7 + i) * 2, k, () => {
    if (lit > 0.03) glow(0, -14, 92, 0.6 * lit, '255,226,150'); const c = (a, b) => (lit > 0.5 ? a : b);
    poly([[-46, 0], [46, 0], [28, 16], [8, 30], [-12, 24], [-32, 12]], c('#b98a5e', '#2a2a58')); oval(0, 0, 47, 8, c(['#a9c47c', '#e0bd84', '#8fc0a4'][i % 3], '#34366a')); const m = i % 4;
    if (m === 0) stupa(4, 0, 0.26, now, { shine: 0 }); if (m === 1) { S.mansion(0, 0, 0.42, { night: lit < 0.5, lit: 0 }); } if (m === 2) for (const [u, q] of [[-20, 0.42], [6, 0.56], [26, 0.36]]) tree(u, 0, q, c('#5d9a62', '#2c3f68'), c('#47804e', '#25345a')); if (m === 3) { for (let n = 0; n < 4; n++) sitter(-32 + n * 13, 2, 0.42, n + i, { dark: lit < 0.5 }); }
    if (m > 1 && lit > 0.4) buddha(m === 3 ? 28 : -2, -20, now, { r: 5, halo: 0, still: 1, a: lit });
    if (lit < 0.5) fade(0.5 - lit, () => {});
  });
  /** 有情节的小景的底：天色自己给，最后罩上那道光 */
  const scene = (p, now, back, front, a = 1) => { const v = cam(p, now); back(v); lens(v, 1, () => front(v)); shaft(now, a); };
  const doorway = (x, i, on) => { const c = ['#f0c79a', '#e9d9b8', '#eeb79a', '#f7e7c8'][i % 4]; box(x - 52, 104, 104, 126, c); box(x + 30, 104, 22, 126, 'rgba(90,50,40,.14)'); S.vault(x - 52, x + 52, 106, 20, ['#c4633f', '#a8543a', '#b9763f'][i % 3], '#8f4530'); S.arch(x, 230, 24, 76, on > 0.02 ? `rgb(${Math.round(lerp(90, 255, on))},${Math.round(lerp(54, 214, on))},${Math.round(lerp(50, 140, on))})` : '#5a3632'); if (on > 0.02) glow(x, 200, 56, 0.6 * on); for (const s of [-1, 1]) limb([[x + s * 34, 176], [x + s * 34, 164]], '#8a4a2a', 3); };
  const giftbox = (x, y, k, c, d) => put(x, y, k, () => { shape(c, () => { g.moveTo(-15, 0); g.quadraticCurveTo(-20, -18, -6, -22); g.lineTo(6, -22); g.quadraticCurveTo(20, -18, 15, 0); }); limb([[-7, -22], [7, -22]], d, 4); limb([[-4, -24], [-10, -32]], d, 3); limb([[4, -24], [10, -32]], d, 3); });
  return {
    hill, hillRay: hill, hillAsk: hill, hillTell: hill, hillEnd: hill, old, oldLater: old, oldNight: old,
    /** 光往东走，一个个世界亮起来 */
    east({ s, now, p }) {
      const v = cam(p, now); S.space(v, now, { clouds: 0, cs: ['#0a0e2c', '#1b1f52', '#3f3570'] }); const head = lerp(520, -620, p.on);
      lens(v, 1, () => { const q = g.createLinearGradient(head, 0, head + 900, 0); q.addColorStop(0, 'rgba(255,240,196,0)'); q.addColorStop(0.12, 'rgba(255,240,196,.5)'); q.addColorStop(1, 'rgba(255,236,186,.3)'); poly([[head, 150], [head + 260, 116], [1900, 40], [1900, 250], [head + 260, 178]], q); poly([[head, 150], [head + 300, 138], [1900, 112], [1900, 176], [head + 300, 158]], q);
        for (let r = 0; r < 3; r++) for (let n = 0; n < 12; n++) { const i = r * 12 + n, x = -640 + n * 104 + (r % 2) * 52 + RN[i] * 26, y = [66, 168, 262][r] + RN[i + 40] * 20, k = [0.55, 0.92, 0.72][r]; world(x, y, k, i, ramp(x - head, 0, 90), now); } });
    },
    /** 从最底下一直升到天的顶头 */
    depth({ now, p }) {
      const v = cam(p, now), cy = p.cy, t = cl((470 - cy) / 700), mixc = (a, b, u) => `rgb(${a.map((q, i) => Math.round(lerp(q, b[i], cl(u)))).join(',')})`;
      wash([mixc([40, 16, 34], [16, 22, 70], t * 1.6), mixc([96, 34, 40], [120, 120, 190], t * 1.3), mixc([170, 62, 44], [250, 220, 180], t)]); if (t > 0.5) lens({ ...v, cy: 140 }, 0.12, () => stars((t - 0.5) * 2, now));
      lens(v, 1, () => {
        // 地狱
        poly([[-900, 1100], [-900, 470], [-300, 500], [-120, 470], [0, 540], [140, 560], [300, 540], [420, 480], [700, 500], [1300, 460], [1300, 1100]], '#2a121c'); for (let n = 0; n < 7; n++) S.flames(-240 + n * 150, 590, 90, 60 + RN[n] * 40, now + n); glow(200, 560, 260, 0.6, '255,120,50'); for (const [x, y, i] of [[110, 556, 0], [168, 566, 1], [240, 560, 2], [292, 554, 3]]) S.walker(x, y, 0.8, i, { lay: 1 }); poly([[-900, 420], [-300, 400], [-60, 340], [40, 352], [-20, 400], [-120, 440], [-900, 480]], '#3a1a26'); poly([[1300, 420], [700, 400], [470, 340], [370, 356], [430, 410], [560, 440], [1300, 480]], '#3a1a26');
        // 地上
        poly([[-900, 300], [-900, 236], [-100, 226], [200, 220], [520, 228], [1300, 236], [1300, 300], [470, 330], [330, 306], [90, 312], [-60, 336]], '#8f6a4e'); poly([[-900, 246], [-900, 234], [-100, 224], [200, 218], [520, 226], [1300, 234], [1300, 246]], '#9fbd78'); tree(20, 226, 0.9, '#5d9a62', '#47804e'); tree(392, 228, 1, '#5d9a62', '#47804e'); S.hut(96, 224, 0.9, 1); S.swaddle && 0; person('laywoman', 176, 224, { k: 0.72, lean: 0.12, h1: [20, -44], h2: [16, -40] }); S.baby(190, 194, 0.7, now); person('layman', 262, 224, { k: 0.72, face: -1, lean: 0.18, nod: 0.2 }); B_bed(306, 226, now);
        // 天
        for (let n = 0; n < 9; n++) { const x = -260 + n * 116 + Math.sin(now * 0.3 + n) * 8, y = -20 - (n % 3) * 74; for (const [u, w, h] of [[-26, 34, 11], [0, 44, 16], [30, 34, 12]]) oval(x + u, y - (h - 12), w, h, 'rgba(255,248,240,.75)'); if (n % 2) S.mansion(x, y - 8, 0.4); } S.devas(200, -150, 1, now, 6, 64);
        for (let n = 0; n < 5; n++) { const x = 60 + n * 70, y = -250 - (n % 2) * 26; oval(x, y, 58, 15, 'rgba(255,250,240,.8)'); } S.mansion(204, -262, 0.72); glow(200, -330, 200, 0.6, '255,240,196');
      });
      const q = g.createLinearGradient(0, 0, 0, 280); q.addColorStop(0, 'rgba(255,240,196,.34)'); q.addColorStop(1, 'rgba(255,236,186,.16)'); poly([[150, -200], [260, -200], [330, 500], [80, 500]], q);
    },
    give: ({ now, p }) => scene(p, now, (v) => S.garden(v, now, { time: 'dusk', pondAt: null, hall: 0, fall: 0 }), () => { put(66, 236, 1, () => { for (const [x, o] of [[92, 0], [112, 1.2]]) S.kanthaka(x, o ? 3 : -4, 0.82, now + o, { rein: 0, saddle: 0, c: o ? '#fbf6ea' : '#e6dac4' }); limb([[24, -34], [92, -42]], '#8a5a34', 4); box(-46, -52, 74, 20, '#c2413c', 4); for (let n = 0; n < 6; n++) oval(-38 + n * 12, -42, 3.4, 3.4, '#f4cf7d'); for (const u of [-42, 24]) limb([[u, -52], [u, -96]], '#e0a040', 4); poly([[-58, -96], [-10, -120], [40, -96]], '#f7e7c8'); limb([[-58, -96], [40, -96]], '#f0b451', 3); S.wheel(-10, -19, 19, 0); }); const h = p.hand; person('merchant', 236, 238, { h1: [lerp(16, 34, h), lerp(-46, -56, h)], lean: 0.08 }); S.chest(214, 248, 0.6, 0); put(lerp(258, 279, h), lerp(188, 183, h), 1, () => { for (let n = 0; n < 5; n++) oval(-6 + n * 3, -3 - (n % 2) * 3, 3, 3, n % 2 ? '#fff0c0' : '#f0b451'); }); person('poor', 314, 238, { face: -1, lean: 0.2, nod: 0.1, h1: [33, -50], h2: [30, -46] }); person('child', 352, 240, { k: 0.62, face: -1, h1: [22, -58] }); }),
    king: ({ now, p }) => scene(p, now, (v) => S.palace(v, now, { time: 'dusk', lamps: 0.6 }), () => { const o = p.off, a = cl(o * 1.6), b = cl(o * 2 - 1); S.throne(70, 230, 0.95); if (b < 0.5) person('wonderking', 176, 236, { k: 1.05, h1: [lerp(12, 19, a), lerp(-50, -92, a)] }); else monk('monk4', 176, 236, { now, stand: 1, k: 1.05, bow: 0.2, palm: 1 }); S.couch(296, 238, 0.7, '#5a4a8f', '#43366f'); if (b >= 0.5) { poly([[280, 212], [281, 200], [288, 206], [294, 197], [300, 206], [307, 200], [308, 212]], '#f4cf7d'); oval(294, 208, 2, 2, '#c2413c'); S.locks(200, 240, 0.8); } person('steward', 366, 240, { face: -1, nod: 0.4, lean: 0.16, h1: [16, -52], h2: [15, -50] }); }),
    cave: ({ now, p }) => scene(p, now, (v) => S.wild(v, now, { time: 'dawn' }), () => { poly([[-700, 420], [-500, 150], [-220, 90], [-40, 20], [90, -20], [230, -36], [380, 10], [520, 90], [800, 130], [1200, 420]], '#7f6a72'); poly([[230, -36], [380, 10], [520, 90], [800, 130], [1200, 420], [420, 420], [340, 190], [300, 60]], '#6a5862'); shape('#2e2434', () => { g.moveTo(118, 244); g.quadraticCurveTo(110, 120, 200, 104); g.quadraticCurveTo(300, 110, 304, 244); }); glow(214, 214, 70, 0.55, '255,196,120'); S.oil(262, 240, 1.1, now); box(-1500, 243, 3400, 500, '#8f7a6a'); monk('monk2', 206, 246, { now, palm: 0, nod: 0.18 }); S.bush(96, 248, 1, '#6f8f6a'); S.bush(330, 250, 0.9, '#5f7f5e'); S.rock(364, 252, 1, '#8a747a', '#6f5c64'); }, 0.8),
    walk: ({ now, p, B }) => scene(p, now, (v) => S.forest(v, now, { time: 'night', deep: 0.6 }), () => { const go = Math.abs((B.p.x ?? 0) - p.x) > 3; oval(190, 246, 190, 6, 'rgba(120,130,190,.35)'); monk('monk', p.x, 246, { now, stand: 1, step: go ? p.x / 7.5 : null, nod: 0.16 }); }, 0.7),
    scold: ({ now, p }) => scene(p, now, (v) => S.street(v, now, { deck: 0 }), () => { const q = Math.sin(now * 4) * 3; person('proud', 130, 240, { lean: 0.2, h1: [38, -70 + q] }); person('proud2', 84, 242, { lean: 0.12, h1: [34, -84 - q] }); person('proud', 40, 238, { k: 0.96, h1: [22, -48] }); monk('monk2', 272, 240, { now, face: -1, stand: 1, nod: 0.24, palm: 1 }); }),
    meal: ({ now, p, B }) => scene(p, now, (v) => S.garden(v, now, { time: 'day', pondAt: null, hall: 0 }), () => { const go = Math.abs((B.p.x ?? 0) - p.x) > 3, st = go ? p.x / 7 : null; tree(330, 232, 1.5, '#4f8a5e', '#3d734c'); seat(320, 236, 0.7); buddha(320, 174, now, { r: 14 }); monk('monk4', 392, 246, { now, face: -1, k: 0.9 }); monk('monk', 252, 248, { now, face: 1, k: 0.86 }); person('laywoman', p.x, 242, { step: st, lean: 0.08, h1: [24, -52], h2: [20, -50] }); S.bowl(p.x + 26, 193, 0.9, 1); for (let n = 0; n < 4; n++) { const u = u1(now * 0.4 + n / 4); oval(p.x + 26 + Math.sin(u * 5 + n) * 3, 180 - u * 22, 2 + u * 3, 2 + u * 3, `rgba(255,255,255,${0.5 * Math.sin(Math.PI * u)})`); } person('layman', p.x - 60, 244, { step: st === null ? null : st + 1, h1: [22, -46], h2: [18, -44] }); put(p.x - 36, 202, 0.8, () => { box(-8, -14, 16, 16, '#6fa57a', 4); box(-5, -19, 10, 6, '#f3ead9', 2); }); }, 0.6),
    /** 四件事并排，都朝着同一团光 */
    all({ now, p }) { const v = cam(p, now); S.space(v, now, { cs: ['#2a2458', '#6a4a80', '#d99a7c'] }); lens(v, 1, () => { buddha(200, 66, now, { r: 20 }); for (let n = 0; n < 5; n++) { const x = [20, 110, 200, 290, 380][n], y = [220, 236, 242, 236, 220][n]; limb([[200, 96], [x, y - 90]], 'rgba(255,240,196,.22)', 10); oval(x, y + 2, 44, 9, '#a98f9a'); oval(x, y, 44, 8, '#e2c79a'); } person('merchant', 20, 221, { k: 0.72, h1: [22, -58], h2: [18, -56], nod: -0.2 }); monk('monk4', 110, 238, { now, k: 0.76, kneel: 1, palm: 1, nod: -0.25 }); monk('monk2', 200, 243, { now, k: 0.8, palm: 1, nod: -0.1 }); monk('monk', 290, 238, { now, k: 0.76, stand: 1, palm: 1, face: -1, nod: -0.25 }); person('laywoman', 380, 221, { k: 0.72, face: -1, h1: [22, -58], h2: [18, -56], nod: -0.2 }); }); },
    towers: ({ now, p }) => { const v = cam(p, now); S.sky('dawn', v, now, { sun: [80, 130, 20], hills: ['#8a6a94', '#6f7480'], y: 204 }); lens(v, 0.5, () => { flat(206, '#9a9a7c'); for (let n = -6; n < 11; n++) stupa(n * 74 + 20, 212, 0.34 + RN[n + 9] * 0.16, now + n, { shine: 0 }); }); lens(v, 1, () => { flat(226, '#b9b07e'); put(214, 238, 1, () => { glow(0, -120, 300, 0.4, '255,226,150'); for (let n = 0; n < 4; n++) { const w = 74 - n * 14, y = -n * 70; box(-w, y - 70, w * 2, 70, '#fdf3de'); box(w * 0.5, y - 70, w * 0.5, 70, '#e6cfa0'); S.arch(0, y - 8, 12, 44, '#a8543a'); S.arch(-w * 0.62, y - 8, 7, 32, '#c98a5a'); S.arch(w * 0.62, y - 8, 7, 32, '#a8703f'); poly([[-w - 16, y - 66], [-w + 4, y - 80], [w - 4, y - 80], [w + 16, y - 66]], ['#c2413c', '#3a979c', '#e0a040', '#c2413c'][n]); limb([[-w - 16, y - 66], [w + 16, y - 66]], '#f0b451', 3.4); for (let q = 0; q < 7; q++) { const a = lerp(-w - 12, w + 12, q / 6), sw = Math.sin(now * 3.4 + q + n * 2) * 0.3; put(a, y - 64, 1, () => { limb([[0, 0], [0, 5]], '#8a5a34', 1.4); shape('#f0b451', () => { g.moveTo(-2, 5); g.quadraticCurveTo(-4, 10, -6, 15); g.lineTo(6, 15); g.quadraticCurveTo(4, 10, 2, 5); }); oval(0, 16.4, 1.8, 1.8, '#a8693c'); }, sw); } } put(0, -280, 0.9, () => stupa(0, 0, 0.42, now, { shine: 0 })); }); for (const [w, x, f] of [['monk3', 92, 1], ['laywoman', 336, -1]]) person(w, x, 244, { k: 0.9, face: f, nod: -0.3, h1: [20, -62], h2: [17, -60] }); }); shaft(now, 0.5); },
    /** 两万位同名的佛，一位接一位 */
    line({ now, p }) { const v = cam(p, now); S.space(v, now, { clouds: 1, cs: ['#141338', '#3a2c66', '#8a5a80'] }); lens(v, 0.55, () => { for (let n = 0; n < 16; n++) buddha(-260 + n * 62, 100 - (n % 2) * 16, now + n, { r: 6, halo: 0, still: 1, a: 0.75 }); }); lens(v, 1, () => { for (let n = 0; n < 9; n++) { const x = -160 + n * 118; oval(x, 214, 52, 11, 'rgba(236,226,255,.5)'); seat(x, 216, 0.62, 1); buddha(x, 160, now + n * 2, { r: 13 }); } }); },
    /** 八个王子从城里出来，跟着父亲去 */
    sons({ s, now, p, B }) { const v = cam(p, now); S.city(v, now, { time: 'dawn', gateOpen: 1 }); lens(v, 1, () => { const go = Math.abs((B.p.x ?? 0) - p.x) > 0.02, W8 = ['prince', 'prince2', 'prince', 'prince2', 'prince2', 'prince', 'prince2', 'prince']; buddha(lerp(330, 420, p.x), 176, now, { r: 13 }); for (let n = 7; n >= 0; n--) { const x = lerp(140, 336, p.x) - n * 34, y = 244 + (n % 2) * 7; person(W8[n], x, y, { k: 0.78 + (n % 3) * 0.03, step: go ? x / 6 + n : null, lean: 0.05, h1: go ? undefined : [14, -58], h2: go ? undefined : [13, -56] }); } for (let n = 0; n < 5; n++) put(-60 + n * 34, 262, 0.8, () => { poly([[-13, 0], [-12, -12], [-5, -6], [0, -15], [5, -6], [12, -12], [13, 0]], '#f4cf7d'); oval(0, -3, 2, 2, '#c2413c'); }, (n - 2) * 0.14); }); },
    lamp({ now, p }) { const v = cam(p, now), on = 1 - ramp(p.out, 0.5, 0.95); wash(['#07091f', '#12153a', '#2a2450']); lens(v, 0.15, () => stars(0.7, now)); lens(v, 1, () => { glow(200, 150, 190, 0.35 * on, '255,206,130'); flat(214, '#231d42'); listeners(-160, 170, 204, 9, 2, 0.5, now, { bow: 1, dark: 1 }); listeners(232, 560, 204, 9, 2, 0.5, now, { bow: 1, dark: 1, face: -1, o: 40 }); box(176, 196, 48, 26, '#5a4a7c', 3); box(168, 190, 64, 9, '#7a68a0', 3); S.oil(197, 189, 2.1, now, lerp(0.05, 1, on)); if (on < 0.9) for (let n = 0; n < 10; n++) { const u = u1(now * 0.13 + n / 10); oval(213 + Math.sin(u * 7 + n) * (3 + u * 9), 170 - u * 80, 2 + u * 5, 2 + u * 5, `rgba(210,200,230,${0.24 * (1 - on) * (1 - u)})`); } }); },
    school: school, schoolLate: school,
    gifts({ now, p }) { const v = cam(p, now); S.space(v, now, { cs: ['#3a2c5e', '#7a4a78', '#d98f74'], clouds: 1, a: 0.4 }); lens(v, 1, () => { bodhisattva('maitreya', 200, 176, now, { r: 11, seat: 0 }); const T = [[-1, 0], [0, 1], [1, 2], [2, 3], [3, 4], [4, 5]]; T.forEach(([, i]) => { const t = (i / 6) * TAU + now * 0.22, x = 200 + Math.cos(t) * 108, y = 164 + Math.sin(t) * 56, k = 1 + Math.sin(t) * 0.2; if (i % 3 === 0) giftbox(x, y + 12, k, i ? '#3a979c' : '#c2413c', '#f4cf7d'); else if (i % 3 === 1) put(x, y, k, () => { for (let n = 0; n < 12; n++) { const a = (n / 12) * TAU; oval(Math.cos(a) * 15, Math.sin(a) * 13, 4.4, 4.4, n % 2 ? '#e8736a' : '#f3b84a'); } }); else S.jewels(x - 8, y + 6, k * 0.8); }); }); },
    /** 从这家走到那家：一扇扇门为他打开 */
    doors({ now, p }) { const v = cam(p, now); S.sky('dusk', v, now, { sun: null, hills: ['#8a5580', '#6f4872'], y: 200 }); lens(v, 1, () => { for (let n = -9; n < 16; n++) { const x = n * 124 + 60; doorway(x, ((n % 12) + 12) % 12, 1 - cl(Math.abs(x - p.x) / 90)); const near = 1 - cl(Math.abs(x + 8 - p.x) / 80); if (near > 0.05 && n > -2 && n < 7) person(['woman', 'merchant', 'laywoman', 'layman'][((n % 4) + 4) % 4], x + 10, 231, { k: 0.72, face: -1, lean: 0.24 * near, nod: 0.2 * near, h1: [18, -50], h2: [16, -48] }); } flat(230, '#a9705c'); limb([[-1500, 230], [1900, 230]], '#8a5548', 3); bodhisattva('maitreya', p.x - 34, 206 - Math.abs(Math.sin(now * 3)) * 5, now, { r: 9, seat: 0 }); for (let n = 0; n < 5; n++) giftbox(p.x - 70 - n * 24, 246 + (n % 2) * 4, 0.72, ['#c2413c', '#3a979c', '#e9b357', '#8a62a8', '#6f9f5a'][n], '#f4cf7d'); }); },
    town({ s, now, p }) { const v = cam(p, now); S.sky('dusk', v, now, { sun: [310, 138, 18], hills: ['#8a5580', '#6f4872'], y: 196 }); lens(v, 0.8, () => { flat(200, '#8a5f62'); for (let n = -9; n < 16; n++) S.townhouse(n * 60 + RN[n + 12] * 14, 216, 52, 50 + RN[n + 40] * 40, n + 12, {}); }); lens(v, 1, () => { flat(222, '#b98068'); S.crowd(-200, 180, 236, 13, 0.8, now, { rows: 2 }); S.crowd(220, 600, 236, 13, 0.8, now, { rows: 2, o: 30 }); bodhisattva('maitreya', 200, 214, now, { r: 10, seat: 0 }); for (let n = 0; n < 26; n++) { const t = (n / 26) * TAU, u = u1(now * 0.14 + RN[n]) * p.spread, x = 200 + Math.cos(t) * u * 330, y = 200 - Math.abs(Math.sin(t)) * u * 150; put(x, y, 0.9, () => { poly([[-7, 0], [0, -4], [8, -9], [3, 0], [8, 8]], `rgba(255,244,214,${Math.sin(Math.PI * cl(u + 0.05))})`); }, t); } }); },
    /** 一位佛接一位佛，他一路供养过去 */
    bow({ now, p }) { const v = cam(p, now); S.space(v, now, { cs: ['#1f2458', '#5a4a80', '#c98a80'], clouds: 1 }); lens(v, 1, () => { for (let n = 0; n < 7; n++) { const x = 100 + n * 112, near = 1 - cl(Math.abs(x - 34 - p.x) / 60); oval(x, 236, 60, 11, 'rgba(236,226,255,.45)'); seat(x + 14, 236, 0.62, 1); buddha(x + 14, 180, now + n, { r: 12 }); if (p.x > x - 40) S.lotus(x - 16, 240, 0.9); if (near > 0.1) S.lotus(x - 22, 226 - near * 6, 0.8 * near); } bodhisattva('maitreya', p.x, 214, now, { r: 9.5, seat: 0 }); lights(-200, 900, 262, 60, 1, now, { k: 0.5, a: 0.6 }); }); },
  };
  function B_bed(x, y, now) { S.sleeper('oldman', x + 20, y - 6, 0.62, now, 1); }
  /** 妙光教学生：一串字（光点）从他那里传过去，一个个学生接住，边上那一个接不住 */
  function school({ s, now, p }) {
    const v = cam(p, now); S.peak(v, now, { time: 'dawn', fig: 0, crag: 0 }); lens(v, 1, () => {
      S.blossom(330, 224, 1.7, now, '#e3a08c', '#c47f74'); seat(300, 232, 0.8); bodhisattva('manjushri', 300, 164, now, { r: 14, seat: 0 });
      lights(-560, 62, 206, 26, 3, now, { k: 0.9, c: '255,190,150' }); lights(170, 270, 206, 5, 2, now, { k: 0.9, c: '255,190,150', o: 90 }); [['monk4', 190, 244], ['monk2', 236, 250]].forEach(([w, x, y]) => monk(w, x, y, { now, k: 0.86, palm: 1 })); for (const [w, x] of [['prince', 34], ['prince2', -16]]) person(w, x, 250, { k: 0.86, sit: 1, seat: 9, legs: 'cross', h1: [14, -40], h2: [13, -38] });
      const X = 122, Y = 214; bodhisattva('200,236,150', X, Y - 6, now, { r: 11, seat: 0, bright: 1.1 });
      for (let n = 0; n < 9; n++) { const u = u1(n / 9 + now * 0.11), x = lerp(286, X, u), y = lerp(166, Y - 14, u) - Math.sin(u * Math.PI) * 26; oval(x, y, 2.6, 2.6, `rgba(255,250,220,${cl(u * 6)})`); }
      for (let n = 0; n < 9; n++) { const u = u1(n / 9 + now * 0.11), x = X - 6 - u * 26 - RN[n] * 14, y = Math.min(246, Y + u * u * 60); oval(x, y, 2.5, 2.5, `rgba(255,240,200,${p.drop * 0.9 * (1 - u * 0.7)})`); } for (let n = 0; n < 16 * p.drop; n++) oval(X - 12 - RN[n + 30] * 44, 248 + RN[n + 50] * 8, 2.2, 1.6, 'rgba(255,236,190,.8)');
    });
  }
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
