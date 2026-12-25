// 《列王纪》上下「讲成故事」共用的布景：所罗门的王宫大殿、圣殿外观、撒马利亚亚哈的宫、王宫外墙与葡萄园、以色列的山坡、村街、村屋里面、干河床。
// 用法：import { KINGS_FOLK, COURT, TEMPLE, IVORY, WALL, VILLAGE, COTTAGE, WADI, kingsStage } from './kings-stage.js'；
//   const S = bibleStage(K, { ...KINGS_FOLK, 自己的配角 }), G = kingsStage(S);
//   const v = S.cam(p, now); G.court(v, now, { time }); S.lens(v, 1, () => { G.enthroned('solomon'); S.person('sheba', 120, COURT.floor, …) });
// 每个布景都画满整个背景（自己盖满，不用另画天），人由你在 S.lens(v, 1, …) 里画，脚底 y = 236–244。time：'day' | 'dawn' | 'dusk' | 'night'。
//   court(v, now, { time, lamps, throne, shields })   所罗门的大殿（shields：'gold' | 'bronze' 14 章以后换成铜的 | 'none' 只剩钩子）：香柏木柱林、金盾牌、六层台阶、狮子、象牙宝座（10 章以后；大卫的旧宫用 david-stage 的 hall）
//   temple(v, now, { time, doors, smoke, light, burn, pillars, sea })   圣殿正面。doors 门开 0–1；smoke 坛上的烟；light 殿里的光；burn 着火 0–1；pillars / sea 0 = 铜柱、铜海被拿走了
//   ivory(v, now, { time, lamps, seat })              撒马利亚的宫（亚哈、耶洗别、后来北国的王）。seat：'throne' | 'bed' | 'none'
//   wall(v, now, { time, vines, lit })                王宫外墙和旁边的葡萄园。vines 1 结满 → 0 空地；lit 楼上的窗亮
//   hills(v, now, { time, dry, village, storm })      山坡梯田。dry 0 青 → 1 旱得裂开；village 0 = 不画远处的村子；storm 1 = 乌云
//   street(v, now, { time, lit, upper, dry })         村街，近处一间大屋。upper 1 = 屋顶上有一间小楼
//   cottage(v, now, { time, lamp, fire, bed, door })  村屋里面。bed 1 = 右边有床（再加 table 1 = 书念妇人给以利沙预备的那间）
//   tentyard(v, now, { time, fire })                大卫为约柜搭的帐幕和前面的坛（1–2 章，圣殿盖好以前）
//   wadi(v, now, { time, water })                     干河床。water 1 有溪水 → 0 干了
// 想省事可以用这里的「演员表」：storyboard(BASE, rows) 排镜头，G.players(p, s, now, { after, only, skip }) 画人，同一个人在相邻两刻之间会自己走过去、换姿势。写法见 storyboard 上面的注释；不用也行。
// 站的地方看下面几个常量。零件：lion、throneRoom 的 enthroned、raven、calf、chariot、scroll、crown，加上 david-stage 的 tone、column、lampstand、table、cup、stool、block、town（从 G 里拿）。
import { cl, ease, lerp } from './kit.js';
import { FOLK } from './bible-stage.js';
import { RN } from './people.js';
import { davidStage } from './david-stage.js';

/** 大殿：王 x = seat、脚踩 y = dais，朝左坐（sit 1, seat sitH）；台阶从 x = 196 上到 274；来的人从左边走来，在 x 30–180 说话 */
export const COURT = { floor: 240, dais: 192, seat: 322, sitH: 32, step0: 196 };
/** 圣殿：殿门正中 x = door、门槛 y = sill（人站门口用 k 0.6）；坛的顶 altar；铜海正中 sea。前面院子的人站 y = 240 */
export const TEMPLE = { floor: 240, door: 210, sill: 206, altar: [66, 168], sea: [352, 180] };
/** 撒马利亚的宫：王 x = seat、脚踩 y = dais，朝左；床从 x = 226 到 386，床沿坐处 seat bedH，枕头在右；窗正中 window */
export const IVORY = { floor: 240, dais: 222, seat: 318, sitH: 30, bed: 262, bedH: 34, pillow: 358, window: [112, 100] };
/** 王宫外墙：楼上的窗正中 window，墙从 x = edge 往右；葡萄园在 x < 236 */
export const WALL = { floor: 240, window: [334, 66], edge: 262 };
/** 村街：大屋的门正中 door，门槛 y = 234；屋顶 roof；小楼的门 upper；外面的梯子从 x = 246 上去 */
export const VILLAGE = { floor: 240, door: 316, roof: 112, upper: [338, 76] };
/** 村屋里面：门在左 door，灶 oven，面坛和油瓶 jars，床从 x = 236 到 376（床沿坐处 seat bedH，枕头在右） */
export const COTTAGE = { floor: 240, door: 34, oven: 122, jars: [186, 208], bed: 268, bedH: 30, pillow: 354 };
/** 干河床：左右岸的石头 bank（坐处 seat 24），水在 x 130–290 */
export const WADI = { floor: 240, bank: [84, 332], water: 250 };

/** 帐幕前的坛：正中 x，顶 top；四个角 horns（人站在 x = 104 或 236，手伸到角上） */
export const TENT = { floor: 240, altar: 170, top: 182, horns: [140, 200], door: 330 };

const Q = (base, more) => ({ ...FOLK[base], ...more });
/** 反复出现的配角。主角（solomon、sheba、rehoboam、jeroboam、elijah、elisha、ahab、jezebel、naboth、widow、naaman、gehazi、shunammite、jehu、hezekiah、isaiah、josiah）在 FOLK 里 */
export const KINGS_FOLK = {
  solomonprince: Q('solomon', { crown: 0 }), // 还没戴冠的时候
  solomonold: Q('solomon', { hair: '#e9e4da', beard: 1 }),
  adonijah: Q('man', { skin: '#b57c55', hair: '#2a1512', beard: '#2a1512', cloth: '#2f7f86', top: '#2f7f86', shade: '#226067', sash: '#f4cf7d', edge: '#f4cf7d' }),
  abiathar: Q('eli', { hair: '#b8aea0', beard: '#b8aea0', wrap: '#e2d6bb', band: '#8c5a34', sash: '#8c5a34', cloth: '#cbbd9c', top: '#cbbd9c', shade: '#a89a7a' }),
  zadok: Q('eli', { hair: '#5a4a40', beard: '#5a4a40', wrap: '#f1ead8', band: '#3f6f9f', sash: '#3f6f9f' }), // 和 david-stage 的撒督同一个长相
  benaiah: Q('joab', { hair: '#4a3024', beard: '#4a3024', cloth: '#3f5f6f', top: '#3f5f6f', shade: '#2f4855', sash: '#e0b060', turban: '#a8843f' }),
  joabold: Q('joab', { hair: '#cfc6b8', beard: '#cfc6b8' }),
  bathshebaold: Q('bathsheba', { hair: '#8a7a74' }),
  abishag: Q('woman', { skin: '#b57c55', cloth: '#6fa08c', top: '#6fa08c', shade: '#54806e', sash: '#f0d9a0', wrap: '#cfe2d4', band: '#54806e' }),
  courtier: Q('man', { cloth: '#5f7f9a', top: '#5f7f9a', shade: '#486279', sash: '#e0c07a', edge: '#f4cf7d' }),
  courtier2: Q('elder', { cloth: '#8a5f6f', top: '#8a5f6f', shade: '#6a4654', sash: '#e0c07a', wrap: '#e9dcc4', band: '#6a4654' }),
  kguard: Q('soldier', { cloth: '#4f6a86', top: '#4f6a86', shade: '#3a5068', sash: '#c9a26a', turban: '#a8843f', beard: '#1d1518' }),
  northguard: Q('soldier', { cloth: '#6f3a5a', top: '#6f3a5a', shade: '#532a43', sash: '#d9b060', turban: '#b08a44', beard: '#1d1518' }), // 撒马利亚的兵
  obadiah: Q('man', { hair: '#5a4a40', beard: '#5a4a40', cloth: '#6f8f7a', top: '#6f8f7a', shade: '#54705e', sash: '#d9b060', wrap: '#e6dec6', band: '#54705e' }),
  jehoshaphat: Q('hezekiah', { hair: '#6a5a4c', beard: '#6a5a4c', cloth: '#3f6f9f', top: '#3f6f9f', shade: '#2f557c' }),
  benhadad: Q('man', { hair: '#17131a', beard: '#17131a', cloth: '#b06a2c', top: '#b06a2c', shade: '#8a4f1e', sash: '#3f8f8a', turban: '#e9dcc0', crown: 1, edge: '#f4cf7d' }),
  prophet: Q('man', { cloth: '#a89272', top: '#a89272', shade: '#86725a', sash: '#5a4030', beard: '#3a2a22' }), // 先知的门徒、神人
};

/**
 * 排镜头。BASE = { 布景名: { cx, cy, z, 别的数字参数 } }；rows = [正文里的几个字, 布景名, 演几秒, { cx, cy, z, 数字参数, cast: { 名字: {…} } }, 重新开始?]
 * 同一布景连着的几刻是一段：没提到的数字和演员沿用上一刻；隔了别的布景再回来是新的一段，不会把走过的路再走一遍。第五格写 true（或起始参数）= 同一布景也另起一段。
 * cast 里每个人：{ w 谁（不写就是名字本身）, x, y, f 朝向, k 大小, from 从哪里走来, t 走几秒, d 晚几秒开始, go 一直迈步, bow 0–1 脸伏在地, sit, seat, lean, nod, h1, h2, legs, … }；写 null = 不在了。相邻两刻 x 不同就自己走过去。
 * 用：const { BEATS, START, paint } = storyboard(BASE, ROWS)；sets 里 return paint({ 布景名: ({ s, now, p, B }) => {…} })；人用 G.players(B.p, s, now)。
 */
