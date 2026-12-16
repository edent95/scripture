// 从 door-80-app src/film/ch6/index.js 同步，不要在这里改。《第八十扇门》保留所有权利，不在本站 CC BY 4.0 之内。
import { inside } from '../ch1/street.js';
import { SKIN } from '../kit.js';
import { chapter, go, part } from '../shots.js';
import { drawer, ease, lerp, pencil, ramp, road, seeded, sheet, van } from '../props.js';
import { aunt, pig, shade, sitter, stander, storyHand } from './people.js';
import { bag, bigHouse, chair, cupboard, field, home, lane, oldDoor, photo, tin } from './places.js';

// 第六章。讲故事的人只画那一只抬起来的手；故事里的父亲和两个儿子是听众头上的影子戏，只演字已经讲到的。怎么写见 ../shots.js
const SHEET = [36, 270, 330, 260];
const SKY = [0, 280, 390, 260];
const T = { no: { zh: '没有回来的人，\n就是不要我们了', en: 'People who don’t come back\ndon’t want us' } };
const GRAY = '#fdfdfd';
const dim = (k, a) => { if (a > 0) k.box(-300, -100, 1000, 1100, `rgba(16,14,36,${a})`); };
/** 林未朝左站（镜像） */
const weiL = (k, c, x, y, o = {}) => k.at(x, y, () => c.wei(0, 0, o), -1, 1);
const FOLD = { hug: 1, arm: -0.5 };

/** 店里（ch1 的店内景），over 里的 x 是世界坐标：画面 x + 250 */
const shop = (k, c, now, over) => inside(k, c, { cam: 250, wx: 284, walk: 0, look: -1, dust: 0, klook: 0, sew: 0, point: 0, empty: 1, alone: 1, over }, now);
const keeperUp = (k, c, x, y, o = {}) => { k.box(x - 24, y - 62, 48, 50, '#3f5a70', 8); for (const a of [-11, 11]) { k.box(x + a - 6, y - 20, 12, 18, '#c98f68'); k.box(x + a - 8, y - 5, 18, 6, '#2d2230', 3); } c.keeper(x, y - 50, o); };
/** 蹲着给门铰链上油的店主，手伸向右边 */
function keeperLow(k, c, x, y, s) {
  k.box(x - 30, y - 28, 64, 28, '#3f5a70', 12); for (const a of [-20, 18]) k.box(x + a - 8, y - 6, 20, 7, '#2d2230', 3);
  c.keeper(x, y - 22, { look: 1, point: 1 });
  const hx = x + 88, hy = y - 84; k.box(hx - 8, hy - 6, 16, 18, '#8a8f99', 3); k.line([[hx + 6, hy - 2], [hx + 18, hy - 10]], '#8a8f99', 3);
  const q = (s * 0.8) % 1; k.fade(1 - q * 0.6, () => k.dot(hx + 19, hy - 8 + q * 40, 2.6, '#e8c86a'));
}

/** 空地上的听众。story 上面那块淡光；up 那只手；shadow 影子戏 */
const SEAT = [[95, 702, 1, '#8a7560'], [140, 710, 1.05, '#7d6b5a'], [188, 700, 1, '#94806a'], [232, 712, 1.05, '#7a6656'], [116, 748, 1.12, '#86705c'], [206, 752, 1.12, '#7f6a58']];
function crowd(k, c, s, now, { story = 1, up = 1, shadow, wei = FOLD, wx = 352, tight = 0, nod = 0, bow = 0, wipe = 0 } = {}) {
  field(k, now, { story }); shadow?.();
  for (const [x, z] of [[30, 0.82], [262, 0.8], [306, 0.84]]) stander(k, x, 650, z, { col: '#cfc6b4', face: x < 195 ? 1 : -1 });
  storyHand(k, 168, 650, up, now);
  for (const [x, y] of [[150, 726], [250, 730]]) { k.shape(() => k.g.ellipse(x, y, 18, 5, 0, 0, 7), '#8a6a4a'); k.shape(() => k.g.ellipse(x, y - 4, 10, 5, 0, 0, 7), '#d9a55a'); }
  SEAT.forEach(([x, y, z, col], i) => sitter(k, x, y, z, { col, bow: i === 2 ? bow : 0, wipe: i === 2 ? wipe : 0, eat: i === 3 ? Math.max(0, Math.sin(now * 1.4)) * 0.6 : 0 }));
  stander(k, 26, 748, 1.05, { face: 1, tight: 0.4 });
  stander(k, 306, 752, 1.08, { face: -1, tight, nod });
  if (wei) weiL(k, c, wx, 760, { look: 1, ...wei });
}

