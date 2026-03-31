# Amish Singh — Developer Portfolio

A professional single-page portfolio for **Amish Singh**, Data Scientist specialising in Generative AI, NLP, and Computer Vision. Built with vanilla HTML5, CSS3, and JavaScript — no frameworks, no build-time dependencies for development.

---

## Features

- Animated hero section with gradient background and staggered entry effects
- Scroll-triggered animations (fade-in, slide-in, scale-in) via Intersection Observer
- Sticky navigation with active-section highlighting
- Mobile-first responsive layout (breakpoints at 576 px, 768 px, 992 px, 1200 px)
- Hamburger menu for mobile with smooth slide-in panel
- Animated statistics counters in the About section
- Skills grid with hover effects and staggered reveal
- Alternating timeline layout for the Experience section
- Project cards loaded dynamically from `data/projects.json`
- Lazy-loaded project images
- Publications & Honors section with award and paper cards
- Contact section with mailto, LinkedIn, GitHub, and Kaggle links
- Downloadable resume (PDF)
- `prefers-reduced-motion` support — all animations are disabled for users who prefer it
- WCAG AA colour-contrast compliance throughout
- Semantic HTML5 with ARIA labels and keyboard navigation

---

## File Structure

```
portfolio/
├── index.html              # Main HTML — all sections, semantic markup
├── build.js                # Node.js minification script (no external deps)
├── README.md               # This file
│
├── css/
│   ├── variables.css       # CSS custom properties (colours, spacing, typography)
│   ├── styles.css          # Base styles, layout, component styles
│   ├── animations.css      # Keyframes, scroll-animation classes, reduced-motion
│   └── responsive.css      # Media queries (mobile-first)
│
├── js/
│   ├── navigation.js       # Sticky nav, smooth scroll, active-link highlighting
│   ├── animations.js       # Intersection Observer setup, counter animation
│   ├── projects.js         # Fetches projects.json, renders project cards
│   └── main.js             # Entry point — initialises all modules
│
├── assets/
│   ├── images/
│   │   ├── profile.jpg     # Profile photo (replace with actual photo)
│   │   └── projects/       # Project screenshots (one per project)
│   ├── icons/              # SVG icons (if any standalone icon files)
│   └── resume.pdf          # Downloadable resume
│
└── data/
    └── projects.json       # Project data (title, description, tech, links)
```

---

## Local Development

No build step is required for development — open `index.html` directly in a browser, or serve it with any static file server.

### Option A — Python (built-in)

```bash
cd portfolio
python -m http.server 8080
# Open http://localhost:8080
```

### Option B — Node.js `serve`

```bash
npx serve portfolio
# Open the URL printed in the terminal
```

### Option C — VS Code Live Server

Install the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension, right-click `index.html`, and choose **Open with Live Server**.

---

## Production Build (Minification)

Run the included `build.js` script to produce minified CSS and JS files in a `dist/` folder:

```bash
# Requires Node.js 14+
node portfolio/build.js
```

The script:
1. Minifies all four CSS files → `dist/css/*.min.css` (typically 27–55 % smaller)
2. Minifies all four JS files → `dist/js/*.min.js` (typically 33–52 % smaller)
3. Copies `index.html` to `dist/index.html` with asset references updated to the minified files
4. Copies `assets/` and `data/` into `dist/` unchanged

Deploy the contents of `dist/` to your hosting provider.

---

## Deployment

### GitHub Pages

1. Push the repository to GitHub.
2. Go to **Settings → Pages**.
3. Set **Source** to the branch and folder containing your files (e.g. `main` / `/ (root)` if deploying the `portfolio/` folder directly, or `main` / `docs` if you rename it).
4. Click **Save**. Your site will be live at `https://<username>.github.io/<repo>/`.

> Tip: if you run `node build.js` first and want to deploy only `dist/`, push `dist/` to a `gh-pages` branch or use a GitHub Actions workflow.