export function storyboard(BASE, rows) {
  const START = {}; let set, name, p, cast, n = 0;
  const BEATS = rows.map(([at, base, dur, q = {}, fresh]) => {
    const { cast: c, ...num } = q; let was = null;
    if (base !== set || fresh) { set = base; name = `${base}~${n++}`; cast = {}; p = { cx: 200, cy: 140, z: 1, ...BASE[base], ...num }; START[name] = { ...p, z: p.z * 0.86, cx: p.cx + (n % 2 ? 14 : -14), ...(fresh === true ? {} : fresh) }; } else was = cast;
    const next = {}; for (const id of new Set([...Object.keys(cast), ...Object.keys(c ?? {})])) { if (c && c[id] === null) continue; const { from, fromY, t, d, ...keep } = cast[id] ?? {}; next[id] = { ...keep, ...c?.[id] }; }
    cast = next; p = { ...p, ...num }; return { at, set: name, dur, p: { ...p, cast, was } };
  });
  return { BEATS, START, paint: (all) => Object.fromEntries(Object.keys(START).map((k) => [k, all[k.split('~')[0]]])) };
}

const HILLS = { day: ['#a9b596', '#8c9f78'], dawn: ['#a8909a', '#8c7f7c'], dusk: ['#7f4d68', '#64405f'], night: ['#28305a', '#20274b'] };
const SUN = { day: [330, 44, 15], dawn: [330, 128, 17], dusk: [80, 128, 19], night: [320, 30, 10] };
const VOID = { day: '#f3e6bc', dawn: '#f6cfa0', dusk: '#e08a5a', night: '#1c2654' };

/** 殿里面（第 6、8 章用；kingsStage 会带上）：nave 外殿的侧面，门在左、内殿在右；debir 内殿正面，两个基路伯，人用 k 0.5 左右。基路伯只画翅膀和羽毛，不画脸 */
function inner(S) {
  const { poly, limb, box, oval, glow, put, lens, fade } = S, GOLD = '#e9ab45', GOLD2 = '#c4842c', LITE = '#fbe0a0';
  const leafy = (x, y, k, c) => put(x, y, k, () => { limb([[0, 0], [0, -34]], c, 3.4); for (const e of [-1, 1]) for (const [u, w] of [[15, -26], [17, -38], [9, -48]]) limb([[0, -34], [e * u * 0.6, w - 6], [e * u, w + 4]], c, 2.8); limb([[-8, 0], [8, 0]], c, 3); });
  const bloom = (x, y, k, c) => put(x, y, k, () => { for (let n = 0; n < 6; n++) { const a = n * 1.047; oval(Math.cos(a) * 7, Math.sin(a) * 7, 4.6, 3, c, a); } });
  const pinion = (x, y, k, c) => put(x, y, k, () => { for (const e of [-1, 1]) for (let n = 0; n < 4; n++) limb([[e * 2, -4], [e * (10 + n * 2), -20 + n * 6], [e * (17 - n), -14 + n * 9]], c, 2.6); limb([[0, -22], [0, 12]], c, 5); });
  /** cedar 木板铺了多少（从左到右），gold 贴金多少，chain 内殿前的金链子，lamp 灯，dim 天黑 */
  function nave(v, now, { cedar = 1, gold = 1, chain = 1, lamp = 1, door = 1, dim = 0, floor = gold } = {}) {
    lens(v, 1, () => {
      box(-1600, -900, 3600, 1140, '#cdb68c'); for (let r = 0; r < 9; r++) for (let n = -16; n < 34; n++) box(n * 46 + (r % 2) * 22 + 2, 4 + r * 26, 42, 22, (n + r) % 3 ? '#dcc7a0' : '#d2bb92', 2);
      const X = -700 + 1800 * cedar, bar = (x0, x1, f) => { if (x1 > x0) f(x0, x1); };
      bar(-700, X, (a, b) => { box(-1600, 0, b + 1600, 238, '#8f5634'); for (let x = -700; x < b; x += 20) limb([[x, 0], [x, 238]], '#7a4629', 1.8); for (let n = -9; n < 17; n++) { const x = n * 62 + 30; if (x + 20 > b) break; bloom(x, 78, 1.1, '#b9774a'); oval(x + 31, 78, 5, 8, '#b9774a'); leafy(x, 196, 1.2, '#b9774a'); if (n % 2) pinion(x + 31, 156, 1, '#a8683f'); bloom(x + 31, 214, 0.9, '#b9774a'); } });
      const Y = -700 + 1800 * gold; bar(-700, Y, (a, b) => { box(-1600, 0, b + 1600, 238, GOLD2); for (let n = -28; n < 40; n++) { const x = n * 31; if (x + 29 > b) break; box(x + 1, 2, 29, 234, n % 2 ? '#dd9f3c' : GOLD); } for (let n = -9; n < 17; n++) { const x = n * 62 + 30; if (x + 20 > b) break; bloom(x, 78, 1.1, LITE); oval(x + 31, 78, 5, 8, '#f6cf82'); leafy(x, 196, 1.2, LITE); if (n % 2) pinion(x + 31, 156, 1, '#f6cf82'); bloom(x + 31, 214, 0.9, LITE); } for (const y of [58, 98, 224]) limb([[-1600, y], [b, y]], LITE, 2.4); if (b < 1000) limb([[b, 0], [b, 238]], LITE, 3); });
      for (let n = -5; n < 9; n++) { const x = n * 124 + 61; box(x - 11, 16, 22, 28, gold > 0.5 ? GOLD2 : '#a88c62', 1); box(x - 6, 20, 12, 22, dim > 0.5 ? '#2a2a52' : '#fff0c4'); if (dim < 0.5) poly([[x - 6, 42], [x + 6, 42], [x + 70, 238], [x + 26, 238]], 'rgba(255,240,190,.12)'); }
      box(-1600, -900, 3600, 908, cedar > 0.5 ? '#5a3324' : '#8fc0d4'); if (cedar > 0.5) for (let n = -14; n < 26; n++) box(n * 48, -900, 13, 912, '#6d3f27'); else for (let n = -14; n < 26; n++) box(n * 60, 0, 16, 9, '#7a5236');
      const f = floor > 0.5 ? ['#d99d3c', '#efbf60', '#b87a26'] : cedar > 0.5 ? ['#b07a4a', '#c08a58', '#8f5f38'] : ['#b8a47c', '#c4b088', '#9c8862']; box(-1600, 236, 3600, 1100, f[0]); for (let n = -30; n < 44; n++) limb([[n * 40, 238], [(n * 40 - 200) * 1.8 + 200, 360]], f[2], 1.3); for (const y of [254, 282]) limb([[-1600, y], [2000, y]], f[1], 2); limb([[-1600, 237], [2000, 237]], f[2], 3);
      // 右边：内殿的门
      if (cedar > 0.6) { const c = gold > 0.6; box(356, 0, 1300, 238, c ? '#c98a30' : '#7a4629'); box(350, 0, 10, 238, c ? LITE : '#a8683f'); box(392, 74, 86, 164, '#241a22'); for (const [a, b] of [[384, 8], [478, 8]]) box(a, 66, b, 172, c ? LITE : '#b98a58'); box(384, 62, 102, 9, c ? LITE : '#b98a58'); if (chain) for (let r = 0; r < 3; r++) for (let n = 0; n <= 14; n++) { const u = n / 14; oval(366 + u * 138, 40 + r * 14 + Math.sin(u * Math.PI) * 16, 4, 2.8, n % 2 ? LITE : GOLD); } }
      // 左边：殿门透进来的光
      if (door) { box(-150, 60, 84, 178, dim > 0.5 ? '#2a2a52' : '#fff0c8'); for (const x of [-158, -66]) box(x, 52, 9, 186, gold > 0.6 ? LITE : '#a8683f'); box(-158, 50, 101, 9, gold > 0.6 ? LITE : '#a8683f'); if (dim < 0.5) poly([[-150, 238], [-66, 238], [40, 300], [-120, 300]], 'rgba(255,244,205,.35)'); }
      if (lamp) for (const x of [-30, 94, 218, 336]) { const on = lamp; glow(x, 146, 84, 0.42 * on); limb([[x, 236], [x, 152]], '#fbe0a0', 4); limb([[x, 230], [x - 11, 238]], '#fbe0a0', 4); limb([[x, 230], [x + 11, 238]], '#fbe0a0', 4); poly([[x - 9, 152], [x + 9, 152], [x + 5, 160], [x - 5, 160]], '#fbe0a0'); poly([[x - 3, 151], [x + Math.sin(now * 7 + x) * 0.8, 138], [x + 3, 151]], '#fff3c0'); }
      if (dim) { S.box(-1600, -900, 3700, 2300, `rgba(18,14,40,${0.62 * dim})`); }
    });
  }
  /** 一个基路伯，脚在 (x, y)，高约 172；outer 靠墙那只翅膀往哪边（-1 左 / 1 右），两只翅膀各伸 85 */
  const cherub = (x, y) => put(x, y, 1, () => {
    const lit = '#f8d288', mid = '#e9ab45', low = '#b97a28';
    for (const e of [-1, 1]) { for (let n = 11; n >= 0; n--) { const u = n / 11, a = 9 + u * 74, top = -128 - Math.sin(u * 2.5) * 22, len = lerp(74, 26, u) - (n % 2) * 3; poly([[e * a, top], [e * (a + 7), top + 3], [e * (a + 8 - u * 6), top + len], [e * (a + 1), top + len + 5], [e * (a - 3), top + len - 2]], n % 2 ? mid : '#d99a35'); } const arc = []; for (let n = 0; n <= 10; n++) { const u = n / 10; arc.push([e * (6 + u * 79), -128 - Math.sin(u * 2.5) * 22]); } limb(arc, lit, 6); }
    poly([[-13, -128], [13, -128], [17, -70], [22, -4], [-22, -4], [-17, -70]], mid); for (let r = 0; r < 7; r++) for (let n = -2; n < 3; n++) { const w = 6 + r * 0.7, u = n * w + (r % 2) * w * 0.5; if (Math.abs(u) > 12 + r * 1.4) continue; poly([[u - w * 0.5, -120 + r * 16], [u + w * 0.5, -120 + r * 16], [u, -106 + r * 16]], r % 2 ? low : lit); }
    box(-26, -6, 52, 7, low, 2); limb([[0, -130], [0, -140]], mid, 9); oval(0, -148, 11, 13, mid); limb([[-10, -154], [0, -161], [10, -154]], lit, 3.6);
  });
  /** 内殿：20 肘见方。light 灯光有多亮；lx, ly 灯在哪；behind 画在基路伯前面、约柜以外的人 */
  function debir(v, now, { light = 1, lx = 200, ly = 200 } = {}) {
    lens(v, 1, () => {
      box(-1600, -900, 3600, 2000, '#4a2c1a'); box(30, 0, 340, 238, '#a8702a'); for (let n = 0; n < 11; n++) box(31 + n * 31, 0, 29, 238, n % 2 ? '#b0762c' : '#a86e28'); for (let n = 0; n < 5; n++) { bloom(76 + n * 62, 26, 1, '#d29a48'); leafy(76 + n * 62, 226, 1, '#c88f40'); }
      poly([[30, 0], [30, 238], [-60, 300], [-60, -60]], '#8a5a20'); poly([[370, 0], [370, 238], [460, 300], [460, -60]], '#8a5a20'); poly([[30, 238], [370, 238], [460, 300], [-60, 300]], '#c08a34'); poly([[30, 0], [370, 0], [460, -60], [-60, -60]], '#6d4420'); box(-1600, 300, 3600, 900, '#c08a34'); for (const x of [30, 370]) limb([[x, 0], [x, 238]], '#e6b45c', 2.4); limb([[30, 238], [370, 238]], '#e6b45c', 2.4);
      cherub(115, 238); cherub(285, 238);
      if (light < 1) { S.box(-1600, -900, 3700, 2300, `rgba(14,9,22,${0.86 * (1 - light)})`); }
      glow(lx, ly, 150, 0.6 * light);
    });
  }
  return { nave, debir, cherub, leafy, bloom, pinion };
}

