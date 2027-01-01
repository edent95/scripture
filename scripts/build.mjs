// content/*.json + translations/en + src/ -> dist/：中文版（/…）与英文版（/en/…）两套静态页，外加 sitemap / robots / llms.txt。
// 中文版收全部经书；英文版只收有英译的书，其余在英文首页列为「Chinese only for now」并链到中文页。
// 右上角 EN | 中文 一键切到另一种语言的同一页（eden-tan.com 的做法），对应页不存在时切到那种语言的首页。
import { COVERS } from '../src/cover-film/index.js';
import { FILMS, STORIES } from '../src/story-film/index.js';
import { comicPieces } from './comic.mjs';
import { loadPrevious, pageIndex } from './page-index.mjs';
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadBooks, TRADITIONS } from './content.mjs';
import { GROUPS } from './groups.mjs';
import { bookTone, writeCovers } from './emblems.mjs';
import { FOIL, INK, TONES } from '../src/cover-film/tones.js';
import { STOP_NAMES } from '../src/panel-film/film.js';
import { sceneSvg } from './panels.mjs';
import { brandPage } from './brand.mjs';
import { hasNames, namesHtml } from './names.mjs';

import { NOVEL_CHAPTERS, novelMovedPage } from './novel.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = process.env.OUT_DIR ?? join(ROOT, 'dist');
const SITE = (process.env.SITE_URL ?? 'https://scripture.eden-tan.com').replace(/\/$/, '');
const HOST = new URL(SITE).host;
const MAIN_SITE = 'https://eden-tan.com';
const LICENSE_URL = 'https://creativecommons.org/licenses/by/4.0/';
// 分享图尺寸(src/og-<lang>.jpg,scripts/og-image.mjs 生成;改尺寸两边一起改)
const OG_W = 1200;
const OG_H = 630;

// 还没有英译的书：英文首页上的书名与一句简介
const EN_PENDING = {
  'larger-sukhavati': ['The Larger Sukhavati Sutra', 'How the monk Dharmakara made his great vows, became the Buddha Amitabha, and built the Land of Bliss: the origin story of Pure Land faith.'],
  'lotus-sutra': ['The Lotus Sutra', 'The Buddha says the different paths he taught before were skillful means fitted to each listener; in the end there is only one path, and everyone can become a buddha.'],
  'vimalakirti-sutra': ['The Vimalakirti Sutra', 'The layman Vimalakirti is "ill". None of the Buddha’s great disciples dare visit him, since he has out-argued each of them; Manjushri goes, and the two talk about non-duality.'],
  'lankavatara-sutra': ['The Lankavatara Sutra', 'On Mount Lanka the Buddha teaches the bodhisattva Mahamati that the world we see is the mind showing itself. Early Chan used it to confirm awakening.'],
  'great-compassion-mantra': ['The Great Compassion Mantra', 'The Avalokiteshvara mantra Chinese Buddhists chant most, explained line by line from the Sanskrit: homage to the Three Jewels, a call to the "blue-throated" lord, and a string of blessings.'],
  'medicine-buddha': ['The Medicine Buddha Sutra', 'The Buddha of the eastern Lapis Lazuli land and his twelve vows: to heal the sick, feed the hungry and clothe the cold.'],
  bhadracari: ['The Vow of Good Conduct', 'The sixty-two verses that close the Avatamsaka: homage, offering, confession, rejoicing, and the vow to keep the "good conduct" life after life.'],
  'middle-way-verses': ['Verses on the Middle Way', 'Nagarjuna questions causes, motion, self, time and nirvana one by one and finds nothing with a fixed nature of its own: what arises from conditions is empty, and that is the middle way.'],
  'thirty-verses': ['Thirty Verses on Consciousness Only', 'Vasubandhu in thirty verses: the "self" and the "world" are what consciousness itself projects, from the store-consciousness to the final turning around.'],
  'twenty-verses': ['Twenty Verses on Consciousness Only', 'Vasubandhu answers the objections to "only consciousness, no outer objects": dreams, hungry ghosts, hells, atoms, killing and reading other minds.'],
  'gateway-to-logic': ['A Gateway to Logic', 'A handbook of debate: how to state a thesis, give a reason and an example, which arguments only look valid, and the two ways of knowing, perception and inference.'],
  buddhacarita: ['The Life of the Buddha', 'Ashvaghosha’s court epic of the Buddha’s early life, from his birth to his victory over Mara under the bodhi tree. The Sanskrit survives only this far.'],
  'metta-sutta': ['The Discourse on Loving-kindness', 'Ten verses: what someone seeking peace should be like, and how to give goodwill without limit to every being, as a mother guards her only child.'],
  'mangala-sutta': ['The Discourse on Blessings', 'Asked what the highest blessing is, the Buddha skips omens and rituals and lists ways of living instead, up to a mind that gain and loss cannot shake.'],
  dhammacakka: ['Setting the Wheel of Dhamma in Motion', 'The Buddha’s first teaching: avoid both indulgence and self-torment, and the four truths about suffering, its origin, its end and the way there.'],
  satipatthana: ['The Great Discourse on Mindfulness', 'The fullest teaching on mindfulness: keep watching body, feelings, mind and mental phenomena, see them arise and pass, and stop clinging.'],
  dhammapada: ['The Dhammapada', '423 short verses on how the mind brings pain and joy, on heedfulness, hatred and craving. The most memorized text in Theravada Buddhism.'],
  'samkhya-karika': ['The Samkhya Verses', 'Ishvarakrishna’s seventy-odd verses: the world splits into matter that becomes everything and spirit that only watches; seeing the difference ends suffering.'],
  upanishads: ['Three Upanishads', 'Isha, Mandukya and Katha on the self and brahman: renouncing and enjoying, the four states behind the syllable Om, and a boy who questions Death.'],
};

const T = {
  zh: {
    htmlLang: 'zh-Hans',
    prefix: '',
    siteName: '经书白话直译',
    siteSub: '',
    home: '首页',
    sitemap: '网站地图',
    footer: '梵文、巴利文、文言原文与古代汉译（玄奘、鸠摩罗什、真谛、维祇难等）都是公有领域；古兰经的阿拉伯文原文取自 Tanzil 项目（tanzil.net，CC BY 3.0），逐字照录、没有改动；圣经的希腊文原文取自 SBL Greek New Testament（sblgnt.com，CC BY 4.0），只去掉校勘符号，对照的和合本（1919 年）是公有领域；白话直译、英译、古译今译与注释是本站整理，以 CC BY 4.0 授权：注明出处（Eden Tan · scripture.eden-tan.com）即可自由使用、转载、改编。',
    notFound: '找不到这一页',
    backHome: '回到首页',
    cols: '显示哪几栏',
    verseLabel: (n) => `第 ${n} 段`,
    chapters: (n) => `${n} 章`,
    wholeBook: (name) => `读整部《${name}》 →`,
    verses: (n) => `${n} 段`,
    sep: ' · ',
    compareKicker: (o) => `${o} · 英文 · 中文`,
    compareTitle: (o) => `英文、中文、${o}差在哪`,
    compareHint: '每段白话下面的「三语对照」，是这一段里具体的差别。',
    cmpLabel: (n) => `三语对照 ${n}`,
    sync: {
      open: '连接我的设备', opened: '我的设备已连接', close: '关上',
      intro: '手机、平板、电脑连在一起，读到哪、读完了哪些书，每台都一样。不用注册。',
      start: '从这台开始', have: '别的设备已经有连接码？', join: '连接', bad: '这个码不对，应该是 20 个字母和数字。',
      invite: '要把这台设备连上吗？两边读过的进度会合在一起，不会丢。', accept: '连上',
      ok: '已连接，进度同步好了', wait: '正在同步…', fail: '现在同步不了，进度先记在这台，下次打开再补',
      qr: '连接用的二维码', how: '用另一台设备的相机扫这个码。如果你是从主屏幕图标打开经书的，就在那里点「连接我的设备」，输入下面的连接码：',
      note: '拿到这个码的人能看到并改动你的阅读进度，只给自己的设备用。', copy: '复制链接', copied: '复制好了', leave: '这台不再同步',
    },
    toDark: '换成深色',
    toLight: '换成浅色',
    shelfReading: '在读',
    shelfReadingSub: '点一下，回到上次读到的那一段',
    shelfDone: '读完了',
    catsLabel: '按分类看',
    catAll: '全部',
    seeAll: (n) => `看全部 ${n} 部 →`,
    backAll: '← 回到全部分类',
    nextCh: '下一章',
    prevCh: '上一章',
    endToc: ['这部书读到最后一章了', '回到目录'],
    endHome: ['这部经读完了', '看看别的经书'],
    position: '读到第几段',
    introLabel: '这一章在讲什么',
    primerKicker: '第一次读',
    primerTitle: '读之前先知道这几件事',
    guideBtn: '导读',
    story: {
      btn: '故事版', stage: '跟着正文演的画面：读到哪一段，就演到哪里', exit: '关掉故事版，回到白话',
      note: '故事版是改写，不是译文：情节和对话都出自这一章的经文，圆括号里是补的背景。要看原话，点每一幕下面的「对照」。',
      comic: '这一章画成了漫画。气泡里的话，和引号里的话，都是这一章的经文，一字不改；动作、场面、没说出口的心思，还有没名字的旁人，是改编时加的；小字是背景。点一格会重演。要看原话，点每一幕下面的「对照」。',
      told: '这一章是把经文讲成故事。引号里的话都是这一章的经文，一字不改；动作、场面、没说出口的心思，还有没名字的旁人，是改编时加的；圆括号里是背景。要看原话，点每一幕下面的「对照」。',
      ref: (a, b) => `对照第 ${a === b ? a : `${a}–${b}`} 节 →`,
      shelf: '看故事', shelfSub: '字往下滑，画面跟着演。',
    },
    guideClose: '关上导读',
    storyLabel: '一图看懂',
    primerMeta: (n, min) => `${n} 条 · 大约 ${min} 分钟读完`,
    coverAlt: (name) => `《${name}》封面插画`,
    watch: ['看画面', '一边读，一边看画面', '跟着经文演的画面：读到哪几节，光就走到哪一站', '关掉画面'],
    coversStop: '停住封面动画', coversPlay: '播放封面动画',
    // 分享图(scripts/og-image.mjs 生成):站名、几部常搜的经名、莲花线稿
    ogImage: '/og-zh.jpg',
    ogAlt: '经书白话直译的分享图：心经、金刚经、大悲咒等经名，旁边一朵莲花线稿',
  },
  en: {
    htmlLang: 'en',
    prefix: '/en',
    siteName: 'Scriptures, Plainly',
    siteSub: '',
    home: 'Home',
    sitemap: 'Sitemap',
    footer: 'The Sanskrit, Pali and Classical Chinese texts and the classical Chinese translations (Xuanzang, Kumarajiva, Paramartha, Zhi Qian and others) are in the public domain. The Arabic text of the Quran is the Tanzil Project’s (tanzil.net, CC BY 3.0), reproduced verbatim. The Greek text of the Bible is the SBL Greek New Testament (sblgnt.com, CC BY 4.0) with its text-critical sigla removed. The English and plain-Chinese translations and all notes are this site’s own work, licensed under CC BY 4.0: free to use, share and adapt with credit to Eden Tan · scripture.eden-tan.com.',
    notFound: 'Page not found',
    backHome: 'Back to home',
    cols: 'Columns to show',
    verseLabel: (n) => `Passage ${n}`,
    chapters: (n) => `${n} chapters`,
    wholeBook: (name) => `Read the whole ${name} →`,
    verses: (n) => `${n} passages`,
    sep: ' · ',
    compareKicker: (o) => `${o} · English · Chinese`,
    compareTitle: (o) => `Where English, Chinese and ${o} part ways`,
    compareHint: 'The “Three languages” note under a passage gives the specific differences in that passage.',
    cmpLabel: (n) => `Three languages ${n}`,
    sync: {
      open: 'Connect my devices', opened: 'My devices are connected', close: 'Close',
      intro: 'Link your phone, tablet and computer, and each one knows where you stopped and which books you have finished. No sign-up.',
      start: 'Start with this device', have: 'Already have a code from another device?', join: 'Connect', bad: 'That code does not look right. It should be 20 letters and digits.',
      invite: 'Connect this device? What you have read on both sides is combined, and nothing is lost.', accept: 'Connect',
      ok: 'Connected and up to date', wait: 'Syncing…', fail: 'Cannot sync right now. Your place is saved here and will be sent next time.',
      qr: 'QR code for connecting', how: 'Scan this with the camera on your other device. If you open the site from a home screen icon, tap “Connect my devices” there and enter this code:',
      note: 'Anyone with this code can see and change your reading progress, so keep it to your own devices.', copy: 'Copy link', copied: 'Copied', leave: 'Stop syncing this device',
    },
    toDark: 'Switch to dark theme',
    toLight: 'Switch to light theme',
    shelfReading: 'Reading',
    shelfReadingSub: 'One tap takes you back to the passage you stopped at',
    shelfDone: 'Finished',
    catsLabel: 'Browse by category',
    catAll: 'All',
    seeAll: (n) => `See all ${n} →`,
    backAll: '← All categories',
    nextCh: 'Next chapter',
    prevCh: 'Previous',
    endToc: ['That was the last chapter', 'Back to contents'],
    endHome: ['You have reached the end', 'Browse the other scriptures'],
    position: 'Current passage',
    introLabel: 'What this chapter says',
    primerKicker: 'New to this book',
    primerTitle: 'A few things to know before you read',
    guideBtn: 'Guide',
    story: {
      btn: 'Story', stage: 'A picture that plays along with the text: it acts out whichever passage you are reading', exit: 'Close the story and go back to the translation',
      note: 'The story is a retelling, not a translation. Everything that happens and everything anyone says comes from this chapter; background we added is in parentheses. For the exact words, use the verse link under each scene.',
      comic: 'This chapter is drawn as a comic. The words in speech bubbles and in quotation marks are this chapter’s own text, unchanged. The gestures, the scenes, the unspoken thoughts and the unnamed bystanders were added in the telling. Small print is background. Tap a panel to play it again. For the exact words, use the “Compare” link under each scene.',
      told: 'This chapter is told as a story. Every line in quotation marks is this chapter’s own text, unchanged. The gestures, the scenes, the unspoken thoughts and the unnamed bystanders were added in the telling, and notes in brackets give background. For the text itself, use the link under each scene.',
      ref: (a, b) => `Read ${a === b ? `verse ${a}` : `verses ${a}–${b}`} →`,
      shelf: 'Watch a story', shelfSub: 'Scroll the words and the picture plays along.',
    },
    guideClose: 'Close the guide',
    storyLabel: 'At a glance',
    primerMeta: (n, min) => `${n} notes · about ${min} min`,
    coverAlt: (name) => `Cover illustration for ${name}`,
    watch: ['Pictures', 'Read with moving pictures', 'Pictures that follow the text: the light walks to the verses you are reading', 'Turn pictures off'],
    coversStop: 'Pause cover animations', coversPlay: 'Play cover animations',
    ogImage: '/og-en.jpg',
    ogAlt: 'Scriptures, Plainly: Heart Sutra, Bhagavad Gita and Dhammapada in plain English, beside a line drawing of a lotus',
  },
};

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const clip = (s, n) => (s.length > n ? `${s.slice(0, n - 1)}…` : s);

