import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const root = fileURLToPath(new URL('../', import.meta.url));

function copyProject(t) {
  const directory = mkdtempSync(join(tmpdir(), 'modern-dev-guidance-test-'));
  t.after(() => rmSync(directory, { recursive: true, force: true }));
  for (const name of ['tools', 'catalog', 'examples', 'lib']) {
    const source = join(root, name);
    if (existsSync(source)) cpSync(source, join(directory, name), { recursive: true });
  }
  return directory;
}

function build(directory, ...args) {
  return spawnSync(process.execPath, [join(directory, 'tools', 'build-catalog.mjs'), ...args], {
    cwd: tmpdir(),
    encoding: 'utf8',
  });
}

function readIndex(directory, output = 'dist') {
  return JSON.parse(readFileSync(join(directory, output, 'catalog.json'), 'utf8'));
}

test('guide navigation and its evidence note use the same public title', t=>{
  const dir = copyProject(t);
  const folder = join(dir, 'catalog/go/collections/reverse-slice');
  const guide = join(folder, 'guide.md');
  const note = join(folder, 'reverse-slice-verification.md');
  const original = readFileSync(guide, 'utf8');
  writeFileSync(guide, original.replace('[Documentary evidence]', '[Verification]'));
  assert.match(build(dir).stderr, /expected \[Documentary evidence\]/);
  writeFileSync(guide, original);
  writeFileSync(note, readFileSync(note, 'utf8').replace(/^# Documentary evidence/, '# Verification'));
  assert.match(build(dir).stderr, /expected a Documentary evidence heading/);
});

test('only an enumerated, complete and distinct publication list can have an empty backlog', t=>{
  const dir=copyProject(t);
  const file=join(dir,'catalog/coverage.json');
  const data=JSON.parse(readFileSync(file,'utf8'));
  const c=data.find(r=>r.status==='enumerated'&&r.publications.length>1);
  const run=()=>{
    writeFileSync(file,JSON.stringify(data));
    return build(dir);
  };
  c.remaining='';
  const closed=run();
  assert.equal(closed.status,0,closed.stderr);
  c.status='pending';
  assert.match(run().stderr,/invalid coverage record/);
  c.status='enumerated';
  c.expected_count++;
  assert.match(run().stderr,/invalid coverage record/);
  c.expected_count--;
  c.publications[1]=c.publications[0];
  assert.match(run().stderr,/invalid coverage record/);
});

test('generates all source guides and reproducible bytes without Git metadata or upstream', (t) => {
  const directory = copyProject(t);
  for (const name of ['.git', '.gitmodules', 'upstream', 'node_modules']) {
    assert.equal(existsSync(join(directory, name)), false);
  }
  const first = build(directory);
  assert.equal(first.status, 0, first.stderr);
  const index = readIndex(directory);
  assert.equal(index.schema_version, '2.0.0');
  const snapshot = JSON.parse(readFileSync(join(directory, 'catalog/snapshot.json'), 'utf8'));
  assert.equal(index.window.through, snapshot.as_of);
  const catalog = join(directory, 'catalog');
  const folders = (path) => readdirSync(path, { withFileTypes: true })
    .filter((entry) => entry.isDirectory()).map(({ name }) => name).sort();
  const technologies = folders(catalog);
  assert.deepEqual(technologies, index.technologies.map(({ id }) => id).sort());
  const expected = technologies.flatMap((technology) => folders(join(catalog, technology)).flatMap((area) =>
    folders(join(catalog, technology, area)).map((task) => `catalog/${technology}/${area}/${task}`))).sort();
  assert.deepEqual(index.guides.map(({ source_path }) => source_path).sort(), expected);
  assert.deepEqual([...new Set(index.guides.map(({ technology }) => technology))].sort(), technologies);
  for (const { id, technology, area, area_title, source_path, body } of index.guides) {
    const slug = id.slice(id.indexOf('.') + 1);
    assert(area && area_title);
    assert.equal(source_path, `catalog/${technology}/${area}/${slug}`);
    const path = join(directory, source_path);
    const notes = ['changes', 'sources', 'verification', 'history'].map((role) => `${slug}-${role}.md`);
    assert.deepEqual(readdirSync(path).sort(), [...notes, 'guide.json', 'guide.md'].sort(), id);
    assert.equal(JSON.parse(readFileSync(join(path, 'guide.json'), 'utf8')).id, id);
    const markdown = readFileSync(join(path, 'guide.md'), 'utf8').replace(/\r\n/g, '\n');
    const navigation = markdown.split('## Explore this guide\n')[1];
    assert(navigation, `${id}: missing Markdown navigation`);
    for (const note of notes) assert(navigation.includes(`(${note})`), `${id}: missing link to ${note}`);
    assert(navigation.includes(`[Documentary evidence](${slug}-verification.md)`), id);
    assert.match(readFileSync(join(path, notes[2]), 'utf8'), /^# Documentary evidence(?: · [^\r\n]+)?\r?\n/, id);
    assert(!body.includes('## Explore this guide'));
  }
  assert(index.guides.every(({ body, event_ids }) => body.startsWith('# ') && event_ids.length > 0));
  assert(index.views.historical_event_ids.includes('go.slices-backward.introduced'));
  assert(index.views.recent_event_ids.includes('go.slices-backward.detector'));
  assert(index.views.historical_event_ids.includes('express.named-wildcards.5-0'));
  const sqliteChange = index.events.find(e => e.id === 'sqlite.alter-column-nullability');
  assert.equal(sqliteChange.date, '2026-04-09');
  assert.equal(index.views.recent_event_ids.includes(sqliteChange.id), sqliteChange.date >= index.window.from);
  assert.equal(index.views.historical_event_ids.includes(sqliteChange.id), sqliteChange.date < index.window.from);
  assert(index.views.historical_event_ids.includes('android.workmanager.min-sdk-23'));
  assert(index.views.recent_event_ids.includes('android.workmanager.min-sdk-24'));
  assert.equal(index.guides.find(({ id }) => id === 'android.contacts-picker').status, 'documented');
  assert(index.evidence.some(({ guide_id, kind, status }) =>
    guide_id === 'android.contacts-picker' && kind === 'compile' && status === 'passed'));
  assert(index.evidence.some(({ guide_id, kind, status }) =>
    guide_id === 'android.contacts-picker' && kind === 'behavior' && status === 'pending'));
  for (const id of ['express', 'fastify', 'python']) assert(index.technologies.some((entry) => entry.id === id));
  for (const id of ['java', 'kotlin', 'gradle']) {
    assert(index.technologies.some((entry) => entry.id === id));
    assert(index.coverage.some(({ technology, status }) => technology === id && status === 'pending'));
  }
  assert(index.coverage.some(({ status }) => status === 'pending'));

  const repeat = build(directory, '--out', 'repeat');
  assert.equal(repeat.status, 0, repeat.stderr);
  const original = readFileSync(join(directory, 'dist', 'catalog.json'));
  assert.deepEqual(readFileSync(join(directory, 'repeat', 'catalog.json')), original);
  const checksum = createHash('sha256').update(original).digest('hex');
  assert.equal(readFileSync(join(directory, 'dist', 'catalog.sha256'), 'utf8'),
    `${checksum}  catalog.json\n`);
});

test('moves a dated event into history after the inclusive calendar boundary', (t) => {
  const directory = copyProject(t);
  for (const [date, view] of [['2027-06-13', 'recent_event_ids'], ['2027-06-14', 'historical_event_ids']]) {
    const run = build(directory, '--as-of', date, '--out', date);
    assert.equal(run.status, 0, run.stderr);
    const index = readIndex(directory, date);
    const event = 'powershell.autosize.lts';
    assert(index.views[view].includes(event));
    assert(index.views.current_guide_ids.includes('powershell.autosize-default-tables'));
  }
  const clamped = build(directory, '--as-of', '2026-12-31', '--out', 'clamped');
  assert.equal(clamped.status, 0, clamped.stderr);
  assert.equal(readIndex(directory, 'clamped').window.from, '2026-04-30');
});

test('keeps the WorkManager guide and both release references when the API 24 change moves into history', (t) => {
  const directory = copyProject(t);
  const guideId = 'android.workmanager-min-sdk';
  const recent = 'android.workmanager.min-sdk-24';
  const historical = 'android.workmanager.min-sdk-23';
  const path = join(directory, 'catalog', 'android-jetpack', 'background-work', 'workmanager-min-sdk');
  const history = readFileSync(join(path, 'workmanager-min-sdk-history.md'), 'utf8');
  assert(history.includes('(workmanager-min-sdk-changes.md#workmanager-2110)'));
  assert(history.includes('(workmanager-min-sdk-changes.md#workmanager-2120)'));
  const archivedBodies = [];
  for (const [date, view] of [['2027-05-23', 'recent_event_ids'], ['2027-05-24', 'historical_event_ids']]) {
    const run = build(directory, '--as-of', date, '--out', date);
    assert.equal(run.status, 0, run.stderr);
    const index = readIndex(directory, date);
    const guide = index.guides.find(({ id }) => id === guideId);
    assert(index.views[view].includes(recent));
    assert(index.views.historical_event_ids.includes(historical));
    assert(index.views.current_guide_ids.includes(guideId));
    assert.deepEqual(guide.event_ids, [recent, historical]);
    archivedBodies.push(guide.body);
  }
  assert.equal(archivedBodies[0], archivedBodies[1]);
});

test('rejects dangling evidence and leaves the previous index intact', (t) => {
  const directory = copyProject(t);
  const initial = build(directory);
  assert.equal(initial.status, 0, initial.stderr);
  const output = join(directory, 'dist', 'catalog.json');
  const original = readFileSync(output, 'utf8');
  const file = join(directory, 'catalog', 'evidence.json');
  const evidence = JSON.parse(readFileSync(file, 'utf8'));
  evidence[0].guide_id = 'missing.guide';
  writeFileSync(file, JSON.stringify(evidence));
  const rejected = build(directory);
  assert.notEqual(rejected.status, 0);
  assert.match(rejected.stderr, /missing\.guide/);
  assert.equal(readFileSync(output, 'utf8'), original);
});

test('rejects invalid dates without creating an output', (t) => {
  const directory = copyProject(t);
  const rejected = build(directory, '--as-of', '2027-02-30');
  assert.notEqual(rejected.status, 0);
  assert.match(rejected.stderr, /2027-02-30/);
  assert.equal(existsSync(join(directory, 'dist', 'catalog.json')), false);
});

test('rejects evidence paths outside the catalog workspace', (t) => {
  const directory = copyProject(t);
  const file = join(directory, 'catalog', 'evidence.json');
  const evidence = JSON.parse(readFileSync(file, 'utf8'));
  evidence.find(({ fixture }) => fixture).fixture = '../outside.txt';
  writeFileSync(file, JSON.stringify(evidence));
  const rejected = build(directory);
  assert.notEqual(rejected.status, 0);
  assert.match(rejected.stderr, /outside\.txt/);
});

test('rejects a guide condition that uses an unregistered environment dimension', (t) => {
  const directory = copyProject(t);
  const file = join(directory, 'catalog', 'go', 'collections', 'reverse-slice', 'guide.json');
  const guide = JSON.parse(readFileSync(file, 'utf8'));
  guide.alternatives[0].when.dimension = 'go.version-typo';
  writeFileSync(file, JSON.stringify(guide));
  const rejected = build(directory);
  assert.notEqual(rejected.status, 0);
  assert.match(rejected.stderr, /go\.version-typo/);
});

test('does not accept a verified claim after its behavioral evidence is removed', (t) => {
  const directory = copyProject(t);
  const file = join(directory, 'catalog', 'evidence.json');
  const evidence = JSON.parse(readFileSync(file, 'utf8'));
  writeFileSync(file, JSON.stringify(evidence.filter(({ id }) => id !== 'go.reverse.behavior')));
  const rejected = build(directory);
  assert.notEqual(rejected.status, 0);
  assert.match(rejected.stderr, /go\.reverse-slice.*requires executed behavior/);
});

test('rejects a guide stored under the wrong technology', (t) => {
  const directory = copyProject(t);
  renameSync(join(directory, 'catalog', 'go', 'collections', 'reverse-slice'), join(directory, 'catalog', 'node', 'http', 'reverse-slice'));
  const rejected = build(directory);
  assert.notEqual(rejected.status, 0);
  assert.match(rejected.stderr, /go\.reverse-slice: technology directory node must match go/);
});

test('preserves outputs when executed evidence has the wrong field types', (t) => {
  const directory = copyProject(t);
  const initial = build(directory);
  assert.equal(initial.status, 0, initial.stderr);
  const output = join(directory, 'dist', 'catalog.json');
  const original = readFileSync(output, 'utf8');
  const file = join(directory, 'catalog', 'evidence.json');
  const evidence = JSON.parse(readFileSync(file, 'utf8'));
  const record = evidence.find(({ id }) => id === 'go.reverse.behavior');
  assert.ok(record);
  record.environment = 'Windows';
  record.command = 17;
  record.result = { verified: true };
  writeFileSync(file, JSON.stringify(evidence));
  const rejected = build(directory);
  assert.notEqual(rejected.status, 0);
  assert.match(rejected.stderr, /go\.reverse\.behavior/);
  assert.equal(readFileSync(output, 'utf8'), original);
});

test('keeps the existing index when the output checksum path is unusable', (t) => {
  const directory = copyProject(t);
  mkdirSync(join(directory, 'dist', 'catalog.sha256'), { recursive: true });
  const index = join(directory, 'dist', 'catalog.json');
  writeFileSync(index, 'previous index\n');
  const rejected = build(directory);
  assert.notEqual(rejected.status, 0);
  assert.match(rejected.stderr, /catalog\.sha256/);
  assert.ok(readFileSync(index, 'utf8') === 'previous index\n', 'the previous index was replaced');
  assert.equal(existsSync(join(directory, 'dist', '.build-lock')), false);
});
