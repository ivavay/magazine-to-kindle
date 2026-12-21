import Dexie, { type Table } from "dexie";

export type ReadingType = "Essay" | "Poem";

export type SavedItem = {
  id: string;
  title: string;
  publication: string;
  type: ReadingType;
  minutes: number;
  imageClass: string;
  url?: string;
  author?: string;
  contentHtml?: string;
  imageUrl?: string;
  imageUrls?: string[];
  sourceName?: string;
  source: "demo" | "extension";
  savedAt: number;
};

export type Issue = {
  id: string;
  title: string;
  itemIds: string[];
  status: "draft" | "ready";
  updatedAt: number;
};

class OffprintDatabase extends Dexie {
  savedItems!: Table<SavedItem, string>;
  issues!: Table<Issue, string>;

  constructor() {
    super("offprint");
    this.version(1).stores({
      savedItems: "id, savedAt, source, type",
      issues: "id, updatedAt, status",
    });
  }
}

export const db = new OffprintDatabase();
