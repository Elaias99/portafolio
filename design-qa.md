# Design QA

## Scope

- Header and Hero
- `03 / Experiencia`
- `04 / Servicios`
- `05 / Proyectos`
- Footer / Contacto / Sobre mí

## Source of truth

- `C:\Users\elias\IDEAS\Landing\portafolio\Hero.png`
- `C:\Users\elias\IDEAS\Landing\portafolio\seccion1.png`
- `C:\Users\elias\IDEAS\Landing\portafolio\seccion2.png`
- `C:\Users\elias\IDEAS\Landing\portafolio\seccion3.png`
- Rack asset: `C:\Users\elias\IDEAS\PROYECTOS\PORTAFOLIO\public\img\rack.png`

## Verification

- Desktop comparison: reference and implementation inspected together at a 1536 px viewport.
- Mobile comparison: 390 × 844 px, DPR 1.
- Interaction tested: mobile navigation opens and closes correctly.
- Responsive order verified: the Experience statement and rack appear before the supporting capability blocks on mobile.
- Runtime checked with the Astro development server and a production build.
- Browser structure checked: landmark, heading, link, button, and region labels are present.
- Console/build result: no Astro compilation or runtime errors observed.

## Services evidence

- Source pixels: 1672 × 941.
- Desktop implementation: `C:\Users\elias\Documents\Codex\2026-08-02\sites-plugin-sites-openai-bundled-crea-2\work\services-desktop-pass2.png`, 1521 × 790 pixels; CSS viewport 1536 × 980, DPR 1.
- Mobile implementation: `C:\Users\elias\Documents\Codex\2026-08-02\sites-plugin-sites-openai-bundled-crea-2\work\services-mobile-pass2.png`, 375 × 714 pixels; CSS viewport 390 × 844, DPR 1.
- State: default section state, light theme.
- Full-view comparison: the source and desktop implementation were opened together. The split panel, 2 × 2 card grid, typography hierarchy, thin borders, rounded corners, icon scale, and copy density were compared.
- Focused comparison: the right-side heading and the mobile intro were checked separately because their fit was the main fidelity risk.
- Typography: Barlow Condensed preserves the portfolio's established display voice; Space Grotesk is retained for card titles and explanatory copy.
- Spacing: the source proportions are preserved while adding the `04 / Servicios` marker needed by the integrated page sequence.
- Colors: existing surface, ink, line, and accent tokens match the preceding sections.
- Assets and icons: Phosphor icons are used; no placeholder drawings or custom SVG approximations were introduced.
- Copy: all four service categories and their supporting descriptions match the selected mockup's intent.
- Responsive check: no horizontal overflow at 1536 px or 390 px.

## Projects evidence

- Source pixels: 1448 × 1086.
- Desktop implementation: `C:\Users\elias\Documents\Codex\2026-08-02\sites-plugin-sites-openai-bundled-crea-2\work\projects-desktop-pass3.png`, 1521 × 790 pixels; CSS viewport 1536 × 980, DPR 1.
- Mobile implementation: `C:\Users\elias\Documents\Codex\2026-08-02\sites-plugin-sites-openai-bundled-crea-2\work\projects-mobile-pass1.png`, 375 × 714 pixels; CSS viewport 390 × 844, DPR 1.
- State: default project showcase with staged portfolio data.
- Full-view comparison: source, desktop implementation, and mobile implementation were inspected together. The featured black panel, title hierarchy, 2 × 2 project grid, icon treatment, tags, borders, and spacing were compared.
- Focused comparison: the featured ERP heading, technology pills, and lower mobile cards were checked separately because they contain the densest wrapping behavior.
- Typography: display headings use the existing Barlow Condensed weights; project copy and metadata use Space Grotesk.
- Spacing: the asymmetric featured/project grid follows the source while adapting to the integrated page width.
- Colors: the dark featured panel, warm surface, thin lines, and amber accents reuse existing tokens.
- Assets and icons: Phosphor icons are used; the section does not require raster imagery.
- Copy: staged project names and descriptions replace category labels so the portfolio reads like a furnished real-world showcase.
- Responsive check: the intro, featured case, and cards form a clear single-column reading order on mobile.

## Footer evidence

