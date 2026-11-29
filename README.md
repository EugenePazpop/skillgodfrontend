# SkillGod

**SkillGod** is a browser-based platform for practicing career skills through short, practical challenges. Work on CVs, business emails, reports, presentations, communication, and negotiation at your own pace.

The interface is available in Ukrainian and English, with light and dark themes.

## Features

- Practice challenges for job search and workplace skills
- Generate new missions with AI, choosing a skill area and difficulty
- Import and share challenges as JSON files
- Switch the interface language and color theme
- Save your progress in the browser

## Run locally

No build step is required. Download or clone the repository, then open `index.html` in a browser. For the best results, serve the folder with a local web server, such as VS Code Live Server.

AI mission generation uses the backend configured in `config.js`. If you use a different backend, update `BACKEND_URL` there. Keep API keys on the server; do not put private keys in frontend files.

## Project files

| File | Purpose |
| --- | --- |
| `index.html` | App layout and page structure |
| `styles.css` | Styling, themes, and responsive layout |
| `app.js` | Challenge interactions and app behavior |
| `config.js` | Backend connection and AI settings |
| `logo-*`, `favicon.png` | Brand images and browser icon |

## Built with

HTML, CSS, and vanilla JavaScript.
