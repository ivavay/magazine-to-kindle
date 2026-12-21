# Offprint Save extension

This is the first local-only Chrome extension layer for Offprint.

## Load it in Chrome

1. Open `chrome://extensions`.
2. Enable **Developer mode**.
3. Choose **Load unpacked**.
4. Select this `extension` folder.
5. Start Offprint with `npm run dev`.

On an article that is readable in the browser, right-click and choose **Save to Offprint**. Return to [the deployed Offprint app](https://magazine-to-kindle.vercel.app/) and choose **Import saved**.

The extension stores a temporary queue in `chrome.storage.local`. Offprint copies those items into its own IndexedDB library. The extractor only reads text and metadata already visible in the page; it does not bypass publication access controls.
