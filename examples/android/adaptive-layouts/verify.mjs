import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const observations = JSON.parse(readFileSync(new URL('./observations.json', import.meta.url), 'utf8'));
const variants = [
  ['target36-locked', 36, 'locked', 'portrait', false, true],
  ['target37-locked', 37, 'locked', 'portrait', false, true],
  ['target37-adaptive', 37, 'adaptive', 'unspecified', true, false],
];

assert.equal(observations.deviceApi, 37);
assert.equal(observations.observedOn, '2026-11-30');
assert.deepEqual(Object.keys(observations.variants).sort(), variants.map(([name]) => name).sort());

const snapshots = new Map();
for (const snapshot of observations.snapshots) {
  const key = `${snapshot.screen}.${snapshot.variant}.${snapshot.phase}`;
  assert.ok(!snapshots.has(key), `Duplicate capture ${key}`);
  snapshots.set(key, snapshot);
}
assert.equal(snapshots.size, 12);

function checkSnapshot(key, expected) {
  const snapshot = snapshots.get(key);
  assert.ok(snapshot, `Missing capture ${key}`);
  const { smallestWidth, width, height, displayRotation } = snapshot;
  assert.deepEqual([smallestWidth, width, height, displayRotation], expected, key);
  return { width, height, displayRotation };
}

const results = [];
for (const [name, targetSdk, suffix, orientation, resizeable, optedOut] of variants) {
  assert.deepEqual(observations.variants[name], { targetSdk, orientation, resizeable, optOut: optedOut });

  for (const [screen, smallestWidth, height] of [['phone', 320, 690], ['large', 800, 1280]]) {
    const rotates = suffix === 'adaptive' || (screen === 'large' && targetSdk === 37);
    const rotation = rotates || screen === 'large' ? 90 : 0;
    const prefix = `${screen}.${name}`;
    const before = checkSnapshot(`${prefix}.portrait`, [smallestWidth, smallestWidth, height, 0]);
    const after = checkSnapshot(`${prefix}.rotate`,
      [smallestWidth, rotates ? height : smallestWidth, rotates ? smallestWidth : height, rotation]);
    results.push({ smallestWidth, targetSdk, manifest: suffix, before, after });
  }
}

console.log(JSON.stringify({
  evidenceKind: 'recorded_emulator_geometry',
  observedOn: observations.observedOn,
  deviceApi: observations.deviceApi,
  snapshotsChecked: snapshots.size,
  results,
}, null, 2));
