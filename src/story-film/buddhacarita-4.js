// 《佛所行赞》第 4 章，「讲成故事」：园子里的女人和朋友优陀夷奉命留住王子，他却只看见一件事：这一切都留不住。结尾国王一夜没睡，手里只剩试过的那一样。
// 王子只画一团光。女人们的举动端正带过。人物、林苑、王宫在 buddhacarita-stage.js。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { bcStage } from './buddhacarita-stage.js';
import { RN, chain } from './people.js';

const START = {
  car: { cx: 200, cy: 150, z: 0.95, x: -120 },
  park: { cx: 200, cy: 150, z: 1, come: 0, bow: 0, whisper: 0, fret: 0 },
  aside: { cx: 200, cy: 150, z: 1.1, talk: 0, shy: 0, low: 0, rise: 0 },
  sage: { cx: 200, cy: 150, z: 1.1, yr: 0 },
  boy: { cx: 200, cy: 150, z: 1.1, x: 90 },
  seat: { cx: 190, cy: 150, z: 1.2, far: 0 },
  play: { cx: 200, cy: 150, z: 1, lx: 200, back: 0, sing: 0, slip: 0, tell: 0, mimic: 0, run: 0, bind: 0, man: 0, dim: 0, laugh: 0 },
  spring: { cx: 220, cy: 140, z: 1.1, up: 0, tease: 0 },
  cuckoo: { cx: 200, cy: 150, z: 1, look: 0 },
  bees: { cx: 200, cy: 140, z: 1.1, hot: 0 },
  duck: { cx: 200, cy: 170, z: 1.2, x: 90 },
  faces: { cx: 90, cy: 136, z: 2.3 },
  oldman: { cx: 200, cy: 150, z: 1.1, x: 0, show: 0 },
  swing: { cx: 220, cy: 146, z: 1 },
  trees: { cx: 200, cy: 150, z: 1, strip: 0, fall: 0 },
  bench: { cx: 220, cy: 150, z: 1.1, ux: 400, talk: 0, point: 0, bright: 1, hush: 0, dusk: 0 },
  talk: { cx: 220, cy: 150, z: 1.4, ux: 240, talk: 0.4, point: 0, bright: 1, hush: 0, dusk: 0 },
  petal: { cx: 170, cy: 152, z: 1.6, go: 0, sink: 0, lx: 150, day: 1 },
  friends: { cx: 200, cy: 160, z: 1.2, pull: 0 },
  grove: { cx: 200, cy: 150, z: 1.1, bloom: 1, lx: 120 },
  frieze: { cx: 40, cy: 130, z: 1.2, lit: 0, gone: 0 },
  empty: { cx: 200, cy: 130, z: 1, lit: 4, gone: 0 },
  three: { cx: 200, cy: 150, z: 1.1, shade: 1 },
  pool: { cx: 200, cy: 170, z: 1.15, age: 0 },
  ablaze: { cx: 200, cy: 150, z: 1.1, hot: 0 },
  evening: { cx: 220, cy: 150, z: 1.05, go: 0, sink: 0, lx: 120, day: 0 },
  kingnight: { cx: 200, cy: 150, z: 1.1, x: 90, men: 0, lamp: 1 },
  late: { cx: 100, cy: 150, z: 1.5, lamp: 0.6 },
  terr: { cx: 200, cy: 150, z: 1.4, lx: 200 },
};
export const BEATS = chain(START, [
  ['车子停在花树底下', 'car', 7, { x: 150, cx: 210, cy: 150, z: 1.05 }],
  ['当他是来娶亲的新郎', 'park', 7, { come: 1, cx: 200, cy: 150, z: 1 }],
  ['合起双手行礼', 'park', 6, { bow: 1, cx: 262, cy: 156, z: 1.6 }],
  ['爱神变成了人', 'park', 7, { bow: 0.2, whisper: 1, cx: 316, cy: 138, z: 2.4 }],
  ['她们只是看着他', 'park', 6, { bow: 0, whisper: 0, cx: 190, cy: 142, z: 0.86 }],
  ['他叫优陀夷', 'park', 7, { fret: 1, cx: -44, cy: 150, z: 1.9 }],
  ['优陀夷把女人们叫到一边', 'aside', 7, { talk: 1, cx: 190, cy: 152, z: 1.15 }],
  ['到了自己拿手的场合', 'aside', 6, { shy: 0.6, talk: 0.6, cx: 254, cy: 142, z: 2 }],
  ['羞答答眯着眼的新媳妇', 'aside', 6, { shy: 1, cx: 108, cy: 146, z: 2.1 }],
  ['十年过去', 'sage', 9, { yr: 1, cx: 200, cy: 156, z: 1.3 }],
  ['也被一位公主', 'boy', 7, { x: 250, cx: 220, cy: 152, z: 1.25 }],
  ['女人们让这么多仙人', 'aside', 7, { shy: 0, talk: 1, rise: 1, cx: 170, cy: 150, z: 1.35 }],
  ['他压低声音', 'aside', 6, { low: 1, talk: 0.2, rise: 0.4, cx: 222, cy: 140, z: 2.5 }],
  ['国王怕的就是这个', 'seat', 7, { far: 1, cx: 190, cy: 158, z: 1.35 }],
  ['被刺了一下', 'play', 6, { back: 1, cx: 200, cy: 150, z: 1.05 }],
  ['她们唱歌，笑，做游戏', 'play', 8, { sing: 1, laugh: 1, lx: 250, cx: 250, cy: 152, z: 1 }],
  ['有人假装脚下一滑', 'play', 5, { sing: 0.3, slip: 1, cx: 236, cy: 156, z: 1.9 }],
  ['有人凑到他耳边说', 'play', 6, { slip: 0, tell: 1, cx: 272, cy: 142, z: 2.4 }],
  ['有人学他那副庄重的样子', 'play', 7, { tell: 0, mimic: 1, cx: 300, cy: 150, z: 1.4 }],
  ['来呀，抓住我呀', 'play', 6, { mimic: 0, run: 1, cx: 370, cy: 146, z: 1.7 }],
  ['她们就用花环把他缚住', 'play', 7, { run: 0, bind: 0.6, cx: 250, cy: 156, z: 1.45 }],
  ['一圈，又一圈', 'play', 6, { bind: 1, laugh: 0.4, cx: 250, cy: 168, z: 2.8 }],
  ['学着男人的步子', 'play', 7, { man: 1, laugh: 1, cx: 285, cy: 146, z: 1.7 }],
  ['有个女人手里拿着一朵青莲', 'spring', 7, { up: 1, cx: 215, cy: 134, z: 1.2 }],
  ['杜鹃在花里叫', 'cuckoo', 8, { look: 1, cx: 200, cy: 138, z: 1.3 }],
  ['蜜蜂围着无忧树', 'bees', 6, { hot: 1, cx: 205, cy: 126, z: 1.5 }],
  ['水上有一只赤麻鸭', 'duck', 7, { x: 250, cx: 220, cy: 178, z: 1.7 }],
  ['鸟儿们都被春天带来了醉意', 'spring', 7, { up: 0, tease: 1, cx: 180, cy: 146, z: 1.9 }],
  ['笑声里，他心里只有一句话', 'play', 8, { back: 1, lx: 250, bind: 1, laugh: 1, dim: 1, cx: 250, cy: 152, z: 1.5 }],
  ['一张一张看过去', 'faces', 7, { cx: 200, cy: 134, z: 2.5 }],
  ['青春是转眼即逝的', 'faces', 6, { cx: 330, cy: 134, z: 2.8 }],
  ['头发白了，拄着拐杖', 'oldman', 8, { x: 1, show: 1, cx: 214, cy: 156, z: 1.35 }],
  ['没见过谁被疾病淹没', 'swing', 7, { cx: 200, cy: 146, z: 1.2 }],
  ['他想到了两棵树', 'trees', 9, { strip: 1, fall: 1, cx: 200, cy: 158, z: 1.15 }],
  ['自己却一点也不惊动', 'trees', 6, { cx: 290, cy: 140, z: 1.9 }],
  ['优陀夷看出来了', 'bench', 7, { ux: 240, cx: 214, cy: 156, z: 1.3 }],
  ['国王把我派给你做朋友', 'bench', 7, { talk: 1, cx: 212, cy: 150, z: 2 }],
  ['什么是朋友', 'friends', 7, { pull: 1, cx: 212, cy: 170, z: 1.6 }],
  ['哪怕是装出来的', 'talk', 6, { ux: 240, talk: 0.3, point: 1, cx: 300, cy: 150, z: 1.35 }],
  ['没有殷勤的美貌', 'grove', 8, { bloom: 0, lx: 210, cx: 210, cy: 148, z: 1.25 }],
  ['有一位国王，明知', 'frieze', 6, { lit: 4, cx: 350, cy: 138, z: 2 }],
  ['有力气、有美貌、正年轻', 'talk', 6, { ux: 240, talk: 1, point: 0.4, cx: 232, cy: 144, z: 2.4 }],
  ['现在他开口了', 'talk', 6, { talk: 0, point: 0, bright: 1.5, hush: 0.4, cx: 196, cy: 156, z: 1.6 }],
  ['显出你对我的情谊', 'talk', 5, { bright: 1.15, cx: 168, cy: 172, z: 2.7 }],
  ['心就没法在这里找到快乐', 'petal', 8, { cx: 150, cy: 158, z: 2.1 }],
  ['要是没有衰老、疾病、死亡', 'three', 9, { shade: 0, cx: 204, cy: 150, z: 1.15 }],
  ['美貌终会被衰老吸干', 'pool', 8, { age: 1, cx: 204, cy: 190, z: 1.65 }],
  ['他们也都消亡了', 'empty', 8, { gone: 1, cx: 190, cy: 134, z: 1.25 }],
  ['至于装出来的殷勤', 'talk', 6, { ux: 240, dusk: 0.3, bright: 1.2, hush: 0.7, cx: 206, cy: 152, z: 1.9 }],
  ['我却胆小，极其不安', 'ablaze', 9, { hot: 1, cx: 200, cy: 150, z: 1.25 }],
  ['优陀夷张了张嘴', 'talk', 6, { ux: 240, dusk: 0.8, bright: 0.9, hush: 1, cx: 262, cy: 148, z: 2.2 }],
  ['太阳落到西山后面', 'evening', 6, { sink: 1, lx: 120, cx: 270, cy: 134, z: 1 }],
  ['女人们戴了一天的首饰', 'evening', 7, { sink: 1, go: 0.62, cx: 330, cy: 156, z: 1.35 }],
  ['一下子空了', 'evening', 8, { sink: 1, go: 1.4, cx: 170, cy: 156, z: 0.98 }],
  ['当天夜里，国王就听说了', 'kingnight', 8, { x: 240, cx: 210, cy: 152, z: 1.35 }],
  ['他把大臣们叫来商量', 'kingnight', 7, { x: 180, men: 1, lamp: 0.7, cx: 236, cy: 154, z: 1.25 }],
  ['灯油快烧干了', 'late', 8, { lamp: 0.22, cx: 120, cy: 150, z: 2.1 }],
  ['这一样已经试过了', 'terr', 8, { lx: 250, cx: 236, cy: 150, z: 1.15 }],
]);

