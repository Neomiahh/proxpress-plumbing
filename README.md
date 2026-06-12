# ProXpress Plumbing Atlanta & Drain Cleaning

Professional plumbing company website for **ProXpress Plumbing Atlanta & Drain Cleaning**.

## Pages

| Page | File |
|------|------|
| Homepage | `index.html` |
| Services | `services.html` |
| About | `about.html` |
| Reviews | `reviews.html` |
| Contact | `contact.html` |
| Service subpages | `services/*.html` (11 pages) |

## Preview locally

Open `index.html` in a browser, or run a local server:

```powershell
cd C:\Users\Nehem\Projects\proxpress-plumbing
python -m http.server 8080
```

Then visit http://localhost:8080

## Deploy

This is a static site — deploy to any host:

- **Netlify** — drag the folder onto [app.netlify.com/drop](https://app.netlify.com/drop)
- **GitHub Pages** — push to a repo and enable Pages
- **Vercel** — import the folder as a static site

## Contact form

The contact form shows a success message on submit. To receive real submissions, connect it to [Formspree](https://formspree.io), Netlify Forms, or similar by updating the form action in `contact.html`.

## Brand colors

- Navy: `#0c1a2e`
- Orange: `#f97316`

## Phone CTAs

All "Call Now" buttons use `href="tel:+14703004122"` for one-tap calling on mobile.
