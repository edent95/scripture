// 《薄伽梵歌》第 2 章，「讲成故事」的写法：阿周那说完「我不打了」就不出声；黑天在两军中间一句一句讲，他听进去一点，最后冒出一个新问题。
// 人是平涂的（people.js），战车与宫殿在 gita-stage.js；这里只写这一章自己的布景。p 里的 cx、cy、z 是镜头。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { COURT, FIELD, gitaStage } from './gita-stage.js';
import { RN, chain } from './people.js';

const START = {
  field: { ...FIELD, tear: 0, pull: 0 }, court: COURT,
  past: { cx: 190, cy: 156, z: 1.1, run: 0 }, choose: { cx: 175, cy: 160, z: 1.2, red: 0 },
  ages: { on: 0 }, tree: { cx: 200, cy: 140, z: 1.25, man: 0 }, river: { cx: 190, cy: 160, z: 1.15, on: 0 }, four: { z: 1.3 },
  mist: { cx: 60, cy: 170, z: 1.5 }, gate: { open: 0, z: 1.25 }, camp: { cx: 200, cy: 160, z: 0.85 }, scale: { z: 1.3, cy: 160 },
  fork: { cx: 190, cy: 200, z: 1.7 }, rite: { cx: 130, cy: 165, z: 1.5 }, well: { cx: 200, cy: 170, z: 1.5, flood: 0 },
  arrow: { cx: 95, cy: 158, z: 1.3, fly: 0 }, wood: { on: 0, z: 1.3 }, turtle: { z: 1.1 }, plate: { cx: 150, cy: 176, z: 1.5, push: 0 },
  market: { cx: 190, cy: 160, z: 1.2, on: 0 }, steps: { on: 0 }, boat: { z: 1.05 }, night: { cx: 200, cy: 130, z: 0.85, day: 0 }, ocean: { cx: 200, cy: 130, z: 0.8 },
};
export const BEATS = chain(START, [
  ['弓已经扔在车板上了', 'field', 6, { cx: 208, cy: 196, z: 2.7, turn: 0, lean: 0.4, nod: 0.5, tear: 1 }],
  ['几万人在等他先射出第一箭', 'field', 6, { cx: 200, cy: 146, z: 0.7 }],
  ['替他驾车的人回过头来', 'field', 5, { cx: 240, cy: 158, z: 1.8, turn: 1 }],
  ['阿周那没有站起来', 'field', 5, { cx: 174, cy: 164, z: 2.6, tell: 0, nod: 0.6 }],
  ['毗湿摩是他的叔祖', 'past', 8, { cx: 150, cy: 158, z: 1.4, run: 1 }],
  ['德罗纳是他的老师', 'past', 7, { cx: 580, cy: 158, z: 1.35 }],
  ['他宁可捧一只碗', 'choose', 6, { cx: 190, cy: 168, z: 1.5 }],
  ['要是杀了他们', 'choose', 8, { cx: 660, cy: 158, z: 1.1, red: 1 }],
  ['打赢好，还是打输好', 'field', 6, { cx: 345, cy: 160, z: 1.25, nod: 0, lean: 0.14, tear: 1 }],
  ['我是你的弟子', 'field', 6, { cx: 208, cy: 158, z: 1.95, join: 1, nod: 0.35, lean: 0.3, tear: 1 }],
  ['很远的宫殿里', 'court', 7, { cx: 200, cy: 146, z: 1, see: 0.3 }],
  ['阿周那刚求完黑天教他', 'court', 6, { cx: 270, cy: 158, z: 1.75, see: 1 }],
  ['说完，他就不出声了', 'field', 6, { cx: 172, cy: 156, z: 3, nod: 0.6, lean: 0.34, tear: 1, dusk: 0.6 }],
  ['老国王往前倾着身子', 'court', 6, { cx: 112, cy: 146, z: 1.9, see: 0.4, bend: 1 }],
  ['风吹着旗，马踩了踩地', 'field', 6, { cx: 292, cy: 172, z: 1.35, nod: 0.6, lean: 0.34, tear: 1 }],
  ['黑天没有把车赶回去', 'field', 6, { cx: 252, cy: 152, z: 2.3 }],
  ['阿周那抬起眼睛', 'field', 5, { cx: 180, cy: 152, z: 2.1, nod: -0.05, lean: 0.14 }],
  ['从来没有哪个时候我不存在', 'field', 7, { cx: 200, cy: 150, z: 0.8, tell: 1, souls: 1 }],
  ['小孩拖着木头小车跑', 'ages', 9, { on: 0 }],
  ['身体一直在变', 'ages', 8, { on: 1 }],
  ['可是痛是真的', 'field', 5, { cx: 176, cy: 150, z: 3.1, nod: 0.3, lean: 0.2, tear: 1 }],
  ['像路边的一棵树', 'tree', 8, { cx: 200, cy: 146, z: 0.95 }],
  ['黑天说，身体都有终结', 'field', 6, { cx: 214, cy: 156, z: 1.65, tell: 1, spark: 1, tear: 1 }],
  ['傍晚，一个人走到河边', 'river', 9, { cx: 215, cy: 164, z: 1.45 }],
  ['他接着走他的路', 'river', 8, { cx: 300, cy: 156, z: 1.05, on: 1 }],
  ['刀剑砍不断它', 'four', 9, { z: 1 }],
  ['阿周那是弓箭手', 'field', 6, { cx: 198, cy: 180, z: 2.2, nod: 0.4, lean: 0.3 }],
  ['黑天退了一步', 'field', 6, { cx: 226, cy: 140, z: 1.2, nod: 0.05, lean: 0.14 }],
  ['想一条雾里的路', 'mist', 8, { cx: 200, cy: 150, z: 0.85 }],
  ['众生开始时不显现', 'mist', 7, { cx: 330, cy: 172, z: 1.5 }],
  ['阿周那想的是那段亮的地方', 'past', 7, { cx: 330, cy: 150, z: 0.72, run: 1 }],
  ['然后他讲到阿周那自己', 'field', 6, { cx: 190, cy: 154, z: 1.7, turn: 1, tell: 1 }],
  ['是自己找上门来的', 'gate', 8, { open: 1, z: 1 }],
  ['今天晚上，每一堆火边', 'camp', 6, { cx: 200, cy: 150, z: 0.95 }],
  ['那些大车士会认为', 'camp', 6, { cx: 268, cy: 166, z: 1.55 }],
  ['阿周那耳朵发烫', 'field', 6, { cx: 170, cy: 152, z: 2.7, nod: 0.5, lean: 0.3 }],
  ['放到了一杆秤上', 'scale', 8, { z: 1, cy: 146 }],
  ['现在再听按瑜伽讲的见解', 'field', 6, { cx: 252, cy: 148, z: 1.9, tell: 1 }],
  ['想两个人站在同一个路口', 'fork', 9, { cx: 200, cy: 160, z: 1.05 }],
  ['有些岔路两边开满了花', 'rite', 8, { cx: 225, cy: 146, z: 1.05 }],
  ['一个村子的人都要到一口井边打水', 'well', 6, { cx: 215, cy: 166, z: 1.3 }],
  ['一口井还有多少用处', 'well', 8, { cx: 200, cy: 150, z: 0.9, flood: 1 }],
  ['然后，黑天说了一句很短的话', 'field', 6, { cx: 256, cy: 148, z: 2.6, nod: 0, lean: 0.1 }],
  ['站稳，拉满', 'arrow', 6, { cx: 105, cy: 160, z: 1.6 }],
  ['箭离了弦', 'arrow', 8, { fly: 1 }],
  ['那干脆不射了', 'field', 6, { cx: 200, cy: 190, z: 2.5, nod: 0.6, lean: 0.36 }],
  ['黑天把这条路也挡住了', 'field', 6, { cx: 216, cy: 156, z: 1.6, nod: 0, lean: 0.12, tell: 1 }],
  ['阿周那心里像一片密林', 'wood', 7, { on: 0 }],
  ['会有那么一天', 'wood', 8, { on: 1, z: 1 }],
  ['现在他开口了', 'field', 6, { cx: 188, cy: 154, z: 2, palm: 1, nod: -0.06, lean: 0.16 }],
  ['单凭自己就在自身中得到满足', 'tree', 9, { cx: 214, cy: 156, z: 1.35, man: 1 }],
  ['水边有一只乌龟在爬', 'turtle', 8, { z: 1.3 }],
  ['一个人不吃了', 'plate', 8, { cx: 200, cy: 158, z: 1.2, push: 1 }],
  ['马忽然往前一挣', 'field', 6, { cx: 322, cy: 176, z: 1.7, pull: 1 }],
  ['阿周那听见了那个', 'field', 6, { cx: 214, cy: 152, z: 1.75, nod: -0.04, aura: 0.6 }],
  ['想一个逛集市的人', 'market', 9, { cx: 220, cy: 160, z: 1.3 }],
  ['第二天，宝石被别人买走了', 'market', 7, { cx: 222, cy: 158, z: 1.6, on: 1 }],
  ['愤怒生出迷乱', 'steps', 9, { on: 0 }],
  ['等他抬头看', 'steps', 7, { on: 1 }],
  ['阿周那在心里数那几级台阶', 'field', 6, { cx: 176, cy: 162, z: 2.2, nod: 0.5, lean: 0.3, dusk: 0.7 }],
  ['同一个集市，也有人看见宝石', 'market', 9, { cx: 235, cy: 156, z: 1.05, on: 2 }],
  ['心跟着感官跑', 'boat', 8, { z: 1.2 }],
  ['整座城都睡了', 'night', 7, { cx: 200, cy: 128, z: 1.35 }],
  ['满街的人追着亮闪闪的东西跑', 'night', 8, { cx: 200, cy: 158, z: 1, day: 1 }],
  ['最后，黑天讲到了海', 'ocean', 8, { cx: 200, cy: 140, z: 0.95 }],
  ['海是满的', 'ocean', 8, { cx: 206, cy: 192, z: 1.75 }],
  ['我的叔祖，我的老师', 'field', 6, { cx: 176, cy: 152, z: 2.6, chest: 1, nod: 0.25, lean: 0.16 }],
  ['这就是梵的境界', 'field', 7, { cx: 222, cy: 150, z: 1.5, chest: 0, tell: 1, spark: 1, aura: 0.6, nod: 0.05 }],
  ['黑天说完了', 'field', 6, { cx: 200, cy: 144, z: 0.68, tell: 0, spark: 0, aura: 0 }],
  ['阿周那脸上的泪干了', 'field', 6, { cx: 190, cy: 176, z: 2.1, nod: 0.3, lean: 0.2 }],
  ['他心里冒出一个新的问题', 'field', 7, { cx: 206, cy: 154, z: 1.9, nod: -0.08, lean: 0.24, palm: 1 }],
]);

