import assert from 'node:assert/strict';
import test from 'node:test';

test('SQLite preserves rows and indexes when a column becomes required', async (t) => {
  let DatabaseSync;
  try {
    ({ DatabaseSync } = await import('node:sqlite'));
  } catch (error) {
    if (error.code !== 'ERR_UNKNOWN_BUILTIN_MODULE') throw error;
    t.skip('This Node runtime does not expose node:sqlite');
    return;
  }
  const db = new DatabaseSync(':memory:');
  t.after(() => db.close());
  const { version } = db.prepare('SELECT sqlite_version() AS version').get();
  const [major, minor] = version.split('.').map(Number);
  if (major < 3 || (major === 3 && minor < 53)) {
    t.skip(`SQLite ${version} needs the rebuild path`);
    return;
  }
  db.exec('CREATE TABLE weather(id INTEGER PRIMARY KEY, forecast TEXT);');
  db.exec('CREATE INDEX weather_forecast ON weather(forecast);');
  db.exec("INSERT INTO weather VALUES (1, 'clear'), (2, NULL);");
  const alter = 'ALTER TABLE weather ALTER COLUMN forecast SET NOT NULL';
  const lookup = db.prepare('SELECT forecast FROM weather WHERE id = ?');
  const column = db.prepare("SELECT [notnull] AS required FROM pragma_table_info('weather') WHERE name = 'forecast'");

  assert.throws(() => db.exec(alter), { code: 'ERR_SQLITE_ERROR', errcode: 19 });
  assert.equal(column.get().required, 0);
  assert.equal(lookup.get(1).forecast, 'clear');
  assert.equal(lookup.get(2).forecast, null);

  db.exec("UPDATE weather SET forecast = 'unknown' WHERE forecast IS NULL;");
  db.exec(alter);
  assert.equal(column.get().required, 1);
  assert.throws(() => db.exec('INSERT INTO weather VALUES (3, NULL);'), /NOT NULL/i);
  db.exec("INSERT INTO weather VALUES (3, 'rain');");
  assert.deepEqual(db.prepare('SELECT forecast FROM weather ORDER BY id').all().map(row => row.forecast),
    ['clear', 'unknown', 'rain']);
  assert(db.prepare("SELECT name FROM pragma_index_list('weather') WHERE name = 'weather_forecast'").get());
  assert.equal(db.prepare('PRAGMA integrity_check').get().integrity_check, 'ok');
  t.diagnostic(`SQLite ${version} via Node ${process.versions.node}`);
});
