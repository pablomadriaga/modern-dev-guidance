import { describeGuide, searchCatalog } from './decisions.mjs';
import { installGraphView } from './graph-view.mjs';

const byId = (id) => document.getElementById(id);
const statusLabels = {
  match: 'Matches',
  mismatch: 'Does not match',
  unknown: 'Unknown',
  passed: 'Observed',
  pending: 'Pending',
};
const factLabels = {
  'android.compile-sdk': 'Compile SDK',
  'android.device-api': 'Device API',
  'android.kotlin': 'Kotlin version',
  'android.min-sdk': 'App minSdk',
  'ci.runner': 'Runner version',
  'compose.resolved': 'Resolved Compose version',
  'express.version': 'Express version',
  'fastify.version': 'Fastify version',
  'git.client': 'Git version',
  'go.language': 'Go language floor',
  'go.toolchain': 'Go toolchain',
  'jetpack.artifact': 'Jetpack artifact',
  'jetpack.channel': 'Release channel',
  'jetpack.version': 'Dependency version',
  'node.runtime': 'Node.js runtime',
  'node.decoder-mode': 'Decoder mode',
  'node.text-decoder-stream': 'Streaming decoder available',
  'powershell.runtime': 'PowerShell version',
  'powershell.edition': 'PowerShell edition',
  'powershell.output': 'Output format',
  'powershell.view': 'View type',
  'powershell.finite': 'Finite output',
  'python.runtime': 'Python version',
  'sqlite.engine': 'SQLite engine version',
  'web.field-sizing': 'Native field-sizing available',
  'web.autosize-required': 'Autosizing required',
  'web.chrome': 'Chrome version',
  'web.edge': 'Edge version',
  'web.firefox': 'Firefox version',
  'web.safari': 'Safari version',
};
const missingLabels = {
  not_declared: 'No value was provided.',
  invalid_value: 'Enter a value of the expected type.',
  invalid_version: 'Use a version number or comparisons such as >=24.18.0 <25.',
  range_overlap: 'Only part of this range meets the requirement. The comparison varies across the range.',
  no_comparator: 'The catalog cannot compare versions for this field.',
};

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function badge(status, label = statusLabels[status] ?? status) {
  const node = element('span', label, 'pill');
  node.dataset.status = status;
  return node;
}

function external(source, label = source?.scope ?? source?.owner ?? source?.id ?? 'Source unavailable') {
  if (typeof source?.url !== 'string' || !source.url.startsWith('https://')) return element('span', label);
  const node = element('a', label);
  node.href = source.url;
  return node;
}

function formatValue(value) {
  if (value === undefined || value === null || value === '') return 'unknown';
  if (Array.isArray(value)) return value.map(formatValue).join(', ');
  if (typeof value === 'object' && typeof value.range === 'string') return value.range;
  return typeof value === 'object' ? JSON.stringify(value) : String(value);
}

function formParagraph(text) {
  const p = element('p');
  const pieces = text.split('`');
  for (const [index, piece] of pieces.entries()) {
    p.append(index % 2 ? element('code', piece) : piece);
  }
  return p;
}

function detailSection(title, id) {
  const node = element('section', undefined, 'detail-section');
  if (id) node.id = id;
  node.append(element('h3', title));
  return node;
}

function renderTarget(target) {
  const section = element('section', undefined, 'target-decision');
  section.append(element('h4', target.label));
  for (const condition of target.conditions) {
    const details = element('details', undefined, 'decision-conditions');
    const summary = element('summary', condition.label + ' · ');
    summary.append(badge(condition.state));
    details.append(summary);
    const checks = element('ul', undefined, 'condition-list');
    for (const check of condition.checks) {
      const item = element('li');
      const expected = (check.operator === 'equals' ? '= ' : '') + formatValue(check.expected);
      item.append(element('code', factLabels[check.dimension] ?? check.dimension),
        ' · documented ' + expected + ' · entered ' + formatValue(check.actual));
      if (check.source) item.append(' · ' + formatValue(check.source));
      item.append(' · ', badge(check.state));
      checks.append(item);
    }
    for (const { dimension, reason } of condition.missing) {
      checks.append(element('li', (factLabels[dimension] ?? dimension) + ' · ' + (missingLabels[reason] ?? reason)));
    }
    details.append(checks);
    section.append(details);
  }
  if (!target.conditions.length) section.append(element('p', 'See the source and version notes for this topic.'));
  return section;
}

