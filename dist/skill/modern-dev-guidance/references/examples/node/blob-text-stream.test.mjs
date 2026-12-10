import assert from 'node:assert/strict';
import { Blob } from 'node:buffer';
import { test } from 'node:test';
import { decodeUtf8, readBlobText } from './blob-text-stream.mjs';

console.log(`${process.version} ${process.platform}/${process.arch}`);

const parts = [
  Buffer.concat([Buffer.alloc(65535, 97), Buffer.from([0xf0])]),
  Buffer.from([0x9f, 0x98]),
  Buffer.from([0x80, 0xe2, 0x28, 0xa1]),
];
const expected = 'a'.repeat(65535) + '\u{1f600}\ufffd(\ufffd';
const hasNative = typeof Blob.prototype.textStream === 'function';

async function collect(stream) {
  assert.ok(stream instanceof ReadableStream, 'the consumer receives a stream');
  const chunks = [];
  for await (const chunk of stream) {
    assert.equal(typeof chunk, 'string');
    chunks.push(chunk);
  }
  return chunks;
}

async function checkSplitBytes(blob, t) {
  const rawChunks = [];
  for await (const chunk of blob.stream()) rawChunks.push(chunk);
  t.diagnostic(`Blob byte chunks: ${rawChunks.map((chunk) => chunk.length).join(', ')}`);
  assert.ok(rawChunks.length > 1, 'this fixture must have more than one input chunk');
  assert.equal(rawChunks[0].at(-1), 0xf0, 'the first input chunk ends inside the UTF-8 character');
}

test('the compatible decoder preserves a character split across byte chunks', async () => {
  const bytes = new ReadableStream({
    start(controller) {
      for (const part of parts) controller.enqueue(part);
      controller.close();
    },
  });
  const chunks = await collect(decodeUtf8(bytes));
  assert.ok(chunks.length > 1, 'the controlled source is decoded incrementally');
  assert.equal(chunks.join(''), expected);
});

test('a Blob missing the method still returns the same text by streaming', async (t) => {
  const blob = new Blob(parts);
  if (hasNative) Object.defineProperty(blob, 'textStream', { value: undefined });
  await checkSplitBytes(blob, t);
  const chunks = await collect(readBlobText(blob));
  assert.ok(chunks.length > 1, 'the compatible path must produce more than one output chunk');
  assert.equal(chunks.join(''), expected);
});

test('native decoding receives a real Blob and returns the same text', { skip: !hasNative }, async (t) => {
  class TrackingBlob extends Blob {
    calls = 0;

    textStream() {
      this.calls += 1;
      return super.textStream();
    }
  }
  const blob = new TrackingBlob(parts);
  await checkSplitBytes(blob, t);
  const chunks = await collect(readBlobText(blob));
  assert.equal(blob.calls, 1);
  assert.ok(chunks.length > 1, 'the native path must produce more than one output chunk');
  assert.equal(chunks.join(''), expected);
  t.diagnostic(`Native text chunks: ${chunks.length}`);
});
