import { StrictMode, useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { db, type SavedItem } from "./db";
import { createEpub } from "./epub";
import "./styles.css";

const ISSUE_TITLE = new Intl.DateTimeFormat("en-US", { month: "long" }).format(new Date());
const SAMPLE_IMAGE_URL = "https://substackcdn.com/image/fetch/%24s_%21SOSq%21%2Cw_1456%2Cc_limit%2Cf_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F01f8c857-082e-428a-8bfa-fb9b2386bbf7_2400x1889.jpeg";
const SAMPLE_ITEM: SavedItem = {
  id: "sample-starting-from-nix-creative-aliveness",
  title: "sustaining creative aliveness while working a full time job",
  publication: "starting from nix",
  type: "Essay",
  minutes: 13,
  imageClass: "image-1",
  url: "https://www.startingfromnix.com/p/sustaining-creative-aliveness-while",
  author: "Nix",
  sourceName: "Substack",
  imageUrl: SAMPLE_IMAGE_URL,
  imageUrls: [SAMPLE_IMAGE_URL],
  contentHtml: "This essay explores how creative work can survive alongside a demanding full-time job. It begins with the practical reality of writing in small pockets—on planes, in hotel bars, and around long workdays.\n\nThe piece looks at artists and writers who made meaningful work while holding other jobs, and asks what becomes possible when writing is treated as a practice of discovery rather than a primary professional identity.\n\nIt closes with practical ways to protect creative energy: notice when your mind is most alert, build small recurring rituals, ask trusted friends for accountability, and let the material of everyday work feed the work you make.",
  source: "demo",
  savedAt: new Date("2026-04-15T00:00:00Z").getTime(),
};
const SAMPLE_ITEMS: SavedItem[] = [
  SAMPLE_ITEM,
  {
    id: "sample-henrik-karlsson-boredom",
    title: "Bliss—a-second-by-second joy and gratitude at the gift of being alive, conscious—lies on the other side of crushing, crushing boredom",
    publication: "Escaping Flatland",
    type: "Essay",
    minutes: 14,
    imageClass: "image-2",
    url: "https://substack.com/@henrikkarlsson/p-227965427",
    author: "Henrik Karlsson",
    sourceName: "Substack",
    imageUrl: "https://substackcdn.com/image/fetch/$s_!NKEl!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc49b9603-9bfa-403d-8486-ca761a942a3f_2000x1510.png",
    imageUrls: [
      "https://substackcdn.com/image/fetch/$s_!NKEl!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc49b9603-9bfa-403d-8486-ca761a942a3f_2000x1510.png",
      "https://substackcdn.com/image/fetch/$s_!o5Ee!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F7f8c8239-de4f-4cd1-9b1e-bcd278a1c8c6_1280x925.jpeg",
      "https://substackcdn.com/image/fetch/$s_!rJb0!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F955b2ed1-4302-43ad-b191-6819e5bea185_1618x1616.jpeg",
    ],
    contentHtml: "This essay begins with a night of crushing boredom: a twelve-hour shift spent reading hundreds of pages in a windowless factory cubicle. The experience becomes a way into thinking about David Foster Wallace’s The Pale King and the strange spiritual challenge of modern tedium.\n\nIt distinguishes the boredom that comes from being unstimulated from the kind that forces us to numb ourselves, then asks what attention, empathy, and moral imagination can do in the face of work that feels alienating.\n\nThe essay ultimately turns toward the world outside the cubicle: the predawn sky, the gravel underfoot, and the possibility that choosing presence can help ordinary experience become vivid again.",
    source: "demo",
    savedAt: new Date("2026-12-06T00:00:00Z").getTime(),
  },
  {
    id: "sample-serena-chao-allure-of-cities",
    title: "the allure of cities (to me)",
    publication: "where is coriils?",
    type: "Essay",
    minutes: 10,
    imageClass: "image-3",
    url: "https://substack.com/home/post/p-227525008",
    author: "Serena Chao",
    sourceName: "Substack",
    imageUrl: "https://substackcdn.com/image/fetch/$s_!rsCT!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F75eace6f-05ec-4ecd-ab23-3f488173817a_1200x1800.jpeg",
    imageUrls: [
      "https://substackcdn.com/image/fetch/$s_!rsCT!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F75eace6f-05ec-4ecd-ab23-3f488173817a_1200x1800.jpeg",
      "https://substackcdn.com/image/fetch/$s_!vPXY!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F80fbd317-0f53-4ed2-afd7-f80eaf371c0f_2304x4096.jpeg",
    ],
    contentHtml: "This essay follows a December journey through Paris, Basel, Strasbourg, Colmar, Stuttgart, Istanbul, Sofia, and Vienna. Travel becomes a way to notice how cities shape the people who live in them—and why the author keeps returning to streets, trains, markets, and unfamiliar places.\n\nAlong the way, the piece considers the tension between a love of travel and the responsibilities of living through climate change. It also reflects on cities as entry points into culture, study, community, and a life built from intentional side quests.\n\nThe result is a personal argument for curiosity: not every desire needs a perfect justification before it can be followed with care.",
    source: "demo",
    savedAt: new Date("2026-12-19T00:00:00Z").getTime(),
  },
];

function SavedItemCard({ item, selected, onToggle }: { item: SavedItem; selected: boolean; onToggle: () => void }) {
  return (
    <button className={`saved-item ${selected ? "is-selected" : ""}`} type="button" aria-pressed={selected} onClick={onToggle}>
      {item.imageUrl ? <img className="saved-image saved-image-real" src={item.imageUrl} alt="" /> : <span className={`saved-image ${item.imageClass}`} aria-hidden="true" />}
      <span className="saved-type">{item.type}</span>
      <span className="saved-add">{selected ? "✓" : "+"}</span>
      <span className="saved-title">{item.title}</span>
      <span className="saved-author">{item.author || item.publication}</span>
      <span className="saved-time">{item.minutes} min</span>
    </button>
  );
}

function CoverPage({ selected }: { selected: SavedItem[] }) {
  return (
    <article className="page cover-page">
      <div className="cover-collage">
        {selected.map((item) => item.imageUrl
          ? <img key={item.id} className="cover-tile cover-image-real" src={item.imageUrl} alt={`${item.title} image`} />
          : <div key={item.id} className={`cover-tile ${item.imageClass}`} aria-label={`${item.title} image`} />)}
      </div>
      <div className="cover-copy">
        <div className="cover-topline">
          <span className="cover-name">{ISSUE_TITLE}</span>
          <span className="cover-number">2026</span>
        </div>
      </div>
    </article>
  );
}

function ContentsPage({ selected }: { selected: SavedItem[] }) {
  return (
    <article className="page">
      <span className="page-kicker">Inside · contents</span>
      <div className="toc-title">{ISSUE_TITLE}</div>
      <ol className="toc">
        {selected.map((item, index) => <li key={item.id}>
          <span>{String(index + 1).padStart(2, "0")}</span>
          <span className="toc-entry">
            <span className="toc-piece-title">{item.title}</span>
            <span className="toc-meta">{item.author || item.publication} · {item.type} · {item.minutes} min</span>
          </span>
        </li>)}
      </ol>
    </article>
  );
}

function splitPreviewText(content?: string, hasImage = false) {
  const paragraphs = (content || "")
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
  if (paragraphs.length === 0) return [];

  const blocks = paragraphs.flatMap((paragraph) => {
    const sentences = paragraph.match(/[^.!?]+[.!?]+|[^.!?]+$/g)?.map((sentence) => sentence.trim()).filter(Boolean) || [paragraph];
    const paragraphSegments = sentences.flatMap((sentence) => {
      if (sentence.length <= 400) return [sentence];
      const words = sentence.split(/\s+/).filter(Boolean);
      const pieces: string[] = [];
      let current: string[] = [];
      let length = 0;
      for (const word of words) {
        if (length + word.length + 1 > 400 && current.length > 0) {
          pieces.push(current.join(" "));
          current = [];
          length = 0;
        }
        current.push(word);
        length += word.length + 1;
      }
      if (current.length > 0) pieces.push(current.join(" "));
      return pieces;
    });
    return paragraphSegments.map((text, index) => ({ text, paragraphBreakBefore: index === 0 }));
  });

  const pages: string[] = [];
  let pageBlocks: { text: string; paragraphBreakBefore: boolean }[] = [];
  let pageLength = 0;

  for (const block of blocks) {
    const separatorLength = pageBlocks.length ? (block.paragraphBreakBefore ? 2 : 1) : 0;
    const nextLength = pageLength + block.text.length + separatorLength;
    const pageCapacity = pages.length === 0 ? (hasImage ? 800 : 1200) : 1000;
    if (nextLength > pageCapacity && pageBlocks.length > 0) {
      pages.push(pageBlocks.map((pageBlock, index) => `${index > 0 ? (pageBlock.paragraphBreakBefore ? "\n\n" : " ") : ""}${pageBlock.text}`).join(""));
      pageBlocks = [];
      pageLength = 0;
    }
    pageBlocks.push(block);
    pageLength += block.text.length + (pageBlocks.length > 1 ? (block.paragraphBreakBefore ? 2 : 1) : 0);
  }

  if (pageBlocks.length > 0) {
    pages.push(pageBlocks.map((pageBlock, index) => `${index > 0 ? (pageBlock.paragraphBreakBefore ? "\n\n" : " ") : ""}${pageBlock.text}`).join(""));
  }
  return pages;
}

function getSourceLabel(item: SavedItem) {
  if (item.sourceName) return item.sourceName;
  if (!item.url) return "";

  try {
    const hostname = new URL(item.url).hostname.replace(/^www\./, "");
    return hostname.includes("substack.com") ? "Substack" : hostname;
  } catch {
    return "";
  }
}

function ArticlePage({ item, imageUrl, pageText, pageNumber, continued = false }: { item: SavedItem; imageUrl?: string; pageText: string; pageNumber: number; continued?: boolean }) {
  const textBlocks = pageText.split(/\n{2,}/).filter(Boolean);

  return (
    <article className={`page article-page ${imageUrl ? "has-image" : ""}`}>
      <span className="article-source">{[item.publication, getSourceLabel(item)].filter(Boolean).join(" · ")}</span>
      {!continued && <h3>{item.title}</h3>}
      {imageUrl && <img className="article-preview-image" src={imageUrl} alt="" />}
      {pageText
        ? <div className={`article-text ${continued ? "continuation-text" : ""}`}>{textBlocks.map((block, index) => <p key={`${item.id}-${pageNumber}-${index}`}>{block}</p>)}</div>
        : <div className="article-lines" />}
    </article>
  );
}

function App() {
  const [items, setItems] = useState<SavedItem[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isImporting, setIsImporting] = useState(false);
  const [importMessage, setImportMessage] = useState("");
  const [isExporting, setIsExporting] = useState(false);
  const importRequestRef = useRef<string | null>(null);
  const selected = useMemo(() => items.filter((item) => selectedIds.includes(item.id)), [items, selectedIds]);

  useEffect(() => {
    let active = true;

    async function loadLocalLibrary() {
      await db.savedItems.bulkPut(SAMPLE_ITEMS);
      const localItems = await db.savedItems.orderBy("savedAt").toArray();
      const existingIssue = await db.issues.get("current");
      const localItemIds = new Set(localItems.map((item) => item.id));
      const localIssueIds = existingIssue?.itemIds.filter((id) => localItemIds.has(id)) ?? [];

      if (!active) return;
      setItems(localItems);
      setSelectedIds(localIssueIds);
      setIsLoading(false);
    }

    void loadLocalLibrary();
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (isLoading) return;
    void db.issues.put({
      id: "current",
      title: ISSUE_TITLE,
      itemIds: selectedIds,
      status: selectedIds.length ? "ready" : "draft",
      updatedAt: Date.now(),
    });
  }, [isLoading, selectedIds]);

  const toggleItem = (id: string) => {
    setSelectedIds((current) => current.includes(id) ? current.filter((itemId) => itemId !== id) : [...current, id]);
  };

  const importFromExtension = () => {
    const requestId = crypto.randomUUID();
    importRequestRef.current = requestId;
    setIsImporting(true);
    setImportMessage("");
    window.postMessage({ source: "offprint-web", type: "get-saved-items", requestId }, window.location.origin);

    window.setTimeout(() => {
      if (importRequestRef.current !== requestId) return;
      importRequestRef.current = null;
      setIsImporting(false);
      setImportMessage("No extension response. Is the Offprint extension installed?");
    }, 1500);
  };

  const exportEpub = async () => {
    if (selected.length === 0) return;
    setIsExporting(true);
    setImportMessage("");
    try {
      const epub = await createEpub(selected, ISSUE_TITLE);
      const blob = new Blob([epub], { type: "application/epub+zip" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `offprint-${ISSUE_TITLE.toLowerCase()}.epub`;
      link.click();
      URL.revokeObjectURL(url);
      setImportMessage("EPUB downloaded. Send it to Kindle when ready.");
    } catch {
      setImportMessage("The EPUB could not be created. Try importing the article again.");
    } finally {
      setIsExporting(false);
    }
  };

  useEffect(() => {
    const handleExtensionMessage = (event: MessageEvent) => {
      if (event.source !== window || event.data?.source !== "offprint-extension") return;
      if (event.data.requestId !== importRequestRef.current) return;

      const importedItems = Array.isArray(event.data.items) ? event.data.items : [];
      importRequestRef.current = null;
      setIsImporting(false);

      if (importedItems.length === 0) {
        setImportMessage("The extension has no saved articles yet.");
        return;
      }

      void db.savedItems.bulkPut(importedItems).then(async () => {
        setItems(await db.savedItems.orderBy("savedAt").toArray());
        setImportMessage(`${importedItems.length} saved ${importedItems.length === 1 ? "item" : "items"} imported.`);
      });
    };

    window.addEventListener("message", handleExtensionMessage);
    return () => window.removeEventListener("message", handleExtensionMessage);
  }, []);

  if (isLoading) {
    return <div className="loading-screen">Loading your library…</div>;
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">offprint</div>
        <nav className="nav-links"><span>Current issue</span></nav>
        <div className="topbar-actions">
          <button className="import-button" type="button" onClick={importFromExtension} disabled={isImporting}>
            {isImporting ? "Importing…" : "Import saved"}
          </button>
          <div className="avatar">iv</div>
        </div>
      </header>

      <section className="heading"><h1>{ISSUE_TITLE}</h1></section>

      <section className="saved-section" aria-labelledby="saved-heading">
        <h2 className="section-title" id="saved-heading">Saved for later</h2>
        {importMessage && <p className="import-message" role="status">{importMessage}</p>}
        <div className="saved-row">
          {items.length === 0
            ? <p className="library-empty">Save an article with the Offprint extension to begin.</p>
            : items.map((item) => <SavedItemCard key={item.id} item={item} selected={selectedIds.includes(item.id)} onToggle={() => toggleItem(item.id)} />)}
        </div>
      </section>

      <main className="preview-section">
        <div className="preview-header">
          <h2>All pages</h2>
          <div className="preview-actions">
            <button className="export-button" type="button" onClick={() => void exportEpub()} disabled={!selected.length || isExporting}>
              {isExporting ? "Preparing EPUB…" : "Download EPUB"}
            </button>
          </div>
        </div>
        <div className="preview-track">
          {!selected.length && <div className="empty-preview"><div><strong>Your issue is empty.</strong>Add pieces above to see the complete preview.</div></div>}
          {selected.length > 0 && <>
            <CoverPage selected={selected} />
            <ContentsPage selected={selected} />
            {selected.flatMap((item, itemIndex) => {
              const images = item.imageUrls?.length ? item.imageUrls : item.imageUrl ? [item.imageUrl] : [];
              const pages = splitPreviewText(item.contentHtml, images.length > 0);
              const pageTexts = pages.length > 0 ? pages : [""];
              return pageTexts.map((pageText, pageIndex) => (
                <ArticlePage
                  key={`${item.id}-page-${pageIndex}`}
                  item={item}
                  imageUrl={images[pageIndex]}
                  pageText={pageText}
                  pageNumber={3 + selected.slice(0, itemIndex).reduce((total, previous) => {
                    const previousImages = previous.imageUrls?.length ? previous.imageUrls : previous.imageUrl ? [previous.imageUrl] : [];
                    return total + Math.max(1, splitPreviewText(previous.contentHtml, previousImages.length > 0).length);
                  }, 0) + pageIndex}
                  continued={pageIndex > 0}
                />
              ));
            })}
          </>}
        </div>
      </main>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(<StrictMode><App /></StrictMode>);
