export function decodeUtf8(bytes) {
  return bytes.pipeThrough(new TextDecoderStream());
}

export function readBlobText(blob) {
  if (typeof blob.textStream === 'function') {
    return blob.textStream();
  }
  return decodeUtf8(blob.stream());
}
