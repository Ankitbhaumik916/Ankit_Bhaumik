# Ankit Bhaumik — Portfolio

React + Vite + TypeScript. One page, seven sections, one design system.

```bash
npm run dev        # dev server
npm run build      # production build to dist/
npm run typecheck  # tsc --noEmit
```

## Where to edit things

**All copy lives in one file: [`src/data/content.ts`](src/data/content.ts).**
Nothing is hardcoded in components — change the resume there and the whole
page follows, including the nav, the index rail, and the scroll-spy.

| To change | Edit |
| --- | --- |
| Any text, metric, project, or role | `src/data/content.ts` |
| Which sections exist / their order in the nav | `sections` at the bottom of `content.ts`, plus `src/App.tsx` |
| Colours, type scale, spacing, motion | `src/styles/tokens.css` |
| Reset + shared primitives (kicker, headings, buttons, meters) | `src/styles/base.css` |
| Nav, index rail, mobile drawer, section seams | `src/styles/chrome.css` |
| A specific section's layout | `src/styles/sections.css` |
| The downloadable resume | replace `public/Ankit_Bhaumik_Resume.docx` |

## Structure

```
Hero (00)      full-bleed video, thesis, metric strip
  ↓ marquee seam
Profile (01)   three pillars + education
  ↓ bridge seam
Experience(02) timeline, four roles
  ↓ bridge seam
Research (03)  publication card + benchmark readout + method flow
  ↓ tone seam (dark → light)
Work (04)      six project cards
  ↓ tone seam (light → dark)
Toolkit (05)   skills matrix + recognition
  ↓ marquee seam
Contact (06)
```

### How the sections are held together

Four things run the length of the page so it reads as one document rather
than a stack of screens:

1. **One nav** (`Nav.tsx`) with a live active-section state and a reading
   progress hairline.
2. **The index rail** (`IndexRail.tsx`) — a fixed `00…06` spine down the
   left edge that flips its palette over the light Work section.
3. **One reveal vocabulary** — `useReveal` gives every `data-reveal`
   element the same entrance, staggered by `data-reveal-delay`.
4. **Explicit seams** (`Seam.tsx`) at every boundary: a keyword marquee, a
   labelled bridge rule, or a tonal dissolve. No section butts straight
   into the next.

`useScrollSpy` is the single source of truth for "where is the reader" —
the nav, the rail, and the progress bar all read from it, so they can
never disagree.

## Notes

- `legacy/` holds the four original sections this replaced. See
  `legacy/README.md` for the mapping. Nothing there is compiled.
- `npm run lint` does not work: ESLint 9 needs an `eslint.config.js` and
  the project has never had one. Pre-existing, unrelated to the rebuild.
- Tailwind is still installed and wired into PostCSS but is no longer
  used — the site is authored in plain CSS against the tokens. It emits
  nothing at build time; remove it from `postcss.config.js` and
  `package.json` if you want it gone.
