import { type ReactNode } from "react";
import { highlightCode } from "~/lib/shiki";
import { CopyButton } from "~/components/ui/CopyButton";
import { MermaidDiagram } from "~/components/mdx/MermaidDiagram";

interface PreProps {
  children?: ReactNode;
}

export async function Pre({ children }: PreProps) {
  if (
    children &&
    typeof children === "object" &&
    "props" in children &&
    children.props
  ) {
    const codeProps = children.props as {
      className?: string;
      children?: string;
    };
    const className = codeProps.className || "";
    const code = String(codeProps.children || "").replace(/\n$/, "");

    if (className === "language-mermaid") {
      return <MermaidDiagram chart={code} />;
    }

    if (className.startsWith("language-")) {
      const lang = className.replace("language-", "");
      const html = await highlightCode(code, lang);

      return (
        <div className="group relative my-6 overflow-hidden rounded-lg border border-border bg-primary transition-all duration-300 hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5">
          <div className="flex items-center justify-between border-b border-border bg-surface/50 px-4 py-2">
            <span className="text-xs font-medium uppercase tracking-wider text-text-secondary">
              {lang}
            </span>
            <CopyButton text={code} className="!opacity-100 sm:!opacity-0" />
          </div>
          <div
            className="code-block overflow-x-auto p-4 text-sm leading-[1.6] [&_pre]:!bg-transparent [&_pre]:!p-0 [&_code]:font-mono"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </div>
      );
    }
  }

  return (
    <pre className="my-6 overflow-x-auto rounded-lg border border-border bg-primary p-4 font-mono text-sm">
      {children}
    </pre>
  );
}
