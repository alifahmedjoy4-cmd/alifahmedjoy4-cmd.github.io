# MBSTU ICT — Course Portfolio

A course portfolio website by an MBSTU ICT student. It currently ships one
full course — **Object Oriented Pattern and Design** (10 modules, Java
examples) — plus placeholder pages for five more courses that can be filled
in later.

Live structure:

```
index.html                     → homepage / course catalog
dept-info.html                 → ICT department info (currently "Coming Soon")
css/style.css                  → all styling
js/script.js                   → copy-code button, sidebar active-link highlighting
assets/ict-logo.svg            → placeholder department logo (swap this file)
courses/oop/index.html         → OOP course overview
courses/oop/module-XX-*.html   → the 10 OOP modules
courses/communication-engineering/index.html   → "Coming Soon" stub
courses/operating-system/index.html            → "Coming Soon" stub
courses/microprocessor/index.html              → "Coming Soon" stub
courses/fourier-mathematics/index.html         → "Coming Soon" stub
courses/accounting/index.html                  → "Coming Soon" stub
```

## Deploy on GitHub Pages

1. Create a new repository on GitHub (e.g. `mbstu-ict-courses`, or
   `alifahmedjoy4-cmd.github.io` if you want it at the root of your GitHub
   Pages user site).
2. Push everything in this folder to that repository:
   ```bash
   git init
   git add .
   git commit -m "Initial course portfolio"
   git branch -M main
   git remote add origin https://github.com/alifahmedjoy4-cmd/<repo-name>.git
   git push -u origin main
   ```
3. In the repo, go to **Settings → Pages**, set **Source** to the `main`
   branch and `/ (root)` folder, then save.
4. Your site will be live at:
   - `https://alifahmedjoy4-cmd.github.io/<repo-name>/` (project repo), or
   - `https://alifahmedjoy4-cmd.github.io/` (if the repo is named
     `alifahmedjoy4-cmd.github.io`).

No build step is needed — it's plain HTML/CSS/JS.

## How to update things later

**Real ICT department logo** — replace `assets/ict-logo.svg` with the real
logo file (keep the same filename, or update the `src="assets/ict-logo.svg"`
references across the HTML files if you rename it).

**ICT department info page** — open `dept-info.html` and replace the content
inside `<section class="stub">…</section>` with the real information.

**Fill in a new course** (e.g. Operating System) — open
`courses/operating-system/index.html`. You can either write the content
directly on that page, or copy the pattern used by the OOP course: turn it
into a hub page with a file-tree sidebar linking to individual module pages
(copy `courses/oop/index.html` and a `module-XX-*.html` file as a starting
template, then adjust the relative links).

**Add an entirely new course** — duplicate one of the `courses/<slug>/`
folders, update its content, and add a new class-card block to the course
grid in the homepage `index.html` (copy one of the existing
`<a class="class-card">…</a>` blocks).
