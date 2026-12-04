# Codex master prompt — Monthly graphic design website

Build the complete responsive landing page described in WIREFRAME.md in the GitHub repository I provide. Implement it, test it, commit the changes and deploy the first version to GitHub Pages. Do not stop at planning or scaffolding.

## Sources of truth
- Visual and motion reference: https://overtake-wbs.framer.website/
- Content, offer and section hierarchy: WIREFRAME.md in this repository.
- Existing repository instructions and AGENTS.md, if present.

The result should be very similar to the reference in typography, colors, layout, spacing, editorial composition, visual rhythm, interaction and animation. Adapt the reference to our own content rather than copying its business claims, branding or proprietary assets. Do not create a generic SaaS landing page or an alternative design concept. The wireframe defines content and hierarchy, not literal gray-box styling.

## Stack
- Astro, static output; semantic HTML, modern CSS, TypeScript or vanilla JS.
- Lumos CSS architecture and conventions. Find the official Lumos documentation and starter resources online (start at https://lumos.timothyricks.com/ and verify the official source). Inspect licensing and compatibility. Adapt useful conventions to Astro; do not assume the Webflow starter is a native Astro package. Document any adaptations.
- GSAP and ScrollTrigger for complex reference-matching motion; CSS for simple transitions.
- GitHub repository, GitHub Actions and GitHub Pages for initial hosting.
- Cloudflare hosting later; keep the project portable.
- No React, Tailwind, CMS, database, checkout or automatic billing unless explicitly approved.

## 1. Analyze the reference before implementing
Use available browser automation, developer tools or Playwright. Inspect desktop, tablet and mobile layouts. Capture screenshots and inspect computed styles, typography, colors, containers, grids, spacing, navigation, buttons, cards, imagery, footer and responsive behavior. Scroll and interact with the live site to examine page-load animation, scroll reveals, text transitions, stagger, easing, timing, sticky behavior, hover states and mobile menu. Record actual findings in REFERENCE.md. Do not invent findings; disclose inaccessible properties or browser limitations. If the reference cannot be accessed, request screenshots or recordings rather than silently substituting another design.

## 2. Implement the website
Inspect the repository first and preserve unrelated existing work. Establish a coherent design system from the reference. Implement every section in WIREFRAME.md, adapting layouts to the reference. Keep copy, pricing, FAQs and portfolio metadata easy to edit. Use reusable Astro components, local assets and CSS tokens. Keep architecture simple.

Use original conceptual marketing graphics and appropriately licensed photography or locally generated SVG/CSS compositions. Make them visually convincing, not gray boxes. Create four distinct conceptual portfolio collections; label them as concepts, not real client engagements. Do not fabricate testimonials, results or clients. Use a replaceable portrait placeholder. Organize assets and document how to replace them. Do not hotlink or reuse reference assets without permission.

## 3. Motion and responsive behavior
Match observed reference animations, timing and interactions as closely as reasonably possible. Use progressive enhancement and prefers-reduced-motion. Essential content must remain visible without JavaScript. Avoid scroll hijacking, layout shifts and excessive animation. Test at 1440, 1280, 1024, 768, 390 and 360px. Match the reference's responsive character, not merely scaled-down desktop layouts.

## 4. Functional interactions
Implement navigation anchors, mobile menu, pricing CTA package preselection, optional planning selection, FAQ accordion and contact form. Use accessible labels, keyboard interaction, focus states and validation. GitHub Pages is static and cannot run a server-side form endpoint. Keep a configurable external form endpoint or future Cloudflare endpoint; if no real endpoint is supplied, clearly mark submission as unavailable in the preview and do not simulate success. Do not commit credentials. No checkout or recurring card billing.

## 5. QA and visual review
Use the rendered website, not just code inspection. Compare screenshots with the reference, review motion and fix meaningful differences. Verify all sections, prices, interactions, mobile layouts, keyboard access, reduced motion, asset loading, internal links and absence of console errors or horizontal overflow. Optimize fonts and images. Add appropriate metadata, favicon and deployment-aware sitemap/robots configuration. Do not invent final branding or legal text; flag missing items. Run the production build and relevant checks.

## 6. Deploy to GitHub Pages first
Configure Astro static output, site URL and base path for the actual GitHub Pages destination (repository subpath or root as appropriate). Ensure links, assets and navigation work at that path. Add a GitHub Actions workflow using the official Pages deployment actions and build the dist directory. Use the repository's existing package manager and lockfile, or npm for a new project. Commit and push to the authorized repository/branch. Enable Pages via GitHub Actions if access permits; otherwise explain the exact settings I must change. Do not change repository visibility or overwrite unrelated work. Verify the deployed URL and test the live site. If credentials, permissions or Pages eligibility block deployment, report the blocker and provide the next step. Do not claim deployment succeeded unless verified. Do not deploy to Cloudflare yet.

## 7. Handoff
Provide the live URL if verified, commit/branch, summary of implementation, tests performed, visual differences from the reference, missing assets and configuration, and instructions for local development, asset replacement, copy/pricing changes, contact form configuration and later Cloudflare migration. Include a README and REFERENCE.md. Keep the GitHub Pages base path configurable for future root-domain deployment.

## Definition of done
All eleven sections and footer implemented; visually close to the reference; polished responsive layout and motion; correct pricing and carousel rules; functional local interactions; honest contact form state; replaceable conceptual graphics; passing production build; GitHub Pages deployment verified or explicitly blocked. Work autonomously, ask only for essential missing decisions, and avoid endless micro-polishing.