export const bookPath = (b, lang = 'zh') => `${T[lang].prefix}/${b.slug}/`;
// 章号：只收了一部分章的书（古兰经先收第 1、78–114 章）每章自己带 no，网址和阅读进度都按它走，以后补上别的章也不会变
export const chNo = (b, i) => b.chapters[i].no ?? i + 1;
// 单章的书：只有一章、而且这一章不带章号。带章号的书是分批做的（古兰经、圣经各卷），哪怕现在只收了一章也照多章书排，网址以后不变。
export const isSingle = (b) => b.chapters.length === 1 && b.chapters[0].no === undefined;
// 「开经」章（法华、楞伽、维摩诘）只有经名和一句礼敬，太薄。canonical 指向目录页、不进 sitemap，页面照旧能打开（2026-12-03 用户定：
// GSC「vimalakirti sutra」分散在目录页、开经、第 1 章三页）。
export const isOpening = (b, i) => !isSingle(b) && b.chapters[i].title === '开经';
export const chapterPath = (b, i, lang = 'zh') => (isSingle(b) ? bookPath(b, lang) : `${T[lang].prefix}/${b.slug}/${chNo(b, i)}/`);
const homePath = (lang) => `${T[lang].prefix}/`;
const verseCount = (b) => b.chapters.reduce((n, ch) => n + ch.verses.length, 0);
const hasEn = (b) => Boolean(b.en);
// 原文语言：梵文（缺省）、巴利文或阿拉伯文。书的 origLang 由导入脚本按面板 id 前缀（sa- / pi- / ar-）写入。
const ORIG = {
  sa: { zh: '梵文', en: 'Sanskrit', short: '梵' },
  pi: { zh: '巴利文', en: 'Pali', short: '巴' },
  lzh: { zh: '文言', en: 'Classical Chinese', short: '文' },
  ar: { zh: '阿拉伯文', en: 'Arabic', short: '阿' },
  grc: { zh: '希腊文', en: 'Greek', short: '希' },
  he: { zh: '希伯来文', en: 'Hebrew', short: '希伯来' },
};
// 原文是汉字的书：没有天城体，也没有罗马转写那一行
const isHan = (b) => origCode(b) === 'lzh';
// 原文栏放的是什么：梵文、巴利文是天城体 + 罗马转写；阿拉伯文、希腊文是原文 + 罗马转写；文言只有原文
const ownScript = (b) => ['ar', 'grc', 'he'].includes(origCode(b));
// 从右往左写的原文
const isRtl = (b) => ['ar', 'he'].includes(origCode(b));
const scriptNote = (b, lang) =>
  ownScript(b)
    ? lang === 'en' ? `the ${orig(b, 'en')} text and a romanization` : `附${orig(b, 'zh')}原文与罗马转写`
    : isHan(b)
      ? lang === 'en' ? 'the Classical Chinese original' : '附文言原文'
      : lang === 'en' ? `the ${orig(b, 'en')} in Devanagari and romanization` : `附${orig(b, 'zh')}天城体与罗马转写`;
const origCode = (b) => b?.origLang ?? 'sa';
const orig = (b, lang) => ORIG[origCode(b)][lang];
const langs = (lang, b) => (b ? [T[lang].htmlLang, origCode(b)] : [T[lang].htmlLang, 'sa', 'pi', 'lzh', 'ar', 'grc', 'he']);

