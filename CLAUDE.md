# Rules for every Claude session in this repo

More than one Claude session works here at the same time. Before you edit anything:

1. Run `git fetch`, then read the newest task list: `git show origin/claude/pending-fixes:HANDOFF.md` (if that branch is gone, read `HANDOFF.md` here).
2. **Do not edit files or start tasks listed under "LOCKED" in `HANDOFF.md`.** Another session is working on them and will finish them.
3. If your task needs a locked file, do the rest of your task, leave that file alone, and tell the user.
4. Before starting something new, add it to your own section in `HANDOFF.md` so the other session can see it.
5. Pull before you push. Never force-push, and never resolve a conflict by dropping the other session's change.
6. When a task is finished and merged, move it to "Done" to unlock its files.

The user can override any of these rules.
