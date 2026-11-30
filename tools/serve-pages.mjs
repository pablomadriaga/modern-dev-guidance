import { createHash } from 'node:crypto';
import { createReadStream } from 'node:fs';
import { readFile, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const pages = fileURLToPath(new URL('../dist/pages/', import.meta.url));
const localImpact = new URL('../actualizador/output/catalog-impact.jsonld', import.meta.url);
const { values } = parseArgs({ options: { port: { type: 'string', default: '4173' } } });
const port = Number(values.port);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jsonld': 'application/ld+json; charset=utf-8',
  '.ttl': 'text/turtle; charset=utf-8',
  '.rq': 'application/sparql-query; charset=utf-8',
  '.sha256': 'text/plain; charset=utf-8',
};
const host = '127.0.0.1';

async function serveImpact(request, response) {
  const bytes = await readFile(localImpact).catch((error) => {
    if (error.code !== 'ENOENT') throw error;
  });
  if (!bytes) return response.writeHead(404).end();
  const snapshot = JSON.parse(bytes)['@graph'].find((node) => node['@type'] === 'mdg:ImpactSnapshot');
  const graph = await readFile(join(pages, 'catalog-graph.jsonld'));
  if (snapshot?.graphDigest !== createHash('sha256').update(graph).digest('hex')) {
    return response.writeHead(409).end();
  }
  response.writeHead(200, { 'Content-Type': types['.jsonld'], 'Content-Length': bytes.length, 'Cache-Control': 'no-store' });
  return response.end(request.method === 'HEAD' ? undefined : bytes);
}

async function serve(request, response) {
  const path = new URL(request.url, `http://${host}`).pathname;
  const filename = path === '/' ? 'index.html' : path.slice(1);
  if (filename === 'catalog-impact.jsonld') return serveImpact(request, response);
  const type = types[extname(filename)];
  if (!/^[a-z0-9][a-z0-9.-]*$/.test(filename) || !type) {
    response.writeHead(404).end('Not found');
    return;
  }
  const file = join(pages, filename);
  const info = await stat(file).catch(() => null);
  if (!info?.isFile()) {
    response.writeHead(404).end('Not found');
    return;
  }
  response.writeHead(200, { 'Content-Type': type, 'Content-Length': info.size, 'Cache-Control': 'no-store' });
  if (request.method === 'HEAD') {
    response.end();
    return;
  }
  createReadStream(file).on('error', () => response.destroy()).pipe(response);
}

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('Provide a valid TCP port.');
}
if (!(await stat(join(pages, 'index.html')).catch(() => null))?.isFile()) {
  throw new Error('Build the local page with node tools/build-surfaces.mjs first.');
}
const server = createServer((request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }
  serve(request, response).catch(() => response.writeHead(500).end('Unable to serve this file'));
});
server.listen(port, host, () => console.log(`Local Pages: http://${host}:${port}/`));
