# How React marks client modules with use client

## React Server Components · React 19.3

In React Server Components, `use client` marks a module and its transitive dependencies as client code.

The directive precedes imports and other code, with comments allowed above it.

A shared module can run on the server and on the client, depending on which code imports it.

React 19.3 stabilized View Transitions and Fragment Refs.

[React Server Components · The use client directive](https://react.dev/reference/rsc/use-client)

[React 19.3 release notes](https://react.dev/blog/2026/09/09/react-19-3)

## Official updates

- 2026-09-09 · [React 19.3](https://react.dev/blog/2026/09/09/react-19-3) · Stable — View Transitions and Fragment Refs are now stable.

## Explore this guide

[Changes](client-module-tree-changes.md) · [Official sources](client-module-tree-sources.md) · [Documentary evidence](client-module-tree-verification.md) · [History](client-module-tree-history.md)

[Related guide · Next.js](../../../nextjs/app-router/server-client-boundary/guide.md)

[Browse this area](../README.md)