export function kingsStage(S) {
  const { poly, limb, box, oval, glow, put, lens, person, blaze, sky, ridge, flat, fade, steed, rock, bush, jar } = S;
  const D = davidStage(S), { tone, column, casement, lampstand, block, merlons } = D;
  const GOLD = '#f0b451', CEDAR = '#8f5634', CEDAR2 = '#6d3f27', STONE = '#e6d6b4', STONE2 = '#c4ac84', IV = '#f3e9d0', BRONZE = '#b8743a', BRONZE2 = '#8a5228';
  const span = (v, d, step, f) => { const k = 1 + (v.z - 1) * d, c = 200 + (v.cx - 200) * d, h = 700 / Math.max(0.3, k) + step; for (let n = Math.floor((c - h) / step); n <= (c + h) / step; n++) f(n * step, n); };
  const odd = (n) => ((n % 2) + 2) % 2, ri = (n) => ((n % 500) + 500) % 500;
  const blend = (a, b, u) => { const h = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), p = h(a), q = h(b); return `#${p.map((x, i) => Math.round(lerp(x, q[i], cl(u))).toString(16).padStart(2, '0')).join('')}`; };
  const isDark = (time) => time === 'night' || time === 'dusk';
  const stones = (v, y0, y1, h, c) => { for (let y = y0, r = 0; y < y1 - 2; y += h, r++) span(v, 1, h * 2.3, (x, n) => { if (RN[ri(n * 7 + r * 31)] > 0.45) box(x + odd(r) * h * 1.1 + 2, y + 2, h * 2.3 - 4, Math.min(h, y1 - y) - 4, c, 3); }); };
  const floorOf = (v, y, c, line, t) => { box(-1600, y, 3600, 1100, t(c)); box(-1600, y, 3600, 3, t(line)); span(v, 1, 84, (x) => limb([[x, y + 3], [(x - 200) * 1.8 + 200, y + 130]], t(line), 1.2)); for (const q of [22, 58]) limb([[-1600, y + q], [2000, y + q]], t(line), 1.2); };

  // ── 零件 ──
  /** 狮子，头朝右；(x, y) 脚底。sit 1 蹲坐（宝座旁的金狮子）；step 走路的相位；c 身子 d 鬃毛 */
  const lion = (x, y, k = 1, { face = 1, sit = 0, step = null, now = 0, c = '#d29a4c', d = '#8f5226' } = {}) => put(x, y, k, () => {
    if (sit) { poly([[-20, 0], [-22, -14], [-10, -30], [6, -40], [15, -30], [13, 0]], c); oval(-11, -9, 12, 10, c); limb([[10, -26], [12, -1]], c, 6.5); limb([[11, -1], [18, -1]], c, 5); limb([[-12, -1], [2, -1]], c, 5); limb([[-20, -3], [-28, -5], [-29, -15]], c, 2.6); oval(-29, -17, 3, 4, d); oval(8, -44, 13, 14, d); oval(12, -44, 8, 8.6, c); oval(18, -41, 5.4, 4, c); oval(6, -53, 3, 3, c); oval(22, -42.4, 1.8, 1.5, d); return; }
    const w = step === null ? 0 : Math.sin(step) * 7; for (const [u, q, m] of [[-22, d, -w], [17, d, w], [-17, c, w], [22, c, -w]]) { limb([[u, -20], [u + m * 0.3, -10], [u + m, -1]], m === undefined ? c : q === d ? blend(c, '#5a3a22', 0.35) : q, 6.5); limb([[u + m, -1], [u + m + 5, -1]], q === d ? blend(c, '#5a3a22', 0.35) : q, 4.4); }
    oval(0, -26, 28, 11, c); limb([[-26, -28], [-38, -24], [-43, -34 + Math.sin(now * 1.6) * 3]], c, 3); oval(-43, -36 + Math.sin(now * 1.6) * 3, 3.4, 4.6, d); oval(26, -33, 15, 16, d); oval(31, -33, 9, 9.4, c); oval(38, -30, 6, 4.4, c); oval(43, -31.4, 2, 1.7, d); oval(24, -44, 3.4, 3.4, c);
  }, 0, face);
  /** 乌鸦，飞着；(x, y) 身体正中。food 嘴里叼着饼 */
  const raven = (x, y, k = 1, now = 0, { face = 1, food = 0, perch = 0 } = {}) => put(x, y, k, () => { const f = perch ? 0 : Math.sin(now * 9 + x * 0.1); if (perch) { limb([[-1, 6], [-1, 13]], '#1b1a24', 1.6); limb([[3, 6], [3, 13]], '#1b1a24', 1.6); } else poly([[-4, -2], [-10, -8 - f * 13], [-1, -14 - f * 15], [7, -2]], '#33323f'); oval(0, 0, 13, 6, '#201f2a', -0.12); poly([[-10, -1], [-24, 1], [-22, 6], [-8, 4]], '#201f2a'); oval(12, -5, 5.4, 5, '#201f2a'); poly([[16, -7], [24, -4], [16, -2.6]], '#4a4650'); if (perch) poly([[-9, -4], [6, -4], [-14, 5]], '#33323f'); else poly([[-7, -3], [-16, -8 - f * 18], [-4, -18 - f * 17], [6, -3]], '#2a2935'); if (food) { oval(24, -1, 6, 3.6, '#d9a05a'); oval(24, -2, 4, 1.6, '#f0c888'); } }, 0, face);
  /** 金牛犊，站在石座上；石座底 (x, y) */
  const calf = (x, y, k = 1, now = 0) => { glow(x, y - 60 * k, 90 * k, 0.4); put(x, y, k, () => { box(-40, -26, 80, 26, STONE2, 2); box(-46, -32, 92, 8, STONE, 2); for (const u of [-22, -14, 16, 24]) limb([[u, -54], [u, -33]], u === -14 || u === 24 ? '#e8a83c' : '#b97f28', 6); oval(0, -60, 30, 13, '#e8a83c'); limb([[-28, -64], [-36, -44]], '#b97f28', 3); poly([[18, -68], [32, -86], [44, -80], [34, -54]], '#e8a83c'); oval(41, -82, 11, 7.4, '#e8a83c', 0.4); limb([[34, -89], [32, -98]], '#fbe3a0', 3); limb([[40, -90], [44, -99]], '#fbe3a0', 3); limb([[-22, -67], [16, -67]], '#fbe3a0', 2.4); }); };
  /** 两匹马拉的车，往 face 走；(x, y) 车轮着地处。rider 在车斗里画人（原点是车板，朝右）；fire 1 = 火车火马 */
  const chariot = (x, y, k = 1, now = 0, { face = 1, go = 1, c = '#a8443a', d = '#e0b060', horse = '#8a5a3c', rider, fire = 0 } = {}) => put(x, y, k, () => {
    const b = go ? Math.sin(now * 11) * 1.2 : 0; if (fire) { glow(40, -50, 150, 0.7, '255,170,80'); horse = '#f59a3a'; c = '#e8602c'; d = '#ffe19a'; }
    const beast = (q, dx, dy, o) => put(82 + dx, dy, 1, () => { [-22, -16, 16, 22].forEach((u, i) => { const w = go ? Math.sin(now * 9 + i * 1.7 + o) * 12 : 0; limb([[u, -32], [u + w * 0.4, -17], [u + w, -2]], q, 5.4); }); oval(0, -40 + b, 31, 13, q); poly([[14, -48], [32, -74], [43, -70], [31, -33]], q); limb([[36, -72], [51, -61]], q, 10); poly([[32, -76], [35, -86], [40, -76]], q); limb([[14, -52], [32, -76]], fire ? '#ffe19a' : '#2a1c1a', 5); limb([[-29, -44], [-44, -38 + b], [-50, -22]], fire ? '#ffe19a' : '#2a1c1a', 5); });
    beast(fire ? '#e8602c' : blend(horse, '#2a1c1a', 0.35), 7, -5, 1.1); limb([[0, -26], [70, -38]], '#6b4530', 4); if (rider) put(-4, -20 + b, 1, rider); poly([[-26, -20 + b], [-24, -34 + b], [14, -54 + b], [22, -52 + b], [22, -18 + b]], c); limb([[-25, -34 + b], [14, -54 + b], [22, -52 + b]], d, 3); limb([[-26, -19 + b], [22, -18 + b]], d, 3);
    oval(-2, -15, 16, 16, '#4a2f24'); oval(-2, -15, 12.6, 12.6, fire ? '#f59a3a' : '#c9a878'); for (let n = 0; n < 6; n++) { const a = (go ? now * 8 : 0) + n * Math.PI / 3; limb([[-2, -15], [-2 + Math.cos(a) * 13, -15 + Math.sin(a) * 13]], '#4a2f24', 2.4); } oval(-2, -15, 3.4, 3.4, d); beast(horse, 0, 0, 0); limb([[16, -58 + b], [112, -62 + b]], '#e8cf9a', 1.4);
    if (fire) for (const u of [-24, 12, 62, 96]) blaze(u, -34, 22, 40, now + u, 0.8);
  }, 0, face);
  /** 书卷，正中 (x, y)；open 摊开多少 0–1；字只画成看不清的短线 */
  const scroll = (x, y, k = 1, open = 1, rot = 0) => put(x, y, k, () => { const w = lerp(3, 26, cl(open)); box(-w, -11, w * 2, 22, '#efe0bb'); if (open > 0.2) for (let r = 0; r < 4; r++) limb([[-w + 5, -7 + r * 4.8], [w - 5 - (r % 3) * 5, -7 + r * 4.8]], 'rgba(100,70,50,.5)', 1.3); for (const e of [-1, 1]) { box(e * w - 3.4, -13, 6.8, 26, '#d9c295', 3); limb([[e * w, -16], [e * w, -13]], '#7a4a2c', 3); limb([[e * w, 13], [e * w, 16]], '#7a4a2c', 3); } }, rot);
  /** 放着的王冠，底边中点 (x, y) */
  const crown = (x, y, k = 1, rot = 0) => { glow(x, y - 7 * k, 30 * k, 0.35); put(x, y, k, () => { poly([[-13, 0], [-15, -13], [-8, -7], [0, -17], [8, -7], [15, -13], [13, 0]], GOLD); limb([[-13, -1], [13, -1]], '#fbe3a0', 3); oval(0, -5, 2, 2, '#c2413c'); }, rot); };

  /** 脸伏在地上下拜。b 0 站着 → 1 伏在地上 */
  const bowing = (who, x, y, b = 1, o = {}) => { const q = cl(b); if (q < 0.04) return person(who, x, y, o); person(who, x, y, { ...o, sit: q, seat: lerp(24, 15, q), legs: q > 0.5 ? 'cross' : 'front', lean: 1.42 * q, nod: 0.42 * q, step: null, h1: [lerp(8, 47, q), lerp(-40, -3, q)], h2: [lerp(4, 43, q), lerp(-40, -3, q)] }); };
  /** 画演员表（见 storyboard）。p 传 B.p。after(id, 手x, 手y, 朝向, 大小, 这个人) 在每个人画完以后画手里的东西；only / skip 分两层画 */
  const players = ({ cast = {}, was }, s, now, { after, only, skip } = {}) => Object.entries(cast).forEach(([id, c], i) => {
    if ((only && !only.includes(id)) || skip?.includes(id)) return;
    const { w = id, x, y = 240, f = 1, k = 1, from, fromY, t, d = 0, go, bow, sit, seat, lean, nod, h1, h2, a, ...rest } = c, q = was?.[id], x0 = from ?? q?.x ?? x, y0 = fromY ?? q?.y ?? y, far = Math.hypot(x - x0, y - y0), T = t ?? cl(far / 42, 0.9, 5), u = cl((s - d) / T), e = ease(u), pose = ease(cl((s - (far > 30 ? d + T * 0.8 : d)) / 0.9)), moving = go || (far > 12 && u > 0 && u < 1);
    const num = (key, def) => lerp((q ?? c)[key] ?? def, c[key] ?? def, pose), S0 = num('sit', 0), B0 = num('bow', 0), E0 = num('seat', 14), rest0 = (o) => (S0 > 0.5 ? (o ? [12, -E0 - 8] : [17, -E0 - 11]) : o ? [-5, -39.5] : [6, -39.5]);
    const hand = (key, o) => { const A = (q ?? c)[key], Z = c[key]; if (!A && !Z) return undefined; const m = A ?? rest0(o), n = Z ?? rest0(o); return [lerp(m[0], n[0], pose), lerp(m[1], n[1], pose)]; };
    const X = lerp(x0, x, e), Y = lerp(y0, y, e), F = moving && !go && Math.abs(x - x0) > 12 ? Math.sign(x - x0) : f, H1 = moving && !go && !c.carry ? undefined : hand('h1', 0), H2 = moving && !go && !c.carry ? undefined : hand('h2', 1), o = { ...rest, k, face: F, sit: S0, seat: E0, lean: num('lean', 0), nod: num('nod', 0), h1: H1, h2: H2, a: a ?? 1, step: moving ? now * (c.pace ?? 7) + i : null, breath: Math.sin(now * 1.3 + i) * 0.5 };
    if (B0 > 0.04) bowing(w, X, Y, B0, o); else person(w, X, Y, o);
    if (after) { const h = H1 ?? rest0(0); after(id, X + F * k * h[0], Y + k * h[1], F, k, c, X, Y); }
  });
  /** 以利亚披着他那件外衣（17–19、21、22 章同一件）。用法同 person，不用写名字；who 可以换成同一个人的别的扮相；cloak 0 = 没披；wind 下摆往后飘多少。站、走、弯腰、坐都行 */
  const elijah = (x, y, { who = 'elijah', cloak = 1, wind = 0, ...o } = {}) => {
    const { k = 1, face = 1, step = null, sit = 0, seat = 14, lean = 0 } = o; if (!cloak) return person(who, x, y, o);
    const C = '#54402e', C2 = '#3d2d20', c = Math.cos(lean), s = Math.sin(lean), hx = lerp(0, -4, sit), hy = lerp(-47, -seat, sit), sx = hx + s * 35, sy = hy - c * 35, at = (u, w) => [sx + u * c - w * s, sy + u * s + w * c]; // at(横, 沿着背往下)
    const sway = (step === null ? 0 : 5 + Math.sin(step) * 3) + wind, low = sit > 0.4 || lean > 0.6, hem = low ? [[hx - 27, -1], [hx - 2, -1]] : [[sx * 0.25 - 20 - sway, -18], [sx * 0.25 - 6 - sway * 0.6, -14]];
    put(x, y, k, () => { poly([at(8, -6), at(-11, -6), at(-17, 16), ...hem, at(4, 42 * (low ? 0.8 : 1))], C); poly([at(-11, -6), at(-17, 16), hem[0], [hem[0][0] + 6, hem[0][1] + 2], at(-10, 18)], C2); }, 0, face);
    person(who, x, y, o); put(x, y, k, () => limb([at(-11, -2), at(0, 4), at(11, -1)], C, 6), 0, face);
  };
  /** 躺着的人，脚在 (x, y)、头在右边（face -1 头在左边），脸朝上；身体中线在 y */
  const lying = (who, x, y, o = {}) => { const { face = 1, k = 1, ...q } = o; put(x, y, k, () => person(who, 0, 0, { ...q, face: -1 }), Math.PI / 2 * face, face); };
  /** 骑着驴 / 骡子的人；(x, y) 蹄子着地处。c 牲口颜色；o 是人的参数 */
  const rider = (who, x, y, { k = 1.2, now = 0, face = 1, go = 0, c = '#8a7466', ...o } = {}) => { S.donkey(x, y, k, now, { face, go, load: 1, c }); person(who, x + face * 1, y - 30 * k + (go ? Math.abs(Math.sin(now * 5)) * 1.2 : 0), { face, sit: 1, seat: 14 * k, h1: [26, -14 * k - 14], ...o }); };

  // ── 帐幕和坛 ──
  /** 有四个角的坛，底边中点 (x, y)，高约 58 */
  const hornaltar = (x, y, k = 1, { fire = 0, now = 0, t = (c) => c } = {}) => { put(x, y, k, () => { box(-42, -10, 84, 10, t(STONE2), 1); box(-35, -52, 70, 42, t('#c9a878')); for (let r = 0; r < 3; r++) for (let n = 0; n < 4; n++) if ((n + r) % 3) box(-33 + n * 17 + (r % 2) * 4, -50 + r * 14, 14, 11, t('#b8946a'), 2); box(-40, -58, 80, 8, t('#dcc096'), 1); for (const e of [-1, 1]) { poly([[e * 40, -57], [e * 40, -72], [e * 34, -66], [e * 25, -57]], t('#dcc096')); poly([[e * 22, -58], [e * 24, -68], [e * 18, -64], [e * 12, -58]], t('#b8946a')); } }); if (fire > 0.02) blaze(x, y - 58 * k, 34 * k, 34 * k * fire, now, 1); };
  function tentyard(v, now, { time = 'dusk', fire = 0.7 } = {}) {
    const t = tone(time); sky(time, v, now, { sun: SUN[time], hills: HILLS[time], y: 180 });
    lens(v, 0.6, () => { for (let n = -8; n < 14; n++) block(n * 48 + RN[n + 20] * 14, 208 - (((n % 3) + 3) % 3) * 8, 0.8 + RN[n + 30] * 0.2, { t, lit: isDark(time) && n % 2 ? 1 : 0 }); });
    lens(v, 1, () => {
      box(-1600, 214, 3600, 1100, t('#c7a878')); limb([[-1600, 214], [2000, 214]], t('#a98a5c'), 2); for (let n = 0; n < 40; n++) oval(-640 + RN[n] * 1700, 230 + RN[n + 50] * 60, 14, 2, t('#b0905f'));
      poly([[236, 226], [252, 92], [330, 56], [410, 92], [428, 226]], t('#e9dcc0')); poly([[330, 56], [410, 92], [428, 226], [352, 226]], t('#d2c19c')); for (const [a, b] of [[262, 250], [286, 282], [382, 392], [402, 412]]) limb([[a, 84 + Math.abs(a - 330) * 0.1], [b, 224]], t('#8f3f5a'), 4); limb([[246, 94], [330, 56], [416, 94]], t('#3f6f9f'), 5); limb([[330, 56], [330, 38]], t(CEDAR), 4); for (const [a, b] of [[252, 196], [410, 470]]) limb([[a, 92], [b, 230]], t('#b98d5a'), 1.6);
      poly([[306, 226], [310, 104], [350, 104], [354, 226]], isDark(time) ? '#f2b860' : t('#5a3f4a')); if (isDark(time)) glow(330, 166, 100, 0.5); poly([[306, 226], [310, 104], [322, 104], [313, 226]], t('#5f4a8f')); poly([[354, 226], [350, 104], [338, 104], [347, 226]], t('#5f4a8f')); limb([[304, 102], [356, 102]], t(GOLD), 4);
      hornaltar(TENT.altar, 240, 1, { fire, now, t: time === 'dusk' ? tone('dawn') : t }); // 傍晚背景太红,坛亮一点才看得见
    });
  }

  // ── 所罗门的大殿 ──
  function court(v, now, { time = 'day', lamps = isDark(time) ? 1 : 0, throne = 1, shields = 'gold' } = {}) {
    const t = tone(time), [sh1, sh2, sh3] = shields === 'bronze' ? ['#84432a', '#b5643a', '#e09a68'] : ['#c98a2c', GOLD, '#fbe3a0']; S.wash([t('#7a4429'), t('#7a4429')]); // 先铺底色，墙和地面之间不漏缝
    lens(v, 0.55, () => { // 远处的柱林和高窗
      box(-1600, -900, 3600, 1200, t('#a8734a')); box(-1600, -900, 3600, 940, t('#5a3324')); span(v, 0.55, 74, (x) => { box(x + 22, 52, 30, 40, VOID[time], 1); for (const q of [32, 42]) limb([[x + q, 52], [x + q, 92]], t(CEDAR2), 2); box(x + 18, 46, 38, 6, t(GOLD), 1); if (time === 'day' || time === 'dawn') poly([[x + 22, 92], [x + 52, 92], [x + 104, 236], [x + 58, 236]], 'rgba(255,236,180,.10)'); });
      span(v, 0.55, 37, (x, n) => { box(x - 6, 40, 12, 200, t(n % 2 ? '#8a4f30' : '#7a4429')); box(x - 10, 34, 20, 9, t('#c58a52'), 2); }); box(-1600, 24, 3600, 12, t('#c58a52'));
    });
    lens(v, 1, () => {
      box(-1600, -900, 3600, 906, t('#3f241c')); span(v, 1, 58, (x) => box(x, -900, 15, 910, t('#573425'))); box(-1600, 4, 3600, 16, t(CEDAR)); box(-1600, 20, 3600, 4, t(GOLD));
      floorOf(v, 236, '#cdb58c', '#a98f66', t); span(v, 1, 84, (x, n) => { if (odd(n)) poly([[x, 239], [x + 84, 239], [(x - 116) * 1.23 + 200, 258], [(x - 200) * 1.23 + 200, 258]], t('#bfa477')); });
      for (const x of [-330, -170, -10, 176, 452, 610, 770]) { column(x, 238, 216, 22, t); if (x < 200 || x > 460) { limb([[x, 64], [x, 72]], t('#4a2f24'), 2.4); if (shields !== 'none') put(x, 84, 0.8, () => { poly([[-12, -14], [12, -14], [12, 2], [8, 11], [0, 18], [-8, 11], [-12, 2]], t(sh1)); poly([[-9, -11], [9, -11], [9, 2], [6, 9], [0, 14.4], [-6, 9], [-9, 2]], t(sh2)); limb([[0, -11], [0, 13]], t(sh3), 2); }); } } // 柱上的盾牌，挂得比人头高；拿走以后只剩钩子
      poly([[-80, 244], [196, 244], [196, 256], [-100, 256]], t('#6a3f7a')); for (const q of [245.6, 254.6]) limb([[-90, q], [196, q]], t(GOLD), 1.6);
      if (throne) {
        poly([[262, 24], [396, 24], [392, 150], [268, 150]], t('#6a3f7a')); for (let n = 0; n < 7; n++) limb([[272 + n * 19, 26], [274 + n * 18.4, 148]], t('#543062'), 3); limb([[268, 150], [392, 150]], t(GOLD), 3);
        for (let n = 0; n < 6; n++) { const x = 196 + n * 13, y = 240 - n * 8; box(x, y - 8, 424 - x, 9, t(n % 2 ? '#efe0bd' : '#e2cfa4')); limb([[x, y - 8], [424, y - 8]], t(GOLD), 1.6); }
        for (const [dx, dy] of [[13, -8], [0, 0]]) for (let n = 0; n < 3; n++) lion(206 + dx + n * 26, 232 + dy - n * 16, 0.46, { face: -1, sit: 1, c: t('#eab04a'), d: t('#b87a24') });
        const x = COURT.seat, y = COURT.dais; box(x + 14, y - 118, 13, 118, t(IV), 3); poly([[x + 11, y - 116], [x + 12, y - 125], [x + 16, y - 130], [x + 20.5, y - 132], [x + 25, y - 130], [x + 29, y - 125], [x + 30, y - 116]], t(GOLD)); box(x + 14, y - 106, 4, 72, t(GOLD), 1); box(x - 20, y - 30, 42, 30, t(IV), 2); limb([[x - 20, y - 4], [x + 22, y - 4]], t(GOLD), 3); limb([[x - 20, y - 24], [x + 22, y - 24]], t(GOLD), 2); box(x - 22, y - 35, 46, 7, t('#7a4fa0'), 3); lion(x + 46, y, 0.7, { face: -1, sit: 1, c: t('#eab04a'), d: t('#b87a24') });
      }
      if (lamps) for (const x of [-60, 92, 440]) lampstand(x, 240, 104, now, lamps);
    });
  }
  /** 坐在大殿宝座上的王（朝左）；在 lens(v, 1) 里画 */
  const enthroned = (who = 'solomon', o = {}) => person(who, COURT.seat, COURT.dais, { face: -1, sit: 1, seat: COURT.sitH, ...o });

  // ── 圣殿正面 ──
  function temple(v, now, { time = 'day', doors = 0, smoke = 0.6, light = isDark(time) ? 0.7 : 0.3, burn = 0, pillars = 1, sea = 1 } = {}) {
    const t = tone(time); sky(burn > 0.3 ? 'fire' : time, v, now, { sun: burn > 0.3 ? null : SUN[time], hills: HILLS[time], y: 190 }); const st = t(blend(STONE, '#6a4a40', burn * 0.6)), sd = t(blend(STONE2, '#4a302c', burn * 0.6));
    lens(v, 0.7, () => {
      box(-1600, 160, 3600, 50, sd); for (let r = 0; r < 3; r++) span(v, 0.7, 34, (x, n) => { if (RN[ri(n * 5 + r * 17)] > 0.4) box(x + odd(r) * 16, 163 + r * 12, 28, 9, st, 2); }); box(-1600, 155, 3600, 6, t(CEDAR)); // 院墙：三层石头一层香柏木
      box(-1600, 204, 3600, 1100, t('#d8c59b')); span(v, 0.7, 60, (x) => limb([[x, 206], [(x - 200) * 2 + 200, 300]], t('#c0aa7e'), 1.2)); limb([[-1600, 222], [2000, 222]], t('#c0aa7e'), 1.2);
      // 两边三层的厢房、正中的殿
      for (const [x, w] of [[106, 50], [264, 50]]) { box(x, 104, w, 100, sd); for (let r = 0; r < 3; r++) { limb([[x, 104 + r * 33], [x + w, 104 + r * 33]], st, 4); box(x + 19, 116 + r * 33, 11, 13, t('#5a4334'), 1); } }
      box(148, 10, 124, 196, st); for (let r = 0; r < 8; r++) for (let n = 0; n < 5; n++) if (RN[r * 7 + n + 140] > 0.45) box(151 + n * 25 + odd(r) * 8, 14 + r * 24, 20, 19, t(blend('#f0e3c6', '#6a4a40', burn * 0.6)), 2); box(142, 4, 136, 9, sd, 1); box(142, 2, 136, 4, t(GOLD), 1); merlons(144, 276, 4, 0.7, st);
      box(172, 62, 76, 142, t(CEDAR2)); box(178, 70, 64, 134, burn > 0.1 ? '#ff9a3c' : light > 0.05 ? blend('#5a3a26', '#ffd890', light) : t('#3a261e')); if (light > 0.05) glow(210, 140, 120, 0.55 * light * (0.3 + doors));
      for (const e of [-1, 1]) { const w = 32 * (1 - cl(doors) * 0.8), x = e < 0 ? 178 : 242 - w; box(x, 70, w, 134, t('#d99a35')); if (w > 14) { for (const y of [92, 136, 180]) { limb([[x + w / 2, y + 14], [x + w / 2, y - 6]], t('#fbe3a0'), 2); for (const q of [-1, 0, 1]) limb([[x + w / 2, y - 5], [x + w / 2 + q * 8, y - 11 + Math.abs(q) * 4]], t('#fbe3a0'), 2); } limb([[x + 2, 114], [x + w - 2, 114]], t('#a8701f'), 2); limb([[x + 2, 158], [x + w - 2, 158]], t('#a8701f'), 2); } }
      for (let n = 0; n < 4; n++) { box(160 - n * 9, 200 + n * 5, 100 + n * 18, 6, t(n % 2 ? STONE2 : '#efe0bd'), 1); }
      // 两根铜柱：柱顶是百合和石榴
      if (pillars) for (const x of [160, 260]) { box(x - 7, 72, 14, 130, t(BRONZE)); box(x + 1, 72, 5, 130, t(BRONZE2)); box(x - 10, 196, 20, 8, t(BRONZE2), 1); oval(x, 62, 12, 12, t(BRONZE)); limb([[x - 11, 66], [x + 11, 66]], t('#e0a860'), 2); for (let n = 0; n < 5; n++) oval(x - 10 + n * 5, 73, 2.6, 2.6, t('#e0a860')); poly([[x - 8, 53], [x - 14, 42], [x - 4, 47], [x, 38], [x + 4, 47], [x + 14, 42], [x + 8, 53]], t('#d08f4c')); }
      // 铜坛
      const [ax, ay] = TEMPLE.altar; poly([[ax - 38, 216], [ax - 34, ay], [ax + 34, ay], [ax + 38, 216]], t(BRONZE)); box(ax - 40, ay - 4, 80, 7, t('#d08f4c'), 1); limb([[ax - 37, ay + 24], [ax + 37, ay + 24]], t(BRONZE2), 3); for (const e of [-1, 1]) poly([[ax + e * 40, ay - 3], [ax + e * 42, ay - 14], [ax + e * 30, ay - 3]], t('#d08f4c')); poly([[ax + 36, 218], [ax + 36, ay + 4], [ax + 78, 218]], t(STONE2));
      if (smoke > 0.02) { blaze(ax, ay - 3, 40, 24 * smoke, now, 1); for (let n = 0; n < 8; n++) { const u = ((n / 8 + now * 0.06) % 1 + 1) % 1; oval(ax + Math.sin(now * 0.4 + n) * 6 + u * 34, ay - 24 - u * 170, 8 + u * 24, 7 + u * 15, `rgba(236,226,214,${0.34 * smoke * (1 - u)})`); } }
      // 铜海，十二头铜牛驮着
      if (sea) { const [sx, sy] = TEMPLE.sea; for (const u of [-34, -12, 12, 34]) { const f = u < 0 ? -1 : 1; put(sx + u, 218, 0.62, () => { for (const q of [-10, 8]) limb([[q, -12], [q, -1]], t(BRONZE2), 5); oval(0, -18, 16, 9, t(BRONZE2)); oval(17, -22, 7, 6, t(BRONZE)); limb([[17, -27], [23, -32]], t('#e0a860'), 2.4); }, 0, f); } poly([[sx - 50, sy - 14], [sx - 44, sy + 12], [sx - 26, sy + 23], [sx + 26, sy + 23], [sx + 44, sy + 12], [sx + 50, sy - 14]], t(BRONZE)); oval(sx, sy - 14, 52, 9, t('#e0a860')); oval(sx, sy - 14, 46, 6.6, t('#7fb4c0')); limb([[sx - 22 + Math.sin(now) * 4, sy - 15], [sx + 6 + Math.sin(now) * 4, sy - 15]], 'rgba(255,255,255,.6)', 1.6); for (let n = 0; n < 9; n++) oval(sx - 40 + n * 10, sy - 1, 2.6, 2.6, t('#e0a860')); }
      if (burn > 0.02) { for (const [x, y, w] of [[176, 14, 44], [214, 8, 60], [250, 16, 40], [130, 106, 46], [288, 106, 46], [210, 204, 66]]) blaze(x, y, w * burn, 74 * burn, now + x, 1); for (let n = 0; n < 9; n++) { const u = ((n / 9 + now * 0.07) % 1 + 1) % 1; oval(214 + u * 90 + Math.sin(n) * 12, -10 - u * 190, 26 + u * 44, 20 + u * 30, `rgba(40,26,34,${0.5 * burn * (1 - u)})`); } }
    });
    lens(v, 1, () => { box(-1600, 262, 3600, 900, t('#c9b487')); limb([[-1600, 262], [2000, 262]], t('#b59d70'), 2); });
  }

  // ── 撒马利亚：亚哈的象牙宫 ──
  function ivory(v, now, { time = 'day', lamps = isDark(time) ? 1 : 0, seat = 'throne' } = {}) {
    const t = tone(time);
    /** 象牙片：上面刻一棵棕树形的卷叶 */
    const plaque = (x, y) => { box(x, y, 34, 44, t('#c99a4a'), 2); box(x + 3, y + 3, 28, 38, t(IV), 1); limb([[x + 17, y + 37], [x + 17, y + 17]], t('#a88a5c'), 2.4); for (const e of [-1, 1]) { limb([[x + 17, y + 24], [x + 17 + e * 8, y + 21], [x + 17 + e * 9, y + 28]], t('#a88a5c'), 2); limb([[x + 17, y + 17], [x + 17 + e * 7, y + 10]], t('#a88a5c'), 2); } limb([[x + 17, y + 17], [x + 17, y + 8]], t('#a88a5c'), 2); };
    lens(v, 1, () => {
      box(-1600, -900, 3600, 1140, t('#5f7f86')); stones(v, 26, 150, 40, t('#6c8d93')); box(-1600, 150, 3600, 90, t('#6f3350')); span(v, 1, 42, (x) => plaque(x + 4, 160)); box(-1600, 146, 3600, 6, t(GOLD)); box(-1600, 208, 3600, 5, t(GOLD)); box(-1600, 213, 3600, 27, t('#542440'));
      box(-1600, -900, 3600, 912, t('#33202e')); box(-1600, 10, 3600, 14, t('#6f3350')); span(v, 1, 30, (x) => poly([[x, 24], [x + 9, 33], [x + 18, 24]], t(GOLD)));
      floorOf(v, 236, '#8f7a72', '#6f5c58', t);
      for (const x of [-160, 82, 560]) casement(x, 68, 60, 64, time);
      for (const x of [-60, 206, 440, 660]) { box(x - 9, 46, 18, 192, t('#ead9b8')); box(x + 3, 46, 6, 192, t('#c9b48c')); box(x - 14, 230, 28, 9, t('#c9b48c'), 2); for (const e of [-1, 1]) { limb([[x, 52], [x + e * 13, 46], [x + e * 19, 34], [x + e * 13, 27], [x + e * 8, 33]], t('#ead9b8'), 5); } poly([[x - 8, 44], [x, 30], [x + 8, 44]], t(GOLD)); box(x - 22, 20, 44, 7, t('#c9b48c'), 1); } // 卷叶柱头
      poly([[-50, 246], [250, 246], [260, 260], [-66, 260]], t('#2f6b6a')); for (const q of [247.6, 258.4]) limb([[-58, q], [256, q]], t(GOLD), 1.6);
      if (seat === 'throne') { box(252, 230, 176, 10, t('#c9b48c'), 1); box(266, 222, 162, 9, t(IV), 1); limb([[266, 222], [428, 222]], t(GOLD), 2); const x = IVORY.seat, y = IVORY.dais; box(x + 13, y - 108, 12, 108, t(IV), 3); poly([[x + 9, y - 106], [x + 19, y - 122], [x + 29, y - 106]], t(GOLD)); box(x + 13, y - 100, 4, 68, t('#6f3350'), 1); box(x - 20, y - 28, 42, 28, t(IV), 2); for (const q of [-14, -2, 10]) box(x + q, y - 22, 8, 18, t('#c99a4a'), 1); box(x - 22, y - 34, 46, 7, t('#a02f5f'), 3); }
      if (seat === 'bed') { poly([[222, 30], [398, 30], [392, 150], [228, 150]], t('#7a2f55')); for (let n = 0; n < 8; n++) limb([[232 + n * 22, 32], [234 + n * 21.4, 148]], t('#5f2241'), 3); limb([[228, 150], [392, 150]], t(GOLD), 3); box(226, 204, 162, 11, t(IV), 2); for (const q of [230, 376]) { box(q, 212, 8, 28, t(IV), 1); box(q, 230, 8, 5, t(GOLD)); } box(384, 158, 10, 82, t(IV), 3); box(224, 196, 162, 10, t('#ead9b4'), 4); poly([[224, 200], [334, 200], [330, 224], [226, 224]], t('#2f6b6a')); limb([[226, 223], [330, 223]], t(GOLD), 2.4); box(340, 184, 44, 16, t('#f3e8cf'), 7); }
      if (lamps) for (const x of [36, 236, 430]) lampstand(x, 240, 100, now, lamps);
    });
  }

  // ── 王宫外墙和葡萄园 ──
  /** 一株搭在木架上的葡萄，底 (x, y)；full 1 结满 */
  const vine = (x, y, k = 1, full = 1, t = (c) => c, now = 0) => put(x, y, k, () => { limb([[0, 0], [-3, -20], [2, -40]], t('#6b4a34'), 4); limb([[-24, 0], [-24, -46]], t('#8a6442'), 2.6); limb([[24, 0], [24, -46]], t('#8a6442'), 2.6); limb([[-28, -44], [28, -44]], t('#8a6442'), 2.6); for (const [u, w, r] of [[-20, -44, 11], [-6, -50, 13], [10, -48, 12], [22, -43, 11], [2, -38, 12]]) oval(u + Math.sin(now * 0.8 + u) * 0.6, w, r, r * 0.8, t(u === -6 || u === 22 ? '#5d8a4a' : '#4b763f')); if (full > 0.3) for (const u of [-16, 2, 18]) for (const [a, b] of [[-3, 0], [3, 0], [0, 0], [-1.6, 4], [1.8, 4], [0, 8]]) oval(u + a, -34 + b, 2.7, 2.7, t('#6b2f66')); });
  function wall(v, now, { time = 'day', vines = 1, lit = isDark(time) ? 1 : 0 } = {}) {
    const t = tone(time); sky(time, v, now, { sun: SUN[time], hills: HILLS[time], y: 186 });
    lens(v, 0.6, () => { ridge(206, 14, t('#94a068'), 0.012, 2); for (let n = 0; n < 9; n++) block(-150 + n * 26, 204 - (n % 3) * 7, 0.42, { t, lit: isDark(time) && n % 3 === 0 ? 1 : 0 }); });
    lens(v, 1, () => {
      box(-1600, 214, 3600, 1100, t('#b58f5c')); for (let r = 0; r < 4; r++) limb([[-1600, 224 + r * 15], [262, 224 + r * 15]], t('#9a7646'), 2);
      if (vines > 0.03) { const N = 14; for (let n = 0; n < N; n++) { const x = -640 + n * 66; if (RN[n + 60] > vines + 0.02 && vines < 0.98) continue; vine(x + 20, 226, 0.78, vines, t, now); } for (let n = 0; n < N; n++) { const x = -610 + n * 66; if (x > 226 || (RN[n + 80] > vines + 0.02 && vines < 0.98)) continue; vine(x, 246, 1, vines, t, now); } } else for (let n = 0; n < 30; n++) limb([[-620 + n * 29, 230 + (n % 4) * 10], [-620 + n * 29, 225 + (n % 4) * 10]], t('#6b4a34'), 3);
      for (let n = 0; n < 34; n++) oval(-640 + n * 27, 214 + RN[n] * 3, 14, 6, t(n % 2 ? '#a89478' : '#8f7c62')); // 园子边的矮石墙
      box(WALL.edge, -10, 1700, 256, t('#e0cda6')); for (let r = 0; r < 9; r++) for (let n = 0; n < 24; n++) if (RN[ri(r * 11 + n * 5)] > 0.45) box(WALL.edge + 4 + n * 52 + odd(r) * 22, -4 + r * 28, 44, 22, t('#d0ba90'), 3); box(WALL.edge - 6, -16, 1710, 9, t('#c2a878'), 1); merlons(WALL.edge - 4, 1500, -14, 1.1, t('#e0cda6'));
      const [ux, uy] = WALL.window; box(ux - 31, uy - 42, 62, 84, t('#c99a4a'), 2); box(ux - 26, uy - 37, 52, 74, lit ? '#ffcf82' : t('#4a3040'), 1); if (lit) glow(ux, uy, 90, 0.5 * lit); box(ux - 34, uy + 36, 68, 8, t(IV), 1); for (let n = 0; n < 5; n++) { limb([[ux - 24 + n * 12, uy + 36], [ux - 24 + n * 12, uy + 22]], t(IV), 3.4); } limb([[ux - 28, uy + 20], [ux + 28, uy + 20]], t(IV), 4);
      box(404, 118, 70, 128, t('#6b4430'), 2); for (const q of [140, 176, 212]) limb([[404, q], [474, q]], t('#a8843f'), 4);
    });
  }

  // ── 以色列的山坡 ──
  function hills(v, now, { time = 'day', dry = 0, village = 1, storm = 0 } = {}) {
    const t = tone(time), G1 = blend('#9cab6a', '#cfae74', dry), G2 = blend('#82965a', '#bb965e', dry), G3 = blend('#a9a86a', '#c49c62', dry); sky(storm ? 'storm' : time, v, now, { sun: storm ? null : SUN[time], hills: storm ? ['#48525c', '#3b454e'] : HILLS[time], y: 178 });
    const w = storm ? (c) => blend(c, '#2b333c', 0.5) : t;
    lens(v, 0.55, () => { ridge(186, 26, w(G2), 0.009, 1.4); for (let r = 0; r < 3; r++) span(v, 0.55, 26, (x, n) => { const y = 186 + r * 9 - 14 * Math.sin(x * 0.009 + 1.4); limb([[x, y], [x + 22, y - 1]], w('#c9b48a'), 2.2); if (RN[ri(n * 3 + r * 40)] > 0.72) { oval(x + 10, y - 7, 8, 6.6, w(blend('#5f7a4c', '#8a7a4e', dry))); limb([[x + 10, y - 2], [x + 10, y]], w('#5d4636'), 2); } }); if (village) for (let n = 0; n < 11; n++) block(248 + n * 17 + RN[n] * 6, 178 - Math.sin(n * 0.31) * 20 - (n % 2) * 7, 0.5, { t: w, lit: isDark(time) && n % 2 ? 1 : 0 }); });
    lens(v, 1, () => {
      box(-1600, 212, 3600, 1100, w(G1)); ridge(224, 9, w(G3), 0.014, 2.2); box(-1600, 236, 3600, 1100, w(blend('#b5a46c', '#c9a26c', dry)));
      for (let n = 0; n < 26; n++) rock(-600 + n * 58 + RN[n] * 20, 224 + RN[n + 40] * 8, 0.26 + RN[n + 9] * 0.3, w('#b8a688'), w('#988668'));
      for (let n = 0; n < 60; n++) { const x = -640 + n * 27, y = 240 + RN[n + 5] * 44; if (dry < 0.6) for (const q of [-3, 0, 3]) limb([[x, y], [x + q + Math.sin(now + n) * 0.8, y - 7]], w('#7f9150'), 1.5); else limb([[x, y], [x + 9, y + 3], [x + 15, y - 1], [x + 24, y + 4]], w('#8f6c44'), 1.4); }
      for (const [x, k] of [[-190, 0.9], [446, 1], [650, 0.8]]) if (dry < 0.6) S.tree(x, 228, k * 0.8, w('#6f8a5a'), w('#587048')); else { limb([[x, 228], [x + 2, 190]], w('#5d4636'), 6 * k); for (const [a, b] of [[-20, 166], [18, 160], [3, 152]]) limb([[x + 2, 194], [x + a, b]], w('#5d4636'), 3); }
    });
  }

  // ── 村街 ──
  function street(v, now, { time = 'day', lit = isDark(time) ? 1 : 0, upper = 0, dry = 0 } = {}) {
    const t = tone(time), W1 = '#d2b182', W2 = '#b08c60'; sky(time, v, now, { sun: SUN[time], hills: HILLS[time], y: 184 });
    lens(v, 0.6, () => { ridge(204, 12, t(blend('#94a068', '#bf9d66', dry)), 0.012, 1); for (let n = -7; n < 12; n++) block(n * 52 + RN[n + 20] * 14, 212 - (((n % 3) + 3) % 3) * 6, 0.86 + RN[n + 30] * 0.2, { t, lit: lit && n % 2 ? 1 : 0, c: ['#d0b083', '#c4a274', '#dabd90'][((n % 3) + 3) % 3] }); S.tree(66, 214, 0.55, t(blend('#6f8a5a', '#8a7a4e', dry)), t(blend('#587048', '#73643e', dry))); });
    lens(v, 1, () => {
      box(-1600, 226, 3600, 1100, t('#c2a171')); for (let n = 0; n < 40; n++) oval(-640 + RN[n] * 1700, 236 + RN[n + 50] * 60, 14 + RN[n + 90] * 14, 2, t('#ab8a5c'));
      if (upper) { const [ux, uy] = VILLAGE.upper; box(ux - 46, uy - 40, 92, 78, t('#dcbf90')); box(ux + 28, uy - 40, 18, 78, t(W2)); box(ux - 52, uy - 48, 104, 10, t(CEDAR2), 1); box(ux - 14, uy - 24, 28, 60, lit ? '#ffcf82' : t('#4a352c'), 2); box(ux - 38, uy - 16, 14, 16, lit ? '#ffcf82' : t('#4a352c'), 1); if (lit) glow(ux, uy + 6, 66, 0.45); }
      box(250, 112, 170, 126, t(W1)); box(396, 112, 24, 126, t(W2)); box(242, 104, 184, 11, t(W2), 2); for (let n = 0; n < 8; n++) box(252 + n * 21, 115, 7, 6, t(CEDAR2), 1); for (let n = 0; n < 16; n++) box(254 + RN[n + 20] * 128, 126 + RN[n + 30] * 104, 14, 2.4, t('#bd9a6a'), 1);
      const dx = VILLAGE.door; box(dx - 22, 142, 44, 94, t(CEDAR2), 1); box(dx - 17, 148, 34, 88, lit ? '#ffcf82' : t('#3f2c26')); if (lit) glow(dx, 194, 90, 0.5 * lit); box(dx - 26, 234, 52, 6, t('#b59a70'), 1); box(368, 150, 18, 18, lit ? '#ffcf82' : t('#3f2c26'), 1);
      if (upper) { for (const q of [0, 13]) limb([[232 + q, 238], [256 + q, 104]], t('#7a5236'), 3.4); for (let n = 1; n < 8; n++) limb([[232 + n * 3, 238 - n * 17], [245 + n * 3, 238 - n * 17]], t('#7a5236'), 2.8); }
      jar(268, 238, 0.86, t('#c2713f')); jar(404, 238, 0.7, t('#b5663a')); box(-70, 176, 92, 62, t(W1)); box(8, 176, 14, 62, t(W2)); box(-76, 168, 104, 10, t(W2), 2); for (let n = 0; n < 7; n++) oval(38 + n * 25, 232 + RN[n] * 3, 14, 7, t(n % 2 ? '#b09a7a' : '#97825f')); bush(-120, 238, 1, t(blend('#7f9150', '#a08a54', dry)));
    });
  }

  // ── 村屋里面 ──
  function cottage(v, now, { time = 'day', lamp = isDark(time) ? 1 : 0, fire = 0.6, bed = 0, table = 0, door = 1 } = {}) {
    const t = tone(time);
    lens(v, 1, () => {
      box(-1600, -900, 3600, 1140, t('#c79f72')); for (let n = 0; n < 60; n++) box(-600 + RN[n] * 1600, 44 + RN[n + 60] * 180, 20 + RN[n + 90] * 24, 3, t('#b58c60'), 1); box(-1600, 206, 3600, 32, t('#a87f56')); box(-1600, -900, 3600, 934, t('#4c3226')); box(-1600, 30, 3600, 9, t('#7a5236')); span(v, 1, 46, (x) => oval(x, 36, 8, 7, t('#94683f')));
      box(-1600, 236, 3600, 1100, t('#a37c54')); box(-1600, 236, 3600, 3, t('#7a5a3c')); for (let n = 0; n < 26; n++) oval(-500 + RN[n + 8] * 1400, 246 + RN[n + 44] * 46, 20, 2, t('#8f6a46'));
      const dx = COTTAGE.door; box(dx - 32, 108, 64, 130, t(CEDAR2), 2); box(dx - 25, 115, 50, 123, VOID[time]); if (time === 'night') for (let n = 0; n < 7; n++) oval(dx - 21 + RN[n + 40] * 42, 121 + RN[n + 60] * 60, 1, 1, '#f1ecd8'); else if (door > 0.3) poly([[dx - 25, 238], [dx + 25, 238], [dx + 96, 288], [dx - 8, 288]], 'rgba(255,240,190,.2)'); poly([[dx - 25, 238], [dx - 25, 212], [dx, 204], [dx + 25, 214], [dx + 25, 238]], t(time === 'night' ? '#6a7a8a' : '#b59d74')); if (door < 1) box(dx - 25, 115, 50 * (1 - door), 123, t('#8a6040'));
      if (!table) { const ox = COTTAGE.oven; poly([[ox - 27, 238], [ox - 22, 206], [ox - 9, 194], [ox + 9, 194], [ox + 22, 206], [ox + 27, 238]], t('#8c5f42')); poly([[ox - 12, 238], [ox - 10, 220], [ox, 214], [ox + 10, 220], [ox + 12, 238]], '#33201c'); if (fire > 0.03) blaze(ox, 238, 17, 18 * fire, now, 1); oval(ox, 194, 10, 3, t('#33201c')); }
      box(150, 122, 96, 6, t('#7a5236'), 1); for (const [x, k, c] of [[166, 0.62, '#c2713f'], [190, 0.5, '#b5663a'], [214, 0.62, '#a8744a']]) jar(x, 123, k, t(c)); for (let n = 0; n < 3; n++) oval(236 - n * 1.5, 120 - n * 3.4, 9 - n, 2.6, t('#e0b478'));
      if (!table) { const [a, b] = COTTAGE.jars; jar(a, 240, 1.12, t('#c2713f')); jar(b, 240, 0.7, t('#a8744a')); }
      if (bed) { box(236, 208, 142, 9, t('#8a6040'), 2); for (const q of [240, 366]) box(q, 214, 7, 26, t(CEDAR2), 1); box(374, 178, 8, 62, t('#8a6040'), 2); box(234, 200, 142, 10, t('#e6d6b4'), 4); poly([[234, 204], [326, 204], [322, 224], [236, 224]], t('#5a8fa0')); box(334, 190, 40, 14, t('#f3e8cf'), 6); }
      if (table) { box(96, 200, 82, 7, t('#8a6040'), 2); for (const q of [102, 166]) box(q, 206, 6, 34, t(CEDAR2), 1); lampstand(150, 201, 30, now, lamp); D.stool(204, 240, t); } else if (lamp) { box(296, 142, 26, 5, t('#7a5236'), 1); S.oil(308, 142, 0.9, now, lamp); }
      if (lamp) glow(table ? 150 : 308, 150, 190, 0.3 * lamp, '255,190,110');
    });
  }

  // ── 干河床 ──
  function wadi(v, now, { time = 'day', water = 1 } = {}) {
    const t = tone(time), w = cl(water); sky(time, v, now, { sun: SUN[time], hills: null });
    lens(v, 0.45, () => { poly([[-1500, 1000], [-1500, -120], [-60, -60], [20, 30], [96, 60], [150, 170], [178, 230], [178, 1000]], t('#b98a5e')); poly([[1900, 1000], [1900, -130], [450, -80], [376, 20], [300, 74], [262, 180], [220, 230], [220, 1000]], t('#a87a52')); for (let n = 0; n < 9; n++) { limb([[-400, -20 + n * 26], [20 + n * 15, 24 + n * 22]], t('#a2754c'), 3); limb([[800, -30 + n * 27], [386 - n * 15, 20 + n * 22]], t('#91663f'), 3); } });
    lens(v, 0.75, () => { poly([[-1500, 1000], [-1500, 60], [-20, 96], [36, 150], [112, 196], [140, 236], [140, 1000]], t('#c99a6a')); poly([[1900, 1000], [1900, 50], [430, 90], [360, 150], [292, 196], [262, 236], [262, 1000]], t('#bb8c5c')); poly([[-20, 96], [36, 150], [112, 196], [20, 190], [-60, 140]], t('#dcb282')); for (const [x, y] of [[62, 180], [338, 178], [396, 132]]) bush(x, y, 0.7, t(blend('#a08a54', '#6f8a4a', w))); });
    lens(v, 1, () => {
      box(-1600, 226, 3600, 1100, t('#d0a878')); poly([[176, 226], [224, 226], [330, 420], [70, 420]], t(blend('#a88058', '#8f7a5a', w)));
      if (w > 0.02) { poly([[lerp(200, 184, w), 228], [lerp(200, 218, w), 228], [lerp(202, 300, w), 420], [lerp(198, 100, w), 420]], t('#5f9ab0')); for (let n = 0; n < 9; n++) { const y = 234 + n * 7, q = (6 + n * 4) * w; limb([[200 - q + Math.sin(now * 1.6 + n) * 3, y], [200 + q * 0.4 + Math.sin(now * 1.6 + n) * 3, y]], 'rgba(232,246,246,.6)', 1.6); } }
      if (w < 0.6) for (let n = 0; n < 11; n++) { const x = 150 + (n % 4) * 27 + RN[n] * 10, y = 238 + Math.floor(n / 4) * 14; limb([[x, y], [x + 8, y + 4], [x + 17, y], [x + 25, y + 5]], `rgba(90,60,40,${0.6 * (1 - w)})`, 1.6); }
      for (let n = 0; n < 24; n++) { const e = n % 2 ? 1 : -1, y = 230 + RN[n] * 42; rock(200 + e * (34 + (y - 226) * 0.8 + RN[n + 30] * 26), y + 4, 0.2 + RN[n + 60] * 0.24, t('#b8a08a'), t('#94806a')); }
      for (const x of WADI.bank) rock(x, 242, 1.15, t('#ad8d6c'), t('#8c6f52')); for (const [x, k] of [[-60, 1.2], [420, 1.1]]) bush(x, 240, k, t(blend('#a08a54', '#6f8a4a', w)));
    });
  }
  return { ...D, ...inner(S), elijah, bowing, players, lying, rider, hornaltar, tentyard, court, enthroned, temple, ivory, wall, hills, street, cottage, wadi, vine, lion, raven, calf, chariot, scroll, crown, blend };
}
