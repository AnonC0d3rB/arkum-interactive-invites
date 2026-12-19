# Arkum Digital — Interactive Invitations

Arkum Digital's interactive digital invitations, published with GitHub Pages.

Each invitation is a self-contained static site (HTML, CSS and vanilla JavaScript). There is no
build step, framework or shared runtime. Files are served exactly as committed.

## Invitations

| Invitation | Folder | Notes |
| --- | --- | --- |
| Caylin & Cole · Baby Shower | [`invites/caylin-cole-baby-shower-2026`](invites/caylin-cole-baby-shower-2026/) | Client invitation |
| Interactive Wedding Invitation: *A Story Worth Unfolding* | [`invites/wedding-story-worth-unfolding`](invites/wedding-story-worth-unfolding/) | Studio showcase, fictional couple |

Live: `https://anonc0d3rb.github.io/arkum-interactive-invites/invites/<folder>/`

## Interactive Wedding Invitation: A Story Worth Unfolding

> **Studio showcase.** The couple, venue and date are fictional, and the RSVP is a demonstration that
> sends nothing. The wedding date rolls forward by itself, so the countdown stays live.

A wedding invitation that behaves like the printed thing: a lace ribbon settles, a wax seal presses
down, the cover opens, and the couple's story unfolds as you scroll.
**[Open the invitation](https://anonc0d3rb.github.io/arkum-interactive-invites/invites/wedding-story-worth-unfolding/)**

![The story on a phone: the couple, timeline, wedding card, evening, photographs, venue, countdown and RSVP](docs/wedding-story.webp)

![Opening sequence: card, lace ribbon, wax seal, hinged cover, inside page](docs/wedding-opening.webp)

- **Physical opening:** a damped spring carries the ribbon, and its velocity drives lift, shadow and
  flutter. The cover turns on a 3D hinge and the inside page grows into the story.
- **Scroll storytelling:** pinned scenes, handwritten titles, masked photographs, self-drawing line
  work and parallax, from a single scroll loop that batches reads before writes.
- **One content file:** names, dates, story, venue, schedule and guest details live in
  `js/content/wedding.js`. Weekday, countdown, calendar entries and reply deadline are derived.
- **Demo RSVP:** validation, guest count, dietary needs and editable replies, behind an adapter ready
  for a real service.
- **Tested** at 13 viewports from 320 to 1920 px and through a full guest journey on WebKit, Chrome
  and Firefox, plus reduced-motion and keyboard runs.

![Desktop layouts: the couple, the evening programme and the photo album](docs/wedding-desktop.webp)

**Stack:** HTML · CSS · vanilla JavaScript (ES modules) · Python image tooling · GitHub Pages. No
framework, build step or third-party requests.

**Photography:** [Brooke Balentine](https://unsplash.com/@brookebalentine) and
[Nahima Aparicio](https://unsplash.com/@nahimaaparicio) on Unsplash. See the
[project README](invites/wedding-story-worth-unfolding/README.md) for customisation and
[credits](invites/wedding-story-worth-unfolding/CREDITS.md) for every asset and licence.

## Structure

```text
invites/
└── <invitation-id>/          e.g. caylin-cole-baby-shower-2026
    ├── index.html
    ├── css/
    ├── js/
    └── assets/               images, fonts, link-preview image, icons
```

- Every invitation lives in its own folder under `invites/`. Folders do not share files.
- All paths inside an invitation are **relative** (`assets/…`, `css/…`). Never start a path with
  `/`, because the site is served from a subdirectory.
- Add a new invitation by creating a new folder. Existing ones stay untouched.

## Hosting (GitHub Pages)

The repository is served straight from the `main` branch root. There is no CI pipeline.
`.nojekyll` tells Pages to serve the files exactly as they are.

An invitation is published at:

```
https://anonc0d3rb.github.io/arkum-interactive-invites/invites/<invitation-id>/
```

Link-preview tags (`og:url`, `og:image`, `twitter:image`, `canonical`) must use that absolute
URL. Messaging apps ignore relative preview images.

## Local testing

Serve the repository root, then open the invitation's path:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000/invites/<invitation-id>/`.

Test at phone widths (320–430 px, portrait and landscape), tablet (768 px) and desktop. Also
test with reduced motion switched on.

## Security

This repository is **public**. Only the finished invitation files are committed.
