// 《民数记》第 25 章，「讲成故事」的写法：只差一条河了，百姓去吃了一顿饭，跪在别人的神面前；瘟疫，门口的哭声，和一根长矛。
// 不画杀人：只画帐篷的门帘、放在地上的长矛、暗下去的灯。上帝只有从上面落下来的光。会幕的院子用 shiloh-stage.js，小帐篷的营地用 sinai-stage.js。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { SHILOH_FOLK } from './shiloh-stage.js';
import { wildStage } from './numbers-stage.js';
import { sinaiStage } from './sinai-stage.js';
import { RN, chain } from './people.js';

const dress = (who, cloth, shade, sash, more = {}) => ({ ...FOLK[who], cloth, top: cloth, shade, sash, ...more });
const MORE = {
  ...SHILOH_FOLK,
  phin: { ...FOLK.eleazar, hair: '#1d1518', beard: undefined, sash: '#a8543a', skin: '#b07850' },
  moab1: dress('woman', '#c9503f', '#9c3a2e', '#f4cf7d', { wrap: '#f0b060', band: '#c9503f' }), moab2: dress('woman', '#7a4a9a', '#5c3676', '#f4cf7d', { wrap: '#e3b0d0', band: '#7a4a9a' }),
  zimri: dress('man', '#3f6f7f', '#2c5361', '#f0b451', { wrap: '#e9d8a8', band: '#3f6f7f', edge: '#f4cf7d' }), cozbi: dress('woman', '#d08a2f', '#a56a1f', '#7a2f5a', { wrap: '#f4dca0', band: '#7a2f5a', edge: '#f4cf7d' }),
  zur: dress('elder', '#7a4f7f', '#5c3a60', '#d9b060', { wrap: '#e6d8b4', band: '#7a4f7f' }), young: dress('man', '#8f9a5a', '#6e7842', '#e0c890', { beard: undefined }), young2: dress('servant', '#b8733a', '#93592a', '#e9dcc0'),
};
const WEEP = { cx: 200, cy: 150, z: 0.9, walk: 0, rise: 0 };
const START = {
  grove: { cx: 200, cy: 140, z: 0.8 }, end: { cx: 200, cy: 140, z: 0.9 }, edge: { cx: 200, cy: 150, z: 1 }, feast: { cx: 200, cy: 150, z: 1, bow: 0 },
  lamps: { cx: 200, cy: 150, z: 1, out: 0 }, lamps2: { cx: 200, cy: 150, z: 1.5, out: 1 }, moses: { cx: 200, cy: 150, z: 1.1, light: 0 }, judges: { cx: 200, cy: 150, z: 1, say: 0, low: 0 },
  weep: WEEP, pass: WEEP, rise: { ...WEEP, walk: 1 }, inner: { cx: 200, cy: 160, z: 1.1 }, out: { cx: 200, cy: 160, z: 1.4 }, shoes: { cx: 200, cy: 170, z: 1.2 },
  voice: { cx: 200, cy: 150, z: 0.9, light: 0 }, line: { cx: 200, cy: 150, z: 1, sons: 0 }, hands: { cx: 200, cy: 160, z: 1.6, sons: 0 }, simeon: { cx: 200, cy: 150, z: 1 }, midian: { cx: 200, cy: 150, z: 1 }, ash: { cx: 200, cy: 160, z: 1.1 }, recall: { cx: 200, cy: 150, z: 1.2, light: 0 },
};
export const BEATS = chain(START, [
  ['什亭有一大片皂荚树', 'grove', 8, { cx: 200, cy: 142, z: 1 }],
  ['走了四十年，只剩这一条河', 'grove', 7, { cx: 268, cy: 178, z: 1.75 }],
  ['山坡那边传来鼓声', 'edge', 7, { cx: 250, cy: 150, z: 0.95 }],
  ['朝他们招手', 'edge', 7, { cx: 262, cy: 176, z: 1.7 }],
  ['有人去了。先是几个', 'edge', 7, { cx: 170, cy: 168, z: 1.2 }],
  ['主人跪下去，客人也跟着', 'feast', 8, { cx: 190, cy: 168, z: 1.15, bow: 1 }],
  ['那个神叫巴力毗珥', 'feast', 6, { cx: 312, cy: 146, z: 1.7 }],
  ['起先只是一顿饭', 'feast', 7, { cx: 140, cy: 216, z: 2.2 }],
  ['营里开始有人病倒', 'lamps', 8, { cx: 200, cy: 158, z: 1.1, out: 0.75 }],
  ['摩西已经很老了', 'moses', 7, { cx: 178, cy: 164, z: 1.6 }],
  ['上帝对他说的话很重', 'moses', 8, { cx: 170, cy: 130, z: 0.95, light: 1 }],
  ['摩西把审判官叫来', 'judges', 6, { cx: 210, cy: 160, z: 1.15 }],
  ['你们各人要把自己手下', 'judges', 6, { cx: 130, cy: 160, z: 1.9, say: 1 }],
  ['审判官们都听见了', 'judges', 6, { cx: 280, cy: 168, z: 1.75, say: 0, low: 1 }],
  ['会幕门口跪满了人', 'weep', 7, { cx: 200, cy: 158, z: 1.05 }],
  ['就在这时候，有一个以色列人', 'pass', 7, { cx: 90, cy: 172, z: 1.45, walk: 0.4 }],
  ['他没有绕路', 'pass', 7, { cx: 210, cy: 164, z: 1.15, walk: 1 }],
  ['有一个人「从会众当中起来」', 'rise', 7, { cx: 158, cy: 176, z: 1.9, rise: 1 }],
  ['他「手里拿了一根长矛」', 'inner', 7, { cx: 206, cy: 172, z: 1.3 }],
  ['那两个人死在里面', 'out', 7, { cx: 200, cy: 190, z: 1.7 }],
  ['「瘟疫就在以色列人当中', 'lamps2', 7, { cx: 200, cy: 150, z: 0.95, out: 0.35 }],
  ['死去的人数了出来', 'shoes', 7, { cx: 196, cy: 204, z: 2 }],
  ['上帝又对摩西说话了', 'voice', 7, { cx: 200, cy: 146, z: 1.05, light: 1 }],
  ['「我把我平安的约赐给他', 'line', 7, { cx: 190, cy: 150, z: 1.2 }],
  ['这约也给他以后的子孙', 'line', 7, { cx: 226, cy: 172, z: 1.55, sons: 1 }],
  ['他的手里，现在什么也没有', 'hands', 6, { cx: 196, cy: 192, z: 2.8 }],
  ['那个死了的以色列人叫心利', 'simeon', 7, { cx: 206, cy: 170, z: 1.4 }],
  ['那个女人叫哥斯比', 'midian', 7, { cx: 220, cy: 160, z: 1.3 }],
  ['上帝吩咐摩西，要与米甸人', 'recall', 7, { cx: 190, cy: 140, z: 1.05, light: 0.8 }],
  ['那顿饭，原来是一个圈套', 'ash', 7, { cx: 190, cy: 190, z: 1.8 }],
  ['皂荚树底下空出了', 'end', 7, { cx: 262, cy: 226, z: 2.1 }],
  ['河还在西边', 'end', 9, { cx: 216, cy: 142, z: 1 }],
]);

