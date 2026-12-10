import { copyFileSync, lstatSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

// The updater also builds in temporary directories without Git. Only the listed
// public examples belong in a release. Android build output can be private.
export function packageLibrary(root, skill, catalog) {
  const dest = join(skill, 'references');
  const repo = 'https://github.com/pablomadriaga/modern-dev-guidance/tree/v' + catalog.catalog_version;
  const read = file => readFileSync(join(root, file), 'utf8');
  writeFileSync(join(skill, 'SKILL.md'), read('skill/modern-dev-guidance/SKILL.md')
    .replace('(../../catalog/README.md)', '(references/catalog/README.md)'));
  function copy(file) {
    let current=root;
    for (const part of file.split('/')) {
      if (!part || part === '.' || part === '..' || /[\\:]/.test(part)) throw Error('Invalid resource '+file);
      current=join(current,part);
      if (lstatSync(current).isSymbolicLink()) throw Error('Unexpected link '+file);
    }
    const out=join(dest,file);
    mkdirSync(dirname(out), {recursive:true});
    copyFileSync(current,out);
  }
  function notes(dir) {
    for (const item of readdirSync(join(root,dir),{withFileTypes:true})) {
      const path=dir+'/'+item.name;
      if (item.isDirectory()) notes(path);
      else if (/\.(md|json|ttl|rq)$/.test(path)) copy(path);
    }
  }
  notes('catalog');
  for (const path of read('tools/example-files.txt').trim().split(/\r?\n/)) {
    if (!path.startsWith('examples/')) throw Error('Expected examples path');
    copy(path);
  }
  copy('docs/review-existing-code.md');
  // The design is maintained in the source repository. Keep the original
  // validation report and resolve its editorial link against the release.
  writeFileSync(join(dest,'VALIDACION.md'),read('VALIDACION.md').replace('](DISENO.md)',']('+repo+'/DISENO.md)'));
  writeFileSync(join(dest,'README.md'),[
    '# Modern Dev Guidance',
    '',
    '[Browse by technology and task](catalog/README.md) · [Search instructions](../SKILL.md) · [Recorded checks](VALIDACION.md)',
    '',
    'For example commands that refer to examples/ or catalog/, use this references directory as the working directory. Run build tools in a separate copy if they create files.',
    '',
    'The guides link to releases, sources, evidence, history and related tasks. The original validation report describes an earlier design. Use its observations within their recorded environments. Project decisions belong to the caller.',
    '',
    '## Build the catalog',
    '',
    'This package contains the documentation and public example files for '+catalog.catalog_version+' at the '+catalog.as_of+' cutoff. Individual examples may require their original toolchains. The [source repository]('+repo+') contains the build tools and [third-party credits]('+repo+'/THIRD_PARTY_NOTICES.md).',
    '',
  ].join('\n'));
}
