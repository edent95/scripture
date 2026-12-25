// 《撒母耳记上》第 30 章，「讲成故事」的写法：家烧了，人不见了，自己的人捡起石头要打他；追上去，全都找回来；最后他把东西分得一样多。
// 镜头：p 里的 cx、cy、z。出去追的时候往右走，回家往左走。打仗只画冲下去的影子和跑掉的骆驼。上帝的回答只有上面来的光。亚比该、亚希暖、亚比筛、亚比亚他照前面几章的长相。
import { lerp, ramp, cl, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { feathered } from './shiloh-stage.js';
import { RN, chain } from './people.js';

/** 非利士兵：和第 27、28 章一样，蓝灰衣、红头巾 */
const PHIL = { ...FOLK.soldier, cloth: '#5f7590', top: '#5f7590', shade: '#495c74', sash: '#d9b060', turban: '#c9954a' }, PHILS = { phil: PHIL, phil2: { ...PHIL, skin: '#a56b45' }, phil3: { ...PHIL, skin: '#9a623f', hair: '#2a1c1a' } };
/** 这几章共用的小零件（每章各抄一份，不互相 import） */
const extras = (S) => {
  const { poly, limb, box, oval, glow, fade, put, person } = S;
  const br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5, ov = (x) => ((x % 1) + 1) % 1;
  /** 腰上的刀 */
  const sword = (x, y, f = 1, k = 1) => put(x, y, k, () => { limb([[7, -51], [-15, -20]], '#5a3a2a', 5); limb([[7, -51], [11, -57]], '#e8cf9a', 3.4); limb([[3, -54], [12, -48]], '#e8cf9a', 2.6); }, 0, f);
  const spear = (x, y, h, rot = 0) => put(x, y, 1, () => { limb([[0, 0], [0, -h]], '#a87a48', 2.6); poly([[-3.4, -h + 1], [0, -h - 13], [3.4, -h + 1]], '#dfe3e2'); }, rot);
  const ROBE = ['#c9b48a', '#8a9a8f', '#a86a5a', '#5f7f8f', '#b98a4a', '#7a6a86', '#d8c9a8'], GREY = ['#5f7590', '#56698a', '#6a7f98', '#4f627c'];
  /** 远处的小人。kind 0 百姓、1 以色列兵、2 非利士兵（红头巾） */
  const mini = (x, y, k, i, kind = 0, lean = 0) => { const c = kind === 2 ? GREY[i % 4] : ROBE[i % 7]; poly([[x - 2.6 * k + lean, y - 14 * k], [x + 2.6 * k + lean, y - 14 * k], [x + 4 * k, y], [x - 4 * k, y]], c); const h = x + lean * 1.2; oval(h, y - 16.6 * k, 2.6 * k, 2.8 * k, '#9a623f'); if (kind === 2) oval(h, y - 18.2 * k, 3.2 * k, 2 * k, '#c4573f'); else oval(h - 0.5 * k, y - 18 * k, 2.8 * k, 1.9 * k, '#2e2020'); if (kind && i % 2 === 0) limb([[x + 4.8 * k, y], [x + 5.4 * k, y - 26 * k]], '#a87a48', 0.9 * k); };
  /** 一群小人；go 往哪边走（每秒几格），走出右边从左边回来 */
  const throng = (x0, x1, y, rows, gap, now, { k = 0.9, step = 9, kind = 0, go = 0, o = 0, lean = 0 } = {}) => { const w = Math.ceil((x1 - x0) / gap) * gap; for (let r = 0; r < rows; r++) for (let n = 0; n * gap < w; n++) { const i = (r * 37 + n * 11 + o) % 300, u = n * gap + (r % 2) * gap * 0.5 + (RN[i] - 0.5) * gap * 0.6 + now * go; mini(x0 + (((u % w) + w) % w), y + r * step + RN[i + 200] * 3 - (go ? Math.abs(Math.sin(now * 5 + i)) * 1.4 : 0), k * (1 + r * 0.09), i, kind, lean); } };
  const shade = (a, c = '8,10,34') => { if (a > 0.01) S.g0(`rgba(${c},${a})`); };
  /** 倒在地上的盾牌 */
  const shield = (x, y, k, c = '#8a5a34') => put(x, y, k, () => { oval(0, 2, 26, 8, 'rgba(40,20,20,.25)'); oval(0, 0, 24, 9, c); oval(0, -1, 19, 6.6, '#b07a46'); oval(0, -2, 5, 2.6, '#e8cf9a'); });
  return { br, ov, sword, spear, mini, throng, shade, shield };
};
const MORE = {
  d1: { ...FOLK.brother, gown: 0 }, d2: { ...FOLK.man2, gown: 0 }, d3: { ...FOLK.sailor2, beard: '#33221c' }, d4: { ...FOLK.man, gown: 0, cloth: '#a87858', top: '#a87858', shade: '#865c42' },
  egypt: { ...FOLK.servant, skin: '#a86f48', hair: '#17131a', top: '#d9d3c2', cloth: '#f1ead8', shade: '#cfc6ae', sash: '#2f8f8a', edge: '#e8cf9a' },
  amal: { ...FOLK.man, skin: '#a26a44', hair: '#1d1518', top: '#4a4a5a', cloth: '#5a5868', shade: '#434252', sash: '#a83c34', beard: '#1d1518', turban: '#7a2f34' },
  abiathar: { ...FOLK.servant, gown: 1, skin: '#b07850', hair: '#2a1c1a', cloth: '#f3eee0', top: '#f3eee0', shade: '#cfc8b4', sash: '#6f8fb0', edge: '#e8b84a' },
  abishai: { ...FOLK.joab, armour: 0, cloth: '#6f5a3f', top: '#6f5a3f', shade: '#54432e', sash: '#3f6f8f', beard: '#3f2a1f', hair: '#3f2a1f' },
  ahinoam: { ...FOLK.woman, cloth: '#b8703f', top: '#b8703f', shade: '#91552d', wrap: '#ecc79a', band: '#b8703f' },
};
const TOWN = { cx: 200, cy: 150, z: 1, cry: 0 }, RING = { cx: 200, cy: 150, z: 1, pick: 0, hold: 0, calm: 0, eph: 0, lit: 0, drop: 0 };
const FOUND = { cx: 200, cy: 150, z: 1, sit: 0, drink: 0, up: 0, vow: 0 }, BACK = { cx: 200, cy: 150, z: 1, meet: 0, sour: 0, low: 0, mid: 0 };
const START = {
  road: { cx: 200, cy: 150, z: 0.9, run: 0 }, town: TOWN, raid: { cx: 200, cy: 150, z: 0.9 }, sandal: { cx: 200, cy: 200, z: 1.8 }, weep: { ...TOWN, cry: 1 }, door: { cx: 200, cy: 150, z: 1 },
  ring: RING, ringB: { ...RING, hold: 1, calm: 1 }, brook: { cx: 200, cy: 150, z: 1, go: 0 }, dunes: { cx: 200, cy: 140, z: 0.8 }, found: FOUND, left: { cx: 200, cy: 150, z: 1, go: 0 }, foundB: { ...FOUND, sit: 1, drink: 0 },
  lead: { cx: 200, cy: 150, z: 1 }, slope: { cx: 200, cy: 140, z: 1 }, rout: { cx: 200, cy: 150, z: 0.9, go: 0 }, find: { cx: 200, cy: 150, z: 1, run: 0 }, wives: { cx: 200, cy: 150, z: 1.2 }, count: { cx: 200, cy: 150, z: 1, x: 90 }, herd: { cx: 200, cy: 150, z: 1 },
  back: BACK, share: { cx: 120, cy: 190, z: 1.4 }, meal: { cx: 200, cy: 150, z: 0.9 }, home: { cx: 200, cy: 150, z: 1, go: 0 }, hebron: { cx: 200, cy: 150, z: 1.1, give: 0 }, gate: { cx: 200, cy: 150, z: 1, turn: 0 },
};
export const BEATS = chain(START, [
  ['走在前面的人停住了', 'road', 7, { cx: 130, cy: 142, z: 0.95 }],
  ['他们扔下背上的东西', 'road', 6, { cx: 120, cy: 160, z: 1.4, run: 1 }],
  ['城门烧塌了', 'town', 8, { cx: 190, cy: 146, z: 0.95 }],
  ['是亚玛力人干的', 'raid', 8, { cx: 220, cy: 152, z: 1.1 }],
  ['地上有一只小孩的鞋', 'sandal', 6, { cx: 200, cy: 222, z: 2.7 }],
  ['六百个打仗的人放声大哭', 'weep', 7, { cx: 214, cy: 166, z: 1.45, cry: 1 }],
  ['他站在自己家门口', 'door', 7, { cx: 206, cy: 160, z: 1.7 }],
  ['有人转过头来，看着他', 'ring', 6, { cx: 200, cy: 152, z: 1 }],
  ['一个人弯下腰，捡起一块石头', 'ring', 6, { cx: 296, cy: 206, z: 2.2, pick: 1 }],
  ['又一个。这些人跟着他逃过', 'ring', 7, { cx: 200, cy: 150, z: 0.92, hold: 1 }],
  ['他往左看，往右看', 'ring', 7, { cx: 200, cy: 156, z: 1.8 }],
  ['他没有拔刀，也没有跑', 'ring', 7, { cx: 200, cy: 146, z: 2.7, calm: 1 }],
  ['他叫来祭司亚比亚他', 'ringB', 7, { cx: 224, cy: 164, z: 1.9, eph: 1 }],
  ['大卫问耶和华', 'ringB', 6, { cx: 204, cy: 140, z: 1.5, eph: 1, lit: 0.35 }],
  ['拿着石头的人都不出声了', 'ringB', 6, { cx: 330, cy: 158, z: 1.9, lit: 0.45 }],
  ['追吧，你一定追得上', 'ringB', 8, { cx: 200, cy: 118, z: 0.95, lit: 1 }],
  ['石头一块一块落在地上', 'ringB', 6, { cx: 320, cy: 222, z: 2.4, drop: 1, lit: 0.5 }],
  ['他们走了三天路才到家', 'brook', 7, { cx: 98, cy: 164, z: 1.4 }],
  ['大卫把行装留给他们看着', 'brook', 7, { cx: 196, cy: 150, z: 0.95, go: 1 }],
  ['前面是一大片旷野', 'dunes', 7, { cx: 200, cy: 136, z: 0.66 }],
  ['有人看见田野里躺着一个人', 'found', 6, { cx: 214, cy: 178, z: 1.5 }],
  ['他们扶他起来', 'found', 7, { cx: 214, cy: 178, z: 1.9, sit: 1, drink: 1 }],
  ['吃着吃着，他的眼睛有了神', 'found', 6, { cx: 216, cy: 190, z: 2.7, sit: 1, drink: 0.3, up: 0.4 }],
  ['你是谁的人？你是哪里来的', 'found', 5, { cx: 190, cy: 162, z: 1.6, drink: 0, up: 1 }],
  ['我是个埃及的年轻人', 'left', 8, { cx: 220, cy: 166, z: 1.25, go: 1 }],
  ['又用火烧了洗革拉', 'foundB', 6, { cx: 226, cy: 180, z: 2.4, sit: 1, up: 0.2 }],
  ['周围的人都不动了', 'foundB', 6, { cx: 214, cy: 146, z: 1.15, up: 0.2 }],
  ['大卫看着他。「你能带我', 'foundB', 6, { cx: 164, cy: 150, z: 2, up: 1 }],
  ['年轻人要他先指着上帝起誓', 'foundB', 6, { cx: 184, cy: 146, z: 1.55, up: 1, vow: 1 }],
  ['主人丢下的那个人', 'lead', 7, { cx: 236, cy: 158, z: 1.35 }],
  ['指了指坡下面', 'slope', 7, { cx: 150, cy: 150, z: 1.4 }],
  ['火堆一个连着一个', 'slope', 7, { cx: 340, cy: 172, z: 1.5 }],
  ['大卫在暮色里冲了下去', 'rout', 8, { cx: 220, cy: 156, z: 1.05, go: 1 }],
  ['然后，他们开始找人', 'find', 5, { cx: 200, cy: 146, z: 0.95 }],
  ['一个孩子从帐篷后面跑出来', 'find', 7, { cx: 214, cy: 186, z: 1.9, run: 1 }],
  ['亚希暖在。亚比该也在', 'wives', 7, { cx: 200, cy: 158, z: 1.8 }],
  ['他们一个一个地数', 'count', 8, { cx: 236, cy: 176, z: 1.5, x: 300 }],
  ['现在他们赶着牛羊走在前面', 'herd', 8, { cx: 190, cy: 160, z: 1.05 }],
  ['那二百个人还在比梭溪边等着', 'back', 7, { cx: 190, cy: 150, z: 1.05, meet: 1 }],
  ['队伍里有些无赖不高兴了', 'back', 7, { cx: 360, cy: 160, z: 1.9, meet: 1, sour: 1 }],
  ['那二百个人没有回嘴', 'back', 6, { cx: 74, cy: 164, z: 1.8, low: 1 }],
  ['大卫站到中间', 'back', 7, { cx: 206, cy: 154, z: 1.35, mid: 1, sour: 0.4 }],
  ['布匹，羊，铜锅，饼', 'share', 8, { cx: 300, cy: 214, z: 1.7 }],
  ['从那天起，大卫把这定为以色列的规矩', 'meal', 7, { cx: 200, cy: 156, z: 1.05 }],
  ['墙还是黑的，可是屋子里', 'home', 7, { cx: 180, cy: 150, z: 1.05 }],
  ['他从自己那一份里拿出许多', 'home', 6, { cx: 246, cy: 186, z: 1.9 }],
  ['伯特利，雅提珥', 'hebron', 8, { cx: 210, cy: 162, z: 1.4, give: 1 }],
  ['大卫站在门口，看着最后一头', 'gate', 8, { cx: 220, cy: 146, z: 0.95 }],
  ['那边的仗，应该已经打完了', 'gate', 8, { cx: 128, cy: 152, z: 1.9, turn: 1 }],
]);

const sets = (K) => {
  const { g } = K, S = feathered(bibleStage(K, MORE), ['phil', 'phil2', 'phil3']), { poly, limb, box, oval, glow, put, lens, person, blaze, tree, cam, flat, sky, tent, rock, dust, sheep, camel, donkey } = S;
  S.g0 = (c) => { g.fillStyle = c; g.fillRect(-1600, -900, 3600, 2200); };
  const { br, ov, sword, spear, throng, shade } = extras(S);
  const at = (B, t) => B.at.startsWith(t);
  const pack = (x, y, k = 1, c = '#8a5f42') => put(x, y, k, () => { oval(0, 0, 11, 14, c); limb([[-9, -5], [9, -5]], 'rgba(50,30,20,.45)', 2); limb([[-10, 5], [10, 5]], 'rgba(50,30,20,.45)', 2); });
  const stone = (x, y, r = 5) => { oval(x, y, r * 1.15, r, '#8b8078'); oval(x - r * 0.25, y - r * 0.35, r * 0.6, r * 0.4, '#b3a89c'); };
  /** 一股烟：一条往上越来越宽、边上起伏的灰带子，到顶上淡掉 */
  const smoke = (x, y, now, h = 150, a = 0.3, w = 1, c = '60,52,58') => { for (const [q, o] of [[1, 0], [0.6, 2.4]]) { const L = [], R = []; for (let n = 0; n <= 14; n++) { const u = n / 14, mx = x + u * u * 60 * w + Math.sin(u * 5 - now * 0.5 + o) * 7 * u * w, r = (6 + u * 32) * w * q, b = 4 * w * (0.4 + u); L.push([mx - r - Math.sin(u * 17 - now * 0.9 + o) * b, y - u * h]); R.unshift([mx + r + Math.sin(u * 15 - now * 0.8 + o + 2) * b, y - u * h]); } const f = g.createLinearGradient(0, y, 0, y - h); f.addColorStop(0, `rgba(${c},${cl(a * 1.5)})`); f.addColorStop(0.55, `rgba(${c},${a})`); f.addColorStop(1, `rgba(${c},0)`); poly([...L, ...R], f); } };
  /** 烧过的石头房子：墙熏黑，屋顶塌了；lit 里面又点了灯 */
  const ruin = (x, y, k, lit = 0, o = 0) => put(x, y, k, () => { poly([[-34, 0], [-34, -48], [-22, -56], [-12, -46], [4, -53], [15, -44], [26, -51], [34, -42], [34, 0]], '#6a5a52'); poly([[12, 0], [12, -46], [26, -51], [34, -42], [34, 0]], '#54463f'); poly([[-34, -30], [-20, -44], [-4, -36], [10, -46], [34, -30], [34, -42], [26, -51], [15, -44], [4, -53], [-12, -46], [-22, -56], [-34, -48]], '#2f2628'); box(-12, -31, 20, 31, lit ? '#f6bf72' : '#1c1618', 1); box(18, -34, 9, 10, lit ? '#f6bf72' : '#1c1618'); if (lit) glow(-2, -16, 54, 0.5 * lit); limb([[-28, -50 - o], [16, -34]], '#1f191b', 4); limb([[-6, -58], [28, -40]], '#1f191b', 3.4); });
  const burnt = (v, now, { kind = 'storm', lit = 0, calm = 0 } = {}) => {
    sky(kind, v, now, { hills: calm ? ['#8a7a80', '#6f6268'] : ['#5c5a60', '#4a474e'], y: 194, sun: calm ? [330, 60, 14] : null });
    lens(v, 0.72, () => { for (let n = 0; n < 7; n++) ruin(-190 + n * 116, 206, 0.72, lit && n % 2 ? lit : 0, n % 3); });
    lens(v, 1, () => { flat(218, calm ? '#a58e72' : '#7c6c5e'); for (let n = 0; n < 34; n++) oval(-420 + n * 34 + RN[n] * 16, 228 + RN[n + 40] * 60, 5 + RN[n + 80] * 9, 2, 'rgba(40,32,34,.35)'); for (const [x, k, o] of [[-150, 1.2, 0], [-56, 1.05, 4], [372, 1.05, 2], [464, 1.2, 5], [560, 1.1, 0]]) ruin(x, 224, k, lit, o); });
  };
  const ember = (x, y, now, a = 1) => { glow(x, y, 30, 0.5 * a, '255,130,60'); limb([[x - 16, y + 2], [x + 14, y - 4]], '#2a2022', 5); limb([[x - 9, y - 5], [x + 17, y + 4]], '#2a2022', 4); oval(x, y, 3 + Math.sin(now * 5 + x), 1.8, '#ff9a4a'); };
  const MEN = ['d1', 'd2', 'd3', 'd4'];
  /** 以弗得：没有袖子的圣衣，金蓝紫红线，两肩两块宝石 */
  const ephod = (x, y, k, rot = 0) => put(x, y, k, () => { poly([[-13, -26], [-6, -26], [-4, -17], [4, -17], [6, -26], [13, -26], [15, 14], [-15, 14]], '#e8b84a'); for (const [u, c] of [[-10, '#3f5fa8'], [-5, '#7a3f8f'], [0, '#c2413c'], [5, '#7a3f8f'], [10, '#3f5fa8']]) limb([[u, -12], [u * 1.08, 12]], c, 2.6); box(-15.5, -3, 31, 6, '#f7e2a0', 1); limb([[-15, 0], [15, 0]], '#c2413c', 1.6); limb([[-15, 14], [15, 14]], '#f7e2a0', 2.4); oval(-9.6, -26, 3.4, 2.8, '#2f6b8a'); oval(9.6, -26, 3.4, 2.8, '#2f6b8a'); }, rot);
  const water = (now, x = 210) => { poly([[x - 30, 214], [x + 20, 214], [x + 66, 246], [x + 40, 380], [x - 90, 380], [x - 60, 250]], '#a8926a'); poly([[x - 22, 214], [x + 12, 214], [x + 54, 247], [x + 26, 380], [x - 74, 380], [x - 48, 250]], '#5f93a8'); for (let n = 0; n < 12; n++) { const u = ov(now * 0.12 + n / 12), y = 218 + u * 120, w = 6 + u * 14, cx = x + (n % 3 - 1) * (6 + u * 18) - u * 14; limb([[cx - w, y], [cx, y + 2], [cx + w, y]], `rgba(230,244,246,${0.65 * Math.sin(Math.PI * u)})`, 2); } };
  const wild = (now, v, c = '#d6b27a', c2 = '#c49f68', kind = 'noon', sun = [300, 40, 15]) => { sky(kind, v, now, { sun, hills: kind === 'dusk' ? ['#a0626a', '#7c4c5c'] : ['#cbb083', '#b99b6c'], y: 200 }); lens(v, 1, () => { flat(220, c); poly([[-1500, 262], [-300, 244], [100, 256], [600, 240], [1900, 262], [1900, 1200], [-1500, 1200]], c2); }); };
  const ringSet = ({ s, now, p, B }) => {
    const v = cam(p, now); burnt(v, now); lens(v, 1, () => { smoke(-60, 176, now, 150, 0.3, 1, '150,142,148'); smoke(400, 170, now, 160, 0.3, 1, '150,142,148'); });
    lens(v, 0.86, () => throng(-260, 660, 222, 2, 19, now, { k: 1.35, kind: 1 }));
    lens(v, 1, () => {
      S.above(200, 226, p.lit, now); const H = p.hold, two = B.set === 'ringB', D = p.drop;
      const M = [['d1', 60, 1], ['d4', 22, 1], ['d2', -18, 1], ['d3', 300, -1], ['d1', 340, -1], ['d2', 380, -1], ['d4', 420, -1]];
      M.forEach(([w, x, f], n) => {
        const y = 242 + (n % 2) * 9, first = n === 3, bend = first && at(B, '一个人弯') ? ramp(s, 0.4, 2.2) - ramp(s, 3.6, 5) : 0, got = two ? 1 : first ? (at(B, '一个人弯') ? (s > 2.4 ? 1 : 0) : p.pick > 0.9 ? 1 : 0) : H > 0.6 ? 1 : 0, up = two ? 0.2 : H * (n % 2 ? 0.7 : 1);
        const hand = bend > 0.02 ? [lerp(10, 28, bend), lerp(-44, -8, bend)] : D > 0.02 ? [lerp(12, 8, D), lerp(-58, -42, D)] : [lerp(9, 13, up), lerp(-44, -66, up)];
        person(w, x, y, { k: 0.98, face: f, lean: bend * 1.05, nod: D * 0.1, breath: br(now, n) * (1 + H), h1: hand, h2: [12, -46] });
        if (got) { const fall = D > 0.02 ? ramp(s, 0.5 + n * 0.28, 1.1 + n * 0.28) : 0; stone(x + f * (hand[0] + 2) * 0.98, lerp(y + (hand[1] - 3) * 0.98, y + 3, fall * fall), 5.4); }
      });
      if (!two) stone(328, 252, 5.4);
      if (p.eph > 0.02) { const x = lerp(330, 252, p.eph); if (at(B, '他叫来') && p.eph < 0.97) { person('abiathar', x, 250, { face: -1, step: now * 6, h1: [22, -58], h2: [18, -52] }); ephod(x - 24, 200, 0.95); } else { person('abiathar', 252, 250, { face: -1, nod: 0.18, h1: [24, -58], h2: [20, -52], breath: br(now, 9) }); ephod(226, 200, 0.95); } }
      const look = at(B, '他往左') ? (s > 1.6 && s < 3.6 ? -1 : 1) : 1, c = p.calm;
      person('david', 196, 252, { k: 1.03, face: look, nod: two ? (p.lit > 0.2 ? -0.2 * p.lit - 0.05 : 0.05) : lerp(0.16, -0.08, c), breath: br(now) * (1 + c * 1.6), h1: c > 0.02 && !two ? [lerp(8, 10, c), lerp(-42, -68, c)] : two && p.lit > 0.2 ? [18, -52] : null, h2: two && p.lit > 0.2 ? [14, -50] : null, rim: two ? 0 : 0.5 * c, rimC: '255,226,170' }); sword(196, 252, look, 1.03);
    });
  };
  const foundSet = ({ now, p, B }) => {
    const v = cam(p, now); wild(now, v); lens(v, 0.8, () => throng(-300, 60, 226, 2, 22, now, { k: 1.4, kind: 1 }));
    lens(v, 1, () => {
      rock(330, 236, 1.2, '#b89a72', '#9c7f5a'); const q = p.sit, still = at(B, '周围');
      [['d4', 40], ['d3', 84], ['d2', 318], ['d1', 356]].forEach(([w, x], n) => person(w, x, 240 + (n % 2) * 6, { k: 0.98, face: x < 200 ? 1 : -1, nod: 0.16, breath: still ? 0 : br(now, n), h1: [12, -48], h2: still ? [13, -47] : null }));
      // 埃及人：躺着 → 坐起来
      const X = 232, Y = 254; oval(X + 4, Y + 1, 34, 5, 'rgba(110,76,44,.3)'); if (q < 0.5) put(X + 46, Y - 6, 0.94, () => person('egypt', 0, 0, { h1: [7, -44] }), -Math.PI / 2 - 0.04); else person('egypt', X, Y, { k: 0.96, face: -1, sit: 1, seat: 9, lean: lerp(0.5, 0.08, p.up), nod: lerp(0.4, -0.1, p.up), breath: br(now, 3) * 1.6, h1: p.drink > 0.5 ? [23, -46] : p.up < 0.6 && !at(B, '又用') && !at(B, '周围') && !at(B, '他把') ? [21, -43] : [18, -22], h2: [16, -20] });
      if (q >= 0.5 && p.drink > 0.5) { put(X - 27, Y - 48, 1, () => { poly([[-11, -5], [11, -5], [6, 6], [-6, 6]], '#e6cfa0'); oval(0, -5, 11, 3, '#8fb6c4'); }, 0.35); }
      if (q >= 0.5 && B.set === 'found' && p.drink < 0.6 && p.up < 0.9) { oval(X - 22, Y - 45, 7, 5, '#8a4f3a'); oval(X - 22, Y - 46.6, 5, 2.4, '#a8684a'); }
      if (q >= 0.5) { poly([[180, 262], [214, 258], [220, 268], [184, 272]], '#e6d8ba'); oval(192, 263, 8, 4, '#d9a860'); for (let n = 0; n < 7; n++) oval(204 + (n % 4) * 3.4, 262 + Math.floor(n / 4) * 3, 2.2, 2, '#5a2f4a'); }
      person('d1', 276, 256, { k: 0.98, face: -1, sit: 1, seat: 16, lean: 0.24, nod: 0.12, h1: q > 0.3 ? [30, -44] : [30, -26], h2: [18, -30], breath: br(now, 5) });
      const w = p.vow; person('david', 150, 250, { k: 1.03, face: 1, nod: lerp(0.24, 0.05, w), lean: 0.05, breath: still ? 0 : br(now), h1: w > 0.02 ? [lerp(8, 22, w), lerp(-42, -112, w)] : at(B, '你是谁') || at(B, '大卫看') ? [26, -52] : null }); sword(150, 250, 1, 1.03);
    });
  };
  const campFires = (now, x0, x1, y) => { for (let n = 0; x0 + n * 64 < x1; n++) blaze(x0 + n * 64 + RN[n] * 20, y + (n % 3) * 12, 11, 14, now, 0.9); };
  const loot = (x, y, k = 1) => put(x, y, k, () => { for (const [u, v, w, h, c] of [[-46, -22, 40, 22, '#8a5f42'], [-10, -26, 44, 26, '#b98a4a'], [30, -20, 34, 20, '#7a6a86'], [-26, -44, 38, 20, '#a8683c'], [8, -46, 32, 20, '#5f7f8f'], [-8, -62, 28, 18, '#c9a25a']]) { box(u, v, w, h, c, 7); limb([[u + w * 0.35, v + 2], [u + w * 0.35, v + h - 2]], 'rgba(40,24,18,.4)', 2); } oval(52, -4, 8, 6, '#c98a4a'); S.jar(-56, 2, 0.7); });
  const herdSheep = (x, y, now, i, f = 1) => sheep(x, y - Math.abs(Math.sin(now * 5 + i)) * 1.5, 0.9, now, i % 4 === 3 ? '#8a6a52' : '#f2ead9', f);
  return {
    /** 第三天：洗革拉那边有烟 */
    road({ now, p }) {
      const v = cam(p, now), r = p.run; sky('day', v, now, { sun: [330, 44, 14], hills: ['#a8a484', '#94906a'], y: 196 });
      lens(v, 0.5, () => { smoke(20, 190, now, 190, 0.5, 1.2); smoke(-26, 192, now + 7, 170, 0.45); smoke(58, 192, now + 3, 160, 0.4); for (let n = 0; n < 6; n++) box(-30 + n * 17, 184 - (n % 2) * 5, 15, 16, n % 2 ? '#5a4c48' : '#463a3a'); });
      lens(v, 1, () => { flat(218, '#c6a878'); poly([[-1500, 236], [1900, 230], [1900, 278], [-1500, 286]], '#dcc296'); throng(330, 900, 226, 3, 18, now, { k: 1.25, kind: 1 });
        for (const [x, y, c] of [[150, 262, '#8a5f42'], [236, 256, '#6f6a58'], [288, 266, '#8a5f42']]) if (r > 0.2) put(x, y, 1, () => pack(0, -6, 0.95, c), 1.2);
        ['d1', 'abishai', 'david', 'd2', 'd4'].forEach((w, n) => { const x = 96 + n * 48 - r * 86, y = 246 + (n % 2) * 8; if (r < 0.15) pack(x + 12, y - 66, w === 'david' ? 0.001 : 0.9); person(w, x, y, { k: 1, face: -1, lean: 0.24 * r, step: r > 0.05 ? now * 9 + n : null, breath: br(now, n), h1: r > 0.05 ? [24, -58 + Math.sin(now * 9 + n) * 6] : n === 0 ? [36, -82] : [12, -46], h2: r > 0.05 ? [-16, -52] : null }); }); });
    },
    town({ now, p }) {
      const v = cam(p, now); burnt(v, now); lens(v, 1, () => {
        smoke(60, 190, now, 170, 0.34, 1, '150,142,148'); smoke(330, 186, now, 170, 0.34, 1, '150,142,148');
        // 塌下来的城门
        box(118, 138, 20, 88, '#5f524b'); box(258, 150, 20, 76, '#5f524b'); poly([[116, 138], [140, 138], [138, 146], [120, 144]], '#2f2628'); limb([[134, 146], [246, 214]], '#231b1d', 8); limb([[150, 224], [250, 178]], '#231b1d', 7); box(160, 214, 60, 9, '#2f2628', 2); ember(176, 236, now); ember(240, 242, now);
        [['d1', 60, -1], ['d3', 300, 1], ['d4', 346, 1]].forEach(([w, x, f], n) => { const t = Math.sin(now * 0.7 + n) > 0 ? f : -f; person(w, x + Math.sin(now * 0.35 + n) * 8, 246 + n * 5, { k: 0.98, face: t, step: now * 5 + n, h1: [15, -88], h2: [13, -84], nod: -0.1 }); }); person('david', 206, 258, { k: 1.03, face: -1, breath: br(now), nod: 0.05 }); sword(206, 258, -1, 1.03); });
    },
    /** 亚玛力人把城里的人赶走 */
    raid({ now, p }) {
      const v = cam(p, now); sky('fire', v, now, { hills: ['#7a3a38', '#5c2a30'], y: 194 });
      lens(v, 0.6, () => { for (let n = 0; n < 6; n++) { box(-20 + n * 26, 184 - (n % 2) * 7, 24, 26, '#3a1c20'); blaze(-8 + n * 26, 186 - (n % 2) * 7, 16, 24 + (n % 3) * 8, now, 0.85); } smoke(60, 160, now, 160, 0.5, 1.4); });
      lens(v, 1, () => { flat(222, '#6d3a30'); const m = ((now * 9) % 60); for (let n = 0; n < 9; n++) { const x = -60 + n * 46 + m * 0.5, w = ['woman', 'child', 'woman2', 'servant', 'woman', 'child', 'woman2', 'child', 'woman'][n]; person(w, x, 246 + (n % 2) * 7, { k: w === 'child' ? 0.64 : 0.95, face: 1, step: now * 4 + n, nod: 0.36, lean: 0.08, h1: w === 'child' ? [14, -66] : [12, -44] }); }
        for (const x of [70, 300]) { camel(x + m * 0.5, 276, 1.15, now, { go: 1, c: '#8a5f42', d: '#6c4730' }); person('amal', x - 2 + m * 0.5, 212, { k: 0.95, face: 1, sit: 1, seat: 10, h1: [26, -30] }); spear(x + 22 + m * 0.5, 210, 70, 0.2); } }); shade(0.12, '50,10,20');
    },
    sandal({ now, p }) {
      const v = cam(p, now); burnt(v, now); lens(v, 1, () => { ember(110, 236, now); oval(201, 248, 27, 5, 'rgba(30,22,24,.45)'); put(200, 244, 1, () => { g.beginPath(); g.moveTo(-23, 0); g.quadraticCurveTo(-24, -10, -8, -9); g.quadraticCurveTo(6, -6, 17, -9); g.quadraticCurveTo(27, -8, 24, 1); g.quadraticCurveTo(10, 6, -8, 4); g.quadraticCurveTo(-20, 5, -23, 0); g.fillStyle = '#8a5a34'; g.fill(); g.beginPath(); g.ellipse(1, -4, 18, 4.6, 0, 0, 6.284); g.fillStyle = '#b98352'; g.fill(); g.strokeStyle = '#6a3f24'; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.moveTo(5, 0); g.quadraticCurveTo(9, -14, 15, -7); g.stroke(); g.lineWidth = 3; g.beginPath(); g.moveTo(-10, 1); g.quadraticCurveTo(-13, -16, -19, -5); g.stroke(); limb([[9, -9], [-14, -10]], '#6a3f24', 3); }, -0.12); for (let n = 0; n < 8; n++) { const u = ov(now * 0.09 + n / 8); oval(110 + u * 210 + RN[n] * 20, 180 + RN[n + 5] * 60 + Math.sin(u * 9 + n) * 6, 2, 1.4, `rgba(30,24,28,${0.7 * Math.sin(Math.PI * u)})`); } });
    },
    weep({ now, p }) {
      const v = cam(p, now); burnt(v, now); lens(v, 0.86, () => throng(-260, 660, 222, 2, 19, now, { k: 1.35, kind: 1 })); lens(v, 1, () => { smoke(330, 186, now, 170, 0.3, 1, '150,142,148'); [['d1', 70, 1, 0], ['d2', 116, 1, 1], ['d4', 166, 1, 0], ['david', 222, 1, 0], ['d3', 272, -1, 1], ['d1', 318, -1, 0], ['d2', 364, -1, 0]].forEach(([w, x, f, sit], n) => { const sh = Math.sin(now * 5 + n * 2) * 0.03; person(w, x, 250 + (n % 2) * 7, { k: 1, face: f, sit, seat: 10, lean: (sit ? 0.36 : 0.18) + sh, nod: 0.38 + sh, h1: sit ? [15, -52] : [13, -86], h2: sit ? [12, -50] : n % 2 ? [11, -84] : null }); }); });
    },
    door({ now, p }) {
      const v = cam(p, now); burnt(v, now); lens(v, 1, () => { box(214, 86, 190, 142, '#6a5a52'); poly([[214, 86], [250, 74], [280, 90], [330, 78], [372, 92], [404, 82], [404, 112], [360, 122], [318, 108], [270, 126], [214, 108]], '#2f2628'); box(254, 134, 58, 94, '#4a3d38'); box(260, 140, 46, 88, '#120e12'); limb([[262, 142], [306, 196]], '#2a2022', 6); poly([[260, 228], [306, 228], [286, 252], [236, 252]], '#5f5248'); S.jar(338, 246, 0.8, '#7a4c36'); limb([[352, 240], [366, 247]], '#7a4c36', 5); person('david', 186, 250, { k: 1.06, face: 1, nod: 0.2, breath: br(now) * 1.5 }); sword(186, 250, 1, 1.06); ember(116, 244, now, 0.7); });
    },
    ring: ringSet, ringB: ringSet,
    brook({ now, p }) {
      const v = cam(p, now), q = p.go; sky('day', v, now, { sun: [310, 44, 14], hills: ['#b8a888', '#a09070'], y: 196 });
      lens(v, 1, () => { flat(214, '#c9ad7c'); water(now, 222); rock(150, 228, 0.7); rock(292, 226, 0.9); throng(-420, 20, 222, 3, 20, now, { k: 1.25, kind: 1 });
        if (q > 0.1) throng(lerp(200, 330, q), 860, 222, 3, 17, now, { k: 1.25, kind: 1, go: 10 });
        for (const [x, y, c] of [[-94, 252, '#8a5f42'], [-70, 258, '#6f6a58'], [-120, 260, '#b98a4a'], [-86, 270, '#7a5a3a']]) put(x, y, 1.2, () => pack(0, -8, 1, c), 0.3);
        [['d2', 0, 0.6, 1], ['d4', 46, 0.44, 1], ['d1', -48, 0.5, 1]].forEach(([w, x, l, f], n) => person(w, x, 256 + (n % 2) * 8, { k: 0.98, face: f, sit: 1, seat: 9, lean: l + Math.sin(now * 2 + n) * 0.03, nod: 0.3, h1: [21, -18], h2: [17, -16], breath: br(now * 1.8, n) * 2 }));
        [['abishai', -34], ['david', 10], ['d1', -72]].forEach(([w, o], n) => { const x = lerp(162, 372, q) + o, wade = Math.abs(x - 214) < 40; person(w, x, 246 + n * 4 + (wade ? 8 : 0), { k: 1.02, face: 1, step: q > 0.03 && q < 0.98 ? now * 5.4 + n : null, nod: 0.05, breath: br(now, n), h1: [15, -54], h2: w === 'david' && q < 0.1 ? [-18, -50] : null }); if (wade) poly([[x - 20, 236 + n * 4], [x + 20, 236 + n * 4], [x + 24, 258 + n * 4], [x - 26, 258 + n * 4]], '#5f93a8'); }); });
    },
    dunes({ now, p }) {
      const v = cam(p, now); wild(now, v); lens(v, 1, () => { for (let r = 0; r < 5; r++) { const q = []; for (let x = -900; x <= 1300; x += 30) q.push([x, 246 + r * 15 + Math.sin(x * 0.02 + r * 1.7) * 3]); limb(q, 'rgba(160,118,70,.4)', 2); } throng(-330, 90, 226, 3, 15, now, { k: 1.3, kind: 1 }); [['abishai', 128], ['david', 170]].forEach(([w, x], n) => person(w, x, 250, { k: 0.95, face: n ? (Math.sin(now * 0.8) > 0 ? 1 : -1) : 1, breath: br(now, n), h1: n ? [13, -98] : [35, -78] })); for (let n = 0; n < 12; n++) { const u = ov(now * 0.22 + n / 12), x = -200 + u * 800, y = 216 + (n % 5) * 13; limb([[x, y], [x + 40, y - 3], [x + 74, y]], `rgba(250,232,196,${0.7 * Math.sin(Math.PI * u)})`, 2.2); } }); dust(236, now, 0.2);
    },
    found: foundSet, foundB: foundSet,
    /** 三天前：主人骑着骆驼走了 */
    left({ now, p }) {
      const v = cam(p, now); wild(now, v, '#c99a68', '#b98a58', 'dusk', [320, 140, 18]); lens(v, 1, () => { const q = p.go; for (let n = 0; n < 4; n++) { const x = lerp(210, 268, q) + n * 66, y = 238 - n * 3; camel(x, y, 0.95, now, { go: 1, load: n % 2 }); person('amal', x - 2, y - 58, { k: 0.8, face: 1, sit: 1, seat: 10, h1: [24, -28], nod: 0.04 }); } dust(236, now, 0.16); oval(116, 262, 36, 5, 'rgba(90,50,40,.35)'); person('egypt', 112, 260, { k: 1, face: 1, sit: 1, seat: 9, lean: 0.34, nod: 0.16, breath: br(now) * 2, h1: [lerp(20, 36, q), lerp(-24, -52, q)], h2: [16, -18] }); });
    },
    lead({ now, p }) {
      const v = cam(p, now); wild(now, v, '#d2a670', '#c0935c', 'dusk', [70, 130, 17]); lens(v, 1, () => { for (let n = 0; n < 14; n++) rock(-300 + n * 70 - ((now * 24) % 70), 232 + (n % 2) * 40, 0.3, '#a9835a', '#8f6c48'); throng(-520, 40, 228, 3, 17, now, { k: 1.3, kind: 1 }); person('egypt', 292, 252, { k: 0.98, face: 1, step: now * 4.8, h1: [36, -74], nod: 0.04 }); person('david', 222, 254, { k: 1.03, face: 1, step: now * 4.8 + 1 }); sword(222, 254, 1, 1.03); ['abishai', 'd3', 'd2'].forEach((w, n) => { const x = 164 - n * 46, y = 250 + (n % 2) * 8; person(w, x, y, { k: 0.98, face: 1, step: now * 4.8 + n * 1.7, h1: [16, -56] }); spear(x + 16, y - 2, 98); }); });
    },
    /** 从坡上往下看亚玛力人的营 */
    slope({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [90, 160, 16], hills: ['#8a5668', '#6a4458'], y: 176 });
      lens(v, 0.9, () => { flat(190, '#6a4a50'); for (let n = 0; n < 9; n++) tent(230 + n * 66, 204 + (n % 2) * 5, 0.4, 0.5, '#4a3a44', '#352a34'); campFires(now, 236, 860, 214); for (let n = 0; n < 6; n++) camel(330 + n * 74, 208 + (n % 2) * 6, 0.36, now, { c: '#7a5442', d: '#5f4034' }); throng(236, 1000, 214, 3, 24, now, { k: 0.95, step: 7 }); loot(424, 238, 0.72); oval(330, 252, 60, 9, 'rgba(255,150,70,.18)'); blaze(330, 252, 16, 22, now); for (const [x, y, f, o] of [[282, 250, 1, 0], [306, 262, 1, 1], [352, 262, -1, 2], [378, 250, -1, 3]]) person('amal', x, y - Math.abs(Math.sin(now * 3.4 + o)) * 4, { k: 0.46, face: f, step: now * 3.4 + o, lean: Math.sin(now * 3.4 + o) * 0.16, h1: [20, -108], h2: [-18, -104] }); for (const [x, y, f] of [[250, 258, 1], [410, 262, -1]]) { person('amal', x, y, { k: 0.46, face: f, sit: 1, seat: 10, lean: 0.06, h1: [20, -50] }); oval(x + f * 10, y - 25, 3, 2.4, '#e8cf9a'); } });
      lens(v, 1, () => { poly([[-1500, 228], [40, 232], [190, 246], [250, 276], [290, 330], [-1500, 900]], '#4a3040'); person('egypt', 176, 252, { k: 1, face: 1, h1: [38, -64], breath: br(now, 2), lean: 0.06 }); person('david', 122, 250, { k: 1.04, face: 1, lean: 0.12, breath: br(now) }); sword(122, 250, 1, 1.04); person('abishai', 76, 246, { k: 0.98, face: 1, lean: 0.1, breath: br(now, 4), h1: [16, -56] }); spear(92, 244, 98); person('d3', 34, 248, { k: 0.98, face: 1, breath: br(now, 5) }); });
    },
    rout({ now, p }) {
      const v = cam(p, now), q = p.go; sky('dusk', v, now, { hills: ['#5a3a58', '#432c48'], y: 190 });
      lens(v, 0.8, () => { flat(204, '#4c3444'); for (let n = 0; n < 4; n++) tent(250 + n * 90, 214, 0.55, 0.3, '#4a3a44', '#352a34'); for (let n = 0; n < 6; n++) { const x = 262 + n * 54 + q * 40 + ((now * 6) % 30); camel(x, 226 + (n % 2) * 9, 0.74, now * 1.8, { go: 1, c: '#6d4c40', d: '#533830' }); person('amal', x, 181 + (n % 2) * 9, { k: 0.58, face: 1, sit: 1, seat: 10, lean: 0.3 }); } });
      lens(v, 1, () => { flat(232, '#3f2b3c'); campFires(now, 190, 460, 244); const X = lerp(-60, 150, q); throng(X - 420, X - 30, 232, 4, 14, now, { k: 1.4, kind: 1, lean: 2.4 }); [['abishai', -46], ['david', 0], ['d3', -92]].forEach(([w, o], n) => { const y = 262 + (n % 2) * 9, x = X + o; person(w, x, y, { k: 1.04, face: 1, lean: 0.26, step: now * 8.6 + n, h1: [22, -100], h2: [-15, -52] }); const a = x + 22 * 1.04, b = y - 104; limb([[a, b], [a + 17, b - 36]], '#dfe6e8', 3.8); limb([[a - 5, b - 5], [a + 7, b - 1]], '#e8cf9a', 3); }); }); shade(0.18, '30,10,40');
    },
    /** 一个孩子光着一只脚跑出来 */
    find({ now, p }) {
      const v = cam(p, now), r = p.run; sky('dusk', v, now, { sun: [80, 130, 17], hills: ['#a0626a', '#7c4c5c'], y: 196 });
      lens(v, 1, () => { flat(218, '#b08a68'); tent(-30, 226, 0.95, 0, '#4a4a5a', '#363644'); tent(420, 228, 1.15, 0, '#4a4a5a', '#363644'); loot(524, 246, 0.9); limb([[60, 270], [104, 264]], '#4a342c', 3.4);
        [['d3', 60, -1], ['d4', 104, 1], ['d2', 500, 1]].forEach(([w, x, f], n) => person(w, x, 238, { k: 0.95, face: f, step: r < 0.05 ? now * 4 + n : null, h1: [14, -88], breath: br(now, n) }));
        const k = r, X = lerp(120, 168, cl(k * 2.4)); put(140, 266, 1, () => { oval(0, 0, 20, 7, '#8a5a34'); oval(0, -1, 15, 5, '#b07a46'); }); if (k < 0.3) person('d1', X, 252, { k: 1.03, face: 1, step: k > 0.02 ? now * 7 : null, h1: [13, -90], breath: br(now) }); else person('d1', 168, 254, { k: 1.03, face: 1, sit: 1, seat: 16, lean: 0.12, h1: [38, -46], h2: [36, -58], breath: br(now) * 2 });
        const cx = lerp(372, 216, cl(k * 1.02)), run = k > 0.02 && k < 0.97; person('child', cx, 254, { k: 0.68, face: -1, lean: run ? 0.24 : 0.1, step: run ? now * 11 : null, h1: [27, -88], h2: [24, -80] }); });
    },
    wives({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [330, 140, 17], hills: ['#a0626a', '#7c4c5c'], y: 196 });
      lens(v, 1, () => { flat(218, '#b08a68'); tent(30, 228, 1.1, 0, '#4a4a5a', '#363644'); throng(300, 760, 222, 2, 26, now, { k: 1.4 }); person('ahinoam', 158, 250, { k: 0.97, face: 1, nod: 0.14, lean: 0.06, h1: [22, -72], breath: br(now, 1) * 1.6 }); person('abigail', 252, 250, { k: 0.97, face: -1, nod: 0.14, lean: 0.06, h1: [26, -70], breath: br(now, 2) * 1.6 }); person('david', 206, 254, { k: 1.03, face: Math.sin(now * 0.7) > 0 ? 1 : -1, nod: 0.18, h1: [22, -62], h2: [-24, -62], breath: br(now) * 1.6 }); });
    },
    count({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [60, 130, 17], hills: ['#a0626a', '#7c4c5c'], y: 196 });
      lens(v, 1, () => { flat(218, '#b08a68'); throng(-300, 800, 220, 2, 22, now, { k: 1.3 }); const L = [['woman', 130, 0.96], ['child', 166, 0.62], ['child', 194, 0.76], ['woman2', 230, 0.96], ['child', 266, 0.54], ['child', 292, 0.7], ['servant', 328, 0.9], ['woman', 368, 0.96], ['child', 402, 0.66]]; L.forEach(([w, x, k], n) => person(w, x, 250, { k, face: -1, breath: br(now, n), nod: -0.1 * (k < 0.8 ? 1 : 0), h1: [10, -44] })); const x = p.x, mv = x < 298; person('d4', x, 268, { k: 1, face: 1, step: mv ? now * 4 : null, nod: 0.14, h1: [30, -62 + Math.sin(now * 3) * 4], h2: [18, -44] }); });
    },
    herd({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [70, 44, 14], hills: ['#c0b088', '#a89870'], y: 196 });
      lens(v, 1, () => { flat(218, '#cdb07c'); poly([[-1500, 236], [1900, 230], [1900, 282], [-1500, 288]], '#dfc692'); for (let r = 0; r < 3; r++) for (let n = 0; n < 9; n++) herdSheep(-210 + n * 34 + r * 12 + RN[n + r * 9] * 10, 232 + r * 16, now, n + r, -1); for (let n = 0; n < 2; n++) donkey(150 + n * 62, 238 + n * 12, 0.95, now, { face: -1, go: 1, load: 1 }); [['d1', 112], ['d3', 262]].forEach(([w, x], n) => { person(w, x, 258, { k: 1, face: -1, step: now * 4.6 + n, h1: [22, -104], h2: [-15, -52] }); limb([[x - 22, 146], [x - 34, 112]], '#8a5a34', 3); }); person('david', 330, 252, { k: 1.03, face: -1, step: now * 4.6 }); person('abigail', 376, 250, { k: 0.97, face: -1, step: now * 4.6 + 2 }); person('ahinoam', 414, 254, { k: 0.97, face: -1, step: now * 4.6 + 1 }); throng(440, 1000, 232, 3, 20, now, { k: 1.3, kind: 0 }); }); dust(264, now, 0.16);
    },
    /** 回到比梭溪：等着的人在左边，回来的人在右边 */
    back({ now, p, B }) {
      const v = cam(p, now), M = p.meet, L = p.low, D = p.mid; sky('day', v, now, { sun: [80, 44, 14], hills: ['#b8a888', '#a09070'], y: 196 });
      lens(v, 1, () => { flat(214, '#c9ad7c'); poly([[-1500, 217], [1900, 215], [1900, 229], [-1500, 232]], '#5f93a8'); for (let n = 0; n < 24; n++) { const u = ov(now * 0.1 + n * 0.37); limb([[-220 + n * 38, 220 + (n % 3) * 3], [-206 + n * 38, 220 + (n % 3) * 3]], `rgba(230,244,246,${0.7 * Math.sin(Math.PI * u)})`, 1.6); } throng(-420, -190, 224, 3, 18, now, { k: 1.25, kind: 1 }); throng(430, 1000, 224, 3, 18, now, { k: 1.3 });
        [['d2', 24], ['d4', 68], ['d1', 112]].forEach(([w, x1], n) => { const x = lerp(x1 - 90, x1, M), wk = M > 0.02 && M < 0.97; person(w, x, 246 + (n % 2) * 8, { k: 0.99, face: 1, step: wk ? now * 5 + n : null, nod: 0.46 * L, breath: br(now, n), h1: L > 0.3 ? (n === 1 ? [22, -46] : [10, -43]) : [lerp(20, 24, M), -58] }); }); const cw = M > 0.02 && M < 0.97; person('child', lerp(250, 92, M), 262, { k: 0.64, face: -1, step: cw ? now * 9 : null, h1: [20, -74], nod: 0.3 * L }); person('woman2', lerp(300, 146, M), 244, { k: 0.95, face: -1, step: cw ? now * 5.5 : null, nod: 0.3 * L, h1: [22, -58] });
        const Q = p.sour; [['d3', 338], ['d4', 372], ['d2', 408]].forEach(([w, x], n) => person(w, x, 246 + (n % 2) * 8, { k: 0.99, face: -1, lean: 0.12 * Q, breath: br(now, n + 5) * (1 + Q), h1: n === 0 ? [lerp(10, 37, Q), lerp(-44, -76 + Math.sin(now * 3) * 3, Q)] : n === 1 ? [14, -62] : [lerp(10, 20, Q), lerp(-44, -92 + Math.sin(now * 3.6) * 4, Q)], h2: n === 1 ? [16, -58] : null })); put(446, 252, 1.1, () => pack(0, -10, 1.3));
        const f = D > 0.4 || Q > 0.3 ? 1 : -1; person('david', lerp(236, 222, D), 254, { k: 1.04, face: at(B, '那二百个人还') ? -1 : f, breath: br(now), h1: D > 0.02 ? [lerp(8, 34, D), lerp(-42, -84, D)] : at(B, '那二百个人还') ? [26, -64] : null, h2: D > 0.02 ? [lerp(-5, -36, D), lerp(-40, -62, D)] : null }); });
    },
    /** 一份一份摆在地上 */
    share({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [80, 44, 14], hills: ['#b8a888', '#a09070'], y: 176 });
      lens(v, 1, () => { flat(192, '#c9ad7c'); [['d2', 60], ['d3', 170], ['d4', 290], ['d1', 400], ['d2', 520]].forEach(([w, x], n) => person(w, x, 214, { k: 0.95, face: n % 2 ? -1 : 1, lean: n === 2 ? 0.7 : 0.1, nod: 0.3, h1: n === 2 ? [28, -14] : [12, -46], breath: br(now, n) })); for (let n = 0; n < 8; n++) { const x = -60 + n * 92, y = 250; poly([[x - 38, y - 6], [x + 34, y - 8], [x + 42, y + 14], [x - 44, y + 16]], '#e6d8ba'); box(x - 32, y - 16, 28, 9, '#b8433a', 3); box(x - 30, y - 24, 25, 9, '#4f7fa8', 3); put(x + 10, y + 2, 1, () => { oval(0, -9, 12, 9, '#c0703a'); oval(0, -15, 10, 3, '#7a3f22'); limb([[-10, -16], [0, -25], [10, -16]], '#8a4f2c', 2); }); for (const u of [-24, -12, 0]) oval(x + u, y + 8, 7, 3.8, '#d9a860'); sheep(x + 40, y + 9, 0.6, now + n, n % 3 === 2 ? '#8a6a52' : '#f2ead9', -1); } });
    },
    meal({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [330, 150, 17], hills: ['#a0626a', '#7c4c5c'], y: 192 });
      lens(v, 1, () => { flat(214, '#9a7a60'); water(now, 440); throng(-360, 380, 218, 2, 26, now, { k: 1.3 }); blaze(204, 262, 26, 30, now); [['d2', 60, 1], ['woman2', 98, 1], ['d1', 142, 1], ['d3', 268, -1], ['david', 312, -1], ['d4', 356, -1]].forEach(([w, x, f], n) => { person(w, x, 256 + (n % 2) * 8, { k: 1, face: f, sit: 1, seat: 10, lean: 0.08, breath: br(now, n), h1: [22, -40 + Math.sin(now * 1.4 + n) * 4], h2: [16, -22] }); oval(x + f * 24, 214 + (n % 2) * 8 + Math.sin(now * 1.4 + n) * 4, 6, 4, '#e0b060'); }); person('child', 118, 270, { k: 0.6, face: 1, sit: 1, seat: 9 }); });
    },
    home({ now, p }) {
      const v = cam(p, now); burnt(v, now, { kind: 'dusk', lit: 1, calm: 0 }); lens(v, 1, () => { person('woman', 28, 244, { k: 0.95, face: 1, lean: 0.5, h1: [30, -30] }); S.jar(62, 246, 0.8); const u = Math.sin(now * 0.8); person('child', 116 + u * 26, 264, { k: 0.62, face: Math.cos(now * 0.8) > 0 ? 1 : -1, step: now * 8 }); person('child', 90 + u * 26, 258, { k: 0.7, face: Math.cos(now * 0.8) > 0 ? 1 : -1, step: now * 8 + 1 }); loot(286, 262, 0.95); person('david', 210, 256, { k: 1.04, face: 1, lean: 0.22, nod: 0.1, h1: [34, -44], breath: br(now) }); box(238, 204, 26, 9, '#4f7fa8', 3); box(240, 197, 22, 8, '#b8433a', 3); donkey(384, 256, 1.05, now, { face: -1, load: 1 }); person('d1', 336, 252, { k: 0.98, face: 1, h1: [32, -44], h2: [28, -40], breath: br(now, 3) }); });
    },
    /** 希伯仑的城门口，长老收到一袋东西 */
    hebron({ now, p }) {
      const v = cam(p, now), q = p.give; sky('noon', v, now, { sun: [300, 40, 15], hills: ['#a9b08c', '#8f9a70'], y: 194 });
      lens(v, 1, () => { flat(218, '#cfae7c'); box(-900, 96, 1010, 126, '#d8bd92'); box(110, 96, 18, 126, '#b99b70'); for (let x = -480; x < 110; x += 34) box(x, 82, 20, 16, '#d8bd92'); box(24, 132, 60, 92, '#b99b70', 4); box(32, 140, 44, 84, '#5a4436', 2); tree(420, 222, 1); S.house(520, 224, 1.2); donkey(332, 250, 1.1, now, { face: -1, load: 1 }); person('d3', 268, 252, { k: 0.99, face: -1, breath: br(now, 2), h1: [32, -56], h2: [28, -50] }); person('elder', 172, 250, { k: 0.98, face: 1, breath: br(now), nod: 0.12, h1: [lerp(12, 28, q), lerp(-44, -56, q)], h2: [lerp(8, 24, q), lerp(-42, -50, q)] }); put(lerp(232, 206, q), 192, 1.15, () => pack(0, 0, 1, '#b98a4a')); person('man2', 116, 248, { k: 0.96, face: 1, breath: br(now, 4) }); person('woman', 76, 252, { k: 0.95, face: 1, breath: br(now, 5) }); });
    },
    /** 洗革拉的城门口，大卫望着北边 */
    gate({ now, p, B }) {
      const v = cam(p, now), t = at(B, '那边的仗'); sky('dusk', v, now, { sun: [60, 150, 17], hills: ['#a0626a', '#7c4c5c'], y: 192 });
      lens(v, 0.8, () => { const k = (now * 5) % 400; for (let n = 0; n < 5; n++) { const x = 236 + n * 52 + Math.min(k, 160) * 0.4; donkey(x, 216 - n * 1.5, 0.55 - n * 0.05, now, { go: 1, load: 1 }); if (n % 2 === 0) person('d3', x - 20, 217 - n * 1.5, { k: 0.5 - n * 0.045, step: now * 5 + n }); } });
      lens(v, 1, () => { flat(222, '#a07a60'); poly([[60, 222], [130, 222], [900, 228], [900, 262], [180, 290], [10, 290]], '#bd9270'); box(-900, 104, 920, 122, '#6a5a52'); poly([[-900, 104], [-60, 96], [-20, 108], [20, 98], [20, 118], [-40, 130], [-900, 126]], '#2f2628'); box(20, 104, 16, 122, '#54463f'); box(-66, 140, 54, 86, '#1c1618'); glow(-40, 190, 60, 0.4); person('woman2', -26, 246, { k: 0.95, face: 1, breath: br(now, 2) }); person('child', 8, 252, { k: 0.64, face: 1, breath: br(now, 3) }); person('david', 122, 254, { k: 1.06, face: 1, nod: t ? -0.16 : 0.02, breath: br(now), h1: t ? null : [13, -98] }); sword(122, 254, 1, 1.06); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
