# Official sources · ACP session resume and history replay

- Records stabilization of session/resume in the April 23, 2026 project release. Wire compatibility still depends on the negotiated v1 capabilities. [ACP release changelog 0.12.2](https://github.com/agentclientprotocol/agent-client-protocol/blob/main/CHANGELOG.md#0122---2026-04-23)
- The major version and feature capabilities are independent. loadSession is advertised on agentCapabilities and defaults to false. [ACP v1 initialization and capability negotiation](https://agentclientprotocol.com/protocol/v1/initialization)
- Defines the loadSession guard, use of the saved session ID and replay through session/update before the load response. [ACP v1 session setup and replay](https://agentclientprotocol.com/protocol/v1/session-setup#loading-sessions)
- Defines sessionCapabilities.resume and the distinct no-replay contract of session/resume. [ACP v1 resume without replay](https://agentclientprotocol.com/protocol/v1/session-setup#resuming-sessions)
- Defines handleable session/update variants, prompt content restrictions and the end of a prompt turn. [ACP v1 prompt turns](https://agentclientprotocol.com/protocol/v1/prompt-turn)

[Guide](guide.md) · [Source registry](../../../sources.json)
