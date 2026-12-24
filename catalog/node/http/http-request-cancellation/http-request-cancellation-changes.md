# What changed · Node HTTP request signals and client disconnects

These are the dated changes that inform the [guide](guide.md). The dates mark when the changes occurred.

## 26.1.0 · Introduced

**2026-05-07** — IncomingMessage gained a client lifecycle AbortSignal on the Node 26 branch. [26.1.0 release notes introducing the HTTP request signal](https://nodejs.org/en/blog/release/v26.1.0/) · [IncomingMessage signal implementation and public review](https://github.com/nodejs/node/pull/62541)

## 24.16.0 · Backported

**2026-05-21** — Node 24 LTS gained the IncomingMessage signal. [24.16.0 LTS release notes introducing the HTTP request signal](https://nodejs.org/en/blog/release/v24.16.0/) · [Node 24 HTTP IncomingMessage signal history and cancellation contract](https://nodejs.org/download/release/v24.20.0/docs/api/http.html#messagesignal)

## 26.7.0 · Request signal behavior fix

**2026-08-05** — Node 26 stopped aborting IncomingMessage.signal after normal message completion. [26.7.0 release notes correcting HTTP signal handling on normal close](https://nodejs.org/en/blog/release/v26.7.0/) · [Node 26 HTTP IncomingMessage signal history and corrected behavior](https://nodejs.org/download/release/v26.7.0/docs/api/all.html) · [Normal-close signal correction, regression case and public review](https://github.com/nodejs/node/pull/64392)

## 24.20.0 · Request signal behavior fix

**2026-08-26** — Node 24 LTS received the normal-closure signal correction. [24.20.0 LTS release notes backporting the HTTP signal correction](https://nodejs.org/en/blog/release/v24.20.0/) · [Node 24 HTTP IncomingMessage signal history and cancellation contract](https://nodejs.org/download/release/v24.20.0/docs/api/http.html#messagesignal) · [Normal-close signal correction, regression case and public review](https://github.com/nodejs/node/pull/64392)

See the [source notes](http-request-cancellation-sources.md), [Documentary evidence](http-request-cancellation-verification.md) and [history](http-request-cancellation-history.md). [Change registry](../../../events.json)
