# Chekube Engineering — static portfolio demo

A responsive, multi-page portfolio built with plain HTML, CSS and vanilla JavaScript. It has no backend, build step or package dependencies and can be hosted directly on GitHub Pages.

## Pages
- `index.html` — homepage
- `projects.html` — project index
- `bungalow.html`, `residence.html`, `office.html` — project details, image carousels and construction/design stages
- `about.html` — profile and field photography
- `contact.html` — contact details and a mailto-based enquiry form

## Publish on GitHub Pages
1. Create a GitHub repository and upload the contents of this folder (not the ZIP itself).
2. Open **Settings → Pages**.
3. Select **Deploy from a branch**, choose `main` and `/ (root)`, then save.
4. Open the published Pages URL after deployment completes.

## Customisation
- Global colours, spacing and typography are CSS variables at the top of `style.css`.
- Navigation and footer are repeated in each HTML page so the site remains deployable as simple static files.
- Project gallery data and stage text are in each project page's `data-slides` attribute and stage markup.
