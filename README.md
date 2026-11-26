# Contact Book

**Individual project · Subject: Version Control Using Git and GitHub**

A small browser-based contact book for keeping names, phone numbers, email addresses, and relationship groups in one searchable place. The project is built with HTML, CSS, and plain JavaScript so it can be opened directly without installing software or running a server.

## Run the project

1. Download or clone this repository.
2. Open `index.html` in a modern web browser.
3. Add a contact with **Add contact**. Your contacts are saved in that browser on that device.

There are no packages to install and no account is needed to use the app.

## Project goals

- Demonstrate a useful contact book with create, read, update, and delete operations.
- Practise clear, incremental commits with Git.
- Publish the completed repository to GitHub and use the commit history to show how the work developed.

## GitHub publishing guide

First create an empty repository on GitHub named `contact-book`. Do not add a README there because this project already has one. Then, from this project folder, replace `<YOUR-USERNAME>` with your GitHub username and run:

```bash
git branch -M main
git remote add origin https://github.com/<YOUR-USERNAME>/contact-book.git
git push -u origin main
```

Your local commits are already part of the project. The push publishes those commits so the instructor can review the history on GitHub.