const title = (b, lang) => (lang === 'en' ? b.en.title : b.title);
// 英文版 <title> 与 description 用的「大家搜的名字」。页面上的书名照旧用直译名（The Heart of the Perfection of Wisdom），
// 但英文用户搜的是 Heart Sutra、Bhagavad Gita，标题里没有这个词就几乎排不上。书名里已经带通行名的不用写。
const EN_SEARCH_NAME = {
  'heart-sutra': 'Heart Sutra',
  'diamond-sutra': 'Diamond Sutra',
  'bhagavad-gita': 'Bhagavad Gita',
  'metta-sutta': 'Metta Sutta',
  'mangala-sutta': 'Mangala Sutta',
  'ratana-sutta': 'Ratana Sutta (Jewel Discourse)',
  'rhinoceros-sutta': 'Rhinoceros Sutra',
  'kalama-sutta': 'Kalama Sutta',
  sigalovada: 'Sigalovada Sutta',
  alagaddupama: 'Alagaddupama Sutta (Simile of the Snake and the Raft)',
  anapanasati: 'Anapanasati Sutta (Mindfulness of Breathing)',
  satipatthana: 'Mahasatipatthana Sutta',
  dhammacakka: 'Dhammacakkappavattana Sutta',
  anattalakkhana: 'Anatta-lakkhana Sutta (Not-self)',
  adittapariyaya: 'Adittapariyaya Sutta (Fire Sermon)',
  salistamba: 'Salistamba Sutra (Rice Stalk Sutra)',
  'middle-way-verses': 'Mulamadhyamakakarika',
  buddhacarita: 'Buddhacarita',
  bhadracari: 'King of Prayers (Bhadracari)',
  'samkhya-karika': 'Samkhya Karika',
  'thirty-verses': 'Trimshika (Thirty Verses)',
  'twenty-verses': 'Vimshatika (Twenty Verses)',
  'gateway-to-logic': 'Nyayapravesha',
  bodhicaryavatara: 'Bodhicaryavatara (The Way of the Bodhisattva)',
  vigrahavyavartani: 'Vigrahavyavartani (Dispeller of Disputes)',
  upanishads: 'Isha, Mandukya and Katha Upanishads',
  'tao-te-ching': 'Tao Te Ching (Dao De Jing)',
  daxue: 'The Great Learning',
  zhongyong: 'The Doctrine of the Mean (Zhongyong)',
  xiaojing: 'The Classic of Filial Piety',
  lunyu: 'The Analects of Confucius (Lunyu)',
  zhuangzi: 'Zhuangzi: The Inner Chapters',
  quran: 'Quran',
  genesis: 'Genesis (Book of Genesis)',
  exodus: 'Exodus (Book of Exodus)',
  leviticus: 'Leviticus (Book of Leviticus)',
  numbers: 'Numbers (Book of Numbers)',
  deuteronomy: 'Deuteronomy (Book of Deuteronomy)',
  joshua: 'Joshua (Book of Joshua)',
  judges: 'Judges (Book of Judges)',
  ruth: 'Ruth (Book of Ruth)',
  '1samuel': '1 Samuel',
  '2samuel': '2 Samuel',
  '1kings': '1 Kings',
  '2kings': '2 Kings',
  '1chronicles': '1 Chronicles',
  '2chronicles': '2 Chronicles',
  ezra: 'Ezra (Book of Ezra)',
  nehemiah: 'Nehemiah (Book of Nehemiah)',
  esther: 'Esther (Book of Esther)',
  job: 'Job (Book of Job)',
  daniel: 'Daniel (Book of Daniel)',
  jonah: 'Jonah (Book of Jonah)',
  mark: 'Gospel of Mark',
  matthew: 'Gospel of Matthew',
  luke: 'Gospel of Luke',
  john: 'Gospel of John',
  acts: 'Acts of the Apostles',
  romans: 'Romans (Letter to the Romans)',
  '1corinthians': '1 Corinthians (First Letter to the Corinthians)',
  '2corinthians': '2 Corinthians (Second Letter to the Corinthians)',
  'galatians': 'Galatians (Letter to the Galatians)',
  'ephesians': 'Ephesians (Letter to the Ephesians)',
  'philippians': 'Philippians (Letter to the Philippians)',
  'colossians': 'Colossians (Letter to the Colossians)',
  '1thessalonians': '1 Thessalonians',
  '2thessalonians': '2 Thessalonians',
  '1timothy': '1 Timothy',
  '2timothy': '2 Timothy',
  'titus': 'Titus (Letter to Titus)',
  'philemon': 'Philemon (Letter to Philemon)',
  'hebrews': 'Hebrews (Letter to the Hebrews)',
  'james': 'James (Letter of James)',
  '1peter': '1 Peter',
  '2peter': '2 Peter',
  '1john': '1 John',
  '2john': '2 John',
  '3john': '3 John',
  'jude': 'Jude (Letter of Jude)',
  'revelation': 'Revelation (Book of Revelation)',
};
// 章节页 title 里圣经章的写法：「John 14」，跟大家查经节的写法一致
// 奥义书各篇本身就是一部书，章号是本站的排序，不是大家搜的词
const NO_CH_KEY = new Set(['upanishads']);
const BIBLE_REF = { genesis: 'Genesis', exodus: 'Exodus', leviticus: 'Leviticus', numbers: 'Numbers', deuteronomy: 'Deuteronomy', joshua: 'Joshua', judges: 'Judges', ruth: 'Ruth', '1samuel': '1 Samuel', '2samuel': '2 Samuel', '1kings': '1 Kings', '2kings': '2 Kings', '1chronicles': '1 Chronicles', '2chronicles': '2 Chronicles', ezra: 'Ezra', nehemiah: 'Nehemiah', esther: 'Esther', job: 'Job', daniel: 'Daniel', jonah: 'Jonah', mark: 'Mark', matthew: 'Matthew', luke: 'Luke', john: 'John', acts: 'Acts', romans: 'Romans',
  '1corinthians': '1 Corinthians', '2corinthians': '2 Corinthians', 'galatians': 'Galatians', 'ephesians': 'Ephesians', 'philippians': 'Philippians', 'colossians': 'Colossians', '1thessalonians': '1 Thessalonians', '2thessalonians': '2 Thessalonians', '1timothy': '1 Timothy', '2timothy': '2 Timothy', 'titus': 'Titus', 'philemon': 'Philemon', 'hebrews': 'Hebrews', 'james': 'James', '1peter': '1 Peter', '2peter': '2 Peter', '1john': '1 John', '2john': '2 John', '3john': '3 John', 'jude': 'Jude', 'revelation': 'Revelation',
};
export const enSearchName = (b) => EN_SEARCH_NAME[b.slug] ?? b.en.title.replace(/^The /, '');
// 梵文书名里带的中文注（如「(小本)」）在英文版换成英文
const saName = (b, lang) => (lang === 'en' ? b.sanskrit.replace('(小本)', ' (shorter)').replace('(大本)', ' (longer)') : b.sanskrit);
const summary = (b, lang) => (lang === 'en' ? b.en.summary : b.summary);
const chTitle = (ch, lang) => (lang === 'en' ? ch.en : ch.title);
// 只有个别章有旧译的书（古兰经只有开端章有王静斋译本）不写全书的 oldTranslator，这一章有就在这一章标
const chapterTranslator = (b, ch) => b.oldTranslator ?? (origCode(b) === 'ar' ? ch?.verses.find((v) => v.old?.text)?.old.who : undefined);
// 章节页 title 章名在前、经名在后（2026-12-03）：章节页答「这一章讲什么」，目录页答「这部经」，两种页不再抢同一个查询。
// 章名去掉「Chapter N · 」前缀与中文版后面的梵文 / 巴利文转写；宽度按面板 SEO 的尺（汉字算 2），超过 60 就逐级缩短。
const LATIN_TAIL = /\s*(?:·\s*)?[A-Za-z\u00C0-\u024F\u1E00-\u1EFF][A-Za-z\u00C0-\u024F\u1E00-\u1EFF'’ -]*$/;
const chName = (ch, lang) => (lang === 'en' ? ch.en.replace(/^Chapter \d+\s*·\s*/, '') : ch.title.replace(LATIN_TAIL, '') || ch.title);
export const titleWidth = (s) => [...s].reduce((n, c) => n + (/[⺀-鿿　-〿＀-￯]/.test(c) ? 2 : 1), 0);
const fit60 = (cands) => cands.find((c) => titleWidth(c) <= 60) ?? cands[cands.length - 1];
const SEARCH_ORDER_TITLE = new Set(['tao-te-ching']);
export function chapterTitle(b, i, lang) {
  const ch = b.chapters[i];
  const name = chName(ch, lang);
  if (lang === 'en') {
    const n = ch.en.match(/^Chapter (\d+)\s*·/)?.[1];
    // 章号是搜索词本身（「bhagavad gita chapter 2」「john 14 greek」），缩短时永远不删，只缩章名。
    // 圣经各卷大家搜「John 14」，不搜「Gospel of John, Chapter 14」。
    const book = enSearchName(b).replace(/\s*\(.*\)$/, '');
    const key = !n || NO_CH_KEY.has(b.slug) ? book : BIBLE_REF[b.slug] ? `${BIBLE_REF[b.slug]} ${n}` : `${book} Chapter ${n}`;
    // 太长先去掉括号里的转写、再截到分号前，最后才在词边界加省略号
    const short = name.replace(/\s*\([^)]*\)/g, '').split(/;\s*/)[0];
    const room = 60 - titleWidth(` — ${key}`);
    const clipped = titleWidth(short) <= room ? short : `${short.slice(0, room - 1).replace(/[\s,]+\S*$/, '')}…`;
    return fit60([`${name} — ${key} (${orig(b, 'en')} & English)`, `${name} — ${key}`, `${short} — ${key}`, `${short.split(/,\s*/)[0]} — ${key}`, `${clipped} — ${key}`]);
  }
  // 试行（2026-12-24，只有道德经）：照大家搜的顺序写「道德经 第八章 上善若水 原文」。改前 28 天 81 章合计 2710 次展示、0 次点击，排名多在 5 到 8。
  // 复盘看 2027-01-22 前后的点击；有效再铺到别的书，无效退回章名在前。
  if (SEARCH_ORDER_TITLE.has(b.slug)) return `${b.title} ${name.replace(/\s*·\s*/, ' ')} 原文与白话翻译`;
  const head = `${name} · ${b.title}`;
  return fit60([`${head} ${orig(b, 'zh')}原文 · 白话直译 · ${compareLabel(b, lang, ch)}`, `${head} ${orig(b, 'zh')}原文 · 白话直译`, head]);
}
// 整部书的页（目录页、单章书）的 title：只有超过 60 宽才逐级缩短，先去原文转写，再去括号里的别名，最后才缩「with plain English translation」。
export function bookTitle(b, lang) {
  if (lang === 'en') {
    if (!isSingle(b) && FULL_TEXT_INDEX.has(b.slug)) return `${enSearchName(b)}: Full Text in ${orig(b, 'en')} & Plain English (${realChapters(b)} Chapters)`;
    const name = enSearchName(b);
    const short = name.replace(/\s*\([^)]*\)/g, '');
    const o = orig(b, 'en');
    return fit60([
      `${name} (${saName(b, lang)}): ${o} with plain English translation`,
      `${name}: ${o} with plain English translation`,
      `${short}: ${o} with plain English translation`,
      `${short}: ${o} & Plain English`,
      `${short} in Plain English`,
      short,
    ]);
  }
  const head = `${b.title} ${orig(b, 'zh')}原文`;
  const label = compareLabel(b, lang, isSingle(b) ? b.chapters[0] : undefined);
  return fit60([
    ...(isSingle(b) ? [] : [`${b.title} ${orig(b, 'zh')}原文 · 白话直译 · ${label} | ${b.sanskrit}`]),
    `${head} · 白话直译 · ${label}`,
    `${head} · 白话直译`,
    head,
  ]);
}
// 截到 room 宽以内（汉字算 2）：能停在句末就停在句末，不然停在分句或词边界加省略号。
export function clipWidth(s, room) {
  if (titleWidth(s) <= room) return s;
  let cut = '';
  let w = 0;
  for (const c of s) {
    w += titleWidth(c);
    if (w > room - 2) break;
    cut += c;
  }
  const sentence = cut.match(/^[\s\S]*(?:[。！？]|[.!?](?=\s))/)?.[0];
  if (sentence && titleWidth(sentence) >= room * 0.7) return sentence;
  const clause = cut.match(/^[\s\S]*(?=[，；：、]|[,;:]\s)/)?.[0];
  const stop = clause && titleWidth(clause) >= room * 0.75 ? clause : /[A-Za-z]$/.test(cut) ? cut.replace(/\s+\S*$/, '') : cut;
  const end = stop.replace(/[\s,;:，；：、]+$/, '');
  return /[.!?。！？]$/.test(end) ? end : `${end}…`;
}
// 简介自己已经写了「共 N 章」的去掉，后面会补。
// 希伯来圣经每一卷的简介都先说「这部圣经是犹太教的经书，也是基督教的旧约」。搜索结果里放不下时先去掉这一句（页面上照旧有），把位置留给这一卷讲什么。
const shortSummary = (s) =>
  s
    .replace(/\s*(?:共 \d+ 章。|\d+ chapters\.)$/, '')
    .replace(/, which is both the Jewish scriptures and the Christian Old Testament/, '')
    .replace(/（犹太教的经书，也是基督教的旧约）|，这部圣经是犹太教的经书，也是基督教的旧约/, '');
// 目录页的 description：先说这部书讲什么，最后一句写几章、什么原文。简介太长只截简介，最后一句永远在。
export function bookDescription(b, lang) {
  const n = b.chapters.length;
  if (lang === 'en') {
    if (FULL_TEXT_INDEX.has(b.slug)) return clipWidth(`The complete ${enSearchName(b)}, all ${realChapters(b)} chapters in ${orig(b, 'en')} and plain English, passage by passage. ${b.en.summary}`, 160);
    const full = `${b.en.summary} ${n} chapters, each passage with ${scriptNote(b, 'en')}.`;
    if (titleWidth(full) <= 160) return full;
    const tail = ` ${n} ${n === 1 ? 'chapter' : 'chapters'}, ${orig(b, 'en')} and plain English.`;
    return clipWidth(shortSummary(b.en.summary), 160 - titleWidth(tail)) + tail;
  }
  const full = `${b.summary} 共 ${n} 章，每段${scriptNote(b, 'zh')}。`;
  if (titleWidth(full) <= 160) return full;
  const tail = `共 ${n} 章，每段附${orig(b, 'zh')}原文。`;
  return clipWidth(shortSummary(b.summary), 160 - titleWidth(tail)) + tail;
}
// 目录页英文 title：整部都收齐了的书写「Full Text … (N Chapters)」，专门接「<经名>」这类泛查询（章数不算开经）。
// 只收完整的书：古兰经、圣经各卷是分批做的，写 Full Text 不实。以后别的经出现同样的分散再加进来。
const FULL_TEXT_INDEX = new Set(['vimalakirti-sutra']);
const realChapters = (b) => b.chapters.filter((_, i) => !isOpening(b, i)).length;

function compareLabel(b, lang, ch) {
  if (lang === 'en') return `translated from the ${orig(b, 'en')}`;
  if (isHan(b)) return '文言原文对照';
  const who = chapterTranslator(b, ch);
  return who ? `${who}译本对照` : `${ORIG[origCode(b)].short}汉对照`;
}

// 原文全文：经文后面把整篇原文连着排一遍（罗马转写在前，天城体收在下面），每句的编号点回那一段的白话。
// 只给「有人专门搜原文」的咒（GSC 2026-12：「大悲咒梵文原文」排第 9.2）：来的人要的是一口气看完、能照着念的全文，
// 而正文里原文是拆在 33 段对照里的。只出中文页；别的书出现同样的搜法再加进来。
const FULL_ORIG = new Set(['great-compassion-mantra']);
function fullOrigSection(b, lang) {
  if (lang !== 'zh' || !isSingle(b) || !FULL_ORIG.has(b.slug)) return '';
  const vs = b.chapters[0].verses;
  const o = orig(b, 'zh');
  const src = b.source?.orig;
  const list = (cls, attr, key) =>
    `<ol class="fulltext-list">${vs.map((v, j) => `<li><a class="fulltext-no" href="#v${j + 1}" aria-label="第 ${j + 1} 段的白话">${j + 1}</a><span class="${cls}" lang="${attr}">${esc(v.sa[key])}</span></li>`).join('')}</ol>`;
  return `
<section class="compare fulltext" id="fulltext">
  <p class="kicker">${o}原文 · 全文</p>
  <h2>${esc(b.title)}${o}原文（全文）</h2>
  <p>整篇${o} ${vs.length} 句连着排在这里，方便照着念或抄下来；点句子前面的编号，回到那一句的白话和注。${src ? `底本是 ${esc(src.name)}，走样、读不通的字也照底本写，没有改。` : ''}</p>
  ${list('iast', 'sa-Latn', 'tr')}
  <details class="fulltext-deva"><summary>天城体</summary>
  ${list('deva', 'sa', 'text')}
  </details>
</section>`;
}

// 三语对照总结。多章书放在目录页，单章书放在经文后面。
function compareSection(b, lang) {
  if (!hasEn(b)) return '';
  const t = T[lang];
  const paras = lang === 'en' ? (b.en.compareEn ?? b.en.compare) : b.en.compare;
  const pLang = lang === 'en' && !b.en.compareEn ? ' lang="zh-Hans"' : '';
  return `
<section class="compare" id="compare">
  <p class="kicker">${t.compareKicker(orig(b, lang))}</p>
  <h2>${esc(t.compareTitle(orig(b, lang)))}</h2>
  ${paras.map((p) => `<p${pLang}>${esc(p)}</p>`).join('\n  ')}
  <p class="meta">${esc(t.compareHint)}</p>
</section>`;
}

