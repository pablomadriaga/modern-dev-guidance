import { guideSourceIds } from './decisions.mjs';

const base = 'https://pablomadriaga.github.io/modern-dev-guidance/';
// All claims must refer to the same component, role and version scope.
export function relationshipStatus(claims, evidenceIds = []) {
  const values = new Set(claims.map(c => c.value).filter(Boolean));
  if (values.size > 1) return 'conflict';
  if (claims.length) return claims.every(c => c.value) ? 'declared' : 'unknown';
  return evidenceIds.length ? 'observed' : 'unknown';
}
export const relations = Object.freeze({
  source: 'citesSource',
  change: 'hasChange',
  fixture: 'usesFixture',
});
export const graphContext = {
  '@version': 1.1,
  mdg: { '@id': `${base}vocab#`, '@prefix': true },
  mdgr: { '@id': `${base}id/`, '@prefix': true },
  rdfs: 'http://www.w3.org/2000/01/rdf-schema#',
  skos: 'http://www.w3.org/2004/02/skos/core#',
  dcterms: 'http://purl.org/dc/terms/',
  xsd: 'http://www.w3.org/2001/XMLSchema#',
  label: 'rdfs:label',
  description: 'dcterms:description',
  key: 'mdg:key',
  url: { '@id': 'rdfs:seeAlso', '@type': '@id' },
  date: { '@id': 'dcterms:date', '@type': 'xsd:date' },
  version: 'mdg:version',
  status: 'mdg:status',
  owner: 'mdg:owner',
  command: 'mdg:command',
  guidePath: 'mdg:guidePath',
  area: 'mdg:area',
  fromTechnology: { '@id': 'mdg:fromTechnology', '@type': '@id' },
  toTechnology: { '@id': 'mdg:toTechnology', '@type': '@id' },
  subjectComponent: 'mdg:subjectComponent',
  targetComponent: 'mdg:targetComponent',
  relationshipType: 'mdg:relationshipType',
  checkedOn: { '@id': 'mdg:checkedOn', '@type': 'xsd:date' },
  locator: 'mdg:locator',
  declaredValue: 'mdg:declaredValue',
  declaredBy: { '@id': 'mdg:declaredBy', '@type': '@id' },
  testedBy: { '@id': 'mdg:testedBy', '@type': '@id', '@container': '@set' },
  hasDeclaration: { '@id': 'mdg:hasDeclaration', '@type': '@id', '@container': '@set' },
  referencesRelationship: { '@id': 'mdg:referencesRelationship', '@type': '@id', '@container': '@set' },
  technology: { '@id': 'mdg:technology', '@type': '@id' },
  documentedBy: { '@id': 'mdg:documentedBy', '@type': '@id', '@container': '@set' },
  hasEvidence: { '@id': 'mdg:hasEvidence', '@type': '@id', '@container': '@set' },
  evidenceFixture: { '@id': 'mdg:evidenceFixture', '@type': '@id' },
  hasSubject: { '@id': 'mdg:hasSubject', '@type': '@id', '@container': '@set' },
  usesArtifact: { '@id': 'mdg:usesArtifact', '@type': '@id', '@container': '@set' },
  reportedBy: { '@id': 'mdg:reportedBy', '@type': '@id' },
  hasReview: { '@id': 'mdg:hasReview', '@type': '@id', '@container': '@set' },
  statedIn: { '@id': 'mdg:statedIn', '@type': '@id' },
  reviewedGuide: { '@id': 'mdg:reviewedGuide', '@type': '@id' },
  verifiedBy: { '@id': 'mdg:verifiedBy', '@type': '@id' },
  adoptedChange: { '@id': 'mdg:adoptedChange', '@type': '@id' },
  foundOn: { '@id': 'mdg:foundOn', '@type': 'xsd:date' },
  capturedOn: { '@id': 'mdg:capturedOn', '@type': 'xsd:date' },
  observedHash: 'mdg:observedHash',
  matchHash: 'mdg:matchHash',
  captureId: 'mdg:captureId',
  ...Object.fromEntries(Object.values(relations).map((property) =>
    [property, { '@id': `mdg:${property}`, '@type': '@id', '@container': '@set' }])),
};

export function graphIri(type, key) {
  return `mdgr:${type}/${encodeURIComponent(key)}`;
}

export function graphNode(type, key, label, properties = {}, rdfType = `mdg:${type}`) {
  return { '@id': graphIri(type.toLowerCase(), key), '@type': rdfType, key, label, ...properties };
}

const iri = graphIri;
const node = graphNode;

// The public graph locates statements in the reader's snapshot. A source
// attached to a guide or change does not endorse every statement inside it.
export function statementBlocks(markdown) {
  const blocks=[];
  let fence,part=[];
  function end() {if(part.length) blocks.push(part.join('\n')); part=[];}
  for (const line of markdown.replace(/\r\n?/g,'\n').trimEnd().split('\n')) {
    const marker=/^ {0,3}(\x60{3,}|~{3,})/.exec(line)?.[1];
    if (!fence && marker) {end(); fence=marker;}
    else if (fence && marker && marker[0]===fence[0] && marker.length>=fence.length) {
      part.push(line); end(); fence=undefined; continue;
    }
    if (!fence && !line.trim()) end(); else part.push(line);
  }
  end();
  return blocks;
}

