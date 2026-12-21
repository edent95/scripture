// 哪些章的故事版配了「跟着字走的画面」。键是 <slug>-<章号>：放进 `<slug>-<章号>.js` 就算登记了，不用改这个文件
// （2026-12-22 起自动发现：以前每加一章都改同一行，几个会话同时做必然冲突）。共用件（kit.js、<slug>-kit.js）不带章号，不会被认成画面。
// 只在构建和测试里用（node）；页面按同一个键直接载入那一章的文件。
import { readdirSync } from 'node:fs';

export const FILMS = {};
for (const f of readdirSync(new URL('.', import.meta.url)).sort()) {
  const id = f.match(/^(.+-\d+)\.js$/)?.[1];
  if (id) FILMS[id] = (await import(`./${f}`)).BEATS;
}

// 首页「看故事」那一排卡（en 是英文首页的字，写好英文故事版 translations/story/en/ 才加；没有 en 的只出现在中文首页）。href 点进去直接是故事版；pic 是卡上演的那一刻：[画面, 第几刻]。
// 加一个故事就加一行，排在前面的先看到；构建时会核对画面和章节都在。
export const STORIES = [
  { slug: 'exodus', no: 14, pic: ['exodus-14', 17], title: '海分开了', from: '出埃及记 · 第 14 章', line: '前面是海，后面是六百辆战车。' },
  { slug: 'jonah', no: 1, pic: ['jonah-1', 7], title: '往反方向逃的约拿', from: '约拿书 · 全 4 章', line: '叫他往东，他上了往西的船。', en: { title: 'Jonah runs the other way', from: 'Jonah · Chapter 1', line: 'Told to go east, he boards a ship heading west.' } },
  { slug: 'lotus-sutra', no: 4, pic: ['lotus-sutra-4', 11], title: '着火的老房子', from: '法华经 · 譬喻品', line: '孩子还在里面玩，叫不出来。' },
  { slug: 'bhagavad-gita', no: 1, pic: ['bhagavad-gita-1', 11], title: '放下弓的阿周那', from: '薄伽梵歌 · 第一章', line: '对面全是他的亲人。' },
  { slug: 'buddhacarita', no: 5, pic: ['buddhacarita-5', 24], title: '半夜出城的王子', from: '佛所行赞 · 第 5 章', line: '沉重的城门，自己无声地开了。' },
  { slug: 'zhuangzi', no: 3, pic: ['zhuangzi-3', 10], title: '庖丁解牛', from: '庄子 · 养生主', line: '一把刀用了十九年，还像新的。' },
  { slug: 'zhuangzi', no: 2, pic: ['zhuangzi-2', 29], title: '庄周梦蝶', from: '庄子 · 齐物论', line: '是他梦见蝴蝶，还是蝴蝶梦见他？' },
  { slug: 'ruth', no: 1, pic: ['ruth-2', 5], title: '捡麦穗的路得', from: '路得记 · 全 4 章', line: '你到哪里去，我也到哪里去。' },
];
