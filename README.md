# Experimental Gravity website

Code for the [Experimental Gravity](https://matthewocallaghan.github.io/eg-website/) landing page.

Built with [Eleventy](https://www.11ty.dev/) (Nunjucks templates + a JSON data cascade), Sass, PostCSS and esbuild, and deployed to GitHub Pages. Pushes to `master` auto-deploy via GitHub Actions (`.github/workflows/deploy.yml`).

## Development

```
npm install
npm run dev
```

This starts Eleventy's dev server with live reload at `http://localhost:8080`, alongside a Sass watcher.

## Building

```
npm run build
```

Builds the full production site into `dist/`: Eleventy renders the HTML, Sass compiles to CSS, PostCSS (autoprefixer + cssnano) and PurgeCSS minify/trim the CSS, and esbuild minifies the JS.

## Deployment

Deployment is automatic: merging to `master` triggers the GitHub Actions workflow, which builds the site and publishes `dist/` via GitHub Pages.

The repository's **Settings → Pages → Build and deployment** source must be set to "GitHub Actions" once, from the GitHub UI, before the workflow can deploy successfully.
