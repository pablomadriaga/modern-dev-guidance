import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';

const project = resolve(process.argv[2] ?? '.');
const require = createRequire(resolve(project, 'package.json'));
const fastify = require('fastify');

const queryProperties = { city: { type: 'string', minLength: 1 } };
const responseSchema = {
  type: 'object',
  properties: { city: { type: 'string' } },
  required: ['city'],
};

async function verifyRoute(app, querystring) {
  try {
    app.get('/forecast', { schema: { querystring, response: { 200: responseSchema } } },
      request => ({ city: request.query.city ?? 'cordoba', internal: true }));
    await app.ready();

    for (const [url, city] of [['/forecast?city=rosario', 'rosario'], ['/forecast', 'cordoba']]) {
      const response = await app.inject({ method: 'GET', url });
      assert.equal(response.statusCode, 200, url);
      assert.deepEqual(response.json(), { city }, url);
    }

    const invalid = await app.inject({ method: 'GET', url: '/forecast?city=' });
    assert.equal(invalid.statusCode, 400);
    assert.equal(invalid.json().code, 'FST_ERR_VALIDATION');
  } finally {
    await app.close();
  }
}

const app = fastify();
const { version } = app;
const major = Number(version.split('.')[0]);
if (major !== 4 && major !== 5) {
  await app.close();
  throw new Error(`Expected Fastify 4 or 5, got ${version}`);
}

const fullSchema = { type: 'object', properties: queryProperties };
if (major === 4) {
  await verifyRoute(app, queryProperties);
  await verifyRoute(fastify(), fullSchema);
} else {
  await verifyRoute(app, fullSchema);
}
console.log(`PASS Fastify ${version} on Node.js ${process.versions.node}`);
