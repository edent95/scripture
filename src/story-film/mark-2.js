// 《马可福音》第 2 章，「讲成故事」的写法：四个朋友把垫子上的人从屋顶放下来；湖边那张没人走近的桌子；利未请的客；婚礼、补丁、皮袋；安息日的麦田。
// 布景与那团光在 gospel-stage.js（耶稣只画成光）。p 里的 cx、cy、z 是镜头，u 是走到哪，hole 屋顶拆开多少，y 是垫子落到哪；B.p.m 是这个布景里正在演哪一段（直接换）。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { GOSPEL_FOLK, LIGHT, HOUSE, BETHANY, gospelStage } from './gospel-stage.js';

const START = {
  door: { cx: 200, cy: 145, z: 1, m: 0, u: 0 },
  inside: { cx: 200, cy: 145, z: 1, m: 0 },
  mat: { cx: 200, cy: 145, z: 1, m: 0, u: 0 },
  climb: { cx: 420, cy: 140, z: 1, u: 0 },
  roof: { cx: 210, cy: 20, z: 1.2, m: 0, hole: 0, y: 40 },
  room: { cx: 200, cy: 150, z: 1.1, m: 0, up: 0, u: 0 },
  after: { cx: 200, cy: 145, z: 1, m: 0, u: 0 },
  booth: { cx: 200, cy: 150, z: 1, m: 0, u: 0 },
  feast: { cx: 200, cy: 150, z: 1, m: 0, hand: 0 },
  ask: { cx: 200, cy: 150, z: 1.1, m: 0 },
  wedding: { cx: 200, cy: 145, z: 1, m: 0, u: 0, gone: 0 },
  patch: { cx: 200, cy: 190, z: 1.6, tear: 0 },
  skins: { cx: 200, cy: 180, z: 1.4, burst: 0 },
  field: { cx: 200, cy: 150, z: 1, m: 0, u: 0 },
  david: { cx: 200, cy: 150, z: 1.05, m: 0, u: 0 },
};
export const BEATS = chain(START, [
  ['话传得很快：他在家里', 'door', 7, { m: 0, u: 1, cx: 180, cy: 146, z: 0.95 }],
  ['连门口都没有空地了', 'inside', 7, { m: 0, cx: 170, cy: 146, z: 0.92 }],
  ['踮着脚，也舍不得走', 'door', 6, { m: 1, u: 1, cx: 226, cy: 168, z: 1.7 }],
  ['街那头来了四个人', 'mat', 8, { m: 0, u: 0.5, cx: 120, cy: 160, z: 1.2 }],
  ['他一路上看见的，只有天', 'mat', 7, { m: 1, cx: 172, cy: 160, z: 2.3 }],
  ['到了门口，垫子停住了', 'mat', 8, { m: 0, u: 1, cx: 200, cy: 160, z: 1.3 }],
  ['有一个抬起头，看了看屋顶', 'mat', 7, { m: 2, u: 1, cx: 190, cy: 116, z: 1.1 }],
  ['躺着的人觉得自己斜了过来', 'climb', 9, { u: 1, cx: 440, cy: 86, z: 1.15 }],
  ['开始用手挖', 'roof', 7, { m: 0, hole: 0.45, cx: 214, cy: 16, z: 1.7 }],
  ['先是一点土落下来', 'room', 7, { m: 0, cx: 260, cy: 140, z: 1.2 }],
  ['头顶上亮了。一个洞', 'roof', 6, { m: 1, hole: 1, cx: 210, cy: 40, z: 1.5 }],
  ['绳子一点一点放', 'roof', 9, { m: 2, hole: 1, y: 170, cx: 214, cy: 96, z: 0.95 }],
  ['他落在耶稣跟前', 'room', 7, { m: 1, cx: 226, cy: 186, z: 1.6 }],
  ['孩子，你的罪被赦免了', 'room', 7, { m: 1, cx: 232, cy: 160, z: 1.25 }],
  ['朋友们抬他来，是为了他的腿', 'room', 6, { m: 1, cx: 226, cy: 214, z: 2.4 }],
  ['坐着的几个文士没有出声', 'room', 7, { m: 2, cx: 358, cy: 176, z: 2 }],
  ['一个字也没有说出口', 'room', 7, { m: 2, cx: 320, cy: 160, z: 1.4 }],
  ['哪一样更容易？', 'room', 8, { m: 2, cx: 250, cy: 176, z: 1.2 }],
  ['在地上有赦罪的权柄', 'room', 7, { m: 2, cx: 286, cy: 156, z: 1.8 }],
  ['他对垫子上的人说', 'room', 6, { m: 3, cx: 236, cy: 184, z: 1.6 }],
  ['脚趾先动了一下', 'room', 8, { m: 3, up: 1, cx: 206, cy: 176, z: 1.7 }],
  ['他弯下腰，把垫子卷好', 'room', 7, { m: 4, up: 1, cx: 200, cy: 184, z: 1.8 }],
  ['这时候让出了一条路', 'room', 8, { m: 5, up: 1, u: 1, cx: 120, cy: 160, z: 1.2 }],
  ['屋顶上那四个人趴在洞口', 'after', 8, { m: 0, u: 1, cx: 200, cy: 140, z: 0.95 }],
  ['湖边有一张桌子', 'booth', 6, { m: 0, cx: 236, cy: 150, z: 0.95 }],
  ['桌子后面坐着利未', 'booth', 8, { m: 0, cx: 270, cy: 186, z: 2 }],
  ['人群从他面前走过去', 'booth', 8, { m: 1, u: 1, cx: 210, cy: 164, z: 1.2 }],
  ['利未头也没抬，伸出手去等钱', 'booth', 6, { m: 2, cx: 236, cy: 176, z: 1.7 }],
  ['落下来的是一句话', 'booth', 6, { m: 2, cx: 216, cy: 160, z: 1.35 }],
  ['利未看看桌上的钱', 'booth', 6, { m: 3, cx: 256, cy: 194, z: 2 }],
  ['他站了起来。凳子倒了', 'booth', 8, { m: 4, u: 1, cx: 180, cy: 164, z: 1.2 }],
  ['利未家摆了酒席', 'feast', 7, { m: 0, cx: 200, cy: 146, z: 0.95 }],
  ['对面那个人好像收过他的鱼税', 'feast', 7, { m: 0, cx: 100, cy: 188, z: 1.8 }],
  ['跟大家吃同一张桌子上的饼', 'feast', 7, { m: 0, hand: 1, cx: 200, cy: 186, z: 1.8 }],
  ['几个文士站在门外', 'feast', 8, { m: 1, hand: 0, cx: 16, cy: 170, z: 1.7 }],
  ['利未把杯子放了下来', 'feast', 6, { m: 2, cx: 290, cy: 188, z: 2.2 }],
  ['健康的人用不着医生', 'feast', 7, { m: 2, cx: 190, cy: 160, z: 1.2 }],
  ['利未又把杯子拿了起来', 'feast', 8, { m: 3, cx: 150, cy: 150, z: 0.9 }],
  ['又有人来问了', 'ask', 7, { m: 0, cx: 190, cy: 156, z: 1.3 }],
  ['耶稣请他们想一场婚礼', 'wedding', 8, { m: 0, u: 1, cx: 200, cy: 150, z: 1.05 }],
  ['新郎要从他们那里被带走', 'wedding', 8, { m: 1, u: 1, gone: 1, cx: 214, cy: 170, z: 1.5 }],
  ['带走？西门听见了这两个字', 'ask', 6, { m: 1, cx: 116, cy: 156, z: 2 }],
  ['耶稣又说起补衣服', 'patch', 8, { tear: 1, cx: 200, cy: 196, z: 1.9 }],
  ['还有酒。新酒还在冒泡', 'skins', 9, { burst: 1, cx: 204, cy: 186, z: 1.6 }],
  ['他们从麦田里经过', 'field', 8, { m: 0, u: 1, cx: 200, cy: 164, z: 1.25 }],
  ['路那头站着几个法利赛人', 'field', 8, { m: 1, u: 1, cx: 330, cy: 156, z: 1.45 }],
  ['耶稣反过来问他们', 'field', 7, { m: 1, u: 1, cx: 250, cy: 156, z: 1.05 }],
  ['大卫走进上帝的殿', 'david', 8, { m: 0, u: 1, cx: 200, cy: 156, z: 1.2 }],
  ['大卫吃了，也分给了他们', 'david', 8, { m: 1, u: 1, cx: 60, cy: 160, z: 1.35 }],
  ['安息日是为人设的，', 'field', 8, { m: 1, u: 1, cx: 220, cy: 130, z: 0.85 }],
  ['西门手心里还有几粒麦子', 'field', 8, { m: 2, u: 1, cx: 156, cy: 180, z: 2.3 }],
  ['他们只盯着看', 'field', 7, { m: 2, u: 1, cx: 366, cy: 152, z: 1.8 }],
]);