/** 一本摊开的书，右页翻过去 turn 0–1 */
function book(k, turn) {
  const { box, line, shape, g } = k;
  box(-60, -60, 560, 960, '#3a271f'); k.glow(195, 560, 280, 0.3);
  box(55, 470, 280, 190, 'rgba(0,0,0,.25)', 4); box(50, 462, 145, 190, '#f4efe4', 3); box(195, 462, 145, 190, '#f7f3ea', 3);
  for (let i = 0; i < 9; i++) { line([[66, 490 + i * 17], [178 - (i % 3) * 18, 490 + i * 17]], '#b7b0a2', 3); line([[212, 490 + i * 17], [322 - (i % 4) * 14, 490 + i * 17]], '#b7b0a2', 3); }
  const w = 145 * Math.cos(Math.PI * ease(turn)), lift = 10 * Math.sin(Math.PI * turn);
  if (turn > 0) shape(() => { g.moveTo(195, 462); g.lineTo(195 + w, 462 - lift); g.lineTo(195 + w, 652 - lift); g.lineTo(195, 652); g.closePath(); }, w > 0 ? '#ece6d8' : '#fbf7ee');
  line([[195, 462], [195, 652]], '#d9d0bd', 3);
}

/** 叠在行李箱上的香菇：n 袋；fall 0–1 滑下来；two 两排；skip 那一袋拿走了 */
function stack(k, n, { fall = 0, two = false, wob = 0, skip = -1 } = {}) {
  const r = seeded(17);
  for (let i = 0; i < n; i++) {
    const dx = r() * 90 - 20, rot = (r() - 0.5) * 2, fy = r() * 8;
    if (i === skip) continue;
    const col = two ? i % 2 : 0, row = two ? Math.floor(i / 2) : i, x = two ? 196 + col * 26 : 209 + Math.sin(wob + i * 0.5) * i * 0.8, y = 592 - row * 17, f = ease(fall);
    bag(k, x + dx * f, lerp(y, 692 - fy, f), rot * f + (two ? 0 : Math.sin(wob + i) * 0.03 * i));
  }
}

