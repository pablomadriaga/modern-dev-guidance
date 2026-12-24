# Commit-relative action references in GitHub Actions

On GitHub.com with Actions runner **2.336.0** or later, `uses: $/.github/actions/<name>` resolves an action at the same repository and commit as the workflow containing the reference. The syntax has no `@ref` suffix.

Inside a reusable workflow, the reference follows the reusable workflow's repository and revision. This differs from `uses: ./.github/actions/...`, which resolves against the checkout in the runner workspace. Commit-relative resolution loads the action definition. Source files needed by the action or later steps still depend on workspace setup. A hosted validation run for this catalog remains pending.

## Official updates

- 2026-12-18 · [GitHub Actions](https://blog.github.com/changelog/2026-12-18-github-apps-now-trust-actions-workflows-as-credentials/) · Announcement — GitHub Apps now trust Actions workflows as credentials.

## Explore this guide

[What changed](same-repo-actions-changes.md) · [Official sources](same-repo-actions-sources.md) · [Tests and pending checks](same-repo-actions-verification.md) · [History](same-repo-actions-history.md)

### Related guides

- [Oldest entries in first-parent Git history](../../../git/history/first-parent-oldest/guide.md)

[Browse this area](../README.md)
