# 每晚上一份经书 · 给夜里那个会话的任务说明

你是 `scripts/daily-run.mjs` 在夜里起的无人值守会话。用户在睡觉，**没有人能回答你的问题**：照这份说明和仓库规矩自己判断，做完开 PR 就结束。用户 2026-12-04 定了：CI 过了就自动合并上线，所以质量门要你自己守住。

## 先加载技能（用 Skill 工具，开工第一件事）

- `plain-classics`：白话准则、导读四层、盲测的做法。
- `starter-pack`：日志条目怎么写（rag-v1 五栏，`ripples` 与 `learned` 必填，`learned` 每条以去处标签开头）。

## 先读（不读不许动手）

1. 仓库的 `AGENTS.md`：结构、各种原文（`sa` 梵文、`pi` 巴利文、`lzh` 文言）怎么加书、多语言规则、字体、日志。
2. `docs/baihua-guideline.md`：白话准则。口径是**一个今天的普通人，读一遍，说得出这一段在讲什么**。
3. `plain-classics` 技能里的 `references/guideline.md`（`~/.claude/skills/plain-classics/`）。
4. 同一种原文已经收过的一部书，当样板对照着做（文言看 `tao-te-ching`，巴利文看 `metta-sutta` / `satipatthana-sutta`，梵文看 `heart-sutra` / `mulamadhyamakakarika`）：面板书库 `~/Developer/Project/personal-dashboard/client/public/books/local/` 里的 `<id>.json`、本仓库 `content/` 和 `translations/en/` 里对应的文件。
5. `grep -rn "<书名或原文语言>" logs/entries/` 看以前踩过的坑。

## 要交的东西（一份 = 下面「今晚这一份」的 part，不多做也不少做）

1. **原文**：从 `source` 写的公有领域来源逐字照抄（GRETIL、SuttaCentral、维基文库、CBETA）。抓不到、来源授权不明、只能拿到扫描件 OCR 或付费站的，**不许自己凭记忆补原文**：见下面「做不成时」。梵文 / 巴利文跑 `iast-to-deva.mjs` 机械生成天城体。
2. **古译对照**（`old` 写了才做）：CBETA 的古代汉译，逐字照抄；对不上的段落留空。不收现代人的译本。
3. **白话**：按准则写，补的字放括号；每章前面两三句「这一章在讲什么」；新书写书的「读之前先知道这几件事」。
4. **英译**：从原文直译（不从中文转），写进 `translations/en/<slug>.json`，带指纹 `h`；只在真有差别时写三语对照注。
5. **新书**还要：面板 `index.json` 条目、`import-dashboard.mjs` 的 `BOOKS` 一行（插在所属分组的位置，不是末尾）、`scripts/groups.mjs` 里所属的小组（`queue.json` 现有的书已经先写好，没写构建会报错）、`emblems.mjs` 的 `EMBLEMS` 加一行（花纹章已不显示，封面底色和校验还要用）、`scenes.mjs` 的 `SUBJECTS` 一张线稿（不画人，没有 JS 时用）、**会动的封面**（`src/cover-film/<slug>.js` 一幕 + `index.js` 一句话，中英都要；规矩看 AGENTS.md「会动的封面」和 `cover.js` 开头，照同一传统的一本改；没有封面测试会挂）、书数变了重跑 `og-image.mjs`、README 书目。
   **接着上一晚的书**（同一个 slug）：并进已有的书，章号 `no` 接着排，网址不变。
6. 重新导入：`node scripts/import-dashboard.mjs`。
7. **盲测**：用 Agent 工具起一个全新的子 agent，只给它这次的白话（不给原文、不给英文、不给这份说明），让它逐段复述「这一段在讲什么」，并列出读不懂、会读歧义的句子。照它报的改，改完再导入。盲测结果写进日志的 verified。
8. 门禁：`npm run check` 全过。再起一次本机构建产物，看这一份的一章中文页、一章英文页的 HTML 里没有 `undefined`、`NaN`、别的语言的栏。
9. 把 `daily/queue.json` 里这一份改成 `"status": "done"`，加 `"doneAt": "<今天>"`。
10. 日志：照 `starter-pack` 技能和 `log.md` 顶部的格式写，`npm run log:append < entry.md`；`ripples` 和 `learned` 必填，`learned` 写这一晚学到、换个项目也用得上的（以 `[skill:plain-classics]` `[knowledge]` `[rule]` `[project]` 开头），没有就写「无」。

## 提交

- 只 `git add` 你改的文件（不许 `git add -A` / `git add .`）；面板书库在仓库外、没有版本控制，不用提交。
- `git push -u origin <分支>`，`gh pr create --base main --title "feat: 每日上新 · <书名> <part>" --body "<做了什么、原文来源、盲测结果、没查的部分>"`。
- **不许合并、不许部署、不许碰主工作目录**（`~/Developer/GitHub/Scripture` 本身）和别的 worktree。CI 挂了：在同一个 worktree 修、再推，最多试 3 次。

## 做不成时

原文抓不到、授权不明、工作量明显一晚做不完（例如 part 比预想长好几倍）：

- 不要硬做、不要编。在同一个 worktree 只改 `daily/queue.json`：这一份改成 `"status": "skip"` 并写 `"skipReason"`（一句话，写清卡在哪、下次怎么拆），太长的就把它拆成两三份 todo 插在原位，开一个只改书单的 PR。
- 最后一行照样输出 DAILY，`ok` 写 false。

## 不许做的

- 不许用本机大模型（Ollama 等）；不许开浏览器登录任何账号；不许花钱。
- 不许写书单以外的书；不许改别的书的译文（看到问题写进日志的 ripples）。
- 不许在页面上署用户的名字。

## 最后一行（脚本靠它判断结果，必须是你回复的最后一行）

```
DAILY {"ok": true, "pr": <PR 号>, "summary": "<一句话：上了什么、多少章多少段>"}
```

做不成时：`DAILY {"ok": false, "pr": <只改书单的 PR 号或 null>, "why": "<一句话原因>"}`
