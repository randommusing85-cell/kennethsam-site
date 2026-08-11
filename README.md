# kennethsam.com

Personal site. A single self-contained `index.html` — no build step, no
dependencies, no framework.

## Deploy

Pushes to `master` publish automatically via GitHub Pages.

```sh
git add -A && git commit -m "Update site" && git push
```

## Editing

All content is **static HTML**. There is no templating layer and no data file —
what you see in `index.html` is what ships. This is deliberate: it means the
site is fully readable by crawlers, link previewers and anything without
JavaScript.

| To change | Edit |
|---|---|
| A project | Find its `<article class="card">` or `<a class="card">` in `#workgrid` |
| Which 3 projects show on the homepage | The cards inside `#featured` |
| The Now page | `.now-row` blocks in `#nowlist` (and `#now-preview` for the homepage copies) |
| Resume | `.cv-row` blocks in `#cv` and `#edu` |
| Search/social preview text | The `<meta name="description">` tag |

### Adding a project

Copy an existing card and set `data-cat` to one of: `ai`, `eng`, `data`,
`games`, `writing`. The filter buttons in `#filters` work off that attribute,
so a new card is picked up automatically — no JS changes needed.

Cards with a `href` render as clickable links with an ↗ marker; cards without
one are plain `<article>` elements.

## JavaScript

Roughly 25 lines, doing two things only: filtering the work grid by category,
and switching between pages. If JavaScript fails, every page and every project
is still in the HTML — only filtering and nav stop working.

## Images

The portrait and avatar are inlined as base64, which keeps the file portable at
the cost of size (~200 KB). If that becomes annoying, move them to an `assets/`
folder and switch to relative paths.
