# kennethsam.com

Personal site. Single self-contained `index.html` — no build step, no dependencies.

## Deploy

Pushes to `main` publish automatically via GitHub Pages.

```sh
git add -A && git commit -m "Update site" && git push
```

## Editing

Content lives in JS arrays near the bottom of `index.html`:

| Array | Controls |
|---|---|
| `PROJECTS` | Work page cards. `cat` must be one of: `ai`, `eng`, `data`, `games`, `writing` |
| `NOW` | The Now page. `s` is `wip`, `live` or `soon`; `p` is a 0-100 progress bar |
| `CV` / `EDU` | Resume page |
| `POSTS` | Blog page |
| `FEATURED` | The three homepage cards, matched by project title |

Images are inlined as base64, so the file is portable but large. If it gets
unwieldy, move images to an `assets/` folder and switch to relative paths.
