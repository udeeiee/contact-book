# Commit Journal

This individual project has **15 commits**. The first ten record the application and initial publication; later commits expanded and personalized the report, replaced a superseded presentation with the editable Word report, and refined the report cover. Review the exact current history with git log --oneline --stat.
## Project history
| # | Commit | What changed |
|---:|---|---|
| 1 | docs: add project overview and GitHub setup guide | Added the project outline, local run instructions, and GitHub publishing guide. |
| 2 | feat: add semantic contact book interface | Created the contact directory, summary, search controls, and form. |
| 3 | style: create warm responsive contact book layout | Added the color system, contact cards, dialog styles, and responsive layout. |
| 4 | feat: save and search contacts in browser storage | Implemented contact creation/removal, search, validation, and local storage. |
| 5 | feat: add editing favorites groups and data export | Added editing, favorites, group filters, counters, and JSON download. |
| 6 | fix: keep the layout offline and anchor mobile artwork | Fixed artwork positioning on narrow layouts. |
| 7 | fix: remove remote font requests for offline use | Removed remote font dependencies so the interface loads without font requests. |
| 8 | feat: restore contacts from validated JSON backups | Added backup-format and field validation, confirmation, and contact restore. |
| 9 | docs: add final report and commit journal | Added the original submission report and this journal. |
| 10 | docs: record public GitHub release | Recorded the public repository link and updated project instructions. |
| 11 | docs: add comprehensive project report | Replaced the short report with a complete report and formatted PDF; updated the README and journal. |
| 12 | docs: personalize project report details | Added the supplied academic details to the report cover and regenerated its PDF. |
| 13 | docs: add Bennett-themed project presentation | Added a logo-branded presentation, later superseded and removed from the current project files. |
| 14 | docs: replace presentation with professional Word report | Added the editable, professionally formatted report and updated project documentation. |
| 15 | docs: remove cover details column | Reworked the cover details as a single-column list while retaining each field label. |
The public repository is https://github.com/udeeiee/contact-book.
## Commands for a project demonstration
~~~bash
git status
git log --oneline --stat
git show --stat HEAD
git remote -v
~~~
- git status shows the branch and whether changes are uncommitted.
- git log --oneline --stat shows commit messages and changed-file summaries.
- git show --stat HEAD shows the files and line totals in the latest commit.
- git remote -v shows where origin points.
On GitHub, open the repository and choose the commits link above the file list, or go directly to https://github.com/udeeiee/contact-book/commits/main/.
## Typical workflow for a future change
git add <related-file>
git commit -m "type: describe the change"
git push origin main
Stage only the files related to one change. Use a short message that describes the change, then push the commit so the public history remains current.