export const { film: CH6, beats: BEATS6 } = chapter([
  [
    { at: { zh: '姑姑回来三天了', en: 'Wei’s aunt had been home for three days' }, dur: 3.5, view: [0, 470, 390, 290], draw: (k, c, s, now) => { home(k, now, { incense: 0 }); c.dad(96, 736, { turn: 0 }); aunt(k, 300, 736, { back: 1 }); c.wei(196, 742, { look: Math.sin(s * 1.8) }); } },
    { at: { zh: '他抱了一个枕头和一条被单', en: 'he had fetched a pillow and a sheet' }, dur: 5, view: [0, 470, 390, 290], draw: (k, c, s, now) => { const down = s > 2.4; home(k, now, { incense: 0, pillow: down ? 1 : 0, smoke: 0 }); const x = s < 2.6 ? lerp(-40, 120, ease(s / 2.2)) : lerp(120, -80, ease((s - 3) / 1.8)); c.dad(x, 736, { turn: 1, cup: 0 }); if (!down) k.box(x - 24, 606, 48, 24, '#f2ead9', 6); dim(k, 0.4); } },
    { at: { zh: '吃饭的时候，姑姑说', en: 'At dinner her aunt said' }, dur: 3.5, view: [30, 540, 330, 190], draw(k, c, s) {
      const { box, shape, line, dot, g } = k; box(-60, -60, 560, 960, '#2f6670'); box(-60, 560, 560, 400, '#8d6a52');
      for (const x of [80, 316]) { shape(() => g.ellipse(x, 640, 40, 12, 0, 0, 7), '#fbf5ea'); shape(() => g.ellipse(x, 634, 30, 7, 0, 0, 7), '#ffffff'); }
      const t = ease(part(s, 0.6, 2.4)), x = lerp(132, 248, t); box(x - 10, 600, 20, 46, '#3a2018', 4); box(x - 5, 586, 10, 16, '#3a2018', 2); box(x - 10, 616, 20, 12, '#d7483c', 2);
      const hx = lerp(30, x - 30, t); line([[-60, 720], [hx - 16, 676]], '#f6bd3b', 26); dot(hx, 668, 12, SKIN); line([[hx + 4, 662], [x - 12, 640]], SKIN, 7);
      const ax = lerp(350, 300, ramp(s, 2.4, 3.2)); line([[450, 720], [ax, 676]], '#3f8a8c', 24); dot(ax - 8, 672, 11, SKIN);
    } },
    { at: { zh: '香茅她也不浇了', en: 'She had stopped watering the lemongrass' }, dur: 3.5, view: [0, 470, 390, 270], draw: (k, c, s, now) => { lane(k, now, { dusk: 0.75 }); aunt(k, 176, 734, { back: 1 }); c.wei(46, 684, { look: 1 - ramp(s, 1.6, 2.4) * 1.6 }); } },
    { at: { zh: '那个人在阿嬷的照片前面点香', en: 'that person lit incense in front of Ah Ma’s photograph' }, dur: 4.5, view: [0, 430, 300, 320], draw: (k, c, s, now) => { home(k, now, { incense: ramp(s, 0.6, 1.8) }); aunt(k, 96, 744, { back: 1, arm: 0.8 * (1 - ramp(s, 1.8, 2.4)), shake: s > 2.4 ? Math.sin(now * 24) * ramp(s, 2.4, 3) : 0 }); } },
    { at: { zh: '「阿嬷出殡的时候，你在哪里？」', en: '“Where were you when they buried Ah Ma?”' }, dur: 3, view: [0, 470, 390, 290], draw: (k, c, s, now) => { home(k, now); aunt(k, 96, 744, { back: s < 1.2 ? 1 : 0, look: 1 }); weiL(k, c, lerp(340, 290, ease(s / 0.9)), 742, { look: 1, walk: go(s, 0, 0.9) }); } },
    { at: { zh: '是爸爸。他站在厨房门口', en: 'It was her father. He was in the kitchen doorway' }, dur: 3.5, view: [30, 460, 340, 290], draw(k, c, s, now) {
      const { box, glow } = k; box(-60, -60, 560, 760, '#2f6670'); box(-60, 700, 560, 260, '#7c4f38'); box(138, 456, 116, 248, '#4a3328', 3); box(144, 462, 104, 242, '#e7d6a8'); for (let y = 500; y < 700; y += 30) k.line([[144, y], [248, y]], '#d6c493', 2); glow(196, 600, 150, 0.35);
      c.dad(196, 736, { turn: 1, cup: 0, look: 0.2 }); for (const [x, y, d] of [[232, 654, 0], [188, 628, 0.5]]) { const q = (now * 0.9 + d) % 1; k.fade(1 - q, () => k.dot(x, y + q * 50, 2.8, '#a9d8f5')); }
      aunt(k, 50, 744, { look: 1 }); weiL(k, c, 330, 744, { look: 1 - 0.8 * ramp(s, 1.4, 2.2) });
    } },
    { at: { zh: '她穿上拖鞋就出去了', en: 'Then she put on her slippers and went out' }, dur: 3.5, view: [0, 470, 390, 290], draw: (k, c, s, now) => { home(k, now); aunt(k, 96, 744, { look: 1 }); c.wei(lerp(250, 440, ease((s - 0.4) / 2.8)), 742, { look: 1, walk: go(s, 0.4, 3.2) }); } },
  ],
  [
    { at: { zh: '拿一个小油壶', en: 'crouching beside one of the doors with a little oil can' }, dur: 4.5, view: [40, 320, 330, 300], draw: (k, c, s, now) => shop(k, c, now, () => { k.box(444, 360, 140, 240, '#3a271f'); oldDoor(k, 460, 592, { gap: 0.3, now }); keeperLow(k, c, 360, 600, s); }) },
    { at: { zh: '林未抓起铅笔', en: 'Wei snatched up the pencil' }, dur: 1.5, view: SHEET, draw: (k, c, s) => { sheet(k); const t = ease(s / 0.8); pencil(k, lerp(300, 92, t), lerp(492, 396, t)); } },
    { at: { zh: '没有回来的人，就是不要我们了。', en: 'People who don’t come back don’t want us.' }, flow: 1, dur: 2.8, view: SHEET, draw: (k, c, s) => { const t = part(s, 0.1, 2.5), half = t < 0.5, q = half ? t * 2 : t * 2 - 1; k.at(Math.sin(s * 13) * 2 * (t < 1 ? 1 : 0), 0, () => { sheet(k); pencil(k, lerp(110, 290, q), (half ? 392 : 436) + Math.sin(s * 30) * 4); }); }, ink: (s) => ({ t: T.no, n: part(s, 0.1, 2.5), sink: 0, y: 404, size: 0.8 }) },
    { at: { zh: '字沉下去了。', en: 'The words sank.' }, flow: 1, dur: 3.5, view: SHEET, draw: (k, c, s) => { sheet(k); pencil(k, 300, lerp(450, 500, ease(s))); for (const i of [0, 1, 2]) { const q = part(s, 0.6 + i * 0.4, 2.4 + i * 0.4); if (q > 0 && q < 1) k.fade(1 - q, () => k.shape(() => k.g.ellipse(195, 410, 20 + q * 118, 6 + q * 40, 0, 0, 7), null, '#b9c6d8', 3)); } }, ink: (s) => ({ t: T.no, n: 1, sink: ramp(s, 0.4, 3), y: 404, size: 0.8 }) },
    { at: { zh: '女人带她去的，就是刚才上油的那一扇', en: 'The door the woman took her to was the one she had just been oiling' }, dur: 4, view: [30, 330, 340, 430], draw: (k, c, s, now) => shop(k, c, now, () => { k.box(444, 360, 140, 240, '#3a271f'); oldDoor(k, 460, 592, { gap: 0.3 + 0.15 * ramp(s, 2.2, 3.4), now }); keeperUp(k, c, lerp(380, 420, ease(s / 1.6)), 724, { look: 1, point: ramp(s, 1.4, 2) }); c.wei(lerp(300, 350, ease(s / 1.8)), 740, { look: 1, walk: go(s, 0, 1.7) }); }) },
  ],
  [
    { at: { zh: '里面是白天，一片空地', en: 'Inside it was daytime, on a patch of open ground' }, dur: 4, view: [0, 520, 390, 250], draw: (k, c, s, now) => crowd(k, c, s, now, { story: 0, up: 0, wei: { look: 1, walk: go(s, 0.2, 3.2) }, wx: lerp(440, 352, ease((s - 0.2) / 3)) }) },
    { at: { zh: '林未来得晚', en: 'Wei had arrived late' }, dur: 3, view: [200, 560, 190, 210], draw: (k, c, s, now) => crowd(k, c, s, now, { story: 0, up: 0, wei: { look: 1, hug: ramp(s, 0.8, 1.8), arm: -0.5 * ramp(s, 0.8, 1.8) } }) },
    { at: { zh: '讲故事的人在最里面', en: 'The one telling the story was right in the middle' }, dur: 3.5, view: [60, 500, 300, 270], draw: (k, c, s, now) => crowd(k, c, s, now, { story: ramp(s, 1.4, 3), up: ramp(s, 0.6, 2) }) },
    { at: { zh: '「有一个人有两个儿子。」', en: '“A certain man had two sons.”' }, dur: 3.5, view: [0, 300, 390, 460], draw: (k, c, s, now) => crowd(k, c, s, now, { shadow: () => { shade(k, 195, 470, 1.15, { kind: 'father', a: ramp(s, 0.2, 1.2) }); shade(k, 140, 474, 1.1, { kind: 'old', a: ramp(s, 1, 2) }); shade(k, 250, 474, 1.1, { kind: 'young', a: ramp(s, 1.6, 2.6) }); } }) },
    { at: { zh: '小儿子去跟爸爸说', en: 'The younger one went to his father' }, dur: 6, view: SKY, draw: (k, c, s, now) => crowd(k, c, s, now, { shadow: () => { const t = ease((s - 2.2) / 3.4); shade(k, 195, 470, 1.15, { kind: 'father', arms: s > 0.8 && s < 2 ? 'hold' : 'down' }); shade(k, 140, 474, 1.1, { kind: 'old' }); shade(k, lerp(232, 372, t), lerp(474, 440, t), lerp(1.1, 0.55, t), { kind: 'young', bag: s > 1.6 ? 1 : 0, walk: go(s, 2.2, 5.6), a: 1 - 0.4 * t }); } }) },
    { at: { zh: '后来的事，林未听得很痛快', en: 'Wei enjoyed the next bit a great deal' }, dur: 5, view: SKY, draw: (k, c, s, now) => crowd(k, c, s, now, { shadow: () => { for (const [x, y, z, p] of [[110, 470, 1, 0], [170, 480, 0.9, 1], [300, 474, 1.05, 2]]) pig(k, x + Math.sin(now * 0.6 + p) * 6, y, z, now + p); shade(k, 236, 478, 1.1, { kind: 'young', sit: s > 2.6 ? 1 : 0, bow: 0.6, walk: s < 2.2 ? s : 0 }); } }) },
    { at: { zh: '「于是他起来，到他父亲那里去', en: '“And he got up and came to his father' }, dur: 8, view: SKY, draw: (k, c, s, now) => crowd(k, c, s, now, { shadow: () => {
      const meet = 4.6, near = ease(s / meet), son = s < meet ? lerp(360, 236, near) : 236, z = s < meet ? lerp(0.55, 1.1, near) : 1.1, fx = s < 2.4 ? 110 : lerp(110, 214, ease((s - 2.4) / (meet - 2.4)));
      shade(k, son, lerp(440, 474, s < meet ? near : 1), z, { kind: 'young', walk: s < meet ? s : 0, dir: -1, bow: 0.3 });
      shade(k, fx, 470, 1.15, { kind: 'father', walk: s > 2.4 && s < meet ? s : 0, run: s < meet ? ramp(s, 2.4, 3) : 0, arms: s > meet - 0.6 ? 'out' : 'down' });
    } }) },
    { at: { zh: '有一个低下头，用手背擦脸', en: 'one put his head down and wiped his face' }, dur: 3.5, view: [60, 560, 240, 210], draw: (k, c, s, now) => crowd(k, c, s, now, { story: 0.6, bow: ramp(s, 0.3, 1), wipe: Math.sin(Math.PI * part(s, 0.8, 2.8)), shadow: () => { shade(k, 214, 470, 1.15, { kind: 'father', arms: 'out', a: 0.6 }); shade(k, 236, 474, 1.1, { kind: 'young', dir: -1, a: 0.6 }); } }) },
  ],
  [
    { at: { zh: '「那时大儿子正在田里。」', en: '“Now his older son was in the field.”' }, dur: 3.5, view: SKY, draw: (k, c, s, now) => crowd(k, c, s, now, { shadow: () => { bigHouse(k, now, 250, 474); shade(k, 110, 474, 1.1, { kind: 'old', hoe: 1, bow: 0.3 + 0.3 * Math.abs(Math.sin(s * 1.6)) }); } }) },
    { at: { zh: '大儿子做完工回来', en: 'The older son came in from work' }, dur: 4.5, view: SKY, draw: (k, c, s, now) => crowd(k, c, s, now, { shadow: () => { bigHouse(k, now, 250, 474, { music: ramp(s, 1.6, 2.6) }); shade(k, lerp(110, 206, ease(s / 2.4)), 474, 1.1, { kind: 'old', walk: go(s, 0, 2.4) }); } }) },
    { at: { zh: '「大儿子就生气，不肯进去。」', en: '“But he was angry and was not willing to go in.”' }, dur: 3, view: [0, 300, 390, 470], draw: (k, c, s, now) => crowd(k, c, s, now, { wei: { look: 1, hug: 1, arm: -0.5 - 0.2 * ramp(s, 1, 1.8) }, shadow: () => { bigHouse(k, now, 250, 474, { music: 1 }); shade(k, 206, 474, 1.1, { kind: 'old', arms: s > 0.6 ? 'fold' : 'down', dir: s > 0.6 ? -1 : 1 }); } }) },
    { at: { zh: '「他父亲出来劝他。」', en: '“And his father came out and was pleading with him.”' }, dur: 4.5, view: SKY, draw: (k, c, s, now) => crowd(k, c, s, now, { shadow: () => { bigHouse(k, now, 250, 474, { music: 1 }); shade(k, 206, 474, 1.1, { kind: 'old', arms: 'fold', dir: -1 }); const t = ease(s / 2.6); shade(k, lerp(306, 248, t), 474, 1.15, { kind: 'father', dir: -1, walk: go(s, 0, 2.6), a: ramp(s, 0, 0.6), arms: s > 2.6 ? 'out' : 'down' }); } }) },
    { at: { zh: '林未听着听着，听到的是爸爸', en: 'As she listened, it turned into Dad that Wei was hearing' }, dur: 4.5, view: [0, 470, 390, 280], draw: (k, c, s, now) => { const t = ease(s / 4.2); road(k, now, { day: 0.5, cam: 260 * t }); van(k, c, 150, 722, { roll: -8 * t, rider: 1, lights: 0.6 }); dim(k, 0.15); } },
    { at: { zh: '阿嬷每个月晒香菇', en: 'Every month Ah Ma dried mushrooms' }, dur: 4, view: [40, 500, 320, 250], draw(k, c, s, now) {
      lane(k, now, { dusk: 0 }); const { box, shape, dot, g } = k; box(204, 660, 10, 46, '#8f6348'); box(286, 660, 10, 46, '#8f6348'); shape(() => g.ellipse(250, 656, 66, 14, 0, 0, 7), '#c9a46c'); shape(() => g.ellipse(250, 652, 58, 10, 0, 0, 7), '#b8925c');
      const n = Math.floor(14 * part(s, 0.6, 3.4)), r = seeded(5); for (let i = 0; i < n; i++) { const x = 206 + r() * 88, y = 646 + r() * 10; dot(x, y, 5, '#6b4a32'); dot(x, y - 1.5, 2.5, '#8a6648'); }
      c.ahma(150, 732, { look: 1, nod: 0.4 + 0.2 * Math.sin(s * 3) });
    } },
    { at: { zh: '那只手放下去了。声音停了。', en: 'The hand went down. The voice stopped.' }, dur: 4.5, view: [0, 300, 390, 470], draw: (k, c, s, now) => crowd(k, c, s, now, { up: 1 - ramp(s, 0.3, 1.6), story: 1 - 0.5 * ramp(s, 1.4, 3.6), shadow: () => { bigHouse(k, now, 250, 474, { music: 1 - ramp(s, 1.2, 2.6) }); k.fade(1 - 0.5 * ramp(s, 1.4, 3.6), () => { shade(k, 206, 474, 1.1, { kind: 'old', arms: 'fold', dir: -1 }); shade(k, 248, 474, 1.15, { kind: 'father', dir: -1, arms: 'out' }); }); } }) },
    { at: { zh: '她自己也还抱着手', en: 'She still had her own arms folded' }, dur: 3, view: [210, 560, 180, 210], draw: (k, c, s, now) => crowd(k, c, s, now, { up: 0, story: 0.5, tight: 1, wei: { look: 0.3, hug: 1, arm: -0.7 + 0.06 * Math.sin(now * 14) } }) },
  ],
  [
    { at: { zh: '铰链上的油还没有干', en: 'The oil on the hinges hadn’t dried' }, dur: 3, view: [60, 380, 270, 300], draw(k, c, s, now) {
      const { box, line, dot, glow } = k; box(-60, -60, 560, 960, '#3a271f'); box(170, -60, 300, 1000, '#6b4b34'); for (let x = 220; x < 460; x += 60) line([[x, -60], [x, 900]], '#5a3c2a', 4); box(150, -60, 20, 1000, '#241712');
      for (const y of [420, 640]) { box(120, y, 110, 46, '#2d2a2a', 4); for (const a of [140, 200]) dot(a, y + 23, 6, '#4a4646'); box(166, y - 6, 14, 58, '#3a3636', 6); }
      const q = ramp(s, 0.4, 2.6); glow(173, 430 + q * 30, 26, 0.7, '255,236,180'); dot(173, 430 + q * 30, 4.5, '#ffe6a0'); dot(171, 428 + q * 30, 1.6, '#ffffff'); glow(176, 650, 20, 0.4 + 0.2 * Math.sin(now * 2), '255,236,180');
    } },
    { at: { zh: '柜台上，那行字浮回来了', en: 'On the counter, the line had come back' }, dur: 4.5, view: SHEET, hand: { rub: 0 }, draw: (k, c, s) => { const t = part(s, 0.2, 4); sheet(k, { gray: t }); k.fade(1 - ramp(s, 4, 4.5), () => pencil(k, 195 + Math.sin(s * 8) * 110, lerp(310, 486, t))); }, ink: (s) => ({ t: T.no, n: 1, a: part(s, 1.3, 3), sink: 0, y: 404, color: GRAY, size: 0.8 }) },
    { at: { zh: '女人拉开最底下那一层', en: 'The woman pulled out the bottom one' }, dur: 4, view: [30, 470, 330, 270], draw: (k, c, s) => drawer(k, ramp(s, 0.2, 1.4), 1, { low: true, paper: part(s, 1.8, 3.2) }) },
    { at: { zh: '林未走到门口，又转回来', en: 'Wei got as far as the door of the shop and came back' }, dur: 4, view: [0, 440, 390, 320], draw: (k, c, s, now) => shop(k, c, now, () => { keeperUp(k, c, 380, 724, { look: 1 }); const out = s < 2 ? ease(s / 2) : 1 - ease((s - 2.4) / 1.4) * 0.6; if (s < 2.2) c.wei(lerp(440, 590, out), 740, { look: 1, walk: go(s, 0, 2) }); else weiL(k, c, lerp(440, 590, out), 740, { look: 1, walk: go(s, 2.4, 3.8) }); }) },
    { at: { zh: '「那一页翻过去，」女人说', en: '“You turn the page,” said the woman' }, dur: 3.5, view: [40, 440, 310, 240], draw: (k, c, s) => book(k, ramp(s, 0.6, 2.6)) },
  ],
  [
    { at: { zh: '照片前面那三支香还没有烧完', en: 'the three sticks of incense in front of the photograph' }, dur: 3.5, view: [0, 430, 390, 320], draw: (k, c, s, now) => { home(k, now, { incense: 0.55 }); weiL(k, c, lerp(430, 330, ease(s / 2.4)), 742, { look: 1, walk: go(s, 0, 2.4) }); } },
    { at: { zh: '林未搬了椅子进厨房', en: 'Wei carried a chair into the kitchen' }, dur: 4.5, view: [60, 220, 300, 500], draw: (k, c, s) => { cupboard(k, ramp(s, 2.2, 3.4)); chair(k, 150); const up = ramp(s, 0.3, 1.3); c.wei(lerp(100, 182, up), lerp(700, 626, up), { look: 1, walk: go(s, 0.3, 1.3), arm: 0.7 * ramp(s, 1.5, 2.3), up: 2.4 * ramp(s, 1.5, 2.3) }); } },
    { at: { zh: '柜子最里面有一个饼干铁罐', en: 'At the very back of the cupboard was a biscuit tin' }, dur: 4.5, view: [40, 420, 310, 260], draw: (k, c, s) => { k.box(-60, -60, 560, 960, '#241712'); k.box(-60, 620, 560, 300, '#3a271f'); k.glow(195, 560, 240, 0.25); tin(k, 195, 600, ramp(s, 1.4, 2.8), 1.5); } },
    { at: { zh: '她还在生气。这个没有变', en: 'She was still angry. That hadn’t changed' }, dur: 8, view: [80, 450, 250, 290], hand: { hint: { zh: '把香菇一袋一袋叠上去', en: 'Stack the bags, one by one' }, dur: 8, from: [150, 650], to: [210, 540] }, draw: (k, c, s, now) => {
      home(k, now, { incense: 0.5 }); const n = s < 3.4 ? Math.floor(1 + 6 * part(s, 0.2, 3.2)) : s < 4.4 ? 7 : Math.min(11, Math.floor(1 + 11 * part(s, 4.6, 7.6)));
      if (s < 4.4) stack(k, n, { fall: ramp(s, 3.5, 4.2), wob: s > 2.8 ? now * 6 : 0 }); else { stack(k, Math.max(0, 8 - n), { fall: 1 }); stack(k, n, { two: true }); }
      c.wei(150, 742, { look: 1, arm: 0.6, up: 0.8 + 0.3 * Math.sin(s * 3) });
    } },
    { at: { zh: '爸爸从外面进来', en: 'Her father came in from outside' }, dur: 5, view: [0, 430, 390, 320], draw: (k, c, s, now) => { home(k, now, { incense: 0.45 }); const reach = ramp(s, 2, 2.8) * (1 - ramp(s, 4.2, 4.8)), x = lerp(-40, 140, ease(s / 1.8)); stack(k, 11, { two: true, skip: reach > 0.5 ? 10 : -1 }); c.dad(x, 736, { turn: 1, cup: 0, reach, look: 0.5 }); if (reach > 0.5) bag(k, x + 36 + reach * 38, 736 - 82 - reach * 42, 0.2); weiL(k, c, 330, 742, { look: 1 }); } },
    { at: { zh: '姑姑看着自己的行李箱', en: 'Her aunt looked at her suitcase' }, dur: 4.5, view: [60, 450, 330, 300], draw: (k, c, s, now) => { home(k, now, { incense: 0.45, door: 1 }); const sit = s > 1.6; if (!sit) stack(k, 11, { two: true }); aunt(k, 268, 740, sit ? { sit: 1, arm: 0.6, look: -1 } : { crouch: ramp(s, 0.2, 1.4), look: -1 }); if (sit) { const r = seeded(30); for (let i = 0; i < 10; i++) bag(k, 200 + r() * 140, 700 + r() * 40, r() - 0.5); bag(k, 296, 702, -0.3); } } },
    { at: { zh: '照片上是阿嬷，很年轻', en: 'It was Ah Ma, very young' }, dur: 4, view: [30, 420, 330, 280], draw: (k, c, s) => { k.box(-60, -60, 560, 960, '#241c22'); k.glow(195, 560, 260, 0.3); k.fade(ramp(s, 0.2, 1.6), () => photo(k, 195, 560, 0, 1.3)); } },
    { at: { zh: '林未把照片翻过来。', en: 'Wei turned it over.' }, dur: 3, view: [30, 420, 330, 280], hand: { hint: { zh: '把照片翻过来', en: 'Turn the photo over' }, dur: 3, from: [290, 560], to: [100, 560] }, draw: (k, c, s) => { k.box(-60, -60, 560, 960, '#241c22'); k.glow(195, 560, 260, 0.3); photo(k, 195, 560, ramp(s, 0.3, 1.8), 1.3); } },
  ],
]);
