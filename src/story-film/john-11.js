// 《约翰福音》第 11 章，「讲成故事」的写法：马大看着那条路。等他来、等到第四天、在村外说出那句话、石头挪开；最后她又站在门口看那条路。
// 人物长相在 bible-stage.js / gospel-stage.js，布景多半用那里的。p 里的 cx、cy、z 是镜头；m 是这一刻演哪一段（直接换，不慢慢变）。耶稣只画成光。
import { cl, lerp, makeFilm } from './kit.js';
import { RN, chain } from './people.js';
import { bibleStage } from './bible-stage.js';
import { ACTS_FOLK } from './acts-stage.js';
import { BETHANY, GOSPEL_FOLK, LIGHT, TOMB, gospelStage } from './gospel-stage.js';

const HOME = { cx: 180, cy: 150, z: 1.1, m: 0, x: 0 }, MEET = { cx: 200, cy: 150, z: 1.1, m: 0, x: 0, L: 1, bow: 0, low: 0 }, TOMBS = { cx: 210, cy: 150, z: 1.05, m: 0, open: 0, L: 1, up: 0, x: 0, un: 0 };
const START = {
  lookout: { cx: 170, cy: 150, z: 1, m: 0, far: 0 },
  sick: HOME, jordan: { cx: 0, cy: 150, z: 1, x: 0, L: 1 },
  days: { cx: 180, cy: 145, z: 1, m: 1, far: 0 },
  camp: { cx: 190, cy: 160, z: 1.1, m: 0, up: 0, fire: 1 },
  foes: { cx: 200, cy: 150, z: 1, a: 0 },
  steps: { cx: 200, cy: 150, z: 1.1 },
  empty: { ...HOME, m: 1 }, grave: { ...TOMBS, m: 9 },
  visit: { cx: 200, cy: 140, z: 1, x: 0 },
  busy: { ...HOME, m: 2 }, news: { ...HOME, m: 3 },
  meet: MEET, place: { ...HOME, m: 6 }, meet2: { ...MEET, x: 1 }, distant: { cx: 90, cy: 150, z: 1.4, m: 5, x: 1, L: 1, bow: 0, low: 0 }, meet3: { ...MEET, x: 1 },
  whisper: { ...HOME, m: 4 }, follow: { cx: 150, cy: 150, z: 1.1, x: 0 },
  fall: { ...MEET, m: 6 }, tomb: TOMBS,
  inside: { cx: 200, cy: 150, z: 1.05, x: 0 },
  tomb2: { ...TOMBS, m: 5, open: 1 },
  away: { cx: 250, cy: 150, z: 1.2, x: 0 },
  council: { cx: 200, cy: 145, z: 1, m: 0, arm: 0 },
  romans: { cx: 200, cy: 140, z: 1, x: 0 },
  council2: { cx: 270, cy: 150, z: 1.5, m: 1, arm: 0 },
  gather: { cx: 200, cy: 140, z: 1, x: 0 },
  council3: { cx: 270, cy: 150, z: 1.3, m: 2, arm: 0 },
  tombnight: { ...TOMBS, m: 8, open: 1 },
  ephraim: { cx: 200, cy: 145, z: 1, x: 0 },
  feast: { cx: 200, cy: 140, z: 1, x: 0 },
  court: { cx: 200, cy: 140, z: 0.95, m: 0 },
  supper: { ...HOME, m: 7 },
  last: { cx: 120, cy: 160, z: 1.5, m: 3, far: 0 },
};
export const BEATS = chain(START, [
  ['马大每隔一会儿就到门口去', 'lookout', 8, { cx: 200, cy: 148, z: 1.12 }],
  ['屋里躺着她的兄弟拉撒路', 'sick', 8, { cx: 196, cy: 176, z: 1.75 }],
  ['姐妹俩已经派人去找耶稣', 'lookout', 7, { m: 4, far: 1, cx: 236, cy: 150, z: 1.25 }],
  ['话里没有说请你快来', 'lookout', 7, { m: 0, far: 1, cx: 112, cy: 156, z: 2.2 }],
  ['耶稣在很远的地方听到了这句话', 'jordan', 8, { x: 1, cx: 20, cy: 152, z: 1.25 }],
  ['在原来的地方又住了两天', 'jordan', 7, { x: 1, cx: 90, cy: 136, z: 0.85 }],
  ['太阳落下去，又升起来', 'days', 9, { cx: 230, cy: 140, z: 1.05 }],
  ['我们再到犹太去吧', 'camp', 7, { cx: 160, cy: 170, z: 1.5 }],
  ['犹太人刚才还想拿石头砸死你', 'foes', 7, { a: 1, cx: 200, cy: 146, z: 1.25 }],
  ['白天不是有十二个钟头吗', 'steps', 10, { cx: 210, cy: 156, z: 1.3 }],
  ['大家松了一口气', 'camp', 6, { m: 1, cx: 272, cy: 180, z: 1.9 }],
  ['多马先站了起来', 'camp', 7, { m: 3, up: 1, cx: 84, cy: 154, z: 1.9 }],
  ['伯大尼的那张床空了', 'empty', 6, { cx: 220, cy: 182, z: 1.6 }],
  ['他们用布条把拉撒路裹好', 'grave', 7, { cx: 230, cy: 156, z: 1.3 }],
  ['耶路撒冷离这里只有三公里左右', 'visit', 7, { x: 1, cx: 200, cy: 150, z: 1.15 }],
  ['马大端水，端饼，收碗', 'busy', 8, { x: 1, cx: 200, cy: 152, z: 1.2 }],
  ['有人进来说，耶稣来了', 'news', 6, { cx: 40, cy: 150, z: 1.6 }],
  ['马大放下手里的碗就往外走', 'news', 7, { x: 1, cx: 110, cy: 154, z: 1.1 }],
  ['见到他，她说了出来', 'meet', 8, { x: 1, cx: 200, cy: 156, z: 1.4 }],
  ['你兄弟会复活。', 'meet', 6, { x: 1, m: 2, L: 1.15, cx: 218, cy: 152, z: 1.7 }],
  ['我是复活，也是生命', 'meet2', 9, { m: 2, L: 1.2, cx: 214, cy: 136, z: 1.05 }],
  ['你信这话吗', 'meet2', 6, { m: 2, L: 1.2, cx: 200, cy: 150, z: 2 }],
  ['风吹过路边的橄榄树', 'distant', 7, { cx: 40, cy: 168, z: 2.2 }],
  ['是的，主啊', 'meet3', 8, { m: 3, L: 1.2, cx: 190, cy: 152, z: 1.8 }],
  ['在马利亚耳边悄悄说', 'whisper', 7, { cx: 158, cy: 172, z: 2 }],
  ['一直坐着的马利亚', 'whisper', 6, { m: 5, cx: 170, cy: 152, z: 1.45 }],
  ['以为她要到墓那里去哭', 'follow', 7, { x: 1, cx: 190, cy: 154, z: 1.15 }],
  ['就俯伏在他脚前', 'fall', 8, { x: 1, bow: 1, cx: 200, cy: 176, z: 1.6 }],
  ['马大站在后面听着', 'fall', 6, { m: 6, bow: 1, cx: 96, cy: 152, z: 2.3 }],
  ['不过马利亚没有再往下说', 'fall', 7, { m: 7, bow: 1, cx: 150, cy: 154, z: 1.1 }],
  ['耶稣看见她哭，看见他们哭', 'fall', 8, { m: 7, bow: 0.8, L: 1, low: 0.6, cx: 206, cy: 168, z: 1.7 }],
  ['耶稣哭了。', 'fall', 9, { m: 9, bow: 0.1, L: 0.85, low: 1, cx: 238, cy: 184, z: 1.9 }],
  ['你看，他多么爱这个人', 'fall', 8, { m: 10, bow: 0.1, L: 0.85, low: 1, cx: 60, cy: 152, z: 1.6 }],
  ['有一块石头挡着。耶稣来到洞口前', 'tomb', 8, { x: 1, cx: 204, cy: 150, z: 1.15 }],
  ['「把石头挪开。」', 'tomb', 6, { x: 1, L: 1.1, cx: 224, cy: 164, z: 1.6 }],
  ['马大走上前来', 'tomb', 7, { m: 1, x: 1, cx: 170, cy: 156, z: 1.6 }],
  ['现在，石头就在她眼前', 'tomb', 6, { m: 1, x: 1, cx: 238, cy: 170, z: 2.3 }],
  ['我不是对你说过', 'tomb', 7, { m: 1, x: 1, L: 1.2, cx: 170, cy: 144, z: 1.25 }],
  ['几个男人用肩膀顶住石头', 'tomb', 8, { m: 3, x: 1, open: 1, cx: 286, cy: 172, z: 1.55 }],
  ['耶稣抬眼向上', 'tomb', 8, { m: 4, x: 1, open: 1, up: 1, L: 1.2, cx: 176, cy: 110, z: 0.92 }],
  ['然后他大声喊', 'tomb', 7, { m: 4, x: 1, open: 1, up: 0.3, L: 1.2, cx: 212, cy: 160, z: 1.6 }],
  ['声音进了洞里', 'inside', 8, { x: 1, cx: 170, cy: 156, z: 1.25 }],
  ['那死了的人出来了', 'tomb2', 9, { x: 1, cx: 236, cy: 160, z: 1.5 }],
  ['大家都站在原地', 'tomb2', 7, { m: 5, x: 1, cx: 180, cy: 146, z: 0.98 }],
  ['马大先走了过去', 'tomb2', 8, { m: 6, x: 1, un: 0.12, cx: 226, cy: 152, z: 2.1 }],
  ['布一圈一圈松开', 'tomb2', 9, { m: 7, x: 1, un: 1, cx: 232, cy: 158, z: 2.5 }],
  ['也有几个转身走了', 'away', 8, { x: 1, cx: 214, cy: 150, z: 1.1 }],
  ['祭司长和法利赛人召集了公会', 'council', 7, { arm: 0.4, cx: 200, cy: 146, z: 1.05 }],
  ['罗马人就会来', 'romans', 7, { x: 1, cx: 200, cy: 146, z: 1.15 }],
  ['那一年的大祭司叫该亚法', 'council2', 7, { cx: 316, cy: 142, z: 2 }],
  ['一个人替百姓死，免得', 'council2', 7, { arm: 1, cx: 262, cy: 150, z: 1.3 }],
  ['约翰福音在这里停下来', 'gather', 10, { x: 1, cx: 200, cy: 150, z: 1.15 }],
  ['他们就商量要杀他', 'council3', 7, { cx: 262, cy: 160, z: 1.8 }],
  ['一个人刚从墓里出来', 'tombnight', 8, { cx: 186, cy: 158, z: 1.3 }],
  ['到了靠近荒野的以法莲城', 'ephraim', 7, { x: 1, cx: 200, cy: 150, z: 1.15 }],
  ['乡下的人一群一群上耶路撒冷去', 'feast', 7, { x: 1, cx: 214, cy: 146, z: 1.05 }],
  ['圣殿里，人人都在找他', 'court', 7, { cx: 190, cy: 150, z: 1.35 }],
  ['马大点上灯，摆好饭', 'supper', 8, { cx: 200, cy: 168, z: 1.35 }],
  ['然后她走到门口', 'last', 7, { cx: 112, cy: 154, z: 1.9 }],
  ['她不知道该盼他来，还是盼他别来', 'last', 9, { far: 1, cx: 220, cy: 146, z: 0.95 }],
]);

