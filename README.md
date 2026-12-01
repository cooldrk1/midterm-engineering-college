# Engineering College — Multi-Page Website

Responsive static website built with HTML5, CSS3, Bootstrap 5, and vanilla JavaScript.

## Pages
- Home — index.html
- About & Programs — about.html
- Admissions — admissions.html
- Student Life — student-life.html
- Contact — contact.html
- Registration — registration.html

## Features
- Shared responsive fixed navigation and active page state; the mobile menu closes with Escape or when focus leaves it
- Mobile-first layout, skip link, semantic landmarks, and visible keyboard focus that is never hidden behind the fixed navbar
- Program and student-life category filters
- Accessible client-side validation for the registration and contact forms: error summary, errors linked to fields with `aria-describedby`/`aria-invalid`, and specific error messages
- Responsive custom CSS and reduced-motion support

## Limitations
Forms are demonstrations only: they do not send or store submissions. Do not enter real passwords or sensitive personal information. Institutional contacts, program details, events, and fees are illustrative and should be verified before official use.

## Credits
Bootstrap 5.3.3 via jsDelivr CDN. No third-party photos or downloaded media.

## Run locally
Open index.html in a browser or use VS Code Live Server.

## GitHub Pages
In repository Settings → Pages, select Deploy from a branch, choose main and /(root), then Save. After publishing, add the Live URL here.

## Skills comparison
This repository publishes two versions of the site so the effect of the AI skills can be compared:

- Comparison page: [https://cooldrk1.github.io/midterm-engineering-college/comparison/](https://cooldrk1.github.io/midterm-engineering-college/comparison/)
- Without skills (original): [https://cooldrk1.github.io/midterm-engineering-college/comparison/without-skills/](https://cooldrk1.github.io/midterm-engineering-college/comparison/without-skills/)
- With skills (improved, also the main site): [https://cooldrk1.github.io/midterm-engineering-college/comparison/with-skills/](https://cooldrk1.github.io/midterm-engineering-college/comparison/with-skills/)

`frontend-design` was used for the audit and the design plan; `forms` and `keyboard` were used to implement the changes. See [docs/skills.md](docs/skills.md).

## Project map
HTML pages are in the repository root; shared styles are in css/style.css and JavaScript is in js/script.js. The `comparison/` folder holds the landing page and the two self-contained versions (`without-skills/`, `with-skills/`).

Agent skills (`frontend-design`, `forms`, `keyboard`) are in `.claude/skills/`, read by Claude Code, with an identical copy in `.agents/skills/`. How they were used, what changed, and how it was tested is documented in [docs/skills.md](docs/skills.md).
