import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { parseArgs } from 'node:util';

const { values } = parseArgs({ options: { browser: { type: 'string' } } });
const binary = values.browser ?? process.env.CHROME_PATH ?? 'chrome';
const profile = await mkdtemp(join(tmpdir(), 'mdg-dialog-'));
const browser = spawn(binary, [
  '--headless', '--disable-background-networking', '--no-first-run', '--no-default-browser-check',
  '--remote-debugging-address=127.0.0.1', '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank',
], { windowsHide: true, stdio: 'ignore' });
const exited = once(browser, 'exit').catch(() => undefined);
let socket;

async function waitFor(read, label) {
  const deadline = Date.now() + 8000;
  while (Date.now() < deadline) {
    const value = await read();
    if (value) return value;
    await delay(50);
  }
  throw new Error(`Timed out: ${label}`);
}

try {
  const port = await waitFor(async () => {
    const value = await readFile(join(profile, 'DevToolsActivePort'), 'utf8').catch(error => {
      if (error.code !== 'ENOENT') throw error;
      return '';
    });
    return value.split('\n')[0];
  }, 'DevTools port');
  const info = await (await fetch(`http://127.0.0.1:${port}/json/version`)).json();
  assert(Number(info.Browser.split('/')[1].split('.')[0]) >= 154, 'Run with Chrome 154 or newer');
  const tabs = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
  socket = new WebSocket(tabs.find(tab => tab.type === 'page').webSocketDebuggerUrl);
  await once(socket, 'open');
  let next = 0;
  const pending = new Map();
  socket.addEventListener('message', ({ data }) => {
    const response = JSON.parse(data);
    pending.get(response.id)?.(response);
  });
  async function send(method, params = {}) {
    const id = ++next;
    const timer = AbortSignal.timeout(5000);
    try {
      return await new Promise((resolve, reject) => {
        timer.addEventListener('abort', () => reject(new Error(`Timed out: ${method}`)), { once: true });
        pending.set(id, response => response.error ? reject(new Error(response.error.message)) : resolve(response.result));
        socket.send(JSON.stringify({ id, method, params }));
      });
    } finally {
      pending.delete(id);
    }
  }
  const evaluate = async expression =>
    (await send('Runtime.evaluate', { expression, returnByValue: true })).result.value;
  async function click(x, y, button = 'left') {
    for (const type of ['mousePressed', 'mouseReleased']) {
      await send('Input.dispatchMouseEvent', { type, x, y, button, clickCount: 1 });
    }
  }
  const open = () => evaluate('document.querySelector("dialog").open');
  const focus = () => evaluate('document.activeElement.id');
  for (const mode of ['native', 'fallback']) {
    const page = new URL('dialog.html', import.meta.url);
    if (mode === 'fallback') page.searchParams.set('fallback', '1');
    await send('Page.navigate', { url: page.href });
    await waitFor(async () => (await evaluate('document.body?.dataset.mode')) === mode, mode);
    assert.equal(await evaluate('document.querySelector("dialog").getAttribute("closedby")'), mode === 'native' ? 'any' : null);
    async function show() {
      await evaluate('document.getElementById("opener").focus(); document.getElementById("opener").click()');
      assert.equal(await open(), true);
    }
    await show();
    const { x, y } = await evaluate('(() => { const b = document.querySelector("h1").getBoundingClientRect(); return {x:b.left+5,y:b.top+5}; })()');
    await click(x, y);
    assert.equal(await open(), true, 'Inside click keeps the dialog open');
    await click(8, 8, 'right');
    assert.equal(await open(), true, 'Secondary click keeps the dialog open');
    await click(8, 8);
    assert.equal(await open(), false, 'Primary backdrop click dismisses');
    assert.equal(await focus(), 'opener');
    await show();
    await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
    await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
    assert.equal(await open(), false, 'Escape dismisses');
    assert.equal(await focus(), 'opener');
    console.log(`${info.Browser} ${mode}: inside and secondary clicks preserve the modal, backdrop click and Escape dismiss it, focus returns.`);
  }
} finally {
  socket?.close();
  browser.kill();
  await exited;
  await rm(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
}
