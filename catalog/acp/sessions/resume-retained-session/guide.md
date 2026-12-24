# ACP session resume and history replay

The ACP project stabilized `session/resume` in release **0.12.2** on the v1 wire protocol. The `initialize` response carries the negotiated protocol version and capabilities. The capability `sessionCapabilities.resume` identifies support for resuming a saved session without history replay. The peer must recognize the saved session ID, and the local transcript supplies the retained history.

When the peer advertises `agentCapabilities.loadSession`, `session/load` loads a saved session and sends history through ordered `session/update` notifications before its response. The optional methods have independent capabilities. ACP v2 preview has a separate lifecycle contract.

Keep transcript rollback separate from reconnecting. The ACP Rust crate 1.25.0 release marks `session/rewind` and `session_rewound` as unstable. Use `sessionCapabilities.resume` to decide whether to offer reconnection to a retained session. Keep rollback disabled until the peer supports a compatible rewind contract. [Release notes](https://github.com/agentclientprotocol/agent-client-protocol/releases/tag/v1.25.0)

## Official updates

- 2026-12-22 · [Agent Client Protocol 1.26.1](https://github.com/agentclientprotocol/agent-client-protocol/releases/tag/v1.26.1) · Stable — Clarifies how replayed tool calls reference unavailable sessions.

## Explore this guide

[What changed](resume-retained-session-changes.md) · [Official sources](resume-retained-session-sources.md) · [Tests and pending checks](resume-retained-session-verification.md) · [History](resume-retained-session-history.md)

[Browse related tasks in this area](../README.md)
