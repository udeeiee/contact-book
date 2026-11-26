# Project Report: Contact Book

**Subject:** Version Control Using Git and GitHub  
**Project type:** Individual  
**Student name:** ______________________________  
**Student ID:** _________________________________

## 1. Abstract

Contact Book is a small web app that helps a person keep contact details in one place. A user can add, find, edit, group, favorite, remove, export, and restore contacts. The app uses HTML, CSS, and JavaScript, and stores its data in the browser's local storage. Git records the development in ten focused commits. The public GitHub repository is available at https://github.com/udeeiee/contact-book.

## 2. Problem statement

Contact details can be scattered across notes and messages, making a person difficult to find and small details easy to forget. This project creates one searchable directory and demonstrates how Git can record the development of a software project over time.

## 3. Objectives

- Build a usable contact directory that runs in a web browser.
- Implement create, read, update, and delete operations for contacts.
- Organize contacts by group and favorite status.
- Save data between visits and support a portable JSON backup.
- Use Git commits to record separate stages of individual project work.
- Publish the repository on GitHub and make the commit history available for review.

## 4. Features

1. **Add a contact:** Save a name and phone number, plus optional email and notes.
2. **View and search:** Browse the directory or search names, numbers, emails, groups, and notes.
3. **Edit and remove:** Correct a saved contact or remove it after confirmation.
4. **Organize:** Use Friend, Family, Work, and Other groups; mark important people as favorites.
5. **See a summary:** View total contacts, favorites, and the number of groups in use.
6. **Back up and restore:** Download contacts as JSON and restore them from a validated app backup.
7. **Use on different screens:** The page adjusts to desktop, tablet, and mobile widths.

## 5. Tools and requirements

- **HTML:** semantic page structure, contact form, and accessible controls.
- **CSS:** layout, colors, responsive breakpoints, focus styles, and reduced-motion support.
- **JavaScript:** contact operations, validation, filtering, browser storage, and JSON import/export.
- **Git:** local version control and commit history.
- **GitHub:** public remote repository hosting for the app and its complete history.
- **Browser:** a current desktop or mobile browser. No package installation or server is required.

## 6. How the app works

The page loads contact records from browser local storage when it opens. Each record has an ID, name, phone number, email, group, notes, favorite status, and creation date. When a user makes a change, the updated contact list is saved back to local storage. Search and group filters narrow the visible cards without removing records. Export creates a JSON file; import checks the file format and each record, then asks the user to confirm before replacing the current list.

The data belongs to the browser profile on the device where it was entered. The app has no account, server, or cloud sync.

## 7. Git and GitHub workflow

The public repository is [udeeiee/contact-book](https://github.com/udeeiee/contact-book). The local `main` branch tracks `origin/main`, and the app, report, and commit history have been pushed there.

The project history has **ten commits**. Each commit records a specific project step with a short message. The sequence starts with setup, adds the interface and styling, implements contact features, completes backup handling, and records the published project. To review it, run:

```bash
git log --oneline
```

For a later change, stage the related file, commit it with a clear message, then run `git push` to publish the new commit.
## 8. Demonstration plan

1. Open `index.html` and point out the total, favorite, and group counters.
2. Add a fictional contact such as “Alex Morgan,” using `+1 555 010 2040` and `alex@example.com`.
3. Search by name, then try the Friend or Work group filter.
4. Mark the contact as a favorite, edit the note, and show the counter update.
5. Export a backup, remove the contact, and import the saved file to restore it.
6. Show `git log --oneline` and explain how each commit records a stage of the work.

## 9. Limitations and future improvements

Contacts are stored in one browser profile and are not synchronized between devices. The JSON backup can be moved manually; the project does not have cloud sync, user accounts, or encrypted storage. Possible future improvements include optional device-to-device synchronization and importing contacts from common address-book formats.

## 10. Conclusion

Contact Book combines a practical contact directory with a reviewable Git history. The project demonstrates core contact-management operations, browser storage, responsive design, backup handling, and incremental version control. The public GitHub repository makes both the finished app and the sequence of commits available for review.

## 11. Viva questions and short answers

**1. What is Git?**  
Git is a version-control system that records changes to project files and lets a developer review earlier versions.

**2. What is GitHub?**  
GitHub is an online service that hosts Git repositories so people can access and review the project remotely.

**3. What is a commit?**  
A commit is a named snapshot of staged changes. Its message summarizes the work recorded in that snapshot.

**4. How can you check the commit history?**  
Run `git log --oneline` in the project folder, or open the **Commits** page at https://github.com/udeeiee/contact-book.

**5. How does the app remember contacts?**  
It saves the contact list in browser local storage and reads it again when the page opens.

**6. How can the project be published to GitHub?**  
Create an empty GitHub repository, add its URL as the local `origin` remote, then push the `main` branch.
