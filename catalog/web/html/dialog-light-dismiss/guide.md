# Native modal dialog light dismissal

A native `<dialog>` opened with `showModal()` can use `closedby="any"` to permit outside-click dismissal. Chrome **134** and Firefox **141** added the attribute. Chrome **154** changed the light-dismiss handling of secondary clicks and touch scrolling. [Chrome dialog guide](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-components/dialog) · [Chrome 134](https://developer.chrome.com/blog/new-in-chrome-134/) · [Firefox 141](https://developer.mozilla.org/en-US/docs/Mozilla/Firefox/Releases/141) · [Chrome 154](https://developer.chrome.com/release-notes/154)

The Windows x64 fixture on Chrome **158** observed native and fallback behavior. Inside and secondary backdrop clicks kept the dialog open. A primary backdrop click or Escape closed it and returned focus to the opener. Touch-device and other browser cases remain open.

## Official updates

- 2026-12-17 · [Web Features 3.51.0](https://github.com/web-platform-dx/web-features/releases/tag/v3.51.0) · Stable — The data set lists 28 feature status changes.

## Explore this guide

[What changed](dialog-light-dismiss-changes.md) · [Official sources](dialog-light-dismiss-sources.md) · [Tests and pending checks](dialog-light-dismiss-verification.md) · [History](dialog-light-dismiss-history.md)

### Related guides

- [Textarea sizing with CSS field-sizing](../../css/autosize-textarea/guide.md)

[Browse this area](../README.md)
