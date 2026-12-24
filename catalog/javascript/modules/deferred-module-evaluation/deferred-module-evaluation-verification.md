# Documentary evidence

The archived response and the matched block identify this [official source](https://github.com/mdn/browser-compat-data/releases/tag/v8.1.1). See the [change record](deferred-module-evaluation-changes.md) and [capture metadata](deferred-module-evaluation-sources.md).

## Reproduction notes

Use a module with one observable synchronous side effect and a separate entry point that imports it with `import defer`. Compare state before and after the first namespace property read. Repeat the parse in each supported engine and any bundler in the deployment. No browser execution was recorded for this guide.

[Browse this guide](guide.md)
