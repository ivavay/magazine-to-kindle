# Offprint

Offprint is a local-first reading app for turning saved essays and poems into personal EPUB issues for Kindle.

## Run locally

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite. The production build can be checked locally with:

```bash
npm run build
npm run preview
```

## Deploy the web app

The web app is a static Vite site. It can be deployed to Vercel, Netlify, Cloudflare Pages, or any static host.

For Vercel:

1. Import this repository into Vercel.
2. Keep the detected Vite framework settings, or use `npm run build` as the build command.
3. Use `dist` as the output directory.
4. Deploy.

The included `vercel.json` records these settings for repeatable deployments.

## Chrome extension after deployment

The extension is intentionally restricted to the Offprint app origin because its bridge can read the extension's saved queue. After deploying the web app:

1. Open `extension/manifest.json`.
2. Replace the localhost entries in `content_scripts.matches` with the exact deployed app URL, for example `https://your-domain.example/*`.
3. Reload the unpacked extension from `chrome://extensions`.

The extension can save readable content from any page where Chrome grants the active-tab permission. It only extracts text and metadata visible in the page; it does not bypass paywalls.

## Data and privacy

The app stores saved articles and issues in IndexedDB in the current browser profile. There is no account, server database, or cross-device sync yet. Clearing browser site data removes the local library.

EPUB creation happens in the browser. Images that block cross-origin fetching may be omitted from the exported EPUB.