/** 「读之前先知道这几件事」：没背景的人先看的几条问答。多章书放在目录页章节列表前面（头两条展开）；单章书放在经文前面（只展开第一条）。
 *  左边是这本书的花纹章、标题和「几条、大约几分钟」，右边是编号的问答；「常见的词」排成一格一格的小卡。 */
function primerSection(b, lang, open = 2) {
  const items = b.primer?.[lang];
  if (!items) return '';
  const t = T[lang];
  const text = items.map((it) => it.a + (it.terms ?? []).flat().join('')).join('');
  const minutes = Math.max(1, Math.ceil(lang === 'en' ? text.split(/\s+/).length / 200 : text.length / 350));
  return `
<section class="primer" id="primer">
  <header class="primer-head">
    <p class="kicker">${t.primerKicker}</p>
    <h2>${t.primerTitle}</h2>
    <p class="primer-meta">${t.primerMeta(items.length, minutes)}</p>
  </header>
  <ol class="primer-list">
  ${items
    .map(
      (it, n) =>
        `<li><details${n < open ? ' open' : ''}><summary><span class="primer-no" aria-hidden="true">${String(n + 1).padStart(2, '0')}</span><span class="primer-q">${esc(it.q)}</span></summary><div class="primer-a"><p>${esc(it.a)}</p>${it.terms ? `<dl class="primer-terms">${it.terms.map(([w, note]) => `<div><dt>${esc(w)}</dt><dd>${esc(note)}</dd></div>`).join('')}</dl>` : ''}</div></details></li>`,
    )
    .join('\n  ')}
  </ol>
</section>`;
}

function langToggle(lang, alt) {
  const link = (l, label, full) =>
    l === lang
      ? `<a class="lang-option" href="${esc(alt[l])}" aria-current="true" lang="${T[l].htmlLang}" aria-label="${full}">${label}</a>`
      : `<a class="lang-option" href="${esc(alt[l])}" hreflang="${T[l].htmlLang}" lang="${T[l].htmlLang}" aria-label="${l === 'en' ? 'Switch language to English' : '切换到中文'}">${label}</a>`;
  return `<nav class="lang-toggle" aria-label="Language / 语言">${link('en', 'EN', 'English')}${link('zh', '中文', '中文')}</nav>`;
}

/** alt: { zh, en } 这一页在两种语言里的路径；只有真正对应的页才写 hreflang。 */
function layout({ lang, path, alt, exact = true, canonical, title: pageTitle, description, body, jsonLd, noindex = false, bodyData = '', footer }) {
  const t = T[lang];
  const url = SITE + (canonical ?? path);
  // canonical 指向别页时不写 hreflang（hreflang 只该出现在被收录的那一页）
  const hreflang = exact && !canonical
    ? `<link rel="alternate" hreflang="zh-Hans" href="${esc(SITE + alt.zh)}">\n<link rel="alternate" hreflang="en" href="${esc(SITE + alt.en)}">\n<link rel="alternate" hreflang="x-default" href="${esc(SITE + alt.zh)}">\n`
    : '';
  return `<!doctype html>
<html lang="${t.htmlLang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(pageTitle)}</title>
<meta name="description" content="${esc(description)}">
<meta name="msvalidate.01" content="EFE62ECEA018947B29A9A559E0ED2C27">
${noindex ? '<meta name="robots" content="noindex">\n' : ''}<link rel="canonical" href="${esc(url)}">
${hreflang}<meta property="og:type" content="article">
<meta property="og:site_name" content="${esc(t.siteName)}">
<meta property="og:title" content="${esc(pageTitle)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:locale" content="${lang === 'en' ? 'en_US' : 'zh_CN'}">
<meta property="og:image" content="${esc(SITE + t.ogImage)}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="${OG_W}">
<meta property="og:image:height" content="${OG_H}">
<meta property="og:image:alt" content="${esc(t.ogAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(pageTitle)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${esc(SITE + t.ogImage)}">
<meta name="twitter:image:alt" content="${esc(t.ogAlt)}">
<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#050505" media="(prefers-color-scheme: dark)">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/misans@5.0.0/lib/Normal/MiSansVF.min.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/misans@5.0.0/lib/Devanagari/MiSansDevanagariVF.min.css">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:ital,wght@0,400;0,700;1,400&family=Amiri+Quran&family=Frank+Ruhl+Libre&display=swap">
<link rel="stylesheet" href="/styles.css">
<script>try{var t=localStorage.getItem('scripture.theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}</script>
${jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>\n` : ''}</head>
<body data-lang="${lang}"${bodyData}>
<header class="site-header">
  <a class="brand" href="${homePath(lang)}"><img class="brand-mark" src="/favicon.svg" alt="" aria-hidden="true" width="32" height="32"><span class="brand-name">${esc(t.siteName)}${t.siteSub ? `<small>${esc(t.siteSub)}</small>` : ''}</span></a>
  <div class="header-actions">
    ${langToggle(lang, alt)}
    <button class="theme-toggle" type="button" data-to-dark="${esc(t.toDark)}" data-to-light="${esc(t.toLight)}" aria-label="${esc(t.toDark)}" title="${esc(t.toDark)}"><span class="icon-moon" aria-hidden="true"></span><span class="icon-sun" aria-hidden="true"></span></button>
    <a class="home-link" href="${MAIN_SITE}/${lang === 'zh' ? 'zh/' : ''}">Eden ↗</a>
  </div>
</header>
<main>
${body}
</main>
<footer class="site-footer">
  <p>${esc(footer ?? t.footer)}</p>
  <p><a href="${MAIN_SITE}/">Eden Tan</a> · <a href="/sitemap.xml">${t.sitemap}</a>${footer ? '' : ` · <a href="${LICENSE_URL}" rel="license">CC BY 4.0</a>`}</p>
</footer>
<script src="/app.js" defer></script>
<script type="module" src="/sync.js"></script>
</body>
</html>
`;
}

function breadcrumbLd(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + path })),
  };
}

// 阅读进度：卡片 / 章节目录带上书的 slug 和每章段数，src/app.js 按本机记下的进度标「读完」「读到一半」
const progressAttrs = (b) =>
  `data-book="${b.slug}" data-verses="${b.chapters.map((ch) => ch.verses.length).join(',')}"${b.chapters[0].no ? ` data-nos="${b.chapters.map((ch) => ch.no).join(',')}"` : ''}`;

// 首页封面墙(xhs-cover-feed 技能):一本书一张「封面」——纯色墨底 + 传统 + 大字书名 + 这本书自己的主题线稿放大出血,
// 封面下面不要卡片框,原文书名、一句简介、章段数自由排。墨色 6 种、版式 4 种、底纹 5 种、比例 6 种,周期互质错开,
// 都按书在全站的顺序 n 取,所以书卡被 app.js 搬到「在读 / 读完了」之后封面不变。
const FEED_RATIOS = ['3 / 4', '4 / 5', '2 / 3', '4 / 5', '3 / 4', '5 / 6'];
// 书名字号按长短分档(单位 cqi = 封面宽度的百分比):中文 2–6 个字放得很大,英文长书名缩小,保证 2:3 的封面里放得下
function titleSize(text, lang) {
  if (lang === 'zh') return text.length <= 3 ? 23 : text.length <= 4 ? 19.5 : text.length <= 5 ? 16 : 13.5;
  return text.length <= 16 ? 12.5 : text.length <= 28 ? 10.5 : text.length <= 44 ? 8.8 : 7.2;
}
const SEAL = { zh: { sa: '梵', pi: '巴', lzh: '文', ar: '阿', grc: '希', he: '来' }, en: { sa: 'SKT', pi: 'PALI', lzh: 'CHN', ar: 'ARAB', grc: 'GRK', he: 'HEB' } };

const nightVars = (tone) => (tone.top ? `--night-top:${tone.top};--night-mid:${tone.mid};--night-low:${tone.low};` : '');
// 会动的封面(src/cover-film/):夜空金线画这本书讲的那一件事,底下一句话说完。画面由 cover-stage.js 画;没有 JS 时显示线稿。
function filmCover(b, lang, n, name, vars) {
  const style = vars.replace(/aspect-ratio:[^;]+/, `aspect-ratio:${n % 2 ? '2 / 3' : '5 / 8'}`); // 比线稿封面高:书名、画面、那一句话各占一段,不叠在一起
  return `<div class="feed-art film" data-film="${b.slug}" data-tone="${b.tradition}" style="${style};${nightVars(bookTone(b, n))}">
        <canvas role="img" aria-label="${esc(T[lang].coverAlt(name))}" width="0" height="0"></canvas>
        <noscript><img class="feed-scene" src="/covers/${b.slug}.svg" alt="" width="380" height="380" loading="lazy"></noscript>
        <div class="feed-copy">
          <span class="feed-no" aria-hidden="true">No.${String(n + 1).padStart(2, '0')}</span>
          <span class="feed-kicker">${esc(TRADITIONS[b.tradition][lang])}</span>
          <h3 class="feed-title">${esc(name)}</h3>
          <span class="feed-line">${lang === 'zh' ? COVERS[b.slug].zh.split(/(?<=[，；])/).map((x) => `<span>${esc(x)}</span>`).join('') : esc(COVERS[b.slug][lang])}</span>
        </div>
      </div>`;
}

const coverStyle = (b, n, name, lang) => { const tone = bookTone(b, n); return `aspect-ratio:${FEED_RATIOS[n % FEED_RATIOS.length]};--cover-bg:${tone.bg};--cover-ink:${tone.ink};--cover-foil:${tone.foil};--title-size:${titleSize(name, lang)}cqi`; };
function bookCard(b, lang, n, pending = false) {
  const t = T[lang];
  const name = pending ? (EN_PENDING[b.slug]?.[0] ?? b.sanskrit) : title(b, lang);
  const blurb = pending ? (EN_PENDING[b.slug]?.[1] ?? '') : summary(b, lang);
  const tail = pending ? 'Chinese edition ↗' : esc(compareLabel(b, lang));
  const style = coverStyle(b, n, name, lang);
  return `<li><a class="feed-item" href="${bookPath(b, pending ? 'zh' : lang)}"${pending ? ' hreflang="zh-Hans"' : ''} ${progressAttrs(b)}>
      ${COVERS[b.slug] ? filmCover(b, lang, n, name, style) : `<div class="feed-art" data-layout="${n % 4}" data-pattern="${n % 5}" style="${style}">
        <img class="feed-scene" src="/covers/${b.slug}.svg" alt="${esc(t.coverAlt(name))}" width="380" height="380" loading="lazy" decoding="async">
        <div class="feed-copy">
          <span class="feed-no" aria-hidden="true">No.${String(n + 1).padStart(2, '0')}</span>
          <span class="feed-kicker">${esc(TRADITIONS[b.tradition][lang])}</span>
          <h3 class="feed-title">${esc(name)}</h3>
          <span class="feed-seal" aria-hidden="true">${SEAL[lang][origCode(b)]}</span>
        </div>
      </div>`}
      <span class="sa-name" lang="${origCode(b)}-Latn">${esc(saName(b, lang))}</span>
      <p>${esc(blurb)}</p>
      <small>${!isSingle(b) ? `${t.chapters(b.chapters.length)} · ` : ''}${t.verses(verseCount(b))} · ${tail}</small>
    </a></li>`;
}

// 首页的两个书架：「在读」在最上面，「读完了」在最下面。构建时是空的、藏着；src/app.js 按本机的阅读进度把书卡搬进来，
// 没读过的留在原来按传统分的组里。编号（01、02…）也由 app.js 按实际显示的组重排。
function shelf(key, label, sub = '') {
  return `<section class="tradition shelf" data-shelf="${key}" hidden>
  <p class="kicker"></p>
  <h2>${esc(label)}${sub ? `<span>${esc(sub)}</span>` : ''}</h2>
  <ul class="book-list"></ul>
