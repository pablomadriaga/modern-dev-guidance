import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import test from 'node:test';

test('finalize a seed statement separately from the serving connection', (t) => {
  const database = new DatabaseSync(':memory:');
  t.after(() => database.close());
  database.exec('CREATE TABLE weather (city TEXT PRIMARY KEY, temperature INTEGER)');
  const lookup = database.prepare('SELECT city, temperature FROM weather ORDER BY city');
  const insert = database.prepare('INSERT INTO weather VALUES (?, ?)');
  const [major, minor] = process.versions.node.split('.').map(Number);
  const hasFinalizer = (major === 24 && minor >= 22) || (major === 26 && minor >= 8);

  try {
    insert.run('córdoba', 19);
    insert.run('buenos-aires', 23);
  } finally {
    if (hasFinalizer) insert.close();
  }

  if (hasFinalizer) {
    assert.throws(() => insert.run('rosario', 21), { code: 'ERR_INVALID_STATE' });
    assert.throws(() => insert.close(), { code: 'ERR_INVALID_STATE' });
    assert.doesNotThrow(() => insert[Symbol.dispose]());
  } else {
    assert.equal(insert.close, undefined);
    assert.equal(insert[Symbol.dispose], undefined);
  }
  assert.deepEqual(lookup.all().map((row) => ({ ...row })), [
    { city: 'buenos-aires', temperature: 23 },
    { city: 'córdoba', temperature: 19 },
  ]);
  assert.equal(database.prepare('SELECT COUNT(*) AS total FROM weather').get().total, 2);
});
