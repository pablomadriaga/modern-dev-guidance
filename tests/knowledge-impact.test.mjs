import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { buildKnowledgeGraph } from '../lib/knowledge-graph.mjs';
import { buildImpactGraph } from '../lib/knowledge-impact.mjs';

const catalog = JSON.parse(readFileSync(new URL('../dist/catalog.json', import.meta.url), 'utf8'));
const guideId = 'android.compose-flexbox';
const subject = 'androidx.compose.foundation.layout.FlexBox';
const note = 'https://developer.android.com/blog/posts/jetpack-compose-november-2026-release';
const candidate = {
  id: 'flexbox-line-item-cap', published_on: '2026-11-18', status: 'source_detected',
  impact: { title: 'Limit FlexBox items per line', subject, focus: 'maxItemsInEachLine' },
  conditions: { artifact: 'androidx.compose.foundation:foundation-layout', stable_version: '1.13.0' },
  verification: 'Test more items than the cap at a width where they would otherwise fit.',
  match_sha256: 'a'.repeat(64),
  evidence: { origin: 'official_response', request_url: note, sha256: 'b'.repeat(64), captured_on: '2026-11-27' },
};
const get = (report, previous, previousImpact) => {
  const input = structuredClone(catalog);
  input.guides.find(({ id }) => id === guideId).subjects = [subject];
  return buildImpactGraph({ operation: 'android_survey', as_of: '2026-11-28', candidates: report },
    buildKnowledgeGraph(input), 'c'.repeat(64), { candidates: previous ?? [] }, previousImpact)['@graph'];
};

test('a newly detected official API change points to the right guide with distinct reasons', () => {
  const nodes = get([candidate]);
  const item = nodes.find((node) => node['@type'] === 'mdg:Candidate');
  assert.deepEqual(item.mayAffectGuide, [`mdgr:guide/${guideId}`]);
  assert.equal(item.newlyDetected, true);
  assert.equal(item.date, '2026-11-18');
  assert.equal(item.status, 'needs_review');
  const impact = nodes.find((node) => node['@type'] === 'mdg:ImpactAssessment');
  assert.equal(impact.assessedGuide, item.mayAffectGuide[0]);
  assert.deepEqual(impact.reasonCode, ['subject_match', 'artifact_match', 'shared_source', 'same_release']);
  assert.equal(impact.reason.length, 4);
});

test('source or a different subject on the same artifact does not invent an impact', () => {
  for (const update of [
    { ...candidate, conditions: {}, impact: { title: 'Same publication only' } },
    { ...candidate, impact: { title: 'Another layout', subject: 'androidx.compose.foundation.layout.Grid' } },
  ]) {
    const nodes = get([update]);
    assert.deepEqual(nodes.find((node) => node['@type'] === 'mdg:Candidate').mayAffectGuide, []);
    assert(!nodes.some((node) => node['@type'] === 'mdg:ImpactAssessment'));
  }
});

test('replays keep an open candidate and distinguish it from a fresh detection', () => {
  const item = get([candidate], [candidate]).find((node) => node['@type'] === 'mdg:Candidate');
  assert.equal(item.newlyDetected, false);
  assert.equal(item.status, 'needs_review');
  assert.equal(item.observedHash, candidate.evidence.sha256);
  assert.equal(item.capturedOn, '2026-11-27');
  const history = { '@graph': [{ ...item, foundOn: '2026-11-27' }] };
  assert.equal(get([candidate], [candidate], history)
    .find((node) => node['@type'] === 'mdg:Candidate').foundOn, '2026-11-27');
  assert(!get([{ ...candidate, evidence: { ...candidate.evidence, origin: 'synthetic' } }])
    .some((node) => node['@type'] === 'mdg:Candidate'));
});

test('verified reviews retain the original candidate without reopening the same discovery', () => {
  const proof = catalog.evidence.find(({ id }) => id === 'android.compose-flexbox.line-item-cap');
  const { review } = proof;
  const graph = buildKnowledgeGraph(catalog)['@graph'];
  const detected = graph.find(({ key }) => key === review.candidate_key);
  const verified = graph.find((node) => node['@id'] === detected.hasReview[0]);
  const evidence = graph.find((node) => node['@id'] === verified.verifiedBy);
  assert.equal(detected.status, 'reviewed');
  assert.equal(detected.reportedBy, `mdgr:source/${review.source_id}`);
  assert.equal(detected.observedHash, review.source_sha256);
  assert.equal(detected.matchHash, review.match_sha256);
  assert.equal(verified['@type'], 'mdg:CandidateReview');
  assert.equal(verified.reviewedGuide, `mdgr:guide/${guideId}`);
  assert.equal(verified.adoptedChange, `mdgr:change/${review.event_id}`);
  assert.equal(evidence.status, 'passed');
  assert.equal(evidence.description, proof.result);
  const rediscovered = { ...candidate, match_sha256: review.match_sha256 };
  assert(!get([rediscovered]).some((node) => node['@type'] === 'mdg:Candidate'));
  assert.equal(get([rediscovered, candidate]).filter((node) => node['@type'] === 'mdg:Candidate').length, 1);
});
