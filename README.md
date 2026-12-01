# The Layout Library

Thirty-two original landing-page **design systems** — each a complete, self-contained HTML template plus the **AI-ready design prompt** that regenerates its grammar for any brand.

Built on one idea, learned from studying the best template libraries: the value of a design isn't its pixels, it's its **constraints** — 2–3 colors, one display face + one body face, one metaphor, one repeating section skeleton. Every template here encodes those constraints, and its `prompt.md` spells them out so any AI coding tool (or human) can rebuild the same grammar with different tokens and copy.

**Browse the gallery online at [sidjhanji.github.io/design-templates](https://sidjhanji.github.io/design-templates/), or open [`index.html`](index.html) locally** (any static server, e.g. `python3 -m http.server`).

## The templates

| Template | Category | Grammar |
|---|---|---|
| [Neubrutalist Poster](templates/neubrutalist-poster/) | Agency & Consulting | Electric blue + cream, numbered index cards, giant tinted dividers |
| [Cinema Poster Folio](templates/cinema-poster-folio/) | Portfolio | Duotone hero, condensed caps, split-around-media headline |
| [Ticket Stub Event](templates/ticket-event/) | Events | Ticket-shaped booking card, flip-clock countdown, mono type |
| [Cinematic Fintech](templates/cinematic-fintech/) | Fintech | One metaphor (the ring), preloader-as-brand-moment, 3D flip card |
| [Script Luxury Commerce](templates/script-luxury-commerce/) | Commerce | Script-as-voice, rotating circle badge, ghosted product stage |
| [Editorial Resort](templates/editorial-resort/) | Hospitality | Serif display, hairline rules, one inverted sand section |
| [Clean SaaS OS](templates/clean-saas/) | SaaS | Ivory + one accent, in-browser product mock, bento features |
| [Stickerzine Creator](templates/stickerzine-creator/) | SaaS (youth) | Rotated sticker system, highlighter headline, purple marquee |
| [Swiss Grid Agency](templates/swiss-agency/) | Agency | Paper + ink + red-as-punctuation, inverted table rows, manifesto |
| [Terminal Devtool](templates/terminal-devtool/) | Dev tools | Typed terminal hero, syntax-color discipline, log-row console |
| [Warm Bakery](templates/warm-bakery/) | Local business | Arch photos, hard butter shadows, honest-funny microcopy |
| [Fashion Drop Editorial](templates/fashion-editorial/) | Commerce (drops) | 290px solid/outline/accent type stack, boxed live countdown |
| [Summit Conference](templates/summit-conference/) | Events | Fact-first ticker, speaker wall, unrecorded "dark stage", hot pink tier |
| [Gym Power Poster](templates/gym-poster/) | Fitness | Acid-on-black poster, LEVEL-tagged programs, inverted pricing |
| [Coach Editorial Brand](templates/coach-editorial/) | Coaching | Magazine-style personal brand, numbered services, mustard highlighter |
| [UGC Scrapbook](templates/ugc-scrapbook/) | Creator | Polaroid collage, tape + handwriting, public rate card |
| [Architect Quiet Grid](templates/architect-grid/) | Architecture | Minimal asymmetric grid, ink opinions band, project-count scarcity |
| [Real-Estate Trust Hero](templates/estate-hero/) | Real estate | Stat chips over hero seam, honest area guides, valuation mega-card |
| [NGO Documentary](templates/ngo-documentary/) | Nonprofit | Photojournalism layout, published failures, outcome-priced tiers |
| [Japanese Vertical Type](templates/yakitori-vertical/) | Restaurant | Vertical-rl JP typography, hanko seal, hairline menu rows |
| [Calculator Fintech](templates/calc-fintech/) | Fintech | Hero IS a working calculator, mono numbers, live JS outputs |
| [AI Aurora Glass](templates/ai-aurora/) | AI / SaaS | Drifting aurora field, glass panels, gradient-clipped type |
| [Y2K Chrome Drop](templates/y2k-chrome/) | Commerce (drops) | Chrome-clipped text + CSS orbs, bubble type, numbered drop |
| [Desktop-OS Portfolio](templates/desktop-os/) | Portfolio | Fake operating system: draggable windows, dock, menu bar |
| [Photo Magazine Issue](templates/photo-magazine/) | Photography | Full-bleed hero, numbered-plate horizontal rail, hairlines |
| [Longform Editorial](templates/longform-editorial/) | Media | Newsreader essay: drop cap, sticky TOC, pull quotes, footnotes |
| [Album Drop](templates/album-drop/) | Music | Artwork hero, numbered tracklist, spinning CSS vinyl module |
| [Book Publisher](templates/book-publisher/) | Publishing | CSS-drawn typographic covers, catalog rows, colophon |
| [Football Matchday Hub](templates/sports-matchday/) | Sports | VS lockup, form-guide chips, league table, CSS jersey cards |
| [Fine-Dining Tasting Menu](templates/tasting-menu/) | Hospitality | Roman-numeral courses, chef inversion, chip reservation card |
| [Medical Clinic](templates/clinic-medical/) | Health | Calm teal trust system, working chip/slot booking widget |
| [Coffee Subscription](templates/coffee-subscription/) | Food (DTC) | Kraft packaging system, LIVE subscription builder with drawn bag |

## How to use

1. **Open the [gallery](index.html)** and pick a grammar, not a color.
2. **Open ✦ Prompt** (bottom-right of any template) to read the design prompt and copy it — the prompt is shown in full, and if the browser blocks the clipboard it is selected for you so a keyboard copy works. Every gallery card has a **Copy prompt** button too, or open the template's `prompt.md`. The prompt is brand-adaptive — paste it into your AI coding tool with your brand name, palette, and copy, and it will regenerate the same layout grammar for you.
3. **Or use the file directly**: each `index.html` is zero-dependency (Google Fonts is the only external reference), MIT licensed, and starts with a `:root` token block — change three color values, swap the picsum placeholder images, ship it.

## Structure

```
index.html                  ← visual gallery: search, category filters with counts, copy-prompt buttons
templates/<slug>/
  index.html                ← the complete template (self-contained)
  prompt.md                 ← the AI-ready design prompt
  img/                      ← on-subject placeholder photos (where the template has any)
thumbs/                     ← gallery thumbnails (WebP)
tools/
  audit_templates.py        ← static health check for every template (exit code gates CI)
  layout_audit.js           ← rendered-layout audit, run inside a template page
```

## Notes

- All layouts, copy, and code are **original** — layout grammars studied from public design patterns, no third-party assets shipped.
- Placeholder imagery is a mix of **photos generated locally with Qwen-Image** (heroes and the most visible cards: `templates/<slug>/img/`) and seeded stock from [picsum.photos](https://picsum.photos) for the rest — replace both with real brand assets.
- Fonts are Google Fonts (free): Archivo Black, Anton, Inter/Inter Tight, JetBrains Mono, Space Grotesk/Mono, Fraunces, Cormorant Garamond, Italiana, Unbounded, Newsreader, Instrument Serif, Marcellus, Bricolage Grotesque, Spectral, Zen Old Mincho, Caveat, Yellowtail.
- Desktop-first (1440px) with breakpoints at ~1000px and ~620px.

## Quality checks

Every template is held to the same baseline, and the checks are in the repo:

- `python3 tools/audit_templates.py` — static check (one `<h1>`, description/social tags/favicon, working in-page links, labelled form controls, alt text, 11px type minimum, lazy loading below the hero, and `prompt.md` in sync with the embedded prompt). Exits non-zero on any problem.
- `tools/layout_audit.js` — rendered check at desktop and phone widths: content past the viewport edge, clipped text, overlapping text, orphaned headline words, approximate contrast, unlabelled controls, mouse-only controls.

Baseline the templates follow: visible keyboard focus, `prefers-reduced-motion` honoured, `text-wrap: balance` on headings, tables that scroll instead of overflowing on phones, and a 4.5:1 contrast target for body text.

MIT licensed — see [LICENSE](LICENSE).
