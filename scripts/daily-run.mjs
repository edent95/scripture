#!/usr/bin/env node
/**
 * 每天自动上一份经书（用户 2026-12-04 定：中国经典、佛经、巴利文经；CI 过了就自动上线）。
 *
 *   node scripts/daily-run.mjs plan                 看下一份是什么、会发给 Claude 的任务说明（不动任何东西）
 *   node scripts/daily-run.mjs run [--item <id>]    现在就做一份（前台跑完，手动试跑用）
 *   node scripts/daily-run.mjs tick [--json]        给面板定时任务每 30 分钟调一次：收昨晚的结果、到了夜里时段就在后台开一份
 *   node scripts/daily-run.mjs status               最近几次的结果
 *
 * 一份的流程：从 origin/main 的 daily/queue.json 取第一份 todo → 面板 wt.mjs 开 worktree →
 * `claude -p`（只用订阅登录，绝不走 API 计费：环境与检查用面板的 scripts/lib/claude-cli.mjs）照 daily/brief.md 做完、
 * 开 PR（同一个 PR 里把这一份标成 done）→ 面板等 CI 通过后自动合并 → deploy.yml 上线。
 *
 * 不开新的一份的情况（都写进结果，不算失败）：不在夜里时段、今晚已经开过、上一份的 PR 还没合并（后面的章要接在它上面）、
 * 书单做完了、claude 不是订阅登录（这一条算失败，要人处理）。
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
    const code = await new Promise((resolve) => {
      const fd = fs.openSync(logFile, 'w');
      // 先加载技能再干活：白话准则（plain-classics）、日志与 learned 的写法（starter-pack）
      const child = spawn(c.bin, ['-p', '--output-format', 'json', '--permission-mode', 'auto', prompt], {
        cwd: worktree, stdio: ['ignore', fd, fd], detached: true, env: c.env({ SCRIPTURE_DAILY: '1' }),
      });
      fs.closeSync(fd);
      const timer = setTimeout(() => { try { process.kill(-child.pid, 'SIGTERM'); } catch {} resolve('timeout'); }, TIMEOUT_MIN * 60_000);
      child.on('exit', (code) => { clearTimeout(timer); resolve(code); });
    });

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

// ── 给面板的 tick ────────────────────────────────────────────────────────────

const describe = (r) => r.outcome === 'done'
  ? `${r.night} 上了《${r.title}》：PR #${r.pr}${r.summary ? `（${r.summary}）` : ''}`
  : r.outcome === 'skip' ? `${r.night} 没开新的一份：${r.why}` : `${r.night} 没做成${r.title ? `《${r.title}》` : ''}：${r.why}`;

async function tick() {
  const lines = [];
  let failed = false;
  // 1. 跑着的那份进程没了却没写结果 → 记中断
  const cur = readJson(CURRENT, null);
  if (cur && !alive(cur.pid)) {
    appendRun({ night: cur.night, startedAt: cur.startedAt, item: cur.item, outcome: 'failed', why: '进程没了，也没写结果（机器睡眠或重启？）', worktree: cur.worktree, branch: cur.branch });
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
  if (live && alive(live.pid)) lines.push(`正在做${live.item ? ` ${live.item}` : ''}（${live.startedAt.slice(11, 16)} UTC 开始）`);
  else if (inWindow() && !runs.some((r) => r.night === night)) {
    const child = spawn(process.execPath, [fileURLToPath(import.meta.url), 'run', '--night', night], { detached: true, stdio: 'ignore', cwd: repoRoot(), env: { ...process.env, SCRIPTURE_REPO: repoRoot() } });
    child.unref();
    lines.push(`开始做今晚的一份（pid ${child.pid}）`);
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
  console.log('用法：node scripts/daily-run.mjs plan | run [--item <id>] | tick [--json] | status');
  process.exitCode = 2;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) await main();