</section>`;
}

// 连接我的设备：点了才开的面板，三种样子（没连接 / 扫码进来问一声 / 已连接）由 src/sync.js 切换
function syncDialog(lang) {
  const s = T[lang].sync;
  return `<dialog class="sync" id="sync" aria-label="${esc(s.open)}">
  <form method="dialog" class="sync-bar"><h2>${esc(s.open)}</h2><button class="guide-close" aria-label="${esc(s.close)}"><span aria-hidden="true">×</span></button></form>
  <div data-sync-off>
    <p>${esc(s.intro)}</p>
    <button class="sync-main" type="button" data-sync-start>${esc(s.start)}</button>
    <form class="sync-join" data-sync-join>
      <label for="sync-input">${esc(s.have)}</label>
      <div><input id="sync-input" data-sync-input autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXXX-XXXXX-…"><button type="submit">${esc(s.join)}</button></div>
      <p class="sync-error" data-sync-error role="alert" hidden>${esc(s.bad)}</p>
    </form>
  </div>
  <div data-sync-invite hidden>
    <p>${esc(s.invite)}</p>
    <button class="sync-main" type="button" data-sync-accept>${esc(s.accept)}</button>
  </div>
  <div data-sync-on hidden>
    <p class="sync-status" data-sync-status role="status" data-ok="${esc(s.ok)}" data-wait="${esc(s.wait)}" data-fail="${esc(s.fail)}"></p>
    <div class="sync-qr" data-sync-qr data-label="${esc(s.qr)}"></div>
    <p>${esc(s.how)}</p>
    <p class="sync-code" data-sync-code></p>
    <p class="sync-note">${esc(s.note)}</p>
    <div class="sync-actions"><button type="button" data-sync-copy data-label="${esc(s.copy)}" data-done="${esc(s.copied)}">${esc(s.copy)}</button><button type="button" data-sync-leave>${esc(s.leave)}</button></div>
  </div>
</dialog>`;
}

// 首页的分类条：点一个传统只看那一类（src/app.js）；没有 JS 时就是跳到那一段的链接
function categoryNav(groups, total, lang) {
  const t = T[lang];
  return `<nav class="cats" id="all" aria-label="${esc(t.catsLabel)}">
  <a href="#all" data-cat="" aria-current="true">${t.catAll}<span>${total}</span></a>
  ${groups.map(([key, label, list]) => `<a href="#${key}" data-cat="${key}">${esc(label[lang])}<span>${list.length}</span></a>`).join('\n  ')}
</nav>`;
}

// 一个传统：标题下面是各小组的目录，再下面一组一段。app.js 在「全部」里每个传统只摆几本，点进来才摊开全部。
function traditionSection([key, label, list], gi, books, lang) {
  const t = T[lang];
  const note = (x) => (lang === 'en' ? x.noteEn : x.noteZh);
  const subs = GROUPS[key].map((g) => [g, list.filter((b) => g.books.includes(b.slug))]).filter(([, l]) => l.length);
  const cards = (l) => `<ul class="book-list">
    ${l.map((b) => bookCard(b, lang, books.indexOf(b))).join('\n    ')}
  </ul>`;
  const named = subs.length > 1;
  return `
<section class="tradition" id="${key}" data-tradition="${key}">
  <p class="kicker">${String(gi + 1).padStart(2, '0')}</p>
  <h2>${esc(label[lang])}<span>${esc(note(label))}</span></h2>
  ${named ? `<p class="sub-nav">${subs.map(([g, l]) => `<a href="#${key}-${g.key}">${esc(g[lang])}<span>${l.length}</span></a>`).join('')}</p>` : ''}
  ${subs.map(([g, l]) => `<div class="sub-group" id="${key}-${g.key}">
  ${named ? `<h3 class="sub-title">${esc(g[lang])}<span>${esc(note(g))}</span></h3>` : ''}
  ${cards(l)}
  </div>`).join('\n  ')}
  <a class="see-all" href="#${key}" data-see-all hidden>${t.seeAll(list.length)}</a>
  <a class="see-all" href="#all" data-back-all hidden>${t.backAll}</a>
</section>`;
}

/** 首页「看故事」：配了画面的故事版，一个故事一张会动的卡（src/story-cards.js 画），点进去直接是故事版。英文版只排已经有英文故事版的 */
function storyShelf(books, lang) {
  const list = lang === 'zh' ? STORIES : STORIES.filter((x) => x.en).map((x) => ({ ...x, ...x.en }));
  if (!list.length) return '';
  // 宽屏一行三张；剩一两张凑不满时，前面几张放大成一行两张，最后一行就不会空着
  const big = [0, 4, 2][list.length % 3];
  const cards = list.map((x, k0) => {
    const b = books.find((y) => y.slug === x.slug);
    const i = b?.chapters.findIndex((_, k) => chNo(b, k) === x.no) ?? -1;
    if (i < 0 || !(lang === 'zh' ? retellOf : retellEnOf)(b, b.chapters[i]) || !FILMS[x.pic[0]]?.[x.pic[1]]) throw new Error(`首页故事卡「${x.title}」对不上章节或画面`);
    return `<li${k0 < big ? ' class="big"' : ''}><a class="story-card" href="${chapterPath(b, i, lang)}#retell">
      <span class="story-pic" data-film="${x.pic[0]}" data-beat="${x.pic[1]}" aria-hidden="true"></span>
      <span class="story-from">${esc(x.from)}</span>
      <span class="story-name">${esc(x.title)}</span>
      <span class="story-line">${esc(x.line)}</span>
    </a></li>`;
  });
  return `
<section class="stories">
  <h2>${T[lang].story.shelf}<span>${T[lang].story.shelfSub}</span></h2>
  <ul class="story-list">
    ${cards.join('\n    ')}
  </ul>
</section>
<script type="module" src="/story-cards.js"></script>`;
}

/** 首页首屏与 404：和书里的横幅同一个构件，画面是 src/cover-film/ 里不属于某一本书的那一幕 */
function homeBanner(film, copy) {
  const tone = TONES.buddhism;
  return `<section class="book-banner film home" data-film="${film}" data-tone="buddhism" style="--cover-bg:${tone.bg};--cover-ink:${INK};--cover-foil:${FOIL};${nightVars(tone)}">
  <canvas aria-hidden="true" width="0" height="0"></canvas>
  <div class="banner-copy">
    ${copy}
  </div>
</section>`;
}

function homePage(books, lang) {
  const t = T[lang];
  const shown = lang === 'en' ? books.filter(hasEn) : books;
  const groups = Object.entries(TRADITIONS)
    .map(([key, label]) => [key, label, shown.filter((b) => b.tradition === key)])
    .filter(([, , list]) => list.length);
  const pending = books.filter((b) => !hasEn(b));
  const intro =
    lang === 'en'
      ? `<p class="banner-kicker">Scripture / ${shown.length} classics in English</p>
    <h1>Read the scriptures straight from the original</h1>`
      : `<p class="banner-kicker">梵文 · 巴利文 · 文言 · 希腊文 · 阿拉伯文经典 / ${books.length} 部</p>
    <h1>从原文直接<wbr>读懂经书</h1>`;
  const body = `
${homeBanner('home', `${intro}
    <a class="resume" data-resume hidden></a>
    <div class="banner-tools"><button class="sync-open" type="button" data-sync-open data-off="${esc(t.sync.open)}" data-on="${esc(t.sync.opened)}" hidden>${esc(t.sync.open)}</button>
    <button class="sync-open" type="button" data-covers-toggle data-stop="${esc(t.coversStop)}" data-play="${esc(t.coversPlay)}" hidden></button></div>`)}
${storyShelf(books, lang)}
${categoryNav(groups, shown.length, lang)}
${shelf('reading', t.shelfReading, t.shelfReadingSub)}
${groups
  .map((g, gi) => traditionSection(g, gi, books, lang))
  .join('\n')}${
    lang === 'en' && pending.length
      ? `
<section class="tradition pending">
  <p class="kicker">${String(groups.length + 1).padStart(2, '0')}</p>
  <h2>Chinese only for now</h2>
  <p class="meta">English translations of these are in progress. For now each opens the Chinese edition.</p>
  <ul class="book-list">
    ${pending
      .map((b) => bookCard(b, lang, books.indexOf(b), true))
      .join('\n    ')}
  </ul>
</section>`
      : ''
  }
${shelf('done', t.shelfDone)}
${syncDialog(lang)}
<script type="module" src="/cover-stage.js"></script>`;
  return layout({
    lang,
    path: homePath(lang),
    alt: { zh: '/', en: '/en/' },
    title:
      lang === 'en'
        ? `${t.siteName}: Heart Sutra, Bhagavad Gita`
        : `${t.siteName}：心经、金刚经、大悲咒等 ${books.length} 部原文对照`,
    description:
      lang === 'en'
        ? `${books.length} classics translated straight from Sanskrit, Pali, Classical Chinese, Greek and Arabic into plain English: Heart Sutra, Bhagavad Gita, Tao Te Ching and more.`
        : `${books.length} 部经典的白话直译，从梵文、巴利文、文言、希腊文、阿拉伯文原文译出，每段对照原文。有心经、金刚经、大悲咒、法句经、薄伽梵歌、道德经等。`,
    body,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: t.siteName,
      alternateName: t.siteSub,
      url: SITE + homePath(lang),
      inLanguage: langs(lang),
      author: { '@type': 'Person', name: 'Eden Tan', url: MAIN_SITE + '/' },
      license: LICENSE_URL,
    },
  });
}

// 书页的首屏横幅：和首页封面同一张「封面」（同一种夜色、同一幕动画），横着铺开，演一遍就停。进了书里还认得出是哪一本。
// 这一页其余的点缀(段号圆章、古译的译者签、梵文栏的金线、阅读进度条、下一章卡)也用这本书的三种颜色，变量挂在 .book-page 上。
const bookN = (b) => BOOK_ORDER.indexOf(b.slug);
const toneVars = (b) => {
  const tone = bookTone(b, bookN(b));
  return `--cover-bg:${tone.bg};--cover-ink:${tone.ink};--cover-foil:${tone.foil};${nightVars(tone)}`;
};
function bookBanner(b, lang, { heading, sub = '', meta, compact = false, small }) {
  const n = bookN(b);
  const line = `<img class="banner-scene" src="/covers/${b.slug}.svg" alt="" aria-hidden="true" width="380" height="380" decoding="async">`;
  const film = COVERS[b.slug];
  return `<section class="book-banner${compact ? ' compact' : ''}${film ? ' film' : ''}" ${film ? `data-film="${b.slug}" data-tone="${b.tradition}"` : `data-pattern="${n % 5}"`}>
  ${film ? `<canvas aria-hidden="true" width="0" height="0"></canvas><noscript>${line}</noscript><script type="module" src="/cover-stage.js"></script>` : line}
  <div class="banner-copy">
    <p class="banner-kicker">${esc(TRADITIONS[b.tradition][lang])}<span aria-hidden="true"> · No.${String(n + 1).padStart(2, '0')}</span></p>
    <h1>${esc(heading)}${small ? `<span>${esc(small)}</span>` : `<span lang="${origCode(b)}-Latn">${esc(saName(b, lang))}</span>`}</h1>
    ${sub ? `<p class="banner-sub">${esc(sub)}</p>` : ''}
    <p class="banner-meta">${meta}</p>
  </div>
</section>`;
}

// 一页在另一种语言里的对应路径；书没有英译时，中文页的 EN 指向英文首页。
const bookAlt = (b) => ({ zh: bookPath(b, 'zh'), en: hasEn(b) ? bookPath(b, 'en') : '/en/' });
const chapterAlt = (b, i) => ({ zh: chapterPath(b, i, 'zh'), en: hasEn(b) ? chapterPath(b, i, 'en') : '/en/' });

function bookIndexPage(b, lang) {
  const t = T[lang];
  const tradition = TRADITIONS[b.tradition][lang];
  const body = `
<div class="book-page" style="${toneVars(b)}">
<nav class="crumbs" aria-label="breadcrumb"><a href="${homePath(lang)}">${t.home}</a> / ${esc(tradition)}</nav>
${bookBanner(b, lang, { heading: title(b, lang), sub: summary(b, lang), meta: `${t.chapters(b.chapters.length)} · ${t.verses(verseCount(b))} · ${esc(compareLabel(b, lang))}` })}${primerSection(b, lang)}
<ol class="chapter-list">
  ${b.chapters
    .map((ch, i) => {
      return `<li><a href="${chapterPath(b, i, lang)}" data-book="${b.slug}" data-ch="${chNo(b, i) - 1}" data-verses="${ch.verses.length}"><span class="ch-no" aria-hidden="true">${String(chNo(b, i)).padStart(2, '0')}</span><strong>${esc(chTitle(ch, lang))}</strong><span>${t.verses(ch.verses.length)}</span></a></li>`;
    })
    .join('\n  ')}