function evidenceItem(evidence) {
  const item = element('li');
  const headline = evidence.kind.charAt(0).toUpperCase() + evidence.kind.slice(1);
  const recorded = evidence.kind === 'source' && evidence.status === 'passed';
  item.append(element('strong', headline), ' ', badge(evidence.status, recorded ? 'Recorded' : undefined), element('p', evidence.result));
  const environment = Object.entries(evidence.environment ?? {})
    .map(([name, value]) => `${name.replaceAll('_', ' ')} ${formatValue(value)}`).join(' · ');
  if (environment) item.append(element('p', environment, 'evidence-environment'));
  if (evidence.command) {
    const details = element('details');
    const copy = element('button', 'Copy command', 'copy-command');
    copy.type = 'button';
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(evidence.command);
        copy.textContent = 'Copied';
      } catch {
        copy.textContent = 'Select the command to copy it';
      }
    });
    details.append(element('summary', 'Reproduce the check'),
      element('code', evidence.command, 'tip-code'), copy);
    item.append(details);
  }
  return item;
}

function evidenceList(records) {
  const list = element('ul', undefined, 'data-list');
  list.append(...records.map(evidenceItem));
  return list;
}

function renderEvidence(records) {
  const section = detailSection('Documentary evidence', 'decision-evidence');
  const list = evidenceList(records);
  if (records.length) section.append(list);
  else section.append(element('p', 'The catalog has no recorded evidence for this guide.'));
  return section;
}

function renderEvidenceGraph(decision, activeId, onSelect) {
  const { events, sources } = decision;
  const section = detailSection('Evidence graph', 'evidence-graph');
  section.classList.add('evidence-graph');
  section.firstElementChild.id = 'graph-heading';
  section.setAttribute('aria-labelledby', 'graph-heading');

  const inspector = element('div', undefined, 'graph-inspector');
  inspector.id = 'graph-inspector';
  inspector.setAttribute('aria-live', 'polite');
  const buttons = new Map();

  function showSources() {
    const list = element('ul', undefined, 'data-list');
    for (const source of sources) {
      const item = element('li');
      item.append(external(source, source.scope));
      const changes = events.filter(({ source_ids }) => source_ids.includes(source.id));
      const associations = changes.map(({ version, date }) => `${version} · ${date}`);
      if (decision.support.source_ids.includes(source.id)) associations.push('Version and support notes');
      item.append(element('p', [source.owner, ...associations].filter(Boolean).join(' · ')));
      list.append(item);
    }
    return [list];
  }

  function showChanges() {
    const list = element('ul', undefined, 'data-list');
    for (const event of events) {
      const item = element('li');
      item.append(element('strong', `${event.version} · ${event.date}`), element('p', event.summary));
      for (const source of sources.filter(({ id }) => event.source_ids.includes(id))) {
        const link = element('p');
        link.append(external(source, source.scope));
        item.append(link);
      }
      list.append(item);
    }
    return [list];
  }

  function addNode(parent, { id, category, name, state, content }) {
    const row = element('li');
    const button = element('button', undefined, 'graph-node');
    button.type = 'button';
    button.dataset.node = id;
    button.setAttribute('aria-controls', inspector.id);
    button.append(element('small', category), name);
    if (state) button.append(state);
    const show = () => {
      for (const [key, node] of buttons) node.setAttribute('aria-pressed', String(key === id));
      inspector.replaceChildren(element('h4', category), ...content());
    };
    button.addEventListener('click', () => { onSelect(id); show(); });
    buttons.set(id, button);
    row.append(button);
    parent.append(row);
    return show;
  }

  const chain = element('ol', undefined, 'graph-chain');
  const [firstSource] = sources;
  const [firstEvent] = events;
  const nodes = [
    { id: sources.length === 1 ? firstSource.id : 'sources', category: 'Sources',
      name: element('strong', sources.length === 1 ? firstSource.owner : `${sources.length} references`),
      content: showSources },
    { id: events.length === 1 ? firstEvent.id : 'events', category: 'Recorded changes',
      name: element('strong', events.length === 1 ? firstEvent.version : `${events.length} changes`),
      content: showChanges },
    { id: decision.guide_id, category: 'Guide', name: element('strong', 'Technical reference'),
      content: () => [element('p', decision.task)] },
    { id: 'decision', category: 'Compatibility', name: element('strong', 'Documented conditions'),
      content: () => decision.targets.map(renderTarget) },
  ];
  const displays = new Map(nodes.map((node) => [node.id, addNode(chain, node)]));
  const branch = element('div', undefined, 'graph-branch');
  const heading = element('h4', 'Documentary evidence');
  heading.id = 'graph-evidence-heading';
  const evidence = element('ul', undefined, 'graph-proof-list');
  evidence.setAttribute('aria-labelledby', heading.id);
  const records = [...decision.evidence].sort((a, b) => Number(b.status === 'passed') - Number(a.status === 'passed'));
  for (const record of records) {
    const scope = typeof record.environment.scope === 'string' && record.environment.scope.trim();
    const label = scope || record.kind;
    const title = label[0].toUpperCase() + label.slice(1);
    const environment = Object.entries(record.environment).find(([key]) => !['os', 'arch', 'scope'].includes(key));
    const hint = environment && `${environment[0].replaceAll('_', ' ')} ${formatValue(environment[1])}`;
    const subtitle = (scope ? record.observed_on : hint ?? record.observed_on) || undefined;
    const display = addNode(evidence, { id: record.id, category: title,
      name: badge(record.status, record.kind === 'source' && record.status === 'passed' ? 'Recorded' : undefined), state: subtitle && element('small', subtitle),
      content: () => {
        const details = [evidenceList([record])];
        if (record.fixture) details.push(element('code', record.fixture));
        return details;
      },
    });
    displays.set(record.id, display);
  }
  branch.append(heading, evidence);
  section.append(chain, branch, inspector);
  (displays.get(activeId) ?? displays.get('decision'))();
  return section;
}

