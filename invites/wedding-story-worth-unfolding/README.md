# Interactive Wedding Invitation — A Story Worth Unfolding

A wedding invitation that behaves like the printed thing. A lace ribbon settles across the card, a wax seal presses down, the cover opens,
and the couple's story unfolds as you scroll.

**[Open the invitation](https://anonc0d3rb.github.io/arkum-interactive-invites/invites/wedding-story-worth-unfolding/)**, best on a phone.

> **Showcase disclaimer.** Amara & Julian, their story, Witolien Manor and the wedding date are
> fictional. The RSVP is a demonstration: it sends nothing, and keeps only a small receipt (first
> name, attendance, guest count) in your own browser.

## Project overview

Most digital invitations are a web page of event details. This one is built around a physical
metaphor instead: every section is a piece of stationery on a dark table, from an ivory letter to a
printed card, black evening paper, a taped album page and a reply card. Guests discover the story
first and the practical details when they need them.

It was designed and built by Arkum Digital as a studio showcase, and structured so that a real
wedding can replace the fiction by editing one content file.

## Features

- **Animated opening.** A lace ribbon travels in on a damped spring whose velocity drives its lift,
  shadow and flutter. A wax seal presses down, the cover turns on its hinge in 3D, and the inside
  page grows into the story. Tap, scroll or press Enter; a second tap skips ahead.
- **Scroll-driven storytelling.** Two pinned scenes, handwritten titles, masked images, ornaments
  that draw on, a timeline that inks itself, a gold frame that traces its contents, and parallax.
- **Wedding timeline** from first hello to proposal, with years counted back from the wedding date.
- **Photo album.** A lead portrait, a taped album page and a loose print.
- **Ceremony, evening programme, dress code, venue and guest information**, with detail modules that
  switch on or off.
- **Live countdown** that handles past and malformed dates.
- **Calendar.** A Google Calendar link and a generated `.ics` file for Apple Calendar and others.
- **RSVP demonstration.** Accept or decline, validation, guest count, dietary needs, a message,
  confirmation, and the option to change a reply.
- **Mobile first**, from 320 px phones to 1920 px desktops, with motion scaled for small screens.
- **Accessibility.** Keyboard operation, focus handed into the story, labelled fields, WCAG AA text
  contrast on small labels, 44 px touch targets, and a full `prefers-reduced-motion` path.

## Technology

HTML, CSS and vanilla JavaScript as native ES modules. There is no framework, runtime dependency or
build step. Notable platform features: CSS masks, container query units, `clip-path`, 3D transforms,
sticky positioning, IntersectionObserver and ResizeObserver. Python (Pillow, NumPy, SciPy) prepares
the artwork. No analytics, cookies or third-party requests.

## Structure

```text
index.html              page shell, metadata and link previews
css/tokens.css          colours, type scale, spacing, easing, font files
css/*.css               base, opening, sections, rsvp, motion
js/content/wedding.js   everything a guest reads
js/config.js            map link, RSVP adapter, calendar reminder
js/main.js              composition root
js/sections/            one template per section
js/motion/              opening sequence, scroll engine, gold frames
js/features/            countdown, calendar, navigation
js/rsvp/                state, validation, adapters, view
js/lib/                 templating, dates, tokens, animation helpers
assets/                 illustrations, photos, fonts, link-preview image
CREDITS.md              asset sources and licences
```

## Local development

There is nothing to install. From the repository root:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000/invites/wedding-story-worth-unfolding/>. A server is required
because browsers do not load ES modules from disk.

| Address | Purpose |
| --- | --- |
| `?open` | Skip the opening |
| `?reduced` | Preview the reduced-motion version |
| `#rsvp` (any section id) | Open directly at a section |

## Production build

The source is the production build. Copy this folder to any static host, or push it to GitHub Pages.
All paths are relative, so it runs from any sub-folder. When the address changes, update the
`canonical`, `og:url`, `og:image` and `twitter:image` tags in `index.html`.

## Customisation

| To change | Edit |
| --- | --- |
| Names | `couple` in `js/content/wedding.js`. Copy uses `{first}`, `{second}` and `{couple}`, so names are typed once, and the lettering scales to their length |
| Date and times | `event`. The weekday, countdown, calendar entries, story years and RSVP deadline all follow. Set `rollForward: false` for a real wedding |
| Story | `story.milestones` |
| Venue and map | `venue` for the names, `venue.mapUrl` in `js/config.js` for the link |
| Wedding schedule | `celebration.programme` |
| Guest information | `details.items`: edit, reorder, add, or set `enabled: false` |
| Images | `memories` and `celebration.photo`. Use a plain path, or add responsive sizes to `js/generated/photo-sizes.js` |
| Colours and type | `css/tokens.css` |
| RSVP wording and limits | `rsvp` (deadline, guest limit, dietary options) |
| RSVP delivery | `js/config.js`: set `adapter: 'http'` and an `endpoint`. The contract is in `js/rsvp/adapters.js` |
| Page title and previews | `index.html` |

For a real wedding, also set `farewell.disclaimer` to `null`. The demo note disappears by itself
once the RSVP has a real endpoint.

`rollForward` keeps this showcase current: when the date passes, it moves on by 52 weeks, keeping
the same weekday and season.

## Credits

Photography by [Brooke Balentine](https://unsplash.com/@brookebalentine) and
[Nahima Aparicio](https://unsplash.com/@nahimaaparicio) on Unsplash. Full sources and licences are in
[CREDITS.md](CREDITS.md).
