# Legacy sections

The four original stitched-together sections, kept for reference. They are
outside `src/` so the build and typecheck ignore them.

| File | Was | Superseded by |
| --- | --- | --- |
| `Hero.tsx` (overwritten in place) | Tailwind hero + its own navbar | `src/components/Hero.tsx` |
| `Vantage.tsx` | Second full-screen hero + its own navbar | `src/components/Profile.tsx` (video reused as a framed panel) |
| `TerranovaResume.tsx` | Third full-screen hero + its own menu | `src/components/Research.tsx` (video reused on the paper card) |
| `Terranova.tsx` | Unused canvas-refraction variant | — |
| `ProjectShowcase.tsx` | Light project grid | `src/components/Work.tsx` |
| `portfolio.css`, `terranova.css` | Per-section stylesheets | `src/styles/*.css` |

Every video URL used by the originals still appears in the new site.
