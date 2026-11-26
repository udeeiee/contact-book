# Commit Journal

This individual project contains **ten commits**. Each one records a project step that can be reviewed with `git log --oneline`.

## Project history

| # | Commit | What changed |
|---:|---|---|
| 1 | `docs: add project overview and GitHub setup guide` | Added the project outline, local run instructions, and GitHub publishing guide. |
| 2 | `feat: add semantic contact book interface` | Created the accessible contact directory, stats, search controls, and form. |
| 3 | `style: create warm responsive contact book layout` | Added the color system, contact cards, dialog styles, and responsive layout. |
| 4 | `feat: save and search contacts in browser storage` | Implemented contact creation and removal, search, validation, and local storage. |
| 5 | `feat: add editing favorites groups and data export` | Added editing, favorite status, group filters, counters, and JSON download. |
| 6 | `fix: keep the layout offline and anchor mobile artwork` | Fixed the artwork's position on narrow layouts. |
| 7 | `fix: remove remote font requests for offline use` | Removed remote font dependencies so the app interface can load offline. |
| 8 | `feat: restore contacts from validated JSON backups` | Added backup format and field validation, confirmation, and contact restore. |
| 9 | `docs: add final report and commit journal` | Added the submission report, demonstration plan, and this journal. |
| 10 | `docs: record public GitHub release` | Recorded the public repository link and updated the project instructions. |

The local Git log contains the exact commit IDs, author, date, and messages. The public repository is https://github.com/udeeiee/contact-book.

## Commands to show during a presentation

```bash
git status
git log --oneline
git show --stat HEAD
```

- `git status` shows whether there are uncommitted changes.
- `git log --oneline` shows the sequence of commits in a compact format.
- `git show --stat HEAD` shows which files were changed in the latest commit.

## Typical workflow for the next change

```bash
git status
git add app.js
git commit -m "feat: describe the next contact book improvement"
git log --oneline -n 3
```

Stage only the files related to the improvement and use a message that explains the change. Run `git push` after each new commit to publish it to the GitHub repository.
