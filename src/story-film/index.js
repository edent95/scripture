// 哪些章的故事版配了「跟着字走的画面」。键是 <slug>-<章号>：放进 `<slug>-<章号>.js` 就算登记了，不用改这个文件
// （2026-12-22 起自动发现：以前每加一章都改同一行，几个会话同时做必然冲突）。共用件（kit.js、<slug>-kit.js）不带章号，不会被认成画面。
// 只在构建和测试里用（node）；页面按同一个键直接载入那一章的文件。
import { readdirSync } from 'node:fs';

export const FILMS = {};
for (const f of readdirSync(new URL('.', import.meta.url)).sort()) {
  const id = f.match(/^(.+-\d+)\.js$/)?.[1];
  if (id) FILMS[id] = (await import(`./${f}`)).BEATS;
}

// 首页「看故事」那一排卡（en 是英文首页的字，写好英文故事版 translations/story/en/ 才加；没有 en 的只出现在中文首页）。href 点进去直接是故事版；pic 是卡上演的那一刻：[画面, 那一刻的锚点文字]（也可以写第几刻，但章节改过就会错位，尽量写文字）。
// 加一个故事就加一行，排在前面的先看到；构建时会核对画面和章节都在。
export const STORIES = [
  { slug: 'exodus', no: 14, pic: ['exodus-14', '海分开了'], title: '海分开了', from: '出埃及记 · 第 14 章', line: '前面是海，后面是六百辆战车。', en: { title: 'The sea splits open', from: 'Exodus · Chapter 14', line: 'The sea in front, six hundred chariots behind.' } },
  { slug: 'jonah', no: 1, pic: ['jonah-1', '岸越来越小'], title: '往反方向逃的约拿', from: '约拿书 · 全 4 章', line: '叫他往东，他上了往西的船。', en: { title: 'Jonah runs the other way', from: 'Jonah · All 4 chapters', line: 'Told to go east, he boards a ship heading west.' } },
  { slug: 'lotus-sutra', no: 4, pic: ['lotus-sutra-4', '他听得见他们的声音'], title: '着火的老房子', from: '法华经 · 譬喻品', line: '孩子还在里面玩，叫不出来。', en: { title: 'The house on fire', from: 'Lotus Sutra · A Parable', line: 'The children are still inside, playing.' } },
  { slug: 'bhagavad-gita', no: 1, pic: ['bhagavad-gita-1', '说完，他松开了手'], title: '放下弓的阿周那', from: '薄伽梵歌 · 全 18 章', line: '对面全是他的亲人。', en: { title: 'Arjuna lays down his bow', from: 'Bhagavad Gita · All 18 chapters', line: 'Everyone across the field is family.' } },
  { slug: 'buddhacarita', no: 5, pic: ['buddhacarita-5', '骑着马走了出去'], title: '半夜出城的王子', from: '佛所行赞 · 全 14 章', line: '沉重的城门，自己无声地开了。', en: { title: 'The prince who left at midnight', from: 'Buddhacarita · All 14 chapters', line: 'The heavy city gates opened by themselves.' } },
  { slug: 'zhuangzi', no: 3, pic: ['zhuangzi-3', '厨子的手一碰，肩一靠'], title: '庖丁解牛', from: '庄子 · 养生主', line: '一把刀用了十九年，还像新的。', en: { title: 'Cook Ding and the ox', from: 'Zhuangzi · Chapter 3', line: 'Nineteen years with one knife, and still sharp.' } },
  { slug: 'zhuangzi', no: 2, pic: ['zhuangzi-2', '他梦见自己变成了蝴蝶'], title: '庄周梦蝶', from: '庄子 · 齐物论', line: '是他梦见蝴蝶，还是蝴蝶梦见他？', en: { title: 'The butterfly dream', from: 'Zhuangzi · Chapter 2', line: 'Did he dream the butterfly, or did it dream him?' } },
  { slug: 'ruth', no: 1, pic: ['ruth-2', '收割的人弯着腰往前走'], title: '捡麦穗的路得', from: '路得记 · 全 4 章', line: '你到哪里去，我也到哪里去。', en: { title: 'Ruth in the barley field', from: 'Ruth · All 4 chapters', line: 'Where you go I will go.' } },
];
// 锚点文字换成第几刻；画面改过、对不上了就在这里报错，不让首页悄悄演错。
for (const s of STORIES) {
  if (typeof s.pic[1] !== 'string') continue;
  const i = (FILMS[s.pic[0]] || []).findIndex((b) => b.at === s.pic[1]);
  if (i < 0) throw new Error(`首页卡片「${s.title}」：${s.pic[0]} 里没有「${s.pic[1]}」这一刻`);
  s.pic = [s.pic[0], i];
}
