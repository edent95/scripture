import { COVERS } from '../src/cover-film/index.js';
import { TONES } from '../src/cover-film/tones.js';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readFileSync } from 'node:fs';
import { availableParallelism, tmpdir } from 'node:os';
import { Worker } from 'node:worker_threads';
import { join } from 'node:path';
import { validateBook, loadBooks, mergeEnglish, verseKey } from '../scripts/content.mjs';

process.env.OUT_DIR = mkdtempSync(join(tmpdir(), 'scripture-dist-'));
const OUT = process.env.OUT_DIR;
const { build: buildSite, checkStops, watchOf, bookPath, chapterPath, chNo, isSingle, isOpening, chapterTitle, titleWidth } = await import('../scripts/build.mjs');
// 全站只生成一次，各条检查共用这一份（原来每条各生成一遍，约 30 遍 × 12 秒）。没有哪条检查会改产物。
let built;
const build = () => (built ??= buildSite());
const { GROUPS, groupIndex } = await import('../scripts/groups.mjs');
const { arTranslit } = await import('../scripts/ar-translit.mjs');
const { grcTranslit } = await import('../scripts/grc-translit.mjs');
const { heTranslit } = await import('../scripts/he-translit.mjs');
const { startServer } = await import('../scripts/serve.mjs');
const { iastToDeva } = await import('../scripts/iast-to-deva.mjs');

test('梵文、巴利文、文言、希腊文、阿拉伯文书架三十二部全部通过校验', () => {
  const books = loadBooks();
  assert.equal(books.length, 89);
});

test('罗马转写转天城体：复合词连字符不断开、词间保留半音符、句读转成 । ॥', () => {
  assert.equal(iastToDeva('yogaś cittavṛttinirodhaḥ || 1.2 ||'), 'योगश् चित्तवृत्तिनिरोधः ॥ १.२ ॥');
  assert.equal(iastToDeva('mad-arthe tyakta-jīvitāḥ |'), 'मदर्थे त्यक्तजीविताः ।');
  assert.equal(iastToDeva('sabbe sattā bhavantu sukhitattā'), 'सब्बे सत्ता भवन्तु सुखितत्ता');
  assert.equal(iastToDeva('dhammacakkaṃ'), 'धम्मचक्कं');
  assert.equal(iastToDeva('kāyo’ti', { pali: true }), 'कायो’ति');
  assert.equal(iastToDeva("so 'ham"), 'सो ऽहम्');
});

test('阿拉伯文罗马转写：冠词同化、连读 alif、安拉、长元音、鼻音尾、同化进下一个字母的辅音', () => {
  assert.equal(arTranslit('بِسْمِ اللَّهِ الرَّحْمَـٰنِ الرَّحِيمِ'), 'bismi Allāhi ar-raḥmāni ar-raḥīmi');
  assert.equal(arTranslit('الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ'), 'al-ḥamdu lillāhi rabbi al-ʿālamīna');
  assert.equal(arTranslit('وَالْجِبَالَ أَوْتَادًا'), 'wal-jibāla awtādan');
  assert.equal(arTranslit('لِّلطَّاغِينَ مَآبًا'), 'liṭ-ṭāghīna maʾāban');
  assert.equal(arTranslit('وَإِذَا النُّجُومُ انكَدَرَتْ'), 'waʾidhā an-nujūmu inkadarat');
  assert.equal(arTranslit('وَلَلْآخِرَةُ خَيْرٌ لَّكَ مِنَ الْأُولَىٰ'), 'walal-ʾākhiratu khayrun laka mina al-ʾūlā');
  assert.equal(arTranslit('وَلَا أَنَا عَابِدٌ مَّا عَبَدتُّمْ'), 'walā anā ʿābidun mā ʿabadtum');
  assert.equal(arTranslit('أُولَـٰئِكَ هُمْ خَيْرُ الْبَرِيَّةِ ۖ وَاللَّهُ'), 'ulāʾika hum khayru al-bariyyati wallāhu');
});

test('希腊文罗马转写：粗气号写 h（双元音的也在最前）、鼻音 γ、双元音里的 υ、下标 ι、分音符、标点', () => {
  assert.equal(grcTranslit('Ἀρχὴ τοῦ εὐαγγελίου Ἰησοῦ χριστοῦ.'), 'Archē tou euangeliou Iēsou christou.');
  assert.equal(grcTranslit('ὁ υἱός μου ὁ ἀγαπητός'), 'ho huios mou ho agapētos');
  assert.equal(grcTranslit('οἱ Ἱεροσολυμῖται'), 'hoi Hierosolymitai');
  assert.equal(grcTranslit('ἐν τῷ Ἠσαΐᾳ τῷ προφήτῃ·'), 'en tōi Ēsaïāi tōi prophētēi;');
  assert.equal(grcTranslit('Τί ἐστιν τοῦτο; εὗρον Μωϋσῆς ῥῆμα'), 'Ti estin touto? heuron Mōÿsēs rhēma');
});

test('带章号的书只收了一章时也照多章书排：有目录页，章节页在 /<slug>/<章号>/', () => {
  const one = { slug: 'x', chapters: [{ no: 1 }] };
  assert.equal(isSingle(one), false);
  assert.equal(chapterPath(one, 0), '/x/1/');
  assert.equal(isSingle({ slug: 'x', chapters: [{}] }), true);
});

test('只收了一部分章的书：章号决定网址，章号必须每章都有且递增', () => {
  const book = (nos) => ({
    slug: 'x', tradition: 'islam', origLang: 'ar', title: 'a', sanskrit: 'a', summary: 'a',
    chapters: nos.map((no) => ({ title: 'a', ...(no ? { no } : {}), verses: [{ zh: 'a', sa: { text: 'ا', tr: 'a' } }] })),
  });
  assert.equal(chapterPath(validateBook(book([1, 78]), 'x.json'), 1), '/x/78/');
  assert.equal(chapterPath(validateBook(book([1, 78]), 'x.json'), 1, 'en'), '/en/x/78/');
  assert.throws(() => validateBook(book([1, 0]), 'x.json'), /章号/);
  assert.throws(() => validateBook(book([78, 1]), 'x.json'), /章号/);
});

test('一图看懂：每个母题都画得出来，没有文字节点、没有坏坐标；古兰经每章都有二到四个重点和一张大图', async () => {
  const { PANEL_ICONS, sceneSvg } = await import('../scripts/panels.mjs');
  for (const layout of ['wide', 'tall']) {
    for (let i = 0; i < PANEL_ICONS.length; i += 3) {
      const svg = sceneSvg(PANEL_ICONS.slice(i, i + 3), layout);
      assert.ok(!/NaN|undefined|<text/.test(svg), `${layout} ${PANEL_ICONS.slice(i, i + 3)} 画坏了或带了字`);
    }
  }
  assert.throws(() => sceneSvg(['nope']), /没有这个母题/);
  build();
  const quran = loadBooks().find((b) => b.slug === 'quran');
  // 没背景的人先看的几条：中英条数一样，目录页放在章节列表前面
  assert.ok(quran.primer.zh.length >= 5 && quran.primer.zh.length === quran.primer.en.length, '古兰经要有「读之前先知道这几件事」，中英条数一样');
  for (const lang of ['zh', 'en']) {
    const toc = readFileSync(join(OUT, bookPath(quran, lang), 'index.html'), 'utf8');
    assert.ok(toc.includes('id="primer"') && toc.indexOf('id="primer"') < toc.indexOf('class="chapter-list"'), `古兰经 ${lang} 目录页的导读要在章节列表前面`);
    assert.equal(toc.split('<details').length - 1 >= quran.primer[lang].length, true, `古兰经 ${lang} 目录页导读条数不对`);
  }
  quran.chapters.forEach((ch, i) => {
    assert.ok(ch.points?.length >= 2 && ch.points.length <= 4, `古兰经第 ${ch.no} 章要有二到四个重点`);
    assert.equal(ch.enPoints?.length, ch.points.length, `古兰经第 ${ch.no} 章英文重点条数不对`);
    for (const lang of ['zh', 'en']) {
      const html = readFileSync(join(OUT, chapterPath(quran, i, lang), 'index.html'), 'utf8');
      assert.equal(html.split('class="scene-art scene-art--wide"').length - 1, 1, `第 ${ch.no} 章 ${lang} 缺大图`);
      assert.equal(html.split('class="story-no"').length - 1, ch.points.length, `第 ${ch.no} 章 ${lang} 图下说明条数不对`);
      assert.ok(html.includes('data-guide') && html.includes('<dialog class="guide"'), `第 ${ch.no} 章 ${lang} 缺「导读」按钮或面板`);
    }
  });
});

