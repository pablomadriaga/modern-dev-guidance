import assert from 'node:assert/strict';
import { createServer, request } from 'node:http';
import { once } from 'node:events';
import { setImmediate, setTimeout } from 'node:timers/promises';
import test from 'node:test';

const [major, minor] = process.versions.node.split('.').map(Number);
const useNative = (major === 24 && minor >= 20) || (major === 26 && minor >= 7);

function disconnectSignal(response) {
  const controller = new AbortController();
  const onClose = () => {
    if (!response.writableFinished) controller.abort();
  };
  response.once('close', onClose);
  response.once('finish', () => response.off('close', onClose));
  return controller.signal;
}

async function start(t, handle) {
  const server = createServer(handle);
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(async () => {
    const closed = once(server, 'close');
    server.close();
    server.closeAllConnections();
    await closed;
  });
  return server.address().port;
}

test('a complete body preserves downstream work and its JSON result', async (t) => {
  let rawAborted;
  const port = await start(t, async (incoming, response) => {
    const signal = useNative ? incoming.signal : disconnectSignal(response);
    const raw = incoming.signal;
    let body = '';
    for await (const chunk of incoming) body += chunk;
    await setImmediate();
    rawAborted = raw?.aborted;
    try {
      const value = await setTimeout(1, JSON.parse(body), { signal });
      response.setHeader('content-type', 'application/json');
      response.end(JSON.stringify(value));
    } catch {
      response.writeHead(500).end();
    }
  });
  const response = await fetch(`http://127.0.0.1:${port}/`, {
    method: 'POST',
    body: '{"city":"cordoba"}',
    signal: AbortSignal.timeout(5_000),
  });
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { city: 'cordoba' });
  if (useNative) assert.equal(rawAborted, false);
  else if (major === 24 && minor >= 16) assert.equal(rawAborted, true);
});

test('client disconnect cancels a downstream operation after the request body ends', { timeout: 8_000 }, async (t) => {
  const started = Promise.withResolvers();
  const completed = Promise.withResolvers();
  const port = await start(t, async (incoming, response) => {
    const signal = useNative ? incoming.signal : disconnectSignal(response);
    for await (const _ of incoming) {
      // Drain the complete body before waiting on the simulated downstream call.
    }
    started.resolve(signal.aborted);
    try {
      await setTimeout(5_000, null, { signal });
      completed.resolve('unexpected completion');
      response.end();
    } catch (error) {
      completed.resolve(error.name);
    }
  });
  const client = request({ host: '127.0.0.1', port, method: 'POST' });
  client.on('error', (error) => {
    if (error.code !== 'ECONNRESET') started.reject(error);
  });
  t.after(() => client.destroy());
  client.end('{"city":"cordoba"}');
  assert.equal(await started.promise, false);
  client.destroy();
  assert.equal(await completed.promise, 'AbortError');
});
