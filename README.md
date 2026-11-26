# Contact Book

**Individual project · Subject: Version Control Using Git and GitHub**

A browser-based contact directory for saving, finding, organizing, and backing up contact details. The project also demonstrates incremental development with Git and public hosting on GitHub.

**Public repository:** https://github.com/udeeiee/contact-book

## Project features

- Create, view, edit, and remove contacts.
- Search by name, phone number, email, group, or note.
- Filter by Friend, Family, Work, or Other.
- Mark favorites and view total, favorite, and in-use group counts.
- Persist records in browser local storage.
- Export a versioned JSON backup and restore a validated backup after confirmation.
- Responsive layout with labeled form fields and accessible status feedback.

## Run locally

1. Open the repository folder in Visual Studio Code.
2. Open Terminal → New Terminal at the repository root.
3. Start a local static server:

~~~powershell
python -m http.server 8000
~~~

4. Visit http://localhost:8000 in a browser. If Python is unavailable, use VS Code Live Server if installed.
5. Press Ctrl+C in the terminal to stop the server.

The app has no package installation, build step, or back-end requirement. A local HTTP origin is recommended because browser local-storage behavior for file URLs can vary.

## Data and privacy

Contacts are stored in the browser profile and origin where the app is used, under the key contact-book.contacts.v1. The app does not send contact records to GitHub or to an application server. Records are not encrypted or synchronized between devices. Export a JSON backup before clearing browser data or switching browsers.

## Project files

| File | Purpose |
|---|---|
| index.html | Page structure, directory, search/filter controls, contact form, and backup controls. |
| style.css | Layout, visual system, responsive rules, and motion/focus styles. |
| app.js | Contact operations, validation, search, local storage, and JSON backup logic. |
| PROJECT_REPORT.md | Complete project report and technical reference. |
| Contact_Book_Project_Report.pdf | Formatted report for printing or submission. |
| Contact_Book_Presentation.pptx | 12-slide Bennett-themed viva presentation with the university logo. |
| Contact_Book_Presentation.pptx | 12-slide Bennett-themed viva presentation with the university logo. |
| COMMIT_JOURNAL.md | Commit-by-commit development history and presentation commands. |

## Version control

The repository contains 13 commits: ten original development and publication milestones, report and student-details updates, and this branded project presentation. The exact current history is always available in Git and on GitHub.

~~~bash
git status
git log --oneline --stat
git show --stat HEAD
git remote -v
~~~

- git status checks the current branch and working tree.
- git log --oneline --stat lists commits newest first with changed-file summaries.
- git show --stat HEAD summarizes the newest commit.
- git remote -v displays the GitHub remote configuration.

## Report and commit history

- Read the [complete project report](PROJECT_REPORT.md).
- Download the [formatted project report PDF](Contact_Book_Project_Report.pdf).
- Open the [Bennett-themed project presentation](Contact_Book_Presentation.pptx).
- Open the [Bennett-themed project presentation](Contact_Book_Presentation.pptx).
- Review the [commit history on GitHub](https://github.com/udeeiee/contact-book/commits/main/).

Use fictional contact details during a classroom demonstration. The validation checklist in the report is a manual demonstration plan; this repository does not include an automated test suite.