const mono = (c, d, more = {}) => ({ skin: c, hair: d, top: c, edge: d, cloth: c, shade: d, sash: d, gown: 1, ...more });
/** 本章的配角 */
const CAST = {
  nymph: { skin: '#c98f68', hair: '#2a1c28', top: '#f6e8f0', edge: '#f4cf7d', cloth: '#f3dbe6', shade: '#d9b7c9', sash: '#9fc9d8', veil: '#dceef2', bun: 1, gown: 1 },
  princess: { skin: '#b57c55', hair: '#1f1820', top: '#c2413c', edge: '#f4cf7d', cloth: '#e9a53f', shade: '#c4842a', sash: '#c2413c', veil: '#f7c9b4', crown: 1, gown: 1 },
  seerson: { skin: '#a87048', hair: '#2f2422', top: null, edge: '#e8d3a0', cloth: '#a8875a', shade: '#866a42', sash: '#cbbf8a', bun: 1, gown: 0 },
  ladyold: { skin: '#a5805f', hair: '#eeeae2', top: '#5ab5b2', edge: '#f4cf7d', cloth: '#3a979c', shade: '#2b777c', sash: '#f4cf7d', bun: 1, gown: 1 },
  sgod: mono('#eab56e', '#b47a3c', { crown: 1, gown: 0 }), swoman: mono('#f0c88a', '#bb8344', { bun: 1 }), sseer: mono('#e2aa66', '#a9703a', { bun: 1, gown: 0, beard: '#a9703a' }),
  dold: mono('#2a1f44', '#2a1f44', { beard: '#2a1f44' }), dman: mono('#2a1f44', '#2a1f44', { gown: 0 }),
};

