# Virtual Grid Project

## Overview
A high-performance virtualized data grid built with React that efficiently renders 1,000,000 rows using virtualization.

## Features
- Handles 1M rows without performance lag
- Virtual scrolling (renders only visible rows)
- Search by merchant
- Filter options: Completed / Pending
- Clear filters
- Sticky table header
- FPS & rendered rows debug panel
- Docker container support

## Tech Stack
- React (Vite)
- JavaScript
- CSS Grid
- Docker + Nginx

## Running Locally
```bash
npm install
npm run dev

Open:

http://localhost:5173
Running with Docker
docker-compose up

Open:

http://localhost:8080
Performance

Dataset: 1,000,000 rows

Rendered rows at a time: ~25–50

FPS monitor included


---

## 2️⃣ Push the Project to GitHub
From your project folder:

```bash
git init
git add .
git commit -m "Virtualized grid project with Docker support"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
3️⃣ Verify Required Files

Your repository should contain:

frontend/
src/
  App.jsx
  App.css
Dockerfile
docker-compose.yml
package.json
vite.config.js
README.md
4️⃣ Submission

When they test your project, they should only run:

docker-compose up

Then open:

http://localhost:8080
5️⃣ Final Check (very important)

Before submitting:

Scroll fast → grid should stay smooth

Search → filters results

Completed/Pending buttons work

Clear button resets filters

Docker UI matches dev UI