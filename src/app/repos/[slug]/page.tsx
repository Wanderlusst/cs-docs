import { notFound } from "next/navigation";
import { getRepoBySlug, piperRepos } from "~/lib/repos";
import { RepoDetailView } from "~/components/piper/RepoDetailView";
import { PageShell } from "~/components/layout/PageShell";
import type { Metadata } from "next";

interface PageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  return piperRepos.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const repo = getRepoBySlug(params.slug);
  if (!repo) return { title: "Not Found" };
  return { title: repo.name, description: repo.tagline };
}

export default function RepoPage({ params }: PageProps) {
  const repo = getRepoBySlug(params.slug);
  if (!repo) notFound();

  return (
    <PageShell>
      <RepoDetailView repo={repo} />
    </PageShell>
  );
}
