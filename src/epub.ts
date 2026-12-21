import { zipSync, strToU8 } from "fflate";
import type { SavedItem } from "./db";

function escapeXml(value: string) {
  return value.replace(/[<>&'\"]/g, (character) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '\"': "&quot;" }[character] || character));
}

function slug(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "piece";
}

function sourceLabel(item: SavedItem) {
  if (item.sourceName) return item.sourceName;
  if (!item.url) return "";
  try {
    const hostname = new URL(item.url).hostname.replace(/^www\./, "");
    return hostname.includes("substack.com") ? "Substack" : hostname;
  } catch {
    return "";
  }
}

function itemBody(item: SavedItem, hasImage: boolean) {
  const paragraphs = (item.contentHtml || "")
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
  const image = hasImage ? `<img class="article-image" src="../images/${slug(item.id)}.jpg" alt="" />` : "";
  const body = paragraphs.length > 0
    ? paragraphs.map((paragraph) => `<p>${escapeXml(paragraph)}</p>`).join("\n")
    : `<p>Saved from ${escapeXml(item.url || item.publication)}.</p>`;
  return `${image}${body}`;
}

function articleXhtml(item: SavedItem, hasImage: boolean) {
  const source = [item.publication, sourceLabel(item)].filter(Boolean).join(" · ");
  return `<?xml version="1.0" encoding="utf-8"?>
<html xmlns="http://www.w3.org/1999/xhtml"><head><title>${escapeXml(item.title)}</title><link rel="stylesheet" type="text/css" href="../styles.css" /></head><body>
<p class="source">${escapeXml(source)}</p><h1>${escapeXml(item.title)}</h1><p class="meta">${escapeXml(item.author || item.publication)} · ${escapeXml(item.type)} · ${item.minutes} min</p>
<main>${itemBody(item, hasImage)}</main></body></html>`;
}

export async function createEpub(items: SavedItem[], title = "The in-between") {
  const now = new Date().toISOString().slice(0, 10);
  const images = new Map<string, { bytes: Uint8Array; mediaType: string }>();

  await Promise.all(items.filter((item) => item.imageUrl).map(async (item) => {
    try {
      const response = await fetch(item.imageUrl!);
      if (!response.ok) return;
      const contentType = response.headers.get("content-type")?.split(";")[0] || "image/jpeg";
      images.set(item.id, { bytes: new Uint8Array(await response.arrayBuffer()), mediaType: contentType });
    } catch {
      // An image that blocks cross-origin fetching is simply omitted from the EPUB.
    }
  }));
  const manifestItems = items.map((item) => `<item id="${slug(item.id)}" href="text/${slug(item.id)}.xhtml" media-type="application/xhtml+xml" />`).join("");
  const spineItems = items.map((item) => `<itemref idref="${slug(item.id)}" />`).join("");
  const imageEntries = items.filter((item) => images.has(item.id)).map((item) => `<item id="image-${slug(item.id)}" href="images/${slug(item.id)}.jpg" media-type="${images.get(item.id)!.mediaType}" />`).join("");
  const files: Record<string, Uint8Array> = {
    "mimetype": strToU8("application/epub+zip"),
    "META-INF/container.xml": strToU8(`<?xml version="1.0"?><container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="OEBPS/package.opf" media-type="application/oebps-package+xml" /></rootfiles></container>`),
    "OEBPS/styles.css": strToU8(`body{font-family:Bookerly,Georgia,serif;line-height:1.55;margin:8%;color:#242424}h1{font-size:1.7em;line-height:1.05;font-weight:500}.source,.meta{font-family: sans-serif;font-size:.75em;color:#77736d;letter-spacing:.03em}.article-image{display:block;width:100%;max-height:18em;object-fit:cover;margin:1.5em 0}p{margin:0 0 1em}`),
    "OEBPS/nav.xhtml": strToU8(`<?xml version="1.0" encoding="utf-8"?><html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops"><head><title>${escapeXml(title)}</title></head><body><nav epub:type="toc"><h1>${escapeXml(title)}</h1><ol>${items.map((item) => `<li><a href="text/${slug(item.id)}.xhtml">${escapeXml(item.title)}</a></li>`).join("")}</ol></nav></body></html>`),
    "OEBPS/package.opf": strToU8(`<?xml version="1.0" encoding="utf-8"?><package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="book-id"><metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:identifier id="book-id">urn:uuid:offprint-${now}</dc:identifier><dc:title>${escapeXml(title)}</dc:title><dc:language>en</dc:language><meta property="dcterms:modified">${now}T00:00:00Z</meta></metadata><manifest><item id="nav" properties="nav" href="nav.xhtml" media-type="application/xhtml+xml" /><item id="css" href="styles.css" media-type="text/css" />${manifestItems}${imageEntries}</manifest><spine>${spineItems}</spine></package>`),
  };

  for (const item of items) {
    files[`OEBPS/text/${slug(item.id)}.xhtml`] = strToU8(articleXhtml(item, images.has(item.id)));
    const image = images.get(item.id);
    if (image) files[`OEBPS/images/${slug(item.id)}.jpg`] = image.bytes;
  }

  return zipSync(files, { level: 6 });
}