const sets = (K) => {
  const S = bibleStage(K, MORE), H = wildStage(S), Z = sinaiStage(S), { poly, limb, box, oval, glow, fade, put, lens, person, cam, flat, sky, above, staff, tent } = S;
  const ov = (x) => ((x % 1) + 1) % 1, br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5;
  const shadow = (x, y, w = 20) => oval(x, y + 2, w, 3.6, 'rgba(60,34,30,.22)');
  /** 皂荚树：细树干分叉，树冠平平的像一把伞 */
  const acacia = (x, y, k, now, c = '#6f8a4a', d = '#56703a') => put(x, y, k, () => { const w = Math.sin(now * 0.7 + x) * 1.6; limb([[0, 0], [-3, -40], [-30, -78]], '#5d4334', 6); limb([[-3, -38], [4, -64], [30, -84]], '#5d4334', 5); limb([[0, -52], [-6, -84]], '#5d4334', 3.4); for (const [u, v, r, q] of [[-42, -82, 34, d], [38, -86, 38, d], [0, -92, 42, c], [-26, -92, 30, c], [28, -95, 30, c]]) oval(u + w, v, r, 11, q); });
  /** 远处的河：往西看，河横在那里，过去是对岸的山 */
  const west = (v, now, kind, tone) => { const n = kind === 'night'; sky(kind, v, now, { sun: n ? [310, 16, 12] : kind === 'dusk' ? [236, 118, 20] : [70, 26, 15], hills: tone.hills, y: 186 }); lens(v, 0.5, () => { flat(176, tone.far); poly([[-1500, 187], [60, 184], [200, 188], [340, 184], [1900, 187], [1900, 199], [340, 197], [200, 201], [60, 196], [-1500, 199]], tone.river); for (let q = 0; q < 22; q++) box(-420 + ((q * 61 + now * 5) % 1300), 189 + (q % 3) * 3, 16, 1.4, 'rgba(255,250,230,.45)', 1); for (let q = 0; q < 34; q++) oval(-560 + q * 45 + RN[q] * 20, 185 + RN[q + 9] * 2, 14, 5, tone.reed); flat(200, tone.far); }); lens(v, 1, () => flat(216, tone.near)); };
  const DAY = { hills: ['#a9a49c', '#8f927c'], far: '#b9b27a', river: '#6fa6b8', reed: '#7f9455', near: '#cda772' }, DUSK = { hills: ['#7f5a80', '#6a4a70'], far: '#8f6a62', river: '#d99a7c', reed: '#6a5a58', near: '#a5735a' }, NIGHT = { hills: ['#2c3160', '#232650'], far: '#2f3358', river: '#5a6a9c', reed: '#262a4e', near: '#343559' };
  const mat = (x, y, w, c = '#a8543a') => { poly([[x - w, y], [x - w + 12, y - 12], [x + w - 12, y - 12], [x + w, y]], c); limb([[x - w + 4, y - 2], [x + w - 4, y - 2]], '#e9c27a', 1.6); };
  const spear = (x, y0, y1) => { limb([[x, y0], [x, y1]], '#7a4f30', 3); poly([[x - 4, y1], [x, y1 - 16], [x + 4, y1]], '#d6d9dc'); };
  /** 跪着：weep 捂着脸哭；deep 整个人伏到地上 */
  const kneel = (w, x, y, f, now, n, { weep = 0, deep = 0, k = 1 } = {}) => { shadow(x + f * 6, y, 26); person(w, x, y, { k, face: f, sit: 1, seat: 12, legs: 'cross', lean: lerp(0.18, 1.12, deep) + weep * 0.12 + (weep ? Math.sin(now * 2.1 + n) * 0.04 : 0), nod: lerp(0.06, 0.3, weep), h1: deep > 0.1 ? [lerp(24, 56, deep), lerp(-30, -5, deep)] : weep ? [24, -56] : null, h2: deep > 0.1 ? [lerp(20, 50, deep), lerp(-28, -4, deep)] : weep ? [22, -52] : null, breath: br(now, n) }); };
  const crowd = (v, now) => [['man2', 20, 256], ['woman', 62, 250], ['elder', 104, 258], ['brother', 148, 250], ['woman2', 330, 252], ['man', 374, 258], ['brother2', 416, 250], ['woman', -22, 250]].forEach(([w, x, y], n) => kneel(w, x, y, x < 240 ? 1 : -1, now, n, { weep: 1 }));
  /** 毗珥的石柱：一块立着的石头，挂着花圈，前面有火 */
  const pillar = (x, y, now, cold = 0) => { poly([[x - 24, y], [x - 20, y - 92], [x - 12, y - 116], [x + 8, y - 120], [x + 18, y - 98], [x + 24, y]], cold ? '#8c7a78' : '#7a5a58'); poly([[x + 4, y], [x + 6, y - 119], [x + 18, y - 98], [x + 24, y]], cold ? '#6f605f' : '#5a3f46'); limb([[x - 20, y - 78], [x, y - 68], [x + 20, y - 80]], '#7f9455', 6); for (let n = 0; n < 5; n++) oval(x - 17 + n * 8.6, y - 76 + (n === 2 ? 8 : n % 2 ? 6 : 0), 3.4, 3.4, '#d9566a'); box(x - 40, y - 8, 80, 12, cold ? '#6f605f' : '#5a3f46', 3); };
  const grove = (late) => ({ s, now, p }) => {
    const v = cam(p, now); west(v, now, late ? 'dawn' : 'day', DAY);
    lens(v, 1, () => {
      Z.camp(now, { x0: -900, x1: 1300, y: 246, rows: 3, k: 0.9, people: late ? 0.12 : 0.6 }); acacia(20, 256, 1.05, now); acacia(368, 262, 1.2, now, '#7a9450', '#5f7a40'); acacia(-190, 250, 1, now); acacia(560, 252, 1.1, now);
      if (!late) { shadow(206, 262); person('man', 206, 262, { k: 0.92, face: 1, h1: [27, -72], breath: br(now) }); shadow(172, 264); person('woman', 172, 264, { k: 0.88, face: 1, breath: br(now, 1) }); person('child', 238, 266, { k: 0.52, face: 1, h1: [14, -60], breath: br(now, 2) }); } else {
        for (const [x, y] of [[108, 262], [286, 264]]) { poly([[x - 40, y], [x - 28, y - 13], [x + 28, y - 13], [x + 40, y]], '#b3895a'); for (const [u, w] of [[-38, 0], [-27, -12], [28, -12], [39, 0]]) limb([[x + u, y + w + 1], [x + u + 2, y + w - 7]], '#6b4530', 2.6); limb([[x - 36, y - 5], [x - 22, y - 3], [x - 12, y - 6]], '#e6d3a8', 1.4); for (const u of [-5, 0, 5]) oval(x + u, y - 5, 3.4, 2.4, '#4a3f3c'); } // 空了的帐篷位
        shadow(196, 264); person('mosesold', 196, 264, { face: 1, nod: 0.06, h1: [16, -56], breath: br(now) }); staff(212, 264, 92, 1); person('eleazar', 158, 262, { face: 1, step: s < 2 ? now * 5 : null, breath: br(now, 1), a: 1 });
      }
    });
  };
  const all = {
    grove: grove(0), end: grove(1),
    /** 营地边上，傍晚：两个摩押女子招手 */
    edge({ s, now, p, B }) { const v = cam(p, now), go = B.at.startsWith('有人'); west(v, now, 'dusk', DUSK); lens(v, 0.9, () => { poly([[150, 236], [240, 212], [310, 176], [390, 152], [520, 142], [900, 170], [1900, 210], [1900, 236]], '#7f5548'); for (const [x, y] of [[372, 152], [430, 146], [486, 146]]) { S.blaze(x, y, 12, 15, now + x); for (const u of [-14, 14]) Z.tiny(x + u, y + 3, 0.7, Math.round(x + u) % 9, { arms: 1 }); } });
      lens(v, 1, () => { Z.camp(now, { x0: -900, x1: 80, y: 240, rows: 3, k: 1, lit: 0.6, people: 0.3 }); acacia(66, 252, 1.1, now, '#5f6a48', '#4a5439'); const w = Math.sin(now * 4) * 5; shadow(286, 254); shadow(322, 250); person('moab2', 322, 250, { face: go ? 1 : -1, step: go ? now * 4.4 : null, h1: go ? null : [24, -86 + w * 0.6], breath: br(now, 1) }); person('moab1', 286, 254, { face: -1, lean: -0.04, h1: [27, -84 + w], h2: [16, -48], breath: br(now) });
        const d = go ? s * 9 : 0; [['young', 164, 254], ['young2', 134, 250], ['brother2', 98, 256], ['man2', 62, 250]].slice(0, go ? 4 : 2).forEach(([q, x, y], n) => { shadow(x + d, y); person(q, x + d, y, { face: 1, step: go ? now * 4.6 + n * 1.4 : null, nod: go ? 0 : -0.04, h1: !go && n === 0 ? [14, -62] : null, breath: br(now, n) }); }); }); },
    /** 山坡上的宴席：先坐着吃，再一起伏下去 */
    feast({ s, now, p, B }) { const v = cam(p, now), first = B.at.startsWith('主人'); sky('dusk', v, now, { sun: null, hills: ['#5f4468', '#4d3759'] }); lens(v, 1, () => { flat(214, '#7a4c48'); flat(236, '#8a584c'); acacia(-30, 226, 1, now, '#4f5540', '#3d4434'); acacia(430, 230, 1.1, now, '#4f5540', '#3d4434'); pillar(322, 236, now); S.blaze(268, 244, 26, 34, now); glow(300, 170, 150, 0.35, '255,170,90'); mat(120, 262, 88); for (const [x, c] of [[76, '#c98f4a'], [118, '#a8553c'], [158, '#c98f4a']]) { oval(x, 252, 15, 4, '#e0c08a'); oval(x, 248, 10, 5, c); } S.jar(140, 256, 0.55); S.jar(192, 262, 0.6, '#a8643f');
      [['moab1', 212, 256], ['young', 160, 250], ['young2', 106, 250], ['moab2', 58, 252], ['man2', 14, 256]].forEach(([w, x, y], n) => { const q = first ? ramp(s, 2.6 + (w.startsWith('moab') ? 0 : 0.8) + n * 0.1, 4 + (w.startsWith('moab') ? 0 : 0.8)) : 1; if (q < 0.02) { const e = 0.5 + 0.5 * Math.sin(now * 1.6 + n); shadow(x + 6, y, 24); person(w, x, y, { face: 1, sit: 1, seat: 12, legs: 'cross', h1: [lerp(28, 17, e), lerp(-22, -50, e)], breath: br(now, n) }); } else kneel(w, x, y, 1, now, n, { deep: q }); }); }); },
    lamps({ now, p }) { const v = cam(p, now); west(v, now, 'night', NIGHT); lens(v, 1, () => { Z.camp(now, { x0: -900, x1: 1300, y: 226, rows: 2, k: 0.8, people: 0, lit: lerp(1, 0.12, p.out), c: '#4a4668', d: '#35325a' }); [[-60, 246, 0.9, 0.6], [70, 254, 1, 0.1], [204, 246, 0.9, 0.75], [322, 256, 1.05, 0.35], [470, 248, 0.9, 0.9]].forEach(([x, y, k, o]) => tent(x, y, k, cl((1 - p.out - o * 0.7 + 0.25) * 4), '#4a4066', '#352f55')); acacia(-140, 262, 1.2, now, '#2f3f4c', '#26323f');
      shadow(258, 268); kneel('woman', 256, 270, -1, now, 1, { weep: 1, k: 0.9 }); }); },
    /** 摩西一个人站在树底下，往西看 */
    moses({ now, p }) { const v = cam(p, now); west(v, now, 'dusk', DUSK); lens(v, 1, () => { acacia(56, 254, 1.4, now, '#5f6a48', '#4a5439'); tent(-60, 250, 1.1, 0.3); Z.camp(now, { x0: 300, x1: 1300, y: 238, rows: 2, k: 0.7, people: 0.1, lit: 0.4 }); if (p.light > 0.01) above(172, 252, p.light, now); shadow(172, 256); person('mosesold', 172, 256, { face: 1, lean: 0.06 + p.light * 0.05, nod: lerp(0.02, 0.36, p.light), h1: [17, -56], breath: br(now) }); staff(189, 258, 96, 1); }); },
    recall({ now, p }) { const v = cam(p, now); west(v, now, 'dawn', DAY); lens(v, 1, () => { acacia(300, 254, 1.3, now); tent(20, 250, 1.1, 0); if (p.light > 0.01) above(186, 252, p.light, now); shadow(186, 256); person('mosesold', 186, 256, { face: -1, nod: 0.1, h1: [17, -56], breath: br(now) }); staff(168, 258, 96, 1); }); },
    /** 审判官站成一排听 */
    judges({ now, p }) { const v = cam(p, now); west(v, now, 'day', DAY); lens(v, 1, () => { acacia(-10, 252, 1.3, now); tent(410, 248, 1.1, 0); Z.camp(now, { x0: 480, x1: 1300, y: 238, rows: 2, k: 0.8 }); shadow(116, 256); person('mosesold', 116, 256, { face: 1, lean: 0.05, h1: p.say > 0.02 ? [lerp(16, 33, p.say), lerp(-56, -66 + Math.sin(now * 2.4) * 2.4, p.say)] : [16, -56], h2: [10, -44], breath: br(now) }); staff(104, 258, 92, 1); [['elder', 218, 252], ['brother', 254, 258], ['man2', 292, 252], ['brother2', 330, 258]].forEach(([w, x, y], n) => { shadow(x, y); person(w, x, y, { face: -1, nod: lerp(0, 0.42, p.low), breath: br(now, n), h1: n === 1 ? [13, -52] : null }); }); }); },
    weep({ s, now, p, B }) { const v = cam(p, now); H.court(v, now, { kind: 'day', open: 0.4, lit: 0.2, fire: 8, chair: false }); lens(v, 1, () => {
      shadow(292, 238); person('mosesold', 292, 240, { face: -1, nod: B.set === 'weep' ? 0.4 : 0.04, breath: br(now) }); staff(278, 242, 92, 1); shadow(330, 236); person('eleazar', 330, 238, { face: -1, nod: 0.3, h1: [15, -58], breath: br(now, 1) }); crowd(v, now);
      if (B.set !== 'rise') kneel('phin', 190, 264, 1, now, 9, { weep: 1 });
      if (B.set === 'pass') { const x = lerp(-130, 262, p.walk), mv = Math.abs(p.walk - B.p.walk) > 0.006; shadow(x, 272); shadow(x - 34, 270); person('cozbi', x - 34, 270, { face: 1, step: mv ? now * 5 + 1 : null, h1: [20, -50], breath: br(now, 2) }); person('zimri', x, 272, { face: 1, step: mv ? now * 5 : null, nod: -0.08, h2: [-16, -48], breath: br(now) }); }
      if (B.set === 'rise') { const u = ramp(p.rise, 0.1, 0.9), x = 190, y = 264; shadow(x, y); person('phin', x, y, { face: 1, sit: 1 - u, seat: 12, lean: lerp(0.3, 0.02, u), nod: lerp(0.3, -0.02, u), breath: br(now) }); } }); },
    /** 内帐的门帘；他拿着长矛走进去 */
    inner({ s, now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [60, 100, 18], hills: ['#8a6078', '#72506a'] }); lens(v, 1, () => { flat(220, '#a5735a'); Z.camp(now, { x0: -900, x1: 60, y: 236, rows: 2, k: 0.8, people: 0 }); Z.camp(now, { x0: 460, x1: 1300, y: 236, rows: 2, k: 0.8, people: 0 }); tent(270, 256, 1.9, 0.12, '#5a3f4a', '#432f3a'); const w = Math.sin(now * 5) * 3 * ramp(s, 5.2, 5.6) * (1 - ramp(s, 6, 9)); const x = lerp(60, 292, cl(s / 5.4)); if (s < 5.4) { shadow(x, 262); person('phin', x, 262, { face: 1, step: now * 5, h1: [18, -58], breath: br(now) }); spear(x + 18, 252, 158); } poly([[262, 256], [277, 184], [304, 181], [324 + w, 256]], `rgba(122,74,74,${ramp(s, 5.2, 5.7)})`); }); },
    out({ s, now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [60, 110, 18], hills: ['#7f5a78', '#684a68'] }); lens(v, 1, () => { flat(220, '#966654'); Z.camp(now, { x0: -900, x1: 60, y: 236, rows: 2, k: 0.8, people: 0 }); tent(270, 256, 1.9, 0, '#54394a', '#3e2b39'); poly([[262, 256], [277, 184], [304, 181], [324, 256]], '#6d4550'); limb([[172, 266], [262, 262]], '#7a4f30', 3); poly([[172, 262], [156, 267], [172, 270]], '#d6d9dc'); const x = lerp(236, 122, cl(s / 4.5)); shadow(x, 262); person('phin', x, 262, { face: -1, step: s < 4.5 ? now * 3.6 : null, nod: 0.34, breath: br(now) }); }); },
    /** 帐篷门口没有人来穿的几双鞋 */
    shoes({ now, p }) { const v = cam(p, now); sky('dawn', v, now, { sun: [320, 80, 17], hills: ['#a87f92', '#8a6478'] }); lens(v, 1, () => { flat(218, '#c9a274'); Z.camp(now, { x0: -900, x1: 1300, y: 232, rows: 3, k: 0.8, people: 0 }); tent(110, 250, 1.5, 0); tent(380, 252, 1.4, 0, '#6a4c44', '#503834'); [[176, 262, 1], [214, 260, 0.9], [252, 264, 1.05], [286, 260, 0.6]].forEach(([x, y, k]) => { for (const u of [-7, 7]) put(x + u * k, y, k, () => { poly([[-4, 8], [-5.4, -4], [-3, -10], [3, -10], [5.4, -4], [4, 8]], '#8a5a34'); oval(0, 8, 4.2, 3, '#8a5a34'); limb([[-5, -3], [0, -6], [5, -3]], '#4a2c1e', 2.6); limb([[-4, 6], [0, 3], [4, 6]], '#4a2c1e', 2.2); }, u * 0.02); }); }); },
    voice({ now, p }) { const v = cam(p, now); H.court(v, now, { kind: 'night', sun: [60, 20, 13], open: 0.5, lit: 0.7, fire: 8, chair: false }); lens(v, 1, () => { above(190, 246, p.light, now); shadow(166, 256); person('mosesold', 166, 256, { face: 1, nod: -0.1, h1: [16, -56], breath: br(now) }); staff(183, 258, 94, 1); }); },
    /** 以利亚撒、非尼哈，和以后的孩子们 */
    line({ s, now, p, B }) { const v = cam(p, now), hands = B.set === 'hands'; H.court(v, now, { kind: 'dawn', open: 1, lit: 0.4, fire: 10, chair: false, sun: [70, 90, 17] }); lens(v, 1, () => { if (!hands) above(192, 246, 0.75, now); shadow(150, 254); person('eleazar', 150, 254, { face: 1, breath: br(now, 1) }); shadow(192, 256); person('phin', 192, 256, { face: 1, nod: 0.22, h1: hands ? [22, -52] : null, h2: hands ? [17, -47] : null, breath: br(now) }); [[238, 0.74], [272, 0.62], [302, 0.5]].forEach(([x, k], n) => { const u = ramp(p.sons, n * 0.25, 0.4 + n * 0.25); if (u < 0.02) return; const X = x + (1 - u) * 120; shadow(X, 256, 15); person(n % 2 ? 'child' : 'samuelboy', X, 256, { k, face: -1, step: u < 0.98 ? now * 6 + n : null, breath: br(now, n) }); }); }); },
    /** 西缅的帐篷里空着的那个座位 */
    simeon({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: null, hills: null }); lens(v, 1, () => { box(-1600, -900, 3600, 1130, '#4a343c'); for (let n = -10; n < 16; n++) limb([[n * 56 + 200, -200], [n * 74 + 180, 226]], 'rgba(230,200,160,.09)', 3); for (const x of [40, 372]) limb([[x, 240], [x, -200]], '#7a5038', 6); box(-1600, 226, 3600, 700, '#6b4840'); mat(204, 258, 84, '#7a2f3a'); box(176, 224, 56, 22, '#3f6f7f', 6); limb([[178, 234], [230, 234]], '#f0b451', 2); glow(92, 150, 120, 0.4); limb([[92, 240], [92, 176]], '#7a5038', 4); S.oil(92, 176, 1, now); limb([[250, 246], [262, 150]], '#8a5a34', 3); put(254, 178, 1, () => { poly([[-10, -4], [10, -4], [15, 34], [-14, 34]], '#3f6f7f'); limb([[-13, 31], [14, 31]], '#f4cf7d', 2); }); kneel('elder', 118, 262, 1, now, 0); kneel('brother', 324, 260, -1, now, 1); kneel('woman', 362, 266, -1, now, 2, { weep: 1 }); }); },
    /** 东边米甸的帐篷，父亲在门口看着空空的路 */
    midian({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [330, 118, 19], hills: ['#8f5a70', '#7a4a60'] }); lens(v, 1, () => { flat(214, '#b87a58'); poly([[150, 400], [230, 256], [286, 222], [306, 214], [314, 214], [300, 226], [276, 262], [250, 400]], '#d9a076'); tent(64, 250, 1.35, 0.6, '#7a4a3a', '#5c362c'); S.camel(-60, 250, 0.9, now); S.palm(366, 226, 0.7, now); shadow(172, 256); person('zur', 172, 256, { face: 1, h1: [20, -88], breath: br(now) }); staff(158, 258, 90); }); },
    /** 天亮以后，山坡上冷了的宴席 */
    ash({ now, p }) { const v = cam(p, now); sky('dawn', v, now, { sun: null, hills: ['#a08a98', '#86707f'] }); lens(v, 1, () => { flat(214, '#a88a72'); flat(236, '#b59678'); pillar(322, 236, now, 1); oval(256, 250, 30, 7, '#5f5552'); for (const [u, r] of [[-12, 0.2], [2, -0.3], [12, 0.4]]) put(256 + u, 247, 1, () => box(-11, -2, 22, 4, '#3f3638', 2), r); for (let n = 0; n < 4; n++) { const u = ov(now * 0.16 + n / 4); oval(256 + Math.sin(now * 0.8 + n) * 6 + u * 12, 240 - u * 60, 4 + u * 8, 3 + u * 6, `rgba(120,112,116,${0.4 * (1 - u)})`); } mat(130, 262, 88, '#8c5444'); oval(92, 252, 15, 4, '#d3b98c'); limb([[84, 249], [101, 247]], '#efe2c8', 3); put(160, 256, 0.6, () => S.jar(0, 0, 1, '#a8643f'), 1.5); oval(188, 258, 16, 3, 'rgba(110,50,50,.4)'); limb([[30, 236], [58, 246]], '#8a5a34', 4); }); },
  };
  return { ...all, lamps2: all.lamps, pass: all.weep, rise: all.weep, hands: all.line };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
