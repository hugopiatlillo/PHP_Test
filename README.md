# Versalo landing page

A responsive, dependency-free landing page for the fictional Versalo Shopify translation product.

## Included

- `index.html` — semantic landing page, SEO metadata, Open Graph metadata, and signup form
- `styles.css` — responsive layout and styling
- `script.js` — inline form validation and the required `dataLayer` event
- `social-preview.svg` — Open Graph / social sharing artwork
- `favicon.svg` — site icon
- `netlify.toml` — static publish directory and basic response headers

## Run locally

Open `index.html` in a browser. For a local web server, run:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Form behavior

The form validates the name and email in the browser. A valid submission shows an on-page success message without reloading and pushes this event:

```javascript
window.dataLayer.push({ event: "generate_lead", plan: "starter" });
```

No backend endpoint or email provider was specified in the assessment, so this version demonstrates the required front-end signup flow and analytics event. Connect a form service or backend if real lead storage is required.

## Deploy to GitHub Pages

The site is served from the repository root on the `main` branch:

- Live URL: https://hugopiatlillo.github.io/PHP_Test/
- `.nojekyll` disables Jekyll processing so every file is published as-is.

To enable it on a fresh repository: **Settings** → **Pages** → **Build and deployment**,
source **Deploy from a branch**, branch `main`, folder `/ (root)`.

Each push to `main` republishes the site after about a minute.

## Deploy to Netlify (alternative)

`netlify.toml` is kept for a Netlify deploy: empty build command, publish directory `.`.

## When the URL changes

The absolute URLs in `index.html` must match the deployed origin:
- the canonical link
- `og:url`
- `og:image`
- `twitter:image`

## Final checks

- Test the page at a 390px viewport.
- Submit the form with an empty name and an invalid email to verify field-level errors.
- Submit valid details and confirm the success state appears without a reload.
- In browser developer tools, confirm `window.dataLayer` contains one `generate_lead` event with `plan: "starter"`.
- Run the deployed URL through https://pagespeed.web.dev/ and check the mobile score.
