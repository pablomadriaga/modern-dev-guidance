# Named route wildcards in Express 5

Express 5 requires names for path wildcards. `/*splat` matches non-root paths, and `/{*splat}` also matches `/`. Named wildcard captures are part of the Express 5 route matching contract. Express 4 accepted an unnamed `*` route, which can also match the root. [Express 5 migration reference](https://expressjs.com/en/guide/migrating-5/#path-route-matching-syntax)

Express 5.0.0 first shipped in September 2024 and requires **Node.js 18 or later**. Express 5.1 became the npm default in March 2025. The Express and Node.js support schedules apply independently. [Express 5.1 announcement](https://expressjs.com/en/blog/2025-03-31-v5-1-latest-release/) · [Version support](https://expressjs.com/en/support/)

The catalog's loopback fixture exercises an explicit route, the root, and a nested path. The Express 5 case also exercises a wildcard without braces. [Fixture](../../../../examples/express/named-route-wildcards/verify.mjs)

## Official updates

- 2026-10-09 · [Express 5.3.0](https://github.com/expressjs/express/releases/tag/v5.3.0) · Stable — Fixes conflicting Content-Length and Transfer-Encoding headers in res.send.

## Explore this guide

[What changed](named-route-wildcards-changes.md) · [Official sources](named-route-wildcards-sources.md) · [Tests and pending checks](named-route-wildcards-verification.md) · [History](named-route-wildcards-history.md)

### Related guides

- [Full route JSON Schemas in Fastify 5](../../../fastify/validation/full-route-schemas/guide.md)

[Browse this area](../README.md)
