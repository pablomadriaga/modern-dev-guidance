# Request-scoped and handshake-based MCP lifecycles

MCP revision **2026-07-28** carries protocol version, identity, and capability metadata with requests. The official stdio binding uses `server/discover`; the Streamable HTTP binding describes how to recognize a modern protocol-version error from the response body. Version selection depends on a revision both peers support.

The **2025-11-25** lifecycle uses `initialize` and `notifications/initialized` for connection setup. Protocol revision, SDK package version, and transport coverage are distinct. The linked notes identify the official binding and the catalog's open cases.

## Official updates

- 2026-07-28 · [Model Context Protocol](https://modelcontextprotocol.io/specification/) · Specification — Removes protocol-level sessions and the Mcp-Session-Id header from Streamable HTTP. [Details](https://modelcontextprotocol.io/specification/2026-07-28/changelog) A multi-round-trip request (MRTR) retry keeps the original Mcp-Method and Mcp-Name headers. Only the inputResponses or requestState field in the request body identifies a retry. [Clarification](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http)

## Explore this guide

[What changed](negotiate-protocol-era-changes.md) · [Official sources](negotiate-protocol-era-sources.md) · [Documentary evidence](negotiate-protocol-era-verification.md) · [History](negotiate-protocol-era-history.md)

[Browse related tasks in this area](../README.md)
