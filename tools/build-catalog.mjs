import { createHash, randomUUID } from 'node:crypto';
import { copyFileSync, existsSync, lstatSync, mkdirSync, readFileSync, realpathSync, renameSync, rmdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { isAbsolute, join, posix, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { catalogGuidePaths, evidenceLabel } from '../lib/catalog-layout.mjs';
import { relationshipStatus } from '../lib/knowledge-graph.mjs';

const root = realpathSync(fileURLToPath(new URL('../', import.meta.url)));
const catalog = join(root, 'catalog');
const schemaVersion = '2.0.0';

function check(condition, message) {
  if (!condition) throw new Error(message);
}

const isText = (value) => typeof value === 'string' && value.trim().length > 0;
const isRecord = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
const isTextList = (value) => Array.isArray(value) && value.every(isText);

function readJson(file) {
  try {
    return JSON.parse(readFileSync(file, 'utf8'));
  } catch (error) {
    throw new Error(`${relative(root, file)}: ${error.message}`);
  }
}

function day(value) {
  const date = new Date(`${value}T00:00:00Z`);
  check(typeof value === 'string' && /^\d{4}-\d\d-\d\d$/.test(value) &&
    Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value,
  `Invalid calendar date: ${value}`);
  return date;
}

function windowStart(asOf) {
  const start = day(asOf);
  const dayOfMonth = start.getUTCDate();
  start.setUTCDate(1);
  start.setUTCMonth(start.getUTCMonth() - 8);
  const endOfMonth = new Date(start);
  endOfMonth.setUTCMonth(endOfMonth.getUTCMonth() + 1, 0);
  start.setUTCDate(Math.min(dayOfMonth, endOfMonth.getUTCDate()));
  return start.toISOString().slice(0, 10);
}

function recordsById(records, label) {
  check(Array.isArray(records), `${label} must be a list`);
  const result = new Map();
  for (const record of records) {
    check(record && typeof record.id === 'string' && /^[a-z0-9]+(?:[.-][a-z0-9]+)*$/.test(record.id),
      `Invalid ${label} identifier: ${record?.id}`);
    check(!result.has(record.id), `Duplicate ${label}: ${record.id}`);
    result.set(record.id, record);
  }
  return result;
}

function link(map, id, owner) {
  check(map.has(id), `${owner}: unresolved reference ${id}`);
  return map.get(id);
}

function links(map, ids, owner) {
  check(Array.isArray(ids) && ids.length > 0 && new Set(ids).size === ids.length,
    `${owner}: expected unique references`);
  return ids.map((id) => link(map, id, owner));
}

function includesFile(file, directory) {
  const path = relative(directory, file);
  return path !== '' && path !== '..' && !path.startsWith(`..${sep}`) && !isAbsolute(path);
}

function localFixture(path, owner) {
  check(typeof path === 'string' && path.startsWith('examples/') &&
    !path.includes('\\') && !path.split('/').includes('..'), `${owner}: invalid fixture path ${path}`);
  const resolved = join(root, path);
  check(statSync(resolved, { throwIfNoEntry: false })?.isFile() &&
    includesFile(realpathSync(resolved), join(root, 'examples')), `${owner}: missing or external fixture ${path}`);
}

function checkCondition(condition, dimensions, owner) {
  check(condition && typeof condition === 'object' && !Array.isArray(condition),
    `${owner}: expected a condition`);
  const keys = Object.keys(condition);
  if (keys.length === 1 && ['all', 'any'].includes(keys[0])) {
    const children = condition[keys[0]];
    check(Array.isArray(children) && children.length > 0, `${owner}: empty condition group`);
    for (const child of children) checkCondition(child, dimensions, owner);
    return;
  }
  check(dimensions.includes(condition.dimension), `${owner}: unknown dimension ${condition.dimension}`);
  check(keys.length === 2 &&
    ((typeof condition.range === 'string' && condition.range.trim().length > 0) ||
      ['boolean', 'number', 'string'].includes(typeof condition.equals)),
  `${owner}: expected one comparison for ${condition.dimension}`);
}

function readGuides() {
  return catalogGuidePaths(root).map(({ technology, area, areaTitle, task: name, path }) => {
    const folder = join(root, path);
    const guide = readJson(join(folder, 'guide.json'));
    check(guide.technology === technology, `${guide.id}: technology directory ${technology} must match ${guide.technology}`);
    check(typeof guide.id === 'string' && guide.id.includes('.') && guide.id.slice(guide.id.indexOf('.') + 1) === name,
      `Guide directory ${name} must match the task in ${guide.id}`);
    const markdown = readFileSync(join(folder, 'guide.md'), 'utf8').replace(/\r\n/g, '\n');
    const evidenceFile = name + '-verification.md';
    const navigation = markdown.split('\n## Explore this guide\n')[1] ?? '';
    const evidenceLinks = [...navigation.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)].filter(m => m[2] === evidenceFile);
    check(evidenceLinks.length === 1 && evidenceLinks[0][1] === evidenceLabel,
      `${guide.id}: expected [${evidenceLabel}](${evidenceFile}) in Explore this guide`);
    const title = readFileSync(join(folder, evidenceFile), 'utf8').split(/\r?\n/, 1)[0];
    check(title === '# ' + evidenceLabel || title.startsWith('# ' + evidenceLabel + ' · '),
      `${guide.id}: expected a ${evidenceLabel} heading in ${evidenceFile}`);
    const body = markdown.replace(/\n+## Explore this guide\n[\s\S]*$/, '\n');
    check(body.startsWith('# '), `${guide.id}: guide.md needs a title`);
    const document = 'references/' + path + '/guide.md';
    const links = [...markdown.matchAll(/\[([^\]]+)\]\(([^):\s]+)\)/g)].map(([,label,target]) => {
      const resource = posix.join(posix.dirname(document), target);
      check(resource.startsWith('references/'), 'Guide link escapes package ' + resource);
      return { label, document: resource };
    });
    return { ...guide, area, area_title: areaTitle, source_path: path, body, document, links };
  });
}

