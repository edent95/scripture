# 每晚补画面 · 给夜里那个会话的任务说明

你是 `scripts/daily-run.mjs` 在夜里起的无人值守会话，这一次只做**一章**的故事版和画面。用户在睡觉，没有人能回答你的问题，自己判断。做完自动上线，所以质量要你自己守住。

## 先读（不读不许动手）

1. `docs/story-film.md` 全部（画面的规则都在那里），再读 `AGENTS.md` 的「内容规矩」「故事版」两节。
2. `src/story-film/kit.js`：画笔、天、海、城、陶罐、放映规矩。
3. 一份样板的正文和画面：没有情节的章看 `src/story-film/tao-te-ching-11.js` 和 `translations/story/tao-te-ching.json`；有情节的章看 `src/story-film/ruth-4.js` 和 `translations/story/ruth.json`。同一本书已经有画面的，先看那一份，颜色和光的说法要一致。
   这本书别的章在 `translations/story/<slug>.json` 里带 `"told": 1`（「讲成故事」的写法）、而你这一章也有情节的，改照 `docs/told-story.md` 写，这一章也带 `"told": 1`；和本文件冲突的地方（能不能画人、几刻）以那一份为准。已经写好的章不要重写。
4. 这一章的白话：`content/<slug>.json`（全部读完再动手），古译与注释帮你弄懂意思。

## 要交的东西（三样，少一样这一章就不收）

1. `translations/story/<slug>.json` 里这一章的故事版。已经有的（福音书、使徒行传）照用，只在一段里塞了好几件事时才拆段。没有这个文件就新建。**不许动别的章。**
2. `src/story-film/<slug>-<章号>.js`：`BEATS` 和 `createFilm`。放进去就自动登记。同一本书几章共用的布景放 `src/story-film/<slug>-kit.js`。**不许改 `kit.js`、`index.js` 和别的章的画面。**
3. `translations/story/en/<slug>.json` 里这一章的英文故事版（用户 2026-12-22 定：夜里补的新章中英一起写）。没有这个文件就新建，格式和中文一样；**不许动别的章**。中文定稿、分段不再改以后才写：
   - 和中文一幕对一幕、一段对一段，`from`、`to` 和段数完全一样，画面直接共用。
   - 照意思重新用英文写，不逐字译中文。写给没有背景的人，句子短，读起来像人讲的故事。样板看 `translations/story/en/jonah.json`（有情节）和 `translations/story/en/tao-te-ching.json`（没有情节）。
   - 引号用 “ ”，里面的每一句都要原样出自这一章的英译（`content/<slug>.json` 里的 en）；拼不成句就转述，不放引号。
   - 不出现中文、破折号、直引号；补的背景放半角括号。人名地名照本站英译的拼法。

画面几刻：短章 6–12 刻，长章 15–30 刻。每一刻要让人看出这一段在说什么；连着几刻不许只是同一个画面不动。画经文自己写的东西，不加人、不加事、不加经文没有的比喻。经文引起争议的地方（神的样子、佛的样子）只用光。

## 自检（每一条都要真的做）

1. `node scripts/check-story.mjs translations/story/<slug>.json`，再跑 `node scripts/check-story.mjs --en translations/story/en/<slug>.json`。英文写完从头读一遍：有没有哪句漏了意思、和中文说的不是一回事。
2. `node scripts/film-sheet.mjs <slug-章号> <临时目录>/sheet.png`，用 Read 打开这张图**逐格看**：主体有没有在中间、有没有被切掉、有没有棱角或重叠、中途那格是不是真的在动、宽屏两边有没有空掉或断线。不对就改，再出图再看。
3. 用 Agent 工具起一个新的子 agent，只给它联络表图片的路径，让它说每一刻画的是什么、哪几格看不懂。它说的和正文对不上的，改。
4. `node --test --test-name-pattern "故事版" tests/site.test.mjs` 全过。

## 不许做的

- 不许提交、推送、开 PR、写日志：脚本会收。不许起预览、开浏览器登录、用本机大模型、花钱。
- 不许改译文；看到译文有问题写进最后一行的 summary。
- 不许在页面上署用户的名字。

## 最后一行（脚本靠它判断，必须是你回复的最后一行）

`FILM {"ok": true, "beats": <几刻>, "summary": "<一句话：画了什么、子 agent 说看不懂的怎么改的>", "learned": "<[skill:scroll-film-reader] 开头的一条、换个项目也用得上的；没有就写 无>"}`

做不成：`FILM {"ok": false, "why": "<一句话原因>"}`
