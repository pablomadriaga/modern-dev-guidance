# Documentary evidence

The archived response and the matched block identify this [official source](https://github.com/jg-rp/python-jsonpath-rfc9535/releases/tag/v2.1.0). See the [change record](rfc9535-python-runtimes-changes.md) and [capture metadata](rfc9535-python-runtimes-sources.md).

## Reproduction notes

With the same package version on CPython and PyPy 3.12, evaluate `$.items[*].name` on an array with two named items and assert the same ordered result. Run the package's RFC conformance tests if regex or filter semantics are material to the application. No PyPy runtime comparison was recorded for this guide.

[Browse this guide](guide.md)