**GitHub Actions example** (`.github/workflows/deploy.yml`):

```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: '20' }
      - run: node portfolio/build.js
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./portfolio/dist
```

---

### Netlify

**Drag-and-drop (quickest)**

1. Run `node portfolio/build.js`.
2. Go to [app.netlify.com](https://app.netlify.com) → **Add new site → Deploy manually**.
3. Drag the `portfolio/dist/` folder onto the upload area.

**Git-connected deployment**

1. Push the repo to GitHub/GitLab/Bitbucket.
2. In Netlify: **Add new site → Import an existing project**.
3. Set **Base directory** to `portfolio`, **Build command** to `node build.js`, and **Publish directory** to `portfolio/dist`.
4. Click **Deploy site**.

Netlify will rebuild automatically on every push to `main`.

---

### Vercel

1. Install the Vercel CLI: `npm i -g vercel`
2. From the `portfolio/` directory:

```bash
cd portfolio
vercel
```

Follow the prompts. Vercel detects a static site automatically.

**Or via the Vercel dashboard:**

1. Import the GitHub repository.
2. Set **Root Directory** to `portfolio`.
3. Set **Build Command** to `node build.js` and **Output Directory** to `dist`.
4. Click **Deploy**.

---

### AWS S3 + CloudFront

```bash
# 1. Build
node portfolio/build.js

# 2. Sync to S3 (replace <bucket> with your bucket name)
aws s3 sync portfolio/dist/ s3://<bucket>/ --delete

# 3. Invalidate CloudFront cache (replace <distribution-id>)
aws cloudfront create-invalidation \
  --distribution-id <distribution-id> \
  --paths "/*"
```

Enable **Static website hosting** on the S3 bucket and set the index document to `index.html`.

---

## Performance Optimisation Notes

| Area | Recommendation |
|---|---|
| Images | Compress with [Squoosh](https://squoosh.app/) or `imagemin`. Convert to WebP; serve with `<picture>` fallback. Target: profile ≤ 100 KB, project images ≤ 150 KB each. |
| Fonts | The Google Fonts `display=swap` parameter is already set. Consider self-hosting fonts for offline support. |
| CSS/JS | Use `build.js` to minify before deploying (27–55 % size reduction). |
| Caching | Set `Cache-Control: max-age=31536000, immutable` on versioned assets; `no-cache` on `index.html`. |
| Lazy loading | Project images use `loading="lazy"` and an Intersection Observer fallback. |
| Animations | All scroll animations use CSS `transition` (GPU-composited `opacity` and `transform` only) — no layout thrashing. |

### Running a Lighthouse Audit Locally

```bash
# Install the Lighthouse CLI
npm install -g lighthouse

# Serve the site first (in a separate terminal)
npx serve portfolio/dist -p 8080

# Run the audit
lighthouse http://localhost:8080 --output html --output-path ./lighthouse-report.html --view
```

Alternatively, open Chrome DevTools → **Lighthouse** tab → **Analyse page load**.

---

## Browser Support

| Browser | Version |
|---|---|
| Chrome | Latest 2 versions |
| Firefox | Latest 2 versions |
| Safari | Latest 2 versions |
| Edge | Latest 2 versions |
| iOS Safari | iOS 14+ |
| Chrome for Android | Latest |

The portfolio uses standard CSS Grid, Flexbox, CSS custom properties, and the Intersection Observer API — all widely supported in modern browsers. No polyfills are required for the target audience.

---

## Customisation

- **Content**: Edit `index.html` directly for text changes. Update `data/projects.json` to add, remove, or modify projects.
- **Colours**: All colours are defined as CSS custom properties in `css/variables.css`.
- **Animations**: Timing and easing values live in `css/animations.css`.
- **Profile photo**: Replace `assets/images/profile.jpg` with your photo. The `<img>` tag in `index.html` references this path.

---

## License

© 2026 Amish Singh. All rights reserved.
