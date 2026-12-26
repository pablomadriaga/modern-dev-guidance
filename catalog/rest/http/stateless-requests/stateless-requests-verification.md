# Documentary evidence · Stateless requests and HTTP method properties in REST

## Documentation review · 2026-12-26

A REST request carries the information the server needs to understand it without relying on saved session context.

[Fielding §5.1.3 · Stateless](https://ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm)

The client keeps the session state.

[Fielding §5.1.3 · Session state](https://ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm)

The uniform interface combines resource identification, manipulation through representations, self-describing messages and hypermedia to drive application state.

[Fielding §5.1.5 · Uniform interface](https://ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm)

The IANA HTTP registry lists GET as safe and idempotent, PUT as idempotent but unsafe, and POST as neither.

[HTTP Method Registry · GET, PUT and POST](https://www.iana.org/assignments/http-methods)

[Browse this guide](guide.md)
