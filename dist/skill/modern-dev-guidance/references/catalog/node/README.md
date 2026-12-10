# Node.js

## Browse by area

- [Calendar dates and time](dates/README.md). Calendar dates and Temporal.
- [HTTP transport and request lifecycle](http/README.md). Request signals and disconnects.
- [Embedded SQLite](sqlite/README.md). Database and statement lifetimes.
- [Streams and data encoding](streams/README.md). UTF-8 decoding and stream consumption.
- [Module-relative paths](#resolve-a-path-beside-an-es-module). Location metadata for ES modules.

- [Buffers and encodings](buffers/README.md)

## Runtime versions

The running Node.js version is exposed as `process.versions.node`. Built-in API availability and behavior can differ by patch. The official release schedule records Current, Active LTS, Maintenance LTS and end-of-life by branch. [Node.js release schedule](https://nodejs.org/en/about/previous-releases)

## Resolve a path beside an ES module

`import.meta.dirname` gives the directory path of a local `file:` module. It is stable from **22.16.0** in Node 22 and **24.0.0** in Node 24. For example, `join(import.meta.dirname, 'worker.py')` yields a native path beside the module. `fileURLToPath(new URL('./worker.py', import.meta.url))` converts a file URL to a native path. A consumer that accepts a URL, such as `fs.readFile`, can also receive `new URL('./fixture.json', import.meta.url)`. [Node 22 ESM history](https://nodejs.org/download/release/v22.16.0/docs/api/esm.html#importmetadirname) · [Node 24 ESM history](https://nodejs.org/download/release/v24.19.0/docs/api/esm.html#importmetadirname) · [File URL conversion](https://nodejs.org/download/release/v24.19.0/docs/api/url.html#urlfileurltopathurl-options)

The local climate pilot exercised module-relative paths and HTTP contracts for the Node–Python and Node–PowerShell adapters on Node 24.19.0.

[Catalog home](../README.md)