function renderDetail(decision, graph) {
  const guide = detailSection('Technical reference');
  const body = element('div', undefined, 'body-preview');
  for (const paragraph of (decision.body ?? '').split(/\r?\n\r?\n/)) {
    if (paragraph.trim() && !paragraph.startsWith('# ')) body.append(formParagraph(paragraph));
  }
  guide.append(body);
  const support = detailSection('Version and support notes');
  const versions = Array.isArray(decision.support)
    ? decision.support.flatMap((record) => record.versions ?? record)
    : decision.support?.versions ?? [];
  if (versions.length) {
    const list = element('ul', undefined, 'data-list');
    for (const version of versions) {
      const item = element('li');
      item.append(element('strong', version.line), ` · ${version.state.replaceAll('_', ' ')}`);
      if (version.patch_observation) item.append(' · '+version.observed_patch+' observed '+version.patch_observation.observed_on);
      else if (version.observed_patch) item.append(` · ${version.observed_patch}`);
      if (version.notes) item.append(element('p', version.notes));
      list.append(item);
    }
    support.append(list);
  }
  const sources = detailSection('Sources and recorded changes');
  if (decision.events.length) {
    const list = element('ul', undefined, 'data-list');
    for (const event of decision.events) {
      const item = element('li');
      item.append(element('strong', event.date), ` · ${event.summary}`);
      list.append(item);
    }
    sources.append(list);
  }
  if (decision.sources.length) {
    const list = element('ul', undefined, 'condition-list');
    for (const source of decision.sources) {
      const item = element('li');
      item.append(external(source));
      if (source.owner) item.append(` · ${source.owner}`);
      list.append(item);
    }
    sources.append(list);
  }
  return [graph, renderEvidence(decision.evidence), guide, support, sources];
}

async function loadJson(relativeUrl, optional = false) {
  const response = await fetch(new URL(relativeUrl, import.meta.url));
  if (optional && [404, 409].includes(response.status)) return null;
  if (!response.ok) throw new Error(`Unable to load ${relativeUrl} (HTTP ${response.status})`);
  return response.json();
}

function conditionsByDimension(guide) {
  const conditions = new Map();
  function visit(condition) {
    if (condition.all || condition.any) {
      for (const child of condition.all ?? condition.any) visit(child);
    } else if (condition.dimension && !conditions.has(condition.dimension)) {
      conditions.set(condition.dimension, condition);
    }
  }
  for (const alternative of guide.alternatives) visit(alternative.when);
  for (const { dimension, from } of guide.derived_facts ?? []) {
    if (conditions.has(dimension)) {
      conditions.set(dimension, { ...conditions.get(dimension), derived: true });
    }
    for (const condition of from) visit(condition);
  }
  return conditions;
}

