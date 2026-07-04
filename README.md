# Beast of Reincarnation Guide

An English static guide site for **Beast of Reincarnation**, designed for GitHub Pages deployment.

## What's included

- `index.html` - main guide hub page
- `styles.css` - responsive visual styling
- `script.js` - guide filters and local progress tracker
- `404.html` - fallback page for GitHub Pages
- `robots.txt` and `sitemap.xml` - crawl discovery files
- `.nojekyll` - disables Jekyll processing
- `.github/workflows/deploy.yml` - GitHub Pages deployment workflow

## Deploy to GitHub Pages

1. Create a new GitHub repository.
2. Upload all files from this package to the repository root.
3. Commit to the `main` branch.
4. In GitHub, open **Settings > Pages**.
5. Under **Build and deployment**, choose **GitHub Actions** as the source.
6. Push a new commit or run the workflow manually from **Actions > Deploy static site to GitHub Pages**.

After deployment, GitHub will show the live Pages URL in the workflow summary.

## Custom domain

If you use a custom domain, add a `CNAME` file in the repository root:

```txt
www.example.com
```

Then configure your DNS provider according to GitHub Pages documentation.

## SEO checklist before publishing

- Replace the placeholder canonical URL in `index.html`.
- Replace every `https://example.com/` canonical, sitemap, and robots URL with your final site URL.
- Add Google Search Console and Bing Webmaster Tools verification if needed.
- Update release information whenever storefront dates, preload timing, PC specs, or review embargo details change.
- Keep spoiler-heavy walkthrough pages separate from spoiler-light release and beginner pages.

## Local preview

Open `index.html` directly in a browser. No build step is required.