const recordFiles = ['technologies', 'sources', 'events', 'support', 'coverage', 'evidence', 'relationships'];

function readObservations(id, cutoff) {
  const path = join(catalog,id,'observations.json');
  if (!existsSync(path)) return;
  check(lstatSync(path).isFile(), 'Invalid observations file for '+id);
  const data = readJson(path);
  const hash = value => /^[a-f0-9]{64}$/.test(value);
  const count = n => Number.isSafeInteger(n) && n>=0;
  day(data.as_of);
  day(data.from);
  check(data.technology===id && data.as_of<=cutoff && data.from<=data.as_of &&
    data.total===data.sources.length && data.available===data.sources.filter(s=>s.available).length,
    'Inconsistent monitoring totals for '+id);
  for (const {url,available,last} of data.sources) {
    const source = new URL(url);
    check(source.protocol==='https:' && !source.username && !source.password && typeof available==='boolean' &&
      (!available || last), 'Invalid observation source for '+id);
    if (!last) continue;
    day(last.observed_on);
    check(last.observed_on<=data.as_of && hash(last.sha256) && count(last.records),'Invalid observation for '+id);
    for (const r of last.releases ?? []) {
      day(r.published_on);
      check(r.published_on<=last.observed_on && hash(r.sha256) && /^[a-zA-Z0-9][a-zA-Z0-9._+-]{0,63}$/.test(r.version) &&
        ['preview','stable','unspecified'].includes(r.channel),'Invalid version observation for '+id);
    }
  }
  return data;
}

