const MENU_ID = "save-to-offprint";

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: MENU_ID,
    title: "Save to Offprint",
    contexts: ["page", "selection"],
  });
});

chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  if (info.menuItemId !== MENU_ID || !tab?.id) return;
  await saveTab(tab);
});

chrome.action.onClicked.addListener(async (tab) => {
  await saveTab(tab);
});

async function saveTab(tab) {
  if (!tab?.id) return;
  const results = await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: extractVisibleArticle,
  });
  const article = results[0]?.result;
  if (!article?.title) return;

  const stored = await chrome.storage.local.get({ savedItems: [] });
  const savedItems = stored.savedItems.filter((item) => item.url !== article.url);
  const nextItem = {
    ...article,
    id: `extension-${crypto.randomUUID()}`,
    source: "extension",
    savedAt: Date.now(),
    imageClass: `image-${(savedItems.length % 4) + 1}`,
  };

  await chrome.storage.local.set({ savedItems: [...savedItems, nextItem] });
}

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message?.type !== "get-saved-items") return;
  chrome.storage.local.get({ savedItems: [] }).then(({ savedItems }) => sendResponse({ items: savedItems }));
  return true;
});

function extractVisibleArticle() {
  const paragraphs = Array.from(document.querySelectorAll("article p, main p, p"))
    .map((paragraph) => paragraph.innerText.trim())
    .filter((text) => text.length > 40)
    .slice(0, 80);
  const text = paragraphs.join("\n\n");
  const minutes = Math.max(1, Math.round(text.split(/\s+/).filter(Boolean).length / 220));
  const publication = document.querySelector('meta[property="og:site_name"]')?.content || location.hostname.replace(/^www\./, "");
  const author = document.querySelector('meta[name="author"]')?.content || document.querySelector('[rel="author"]')?.textContent?.trim() || "";
  const imageUrl = document.querySelector('meta[property="og:image"]')?.content || "";
  const imageUrls = Array.from(document.querySelectorAll("article img, main img"))
    .map((image) => image.currentSrc || image.src)
    .filter(Boolean)
    .filter((url, index, urls) => urls.indexOf(url) === index)
    .slice(0, 8);
  const sourceName = location.hostname.includes("substack.com") ? "Substack" : location.hostname.replace(/^www\./, "");

  return {
    title: document.querySelector('meta[property="og:title"]')?.content || document.title,
    author,
    sourceName,
    publication,
    type: text.split(/\s+/).length < 1200 ? "Poem" : "Essay",
    minutes,
    url: location.href,
    imageUrl,
    imageUrls: imageUrls.length > 0 ? imageUrls : imageUrl ? [imageUrl] : [],
    contentHtml: text,
  };
}