export function statementTexts(block) {
  return /^(\x60{3}|~~~|[|#]| {4})/m.test(block)?[block]:
    block.split(/(?<=[.!?]) +(?=(?:[A-ZÁÉÍÓÚ¿¡]|\x60|\*\*))/u);
}

export function isStatement(text) {
  return Boolean(text.trim()) && !/^\s*(?:#{1,6} |\x60{3}|~~~|\|)/.test(text) &&
    !/^(?:\[[^\]]+\]\([^)]+\)(?:\s*·\s*)?)+$/.test(text);
}

export const statementKey=(unit,block,index)=>unit+'/'+block+'/'+index;
function statementsOf(type,id,blocks) {
  const unit=(type==='change'?'event':type)+'/'+id;
  return blocks.flatMap((block,i)=>statementTexts(block).flatMap((text,j)=>isStatement(text)?
    [node('Statement',statementKey(unit,i+1,j+1),text,{statedIn:iri(type,id)})]:[]));
}

function guideArtifacts(guide) {
  const result = new Set();
  function visit(condition) {
    for (const child of condition.all ?? condition.any ?? []) visit(child);
    if (condition.dimension === 'jetpack.artifact' && typeof condition.equals === 'string') {
      result.add(condition.equals);
    }
  }
  for (const { when } of guide.alternatives) visit(when);
  return [...result];
}

export function buildKnowledgeGraph(catalog) {
  const scheme = 'mdgr:scheme/technologies';
  const subjectScheme = 'mdgr:scheme/subjects';
  const events = new Map(catalog.events.map((event) => [event.id, event]));
  const support = new Map(catalog.support.map((record) => [record.id, record]));
  const artifacts = new Map(catalog.guides.map((guide) => [guide.id, guideArtifacts(guide)]));
  const subjects = [...new Set(catalog.guides.flatMap(({ subjects }) => subjects ?? []))].sort();
  const fixtures = [...new Set(catalog.evidence.flatMap(({ fixture }) => fixture ? [fixture] : []))].sort();
  const sources = new Map(catalog.sources.map((source) => [source.id, source]));
  const candidates = new Map();
  const reviews = [];
  for (const record of catalog.evidence) {
    const review = record.review;
    if (!review) continue;
    const event = events.get(review.event_id);
    const key = review.candidate_key;
    if (!candidates.has(key)) {
      const url = new URL(sources.get(review.source_id).url);
      url.hash = review.source_anchor;
      candidates.set(key, node('Candidate', key, review.candidate_label, {
        status: 'reviewed', description: review.pattern, version: event.version, date: event.date, url: url.href,
        reportedBy: iri('source', review.source_id), foundOn: review.found_on, capturedOn: review.captured_on,
        observedHash: review.source_sha256, matchHash: review.match_sha256, captureId: review.capture_id,
        hasReview: [],
      }));
    }
    const isSource = record.kind === 'source';
    const verified = node('CandidateReview', record.id, isSource ? 'Recorded official source' : 'Recorded behavior', {
      status: isSource ? 'documented' : 'verified', date: record.observed_on, reviewedGuide: iri('guide', record.guide_id),
      verifiedBy: iri('evidence', record.id), adoptedChange: iri('change', event.id),
    });
    candidates.get(key).hasReview.push(verified['@id']);
    reviews.push(verified);
  }
  return {
    '@context': graphContext,
    '@graph': [
      node('Snapshot', 'catalog', 'Modern Dev Guidance', { version: catalog.catalog_version, date: catalog.as_of }),
      { '@id': scheme, '@type': 'skos:ConceptScheme', label: 'Catalog technologies' },
      { '@id': subjectScheme, '@type': 'skos:ConceptScheme', label: 'Catalog subjects' },
      ...catalog.technologies.map(({ id, name }) => node('Technology', id, name, {
        'skos:notation': id, 'skos:inScheme': { '@id': scheme }, 'skos:prefLabel': { '@value': name, '@language': 'en' },
      }, 'skos:Concept')),
      ...subjects.map((key) => node('Subject', key, key, {
        'skos:inScheme': { '@id': subjectScheme },
      }, 'skos:Concept')),
      ...[...new Set([...artifacts.values()].flat())].sort().map((key) => node('Artifact', key, key)),
      ...catalog.sources.map(({ id, scope, owner, url }) => node('Source', id, scope, { owner, url })),
      ...catalog.events.map(({ id, version, date, summary, source_ids }) => node('Change', id, version, {
        version, date, description: summary, documentedBy: source_ids.map((id) => iri('source', id)),
      })),
      ...catalog.events.flatMap(e=>statementsOf('change',e.id,[e.summary])),
      ...catalog.guides.flatMap(g=>statementsOf('guide',g.id,statementBlocks(g.body??''))),
      ...fixtures.map((path) => node('Fixture', path, path)),
      ...catalog.evidence.map(({ id, kind, status, observed_on, result, fixture, command }) => node('Evidence', id, kind, {
        status, date: observed_on, description: result, command,
        evidenceFixture: fixture ? iri('fixture', fixture) : undefined,
      })),
      ...candidates.values(),
      ...reviews,
      ...(catalog.relationships ?? []).flatMap(r => {
        const declarations = r.claims.map(c => node('Declaration', r.id + '/' + c.source_id, c.value, {
          declaredValue: c.value, locator: c.locator, checkedOn: r.checked_on, declaredBy: iri('source', c.source_id),
        }));
        return [node('TechnologyRelationship', r.id, [r.subject, r.predicate, r.object].join(' '), {
          fromTechnology: iri('technology', r.from), toTechnology: iri('technology', r.to),
          subjectComponent: r.subject, targetComponent: r.object, relationshipType: r.predicate,
          description: r.scope, status: r.status, checkedOn: r.checked_on,
          hasDeclaration: declarations.map(d => d['@id']),
          testedBy: (r.evidence_ids ?? []).map(id => iri('evidence', id)),
        }), ...declarations];
      }),
      ...catalog.guides.map((guide) => {
        const evidence = catalog.evidence.filter(({ guide_id }) => guide_id === guide.id);
        const sourceIds = guideSourceIds(guide, guide.event_ids.map((id) => events.get(id)), support.get(guide.support_id));
        return node('Guide', guide.id, guide.task, {
          technology: iri('technology', guide.technology),
          referencesRelationship: (catalog.relationships ?? []).filter(r => r.guide_ids.includes(guide.id))
            .map(r => iri('technologyrelationship', r.id)),
          guidePath: guide.source_path,
          area: guide.area ?? undefined,
          status: guide.status,
          hasChange: guide.event_ids.map((id) => iri('change', id)),
          citesSource: [...sourceIds].map((id) => iri('source', id)),
          hasEvidence: evidence.map(({ id }) => iri('evidence', id)),
          hasSubject: (guide.subjects ?? []).map((id) => iri('subject', id)),
          usesArtifact: artifacts.get(guide.id).map((id) => iri('artifact', id)),
          usesFixture: [...new Set(evidence.flatMap(({ fixture }) => fixture ? [iri('fixture', fixture)] : []))],
        });
      }),
    ],
  };
}

export function indexKnowledgeGraph(document) {
  const nodes = new Map(document['@graph'].map((node) => [node['@id'], node]));
  const guides = document['@graph'].filter((node) => node['@type'] === 'mdg:Guide');
  const direct = document['@graph'].filter(n => n['@type'] === 'mdg:TechnologyRelationship').map(resource => ({
    relation: 'relationship', resource, guides: guides.filter(g => g.referencesRelationship?.includes(resource['@id'])),
    declarations: resource.hasDeclaration.map(id => nodes.get(id)).map(c => ({ ...c, source: nodes.get(c.declaredBy) })),
    evidence: resource.testedBy.map(id => nodes.get(id)),
  }));
  const rows = new Map(Object.entries(relations).map(([relation, property]) => {
    const byResource = new Map();
    for (const guide of guides) {
      for (const id of guide[property]) {
        if (!byResource.has(id)) byResource.set(id, { relation, resource: nodes.get(id), guides: [] });
        byResource.get(id).guides.push(guide);
      }
    }
    return [relation, [...byResource.values()]];
  }));
  return {
    technology: (guide) => nodes.get(guide.technology),
    resources(relation, technology, sharedOnly) {
      if (relation === 'relationship') {
        const id = iri('technology', technology);
        return direct.filter(({ resource, guides }) => (!sharedOnly || guides.length > 1) &&
          (!technology || [resource.fromTechnology, resource.toTechnology].includes(id)));
      }
      const candidates = rows.get(relation) ?? [];
      return candidates.map((row) => ({
        ...row,
        guides: technology ? row.guides.filter((guide) => guide.technology === iri('technology', technology)) : row.guides,
      })).filter(({ guides }) => guides.length >= (sharedOnly ? 2 : 1))
        .sort((a, b) => b.guides.length - a.guides.length || a.resource.label.localeCompare(b.resource.label));
    },
    fixtureEvidence(guide, fixture) {
      return guide.hasEvidence.map((id) => nodes.get(id)).filter((record) => record.evidenceFixture === fixture['@id']);
    },
    relatedGuides(guideKey) {
      const peers = new Map();
      for (const group of rows.values()) {
        for (const { relation, resource, guides } of group) {
          if (!guides.some(({ key }) => key === guideKey)) continue;
          for (const guide of guides) {
            if (guide.key === guideKey) continue;
            if (!peers.has(guide.key)) peers.set(guide.key, { guide, via: [] });
            peers.get(guide.key).via.push({ relation, resource });
          }
        }
      }
      return [...peers.values()].sort((a, b) => b.via.length - a.via.length || a.guide.label.localeCompare(b.guide.label));
    },
  };
}