function loadCatalog(asOfOption) {
  const snapshot = readJson(join(catalog, 'snapshot.json'));
  day(snapshot.as_of);
  check(/^\d+\.\d+\.\d+(?:-[\da-z.-]+)?$/.test(snapshot.catalog_version), 'Invalid catalog_version');
  const asOf = asOfOption ?? snapshot.as_of;
  day(asOf);
  check(asOf >= snapshot.as_of, `${asOf} precedes the source snapshot ${snapshot.as_of}`);

  const records = Object.fromEntries(recordFiles.map((key) => [key, readJson(join(catalog, `${key}.json`))]));
  const guides = readGuides();
  const areaIndex = new Map(guides.filter(({ area }) => area).map(({ technology, area, area_title, source_path }) => [
    `${technology}/${area}`, { technology, id: area, title: area_title, path: `${source_path.slice(0, source_path.lastIndexOf('/'))}/README.md` },
  ]));
  const areas = [...areaIndex.values()].sort((a, b) => a.path.localeCompare(b.path)).map((area) => ({
    ...area, body: readFileSync(join(root, area.path), 'utf8').replace(/\r\n/g, '\n'),
  }));
  const maps = Object.fromEntries(
    Object.entries({ ...records, guides }).map(([kind, list]) => [kind, recordsById(list, kind)]),
  );

  for (const source of records.sources) {
    check(typeof source.url === 'string' && URL.canParse(source.url) &&
      new URL(source.url).protocol === 'https:', `${source.id}: expected an HTTPS source URL`);
    check(isText(source.owner) && isText(source.scope), `${source.id}: expected owner and scope`);
  }
  for (const technology of records.technologies) {
    const observations = readObservations(technology.id,snapshot.as_of);
    if (observations) technology.observations = observations;
    links(maps.sources, technology.source_ids, technology.id);
    check(['technology', 'methodology'].includes(technology.kind ?? 'technology'), technology.id + ': invalid topic kind');
    if (technology.monitor_ids !== undefined) {
      links(maps.sources, technology.monitor_ids, technology.id);
      check(technology.monitor_ids.every(id => technology.source_ids.includes(id)), technology.id + ': monitor outside sources');
    }
    check(isText(technology.name) && isText(technology.support_policy) &&
      isTextList(technology.dimensions) && technology.dimensions.length > 0,
      `${technology.id}: expected environment dimensions`);
  }
  for (const event of records.events) {
    link(maps.technologies, event.technology, event.id);
    links(maps.sources, event.source_ids, event.id);
    day(event.date);
    day(event.found_on);
    check(event.date <= event.found_on && event.found_on <= snapshot.as_of &&
      isText(event.kind) && isText(event.version) && isText(event.summary),
      `${event.id}: inconsistent event date or kind`);
  }
  for (const record of records.support) {
    link(maps.technologies, record.technology, record.id);
    links(maps.sources, record.source_ids, record.id);
    day(record.as_of);
    for (const v of record.versions) if (v.patch_observation) {
      const evidence=v.patch_observation;
      day(evidence.observed_on);
      check(evidence.version===v.observed_patch && evidence.version.startsWith(v.line+'.') &&
        evidence.observed_on<=snapshot.as_of && record.source_ids.includes(evidence.source_id) &&
        /^[a-f0-9]{64}$/.test(evidence.sha256),record.id+': inconsistent patch observation');
    }
    check(record.as_of <= snapshot.as_of && Array.isArray(record.versions) && record.versions.length > 0 &&
      record.versions.every((version) => isRecord(version) && isText(version.line) && isText(version.state)),
      `${record.id}: expected dated support observations`);
  }
  for (const record of records.coverage) {
    link(maps.technologies, record.technology, record.id);
    links(maps.sources, record.source_ids, record.id);
    if (record.contrast_source_ids) links(maps.sources, record.contrast_source_ids, record.id);
    day(record.from);
    day(record.through);
    check(record.from <= record.through && record.through <= snapshot.as_of &&
      ['sampled', 'enumerated', 'pending'].includes(record.status) &&
      isTextList(record.publications) && new Set(record.publications).size===record.publications.length &&
      (isText(record.remaining) || (record.status==='enumerated' && record.remaining==='')) &&
      (record.expected_count === null || (Number.isInteger(record.expected_count) &&
        record.expected_count >= record.publications.length)) &&
      (record.status !== 'enumerated' ||
        (record.source_ids.length === 1 && record.expected_count === record.publications.length)),
    `${record.id}: invalid coverage record`);
  }
  for (const record of records.evidence) {
    const guide = link(maps.guides, record.guide_id, record.id);
    check(['behavior', 'compile', 'detector', 'source'].includes(record.kind) &&
      ['passed', 'pending'].includes(record.status) && isRecord(record.environment) && isText(record.result) &&
      (record.command === undefined || isText(record.command)),
    `${record.id}: invalid evidence scope or status`);
    if (record.status === 'passed') {
      day(record.observed_on);
      check(record.observed_on <= snapshot.as_of &&
        (record.kind === 'source' || (isText(record.command) && isText(record.fixture))),
      `${record.id}: recorded evidence needs a date; executed evidence also needs a command and fixture`);
    }
    if (record.fixture !== undefined) localFixture(record.fixture, record.id);
    if (record.review !== undefined) {
      const review = record.review;
      check(isRecord(review) && ['source', 'behavior'].includes(record.kind) && record.status === 'passed',
        `${record.id}: a review needs a recorded source or a behavior observation`);
      const event = link(maps.events, review.event_id, record.id);
      link(maps.sources, review.source_id, record.id);
      day(review.captured_on);
      day(review.found_on);
      const sha256 = /^[a-f0-9]{64}$/;
      check(guide.event_ids.includes(event.id) && event.source_ids.includes(review.source_id) &&
        event.date <= review.captured_on && review.captured_on <= review.found_on &&
        review.found_on <= record.observed_on &&
        (record.kind === 'source' || guide.status === 'verified_for_observed_targets') &&
        [review.candidate_label, review.capture_id].every(isText) &&
        typeof review.source_anchor === 'string' && (review.source_anchor === '' || isText(review.source_anchor)) &&
        [review.source_sha256, review.match_sha256].every((hash) => isText(hash) && sha256.test(hash)) &&
        isText(review.candidate_key) && review.candidate_key.endsWith(`/${event.version}/${review.match_sha256}`),
      `${record.id}: invalid candidate review provenance or guide link`);
    }
  }
  for (const guide of guides) {
    const technology = link(maps.technologies, guide.technology, guide.id);
    const events = links(maps.events, guide.event_ids, guide.id);
    check(events.every((event) => event.technology === technology.id),
      `${guide.id}: event technology mismatch`);
    const support = link(maps.support, guide.support_id, guide.id);
    check(support.technology === technology.id, `${guide.id}: support technology mismatch`);
    const evidence = records.evidence.filter((record) => record.guide_id === guide.id);
    check(evidence.length > 0 && ['documented', 'candidate', 'verified_for_observed_targets'].includes(guide.status),
      `${guide.id}: expected an editorial status and evidence`);
    check(guide.status !== 'verified_for_observed_targets' ||
      evidence.some((record) => record.kind === 'behavior' && record.status === 'passed'),
    `${guide.id}: verified status requires executed behavior`);
    check(isText(guide.task) && isTextList(guide.aliases) && Array.isArray(guide.alternatives),
      `${guide.id}: expected a topic, aliases and a list of documented conditions`);
    recordsById(guide.alternatives, `${guide.id} alternatives`);
    if (guide.subjects !== undefined) {
      check(isTextList(guide.subjects) && new Set(guide.subjects).size === guide.subjects.length,
        `${guide.id}: expected unique subject identifiers`);
    }
    for (const alternative of guide.alternatives) {
      const owner = `${guide.id}/${alternative.id}`;
      check(isText(alternative.label), `${owner}: expected a label for the documented condition`);
      checkCondition(alternative.when, technology.dimensions, owner);
    }
    if (guide.derived_facts !== undefined) {
      check(Array.isArray(guide.derived_facts), `${guide.id}: expected a list of derived facts`);
      for (const fact of guide.derived_facts) {
        check(isRecord(fact) && technology.dimensions.includes(fact.dimension) &&
          Array.isArray(fact.from) && fact.from.length > 0,
        `${guide.id}: invalid derived fact`);
        for (const condition of fact.from) {
          check(condition?.dimension && condition.dimension !== fact.dimension,
            `${guide.id}: a derived fact needs conditions on other dimensions`);
          checkCondition(condition, technology.dimensions, guide.id);
        }
      }
    }
    if (guide.source_ids) links(maps.sources, guide.source_ids, guide.id);
  }
  for (const relation of records.relationships) {
    const { id, from, to, subject, predicate, object, scope, checked_on, claims, guide_ids, evidence_ids = [] } = relation;
    for (const key of [from, to]) link(maps.technologies, key, id);
    links(maps.guides, guide_ids, id);
    day(checked_on);
    check(checked_on <= snapshot.as_of && [subject, predicate, object, scope].every(isText) &&
      Array.isArray(claims) && Array.isArray(evidence_ids), id + ': invalid relationship scope');
    if (claims.length) links(maps.sources, claims.map(c => c.source_id), id);
    for (const claim of claims) check(isText(claim.value) && isText(claim.locator), id + ': missing source detail');
    if (evidence_ids.length) {
      const evidence = links(maps.evidence, evidence_ids, id);
      check(!claims.length && evidence.every(e => e.status === 'passed' && ['compile','behavior'].includes(e.kind) &&
        e.observed_on <= checked_on && guide_ids.includes(e.guide_id) && Object.keys(e.environment).length),
      id + ': expected scoped local evidence separate from declarations');
    }
    check(relation.status === relationshipStatus(claims, evidence_ids), id + ': relationship status disagrees with evidence');
  }
  check(guides.length > 0, 'Catalog must include a guide');

  const compareIds = (a, b) => a.id < b.id ? -1 : Number(a.id > b.id);
  for (const list of Object.values({ ...records, guides })) list.sort(compareIds);
  const from = windowStart(asOf);
  const timeline = records.events.toSorted((a, b) => b.date.localeCompare(a.date) || compareIds(a, b));
  return {
    schema_version: schemaVersion,
    catalog_version: snapshot.catalog_version,
    source_as_of: snapshot.as_of,
    as_of: asOf,
    window: { from, through: asOf },
    ...records,
    areas,
    guides,
    views: {
      recent_event_ids: timeline.filter(({ date }) => date >= from).map(({ id }) => id),
      historical_event_ids: timeline.filter(({ date }) => date < from).map(({ id }) => id),
      current_guide_ids: guides.map(({ id }) => id),
    },
  };
}