const sets = (K) => {
  const { g } = K, S = bcStage(K, CAST), { poly, limb, box, oval, glow, fade, put, lens, person, blaze, tree, cam, u1, curve, shape, flat, siddhartha, arch, lampstand, throne, blossom, bush, lotus, pond, rock, leafhut, dusky, petals, harp, drum } = S;
  const moving = (p, B, k, e = 1) => Math.abs((B.p[k] ?? 0) - p[k]) > e;
  /** 王子：地上有一点他照出来的光 */
  const him = (x, now, o = {}, y = 172, floor = 238) => { oval(x, floor, 26, 5, 'rgba(255,226,150,.4)'); siddhartha(x, y, now, o); };
  const PRAY = { h1: [17, -62], h2: [15, -60] }, sway = (now, i, a = 1) => Math.sin(now * 2.6 + i * 1.7) * 0.05 * a;
  /** 一串花：两头和垂下去多少 */
  const chainOf = (x0, y0, x1, y1, sag, r = 3) => { const m = Math.max(4, Math.round(Math.hypot(x1 - x0, y1 - y0 + sag) / (r * 2))); curve('#5d9a62', r * 0.7, () => { g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 + sag * 2, x1, y1); }); for (let n = 0; n <= m; n++) { const u = n / m, q = 1 - u; oval(q * q * x0 + 2 * q * u * (x0 + x1) / 2 + u * u * x1, q * q * y0 + 2 * q * u * ((y0 + y1) / 2 + sag * 2) + u * u * y1, r, r, ['#fff4e6', '#f3b84a', '#e8736a'][n % 3]); } };
  /** 掉在地上的花环 */
  const wreath = (x, y, k) => put(x, y, k, () => { for (let n = 0; n < 15; n++) { const t = (n / 15) * TAU; oval(Math.cos(t) * 17, Math.sin(t) * 5, 3.2, 2.8, ['#fff4e6', '#f3b84a', '#e8736a'][n % 3]); } });
  /** 芒果树：绿树，一簇簇奶黄的花 */
  const mango = (x, y, k, now) => { tree(x, y, k, '#5f9d5a', '#4b8650'); put(x, y, k, () => { for (let n = 0; n < 15; n++) { const u = -44 + RN[n + 3] * 88, w = -112 + RN[n + 33] * 50; for (let q = 0; q < 4; q++) oval(u + Math.sin(now + n) * 1 + (q % 2) * 3, w + q * 4, 3.4 - q * 0.5, 3, q % 2 ? '#f9dc9a' : '#fff0c0'); } }); };
  const bareTree = (x, y, k, c = '#7a5a4a') => put(x, y, k, () => { curve(c, 9, () => { g.moveTo(0, 0); g.quadraticCurveTo(-7, -30, 2, -56); }); for (const q of [[[0, -42], [-22, -70], [-26, -92]], [[-14, -60], [-34, -74]], [[1, -48], [25, -72], [30, -96]], [[16, -63], [38, -70]], [[2, -54], [4, -84], [-6, -104]], [[4, -82], [14, -100]]]) limb(q, c, 4.4); });
  /** 一只赤麻鸭，头朝右 */
  const goose = (x, y, k, now) => put(x, y + Math.sin(now * 2 + x * 0.1) * 0.7, k, () => { oval(0, 3, 27, 4, 'rgba(236,250,240,.55)'); shape('#d9803a', () => { g.moveTo(-25, -9); g.quadraticCurveTo(-12, -15, 6, -12); g.quadraticCurveTo(20, -10, 18, -1); g.quadraticCurveTo(2, 6, -16, 1); }); shape('#b5622a', () => { g.moveTo(-19, -9); g.quadraticCurveTo(-2, -14, 8, -6); g.quadraticCurveTo(-4, 0, -19, -5); }); limb([[-24, -9], [-30, -12]], '#2f2428', 4); limb([[12, -7], [16, -20]], '#e8a766', 7); oval(17, -23, 6.4, 5.6, '#f2cf9c'); limb([[22, -22], [28, -21]], '#2f2428', 3); oval(18.6, -24.4, 1.1, 1.1, '#2f2428'); });
  /** 石墙上一格一格的浮雕：神、月神、仙人、国王，各配一个女子 */
  function wallTales({ now, p }) {
    const v = cam(p, now); S.wash(['#8f5a48', '#c98a63', '#e0a877']); lens(v, 1, () => {
      for (let r = 0; r < 12; r++) for (let n = -14; n < 22; n++) box(n * 62 + (r % 2) * 31, -160 + r * 34, 60, 32, (r * 3 + n * 7) % 5 ? '#c78b64' : '#d0966d'); flat(228, '#8f4f3e'); limb([[-1500, 228], [1900, 228]], '#6d3a34', 4); box(-1500, 36, 3400, 9, '#a8603f'); for (let x = -900; x < 1300; x += 20) oval(x, 40, 3.4, 3.4, '#f0b451');
      const T = [['sgod', 'swoman'], ['sgod', 'swoman'], ['sseer', 'swoman'], ['sgod', 'swoman']];
      for (let i = -3; i < 7; i++) { const x = 50 + i * 100, on = i >= 0 && i < 4 ? cl(p.lit - i) : 0; arch(x, 206, 46, 146, '#a8603f'); arch(x, 204, 40, 134, on > 0.02 ? `rgb(${Math.round(lerp(98, 164, on))},${Math.round(lerp(58, 92, on))},${Math.round(lerp(58, 62, on))})` : '#623a3a');
        if (i >= 0 && i < 4) { const go = ramp(p.gone, i * 0.18, 0.46 + i * 0.18); g.save(); g.beginPath(); g.rect(x - 44, 60, 88, 144); g.clip(); glow(x, 136, 80, 0.7 * on * (1 - go), '255,214,140'); if (on > 0.02 && go < 0.99) put(0, go * 130, 1, () => { person(T[i][0], x - 17, 202, { k: 0.92, a: on, h1: [24, -56 - i * 3] }); person(T[i][1], x + 17, 202, { k: 0.88, face: -1, a: on, h1: [i === 3 ? 12 : 20, -54], nod: 0.12, h2: i === 3 ? [-14, -60] : undefined }); }); g.restore();
          if (go > 0.02) for (let n = 0; n < 12; n++) { const u = u1(RN[n + i * 13] + now * 0.4); oval(x - 34 + RN[n + 90] * 68, 202 - u * 22 * (1 - go * 0.6), 2.4, 1.8, `rgba(240,206,160,${0.8 * (1 - u) * go})`); } }
        box(x - 46, 203, 92, 8, '#e0a877', 2); }
    });
  }

  /** 池边石凳上的两个朋友 */
  function benchAt({ now, p }) {
      const v = cam(p, now), ux = p.ux, sit = Math.abs(ux - 240) < 3 ? 1 : 0; S.garden(v, now, { time: p.dusk > 0.5 ? 'dusk' : 'day', pondAt: 400 });
      lens(v, 1, () => { blossom(92, 234, 1.75, now); box(128, 208, 150, 9, '#e9dcc0', 3); box(140, 216, 14, 24, '#cdbd98'); box(250, 216, 14, 24, '#cdbd98');
        [['lady2', 372], ['lady3', 402], ['lady5', 434]].forEach(([w, x], i) => person(w, x, 232, { k: 0.8, face: i === 1 ? 1 : -1, h1: [13, -54], h2: [10, -50], lean: sway(now, i) }));
        him(168, now, { bright: p.bright, r: 13 }, 172);
        const t = p.talk, q = p.point, h = p.hush; if (sit) person('udayin', 242, 240, { face: q > 0.5 && h < 0.2 ? 1 : -1, sit: 1, seat: 31, legs: 'front', lean: 0.08 * t - 0.03 * h, nod: 0.02 + 0.3 * h, breath: Math.sin(now * 1.2) * 0.6, h1: q > 0.5 ? [38, -72] : [lerp(17, 32, t), lerp(-40, -62 + Math.sin(now * 2.1) * 5, t)], h2: q > 0.5 ? undefined : [lerp(13, 22, t), lerp(-38, -48, t)] }); else person('udayin', ux, 240, { face: -1, step: now * 6, h1: [16, -48] }); });
      if (p.dusk > 0.02 && p.dusk < 0.5) { g.fillStyle = `rgba(200,110,80,${0.3 * p.dusk})`; g.fillRect(-1600, -900, 3600, 2200); }
    }
  /** 天黑下来，人散了；白天那一次只有花瓣落在他身上 */
  function dusk({ now, p, B }) {
      const v = cam(p, now), k = p.go, mv = moving(p, B, 'go', 0.02); S.garden(v, now, { time: p.day ? 'day' : 'dusk', pondAt: -60, fall: p.go < 0.2 });
      lens(v, 1, () => { if (k < 1.38 && p.z < 1.9) [['lady', 214], ['lady3', 246], ['lady5', 282], ['lady2', 316], ['lady4', 350]].forEach(([w, x], i) => { const X = x + k * 230 + (k > 0.05 ? i * 6 : 0); person(w, X, 238 + (i % 2) * 5, { face: k > 0.02 ? 1 : -1, nod: k > 0.02 ? 0.24 : 0.02, step: mv ? now * 4.6 + i * 1.3 : null, h1: i === 1 && k > 0.02 ? [10, -34] : undefined }); if (i === 1 && k > 0.02) chainOf(X + 10, 205, X + 16, 238, 0, 2.4); });
        if (k > 0.1) for (const [x, y, q] of [[190, 250, 1], [246, 242, 0.9], [92, 256, 1.05], [300, 262, 1]]) fade(ramp(k, 0.1, 0.5), () => wreath(x, y, q));
        him(p.lx, now, { bright: k > 1 ? 0.8 : 1 }); if (p.z > 1.5 && k < 0.05) for (let n = 0; n < 16; n++) { const u = u1(RN[n + 11] + now * (0.1 + RN[n] * 0.05)); put(p.lx - 90 + RN[n + 70] * 190 + Math.sin(now + n) * 9, 80 + u * 160, 1, () => oval(0, 0, 4, 2.1, n % 2 ? '#fdf3de' : '#f7b7c0'), now + n); } }); dusky(0.5 * cl(k - 0.5));
    }
  return {
    /** 金车进了园子 */
    car({ now, p, B }) {
      const v = cam(p, now), go = moving(p, B, 'x', 3) ? 1 : 0; S.garden(v, now, { pondAt: null });
      lens(v, 1, () => { S.goldcar(p.x, 250, 0.94, now, { go, roll: p.x, light: 1, driver: 'driver2' }); for (const [w, x, k] of [['lady', 392, 1], ['lady3', 424, 0.97], ['lady2', 460, 1]]) person(w, x, 238, { k, face: -1, h1: [14, -50], h2: [11, -48] }); });
    },
    /** 女人们围上来，站住了；左边树下是优陀夷 */
    park({ now, p }) {
      const v = cam(p, now), c = p.come, go = c > 0.02 && c < 0.97; S.garden(v, now, { pondAt: 560 });
      lens(v, 1, () => { mango(-96, 234, 1.5, now);
        const f = p.fret, st = f > 0.05 && Math.sin(now * 1.1) > 0 ? now * 5 : null; person('udayin', -62 + 9 * f * Math.sin(now * 1.1), 238, { h1: f > 0.3 ? [16, -58 + Math.sin(now * 5) * 2] : undefined, h2: f > 0.3 ? [12, -54] : undefined, nod: 0.05 + 0.1 * f, step: f > 0.05 ? st : null });
        const W = [['lady3', 96, 1, 0.97, 150], ['lady4', 62, 1, 1, 170], ['lady', 128, 1, 1.02, 190], ['lady2', 276, -1, 1.02, 170], ['lady5', 314, -1, 0.98, 190], ['lady', 362, -1, 1, 210], ['lady3', 402, -1, 0.97, 230]];
        W.forEach(([w, x, face, k, far], i) => { const X = x - face * far * (1 - c), wh = p.whisper > 0.05 && (i === 4 || i === 5); person(w, X, 236 + (i % 3) * 3, { k, face: wh && i === 4 ? 1 : face, step: go ? now * 7 + i : null, lean: 0.24 * p.bow + (wh ? 0.12 * p.whisper : 0), nod: 0.3 * p.bow + (wh ? 0.1 : 0), breath: Math.sin(now * 1.3 + i) * 0.5, ...(wh ? (i === 5 ? { h1: [15, -86], h2: [11, -56] } : { h1: [13, -56], h2: [10, -54] }) : c > 0.9 && p.bow > 0.1 ? PRAY : { h1: [12, -54], h2: [9, -50] }) }); });
        him(202, now); });
    },
    /** 优陀夷把她们叫到花树后面 */
    aside({ now, p, B }) {
      const v = cam({ ...p }, now); S.garden({ ...v, cx: v.cx + 260 }, now, { pondAt: null, hall: 0 });
      lens(v, 1, () => { blossom(330, 234, 1.5, now, '#f9dc9a', '#e9bf70'); bush(-30, 240, 1.6, '#5d9a62', 1);
        [['lady5', 14, 0.97], ['lady4', 48, 1], ['lady3', 84, 0.98], ['lady2', 118, 1.02], ['lady', 154, 1]].forEach(([w, x, k], i) => { const hide = p.shy > 0.7 && (i === 2 || i === 4); person(w, x + p.low * 6, 237 + (i % 2) * 4, { k, nod: 0.34 * p.shy - 0.1 * p.rise, lean: 0.05 + 0.07 * p.low, breath: Math.sin(now * 1.3 + i) * 0.6, h1: hide ? [15, -84] : p.rise > 0.5 && i % 2 ? [20, -62] : [12, -50], h2: hide ? [12, -82] : [9, -48] }); });
        const t = p.talk; person('udayin', lerp(256, 226, p.low), 240, { face: -1, lean: 0.03 + 0.2 * p.low, nod: 0.12 * p.low, h1: p.low > 0.4 ? [20, -80] : [lerp(12, 34, t), lerp(-46, -66 + Math.sin(now * 2.3) * 6, t)], h2: p.low > 0.4 ? [12, -56] : [lerp(9, 24, t), lerp(-44, -48, t)] }); });
    },
    /** 十年像一天：太阳月亮一轮轮过去，草长过了火塘 */
    sage({ now, p }) {
      const v = cam(p, now), q = p.yr * 5, d = 0.5 + 0.5 * Math.cos(q * TAU); S.forest(v, now, { deep: 0.4, time: 'day' });
      lens(v, 0.3, () => { const u = u1(q + 0.5), n = q > 0.02 && Math.floor(q * 2 + 1) % 2 === 0; if (p.yr < 0.99) { const a = u1(q * 2) , x = lerp(20, 380, a), y = 110 - Math.sin(a * Math.PI) * 90; glow(x, y, 60, 0.6, n ? '210,222,255' : '255,232,170'); oval(x, y, 12, 12, n ? '#f3eedb' : '#fff0c4'); } void u; });
      lens(v, 1, () => { leafhut(66, 234, 1.3); rock(322, 238, 1.2); box(150, 218, 128, 12, '#a59483', 4); box(156, 228, 116, 8, '#857465', 2);
        person('ascetic2', 196, 236, { sit: 1, seat: 20, lean: 0.05, nod: 0.1, h1: [26, -36] }); person('nymph', 246, 236, { face: -1, sit: 1, seat: 20, nod: 0.08, h1: [24, -36], h2: [14, -32], breath: Math.sin(now) * 0.5 });
        limb([[128, 238], [122, 150]], '#8a5a34', 3.4); shape('#b8743f', () => { g.moveTo(296, 238); g.quadraticCurveTo(284, 222, 298, 216); g.lineTo(312, 216); g.quadraticCurveTo(326, 222, 314, 238); });
        const h = p.yr; for (let n = 0; n < 26; n++) { const x = 92 + RN[n + 5] * 250, m = (10 + RN[n + 44] * 34) * h; if (m < 1) continue; if (x > 172 && x < 268) { limb([[x, 246], [x + 2, 246 - m * 0.4]], '#5d8f52', 2.4); continue; } limb([[x, 244], [x + Math.sin(now + n) * 2, 244 - m]], n % 2 ? '#5d8f52' : '#6fa35e', 2.6); if (n % 3 === 0) oval(x + Math.sin(now + n) * 2, 244 - m, 3, 3, '#fff4e6'); }
        curve('#4f8a4c', 3, () => { g.moveTo(124, 238); g.quadraticCurveTo(134, 220 - 20 * h, lerp(124, 118, h), 236 - 74 * h); }); });
      if (p.yr < 0.99) dusky(0.75 * (1 - d));
    },
    /** 公主领着仙人的儿子走出林子 */
    boy({ now, p, B }) {
      const v = cam(p, now), go = moving(p, B, 'x', 2) ? now * 5 : null; S.forest(v, now, { deep: 0.7 });
      lens(v, 1, () => { leafhut(10, 234, 1.35); S.deer(100, 238, 1.05, now, 1, 0); S.deer(56, 242, 0.7, now + 1, 1, 0); person('seerson', p.x - 44, 238, { k: 0.98, step: go, h1: [30, -52], nod: 0.04 }); person('princess', p.x + 18, 238, { step: go ? go + 1 : null, h2: [-26, -52], h1: [26, -64] }); });
    },
    /** 国王守着空王位；一行脚印往外走 */
    seat({ now, p }) {
      const v = cam(p, now); S.palace(v, now, { time: 'dusk', lamps: 0.6 });
      lens(v, 1, () => { throne(106, 230, 1.05); person('king', 178, 236, { face: 1, nod: 0.2, h1: [10, -50], h2: [-24, -58], breath: Math.sin(now * 1.2) * 0.7 }); S.footprints(206, 420, 246, 14 * p.far, 'rgba(255,226,160,.85)'); });
    },
    /** 唱歌、玩笑、花环。lx 王子在哪 */
    play({ now, p, B }) {
      const v = cam(p, now), X = p.lx, go = moving(p, B, 'lx', 2) ? now * 5 : null; S.garden(v, now, { pondAt: 560 });
      const b = B.p.back === 1 && p.back < 0.98 ? now * 7 : go, off = (1 - p.back) * 190, ha = p.laugh;
      lens(v, 1, () => { mango(-60, 234, 1.4, now);
        person('lady4', X - 128 - off, 240, { sit: 1, seat: 12, lean: 0.12 + sway(now, 0, ha), h1: [28, -34 + Math.sin(now * 6) * 3], h2: [22, -26] }); harp(X - 108 - off, 238, 1, 1);
        const s = p.sing; person('lady3', p.mimic > 0.05 ? lerp(X + 62, X + 124, p.mimic) : X - 84 - off, p.mimic > 0.05 ? 246 : 236, { step: p.mimic > 0.05 ? now * 3.2 : b, lean: p.mimic > 0.05 ? -0.07 : sway(now, 1, ha), nod: p.mimic > 0.05 ? 0.24 : 0, h1: p.mimic > 0.05 ? [-10, -46] : [lerp(12, 14, s), lerp(-52, -98 + Math.sin(now * 3) * 5, s)], h2: p.mimic > 0.05 ? [-14, -44] : [lerp(9, -18, s), lerp(-50, -86 - Math.sin(now * 3) * 5, s)] });
        const sl = p.slip; person('lady2', X - lerp(50, 46, sl) - off, 238, { step: b, lean: 0.5 * sl + sway(now, 2, ha), nod: -0.1 * sl, h1: sl > 0.05 ? [lerp(14, 40, sl), lerp(-54, -50, sl)] : p.bind > 0.05 ? [24, -62] : [14, -58 + Math.sin(now * 7) * 2 * s], h2: sl > 0.05 ? [lerp(10, 34, sl), lerp(-52, -40, sl)] : [10, -56] });
        const t = p.tell; person('lady', X + lerp(54, 40, t) + off, 238, { face: -1, step: b, lean: 0.2 * t + sway(now, 3, ha * (1 - t)), h1: t > 0.05 ? [lerp(14, 19, t), lerp(-54, -84, t)] : p.bind > 0.05 ? [24, -62] : [14, -56], h2: [10, -52] });
        const r = p.run, m = p.man; person('lady5', X + 92 + 40 * r - 26 * m + off, m > 0.05 ? 246 : 240, { face: -1, step: (r > 0.02 && r < 0.96) || (m > 0.02 && m < 0.9) ? now * 8 : b, lean: r > 0.5 ? -0.1 + sway(now, 5, 1.4) : m > 0.05 ? -0.08 : sway(now, 4, ha), h1: r > 0.05 ? [lerp(14, 32, r), -70 + Math.sin(now * 6) * 9] : m > 0.05 ? [lerp(14, 34, m), lerp(-54, -88, m)] : [16, -56], h2: m > 0.05 ? [6, -50] : [10, -52] });
        him(X + 10 * p.slip, now, { bright: 1 - 0.25 * p.bind - 0.2 * p.dim });
        if (p.bind > 0.02) { const m2 = p.bind; for (const [dy, sag, u] of [[-14, 7, 0], [2, 9, 0.35], [18, 9, 0.7]]) fade(ramp(m2, u, u + 0.3), () => chainOf(X - 25, 170 + dy, X + 25, 170 + dy, sag, 3)); chainOf(X - 27, 176, X - 25, 168, 2, 3); fade(ramp(m2, 0, 0.3), () => { chainOf(X - 27, 176, X - 25, 160, 1, 2.6); chainOf(X + 28, 176, X + 25, 160, 1, 2.6); }); } });
      if (p.dim > 0.02) { g.fillStyle = `rgba(20,14,48,${0.5 * p.dim})`; g.fillRect(-1600, -900, 3600, 2200); lens(v, 1, () => siddhartha(X, 172, now, { bright: 0.9, a: p.dim })); }
    },
    /** 拿青莲的女人指着芒果树 */
    spring({ now, p }) {
      const v = cam(p, now); S.garden(v, now, { pondAt: null });
      lens(v, 1, () => { mango(316, 236, 1.75, now); him(206, now); const u = p.up, t = p.tease; person('lady4', 152, 239, { lean: sway(now, 1) + 0.08 * t, h1: t > 0.05 ? [lerp(14, 31, t), -62 + Math.sin(now * 3) * 3] : [lerp(12, 34, u), lerp(-52, -86, u)], h2: [15, -72] }); put(168, 164, 0.62, () => lotus(0, 0, 1, '#4f78c4', '#86a8e0'));
        person('lady', 104, 236, { lean: sway(now, 2), h1: [14, -84 + 6 * t], h2: [10, -52] }); person('lady3', 68, 239, { h1: [14, -56], h2: [10, -52], lean: sway(now, 3) }); if (t > 0.5) person('lady2', 262, 237, { face: -1, lean: sway(now, 4, 1.5), h1: [12, -84], h2: [10, -52] }); });
    },
    /** 花枝像金笼子，里面一只黑色的杜鹃；左下是他的光 */
    cuckoo({ now, p }) {
      const v = cam(p, now); S.garden({ ...v, z: 1.6, cy: 110 }, now, { hall: 0, pondAt: null, fall: 0 }); g.fillStyle = 'rgba(70,120,80,.42)'; g.fillRect(-1600, -900, 3600, 2200);
      lens(v, 1, () => { glow(90, 262, 190, 0.8 * p.look, '255,214,130'); for (const [x, y, r] of [[-80, 20, 90], [30, -30, 80], [370, -20, 90], [470, 40, 100], [200, -60, 90], [-190, 70, 110], [590, 90, 120]]) oval(x, y, r * 1.2, r, x % 40 ? '#4b8650' : '#5f9d5a');
        curve('#6d4a3c', 12, () => { g.moveTo(-400, 210); g.quadraticCurveTo(40, 196, 200, 190); g.quadraticCurveTo(330, 186, 800, 150); });
        const bar = (n, f) => { const d = (n - 3) * 25, w = Math.sin(now * 0.8 + n) * 1.5; curve('#c98f3a', f ? 3 : 2.4, () => { g.moveTo(200 + d * 0.15, 36); g.quadraticCurveTo(200 + d * 1.35 + w, 90, 200 + d * 0.95, 190); }); for (let q = 1; q < 13; q++) { const u = q / 13, a = 1 - u, x = a * a * (200 + d * 0.15) + 2 * a * u * (200 + d * 1.35 + w) + u * u * (200 + d * 0.95), y = a * a * 36 + 2 * a * u * 90 + u * u * 190; oval(x + (q % 2 ? 2 : -2), y, 4, 3.6, q % 2 ? '#fff0c0' : '#f3c65a'); } };
        for (const n of [1, 3, 5]) bar(n, 0);
        const o = Math.max(0, Math.sin(now * 3.2)) * (Math.sin(now * 0.8) > -0.2 ? 1 : 0); put(200, 184, 1.25, () => { shape('#1d2338', () => { g.moveTo(-52, 6); g.quadraticCurveTo(-30, -14, -8, -34); g.quadraticCurveTo(8, -46, 20, -32); g.quadraticCurveTo(26, -8, 2, 0); g.quadraticCurveTo(-24, 6, -52, 12); }); shape('#2f3a5c', () => { g.moveTo(-34, 0); g.quadraticCurveTo(-14, -26, 6, -18); g.quadraticCurveTo(-2, -2, -34, 4); }); oval(15, -38, 11, 10, '#1d2338'); poly([[23, -42], [36, -40 - o * 4], [24, -37]], '#d8c890'); poly([[23, -38], [35, -36 + o * 4], [22, -34]], '#b8a870'); oval(17, -40, 2.4, 2.4, '#c2413c'); for (const u of [-4, 4]) limb([[u, -1], [u + 2, 7]], '#8a7a6a', 2.4); });
        for (const n of [0, 2, 4, 6]) bar(n, 1); limb([[190, 34], [210, 34]], '#f0b451', 6); siddhartha(92, 236, now, { r: 15, a: p.look }); });
    },
    /** 无忧树：红花像火，蜜蜂绕着 */
    bees({ now, p }) {
      const v = cam(p, now); S.garden(v, now, { pondAt: null, hall: 0, fall: 0 });
      lens(v, 1, () => { glow(210, 112, 150, 0.6 * p.hot, '255,150,70'); put(210, 238, 1.7, () => { limb([[0, 0], [-2, -40], [2, -56]], '#6d4a3c', 9); limb([[0, -38], [-20, -66]], '#6d4a3c', 5); limb([[0, -42], [22, -68]], '#6d4a3c', 5); for (const [u, w, r] of [[-26, -72, 21], [28, -72, 21], [0, -92, 27], [-14, -82, 20], [16, -80, 20]]) oval(u, w, r * 1.15, r, u % 4 ? '#3f7d4c' : '#4b8d55'); for (let n = 0; n < 30; n++) { const t = RN[n + 7] * TAU, r = 0.25 + RN[n + 47] * 0.75, x = Math.cos(t) * 46 * r, y = -84 + Math.sin(t) * 30 * r, h = 1 + 0.18 * Math.sin(now * 3 + n) * p.hot; oval(x, y, 5 * h, 4.4 * h, '#d8482c'); oval(x + 1.5, y - 1, 2.8, 2.6, '#f59a3a'); } });
        for (let n = 0; n < 16; n++) { const t = now * (1.5 + RN[n] * 1.4) + n * 1.7, r = 62 + RN[n + 20] * 44, x = 210 + Math.cos(t) * r + Math.sin(now * 5 + n) * 5, y = 98 + Math.sin(t * 1.3 + n) * r * 0.62, d = -Math.sin(t) > 0 ? 1 : -1; put(x, y, 1.05, () => { oval(-1, -4, 3.6, 2.4, 'rgba(255,255,255,.75)', -0.5); oval(0, 0, 5, 3.2, '#e9b044'); limb([[0, -2.6], [0, 2.6]], '#3a2a2a', 1.8); oval(4.4, 0, 2.2, 2.4, '#3a2a2a'); }, 0, d); } });
    },
    /** 池子里一前一后两只赤麻鸭 */
    duck({ now, p }) {
      const v = cam(p, now); S.garden({ ...v, cy: v.cy - 34 }, now, { pondAt: null, hall: 0, fall: 0 });
      lens(v, 1, () => { oval(210, 232, 420, 58, '#e6cfa0'); oval(210, 234, 408, 52, '#4fa3ae'); oval(180, 224, 300, 28, '#74bcc0'); for (let n = 0; n < 9; n++) { const x = -140 + n * 84 + RN[n] * 30, y = 204 + (n % 2) * 58; oval(x, y, 15, 4.6, '#4f9a62'); if (n % 2 === 0) lotus(x + 4, y - 1, 0.9); }
        for (const [d, k] of [[0, 1.05], [-74, 1.1]]) { const x = p.x + d; for (const w of [-1, 1]) curve('rgba(236,250,240,.6)', 1.6, () => { g.moveTo(x - 20, 232); g.lineTo(x - 66, 232 + w * 9); }); goose(x, 230, k, now + d); } for (const x of [-20, 6, 424, 452]) { limb([[x, 250], [x + 4, 196]], '#5d8f52', 3); limb([[x + 6, 250], [x - 4, 206]], '#6fa35e', 3); } });
    },
    /** 一张张笑着的脸 */
    faces({ now, p }) {
      const v = cam(p, now); S.garden({ ...v, z: 1.5 }, now, { hall: 0, pondAt: null });
      lens(v, 1, () => { [['lady4', 24], ['lady', 76], ['lady5', 126], ['lady3', 178], ['lady2', 230], ['lady4', 282], ['lady', 336], ['lady5', 390]].forEach(([w, x], i) => person(w, x, 240 + (i % 2) * 5, { face: i % 3 === 2 ? 1 : -1, lean: sway(now, i, 1.3), nod: Math.sin(now * 3 + i) * 0.05, h1: i % 3 === 0 ? [15, -82] : [14, -56], h2: [10, -52] })); });
      glow(200, 300, 230, 0.55, '255,214,130');
    },
    /** 路上的老人；前面是他从前的样子：小孩、年轻人 */
    oldman({ now, p }) {
      const v = cam(p, now), t = p.x, st = t < 0.98 ? now * 3 : null; S.street(v, now, { deck: 0.5 });
      lens(v, 1, () => { const X = lerp(-40, 0, t); person('child', 126 + X, 240, { k: 0.62, a: 1, step: st ? now * 6 : null, h1: [18, -58] }); person('man', 200 + X, 240, { step: st ? now * 4 + 1 : null, h1: [12, -44] }); person('oldman', 292 + X, 242, { k: 0.94, lean: 0.42, nod: 0.16, step: st ? now * 2.4 : null, h1: [30, -46] }); limb([[320 + X, 242], [320 + X, 184]], '#8a5a34', 3.4); });
    },
    /** 又玩又笑：秋千 */
    swing({ now, p }) {
      const v = cam(p, now), a = Math.sin(now * 1.6) * 0.34; S.garden(v, now, { pondAt: 380 });
      lens(v, 1, () => { limb([[96, 238], [104, 20]], '#8a5a34', 9); limb([[266, 238], [258, 20]], '#8a5a34', 9); limb([[92, 24], [270, 24]], '#a8703c', 8); chainOf(98, 30, 264, 30, 12, 4);
        put(181, 24, 1, () => { limb([[-20, 0], [-18, 172]], '#d8b777', 2.4); limb([[20, 0], [18, 172]], '#d8b777', 2.4); box(-24, 170, 48, 6, '#c2413c', 2); person('lady', -2, 192, { sit: 1, seat: 22, lean: -0.1 - a * 0.4, h1: [19, -66], h2: [-15, -64] }); }, a);
        person('lady3', 44, 240, { h1: [20, -72 + Math.sin(now * 4) * 6], h2: [16, -66], lean: sway(now, 1, 1.4) }); person('lady2', 316, 240, { face: -1, h1: [16, -92 + Math.sin(now * 3) * 5], h2: [-16, -84], lean: sway(now, 2, 1.4) }); person('lady5', 356, 238, { face: -1, h1: [14, -84], h2: [10, -52], lean: sway(now, 3) }); person('lady4', 4, 238, { h1: [14, -58], h2: [10, -54] }); });
    },
    /** 两棵树，一棵倒了 */
    trees({ now, p }) {
      const v = cam(p, now), f = ramp(p.fall, 0.6, 1); S.sky('dusk', v, now, { sun: [320, 120, 18], hills: ['#8a5580', '#6f4872'] });
      lens(v, 1, () => { oval(200, 420, 900, 196, '#6f7a56'); put(120, 236, 1.45, () => { bareTree(0, 0, 1); fade(1 - ramp(p.strip, 0, 0.55), () => blossom(0, 0, 1, now)); }, -f * 1.42); if (p.strip > 0.02 && p.strip < 0.98) petals(now, 1, undefined, 30); for (let n = 0; n < 22; n++) fade(ramp(p.strip, 0.2, 0.7), () => oval(40 + RN[n + 5] * 150, 240 + RN[n + 35] * 18, 4, 2, n % 2 ? '#f7b7c0' : '#fdf3de')); blossom(290, 236, 1.45, now, '#f9dc9a', '#e9bf70'); });
    },
    /** 池边的石凳：王子的光在左，优陀夷坐在右 */
    bench: benchAt, talk: benchAt,
    /** 朋友：河里拉一把 */
    friends({ now, p }) {
      const v = cam(p, now), u = p.pull * 14; S.wild(v, now, { time: 'day' });
      lens(v, 1, () => { S.river(228, 200, now); person('man2', 270 - u, 298 - u, { face: -1, lean: 0.2, h1: [44 - u * 0.2, -82], h2: [-22, -92 + Math.sin(now * 3) * 5] }); g.save(); g.beginPath(); g.rect(212, 250 + Math.sin(now * 2) * 1.5, 130, 80); g.clip(); S.river(250, 180, now); g.restore(); for (let n = 0; n < 3; n++) oval(268 - u, 252 + n * 5, 36 + n * 13, 2.4, 'rgba(236,250,240,.5)');
        shape('#8fb274', () => { g.moveTo(-1500, 600); g.lineTo(-1500, 226); g.lineTo(150, 226); g.quadraticCurveTo(196, 228, 204, 250); g.quadraticCurveTo(210, 300, 250, 600); }); shape('#c9a877', () => { g.moveTo(150, 226); g.quadraticCurveTo(196, 228, 204, 250); g.quadraticCurveTo(210, 300, 250, 600); g.lineTo(236, 600); g.quadraticCurveTo(196, 300, 190, 250); g.quadraticCurveTo(184, 234, 150, 226); });
        tree(76, 232, 1.5, '#5d9a62', '#4a8252'); person('man', 176 - u, 240, { lean: 0.62, nod: -0.24, h1: [50, -30], h2: [36, -26] }); });
    },
    /** 花落光了的林子 */
    grove({ now, p, B }) {
      const v = cam(p, now); S.sky('pale', v, now, { hills: ['#a8c4b8', '#8fb79a'] });
      lens(v, 0.6, () => { flat(206, '#b9bf94'); for (let n = -6; n < 12; n++) { bareTree(n * 70 + RN[n + 9] * 20, 214, 0.75, '#9a8272'); fade(p.bloom, () => blossom(n * 70 + RN[n + 9] * 20, 214, 0.75, now, '#f7c3c0', '#e8a3a4')); } });
      lens(v, 1, () => { flat(224, '#a9b184'); for (let n = 0; n < 60; n++) oval(-300 + RN[n + 3] * 1000, 230 + RN[n + 63] * 56, 4, 2, `rgba(${n % 2 ? '247,183,192' : '253,243,222'},${0.9 * (1 - p.bloom)})`); for (const [x, k] of [[60, 1.5], [318, 1.6], [-150, 1.6], [520, 1.7]]) { bareTree(x, 236, k); fade(p.bloom, () => blossom(x, 236, k, now)); } him(p.lx, now, { bright: 0.9 }); }); if (p.bloom > 0.03) petals(now, 1, undefined, 40);
    },
    frieze: wallTales, empty: wallTales,
    /** 三个影子退下去，园子亮起来 */
    three({ now, p }) {
      const v = cam(p, now); S.garden(v, now, { pondAt: 520 });
      const a = p.shade; if (a > 0.02) { g.fillStyle = `rgba(24,16,50,${0.55 * a})`; g.fillRect(-1600, -900, 3600, 2200); }
      lens(v, 1, () => { [['lady2', 58, 1], ['lady3', 26, 1], ['lady', 350, -1], ['lady5', 384, -1]].forEach(([w, x, f], i) => person(w, x, 236, { face: f, lean: sway(now, i, 1 - a), h1: [14, -58 - 26 * (1 - a) * (i % 2)], h2: [10, -52] }));
        const q = (1 - a) * 34; fade(a * 0.92, () => { person('dold', 118 - q, 244, { k: 1.12, lean: 0.42, nod: 0.16, h1: [30, -46] }); limb([[152 - q, 244], [152 - q, 176]], '#2a1f44', 4); });
        fade(a * 0.92, () => person('dman', 200, 246 + q, { k: 1.12, sit: 1, seat: 10, lean: 0.36, nod: 0.4 })); fade(a * 0.92, () => { const x = 290 + q; limb([[x - 48, 190], [x + 48, 190]], '#2a1f44', 5); oval(x, 184, 34, 11, '#2a1f44'); person('dman', x - 40, 244, { k: 0.95, h1: [6, -58], h2: [4, -58] }); person('dman', x + 40, 244, { k: 0.95, h1: [6, -58], h2: [4, -58] }); });
        him(200, now, { bright: lerp(0.6, 1.25, 1 - a) }, 158); }); if (a < 0.6) petals(now, 1 - a);
    },
    /** 池边的女人，水里照出老了的样子 */
    pool({ now, p }) {
      const v = cam(p, now), a = p.age; S.garden({ ...v, cy: v.cy + 34 }, now, { pondAt: null, hall: 0, fall: 0 });
      lens(v, 1, () => { box(-1600, 186, 3600, 700, '#4fa3ae'); box(-1600, 186, 3600, 30, '#74bcc0'); box(-1600, 178, 3600, 10, '#e6cfa0'); limb([[-1500, 188], [1900, 188]], '#fff4dc', 2);
        g.save(); g.beginPath(); g.rect(-400, 189, 1300, 400); g.clip(); const o = { k: 0.74, h1: [15, -58], h2: [11, -54] }, refl = (w, more) => { g.save(); g.translate(Math.sin(now * 1.4) * 1.5, 372); g.scale(1, -1); person(w, 200, 188, { ...o, ...more }); g.restore(); };
        if (a < 0.5) refl('lady2', { nod: 0.3, lean: 0.06 }); else refl('ladyold', { lean: 0.26, nod: 0.36 }); const m = Math.max(0, 1 - Math.abs(a - 0.5) * 2.4); box(100, 189, 220, 200, `rgba(79,163,174,${lerp(0.06, 1, m)})`); for (let n = 0; n < 7; n++) oval(204, 200 + n * 13, 34 + n * 7 + Math.sin(now * 2 + n) * 8, 1.3, `rgba(236,250,240,${0.14 + 0.5 * m})`); g.restore();
        person('lady2', 200, 185, { ...o, lean: 0.06, nod: 0.3, breath: Math.sin(now * 1.2) * 0.5 }); for (const x of [92, 330]) { oval(x, 222, 22, 6, '#4f9a62'); lotus(x + 6, 221, 1); } bush(40, 184, 1.3, '#5d9a62', 1); bush(380, 184, 1.5, '#5d9a62', 1); });
    },
    /** 看世界像着了火，别人还在笑 */
    ablaze({ now, p }) {
      const v = cam(p, now), h = p.hot; S.garden(v, now, { time: 'dusk', pondAt: null, fall: 0 }); g.fillStyle = `rgba(90,20,24,${0.4 * h})`; g.fillRect(-1600, -900, 3600, 2200);
      lens(v, 0.8, () => { for (let n = -4; n < 12; n++) blaze(n * 62 - 10, 226, 78, (74 + RN[n + 9] * 60) * h, now + n, h); });
      lens(v, 1, () => { flat(226, '#5a3038'); [['lady3', 250, -1], ['lady', 288, 1], ['lady2', 326, -1], ['lady5', 364, -1]].forEach(([w, x, f], i) => person(w, x, 240, { face: f, lean: sway(now, i, 1.6), h1: [i % 2 ? 16 : 14, i % 2 ? -92 + Math.sin(now * 4 + i) * 5 : -60], h2: [i % 2 ? -16 : 10, i % 2 ? -84 : -54] })); him(120, now, { bright: 0.8, shake: 1.6 * h }, 176); for (let n = 0; n < 24; n++) { const u = u1(RN[n] + now * 0.24); oval(-60 + RN[n + 40] * 520 + Math.sin(now * 2 + n) * 6, 230 - u * 230, 1.8, 1.8, `rgba(255,200,110,${h * (1 - u)})`); } });
    },
    evening: dusk, petal: dusk,
    /** 国王睡不着；大臣们 */
    kingnight({ now, p, B }) {
      const v = cam(p, now), go = moving(p, B, 'x', 2); S.palace(v, now, { time: 'night', lamps: p.lamp });
      lens(v, 1, () => { S.couch(52, 232, 1, '#7a3a56', '#5c2a44'); lampstand(312, 232, 1, now, p.lamp); const f = B.p.men && go ? -1 : 1; if (p.men > 0.02) { const mx = (1 - p.men) * 220, st = p.men < 0.97 ? now * 6 : null; person('minister', 256 + mx, 238, { face: -1, step: st, h1: [28, -58 + Math.sin(now * 2) * 5] }); person('priest', 292 + mx, 240, { face: -1, step: st ? st + 1 : null, nod: 0.2, h1: [15, -80] }); person('minister', 340 + mx, 238, { face: -1, k: 0.98, step: st ? st + 2 : null, nod: 0.3, h1: [13, -52], h2: [10, -50] }); }
        person('king', p.x, 238, { face: go ? f : 1, step: go ? now * 5 : null, nod: 0.3, lean: 0.12, h1: [15, -56], h2: B.p.men ? [12, -50] : [13, -60], breath: Math.sin(now * 1.6) * 0.8 }); }); dusky(0.5);
    },
    /** 灯油快干了，国王坐着 */
    late({ now, p }) {
      const v = cam(p, now); S.palace(v, now, { time: 'night', lamps: 0 });
      lens(v, 1, () => { throne(92, 230, 1); person('king', 86, 208, { sit: 1, seat: 24, lean: 0.32, nod: 0.36, h1: [20, -58], h2: [18, -30], breath: Math.sin(now * 1) * 0.8 }); lampstand(168, 232, 1, now, p.lamp * (0.85 + 0.15 * Math.sin(now * 7))); person('minister', 300, 238, { face: -1, nod: 0.5, lean: 0.1, h1: [12, -46], h2: [9, -44] }); }); dusky(0.6 + 0.3 * (1 - p.lamp));
    },
    /** 王子一个人在楼上，望着城外 */
    terr({ now, p }) {
      const v = cam(p, now); S.terrace(v, now, { time: 'night', lamps: 0.5 }); lens(v, 1, () => { him(p.lx, now, { bright: 1.1 }, 160, 232); wreath(120, 236, 1); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
