# personal-web-lab

Personal developer portfolio for Edelweiss (EdelweissNF). Plain HTML, CSS, and JavaScript. No build step, no dependencies.

## Structure
- `index.html`: page structure and SEO metadata
- `css/styles.css`: design tokens and styles
- `js/data.js`: all content (projects, skills, timeline, contact). Edit here.
- `js/render.js`: reusable components (ProjectCard, TimelineItem)
- `js/terminal.js`: interactive terminal
- `js/main.js`: navigation and scroll behavior

## Run locally
Open `index.html`, or run `python -m http.server` and visit http://localhost:8000.

## Deploy
Settings > Pages > Deploy from branch > `main` / root. Live at https://edelweissnf.github.io/personal-web-lab/