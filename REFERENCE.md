# Live reference audit

Inspected the public Overtake Framer homepage on December 4, 2026 using Chromium. The design was reviewed at 1440, 768 and 390 CSS pixels with computed styles, viewport screenshots and interaction checks. [Live reference](https://overtake-wbs.framer.website/)

## Layout and styling

| Element | Measured or observed |
| --- | --- |
| Desktop header | About 100 px high with an approximately 30 px outer gutter. Brand at left, pill navigation in the center, compact black CTA at right. The desktop header scrolls out of view. |
| Tablet and mobile header | 66 px high with 16 px gutters. The fixed header retains the CTA and replaces central navigation with a circular menu button. The expanded white navigation drops below it, with a blurred dark overlay on the document. |
| Hero | Pale gray, inset and rounded at about 30 px. Faint vertical rules, centered pill eyebrow, oversized centered headline, an inline dark/lime motif, colored highlights in the supporting line, and a shadowed black CTA with a circular arrow. |
| Desktop type | Switzer. Hero 82 px, weight 600, 98.4 px line height and −1.64 px tracking. White-background section headings 52 px, weight 500, with 57.2 px line height. Large footer CTA reaches 100 px with 120 px line height. |
| Tablet and mobile type | Hero 52 px and main section headings approximately 30 px at the checked viewports. The hero CTA and outlined secondary CTA stack, then the image and supporting card stack in one column. The narrower width adds headline line breaks. |
| Palette | Computed heading ink RGB(11, 11, 12), dark-section heading RGB(240, 240, 240), and deep green footer RGB(18, 32, 32). Lime, pink and muted yellow accent the compositions. |
| Editorial sections | A wide black, subtly ruled shell pairs oversized copy and lime emphasis with rounded media. Services pair numbered rows with one prominent rounded image and a short description. Reference process steps use contrasting black, white and pastel surfaces. |
| Selected work | The reference uses large rounded photography backdrops with inset black copy on the right, dark format pills, and white CTAs. A card ancestor computes to `position: sticky` with a 200 px top offset on desktop. The compact layout lets the black copy take more of the available image width. |
| Closing section | Rounded deep-green shell with fine vertical rules, a centered oversized heading and a bright lime CTA. Compact navigation and contact links sit below the main composition. |

## Motion and interaction

- The hero enters in stages, with individual headline words separated in the DOM and staggered before the supporting line and CTAs settle. Scrolling brings subsequent editorial content into view with vertical displacement and changes in opacity. The primary CTA rolls its letters upward on hover. At a 150 ms sample, individual letters had moved about 4–7 px. The production page uses a short label roll and a diagonal arrow shift. Exact Framer timeline values and original easing curves were unavailable.
- The reference’s service treatments distinguish the active numbered row with a darker inset surface, brighter text and green number. The accompanying media and description are presented as one panel.
- The project sequence moves and stacks as the viewport passes through it. The mobile menu overlays rather than pushing the hero down.
- The adaptation uses GSAP/ScrollTrigger for staged hero and section entrances, matching the direction and rhythm. CSS handles short focus/hover feedback and large-screen project stacking. Gallery expansion and keyboard focus use normal document flow. Reduced-motion mode skips entrance motion and the sticky effect, and the complete landing page is readable without scripts.

## Adaptation

The photograph and metrics in the reference hero become an original blue campaign image and an inset concept collage. The inline mark, campaign layouts, four preview collections, service artwork, process mockups and portrait are original to this project. The work cards keep an inset black editorial treatment on wide screens and put the illustration above the controls on narrow phones. The review page uses the specification’s pricing, planning, FAQ and form in place of the reference’s results, testimonials, blog and newsletter material.

Timothy Ricks’s official Webflow documentation defines section/contain/layout separation, theme variables, fluid spacing and responsive styles. The published Webflow V2 source and the separately published native Astro starter both use the MIT license. This landing page implements those principles with its own tokens, CSS layers, `u-` utilities, themed sections, container-query layouts and scalable compositions. It uses Astro semantic components and browser-native interaction where practical. The Webflow cloneable relies on Webflow’s generated classes, Designer variables and integration environment, so this site builds without those dependencies. [Official Lumos Webflow docs](https://lumos.timothyricks.com/) · [Webflow starter](https://webflow.com/made-in-webflow/website/lumos-v2-beta) · [Webflow V2 source and MIT license](https://github.com/lumosframework/lumos-v2/blob/main/LICENSE) · [Lumos Astro docs](https://lumosframework.com/docs/) · [Astro starter and MIT license](https://github.com/lumosframework/lumos-for-astro)
