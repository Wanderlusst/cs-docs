import { getAllDocs } from "~/lib/docs";

export type SearchResult = {
  slug: string;
  title: string;
  description: string;
  category: string;
  snippet: string;
};

function getSnippet(content: string, query: string, length = 120): string {
  const lowerContent = content.toLowerCase();
  const lowerQuery = query.toLowerCase();
  const index = lowerContent.indexOf(lowerQuery);

  if (index === -1) {
    return content.slice(0, length).trim() + "...";
  }

  const start = Math.max(0, index - 40);
  const end = Math.min(content.length, index + query.length + 80);
  let snippet = content.slice(start, end).trim();
  if (start > 0) snippet = "..." + snippet;
  if (end < content.length) snippet = snippet + "...";
  return snippet;
}

export function searchDocs(query: string): SearchResult[] {
  if (!query.trim()) return [];

  const docs = getAllDocs();
  const lowerQuery = query.toLowerCase();
  const terms = lowerQuery.split(/\s+/).filter(Boolean);

  const scored = docs
    .map((doc) => {
      const titleLower = doc.title.toLowerCase();
      const descLower = doc.description.toLowerCase();
      const contentLower = doc.content.toLowerCase();
      const categoryLower = doc.category.toLowerCase();

      let score = 0;
      for (const term of terms) {
        if (titleLower.includes(term)) score += 10;
        if (descLower.includes(term)) score += 5;
        if (categoryLower.includes(term)) score += 3;
        if (contentLower.includes(term)) score += 1;
      }

      return { doc, score };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score);

  return scored.map(({ doc }) => ({
    slug: doc.slug,
    title: doc.title,
    description: doc.description,
    category: doc.category,
    snippet: getSnippet(doc.content, query),
  }));
}

export function getSearchIndex() {
  return getAllDocs().map((doc) => ({
    slug: doc.slug,
    title: doc.title,
    description: doc.description,
    category: doc.category,
    content: doc.content.slice(0, 500),
  }));
}
