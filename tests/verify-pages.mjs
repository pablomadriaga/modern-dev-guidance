import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { once } from 'node:events';
import { existsSync } from 'node:fs';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import http from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join, resolve, sep } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const root = fileURLToPath(new URL('../', import.meta.url));
const site = join(root, 'dist', 'pages');
const queryScript = join(root, 'tools', 'query.mjs');
const guide = 'node.blob-stream-as-text';
const workGuide = 'android.workmanager-min-sdk';
const flexGuide = 'android.compose-flexbox';
const prefix = '/modern-dev-guidance/';
const profiles = [
  { id: 'new', states: [['match', 'match']] },
  { id: 'existing', states: [['mismatch', 'match']] },
  { id: 'library', states: [['mismatch', 'match'], ['match', 'match']] },
  { id: 'incomplete', states: [['unknown', 'unknown']] },
];
const states = ({ targets }) => targets.map(({ conditions }) => conditions.map(({ state }) => state));
const mediaTypes = new Map([
  ['.html', 'text/html; charset=utf-8'],
  ['.css', 'text/css; charset=utf-8'],
  ['.mjs', 'text/javascript; charset=utf-8'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.json', 'application/json; charset=utf-8'],
  ['.jsonld', 'application/ld+json; charset=utf-8'],
]);

const { values } = parseArgs({ options: { browser: { type: 'string' }, impact: { type: 'string' } } });
const installedChrome = process.env.ProgramFiles &&
  join(process.env.ProgramFiles, 'Google', 'Chrome', 'Application', 'chrome.exe');
const browser = values.browser ?? process.env.CHROME_PATH ??
  (installedChrome && existsSync(installedChrome) ? installedChrome : 'chromium');

function servePages() {
  return http.createServer(async (request, response) => {
    try {
      const pathname = new URL(request.url, 'http://127.0.0.1').pathname;
      if (!pathname.startsWith(prefix)) {
        response.writeHead(404).end();
        return;
      }
      const relativePath = decodeURIComponent(pathname.slice(prefix.length)) || 'index.html';
      const file = resolve(site, relativePath);
      if (!file.startsWith(site + sep)) {
        response.writeHead(404).end();
        return;
      }
      const data = await readFile(relativePath === 'catalog-impact.jsonld' && values.impact ? values.impact : file);
      const contentType = mediaTypes.get(extname(file)) ?? 'application/octet-stream';
      response.writeHead(200, { 'Content-Type': contentType }).end(data);
    } catch {
      response.writeHead(404).end();
    }
  });
}

async function waitFor(check, message, timeout = 10_000) {
  const deadline = Date.now() + timeout;
  do {
    const result = await check();
    if (result) return result;
    await delay(50);
  } while (Date.now() < deadline);
  throw new Error(message);
}

async function withPage(debugPort, address, task) {
  const endpoint = `http://127.0.0.1:${debugPort}/json`;
  const response = await fetch(`${endpoint}/new?${encodeURIComponent(address)}`, {
    method: 'PUT',
    signal: AbortSignal.timeout(5_000),
  });
  assert(response.ok, `Could not create Chromium target (${response.status})`);
  const target = await response.json();
  const socket = new WebSocket(target.webSocketDebuggerUrl);
  const pending = new Map();
  let nextId = 0;

  socket.addEventListener('message', ({ data }) => {
    const message = JSON.parse(data);
    const request = pending.get(message.id);
    if (!request) return;
    pending.delete(message.id);
    clearTimeout(request.timeout);
    if (message.error) request.reject(new Error(message.error.message));
    else request.resolve(message.result);
  });

  function call(method, params) {
    const id = ++nextId;
    return new Promise((resolve, reject) => {
      const timeout = setTimeout(() => {
        pending.delete(id);
        reject(new Error(`Chromium timed out during ${method}`));
      }, 5_000);
      pending.set(id, { resolve, reject, timeout });
      socket.send(JSON.stringify({ id, method, params }));
    });
  }

  try {
    await once(socket, 'open', { signal: AbortSignal.timeout(5_000) });
    return await task(async (expression) => {
      const result = await call('Runtime.evaluate', { expression, returnByValue: true });
      if (result.exceptionDetails) {
        throw new Error(result.exceptionDetails.exception?.description ?? result.exceptionDetails.text);
      }
      return result.result.value;
    }, call);
  } finally {
    socket.close();
    await fetch(`${endpoint}/close/${target.id}`, {
      signal: AbortSignal.timeout(3_000),
    }).catch(() => {});
  }
}

async function closeChromium(debugPort) {
  const response = await fetch(`http://127.0.0.1:${debugPort}/json/version`, {
    signal: AbortSignal.timeout(3_000),
  });
  const { webSocketDebuggerUrl } = await response.json();
  const socket = new WebSocket(webSocketDebuggerUrl);
  try {
    await once(socket, 'open', { signal: AbortSignal.timeout(3_000) });
    socket.send(JSON.stringify({ id: 1, method: 'Browser.close' }));
  } finally {
    socket.close();
  }
}

function catalogDecision(input, guideId = guide, flag = '--profile') {
  const result = spawnSync(process.execPath, [queryScript, 'show', guideId, flag, input], {
    cwd: tmpdir(),
    encoding: 'utf8',
    timeout: 10_000,
    windowsHide: true,
  });
  assert.ifError(result.error);
  assert.equal(result.status, 0, result.stderr);
  return JSON.parse(result.stdout);
}

function inspectNode(evaluate, id) {
  return evaluate(`(() => {
    const node = [...document.querySelectorAll('#evidence-graph button[data-node]')]
      .find((item) => item.dataset.node === ${JSON.stringify(id)});
    node.click();
    const inspector = document.querySelector('#graph-inspector');
    const links = [...inspector.querySelectorAll('a')].map((link) => link.href);
    return { text: inspector.innerText, href: links[0], links, pressed: node.getAttribute('aria-pressed') };
  })()`);
}

const readView = `(() => {
  const failure = document.querySelector('#page-error:not([hidden])');
  if (failure?.textContent.trim()) throw new Error(failure.textContent.trim());
  const data = document.querySelector('script#decision-data');
  const status = document.querySelector('#evidence-graph [data-node=decision]');
  const evidence = document.querySelector('#decision-evidence');
  const visible = (element) => element?.getClientRects().length && element.innerText.trim();
  if (!data?.textContent.trim() || !visible(status) || !visible(evidence)) return null;
  return {
    decision: JSON.parse(data.textContent, (key, value) =>
      key === 'document' && typeof value === 'string' && value.startsWith('references/') ? value.slice(11) : value),
    status: status.innerText,
    evidence: evidence.innerText,
    body: document.body.innerText,
  };
})()`;

assert(existsSync(join(site, 'index.html')), 'Build the Pages package before running browser parity.');
assert(existsSync(queryScript), 'Missing catalog query tool.');
const temp = await mkdtemp(join(tmpdir(), 'mdg-pages-chromium-'));
const server = servePages();
let child;
let debugPort;
let launchError;
let diagnostics = '';
try {
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  child = spawn(browser, [
    '--headless', '--disable-gpu', '--disable-background-networking', '--no-first-run',
    '--no-default-browser-check', '--remote-debugging-port=0', `--user-data-dir=${temp}`, 'about:blank',
  ], { windowsHide: true, stdio: ['ignore', 'ignore', 'pipe'] });
  child.on('error', (error) => { launchError = error; });
  child.stderr.setEncoding('utf8').on('data', (chunk) => {
    diagnostics = (diagnostics + chunk).slice(-3000);
  });
  debugPort = await waitFor(async () => {
    if (launchError) throw launchError;
    if (child.exitCode !== null) throw new Error(`Chromium exited during launch: ${diagnostics}`);
    try {
      const port = Number((await readFile(join(temp, 'DevToolsActivePort'), 'utf8')).split(/\r?\n/)[0]);
      return Number.isInteger(port) && port > 0 ? port : null;
    } catch (error) {
      if (!['ENOENT', 'EBUSY'].includes(error.code)) throw error;
      return null;
    }
  }, 'Chromium did not open its local DevTools port.', 20_000);
  const browserVersion = await fetch(`http://127.0.0.1:${debugPort}/json/version`, {
    signal: AbortSignal.timeout(5_000),
  }).then((response) => response.json());
  console.log(browserVersion.Browser);

  const base = new URL(`${prefix}index.html`, `http://127.0.0.1:${server.address().port}`);
  for (const profile of profiles) {
    const address = new URL(base);
    address.search = new URLSearchParams({
      q: 'leer Blob por partes', technology: 'node', guide, profile: profile.id,
    });
    const web = await withPage(debugPort, address.href, (evaluate) =>
      waitFor(() => evaluate(readView), `No visible decision for ${profile.id}`));
    const fromCatalog = catalogDecision(profile.id);
    assert.deepEqual(web.decision, fromCatalog, `Pages and the catalog CLI diverged for ${profile.id}`);
    assert.deepEqual(states(web.decision), profile.states, profile.id);
    assert(web.decision.targets.every((target) => !Object.hasOwn(target, 'selected')));
    for (const condition of web.decision.targets.flatMap(({ conditions }) => conditions)) {
      assert(web.body.includes(condition.label), condition.id);
    }
    console.log(profile.id + ': documented conditions agree in Pages and the catalog CLI');
  }

  await withPage(debugPort, base.href, async (evaluate) => {
    await waitFor(() => evaluate(readView), 'The unfiltered page did not load.');
    await evaluate(`(() => {
      const input = document.querySelector('#query');
      input.value = 'leer Blob por partes';
      input.dispatchEvent(new Event('input', { bubbles: true }));
      const technology = document.querySelector('#technology');
      technology.value = 'node';
      technology.dispatchEvent(new Event('change', { bubbles: true }));
    })()`);
    await waitFor(() => evaluate(`(() => {
      const results = [...document.querySelectorAll('#guide-list a[data-guide]')];
      return results.length === 1 && results[0].dataset.guide === ${JSON.stringify(guide)};
    })()`), 'Spanish task search and technology filtering did not isolate the Node.js guide.');
    await evaluate(`document.querySelector('#profile-options button[data-profile=existing]').click()`);
    const changed = await waitFor(async () => {
      const view = await evaluate(readView);
      return view?.decision.targets[0].conditions[0].state === 'mismatch' ? view : null;
    }, 'Selecting the existing project profile did not show the runtime condition.');
    assert.deepEqual(changed.decision, catalogDecision('existing'));
    const shareable = await evaluate('Object.fromEntries(new URLSearchParams(location.search))');
    assert.equal(shareable.q, 'leer Blob por partes');
    assert.equal(shareable.technology, 'node');
    assert.equal(shareable.profile, 'existing');
    console.log('Spanish task search, technology filter and profile interaction agree with the shareable URL.');

    await evaluate(`(() => {
      document.querySelector('#target-details').open = true;
      const input = document.querySelector('[data-dimension="node.runtime"]');
      input.value = '>=24.19.0 <25.0.0';
      input.dispatchEvent(new Event('change', { bubbles: true }));
    })()`);
    const range = await waitFor(async () => {
      const view = await evaluate(readView);
      return view?.decision.targets[0].conditions[0].state === 'match' ? view : null;
    }, 'Entering a supported version range did not enable the native path.');
    assert.deepEqual(states(range.decision), [['match', 'match']]);

    await evaluate(`(() => {
      document.querySelector('#profile-options button[data-profile=new]').click();
      const input = document.querySelector('[data-dimension="node.decoder-mode"]');
      input.value = 'custom-encoding';
      input.dispatchEvent(new Event('change', { bubbles: true }));
    })()`);
    const custom = await waitFor(async () => {
      const view = await evaluate(readView);
      return view?.decision.targets[0].conditions[0].state === 'mismatch' ? view : null;
    }, 'A nondefault decoder did not keep the explicit path.');
    assert(custom.decision.targets[0].conditions[0].decisive_checks.some(({ dimension, state }) =>
      dimension === 'node.decoder-mode' && state === 'mismatch'));
    console.log('Version range editing and the decisive decoder explanation passed.');
  });

  const workAddress = new URL(base);
  const question = '¿Qué versión mínima de Android necesita WorkManager?';
  const discovery = new URL(base);
  discovery.searchParams.set('q', question);
  await withPage(debugPort, discovery.href, async evaluate => {
    const first = await waitFor(() => evaluate('document.querySelector("#guide-list a")?.dataset.guide'), 'No suggestion');
    assert.equal(first, 'android.workmanager-min-sdk');
    assert.match(await evaluate('document.querySelector("#result-count").textContent'), /partial matches/);
    const cli = spawnSync(process.execPath, [queryScript, 'search', '--query', question], { encoding: 'utf8' });
    assert.equal(cli.status, 0, cli.stderr);
    assert.equal(JSON.parse(cli.stdout).matches[0].id, first);
  });
  const areaAddress = new URL(base);
  areaAddress.search = new URLSearchParams({ technology: 'web', area: 'css' });
  await withPage(debugPort, areaAddress.href, async (evaluate) => {
    await waitFor(() => evaluate(readView), 'The filtered guide did not load.');
    const visible = await evaluate(`(() => {
      const panel = document.querySelector('#area-reference');
      panel.open = true;
      return { visible: !panel.hidden, text: panel.innerText, links: [...panel.querySelectorAll('a')].map((a) => a.href),
        ids: [...document.querySelectorAll('#guide-list a')].map((a) => a.dataset.guide) };
    })()`);
    const query = spawnSync(process.execPath, [queryScript, 'search', '--technology', 'web', '--area', 'css'], { encoding: 'utf8' });
    assert.equal(query.status, 0, query.stderr);
    const output = JSON.parse(query.stdout);
    assert(visible.visible && visible.text.includes(output.area_references[0].title));
    assert.deepEqual(visible.ids, output.matches.map(({ id }) => id));
    assert(visible.links.some((link) => new URL(link).searchParams.get('guide') === 'web.autosize-textarea'));
    assert(visible.links.some((link) => link.includes('/size-aware-styling.md')));
    console.log('Area filter, reference and guide links agree with the catalog CLI.');
  });
  workAddress.searchParams.set('guide', workGuide);
  await withPage(debugPort, workAddress.href, async (evaluate, call) => {
    const initial = await waitFor(() => evaluate(readView), 'WorkManager did not load.');
    assert(await evaluate('Boolean(document.querySelector("#evidence-graph"))'), 'WorkManager has no explorable graph');
    assert.deepEqual(initial.decision, catalogDecision('workmanager-api-23', workGuide));
    assert(await evaluate('document.querySelector("#target-details").open'));
    const source = await inspectNode(evaluate, 'sources');
    assert.deepEqual(new Set(source.links), new Set([
      'https://developer.android.com/jetpack/androidx/releases/work#2.11.0',
      'https://developer.android.com/jetpack/androidx/releases/work#2.12.0',
    ]));
    assert.equal(source.pressed, 'true');
    const change = await inspectNode(evaluate, 'events');
    assert.match(change.text, /2026-09-23.*API level from 23 to 24/s);
    assert.match(change.text, /2025-10-22.*API level from 21 to 23/s);
    const observed = await inspectNode(evaluate, 'android.workmanager-min-sdk.merge');
    assert.match(observed.text, /Observed/);
    assert(observed.text.includes(initial.decision.evidence.find(({ status }) => status === 'passed').result));
    assert.match(observed.text, /examples\/android\/workmanager-min-sdk\/verify\.ps1/);
    const pending = await inspectNode(evaluate, 'android.workmanager-min-sdk.device');
    assert.match(pending.text, /Pending/);
    assert(pending.text.includes(initial.decision.evidence.find(({ status }) => status === 'pending').result));
    const contextPath = join(temp, 'workmanager-context.json');
    for (const [version, min, expected] of [
      ['2.11.2', '23', ['mismatch', 'match']],
      ['2.12.0', '24', ['match', 'mismatch']],
      ['2.12.0', '', ['unknown', 'mismatch']],
      ['2.12.0-rc01', '24', ['mismatch', 'mismatch']],
    ]) {
      await evaluate(`(() => {
        for (const [dimension, value] of ${JSON.stringify([['jetpack.version', version], ['android.min-sdk', min]])}) {
          const input = document.querySelector('[data-dimension="' + dimension + '"]');
          input.value = value;
          input.dispatchEvent(new Event('input', { bubbles: true }));
        }
      })()`);
      const view = await evaluate(readView);
      const profile = { kind: 'existing', targets: [{
        id: initial.decision.targets[0].id,
        label: initial.decision.targets[0].label,
        facts: {
          'jetpack.artifact': { value: 'androidx.work:work-runtime', source: 'WorkManager dependency' },
          'jetpack.version': { value: version, source: 'Entered in Pages' },
          ...(min && { 'android.min-sdk': { value: min, source: 'Entered in Pages' } }),
        },
      }] };
      await writeFile(contextPath, JSON.stringify(profile));
      assert.deepEqual(states(view.decision), [expected]);
      assert.deepEqual(view.decision, catalogDecision(contextPath, workGuide, '--context'));
      const decision = await inspectNode(evaluate, 'decision');
      assert.match(decision.text, /Compatibility/);
      for (const condition of view.decision.targets[0].conditions) assert(decision.text.includes(condition.label));
    }
    await call('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
    const fits = await evaluate(`(() => {
      const graph = document.querySelector('#evidence-graph');
      return graph.scrollWidth <= graph.clientWidth + 1 && document.documentElement.scrollWidth <= innerWidth;
    })()`);
    assert(fits, 'WorkManager graph overflows the mobile viewport');
    console.log('WorkManager graph, source and evidence inspection, live version editing, mobile layout and catalog CLI parity passed.');
  });

  const flexAddress = new URL(base);
  flexAddress.searchParams.set('guide', flexGuide);
  const shippedCatalog = JSON.parse(await readFile(join(site, 'catalog.json'), 'utf8'));
  const shippedProfiles = JSON.parse(await readFile(join(site, 'profiles.json'), 'utf8'));
  const flexProfile = shippedProfiles.find(({ guide_id }) => guide_id === flexGuide);
  await withPage(debugPort, flexAddress.href, async (evaluate) => {
    const initial = await waitFor(() => evaluate(readView), 'FlexBox did not load.');
    assert(await evaluate('Boolean(document.querySelector("#evidence-graph"))'), 'FlexBox has no explorable graph');
    assert.deepEqual(initial.decision, catalogDecision(flexProfile.id, flexGuide));
    assert.deepEqual(states(initial.decision), [['mismatch', 'match']]);
    const change = await inspectNode(evaluate, 'events');
    const sourceIds = new Set(initial.decision.events.flatMap(({ source_ids }) => source_ids));
    assert.deepEqual(new Set(change.links),
      new Set(initial.decision.sources.filter(({ id }) => sourceIds.has(id)).map(({ url }) => url)));
    await evaluate(`(() => {
      const field = document.querySelector('[data-dimension="android.compile-sdk"]');
      field.value = '37.1';
      field.dispatchEvent(new Event('input', { bubbles: true }));
    })()`);
    assert.equal(await evaluate('document.querySelector("#evidence-graph button[aria-pressed=true]").dataset.node'),
      'events');
    const context = structuredClone(flexProfile);
    context.targets[0].facts['android.compile-sdk'] = { value: '37.1', source: 'Entered in Pages' };
    const path = join(temp, 'flexbox-context.json');
    await writeFile(path, JSON.stringify(context));
    const updated = await evaluate(readView);
    assert.deepEqual(states(updated.decision), [['match', 'mismatch']]);
    assert.match(updated.decision.targets[0].conditions[0].label, /maxItemsInEachLine/);
    assert.deepEqual(updated.decision, catalogDecision(path, flexGuide, '--context'));
    for (const record of updated.decision.evidence) {
      assert((await inspectNode(evaluate, record.id)).text.includes(record.result));
    }
    console.log('FlexBox displays the stable API condition at compileSdk 37.1 and returns the same graph evidence as the catalog CLI.');
  });

  const orientationGuide = 'android.adapt-large-screen-orientation';
  const orientationAddress = new URL(base);
  orientationAddress.searchParams.set('guide', orientationGuide);
  await withPage(debugPort, orientationAddress.href, async (evaluate) => {
    const initial = await waitFor(() => evaluate(readView), 'The orientation guide did not load.');
    const profile = shippedProfiles.find(({ guide_id }) => guide_id === orientationGuide);
    assert.deepEqual(initial.decision, catalogDecision(profile.id, orientationGuide));
    assert.deepEqual(states(initial.decision), [['mismatch', 'match']]);
    const context = structuredClone(profile);
    const contextPath = join(temp, 'orientation-context.json');
    for (const [dimension, value, expected] of [
      ['android.target-sdk', '37', ['match', 'mismatch']],
      ['android.display-smallest-width-dp', '320', ['mismatch', 'match']],
      ['android.display-smallest-width-dp', '600', ['mismatch', 'mismatch']],
    ]) {
      await evaluate(`(() => {
        const field = document.querySelector('[data-dimension="${dimension}"]');
        field.value = ${JSON.stringify(value)};
        field.dispatchEvent(new Event('input', { bubbles: true }));
      })()`);
      context.targets[0].facts[dimension] = { value, source: 'Entered in Pages' };
      await writeFile(contextPath, JSON.stringify(context));
      const updated = (await evaluate(readView)).decision;
      assert.deepEqual(states(updated), [expected]);
      assert.deepEqual(updated, catalogDecision(contextPath, orientationGuide, '--context'));
    }
    console.log('Android orientation parity passed on target 36/37 and at 320, 600 and 800 dp.');
  });

  await withPage(debugPort, base.href, async (evaluate) => {
    await waitFor(() => evaluate(readView), 'The guide list did not load.');
    const contextPath = join(temp, 'guide-context.json');
    for (const entry of shippedCatalog.guides) {
      await evaluate(`[...document.querySelectorAll('#guide-list a')].find((link) =>
        link.dataset.guide === ${JSON.stringify(entry.id)}).click()`);
      const view = await evaluate(readView);
      assert.equal(view.decision.guide_id, entry.id);
      const graph = await evaluate(`(() => {
        const graph = document.querySelector('#evidence-graph');
        return graph && {
          chain: [...graph.querySelectorAll('.graph-chain [data-node]')].map((node) => node.dataset.node),
          proof: [...graph.querySelectorAll('.graph-proof-list [data-node]')].map((node) => node.dataset.node),
          editor: document.querySelector('#target-details').open &&
            document.querySelectorAll('#target-options [data-dimension]').length > 0,
        };
      })()`);
      assert(graph, `No graph for ${entry.id}`);
      if (entry.alternatives.length > 0) assert(graph.editor, `No target editor for ${entry.id}`);
      assert.equal(graph.chain.length, 4, entry.id);
      const selected = view.decision;
      assert.deepEqual(graph.proof.sort(), selected.evidence.map(({ id }) => id).sort(), entry.id);
      assert.deepEqual(new Set((await inspectNode(evaluate, graph.chain[0])).links),
        new Set(selected.sources.map(({ url }) => url).filter((url) => url.startsWith('https://'))), entry.id);
      const changes = await inspectNode(evaluate, graph.chain[1]);
      for (const event of selected.events) assert(changes.text.includes(event.summary), event.id);
      const eventSourceIds = new Set(selected.events.flatMap(({ source_ids }) => source_ids));
      assert.deepEqual(new Set(changes.links), new Set(selected.sources
        .filter(({ id, url }) => eventSourceIds.has(id) && url.startsWith('https://')).map(({ url }) => url)), entry.id);
      const decision = await inspectNode(evaluate, 'decision');
      for (const target of selected.targets) assert(decision.text.includes(target.label), entry.id);
      if (!entry.alternatives.length) continue;
      const edited = await evaluate(`(() => {
        const input = document.querySelector('#target-options input[placeholder]') ??
          document.querySelector('#target-options [data-dimension]');
        if (!input) return null;
        const value = input.tagName === 'SELECT' ? true : '1.2.3';
        input.value = String(value);
        input.dispatchEvent(new Event('input', { bubbles: true }));
        return { dimension: input.dataset.dimension, value };
      })()`);
      assert(edited, `Missing editable target condition for ${entry.id}`);
      const profile = structuredClone(shippedProfiles.find(({ guide_id }) => guide_id === entry.id) ?? {
        kind: 'incomplete', targets: [{ id: 'current', label: 'Current target', facts: {} }],
      });
      profile.targets[0].facts[edited.dimension] = { value: edited.value, source: 'Entered in Pages' };
      await writeFile(contextPath, JSON.stringify(profile));
      assert.deepEqual((await evaluate(readView)).decision, catalogDecision(contextPath, entry.id, '--context'), entry.id);
    }
    console.log(`Verified graph, sources, changes, evidence and edited-version catalog CLI parity across all ${shippedCatalog.guides.length} guides.`);
  });

  const graphAddress = new URL(base);
  graphAddress.hash = 'graph';
  const jdkGraph = new URL(graphAddress);
  jdkGraph.searchParams.set('graph-tech', 'jdk');
  jdkGraph.searchParams.set('graph-relation', 'relationship');
  jdkGraph.searchParams.set('graph-resource', 'gradle.toolchain-21');
  jdkGraph.searchParams.set('graph-visibility', 'all');
  await withPage(debugPort, jdkGraph.href, async (evaluate, call) => {
    const details = await waitFor(() => evaluate('document.querySelector("#graph-neighbors")?.innerText'),
      'Technology relationships did not load.');
    assert.match(details, /Official declaration/);
    assert.match(details, /8\.4/);
    assert.equal(await evaluate('document.querySelector("#graph-neighbors a").hostname'), 'docs.gradle.org');
    assert(await evaluate('!!document.querySelector("#graph-neighbors [data-graph-guide=\\"jdk.target-java-release\\"]")'));
    await call('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
    assert(await evaluate('document.documentElement.scrollWidth <= innerWidth'), 'JDK relationship overflows at 390px');
  });
  await withPage(debugPort, graphAddress.href, async (evaluate, call) => {
    await waitFor(() => evaluate('document.querySelector("#graph-view:not([hidden]) #graph-results")?.innerText'),
      'The catalog graph did not load.');
    await evaluate(`(() => {
      for (const [id, value] of [['graph-technology', 'go'], ['graph-relation', 'fixture']]) {
        const field = document.getElementById(id);
        field.value = value;
        field.dispatchEvent(new Event('change', { bubbles: true }));
      }
    })()`);
    const view = await evaluate(`(() => {
      return { resources: [...document.querySelectorAll('#graph-results [data-resource]')].map((node) => node.dataset.resource),
        guides: [...document.querySelectorAll('#graph-neighbors [data-graph-guide]')].map((node) => node.dataset.graphGuide),
        evidence: document.querySelector('#graph-neighbors').textContent };
    })()`);
    assert.deepEqual(view.resources, ['examples/go/http-modernization/http_test.go']);
    assert.deepEqual(view.guides.sort(), ['go.http-origin-protection', 'go.http1-short-response-reuse']);
    assert.match(view.evidence, /TestOriginPolicy/);
    assert.match(view.evidence, /TestShortHTTP1BodyReuse/);
    await call('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
    assert(await evaluate('document.documentElement.scrollWidth <= innerWidth'), 'Catalog graph overflows at 390px');
    await evaluate('document.querySelector("[data-graph-guide=\\"go.http1-short-response-reuse\\"]").click()');
    const first = await waitFor(() => evaluate(readView), 'The graph could not open a connected guide.');
    assert.equal(first.decision.guide_id, 'go.http1-short-response-reuse');
    await evaluate('document.querySelector("#related-guides [data-graph-guide=\\"go.http-origin-protection\\"]").click()');
    const second = await waitFor(() => evaluate(readView), 'The related-guide link did not open the peer.');
    assert.equal(second.decision.guide_id, 'go.http-origin-protection');
    await evaluate('document.querySelector("#graph-nav").click()');
    await waitFor(() => evaluate('document.querySelector("#graph-view:not([hidden]) #graph-results")?.innerText'),
      'The graph could not reopen after visiting a guide.');
    assert.equal(await evaluate('document.querySelector("#graph-relation").value'), 'fixture');
    await evaluate(`(() => {
      const field = document.getElementById('graph-relation');
      field.value = 'change';
      field.dispatchEvent(new Event('change', { bubbles: true }));
    })()`);
    assert.match(await evaluate('document.querySelector("#graph-results").innerText'), /No shared resources/);
    await evaluate('document.querySelector("#graph-shared").click()');
    assert(await evaluate('document.querySelectorAll("#graph-results [data-resource]").length > 0'));
    console.log('Catalog graph filters, shared test records, guide-to-guide navigation and mobile layout passed.');
  });
  graphAddress.searchParams.set('graph-tech', 'android-jetpack');
  const candidateKey = shippedCatalog.evidence.find(({ id }) =>
    id === 'android.compose-flexbox.line-item-cap').review.candidate_key;
  if (values.impact) {
    const impact = JSON.parse(await readFile(values.impact, 'utf8'));
    assert(!impact['@graph'].some(({ key }) => key === candidateKey));
  }
  await withPage(debugPort, graphAddress.href, async (evaluate, call) => {
    const review = await waitFor(() => evaluate(`(() => {
      const item = document.querySelector('[data-review="android.compose-flexbox.line-item-cap"]');
      if (!item) return null;
      return { text: item.innerText, source: item.querySelector('a[href^="https://"]').href,
        command: item.querySelector('code').textContent, guide: item.querySelector('[data-graph-guide]').dataset.graphGuide };
    })()`), 'The verified Android recommendation was not displayed.');
    assert.equal(review.guide, flexGuide);
    assert(review.source.endsWith('#stable-flexbox-and-grid'));
    assert.match(review.text, /maxItemsInEachLine.*Official publication.*Recorded behavior.*340dp.*200dp.*Documented change.*1\.13\.0/s);
    assert.match(review.command, /lineCapWrapsCountersEvenWhenTheyFit/);
    await call('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
    assert(await evaluate('document.documentElement.scrollWidth <= innerWidth'), 'Verified path overflows at 390px');
    assert(!await evaluate(`[...document.querySelectorAll('#graph-updates [data-candidate]')].some(
      (item) => item.dataset.candidate === ${JSON.stringify(candidateKey)})`));
    const selectTechnology = (id) => evaluate(`(() => {
      const field = document.getElementById('graph-technology');
      field.value = ${JSON.stringify(id)};
      field.dispatchEvent(new Event('change', { bubbles: true }));
      return document.getElementById('graph-reviews').hidden;
    })()`);
    // SQLite now has reviews. Compare the entire filtered set with the snapshot.
    const sqliteGuides = new Set(shippedCatalog.guides.filter(g => g.technology === 'sqlite').map(g => g.id));
    const expectedReviews = shippedCatalog.evidence.filter(e => e.review && sqliteGuides.has(e.guide_id)).map(e => e.id);
    assert.equal(await selectTechnology('sqlite'), expectedReviews.length === 0);
    const visibleReviews = await evaluate('[...document.querySelectorAll("#graph-reviews [data-review]")].map(n => n.dataset.review)');
    assert.deepEqual(visibleReviews.sort(), expectedReviews.sort());
    assert(!await selectTechnology('go'));
    assert(await evaluate('Boolean(document.querySelector(\'[data-review="go.waitgroup-go.behavior"]\'))'));
    assert(!await evaluate('Boolean(document.querySelector(\'[data-review="android.compose-flexbox.line-item-cap"]\'))'));
    assert(!await selectTechnology('android-jetpack'));
    await evaluate('document.querySelector(\'[data-review="android.compose-flexbox.line-item-cap"] [data-graph-guide]\').click()');
    const view = await waitFor(() => evaluate(readView), 'The review link could not open the FlexBox guide.');
    assert.deepEqual(view.decision, catalogDecision(flexProfile.id, flexGuide));
    console.log('Verified Android review shows the official source, observed behavior, reproduction and guide.');
  });
} finally {
  if (child?.pid && child.exitCode === null && child.signalCode === null) {
    const exited = once(child, 'exit', { signal: AbortSignal.timeout(5_000) }).catch(() => {});
    if (debugPort) await closeChromium(debugPort).catch(() => {});
    else child.kill();
    await exited;
    if (child.exitCode === null && child.signalCode === null) {
      const killed = once(child, 'exit', { signal: AbortSignal.timeout(5_000) }).catch(() => {});
      child.kill();
      await killed;
    }
  }
  if (server.listening) await new Promise((resolve) => server.close(resolve));
  await rm(temp, { recursive: true, force: true, maxRetries: 8, retryDelay: 100 });
}
