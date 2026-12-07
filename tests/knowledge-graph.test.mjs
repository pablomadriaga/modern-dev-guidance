import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { buildKnowledgeGraph, indexKnowledgeGraph } from '../lib/knowledge-graph.mjs';

const catalog = JSON.parse(readFileSync(new URL('../dist/catalog.json', import.meta.url), 'utf8'));

test('shared graph resources come from guide references and keep evidence records separate', () => {
  const graph = buildKnowledgeGraph(catalog);
  assert.deepEqual(graph, buildKnowledgeGraph(catalog));
  const index = indexKnowledgeGraph(graph);
  const go = index.resources('source', 'go', true).find(({ resource }) => resource.key === 'go.history');
  const events = new Map(catalog.events.map(({ id, source_ids }) => [id, source_ids]));
  const support = new Map(catalog.support.map(({ id, source_ids }) => [id, source_ids]));
  const expected = catalog.guides.filter(({ technology, event_ids, support_id, source_ids }) => technology === 'go' &&
    [...(source_ids ?? []), ...support.get(support_id), ...event_ids.flatMap((id) => events.get(id))].includes('go.history'));
  assert.deepEqual(go.guides.map(({ key }) => key).sort(), expected.map(({ id }) => id).sort());
  const [testFile] = index.resources('fixture', 'go', true);
  assert.equal(testFile.resource.label, 'examples/go/http-modernization/http_test.go');
  assert.deepEqual(testFile.guides.map(({ key }) => key).sort(),
    ['go.http-origin-protection', 'go.http1-short-response-reuse']);
  const records = testFile.guides.map((guide) => index.fixtureEvidence(guide, testFile.resource));
  assert.equal(new Set(records.flat().map(({ command }) => command)).size, 2);
  assert.equal(index.resources('fixture', 'android-jetpack', true).length, 0);
  assert(index.relatedGuides('go.http1-short-response-reuse')
    .some(({ guide, via }) => guide.key === 'go.http-origin-protection' && via.some(({ relation }) => relation === 'fixture')));
});

test('a repeated change forms a link only between guides that actually reference it', () => {
  const copy = structuredClone(catalog);
  const change = copy.guides.find(({ id }) => id === 'android.compose-flexbox').event_ids[0];
  copy.guides.find(({ id }) => id === 'android.workmanager-min-sdk').event_ids.push(change);
  const index = indexKnowledgeGraph(buildKnowledgeGraph(copy));
  const [shared] = index.resources('change', 'android-jetpack', true);
  assert.equal(shared.resource.key, change);
  assert.deepEqual(shared.guides.map(({ key }) => key).sort(), ['android.compose-flexbox', 'android.workmanager-min-sdk']);
  assert.equal(index.resources('change', 'node', true).length, 0);
});
