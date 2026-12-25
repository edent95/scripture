// 《撒母耳记上》第 16 章，「讲成故事」的写法：撒母耳去伯利恒，七个儿子都不是，最后叫回来一个放羊的；这孩子后来坐在睡不着的王旁边弹琴。
// 人是平涂的（people.js），长相与布景在 bible-stage.js；上帝只用上面来的光；扰乱扫罗的恶灵不画样子，只有暗下去的屋子。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';

const son = (base, cloth, shade, sash, hair, beard) => ({ ...FOLK[base], cloth, top: cloth, shade, sash, hair, beard: beard ? hair : 0, wrap: 0 });
const MORE = {
  jesse: { ...FOLK.elder, cloth: '#a4693f', top: '#a4693f', shade: '#80502f', sash: '#e9dcc0', wrap: '#e6d3ae', band: '#80502f' },
  eliab: son('brother', '#8f3f3a', '#6f2e2c', '#e0b860', '#4a2a1e', 1), abinadab: son('man', '#4f7a72', '#3b5e58', '#d9c08a', '#3a231b', 1), shammah: son('brother', '#a9813c', '#85632b', '#5a3a2a', '#2f1d18', 1),
  bro4: son('jacob', '#6a7f9c', '#50627b', '#e0c890', '#4a2a1e', 0), bro5: son('jacob', '#8a6a86', '#6b5068', '#e0c890', '#3a231b', 0), bro6: son('jacob', '#7f8f55', '#626f3f', '#5a3a2a', '#4a2a1e', 0), bro7: son('jacob', '#c08a5a', '#9a6b42', '#3f5f6f', '#3a231b', 0),
  shade: { skin: '#241a30', hair: '#241a30', top: '#241a30', edge: '#241a30', cloth: '#241a30', shade: '#241a30', sash: '#241a30', far: '#241a30', gown: 1 },
};
const SONS = ['eliab', 'abinadab', 'shammah', 'bro4', 'bro5', 'bro6', 'bro7'];

