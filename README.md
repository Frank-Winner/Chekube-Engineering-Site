# Chekube Engineering — Static Portfolio

A responsive, multi-page engineering and architecture portfolio demo. Built with semantic HTML, custom CSS, Tailwind CSS v4 utilities, and vanilla JavaScript. No backend is required.

## Pages

- `index.html` — Home
- `projects.html` — Filterable project index
- `about.html` — Profile and working approach
- `contact.html` — Client-side enquiry form
- `bungalow.html`, `residence.html`, `office.html`, `garden-house.html` — Individual project studies and galleries
- `404.html` — Custom not-found page

## Tailwind CSS

The compiled Tailwind stylesheet is committed at `assets/css/tailwind.css`, so the site works on GitHub Pages without a build step. To modify utility classes and rebuild the stylesheet locally:

```bash
npm install
npm run build:css
```

To rebuild automatically while editing:

```bash
npm run watch:css
```

The original page-specific layout and component styling remains in `style.css`; Tailwind utility classes are used alongside it for utility-first layout and spacing.

## Contact form

The form validates on the client and creates a pre-filled email to `frankwinner89@gmail.com` using `mailto:`. It does not store submissions. A visitor needs an email application configured on their device.

## Images and demo content

The photographs are external Unsplash CDN images. All 28 page-photo sources are distinct, including the home hero, About photography, standalone project covers and detail galleries. The four project detail galleries have separate four-photo sets (16 unique gallery photographs total); no image source is shared between two project galleries. Images and project descriptions are illustrative placeholders for the demo, not evidence that the named work was completed by Chekube. Replace them with owned, permission-cleared project photography and factual project details before presenting this as a verified professional portfolio.

Unsplash license: https://unsplash.com/license. Attribution is not required under that license but is appreciated. Check image-specific rights for recognizable people, private property, artwork, logos, or trademarks before commercial use.

## Brand and accessibility details

- The custom `C` favicon is supplied as SVG, 32px PNG, Apple touch icon, and 192px / 512px installable-app icons.
- The site uses a dark charcoal/forest palette with warm brass accents and soft ivory text. Key text/accent combinations exceed WCAG AA contrast thresholds; buttons and compact controls use high-contrast states and touch-friendly sizing.
- Keyboard support includes Escape-to-close mobile navigation and the gallery viewer, arrow-key gallery navigation, and arrow-key scrolling through project stages. Reduced-motion preferences are respected.
- A custom 404 page, skip link, semantic page landmarks, meta descriptions, Open Graph metadata, and a web manifest are included.

## Publish on GitHub Pages

1. Extract the ZIP and upload the **contents** of this folder to the repository root.
2. In GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select the branch (usually `main`) and `/ (root)`, then save.
4. Wait for GitHub Pages to publish the site and open the generated URL.

Because this is a static site, no PHP, database, server environment or secrets are required.
