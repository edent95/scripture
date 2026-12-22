#!/usr/bin/env node
/**
 * 每天自动上一份经书（用户 2026-12-04 定：中国经典、佛经、巴利文经；CI 过了就自动上线）。
 *
 *   node scripts/daily-run.mjs plan                 看下一份是什么、会发给 Claude 的任务说明（不动任何东西）
 *   node scripts/daily-run.mjs run [--item <id>]    现在就做一份（前台跑完，手动试跑用）
 *   node scripts/daily-run.mjs tick [--json]        给面板定时任务每 30 分钟调一次：收昨晚的结果、到了夜里时段就在后台开一份
 *   node scripts/daily-run.mjs films [--max <n>]    现在就补画面（前台跑完，手动试跑用；照样看额度）
 *   node scripts/daily-run.mjs status               最近几次的结果
 *
 * 一份的流程：从 origin/main 的 daily/queue.json 取第一份 todo → 面板 wt.mjs 开 worktree →
 * `claude -p`（只用订阅登录，绝不走 API 计费：环境与检查用面板的 scripts/lib/claude-cli.mjs）照 daily/brief.md 做完、
 * 开 PR（同一个 PR 里把这一份标成 done）→ 面板等 CI 通过后自动合并 → deploy.yml 上线。
 *
 * 不开新的一份的情况（都写进结果，不算失败）：不在夜里时段、今晚已经开过、上一份的 PR 还没合并（后面的章要接在它上面）、
 * 书单做完了、claude 不是订阅登录（这一条算失败，要人处理）。
 *
 * 补画面（用户 2026-12-22 定：每一章都要有画面，按真实额度补，做完直接上线）：当晚的上新做完、上线以后才开始，
 * 一章一个会话照 daily/film-brief.md 做，一轮几章同时做（films.json 的 parallel，各在一个临时 worktree），每章由脚本验过才搬回来提交，一晚合成一个 PR。先做哪章、用多少额度在 daily/films.json；
 * 额度每做完一章重读一次（面板 scripts/claude-usage-fetch.mjs，不花 token），读不到就不做。
 *
 * 状态只写在本机 ~/.local/state/scripture-daily/（不进仓库）：current.json 正在跑的一份，runs.jsonl 每份的结果，
 * reported.json 哪些结果已经交给面板报过。
 */
import { spawn, execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const PD = process.env.PD_DIR || path.join(os.homedir(), 'Developer/Project/personal-dashboard');
const WT = path.join(PD, 'scripts/wt.mjs');
const STATE = process.env.SCRIPTURE_DAILY_STATE || path.join(os.homedir(), '.local/state/scripture-daily');
const CURRENT = path.join(STATE, 'current.json');
const RUNS = path.join(STATE, 'runs.jsonl');
const REPORTED = path.join(STATE, 'reported.json');
const GH_REPO = 'edent95/scripture';
/** 夜里时段（本机时间）：这段时间里每晚最多开一份 */
const WINDOW = (process.env.SCRIPTURE_DAILY_WINDOW || '01:30-05:00').split('-');
const TIMEOUT_MIN = Number(process.env.SCRIPTURE_DAILY_TIMEOUT_MIN || 240);

const FILM_WINDOW = (process.env.SCRIPTURE_FILM_WINDOW || '01:30-06:00').split('-');
const FILM_TIMEOUT_MIN = 60;

// ── 小工具 ───────────────────────────────────────────────────────────────────

const sh = (cmd, args, opts = {}) => execFileSync(cmd, args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], timeout: 120_000, ...opts }).trim();
const readJson = (f, d) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return d; } };
const writeJson = (f, v) => { fs.mkdirSync(path.dirname(f), { recursive: true }); const t = `${f}.${process.pid}.tmp`; fs.writeFileSync(t, `${JSON.stringify(v, null, 2)}\n`); fs.renameSync(t, f); };
const alive = (pid) => { try { process.kill(pid, 0); return true; } catch { return false; } };
const mins = (hhmm) => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m; };

/** 主仓库目录（不论脚本是从主目录还是某个 worktree 里跑的） */
function repoRoot() {
  // 面板从 origin/main 取一份最新的脚本到它自己的目录再跑，这时用环境变量指仓库
  if (process.env.SCRIPTURE_REPO) return process.env.SCRIPTURE_REPO;
  const common = sh('git', ['-C', HERE, 'rev-parse', '--path-format=absolute', '--git-common-dir']);
  return path.dirname(common);
}

