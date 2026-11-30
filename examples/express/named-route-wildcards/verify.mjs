import assert from 'node:assert/strict';
import { once } from 'node:events';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';

const project = resolve(process.argv[2] ?? '.');
const require = createRequire(resolve(project, 'package.json'));
const express = require('express');
const { version } = require('express/package.json');
const major = Number(version.split('.')[0]);
assert([4, 5].includes(major), `Expected Express 4 or 5, got ${version}`);

async function verifyRoutes(wildcard, rootStatus) {
  const app = express();
  app.get('/forecast', (_request, response) => response.json({ route: 'forecast' }));
  app.get(wildcard, (_request, response) => response.json({ route: 'fallback' }));
  app.use((_request, response) => response.status(404).json({ route: 'missing' }));

  const server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  try {
    const origin = `http://127.0.0.1:${server.address().port}`;
    for (const [path, expectedStatus, expectedRoute] of [
      ['/forecast', 200, 'forecast'],
      ['/miss/nested', 200, 'fallback'],
      ['/', rootStatus, rootStatus === 200 ? 'fallback' : 'missing'],
    ]) {
      const response = await fetch(origin + path, { signal: AbortSignal.timeout(5_000) });
      assert.equal(response.status, expectedStatus, `${wildcard} ${path}`);
      assert.deepEqual(await response.json(), { route: expectedRoute }, `${wildcard} ${path}`);
    }
  } finally {
    await new Promise((done, fail) => {
      server.close(error => error ? fail(error) : done());
      server.closeIdleConnections?.();
    });
  }
}

if (major === 4) {
  await verifyRoutes('/*', 200);
} else {
  assert.throws(() => express().get('/*', () => {}), TypeError);
  await verifyRoutes('/{*splat}', 200);
  await verifyRoutes('/*splat', 404);
}
console.log(`PASS Express ${version} on Node.js ${process.versions.node}`);
