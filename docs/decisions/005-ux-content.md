# ADR 005: Industrial design, effects and content policy

Status: Accepted · 2026-12-16 (revised: self-hosted fonts, canvas effects, Pune copy)

## Visual language
Earthy palette from workshop materials: chalk `#eeeae0`, sage, olive `#778262`, basalt green `#334b3e`, rust `#9f543d` and copper `#bc7847`. Night mode swaps to deep green-black `#19231f` with warm text. Both themes are CSS custom properties on `:root` and `:root[data-theme=night]`. An inline script in `layout.tsx` applies the saved theme (or the OS preference) before first paint, so night mode does not flash white.

Status always uses text plus colour (Running / Warning / Down), never colour alone, as in machine HMI practice. Numbers use a display face; labels use small caps-style eyebrows, like equipment nameplates.

## Fonts
DM Sans and Space Grotesk are self-hosted through `@fontsource-variable`. Reason: the previous CSS named the fonts but never loaded them, so some headings fell back to a serif. Self-hosting also avoids Google requests at runtime (privacy) and at build time (Docker builds without Google access).

## The ten effects
| # | Effect | Implementation | Why this way |
|---|---|---|---|
| 1 | Exploded view | Three CSS-layered bearing rings that separate on click | No 3D library for one widget |
| 2 | Before/after hero | Range slider reveals "reactive" overlay on the CSS CNC illustration | Above the fold, keyboard-accessible input |
| 3 | Liquid distortion | Gradient field follows the pointer via CSS variables | GPU-cheap |
| 4 | Venom button | Morphing elastic blob CTA (hero CTA also uses it) | CSS only |
| 5 | Spiral gallery | Cards fanned on a spiral; selected card comes forward | CSS transforms |
| 6 | Particle portrait | `ParticleCanvas` samples a technician silhouette into particles that scatter from the pointer and spring back | Canvas 2D, ~1,000 particles |
| 7 | Image accordion | Process panels (Mill / Turn / Check) expand on select | Buttons, so keyboard works |
| 8 | ASCII animation | Telemetry ticker in a `<pre>` | Text, screen readers skip it (`aria-live=off`) |
| 9 | 3D parallax | Card tilts with pointer position | CSS perspective |
| 10 | Dither explosion | `ParticleCanvas` draws a gear with 4×4 Bayer ordered dithering; pixels explode on click and reassemble | Real dithering, no image asset |

All effects honour `prefers-reduced-motion` (canvas draws one static frame). No WebGL or animation library: the home page first-load JS stays near 110 kB.

## Content
Copy addresses the Pune MSME owner: breakdown register, Excel PM sheet, VMC spindles, IST, INR, MIDC names. Machine models in the demo (Ace Micromatic, Jyoti, BFW, LMW, Elgi) are typical of local job shops; the records are fictional. The workspace greets "Namaste, plant team".

The HTML manual (`/manual.html`) follows ASD-STE100 writing rules (Appendix A of the manual lists them). It has not had an independent STE certification.