</ol>${compareSection(b, lang)}${sourceNote(b, lang)}
</div>`;
  return layout({
    lang,
    path: bookPath(b, lang),
    alt: bookAlt(b),
    exact: hasEn(b),
    title: bookTitle(b, lang),
    description: bookDescription(b, lang),
    body,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Book',
          name: title(b, lang),
          alternateName: saName(b, lang),
          url: SITE + bookPath(b, lang),
          inLanguage: langs(lang, b),
          license: LICENSE_URL,
          hasPart: b.chapters.map((ch, i) => ({ '@type': 'Chapter', name: chTitle(ch, lang), url: SITE + chapterPath(b, i, lang) })),
        },
        breadcrumbLd([[t.siteName, homePath(lang)], [title(b, lang), bookPath(b, lang)]]),
      ],
    },
  });
}

// 三语对照注：英文版挂在英文下面（显示英文），中文版挂在白话下面（显示中文）
function cmpHtml(v, lang) {
  const cmp = v.en?.cmp ?? [];
  if (!cmp.length) return '';
  const note = (n) => (lang === 'en' && n.en ? [n.en, 'en'] : [n.note, 'zh-Hans']);
  return `
      <details class="notes cmp"><summary>${T[lang].cmpLabel(cmp.length)}</summary><dl>${cmp
    .map((n) => {
      const [text, l] = note(n);
      return `<dt>${esc(n.w)}</dt><dd lang="${l}">${esc(text)}</dd>`;
    })
    .join('')}</dl></details>`;
}

function enHtml(v, lang) {
  if (!v.en) return '';
  return `
    <div class="col en" data-col="en">
      <p class="en-text" lang="en">${esc(v.en.text)}</p>${cmpHtml(v, lang)}
    </div>`;
}

function oldHtml(v) {
  if (!v.old) return '';
  return `
    <div class="col old" data-col="old">
      ${v.old.text ? `<p class="old-text"><span class="who">${esc(v.old.who ?? '古译')}</span>${esc(v.old.text)}</p>` : ''}
      ${v.old.plain ? `<p class="old-plain">${esc(v.old.plain)}</p>` : ''}
      ${
        v.old.notes?.length
          ? `<details class="notes"${v.old.text ? '' : ' open'}><summary>注 ${v.old.notes.length}</summary><dl>${v.old.notes
              .map((n) => `<dt>${esc(n.w)}</dt><dd>${esc(n.note)}</dd>`)
              .join('')}</dl></details>`
          : ''
      }
    </div>`;
}

function verseHtml(v, j, lang, b, seen) {
  const t = T[lang];
  const zh = `
    <div class="col zh" data-col="zh">
      <p class="zh-text">${seen ? namesHtml(b, v.zh, v.en?.text ?? '', seen, esc) : esc(v.zh)}</p>${cmpHtml(v, lang)}
    </div>`;
  // 中文版：白话（下挂三语对照）→ 古译 → 梵文，不放英文；英文版：英文（下挂三语对照）→ 梵文，不放中文栏
  const sa = `
    <div class="col sa" data-col="sa" data-label="${esc(orig(b, lang))}">
      <p class="${isHan(b) ? 'han' : 'deva'}" lang="${origCode(b)}"${isRtl(b) ? ' dir="rtl"' : ''}>${esc(v.sa.text)}</p>${v.sa.tr ? `
      <p class="iast" lang="${origCode(b)}-Latn">${esc(v.sa.tr)}</p>` : ''}
    </div>`;
  const cols = lang === 'en' ? [enHtml(v, lang), sa] : [zh, oldHtml(v), sa];
  return `
  <li class="verse" id="v${j + 1}">
    <a class="num" href="#v${j + 1}" aria-label="${t.verseLabel(j + 1)}">${j + 1}</a>${cols.join('')}
  </li>`;
}

// 底本署名：原文电子录文与古译电子本各自的来源和授权（只在中文版显示；来源名是中文写的，英文版有了英译再补英文写法）
function sourceNote(b, lang, ch) {
  if (!b.source) return '';
  if (lang === 'en') {
    const o = b.source.orig;
    if (!o) return '';
    return `\n<p class="meta source-note">${esc(orig(b, 'en'))} source: <a href="${esc(o.url)}" rel="noopener">${esc(o.en ?? o.name)}</a> (${esc(o.licenseEn ?? o.license)}). This site’s English and notes are CC BY 4.0; the source text keeps its own license.</p>`;
  }
  const one = (label, src) =>
    src ? `${label}：<a href="${esc(src.url)}" rel="noopener">${esc(src.name)}</a>（${esc(src.license)}）` : '';
  const parts = [one(`${orig(b, 'zh')}底本`, b.source.orig), ch && !ch.verses.some((v) => v.old) ? '' : one(b.source.old?.label ?? '古译', b.source.old)].filter(Boolean);
  return `\n<p class="meta source-note">${parts.join('；')}。本站白话与注释以 CC BY 4.0 授权，底本按各自来源的授权使用。</p>`;
}

// 搜索结果里那两行：先说这一页给你什么（原文、白话、哪位古译、几段），再补一句内容（单章书用简介，多章书用这一章的开头）。
// 以前直接截第一段经文，「嗡！礼敬……」看不出这页是干什么的。
export function chapterDescription(b, i, lang) {
  const ch = b.chapters[i];
  const single = isSingle(b);
  const n = ch.verses.length;
  if (lang === 'en') {
    const name = single ? enSearchName(b) : `${enSearchName(b)}, ${ch.en.split(' · ')[0]}`;
    const lead = `${name} in ${orig(b, 'en')} and plain English, passage by passage.`;
    const tail = single ? b.en.summary : (ch.enIntro ?? `Opens: “${ch.verses[0].en.text}”`);
    return clip(`${lead} ${tail}`, 160);
  }
  const name = single ? `《${b.title}》` : `《${b.title}》${ch.title}：`;
  const old = b.oldTranslator ? `，对照${b.oldTranslator}译本` : '';
  const lead = isHan(b) ? `${name}文言原文逐段译成白话，共 ${n} 段。` : `${name}${orig(b, 'zh')}原文逐段直译成白话${old}，共 ${n} 段，附${ownScript(b) ? '' : '天城体与'}罗马转写。`;
  const tail = single ? b.summary : (ch.intro ?? `开头：${ch.verses[0].zh}`);
  // 单章书整部就这一页，按显示宽度截；多章书的章节页照旧（道德经正在试标题，这段时间不动它们）
  return single ? clipWidth(lead + tail, 160) : clip(lead + tail, 140);
}

// 边读边看（用户 2026-12-22 定，古兰经）：translations/film/<slug>.json = { 章号: [[从第几节开始, 母题], …] }，母题在 src/panel-film/，并排两个写 a+b。
const WATCH_DIR = join(ROOT, 'translations/film');
const watchCache = new Map();
export function watchOf(b, ch) {
  if (!watchCache.has(b.slug)) { const f = join(WATCH_DIR, `${b.slug}.json`); watchCache.set(b.slug, existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : {}); }
  const no = chNo(b, b.chapters.indexOf(ch)), stops = watchCache.get(b.slug)[no];
  if (!stops) return null;
  const bad = checkStops(stops, ch.verses.length);
  if (bad) throw new Error(`${b.slug} 第 ${no} 章「边读边看」：${bad}`);
  return stops;
}
/** 查一章的站：从第 1 节开始、往后排、母题都有、相邻两站不重样、一站不超过 9 节。没问题返回 '' */
export function checkStops(stops, count) {
  if (stops[0]?.[0] !== 1) return '第一站要从第 1 节开始';
  for (const [i, [from, name]] of stops.entries()) {
    if (from > count || (i && from <= stops[i - 1][0])) return `第 ${from} 节的顺序不对（这一章 ${count} 节）`;
    for (const x of name.split('+')) if (!STOP_NAMES.includes(x)) return `没有这个母题 ${x}`;
    if (name.split('+').length > 2) return `第 ${from} 节：一站最多并排两个`;
    if (i && name === stops[i - 1][1]) return `第 ${from} 节和前一站一样，画面不会动`;
    if ((stops[i + 1]?.[0] ?? count + 1) - from > 9) return `第 ${from} 节这一站太长，超过 9 节`;
  }
  return '';
}

// 「一图看懂」:一章一张大图(scripts/panels.mjs)。这一章的几个重点站在同一条地平线上,一条金色的路从左走到右;
// 图里不写字,路上每一站的点数对应图下面的第几条说明。宽屏一行排开,手机换成两行的那一张。
function storyHtml(ch, lang, tradition) {
  if (!ch.points?.length) return '';
  if (lang === 'en' && !ch.enPoints) return '';
  const icons = ch.points.map((pt) => pt.icon);
  const text = (pt, k) => (lang === 'en' ? ch.enPoints[k] : pt.text);
  return `<section class="story" aria-label="${T[lang].storyLabel}">
  <p class="kicker">${T[lang].storyLabel}</p>
  <script type="module" src="/panel-stage.js"></script>
  <figure><canvas class="panel-canvas" role="img" aria-label="${esc(ch.points.map(text).join(lang === 'en' ? '; ' : '；'))}" data-tone="${tradition}" data-icons="${icons.join(',')}"></canvas><noscript>${sceneSvg(icons, 'wide')}${sceneSvg(icons, 'tall')}</noscript>
  <figcaption><ol style="--n:${icons.length}">${ch.points.map((pt, k) => `<li><button type="button" class="story-note" data-stop="${k}"><span class="story-no" aria-hidden="true">${k + 1}</span><span>${esc(text(pt, k))}</span></button></li>`).join('')}</ol></figcaption></figure>
