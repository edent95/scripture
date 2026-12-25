// 《出埃及记》第 3 章，「讲成故事」的写法：摩西走过去看一丛烧不掉的荆棘，听见有人叫他的名字，要他回到他逃出来的地方。
// 主角是那丛火：枝子和叶子一直在，一片也不少。上帝只用火光和声音，不画人形。演员与布景在 bible-stage.js、egypt-stage.js；p 里的 cx、cy、z 是镜头。
import { TAU, cl, lerp, ramp, seeded, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { EGYPT_FOLK } from './egypt-stage.js';
import { PALACE, exodusStage } from './exodus-stage.js';
import { RN, chain } from './people.js';

// 山脚：mx 摩西站在哪，fire 火多大，sit 坐着等，bow 弯腰解鞋带，shoe 1 穿着鞋，hide 用袖子遮脸，say 声音从火里来时火光更亮，open 摊手，kneel 跪，look 抬头，nod 低头
const FOOT = { cx: 200, cy: 146, z: 1, mx: 172, fire: 1, sit: 0, bow: 0, shoe: 0, hide: 0, say: 0, open: 0, kneel: 0, nod: 0.05, night: 0, veil: 0 };
const START = {
  wild: { cx: 200, cy: 150, z: 1.05 },
  mount: { ...FOOT, mx: 92, fire: 0, shoe: 1 }, mountWait: { ...FOOT, mx: 92, shoe: 1, sit: 1 }, mountNear: { ...FOOT, mx: 120, shoe: 1 }, mountBare: FOOT, mountHide: { ...FOOT, hide: 1, nod: 0.35 }, mountNight: { ...FOOT, night: 1 },
  back: { ...FOOT, cx: 210, cy: 150, z: 1.1 }, backHide: { ...FOOT, cx: 210, cy: 150, z: 1.1, hide: 1, nod: 0.35 },
  thorn: { cx: 200, cy: 140, z: 1, say: 0 },
  fathers: { cx: 60, cy: 160, z: 1.35 },
  brick: { cx: 200, cy: 150, z: 1, stick: 0 },
  land: { cx: 120, cy: 146, z: 1.1 },
  past: { cx: 200, cy: 160, z: 1.15, run: 0 },
  later: { cx: 200, cy: 150, z: 1.25, crowd: 0 },
  elders: { cx: 200, cy: 166, z: 1.15, ask: 0, light: 0 },
  gens: { cx: 40, cy: 166, z: 1.3 },
  court: { cx: 190, cy: 160, z: 1.05, no: 0 },
  gate: { cx: 200, cy: 190, z: 1.7 },
  strike: { cx: 200, cy: 140, z: 1.05, dark: 0 },
  leave: { cx: 200, cy: 166, z: 1.2, give: 0 },
};
export const BEATS = chain(START, [
  ['摩西赶着羊，走到了', 'wild', 7, { z: 0.86, cy: 140 }],
  ['羊是他岳父叶忒罗的', 'wild', 6, { cx: 232, cy: 158, z: 1.9 }],
  ['前面是何烈山', 'mount', 6, { z: 0.72, cx: 220, cy: 112 }],
  ['有一丛荆棘着了火', 'mount', 5, { fire: 1, cx: 262, cy: 186, z: 1.9 }],
  ['摩西等着它烧完', 'mount', 6, { sit: 1, cx: 176, cy: 176, z: 1.2 }],
  ['羊吃光了一片草', 'thorn', 7, { z: 1.25, cy: 130 }],
  ['在那火焰里向他显现的', 'thorn', 7, { z: 0.82, cy: 128, say: 1 }],
  ['我要过去看看这个大奇景', 'mountWait', 7, { sit: 0, mx: 122, cx: 196, cy: 160, z: 1.35 }],
  ['走到一半，火里有声音叫他', 'mountNear', 6, { mx: 172, say: 1, cx: 226, cy: 168, z: 1.6 }],
  ['「摩西！摩西！」', 'mountNear', 4, { cx: 268, cy: 190, z: 2.7 }],
  ['这种地方，谁会知道他的名字', 'mountNear', 5, { say: 0.3, cx: 184, cy: 156, z: 2.5 }],
  ['不要再走近', 'mountNear', 7, { say: 1, cx: 214, cy: 134, z: 0.88 }],
  ['摩西弯下腰，解开鞋带', 'mountNear', 7, { bow: 1, shoe: 0, say: 0.3, cx: 178, cy: 212, z: 2.9 }],
  ['我是你父亲的上帝', 'fathers', 9, { cx: 340, z: 1.2 }],
  ['摩西拉起袖子', 'mountBare', 6, { hide: 1, nod: 0.35, say: 0.8, cx: 190, cy: 160, z: 2.1 }],
  ['看不见火了，只听得见声音', 'mountHide', 5, { say: 0.6, veil: 1, cx: 186, cy: 146, z: 1.5 }],
  ['埃及。摩西在旷野里放羊', 'brick', 6, { z: 0.8, cy: 138 }],
  ['他们因为监工的逼迫', 'brick', 7, { cx: 112, cy: 184, z: 1.75 }],
  ['那些监工，摩西见过', 'brick', 6, { cx: 268, cy: 166, z: 1.9, stick: 1 }],
  ['我下来，', 'land', 8, { cx: 250, cy: 138, z: 0.85 }],
  ['摩西在袖子后面听着', 'mountHide', 6, { cx: 178, cy: 152, z: 2.7 }],
  ['现在你去吧，', 'backHide', 7, { say: 1, cx: 220, cy: 150, z: 0.92 }],
  ['袖子从摩西脸上滑了下来', 'mountHide', 5, { hide: 0, nod: -0.04, say: 0.4, cx: 184, cy: 148, z: 3 }],
  ['他看看自己', 'mountBare', 6, { nod: 0.42, cx: 172, cy: 196, z: 1.9 }],
  ['上一次他想帮自己人', 'past', 7, { run: 1, cx: 216, cy: 158, z: 1 }],
  ['我算什么人，」摩西说', 'mountBare', 6, { open: 1, cx: 196, cy: 164, z: 1.7 }],
  ['上帝没有说他算什么人', 'thorn', 6, { say: 1, z: 1.05, cy: 134 }],
  ['还给了他一个记号', 'later', 7, { crowd: 1, z: 0.9, cy: 142 }],
  ['摩西抬头看这座山', 'mountBare', 6, { nod: -0.22, cx: 240, cy: 104, z: 0.8 }],
  ['他没有说去，也没有说不去', 'back', 5, { nod: 0.3, cx: 262, cy: 162, z: 1.5 }],
  ['他要是真的站到以色列人面前', 'elders', 7, { ask: 1, z: 0.98, cy: 156 }],
  ['我该对他们说什么呢', 'elders', 5, { cx: 298, cy: 168, z: 2.2 }],
  ['火静静地烧着', 'thorn', 7, { say: 0.8, z: 1.7, cy: 116, cx: 214 }],
  ['你要这样对以色列人说', 'mountBare', 7, { kneel: 1, say: 1, nod: 0.1, cx: 218, cy: 176, z: 1.6 }],
  ['这是我的名字，直到永远', 'gens', 9, { cx: 400, cy: 158, z: 1.05 }],
  ['接着，上帝把后面的事', 'elders', 7, { light: 1, cx: 206, cy: 160, z: 1.1 }],
  ['摩西听见了，没有出声', 'back', 5, { kneel: 1, nod: 0.3, cx: 230, cy: 168, z: 1.2 }],
  ['然后和长老一起去见埃及王', 'court', 7, { z: 0.84, cy: 146 }],
  ['可是我知道，埃及王不会', 'court', 6, { no: 1, cx: 316, cy: 142, z: 1.9 }],
  ['人还没有出发', 'gate', 6, { z: 0.8, cy: 132 }],
  ['我要伸出我的手', 'strike', 8, { dark: 1, z: 0.85, cy: 134 }],
  ['走的那一天，他们', 'leave', 7, { give: 1, cx: 212, cy: 172, z: 1.5 }],
  ['声音停了。天黑了', 'mountNight', 7, { cx: 206, cy: 128, z: 0.78 }],
  ['摩西光着脚站在那里', 'mountNight', 6, { cx: 156, cy: 222, z: 3.1 }],
  ['现在他心里翻来覆去', 'mountNight', 7, { nod: 0.22, cx: 214, cy: 164, z: 1.75 }],
]);

const F = FOLK, MORE = { ...EGYPT_FOLK, elder2: { ...F.elder, cloth: '#7a8f9a', top: '#7a8f9a', shade: '#5c707a', wrap: '#d3dade', band: '#5c707a' }, mosesyoung: { ...F.moses, top: '#f5efe0', cloth: '#f5efe0', shade: '#d3cbb5', sash: '#a8543a', edge: '#f0b451', wrap: undefined } };
/** 荆棘的枝子：从根上散开，每枝有弯、有小叉、有叶子。只算一次，火再大它也不变 */
const TWIGS = (() => { const r = seeded(83), out = []; for (let n = 0; n < 15; n++) { const t = -Math.PI * (0.1 + (0.8 * (n + 0.5)) / 15) + (r() - 0.5) * 0.12, l = 44 + r() * 26 + 16 * Math.sin(-t), b = (r() - 0.5) * 16, at = (u) => [Math.cos(t) * l * u + b * Math.sin(Math.PI * u), Math.sin(t) * l * u]; const side = []; for (let m = 0; m < 3; m++) { const u = 0.45 + m * 0.2, [x, y] = at(u), q = t + (m % 2 ? 0.8 : -0.8); side.push([[x, y], [x + Math.cos(q) * (13 - m * 2), y + Math.sin(q) * (13 - m * 2)], q]); } out.push({ p: [at(0), at(0.35), at(0.7), at(1)], side, t }); } return out; })();

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), X = exodusStage(S, K), E = X.E, { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, house, bush, rock, sheep, palm, blaze, tent, dust, ridge, stars, staff } = S;
  /** 一条火舌 */
  const tongue = (x, y, w, h, now, c) => { if (h < 1) return; const q = Math.sin(now * 5 + x * 0.7) * w * 0.24, t = h * (0.86 + 0.14 * Math.sin(now * 7 + x)); g.beginPath(); g.moveTo(x - w / 2, y); g.quadraticCurveTo(x - w * 0.6, y - t * 0.45, x + q, y - t); g.quadraticCurveTo(x + w * 0.62, y - t * 0.4, x + w / 2, y); g.quadraticCurveTo(x, y + w * 0.22, x - w / 2, y); g.closePath(); g.fillStyle = c; g.fill(); };
  /** 烧着的荆棘，根在 (x, y)。fire 火多大；say 声音在的时候火光更亮。枝叶画在火里面，一直是绿的 */
  const thorn = (x, y, k, now, fire = 1, say = 0) => {
    const pulse = 1 + 0.06 * Math.sin(now * 2.1); glow(x, y - 44 * k, (150 + 60 * say) * k * pulse, (0.5 + 0.3 * say) * fire, '255,184,96'); if (say > 0.02) glow(x, y - 56 * k, 96 * k * pulse, 0.6 * say * fire, '255,246,214');
    put(x, y, k, () => {
      oval(0, 1, 40, 5, 'rgba(60,34,30,.3)');
      if (fire > 0.02) { for (const [u, w, h] of [[-50, 18, 52], [-36, 26, 92], [-18, 32, 128], [4, 36, 154], [25, 32, 122], [42, 25, 88], [54, 17, 48]]) tongue(u, 2, w, h * fire, now, '#e8622c'); for (const [u, w, h] of [[-38, 20, 66], [-20, 27, 100], [2, 32, 124], [22, 27, 98], [38, 19, 62]]) tongue(u, 2, w, h * fire, now + 1, '#f7a03c'); for (const [u, w, h] of [[-22, 20, 62], [0, 26, 88], [20, 20, 64]]) tongue(u, 2, w, h * fire, now + 2, '#ffe09a'); }
      for (const { p, side } of TWIGS) { limb(p, '#4a2c26', 2.8); for (const [a, b] of side) limb([a, b], '#4a2c26', 1.6); }
      for (const { p, side, t } of TWIGS) { for (const [, b, q] of side) oval(b[0], b[1], 3.9, 2.1, '#4f8a4a', q); const e = p[3]; oval(e[0], e[1], 4.4, 2.4, '#6aa85a', t);  }
      if (fire > 0.02) for (const [u, w, h] of [[-36, 11, 40], [-14, 13, 58], [10, 13, 52], [32, 11, 38]]) fade(0.72, () => tongue(u, 3, w, h * fire, now + 3, '#ffd07a'));
      if (fire > 0.4) for (let n = 0; n < 12; n++) { const u = (((RN[n] + now * 0.32) % 1) + 1) % 1; oval((RN[n + 20] - 0.5) * 80 + Math.sin(now * 2 + n) * 4, -80 - u * 96, 1.5, 1.5, `rgba(255,214,130,${0.85 * Math.sin(Math.PI * u)})`); }
    });
  };
  const sandal = (x, y, k = 1) => put(x, y, k, () => { limb([[-6, 1.6], [8, 1.6]], '#5a3524', 2.8); limb([[-4, 1], [-3, -4], [2, -3.4], [5, 1]], '#8a5a34', 1.6); });
  /** 山脚下的摩西：手杖拿在另一只手里；弯腰时手杖放在地上 */
  const moses = (p, now, y = 240) => {
    const x = p.mx, down = Math.max(p.sit, p.bow, p.kneel), go = p.mx > 95 && p.mx < 119 || p.mx > 123 && p.mx < 169, st = go ? now * 6 : null, hx = x + 19;
    if (p.bow > 0.4) { limb([[x - 62, y + 9], [x + 4, y + 13]], '#8a5a34', 3); } else limb([[hx, y + 2], [hx, y - lerp(98, 88, down)]], '#8a5a34', 3);
    const o = { step: st, sit: down, seat: lerp(16, 20, p.bow), lean: 0.62 * p.bow + 0.06 * p.sit, nod: p.nod + 0.2 * p.bow, rim: 0.3 * p.fire, rimC: '255,190,110' };
    if (p.shoe > 0.5) { const s = Math.sin(now * 6) * 13 * (go ? 1 : 0); sandal(x + lerp(4 + s, 25, down) + 3, y); sandal(x + lerp(-4 - s, 20, down) + 3, y); }
    const h2 = p.bow > 0.4 ? [27, -8] : [19, lerp(-52, -34, down)];
    const h1 = p.bow > 0.05 ? [lerp(8, 30, p.bow), lerp(-40, -7, p.bow) + Math.sin(now * 5) * 1.5 * p.bow] : p.hide > 0.05 ? [lerp(10, 19, p.hide), lerp(-44, -95, p.hide)] : p.open > 0.05 ? [lerp(8, 30, p.open), lerp(-42, -62, p.open)] : p.kneel > 0.05 ? [lerp(8, 24, p.kneel), lerp(-40, -26, p.kneel)] : undefined;
    person('mosesold', x, y, { ...o, h1, h2 });
    // 拉起来遮脸的袖子
    if (p.hide > 0.35) { const u = ramp(p.hide, 0.35, 1), t = lerp(-62, -108, u); poly([[x + 3, y - 70], [x + 8, y + t], [x + 24, y + t + 3], [x + 26, y - 74], [x + 14, y - 60]], '#a8543a'); limb([[x + 8, y + t], [x + 24, y + t + 3]], '#e8cf9a', 2.4); limb([[x + 15, y + t + 8], [x + 16, y - 68]], '#823d2a', 2); }
    if (p.shoe <= 0.5) { sandal(x - 34, y + 3); sandal(x - 47, y + 6); }
  };
  /** 何烈山 */
  const horeb = (v, c = ['#7d5468', '#8f6170', '#6a465c']) => { lens(v, 0.4, () => { poly([[-60, 240], [40, 176], [96, 150], [150, 92], [196, 66], [232, 18], [262, 4], [300, 30], [334, 84], [392, 120], [440, 166], [560, 240]], c[0]); poly([[262, 4], [300, 30], [334, 84], [392, 120], [440, 166], [560, 240], [300, 240], [318, 170], [276, 110], [284, 60]], c[2]); limb([[150, 92], [186, 130], [176, 180]], c[1], 5); limb([[232, 18], [226, 74], [248, 120]], c[1], 4); limb([[334, 84], [350, 130]], c[0], 4); }); };
  const crowdDot = (x, y, k, c, bow = 0) => { box(x - 3 * k, y - lerp(14, 8, bow) * k, 6 * k, lerp(14, 8, bow) * k, c, 2.4 * k); oval(x + 3 * bow * k, y - lerp(17, 9, bow) * k, 2.8 * k, 3 * k, '#d9c49a'); };
  const COL = ['#a8543a', '#5f8fae', '#c9b48a', '#7a8f5a', '#a86a7a', '#8a7a3e'];
  /** 坐着的听众 */
  const seated = (w, x, y, face, o = {}) => person(w, x, y, { sit: 1, seat: 11, legs: 'cross', face, ...o });

  return {
    /** 旷野：人和羊往右走，地往左退 */
    wild({ now, p }) {
      const v = cam(p, now), X = (x, d, W = 1300) => ((((x - now * 24 * d) % W) + W) % W) - 460; sky('noon', v, now, { sun: [96, 36, 19], hills: ['#c7a98c', '#b8916c'] });
      lens(v, 0.65, () => { for (const [x, k] of [[60, 0.7], [420, 0.9], [760, 0.6], [1100, 0.8]]) rock(X(x, 0.5), 214, k * 1.5, '#b48f6c', '#987454'); });
      lens(v, 1, () => { flat(216, '#d9b07a'); for (let n = 0; n < 16; n++) { const x = X(n * 82, 1); if (n % 3) oval(x, 256 + (n % 4) * 12, 14, 3, '#bd9260'); else bush(x, 226, 0.5, '#8f8f5a'); }
        for (const [x, y, f] of [[302, 236, 0], [338, 246, 1], [270, 248, 2], [376, 238, 3], [150, 240, 4], [118, 250, 5]]) sheep(x, y + Math.abs(Math.sin(now * 5 + f)) * -2, 1, now + f, f === 3 ? '#8a6f5c' : '#f2ead9');
        limb([[242, 246], [242, 146]], '#8a5a34', 3.2); person('mosesold', 220, 244, { step: now * 5, h1: [22, -58], lean: 0.05 }); sandal(220 + 7 + Math.sin(now * 5) * 13, 244); sandal(220 - 1 - Math.sin(now * 5) * 13, 244); dust(258, now, 0.2, '250,226,180'); });
    },
    /** 何烈山脚下，那丛荆棘。这一章的戏都在这里 */
    mount({ now, p }) {
      const v = cam(p, now), n = p.night > 0.5; sky(n ? 'night' : 'dusk', v, now, { sun: n ? [70, 40, 11] : [60, 128, 17], hills: null });
      horeb(v, n ? ['#2a2d5a', '#363a6c', '#20234a'] : undefined); lens(v, 0.55, () => ridge(212, 16, n ? '#23264e' : '#74485a', 0.016, 2));
      lens(v, 1, () => {
        flat(218, n ? '#4a3f5e' : '#a87052'); for (let i = 0; i < 26; i++) oval(-260 + RN[i] * 980, 234 + RN[i + 40] * 90, 10, 2.6, n ? 'rgba(20,16,44,.25)' : 'rgba(90,46,44,.2)');
        glow(276, 244, 150, 0.55 * p.fire, '255,176,90'); for (const [x, y, k] of [[352, 230, 0.8], [408, 236, 1], [-20, 232, 0.9], [470, 240, 0.7]]) rock(x, y, k, n ? '#5c5878' : '#a37a68', n ? '#464366' : '#80594f'); for (const [x, y, k] of [[330, 226, 0.55], [432, 226, 0.7], [-70, 236, 0.8]]) bush(x, y, k, n ? '#3a4560' : '#6f7248');
        for (const [x, y, f] of [[20, 232, 1], [48, 246, -1], [-14, 250, 1], [-50, 240, 1], [380, 254, 1]]) sheep(x, y, 0.9, now, n ? '#a9a6c0' : '#f2dfc8', f, 1);
        thorn(276, 240, 0.86, now, p.fire, p.say); moses(p, now);
      });
      if (p.veil > 0.01) { g.fillStyle = `rgba(36,14,30,${0.55 * p.veil})`; g.fillRect(-1600, -900, 3800, 2400); }
    },
    get mountWait() { return this.mount; }, get mountNear() { return this.mount; }, get mountBare() { return this.mount; }, get mountHide() { return this.mount; }, get mountNight() { return this.mount; },
    /** 反过来看：隔着火看摩西，后面是他走过来的旷野 */
    back({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { hills: ['#6f4668', '#5a3a58'] });
      lens(v, 1, () => { flat(218, '#8f5c4c'); for (let i = 0; i < 24; i++) oval(-260 + RN[i] * 980, 234 + RN[i + 40] * 60, 10, 2.6, 'rgba(70,34,44,.25)'); for (const [x, y, f] of [[392, 230, -1], [426, 240, 1], [462, 232, -1], [500, 244, 1]]) sheep(x, y, 0.8, now, '#e8cfc0', f, 1); rock(210, 226, 0.7, '#8a6460', '#6c4c50'); put(480, 0, 1, () => moses(p, now, 244), 0, -1); thorn(112, 262, 1.3, now, 1, p.say); });
    },
    get backHide() { return this.back; },
    /** 只看那丛火：枝子和叶子都在 */
    thorn({ now, p }) {
      const v = cam(p, now); S.wash(['#2a1a3c', '#6b3246', '#b8583c']); lens(v, 0.4, () => ridge(236, 40, '#4f2a42', 0.01, 1)); lens(v, 1, () => { flat(262, '#7f4638'); for (let i = 0; i < 18; i++) oval(-200 + RN[i] * 800, 272 + RN[i + 40] * 40, 20, 4, 'rgba(60,26,34,.25)'); thorn(200, 266, 2.05, now, 1, p.say); });
    },
    /** 三代祖先，三堆营火 */
    fathers({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [250, 30, 12], hills: ['#2c3160', '#232650'] });
      lens(v, 1, () => { flat(220, '#3f3a62'); for (const [x, who, k, c] of [[40, 'abraham', 1, '#5a4a58'], [215, 'isaacold', 0.98, '#54506a'], [390, 'jacobold', 0.98, '#4f566a']]) { tent(x - 62, 230, 0.86, 0.5, c); blaze(x + 46, 246, 20, 22, now + x); person(who, x, 246, { nod: -0.16, h1: [18, -58], rim: 0.25, rimC: '255,200,120' }); } });
    },
    /** 埃及的砖场 */
    brick({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [330, 24, 20], hills: null }); E.skyline(v, now, 196);
      lens(v, 1, () => {
        flat(218, '#c99a62'); for (const [x, n] of [[-120, 5], [-60, 4], [330, 6], [392, 5], [450, 4]]) for (let r = 0; r < n; r++) for (let c = 0; c < 3; c++) box(x + c * 17 + (r % 2) * 4, 224 - r * 9, 16, 8, (r + c) % 2 ? '#a8734a' : '#96643f', 1);
        oval(108, 252, 74, 12, '#7a5238'); oval(108, 250, 64, 8.6, '#8c6044'); for (let r = 0; r < 2; r++) for (let n = 0; n < 6; n++) box(196 + n * 20 + r * 6, 252 + r * 11, 16, 7, '#8f5f3f', 1);
        const w = (o) => Math.sin(now * 2.2 + o); person('brother', 66, 250, { step: now * 3.4, lean: 0.34, nod: 0.3, h1: [16, -34] }); person('servant', 158, 252, { step: now * 3.4 + 2, lean: 0.4, nod: 0.3, h1: [18, -32], face: -1 });
        person('man', -34, 246, { lean: 0.85 + 0.1 * w(0), nod: 0.25, h1: [46, -14 + 6 * w(0)], h2: [40, -12 + 6 * w(0)] });
        // 背砖的人，监工在后面
        const b = Math.sin(now * 1.2) * 2; person('brother2', 238, 246, { lean: 0.62, nod: 0.32, step: p.stick > 0.3 ? null : now * 2.6, h1: [16, -52], face: 1 }); for (let r = 0; r < 3; r++) box(230 + b * 0.3 - r * 5, 157 - r * 9 + 12, 30, 8, r % 2 ? '#a8734a' : '#96643f', 1);
        const u = p.stick, tx = 306, ty = 246, hx = tx - lerp(18, 6, u), hy = ty - lerp(56, 112, u) + Math.sin(now * 2.4) * 2; limb([[hx, hy], [hx + lerp(-14, 26, u), hy - lerp(-36, 34, u)]], '#6d4128', 3.6); person('taskmaster', tx, ty, { face: -1, h1: [tx - hx, hy - ty], lean: -0.06 * u }); dust(262, now, 0.12, '250,226,180');
      });
    },
    /** 又好又宽的地方 */
    land({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [300, 34, 18], hills: ['#8fae9c', '#7fa070'], y: 180 });
      lens(v, 0.65, () => { ridge(202, 26, '#8ab068', 0.012, 2); for (let n = -6; n < 12; n++) S.tree(n * 74 + 20, 206 - 10 * Math.sin(n), 0.34, '#4f8a4a', '#3d7040'); });
      lens(v, 1, () => { flat(214, '#93b85f'); poly([[210, 214], [226, 214], [262, 240], [230, 262], [330, 400], [160, 400], [180, 262], [216, 238]], '#5fa6c4'); for (let n = 0; n < 7; n++) limb([[206 + n * 5, 246 + n * 13], [226 + n * 7, 246 + n * 13]], 'rgba(240,250,250,.6)', 1.6);
        S.wheat(-300, 120, 232, 26, now); for (const [x, y] of [[300, 236], [344, 250], [396, 238], [440, 252]]) sheep(x, y, 0.95, now, '#fbf5e6', x % 3 ? 1 : -1, 1); S.tree(372, 226, 1.05, '#5a9650', '#457c42'); S.tree(476, 232, 1.2, '#5a9650', '#457c42'); for (const [u, w] of [[-20, 74], [10, 84], [26, 66]]) oval(372 + u, 226 - w, 3.4, 4, '#d9483a'); for (let n = 0; n < 26; n++) { const x = -240 + RN[n] * 900; if (x > 150 && x < 330) continue; oval(x, 262 + RN[n + 30] * 40, 2.6, 2.2, n % 2 ? '#fbe08a' : '#f3a0a8'); } });
    },
    /** 从前那一夜：沙堆，跑掉的人 */
    past({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [318, 40, 13], hills: null }); lens(v, 0.3, () => { for (const [x, w, h] of [[20, 74, 62], [96, 50, 42]]) poly([[x - w, 204], [x, 204 - h], [x + w, 204]], '#262a55'); });
      lens(v, 0.6, () => { box(-1500, 196, 3400, 200, '#2c2f58'); for (const [x, k] of [[-70, 0.8], [-10, 0.9], [60, 0.7]]) house(x, 206, k, RN[Math.round(k * 10)] > 0.5 ? 1 : 0, '#3f3f68', '#33335a'); });
      lens(v, 1, () => { flat(218, '#4a4570'); poly([[60, 246], [84, 234], [112, 229], [142, 234], [168, 246]], '#645c86'); limb([[84, 235], [112, 230], [140, 235]], '#7a719a', 2); limb([[132, 252], [186, 246]], '#8a5a44', 3.6); const x = lerp(196, 300, p.run); for (let n = 0; n < 7; n++) if (200 + n * 14 < x - 16) oval(200 + n * 14, 250 + (n % 2) * 4, 4, 1.7, '#353158'); person('mosesyoung', x, 248, { step: now * 9, lean: 0.26, h1: [24, -58] }); });
    },
    /** 将来：百姓在这座山下敬拜 */
    later({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [120, 104, 18], hills: null }); horeb(v, ['#a9707a', '#bd848a', '#8d5a6c']); lens(v, 0.55, () => ridge(206, 14, '#9a6468', 0.016, 2)); S.above(250, 150, 0.6 * p.crowd, now);
      lens(v, 1, () => { flat(206, '#d3a06c'); for (let r = 0; r < 6; r++) for (let n = 0; n < 26; n++) { const u = ramp(p.crowd, r * 0.1, 0.5 + r * 0.1), k = 0.8 + r * 0.16, x = -150 + n * 28 + (r % 2) * 13 + RN[n + r * 26] * 8; if (r < 2 && Math.abs(x - 222) < 44) continue; fade(u, () => crowdDot(x, 216 + r * 13 + (1 - u) * 8, k, COL[(n + r * 5) % 6], 0.75)); } S.altar(222, 224, 0.75, now, 22 * p.crowd); });
    },
    /** 以色列人的屋里：他们在问，摩西站着；light 时光照下来 */
    elders({ now, p }) {
      const v = cam(p, now); S.wash(['#4a3240', '#8a5a48']); lens(v, 0.8, () => { box(96, 74, 36, 40, '#202a56', 3); oval(114, 90, 4, 4, '#f1ecd8'); for (let n = 0; n < 26; n++) box(-300 + RN[n] * 1000, 10 + RN[n + 30] * 180, 28, 4, 'rgba(50,26,30,.2)', 1); for (const x of [340, 372]) S.jar(x, 212, 0.7); limb([[-1500, 24], [1900, 24]], '#3a262e', 8); });
      lens(v, 1, () => { flat(214, '#7a5040'); glow(190, 222, 190, 0.5, '255,190,110'); S.oil(196, 246, 1.3, now); const q = (o) => Math.sin(now * 2 + o) * 3 * p.ask;
        person('woman', 52, 230, { k: 0.96, nod: -0.06 }); person('man2', 88, 230, { k: 0.98, nod: -0.06, h1: p.ask > 0.4 ? [30, -62 + q(1)] : undefined }); seated('brother2', 152, 240, 1, { nod: -0.18 }); seated('elder', 66, 254, 1, { nod: -0.2, h1: p.ask > 0.4 ? [34, -46 + q(0)] : undefined }); seated('elder2', 118, 256, 1, { nod: -0.2, h1: p.ask > 0.4 ? [32, -42 + q(2)] : undefined });
        if (p.light > 0.02) S.above(292, 200, p.light * 0.8, now); limb([[270, 250], [270, 152]], '#8a5a34', 3); person('mosesold', 290, 248, { face: -1, nod: 0.12, h1: p.light > 0.5 ? [30, -66] : [12, -52], h2: [20, -52] }); });
    },
    /** 一代传一代：手里的火把一路亮过去 */
    gens({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { hills: ['#5f4470', '#4b355e'] });
      lens(v, 1, () => { flat(222, '#6a4660'); ['abraham', 'isaacold', 'jacobold', 'josephlord', 'woman2', 'mosesold', 'woman', 'man2', 'child', 'brother', 'child'].forEach((w, i) => { const x = -20 + i * 58, k = w === 'child' ? 0.7 : 1, hx = x + 23 * k, hy = 246 - 64 * k; limb([[hx, hy + 8], [hx + 2, hy - 18]], '#7a4a2c', 3.4); blaze(hx + 2, hy - 16, 11, 20, now + i); person(w, x, 246, { k, h1: [23, -64], nod: -0.04 }); }); });
    },
    /** 去求法老 */
    court({ now, p }) {
      const v = cam(p, now); X.palace(v, now);
      lens(v, 1, () => { person('guard', 200, 236, { face: -1 }); limb([[184, 240], [184, 122]], '#8a5a34', 3); person('pharaoh', PALACE.seat, PALACE.dais, { face: p.no > 0.5 ? 1 : -1, sit: 1, seat: PALACE.sitH, nod: -0.1, h1: p.no > 0.5 ? undefined : [26, -46] }); limb([[158, 252], [158, 154]], '#8a5a34', 3); person('mosesold', 136, 250, { h1: [34, -62], h2: [22, -52], nod: -0.05 }); person('elder', 92, 252, { nod: 0.12 }); person('elder2', 56, 250, { nod: 0.12 }); person('man', 18, 252, { nod: 0.15 }); });
    },
    /** 关着的大门 */
    gate({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { hills: null });
      lens(v, 0.9, () => { box(-1500, 62, 3400, 400, '#b07a52'); for (let r = 0; r < 9; r++) for (let n = -16; n < 26; n++) box(n * 62 + (r % 2) * 31, 70 + r * 18, 58, 15, (n + r) % 3 ? 'rgba(90,50,40,.10)' : 'rgba(90,50,40,.18)', 1); for (let n = -20; n < 32; n++) box(n * 48, 48, 28, 16, '#b07a52'); for (const x of [84, 316]) { poly([[x - 42, 232], [x - 32, -8], [x + 32, -8], [x + 42, 232]], '#c98f60'); box(x - 40, -20, 80, 14, '#e0ac74', 2); E.frieze(x - 34, x + 34, 10, 0.9); S.banner(x, -18, 46, '#b8433a', now); } box(122, 24, 156, 210, '#e0ac74'); box(134, 40, 132, 194, '#5f3a2a'); box(137, 42, 62, 192, '#7f5036'); box(201, 42, 62, 192, '#764a32'); for (const y of [70, 128, 186]) { box(137, y, 126, 7, '#f0b451', 1); for (let n = 0; n < 8; n++) oval(145 + n * 15.6, y + 3.5, 2, 2, '#8a5a2a'); } box(150, 142, 100, 12, '#4a2a20', 2); });
      lens(v, 1, () => { flat(232, '#a8714e'); person('mosesold', 200, 262, { k: 0.62, nod: -0.25 }); limb([[214, 264], [214, 204]], '#8a5a34', 2.2); person('elder', 172, 264, { k: 0.6, nod: -0.2 }); person('elder2', 148, 262, { k: 0.6, nod: -0.2 }); });
    },
    /** 奇事临到埃及：天暗下来，光从上面落在河上 */
    strike({ now, p }) {
      const v = cam(p, now), d = p.dark; S.wash(['#4a6a90', '#a9b0a4', '#e6cf9c']); fade(d, () => S.wash(['#0d0f22', '#3a2338', '#8a4a3c'])); E.skyline(v, now, 196);
      lens(v, 0.62, () => { for (const [x, k] of [[-90, 0.9], [-20, 1], [54, 0.8], [330, 0.9], [404, 1.05], [470, 0.8]]) house(x, 222, k, 0); }); lens(v, 1, () => { flat(222, '#b0834f'); for (const [x, k] of [[-30, 1], [96, 0.8], [330, 1.1], [450, 0.9]]) palm(x, 246, k, now * (1 + 3 * d)); });
      if (d > 0.01) { g.fillStyle = `rgba(16,10,34,${0.5 * d})`; g.fillRect(-1600, -900, 3800, 2400); lens(v, 0.4, () => { for (let n = 0; n < 16; n++) { const x = -260 + n * 62 + Math.sin(now * 0.4 + n) * 12; oval(x, 6 + (n % 3) * 15, 62, 25, n % 2 ? `rgba(34,26,56,${d})` : `rgba(50,36,70,${d})`); } }); S.above(206, 214, 1.1 * d, now); glow(206, 204, 120, 0.6 * d, '255,226,170'); for (let n = 0; n < 22; n++) { const u = (((RN[n] + now * 0.5) % 1) + 1) % 1, x = -200 + u * 800, y = 90 + RN[n + 30] * 160; limb([[x, y], [x + 34, y + 5]], `rgba(240,220,190,${0.4 * d * Math.sin(Math.PI * u)})`, 2); } }
    },
    /** 走的那一天：埃及邻居把银器、金器、衣服交到她们手里 */
    leave({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [330, 96, 17], hills: ['#c79a86', '#b8876a'] });
      lens(v, 0.8, () => { for (const [x, k] of [[-60, 1], [30, 1.1], [420, 1]]) house(x, 218, k); }); lens(v, 1, () => { flat(218, '#c99a6a'); house(92, 236, 1.6, 1); person('egyptwoman', 150, 246, { h1: [36, -54 + Math.sin(now * 1.6)], h2: [32, -50], lean: 0.08 }); glow(194, 186, 40, 0.5, '255,230,160'); put(196, 200, 1, () => { poly([[-11, -14], [11, -14], [6, 0], [-6, 0]], '#e6eef6'); oval(0, -14, 11, 3, '#9fb0c2'); oval(-2, -17, 5, 3.4, '#f7c95a'); oval(4, -17, 4, 3, '#ffd97a'); });
        person('woman2', 238, 247, { face: -1, h1: [34, -52], h2: [32, -48] }); person('child', 278, 250, { k: 0.72, face: -1, h1: [6, -80] }); const n = 250 - 0.72 * 74; limb([[270, n], [276, n + 5], [283, n + 1]], '#f7c95a', 3); oval(276, n + 7, 2.6, 2.6, '#fff0b0'); person('child', 306, 251, { k: 0.6, face: -1 }); limb([[299, 206], [305, 210], [311, 207]], '#e6eef6', 2.6); poly([[338, 250], [346, 222], [372, 220], [380, 250]], '#b98d5a'); box(344, 214, 32, 9, '#b8433a', 3); box(347, 206, 26, 9, '#5a8a94', 3); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
