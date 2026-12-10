import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';

const scratchParent = realpathSync(tmpdir());
const fixture = mkdtempSync(join(scratchParent, 'mdg-git-history-'));
const config = join(fixture, 'gitconfig');
writeFileSync(config, '');
const env = { ...process.env, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: config };
for (const key of ['GIT_DIR', 'GIT_COMMON_DIR', 'GIT_WORK_TREE', 'GIT_INDEX_FILE', 'GIT_CONFIG_COUNT', 'GIT_CONFIG_PARAMETERS']) delete env[key];

function git(args, options = {}) {
  const result = spawnSync('git', args, { cwd: fixture, env: { ...env, ...options }, encoding: 'utf8' });
  if (result.error) throw result.error;
  assert.equal(result.status, 0, `${args.join(' ')}\n${result.stderr}`);
  return result.stdout.trim();
}

function commit(label, minute) {
  const stamp = `2026-01-02T12:0${minute}:00Z`;
  git(['commit', '-qm', label, '--allow-empty'], { GIT_AUTHOR_DATE: stamp, GIT_COMMITTER_DATE: stamp });
  return git(['rev-parse', 'HEAD']);
}

try {
  const version = git(['--version']);
  git(['init', '-q', '-b', 'main']);
  git(['config', 'user.name', 'Fixture']);
  git(['config', 'user.email', 'fixture@example.invalid']);
  const root = commit('root', 0);
  const first = commit('first main change', 1);
  git(['switch', '-qc', 'side']);
  const sibling = commit('side change', 2);
  git(['switch', '-q', 'main']);
  const second = commit('second main change', 3);
  git(['merge', '-q', '--no-ff', 'side', '-m', 'merge side'], {
    GIT_AUTHOR_DATE: '2026-01-02T12:04:00Z',
    GIT_COMMITTER_DATE: '2026-01-02T12:04:00Z',
  });

  const expected = [root, first, second];
  const entire = git(['rev-list', '--first-parent', '--reverse', 'HEAD']).split(/\r?\n/);
  assert.deepEqual(entire.slice(0, 3), expected);
  const selected = git(['rev-list', '--first-parent', '--max-count-oldest=3', '--reverse', 'HEAD']).split(/\r?\n/);
  assert.deepEqual(selected, expected);
  assert(!selected.includes(sibling));
  const newest = git(['rev-list', '--first-parent', '--max-count=3', '--reverse', 'HEAD']).split(/\r?\n/);
  assert.notDeepEqual(newest, expected);
  assert.deepEqual(git(['rev-list', '--first-parent', '--max-count-oldest=99', '--reverse', 'HEAD']).split(/\r?\n/), entire);
  console.log(`${version}: first-parent selection matches the fallback and excludes the merged side commit.`);
} finally {
  assert.equal(dirname(realpathSync(fixture)), scratchParent);
  rmSync(fixture, { recursive: true, force: true });
}
