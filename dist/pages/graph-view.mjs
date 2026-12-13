import { indexKnowledgeGraph } from './knowledge-graph.mjs';

const labels = {
  source: { name: 'Source', plural: 'sources', edge: 'Cited by' },
  change: { name: 'Recorded change', plural: 'changes', edge: 'Recorded by' },
  fixture: { name: 'Test file', plural: 'test files', edge: 'Referenced by' },
  relationship: { name: 'Technology relationship', plural: 'technology relationships', edge: 'Guides to review' },
};

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}

export function installGraphView(knowledge, technologies, onOpenGuide, loadImpact) {
  const index = indexKnowledgeGraph(knowledge);
  const technology = document.getElementById('graph-technology');
  const relation = document.getElementById('graph-relation');
  const shared = document.getElementById('graph-shared');
  const results = document.getElementById('graph-results');
  const neighbors = document.getElementById('graph-neighbors');
  const related = document.getElementById('related-guides');
  const updates = document.getElementById('graph-updates');
  const reviews = document.getElementById('graph-reviews');
  const baseNodes = new Map(knowledge['@graph'].map((node) => [node['@id'], node]));
  const reviewedCandidates = knowledge['@graph'].filter(({ hasReview }) => hasReview?.length);
  let reviewNodes = [];
  let nodes = new Map();
  let latestImpactRequest = 0;
  for (const [id, name] of technologies) {
    const option = element('option', name);
    option.value = id;
    technology.append(option);
  }

  function guideLink(guide) {
    const link = element('a', guide.label);
    const url = new URL(location.href);
    url.hash = 'guides';
    for (const key of ['q', 'technology', 'area', 'profile']) url.searchParams.delete(key);
    url.searchParams.set('guide', guide.key);
    link.href = url.href;
    link.dataset.graphGuide = guide.key;
    link.addEventListener('click', (event) => {
      if (event.button || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      onOpenGuide(guide.key, url);
    });
    return link;
  }

  function showNeighbors(row) {
    neighbors.replaceChildren();
    if (!row) return;
    const { resource, guides } = row;
    const hub = element('div', undefined, 'graph-hub');
    hub.append(element('small', labels[row.relation].name), element('h3', resource.label));
    if (resource.description) hub.append(element('p', resource.description));
    if (row.relation === 'relationship') {
      const status = { declared: 'Official declaration', observed: 'Local observation', conflict: 'Conflicting sources', unknown: 'Unknown' };
      hub.append(element('p', status[resource.status] + ' · ' + resource.checkedOn));
      for (const { source, locator, declaredValue } of row.declarations) {
        const link = element('a', source.owner + ' · ' + locator + ' ↗');
        link.href = source.url;
        const statement = element('p');
        statement.append(element('strong', declaredValue + ' · '), link);
        hub.append(statement);
      }
      for (const record of row.evidence) hub.append(element('p', record.description), element('code', record.command));
      hub.append(element('p', 'Each statement covers its stated scope. Verify the combination in your own project.'));
    }
    const metadata = [resource.owner, resource.date].filter(Boolean).join(' · ');
    if (metadata) hub.append(element('p', metadata));
    if (resource.url?.startsWith('https://')) {
      const link = element('a', 'Open source ↗');
      link.href = resource.url;
      hub.append(link);
    }

    const list = element('ul', undefined, 'graph-neighbor-list');
    for (const guide of guides) {
      const item = element('li');
      item.append(element('small', index.technology(guide).label), guideLink(guide));
      if (row.relation === 'fixture') {
        const records = element('details');
        records.append(element('summary', 'Verification records'));
        for (const record of index.fixtureEvidence(guide, resource)) {
          records.append(element('p', record.status === 'passed' ? 'Observed' : 'Pending'),
            element('p', record.description));
          if (record.command) records.append(element('code', record.command));
        }
        item.append(records);
      }
      list.append(item);
    }
    const connected = element('div', undefined, 'graph-connected');
    connected.append(element('h3', labels[row.relation].edge), list);
    neighbors.append(hub, connected);
  }

  function showUpdates() {
    const list = document.getElementById('graph-update-list');
    const items = [];
    for (const candidate of reviewNodes.filter((node) =>
      node['@type'] === 'mdg:Candidate' && !baseNodes.has(node['@id']))) {
      const assessments = candidate.hasAssessment.map((id) => nodes.get(id)).filter((assessment) => {
        const guide = nodes.get(assessment?.assessedGuide);
        return guide && (!technology.value || index.technology(guide).key === technology.value);
      });
      if (technology.value && !assessments.length) continue;
      const item = element('li');
      item.dataset.candidate = candidate.key;
      item.append(element('strong', candidate.label), element('p', 'Review pending', 'graph-update-status'));
      const dates = [
        candidate.version && `Version ${candidate.version}`,
        candidate.date && `Published ${candidate.date}`,
        candidate.foundOn && `Detected ${candidate.foundOn}`,
      ].filter(Boolean).join(' · ');
      if (dates) item.append(element('p', dates));
      if (candidate.url?.startsWith('https://')) {
        const source = element('a', 'Official release note ↗');
        source.href = candidate.url;
        item.append(source);
      }
      if (assessments.length) {
        const links = element('ul', undefined, 'graph-impact-guides');
        for (const assessment of assessments) {
          const row = element('li');
          row.append(guideLink(nodes.get(assessment.assessedGuide)));
          for (const reason of assessment.reason) row.append(element('p', reason));
          links.append(row);
        }
        item.append(links);
      } else {
        item.append(element('p', 'No guide has a matching subject or dependency.'));
      }
      items.push(item);
    }
    list.replaceChildren(...items);
    updates.hidden = !items.length;
  }

  function showReviews() {
    const items = [];
    for (const candidate of reviewedCandidates) {
      for (const id of candidate.hasReview) {
        const review = baseNodes.get(id);
        const guide = baseNodes.get(review.reviewedGuide);
        if (technology.value && index.technology(guide).key !== technology.value) continue;
        const evidence = baseNodes.get(review.verifiedBy);
        const change = baseNodes.get(review.adoptedChange);
        const item = element('li');
        item.dataset.review = review.key;
        const path = element('ol', undefined, 'graph-review-path');
        const source = element('a', 'Official release note ↗');
        source.href = candidate.url;
        const detected = element('li');
        detected.append(element('h4', 'Official publication'));
        if (candidate.description) detected.append(element('p', candidate.description));
        detected.append(element('p', `Published ${candidate.date} · Detected ${candidate.foundOn}`), source);
        const checked = element('li');
        const fromSource = evidence.label === 'source';
        checked.append(element('h4', fromSource ? 'Source captured' : 'Recorded behavior'), element('p', evidence.description),
          element('p', `${fromSource ? 'Recorded' : 'Observed'} ${evidence.date}`));
        if (evidence.command) {
          const reproduction = element('details');
          reproduction.append(element('summary', 'Reproduce this observation'), element('code', evidence.command));
          checked.append(reproduction);
        }
        const adopted = element('li');
        adopted.append(element('h4', `Documented change · ${change.version}`), element('p', change.description),
          guideLink(guide));
        path.append(detected, checked, adopted);
        item.append(element('strong', candidate.label), path);
        items.push(item);
      }
    }
    document.getElementById('graph-review-list').replaceChildren(...items);
    reviews.hidden = !items.length;
  }

  async function refreshImpact() {
    if (!loadImpact) return;
    const request = ++latestImpactRequest;
    const impact = await loadImpact().catch((error) => {
      console.warn('Unable to load the local impact graph.', error);
      return null;
    });
    if (request !== latestImpactRequest) return;
    reviewNodes = impact?.['@graph'] ?? [];
    nodes = new Map([...knowledge['@graph'], ...reviewNodes].map((node) => [node['@id'], node]));
    showUpdates();
  }

  function render() {
    const params = new URLSearchParams(location.search);
    technology.value = technologies.has(params.get('graph-tech')) ? params.get('graph-tech') : '';
    const requestedRelation = params.get('graph-relation');
    relation.value = Object.hasOwn(labels, requestedRelation) ? requestedRelation : 'source';
    shared.checked = params.get('graph-visibility') !== 'all';
    const rows = index.resources(relation.value, technology.value, shared.checked);
    const selected = rows.find(({ resource }) => resource.key === params.get('graph-resource')) ?? rows[0];
    document.getElementById('graph-resource-column').textContent = labels[relation.value].name;
    document.getElementById('graph-result-summary').textContent =
      `${rows.length} ${shared.checked ? 'shared ' : ''}${rows.length === 1
        ? labels[relation.value].name.toLowerCase() : labels[relation.value].plural}`;

    const tableRows = rows.map((row) => {
      const tr = element('tr');
      const name = element('td');
      const button = element('button', row.resource.label, 'graph-resource');
      button.type = 'button';
      button.dataset.resource = row.resource.key;
      button.setAttribute('aria-controls', neighbors.id);
      button.setAttribute('aria-pressed', String(row === selected));
      button.addEventListener('click', () => {
        update({ 'graph-resource': row.resource.key });
        results.querySelector('button[aria-pressed="true"]')?.focus({ preventScroll: true });
      });
      name.append(button);
      tr.append(name, element('td', String(row.guides.length)));
      return tr;
    });
    if (!tableRows.length) {
      const tr = element('tr');
      const message = element('td', shared.checked ? 'No shared resources match these filters.' : 'No resources match these filters.');
      message.colSpan = 2;
      tr.append(message);
      tableRows.push(tr);
    }
    results.replaceChildren(...tableRows);
    showNeighbors(selected);
    showUpdates();
    showReviews();
  }

  function update(values) {
    const url = new URL(location.href);
    for (const [name, value] of Object.entries(values)) {
      if (value) url.searchParams.set(name, value);
      else url.searchParams.delete(name);
    }
    history.replaceState(null, '', url);
    render();
  }

  technology.addEventListener('change', () => update({ 'graph-tech': technology.value, 'graph-resource': '' }));
  relation.addEventListener('change', () => update({ 'graph-relation': relation.value, 'graph-resource': '',
    ...(relation.value === 'relationship' ? { 'graph-visibility': 'all' } : {}) }));
  shared.addEventListener('change', () => update({ 'graph-visibility': shared.checked ? '' : 'all', 'graph-resource': '' }));
  document.getElementById('graph-filters').addEventListener('submit', (event) => event.preventDefault());

  return {
    render,
    refreshImpact,
    relatedGuides(guideId) {
      const peers = index.relatedGuides(guideId);
      related.hidden = !peers.length;
      if (!peers.length) {
        related.replaceChildren();
        return;
      }
      const heading = element('h3', 'Related guides');
      heading.id = 'related-guides-heading';
      const list = element('ul', undefined, 'data-list');
      for (const { guide, via } of peers) {
        const item = element('li');
        item.append(guideLink(guide), element('p', via.map(({ relation, resource }) =>
          `${labels[relation].name} · ${resource.label}`).join(' / ')));
        list.append(item);
      }
      related.replaceChildren(heading, list);
    },
  };
}