function versionInput(condition, item, dimension) {
  const current = item?.value ?? item;
  if (typeof condition.equals === 'boolean') {
    const select = element('select', undefined, 'field-input');
    const automatic = condition.derived ? 'Use browser versions' : 'Unknown';
    for (const [value, name] of [['', automatic], ['true', 'Yes'], ['false', 'No']]) {
      const option = element('option', name);
      option.value = value;
      select.append(option);
    }
    select.value = current === undefined ? '' : String(current);
    return select;
  }
  const input = element('input', undefined, 'field-input');
  input.type = 'text';
  input.value = current?.range ?? current ?? '';
  input.autocomplete = 'off';
  input.spellcheck = false;
  if (dimension === 'node.runtime') input.placeholder = '24.19.0 or >=24.18.0 <25';
  else if (condition.range) input.placeholder = 'Version or range';
  return input;
}

function factValue(raw, condition) {
  if (typeof condition.equals === 'boolean') return raw === 'true';
  if (condition.range && /^[<>=]/.test(raw)) {
    return { range: raw.replace(/([<>]=?|=)\s+(?=\S)/g, '$1') };
  }
  return raw;
}

function renderTimeline(catalog, eventIds, container, names, sources) {
  const events = new Map(catalog.events.map((event) => [event.id, event]));
  for (const id of eventIds) {
    const event = events.get(id);
    if (!event) continue;
    const item = element('li');
    const time = element('time', event.date, 'technical-label');
    time.dateTime = event.date;
    item.append(time, ' · ', element('strong', names.get(event.technology) ?? event.technology),
      element('p', event.summary));
    for (const [index, sourceId] of event.source_ids.entries()) {
      if (index) item.append(' · ');
      item.append(external(sources.get(sourceId), 'Source ' + String(index + 1)));
    }
    container.append(item);
  }
  if (!container.children.length) container.append(element('li', 'No changes recorded in this period.'));
}

function renderCoverage(catalog, container, names, sources) {
  const labels = { sampled: 'Sampled', enumerated: 'Enumerated', pending: 'Pending' };
  for (const record of catalog.coverage) {
    const item = element('li');
    const listed = record.publications.length;
    const expected = record.expected_count === null ? 'total unknown' : `of ${record.expected_count}`;
    item.append(element('strong', names.get(record.technology) ?? record.technology),
      badge(record.status, labels[record.status]),
      element('p', `${record.from} to ${record.through}`),
      element('p', `${listed} recorded · ${expected}`),
      element('p', record.remaining));
    const observations = catalog.technologies.find(t => t.id === record.technology)?.observations;
    if (observations) {
      const details = element('details');
      details.append(element('summary', 'Automated checks · '+observations.as_of+' · '+
        observations.available+' of '+observations.total+' sources read'));
      details.append(element('p','These checks track publications and documents. Editorial coverage is listed separately.'));
      const list = element('ul',undefined,'condition-list');
      for (const {url,available,last} of observations.sources) {
        const row = element('li');
        const link = element('a',new URL(url).hostname);
        link.href = url;
        row.append(link,' · '+(available ? 'read' : 'unavailable')+
          (last ? ' · last read '+last.observed_on : ''));
        if (last?.releases?.length) row.append(element('p',last.releases.map(r=>
          r.version+' ('+r.published_on+(r.channel==='preview' ? ', preview' : '')+')').join(' · ')));
        list.append(row);
      }
      details.append(list);
      item.append(details);
    }
    const details = element('details');
    details.append(element('summary', 'Publications and sources'));
    const list = element('ul', undefined, 'condition-list');
    for (const publication of record.publications) list.append(element('li', publication));
    for (const id of [...record.source_ids, ...(record.contrast_source_ids ?? [])]) {
      const li = element('li');
      li.append(external(sources.get(id)));
      list.append(li);
    }
    details.append(list);
    item.append(details);
    container.append(item);
  }
}

