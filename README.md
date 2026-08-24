# prom-resp-handoff

Artifact-only repository for ChatGPT ↔ Codex handoffs.

Legacy handoffs use:

```text
<session-token>-response.md
<session-token>-diff.patch
```

Project-scoped handoffs use:

```text
<project>/<session-token>-response.md
<project>/<session-token>-diff.patch
```

The maintained publishing tool and operational documentation live outside this
repository under `/home/anatolschwartz/CodeRoot/tools/prom-resp`. Do not add
publishing scripts or local credentials here.
