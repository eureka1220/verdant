# Verdant & Stone — Landscaping & Outdoor Living Website

A responsive, multi-page static website built from the supplied master prompt. It uses vanilla HTML, CSS, and JavaScript so it can be hosted as a static site or recreated as a WordPress theme / Elementor build.

## Brand system
- **Brand:** Verdant & Stone
- **Tagline:** Thoughtful landscapes. Exceptional living.
- **Palette:** Forest `#183D32`, charcoal `#202722`, warm white `#F8F8F3`, sage `#9AAA8C`, beige `#D8CFBE`, soft gray `#E9EAE5`, muted gold `#B99A62`.
- **Typography:** DM Serif Display for editorial headlines; DM Sans for interface and body copy (with local system fallbacks).
- **Visual direction:** Premium editorial landscaping, architecture-led photography, restrained motion, generous spacing.

## Included pages
- Home, About, Services overview, Projects / Portfolio, Contact / Estimate, Privacy notice, and 404 page.
- Eight individual service landing pages under `/services/`.
- Three individual project concept pages under `/projects/`.
- XML sitemap and robots.txt.

## Run locally
Because this is a static site, it does not need a build step. From this folder, start a local server, for example:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080`. Do not open the HTML using `file://`; the site uses root-relative paths.

## Important launch configuration
This is a **fictional portfolio demonstration**, not a real contractor website. Before publishing for a real business, update all sample information:
1. Replace the brand name, demo phone `(212) 555-0148`, email `hello@verdantandstone.example`, sample service areas, project stories, and illustrative statistics/testimonials.
2. Change the canonical URL and Open Graph URL in every HTML page from `https://www.verdantandstone.example` to the production domain. Update `sitemap.xml` and `robots.txt` to match.
3. Replace the demo images with client-approved project photography. The homepage hero is supplied locally at `assets/hero-outdoor-living.webp`; the other card photographs are remote Unsplash image URLs in the HTML. Download/host approved replacements locally for best performance and reliability.
4. Connect the estimate form to a real, secure endpoint. The current form validates required fields and file size, but **does not send or store submissions** until configured. Set `data-endpoint` on the form in `contact.html` or define `window.VS_FORM_ENDPOINT` before `assets/site.js` loads. Confirm the endpoint accepts `multipart/form-data`, performs server-side validation, protects against spam, and handles uploaded files securely. For WordPress, use a maintained form plugin or custom REST endpoint.
5. Replace the LocalBusiness demo JSON-LD with accurate, verified business details. Do not add a street address, ratings, reviews, awards, years in business, or credentials unless the business can substantiate them.
6. Publish a privacy notice that reflects the actual form handler, analytics, cookies, and data-retention practices.

## Form behavior
- Required fields use HTML constraints and native validation.
- Optional file upload accepts JPG, PNG, and WebP; front-end limit is 10 MB. Enforce the same or stricter limits server-side.
- With no endpoint configured, the page displays a clear demo-mode message and does not transmit personal information.

## SEO / performance foundations
- Unique page titles and meta descriptions, canonical URLs, Open Graph tags, semantic headings, descriptive image alt text, internal links, JSON-LD, sitemap, and robots.txt are included.
- The local hero photograph is compressed to WebP. Remote image cards use width/quality parameters; replace with locally optimized responsive `srcset` assets before production.
- Animations honor `prefers-reduced-motion`.
- This package has not been connected to a real CMS, form service, analytics platform, hosting provider, or domain. Run production tests and validate structured data before launch.

## Suggested WordPress implementation
Create a custom theme or Elementor templates for the header, footer, archive layouts, and service/project detail templates. Store Services and Projects as custom post types (or structured collections), use editable fields for image, title, category, description, and SEO metadata, and connect the estimate form to a verified WordPress form handler. Keep the content and service-area information editable by the site owner.
