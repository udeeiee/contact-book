# Contact Book

**Individual project · Subject: Version Control Using Git and GitHub**

A browser-based contact book for saving, finding, organizing, and backing up contact details. It uses plain HTML, CSS, and JavaScript, so the app runs locally without installing packages or connecting to a server.

## Run it

Open `index.html` in a modern browser. Choose **Add contact** to create a contact. The app saves contacts in that browser's local storage.

## Features

- Add, edit, and remove contacts.
- Search by name, phone, email, group, or note.
- Filter contacts into Friends, Family, Work, and Other.
- Mark favorites and view contact, favorite, and group counts.
- Export a JSON contact file and restore the app from a validated JSON backup.
- Use the layout on desktop, tablet, and mobile screens.

Contact details stay in the browser profile where they were entered. The app does not send them to a server. Use **Export backup** to keep a copy before clearing browser data or moving to another device.

## Project files

- `index.html` — accessible app structure and contact form.
- `style.css` — responsive visual design.
- `app.js` — contact management, browser storage, search, and backup handling.
- `PROJECT_REPORT.md` — individual project report and demo guide.
- `COMMIT_JOURNAL.md` — the purpose of each project commit and Git workflow.

## GitHub repository

This project is published publicly at [udeeiee/contact-book](https://github.com/udeeiee/contact-book). The `main` branch includes the app, report, and commit history. The local repository is connected to this GitHub remote.

For later changes, commit the work locally and run `git push` to share the new commit. The instructor can review the full history with `git log --oneline` or from the repository’s **Commits** page.

## Commit history

| # | Commit | Work recorded |
|---:|---|---|
| 1 | `docs: add project overview and GitHub setup guide` | Described the project and its GitHub publishing steps. |
| 2 | `feat: add semantic contact book interface` | Added the directory, contact form, filters, and overview. |
| 3 | `style: create warm responsive contact book layout` | Styled the interface for desktop and mobile. |
| 4 | `feat: save and search contacts in browser storage` | Added contact creation, removal, search, and local saving. |
| 5 | `feat: add editing favorites groups and data export` | Added editing, favorites, group filters, and JSON export. |
| 6 | `fix: keep the layout offline and anchor mobile artwork` | Corrected the mobile artwork positioning. |
| 7 | `fix: remove remote font requests for offline use` | Removed external font requests so the interface loads offline. |
| 8 | `feat: restore contacts from validated JSON backups` | Added validation and restore from an exported contact file. |
| 9 | `docs: add final report and commit journal` | Added the project submission report and commit-by-commit record. |
| 10 | `docs: record public GitHub release` | Added the public repository link and updated the publishing notes. |

See [the project report](PROJECT_REPORT.md) and [the commit journal](COMMIT_JOURNAL.md) for presentation notes.
