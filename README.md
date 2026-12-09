# sushyanthsridhar.github.io/my-website

Personal research portfolio of Sushyanth Sridhar. Plain HTML, CSS and JavaScript with no build step, served by GitHub Pages.

## Edit content
All text lives in `assets/js/data.js`. Add a project by copying an entry inside a cluster's `projects` list; cards sort newest-first by the `sort` field (`YYYY-MM`). Add links with any of `doi`, `pdf`, `github`, `web`, `press` and the matching icon appears.

## Preview locally
```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Files
- `index.html` – page shell (sidebar, top bar, fonts)
- `assets/css/style.css` – sci-fi theme and responsive layout
- `assets/js/data.js` – all content
- `assets/js/app.js` – renders pages from the data (hash routes like `#/research/ml`)
- `assets/img/` – images
