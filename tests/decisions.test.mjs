import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { describeGuide, searchCatalog } from '../lib/decisions.mjs';

const json = (file) => JSON.parse(readFileSync(new URL(file, import.meta.url), 'utf8'));
const catalog = json('../dist/catalog.json');
const profiles = json('../profiles/examples.json');
const node = 'node.blob-stream-as-text';
const context = (facts) => ({ kind: 'existing', targets: [{ id: 'target', facts }] });
const conditions = (id, facts) => describeGuide(catalog, id, context(facts)).targets[0].conditions;
const first = (id, facts) => conditions(id, facts)[0];
const nodeFacts = (runtime) => ({
  'node.runtime': { value: runtime, source: 'engines.node' },
  'node.decoder-mode': { value: 'default-utf8', source: 'task' },
  'node.text-decoder-stream': { value: true, source: 'target' },
});

test('Java compares both syntax forms to the declared release target', () => {
  const evaluate = (facts) => conditions('java.close-owned-resources', facts).map(({ state }) => state);
  for (const release of [7, '1.8', { range: '>=8 <=8' }]) {
    assert.deepEqual(evaluate({ 'java.release-target': release }), ['mismatch', 'match']);
  }
  for (const release of [9, '21']) {
    assert.deepEqual(evaluate({ 'java.release-target': release }), ['match', 'match']);
  }
  assert.deepEqual(evaluate({ 'java.release-target': '6' }), ['mismatch', 'mismatch']);
  assert.deepEqual(evaluate({ 'java.jdk': 21 }), ['unknown', 'unknown']);
});

test('Android orientation references distinguish the device, target and display width', () => {
  const compare = (device, target, width) => first('android.adapt-large-screen-orientation', {
    'android.device-api': device, 'android.target-sdk': target, 'android.display-smallest-width-dp': width,
  });
  assert.equal(compare(37, 37, 800).state, 'match');
  assert.equal(compare(37, 36, 800).state, 'mismatch');
  assert.equal(compare(36, 37, 800).state, 'mismatch');
  assert.equal(compare(37, 37, 320).state, 'mismatch');
  assert.equal(compare(37, 37, 600).state, 'mismatch');
  assert(compare(37, 37, undefined).missing.some(({ dimension }) => dimension === 'android.display-smallest-width-dp'));
});

test('other references retain patch, release and service boundaries', () => {
  const compare = (id, dimension, before, after, facts = {}) => {
    assert.equal(first(id, {...facts, [dimension]: before}).state, 'mismatch', id);
    assert.equal(first(id, {...facts, [dimension]: after}).state, 'match', id);
  };
  compare('node.http-request-cancellation', 'node.runtime', '24.19.0', '24.20.0', {
    'node.http-transport': 'node:http', 'node.abortable-work': true,
  });
  compare('git.first-parent-oldest', 'git.client', '2.54.0.windows.1', 'git version 2.55.0.windows.3');
  compare('sqlite.alter-not-null', 'sqlite.engine', '3.49.1', '3.53.0');
  compare('python.asyncio-timeout-scope', 'python.runtime', '3.10.0', '3.11.0', { 'python.timeout-scope': 'group' });
  compare('ci.same-repo-actions', 'ci.service', 'github-enterprise-server', 'github.com', { 'ci.runner': '2.336.0' });
  compare('express.named-route-wildcards', 'node.runtime', '17.0.0', '18.0.0', { 'express.version': '5.0.0' });
  compare('fastify.full-route-schemas', 'node.runtime', '18.0.0', '20.0.0', {
    'fastify.version': '5.0.0', 'fastify.schema-compiler': 'default',
  });
});

test('all four example profiles return documented conditions without selecting a change', () => {
  const results = profiles.filter(({ guide_id }) => guide_id === node)
    .map((profile) => describeGuide(catalog, node, profile));
  assert.deepEqual(results.map(({ targets }) => targets.map((target) => target.conditions.map(({ state }) => state))), [
    [['match', 'match']], [['mismatch', 'match']], [['mismatch', 'match'], ['match', 'match']],
    [['unknown', 'unknown']],
  ]);
  for (const result of results) {
    assert.equal(result.catalog_version, catalog.catalog_version);
    assert.equal(result.as_of, catalog.as_of);
    assert(result.evidence.some(({ status }) => status === 'pending'));
    for (const key of ['status', 'mode', 'previous_pattern', 'acceptance', 'detector']) {
      assert(!Object.hasOwn(result, key), key);
    }
    for (const target of result.targets) assert(!Object.hasOwn(target, 'selected'));
  }
  assert(results[1].targets[0].conditions[0].checks
    .some(({ source, state }) => source === 'Deployment lock' && state === 'mismatch'));
});

