---
name: publish-update
description: Publish the current changes to the live portfolio safely at the end of a working session. Use for "publish", "ship it", "push my changes", or /publish.
user-invocable: true
---

1. Run `npm run publish -- --dry-run`. It runs the leak guard, the same checks CI runs, and the build, then prints what would be published and a suggested commit message. Show the user that summary in plain language: what changed (grouped), the warnings, and the message.
2. If anything failed, explain the failure and fix it with the user. Never bypass the leak guard, never use `--no-verify`, never force-push.
3. Ask the user to confirm (and to adjust the commit message). Add a one-line description of what changed this session if it helps.
4. Run `npm run publish -- --yes -m "<message>"` (add `--full` if the design system changed, `--pr` if the user wants a pull request).
5. Report the commit, the Actions link and the live URL. Remind them that undo is `git revert <sha>` then publish again.

Note: publishing to `main` makes the change public within a minute or two. If the user is on another branch, the push does not deploy; say so.