/** 这一晚的编号：01:30 开工算前一天晚上的（用日期 YYYY-MM-DD，按开工那天） */
export function nightKey(d = new Date()) {
  const x = new Date(d.getTime() - 12 * 3600_000); // 中午 12 点切一天：凌晨属于前一晚
  return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`;
}

export function inWindow(d = new Date(), win = WINDOW) {
  const now = d.getHours() * 60 + d.getMinutes();
  const a = mins(win[0]); const b = mins(win[1]);
  return a <= b ? now >= a && now < b : now >= a || now < b;
}

/** 书单里下一份：第一份 status=todo、且没有开着的 PR 在做它 */
export function pickNext(queue, openIds = new Set()) {
  return queue.items.find((it) => it.status === 'todo' && !openIds.has(it.id)) ?? null;
}

export const branchId = (branch) => branch.match(/^feat\/\d{8}-daily-(.+)$/)?.[1] ?? null;

function readRuns() {
  if (!fs.existsSync(RUNS)) return [];
  return fs.readFileSync(RUNS, 'utf8').split('\n').filter(Boolean).map((l) => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean);
}
function appendRun(r) { fs.mkdirSync(STATE, { recursive: true }); fs.appendFileSync(RUNS, `${JSON.stringify(r)}\n`); }

function queueFromMain(root) {
  sh('git', ['-C', root, 'fetch', '-q', 'origin', 'main']);
  try {
    return JSON.parse(sh('git', ['-C', root, 'show', 'origin/main:daily/queue.json'], { maxBuffer: 8 << 20 }));
  } catch {
    // 书单还没合并进 main（第一次装的时候）：退回脚本旁边那份，只给 plan 看
    return JSON.parse(fs.readFileSync(path.join(HERE, '..', 'daily/queue.json'), 'utf8'));
  }
}

function openDailyPrs() {
  const out = sh('gh', ['pr', 'list', '-R', GH_REPO, '--state', 'open', '--limit', '50', '--json', 'number,headRefName,url']);
  return JSON.parse(out).filter((p) => branchId(p.headRefName));
}

async function claudeLaunch() {
  const lib = await import(path.join(PD, 'scripts/lib/claude-cli.mjs'));
  const bin = lib.findClaudeBin();
  if (!bin) return { ok: false, why: '找不到 claude 可执行文件' };
  const sub = lib.probeSubscriptionSync(bin);
  if (!sub.ok) return { ok: false, why: sub.why };
  return { ok: true, bin, env: (extra) => lib.subscriptionEnv(process.env, bin, extra) };
}

export function buildPrompt(brief, item, worktree, branch) {
  return [
    brief.trim(),
    '',
    '## 今晚这一份',
    '',
    '```json',
    JSON.stringify(item, null, 2),
    '```',
    '',
    `- worktree（已经开好，所有改动、门禁、提交都在这里）：${worktree}`,
    `- 分支：${branch}`,
    `- 今天：${new Date().toISOString().slice(0, 10)}`,
  ].join('\n');
}

/** 起一个无人会话，回退出码；超时就连同它的子进程一起停掉，回 'timeout' */
function session(c, prompt, cwd, logFile, timeoutMin) {
  return new Promise((resolve) => {
    const fd = fs.openSync(logFile, 'w');
    const child = spawn(c.bin, ['-p', '--output-format', 'json', '--permission-mode', 'auto', prompt], {
      cwd, stdio: ['ignore', fd, fd], detached: true, env: c.env({ SCRIPTURE_DAILY: '1' }),
    });
    fs.closeSync(fd);
    const timer = setTimeout(() => { try { process.kill(-child.pid, 'SIGTERM'); } catch {} resolve('timeout'); }, timeoutMin * 60_000);
    child.on('exit', (code) => { clearTimeout(timer); resolve(code); });
  });
}

// ── 一份（run）────────────────────────────────────────────────────────────────

