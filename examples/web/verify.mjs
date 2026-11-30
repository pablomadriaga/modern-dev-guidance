import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';

const { values } = parseArgs({ options: { browser: { type: 'string' } } });
const browser = values.browser ?? process.env.CHROME_PATH ?? 'chrome';
const fixture = readFileSync(new URL('textarea.html', import.meta.url), 'utf8');
const modernDeclaration = 'field-sizing: content;';
const fixed = fixture.replace(modernDeclaration, '');
assert.notEqual(fixed, fixture, 'The modern declaration must be present for the mutation control');
const outputRoot = mkdtempSync(join(tmpdir(), 'mdg-web-'));

function measure(name, source) {
  const file = join(outputRoot, `${name}.html`);
  writeFileSync(file, source);
  const result = spawnSync(browser, [
    '--headless', '--disable-gpu', '--disable-background-networking', '--no-first-run',
    '--no-default-browser-check', `--user-data-dir=${join(outputRoot, name)}`,
    '--dump-dom', pathToFileURL(file).href,
  ], { encoding: 'utf8', timeout: 35_000, windowsHide: true });
  if (result.error) throw result.error;
  assert.equal(result.status, 0, `${name}: ${result.stderr}`);
  const report = result.stdout.match(/<pre id="result">(.*?)<\/pre>/s);
  assert(report, `${name}: browser returned no fixture report`);
  return JSON.parse(report[1]);
}

function checkSharedBehavior(sample) {
  assert.equal(sample.submitted, true, 'The submitted payload must preserve all lines');
  assert(sample.long.scrollHeight > sample.long.clientHeight, 'Long content must remain scrollable');
  for (const size of [sample.grown, sample.long, sample.cleared]) {
    assert.equal(size.width, sample.initial.width, 'The field width must stay fixed');
  }
}

try {
  const modern = measure('modern', fixture);
  const fallback = measure('fixed', fixed);
  assert.equal(modern.css, 'content', 'The modern control must use native field-sizing');
  assert.equal(fallback.css, 'fixed', 'The control mutation must remove native autosizing');
  checkSharedBehavior(modern);
  checkSharedBehavior(fallback);
  assert.equal(modern.initial.height, 48, 'The empty field must respect its minimum height');
  assert(modern.grown.height > modern.initial.height, 'Four lines must grow the field');
  assert.equal(modern.long.height, 112, 'The field must reach and respect its height cap');
  assert.equal(modern.cleared.height, modern.initial.height, 'Clearing the value must restore the height');
  for (const size of [fallback.grown, fallback.long, fallback.cleared]) {
    assert.equal(size.height, fallback.initial.height, 'The fallback must remain fixed without CSS');
  }
  console.log(JSON.stringify({
    evidence_kind: 'behavior', environment: `${process.platform}/${process.arch}`, modern, fallback,
  }, null, 2));
} finally {
  // Chromium can take a moment to release files after its parent process exits.
  rmSync(outputRoot, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
}
