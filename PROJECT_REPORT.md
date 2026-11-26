# CONTACT BOOK
## Project Report

| Project detail | Information |
|---|---|
| Subject | Version Control Using Git and GitHub |
| Project type | Individual |
| Public repository | https://github.com/udeeiee/contact-book |
| Report version | 1.3 |
| Report date | 26 November 2026 |
| Student | Uday Bhardwaj |
| Student ID | A26MCAAIG0032 |
| Programme / Department | BCA / MCA-AI |
| Institution | Bennett University, Greater Noida |
| Faculty guide | Dr. Sakshi |

---
## Student declaration

I declare that this report describes the Contact Book individual project prepared for the subject Version Control Using Git and GitHub. I have identified external references used in preparing the report. Student signature: ____________________  Date: ______________

## Abstract

Contact Book is a browser-based application for keeping contact information in one searchable directory. It supports creating, viewing, editing, and removing contacts; searching by contact details; filtering by group; marking favorites; and backing up or restoring records through JSON files. The front end is implemented with HTML, CSS, and JavaScript. The application stores its contact data in the browser using the Web Storage API and does not require a server-side database, account, or package installation. Git was used to record the application’s development in focused commits, and the public GitHub repository makes the source and its history available for review. This report explains the project’s purpose, requirements, design, data model, implementation, version-control workflow, validation plan, limitations, and possible future work.

## Contents

