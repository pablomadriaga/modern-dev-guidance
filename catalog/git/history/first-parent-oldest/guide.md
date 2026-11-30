# Oldest entries in first-parent Git history

Git **2.55** adds `git rev-list --first-parent --max-count-oldest=N --reverse <ref>`. The limit selects the oldest end of the chosen traversal before the output is reversed. A regular `-n N` selects the other end, including when paired with `--reverse`. The first-parent path follows one parent at each merge and has different semantics from selecting arbitrary commits by author date.

The catalog fixture builds a temporary history with a side merge. It compares the native flag with truncating the output of `git rev-list --first-parent --reverse <ref>` and confirms that `-n 3` produces a different selection.

## Explore this guide

[What changed](first-parent-oldest-changes.md) · [Official sources](first-parent-oldest-sources.md) · [Tests and pending checks](first-parent-oldest-verification.md) · [History](first-parent-oldest-history.md)

### Related guides

- [Commit-relative action references in GitHub Actions](../../../ci/workflows/same-repo-actions/guide.md)

[Browse this area](../README.md)