/** 开工前的检查；能开工就回 { item, open }，不能就回 { skip | fail: 原因 } */
async function preflight(root, wantId) {
  const open = openDailyPrs();
  if (!wantId && open.length) return { skip: `上一份还没合并（PR #${open.map((p) => p.number).join(', #')}），后面的要接在它上面，今晚不开新的` };
  const queue = queueFromMain(root);
  const openIds = new Set(open.map((p) => branchId(p.headRefName)));
  const item = wantId ? queue.items.find((it) => it.id === wantId) : pickNext(queue, openIds);
  if (wantId && !item) return { fail: `书单里没有 ${wantId}` };
  if (!item) return { skip: '书单做完了：在 daily/queue.json 加新的一份' };
  if (wantId && item.status !== 'todo') return { fail: `${wantId} 的状态是 ${item.status}，不是 todo` };
  return { item };
}

async function runOne({ wantId, night }) {
  const root = repoRoot();
  const startedAt = new Date().toISOString();
  const base = { night: night ?? nightKey(), startedAt };
  const cur = readJson(CURRENT, null);
  if (cur && alive(cur.pid) && cur.pid !== process.pid) return { ...base, outcome: 'skip', why: `已经有一份在跑（${cur.item}，pid ${cur.pid}）` };
  writeJson(CURRENT, { pid: process.pid, startedAt, item: wantId ?? null, night: base.night });
  try {
    const pf = await preflight(root, wantId);
    if (pf.skip) return { ...base, outcome: 'skip', why: pf.skip };
    if (pf.fail) return { ...base, outcome: 'failed', why: pf.fail };
    const { item } = pf;
    const c = await claudeLaunch();
    if (!c.ok) return { ...base, item: item.id, outcome: 'failed', why: `claude 不能用：${c.why}` };

    const wtOut = sh('node', [WT, 'new', `feat/daily-${item.id}`], { cwd: root, timeout: 600_000 });
    const worktree = wtOut.match(/worktree:(\S+)/)?.[1];
    const branch = wtOut.match(/分支 (feat\/[^\s(（]+)/)?.[1];
    if (!worktree || !branch) return { ...base, item: item.id, outcome: 'failed', why: `开 worktree 失败：${wtOut.slice(-300)}` };
    writeJson(CURRENT, { pid: process.pid, startedAt, item: item.id, night: base.night, worktree, branch });

    const brief = fs.readFileSync(path.join(worktree, 'daily/brief.md'), 'utf8');
    const prompt = buildPrompt(brief, item, worktree, branch);
    const logFile = path.join(STATE, 'logs', `${base.night}-${item.id}.json`);
    fs.mkdirSync(path.dirname(logFile), { recursive: true });
    // 先加载技能再干活：白话准则（plain-classics）、日志与 learned 的写法（starter-pack）
    const code = await session(c, prompt, worktree, logFile, TIMEOUT_MIN);

    let reply = null;
    let resultText = '';
    try { const j = JSON.parse(fs.readFileSync(logFile, 'utf8')); resultText = String(j.result ?? ''); } catch {}
    const m = [...resultText.matchAll(/^DAILY (\{.*\})\s*$/gm)].pop();
    if (m) { try { reply = JSON.parse(m[1]); } catch {} }
    let pr = null;
    try { pr = JSON.parse(sh('gh', ['pr', 'list', '-R', GH_REPO, '--head', branch, '--state', 'all', '--json', 'number,url,state']))[0] ?? null; } catch {}

    const out = { ...base, item: item.id, title: `${item.title} ${item.part}`, worktree, branch, log: logFile, finishedAt: new Date().toISOString() };
    if (code === 'timeout') return { ...out, outcome: 'failed', why: `超过 ${TIMEOUT_MIN} 分钟停掉了${pr ? `（已经开了 PR #${pr.number}）` : ''}`, pr: pr?.number };
    if (pr && reply?.ok !== false) return { ...out, outcome: 'done', pr: pr.number, url: pr.url, summary: reply?.summary ?? '' };
    return { ...out, outcome: 'failed', pr: pr?.number, why: reply?.why || (pr ? '会话说没做成' : `会话结束了但没开 PR（退出码 ${code}），看 ${logFile}`) };
  } catch (e) {
    return { ...base, outcome: 'failed', why: String(e.message || e).slice(0, 400) };
  } finally {
    const now = readJson(CURRENT, null);
    if (now?.pid === process.pid) fs.rmSync(CURRENT, { force: true });
  }
}

// ── 补画面（films）───────────────────────────────────────────────────────────

/** 额度还让不让再做一章。used 0–100，resetsAt / now 毫秒，start 今晚开始时用了多少。读数不对一律不做 */
export function filmRoom(conf, { used, resetsAt }, now, start = used) {
  const week = 7 * 24 * 3600_000;
  if (!Number.isFinite(used) || !Number.isFinite(resetsAt) || resetsAt <= now || resetsAt - now > week) return { ok: false, why: '读不到 Claude 周额度' };
  const last = resetsAt - now <= conf.lastHours * 3600_000;
  const pace = (1 - (resetsAt - now) / week) * 100 * conf.pace;
  const stop = last ? conf.lastPct : Math.min(start + conf.nightPct, pace);
  if (used < stop) return { ok: true, stop };
  const why = last ? `周额度已用 ${used.toFixed(1)}%，留 ${100 - conf.lastPct}% 不动` : used >= pace ? `这周用得比进度快（已用 ${used.toFixed(1)}%），留给你用` : `今晚的份额用完了（${conf.nightPct}%）`;
  return { ok: false, stop, why };
}

/** 一轮同时做的几章：照先后取，一本书一轮只取一章（同一本书的故事版与布景是同一个文件，同时改会撞） */
export function pickRound(queue, n) {
  const out = [];
  for (const c of queue) if (out.length < n && !out.some((x) => x.slug === c.slug)) out.push(c);
  return out;
}

/** 一章交回来的改动只许落在这几个文件 */
export const filmPaths = (slug, id) => [`src/story-film/${id}.js`, `src/story-film/${slug}-kit.js`, `translations/story/${slug}.json`, `translations/story/en/${slug}.json`];

/** 一份故事版（中文或英文）：这一章要在，别的章一个字不许变。不合格抛错 */
export function checkStoryChapters(old, now, no, name) {
  if (!now?.chapters?.some((x) => x.no === no)) throw new Error(`没有交${name}`);
  for (const o of old?.chapters ?? []) if (o.no !== no && JSON.stringify(o) !== JSON.stringify(now.chapters.find((x) => x.no === o.no))) throw new Error(`动了第 ${o.no} 章的${name}`);
}

function readUsage() {
  const u = JSON.parse(sh('node', [path.join(PD, 'scripts/claude-usage-fetch.mjs'), '--print'], { timeout: 60_000 })).sevenDay ?? {};
  return { used: Number(u.utilization_precise ?? u.utilization ?? NaN), resetsAt: Date.parse(u.resets_at) };
}

/** 验一章：文件都在、没碰别的、别的章的故事版没变、测试过。不合格抛错 */
function checkFilm(wt, c, before) {
  if (sh('git', ['-C', wt, 'rev-parse', 'HEAD']) !== before) throw new Error('会话自己提交了');
  const changed = sh('git', ['-C', wt, 'status', '--porcelain', '-uall', '--no-renames']).split('\n').filter(Boolean).map((l) => l.trim().replace(/^\S+\s+/, ''));
  const allow = filmPaths(c.slug, c.id);
  const extra = changed.filter((f) => !allow.includes(f));
  if (extra.length) throw new Error(`动了不该动的文件：${extra.slice(0, 3).join('、')}`);
  if (!changed.includes(allow[0])) throw new Error('没有交画面文件');
  for (const [f, name, flag] of [[allow[2], '故事版', []], [allow[3], '英文故事版', ['--en']]]) {
    let old = null;
    try { old = JSON.parse(sh('git', ['-C', wt, 'show', `HEAD:${f}`], { maxBuffer: 32 << 20 })); } catch { /* 这本书第一次有 */ }
    checkStoryChapters(old, readJson(path.join(wt, f), null), c.no, name);
    sh('node', ['scripts/check-story.mjs', ...flag, f], { cwd: wt });
  }
  sh('node', ['--test', '--test-name-pattern', '故事版', 'tests/site.test.mjs'], { cwd: wt, timeout: 600_000, maxBuffer: 32 << 20 });
  return changed;
}

async function runFilms({ night, max }) {
  const root = repoRoot();
  const startedAt = new Date().toISOString();
  const base = { kind: 'films', night: night ?? nightKey(), startedAt };
  const cur = readJson(CURRENT, null);
  if (cur && alive(cur.pid) && cur.pid !== process.pid) return { ...base, outcome: 'skip', why: `已经有一份在跑（${cur.item}，pid ${cur.pid}）` };
  writeJson(CURRENT, { pid: process.pid, startedAt, item: '补画面', night: base.night, kind: 'films' });
  const made = [];
  const bad = [];
  let wt = null;
  try {
    const open = JSON.parse(sh('gh', ['pr', 'list', '-R', GH_REPO, '--state', 'open', '--limit', '50', '--json', 'number,headRefName'])).filter((p) => /^feat\/\d{8}-films$/.test(p.headRefName));
    if (open.length) return { ...base, outcome: 'skip', why: `上一晚的画面还没合并（PR #${open[0].number}）` };
    const c = await claudeLaunch();
    if (!c.ok) return { ...base, outcome: 'failed', why: `claude 不能用：${c.why}` };
    sh('git', ['-C', root, 'fetch', '-q', 'origin', 'main']);
    const conf = JSON.parse(sh('git', ['-C', root, 'show', 'origin/main:daily/films.json']));
    const first = readUsage();
    let room = filmRoom(conf, first, Date.now());
    if (!room.ok) return { ...base, outcome: 'skip', why: room.why };

    const wtOut = sh('node', [WT, 'new', 'feat/films'], { cwd: root, timeout: 600_000 });
    wt = wtOut.match(/worktree:(\S+)/)?.[1];
    const branch = wtOut.match(/分支 (feat\/[^\s(（]+)/)?.[1];
    if (!wt || !branch) return { ...base, outcome: 'failed', why: `开 worktree 失败：${wtOut.slice(-300)}` };
    writeJson(CURRENT, { pid: process.pid, startedAt, item: '补画面', night: base.night, kind: 'films', worktree: wt, branch });
    const runs = readRuns();
    // 当晚新上的那一部先做；以前失败过两次的章不再试
    const freshId = runs.find((r) => r.night === base.night && r.kind !== 'films' && r.outcome === 'done')?.item;
    const fresh = JSON.parse(fs.readFileSync(path.join(wt, 'daily/queue.json'), 'utf8')).items.find((x) => x.id === freshId)?.slug ?? '';
    const fails = {};
    for (const r of runs) for (const b of r.bad ?? []) fails[b.id] = (fails[b.id] ?? 0) + 1;
    const giveUp = Object.keys(fails).filter((id) => fails[id] >= 2);
    const brief = fs.readFileSync(path.join(wt, 'daily/film-brief.md'), 'utf8');
    let used = first.used;
    let stopWhy = '';
    let row = 0;
    const cap = max ?? conf.maxPerNight;
    while (made.length < cap) {
      if (max === undefined && !inWindow(new Date(), FILM_WINDOW)) { stopWhy = '到早上了'; break; }
      if (row >= 2) { stopWhy = '连着两轮一章都没做成'; break; }
      const queue = JSON.parse(sh('node', ['scripts/film-next.mjs', '--json', '--limit', '60', '--new', fresh, '--skip', [...giveUp, ...bad.map((b) => b.id)].join(',')], { cwd: wt })).next;
      const round = pickRound(queue, Math.min(conf.parallel ?? 1, cap - made.length));
      if (!round.length) { stopWhy = '全部做完了'; break; }
      const before = sh('git', ['-C', wt, 'rev-parse', 'HEAD']);
      // 一轮几章同时做：每章一个临时 worktree（不同的书，文件不会撞），做完逐章验、搬回主 worktree 提交
      const jobs = round.map((next) => {
        const dir = path.join(STATE, 'films-tmp', `${base.night}-${next.id}`);
        fs.rmSync(dir, { recursive: true, force: true });
        try { sh('git', ['-C', wt, 'worktree', 'prune']); } catch { /* 没有要清的 */ }
        sh('git', ['-C', wt, 'worktree', 'add', '-q', '--detach', dir, before]);
        if (fs.existsSync(path.join(wt, 'node_modules'))) sh('cp', ['-c', '-R', path.join(wt, 'node_modules'), dir], { timeout: 600_000 });
        const prompt = [brief.trim(), '', '## 这一章', '', '```json', JSON.stringify(next, null, 2), '```', '', `- 目录（所有改动都在这里）：${dir}`].join('\n');
        const logFile = path.join(STATE, 'logs', `${base.night}-film-${next.id}.json`);
        fs.mkdirSync(path.dirname(logFile), { recursive: true });
        return { next, dir, logFile, done: session(c, prompt, dir, logFile, FILM_TIMEOUT_MIN) };
      });
      let okRound = 0;
      for (const j of jobs) {
        const code = await j.done;
        const { next, dir, logFile } = j;
        let text = '';
        try { text = String(JSON.parse(fs.readFileSync(logFile, 'utf8')).result ?? ''); } catch { /* 没有结果 */ }
        let reply = null;
        try { reply = JSON.parse([...text.matchAll(/^`?FILM (\{.*\})`?\s*$/gm)].pop()[1]); } catch { /* 没按格式回 */ }
        try {
          if (code === 'timeout') throw new Error(`超过 ${FILM_TIMEOUT_MIN} 分钟`);
          if (!reply?.ok) throw new Error(reply?.why || '会话没有交回结果');
          const files = checkFilm(dir, next, before);
          for (const x of files) { fs.mkdirSync(path.dirname(path.join(wt, x)), { recursive: true }); fs.copyFileSync(path.join(dir, x), path.join(wt, x)); }
          sh('git', ['-C', wt, 'add', '--', ...files]);
          sh('git', ['-C', wt, 'commit', '-qm', `feat: ${next.title} 的故事版与画面`]);
          made.push({ id: next.id, title: next.title, path: next.path, beats: reply.beats, summary: reply.summary, learned: reply.learned });
          okRound++;
        } catch (e) {
          // 不合格的稿子留一份在本机日志
          bad.push({ id: next.id, why: String(e.stdout || e.message || e).slice(-300) });
          try {
            sh('git', ['-C', dir, 'add', '-A', '--', '.', ':!node_modules']);
            fs.writeFileSync(logFile.replace(/\.json$/, '.patch'), `${sh('git', ['-C', dir, 'diff', '--cached', before], { maxBuffer: 64 << 20 })}\n`); // sh 会去掉末尾换行，补回来 git apply 才认
          } catch { /* 留不下也不碍事 */ }
        } finally {
          try { sh('git', ['-C', wt, 'worktree', 'remove', '--force', dir], { timeout: 600_000 }); } catch { fs.rmSync(dir, { recursive: true, force: true }); }
        }
      }
      row = okRound ? 0 : row + 1;
      const u = readUsage();
      room = filmRoom(conf, u, Date.now(), first.used);
      if (Number.isFinite(u.used)) used = u.used;
      if (!room.ok) { stopWhy = room.why; break; }
    }
    const out = { ...base, made, bad, usedFrom: first.used, usedTo: used, stopWhy: stopWhy || '到每晚上限了', finishedAt: new Date().toISOString() };
    if (!made.length) {
      try { sh('node', [WT, 'done', wt], { cwd: root }); } catch { /* 留着不碍事 */ }
      return { ...out, outcome: 'failed', why: bad.map((b) => `${b.id}：${b.why}`).join('；').slice(0, 400) || out.stopWhy };
    }
    const learned = made.map((m) => String(m.learned ?? '')).filter((l) => /^\[(skill:[a-z0-9-]+|knowledge|rule|project)\] \S/.test(l));
    const entry = (ls) => [`### feat(film): 每晚补画面：${made.map((m) => m.title).join('、')}`,
      '- **why**: 用户 2026-12-22 定每一章都要有画面，按真实的 Claude 额度每晚补，做完直接上线。',
      `- **what**: ${made.map((m) => `${m.id}（${m.beats} 刻）`).join('、')}：translations/story/ 的中英故事版与 src/story-film/ 的画面。`,
      `- **ripples**: 这几章的中英文页都多了故事版按钮；以后改中文正文要顺着改画面的 at，改分幕或段数要连英文一起改。${bad.length ? `没做成：${bad.map((b) => b.id).join('、')}（失败两次后不再自动试）。` : ''}`,
      `- **verified**: 每章过了 check-story（中英各一次）与故事版测试，会话逐格看过联络表并请子 agent 盲看：${made.map((m) => `${m.id}：${String(m.summary ?? '').replace(/\s+/g, ' ')}`).join('；')}。没有真人看过，没查真机。`,
      `- **keywords**: 故事版, 画面, 每晚补画面, ${made.map((m) => m.id).join(', ')}`,
      ls.length ? `- **learned**:\n${ls.map((l) => `  - ${l.replace(/\s+/g, ' ')}`).join('\n')}` : '- **learned**: 无', ''].join('\n');
    const log = (ls) => sh('node', ['scripts/append-log.mjs'], { cwd: wt, input: entry(ls), stdio: ['pipe', 'pipe', 'pipe'] });
    try { log(learned); } catch { log([]); }
    sh('git', ['-C', wt, 'add', '--', 'logs/entries']);
    sh('git', ['-C', wt, 'commit', '-qm', 'docs(log): 每晚补画面']);
    sh('git', ['-C', wt, 'push', '-q', '-u', 'origin', branch]);
    const body = `${made.map((m) => `- [${m.title}](https://scripture.eden-tan.com${m.path})：${m.beats} 刻。${m.summary ?? ''}`).join('\n')}\n\n周额度 ${first.used.toFixed(1)}% → ${used.toFixed(1)}%。没有真人看过。\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)`;
    const url = sh('gh', ['pr', 'create', '-R', GH_REPO, '--base', 'main', '--head', branch, '--title', `feat: 每晚补画面 · ${made.length} 章`, '--body', body], { cwd: wt }).split('\n').pop();
    return { ...out, outcome: 'done', url, pr: Number(url.match(/\d+$/)?.[0]) || undefined };
  } catch (e) {
    return { ...base, made, bad, outcome: 'failed', why: `${String(e.stderr || e.message || e).slice(0, 400)}${wt && made.length ? `（做好的 ${made.length} 章还在 ${wt}）` : ''}` };
  } finally {
    if (readJson(CURRENT, null)?.pid === process.pid) fs.rmSync(CURRENT, { force: true });
  }
}

/** 今晚轮到补画面了没有。book 是今晚上新的结果，prState 是它的 PR 现在的状态 */
export function filmTurn(runs, night, now, prState, win = FILM_WINDOW) {
  if (!inWindow(now, win) || runs.some((r) => r.night === night && r.kind === 'films')) return 'no';
  const book = runs.find((r) => r.night === night && r.kind !== 'films');
  if (!book) return 'no';
  // 新上的那部要先上线，画面才接得上；等到 04:00 还没合并就先补别的
  if (book.outcome === 'done' && prState === 'OPEN' && now.getHours() < 4) return 'wait';
  return 'go';
}

// ── 给面板的 tick ────────────────────────────────────────────────────────────

const describeFilms = (r) => {
  const n = r.made?.length ?? 0;
  const use = Number.isFinite(r.usedFrom) ? `，周额度 ${r.usedFrom.toFixed(1)}% → ${r.usedTo.toFixed(1)}%` : '';
  if (r.outcome === 'done') return `${r.night} 补了 ${n} 章画面：PR #${r.pr}（${r.made.map((m) => m.title).join('、')}${use}；停下是因为${r.stopWhy}）${r.bad.length ? `，没做成 ${r.bad.map((b) => b.id).join('、')}` : ''}`;
  return `${r.night} ${r.outcome === 'skip' ? '没补画面' : '补画面没做成'}：${r.why}`;
};
const describe = (r) => r.kind === 'films' ? describeFilms(r) : r.outcome === 'done'
  ? `${r.night} 上了《${r.title}》：PR #${r.pr}${r.summary ? `（${r.summary}）` : ''}`
  : r.outcome === 'skip' ? `${r.night} 没开新的一份：${r.why}` : `${r.night} 没做成${r.title ? `《${r.title}》` : ''}：${r.why}`;

function background(cmd, night) {
  const child = spawn(process.execPath, [fileURLToPath(import.meta.url), cmd, '--night', night], { detached: true, stdio: 'ignore', cwd: repoRoot(), env: { ...process.env, SCRIPTURE_REPO: repoRoot() } });
  child.unref();
  return child.pid;
}
function bookPrState(runs, night) {
  const pr = runs.find((r) => r.night === night && r.kind !== 'films')?.pr;
  if (!pr || !inWindow(new Date(), FILM_WINDOW)) return null;
  try { return JSON.parse(sh('gh', ['pr', 'view', String(pr), '-R', GH_REPO, '--json', 'state'])).state; } catch { return null; }
}

async function tick() {
  const lines = [];
  let failed = false;
  // 1. 跑着的那份进程没了却没写结果 → 记中断
  const cur = readJson(CURRENT, null);
  if (cur && !alive(cur.pid)) {
    appendRun({ ...(cur.kind ? { kind: cur.kind } : {}), night: cur.night, startedAt: cur.startedAt, item: cur.item, outcome: 'failed', why: '进程没了，也没写结果（机器睡眠或重启？）', worktree: cur.worktree, branch: cur.branch });
    fs.rmSync(CURRENT, { force: true });
  }
  // 2. 没报过的结果报一次
  const reported = new Set(readJson(REPORTED, []));
  const runs = readRuns();
  for (const r of runs) {
    const key = `${r.night}|${r.startedAt}`;
    if (reported.has(key)) continue;
    lines.push(describe(r));
    if (r.outcome === 'failed') failed = true;
    reported.add(key);
  }
  writeJson(REPORTED, [...reported].slice(-200));
  // 3. 夜里时段、今晚还没开过、没有在跑的 → 后台开一份
  const night = nightKey();
  const live = readJson(CURRENT, null);
  let turn = 'no';
  if (live && alive(live.pid)) lines.push(`正在做${live.item ? ` ${live.item}` : ''}（${live.startedAt.slice(11, 16)} UTC 开始）`);
  else if (inWindow() && !runs.some((r) => r.night === night && r.kind !== 'films')) lines.push(`开始做今晚的一份（pid ${background('run', night)}）`);
  else if ((turn = filmTurn(runs, night, new Date(), bookPrState(runs, night))) !== 'no') {
    lines.push(turn === 'wait' ? '新上的经书还没合并，合并后再补画面' : `开始补画面（pid ${background('films', night)}）`);
  } else if (!lines.length) lines.push(inWindow() ? '今晚已经做过' : `不在夜里时段（${WINDOW.join('–')}）`);
  return { failed, line: lines.join(' · ') };
}

// ── 入口 ──────────────────────────────────────────────────────────────────────

async function main() {
  const [cmd, ...rest] = process.argv.slice(2);
  const arg = (k) => { const i = rest.indexOf(k); return i >= 0 ? rest[i + 1] : undefined; };
  if (cmd === 'plan') {
    const root = repoRoot();
    const pf = await preflight(root, arg('--item'));
    if (!pf.item) { console.log(pf.skip || pf.fail); return; }
    const brief = sh('git', ['-C', root, 'show', 'origin/main:daily/brief.md'], { maxBuffer: 8 << 20 });
    console.log(buildPrompt(brief, pf.item, '<worktree>', '<branch>'));
    return;
  }
  if (cmd === 'run') {
    const r = await runOne({ wantId: arg('--item'), night: arg('--night') });
    appendRun(r);
    console.log(describe(r));
    process.exitCode = r.outcome === 'failed' ? 1 : 0;
    return;
  }
  if (cmd === 'films') {
    const r = await runFilms({ night: arg('--night'), max: arg('--max') ? Number(arg('--max')) : undefined });
    appendRun(r);
    console.log(describe(r));
    process.exitCode = r.outcome === 'failed' ? 1 : 0;
    return;
  }
  if (cmd === 'tick') {
    const r = await tick();
    console.log(rest.includes('--json') ? JSON.stringify(r) : r.line);
    process.exitCode = r.failed ? 1 : 0;
    return;
  }
  if (cmd === 'status') {
    for (const r of readRuns().slice(-10)) console.log(describe(r));
    const cur = readJson(CURRENT, null);
    if (cur) console.log(`在跑：${cur.item ?? '(准备中)'}，pid ${cur.pid}${alive(cur.pid) ? '' : '（进程已经没了）'}`);
    return;
  }
  console.log('用法：node scripts/daily-run.mjs plan | run [--item <id>] | films [--max <n>] | tick [--json] | status');
  process.exitCode = 2;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) await main();