const sets = (K) => {
  const { g } = K, LINEN = { top: '#efe6d2', edge: '#cfc3a8', cloth: '#efe6d2', shade: '#cdc1a6', sash: '#ddd2b8', gown: 1 };
  const S = bibleStage(K, {
    ...GOSPEL_FOLK, councillor: ACTS_FOLK.councillor, councillor2: ACTS_FOLK.councillor2,
    lazwrap: { ...LINEN, skin: '#e9dfc9', far: '#d6cab0', hair: '#efe6d2', bun: 0 },
    lazface: { ...LINEN, skin: '#b07850', far: '#d6cab0', hair: '#3a2a22', beard: '#3a2a22' },
    guest1: { ...GOSPEL_FOLK.mourner }, runner: { ...GOSPEL_FOLK.hired, gown: 0 },
  }), X = gospelStage(S, K), { A, tone } = X;
  const { person, poly, limb, box, oval, glow, put, lens, cam, sky, flat, jar, fade, oil, blaze } = S;
  const br = (now, n = 0) => Math.sin(now * 1.3 + n * 1.7) * 0.6, mod = (x, n) => ((x % n) + n) % n;
  const P = (who, x, y, o = {}) => { oval(x + 2 * (o.face ?? 1), y + 1, 19 * (o.k ?? 1), 4 * (o.k ?? 1), 'rgba(40,24,30,.2)'); person(who, x, y, o); };
  const go = (who, x0, x1, u, y, now, o = {}) => { oval(lerp(x0, x1, cl(u)), y + 1, 19, 4, 'rgba(40,24,30,.2)'); X.go(who, x0, x1, u, y, now, o); };
  const floorSit = { sit: 1, seat: 9, legs: 'cross' };
  const bowed = (who, x, y, d, o = {}) => { const f = o.face ?? 1; oval(x + 10 * f, y + 1, 42, 4, 'rgba(40,24,30,.2)'); person(who, x, y, { sit: 1, seat: lerp(10, 17, d), legs: 'cross', lean: lerp(0.06, 1.45, d), nod: lerp(-0.1, 0.6, d), h1: [lerp(20, 53, d), lerp(-24, -3, d)], h2: [lerp(15, 48, d), lerp(-20, -2, d)], ...o }); };
  /** 哭：低头，手捂着脸 */
  const weep = (now, n = 0) => ({ nod: 0.42 + Math.sin(now * 2.2 + n) * 0.03, lean: 0.12, h1: [18, -84], h2: [15, -80] });
  const bowl = (x, y, c = '#a8683c', d = '#7d4a2a') => { poly([[x - 11, y - 7], [x + 11, y - 7], [x + 6, y], [x - 6, y]], c); oval(x, y - 7, 11, 3, d); };

  // ── 门口看得见的那条路 ──
  const PATH = [[96, 252], [150, 240], [214, 228], [250, 214], [232, 202], [214, 192], [246, 183], [276, 176], [268, 170]], at = (u) => { const q = cl(u) * (PATH.length - 1), n = Math.min(PATH.length - 2, Math.floor(q)), t = q - n; return [lerp(PATH[n][0], PATH[n + 1][0], t), lerp(PATH[n][1], PATH[n + 1][1], t)]; };
  const hillRoad = (v, now, time) => {
    sky(time, v, now, { sun: time === 'night' ? [330, 26, 12] : time === 'day' ? [320, 22, 15] : [time === 'dusk' ? 320 : 300, 138, 19], hills: [tone('#a5a08c', time), tone('#94936a', time)], y: 172 });
    lens(v, 1, () => {
      const q = [[-1600, 1300]]; for (let x = -1600; x <= 1900; x += 25) q.push([x, 176 - 9 * Math.sin(x * 0.011 + 0.4)]); q.push([1900, 1300]); poly(q, tone('#a9a968', time)); const q2 = [[-1600, 1300]]; for (let x = -1600; x <= 1900; x += 25) q2.push([x, 206 - 8 * Math.sin(x * 0.012 + 2.6)]); q2.push([1900, 1300]); poly(q2, tone('#b8b374', time));
      const W = (u) => lerp(30, 2.4, Math.pow(u, 0.6)), L = [], R = []; for (let n = 0; n <= 60; n++) { const u = n / 60, [x, y] = at(u), w = W(u); L.push([x - w, y + w * 0.12]); R.push([x + w, y - w * 0.12]); } poly([...L, ...R.reverse()], tone('#e2caa0', time));
      for (const [x, y, k] of [[350, 200, 0.6], [172, 186, 0.34], [310, 186, 0.36], [420, 214, 0.8], [-240, 200, 0.7], [560, 210, 0.8], [720, 216, 0.9]]) X.olive(x, y, k, now, time);
      flat(250, tone('#cdb084', time)); for (let n = 0; n < 40; n++) oval(-700 + RN[n] * 1800, 256 + RN[n + 60] * 50, 7 + RN[n + 90] * 11, 2.2, tone(n % 2 ? '#b8986c' : '#dcc49a', time));
    });
  };
  /** 马大家的外墙和门 */
  const homeWall = (time, lit, now) => { box(-1600, 40, 1660, 212, tone('#dcc096', time)); box(-1600, 30, 1670, 13, tone('#b99b70', time), 2); for (let n = 0; n < 22; n++) box(-420 + RN[n + 14] * 450, 56 + RN[n + 44] * 170, 16, 2.4, 'rgba(110,80,56,.18)'); for (let n = 0; n < 7; n++) oval(48 - n * 74, 50, 5, 5, tone('#6b4a32', time)); box(-34, 126, 64, 126, tone('#8a5d3f', time), 2); box(-27, 134, 50, 118, lit ? '#f2b868' : tone('#43302c', time)); if (lit) { glow(0, 190, 110, 0.6); poly([[-26, 252], [24, 252], [96, 300], [-20, 300]], 'rgba(255,206,130,.28)'); } jar(-58, 254, 1.05, tone('#b8683c', time)); box(-150, 128, 40, 34, tone('#8a5d3f', time), 2); box(-145, 133, 30, 24, lit ? '#f2b868' : tone('#43302c', time)); };
  /** m 0 白天、1 一整夜过去（黄昏→夜→天亮）、3 夜里点着灯、4 送信的人走远。far 送信人走到哪 / 镜头往远看 */
  const lookout = ({ s, now, p, B }) => {
    const v = cam(p, now), m = B.p.m, ph = m === 1 ? cl(s / (B.dur * 0.86)) * 2 : 0;
    const seq = m === 3 ? ['night'] : m === 1 ? (ph < 1 ? ['dusk', 'night'] : ['night', 'dawn']) : ['day'], k = ph < 1 ? ph : ph - 1;
    hillRoad(v, now, seq[0]); if (seq[1] && k > 0.01) fade(k, () => hillRoad(v, now, seq[1]));
    lens(v, 1, () => {
      const t = m === 1 ? (ph < 0.55 ? 'dusk' : ph < 1.5 ? 'night' : 'dawn') : seq[0]; if (m === 4 && p.far > 0.01) { const [x, y] = at(p.far * 0.93), kk = lerp(0.92, 0.12, Math.pow(p.far, 0.7)); person('runner', x, y, { k: kk, step: now * 7, lean: 0.16 }); }
      homeWall(t, m === 3 || (m === 1 && t === 'night') ? 1 : 0, now);
      P('martha', 66, 254, { h1: m === 4 ? [25, -72] : m === 0 ? [13, -96] : [14, -58], lean: 0.04, nod: -0.04, breath: br(now), ...(m === 3 ? { rim: 0.35, rimC: LIGHT.rim } : {}) });
      if (m === 4) P('marysis', 26, 252, { breath: br(now, 1), h1: [16, -56] });
    });
  };

  // ── 屋里 ──
  /** m 0 拉撒路病着、1 床空了、2 来安慰的人、3 有人报信 / 马大出门、4 耳边悄悄说、5 马利亚站起来、6 桌边空着一个位子、7 又是三个人 */
  const home = ({ now, p, B }) => {
    const v = cam(p, now), m = B.p.m, night = m === 7, w = Math.sin(now * 1.4);
    X.bethany(v, now, { time: night ? 'night' : m === 6 ? 'dusk' : 'day', lit: night || m === 6 ? 1 : 0, fire: m === 2 || night ? 0.8 : 0, open: 1 });
    lens(v, 1, () => {
      const F = BETHANY.floor;
      if (m <= 1) {
        X.couch(232, F + 4, 128, 'day', m ? '#c9b48a' : '#a34f45');
        if (m === 0) { X.lying('lazarus', 226, F - 31, { h1: [9, -40], h2: [6, -44], breath: Math.sin(now * 1.1) * 0.8 }); poly([[214, F - 19], [212, F - 40], [236, F - 45 - w * 0.6], [268, F - 41], [297, F - 35], [299, F - 17]], '#c98a5a'); limb([[213, F - 38], [236, F - 43 - w * 0.6]], '#e8cf9a', 4); box(176, F - 45, 16, 6, '#e6eef0', 2); X.kneel('marysis', 142, F + 6, { h1: [36, -44 + w], h2: [22, -30], nod: 0.16, breath: br(now) }); X.basin(112, F + 12, 0.7, now); P('martha', 30, F + 2, { nod: 0.1, h1: [14, -58], breath: br(now, 1) }); }
        else { X.towel(214, F - 20, 1); X.basin(150, F + 12, 0.7, now); }
      }
      if (m === 2 || m === 3) {
        P('mourner', 236, F + 1, { face: -1, breath: br(now, 2), nod: 0.15 }); P('man2', 272, F, { face: -1, breath: br(now, 3) }); if (m === 2) P('elder', 40, F, { breath: br(now, 4) });
        person('marysis', 176, F + 10, { ...floorSit, nod: 0.38, lean: 0.14, h1: [20, -14], h2: [15, -12], breath: br(now) }); person('woman2', 128, F + 11, { ...floorSit, h1: [32, -30], breath: br(now, 5) });
        if (m === 2) { const x = lerp(320, 92, 0.5 + 0.5 * Math.cos(now * 0.55)), f = Math.sin(now * 0.55) > 0 ? -1 : 1; P('martha', x, F + 20, { face: f, step: now * 5.4, h1: [27, -60], h2: [24, -56] }); bowl(x + 28 * f, F - 42); }
        else { P('runner', -14, F + 2, { h1: [30, -70 + w * 3], lean: 0.1, breath: br(now, 6) }); const x = lerp(78, -70, cl(p.x)); if (p.x > 0.1) { bowl(100, F + 14); } go('martha', 78, -74, p.x, F + 14, now, { face: -1, h1: p.x < 0.1 ? [25, -58] : null }); if (p.x < 0.1) bowl(x - 27, F - 48); }
      }
      if (m === 4 || m === 5) {
        P('mourner', 260, F + 1, { face: -1, breath: br(now, 2), nod: 0.15 }); P('man2', 298, F, { face: -1, breath: br(now, 3) }); person('woman2', 216, F + 10, { ...floorSit, face: -1, nod: 0.2, breath: br(now, 5) });
        if (m === 4) { person('marysis', 172, F + 10, { ...floorSit, nod: 0.24, h1: [20, -14], h2: [15, -12], breath: br(now) }); P('martha', 128, F + 11, { lean: 0.62, nod: 0.1, h1: [42, -44], h2: [30, -36], breath: br(now, 1) }); }
        else { P('marysis', 158, F + 8, { face: -1, lean: 0.14, nod: -0.06, h1: [28, -58], h2: [-14, -56], breath: br(now) }); P('martha', 108, F + 8, { face: -1, h1: [30, -66], breath: br(now, 1) }); }
      }
      if (m >= 6) {
        const seats = m === 7 ? [['marysis', 150], ['lazarus', 212]] : [['marysis', 150]]; for (const [who, x] of seats) person(who, x, F + 4, { sit: 1, seat: 12, face: x > 200 ? -1 : 1, h1: [24, -26 + w * 0.6], h2: [18, -23], nod: m === 6 ? 0.3 : 0.03, breath: br(now, x) });
        if (m === 6) { person('martha', 88, F + 6, { sit: 1, seat: 12, nod: 0.12, h1: [22, -24], breath: br(now, 2) }); oval(226, F + 2, 27, 6, '#a8503f'); oval(226, F, 25, 5, '#c9694f'); }
        const Y = F + 20; A.table(170, Y, 214, night ? 'dusk' : 'day'); for (const x of [92, 152, 222]) bowl(x, Y - 23); A.loaf(185, Y - 23, 0.95); if (night) { A.loaf(122, Y - 23, 0.75); oil(254, Y - 23, 0.8, now, 1); P('martha', 296, F + 10, { face: -1, lean: 0.2, h1: [34, -44], h2: [28, -40], breath: br(now) }); }
        else oil(122, Y - 23, 0.75, now, 1);
      }
    });
  };

  // ── 村外 ──
  /** 远处的墓：一座小石山，一块圆石头 */
  const farTomb = (x, y, k) => put(x, y, k, () => { poly([[-60, 0], [-50, -40], [-20, -62], [16, -58], [48, -34], [62, 0]], '#c9b392'); poly([[16, -58], [48, -34], [62, 0], [30, 0]], '#a48e70'); box(-20, -40, 34, 40, '#8f7a60', 2); oval(-2, -18, 20, 20, '#7f6c56'); oval(-3, -18, 18.6, 18.6, '#dccaa8'); });
  /** m 0–3 马大和他说话、5 看远处、6 马利亚俯伏、7 大家哭、8 请来看、9 他哭了、10 有人小声说。x 走近；low 光低下去 */
  const meet = ({ now, p, B }) => {
    const v = cam(p, now), m = B.p.m, w = Math.sin(now * 1.4), LX = 262;
    X.road(v, now, { time: 'day' });
    lens(v, 0.62, () => { farTomb(66, 212, 0.62); for (const [x, k] of [[-20, 0.6], [140, 0.55]]) X.olive(x, 214, k, now); });
    lens(v, 1, () => {
      X.olive(410, 238, 1.15, now); X.olive(-190, 238, 1.2, now); if (m === 5) { for (let n = 0; n < 7; n++) { const u = mod(now * 0.14 + n / 7, 1); limb([[-120 + u * 420, 130 + RN[n] * 60 + Math.sin(u * 7 + n) * 6], [-113 + u * 420, 128 + RN[n] * 60 + Math.sin(u * 7 + n) * 6]], '#8aa084', 3); } }
      P('peter', 316, 246, { face: -1, breath: br(now, 1), nod: m > 6 ? 0.15 : 0 }); P('john', 346, 243, { face: -1, breath: br(now, 2), nod: m > 6 ? 0.2 : 0 }); if (m < 6) P('thomas', 376, 247, { face: -1, breath: br(now, 3) });
      const low = p.low; X.jesus(LX, 250, now, { bright: p.L, h: LIGHT.stand * (1 - 0.16 * low), lean: -0.06 - 0.3 * low });
      const rim = { rim: 0.42 * cl(p.L), rimC: LIGHT.rim };
      if (m < 6) { const at0 = p.x < 0.985; go('martha', -80, 178, p.x, 250, now, at0 ? { lean: 0.14 } : { ...rim, h1: [[28, -62 + w * 2], [15, -72], [14, -58], [16, -78], 0, null][m] || null, h2: m === 0 ? [22, -52 - w * 2] : m === 3 ? [12, -74] : null, nod: m === 3 ? 0.12 : -0.05 }); }
      else {
        const weepers = m === 7 || m === 9;
        P('elder', -44, 244, { breath: br(now, 4), ...(weepers ? weep(now, 1) : m === 10 ? { h1: [34, -76 + w * 2] } : {}) }); P('man2', 2, 247, { breath: br(now, 5), ...(m === 10 ? { face: -1, h1: [24, -60 - w * 2], lean: 0.06 } : m === 8 ? { h1: [-26, -72] } : {}) }); P('mourner', 48, 244, { breath: br(now, 6), ...(weepers || m === 10 ? weep(now, 2) : {}) });
        P('martha', 104, 247, { breath: br(now), ...(m === 8 ? { face: -1, h1: [32, -78 + w] } : { h1: [14, -60], nod: 0.1 }) });
        bowed('marysis', 192, 251, p.bow, { ...rim, ...(m >= 8 ? { nod: 0.24, h1: [15, -52], h2: [12, -48] } : {}), breath: Math.sin(now * 2.4) * 0.8 });
      }
    });
  };

  // ── 墓前 ──
  /** 裹着布的拉撒路：un 头巾解开多少；sway 迈不开步 */
  const wrapped = (x, y, un, now, o = {}) => { const who = un > 0.55 ? 'lazface' : 'lazwrap', r = Math.sin(now * 2.1) * 0.025 * (o.sway ?? 0); put(x, y, 1, () => { oval(0, 1, 18, 4, 'rgba(40,24,30,.25)'); person(who, 0, 0, { face: -1, h1: [13, -52], h2: [10, -48], nod: un > 0.55 ? 0.06 : 0.16, breath: br(now) }); for (let n = 0; n < 8; n++) limb([[-9.5 + (n > 4 ? 0 : 1), -14 - n * 9], [9 - (n > 4 ? 0 : 1), -18 - n * 9 + (n % 2) * 5]], '#b9ac90', 1.6); limb([[-19, -53], [-10, -57], [-8, -48], [-17, -46]], '#d6cab0', 4); if (un <= 0.55) for (let n = 0; n < 4; n++) limb([[-13, -104 + n * 6], [7, -101 + n * 5]], '#b9ac90', 1.6); }, r); };
  /** m 0 来到墓前、1 马大上前、2 让开、3 推石头、4 祷告和喊、5 出来了、6 马大伸手、7 解开、8 夜里只剩光、9 刚封上时 */
  const tomb = ({ now, p, B }) => {
    const v = cam(p, now), m = B.p.m, D = TOMB.door, F = TOMB.floor, w = Math.sin(now * 1.4), sx = D + 92 * cl(p.open);
    X.tomb(v, now, { time: m === 8 ? 'night' : m === 9 ? 'dusk' : 'day', open: p.open, flowers: 1 });
    if (p.up > 0.02) lens(v, 1, () => S.above(150, 240, 0.8 * p.up, now));
    lens(v, 1, () => {
      if (m === 9) { P('martha', 160, F + 4, { nod: 0.16, h1: [14, -58], breath: br(now) }); P('marysis', 122, F + 6, { ...weep(now) }); P('man', 70, F, { breath: br(now, 1) }); return; }
      if (m === 8) { X.jesus(158, F + 4, now, { bright: 1 }); return; }
      if (m <= 4) { P('elder', -34, F, { breath: br(now, 4) }); P('mourner', 6, F + 3, { breath: br(now, 6), nod: 0.12 }); P('marysis', 58, F + 2, { nod: 0.12, h1: [15, -66], h2: [12, -62], breath: br(now, 2) }); }
      else { P('elder', 6, F, { breath: br(now, 4), lean: -0.1, h1: [15, -88] }); P('mourner', 44, F + 3, { breath: br(now, 6), lean: -0.12, h1: [16, -86], h2: [12, -82] }); if (m === 5) P('marysis', 86, F + 2, { lean: 0.04, h1: [15, -82], h2: [12, -78], breath: br(now, 2) }); }
      const pusher = (who, x, n) => P(who, x, F + n, { lean: 0.42, nod: 0.1, h1: [31, -66 + w], h2: [31, -50], step: p.open > 0.02 && p.open < 0.98 ? now * 4 : null, k: 1 });
      if (m === 3) { pusher('man2', sx - 78, 2); pusher('man', sx - 56, 5); }
      if (m === 4 || m >= 5) { P('man2', 318, F + 4, { face: -1, breath: br(now, 5), lean: m >= 5 ? -0.08 : 0 }); if (m === 4) P('man', 392, F + 2, { face: -1, breath: br(now, 1) }); }
      if (m >= 5) { const x = lerp(D + 6, 246, cl(p.x)); wrapped(x, F + 3, p.un, now, { sway: m === 5 ? 1 : 0.2 }); }
      const jx = m >= 5 ? 140 : lerp(-40, 150, p.x);
      if (m === 7) fade(0.9, () => X.jesus(118, F + 4, now, { bright: p.L })); else X.jesus(m === 6 ? 118 : jx, F + 4, now, { bright: p.L, lean: m === 4 && p.up < 0.6 ? 0.3 : 0.02 });
      const rim = { rim: 0.35, rimC: LIGHT.rim };
      if (m === 0) P('martha', lerp(-90, 98, p.x), F + 5, { step: p.x > 0.02 && p.x < 0.985 ? now * 5 : null, h1: [14, -58], breath: br(now) });
      if (m === 1) P('martha', 200, F + 6, { face: B.at.startsWith('现在') ? 1 : -1, h1: B.at.startsWith('马大走') ? [30, -72 + w * 2] : [14, -56], breath: br(now), ...rim });
      if (m === 2 || m === 3 || m === 4) P('martha', 108, F + 7, { nod: 0.04, h1: [14, -62], h2: [11, -58], breath: br(now), ...rim });
      if (m === 5) P('martha', 104, F + 7, { lean: -0.06, h1: [16, -88], breath: br(now) });
      if (m === 6 || m === 7) {
        const X0 = 206, t = now * 8, sh = Math.sin(t) * (m === 6 ? 1.3 : 0.4), un = cl(p.un), hx = 239, hy = F - 93; P('martha', X0, F + 6, { lean: 0.08, h1: [29 + sh, m === 6 ? -90 : lerp(-90, -52, un) + Math.sin(now * 3) * 4], h2: [28 - sh, lerp(-99, -62, m === 7 ? un : 0) + sh], breath: br(now) });
        const ax = X0 + 29 + sh, ay = F - 82 + (m === 7 ? un * 36 + Math.sin(now * 3) * 4 : 0); if (un > 0.05) { limb([[hx, hy + lerp(2, 24, un)], [ax, ay]], '#efe6d2', 5); const len = 14 + un * 34; g.beginPath(); g.moveTo(ax, ay); g.bezierCurveTo(ax - 8 + w * 2, ay + len * 0.4, ax + 8 - w * 2, ay + len * 0.7, ax - 2, ay + len); g.strokeStyle = '#efe6d2'; g.lineWidth = 6; g.lineCap = 'round'; g.stroke(); g.strokeStyle = '#cdc1a6'; g.lineWidth = 1.2; g.stroke(); }
        if (un > 0.7) for (let n = 0; n < 3; n++) oval(222 + n * 9, F + 8 - n * 2, 13, 3, n % 2 ? '#ddd2b8' : '#efe6d2');
      }
    });
  };
  /** 墓里面：外面的光照进来，一个裹着布的影子往亮处走 */
  const inside = ({ now, p }) => {
    const v = cam(p, now); X.vault(v, now, { glow: 0.12, linen: 0, night: 0.6 });
    lens(v, 1, () => { box(-1600, -900, 3600, 2200, 'rgba(10,7,18,.5)'); g.beginPath(); g.moveTo(-6, 244); g.lineTo(-6, 150); g.arc(36, 150, 42, Math.PI, 0); g.lineTo(78, 244); g.closePath(); g.fillStyle = '#ffeebd'; g.fill(); glow(36, 180, 170, 0.75, '255,226,152'); poly([[-6, 242], [78, 242], [330, 300], [-40, 300]], 'rgba(255,232,176,.4)');
      const x = lerp(250, 128, p.x); wrapped(x, 246, 0, now, { sway: 1 }); const q = g.createRadialGradient(36, 180, 60, 36, 180, 330); q.addColorStop(0, 'rgba(10,7,18,0)'); q.addColorStop(1, 'rgba(10,7,18,.86)'); g.fillStyle = q; g.fillRect(-1600, -900, 3600, 2200);
      for (let n = 0; n < 16; n++) { const u = mod(RN[n] + now * 0.03, 1); oval(20 + RN[n + 20] * 210, 240 - u * 130, 1.2, 1.2, `rgba(255,240,206,${0.5 * Math.sin(Math.PI * u)})`); } });
  };

  // ── 别处 ──
  /** 约旦河那边：送信的人到了 */
  const jordan = ({ now, p }) => { const v = cam(p, now), w = Math.sin(now * 1.5); X.jordan(v, now, { time: 'day', crowd: 5 }); lens(v, 1, () => { P('peter', -128, 238, { breath: br(now, 1) }); P('john', -168, 235, { breath: br(now, 2) }); P('thomas', -94, 235, { breath: br(now, 3) }); X.jesus(62, 240, now, { bright: p.L, lean: -0.05 }); go('runner', -330, -6, p.x, 242, now, p.x > 0.98 ? { h1: [30, -66 + w * 3], h2: [24, -52], lean: 0.1, rim: 0.3, rimC: LIGHT.rim } : { lean: 0.2 }); }); };
  /** 夜里的火边。m 0 说话、1 松了一口气、2 没有人说话、3 多马站起来；up 光站起来 */
  const camp = ({ now, p, B }) => {
    const v = cam(p, now), m = B.p.m, w = Math.sin(now * 1.5); X.desert(v, now, { time: 'night' });
    lens(v, 1, () => { const hang = m === 2 ? 0.3 : 0, r = { rim: 0.32, rimC: '255,170,90' };
      if (m === 3) P('thomas', 66, 246, { h1: [28, -68 + w * 2], breath: br(now, 3), ...r }); else person('thomas', 66, 248, { ...floorSit, nod: hang, breath: br(now, 3), ...r }); person('james', 26, 246, { ...floorSit, nod: hang, breath: br(now, 4), ...r });
      person('andrew', 334, 246, { ...floorSit, face: -1, nod: hang, breath: br(now, 5), ...r }); X.jesus(140, 248, now, { h: lerp(LIGHT.sit, LIGHT.stand, p.up), bright: 1.1 });
      for (const [a, b] of [[-20, 4], [20, 4], [-12, 7], [14, 8]]) limb([[212 + a, 252 + b], [212 - a * 0.5, 249]], '#4a3028', 6); blaze(212, 252, 34, 40 * p.fire, now); glow(212, 236, 150, 0.34 * p.fire, '255,150,80');
      person('peter', 268, 249, { ...floorSit, face: -1, nod: hang, h1: m === 1 ? [30, -44 + w * 2] : [20, -15], lean: m === 1 ? -0.1 : 0.05, breath: br(now, 1), ...r }); person('john', 302, 251, { ...floorSit, face: -1, nod: hang, h1: m === 1 ? [14, -40] : [20, -14], breath: br(now, 2), ...r }); });
  };
  /** 拿石头的人 */
  const foes = ({ now, p }) => { const v = cam(p, now), w = Math.sin(now * 2) * 3; X.court(v, now, { time: 'dusk', crowd: 10 }); lens(v, 1, () => { for (const [who, x, y, d] of [['man2', 96, 240, 0], ['elder', 146, 244, 1], ['man', 204, 241, 0], ['brother', 256, 246, 1]]) { const a = [lerp(18, 4, p.a), lerp(-48, -116 + (d ? w : -w), p.a)]; P(who, x, y, { h1: a, h2: [22, -54], lean: lerp(0.05, -0.08, p.a), breath: br(now, x) }); S.rock(x + a[0], y + a[1] + 3, 0.36, '#a89684', '#7f6e60'); } A.pebbles(180, 254, 320, 14); }); };
  /** 白天走路，夜里走路：先是白天，后来换成黑夜，那个人绊了一下 */
  const steps = ({ s, now, B }) => { const v = cam({ cx: 210, cy: 156, z: 1.3 }, now), k = cl((s - B.dur * 0.42) / 1.2), x = lerp(60, 170, cl(s / (B.dur * 0.42))), x2 = lerp(170, 262, cl((s - B.dur * 0.5) / 2.6)), trip = cl((s - B.dur * 0.5 - 2.2) / 0.7); X.road(v, now, { time: 'day' }); if (k > 0.01) fade(k, () => X.road(v, now, { time: 'night' })); lens(v, 1, () => { S.rock(290, 256, 0.8, k > 0.5 ? '#4a4c6e' : '#a8937c', k > 0.5 ? '#383a5a' : '#85725e'); P('farmer', k > 0.3 ? x2 : x, 252, { step: s < B.dur * 0.5 + 2.4 && s > 0.05 ? now * 5 : null, lean: 0.05 + 0.55 * trip, nod: k > 0.5 ? 0.1 : -0.04, h1: k > 0.5 ? [36, -56 + trip * 14] : null, h2: k > 0.5 ? [28, -66 + trip * 22] : null }); if (k > 0.01) { g.fillStyle = `rgba(12,14,40,${0.42 * k})`; g.fillRect(-1600, -900, 3600, 2200); } }); };
  /** 从耶路撒冷来的人 */
  const visit = ({ now, p }) => { const v = cam(p, now); X.road(v, now, { time: 'day', city: 1 }); lens(v, 0.8, () => A.crowd(120, 420, 226, 9, now, { k: 1, seed: 14, spread: 4, face: -1 })); lens(v, 1, () => { go('mourner', 330, 96, p.x, 250, now); go('elder', 390, 146, p.x, 246, now); go('woman2', 450, 200, p.x, 252, now, { h1: [24, -56], h2: [20, -52] }); go('man2', 500, 250, p.x, 247, now); }); };
  const follow = ({ now, p }) => { const v = cam(p, now); X.road(v, now, { time: 'day' }); lens(v, 1, () => { box(-260, 150, 120, 90, '#dcc096'); box(-268, 142, 136, 10, '#b99b70', 2); box(-190, 178, 30, 62, '#43302c'); go('man2', -300, 20, p.x, 244, now); go('mourner', -250, 66, p.x, 248, now); go('woman2', -210, 112, p.x, 245, now); go('martha', -160, 168, p.x, 250, now); go('marysis', -100, 270, p.x, 250, now, { lean: 0.26, h1: [30, -58], h2: [-16, -54] }); }); };
  const away = ({ now, p }) => { const v = cam(p, now); X.road(v, now, { time: 'dusk', city: 1 }); lens(v, 1, () => { go('man2', 30, 214, p.x, 250, now, { lean: 0.1 }); go('scribe2', -30, 154, p.x, 247, now, { lean: 0.1, nod: 0.08 }); }); };
  /** 公会。m 0 议论、1 该亚法说话、2 低声商量 */
  const council = ({ now, p, B }) => {
    const v = cam(p, now), m = B.p.m, w = Math.sin(now * 1.6); A.council(v, now, { night: 1, lamps: m === 2 ? 0.6 : 1, seated: 7 });
    lens(v, 1, () => { const up = [lerp(16, 34, p.arm), lerp(-50, -80 + w * 4, p.arm)]; if (m === 2) { P('highpriest', 292, 244, { face: -1, lean: 0.2, nod: 0.12, h1: [28, -54], breath: br(now) }); P('scribe', 244, 246, { lean: 0.2, nod: 0.12, breath: br(now, 1) }); P('pharisee', 208, 243, { lean: 0.16, nod: 0.1, breath: br(now, 2) }); glow(268, 180, 90, 0.35, '255,190,110'); return; }
      person('highpriest', 336, 218, { face: -1, sit: 1, seat: 27, h1: m === 1 ? [lerp(20, 42, p.arm), lerp(-40, -74, p.arm)] : [20, -38], lean: m === 1 ? 0.12 : 0, breath: br(now) });
      P('pharisee', 190, 244, { h1: m ? [14, -56] : up, breath: br(now, 1) }); P('scribe', 138, 242, { h1: m ? null : [lerp(14, 26, p.arm), -66 - w * 3], breath: br(now, 2) }); P('scribe2', 88, 245, { breath: br(now, 3), h1: m ? [14, -58] : null }); P('man2', 238, 242, { face: m ? 1 : -1, h1: m ? null : [20, -64 + w * 3], breath: br(now, 4) }); });
  };
  /** 他们怕的事：罗马人来了 */
  const romans = ({ now, p }) => { const v = cam(p, now); X.road(v, now, { time: 'dusk', city: 1 }); lens(v, 0.72, () => { const x = lerp(-420, -60, p.x); for (let n = 0; n < 34; n++) S.soldier(x + (n % 17) * 22, 222 + Math.floor(n / 17) * 7 + Math.abs(Math.sin(now * 5 + n)) * 0.8, 1.35, '#7a2a2c', '#c9a24a'); for (const n of [2, 8, 14]) S.banner(x + n * 22, 222, 62, '#a8302c', now); }); lens(v, 1, () => { go('gsoldier', -160, 120, p.x, 252, now); go('gsoldier', -230, 60, p.x, 248, now); go('gsoldier', -300, 0, p.x, 253, now); }); };
  /** 分散各处的人，提着灯，从四面走到一处 */
  const gather = ({ now, p }) => { const v = cam(p, now); sky('night', v, now, { sun: [330, 20, 12], hills: ['#262c5c', '#1f2450'], y: 170 }); lens(v, 1, () => { flat(182, '#232a4c'); flat(214, '#2a3152'); X.jesus(200, 214, now, { h: 84, bright: 0.7 + 0.6 * p.x }); for (let n = 0; n < 22; n++) { const t = (n / 22) * 6.283 + 0.2, r = lerp(1, 0.3, p.x * (0.86 + RN[n] * 0.14)), x = 200 + Math.cos(t) * (300 + RN[n + 9] * 90) * r, y = 226 + Math.sin(t) * 52 * r + 6, k = 0.95 + (y - 200) * 0.008; A.little(x, y, k, ['#8a7a9a', '#5a8a94', '#b98a4a', '#a86a7a', '#7a8f5a', '#c9b48a'][n % 6], { face: x < 200 ? 1 : -1, wrap: n % 2 ? '#d3bfa0' : null }); glow(x + (x < 200 ? 7 : -7), y - 12, 15, 0.7); oval(x + (x < 200 ? 7 : -7), y - 12, 1.8, 2.4, '#ffe9b0'); } }); };
  const ephraim = ({ now, p }) => { const v = cam(p, now); X.desert(v, now, { time: 'dusk' }); lens(v, 0.6, () => { for (let n = 0; n < 7; n++) A.block(232 + n * 34, 212, 34, 20 + RN[n + 4] * 20, { time: 'dusk', lit: 0.7, seed: n + 5, dome: n % 3 === 0 }); }); lens(v, 1, () => { go('john', -210, 40, p.x, 247, now); go('peter', -160, 86, p.x, 250, now); go('thomas', -110, 128, p.x, 246, now); X.jesus(lerp(-40, 188, p.x), 250, now, { lean: p.x < 0.97 ? 0.16 : 0 }); }); };
  const feast = ({ now, p }) => { const v = cam(p, now), t = now * 6; X.road(v, now, { time: 'day', city: 1 }); lens(v, 0.74, () => A.crowd(-160 + p.x * 40, 330, 222, 20, now, { k: 1, seed: 22, spread: 5, face: 1 })); lens(v, 1, () => { S.donkey(lerp(-190, 60, p.x), 252, 1, now, { load: 1, go: p.x < 0.98 ? 1 : 0 }); go('farmer', -110, 118, p.x, 250, now); go('woman', -50, 178, p.x, 247, now, { h1: [20, -60], h2: [16, -56] }); const x = lerp(-10, 214, p.x); P('child', x, 253, { k: 0.64, step: p.x > 0.02 && p.x < 0.98 ? t : null }); go('man2', 50, 276, p.x, 249, now); }); };
  const court = ({ now, p, B }) => { const v = cam(p, now), m = B.p.m, w = Math.sin(now * 1.5); X.court(v, now, { time: 'day', crowd: 20 }); lens(v, 1, () => { P('man', 120, 244, { h1: [26, -64 + w * 2], breath: br(now) }); P('woman', 164, 246, { face: -1, breath: br(now, 1) }); P('farmer', 72, 243, { h1: [15, -96], breath: br(now, 2) }); P('man2', 216, 245, { face: m ? 1 : -1, h1: m ? null : [20, -60], breath: br(now, 3) }); P('tguard', m ? 262 : 330, 246, { face: -1, h1: m ? [38, -76 + w] : null, breath: br(now, 4) }); P('tguard', m ? 306 : 372, 243, { face: -1, breath: br(now, 5) }); if (m) P('scribe', 348, 245, { face: -1, breath: br(now, 6) }); }); };

  return { lookout, days: lookout, last: lookout, sick: home, empty: home, busy: home, news: home, place: home, whisper: home, supper: home, meet, meet2: meet, meet3: meet, distant: meet, fall: meet, tomb, tomb2: tomb, tombnight: tomb, grave: tomb, inside, jordan, camp, foes, steps, visit, follow, away, council, council2: council, council3: council, romans, gather, ephraim, feast, court };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
