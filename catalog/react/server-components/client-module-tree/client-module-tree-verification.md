# Documentary evidence · How React marks client modules with use client

## Documentation review · 2026-12-26

In React Server Components, `use client` marks a module and its transitive dependencies as client code.

[Reference · use client](https://react.dev/reference/rsc/use-client)

The directive precedes imports and other code, with comments allowed above it.

[Caveats](https://react.dev/reference/rsc/use-client)

A shared module can run on the server and on the client, depending on which code imports it.

[How use client marks client code](https://react.dev/reference/rsc/use-client)

React 19.3 stabilized View Transitions and Fragment Refs.

[React 19.3 · New React features](https://react.dev/blog/2026/09/09/react-19-3)

[Browse this guide](guide.md)
