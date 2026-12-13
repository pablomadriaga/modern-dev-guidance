import { compareRange } from './versions.mjs';

const kinds = ['new', 'existing', 'library', 'incomplete'];
const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
const words = (value) => String(value ?? '').normalize('NFD').replace(/\p{M}/gu, '')
  .toLowerCase().match(/[a-z0-9]+/g) ?? [];

// Keep strict matches and filters. Only offer partial leads when the full query misses.
const common = new Set(words('a an and are as at be by can could do does for from how i in is it my of on or the to use using what when which with would version project change ' +
  'al como con cual cuando de del el en es esta hace hacer hay la las lo los me mi necesito o para por puedo que se sin sobre su un una unos unas usa usar y proyecto cambio necesita'));

export function searchCatalog(catalog, { query = '', technology = '', area = '' } = {}) {
  const terms = [...new Set(words(query))];
  const rows = catalog.guides.filter(g => (!technology || g.technology === technology) && (!area || g.area === area))
    .map(guide => ({
      guide,
      title: new Set(words([guide.id, guide.task, guide.area_title, ...guide.aliases].join(' '))),
      body: new Set(words(guide.body)),
    }));
  const ranked = hits => hits.sort((a, b) => b.score - a.score || a.guide.id.localeCompare(b.guide.id)).map(x => x.guide);
  const exact = [];
  for (const { guide, title, body } of rows) {
    const hits = terms.map(t => title.has(t) ? 2 : Number(body.has(t)));
    if (hits.every(Boolean)) exact.push({ guide, score: hits.reduce((a,b) => a+b,0) + (query.trim().toLowerCase() === guide.id ? 1000 : 0) });
  }
  if (exact.length || !terms.length) return ranked(exact);

  const keys = terms.filter(t => !common.has(t));
  const frequency = new Map(keys.map(t => [t, rows.filter(r => r.title.has(t)).length]));
  const languages = new Set(catalog.guides.flatMap(g => words(g.technology)));
  const suggestions = [];
  for (const { guide, title, body } of rows) {
    const anchors = keys.filter(t => title.has(t));
    const matched = keys.filter(t => title.has(t) || body.has(t));
    // An area label alone (for example "pipeline") is too broad to identify a task.
    const identifiers = words(guide.id + ' ' + guide.task);
    const distinctive = anchors.some(t => t.length >= 4 && identifiers.includes(t) &&
      !languages.has(t) && frequency.get(t) <= 3);
    if (!distinctive && (anchors.length < 2 || matched.length * 2 < keys.length)) continue;
    const score = anchors.reduce((n,t) => n + 2 + 1 / frequency.get(t), 0) + matched.length;
    suggestions.push({ guide: { ...guide, match: 'partial', matched_terms: matched }, score });
  }
  return ranked(suggestions).slice(0,5);
}

function readFact(facts, dimension) {
  const entry = Object.hasOwn(facts, dimension) ? facts[dimension] : undefined;
  if (isObject(entry) && Object.hasOwn(entry, 'value')) {
    return { value: entry.value, source: entry.source ?? null };
  }
  return { value: entry, source: null };
}

function evaluate(condition, facts) {
  const group = condition.all ? 'all' : condition.any ? 'any' : null;
  if (group) {
    const children = condition[group].map((child) => evaluate(child, facts));
    const decisive = group === 'all' ? 'mismatch' : 'match';
    const state = children.some((child) => child.state === decisive) ? decisive :
      children.some((child) => child.state === 'unknown') ? 'unknown' :
      group === 'all' ? 'match' : 'mismatch';
    return {
      state,
      checks: children.flatMap((child) => child.checks),
      decisive_checks: children.filter((child) => child.state === state).flatMap((child) => child.decisive_checks),
      missing: state === 'unknown' ? children.flatMap((child) => child.missing) : [],
    };
  }
  const { dimension } = condition;
  const { value, source } = readFact(facts, dimension);
  const operator = Object.hasOwn(condition, 'range') ? 'range' : 'equals';
  const expected = condition[operator];
  const result = value === undefined || value === null || value === '' ?
    { state: 'unknown', reason: 'not_declared' } :
    operator === 'range' ? compareRange(dimension, value, expected) :
    typeof value === typeof expected ?
      { state: value === expected ? 'match' : 'mismatch' } :
      { state: 'unknown', reason: 'invalid_value' };
  const check = { dimension, operator, expected, actual: value ?? null, source, state: result.state };
  return {
    state: result.state,
    checks: [check],
    decisive_checks: [check],
    missing: result.reason ? [{ dimension, reason: result.reason }] : [],
  };
}

function resolveFacts(guide, facts) {
  const resolved = { ...facts };
  for (const { dimension, from } of guide.derived_facts ?? []) {
    if (Object.hasOwn(resolved, dimension)) continue;
    const applicable = from.filter((rule) => Object.hasOwn(facts, rule.dimension));
    if (applicable.length === 0) continue;
    const inferred = evaluate({ all: applicable }, facts);
    if (inferred.state === 'unknown') continue;
    const source = inferred.checks.map((check) =>
      `${check.dimension} = ${JSON.stringify(check.actual)}${check.source ? ` (${check.source})` : ''}`).join(', ');
    resolved[dimension] = { value: inferred.state === 'match', source };
  }
  return resolved;
}

function compareTarget(guide, target) {
  const facts = resolveFacts(guide, target.facts);
  return {
    id: target.id,
    label: target.label ?? target.id,
    conditions: guide.alternatives.map(({ id, label, when }) => ({ id, label, ...evaluate(when, facts) })),
  };
}

export function guideSourceIds(guide, events, support) {
  return new Set([
    ...events.flatMap(({ source_ids }) => source_ids), ...support.source_ids,
    ...(guide.source_ids ?? []),
  ]);
}

export function describeGuide(catalog, guideId, profile) {
  const guide = catalog.guides.find(({ id }) => id === guideId);
  if (!guide) throw new Error(`Unknown guide: ${guideId}`);
  if (!kinds.includes(profile?.kind) || !Array.isArray(profile.targets) || !profile.targets.length) {
    throw new Error('Provide a profile kind and at least one target.');
  }
  const unique = new Set();
  for (const target of profile.targets) {
    if (typeof target?.id !== 'string' || !target.id.trim() || unique.has(target.id) || !isObject(target.facts) ||
        (target.label !== undefined && typeof target.label !== 'string')) {
      throw new Error('Each target needs a unique id and a facts object.');
    }
    unique.add(target.id);
  }
  const targets = profile.targets.map((target) => compareTarget(guide, target));
  const support = catalog.support.find(({ id }) => id === guide.support_id);
  const events = catalog.events.filter(({ id }) => guide.event_ids.includes(id))
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((event) => ({ ...event, recent: catalog.views.recent_event_ids.includes(event.id) }));
  const sourceIds = guideSourceIds(guide, events, support);
  const observations = catalog.technologies?.find(t => t.id === guide.technology)?.observations;
  return {
    catalog_version: catalog.catalog_version,
    as_of: catalog.as_of,
    guide_id: guide.id,
    task: guide.task,
    technology: guide.technology,
    ...(observations ? { observations } : {}),
    profile_kind: profile.kind,
    targets,
    evidence: catalog.evidence.filter(({ guide_id }) => guide_id === guide.id),
      relationships: (catalog.relationships ?? []).filter(r => r.guide_ids.includes(guide.id)),
    sources: catalog.sources.filter(({ id }) => sourceIds.has(id)),
    events,
    support,
    guide_status: guide.status,
    body: guide.body,
    document: guide.document,
    links: guide.links,
  };
}
