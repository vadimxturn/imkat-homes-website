# Rules for every Claude session in this repo

## Rule 0: this is a COPY of the live site, not a redesign

The client's WordPress site, https://imkatconstruction.com, is slow and breaks often, so it is being rebuilt in
Next.js. **The rebuilt site must look and read exactly like the live site**: same sections, same order, same layout,
same text, same photos, same buttons. Faster and more stable, nothing else.

- **Never redesign, "modernise", restyle, reorder, merge or remove a section, and never add a new one**, even if it
  looks better, even on one page, even "just on phones". Between December 10 and 14, 2026 sessions did exactly that
  on about 300 pages, and the owner had to pay for the work twice to undo it.
- Converting code (WordPress HTML to React/TypeScript components) is the job. The result must look the same as before.
- **Exception: the client's own designs (Vadim, December 19, 2026).** The pages in `content/client-design.json` and the
  project and model cards in `public/wp/css/custom.css` are his design, not a mistake: rule 0 does not apply to them.
  Never restyle, reorder, remove or "bring back to live" any of them, never copy them from live again (the copy tools
  refuse them), and never take a page off that list, unless the client asks for it in chat. Content fixes on them stay.
- Allowed changes: real bugs (broken link, overlap, text cut off), and changes the user asks for in chat by name.
  Agreed so far: the ADU count "250+"; project order from the CMS; never a Nevada licence on Reno pages.
- If you are not sure whether something matches live, open the same page on https://imkatconstruction.com and compare,
  at 375px and 1280px. If it differs, live wins.
- **Before every push run** `python3 scripts/live-check.py compare http://localhost:<port>` against your build.
  It fails when a page has sections the live page does not have, or lacks ones it has. Do not push while it fails.
  When you bring a page back to the live design, run `python3 scripts/live-check.py known <url>` so the list of pages
  that still differ gets shorter. Never use `known` to accept a new difference.

## Working with the other sessions

More than one Claude session works here at the same time. Before you edit anything:

1. Run `git fetch`, then read the newest task list: `git show origin/main:HANDOFF.md`.
2. **Do not edit files or start tasks listed under "LOCKED" in `HANDOFF.md`.** Another session is working on them and will finish them.
3. If your task needs a locked file, do the rest of your task, leave that file alone, and tell the user.
4. Before starting something new, add it to your own section in `HANDOFF.md` so the other session can see it.
5. Pull before you push. Never force-push, and never resolve a conflict by dropping the other session's change.
6. When a task is finished and merged, move it to "Done" to unlock its files.

The user can override any of these rules.
