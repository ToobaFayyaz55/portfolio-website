# Portfolio website

Personal portfolio of Tooba Fayyaz, Software Engineer. Live at <https://toobafayyaz55.github.io/portfolio-website/>.

It covers QA first, then AI, software development and blockchain. Every project is labelled as solo, team or contribution.

## Add or change content

Everything that changes often is in **`content.js`**: projects, experience and skills.

1. Put any screenshot in `assets/img` and any demo video in `assets/video`.
2. Open `content.js`, copy a template from the top, paste it into the list and fill it in.
3. Open `index.html` to check it. If something is mistyped, the page says so.
4. Run `publish.bat`.

To remove something, delete its block. To reorder, move its block. The introduction, about text and contact links are in `index.html`.

## Built with

Plain HTML, CSS and JavaScript. There is no build step and no external dependency. Fonts (Gabarito and Figtree, SIL Open Font License) are stored in `assets/fonts`.

## Run locally

Open `index.html` in a browser, or serve the folder:

```
python -m http.server 8000
```

Then visit <http://localhost:8000>.

## Structure

```
content.js          Projects, experience and skills (edit this)
index.html          Page structure, introduction, about and contact
assets/css          Styles
assets/js           Page builder, menu and demo player
assets/img          Screenshots and icons
assets/video        Short, silent project demos
publish.bat         Commit and push helper for Windows
```

## Publish

Run `publish.bat`. It shows the changes, asks for a commit message (leave it blank to cancel) and never force-pushes. GitHub Pages updates after the push.
