// 首页的二级分类：每个传统下面再分几组，一组一句白话说明。书在全站的顺序 = 传统 → 这里的组 → order。
// 新书一定要写进某一组（没写构建会报错并说明写在哪）；还没上线的书可以先写着，组里一本都没上线时首页不显示这一组。
export const GROUPS = {
  buddhism: [
    { key: 'recited', zh: '常念的经咒', en: 'Most recited', noteZh: '篇幅短，寺院和家里天天有人念', noteEn: 'Short texts chanted daily in temples and homes', books: ['heart-sutra', 'diamond-sutra', 'great-compassion-mantra', 'amitabha-sutra', 'medicine-buddha-sutra', 'samantabhadra-vows'] },
    { key: 'mahayana', zh: '其他大乘经', en: 'More Mahāyāna sūtras', noteZh: '多半篇幅较长，有故事，也有辩论', noteEn: 'Mostly longer, with stories and debates', books: ['infinite-life-sutra', 'lotus-sutra', 'vimalakirti-sutra', 'lankavatara-sutra', 'rice-seedling-sutra', 'platform-sutra'] },
    { key: 'treatises', zh: '论书', en: 'Treatises', noteZh: '后来的佛教学者写的，把道理一步步讲清楚', noteEn: 'Written by later Buddhist teachers to argue the ideas step by step', books: ['mulamadhyamakakarika', 'trimsika', 'vimsatika', 'nyayapravesa', 'bodhicaryavatara', 'vigrahavyavartani'] },
    { key: 'life', zh: '佛陀的一生', en: 'Life of the Buddha', noteZh: '用长诗写的佛陀传记', noteEn: 'A biography of the Buddha in verse', books: ['buddhacarita'] },
  ],
  theravada: [
    { key: 'chants', zh: '日常念诵', en: 'Everyday chants', noteZh: '祝福、保平安时念的短经', noteEn: 'Short texts chanted for blessing and protection', books: ['metta-sutta', 'mangala-sutta', 'ratana-sutta'] },
    { key: 'first', zh: '最早的三次说法', en: 'The first three discourses', noteZh: '传统上认为是佛陀成道后最先讲的三部经', noteEn: 'By tradition, the first three talks after the awakening', books: ['dhammacakkappavattana-sutta', 'anattalakkhana-sutta', 'fire-sermon'] },
    { key: 'practice', zh: '怎么修行', en: 'Meditation', noteZh: '从看着呼吸开始，一步步怎么做', noteEn: 'How to practise, starting from the breath', books: ['anapanasati-sutta', 'satipatthana-sutta'] },
    { key: 'living', zh: '道理与做人', en: 'Living wisely', noteZh: '该信什么、怎么过日子、怎么面对难受的事', noteEn: 'What to trust, how to live, how to meet hardship', books: ['kalama-sutta', 'dhammapada', 'rhinoceros-sutta', 'sigalovada-sutta', 'alagaddupama-sutta', 'sallatha', 'samannaphala'] },
  ],
  hinduism: [{ key: 'all', books: ['bhagavad-gita', 'yoga-sutras', 'samkhya-karika', 'upanishads'] }],
  chinese: [
    { key: 'dao', zh: '道家', en: 'Daoist', noteZh: '顺着自然，少一点勉强', noteEn: 'Going with the grain of things', books: ['tao-te-ching', 'zhuangzi'] },
    { key: 'ru', zh: '儒家', en: 'Confucian', noteZh: '怎么修养自己、和人相处、治理国家', noteEn: 'Cultivating oneself, living with others, governing well', books: ['great-learning', 'doctrine-of-the-mean', 'classic-of-filial-piety', 'analects'] },
  ],
  christianity: [
    { key: 'law', zh: '旧约 · 律法书', en: 'Old Testament: the Law', noteZh: '从创造世界讲到摩西去世', noteEn: 'From the creation to the death of Moses', books: ['genesis', 'exodus', 'leviticus', 'numbers', 'deuteronomy'] },
    { key: 'history', zh: '旧约 · 历史书', en: 'Old Testament: History', noteZh: '以色列人进迦南、立王、亡国、回乡', noteEn: 'Israel enters Canaan, crowns kings, falls, and returns', books: ['joshua', 'judges', 'ruth', '1samuel', '2samuel', '1kings', '2kings', '1chronicles', '2chronicles', 'ezra', 'nehemiah', 'esther'] },
    { key: 'wisdom', zh: '旧约 · 诗歌与智慧书', en: 'Old Testament: Poetry and Wisdom', noteZh: '追问人为什么受苦、该怎么活', noteEn: 'Why people suffer, and how to live', books: ['job'] },
    { key: 'prophets', zh: '旧约 · 先知书', en: 'Old Testament: Prophets', noteZh: '先知的经历和他们传的话', noteEn: 'The prophets, their lives and their messages', books: ['daniel', 'jonah'] },
    { key: 'gospels', zh: '新约 · 福音书与使徒行传', en: 'New Testament: Gospels and Acts', noteZh: '耶稣的一生，和他离开后门徒做的事', noteEn: 'The life of Jesus, and what his followers did next', books: ['mark', 'matthew', 'luke', 'john', 'acts'] },
    { key: 'paul', zh: '新约 · 保罗书信', en: 'New Testament: Letters of Paul', noteZh: '署名保罗，写给各地教会和同工的信', noteEn: 'Letters in Paul’s name to churches and co-workers', books: ['romans', '1corinthians', '2corinthians', 'galatians', 'ephesians', 'philippians', 'colossians', '1thessalonians', '2thessalonians', '1timothy', '2timothy', 'titus', 'philemon'] },
    { key: 'letters', zh: '新约 · 其他书信与启示录', en: 'New Testament: Other letters and Revelation', noteZh: '其他人写的信，和讲末日异象的最后一卷', noteEn: 'Letters by others, and the closing vision of the end', books: ['hebrews', 'james', '1peter', '2peter', '1john', '2john', '3john', 'jude', 'revelation'] },
  ],
  islam: [{ key: 'all', books: ['quran'] }],
};

const TRADITION_ORDER = Object.keys(GROUPS);

/** 这本书在第几组；没分组就报错 */
export function groupIndex(book) {
  const i = GROUPS[book.tradition].findIndex((g) => g.books.includes(book.slug));
  if (i < 0) throw new Error(`${book.slug}: 还没分到首页的哪一组，请写进 scripts/groups.mjs 的 ${book.tradition}`);
  return i;
}

/** 全站的书序：传统 → 组 → order */
export const compareBooks = (a, b) =>
  TRADITION_ORDER.indexOf(a.tradition) - TRADITION_ORDER.indexOf(b.tradition) ||
  groupIndex(a) - groupIndex(b) ||
  a.order - b.order ||
  a.slug.localeCompare(b.slug);
