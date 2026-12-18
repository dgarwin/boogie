# Boogie in Bethesda — website

A static site for **Boogie in Bethesda's West Coast Swing Tuesday Nights**. It is plain HTML, CSS and JavaScript with no build step.

```
index.html        page layout (home + week detail view)
css/style.css     retro neon / disco theme
js/data.js        ALL the content — edit this each month
js/app.js         renders the schedule, "This Tuesday" card, week pages
assets/logo.svg   neon Boogie logo (recreated; swap in the original if you have it)
assets/img/       banners pulled from the monthly emails
```

## Updating each month

Everything lives in `js/data.js`:

1. **New month:** add an entry to `months` with the series start and end dates, a theme color, an optional banner image, and the Partiful leader/follower links. Use `register: null` until the links exist.
2. **New Tuesdays:** add one entry per week to `weeks`. Copy an existing week and change the date, teachers and DJs. Optional fields are `theme` (party name), `highlight`, `link` and `banner`.
3. **Lineup not known yet:** use `{ date, month, week, tba: true, note }`. It shows "Lineup coming soon".
4. **Banner at the top:** edit `announcement`. Set it to `null` to hide it.

The "This Tuesday" card picks the next upcoming Tuesday on its own.
Each week has a shareable link: `index.html#/week/2026-12-22`.

## Preview locally

Open `index.html` in a browser, or run `python3 -m http.server` and go to http://localhost:8000.

## Branches & publishing

- `main` — day-to-day edits (update `js/data.js` here).
- `prod` — what's live. GitHub Pages serves this branch.

To publish, bring `prod` up to `main`:

```sh
git checkout prod && git merge --ff-only main && git push origin prod
```

(or open a pull request from `main` into `prod` on GitHub and merge it).

One-time setup: Repo → Settings → Pages → Source "Deploy from a branch" → Branch `prod`, folder `/ (root)` → Save.
The site is then at https://dgarwin.github.io/boogie/
