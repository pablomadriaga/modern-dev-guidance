import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const runs = JSON.parse(readFileSync(new URL('./results.json', import.meta.url), 'utf8'));
assert.deepEqual(runs.map(({ Version }) => Version), ['37.3.10', '36.5.10', '36.5.10', '37.3.10']);
const fingerprint = runs[0].Fingerprint;
assert(fingerprint);
for (const run of runs) {
  assert.equal(run.Status, 'booted', run.Run);
  assert.equal(run.GuestApi, '37', run.Run);
  assert.equal(run.Fingerprint, fingerprint, run.Run);
  assert.equal(run.SnapshotFiles, 0, run.Run);
  assert(Number.isFinite(run.BootSeconds) && run.BootSeconds > 0, run.Run);
}

const meanBootSeconds = (version) => {
  const times = runs.filter(({ Version }) => Version === version).map(({ BootSeconds }) => BootSeconds);
  return times.reduce((sum, seconds) => sum + seconds, 0) / times.length;
};
const previous = meanBootSeconds('36.5.10');
const current = meanBootSeconds('37.3.10');
console.log(JSON.stringify({
  runs: runs.length,
  snapshotFiles: 0,
  meanBootSeconds: { '36.5.10': previous, '37.3.10': current },
  differenceSeconds: previous - current,
  reductionPercent: (1 - current / previous) * 100,
}, null, 2));
