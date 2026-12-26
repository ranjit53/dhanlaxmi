# Shree Dhanlaxmi Investment Pvt. Ltd. website

## Files
- `index.html` — homepage
- `about.html` — about and team page
- `services.html` — savings, loans and fixed deposit services
- `contact.html` — contact details and enquiry form
- `styles.css` — responsive styling
- `app.js` — Nepali/English language switch, mobile navigation and contact-form mailto handler
- `worker.js` — original Cloudflare Worker version, retained from the uploaded file
- `images/` — original company logo (`company-logo.webp`) and member portrait photos; see `images/README.md` for the exact filenames

## Run locally
Open `index.html` in a browser. For a local web server, run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy
Upload the HTML, CSS and JS files together to any static hosting provider. Keep all six site files in the same directory. The contact form currently opens the visitor's email application using a `mailto:` link; it does not submit to a server or store messages.

## Add member photos

The original company logo is saved as `images/company-logo.webp` and appears in the header on every page. Copy each member photo into the `images/` folder using the exact filename listed in `images/README.md`. Square JPG photos are recommended. Until a photo is added, the member card shows an empty round photo frame (no initials or letters). See `images/README.md` for simple photo-upload steps and exact filenames.
