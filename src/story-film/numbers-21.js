// 《民数记》第 21 章，「讲成故事」的写法：抱怨，火蛇，铜蛇挂在杆子上，看一眼就活；没有水的地方，全营对着一口井唱歌；两个王出来拦路。
// 上帝说话只用上面来的光。蛇咬、打仗都不画伤和死：只画空帐篷、灯、一排排小人影。镜头：p 里的 cx、cy、z。人物长相在 bible-stage.js 的 FOLK，这里只加吐掉吗哪的男人、西宏和使者。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FAMILY } from './numbers-stage.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';

const MORE = {
  grumbler: FAMILY.kidman,
  sihon: { ...FOLK.man, hair: '#17131a', beard: '#17131a', top: '#5a3f7a', cloth: '#5a3f7a', shade: '#432e5e', sash: '#f0b451', crown: 1, edge: '#f4cf7d' },
  envoy: { ...FOLK.man2, top: '#5f8fae', cloth: '#5f8fae', shade: '#456f8c', wrap: '#e6dcc0', band: '#456f8c' },
  singer: { ...FOLK.elder, top: '#8c4f4a', cloth: '#8c4f4a', shade: '#6b3936', sash: '#e0b060' },
};
const V = { cx: 200, cy: 150, z: 1 };
const START = {
  mourn: { ...V, z: 0.75 }, raid: { ...V, mx: -20, vow: 0, beam: 0 }, ash: { ...V, down: 0 },
  road: { ...V, z: 0.8, kid: 0 }, roadOn: { ...V, z: 1.3, kid: 1 }, grumble: { ...V, z: 1.3, up: 0, shout: 0, spit: 0 },
  sand: { cx: 200, cy: 190, z: 1.9, n: 1 }, night: { ...V, z: 0.9, lit: 0 }, bitten: { ...V, z: 1.3 },
  plead: { ...V, bow: 0, kneel: 0, beam: 0 }, pleadGod: { ...V, bow: 1, kneel: 1, beam: 0 },
  forge: { ...V, z: 1.2, form: 0 }, pole: { ...V, z: 0.8, up: 0 }, poleUp: { ...V, z: 0.9, up: 1 },
  sick: { ...V, z: 1.2, open: 0, lift: 0, burn: 1 },
  gorge: { ...V, z: 0.7 }, scroll: { ...V, z: 0.9 },
  dig: { ...V, z: 0.9, wet: 0, water: 0, sing: 0, scoop: 0, beam: 0, n: 0.4 }, digSing: { ...V, wet: 1, water: 1, sing: 1, scoop: 1, beam: 0, n: 1 },
  struck: { ...V, z: 1 }, pisgah: { ...V, z: 0.8 },
  sihon: { ...V, z: 1, rise: 0 }, highway: { ...V, z: 0.8 }, edom: { ...V, z: 1 }, clash: { ...V, z: 0.8, f: -0.4 }, town: { ...V, z: 0.8, hand: 0 },
  song: { ...V, z: 0.9 }, wall: { ...V, z: 0.9, look: 0 }, scout: { ...V, z: 1 },
  og: { ...V, z: 0.8, lit: 0, beam: 0 }, west: { ...V, z: 0.8 }, balak: { ...V, z: 0.8 },
};
export const BEATS = chain(START, [
  ['帐篷还扎在何珥山下', 'mourn', 7, { cx: 210, cy: 140, z: 0.95 }],
  ['营地边上响起了喊叫', 'raid', 6, { cx: 250, cy: 160, z: 1 }],
  ['只剩下翻倒的水罐', 'raid', 7, { cx: 196, cy: 178, z: 1.4, mx: 130 }],
  ['百姓站在脚印旁边', 'raid', 8, { cx: 170, cy: 160, z: 1.15, vow: 1, beam: 0.5 }],
  ['那地方从此叫何珥玛', 'ash', 7, { cx: 250, cy: 156, z: 1.1, down: 1 }],
  ['路却往南拐', 'road', 7, { cx: 200, cy: 160, z: 0.85 }],
  ['摩西走在最前面', 'road', 7, { cx: 300, cy: 178, z: 1.5 }],
  ['有个男人蹲在路边吃吗哪', 'grumble', 7, { cx: 200, cy: 186, z: 1.9, spit: 1 }],
  ['他站起来，喊得很大声', 'grumble', 6, { cx: 196, cy: 168, z: 1.45, up: 1, shout: 0.5 }],
  ['旁边的人都跟着喊', 'grumble', 7, { cx: 200, cy: 154, z: 0.95, shout: 1 }],
  ['摩西拄着杖听', 'grumble', 7, { cx: 300, cy: 164, z: 1.8, shout: 0.8 }],
  ['后来，沙子动了一下', 'sand', 6, { cx: 200, cy: 194, z: 2.2 }],
  ['就打发火蛇到百姓当中', 'sand', 7, { cx: 210, cy: 180, z: 1.4, n: 5 }],
  ['水袋旁边有，柴堆底下有', 'night', 7, { cx: 190, cy: 160, z: 1.05, lit: 1 }],
  ['吐掉吗哪的那个男人坐在地上', 'bitten', 7, { cx: 190, cy: 184, z: 1.8 }],
  ['百姓来找摩西', 'plead', 7, { cx: 190, cy: 160, z: 1.05, bow: 0.6 }],
  ['摩西看着他们', 'plead', 6, { cx: 280, cy: 156, z: 1.8, bow: 1 }],
  ['他把杖放在地上', 'plead', 6, { cx: 260, cy: 170, z: 1.35, kneel: 1 }],
  ['耶和华没有提赶走蛇的事', 'pleadGod', 8, { cx: 270, cy: 146, z: 1.1, beam: 1 }],
  ['摩西去生了火', 'forge', 8, { cx: 200, cy: 180, z: 1.75, form: 1 }],
  ['杆子立起来了', 'pole', 7, { cx: 200, cy: 130, z: 0.95, up: 1 }],
  ['一个帐篷一个帐篷传过去', 'poleUp', 6, { cx: 226, cy: 76, z: 1.9 }],
  ['他把脸转向里面', 'sick', 7, { cx: 180, cy: 178, z: 1.6 }],
  ['有人把门帘整个掀开', 'sick', 7, { cx: 200, cy: 150, z: 1.05, open: 1, lift: 1 }],
  ['他望了一眼。', 'sick', 6, { cx: 234, cy: 164, z: 1.3 }],
  ['腿上的火退下去了', 'sick', 7, { cx: 150, cy: 188, z: 1.9, burn: 0 }],
  ['他们又上路了', 'roadOn', 6, { cx: 200, cy: 160, z: 0.9 }],
  ['那个男人也走在队伍里', 'roadOn', 6, { cx: 166, cy: 150, z: 1.4 }],
  ['一道很深的河谷横在前面', 'gorge', 8, { cx: 200, cy: 164, z: 0.95 }],
  ['摩西等着听那句老话', 'dig', 6, { cx: 270, cy: 158, z: 1.25 }],
  ['他没有听见。他听见的是', 'dig', 7, { cx: 230, cy: 150, z: 1, beam: 1 }],
  ['首领们走到一片干沙上', 'dig', 7, { cx: 180, cy: 180, z: 1.4, beam: 0, wet: 0.5, n: 0.7 }],
  ['沙的颜色变深了', 'dig', 6, { cx: 186, cy: 206, z: 2.1, wet: 1, water: 0.12 }],
  ['后来全营都在唱', 'digSing', 7, { cx: 200, cy: 160, z: 0.95 }],
  ['水涌上来了', 'digSing', 7, { cx: 150, cy: 188, z: 1.9 }],
  ['拿杖打了石头两下', 'struck', 7, { cx: 210, cy: 160, z: 1.3 }],
  ['今天他们为水唱歌', 'digSing', 6, { cx: 290, cy: 164, z: 1.5 }],
  ['那地方就叫比珥', 'pisgah', 7, { cx: 200, cy: 150, z: 0.95 }],
  ['以色列派使者去说', 'sihon', 6, { cx: 200, cy: 160, z: 1.15 }],
  ['我们不拐进田地和葡萄园', 'highway', 8, { cx: 200, cy: 160, z: 1.05 }],
  ['西宏和以东王一样', 'sihon', 7, { cx: 280, cy: 150, z: 1.6, rise: 1 }],
  ['两边在雅杂打了一仗', 'clash', 7, { cx: 210, cy: 170, z: 1.05, f: 1 }],
  ['在里面住下来', 'town', 8, { cx: 262, cy: 184, z: 1.75, hand: 1 }],
  ['城里传着一首歌', 'wall', 7, { cx: 130, cy: 176, z: 1.7 }],
  ['西宏打败了摩押从前的王', 'song', 7, { cx: 230, cy: 150, z: 1 }],
  ['唱这首歌的城也换了主人', 'wall', 7, { cx: 246, cy: 100, z: 1.4, look: 1 }],
  ['他又派人去侦察雅谢', 'scout', 6, { cx: 210, cy: 156, z: 1.2 }],
  ['对面的山坡上全是火把', 'og', 7, { cx: 200, cy: 150, z: 0.95, lit: 1 }],
  ['不要怕他，因为我已经把他', 'og', 7, { cx: 130, cy: 156, z: 1.4, beam: 1 }],
  ['摩西一个人往西看', 'west', 8, { cx: 210, cy: 156, z: 1.05 }],
  ['在南边的山上', 'balak', 8, { cx: 220, cy: 150, z: 1.2 }],
]);

