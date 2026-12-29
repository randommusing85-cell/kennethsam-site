# kennethsam.com

Personal site. Plain HTML and CSS — no build step, no dependencies, no framework.

## Structure

```
index.html      Home
work.html       Projects, filterable by discipline
now.html        What I'm currently building
learn.html      Free courses: Everyday AI and Cybersecurity Academy
about.html      Bio and skills
resume.html     Experience and education
contact.html    Contact details and form
everyday-ai/    Everyday AI, eight courses (start.html is the way in)
cybersecurity/  Cybersecurity Academy
styles.css      Shared stylesheet
assets/         Portrait, avatar, favicon
og-image.jpg    1200x630 social preview
sitemap.xml     Submitted to Google Search Console
robots.txt
```

Each page is a real URL with its own `<title>`, meta description, canonical tag
and a single `<h1>`. That matters: search engines rank pages, not sites, so six
pages can target six different sets of terms where one page could only target
one.

## Deploy

Pushes to `master` publish automatically via GitHub Pages.

```sh
git add -A && git commit -m "Update site" && git push
```

## Editing

Content is static HTML — what you see in the file is what ships, and what
crawlers see. There is no templating layer and nothing is generated at runtime.

| To change | Edit |
|---|---|
| A project | Its `<article class="card">` or `<a class="card">` in `work.html` |
| Homepage featured projects | The three cards in `#featured` in `index.html` |
| Now page | `.now-row` blocks in `now.html` (and `#now-preview` in `index.html`) |
| Resume | `.cv-row` blocks in `resume.html` |
| Search/social preview text | The `<title>` and `<meta name="description">` on that page |
| Anything visual | `styles.css` |

### Adding a project

Copy an existing card in `work.html` and set `data-cat` to one of: `ai`, `eng`,
`data`, `games`, `writing`. The filter buttons work off that attribute, so a new
card is picked up automatically.

Cards with an `href` render as links with an ↗ marker; cards without one are
plain `<article>` elements.

### A note on the nav

The nav is real `<a>` links, not JavaScript. Add a page by creating the file,
adding it to the nav in **all** pages, and adding a `<url>` entry to
`sitemap.xml`.

## JavaScript

One function, on `work.html` only, which toggles card visibility for the
filters. Everything else — every page, every project, every link — works with
JavaScript disabled.

## SEO notes

- JSON-LD `Person` schema lives in `index.html`, with `sameAs` links to GitHub,
  LinkedIn and the Amazon author listing. Keep those current; it's how search engines
  connect the profiles to one identity.
- After adding pages, resubmit `sitemap.xml` in Google Search Console.
- The highest-value thing that isn't in this repo: inbound links. LinkedIn,
  GitHub profile and Amazon author bios should all point here.
