import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const start = '<!-- catalog-navigation:start -->';
const end = '<!-- catalog-navigation:end -->';
const label = text => text.replace(/[\r\n]+/g, ' ').replace(/([\\[\]<>])/g, '\\$1');
const link = (name, path) => '[' + label(name) + '](' + path + ')';

// Generate from the same validated index used by Pages, the graph and the skill.
export function navigation(catalog) {
  const groups = Map.groupBy(catalog.guides, g => g.technology);
  const topics = catalog.technologies.map(t => ({ ...t, guides: groups.get(t.id) ?? [] }));
  const counts = [topics.length, catalog.areas.length, catalog.guides.length];
  const tree = ['# Catalog tree', '', '[Catalog home](README.md) · [Review coverage](coverage.json)', ''];
  for (const t of topics) {
    const kind = t.kind === 'methodology' ? ' · Methodology' : '';
    tree.push('## ' + link(t.name, t.id + '/README.md') + kind, '');
    if (!t.guides.length) tree.push('Research pending. No guide is available yet.');
    for (const [area, guides] of Map.groupBy(t.guides, g => g.area)) {
      if (area) tree.push('- ' + link(guides[0].area_title, t.id + '/' + area + '/README.md'));
      for (const g of guides) tree.push((area ? '  ' : '') + '- ' + link(g.task, g.source_path.slice(8) + '/guide.md'));
    }
    tree.push('');
  }
  function overview(es) {
    const prefix = es ? '../../catalog/' : 'catalog/';
    const [n,a,g] = counts;
    return [start, es ? '## Temas del catálogo' : '## Catalog topics', '',
      link(es ? 'Árbol completo' : 'Full tree', prefix + 'TREE.md') + ' · ' +
        (es ? n + ' temas · ' + a + ' áreas · ' + g + ' guías' : n + ' topics · ' + a + ' areas · ' + g + ' guides'),
      '', topics.map(t => link(t.name, prefix + t.id + '/README.md') +
        (t.guides.length ? '' : es ? ' (sin guías)' : ' (no guides yet)')).join(' · '), '', end].join('\n');
  }
  return { tree: tree.join('\n'), en: overview(false), es: overview(true) };
}

export function stageNavigation(root, stage, catalog) {
  const sections = navigation(catalog);
  const moves = [];
  for (const [path, key] of [['catalog/TREE.md', 'tree'], ['README.md','en'], ['docs/es/README.md','es']]) {
    const target = join(root, path);
    const text = existsSync(target) ? readFileSync(target, 'utf8') : undefined;
    let next = sections[key];
    if (key !== 'tree') {
      // Minimal copies used for catalog validation need not include the repository docs.
      if (text === undefined) continue;
      if (text.split(start).length !== 2 || text.split(end).length !== 2 || text.indexOf(end) < text.indexOf(start)) {
        throw Error('Missing or ambiguous catalog navigation markers in ' + path);
      }
      next = text.slice(0, text.indexOf(start)) + next + text.slice(text.indexOf(end) + end.length);
    }
    if (text === next) continue;
    const file = join(stage, key + '.md');
    writeFileSync(file, next);
    moves.push([file, target, 'file']);
  }
  return { moves, tree: sections.tree };
}
