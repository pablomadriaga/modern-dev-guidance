import { compareRange } from './versions.mjs';

const kinds = ['new', 'existing', 'library', 'incomplete'];
const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
const words = (value) => String(value ?? '').normalize('NFD').replace(/\p{M}/gu, '')
  .toLowerCase().match(/[a-z0-9]+/g) ?? [];

export function searchCatalog(catalog, { query = '', technology = '', area = '' } = {}) {
  const terms = words(query);
  const matches = [];
  for (const guide of catalog.guides) {
    if (technology && guide.technology !== technology) continue;
    if (area && guide.area !== area) continue;
    const title = words([guide.id, guide.task, guide.area_title, ...guide.aliases].join(' '));
    const body = words(guide.body);
    const hits = terms.map((term) => title.includes(term) ? 2 : Number(body.includes(term)));
    if (hits.every(Boolean)) matches.push({ guide, score: hits.reduce((sum, hit) => sum + hit, 0) });
  }
  return matches.sort((a, b) => b.score - a.score || a.guide.id.localeCompare(b.guide.id))
    .map(({ guide }) => guide);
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
  return {
    catalog_version: catalog.catalog_version,
    as_of: catalog.as_of,
    guide_id: guide.id,
    task: guide.task,
    technology: guide.technology,
    profile_kind: profile.kind,
    targets,
    evidence: catalog.evidence.filter(({ guide_id }) => guide_id === guide.id),
    sources: catalog.sources.filter(({ id }) => sourceIds.has(id)),
    events,
    support,
    guide_status: guide.status,
    body: guide.body,
  };
}
