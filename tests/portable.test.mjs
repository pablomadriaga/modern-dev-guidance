import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { searchCatalog } from '../lib/decisions.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = p => readFileSync(join(root, p), 'utf8');
const catalog = JSON.parse(read('dist/catalog.json'));
const query = (...args) => JSON.parse(execFileSync(process.execPath, [join(root, 'tools/query.mjs'), ...args], {encoding:'utf8'}));

test('the catalog CLI separates JDK releases and direct declarations from Java language tasks', () => {
  assert.equal(query('search','--technology','jdk','--query','javac').matches[0].id,'jdk.target-java-release');
  const report = query('relationships','--technology','jdk');
  assert(report.relationships.every(r => r.from === 'jdk' || r.to === 'jdk'));
  assert(report.sources.some(s => s.id === 'gradle.compatibility'));
  assert.deepEqual(report.evidence, []);
  assert(query('show','jdk.target-java-release').relationships.some(r => r.id === 'jdk.compiler-target'));
});

test('Spanish questions, paraphrases, English questions and explicit symbols share the same lookup', () => {
  for (const [question, id] of [
    ['¿Qué versión mínima de Android necesita WorkManager?', 'android.workmanager-min-sdk'],
    ['Can I use WorkManager on older devices?', 'android.workmanager-min-sdk'],
    ['qué cambió para hacer peticiones HTTP en Java', 'java.http3-http-client'],
    ['recorrer una lista al revés', 'go.reverse-slice'],
    ['iterar desde el final de una colección en Go', 'go.reverse-slice'],
    ['¿Cómo mantener fechas como texto al leer JSON en PowerShell?', 'powershell.preserve-json-timestamps'],
    ['How can I use frozendict on my Python version?', 'python.builtin-frozendict'],
    ['Python immutable dictionary mappingproxy MappingProxyType hashable', 'python.builtin-frozendict'],
    ['New-FileCatalog', 'powershell.sha1-file-catalog-warning'],
  ]) assert.equal(searchCatalog(catalog,{query:question})[0]?.id,id,question);
  const result=query('search','--query','How can I use frozendict on my Python version?');
  assert.equal(result.matches[0].match,'partial');
  assert.ok(result.matches.length<=5);
  assert.ok(existsSync(join(root,result.matches[0].document)));
  const miss=query('search','--query','MappingProxyType','--technology','python');
  assert.deepEqual(miss.matches,[]);
  assert.ok(existsSync(join(root,miss.browse.index)));
  assert.ok(miss.browse.areas.length>0 && miss.browse.areas.every(a=>existsSync(join(root,a.document))));
  assert.deepEqual(searchCatalog(catalog,{query:'WorkManager',technology:'go'}),[]);
  assert.deepEqual(searchCatalog(catalog,{query:'WorkManager',area:'compose'}),[]);
  for (const q of ['horarios del tren', 'how do I deploy a lunar telescope with Java', 'la versión del proyecto', 'unsupported Blender rendering pipeline'])
    assert.deepEqual(searchCatalog(catalog,{query:q}),[],q);
});

test('each guide opens directly and keeps its neighboring documentation', () => {
  for (const g of catalog.guides) {
    const path=g.source_path+'/guide.md';
    assert.match(read(path),/## Explore this guide/);
    for (const link of g.links) assert.ok(existsSync(join(root,link.document.replace(/^references\//,'').split('#')[0])), link.document);
    assert.equal(searchCatalog(catalog,{query:g.id})[0]?.id,g.id);
    assert.equal(read(path).replaceAll('\r\n', '\n').split('\n## Explore this guide\n')[0].trim(), g.body.trim());
  }
  const doc=query('show','android.workmanager-min-sdk','--profile','workmanager-api-23');
  assert.ok(read(doc.document).includes('workmanager-min-sdk-verification.md'));
  assert.ok(doc.evidence.length && doc.sources.length);
  assert.ok(doc.links.some(x=>x.document.endsWith('-verification.md')));
  for (const link of doc.links) assert.ok(existsSync(join(root,link.document.split('#')[0])));
});

function verifyLinks(root, start, docs) {
  const read = path => readFileSync(join(root, path), 'utf8');
  const graph=new Map();

  for (const p of docs) {
    const edges=[];
    for (const [,url] of read(p).matchAll(/\]\(([^)\s]+)\)/gu)) {
      if (/^https?:\/\//i.test(url)) continue;
      const [path,hash]=decodeURIComponent(url).split('#');
      const dest=path ? resolve(root,dirname(p),path) : resolve(root,p);
      const local=relative(root,dest);
      assert.ok(!local.startsWith('..'+sep) && existsSync(dest),p+' -> '+url);
      if (hash) {
        const anchors=[...read(local).matchAll(/^#{1,6}\s+(.+)$/gm)].map(([,h])=>h.toLowerCase().replace(/[^\p{L}\p{N}_ -]/gu,'').replaceAll(' ','-'));
        assert.ok(anchors.includes(hash),p+' -> '+url);
      }
      edges.push(local);
    }
    graph.set(p,edges);
  }
  const seen = new Set([start]);
  for (const p of seen) for (const q of graph.get(p) ?? []) seen.add(q);
  for (const p of docs) assert.ok(seen.has(p), 'Unreachable document ' + p);
}

test('the catalog tree reaches every guide and its documentation', () => {
  const docs = readdirSync(join(root, 'catalog'), { recursive: true })
    .filter(p => p.endsWith('.md')).map(p => join('catalog', p));
  verifyLinks(root, join('catalog', 'TREE.md'), docs);
});

test('the skill ships only its own instructions and the license', () => {
  const src = join(root, 'skill/modern-dev-guidance');
  const built = join(root, 'dist/skill/modern-dev-guidance');
  function inventory(dir) {
    return readdirSync(dir, { recursive: true, withFileTypes: true }).filter(f => !f.isDirectory()).map(f => {
      assert.ok(f.isFile());
      return relative(dir, join(f.parentPath, f.name));
    }).sort();
  }
  const docs = inventory(src);
  assert.deepEqual(inventory(built), [...docs, 'LICENSE'].sort());
  for (const p of docs) {
    assert.ok(p === 'SKILL.md' || (p.startsWith('metodo' + sep) && p.endsWith('.md')));
    assert.equal(readFileSync(join(src,p), 'utf8').replaceAll('\r\n','\n'),
      readFileSync(join(built,p), 'utf8').replaceAll('\r\n','\n'));
  }
  assert.equal(readFileSync(join(built,'LICENSE'),'utf8').replaceAll('\r\n','\n'), read('LICENSE').replaceAll('\r\n','\n'));
  verifyLinks(built, 'SKILL.md', docs);
});