function writeIndex(index, output) {
  const json = `${JSON.stringify(index, null, 2)}\n`;
  const checksum = createHash('sha256').update(json).digest('hex');
  mkdirSync(output, { recursive: true });
  const lock = join(output, '.build-lock');
  mkdirSync(lock);
  const files = [['catalog.json', json], ['catalog.sha256', `${checksum}  catalog.json\n`]];
  const staged = files.map(([name, contents]) => ({
    target: join(output, name),
    next: join(lock, randomUUID()),
    previous: join(lock, `${name}.previous`),
    contents,
  }));
  let keepBackups = false;
  try {
    for (const file of staged) {
      const existing = lstatSync(file.target, { throwIfNoEntry: false });
      check(!existing || existing.isFile(), `Output must be a regular file: ${file.target}`);
      file.hadPrevious = Boolean(existing);
      if (file.hadPrevious) copyFileSync(file.target, file.previous);
      writeFileSync(file.next, file.contents, 'utf8');
    }
    const replaced = [];
    try {
      for (const file of staged) {
        renameSync(file.next, file.target);
        replaced.push(file);
      }
    } catch (writeError) {
      try {
        for (const file of replaced.reverse()) {
          if (file.hadPrevious) renameSync(file.previous, file.target);
          else rmSync(file.target);
        }
      } catch (restoreError) {
        keepBackups = true;
        throw new Error(`${writeError.message}. Could not restore previous files: ${restoreError.message}. Backups: ${lock}`);
      }
      throw writeError;
    }
  } finally {
    if (!keepBackups) {
      for (const { next, previous } of staged) {
        rmSync(next, { force: true });
        rmSync(previous, { force: true });
      }
      rmdirSync(lock);
    }
  }
}

try {
  const { values } = parseArgs({ options: {
    'as-of': { type: 'string' }, out: { type: 'string', default: 'dist' }, check: { type: 'boolean' },
  } });
  const index = loadCatalog(values['as-of']);
  const output = resolve(root, values.out);
  if (values.check) {
    const bytes = readFileSync(join(output, 'catalog.json'));
    check(bytes.toString('utf8') === JSON.stringify(index, null, 2) + '\n' &&
      readFileSync(join(output, 'catalog.sha256'), 'utf8').trim() ===
        createHash('sha256').update(bytes).digest('hex') + '  catalog.json',
    'Catalog changed. Run node tools/build-surfaces.mjs before using this working copy.');
  } else writeIndex(index, output);
  console.log(`${index.guides.length} guides, ${index.events.length} events → ${join(output, 'catalog.json')}`);
} catch (error) {
  console.error(`Cannot build catalog: ${error.message}`);
  process.exitCode = 1;
}
