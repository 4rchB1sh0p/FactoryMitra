# ADR 005: Industrial design and content policy

Status: Accepted for demonstration · 2026-12-16

## Decision
Earthy chalk, sage, olive, basalt green and rust colors communicate workshop materials. Use high-contrast status labels plus text, not color alone. Desktop has a sticky site navigation and sidebar; mobile has a horizontal workspace navigation, responsive cards and sticky entry CTA. Support day/night mode, reduced motion, loading/error states, form validation and explicit mock-data labels.

Ten requested effects are implemented as CSS/React progressively enhanced interactions: exploded view, slider-based before/after, radial-gradient liquid field, morphing CTA, spiral stack, dotted portrait, image-like accordion, textual ASCII ticker, pointer-driven 3D parallax and dot-field dither explosion. They use shapes and text instead of heavy WebGL, image pipelines or motion libraries. Effects are demonstrations and do not alter equipment state.

A static HTML manual uses short imperative procedures inspired by ASD-STE100. No formal STE word-list check occurred. Stock images are not used; the illustrations are drawn with CSS and compact PNG assets are generated locally.