- Visual truth: the established portfolio system from Header, Hero, Experience, Services, and Projects; no separate footer mockup was supplied.
- Desktop implementation: `C:\Users\elias\Documents\Codex\2026-08-02\sites-plugin-sites-openai-bundled-crea-2\work\footer-compact-desktop.png`; CSS viewport 1536 × 980, DPR 1.
- Mobile implementation: `C:\Users\elias\Documents\Codex\2026-08-02\sites-plugin-sites-openai-bundled-crea-2\work\footer-compact-mobile.png`; CSS viewport 390 × 844, DPR 1.
- State: default footer with staged contact data.
- Full-view comparison: the footer was checked against the page's established brutalist typography, black featured surfaces, warm canvas, thin dividers, amber accents, rounded cards, and icon language.
- Focused comparison: desktop contact details and mobile title/CTA fit were inspected separately.
- Typography: the large Barlow Condensed CTA maintains the display hierarchy; Space Grotesk keeps contact information readable.
- Spacing: desktop uses an asymmetric CTA composition; mobile collapses into a single clear reading order.
- Colors: the footer uses the same ink and surface tokens as the featured ERP panel.
- Assets and icons: the CTA uses the existing Phosphor icon library.
- Copy: staged About, email, location, and availability content completes the furnished first-version experience.
- Interaction and accessibility: header `Sobre mí` and `Hablemos` targets now resolve; mail links and footer navigation are semantic and keyboard-focusable.

## Comparison history

## Motion evidence

- Desktop Hero: `C:\Users\elias\Documents\Codex\2026-08-02\sites-plugin-sites-openai-bundled-crea-2\work\motion-hero-final.png`; CSS viewport 1536 × 980, DPR 1.
- Desktop Experience: `C:\Users\elias\Documents\Codex\2026-08-02\sites-plugin-sites-openai-bundled-crea-2\work\motion-experience.png`; all 8 observed reveal targets reached their visible state.
- Mobile Hero and navigation: `C:\Users\elias\Documents\Codex\2026-08-02\sites-plugin-sites-openai-bundled-crea-2\work\motion-mobile-hero.png` and `motion-mobile-menu.png`; CSS viewport 390 × 844, DPR 1.
- Entry choreography: header, Hero lines, summary, and CTAs enter in a short stagger without changing the document flow.
- Scroll choreography: section markers, headings, cards, rack, and footer reveal through a single IntersectionObserver implementation.
- Feedback: the `+2 años` value counts up when it enters the viewport; cards receive pointer depth; the rack has restrained pointer/scroll parallax; a 3 px amber progress line reports page position.
- Accessibility: `prefers-reduced-motion: reduce` removes animation, transforms, smooth scrolling, and the decorative progress indicator.
- Fidelity ledger: copy, layout, typography, spacing, section order, palette, and supplied assets remain unchanged. The only persistent visual addition is the thin amber progress line requested as a motion cue.
- Runtime: motion initialization, reveal states, counter completion, scroll progress, responsive navigation, and production build were verified without Astro runtime errors.

1. Desktop pass: aligned the three-column structure, condensed typography, thin dividers, icon treatments, accent lines, and rack placement with the reference.
2. Mobile pass: changed the reading order so the central Experience statement and rack lead the section before the supporting details.
3. Final pass: confirmed the transparent rack asset scales without a visible background and remains legible at mobile and desktop sizes.
4. Services pass 1: found a P1 heading overflow in the desktop right column and a P1 crop in the mobile title.
5. Services pass 2: reduced the responsive display-type scale; `Servicios.` now fits fully at both tested sizes with no horizontal overflow.
6. Projects pass 1: found a P2 mismatch where `ERP interno` wrapped into two oversized lines inside the featured panel.
7. Projects pass 2: reduced featured display size and padding; the title still wrapped because the integrated panel is narrower than the standalone source.
8. Projects pass 3: refined the type scale and preserved the title on one line at desktop and mobile; the featured panel now matches the intended hierarchy.
9. Footer pass 1: found a P1 mobile overflow in the large contact statement.
10. Footer pass 2: reduced the mobile display scale; the full heading, CTA, About copy, contact details, and navigation now fit without horizontal clipping.
11. Footer pass 3: condensed the entire block after user review by reducing display scale, padding, vertical gaps, CTA height, About copy, and mobile contact rows while preserving all destinations.
12. Motion pass 1: added restrained entrance, reveal, depth, counter, rack, and scroll-progress effects while preserving the approved static composition.

The supplied rack artwork intentionally differs from the early mockup by omitting the text labels inside each server row; the implementation preserves the final asset exactly as supplied.

final result: passed
