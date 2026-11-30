import { graphContext, graphIri, graphNode } from './knowledge-graph.mjs';

const context = {
  ...graphContext,
  assessedGuide: { '@id': 'mdg:assessedGuide', '@type': '@id' },
  affectsArtifact: { '@id': 'mdg:affectsArtifact', '@type': '@id' },
  hasAssessment: { '@id': 'mdg:hasAssessment', '@type': '@id', '@container': '@set' },
  mayAffectGuide: { '@id': 'mdg:mayAffectGuide', '@type': '@id', '@container': '@set' },
  reason: { '@id': 'mdg:reason', '@container': '@set' },
  reasonCode: { '@id': 'mdg:reasonCode', '@container': '@set' },
  newlyDetected: 'mdg:newlyDetected',
  graphDigest: 'mdg:graphDigest',
};

const digest = /^[0-9a-f]{64}$/;
const versionOf = (entry) => entry.release_version ?? entry.conditions?.stable_version;
const identity = (entry) => [entry.id, versionOf(entry) ?? '', entry.match_sha256].join('/');

export function officialAndroidCandidateKey(entry) {
  if (['source_detected', 'needs_verification'].includes(entry.status) && entry.evidence?.origin === 'official_response' &&
    entry.evidence.request_url?.startsWith('https://') && digest.test(entry.evidence.sha256) &&
    digest.test(entry.match_sha256) && typeof entry.impact?.title === 'string' && entry.impact.title.trim()) {
    return `android/${identity(entry)}`;
  }
}

export function buildImpactGraph(report, knowledge, graphDigest, previous, previousImpact) {
  if (report.operation !== 'android_survey' || !Array.isArray(report.candidates)) {
    throw new Error('Expected a complete Android survey report.');
  }
  if (previous && !Array.isArray(previous.candidates)) throw new Error('Expected a previous candidate list.');
  if (!digest.test(graphDigest)) throw new Error('Expected the graph SHA-256.');
  const known = new Map(knowledge['@graph'].map((entry) => [entry['@id'], entry]));
  const guides = [...known.values()].filter((entry) => entry['@type'] === 'mdg:Guide');
  const sources = new Map([...known.values()].filter((entry) => entry['@type'] === 'mdg:Source')
    .map((entry) => [entry.url, entry]));
  const earlier = previous && new Set(previous.candidates.map(identity));
  const firstSeen = new Map((previousImpact?.['@graph'] ?? []).filter((node) => node['@type'] === 'mdg:Candidate')
    .map(({ key, foundOn }) => [key, foundOn]));
  const nodes = new Map();
  const add = (entry) => nodes.set(entry['@id'], entry);
  add(graphNode('ImpactSnapshot', 'android', 'Android impact report', { date: report.as_of, graphDigest }));

  for (const entry of report.candidates) {
    const key = officialAndroidCandidateKey(entry);
    if (!key || known.get(graphIri('candidate', key))?.hasReview?.length) continue;
    const version = versionOf(entry);
    const artifact = entry.conditions?.artifact;
    const subject = entry.impact.subject;
    const artifactId = artifact && graphIri('artifact', artifact);
    const subjectId = subject && graphIri('subject', subject);
    const sourceUrl = entry.evidence.request_url;
    const source = sources.get(sourceUrl);
    const sourceId = source?.['@id'] ?? graphIri('source', sourceUrl);
    if (!source) add(graphNode('Source', sourceUrl, new URL(sourceUrl).hostname, { url: sourceUrl }));
    if (subjectId && !known.has(subjectId)) add(graphNode('Subject', subject, subject, {
      'skos:inScheme': { '@id': 'mdgr:scheme/subjects' },
    }, 'skos:Concept'));
    if (artifactId && !known.has(artifactId)) add(graphNode('Artifact', artifact, artifact));

    const mayAffectGuide = [];
    const hasAssessment = [];
    for (const guide of guides) {
      const sameSubject = Boolean(subjectId && guide.hasSubject.includes(subjectId));
      const sameArtifact = Boolean(artifactId && guide.usesArtifact.includes(artifactId));
      if (!(subjectId ? sameSubject : sameArtifact)) continue;
      if (artifactId && guide.usesArtifact.length && !sameArtifact) continue;
      const reasons = [];
      if (sameSubject) reasons.push(['subject_match', `The guide covers ${subject}.`]);
      if (sameArtifact) reasons.push(['artifact_match', `The guide checks the same dependency, ${artifact}.`]);
      if (source && guide.citesSource.includes(sourceId)) {
        reasons.push(['shared_source', `The guide already cites ${source.label}.`]);
      }
      const sameRelease = version && guide.hasChange.some((id) => {
        const change = known.get(id);
        return change.version === version && change.documentedBy.includes(sourceId);
      });
      if (sameRelease) reasons.push(['same_release', `The guide already tracks release ${version} from this source.`]);
      const assessment = graphNode('ImpactAssessment', `${key}/${guide.key}`, 'Possible guide impact', {
        assessedGuide: guide['@id'],
        reasonCode: reasons.map(([code]) => code),
        reason: reasons.map(([, message]) => message),
      });
      add(assessment);
      hasAssessment.push(assessment['@id']);
      mayAffectGuide.push(guide['@id']);
    }
    add(graphNode('Candidate', key, entry.impact.title, {
      description: entry.pattern, status: 'needs_review',
      date: entry.published_on, foundOn: firstSeen.get(key) ?? report.as_of, capturedOn: entry.evidence.captured_on, version,
      newlyDetected: earlier ? !earlier.has(identity(entry)) : !firstSeen.has(key),
      url: entry.anchor ? `${sourceUrl}#${entry.anchor}` : sourceUrl,
      reportedBy: sourceId, observedHash: entry.evidence.sha256, matchHash: entry.match_sha256,
      captureId: entry.evidence.capture_id, hasSubject: subjectId ? [subjectId] : [],
      affectsArtifact: artifactId, hasAssessment, mayAffectGuide,
    }));
  }
  return { '@context': context, '@graph': [...nodes.values()] };
}
