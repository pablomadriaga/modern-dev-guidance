# Stateless requests and HTTP method properties in REST

## Architectural constraints and HTTP · HTTP Method Registry

A REST request carries the information the server needs to understand it without relying on saved session context.

The client keeps the session state.

The uniform interface combines resource identification, manipulation through representations, self-describing messages and hypermedia to drive application state.

The IANA HTTP registry lists GET as safe and idempotent, PUT as idempotent but unsafe, and POST as neither.

[REST constraints · Dissertation chapter 5](https://ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm)

[HTTP Method Registry · Safety and idempotence](https://www.iana.org/assignments/http-methods)

## Official updates

- Index updated 2026-06-17 · [IANA HTTP Method Registry QUERY](https://www.iana.org/assignments/http-methods) · Documentation — IANA lists QUERY as a safe, idempotent HTTP method and cites RFC 10008.

## Explore this guide

[Changes](stateless-requests-changes.md) · [Official sources](stateless-requests-sources.md) · [Documentary evidence](stateless-requests-verification.md) · [History](stateless-requests-history.md)

[Related guide · OpenAPI](../../../openapi/http/path-operations/guide.md)

[Browse this area](../README.md)