</section>\n`;
}

// 故事版（用户 2026-12-11 定）：白话之外另开的一层，读起来像小说；不是译文，不和白话融合。
// 放在 translations/story/<slug>.json：{ chapters: [{ no, scenes: [{ from, to, title, paras: [] }] }] }，一幕对应连着的几节。
// 规矩写在 AGENTS.md「故事版」：情节和对话只用这一章经文里有的，补的背景放圆括号。只有中文版；默认显示白话，点「故事版」才换。
// 英文版在 translations/story/en/<slug>.json，和中文一幕对一幕、一段对一段（画面照中文那份的段落共用），引号里的话出自本站英译。
const STORY_DIR = join(ROOT, 'translations/story');
const storyCache = new Map();
export function retellOf(b, ch) {
  if (!storyCache.has(b.slug)) {
    const f = join(STORY_DIR, `${b.slug}.json`);
    storyCache.set(b.slug, existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : null);
  }
  const scenes = storyCache.get(b.slug)?.chapters.find((c) => c.no === chNo(b, b.chapters.indexOf(ch)))?.scenes; // 章号照网址：没带章号的书（法华经）用第几页
  if (!scenes) return null;
  checkScenes(b, ch, scenes);
  return scenes;
}

/** 这一章是「讲成故事」的写法（有动作、场面、心思），页面上的说明不同 */
const toldOf = (b, ch) => storyCache.get(b.slug)?.chapters.find((c) => c.no === chNo(b, b.chapters.indexOf(ch)))?.told;

/** 英文故事版；没有就返回 null（英文页不出按钮） */
export function retellEnOf(b, ch) {
  const key = `en/${b.slug}`;
  if (!storyCache.has(key)) {
    const f = join(STORY_DIR, `${key}.json`);
    storyCache.set(key, existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : null);
  }
  const scenes = storyCache.get(key)?.chapters.find((c) => c.no === chNo(b, b.chapters.indexOf(ch)))?.scenes;
  if (!scenes) return null;
  checkScenesEn(b, ch, scenes, retellOf(b, ch));
  return scenes;
}

/** 英文故事版的规矩：和中文同样的分幕与段数；“” 里的每一句都在那几节的英译里；没有中文、破折号、直引号 */
export function checkScenesEn(b, ch, scenes, zh) {
  const at = (sc) => `${b.slug} ${chNo(b, b.chapters.indexOf(ch))} 英文故事版 ${sc?.from}–${sc?.to}`;
  const flat = (x) => x.replace(/\([^()]*\)/g, ' ').replace(/[“”"]/g, '').replace(/[‘’]/g, "'").replace(/\s+/g, ' ').toLowerCase();
  if (!zh || zh.length !== scenes.length) throw new Error(`${at()}：幕数要和中文版一样`);
  scenes.forEach((sc, i) => {
    if (sc.from !== zh[i].from || sc.to !== zh[i].to || sc.paras.length !== zh[i].paras.length) throw new Error(`${at(sc)}：起止节号、段数要和中文版一样（中文 ${zh[i].paras.length} 段，英文 ${sc.paras.length} 段）`);
    const plain = flat(ch.verses.slice(sc.from - 1, sc.to).map((v) => v.en?.text ?? '').join(' '));
    for (const p of [sc.title, ...sc.paras]) {
      if (/[\u3400-\u9fff]|—|"/.test(p)) throw new Error(`${at(sc)} 有中文、破折号或直引号：${p.slice(0, 40)}`);
      if ((p.match(/“/g) ?? []).length !== (p.match(/”/g) ?? []).length) throw new Error(`${at(sc)} 引号不成对：${p.slice(0, 40)}`);
      for (const q of p.match(/“[^”]*”/g) ?? []) for (const piece of flat(q).split(/[.!?;]/).map((x) => x.trim().replace(/^,|,$/g, '').trim()).filter((x) => x.length > 1)) if (!plain.includes(piece)) throw new Error(`${at(sc)}：“${piece}” 不在这几节的英译里（对话不许编）`);
    }
  });
}

/** 一章的故事版合不合规矩（不合就抛错）；`scripts/check-story.mjs` 交稿前也用它 */
export function checkScenes(b, ch, scenes) {
  // 每一幕接着上一幕、盖满整章，对话（「」里的话）必须在这几节的白话里找得到
  let next = 1;
  for (const sc of scenes) {
    if (sc.from !== next || sc.to < sc.from) throw new Error(`${b.slug} 第 ${ch.no} 章故事版：第 ${sc.from}–${sc.to} 节这一幕没有接着上一幕`);
    next = sc.to + 1;
    const plain = ch.verses.slice(sc.from - 1, sc.to).map((v) => v.zh.replace(/（[^（）]*）/g, '')).join('').replace(/[「」『』]/g, '');
    for (const p of sc.paras) {
      for (const q of p.match(/「[^」]*」/g) ?? []) {
        for (const piece of q.replace(/[「」『』]/g, '').split(/[。！？]/).map((x) => x.replace(/^，|，$/g, '')).filter((x) => x.length > 1)) { // 引到半句,引号里收一个逗号可以(英文版同一条)
          if (!plain.includes(piece)) throw new Error(`${b.slug} 第 ${ch.no} 章故事版：「${piece}」不在第 ${sc.from}–${sc.to} 节的白话里（对话不许编）`);
        }
      }
    }
  }
  if (next !== ch.verses.length + 1) throw new Error(`${b.slug} 第 ${ch.no} 章故事版只写到第 ${next - 1} 节，这一章有 ${ch.verses.length} 节`);
  for (const sc of scenes) {
    if (!sc.title || !sc.paras?.length) throw new Error(`${b.slug} 第 ${ch.no} 章故事版：第 ${sc.from}–${sc.to} 节这一幕缺标题或正文`);
    for (const p of sc.paras) {
      if (/[A-Za-z]{2,}|[—]|\(|\)|[“”"]/.test(p)) throw new Error(`${b.slug} 第 ${ch.no} 章故事版：第 ${sc.from}–${sc.to} 节有英文、破折号、半角括号或弯引号：${p.slice(0, 30)}`);
      if ((p.match(/「/g) ?? []).length !== (p.match(/」/g) ?? []).length) throw new Error(`${b.slug} 第 ${ch.no} 章故事版：第 ${sc.from}–${sc.to} 节引号不成对：${p.slice(0, 30)}`);
    }
  }
}

/** 这一章故事版有没有「跟着字走的画面」；有就核对每一刻都只对上一段、先后一致，返回「第几幕第几段 → 第几刻」 */
export function filmOf(b, ch, scenes) {
  const id = `${b.slug}-${chNo(b, b.chapters.indexOf(ch))}`;
  const beats = FILMS[id];
  if (!beats) return null;
  const paras = scenes.flatMap((sc, i) => sc.paras.map((p, j) => [`${i}.${j}`, p]));
  const marks = new Map();
  let last = -1;
  beats.forEach((bt, n) => {
    const hits = paras.flatMap(([, p], k) => (p.includes(bt.at) ? [k] : []));
    if (hits.length !== 1 || hits[0] <= last) throw new Error(`${id} 第 ${n} 刻「${bt.at}」要正好对上一段、而且排在上一刻后面（现在对上 ${hits.length} 段）`);
    last = hits[0];
    marks.set(paras[last][0], n);
  });
  return { id, marks };
}

// 故事版的漫画写法（src/story-comic.json 里登记的章才用）：一段一格。旁白放框里，对白放气泡，（）里的背景用小字；字一个不少。
// 音效字和要读者动手的格子按中文正文那几个字指定，对不上就报错。
const COMICS = JSON.parse(readFileSync(join(ROOT, 'src/story-comic.json'), 'utf8'));
function comicHtml(b, ch, scenes, lang, film, text) {
  const t = T[lang].story, L = lang === 'zh' ? 0 : 1, conf = COMICS[film.id], beats = FILMS[film.id];
  const zh = retellOf(b, ch), all = comicPieces(conf, zh, scenes, lang);
  const byBeat = (o = {}) => new Map(Object.entries(o).map(([at, v]) => {
    const hits = zh.flatMap((sc, i) => sc.paras.flatMap((p, j) => (p.includes(at) ? [film.marks.get(`${i}.${j}`)] : [])));
    if (hits.length !== 1 || hits[0] === undefined) throw new Error(`${film.id} 漫画里的「${at}」要正好对上一段、而且那段有自己的一刻`);
    return [hits[0], v];
  }));
  const sfx = byBeat(conf.sfx), hand = byBeat(conf.hand), brief = lang === 'zh' ? 30 : 62;
  const scene = (sc, i) => {
    // 没有自己那一刻的段落，跟在上一格里；一幕开头的就放进下一格
    const pans = [];
    let wait = [];
    sc.paras.forEach((p, j) => {
      const n = film.marks.get(`${i}.${j}`), x = [p, `${i}.${j}`];
      if (n !== undefined) { pans.push({ n, paras: [...wait, x] }); wait = []; } else if (pans.length) pans.at(-1).paras.push(x); else wait.push(x);
    });
    if (wait.length) throw new Error(`${film.id} 这一幕没有一格画面：${sc.title}`);
    // 两格都短、都不用动手才并排
    const small = (x) => x && x.paras.length === 1 && x.paras[0][0].length <= brief && !hand.has(x.n) && !sfx.has(x.n);
    for (let k = 0; k < pans.length; k++) if (small(pans[k]) && small(pans[k + 1])) { pans[k].half = pans[k + 1].half = true; k += 2; }
    return `
  <section class="retell-scene comic-act">
    <h2 class="comic-title">${esc(sc.title)}</h2>${pans.map((x) => {
      const parts = x.paras.flatMap(([, at]) => all.get(at)), h = hand.get(x.n);
      const note = (q) => (q.note ? `<small>${text(sc, q.note)}</small>` : '');
      const box = (q, cls = '') => (q.say ? `<p class="pan-say"><b>${text(sc, q.who)}</b>${text(sc, q.say)}${note(q)}</p>` : `<p class="pan-cap${cls}">${text(sc, q.cap)}${note(q)}</p>`);
      // 画面上面只放一个旁白框；从第一句对白起、或第二段起，照原来的先后排在画面下面
      const top = parts[0].cap ? 1 : 0;
      const caps = parts.slice(0, top).map((q) => box(q)).join(''), says = parts.slice(top).map((q) => box(q, ' after')).join('');
      return `
    <div class="pan${x.half ? ' half' : ''}" data-beat="${x.n}">${caps}
      <div class="pan-pic"><canvas aria-hidden="true"></canvas>${sfx.has(x.n) ? `<span class="pan-sfx" aria-hidden="true">${esc(sfx.get(x.n)[L])}</span>` : ''}${h ? `<button type="button" class="pan-tip" data-do="${h.do}"${h.n ? ` data-n="${h.n}"` : ''}${h.after ? ` data-after="${esc(h.after[L])}"` : ''}><span>${esc(h.tip[L])}</span>${h.do === 'none' ? '' : '<i aria-hidden="true"></i>'}</button>` : ''}</div>${says}
    </div>`;
    }).join('')}
    <a class="retell-ref" href="#v${sc.from}" data-retell-off>${t.ref(sc.from, sc.to)}</a>
  </section>`;
  };
  return `
<article class="retell comic-on" id="retell" aria-label="${t.btn}" hidden>
  <button type="button" class="comic-exit" data-retell-close aria-label="${t.exit}"><span aria-hidden="true">×</span></button>
  <p class="retell-note">${t.comic}</p>
  <div class="comic" data-film="${film.id}">${scenes.map(scene).join('')}
  </div>
</article>
<script type="module" src="/story-comic.js"></script>`;
}

function retellHtml(b, ch, scenes, lang) {
  const t = T[lang].story;
  const film = filmOf(b, ch, retellOf(b, ch)); // 每一刻按中文段落核对；英文同样的位置，直接共用
  const seen = lang === 'zh' && hasNames(b) ? new Set() : null;
  const text = (sc, p) => (seen ? namesHtml(b, p, ch.verses.slice(sc.from - 1, sc.to).map((v) => v.en?.text ?? '').join(' '), seen, esc) : esc(p));
  if (film && COMICS[film.id]) return comicHtml(b, ch, scenes, lang, film, text);
  return `
<article class="retell" id="retell" aria-label="${t.btn}" hidden>${film ? `
  <div class="retell-stage" data-film="${film.id}" role="img" aria-label="${esc(t.stage)}"><canvas aria-hidden="true"></canvas></div>
  <button type="button" class="retell-exit" aria-label="${t.exit}"><span aria-hidden="true">×</span></button>` : ''}
  <p class="retell-note">${toldOf(b, ch) ? t.told : t.note}</p>${scenes
    .map(
      (sc, i) => `
  <section class="retell-scene">
    <h2 class="retell-title">${esc(sc.title)}</h2>${sc.paras.map((p, j) => `
    <p${film?.marks.has(`${i}.${j}`) ? ` data-beat="${film.marks.get(`${i}.${j}`)}"` : ''}>${text(sc, p)}</p>`).join('')}
    <a class="retell-ref" href="#v${sc.from}" data-retell-off>${t.ref(sc.from, sc.to)}</a>
  </section>`,
    )
    .join('')}
</article>${film ? '\n<script type="module" src="/story-stage.js"></script>' : ''}`;
}

function chapterPage(b, i, lang) {
  const t = T[lang];
  const ch = b.chapters[i];
  const single = isSingle(b);
  const prev = b.chapters[i - 1];
  const next = b.chapters[i + 1];
  // H1 章名大、经名小字（单章书照旧是经名 + 原文书名）
  const heading = single ? title(b, lang) : chTitle(ch, lang);
  const hasOld = ch.verses.some((v) => v.old);
  const chWho = chapterTranslator(b, ch);
  const oldLabel = b.oldTranslator ? `${b.oldTranslator}古译` : chWho ? `${chWho}旧译` : '注';
  const btn = {
    zh: lang === 'zh' ? '<button type="button" data-toggle="zh" aria-pressed="true">白话直译</button>' : '',
    en: lang === 'en' ? '<button type="button" data-toggle="en" aria-pressed="true">English</button>' : '',
    old: hasOld && lang === 'zh' ? `<button type="button" data-toggle="old" aria-pressed="true">${esc(oldLabel)}</button>` : '',
    sa: `<button type="button" data-toggle="sa" aria-pressed="true">${esc(orig(b, lang))}</button>`,
  };
  // 人名、地名带英文(只有圣经、古兰经的中文版):默认每章第一次出现带括号里的英文,点「英文名」全部换成英文
  const seen = lang === 'zh' && hasNames(b) ? new Set() : null;
  // 经文先排出来：这一章一个名字都没标到（如创世记第 1 章）就不放「英文名」按钮，免得点了没反应
  const versesHtml = ch.verses.map((v, j) => verseHtml(v, j, lang, b, seen)).join('');
  const namesBtn = seen && versesHtml.includes('class="nm') ? '\n  <button type="button" class="names-toggle" data-names aria-pressed="false">英文名</button>' : '';
  const scenes = lang === 'zh' ? retellOf(b, ch) : retellEnOf(b, ch);
  const stops = watchOf(b, ch);
  const watchBtn = stops ? `\n  <button type="button" class="watch-toggle" data-watch aria-pressed="false" hidden>${t.watch[0]}</button>` : '';
  const retellBtn = scenes ? '\n  <button type="button" class="retell-toggle" data-retell aria-pressed="false">' + t.story.btn + '</button>' : '';
  const order = lang === 'en' ? ['en', 'sa', 'zh', 'old'] : ['zh', 'en', 'old', 'sa'];
  const sub = single ? summary(b, lang) : '';
  const chIntro = lang === 'en' ? ch.enIntro : ch.intro;
  // 导读不放在经文前面（用户 2026-11-27：读书要沉浸、要顺，这些不要影响读书感受）：
  // 「这一章在讲什么」和「读之前先知道这几件事」收进一张侧边面板，工具条上的「导读」按钮点了才出来。
  const showIntro = !single && chIntro;
  const guide = showIntro || b.primer
    ? `
