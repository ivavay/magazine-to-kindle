<img width="1399" height="749" alt="Screenshot 2026-12-21 at 8 48 32 AM" src="https://github.com/user-attachments/assets/fa7e7ce4-3274-4cc3-b601-03e99bba381c" />
<img width="3024" height="4032" alt="IMG_5179" src="https://github.com/user-attachments/assets/c27ae392-53cc-4d62-bf4e-ac0952a92d98" />


# Offprint

Offprint turns saved essays and poems into a personal reading issue that you can download as an EPUB and read on Kindle.

No account is required. Your saved articles stay in this browser.

## Try the live app

Open [Offprint](https://magazine-to-kindle.vercel.app/).

The app includes a few sample essays so you can try the issue preview and EPUB download immediately. To add your own articles, use the Offprint Chrome extension.

## Install the Chrome extension

The extension is included in this repository and currently needs to be loaded manually in Chrome.

1. Download or clone this repository to your computer.
2. Open `chrome://extensions` in Chrome.
3. Turn on **Developer mode**.
4. Click **Load unpacked**.
5. Select the repository's `extension` folder.
6. Make sure **Offprint Save** appears in your extensions list.

## Save an article

To try the app without the extension, click the sample article under **Saved for later** and download an EPUB.

To add your own article:

1. Open an essay or poem that you can read in Chrome.
2. Click the Offprint extension icon, or right-click the page and choose **Save to Offprint**.
3. Return to [the live app](https://magazine-to-kindle.vercel.app/).
4. Click **Import saved**.

The saved article should appear under **Saved for later**.

The extension only saves text and metadata already visible in the browser. It does not bypass paywalls. You need to be able to read the article in your browser first.

## Create and download an issue

1. Click the articles or poems you want to include under **Saved for later**.
2. Scroll horizontally through **All pages** to preview the cover, contents, and article pages.
3. Click **Download EPUB**.
4. Open the downloaded EPUB with Kindle Previewer, the Kindle app, or send it to your Kindle using Amazon's Send to Kindle service.

## If something does not work

- **Import saved does nothing:** Open `chrome://extensions`, click **Reload** on Offprint Save, then refresh the live app.
- **The extension cannot save a page:** Try a normal article page. Chrome does not allow extensions to run on some internal browser pages, the Chrome Web Store, and certain PDF viewers.
- **The article is missing text:** The page may hide its content behind a paywall or render it in a way the simple extractor cannot read.
- **Images are missing from the EPUB:** Some publications block browser image downloads. The text can still be included.

## Local development

If you want to run the app locally instead of using the live version:

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite. The extension manifest supports both localhost and the deployed app.

To verify a production build:

```bash
npm run build
npm run preview
```

## Deployment

The web app is a static Vite site. It can be deployed to Vercel, Netlify, Cloudflare Pages, or another static host.

For Vercel, import the repository and use:

- Build command: `npm run build`
- Output directory: `dist`

The included `vercel.json` records these settings.

## Data and privacy

Saved articles and issues are stored in IndexedDB in the current browser profile. There is no account, server database, or cross-device sync yet. Clearing browser site data removes the local library.
