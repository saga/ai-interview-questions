// npm run question:identity —— 审计 canonical 身份是否曾被原地改写。
// 普通模式扫描 Git 历史，用于定位同一 question.id 的 assessment contract 变化。
// PR gate 使用 --since <base>：只比较合并基线与当前版本中都存在的 ID。
// PR 内新建题目尚未产生已发布的作答证据；允许在 PR 开发过程中修订，不应被草稿提交历史阻塞。

import { execSync } from 'node:child_process';

interface Row {
  id: string;
  topic: string;
  angle: string;
  difficulty: string;
  cognitiveTask: string;
}

function sh(cmd: string): string {
  return execSync(cmd, { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
}

function parseRows(raw: string): Row[] {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return [];
  }
  if (!Array.isArray(parsed)) return [];
  return (parsed as Record<string, unknown>[])
    .filter((q) => typeof q.id === 'string')
    .map((q) => ({
      id: String(q.id),
      topic: String(q.topic ?? ''),
      angle: String(q.angle ?? ''),
      difficulty: String(q.difficulty ?? ''),
      cognitiveTask: String(q.cognitiveTask ?? ''),
    }));
}

function contract(row: Row): string {
  return `${row.topic}×${row.angle}×${row.difficulty}×${row.cognitiveTask}`;
}

function snapshotAt(ref: string): Map<string, Row> {
  const files = sh(`git ls-tree -r --name-only ${ref} -- src/data/questions/`)
    .split('\n')
    .map((s) => s.trim())
    .filter((f) => f.endsWith('.json'));
  const rows = new Map<string, Row>();
  for (const file of files) {
    const source = sh(`git show ${ref}:${file}`);
    for (const row of parseRows(source)) rows.set(row.id, row);
  }
  return rows;
}

const sinceIdx = process.argv.indexOf('--since');
const since = sinceIdx >= 0 ? process.argv[sinceIdx + 1] : undefined;
const gate = process.argv.includes('--gate');
const asJson = process.argv.includes('--json');

if (gate && since) {
  // 只检查 main 基线中已经存在的题目。它们的身份一旦发布就不能原地改写；
  // 本 PR 新增的 ID 没有历史作答证据，不需要检查 PR 内中间提交的草稿状态。
  const baseline = snapshotAt(since);
  const current = snapshotAt('HEAD');
  const violations: { id: string; contracts: string[] }[] = [];
  for (const [id, before] of baseline) {
    const after = current.get(id);
    if (after && contract(before) !== contract(after)) {
      violations.push({ id, contracts: [contract(before), contract(after)] });
    }
  }
  if (asJson) {
    console.log(JSON.stringify({ baselineQuestions: baseline.size, currentQuestions: current.size, violations }, null, 2));
  } else {
    console.log(`比较基线与当前版本：基线 ${baseline.size} 道题，当前 ${current.size} 道题，${violations.length} 个已发布 ID 改变 assessment contract`);
    for (const v of violations.slice(0, 50)) console.log(`  ${v.id}: ${v.contracts.join('  →  ')}`);
    if (violations.length > 50) console.log(`  …另有 ${violations.length - 50} 个`);
  }
  process.exit(violations.length > 0 ? 1 : 0);
}

// 信息模式保留全历史扫描，便于审计历史题目身份变更。
const range = since ? `${since}..HEAD` : 'HEAD';
const commits = sh(`git log --format=%H ${range} -- src/data/questions/`)
  .split('\n').map((s) => s.trim()).filter(Boolean);
const seen = new Map<string, Row[]>();
let scanned = 0;

for (const commit of commits) {
  const files = sh(`git diff-tree --no-commit-id --name-only -r ${commit} -- src/data/questions/`)
    .split('\n').map((s) => s.trim()).filter((f) => f.endsWith('.json'));
  for (const file of files) {
    let source: string;
    try {
      source = sh(`git show ${commit}:${file}`);
    } catch {
      continue;
    }
    const rows = parseRows(source);
    if (!rows.length) continue;
    scanned++;
    for (const row of rows) {
      seen.set(row.id, [...(seen.get(row.id) ?? []), { ...row }]);
    }
  }
}

const violations: { id: string; contracts: string[] }[] = [];
for (const [id, rows] of seen) {
  const contracts = [...new Set(rows.map(contract))];
  if (contracts.length > 1) violations.push({ id, contracts });
}
if (asJson) {
  console.log(JSON.stringify({ scannedCommits: commits.length, scannedFileVersions: scanned, violations }, null, 2));
} else {
  console.log(`扫描 ${commits.length} commits / ${scanned} 文件版本，${violations.length} 个 ID 曾改变 assessment contract`);
  for (const v of violations.slice(0, 50)) console.log(`  ${v.id}: ${v.contracts.join('  →  ')}`);
  if (violations.length > 50) console.log(`  …另有 ${violations.length - 50} 个`);
}
process.exit(gate && violations.length > 0 ? 1 : 0);
