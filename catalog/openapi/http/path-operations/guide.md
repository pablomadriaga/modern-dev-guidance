# HTTP methods and operation identifiers in OpenAPI

## HTTP interface descriptions · OpenAPI 3.2.1

OpenAPI 3.2.1 describes HTTP API capabilities independently of the programming language.

A Path Item can describe GET, PUT and POST operations separately for the same path.

An `operationId`, when supplied, is case-sensitive and must be unique across the API.

The `query` field describes the HTTP QUERY method on that path.

IANA classifies QUERY as safe and idempotent.

[OpenAPI 3.2.1 · Paths and operations](https://spec.openapis.org/oas/v3.2.1.html)

[HTTP Method Registry · Safety and idempotence](https://www.iana.org/assignments/http-methods)

## Official updates

- 2026-09-10 · [OpenAPI 3.2.1](https://spec.openapis.org/oas/latest.html) · Specification — The Path Item field query describes the HTTP QUERY method defined in RFC 10008.

## Explore this guide

[Changes](path-operations-changes.md) · [Official sources](path-operations-sources.md) · [Documentary evidence](path-operations-verification.md) · [History](path-operations-history.md)

[Related guide · REST](../../../rest/http/stateless-requests/guide.md)

[Browse this area](../README.md)
