---
name: Workflow restart EADDRINUSE
description: How to recover when restart_workflow fails right after adding secrets/env vars, due to a stale process still bound to the port.
---

When `restart_workflow` reports a failure (e.g. "did not start within 30 seconds" / "had failing tasks"), check the workflow logs before assuming the app is broken. A common cause is a leftover process from the previous run still holding the port (`EADDRINUSE`), especially right after secrets/env vars were added and the platform auto-restarted the workflow once already.

**Why:** Two restarts can race — one triggered automatically after secrets are added, one triggered manually — leaving an orphaned process bound to the port. Manually `pkill`-ing matching process names (e.g. `tsx server/index.ts`) is risky because it can also kill the workflow-managing shell itself, producing a confusing exit code 143.

**How to apply:** If `restart_workflow` fails, refresh logs first to confirm it's `EADDRINUSE`, then simply call `restart_workflow` again (it usually succeeds on retry once the stale process has been cleaned up by the platform). Avoid manual `pkill` unless a second restart attempt also fails.
