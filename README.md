# Mugil
Dependency-free static ES module website. Run `python3 -m http.server 8080` in this directory and open http://localhost:8080. Deploy the directory to any static host. Hash routes support direct links without server rewrites.

Edit content.js for project names, colors and copy; style.css for visual tokens; app.js for layouts and interactions. The quote form validates and exports a local JSON enquiry; connect a real endpoint before accepting customer enquiries. The geometric art and project previews are procedural placeholders, not original reference assets. The recording does not expose the original source, exact fonts, or mobile layouts; these are approximations. Reduced motion is supported. Browser/device testing is still required before production deployment.

## Liquid background (v1.1)
Procedural Canvas 2D liquid contours with pointer-responsive ripples on split-screen and work sections. Adjust `liquid` in `content.js` (enabled, strength, speed). Animation is capped near 25 FPS, uses bounded render resolution, pauses offscreen or in hidden tabs, and becomes static with reduced motion. No dependencies.

## v1.2
Home hero tuned to supplied desktop screenshot: centered navigation, split palette, headline proportions, orbital artwork scale and quote tab. Browser chrome is not part of the website. Existing liquid animation and routes retained.

## v1.3
Higher contrast animated liquid folds, stronger pointer ripples, cache-busted modules and SVG favicon.

## v1.4
Homepage rebuilt from reference.svg. Exact orbital paths extracted to orbit.svg. Homepage is static to match the SVG; liquid remains on other eligible sections. Services is a placeholder route.

## v1.5 — Orbital and header refinement
The central canvas uses perspective-projected 3D rings with shared geometry clipped into contrasting halves. Animation pauses offscreen, in hidden tabs, and with reduced motion. Configure speed, line count and strokes in content.js. The global header uses the original homepage typography and coordinates on all routes; mobile uses the original 12px navigation. The original SVG remains included as a reference. No backend or dependency changes. Browser visual and FPS verification are still required.

## v1.6 — Selected Work deep space
Canvas star layers and a cached procedural nebula, cursor parallax, project constellation connections and hover/focus highlights. Existing project positions and routes retained. Rendering pauses outside viewport and falls back to a static scene on reduced-motion or slow devices. Nebula is procedural, not astronomical photography.

## v1.7
Larger homepage and global footer text, centered SVG down arrow, and repeatable smooth in-page Work navigation (including when #work is already active).

### v1.8
Mobile only (up to 700 CSS px): move the orbit to the upper-right ivory space, use light-background strokes throughout, and preserve desktop placement.

## v1.9
Selected Work uses the supplied SVG geometry as live inline SVG with accessible project links, animated stars, signal paths and interface layers. On small screens the constellation scrolls horizontally to preserve readable labels and exact relative positions. Animation pauses offscreen and respects reduced motion.

## v2.0
Light Selected Work ecosystem. Edit `ecosystem.js` for capability descriptions. Illustration assets are cropped from the approved concept image. Metrics describe the template's categories, not verified company performance. Existing project routes are retained. No dependencies.

## v2.1
Services directory with linked capability rows, descriptions, responsive layout and quote CTA.

## v2.2 SEO upgrade
Static HTML pages are included for each canonical URL. Serve the repository root with `python3 -m http.server 8080` or deploy as a static Vercel site. No SPA catch-all rewrite is required. Legacy root hash links remain supported. The sitemap uses https://mugil-sand.vercel.app; update canonical URLs, robots.txt and sitemap.xml when changing domains. Submit sitemap.xml in a verified Google Search Console property. Run PageSpeed Insights after deployment. No analytics ID or consent policy was provided, so tracking and A/B testing are not enabled. The quote form still downloads an enquiry locally. No testimonials or client results are invented; work examples are illustrative. Blog articles are starter editorial content for review.
