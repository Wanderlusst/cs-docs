import fs from "fs";
import path from "path";
import matter from "gray-matter";

const CONTENT_DIR = path.join(process.cwd(), "content/docs");

export type DocMeta = {
  slug: string;
  title: string;
  description: string;
  category: string;
  order: number;
  content: string;
};

export type TocItem = {
  id: string;
  title: string;
  level: number;
};

function getMdxFiles(dir: string, base = ""): string[] {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files: string[] = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    const relativePath = base ? `${base}/${entry.name}` : entry.name;

    if (entry.isDirectory()) {
      files.push(...getMdxFiles(fullPath, relativePath));
    } else if (entry.name.endsWith(".mdx")) {
      files.push(relativePath.replace(/\.mdx$/, ""));
    }
  }

  return files;
}

export function getAllDocSlugs(): string[] {
  return getMdxFiles(CONTENT_DIR);
}

export function getDocBySlug(slug: string): DocMeta | null {
  const filePath = path.join(CONTENT_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);

  return {
    slug,
    title: (data.title as string) || slug,
    description: (data.description as string) || "",
    category: (data.category as string) || "General",
    order: (data.order as number) || 0,
    content,
  };
}

export function getAllDocs(): DocMeta[] {
  return getAllDocSlugs()
    .map((slug) => getDocBySlug(slug))
    .filter((doc): doc is DocMeta => doc !== null)
    .sort((a, b) => a.order - b.order);
}

export function getAdjacentDocs(slug: string): {
  prev: DocMeta | null;
  next: DocMeta | null;
} {
  const docs = getAllDocs();
  const index = docs.findIndex((d) => d.slug === slug);
  return {
    prev: index > 0 ? docs[index - 1] : null,
    next: index < docs.length - 1 ? docs[index + 1] : null,
  };
}

export function extractToc(content: string): TocItem[] {
  const headingRegex = /^(#{2,3})\s+(.+)$/gm;
  const items: TocItem[] = [];
  let match;

  while ((match = headingRegex.exec(content)) !== null) {
    const level = match[1].length;
    const title = match[2].replace(/[#*`]/g, "").trim();
    const id = title
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-");
    items.push({ id, title, level });
  }

  return items;
}

export function getBreadcrumbs(slug: string): { title: string; href: string }[] {
  const parts = slug.split("/");
  const crumbs = [{ title: "Docs", href: "/docs/overview" }];

  let currentPath = "";
  for (const part of parts) {
    currentPath = currentPath ? `${currentPath}/${part}` : part;
    const doc = getDocBySlug(currentPath);
    crumbs.push({
      title: doc?.title || part.charAt(0).toUpperCase() + part.slice(1),
      href: `/docs/${currentPath}`,
    });
  }

  return crumbs;
}
