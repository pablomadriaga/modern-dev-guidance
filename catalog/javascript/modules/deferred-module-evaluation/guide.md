# Deferred module evaluation with JavaScript import defer

`import defer * as ns from "./feature.js"` links the module before it is used. Synchronous evaluation starts when a property of the namespace is read. Dependencies with top-level `await` can run eagerly. Dynamic `import()` defers loading as well. MDN marks `import defer` experimental and of limited availability. The release dated below updates compatibility data and does not establish a minimum browser version. [MDN declaration reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/import/defer)

[Official source](https://github.com/mdn/browser-compat-data/releases/tag/v8.1.1)

## Official updates

- 2026-12-17 · [MDN Browser Compatibility Data 8.1.14](https://github.com/mdn/browser-compat-data/releases/tag/v8.1.14) · Stable — Removes compatibility data for api.Request.destination.speculationrules.

## Explore this guide

[Changes](deferred-module-evaluation-changes.md) · [Official sources](deferred-module-evaluation-sources.md) · [Documentary evidence](deferred-module-evaluation-verification.md) · [History](deferred-module-evaluation-history.md)

[Browse this area](../README.md)
