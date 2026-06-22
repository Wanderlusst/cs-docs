import { DocsLayoutShell } from "~/components/layout/DocsLayoutShell";
import { ReadingProgress } from "~/components/layout/ReadingProgress";

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DocsLayoutShell>
      <ReadingProgress />
      {children}
    </DocsLayoutShell>
  );
}