test('缺梵文罗马转写的段落会被拒绝', () => {
  const bad = {
    slug: 'x',
    tradition: 'buddhism',
    title: 'a',
    sanskrit: 'a',
    summary: 'a',
    chapters: [{ title: 'a', verses: [{ zh: 'a', sa: { text: 'अ', tr: ' ' } }] }],
  };
  assert.throws(() => validateBook(bad, 'x.json'), /sa\.tr/);
});

test('英译：段数或梵文指纹对不上就拒绝', () => {
  const book = () => ({
    slug: 'x',
    chapters: [{ title: 'a', verses: [{ zh: 'a', sa: { text: 'अ', tr: 'a' } }] }],
  });
  const en = (h) => ({ slug: 'x', title: 'X', summary: 'x', compare: ['差别'], chapters: [{ title: 'A', verses: [{ h, en: 'a' }] }] });
  assert.equal(mergeEnglish(book(), en(verseKey({ sa: { tr: 'a' } })), 'x').chapters[0].verses[0].en.text, 'a');
  assert.throws(() => mergeEnglish(book(), en('00000000'), 'x'), /梵文指纹/);
  assert.throws(() => mergeEnglish(book(), { ...en('x'), chapters: [{ title: 'A', verses: [] }] }, 'x'), /段数/);
});

