# Design System — Abril Cuenca Portfolio

## Visual direction

The preview follows the existing digital art site's white, near-black, and soft-gray palette. Bodoni Moda for the hero name, Playfair Display for editorial section headings, and small tracked uppercase labels, rounded image cards, and an uncluttered scroll-first page keep it visually related to Abril's existing identity.

## Tokens

- Canvas: `#ffffff`
- Soft section surface: `#f7f7f8`
- Main text: `#111827`
- Secondary text: `#6b7280`
- Hairlines: `#e5e7eb`
- Hero display: Bodoni Moda, self-hosted in `assets/fonts/`
- Editorial display: Playfair Display
- Body and interface: Inter, with system sans-serif fallback

## Components and motion

- The top navigation keeps the wordmark and unboxed social icons at the upper right on a light, translucent header.
- The opening preserves the existing centered name, role pill, call to action, and social links; the next sections appear through normal vertical scrolling.
- Work opens with the number 01, its hand-drawn oval animating into place, then two tall arch-shaped project covers labeled Digital Art and 3D Maya. Clicking a cover replaces both arches with that category’s gallery in the same space; a return control brings the two arches back.
- About Me uses Abril’s supplied portrait, her provided three-paragraph biography, restrained hand-drawn SVG accents, and a direct email link.
- The hero artwork eases into place; hover effects remain restrained and reduced-motion preferences disable authored motion.
- Keyboard focus is visible; icon-only social links carry accessible labels.

## Responsive behavior

- Above 800px, show text links and social icons in the header.
- At 800px and below, retain the wordmark and social icons; each work section becomes a single-column scroll.
- The About section and footer stack to fit mobile screens.

## Asset provenance

Six artworks from Abril's public portfolio are stored locally in `assets/`. Their source URLs and retrieval date are in `assets/SOURCES.md`.