<dialog class="guide" id="guide" aria-label="${t.guideBtn}">
  <div class="guide-sheet">
    <form method="dialog" class="guide-bar"><p class="guide-title">${t.guideBtn}</p><button class="guide-close" aria-label="${t.guideClose}"><span aria-hidden="true">×</span></button></form>${showIntro ? `
    <section class="guide-intro"><p class="ch-intro-label">${t.introLabel}</p><p class="ch-intro-text">${esc(chIntro)}</p></section>` : ''}${b.primer ? primerSection(b, lang, 0) : ''}
  </div>
</dialog>`
    : '';
  const guideBtn = guide ? `\n  <a class="guide-open" href="#guide" data-guide>${t.guideBtn}</a>` : '';
  const end = next
    ? [t.nextCh, chTitle(next, lang), chapterPath(b, i + 1, lang), ' rel="next"']
    : single
      ? [t.endHome[0], t.endHome[1], homePath(lang), '']
      : [t.endToc[0], t.endToc[1], bookPath(b, lang), ''];
  const body = `
<div class="book-page" style="${toneVars(b)}">
<nav class="crumbs" aria-label="breadcrumb"><a href="${homePath(lang)}">${t.home}</a> / ${single ? esc(title(b, lang)) : `<a href="${bookPath(b, lang)}">${esc(title(b, lang))}</a> / ${esc(chTitle(ch, lang))}`}</nav>
${bookBanner(b, lang, { heading, sub, meta: `${t.verses(ch.verses.length)} · ${esc(compareLabel(b, lang, ch))}`, compact: true, small: single ? undefined : title(b, lang) })}
${single ? '' : `<p class="whole-book"><a href="${bookPath(b, lang)}">${esc(t.wholeBook(lang === 'en' ? enSearchName(b) : b.title))}</a></p>
`}${storyHtml(ch, lang, b.tradition)}${stops ? `<button type="button" class="watch-start" data-watch data-watch-start aria-pressed="false" hidden>${t.watch[1]}</button>
` : ''}<div class="col-toggle" role="group" aria-label="${t.cols}">
  ${order.map((k) => btn[k]).filter(Boolean).join('\n  ')}${retellBtn}${watchBtn}${namesBtn}${guideBtn}
  <span class="read-count" aria-label="${t.position}" hidden></span>
  <span class="read-bar" aria-hidden="true"></span>
</div>
<div class="read-grid">${scenes ? retellHtml(b, ch, scenes, lang) : ''}${stops ? `
<div class="verse-stage retell-stage" data-tone="${b.tradition}" data-stops="${stops.map((x) => x.join(':')).join(' ')}" hidden><canvas role="img" aria-label="${t.watch[2]}"></canvas></div>
<button type="button" class="verse-exit" data-watch aria-label="${t.watch[3]}" hidden>×</button>
<script type="module" src="/verse-stage.js"></script>` : ''}
<ol class="verses">${versesHtml}
</ol>
</div>${fullOrigSection(b, lang)}${single ? compareSection(b, lang) : ''}${sourceNote(b, lang, ch)}
<nav class="pager">
  <a class="next-card"${end[3]} href="${end[2]}"><span class="next-kicker">${esc(end[0])}</span><span class="next-title">${esc(end[1])}</span></a>
  ${prev ? `<a class="prev-link" rel="prev" href="${chapterPath(b, i - 1, lang)}">← ${t.prevCh} · ${esc(chTitle(prev, lang))}</a>` : ''}
</nav>${guide}
</div>`;
  const crumbs = [[t.siteName, homePath(lang)], [title(b, lang), bookPath(b, lang)]];
  if (!single) crumbs.push([chTitle(ch, lang), chapterPath(b, i, lang)]);
  return layout({
    lang,
    path: chapterPath(b, i, lang),
    alt: chapterAlt(b, i),
    exact: hasEn(b),
    bodyData: ` data-book="${b.slug}" data-ch="${chNo(b, i) - 1}" data-verses="${ch.verses.length}"`,
    canonical: isOpening(b, i) ? bookPath(b, lang) : undefined,
    title: single ? bookTitle(b, lang) : chapterTitle(b, i, lang),
    description: chapterDescription(b, i, lang),
    body,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': single ? 'Book' : 'Chapter',
          name: heading,
          alternateName: saName(b, lang),
          url: SITE + chapterPath(b, i, lang),
          inLanguage: langs(lang, b),
          license: LICENSE_URL,
          ...(single ? {} : { isPartOf: { '@type': 'Book', name: title(b, lang), url: SITE + bookPath(b, lang) } }),
        },
        breadcrumbLd(crumbs),
      ],
    },
  });
}

function write(rel, content) {
  const file = join(OUT, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content);
}

/**
 * 每一章的画面打成一个小文件：画面互相借零件（帐棚、圣殿、牛羊……），原样载入时有的章要连带下载几十个文件、几百 KB。
 * 没装 esbuild（没跑过 npm ci）或本机预览（SKIP_FILM_BUNDLE=1）时跳过，页面照样能看，只是载入多一些。
 */
function bundleFilms() {
  if (process.env.SKIP_FILM_BUNDLE) return;
  let esbuild;
  try {
    esbuild = createRequire(import.meta.url)('esbuild');
  } catch {
    if (process.env.CI) throw new Error('CI 里没有 esbuild：先跑 npm ci');
    return;
  }
  const dir = join(ROOT, 'src/story-film');
  esbuild.buildSync({
    entryPoints: Object.keys(FILMS).map((id) => join(dir, `${id}.js`)),
    outdir: join(OUT, 'story-film'),
    bundle: true,
    minify: true,
    format: 'esm',
    target: 'es2020',
    charset: 'utf8',
    logLevel: 'error',
  });
}

let BOOK_ORDER = [];

export function build() {
  const books = loadBooks();
  BOOK_ORDER = books.map((b) => b.slug);
  rmSync(OUT, { recursive: true, force: true });
  cpSync(join(ROOT, 'src'), OUT, { recursive: true });
  bundleFilms();
  writeCovers(OUT, books);

  const pages = [];
  for (const lang of ['zh', 'en']) {
    pages.push([homePath(lang), homePage(books, lang)]);
    for (const b of books) {
      if (lang === 'en' && !hasEn(b)) continue;
      if (!isSingle(b)) pages.push([bookPath(b, lang), bookIndexPage(b, lang)]);
      b.chapters.forEach((_, i) => pages.push([chapterPath(b, i, lang), chapterPage(b, i, lang), isOpening(b, i)]));
    }
  }
  for (const [path, html] of pages) write(join(path, 'index.html'), html);

  // 小说《第八十扇门》2026-12-22 搬到 lalilulaping.com：旧网址每章留一页，自动跳到新站同一章（GitHub Pages 没有 301）
  for (const { no } of NOVEL_CHAPTERS) {
    write(`door-80/${no}/index.html`, novelMovedPage(no, 'zh'));
    write(`en/door-80/${no}/index.html`, novelMovedPage(no, 'en'));
  }

  // 品牌指南：给做画面、写文字的人看，不收录、站内没有入口
  for (const lang of ['zh', 'en']) {
    const alt = { zh: '/brand/', en: '/en/brand/' };
    const p = brandPage(lang, books, (b) => filmCover(b, lang, bookN(b), title(b, lang), coverStyle(b, bookN(b), title(b, lang), lang)), esc);
    write(join(alt[lang], 'index.html'), layout({ lang, path: alt[lang], alt, title: `${p.title} · ${T[lang].siteName}`, description: p.description, noindex: true, body: p.body }));
  }

  write(
    '404.html',
    layout({
      lang: 'zh',
      path: '/404.html',
      alt: { zh: '/', en: '/en/' },
      exact: false,
      title: `找不到这一页 · Page not found | ${T.zh.siteName}`,
      description: '找不到这一页。',
      noindex: true,
      body: homeBanner('lost', '<h1>找不到这一页<span lang="en">Page not found</span></h1>\n    <p class="banner-tools"><a href="/">回到首页</a><a href="/en/" lang="en">Back to home</a></p>') + '\n<script type="module" src="/cover-stage.js"></script>',
    }),
  );

  // lastmod 只在那一页内容真的变了才更新(上一版 = 线上的 page-index.json,deploy.yml 先抓下来),见 page-index.mjs
  const inSitemap = pages.filter(([, , notInSitemap]) => !notInSitemap);
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kuala_Lumpur' });
  const { index, changed } = pageIndex(inSitemap, loadPrevious(process.env.PREV_PAGE_INDEX), today);
  write('page-index.json', JSON.stringify(index));
  if (process.env.CHANGED_PAGES) writeFileSync(process.env.CHANGED_PAGES, JSON.stringify(changed));
  write(
    'sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${inSitemap
      .map(([p]) => `  <url><loc>${SITE}${p}</loc><lastmod>${index[p][1]}</lastmod></url>`)
      .join('\n')}\n</urlset>\n`,
  );
  write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
  const en = books.filter(hasEn);
  write(
    'llms.txt',
    `# ${T.zh.siteName} / ${T.en.siteName}\n\n> 佛经、印度经典、中国经典与古兰经从梵文、巴利文、文言、阿拉伯文直译成白话中文，逐段对照古代汉译（玄奘、鸠摩罗什等），附原文与罗马转写；另有从原文直译的英文版（/en/），并逐段标出英文、中文、原文的差别。\n> Buddhist, Hindu and Chinese classics and the Quran translated directly from Sanskrit, Pali, Classical Chinese and Arabic into plain Chinese and plain English, passage by passage, with notes on where English, Chinese and the original differ.\n> 授权 / License: 本站译文与注释 CC BY 4.0（注明出处即可使用）; the site's own translations and notes are CC BY 4.0 (${LICENSE_URL}). Sanskrit/Pali texts and classical Chinese translations are public domain; the digital source transcriptions keep their own licenses (credited on each book page). The Arabic Quran text is the Tanzil Project's (https://tanzil.net/, CC BY 3.0), reproduced verbatim.\n\n${books
      .map(
        (b) =>
          `## ${b.title} (${b.sanskrit})${hasEn(b) ? ` — ${b.en.title}` : ''}\n\n${b.summary}\n\n${hasEn(b) ? `${b.en.summary}\n\n` : ''}${b.chapters.map((ch, i) => `- [${ch.title}](${SITE}${chapterPath(b, i)})`).join('\n')}`,
      )
      .join('\n\n')}\n\n# English edition\n\n${en
      .map((b) => `## ${b.en.title} (${b.sanskrit})\n\n${b.chapters.map((ch, i) => `- [${ch.en}](${SITE}${chapterPath(b, i, 'en')})`).join('\n')}`)
      .join('\n\n')}\n`,
  );
  write('CNAME', `${HOST}\n`);
  return pages.map(([p]) => p);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const paths = build();
  console.log(`built ${paths.length} pages -> ${OUT}`);
}
