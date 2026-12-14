# Elijah Buckwalter · Personal Website

A static, dependency-free personal site (plain HTML, CSS and JS). Two views, switched by URL hash:

- `index.html#about` — home: bio, research interests, experience, publications
- `index.html#work` — projects, presentations, photos

## Structure

```
.
├── index.html            # both views (About, Work & Projects)
├── css/style.css         # default plain academic look
├── css/ruin.css          # the "✨ Ruin Everything" look
├── js/main.js            # hash router (#about / #work), nav highlight, footer year
├── assets/images/        # photos (columbus-skyline, hocking-hills, skiing)
├── .nojekyll             # lets GitHub Pages serve the files as-is
└── README.md
```

## Preview locally

Open `index.html` in a browser, or serve the folder:

```
python -m http.server 8000
```

then visit http://localhost:8000.

## Updating content

All content lives in `index.html`. Search for the comment/section you need:

| To update | Where |
|---|---|
| Bio, interests, stats | `#v-about`, first `<section>` |
| Experience timeline | `#v-about`, `<ul class="tl">` — copy an `<li>` and edit |
| Publications | `#v-about`, `<ul class="pubs">` — copy an `<li class="card">` |
| Projects | `#v-work`, inside the matching `<div class="proj">` — copy an `<article class="card">` |
| Presentations | `#v-work`, `<ul class="talks">` — copy an `<li>` |
| Photos | replace files in `assets/images/` (keep names, or update the paths in `index.html` and `css/ruin.css`) |
| Colors / fonts | `:root` variables at the top of `css/style.css` and `css/ruin.css` |

Keep photos under ~500 KB each (resize to ~1800 px wide for the hero, ~900 px for others).

## Deploying with GitHub Pages

1. Push this folder to a GitHub repo (for a root site, name it `<username>.github.io`).
2. Repo **Settings → Pages → Build and deployment → Deploy from a branch**, branch `main`, folder `/ (root)`.
3. Changes pushed to `main` go live automatically.

## Suggested workflow

```
git add -A
git commit -m "Add <project/publication>"
git push
```

## Theme

Dark mode is the default. The toggle in the nav switches to light and remembers the choice in `localStorage`. To change the default, edit the `||'dark'` fallbacks in the `<head>` script of `index.html`.
