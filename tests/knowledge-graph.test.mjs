import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { buildKnowledgeGraph, indexKnowledgeGraph } from '../lib/knowledge-graph.mjs';

const catalog = JSON.parse(readFileSync(new URL('../dist/catalog.json', import.meta.url), 'utf8'));

test('statements locate the exact text without inheriting blanket endorsement or exposing private findings',()=>{
  const nodes=buildKnowledgeGraph(catalog)['@graph'];
  const byId=new Map(nodes.map(n=>[n['@id'],n]));
  const statements=nodes.filter(n=>n['@type']==='mdg:Statement');
  assert.equal(byId.size,nodes.length);
  for (const s of statements) {
    assert.ok(['mdg:Guide','mdg:Change'].includes(byId.get(s.statedIn)?.['@type']));
    assert.equal(s.status,undefined);
    assert.equal(s.documentedBy,undefined);
  }
  const locations=new Set(statements.map(s=>s.statedIn));
  assert.ok(nodes.filter(n=>n['@type']==='mdg:Guide').every(n=>locations.has(n['@id'])));
  assert.equal(statements.filter(s=>s.statedIn==='mdgr:change/sqlite.runtime-version.upstream-3541').length,2);
});

test('technology links are direct scoped declarations, independent of fixture observations', () => {
  const graph = buildKnowledgeGraph(catalog);
  const rows = indexKnowledgeGraph(graph).resources('relationship', 'jdk', false);
  const byId = key => rows.find(row => row.resource.key === key);
  assert.equal(byId('gradle.toolchain-21').declarations[0].declaredValue, '8.4');
  assert.equal(byId('gradle.daemon-21').declarations[0].declaredValue, '8.5');
  assert.equal(byId('agp.jdk-92').declarations[0].source.key, 'android.agp92');
  assert.equal(byId('agp.gradle-92'), undefined);
  assert.equal(byId('compose.kotlin'), undefined);
  assert.ok(byId('jdk.compiler-target').guides.some(g => g.key === 'jdk.target-java-release'));
  assert.deepEqual(byId('jdk.compiler-target').evidence, []);
  assert.ok(rows.every(row => row.resource.status === 'declared' && row.declarations.every(c => c.source.url.startsWith('https://'))));
});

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