1. [Introduction](#1-introduction)
2. [Objectives, scope, and feasibility](#2-objectives-scope-and-feasibility)
3. [Requirements](#3-requirements)
4. [System design](#4-system-design)
5. [Implementation](#5-implementation)
6. [Version control and GitHub](#6-version-control-and-github)
7. [Validation plan](#7-validation-plan)
8. [Results, limitations, and future scope](#8-results-limitations-and-future-scope)
9. [Conclusion](#9-conclusion)
10. [References](#10-references)
11. [Appendices](#11-appendices)

## 1. Introduction

### 1.1 Background

People often keep names, phone numbers, email addresses, and personal notes in several places. A small directory can make those details easier to organize and retrieve. Contact Book is a single-user web application built as an individual coursework project. Alongside the application, Git provides a visible record of how the work developed from an initial outline to a published repository.

### 1.2 Problem statement

Scattered contact records are difficult to search and maintain. Users need a simple way to add and update contact details, organize people into groups, locate a record quickly, and retain a backup. The coursework also requires the development process to be reviewable through clear version-control history.

### 1.3 Proposed solution

The proposed solution is a responsive browser interface that stores records in the current browser profile. Search, group filters, favorites, and summary counts help users work with the directory. JSON backup and restore provide a manual way to move or recover records. Git commits document the stages of implementation, while GitHub hosts the public repository.

## 2. Objectives, scope, and feasibility

### 2.1 Objectives

- Provide a clear contact directory that runs in a modern web browser.
- Implement create, read, update, and delete operations for contact records.
- Support search, group filtering, favorites, and useful summary counts.
- Persist data between visits to the same browser origin and profile.
- Export a JSON backup and restore only a supported, validated backup.
- Demonstrate incremental development with meaningful Git commits and a public GitHub repository.

### 2.2 Scope

The delivered scope is a local, single-user front end. A contact contains a name, phone number, optional email, group, optional note, favorite state, identifier, and creation timestamp. The user can manage contacts, search and filter the directory, and use JSON backup files. The application is not a cloud address book and does not provide authentication, multi-user access, or cross-device synchronization.

### 2.3 Feasibility

**Technical:** The app uses standard browser technologies and has no package build step or back-end service. A current browser and a static web server such as VS Code Live Server are sufficient.
**Operational:** The interface is intended for straightforward individual use; the primary actions are visible in the directory and contact form.
**Economic:** The application has no paid software or hosting dependency for local use. Git and the browser are used for development and demonstration; GitHub hosts the public source repository.

## 3. Requirements

### 3.1 Functional requirements

| ID | Requirement |
|---|---|
| FR-01 | Add a contact with a required name and phone number, optional email and note, and a selected group. |
| FR-02 | Display saved contacts as cards and show total, favorite, and in-use group counts. |
| FR-03 | Edit a contact while retaining its identifier, favorite state, and original creation time. |
| FR-04 | Remove a contact only after a confirmation prompt. |
| FR-05 | Search across name, phone, email, group, and note. |
| FR-06 | Filter contacts by Friend, Family, Work, or Other; mark and unmark favorites. |
| FR-07 | Save and reload the directory using browser local storage. |
| FR-08 | Download a versioned JSON backup of the current contact list. |
| FR-09 | Validate a supported JSON backup and ask before replacing current contacts. |

### 3.2 Non-functional requirements

| ID | Requirement |
|---|---|
| NFR-01 | Use a responsive layout suitable for desktop and narrow screens. |
| NFR-02 | Keep the core interface available without remote fonts or runtime packages. |
| NFR-03 | Provide labels, visible validation feedback, and status messages for important actions. |
| NFR-04 | Avoid silently overwriting current records during backup restoration. |
| NFR-05 | Keep the code organized into understandable HTML, CSS, and JavaScript files. |
| NFR-06 | Keep contact information local to the browser rather than sending it to an application server. |

### 3.3 Development environment

The project can be edited in Visual Studio Code and tracked with Git. It is built with HTML5, CSS, and modern JavaScript, with no dependency manager or build tooling. A modern browser is needed for runtime use. For stable browser storage, run the static page from a local HTTP origin (for example, VS Code Live Server); behavior of local storage for pages opened directly with a file URL can vary between browsers [1].

## 4. System design

### 4.1 Architecture

The app uses a small client-side architecture:

    User
      | actions in the interface
      v
    index.html + style.css  <--- presentation and form controls
      | events and validated input
      v
    app.js  <--- application state, contact operations, filtering, rendering
      | JSON serialization
      v
    Browser localStorage  <--- key: contact-book.contacts.v1

    Browser backup flow: app.js -> JSON download -> user-selected file -> validation -> confirmation -> localStorage
    Development flow: source files -> Git commits -> public GitHub repository

There is no application server in the contact-data flow. GitHub contains the project source and version history; it is not used to store the user’s contact records.

### 4.2 Contact data model

| Field | Type | Rules / purpose |
|---|---|---|
| id | String | Unique identifier generated with crypto.randomUUID when available, with a fallback. |
| name | String | Required; trimmed; maximum 80 characters. |
| phone | String | Required; maximum 32 characters; at least 7 digits after non-digits are removed. |
| email | String | Optional; maximum 120 characters; checked as an email address when provided. |
| group | Enum string | One of Friend, Family, Work, or Other. |
| notes | String | Optional; maximum 240 characters. |
| favorite | Boolean | Whether the contact is marked as a favorite. |
| createdAt | ISO date-time string | Creation timestamp; retained when editing. |

The application stores the contact list as JSON under the key contact-book.contacts.v1. When it loads, it parses and normalizes saved records; malformed or inaccessible storage is handled without exposing raw parsing errors to the user.

### 4.3 Backup format and flow

An exported backup contains the app name, format version, export timestamp, and a contacts array. Import accepts JSON files up to 2 MB and supports the app’s version 1 format. It checks required fields, field lengths, email shape, group values, and duplicate identifiers; invalid identifiers can be regenerated. The user must confirm before the imported list replaces the current list. This is a full replacement restore, not a merge.

### 4.4 User interaction flow

1. Open the directory and review summary counts.
2. Add or edit a contact through the dialog form.
3. Validate required details and save the updated list.
4. Render matching contact cards and recalculate counts.
5. Search or filter without deleting hidden records.
6. Export a backup or validate and restore a chosen backup after confirmation.

## 5. Implementation

### 5.1 Project file structure

| File | Responsibility |
|---|---|
| index.html | Semantic page structure, directory, search and group controls, contact dialog, and backup controls. |
| style.css | Color and spacing system, card and dialog appearance, responsive layout, focus and motion preferences. |
| app.js | State, validation, CRUD actions, search/filtering, local storage, JSON import/export, and event handlers. |
| README.md | Overview, run instructions, features, file map, and GitHub link. |
| PROJECT_REPORT.md | Complete project report in Markdown source form. |
| Contact_Book_Project_Report.docx | Editable, professionally formatted Word report with the Bennett University logo. |
| COMMIT_JOURNAL.md | Purpose of the project’s commits and Git demonstration commands. |

### 5.2 Main application modules

- **Storage:** loadContacts and saveContacts read/write the versioned local-storage key and handle storage errors.
- **Rendering:** createContactCard builds each contact card; render applies the current query and group filter and updates counts and empty-state text.
- **Form handling:** add and edit share a form. Input is trimmed and checked before state is saved.
- **Card actions:** event handling supports editing, favorite toggling, and confirmed deletion.
- **Backup handling:** exportBackup creates a downloadable JSON file; handleImport validates the file and asks permission to replace the current list.
- **Search and filters:** input and filter events update the in-memory state and render the matching records.

### 5.3 Interface and accessibility considerations

The HTML uses labels, headings, a native dialog, and semantic sections. ARIA names and pressed states are used for controls whose meaning changes, and status/error messages use live regions. CSS includes responsive rules and reduced-motion handling. These are implementation choices; the project has not been formally audited against an accessibility standard.

## 6. Version control and GitHub

### 6.1 Workflow

The project was developed incrementally. A change is reviewed with git status, staged with git add, recorded with a descriptive git commit message, and published with git push to the origin remote. The main branch tracks origin/main. Git stores local snapshots and history; GitHub hosts the remote repository for review. A commit is a recorded repository snapshot, not a measure of hours spent [2].

### 6.2 Application development milestones

The project currently has 15 commits. The first ten record application development and initial publication; later commits expanded and personalized the report, briefly added a presentation, and then replaced that deliverable with this editable Word report. A commit records a snapshot of repository changes; it is not a measure of time spent.

| # | Short ID | Commit message | Milestone |
|---:|---|---|---|
| 1 | 7d8eb0c | docs: add project overview and GitHub setup guide | Project outline and setup instructions. |
| 2 | 25cd6ae | feat: add semantic contact book interface | Directory structure, summary, filters, and form. |
| 3 | 23c2773 | style: create warm responsive contact book layout | Visual system and responsive interface. |
| 4 | e66c9be | feat: save and search contacts in browser storage | CRUD foundation, search, validation, and local saving. |
| 5 | 6cc2454 | feat: add editing favorites groups and data export | Edit, favorites, groups, counters, and export. |
| 6 | 38b0973 | fix: keep the layout offline and anchor mobile artwork | Offline behavior and narrow-screen layout correction. |
| 7 | 579469e | fix: remove remote font requests for offline use | Remove remote font dependency. |
| 8 | a15927e | feat: restore contacts from validated JSON backups | Validated versioned backup restoration. |
| 9 | b88f67b | docs: add final report and commit journal | Initial report and commit journal. |
| 10 | fcc91f8 | docs: record public GitHub release | Public repository details and release documentation. |
| 11 | 3641f98 | docs: add comprehensive project report | Expanded the report and added its first formatted PDF. |
| 12 | 801139a | docs: personalize project report details | Added the supplied academic details and regenerated the PDF. |
| 13 | f2bcc0b | docs: add Bennett-themed project presentation | Added a logo-branded PowerPoint, later removed from the current project files. |
| 14 | 35b9188 | docs: replace presentation with professional Word report | Added this editable Word report and removed the PowerPoint from the current project files. |
| 15 | current | docs: remove cover details column | Reworked the cover details as a single-column list while retaining each field label. |

### 6.3 Commands for review

    git status
    git log --oneline --stat
    git show --stat HEAD
    git remote -v

The first command checks the working tree and branch relationship. The second lists commits newest first and summarizes files and line changes. git show --stat HEAD summarizes the latest commit, while git remote -v shows configured remote URLs. GitHub’s repository page also provides a commit-history link above the file list [3].

### 6.4 Repository

- Public repository: [https://github.com/udeeiee/contact-book](https://github.com/udeeiee/contact-book)
- Commit history: [https://github.com/udeeiee/contact-book/commits/main/](https://github.com/udeeiee/contact-book/commits/main/)
## 7. Validation plan

The repository does not contain an automated test suite. The following manual acceptance checks are a demonstration plan, not a claim of automated or independently recorded test results.

| Check | Action | Expected result |
|---|---|---|
| V-01 | Open the app in a modern browser. | Directory loads and shows its empty state or previously saved contacts. |
| V-02 | Submit without a name or phone. | The form gives visible validation feedback and does not save a record. |
| V-03 | Enter a phone with fewer than seven digits. | The form requests a valid-length phone number. |
| V-04 | Add a valid contact with an optional email and note. | A card appears and summary counts update. |
| V-05 | Search by a name, email, phone, group, or note. | Only matching contacts are shown. |
| V-06 | Select each group filter and toggle a favorite. | The visible list and favorite counter update; records remain stored. |
| V-07 | Edit then remove a contact. | The edited details persist; deletion requires confirmation. |
| V-08 | Refresh the page on the same origin/profile. | Saved contacts are loaded again. |
| V-09 | Export a backup, then import it. | A JSON backup downloads; import validates it and requests replacement confirmation. |
| V-10 | Import a malformed, unsupported, or oversized backup. | The app rejects the file and keeps the existing list. |
| V-11 | Run git status after report changes are committed. | The working tree is clean and the branch is synchronized after push. |

## 8. Results, limitations, and future scope

### 8.1 Delivered result

The repository contains the browser application, setup documentation, commit journal, Markdown report, formatted PDF, and this editable Word report. The implemented feature set covers contact CRUD, search, group filtering, favorite status, counters, browser storage, JSON backup export, and validated restore. The current project files do not include the PowerPoint; its earlier addition and replacement are recorded in Git history. The public repository makes the source and commit history available for review.

### 8.2 Limitations

- Records belong to the browser profile and origin where they were saved; they do not synchronize between devices.
- Local storage is not a cloud database and the app does not encrypt records. Users should avoid entering highly sensitive information on a shared device.
- Browser policies and file-URL handling can affect local storage; a local web server is recommended for reliable demonstrations [1].
- Import replaces the current list after confirmation; it does not merge records.
- There is no automated test suite, back-end service, account system, or production deployment pipeline.

### 8.3 Future scope

Possible enhancements include merge-aware imports, vCard/CSV support, optional encrypted synchronization, improved duplicate detection, automated unit and browser tests, and a formal keyboard/screen-reader accessibility review. Any synchronization feature would require an explicit server design and privacy/security controls.

## 9. Conclusion

Contact Book combines a practical browser-based directory with a visible version-control workflow. The application demonstrates CRUD operations, validation, responsive presentation, local data persistence, and JSON backup handling. Its 15-commit history records application development, publication, report updates, and delivery of this editable Word report. The public GitHub repository supports review of the source and its development history.

## 10. References

1. MDN Web Docs, “Window: localStorage property,” https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage (accessed 26 November 2026). Used for browser-origin persistence and the file-URL compatibility caveat.
2. Git documentation, “git-commit,” https://git-scm.com/docs/git-commit (accessed 26 November 2026). Used for the definition of a commit as a recorded repository change.
3. GitHub Docs, “Troubleshooting commits,” https://docs.github.com/en/pull-requests/how-tos/commit-changes/troubleshooting-commits (accessed 26 November 2026). Used for finding repository commit history and opening a commit’s details.
4. WHATWG, “HTML Standard: input,” https://html.spec.whatwg.org/multipage/input.html (accessed 26 November 2026). Used for native form input types and constraints.
5. Contact Book source repository, https://github.com/udeeiee/contact-book (accessed 26 November 2026). Primary source for the project files and public history.

## 11. Appendices

### Appendix A. Run the project

1. In VS Code, choose **File → Open Folder** and open the repository folder.
2. Open **Terminal → New Terminal**. From the repository root, start a local static server with:

       python -m http.server 8000

3. Open http://localhost:8000 in a browser. If Python is unavailable, use VS Code Live Server if installed.
4. Use fictional contact details in a demonstration. Refresh to demonstrate persistence on the same browser origin.
5. Stop the server with Ctrl+C in the terminal.

### Appendix B. Demonstration sequence

1. Point out the app title, contact total, favorite total, and groups in use.
2. Add a fictional contact with a valid name and phone number.
3. Find it using search, filter by group, and mark it as a favorite.
4. Edit its note and explain that the card and counters refresh.
5. Export the JSON backup. If time allows, remove the fictional contact and restore the backup.
6. In VS Code’s terminal, show git status and git log --oneline --stat.
7. Open the public GitHub Commits page and click a commit to display its changed-file summary.

### Appendix C. Glossary

- **CRUD:** Create, Read, Update, Delete.
- **Commit:** A named snapshot of staged changes in Git.
- **Working tree:** The checked-out project files and any edits not yet committed.
- **Local storage:** Browser key/value storage that persists for an origin and profile; it is separate from a GitHub repository.
- **Remote:** A named URL for another copy of a Git repository; this project uses origin for GitHub.
- **JSON:** JavaScript Object Notation, a text format used for the backup file.
