import { lstatSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

// Keep existing note URLs stable when the reader-facing label changes.
export const evidenceLabel = 'Documentary evidence';

const slug = /^[a-z0-9]+(?:[.-][a-z0-9]+)*$/;
const directories = (path) => readdirSync(path, { withFileTypes: true }).filter((entry) => entry.isDirectory())
  .map(({ name }) => name).sort();
const hasGuide = (path) => lstatSync(join(path, 'guide.json'), { throwIfNoEntry: false })?.isFile();

export function catalogGuidePaths(root) {
  const catalog = join(root, 'catalog');
  return directories(catalog).flatMap((technology) => directories(join(catalog, technology)).flatMap((name) => {
    const folder = join(catalog, technology, name);
    if (hasGuide(folder)) return [{ technology, area: null, task: name, path: `catalog/${technology}/${name}` }];
    if (!slug.test(name) || !lstatSync(join(folder, 'README.md'), { throwIfNoEntry: false })?.isFile()) {
      throw new Error(`Expected an area README or guide.json in catalog/${technology}/${name}`);
    }
    const areaTitle = readFileSync(join(folder, 'README.md'), 'utf8').match(/^# (.+)/)?.[1]?.trim();
    if (!areaTitle) throw new Error(`Expected an area title in catalog/${technology}/${name}/README.md`);
    return directories(folder).map((task) => ({ technology, area: name, areaTitle, task,
      path: `catalog/${technology}/${name}/${task}` }));
  }));
}

export function locateGuide(root, id) {
  const matches = catalogGuidePaths(root).filter(({ task, path }) => task === id.slice(id.indexOf('.') + 1) &&
    JSON.parse(readFileSync(join(root, path, 'guide.json'), 'utf8')).id === id);
  if (matches.length !== 1) throw new Error(`Expected one existing guide for ${id}.`);
  return matches[0];
}

export function markdownGuideFolder(guide, technology) {
  const task = guide.key.slice(guide.key.indexOf('.') + 1);
  const path = guide.guidePath ?? `catalog/${technology}/${task}`;
  const parts = path.split('/');
  if (![3, 4].includes(parts.length) || !parts.every((part) => slug.test(part)) ||
    parts[0] !== 'catalog' || parts[1] !== technology || parts.at(-1) !== task) {
    throw new Error(`Invalid Markdown path for ${guide.key}`);
  }
  return { folder: path, task };
}
