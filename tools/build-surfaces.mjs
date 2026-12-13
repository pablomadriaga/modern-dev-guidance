import { execFileSync } from 'node:child_process';
import { copyFileSync, cpSync, lstatSync, mkdirSync, mkdtempSync, readFileSync, renameSync, rmdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { packageLibrary } from './portable-library.mjs';
import { stageNavigation } from './catalog-navigation.mjs';
import { buildKnowledgeGraph } from '../lib/knowledge-graph.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = join(root, 'dist');
const skillName = 'modern-dev-guidance';
const { values } = parseArgs({ options: { 'as-of': { type: 'string' } } });
const indexFiles = ['catalog.json', 'catalog.sha256'];

function ensureDirectory(directory) {
  mkdirSync(directory, { recursive: true });
  if (!lstatSync(directory).isDirectory()) throw new Error(`Expected a local directory: ${directory}`);
}

function stagePackages(stage) {
  const index = join(stage, 'index');
  execFileSync(process.execPath, [join(root, 'tools', 'build-catalog.mjs'), '--out', index,
    ...(values['as-of'] === undefined ? [] : ['--as-of', values['as-of']])], { stdio: 'inherit' });
  const pages = join(stage, 'pages');
  const skill = join(stage, skillName);
  mkdirSync(pages);
  for (const file of ['index.html', 'styles.css', 'app.mjs', 'graph-view.mjs']) {
    copyFileSync(join(root, 'site', file), join(pages, file));
  }
  copyFileSync(join(root, 'lib', 'knowledge-graph.mjs'), join(pages, 'knowledge-graph.mjs'));
  for (const file of ['ontology.ttl', 'shared-resources.rq']) {
    copyFileSync(join(root, 'catalog', file), join(pages, file));
  }
  const catalog = JSON.parse(readFileSync(join(index, 'catalog.json'), 'utf8'));
  const navigation = stageNavigation(root, stage, catalog);
  writeFileSync(join(pages, 'catalog-graph.jsonld'), `${JSON.stringify(buildKnowledgeGraph(catalog), null, 2)}\n`);
  cpSync(join(root, 'skill', skillName), skill, { recursive: true });
  packageLibrary(root, skill, catalog);
  writeFileSync(join(skill, 'references/catalog/TREE.md'), navigation.tree);
  copyFileSync(join(root, 'LICENSE'), join(skill, 'LICENSE'));
  for (const target of [pages, skill]) {
    for (const file of indexFiles) copyFileSync(join(index, file), join(target, file));
    copyFileSync(join(root, 'profiles', 'examples.json'), join(target, 'profiles.json'));
    for (const file of ['decisions.mjs', 'versions.mjs']) {
      copyFileSync(join(root, 'lib', file), join(target, file));
    }
  }
  return [
    ...navigation.moves,
    [pages, join(dist, 'pages'), 'directory'],
    [skill, join(dist, 'skill', skillName), 'directory'],
    ...indexFiles.map((file) => [join(index, file), join(dist, file), 'file']),
  ];
}

function publishPackages(publication, stage) {
  const moves = publication.map(([from, to, type], index) => {
    const previous = lstatSync(to, { throwIfNoEntry: false });
    if (previous && !(type === 'directory' ? previous.isDirectory() : previous.isFile())) {
      throw new Error(`Expected output ${type}: ${to}`);
    }
    return { from, to, backup: join(stage, `previous-${index}`), previous, saved: false, installed: false };
  });
  try {
    for (const move of moves) {
      if (move.previous) {
        renameSync(move.to, move.backup);
        move.saved = true;
      }
      renameSync(move.from, move.to);
      move.installed = true;
    }
  } catch (error) {
    try {
      for (const move of moves.reverse()) {
        if (move.installed) renameSync(move.to, move.from);
        if (move.saved) renameSync(move.backup, move.to);
      }
    } catch (restoreError) {
      const failure = new Error(`${error.message}. Could not restore output: ${restoreError.message}. Backups: ${stage}`);
      failure.keepStage = true;
      throw failure;
    }
    throw error;
  }
}

try {
  ensureDirectory(dist);
  const lock = join(dist, '.build-lock');
  mkdirSync(lock);
  try {
    if (lstatSync(join(root, '.mdg-catalog-update.lock'), { throwIfNoEntry: false })) {
      throw new Error('An approved catalog revision is being applied.');
    }
    ensureDirectory(join(dist, 'skill'));
    const stage = mkdtempSync(join(dist, '.surfaces-'));
    let keepStage = false;
    try {
      publishPackages(stagePackages(stage), stage);
    } catch (error) {
      keepStage = error.keepStage;
      throw error;
    } finally {
      if (!keepStage) rmSync(stage, { recursive: true, force: true, maxRetries: 3 });
    }
  } finally {
    rmdirSync(lock);
  }
  console.log('Built dist/pages and dist/skill/modern-dev-guidance.');
} catch (error) {
  if (!error.status) console.error(`Cannot build local surfaces: ${error.message}`);
  process.exitCode = 1;
}