const A = { skin: '#b67a50', hair: '#1d1722', edge: '#f4cf7d' };
const MORE = {
  // 阿周那小时候、少年时、讨饭的样子
  boy: { ...A, top: null, cloth: '#e9b357', shade: '#c9913d', sash: '#b8433a', bun: 1 },
  lad: { ...A, top: '#c98a3c', cloth: '#f3ead9', shade: '#d9c9ac', sash: '#b8433a', bun: 1 },
  beggar: { ...A, top: null, cloth: '#a8967c', shade: '#8b7b64', sash: '#75664f' },
  victor: { ...A, top: '#8c2a34', cloth: '#c9782e', shade: '#a5602a', sash: '#f0b451', crown: 1 },
  // 同一个人的一生：腰带一直是同一条颜色
  kid: { skin: '#a8714a', hair: '#1f1820', top: null, edge: '#e8d3a0', cloth: '#f0c76a', shade: '#cfa34c', sash: '#2f8f8a' },
  young: { skin: '#a8714a', hair: '#1f1820', top: '#5f86b8', edge: '#e8d3a0', cloth: '#f3ead9', shade: '#d3c6aa', sash: '#2f8f8a' },
  aged: { skin: '#a8714a', hair: '#efe9dd', top: '#b7a892', edge: '#e8d3a0', cloth: '#e6dcc6', shade: '#c4b797', sash: '#2f8f8a', beard: 1, bun: 1 },
  worn: { skin: '#a26a44', hair: '#241b20', top: '#7b6f64', edge: '#8f8270', cloth: '#877a69', shade: '#6d6255', sash: '#5e5348' },
  bare: { skin: '#a26a44', hair: '#241b20', top: null, edge: '#e8d3a0', cloth: '#d9ccb0', shade: '#bcae90', sash: '#d9ccb0' },
  fresh: { skin: '#a26a44', hair: '#241b20', top: '#e8963a', edge: '#ffe2a0', cloth: '#fff3d8', shade: '#e2cfa4', sash: '#c2413c' },
  warr: { skin: '#9a623f', hair: '#1a151c', top: '#7d3340', edge: '#d8b777', cloth: '#a5463c', shade: '#7f332d', sash: '#3a2a35', armour: 1, turban: '#5a2530' },
  warr2: { skin: '#a8714a', hair: '#1a151c', top: '#8a5a34', edge: '#d8b777', cloth: '#6d3b5c', shade: '#552d48', sash: '#c98a3c', armour: 1 },
  buyer: { skin: '#a26a44', hair: '#241b20', top: '#4f7d6a', edge: '#e8d3a0', cloth: '#efe0bf', shade: '#cdbd98', sash: '#d9713f' },
};