const mix = (a, b, t) => { const h = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), q = h(b); return `#${h(a).map((v, i) => Math.round(lerp(v, q[i], cl(t))).toString(16).padStart(2, '0')).join('')}`; };
const fr = (x) => ((x % 1) + 1) % 1;
const ROBE = [['#c9b48a', '#a6916a', '#e6d8b4'], ['#8a9a8f', '#6a7a70', '#d8d2c0'], ['#a86a7a', '#86505f', '#dcb0ba'], ['#5a8a94', '#437079', '#b4d0d4'], ['#b98a4a', '#936b34', '#ecd6a8'], ['#7a8f5a', '#5d7042', '#d3dcb8'], ['#7f7a9f', '#625d80', '#d0cce0']];
const FACE = ['#a26a44', '#94603d', '#ad7449', '#8f5a3a', '#b07850'];

const sets = (K) => {
  const S = bibleStage(K, MORE), { poly, limb, box, oval, glow, fade, put, lens, person, cam, flat, ridge, sky, above, tent, rock, bush, donkey, jar, oil, soldier, blaze, staff, wash, house } = S, { g } = K;
  /** 人群里的一个：长袍加头巾。arm 举手，bend 弯腰，step 走路的相位 */
  const folk = (x, y, k, i, { face = 1, arm = 0, bend = 0, step = null } = {}) => put(x, y - (step === null ? 0 : Math.abs(Math.cos(step)) * 2 * k), k, () => { const [c, d, w] = ROBE[i % 7], q = FACE[i % 5], s = step === null ? 0 : Math.sin(step) * 8; limb([[-3 - s, -14], [-4 - s, -1], [1 - s, -1]], q, 5); limb([[3 + s, -14], [3 + s, -1], [8 + s, -1]], q, 5); put(0, 0, 1, () => { poly([[-11 - Math.abs(s) * 0.5, -5], [-9, -46], [-11, -76], [-5, -82], [6, -82], [11, -76], [9, -46], [12 + Math.abs(s) * 0.5, -5]], c); poly([[-11 - Math.abs(s) * 0.5, -5], [-9, -46], [-11, -76], [-5, -82], [-2, -46], [-3, -5]], d); limb([[-9, -46], [9, -46]], '#5a4636', 3.4); oval(-2.4, -95, 11, 12.4, w); poly([[-13, -94], [-4, -88], [-6, -72], [-14, -74]], w); oval(2.4, -94, 8.4, 9.6, q); poly([[-9, -97], [-4, -105], [5, -106], [11, -100], [3, -100.6], [-3, -96]], w); if (arm > 0) { const a = [lerp(9, 24, arm), lerp(-42, -108, arm)]; limb([[6, -74], [lerp(12, 22, arm), lerp(-58, -84, arm)], a], c, 7); oval(a[0], a[1], 4, 4, q); } else limb([[5, -74], [9, -58], [8, -42]], d, 6); }, bend); }, 0, face);
  const grit = (y, c = 'rgba(90,60,40,.2)') => { for (let n = 0; n < 44; n++) { const x = -420 + RN[n] * 1240, t = y + 6 + RN[n + 50] * 80; limb([[x, t], [x + 10 + RN[n + 90] * 12, t]], c, 1.8); } };
  const tents = (y, lit = 0, n0 = 9) => { for (let n = 0; n < n0; n++) tent(-420 + n * 150 + RN[n] * 40, y - 12, 0.42, lit, n % 2 ? '#6b5148' : '#5a4650', '#4a3a40'); for (let n = 0; n < 6; n++) tent(-380 + n * 236 + RN[n + 9] * 30, y + 2, 0.7, lit, n % 2 ? '#5a4448' : '#4f3e48', '#3d3038'); };
  /** 地上的蛇，头朝右，身子跟着扭 */
  const snake = (x, y, k, now, face = 1, c = '#c2502c', d = '#f0a04a') => put(x, y, k, () => { const q = []; for (let n = 0; n <= 14; n++) q.push([-42 + n * 5, Math.sin(n * 0.95 - now * 5) * 5 * (1 - n * 0.02)]); limb(q, '#6b2a1c', 6.4); limb(q, c, 4.6); for (let n = 2; n < 14; n += 3) oval(q[n][0], q[n][1], 1.7, 1.4, d); const h = q[14]; oval(h[0] + 3, h[1], 5.4, 3.8, c); limb([[h[0] + 8, h[1]], [h[0] + 13, h[1] - 1.4]], '#f0a04a', 1); }, 0, face);
  /** 杆子上的铜蛇：杆脚 (x, y)，高 h */
  const brazen = (x, y, h, now, shine = 1) => { glow(x, y - h * 0.8, h * 0.6, 0.62 * shine * (0.9 + 0.1 * Math.sin(now * 2)), '255,196,100'); const w = h * 0.075, at = (u) => [x + Math.cos(u * 13) * w * (1.15 - u * 0.2), y - h * (0.5 + u * 0.44)], seg = (front) => { let q = []; const out = () => { if (q.length > 1) { limb(q, '#8a4a1c', h * 0.052); limb(q, '#e8963c', h * 0.036); limb(q.slice(1, -1).map(([a, b]) => [a - h * 0.004, b - h * 0.008]), '#ffdc90', h * 0.009); } q = []; }; for (let n = 0; n <= 90; n++) { const u = n / 90; if ((Math.sin(u * 13) < 0) === front) q.push(at(u)); else out(); } out(); }; seg(false); limb([[x, y], [x, y - h]], '#6b452c', h * 0.034); limb([[x - 1, y], [x - 1, y - h]], '#9a6a42', h * 0.012); seg(true); const t = at(1); limb([t, [t[0] + h * 0.05, t[1] - h * 0.035]], '#8a4a1c', h * 0.052); limb([t, [t[0] + h * 0.05, t[1] - h * 0.035]], '#e8963c', h * 0.038); oval(t[0] + h * 0.072, t[1] - h * 0.04, h * 0.036, h * 0.025, '#f2a848', -0.3); };
  /** 摩西，手里拄着杖 */
  const moses = (x, y, now, o = {}) => { const f = o.face ?? 1, k = o.k ?? 1; if (!o.free) staff(x + f * 19 * k, y - 2, 88 * k); person('mosesold', x, y, { breath: Math.sin(now * 1.6) * 0.7, h1: o.free ? undefined : [19, -56], ...o }); };
  /** 一队走着的人，头在右边 x1 */
  const file = (x1, y, n, now, k = 0.9, gap = 34) => { for (let i = n - 1; i >= 0; i--) folk(x1 - i * gap, y + (i % 2) * 6, k * (0.9 + RN[i] * 0.14), i, { step: now * 4.6 + i * 1.7 }); };
  /** 躺着的人，头在左、脸朝上；up 头抬起多少 */
  const lying = (x, y, up) => put(x, y, 1, () => person('grumbler', 0, 0, { nod: up * 0.75, lean: up * 0.3, h1: [8, -40], h2: [7, -44] }), -Math.PI / 2);

  const mourn = ({ now, p }) => { const v = cam(p, now); sky('dusk', v, now, { sun: [60, 150, 14], hills: ['#7f4d6c', '#653c5a'] });
    lens(v, 0.5, () => { poly([[60, 260], [150, 130], [210, 84], [262, 40], [306, 26], [348, 60], [410, 92], [500, 190], [640, 260]], '#8c5260'); poly([[306, 26], [348, 60], [410, 92], [500, 190], [640, 260], [400, 260], [340, 150]], '#6b3f56'); });
    lens(v, 1, () => { flat(218, '#a06a50'); tents(224, 0.5); grit(228); for (const [x, i] of [[20, 2], [58, 3], [98, 0], [330, 5], [366, 1]]) folk(x, 246, 0.94, i, { face: x < 200 ? 1 : -1, bend: 0.12 + 0.03 * Math.sin(now * 1.4 + i) }); moses(236, 250, now, { nod: 0.3, face: 1 }); }); };

  const raid = ({ now, p }) => { const v = cam(p, now); sky('day', v, now, { sun: [80, 50, 13], hills: ['#b5907a', '#a07a62'] });
    lens(v, 0.7, () => { flat(212, '#d6ac74'); for (let n = 0; n < 16; n++) soldier(280 + n * 13 + RN[n] * 6 + now * 3, 214 + (n % 3) * 5, 1.5, n % 4 ? '#7a2f3a' : '#c9b48a', '#6b4030'); S.dust(214, now, 0.2); });
    lens(v, 1, () => { flat(224, '#d2a56c'); tent(-60, 230, 0.9, 0, '#5a4650'); tent(70, 228, 0.7, 0, '#6b5148'); grit(228); for (let n = 0; n < 12; n++) { oval(212 + n * 22, 262 - n * 2.4 + (n % 2) * 6, 5, 2.4, 'rgba(96,58,38,.5)', -0.1); } put(196, 262, 1, () => jar(0, 0, 0.9), 1.45); oval(170, 264, 20, 4, 'rgba(96,58,38,.35)');
      const mx = p.mx, go = p.vow < 0.02 && mx < 128; for (const [d, i] of [[-120, 1], [-88, 4], [-58, 3], [-30, 2]]) folk(mx + d, 246 + (i % 2) * 5, 0.94, i, { step: go ? now * 7 + i : null, arm: p.vow * (0.75 + 0.1 * Math.sin(now * 2 + i)) }); moses(mx + 8, 250, now, { step: go ? now * 7 : null, nod: lerp(0.3, -0.1, p.vow) }); above(100, 220, p.beam, now); }); };

  const ash = ({ now, p }) => { const v = cam(p, now); sky('storm', v, now, { hills: null }); lens(v, 0.12, () => glow(260, 170, 260, 0.6, '240,150,90'));
    lens(v, 0.45, () => { ridge(196, 20, '#5a4a50', 0.013, 2); for (let n = 0; n < 9; n++) box(214 + n * 13, 176 - RN[n] * 18, 11, 24 + RN[n] * 18, '#3c3038'); for (let c = 0; c < 3; c++) for (let n = 0; n < 9; n++) { const u = fr(n / 9 + now * 0.05); glow(230 + c * 42 + u * 70 + Math.sin(u * 6 + c) * 6, 168 - u * 190, 20 + u * 50, 0.8 * (1 - u) * Math.min(1, u * 6), '40,34,44'); } });
    lens(v, 1, () => { flat(222, '#8f6f5a'); grit(228); tent(30, 236, 0.9, 0, '#5a4650'); const d = p.down; if (d < 0.98) put(330, 238, 1, () => { g.scale(1, Math.max(0.12, 1 - d * 0.9)); tent(0, 0, 0.9, 0, '#6b5148'); }); else poly([[266, 240], [280, 228], [380, 230], [404, 240]], '#6b5148'); person('brother2', 262, 248, { lean: 0.2 + d * 0.6, nod: 0.2, h1: [30, lerp(-60, -24, d)], h2: [26, lerp(-58, -22, d)] }); person('man', 398, 248, { face: -1, lean: 0.2 + d * 0.6, nod: 0.2, h1: [30, lerp(-60, -24, d)], h2: [26, lerp(-58, -22, d)] }); moses(168, 250, now, { nod: 0.05, h2: [26, -66 + Math.sin(now * 2) * 2] }); for (let n = 0; n < 40; n++) { const u = fr(RN[n] + now * 0.05); oval(-60 + RN[n + 60] * 560 - u * 60, -20 + u * 300, 1.6, 1.2, 'rgba(220,212,206,.7)'); } }); };

  const roadSet = ({ now, p }) => { const v = cam(p, now), kd = p.kid; sky(kd ? 'dawn' : 'noon', v, now, { sun: kd ? [330, 150, 13] : [300, 20, 14], hills: kd ? ['#a87a8a', '#8f6274'] : ['#c0a084', '#ad8a6c'], y: 212 });
    lens(v, 1, () => { flat(220, kd ? '#c08f70' : '#ddb67c'); for (let n = 0; n < 30; n++) { const x = -500 + fr(RN[n] - now * 0.03) * 1400; limb([[x, 226 + RN[n + 50] * 70], [x + 16, 226 + RN[n + 50] * 70]], 'rgba(110,70,40,.22)', 2); if (n % 6 === 0) rock(x, 232 + RN[n + 7] * 4, 0.5 + RN[n] * 0.4); }
      for (let n = 0; n < 26; n++) { const q = 0.32; folk(-20 - n * 15, 226, q, n, { step: now * 5 + n }); }
      if (kd) { file(24, 250, 5, now); const s = now * 4.6; person('grumbler', 122, 252, { step: s, nod: -0.12 }); put(204, 212, 1, () => brazen(0, 0, 150, now, 0.6), 0.16); person('brother2', 188, 252, { step: s + 1, h1: [17, -46], h2: [22, -66] }); }
      else { file(150, 250, 6, now); donkey(214, 252, 0.95, now, { load: 1, go: 1 }); }
      const mk = now * 4.4; staff(337 + Math.sin(mk) * 5, 248, 88); person('mosesold', 316, 252, { step: mk, lean: 0.1, nod: 0.12, h1: [21 + Math.sin(mk) * 5, -56] }); }); };

  const grumble = ({ s, now, p }) => { const v = cam(p, now); sky('noon', v, now, { sun: [120, 16, 15], hills: ['#c0a084', '#ad8a6c'], y: 212 });
    lens(v, 1, () => { flat(220, '#ddb67c'); grit(224); rock(48, 230, 0.9); const sh = p.shout, bob = (i) => 0.08 * Math.sin(now * 6 + i * 2);
      for (const [x, i] of [[-30, 5], [4, 1], [40, 6], [78, 2], [112, 3]]) folk(x, 244 + (i % 2) * 5, 0.94, i, { arm: cl(sh * 1.5 - 0.6 + (sh > 0.5 ? bob(i) : 0)), bend: 0.03 * Math.sin(now * 5 + i) * sh });
      const u = p.up; person('grumbler', 180, 250, { sit: u > 0.6 ? 0 : 1 - u, seat: 18, lean: lerp(0.35, 0.02, u) + 0.04 * Math.sin(now * 6) * sh, nod: lerp(0.4, -0.12, u), h1: u > 0.3 ? [lerp(24, 36, u), lerp(-34, -92, u) + Math.sin(now * 6) * 4 * sh] : [22, -44 + Math.sin(now * 3) * 3], h2: [14, -34] });
      if (u < 0.5) { put(214, 252, 1, () => { oval(0, -3, 13, 5, '#8a5f3c'); oval(0, -6, 11, 3.4, '#f7f0dc'); }); } else { put(214, 256, 1, () => oval(0, -3, 13, 5, '#8a5f3c'), 0.5); }
      for (let n = 0; n < 11; n++) { const t = p.spit > 0.6 ? cl((s - 2.4) * 1.6 - RN[n] * 0.4) : 0, on = u > 0.02 ? 1 : t; if (on > 0.02) oval(lerp(206, 226 + RN[n + 3] * 28, on), lerp(188, 258 + RN[n + 20] * 8, on * on), 2, 1.5, '#fbf5e6'); }
      moses(318, 250, now, { face: -1, nod: 0.26 }); }); };

  const sand = ({ now, p }) => { const v = cam(p, now); sky('dusk', v, now, { hills: ['#7a4a66', '#5f3a56'], y: 150 });
    lens(v, 1, () => { flat(150, '#b87f58'); for (let n = 0; n < 34; n++) { const x = -300 + RN[n] * 1000, y = 160 + RN[n + 40] * 130; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 24, y - 6, x + 50, y); g.strokeStyle = 'rgba(110,56,44,.28)'; g.lineWidth = 2; g.stroke(); } tent(70, 166, 0.8, 0.8, '#5a4450'); tent(330, 160, 0.6, 0.6, '#4f3e48'); put(268, 196, 1, () => { g.beginPath(); g.moveTo(-3, -16); g.quadraticCurveTo(-18, 0, -11, 10); g.quadraticCurveTo(0, 15, 12, 10); g.quadraticCurveTo(18, 0, 4, -16); g.closePath(); g.fillStyle = '#6f4630'; g.fill(); limb([[-4, -16], [5, -16]], '#e0b060', 3); });
      const P = [[186, 208, 1.1, 1], [120, 190, 0.75, -1], [250, 232, 1, -1], [320, 192, 0.7, 1], [90, 238, 1.05, 1]]; P.forEach(([x, y, k, f], n) => { const a = cl(p.n - n); if (a > 0.02) { const X = x + f * (((now * 5) % 40) - 10); oval(X - f * 30 * k, y + 5 * k, 40 * k, 4 * k, `rgba(110,56,44,${0.3 * a})`); fade(a, () => snake(X, y, k, now, f)); } }); }); };

  const night = ({ now, p }) => { const v = cam(p, now); sky('night', v, now, { sun: [320, 40, 11], hills: ['#2f3160', '#272850'] });
    lens(v, 1, () => { flat(214, '#3c3452'); for (let n = 0; n < 9; n++) { const on = ramp(p.lit, n * 0.09, n * 0.09 + 0.25); tent(-300 + n * 104 + RN[n] * 20, 222 + (n % 2) * 8, 0.62, on, n % 2 ? '#3d3350' : '#352c48', '#292240'); }
      for (const [x, i, f] of [[92, 2, 1], [140, 4, -1], [300, 3, -1], [344, 0, 1]]) { const j = p.lit * Math.abs(Math.sin(now * 5 + i)) * 7; folk(x, 252 - j, 0.94, i, { face: f, arm: 0.5 * p.lit, bend: 0.1 }); } for (const [x, y, f] of [[196, 250, 1], [240, 264, -1], [116, 268, 1], [320, 270, -1], [44, 262, 1], [396, 258, -1]]) snake(x + f * (((now * 6 + x) % 30) - 15), y, 0.7, now + x, f); limb([[214, 240], [242, 236]], '#5a3d33', 5); limb([[212, 236], [240, 241]], '#6b4a3c', 5); }); };

  const bitten = ({ now, p }) => { const v = cam(p, now); sky('dawn', v, now, { hills: ['#8f6280', '#775070'] });
    lens(v, 1, () => { flat(220, '#b98a6a'); for (const [x, k] of [[-120, 0.7], [20, 0.66], [130, 0.6], [330, 0.72], [470, 0.7]]) { tent(x, 226, k, 0, '#5a4650'); } grit(230); person('grumbler', 176, 252, { sit: 1, seat: 12, lean: 0.55, nod: 0.3, h1: [27, -9], h2: [25, -11], breath: Math.sin(now * 3) }); glow(202, 246, 30, 0.7 + 0.2 * Math.sin(now * 4), '255,80,40'); oval(200, 241, 1.7, 1.7, '#8c1f1c'); oval(204, 242, 1.7, 1.7, '#8c1f1c'); folk(262, 250, 0.94, 3, { face: -1, bend: 0.3 }); }); };

  const plead = ({ now, p }) => { const v = cam(p, now); sky('day', v, now, { sun: [60, 60, 13], hills: ['#b5907a', '#a07a62'] });
    lens(v, 1, () => { flat(220, '#d2a56c'); tents(226); grit(230); [[-20, 5], [16, 1], [52, 6], [88, 2], [122, 3], [156, 4]].forEach(([x, i]) => folk(x, 246 + (i % 2) * 5, 0.94, i, { bend: p.bow * 0.2 })); const k = p.kneel; if (k > 0.5) limb([[230, 262], [316, 258]], '#8a5a34', 3); above(284, 226, p.beam, now);
      if (k > 0.03) person('mosesold', 288, 252, { face: -1, sit: cl(k * 1.2), seat: 12, lean: 0.25, nod: 0.35 - p.beam * 0.5, h1: [26, -52], h2: [23, -50], breath: Math.sin(now * 1.6) * 0.7 }); else moses(288, 252, now, { face: -1, nod: 0.12 }); }); };

  const forge = ({ now, p }) => { const v = cam(p, now); sky('dusk', v, now, { hills: ['#6f4464', '#573654'] }); const f = p.form;
    lens(v, 1, () => { flat(220, '#7d4f48'); tents(224, 0.4); grit(230); glow(250, 226, 150, 0.7, '255,140,60'); poly([[232, 252], [238, 236], [286, 236], [294, 252]], '#6b5a52'); for (let n = 0; n < 9; n++) oval(242 + n * 5.4, 236 + (n % 2) * 2, 4, 3, n % 2 ? '#ff9a3c' : '#c2401c'); blaze(264, 236, 34, 24 + 3 * Math.sin(now * 3), now);
      poly([[166, 252], [170, 232], [218, 232], [224, 252]], '#8c7a6e'); poly([[170, 232], [218, 232], [213, 227], [175, 227]], '#a8968a'); const q = []; for (let n = 0; n <= 16; n++) q.push([170 + n * 3.2, 224 + Math.sin(n * 0.95) * 5 * f]); glow(196, 224, 40, 0.6, '255,190,90'); limb(q, '#b8561c', 6.6); limb(q, '#ffb04a', 4.4); limb(q, '#ffe6a8', 1.3); if (f > 0.5) oval(224, 224 + Math.sin(15.2) * 5, 5, 3.6, '#ffb04a');
      const h = Math.pow(Math.abs(Math.sin(now * 2.4)), 0.7), hx = 176 + lerp(8, 0, h), hy = lerp(212, 172, h); limb([[hx - 14, hy + 2], [hx + 12, hy - 1]], '#7a5030', 3.4); box(hx + 7, hy - 8, 10, 15, '#5a5560', 2); if (h < 0.25) for (let n = 0; n < 7; n++) oval(190 + (RN[n] - 0.5) * 50, 218 - RN[n + 9] * 26, 1.4, 1.4, '#ffe08a'); person('mosesold', 140, 252, { lean: 0.28, nod: 0.2, h1: [hx - 150, hy - 250], h2: [30, -32] }); }); };

  const pole = ({ now, p }) => { const v = cam(p, now); sky('day', v, now, { sun: [306, 34, 15], hills: ['#b5907a', '#a07a62'] }); const u = p.up;
    lens(v, 1, () => { flat(220, '#d2a56c'); tents(226); grit(230); [[56, 1], [88, 3], [120, 0], [300, 4], [334, 2], [366, 5]].forEach(([x, i]) => folk(x, 248 + (i % 2) * 4, 0.94, i, { face: x < 200 ? 1 : -1, bend: -0.1 * u, arm: i % 2 ? 0.55 * u : 0 })); put(208, 250, 1, () => brazen(0, 0, 210, now, u), lerp(1.1, 0, u)); poly([[190, 254], [198, 240], [220, 240], [228, 254]], '#8c7a6e'); person('mosesold', 168, 250, { nod: -0.25 * u, h1: [30, -70], h2: [30, -56] }); }); };

  const sick = ({ now, p }) => { const v = cam(p, now), o = p.open; wash([mix('#2c2230', '#5a4650', o), mix('#4a3840', '#8a6a5e', o)], -60, 260);
    lens(v, 1, () => { for (let n = 0; n < 9; n++) limb([[180, -90], [-320 + n * 120, 260]], 'rgba(30,20,30,.25)', 4); poly([[-1500, 1100], [-1500, 236], [1900, 236], [1900, 1100]], mix('#5a4240', '#8f6a54', o));
      // 门口：外面是亮的，杆子就在那里
      if (o > 0.02) { g.save(); g.beginPath(); g.moveTo(262, 238); g.lineTo(276, 62); g.lineTo(276 + 104 * o, 74); g.lineTo(276 + 122 * o, 238); g.closePath(); g.clip(); box(240, 40, 200, 160, '#a8d0d6'); box(240, 140, 200, 60, '#e8e4c4'); poly([[240, 196], [300, 186], [360, 192], [440, 182], [440, 250], [240, 250]], '#cfa26c'); tent(372, 206, 0.34, 0, '#6b5148'); brazen(330, 212, 118, now, 1); g.restore(); fade(o, () => poly([[262, 238], [394, 238], [330, 262], [120, 262]], 'rgba(255,226,160,.2)')); } limb([[262, 238], [276, 62]], '#7a5a4a', 5); poly([[276 + 104 * o, 60], [402, 60], [440, 240], [262 + 136 * o, 240]], '#4f3b44'); limb([[276 + 104 * o, 74], [276 + 122 * o, 238]], '#7a5a4a', 4);
      oil(40, 236, 0.9, now, 1 - o); poly([[60, 252], [66, 240], [226, 240], [238, 252]], '#8c4f4a'); limb([[66, 246], [230, 246]], '#d8a860', 2); lying(208, 238, p.lift); const up = p.lift; if (up < 0.5) oval(100, 236, 14, 7, '#c9b48a'); poly([[136, 238], [140, 226], [190, 227], [216, 233], [218, 243], [136, 243]], '#5f8094'); limb([[140, 226], [190, 227]], '#c5d6e0', 2);
      glow(200, 234, 34, p.burn * (0.7 + 0.2 * Math.sin(now * 5)), '255,80,40'); const gx = lerp(268, 76, ramp(up, 0, 0.6)); if (o > 0.02) person('man2', gx, 256, up < 0.6 ? { face: -1, step: now * 8, lean: 0.2 } : { face: 1, sit: 1, seat: 12, lean: 0.35, h1: [32, -26], h2: [30, -20], nod: 0.05 }); }); };

  const gorge = ({ now, p }) => { const v = cam(p, now); sky('dusk', v, now, { sun: [250, 120, 15], hills: ['#a0606a', '#83506a'], y: 170 });
    lens(v, 0.7, () => { flat(186, '#b8745a'); }); lens(v, 1, () => { poly([[-1500, 200], [-60, 196], [60, 206], [98, 246], [140, 262], [156, 330], [260, 330], [272, 268], [306, 250], [336, 204], [460, 194], [1900, 200], [1900, 1100], [-1500, 1100]], '#a8624e'); poly([[60, 206], [98, 246], [140, 262], [156, 330], [100, 330], [70, 262], [40, 226]], '#7f4448'); poly([[336, 204], [306, 250], [272, 268], [260, 330], [316, 330], [338, 262], [360, 224]], '#c98460'); for (let r = 0; r < 4; r++) { limb([[-300, 222 + r * 22], [40 + r * 12, 226 + r * 20]], 'rgba(90,40,44,.35)', 3); limb([[372 - r * 10, 228 + r * 20], [800, 224 + r * 22]], 'rgba(90,40,44,.35)', 3); }
      poly([[150, 288], [266, 288], [262, 340], [156, 340]], '#4f93a8'); for (let n = 0; n < 5; n++) { const x = 156 + fr(n / 5 + now * 0.06) * 90; limb([[x, 296 + n * 5], [x + 14, 296 + n * 5]], '#bfe0e0', 2); }
      const pts = [[-160, 200], [58, 206], [98, 246], [140, 264], [158, 292], [256, 292], [272, 268], [306, 250], [336, 204], [560, 196]]; const at = (u) => { const q = cl(u, 0, 0.9999) * 9, i = Math.floor(q); return [lerp(pts[i][0], pts[i + 1][0], q - i), lerp(pts[i][1], pts[i + 1][1], q - i)]; }; for (let n = 0; n < 46; n++) { const [x, y] = at(fr(n / 46 + now * 0.012)); folk(x, y + 2, 0.24, n, { step: now * 5 + n }); } for (let n = 0; n < 5; n++) tent(400 + n * 50, 200, 0.28, 0.7, '#5a4450'); }); };

  const scroll = ({ now, p }) => { const v = cam(p, now); wash(['#241a26', '#4a3238'], -60, 260); lens(v, 1, () => { glow(290, 180, 200, 0.6); flat(236, '#5f4038'); poly([[104, 246], [122, 176], [274, 172], [296, 242]], '#e9d6a8'); poly([[250, 173], [274, 172], [296, 242], [262, 244]], '#d3bb86'); for (let n = 0; n < 7; n++) { const y = 186 + n * 8, a = n < 3 ? 0.75 : 0.75 - n * 0.09; for (let m = 0; m < 9 - (n % 3) - Math.max(0, n - 3); m++) limb([[128 + m * 14 - n * 2, y], [134 + m * 14 - n * 2 + RN[n * 9 + m] * 4, y]], `rgba(110,74,48,${a})`, 2.2); } poly([[190, 246], [204, 226], [222, 232], [238, 214], [262, 228], [280, 212], [310, 246]], '#5f4038'); limb([[100, 248], [122, 174]], '#8a5a34', 9); limb([[96, 252], [124, 170]], '#c99a5a', 3); oil(338, 238, 1.5, now); for (let n = 0; n < 9; n++) { const u = fr(RN[n] + now * 0.06); oval(230 + RN[n + 4] * 90 + u * 30, 232 - u * 50, 2, 1.4, `rgba(233,214,168,${0.7 * (1 - u)})`); } }); };

  const dig = ({ now, p }) => { const v = cam(p, now); sky('day', v, now, { sun: [330, 40, 14], hills: ['#b5907a', '#a07a62'] }); const w = p.water, sg = p.sing, X = 186, Y = 258;
    lens(v, 1, () => { flat(218, '#d9b078'); tents(222); grit(230); above(X + 90, 216, p.beam, now); const back = [[-40, 5], [-6, 1], [30, 6], [66, 2], [306, 0], [368, 3], [402, 5], [438, 1]]; back.forEach(([x, i], n) => { const j = sg * Math.abs(Math.sin(now * 3 + n)) * 3; folk(x, 238 - j, 0.82, i, { face: x < X ? 1 : -1, arm: sg * (0.72 + 0.2 * Math.sin(now * 3 + n)) }); });
      oval(X, Y, lerp(20, 74, cl(p.wet + w)), lerp(5, 15, cl(p.wet + w)), mix('#c69a62', '#8a6040', p.wet)); oval(X, Y + 1, 54 * cl(0.3 + p.wet), 10 * cl(0.3 + p.wet), '#6b4a36'); if (w > 0.02) { oval(X, Y + 1, 66 * cl(w * 1.2, 0, 1), 13 * cl(w * 1.2, 0, 1), '#4fa3bd'); for (let n = 0; n < 9; n++) { const u = fr(now * 0.9 + n / 9); oval(X + (RN[n] - 0.5) * 24, Y - Math.sin(u * Math.PI) * 26 * w, 3.2 * w, 4 * w, '#c8ecef'); } for (let n = 0; n < 4; n++) limb([[X - 40 + n * 22, Y + 3 + (n % 2) * 4], [X - 28 + n * 22, Y + 3 + (n % 2) * 4]], '#c8ecef', 1.8); }
      for (const [s, x, who, o] of [[1, 102, 'brother2', 0], [1, 138, 'elder', 1], [-1, 262, 'reuben', 2]]) { const a = p.n > 0.6 ? 1 : 0, m = a && sg < 0.5 ? 0.5 + 0.5 * Math.sin(now * 3.4 + o * 2) : 0, y0 = 252, dig = a && sg < 0.5; const px = x + s * 30; if (sg < 0.5) limb([[px - s * 6, y0 - 74 - m * 12], [px + s * 6 * a, y0 + 6 - m * 14]], '#8a5a34', 3.6); else limb([[x + s * 16, y0], [x + s * 16, y0 - 84]], '#8a5a34', 3.6); person(who, x, y0, { face: s, lean: dig ? 0.24 + m * 0.05 : 0, nod: dig ? 0.3 : -0.1 * sg, h1: sg > 0.5 ? [16, -56] : [29, -50 - m * 12], h2: sg > 0.5 ? [22, -104 + Math.sin(now * 3 + o) * 5] : [26, -36 - m * 12] }); if (dig) for (let n = 0; n < 4; n++) { const u = fr(now * 0.55 + n / 4 + o * 0.3); oval(px + s * (4 + u * 24), Y - 4 - Math.sin(u * Math.PI) * 22, 2.6, 2, '#b98a58'); } }
      if (p.scoop > 0.5) { person('brother2', 122, 272, { sit: 1, seat: 12, lean: 0.35, nod: 0.25, h1: [34, -48], h2: [32, -45] }); oval(157, 225, 7, 3.4, '#a26a44'); oval(157, 223, 5.6, 2.2, '#8fd0dc'); for (let n = 0; n < 3; n++) oval(154 + n * 3, 230 + fr(now * 0.9 + n / 3) * 26, 1.2, 2, '#8fd0dc'); }
      moses(330, 252, now, { face: -1, nod: lerp(0.1, -0.3, p.beam) }); }); };

  const struck = ({ now, p }) => { const v = cam(p, now); sky('dusk', v, now, { hills: ['#8c4a5a', '#6b3a50'] }); lens(v, 1, () => { flat(220, '#9a5f4c'); grit(226); poly([[236, 256], [246, 170], [276, 116], [330, 104], [386, 150], [430, 256]], '#6f5264'); poly([[330, 104], [386, 150], [430, 256], [340, 256], [320, 170]], '#543c50'); for (const [x, i] of [[-30, 1], [4, 5], [38, 3], [74, 2]]) folk(x, 244, 0.92, i, { bend: 0.06 }); const h = 0.5 + 0.5 * Math.sin(now * 2.6), hx = lerp(184, 168, h), hy = lerp(188, 142, h), an = lerp(-0.1, -2, h), dx = Math.cos(an), dy = Math.sin(an); limb([[hx - dx * 18, hy - dy * 18], [hx + dx * 66, hy + dy * 66]], '#8a5a34', 4); if (h < 0.2) glow(252, 180, 40, 0.7, '255,230,170'); person('mosesold', 150, 252, { lean: lerp(0.12, -0.06, h), h1: [hx - 150, hy - 252], h2: [hx - 158, hy - 250] }); if (h < 0.75) for (let n = 0; n < 6; n++) limb([[256, 182 + n], [248 + n * 3, 252]], '#8fd0dc', 2.4); oval(262, 256, 46, 7, '#4fa3bd'); }); };

  const pisgah = ({ now, p }) => { const v = cam(p, now); sky('dawn', v, now, { sun: [80, 120, 14], hills: ['#c08a90', '#a87480'], y: 200 }); lens(v, 0.6, () => { flat(216, '#cfa080'); for (let n = 0; n < 16; n++) limb([[-300 + n * 60, 224 + RN[n] * 40], [-270 + n * 60, 222 + RN[n] * 40]], 'rgba(120,70,60,.3)', 2); limb([[-200, 240], [20, 232], [140, 236], [260, 226]], '#8fb8c0', 4); });
    lens(v, 1, () => { poly([[90, 420], [140, 300], [176, 226], [220, 206], [420, 200], [1900, 190], [1900, 1100], [0, 1100]], '#9a6650'); poly([[90, 420], [140, 300], [176, 226], [190, 230], [180, 330], [150, 420]], '#774a44'); moses(228, 208, now, { face: -1 }); person('grumbler', 274, 207, { face: -1, h1: [34, -70] }); for (let n = 0; n < 12; n++) folk(326 + n * 32, 204, 0.86, n, { face: -1, step: n > 1 ? now * 4 + n : null }); }); };

  const throne = ({ now, p }) => { const v = cam(p, now); sky('noon', v, now, { sun: [90, 20, 14], hills: ['#b5a07a', '#a08a62'] }); const r = p.rise; lens(v, 1, () => { flat(222, '#d8b684'); poly([[250, 140], [330, 90], [410, 140]], '#7a3f5f'); limb([[250, 140], [410, 140]], '#f0b451', 4); for (const x of [256, 404]) limb([[x, 140], [x, 250]], '#8a5a34', 5); poly([[270, 252], [278, 234], [390, 234], [400, 252]], '#a87a54'); box(326, 178, 34, 56, '#6b3f3a', 3); box(306, 208, 40, 26, '#8c4f4a', 3);
      for (let n = 0; n < 5; n++) person('soldier', 420 + n * 28, 252, { face: -1, h1: [14, -56] }), limb([[406 + n * 28, 252], [406 + n * 28, 150]], '#d8b777', 2.4); person('sihon', 322, r > 0.5 ? 236 : 234, { face: -1, sit: r > 0.5 ? 0 : 1 - r, seat: 27, lean: 0.02, h1: r > 0.3 ? [38, -72 - Math.sin(now * 3) * 2] : undefined }); person('envoy', 176, 252, { lean: 0.12, h1: [26, -58 + Math.sin(now * 2) * 3], h2: [20, -50], nod: 0.1 }); person('brother', 136, 252, { nod: 0.1 }); person('elder', 100, 252, {}); }); };

  const highway = ({ now, p }) => { const v = cam(p, now); sky('day', v, now, { sun: [310, 44, 13], hills: ['#9aa07a', '#7f8a62'] }); lens(v, 1, () => { flat(196, '#a8b068'); poly([[194, 196], [206, 196], [330, 460], [70, 460]], '#e6cc98'); limb([[194, 196], [70, 460]], '#c2a26c', 2); limb([[206, 196], [330, 460]], '#c2a26c', 2); for (let r = 0; r < 6; r++) { const y = 206 + r * r * 3.4 + r * 5, k = 0.3 + r * 0.14; for (let n = 0; n < 12; n++) { const x = 206 + (y - 196) * 0.5 + 20 * k + n * 34 * k; bush(x, y, k * 0.8, n % 2 ? '#5f8a4a' : '#4f7a42'); limb([[x, y], [x, y - 22 * k]], '#7a5a3a', 2); } for (let n = 0; n < 46; n++) { const x = 194 - (y - 196) * 0.5 - 8 - n * 11 * k; limb([[x, y], [x + Math.sin(now + n) * 2, y - 24 * k]], n % 2 ? '#e0b84e' : '#c99a3a', 2.4 * k + 0.6); } } S.well(330, 268, 0.8); for (let n = 11; n >= 0; n--) { const u = fr(n / 12 - now * 0.012 + 0.02), t = u * u; folk(200 + Math.sin(n * 2.3) * 40 * t, 200 + t * 110, 0.12 + t * 0.7, n, { step: now * 4 + n, face: n % 2 ? 1 : -1 }); } }); };
  // 从远到近重排一遍，免得近的被远的盖住
  const edom = ({ now, p }) => { const v = cam(p, now); sky('dusk', v, now, { sun: [100, 120, 14], hills: ['#8c4a4a', '#6b3a40'] }); lens(v, 1, () => { flat(222, '#a8604c'); poly([[250, 260], [270, 60], [330, 20], [600, 0], [900, 260]], '#8c4438'); poly([[-500, 260], [-400, 10], [60, 40], [120, 90], [140, 260]], '#7a3a34'); for (let n = 0; n < 9; n++) { const x = 158 + n * 13; soldier(x, 232 + (n % 2) * 6, 1.9, n % 2 ? '#5a2f2c' : '#c97a4a', '#6b4030'); } for (const [x, i] of [[60, 1], [92, 3], [30, 6]]) folk(x, 262, 0.94, i, { face: -1, step: now * 4 + i }); }); };

  const clash = ({ now, p }) => { const v = cam(p, now), f = p.f, X = 210 + f * 90; sky('noon', v, now, { sun: [60, 30, 14], hills: ['#b5907a', '#a07a62'] }); lens(v, 1, () => { flat(200, '#d8ae76'); for (let r = 0; r < 6; r++) for (let n = 0; n < 17; n++) { const i = r * 17 + n, j = Math.sin(now * 6 + i * 2) * 2, y = 208 + r * 11, k = 0.95 + r * 0.1; soldier(X - 12 - n * 14 - RN[i] * 7 + j, y, k, i % 3 ? '#e6dcc0' : '#5f8fae', '#a0653f'); if (n < 13) soldier(X + 14 + n * 14 + RN[i + 90] * 7 + (f > 0.2 ? f * n * 4 : 0) + j, y, k, i % 3 ? '#5a3f7a' : '#8c3a34', '#6b4030'); } for (let n = 0; n < 14; n++) { const u = fr(now * 0.2 + n / 14); oval(X + (RN[n] - 0.5) * 130, 268 - u * 76, 18 + u * 26, 8 + u * 11, `rgba(240,214,170,${0.4 * Math.sin(Math.PI * u)})`); } S.banner(X - 60, 226, 70, '#5f8fae', now); S.banner(X + 110 + f * 40, 226, 60, '#7a3f8f', now, 1); }); };

  const town = ({ now, p }) => { const v = cam(p, now); sky('dawn', v, now, { sun: [80, 90, 13], hills: ['#a87a7a', '#8f6468'] }); lens(v, 1, () => { flat(222, '#cfa67c'); for (const [x, k] of [[-160, 1.5], [-30, 1.3], [84, 1.4], [480, 1.5]]) house(x, 232, k, 0); box(288, 60, 150, 186, '#d8bd92'); box(288, 60, 150, 10, '#b99b70'); for (let r = 0; r < 10; r++) for (let n = 0; n < 5; n++) box(292 + n * 30 + (r % 2) * 12, 76 + r * 17, 26, 14, n % 2 ? '#d1b485' : '#dfc69c', 2); box(352, 150, 44, 96, '#4a352c', 3); grit(236, 'rgba(110,80,60,.2)'); for (const [x, i] of [[20, 1], [54, 5], [120, 3]]) folk(x, 246, 0.92, i, { step: now * 4 + i }); const h = p.hand; person('grumbler', 254, 254, { nod: -0.12 * h, lean: 0.06 * h, h1: [lerp(8, 34, h), lerp(-40, -80 + Math.sin(now * 1.6) * 9, h)] }); }); };

  const song = ({ now, p }) => { const v = cam(p, now); sky('fire', v, now, { hills: ['#5a2430', '#3f1a28'] }); lens(v, 0.8, () => { glow(300, 190, 240, 0.6, '255,120,50'); for (let n = 0; n < 9; n++) { const x = 226 + n * 20, h = 30 + RN[n] * 44; blaze(x, 206 - h * 0.6, 26, 34 + RN[n + 5] * 30, now + n); box(x - 9, 210 - h, 19, h + 8, '#2c161e'); } box(210, 188, 200, 26, '#3a1c24'); for (let n = 0; n < 13; n++) box(212 + n * 15.4, 182, 8, 8, '#3a1c24'); }); lens(v, 1, () => { flat(214, '#6b3230'); poly([[240, 214], [280, 214], [170, 420], [-120, 420]], '#8a4a3c'); for (const [x, y, k, i] of [[232, 232, 0.5, 5], [204, 240, 0.62, 1], [160, 250, 0.8, 2], [112, 262, 0.96, 3], [66, 268, 1, 6]]) folk(x, y, k, i, { face: i === 2 ? 1 : -1, step: i === 2 ? null : now * 5 + i, bend: i === 2 ? 0 : 0.14 }); person('child', 140, 262, { k: 0.55, face: -1, step: now * 5 }); S.dust(262, now, 0.12, '255,170,110'); }); };

  const wall = ({ now, p }) => { const v = cam(p, now); sky('dusk', v, now, { sun: [330, 130, 16], hills: ['#8c5068', '#6f4058'] }); lens(v, 1, () => { flat(250, '#9a6654'); box(-900, 150, 2000, 104, '#b98a6a'); for (let n = 0; n < 60; n++) box(-900 + n * 34, 138, 20, 14, '#b98a6a'); for (let r = 0; r < 5; r++) for (let n = 0; n < 56; n++) box(-896 + n * 36 + (r % 2) * 16, 158 + r * 19, 32, 16, RN[(n * 5 + r) % 300] > 0.5 ? '#c4967a' : '#b0805f', 2); fade(1, () => moses(250, 140, now, { nod: 0.2 * p.look, face: -1 })); person('singer', 118, 262, { sit: 1, seat: 20, h1: [27 + Math.sin(now * 5) * 3, -44], h2: [22, -36], nod: 0.1 }); box(100, 244, 34, 20, '#8c6a54', 3); put(146, 232, 1, () => { limb([[-6, 8], [-11, -20]], '#7a4a2c', 3.6); limb([[8, 8], [14, -20]], '#7a4a2c', 3.6); limb([[-13, -19], [16, -19]], '#c98a4a', 3.2); box(-9, 4, 20, 10, '#a8683f', 4); for (let n = 0; n < 5; n++) limb([[-6 + n * 3.6, -19], [-4 + n * 2.8, 6]], '#f6eeda', 0.9); }); for (const [x, i, f] of [[52, 3, 1], [196, 1, -1], [228, 5, -1]]) folk(x, 266, 0.92, i, { face: f }); }); };

  const scout = ({ now, p }) => { const v = cam(p, now); sky('dawn', v, now, { hills: ['#a87a7a', '#8f6468'] }); lens(v, 0.7, () => { flat(214, '#b98a6e'); for (const [x, k] of [[260, 0.6], [296, 0.74], [334, 0.62], [372, 0.5]]) house(x, 218, k, 0.7); }); lens(v, 1, () => { flat(236, '#9a7a56'); for (let n = 0; n < 7; n++) bush(-60 + n * 44, 250, 1 + RN[n] * 0.5, n % 2 ? '#6f8a5a' : '#5f7a4c'); person('envoy', 110, 256, { sit: 0.9, seat: 16, lean: 0.3, h1: [30, -50] }); person('brother', 168, 258, { sit: 0.9, seat: 16, lean: 0.4, h1: [28, -72], nod: -0.1 }); for (let n = 0; n < 6; n++) bush(20 + n * 46, 272, 1.1 + RN[n + 5] * 0.4, n % 2 ? '#5a7a4a' : '#4f6c42'); }); };

  const og = ({ now, p }) => { const v = cam(p, now); sky('night', v, now, { hills: null }); lens(v, 0.7, () => { ridge(168, 46, '#2f2f58', 0.008, 1.2); for (let r = 0; r < 6; r++) for (let n = 0; n < 24; n++) { const i = r * 24 + n, a = ramp(p.lit, RN[i] * 0.7, RN[i] * 0.7 + 0.3); if (a > 0.02) { const x = 40 + n * 24 + RN[i + 100] * 14, y = 162 + r * 8 + RN[i + 200] * 4; oval(x, y, 4.4, 4.4, `rgba(255,150,70,${0.25 * a})`); oval(x, y, 1.5, 2 + Math.sin(now * 7 + i) * 0.4, `rgba(255,206,120,${a})`); } } }); lens(v, 1, () => { flat(222, '#3a3454'); grit(228, 'rgba(20,14,40,.4)'); tent(-40, 238, 0.9, 0.7, '#3d3350'); above(112, 222, p.beam, now); moses(110, 252, now, { nod: -0.15 * p.beam }); person('joshua', 58, 252, { h1: [16, -48] }); }); };

  const west = ({ now, p }) => { const v = cam(p, now); sky('dawn', v, now, { sun: null, hills: ['#a8789a', '#8f6a8a'], y: 188 }); lens(v, 0.12, () => glow(420, 60, 260, 0.6, '255,220,160')); lens(v, 0.6, () => { flat(200, '#9fae74'); poly([[-900, 214], [40, 210], [120, 222], [190, 232], [330, 236], [1300, 230], [1300, 242], [330, 248], [180, 246], [100, 234], [30, 222], [-900, 226]], '#7fc0cc'); for (let n = 0; n < 12; n++) S.palm(-140 + n * 40, 208 + RN[n] * 4, 0.16, now + n); }); lens(v, 1, () => { poly([[180, 420], [214, 300], [236, 250], [270, 238], [500, 232], [1900, 226], [1900, 1100], [100, 1100]], '#a8745c'); poly([[180, 420], [214, 300], [236, 250], [250, 254], [240, 330], [224, 420]], '#84564c'); moses(286, 240, now, { face: -1, nod: -0.02 }); }); };

  const balak = ({ now, p }) => { const v = cam(p, now); sky('dusk', v, now, { sun: [70, 150, 14], hills: ['#8c5068', '#704058'] }); lens(v, 0.6, () => { flat(222, '#a8705a'); for (let r = 0; r < 4; r++) for (let n = 0; n < 30; n++) { const k = 0.1 + r * 0.03; tent(-260 + n * 17 + (r % 2) * 8, 226 + r * 6, k, 0, '#5a4450'); } }); lens(v, 1, () => { poly([[120, 440], [180, 300], [214, 246], [240, 236], [420, 230], [1900, 226], [1900, 1100], [60, 1100]], '#7d4a48'); poly([[120, 440], [180, 300], [214, 246], [230, 250], [216, 330], [180, 440]], '#5c343c'); person('balak', 262, 238, { face: -1, lean: 0.08, h1: [20, -90], breath: Math.sin(now * 2) * 0.8 }); person('soldier', 330, 234, { face: -1, h1: [14, -56] }); limb([[316, 234], [316, 130]], '#d8b777', 2.4); }); };

  return { mourn, raid, ash, road: roadSet, roadOn: roadSet, grumble, sand, night, bitten, plead, pleadGod: plead, forge, pole, poleUp: pole, sick, gorge, scroll, dig, digSing: dig, struck, pisgah, sihon: throne, highway, edom, clash, town, song, wall, scout, og, west, balak };
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