async function start() {
  const loopback = ['127.0.0.1', 'localhost', '[::1]'].includes(location.hostname);
  const [catalog, profiles, knowledge] = await Promise.all([
    loadJson('./catalog.json'), loadJson('./profiles.json'), loadJson('./catalog-graph.jsonld'),
  ]);
  const query = byId('query');
  const filter = byId('technology');
  const area = byId('area');
  const decisionData = byId('decision-data');
  const workbench = byId('profile-panel');
  const names = new Map(catalog.technologies.map(({ id, name }) => [id, name]));
  const sources = new Map(catalog.sources.map((source) => [source.id, source]));
  const technologies = new Set(catalog.guides.map(({ technology }) => technology));
  const views = ['guides', 'graph', 'changes', 'coverage'];
  const defaultProfile = profiles.find(({ kind }) => kind === 'new') ?? profiles[0];
  const profilesFor = (guideId) => profiles.filter(({ guide_id }) => !guide_id || guide_id === guideId);
  const guidedTechnologies = new Map([...names].filter(([id]) => technologies.has(id))
    .sort((a, b) => a[1].localeCompare(b[1])));
  for (const [id, name] of guidedTechnologies) {
    const option = element('option', name);
    option.value = id;
    filter.append(option);
  }
  function setAreas(selected = '') {
    const available = new Map(catalog.guides.filter(({ technology, area }) => area &&
      (!filter.value || technology === filter.value)).map(({ area, area_title }) => [area, area_title]));
    area.replaceChildren(element('option', 'All areas'));
    area.firstChild.value = '';
    for (const [id, title] of [...available].sort((a, b) => a[1].localeCompare(b[1]))) {
      const option = element('option', title);
      option.value = id;
      area.append(option);
    }
    area.value = available.has(selected) ? selected : '';
  }

  let selectedGuide;
  let selectedProfile;
  let customProfile;
  let graphNode = 'decision';
  let editorGuide;
  let activeView = 'guides';
  const catalogGraph = installGraphView(knowledge, guidedTechnologies, openGraphGuide,
    loopback ? () => loadJson('./catalog-impact.jsonld', true) : undefined);

  function route() {
    const url = new URL(location.href);
    for (const [key, value] of Object.entries({
      q: query.value.trim(), technology: filter.value, area: area.value, guide: selectedGuide, profile: selectedProfile?.id,
    })) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    return url;
  }

  function readLocation() {
    const params = new URLSearchParams(location.search);
    selectedProfile = profiles.find(({ id }) => id === params.get('profile')) ?? defaultProfile;
    selectedGuide = params.get('guide') ?? selectedProfile?.guide_id;
    query.value = params.get('q') ?? '';
    filter.value = technologies.has(params.get('technology')) ? params.get('technology') : '';
    setAreas(params.get('area'));
    customProfile = undefined;
    graphNode = 'decision';
    const tab = location.hash.slice(1);
    activeView = views.includes(tab) ? tab : 'guides';
  }

  function profileFor(guide) {
    if (customProfile) return customProfile;
    if (selectedProfile && (!selectedProfile.guide_id || selectedProfile.guide_id === guide.id)) {
      return selectedProfile;
    }
    return {
      kind: 'incomplete',
      targets: [{ id: 'current', label: 'Current target', facts: {} }],
    };
  }

  function renderDecision(guide) {
    const decision = describeGuide(catalog, guide.id, profileFor(guide));
    const graph = renderEvidenceGraph(decision, graphNode, (id) => { graphNode = id; });
    decisionData.textContent = JSON.stringify(decision);
    byId('decision-output').replaceChildren(...renderDetail(decision, graph));
  }

  function renderTargetControls(guide, profile) {
    const entries = [...conditionsByDimension(guide)];
    const fieldsets = profile.targets.map((target, index) => {
      const fieldset = element('fieldset', undefined, 'target-editor');
      fieldset.append(element('legend', target.label ?? target.id));
      const grid = element('div', undefined, 'target-fields');
      for (const [dimension, condition] of entries) {
        const item = target.facts[dimension];
        const name = factLabels[dimension] ?? dimension;
        const label = element('label', condition.derived ? `${name} (override)` : name);
        const input = versionInput(condition, item, dimension);
        input.dataset.dimension = dimension;
        const emptySource = condition.derived ? 'Derived when versions are available' : 'Not specified';
        const provenance = element('small', item?.source ? formatValue(item.source) : emptySource, 'source-note');
        label.append(input, provenance);
        let lastInput;
        const update = () => {
          const raw = input.value.trim();
          if (raw === lastInput) return;
          lastInput = raw;
          customProfile ??= structuredClone(profile);
          const facts = customProfile.targets[index].facts;
          if (raw) facts[dimension] = { value: factValue(raw, condition), source: 'Entered in Pages' };
          else delete facts[dimension];
          provenance.textContent = raw ? 'Entered in Pages' : emptySource;
          renderDecision(guide);
        };
        input.addEventListener('input', update);
        input.addEventListener('change', update);
        grid.append(label);
      }
      fieldset.append(grid);
      return fieldset;
    });
    byId('target-options').replaceChildren(...fieldsets);
  }

  function renderProfiles(guide) {
    workbench.hidden = guide.alternatives.length === 0;
    if (workbench.hidden) return;
    const container = byId('profile-options');
    const examples = profilesFor(guide.id);
    const buttons = examples.map((profile) => {
      const button = element('button', profile.label);
      button.type = 'button';
      button.dataset.profile = profile.id;
      button.setAttribute('aria-pressed', String(profile.id === selectedProfile?.id &&
        (!profile.guide_id || profile.guide_id === guide.id)));
      button.addEventListener('click', () => {
        selectedProfile = profile;
        customProfile = undefined;
        renderGuides();
        container.querySelector(`[data-profile="${CSS.escape(profile.id)}"]`)?.focus();
      });
      return button;
    });
    container.replaceChildren(...buttons);
    container.hidden = !buttons.length;
    if (editorGuide !== guide.id) byId('target-details').open = true;
    editorGuide = guide.id;
    byId('profile-description').textContent = profileFor(guide).description ??
      'Enter values to compare against the documented conditions.';
    renderTargetControls(guide, profileFor(guide));
  }

  function selectGuide(guideId, url) {
    if (selectedGuide !== guideId) {
      customProfile = undefined;
      graphNode = 'decision';
    }
    selectedGuide = guideId;
    history.pushState(null, '', url);
    renderGuides();
    byId('guide-title')?.focus();
  }

  function openGraphGuide(guideId, url) {
    query.value = '';
    filter.value = '';
    setAreas();
    activeView = 'guides';
    renderView();
    selectGuide(guideId, url);
  }

  function renderGuides() {
    const guides = searchCatalog(catalog, { query: query.value.trim(), technology: filter.value, area: area.value });
    const guide = guides.find(({ id }) => id === selectedGuide) ?? guides[0];
    if (selectedGuide !== guide?.id) {
      customProfile = undefined;
      graphNode = 'decision';
    }
    selectedGuide = guide?.id;
    renderAreaReference();
    if (guide && (!selectedProfile || (selectedProfile.guide_id && selectedProfile.guide_id !== guide.id))) {
      [selectedProfile] = profilesFor(guide.id);
    }
    const links = guides.map((item) => {
      const li = element('li');
      const anchor = element('a');
      const url = route();
      url.searchParams.set('guide', item.id);
      anchor.href = url.href;
      anchor.dataset.guide = item.id;
      if (item.id === guide?.id) anchor.setAttribute('aria-current', 'true');
      anchor.append(element('small', [names.get(item.technology) ?? item.technology, item.area_title].filter(Boolean).join(' · ')),
        element('strong', item.task));
      anchor.addEventListener('click', (event) => {
        if (event.button || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        event.preventDefault();
        selectGuide(item.id, url);
      });
      li.append(anchor);
      return li;
    });
    byId('guide-list').replaceChildren(...links);
    byId('result-count').textContent = guides[0]?.match === 'partial' ? 'Related guides · partial matches' : `${guides.length} ${guides.length === 1 ? 'match' : 'matches'}`;
    history.replaceState(null, '', route());
    const context = byId('guide-context');
    if (!guide) {
      context.replaceChildren(element('p', 'No guides match these filters. Try another task or technology.', 'empty-note'));
      decisionData.textContent = '';
      byId('decision-output').replaceChildren();
      catalogGraph.relatedGuides(undefined);
      workbench.hidden = true;
      return;
    }
    const heading = element('div', undefined, 'guide-heading');
    const meta = element('div', undefined, 'guide-meta');
    const verified = guide.status === 'verified_for_observed_targets';
    meta.append(element('span', [names.get(guide.technology) ?? guide.technology, guide.area_title].filter(Boolean).join(' · '), 'technical-label'),
      element('span', verified ? 'Includes observed behavior' : 'Source reference'));
    const title = element('h2', guide.task);
    title.id = 'guide-title';
    title.tabIndex = -1;
    heading.append(meta, title);
    context.replaceChildren(heading);
    renderProfiles(guide);
    renderDecision(guide);
    catalogGraph.relatedGuides(guide.id);
  }

  function renderAreaReference() {
    const panel = byId('area-reference');
    const reference = catalog.areas?.find(({ technology, id }) => filter.value === technology && area.value === id);
    panel.hidden = !reference;
    if (!reference) return;
    const body = byId('area-reference-body');
    byId('area-reference-title').textContent = reference.title;
    const tasks = new Map(catalog.guides.filter(({ technology, area }) =>
      technology === reference.technology && area === reference.id).map((entry) => [`${entry.source_path.split('/').at(-1)}/guide.md`, entry.id]));
    const nodes = reference.body.split('\n').filter((line) => line.trim() && !line.startsWith('# ')).map((line) => {
      const heading = line.match(/^##+ (.+)$/)?.[1];
      if (heading) return element('h3', heading);
      const entry = element('p');
      const text = line.replace(/^- /, '• ');
      let offset = 0;
      for (const match of text.matchAll(/\[([^\]]+)\]\(([^\s)]+)\)|\*\*([^*]+)\*\*|`([^`]+)`/g)) {
        entry.append(text.slice(offset, match.index));
        const [, label, target, strong, code] = match;
        offset = match.index + match[0].length;
        if (strong || code) {
          entry.append(element(strong ? 'strong' : 'code', strong ?? code));
          continue;
        }
        const task = tasks.get(target);
        if (task || target.startsWith('https://')) {
          const link = element('a', label);
          const url = route();
          url.searchParams.delete('q');
          if (task) url.searchParams.set('guide', task);
          link.href = task ? url.href : target;
          entry.append(link);
        } else if (target !== '../README.md') entry.append(label);
      }
      entry.append(text.slice(offset));
      return entry;
    });
    body.replaceChildren(...nodes);
  }

  function renderView() {
    for (const view of views) {
      const active = view === activeView;
      byId(`${view}-view`).hidden = !active;
      if (active) byId(`${view}-nav`).setAttribute('aria-current', 'page');
      else byId(`${view}-nav`).removeAttribute('aria-current');
    }
    if (activeView === 'graph') {
      catalogGraph.render();
      void catalogGraph.refreshImpact();
    }
  }

  byId('catalog-version').textContent = catalog.catalog_version;
  byId('source-cutoff').textContent = catalog.source_as_of;
  byId('change-window').textContent = `Recent window · ${catalog.window.from} to ${catalog.window.through}`;
  renderTimeline(catalog, catalog.views.recent_event_ids, byId('recent-changes'), names, sources);
  renderTimeline(catalog, catalog.views.historical_event_ids, byId('historical-changes'), names, sources);
  renderCoverage(catalog, byId('coverage-list'), names, sources);
  byId('search-form').addEventListener('submit', (event) => event.preventDefault());
  query.addEventListener('input', renderGuides);
  filter.addEventListener('change', () => { setAreas(area.value); renderGuides(); });
  area.addEventListener('change', renderGuides);
  window.addEventListener('hashchange', () => {
    const view = location.hash.slice(1);
    if (!view || views.includes(view)) {
      activeView = view || 'guides';
      renderView();
    }
  });
  window.addEventListener('popstate', () => {
    readLocation();
    renderView();
    renderGuides();
  });
  document.addEventListener('keydown', (event) => {
    const typing = event.target instanceof HTMLElement &&
      event.target.matches('input, select, textarea, [contenteditable]');
    if (event.key !== '/' || typing || event.altKey || event.ctrlKey || event.metaKey) return;
    if (activeView !== 'guides') return;
    event.preventDefault();
    query.focus();
  });
  readLocation();
  renderView();
  renderGuides();
}

start().catch((error) => {
  const banner = byId('page-error');
  banner.hidden = false;
  banner.textContent = `The catalog could not load. ${error.message}`;
});
