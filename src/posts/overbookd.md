---
title: Overbookd
date: 2017 – 2018 · Rebuilt 2026
image: /OVERBOOKD-ArticleBg.png
---

Overbookd was my first web app: a real-time project manager for teams, with projects, goals, prioritised tasks and a chat on every task. I built it at 17–18, straight out of high school and before AI coding tools existed. My partner Julian O'Hayon designed it and I was the solo developer. We launched a public beta in 2017 and shut it down in late 2018.

In 2026 I brought it back to life. The original code now runs locally again and is public on GitHub, alongside an honest audit of how it holds up. **[View the repo →](https://github.com/OfficialTomJ/overbookd-2017)**

![Two browser windows staying in sync in real time](/overbookd-live-sync.gif)

## What it did

- Live sync between users: a task added in one window appears in every other window instantly.
- Online, idle and offline presence, using Firebase `onDisconnect()` and an idle timer.
- Invites by email and by share link.
- Chat on every task, with unread counts and email alerts for offline teammates ([see the demo](https://github.com/OfficialTomJ/overbookd-2017/blob/main/docs/demo/task-chat.gif)).
- Drag-to-reorder, priority "flames", a Roadmap timeline and a guided first-run tour.

![Overbookd goals and tasks](/OverbookdArticle-1.png)

## The 2017 stack

jQuery, Bootstrap, Sass and Firebase, with a small PHP script for email. Firebase was the right call for a solo developer: auth, a real-time database and file storage with no backend to run. The code used it properly, with `child_added`, `child_changed` and `child_removed` listeners and storage upload progress.

## Rebuilding it in 2026

The Firebase projects were deleted when the beta shut down, so the app could not run. Rather than rewrite roughly 260 Firebase calls, I replaced Firebase underneath the app and left the 2017 front end almost untouched.

- **A drop-in SDK.** The old CDN script tag now points to a local stand-in that implements the parts of the Firebase 3/4 API the app uses: auth, `ref`/`set`/`update`/`push`/`transaction`, `on`/`once` listeners, push-ID ordering, `onDisconnect` and storage progress events.
- **Firebase's quirks, kept.** Arrays are stored as index-keyed objects, `null` deletes, and local writes fire listeners before the server confirms, because the original code depends on all three.
- **A tiny backend.** An Express server bound to `127.0.0.1` handles writes over `fetch()` and pushes live updates with server-sent events.
- **Zero-setup storage.** Data lives in NeDB, an embedded database with the MongoDB API, so anyone can clone the repo and run `npm start` without installing a database server.

The rebuild only re-pointed script tags and fixed two bugs in the original code. The server and the Firebase stand-in were built with Claude; everything in the app itself is the hand-written 2017–18 code.

## Auditing my own code

I reviewed the code against what a professional would have written in 2017, not against today's tools. **[Read the full audit →](https://github.com/OfficialTomJ/overbookd-2017/blob/main/docs/AUDIT.md)**

- **Held up:** the product and design process (business plan, wireframes and full mockups before any code) and the feature ambition. Real-time presence, built solo, was something many working developers had never shipped.
- **Didn't:** one 5,309-line file of 111 global functions; app state stored in element IDs (`'#card' + a + b`, which collides once numbers reach double digits); and count-based keys that race when two people add at once, where Firebase's `push()` would have been collision-free.
- **Security:** a stored XSS in task chat, credentials in source and an open mail relay. All are documented in the audit, and the secrets were removed before publishing.

Looking back, the soft-delete flags and the Firefox block were workarounds I invented for problems my own design created. Spotting a problem and working around it is the skill that carried into my software engineering career; modules, tests, version control and security reviews are what I've added since.

![Overbookd brand showcase](/OverbookdArticle-3.jpg)

**Credits:** Julian O'Hayon, product and UI/UX design · Thomas Johnston, development.
