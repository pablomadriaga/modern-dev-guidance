# Full route JSON Schemas in Fastify 5

Fastify 5 removed `jsonShortHand`. The default compiler expects full JSON Schemas in `schema.querystring`, `schema.params`, `schema.body` and response schemas. For example, an object schema declares `type: 'object'` and a `properties` map. Custom compilers supplied through `setValidatorCompiler` or `setSerializerCompiler` may use a different contract. Request validation and response serialization can use different compilers. [Fastify 5 migration reference](https://fastify.dev/docs/latest/Guides/Migration-Guide-V5/) · [Validation and serialization](https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/)

Fastify **5.0.0** was released on September 17, 2024 and requires **Node.js 20 or later**. The published LTS period for Fastify 4 ended June 30, 2025. [Release announcement](https://openjsf.org/blog/fastifys-growth-and-success) · [Fastify support schedule](https://fastify.dev/docs/latest/Reference/LTS/)

The catalog fixture uses `inject` with Fastify 4 or 5 to exercise a valid query, a default field value, a rejected empty string and the fields serialized in a response. [Fixture](../../../../examples/fastify/full-route-schemas/verify.mjs)

## Official updates

- 2026-12-23 · [Fastify 6.0.0-rc.0](https://github.com/fastify/fastify/releases/tag/v6.0.0-rc.0) · Release candidate — Moves serializerOpts to schemaController.serializerOptions.
- 2026-12-18 · [Fastify 5.12.10](https://github.com/fastify/fastify/releases/tag/v5.12.10) · Stable — The maintainers identify this as a security release.

## Explore this guide

[What changed](full-route-schemas-changes.md) · [Official sources](full-route-schemas-sources.md) · [Tests and pending checks](full-route-schemas-verification.md) · [History](full-route-schemas-history.md)

### Related guides

- [Named route wildcards in Express 5](../../../express/routing/named-route-wildcards/guide.md)

[Browse this area](../README.md)
