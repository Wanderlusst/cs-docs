import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import {
  getDocBySlug,
  getAllDocSlugs,
  getAdjacentDocs,
  extractToc,
  getBreadcrumbs,
} from "~/lib/docs";
import { mdxComponents } from "~/components/mdx/MDXComponents";
import { TableOfContents } from "~/components/layout/TableOfContents";
import {
  Breadcrumbs,
  DocMetaBar,
  DocPagination,
  EditOnGitHub,
} from "~/components/docs/DocPageParts";
import { formatReadTime } from "~/lib/utils";
import { ScrollToTop } from "~/components/ui/ScrollToTop";
import { DocsBackground } from "~/components/svg/DocsBackground";
import { DocTitleAccent } from "~/components/svg/DocTitleAccent";
import type { Metadata } from "next";

interface PageProps {
  params: { slug: string[] };
}

export async function generateStaticParams() {
  return getAllDocSlugs().map((slug) => ({
    slug: slug.split("/"),
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const slug = params.slug.join("/");
  const doc = getDocBySlug(slug);
  if (!doc) return { title: "Not Found" };

  return {
    title: doc.title,
    description: doc.description,
  };
}

export default function DocPage({ params }: PageProps) {
  const slug = params.slug?.join("/") || "overview";
  const doc = getDocBySlug(slug);

  if (!doc) notFound();

  const toc = extractToc(doc.content);
  const { prev, next } = getAdjacentDocs(slug);
  const breadcrumbs = getBreadcrumbs(slug);
  const readTime = formatReadTime(doc.content);

  return (
    <>
      <DocsBackground />
      <div className="animate-page flex gap-8 px-4 py-8 lg:px-8">
        <article className="mx-auto min-w-0 max-w-[900px] flex-1">
          <Breadcrumbs items={breadcrumbs} />
          <h1 className="mb-2 font-heading text-4xl font-bold tracking-tight text-text-primary md:text-5xl">
            {doc.title}
          </h1>
          <DocTitleAccent />
          {doc.description && (
            <p className="mb-4 text-lg text-text-secondary">{doc.description}</p>
          )}
          <DocMetaBar readTime={readTime} />

          <div className="prose-custom">
            <MDXRemote source={doc.content} components={mdxComponents} />
          </div>

          <EditOnGitHub slug={slug} />
          <DocPagination prev={prev} next={next} />
        </article>

        <TableOfContents items={toc} />
        <ScrollToTop />
      </div>
    </>
  );
}