test('a Node release, prerelease, or range is compared against the exact branch boundaries', () => {
  const state = (runtime) => first(node, nodeFacts(runtime)).state;
  for (const runtime of ['24.18.9', '24.19.0-rc.1', '25.0.0-rc.1', '26.0.0', '26.4.99', '25.9.0']) {
    assert.equal(state(runtime), 'mismatch', runtime);
  }
  for (const runtime of ['24.19.0', '26.5.0', '26.5.0+packager']) {
    assert.equal(state(runtime), 'match', runtime);
  }
  assert.equal(state({ range: '>=24.19.0 <25.0.0' }), 'match');
  assert.equal(state({ range: '>=24.18.0 <25.0.0' }), 'unknown');
  assert.equal(state({ range: '>=26.5.0 <=26.5.0' }), 'match');
});

test('conditions identify the decisive decoder requirement and preserve unknown inputs', () => {
  const result = first(node, { ...nodeFacts('26.13.1'),
    'node.decoder-mode': { value: 'custom', source: 'task' },
  });
  assert(result.checks.some(({ dimension, state }) => dimension === 'node.runtime' && state === 'match'));
  assert.deepEqual(result.decisive_checks.map(({ dimension, state }) => [dimension, state]),
    [['node.decoder-mode', 'mismatch']]);
  const [native, explicit] = conditions(node, { 'node.text-decoder-stream': true });
  assert.equal(native.state, 'unknown');
  assert.equal(explicit.state, 'match');
});

test('WorkManager compares each artifact release and FlexBox uses the minor SDK boundary', () => {
  const work = (version, min) => conditions('android.workmanager-min-sdk', {
    'jetpack.artifact': 'androidx.work:work-runtime', 'jetpack.version': version, 'android.min-sdk': min,
  }).map(({ state }) => state);
  assert.deepEqual(work('2.12.0', 23), ['mismatch', 'mismatch']);
  assert.deepEqual(work('2.12.0', 24), ['match', 'mismatch']);
  assert.deepEqual(work('2.11.2', 23), ['mismatch', 'match']);
  assert.deepEqual(work('2.12.0-rc01', 24), ['mismatch', 'mismatch']);
  assert.deepEqual(work('2.12.0', undefined), ['unknown', 'mismatch']);

  const flex = (sdk) => first('android.compose-flexbox', {
    'jetpack.artifact': 'androidx.compose.foundation:foundation-layout',
    'jetpack.channel': 'stable', 'compose.resolved': '1.13.0',
    'android.compile-sdk': sdk, 'android.kotlin': '2.2.10',
  }).state;
  assert.equal(flex('37.0'), 'mismatch');
  assert.equal(flex('37.1'), 'match');
});

test('Firefox capability is derived from the documented threshold when no override is provided', () => {
  const check = (firefox, capable) => first('web.autosize-textarea', {
    'web.firefox': firefox, 'web.autosize-required': true,
    ...(capable === undefined ? {} : { 'web.field-sizing': capable }),
  }).state;
  assert.equal(check('151.0'), 'mismatch');
  assert.equal(check('152.0'), 'match');
  assert.equal(check('152.0', false), 'mismatch');
});

test('PowerShell documents distinct output conditions and accepts a four-part desktop version', () => {
  const guide = 'powershell.autosize-default-tables';
  const facts = { 'powershell.edition': 'Core', 'powershell.runtime': '7.6.10',
    'powershell.output': 'human', 'powershell.view': 'implicit', 'powershell.finite': false };
  assert.equal(conditions(guide, facts)[1].state, 'match');
  assert.equal(first(guide, {...facts, 'powershell.finite': true}).state, 'match');
  assert.equal(conditions(guide, {...facts, 'powershell.output': 'machine'})[2].state, 'match');
  assert.equal(conditions(guide, {...facts, 'powershell.runtime': '5.1.26100.9818'})[1].state, 'match');
});

test('search folds accents and supports aliases plus technology filtering', () => {
  const ids = ({ query, technology }) => searchCatalog(catalog, { query, technology }).map(({ id }) => id);
  assert.deepEqual(ids({ query: 'leer Blob por partes', technology: 'node' }), [node]);
  assert.deepEqual(ids({ query: 'Autoajustar AREA', technology: 'web' }), ['web.autosize-textarea']);
  assert.deepEqual(ids({ query: 'leer Blob por partes', technology: 'go' }), []);
  assert.deepEqual(ids({ query: node }), [node]);
});

test('search finds the Java HTTP client and PowerShell cmdlet by their API names', () => {
  const cases = [
    ['HttpClient HTTP/3', 'java', 'java.http3-http-client'],
    ['New-FileCatalog', 'powershell', 'powershell.sha1-file-catalog-warning'],
    ['New-FileCatalog SHA-1', 'powershell', 'powershell.sha1-file-catalog-warning'],
  ];
  for (const [query, technology, expected] of cases) {
    assert.equal(searchCatalog(catalog, { query, technology })[0]?.id, expected, query);
    assert.equal(searchCatalog(catalog, { query })[0]?.id, expected, query);
  }
});
