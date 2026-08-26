# Profile Portfolio — Nkoe Iniobong Francis

A fast, accessible frontend portfolio built with HTML, CSS, and vanilla JavaScript. Features a responsive hero + profile card (`image/profilepic.jpeg`), project showcase, skills overview, and validated contact form. Includes dark/light theme (saved preference + OS fallback), mobile navigation, and reveal-on-scroll animations.

## Features

- Responsive layout — hero, project grid, and contact form
- Dark/light theme toggle with `localStorage` + `prefers-color-scheme` fallback
- Accessible navigation (skip link, `aria-expanded`/`aria-controls`, Escape to close, focus-visible rings)
- Contact form with live validation, `aria-invalid` + `aria-describedby`, and status `aria-live`
- Reveal animations with `IntersectionObserver` + `prefers-reduced-motion` support
- Performance: `loading="lazy"` for project images, `defer` for script, preconnect for fonts

## Tech

- HTML5 (semantic, a11y)
- CSS3 (custom properties, `color-mix` with fallback)
- JavaScript (no build step)

## Project Structure

```
.
├── index.html          # Main page — update copy, links, and email here
├── styles.css          # Theme + layout (edit :root vars for colors)
├── script.js           # Theme, nav, reveal, form validation
└── image/
    └── profilepic.jpeg # Replace with your portrait (400×500+ recommended)
```

## Local Usage

1. Open `index.html` directly in your browser, or run a local server:
   ```bash
   # Python
   py -m http.server 8000
   # then open http://localhost:8000

   # Node (if installed)
   npx serve .
   ```
2. Edit content in `index.html`, styles in `styles.css`, and email in the `mailto:` links.
3. Replace `image/profilepic.jpeg` with your own photo — keep the filename or update `index.html:63`.

## Contact Form

The form validates client-side and shows a success message. It does **not** send email by itself. To make it send:

- **Formspree:** set `<form action="https://formspree.io/f/YOUR_ID" method="POST">` and remove `novalidate` handling in `script.js:90`, or keep JS validation and `fetch` to Formspree.
- **Netlify Forms:** add `data-netlify="true"` to the form when hosting on Netlify.

## Deployment — GitHub Pages (this repo: Blqckhawk/Profile-Portfolio)

1. Ensure all files are on `main` in the repo root (this project already is).
2. On GitHub: **Settings → Pages**
   - **Source:** Deploy from a branch
   - **Branch:** `main` / `(root)` folder → **Save**
3. Wait ~1 min — your site appears at `https://Blqckhawk.github.io/Profile-Portfolio/`
4. For future updates: `git add . && git commit -m "Update portfolio" && git push origin main` — Pages redeploys automatically.

> If you use a custom domain, add it under Settings → Pages → Custom domain and add the `CNAME` DNS record.

## Accessibility & Performance Notes

- Skip link (`index.html:23`), `aria-invalid` on inputs, `role="alert"` on errors, focus-visible rings (`styles.css:44`)
- Respects `prefers-reduced-motion` and `prefers-color-scheme`
- `color-mix` has an `rgba` fallback for older browsers

## License

Open source — feel free to fork and customize.