test('构建出每一章的页面、sitemap、CNAME，站内链接都指向存在的页面', () => {
  const paths = build();
  for (const p of paths) assert.ok(existsSync(join(OUT, p, 'index.html')), `缺 ${p}`);
  const sitemap = readFileSync(join(OUT, 'sitemap.xml'), 'utf8');
  for (const p of paths) {
    const self = readFileSync(join(OUT, p, 'index.html'), 'utf8').includes(`<link rel="canonical" href="https://amitofa.com${p}">`);
    // canonical 指向别页的（开经）不进 sitemap，其余每页都要在
    assert.equal(sitemap.includes(`https://amitofa.com${p}</loc>`), self, `${p} 的 sitemap 收录与 canonical 对不上`);
  }
  assert.equal(readFileSync(join(OUT, 'CNAME'), 'utf8').trim(), 'amitofa.com');

  for (const p of paths) {
    const html = readFileSync(join(OUT, p, 'index.html'), 'utf8');
    assert.match(html, /<link rel="canonical" href="https:\/\/amitofa\.com/);
    for (const [, href] of html.matchAll(/href="(\/[^"#]*)"/g)) {
      const target = href.endsWith('/') ? join(OUT, href, 'index.html') : join(OUT, href);
      assert.ok(existsSync(target), `${p} 的链接 ${href} 断了`);
    }
  }
});

test('章节页段数和内容一致：每段都有白话和梵文，没有英文栏，三语对照与古译数和数据一致', () => {
  build();
  for (const b of loadBooks()) {
    b.chapters.forEach((ch, i) => {
      const p = chapterPath(b, i);
      const html = readFileSync(join(OUT, p, 'index.html'), 'utf8');
      const count = (col) => html.split(`data-col="${col}"`).length - 1;
      assert.equal(count('zh'), ch.verses.length, `${p} 白话段数不对`);
      assert.equal(count('sa'), ch.verses.length, `${p} 梵文段数不对`);
      assert.equal(count('old'), ch.verses.filter((v) => v.old).length, `${p} 古译段数不对`);
      assert.equal(count('en'), 0, `${p} 中文版不该有英文栏`);
      assert.equal(html.split('class="notes cmp"').length - 1, ch.verses.filter((v) => v.en?.cmp).length, `${p} 三语对照注数不对`);
    });
  }
});

test('英文版：有英译的书每章都有英文页，段数一致，右上角语言切换指向对应页', () => {
  build();
  for (const b of loadBooks()) {
    b.chapters.forEach((ch, i) => {
      const zh = readFileSync(join(OUT, chapterPath(b, i), 'index.html'), 'utf8');
      if (!b.en) {
        assert.ok(!existsSync(join(OUT, chapterPath(b, i, 'en'), 'index.html')), `${b.slug} 没有英译却生成了英文页`);
        assert.match(zh, /class="lang-option" href="\/en\/"/);
        return;
      }
      const p = chapterPath(b, i, 'en');
      const html = readFileSync(join(OUT, p, 'index.html'), 'utf8');
      assert.match(html, /<html lang="en">/);
      assert.equal(html.split('data-col="en"').length - 1, ch.verses.length, `${p} 英文段数不对`);
      assert.equal(html.split('data-col="zh"').length + html.split('data-col="old"').length - 2, 0, `${p} 英文版不该有中文栏`);
      assert.ok(html.includes(`href="${chapterPath(b, i)}" hreflang="zh-Hans"`), `${p} 切中文没指向对应页`);
      assert.ok(zh.includes(`href="${p}" hreflang="en"`), `${chapterPath(b, i)} 切英文没指向对应页`);
    });
  }
});

test('首页不放使用说明；每页有浅深色切换；书卡与章节页带阅读进度用的数据', () => {
  const books = loadBooks();
  const paths = build();
  const zhHome = readFileSync(join(OUT, 'index.html'), 'utf8');
  const enHome = readFileSync(join(OUT, 'en', 'index.html'), 'utf8');
  assert.ok(!zhHome.includes('点右上角 EN 切换') && !zhHome.includes('每一段先给从梵文直译的白话'), '中文首页还有使用说明');
  assert.ok(!enHome.includes('one click away'), '英文首页还有使用说明');
  for (const p of paths) {
    const html = readFileSync(join(OUT, p, 'index.html'), 'utf8');
    assert.ok(html.includes('class="theme-toggle"'), `${p} 缺浅深色切换`);
    assert.ok(html.indexOf("localStorage.getItem('scripture.theme')") < html.indexOf('<body'), `${p} 主题要在 body 之前套上`);
  }
  for (const b of books) {
    assert.ok(zhHome.includes(`data-book="${b.slug}" data-verses="${b.chapters.map((c) => c.verses.length).join(',')}"`), `首页 ${b.slug} 卡缺进度数据`);
    b.chapters.forEach((ch, i) => {
      const html = readFileSync(join(OUT, chapterPath(b, i), 'index.html'), 'utf8');
      assert.ok(html.includes(`<body data-lang="zh" data-book="${b.slug}" data-ch="${chNo(b, i) - 1}" data-verses="${ch.verses.length}">`), `${chapterPath(b, i)} 缺进度数据`);
    });
  }
});

test('首页有「继续读」按钮位和「在读」「读完了」两个书架（构建时藏着，由 app.js 按本机进度填）；小屏不让页头撑破', () => {
  build();
  for (const [file, reading, done] of [['index.html', '在读', '读完了'], ['en/index.html', 'Reading', 'Finished']]) {
    const html = readFileSync(join(OUT, file), 'utf8');
    assert.equal(html.split('data-resume hidden').length - 1, 1, `${file} 缺继续读按钮位`);
    const at = (key) => html.indexOf(`data-shelf="${key}" hidden`);
    assert.ok(at('reading') > 0 && at('done') > at('reading'), `${file} 缺书架`);
    // 在读在所有书卡前面，读完了在所有书卡后面
    assert.ok(at('reading') < html.indexOf('data-book="') && at('done') > html.lastIndexOf('data-book="'), `${file} 书架位置不对`);
    assert.ok(html.includes(`<h2>${reading}<span>`) && html.includes(`<h2>${done}</h2>`), `${file} 书架标题不对`);
  }
  const js = readFileSync(join(OUT, 'app.js'), 'utf8');
  assert.ok(js.includes("'scripture.last.v1'") && js.includes('--header-h'));
  const css = readFileSync(join(OUT, 'styles.css'), 'utf8');
  assert.ok(css.includes('top: var(--header-h, 64px)'), '栏目开关要跟着页头实际高度贴');
  assert.match(css, /@media \(max-width: 480px\) \{[^}]*\}\s*\.home-link \{ display: none; \}/, '小屏要收掉页头的 Eden 链接');
  assert.ok(css.includes('grid-template-columns: repeat(2, minmax(0, 1fr));') && css.includes('repeat(var(--feed-cols, 2), minmax(0, 1fr))'), '手机上书卡不能被内容撑得比屏幕宽');
});

test('首页封面墙：每本书一张封面（线稿文件存在、墨色与底色一致），相邻两本不撞色不撞版式，英文版封面上没有中文', () => {
  const books = loadBooks();
  build();
  for (const file of ['index.html', 'en/index.html']) {
    const html = readFileSync(join(OUT, file), 'utf8');
    const cards = [...html.matchAll(/data-book="([^"]+)"[^>]*>\s*<div class="feed-art" data-layout="(\d)" data-pattern="(\d)" style="[^"]*--cover-bg:(#[0-9a-f]{6})[^"]*">\s*<img class="feed-scene" src="(\/covers\/[^"]+)"[\s\S]*?<h3 class="feed-title">([^<]+)<\/h3>\s*<span class="feed-seal"[^>]*>([^<]+)</g)];
    assert.equal(cards.length + html.split('class="feed-art film"').length - 1, books.length, `${file} 封面数不对`);
    cards.forEach(([, slug, layout, , bg, src, name, seal], i) => {
      assert.equal(src, `/covers/${slug}.svg`);
      const svg = readFileSync(join(OUT, src), 'utf8');
      assert.ok(svg.includes(`fill="${bg}"`) || !svg.includes('fill="#'), `${slug} 线稿的实心件要用封面底色`);
      assert.ok(svg.includes('non-scaling-stroke') && !svg.includes('<animate'), `${slug} 封面线稿要静止、线宽不随缩放变`);
      const prev = i && books.findIndex((b) => b.slug === slug) - books.findIndex((b) => b.slug === cards[i - 1][1]) === 1;
      if (prev) assert.ok(cards[i - 1][2] !== layout && cards[i - 1][4] !== bg, `${slug} 和前一本撞版式或撞色`);
      if (file.startsWith('en/')) assert.ok(!/[\u4e00-\u9fff]/.test(name + seal), `英文版封面有中文：${name} ${seal}`);
    });
  }
  const js = readFileSync(join(OUT, 'app.js'), 'utf8');
  assert.ok(js.indexOf("dataset.shelved = 'done'") > 0 && js.indexOf("dataset.shelved = 'done'") < js.indexOf("'book-list feed'"), '要先标好在读 / 读完再分列');
});

test('首页分类：每本书只在一个小组里，分类条和小组的数目与实际书数一致，链接都指得到；没分组的新书会报错', () => {
  const books = loadBooks();
  const slugs = Object.values(GROUPS).flat().flatMap((g) => g.books);
  assert.equal(new Set(slugs).size, slugs.length, '有书写进了两个小组');
  assert.throws(() => groupIndex({ slug: 'no-such-book', tradition: 'chinese' }), /groups\.mjs/);
  build();
  for (const file of ['index.html', 'en/index.html']) {
    const html = readFileSync(join(OUT, file), 'utf8');
    assert.ok(html.includes(`<span>${books.length}</span></a>`), `${file} 「全部」的数目不对`);
    for (const key of Object.keys(GROUPS)) {
      const n = books.filter((b) => b.tradition === key).length;
      const section = html.slice(html.indexOf(`<section class="tradition" id="${key}"`)).split('</section>')[0];
      assert.equal(section.split('data-book="').length - 1, n, `${file} ${key} 书数不对`);
      assert.match(html, new RegExp(`data-cat="${key}">[^<]+<span>${n}</span>`), `${file} 分类条 ${key} 数目不对`);
      for (const [, id, count] of section.matchAll(/<a href="#([a-z]+-[a-z]+)">[^<]+<span>(\d+)</g)) {
        const group = section.split(`<div class="sub-group" id="${id}">`)[1]?.split('</div>\n  <div class="sub-group"')[0];
        assert.equal(group?.split('data-book="').length - 1, Number(count), `${file} ${id} 数目不对`);
      }
    }
  }
});

test('会动的封面：每一本都有画面文件、中英各一句话，画得出来；同时动的张数有上限', async () => {
  build();
  const home = readFileSync(join(OUT, 'index.html'), 'utf8'), en = readFileSync(join(OUT, 'en/index.html'), 'utf8');
  const slugs = new Set(loadBooks().map((b) => b.slug));
  const planned = new Set(Object.values(GROUPS).flat().flatMap((x) => x.books));
  assert.deepEqual([...slugs].filter((x) => !COVERS[x]), [], '有书还没画封面：写 src/cover-film/<slug>.js，再登记进 index.js');
  const grad = { addColorStop() {} };
  const g = new Proxy({}, { get: (o, k) => o[k] ?? (/Gradient$/.test(k) ? () => grad : () => {}), set: (o, k, v) => ((o[k] = v), true) });
  for (const [slug, line] of Object.entries(COVERS)) {
    // 还没上线的书可以先画好，写进 groups.mjs 就行
    assert.ok(planned.has(slug), `没有这本书：${slug}`);
    assert.ok(line.zh.length <= 20 && !/—/.test(line.zh + line.en) && !/[\u4e00-\u9fff]/.test(line.en), `${slug} 那一句不合规矩`);
    if (slugs.has(slug)) assert.ok(home.includes(`data-film="${slug}"`) && home.replace(/<\/?span[^>]*>/g, '').includes(line.zh) && en.includes(`data-film="${slug}"`), `${slug} 首页没有用上`);
    const make = (await import(`../src/cover-film/${slug}.js`)).default;
    const film = make(g);
    assert.ok(film.dur <= 8, `${slug} 太长`);
    for (let t = 0; t < film.dur + 1; t += 0.25) { film.step(0.25); film.paint(170, 212); }
    make(g, { still: true }).paint(340, 453);
  }
  assert.match(readFileSync(join(OUT, 'cover-stage.js'), 'utf8'), /wide\.matches \? 2 : 1/);
});

test('同一个传统的封面同一种夜色，六种互不相同；品牌指南两版都有，用的是正在用的封面与颜色', () => {
  build();
  assert.equal(new Set(Object.values(TONES).map((t) => t.bg)).size, Object.keys(GROUPS).length);
  for (const file of ['brand/index.html', 'en/brand/index.html']) {
    const html = readFileSync(join(OUT, file), 'utf8');
    assert.ok(html.includes('noindex') && html.split('data-film="').length === 8, `${file} 封面样张不对`);
    for (const t of Object.values(TONES)) assert.ok(html.includes(t.bg) && html.includes(t.mid), `${file} 缺夜色 ${t.bg}`);
  }
  assert.ok(!readFileSync(join(OUT, 'sitemap.xml'), 'utf8').includes('/brand/'));
});

test('全站一套画风：首页首屏与 404 有自己的一幕，说明图能逐站点亮，旧的薄荷绿 / 橙 / 紫和莲花线稿不再出现', async () => {
  build();
  const read = (f) => readFileSync(join(OUT, f), 'utf8');
  const grad = { addColorStop() {} };
  const g = new Proxy({}, { get: (o, k) => o[k] ?? (/Gradient$/.test(k) ? () => grad : () => {}), set: (o, k, v) => ((o[k] = v), true) });
  for (const [file, film] of [['index.html', 'home'], ['en/index.html', 'home'], ['404.html', 'lost']]) {
    assert.ok(read(file).includes(`data-film="${film}"`) && !read(file).includes('hero-emblem'), `${file} 首屏不对`);
    const f = (await import(`../src/cover-film/${film}.js`)).default(g);
    for (let t = 0; t < f.dur + 1; t += 0.25) { f.step(0.25); f.paint(760, 500); }
  }
  const q = read('quran/112/index.html');
  assert.ok(q.includes('/panel-stage.js') && q.includes('data-icons="one,sunworld,nightstar"') && q.split('data-stop="').length === 4, '说明图的站不对');
  // 会动的母题和线稿的母题名字一致，每个都画得出来
  const { PANEL_ICONS } = await import('../scripts/panels.mjs');
  const { panelFilm } = await import('../src/panel-film/film.js');
  for (let i = 0; i < PANEL_ICONS.length; i += 3) {
    const film = panelFilm(g, PANEL_ICONS.slice(i, i + 3));
    for (let t = 0; t < 16; t += 0.2) { film.step(0.2, 1200, 450); film.paint(1200, 450); }
    assert.equal(film.at, -1, '走完要拉远看全景');
    film.go(0); film.step(0.1, 350, 320); film.paint(350, 320);
  }
  const css = read('styles.css');
  assert.doesNotMatch(css + read('favicon.svg'), /#7bdcb5|#f28c38|#7c5ce0|#c4b5fd/i, '还有旧颜色');
  for (const c of ['.theme-toggle {', '.icon-moon {', '.progress {']) assert.ok(css.includes(c), `样式里少了 ${c}`);
});

test('边读边看：古兰经每一章都排好了画面，中英两页都有按钮和舞台，每个母题走得过去、画得出来', async () => {
  build();
  const quran = loadBooks().find((b) => b.slug === 'quran');
  assert.match(checkStops([[1, 'fire'], [3, 'fire']], 5), /一样/);
  assert.match(checkStops([[1, 'nope']], 5), /没有这个母题/);
  assert.match(checkStops([[2, 'fire']], 5), /第 1 节/);
  quran.chapters.forEach((ch, i) => {
    const stops = watchOf(quran, ch);
    assert.ok(stops, `古兰经第 ${ch.no} 章还没排画面`);
    for (const lang of ['zh', 'en']) {
      const html = readFileSync(join(OUT, chapterPath(quran, i, lang), 'index.html'), 'utf8');
      assert.ok(html.includes('data-watch-start') && html.includes(`data-stops="1:${stops[0][1]}`) && html.indexOf('class="verse-stage') < html.indexOf('class="verses"'), `第 ${ch.no} 章 ${lang} 缺画面`);
    }
  });
  assert.ok(readFileSync(join(OUT, 'verse-stage.js'), 'utf8').includes("classList.add('lit')") && readFileSync(join(OUT, 'styles.css'), 'utf8').includes('.watch-on .verse:not(.lit'), '字没有跟着亮');
  const { roadFilm, STOP_NAMES } = await import('../src/panel-film/film.js');
  const grad = { addColorStop() {} };
  const g = new Proxy({}, { get: (o, k) => o[k] ?? (/Gradient$/.test(k) ? () => grad : () => {}), set: (o, k, v) => ((o[k] = v), true) });
  const film = roadFilm(g, STOP_NAMES);
  STOP_NAMES.forEach((_, i) => { film.go(i); for (let t = 0; t < 7; t += 0.25) { film.step(0.25); film.paint(390, 350); } assert.ok(film.held, `${STOP_NAMES[i]} 停不下来`); });
  film.go(3); film.step(0.1); film.paint(390, 350);
});

test('书里面的设计：目录页和读经页用这本书在首页的同一张封面做横幅、同一组颜色；读经页有进度位和章末的下一章卡', () => {
  const books = loadBooks();
  build();
  const home = readFileSync(join(OUT, 'index.html'), 'utf8');
  for (const b of books) {
    const bg = new RegExp(`data-book="${b.slug}"[^>]*>\\s*<div class="feed-art(?: film)?"[^>]*--cover-bg:(#[0-9a-f]{6})`).exec(home)?.[1];
    assert.ok(bg, `${b.slug} 首页封面没找到底色`);
    const pages = b.chapters.map((_, i) => chapterPath(b, i));
    if (!isSingle(b)) pages.push(`/${b.slug}/`);
    for (const p of pages) {
      const html = readFileSync(join(OUT, p, 'index.html'), 'utf8');
      assert.ok(html.includes(`<div class="book-page" style="--cover-bg:${bg};`), `${p} 颜色和首页封面不一致`);
      assert.equal(html.split('<h1>').length - 1, 1, `${p} 要有且只有一个 h1`);
      assert.ok(html.includes(`<img class="banner-scene" src="/covers/${b.slug}.svg"`) && html.includes(`data-film="${b.slug}" data-tone="${b.tradition}"`), `${p} 横幅缺画面`);
    }
    b.chapters.forEach((ch, i) => {
      const html = readFileSync(join(OUT, chapterPath(b, i), 'index.html'), 'utf8');
      assert.ok(html.includes('class="read-count"') && html.includes('class="read-bar"'), `${chapterPath(b, i)} 缺阅读进度位`);
      const next = b.chapters[i + 1] ? chapterPath(b, i + 1) : !isSingle(b) ? `/${b.slug}/` : '/';
      assert.ok(html.includes(`<a class="next-card"${b.chapters[i + 1] ? ' rel="next"' : ''} href="${next}">`), `${chapterPath(b, i)} 章末的卡没指向 ${next}`);
    });
  }
  const en = readFileSync(join(OUT, 'en', 'heart-sutra', 'index.html'), 'utf8');
  assert.ok(en.includes('data-label="Sanskrit"') && !/[\u4e00-\u9fff]/.test(en.slice(en.indexOf('<main>'), en.indexOf('class="col-toggle"'))), '英文读经页的横幅里不该有中文');
});

test('每页页脚写明 CC BY 4.0 授权并链到协议，仓库有 LICENSE', () => {
  const paths = build();
  assert.ok(existsSync(new URL('../LICENSE', import.meta.url)), '缺 LICENSE');
  for (const p of paths) {
    const html = readFileSync(join(OUT, p, 'index.html'), 'utf8');
    assert.ok(html.includes('href="https://creativecommons.org/licenses/by/4.0/" rel="license"'), `${p} 页脚缺授权链接`);
    assert.ok(html.includes('"license":"https://creativecommons.org/licenses/by/4.0/"'), `${p} 结构化数据缺 license`);
  }
});

test('首屏插画文件都生成了；花纹章全站不出现（用户 2026-12-21 拿掉）', () => {
  const paths = build();
  for (const p of paths) {
    const html = readFileSync(join(OUT, p, 'index.html'), 'utf8');
    for (const [, src] of html.matchAll(/(?:src|srcset)="(\/(?:emblems|scenes)\/[^"]+)"/g)) assert.ok(existsSync(join(OUT, src)), `${p} 的图 ${src} 不存在`);
    assert.doesNotMatch(html, /\/emblems\/|page-emblem|primer-emblem|colophon-emblem|emblem-divider/, `${p} 还有花纹章`);
  }
});

test('本地服务：页面 200、缺斜杠 301、未知路径 404', async () => {
  build();
  const server = await startServer(0);
  const base = `http://127.0.0.1:${server.address().port}`;
  try {
    assert.equal((await fetch(`${base}/heart-sutra/`)).status, 200);
    assert.equal((await fetch(`${base}/heart-sutra`, { redirect: 'manual' })).status, 301);
    assert.equal((await fetch(`${base}/nope/`)).status, 404);
  } finally {
    server.close();
  }
});

test('SEO：每个经文页的 description 各不相同、不是直接截经文，英文标题带通行名', async () => {
  const { chapterDescription, enSearchName } = await import('../scripts/build.mjs');
  const seen = new Set();
  for (const b of loadBooks()) {
    for (let i = 0; i < b.chapters.length; i++) {
      for (const lang of b.en ? ['zh', 'en'] : ['zh']) {
        const d = chapterDescription(b, i, lang);
        assert.ok(!seen.has(d), `重复的 description：${d}`);
        seen.add(d);
        const first = lang === 'en' ? b.chapters[i].verses[0].en.text : b.chapters[i].verses[0].zh;
        assert.ok(!d.startsWith(first.slice(0, 10)), `${b.slug} ${i} ${lang} 还是直接截经文`);
        assert.ok(d.length <= (lang === 'en' ? 160 : 140));
      }
    }
  }
  const heart = loadBooks().find((b) => b.slug === 'heart-sutra');
  assert.equal(enSearchName(heart), 'Heart Sutra');
  const html = readFileSync(join(OUT, 'en', 'heart-sutra', 'index.html'), 'utf8');
  assert.match(html, /<title>Heart Sutra: Sanskrit with plain English translation</, '通行名开头；转写放不下 60 宽时先去掉');
});

// 面板 SEO 审计按中文 1 字 = 2 宽来量 title / description,这里用同一把尺
const width = (s) => [...s].reduce((n, c) => n + (/[⺀-鿿　-〿＀-￯]/.test(c) ? 2 : 1), 0);
const jpegSize = (buf) => {
  // 找 SOF0/SOF2 段：高在 +5、宽在 +7(大端)
  for (let i = 2; i < buf.length; ) {
    const marker = buf[i + 1];
    if (marker === 0xc0 || marker === 0xc2) return [buf.readUInt16BE(i + 7), buf.readUInt16BE(i + 5)];
    i += 2 + buf.readUInt16BE(i + 2);
  }
  return null;
};

test('SEO：每页都有绝对网址的 og:image(文件在产物里、1200×630)与 summary_large_image', () => {
  const paths = build();
  for (const p of [...paths, '/404.html']) {
    const file = p.endsWith('.html') ? join(OUT, p) : join(OUT, p, 'index.html');
    const html = readFileSync(file, 'utf8');
    const img = html.match(/<meta property="og:image" content="([^"]+)">/)?.[1];
    assert.ok(img, `${p} 缺 og:image`);
    assert.match(img, /^https:\/\/amitofa\.com\/og-(zh|en)\.jpg$/, `${p} 的 og:image 不是绝对网址`);
    assert.equal(img.endsWith('og-en.jpg'), p.startsWith('/en/'), `${p} 用错了语言的分享图`);
    assert.ok(html.includes('<meta property="og:image:width" content="1200">') && html.includes('<meta property="og:image:height" content="630">'), `${p} 缺 og:image 尺寸`);
    assert.match(html, /<meta property="og:image:alt" content="[^"]+">/, `${p} 缺 og:image:alt`);
    assert.ok(html.includes('<meta name="twitter:card" content="summary_large_image">'), `${p} 缺 twitter:card`);
  }
  for (const lang of ['zh', 'en']) {
    const buf = readFileSync(join(OUT, `og-${lang}.jpg`));
    assert.deepEqual(jpegSize(buf), [1200, 630], `og-${lang}.jpg 不是 1200×630`);
    assert.ok(buf.length < 300 * 1024, `og-${lang}.jpg 太大`);
  }
});

test('SEO：首页 title 宽 ≤60、description 宽 ≤160(中文 1 字算 2),站标是装饰图', () => {
  build();
  for (const p of ['/', '/en/']) {
    const html = readFileSync(join(OUT, p, 'index.html'), 'utf8');
    const title = html.match(/<title>([^<]+)<\/title>/)[1].replace(/&amp;/g, '&');
    const desc = html.match(/<meta name="description" content="([^"]+)">/)[1].replace(/&amp;/g, '&');
    assert.ok(width(title) <= 60, `${p} title 宽 ${width(title)}：${title}`);
    assert.ok(width(desc) <= 160, `${p} description 宽 ${width(desc)}：${desc}`);
    assert.ok(html.includes('class="brand-mark" src="/favicon.svg" alt="" aria-hidden="true"'), `${p} 站标应是 alt="" 的装饰图`);
    for (const [img] of html.matchAll(/<img\b[^>]*>/g)) assert.match(img, /\balt="/, `${p} 有图片完全没写 alt：${img}`);
    for (const [img] of html.matchAll(/<img\b[^>]*>/g)) assert.doesNotMatch(img, /"[a-z-]+=/, `${p} 图片属性之间少了空格(检查工具会读错 alt)：${img}`);
  }
});

test('导读：每部书有「读之前先知道这几件事」，多章书每章有「这一章在讲什么」，中英两版都显示', () => {
  build();
  for (const b of loadBooks()) {
    assert.ok(b.primer && b.primer.zh.length >= 4 && b.primer.zh.length <= 8, `${b.slug} 要有 4 到 8 条「读之前先知道」`);
    assert.equal(b.primer.en.length, b.primer.zh.length, `${b.slug} 导读中英条数不一样`);
    assert.ok(!/[\u4e00-\u9fff]/.test(JSON.stringify(b.primer.en)), `${b.slug} 英文导读里有中文`);
    const single = isSingle(b);
    for (const lang of ['zh', 'en']) {
      const toc = readFileSync(join(OUT, bookPath(b, lang), 'index.html'), 'utf8');
      assert.equal(toc.split('id="primer"').length - 1, 1, `${b.slug} ${lang} 目录页（单章书是经文页）要有一块导读`);
      // 多章书：导读在目录页、章节列表前面。单章书的目录页就是经文页：导读收在「导读」面板里，不压在经文前面
      if (single) assert.ok(toc.indexOf('class="verses"') < toc.indexOf('<dialog class="guide"') && toc.indexOf('<dialog class="guide"') < toc.indexOf('id="primer"'), `${b.slug} ${lang} 导读要收在面板里、排在经文后面`);
      else assert.ok(toc.indexOf('id="primer"') < toc.indexOf('class="chapter-list"'), `${b.slug} ${lang} 导读要排在章节列表前面`);
    }
    if (single) continue;
    const seen = new Set();
    b.chapters.forEach((ch, i) => {
      assert.ok(ch.intro && ch.enIntro, `${b.slug} 第 ${i + 1} 章缺中文或英文导读`);
      assert.ok((ch.intro.match(/[\u4e00-\u9fff]/g) ?? []).length <= 110, `${b.slug} 第 ${i + 1} 章中文导读超过 110 字`);
      assert.ok(!/[\u4e00-\u9fff]/.test(ch.enIntro), `${b.slug} 第 ${i + 1} 章英文导读里有中文`);
      assert.ok(!seen.has(ch.intro), `${b.slug} 第 ${i + 1} 章导读和别的章重复`);
      seen.add(ch.intro);
      for (const lang of ['zh', 'en']) {
        const html = readFileSync(join(OUT, chapterPath(b, i, lang), 'index.html'), 'utf8');
        // 读经页：经文前面不放导读（用户 2026-11-27）；章导读和书的导读都在「导读」面板里，工具条上有按钮
        const at = html.indexOf('<dialog class="guide"');
        assert.ok(at > html.indexOf('class="verses"'), `${b.slug} 第 ${i + 1} 章 ${lang} 导读面板要排在经文后面`);
        assert.ok(!html.includes('class="ch-intro"') && !html.slice(0, html.indexOf('class="verses"')).includes('id="primer"'), `${b.slug} 第 ${i + 1} 章 ${lang} 经文前面不该有导读`);
        assert.ok(html.slice(at).includes('class="ch-intro-text"') && html.slice(at).includes('id="primer"'), `${b.slug} 第 ${i + 1} 章 ${lang} 面板里缺章导读或书的导读`);
        assert.ok(html.slice(0, at).includes('data-guide'), `${b.slug} 第 ${i + 1} 章 ${lang} 工具条上缺「导读」按钮`);
      }
    });
  }
});

test('希伯来文转写：简易写法，叠音写两遍，上帝的名字写 YHWH，重音号和分段记号不转写', () => {
  assert.equal(heTranslit('בְּרֵאשִׁית בָּרָא אֱלֹהִים אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ׃'), "bereshit bara elohim et hashamayim ve'et ha'arets.");
  assert.equal(heTranslit('בְּרֵאשִׁ֖ית בָּרָ֣א אֱלֹהִ֑ים אֵ֥ת הַשָּׁמַ֖יִם וְאֵ֥ת הָאָֽרֶץ׃ פ'), "bereshit bara elohim et hashamayim ve'et ha'arets.");
  assert.equal(heTranslit('וְרוּחַ אֱלֹהִים מְרַחֶפֶת עַל־פְּנֵי הַמָּיִם׃'), 'veruach elohim merachefet al-pene hammayim.');
  assert.equal(heTranslit('וַיֹּאמֶר אֱלֹהִים יְהִי רָקִיעַ'), "vayyomer elohim yehi raqia'");
  assert.equal(heTranslit('אֶת־כָּל־עֵשֶׂב וּבְכָל־הָאָרֶץ לְאָכְלָה'), "et-kol-esev uvekhol-ha'arets le'okhla");
  assert.equal(heTranslit('יְהוָה אֱלֹהִים לַיהוָה'), 'YHWH elohim la-YHWH');
});

test('字体：全站只引 MiSans（转写另用 Inter），样式里没有别的字体家族', () => {
  build();
  const html = readFileSync(join(OUT, 'index.html'), 'utf8');
  assert.ok(html.includes('misans@5.0.0/lib/Normal/MiSansVF.min.css') && html.includes('MiSansDevanagariVF.min.css'), '页面要引 MiSans 和 MiSans Devanagari');
  assert.ok(!/JetBrains|Noto\+Serif/.test(html), '页面不该再引 JetBrains Mono 或 Noto Serif');
  const css = readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8');
  assert.ok(!/JetBrains Mono'|Songti|Noto Serif/.test(css.replace(/\/\*[\s\S]*?\*\//g, '')), '样式里不该有 MiSans 以外的字体家族（转写用的 Inter 除外）');
});

test('SEO：每部书的目录页 / 单章书页 title 宽 ≤60、description 宽 110–160，各不相同，说得出章数或段数', () => {
  build();
  const un = (s) => s.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  const titles = new Set();
  const descs = new Set();
  for (const b of loadBooks()) {
    for (const lang of b.en ? ['zh', 'en'] : ['zh']) {
      const p = bookPath(b, lang);
      const page = readFileSync(join(OUT, p, 'index.html'), 'utf8');
      const t = un(page.match(/<title>([^<]+)<\/title>/)[1]);
      const d = un(page.match(/<meta name="description" content="([^"]+)">/)[1]);
      // 维摩诘经英文目录页的「Full Text … (12 Chapters)」是 2026-12-03 定的写法，保留
      if (p !== '/en/vimalakirti-sutra/') assert.ok(titleWidth(t) <= 60, `${p} title 宽 ${titleWidth(t)}：${t}`);
      assert.ok(titleWidth(d) >= 110 && titleWidth(d) <= 160, `${p} description 宽 ${titleWidth(d)}：${d}`);
      assert.ok(!titles.has(t) && !descs.has(d), `${p} title 或 description 重复`);
      titles.add(t);
      descs.add(d);
      if (lang === 'zh') assert.ok(t.startsWith(b.title), `${p} title 不是书名开头：${t}`);
      if (!isSingle(b) && p !== '/en/vimalakirti-sutra/') assert.match(d, lang === 'en' ? /\d+ chapters?, / : /共 \d+ 章，/, `${p} 没写几章：${d}`);
    }
  }
});

test('章节页与目录页分开意图：章名在前的 title 宽 ≤60、H1 章名大经名小、顶部回目录；开经 canonical 指向目录页', () => {
  build();
  const html = (p) => readFileSync(join(OUT, p, 'index.html'), 'utf8');
  const titleOf = (p) => html(p).match(/<title>([^<]+)<\/title>/)[1].replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&');
  for (const b of loadBooks()) {
    if (isSingle(b)) continue;
    for (const lang of ['zh', 'en']) {
      if (lang === 'en' && !b.en) continue;
      b.chapters.forEach((ch, i) => {
        const p = chapterPath(b, i, lang);
        const t = titleOf(p);
        assert.equal(t, chapterTitle(b, i, lang));
        // 章名本身就很长（圣经各章的小标题）时只剩「章名 · 经名」，不再截章名
        if (lang === 'zh') assert.ok(titleWidth(t) <= 60 || !/原文/.test(t), `${p} title 太长又没缩到最短：${t}`);
        else {
          // 英文章节页：宽 ≤60，章号永远在（搜的就是「bhagavad gita chapter 2」「john 14」）
          assert.ok(titleWidth(t) <= 60, `${p} title 超过 60：${t}`);
          const n = ch.en.match(/^Chapter (\d+)\s*·/)?.[1];
          if (n && b.slug !== 'upanishads') assert.match(t, new RegExp(`(Chapter|[A-Z][a-z]+) ${n}( |$)`), `${p} title 缺章号：${t}`);
        }
        assert.ok(html(p).includes(`<p class="whole-book"><a href="${bookPath(b, lang)}">`), `${p} 缺回目录链接`);
        const canon = isOpening(b, i) ? bookPath(b, lang) : p;
        assert.ok(html(p).includes(`<link rel="canonical" href="https://amitofa.com${canon}">`), `${p} canonical 应指 ${canon}`);
        if (isOpening(b, i)) assert.doesNotMatch(html(p), /hreflang="x-default"/, `${p} canonical 指别页时不写 hreflang`);
      });
    }
  }
  assert.equal(titleOf('/en/vimalakirti-sutra/2/'), 'Purifying the Buddha-Field — Vimalakirti Sutra Chapter 1');
  assert.ok(titleOf('/vimalakirti-sutra/2/').startsWith('佛国品 · 维摩诘经'));
  // 道德经试行照搜索的顺序写：经名、章号、章名、原文
  assert.equal(titleOf('/tao-te-ching/8/'), '道德经 第八章 上善若水 原文与白话翻译');
  assert.equal(titleOf('/en/vimalakirti-sutra/'), 'Vimalakirti Sutra: Full Text in Sanskrit & Plain English (12 Chapters)');
  // 目录页 description 开头就说「这是整部经的入口」，章数与 title 一致（不算开经）
  assert.match(html('/en/vimalakirti-sutra/'), /<meta name="description" content="The complete Vimalakirti Sutra, all 12 chapters in Sanskrit and plain English, passage by passage\. /);
  assert.match(html('/en/vimalakirti-sutra/2/'), /<h1><small>Chapter 1<i> · <\/i><\/small>Purifying the Buddha-Field<span>The Vimalakirti Sutra<\/span><\/h1>/);
  assert.ok(html('/en/vimalakirti-sutra/1/').includes('<link rel="canonical" href="https://amitofa.com/en/vimalakirti-sutra/">'));
  assert.ok(html('/vimalakirti-sutra/1/').includes('<link rel="canonical" href="https://amitofa.com/vimalakirti-sutra/">'));
  assert.doesNotMatch(readFileSync(join(OUT, 'sitemap.xml'), 'utf8'), /vimalakirti-sutra\/1\/</);
});

test('人名、地名带英文：同名的人按英文版那一节挑，平常词和「犹太人」不标，每章第一次出现才带括号，括号并进原有的说明', async () => {
  const { splitNames, namesHtml } = await import('../scripts/names.mjs');
  const bible = { tradition: 'christianity' };
  const names = (zh, en) => splitNames(bible, zh, en).filter((p) => typeof p !== 'string').map((p) => `${p.zh}=${p.en}`);
  assert.deepEqual(names('雅各生约瑟', 'Jacob fathered Joseph'), ['雅各=Jacob', '约瑟=Joseph']);
  assert.deepEqual(names('雅各和约翰', 'James and John'), ['雅各=James', '约翰=John']);
  assert.deepEqual(names('要多加小心，他很高大', 'Be careful; he is tall'), []);
  assert.deepEqual(names('犹太人来到犹太地区', 'The Jews came to Judea'), ['犹太=Judea']);
  assert.deepEqual(names('耶路撒冷', 'Jerusalem'), ['耶路撒冷=Jerusalem']);
  const esc = (s) => s;
  const seen = new Set();
  const html = namesHtml(bible, '彼得（门徒里带头的）对彼得说', 'Peter said to Peter', seen, esc);
  assert.equal((html.match(/nm-tip/g) ?? []).length, 1);
  assert.match(html, /（<span class="nm-tip">Peter，<\/span>门徒里带头的）/);
  const q = namesHtml({ tradition: 'islam' }, '穆萨的故事', 'the story of Moses', new Set(), esc);
  assert.match(q, /（Musa，圣经的摩西 Moses）/);
  // 名字本来就在括号里：不叠两层括号
  assert.match(namesHtml({ tradition: 'islam' }, '你（穆罕默德）的主', 'your Lord', new Set(), esc).replace(/<[^>]+>/g, ''), /你（穆罕默德Muhammad Muhammad）的主/);
  // 白话的括号里已经写了圣经名字时，只在那个名字后面补英文，不重复
  const q2 = namesHtml({ tradition: 'islam' }, '哈伦（摩西的哥哥亚伦）说', 'Aaron said', new Set(), esc);
  assert.match(q2, /哈伦<\/span>.*（<span class="nm-tip">Harun，<\/span>摩西的哥哥亚伦 Aaron）/);
  assert.deepEqual(splitNames({ tradition: 'chinese' }, '约翰', 'John'), ['约翰']);

  build();
  const mark = readFileSync(join(OUT, 'mark/1/index.html'), 'utf8');
  assert.match(mark, /data-names/);
  assert.match(mark, /<span class="nm-zh">耶稣<\/span><span class="nm-en[^"]*" lang="en">Jesus<\/span>/);
  // 换成英文时:英文贴着汉字的一边留空,贴着标点的一边不留
  assert.match(namesHtml(bible, '到了撒拉米，', 'they reached Salamis', new Set(), esc), /class="nm-en gl" lang="en">Salamis/);
  assert.doesNotMatch(readFileSync(join(OUT, 'en/mark/1/index.html'), 'utf8'), /data-names|class="nm/);
  assert.doesNotMatch(readFileSync(join(OUT, 'heart-sutra/index.html'), 'utf8'), /data-names|class="nm/);
  // 一个名字都没有的章不放按钮
  assert.doesNotMatch(readFileSync(join(OUT, 'genesis/1/index.html'), 'utf8'), /data-names|class="nm/);
});

test('故事版：只在有故事版的章节页出现（中英各看各的），默认藏着；每一幕接着上一幕盖满整章，引号里的话必须出自那几节白话', async () => {
  const { retellOf, retellEnOf } = await import('../scripts/build.mjs');
  build();
  const mark = loadBooks().find((b) => b.slug === 'mark');
  const scenes = retellOf(mark, mark.chapters[0]);
  assert.equal(scenes[0].from, 1);
  assert.equal(scenes.at(-1).to, mark.chapters[0].verses.length);
  const html = readFileSync(join(OUT, 'mark/1/index.html'), 'utf8');
  assert.match(html, /<button type="button" class="retell-toggle" data-retell aria-pressed="false">故事版<\/button>/);
  assert.match(html, /<article class="retell" id="retell" aria-label="故事版" hidden>/);
  // 说明有两种：「讲成故事」的章（told）写明动作、场面、旁人是改编加的；其余的章写「是改写，不是译文」。每一章只能有自己的那一种
  const NOTE = { '': [/故事版是改写，不是译文/, /动作、场面、没说出口的心思，还有没名字的旁人，是改编时加的/], en: [/not a translation/, /unnamed bystanders were added in the telling/] };
  const seen = [0, 0];
  for (const b of loadBooks()) for (const lang of ['', 'en']) {
    const p = new URL(`../translations/story/${lang ? 'en/' : ''}${b.slug}.json`, import.meta.url);
    if (!existsSync(p)) continue;
    for (const c of JSON.parse(readFileSync(p, 'utf8')).chapters) {
      const i = b.chapters.findIndex((_, k) => chNo(b, k) === c.no), k = JSON.parse(readFileSync(new URL(`../translations/story/${b.slug}.json`, import.meta.url), 'utf8')).chapters.find((x) => x.no === c.no)?.told ? 1 : 0;
      const page = readFileSync(join(OUT, lang, chapterPath(b, i), 'index.html'), 'utf8'), at = `${lang}/${chapterPath(b, i)}`;
      assert.match(page, NOTE[lang][k], at); assert.doesNotMatch(page, NOTE[lang][1 - k], at);
      seen[k]++;
    }
  }
  assert.ok(seen[1] > 0);
  assert.equal(html.split('class="retell-scene"').length - 1, scenes.length);
  assert.equal(html.split('data-col="zh"').length - 1, mark.chapters[0].verses.length, '白话原样保留');
  // 每本书各挑第一章没有故事版的来看；不写死章名，夜里补到哪一章都不用改这里
  let without = 0;
  for (const b of loadBooks()) for (const [dir, of] of [['', retellOf], ['en', retellEnOf]]) {
    const i = b.chapters.findIndex((c) => !of(b, c));
    if (i < 0) continue;
    without++;
    assert.doesNotMatch(readFileSync(join(OUT, dir, chapterPath(b, i), 'index.html'), 'utf8'), /data-retell|class="retell/, `${dir}${chapterPath(b, i)}`);
  }
  assert.ok(without > 0);
  // 编的台词会被拒绝
  const fake = { slug: 'fake-story', chapters: [{ no: 1, verses: [{ zh: '他说：「来，跟着我。」' }] }] };
  assert.equal(retellOf(fake, fake.chapters[0]), null);
});

test('故事版的画面：每一刻正好对上一段、先后一致；每一刻都画得出来、停得住；没配画面的章不载入播放器', async () => {
  const { retellOf, filmOf } = await import('../scripts/build.mjs');
  const { FILMS } = await import('../src/story-film/index.js');
  const { loadBooks } = await import('../scripts/content.mjs');
  const books = loadBooks();
  const comics = JSON.parse(readFileSync(new URL('../src/story-comic.json', import.meta.url), 'utf8'));
  for (const [id, beats] of Object.entries(FILMS)) {
    const [, slug, no] = id.match(/^(.+)-(\d+)$/);
    const b = books.find((x) => x.slug === slug);
    const ch = b.chapters.find((c, i) => chNo(b, i) === Number(no));
    assert.equal(filmOf(b, ch, retellOf(b, ch)).marks.size, beats.length);
    const html = readFileSync(join(OUT, chapterPath(b, b.chapters.indexOf(ch)), 'index.html'), 'utf8'); // 单章的书（心经）没有 /1/ 这一层
    const comic = comics[id]; // 画成漫画的章（src/story-comic.json）换一种版面、一个播放器
    assert.match(html, new RegExp(`class="${comic ? 'comic' : 'retell-stage'}" data-film="${id}"`));
    assert.match(html, comic ? /src="\/story-comic\.js"/ : /src="\/story-stage\.js"/);
    assert.equal(html.split(' data-beat="').length - 1, beats.length);
  }
  // 每一刻真的画一遍：章多，分给几个 worker 同时跑，检查写在 film-worker.mjs
  const { filmsToCheck } = await import('./film-scope.mjs');
  const ids = filmsToCheck(Object.keys(FILMS)), k = Math.max(2, Math.min(8, availableParallelism())); // 主线程只是在等，不用给它留核；CI 是 4 核，原来只开 2 路
  const got = await Promise.all(Array.from({ length: k }, (_, w) => new Promise((ok, no) => {
    const x = new Worker(new URL('./film-worker.mjs', import.meta.url), { workerData: ids.filter((_, i) => i % k === w) });
    x.on('message', ok); x.on('error', no); x.on('exit', (c) => no(new Error(`worker 退出 ${c}`)));
  })));
  for (const r of got) assert.equal(r.error, undefined);
  assert.equal(got.reduce((s, r) => s + r.done, 0), ids.length);
  // 没配画面的章：每本书挑第一章没有画面的来看；不写死章名，补到哪一章都不用改这里
  let without = 0;
  for (const b of books) {
    const i = b.chapters.findIndex((_, i) => !FILMS[`${b.slug}-${chNo(b, i)}`]);
    if (i < 0) continue;
    without++;
    assert.doesNotMatch(readFileSync(join(OUT, chapterPath(b, i), 'index.html'), 'utf8'), /class="retell-stage"|story-stage\.js/, chapterPath(b, i)); // 古兰经「边读边看」借用 retell-stage 这个样式名，不算
  }
  assert.ok(without > 0);
});

test('漫画写法：中英每一段都在、先后不变、字不丢；对白进气泡，音效和动手的提示中英都有', async () => {
  const { retellOf, retellEnOf } = await import('../scripts/build.mjs');
  const { comicPieces } = await import('../scripts/comic.mjs');
  build();
  const comics = JSON.parse(readFileSync(new URL('../src/story-comic.json', import.meta.url), 'utf8'));
  const bare = (x) => x.replace(/[「」“”（）()，。,.：:\s]/g, '');
  for (const [id, c] of Object.entries(comics)) {
    const [, slug, no] = id.match(/^(.+)-(\d+)$/), b = loadBooks().find((x) => x.slug === slug), i = b.chapters.findIndex((_, k) => chNo(b, k) === Number(no));
    for (const v of [...Object.values(c.sfx ?? {}), ...Object.values(c.hand ?? {}).flatMap((h) => (h.after ? [h.tip, h.after] : [h.tip]))]) assert.equal(v.length, 2, id);
    const zh = retellOf(b, b.chapters[i]);
    for (const [lang, of] of [['zh', retellOf], ['en', retellEnOf]]) {
      const scenes = of(b, b.chapters[i]);
      if (!scenes) continue;
      const all = comicPieces(c, zh, scenes, lang), html = readFileSync(join(OUT, lang === 'zh' ? '' : 'en', chapterPath(b, i), 'index.html'), 'utf8');
      let bubbles = 0;
      scenes.forEach((s, m) => s.paras.forEach((p, n) => {
        const ps = all.get(`${m}.${n}`), said = ps.filter((q) => q.say).length;
        bubbles += said;
        // 每一块都是原文里照抄的，先后一致；少掉的只能是「谁说」那几个字
        const got = ps.reduce((k, q) => k + bare(`${q.cap ?? q.say}${q.note ?? ''}`).length, 0), lost = bare(p).length - got;
        assert.ok(lost >= 0 && lost <= said * (lang === 'zh' ? 16 : 40), `${lang} ${id} 少了 ${lost} 个字：${p}`);
        const src = bare(p);
        let at = 0;
        for (const ch of ps.map((q) => bare(q.cap ?? q.say)).join('')) { const k = src.indexOf(ch, at); assert.ok(k >= 0, `${lang} ${id} 多了字或先后乱了：${p}`); at = k + 1; }
      }));
      assert.ok(bubbles > 0, `${lang} ${id} 没有气泡`);
      assert.equal(html.split('class="pan-say"').length - 1, bubbles, `${lang} ${id}`);
    }
  }
});

test('画面检查的范围：只查改过的画面和用到它们的章；检查本身改了、没给基准或基准读不到就全查', async () => {
  const { scopeFilms, filmsToCheck } = await import('./film-scope.mjs');
  const ids = ['a-1', 'a-2', 'b-1', 'c-1'];
  const imports = { 'kit.js': [], 'a-kit.js': ['kit.js'], 'a-1.js': ['a-kit.js'], 'a-2.js': ['a-1.js'], 'b-1.js': ['kit.js'], 'c-1.js': ['kit.js', 'b-1.js'] };
  assert.deepEqual(scopeFilms(ids, ['README.md', 'scripts/build.mjs'], imports), []);
  assert.deepEqual(scopeFilms(ids, ['src/story-film/b-1.js'], imports), ['b-1', 'c-1']);
  assert.deepEqual(scopeFilms(ids, ['src/story-film/a-kit.js'], imports), ['a-1', 'a-2']);
  assert.deepEqual(scopeFilms(ids, ['src/story-film/kit.js'], imports), ids);
  assert.deepEqual(scopeFilms(ids, ['tests/film-worker.mjs'], imports), ids);
  assert.deepEqual(filmsToCheck(ids, ''), ids);
  assert.deepEqual(filmsToCheck(ids, 'no-such-ref-0000'), ids);
});

test('首页「看故事」：一个故事一张卡，链接都点得进故事版；英文首页只排有英文故事版的', async () => {
  const { STORIES, FILMS } = await import('../src/story-film/index.js');
  for (const [home, list] of [['index.html', STORIES], ['en/index.html', STORIES.filter((x) => x.en)]]) {
    const html = readFileSync(join(OUT, home), 'utf8');
    const links = [...html.matchAll(/class="story-card" href="([^"#]+)#retell"/g)].map((m) => m[1]);
    assert.equal(links.length, list.length, home);
    for (const l of links) assert.match(readFileSync(join(OUT, l, 'index.html'), 'utf8'), /<article class="retell(?: comic-on)?" id="retell"/);
    for (const m of html.matchAll(/data-film="([^"]+)" data-beat="(\d+)"/g)) assert.ok(FILMS[m[1]][Number(m[2])], `${m[1]} 没有第 ${m[2]} 刻`);
  }
  assert.ok(existsSync(join(OUT, 'story-cards.js')));
});

test('英文故事版：和中文一幕对一幕、一段对一段，画面共用同样的刻；整篇没有中文；编的台词被拒绝', async () => {
  const { checkScenesEn, retellOf, retellEnOf } = await import('../scripts/build.mjs');
  const { readdirSync } = await import('node:fs');
  const marks = (h) => [...h.matchAll(/ data-beat="(\d+)"/g)].map((m) => m[1]).join();
  const story = (h) => h.slice(h.indexOf('<article class="retell"'), h.indexOf('</article>', h.indexOf('<article class="retell"')));
  const books = loadBooks();
  for (const f of readdirSync(new URL('../translations/story/en/', import.meta.url))) {
    const d = JSON.parse(readFileSync(new URL(`../translations/story/en/${f}`, import.meta.url), 'utf8'));
    for (const c of d.chapters) {
      const book = books.find((x) => x.slug === d.slug);
      const path = chapterPath(book, book.chapters.findIndex((x, i) => chNo(book, i) === c.no)); // 单章的书没有 /1/ 这一层
      const en = readFileSync(join(OUT, 'en', path, 'index.html'), 'utf8');
      assert.doesNotMatch(story(en), /[\u3400-\u9fff]/, `${d.slug} ${c.no}`);
      assert.equal(marks(en), marks(readFileSync(join(OUT, path, 'index.html'), 'utf8')));
    }
  }
  const b = books.find((x) => x.slug === 'jonah');
  const bad = structuredClone(retellEnOf(b, b.chapters[0]));
  bad[0].paras[1] = '“Go wherever you like.”';
  assert.throws(() => checkScenesEn(b, b.chapters[0], bad, retellOf(b, b.chapters[0])), /对话不许编/);
});

test('换了代号的书：旧网址每页有跳转页（canonical 指新网址、不写 noindex、不进 sitemap），站内没有链接还指着旧网址', async () => {
  const { RENAMED, oldPath } = await import('../scripts/renamed.mjs');
  const paths = build();
  const sitemap = readFileSync(join(OUT, 'sitemap.xml'), 'utf8');
  const slugs = new Set(loadBooks().map((b) => b.slug));
  for (const [old, to] of Object.entries(RENAMED)) {
    assert.ok(slugs.has(to) && !slugs.has(old), `${old} → ${to}：新代号要有这本书，旧代号不能还在用`);
    assert.ok(!sitemap.includes(`/${old}/`), `sitemap 里还有旧网址 /${old}/`);
  }
  let jumps = 0;
  for (const p of paths) {
    const old = oldPath(p);
    if (!old) continue;
    jumps += 1;
    const html = readFileSync(join(OUT, old, 'index.html'), 'utf8');
    assert.ok(html.includes(`<link rel="canonical" href="https://amitofa.com${p}">`), `${old} 的 canonical 没指到 ${p}`);
    assert.ok(html.includes(`location.replace('${p}' + location.search + location.hash)`) && html.includes(`content="0; url=${p}"`), `${old} 不会跳`);
    assert.ok(!html.includes('noindex'), `${old} 不该写 noindex`);
    assert.ok(!paths.includes(old), `${old} 还是一张正常的页`);
  }
  assert.ok(jumps >= 200, `跳转页只有 ${jumps} 张`); // 2027-01-02 是 226 张（19 本书的目录页与每章，中英两版）
  assert.equal(oldPath('/en/analects/3/'), '/en/lunyu/3/');
  assert.equal(oldPath('/heart-sutra/'), null);
});
