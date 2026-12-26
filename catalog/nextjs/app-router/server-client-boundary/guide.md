# React Server and Client Components in the Next.js App Router

## App Router · Next.js 16.5

Layouts and pages in the Next.js App Router are Server Components by default.

On the server, Next.js uses React APIs to coordinate rendering by route segment.

The `use client` directive marks a boundary in the module graph and brings the file’s imports into the client bundle.

React must be able to serialize props passed from a Server Component to a Client Component.

Next.js 16.5 can generate a bundle report during a production build with `next build --analyze`.

[Next.js App Router · Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components)

[Next.js 16.5 release notes](https://nextjs.org/blog/next-16-5)

## Official updates

- 2026-12-02 · [Next.js 16.5](https://nextjs.org/blog/next-16-5) · Stable — The production build can now generate a bundle report with next build --analyze.

## Explore this guide

[Changes](server-client-boundary-changes.md) · [Official sources](server-client-boundary-sources.md) · [Documentary evidence](server-client-boundary-verification.md) · [History](server-client-boundary-history.md)

[Related guide · React](../../../react/server-components/client-module-tree/guide.md)

[Browse this area](../README.md)