const court = { cx: 200, cy: 140, z: 0.9, pass: 0, hand: 0, beam: 0, ask: 0, no: 0, dav: 0, oil: 0, sam: 0, rise: 0, dusk: 0 };
const palace = { cx: 200, cy: 130, z: 0.9, pace: 1, lamp: 0, tell: 0, dav: 0, sit: 0, play: 0, calm: 0, grip: 0, bow: 0 };
const START = {
  once: { cx: 200, cy: 140, z: 1.1, up: 0, pour: 0 },
  room: { cx: 200, cy: 140, z: 0.95, up: 0, beam: 0, hand: 0, day: 0 },
  pour: { cx: 200, cy: 150, z: 1.6, fill: 0 },
  road: { cx: 90, cy: 160, z: 1.2, x: 20 },
  gate: { cx: 200, cy: 130, z: 0.8, x: 20, out: 0, bow: 0, talk: 0, robe: 0 },
  court, court2: { ...court, pass: 7, rise: 1 },
  hill: { cx: 200, cy: 140, z: 0.85, run: 0, turn: 0, dusk: 0 }, hill2: { cx: 200, cy: 150, z: 1.1, run: 0, turn: 0, dusk: 1 },
  once2: { cx: 200, cy: 130, z: 1.2, up: 1, pour: 0 },
  palace, hall: { ...palace, pace: 0, lamp: 0.55 }, hall2: { ...palace, pace: 0, lamp: 1 }, night: { ...palace, pace: 0, lamp: 0.75, dav: 1 },
  door: { cx: 200, cy: 140, z: 0.95, load: 0, go: 0 },
  trek: { cx: 80, cy: 150, z: 1.1, x: 30 },
  fires: { cx: 200, cy: 130, z: 1.1, on: 0 },
};
export const BEATS = chain(START, [
  ['亲手把油倒在扫罗头上', 'once', 8, { cx: 200, cy: 142, z: 1.5, pour: 1 }],
  ['墙上挂着一只羊角', 'room', 6, { cx: 215, cy: 142, z: 1.2 }],
  ['要到什么时候呢？」耶和华', 'room', 6, { cx: 185, cy: 150, z: 1.6, beam: 1 }],
  ['扫罗听见了，会杀我', 'room', 6, { cx: 165, cy: 152, z: 2.2, hand: 1 }],
  ['手里带一头小母牛', 'room', 6, { cx: 215, cy: 138, z: 1.3, up: 1, hand: 0 }],
  ['油慢慢流进羊角里', 'pour', 8, { cx: 200, cy: 150, z: 2.1, fill: 1 }],
  ['伯利恒是座小城', 'road', 8, { cx: 250, cy: 140, z: 0.95, x: 190 }],
  ['个个战战兢兢', 'gate', 7, { cx: 215, cy: 140, z: 1.05, x: 110, out: 1, bow: 1 }],
  ['是为平安来的，」撒母耳说', 'gate', 6, { cx: 200, cy: 155, z: 1.75, talk: 1, bow: 0 }],
  ['羊角在他的袍子底下', 'gate', 6, { cx: 116, cy: 172, z: 3, talk: 0, robe: 1 }],
  ['走在最前面的是老大', 'court', 7, { cx: 250, cy: 140, z: 0.95 }],
  ['耶和华的受膏者一定就在', 'court', 6, { cx: 230, cy: 146, z: 1.75, pass: 0.18 }],
  ['也是这么高', 'once2', 6, { cx: 205, cy: 118, z: 1.6 }],
  ['他的手已经摸到了羊角', 'court', 5, { cx: 172, cy: 168, z: 3, pass: 0.18, hand: 1 }],
  ['不要看他的相貌', 'court', 6, { cx: 215, cy: 130, z: 1.25, beam: 1 }],
  ['撒母耳把手放了下来', 'court', 5, { cx: 175, cy: 145, z: 1.9, hand: 0, beam: 0.3 }],
  ['耶西叫老二亚比拿达', 'court', 6, { cx: 200, cy: 145, z: 1.3, pass: 1.35, beam: 0 }],
  ['老三沙玛也走过去了', 'court', 6, { cx: 170, cy: 145, z: 1.5, pass: 2.7, no: 1 }],
  ['第四个，第五个', 'court', 8, { cx: 190, cy: 140, z: 1.05, pass: 6.3, no: 1 }],
  ['七个都走完了', 'court', 6, { cx: 90, cy: 140, z: 0.98, pass: 7, no: 0 }],
  ['这些年轻人是全部了吗', 'court2', 6, { cx: 215, cy: 150, z: 1.6, ask: 1 }],
  ['还剩下最小的，」他说', 'court2', 6, { cx: 240, cy: 145, z: 2, ask: 2 }],
  ['满院子的人都站着等', 'court2', 6, { cx: 215, cy: 142, z: 0.88, ask: 0 }],
  ['一个少年正在数他的羊', 'hill', 8, { cx: 215, cy: 150, z: 1.15, run: 1, turn: 1 }],
  ['红红的脸，眼睛很好看', 'court2', 7, { cx: 262, cy: 150, z: 1.6, dav: 1 }],
  ['膏他，就是他', 'court2', 6, { cx: 200, cy: 128, z: 1.05, dav: 2, beam: 1 }],
  ['油倒下来，流过那孩子的头发', 'court2', 8, { cx: 196, cy: 138, z: 2.4, sam: 1, oil: 1 }],
  ['这孩子叫大卫', 'court2', 6, { cx: 170, cy: 134, z: 1.15, beam: 1.4 }],
  ['风吹过来，他头发上', 'hill2', 7, { cx: 178, cy: 158, z: 2.1 }],
  ['扫罗那边，正好相反', 'palace', 6, { cx: 200, cy: 130, z: 0.85 }],
  ['从这面墙走到那面墙', 'palace', 7, { cx: 215, cy: 140, z: 1.35 }],
  ['仆人们躲在柱子后面', 'palace', 6, { cx: 45, cy: 148, z: 1.8 }],
  ['去找一个会弹琴的人', 'hall', 6, { cx: 180, cy: 142, z: 1.2, tell: 1 }],
  ['请你们为我找一个弹得好的人', 'hall', 6, { cx: 292, cy: 140, z: 1.9, tell: 0 }],
  ['有个年轻的仆人想起一个人', 'hall', 7, { cx: 90, cy: 146, z: 2, tell: 2 }],
  ['王的使者站在耶西家门口', 'door', 6, { cx: 200, cy: 142, z: 1.15 }],
  ['耶西牵出一头驴', 'door', 7, { cx: 185, cy: 152, z: 1.4, load: 1 }],
  ['大卫背上琴，走下了山坡', 'trek', 7, { cx: 235, cy: 150, z: 1.25, x: 200 }],
  ['他站到了扫罗面前', 'hall2', 6, { cx: 225, cy: 138, z: 1.25, dav: 1 }],
  ['扫罗一见就很喜欢他', 'hall2', 6, { cx: 255, cy: 140, z: 1.8, tell: 3 }],
  ['有一天夜里，它又来了', 'night', 6, { cx: 260, cy: 140, z: 1.45, grip: 1, lamp: 0.25 }],
  ['大卫没有退。他坐下来', 'night', 6, { cx: 200, cy: 150, z: 1.3, sit: 1 }],
  ['一根弦响了，又一根', 'night', 8, { cx: 184, cy: 176, z: 3.2, play: 1 }],
  ['扫罗的手一点一点松开', 'night', 7, { cx: 298, cy: 158, z: 2.3, grip: 0, calm: 1, lamp: 0.7 }],
  ['大卫不敢停', 'night', 7, { cx: 235, cy: 145, z: 1.1, lamp: 1 }],
  ['非利士人正在点起营火', 'fires', 9, { cx: 200, cy: 142, z: 0.8, on: 1 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), { poly, limb, box, oval, glow, fade, put, lens, person, blaze, cam, flat, ridge, sky, above, sheep, donkey, jar, altar, house, bush, rock, wash, staff, palm, oil, soldier, tent, stars } = S;
  const last = {}; const gait = (id, x) => { const go = Math.abs(x - (last[id] ?? x)) > 0.04; last[id] = x; return go ? x * 0.13 : null; };
  /** 羊角：角口在 (x, y)，尖头弯到右下；rot 转多少 */
  const horn = (x, y, k, rot = 0, full = 0, flip = 1) => put(x, y, k, () => {
    g.beginPath(); g.moveTo(-8, 0); g.quadraticCurveTo(-7, 26, 27, 38); g.quadraticCurveTo(9, 22, 8, 0); g.closePath(); g.fillStyle = '#ead6a6'; g.fill();
    g.beginPath(); g.moveTo(-8, 0); g.quadraticCurveTo(-7, 26, 27, 38); g.quadraticCurveTo(-1, 25, -3, 0); g.closePath(); g.fillStyle = '#b8935c'; g.fill();
    limb([[-7, 10], [8, 9]], '#8a5a34', 2); limb([[-1, 24], [10, 19]], '#8a5a34', 2); limb([[20, 34.5], [22, 33.5]], '#6b4530', 3);
    oval(0, 0, 8.6, 3, '#c99a45'); oval(0, 0, 6.4, 1.9, full ? '#ffd870' : '#4a3020');
  }, rot, flip);
  /** 琴：底在 (x, y)，高约 42；play 在弹，弦会颤 */
  const lyre = (x, y, k, now, play = 0, rot = 0) => put(x, y, k, () => {
    for (const e of [-1, 1]) { g.beginPath(); g.moveTo(e * 8, -10); g.bezierCurveTo(e * 19, -20, e * 9, -32, e * 15, -44); g.strokeStyle = '#8a5030'; g.lineWidth = 4; g.lineCap = 'round'; g.stroke(); }
    limb([[-18, -41], [18, -41]], '#a8683a', 3.4); g.beginPath(); g.roundRect(-13, -14, 26, 14, 5); g.fillStyle = '#b8743f'; g.fill(); box(-10, -5, 20, 2, '#e8b978', 1);
    for (let n = 0; n < 6; n++) { const u = -7.5 + n * 3, w = play * Math.sin(now * 38 + n * 2) * 0.8 * Math.max(0, Math.sin(now * 2.2 - n * 0.9)); g.beginPath(); g.moveTo(u, -8); g.quadraticCurveTo(u + w * 2, -25, u, -41); g.strokeStyle = '#fbf0d0'; g.lineWidth = 0.8; g.stroke(); }
  }, rot);
  /** 小母牛，头朝右 */
  const heifer = (x, y, k, now, go = 0) => put(x, y, k, () => {
    const c = '#b8713f', d = '#8f5530', q = (n) => (go ? Math.sin(x * 0.13 + n) * 6 : 0);
    for (const [u, n] of [[-24, 0], [15, 3]]) limb([[u, -26], [u + q(n), -2]], d, 7); for (const [u, n] of [[-17, 2], [22, 5]]) limb([[u, -26], [u + q(n), -2]], c, 7); oval(0, -38, 33, 15, c); limb([[-31, -44], [-38, -30], [-37, -14 + Math.sin(now * 1.4) * 3]], d, 3);
    const h = Math.sin(now * 0.9) * 1.5; poly([[22, -50], [40, -60 + h], [46, -44 + h], [28, -28]], c); limb([[43, -56 + h], [55, -45 + h]], c, 12); oval(57, -43 + h, 5, 5, '#e2bb9c'); limb([[41, -63 + h], [40, -69 + h]], '#efe3c8', 3); limb([[46, -62 + h], [48, -68 + h]], '#efe3c8', 3); oval(35, -57 + h, 7, 3.2, d, 0.4); oval(-4, -42, 10, 6, '#e8cfae');
  });
  const goat = (x, y, k, now) => { sheep(x, y, k, now, '#d9c4a2'); limb([[x + 17 * k, y - 24 * k], [x + 13 * k, y - 32 * k]], '#6b5a44', 2 * k); };
  const loaf = (x, y, k = 1) => { oval(x, y, 9 * k, 4.6 * k, '#c98a45'); oval(x - k, y - 1.2 * k, 7 * k, 3 * k, '#e6b066'); };
  /** 伯利恒：山头上一小堆石头房子 */
  const town = (x, y, k, lit = 0) => put(x, y, k, () => { for (const [u, v, q, c, d] of [[-120, 0, 0.8], [-78, -16, 0.9, '#c9ac80', '#a88b60'], [-30, -30, 1], [24, -36, 1.1, '#e2caa0', '#bfa276'], [76, -22, 0.95], [122, -4, 0.85, '#c9ac80', '#a88b60'], [-52, 4, 0.8, '#e2caa0', '#bfa276'], [2, -2, 0.9], [52, 4, 0.8, '#c9ac80', '#a88b60']]) house(u, v, q, lit, c ?? '#d8bd92', d ?? '#b99b70'); });
  const wall = (c, d, y = 215) => { box(-1600, -900, 3600, 900 + y, c); box(-1600, y, 3600, 900, d); };

  const SETS = {
    /** 从前：清早的路口，撒母耳把油倒在扫罗头上；up 是扫罗站起来 */
    once({ now, p }) {
      const flask = (x, y, k, rot) => put(x, y, k, () => { oval(0, 0, 11, 12.5, '#a8623c'); oval(-3, -2, 5, 7, '#c98a5c'); box(-3.6, -21, 7.2, 12, '#a8623c'); box(-6, -24, 12, 4.4, '#7d4429', 1.5); limb([[-10, -2], [10, -2]], '#ecd2a0', 1.8); }, rot); // 小油瓶：膏扫罗用的是瓶，膏大卫才用角
      const v = cam(p, now); sky('dawn', v, now, { sun: [330, 120, 15] });
      lens(v, 1, () => { flat(212, '#b99468'); ridge(216, 5, '#a8835a', 0.03); bush(330, 216, 1); bush(40, 218, 0.8, '#7f8f5a'); rock(238, 222, 1.1);
        glow(226, 130, 110, 0.35); person('saulyoung', 224, 222, { k: 1.2, face: -1, sit: 1 - p.up, seat: 17, nod: lerp(0.35, 0.05, p.up), breath: Math.sin(now * 1.5) * 0.5 });
        const h = [33, lerp(-102, -72, p.up)]; person('samuel', 168, 222, { h1: h, h2: [20, -62], nod: lerp(0.1, -0.28, p.up) });
        const hx = 168 + h[0], hy = 222 + h[1]; if (p.up < 0.5) { flask(hx + 3, hy - 2, 0.72, 2.3); if (p.pour > 0.2) { limb([[hx + 11, hy + 5], [hx + 13, hy + 13 + 7 * p.pour]], '#ffd870', 2.6); oval(hx + 14, hy + 20, 7, 3, '#ffd870'); } } else flask(hx, hy - 5, 0.72, 0);
      });
    },
    /** 撒母耳在拉玛的家：坐在凳上，羊角挂在墙上，窗外是黄昏 */
    room({ now, p }) {
      const v = cam(p, now);
      lens(v, 1, () => { wall('#7d5f4c', '#5e4437'); for (let n = 0; n < 34; n++) box(-420 + n * 38 + RN[n] * 16, -60 + RN[n + 40] * 250, 24, 2.4, 'rgba(50,32,26,.2)', 1);
        box(296, 44, 64, 66, '#4a3429', 4); g.save(); g.beginPath(); g.rect(301, 49, 54, 56); g.clip(); { const q = g.createLinearGradient(0, 49, 0, 105); q.addColorStop(0, '#5a3f78'); q.addColorStop(1, '#f0a070'); g.fillStyle = q; g.fillRect(301, 49, 54, 56); } oval(330, 122, 40, 28, '#5f4668'); g.restore();
        poly([[301, 105], [355, 105], [270, 214], [170, 214]], 'rgba(255,186,120,.1)');
        limb([[238, 86], [238, 92]], '#3a2620', 4); limb([[230, 104], [238, 88], [247, 104]], '#4a3020', 1.6); horn(233, 104, 0.95); // 挂着的空角
        box(20, 120, 84, 7, '#5a3d2e', 1); jar(42, 120, 0.8); jar(80, 120, 0.65, '#a8744a'); box(-60, 185, 54, 30, '#6b4a34', 3); oil(-34, 184, 0.9, now, 0.8);
        box(136, 196, 52, 6, '#6b4632', 2); limb([[142, 200], [142, 215]], '#5a3a2a', 4); limb([[182, 200], [182, 215]], '#5a3a2a', 4);
        above(170, 190, p.beam, now);
        const u = p.up, h1 = p.hand > 0.02 ? [lerp(17, 26, p.hand), lerp(-31, -52, p.hand)] : undefined;
        person('samuel', lerp(163, 190, u), 218, { sit: 1 - u, seat: 20, nod: lerp(0.42 - 0.5 * p.beam, -0.15, u), lean: 0.14 * (1 - u), h1: u > 0.5 ? [30, -90] : h1, breath: Math.sin(now * 1.3) * 0.6 });
      });
    },
    /** 近景：油从罐子里流进羊角 */
    pour({ now, p, s }) {
      const v = cam(p, now);
      lens(v, 1, () => { wall('#5c4338', '#7a5638', 196); box(-1600, 196, 3600, 5, '#94694a'); oil(300, 194, 1.5, now, 1); oil(80, 194, 1.2, now, 0.7);
        const f = p.fill, on = ramp(s, 0.6, 1.4) * (1 - ramp(s, 6.6, 7.4)); glow(196, 150, 90, 0.2 + 0.35 * f);
        put(236, 118, 1.5, () => { jar(0, 14, 1); }, -1.15 * (0.5 + 0.5 * on)); limb([[300, 150], [262, 122], [246, 112]], '#e9e2d0', 17); limb([[262, 122], [246, 112]], '#a56d47', 10); oval(244, 111, 7, 7, '#a56d47');
        if (on > 0.02) { limb([[202, 124], [190, 136 + 8 * on]], '#ffd870', 3.4 * on); }
        horn(189, 146, 1.5, 0, 1); oval(189, 146, 10, 3 * (0.4 + 0.6 * f), '#ffd870'); if (f > 0.9) limb([[180, 148], [179, 156 + Math.sin(now) * 1.5]], '#ffd870', 2);
        limb([[96, 190], [150, 178], [186, 172]], '#e9e2d0', 18); limb([[150, 178], [184, 172]], '#a56d47', 10); for (const n of [0, 1, 2, 3]) limb([[182, 165 + n * 5], [200, 163 + n * 5]], '#a56d47', 5);
      });
    },
    /** 去伯利恒的路：老人牵着牛 */
    road({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [90, 40, 13], hills: ['#9aa38c', '#8a9470'] });
      lens(v, 0.6, () => { poly([[180, 215], [260, 172], [330, 150], [430, 150], [520, 176], [620, 215]], '#a89a68'); town(385, 164, 0.62); });
      lens(v, 1, () => { ridge(208, 6, '#b5a26c', 0.012, 2); poly([[-1500, 218], [1900, 212], [1900, 236], [-1500, 240]], '#d9bd8a'); flat(236, '#b09a62'); for (let n = 0; n < 9; n++) bush(-260 + n * 97, 212 + (n % 2) * 40, 0.5 + RN[n] * 0.4, n % 2 ? '#7f925a' : '#93a066'); rock(130, 246, 0.7);
        const x = p.x, st = gait('road', x); limb([[x + 7, 188], [x - 28, 184], [x - 50, 190]], '#8a6a44', 1.6); heifer(x - 92, 230, 0.92, now, st !== null); person('samuel', x, 230, { step: st, h1: [20, -60], h2: [-8, -42] }); staff(x + 20, 230, 74); });
    },
    /** 伯利恒城门口：长老发着抖迎出来；robe 是羊角在袍子底下露出一点 */
    gate({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { hills: ['#9aa38c', '#8a9470'] });
      lens(v, 1, () => { flat(210, '#cdb07c'); for (const [u, w, q] of [[150, 190, 1.2], [250, 175, 1.3], [350, 185, 1.2], [450, 180, 1.3], [560, 190, 1.2]]) house(u + 40, w - 30, q, 0, u % 100 ? '#cdb085' : '#d8bd92');
        box(212, 118, 900, 98, '#c4a274'); for (let n = 0; n < 40; n++) box(222 + RN[n] * 760, 124 + RN[n + 50] * 80, 20, 3, 'rgba(90,64,40,.22)', 1); for (let n = 0; n < 30; n++) box(212 + n * 30, 109, 18, 12, '#c4a274');
        box(292, 96, 86, 120, '#b08d60'); box(286, 90, 98, 9, '#8f6f48', 1); g.beginPath(); g.moveTo(308, 216); g.lineTo(308, 150); g.arc(335, 150, 27, Math.PI, 0); g.lineTo(362, 216); g.closePath(); g.fillStyle = '#e6d3a6'; g.fill(); poly([[308, 216], [362, 216], [356, 196], [314, 196]], '#d2b684');
        palm(130, 210, 1.1, now); bush(-40, 214, 1); flat(228, '#c0a26c');
        const sh = p.bow * Math.sin(now * 13) * 0.7;
        for (const [who, a, b, y] of [['man2', 345, 268, 222], ['man', 330, 236, 226], ['elder', 320, 200, 230]]) { const x = lerp(a, b, p.out); person(who, x + sh, y, { face: -1, step: gait('g' + who, x), lean: 0.16 * p.bow, nod: 0.3 * p.bow, h1: [16, -56], h2: [18, -52] }); }
        const x = p.x, st = gait('gs', x); limb([[x + 4, 190], [x - 24, 188], [x - 46, 194]], '#8a6a44', 1.6); heifer(x - 90, 232, 0.92, now, st !== null); person('samuel', x, 232, { step: st, h1: p.robe > 0.3 ? [9, -46] : p.talk ? [16 + 12 * p.talk, -40 - 22 * p.talk] : [20, -58] }); if (!p.talk && p.robe < 0.3) staff(x + 20, 232, 74);
        if (p.robe > 0.02) { horn(x + 4, 192, 0.42 * p.robe, -0.2); limb([[x - 8, 178], [x + 1, 191]], '#c4bca6', 5); limb([[x + 12, 187], [x + 1, 189]], '#a56d47', 5); } });
    },
    /** 耶西家的院子：儿子们一个一个从撒母耳面前走过；后来最小的那个从门口跑进来 */
    court({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { hills: ['#a8a58c', '#968f6c'] });
      lens(v, 1, () => {
        flat(204, '#d6ba88'); box(-300, 108, 1100, 98, '#d2b385'); box(-300, 100, 1100, 10, '#b5946a'); for (let n = 0; n < 44; n++) box(-290 + RN[n] * 1060, 116 + RN[n + 60] * 78, 20, 3, 'rgba(100,72,44,.2)', 1);
        box(296, 60, 150, 146, '#e0c79a'); box(290, 52, 162, 11, '#b5946a', 1); box(330, 118, 46, 88, '#5a4030', 3); box(398, 100, 26, 26, '#5a4030', 2); limb([[326, 117], [380, 117]], '#8a6442', 6);
        limb([[-60, 100], [60, 92], [180, 100]], '#6f8a4a', 6); for (let n = 0; n < 11; n++) oval(-56 + n * 23, 100 - (n % 3) * 4, 13, 9, n % 2 ? '#7f9a55' : '#6b8748'); // 墙头的葡萄藤
        altar(20, 206, 0.95, now, 16); for (let n = 0; n < 6; n++) { const u = (((now * 0.12 + n / 6) % 1) + 1) % 1; oval(20 + Math.sin(u * 5 + n) * 7, 156 - u * 90, 5 + u * 11, 4 + u * 8, `rgba(248,242,230,${0.32 * (1 - u)})`); }
        box(214, 180, 92, 6, '#8a5f3f', 2); for (const u of [220, 299]) limb([[u, 184], [u, 206]], '#74492f', 5); for (let n = 0; n < 4; n++) loaf(230 + n * 15, 176 - (n % 2) * 2); jar(294, 181, 0.55); // 摆好的饭
        flat(238, '#c8aa76'); above(p.dav > 1 ? 205 : 200, 214, p.beam, now);
        const sx = 172, davx = p.dav <= 1 ? lerp(352, 262, cl(p.dav)) : lerp(262, 212, cl(p.dav - 1));
        const men = SONS.map((who, i) => { const u = cl(p.pass - i), wait = i - cl(p.pass, 0, 6.99); return { who, i, u, x: u > 0 ? lerp(300, 116 - (6 - i) * 34, u) : 300 + Math.max(0, wait) * 36, y: 226 + (i % 2) * 5 }; });
        const draw = ({ who, i, u, x, y }) => person(who, x, y, { k: i ? 0.98 : 1.2, face: u >= 0.995 ? 1 : -1, step: gait('c' + i, x), nod: 0.05, breath: Math.sin(now * 1.4 + i) * 0.5 });
        men.filter((m) => m.x > 178).reverse().forEach(draw);
        const ask = p.ask; person('jesse', 262 + 42 * cl(p.dav), 212, { k: 0.97, face: -1, h1: [12, -48], h2: ask > 1 ? [-5 - 32 * (ask - 1), -40 - 32 * (ask - 1)] : undefined, nod: ask > 1.4 ? 0.22 : 0.05 });
        const hand = p.hand, no = p.no * Math.sin(now * 5) * 0.12, pr = p.oil;
        const h1 = p.sam > 0.02 ? [lerp(12, 33, p.sam), lerp(-46, -103, p.sam)] : hand > 0.02 ? [lerp(10, 10, hand), lerp(-40, -48, hand)] : ask > 0.02 && ask < 1.5 ? [28, -62] : [18, -52];
        if (p.dav > 0.02) { person('davidboy', davx, 224, { k: 0.84, face: -1, step: gait('dav', davx), nod: 0.08 + 0.4 * p.sam, lean: 0.1 * p.sam, breath: (1 - cl(p.dav - 1)) * Math.sin(now * 6) * 1.2 }); if (p.sam < 0.05) for (let n = 0; n < 3; n++) limb([[davx - 2 + n * 3, 224 - 86 - (n % 2) * 2], [davx + n * 3, 224 - 90 - (n % 2) * 3]], '#8fa04a', 1.2); }
        person('samuel', sx, 220, { h1, nod: 0.06 + no * 2, lean: 0.03 });
        if (p.sam > 0.4) { const hx = sx + h1[0], hy = 220 + h1[1]; horn(hx + 10, hy + 2, 0.6, 2.75, 1); if (pr > 0.05) { limb([[hx + 10, hy + 4], [hx + 8, hy + 12 + 6 * pr]], '#ffd870', 2.6); oval(davx - 5, 224 - 89, 7 * pr, 2.6 * pr, '#ffd870'); limb([[davx - 10, 137], [davx - 14, 137 + 15 * pr]], '#ffd870', 2); limb([[davx + 1, 137], [davx + 1, 137 + 10 * pr]], '#ffd870', 1.6); glow(davx - 4, 140, 46, 0.45 * pr); } }
        else { horn(sx + 7, 176, 0.5, -0.1, 1); if (hand > 0.3) limb([[sx + 5, 174], [sx + 13, 177]], '#a56d47', 6); }
        men.filter((m) => m.x <= 178).forEach(draw);
      });
    },
    /** 城外的山坡：放羊的少年；run 有人跑来 */
    hill({ now, p }) {
      const v = cam(p, now), d = p.dusk > 0.5; sky(d ? 'dusk' : 'day', v, now, { sun: d ? [320, 128, 16] : [320, 34, 13], hills: d ? ['#6f5a86', '#5a4a6e'] : ['#9aa88e', '#869a6c'] });
      const c = d ? ['#6f6a56', '#5c5a4c', '#55503f'] : ['#9fae66', '#8a9c56', '#7a8c4a'];
      lens(v, 0.6, () => { poly([[-900, 230], [-500, 190], [-60, 150], [60, 168], [240, 215], [240, 600], [-900, 600]], c[1]); town(-90, 164, 0.42, d ? 1 : 0); });
      lens(v, 1, () => { ridge(222, 16, c[0], 0.009, 1.2); flat(232, c[1]);
        for (let n = 0; n < 90; n++) { const x = -420 + RN[n] * 1300, y = 226 + RN[n + 90] * 66, w = Math.sin(now * 1.6 + x * 0.04) * 3; limb([[x, y], [x + w, y - 7]], c[2], 1.6); }
        for (const [n, x, y, k, f] of [[0, 252, 226, 0.95, -1], [1, 296, 238, 1.05, 1], [2, 330, 222, 0.85, -1], [3, 76, 236, 1, 1], [4, 366, 246, 1.05, -1], [5, 30, 226, 0.85, 1], [6, 410, 230, 0.9, 1], [7, 270, 252, 1.1, -1], [8, -20, 244, 1, 1]]) sheep(x, y, k, now + n, d ? '#d9c8c0' : '#f2ead9', f, n % 3 ? 0.9 : 0.1);
        const back = p.turn > 0.6; person('davidboy', 178, 234, { k: 0.88, face: back && !d ? -1 : 1, sit: d ? 1 : 0, seat: 16, h1: d ? [22, -34] : back ? [14, -48] : [34, -66 + Math.sin(now * 3) * 3], nod: d ? -0.2 : 0 });
        if (d) { rock(174, 236, 0.9, '#7a6a66', '#645656'); person('davidboy', 178, 234, { k: 0.88, sit: 1, seat: 16, h1: [6, -73], h2: [20, -34], nod: -0.12 }); lyre(222, 238, 0.85, now, 0, 0.2); for (let n = 0; n < 3; n++) { const y = 138 + n * 12, x = 120 + (((now * 46 + n * 60) % 180) + 180) % 180; limb([[x, y], [x + 20, y - 2], [x + 34, y + 1]], 'rgba(255,236,210,.3)', 1.4); } glow(182, 148, 40, 0.35); } else staff(196, 234, 78, 1);
        if (p.run > 0.01) { const x = lerp(-110, 104, p.run); person('servant', x, 232, { k: 0.95, step: gait('run', x), lean: 0.2, h1: [30, -84 + Math.sin(now * 6) * 4] }); } });
    },
    /** 扫罗的屋子：柱子、王座、一扇窗。pace 走来走去；lamp 灯有多亮；dav 大卫在不在；grip 手攥紧 */
    palace({ now, p }) {
      const v = cam(p, now), L = p.lamp, tone = (a, b) => `rgb(${a.map((q, i) => Math.round(lerp(q, b[i], L))).join(',')})`;
      lens(v, 1, () => { wall(tone([44, 34, 58], [122, 78, 66]), tone([30, 23, 42], [88, 56, 50])); for (let n = 0; n < 40; n++) box(-420 + RN[n] * 1240, -60 + RN[n + 50] * 250, 28, 3, 'rgba(20,12,24,.22)', 1);
        box(196, 40, 58, 74, tone([30, 22, 40], [84, 54, 46]), 4); box(201, 45, 48, 64, '#141a3e'); g.save(); g.beginPath(); g.rect(201, 45, 48, 64); g.clip(); oval(232, 62, 8, 8, '#f1ecd8'); for (let n = 0; n < 9; n++) oval(204 + RN[n] * 42, 50 + RN[n + 9] * 50, 0.9, 0.9, '#e6e2ff'); g.restore(); poly([[201, 109], [249, 109], [214, 216], [130, 216]], `rgba(190,205,255,${0.1 * (1 - L * 0.7)})`);
        for (const x of [-240, -120, 10, 390, 510, 630]) { box(x - 14, -300, 28, 516, tone([58, 44, 72], [150, 100, 76])); box(x + 5, -300, 9, 516, tone([44, 33, 56], [120, 78, 60])); box(x - 20, 206, 40, 12, tone([66, 50, 78], [166, 114, 84]), 2); }
        for (const x of [100, 356]) { limb([[x, 104], [x, 116]], '#3a2620', 4); oil(x, 104, 1.1, now, L > 0.05 ? L * (0.92 + 0.08 * Math.sin(now * 9)) : 0); }
        poly([[-80, 216], [420, 216], [450, 240], [-110, 240]], tone([58, 28, 52], [140, 50, 56])); limb([[-108, 238], [448, 238]], tone([90, 66, 60], [224, 168, 90]), 2.4);
        const pace = p.pace > 0.5, sx = pace ? 216 + Math.sin(now * 0.62) * 96 : 312, f = pace ? (Math.cos(now * 0.62) > 0 ? 1 : -1) : -1;
        if (pace) person('shade', sx + 26 * f, 216, { k: 1.75, face: f, step: sx * 0.09, lean: 0.12, h1: [28, -56] }); // 墙上的大影子
        box(288, 184, 52, 32, tone([72, 40, 48], [150, 74, 54]), 3); box(322, 88, 20, 128, tone([84, 48, 52], [176, 92, 60]), 4); oval(332, 84, 11, 11, tone([120, 90, 60], [230, 176, 90])); box(284, 181, 50, 6, tone([110, 80, 60], [224, 168, 90]), 2);
        // 仆人
        const say = p.tell, sv = (who, x, o) => person(who, x, 222, { k: 0.95, ...o });
        if (pace) { sv('servant', -4, { nod: 0.2, lean: 0.1, h1: [12, -58] }); sv('man', 34, { nod: 0.1, h1: [14, -56] }); sv('servant', 68, { nod: 0.25, lean: 0.12 }); box(0, -300, 28, 528, tone([58, 44, 72], [150, 100, 76])); box(19, -300, 9, 528, tone([44, 33, 56], [120, 78, 60])); box(-6, 218, 40, 12, tone([66, 50, 78], [166, 114, 84]), 2); }
        else { const bk = -18 * p.grip; sv('man', 30 + bk, { h1: say > 0.4 && say < 1.6 ? [30, -62] : [12, -44], nod: 0.12 }); sv('servant', 96 + bk * 1.6, { h1: say > 1.6 && say < 2.5 ? [28, -66] : [10, -42], nod: say > 1.6 && say < 2.5 ? -0.12 : 0.2 }); }
        // 扫罗
        if (pace) { person('saul', sx, 226, { k: 1.2, face: f, step: sx * 0.12, lean: 0.12, nod: 0.24, h1: [20, -58] }); const hx = sx + 24 * f, hy = 226 - 70; limb([[hx, hy + 62], [hx, hy - 74]], '#8a5a34', 3.2); limb([[hx, hy + 9], [hx, hy - 7]], '#c9a04a', 4.4); poly([[hx - 5, hy - 72], [hx, hy - 92], [hx + 5, hy - 72]], '#c9ced6'); }
        else { const gr = p.grip, tr = gr * Math.sin(now * 17) * 0.7, cm = p.calm; person('saul', 312 + tr, 222, { k: 1.2, face: -1, sit: 1, seat: 32, lean: lerp(0.02, 0.26, gr) - 0.1 * cm, nod: lerp(0.04, 0.42, gr) - 0.16 * cm, h1: gr > 0.05 ? [lerp(20, 13, gr), lerp(-43, -54, gr)] : say > 2.5 ? [34, -66] : say < 0.5 && !cm && L < 0.6 ? [32, -64] : [20, -42], h2: gr > 0.05 ? [14, -52] : [15, -41], breath: Math.sin(now * (gr > 0.2 ? 5 : 1.1)) * 0.9 }); limb([[356, 224], [370, 118]], '#c9a26a', 3); poly([[365, 119], [372, 98], [375, 120]], '#c9ced6'); }
        // 大卫和琴
        if (p.dav > 0.02) { const x = lerp(84, 190, cl(p.dav)), q = p.sit, pl = p.play, w = Math.sin(now * 2.2); if (q > 0.3) box(x - 18, 204, 30, 20, '#5a3a2e', 2);
          person('davidboy', x, 224, { k: 0.88, face: 1, step: gait('pd', x), sit: q, seat: 24, nod: 0.05 + 0.2 * q + (pl ? w * 0.05 : 0), h1: q > 0.3 ? undefined : [14, -44], h2: q > 0.3 ? [24, -56] : undefined });
          if (q > 0.3) { lyre(x + 21, 206, 0.92, now, pl, 0.12); const hx = x + (18 + 7 * (pl ? w : 0)), hy = 181 + (pl ? Math.cos(now * 1.7) * 3 : 4); limb([[x + 3, 224 - 0.88 * 54], [x + 9, 224 - 0.88 * 36], [hx, hy]], '#b57c55', 6); oval(hx, hy, 4, 3.4, '#b57c55'); for (const n of [-1, 0, 1]) limb([[hx, hy + n * 1.6], [hx + 5, hy + n * 2.4]], '#b57c55', 1.8);
            if (pl > 0.2) for (let n = 0; n < 7; n++) { const u = (((now * 0.16 + n / 7) % 1) + 1) % 1; oval(x + 30 + u * 96, 170 - u * 34 + Math.sin(u * 9 + n) * 7, 1.8, 1.8, `rgba(255,222,150,${0.75 * pl * Math.sin(Math.PI * u)})`); } }
          else lyre(x - 13, 198, 0.75, now, 0, -0.3); }
        box(-1600, -900, 3600, 2200, `rgba(12,8,28,${0.34 * (1 - L)})`);
      });
    },
    /** 耶西家门口：使者来了；load 牵出驴，装上礼物 */
    door({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { hills: ['#9aa38c', '#8a9470'] });
      lens(v, 1, () => { flat(208, '#cfb27e'); box(206, 74, 190, 138, '#dcc194'); box(198, 64, 206, 12, '#b5946a', 1); box(270, 122, 48, 90, '#5a4030', 3); box(222, 104, 26, 26, '#5a4030', 2); box(346, 104, 26, 26, '#5a4030', 2); limb([[266, 121], [322, 121]], '#8a6442', 6); for (let n = 0; n < 14; n++) box(212 + RN[n] * 160, 84 + RN[n + 20] * 118, 20, 3, 'rgba(100,72,44,.2)', 1);
        palm(452, 212, 1.05, now); bush(-60, 214, 1.1); jar(238, 216, 0.9); flat(230, '#c2a470');
        person('soldier', 52, 224, { h1: [20, -60] }); limb([[72, 226], [72, 110]], '#c9a26a', 3); poly([[67, 112], [72, 94], [77, 112]], '#c9ced6'); person('servant', 100, 228, { h1: p.load > 0.5 ? [10, -42] : [32, -66] });
        const l = p.load, dx = lerp(420, 208, l); if (l > 0.02) { donkey(dx, 236, 1.12, now, { face: -1, load: 1, go: l < 0.98 }); for (let n = 0; n < 5; n++) loaf(dx - 12 + n * 7, 186 - (n % 2) * 4, 0.8); oval(dx + 25, 202, 8, 12, '#7a4a34', 0.2); limb([[dx + 23, 190], [dx + 21, 185]], '#5a3426', 4); goat(lerp(450, 262, l), 240, 1, now); }
        const jx = lerp(292, 268, l); person('jesse', jx, 222, { face: -1, step: gait('jj', jx), h1: l > 0.5 ? [28, -56] : [14, -46], nod: 0.06 });
        if (l > 0.02) { const x = lerp(470, 156, l); person('davidboy', x, 234, { k: 0.88, face: l > 0.98 ? 1 : -1, step: gait('dd', x), h1: [20, -48] }); } });
    },
    /** 大卫牵着驴去见王，琴背在背上 */
    trek({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [80, 118, 15] });
      lens(v, 0.6, () => { poly([[-900, 240], [-300, 150], [-40, 140], [80, 172], [220, 222], [220, 600], [-900, 600]], '#a08a5c'); town(-110, 156, 0.5); });
      lens(v, 1, () => { poly([[-1500, 60], [-60, 188], [160, 216], [420, 226], [1900, 230], [1900, 900], [-1500, 900]], '#b59a62'); poly([[-60, 196], [160, 222], [420, 232], [1900, 236], [1900, 250], [420, 250], [120, 244], [-60, 216], [-1500, 80], [-1500, 62]], '#dcc08c'); for (let n = 0; n < 7; n++) bush(20 + n * 88, 262 + (n % 2) * 16, 0.6 + RN[n] * 0.4, '#8a9458'); rock(330, 226, 0.8);
        const x = p.x, y = (u) => (u < 160 ? lerp(198, 230, cl((u + 60) / 220)) : lerp(230, 240, cl((u - 160) / 260))), st = gait('tk', x); limb([[x + 10, y(x) - 36], [x - 30, y(x) - 44]], '#8a6a44', 1.6); goat(x - 128, y(x - 128) + 3, 0.95, now); donkey(x - 72, y(x - 72) + 2, 1.05, now, { load: 1, go: st !== null }); for (let n = 0; n < 5; n++) loaf(x - 90 + n * 7, y(x - 72) - 46 - (n % 2) * 4, 0.75);
        lyre(x - 12, y(x) - 30, 0.85, now, 0, -0.35); person('davidboy', x, y(x) + 2, { k: 0.88, step: st, h1: [12, -42], h2: [-16, -46] }); limb([[x - 10, y(x) - 68], [x + 9, y(x) - 44]], '#6b4530', 2); });
    },
    /** 西边的山头：非利士人的营火一堆一堆亮起来 */
    fires({ now, p, s }) {
      const v = cam(p, now); sky('night', v, now, { sun: [80, 26, 12], hills: ['#262c58', '#1c2148'] });
      lens(v, 0.75, () => { ridge(206, 34, '#1a1c3c', 0.008, 2.4); for (let n = 0; n < 12; n++) { const x = -150 + n * 62, on = ramp(s, 0.5 + n * 0.3, 1.2 + n * 0.3) * p.on, y = 206 - 34 * (0.6 + 0.4 * Math.sin(x * 0.008 + 2.4) + 0.22 * Math.sin(x * 0.0216 + 4.8)) + 3; if (on > 0.03) { glow(x, y - 4, 20, 0.6 * on, '255,160,80'); oval(x, y - 2, 2.4, 3.6 * on, '#ffc76a'); } } });
      lens(v, 1, () => { ridge(244, 14, '#141530', 0.01, 0.6); for (let n = 0; n < 5; n++) { const x = 6 + n * 98, on = ramp(s, 1 + n * 0.75, 1.7 + n * 0.75) * p.on, y = 238 + (n % 2) * 8; tent(x + 40, y - 2, 0.42, 0, '#2c2444', '#221c38'); for (const u of [-15, -8, 14, 21]) soldier(x + u, y + 2, 1.5, on > 0.4 ? '#5a2c36' : '#26203c', on > 0.4 ? '#8a5a3c' : '#2c2540'); if (on > 0.03) blaze(x, y, 12, 17 * on, now + n); } });
    },
  };
  return { ...SETS, once2: SETS.once, court2: SETS.court, hill2: SETS.hill, hall: SETS.palace, hall2: SETS.palace, night: SETS.palace };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
