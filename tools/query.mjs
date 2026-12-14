import { readFile } from 'node:fs/promises';
import { parseArgs } from 'node:util';

const help = [
  'Usage',
  '  node tools/query.mjs relationships --technology <id>',
  '  node tools/query.mjs search [--query <task>] [--technology <id>] [--area <id>]',
  '  node tools/query.mjs show <guide-id> [--profile <id> | --context <path>]',
].join('\n');

const commands = {
  relationships: { technology: { type: 'string' } },
  search: { query: { type: 'string' }, technology: { type: 'string' }, area: { type: 'string' } },
  show: { profile: { type: 'string' }, context: { type: 'string' } },
};

async function readJson(file) {
  const text = await readFile(file, 'utf8');
  return JSON.parse(text.replace(/^\uFEFF/, ''));
}

async function loadProfile({ profile, context }) {
  if (profile !== undefined && context !== undefined) {
    throw new Error('Choose one of --profile and --context.');
  }
  if (context !== undefined) return readJson(context);
  if (profile !== undefined) {
    const profiles = await readJson(new URL('../profiles/examples.json', import.meta.url));
    const match = profiles.find(({ id }) => id === profile);
    if (!match) throw new Error(`Unknown example profile '${profile}'. Available profiles are ${profiles.map(({ id }) => id).join(', ')}.`);
    return match;
  }
  return {
    kind: 'incomplete',
    targets: [{ id: 'unspecified', label: 'Unspecified target', facts: {} }],
  };
}

async function main([command, ...args]) {
  if (command === undefined || command === '--help' || command === '-h') {
    console.log(help);
    return;
  }
  if (!Object.hasOwn(commands, command)) {
    throw new Error(`Unknown command '${command}'.\n${help}`);
  }
  const { values, positionals } = parseArgs({
    args,
    options: { ...commands[command], help: { type: 'boolean', short: 'h' } },
    allowPositionals: command === 'show',
  });
  if (values.help) {
    console.log(help);
    return;
  }
  if (command === 'show' && positionals.length !== 1) {
    throw new Error('Supply one guide ID to show.');
  }
  if (command === 'search' && ![values.query, values.technology, values.area].some((value) => value?.trim())) {
    throw new Error('Supply --query, --technology, or --area.');
  }

  const catalog = await readJson(new URL('../dist/catalog.json', import.meta.url));
  // Catalog document paths are relative to the former offline bundle.
  for (const guide of catalog.guides) {
    for (const entry of [guide, ...guide.links]) entry.document = entry.document.replace(/^references\//, '');
  }
  if (command === 'relationships') {
    if (!catalog.technologies.some(t => t.id === values.technology)) throw new Error('Supply a known --technology.');
    const rows = (catalog.relationships ?? []).filter(r => [r.from, r.to].includes(values.technology));
    console.log(JSON.stringify({ as_of: catalog.as_of, technology: values.technology, relationships: rows,
      sources: catalog.sources.filter(s => rows.some(r => r.claims.some(c => c.source_id === s.id))),
      evidence: catalog.evidence.filter(e => rows.some(r => r.evidence_ids?.includes(e.id))) }, null, 2));
    return;
  }
  const { describeGuide, searchCatalog } = await import(new URL('../lib/decisions.mjs', import.meta.url));

  if (command === 'show') {
    const reference = describeGuide(catalog, positionals[0], await loadProfile(values));
    console.log(JSON.stringify(reference, null, 2));
    return;
  }

  const matches = searchCatalog(catalog, values).map(({ id, task, technology, area, area_title, source_path, status, document, match, matched_terms }) => ({
    id, task, technology, area, area_title, source_path, status, document, match, matched_terms,
  }));
  const technology = catalog.technologies.find(t => t.id === values.technology);
  const browse = matches.length ? undefined : {
    note: 'An empty search does not establish absence. Browse by task or retry without the guessed name and filters.',
    index: technology ? 'catalog/' + technology.id + '/README.md' : 'catalog/README.md',
    areas: technology ? catalog.areas.filter(a => a.technology === technology.id)
      .slice(0, 8).map(a => ({ title: a.title, document: a.path })) : undefined,
  };
  console.log(JSON.stringify({
    catalog_version: catalog.catalog_version,
    as_of: catalog.as_of,
    area_references: values.area ? catalog.areas?.filter(({ technology, id }) => id === values.area &&
      (!values.technology || technology === values.technology)) : undefined,
    matches,
    browse,
  }, null, 2));
}

try {
  await main(process.argv.slice(2));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
