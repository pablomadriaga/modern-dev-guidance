import assert from 'node:assert/strict';
import test from 'node:test';

function assertIsoDate(value) {
  if (typeof value !== 'string' || value.length !== 10 || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    throw new RangeError('Expected a four-digit ISO calendar date');
  }
}

function legacyAddDays(input, days) {
  assertIsoDate(input);
  const date = new Date(`${input}T00:00:00Z`);
  if (date.toISOString().slice(0, 10) !== input) throw new RangeError('Invalid ISO calendar date');
  date.setUTCDate(date.getUTCDate() + days);
  const result = date.toISOString().split('T')[0];
  assertIsoDate(result);
  return result;
}

function temporalAddDays(input, days) {
  assertIsoDate(input);
  const result = Temporal.PlainDate.from(input).add({ days }).toString();
  assertIsoDate(result);
  return result;
}

const valid = [
  ['2024-02-28', 1, '2024-02-29'],
  ['2024-02-28', 2, '2024-03-01'],
  ['2026-12-31', 1, '2027-01-01'],
  ['2026-03-08', 1, '2026-03-09'],
  ['2026-11-01', -1, '2026-10-31'],
];

function verify(addDays) {
  for (const [input, days, output] of valid) assert.equal(addDays(input, days), output);
  for (const input of ['2026-02-29', '2026-02-30', '2026-04-05T00:00:00-03:00', '04/05/2026']) {
    assert.throws(() => addDays(input, 1), RangeError);
  }
  assert.throws(() => addDays('9999-12-31', 1), RangeError);
}

test('the UTC fallback adds day-only values and rejects invalid dates', () => verify(legacyAddDays));

const native = Number(process.versions.node.split('.')[0]) === 26;
test('native Temporal preserves the same date-only contract', { skip: !native && 'Run without flags on Node 26' }, () => {
  assert.equal(typeof globalThis.Temporal?.PlainDate, 'function');
  verify(temporalAddDays);
});
