# Documentary evidence

The archived response and the matched block identify this [official source](https://datatracker.ietf.org/doc/html/draft-ietf-jsonschema-json-schema-04). See the [change record](validate-tuple-by-dialect-changes.md) and [capture metadata](validate-tuple-by-dialect-sources.md).

## Reproduction notes

With Python jsonschema 4.26.0, the 2020-12 validator accepted `[3]` and rejected `[3, 4]` when `prefixItems` requires an integer and `items` is false. Draft 7 rejected `[3]` when interpreting the same object. A separate schema using Draft 7 tuple keywords is needed for a like-for-like validation in that dialect. Bowtie suite results do not prove behavior in an untested validator version.

[Browse this guide](guide.md)
