# Graphics Partner

A static Astro landing page for Alex’s monthly design service. [PROMPT.md](PROMPT.md) and [WIREFRAME.md](WIREFRAME.md) are the specification. [REFERENCE.md](REFERENCE.md) records the reference measurements and implementation decisions.

## Run locally

Use Node 22.12 or newer and npm. The deployment workflow uses Node 24.

```sh
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

The first dev or production build fetches the original 42 KB Switzer variable WOFF2 from Fontshare, verifies its checksum and caches it in the ignored `public/fonts` directory. The built website serves the font locally. A new checkout needs internet access to fetch the font once. The source repository excludes the raw font file. [Switzer](https://www.fontshare.com/fonts/switzer) · [ITF Free Font License](https://www.fontshare.com/licenses/itf-ffl)

For the production-path browser suite:

```sh
npx playwright install chromium
SITE_URL=https://alesoldato.github.io BASE_PATH=/social-media-graphics-designer npm run build
npm test
```

Set `PLAYWRIGHT_CHROME_PATH` to an installed Chrome executable to use that browser instead. The tests expect a review build without a contact endpoint.

## Edit content and visuals

- `src/content.ts` holds the working name, navigation, contact and policy link destinations, benefits, service tabs, projects, steps, package pricing and carousel allowances, planning features and FAQs. All combined totals are calculated from the design and planning prices. When updating options or policies, also review the matching FAQ copy.
- `src/pages/index.astro` sets the section order and long-form copy. The hero, pricing, planning, contact, and footer each have an Astro component.
- Replace the WebPs in `public/concepts` to swap imagery. Provide both 480 and 960 px width variants, plus a 1280 px variant for `wellness` because it is also the hero and social share image. Keep the 3:2 crop or adjust object positioning and alt text. `Poster.astro` combines these images with editable HTML typography. The process art and calendar are HTML/CSS compositions. The display name, brand mark and favicon are temporary.
- `portrait-480.webp` and `portrait-960.webp` are generated placeholders. Replace them with Alex’s photo and update the alternative text and caption in `ConceptImage.astro` and `index.astro`.
- ImageGen generated the five photographic sources from text briefs. The briefs called for a rose serum still life, a green-clad athlete on a cobalt track, a brick-red chair in an olive room, a creative professional in a chartreuse studio, and a fictional designer in a warm gray studio. Campaign typography and layouts were assembled in Astro/CSS. The four previews represent concepts.

## Configure contact

Set `CONTACT_FORM_ENDPOINT` in a local `.env` file or as a GitHub Actions repository variable under **Settings → Secrets and variables → Actions → Variables**. Use an absolute HTTPS URL that accepts standard form-encoded POSTs and returns its own success or error page. The fields are `name`, `email`, `business`, `package`, `planning` (sent as `yes` when selected), and `message`. The built HTML exposes the action URL, so keep credentials in the form provider’s own configuration. Rebuild and smoke-test receipt before enabling a public launch. The submit button is disabled when the URL is blank.

Before launch, supply final brand and portrait assets, Instagram/email, real Privacy and Terms destinations, and confirm the proposed operating policies and larger planning prices. Footer links appear when their destinations are configured in `src/content.ts`.

## GitHub Pages

Repository and default branch are `alesoldato/social-media-graphics-designer` and `main`. The workflow runs on a push to `main` or on manual dispatch. The official Pages actions supply the site origin and base path, publish `dist/`, and report the deployment URL.

GitHub rejected enabling Pages on this private repository under its current plan. Once the repository has a plan that supports private-repository Pages, select **Settings → Pages → Build and deployment → Source → GitHub Actions**, then manually run **Deploy review site to GitHub Pages** from `main` in the Actions tab. Verify the URL reported by the deployment job. For search indexing on a project subpath, submit the generated sitemap directly or add it to the origin-level robots file if you control that file. The expected project URL is `https://alesoldato.github.io/social-media-graphics-designer/`. [GitHub Pages publishing settings](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Later Cloudflare migration

Keep the static build command `npm run build` and output directory `dist`. Set `SITE_URL` to the new origin and `BASE_PATH=/` for a root-domain deployment, then check the canonical, sitemap, robots, favicon and assets under the new origin. The contact provider can stay external or be replaced with a Cloudflare endpoint that accepts the same fields. The project is currently configured for GitHub Pages.