const sets = (K) => {
  const { g } = K, S = gitaStage(K, MORE), { poly, limb, box, oval, glow, fade, put, wash, lens, person, heldBow, bow, blaze, oil, tree, hut, cam, stars, ridge, flat } = S;
  const mod = (x, m = 1) => ((x % m) + m) % m;
  const fan = (x, y, r, a0, a1, c) => { const q = [[x, y]]; for (let n = 0; n <= 14; n++) { const t = lerp(a0, a1, n / 14); q.push([x + Math.cos(t) * r, y + Math.sin(t) * r]); } poly(q, c); };
  const cloud = (x, y, k, c) => { for (const [u, v, r] of [[-34, 4, 20], [-12, -6, 27], [16, -3, 25], [38, 6, 18]]) oval(x + u * k, y + v * k, r * k * 1.25, r * k * 0.8, c); };
  /** 泪：在他脸颊上，一滴接一滴落下去 */
  const tears = (p, now) => {
    if (p.tear < 0.05) return; const L0 = p.lean, a = L0 * 0.55 + p.nod, sx = -4 + Math.sin(L0) * 35, sy = -13 - Math.cos(L0) * 35, hx = sx + Math.sin(a) * 15, hy = sy - Math.cos(a) * 15;
    const at = (u, v) => [166 + (hx + Math.cos(a) * u - Math.sin(a) * v) * 0.92, 214 + (hy + Math.sin(a) * u + Math.cos(a) * v) * 0.92];
    fade(p.tear, () => { limb([at(7.4, 0), at(7, 6)], 'rgba(214,240,255,.85)', 1.3); const u = mod(now * 0.45), [x, y] = at(7, 6 + 3 * Math.min(1, u * 3)), d = Math.max(0, u - 0.33); fade(1 - ramp(u, 0.75, 1), () => { oval(x, y + d * d * 78, 1.5, 2.2, '#e4f5ff'); }); });
  };
  const ruby = (x, y, k, now) => { g.beginPath(); g.moveTo(x - 17 * k, y - 20 * k); g.quadraticCurveTo(x, y + 26 * k, x + 17 * k, y - 20 * k); g.strokeStyle = '#f4cf7d'; g.lineWidth = 2 * k; g.stroke(); for (let n = 0; n < 7; n++) { const t = n / 6, u = lerp(-17, 17, t), v = -20 + 4 * t * (1 - t) * 23; oval(x + u * k, y + v * k, (n === 3 ? 5.4 : 3.4) * k, (n === 3 ? 6.4 : 3.8) * k, '#d3283f'); oval(x + (u - 1) * k, y + (v - 1.4) * k, 1.1 * k, 1.1 * k, '#ffc2c8'); } glow(x, y, 34 * k, 0.4 + 0.15 * Math.sin(now * 3), '255,110,120'); };
  const garb = (x, y, k = 1) => put(x, y, k, () => { poly([[-25, 0], [-22, -9], [-6, -13], [12, -11], [25, -5], [27, 6], [20, 15], [14, 5], [6, 14], [-3, 4], [-12, 12], [-18, 3]], '#7b6f64'); limb([[-14, -8], [-6, 4]], '#62574d', 1.6); limb([[6, -10], [10, 3]], '#62574d', 1.6); poly([[-4, -8], [4, -9], [5, -2], [-3, -1]], '#93826c'); });

  return {
    field(o) {
      S.field(o, { on: () => {
        tears(o.p, o.now);
        // 马往前一挣：蹄边扬起土
        if (o.p.pull > 0.02) for (let n = 0; n < 12; n++) { const u = mod(o.now * 0.8 + n / 12); oval(318 + (n % 4) * 20 - u * 34, 250 - u * 20, 4 + u * 10, 3 + u * 7, `rgba(226,176,136,${0.5 * o.p.pull * (1 - u)})`); }
      } });
    },
    court: S.court,
    /** 从前：左边在宫里，满身是土的小孩爬上叔祖的膝盖；右边在院子里，老师扶着他拉第一张弓 */
    past({ now, p }) {
      const v = cam(p, now), r = p.run;
      wash(['#7fb0c4', '#c9d9c0', '#f6e0ae']); lens(v, 0.4, () => ridge(196, 24, '#8fb09a', 0.013, 1));
      lens(v, 1, () => {
        flat(226, '#c9a56c'); for (let n = 0; n < 26; n++) limb([[380 + n * 48, 238 + (n % 4) * 12], [394 + n * 48, 238 + (n % 4) * 12]], '#b48f58', 2);
        box(-1600, -900, 1960, 1126, '#d9a878'); box(-1600, 226, 1960, 900, '#8f4a3e'); for (let n = -14; n < 7; n++) box(n * 58 + 6, 226, 2, 700, '#7d3e35');
        for (const x of [-420, -230, -40, 245]) { box(x, 54, 58, 100, '#f7dfa8', 29); box(x, 100, 58, 60, '#f7dfa8'); box(x + 27, 70, 4, 90, '#c08a58'); }
        for (const x of [-300, -110, 190, 340]) { box(x, -500, 24, 726, '#b8543f'); box(x - 6, 208, 36, 18, '#8f3b38'); box(x - 6, 30, 36, 10, '#f0b451'); }
        box(70, 200, 66, 26, '#8f3b38', 3); box(64, 130, 15, 96, '#8f3b38', 5); limb([[70, 200], [136, 200]], '#f4cf7d', 3);
        const hop = ramp(r, 0.62, 0.95), bx = lerp(lerp(350, 176, ramp(r, 0, 0.62)), 141, hop), by = lerp(228, 199, hop) - Math.sin(Math.PI * hop) * 12, run = r > 0.01 && r < 0.62;
        for (let n = 0; n < 7; n++) { const x = 332 - n * 25; if (x > bx + 6) oval(x, 230 + (n % 2) * 5, 5, 2.2, 'rgba(214,168,112,.85)'); }
        person('bhishma', 106, 226, { sit: 1, seat: 27, lean: 0.06, nod: 0.24 * hop, h1: [lerp(30, 38, hop), lerp(-42, -47, hop)], h2: [24, -40], breath: Math.sin(now * 1.2) * 0.5 });
        person('boy', bx, by, { k: 0.6, face: -1, sit: hop, seat: 9, step: run ? now * 11 : null, lean: run ? 0.2 : 0, h1: hop > 0.5 ? [22, -32] : [20, -56] });
        for (const [u, w] of [[-3, -30], [3, -22], [-5, -40]]) oval(bx + u, by + w * lerp(1, 0.75, hop), 2.4, 1.8, 'rgba(226,190,140,.9)');
        if (run) for (let n = 0; n < 6; n++) { const u = mod(now * 1.4 + n / 6); oval(bx + 12 + u * 26, 226 - u * 12, 3 + u * 6, 2 + u * 5, `rgba(226,190,140,${0.6 * (1 - u)})`); }
        // 院子
        tree(724, 230, 1.5, '#5c8f58', '#477547'); limb([[716, 150], [676, 142], [660, 145]], '#5d3d33', 6); put(670, 138, 1, () => { oval(0, -5, 10, 5.6, '#d98a4a'); oval(-9, -11, 4.6, 4.4, '#d98a4a'); poly([[-13, -12], [-19, -10], [-13, -9]], '#7a4a2a'); poly([[7, -7], [21, -11], [19, -3]], '#b56a34'); limb([[0, 0], [0, 6]], '#7a4a2a', 1.8); });
        const d = 2 * Math.sin(now * 0.9); person('drona', 512, 228, { lean: 0.2, nod: 0.12, h1: [42, -58], h2: [26, -58] }); person('lad', 538, 228, { k: 0.74, h1: [38, -69], h2: [6 - d, -68] });
        { const hx = 538 + 38 * 0.74, hy = 228 - 69 * 0.74, px = 538 + (6 - d) * 0.74; g.beginPath(); g.moveTo(hx - 7, hy - 30); g.quadraticCurveTo(hx + 12, hy, hx - 7, hy + 30); g.strokeStyle = '#4a2320'; g.lineWidth = 4.4; g.stroke(); g.strokeStyle = '#ffd277'; g.lineWidth = 2.2; g.stroke(); limb([[hx - 7, hy - 30], [px, hy], [hx - 7, hy + 30]], '#fffdf2', 0.9); limb([[px, hy], [hx + 13, hy]], '#7a4a2a', 1.8); poly([[hx + 12, hy - 3], [hx + 20, hy], [hx + 12, hy + 3]], '#5c6470'); }
      });
    },
    /** 左边：捧着碗在人家门口；右边：赢来的宫殿，酒席是满的，座位是空的，灯光越来越红 */
    choose({ now, p }) {
      const v = cam(p, now); wash(['#8aa6b4', '#d3cdb4', '#efd9a8']); lens(v, 0.4, () => ridge(200, 22, '#93a58c', 0.013, 2));
      lens(v, 1, () => {
        flat(226, '#b99a6c'); tree(40, 230, 1.15, '#6a8f5c', '#54764b'); hut(262, 230, 1.9); hut(-90, 230, 1.5);
        person('woman2', 212, 232, { k: 0.96, face: -1, lean: 0.12, h1: [30, -52], h2: [22, -48], nod: 0.12 }); person('beggar', 146, 232, { lean: 0.14, nod: 0.25, h1: [26, -46], h2: [22, -44] }); fan(172, 184, 9, 0, Math.PI, '#7a4a34'); limb([[163, 184], [181, 184]], '#e8d3a0', 1.6);
        for (let n = 0; n < 6; n++) { const u = mod(now * 0.6 + n / 6); oval(182 - u * 8, 178 + u * 5, 1.7, 1.2, '#fffbea'); }
        // 宫殿
        box(430, -900, 2400, 1126, '#4a2440'); box(430, 226, 2400, 900, '#6e2c34'); for (let n = 0; n < 9; n++) { box(452 + n * 108, -500, 26, 726, '#6e3350'); box(446 + n * 108, 66, 38, 9, '#d8a045'); box(446 + n * 108, 210, 38, 16, '#d8a045'); }
        for (const x of [520, 628, 736, 844]) { const q = Math.sin(now * 0.7 + x) * 2; limb([[x, -200], [x + q, 92]], '#d8a045', 1.4); glow(x + q, 100, 62, 0.6, p.red > 0.5 ? '255,90,60' : '255,206,130'); oval(x + q, 100, 7, 8, p.red > 0.5 ? '#ff8a5c' : '#ffe19a'); }
        poly([[548, 226], [548, 122], [572, 102], [596, 122], [596, 226]], '#a5463c'); limb([[548, 226], [548, 122], [572, 102], [596, 122]], '#f4cf7d', 3.4); box(552, 200, 60, 26, '#8f3b38', 3);
        person('victor', 580, 226, { sit: 1, seat: 27, lean: 0.12, nod: 0.4, breath: Math.sin(now * 1.2) * 0.5 });
        // 没有人坐的座位
        for (const x of [660, 712, 764]) { poly([[x - 15, 206], [x - 15, 158], [x, 146], [x + 15, 158], [x + 15, 206]], '#7d3348'); limb([[x - 15, 206], [x - 15, 158], [x, 146], [x + 15, 158], [x + 15, 206]], '#d8a045', 2); }
        box(622, 200, 178, 8, '#c98a3c', 2); box(632, 208, 8, 20, '#8a5a34'); box(782, 208, 8, 20, '#8a5a34');
        for (const x of [645, 697, 749]) { fan(x, 192, 14, 0, Math.PI, '#e8b85a'); for (let n = 0; n < 5; n++) oval(x - 8 + n * 4, 190 - (n % 2) * 4, 4, 4, ['#e07a4a', '#d9a03a', '#8fae4a'][n % 3]); } for (const x of [671, 723, 778]) { poly([[x - 5, 184], [x + 5, 184], [x + 2, 193], [x + 4, 200], [x - 4, 200], [x - 2, 193]], '#f4cf7d'); }
      });
      const near = ramp(p.cx, 380, 620) * p.red; if (near > 0.01) { g.fillStyle = `rgba(150,8,20,${0.42 * near})`; g.fillRect(-1200, -900, 2900, 2200); }
    },
    /** 一个人的一生：小孩、少年、老人；最后那点光换到一个小小的身体里 */
    ages({ s, now, B }) {
      const on = B.p.on, X = on ? 470 : lerp(50, 470, ramp(s, 0.4, 8) * 0.5 + 0.5 * cl((s - 0.4) / 7.6)), go = ramp(s, 2.2, 5.6), v = on ? { cx: lerp(440, 540, ramp(s, 0.4, 5)), cy: 158, z: 1.45 } : { cx: X + 14, cy: 156, z: 1.4 };
      wash(['#6f8fc0', '#c7a8b8', '#f8d6a0']); lens(v, 0.3, () => { ridge(190, 28, '#8a86ac', 0.011, 3); }); lens(v, 0.6, () => ridge(208, 14, '#7a9a7c', 0.018, 1));
      lens(v, 1, () => {
        flat(226, '#8fa565'); box(-1600, 230, 3600, 22, '#dcbf8c'); for (let n = 0; n < 30; n++) oval(-200 + n * 40 + RN[n] * 20, 241 + (n % 3) * 4 - 4, 4, 1.6, '#c4a572');
        for (const [x, k] of [[-60, 1], [150, 1.2], [330, 1.05], [690, 1.3], [840, 1]]) tree(x, 226, k, '#5f9560', '#4a7a50');
        const w = on ? null : now * lerp(9, 3.6, cl(X / 470)), y = 244;
        const c1 = 1 - ramp(X, 165, 200), c3 = ramp(X, 325, 360), c2 = 1 - Math.max(c1, c3);
        fade(c1, () => { person('kid', X, y, { k: 0.6, step: w, h2: [-18, -40] }); limb([[X - 11, y - 25], [X - 40, y - 8]], '#e8d3a0', 1.2); box(X - 62, y - 14, 24, 8, '#b8543f', 2); for (const u of [-57, -43]) { oval(X + u, y - 4, 5, 5, '#6a382e'); oval(X + u, y - 4, 2, 2, '#f0b451'); } });
        fade(c2, () => person('young', X, y, { k: 0.98, step: w })); fade(c3 * (on ? 1 - 0.55 * go : 1), () => { person('aged', X, y, { k: 0.93, step: w, lean: 0.24, nod: 0.05, h1: [28, -46] }); limb([[X + 26, y - 50], [X + 29, y]], '#7a4a2a', 3); });
        const by = y - lerp(40, 62, ramp(X, 100, 260)), lx = on ? lerp(X + 5, 596, go) : X + 2, ly = (on ? lerp(by, y - 26, go) : by) - (on ? Math.sin(Math.PI * go) * 46 : 0);
        // 另一户人家，抱着刚出生的小孩
        hut(690, 238, 1.7, 0.6); person('woman', 612, y, { k: 0.95, face: -1, sit: 1, seat: 16, h1: [22, -33], h2: [10, -28], nod: 0.35, a: 1 }); put(596, y - 27, 1, () => { oval(0, 0, 12, 6.6, '#fff3d8', -0.2); oval(-9, -2.6, 4.8, 4.8, '#a8714a'); });
        glow(lx, ly, 34, 0.85, '255,240,180'); oval(lx, ly, 3.4, 4.6, '#fffbe2');
      });
    },
    /** 路边的树：夏天晒，冬天冷。man 1 时树下坐着一个人：好天、果子落在手边；大雨来了，他还是那样坐着 */
    tree({ s, now, p, B }) {
      const v = cam(p, now), c = ramp(s, B.p.man ? 3.4 : 2.6, B.p.man ? 5.6 : 5.4), mix = (a, b) => `rgb(${a.map((q, n) => Math.round(lerp(q, b[n], c))).join(',')})`;
      wash([mix([240, 150, 70], [70, 90, 128]), mix([250, 190, 100], [128, 148, 176]), mix([255, 226, 160], [196, 206, 216])]);
      lens(v, 0.2, () => { fade(1 - c, () => { glow(300, 70, 170, 0.9, '255,244,190'); oval(300, 70, 30, 30, '#fff3c0'); }); fade(c, () => { for (const [x, y, k] of [[40, 30, 1.5], [180, 14, 1.8], [330, 34, 1.6], [470, 20, 1.5], [-120, 24, 1.6]]) cloud(x + Math.sin(now * 0.1 + x) * 8, y, k, '#5b6a86'); }); });
      lens(v, 0.45, () => ridge(204, 24, mix([214, 160, 96], [122, 138, 160]), 0.012, 2));
      lens(v, 1, () => {
        flat(226, mix([190, 142, 76], [150, 162, 168])); poly([[-1500, 262], [1900, 262], [1900, 284], [-1500, 284]], mix([222, 180, 116], [186, 194, 198]));
        const sway = Math.sin(now * (1 + c * 2)) * 0.012 * (1 + c * 2); put(200, 236, 1.9, () => { tree(0, 0, 1, mix([92, 142, 70], [84, 110, 92]), mix([70, 116, 58], [64, 88, 78])); }, sway);
        if (!B.p.man) { for (let n = 0; n < 16; n++) { const u = mod(now * 0.12 + RN[n]); oval(110 + RN[n + 20] * 180 + Math.sin(now + n) * 12 + u * 40 * c, 120 + u * 116, 3.4, 1.8, `rgba(190,140,70,${c * 0.9})`); } fade(c, () => { for (let n = 0; n < 8; n++) oval(-160 + n * 110 + Math.sin(now * 0.3 + n) * 20, 222 + (n % 3) * 14, 90, 12, 'rgba(226,234,242,.3)'); }); fade(1 - c, () => { for (let n = 0; n < 5; n++) { const q = []; for (let k = 0; k < 9; k++) q.push([40 + n * 84 + Math.sin(k * 0.9 + now * 2 + n) * 3, 222 - k * 6]); limb(q, 'rgba(255,240,200,.35)', 1.6); } }); return; }
        person('monk', 232, 238, { sit: 1, seat: 11, legs: 'cross', k: 1.02, breath: Math.sin(now * 1.1) * 0.8 });
        for (let n = 0; n < 4; n++) { const t = ramp(s, 0.7 + n * 0.6, 1.4 + n * 0.6), x = 276 + n * 17; if (t > 0) { oval(x, lerp(120, 238, t * t), 6, 7, '#e8963a'); limb([[x, lerp(113, 231, t * t)], [x + 3, lerp(110, 228, t * t)]], '#4a7a50', 2); } }
        if (c > 0.02) for (let n = 0; n < 70; n++) { const y = mod(RN[n] * 420 + now * 520, 420) - 150, x = -160 + RN[n + 90] * 720; limb([[x, y], [x - 6, y + 17]], `rgba(224,238,250,${0.55 * c})`, 1.4); }
      });
    },
    /** 傍晚的河边：脱下磨破的旧衣服，换上新的，接着走 */
    river({ s, now, p, B }) {
      const v = cam(p, now), on = B.p.on; wash(['#3a3a72', '#b0688a', '#f6a878', '#ffd79a']); lens(v, 0.25, () => { glow(110, 172, 150, 0.8, '255,226,160'); oval(110, 176, 22, 22, '#ffe7b0'); }); lens(v, 0.45, () => ridge(190, 22, '#7a4a78', 0.013, 2));
      lens(v, 1, () => {
        box(-1600, 188, 3600, 40, '#6a6fa8'); for (let n = 0; n < 34; n++) { const x = mod(RN[n] * 1300 + now * 12, 1300) - 420; limb([[x, 193 + (n % 6) * 5.6], [x + 20, 193 + (n % 6) * 5.6]], n % 2 ? '#f3b48e' : '#8f8cc0', 1.8); }
        flat(222, '#6d7a52'); poly([[-1500, 236], [1900, 236], [1900, 262], [-1500, 262]], '#c4a272'); for (const x of [-40, 6, 380, 470]) for (let n = 0; n < 6; n++) limb([[x + n * 5, 226], [x + n * 5 + Math.sin(now + n) * 3 + (n - 3) * 2, 186 + (n % 3) * 9]], '#4f6a48', 2.2);
        poly([[232, 234], [238, 213], [256, 205], [286, 206], [302, 216], [306, 234]], '#7d7686'); poly([[238, 213], [256, 205], [286, 206], [302, 216], [280, 216], [252, 218]], '#a39bab');
        const walk = ramp(s, 0.2, 2.2), off = on ? 1 : ramp(s, 2.7, 3.7), neu = on ? 1 : ramp(s, 4.6, 5.8), X = on ? lerp(204, 385, cl((s - 0.4) / 6.4)) : lerp(96, 204, walk), step = on ? (s > 0.4 && s < 6.8 ? now * 5 : null) : walk > 0 && walk < 1 ? now * 5 : null, y = 252;
        const reach = !on && s > 2.4 && s < 4.2, o = { step, k: 1.02, h1: reach ? [34, -42 - 14 * (1 - off)] : neu > 0 && neu < 1 ? [20, -74] : undefined, h2: reach ? [28, -44] : undefined, lean: reach ? 0.16 : 0 };
        const cloth = () => garb(lerp(X + 30, 268, off), lerp(y - 60, 205, off) - Math.sin(Math.PI * off) * 14, 1); if (off >= 0.97) cloth();
        if (off < 1) { person('worn', X, y, { ...o, a: 1 }); fade(1 - off, () => { box(X - 7, y - 72, 7, 8, '#93826c'); box(X + 1, y - 34, 8, 8, '#a08e74'); limb([[X - 8, y - 14], [X - 5, y - 8], [X - 2, y - 14], [X + 2, y - 7]], '#5e5348', 1.6); }); }
        if (off > 0.02 && neu < 1) person('bare', X, y, { ...o, a: off }); if (neu > 0.02) { glow(X, y - 56, 60, 0.45 * neu, '255,232,170'); person('fresh', X, y, { ...o, a: neu }); }
        if (off > 0.02 && off < 0.97) cloth();
      });
    },
    /** 中间一点光；刀、火、水、风一样一样来，它还是那样 */
    four({ s, now, p }) {
      const v = { cx: 200, cy: 140, z: p.z }, a = (n) => ramp(s, 0.5 + n * 1.7, 1.9 + n * 1.7), [sw, fi, wa, wi] = [a(0), a(1), a(2), a(3)];
      wash(['#0f1236', '#26275c', '#4a3a70']); lens(v, 0.2, () => stars(0.6, now));
      lens(v, 1, () => {
        if (wi > 0.01) for (let n = 0; n < 11; n++) { const u = mod(now * 0.55 + RN[n]), x = lerp(-120, 520, u), y = 40 + n * 13; g.beginPath(); g.moveTo(x - 74, y); g.quadraticCurveTo(x - 36, y - 10, x, y + Math.sin(n) * 4); g.strokeStyle = `rgba(206,226,255,${0.7 * wi * Math.sin(Math.PI * u)})`; g.lineWidth = 2.2; g.stroke(); if (n % 2) put(x, y, 1, () => oval(0, 0, 5, 2.2, `rgba(176,196,120,${wi * Math.sin(Math.PI * u)})`), now * 3 + n); }
        blaze(200, 262, 210 * fi, 92 * fi, now, fi);
        if (wa > 0.01) { const x0 = lerp(560, 236, wa), q = [[900, 500], [900, 120]]; for (let n = 0; n <= 16; n++) { const t = n / 16; q.push([lerp(560, x0, Math.sin(t * Math.PI * 0.5)) + (t > 0.6 ? (t - 0.6) * 60 : 0), lerp(110, 290, t * t) + Math.sin(now * 3 + n) * 2]); } q.push([x0 + 24, 500]); poly(q, 'rgba(74,140,200,.86)'); for (let n = 0; n < 4; n++) { g.beginPath(); g.moveTo(560, 134 + n * 26); g.quadraticCurveTo(x0 + 70 + n * 14, 138 + n * 24, x0 + 34 + n * 12, 226 + n * 14); g.strokeStyle = 'rgba(200,232,250,.6)'; g.lineWidth = 2.4; g.stroke(); } for (let n = 0; n < 12; n++) { const u = mod(now * 0.9 + n / 12); oval(x0 + 8 - u * 26 + (n % 4) * 9, 190 - Math.sin(Math.PI * u) * 34 + (n % 3) * 12, 2.6, 2.6, `rgba(222,242,255,${0.9 * (1 - u)})`); } }
        if (sw > 0.01) put(lerp(-60, 190, sw), lerp(-60, 142, sw), 1.15, () => { poly([[-78, -6], [70, -6], [88, 0], [70, 6], [-78, 6]], '#c9d2e2'); poly([[-78, 0], [88, 0], [70, 6], [-78, 6]], '#93a0ba'); box(-86, -15, 9, 30, '#f0b451', 2); box(-112, -5, 28, 10, '#8f3b38', 3); oval(-114, 0, 7, 7, '#f0b451'); }, 0.72);
        const h = 34; glow(200, 142, 130, 0.95, '255,236,170'); glow(200, 142, 56, 0.9, '255,250,226'); g.beginPath(); g.moveTo(200, 142 - h); g.bezierCurveTo(220, 134, 224, 172, 200, 174); g.bezierCurveTo(176, 172, 180, 134, 200, 142 - h); g.fillStyle = '#fffbe6'; g.fill();
      });
    },
    /** 雾里的路：从雾里出来，走过亮的一段，又走进雾里 */
    mist({ now, p }) {
      const v = cam(p, now); wash(['#7f8fae', '#aab4c6', '#d9d6d0']); lens(v, 0.4, () => { ridge(196, 26, '#98a4b8', 0.012, 2); });
      lens(v, 1, () => {
        flat(222, '#a6adae'); const q = g.createLinearGradient(20, 0, 380, 0); q.addColorStop(0, 'rgba(246,214,140,0)'); q.addColorStop(0.5, 'rgba(250,220,140,1)'); q.addColorStop(1, 'rgba(246,214,140,0)'); g.fillStyle = q; g.fillRect(20, 222, 360, 700); poly([[150, -300], [250, -300], [300, 232], [100, 232]], 'rgba(255,244,200,.4)'); glow(200, 190, 150, 0.7, '255,240,180'); box(-1600, 236, 3600, 24, 'rgba(200,170,120,.55)');
        tree(150, 230, 0.9, '#7fa860', '#668f50'); for (let n = 0; n < 9; n++) { const x = 118 + n * 20; limb([[x, 268], [x, 258 - (n % 3) * 3]], '#7fa860', 2); oval(x, 256 - (n % 3) * 3, 3, 3, ['#e8736a', '#fff3d8', '#e8a23c'][n % 3]); }
        const W = ['farmer', 'woman', 'kid', 'elder', 'man', 'woman2', 'young', 'smith', 'aged', 'king']; W.forEach((w, n) => { const x = mod(n * 62 + now * 15, 620) - 110, a = ramp(x, -50, 70) * (1 - ramp(x, 330, 450)); person(w, x, 248 + (n % 2) * 6, { k: w === 'kid' ? 0.6 : 0.92, step: now * 4 + n * 2, a }); });
        for (const e of [-1, 1]) for (let n = 0; n < 11; n++) oval(200 + e * (190 + n * 44) + Math.sin(now * 0.3 + n * 2) * 16, 110 + RN[n + 40] * 150, 74, 44, `rgba(214,220,230,${0.42 + n * 0.03})`);
      });
    },
    /** 云上的门，自己打开了 */
    gate({ now, p }) {
      const v = { cx: 200, cy: 140, z: p.z }, o = p.open; wash(['#2f4f96', '#7f9fd0', '#f6dcb0']); lens(v, 0.3, () => { for (const [x, y, k] of [[-40, 70, 1.6], [450, 60, 1.8], [80, 30, 1], [340, 20, 1.1]]) cloud(x + Math.sin(now * 0.1 + x) * 10, y, k, 'rgba(255,240,226,.7)'); });
      lens(v, 1, () => {
        glow(200, 130, 260, 0.5 + 0.5 * o, '255,240,180'); box(140, 40, 120, 182, '#fff4cc'); oval(200, 40, 60, 46, '#fff4cc'); if (o > 0.02) for (let n = -4; n <= 4; n++) poly([[200, 100], [200 + n * 62 - 10, 420], [200 + n * 62 + 14, 420]], `rgba(255,246,206,${0.24 * o})`);
        for (const e of [-1, 1]) { const w = lerp(60, 15, o), x = 200 + e * 60; poly([[x, 222], [x, 38], [x - e * w * 0.5, 6 + (1 - o) * 0], [x - e * w, -2 + o * 12], [x - e * w, 222 + o * 10]], '#c98a3c'); limb([[x - e * w, 222 + o * 10], [x - e * w, -2 + o * 12]], '#f4cf7d', 3); for (let n = 0; n < 4; n++) { limb([[x - e * w * 0.16, 60 + n * 42], [x - e * w * 0.84, 60 + n * 42]], '#f4cf7d', 2.4); oval(x - e * w * 0.5, 80 + n * 42 - 40, Math.max(1, w * 0.1), 5, '#8f3b38'); } box(x + (e > 0 ? 0 : -24), 20, 24, 206, '#f3e3c0'); box(x + (e > 0 ? -4 : -28), 12, 32, 11, '#f0b451', 2); box(x + (e > 0 ? -4 : -28), 214, 32, 14, '#f0b451', 2); }
        g.beginPath(); g.moveTo(128, 18); g.bezierCurveTo(132, -40, 268, -40, 272, 18); g.strokeStyle = '#f0b451'; g.lineWidth = 11; g.stroke(); for (let n = 0; n < 4; n++) box(128 - n * 20, 226 + n * 12, 144 + n * 40, 12, ['#fbeecb', '#f0ddb0', '#e6cd98', '#dabd84'][n]);
        for (const [x, y, k] of [[30, 262, 1.7], [130, 288, 1.7], [290, 288, 1.9], [390, 258, 1.7], [-110, 270, 2], [520, 272, 2], [-280, 280, 2.4], [700, 280, 2.4]]) cloud(x + Math.sin(now * 0.2 + x) * 6, y, k, '#fff1e0'); box(-1600, 296, 3600, 900, '#fff1e0');
      });
    },
    /** 夜里的营地：火堆边的人指着那边笑 */
    camp({ now, p }) {
      const v = cam(p, now); wash(['#0f0f2a', '#2a1f48', '#5a3350']); lens(v, 0.2, () => stars(0.8, now)); lens(v, 0.45, () => { ridge(202, 24, '#2c1f40', 0.013, 2); for (let n = 0; n < 9; n++) { const x = -260 + n * 110; poly([[x - 26, 214], [x, 178], [x + 26, 214]], n % 2 ? '#4a2f4c' : '#573656'); glow(x + 40, 210, 20, 0.7, '255,170,90'); } });
      lens(v, 1, () => {
        flat(224, '#3a2636'); for (const [x, c] of [[-20, '#7d3348'], [430, '#5d3a5c']]) { poly([[x - 62, 230], [x, 134], [x + 62, 230]], c); poly([[x - 13, 230], [x, 176], [x + 13, 230]], '#1f1526'); limb([[x, 134], [x, 112]], '#d8b777', 2); }
        const j = Math.sin(now * 5) * 1.4, t = Math.sin(now * 2) * 3; blaze(270, 240, 40, 46, now); for (const d of [-1, 1]) limb([[270 - 24 * d, 243], [270 + 18 * d, 237]], '#5d3d33', 6);
        person('warr', 212, 242, { sit: 1, seat: 16, h1: [30, -58 + t], h2: [16, -30], nod: -0.1 }); person('warr2', 330, 242, { face: -1, sit: 1, seat: 16, lean: 0.16 + j * 0.01, nod: -0.12, h1: [14, -26], h2: [-4, -34 + j], breath: j }); person('warr', 366, 238, { face: -1, k: 1.02, lean: 0.1, h1: [36, -72 + t], h2: [10, -44], nod: 0.05 });
        blaze(82, 244, 30, 32, now + 2); person('warr2', 40, 246, { sit: 1, seat: 14, h1: [30, -52 - t] }); person('smith', 126, 246, { face: -1, sit: 1, seat: 14, lean: 0.14, nod: j * 0.03, h1: [22, -40] });
      });
    },
    /** 一杆秤：一边是王冠，一边是断了的弓；晃了几下，平了 */
    scale({ s, now, p }) {
      const v = { cx: 200, cy: p.cy, z: p.z }, t = Math.sin(s * 2.3 + 0.8) * 0.26 * (1 - ramp(s, 0.6, 5.6)) + Math.sin(now * 0.8) * 0.004; wash(['#3b2350', '#8a4a68', '#e8a070']); lens(v, 0.3, () => { glow(200, 130, 220, 0.6, '255,220,160'); ridge(214, 20, '#6a3a5c', 0.013, 3); });
      lens(v, 1, () => {
        flat(236, '#55304a'); poly([[160, 244], [172, 230], [228, 230], [240, 244]], '#8a5a34'); limb([[200, 232], [200, 62]], '#c98a3c', 8); oval(200, 58, 8, 8, '#f4cf7d');
        const at = (e) => [200 + e * Math.cos(t) * 110, 74 + e * Math.sin(t) * 110], a = at(-1), b = at(1); limb([a, [200, 74], b], '#f0b451', 6); oval(200, 74, 7, 7, '#c2413c');
        for (const [q, e] of [[a, -1], [b, 1]]) { limb([[q[0] - 42, q[1] + 96], q, [q[0] + 42, q[1] + 96]], '#f4cf7d', 1.6); 
          if (e < 0) put(q[0], q[1] + 92, 1.25, () => { poly([[-24, 0], [-29, -28], [-14, -13], [0, -35], [14, -13], [29, -28], [24, 0]], '#f7c948'); box(-24, -5, 48, 6, '#e0a040', 1); for (const [u, w] of [[-29, -30], [0, -37], [29, -30]]) oval(u, w, 3.4, 3.4, '#c2413c'); });
          else put(q[0], q[1] + 84, 1.15, () => { g.lineCap = 'round'; for (const [d, r, x] of [[1, -0.35, -7], [-1, 0.42, 8]]) put(x, -8, 1, () => { g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-8, -14, -26, -16, -38, 0); g.strokeStyle = '#4a2320'; g.lineWidth = 7; g.stroke(); g.strokeStyle = '#d8a86a'; g.lineWidth = 4; g.stroke(); poly([[0, -4], [5, -7], [2, -1], [6, 3], [0, 4]], '#4a2320'); limb([[-38, 0], [-22, 10], [-26, 18]], '#fbf5e6', 1); }, r, d); });
          fan(q[0], q[1] + 94, 44, 0, Math.PI, 'rgba(0,0,0,0)'); g.beginPath(); g.moveTo(q[0] - 46, q[1] + 94); g.quadraticCurveTo(q[0], q[1] + 126, q[0] + 46, q[1] + 94); g.closePath(); g.fillStyle = '#d8953c'; g.fill(); limb([[q[0] - 46, q[1] + 94], [q[0] + 46, q[1] + 94]], '#f4cf7d', 3); }
      });
    },
    /** 路口：一条直路通到有光的地方；另一边岔了又岔 */
    fork({ s, now, p }) {
      const v = cam(p, now), d = ramp(s, 1, 8); wash([`rgb(${lerp(90, 26, d)},${lerp(110, 24, d)},${lerp(170, 66, d)})`, `rgb(${lerp(230, 96, d)},${lerp(170, 66, d)},${lerp(150, 116, d)})`, `rgb(${lerp(250, 190, d)},${lerp(214, 116, d)},${lerp(160, 110, d)})`]); lens(v, 0.2, () => stars(0.8 * d, now));
      lens(v, 1, () => {
        poly([[-1500, 900], [-1500, 150], [-300, 128], [60, 104], [120, 98], [220, 108], [480, 96], [1900, 130], [1900, 900]], `rgb(${lerp(104, 52, d)},${lerp(134, 68, d)},${lerp(92, 82, d)})`); glow(108, 96, 90, 0.95, '255,240,190'); oval(108, 98, 7, 5, '#fffbe2');
        const seg = (a, b, w0, w1) => { const t = Math.atan2(b[1] - a[1], b[0] - a[0]) + Math.PI / 2, u = Math.cos(t), w = Math.sin(t); poly([[a[0] - u * w0, a[1] - w * w0], [a[0] + u * w0, a[1] + w * w0], [b[0] + u * w1, b[1] + w * w1], [b[0] - u * w1, b[1] - w * w1]], '#e2c088'); oval(b[0], b[1], w1, w1, '#e2c088'); };
        // 路贴着地面：在压扁的平面里画，越靠近天边越细、越密
        const wd = (y) => Math.max(1.6, 15 * cl((y - 100) / 136) ** 1.2), RD = [[198, 236, 108, 98], [198, 236, 262, 216], [262, 216, 360, 212], [262, 216, 268, 188], [360, 212, 520, 222], [360, 212, 420, 186], [268, 188, 356, 172], [268, 188, 226, 160], [420, 186, 560, 180], [420, 186, 470, 162], [356, 172, 420, 150], [356, 172, 330, 144], [226, 160, 280, 138], [226, 160, 200, 132], [470, 162, 580, 152], [470, 162, 500, 138], [420, 150, 470, 130], [330, 144, 370, 124], [280, 138, 310, 118], [200, 132, 232, 114], [500, 138, 560, 126]];
        g.save(); g.scale(1, 0.4); for (const [x0, y0, x1, y1] of RD) seg([x0, y0 / 0.4], [x1, y1 / 0.4], wd(y0), wd(y1)); oval(198, 236 / 0.4, 17, 17, '#e2c088'); g.restore(); poly([[152, 420], [260, 420], [215, 236], [181, 236]], '#e2c088');
        for (const [x, y, k] of [[-60, 170, 0.35], [40, 196, 0.45], [60, 262, 0.8], [350, 300, 0.95], [660, 260, 0.7]]) tree(x, y, k, '#3f7056', '#305845');
        const u = cl((s - 1.2) / 7); person('farmer', lerp(190, 113, u), lerp(240, 104, u), { k: lerp(0.56, 0.09, u), face: -1, step: s > 1.2 && u < 1 ? now * 5 : null, h1: [22, -52] });
        const w = Math.sin(Math.max(0, s - 1) * 1.25), go = s > 1; person('buyer', 212 + w * 25, 244 - Math.max(0, w) * 14, { k: 0.56, face: Math.cos((s - 1) * 1.25) > 0 ? 1 : -1, step: go && s < 8.9 ? now * 5 : null, h1: [6, -66] });
      });
    },
    /** 说着花一样的话的人：花一朵朵飘出去，听的人头上浮出金色的宫殿 */
    rite({ s, now, p }) {
      const v = cam(p, now); wash(['#4a2f6e', '#b0628c', '#f4b89a']); lens(v, 0.4, () => ridge(200, 24, '#7d4a7c', 0.013, 1));
      lens(v, 1, () => {
        flat(228, '#7a6a58'); poly([[-1500, 238], [1900, 238], [1900, 262], [-1500, 262]], '#d9b988');
        for (let n = 0; n < 40; n++) { const x = -300 + n * 25, y = n % 2 ? 234 : 270; limb([[x, y], [x + 2, y - 11]], '#5f8f58', 2); for (let k = 0; k < 4; k++) oval(x + 2 + Math.cos(k * 1.57) * 3, y - 13 + Math.sin(k * 1.57) * 3, 2.6, 2.6, ['#f7b6c8', '#fff0c8', '#f0965a'][n % 3]); }
        for (let n = 0; n < 3; n++) box(38 - n * 5, 222 + n * 8, 34 + n * 10, 8, ['#a55a42', '#8a4838', '#6f3a30'][n]); blaze(55, 222, 28, 34, now); person('priest', 118, 252, { k: 1.06, h1: [30, -78 - Math.sin(now * 1.6) * 3], h2: [20, -50], nod: -0.05 }); for (let n = 0; n < 4; n++) box(126, 194 + n * 2.6, 34, 1.9, n % 2 ? '#c9a26a' : '#f3e6c0', 1);
        for (let n = 0; n < 18; n++) { const u = mod(now * 0.13 + n / 18), x = lerp(136, 322, u), y = 152 - Math.sin(u * Math.PI) * 30 + Math.sin(now * 1.4 + n * 2) * 8 + u * 20, a = Math.sin(Math.PI * u); fade(a, () => put(x, y, 0.8 + u * 0.5, () => { for (let k = 0; k < 5; k++) oval(Math.cos(k * 1.257) * 4, Math.sin(k * 1.257) * 4, 3.2, 3.2, ['#ffc4d2', '#fff0c8', '#ffb27a'][n % 3]); oval(0, 0, 2, 2, '#e0a040'); }, now * 0.5 + n)); }
        ['man', 'woman', 'buyer'].forEach((w, n) => person(w, 262 + n * 42, 254 + (n % 2) * 6, { face: -1, k: 0.96, nod: -0.22, h1: [18, -76 + Math.sin(now * 1.3 + n) * 2], h2: [12, -74] }));
        fade(ramp(s, 1.5, 3.5), () => { cloud(306, 104, 1.5, 'rgba(255,240,214,.9)'); for (const [x, w, h] of [[272, 18, 22], [306, 26, 34], [340, 18, 22]]) { box(x - w / 2, 114 - h, w, h, '#e8a83c'); oval(x, 114 - h, w / 2, w / 2.2, '#f7cf62'); limb([[x, 114 - h - w / 2.2], [x, 106 - h - w / 2.2]], '#f7cf62', 2); box(x - 3, 102, 6, 12, '#a5602a', 3); } });
      });
    },
    /** 村里的一口井；大水来了，到处都是水 */
    well({ now, p }) {
      const v = cam(p, now), f = p.flood, y = lerp(330, 214, f); wash(['#7fa6c4', '#cfd8c4', '#f4dcae']); lens(v, 0.4, () => ridge(200, 22, '#8aa890', 0.013, 2));
      lens(v, 1, () => {
        flat(226, '#b8925e'); hut(20, 232, 1.4); hut(392, 230, 1.5); hut(520, 234, 1.3); hut(-130, 234, 1.4); tree(-50, 232, 1.1, '#5f8f58', '#4a7548'); tree(456, 232, 1.2, '#5f8f58', '#4a7548');
        limb([[158, 236], [158, 146], [214, 146], [214, 236]], '#7a4a2a', 5); const b = 178 + Math.sin(now * 1.2) * 12 * (1 - f); limb([[186, 146], [186, b]], '#e8d3a0', 1.6); poly([[177, b], [195, b], [192, b + 14], [180, b + 14]], '#a5623a');
        limb([[186, 150], [146, 190 - (b - 178) * 0.6]], '#e8d3a0', 1.4); oval(186, 148, 6, 6, '#c98a3c'); box(150, 202, 72, 36, '#8f8078', 4); for (let r = 0; r < 3; r++) for (let n = 0; n < 5; n++) box(152 + n * 14 + (r % 2) * 5, 204 + r * 11, 12, 9, (n + r) % 2 ? '#a3948a' : '#7d6f68', 2); oval(186, 202, 36, 7, '#a3948a'); oval(186, 202, 29, 4.8, '#2a3448');
        const jar = (x, q, k = 1, r = 0) => put(x, q, k, () => { oval(0, 0, 9, 9, '#c2713f'); box(-4, -13, 8, 6, '#c2713f'); limb([[-6, -13], [6, -13]], '#f0b451', 2); }, r);
        fade(1 - ramp(f, 0.3, 0.7), () => { person('man', 126, 240, { lean: 0.1, h1: [22, -50 + (b - 178) * 0.6], h2: [18, -44] }); ['woman', 'farmer', 'woman2', 'kid'].forEach((w, n) => { const x = 252 + n * 37, k = w === 'kid' ? 0.62 : 0.94; person(w, x, 242 + (n % 2) * 5, { face: -1, k, h1: [22, -46] }); jar(x - 23 * k, 240 + (n % 2) * 5 - 50 * k, 0.9 * k + 0.1); }); });
        const o = ramp(f, 0.45, 0.85); if (o > 0) { ['woman', 'farmer', 'woman2', 'man'].forEach((w, n) => { const x = [34, 268, 326, 106][n], e = n === 1 ? -1 : 1; person(w, x, 246, { face: e, a: o, k: 0.96, lean: 0.36, nod: 0.12, h1: [36, -30 + Math.sin(now * 1.3 + n) * 4], h2: [30, -28] }); }); }
        if (f > 0.02) { const q = [[-1500, 1200]]; for (let x = -1500; x <= 1900; x += 20) q.push([x, y + Math.sin(x * 0.05 + now * 1.6) * 1.8]); q.push([1900, 1200]); poly(q, 'rgba(74,132,170,.84)'); for (let n = 0; n < 36; n++) { const x = mod(RN[n] * 1300 + now * 14, 1300) - 440; limb([[x, y + 8 + (n % 8) * 10], [x + 24, y + 8 + (n % 8) * 10]], 'rgba(206,232,240,.6)', 1.8); } }
        if (o > 0) fade(o, () => [34, 268, 326, 106].forEach((x, n) => { const e = n === 1 ? -1 : 1; jar(x + e * 38, 214 + Math.sin(now * 1.3 + n) * 4, 1, e * 0.7); }));
      });
    },
    /** 射箭：拉满、放手；箭离了弦，风来了，中不中还不知道 */
    arrow({ s, now, p, B }) {
      const fly = B.p.fly, u = fly ? cl((s - 0.5) / 5.6) : 0, X = lerp(116, 560, 1 - (1 - u) ** 1.5), gust = fly ? ramp(s, 2.6, 5) : 0, Y = 170 - Math.sin(u * Math.PI * 0.62) * 34 - gust * 16 + Math.sin(now * 7) * gust * 1.5;
      const v = fly ? { cx: lerp(105, 610, ramp(s, 0.6, 5.6)), cy: 156, z: lerp(1.6, 1.25, ramp(s, 0.6, 3)) } : cam(p, now), draw = fly ? 1 - ramp(s, 0.4, 0.5) : ramp(s, 0.8, 3);
      wash(['#5f93bd', '#a9cbd0', '#f2e2b4']); lens(v, 0.25, () => { for (const [x, y, k] of [[60, 60, 0.9], [260, 40, 1.1], [420, 76, 0.8]]) cloud(x - gust * 20, y, k, 'rgba(255,255,255,.65)'); }); lens(v, 0.45, () => ridge(200, 24, '#8fb2a0', 0.012, 2));
      lens(v, 1, () => {
        flat(228, '#8fae5e'); for (let n = 0; n < 90; n++) { const x = -260 + n * 12, l = gust * 7 + Math.sin(now * 3 + n) * (1 + gust * 2); limb([[x, 234 + (n % 4) * 9], [x - l, 224 + (n % 4) * 9]], n % 2 ? '#7a9a4c' : '#a4c06c', 1.8); }
        const hx = 78 + 39, px = lerp(hx - 8, 78 - 2, draw), hy = 236 - 76; person('lad', 78, 236, { h1: [39, -76], h2: [px - 78, -75], lean: -0.03 }); g.beginPath(); g.moveTo(hx - 9 - draw * 4, hy - 48 + draw * 5); g.quadraticCurveTo(hx + 16, hy, hx - 9 - draw * 4, hy + 48 - draw * 5); g.strokeStyle = '#4a2320'; g.lineWidth = 6; g.lineCap = 'round'; g.stroke(); g.strokeStyle = '#ffd277'; g.lineWidth = 3.4; g.stroke(); limb([[hx - 9 - draw * 4, hy - 48 + draw * 5], [px, hy], [hx - 9 - draw * 4, hy + 48 - draw * 5]], '#fffdf2', 1.1);
        const shaft = (x, y, r) => put(x, y, 1, () => { limb([[-46, 0], [0, 0]], '#7a4a2a', 2.6); poly([[-1, -4], [11, 0], [-1, 4]], '#4c5564'); poly([[-46, 0], [-54, -6], [-42, -5], [-36, 0], [-42, 5], [-54, 6]], '#d9583b'); }, r);
        if (!fly || s < 0.5) shaft(px + 47, hy, 0); else { shaft(X, Y + (1 - ramp(u, 0, 0.1)) * -8, lerp(-0.12, 0.08, u) - gust * 0.12); for (let n = 0; n < 3; n++) limb([[X - 62 - n * 3, Y - 5 + n * 5], [X - 104 - n * 14, Y - 4 + n * 5]], `rgba(255,255,255,${0.5 * (1 - u * 0.6)})`, 1.4); }
        // 靶子是一捆草，风里歪来歪去
        put(716, 238, 1, () => { limb([[0, 0], [0, -30]], '#7a4a2a', 6); box(-21, -92, 42, 64, '#e0b85e', 8); for (let n = 0; n < 6; n++) limb([[-15 + n * 6, -89], [-15 + n * 6, -31]], '#c4963e', 1.6); box(-21, -76, 42, 5, '#a5462f'); box(-21, -48, 42, 5, '#a5462f'); oval(-2, -60, 7, 7, '#a5462f'); }, Math.sin(now * 2) * 0.03 - gust * 0.12);
        if (gust > 0.02) for (let n = 0; n < 14; n++) { const q = mod(now * 0.5 + RN[n]), x = lerp(860, 360, q), y = 60 + RN[n + 20] * 160, a = gust * Math.sin(Math.PI * q); g.beginPath(); g.moveTo(x + 66, y); g.quadraticCurveTo(x + 30, y - 9, x, y); g.strokeStyle = `rgba(255,255,255,${0.65 * a})`; g.lineWidth = 1.8; g.stroke(); if (n % 2) put(x, y, 1, () => oval(0, 0, 5, 2.3, `rgba(206,140,60,${a})`), now * 4 + n); }
      });
    },
    /** 密林：藤一层一层；走出去，外面是亮的 */
    wood({ s, now, p, B }) {
      const on = B.p.on, X = on ? lerp(170, 420, cl((s - 0.4) / 6)) : lerp(120, 170, ramp(s, 0.5, 6)), v = { cx: on ? lerp(175, 370, ramp(s, 0.4, 6)) : 175, cy: 158, z: p.z }, o = ramp(X, 230, 400);
      wash(['#0f2028', '#1c3a3a', '#2f5548']); lens(v, 0.5, () => { glow(520, 150, 300, 0.95, '255,236,170'); glow(560, 150, 160, 0.9, '255,250,220'); for (let n = 0; n < 16; n++) { const x = -420 + n * 48 + RN[n] * 20; if (x < 330) box(x, -400, 10 + RN[n + 9] * 12, 640, '#17302f'); } });
      lens(v, 1, () => {
        flat(230, '#22362c'); const q = g.createLinearGradient(330, 0, 520, 0); q.addColorStop(0, 'rgba(190,200,110,0)'); q.addColorStop(1, 'rgba(206,210,122,1)'); g.fillStyle = q; g.fillRect(330, 230, 1500, 700);
        for (const x of [-260, -190, -120, -60, 14, 88, 232, 296, 352]) { poly([[x - 12, 240], [x - 7, -400], [x + 9, -400], [x + 14, 240]], '#2a2430'); limb([[x - 8, 240], [x - 22, 246]], '#2a2430', 7); limb([[x + 10, 240], [x + 25, 247]], '#2a2430', 7); }
        const a = on && s > 0.4 && s < 6.4 || !on && s > 0.5 && s < 6 ? now * 4 : null; if (o > 0.05) glow(X, 180, 70, 0.6 * o, '255,240,190'); person('arjuna', X, 244, { step: a, lean: lerp(0.18, 0, o), nod: on ? 0 : Math.sin(now * 1.7) * 0.2, face: 1, h1: o > 0.6 ? null : [30, -78], h2: o > 0.6 ? null : [22, -84] });
        // 垂下来的藤和叶，挡在前面
        for (let n = 0; n < 24; n++) { const x = -270 + n * 27, w = 18 + RN[n] * 26, h = 90 + RN[n + 30] * 110; g.beginPath(); g.moveTo(x, -120); g.bezierCurveTo(x + Math.sin(now + n) * 5, 40, x + w, h * 0.8, x + w * 1.4, h - 40); g.strokeStyle = n % 2 ? '#3f6a48' : '#2f5540'; g.lineWidth = 3; g.stroke(); for (let k = 0; k < 4; k++) oval(x + w * (0.3 + k * 0.3), h * (0.25 + k * 0.17) - 12, 8, 4.2, n % 2 ? '#4f8052' : '#3a6848', 0.6 + k); }
        for (let n = 0; n < 14; n++) { const x = -260 + n * 45; poly([[x - 28, 290], [x - 12, 240 + RN[n] * 14], [x, 262], [x + 12, 236 + RN[n + 7] * 14], [x + 30, 290]], '#1a2c26'); }
      });
    },
    /** 乌龟：大鸟的影子落下来，头和脚收回壳里 */
    turtle({ s, now, p }) {
      const X = lerp(150, 200, ramp(s, 0.2, 3)), inn = ramp(s, 3.5, 4.6), v = { cx: 200, cy: 172, z: p.z }, w = s < 3 ? Math.sin(now * 3) * 4 : 0; wash(['#6fa0b4', '#b9d2bc', '#f0deac']); lens(v, 0.5, () => ridge(168, 18, '#83a888', 0.014, 1));
      lens(v, 1, () => {
        box(-1600, 168, 3600, 60, '#5b9ab0'); for (let n = 0; n < 24; n++) { const x = mod(RN[n] * 900 + now * 8, 900) - 260; limb([[x, 174 + (n % 5) * 7], [x + 18, 174 + (n % 5) * 7]], '#a8d2d8', 1.6); } flat(206, '#d8bd84'); for (let n = 0; n < 40; n++) oval(-160 + RN[n] * 720, 214 + RN[n + 40] * 90, 3, 1.4, n % 2 ? '#c4a468' : '#ead5a2'); for (const x of [30, 352, 386]) for (let n = 0; n < 6; n++) limb([[x + n * 4, 212], [x + n * 5 + Math.sin(now + n) * 2 - 4, 150 + (n % 3) * 12]], '#5f8f58', 2.4);
        const sh = ramp(s, 2.2, 3.8), bx = lerp(520, 214, sh); g.beginPath(); g.moveTo(bx - 130, 256); g.quadraticCurveTo(bx - 80, 216, bx - 14, 240); g.quadraticCurveTo(bx - 8, 224, bx + 6, 222); g.lineTo(bx + 18, 226); g.quadraticCurveTo(bx + 12, 232, bx + 16, 240); g.quadraticCurveTo(bx + 84, 216, bx + 134, 256); g.quadraticCurveTo(bx + 78, 240, bx + 16, 258); g.lineTo(bx + 22, 278); g.quadraticCurveTo(bx + 2, 270, bx - 18, 278); g.lineTo(bx - 14, 258); g.quadraticCurveTo(bx - 78, 240, bx - 130, 256); g.closePath(); g.fillStyle = `rgba(60,40,50,${0.45 * sh})`; g.fill();
        const o = 1 - inn, gr = '#7d9a56', gd = '#64803f'; oval(X, 238, 62, 6, 'rgba(80,50,40,.35)');
        for (const [u, d, c] of [[-34, -w, gd], [28, w, gd], [-42, w, gr], [36, -w, gr]]) { const l = o * 1; if (l > 0.02) { limb([[X + u * (0.5 + 0.5 * l), 222], [X + u * (0.62 + 0.5 * l) + d * l, 222 + 13 * l]], c, 13 * (0.4 + 0.6 * l)); } }
        if (o > 0.02) { limb([[X - 48, 220], [X - 48 - 17 * o, 226]], gr, 5); limb([[X + 36, 214], [X + lerp(38, 62, o), lerp(214, 202, o)]], gr, 12); oval(X + lerp(36, 72, o), lerp(214, 196, o), 12, 8.6, gr, -0.12); oval(X + lerp(37, 76, o), lerp(213, 194, o), 1.7, 1.7, '#23301c'); }
        g.beginPath(); g.moveTo(X - 57, 226); g.bezierCurveTo(X - 54, 162, X + 44, 158, X + 54, 224); g.quadraticCurveTo(X, 236, X - 57, 226); g.closePath(); g.fillStyle = '#8a5a34'; g.fill(); poly([[X - 57, 225], [X + 54, 223], [X + 47, 231], [X - 49, 233]], '#d9b26a');
        for (const [u, y, k] of [[-30, 207, 0.86], [-2, 200, 1.15], [27, 206, 0.86], [-17, 184, 0.68], [13, 183, 0.68]]) { const q = []; for (let n = 0; n < 6; n++) q.push([X + u + Math.cos((n / 6) * TAU) * 14 * k, y + Math.sin((n / 6) * TAU) * 11 * k]); poly(q, '#b07a3e'); limb([...q, q[0]], '#6a3f26', 2); } if (inn > 0.5) { oval(X + 48, 220, 5, 7, '#3a261e'); }
      });
    },
    /** 盘子推远了，心里还有那盘饭 */
    plate({ s, now, p }) {
      const v = cam(p, now), u = p.push; wash(['#6a4a5a', '#b57a62', '#e8b27c']);
      lens(v, 1, () => {
        box(-1600, -900, 3600, 1130, '#b98763'); box(-1600, 226, 3600, 900, '#7a4a3c'); for (const x of [-140, 300]) { box(x, 60, 62, 84, '#f6dfa6', 4); limb([[x + 31, 60], [x + 31, 144]], '#7a4a3c', 4); limb([[x, 102], [x + 62, 102]], '#7a4a3c', 4); } box(-1600, 200, 3600, 5, '#a0704f'); poly([[60, 232], [350, 232], [380, 262], [30, 262]], '#c25b3a'); limb([[60, 236], [348, 236]], '#f0b451', 2);
        const food = (x, y, k, a = 1) => fade(a, () => put(x, y, k, () => { oval(0, 0, 27, 6.4, '#c98a3c'); oval(0, -1.6, 23, 4.8, '#f0c46a'); oval(-5, -8, 13, 8, '#fffbea'); oval(11, -6, 8, 6, '#d9632f'); oval(-17, -5, 5, 4.4, '#7fa04a'); for (let n = 0; n < 3; n++) { const q = []; for (let m = 0; m < 6; m++) q.push([-9 + n * 9 + Math.sin(m * 1.1 + now * 2.4 + n) * 2.4, -18 - m * 4]); limb(q, 'rgba(255,255,255,.6)', 1.7); } }));
        const px = lerp(176, 292, u); food(px, 246, 1.15); person('man', 124, 246, { sit: 1, seat: 12, legs: 'cross', lean: 0.1 + 0.3 * Math.sin(Math.PI * cl(u)), nod: lerp(0.2, -0.16, u), h1: u > 0.02 && u < 0.85 ? [44, -16] : [16, -24], k: 1.02 });
        fade(ramp(s, 3, 4.6), () => { oval(148, 134, 3, 3, '#d9a878'); oval(158, 124, 5, 5, '#d9a878'); cloud(206, 100, 1.05, '#d9a878'); food(206, 112, 1.05); });
      });
    },
    /** 集市：看见宝石又走回来（0）；第二天没有了，他发火（1）；另一个人看过就走（2） */
    market({ s, now, p, B }) {
      const on = B.p.on, v = cam(p, now); wash(['#5f9ac0', '#bcd6cc', '#f6e0a8']); lens(v, 0.4, () => { for (let n = 0; n < 10; n++) { const x = -300 + n * 92, h = 60 + RN[n] * 50; box(x, 214 - h, 78, h + 40, n % 2 ? '#d9b48a' : '#c99c78'); box(x + 14, 226 - h, 12, 18, '#8a5f4c', 6); box(x + 48, 226 - h, 12, 18, '#8a5f4c', 6); } });
      lens(v, 1, () => {
        flat(226, '#d3b07a'); for (const [x, c] of [[-70, '#3a979c'], [500, '#8f5a9a']]) { box(x - 50, 190, 100, 40, '#8a5a34'); limb([[x - 50, 230], [x - 50, 128]], '#7a4a2a', 4); limb([[x + 50, 230], [x + 50, 128]], '#7a4a2a', 4); poly([[x - 64, 144], [x - 48, 118], [x + 48, 118], [x + 64, 144]], c); for (let n = 0; n < 5; n++) oval(x - 34 + n * 17, 184, 9, 8, ['#e0a040', '#c2413c', '#7fa04a'][n % 3]); }
        // 珠宝摊
        limb([[214, 230], [214, 112]], '#7a4a2a', 5); limb([[330, 230], [330, 112]], '#7a4a2a', 5); person('woman2', 306, 236, { k: 0.86, face: -1, lean: on === 1 ? -0.24 : 0, h1: on === 1 ? [16, -74] : [20, -46], h2: on === 1 ? [10, -72] : undefined }); box(208, 192, 128, 40, '#8f3b38', 2); limb([[208, 192], [336, 192]], '#f4cf7d', 3.4); for (let n = 0; n < 6; n++) oval(220 + n * 21, 212, 4, 4, '#f0b451');
        for (let n = 0; n < 7; n++) poly([[202 + n * 20, 116], [222 + n * 20, 116], [222 + n * 20, 134], [212 + n * 20, 143], [202 + n * 20, 134]], n % 2 ? '#fff0cc' : '#d9583b'); poly([[202, 116], [216, 96], [328, 96], [342, 116]], '#c2413c'); limb([[228, 142], [270, 142]], '#7a4a2a', 3);
        for (const [x, c] of [[262, '#7fc4c0'], [282, '#f0c46a']]) { oval(x, 187, 9, 4, '#c98a3c'); oval(x, 184, 5, 4, c); } limb([[246, 142], [246, 150]], '#7a4a2a', 2.4); if (on !== 1) ruby(246, 172, 0.95, now); else { limb([[246, 150], [250, 155], [245, 158]], '#7a4a2a', 2); }
        const hold = (w, x, o) => person(w, x, 244, o);
        if (on === 0) { const a = ramp(s, 0.2, 3), b = ramp(s, 3.4, 4.8), x = lerp(lerp(70, 356, a), 206, b), mv = (a > 0 && a < 1) || (b > 0 && b < 1); hold('buyer', x, { face: b > 0 && b < 1 ? -1 : 1, step: mv ? now * 5 : null, nod: s > 4.8 ? 0.06 : 0, lean: s > 4.8 ? 0.14 : 0, h1: s > 4.8 ? [30, -64] : undefined }); }
        if (on === 1) { const j = Math.sin(now * 23) * 0.9; glow(190 + j, 178, 74, 0.6, '240,70,50'); hold('buyer', 188 + j, { lean: 0.2, nod: -0.05, h1: [32, -80 + j * 3], h2: [22, -88 - j * 3] }); for (let n = 0; n < 5; n++) { const u = mod(now * 1.3 + n / 5); limb([[178 + n * 7 + j, 140 - u * 12], [177 + n * 8 + j, 131 - u * 14]], `rgba(214,60,44,${1 - u})`, 3); } person('farmer', 120, 244, { k: 0.95, face: 1, lean: -0.24, h1: [18, -60] }); person('child', 92, 244, { k: 0.62, face: 1, lean: -0.2, h1: [16, -58] }); }
        if (on === 2) { const a = ramp(s, 0.3, 2.6), b = ramp(s, 4.4, 8), x = lerp(lerp(60, 196, a), 392, b), mv = (a > 0 && a < 1) || (b > 0 && b < 1); glow(x, 176, 60, 0.4, '255,246,206'); hold('young', x, { step: mv ? now * 4.4 : null, nod: a >= 1 && b <= 0 ? 0.04 : 0 }); }
      });
    },
    /** 一级一级往下走的台阶，越走越暗；到底了，抬头看 */
    steps({ s, now, B }) {
      const on = B.p.on, i = on ? 8 : cl((s - 0.6) / 7.6) * 8, P = (n) => [60 + n * 44, 80 + n * 40], f = Math.floor(Math.min(i, 7.999)), t = ramp(i - f, 0.35, 0.95), a = P(f), b = P(f + 1), x = lerp(a[0], b[0], t) + 18, y = lerp(a[1], b[1], t > 0.5 ? 1 : t * 0.4);
      const o = on ? ramp(s, 0.5, 4.6) : 0, v = { cx: lerp(x + 10, 236, o), cy: lerp(y - 46, 256, o), z: lerp(1.5, 0.66, o) };
      g.fillStyle = '#0c0a18'; g.fillRect(-1600, -900, 3600, 2400);
      lens(v, 1, () => {
        box(-1600, -900, 3700, 1500, '#1a1630'); for (let r = 0; r < 18; r++) for (let n = 0; n < 22; n++) if (RN[(r * 22 + n) % 600] > 0.55) box(-260 + n * 52 + (r % 2) * 26, -120 + r * 30, 44, 22, `rgba(120,100,150,${0.13 * (1 - r / 20)})`, 3);
        // 上面的出口
        box(-120, -60, 150, 140, '#8fc0d4', 6); box(-120, 20, 150, 60, '#e8cf9a'); glow(-20, 30, 190, 0.7, '255,236,190'); poly([[30, -40], [30, 78], [760, 740], [1200, 740]], 'rgba(255,240,200,.07)');
        poly([[-1600, 80], [60, 80], [60, 1500], [-1600, 1500]], '#6a5a6c'); limb([[-1600, 80], [60, 80]], '#b9a58e', 4);
        for (let n = 0; n <= 8; n++) { const [sx, sy] = P(n), k = 1 - n / 9.5; box(sx, sy, n === 8 ? 1600 : 45, 1500, `rgb(${Math.round(34 + 74 * k)},${Math.round(28 + 62 * k)},${Math.round(50 + 58 * k)})`); limb([[sx, sy], [sx + (n === 8 ? 1600 : 44), sy]], `rgb(${Math.round(60 + 130 * k)},${Math.round(52 + 114 * k)},${Math.round(80 + 66 * k)})`, 3); }
        const an = cl(1 - i / 4), sit = on ? ramp(s, 0.2, 1.6) : 0; if (an > 0.05) glow(x, y - 60, 70, 0.6 * an, '240,80,50'); if (i > 6) glow(x, y - 50, 80, 0.32, '150,150,220');
        person('buyer', x + sit * 14, y, { step: !on && s > 0.6 && s < 8.2 ? now * 5 : null, sit, seat: 8, face: on ? -1 : 1, lean: on ? 0.05 : 0.14 + i * 0.03, nod: on ? -0.5 * ramp(s, 1.4, 3) : 0.1 + i * 0.03, h1: !on && i > 3 ? [16, -86] : undefined, h2: !on && i > 3 ? [6, -88] : undefined });
      });
    },
    /** 船：舵在人手里，风把船吹走 */
    boat({ s, now, p }) {
      const u = cl((s - 0.3) / 7), x = lerp(120, 290, u), v = { cx: lerp(165, 250, u), cy: 150, z: p.z }, w = (q, k) => 206 + k * 14 + Math.sin(q * 0.028 - now * 2.2 + k * 1.4) * (12 - k) + Math.sin(q * 0.067 - now * 1.6 + k) * 4;
      wash(['#26304e', '#51627e', '#9aa6a4']); lens(v, 0.25, () => { for (let n = 0; n < 9; n++) cloud(mod(n * 120 + now * 22, 1080) - 330, 30 + (n % 3) * 26, 1.6, n % 2 ? '#3a4664' : '#465574'); }); lens(v, 0.6, () => { poly([[-900, 230], [-300, 176], [-60, 168], [10, 190], [40, 230]], '#3a4458'); hut(-70, 178, 0.5, 1); hut(-120, 180, 0.45, 1); });
      const sea = (k, c) => { const q = [[-1500, 900]]; for (let a = -1500; a <= 1900; a += 14) q.push([a, w(a, k)]); q.push([1900, 900]); poly(q, c); };
      lens(v, 1, () => {
        sea(0, '#3d5f80'); sea(1, '#335270'); const y = w(x, 1.4), r = cl((w(x + 40, 1.4) - w(x - 40, 1.4)) / 90, -0.3, 0.3) + 0.06;
        put(x, y, 1.2, () => { limb([[8, -10], [8, -104]], '#8a5a34', 4); const b = 44 + Math.sin(now * 6) * 3; g.beginPath(); g.moveTo(9, -102); g.quadraticCurveTo(9 + b * 1.5, -84, 9 + b, -34); g.quadraticCurveTo(28, -30, 9, -26); g.closePath(); g.fillStyle = '#e8dcc2'; g.fill(); limb([[9, -102], [14, -102]], '#8a5a34', 3); limb([[9 + b, -34], [30, -6]], '#e8d3a0', 1.2);
          const pull = Math.sin(now * 3) * 3; limb([[-30 + pull, -32], [-74, 14]], '#c9975a', 4); poly([[-68, 4], [-84, 14], [-78, 26], [-64, 16]], '#8a5a34'); person('buyer', -20, 0, { face: -1, k: 0.86, sit: 1, seat: 10, lean: -0.3 + pull * 0.03, h1: [16 - pull, -38], h2: [12 - pull, -36] }); poly([[-64, -14], [62, -14], [44, 14], [-46, 14]], '#7d4a34'); limb([[-64, -14], [62, -14]], '#e0a85a', 3); }, r);
        sea(2.2, '#294560'); sea(3.6, '#20384f'); for (let n = 0; n < 16; n++) { const q = mod(now * 0.9 + RN[n]), a = lerp(-120, 560, q), b = 40 + RN[n + 20] * 150; g.beginPath(); g.moveTo(a - 84, b); g.quadraticCurveTo(a - 40, b - 7, a, b + 3); g.strokeStyle = `rgba(232,242,250,${0.6 * Math.sin(Math.PI * q)})`; g.lineWidth = 1.8; g.stroke(); }
      });
    },
    /** 夜里整座城只有一扇窗亮着；白天满街的人追着亮的东西跑，他还坐在那里 */
    night({ now, p }) {
      const v = cam(p, now), d = p.day, C = (a, b) => `rgb(${a.map((q, n) => Math.round(lerp(q, b[n], d))).join(',')})`;
      wash([C([10, 12, 34], [96, 140, 186]), C([28, 28, 66], [178, 204, 206]), C([54, 46, 90], [248, 222, 170])]); lens(v, 0.15, () => { stars(1 - d, now); fade(1 - d, () => { { const q = []; for (let n = 0; n <= 16; n++) { const t = -1.9 + (n / 16) * 3.4; q.push([326 + Math.cos(t) * 13, 40 + Math.sin(t) * 13]); } for (let n = 16; n >= 0; n--) { const t = -1.9 + (n / 16) * 3.4, k = Math.sin((n / 16) * Math.PI); q.push([326 + Math.cos(t) * 13 * (1 - 0.55 * k), 40 + Math.sin(t) * 13 * (1 - 0.55 * k)]); } poly(q, '#f2ecd4'); } }); });
      lens(v, 0.55, () => { for (let n = 0; n < 18; n++) { const x = -520 + n * 74, h = 70 + RN[n + 11] * 70; box(x, 220 - h, 64, h + 60, C([28, 28, 62], [206, 178, 150])); if (n % 3 === 0) oval(x + 32, 220 - h, 26, 22, C([34, 34, 72], [216, 190, 158])); } });
      lens(v, 1, () => {
        for (let n = 0; n < 12; n++) { const x = -460 + n * 92, h = 78 + RN[n + 60] * 44; if (x > 90 && x < 270) continue; box(x, 232 - h, 88, h, C(n % 2 ? [38, 36, 78] : [32, 31, 70], n % 2 ? [218, 170, 126] : [202, 150, 116])); limb([[x, 232 - h], [x + 88, 232 - h]], C([58, 54, 104], [240, 206, 160]), 3); for (let r = 0; r < 2; r++) for (const u of [16, 54]) box(x + u, 246 - h + r * 38, 15, 21, C([17, 17, 42], [122, 80, 74]), 7); }
        box(126, 78, 148, 154, C([46, 42, 90], [226, 184, 138])); limb([[122, 78], [278, 78]], C([74, 68, 124], [250, 220, 176]), 4); oval(200, 76, 34, 17, C([46, 42, 90], [226, 184, 138])); box(162, 88, 76, 74, '#f7d583', 30); box(162, 122, 76, 40, '#f7d583'); glow(200, 128, 110, 0.75 - 0.35 * d, '255,220,140'); person('monk', 194, 161, { k: 0.6, sit: 1, seat: 9, legs: 'cross', breath: Math.sin(now) * 0.8 }); oil(226, 160, 0.62, now); limb([[156, 163], [244, 163]], C([74, 68, 124], [250, 220, 176]), 5); for (const x of [142, 243]) box(x, 182, 16, 24, C([17, 17, 42], [122, 80, 74]), 8);
        flat(232, C([26, 24, 54], [214, 182, 130]));
        // 街上的人：在他看来，那是黑夜，所以他们罩在暗影里
        fade(d, () => { const q = g.createLinearGradient(0, 186, 0, 262); q.addColorStop(0, 'rgba(38,28,78,0)'); q.addColorStop(0.7, 'rgba(38,28,78,.62)'); g.fillStyle = q; g.fillRect(-1600, 186, 3600, 900); ['farmer', 'king', 'woman', 'man', 'smith', 'woman2', 'buyer', 'king2', 'thug', 'child'].forEach((w, n) => { const x = mod(n * 66 + now * 46, 660) - 130; person(w, x, 262 + (n % 3) * 7, { k: w === 'child' ? 0.5 : 0.72, lean: 0.26, step: now * 9 + n, h1: [36, -80 + Math.sin(now * 5 + n) * 4], h2: [26, -72] }); const gx = x + 48, gy = 196 + (n % 3) * 6 + Math.sin(now * 4 + n) * 4; if (n % 2 === 0) { glow(gx, gy, 17, 0.9, '255,220,120'); poly([[gx - 5, gy], [gx, gy - 6], [gx + 5, gy], [gx, gy + 6]], '#ffe48a'); } }); });
      });
    },
    /** 江河流进大海：海面一直在同一条线上，石头上的人坐着 */
    ocean({ now, p }) {
      const v = cam(p, now); wash(['#3f6aa8', '#8fb4d0', '#fbdcae']); lens(v, 0.4, () => { glow(300, 60, 150, 0.6, '255,236,190'); poly([[-1500, 200], [-700, 60], [-420, 90], [-200, 20], [-40, 76], [90, 14], [220, 74], [340, 26], [520, 88], [760, 30], [1900, 200], [1900, 500], [-1500, 500]], '#7f93b4'); poly([[60, 27], [90, 14], [116, 28], [96, 26], [86, 32]], '#f6f3ee'); poly([[-222, 32], [-200, 20], [-170, 32], [-198, 30]], '#f6f3ee'); });
      lens(v, 1, () => {
        poly([[-1500, 116], [-300, 104], [60, 92], [240, 98], [520, 90], [1900, 116], [1900, 200], [-1500, 200]], '#6f9a66'); poly([[-1500, 150], [1900, 140], [1900, 200], [-1500, 200]], '#86ad6c');
        const RV = [[[-160, 104], [0, 118], [-230, 138], [-70, 174]], [[40, 93], [170, 110], [-50, 134], [86, 174]], [[290, 95], [170, 112], [420, 136], [306, 174]], [[520, 91], [400, 112], [640, 138], [520, 174]]];
        const on = (r, u) => { const m = 1 - u, f = (a) => m * m * m * r[0][a] + 3 * m * m * u * r[1][a] + 3 * m * u * u * r[2][a] + u * u * u * r[3][a]; return [f(0), f(1)]; };
        const strip = (r, c, e) => { const a = [], b = []; for (let n = 0; n <= 30; n++) { const u = n / 30, [x, y] = on(r, u), w = lerp(1.5, 34, u ** 1.7) + e * (0.4 + u); a.push([x - w, y]); b.unshift([x + w, y]); } poly([...a, ...b], c); };
        RV.forEach((r, i) => { strip(r, '#b9a672', 3); strip(r, '#5fa0c4', 0); for (let n = 0; n < 7; n++) { const u = mod(now * 0.17 + n / 7 + i * 0.1), [x, y] = on(r, u), k = lerp(0.2, 1, u); if (n % 3 === 0) limb([[x - 9 * k, y], [x + 9 * k, y - 3 * k]], '#6a4630', 3 * k); else limb([[x + (n % 2 ? 6 : -6) * k, y - 5 * k], [x + (n % 2 ? 6 : -6) * k, y + 4 * k]], '#d8eef4', 2 * k); } });
        // 海：很宽，一条平平的线
        const q = [[-1500, 1200]]; for (let x = -1500; x <= 1900; x += 20) q.push([x, 172 + Math.sin(x * 0.04 + now) * 0.7]); q.push([1900, 1200]); poly(q, '#2f6f9c'); box(-1600, 206, 3600, 1000, '#28628e'); box(-1600, 250, 3600, 1000, '#21547d');
        RV.forEach((r) => { const x = r[3][0]; for (let n = 0; n < 4; n++) { const u = mod(now * 0.16 + n / 4); oval(x, 175 + u * 16, 24 + u * 40, 3 + u * 5, `rgba(150,206,226,${0.4 * (1 - u)})`); } }); for (let n = 0; n < 60; n++) { const x = mod(RN[n] * 1500 + now * 5, 1500) - 550, y = 182 + RN[n + 60] * 130, k = (y - 160) / 60; limb([[x, y], [x + 16 * k, y]], 'rgba(178,220,236,.5)', 1.6); }
        poly([[150, 236], [160, 220], [180, 213], [232, 212], [254, 222], [264, 236]], '#6d6a7c'); poly([[160, 220], [180, 213], [232, 212], [254, 222], [222, 222], [184, 223]], '#a09cae'); poly([[150, 236], [153, 230], [261, 230], [264, 236]], '#4c4a60'); for (let n = 0; n < 3; n++) { g.beginPath(); g.ellipse(207, 237, 62 + n * 16 + Math.sin(now + n) * 2, 5 + n * 2.6, 0, 0.1, Math.PI - 0.1); g.strokeStyle = `rgba(206,234,244,${0.6 - n * 0.16})`; g.lineWidth = 1.7; g.stroke(); }
        glow(204, 186, 50, 0.5, '255,244,206'); person('man', 206, 218, { sit: 1, seat: 11, legs: 'cross', k: 0.78, breath: Math.sin(now * 0.9) * 0.8 });
      });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
