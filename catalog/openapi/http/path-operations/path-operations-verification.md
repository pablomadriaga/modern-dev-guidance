# Documentary evidence · HTTP methods and operation identifiers in OpenAPI

## Documentation review · 2026-12-26

OpenAPI 3.2.1 describes HTTP API capabilities independently of the programming language.

[Abstract](https://spec.openapis.org/oas/v3.2.1.html)

A Path Item can describe GET, PUT and POST operations separately for the same path.

[Path Item Object](https://spec.openapis.org/oas/v3.2.1.html)

An `operationId`, when supplied, is case-sensitive and must be unique across the API.

[Operation Object · operationId](https://spec.openapis.org/oas/v3.2.1.html)

The `query` field describes the HTTP QUERY method on that path.

[Path Item Object · query](https://spec.openapis.org/oas/v3.2.1.html)

IANA classifies QUERY as safe and idempotent.

[HTTP Method Registry · QUERY](https://www.iana.org/assignments/http-methods)

[Browse this guide](guide.md)