const EXTRA = {
  david: { ...FOLK.david, gown: 0 }, follower: { ...GOSPEL_FOLK.bearer4 }, johnsman: { ...GOSPEL_FOLK.shepherd, gown: 1 },
  groom: { ...GOSPEL_FOLK.leperwell, top: '#f6eeda', cloth: '#f6eeda', shade: '#d6cab0', sash: '#c9503f', edge: '#f0b451', turban: '#f0b451', beard: '#2a1c1a' },
  bride: { ...GOSPEL_FOLK.girl, top: '#c9503f', cloth: '#c9503f', shade: '#a03c30', sash: '#f4cf7d', edge: '#f4cf7d', wrap: '#f4dca0', band: '#f0b451' },
  priest: { ...FOLK.eleazar },
};
const RIM = { rim: 0.55, rimC: LIGHT.rim };

const sets = (K) => {
  const S = bibleStage(K, { ...GOSPEL_FOLK, ...EXTRA }), X = gospelStage(S, K), { limb, poly, box, oval, glow, fade, put, wash, lens, person, blaze, oil, jar } = S, { go, lying, jesus, A } = X;
  const br = (now, n = 0) => Math.sin(now * 1.3 + n) * 0.5, swing = (now, w = 2, n = 0) => Math.sin(now * w + n), HX = HOUSE.hole;
  /** 垫子连同躺着的人，中点 (x, y)，rot 斜多少 */
  const litter = (x, y, rot = 0, k = 0.88) => put(x, y, k, () => { poly([[-62, 0], [-56, -5], [58, -5], [62, 0], [58, 4], [-58, 4]], '#c4a166'); for (let n = 0; n < 12; n++) limb([[-54 + n * 10, 3], [-51 + n * 10, -4]], '#a18150', 1.3); lying('paralytic', 0, -10, { h1: [5, -40], h2: [-3, -40] }); }, rot);
  const roll = (x, y, k = 1, rot = 0) => put(x, y, k, () => { box(-24, -9, 48, 17, '#c4a166', 7); for (let n = 0; n < 5; n++) limb([[-17 + n * 9, -8], [-15 + n * 9, 7]], '#a18150', 1.4); oval(24, -0.5, 5, 8.5, '#a88850'); oval(24, -0.5, 2.4, 4.4, '#7d6438'); }, rot);
  const cross = { sit: 1, seat: 14, legs: 'cross' };
  /** 四个人抬着走。中点 x；yf 给出每个 x 处的地面 */
  const carry = (x, yf, now, walking, face = 1, o = {}) => { const st = (n) => (walking ? now * 6 + n * 1.7 : null), hold = { h1: [13, -52], h2: [9, -52] }; person('bearer3', x - face * 60, yf(x - face * 60) - 3, { face, step: st(0), ...hold }); person('bearer4', x + face * 50, yf(x + face * 50) - 3, { face, step: st(1), h1: [-6, -52], h2: [-10, -52] }); const a = yf(x - 56), b = yf(x + 56); litter(x, (a + b) / 2 - 53, Math.atan2(b - a, 112), 0.98); person('bearer1', x - face * 74, yf(x - face * 74) + 5, { face, step: st(2), h1: [20, -52], h2: [14, -50] }); person('bearer2', x + face * 70, yf(x + face * 70) + 5, { face, step: st(3), h1: [-10, -52], h2: [-4, -50], ...o }); };
  const audience = (now, m) => { [['woman', 118], ['john', 92], ['man2', 62], ['peter', 136]].forEach(([w, x], n) => person(w, x, 246 + (n % 2) * 8, { ...cross, breath: br(now, n), nod: m === 'up' ? -0.5 : 0, ...(n === 3 ? RIM : {}) })); };
  const scribes = (now, o = {}) => { person('scribe', 356, 248, { ...cross, face: -1, breath: br(now), ...o }); person('scribe2', 396, 252, { ...cross, face: -1, breath: br(now, 2), ...o }); };

  return {
    /** 门外：越来越多的人 */
    door({ now, p, B, s }) {
      const v = S.cam(p, now); X.town(v, now, { open: 1, lit: 0.5, crowd: B.p.m ? 30 : 16 });
      lens(v, 1, () => {
        glow(236, 180, 60, 0.4); const L = [['elder', 232, 238], ['woman2', 210, 242], ['man', 258, 240], ['bleeder', 188, 246], ['brother2', 282, 246], ['taxman2', 164, 250], ['woman', 306, 250], ['shepherd', 226, 252], ['deaf', 250, 254]];
        L.forEach(([w, x, y], n) => { const late = B.p.m === 0 && n > 3, u = late ? ramp(s, 0.3 * n, 1.6 + 0.45 * n) : 1, from = x < 236 ? x - 190 : x + 190; if (u < 1) go(w, from, x, u, y, now); else person(w, x, y - (B.p.m && n > 5 ? 2.5 + 2 * swing(now, 1.6, n) : 0), { face: x < 236 ? 1 : -1, breath: br(now, n), nod: B.p.m && n > 5 ? -0.14 : 0 }); });
      });
    },
    /** 屋里挤满了 */
    inside({ now, p }) {
      const v = S.cam(p, now); X.house(v, now, { crowd: 1, lit: 0.3 });
      lens(v, 1, () => { person('elder', 72, 240, { breath: br(now) }); person('woman2', 104, 240, { breath: br(now, 2) }); person('man', 386, 240, { face: -1 }); person('mourner', 420, 240, { face: -1 }); jesus(262, 242, now); audience(now); [['child', 172, 256], ['hired2', 24, 258], ['deaf', -12, 252]].forEach(([w, x, y]) => person(w, x, y, { ...cross, k: w === 'child' ? 0.7 : 1 })); scribes(now); });
    },
    /** 抬着垫子的四个人；躺着看见的天；门口进不去 */
    mat({ now, p, B, s }) {
      const v = S.cam(p, now), m = B.p.m;
      if (m === 1) { // 贴近躺着的人：上面是四个朋友和天
        S.sky('day', v, now, { hills: null }); lens(v, 0.5, () => { for (let n = 0; n < 6; n++) { const x = -260 + ((((n * 190 - now * 30) % 1100) + 1100) % 1100); oval(x, 96 + RN[n] * 110, 56, 9, 'rgba(255,252,240,.6)'); oval(x + 22, 89 + RN[n] * 110, 32, 9, 'rgba(255,252,240,.55)'); } });
        lens(v, 1, () => carry(200, () => 262, now, true)); return;
      }
      X.town(v, now, { open: 1, lit: 0.4, crowd: 8 });
      lens(v, 1, () => {
        [['elder', 238, 238], ['man', 262, 242], ['woman2', 218, 242], ['bleeder', 284, 246], ['shepherd', 306, 250]].forEach(([w, x, y], n) => person(w, x, y, { face: n % 2 ? -1 : 1, breath: br(now, n) }));
        const x = lerp(-150, 110, p.u), walking = s < 3.1 && m !== 2; carry(x, () => 252, now, walking, 1, m === 2 ? { nod: -0.75, h1: [16, -96] } : m === 0 && p.u > 0.98 ? { h1: [34, -80] } : {});
      });
    },
    /** 从外面的台阶上屋顶 */
    climb({ now, p, s }) {
      const v = S.cam(p, now), x = lerp(640, 372, ramp(s, 0, 7.4)), yf = (q) => { const y = q < 450 ? HOUSE.roof : q > 560 ? 240 : 46 + ((q - 450) / 110) * 194; return y; }; X.house(v, now, { crowd: 1 }); lens(v, 1, () => carry(x, yf, now, s < 7.4, -1));
    },
    /** 屋顶上：挖，洞开了，放绳子 */
    roof({ now, p, B }) {
      const v = S.cam(p, now), m = B.p.m, R = HOUSE.roof; X.house(v, now, { crowd: 1, hole: p.hole });
      lens(v, 1, () => {
        const dig = (w, x, f, n) => { const q = m === 0 ? swing(now, 4.4, n) : 0; person(w, x, R + 2, { face: f, sit: 1, seat: 22, legs: 'cross', lean: 0.72 + 0.08 * q, nod: 0.25, h1: [38 + 5 * q, -4 - 6 * Math.max(0, q)], h2: [32 - 5 * q, -4 - 6 * Math.max(0, -q)] }); };
        if (m < 2) { litter(382, R - 6); dig('bearer1', 116, 1, 0); dig('bearer3', 150, 1, 2); dig('bearer2', 268, -1, 1); dig('bearer4', 304, -1, 3); if (m === 0) for (let n = 0; n < 10; n++) { const u = ((now * 1.1 + n * 0.1) % 1 + 1) % 1, f = n % 2 ? 1 : -1; oval(HX - f * (30 + u * 44), R - 4 - Math.sin(u * Math.PI) * 26, 3 * (1 - u) + 1, 2.4 * (1 - u) + 1, '#a58a50'); } }
        if (m < 2) { audience(now, m ? 'up' : ''); jesus(300, 242, now); scribes(now, { nod: m ? -0.5 : 0 }); }
        if (m === 2) {
          const w = Math.sin(now * 1.5) * 5, y = p.y, rx = 50; audience(now, 'up'); jesus(312, 242, now); scribes(now, { nod: -0.5 });
          for (const [a, b] of [[HX - 60, HX - rx], [HX + 60, HX + rx]]) limb([[a, R - 50], [lerp(a, b, 0.8), R + 2], [b + w, y - 4]], '#7a5a38', 2.4); litter(HX + w, y, w * 0.006, 0.84);
          const pull = swing(now, 2) * 4; for (const [wh, x, f] of [['bearer1', HX - 96, 1], ['bearer3', HX - 122, 1], ['bearer2', HX + 96, -1], ['bearer4', HX + 122, -1]]) person(wh, x, R + 1, { face: f, lean: -0.08, h1: [34 + pull * 0.4, -54 + pull], h2: [28 - pull * 0.4, -48 - pull] });
        }
      });
    },
    /** 屋里：掉泥，躺着的人，文士，站起来，走出去 */
    room({ now, p, B, s }) {
      const v = S.cam(p, now), m = B.p.m, u5 = m === 5 ? ramp(s, 0.6, 5) : 0; X.house(v, now, { crowd: m === 5 ? cl(1 - u5 * 1.4) : 1, hole: m ? 1 : 0.12 });
      lens(v, 1, () => {
        if (m) [['bearer1', HX - 78, 1], ['bearer2', HX + 78, -1]].forEach(([w, x, f]) => person(w, x, HOUSE.roof + 2, { ...cross, face: f, lean: 1, nod: 0.5, h1: [34, -4], h2: [28, -4] }));
        const lift = m === 3 || m === 0 ? 0 : 0; jesus(m === 0 ? 290 : 296, 244 - lift, now, { lean: m === 1 || m === 3 ? -0.22 : m === 2 ? 0.16 : 0, bright: m === 3 ? 1.35 : 1 });
        const side = m === 5 ? cl(ramp(s, 0, 1.4)) : 0; [['woman', 92, 124], ['john', 66, -4], ['man2', 40, -36], ['peter', 116, 156]].forEach(([w, x, to], n) => person(w, lerp(x - 24, to - 24, side), 250 + (n % 2) * 8, { ...cross, breath: br(now, n), nod: m === 0 ? -0.5 : 0 })); scribes(now, m === 0 ? { nod: -0.5, h1: [26, -66] } : m === 2 ? { lean: 0.1, h1: [12, -58], h2: [6, -52] } : {});
        if (m === 0) for (let n = 0; n < 16; n++) { const q = ((now * 0.55 + n * 0.0625) % 1 + 1) % 1, big = n % 5 === 0; oval(HX + (RN[n] - 0.5) * 60 + (big ? 118 : 0) * q * 0.9, 66 + q * q * 170, big ? 5 : 2, big ? 4 : 1.8, '#a58a50'); }
        if (m === 1 || m === 2 || (m === 3 && p.up < 0.05)) litter(HX - 8, 250, 0, 0.95);
        if (m === 3 && p.up >= 0.05) { A.matt(HX - 8, 256, 1.4); const q = cl(p.up * 1.15); if (q < 0.4) person('paralytic', HX - 40, 250, { sit: 1, seat: 12, h1: [24, -10], h2: [14, -8], nod: 0.3, ...RIM }); else { const t = (q - 0.4) / 0.6; person('paralytic', HX - 22, 250, { sit: 1 - t, seat: 24, lean: 0.3 * (1 - t), nod: 0.35, h1: [lerp(28, 16, t), lerp(-34, -58, t)], h2: [lerp(-14, -14, t), lerp(-30, -52, t)], ...RIM }); } }
        if (m === 4) { const q = ramp(s, 0.6, 2.6), up = ramp(s, 3.4, 4.8); if (q < 0.98) { put(HX + 16, 254, 1, () => { A.matt(-10 + 24 * q, 2, 1.3 * (1 - q * 0.6)); }); } person('paralytic', HX - 34, 250, { lean: 1.05 * (1 - up), nod: 0.2 * (1 - up), h1: [lerp(36, 17, up), lerp(-14, -52, up)], h2: [lerp(30, 15, up), lerp(-12, -46, up)], ...RIM }); if (q > 0.6) roll(lerp(HX + 8, HX - 20, up), lerp(246, 200, up), 0.95 * q); }
        if (m === 5) { const x = lerp(HX - 34, 32, u5); go('paralytic', HX - 34, 32, u5, 250 - 6 * u5, now, { h1: [15, -50], h2: [12, -46] }); roll(x - 14, 200 - 6 * u5, 0.95); }
      });
    },
    /** 街上：他夹着垫子走，四个人追 */
    after({ now, p, s }) {
      const v = S.cam(p, now); X.town(v, now, { open: 1, crowd: 12 });
      lens(v, 1, () => { const u = ramp(s, 0, 6.5), x = lerp(250, 40, u); go('paralytic', 250, 40, u, 250, now, { h1: [16, -92 - 4 * swing(now, 5)], h2: [-6, -50] }); roll(x + 12, 202, 0.95); [['bearer1', 0], ['bearer2', 1], ['bearer3', 2], ['bearer4', 3]].forEach(([w], n) => { const q = ramp(s, 0.7 + n * 0.35, 6 + n * 0.2); go(w, 470 + n * 26, 88 + n * 36, q, 252 + (n % 2) * 5, now * 1.35 + n, { lean: q < 0.98 ? 0.2 : 0, h1: n % 2 ? [24, -96] : [22, -80] }); }); person('woman', -20, 250, { h1: [15, -88] }); person('elder', -52, 250); });
    },
    /** 湖边收税的桌子 */
    booth({ now, p, B, s }) {
      const v = S.cam(p, now), m = B.p.m; X.lake(v, now, { boat: 0, nets: 0, far: 3 });
      lens(v, 1, () => {
        const x0 = 286; for (const u of [-46, 62]) limb([[x0 + u, 250], [x0 + u, 140]], '#6b4a32', 5); poly([[x0 - 62, 150], [x0 - 46, 128], [x0 + 62, 128], [x0 + 78, 150]], '#8c5a4a'); for (let n = 0; n < 4; n++) poly([[x0 - 44 + n * 32, 150], [x0 - 33 + n * 27, 128], [x0 - 20 + n * 27, 128], [x0 - 28 + n * 32, 150]], '#e2cfa8');
        const up = m === 4 ? ramp(s, 0.2, 1.2) : 0, w = m === 4 ? ramp(s, 2, 7) : 0;
        if (m < 4 || up < 0.4) box(x0 + 26, 230, 30, 5, '#7d5a3e', 1); if (m < 4 || up < 0.4) for (const u of [29, 50]) box(x0 + u, 234, 4, 18, '#5f4230'); else put(x0 + 64, 250, 1, () => { box(-14, -8, 30, 5, '#7d5a3e', 1); for (const u of [-10, 10]) limb([[u, -4], [u + 13, -20]], '#5f4230', 4); }, 0.2);
        const jx = m >= 2 ? (m === 4 ? 176 - 130 * w : 176) : -400;
        if (m < 4 || w < 0.02) person('levi', x0 + 40, 252, { face: -1, sit: 1 - up, seat: 22, breath: br(now), nod: m === 3 ? [0.4, -0.05][s > 3 ? 1 : 0] : m === 4 ? 0 : 0.34, h1: m === 2 ? [42, -52] : m === 4 ? undefined : [31, -39 + (m < 2 ? 1.5 * swing(now, 3) : 0)], h2: [24, -36], ...(m >= 2 ? RIM : {}) });
        // 桌子、钱、账板
        box(x0 - 48, 218, 74, 6, '#a87c50', 2); for (const u of [-42, 16]) box(x0 + u, 224, 5, 28, '#6b4a32'); X.coins(x0 - 22, 215, 9, 0.9, 36, 4); for (let n = 0; n < 5; n++) oval(x0 + 6, 216 - n * 2.2, 5, 1.9, n % 2 ? '#e3c069' : '#c49a44'); poly([[x0 - 46, 217], [x0 - 42, 211], [x0 - 26, 211], [x0 - 28, 217]], '#d9c59a'); limb([[x0 - 42, 214], [x0 - 31, 214]], '#8a6a48', 1);
        if (m === 1) { const L = [['woman', 0], ['farmer', 1], ['child', 2], ['man', 3], ['woman2', 4], ['elder', 5], ['shepherd', 6]]; L.forEach(([wh, n]) => person(wh, 460 - ((now * 40 + n * 92) % 644), 262 + (n % 2) * 4, { face: -1, step: now * 5.6 + n, k: wh === 'child' ? 0.66 : 1 })); }
        if (m >= 2) { jesus(jx, 256, now, { lean: m === 4 ? -0.15 * (w > 0 && w < 1 ? 1 : 0) : 0.12 }); if (m < 4) { person('peter', 116, 258, { breath: br(now) }); person('andrew', 80, 256, { breath: br(now, 1) }); } else { go('peter', 116, -50, ramp(s, 1.6, 6.6), 258, now); go('andrew', 80, -86, ramp(s, 1.6, 6.6), 256, now); } }
        if (m === 4 && w >= 0.02) go('levi', x0 + 40, 124, w, 262, now, RIM);
      });
    },
    /** 利未家的酒席；门外的人 */
    feast({ now, p, B, s }) {
      const v = S.cam(p, now), m = B.p.m; X.bethany(v, now, { time: 'dusk', lit: 1, fire: 0.7, open: 1 });
      lens(v, 1, () => {
        for (const x of [70, 300]) { limb([[x, 4], [x, 44]], '#4a332c', 1.4); oil(x, 52, 0.9, now); }
        { const { g } = K, D = BETHANY.door; g.save(); g.beginPath(); g.rect(D - 30, 104, 60, 127); g.clip(); glow(D, 170, 90, 0.35); [['scribe2', D + 20], ['pharisee', D - 14]].forEach(([w, x], n) => person(w, x, 236 + n * 4, { k: 1.02, breath: br(now, n), lean: 0.06, h1: m === 1 && n === 1 ? [36, -76] : [13, -56], h2: [9, -50] })); g.restore(); }
        const seat = (w, x, f, o) => person(w, x, 246, { ...cross, face: f, breath: br(now, x), ...o }), cupUp = m === 2 ? 1 - ramp(s, 0.6, 2) : m === 3 ? ramp(s, 1.2, 3) : 1, nib = Math.max(0, swing(now, 1.5));
        seat('peter', 70, 1, { nod: m === 0 && p.hand < 0.5 ? 0.4 : m === 1 ? 0 : 0.1, face: m === 1 ? -1 : 1 }); seat('taxman', 118, m === 1 ? -1 : 1, { h1: [24, -34 - 12 * nib] }); jesus(200, 250, now, { h: 86, to: [236, 214], grip: p.hand, lean: m === 1 ? -0.12 : 0 });
        seat('taxman2', 254, -1, { h1: p.hand > 0.5 ? [20, -34] : [22, -40] }); seat('levi', 300, -1, { h1: [lerp(28, 22, cupUp), lerp(-30, -58, cupUp)], nod: m === 2 ? 0.25 * (1 - cupUp) : 0, ...RIM }); seat('bleeder', 344, -1, {}); seat('john', 30, 1, {});
        A.table(196, 276, 330); box(28, 252, 336, 4, '#c4925f', 1); X.cup(lerp(270, 277, cupUp), lerp(253, 197, cupUp), 0.85); for (const x of [92, 150, 326]) X.cup(x, 253, 0.8); A.loaf(p.hand > 0.6 ? 238 : 206, p.hand > 0.6 ? 219 : 253, 1, p.hand > 0.6 ? 1 : 0); for (const x of [120, 176, 296]) A.loaf(x, 253, 0.8); for (const x of [66, 232, 350]) { oval(x, 250, 13, 3.4, '#b8743f'); oval(x, 249, 10, 2.4, '#8f9a55'); }
      });
    },
    /** 有人来问 */
    ask({ now, p, B }) {
      const v = S.cam(p, now); X.road(v, now, { city: 1 });
      lens(v, 1, () => { jesus(196, 256, now); person('peter', 126, 256, { breath: br(now), nod: B.p.m ? 0.2 : 0, h1: B.p.m ? [14, -80] : undefined }); person('levi', 86, 260, { breath: br(now, 1) }); person('john', 50, 256, { breath: br(now, 2) }); person('johnsman', 262, 256, { face: -1, h1: B.p.m ? undefined : [30, -72] }); person('pharisee', 304, 258, { face: -1, breath: br(now, 3) }); person('scribe2', 342, 256, { face: -1, breath: br(now, 4) }); });
    },
    /** 婚礼；后来空了一个位子 */
    wedding({ now, p, B, s }) {
      const v = S.cam(p, now), g0 = p.gone, m = B.p.m; X.town(v, now, { time: 'night', open: 1, lit: 1, crowd: 0 });
      lens(v, 1, () => {
        const pts = Array.from({ length: 15 }, (_, n) => [-60 + n * 36, 96 + Math.sin((n / 14) * Math.PI * 3) ** 2 * 16]); limb(pts, '#5a4030', 1.8); pts.forEach(([x, y], n) => { if (n % 2) oil(x, y + 12, 0.85, now + n, 1 - g0 * 0.55); else poly([[x - 5, y], [x + 5, y], [x, y + 13]], ['#c9503f', '#f0b451', '#4f8f8a'][n % 3]); });
        const joy = 1 - g0, cl2 = (n) => (joy > 0.5 ? { h1: [20, -84 - 9 * Math.max(0, swing(now, 5, n))], h2: [15, -84 - 9 * Math.max(0, swing(now, 5, n))] } : { nod: 0.38 });
        const gx = lerp(m ? 226 : 420, m ? 470 : 226, m ? ramp(s, 0.6, 5) : ramp(s, 0, 2.6)); person('bride', 196, 236, { face: gx > 196 ? 1 : -1, nod: 0.3 * g0 }); person('groom', gx, 238, { face: m ? 1 : -1, step: (m ? s > 0.6 && s < 5 : s < 2.6) ? now * 6 : null });
        A.table(212, 262, 190); X.cup(170, 239, 0.9); X.cup(250, 239, 0.9); A.loaf(206, 239, 1); A.loaf(136, 239, 0.9); A.loaf(286, 239, 0.9);
        [['woman2', 96, 258, 1], ['brother', 62, 262, 1], ['elder', 30, 258, 1], ['woman', 322, 258, -1], ['taxman2', 356, 262, -1], ['child', 130, 266, 1]].forEach(([w, x, y, f], n) => person(w, x, y, { face: f, k: w === 'child' ? 0.66 : 1, breath: br(now, n), ...cl2(n) }));
      }); X.dim(0.2 * g0, '14,14,48');
    },
    /** 旧衣服上的新布 */
    patch({ now, p }) {
      const v = S.cam(p, now), t = p.tear; X.bethany(v, now, { open: 0.6 });
      lens(v, 1, () => { A.table(200, 262, 250); poly([[96, 238], [112, 176], [148, 160], [178, 158], [200, 166], [222, 158], [252, 160], [288, 176], [304, 238], [262, 236], [256, 206], [252, 240], [148, 240], [144, 206], [138, 236]], '#8f8a78'); poly([[200, 166], [222, 158], [252, 160], [288, 176], [304, 238], [262, 236], [256, 206], [252, 240], [204, 240]], '#7f7a68'); for (let n = 0; n < 9; n++) limb([[156 + n * 11, 172 + (n % 3) * 5], [158 + n * 11, 236]], 'rgba(60,56,48,.16)', 1.6);
        const k = lerp(1, 0.66, t); if (t > 0.04) { const e = 7 + 17 * t; poly(Array.from({ length: 22 }, (_, n) => { const a = n * 0.2856, k = (n % 2 ? 0.62 : 1) * (0.86 + RN[n + 4] * 0.4); return [203 + Math.cos(a) * (28 + e) * k, 206 + Math.sin(a) * (20 + e * 0.62) * k]; }), '#3a2c28'); for (let n = 0; n < 10; n++) { const a = n * 0.628; limb([[203 + Math.cos(a) * (24 + e * 0.6), 206 + Math.sin(a) * (17 + e * 0.5)], [203 + Math.cos(a) * 18, 206 + Math.sin(a) * 13]], '#a8a18c', 1.3); } }
        put(203, 206, k, () => { poly([[-24, -17], [22, -19], [25, 16], [-22, 18]], '#d9564a'); limb([[-24, -17], [22, -19], [25, 16], [-22, 18], [-24, -17]], '#f4dca0', 1.6); for (let n = 0; n < 5; n++) { limb([[-20 + n * 10, -23], [-19 + n * 10, -13]], '#f4ecd9', 1.6); limb([[-18 + n * 10, 12], [-17 + n * 10, 22]], '#f4ecd9', 1.6); } }, 0.12 * t); });
    },
    /** 皮袋：左边新的，右边旧的裂开 */
    skins({ now, p, s }) {
      const v = S.cam(p, now), b = ramp(s, 3, 3.8) * p.burst; X.bethany(v, now, { open: 0.3, time: 'dusk', lit: 1 });
      const skin = (x, y, k, c, d, full) => put(x, y, k, () => { const w = 34 * full; g3([[-10, -84], [-14, -72], [-w, -50], [-w * 1.12, -20], [-w * 0.7, 0], [w * 0.7, 0], [w * 1.12, -20], [w, -50], [14, -72], [10, -84]], c); g3([[4, -72], [w * 0.5, -48], [w * 0.6, -18], [w * 0.36, 0], [w * 0.7, 0], [w * 1.12, -20], [w, -50], [14, -72]], d); limb([[-10, -80], [10, -80]], '#e8cf9a', 4); limb([[-9, -84], [-13, -94]], c, 7); limb([[9, -84], [13, -94]], c, 7); });
      lens(v, 1, () => {
        const puff = 1 + 0.03 * swing(now, 5); skin(130, 256, 1.1, '#c98a4a', '#a86c34', puff); if (b < 0.5) { skin(270, 256, 1.1, '#8a7460', '#6d5a4a', 0.95 + 0.16 * ramp(s, 0, 3) + 0.03 * swing(now, 11)); for (let n = 0; n < 5; n++) limb([[246 + n * 11, 190 + (n % 2) * 14], [250 + n * 11, 204 + (n % 2) * 14], [246 + n * 11, 214 + (n % 2) * 14]], '#4f4036', 1.4 + ramp(s, 1, 3) * 1.6); }
        else { const q = ramp(s, 3.4, 6.4); oval(272, 262, 40 + 74 * q, 5 + 7 * q, '#6d2234'); oval(262, 260, 26 + 52 * q, 2 + 4 * q, '#8f3448'); g3([[236, 256], [230, 238], [250, 222], [258, 200], [268, 226], [276, 206], [290, 228], [312, 240], [306, 256]], '#8a7460'); g3([[276, 206], [290, 228], [312, 240], [306, 256], [280, 256]], '#6d5a4a'); limb([[256, 200], [262, 190]], '#8a7460', 6); for (let n = 0; n < 12; n++) { const u = cl((s - 3.2) * 0.9 - n * 0.02), a = -2.6 + n * 0.19; if (u > 0 && u < 1) oval(270 + Math.cos(a) * 90 * u, 214 + Math.sin(a) * 74 * u + 120 * u * u, 4 * (1 - u) + 1, 5 * (1 - u) + 1, '#8f3448'); } }
        for (let n = 0; n < 6; n++) { const u = ((now * 0.5 + n / 6) % 1 + 1) % 1; oval(130 + Math.sin(n * 2 + now) * 7, 162 - u * 26, 2 + (n % 2), 2 + (n % 2), `rgba(240,200,210,${0.8 * (1 - u)})`); }
      });
    },
    /** 麦田 */
    field({ now, p, B, s }) {
      const v = S.cam(p, now), m = B.p.m, x = lerp(-130, 0, p.u); X.road(v, now, { wheat: 1 });
      lens(v, 1, () => {
        const w = m === 0 && p.u < 0.98; jesus(238 + x, 254, now, { lean: w ? 0.15 : 0 });
        [['peter', 172], ['levi', 128], ['andrew', 88], ['john', 48]].forEach(([wh, x0], n) => { const q = 0.5 + 0.5 * swing(now, 1.7, n * 1.6), eat = m === 2 && n === 0; person(wh, x0 + x, 256 + (n % 2) * 3, { step: w ? now * 5 + n : null, breath: br(now, n), nod: eat ? (s < 3 ? 0.4 : 0.05) : 0.12, h1: eat ? (s < 3 ? [28, -60] : [lerp(28, 13, ramp(s, 3, 4.4)), lerp(-60, -86, ramp(s, 3, 4.4))]) : m === 0 ? [lerp(34, 13, q), lerp(-42, -84, q)] : [18, -58], h2: eat ? [22, -54] : undefined }); if (eat && s < 3.4) for (let k = 0; k < 4; k++) oval(x0 + 26 + k * 3, 193.5 - (k % 2) * 2, 2, 1.5, '#f0cf74'); });
        [['pharisee', 344], ['scribe', 380], ['scribe2', 414]].forEach(([wh, x0], n) => person(wh, x0, 254 + (n % 2) * 3, { face: -1, breath: br(now, n), h1: m === 1 && n === 0 ? [36, -70] : [13, -56], h2: [9, -50], lean: m === 2 ? 0.08 : 0 }));
        X.wheatFront(now, 306);
      });
    },
    /** 从前：大卫走进殿里，拿了献给上帝的饼 */
    david({ now, p, B, s }) {
      const v = S.cam(p, now), m = B.p.m; wash(['#4a3a52', '#6e5464', '#8f6f6a']);
      lens(v, 0.8, () => { for (let n = -12; n < 18; n++) { poly([[n * 60, -60], [n * 60 + 30, -60], [n * 60 + 34 + Math.sin(now + n) * 1.5, 226], [n * 60 - 2, 226]], n % 2 ? '#5b4a86' : '#7a3f56'); } box(-1500, 50, 3400, 8, '#d9a03f'); });
      lens(v, 1, () => {
        box(-1600, 228, 3600, 900, '#a8835c'); limb([[-1600, 229], [1900, 229]], '#c9a070', 2.4); poly([[-30, 60], [-120, 60], [-120, 236], [-30, 236]], '#f3e0b0'); box(-122, 170, 92, 66, '#d8b482'); poly([[-26, 56], [-44, 56], [-36, 150], [-50, 238], [-26, 238]], '#8f4a56'); poly([[-124, 56], [-106, 56], [-114, 150], [-100, 238], [-124, 238]], '#8f4a56'); glow(-76, 150, 130, 0.5, '255,236,186');
        X.lampstand(352, 238, 96, now); box(222, 200, 104, 7, '#d9a03f', 1); for (const u of [228, 314]) box(u, 207, 7, 32, '#b07f2c'); const left = m ? 4 : 8; for (let n = 0; n < left; n++) A.loaf(238 + (n % 4) * 24, 200 - Math.floor(n / 4) * 9, 0.9); person('priest', 350, 240, { face: -1, breath: br(now), h1: [28, -62] });
        if (!m) { go('david', -76, 190, p.u, 242, now, p.u > 0.97 ? { h1: [38, -46], h2: [30, -44] } : {}); [['follower', -100], ['bearer1', -136], ['bearer3', -72]].forEach(([w, x], n) => person(w, x, 248 + n, { nod: 0.2, breath: br(now, n) })); }
        else { const u = ramp(s, 0, 3.2), x = lerp(190, 20, u); go('david', 190, 20, u, 242, now, { h1: [u > 0.98 ? 34 : 18, -56], h2: [14, -52] }); A.loaf(x - (u > 0.98 ? 34 : 18), 189, 0.95); A.loaf(x - 14, 193, 0.8); [['follower', -32], ['bearer1', -96], ['bearer3', -64]].forEach(([w, q], n) => { person(w, q, 246 + n * 3, { breath: br(now, n), h1: u > 0.9 ? (n ? [12, -82] : [26, -56]) : undefined }); if (u > 0.9 && n) A.loaf(q + 14, 246 + n * 3 - 80, 0.5); }); }
      });
    },
  };
  function g3(q, c) { poly(q, c); limb([...q, q[0]], c, 5); }
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
