# Documentary evidence

The archived response and the matched block identify this [official source](https://curl.se/changes.html). See the [change record](no-clobber-output-names-changes.md) and [capture metadata](no-clobber-output-names-sources.md).

## Reproduction notes

Use a disposable directory with an existing `report.txt` and a harmless local `file:` URL. On Windows x64, curl 8.22.0 created `report.txt.1` and curl 8.23.0 created `report-1.txt` for the equivalent `output.txt` fixture. Both retained the original. Compare the resulting file bytes as well as the names.

[Browse this guide](guide.md)
