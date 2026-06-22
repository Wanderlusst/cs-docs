import { searchRepos, piperRepos } from "~/lib/repos";
import { getSearchIndex, searchDocs } from "~/lib/search";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q");

  if (q) {
    const docResults = searchDocs(q);
    const repoResults = searchRepos(q).map((r) => ({
      slug: r.slug,
      title: r.name,
      description: r.tagline,
      category: r.category,
      snippet: r.aiSummary.slice(0, 120) + "...",
      type: "repo" as const,
      href: `/repos/${r.slug}`,
    }));
    const docs = docResults.map((d) => ({
      ...d,
      type: "doc" as const,
      href: `/docs/${d.slug}`,
    }));
    return NextResponse.json([...repoResults, ...docs]);
  }

  const repoIndex = piperRepos.map((r) => ({
    slug: r.slug,
    title: r.name,
    description: r.tagline,
    category: r.category,
    content: r.aiSummary,
    href: `/repos/${r.slug}`,
  }));

  return NextResponse.json([...repoIndex, ...getSearchIndex()]);
}
