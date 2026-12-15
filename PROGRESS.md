# PROGRESS.md

Last updated: 2026-12-15

Ugma, sugdi ang Claude Code niini:
> "Read PROGRESS.md and continue from the next step."

## Unsa ang nahuman na (what we built)

1. **One-page website para sa ChaCha Carinderia** (`index.html`, `style.css`)
   - Hero, Menu, Gallery, Hours, Find Us, footer.
   - Pagkaon nga drawing: `images/adobo.svg`, `sinigang.svg`, `lechon-kawali.svg`, `pancit.svg`.
2. **Menu gikan sa `menu.json`** — ang presyo ug pagkaon wala na gi-hardcode sa HTML.
3. **Reusable small business template**
   - `site.json` = pangalan, contact, address, oras, kolor, font, gallery.
   - `menu.json` = mga produkto / serbisyo ug presyo.
   - `site.js` = mobasa sa duha ka JSON ug mobuhat sa page (dili kinahanglan usbon).
   - `TEMPLATE.md` = giya sa Cebuano kung unsaon paghimo og site para sa bag-ong client.
4. **Dugang features sa template**: hero photo, photo credits, corner radius, phone header fix,
   optional animations, photo slider, ug autoplay nga pwede i-pause.
5. Naa nay `.claude/launch.json` para sa preview server.

Tanan niini naka-commit na sa `main` (last commit: `ac48ea1`).

## Unsa ang wala pa mahuman (not finished)

- **Placeholder pa ang contact info** sa `site.json`: phone (`+63 900 000 0000`) ug address
  (`123 Placeholder Street`). Kinahanglan ang tinuod gikan sa tag-iya.
- **Drawing (SVG) pa ang gallery**, dili tinuod nga litrato sa pagkaon.
- **Wala pa ma-commit nga files** (untracked):
  - `googlecd25d86c76499040.html` — Google Search Console verification file.
  - `images/usermanagement.webp`, `images/usermanagement1.webp`, `images/waterrefillingvideo.mp4`
    — dili pa klaro kung asa ni gamiton (portfolio ba?). Pangutan-a usa i-commit.
- **Portfolio share image** (para sa Facebook) — buhaton human sa course: bag-ong image nga
  naay litrato sa user, dayon "Scrape Again" sa Facebook Sharing Debugger.

## Sunod nga tulo ka lakang (next three steps)

1. Desisyoni ang untracked files: i-commit ang `googlecd25d86c76499040.html` kung gigamit
   para sa Google Search Console; pangutan-a kung asa gamiton ang `usermanagement*.webp`
   ug `waterrefillingvideo.mp4` (ug kung dako ba kaayo ang video para sa git).
2. Ilisi ang placeholder phone ug address sa `site.json` (ug i-set ang `phoneIsPlaceholder`
   ug `isPlaceholder` ngadto sa `false`).
3. Ilisi ang SVG drawings og tinuod nga litrato (`.webp`, gamay nga file size) ug i-update
   ang `gallery.images` sa `site.json`. Dayon i-preview ug i-check sa phone size.

## Mga problema nga nakit-an (problems found)

- Ang `site.js` mogamit og `fetch("menu.json")`, busa **dili mo-work kung ablihan ang
  `index.html` direkta** (double-click / `file://`). Gamita ang preview server
  (`.claude/launch.json`) o i-host online.
- Kung sayop ang `category` sa `menu.json` (dili parehas sa `menu.groups` sa `site.json`),
  dili mogawas ang item — walay error sa screen, sa Console ra.
- Dako kaayo ang mga video file (`.mp4`) para sa git; hunahunaa usa ayha i-commit.
